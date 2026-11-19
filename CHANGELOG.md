# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [2.0.1] - 2026-11-18
### Corregido
- Error `Failed to execute 'showDirectoryPicker'... File picker already active` al seleccionar la carpeta de proyectos. Ahora se usa el diálogo nativo de Windows con acceso a archivos vía IPC de Electron.

## [2.0.0] - 2026-11-18
### Añadido
- Empaquetado de ProjectHub Ultimate V2.0 como aplicación portátil de Windows (Electron).
- Librerías (Chart.js, jsPDF, html2canvas, SheetJS, ExcelJS) incluidas localmente: funciona sin internet.
- Datos de la app en la carpeta `ProjectHub_Datos`, junto al .exe.
