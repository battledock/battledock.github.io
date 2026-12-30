/* BRUIT PROCÉDURAL DU PORT — bruit de valeur + fbm. Fichier à part :
   sans lui (window.BRUIT absent), le port se dessine comme avant. */
(function(){
const h=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return((n^(n>>>16))>>>0)/4294967295};
const val=(x,y,px,py)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v);
  const m=(k,p)=>p?((k%p)+p)%p:k,x0=m(i,px),x1=m(i+1,px),y0=m(j,py),y1=m(j+1,py);
  const p=h(x0,y0),q=h(x1,y0),r=h(x0,y1),s=h(x1,y1);return p+(q-p)*a+(r-p)*b+(p-q-r+s)*a*b};
const fbm=(x,y,o,px,py)=>{let t=0,a=.5,s=0;for(let k=0;k<o;k++){const f=1<<k;t+=a*val(x*f,y*f,px&&px*f,py&&py*f);s+=a;a*=.5}return t/s};
function pixels(c,y0,y1,fn){const g=c.getContext('2d'),w=c.width,d=g.getImageData(0,y0,w,y1-y0),p=d.data;
  for(let y=0;y<y1-y0;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(p[i+3])fn(p,i,x,y+y0)}
  g.putImageData(d,0,y0)}
const mul=(p,i,k,chaud)=>{p[i]*=k+chaud;p[i+1]*=k;p[i+2]*=k-chaud};

/* LE CIEL HDRI : lumière calculée en linéaire (le soleil vaut bien plus
   que 1), nuages éclairés par leur face au soleil, puis courbe filmique. */
const SOLEIL={x:150,y:64};
const film=v=>{v*=.85;const k=(v*(2.51*v+.03))/(v*(2.43*v+.59)+.14);return 255*Math.pow(Math.max(0,Math.min(1,k)),1/2.2)};
const densite=(X,Y)=>{const d=fbm(X/95+fbm(X/44,Y/22,3)*.9,Y/22,5);return Math.max(0,Math.min(1,(d-.47)*3.4))};
function ciel(X,Y){
  const t=Math.max(0,Math.min(1,(Y-40)/60)),dx=SOLEIL.x-X,dy=SOLEIL.y-Y,d=Math.hypot(dx,dy)||1;
  let r=.055+t*.50,v=.19+t*.45,b=.56+t*.22;                 /* zénith profond, horizon laiteux */
  const halo=Math.exp(-d/55)*.75+Math.exp(-d/13)*2.6+(d<7?14:d<8?6:0);
  r+=halo;v+=halo*.72;b+=halo*.36;
  const n=densite(X,Y);
  if(n>0){const vers=densite(X+dx/d*9,Y+dy/d*6),ecl=Math.max(0,1-vers*.85),pres=Math.exp(-d/110);
    const cr=.34+ecl*(.85+pres*1.9),cv=.38+ecl*(.78+pres*1.2),cb=.50+ecl*(.68+pres*.6),k=n*.94;
    r+=(cr-r)*k;v+=(cv-v)*k;b+=(cb-b)*k;}
  return[film(r),film(v),film(b)];
}
/* L'OCCLUSION AMBIANTE : une ombre douce là où deux surfaces se touchent */
function ombre(g,x,y,w,h,a,sens){                            /* dégradé : sens 1 vers le bas, -1 vers le haut */
  const d=g.createLinearGradient(0,sens>0?y:y+h,0,sens>0?y+h:y);
  d.addColorStop(0,'rgba(30,18,28,'+a+')');d.addColorStop(.4,'rgba(30,18,28,'+a*.42+')');d.addColorStop(1,'rgba(30,18,28,0)');
  g.fillStyle=d;g.fillRect(x,y,w,h);
}
function contacts(g,camX,camY,objets,quai,vw,vh){
  for(const o of objets){
    if(o.y>quai)continue;
    const x=o.x-camX,y=o.y-camY;if(x<-70||x>vw+70||y<-30||y>vh+40)continue;
    const r=o.col?Math.max(9,o.col[0]*.62):10,f=g.createRadialGradient(0,0,0,0,0,r);
    f.addColorStop(0,'rgba(34,22,30,.46)');f.addColorStop(.55,'rgba(34,22,30,.22)');f.addColorStop(1,'rgba(34,22,30,0)');
    g.save();g.translate(x,y);g.scale(1,.4);g.fillStyle=f;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore();
  }
}

/* PBR : un relief tiré de l'image (les joints se creusent, le grain ressort),
   une normale par pixel, puis lumière diffuse et reflet spéculaire GGX sous
   le même soleil que le ciel. `rugosite(x,y,r,v,b)` choisit la matière. */
function pbr(c,y0,y1,D,force,rugosite){
  const g=c.getContext('2d'),w=c.width,ht=y1-y0,d=g.getImageData(0,y0,w,ht),p=d.data,H=new Float32Array(w*ht),B=new Float32Array(w*ht);
  for(let y=0;y<ht;y++)for(let x=0;x<w;x++){const i=y*w+x,k=i*4,X=x/D,Y=(y+y0)/D;
    H[i]=(p[k]*.3+p[k+1]*.59+p[k+2]*.11)/255+fbm(X/2.6,Y/2.6,3)*.16;}
  for(let y=0;y<ht;y++)for(let x=0;x<w;x++){const i=y*w+x;               /* un léger flou : des chanfreins, pas des marches */
    B[i]=(H[i]*2+H[y?i-w:i]+H[y<ht-1?i+w:i]+H[x?i-1:i]+H[x<w-1?i+1:i])/6;}
  const l=[-.52,-.56,.645],m=[l[0],l[1],l[2]+1],nm=Math.hypot(...m),h=m.map(v=>v/nm);
  for(let y=1;y<ht-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,k=i*4;if(!p[k+3])continue;
    let nx=(B[i-1]-B[i+1])*force,ny=(B[i-w]-B[i+w])*force;const n=Math.hypot(nx,ny,1);nx/=n;ny/=n;const nz=1/n;
    const nl=Math.max(0,nx*l[0]+ny*l[1]+nz*l[2]),nh=Math.max(0,nx*h[0]+ny*h[1]+nz*h[2]);
    const r=rugosite(x/D,(y+y0)/D,p[k],p[k+1],p[k+2]),a2=r*r*r*r,q=nh*nh*(a2-1)+1;
    const spec=Math.min(1.6,a2/(q*q)*.04)*nl*255,diff=.42+.9*nl;               /* plat = 1 */
    p[k]=p[k]*diff+spec;p[k+1]=p[k+1]*diff+spec*.9;p[k+2]=p[k+2]*(diff+(1-nl)*.05)+spec*.72;}
  g.putImageData(d,0,y0);
}

/* le sol au double : ciel nuageux, collines feuillues, quai patiné */
function sol(c,haut,bas,ouest,est){
  pixels(c,0,haut*2,(p,i,x,y)=>{const X=x/2,Y=y/2,cr=crete[x>>1];
    if(cr===undefined)return;                               /* derrière les immeubles */
    if(Y<cr-7){                                             /* le ciel HDRI */
      const c=ciel(X,Y);p[i]=c[0];p[i+1]=c[1];p[i+2]=c[2];
    }else{                                                  /* la pinède */
      const n=fbm(X/8,Y/6,4),m=fbm(X/70,Y/40,3);const f=p[i+2]>p[i+1]-6?.35:1;              /* le lointain reste voilé */
      mul(p,i,1+((n-.5)*.36+(m-.5)*.20)*f,(m-.5)*.07*f);
    }});
  pixels(c,haut*2,bas*2,(p,i,x,y)=>{const X=x/2,Y=y/2;
    const tache=fbm(X/90,Y/60,4),moyen=fbm(X/14,Y/11,3),grain=h(x,y);
    let k=1+(tache-.5)*.30+(moyen-.5)*.16+(grain-.5)*.07;
    if(fbm(X/34+9,Y/22+4,4)>.66)k-=.05;                     /* les taches d'humidité */
    const fissure=Math.abs(fbm(X/26+31,Y/26+7,4)-.5);
    if(fissure<.004&&fbm(X/80,Y/80+3,2)>.6)k-=.12;
    mul(p,i,k,(fbm(X/130+5,Y/90,3)-.5)*.09);});
  /* la pierre du quai : mate au fond, mouillée et luisante près du bord */
  pbr(c,haut*2,bas*2,2,2.3,(X,Y)=>{const bord=Math.max(0,(Y-(bas-44))/44),flaque=Math.max(0,fbm(X/46+3,Y/26+8,4)-.56)*5;
    return Math.max(.22,.78-bord*.3-Math.min(1,flaque)*.4);});
  /* au pied des façades et contre la margelle */
  const g=c.getContext('2d');g.save();g.setTransform(2,0,0,2,0,0);
  ombre(g,ouest,haut+2,est-ouest,34,.34,1);
  ombre(g,0,bas-16,c.width/2,16,.26,-1);
  g.restore();
}
/* les façades : l'enduit qui vieillit, les coulures sous les corniches */
function mur(c,D){
  pixels(c,0,c.height,(p,i,x,y)=>{const X=x/D,Y=y/D;
    const n=fbm(X/22,Y/18,4),g=fbm(X/3,Y/3,2),coule=fbm(X/4,Y/55,3);
    mul(p,i,1+(n-.5)*.24+(g-.5)*.10-Math.max(0,coule-.62)*.45,(n-.5)*.05);});
  /* la tuile vernie et les vitres brillent, l'enduit reste mat */
  pbr(c,0,c.height,D,2.1,(x,y,r,v,b)=>b>r+8?.2:(r>v*1.45?.42:.82));
}
/* la mer : deux nappes de bruit raccordables qui glissent l'une sur l'autre */
const T=256,H=128;let nappes=null;
function nappe(dec,clair){const c=document.createElement('canvas');c.width=T;c.height=H;const g=c.getContext('2d'),d=g.createImageData(T,H),p=d.data;
  for(let y=0;y<H;y++)for(let x=0;x<T;x++){const n=fbm(x/32+dec,y/10.66+dec,4,8,12),r=1-Math.min(1,Math.abs(n-.5)*(clair?11:5)),i=(y*T+x)*4;
    p[i]=clair?205:6;p[i+1]=clair?246:44;p[i+2]=clair?250:74;p[i+3]=Math.round(r*r*(clair?105:80));}
  g.putImageData(d,0,0);return c}
/* LA MER DE LA GRANDE SORTIE (../mer.js, calculée par la puce graphique).
   ECH_MER règle la taille des vagues. Sans WebGL, les nappes reprennent. */
const ECH_MER=4;let large;
function mer(g,camX,camY,quai,fond,vw,pontons,demi,bout){
  nappes=nappes||[nappe(3.7,false),nappe(11.2,true)];
  const t=Date.now()/1000,y0=Math.round(quai+10-camY),y1=fond-camY;
  g.save();g.beginPath();g.rect(0,y0,vw,y1-y0);
  pontons.forEach(px=>g.rect(px-demi-camX,y0,demi*2,bout+2-camY-y0));      /* pas d'eau sur les pontons */
  g.clip('evenodd');
  if(large===undefined)large=(window.Mer&&window.Mer.creer())||null;
  if(large){const hh=y1-y0,img=large.rendre(camX*ECH_MER,(y0+camY)*ECH_MER,vw*ECH_MER,hh*ECH_MER,.9,t,0,0);
    if(img){g.imageSmoothingEnabled=true;g.drawImage(img,0,y0,vw,hh);
      g.globalCompositeOperation='screen';g.fillStyle='rgb(14,84,92)';g.fillRect(0,y0,vw,hh);   /* l'eau claire d'un port */
      g.restore();return;}}
  [[nappes[0],-7,1.5],[nappes[1],11,-.8]].forEach(([n,vx,vy])=>{
    const dx=-((((camX+t*vx)%T)+T)%T),dy=Math.round(Math.sin(t*.35*vy)*5);
    for(let x=dx;x<vw;x+=T)for(let y=y0-8+dy;y<y1;y+=H)g.drawImage(n,Math.round(x),y)});
  g.restore();
}
const crete=[];
/* LUMIÈRE VOLUMÉTRIQUE : deux faisceaux précalculés (bruit sur l'angle),
   ajoutés en lumière, qui respirent l'un contre l'autre ; puis l'ÉTALONNAGE. */
let fx=null;
function faisceaux(w,h,dec){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d'),d=g.createImageData(w,h),p=d.data;
  const ox=w*.2,oy=-h*.04,L=Math.hypot(w,h);                  /* la source, au bord haut */
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const a=Math.atan2(y-oy,x-ox),r=Math.hypot(x-ox,y-oy)/L,i=(y*w+x)*4;
    const n=fbm(a*9+dec,dec,3),rai=Math.pow(Math.max(0,Math.min(1,(n-.42)*3.4)),1.4);
    const cone=Math.max(0,1-Math.abs(a-1.05)/.75),loin=Math.pow(Math.max(0,1-r),1.3)*Math.min(1,r*7);
    const al=rai*cone*loin*(.85+h_(x,y)*.3);
    p[i]=255;p[i+1]=218;p[i+2]=150;p[i+3]=Math.round(Math.min(1,al)*150);}
  g.putImageData(d,0,0);return c}
const h_=h;
function lumiere(g,camX,camY,vw,vh){
  const w=Math.ceil(vw),hh=Math.ceil(vh);
  if(!fx||fx.w!==w||fx.h!==hh)fx={w,h:hh,a:faisceaux(w,hh,2.3),b:faisceaux(w,hh,17.9)};
  if(!g.canvas.dataset.etalon){g.canvas.dataset.etalon=1;g.canvas.style.filter='contrast(1.09) saturate(1.13) brightness(.98)';}
  const t=Date.now()/1000;
  g.save();g.imageSmoothingEnabled=true;
  g.globalCompositeOperation='lighter';
  g.globalAlpha=.44+.18*Math.sin(t*.45);g.drawImage(fx.a,0,0);
  g.globalAlpha=.38+.18*Math.sin(t*.31+2.4);g.drawImage(fx.b,Math.round(Math.sin(t*.12)*6),0);
  for(let i=0;i<26;i++){                                       /* la poussière dans la lumière */
    const x=(((h_(i,1)*w*1.4+t*(2+h_(i,2)*4)-camX*.6)%w)+w)%w, y=(h_(i,3)*hh*.8+Math.sin(t*.6+i)*6+hh*.05);
    g.globalAlpha=Math.max(0,Math.sin(t*1.1+i*2.1))*.55;g.fillStyle='#ffe8b0';g.fillRect(x,y,.7,.7);}
  /* étalonnage : hautes lumières dorées, ombres bleu canard, bords retenus */
  g.globalCompositeOperation='soft-light';g.globalAlpha=1;
  let d=g.createLinearGradient(0,0,w*.6,hh);
  d.addColorStop(0,'rgba(255,170,70,.42)');d.addColorStop(.5,'rgba(255,200,140,.12)');d.addColorStop(1,'rgba(30,110,140,.3)');
  g.fillStyle=d;g.fillRect(0,0,w,hh);
  g.globalCompositeOperation='multiply';
  d=g.createRadialGradient(w/2,hh*.46,Math.min(w,hh)*.42,w/2,hh*.46,Math.hypot(w,hh)*.6);
  d.addColorStop(0,'rgba(255,255,255,1)');d.addColorStop(1,'rgba(150,140,175,1)');
  g.fillStyle=d;g.fillRect(0,0,w,hh);
  g.restore();
}
window.BRUIT={sol,mur,mer,crete,ombre,contacts,lumiere};
})();
