"""Logo sa PIK naslovnice i lokalne webp slike za izlog.
python demoi/autodom/slike.py <olx folder> <van folder>
Bira po tri artikla sa cijenom iz svake vrste (najnovije), pa ih smanjuje na 640 px."""
import io, json, pathlib, sys, urllib.request
from PIL import Image

olx, van = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
van.mkdir(parents=True, exist_ok=True)


def skini(u):
    r = urllib.request.Request(u, headers={'User-Agent': 'HunarTrazilica/1.0'})
    return Image.open(io.BytesIO(urllib.request.urlopen(r, timeout=30).read()))


# Logo: tamna slova sa žute naslovnice postaju providna slika (tamna i žuta verzija)
u = json.load(open(olx / 'user.json', encoding='utf8'))['data']
naslovna = skini(u['shop']['cover_image']).convert('RGB')
L = naslovna.convert('L')
zuto = L.getpixel((4, 4))
tamno = L.getextrema()[0]
alfa = L.point(lambda p: max(0, min(255, round((zuto - p) * 255 / (zuto - tamno - 8)))))
okvir = alfa.point(lambda p: 255 if p > 40 else 0).getbbox()
for ime, boja in (('logo', (47, 47, 44)), ('logo-zuti', (254, 205, 7))):
    s = Image.new('RGBA', naslovna.size, boja + (0,))
    s.putalpha(alfa)
    s.crop(okvir).save(van / f'{ime}.webp', 'WEBP', quality=92, method=6)
    print(ime, s.crop(okvir).size)

# Izlog
k = json.load(open(van.parent / 'podaci' / 'katalog.json', encoding='utf8'))
svi = {x['id']: x for x in json.load(open(olx / 'svi.json', encoding='utf8'))}
po = {}
for a in k['artikli']:
    if a['c'] and len(po.setdefault(a['vr'], [])) < 2:
        po[a['vr']].append(a['id'])
for ids in po.values():
    for id_ in ids:
        out = van / f'{id_}-0.webp'
        if out.exists():
            continue
        f = olx / 'detalji' / f'{id_}.json'
        d = json.load(open(f, encoding='utf8')) if f.exists() else {}
        d = d.get('data', d)
        imgs = [u for u in (d.get('images') or [svi[id_].get('image')]) if u]
        if not imgs:
            continue
        try:
            im = skini(imgs[0].replace('/sm/', '/lg/')).convert('RGB')
        except Exception as e:
            print('nema', id_, e)
            continue
        im.thumbnail((640, 640), Image.LANCZOS)
        im.save(out, 'WEBP', quality=80, method=6)
print('slika', len(list(van.glob('*.webp'))))
