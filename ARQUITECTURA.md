# Arquitectura

ProjectHub es una aplicación web de un solo archivo (`index.html`) ejecutada dentro de Electron.

## Procesos

| Capa | Archivo | Responsabilidad |
|------|---------|-----------------|
| Principal | `src/main/main.js` | Crea la ventana, fija la carpeta de datos portable, atiende el IPC de archivos |
| Preload | `src/preload/preload.js` | Expone `window.nativeFS` con `contextBridge` (aislamiento de contexto activo) |
| Renderer | `src/renderer/index.html` | La aplicación; sin acceso a Node (`nodeIntegration: false`, `sandbox: true`) |
| Shim | `src/renderer/electron-shim.js` | Implementa `window.showDirectoryPicker` sobre `window.nativeFS` |

## Modo portable

electron-builder genera un `.exe` autoextraíble. Al ejecutarse define `PORTABLE_EXECUTABLE_DIR` (carpeta del .exe). `main.js` usa `<esa carpeta>/ProjectHub_Datos` como `userData`, de modo que `localStorage` (clave `pm_data_v2`) y demás datos viajan con el programa.

## Acceso a la carpeta de proyectos

La app original usa la *File System Access API* de Chrome. Electron no la maneja de forma fiable (provocaba `File picker already active`), así que:

1. `electron-shim.js` redefine `window.showDirectoryPicker`; devuelve un objeto compatible (`values()`, `getFileHandle()`, `removeEntry()`, `createWritable()`…).
2. Cada operación llama a `window.nativeFS.*`, que envía un mensaje IPC (`fs:pickDir`, `fs:list`, `fs:read`, `fs:write`, `fs:exists`, `fs:remove`).
3. `main.js` ejecuta la operación con `fs` de Node.

**Seguridad:** solo se opera en carpetas elegidas por el usuario en el diálogo (`allowedDirs`) y los nombres de archivo se validan (sin rutas ni `..`). El código de la app no se modificó.

## Librerías sin internet

Las librerías son `devDependencies` con versión fija. `scripts/copy-libs.js` las copia a `src/renderer/lib/` antes de ejecutar o empaquetar; `index.html` las referencia con rutas relativas. Esa carpeta no se versiona.

| Librería | Versión |
|----------|---------|
| Chart.js | 4.4.0 |
| chartjs-plugin-annotation | 3.0.1 |
| html2canvas | 1.4.1 |
| jsPDF | 2.5.1 |
| SheetJS (xlsx) | 0.18.5 (npm; la 0.20.1 original solo se distribuye por su CDN) |
| ExcelJS | 4.4.0 |
