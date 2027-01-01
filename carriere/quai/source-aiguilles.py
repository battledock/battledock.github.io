# Touffes d'aiguilles de pin parasol : 4 dessins, couleur claire au bout, sombre au coeur + transparence ; ecorce en plaques
import numpy as np,cv2
from PIL import Image,ImageDraw
OUT='/home/claude/battledock.github.io/carriere/quai/';rg=np.random.default_rng(4);S=256;K=4
pl=Image.new('RGBA',(S*2,S*2),(38,46,22,0))
for v in range(4):
    im=Image.new('RGBA',(S*K,S*K),(30,38,18,0));d=ImageDraw.Draw(im);c=S*K/2
    br=[]
    for _ in range(13+v*2):
        a=rg.uniform(0,6.283);r=np.sqrt(rg.uniform(.02,.50))*c*(1 if v<3 else .8);br.append((c+np.cos(a)*r,c+np.sin(a)*r*.86,a,r))
    br.sort(key=lambda b:-b[3])
    for bx,by,a,r in br:d.line([(c,c),(bx,by)],fill=(58,42,26,255),width=int(2.2*K))
    for prof in(0,1,2):
        for bx,by,a,r in br:
            n=46;L=rg.uniform(.26,.36)*c
            for i in range(n):
                t=rg.normal(a,1.15 if prof<2 else .9);l=L*rg.uniform(.55,1.);x1,y1=bx+np.cos(t)*l,by+np.sin(t)*l
                if np.hypot(x1-c,y1-c)>c*.985:continue
                q=[.30,.62,1.12][prof]+rg.uniform(-.16,.30);base=np.array([104,122,50]) if rg.random()<.8 else np.array([132,122,52])
                x0,y0=bx+rg.normal(0,5*K),by+rg.normal(0,5*K);mx,my=(x0+x1)/2+rg.normal(0,3*K),(y0+y1)/2+rg.normal(0,3*K)
                col=tuple(int(z) for z in np.clip(base*q,0,255))
                d.line([(x0,y0),(mx,my)],fill=tuple(int(z*.72) for z in col)+(255,),width=int(1.5*K));d.line([(mx,my),(x1,y1)],fill=col+(255,),width=int(1.25*K))
    im=im.resize((S,S),Image.LANCZOS);pl.paste(im,((v%2)*S,(v//2)*S))
A=np.array(pl).astype(np.float32);al=A[...,3:]/255
# la couleur deborde sous la transparence : pas de lisere au loin
flou=cv2.GaussianBlur(A[...,:3]*al,(0,0),9)/np.maximum(cv2.GaussianBlur(al[...,0],(0,0),9),.02)[...,None];A[...,:3]=A[...,:3]*al+flou*(1-al)
Image.fromarray(np.clip(A,0,255).astype(np.uint8)).save(OUT+'aiguilles.webp',quality=86,alpha_quality=90,method=6,exact=True)
Image.alpha_composite(Image.new('RGBA',(S*2,S*2),(150,170,200,255)),Image.fromarray(np.clip(A,0,255).astype(np.uint8))).save('fo/aig.png')
# ecorce : grandes ecailles roses-grises separees de sillons sombres
W=256;H=512;X,Y=np.meshgrid(np.arange(W)/W,np.arange(H)/H);P=rg.uniform(0,1,(70,2));D=[]
for px,py in P:
    dx=np.abs(X-px);dx=np.minimum(dx,1-dx);dy=np.abs(Y-py);dy=np.minimum(dy,1-dy);D.append(np.hypot(dx*1.0,dy*.62))
D=np.stack(D);i=D.argmin(0);D.sort(0);e=np.clip((D[1]-D[0])/.035,0,1);n=cv2.GaussianBlur(rg.random((H,W)).astype(np.float32),(0,0),1.6);n=(n-n.min())/(n.max()-n.min());t=rg.uniform(.7,1.2,70)[i]
g=(.42+.58*e**.7)*(.72+.4*n)*t;c=np.dstack([g*150+12,g*112+9,g*88+8]);Image.fromarray(np.clip(c,0,255).astype(np.uint8)).save(OUT+'ecorce.webp',quality=80,method=6)
