ProjectHub Portable
ProjectHub Ultimate V2 — herramienta de control de proyectos (ficha, EDT/WBS, cronograma, ruta crítica, Kanban, curva S, exportación a PDF y Excel) empaquetada como aplicación portátil de Windows: un solo `.exe`, sin instalación y sin internet.
![Plataforma](https://img.shields.io/badge/plataforma-Windows%20x64-0b3a5b)
![Electron](https://img.shields.io/badge/Electron-33-1f8a8a)
![Licencia](https://img.shields.io/badge/licencia-propietaria-lightgrey)
Características
Portátil: copie el `.exe` a una USB o carpeta y ejecútelo. No requiere instalación ni permisos de administrador.
Sin conexión: todas las librerías (Chart.js, jsPDF, html2canvas, SheetJS, ExcelJS) van incluidas.
Datos junto al programa: se guardan en `ProjectHub_Datos/`, al lado del `.exe`.
Carpeta de proyectos: selector nativo de Windows; los proyectos se guardan como `.json` con autoguardado.
Atajos: `F11` pantalla completa · `F12` herramientas de desarrollo.
Descarga
Vaya a la pestaña Releases y descargue `ProjectHub_<versión>_portable.exe`.
> El `.exe` no está firmado digitalmente. La primera vez, SmartScreen puede advertir: elija **Más información → Ejecutar de todas formas**.
Estructura del repositorio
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

Licencia
Software libre
