// Prueba de humo: abre la app en Electron y recorre el flujo de proyectos
// (seleccionar carpeta, listar, abrir, guardar como con el diálogo real, autoguardado, eliminar).
// Uso: npm test   (en Linux: xvfb-run -a npm test)
const { app, dialog, session, clipboard, BrowserWindow } = require('electron');
const fs = require('fs');
const os = require('os');
const path = require('path');

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'projecthub-test-'));
fs.writeFileSync(path.join(dir, 'demo.json'), JSON.stringify({
  ficha: { nombre: 'Proyecto Demo', codigo: 'P-1' }, edt: [], edtActividades: [], config: {}
}));
dialog.showOpenDialog = async () => ({ canceled: false, filePaths: [dir] });

require(path.join(__dirname, '..', 'src', 'main', 'main.js'));

const results = [];
const check = (name, ok) => { results.push(ok); console.log((ok ? 'OK    ' : 'FALLO ') + name); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

// Espera a que aparezca el diálogo de texto (segunda ventana) y lo opera.
async function operateDialog(action) {
  for (let i = 0; i < 50; i++) {
    const w = BrowserWindow.getAllWindows().find(x => !x.isDestroyed() && x.webContents.getURL().includes('prompt.html'));
    if (w) { await sleep(300); w.webContents.executeJavaScript(action).catch(() => {}); return; } // no se espera respuesta: la ventana se cierra al operar
    await sleep(100);
  }
  throw new Error('No apareció el diálogo de texto');
}

app.whenReady().then(() => setTimeout(async () => {
  const main = BrowserWindow.getAllWindows()[0];
  const wc = main.webContents;
  const run = c => wc.executeJavaScript(c);
  const act = c => run('(async()=>{await (' + c + ');return 1})()');
  try {
    await run('window.confirm=()=>true; 1');
    check('librerías cargadas', await run('typeof Chart!=="undefined" && typeof jspdf!=="undefined" && typeof XLSX!=="undefined"'));
    check('selector de carpetas soportado', await run('fsOK()'));

    await act('Promise.all([pickFolder(), pickFolder()])');
    check('lista la carpeta (doble clic sin error)', (await run('document.getElementById("projList").innerText')).includes('Proyecto Demo'));

    await act('openProject("demo.json")');
    check('abre proyecto', (await run('DATA.ficha.nombre')) === 'Proyecto Demo');

    // prompt(): Aceptar
    const pSave = act('saveProjectAs()');
    await operateDialog('document.getElementById("val").value="guardado_test"; document.getElementById("ok").click(); 1');
    await pSave;
    check('prompt/“Guardar como” con diálogo real', fs.existsSync(path.join(dir, 'guardado_test.json')));

    // prompt(): Cancelar devuelve null
    const pCancel = run('String(prompt("x","y"))');
    await operateDialog('document.getElementById("cancel").click(); 1');
    check('prompt cancelado devuelve null', (await pCancel) === 'null');

    await act('(async()=>{DATA.ficha.nombre="Cambiado"; saveData(true); await new Promise(r=>setTimeout(r,600))})()');
    const saved = JSON.parse(fs.readFileSync(path.join(dir, 'guardado_test.json'), 'utf8'));
    check('autoguardado en la carpeta', saved.ficha && saved.ficha.nombre === 'Cambiado');

    await act('delProject("guardado_test.json")');
    check('elimina proyecto', !fs.existsSync(path.join(dir, 'guardado_test.json')));

    // Exportaciones (las descargas se guardan sin diálogo en una carpeta temporal)
    const outDir = fs.mkdtempSync(path.join(os.tmpdir(), 'projecthub-out-'));
    session.defaultSession.on('will-download', (e, item) => item.setSavePath(path.join(outDir, item.getFilename())));
    const exported = ext => fs.readdirSync(outDir).filter(f => f.toLowerCase().endsWith(ext));
    const waitFor = async (ext, n = 1) => { for (let i = 0; i < 100 && exported(ext).length < n; i++) await sleep(200); return exported(ext).length >= n; };

    await run('exportJSON(); 1');
    check('exporta JSON', await waitFor('.json'));
    await run('exportRiesgosXLSX(); 1');
    check('exporta Excel de riesgos', await waitFor('.xlsx', 1));
    await run('exportFullXLSX(); 1');
    check('exporta Excel completo', await waitFor('.xlsx', 2));
    await run('makePDF("portrait"); 1');
    check('genera informe PDF', await waitFor('.pdf'));
    const pdf = exported('.pdf')[0];
    check('el PDF es válido (%PDF)', !!pdf && fs.readFileSync(path.join(outDir, pdf)).subarray(0, 4).toString() === '%PDF');
    await act('newProject()'); // plantilla con actividades EDT de ejemplo
    check('crea proyecto nuevo con actividades EDT', (await run('DATA.edt.length')) > 3);

    // V2.5: Markdown (descargar y copiar al portapapeles) y diagrama de red en SVG
    await run('exportMarkdown(); 1');
    check('exporta Markdown (.md)', await waitFor('.md'));
    const md = exported('.md')[0];
    check('el Markdown tiene contenido', !!md && fs.readFileSync(path.join(outDir, md), 'utf8').trim().length > 200);
    main.focus(); wc.focus(); clipboard.clear();
    await act('copyMarkdown()');
    await sleep(300);
    check('copia el Markdown al portapapeles', clipboard.readText().trim().length > 200);
    await run('exportNetworkSVG(); 1');
    check('exporta el diagrama de red (.svg)', await waitFor('.svg'));
    const svg = exported('.svg')[0];
    check('el SVG es válido', !!svg && fs.readFileSync(path.join(outDir, svg), 'utf8').includes('<svg'));
    fs.rmSync(outDir, { recursive: true, force: true });
  } catch (e) { check('excepción: ' + e.message, false); }
  fs.rmSync(dir, { recursive: true, force: true });
  const code = results.length && results.every(Boolean) ? 0 : 1;
  console.log('Fin de la prueba, código ' + code);
  app.exit(code);
  setTimeout(() => process.exit(code), 1500);
}, 4000));
