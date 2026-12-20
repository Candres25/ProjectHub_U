# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [2.5.0] - 2026-12-19
### Añadido
- Empaquetado de ProjectHub Ultimate **V2.5**: exportación del proyecto completo a **Markdown** (descargar, vista previa y copiar al portapapeles, optimizado para Joplin) y del diagrama de red a **SVG**.
- La prueba de humo pasa a 19 comprobaciones (incluye Markdown, portapapeles y SVG).

### Cambiado
- Se elimina la librería ExcelJS (la V2.5 ya no la usa; el Excel se genera con SheetJS). El .exe incluye solo 4 librerías.

## [2.3.0] - 2026-12-16
### Añadido
- Empaquetado de ProjectHub Ultimate **V2.3** (tema claro/oscuro, moneda y formato de fecha, Excel completo y de riesgos, informe PDF, respaldo JSON).
- Reestructuración del proyecto para GitHub (`src/`, scripts, CI con GitHub Actions, documentación).
- Prueba de humo ampliada a 13 comprobaciones (incluye exportación a JSON, Excel y PDF).

### Corregido
- **«Guardar como…» fallaba en el .exe**: Electron no soporta `window.prompt()`. Se reemplaza por un cuadro de diálogo propio (`Aceptar`/`Cancelar`/`Enter`/`Esc`).
- `copy-libs` limpia la carpeta de librerías antes de copiar (evita restos de versiones anteriores).

### Cambiado
- Se elimina la librería html2canvas (la V2.3 ya no la usa).

## [2.0.1] - 2026-11-18
### Corregido
- Error `Failed to execute 'showDirectoryPicker'... File picker already active` al seleccionar la carpeta de proyectos. Ahora se usa el diálogo nativo de Windows con acceso a archivos vía IPC de Electron.

## [2.0.0] - 2026-11-18
### Añadido
- Empaquetado de ProjectHub Ultimate V2.0 como aplicación portátil de Windows (Electron).
- Librerías (Chart.js, jsPDF, html2canvas, SheetJS, ExcelJS) incluidas localmente: funciona sin internet.
- Datos de la app en la carpeta `ProjectHub_Datos`, junto al .exe.
