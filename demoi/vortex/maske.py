"""Maske tapaciranih dijelova za prebojavanje kreveta u izabrani štof.
python maske.py [pregled.jpg]  -> public/demo-vortex/slike/<model>-maska.webp i src/maske.json
Tačke su u pikselima gotove slike <model>.webp.
"""
import sys, json, pathlib
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

OVDJE = pathlib.Path(__file__).resolve().parent
SL = OVDJE.parents[1] / "public" / "demo-vortex" / "slike"

POLIGONI = {
    "diamond": [
        [(217, 208), (792, 207), (788, 401), (219, 401)],
        [(27, 548), (974, 547), (974, 656), (28, 656)],
        [(35, 661), (969, 661), (964, 831), (38, 831)],
    ],
    "rino": [
        [(296, 205), (964, 205), (964, 431), (922, 426), (348, 426), (296, 433)],
        [(90, 549), (1132, 549), (1132, 675), (90, 675)],
        [(87, 684), (1132, 684), (1131, 846), (88, 846)],
    ],
    "square": [
        [(281, 93), (870, 93), (870, 418), (849, 398), (303, 398), (281, 418)],
        [(192, 537), (965, 537), (965, 555), (192, 555)],
        [(190, 565), (966, 565), (965, 683), (192, 683)],
        [(187, 692), (970, 692), (970, 849), (188, 849)],
    ],
    "kosmos": [
        [(346, 413), (778, 413), (778, 551), (700, 549), (600, 548), (420, 548), (346, 551)],
        [(213, 641), (905, 640), (904, 737), (213, 740)],
        [(207, 749), (911, 749), (911, 872), (207, 872)],
    ],
    "aria": [
        [(224, 307), (709, 307), (708, 524), (690, 511), (250, 511), (225, 526)],
        [(70, 848), (96, 829), (100, 846), (937, 845), (942, 828), (964, 848), (961, 997), (947, 1011), (91, 1012), (73, 995)],
    ],
    "luna": [
        [(222, 541), (242, 524), (282, 504), (330, 490), (376, 486), (422, 491), (472, 507), (522, 536), (572, 551), (642, 561), (663, 568), (664, 689), (641, 663), (248, 663), (222, 699)],
        [(110, 967), (126, 955), (132, 965), (826, 963), (832, 955), (842, 968), (839, 1099), (113, 1103)],
    ],
}

podaci = {}
pregled = []
for ime, poligoni in POLIGONI.items():
    foto = Image.open(SL / f"{ime}.webp").convert("RGB")
    w, h = foto.size
    k = 2
    m = Image.new("L", (w * k, h * k), 0)
    d = ImageDraw.Draw(m)
    for p in poligoni:
        d.polygon([(x * k, y * k) for x, y in p], fill=255)
    m = m.resize((w, h), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))
    m.save(SL / f"{ime}-maska.webp", "WEBP", quality=90, method=6)
    a = np.asarray(foto).astype(np.float32) / 255
    mm = np.asarray(m).astype(np.float32) / 255
    L = a @ np.array([0.299, 0.587, 0.114], np.float32)
    lm = float(np.median(L[mm > 0.9]))
    ys = [y for p in poligoni for _, y in p]
    podaci[ime] = {"w": w, "h": h, "l": round(lm, 3), "y0": max(0, min(ys) - 24), "y1": min(h, max(ys) + 72)}
    # isti račun kao u shaderu (src/dijelovi/Platno.jsx)
    cilj = np.array([0x1c, 0x46, 0x60], np.float32) / 255
    omjer = L / lm
    boja = cilj[None, None, :] * (1 + (omjer - 1) * 0.85)[..., None] + ((L - lm) * 0.16)[..., None]
    out = np.clip(a * (1 - mm[..., None]) + boja * mm[..., None], 0, 1)
    pregled.append(Image.fromarray((out * 255).astype(np.uint8)))

(OVDJE / "src").mkdir(exist_ok=True)
(OVDJE / "src" / "maske.json").write_text(json.dumps(podaci), encoding="utf-8")
print(podaci)
if len(sys.argv) > 1:
    list_ = Image.new("RGB", (1500, 1040), "#0c0")
    for i, im in enumerate(pregled):
        im.thumbnail((490, 515))
        list_.paste(im, ((i % 3) * 500 + 5, (i // 3) * 520 + 3))
    list_.save(sys.argv[1], quality=88)
