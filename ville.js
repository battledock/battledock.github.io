/* La ville du port (page jeu.html) : on s'y promène à pied. Le décor est une image déjà peinte, ici on ne dessine que ce qui bouge. */
const Ville=(()=>{
const PORT=document.body.dataset.lieu==='port';
const VW=1170,VH2=2100,Z=1.6,PAS=10,NX=VW/PAS,NY=VH2/PAS;
const durs=Uint8Array.from(VILLE_PLAN.durs,Number),o={lum:VILLE_PLAN.lum};
let c=null;
const marcheur=(x,y,a,p,veste,tete,e)=>{c.save();c.translate(x,y);c.scale(e||1,e||1);rond(c,5,7,14,11,'rgba(30,20,40,.3)');c.rotate(a);
  for(const k of[-1,1]){const d=k*p*9;rond(c,k*5.5,-d,3.8,6.4,'#2c3654');rond(c,k*5.5,-d-4,3.6,4.2,'#2a1a14')}
  for(const k of[-1,1]){const d=-k*p*8;ligne(c,k*11,0,k*13,-d,veste,6.4);rond(c,k*13,-d-1.5,3,3,'#e0aa82')}
  rond(c,0,0,13.5,8.6,veste);rond(c,0,-2,10,5,mel(veste,'#ffffff',.18));if(veste==='#24508c')for(const q of[-4,0,4])ligne(c,-10,q,10,q,'rgba(248,242,230,.85)',1.4);
  rond(c,0,0,7.6,7.6,'#e0aa82');rond(c,0,1.2,7.6,6.8,tete);rond(c,-2,-1,4,3.2,mel(tete,'#ffffff',.22));c.restore()};
let tuiles=[],vignette=null,ouverte=false,plan=false,enRoute=false;
const image=n=>new Promise((ok,non)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>non(new Error('image '+n));i.src='assets/ville-'+n+'.webp?v=1'});
async function charger(){[vignette,...tuiles]=await Promise.all(['plan',0,1,2,3].map(image))}
const libreA=(x,y)=>x>0&&y>0&&x<VW&&y<VH2&&!durs[(y/PAS|0)*NX+(x/PAS|0)];
/* le chemin le plus court, case par case, jusqu'à la case libre la plus proche du but */
function chercher(ax,ay,bx,by){
  const dep=(ay/PAS|0)*NX+(ax/PAS|0),de=new Int32Array(NX*NY).fill(-1),file=[dep];de[dep]=dep;let mieux=dep,md=1e9;
  for(let n=0;n<file.length;n++){const k=file[n],i=k%NX,j=k/NX|0,d=(i*PAS+5-bx)**2+(j*PAS+5-by)**2;if(d<md){md=d;mieux=k;if(d<50)break}
    for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+u,b=j+v,q=b*NX+a;if(a<0||b<0||a>=NX||b>=NY||de[q]>=0||durs[q]||(u&&v&&(durs[j*NX+a]||durs[b*NX+i])))continue;de[q]=k;file.push(q)}}
  const res=[];for(let k=mieux;k!==dep;k=de[k])res.push([k%NX*PAS+5,(k/NX|0)*PAS+5]);return res.reverse()}

/* les portes */
const PORTES=[
 {id:'criee',nom:'LA CRIÉE · VENDRE',x:318,y:905,et:[318,745],fait:()=>vendre()},
 {id:'momo',nom:'CHEZ MOMO · MATÉRIEL',x:852,y:885,et:[852,745],fait:()=>boutique()},
 {id:'bar',nom:'LE BAR · MISSIONS',x:318,y:1245,et:[318,1105],fait:()=>mission()},
 {id:'aqua',nom:'AQUARIUM · POISSONS',x:852,y:1285,et:[852,1105],fait:()=>voirCarnet()},
 {id:'mer',nom:'TON BATEAU · PRENDRE LA MER',x:588,y:1900,et:[640,1850],fait:()=>sortir()}];
const moi={x:588,y:1822,a:0,pas:0,v:0};
let route=[],but=null,pouce=null,cam={x:588,y:1700},badauds=[];
const RUES=[[[585,360],[585,1640]],[[20,1000],[470,1000]],[[700,1000],[1150,1000]],[[20,560],[240,540],[430,620],[585,620],[760,620],[930,540],[1150,560]],[[20,1470],[1150,1470]],[[215,570],[215,1460]],[[955,570],[955,1460]]];
for(let i=0;i<54;i++){const R=RUES[i%RUES.length],k=Math.floor(al(i+3)*(R.length-1));badauds.push({R,k,u:al(i*7),sens:i%2?1:-1,v:26+al(i+11)*30,dx:(al(i*3)-.5)*34,dy:(al(i*5)-.5)*34,n:i,x:0,y:0,a:0})}
function entrer(){
  if(!PORT){location.href='jeu.html';return}
  if(enRoute||ouverte)return;enRoute=true;dire('Arrivée au port…');
  charger().then(()=>{enRoute=false;ouverte=true;cam.x=moi.x;cam.y=moi.y-120;accueil();dire('Bienvenue au port',2200)},()=>{enRoute=false;dire('Le port n’a pas chargé : touche l’écran');cv.addEventListener('pointerdown',entrer,{once:true})})}
/* reprendre la mer : on garde la partie, puis on change de page */
function sortir(){
  if(!ouverte)return;ouverte=false;pouce=null;try{sessionStorage.setItem('bd_retour','1')}catch(e){}
  const partir=()=>location.href='port.html';
  Promise.race([sb.auth.updateUser({data:{carnet,jeu}}),new Promise(r=>setTimeout(r,700))]).then(partir,partir)}
const porte=()=>PORTES.find(p=>Math.hypot(moi.x-p.x,moi.y-p.y)<52);
const pastille=()=>({x:195,y:VH-130,w:250,h:46});
const mini=()=>({x:390-14-78,y:haut()-36,w:78,h:140});
function avancer(dt){
  let dx=0,dy=0,f=0;
  if(etat==='menu'&&!plan){
    if(pouce&&pouce.actif){dx=pouce.x-pouce.ox;dy=pouce.y-pouce.oy;const d=Math.hypot(dx,dy)||1;f=Math.min(1,d/42);dx/=d;dy/=d}
    else if(route.length){const[x,y]=route[0];dx=x-moi.x;dy=y-moi.y;const d=Math.hypot(dx,dy)||1;f=1;dx/=d;dy/=d;if(d<7){route.shift();if(!route.length){const p=but;but=null;if(p&&Math.hypot(moi.x-p.x,moi.y-p.y)<52)p.fait()}}}}
  const vit=190*f;moi.v=vit;if(!vit||!ouverte)return;
  const nx=moi.x+dx*vit*dt,ny=moi.y+dy*vit*dt;if(libreA(nx,moi.y))moi.x=nx;if(libreA(moi.x,ny))moi.y=ny;
  moi.a=Math.atan2(dx,-dy);moi.pas+=dt*11*f}
function habit(k,d){const v=av&&av[k];return typeof v==='string'?v:(Perso.PALETTES[k]||[])[v]||d}
function joueur_(){
  const p=moi.v?Math.sin(moi.pas):0,veste=habit('veste','#24508c'),chap=av&&av.chapeau|0,tete=chap?habit('chapeauC','#a83a30'):habit('cheveux','#2b1d12');
  c.strokeStyle='#ffd08a';c.lineWidth=2;c.beginPath();c.ellipse(moi.x,moi.y+3,21,17,0,0,7);c.stroke();
  marcheur(moi.x,moi.y,moi.a,p,veste,tete,1.05)}
function dessin(t_,dt){
  avancer(dt);if(!ouverte)return;const g_=g;c=g_;
  const z=Z,l=390/z,h=VH/z,k=1-Math.pow(.004,dt);cam.x+=(moi.x-cam.x)*k;cam.y+=(moi.y-cam.y)*k;
  const vx=borne(cam.x-l/2,0,VW-l),vy=borne(cam.y-h/2,0,VH2-h);
  g.setTransform(K*z,0,0,K*z,-vx*K*z,-vy*K*z);
  tuiles.forEach((im,i)=>{const y=i*VH2/4;if(y<vy+h&&y+VH2/4>vy)g.drawImage(im,0,y,VW,VH2/4+.5)});
  const vu=(x,y,m)=>x>vx-m&&x<vx+l+m&&y>vy-m&&y<vy+h+m;
  /* l'eau de la fontaine */
  if(vu(585,1000,120))for(let i=0;i<3;i++){const u=(t_*.7+i/3)%1;g.strokeStyle=`rgba(235,252,255,${.7*(1-u)})`;g.lineWidth=1.6;g.beginPath();g.ellipse(585,1000,32+u*48,20+u*30,0,0,7);g.stroke()}
  for(const b of badauds){let[x0,y0]=b.R[b.k],[x1,y1]=b.R[b.k+1],d=Math.hypot(x1-x0,y1-y0);b.u+=b.sens*b.v*dt/d;
    if(b.u>1){if(b.k<b.R.length-2){b.k++;b.u=0}else{b.u=1;b.sens=-1}}else if(b.u<0){if(b.k>0){b.k--;b.u=1}else{b.u=0;b.sens=1}}
    [x0,y0]=b.R[b.k];[x1,y1]=b.R[b.k+1];b.x=x0+(x1-x0)*b.u+b.dx;b.y=y0+(y1-y0)*b.u+b.dy;
    if(vu(b.x,b.y,30)&&!(((b.x-585)/125)**2+((b.y-1000)/90)**2<1))marcheur(b.x,b.y,Math.atan2((x1-x0)*b.sens,-(y1-y0)*b.sens),Math.sin(t_*b.v*.22+b.n)*.7,['#c8402e','#f0ece0','#e8a830','#3a7a5a','#8a4a7a','#54708c'][b.n%6],['#2b1d12','#6b4726','#1c140d','#c9c9c9'][b.n%4],.9)}
  joueur_();
  /* le pointillé du trajet, les mouettes */
  for(let i=2;i<route.length;i+=3)rond(g,route[i][0],route[i][1],3,3,'rgba(255,246,232,.85)');
  if(route.length){const[x,y]=route[route.length-1],u=(t_*1.6)%1;g.strokeStyle=`rgba(255,226,180,${1-u})`;g.lineWidth=2.4;g.beginPath();g.ellipse(x,y,8+u*16,(8+u*16)*.6,0,0,7);g.stroke()}
  for(let i=0;i<14;i++){const x=(al(i)*VW+t_*(14+al(i+2)*22))%VW,y=al(i+9)*VH2+Math.sin(t_*.6+i)*30,q=Math.sin(t_*5+i)*3;if(!vu(x,y,20))continue;g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=2;g.beginPath();g.moveTo(x-8,y-q);g.quadraticCurveTo(x-3,y-5,x,y);g.quadraticCurveTo(x+3,y-5,x+8,y-q);g.stroke()}
  if(ton.voile){g.globalCompositeOperation='source-atop';g.fillStyle=ton.voile;g.fillRect(vx,vy,l,h);g.globalCompositeOperation='source-over'}
  if(ton.nuit){g.globalCompositeOperation='lighter';for(const[x,y]of o.lum)if(vu(x,y,30))halo(x,y,12+ton.nuit*8,'255,190,100');g.globalCompositeOperation='source-over'}
  g.setTransform(K,0,0,K,0,0);if(etat!=='menu')return;
  /* les enseignes, la porte, la mini-carte, le pouce */
  const ecr=(x,y)=>[(x-vx)*z,(y-vy)*z];
  g.textAlign='center';
  if(!plan){for(const p of PORTES){const[x,y]=ecr(...p.et);if(x<-60||x>450||y<150||y>VH-60||Math.hypot(moi.x-p.x,moi.y-p.y)<52)continue;g.font='500 11px Oswald,sans-serif';const nom=p.nom.split(' · ')[1],w=g.measureText(nom).width+20,X=borne(x,w/2+6,384-w/2);bar(g,X-w/2,y-11,w,22,'#fff6e8',11);g.fillStyle='#1c1008';g.fillText(nom,X,y+4)}}
  let d=g.createLinearGradient(0,0,0,150);d.addColorStop(0,'rgba(5,12,24,.7)');d.addColorStop(1,'rgba(5,12,24,0)');g.fillStyle=d;g.fillRect(0,0,390,150);
  const y0=haut()-36;bar(g,14,y0,96,32,'rgba(7,14,26,.82)',16);g.fillStyle='#ffd08a';g.font='500 14px Oswald,sans-serif';g.fillText(euros(jeu.sous),62,y0+21);
  g.fillStyle='rgba(255,255,255,.75)';g.font='500 11px Oswald,sans-serif';g.fillText('SAC '+jeu.sac.length+'/'+SACS[jeu.taille][2],62,y0+50);
  g.fillStyle='#fff';g.font='300 22px Oswald,sans-serif';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=8;g.fillText(moi.y<420?'La cathédrale':moi.y<760?'Les hauts quartiers':moi.y<1340?'La Grand-Place':moi.y<1480?'Le marché':'Le Vieux Port',195,y0+24);g.shadowBlur=0;
  const m=mini();
  if(plan){const p=grandPlan();g.fillStyle='rgba(5,10,20,.9)';g.fillRect(0,0,390,VH);g.drawImage(vignette,p.x,p.y,p.w,p.h);
    for(const q of PORTES){const x=p.x+q.x/VW*p.w,y=p.y+q.et[1]/VH2*p.h;g.font='500 10px Oswald,sans-serif';const nom=q.nom.split(' · ')[1],w=g.measureText(nom).width+16;bar(g,x-w/2,y-10,w,20,'#fff6e8',10);g.fillStyle='#1c1008';g.fillText(nom,x,y+4)}
    rond(g,p.x+moi.x/VW*p.w,p.y+moi.y/VH2*p.h,6,6,'#ff5a44');g.fillStyle='#fff';g.font='500 13px Oswald,sans-serif';g.fillText('TOUCHE OÙ TU VEUX ALLER',195,p.y+p.h+26);return}
  bar(g,m.x-3,m.y-3,m.w+6,m.h+6,'rgba(6,12,22,.85)',12);g.drawImage(vignette,m.x,m.y,m.w,m.h);g.strokeStyle='#fff';g.lineWidth=1.2;g.strokeRect(m.x+vx/VW*m.w,m.y+vy/VH2*m.h,l/VW*m.w,h/VH2*m.h);rond(g,m.x+moi.x/VW*m.w,m.y+moi.y/VH2*m.h,3.4,3.4,'#ff5a44');
  g.fillStyle='rgba(255,255,255,.8)';g.font='500 9px Oswald,sans-serif';g.fillText('PLAN',m.x+m.w/2,m.y+m.h+15);
  const p=porte();if(p){const q=pastille();bar(g,q.x-q.w/2,q.y-q.h/2,q.w,q.h,'#fff6e8',23);g.fillStyle='#14100c';g.font='500 15px Oswald,sans-serif';g.fillText(p.nom,q.x,q.y+5)}
  if(pouce&&pouce.actif){g.strokeStyle='rgba(255,246,232,.7)';g.lineWidth=2;rond(g,pouce.ox,pouce.oy,52,52,'rgba(6,14,26,.25)');g.beginPath();g.arc(pouce.ox,pouce.oy,52,0,7);g.stroke();rond(g,pouce.x,pouce.y,23,23,'rgba(255,246,232,.92)')}}
const grandPlan=()=>{const h=Math.min(VH-150,350*VH2/VW),w=h*VW/VH2;return{x:(390-w)/2,y:(VH-h)/2,w,h}};
function appui(e,p){
  if(etat!=='menu')return;
  if(plan){const q=grandPlan(),x=(p.x-q.x)/q.w*VW,y=(p.y-q.y)/q.h*VH2;plan=false;if(x<0||y<0||x>VW||y>VH2)return;
    but=PORTES.find(n=>Math.hypot(x-n.x,y-(n.y-70))<110)||null;route=chercher(moi.x,moi.y,but?but.x:x,but?but.y:y);return}
  const m=mini();if(p.x>m.x-8&&p.x<m.x+m.w+8&&p.y>m.y-8&&p.y<m.y+m.h+20){plan=true;route=[];return}
  if(!pouce)pouce={id:e.pointerId,ox:p.x,oy:p.y,x:p.x,y:p.y,actif:false}}
function glisse(e,p){if(!pouce||e.pointerId!==pouce.id)return;pouce.x=p.x;pouce.y=p.y;const dx=p.x-pouce.ox,dy=p.y-pouce.oy,d=Math.hypot(dx,dy);
  if(d>10&&!pouce.actif){pouce.actif=true;route=[];but=null;dire('')}if(d>52){pouce.ox=p.x-dx/d*52;pouce.oy=p.y-dy/d*52}}
function lache(e,annule){if(!pouce||e.pointerId!==pouce.id)return;const q=pouce;pouce=null;if(annule||q.actif||etat!=='menu')return;
  const n=porte(),b=pastille();if(n&&Math.abs(q.ox-b.x)<b.w/2+8&&Math.abs(q.oy-b.y)<b.h/2+8){route=[];vibre(30);n.fait();return}
  /* un simple toucher : on y va à pied ; une enseigne ou une devanture : on y entre */
  const l=390/Z,h=VH/Z,x=borne(cam.x-l/2,0,VW-l)+q.ox/Z,y=borne(cam.y-h/2,0,VH2-h)+q.oy/Z;
  but=PORTES.find(n=>Math.abs(x-n.x)<100&&y<n.y+20&&y>n.y-170&&n.id!=='mer')||(Math.hypot(x-646,y-1905)<80?PORTES[4]:null);
  route=chercher(moi.x,moi.y,but?but.x:x,but?but.y:y)}
return{get ouverte(){return ouverte},entrer,sortir,dessin,appui,glisse,lache,moi,PORTES,libreA,chercher}})();
