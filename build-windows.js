'use strict';

const fs = require('node:fs/promises');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { packager } = require('@electron/packager');

const ROOT = __dirname;
const APP_DIR = path.join(ROOT, 'desktop-app');
const DIST = path.join(ROOT, 'dist');
const WINDOWS_APP = path.join(DIST, 'ProjectHub-win32-x64');
const OUTPUT_ZIP = path.join(ROOT, 'ProjectHub_V1.0_Windows_Portable.zip');
const PYTHON = process.platform === 'win32' ? (process.env.PYTHON || 'python') : (process.env.PYTHON || 'python3');
const electronVersion = require('electron/package.json').version;

async function main() {
  execFileSync(PYTHON, [path.join(ROOT, 'prepare-package.py')], { stdio: 'inherit' });
  await fs.rm(WINDOWS_APP, { recursive: true, force: true });
  await fs.mkdir(DIST, { recursive: true });

  const generated = await packager({
    dir: APP_DIR,
    out: DIST,
    name: 'ProjectHub',
    platform: 'win32',
    arch: 'x64',
    electronVersion,
    asar: true,
    overwrite: true,
    prune: true,
    appVersion: '1.0.0',
    appCopyright: 'CAQJ · GNU General Public License v3',
    win32metadata: {
      CompanyName: 'CAQJ',
      ProductName: 'ProjectHub',
      FileDescription: 'ProjectHub V1.0 · Gestión Integral de Proyectos',
      OriginalFilename: 'ProjectHub.exe',
      InternalName: 'ProjectHub',
      RequestedExecutionLevel: 'asInvoker'
    },
    derefSymlinks: true,
    quiet: false
  });

  const appPath = generated.find((p) => p === WINDOWS_APP) || WINDOWS_APP;
  const executable = path.join(appPath, 'ProjectHub.exe');
  await fs.access(executable);
  await fs.mkdir(path.join(appPath, 'ProjectHubData'), { recursive: true });
  await fs.copyFile(path.join(ROOT, 'README.md'), path.join(appPath, 'LEEME.md'));
  await fs.copyFile(path.join(ROOT, 'THIRD_PARTY_NOTICES.md'), path.join(appPath, 'AVISOS_DE_LICENCIAS.md'));
  await fs.copyFile(path.join(ROOT, 'LICENSE.txt'), path.join(appPath, 'LICENSE.txt'));
  await fs.cp(path.join(ROOT, 'licencias'), path.join(appPath, 'licencias'), { recursive: true });

  await fs.rm(OUTPUT_ZIP, { force: true });
  execFileSync(PYTHON, [path.join(ROOT, 'zip-release.py'), appPath, OUTPUT_ZIP], { stdio: 'inherit' });

  console.log(`Aplicación Windows generada: ${executable}`);
  console.log(`Paquete portátil ZIP: ${OUTPUT_ZIP}`);
  console.log(`Runtime Electron: ${electronVersion}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
