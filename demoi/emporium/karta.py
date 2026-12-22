# Karta oko kancelarije u bojama sajta: python -I -X utf8 demoi/emporium/karta.py <klijent>/karta/osm.json
# Ulice, zgrade i rijeka su iz OpenStreetMapa (ODbL, navodi se uz kartu). Izlaz: public/demo-emporium/karta.svg
# i src/karta.json (natpisi ulica, u rem od sredine, da budu u slovima sajta i ostri na svakom ekranu).
import json, math, os, sys
LA, LO = 44.875174, 18.8104743          # njihov Google profil; ista tacka je na njihovoj stranici Kontakt
M = 1 / 11.5                            # rem po metru
SIR, VIS = 72, 46                       # velicina karte u rem
OVDJE = os.path.dirname(os.path.abspath(__file__)); JAVNO = os.path.join(OVDJE, '../../public/demo-emporium')
E = json.load(open(sys.argv[1], encoding='utf8'))['elements']
J = 10                                  # jedinica SVG-a po rem
def xy(p): return ((p['lon'] - LO) * 111320 * math.cos(math.radians(LA)) * M, -(p['lat'] - LA) * 111132 * M)
def unutra(g, r=2): return any(abs(x) < SIR / 2 + r and abs(y) < VIS / 2 + r for x, y in g)
def put(g, z=False):
    t = [(round((x + SIR / 2) * J), round((y + VIS / 2) * J)) for x, y in g]; o = [t[0]]
    for q in t[1:]:
        if q != o[-1]: o.append(q)
    if z and o[0] == o[-1]: o = o[:-1]
    if len(o) < (3 if z else 2): return ''
    return f'M{o[0][0]} {o[0][1]}l' + ' '.join(f'{b[0]-a[0]} {b[1]-a[1]}' for a, b in zip(o, o[1:])).replace(' -', '-') + ('z' if z else '')
S = {k: [] for k in ('zeleno', 'voda', 'rijeka', 'zgrade', 'staze', 'male', 'ulice', 'glavne')}; IME = {}
for e in E:
    t = e.get('tags', {}); G = [e['geometry']] if 'geometry' in e else [m['geometry'] for m in e.get('members', []) if m.get('role') == 'outer' and 'geometry' in m]
    for g in G:
        g = [xy(p) for p in g]
        if len(g) < 2 or not unutra(g): continue
        h = t.get('highway')
        if h:
            k = 'glavne' if h.startswith(('primary', 'secondary')) else 'ulice' if h in ('residential', 'unclassified', 'living_street', 'pedestrian') else 'male' if h == 'service' else 'staze'
            if k != 'staze': S[k].append(put(g))
            if 'name' in t: IME.setdefault(t['name'], []).append(g)
        elif 'building' in t: S['zgrade'].append(put(g, True))
        elif t.get('natural') == 'water': S['voda'].append(put(g, True))
        elif 'waterway' in t: S['rijeka'].append(put(g))
        elif t.get('leisure') in ('park', 'garden', 'pitch', 'stadium') or t.get('landuse') in ('grass', 'forest', 'recreation_ground'): S['zeleno'].append(put(g, True))
P = lambda k: ''.join(S[k])
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIR*J} {VIS*J}"><path fill="#241336" d="M0 0h{SIR*J}v{VIS*J}H0z"/><path fill="#2f2a41" d="{P('zeleno')}"/><path fill="#4b3f86" d="{P('voda')}"/><path fill="#362050" d="{P('zgrade')}"/><g fill="none" stroke-linecap="round" stroke-linejoin="round"><path stroke="#4b3f86" stroke-width="9" d="{P('rijeka')}"/><path stroke="#4a3364" stroke-width="3" d="{P('male')}"/><path stroke="#6a4d8a" stroke-width="7" d="{P('ulice')}"/><path stroke="#8f6db3" stroke-width="12" d="{P('glavne')}"/></g></svg>'''
open(f'{JAVNO}/karta.svg', 'w', encoding='utf8').write(svg)
# Natpis stoji na najduzem ravnom dijelu ulice, blizu sredine karte.
TRAZI = ['Ive Andrića', 'Bulevar mira', 'Klosterska', 'Jevrejska', 'Mehmedagića', 'Branislava Nušića', 'Meše Selimovića', 'Prnjavor', 'Bosne Srebrene']
# Ova ulica pocinje kod same igle, pa joj natpis ide dalje niz ulicu.
RUCNO = {'Ive Andrića': [5.6, -6.3, -38]}
N = []
for ime in TRAZI:
    if ime in RUCNO: N.append([ime, *RUCNO[ime]]); continue
    naj = None
    for g in IME.get(ime, []):
        for i in range(len(g)):
            for j in range(i + 1, len(g)):
                (a, b), (c, d) = g[i], g[j]; L = math.hypot(c - a, d - b)
                if L < 3: continue
                if max(abs((c - a) * (b - y) - (a - x) * (d - b)) / L for x, y in g[i:j + 1]) > .35: continue
                x, y = (a + c) / 2, (b + d) / 2
                if abs(x) > 20 or abs(y) > 15: continue
                o = min(L, len(ime) * .62) * 3 - math.hypot(x, y) * .5
                if naj is None or o > naj[0]: naj = (o, x, y, math.degrees(math.atan2(d - b, c - a)), L)
    if naj:
        u = naj[3]; u = u - 180 if u > 90 else u + 180 if u < -90 else u
        N.append([ime, round(naj[1], 1), round(naj[2], 1), round(u)]); print(ime, N[-1][1:], round(naj[4], 1))
    else: print('bez mjesta:', ime)
json.dump(N, open(f'{OVDJE}/src/karta.json', 'w', encoding='utf8'), ensure_ascii=False)
print({k: len(v) for k, v in S.items()}, len(svg) // 1024, 'KB')
