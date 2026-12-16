"""Lokalne webp slike za istaknute artikle: python slike.py <olx folder> <van folder> id1 id2 ..."""
import json, sys, io, urllib.request, pathlib
from PIL import Image
olx, van = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
svi = {x['id']: x for x in json.load(open(olx / 'svi.json', encoding='utf8'))}
for id_ in map(int, sys.argv[3:]):
    f = olx / 'detalji' / f'{id_}.json'
    d = json.load(open(f, encoding='utf8')) if f.exists() else {}
    d = d.get('data', d)
    imgs = (d.get('images') or svi[id_].get('images') or [])[:int(__import__('os').environ.get('BROJ','3'))]
    for i, u in enumerate(imgs):
        out = van / f'{id_}-{i}.webp'
        if out.exists(): continue
        r = urllib.request.Request(u.replace('/sm/', '/lg/'), headers={'User-Agent': 'HunarTrazilica/1.0'})
        im = Image.open(io.BytesIO(urllib.request.urlopen(r, timeout=30).read())).convert('RGB')
        im.thumbnail((900, 900), Image.LANCZOS)
        im.save(out, 'WEBP', quality=80, method=6)
        print(out.name, im.size)
