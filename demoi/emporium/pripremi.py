# Podaci za skicu Emporium: python demoi/emporium/pripremi.py <folder klijenta>
# Čita katalog.json, slike/ i tim/ (prave ih liste.py, katalog.py i slike.py u folderu klijenta),
# piše public/demo-emporium/podaci/katalog.json, src/pocetni.json i webp slike.
# Stranica svake nekretnine (podaci/nekretnine/<id>.json) dolazi iz njihovih javnih stranica oglasa,
# skinutih u detalji/<id>.html (i ranije u sajt/oglasi/). Ako stranice nema, ostaje ono što daje katalog.
import html as H, json, os, re, sys, statistics
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageOps
K = sys.argv[1]
OVDJE = os.path.dirname(os.path.abspath(__file__))
JAVNO = os.path.abspath(os.path.join(OVDJE, '../../public/demo-emporium'))
# Prvi ekran: kupac dugmadima ide na jeftiniju ili skuplju nekretninu. Izabrano rucno, po slikama.
# Kuce i stanovi pocinju i zavrsavaju stvarno najjeftinijom i najskupljom sa cijenom. Zemljista pocinju
# najjeftinijim, a staju na 380.000: iznad su parcele za investitore do 4.093.370 (ta je u Crnoj Gori).
# Zato na kraju niza nigdje ne pise "najskuplje", nego dugme vodi na cijelu ponudu te vrste.
STEPENICE = {
    'kuca': [37197, 47569, 46260, 41330, 43757, 46840, 44066, 41443, 45565, 46756, 46436, 47007, 38603, 33644, 39460, 32074],
    'stan': [46458, 34729, 48089, 45379, 48202, 45882, 40749, 47458, 40509, 42024, 38474, 38495],
    'zemljiste': [38374, 43152, 47429, 38640, 41120, 44135, 44113, 38503, 42722, 46154, 45923, 48169, 33257, 47938, 38411, 45361],
}
PRVA = 46436                                        # kuca na prvom ekranu kad se stranica otvori
AUTO = 47694                                        # njihov auto ispred kuce, za prodavce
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
    if r['m2'] and r['m2'] >= 8: return round(r['m2'])
    m = re.search(r'(\d{2,4})(?:,\d+)?\s*m\s?[2²]', r['naslov'])
    return int(m.group(1)) if m else None

# Njihova stranica oglasa: slike, detalji i karakteristike po grupama. Adresa na njihovim stranicama je
# uvijek adresa agencije (Ive Andrića 11), pa se ne prenosi. Grad je sa stranice, naselje samo iz naslova.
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
    grad = re.search(r'Grad:</strong>(.*?)</div>', s)
    return dict(slike=slike, detalji=det, grupe=grupe, azurirano=az.group(1).strip() if az else '', grad=tekst(grad.group(1)) if grad else '')

def naselje(n):
    m = re.search(r'\bu naselju ([A-ZČĆŠŽĐ][a-zčćšžđ]+(?: [A-ZČĆŠŽĐ][a-zčćšžđ]+)?)', n)
    return m.group(1) if m else ''

def slika(z):
    ul, iz, w, q = z
    if not os.path.exists(ul): return 0
    if os.path.exists(iz): return 1
    im = ImageOps.exif_transpose(Image.open(ul)).convert('RGB')
    im = ImageOps.fit(im, (w, round(w * 2 / 3)), Image.LANCZOS) if 'tim' not in ul else ImageOps.contain(im, (w, w))
    im.save(iz, 'WEBP', quality=q, method=5); return 1

def main():
    R = json.load(open(f'{K}/katalog.json', encoding='utf8')); izlaz = []
    for d in ('slike', 'velike', 'tim', 'podaci/nekretnine'): os.makedirs(f'{JAVNO}/{d}', exist_ok=True)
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
            st = dict(slike=[[o['i']]] if o.get('i') else [], detalji=det, grupe=[['Karakteristike', r['oso']]] if r['oso'] else [], azurirano='', grad='')
        ozn = [t for t, da in (('Nova ponuda', 'nova ponuda' in r['status']), ('Top ponuda', o.get('t')), ('Sniženo', o.get('z')), ('Nova gradnja', 'Nova gradnja' in r['kat']), ('U izgradnji', 'U izgradnji' in r['kat'])) if da]
        # Emporium ID iz naslova je onaj koji kupac vidi svuda; u detaljima stranice zna biti bez oznake (2732) ili sa "ID:".
        if o['e']: st['detalji'] = [[a, o['e'] if a == 'Emporium ID' else b] for a, b in st['detalji']]
        d = dict(opis=[t for t in opis if t], **st, oznake=ozn)
        if naselje(o['n']): d['naselje'] = naselje(o['n'])
        json.dump(d, open(f"{JAVNO}/podaci/nekretnine/{r['id']}.json", 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    po_id = {o['id']: o for o in izlaz}
    json.dump(izlaz, open(f'{JAVNO}/podaci/katalog.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    st = {v: sorted((po_id[i] for i in l if i in po_id), key=lambda o: o['c']) for v, l in STEPENICE.items()}
    # Koliko ih ima iste vrste do te cijene, zaokruzene navise na 5.000: broj na dugmetu "Sve kuce do".
    for v, l in st.items():
        for o in l: do = -(-o['c'] // 5000) * 5000; o['u'] = sum(1 for x in izlaz if x['a'] == 'prodaja' and x['v'] == v and x['c'] and x['c'] <= do)
        # Stare slike (800 px) imaju veci vodeni zig: na telefonu se kadriraju nize, da ga dugme ne pokrije.
        for o in l:
            if Image.open(f"{K}/slike/{o['id']}.jpg").width < 1000: o['w'] = 1
    broj = {}
    for o in izlaz:
        for q in (f"{o['a']}-{o['v']}", f"{o['a']}-{o['g']}"): broj[q] = broj.get(q, 0) + 1
    # Budzet na pocetnoj krece od iznosa sa prvog ekrana, pa i prije kataloga pokaze tacne brojke
    # (isto racuna zaTajNovac u src/filter.js).
    c0 = -(-po_id[PRVA]['c'] // 5000) * 5000; do = [x for x in izlaz if x['a'] == 'prodaja' and x['c'] and x['c'] <= c0]
    troje = [max((x for x in do if x['v'] == v), key=lambda x: x['c']) for v in ('kuca', 'stan', 'zemljiste')]
    pocetak = dict(c=c0, uk=len(do), troje=troje)
    json.dump(dict(ukupno=len(izlaz), broj=broj, prva=PRVA, pocetak=pocetak, stepenice=st, najnovije=[o for o in izlaz if o['a'] == 'prodaja'][:8]), open(f'{OVDJE}/src/pocetni.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    P = [(f"{K}/slike/{o['id']}.jpg", f"{JAVNO}/slike/{o['id']}.webp", 640, 68) for o in izlaz]
    P += [(f"{K}/slike/{i}.jpg", f"{JAVNO}/velike/{i}.webp", 1200, 74) for i in {o['id'] for l in st.values() for o in l} | {AUTO}]
    P += [(f'{K}/tim/{t}.jpg', f'{JAVNO}/tim/{t}.webp', 640, 84) for t in ('gorana', 'bozica', 'ivanapetrovic')]
    with ProcessPoolExecutor(4) as ex: gotovo = list(ex.map(slika, P, chunksize=12))
    w, h, n = SPRAJT; S = Image.new('RGB', (w * n, h * -(-len(izlaz) // n)))
    for i, o in enumerate(izlaz): S.paste(ImageOps.fit(Image.open(f"{JAVNO}/slike/{o['id']}.webp").convert('RGB'), (w, h)), (i % n * w, i // n * h))
    S.save(f'{JAVNO}/plocice.webp', quality=66)
    print('bez stranice oglasa', len(nema), nema[:10])
    print('oglasa', len(izlaz), broj, 'slika', sum(gotovo), 'od', len(P), 'bez slike', [p[0][-9:] for p, g in zip(P, gotovo) if not g][:8])

if __name__ == '__main__': main()
