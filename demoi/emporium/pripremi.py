# Podaci za skicu Emporium: python demoi/emporium/pripremi.py <folder klijenta>
# Čita katalog.json, slike/ i tim/ (prave ih liste.py, katalog.py i slike.py u folderu klijenta),
# piše public/demo-emporium/podaci/katalog.json, src/pocetni.json i webp slike.
import json, os, re, sys, statistics
from concurrent.futures import ProcessPoolExecutor
from PIL import Image, ImageOps
K = sys.argv[1]
OVDJE = os.path.dirname(os.path.abspath(__file__))
JAVNO = os.path.abspath(os.path.join(OVDJE, '../../public/demo-emporium'))
VELIKE = [38474, 46436, 38603]                      # tri izdvojene (prizor kroz prozor)
ZGRADA = [38474, 46756, 47936, 46489, 48089, 38603, 45882, 47276, 34729, 45645, 33078, 47007, 46436, 48202, 46089]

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

def slika(z):
    ul, iz, w, q = z
    if not os.path.exists(ul): return 0
    if os.path.exists(iz): return 1
    im = ImageOps.exif_transpose(Image.open(ul)).convert('RGB')
    im = ImageOps.fit(im, (w, round(w * 2 / 3)), Image.LANCZOS) if 'tim' not in ul else ImageOps.contain(im, (w, w))
    im.save(iz, 'WEBP', quality=q, method=5); return 1

def main():
    R = json.load(open(f'{K}/katalog.json', encoding='utf8')); izlaz = []
    for d in ('slike', 'velike', 'tim', 'podaci/oglasi'): os.makedirs(f'{JAVNO}/{d}', exist_ok=True)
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
        opis = [cist(t) for t in r['opis'] if not re.search(r'Pratite nas|Posjetite nas|Mjesto gdje bud|Za više informacija|Kontakt', t)]
        json.dump(dict(opis=[t for t in opis if t], oso=r['oso']), open(f"{JAVNO}/podaci/oglasi/{r['id']}.json", 'w', encoding='utf8'), ensure_ascii=False)
    po_id = {o['id']: o for o in izlaz}
    json.dump(izlaz, open(f'{JAVNO}/podaci/katalog.json', 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    zg = [po_id[i] for i in ZGRADA]; iz = []
    for i in VELIKE:
        r = next(x for x in R if x['id'] == i); iz.append({**po_id[i], 'opis': [cist(t) for t in r['opis'][:2]]})
    broj = {}
    for o in izlaz: broj[f"{o['a']}-{o['v']}"] = broj.get(f"{o['a']}-{o['v']}", 0) + 1; broj[o['g']] = broj.get(o['g'], 0) + 1
    def budzet(v, b):  # isto računa budzet() u src/podaci.js
        l = [o for o in izlaz if o['v'] == v and o['a'] == 'prodaja' and o['c'] and b * .85 <= o['c'] <= b]
        ms = sorted(o['m'] for o in l if o['m'])
        if not ms: return None
        m = ms[len(ms) // 2]
        return dict(n=len(l), m=m, x=min((o for o in l if o['m']), key=lambda o: abs(o['m'] - m)))
    json.dump(dict(ukupno=len(izlaz), budzet={v: budzet(v, 120000) for v in ('stan', 'kuca', 'zemljiste')}, broj=broj, zgrada=zg, izdvojene=iz, najnovije=[o for o in izlaz if o['a'] == 'prodaja'][:11]), open(f'{OVDJE}/src/pocetni.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
    P = [(f"{K}/slike/{o['id']}.jpg", f"{JAVNO}/slike/{o['id']}.webp", 640, 68) for o in izlaz]
    P += [(f"{K}/slike/{i}.jpg", f"{JAVNO}/velike/{i}.webp", 1200, 74) for i in set(ZGRADA + VELIKE)]
    P += [(f'{K}/tim/{t}.jpg', f'{JAVNO}/tim/{t}.webp', 640, 84) for t in ('gorana', 'bozica', 'ivanapetrovic')]
    with ProcessPoolExecutor(4) as ex: gotovo = list(ex.map(slika, P, chunksize=12))
    print('oglasa', len(izlaz), broj, 'slika', sum(gotovo), 'od', len(P), 'bez slike', [p[0][-9:] for p, g in zip(P, gotovo) if not g][:8])

if __name__ == '__main__': main()
