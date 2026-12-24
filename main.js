'use strict';

const { app, BrowserWindow, dialog, ipcMain, shell, session } = require('electron');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const APP_NAME = 'ProjectHub V1.0';
const DATA_FOLDER = 'ProjectHubData';
const PREFS_FILE = 'desktop-preferences.json';
let mainWindow = null;
let authorizedProjectDirectory = null;
let usedPortableStorage = true;

const requestedDataDirectory = app.isPackaged
  ? path.join(path.dirname(process.execPath), DATA_FOLDER)
  : path.join(app.getPath('appData'), 'ProjectHub V1.0 - Development');

try {
  fs.mkdirSync(requestedDataDirectory, { recursive: true });
  app.setPath('userData', requestedDataDirectory);
} catch (error) {
  usedPortableStorage = false;
  const fallbackDirectory = path.join(app.getPath('appData'), APP_NAME);
  fs.mkdirSync(fallbackDirectory, { recursive: true });
  app.setPath('userData', fallbackDirectory);
}

const settingsPath = path.join(app.getPath('userData'), PREFS_FILE);

function readSavedDirectory() {
  try {
    const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    const candidate = typeof settings.projectDirectory === 'string' ? path.resolve(settings.projectDirectory) : '';
    if (candidate && fs.statSync(candidate).isDirectory()) return candidate;
  } catch (_) {
    // Una carpeta eliminada o una preferencia ausente simplemente se vuelve a seleccionar.
  }
  return null;
}

authorizedProjectDirectory = readSavedDirectory();

function safeProjectFilename(value) {
  if (typeof value !== 'string' || value.length < 5 || value.length > 180) {
    throw new Error('Nombre de archivo no válido.');
  }
  if (path.basename(value) !== value || !value.toLowerCase().endsWith('.json') || /[<>:"|?*\x00-\x1f]/.test(value)) {
    throw new Error('El nombre debe ser un archivo .json válido, sin rutas ni caracteres reservados.');
  }
  return value;
}

async function requireProjectDirectory() {
  if (!authorizedProjectDirectory) throw new Error('Selecciona primero una carpeta de proyectos.');
  const resolved = path.resolve(authorizedProjectDirectory);
  const stat = await fsp.stat(resolved).catch(() => null);
  if (!stat || !stat.isDirectory()) {
    authorizedProjectDirectory = null;
    throw new Error('La carpeta de proyectos ya no está disponible. Selecciónala de nuevo.');
  }
  return resolved;
}

async function persistProjectDirectory(directory) {
  const resolved = path.resolve(directory);
  const stat = await fsp.stat(resolved);
  if (!stat.isDirectory()) throw new Error('La ruta seleccionada no es una carpeta.');
  authorizedProjectDirectory = resolved;
  await fsp.writeFile(settingsPath, JSON.stringify({ projectDirectory: resolved }, null, 2), 'utf8');
  return { path: resolved, name: path.basename(resolved) || resolved };
}

async function writeProjectFile(filename, jsonText) {
  const name = safeProjectFilename(filename);
  if (typeof jsonText !== 'string' || jsonText.length > 50 * 1024 * 1024) {
    throw new Error('El contenido del proyecto está vacío o excede el tamaño permitido.');
  }
  const parsed = JSON.parse(jsonText);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('El archivo no contiene un objeto de proyecto válido.');
  }
  const directory = await requireProjectDirectory();
  const target = path.join(directory, name);
  const temporary = `${target}.${process.pid}.${Date.now()}.tmp`;
  try {
    await fsp.writeFile(temporary, JSON.stringify(parsed, null, 2), { encoding: 'utf8', flag: 'wx' });
    await fsp.rename(temporary, target);
  } catch (error) {
    await fsp.rm(temporary, { force: true }).catch(() => {});
    throw error;
  }
  return true;
}

const singleInstance = app.requestSingleInstanceLock();
if (!singleInstance) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });

  ipcMain.handle('projecthub:get-project-directory', async () => {
    const directory = await requireProjectDirectory().catch(() => null);
    return directory ? { path: directory, name: path.basename(directory) || directory } : null;
  });

  ipcMain.handle('projecthub:choose-project-directory', async (event) => {
    const parent = BrowserWindow.fromWebContents(event.sender);
    const result = await dialog.showOpenDialog(parent || undefined, {
      title: 'Selecciona la carpeta de proyectos',
      properties: ['openDirectory']
    });
    if (result.canceled || !result.filePaths.length) return null;
    return persistProjectDirectory(result.filePaths[0]);
  });

  ipcMain.handle('projecthub:list-projects', async () => {
    const directory = await requireProjectDirectory();
    const names = await fsp.readdir(directory, { withFileTypes: true });
    const projects = [];
    for (const entry of names) {
      if (!entry.isFile() || !entry.name.toLowerCase().endsWith('.json')) continue;
      const fullPath = path.join(directory, entry.name);
      try {
        const [fileText, stat] = await Promise.all([
          fsp.readFile(fullPath, 'utf8'),
          fsp.stat(fullPath)
        ]);
        const data = JSON.parse(fileText);
        const activities = Array.isArray(data.edt) ? data.edt : (Array.isArray(data.edtActividades) ? data.edtActividades : []);
        projects.push({
          file: entry.name,
          size: stat.size,
          mtime: stat.mtimeMs,
          nombre: (data.ficha && data.ficha.nombre) || 'Sin nombre',
          codigo: (data.ficha && data.ficha.codigo) || '—',
          n: activities.length
        });
      } catch (_) {
        // Los JSON dañados se omiten del listado; pueden conservarse y revisarse fuera de la aplicación.
      }
    }
    projects.sort((a, b) => b.mtime - a.mtime);
    return projects;
  });

  ipcMain.handle('projecthub:read-project', async (_event, filename) => {
    const name = safeProjectFilename(filename);
    const directory = await requireProjectDirectory();
    const fullPath = path.join(directory, name);
    const stat = await fsp.stat(fullPath);
    if (!stat.isFile() || stat.size > 50 * 1024 * 1024) throw new Error('Archivo de proyecto no válido.');
    return await fsp.readFile(fullPath, 'utf8');
  });

  ipcMain.handle('projecthub:write-project', async (_event, filename, jsonText) => {
    return writeProjectFile(filename, jsonText);
  });

  ipcMain.handle('projecthub:save-active-project', async (_event, filename, jsonText) => {
    return writeProjectFile(filename, jsonText);
  });

  ipcMain.handle('projecthub:delete-project', async (_event, filename) => {
    const name = safeProjectFilename(filename);
    const directory = await requireProjectDirectory();
    await fsp.unlink(path.join(directory, name));
    return true;
  });

  function createWindow() {
    const indexPath = path.join(__dirname, 'app', 'index.html');
    const allowedUrl = pathToFileURL(indexPath).href;
    mainWindow = new BrowserWindow({
      width: 1480,
      height: 960,
      minWidth: 1050,
      minHeight: 680,
      title: APP_NAME,
      backgroundColor: '#eef2f8',
      autoHideMenuBar: true,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, 'preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        sandbox: true,
        webSecurity: true,
        allowRunningInsecureContent: false,
        devTools: !app.isPackaged
      }
    });

    mainWindow.once('ready-to-show', () => mainWindow && mainWindow.show());
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
      if (/^https?:\/\//i.test(url)) shell.openExternal(url).catch(() => {});
      return { action: 'deny' };
    });
    mainWindow.webContents.on('will-navigate', (event, url) => {
      if (url !== allowedUrl) {
        event.preventDefault();
        if (/^https?:\/\//i.test(url)) shell.openExternal(url).catch(() => {});
      }
    });
    mainWindow.webContents.on('render-process-gone', (_event, details) => {
      if (mainWindow && !mainWindow.isDestroyed()) {
        dialog.showMessageBox(mainWindow, {
          type: 'error',
          title: APP_NAME,
          message: 'La vista de ProjectHub se cerró inesperadamente.',
          detail: `Código: ${details.reason}. Reinicia la aplicación.`
        }).catch(() => {});
      }
    });
    mainWindow.on('closed', () => { mainWindow = null; });
    mainWindow.loadFile(indexPath);
  }

  app.whenReady().then(() => {
    app.setName(APP_NAME);
    if (process.platform === 'win32') app.setAppUserModelId('com.caqj.projecthub');
    if (!usedPortableStorage && app.isPackaged) {
      dialog.showMessageBox({
        type: 'warning',
        title: APP_NAME,
        message: 'ProjectHub no pudo guardar datos junto al ejecutable.',
        detail: `Se utilizará el perfil de usuario de Windows. Para mantener los datos portátiles, mueve la carpeta a una ubicación con permiso de escritura.\n\n${app.getPath('userData')}`
      }).catch(() => {});
    }
    createWindow();
    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
  });
}

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
