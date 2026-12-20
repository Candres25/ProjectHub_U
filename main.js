const { app, BrowserWindow, Menu, shell, session, dialog, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Modo portable: los datos (localStorage, etc.) se guardan junto al .exe
const portableDir = process.env.PORTABLE_EXECUTABLE_DIR;
if (portableDir) {
  const dataDir = path.join(portableDir, 'ProjectHub_Datos');
  try { fs.mkdirSync(dataDir, { recursive: true }); app.setPath('userData', dataDir); } catch (e) {}
}

if (!app.requestSingleInstanceLock()) { app.quit(); }


// ---- Acceso nativo a la carpeta de proyectos ----
const allowedDirs = new Set();
const safeName = n => (typeof n === 'string' && n === path.basename(n) && n !== '' && n !== '.' && n !== '..' && !/[\\/]/.test(n));
const resolveIn = (dir, name) => {
  if (!allowedDirs.has(dir)) throw new Error('Carpeta no autorizada');
  if (!safeName(name)) throw new Error('Nombre de archivo inválido');
  return path.join(dir, name);
};
let pickerOpen = false;
ipcMain.handle('fs:pickDir', async () => {
  if (pickerOpen) return null;
  pickerOpen = true;
  try {
    const r = await dialog.showOpenDialog(win, { title: 'Seleccionar carpeta de proyectos', properties: ['openDirectory', 'createDirectory'] });
    if (r.canceled || !r.filePaths.length) return null;
    allowedDirs.add(r.filePaths[0]);
    return r.filePaths[0];
  } finally { pickerOpen = false; }
});
ipcMain.handle('fs:list', async (e, dir) => {
  if (!allowedDirs.has(dir)) return [];
  const out = [];
  for (const d of await fs.promises.readdir(dir, { withFileTypes: true })) {
    if (d.isFile()) out.push({ name: d.name });
  }
  return out;
});
ipcMain.handle('fs:read', async (e, dir, name) => {
  try {
    const f = resolveIn(dir, name);
    const [text, st] = await Promise.all([fs.promises.readFile(f, 'utf8'), fs.promises.stat(f)]);
    return { ok: true, text, size: st.size, mtime: st.mtimeMs };
  } catch (x) { return { ok: false, error: x.message }; }
});
ipcMain.handle('fs:write', async (e, dir, name, text) => {
  try { await fs.promises.writeFile(resolveIn(dir, name), text, 'utf8'); return { ok: true }; }
  catch (x) { return { ok: false, error: x.message }; }
});
ipcMain.handle('fs:exists', async (e, dir, name) => {
  try { await fs.promises.access(resolveIn(dir, name)); return true; } catch (x) { return false; }
});
ipcMain.handle('fs:remove', async (e, dir, name) => {
  try { await fs.promises.unlink(resolveIn(dir, name)); return { ok: true }; }
  catch (x) { return { ok: false, error: x.message }; }
});

// ---- Diálogo de texto (reemplazo de window.prompt, que Electron no soporta) ----
let promptOpen = false;
ipcMain.on('dlg:prompt', (event, message, def) => {
  if (promptOpen) { event.returnValue = null; return; }
  promptOpen = true;
  let done = false;
  const finish = (value) => {
    if (done) return;
    done = true; promptOpen = false;
    ipcMain.removeListener('dlg:prompt-result', onResult);
    event.returnValue = value;
    if (!dlg.isDestroyed()) dlg.destroy();
    if (win && !win.isDestroyed()) win.focus();
  };
  const onResult = (e, value) => { if (e.sender === dlg.webContents) finish(value); };
  const dlg = new BrowserWindow({
    parent: win, modal: true, width: 480, height: 210, resizable: false,
    minimizable: false, maximizable: false, autoHideMenuBar: true, title: 'ProjectHub',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true,
      preload: path.join(__dirname, '..', 'preload', 'prompt-preload.js') }
  });
  dlg.removeMenu();
  ipcMain.on('dlg:prompt-result', onResult);
  dlg.on('closed', () => finish(null));
  dlg.loadFile(path.join(__dirname, '..', 'renderer', 'prompt.html'), { query: { m: message, d: def } });
});

let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1000, minHeight: 650,
    title: 'ProjectHub - Gestión de Proyectos',
    backgroundColor: '#f4f6fb',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, preload: path.join(__dirname, '..', 'preload', 'preload.js') }
  });
  Menu.setApplicationMenu(null);

  // Permitir File System Access API (carpeta de proyectos) y descargas
  const ses = session.defaultSession;
  ses.setPermissionRequestHandler((wc, permission, cb) => cb(true));
  ses.setPermissionCheckHandler(() => true);
  ses.setDevicePermissionHandler(() => true);

  win.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F12') win.webContents.toggleDevTools();
    if (input.type === 'keyDown' && input.key === 'F11') win.setFullScreen(!win.isFullScreen());
  });
}
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
