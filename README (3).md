# ProjectHub Portable

![Plataforma](https://img.shields.io/badge/plataforma-Windows%20x64-0b3a5b)
![Electron](https://img.shields.io/badge/Electron-33-1f8a8a)
![Licencia](https://img.shields.io/badge/licencia-propietaria-lightgrey)

## Descripción

**ProjectHub Ultimate** es una herramienta integral de **control y seguimiento de proyectos** que reúne en una sola aplicación la ficha del proyecto, el cronograma con **ruta crítica (CPM)**, el control de costos con **valor ganado (EVM)**, los riesgos, los cambios y los entregables. Esta versión (V2.5) está empaquetada como **aplicación portátil para Windows**: un único `.exe` que no requiere instalación, permisos de administrador ni conexión a internet.

**Ideal para:** gerentes y directores de proyecto, interventores y equipos de obra que necesitan un tablero ejecutivo, informes en PDF, Excel y Markdown, y trabajar con sus datos en su propio equipo o en una USB.

### Módulos

| Módulo | Para qué sirve |
|--------|----------------|
| **Dashboard** | Resumen ejecutivo: Curva S, desempeño, distribución del presupuesto, avance por categoría y alertas |
| **Ficha del Proyecto** | Información general, equipo del proyecto y resumen ejecutivo |
| **Hitos Contractuales** | Hitos con fechas planeadas/reales y su estado |
| **Curva S · EVM** | Avance planeado vs. real por mes, indicadores EVM, pronósticos y desviaciones |
| **Control de Costos** | Partidas presupuestales: presupuesto, comprometido y ejecutado |
| **Cronograma** | Actividades del proyecto con listado detallado |
| **Kanban EDT** | Tablero de actividades por estado (arrastrar y soltar), con filtros *Todas / Críticas / Sin holgura* |
| **Control de Cambios** | Registro de órdenes de cambio (OC) con impacto en costo y tiempo |
| **Riesgos** | Matriz de riesgos (probabilidad × impacto), resumen y registro detallado con causa raíz y plan de mejora |
| **EDT / WBS · CPM** | Actividades jerárquicas con predecesoras, ruta crítica, Gantt, diagrama de red y carga por responsable |
| **Entregables** | Entregables y documentos |
| **Log de Actividad** | Historial de lo que se hace en la aplicación |
| **Configuración** | Moneda, formato de fecha, serie de IDs de riesgos, festivos (incluye *Festivos Colombia*), jornada laboral y exportación a Markdown |

Además: **tema claro/oscuro**, informe **PDF** del proyecto (vertical u horizontal), exportación a **Excel**, **Markdown** (optimizado para Joplin, Obsidian y GitHub), diagrama de red en **SVG** y respaldo/restauración en **JSON**.

## Manual rápido

### 1. Primer arranque
1. Descargue `ProjectHub_<versión>_portable.exe` desde [Releases](../../releases) y cópielo a una carpeta o USB.
2. Haga doble clic para abrirlo. Si Windows SmartScreen advierte (el archivo no está firmado), elija **Más información → Ejecutar de todas formas**.
3. La primera vez se crea junto al `.exe` la carpeta **`ProjectHub_Datos`**, donde la aplicación guarda sus datos internos. Para llevar la aplicación a otro equipo, copie el `.exe` **y** esa carpeta.

### 2. Trabajar con proyectos
1. Abra **Gestión de Proyectos** y pulse **📂 Seleccionar carpeta**: elija la carpeta de Windows donde guardará sus proyectos.
2. **💾 Guardar como…**: escriba un nombre en el cuadro que aparece; el proyecto se guarda como archivo `.json` en esa carpeta.
3. **Abrir**: pulse el botón en la lista. El proyecto abierto queda marcado como **ACTUAL** y se **autoguarda** con cada cambio.
4. **✨ Nuevo proyecto** parte de la plantilla; **🗑** elimina el archivo (pide confirmación); **🔄 Actualizar** recarga la lista.

> Haga copias de seguridad de la carpeta de proyectos y de `ProjectHub_Datos`.

### 3. Flujo de trabajo recomendado
1. **Configuración:** defina moneda y formato de fecha; cargue los festivos (**🇨🇴 Festivos Colombia** o agréguelos a mano) y pulse **Guardar configuración**.
2. **Ficha e Hitos:** complete los datos del proyecto, el equipo y los hitos contractuales.
3. **EDT / WBS · CPM:** cree las actividades (**+ Nueva Actividad**) con duración, padre y dependencias; pulse **🔄 Recalcular** y revise la ruta crítica, el Gantt y el **🕸️ Diagrama de Red**.
4. **Control de Costos y Curva S:** registre las partidas (**+ Nueva Partida**) y los datos mensuales (**Editar datos mensuales**) para obtener los indicadores EVM.
5. **Seguimiento periódico:** mueva las tarjetas del **Kanban**, actualice el avance y consulte el **Dashboard**.
6. **Gestión:** registre **Riesgos**, **Cambios (OC)** y **Entregables**; el **Log** conserva el historial.

### 4. Exportar, importar y respaldar
| Acción | Dónde |
|--------|-------|
| Informe PDF del proyecto | Botón **PDF** → elegir orientación → **📥 Generar PDF** |
| Excel completo del proyecto | Botón **📊 Excel** |
| Excel de EDT, de Curva S o de Riesgos | **📊 Exportar** / **📊 Descargar Excel** en cada módulo |
| Importar EDT desde Excel | **📂 Cargar Excel** |
| Diagrama de red en imagen vectorial | **🧬 Red · SVG** / **⬇ Exportar SVG** |
| Respaldo del proyecto en JSON | **Exportar** / **Importar** |
| Proyecto completo en Markdown | **Configuración → 📝 Exportar todo el proyecto en Markdown** |

Al exportar, Windows pregunta dónde guardar el archivo.

**Markdown:** en Configuración puede **👁 Vista previa**, **📥 Descargar Markdown** o **📋 Copiar al portapapeles**. El documento incluye ficha, EVM, cronograma, riesgos, Kanban y diagramas Mermaid. Opciones: anexo JSON (para reimportar sin pérdida), anexo de bitácora y *front-matter* YAML (déjelo apagado para Joplin). En Joplin: **Archivo → Importar → MD - Markdown** y seleccione el archivo.

### 5. Atajos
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
| «No hay actividades EDT con duración» al exportar la red | Cree actividades con duración mayor a 0 en **EDT / WBS · CPM** |
| Al abrir de nuevo solo veo la misma ventana | Es intencional: solo se permite una instancia abierta |
| Un error no se resuelve | Presione `F12`, copie el mensaje de la consola y [abra un reporte](../../issues/new/choose) |

## Características

- **Portátil:** copie el `.exe` a una USB o carpeta y ejecútelo. No requiere instalación ni permisos de administrador.
- **Sin conexión:** todas las librerías (Chart.js, jsPDF, SheetJS) van incluidas.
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
│   ├── main/main.js             # Proceso principal: ventana, modo portable, IPC de archivos y diálogo de texto
│   ├── preload/                 # Puentes seguros (contextBridge): preload.js y prompt-preload.js
│   └── renderer/
│       ├── index.html           # La aplicación ProjectHub (HTML + JS + CSS en un archivo)
│       ├── electron-shim.js     # Sustituye showDirectoryPicker y prompt() por diálogos nativos
│       ├── prompt.html / .js    # Cuadro de texto que reemplaza a prompt() (Electron no lo soporta)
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
npm test          # prueba de humo, 19 comprobaciones (en Linux: xvfb-run -a npm test)
npm run dist      # genera dist/ProjectHub_<versión>_portable.exe
```

En Windows también puede hacer doble clic en `COMPILAR.bat`.

## Publicar una versión

1. Actualice `version` en `package.json` y añada la entrada en `CHANGELOG.md`.
2. Confirme y suba los cambios a `main`.
3. Cree y suba la etiqueta:
   ```bash
   git tag v2.5.0
   git push origin v2.5.0
   ```
4. GitHub Actions ejecuta la prueba, compila el `.exe` en Windows y lo adjunta a una *Release* automáticamente.

Más detalles en [docs/COMPILAR.md](docs/COMPILAR.md).

## Actualizar la aplicación (nuevo HTML)

Reemplace `src/renderer/index.html` conservando las etiquetas `<script>` locales; guía paso a paso en [docs/ACTUALIZAR_APP.md](docs/ACTUALIZAR_APP.md).

## Licencia

Software propietario — ver [LICENSE](LICENSE).
