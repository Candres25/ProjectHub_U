// Prueba de humo: abre la app en Electron y recorre el flujo de proyectos
// (seleccionar carpeta, listar, abrir, guardar como, eliminar).
// Uso: npm test   (en Linux requiere xvfb: xvfb-run -a npm test)
const { app, dialog, BrowserWindow } = require('electron');
const fs = require('fs');
const os = require('os');
const path = require('path');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'projecthub-test-'));
fs.writeFileSync(path.join(dir, 'demo.json'), JSON.stringify({
  ficha: { nombre: 'Proyecto Demo', codigo: 'P-1' }, edtActividades: [], config: {}
}));
dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [dir] });

require(path.join(__dirname, '..', 'src', 'main', 'main.js'));

const results = [];
const check = (name, ok) => { results.push(ok); console.log((ok ? 'OK    ' : 'FALLO ') + name); };

app.whenReady().then(() => setTimeout(async () => {
  const wc = BrowserWindow.getAllWindows()[0].webContents;
  const run = c => wc.executeJavaScript(c);
  const act = c => run('(async()=>{await (' + c + ');return 1})()');
  try {
    await run('window.prompt=()=>"guardado_test"; window.confirm=()=>true; 1');
    check('librerías cargadas', await run('typeof Chart!=="undefined" && typeof jspdf!=="undefined" && typeof XLSX!=="undefined" && typeof ExcelJS!=="undefined" && typeof html2canvas!=="undefined"'));
    await act('Promise.all([selectProjectsFolder(), selectProjectsFolder()])');
    check('lista la carpeta (doble clic sin error)', (await run('document.getElementById("projectsListContainer").innerText')).includes('Proyecto Demo'));
    await act('openProject("demo.json")');
    check('abre proyecto', (await run('DATA.ficha.nombre')) === 'Proyecto Demo');
    await act('saveProjectAs()');
    check('guarda como', fs.existsSync(path.join(dir, 'guardado_test.json')));
    await act('deleteProject("guardado_test.json")');
    check('elimina proyecto', !fs.existsSync(path.join(dir, 'guardado_test.json')));
  } catch (e) { check('excepción: ' + e.message, false); }
  fs.rmSync(dir, { recursive: true, force: true });
  app.exit(results.length && results.every(Boolean) ? 0 : 1);
}, 4000));
