# Mur du port : soubassement en pierre, enduit use, briques a nu. R salete, V ombre, B brique/pierre a nu + relief
import numpy as np,cv2,re
src=open('bateau.py').read();i=src.index('def bruit');j=src.index('# ---------- coque')
OUT='/home/claude/battledock.github.io/carriere/quai/'
from PIL import Image,ImageDraw,ImageFont
rg=np.random.default_rng(21);F='fo/oswald.ttf';exec(src[i:j])
W,H=2048,512;LX,LY=18.,4.6;px=W/LX;py=H/LY
x=(np.arange(W)+.5)/px;y=LY-(np.arange(H)+.5)/py;X,Y=np.meshgrid(x.astype(np.float32),y.astype(np.float32))
def bw(p,o=5,ax=1.,ay=1.):return bruit(H,W,p,o,ax,ay)
g1=bw(240,6);g2=bw(40,5);g3=bw(8,3);co=bw(16,3,1.,.05)
def appareil(lo,ha,y0,jo,alea):
    r=np.floor((Y-y0)/ha);u=(X+r*lo*.5+((r*7.3)%1)*alea)/lo;c=np.floor(u);fx=np.abs(u-c-.5)*lo;fy=np.abs((Y-y0)/ha-r-.5)*ha
    d=np.minimum(lo/2-fx,ha/2-fy);t=(np.sin(c*127.1+r*311.7)*43758.5)%1;return st(jo*.4,jo*1.6,d+(g3-.5)*jo*1.4),t
p1,t1=appareil(.92,.42,0,.022,.3);b1,t2=appareil(.235,.072,1.26,.0065,0)
base=Y<1.26;nu=st(.60,.625,g1*.62+g2*.38+.10*np.exp(-((Y-1.5)/.5)**2)+.06*(Y>4.1));nu=np.where(base,1,nu)
h=np.where(base,p1*.03+(t1-.5)*.016+(g2-.5)*.02,nu*(b1*.008+(t2-.5)*.004-.020)+(1-nu)*((g2-.5)*.010+(g3-.5)*.003))
fis=np.abs(bw(150,4)-.5);fi=st(.008,.0,fis)*(1-nu);h=h-fi*.006
h=np.where(np.abs(Y-1.29)<.035,.028,h).astype(np.float32);h=np.where(Y>4.36,.035+(g2-.5)*.01,h).astype(np.float32)
src_=np.zeros((H,W),np.float32);l=int((LY-4.34)*py);src_[l:l+3]=(bw(22,3,1,.02)[l:l+3]>.5)*.9;tr=coule(src_,(.968+.028*co).astype(np.float32))
ven=np.clip(tr*.9+st(.9,.0,Y)*.45*(.5+g2)+fi*.8+(g2>.66)*.08,0,1)
om=np.clip(.5+(g1-.5)*.55+(g2-.5)*.45+(g3-.5)*.18+np.where(base,(t1-.5)*.34-(1-p1)*.34,nu*((t2-.5)*.45-(1-b1)*.1)),0,1)
ty=np.where(base,.5,nu);n=normale(cv2.GaussianBlur(h,(3,3),0),px,1.)
sauve('mur.webp',np.dstack([ven,om,ty]),84);sauve('mur_r.webp',n,90)
a=cv2.imread(OUT+'mur.webp');b=cv2.imread(OUT+'mur_r.webp');cv2.imwrite('fo/mur.png',np.vstack([a,b]))
