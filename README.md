# ProjectHub Ultimate V1.0

Aplicación de escritorio portátil para planificar, controlar y documentar proyectos. ProjectHub reúne la ficha del proyecto, programación, costos, valor ganado, riesgos, cambios, entregables y notas en una sola interfaz. Esta distribución para Windows se ejecuta desde una carpeta extraída: no instala componentes ni requiere permisos de administrador.

## Descarga y uso en Windows

1. Descarga el archivo `ProjectHub_V1.0_Windows_Portable.zip` desde la sección **Releases** y extrae todo su contenido a una carpeta escribible. No ejecutes el programa directamente dentro del ZIP.
2. Abre `ProjectHub.exe`. La primera ejecución crea la carpeta `ProjectHubData` junto al ejecutable para conservar los datos locales.
3. En **Proyectos**, elige la carpeta donde guardarás los archivos JSON del proyecto. Usa **Guardar como…** para crear un archivo y **Abrir** para cargar uno existente.
4. Usa **Exportar** para crear una copia JSON independiente antes de importar, restablecer o reemplazar información.

No necesitas instalar Node.js, Electron ni un navegador. La aplicación incluye localmente Chart.js, jsPDF y SheetJS para que los gráficos, informes y hojas de cálculo no dependan de una conexión a internet.

> **Aviso de Windows:** el ejecutable distribuido no está firmado digitalmente. SmartScreen o el antivirus pueden mostrar una advertencia de editor desconocido. Descarga el paquete solo desde el repositorio oficial del proyecto.

## Secciones de navegación

1. **Dashboard:** indicadores de cronograma, costos, avance físico, pronóstico, hitos, entregables y alertas.
2. **Ficha del Proyecto:** datos generales y contractuales, equipo y resumen ejecutivo.
3. **Hitos Contractuales:** fechas planeadas y reales, avance, estado y observaciones.
4. **Curva S · EVM:** valores acumulados PV, EV y AC; indicadores de valor ganado y pronósticos. Permite importar y exportar Excel.
5. **Control de Costos:** presupuesto por partidas, comprometido, ejecutado y saldo.
6. **Cronograma:** actividades con responsables, fechas, avance, estado y vista Gantt.
7. **Kanban EDT:** tablero de actividades EDT por estado; admite filtros y cambio de columna por arrastre.
8. **Control de Cambios:** órdenes de cambio, tipo, impacto en costo y plazo y estado.
9. **Riesgos:** registro, matriz de probabilidad e impacto, estrategia, responsable, exposición y exportación.
10. **EDT / WBS · CPM:** estructura jerárquica, dependencias, fechas calculadas, holguras, ruta crítica, Gantt y diagrama de red. Admite calendario laboral, festivos, sugerencias de responsables/etiquetas y Excel/SVG.
11. **Entregables:** código, tipo, responsable, fecha, estado y porcentaje de avance.
12. **Log de Actividad:** bitácora local de acciones recientes.
13. **Configuración:** moneda, formato de fecha, idioma, tema, exportación integral a Markdown, SVG y restablecimiento de datos.
14. **Notas:** notas y tareas con fechas, etiquetas, estado abierto/cerrado, filtros, recordatorios y exportación Markdown.

## Operación y resguardo de datos

- Los datos se guardan localmente. ProjectHub no sincroniza proyectos con la nube ni ofrece colaboración multiusuario.
- Los archivos de proyecto JSON se guardan en la carpeta que selecciones. La carpeta `ProjectHubData` junto al ejecutable contiene las preferencias y el almacenamiento local de la aplicación. Conserva ambas ubicaciones al mover el paquete.
- La plantilla inicial incluye datos de ejemplo. Reemplázalos y revisa la información antes de usarla en un proyecto real.
- La importación JSON reemplaza el estado activo. Exporta una copia antes de importar o restablecer.
- **Cronograma** y **EDT / WBS · CPM** mantienen registros distintos. **Kanban EDT** opera sobre las actividades EDT.
- Las alarmas de Notas se comprueban mientras ProjectHub está abierto. La aplicación no envía recordatorios en segundo plano cuando se cierra.
- ProjectHub registra datos operativos, pero no sustituye aprobaciones contractuales, contabilidad ni auditorías externas. Entregables almacena metadatos; no adjunta archivos documentales.

## Solución rápida de problemas

- **No se abre o no se guarda una carpeta:** extrae el ZIP completo en una ubicación con permisos de escritura y vuelve a seleccionar la carpeta desde **Proyectos**.
- **No aparecen gráficos o exportaciones:** revisa que el paquete extraído incluya la carpeta `resources` del ejecutable y `app.asar`; no ejecutes solo `ProjectHub.exe` fuera de su carpeta.
- **Los indicadores aparecen en cero:** completa la Ficha y los datos de origen en Curva S, Costos, Hitos o Entregables.
- **Quieres volver a una versión anterior de los datos:** importa un JSON exportado previamente.

## Desarrollo y compilación

El repositorio contiene el HTML original, el proceso Electron y las bibliotecas locales. Con Node.js 22 o posterior y Python 3, instala las dependencias y crea el paquete Windows x64:

```bash
npm install
npm run build:win
```

El ejecutable y sus recursos se generan en `dist/ProjectHub-win32-x64/`. La salida se puede copiar a una carpeta y comprimir para distribuirla sin instalador.

## Licencia

ProjectHub se distribuye bajo **GNU General Public License v3.0 (GPL-3.0-only)**. Consulta `LICENSE.txt`. Los avisos de las bibliotecas incluidas están en `THIRD_PARTY_NOTICES.md`.
