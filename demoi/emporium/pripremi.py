# Podaci za skicu Emporium: python demoi/emporium/pripremi.py <folder klijenta>
# Čita katalog.json, slike/ i tim/ (prave ih liste.py, katalog.py i slike.py u folderu klijenta),
# piše public/demo-emporium/podaci/katalog.json, src/pocetni.json i webp slike.
# Stranica svake nekretnine (podaci/nekretnine/<id>.json) dolazi iz njihovih javnih stranica oglasa,
# skinutih u detalji/<id>.html (i ranije u sajt/oglasi/). Ako stranice nema, ostaje ono što daje katalog.
import html as H, json, os, re, shutil, sys, statistics
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageChops, ImageOps
K = sys.argv[1]
OVDJE = os.path.dirname(os.path.abspath(__file__))
JAVNO = os.path.abspath(os.path.join(OVDJE, '../../public/demo-emporium'))
# Ekskluzivne: nekretnine za koje agencija ima ugovor o ekskluzivnom zastupanju. Agencija ih sama bira u WordPressu,
# oznakom "Ekskluzivno" na oglasu (isti spisak oznaka u kojem vec stoje "Nova ponuda", "Top ponuda" i "Sniženo").
# Dok te oznake nema, ovdje je sest primjera koje je izabrao Hunar; cim je dodaju, vazi samo njihov izbor.
EKSKLUZIVNO = 'ekskluzivno'
PRIMJER_EKSKLUZIVNO = [37027, 42188, 38474, 46436, 39015, 47794]
# Top ponuda na pocetnoj: sest iz njihovih oglasa sa oznakom "Top ponuda", razne vrste i cijene, izabrano po
# fotografijama. Bez te oznake oglas ne moze ovdje (provjerava se nize i u testu).
IZDVOJENO = [46756, 47713, 45225, 46489, 45645, 47007]
# Po tri nekretnine uz svaku agenticu, iz onih koje ona vodi, izabrano po fotografijama.
VODI = {'Gorana': [46467, 42594, 42024], 'Božana': [47884, 47970, 46566], 'Ivana': [47458, 47794, 45441]}
KADAR = {46756: 60}           # visina kadra kad se fotografija sijece (object-position y)
REZ = {48183: 14}                                   # tamna ivica na vrhu njihove fotografije, u pikselima
POCETAK = 150000                                    # "Koliko mozete platiti?" krece od ovog iznosa
AUTO = 47694                                        # njihov auto ispred kuce, za stranicu O nama
PRODAVCI = 46031                                    # kuca i njihov auto, za prodavce (isto u src/filter.js)
SPRAJT = (72, 48, 20)                               # plocice za grafikon: sirina, visina, kolona

def cist(t):
    t = re.sub(r'(put \w+) [–—] (?=[A-ZČĆŠŽĐ])', r'\1-', t)
    t = re.sub(r'\s+[–—]\s+', ', ', t); t = re.sub(r'[–—]', '-', t)
    return re.sub(r'(\d)\s?m\s?[2²]', '\\1\u00a0m²', re.sub(r'\s+', ' ', t)).replace(' !', '!').strip()

def vrsta(k):
    k = set(k)
    if k & {'Stanovi', 'Nova gradnja', 'Stara gradnja', 'U izgradnji', 'Penthouse', 'Stan na dan'}: return 'stan'
    if k & {'Kuće', 'Vile', 'Vikendice'}: return 'kuca'
    if k & {'Zemljišta', 'Placevi'}: return 'zemljiste'
    if k & {'Poslovni prostori', 'Objekti'}: return 'poslovni'
    return 'garaza' if 'Garaže' in k else 'poslovni'

def povrsina(r, v):
    t = r['naslov'] + ' . ' + ' '.join(r['opis'][:1])
    if v == 'zemljiste':
        m = re.search(r'(\d{1,3}(?:[.\s]\d{3})+|\d+)(?:,\d+)?\s*m\s?[2²]', t)
        return int(re.sub(r'[.\s]', '', m.group(1))) if m else None
    # 24.574 je imanje od 24.574 m² (povrsina parcele u naslovu), a ne kuca od 25 m².
    if r['m2'] and f"{r['m2']:.3f} m" in r['naslov'].replace('\u00a0', ' '): return None
    if r['m2'] and r['m2'] >= 8: return round(r['m2'])
    m = re.search(r'(\d{2,4})(?:,\d+)?\s*m\s?[2²]', r['naslov'])
    return int(m.group(1)) if m else None

# Njihova stranica oglasa: slike, detalji i karakteristike po grupama. Adresa na njihovim stranicama je
# uvijek adresa agencije (Ive Andrića 11), pa se ne prenosi. Isto važi za Grad iz tog bloka (grad agencije), pa ni on ne ide; naselje je samo iz naslova.
DET = {'ID nekretnine': 'ID nekretnine', 'Cijena': 'Cijena', 'Dimenzije Nekretnine': 'Površina', 'Dimenzije Parcele': 'Parcela',
       'Sobe': 'Sobe', 'Spavaće sobe': 'Spavaće sobe', 'Kupatila': 'Kupatila', 'Sprat': 'Sprat', 'Etaže': 'Etaže', 'Emporium ID': 'Emporium ID'}
tekst = lambda s: re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', s))).strip()
def m2(t):
    m = re.match(r'([\d.,]+)\s*m\s*2$', t)
    return f"{int(re.sub(r'[.,]', '', m.group(1))):,}".replace(',', '.') + '\u00a0m²' if m else t
def stranica(id_):
    f = next((p for p in (f'{K}/detalji/{id_}.html', f'{K}/sajt/oglasi/{id_}.html') if os.path.exists(p)), None)
    if not f: return None
    s = open(f, encoding='utf8').read()
    bez = lambda t: re.sub(r'(?s)<svg\b.*?</svg>|<\?xml.*?\?>|<!--.*?-->', '', t)
    a = s.find('id="carousel-listing"'); b = s.find('single-overview-section', a)
    vel = re.findall(r'<a\s+href="https://emporium-nekretnine\.com/wp-content/uploads/([^"]+)"[^>]*class="prettygalery"', s[a:b])
    sit = dict((re.sub(r'-143x83(\.\w+)$', r'\1', u), u) for u in re.findall(r'<img\s+src="https://emporium-nekretnine\.com/wp-content/uploads/([^"]+-143x83\.\w+)"', s[a:b]))
    slike = [[u, sit[u]] if u in sit else [u] for u in dict.fromkeys(vel)]
    a = s.find('id="accordion_property_details_collapse"'); b = min([i for i in (s.find('class="panel-group', a), s.find('primary_sidebar', a)) if i > 0] or [a + 6000])
    det = []
    for k, v in re.findall(r'(?s)<strong>(.*?):?</strong>(.*?)</div>', bez(s[a:b])):
        k = tekst(k).rstrip(':'); v = tekst(v)
        if k in DET and v and not v.startswith('-'): det.append([DET[k], m2(v) if k.startswith('Dimenzije') else v])
    a = s.find('id="accordion_features_details_collapse"'); b = s.find('primary_sidebar', a) if a > 0 else -1
    grupe = []
    for g in re.split(r'(?=<div class="listing_detail col-md-12 feature_block_)', bez(s[a:b]))[1:] if a > 0 else []:
        ime = re.search(r'feature_chapter_name[^>]*>(.*?)</div>', g)
        st = [tekst(x) for x in re.findall(r'(?s)<div class="listing_detail col-md-4 [^"]*">(.*?)</div>', g)]
        if ime and st: grupe.append([tekst(ime.group(1)), [x for x in st if x]])
    az = re.search(r'first_overview_date">([^<]+)<', s)
    return dict(slike=slike, detalji=det, grupe=grupe, azurirano=az.group(1).strip() if az else '')

def naselje(n):
    m = re.search(r'\bu naselju ([A-ZČĆŠŽĐ][a-zčćšžđ]+(?: [A-ZČĆŠŽĐ][a-zčćšžđ]+)?)', n)
    return m.group(1) if m else ''

def slika(z):
    ul, iz, w, q = z
    if not os.path.exists(ul): return 0
    if os.path.exists(iz): return 1
    im = ImageOps.exif_transpose(Image.open(ul)).convert('RGB')
    r = REZ.get(int(m.group(1))) if (m := re.search(r'slike/(\d+)\.jpg$', ul)) else 0
    if r: im = im.crop((0, r, im.width, im.height))
    im = ImageOps.fit(im, (w, round(w * 2 / 3)), Image.LANCZOS) if 'tim' not in ul else ImageOps.contain(im, (w, w))
    im.save(iz, 'WEBP', quality=q, method=5); return 1

# Lice agentice za karticu nekretnine: kvadrat 128 px na lila podlozi (x sredine, y vrha, stranica u portretu 640 px).
LICE = {'gorana': (322, 40, 372), 'bozica': (312, 46, 366), 'ivanapetrovic': (318, 6, 372)}
def lice(t):
    x, y, a = LICE[t]
    im = Image.open(f'{JAVNO}/tim/{t}.webp').convert('RGB').crop((x - a // 2, y, x + a // 2, y + a)).resize((128, 128), Image.LANCZOS)
    ImageChops.multiply(im, Image.new('RGB', im.size, '#e3d9ee')).save(f'{JAVNO}/tim/{t}-mala.webp', 'WEBP', quality=82, method=6)

# Jedna ekskluzivna za pocetnu: vrsta za natpis, podaci u jednom redu i fotografije. Sve dolazi iz oglasa,
# da radi za svaku nekretninu koju agencija oznaci.
def ekskluzivna(o, kat):
    d = json.load(open(f"{JAVNO}/podaci/nekretnine/{o['id']}.json", encoding='utf8')); det = dict(d['detalji'])
    vr = 'Vila' if 'Vile' in kat or re.search(r'\bvila\b', o['n'], re.I) else 'Penthaus' if re.search(r'pent?ha?o?us', o['n'], re.I) else {'stan': 'Stan', 'kuca': 'Kuća', 'zemljiste': 'Zemljište', 'poslovni': 'Poslovni prostor', 'garaza': 'Garaža'}[o['v']]
    f = []
    for n in range(4):
        # Smanjene fotografije iz dizajna; ako ih nema, stranica ih cita sa njihovog sajta.
        izv, cilj = f"{K}/dizajn-2/slike/e{o['id']}-{n}.webp", f"{JAVNO}/ekskluzivno/{o['id']}-{n}.webp"
        if os.path.exists(izv):
            if not os.path.exists(cilj): shutil.copyfile(izv, cilj)
            f.append(f"{o['id']}-{n}")
        elif n < len(d['slike']): f.append(d['slike'][n][0])
    x = dict(o, vr=vr, f4=f)
    if re.fullmatch(r'\d+', det.get('Sprat', '')): x['sp'] = int(det['Sprat'])
    elif det.get('Parcela') and o['v'] != 'zemljiste': x['par'] = det['Parcela']
    return x

def main():
    R = json.load(open(f'{K}/katalog.json', encoding='utf8')); izlaz = []
    eks = {r['id'] for r in R if EKSKLUZIVNO in r['status']} or set(PRIMJER_EKSKLUZIVNO)
    for d in ('slike', 'velike', 'tim', 'ekskluzivno', 'podaci/nekretnine'): os.makedirs(f'{JAVNO}/{d}', exist_ok=True)
    nema = []
    for r in sorted(R, key=lambda r: (r['datum'], r['id']), reverse=True):
        v = vrsta(r['kat']); c = r['cijena']
        po = '/m2' in r['cijenaT'].replace(' ', '').replace('²', '2')
        o = dict(id=r['id'], n=cist(r['naslov']).strip(' ,-'), v=v, a='najam' if 'Izdavanje' in r['akc'] else 'prodaja',
                 c=None if po or not c else round(c), m=povrsina(r, v), s=int(r['sobe']) if r['sobe'].isdigit() else None,
                 k=int(r['kup']) if r['kup'].isdigit() else None, g=(r['agent'] or 'Gorana Tanasić').split()[0] if r['agent'] else '',
                 e=r['eid'], d=r['datum'], l=r['link'].split('/nekretnine/')[1].strip('/'))
        if po: o['p'] = r['cijenaT'].replace(' /m2', '/m²').replace('/m2', '/m²')
        if 'top ponuda' in r['status']: o['t'] = 1
        if r['id'] in eks: o['ek'] = 1
        # "Stan na dan": cijena je po danu, a ne mjesecna.
        if 'Stan na dan' in r['kat']: o['dan'] = 1
        if r['id'] in KADAR: o['y'] = KADAR[r['id']]
        if 'sniženo' in r['status']: o['z'] = 1
        if set(r['kat']) & {'Nova gradnja', 'U izgradnji'}: o['nova'] = 1
        if r['brSlika'].isdigit(): o['f'] = int(r['brSlika'])
        if '/uploads/' in r['slika']: o['i'] = r['slika'].split('/uploads/')[1]
        izlaz.append(o)
        opis = [cist(t) for t in r['opis'] if not re.search(r'Pratite nas|Posjetite nas|Mjesto gdje bud|Za više informacija|Kontakt|Ive Andrića', t)]
        st = stranica(r['id'])
        if not st:
            nema.append(r['id'])
            det = [['ID nekretnine', str(r['id'])]] + [[k, v] for k, v in (('Površina', o['m'] and f"{o['m']:,}".replace(',', '.') + '\u00a0m²'), ('Spavaće sobe', o['s'] and str(o['s'])), ('Kupatila', o['k'] and str(o['k'])), ('Emporium ID', o['e'])) if v]
            st = dict(slike=[[o['i']]] if o.get('i') else [], detalji=det, grupe=[['Karakteristike', r['oso']]] if r['oso'] else [], azurirano='')
        ozn = [t for t, da in (('Ekskluzivno', o.get('ek')), ('Nova ponuda', 'nova ponuda' in r['status']), ('Top ponuda', o.get('t')), ('Sniženo', o.get('z')), ('Nova gradnja', 'Nova gradnja' in r['kat']), ('U izgradnji', 'U izgradnji' in r['kat'])) if da]
        # Emporium ID iz naslova je onaj koji kupac vidi svuda; u detaljima stranice zna biti bez oznake (2732) ili sa "ID:".
        if o['e']: st['detalji'] = [[a, o['e'] if a == 'Emporium ID' else b] for a, b in st['detalji']]
        d = dict(opis=[t for t in opis if t], **st, oznake=ozn)
        if naselje(o['n']): d['naselje'] = naselje(o['n'])
        json.dump(d, open(f"{JAVNO}/podaci/nekretnine/{r['id']}.json", 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    po_id = {o['id']: o for o in izlaz}
    json.dump(izlaz, open(f'{JAVNO}/podaci/katalog.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    # Zid na prvom ekranu: pet najnovijih sa oznakom "Top ponuda" (isto racuna zaZid u src/filter.js).
    zid = [o for o in izlaz if o['a'] == 'prodaja' and o.get('t')][:5]
    # Ekskluzivne na pocetnoj: sve sto je oznaceno, najvise osam, najskuplje prve; fotografije su prve cetiri iz oglasa.
    ekskluzivno = [ekskluzivna(o, next(r for r in R if r['id'] == o['id'])['kat']) for o in sorted((o for o in izlaz if o.get('ek')), key=lambda o: -(o['c'] or 0))[:8]]
    broj = {}
    for o in izlaz:
        for q in (f"{o['a']}-{o['v']}", f"{o['a']}-{o['g']}"): broj[q] = broj.get(q, 0) + 1
    # Budzet na pocetnoj i prije kataloga pokaze tacne brojke
    # (isto racuna zaTajNovac u src/filter.js).
    c0 = POCETAK; do = [x for x in izlaz if x['a'] == 'prodaja' and x['c'] and x['c'] <= c0]
    def naj(v):
        l = [x for x in do if x['v'] == v and x['id'] != PRODAVCI]
        return max([x for x in l if x.get('t') and x['c'] >= c0 * .85] or l, key=lambda x: x['c'])
    troje = [naj(v) for v in ('kuca', 'stan', 'zemljiste')]
    izdvojeno = [po_id[i] for i in IZDVOJENO]
    assert all(x.get('t') and x['a'] == 'prodaja' for x in izdvojeno), 'izdvojeno mora imati oznaku Top ponuda'
    najnovije = [o for o in izlaz if o['a'] == 'prodaja'][:6]
    vodi = {g: [dict(id=i, n=po_id[i]['n'], c=po_id[i]['c']) for i in l] for g, l in VODI.items()}
    assert all(po_id[i]['g'] == g and po_id[i]['a'] == 'prodaja' and po_id[i]['c'] for g, l in VODI.items() for i in l), 'nekretnina uz agenticu mora biti njena'
    pocetak = dict(c=c0, uk=len(do), troje=troje)
    json.dump(dict(ukupno=len(izlaz), broj=broj, pocetak=pocetak, zid=zid, ekskluzivno=ekskluzivno, izdvojeno=izdvojeno, najnovije=najnovije, vodi=vodi), open(f'{OVDJE}/src/pocetni.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    P = [(f"{K}/slike/{o['id']}.jpg", f"{JAVNO}/slike/{o['id']}.webp", 640, 68) for o in izlaz]
    P += [(f"{K}/slike/{i}.jpg", f"{JAVNO}/velike/{i}.webp", 1200, 74) for i in (AUTO, PRODAVCI)]
    P += [(f'{K}/tim/{t}.jpg', f'{JAVNO}/tim/{t}.webp', 640, 84) for t in ('gorana', 'bozica', 'ivanapetrovic')]
    with ProcessPoolExecutor(4) as ex: gotovo = list(ex.map(slika, P, chunksize=12))
    for t in LICE: lice(t)
    w, h, n = SPRAJT; S = Image.new('RGB', (w * n, h * -(-len(izlaz) // n)))
    for i, o in enumerate(izlaz): S.paste(ImageOps.fit(Image.open(f"{JAVNO}/slike/{o['id']}.webp").convert('RGB'), (w, h)), (i % n * w, i // n * h))
    S.save(f'{JAVNO}/plocice.webp', quality=66)
    print('bez stranice oglasa', len(nema), nema[:10])
    print('oglasa', len(izlaz), broj, 'slika', sum(gotovo), 'od', len(P), 'bez slike', [p[0][-9:] for p, g in zip(P, gotovo) if not g][:3])

if __name__ == '__main__': main()
