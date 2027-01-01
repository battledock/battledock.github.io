"""Vraies vagues (spectre de houle, FFT), raccordables dans l'espace et en boucle dans le temps : 24 instants de 256x256. R,G = pentes, B = hauteur."""
import numpy as np,cv2
n=256;L=14.;T=24;B=4.8;r=np.random.default_rng(11);k=2*np.pi*np.fft.fftfreq(n,L/n);KX,KZ=np.meshgrid(k,k);K=np.hypot(KX,KZ);K[0,0]=1
kp=2*np.pi/3.4;di=np.abs((KX*.45+KZ*.89)/K);P=np.exp(-1.25*(kp/K)**2)/K**3.55*(.22+.78*di**3)*np.exp(-(K*.018)**2);P[0,0]=0
w0=2*np.pi/B;w=np.maximum(1,np.round(np.sqrt(9.81*K)/w0))*w0;h0=(r.normal(size=(n,n))+1j*r.normal(size=(n,n)))*np.sqrt(P);h1=np.conj(np.roll(h0[::-1,::-1],(1,1),(0,1)))
H=[];
for i in range(T):
    t=i*B/T;h=h0*np.exp(1j*w*t)+h1*np.exp(-1j*w*t);f=lambda a:np.real(np.fft.ifft2(a));H.append((f(1j*KX*h),f(1j*KZ*h),f(h)-.0))
H=np.array(H);s=H[:,2].std();H/=s;ks=np.sqrt((H[:,0]**2+H[:,1]**2).mean()/2);print('pente/hauteur',ks)
A=np.zeros((4*n,6*n,3),'u1')
for i in range(T):
    y,x=divmod(i,6);a=np.dstack([H[i,0]/ks/7.5+.5,H[i,1]/ks/7.5+.5,H[i,2]/8+.5]);A[y*n:y*n+n,x*n:x*n+n]=np.clip(a*255+.5,0,255)
cv2.imwrite('../battledock.github.io/carriere/quai/vagues.webp',A[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,90]);open('ks.txt','w').write(str(ks))
