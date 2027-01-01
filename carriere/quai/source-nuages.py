"""Bruit 3D raccordable (Perlin-Worley) pour les nuages : 96 tranches de 96x96 dans une planche 12x8."""
import numpy as np,cv2
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter as gf
n=96;r=np.random.default_rng(4);g=np.stack(np.meshgrid(*[np.arange(n)+.5]*3,indexing='ij'),-1).reshape(-1,3)/n
def wor(k): # une graine par cellule
    c=np.stack(np.meshgrid(*[np.arange(k)]*3,indexing='ij'),-1).reshape(-1,3);p=((c+r.random(c.shape))/k)%1;d=cKDTree(p,boxsize=1).query(g,workers=-1)[0].reshape(n,n,n)*k;return 1-np.clip(d/1.05,0,1)
def per(s): a=gf(r.normal(0,1,(n,n,n)),s,mode='wrap');return a/a.std()
P=per(9)+.55*per(4.5)+.3*per(2.2)+.16*per(1.1);P=np.clip(.5+P*.19,0,1);W=.60*wor(5)+.27*wor(11)+.13*wor(23);W=(W-W.min())/(W.max()-W.min())
a=np.clip((P-(W-1)*1.0)/(1-(W-1)*1.0),0,1);a=.62*a+.38*W;lo,hi=np.percentile(a,[.5,99.5]);a=np.clip((a-lo)/(hi-lo),0,1);b=(a*255).astype('u1')
im=np.zeros((8*n,12*n),'u1')
for i in range(n): y,x=divmod(i,12);im[y*n:y*n+n,x*n:x*n+n]=b[i]
cv2.imwrite('/home/claude/battledock.github.io/carriere/quai/nuages.webp',cv2.cvtColor(im,8),[cv2.IMWRITE_WEBP_QUALITY,90]);print(a.mean(),a.std())
