Descripción
ProjectHub Ultimate es una herramienta integral de control y seguimiento de proyectos que reúne en una sola aplicación la ficha del proyecto, el cronograma con ruta crítica (CPM), el control de costos con valor ganado (EVM), los riesgos, los cambios y los entregables. Esta versión (V2.5) está empaquetada como aplicación portátil para Windows: un único `.exe` que no requiere instalación, permisos de administrador ni conexión a internet.
Ideal para: gerentes y directores de proyecto, interventores y equipos de obra que necesitan un tablero ejecutivo, informes en PDF, Excel y Markdown, y trabajar con sus datos en su propio equipo o en una USB.
Módulos
Módulo	Para qué sirve
Dashboard	Resumen ejecutivo: Curva S, desempeño, distribución del presupuesto, avance por categoría y alertas
Ficha del Proyecto	Información general, equipo del proyecto y resumen ejecutivo
Hitos Contractuales	Hitos con fechas planeadas/reales y su estado
Curva S · EVM	Avance planeado vs. real por mes, indicadores EVM, pronósticos y desviaciones
Control de Costos	Partidas presupuestales: presupuesto, comprometido y ejecutado
Cronograma	Actividades del proyecto con listado detallado
Kanban EDT	Tablero de actividades por estado (arrastrar y soltar), con filtros Todas / Críticas / Sin holgura
Control de Cambios	Registro de órdenes de cambio (OC) con impacto en costo y tiempo
Riesgos	Matriz de riesgos (probabilidad × impacto), resumen y registro detallado con causa raíz y plan de mejora
EDT / WBS · CPM	Actividades jerárquicas con predecesoras, ruta crítica, Gantt, diagrama de red y carga por responsable
Entregables	Entregables y documentos
Log de Actividad	Historial de lo que se hace en la aplicación
Configuración	Moneda, formato de fecha, serie de IDs de riesgos, festivos (incluye Festivos Colombia), jornada laboral y exportación a Markdown
Además: tema claro/oscuro, informe PDF del proyecto (vertical u horizontal), exportación a Excel, Markdown (optimizado para Joplin, Obsidian y GitHub), diagrama de red en SVG y respaldo/restauración en JSON.
Manual rápido
1. Primer arranque
Descargue `ProjectHub_<versión>_portable.exe` desde Releases y cópielo a una carpeta o USB.
Haga doble clic para abrirlo. Si Windows SmartScreen advierte (el archivo no está firmado), elija Más información → Ejecutar de todas formas.
La primera vez se crea junto al `.exe` la carpeta `ProjectHub_Datos`, donde la aplicación guarda sus datos internos. Para llevar la aplicación a otro equipo, copie el `.exe` y esa carpeta.
2. Trabajar con proyectos
Abra Gestión de Proyectos y pulse 📂 Seleccionar carpeta: elija la carpeta de Windows donde guardará sus proyectos.
💾 Guardar como…: escriba un nombre en el cuadro que aparece; el proyecto se guarda como archivo `.json` en esa carpeta.
Abrir: pulse el botón en la lista. El proyecto abierto queda marcado como ACTUAL y se autoguarda con cada cambio.
✨ Nuevo proyecto parte de la plantilla; 🗑 elimina el archivo (pide confirmación); 🔄 Actualizar recarga la lista.
> Haga copias de seguridad de la carpeta de proyectos y de `ProjectHub_Datos`.
3. Flujo de trabajo recomendado
Configuración: defina moneda y formato de fecha; cargue los festivos (🇨🇴 Festivos Colombia o agréguelos a mano) y pulse Guardar configuración.
Ficha e Hitos: complete los datos del proyecto, el equipo y los hitos contractuales.
EDT / WBS · CPM: cree las actividades (+ Nueva Actividad) con duración, padre y dependencias; pulse 🔄 Recalcular y revise la ruta crítica, el Gantt y el 🕸️ Diagrama de Red.
Control de Costos y Curva S: registre las partidas (+ Nueva Partida) y los datos mensuales (Editar datos mensuales) para obtener los indicadores EVM.
Seguimiento periódico: mueva las tarjetas del Kanban, actualice el avance y consulte el Dashboard.
Gestión: registre Riesgos, Cambios (OC) y Entregables; el Log conserva el historial.
4. Exportar, importar y respaldar
Acción	Dónde
Informe PDF del proyecto	Botón PDF → elegir orientación → 📥 Generar PDF
Excel completo del proyecto	Botón 📊 Excel
Excel de EDT, de Curva S o de Riesgos	📊 Exportar / 📊 Descargar Excel en cada módulo
Importar EDT desde Excel	📂 Cargar Excel
Diagrama de red en imagen vectorial	🧬 Red · SVG / ⬇ Exportar SVG
Respaldo del proyecto en JSON	Exportar / Importar
Proyecto completo en Markdown	Configuración → 📝 Exportar todo el proyecto en Markdown
Al exportar, Windows pregunta dónde guardar el archivo.
Markdown: en Configuración puede 👁 Vista previa, 📥 Descargar Markdown o 📋 Copiar al portapapeles. El documento incluye ficha, EVM, cronograma, riesgos, Kanban y diagramas Mermaid. Opciones: anexo JSON (para reimportar sin pérdida), anexo de bitácora y front-matter YAML (déjelo apagado para Joplin). En Joplin: Archivo → Importar → MD - Markdown y seleccione el archivo.
5. Atajos
Tecla	Acción
`F11`	Pantalla completa
`F12`	Herramientas de desarrollo (para diagnosticar errores)
6. Solución de problemas
Problema	Solución
Windows bloquea o advierte al abrir el `.exe`	Más información → Ejecutar de todas formas (no está firmado)
No aparecen mis proyectos	Verifique que seleccionó la carpeta correcta en Gestión de Proyectos
Perdí los datos al cambiar de equipo	Copie también la carpeta `ProjectHub_Datos` que está junto al `.exe`
«No hay actividades EDT con duración» al exportar la red	Cree actividades con duración mayor a 0 en EDT / WBS · CPM
Al abrir de nuevo solo veo la misma ventana	Es intencional: solo se permite una instancia abierta
Un error no se resuelve	Presione `F12`, copie el mensaje de la consola y abra un reporte



# ProjectHub Importer — plugin para Super Productivity

Importa el tablero **«Kanban · Actividades EDT»** de un proyecto guardado con **ProjectHub** (archivo `.json`) y lo monta como un proyecto de **Super Productivity**, con todas las actividades y sus características.

## Instalación

1. En Super Productivity abra **Ajustes → Plugins**.
2. Pulse **Cargar plugin desde archivo** (en la versión de escritorio: *Choose Plugin File*) y elija `projecthub-importer.zip`.
3. Active el plugin. Aparecerán la entrada de menú **«Importar desde ProjectHub»** y el botón **ProjectHub** en la barra superior.

## Uso

1. Abra **Importar desde ProjectHub**.
2. Elija (o arrastre) el `.json` que guardó con **💾 Guardar como…** o **Exportar** en ProjectHub.
3. Revise la **vista previa**: actividades, estados, fechas calculadas, holgura y ruta crítica.
4. Ajuste las **opciones** y pulse **Importar a Super Productivity**.

En `ejemplo/proyecto_ejemplo_ProjectHub.json` hay un proyecto de muestra para probar.

## Qué se importa

Se importan las mismas actividades que muestra el Kanban de ProjectHub: las **actividades hoja con duración mayor a 0**. Las fases (duración 0) no son tarjetas, pero se pueden usar como agrupación.

| En ProjectHub | En Super Productivity |
|---|---|
| Proyecto (nombre y código) | Proyecto «Nombre [CÓDIGO]» |
| Actividad (código + nombre) | Tarea «1.2 · Diseños arquitectónicos» |
| Columna Kanban | Etiqueta «Kanban: Por Hacer / En Progreso / En Revisión / Completada»; las *Completadas* se marcan como hechas |
| Etiquetas de la tarjeta | Etiquetas con el mismo nombre |
| Responsables | Etiquetas «👤 Nombre» |
| Ruta crítica (holgura ≤ 0) | Etiqueta «Ruta crítica» |
| Fecha de fin (calculada con el CPM) | Fecha límite de la tarea |
| Duración (días) | Estimación de tiempo = días × horas por día (8 h por defecto) |
| Inicio, fin, duración, holgura, predecesoras, nivel, fase | Notas de la tarea (Markdown) |

**Fechas y ruta crítica:** el `.json` no guarda las fechas calculadas, así que el plugin reproduce el cálculo CPM de ProjectHub (calendario laboral, festivos, fines de semana, fechas de inicio manuales y dependencias). Se verificó contra el código original de la app con 9 escenarios y 531 filas, con resultados idénticos.

### Organización

- **Tareas independientes (recomendado):** cada actividad es una tarea con sus etiquetas y fechas. La fase puede añadirse como etiqueta.
- **Subtareas agrupadas bajo su fase:** las fases son tareas padre y las actividades, subtareas. Super Productivity no admite etiquetas en subtareas, por lo que estado, responsables y fechas quedan en las notas.

## Volver a importar (sincronizar)

Cada tarea importada lleva en sus notas una marca `— ProjectHub · CÓDIGO · #id —`. Si importa otra vez el mismo proyecto y elige **Sincronizar con el existente**:

- las actividades nuevas se crean;
- las ya importadas se **actualizan** (estado, hecha/no hecha, fechas, etiquetas de estado y notas);
- no se duplica nada;
- se **respetan** sus etiquetas propias y lo que haya escrito en las notas debajo de la marca;
- no se reordena el proyecto.

## Limitaciones

- La importación es de ProjectHub hacia Super Productivity; los cambios hechos en Super Productivity no vuelven a ProjectHub.
- Las actividades borradas en ProjectHub no se eliminan de Super Productivity.
- Super Productivity admite un solo nivel de subtareas.
