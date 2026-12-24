'use strict';

const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { spawn } = require('node:child_process');
const puppeteer = require('puppeteer-core');

const ROOT = __dirname;
const APP_DIR = path.join(ROOT, 'desktop-app');
const ELECTRON = require('electron');
const DEBUG_PORT = 9337;
const EXPECTED = ['dashboard','ficha','hitos','curvaS','costos','cronograma','kanban','cambios','riesgos','edt','entregables','log','config','notas'];

function wait(ms) { return new Promise((resolve) => setTimeout(resolve, ms)); }

async function main() {
  const testDirectory = await fsp.mkdtemp(path.join(os.tmpdir(), 'projecthub-test-'));
  const userData = path.join(os.homedir(), '.config', 'ProjectHub V1.0 - Development');
  await fsp.mkdir(userData, { recursive: true });
  await fsp.writeFile(path.join(testDirectory, 'demo.json'), JSON.stringify({ ficha: { nombre: 'Proyecto de prueba', codigo: 'TST' }, edt: [{ id: 1 }] }), 'utf8');
  await fsp.writeFile(path.join(userData, 'desktop-preferences.json'), JSON.stringify({ projectDirectory: testDirectory }), 'utf8');

  const child = spawn(ELECTRON, [APP_DIR, '--no-sandbox', `--remote-debugging-port=${DEBUG_PORT}`, '--disable-gpu'], {
    env: { ...process.env, ELECTRON_DISABLE_SECURITY_WARNINGS: 'true' },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  let childOutput = '';
  child.stdout.on('data', (b) => { childOutput += b.toString(); });
  child.stderr.on('data', (b) => { childOutput += b.toString(); });

  let browser;
  try {
    let connected = false;
    const deadline = Date.now() + 45000;
    while (Date.now() < deadline) {
      if (child.exitCode !== null) throw new Error(`Electron terminó con código ${child.exitCode}: ${childOutput}`);
      try {
        const version = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
        if (version.ok) { connected = true; break; }
      } catch (_) {}
      await wait(500);
    }
    if (!connected) throw new Error(`Electron no abrió el puerto de depuración: ${childOutput}`);

    browser = await puppeteer.connect({ browserURL: `http://127.0.0.1:${DEBUG_PORT}`, defaultViewport: { width: 1440, height: 900 } });
    const pages = await browser.pages();
    const page = pages[0];
    const runtimeErrors = [];
    page.on('pageerror', (error) => runtimeErrors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') runtimeErrors.push(message.text()); });

    await page.waitForFunction(() => document.querySelectorAll('.nav-item[data-v]').length === 14 && typeof window.Chart === 'function' && typeof window.XLSX === 'object', { timeout: 30000 });
    const initial = await page.evaluate(() => ({
      title: document.title,
      nav: Array.from(document.querySelectorAll('.nav-item[data-v]')).map((item) => item.dataset.v),
      pdf: !!(window.jspdf && typeof window.jspdf.jsPDF === 'function'),
      annotation: !!(window.Chart && window.Chart.registry.plugins.get('annotation')),
      desktop: !!(window.projectHubDesktop && typeof window.projectHubDesktop.getProjectDirectory === 'function'),
      canvases: document.querySelectorAll('canvas').length
    }));
    if (JSON.stringify(initial.nav) !== JSON.stringify(EXPECTED)) throw new Error(`Secciones de navegación inesperadas: ${initial.nav.join(',')}`);
    if (!initial.pdf || !initial.annotation || !initial.desktop) throw new Error(`Dependencia o API ausente: ${JSON.stringify(initial)}`);

    for (const id of EXPECTED) {
      await page.evaluate((v) => document.querySelector(`.nav-item[data-v="${v}"]`).click(), id);
      await wait(120);
      const visible = await page.evaluate(() => !!document.querySelector('.view.on'));
      if (!visible) throw new Error(`No se activó la vista ${id}`);
    }

    const files = await page.evaluate(async () => {
      const directory = await window.projectHubDesktop.getProjectDirectory();
      const list = await window.projectHubDesktop.listProjects();
      const read = await window.projectHubDesktop.readProject('demo.json');
      await window.projectHubDesktop.writeProject('integration-test.json', JSON.stringify({ ficha: { nombre: 'Escritura válida', codigo: 'QA' }, edt: [] }));
      const afterWrite = await window.projectHubDesktop.listProjects();
      const saved = await window.projectHubDesktop.readProject('integration-test.json');
      await window.projectHubDesktop.deleteProject('integration-test.json');
      const afterDelete = await window.projectHubDesktop.listProjects();
      return {
        directory: directory && directory.name,
        initialFileCount: list.length,
        readName: JSON.parse(read).ficha.nombre,
        writeVisible: afterWrite.some((p) => p.file === 'integration-test.json'),
        savedName: JSON.parse(saved).ficha.nombre,
        deleted: !afterDelete.some((p) => p.file === 'integration-test.json')
      };
    });
    if (files.readName !== 'Proyecto de prueba' || !files.writeVisible || files.savedName !== 'Escritura válida' || !files.deleted) {
      throw new Error(`Falló integración de archivos: ${JSON.stringify(files)}`);
    }
    const uiProject = await page.evaluate(async () => {
      await openProjects();
      await openProject('demo.json');
      DATA.ficha.nombre = 'Autoguardado desde la interfaz';
      saveData(true);
      return { project: projName, name: DATA.ficha.nombre };
    });
    await wait(500);
    const autoSavedName = await page.evaluate(async () => JSON.parse(await window.projectHubDesktop.readProject('demo.json')).ficha.nombre);
    if (uiProject.project !== 'demo' || autoSavedName !== 'Autoguardado desde la interfaz') {
      throw new Error(`Falló apertura o autoguardado de la interfaz: ${JSON.stringify({ uiProject, autoSavedName })}`);
    }
    await wait(300);
    if (runtimeErrors.length) throw new Error(`Errores de navegador: ${runtimeErrors.join(' | ')}`);

    console.log('Prueba Electron OK:', JSON.stringify({ initial, files, uiProject, autoSavedName, runtimeErrors }));
  } finally {
    if (browser) browser.disconnect();
    child.kill('SIGTERM');
    await wait(1200);
    if (child.exitCode === null) child.kill('SIGKILL');
    await fsp.rm(testDirectory, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error(error.stack || error);
  process.exitCode = 1;
});
