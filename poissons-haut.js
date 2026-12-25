/* Les poissons vus d'en haut : chaque espèce est peinte une fois, en 16 poses de nage. Ne dépend de rien. */
const PoissonsHaut=(()=>{
const TAU=Math.PI*2,N=16,W_=300,H_=180;
let s_=1;const al=()=>(s_=(s_*16807)%2147483647)/2147483647;
/* dos, milieu, flanc, nageoire, largeur, longueur */
const E=[
 {dos:'#0d3550',mil:'#2f7f99',fl:'#eaf7fb',nag:'170,215,230',w:19,l:190,motif:'sardine'},
 {dos:'#14553f',mil:'#2fa06a',fl:'#bfeeb0',nag:'250,170,80',w:23,l:180,motif:'girelle'},
 {dos:'#8c1f24',mil:'#e04a3c',fl:'#ffd0b8',nag:'255,150,120',w:27,l:180,motif:'rouget'},
 {dos:'#641a14',mil:'#b8432c',fl:'#eda06a',nag:'225,110,70',w:36,l:170,motif:'rascasse',ep:1},
 {dos:'#3d5068',mil:'#96a8bc',fl:'#f6f2e2',nag:'190,200,215',w:38,l:185,motif:'daurade'},
 {dos:'#22323f',mil:'#6c8494',fl:'#dfe9ee',nag:'150,175,190',w:27,l:215,motif:'loup'},
 {type:'poulpe',l:190},
 {dos:'#1b1c22',mil:'#4a4a56',fl:'#a8a6a0',nag:'120,120,130',w:17,l:250,motif:'congre',long:1},
 {type:'botte',l:150},
 {dos:'#8a4a08',mil:'#e8a21c',fl:'#fff3b4',nag:'255,215,110',w:36,l:200,motif:'roi',ep:1}];
function corps(c,f,ph){
  const L=f.l,W=f.w,amp=f.long?20:11,
    sp=u=>amp*Math.pow(u,1.6)*Math.sin(ph-u*(f.long?8:4.2)),X=u=>L*(.42-u*.8),
    larg=u=>f.long?W*Math.min(1,Math.sqrt(u*9))*(1-u*.72):W*(u<.34?Math.pow(Math.sin(u/.34*1.5708),.62):.14+.86*Math.pow(Math.cos((u-.34)/.66*1.5708),1.15));
  const bord=s=>{const l=[];for(let i=0;i<=34;i++){const u=i/34;l.push([X(u),sp(u)+s*larg(u)])}return l};
  const forme=new Path2D();bord(-1).forEach((p,i)=>i?forme.lineTo(...p):forme.moveTo(...p));bord(1).reverse().forEach(p=>forme.lineTo(...p));forme.closePath();
  const nageoire=(u,s,long,ouv,larg_)=>{const bx=X(u),by=sp(u)+s*larg(u)*.78,a=s*(ouv+Math.sin(ph*1+u*5)*.14)+0,dx=-Math.cos(a)*long,dy=Math.sin(a)*long;
    const d=c.createLinearGradient(bx,by,bx+dx,by+dy);d.addColorStop(0,`rgba(${f.nag},.95)`);d.addColorStop(1,`rgba(${f.nag},.35)`);c.fillStyle=d;
    c.beginPath();c.moveTo(bx+6,by);c.quadraticCurveTo(bx+dx*.4+8,by+dy*.9+s*larg_*.5,bx+dx,by+dy);c.quadraticCurveTo(bx+dx*.55-10,by+dy*.55,bx-12,by-s*2);c.closePath();c.fill();
    c.strokeStyle='rgba(255,255,255,.45)';c.lineWidth=.9;for(let k=0;k<5;k++){const q=k/4;c.beginPath();c.moveTo(bx-2-q*5,by);c.quadraticCurveTo(bx+dx*.45-q*8,by+dy*.6,bx+dx*(1-q*.22)-q*6,by+dy*(1-q*.3));c.stroke()}};
  for(const s of[-1,1]){nageoire(.27,s,W*(f.ep?1.9:1.35),.85,f.ep?W*.9:W*.45);nageoire(.58,s,W*.75,.55,W*.25);
    if(f.ep){c.strokeStyle=f.mil;c.lineWidth=2;for(let k=0;k<6;k++){const u=.2+k*.065,x=X(u),y=sp(u)+s*larg(u)*.9;c.beginPath();c.moveTo(x,y);c.lineTo(x-15,y+s*(16-k));c.stroke()}}}
  /* la queue */
  {const x=X(1),y=sp(1),x0=X(.97),pente=(sp(1)-sp(.9))*1.5,q=f.long?W*.55:W*1.05,lg_=f.long?30:L*.2;
   const d=c.createLinearGradient(x,y,x-lg_,y);d.addColorStop(0,f.mil);d.addColorStop(.35,`rgba(${f.nag},.95)`);d.addColorStop(1,`rgba(${f.nag},.45)`);c.fillStyle=d;
   c.beginPath();c.moveTo(x0,y-3);c.quadraticCurveTo(x-lg_*.45,y+pente-q*.5,x-lg_,y+pente*2-q);c.quadraticCurveTo(x-lg_*.55,y+pente*1.2,x-lg_*.58,y+pente*1.2);c.quadraticCurveTo(x-lg_*.55,y+pente*1.2,x-lg_,y+pente*2+q);c.quadraticCurveTo(x-lg_*.45,y+pente+q*.5,x0,y+3);c.closePath();c.fill();
   c.strokeStyle='rgba(255,255,255,.38)';c.lineWidth=.9;for(let k=-4;k<=4;k++){const t=k/4,fin=1-.42*(1-Math.abs(t));c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x-lg_*.5,y+pente+t*q*.35,x-lg_*fin,y+pente*2*fin+t*q*.93);c.stroke()}}
  /* le corps : flancs clairs, dos sombre */
  {const d=c.createLinearGradient(0,-W,0,W);[[0,f.fl],[.2,f.mil],[.48,f.dos],[.58,f.dos],[.82,f.mil],[1,f.fl]].forEach(q=>d.addColorStop(...q));c.fillStyle=d;c.fill(forme)}
  c.save();c.clip(forme);
  /* les écailles */
  if(!f.long){c.lineWidth=.8;for(let i=0;i<30;i++){const u=.2+i*.027,w=larg(u),n=7;for(let k=-n;k<=n;k++){const y=sp(u)+(k+(i%2)*.5)*w/n,x=X(u);c.strokeStyle=`rgba(255,255,255,${.1+.2*Math.abs(k)/n})`;c.beginPath();c.arc(x+3,y,w/n*.75,1.9,4.38);c.stroke()}}}
  const pt=(u,v,r,col,ry)=>{c.fillStyle=col;c.beginPath();c.ellipse(X(u),sp(u)+v*larg(u),r,ry||r,0,0,TAU);c.fill()};
  const bande=(v,col,ep,u0,u1,zig)=>{c.strokeStyle=col;c.lineWidth=ep;c.lineCap='round';c.beginPath();for(let i=0;i<=30;i++){const u=u0+(u1-u0)*i/30,x=X(u),y=sp(u)+v*larg(u)+(zig?(i%2?zig:-zig):0);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()};
  s_=7+f.l;const taches=(n,r,col)=>{for(let i=0;i<n;i++)pt(.08+al()*.85,al()*1.8-.9,1+al()*r,col)};
  for(const s of[-1,1]){
    if(f.motif==='sardine'){bande(s*.52,'rgba(170,240,235,.75)',4,.18,.92);for(let i=0;i<7;i++)pt(.3+i*.07,s*.36,2.3-i*.15,'rgba(5,25,45,.75)')}
    if(f.motif==='girelle'){bande(s*.42,'#ff8a2a',6,.16,.95,3.5);bande(s*.7,'#57d6e0',2.5,.1,.9);pt(.3,s*.55,7,'#123a7a',5)}
    if(f.motif==='rouget'){bande(s*.45,'#ffd060',3,.18,.9);bande(s*.72,'#ffb070',1.6,.2,.85)}
    if(f.motif==='daurade'){pt(.29,s*.72,9,'rgba(30,20,30,.75)',7);pt(.3,s*.8,5,'#e0663a',4);for(let k=1;k<5;k++)bande(s*k*.2,'rgba(70,90,120,.35)',1.4,.3,.9)}
    if(f.motif==='loup'){bande(s*.5,'rgba(20,35,45,.6)',1.6,.25,.95);pt(.27,s*.75,5,'rgba(20,30,40,.6)')}}
  if(f.motif==='daurade')c.strokeStyle='#f6c23c',c.lineWidth=7,c.beginPath(),c.moveTo(X(.13),sp(.13)-larg(.13)),c.quadraticCurveTo(X(.09),sp(.09),X(.13),sp(.13)+larg(.13)),c.stroke();
  if(f.motif==='rascasse'){taches(46,6,'rgba(60,8,4,.55)');taches(36,4,'rgba(255,190,130,.65)')}
  if(f.motif==='congre'){taches(60,2.4,'rgba(230,225,210,.28)');bande(0,'rgba(0,0,0,.45)',5,.1,.98)}
  if(f.motif==='roi'){for(let k=1;k<6;k++){pt(.16+k*.12,0,6,'rgba(255,255,220,.6)',11)}taches(30,2,'rgba(255,255,255,.9)')}
  /* modelé : ombre sur les bords, reflet le long du dos */
  c.strokeStyle='rgba(4,14,30,.45)';c.lineWidth=7;c.stroke(forme);
  c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=W*.42;c.lineCap='round';c.beginPath();for(let i=3;i<=26;i++){const u=i/34,x=X(u),y=sp(u)-larg(u)*.34;i>3?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2.4;c.stroke();
  /* l'ouïe */
  for(const s of[-1,1]){c.strokeStyle='rgba(8,20,36,.45)';c.lineWidth=2;c.beginPath();c.moveTo(X(.2),sp(.2)+s*larg(.2)*.2);c.quadraticCurveTo(X(.3),sp(.3)+s*larg(.3)*.55,X(.24),sp(.24)+s*larg(.24));c.stroke()}
  c.restore();
  /* la dorsale */
  c.strokeStyle=`rgba(${f.nag},.9)`;c.lineWidth=f.long?5:3.4;c.lineCap='round';c.beginPath();for(let i=0;i<=16;i++){const u=.32+i/16*(f.long?.66:.4),x=X(u),y=sp(u);i?c.lineTo(x,y):c.moveTo(x,y)}c.stroke();
  c.strokeStyle=f.dos;c.lineWidth=1.4;c.stroke();
  c.strokeStyle='rgba(6,18,34,.55)';c.lineWidth=1.2;c.stroke(forme);
  /* la tête : les yeux, la bouche */
  for(const s of[-1,1]){const u=.11,x=X(u),y=sp(u)+s*larg(u)*.74,r=Math.max(4.6,W*.2);
    c.fillStyle=f.mil;c.beginPath();c.arc(x,y,r*1.3,0,TAU);c.fill();c.fillStyle='#f4e2a0';c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.fillStyle='#08101c';c.beginPath();c.arc(x+r*.18,y+s*r*.08,r*.66,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+r*.42,y-r*.3,r*.24,0,TAU);c.fill()}
  c.strokeStyle='rgba(8,20,36,.6)';c.lineWidth=1.6;c.beginPath();c.moveTo(X(.04),sp(.04)-larg(.04)*.55);c.quadraticCurveTo(X(.012),sp(0),X(.04),sp(.04)+larg(.04)*.55);c.stroke();
  if(f.motif==='rouget'){c.strokeStyle='#ffe0c8';c.lineWidth=1.8;for(const s of[-1,1]){c.beginPath();c.moveTo(X(.02),s*4);c.quadraticCurveTo(X(0)+14,s*(12+Math.sin(ph)*3),X(0)+22,s*(9+Math.sin(ph+s)*6));c.stroke()}}
  if(f.motif==='roi'){const x=X(.2),y=sp(.2);c.fillStyle='#fff0a0';c.strokeStyle='#a86a00';c.lineWidth=2;c.beginPath();[[-12,-14],[2,-9],[13,-13],[9,0],[13,13],[2,9],[-12,14],[-6,0]].forEach((q,i)=>i?c.lineTo(x+q[0],y+q[1]):c.moveTo(x+q[0],y+q[1]));c.closePath();c.fill();c.stroke();c.fillStyle='#e0483a';c.beginPath();c.arc(x,y,3.6,0,TAU);c.fill()}}
function poulpe(c,f,ph){
  c.lineCap='round';
  for(let k=0;k<8;k++){const s=k<4?-1:1,i=k%4,a0=Math.PI+s*(.2+i*.6),pts=[[-4,s*6]];let x=-4,y=s*6,a=a0;for(let j=1;j<=16;j++){const u=j/16;a=a0+Math.sin(ph+j*.42+k*1.7)*.75*u+s*u*u*.9;x+=Math.cos(a)*7;y+=Math.sin(a)*7;pts.push([x,y])}
    for(const[col,d]of[['#6c2244',4],['#c4567a',0],['#f2a4b4',-7]])for(let j=1;j<pts.length;j++){const w=19*(1-j/17.5)+2;if(w+d<=0)continue;c.strokeStyle=col;c.lineWidth=Math.max(1,d<0?w*.28:w+d);c.beginPath();c.moveTo(...pts[j-1]);c.lineTo(...pts[j]);c.stroke()}
    for(let j=2;j<pts.length;j+=1){c.fillStyle='#ffd8d8';c.beginPath();c.arc(pts[j][0],pts[j][1],Math.max(.8,3*(1-j/17)),0,TAU);c.fill()}}
  const g=1+Math.sin(ph)*.05,d=c.createRadialGradient(28,-10,4,20,0,48);d.addColorStop(0,'#f08ca4');d.addColorStop(.6,'#b8466c');d.addColorStop(1,'#6c2244');c.fillStyle=d;c.beginPath();c.ellipse(24,0,44*g,33/g,0,0,TAU);c.fill();
  s_=99;for(let i=0;i<34;i++){c.fillStyle=al()>.5?'rgba(255,200,210,.55)':'rgba(90,15,45,.45)';c.beginPath();c.arc(8+al()*50,al()*44-22,1+al()*3,0,TAU);c.fill()}
  for(const s of[-1,1]){c.fillStyle='#e8b8c0';c.beginPath();c.arc(2,s*22,10,0,TAU);c.fill();c.fillStyle='#ffe27a';c.beginPath();c.arc(2,s*22,7,0,TAU);c.fill();c.fillStyle='#12060e';c.beginPath();c.ellipse(2,s*22,5.5,2.6,0,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(4,s*22-2,1.6,0,TAU);c.fill()}}
function botte(c){const p=new Path2D('M -62 -28 L 12 -30 Q 26 -30 36 -36 Q 72 -44 74 -6 Q 76 26 50 30 Q 26 30 10 22 L -62 24 Q -70 -2 -62 -28 Z');const d=c.createLinearGradient(0,-36,0,30);d.addColorStop(0,'#9a6a40');d.addColorStop(1,'#4a2c18');c.fillStyle=d;c.fill(p);c.strokeStyle='#2a180c';c.lineWidth=4;c.stroke(p);
  c.fillStyle='#1c0e06';c.beginPath();c.ellipse(-60,-2,9,23,0,0,TAU);c.fill();c.strokeStyle='#e8c890';c.lineWidth=2;c.setLineDash([5,4]);c.beginPath();c.moveTo(-44,-26);c.lineTo(-44,22);c.moveTo(16,-22);c.quadraticCurveTo(34,-4,18,18);c.stroke();c.setLineDash([])}
const cache={};
function toile(){const c=document.createElement('canvas');c.width=W_;c.height=H_;return c}
function poses(p){
  if(cache[p])return cache[p];const f=E[p],r={img:[],om:[],l:f.l};
  for(let i=0;i<N;i++){const c=toile(),x=c.getContext('2d');x.translate(W_/2,H_/2);const ph=i/N*TAU;(f.type==='poulpe'?poulpe:f.type==='botte'?botte:corps)(x,f,ph);r.img.push(c);
    /* l'ombre : la silhouette, réduite puis ragrandie pour la flouter */
    const m=document.createElement('canvas');m.width=W_/5|0;m.height=H_/5|0;const y=m.getContext('2d');y.drawImage(c,0,0,m.width,m.height);y.globalCompositeOperation='source-in';y.fillStyle='#021628';y.fillRect(0,0,m.width,m.height);r.om.push(m)}
  return cache[p]=r}
/* l : longueur voulue à l'écran ; ph : avancée de la nage */
function dessiner(g,p,x,y,a,l,ph,ombre){
  const r=poses(p),i=((Math.floor(ph/TAU*N)%N)+N)%N,k=l/r.l;g.save();
  if(ombre){const a0=g.globalAlpha;g.globalAlpha=a0*.3;g.translate(x+l*.2,y+l*.34);g.rotate(a);g.drawImage(r.om[i],-W_/2*k,-H_/2*k,W_*k,H_*k)}
  else{g.translate(x,y);g.rotate(a);g.drawImage(r.img[i],-W_/2*k,-H_/2*k,W_*k,H_*k)}
  g.restore()}
return{dessiner,preparer:poses,N}})();
