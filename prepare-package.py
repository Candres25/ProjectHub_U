from pathlib import Path
import shutil

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / 'ProjectHub_V1.0.html'
APP = ROOT / 'desktop-app' / 'app'
VENDOR = APP / 'vendor'

if not SOURCE.is_file():
    raise SystemExit(f'No se encontró la aplicación vigente: {SOURCE}')

html = SOURCE.read_text(encoding='utf-8')

# Las cuatro bibliotecas que antes se descargaban en cada apertura quedan incluidas.
remote_to_local = {
    'https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js': './vendor/chart.umd.js',
    'https://cdn.jsdelivr.net/npm/chartjs-plugin-annotation@3.0.1/dist/chartjs-plugin-annotation.min.js': './vendor/chartjs-plugin-annotation.min.js',
    'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js': './vendor/jspdf.umd.min.js',
    'https://cdn.sheetjs.com/xlsx-0.20.1/package/dist/xlsx.full.min.js': './vendor/xlsx.full.min.js',
}
for remote, local in remote_to_local.items():
    if remote not in html:
        raise SystemExit(f'No se encontró la dependencia esperada en la aplicación: {remote}')
    html = html.replace(remote, local, 1)

html = html.replace(
    'let dirHandle=null,fileHandle=null,projName="",dragAct=null,dragEnt=null,kbDrag=null;',
    '''const desktopMode=!!window.projectHubDesktop;
const savedDesktopProject=desktopMode?localStorage.getItem("projectHubPortableActiveProject"):null;
let dirHandle=null,fileHandle=savedDesktopProject?{name:savedDesktopProject}:null,projName=savedDesktopProject?savedDesktopProject.replace(/\\.json$/i,""):"",dragAct=null,dragEnt=null,kbDrag=null;''',
    1
)

html = html.replace(
    'if(dirHandle&&fileHandle)autoSave().catch(()=>{});',
    'if((dirHandle&&fileHandle)||(desktopMode&&fileHandle))autoSave().catch(()=>{});',
    1
)

start_marker = '/* ═════ PROYECTOS ═════ */'
end_marker = '/* ═════ EQUIPO / HOJAS ═════ */'
start = html.find(start_marker)
end = html.find(end_marker, start + len(start_marker))
if start < 0 or end < 0:
    raise SystemExit('No se encontró el bloque original de gestión de proyectos.')

project_manager = r'''/* ═════ PROYECTOS ═════ */
const fsOK=()=>desktopMode||typeof window.showDirectoryPicker==="function";
async function openProjects(){
document.getElementById("projModal").classList.add("on");
if(desktopMode&&!dirHandle){try{dirHandle=await window.projectHubDesktop.getProjectDirectory();}catch(e){dirHandle=null;}}
document.getElementById("projWarn").innerHTML=fsOK()?"":'<div class="errbox">⚠️ Tu navegador no soporta acceso a carpetas. Usa Chrome o Edge de escritorio, o Exportar/Importar JSON.</div>';
if(dirHandle){document.getElementById("pfolder").style.display="block";document.getElementById("pfolderName").innerHTML="<code>"+esc(dirHandle.name)+"</code>";await listProjects();}}
function closeProjects(){document.getElementById("projModal").classList.remove("on");}
async function pickFolder(){if(!fsOK()){toast("Usa Chrome o Edge de escritorio","bad");return;}
try{
if(desktopMode){const chosen=await window.projectHubDesktop.chooseProjectDirectory();if(!chosen)return;
if(!dirHandle||dirHandle.path!==chosen.path){fileHandle=null;projName="";localStorage.removeItem("projectHubPortableActiveProject");updateChip();}
dirHandle=chosen;document.getElementById("pfolder").style.display="block";document.getElementById("pfolderName").innerHTML="<code>"+esc(chosen.name)+"</code>";
addLog("Carpeta: "+chosen.name);saveData(true);toast('Carpeta "'+chosen.name+'" seleccionada',"ok");await listProjects();return;}
const h=await window.showDirectoryPicker({mode:"readwrite"});let p=await h.queryPermission({mode:"readwrite"});
if(p!=="granted")p=await h.requestPermission({mode:"readwrite"});if(p!=="granted"){toast("Permiso denegado","bad");return;}
dirHandle=h;document.getElementById("pfolder").style.display="block";document.getElementById("pfolderName").innerHTML="<code>"+esc(h.name)+"</code>";
addLog("Carpeta: "+h.name);saveData(true);toast('Carpeta "'+h.name+'" seleccionada',"ok");await listProjects();}
catch(e){if(e.name!=="AbortError")toast("Error: "+e.message,"bad");}}
async function listProjects(){const box=document.getElementById("projList");
if(!dirHandle){box.innerHTML='<div class="warnbox">⚠️ No hay carpeta seleccionada.</div>';return;}
try{let out=[];
if(desktopMode){out=await window.projectHubDesktop.listProjects();out=out.map(p=>({...p,mtime:new Date(p.mtime)}));}
else{for await(const en of dirHandle.values()){if(en.kind==="file"&&en.name.toLowerCase().endsWith(".json")){
try{const f=await en.getFile(),d=JSON.parse(await f.text());const ea=Array.isArray(d.edt)?d.edt:(Array.isArray(d.edtActividades)?d.edtActividades:[]);
out.push({file:en.name,size:f.size,mtime:new Date(f.lastModified),nombre:(d.ficha&&d.ficha.nombre)||"Sin nombre",codigo:(d.ficha&&d.ficha.codigo)||"—",n:ea.length});}catch(e){}}}}
out.sort((a,b)=>b.mtime-a.mtime);
if(!out.length){box.innerHTML='<div class="empty"><span class="em">📂</span><b>Carpeta vacía</b></div>';return;}
box.innerHTML='<div style="font-size:11px;color:var(--text3);margin-bottom:8px;font-weight:700">'+out.length+' proyecto(s)</div><div class="plist">'+out.map(p=>{
const cur=fileHandle&&fileHandle.name===p.file,sz=p.size<1024?p.size+" B":p.size<1048576?(p.size/1024).toFixed(1)+" KB":(p.size/1048576).toFixed(1)+" MB";
return'<div class="pitem'+(cur?" cur":"")+'"><div class="pic">'+(cur?"✅":"📄")+'</div><div class="pin"><div class="pn">'+esc(p.nombre)+(cur?' <span class="badge b-ok">ACTUAL</span>':"")+'</div><div class="pm"><span>📁 '+esc(p.file)+'</span><span>🏷️ '+esc(p.codigo)+'</span><span>🗂️ '+p.n+' act.</span><span>📅 '+p.mtime.toLocaleString(DATA.config.fecha||"es-ES")+'</span><span>💾 '+sz+'</span></div></div><div style="display:flex;gap:5px"><button class="btn btn-p btn-sm" onclick="openProject(\''+p.file.replace(/'/g,"\\'")+'\')"'+(cur?" disabled":"")+'>'+(cur?"Abierto":"Abrir")+'</button><button class="icon-btn del" onclick="delProject(\''+p.file.replace(/'/g,"\\'")+'\')">🗑</button></div></div>';}).join("")+'</div>';}
catch(e){box.innerHTML='<div class="errbox">Error al listar: '+esc(e.message)+'</div>';}}
async function openProject(name){if(!dirHandle)return;try{
let fh,jsonText;if(desktopMode){fh={name};jsonText=await window.projectHubDesktop.readProject(name);}
else{fh=await dirHandle.getFileHandle(name);jsonText=await(await fh.getFile()).text();}
DATA=normalizeData(JSON.parse(jsonText));fileHandle=fh;projName=name.replace(/\.json$/i,"");if(desktopMode)localStorage.setItem("projectHubPortableActiveProject",name);
saveData(true);applyTheme();renderAll();refreshEdt();renderKanban();renderFicha();updateChip();
addLog("Proyecto abierto: "+name);saveData(true);closeProjects();toast('Proyecto "'+DATA.ficha.nombre+'" abierto',"ok");}catch(e){toast("Error: "+e.message,"bad");}}
async function saveProjectAs(){if(!dirHandle){toast("Selecciona una carpeta primero","bad");openProjects();return;}
const n=prompt("Nombre del archivo (sin extensión):",(DATA.ficha.codigo||"proyecto")+"_"+today());if(!n)return;
const safe=n.replace(/[^\w\-. áéíóúÁÉÍÓÚñÑ]/g,"_").trim();if(!safe){toast("Nombre inválido","bad");return;}
try{const filename=safe+".json";let fh;
if(desktopMode){await window.projectHubDesktop.writeProject(filename,JSON.stringify(DATA,null,2));fh={name:filename};}
else{fh=await dirHandle.getFileHandle(filename,{create:true});const w=await fh.createWritable();await w.write(JSON.stringify(DATA,null,2));await w.close();}
fileHandle=fh;projName=safe;if(desktopMode)localStorage.setItem("projectHubPortableActiveProject",filename);updateChip();
addLog("Guardado como: "+filename);saveData(true);toast('Guardado "'+filename+'"',"ok");await listProjects();}catch(e){toast("Error: "+e.message,"bad");}}
async function autoSave(){if(desktopMode){if(!fileHandle)return;await window.projectHubDesktop.saveActiveProject(fileHandle.name,JSON.stringify(DATA,null,2));return;}
if(!dirHandle||!fileHandle)return;const w=await fileHandle.createWritable();await w.write(JSON.stringify(DATA,null,2));await w.close();}
async function delProject(name){if(!dirHandle||!confirm('¿Eliminar "'+name+'"?'))return;
try{if(desktopMode)await window.projectHubDesktop.deleteProject(name);else await dirHandle.removeEntry(name);
if(fileHandle&&fileHandle.name===name){fileHandle=null;projName="";if(desktopMode)localStorage.removeItem("projectHubPortableActiveProject");updateChip();}
addLog("Proyecto eliminado: "+name);saveData(true);toast("Proyecto eliminado","ok");await listProjects();}catch(e){toast("Error: "+e.message,"bad");}}
function newProject(){if(!confirm("¿Crear un proyecto nuevo desde la plantilla?"))return;
DATA=normalizeData(clone(SEED));fileHandle=null;projName="";if(desktopMode)localStorage.removeItem("projectHubPortableActiveProject");saveData(true);applyTheme();renderAll();refreshEdt();updateChip();closeProjects();toast("Proyecto nuevo creado","ok");}
function updateChip(){const c=document.getElementById("projChip"),n=document.getElementById("projName");
if(projName){c.style.display="inline-flex";n.textContent=projName;}else c.style.display="none";}

'''

html = html[:start] + project_manager + html[end:]

# Avoid stale active-project links after the user clears or imports a state from another project.
# Project loading and saving remain handled by the existing module operations.
if 'https://' in html and 'https://cdn.' in html:
    raise SystemExit('Quedaron llamadas a CDN en el HTML empaquetado.')

(APP / 'index.html').write_text(html, encoding='utf-8')

node_modules = ROOT / 'node_modules'
assets = {
    node_modules / 'chart.js' / 'dist' / 'chart.umd.js': VENDOR / 'chart.umd.js',
    node_modules / 'chartjs-plugin-annotation' / 'dist' / 'chartjs-plugin-annotation.min.js': VENDOR / 'chartjs-plugin-annotation.min.js',
    node_modules / 'jspdf' / 'dist' / 'jspdf.umd.min.js': VENDOR / 'jspdf.umd.min.js',
    ROOT / 'vendor-cache' / 'xlsx.full.min.js': VENDOR / 'xlsx.full.min.js',
}
for src, dst in assets.items():
    if not src.is_file() or src.stat().st_size < 5000:
        raise SystemExit(f'No se encontró una dependencia válida: {src}')
    shutil.copy2(src, dst)

print(f'HTML preparado: {APP / "index.html"} ({(APP / "index.html").stat().st_size} bytes)')
for asset in assets.values():
    print(f'Incluida: {asset.name} ({asset.stat().st_size} bytes)')
