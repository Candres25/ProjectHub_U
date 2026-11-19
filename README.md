## Descripción

**ProjectHub Ultimate** es una herramienta integral de **control y seguimiento de proyectos** que reúne en una sola aplicación la información de la ficha del proyecto, el cronograma con ruta crítica (CPM), el control de costos con valor ganado (EVM), los riesgos, los cambios y los entregables. Esta versión está empaquetada como **aplicación portátil para Windows**: un único `.exe` que no requiere instalación, permisos de administrador ni conexión a internet.

**Ideal para:** gerentes y directores de proyecto, interventores y equipos de obra que necesitan un tablero de control ejecutivo, informes en PDF y Excel, y trabajar con los datos en su propio equipo o en una USB.

### Módulos

| Módulo | Para qué sirve |
|--------|----------------|
| **Dashboard** | Resumen ejecutivo: curva S, desempeño, distribución del presupuesto, avance por categoría y alertas |
| **Ficha** | Información general del proyecto, equipo y resumen ejecutivo |
| **Hitos** | Hitos contractuales y su estado |
| **Curva S** | Avance planeado vs. real, indicadores EVM, pronósticos y desviaciones |
| **Costos** | Partidas presupuestales y su ejecución |
| **Cronograma** | Actividades del proyecto con listado detallado |
| **Kanban** | Tablero de actividades de la EDT por estado (arrastrar y soltar) |
| **Cambios** | Registro y control de cambios |
| **Riesgos** | Matriz de riesgos, resumen y registro detallado |
| **EDT** | EDT con ruta crítica (CPM), Gantt, diagrama de red y actividades por responsable |
| **Entregables** | Entregables y documentos |
| **Log** | Historial de actividades |
| **Configuración** | Festivos, jornada (incluir o no fines de semana) y ajustes generales |

## Manual rápido

### 1. Primer arranque
1. Descargue `ProjectHub_<versión>_portable.exe` desde [Releases](../../releases) y cópielo a una carpeta o USB.
2. Haga doble clic para abrirlo. Si Windows SmartScreen advierte (el archivo no está firmado), elija **Más información → Ejecutar de todas formas**.
3. La primera vez se crea junto al `.exe` la carpeta **`ProjectHub_Datos`**, donde la aplicación guarda sus datos. Para llevar la aplicación a otro equipo, copie el `.exe` **y** esa carpeta.

### 2. Trabajar con proyectos
1. Abra **📁 Gestión de Proyectos** y pulse **Seleccionar carpeta**: elija la carpeta de Windows donde guardará sus proyectos.
2. **Guardar como:** escriba un nombre; el proyecto se guarda como archivo `.json` en esa carpeta.
3. **Abrir:** pulse **Abrir** en la lista. El proyecto abierto queda marcado como **ACTUAL** y se **autoguarda** con cada cambio.
4. **Nuevo proyecto:** crea uno desde la plantilla. **🗑** elimina el archivo seleccionado (pide confirmación).

> Haga copias de seguridad de la carpeta de proyectos y de `ProjectHub_Datos`.

### 3. Flujo de trabajo recomendado
1. **Configuración:** registre los festivos y defina si el cronograma cuenta fines de semana.
2. **Ficha e Hitos:** complete los datos del proyecto, el equipo y los hitos contractuales.
3. **EDT y Cronograma:** cargue las actividades, duraciones y predecesoras; revise la **ruta crítica**, el Gantt y el diagrama de red.
4. **Costos:** ingrese las partidas presupuestales.
5. **Seguimiento periódico:** actualice el avance en el **Kanban** y las actividades, y consulte **Curva S**, indicadores EVM y **Dashboard**.
6. **Gestión:** registre **Riesgos**, **Cambios** y **Entregables**; el **Log** conserva el historial.

### 4. Exportar e importar
- **PDF:** genere informes con **📥 Generar PDF**; elija antes la **orientación** (vertical u horizontal).
- **Excel (XLSX):** exporte el proyecto, la EDT o la curva S con **📊 Exportar XLSX / Descargar Excel**; importe datos con **📊 Importar XLSX / 📂 Cargar Excel**.
- **Respaldo:** exporte los datos a archivo desde la opción de exportación de datos.

### 5. Atajos y ayuda
| Tecla | Acción |
|-------|--------|
| `F11` | Pantalla completa |
| `F12` | Herramientas de desarrollo (para diagnosticar errores) |

### 6. Solución de problemas
| Problema | Solución |
|----------|----------|
| Windows bloquea o advierte al abrir el `.exe` | *Más información → Ejecutar de todas formas* (no está firmado) |
| No aparecen mis proyectos | Verifique que seleccionó la carpeta correcta en **Gestión de Proyectos** |
| Perdí los datos al cambiar de equipo | Copie también la carpeta `ProjectHub_Datos` que está junto al `.exe` |
| Se abre una sola instancia | Es intencional: abrir el programa otra vez enfoca la ventana existente |
| Un error no se resuelve | Presione `F12`, copie el mensaje de la consola y [abra un reporte](../../issues/new/choose) |
Software libre
