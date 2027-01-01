"""Sol du petit quai : 40 x 33 m. z=0 au bord de l'eau. Sorties : carriere/quai/{sol,relief,masque,grain_b,grain_c}.webp"""
import numpy as np,cv2
from scipy.ndimage import gaussian_filter as gf
from scipy.spatial import cKDTree
R='/home/claude/battledock.github.io/carriere/';O=R+'quai/';import os;os.makedirs(O,exist_ok=True)
W,H=40.,33.;PX=76.8;w,h=3072,int(H*76.8);r=np.random.default_rng(7)
X,Z=np.meshgrid((np.arange(w)+.5)/PX-20,(np.arange(h)+.5)/PX);X=X.astype('f4');Z=Z.astype('f4')
S=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1))
def br(m,g=0): # bruit lisse, m = taille en metres
    q=np.random.default_rng(g+int(m*977));n=max(2,int(W/m)+3),max(2,int(H/m)+3);a=cv2.resize(q.normal(0,1,(n[1],n[0])).astype('f4'),(w,h),interpolation=cv2.INTER_CUBIC);return a/a.std()
def fb(m,g=0,o=5,p=.55): a=sum(p**i*br(m/2**i,g+i) for i in range(o));return a/a.std()
dx,dz=fb(1.4,50)*.05,fb(1.4,60)*.05
# --- zones : pierre de rive / dalles beton / enrobe
pierre=S(1.235,1.215,Z);bet=np.maximum(S(11.02,10.98,Z),S(-8.48,-8.52,X)*S(23.02,22.98,Z))*(1-pierre);enr=1-np.maximum(bet,pierre)
# photo d'enrobe reelle (Poly Haven, CC0), recomposee en morceaux tournes pour ne jamais se repeter
ph=cv2.imread(R+'tex/coin_bitume_a.webp',-1)[...,:3].astype('f4')/255;g=ph.mean(2);moy=ph.mean((0,1));ph=ph-np.dstack([gf(ph[...,i],90,mode='wrap') for i in range(3)])
def tirage(pas,ech,g):
    q=np.random.default_rng(g);out=np.zeros((h,w,3),'f4');po=np.zeros((h,w,1),'f4')
    for cz in np.arange(0,H+pas,pas):
        for cx in np.arange(-20,20+pas,pas):
            x0=cx+q.uniform(-.3,.3)*pas;z0=cz+q.uniform(-.3,.3)*pas;a=q.uniform(0,6.28);R_=pas*1.05;i0,i1=int((x0-R_+20)*PX),int((x0+R_+20)*PX);j0,j1=int((z0-R_)*PX),int((z0+R_)*PX);i0,i1=max(0,i0),min(w,i1);j0,j1=max(0,j0),min(h,j1)
            if i1-i0<4 or j1-j0<4: continue
            x=X[j0:j1,i0:i1]-x0;z=Z[j0:j1,i0:i1]-z0;u=((x*np.cos(a)-z*np.sin(a))/ech+q.random())*1024;v=((x*np.sin(a)+z*np.cos(a))/ech+q.random())*1024
            t=cv2.remap(ph,(u%1024).astype('f4'),(v%1024).astype('f4'),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP);k=(S(1,.45,np.hypot(x,z)/R_)**2)[...,None];out[j0:j1,i0:i1]+=t*k;po[j0:j1,i0:i1]+=k
    return out/np.maximum(po,1e-3)
photo=tirage(4.2,7.5,3);print('photo')
def joints(px_,pz,x0,z0,l,dec=0): # distance au joint le plus proche
    k=np.floor((Z+dz*l-z0)/pz);a=((X+dx*l-x0+k*dec)/px_)%1;b=((Z+dz*l-z0)/pz)%1;return np.minimum(np.minimum(a,1-a)*px_,np.minimum(b,1-b)*pz),np.floor((X+dx*l-x0+k*dec)/px_),k
# hauteur (m)
Hh=.018*fb(7,1,3)+.006*fb(2,9,4)
# fissures : limites de cellules deformees, conservees par endroits
def fiss(m,g,part):
    q=np.random.default_rng(g);p=q.uniform((-21,-1),(21,H+1),(int(W*H/m/m),2));t=cKDTree(p);s=3;xx=(X+fb(m*.9,g)*.055*m+fb(m*.22,g+3)*.016*m)[::s,::s];zz=(Z+fb(m*.9,g+7)*.055*m+fb(m*.22,g+5)*.016*m)[::s,::s];d,_=t.query(np.c_[xx.ravel(),zz.ravel()],k=2,workers=-1);e=cv2.resize((d[:,1]-d[:,0]).reshape(xx.shape).astype('f4'),(w,h));return e+.25*S(part-.15,part+.15,fb(3.5,g+11))
f1=fiss(2.6,21,.25);f2=fiss(.40,31,-1.55);lf=np.maximum(.004,.009+.005*fb(.7,77))
cr=np.maximum(S(lf*1.7,lf*.35,f1),.75*S(.013,.002,f2))*(enr+.35*bet);print('fissures')
# couleurs (lineaire->sRGB ensuite) : on travaille en sRGB
col=np.zeros((h,w,3),'f4')
ae=np.array([.275,.275,.272]);ce=ae*(1+.075*fb(5,2)[...,None]+.05*fb(1.2,4)[...,None])+photo[...,::-1]*1.15
ce*=(1+np.array([.022,.006,-.024])*(fb(4,14)+.45)[...,None])
# dalles
d1,ix,iz=joints(4.0,4.9,-20,1.22,.35);jb=S(.022,.010,d1);rn=np.random.default_rng(5).normal(0,1,(64,64));dal=rn[(iz.astype(int)%64),(ix.astype(int)%64)].astype('f4');dal=gf(dal,1)
ab=np.array([.555,.540,.505]);cb=ab*(1+.055*dal+.06*fb(3,5)+.05*fb(.6,6))[...,None]+photo[...,::-1]*.55;cb*=(1+np.array([.026,.004,-.034])*(.7*np.roll(dal,500,1)+.5*fb(2.2,17))[...,None]*.6)
bordj=S(.35,.02,d1);cb*=(1-.16*bordj*(.5+.5*S(-1,1,fb(.5,41))))[...,None]
ecl=S(.055,.02,d1+.03*fb(.22,43))*S(.5,1.3,fb(.9,44))*bet # eclats d'angle
cb=cb*(1-.18*ecl[...,None])
# pierre
b_=((X+20+dx*.2)/2.35)%1;dp=np.minimum(np.minimum(b_,1-b_)*2.35,np.minimum(Z,1.225-Z).clip(0));ip=np.floor((X+20)/2.35).astype(int);tp=np.random.default_rng(8).normal(0,1,64)[ip%64].astype('f4')
cp=np.array([.50,.485,.455])*(1+.07*tp+.07*fb(.5,61)+.08*fb(.06,62,2))[...,None];cp*=(1-.55*S(.016,.004,np.minimum(b_,1-b_)*2.35))[...,None];cp=cp*(1-.30*S(.30,0,Z)[...,None]*np.array([.7,.45,.9])*S(-1,1.2,fb(.8,63))[...,None]) # algues vers l'eau
col=ce*enr[...,None]+cb*bet[...,None]+cp*pierre[...,None]
# --- reprises d'enrobe : rectangles et tranchees
rep=np.zeros((h,w),'f4');bo=np.zeros((h,w),'f4');ton=np.zeros((h,w),'f4')
for(cx,cz,lx,lz,a,t) in((-3.6,18.2,3.4,2.2,.03,-.10),(-1.9,26.4,1.1,13.5,-.015,-.055),(9.6,25.2,2.6,3.6,.05,.07),(15.6,16.0,4.2,1.5,-.04,-.08),(-14.5,28.4,4.6,2.6,.02,-.07),(4.4,14.2,1.7,1.5,.1,-.12)):
    x=(X-cx)*np.cos(a)+(Z-cz)*np.sin(a)+dx*.5;z=-(X-cx)*np.sin(a)+(Z-cz)*np.cos(a)+dz*.5;d=np.maximum(np.abs(x)-lx/2,np.abs(z)-lz/2);k=S(.012,-.012,d)*enr;rep=np.maximum(rep,k);ton=np.where(k>.5,t,ton);bo=np.maximum(bo,S(.055,.02,np.abs(d)+.012*fb(.3,71))*enr)
col=col*(1-rep[...,None])+(col*.35+.65*ae*(1+ton[...,None]*2.2)+photo[...,::-1]*.5)*rep[...,None];cr*=1-rep*.92;Hh+=rep*.006;col*=(1-.42*bo)[...,None]
# caniveau a grilles z=11
cv=np.abs(Z-11.0);can=S(.172,.166,cv);fen=((X/.045)%1);gr=can*S(.145,.139,cv);tr=gr*S(.24,.30,fen)*S(.80,.74,fen)*S(.006,.012,np.minimum((X/.75)%1,1-(X/.75)%1)*.75)*(1-S(.004,.002,np.abs(cv-.07)));fer=np.array([.27,.235,.205])*(1+.18*fb(.3,81))[...,None]*(1+np.array([.16,0,-.14])*S(-.2,1.5,fb(.5,82))[...,None]);col=col*(1-can[...,None])+(fer*(1-tr[...,None])+.025*tr[...,None])*can[...,None]
# rails de grue
rails=np.zeros((h,w),'f4');gorge=np.zeros((h,w),'f4')
for zr in(3.0,9.4): e=np.abs(Z-zr);rails=np.maximum(rails,S(.037,.031,e));gorge=np.maximum(gorge,S(.082,.074,e))
rou=S(8,0,np.minimum(np.abs(Z-3),np.abs(Z-9.4))/.055+1.2*fb(.35,91))*bet;col*=1-rou[...,None]*np.array([.10,.30,.48]);col=col*(1-gorge[...,None])+np.array([.075,.06,.05])*gorge[...,None];acier=np.array([.40,.385,.37])*(1+.10*br(.8,92)+.05*br(.05,93))[...,None];col=col*(1-rails[...,None])+acier*rails[...,None]
# --- peinture usee
us=S(-1.35,.25,fb(.55,101)+.8*fb(.07,102,3))*(1-cr)*(1-.9*rep);pe=np.zeros((h,w),'f4');pj=np.zeros((h,w),'f4')
pj=np.maximum(pj,S(.066,.058,np.abs(Z-1.62+dz*.15)))
for xl in(3.9,13.1): pj=np.maximum(pj,S(.056,.048,np.abs(X-xl+dx*.1))*S(3.3,3.32,Z)*S(9.12,9.1,Z))
ha=((X+Z)/.9)%1;zo=S(10.02,10.04,Z)*S(10.72,10.70,Z)*S(3.84,3.86,X)*S(13.16,13.14,X);pj=np.maximum(pj,zo*S(0,.01,ha)*S(.44,.43,ha))
for zl in(13.2,31.5): pass
for k in range(6): pe=np.maximum(pe,S(.052,.044,np.abs(X-(-7.2+k*0)+dx*.1))*S(12.0+k*3.3,12.02+k*3.3,Z)*S(14.0+k*3.3,13.98+k*3.3,Z))
pj*=us*.86;pe*=us*.72;col=col*(1-pj[...,None])+np.array([.72,.52,.13])*(1+.07*fb(.4,104))[...,None]*pj[...,None];col=col*(1-pe[...,None])+np.array([.70,.685,.64])*pe[...,None]
# --- traces de pneus : deux lignes souples du hangar a la grue et vers la sortie
pn=np.zeros((h,w),'f4')
def trace(pts,force,ec,la,g):
    global pn
    P=np.array(pts,float);t=np.linspace(0,1,len(P));T=np.linspace(0,1,900);from scipy.interpolate import CubicSpline;C=CubicSpline(t,P)(T);D=np.gradient(C,axis=0);D/=np.linalg.norm(D,axis=1)[:,None];N=np.c_[-D[:,1],D[:,0]]
    for s in(-1,1):
        L=C+N*s*ec/2;a=np.zeros((h//2,w//2),'u1');cv2.polylines(a,[np.round(np.c_[(L[:,0]+20),L[:,1]]*PX/2*16).astype(int)],False,255,int(la*PX/2),cv2.LINE_AA,4);a=gf(a.astype('f4')/255,1.6);pn=np.maximum(pn,cv2.resize(a,(w,h))*force*S(-1.1,.9,fb(1.6,g+s)+.5*fb(.12,g+9,2)))
trace([(-9,14),(-4,15.5),(2,13),(6,8),(8.5,6)],.50,1.7,.24,110);trace([(-9,17),(-3,19.5),(1.5,25),(2,34)],.55,1.75,.25,120);trace([(7,4),(4,13),(5.5,22),(4.5,34)],.38,1.65,.22,130);trace([(-8.5,20),(0,21.5),(8,17),(20,18.5)],.34,1.7,.24,140);trace([(19,23),(12,21),(7,25),(8,34)],.30,1.5,.2,150)
col*=(1-.46*pn)[...,None]
# --- huile, salissures, rouille, poussiere claire
hu=np.zeros((h,w),'f4')
for i in range(34):
    c=((7.5,6.2),(-7,16),(-11,8),(12,12),(3,24),(14,27))[i%6];x0,z0=r.normal(c[0],2.3),r.normal(c[1],2.0);s=r.uniform(.05,.42)*(1.5 if i%9==0 else 1);d=np.hypot(X-x0,(Z-z0)*r.uniform(.8,1.2))/s+.30*fb(.25,160+i%4);hu=np.maximum(hu,S(1.15,.55,d)*r.uniform(.35,.8))
col*=1-hu[...,None]*np.array([.52,.55,.58]);sal=S(.2,1.8,fb(3.2,171)+.5*fb(.4,172));col*=(1-.20*sal)[...,None];pous=S(.5,2.,fb(2.4,181)+.35*fb(.2,182))*(1-pierre);col=col*(1-.22*pous[...,None])+np.array([.60,.545,.46])*.22*pous[...,None]
col*=(1-.78*cr)[...,None];jt=jb*bet;col=col*(1-jt[...,None]*.80)+np.array([.10,.09,.08])*jt[...,None]*.80
mo=S(.5,1.4,fb(.5,191))*np.maximum(jt,S(.5,1,cr))*S(.0,1.,fb(4,192));col=col*(1-.6*mo[...,None])+np.array([.20,.235,.12])*.6*mo[...,None] # mousse dans les joints
# --- flaques : placees pour la composition (jamais au centre exact), forme dictee par le relief
Hh-=.012*cr+.014*jt+.010*ecl+.002*hu;Hh=Hh*(1-can)+(-.012-.03*tr)*can;Hh=Hh*(1-gorge)+(-.035)*gorge;Hh=Hh*(1-rails)+.004*rails
fl=np.full((h,w),-9.,'f4')
for(x0,z0,a,b,an) in((-4.6,12.6,2.7,.85,.10),(3.4,19.3,2.1,1.15,-.35),(-1.0,6.6,1.5,.7,.2),(11.8,22.2,1.6,.8,.5),(-5.8,24.6,1.3,.75,-.2),(13.8,10.5,2.0,.5,.05),(1.6,29.3,1.2,.6,.3)):
    u=(X-x0)*np.cos(an)+(Z-z0)*np.sin(an);v=-(X-x0)*np.sin(an)+(Z-z0)*np.cos(an);fl=np.maximum(fl,1-np.hypot(u/a,v/b))
eau=fl+.17*fb(1.1,201,4)+.05*fb(.15,202,3)-9*np.maximum(0,Hh-gf(Hh,60))*(1+0*X);eau-=.25*rep;eau=np.where(fl>-3,eau,-3);e8=np.clip(.5+eau*.9,0,1)*(1-rails)*(1-can)
humi=S(-.42,.02,eau);print('eau',(eau>0).mean())
# relief -> normale
hs=Hh*1.0;gx=cv2.Sobel(hs,cv2.CV_32F,1,0,ksize=3)/8*PX;gz=cv2.Sobel(hs,cv2.CV_32F,0,1,ksize=3)/8*PX
ao=np.clip(1+(hs-gf(hs,4))*22,.55,1.08);col*=ao[...,None]
q=lambda a:np.clip(a*255+.5,0,255).astype('u1')
cv2.imwrite(O+'sol.webp',q(col[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,84])
ce_=lambda g:.5-.5*np.sign(g)*np.sqrt(np.clip(np.abs(g)*1.6,0,1)) # racine : garde les pentes tres douces
pt=lambda a:cv2.resize(a,(1792,int(1792*h/w)),interpolation=cv2.INTER_AREA);rel=np.dstack([pt(e8),ce_(pt(gf(gz,1))),ce_(pt(gf(gx,1)))]);rel+=r.uniform(-.5,.5,rel.shape)/255;cv2.imwrite(O+'relief.webp',q(rel[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,97])
lis=np.clip(.55*pn+.9*hu+.75*rails+.25*can*(1-tr)+.25*(pj+pe),0,1);mas=np.dstack([np.maximum(bet,pierre),lis,np.clip(cr+jt+tr+gorge*(1-rails),0,1)]);cv2.imwrite(O+'masque.webp',q(cv2.resize(mas,(1536,int(1536*h/w)),interpolation=cv2.INTER_AREA)),[cv2.IMWRITE_WEBP_QUALITY,86])
# --- grains rapproches, raccordables : 1.1 m
n=1024
def nt(s,g): a=gf(np.random.default_rng(g).normal(0,1,(n,n)),s,mode='wrap');return a/a.std()
def grain(N,g,lo,hi):
    q_=np.random.default_rng(g);p=q_.random((N,2))*n;t=cKDTree(p,boxsize=n);yy,xx=np.mgrid[:n,:n];d,i=t.query(np.c_[xx.ravel(),yy.ravel()]%n,k=2,workers=-1);e=(d[:,1]-d[:,0]).reshape(n,n);return e,q_.uniform(lo,hi,N)[i[:,0]].reshape(n,n),q_.normal(0,1,(N,2))[i[:,0]].reshape(n,n,2)
e,t,inc=grain(15000,3,0,1);ht=S(0,3.2,e)*(.45+.55*t);ht=ht*(.75+.25*S(-1,1,nt(3,4)))+.08*nt(1,5);al=.50+.17*(t-.5)*S(.5,3,e)-.17*(1-S(0,2.2,e))+.03*nt(.8,6)
def sortie(nom,ht,al,k):
    gx=(np.roll(ht,-1,1)-np.roll(ht,1,1))*k;gy=(np.roll(ht,-1,0)-np.roll(ht,1,0))*k;cv2.imwrite(O+nom,q(np.dstack([al,.5-gy*.5,.5-gx*.5])[...,::-1]),[cv2.IMWRITE_WEBP_QUALITY,86])
sortie('grain_b.webp',ht,al,.9)
pit=np.zeros((n,n));q_=np.random.default_rng(9);yy,xx=np.mgrid[:n,:n]
for x,y in q_.random((520,2))*n: s=q_.gamma(2,1.1)+.8;dx_=(xx-x+n/2)%n-n/2;dy_=(yy-y+n/2)%n-n/2;k=(np.abs(dx_)<s*3)&(np.abs(dy_)<s*3);pit[k]=np.minimum(pit[k],-np.exp(-(dx_[k]**2+dy_[k]**2)/s**2))
ht=.20*nt(1.1,11)+.14*nt(3,12)+.16*nt(9,13)+1.1*pit;al=.50+.028*nt(1.,14)+.03*nt(6,15)+.035*nt(28,16)+.20*pit;sortie('grain_c.webp',ht,al,.8)
cv2.imwrite('/tmp/solvue.png',cv2.resize(q(col[...,::-1]),(1400,int(1400*h/w)),interpolation=cv2.INTER_AREA))
