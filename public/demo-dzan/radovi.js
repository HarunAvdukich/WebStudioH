const $ = s => document.querySelector(s)
const menu = $('#meni')
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) menu.setAttribute('aria-expanded',false)
})
document.addEventListener('keydown', e => {
  if(e.key==='Escape') menu.setAttribute('aria-expanded',false)
})

// Perspektivni crtež drvenog krovišta
const drawing = $('#nacrt')
let lines = 'M0 183H700 M83 140H700 M320 8V190 M586 8V190 M194 77H700 '
for(let i=0;i<=11;i++){
  const x=320+i*24, y=77-i*5
  lines += 'M'+(x-225)+' '+(y+130)+'l225 -130 201 137 M'+(x-225)+' '+(y+137)+'l225 -130 201 137 '
  if(i===0)lines+='M158 178H456 M320 84V185 M210 185l110 -84 110 84 '
}
lines+='M320 77l264 -55 M320 84l264 -55 M95 207l264 -55 M95 214l264 -55 M521 214l264 -55 M170 164l264 -55 M428 151l264 -55'
drawing.innerHTML='<path d="'+lines+'"/>'

const work=[
 [6,'Postavljanje crijepa'],[9,'Fasada na novogradnji'],[12,'Kamena fasada'],
 [1,'Obrada krova oko dimnjaka'],[8,'Priprema fasade'],[2,'Kamena obloga ulaza'],
 [5,'Letvanje krova'],[7,'Priprema crijepa za polaganje'],[3,'Ugradnja krovnog prozora'],
 [10,'Dvobojna fasada'],[11,'Detalj sokla i fasade'],[4,'Priprema drvene konstrukcije']
]
const path = id => 'slike/'+id+'.webp'
const photo = $('.foto img')
const dialog = $('dialog')
let slide=0, current=0, selection=work, expanded=false
function display(img,item){
  img.src=path(item[0])
  img.alt=item[1]
}
function step(delta){
  if(dialog.open){
    current=(current+delta+selection.length)%selection.length
    display($('dialog img'),selection[current])
    $('dialog strong').textContent=(current+1)+' / '+selection.length+'   ·   '+selection[current][1]
  }else{
    slide=(slide+delta+3)%3
    display(photo,work[slide])
    $('.foto small').textContent='0'+(slide+1)+' / 03'
    $('.foto strong').textContent=work[slide][1]
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
      photo.animate([{transform:'scale(1.045)'},{transform:'scale(1)'}],{duration:600,easing:'ease-out'})
  }
}
document.querySelectorAll('.traka button').forEach(el=>el.onclick=()=>step(el.matches('.nazad')?-1:1))
$('.x').onclick=()=>dialog.close()
dialog.onkeydown=e=>{
  if(e.key==='ArrowLeft') step(-1)
  if(e.key==='ArrowRight') step(1)
}
let start
dialog.ontouchstart=e=>start=e.touches[0].clientX
dialog.ontouchend=e=>{
  const d=start-e.changedTouches[0].clientX
  if(Math.abs(d)>60) step(Math.sign(d))
}
$('.poredi input').oninput=e=>$('.poredi').style.setProperty('--x',e.target.value+'%')
function render(){
  const count=expanded?selection.length:6
  $('.grid').replaceChildren(...selection.slice(0,count).map((item,i)=>{
    const button=document.createElement('button')
    const img=new Image()
    img.loading='lazy'
    display(img,item)
    button.append(img)
    button.onclick=()=>{
      current=i
      dialog.showModal()
      step(0)
    }
    return button
  }))
  $('.vise').hidden=selection.length<=6
  $('.vise').textContent=expanded?'Prikaži manje':'Prikaži još fotografija'
}
$('.vise').onclick=()=>{
  expanded=!expanded
  render()
  if(!expanded) $('.gal').scrollIntoView()
  else $('.grid').children[6].focus({preventScroll:true})
}
const filters=document.querySelectorAll('.filter button')
filters.forEach((button,index)=>button.onclick=()=>{
  filters.forEach(el=>el.setAttribute('aria-pressed',el===button))
  selection=work.filter(([id])=>!index || index===([2,12].includes(id)?3:id>=8?2:1))
  expanded=false
  render()
})
render()

const materials = [
  ['Crijep', $('.legenda p').textContent],
  ['Oluk','Voda s krova ulazi u oluk i odlazi niz odvodnu cijev. Kod obnove fasade unaprijed dogovaramo kuda će cijev prolaziti i koliko prostora treba ostaviti za izolaciju.'],
  ['Fasada','Ista nijansa izgleda drugačije na suncu i u sjeni. Prije odluke vrijedi pogledati uzorak na dvije strane kuće i uporediti ga s bojom stolarije.'],
  ['Kamena obloga','Uz prozor se najbolje vidi kako su složeni uglovi i gdje kamen prelazi u fasadu. Širinu okvira biramo prema veličini prozora.']
]
const markers = [...document.querySelectorAll('.tacke button')]
function pick(index){
  markers.forEach((marker,i)=>marker.setAttribute('aria-pressed',i===index))
  $('.legenda h3').innerHTML='<span>0'+(index+1)+'</span> '+materials[index][0]
  $('.legenda p').textContent=materials[index][1]
}
markers.forEach((el,i)=>el.onclick=()=>pick(i))
$('.legenda button').onclick=()=>pick((markers.indexOf($('.tacke [aria-pressed=true]'))+1)%markers.length)

const inquiry=$('#upit')
const statusText=$('#upit p')
const hint=statusText.textContent
const fallback=$('#upit textarea[readonly]')
inquiry.oninput=()=>{
  statusText.textContent=hint
  fallback.hidden=true
}
inquiry.onsubmit=async event=>{
  event.preventDefault()
  const list=[...inquiry.querySelectorAll(':checked')].map(el=>el.value)
  const last=list.pop()
  const job=list.length ? list.join(', ')+' i '+last : last || 'građevinske radove'
  const data=new FormData(inquiry)
  const place=data.get('mjesto').trim()
  const area=data.get('povrsina')
  const message=['Pozdrav, zanima me ponuda za '+job+'.',
    place && 'Lokacija objekta je '+place+'.',
    area && 'Približna površina je '+area+' m².',
    data.get('detalji').trim(),
    'Kada biste mogli pogledati objekat?'].filter(Boolean).join('\n')
  try{
    await navigator.clipboard.writeText(message)
    statusText.textContent='Upit je kopiran. Otvorite Viber, zalijepite poruku i dodajte fotografije.'
    fallback.hidden=true
  }catch{
    fallback.value=message
    fallback.hidden=false
    fallback.select()
    statusText.textContent='Označenu poruku kopirajte i zalijepite u Viber.'
  }
}

document.querySelectorAll('.primjeri').forEach((link,i)=>{
  link.onclick=()=>filters[i+1].click()
})
const roofDetails=[1,3,7].map(id=>work.find(item=>item[0]===id))
const roofButtons=[...document.querySelectorAll('.stavke button')]
let roofIndex=0
roofButtons.forEach((button,i)=>button.onclick=()=>{
  roofIndex=i
  roofButtons.forEach(el=>el.setAttribute('aria-pressed',el===button))
  display($('.slucaj img'),roofDetails[i])
  if(matchMedia('(max-width:760px)').matches) $('.primjer').scrollIntoView({block:'start'})
})
$('.slucaj button').onclick=()=>{
  const original=selection
  selection=roofDetails
  current=roofIndex
  dialog.addEventListener('close',()=>{selection=original},{once:true})
  dialog.showModal()
  step(0)
}

const walls=$('.zidovi')
const calc=$('#mjere')
const openings=calc.elements.otvori
const areaOutput=$('.ukupno output')
function updateArea(){
  const gross=[...walls.children].reduce((total,row)=>{
    const [width,height]=row.querySelectorAll('input')
    return total+Number(width.value)*Number(height.value)
  },0)
  const result=Math.round((gross-Number(openings.value))*100)/100
  openings.setCustomValidity(result<0?'Površina otvora je veća od površine zidova.':'')
  areaOutput.value=result<0?'Provjerite otvore':result.toLocaleString('bs-BA')+' m²'
  return result
}
function addWall(){
  const row=document.createElement('fieldset')
  row.innerHTML='<legend></legend><label>Širina (m)<input type="number" min="0.01" step="any" required placeholder="npr. 8"></label><label>Visina (m)<input type="number" min="0.01" step="any" required placeholder="npr. 3"></label><button type="button">×</button>'
  walls.append(row)
  function numberRows(){
    Array.from(walls.children).forEach((wall,i)=>{
      wall.querySelector('legend').textContent='Zid '+(i+1)
      const remove=wall.querySelector('button')
      remove.hidden=walls.children.length===1
      remove.setAttribute('aria-label','Uklonite zid '+(i+1))
    })
  }
  row.querySelector('button').onclick=()=>{
    row.remove()
    numberRows()
    updateArea()
  }
  numberRows()
  if(walls.children.length>1) row.querySelector('input').focus()
}
addWall()
$('#dodaj').onclick=addWall
calc.oninput=updateArea
calc.onsubmit=e=>{
  e.preventDefault()
  const value=updateArea()
  if(value<=0){
    openings.setCustomValidity('Površina zidova mora biti veća od površine otvora.')
    openings.reportValidity()
    return
  }
  inquiry.elements.povrsina.value=value
  inquiry.querySelectorAll('input[type=checkbox]')[1].checked=true
  inquiry.oninput()
  statusText.textContent='Površina fasade je prenesena. Dopunite upit i kopirajte poruku za Viber.'
  inquiry.scrollIntoView({block:'center'})
  inquiry.elements.mjesto.focus({preventScroll:true})
}
