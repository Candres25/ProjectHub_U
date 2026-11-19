// Copia las librerías de terceros desde node_modules a src/renderer/lib
// para que la app funcione 100 % sin internet (sin CDN).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dest = path.join(root, 'src', 'renderer', 'lib');

const libs = [
  ['chart.js/dist/chart.umd.js', 'chart.umd.min.js'],
  ['chartjs-plugin-annotation/dist/chartjs-plugin-annotation.min.js', 'chartjs-plugin-annotation.min.js'],
  ['html2canvas/dist/html2canvas.min.js', 'html2canvas.min.js'],
  ['jspdf/dist/jspdf.umd.min.js', 'jspdf.umd.min.js'],
  ['xlsx/dist/xlsx.full.min.js', 'xlsx.full.min.js'],
  ['exceljs/dist/exceljs.min.js', 'exceljs.min.js']
];

fs.mkdirSync(dest, { recursive: true });
for (const [from, to] of libs) {
  const src = path.join(root, 'node_modules', from);
  if (!fs.existsSync(src)) {
    console.error(`Falta ${from}. Ejecute "npm ci" primero.`);
    process.exit(1);
  }
  fs.copyFileSync(src, path.join(dest, to));
}
console.log(`Librerías copiadas a ${path.relative(root, dest)} (${libs.length})`);
