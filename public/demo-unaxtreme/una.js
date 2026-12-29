const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const root = '/demo-unaxtreme/'
const paths = {
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  down:'M12 3v17m-7-7 7 7 7-7', up:'M5 19 19 5M5 5h14v14', right:'M3 12h17m-7-7 7 7-7 7', left:'M21 12H4m7-7-7 7 7 7',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6', play:'m8 5 11 7-11 7Z',
  instagram:'M8 3h8q5 0 5 5v8q0 5-5 5H8q-5 0-5-5V8q0-5 5-5ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0m1-5v.2',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v5m0-9v.2', menu:'M2 7h20M2 16h20',
  message:'M21.5 11.7a9.5 9.5 0 0 1-14.2 8.4L2 21.5l1.5-5.2A9.5 9.5 0 1 1 21.5 11.7ZM8 8q1 6 8 8m-8-8 1 2m7 6-2-1',
  phone:'M5 3h4l2 5-3 2q1 4 6 6l2-3 5 2v4q0 3-4 2C9 19 4 14 3 6q0-3 2-3Z',
  close:'m5 5 14 14M5 19 19 5', more:'M4 12h16M12 4v16'
}
const icon = k => `<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="${k==='play'?'currentColor':'none'}"><path d="${paths[k]}"/></svg>`
all('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon)})
let en = new URLSearchParams(location.search).get('lang')==='en'
const t = (bs,eng) => en ? eng : bs
const tr = line => t(...line.split('|'))
const routes = [
  ['Štrbački buk → Lohovo','brzaci','Adrenalinska|Whitewater','Nacionalni park Una|Una National Park',
  'Ispod Štrbačkog buka ulazimo u kanjon. Između brzaka otvaraju se mirniji dijelovi rijeke, a nizvodno nas čekaju Troslap i Dvoslap.|We put in below Štrbački buk and follow the canyon. The current slows between rapids before we reach the cascades of Troslap and Dvoslap.'],
  ['Kostela → Grmuša','kostela','Umjerena|Moderate','Oko 3 sata|Around 3 hours',
  'S čamca se vidi stari grad Ostrožac. Manji brzaci smjenjuju se s mirnim dijelovima za kupanje. Trajanje spusta zavisi od vodostaja.|Look up from the raft to see Ostrožac Castle. Smaller rapids give way to quiet stretches for swimming. The water level affects the trip time.']
]
const steps = [
  ['Okupljanje i prijevoz|Meet and ride','Dogovaramo mjesto susreta u Bihaću. Kombijem Vas vozimo do početka etape i organizujemo povratak.|We arrange a meeting point in Bihać and provide a van transfer to the start and back after the trip.'],
  ['Oprema i upute|Gear and briefing','Dobijate kacigu, prsluk, odijelo i kutiju za elektroniku. Skiper Vam pokazuje kako da veslate zajedno.|We provide a helmet, life jacket, wetsuit and a dry box for electronics. Your skipper shows you how to paddle together.'],
  ['Spust sa skiperom|Paddle with a guide','Licencirani skiper vodi čamac i daje komande na brzacima. Mjesta za pauze biramo prema vodostaju.|A licensed skipper steers the raft and calls out strokes in the rapids. We choose stops according to river conditions.'],
  ['Fotografije i snimci|Photos and videos','Bilježimo spust pa se cijela ekipa može posvetiti veslanju. Poslije izleta dogovaramo preuzimanje fotografija i snimaka.|We capture the action so everyone can paddle. After the trip we arrange how to share the photos and videos with you.']
]
const questions = [
  ['Koliko košta rafting?|How much does rafting cost?','Pošaljite nam datum, broj osoba i željenu etapu. Javit ćemo Vam ukupnu cijenu za grupu. Ako želite i noćenje, naglasite broj noći kako bismo provjerili smještaj.|Send your date, group size and preferred route for a group quote. If you need accommodation, include how many nights you plan to stay.'],
  ['Koju etapu izabrati za prvi spust?|Which route is best for a first trip?','Za mirniji početak predlažemo etapu od Kostela do Grmuše. Ako Vas privlače jači brzaci, javite nam kakvo iskustvo imate prije dogovora za Štrbački buk.|For a gentler introduction, try Kostela to Grmuša. If you prefer bigger rapids, tell us about your experience before booking Štrbački buk.'],
  ['Mogu li povesti djecu?|Can children join the trip?','Navedite uzrast djece i koliko dobro plivaju. Prije potvrde provjeravamo sa skiperima koja je etapa prikladna za Vašu porodicu i trenutni vodostaj.|Tell us the children’s ages and swimming abilities. Our skippers will advise on a suitable route for your family and current river conditions.'],
  ['Šta trebam ponijeti?|What should I bring?','Ponesite kupaći kostim, peškir, suhu odjeću za povratak i obuću koju možete pokvasiti. Kacigu, prsluk i odijelo dobijate od nas.|Pack swimwear, a towel, dry clothes for the return journey and shoes that can get wet. We supply the helmet, life jacket and wetsuit.'],
  ['Koliko vremena da izdvojim?|How much time should I allow?','Spust od Kostela do Grmuše traje oko tri sata na vodi. Računajte i na presvlačenje, upute i vožnju. Za Štrbački buk provjerite trajanje s nama za svoj datum.|Kostela to Grmuša takes about three hours on the water. Allow time to change, attend the briefing and travel. Ask us about the duration of the Štrbački buk trip for your date.'],
  ['Gdje se nalazimo na dan izleta?|Where do we meet?','Naša adresa je Ribićkih ljiljana 100 u Bihaću. Sačekajte potvrdu mjesta i vremena okupljanja za svoju turu prije polaska.|Our address is Ribićkih ljiljana 100, Bihać. Please wait for our confirmation of the meeting point and time for your trip before setting out.'],
  ['Organizujete li timske izlete?|Do you organise team outings?','Da. Javite nam okviran broj učesnika, termin i treba li Vam noćenje. Za veće grupe ćemo zajedno dogovoriti raspored, prijevoz i smještaj.|Yes. Send us the approximate headcount, date and whether you need an overnight stay. We can arrange the schedule, transport and accommodation for larger groups.']
]
const shots = [
  ['spust',1,'Čamac na brzacima u kanjonu|Whitewater rafting in the canyon'],
  ['pozdrav',2,'Pozdrav iz čamca|Waving from the raft'],
  ['buk',3,'Štrbački buk između šumovitih obala|Štrbački buk between wooded banks'],
  ['tura',1,'Podignuta vesla na Uni|Paddles up on the Una'],
  ['val',1,'Prolazak kroz slap|Running a cascade'],
  ['pogled',3,'Odmor na stijeni uz brzake|Resting on a rock by the rapids'],
  ['oprema',2,'Skiperi nose čamac do vode|Skippers carrying a raft to the water'],
  ['una',3,'Zeleni kanjon iz čamca|Green canyon from the boat'],
  ['brzaci',1,'Spust niz zapjenjeni slap|Raft descending a foaming cascade'],
  ['vodic',1,'Veslanje sa skiperom|Paddling with the skipper'],
  ['vesla',2,'Ekipa u plavim kacigama|Group wearing blue helmets'],
  ['kanjon',1,'Preko sedrene barijere|Crossing a cascade'],
  ['kostela',3,'Čamac na mirnom dijelu rijeke|A quiet stretch of the river'],
  ['odmor',2,'Pauza uz slapove|A stop by the waterfalls'],
  ['voda',3,'Pogled na slap s obale|View of the waterfall from the bank'],
  ['camci',3,'Čamci u hladu na obali|Rafts in the shade by the bank'],
  ['polazak',2,'Zajednička fotografija prije polaska|A group photo before setting off'],
  ['regata',2,'Okupljanje čamaca uz Unu|Boats gathered by the Una'],
  ['rijeka',1,'Veslanje uz šumovitu obalu|Paddling along a wooded bank'],
  ['skiper',2,'Skiper i njegova posada|Skipper and crew'],
  ['slap',3,'Sedra i slapovi Une|The cascades of the Una'],
  ['obala',2,'Na stazi pokraj vode|On the riverside trail'],
  ['priprema',2,'Priprema čamaca|Preparing the rafts'],
  ['posada',1,'Posada na rijeci|Crew on the river'],
  ['grupa',2,'Grupni izlet na Unu|Group outing on the Una'],
  ['tim',2,'Veslači s plavim veslima|Rafters with blue paddles'],
  ['izlet',2,'Izlet u prirodi|An outing in nature'],
  ['start',2,'Ulazak u čamac|Boarding the raft'],
  ['drustvo',2,'Druženje pod krošnjama|Gathering under the trees'],
  ['vrtlog',1,'Brzaci iz blizine|Rapids up close'],
  ['kombiji',2,'Kombi za prijevoz do starta|Transfer van'],
  ['kuca',4,'Vikendica s balkonom|Holiday house with a balcony'],
  ['vrt',4,'Voćnjak i dvorište|Orchard and garden'],
  ['terasa',4,'Terasa, jacuzzi i dvorište|Terrace, hot tub and garden'],
  ['sobe',4,'Spavaće sobe i dnevni boravak|Bedrooms and living room']
]
let filter=0, shown=8, active=[], index=0
const viewer=$('#viewer'), form=$('#request'), fields=form.elements
const translated=all('[data-en]').map(el=>[el,el.innerHTML,el.dataset.en])
const placeholder=fields.message.placeholder
const match=()=>shots.filter(row=>!filter || filter===row[1])
const desc=id=>tr(shots.find(row=>row[0]===id)[2])
function gallery(){
  const rows=match()
  $('#filters').innerHTML=['Sve|All','Spust|Rafting','Ekipa|People','Una|River','Smještaj|Stay'].map((s,j)=>
    `<button type="button" data-filter="${j}" aria-pressed="${filter===j}">${tr(s)}</button>`).join('')
  $('#photos').innerHTML=rows.slice(0,shown).map(([id,kind,label])=>
    `<button type="button" data-photo="${id}"><img loading="lazy" src="${root+id+(kind===4?'':'-m')}.webp" alt="${tr(label)}"><i>${icon('expand')}</i></button>`).join('')
  const more=$('#more')
  more.hidden=rows.length<=8
  more.innerHTML=shown>=rows.length?t('Prikaži manje','Show fewer'):`${t('Još fotografija','More photos')} (${rows.length-shown})${icon('more')}`
}
const sources=fetch(root+'izvori.json').then(r=>r.json()).catch(()=>null)
async function display(){
  const row=active[index]
  $('#large').src=root+row[0]+'.webp'
  $('#large').alt=tr(row[2])
  $('#count').textContent=(index+1)+' / '+active.length
  const data=await sources
  $('#source').href=data?.fotografije[row[0]+'.webp'] || 'https://www.instagram.com/unaxtreme.rafting/'
}
function move(n){
  index=(index+n+active.length)%active.length
  display()
}
$('#prev').onclick=()=>move(-1)
$('#next').onclick=()=>move(1)
viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft') move(-1)
  if(e.key==='ArrowRight') move(1)
}
let startX
viewer.ontouchstart=e=>{startX=e.touches[0].clientX}
viewer.ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-startX
  if(Math.abs(dx)>55) move(dx<0?1:-1)
}
viewer.onclick=e=>{if(e.target===viewer || e.target.closest('[data-close]')) viewer.close()}
document.addEventListener('click',e=>{
  const el=e.target.closest('[data-photo]')
  if(!el) return
  active=el.closest('#photos')?match():el.closest('.lodging')?shots.filter(s=>s[1]===4):shots
  index=active.findIndex(a=>a[0]===el.dataset.photo)
  display()
  viewer.showModal()
})
$('#filters').onclick=e=>{
  const button=e.target.closest('button')
  if(!button)return
  filter=Number(button.dataset.filter)
  shown=8
  gallery()
  $('#filters [aria-pressed="true"]').focus({preventScroll:true})
}
$('#more').onclick=()=>{
  const reset=shown>=match().length
  shown=reset?8:shown+8
  gallery()
  if(reset)$('#galerija').scrollIntoView()
}
function render(){
  document.documentElement.lang=t('bs','en')
  document.title=t('Rafting na Uni u Bihaću','Rafting on the Una in Bihać')+' | UnaXtreme Rafting'
  translated.forEach(([el,bs,eng])=>{el.innerHTML=t(bs,eng)})
  all('.language button').forEach(el=>el.setAttribute('aria-pressed',el.lang===document.documentElement.lang))
  fields.message.placeholder=t(placeholder,fields.message.dataset.placeholder)
  $('#menu').setAttribute('aria-label',t('Meni','Menu'))
  $('.heroPhoto').alt=desc('spust')
  $('#routes').innerHTML=routes.map(([name,image,kind,info,copy],j)=>`
    <article>
      <div class="routePic"><img loading="lazy" src="${root+image}.webp" alt="${desc(image)}">
      <strong><svg width="21" height="20" viewBox="0 0 21 20" aria-hidden="true">${[0,1,2].map(k=>`<rect x="${1+k*7}" y="${12-5*k}" width="4" height="${6+5*k}" fill="currentColor" opacity="${j && k===2 ? .3 : 1}"/>`).join('')}</svg>${tr(kind)}</strong></div>
      <div class="routeStats">15 km <span>•</span> ${tr(info)}</div>
      <h3>${name.replace('→',icon('right'))}</h3>
      <p>${tr(copy)}</p>
      <a href="#upit" data-route="${j+1}" class="textLink">${t('Provjeri cijenu i termin','Check price and dates')}${icon('up')}</a>
    </article>`).join('')
  $('#plan').innerHTML=steps.map(([title,copy])=>`<li><h3>${tr(title)}</h3><p>${tr(copy)}</p></li>`).join('')
  const expanded=all('details').map(d=>d.open)
  $('#faq').innerHTML=questions.map(([q,a],j)=>`<details ${expanded[j]?'open':''}><summary>${tr(q)}${icon('more')}</summary><p>${tr(a)}</p></details>`).join('')
  gallery()
  viewer.setAttribute('aria-label',t('Galerija','Gallery'))
  $('#prev').setAttribute('aria-label',t('Prethodna','Previous'))
  $('#next').setAttribute('aria-label',t('Sljedeća','Next'))
  $('[data-close]').setAttribute('aria-label',t('Zatvori','Close'))
  all('.lodging button,.photoInset').forEach(el=>el.setAttribute('aria-label',desc(el.dataset.photo)))
}
all('.language button').forEach(el=>el.onclick=()=>{
  en=el.lang==='en'
  render()
  const url=new URL(location.href)
  if(en)url.searchParams.set('lang','en')
  else url.searchParams.delete('lang')
  history.replaceState(null,'',url)
})
const menu=$('#menu')
function toggleMenu(open){
  $('.top').classList.toggle('open',open)
  menu.setAttribute('aria-expanded',open)
  menu.innerHTML=icon(open?'close':'menu')
}
menu.onclick=e=>{
  e.stopPropagation()
  toggleMenu(menu.getAttribute('aria-expanded')==='false')
}
document.addEventListener('click',e=>{if(!e.target.closest('#menu')&&$('.top.open'))toggleMenu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('.top.open')){toggleMenu(false);menu.focus()}})
$('#routes').onclick=e=>{
  const link=e.target.closest('[data-route]')
  if(link)fields.route.value=link.dataset.route
}
$('#stayLink').onclick=()=>{fields.stay.checked=true}
const today=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Sarajevo'}).format(new Date())
fields.day.min=today()
fields.day.onfocus=()=>{fields.day.min=today()}
form.onsubmit=e=>{
  e.preventDefault()
  fields.day.min=today()
  if(!form.reportValidity())return
  const date=fields.day.value.split('-').reverse().join('.')+'.'
  const route=routes[Number(fields.route.value)-1]?.[0] || t('Trebam preporuku','Please recommend a route')
  const message=[
    t('Dobar dan! Zanima me rafting na Uni.','Hello! I’m interested in rafting on the Una.'),
    t('Datum: ','Date: ')+date,t('Broj osoba: ','Group size: ')+fields.people.value,
    t('Etapa: ','Route: ')+route,
    fields.stay.checked?t('Molim i ponudu za smještaj.','Please also quote for accommodation.'):'',
    fields.message.value.trim(),
    t('Imate li slobodan termin i koliko ukupno košta izlet za našu grupu?','Is this date available and what is the total price for our group?')
  ].filter(Boolean).join('\n')
  window.open('https://wa.me/38762853437?text='+encodeURIComponent(message),'_blank','noopener,noreferrer')
}
render()
