# Textures du porte-conteneurs : masques (R rouille, V ombre/usure, B peinture blanche) et reliefs.
import numpy as np,cv2
from PIL import Image,ImageDraw,ImageFont
OUT='/home/claude/battledock.github.io/carriere/quai/';rg=np.random.default_rng(8)
import glob
FO=[f for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in f and 'Oblique' not in f and 'Italic' not in f]
FO_=sorted(FO,key=lambda f:('Condensed' not in f and 'Narrow' not in f and 'Oswald' not in f,f));F='fo/oswald.ttf'
def bruit(h,w,p,oct=5,ax=1.,ay=1.):
    r=np.zeros((h,w),np.float32);a=1;s=0
    for o in range(oct):
        gh=max(2,int(h/p*2**o*ay)+2);gw=max(2,int(w/p*2**o*ax)+2)
        r+=a*cv2.resize(rg.random((gh,gw)).astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC);s+=a;a*=.5
    return r/s
def st(a,b,x):
    t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
def coule(src,k):
    # la rouille descend : trainee qui s'efface
    o=np.zeros_like(src);l=np.zeros(src.shape[1],np.float32)
    for i in range(src.shape[0]):
        l=np.maximum(src[i],l*k[i] if np.ndim(k)>1 else l*k);o[i]=l
    return o
def normale(h,px,amp):
    gx=cv2.Sobel(h,cv2.CV_32F,1,0,ksize=3)/8*px*amp;gy=cv2.Sobel(h,cv2.CV_32F,0,1,ksize=3)/8*px*amp
    n=np.dstack([-gx,gy,np.ones_like(h)]);n/=np.linalg.norm(n,axis=2,keepdims=True);return n*.5+.5
def sauve(n,a,q):
    a=np.clip(a*255+rg.random(a.shape)-.5,0,255).round().astype(np.uint8);Image.fromarray(a).save(OUT+n,quality=q,method=6)
def txt(im,s,x,y,hp,esp=0,larg=None):
    f=ImageFont.truetype(F,int(hp*1.23));
    try:f.set_variation_by_axes([700])
    except Exception:pass
    d=ImageDraw.Draw(im)
    for c in s:
        b=d.textbbox((0,0),c,font=f);d.text((x,y-hp),c,font=f,fill=255,anchor=None) if 0 else d.text((x,y),c,font=f,fill=255,anchor='ls');x+=d.textlength(c,font=f)+esp
    return x
# ---------- coque : x de -12 a 74 m, y de -2.5 a 9 m
W,H=4096,512;X0,X1,Y0,Y1=-12,74,-2.5,9.;px=W/(X1-X0);py=H/(Y1-Y0)
x=X0+(np.arange(W)+.5)/px;y=Y1-(np.arange(H)+.5)/py;X,Y=np.meshgrid(x,y);X=X.astype(np.float32);Y=Y.astype(np.float32)
h=np.zeros((H,W),np.float32)
# toles creusees entre les membrures : la marque d'un vrai navire
cr=np.abs(np.sin(np.pi*X/.72))**.8*np.abs(np.sin(np.pi*(Y+.3)/2.1))**.6
h-=cr*.011*(.35+1.5*bruit(H,W,260,3)**2)
h+=(bruit(H,W,300,4)-.5)*.03
sm=np.zeros((H,W),np.float32)
for k in range(-2,6):
    yy=-.3+2.1*k;sm=np.maximum(sm,np.exp(-((Y-yy)/.022)**2));r=(Y>yy)&(Y<=yy+2.1);xx=(X+ (k%3)*2.6)%7.9
    sm=np.maximum(sm,np.exp(-((xx-3.)/.022)**2)*r)
h+=sm*.006
for _ in range(26):
    cx,cy,s=rg.uniform(-4,70),rg.uniform(-.2,2.6),rg.uniform(.3,1.1);h-=np.exp(-(((X-cx)/s/1.6)**2+((Y-cy)/s)**2))*rg.uniform(.01,.035)
n=normale(h,px,4.)
g1=bruit(H,W,90,6);g2=bruit(H,W,18,4);col=bruit(H,W,14,3,1.,.04)
src=np.zeros((H,W),np.float32)
for xx in np.arange(1,60,4.1):  # dalots au bord du pont
    i=int((xx-X0)*px);j=int((Y1-5.0)*py);src[j:j+8,i-3:i+4]=rg.uniform(.55,1.)
for _ in range(330):
    xx,yy=rg.uniform(X0,X1),rg.choice([-.3+2.1*k for k in range(0,4)]) if rg.random()<.6 else rg.uniform(-1,7.5)
    i=int((xx-X0)*px);j=int((Y1-yy)*py);w=rg.integers(1,5);src[max(0,j-1):j+2,max(0,i-w):i+w]=np.maximum(src[max(0,j-1):j+2,max(0,i-w):i+w],rg.uniform(.15,.7))
for xx,yy in((-5.6,5.9),):
    i=int((xx-X0)*px);j=int((Y1-yy)*py);src[j:j+6,i-26:i+26]=.95
tr=coule(src,(.962+.032*col).astype(np.float32));tr=cv2.GaussianBlur(tr,(3,1),0)
ec=st(.68,.80,g1*.62+g2*.38+.06*st(2.2,-.6,Y))      # ecailles
fr=st(.62,.78,bruit(H,W,60,5,.10,2.2)+.10*np.exp(-((Y-.7)/1.)**2))*np.exp(-((Y-.6)/1.25)**2)  # frottements du quai
li=np.exp(-((Y+1.05)/.22)**2)
rouille=np.clip(tr*.9*(.5+.9*g2)+ec*.7+fr*.45+sm*.22*(g1>.5)+li*.25*g2*2,0,1)
ombre=np.clip(.5+(g1-.5)*.7+(g2-.5)*.25+(col-.5)*.35-cr*.05-sm*.10+fr*.22,0,1)
m=Image.new('L',(W,H),0)
def P(xx,yy):return (xx-X0)*px,(Y1-yy)*py
a,b=P(13.5,1.35);txt(m,'BATTLE DOCK',a,b,2.75*py,px*.62)
a,b=P(1.2,4.15);txt(m,'MASSILIA',a,b,.72*py,px*.10)
d=ImageDraw.Draw(m)
for k in range(10):
    yy=-1.1+k*.4;a,b=P(-5.3,yy);txt(m,str(38+k*4)[-2:],a,b,.17*py,1);a,b=P(34.2,yy);
    if k<6:txt(m,str(38+k*4)[-2:],a,b,.17*py,1)
a,b=P(32.4,.1);R=.30*px;d.ellipse([a-R,b-R,a+R,b+R],outline=255,width=3);d.line([a-R*1.5,b,a+R*1.5,b],fill=255,width=3)
for xx in(9.5,49.5):
    a,b=P(xx,.35);d.polygon([(a-16,b-26),(a+16,b-26),(a,b)],fill=255);txt(m,'TUG',a-20,b-32,.34*py,1)
bl=np.asarray(m,np.float32)/255;bl*=1-np.clip(ec*1.1+st(.63,.74,g2*.6+g1*.4)*.8+tr*.5,0,1)
sauve('coque.webp',np.dstack([rouille,ombre,bl]),84);sauve('coque_r.webp',n,92)
# ---------- conteneurs : 4 flancs, portes, fond, toit sur une planche 2048x1024
S=1024;M=np.zeros((S,2048,3),np.float32);N=np.zeros((S,2048,3),np.float32);N[:]=(.5,.5,1);M[...,1]=.5;Q=84.
def onde(u,p=.278,a=.068,b=.072):
    t=np.mod(u,p);return np.where(t<a,0,np.where(t<a+b,(t-a)/b,np.where(t<2*a+b,1,1-(t-2*a-b)/(p-2*a-b))))
def cadre(h,w,lo,ha,montant,haut,bas):
    u=(np.arange(w)+.5)/w*lo;v=ha-(np.arange(h)+.5)/h*ha;U,V=np.meshgrid(u,v);return U.astype(np.float32),V.astype(np.float32),(U<montant)|(U>lo-montant)|(V>ha-haut)|(V<bas)
def face(h,w,lo,ha,genre,textes=(),age=.5):
    U,V,c=cadre(h,w,lo,ha,.15,.11,.16);z=np.zeros((h,w),np.float32);extra=np.zeros((h,w),np.float32)
    if genre=='flanc':z=onde(U-.16)*.036-.04
    elif genre=='deux':
        u=np.mod(U,6.095);z=onde(u-.16)*.036-.04;c=(u<.15)|(u>5.945)|(V>ha-.11)|(V<.16);tr_=np.abs(U-6.095)<.045;extra[tr_]=1
    elif genre=='toit':z=onde(U-.3,.5,.19,.06)*.02-.02;c=(U<.15)|(U>lo-.15)|(V<.1)|(V>ha-.1)
    elif genre=='fond':z=onde(U-.16,.25,.06,.065)*.045-.05
    else:
        z[:]=-.03;ci=np.abs(U-lo/2)<.012;extra[ci]=.8
        for yy in(.55,1.05,1.55,2.05):z[np.abs(V-yy)<.16]=-.018
        for xx in(.42,.86,lo-.86,lo-.42):
            r=np.clip(1-((U-xx)/.024)**2,0,1);z=np.maximum(z,np.where((V>.1)&(V<ha-.08),np.sqrt(r)*.045-.03,-9));extra=np.maximum(extra,np.exp(-((U-xx-.03)/.025)**2)*.35*(V>.16))
            for yy in(.35,1.3,2.2):z[(np.abs(U-xx)<.06)&(np.abs(V-yy)<.05)]=.03
        for s,xx in((1,.42),(-1,lo-.42)):z[(np.abs(V-1.15)<.018)&(np.abs(U-xx-s*.2)<.22)]=.045
    z=np.where(c,.0,z).astype(np.float32)
    for a_,b_ in((0,0),(1,0),(0,1),(1,1)):
        k=(np.abs(U-a_*lo)<.18)&(np.abs(V-b_*ha)<.12);z[k]=.008
        k2=(np.abs(U-(a_*lo+(.09 if a_==0 else -.09)))<.03)&(np.abs(V-(b_*ha+(.06 if b_==0 else -.06)))<.035);extra[k2]=1
    b1=bruit(h,w,70,5);b2=bruit(h,w,12,3);co=bruit(h,w,9,3,1.,.04)
    for _ in range(int(7*lo/12+2)):
        cx,cy,s=rg.uniform(0,lo),rg.uniform(.3,ha-.3),rg.uniform(.15,.55);z=z-np.exp(-(((U-cx)/s)**2+((V-cy)/s)**2)).astype(np.float32)*rg.uniform(.0,.035)
    so=np.zeros((h,w),np.float32);so[(np.abs(V-(ha-.11))<.012)&(co>.52)]=.8;so[(np.abs(V-.16)<.012)]=.6
    for _ in range(int(age*60*lo/12)):
        i,j=rg.integers(0,w),rg.integers(0,h);so[j:j+2,max(0,i-2):i+2]=rg.uniform(.3,1)
    t=coule(so,(.90+.08*co).astype(np.float32));ec_=st(.80-.09*age,.90-.08*age,b1*.6+b2*.4+.07*c)
    ro=np.clip(t*.75*(.4+b2)+ec_,0,1)*(.4+age)
    ao=cv2.GaussianBlur(z,(0,0),3)-z;om=np.clip(.52+(b1-.5)*.55+(co-.5)*.35-np.clip(ao*9,-.1,.34),0,1)*(1-extra*.9)
    im=Image.new('L',(w,h),0)
    for s,xx,yy,hh,es in textes:txt(im,s,xx/lo*w,(1-yy/ha)*h,hh/ha*h,es)
    bl=np.asarray(im,np.float32)/255*(1-np.clip(ec_*1.2+t*.3,0,1))
    return np.dstack([np.clip(ro,0,1),om,bl]),normale(z,w/lo,1.)
def pose(r,cx,cy):M[cy:cy+r[0].shape[0],cx:cx+r[0].shape[1]]=r[0];N[cy:cy+r[1].shape[0],cx:cx+r[1].shape[1]]=r[1]
T=[('flanc',[('MASSILIA',1.1,.85,.95,9),('BDKU 204718 3',9.0,2.2,.15,1)],.45),('flanc',[('SUDLINE',5.6,1.0,.75,12),('SDLU 771402 6',9.0,2.2,.15,1)],.7),('flanc',[('BDKU 118350 9',9.0,2.2,.15,1),('45G1',9.0,1.97,.13,1)],1.),('deux',[('BDKU 300127',3.7,2.2,.15,1),('AZUR',7.1,.9,.8,8),('AZRU 650091',9.8,2.2,.15,1)],.6)]
for i,(g,t,a) in enumerate(T):pose(face(218,1024,12.19,2.59,g,t,a),0,i*256)
for i in range(4):pose(face(218,205,2.44,2.59,'porte',[('BDKU 204718 3',1.33,2.22,.11,0)],[.4,.7,1.,.6][i]),1024+i*256,0)
for i in range(4):pose(face(218,205,2.44,2.59,'fond',[],[.4,.7,1.,.6][i]),1024+i*256,256)
pose(face(205,1024,12.19,2.44,'toit',[],.9),1024,512)
# marges : on etire les bords pour eviter les lisieres au loin
for A in(M,N):
    for cx,cy,w,hh in[(0,i*256,1024,218) for i in range(4)]+[(1024+i*256,j*256,205,218) for i in range(4) for j in(0,1)]+[(1024,512,1024,205)]:
        A[cy+hh:cy+hh+19,cx:cx+w]=A[cy+hh-1:cy+hh,cx:cx+w]
        if cy+256<=S:A[cy+hh+19:cy+256,cx:cx+w]=A[(cy+256)%S:(cy+256)%S+1,cx:cx+w]
        if w==205:A[cy:cy+hh,cx+w:cx+w+25]=A[cy:cy+hh,cx+w-1:cx+w];A[cy:cy+hh,cx+w+25:cx+256]=A[cy:cy+hh,(cx+256)%2048:(cx+256)%2048+1]
sauve('boite.webp',M,86);sauve('boite_r.webp',N,92)
for f in('coque','boite'):
    a=cv2.imread(OUT+f+'.webp');b=cv2.imread(OUT+f+'_r.webp');cv2.imwrite(f'fo/{f}.png',cv2.resize(np.vstack([a,b]),(1600,int(1600*2*a.shape[0]/a.shape[1]))))
