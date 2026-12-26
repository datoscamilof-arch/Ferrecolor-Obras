const colors="Aguamarina#72bda9|Azul Cielo#93b8e6|Azul Porcelana#147bb8|Azul Rey#23589f|Azul Impacto#003fa0|Azul Mediterráneo#043963|Menta#c9e488|Verde Primavera#7aa624|Verde Tilo#698b54|Verde Oliva#697315|Verde Oscuro#154c29|Océano#046674|Amarillo Vivo#ffeb00|Amarillo Oro#f3bb05|Naranja Azteca#ef852e|Rojo Vivo#df3213|Rosa Carolina#cf737c|Púrpura#6837ac|Blanco#ffffff|Blanco Hueso#f7edca|Blanco Almendra#f4efce|Marfil#f2ebd8|Arena#d8b35d|Madera#754617|Gris Nube#adb1af|Gris Concreto#777971|Gris Acero#416275|Gris Humo#626d74|Gris Basalto#595f59|Negro#171718|Blanco Lila#ebe5ec|Blanco Manzana#dfebd4|Blanco Ostra#e4e3db|Blanco Topacio#eee9d9|Agua Menta#cbe1d1|Verona#9e907d|Marfil Venecia#e2e6c9|Marfil Arena#ede4c9|Marfil Oriental#efdfa7|Sahara#a59861|Merey#aca438|Terra#a5a26a|Almendra#c6bbaa|Médanos#e6d6bf|Marfil Mónaco#dad8c4|Lino Claudia#e1d6ae|Champagne#d4c6a4|Gris Ostra#777875|Cuarzo Gris#9fa6ab|Lila Apamate#c1bfc5|Gris Arcilla#88837d|Gris Niebla#a0aaa2|Luna Gris#d6dfe2|Azul Sai#25426a|Azul Quelila#0064bc|Azul Milán#22577f|Azul Fabi#2360b4|Azul Alpes#9bbac9|Azul Aquamarine#00837f|Verde Calima#406117|Pino#244122|Aceituna#32532b|Verde Egipto#9fa96c|Verde Sebas#92a12c|Verde Nápoles#63926b|Verde Claro#768415|Verde Emma#accc12|Menta Fresca#b5c675|Almendrado#bd993d|Blanco Terra#eae1aa|Chantillí#c8ad48|Vainilla#f2d76e|Avellana#dbbd78|Curuba Claro#f6c789|Crema#f3dfa4|Latte#c4b589|Safari#a9996c|Arena del Valle#bcaa84|Blanco Nieve#fffefa|Blanco Arena#f4efd2|Blanco Durazno#faecdf|Blanco Perla#efefed|Amarillo Isabella#fee235|Amarillo Pastel#ffe679|Valencia#fcd419|Amarillo Proceso#f9d600|Margarita#efac00|Rojo Pasión#ab351a|Rojo Claro#b72440|Melón Rojo#d94c65|Naranja#e9770a|Rojo Melón#b86b42|Ocre#d59900|Nini#f4c672|Melón#f8e7bc|Oro Canaima#f7cb13|Curuba#e5a36f|Coral#d8bbaa|Salmón#ffccac|Palo de Rosa#d39c76|Melón Suave#efa994|Rosa Amor#d8959b|Pétalo Rosa#ab7b77|Rosa Terracota#976f6a|Magenta#c20da2|Lila#aaa1ce|Viva Magenta#885eae|Lila Mora#796494|Lila Medio#8682aa|Lila Suave#c3c6d9|Sevilla#98b4db".split('|')
const types=['Tipo 1','Premium','Tipo 2','Protecmax'],desc=['Mate liso para interiores y exteriores techados.','Vinil acrílica para interiores y exteriores.','Acabado mate para ambientes interiores.','Acrílica para fachadas y exteriores.']
const $=id=>document.getElementById(id)
const tone=$('tone'),selection=$('selection'),palette=$('palette'),q=$('q'),products=$('products'),count=$('count'),items=$('items'),cart=$('cart'),send=$('send'),qty=$('qty')
const pic=$('pic'),compare=$('compare'),undo=$('undo'),reset=$('reset'),save=$('save'),file=$('file'),radius=$('radius'),modes=$('modes'),info=$('info')
let chosen=0,line=0,bag=[]
const clean=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
function draw(){
  let [label,hex]=colors[chosen].split('#')
  tone.textContent=label
  $('quoteColor').textContent=label
  $('catalogColor').textContent=label
  document.body.style.setProperty('--tone','#'+hex)
  selection.textContent=types[line]+' · '+label
  render()
  updatePalette()
  products.querySelectorAll('[data-line]').forEach((button,i)=>button.setAttribute('aria-pressed',String(line===i)))
}
function updatePalette(){
  if(palette.dataset.query===q.value){
    palette.querySelectorAll('[data-color]').forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.color===chosen)))
    return
  }
  palette.dataset.query=q.value
  palette.scrollTop=0
  palette.innerHTML=colors.map((v,i)=>{
    let [n,c]=v.split('#')
    return clean(n).includes(clean(q.value))?'<button type="button" title="'+n+'" aria-label="'+n+'" style="--c:#'+c+'" aria-pressed="'+(chosen===i)+'" data-color="'+i+'"></button>':''
  }).join('')||'Sin coincidencias'
}
products.innerHTML=types.map((n,i)=>'<button type="button" style="--c:#'+['ffce18','ed7929','087abf','b53278'][i]+'" aria-pressed="'+(line===i)+'" data-line="'+i+'">'+n+'<span>'+desc[i]+'</span></button>').join('')
palette.addEventListener('click',e=>{const b=e.target.closest('[data-color]');if(b){chosen=+b.dataset.color;draw();if(base&&!maskWeight)message('Color '+tone.textContent+' elegido. Toca la pared o marca su contorno para verlo en tu foto.')}})
products.addEventListener('click',e=>{const b=e.target.closest('[data-line]');if(b){line=+b.dataset.line;draw();}})
q.oninput=updatePalette
function change(i,d){bag[i].num+=d;if(bag[i].num<=0)bag.splice(i,1);showCart()}
function showCart(){
  count.textContent=bag.reduce((a,b)=>a+b.num,0)
  items.innerHTML=bag.map((b,i)=>'<p>'+b.text+'<br><button onclick="change('+i+',-1)">−</button> '+b.num+' <button onclick="change('+i+',1)">+</button> <button onclick="bag.splice('+i+',1);showCart()">Quitar</button></p>').join('')||'Agrega una pintura para empezar.'
  send.hidden=!bag.length
  send.href='https://wa.me/573113167167?text='+encodeURIComponent('Hola, Ferrecolor Obras. Quisiera consultar precio y disponibilidad de estas pinturas.\n'+bag.map(b=>b.num+' × '+b.text).join('\n'))
  if(!cart.open)cart.showModal()
}
document.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  let text=selection.textContent+' · '+$('size').value
  let prev=bag.find(b=>b.text===text)
  if(prev)prev.num+=+qty.value
  else bag.push({text,num:+qty.value})
  qty.value=1
  showCart()
}
const ctx=pic.getContext('2d',{willReadFrequently:true})
let base,out,mask,w,h,maskWeight=0,maskLighting=0,mode='auto',historyMasks=[],last=null,original=false,seq=0,points=[],activePointer=null
const modeSettings={auto:20,brush:40,erase:32}
function message(msg,warn=false){info.textContent=msg;info.classList.toggle('warn',warn)}
function render(){
  if(!base)return
  original=false;compare.textContent='Ver original'
  let c=colors[chosen].split('#')[1].match(/../g).map(v=>parseInt(v,16)),src=base.data,dst=out.data
  const avg=maskLighting/(maskWeight||1)
  dst.set(src)
  for(let j=0;j<mask.length;j++)if(mask[j]){
    let i=j*4,delta=.2126*src[i]+.7152*src[i+1]+.0722*src[i+2]-avg,alpha=mask[j]/255
    for(let k=0;k<3;k++){
      // preserve lighting and texture inside the selected surface
      const newValue=Math.max(0,Math.min(255,c[k]+delta*.88))
      dst[i+k]=src[i+k]*(1-alpha)+newValue*alpha
    }
  }
  ctx.putImageData(out,0,0)
  if(mode==='outline')drawOutline()
  undo.disabled=!historyMasks.length&&!points.length
}
// Recolor from the immutable photo and the current mask, including partial contours.
function refreshMask(){
  maskWeight=maskLighting=0
  const pixels=base.data
  for(let j=0;j<mask.length;j++){
    const weight=mask[j]
    if(!weight)continue
    const i=j*4
    maskWeight+=weight
    maskLighting+=weight*(.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2])
  }
  render()
}
function remember(){historyMasks.push(mask.slice());if(historyMasks.length>12)historyMasks.shift()}
function flood(x,y,demo=false){
  const result=wallRegion(base.data,w,h,x,y,Number(radius.value),demo?.98:.60)
  if(result.tooLarge){
    message('La selección se extiende demasiado. No se aplicó el color. Baja la sensibilidad o usa “Marcar contorno” para delimitar solo la pared.',true)
    return false
  }
  if(result.count<12){message('La zona es muy pequeña. Toca otra parte de la pared o marca su contorno.',true);return false}
  remember()
  for(let i=0;i<mask.length;i++)if(result.selected[i])mask[i]=255
  refreshMask()
  if(!demo)message('Color aplicado a la zona seleccionada. Si tocó un mueble o una puerta, deshaz o usa el borrador.')
  return true
}
function loadPhoto(url,demo){
  let image=new Image(),id=++seq
  message('Cargando foto…')
  image.onload=()=>{
    if(!demo)URL.revokeObjectURL(url)
    if(id!==seq)return
    let scale=Math.min(1,1400/Math.max(image.width,image.height))
    pic.width=w=Math.max(1,Math.round(image.width*scale));pic.height=h=Math.max(1,Math.round(image.height*scale))
    ctx.drawImage(image,0,0,w,h);base=ctx.getImageData(0,0,w,h);out=ctx.createImageData(w,h)
    mask=new Uint8Array(w*h);maskWeight=maskLighting=0;historyMasks=[];last=null;points=[];activePointer=null
    modeSettings.auto=20;setMode('auto')
    $('photoLabel').textContent=demo?'Foto de ejemplo':'Tu foto · lista para simular'
    $('uploadBtn').textContent=demo?'Subir una foto de mi espacio':'Cambiar foto'
    if(demo){
      flood(Math.floor(w*.45),Math.floor(h*.2),true); historyMasks=[]
      message('Foto de ejemplo: elige un tono para probarlo o sube la foto de tu espacio.')
    }else{
      message('Tu foto está lista. Toca una parte de la pared para cambiar su color; si no se distingue bien, marca su contorno.')
      $('sim').scrollIntoView({block:'start',behavior:'smooth'})
    }
    render()
  }
  image.onerror=()=>{if(!demo)URL.revokeObjectURL(url);if(id===seq)message('No se pudo abrir la foto. Prueba con JPG, PNG o WebP.',true)}
  image.src=url
}
$('uploadBtn').onclick=()=>file.click()
$('exampleBtn').onclick=()=>loadPhoto('assets/sala.webp',true)
file.onchange=()=>{if(file.files[0]){loadPhoto(URL.createObjectURL(file.files[0]),false);file.value=''}}
function setMode(next){
  mode=next;points=[];last=null
  modes.querySelectorAll('button').forEach(a=>a.setAttribute('aria-pressed',String(a.dataset.mode===mode)))
  $('adjust').hidden=mode==='outline'
  $('outlineTools').hidden=mode!=='outline'
  $('applyOutline').disabled=true
  if(mode==='outline')message('Toca las esquinas de la pared en orden. Después pulsa “Aplicar contorno”. Puedes excluir muebles con el borrador.')
  else{
    const auto=mode==='auto'
    $('rangeTitle').textContent=auto?'Sensibilidad del relleno':'Tamaño del '+(mode==='brush'?'pincel':'borrador')
    radius.min=auto?'6':'5';radius.max=auto?'40':'110';radius.value=modeSettings[mode]
    $('rangeValue').textContent=radius.value
    $('rangeHelp').textContent=auto?'Bájala si el color se extiende fuera de la pared.':'Ajusta el tamaño antes de deslizar sobre la imagen.'
    message(auto?'Toca una parte de la pared. Si el relleno se sale, baja la sensibilidad o marca su contorno.':mode==='brush'?'Desliza el dedo o el mouse para añadir color solo donde pases.':'Desliza para quitar color de muebles, ventanas, piso u otras zonas.')
  }
  render()
}
modes.querySelectorAll('button').forEach(b=>b.onclick=()=>setMode(b.dataset.mode))
radius.oninput=()=>{modeSettings[mode]=+radius.value;$('rangeValue').textContent=radius.value}
function position(e){
  let r=pic.getBoundingClientRect(),scale=Math.min(r.width/w,r.height/h)
  let x=Math.floor((e.clientX-r.left-(r.width-w*scale)/2)/scale),y=Math.floor((e.clientY-r.top-(r.height-h*scale)/2)/scale)
  return x<0||y<0||x>=w||y>=h?null:{x,y,scale}
}
function drawOutline(){
  if(!points.length)return
  const scale=pic.clientWidth/w||1,thick=Math.max(2,2.5/scale),r=Math.max(5,5/scale)
  ctx.save()
  ctx.beginPath();ctx.moveTo(...points[0]);for(const p of points.slice(1))ctx.lineTo(...p)
  if(points.length>=3)ctx.closePath()
  ctx.fillStyle='rgba(255,202,32,.15)';if(points.length>=3)ctx.fill()
  ctx.strokeStyle='#102445';ctx.lineWidth=thick+2;ctx.stroke();ctx.strokeStyle='#ffcf24';ctx.lineWidth=thick;ctx.setLineDash([thick*3,thick*2]);ctx.stroke()
  ctx.setLineDash([]);for(const [x,y] of points){ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle='#ffcf24';ctx.fill();ctx.strokeStyle='#102445';ctx.lineWidth=r*.4;ctx.stroke()}
  ctx.restore()
}
$('applyOutline').onclick=()=>{
  if(!base||points.length<3)return
  // Rasterize only the user-defined boundary, not unrelated similar-colored surfaces.
  const layer=document.createElement('canvas');layer.width=w;layer.height=h
  const lc=layer.getContext('2d');lc.beginPath();lc.moveTo(...points[0]);for(const p of points.slice(1))lc.lineTo(...p);lc.closePath();lc.fill()
  const alpha=lc.getImageData(0,0,w,h).data
  remember()
  for(let j=0;j<mask.length;j++)mask[j]=Math.max(mask[j],alpha[j*4+3])
  points=[];$('applyOutline').disabled=true
  refreshMask();message('Contorno aplicado. Solo se pintó la superficie delimitada; usa el borrador para retirar color de objetos dentro.')
}
$('cancelOutline').onclick=()=>{points=[];$('applyOutline').disabled=true;render();message('Contorno cancelado. Marca las esquinas para empezar de nuevo.')}
function brush(p){
  const {x,y,scale}=p;let [u,v]=last||[x,y],R=Math.max(1,+radius.value/scale/2),steps=Math.ceil(Math.hypot(x-u,y-v)/R*2)||1
  for(let k=1;k<=steps;k++){
    let a=u+(x-u)*k/steps,b=v+(y-v)*k/steps
    for(let row=Math.max(0,Math.ceil(b-R));row<=Math.min(h-1,Math.floor(b+R));row++){
      let dx=Math.sqrt(Math.max(0,R*R-(row-b)**2))
      mask.fill(mode==='brush'?255:0,row*w+Math.max(0,Math.ceil(a-dx)),row*w+Math.min(w,Math.floor(a+dx)+1))
    }
  }
  last=[x,y];refreshMask()
}
pic.onpointerdown=e=>{
  if(!base||e.button!==0||!e.isPrimary)return
  const p=position(e);if(!p)return
  if(original)render()
  if(mode==='outline'){
    points.push([p.x,p.y]);$('applyOutline').disabled=points.length<3;render()
    message(points.length<3?'Marca más esquinas de la pared.':points.length+' puntos marcados. Pulsa “Aplicar contorno” o añade más puntos.')
  }else if(mode==='auto')flood(p.x,p.y)
  else{remember();last=null;activePointer=e.pointerId;pic.setPointerCapture(e.pointerId);brush(p)}
}
pic.onpointermove=e=>{if((mode==='brush'||mode==='erase')&&activePointer===e.pointerId){const p=position(e);if(p)brush(p);else last=null}}
pic.onpointerup=pic.onpointercancel=pic.onlostpointercapture=e=>{
  if(activePointer!==e.pointerId)return
  activePointer=null;last=null
}
undo.onclick=()=>{
  if(points.length){points.pop();$('applyOutline').disabled=points.length<3;render();message('Último punto eliminado.');return}
  if(historyMasks.length){mask=historyMasks.pop();refreshMask();message('Último cambio deshecho.')}
}
reset.onclick=()=>{if(base){remember();mask.fill(0);points=[];$('applyOutline').disabled=true;refreshMask();message('Pintura eliminada. Selecciona una zona para empezar de nuevo.')}}
compare.onclick=()=>{if(!base)return;original=!original;ctx.putImageData(original?base:out,0,0);if(!original&&mode==='outline')drawOutline();compare.textContent=original?'Ver resultado':'Ver original'}
save.onclick=()=>{
  if(!base)return
  // Download only the applied color (without unfinished contour markers).
  ctx.putImageData(out,0,0);let a=document.createElement('a');a.download='Ferrecolor-'+tone.textContent+'.jpg';a.href=pic.toDataURL('image/jpeg',.94);a.click();render()
}
draw();loadPhoto('assets/sala.webp',true)
const ideas=$('ideas')
for(const i of [5,0,24,14,16,17]){
  const b=document.createElement('button'),[name,hex]=colors[i].split('#')
  b.style.setProperty('--c','#'+hex);b.textContent=name;b.title='Probar '+name
  b.onclick=()=>{chosen=i;q.value='';draw();palette.scrollTop=0;$('sim').scrollIntoView()}
  ideas.append(b)
}
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('enter');observer.unobserve(e.target)}}))
  document.querySelectorAll('article,aside,#products,form').forEach(el=>observer.observe(el))
}
