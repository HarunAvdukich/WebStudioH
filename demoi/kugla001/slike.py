"""Lokalne webp slike za početnu (ostale idu sa PIK CDN-a)."""
import sys,pathlib
from PIL import Image,ImageOps
S=pathlib.Path(sys.argv[1])/"slike"; V=pathlib.Path(__file__).resolve().parents[2]/"public/demo-kugla001/slike"
I="65095779 63315925 58236554 60371993 51324210 72726094 72724370 61281088 65390456 67151165 71050168 79796631 67132925 63971724 76094657 70989126 64792994 64056012 67132825 81195650 71591239 77297563 68368260 68414458 71178020 64526368 63358152 51295440 71591364 67089984 71903627 63534838 63759882 59819715 68959989 53185863".split()
GORE={"71591239":.3,"63358152":.14,"72724370":.1}
for i in I:
    im=Image.open(S/f"{i}.jpg").convert("RGB"); w,h=im.size; im=im.crop((int(w*.07),int(h*GORE.get(i,.07)),int(w*.93),int(h*.9)))
    ImageOps.fit(im,(480,480),Image.LANCZOS,centering=(.5,.45)).save(V/f"i-{i}.webp",quality=74)
print(len(I))
