# ProjectHub Portable

**ProjectHub Ultimate V2** — herramienta de control de proyectos (ficha, EDT/WBS, cronograma, ruta crítica, Kanban, curva S, exportación a PDF y Excel) empaquetada como **aplicación portátil de Windows**: un solo `.exe`, sin instalación y sin internet.

![Plataforma](https://img.shields.io/badge/plataforma-Windows%20x64-0b3a5b)
![Electron](https://img.shields.io/badge/Electron-33-1f8a8a)
![Licencia](https://img.shields.io/badge/licencia-propietaria-lightgrey)

## Características

- **Portátil:** copie el `.exe` a una USB o carpeta y ejecútelo. No requiere instalación ni permisos de administrador.
- **Sin conexión:** todas las librerías (Chart.js, jsPDF, html2canvas, SheetJS, ExcelJS) van incluidas.
- **Datos junto al programa:** se guardan en `ProjectHub_Datos/`, al lado del `.exe`.
- **Carpeta de proyectos:** selector nativo de Windows; los proyectos se guardan como `.json` con autoguardado.
- **Atajos:** `F11` pantalla completa · `F12` herramientas de desarrollo.

## Descarga

Vaya a la pestaña **[Releases](../../releases)** y descargue `ProjectHub_<versión>_portable.exe`.

> El `.exe` no está firmado digitalmente. La primera vez, SmartScreen puede advertir: elija **Más información → Ejecutar de todas formas**.

## Estructura del repositorio

```
projecthub-portable/
├── .github/
│   ├── workflows/build.yml      # CI: prueba de humo + compilación .exe + Releases
│   ├── ISSUE_TEMPLATE/bug.md
│   └── pull_request_template.md
├── build/                       # Recursos de empaquetado (icon.ico opcional)
├── docs/
│   ├── ARQUITECTURA.md          # Cómo funciona por dentro
│   ├── COMPILAR.md              # Compilar y publicar versiones
│   └── ACTUALIZAR_APP.md        # Cómo incorporar una nueva versión del HTML
├── scripts/
│   ├── copy-libs.js             # node_modules → src/renderer/lib (modo offline)
│   └── smoke-test.js            # Prueba automática del flujo de proyectos
├── src/
│   ├── main/main.js             # Proceso principal: ventana, modo portable, IPC de archivos
│   ├── preload/preload.js       # Puente seguro (contextBridge) hacia el sistema de archivos
│   └── renderer/
│       ├── index.html           # La aplicación ProjectHub (HTML + JS + CSS en un archivo)
│       ├── electron-shim.js     # Sustituye showDirectoryPicker por el diálogo nativo
│       └── lib/                 # (generado, no se versiona) librerías de terceros
├── CHANGELOG.md
├── COMPILAR.bat                 # Atajo para compilar en Windows
├── LICENSE
└── package.json
```

## Desarrollo

Requisitos: **Node.js 18+**.

```bash
npm ci            # instala dependencias (versiones fijas por package-lock.json)
npm start         # copia las librerías y abre la app en modo desarrollo
npm test          # prueba de humo (en Linux: xvfb-run -a npm test)
npm run dist      # genera dist/ProjectHub_<versión>_portable.exe
```

En Windows también puede hacer doble clic en `COMPILAR.bat`.

## Publicar una versión

1. Actualice `version` en `package.json` y añada la entrada en `CHANGELOG.md`.
2. Confirme y suba los cambios a `main`.
3. Cree y suba la etiqueta:
   ```bash
   git tag v2.0.1
   git push origin v2.0.1
   ```
4. GitHub Actions ejecuta la prueba, compila el `.exe` en Windows y lo adjunta a una *Release* automáticamente.

Más detalles en [docs/COMPILAR.md](docs/COMPILAR.md).

## Actualizar la aplicación (nuevo HTML)

Reemplace `src/renderer/index.html` conservando las etiquetas `<script>` locales; guía paso a paso en [docs/ACTUALIZAR_APP.md](docs/ACTUALIZAR_APP.md).

## Licencia

Software propietario — ver [LICENSE](LICENSE).
