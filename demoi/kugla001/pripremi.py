"""PIK podaci Kugla001 -> podaci/katalog.json, WooCommerce CSV i atlas sličica za kuglu.
python -X utf8 demoi/kugla001/pripremi.py <folder olx>   (svi.json, prvi-izbor.json, detalji/, slike/)"""
import sys,json,re,csv,html,pathlib,random
from concurrent.futures import ThreadPoolExecutor
from PIL import Image,ImageOps
S=pathlib.Path(sys.argv[1]); V=pathlib.Path(__file__).resolve().parents[2]/"public/demo-kugla001"
svi={i["id"]:i for i in json.load(open(S/"svi.json",encoding="utf8"))}; L=json.load(open(S/"prvi-izbor.json"))
# Pregledano slika po slika: kopije tuđih brendova, tuđi vodeni žigovi, polovni dijelovi i sl. ne idu u skicu.
r=lambda a,b:set(range(a,b+1))
VAN={0,23,29,39,40,75,78,79-1,104,105,106,107,108,126,130,131,121,133,169-1,214,222,224,232,236,252,253,254,277,282,341,393,394,409,414,415,458,467,466,529,598,600}|r(80,84)|{86,87,88,89,90,91}|r(110,117)|r(136,168)|{481,482,473,474,475,658,659}|r(484,488)|r(22,24)|{206,207,212,262,278,289,291}
L=[x for n,x in enumerate(L) if n not in VAN]
G=[("zidovi","Zidovi","tapete, folije i lajsne"),("kuca","Kuća","deke, satovi, kupatilo, rasvjeta"),("kuhinja","Kuhinja","mlinovi, vage, sjeckalice"),("ljepota","Ljepota","kosa, nokti, brijanje"),("tehnika","Tehnika","kamere, igrice, TV"),("djeca","Djeca","šatori, igračke, torbe za mame"),("odjeca","Odjeća i torbe","jakne, torbice, obuća"),("vani","Vani i sport","kamp, lopte, alat")]
K={752:"zidovi",2632:"zidovi",**{k:"kuca" for k in(757,745,724,2665,792,787,732+9999,852,773,814,2567,501+9999,769,805,748,753,879,772,764,806,751,750,756,848,868,1412,794,1744,1945,2466,1398,891,2349,198,281,735+9999,769,2399,1543+9999)},
**{k:"kuhinja" for k in(838,731,2563,2454,732,837,832,2633,831,727,834,836,735,1979,800)},
**{k:"ljepota" for k in(1403,1400,2669,1401,1386,1381,1402,1378,1379,1380,1387,282,2660,1406,1062,1377)},
**{k:"tehnika" for k in(816,292,2031,244,254,271,170,2575,1608,162,194,2096,248,2154,2331,1499,2076,2610,1044,2068,1421,2050,300,1984,1986,2115,1839)},
**{k:"djeca" for k in(2683,295,1991,1520,2042,2691,1533)},
**{k:"odjeca" for k in(542,621,505,474,511,488,490,577,1892,486,487,489,526,2544,500,504,546,516,515,2038,497,453)},
**{k:"vani" for k in(2525,1351,1243,799,1237,1353,1644,1727,1347,1278,1543,673,802,1359,1919,1515,2538,1149,1268,1818,2492,2510,1357,1837,2533,803,1755,1271,2090,1834,1376,415)}}
RI=dict(x.split(":") for x in "masina:mašina masinica:mašinica sisanje:šišanje cetka:četka cetkice:četkice djeciji:dječiji djecija:dječija djecije:dječije sator:šator satori:šatori ostrac:oštrač nozeva:noževa nozevi:noževi noz:nož drzac:držač punjac:punjač uvijac:uvijač masazer:masažer masazu:masažu bezicni:bežični bezicno:bežično usi:uši zenska:ženska zenske:ženske zenski:ženski muska:muška muske:muške muski:muški novcanik:novčanik novcanici:novčanici kozni:kožni kozna:kožna cizme:čizme cizmice:čizmice stikle:štikle voce:voće povrce:povrće slusalice:slušalice dusek:dušek kuce:kuće kucu:kuću kucni:kućni kucno:kućno tecni:tečni odjecu:odjeću obucu:obuću odjece:odjeće ves:veš kosarkaska:košarkaška kosarku:košarku mrezicom:mrežicom kisobran:kišobran jastucnice:jastučnice ljezaljka:ležaljka lezaljka:ležaljka dekice:dekice svjetlece:svjetleće viseca:viseća vise:više vreca:vreća stolic:stolić stolici:stolići rucni:ručni sunčane:sunčane suncane:sunčane naocale:naočale zvucnik:zvučnik elektricno:električno elektricna:električna pecenje:pečenje vruci:vrući zacine:začine kasike:kašike vjesalica:vješalica vjesalice:vješalice stap:štap stapni:štapni sminku:šminku ljubicasta:ljubičasta ledja:leđa susilo:sušilo drvoriste:dvorište dvoriste:dvorište magicno:magično zaljevanje:zalijevanje rostilj:roštilj pistolj:pištolj uredjaj:uređaj komarce:komarce lovacka:lovačka prezicnih:preciznih odvijaca:odvijača pretvarac:pretvarač produzno:produžni kablo:kabl daljinski:daljinski sigurnosni:sigurnosni ljulje:ljuljaške ljuljaske:ljuljaške peskir:peškir plazu:plažu podmetac:podmetač razdjelnik:razdjelnik upaljac:upaljač zujalica:zujalica dlacica:dlačica sjecko:sjecko rijecnik:rječnik rijeci:riječi kutija:kutija kljuceva:ključeva mis:miš salovi:šalovi sesir:šešir serpi:šerpi set:set hadzijske:hadžijske sivenje:šivenje selfi:selfi serpa:šerpa siva:siva rotirajuca:rotirajuća friteze:friteze cesmu:česmu sedzade:sedžade mikser:mikser mixer:mikser precizna:precizna odbijanje:odbijanje planinarenje:planinarenje protivpozarni:protivpožarni staklo:staklo najtrazeniji:najtraženiji namjestaj:namještaj dusek:dušek uzivanje:uživanje sjedenje:sjedenje gudalo:gudalo motoric:motorić vuca:vuča kacket:kačket celik:čelik hir:hir trakice:trakice bicilkl:bicikl biciklo:bicikl ogradica:ogradica jastuci:jastuci mitesere:mitesere crtanje:crtanje konobarski:konobarski gues:guess folije:folije ljulja:ljuljaška buce:buce bebu:bebu daljinski:daljinski boja:boja ligth:light samoljepljve:samoljepljive ruter:ruter sifonjer:šifonjer uzicom:uzicom".split())
BEZ=re.compile(r"\b(akcija|snizena|sniženo|snizene na|snizene|najbolje cijene|najpovoljniji|najtrazeniji|top cijena|kao novo|novi modeli|novi mod|razne marke|vidi slike|na vise|po)\b",re.I)
FIX=[(r"posuda za led",r"Posuda za led"),(r"(\b\w{1,3}|\b\d\d)\s*,\s*vel\b\.?$",r"vel. \1"),(r", vel\.(\w)",r", vel. \1"),(r"sako amisu\. L\.(, vel)?","sako Amisu, vel. L"),(r"USA L\.(, vel)?","USA, vel. L"),(r"28×1","28 u 1"),(r"6×1","6 komada"),(r"5×1","5 u 1"),(r"8×128","8/128 GB"),(r"8GB /128gb","8/128 GB"),(r"2\+16G","2/16 GB"),(r"nosac","Nosač"),(r"drzanje","držanje"),(r"nozeve","noževe"),(r"musko novčanici.*","Novčanik"),(r"\s*akcija.*$",""),(r"(graceland) 35br","Graceland br. 35"),(r"\bdim$",""),(r"kam imit","imitacija kamena"),(r"(kamera .*) kam$",r"\1, dupla"),(r"icsee dupla","ICSee dupla"),(r"(cm)\s?x\s?(\d)",r"\1 × \2"),(r"(m)\s?x\s?(\d)",r"\1 × \2"),(r"\b(\d\d)cm\s?x\s?",r"\1 cm × "),(r"(digitalni sat|kuhinjska vaga|projektor astronaut|kutija za šminku|steznjak za zglob|trimer za nos|mašina za šišanje|pirsing za pupak|ženske torbice( diana)?|samoljepljive tapete) \d+$",r"\1"),(r"30000a","30.000 mAh"),(r"(\d)kom\b",r"\1 komada"),(r"\b100 kom\b","100 komada"),(r"uši nos","uši i nos"),(r"nos bradu","nos i bradu"),(r"nos uši","nos i uši"),(r"kašike noževe","kašike i noževe"),(r"oštrač makaze","oštrač i makaze"),(r"mami? i bebu ljubičasta B","mamu i bebu, ljubičasta"),(r"u mamu","i mamu"),(r"solje","šolje"),(r"2000 wati","2000 W"),(r"1\. 168","168"),(r"veliki mali","veliki i mali"),(r"35veliki","veliki"),(r"15godina","15 godina"),(r"hir,?\.?čelik","hirurški čelik"),(r"htc","HTC"),(r"adler profesional|adler","Adler"),(r"stradivarius","Stradivarius"),(r"primark","Primark"),(r"amisu","Amisu"),(r"icono","Icono"),(r"diana","Diana"),(r"eony","Eony"),(r"16G$","16 GB"),(r"8G$","8 GB"),(r"(?<!3)D tapete","D tapete"),(r" dvorište rozi"," za dvorište, rozi"),(r" dvorište$"," za dvorište"),(r"bebu ljubičasta B$","bebu, ljubičasta"),(r"dupla, dupla","dupla"),(r"Jakna L (\w+)",r"jakna \1, vel. L"),(r"(\d)cm\b",r"\1 cm")]
def naziv(t):
    t=html.unescape(t).replace("2llitra","2 l").replace("400u1","400 u 1").replace("45cm2 metra","45 cm x 2 m")
    t=re.sub(r"\b(za|od|na|po)?\s*\d+([.,]\d+)?\s*km\b","",t,flags=re.I) if re.search(r"\d\s*km\b",t,re.I) else t
    t=BEZ.sub("",t); t=re.sub(r"\b(no|album|k|br)\s?\.?\s?\d+\s*$","",t,flags=re.I); t=re.sub(r"\bALBUM\s*\d+","",t,flags=re.I)
    t=re.sub(r"(\d)\s*[xX/]\s*(\d)",r"\1×\2",t); t=re.sub(r"(\d)\s*(cm|ml|kg|m|W|l|gr|g)\b\.?",lambda m:m[1]+" "+m[2].replace("gr","g"),t); t=re.sub(r"(\d)\s*metara?\b|(\d)\s*met\.?",lambda m:(m[1] or m[2])+" m",t)
    t=re.sub(r"\bvel\b\.?",", vel.",t); t=re.sub(r"(\d+)\s*(br\b\.?|broj)",r"br. \1",t); t=re.sub(r"(\d)u(\d)",r"\1 u 1",t)
    w=[RI.get(x.lower(),x.lower() if x.isupper() and len(x)>4 else x) for x in re.split(r"(\W+)",t)]; t="".join(w)
    t=re.sub(r"\s+([,.])",r"\1",re.sub(r"\s+"," ",t)).strip(" .,-/"); t=re.sub(r"\b3 ?[dD]\b","3D",t); t=re.sub(r"\b(wifi|led|usb|uv|tv|pc|4k)\b",lambda m:{"wifi":"WiFi"}.get(m[1].lower(),m[1].upper()),t,flags=re.I)
    t=re.sub(r"\bJastuk jastuci\b","Jastuk",t); t=re.sub(r"(ljuljaške) ljuljaške",r"\1",t,flags=re.I)
    for a,b in FIX: t=re.sub(a,b,t,flags=re.I)
    t=re.sub(r"\b(BIJELE|ROZE|SIVE|BEŽ|VIŠE|CRNI|MINT|MONA|MINI MD)\b",lambda m:m[1].lower() if m[1]!="MONA" else "Mona",t); t=re.sub(r"(?<=\d)\.(?=\d)",",",t)
    return re.sub(r"\s+"," ",t[:1].upper()+t[1:]).strip(" ,.")
def slug(t):
    for a,b in zip("čćžšđ","cczsd"): t=t.lower().replace(a,b)
    return re.sub(r"[^a-z0-9]+","-",t.replace("×","x")).strip("-")
def opis(i):
    f=S/f"detalji/{i}.json"
    if not f.exists(): return ""
    try: t=(json.load(open(f,encoding="utf8")).get("additional") or {}).get("description") or ""
    except Exception: return ""
    t=html.unescape(re.sub(r"<[^>]+>","\n",t)); t=re.sub(r"[^\w\s.,;:()/%+\-×\"'!?]","",t)
    if re.search(r"gucci|vuitton|guess|nike",t,re.I): return ""
    l=[re.sub(r"\s+"," ",x).strip(" -") for x in t.split("\n")]; l=[x for x in l if x and not re.search(r"06\d|kugla001|\bolx\b|\bpik\b|viber|profil",x,re.I)]
    # "Vrsta:" i vrijednost u sljedećem redu postaju jedan red; dostava ide u svoje polje; fraze iz oglasa se brišu.
    r=[]
    for x in l:
        if r and r[-1].endswith(":"): r[-1]+=" "+x
        else: r.append(x)
    r=[re.sub(r"\s*Za više informacija pošaljite( nam)? poruku\.?","",x).strip() for x in r]
    r=[x for x in r if x and not re.match(r"(stanje:|najbolje cijene|tabla$|(slanje|saljemo|šaljemo)[\w ]*post[ao]m?$|(dostava|ptt|slanje|posta)\b.{0,14}$)",x,re.I)]
    for p,q in((r"^Prodajem nov(\w+) (\w)",r"Nov\1 \2"),(r"^Prodajem (\w)",lambda m:m[1].upper()),(r"^U ponudi (?:je|su) (\w)",lambda m:m[1].upper()),(r"(\d)\s*[xX]\s*(\d)",r"\1 × \2"),(r"(\d)\s?(cm|KM|W|m)\b",r"\1 \2"),(r"(\d)\.(\d\d) KM",r"\1,\2 KM"),(r"\b[sS]aljemo","Šaljemo"),(r"\bjacina","Jačina"),(r"\b[dD]uzina","Dužina"),(r"\b[sS]irina","Širina"),(r"\b[vV]isina","Visina"),(r"\b[tT]abla\b","Ploča"),(r"\bNe Šaljemo","Ne šaljemo"),(r"^Novu [^.]*\.\s*",""),(r"(\d)\.(\d)",r"\1,\2"),(r"(\d)\.? [mM]et(a)?ra\b",r"\1 m"),(r"\b(\w)aljite",r"\1aljite")): r=[re.sub(p,q,x) for x in r]
    return "\n".join(re.sub(r"(?<=[\wčćžšđ,] )Ploča\b","ploča",x[:1].upper()+x[1:]) for x in r)[:600]
def dostava(i):
    f=S/f"detalji/{i}.json"
    try: t=(json.load(open(f,encoding="utf8")).get("additional") or {}).get("description") or ""
    except Exception: return 0
    m=re.search(r"(?:dostava|ptt|post\w*|slanje)\D{0,12}(\d{1,2})\b",re.sub(r"<[^>]+>"," ",t),re.I)
    return int(m[1]) if m and 5<=int(m[1])<=20 else 0
A=[];vid={}
for x in L:
    i=svi[x]
    if not i["price"]: continue
    g=K.get(i["category_id"]); assert g,(i["category_id"],i["title"])
    n=naziv(i["title"]); s=slug(n); vid[s]=vid.get(s,0)+1; 
    if vid[s]>1: s=f"{s}-{vid[s]}"
    A.append(dict(id=x,n=n,s=s,g=g,c=i["price"],p=int(i["state"]=="used"),sl=[u.split("/listings/")[1].replace("/sm/","/lg/") for u in i["images"][:5]],o=opis(x),d=dostava(x)))
random.seed(7); red=A[:]; random.shuffle(red)
C=96; N=25; assert len(red)<=N*N-1,len(red)
def pl(a):
    im=Image.open(S/f"slike/{a['id']}.jpg").convert("RGB"); w,h=im.size; im=im.crop((w*.07,h*.07,w*.93,h*.9)); return ImageOps.fit(im,(C,C),Image.LANCZOS,centering=(.5,.42))
at=Image.new("RGB",(C*N,C*N),(225,228,234))
with ThreadPoolExecutor(8) as x:
    for k,(a,im) in enumerate(zip(red,x.map(pl,red))): a["k"]=k; at.paste(im,(k%N*C,k//N*C))
at.save(V/"slike/atlas.webp",quality=62,method=6); at.resize((C*N//3,)*2,Image.LANCZOS).save(V/"slike/atlas-mali.webp",quality=60)
g=[dict(s=s,n=n,o=o,br=sum(a["g"]==s for a in A)) for s,n,o in G]
json.dump(dict(meta=dict(datum="2027-01-01",pik=len(svi),ukupno=len(A),atlas=N),odjeli=g,artikli=A),open(V/"podaci/katalog.json","w",encoding="utf8"),ensure_ascii=False,separators=(",",":"))
with open(V/"podaci/kugla001-woocommerce.csv","w",encoding="utf-8",newline="") as f:
    w=csv.writer(f); w.writerow("ID,Type,SKU,Name,Published,Description,In stock?,Regular price,Categories,Images".split(","))
    im={o["s"]:o["n"] for o in g}
    for a in A: w.writerow([ "", "simple",f"PIK-{a['id']}",a["n"],1,a["o"].replace("\n"," "),1,f"{a['c']:g}",im[a["g"]],", ".join("https://d4n0y8dshd77z.cloudfront.net/listings/"+u for u in a["sl"])])
print(len(A),[(o["n"],o["br"]) for o in g],(V/"slike/atlas.webp").stat().st_size//1024,"KB")
if "-v" in sys.argv: print(" ; ".join(sorted({a["n"] for a in A})))
