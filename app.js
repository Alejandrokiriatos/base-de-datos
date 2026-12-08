const KEY="cuba3d.library.v1",DB="cuba3d-files",DB_VERSION=2,$=s=>document.querySelector(s);let items=load(),objectUrls=new Map(),updateBusy=false,pendingVersion="1.0.3";
function load(){try{const v=JSON.parse(localStorage.getItem(KEY)||"[]");return Array.isArray(v)?v:[]}catch{return[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(items));render()}catch(e){alert("No se pudieron guardar los datos. El almacenamiento puede estar lleno.");console.error(e)}}
function esc(v=""){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function openDB(){return new Promise((ok,no)=>{if(!("indexedDB"in window)){no(Error("IndexedDB no disponible"));return}const r=indexedDB.open(DB,DB_VERSION);r.onupgradeneeded=()=>{const d=r.result;if(!d.objectStoreNames.contains("models"))d.createObjectStore("models");if(!d.objectStoreNames.contains("photos"))d.createObjectStore("photos")};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
async function blobWrite(store,id,blob){if(!blob||!blob.size)return;const d=await openDB();return new Promise((ok,no)=>{const t=d.transaction(store,"readwrite");t.objectStore(store).put(blob,id);t.oncomplete=()=>{d.close();ok()};t.onerror=()=>{const e=t.error;d.close();no(e)}})}
async function blobRead(store,id){if(!id)return null;const d=await openDB();return new Promise((ok,no)=>{const r=d.transaction(store,"readonly").objectStore(store).get(id);r.onsuccess=()=>{d.close();ok(r.result||null)};r.onerror=()=>{const e=r.error;d.close();no(e)}})}
async function blobDelete(store,id){if(!id)return;const d=await openDB();return new Promise(ok=>{const t=d.transaction(store,"readwrite");t.objectStore(store).delete(id);t.oncomplete=()=>{d.close();ok()};t.onerror=()=>{d.close();ok()}})}
async function inflateGzip(blob){
 if("DecompressionStream" in window){
  try{return await new Response(blob.stream().pipeThrough(new DecompressionStream("gzip"))).blob()}catch(error){console.warn("Descompresión nativa falló; probando alternativa",error)}
 }
 if(!window.pako){
  await new Promise((resolve,reject)=>{const s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pako@2.1.0/dist/pako.min.js";s.onload=resolve;s.onerror=()=>reject(Error("No se pudo cargar el descompresor alternativo"));document.head.appendChild(s)});
 }
 if(!window.pako)throw Error("No hay un descompresor gzip compatible en este navegador.");
 const bytes=new Uint8Array(await blob.arrayBuffer());
 try{
  return new Blob([window.pako.ungzip(bytes)],{type:"model/gltf-binary"});
 }catch(gzipError){
  // Recuperación: algunos paquetes gzip llegan con CRC/ISIZE incorrectos,
  // aunque el flujo DEFLATE interior conserve intacto el modelo.
  try{
   if(bytes.length<18||bytes[0]!==0x1f||bytes[1]!==0x8b||bytes[2]!==8)throw Error("Cabecera gzip no válida");
   let offset=10;const flags=bytes[3];
   if(flags&4){const extraLength=bytes[offset]|(bytes[offset+1]<<8);offset+=2+extraLength}
   if(flags&8){while(offset<bytes.length&&bytes[offset]!==0)offset++;offset++}
   if(flags&16){while(offset<bytes.length&&bytes[offset]!==0)offset++;offset++}
   if(flags&2)offset+=2;
   if(offset>=bytes.length-8)throw Error("No se encontró el bloque DEFLATE");
   const raw=window.pako.inflateRaw(bytes.subarray(offset,bytes.length-8));
   if(raw.length<4||raw[0]!==0x67||raw[1]!==0x6c||raw[2]!==0x54||raw[3]!==0x46)throw Error("El contenido descomprimido no tiene cabecera GLB válida");
   console.warn("Modelo recuperado ignorando CRC/ISIZE incorrectos del contenedor gzip",gzipError);
   return new Blob([raw],{type:"model/gltf-binary"});
  }catch(recoveryError){
   throw Error("GZIP_CRC_ERROR: "+(gzipError.message||gzipError)+"; recuperación DEFLATE: "+(recoveryError.message||recoveryError));
  }
 }
}
function showSeedDiagnostic(error,file,stage,status){
 const detail={
  app:"Cuba 3D",
  version:"1.0.9",
  model:file,
  stage,
  httpStatus:status||"no disponible",
  message:error?.message||String(error),
  name:error?.name||"Error",
  stack:error?.stack||"No disponible",
  url:new URL(file,location.href).href,
  online:navigator.onLine,
  browser:navigator.userAgent,
  time:new Date().toISOString(),
  decompressionStream:("DecompressionStream"in window),
  indexedDB:("indexedDB"in window)
 };
 const report=Object.entries(detail).map(([k,v])=>k+": "+v).join("\n");
 const dlg=$("#diagnosticDialog"),out=$("#diagnosticText");
 if(out)out.value=report;
 if(dlg&&!dlg.open)dlg.showModal();
 console.error("CUBA3D_WAJAY_DIAGNOSTIC",detail,error);
}
$("#copyDiagnostic")?.addEventListener("click",async()=>{
 const field=$("#diagnosticText"),btn=$("#copyDiagnostic");
 try{
  if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(field.value);
  else{field.focus();field.select();if(!document.execCommand("copy"))throw Error("Copia no disponible");}
  btn.textContent="Copiado";
 }catch(e){field.focus();field.select();btn.textContent="Selecciona y copia";console.warn("No se pudo copiar automáticamente",e)}
});
$("#closeDiagnostic")?.addEventListener("click",()=>$("#diagnosticDialog").close());

async function seedDemoAssets(){

 const demos=[
 {id:"demo-casa-base-01",name:"Casa baja — modelo base de prueba",file:"./assets/demo/casa-base-01.glb",modelName:"casa-base-01.glb",category:"Vivienda",size:44148},
 {id:"demo-casa-base-02",name:"Casa de dos plantas — modelo base de prueba",file:"./assets/demo/casa-base-02.glb",modelName:"casa-base-02.glb",category:"Vivienda",size:43820},
 {id:"demo-tienda-esquina",name:"Tienda de esquina — modelo base de prueba",file:"./assets/demo/tienda-esquina-base.glb",modelName:"tienda-esquina-base.glb",category:"Comercio",size:47128},
 {id:"wajay-house-001",name:"Wajay — vivienda INAV (prototipo preliminar)",file:"./assets/demo/wajay-inav-concept-01.glb",modelName:"wajay-inav-concept-01.glb",category:"Vivienda",size:34548,forceRefresh:true}
 ];
 if(demos.every(d=>items.some(x=>x.id===d.id)&&!d.forceRefresh))return;
 let added=0;
 for(const d of demos){
  if(items.some(x=>x.id===d.id)&&!d.forceRefresh)continue;
  let stage="iniciando",httpStatus="no disponible";
  try{
   stage="descargando archivo";
   const response=await fetch(d.file);
   httpStatus=response.status+" "+response.statusText;
   if(!response.ok)throw Error("HTTP "+response.status+" al descargar "+d.file);
   stage="leyendo archivo descargado";
   let blob=await response.blob();
   if(!blob.size)throw Error("El archivo descargado está vacío.");
   stage="guardando modelo en la base local";
   await blobWrite("models",d.id,blob);
   const wajay=d.id==="wajay-house-001";
   const existing=items.findIndex(x=>x.id===d.id);
   const record={id:d.id,name:d.name,province:"La Habana",municipality:"Boyeros",neighborhood:wajay?"Wajay":"Biblioteca de prueba",category:d.category,description:wajay?"Prototipo arquitectónico preliminar basado en la documentación del INAV en Wajay. No es una réplica histórica validada; cubierta, portal y distribución son hipótesis visuales pendientes de revisión.":"Modelo genérico de referencia brasileña. NO es una reproducción de un edificio cubano ni de Wajay. Se incluye como base técnica para probar el visor y estudiar futuras adaptaciones.",notes:wajay?"Modelo conceptual creado para evaluación del usuario. Referencia documental: docs/WAJAY_HOUSE_001_SPEC.md. Pendiente de validar fachada y detalles con evidencia local.":"Procedencia: Kayque Rotondo, Low Poly City Kit. Licencia CC0 1.0. https://github.com/kayquer/kit-cidade-lowpoly. Adaptar solo después de contrastar con fotografías reales cubanas.",modelId:d.id,modelName:d.modelName,modelSize:blob.size,status:"Pendiente",createdAt:existing>=0?items[existing].createdAt:new Date().toISOString(),sourceUrl:wajay?"https://github.com/Alejandrokiriatos/base-de-datos/blob/main/docs/WAJAY_HOUSE_001_SPEC.md":"https://github.com/kayquer/kit-cidade-lowpoly",author:wajay?"Cuba 3D — prototipo conceptual":"Kayque Rotondo",license:wajay?"Modelo original de prototipo; no es una réplica validada":"CC0 1.0"};
   if(existing>=0)items[existing]={...items[existing],...record};else items.unshift(record);
   added++;
  }catch(error){console.warn("No se pudo preparar el modelo de demostración",d.name,error);const msg=$("#updateMessage");if(msg&&d.id==="wajay-house-001"){msg.textContent="No se pudo cargar el modelo de Wajay. Abre el informe de error.";showSeedDiagnostic(error,d.file,stage,httpStatus);}}
 }
 if(added){localStorage.setItem(KEY,JSON.stringify(items));render()}
 if(demos.every(d=>items.some(x=>x.id===d.id)))localStorage.setItem("cuba3d.demoAssetsSeeded.v1","yes");
}

async function photoUrl(x){if(x.photo)return x.photo;if(!x.photoId)return"";if(objectUrls.has(x.photoId))return objectUrls.get(x.photoId);const b=await blobRead("photos",x.photoId);if(!b)return"";const u=URL.createObjectURL(b);objectUrls.set(x.photoId,u);return u}

function bytesToBase64(buffer){const bytes=new Uint8Array(buffer);let binary="";for(let i=0;i<bytes.length;i+=0x8000)binary+=String.fromCharCode(...bytes.subarray(i,Math.min(i+0x8000,bytes.length)));return btoa(binary)}
function base64ToBlob(value,type){const binary=atob(value),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);return new Blob([bytes],{type:type||"application/octet-stream"})}
function newId(){return crypto.randomUUID?crypto.randomUUID():String(Date.now())+"-"+Math.random().toString(36).slice(2)}
async function exportBackup(){const records=[];let total=0;for(const item of items){const record={...item};for(const [field,store,idField] of [["photoData","photos","photoId"],["modelData","models","modelId"]]){const blob=await blobRead(store,item[idField]);if(blob){total+=blob.size;if(total>25*1024*1024)throw Error("La copia supera 25 MB. Descarga los modelos grandes individualmente y vuelve a intentarlo.");record[field]={type:blob.type,size:blob.size,data:bytesToBase64(await blob.arrayBuffer())}}}records.push(record)}const payload={format:"cuba3d-backup",schema:1,createdAt:new Date().toISOString(),records},blob=new Blob([JSON.stringify(payload)],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="cuba3d-respaldo-"+new Date().toISOString().slice(0,10)+".json";a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)}
async function importBackup(file){if(!file||file.size>35*1024*1024)throw Error("El respaldo supera 35 MB. Usa respaldos más pequeños.");const payload=JSON.parse(await file.text());if(payload.format!=="cuba3d-backup"||payload.schema!==1||!Array.isArray(payload.records)||payload.records.length>500)throw Error("El archivo no es un respaldo válido de Cuba 3D.");let total=0;const added=[],created=[];try{for(const source of payload.records){if(!source||typeof source.name!=="string"||!source.name.trim())throw Error("El respaldo contiene una ficha sin nombre.");const id=newId(),record={...source,id};for(const [field,store,idField] of [["photoData","photos","photoId"],["modelData","models","modelId"]]){const entry=source[field];delete record[field];if(entry){if(typeof entry.data!=="string"||entry.data.length>35*1024*1024)throw Error("Archivo adjunto inválido en el respaldo.");const blob=base64ToBlob(entry.data,entry.type);total+=blob.size;if(total>25*1024*1024)throw Error("El respaldo supera el límite de restauración de 25 MB.");await blobWrite(store,id,blob);created.push([store,id]);record[idField]=id}else record[idField]=""}added.push(record)}const next=[...added,...items];localStorage.setItem(KEY,JSON.stringify(next));items=next;render()}catch(error){await Promise.all(created.map(([store,id])=>blobDelete(store,id)));throw error}}
$("#backupBtn").addEventListener("click",async()=>{const btn=$("#backupBtn");btn.disabled=true;try{await exportBackup();$("#backupMessage").textContent="Copia de seguridad descargada."}catch(e){$("#backupMessage").textContent=e.message;console.error(e)}finally{btn.disabled=false}});
$("#restoreBtn").addEventListener("click",()=>$("#restoreFile").click());
$("#restoreFile").addEventListener("change",async e=>{const file=e.target.files?.[0];if(!file)return;if(!confirm("Se añadirán las fichas del respaldo a tu biblioteca actual. No se borrarán las fichas existentes. ¿Continuar?")){e.target.value="";return}try{await importBackup(file);$("#backupMessage").textContent="Respaldo restaurado correctamente."}catch(error){$("#backupMessage").textContent="No se pudo restaurar: "+error.message;console.error(error)}finally{e.target.value=""}});
async function render(){const f=$("#statusFilter").value,shown=items.filter(x=>f==="all"||x.status===f);$("#totalCount").textContent=items.length;$("#reviewCount").textContent=items.filter(x=>x.status==="En revisión").length;$("#approvedCount").textContent=items.filter(x=>x.status==="Aprobado").length;const list=$("#resourceList");if(!shown.length){list.innerHTML='<div class="empty"><div class="empty-icon">⌂</div><h3>No hay recursos en esta vista</h3><p>Añade un edificio o cambia el filtro.</p></div>';return}list.innerHTML=shown.map(x=>'<article class="resource" data-id="'+esc(x.id)+'"><div class="resource-thumb" data-photo="'+esc(x.id)+'">⌂</div><div class="resource-info"><h3>'+esc(x.name)+'</h3><p>'+esc([x.neighborhood,x.municipality,x.province].filter(Boolean).join(" · "))+'</p><span class="status '+(x.status==="Aprobado"?"approved":x.status==="En revisión"?"review":"")+'">'+esc(x.status)+'</span></div><span aria-hidden="true">›</span></article>').join("");await Promise.all(shown.map(async x=>{try{const u=await photoUrl(x),n=list.querySelector('[data-photo="'+CSS.escape(x.id)+'"]');if(u&&n)n.innerHTML='<img src="'+u+'" alt="">'}catch(e){console.warn(e)}}))}
async function openDetail(id){const x=items.find(a=>a.id===id);if(!x)return;let photo="";try{photo=await photoUrl(x)}catch{}$("#detailContent").innerHTML='<div class="dialog-head"><div><p class="eyebrow">FICHA DE REVISIÓN</p><h2>'+esc(x.name)+'</h2></div><button class="close" id="detailClose" aria-label="Cerrar">×</button></div>'+(photo?'<img class="detail-photo" src="'+photo+'" alt="Fotografía de referencia">':'')+'<p>'+esc([x.neighborhood,x.municipality,x.province,x.category].filter(Boolean).join(" · "))+'</p><p>'+esc(x.description)+'</p><p><b>Modelo:</b> '+esc(x.modelName||"Todavía no adjuntado")+(x.modelId?' · '+(x.modelSize/1048576).toFixed(2)+' MB':'')+'</p><div id="modelPanel"></div><p class="detail-notes">'+esc(x.notes||"Sin observaciones registradas.")+'</p><label>Estado<select id="detailStatus">'+["Pendiente","En revisión","Cambios solicitados","Aprobado"].map(s=>'<option '+(s===x.status?'selected':'')+'>'+s+'</option>').join("")+'</select></label><label>Nueva observación<textarea id="newNote" rows="3" placeholder="Describe qué debemos corregir..."></textarea></label><div class="detail-actions">'+(x.modelId?'<button class="secondary" id="viewModel" type="button">Ver modelo 3D</button><button class="secondary" id="downloadModel" type="button">Descargar modelo</button>':'')+'<button class="primary" id="saveReview" type="button">Guardar revisión</button><button class="secondary" id="deleteItem" type="button">Eliminar ficha</button></div>';$("#detailDialog").showModal();$("#detailClose").onclick=()=>$("#detailDialog").close();
$("#viewModel")?.addEventListener("click",async()=>{const p=$("#modelPanel");p.innerHTML='<p class="hint">Cargando modelo…</p>';try{const b=await blobRead("models",x.modelId);if(!b){p.textContent="No se encontró el modelo guardado.";return}if(!x.modelName.toLowerCase().endsWith(".glb")){p.textContent="Este archivo GLTF puede depender de archivos externos. Adjunta una versión GLB autocontenida para visualizarlo.";return}if(!customElements.get("model-viewer")){p.textContent="El visor necesita internet la primera vez. Conéctate y vuelve a intentarlo.";return}const u=URL.createObjectURL(b);p.innerHTML='<model-viewer class="model-viewer" src="'+u+'" camera-controls touch-action="pan-y" auto-rotate shadow-intensity="0.8" alt="Modelo 3D de '+esc(x.name)+'"></model-viewer><p class="hint">Arrastra para girar y pellizca para acercar.</p>'}catch(e){p.textContent="No se pudo abrir el modelo: "+e.message}});
$("#downloadModel")?.addEventListener("click",async()=>{try{const b=await blobRead("models",x.modelId);if(!b){alert("No se encontró el archivo guardado.");return}const u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download=x.modelName||"modelo.glb";a.click();setTimeout(()=>URL.revokeObjectURL(u),2000)}catch{alert("No se pudo recuperar el modelo.")}});
$("#saveReview").onclick=()=>{x.status=$("#detailStatus").value;const n=$("#newNote").value.trim();if(n)x.notes=(x.notes?"\n\n":"")+x.notes+new Date().toLocaleString()+" — "+n;save();$("#detailDialog").close()};
$("#deleteItem").onclick=async()=>{if(confirm("¿Eliminar esta ficha local, su fotografía y su modelo adjunto?")){await Promise.all([blobDelete("models",x.modelId),blobDelete("photos",x.photoId)]);if(x.photoId&&objectUrls.has(x.photoId)){URL.revokeObjectURL(objectUrls.get(x.photoId));objectUrls.delete(x.photoId)}items=items.filter(a=>a.id!==id);save();$("#detailDialog").close()}}}
$("#newItemBtn").onclick=()=>$("#itemDialog").showModal();$("#closeDialog").onclick=()=>$("#itemDialog").close();$("#statusFilter").onchange=render;$("#resourceList").onclick=e=>{const c=e.target.closest(".resource");if(c)openDetail(c.dataset.id)};
$("#itemForm").onsubmit=async e=>{e.preventDefault();const f=e.currentTarget,d=new FormData(f),photo=d.get("reference"),model=d.get("model"),id=crypto.randomUUID?crypto.randomUUID():String(Date.now());if(model?.size&&!model.name.toLowerCase().endsWith(".glb")){alert("En esta versión solo se pueden visualizar modelos GLB autocontenidos. Convierte el GLTF a GLB antes de adjuntarlo.");return}if(model&&model.size>40*1024*1024){alert("El archivo supera 40 MB. Usa un GLB optimizado para móviles.");return}try{if(model?.size)await blobWrite("models",id,model);if(photo?.size)await blobWrite("photos",id,photo);items.unshift({id,name:d.get("name").trim(),province:d.get("province"),municipality:d.get("municipality"),neighborhood:d.get("neighborhood"),category:d.get("category"),description:d.get("description"),notes:d.get("notes"),photoId:photo?.size?id:"",modelId:model?.size?id:"",modelName:model?.size?model.name:"",modelSize:model?.size?model.size:0,status:"Pendiente",createdAt:new Date().toISOString()});save();f.reset();$("#itemDialog").close()}catch(err){await Promise.all([blobDelete("models",id),blobDelete("photos",id)]);alert("No se pudo guardar el archivo. Comprueba el espacio disponible.");console.error(err)}};
function cmp(a,b){const x=String(a).split(".").map(Number),y=String(b).split(".").map(Number);for(let i=0;i<Math.max(x.length,y.length);i++){if((x[i]||0)>(y[i]||0))return 1;if((x[i]||0)<(y[i]||0))return-1}return 0}
async function checkUpdate(){if(updateBusy)return;updateBusy=true;const btn=$("#updateBtn"),msg=$("#updateMessage");btn.disabled=true;btn.textContent="Comprobando…";msg.textContent="Buscando una versión nueva…";try{const r=await fetch("./app-version.json?check="+Date.now(),{cache:"no-store"});if(!r.ok)throw Error("Versión no disponible");const remote=await r.json(),current=localStorage.getItem("cuba3d.appVersion")||"1.0.3";if(cmp(remote.version,current)<=0){msg.textContent="Ya tienes la última versión ("+current+").";return}if(!("serviceWorker"in navigator)){msg.textContent="Este navegador no permite actualizar la PWA.";return}const reg=await navigator.serviceWorker.getRegistration();if(!reg){msg.textContent="Abre la aplicación desde su dirección HTTPS para actualizarla.";return}pendingVersion=remote.version;await reg.update();if(reg.waiting){msg.textContent="Aplicando la nueva versión…";reg.waiting.postMessage({type:"SKIP_WAITING"});return}if(reg.installing){msg.textContent="El navegador está preparando la actualización. Espera y vuelve a pulsar Actualizar.";return}if(reg.active){msg.textContent="Descargando archivos de la versión "+remote.version+"…";reg.active.postMessage({type:"REFRESH_APP",version:remote.version});return}msg.textContent="No se encontró un proceso de actualización activo."}catch(e){msg.textContent="No se pudo comprobar la actualización. Revisa la conexión e inténtalo de nuevo.";console.warn(e)}finally{updateBusy=false;btn.disabled=false;btn.textContent="↻ Actualizar"}}
$("#updateBtn").addEventListener("click",checkUpdate);
if("serviceWorker"in navigator&&location.protocol!=="file:"){window.addEventListener("load",async()=>{try{const reg=await navigator.serviceWorker.register("./service-worker.js");navigator.serviceWorker.addEventListener("controllerchange",()=>{localStorage.setItem("cuba3d.appVersion",pendingVersion);location.reload()});navigator.serviceWorker.addEventListener("message",event=>{if(event.data?.type==="APP_UPDATED"){localStorage.setItem("cuba3d.appVersion",event.data.version);$("#updateMessage").textContent="Actualización instalada. Recargando…";location.reload()}if(event.data?.type==="APP_UPDATE_FAILED")$("#updateMessage").textContent="No se pudo descargar todo. Tus datos locales siguen intactos."});if(!localStorage.getItem("cuba3d.appVersion"))localStorage.setItem("cuba3d.appVersion","1.0.3");$("#appVersion").textContent="Cuba 3D · versión "+(localStorage.getItem("cuba3d.appVersion")||"1.0.3");reg.update().catch(()=>{})}catch(e){console.warn("Service Worker no disponible",e)}})}
render();seedDemoAssets().catch(error=>console.warn("Carga inicial de modelos:",error));