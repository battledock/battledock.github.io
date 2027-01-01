# Chaussee : R teinte/reprises, V joints de goudron, B fissures
import numpy as np,cv2
from PIL import Image
OUT='/home/claude/battledock.github.io/carriere/quai/';src=open('bateau.py').read();rg=np.random.default_rng(33);exec(src[src.index('def bruit'):src.index('def txt')])
W=1024;L=14.;px=W/L;X,Y=np.meshgrid((np.arange(W)+.5)/px,(np.arange(W)+.5)/px);X=X.astype(np.float32);Y=Y.astype(np.float32)
b=lambda p,o=5:bruit(W,W,p,o);g=b(300,6);g2=b(60,5);wx=(b(50,4)-.5)*.10;wy=(b(50,4)-.5)*.10
t=.5+(g-.5)*.7+(g2-.5)*.35;go=np.zeros((W,W),np.float32)
for x0,y0,x1,y1,d in((1.2,2.1,4.0,3.4,-.22),(7.3,6.2,8.6,11.8,.16),(9.8,1.2,12.9,2.6,-.13),(2.3,9.1,5.9,10.0,.20)):
    dx=np.maximum(x0-(X+wx*.4),(X+wx*.4)-x1);dy=np.maximum(y0-(Y+wy*.4),(Y+wy*.4)-y1);s=np.maximum(dx,dy);t+=d*st(.02,-.02,s);go=np.maximum(go,st(.05,.025,np.abs(s)+(g2-.5)*.03))
go=np.maximum(go,st(.055,.03,np.abs(Y-5.1+wy*3)+(g2-.5)*.03))
fi=np.zeros((W,W),np.float32)
for k in range(15):
    x,y=rg.uniform(0,L,2);a=rg.uniform(0,6.28);pts=[]
    for i in range(rg.integers(25,75)):
        pts.append((x*px,y*px));a+=rg.normal(0,.33);x+=np.cos(a)*.09;y+=np.sin(a)*.09
    im=np.zeros((W,W),np.uint8);cv2.polylines(im,[np.int32(pts)],False,255,1,cv2.LINE_AA);fi=np.maximum(fi,im/255*rg.uniform(.5,1))
pts=rg.uniform([8.5,7.6],[12.6,11.2],(60,2));D=np.sort(np.stack([np.hypot(X+wx-a,Y+wy-c) for a,c in pts]),0);fa=st(.045,.012,D[1]-D[0])*st(2.3,1.2,np.hypot((X-10.6),(Y-9.4)*1.1)+(g-.5)*2);fi=np.maximum(fi,fa);t-=.10*st(2.2,1.2,np.hypot((X-10.6),(Y-9.4)*1.1))
sauve('route.webp',np.clip(np.dstack([t,go,fi]),0,1),84)
