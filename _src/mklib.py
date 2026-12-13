import sys,os,json
import numpy as np
from PIL import Image
D=sys.argv[1]; A=os.path.expanduser("~/Downloads/Maa Ke Liye Assets/")
src={}
for d in ["V2-CUTE-SPRITES/GENERATED-SPRITES","DADI-PROMPTS/GENERATED-DADI"]:
    for f in os.listdir(A+d):
        if f.endswith(".png"): src[f[:-4]]=A+d+"/"+f
have=set(f[:-5] for f in os.listdir(D+"/sprites"))
lib=[]
def cat(k):
    if k[0]=="D": return "dadi"
    n=int(k[1:])
    return "maa" if n<=66 else "papa" if n<=77 else "didi" if n<=100 else "jodi" if n<=108 else "parivar" if n<=130 else "nani" if n<=142 else "cheezein"
for k in sorted(src):
    if k.startswith("CS") or k in("D01","D02"): continue
    try:
        if k not in have:
            im=Image.open(src[k]).convert("RGBA"); bb=im.getchannel("A").point(lambda a:255 if a>8 else 0).getbbox()
            if bb: im=im.crop(bb)
            im.thumbnail((620,620),Image.LANCZOS); im.save(f"{D}/sprites/{k}.webp","WEBP",quality=78,method=4)
        w,h=Image.open(f"{D}/sprites/{k}.webp").size
        lib.append([k,cat(k),round(w/h,2)])
    except Exception as e: print("skip",k,e)
json.dump(lib,open(D+"/lib.json","w"))
R=A+"DADI-PROMPTS/REFERENCES/"
for i,f in enumerate(["dadi-01-holi-with-maa.jpg","dadi-02-holi-maa-papa.jpg","dadi-04-with-maa-diya.jpg","dadi-05-holi-with-papa-full-body.jpg"]):
    im=Image.open(R+f).convert("RGB")
    if im.height>im.width*1.8:
        a=np.array(im.convert("L")); rows=np.where(a.mean(1)>25)[0]; rows=rows[rows<im.height*0.9]; im=im.crop((0,rows[0],im.width,rows[-1]))
    im.thumbnail((1100,1100)); im.save(f"{D}/img/dadi-{i+1}.jpg",quality=82)
from collections import Counter; print(len(lib),Counter(c for _,c,_ in lib))
