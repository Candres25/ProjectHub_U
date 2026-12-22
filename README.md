# Descripción corta

```
ProjectHub Ultimate V2.5 como aplicación portátil para Windows: control de proyectos con EDT/WBS, ruta crítica (CPM), Curva S y valor ganado (EVM), Kanban, riesgos, cambios y entregables. Un solo .exe, sin instalación y sin internet. Exporta a PDF, Excel, Markdown y JSON.
```

### Temas (Topics)

`project-management` `gantt` `critical-path` `earned-value` `wbs` `kanban` `electron` `portable` `windows` `offline` `spanish`

### Frase para el inicio del README

> **ProjectHub Ultimate** — control y seguimiento de proyectos en un único `.exe` portátil para Windows. Sin instalación, sin internet.

### Texto para la Release

```
ProjectHub Ultimate V2.5 — versión portátil para Windows x64.
Descargue el .exe, ejecútelo y listo (no requiere instalación ni internet).
Si SmartScreen advierte (el archivo no está firmado): «Más información → Ejecutar de todas formas».
```

## Manual de la herramienta

### Manual rápido

#### 1. Primer arranque
1. Descargue `ProjectHub_<versión>_portable.exe` desde [Releases](../../releases) y cópielo a una carpeta o USB.
2. Haga doble clic para abrirlo. Si Windows SmartScreen advierte (el archivo no está firmado), elija **Más información → Ejecutar de todas formas**.
3. La primera vez se crea junto al `.exe` la carpeta **`ProjectHub_Datos`**, donde la aplicación guarda sus datos internos. Para llevar la aplicación a otro equipo, copie el `.exe` **y** esa carpeta.

#### 2. Trabajar con proyectos
1. Abra **Gestión de Proyectos** y pulse **📂 Seleccionar carpeta**: elija la carpeta de Windows donde guardará sus proyectos.
   <img width="1897" height="905" alt="image" src="https://github.com/user-attachments/assets/645f37c5-4d2d-479f-bbe9-2b76ec186a78" />

3. **💾 Guardar como…**: escriba un nombre en el cuadro que aparece; el proyecto se guarda como archivo `.json` en esa carpeta.
4. **Abrir**: pulse el botón en la lista. El proyecto abierto queda marcado como **ACTUAL** y se **autoguarda** con cada cambio.
5. **✨ Nuevo proyecto** parte de la plantilla; **🗑** elimina el archivo (pide confirmación); **🔄 Actualizar** recarga la lista.

> Haga copias de seguridad de la carpeta de proyectos y de `ProjectHub_Datos`.

#### 3. Flujo de trabajo recomendado
1. **Configuración:** defina moneda y formato de fecha; cargue los festivos (**🇨🇴 Festivos Colombia** o agréguelos a mano) y pulse **Guardar configuración**.
   <img width="1892" height="906" alt="image" src="https://github.com/user-attachments/assets/c8444675-178e-4ade-b860-87d9dbd93e9c" />

3. **Ficha e Hitos:** complete los datos del proyecto, el equipo y los hitos contractuales.
<img width="1891" height="897" alt="image" src="https://github.com/user-attachments/assets/10f2cdd4-cd35-46c3-bf32-c73e4ef03773" />

5. **EDT / WBS · CPM:** cree las actividades (**+ Nueva Actividad**) con duración, padre y dependencias; pulse **🔄 Recalcular** y revise la ruta crítica, el Gantt y el **🕸️ Diagrama de Red**.
<img width="1897" height="907" alt="image" src="https://github.com/user-attachments/assets/98dd4383-8061-48ec-9b06-59f8bc528f4e" />
   
7. **Control de Costos y Curva S:** registre las partidas (**+ Nueva Partida**) y los datos mensuales (**Editar datos mensuales**) para obtener los indicadores EVM.
<img width="1901" height="896" alt="image" src="https://github.com/user-attachments/assets/acd1b4d0-2adb-48f5-9742-6f05486cf86e" />

9. **Seguimiento periódico:** mueva las tarjetas del **Kanban**, actualice el avance y consulte el **Dashboard**.
<img width="1877" height="900" alt="image" src="https://github.com/user-attachments/assets/36a2644f-9aa2-4fd6-b41a-0531db2e7989" />
    
11. **Gestión:** registre **Riesgos**, **Cambios (OC)** y **Entregables**; el **Log** conserva el historial.
<img width="1895" height="907" alt="image" src="https://github.com/user-attachments/assets/9722741f-07b6-4836-9293-912dc84179bb" />

#### 4. Exportar, importar y respaldar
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

#### 5. Atajos
| Tecla | Acción |
|-------|--------|
| `F11` | Pantalla completa |
| `F12` | Herramientas de desarrollo (para diagnosticar errores) |

#### 6. Solución de problemas
| Problema | Solución |
|----------|----------|
| Windows bloquea o advierte al abrir el `.exe` | *Más información → Ejecutar de todas formas* (no está firmado) |
| No aparecen mis proyectos | Verifique que seleccionó la carpeta correcta en **Gestión de Proyectos** |
| Perdí los datos al cambiar de equipo | Copie también la carpeta `ProjectHub_Datos` que está junto al `.exe` |
| «No hay actividades EDT con duración» al exportar la red | Cree actividades con duración mayor a 0 en **EDT / WBS · CPM** |
| Al abrir de nuevo solo veo la misma ventana | Es intencional: solo se permite una instancia abierta |
| Un error no se resuelve | Presione `F12`, copie el mensaje de la consola y [abra un reporte](../../issues/new/choose) |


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


GPL-3.0 (GNU General Public License v3)
