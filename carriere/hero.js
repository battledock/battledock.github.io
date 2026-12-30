/* LE PERSONNAGE, avec les mêmes soins que le port : contours HD, volume PBR
   sous le soleil du ciel, occlusion ambiante, grain de tissu, liseré de
   lumière et ombre portée. Calculé une fois par pose, puis gardé. */
window.HERO=function(pose0,perso0){
const CASE_L=64,CASE_H=80;
const bruit=(x,y)=>{let n=Math.imul(x,374761393)+Math.imul(y,668265263);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
const memo=new WeakMap();let dernier=null;
function lisser(src){                                  /* Scale2x : les escaliers deviennent des diagonales */
  const w=src.width,h=src.height,s=new Uint32Array(src.getContext('2d').getImageData(0,0,w,h).data.buffer);
  const o=new Uint32Array(w*h*4),P=(x,y)=>x<0||y<0||x>=w||y>=h?0:s[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=P(x,y),b=P(x,y-1),d=P(x-1,y),f=P(x+1,y),k=P(x,y+1),i=y*2*w*2+x*2;
    const ok=b!==k&&d!==f;
    o[i]=ok&&d===b?d:e;o[i+1]=ok&&b===f?f:e;o[i+w*2]=ok&&d===k?d:e;o[i+w*2+1]=ok&&k===f?f:e;}
  return{w:w*2,h:h*2,d:new Uint8ClampedArray(o.buffer)};
}
function flou(a,w,h,r){const t=new Float32Array(w*h),o=new Float32Array(w*h);
  for(let y=0;y<h;y++){let s=0;for(let x=-r;x<w;x++){if(x+r<w)s+=a[y*w+x+r];if(x-r-1>=0)s-=a[y*w+x-r-1];if(x>=0)t[y*w+x]=s/(2*r+1);}}
  for(let x=0;x<w;x++){let s=0;for(let y=-r;y<h;y++){if(y+r<h)s+=t[(y+r)*w+x];if(y-r-1>=0)s-=t[(y-r-1)*w+x];if(y>=0)o[y*w+x]=s/(2*r+1);}}
  return o;}
function peaufiner(src){
  const{w,h,d}=lisser(src),n=w*h,A=new Float32Array(n),L=new Float32Array(n);
  for(let i=0;i<n;i++){const k=i*4;A[i]=d[k+3]>200?1:0;L[i]=(d[k]*.3+d[k+1]*.59+d[k+2]*.11)/255;}
  const V=flou(flou(A,w,h,6),w,h,5),Lf=flou(L,w,h,3),H=new Float32Array(n);
  for(let i=0;i<n;i++)H[i]=V[i]*9+L[i]*1.3;             /* le corps bombé, les plis en creux */
  const Hf=flou(H,w,h,1),l=[-.55,-.55,.63];
  for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,k=i*4;if(!A[i])continue;
    let nx=(Hf[i-1]-Hf[i+1])*1.5,ny=(Hf[i-w]-Hf[i+w])*1.5;const m=Math.hypot(nx,ny,1);nx/=m;ny/=m;const nz=1/m;
    const nl=Math.max(0,nx*l[0]+ny*l[1]+nz*l[2]),r=d[k],v=d[k+1],b=d[k+2],peau=r>150&&r>v+18&&v>b;
    let diff=.62+.62*nl;
    diff*=1-Math.max(0,Lf[i]-L[i])*.35;                  /* occlusion dans les plis */
    diff*=1-Math.max(0,y/h-.72)*.7;                       /* et vers le sol */
    if(!peau)diff*=1+(bruit(x>>1,y>>1)-.5)*.16+(((x+y)&3)?0:.05);   /* la trame du tissu */
    const spec=Math.pow(nl,peau?14:24)*(peau?22:34);
    let R=r*diff+spec,G=v*diff+spec*.9,B=b*(diff+(1-nl)*.08)+spec*.7;
    const bord=(j)=>j>=0&&j<n&&!A[j];
    if(bord(i-3)||bord(i-3*w)){R+=(255-R)*.34;G+=(214-G)*.3;B+=(150-B)*.22;}        /* le soleil accroche */
    else if(bord(i+3)){R+=(120-R)*.2;G+=(170-G)*.2;B+=(220-B)*.24;}                  /* le ciel en renvoi */
    d[k]=R;d[k+1]=G;d[k+2]=B;}
  const c=document.createElement('canvas');c.width=w;c.height=h;
  c.getContext('2d').putImageData(new ImageData(d,w,h),0,0);
  const o=document.createElement('canvas');o.width=w/4;o.height=h/4;const q=o.getContext('2d');
  q.drawImage(c,0,0,o.width,o.height);q.globalCompositeOperation='source-in';q.fillStyle='#241426';q.fillRect(0,0,o.width,o.height);
  c.ombre=o;return c;
}
const pose=function(ap,dir,i){const c=pose0(ap,dir,i);let p=memo.get(c);
  if(!p){try{p=peaufiner(c);}catch(x){p=c;}memo.set(c,p);}dernier=p;return p;};
const perso=function(g,x,y,...reste){
  if(dernier&&dernier.ombre){     /* l'ombre portée, à l'opposé du soleil */
    g.save();g.globalAlpha=.3;g.translate(x,y+1);g.transform(1,0,-.85,-.42,0,0);g.imageSmoothingEnabled=true;
    g.drawImage(dernier.ombre,-CASE_L/2,-CASE_H+10,CASE_L,CASE_H);g.restore();}
  return perso0(g,x,y,...reste);
};
return[pose,perso];
};
