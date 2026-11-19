# Incorporar una nueva versión de la app (HTML)

1. Reemplace `src/renderer/index.html` por el nuevo archivo.
2. En su `<head>`, sustituya las URL de CDN por las rutas locales y añada el shim **antes** de las demás:

   ```html
   <script src="electron-shim.js"></script>
   <script src="lib/chart.umd.min.js"></script>
   <script src="lib/chartjs-plugin-annotation.min.js"></script>
   <script src="lib/html2canvas.min.js"></script>
   <script src="lib/jspdf.umd.min.js"></script>
   <script src="lib/xlsx.full.min.js"></script>
   <script src="lib/exceljs.min.js"></script>
   ```
3. Si la nueva versión usa otra librería externa, agréguela a `devDependencies` y a la lista de `scripts/copy-libs.js`.
4. Si usa otras APIs del navegador sin soporte en Electron (p. ej. `showOpenFilePicker`, `showSaveFilePicker`), extienda `electron-shim.js` y `src/main/main.js`.
5. `npm test`, actualice `version` y `CHANGELOG.md`, y publique la etiqueta (ver README).

Para revisar dependencias externas rápidamente:

```bash
grep -oE 'https?://[^"'"'"' )]+\.(js|css)' src/renderer/index.html | sort -u
```
