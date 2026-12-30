/* Le marin : le personnage jouable vu de côté. Tout est dessiné ici ; seules les deux mains sont des images sculptées.
   Il est peint une fois selon les choix (images d'attente et de marche), puis seulement posé à l'écran. */
window.Marin8=(function(){
'use strict';
const PEAUX=['#d4936b','#e0a078','#c98560','#9a5c40','#6e3f2c'];
const YEUX=['#3f7a7c','#4a86b0','#6a4424','#5a7a34','#6a7a88'];
const POILS=['#eae4d8','#c0582a','#3a2430','#7a4a32','#d8a850','#9a96a0'];
const HAUTS=[['#efe2c4','#c9685c','#5c8c7c','#2e4066'],['#b84a38','#4a6a9a','#6a8a4a','#c89a3a'],['#e9ae24','#b8362c','#2c6a58','#34588c'],['#2c6466','#7a2c3a','#d8caa8','#2c4066']];
const RAYURES=['#263f6a','#a83a30','#1f5a4a','#2e4066'];
const PANTS=['#3f5b69','#34465e','#6e5a46','#d0662a','#34383e'],BOTTES=['#35544a','#a63a34','#2e3a52','#2a3038','#d8a22a'],CHAPS=['#cc5138','#23365c','#efb83c','#347a64','#3a404a'];
/* mêmes rubriques que le personnage enregistré : rien à convertir */
const NB={pe:5,vi:4,ne:4,ye:5,bo:4,ag:2,ci:2,ch:5,po:6,ba:4,so:2,cv:5,cc:5,ha:4,hc:4,att:3,pa:5,bt:5,am:4,ca:4,pi:2,ta:2};
const DEF={pe:0,vi:0,ne:0,ye:0,bo:0,ag:1,ci:0,ch:2,po:3,ba:3,so:1,cv:1,cc:0,ha:0,hc:0,att:2,pa:0,bt:0,am:0,ca:0,pi:0,ta:1};
const normal=c=>{const o=Object.assign({},DEF);for(const k in NB){const v=c&&c[k];if(Number.isInteger(v)&&v>=0&&v<NB[k])o[k]=v}return o};
function hasard(){const o={};for(const k in NB)o[k]=Math.random()*NB[k]|0;o.pi=Math.random()<.2?1:0;o.att=Math.random()<.25?1:2;o.am=0;return o}
/* l'ancienne description, pour les petits personnages des autres écrans */
function ancien(choix){const c=normal(choix);return{
  peau:[3,2,4,5,6][c.pe],cheveux:[7,10,0,3,5,8][c.po],coiffe:[1,1,0,16,12][c.ch],barbe:[0,1,8,5][c.ba],
  haut:[8,2,0,3][c.ha],veste:c.ha===0?RAYURES[c.hc]:HAUTS[c.ha][c.hc],pantalon:PANTS[c.pa],chaussures:BOTTES[c.bt],chapeau:[0,3,1,5,2][c.cv]}}

const TAU=Math.PI*2,E=9,SOL=0,L='#1d1018',N=32;
const FILTRE=(()=>{const x=document.createElement('canvas').getContext('2d');if(!('filter' in x))return false;x.filter='blur(2px)';return x.filter==='blur(2px)'})();
const essai=document.createElement('canvas').getContext('2d');
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
let g=essai,C=null,FW=10,FH=10,MAINS=[],CHEV=[];
const rvb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
const hex=a=>'#'+a.map(v=>Math.max(0,Math.min(255,Math.round(v))).toString(16).padStart(2,'0')).join('');
const ombre=(h,k)=>hex(rvb(h).map(v=>v*k)),clair=(h,k)=>hex(rvb(h).map(v=>v+(255-v)*k));
/* flou d'une image ; les navigateurs sans filtre passent par une réduction */
let petit=null;
function flouImg(dst,src,px,dx=0,dy=0){
  if(FILTRE){dst.filter=`blur(${px}px)`;dst.drawImage(src,dx,dy);dst.filter='none';return}
  const r=Math.max(1,px*.9),w=Math.max(1,Math.round(src.width/r)),h=Math.max(1,Math.round(src.height/r));
  petit=petit||toile(1,1);petit.width=w;petit.height=h;petit.getContext('2d').drawImage(src,0,0,w,h);dst.imageSmoothingQuality='high';dst.drawImage(petit,dx,dy,src.width,src.height)}
/* la peau choisie : la peinture d'origine, multipliée */
function teintePeau(cv,peau){const k=rvb(peau).map((v,i)=>v/[217,153,111][i]),x=cv.getContext('2d'),d=x.getImageData(0,0,cv.width,cv.height),p=d.data;
  for(let i=0;i<p.length;i+=4)if(p[i+3]){p[i]=p[i]*k[0];p[i+1]=p[i+1]*k[1];p[i+2]=p[i+2]*k[2]}x.putImageData(d,0,0);return cv}
/* les poils : on garde le clair-obscur, on change la couleur */
function teintePoils(cv,col){const c=rvb(col),x=cv.getContext('2d'),d=x.getImageData(0,0,cv.width,cv.height),p=d.data;
  for(let i=0;i<p.length;i+=4)if(p[i+3]){const k=Math.min(1.3,.28+.62*(.3*p[i]+.59*p[i+1]+.11*p[i+2])/46);p[i]=c[0]*k;p[i+1]=c[1]*k;p[i+2]=c[2]*k}x.putImageData(d,0,0);return cv}
function carreaux(x0,y0,w,h){
  g.fillStyle='rgba(24,8,28,.30)';for(let x=Math.ceil(x0/21)*21;x<x0+w;x+=21)g.fillRect(x,y0,8,h);for(let y=Math.ceil(y0/21)*21;y<y0+h;y+=21)g.fillRect(x0,y,w,8);
  g.fillStyle='rgba(255,236,200,.38)';for(let x=Math.ceil(x0/21)*21;x<x0+w;x+=21)g.fillRect(x+14,y0,1.3,h);for(let y=Math.ceil(y0/21)*21;y<y0+h;y+=21)g.fillRect(x0,y+14,w,1.3)}
function mainPeinte(loin){const m=MAINS[loin?1:0];if(m){g.imageSmoothingQuality='high';g.drawImage(m,-27,-10.8,540/9,675/9)}}
/* courbe douce fermée par les points ; un 3e terme = angle vif */
function forme(p){const n=p.length,d=new Path2D();d.moveTo(p[0][0],p[0][1]);for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],q=p[(i+1)%n],e=p[(i+2)%n];const k1=b[2]?0:1/6,k2=q[2]?0:1/6;
  d.bezierCurveTo(b[0]+(q[0]-a[0])*k1,b[1]+(q[1]-a[1])*k1,q[0]-(e[0]-b[0])*k2,q[1]-(e[1]-b[1])*k2,q[0],q[1])}d.closePath();return d}
/* volume : ombre sur le bord arrière, lumière sur le bord avant */
function vol(p,fond,o={}){g.fillStyle=fond;g.fill(p);g.save();g.clip(p);
  if(o.motif)o.motif();
  const bord=(dx,dy,col,flou)=>{const i=new Path2D();i.rect(-900,-900,2200,2200);i.addPath(p,new DOMMatrix().translate(dx,dy));g.filter=flou?`blur(${flou}px)`:'none';g.fillStyle=col;g.fill(i,'evenodd');g.filter='none'};
  bord(o.o||13,-2,'rgba(48,12,58,.46)',4);bord(-(o.l||7),2,'rgba(255,190,130,.30)',3);g.restore();
  if(!o.sans){g.strokeStyle='rgba(29,16,24,.22)';g.lineWidth=1;g.lineJoin='round';g.stroke(p)}}
const trait=(d,col,w,a=1)=>{g.save();g.globalAlpha=a;g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d));g.restore()};
const rond=(x,y,rx,ry,col,an=0)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,rx,ry,an,0,TAU);g.fill()};
/* un os habillé : largeurs [position, devant, derrière] le long de a → b */
function os(a,b,prof){const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),ux=dx/l,uy=dy/l,nx=uy,ny=-ux;
  const P=(u,w)=>[a[0]+ux*l*u+nx*w,a[1]+uy*l*u+ny*w];return forme([...prof.map(([u,f])=>P(u,f)),...prof.slice().reverse().map(([u,,d])=>P(u,-d))])}
function repere(a,b){return[Math.atan2(b[0]-a[0],b[1]-a[1]),Math.hypot(b[0]-a[0],b[1]-a[1])]}
let ASSIS=null;
function genou(h,f,a,b){const dx=f[0]-h[0],dy=f[1]-h[1],d=Math.min(a+b-.5,Math.hypot(dx,dy)),t=Math.atan2(dy,dx),al=Math.acos((a*a+d*d-b*b)/(2*a*d));return[h[0]+a*Math.cos(t-al),h[1]+a*Math.sin(t-al)]}
const S=150,DUTY=.6,PAS=S/DUTY;
function pied(p){p=(p%1+1)%1;if(p<DUTY)return{x:S/2-S*p/DUTY,y:0,a:p<.08?-.28*(1-p/.08):p>.44?(p-.44)*3.1:0};
  const u=(p-DUTY)/(1-DUTY),e=u*u*(3-2*u);return{x:-S/2+S*e,y:-34*Math.sin(Math.PI*u)-6*(1-u)*Math.sin(Math.PI*u),a:.5*(1-u)**2+.5*Math.sin(Math.PI*u)*(1-u)-.28*u*u}}
const PEAU='#d9996f',PEAU2='#a86a55';
/* un pli de tissu : un creux sombre bordé d'une arête claire, sans trait */
function pli(d,w=4,f=1){g.save();g.filter='blur('+(w*.34*f)+'px)';g.lineCap='round';const p=new Path2D(d);g.strokeStyle='rgba(16,8,30,.42)';g.lineWidth=w;g.stroke(p);g.translate(w*.5,-w*.55);g.strokeStyle='rgba(255,220,196,.20)';g.lineWidth=w*.7;g.stroke(p);g.restore()}
/* un pli : une lame effilée, un creux d'un côté, une arête éclairée de l'autre */
function lame(a,c,b,w,fort=1){const M=g.getTransform(),k=Math.hypot(M.a,M.b),dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1;let nx=-dy/l,ny=dx/l;if(ny<0){nx=-nx;ny=-ny}
  const face=(u,v,col)=>{g.fillStyle=col;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(c[0]+nx*w*u,c[1]+ny*w*u,...b);g.quadraticCurveTo(c[0]+nx*w*v,c[1]+ny*w*v,...a);g.fill()};
  g.save();g.filter=`blur(${w*.17*k}px)`;face(.05,1.25,`rgba(14,8,34,${.46*fort})`);face(.1,-1,`rgba(255,234,214,${.25*fort})`);g.restore()}
const lueur=(x,y,rx,ry,col)=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,col);q.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=q;g.beginPath();g.arc(0,0,rx,0,TAU);g.fill();g.restore()};
const place=(p,m)=>{const q=new Path2D();q.addPath(p,m);return q};
const semis=(x0,y0,w,h,nb,col)=>{let n=9;const al=()=>(n=(n*16807)%2147483647)/2147483647;g.fillStyle=col;for(let i=0;i<nb;i++)g.fillRect(x0+al()*w,y0+al()*h,1.1,1.1)};
const PT=pts=>forme(pts);
const ARR=PT([[-14,-34,1],[13,-34,1],[15,-17],[18,-5],[26,2],[32,7],[31,16,1],[-19,16,1],[-20.5,6],[-16,-9]]);
const AVT=PT([[18,1,1],[30,4],[40,6.5],[47,10.5],[48,15],[45,17,1],[18,17,1]]);
const SEM=PT([[-21.5,13.5,1],[30,13.5,1],[30,20,1],[8,20,1],[3,17.5],[-3,18.5],[-6,22,1],[-20,22,1],[-22,18]]);
const SEMA=PT([[21,13.5,1],[48,13,1],[50,16],[46,19.5],[36,21],[21,20.5,1]]);
/* les pièces d'un même vêtement fondues en une silhouette, ombrée d'un seul tenant */
const CV=[];
const FC=[0,1,2].map(()=>document.createElement('canvas')),FX=FC.map(c=>c.getContext('2d',{willReadFrequently:true}));
const MINI=document.createElement('canvas'),MX=MINI.getContext('2d',{willReadFrequently:true});
/* le rectangle qu'occupent des formes, repéré au huitième : le reste de la toile n'a rien à calculer */
function cadre(formes,M,marge){
  const w=(FW+7)>>3,h=(FH+7)>>3;if(MINI.width!==w||MINI.height!==h){MINI.width=w;MINI.height=h}
  MX.setTransform(1,0,0,1,0,0);MX.clearRect(0,0,w,h);MX.setTransform(M.a/8,M.b/8,M.c/8,M.d/8,M.e/8,M.f/8);MX.fillStyle='#000';for(const f of formes)MX.fill(f);
  const d=MX.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
  for(let y=0,i=3;y<h;y++)for(let x=0;x<w;x++,i+=4)if(d[i]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
  if(x1<0)return null;
  const rx=Math.max(0,x0*8-marge),ry=Math.max(0,y0*8-marge),rw=Math.ceil((Math.min(FW,(x1+1)*8+marge)-rx)/16)*16,rh=Math.ceil((Math.min(FH,(y1+1)*8+marge)-ry)/16)*16;
  for(const c of FC)if(c.width!==rw||c.height!==rh){c.width=rw;c.height=rh}
  return[rx,ry,rw,rh,new DOMMatrix([M.a,M.b,M.c,M.d,M.e-rx,M.f-ry])];
}
function fusion(formes,fond,o={}){
  const cible=g,M0=g.getTransform(),k=Math.hypot(M0.a,M0.b),R=cadre(formes,M0,Math.ceil(8*k+10));if(!R)return;
  const[rx,ry,rw,rh,M]=R,[a,b,s]=FX;
  const net=c=>{c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.filter='none';c.globalAlpha=1;c.clearRect(0,0,rw,rh)};
  net(s);s.setTransform(M);s.fillStyle='#000';for(const f of formes)s.fill(f);
  net(a);flouImg(a,FC[2],(o.lie??3.5)*k);
  const d=a.getImageData(0,0,rw,rh),p=d.data,G=Math.max(3.2,(o.lie??3.5)*k*1.1);for(let i=3;i<p.length;i+=4){const v=(p[i]-122)*G+128;p[i]=v<0?0:v>255?255:v}a.putImageData(d,0,0);
  net(b);b.fillStyle=fond;b.fillRect(0,0,rw,rh);
  if(o.motif){b.setTransform(M);g=b;o.motif();g=cible;b.setTransform(1,0,0,1,0,0)}
  b.globalCompositeOperation='destination-in';b.drawImage(FC[0],0,0);
  if(o.degrade){const[x0,y0,x1,y1]=o.degrade,X=(x,y)=>M.a*x+M.c*y+M.e,Y=(x,y)=>M.b*x+M.d*y+M.f,q=b.createLinearGradient(X(x0,y0),Y(x0,y0),X(x1,y1),Y(x1,y1));q.addColorStop(0,'#0000');q.addColorStop(1,'#000');b.fillStyle=q;b.fillRect(0,0,rw,rh)}
  const efface=()=>{if(!o.fondu)return;const[x,y,r]=o.fondu,cx=M.a*x+M.c*y+M.e,cy=M.b*x+M.d*y+M.f,q=s.createRadialGradient(cx,cy,r*k*.35,cx,cy,r*k);q.addColorStop(0,'#000');q.addColorStop(1,'#0000');s.globalCompositeOperation='destination-out';s.fillStyle=q;s.fillRect(0,0,rw,rh)};
  const bord=(dx,dy,col,flou)=>{net(s);s.drawImage(FC[0],0,0);s.globalCompositeOperation='destination-out';s.drawImage(FC[0],dx*k,dy*k);s.globalCompositeOperation='source-in';s.fillStyle=col;s.fillRect(0,0,rw,rh);efface();
    b.globalCompositeOperation='source-atop';flouImg(b,FC[2],flou*k)};
  bord(o.o??13,-2,'rgba(48,12,44,.34)',5);bord(-(o.l??7),2,'rgba(255,200,160,.10)',4);
  cible.save();cible.setTransform(1,0,0,1,0,0);
  if(o.ombre){net(s);s.drawImage(FC[0],0,0);s.globalCompositeOperation='source-in';s.fillStyle='#220c36';s.fillRect(0,0,rw,rh);efface();
    cible.globalCompositeOperation='source-atop';cible.globalAlpha=o.ombre;flouImg(cible,FC[2],5*k,rx-6*k,ry+3*k);cible.globalAlpha=1;cible.globalCompositeOperation='source-over'}
  cible.drawImage(FC[1],rx,ry);cible.restore();
}
function botte(f,F,plie,loin){
  const Mb=new DOMMatrix().translate(F[0],F[1]).rotate(f.a*180/Math.PI).translate(0,-2).scale(1.1,1.1),Mo=Mb.translate(24,17).rotate(-plie*180/Math.PI).translate(-24,-17);
  const pied_=(fn,av)=>{g.save();g.translate(...F);g.rotate(f.a);g.translate(0,-2);g.scale(1.1,1.1);if(av){g.translate(24,17);g.rotate(-plie);g.translate(-24,-17)}fn();g.restore()};
  const pt=(d,c,w,tirets)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.setLineDash(tirets||[]);g.stroke(new Path2D(d));g.setLineDash([])};
  fusion([place(ARR,Mb),place(AVT,Mo)],loin?ombre(C.bottes,.55):C.bottes,{o:10,l:6,lie:1.2,motif:()=>{
    pied_(()=>{
      g.fillStyle=ombre(C.bottes,loin?.34:.58);g.fill(forme([[-18,-27,1],[0,-23],[14,-28,1],[14,-19,1],[0,-15],[-18,-19,1]]));   /* col rembourré */
      pt('M-17,-18 Q0,-13 15,-18','#e8b878',.7,[2,2]);
      pt('M-20,3 Q-7,1 -5,15','#3a2114',1.4);pt('M-18,5 Q-9,4 -7.5,15','#e8b878',.7,[2,2]);                                      /* contrefort */
      g.fillStyle=ombre(C.bottes,loin?.45:.76);g.fill(forme([[6,-18,1],[16,-16],[19,-5],[30,4],[25,9],[12,-2],[4,-14]]));             /* la languette */
      pt('M4,-14 Q9,0 25,10','#2a170d',1.2);pt('M6,-13 Q11,-1 25,7','#e8b878',.6,[2,2]);
      for(const[x,y]of[[9,-13],[12,-7],[16,-2],[22,2]]){pt(`M${x-3},${y+2} L${x+6},${y-1}`,'#21130c',2.2);pt(`M${x-2},${y+1.2} L${x+5},${y-1}`,'#9a6b48',.6);rond(x-3,y+2,1.5,1.5,'#e3b56c')}
      pt('M24,5 Q27,8 26,13 M28,7 Q30,9 29.5,12','rgba(40,18,10,.55)',.9);});                                                     /* plis de marche */
    pied_(()=>{pt('M33,4.5 Q29.5,10 31,16','#3a2114',1.3);pt('M35.5,5.5 Q32.5,10 33.5,15','#e8b878',.6,[2,2]);
      g.filter='blur(3px)';rond(40,9,6,2.4,'rgba(255,220,180,.5)',.25);g.filter='none'},true)}});
  fusion([place(SEM,Mb),place(SEMA,Mo)],loin?'#171013':'#2b1c1e',{o:4,l:3,lie:1,motif:()=>{
    const semelle=()=>{pt('M-22,15.2 L50,15.2',loin?'#7a5a3c':'#c89460',1.5);pt('M-21,15.2 L49,15.2','#3a2418',1,[1,2.4]);
      for(let x=-19;x<49;x+=6){g.fillStyle='#0d0809';g.fillRect(x,19.6,2.6,3)}};
    g.save();g.clip(place(PT([[-24,10,1],[26,10,1],[26,25,1],[-24,25,1]]),Mb));pied_(semelle);g.restore();g.save();g.clip(place(PT([[24,10,1],[52,10,1],[52,25,1],[24,25,1]]),Mo));pied_(semelle,true);g.restore()}});
}
function jambe(t,x,hy,loin,bassin,repos){
  const bat=ASSIS!==null?Math.sin((ASSIS+(loin?.45:0))*TAU):0,f=ASSIS!==null?{x:0,y:0,a:.16+.08*bat}:repos?{x:loin?-30:22,y:0,a:0}:pied(t),F=ASSIS!==null?[x+(loin?124:140)+9*bat,hy+(loin?118:123)-2*bat]:[x+f.x,SOL-22+f.y-Math.max(0,f.a)*15],h=[x+(loin?-4:3),hy],k=genou(h,F,ASSIS===null&&repos?124.8:130,ASSIS===null&&repos?124.2:126);
  const ph=(t%1+1)%1,plie=repos?0:ph<DUTY?Math.max(0,f.a):.5*Math.max(0,1-(ph-DUTY)/(1-DUTY)*3);
  botte(f,F,plie,loin);
  /* le pantalon suit une seule courbe de la hanche à la cheville */
  const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
  const dF=Math.hypot(F[0]-k[0],F[1]-k[1]),F2=lerp(F,k,7/dF),H0=lerp(h,k,-.06),P1=lerp(h,k,.76),P2=lerp(k,F2,.24),axe=[];
  for(let i=0;i<14;i++)axe.push(lerp(H0,P1,i/14));
  for(let i=0;i<14;i++){const u=i/14;axe.push(lerp(lerp(P1,k,u),lerp(k,P2,u),u))}
  for(let i=0;i<=14;i++)axe.push(lerp(P2,F2,i/14));
  const long=[0];for(let i=1;i<axe.length;i++)long.push(long[i-1]+Math.hypot(axe[i][0]-axe[i-1][0],axe[i][1]-axe[i-1][1]));
  const Lt=long[long.length-1];
  const q=(s,w)=>{const d=Math.max(0,Math.min(1,s))*Lt;let i=1;while(i<axe.length-1&&long[i]<d)i++;
    const a=axe[Math.max(0,i-2)],b=axe[Math.min(axe.length-1,i+1)],p=lerp(axe[i-1],axe[i],(d-long[i-1])/((long[i]-long[i-1])||1)),l=Math.hypot(b[0]-a[0],b[1]-a[1]);
    return[p[0]+(b[1]-a[1])/l*w,p[1]-(b[0]-a[0])/l*w]};
  const T=[[0,22,23],[.09,27,27],[.21,26,25],[.35,23.5,22.5],[.47,21.5,20.5],[.55,21,21],[.66,20,22.5],[.77,19.5,21.5],[.88,20,20],[.95,21.5,21.5],[1,21,21]];
  const contour=forme([...T.map(([s,a],i)=>i==T.length-1?[...q(s-.02,a),1]:q(s,a)),...T.slice().reverse().map(([s,,d],i)=>i==0?[...q(s,-d),1]:q(s,-d))]);
  const formes=[contour];if(bassin)formes.push(bassin);
  const flex=Math.abs(Math.atan2((k[0]-h[0])*(F[1]-k[1])-(k[1]-h[1])*(F[0]-k[0]),(k[0]-h[0])*(F[0]-k[0])+(k[1]-h[1])*(F[1]-k[1])));
  const pl=(a,b,c,w,al=1)=>{g.save();g.globalAlpha=al*.6;w*=.75;pli(`M${q(...a)} Q${q(...b)} ${q(...c)}`,w);g.restore()};
  const fil=(pts,c,w,tirets)=>{g.strokeStyle=c;g.lineWidth=w;g.setLineDash(tirets||[]);g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();g.setLineDash([])};
  fusion(formes,loin?ombre(C.pantalon,.62):C.pantalon,{o:15,l:8,lie:2.5,ombre:loin?0:.5,motif:()=>{
    semis(x-120,hy-40,240,300,2600,'rgba(180,200,240,.09)');
    const suite=(s0,s1,w)=>Array.from({length:30},(_,i)=>q(s0+(s1-s0)*i/29,w));
    fil(suite(.06,.99,-3),'rgba(14,18,34,.55)',1.4);fil(suite(.06,.99,-.6),'rgba(190,205,240,.30)',.8,[3,2.5]);          /* couture de côté */
    lueur(...q(.24,9),15,40,'rgba(196,214,244,.20)');lueur(...q(.52,11),11,24,'rgba(196,214,244,.22)');lueur(...q(.78,8),9,40,'rgba(196,214,244,.14)');
    lueur(...q(.3,-22),14,52,'rgba(10,10,30,.30)');lueur(...q(.8,-20),12,48,'rgba(10,10,30,.28)');
    g.strokeStyle='rgba(200,218,246,.075)';g.lineWidth=.9;g.beginPath();for(let v=-300;v<240;v+=3.6){g.moveTo(x-130,hy-40+v);g.lineTo(x+170,hy+260+v)}g.stroke();
    const li=(a,b,c,w,f)=>lame(q(...a),q(...b),q(...c),w,f);
    li([.08,4],[.17,12],[.13,27],6,.8);li([.12,-2],[.23,10],[.22,24],5,.6);
    li([.42,-21],[.50,-6],[.45,12],6,Math.min(1,.55+flex));li([.56,-20],[.52,0],[.60,18],6,.7);li([.64,16],[.72,6],[.84,-12],5,.55);
    li([.84,-20],[.875,0],[.85,20],6,.9);li([.90,-21],[.935,0],[.905,21],6,1);li([.955,-20],[.978,-2],[.945,21],5,.9);
    pl([.1,-2],[.2,12],[.16,26],4);                                                    /* plis de l'aine */
    const c=Math.min(1,flex*1.5);pl([.44,-20],[.5,-6],[.47,9],4.5,c);pl([.54,-19],[.52,-4],[.57,10],3.5,c);  /* creux du genou */
    
    pl([.89,17],[.93,2],[.88,-15],3.5);pl([.96,-17],[.945,-2],[.975,16],3);                                               /* cassure sur la botte */
    fil(suite(.982,.982,0),'#0000',1);fil(Array.from({length:12},(_,i)=>q(.978,-17+i*35/11)),'rgba(12,16,30,.65)',1.5);
    fil(Array.from({length:12},(_,i)=>q(.962,-17+i*35/11)),'rgba(190,205,240,.3)',.8,[3,2.5]);
    /* la poche plaquée sur la cuisse */
    const po=[q(.27,-13),q(.27,9),q(.395,8),q(.41,-3),q(.395,-13)];g.fillStyle='rgba(20,26,48,.20)';g.beginPath();po.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();
    fil([...po,po[0]],'rgba(14,18,34,.55)',1.3);fil([q(.305,-13),q(.318,-2),q(.305,9)],'rgba(14,18,34,.6)',1.5);fil([q(.29,-11),q(.3,-2),q(.29,7)],'rgba(190,205,240,.35)',.8,[3,2.5]);rond(...q(.308,-2),1.7,1.7,'#d9ad66');
    if(bassin){g.save();g.translate(x,hy);g.rotate(.06);const pk=new Path2D('M-31,1 L-12,-1 L-11,19 L-21,27 L-31,19 Z');g.strokeStyle='rgba(14,18,34,.55)';g.lineWidth=1.3;g.stroke(pk);g.setLineDash([3,2.5]);g.strokeStyle='rgba(190,205,240,.3)';g.lineWidth=.8;g.translate(0,3);g.stroke(new Path2D('M-29,1 L-13,0'));g.setLineDash([]);g.restore()}
  }});
}
function bras(t,ep,loin,repos){
  let a=ASSIS!==null?(loin?.52:.34):repos?(loin?-.1:.09):-Math.cos(t*TAU)*.42+.03,b=ASSIS!==null?(loin?1.72:1.48):repos?a+(loin?.14:.24):a+.22+.34*Math.max(0,a)+.06*Math.sin(t*TAU);
  let e=[ep[0]+Math.sin(a)*92,ep[1]+Math.cos(a)*92],m=[e[0]+Math.sin(b)*80,e[1]+Math.cos(b)*80];
  const poche=repos&&!loin&&ASSIS===null,hx=ep[0]+8,hh=ep[1]+143;   /* la hanche, sous l'épaule */
  if(poche){a=-.52;e=[ep[0]+Math.sin(a)*88,ep[1]+Math.cos(a)*88];m=[hx+8,hh-17];b=Math.atan2(m[0]-e[0],m[1]-e[1])}
  if(!C.longues)fusion([os(e,m,[[-.12,14,14],[.16,19,19],[.38,17,15],[.72,11,10],[.94,9,9.2],[1.04,8.6,8.8]])],loin?ombre(C.peau,.76):C.peau,{o:8,l:4,lie:2.5,motif:()=>{
    /* même grain de peau que la main : marbrures, pores, tendons et poils */
    g.save();g.translate(...e);g.rotate(-b);let n=13;const al=()=>(n=(n*16807)%2147483647)/2147483647;
    g.filter='blur(3px)';for(let i=0;i<26;i++)rond(-14+al()*28,al()*84,2+al()*4,3+al()*6,i%2?'rgba(180,70,56,.13)':'rgba(255,208,160,.14)');
    g.filter='blur(1.2px)';trait('M-1,46 Q1,62 -2,82 M4,52 Q4,66 3,82','rgba(96,34,36,.5)',1.6,.35);trait('M1.5,48 Q3,64 1,82','rgba(255,214,176,.6)',1.4,.45);g.filter='none';
    for(let i=0;i<900;i++){g.fillStyle=i%2?'rgba(110,44,36,.17)':'rgba(255,224,200,.15)';g.fillRect(-18+al()*36,-10+al()*100,.6,.6)}
    for(let i=0;i<70;i++){const x=-13+al()*18,y=6+al()*62;trait(`M${x},${y} q${-.5-al()*.8},${.9+al()*.5} ${-1-al()},${1.6+al()}`,'#5a3224',.18,.4)}
    g.restore();
    if(!loin&&C.tatouage){g.save();g.translate((e[0]+m[0])/2,(e[1]+m[1])/2);g.rotate(-b);trait('M-2,-9 v16 M-7,3 q5,9 10,0 M-5,-6 h7','#2c3f57',1.5,.55);rond(-2,-12,2.3,2.3,'#2c3f5788');g.restore()}}});
  const main_=()=>{g.save();if(poche){const q=new Path2D();q.moveTo(hx-60,hh-200);q.lineTo(hx+90,hh-200);q.lineTo(hx+90,hh+20);q.lineTo(hx-60,hh-8);q.closePath();g.clip(q)}
    g.translate(...m);g.rotate(poche?-.3:-b+(ASSIS!==null?.62:.06));mainPeinte(loin);g.restore()};
  if(!poche)main_();
  const[an]=repere(ep,e),[bn]=repere(e,m);
  const revers=os(ep,e,[[.8,16,16],[.9,17,17],[1.01,15,15]]),manche=loin?ombre(C.couleur,.72):C.couleur;
  if(C.longues){
    /* manche longue : devant, tout le bras est une seule pièce qui naît dans l'épaule */
    const avantBras=os(e,m,[[-.02,15,15],[.18,17,17],[.45,15,15],[.76,11.5,11.5],[.96,10.5,10.5],[1.06,10.8,10.8]]);
    const pieces=loin?[avantBras]:[os(ep,e,[[-.05,12,14],[.14,18.5,18.5],[.34,20,19],[.58,18.5,17.5],[.82,16,16],[1,15,15]]),avantBras];
    fusion(pieces,manche,{o:9,l:4,lie:3,degrade:loin?null:[ep[0]+(e[0]-ep[0])*(poche?.02:.12),ep[1]+(e[1]-ep[1])*(poche?.02:.12),ep[0]+(e[0]-ep[0])*(poche?.3:.55),ep[1]+(e[1]-ep[1])*(poche?.3:.55)],motif:()=>{
      g.save();g.translate(...ep);g.rotate(-an);if(C.haut===1)carreaux(-70,-20,140,230);g.restore();
      g.save();g.translate(...e);g.rotate(-bn);
      if(C.haut===2){g.fillStyle='rgba(225,232,240,.75)';g.fillRect(-30,50,60,6)}
      if(C.haut===3){g.strokeStyle='rgba(20,6,24,.35)';g.lineWidth=1.6;for(let y=68;y<86;y+=3){g.beginPath();g.moveTo(-14,y);g.lineTo(14,y);g.stroke()}}
      trait('M-11,72 Q0,76 11,72','#1c0c24',1.4,.55);trait('M-13,-6 Q-2,4 8,-2','#1c0c24',1.6,.3);g.restore()}});
    g.save();g.translate(...m);g.rotate(-b+.06);trait('M-10,-3 Q0,0 10,-3','#1c0c24',2.2,.5);g.restore();
  }
  const poche_=()=>{main_();g.save();g.translate(hx,hh);g.lineCap='round';g.strokeStyle='rgba(14,18,34,.8)';g.lineWidth=2.4;g.beginPath();g.moveTo(-6,1);g.quadraticCurveTo(8,5,25,11);g.stroke();
    g.strokeStyle='rgba(196,212,244,.55)';g.lineWidth=.9;g.setLineDash([3,2.5]);g.beginPath();g.moveTo(-6,5);g.quadraticCurveTo(8,9,24,15);g.stroke();g.setLineDash([]);g.restore()};
  if(!loin){if(poche)poche_();if(!C.longues)fusion([revers],C.couleurBase,{o:8,l:4,lie:2,motif:()=>{g.save();g.translate(...ep);g.rotate(-an);if(C.haut===1)carreaux(-30,60,60,50);lame([-18,70],[0,76],[18,68],5,.9);lame([-18,81],[0,87],[18,80],5,.8);trait('M-18,83 Q0,87 18,83','#3a1a3a',1,.4);g.restore()}});return}
  fusion([os(ep,e,[[-.1,13,17],[.08,21,21],[.3,21,20],[.55,19,18],[.8,16,16],[.97,15,15]]),revers],ombre(C.couleurBase,.74),
    {o:11,l:5,lie:2.5,motif:()=>{g.save();g.translate(...ep);g.rotate(-an*.75);if(C.haut===0){g.fillStyle=ombre(C.raie,.7);for(let y=-38;y<72;y+=15)g.fillRect(-60,y+3.7,120,6.5)}if(C.haut===1)carreaux(-60,-40,120,130);g.restore()}});
}
/* le modelé du bras sur le haut : rien à l'épaule, il n'apparaît que sous l'aisselle */
function modele(A,y0,y1){
  const M0=g.getTransform(),k=Math.hypot(M0.a,M0.b),R=cadre([A],M0,Math.ceil(12*k+10));if(!R)return;
  const[rx,ry,rw,rh,M]=R,[a,b,s]=FX;
  const net=c=>{c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.filter='none';c.clearRect(0,0,rw,rh)};
  const Y=y=>M.d*y+M.f;
  const pose=(c,cv,alpha)=>{const q=c.createLinearGradient(0,Y(y0),0,Y(y1));q.addColorStop(0,'#0000');q.addColorStop(1,'#000');c.globalCompositeOperation='destination-in';c.fillStyle=q;c.fillRect(0,0,rw,rh);
    g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';g.globalAlpha=alpha;g.drawImage(cv,rx,ry);g.restore()};
  const teinte=(c,col)=>{c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,rw,rh)};
  net(s);s.setTransform(M);s.fillStyle='#000';s.fill(A);s.setTransform(1,0,0,1,0,0);
  /* l'ombre que le bras porte sur les côtes, des deux côtés */
  net(a);flouImg(a,FC[2],3.5*k,-2.5*k,1.5*k);flouImg(a,FC[2],3.5*k,2*k,0);a.globalCompositeOperation='destination-out';a.drawImage(FC[2],0,0);teinte(a,'#1c0830');pose(a,FC[0],.85);
  /* le volume du bras lui-même */
  const bord=(dx,dy,col,flou,al)=>{net(b);b.drawImage(FC[2],0,0);b.globalCompositeOperation='destination-out';b.drawImage(FC[2],dx*k,dy*k);teinte(b,col);
    net(a);flouImg(a,FC[1],flou*k);a.globalCompositeOperation='destination-in';a.drawImage(FC[2],0,0);pose(a,FC[0],al)};
  bord(11,-2,'#2c0c30',3,.45);bord(-8,2,'#fff0dc',3,.18);
}

/* une toile de tête : 9 px par unité, origine au milieu du crâne */
function toileTete(peindre){
  const E=9,OX=500,OY=580,cv=document.createElement('canvas');cv.width=920;cv.height=1160;const h=cv.getContext('2d');
  h.setTransform(E,0,0,E,OX,OY);
  let n=977;const al=()=>(n=(n*16807)%2147483647)/2147483647,entre=(a,b)=>a+al()*(b-a);
  let flou=u=>h.filter=u?`blur(${u*E}px)`:'none';
  /* tache douce, limitée à la forme courante */
  let tache=(x,y,rx,ry,col,f=2,an=0)=>{flou(f);h.fillStyle=col;h.beginPath();h.ellipse(x,y,rx,ry,an,0,TAU);h.fill();flou(0)};
  let ligne=(d,col,w,f=0)=>{flou(f);h.strokeStyle=col;h.lineWidth=w;h.lineCap='round';h.lineJoin='round';h.stroke(new Path2D(d));flou(0)};
  const dans=(p,f)=>{h.save();h.clip(p);f();h.restore()};
  const poil=(x,y,an,l,w,col,courbe=.25)=>{const ex=x+Math.cos(an)*l,ey=y+Math.sin(an)*l,mx=(x+ex)/2-Math.sin(an)*l*courbe,my=(y+ey)/2+Math.cos(an)*l*courbe,nx=-Math.sin(an)*w/2,ny=Math.cos(an)*w/2;
    h.fillStyle=col;h.beginPath();h.moveTo(x+nx,y+ny);h.quadraticCurveTo(mx+nx*.6,my+ny*.6,ex,ey);h.quadraticCurveTo(mx-nx*.6,my-ny*.6,x-nx,y-ny);h.fill()};
  const grain=(p,x0,y0,x1,y1,nb,cols,r)=>{for(let i=0;i<nb;i++){const x=entre(x0,x1),y=entre(y0,y1);if(!essai.isPointInPath(p,x,y))continue;h.fillStyle=cols[i%cols.length];h.fillRect(x,y,r,r)}};

  if(!FILTRE){flou=()=>{};
    tache=(x,y,rx,ry,col,f=2,an=0)=>{const m=col.match(/rgba\(([^,]+),([^,]+),([^,]+),([^)]+)\)/);h.save();h.translate(x,y);h.rotate(an);const R=rx+f*.8;h.scale(1,(ry+f*.8)/R);const q=h.createRadialGradient(0,0,0,0,0,R);
      q.addColorStop(0,col);q.addColorStop(.45,col);q.addColorStop(1,m?`rgba(${m[1]},${m[2]},${m[3]},0)`:'#0000');h.fillStyle=q;h.beginPath();h.arc(0,0,R,0,TAU);h.fill();h.restore()};
    ligne=(d,col,w,f=0)=>{const p=new Path2D(d);h.strokeStyle=col;h.lineCap='round';h.lineJoin='round';if(!f){h.lineWidth=w;h.stroke(p);return}h.save();h.globalAlpha=.4;for(const k of[1.9,1.3,.7]){h.lineWidth=w*k+f*(k-.7);h.stroke(p)}h.restore()}}
  peindre({h,cv,al,entre,flou,tache,ligne,dans,poil,grain});return cv}
function peauTete(ferme){return toileTete(({h,cv,al,entre,flou,tache,ligne,dans,poil,grain})=>{
  /* le visage : profil régulier */
  const visage=forme([[-2,-50],[13,-45],[20,-34],[21,-27],[23.5,-16],[25.2,-9.5],[23,-4.6],[25.5,-1.2],[27.6,1.8],[30,4.8],[31.7,7.6],[31.5,9.7],[29.8,11.1],[27.2,11.6],[25.4,12.7],[25.8,15.5],[26.8,17.8],[24.6,19.6],[26,21.8],[24.8,24],[23.2,26],[23.8,29],[22.6,33],[17,36],[8,34.5],[-2,31],[-12,22],[-21,15],[-31,-2],[-34,-22],[-28,-41],[-16,-49]]);
  const peau=h.createLinearGradient(-30,0,32,8);peau.addColorStop(0,'#8e5744');peau.addColorStop(.45,'#bd7f5c');peau.addColorStop(.8,'#d39873');peau.addColorStop(1,'#dba47d');
  h.fillStyle=peau;h.fill(visage);
  dans(visage,()=>{
    /* volumes : tempe, orbite, creux de la joue, mâchoire */
    tache(-12,-12,10,14,'rgba(110,50,50,.28)',4);tache(17.5,-5,7.5,5,'rgba(92,38,38,.52)',2);tache(10,13,11,4,'rgba(115,50,46,.34)',3,.45);tache(-6,27,18,6,'rgba(70,28,36,.45)',3,.45);
    /* lumière : front, arête du nez, pommette, menton */
    tache(17,-21,5,10,'rgba(255,216,180,.42)',3,-.15);ligne('M24.5,-2 L29.8,6.5','rgba(255,220,188,.75)',1.5,.6);tache(14,4,7,3.6,'rgba(255,208,170,.45)',2,-.3);tache(22.5,30,2.5,3,'rgba(255,210,175,.3)',1.5);
    /* le sang sous la peau */
    tache(12,8,8,5,'rgba(190,70,60,.24)',3);tache(29,9,3.5,3,'rgba(190,72,62,.34)',1.2);tache(22,-14,4,5,'rgba(180,80,60,.12)',2);
    /* le nez : arête, flanc, pointe ronde, aile et narine, tout en ombres douces */
    tache(23.6,2.4,1.9,7,'rgba(110,48,42,.30)',1.1,-.55);                       /* flanc de l'arête */
    ligne('M23.6,-3.6 C25.4,-1.4 27.4,1.2 29.4,4.4','rgba(255,224,196,.55)',1,.45); /* l'arête prend la lumière */
    tache(29,8,2.6,2.4,'rgba(200,82,66,.30)',.9);                               /* la pointe, plus rouge */
    tache(29.7,7.3,1.5,1.3,'rgba(255,214,190,.72)',.55);tache(30.1,6.8,.4,.35,'rgba(255,245,235,.8)',.15);
    tache(24.9,8.9,2.4,2.1,'rgba(255,200,168,.42)',.7,-.3);                      /* le bombé de l'aile */
    ligne('M25.6,5.6 C23,5.8 21.7,8.2 22.5,10.4 C22.9,11.4 23.8,11.9 24.8,11.9','rgba(105,40,34,.58)',.75,.38);
    ligne('M23.4,7.2 C24.4,5.9 26.2,5.7 27.4,6.5','rgba(105,42,36,.22)',.6,.45);
    tache(27.4,12.1,3.4,.9,'rgba(90,30,30,.5)',.5,-.12);                         /* sous la pointe */
    h.fillStyle='rgba(52,14,18,.92)';flou(.12);h.fill(new Path2D('M25.3,11.25 C26.1,9.9 28,9.8 29,10.7 C28,11.1 26.6,11.5 25.3,11.25Z'));flou(0);
    ligne('M24.9,10.4 C26,9.1 28.2,9 29.6,10.1','rgba(255,205,176,.55)',.42,.16);  /* le rebord de la narine */
    ligne('M25.6,11.7 C26.8,12 28.2,11.6 29.2,11','rgba(255,188,158,.4)',.3,.1);
    for(let i=0;i<260;i++){const x=entre(22.5,31.5),y=entre(1,11);h.fillStyle=i%3?'rgba(110,44,36,.17)':'rgba(255,222,200,.2)';h.fillRect(x,y,.22,.22)}
    ligne('M23.5,9 C21,13 20,16 20.5,20','rgba(110,46,40,.28)',1,.7);
    /* rides fines */
    for(const d of['M14,-23 Q19,-24.5 23,-22.5','M13,-19.5 Q18,-20.5 23,-19'])ligne(d,'rgba(105,45,40,.3)',.45,.15);
    grain(visage,-30,-36,32,39,5200,['rgba(105,46,36,.13)','rgba(255,220,190,.11)','rgba(150,60,50,.10)'],.34);
  });

  /* les lèvres */
  h.fillStyle='#9c554a';h.fill(forme([[20.5,19,1],[24.5,16.8],[26.6,17.6],[25.2,19.4,1]]));
  const inf=forme([[20.5,19.6,1],[25.2,19.8],[26.2,21.6],[24.2,23.6],[22,22.4]]);h.fillStyle='#b36a5c';h.fill(inf);dans(inf,()=>{tache(24.5,21,1.5,.8,'rgba(255,200,180,.55)',.4);tache(22,23.5,4,1.5,'rgba(80,30,30,.5)',.6)});
  ligne('M19.5,19.5 Q22.5,19 25.4,19.5','#3a1518',.55,.08);

  /* l'œil de profil : globe enfoncé, iris, cornée, paupières épaisses, cils un à un */
  tache(17.8,-5.2,6,3.8,'rgba(95,38,36,.42)',1.4);
  if(ferme){
    const p=forme([[13.6,-4.4,1],[17.4,-7.6],[21.9,-6.6],[22.3,-4.2],[21.4,-3,1],[17.6,-2.6]]);h.fillStyle='#b97862';h.fill(p);
    dans(p,()=>{tache(19.5,-5.6,2.6,1.6,'rgba(255,205,170,.5)',.6);tache(16,-6.5,4,1.2,'rgba(90,35,35,.5)',.6)});
    ligne('M13.8,-4.2 Q17.6,-2 21.5,-3.1','#2a1210',.45,.04);
    for(let i=0;i<16;i++){const u=i/15,x=15.4+u*6.1,y=-3-Math.sin(u*3.1)*.3+(1-u)*-.4;poil(x,y,.75-u*.35+entre(-.1,.1),entre(1,1.9),.17,'#1a0b09',-.35)}
  }else{
    const globe=forme([[14,-4.3,1],[17.2,-6.3],[21,-6.6],[21.9,-5],[21.5,-3.1,1],[17.8,-2.9]]);
    const bl=h.createLinearGradient(14,0,22,0);bl.addColorStop(0,'#8d6c68');bl.addColorStop(.6,'#cdbab2');bl.addColorStop(1,'#d9cbc3');h.fillStyle=bl;h.fill(globe);
    dans(globe,()=>{
      const ix=20.5,iy=-4.6;
      h.fillStyle='#1d2a2e';h.beginPath();h.ellipse(ix,iy,1.25,1.95,.04,0,TAU);h.fill();
      const ir=h.createRadialGradient(ix+.3,iy,.3,ix,iy,1.8);ir.addColorStop(0,'#8a6a3c');ir.addColorStop(.35,C.yeux);ir.addColorStop(1,ombre(C.yeux,.5));
      h.fillStyle=ir;h.beginPath();h.ellipse(ix+.05,iy,1.05,1.72,.04,0,TAU);h.fill();
      for(let i=0;i<60;i++){const t=al()*TAU,r0=.4,r1=entre(.75,1);ligne(`M${ix+Math.cos(t)*r0*1.0},${iy+Math.sin(t)*r0*1.7} L${ix+Math.cos(t)*r1*1.0},${iy+Math.sin(t)*r1*1.65}`,al()<.5?'rgba(180,205,200,.45)':'rgba(20,34,40,.5)',.07)}
      h.fillStyle='#090405';h.beginPath();h.ellipse(ix+.35,iy,.48,.86,.04,0,TAU);h.fill();
      tache(19,-6.4,4,1.1,'rgba(40,16,20,.72)',.35,-.08);tache(15,-4,2.4,1.6,'rgba(120,55,55,.45)',.6)});
    /* la cornée bombée et ses reflets */
    ligne('M21,-6.3 Q22.7,-4.7 21.5,-3.2','rgba(235,245,250,.4)',.22,.06);
    h.fillStyle='rgba(255,250,244,.95)';h.beginPath();h.ellipse(21.15,-5.25,.26,.34,-.3,0,TAU);h.fill();
    h.fillStyle='rgba(200,225,235,.55)';h.beginPath();h.arc(20.45,-3.7,.17,0,TAU);h.fill();
    /* paupière supérieure */
    const haut=forme([[13.4,-4.4,1],[16,-7.6],[19.4,-8.6],[22.4,-7.5],[22.5,-6.3,1],[20,-6.5],[17,-6]]);
    h.fillStyle='#bd7d66';h.fill(haut);dans(haut,()=>{tache(20,-8,2.6,.9,'rgba(255,208,175,.55)',.5);tache(15,-6,2.4,1.6,'rgba(95,38,38,.55)',.6)});
    ligne('M14,-4.3 Q17,-6.4 22.4,-6.35','#24100d',.42,.03);
    /* paupière inférieure et son bord humide */
    ligne('M14.2,-4 Q17.6,-2.3 21.4,-2.8','#b06b58',.85,.06);ligne('M15.5,-3.45 Q18,-2.75 21.3,-3.05','rgba(240,190,175,.7)',.22,.02);
    ligne('M14,-3.3 Q17.5,-1.4 21.6,-2.2','rgba(80,28,28,.45)',.32,.15);
    for(let i=0;i<13;i++){const u=.5+i/12*.5,v=1-u,x=v*v*14+2*u*v*17+u*u*22.4,y=v*v*-4.3+2*u*v*-6.4+u*u*-6.35;poil(x,y,-.12-(u-.5)*.55+entre(-.12,.12),.7+(u-.5)*2.6+entre(-.2,.3),.2,'#180a08',-.4)}
    for(let i=0;i<10;i++){const u=i/9;poil(17.6+u*3.7,-2.5-u*.3,.7-u*.2+entre(-.15,.15),entre(.6,1.1),.11,'rgba(35,14,12,.85)',-.2)}
  }
  /* pli de la paupière, cerne, pattes d'oie */
  ligne('M11.5,1.2 Q16.5,3.2 21,.9','rgba(105,45,40,.17)',.6,.5);
  ligne('M14,-7.2 Q17.6,-10 22.8,-8.7','rgba(105,42,36,.6)',.45,.12);tache(18.6,-9.3,3.6,.8,'rgba(255,205,170,.3)',.6,.05);
  ligne('M14.8,-.8 Q18,.6 21.4,-.7','rgba(110,48,40,.3)',.45,.25);tache(18.4,-.6,3.2,.9,'rgba(255,210,180,.22)',.7);
  /* l'oreille : même peau, seulement modelée */
  tache(-6.5,.5,3.8,6.5,'rgba(214,140,108,.5)',1.2,.18);tache(-7,.5,2,3.4,'rgba(100,40,38,.52)',.7,.15);
  ligne('M-2.5,-7.5 C-6,-11.5 -12.5,-9 -12,-2.5 C-11.5,3 -10,10 -6.5,11 C-4,11.5 -2.5,9.5 -2.5,6.5','rgba(108,48,40,.62)',1,.2);
  ligne('M-3.5,-6.5 C-7,-9 -10.8,-7 -10.5,-2','rgba(255,206,170,.6)',.8,.25);
  ligne('M-4,-4.5 C-8,-5 -9.5,-1 -7.5,2.5 C-6.5,4.5 -5,5 -4,4.5','rgba(108,45,40,.55)',.8,.2);
  ligne('M-2.2,-1.5 C-4.6,0 -4.6,2.5 -2.8,3.8','rgba(108,45,40,.55)',.8,.15);tache(-4.5,9,1.5,1.5,'rgba(190,72,60,.35)',.7);

})}
function peauCou(){return toileTete(({h,cv,al,entre,flou,tache,ligne,dans,poil,grain})=>{
    const cou=forme([[-18,4],[0,22],[6,31],[7.4,37],[8.2,43.5],[8.8,49],[12,58],[20,72],[0,84],[-34,78],[-31,60],[-24,46],[-22,30],[-23,14]]);
    const c0=h.createLinearGradient(-30,30,14,44);c0.addColorStop(0,'#8a5442');c0.addColorStop(.55,'#ba7b59');c0.addColorStop(1,'#cf9270');h.fillStyle=c0;h.fill(cou);
    dans(cou,()=>{
      tache(8,36,15,7,'rgba(70,26,34,.72)',2.6,.42);                              /* l'ombre de la mâchoire */
      ligne('M-13,20 C-7,34 1,50 11,66','rgba(255,206,170,.34)',5.5,2);            /* le muscle du cou */
      ligne('M-7,19 C0,34 8,48 17,62','rgba(96,40,36,.42)',2.6,1.4);
      ligne('M-21,24 C-17,40 -18,56 -27,68','rgba(92,38,40,.34)',4,2.2);
      
      tache(-30,48,8,30,'rgba(48,18,40,.55)',4);tache(8,70,16,6,'rgba(90,36,36,.34)',2.5,-.35);
      grain(cou,-34,6,20,84,1500,['rgba(90,40,30,.13)','rgba(255,215,180,.10)'],.34);
      for(let i=0;i<150;i++){const x=entre(-4,11),y=entre(24,42);poil(x,y,1.3+entre(-.4,.4),entre(.5,1.1),.14,'rgba(52,28,18,.55)',.1)}});
})}
/* cheveux, sourcils et barbe : peints en brun, teints ensuite */
function poilsTete(C){return toileTete(({h,cv,al,entre,flou,tache,ligne,dans,poil,grain})=>{
  const BRUN=['#1a0e0a','#33201a','#5a3a28','#7a5238'];
  /* le sourcil, poil à poil */
  tache(17,-11.8,7,1.3,'rgba(60,32,22,.5)',.7,.06);
  for(let i=0;i<190;i++){const u=al(),x=8+u*17,y=-10.8-Math.sin(u*2.6)*2.4+entre(-1,1)*(1.2-u*.6);poil(x,y,-.55+u*.9+entre(-.2,.2),entre(1.4,3),.26,['#2c1a12','#412819','#1d100b'][i%3],.15)}


  if(C.sourcils)for(let i=0;i<90;i++){const u=al(),x=8+u*17,y=-10.8-Math.sin(u*2.6)*2.4+entre(-1.2,1.2);poil(x,y,-.55+u*.9,entre(1.4,2.8),.34,'#2c1a12',.15)}
  if(CHEV[C.coiffure-1])h.drawImage(CHEV[C.coiffure-1],-500/9,-580/9,920/9,1160/9);else cheveux(C,{h,al,entre,flou,poil,BRUN});
  if(C.barbe===3){
  /* le favori, puis la barbe : des milliers de poils qui suivent leur pente */
  const fond=forme([[-6,13],[0,17],[7,18],[14,17],[21,14.5],[27.5,14],[29.5,17.5],[25,18.5],[20,19.5],[21,23],[25,24.5],[28.5,28],[29,35],[25,41],[17,45],[8,43],[-1,37],[-8,29],[-9,20]]);
  flou(1.6);h.fillStyle='rgba(46,26,18,.78)';h.fill(fond);flou(0);
  const pente=(x,y)=>1.1+(x-8)*-.012+(y-25)*.006+(y<22&&x<12?.35:0);
  const teinte=(x,y)=>{const l=(x+8)/36+(34-y)/70+entre(-.28,.28);return l<.25?'#190e0a':l<.5?'#2c1a12':l<.75?'#432818':l<.95?'#60391f':'#86542f'};
  const frange=(x,y)=>essai.isPointInPath(fond,x,y)||essai.isPointInPath(fond,x-1.3,y-1.5)||essai.isPointInPath(fond,x+1,y+.5);
  for(let i=0;i<4200;i++){const x=entre(-12,31),y=entre(2,47);if(!frange(x,y)||(x<4&&y<13))continue;poil(x,y,pente(x,y)+entre(-.45,.45),entre(1.8,4.4),entre(.18,.32),teinte(x,y),entre(-.35,.45))}
  for(let i=0;i<260;i++){const x=entre(2,28),y=entre(18,40);if(!essai.isPointInPath(fond,x,y))continue;poil(x,y,pente(x,y)+entre(-.4,.4),entre(2,4),.13,al()<.5?'#c58b5c':'#a3683f',entre(-.3,.4))}
  /* duvet sur la joue et le long de la tempe */
  for(let i=0;i<420;i++){const x=entre(-1,24),y=entre(-14,19);const d=x<4?.9:(y-6)/13;if(al()>d*.55||(x<-1&&y<13)||(x>4&&y<10))continue;poil(x,y,1.350+entre(-.3,.3),entre(.6,1.5),.17,'rgba(48,26,16,.75)',.1)}
  tache(8,41,17,5,'rgba(24,8,20,.42)',3);
  }
  if(C.barbe===1){
  /* le favori, puis la barbe : des milliers de poils qui suivent leur pente */
  const fond=forme([[-6,13],[0,18],[7,19],[14,18],[21,16],[26,17],[20,19.5],[21,23],[25,25],[26.5,29],[25.5,35],[20,39],[10,38],[1,33],[-7,27],[-9,19]]);
  flou(1.6);h.fillStyle='rgba(46,26,18,.78)';h.fill(fond);flou(0);
  const pente=(x,y)=>1.1+(x-8)*-.012+(y-25)*.006+(y<22&&x<12?.35:0);
  const teinte=(x,y)=>{const l=(x+8)/36+(34-y)/70+entre(-.28,.28);return l<.25?'#190e0a':l<.5?'#2c1a12':l<.75?'#432818':l<.95?'#60391f':'#86542f'};
  const frange=(x,y)=>essai.isPointInPath(fond,x,y)||essai.isPointInPath(fond,x-1.3,y-1.5)||essai.isPointInPath(fond,x+1,y+.5);
  for(let i=0;i<2300;i++){const x=entre(-12,31),y=entre(2,47);if(!frange(x,y)||(x<4&&y<13))continue;poil(x,y,pente(x,y)+entre(-.45,.45),entre(.8,2),entre(.18,.32),teinte(x,y),entre(-.35,.45))}
  for(let i=0;i<90;i++){const x=entre(2,28),y=entre(18,40);if(!essai.isPointInPath(fond,x,y))continue;poil(x,y,pente(x,y)+entre(-.4,.4),entre(2,4),.13,al()<.5?'#c58b5c':'#a3683f',entre(-.3,.4))}
  /* duvet sur la joue et le long de la tempe */
  for(let i=0;i<420;i++){const x=entre(-1,24),y=entre(-14,19);const d=x<4?.9:(y-6)/13;if(al()>d*.55||(x<-1&&y<13)||(x>4&&y<10))continue;poil(x,y,1.350+entre(-.3,.3),entre(.6,1.5),.17,'rgba(48,26,16,.75)',.1)}
  }
  if(C.barbe===0||C.barbe===2){
    for(let i=0;i<900;i++){const x=entre(-7,30),y=entre(11,40);if(x<2&&y>30)continue;if(y<17&&x<22)continue;if(x>29&&y>20)continue;if(y>36+(x<10?-6:0))continue;poil(x,y,1.3+entre(-.3,.3),entre(.3,.9),.2,'rgba(48,26,16,.6)',.1)}
  }
  if(C.barbe>0){
  /* la moustache, naturelle, qui couvre la lèvre */
  tache(23,15.5,5,1.8,'rgba(44,24,16,.85)',.7,.25);
  for(let i=0;i<620;i++){const u=al(),x=28.5-u*13+entre(-.8,.8),y=13.4+u*u*7+entre(-1.3,1.6);poil(x,y,2.150+u*.25+(x>26?-.7:0)+entre(-.3,.3),entre(1.8,3.8),entre(.18,.3),['#1b0f0a','#321d13','#4a2c1b','#6b4226'][i%11<4?1:i%4],.25)}
  for(let i=0;i<60;i++){const u=al();poil(28-u*11,13.2+u*u*6,2.2+u*.3,entre(2,3.4),.13,'#b07a50',.25)}

  }
})}
function chapeauTete(C){return toileTete(({h,cv,al,entre,flou,tache,ligne,dans,poil,grain})=>{
  if(C.chapeau===1){
  /* le bonnet : laine à côtes, revers épais */
  const bon=forme([[-34,-15],[-37,-36],[-29,-51],[-9,-59],[13,-55],[25,-42],[27.5,-27,1],[0,-28],[-20,-22]]);
  const lg=h.createLinearGradient(-36,-30,28,-42);lg.addColorStop(0,ombre(C.couleurCh,.5));lg.addColorStop(.55,ombre(C.couleurCh,.9));lg.addColorStop(1,clair(C.couleurCh,.16));h.fillStyle=lg;h.fill(bon);
  dans(bon,()=>{for(let i=-7;i<=7;i++){const d=`M${i*4.6-1},-22 Q${i*5.6-4},-48 ${i*1.2-7},-60`;ligne(d,'rgba(50,8,16,.45)',1.5,.3);flou(.2);h.save();h.translate(1.6,0);ligne(d,'rgba(255,150,120,.2)',.9,.2);h.restore()}
    tache(-30,-28,10,24,'rgba(30,4,20,.45)',4);tache(14,-47,9,7,'rgba(255,170,130,.3)',4);grain(bon,-38,-60,28,-22,3400,['rgba(30,0,10,.3)','rgba(255,170,140,.2)'],.5)});
  h.save();h.shadowColor='rgba(30,6,16,.6)';h.shadowBlur=2.4*E;h.shadowOffsetY=1.2*E;
  const rev=forme([[-35,-24,1],[-20,-31],[-4,-34],[14,-35],[28,-32,1],[28.5,-21,1],[12,-23],[-4,-21.5],[-20,-16],[-34,-9,1]]);
  h.fillStyle=lg;h.fill(rev);h.restore();
  dans(rev,()=>{for(let x=-34;x<29;x+=3.2){const d=`M${x},-37 Q${x+1.5},-24 ${x+2},-8`;ligne(d,'rgba(45,6,14,.5)',1.1,.2);h.save();h.translate(1.2,0);ligne(d,'rgba(255,160,130,.22)',.8,.15);h.restore()}
    tache(-30,-18,9,12,'rgba(30,4,20,.4)',3);grain(rev,-36,-36,30,-8,1800,['rgba(30,0,10,.3)','rgba(255,170,140,.22)'],.5)});
    /* l'écusson à l'ancre */
    h.fillStyle='#e8dcc4';h.fill(forme([[11,-31,1],[20,-31.5,1],[20.5,-24,1],[11.5,-23.5,1]]));ligne('M15.8,-30 V-25 M13.5,-27.2 Q15.8,-23.6 18.2,-27.4 M14,-29 H17.6','#24385e',.75);
  }else chapeaux(C,{h,al,entre,flou,tache,ligne,dans,grain});
})}
function cheveux(C,{h,al,entre,flou,poil,BRUN}){
  const ch=C.coiffure;if(!ch)return;
  const TON=['#1d110b','#2b1a11','#3d271a','#503322','#64422c'],RE='rgba(146,103,72,';
  /* un morceau [s0,s1] d'une courbe à quatre points */
  const coupe=(p,s0,s1)=>{const mel=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
    const cut=(q,t,fin)=>{const a=mel(q[0],q[1],t),b=mel(q[1],q[2],t),c=mel(q[2],q[3],t),d=mel(a,b,t),e=mel(b,c,t),f=mel(d,e,t);return fin?[f,e,c,q[3]]:[q[0],a,d,f]};
    return cut(cut(p,s1,false),s0/s1,true)};
  const fil=(p,col,w)=>{h.strokeStyle=col;h.lineWidth=w;h.beginPath();h.moveTo(p[0][0],p[0][1]);h.bezierCurveTo(p[1][0],p[1][1],p[2][0],p[2][1],p[3][0],p[3][1]);h.stroke()};
  const quatre=a=>[[a[0],a[1]],[a[2],a[3]],[a[4],a[5]],[a[6],a[7]]];
  /* une mèche : des cheveux tous couchés dans le même sens, entre deux courbes ; ombre dessous, reflet au milieu */
  const meche=(A,B,nb,o={})=>{const a=quatre(A),b=quatre(B),entreAB=t=>a.map((q,i)=>[q[0]+(b[i][0]-q[0])*t,q[1]+(b[i][1]-q[1])*t]);
    /* le fond de la mèche s'arrête avant les pointes, et se resserre : ce sont les cheveux seuls qui la terminent */
    const bout=o.bout?.74:1,pa=coupe(entreAB(.04),0,bout),pb=coupe(entreAB(.96),0,bout),mi=coupe(entreAB(.5),0,bout)[3];
    if(o.bout)for(const k of[0,1]){pa[3][k]+=(mi[k]-pa[3][k])*.55;pb[3][k]+=(mi[k]-pb[3][k])*.55}
    const d=new Path2D();d.moveTo(...pa[0]);d.bezierCurveTo(...pa[1],...pa[2],...pa[3]);d.lineTo(...pb[3]);d.bezierCurveTo(...pb[2],...pb[1],...pb[0]);d.closePath();
    flou(1.6);h.fillStyle=`rgba(14,7,4,${o.bout?.24:.2})`;h.save();h.translate(-.4,1.2);h.fill(d);h.restore();flou(.5);h.fillStyle=`rgba(40,25,16,${o.fond??.95})`;h.fill(d);flou(0);
    h.lineCap='round';
    for(let i=0;i<nb;i++){const t=al(),p=entreAB(t).map(q=>[q[0]+entre(-.5,.5),q[1]+entre(-.5,.5)]),bord=Math.sin(t*3.14),n=Math.max(0,Math.min(4,Math.floor(bord*2.6+entre(0,2.2))));
      fil(coupe(p,entre(0,.1),o.bout?entre(.62,1):entre(.8,1)),TON[n],entre(.16,.34))}
    const L=o.lum??[.22,.58];
    for(let i=0;i<nb*.3;i++){const t=.5+(al()+al()-1)*.38,p=entreAB(t).map(q=>[q[0]+entre(-.3,.3),q[1]+entre(-.3,.3)]),s0=L[0]+entre(-.08,.1),s1=L[1]+entre(-.1,.12);
      fil(coupe(p,s0,s1),RE+entre(.18,.42)+')',entre(.1,.22));if(i%3===0)fil(coupe(p,s0+.08,s1-.1),'rgba(188,142,104,.34)',.13)}
    for(let i=0;i<nb*.012;i++){const p=entreAB(al()<.5?-.06:1.06).map((q,k)=>[q[0]+entre(-1,1)*k*.6,q[1]+entre(-1,1)*k*.6]);fil(coupe(p,entre(0,.3),entre(.6,1)),'rgba(80,52,34,.55)',.16)}
  };
  /* les tempes et la nuque : ras, de plus en plus clairsemé */
  const ras=(p,nb,an,lg,a)=>{for(let i=0;i<nb;i++){const x=entre(-38,6),y=entre(-34,16);if(!essai.isPointInPath(p,x,y))continue;poil(x,y,an+entre(-.14,.14),entre(lg*.6,lg),.2,`rgba(${i%5?'46,29,19':'96,66,46'},${a})`,.12)}};
  const favori=()=>{for(let i=0;i<260;i++){const u=al(),x=-8+entre(-2.6,3)+u*1.5,y=-21+u*19;poil(x,y,1.55+entre(-.2,.2),entre(1.2,2.8),.2,`rgba(46,29,19,${.85-u*.6})`,.1)}};
  if(ch===1){const p=forme([[-33,-24],[-10,-28],[-2,-20],[-10,-13],[-14,-3],[-15,6],[-20,13],[-27,11],[-33,0]]);flou(1);h.fillStyle='rgba(44,27,18,.6)';h.fill(p);flou(0);ras(p,3600,2.2,2.4,.9);favori()}
  if(ch===2){const bas=forme([[-35,-24],[-18,-32],[-2,-28],[-8,-19],[-11,-12],[-14,-3],[-15,6],[-20,13],[-28,9],[-34,-3]]);
    flou(1.2);h.fillStyle='rgba(44,27,18,.66)';h.fill(bas);flou(0);ras(bas,3000,2.35,2.6,.9);favori();
    meche([-6,-22,-16,-30,-30,-26,-36,-12],[-10,-13,-18,-17,-27,-12,-31,0],260,{fond:.6,lum:[.2,.5]});
    meche([4,-31,-8,-42,-28,-42,-37,-22],[-4,-23,-14,-28,-26,-26,-34,-9],430,{fond:.9});
    meche([14,-33,0,-50,-24,-55,-36,-34],[6,-30,-6,-40,-24,-40,-36,-22],520);
    meche([21,-35,17,-57,-12,-64,-32,-45],[11,-31,0,-47,-20,-52,-37,-30],640,{lum:[.18,.56]});
    meche([23,-34,25,-52,2,-64,-20,-54],[17,-32,10,-48,-6,-54,-28,-46],420,{lum:[.2,.5]})}
  if(ch===4){const q={bout:1};
    meche([-30,-34,-49,-12,-46,22,-32,39],[-20,-26,-33,-4,-35,28,-21,43],520,{...q,lum:[.3,.6]});
    meche([-20,-44,-49,-30,-46,20,-27,45],[-14,-30,-30,-16,-28,22,-13,46],640,{...q,lum:[.28,.55]});
    meche([-26,-24,-40,4,-30,32,-17,46],[-13,-8,-22,8,-18,30,-7,40],420,{...q,lum:[.3,.62]});
    meche([-2,-26,-20,-32,-30,-4,-23,33],[-8,-14,-17,-12,-13,6,-14,29],380,{...q,fond:.9,lum:[.3,.6]});
    meche([10,-31,-8,-44,-42,-28,-31,30],[-1,-24,-14,-30,-22,-8,-18,24],640,{...q,lum:[.2,.5]});
    meche([19,-34,4,-56,-44,-50,-41,22],[9,-30,-6,-42,-36,-30,-29,24],800,{...q,lum:[.18,.48]});
    meche([23,-34,24,-59,-28,-72,-43,-20],[16,-31,6,-50,-30,-48,-37,8],760,{...q,lum:[.2,.46]});
    /* quelques cheveux qui passent d'une mèche à l'autre */
    for(let i=0;i<420;i++){const x=entre(-37,-19),y=entre(-44,8);const p=[[x+entre(4,14),y-entre(6,12)],[x-entre(0,6),y],[x-entre(0,8),y+entre(8,18)],[x+entre(-6,6),y+entre(18,32)]];fil(p,i%4?'rgba(58,37,24,.6)':RE+'.4)',entre(.1,.2))}}
  if(ch===2)for(let i=0;i<260;i++){const x=entre(-26,12),y=entre(-55,-34);fil([[x+entre(5,9),y+entre(-1,4)],[x+2,y-entre(0,4)],[x-5,y-entre(-2,2)],[x-entre(9,15),y+entre(3,9)]],i%3?'rgba(58,37,24,.5)':RE+'.42)',entre(.1,.2))}
  if(ch===3){const p=forme([[-37,-14],[-40,-34],[-30,-50],[-12,-57],[8,-55],[20,-46],[23,-37,1],[11,-35],[-4,-29],[-5,-19],[-12,-12],[-15,2],[-23,13],[-33,6]]);
    flou(1.2);h.fillStyle='rgba(46,29,19,.97)';h.fill(p);flou(0);h.lineCap='round';h.lineJoin='round';
    const boucles=[];for(let y=-59;y<15;y+=4.4)for(let x=-42;x<26;x+=4.4){const px=x+entre(-1.8,1.8),py=y+entre(-1.8,1.8);if(essai.isPointInPath(p,px,py))boucles.push([px,py])}
    boucles.sort((a,b)=>(b[1]-b[0]*.3)-(a[1]-a[0]*.3));
    for(const[x,y]of boucles){const an=Math.atan2(y+10,x+4)+1.35+entre(-.6,.6),L=entre(6.5,10),R=entre(1.2,2),ph=entre(0,TAU),sens=al()<.5?1:-1,tours=entre(1.5,2.1),
      clair=Math.max(0,Math.min(1,(-y-22)/26+(x+10)/60));
      /* une anglaise : quelques cheveux enroulés ensemble, vus de côté */
      const pt=(s,e)=>{const th=ph+sens*s*TAU*tours,u=s*L-L*.45+Math.cos(th)*R*.55,v=Math.sin(th)*R*(1-.25*s)+e*(1-.55*s);return[x+Math.cos(an)*u-Math.sin(an)*v,y+Math.sin(an)*u+Math.cos(an)*v]};
      const trace=(e,col,w,s0=0,s1=1)=>{h.strokeStyle=col;h.lineWidth=w;h.beginPath();for(let k=0;k<=20;k++){const q=pt(s0+(s1-s0)*k/20,e);k?h.lineTo(q[0],q[1]):h.moveTo(q[0],q[1])}h.stroke()};
      flou(.6);trace(0,'rgba(14,7,4,.42)',2.4);flou(0);
      for(let j=0;j<11;j++){const e=entre(-.9,.9);trace(e,TON[Math.min(4,Math.floor(entre(0,3)+(Math.abs(e)<.5?1:0)+clair))],entre(.16,.3),entre(0,.1),entre(.75,1))}
      for(let j=0;j<3;j++){const s0=entre(.1,.6);trace(entre(-.5,.5),RE+(.18+clair*.3)+')',.15,s0,s0+entre(.1,.2))}}
    for(let i=0;i<150;i++){const x=entre(-42,24),y=entre(-58,12);if(essai.isPointInPath(p,x,y)||!essai.isPointInPath(p,x*.93,y*.93-1))continue;poil(x,y,entre(0,TAU),entre(1.5,3),.17,'rgba(70,45,30,.7)',.9)}}
}
function chapeaux(C,{h,al,entre,flou,tache,ligne,dans,grain}){
  const col=C.couleurCh,degrade=()=>{const q=h.createLinearGradient(-38,-30,30,-46);q.addColorStop(0,ombre(col,.48));q.addColorStop(.6,ombre(col,.92));q.addColorStop(1,clair(col,.18));return q};
  const forme_=p=>{h.save();h.shadowColor='rgba(20,4,16,.55)';h.shadowBlur=18;h.shadowOffsetY=8;h.fillStyle=degrade();h.fill(p);h.restore()};
  const toile_=(p,nb)=>grain(p,-46,-66,56,-14,nb,['rgba(20,0,16,.24)','rgba(255,220,200,.16)'],.42);
  if(C.chapeau===2){                                                    /* la casquette de capitaine */
    const d=forme([[-34,-27],[-39,-45],[-28,-56],[-2,-59],[22,-58],[33,-49],[27,-38],[26,-31],[0,-30],[-20,-28]]);forme_(d);
    dans(d,()=>{tache(-32,-38,9,22,'rgba(26,4,24,.5)',4);tache(10,-54,18,6,'rgba(255,236,210,.35)',3);ligne('M-37,-44 Q-4,-52 31,-48','rgba(20,0,16,.4)',.9,.2);toile_(d,2400)});
    const b=forme([[-34,-32,1],[0,-36],[26.5,-37,1],[27,-27,1],[0,-26],[-33,-21,1]]);h.fillStyle='#1b2440';h.fill(b);dans(b,()=>{tache(-30,-26,8,8,'rgba(0,0,0,.5)',3);tache(14,-33,10,3,'rgba(150,180,240,.3)',1.5)});
    ligne('M-33,-23 Q0,-29 27,-29','#e3b24c',1.7);ligne('M-33,-23 Q0,-29 27,-29','rgba(120,70,10,.8)',.5,0);
    const v=forme([[17,-29,1],[34,-27.5],[45,-20.5],[42,-17.5],[29,-21],[15,-24,1]]);h.fillStyle='#141019';h.fill(v);dans(v,()=>{ligne('M19,-27.5 Q34,-26.5 43,-20.5','rgba(200,215,255,.6)',1,.4)});
    h.fillStyle='#e3b24c';h.beginPath();h.ellipse(17,-39,5,6,0,0,TAU);h.fill();ligne('M17,-43 V-35.4 M13.8,-38 Q17,-33.6 20.2,-38.2 M15.2,-41 H18.8','#5a3608',.9);tache(15.5,-41,1.5,1.5,'rgba(255,245,200,.9)',.4)}
  if(C.chapeau===3){                                                    /* la casquette */
    const d=forme([[-35,-19],[-37,-37],[-27,-52],[-6,-58],[13,-54],[23,-43],[26.5,-30,1],[6,-30.5],[-14,-26]]);forme_(d);
    dans(d,()=>{tache(-32,-30,9,24,'rgba(26,4,24,.5)',4);tache(6,-49,11,6,'rgba(255,230,205,.34)',3);
      ligne('M-6,-58 Q-22,-46 -22,-22 M-6,-58 Q8,-48 9,-28','rgba(20,0,16,.42)',.8,.15);ligne('M-4.8,-57 Q-20,-45 -20.4,-23','rgba(255,220,200,.25)',.5,.1);toile_(d,2600)});
    h.fillStyle=ombre(col,.8);h.beginPath();h.ellipse(-6,-58,3.2,1.8,0,0,TAU);h.fill();
    ligne('M-35,-21 Q-12,-29 26,-31.5','rgba(20,0,16,.45)',2.2,.2);
    const v=forme([[19,-35,1],[36,-33],[51,-24.5],[49,-21.5],[35,-26],[18,-28,1]]);forme_(v);dans(v,()=>{ligne('M21,-33.5 Q37,-32 49,-24.5','rgba(255,232,210,.6)',1.1,.3);ligne('M20,-30 Q35,-29 46,-23.5','rgba(20,0,16,.35)',.5);toile_(v,500)})}
  if(C.chapeau===4){                                                    /* le bandana */
    const queue=(p)=>{forme_(p);dans(p,()=>tache(-44,-6,6,10,'rgba(26,4,24,.4)',3))};
    queue(forme([[-33,-22],[-43,-17],[-52,-4],[-48,-2],[-40,-12],[-32,-17]]));queue(forme([[-34,-20],[-40,-10],[-42,6],[-37,4],[-34,-8],[-29,-18]]));
    const d=forme([[-35,-17],[-37,-36],[-27,-50],[-7,-56],[12,-53],[23,-43],[28,-29,1],[10,-31.5],[-10,-29],[-28,-17]]);forme_(d);
    dans(d,()=>{tache(-32,-30,9,22,'rgba(26,4,24,.45)',4);tache(8,-48,12,6,'rgba(255,230,205,.34)',3);
      for(let j=0;j<6;j++)for(let i=0;i<10;i++){h.fillStyle='rgba(255,244,226,.85)';h.beginPath();h.arc(-36+i*7.4+(j%2)*3.7,-52+j*6.6+Math.sin(i)*1.4,1.05,0,TAU);h.fill()}
      ligne('M-34,-22 Q-14,-36 27,-33','rgba(20,0,16,.45)',1.4,.3);ligne('M-30,-24 Q-18,-44 6,-52','rgba(20,0,16,.25)',1,.5);toile_(d,2000)});
    h.fillStyle=degrade();h.beginPath();h.ellipse(-34,-21,5.2,4.4,-.5,0,TAU);h.fill();ligne('M-37,-23 Q-33,-21 -32,-17','rgba(20,0,16,.5)',1,.2)}
}
/* les têtes : chaque couche n'est peinte qu'une fois */
/* sous chaque chapeau, on n'enlève que ce que sa calotte recouvre */
const COUPE={1:'M-60,-90 H50 V-33 H8 L-14,-29 L-31,-23 L-35,-32 L-41,-37 L-60,-37Z',2:'M-60,-90 H50 V-36 H0 L-22,-32 L-33,-27 L-38,-35 L-60,-35Z',
  3:'M-60,-90 H50 V-34 H6 L-14,-29 L-32,-22 L-36,-32 L-41,-37 L-60,-37Z',4:'M-60,-90 H50 V-34 H10 L-10,-31 L-28,-20 L-34,-26 L-41,-37 L-60,-37Z'};
const MEMO=new Map();
const garde=(k,f)=>{let v=MEMO.get(k);if(v)MEMO.delete(k);else v=f();MEMO.set(k,v);if(MEMO.size>10)MEMO.delete(MEMO.keys().next().value);return v};
function tetes(){
  const peau=f=>garde('t'+f+C.peau+C.yeux,()=>teintePeau(peauTete(f),C.peau));
  const poils=garde(['p',C.po,C.coiffure,C.barbe,C.sourcils,C.chapeau>0].join(),()=>{const cv=teintePoils(poilsTete(C),C.po);
    if(C.chapeau){const x=cv.getContext('2d');x.setTransform(9,0,0,9,500,580);x.globalCompositeOperation='destination-out';x.fill(new Path2D(COUPE[C.chapeau]))}return cv});
  const chap=C.chapeau?garde('c'+C.chapeau+C.couleurCh,()=>chapeauTete(C)):null;
  return[false,true].map(f=>{const cv=toile(920,1160),x=cv.getContext('2d');x.drawImage(peau(f),0,0);x.drawImage(poils,0,0);if(chap)x.drawImage(chap,0,0);return cv})
}
const cou=()=>garde('n'+C.peau,()=>teintePeau(peauCou(),C.peau));
const poseTete=cv=>{g.imageSmoothingQuality='high';g.drawImage(cv,-500/9,-580/9,920/9,1160/9)};
function pipe(t){
  trait('M27,20 Q33,25 43,23','#2a1610',3.2);trait('M27,19.4 Q33,24 43,22','#8a5a38',.8,.8);
  const f=forme([[40,15,1],[50,15,1],[49,25],[45,29],[41,25]]);vol(f,'#6a3c24',{o:4,l:2,sans:1});rond(45,15,5,1.6,'#2a140c');rond(45,15,2.6,.9,'#ff9a40');
  for(let i=0;i<4;i++){const u=(t+i/4)%1;rond(46+Math.sin(u*5+i)*3+u*6,11-u*30,2+u*5,2+u*4,`rgba(235,225,240,${.30*(1-u)})`)}
}
/* le corps. o.repos : à l'arrêt ; o.tetes : [yeux ouverts, fermés] */
/* FACE et DOS, peints avec les mêmes outils que le profil */
/* la pose : tr = trois quarts (tourné vers la droite), p = phase de marche */
function poseJambe(s,dos,tr,p){
  const f=p===null?{x:0,y:0}:pied(p+(s>0?0:.5)),z=f.x*.8,leve=-f.y,sx=tr?.71:0,sz=(dos?-1:1)*(tr?.71:1);
  const hx=s*(tr?12:16),px=s*(tr?17:21)+z*sx,py=-24-leve*1.1+z*sz*.16;
  return{h:[hx,-270],k:[(hx+px)/2+s*1.5+leve*sx*.5,(-270+py)/2-3+leve*.12],F:[px,py],leve,plie:leve/34}
}
function jambeV(s,dos,tr,p,loin){
  const{h,k,F,leve}=poseJambe(s,dos,tr,p),ton=loin?ombre(C.pantalon,.72):C.pantalon;
  const L=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u],mx=(u)=>u<.5?L(h,k,u*2):L(k,F,u*2-1);
  fusion([os(h,k,[[-.04,19,17],[.2,18,17],[.55,15.5,15],[.85,13.5,13],[1.04,13,13]]),os([k[0],k[1]-2],F,[[-.04,13,13],[.25,14.5,13.5],[.55,13,12.5],[.82,11.5,11.5],[1,13,13]])],ton,{o:9,l:5,lie:2.5,motif:()=>{
    semis(k[0]-40,-290,80,290,900,'rgba(180,200,240,.09)');
    lueur(...mx(.22),9,44,'rgba(196,214,244,.22)');lueur(...mx(.7),8,40,'rgba(196,214,244,.18)');lueur(mx(.3)[0]+s*11,mx(.3)[1],9,70,'rgba(10,10,30,.28)');
    const c=(u,d)=>[mx(u)[0]+s*d,mx(u)[1]];
    trait(`M${c(.02,15)} Q${c(.5,11)} ${c(.97,9)}`,'#0e1222',1.3,.55);
    const li=(u,w,f)=>lame(c(u,-13),c(u+.05,0),c(u-.01,14),w,f);
    li(.08,5,.7);li(.46,6,dos?1:.6);li(.54,5,.6);li(.86,6,.9);li(.92,5,.9);
    /* la poche plaquée sur le côté de la cuisse, comme de profil */
    const po=[c(.2,6),c(.2,18),c(.37,17),c(.4,11),c(.37,6)];g.fillStyle='rgba(20,26,48,.22)';g.beginPath();po.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.fill();
    trait('M'+po.join(' L')+' Z','#0e1222',1.3,.6);trait(`M${c(.245,6)} L${c(.265,12)} L${c(.245,18)}`,'#0e1222',1.4,.6);rond(...c(.255,12),1.7,1.7,'#d9ad66');
    if(dos){const q=(u,d)=>c(u,d);trait(`M${q(.06,-11)} L${q(.06,9)} L${q(.17,8)} L${q(.21,-1)} L${q(.17,-10)} Z`,'#0e1222',1.4,.55)}
    else trait(`M${c(.03,12)} Q${c(.09,0)} ${c(.02,-3)}`,'#0e1222',1.5,.6)}});
  /* la botte : de face et de dos ; en trois quarts, la botte du profil, raccourcie */
  if(tr){g.save();g.translate(F[0]-3,F[1]-1);g.scale(.72,1);botte({a:p===null?0:pied(p+(s>0?0:.5)).a*.5},[0,0],0,loin);g.restore();return}
  const x=F[0]+s,y=F[1]+24;g.save();g.translate(x,y);
  fusion([forme([[-14,-36],[14,-36],[15,-16],[18,-6],[17,2,1],[-17,2,1],[-18,-6],[-15,-16]])],C.bottes,{o:8,l:5,lie:1.2,motif:()=>{
    g.fillStyle=ombre(C.bottes,.6);g.fillRect(-20,-38,40,8);trait('M-13,-29 Q0,-26 13,-29','#e8b878',.8,.7);
    if(dos){trait('M0,-28 V-6','#3a2114',2.4,.8);trait('M-13,-10 Q0,-4 13,-10','#3a2114',1.4,.9)}
    else{g.fillStyle=ombre(C.bottes,.76);g.fill(forme([[-6,-30],[6,-30],[8,-8],[-8,-8]]));
      for(let i=0;i<4;i++){const y=-25+i*5;trait(`M-7,${y} L7,${y+3} M7,${y} L-7,${y+3}`,'#21130c',1.8);rond(-8,y,1.4,1.4,'#e3b56c');rond(8,y,1.4,1.4,'#e3b56c')}
      trait('M-16,-6 Q0,-12 16,-6','#3a2114',1.2,.8)}
    lueur(-5,-12,7,5,'rgba(255,220,180,.4)')}});
  fusion([forme([[-18,1,1],[18,1,1],[18,9],[13,12],[-13,12],[-18,9]])],'#2b1c1e',{o:3,l:2,lie:1,motif:()=>{trait('M-19,3 H19','#c89460',1.6);for(let i=-14;i<15;i+=6){g.fillStyle='#0d0809';g.fillRect(i,8,2.6,5)}}});
  g.restore();
}
function brasV(s,dos,tr,p,loin){
  const w=p===null?0:Math.cos((p+(s>0?.5:0))*TAU)*(dos?-1:1),sx=tr?.71:0,ex=s*(tr?(loin?33:40):46);
  const e=[ex,-418],c=[s*(tr?(loin?44:52):60)+w*16*sx,-330+w*4-Math.abs(w)*3],m=[s*(tr?(loin?45:55):63)+w*40*sx,-253+w*13-Math.abs(w)*9];
  if(!C.longues)fusion([os(c,m,[[-.12,12,12],[.18,14,14],[.45,11.5,11.5],[.8,8,8],[1.04,7.5,7.5]])],C.peau,{o:6,l:3,lie:2,motif:()=>{
    semis(s*62-18,-335,36,90,260,'rgba(110,44,36,.18)');lueur(s*59,-295,5,30,'rgba(255,214,176,.35)');
    if(C.tatouage&&s<0){g.save();g.translate(s*62,-286);trait('M0,-9 v18 M-7,4 q7,10 14,0 M-4,-6 h8','#2c3f57',1.6,.6);rond(0,-12,2.4,2.4,'#2c3f5788');g.restore()}}});
  g.save();g.translate(m[0],m[1]-2);g.scale(-s*(dos?-1:1)*.9,.9);g.rotate(.05);mainPeinte(loin);g.restore();
  const pieces=[os(e,c,[[-.1,3,3],[-.02,11,12],[.12,17,17],[.45,15.5,15.5],[.8,14,14],[1.02,13.5,13.5]])];
  if(C.longues)pieces.push(os(c,m,[[-.05,13.5,13.5],[.3,14,14],[.7,10.5,10.5],[1.04,10,10]]));
  fusion(pieces,loin?ombre(C.couleurBase,.8):C.couleurBase,{o:9,l:5,lie:3,motif:()=>{
    if(C.haut===0){g.fillStyle=C.raie;for(let y=-452;y<-240;y+=15)g.fillRect(s*55-40,y+4,80,6.5)}
    if(C.haut===1)carreaux(s*55-40,-450,80,210);
    lueur(s*68,-380,10,60,'rgba(20,8,40,.3)');lueur(s*48,-405,9,22,'rgba(255,240,218,.25)');
    lame([s*40,-362],[s*55,-350],[s*74,-364],6,.8);lame([s*42,-345],[s*58,-338],[s*72,-346],5,.7)}});
  if(!C.longues)fusion([os(e,c,[[.8,15,15],[.92,16,16],[1.03,14.5,14.5]])],C.couleurBase,{o:5,l:3,lie:1.5,motif:()=>{
    if(C.haut===0){g.fillStyle=C.raie;g.fillRect(s*55-30,-345,60,5)}lame([s*44,-346],[s*58,-340],[s*72,-346],4,.9)}});
}
function teteV(dos,tr,ferme){
  g.save();g.translate(tr*3,10);const cx=0,cy=-484,P=C.peau;let n=7;const al=()=>(n=(n*16807)%2147483647)/2147483647,entre=(a,b)=>a+al()*(b-a);
  const meche=(x,y,an,l,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(an)*l*.5+1,y+Math.sin(an)*l*.5,x+Math.cos(an)*l,y+Math.sin(an)*l);g.stroke()};
  const tons=[ombre(C.po,.5),ombre(C.po,.7),ombre(C.po,.9),C.po,clair(C.po,.28)];
  /* le cou */
  vol(forme([[-15,-464],[15,-464],[17,-432],[22,-420],[-22,-420],[-17,-432]]),ombre(P,dos?.92:.8),{o:7,l:4,sans:1});
  for(const s of tr?[]:[-1,1]){const o=forme([[s*27,-489],[s*35,-493],[s*36,-481],[s*30,-471],[s*26,-475]]);vol(o,P,{o:3,l:2,sans:1});trait(`M${s*29},-487 q${s*5},2 ${s*1},11`,'#8a4a3a',1.4,.7)}
  const visage=forme([[0,-526],[22,-518],[29,-496],[27,-472],[18,-454],[7,-447],[-7,-447],[-18,-454],[-27,-472],[-29,-496],[-22,-518]]);
  const q=g.createLinearGradient(-30,-500,30,-470);q.addColorStop(0,ombre(P,.82));q.addColorStop(.5,P);q.addColorStop(1,clair(P,.12));
  vol(visage,q,{o:8,l:5,sans:1});
  if(!dos){g.save();if(tr){g.translate(8,0);g.scale(.9,1)}
    lueur(0,-503,17,9,'rgba(255,216,180,.45)');for(const s of[-1,1]){lueur(s*16,-477,9,7,'rgba(190,70,60,.3)');lueur(s*11,-491,10,6,'rgba(95,38,36,.45)')}
    for(const s of[-1,1]){
      if(!ferme){g.save();g.clip(forme([[s*5,-489,1],[s*11,-492.5],[s*18,-489,1],[s*11,-486.5]]));g.fillStyle='#d9cbc3';g.fillRect(-30,-500,60,20);rond(s*11.3,-489.5,3.4,3.4,C.yeux);rond(s*11.3,-489.5,1.6,1.6,'#160c0a');rond(s*11.3-1.2,-490.7,.8,.8,'#fff');g.restore()}
      trait(`M${s*5},-489 Q${s*11},${ferme?-485:-494.5} ${s*18},-489`,'#2a1210',1.3);trait(`M${s*6},-486.5 Q${s*11},-484.5 ${s*17},-486.5`,'#8a4a40',.7,.6);
      for(let i=0;i<45;i++){const u=al();meche(s*(4+u*16),-496.5-Math.sin(u*2.8)*3.4+entre(-1,1),s>0?-.3+u*.7:Math.PI+.3-u*.7,entre(2,4),.6,'#2c1a12')}}
    lueur(-4,-477,3,13,'rgba(110,48,42,.4)');lueur(1.5,-480,2,12,'rgba(255,224,196,.7)');
    trait('M-5.5,-473 Q-8,-467 -3,-466 Q0,-463.5 3,-466 Q8,-467 5.5,-473','#7a342c',1.1,.7);lueur(0,-470,4,3.5,'rgba(200,82,66,.45)');rond(1.4,-471,1.5,1.2,'rgba(255,224,200,.7)');rond(-3.6,-466.4,1.4,.8,'#3a0e12');rond(3.6,-466.4,1.4,.8,'#3a0e12');
    g.fillStyle='#9c554a';g.fill(forme([[-9,-457,1],[-3,-459.5],[0,-458.5],[3,-459.5],[9,-457,1],[0,-456.5]]));g.fillStyle='#b36a5c';g.fill(forme([[-9,-457,1],[9,-457,1],[4,-452],[-4,-452]]));trait('M-9,-457 Q0,-455.5 9,-457','#3a1518',.8);
    if(C.barbe===1||C.barbe===3){const bas=C.barbe===3?-436:-443;
      const b=forme([[-28,-488],[-23,-470],[-13,-463],[-8,-461],[0,-461],[8,-461],[13,-463],[23,-470],[28,-488],[29,-466],[22,-448],[11,bas],[0,bas+3],[-11,bas],[-22,-448],[-29,-466]]);
      g.fillStyle=ombre(C.po,.55);g.fill(b);g.save();g.clip(forme([[-31,-490],[-23,-470],[-13,-463],[0,-461],[13,-463],[23,-470],[31,-490],[32,-460],[14,bas+5],[0,bas+7],[-14,bas+5],[-32,-460]]));
      for(let i=0;i<2600;i++){const x=entre(-31,31),y=entre(-484,bas+5);if(Math.abs(x)<23-(y+465)*.3&&y<-462)continue;if(y<-452&&Math.abs(x)<10)continue;meche(x,y,Math.PI/2-x*.022+entre(-.45,.45),entre(2,5),entre(.4,.8),tons[Math.max(0,Math.min(4,Math.floor(2+x/22-(y+455)/34+entre(-1,1))))])}
      lueur(0,bas,22,9,'rgba(24,8,20,.4)');g.restore()}
    else for(let i=0;i<700;i++){const x=entre(-25,25),y=entre(-467,-447);if(Math.abs(x)<9&&y<-451)continue;g.fillStyle='rgba(48,26,16,.45)';g.fillRect(x,y,.8,.8)}
    if(C.barbe>0)for(const s of[-1,1])for(let i=0;i<190;i++){const u=al();meche(s*u*13,-464+u*u*5+entre(-1.6,1.4),s>0?.35+u*.5:Math.PI-.35-u*.5,entre(2.5,6),.6,tons[1+(al()*3|0)])}
  g.restore();
    if(tr){trait('M9,-485 Q17,-470 13,-466','#8a4a3a',1.6,.75)}
  }
  /* en trois quarts : une seule oreille, du côté qu'on voit */
  if(tr){const s=dos?1:-1;g.save();g.translate(s*-6,0);vol(forme([[s*24,-491],[s*33,-494],[s*34,-481],[s*28,-470],[s*23,-476]]),P,{o:3,l:2,sans:1});trait(`M${s*26},-488 q${s*5},2 ${s*1},11`,'#8a4a3a',1.4,.7);g.restore();
    if(dos&&C.barbe){g.save();g.clip(forme([[18,-478],[31,-484],[34,-458],[20,-446],[12,-456]]));for(let i=0;i<500;i++)meche(entre(16,33),entre(-482,-450),1.4+entre(-.4,.4),entre(2,5),.7,tons[1+(al()*3|0)]);g.restore()}}
  /* les cheveux */
  if(C.coiffure){const long=C.coiffure>2?22:0;
    const zone=dos?forme([[-30,-500],[-22,-522],[0,-530],[22,-522],[30,-500],[28,-470+long],[16,-455+long],[0,-452+long],[-16,-455+long],[-28,-470+long]]):null;
    if(dos){g.fillStyle=ombre(C.po,.55);g.fill(zone);g.save();g.clip(zone);
      for(let i=0;i<2400;i++){const x=entre(-31,31),y=entre(-530,-452+long);meche(x,y,Math.PI/2+x*.012+entre(-.3,.3),entre(3,8),entre(.45,.9),tons[Math.max(0,Math.min(4,Math.floor(2+x/24+entre(-1.2,1.2))))])}
      lueur(-22,-485,14,34,'rgba(20,8,30,.45)');g.restore()}
    else for(const s of[-1,1]){const t=forme([[s*22,-512],[s*30,-500],[s*29,-478+long],[s*25,-480+long],[s*24,-500]]);g.fillStyle=ombre(C.po,.6);g.fill(t);
      for(let i=0;i<200;i++)meche(s*entre(23,29),entre(-510,-482+long),Math.PI/2+entre(-.2,.2),entre(2,5),.6,tons[1+(al()*3|0)])}}
  /* le couvre-chef */
  if(C.chapeau){const col=C.couleurCh,lg=g.createLinearGradient(-32,-520,30,-525);lg.addColorStop(0,ombre(col,.5));lg.addColorStop(.55,ombre(col,.9));lg.addColorStop(1,clair(col,.16));
    if(C.chapeau===1){
      const bon=forme([[-31,-503],[-33,-525],[-23,-543],[0,-550],[23,-543],[33,-525],[31,-503],[0,-507]]);g.fillStyle=lg;g.fill(bon);
      g.save();g.clip(bon);for(let i=-7;i<=7;i++){trait(`M${i*4.6},-503 Q${i*5.4},-534 ${i*1.2},-552`,'#32080f',1.6,.45);trait(`M${i*4.6+1.6},-503 Q${i*5.4+1.6},-534 ${i*1.2+1},-552`,'#ff9678',.9,.25)}lueur(12,-537,10,8,'rgba(255,170,130,.35)');g.restore();
      const rev=forme([[-32,-515,1],[0,-520],[32,-515,1],[32,-501,1],[0,-506],[-32,-501,1]]);g.fillStyle=lg;g.fill(rev);
      g.save();g.clip(rev);for(let x=-32;x<33;x+=3.3){trait(`M${x},-524 L${x},-498`,'#2d060e',1.1,.5);trait(`M${x+1.2},-524 L${x+1.2},-498`,'#ffa082',.8,.22)}g.restore();
      if(!dos){g.fillStyle='#e8dcc4';g.fill(forme([[11,-516,1],[20,-515,1],[20,-508,1],[11,-509,1]]));trait('M15.5,-515 V-510 M13,-512 Q15.5,-508.5 18,-512','#24385e',.8)}}
    else if(C.chapeau===4){vol(forme([[-31,-500],[-28,-525],[0,-537],[28,-525],[31,-500],[0,-509]]),lg,{o:6,l:4,sans:1});if(dos)vol(forme([[-6,-505],[8,-505],[16,-478],[6,-484],[0,-474]]),ombre(col,.8),{o:4,l:2,sans:1})}
    else{const cap=C.chapeau===2;vol(forme([[-31,-505],[-34,-526],[-20,-540],[0,-544],[20,-540],[34,-526],[31,-505],[0,-511]]),cap?'#f1e8d6':lg,{o:7,l:4,sans:1});
      vol(forme([[-31,-512],[0,-517],[31,-512],[31,-503],[0,-508],[-31,-503]]),cap?'#23365c':ombre(col,.8),{o:4,l:2,sans:1});
      if(!dos){vol(forme([[-30,-505],[0,-512],[30,-505],[24,-498],[0,-501],[-24,-498]]),cap?'#161a24':ombre(col,.7),{o:4,l:3,sans:1});if(cap)rond(0,-521,4,4,'#d9ad66')}}}
  g.restore();
}
function vueFD(dos,tr,p,ferme){
  const pres=dos?1:-1,bob=p===null?0:4*Math.cos(p*2*TAU);        /* le côté tourné vers nous */
  const haut_=f=>{g.save();g.translate(0,bob);f();g.restore()};
  if(tr)haut_(()=>brasV(-pres,dos,tr,p,true));
  if(tr){jambeV(-pres,dos,tr,p,true);jambeV(pres,dos,tr,p,false)}
  else{const l=p===null?[-1,1]:[-1,1].sort((a,b)=>poseJambe(a,dos,0,p).F[1]-poseJambe(b,dos,0,p).F[1]);for(const s of l)jambeV(s,dos,0,p,false)}
  g.save();g.translate(0,bob);if(tr)g.scale(.88,1);
  fusion([forme([[-33,-290],[0,-292],[33,-290],[35,-266],[26,-244],[5,-240],[0,-250],[-5,-240],[-26,-244],[-35,-266]])],C.pantalon,{o:10,l:6,lie:2,motif:()=>{
    semis(-40,-295,80,60,400,'rgba(180,200,240,.09)');trait('M0,-276 Q1,-262 0,-248','#0e1222',1.5,.6);if(!dos)trait('M3,-274 Q8,-262 2,-256','#bfcdf0',.9,.45);
    lame([-30,-252],[-14,-262],[-2,-250],5,.7);lame([30,-252],[14,-262],[2,-250],5,.7)}});
  const torse=forme([[-17,-442],[0,dos?-441:-434],[17,-442],[36,-434],[50,-422],[55,-404],[45,-386],[40,-360],[33,-320],[34,-278],[0,-275],[-34,-278],[-33,-320],[-40,-360],[-45,-386],[-55,-404],[-50,-422],[-36,-434]]);
  const raies=()=>{if(C.haut===0){g.strokeStyle=C.raie;g.lineWidth=6.5;for(let y=-428;y<-270;y+=15){g.beginPath();g.moveTo(-60,y+2);g.quadraticCurveTo(0,y+(dos?-1:7),60,y+2);g.stroke()}}
    if(C.haut===1)carreaux(-60,-450,120,180)};
  fusion([torse],C.couleurBase,{o:18,l:9,lie:3,motif:()=>{raies();
    lueur(-40,-360,20,90,'rgba(20,8,40,.32)');lueur(18,-398,18,20,'rgba(255,240,218,.28)');
    if(dos){lueur(0,-380,7,70,'rgba(20,8,40,.3)');lame([-34,-404],[-18,-384],[-5,-372],8,.8);lame([34,-404],[18,-384],[5,-372],8,.8)}
    else{lueur(0,-372,30,8,'rgba(20,8,40,.22)');if(C.haut===2){trait('M0,-432 V-278','#2a1420',2.4,.65);for(let y=-410;y<-290;y+=30)rond(-5,y,2.6,2.6,'#e8dcc0')}}
    lame([-32,-330],[-12,-316],[4,-326],9,1);lame([32,-312],[10,-298],[-8,-308],10,1.1);lame([-30,-292],[0,-282],[30,-294],9,1.1);
    semis(-60,-445,120,170,1100,'rgba(70,40,60,.10)')}});
  if(C.salopette){const b=forme([[-22,-378,1],[22,-378,1],[30,-330],[34,-276,1],[-34,-276,1],[-30,-330]]);
    if(!dos)fusion([b],C.pantalon,{o:8,l:5,lie:1.5,motif:()=>{trait('M-14,-362 H14 V-336 Q0,-328 -14,-336 Z','#141828',1.4,.55)}});
    for(const s of[-1,1]){trait(`M${s*(dos?-8:19)},${dos?-300:-376} L${s*30},-434`,C.pantalon,9);if(!dos)rond(s*19,-375,4,4,'#d9ad66')}}
  /* la ceinture */
  fusion([forme([[-35,-290,1],[0,-288],[35,-290,1],[35,-276,1],[0,-273],[-35,-276,1]])],'#4a2c1e',{o:4,l:2,lie:1,motif:()=>{for(const x of[-24,-9,9,24]){g.fillStyle='rgba(255,220,180,.25)';g.fillRect(x,-291,2,19)}}});
  if(!dos){g.fillStyle='#e0ac4c';g.fillRect(-7,-289,14,14);g.fillStyle='#4a2c1e';g.fillRect(-3.5,-286,7,8)}
  if(C.haut===0){trait('M-17,-441 Q0,' +(dos?'-436':'-428')+' 17,-441',ombre(C.couleur,.82),3.4)}
  g.restore();
  haut_(()=>{if(tr)brasV(pres,dos,tr,p,false);else for(const s of[-1,1])brasV(s,dos,0,p,false);teteV(dos,tr,ferme)});
}
function docker(t,o){
  if(o.vue){ASSIS=null;vueFD(o.vue.startsWith('dos'),o.vue.endsWith('34')?1:0,o.p??null,o.ferme);return}
  ASSIS=o.assis?t:null;const x=o.assis?-60:0,repos=o.repos||!!o.assis,bob=repos?.6:4*Math.cos(t*2*TAU),hy=SOL-270+bob,lean=repos?.025:.06+.012*Math.cos(t*2*TAU);
  const pt=(px,py)=>[x+px*Math.cos(lean)-py*Math.sin(lean),hy+px*Math.sin(lean)+py*Math.cos(lean)];
  const epL=pt(-6,-146),epP=pt(-8,-143),base=pt(2,-176),tx=base[0]+6,ty=base[1]-38+(repos?0:Math.cos(t*2*TAU-.7)*.8);
  const R=new DOMMatrix().translate(x,hy).rotate(lean*180/Math.PI),repere_=f=>{g.save();g.translate(x,hy);g.rotate(lean);f();g.restore()};
  const bassin=forme([[-22,-20],[2,-22],[24,-18],[26,4],[22,24],[6,42],[-13,40],[-27,26],[-31.5,8],[-28,-10]]);
  /* le haut du dos descend de la nuque en une seule courbe */
  const torse=forme([[-23,-4],[-23.5,-30],[-25,-56],[-29,-84],[-33.5,-112],[-36,-134],[-34,-153],[-27,-168],[-20,-178],[-15,-186],[-8,-182.5],[1,-173.5],[11,-167.5],[23,-163],[30,-146],[33,-127],[31.5,-108],[29,-90],[28.5,-64],[28.5,-38],[27,-4],[0,-2]]);
  if(o.seulBras){bras(t,epP,false,repos);ASSIS=null;return}
  bras(t+.5,epL,true,repos);jambe(t+.5,x,hy,true,null,repos);
  g.save();g.translate(tx,ty);poseTete(cou());g.restore();
  jambe(t,x,hy,false,place(bassin,R),repos);
  const ang=o.assis?.34:repos?-.52:-Math.cos(t*TAU)*.42+.03,humerus=repos&&!o.assis?88:92,coude=[epP[0]+Math.sin(ang)*humerus,epP[1]+Math.cos(ang)*humerus];
  const manche=os(epP,coude,[[-.08,11,13],[.1,18,18],[.3,20,19],[.55,18.5,17.5],[.8,16,16],[.97,15,15]]);
  const lisse=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
  const sansBras=new Path2D();sansBras.rect(-900,-1500,1800,1900);sansBras.addPath(manche);
  fusion([place(torse,R),manche],C.couleurBase,{o:22,l:9,lie:4,motif:()=>{
    repere_(()=>{
      if(C.haut===0){const pente=Math.tan((ang-lean)*.7);g.strokeStyle=C.raie;g.lineWidth=6.5;g.lineJoin='round';
        for(let y=-197;y<14;y+=15){const poids=lisse((y+143)/45),axe=-8+Math.tan(ang-lean)*(y+143);g.beginPath();
          for(let X=-110;X<=110;X+=3){const dx=X-axe,w=lisse((40-Math.abs(dx))/22),Y=y+1+((X+2)/50)**2*5-pente*Math.max(-22,Math.min(22,dx))*w*poids;X>-110?g.lineTo(X,Y):g.moveTo(X,Y)}g.stroke()}}
      if(C.haut===1)carreaux(-90,-210,180,230);
      if(C.haut===2){g.fillStyle='rgba(225,232,240,.8)';g.fillRect(-90,-78,180,7);g.fillStyle='rgba(40,20,40,.25)';g.fillRect(-90,-71,180,1.6);
        trait('M17,-160 Q33,-130 29,-92 Q18,-66 18,0','#2a1420',2.4,.65);trait('M13,-158 Q29,-130 25,-92 Q14,-66 14,0','#fff0c8',1,.45);
        for(const[a,b]of[[28,-132],[24,-98],[16,-58],[15,-30]]){rond(a-6,b,2.6,2.6,'#e8dcc0');rond(a-6,b,1,1,'#6a5030')}
        trait('M-24,-50 H6 V-38 Q-9,-32 -24,-38 Z','#2a1420',1.4,.55)}
      if(C.haut===3){for(const X of[-24,4,22])for(let y=-180;y<-14;y+=11){trait(`M${X-4},${y} q8,5 0,11`,'#1a0820',2.2,.30);trait(`M${X+4},${y} q-8,5 0,11`,'#ffe6d0',1.8,.22)}
        for(let X=-40;X<44;X+=5)trait(`M${X},-18 v20`,'#1a0820',1.8,.35)}
      lueur(-34,-96,30,100,'rgba(20,8,40,.34)');lueur(25,-134,17,24,'rgba(255,240,218,.30)');lueur(25,-99,19,13,'rgba(20,8,40,.26)');lueur(6,-8,44,16,'rgba(20,8,40,.22)');
      lame([-4,-126],[14,-110],[34,-118],11,1.25);lame([-2,-118],[16,-96],[30,-84],7,.7);lame([-12,-112],[-22,-86],[-24,-58],8,.8);
      lame([-4,-58],[12,-46],[30,-64],10,1.25);lame([-25,-40],[0,-25],[29,-40],11,1.3);lame([-22,-22],[2,-8],[28,-24],10,1.2);lame([8,-30],[18,-22],[29,-25],5,.7);lame([6,-92],[17,-66],[14,-42],5,.55);
      semis(-70,-196,140,206,1700,'rgba(70,40,60,.10)');semis(-69,-195,140,206,900,'rgba(255,250,240,.12)')});
    if(C.salopette){g.save();g.clip(sansBras,'evenodd');repere_(()=>{
      const b=forme([[2,-116,1],[48,-118,1],[46,-70],[34,-20],[34,8,1],[-34,8,1],[-34,-20,1],[-2,-30],[4,-70]]);g.fillStyle=C.pantalon;g.fill(b);
      trait('M6,-111 H44 M6,-106 H44','#e8d0a8',.9,.55);trait('M-30,-18 Q-4,-28 4,-60 L4,-112','#141828',1.6,.6);trait('M14,-94 H38 V-72 Q26,-66 14,-72 Z','#141828',1.3,.55);
      g.lineCap='butt';g.strokeStyle=C.pantalon;g.lineWidth=9;g.beginPath();g.moveTo(8,-112);g.quadraticCurveTo(0,-150,-14,-180);g.stroke();trait('M12,-112 Q4,-150 -10,-182','#141828',1,.5);
      rond(9,-112,4,4,'#d9ad66');rond(9,-112,1.6,1.6,'#6a4a20')});g.restore()}}});
  modele(manche,epP[1]-6,epP[1]+40);
  /* les plis, posés après l'ombrage pour rester lisibles : sur le devant du haut, puis sur la manche */
  g.save();g.translate(x,hy);g.rotate(lean);g.clip(torse);
  lame([4,-128],[18,-114],[34,-122],9,.95);lame([8,-104],[20,-94],[31,-92],6,.6);lame([2,-66],[16,-52],[31,-64],9,1);lame([-6,-40],[10,-24],[30,-36],12,1.05);lame([0,-20],[14,-9],[29,-22],9,.9);
  lame([-30,-60],[-20,-42],[-6,-34],9,.8);g.restore();
  g.save();g.clip(manche);g.translate(...epP);g.rotate(-ang);
  lame([-19,38],[-2,52],[19,44],9,.9);lame([-18,56],[2,66],[18,60],7,.75);if(C.longues)lame([-16,74],[0,86],[16,80],7,.9);else lame([-17,70],[0,75],[17,66],6,.7);g.restore();
  repere_(()=>{
    g.lineCap='round';g.lineJoin='round';
    if(C.haut===0){const col=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D(d))},d='M-13,-184 C-7,-178 -1,-173 6,-169.5 C12,-167 17,-165.5 22,-163.5';
      col('M-12,-186.5 C-6,-180.5 0,-175.5 7,-172 C13,-169.5 18,-168 22,-166','rgba(70,28,30,.26)',2.4);col(d,ombre(C.couleur,.82),3.2);col(d,'rgba(255,248,232,.16)',1);
      
      col('M-13,-181 C-7,-175 -1,-170 6,-166.5 C12,-164 17,-162.5 22,-160.5','rgba(30,12,50,.2)',1.8)}
    if(C.haut===1){vol(forme([[-17,-187],[-8,-174],[6,-165],[17,-167],[23,-148,1],[6,-155],[-11,-165],[-20,-179]]),clair(C.couleur,.12),{o:4,l:2});}
    if(C.haut===2){vol(forme([[-18,-192],[-8,-183],[10,-173],[23,-163],[18,-153],[3,-158],[-13,-168],[-24,-181]]),ombre(C.couleur,.88),{o:6,l:3});trait('M-19,-183 Q-5,-165 17,-158','#2a1420',1.2,.5)}
    if(C.haut===3){g.strokeStyle=ombre(C.couleur,.82);g.lineWidth=14;g.beginPath();g.moveTo(-15,-183);g.quadraticCurveTo(-6,-160,17,-162);g.stroke();
      for(let i=1;i<11;i++){const u=i/11,q=1-u,a=q*q*-15+2*u*q*-6+u*u*17,b=q*q*-183+2*u*q*-160+u*u*-162;trait(`M${a-2},${b+6} L${a+3},${b-6}`,'#1a0820',1.4,.35)}}
    g.save();g.clip(forme([[-30,-18],[0,-16],[30,-18],[32,6],[-32,6]]));g.clip(torse);
    g.fillStyle='#4a2c1e';g.fillRect(-32,-14,64,14);g.fillStyle='rgba(30,8,40,.4)';g.fillRect(-32,-14,22,14);g.fillStyle='#e0ac4c';g.fillRect(12,-13,11,12);g.fillStyle='#4a2c1e';g.fillRect(15,-10,5,6);g.restore()});
  g.save();g.translate(tx,ty);poseTete(o.tetes[o.cligne?1:0]);if(C.pipe)pipe(t);g.restore();
  if(!o.sansBras)bras(t,epP,false,repos);
  ASSIS=null;
}
/* les mains : chargées une fois, teintées selon la peau */
/* le dessin se fait dans perso3-w.js quand le téléphone le permet */
const A_PART=false&&typeof importScripts!=='function'&&typeof Worker==='function'&&typeof OffscreenCanvas==='function';
const IMG=A_PART?[]:['dos','paume','chev1','chev2','chev3','chev4'].map(n=>{const u='../assets/perso3/'+n+'.webp?v=1',o={im:{naturalWidth:0}};
  o.p=typeof Image==='function'?new Promise(ok=>{const im=new Image();im.onload=()=>{o.im=im;ok(true)};im.onerror=()=>ok(false);im.src=u})
    :fetch(u).then(r=>r.blob()).then(createImageBitmap).then(b=>{b.naturalWidth=b.width;b.naturalHeight=b.height;o.im=b;return true}).catch(()=>false);return o});
const pret=()=>Promise.all(IMG.map(i=>i.p));
function choisir(choix){
  const c=normal(choix);
  C={peau:PEAUX[c.pe],yeux:YEUX[c.ye],po:POILS[c.po],sourcils:c.so,coiffure:c.ch,barbe:c.ba,chapeau:c.cv,couleurCh:CHAPS[c.cc],
    haut:c.ha,longues:c.ha>1,couleur:c.ha===0?'#efe6d4':HAUTS[c.ha][c.hc],raie:RAYURES[c.hc],salopette:c.att===1,pantalon:PANTS[c.pa],bottes:BOTTES[c.bt],tatouage:c.ta,pipe:c.pi};
  C.couleurBase=C.couleur;
  CHEV=IMG.slice(2).map(i=>i.im.naturalWidth?i.im:null);
  MAINS=IMG.slice(0,2).map((i,n)=>i.im.naturalWidth?garde('m'+n+C.peau,()=>{const cv=toile(i.im.naturalWidth,i.im.naturalHeight);cv.getContext('2d').drawImage(i.im,0,0);const t=teintePeau(cv,C.peau),y=t.getContext('2d');y.setTransform(1,0,0,1,0,0);y.globalCompositeOperation='source-atop';y.globalAlpha=.3;y.fillStyle=C.peau;y.fillRect(0,0,t.width,t.height);y.globalAlpha=1;y.globalCompositeOperation='source-over';return t}):null);
  return C;
}
/* la boîte d'un personnage, en unités : origine au sol, entre les pieds */
const X0=-150,Y0=-600,LARG=300,HAUT=615;
const LUMIERES={soir:{a:'rgba(74,34,40,.20)',b:'rgba(34,18,52,.24)'},lune:{a:'rgba(62,36,34,.26)',b:'rgba(8,16,46,.40)'},jour:{a:'rgba(60,60,110,.06)',b:'rgba(255,240,215,.03)'}};
function atelier(s){return{s,w:Math.ceil(LARG*s),h:Math.ceil(HAUT*s),perso:null,rim:null}}
function peindre(at,t,o,lum){
  FW=at.w;FH=at.h;for(const c of CV){if(c.width!==FW||c.height!==FH){c.width=FW;c.height=FH}}
  const perso=at.perso||(at.perso=toile(FW,FH)),p=perso.getContext('2d'),sortie=toile(FW,FH),q=sortie.getContext('2d');
  p.setTransform(1,0,0,1,0,0);p.globalCompositeOperation='source-over';p.clearRect(0,0,FW,FH);p.setTransform(at.s,0,0,at.s,-X0*at.s,-Y0*at.s);g=p;docker(t,o);
  p.setTransform(1,0,0,1,0,0);p.globalCompositeOperation='source-atop';const d=p.createLinearGradient((-110-X0)*at.s,0,(120-X0)*at.s,0);d.addColorStop(0,lum.a);d.addColorStop(1,lum.b);p.fillStyle=d;p.fillRect(0,0,FW,FH);p.globalCompositeOperation='source-over';
  const rim=at.rim||(at.rim=toile(FW,FH)),r=rim.getContext('2d');
  const bord=(dx,dy,col,al)=>{r.globalCompositeOperation='source-over';r.clearRect(0,0,FW,FH);r.drawImage(perso,0,0);r.globalCompositeOperation='destination-out';r.drawImage(perso,dx*at.s,dy*at.s);r.globalCompositeOperation='source-in';r.fillStyle=col;r.fillRect(0,0,FW,FH);p.globalAlpha=al;p.drawImage(rim,0,0);p.globalAlpha=1};
  q.drawImage(perso,0,0);return sortie;
}
/* la liste des images à peindre pour une demande ; p : priorité (0 = tout de suite) */
function etapes(d){
  if(d.type==='portrait')return[{nom:'portrait',i:0,p:d.vite?0:1,faire:()=>{const cv=toile(d.taille,d.taille);peindreTetePortrait(cv,d.choix);return cv}}];
  const c=normal(d.choix),lum=LUMIERES[d.lum]||LUMIERES.soir;let at,T;
  let am;const image=(t,o,m)=>()=>{choisir(c);const a=m&&d.sm<d.s?(am=am||atelier(d.sm)):(at=at||atelier(d.s));T=T||tetes();return peindre(a,t,Object.assign({tetes:T},o),lum)};
  const e=(nom,i,p,t,o)=>({nom,i,p,faire:image(t,o,nom==='marche')});
  if(d.type==='assis'){const l=[e('corps',0,0,0,{assis:true,sansBras:true}),e('bras',0,0,0,{assis:true,seulBras:true}),e('cligne',0,2,0,{assis:true,sansBras:true,cligne:true})];
    return l}
  const l=[e('repos',0,d.seul&&!d.vite?1:0,.12,{repos:true})];
  if(!d.seul){for(let i=0;i<N;i++)l.push(e('marche',i,i%2?3:i%4?2.2:2,i/N,{}));l.push(e('cligne',0,3,.12,{repos:true,cligne:true}))}
  return l;
}
/* les demandes à l'ouvrier */
let ouvrier=null,numero=0;const attentes=new Map();
function demander(d,recu){
  if(!ouvrier){ouvrier=new Worker('perso3-w.js?v=11');ouvrier.onmessage=m=>{const{id,nom,i,im,fin}=m.data,f=attentes.get(id);if(!f){im.close();return}if(fin)attentes.delete(id);f(nom,i,im,fin)}}
  const id=++numero;attentes.set(id,recu);ouvrier.postMessage(Object.assign({id},d));return id;
}
const sprite=s=>({s,repos:null,cligne:null,marche:[],corps:[],bras:null,fini:false,mort:false,id:0,
  presser(){if(this.id&&!this.mort)ouvrier.postMessage({presse:this.id})},
  annuler(){this.mort=true;if(this.id){attentes.delete(this.id);ouvrier.postMessage({stop:this.id})}},
  liberer(){this.annuler();for(const im of[this.repos,this.cligne,this.bras,...this.marche,...this.corps])if(im&&im.close)im.close();this.repos=this.bras=this.cligne=null;this.marche=[];this.corps=[]}});
/* la même liste, peinte ici pour les vieux téléphones */
function iciMeme(sp,d,recu){
  const l=etapes(d).sort((a,b)=>a.p-b.p),suite=n=>{if(sp.mort||n>=l.length)return;recu(l[n].nom,l[n].i,l[n].faire(),n===l.length-1);setTimeout(()=>suite(n+1),30)};
  pret().then(()=>setTimeout(()=>suite(0),0));
}
/* un personnage prêt à poser. s : pixels par unité. o.pret : dès qu'on peut le montrer ; o.fini : la marche est là */
function creer(choix,s,lumiere='soir',o={}){
  s=Math.round(s*20)/20;const sp=sprite(s),d={type:'creer',choix:normal(choix),s,lum:lumiere,seul:!!o.seul,vite:!!o.vite,sm:Math.round((o.sm||s)*20)/20};
  const recu=(nom,i,im,fin)=>{if(nom==='marche')sp.marche[i]=im;else sp[nom]=im;if(nom==='repos'&&o.pret)o.pret();/* la marche est possible dès qu'une image sur deux est prête, puis elle s'affine */
    if(!sp.fini&&nom==='marche'){let n=0;for(let j=0;j<N;j+=4)if(sp.marche[j])n++;if(n===N/4){sp.fini=true;if(o.fini)o.fini()}}};
  if(A_PART)sp.id=demander(d,recu);else iciMeme(sp,d,recu);
  return sp;
}
/* assis au bord du quai : le corps et le bras de devant à part, pour glisser la canne entre les deux. La hanche est en (-60,-270) */
function assis(choix,s,lumiere,pret_){
  s=Math.round(s*20)/20;const sp=sprite(s),d={type:'assis',choix:normal(choix),s,lum:lumiere};let montre=false;
  const recu=(nom,i,im)=>{if(nom==='corps')sp.corps[i]=im;else sp[nom]=im;if(!montre&&sp.corps[0]&&sp.bras){montre=true;if(pret_)pret_()}};
  if(A_PART)sp.id=demander(d,recu);else iciMeme(sp,d,recu);
  return sp;
}
/* pose le personnage : pieds en (x, y), k = taille d'une unité, pas = distance parcourue en unités ou null à l'arrêt */
function poser(x2,sp,x,y,k,pas,sens=1,t=0){
  if(!sp||!sp.repos)return;
  let im=(t%3.7<.13&&sp.cligne)||sp.repos;
  if(pas!==null&&sp.fini){const i=((Math.floor(pas/PAS*N)%N)+N)%N;im=sp.marche[i]||sp.marche[i&~1]||sp.marche[i&~3]||im}
  x2.save();x2.translate(x,y);x2.scale(sens<0?-1:1,pas===null?1+.004*Math.sin(t*2.1):1);x2.drawImage(im,X0*k,Y0*k,LARG*k,HAUT*k);x2.restore();
}
/* la tête seule, pour les vignettes */
function peindreTetePortrait(cv,choix){
  choisir(choix);const T=tetes(),x=cv.getContext('2d'),k=cv.width/128;
  x.setTransform(k,0,0,k,cv.width*.5+8*k,cv.height*.52);g=x;poseTete(cou());vol(forme([[-44,56],[-28,52],[-6,68],[26,64],[34,96],[-48,96]]),C.couleur,{o:8,l:4,sans:1});poseTete(T[0]);x.setTransform(1,0,0,1,0,0);
}
function portrait(cv,choix,vite){
  const peint=im=>{const x=cv.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,cv.width,cv.height);x.drawImage(im,0,0)};
  if(A_PART)demander({type:'portrait',choix:normal(choix),taille:cv.width,vite:!!vite},(n,i,im)=>{peint(im);im.close()});
  else pret().then(()=>peindreTetePortrait(cv,choix));
}
let atl=null,tt=null,cle='';
function vue(choix,v,s,p=null,ferme=false){const c=normal(choix);choisir(c);const k=JSON.stringify([c,s]);if(k!==cle){cle=k;atl=atelier(s);tt=tetes()}
  return peindre(atl,0,{vue:v,p,ferme,repos:true,tetes:tt},LUMIERES.jour)}
return{vue,PEAUX,YEUX,POILS,HAUTS,RAYURES,PANTS,BOTTES,CHAPS,NB,DEF,PAS,normal,hasard,ancien,pret,creer,assis,poser,portrait,etapes,BOITE:{X0,Y0,LARG,HAUT}};
})();
/* une image : e = [vue, nom, numéro] */
self.peindre8=(choix,s,[v,nom,i])=>{
  if(v==='profil'){const M=Marin8;const l=M.etapes({type:'creer',choix:M.normal(choix),s,lum:'jour',seul:false,sm:s});
    return l.find(x=>x.nom===nom&&x.i===(nom==='marche'?i*2:0)).faire()}
  return Marin8.vue(choix,v,s,nom==='marche'?i/16:null,nom==='cligne')};
