"""Uzorci tapeta iz fotografija sa PIK-a: isječe čist dio ploče (bez ruke i natpisa) i ispravi perspektivu."""
import sys,pathlib
from PIL import Image,ImageOps
S=pathlib.Path(sys.argv[1])/"slike"; V=pathlib.Path(__file__).resolve().parents[2]/"public/demo-kugla001/slike"
def q(i,t,w,h):
    im=Image.open(S/f"{i}.jpg").convert("RGB"); f=max(im.size)/415; a,b,c,d=t
    return im.transform((w,h),Image.QUAD,[v*f for p in(a,d,c,b) for v in p],Image.BICUBIC)
def dupli(im):
    w,h=im.size; o=Image.new("RGB",(w,2*h)); o.paste(im,(0,h)); o.paste(ImageOps.mirror(im),(0,0)); return o
c=q(68296371,[(54,43),(321,43),(321,330),(54,330)],420,462); c=ImageOps.autocontrast(c.convert("L"),cutoff=1).convert("RGB").point(lambda v:int(142+v*.45)); m=420/320; c.paste(c.crop((int(95*m),int(68*m),int(157*m),int(144*m))),(0,int(68*m))); c.save(V/"t-cigla.webp",quality=80)
dupli(q(70730346,[(33,188),(344,188),(330,362),(42,362)],420,231)).save(V/"t-kamen.webp",quality=76)
dupli(q(77593378,[(74,205),(243,205),(242,376),(79,380)],300,300)).save(V/"t-drvo.webp",quality=78)
q(71619193,[(70,190),(205,190),(195,330),(75,330)],200,400).save(V/"t-zelena.webp",quality=78)
for n,i in(("soba-1",56174342),("soba-2",59334584),("soba-3",63351703)):
    im=Image.open(S/f"{i}.jpg").convert("RGB"); w,h=im.size; im.crop((int(w*.02),int(h*.02),int(w*.98),int(h*.98))).save(V/f"{n}.webp",quality=76)
L=["t-cigla","t-kamen","t-drvo","t-zelena"]; o=Image.new("RGB",(1700,500),"white")
for k,n in enumerate(L):
    t=Image.open(V/f"{n}.webp"); t.thumbnail((320,480)); o.paste(t,(k*335,0))
o.save(pathlib.Path(sys.argv[1])/"listovi/uzorci.jpg")
