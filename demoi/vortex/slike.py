"""Priprema slika za demo Vortexa: python slike.py [folder s materijalom]
Materijal je u Documents/Hunar/klijenti/vortex (katalog/orig/kNN.jpg, facebook/fNN.jpg, logo.jpg).
"""
import sys, pathlib
from PIL import Image, ImageFilter
import numpy as np

M = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else r"C:\Users\h4r4p\Documents\Hunar\klijenti\vortex")
OUT = pathlib.Path(__file__).resolve().parents[2] / "public" / "demo-vortex" / "slike"
OUT.mkdir(parents=True, exist_ok=True)

def izvor(ime):
    p = M / ("katalog/orig" if ime.startswith("k") else "facebook") / f"{ime}.jpg"
    return Image.open(p).convert("RGB")

def spremi(ime, im, maks=1200, q=82):
    if ime == "majestic-presjek":  # ostatak naslova iz kataloga u uglu
        im.paste(im.getpixel((60, 4)), (0, 0, 44, 22))
    if max(im.size) < 400:  # mali isječci iz kataloga: uvećaj i blago izoštri
        im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.6, 60, 2))
    if max(im.size) > maks:
        im.thumbnail((maks, maks), Image.LANCZOS)
    im.save(OUT / f"{ime}.webp", "WEBP", quality=q, method=6)

# ime: (izvor, okvir ili None)
IZREZI = {
    # kreveti
    "diamond": ("f18", None),
    "diamond-kutija": ("k08", (322, 818, 718, 1236)),
    "diamond-uzglavlje": ("k08", (766, 818, 1022, 954)),
    "diamond-noge": ("k08", (766, 1028, 1022, 1190)),
    "diamond-soba": ("k08", (372, 132, 1055, 752)),
    "bravo": ("f30", (0, 330, 1536, 1940)),
    "bravo-soba": ("k02", (0, 480, 712, 1440)),
    "laura": ("f34", (0, 0, 1086, 1448)),
    "laura-roza": ("f41", None),
    "laura-plava": ("f42", None),
    "laura-radionica": ("f40", (0, 130, 1086, 1380)),
    "rino": ("f17", None),
    "rino-soba": ("k04", (345, 470, 1000, 1180)),
    "square": ("f37", (0, 354, 1149, 1369)),
    "square-soba": ("k01", (0, 205, 1024, 628)),
    "cloud": ("f28", (60, 280, 1536, 1840)),
    "cloud-otvoren": ("f29", (0, 120, 1536, 1900)),
    "cloud-soba": ("f33", (0, 500, 1536, 1900)),
    "king": ("f27", (0, 300, 1284, 1520)),
    "king-soba": ("k07", (350, 400, 1086, 810)),
    "butterfly": ("f21", (168, 0, 958, 790)),
    "butterfly-pola": ("f21", (0, 958, 628, 1586)),
    "butterfly-otvoren": ("f21", (652, 958, 1280, 1586)),
    "butterfly-presjek": ("k09", (694, 806, 1016, 1072)),
    "luna": ("f03", None),
    "kosmos": ("f04", None),
    "aria": ("f05", None),
    "aria-2": ("f20", (0, 215, 982, 1790)),
    "castle": ("f38", (0, 390, 1086, 1380)),
    "hellena": ("f39", None),
    # madraci
    "comfort": ("k10", (362, 246, 1108, 868)),
    "comfort-presjek": ("k10", (136, 936, 970, 1108)),
    "majestic": ("k11", (362, 246, 1112, 868)),
    "majestic-presjek": ("k11", (292, 946, 1062, 1128)),
    "royal": ("k12", (372, 246, 1108, 868)),
    "royal-presjek": ("k12", (146, 930, 990, 1112)),
    "basic": ("k13", (394, 262, 1108, 770)),
    "basic-presjek": ("k13", (108, 864, 1010, 1010)),
    "prestige": ("k14", (364, 236, 1108, 856)),
    "prestige-presjek": ("k14", (128, 946, 986, 1122)),
    "nadmadrac": ("f44", (20, 478, 1130, 884)),
    # fotelje, lazy bag, tabure
    "relax": ("k15", (470, 250, 1000, 860)),
    "relax-1": ("k15", (36, 968, 250, 1142)),
    "relax-2": ("k15", (330, 968, 632, 1142)),
    "relax-3": ("k15", (688, 968, 992, 1142)),
    "cosy": ("k16", (470, 250, 1000, 860)),
    "cosy-1": ("k16", (36, 968, 264, 1156)),
    "cosy-2": ("k16", (322, 968, 622, 1156)),
    "cosy-3": ("k16", (690, 968, 992, 1156)),
    "lazy-soba": ("f54", None),
    "lazy-par": ("f51", None),
    "lazy-bez": ("k17", (22, 806, 286, 1030)),
    "lazy-siva": ("k17", (296, 806, 560, 1030)),
    "lazy-crvena": ("k17", (570, 806, 834, 1030)),
    "lazy-crna": ("k17", (844, 806, 1108, 1030)),
    "puf-crvena": ("k18", (34, 830, 242, 1004)),
    "puf-crna": ("k18", (292, 830, 496, 1004)),
    "puf-bez": ("k18", (540, 830, 746, 1004)),
    "puf-braon": ("k18", (784, 830, 990, 1004)),
    "puf-soba": ("k18", (396, 300, 1000, 740)),
    "tabure": ("f45", (40, 596, 856, 1074)),
    # radionica
    "zgrada": ("f14", (0, 0, 1282, 1200)),
    "krojenje": ("f15", (0, 120, 1282, 1685)),
    "majstor": ("f16", None),
    "tim": ("f36", None),
    "radionica-krevet": ("f22", (0, 430, 947, 1620)),
    "salon": ("f06", None),
    "studio-1": ("f23", None),
    "studio-2": ("f24", None),
    "studio-3": ("f25", None),
}

for ime, (src, box) in IZREZI.items():
    im = izvor(src)
    if box:
        im = im.crop(box)
    spremi(ime, im)

# logo: bijela pozadina u providnu
def providno(im):
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255.0
    alfa = np.clip((1.0 - a).max(axis=2), 0, 1)
    alfa[alfa < 0.035] = 0
    boja = np.where(alfa[..., None] > 0, (a - (1 - alfa[..., None])) / np.maximum(alfa[..., None], 1e-4), 0)
    rgba = np.dstack([np.clip(boja, 0, 1), alfa])
    return Image.fromarray((rgba * 255).astype(np.uint8), "RGBA")

logo = Image.open(M / "logo.jpg").convert("RGB")
s = logo.width / 1536
def kut(*b):
    return logo.crop(tuple(int(v * s) for v in b))
providno(kut(278, 368, 1258, 612)).save(OUT / "logo.webp", "WEBP", quality=94)
providno(kut(362, 368, 1162, 548)).save(OUT / "logo-natpis.webp", "WEBP", quality=94)
# vrtlog (slovo O) u kvadratu, centar na sredini rupe, da se okreće bez ljuljanja
providno(kut(486, 368, 670, 552)).save(OUT / "vrtlog.webp", "WEBP", quality=95)
print(len(IZREZI), "slika ->", OUT)
