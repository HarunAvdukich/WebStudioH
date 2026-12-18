# Sprema originalne logotipe brendova (SVG, Wikimedia Commons) u public/demo-nino1805/logo i pravi src/logotipi.js.
# python logotipi.py <folder sa skinutim .svg fajlovima>  (ime fajla je slug brenda)
import os, re, shutil, sys, json
src = sys.argv[1]
ovdje = os.path.dirname(os.path.abspath(__file__))
van = os.path.join(ovdje, '..', '..', 'public', 'demo-nino1805', 'logo')
os.makedirs(van, exist_ok=True)
# brend u katalogu -> logotip koji mu pripada
ALIAS = {
    'tommy-jeans': 'tommy-hilfiger', 'adidas-performance': 'adidas', 'adidas-originals': 'adidas', 'nike-performance': 'nike', 'nike-sb': 'nike',
    'ea7-emporio-armani': 'emporio-armani',
}
# logotipi koji se ne smiju prebojiti u jednu boju (imaju vlastitu ploču ili pozadinu)
RAVNO = ['the-north-face.svg', 'diesel.png']
cist = []
ext = {}
for f in sorted(os.listdir(src)):
    if f.endswith('.png'):
        shutil.copy(os.path.join(src, f), os.path.join(van, f)); cist.append(f[:-4]); ext[f[:-4]] = f; continue
    if not f.endswith('.svg'): continue
    s = f[:-4]
    t = open(os.path.join(src, f), encoding='utf-8', errors='replace').read()
    m = re.search(r'<svg\b[^>]*>', t)
    tag = m.group(0)
    if 'viewBox' not in tag:
        w = re.search(r'\bwidth="([\d.]+)', tag); h = re.search(r'\bheight="([\d.]+)', tag)
        if w and h:
            t = t.replace(tag, tag.replace('<svg', f'<svg viewBox="0 0 {w.group(1)} {h.group(1)}"', 1), 1)
        else:
            print('BEZ viewBox', s); continue
    # zaglavlje i komentari ne trebaju
    t = re.sub(r'<\?xml[^>]*\?>', '', t); t = re.sub(r'<!DOCTYPE[^>]*>', '', t); t = re.sub(r'<!--.*?-->', '', t, flags=re.S)
    open(os.path.join(van, s + '.svg'), 'w', encoding='utf-8').write(t.strip())
    cist.append(s); ext[s] = s + '.svg'
mapa = {s: ext[s] for s in cist}
for a, b in ALIAS.items():
    if b in mapa: mapa[a] = ext[b]
open(os.path.join(ovdje, 'src', 'logotipi.js'), 'w', encoding='utf-8').write(
    '// Slug brenda -> fajl u public/demo-nino1805/logo. Pravi ga ../logotipi.py iz originalnih logotipa (Wikimedia Commons).\nexport const LOGO = ' + json.dumps(mapa, indent=2) + '\nexport const RAVNO = ' + json.dumps(RAVNO) + '\n')
print(len(cist), 'logotipa,', len(mapa), 'brendova')
