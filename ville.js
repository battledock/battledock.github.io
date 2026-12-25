/* La ville du port (page jeu.html) : on s'y promène à pied. Le décor est une image déjà peinte, ici on ne dessine que ce qui bouge. */
const Ville=(()=>{
const PORT=document.body.dataset.lieu==='port';
const P=VILLE_PLAN,VW=P.W,VH2=P.H,Z=1,PAS=10,NX=VW/PAS,NY=VH2/PAS,T=520;
const durs=Uint8Array.from(P.durs,Number),PORTES=P.portes;
let c=null;
const fonce=(a,q)=>mel(a,'#2a1430',q),clair=(a,q)=>mel(a,'#fff6d8',q);
let tuiles=[],vignette=null,ouverte=false,plan=false,enRoute=false;
const image=n=>new Promise((ok,non)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>non(new Error('image '+n));i.src='assets/ville-'+n+'.webp?v=2'});
async function charger(){[vignette,...tuiles]=await Promise.all(['plan',...Array.from({length:15},(_,i)=>i)].map(image))}
const libreA=(x,y)=>x>0&&y>0&&x<VW&&y<VH2&&!durs[(y/PAS|0)*NX+(x/PAS|0)];
/* le chemin le plus court, case par case, jusqu'à la case libre la plus proche du but */
function chercher(ax,ay,bx,by){
  const dep=(ay/PAS|0)*NX+(ax/PAS|0),de=new Int32Array(NX*NY).fill(-1),file=[dep];de[dep]=dep;let mieux=dep,md=1e9;
  for(let n=0;n<file.length;n++){const k=file[n],i=k%NX,j=k/NX|0,d=(i*PAS+5-bx)**2+(j*PAS+5-by)**2;if(d<md){md=d;mieux=k;if(d<50)break}
    for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+u,b=j+v,q=b*NX+a;if(a<0||b<0||a>=NX||b>=NY||de[q]>=0||durs[q]||(u&&v&&(durs[j*NX+a]||durs[b*NX+i])))continue;de[q]=k;file.push(q)}}
  const res=[];for(let k=mieux;k!==dep;k=de[k])res.push([k%NX*PAS+5,(k/NX|0)*PAS+5]);res.reverse();
  const droit=[];let p=[ax,ay];for(let i=0;i<res.length;){let j=Math.min(res.length-1,i+40);while(j>i&&!vue_(p,res[j]))j--;droit.push(p=res[j]);i=j+1}return droit}
function vue_(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/5);for(let i=1;i<=n;i++){const x=a[0]+(b[0]-a[0])*i/n,y=a[1]+(b[1]-a[1])*i/n;if(!libreA(x,y)||!libreA(x-4,y)||!libreA(x+4,y))return false}return true}

PORTES.forEach(p=>p.fait={criee:()=>vendre(),momo:()=>boutique(),bar:()=>mission(),aqua:()=>voirCarnet(),mer:()=>sortir()}[p.id]);
const moi={x:P.depart[0],y:P.depart[1],cap:0,vn:0,face:1,sens:1,elan:0,geste:null,gt:0,calme:0,tour:0,pas:0,v:0,vx:0,vy:0,marche:0,course:0},poussiere=[];
let route=[],but=null,pouce=null,cam={x:P.depart[0],y:P.depart[1]-200},badauds=[];
const RUES=P.rues;
for(let i=0;i<80;i++){const R=RUES[i%RUES.length],k=Math.floor(al(i+3)*(R.length-1));badauds.push({pas:al(i)*6,cap:0,R,k,u:al(i*7),sens:i%2?1:-1,v:26+al(i+11)*30,dx:(al(i*3)-.5)*34,dy:(al(i*5)-.5)*34,n:i,x:0,y:0,a:0})}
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
const mini=()=>({x:390-14-78,y:haut()-36,w:78,h:130});
function avancer(dt){
  let dx=0,dy=0,vise=0,reste=1e9;
  if(etat==='menu'&&!plan){
    if(pouce&&pouce.actif){dx=pouce.x-pouce.ox;dy=pouce.y-pouce.oy;const d=Math.hypot(dx,dy)||1,f=Math.min(1,d/48);dx/=d;dy/=d;vise=f>.93?270:40+f*130}
    else if(route.length){let[x,y]=route[0],d=Math.hypot(x-moi.x,y-moi.y);if(d<9){route.shift();if(!route.length){const p=but;but=null;if(p&&Math.hypot(moi.x-p.x,moi.y-p.y)<52)p.fait()}else{[x,y]=route[0];d=Math.hypot(x-moi.x,y-moi.y)}}
      if(route.length){dx=(x-moi.x)/(d||1);dy=(y-moi.y)/(d||1);reste=d;for(let i=1;i<route.length;i++)reste+=Math.hypot(route[i][0]-route[i-1][0],route[i][1]-route[i-1][1]);vise=reste>330?255:Math.min(165,55+reste*3)}}}
  if(!ouverte)return;
  /* on démarre et on s'arrête en douceur */
  const k=1-Math.exp(-dt*(vise?9:14));moi.vx+=(dx*vise-moi.vx)*k;moi.vy+=(dy*vise-moi.vy)*k;
  let v=Math.hypot(moi.vx,moi.vy);if(v<3){moi.vx=moi.vy=v=0}
  const x0=moi.x,y0=moi.y;
  if(v){const nx=moi.x+moi.vx*dt,ny=moi.y+moi.vy*dt;
    if(libreA(nx,ny)){moi.x=nx;moi.y=ny}
    else{const a=Math.atan2(moi.vy,moi.vx);for(const q of[.5,-.5,1,-1,1.45,-1.45]){const u=moi.x+Math.cos(a+q)*v*dt*Math.cos(q*.6),w=moi.y+Math.sin(a+q)*v*dt*Math.cos(q*.6);if(libreA(u,w)){moi.x=u;moi.y=w;break}}}}
  const fait=Math.hypot(moi.x-x0,moi.y-y0),reel=fait/(dt||1);moi.v=reel;
  moi.marche+=(Math.min(1,reel/90)-moi.marche)*(1-Math.exp(-dt*12));moi.course+=(borne((reel-175)/80,0,1)-moi.course)*(1-Math.exp(-dt*8));
  const avant=moi.pas;moi.pas+=Bonhomme.avance(fait,moi.course,1.55);if(moi.marche<.04)moi.pas=0;
  moi.elan+=(borne((v-(moi.avantV||0))/(dt||1)/5200,-.13,.1)-moi.elan)*(1-Math.exp(-dt*9));moi.avantV=v;
  /* il se tourne vers où il va, sans à-coup */
  if(v>12){const cible=Math.atan2(moi.vx,moi.vy);let d=cible-moi.cap;d=Math.atan2(Math.sin(d),Math.cos(d));moi.cap+=d*(1-Math.exp(-dt*14))}
  /* un geste se fait face à nous (ou vers celui qu'on salue) */
  if(moi.geste&&v<=12){let d=moi.vers-moi.cap;d=Math.atan2(Math.sin(d),Math.cos(d));moi.cap+=d*(1-Math.exp(-dt*12))}
  if(moi.course>.5&&Math.floor(moi.pas/Math.PI)!==Math.floor(avant/Math.PI))for(let i=0;i<3;i++)poussiere.push({x:moi.x-Math.sin(moi.cap)*(4+i*6),y:moi.y-Math.cos(moi.cap)*(3+i*3)+(Math.random()-.5)*5,t:i*.04});
  /* à l'arrêt il s'occupe ; dès qu'il repart, le geste s'interrompt */
  if(vise||v>8){moi.geste=null;moi.calme=0}
  else if(moi.geste){moi.gt+=dt;if(moi.gt>Bonhomme.DUREES[moi.geste]){moi.geste=null;moi.calme=0}}
  else if((moi.calme+=dt)>4.5){jouer(['regarde','montre','etire','gratte','poches'][Math.random()*5|0])}
  for(const p of poussiere)p.t+=dt;while(poussiere[0]&&poussiere[0].t>.45)poussiere.shift()}
function jouer(nom,vers){moi.vers=vers||0;moi.geste=nom;moi.gt=0;moi.calme=0}
function habit(k,d){const v=av&&av[k];return typeof v==='string'?v:(Perso.PALETTES[k]||[])[v]||d}
const HABITANTS=[1,2,3,4,5,6,7,0].map(n=>apparence(n));
function joueur_(t_){
  for(const p of poussiere){const u=p.t/.45;rond(c,p.x,p.y-u*5,2+u*6,1.4+u*4,`rgba(236,214,180,${.6*(1-u)})`)}
  c.strokeStyle='rgba(255,208,138,.9)';c.lineWidth=1.6;c.beginPath();c.ellipse(moi.x+1,moi.y+1,15,7,0,0,7);c.stroke();
  const w=Bonhomme.vue(moi.cap,moi.vn);moi.vn=w.n;
  Bonhomme.dessiner(c,moi.x,moi.y,{perso:av||apparence(0),vue:w.vue,q:w.q,face:w.face,phase:moi.pas,marche:moi.marche,course:moi.course,elan:moi.elan,geste:moi.geste,gt:moi.gt,t:t_,cligne:t_%3.4<.12,e:1.55})}
function dessin(t_,dt){
  avancer(dt);if(!ouverte)return;const g_=g;c=g_;
  const z=Z,l=390/z,h=VH/z,k=1-Math.pow(.02,dt);cam.x+=(moi.x+moi.vx*.3-cam.x)*k;cam.y+=(moi.y+moi.vy*.3-cam.y)*k;
  const vx=borne(cam.x-l/2,0,VW-l),vy=borne(cam.y-h/2,0,VH2-h);
  g.setTransform(K*z,0,0,K*z,-vx*K*z,-vy*K*z);
  tuiles.forEach((im,i)=>{const x=i%3*T,y=(i/3|0)*T;if(x<vx+l&&x+T>vx&&y<vy+h&&y+T>vy)g.drawImage(im,x,y,T+.5,T+.5)});
  const vu=(x,y,m)=>x>vx-m&&x<vx+l+m&&y>vy-m&&y<vy+h+m;
  const[fx,fy]=P.fontaine;
  if(vu(fx,fy,120))for(let i=0;i<3;i++){const u=(t_*.7+i/3)%1;g.strokeStyle=`rgba(235,252,255,${.7*(1-u)})`;g.lineWidth=1.4;g.beginPath();g.ellipse(fx,fy-1,22+u*52,12+u*28,0,0,7);g.stroke()}
  /* les passants et toi, du fond vers l'avant */
  const debout=[];
  for(const b of badauds){
    b.repos=Math.max(0,(b.repos||0)-dt);    if(b.geste){b.gt+=dt;if(b.gt>Bonhomme.DUREES[b.geste])b.geste=null;continue}
    if(!b.repos&&!moi.v&&Math.abs(b.x-moi.x)<75&&Math.abs(b.y-moi.y)<45){b.geste='salut';b.gt=0;b.repos=25;b.vers=Math.atan2(moi.x-b.x,moi.y-b.y);if(!moi.geste)jouer('salut',Math.atan2(b.x-moi.x,b.y-moi.y));continue}
    b.pas+=Bonhomme.avance(b.v*dt,0,1.4);
    let[x0,y0]=b.R[b.k],[x1,y1]=b.R[b.k+1],d=Math.hypot(x1-x0,y1-y0)||1;b.u+=b.sens*b.v*dt/d;
    if(b.u>1){if(b.k<b.R.length-2){b.k++;b.u=0}else{b.u=1;b.sens=-1}}else if(b.u<0){if(b.k>0){b.k--;b.u=1}else{b.u=0;b.sens=1}}
    [x0,y0]=b.R[b.k];[x1,y1]=b.R[b.k+1];b.x=x0+(x1-x0)*b.u+b.dx;b.y=y0+(y1-y0)*b.u+b.dy;b.cap=Math.atan2((x1-x0)*b.sens,(y1-y0)*b.sens);
    if(vu(b.x,b.y,50)&&!(((b.x-fx)/110)**2+((b.y-fy)/72)**2<1)&&b.y>470&&b.y<2240)debout.push(b)}
  debout.push(moi);debout.sort((a,b)=>a.y-b.y);
  for(const b of debout)if(b===moi)joueur_(t_);else{const w=Bonhomme.vue(b.geste?b.vers:b.cap);Bonhomme.dessiner(c,b.x,b.y,{perso:HABITANTS[b.n%HABITANTS.length],vue:w.vue,q:w.q,face:w.face,phase:b.pas,marche:b.geste?0:1,course:0,geste:b.geste,gt:b.gt,cache:!b.geste,t:t_+b.n,e:1.4})}
  /* le pointillé du trajet, les mouettes */
  for(let i=2;i<route.length;i+=3)rond(g,route[i][0],route[i][1],3,3,'rgba(255,246,232,.85)');
  if(route.length){const[x,y]=route[route.length-1],u=(t_*1.6)%1;g.strokeStyle=`rgba(255,226,180,${1-u})`;g.lineWidth=2.4;g.beginPath();g.ellipse(x,y,8+u*16,(8+u*16)*.6,0,0,7);g.stroke()}
  for(let i=0;i<14;i++){const x=(al(i)*VW+t_*(14+al(i+2)*22))%VW,y=al(i+9)*VH2+Math.sin(t_*.6+i)*30,q=Math.sin(t_*5+i)*3;if(!vu(x,y,20))continue;g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=2;g.beginPath();g.moveTo(x-8,y-q);g.quadraticCurveTo(x-3,y-5,x,y);g.quadraticCurveTo(x+3,y-5,x+8,y-q);g.stroke()}
  if(ton.voile){g.globalCompositeOperation='source-atop';g.fillStyle=ton.voile;g.fillRect(vx,vy,l,h);g.globalCompositeOperation='source-over'}
  if(ton.nuit){g.globalCompositeOperation='multiply';g.globalAlpha=Math.min(1,ton.nuit);g.fillStyle='#7a74b8';g.fillRect(vx,vy,l,h);g.globalAlpha=1;g.globalCompositeOperation='lighter';
    for(const[x,y,w,q]of P.lum)if(vu(x,y,30)){g.fillStyle=`rgba(255,170,70,${.34*ton.nuit})`;g.fillRect(x-w/2,y-q/2,w,q);halo(x,y,Math.max(w,q)*1.6,'255,170,80')}
    for(const[x,y]of P.lampes)if(vu(x,y,80)){halo(x,y,30+ton.nuit*14,'255,190,100');halo(x,y+30,48,'255,170,80')}g.globalCompositeOperation='source-over'}
  g.setTransform(K,0,0,K,0,0);if(etat!=='menu')return;
  /* les enseignes, la porte, la mini-carte, le pouce */
  const ecr=(x,y)=>[(x-vx)*z,(y-vy)*z];
  g.textAlign='center';
  if(!plan){for(const p of PORTES){const[x,y]=ecr(...p.et);if(x<-60||x>450||y<150||y>VH-60||Math.hypot(moi.x-p.x,moi.y-p.y)<52)continue;g.font='500 11px Oswald,sans-serif';const nom=p.nom.split(' · ')[1],w=g.measureText(nom).width+20,X=borne(x,w/2+6,384-w/2);bar(g,X-w/2,y-11,w,22,'#fff6e8',11);g.fillStyle='#1c1008';g.fillText(nom,X,y+4)}}
  let d=g.createLinearGradient(0,0,0,150);d.addColorStop(0,'rgba(5,12,24,.7)');d.addColorStop(1,'rgba(5,12,24,0)');g.fillStyle=d;g.fillRect(0,0,390,150);
  const y0=haut()-36;bar(g,14,y0,96,32,'rgba(7,14,26,.82)',16);g.fillStyle='#ffd08a';g.font='500 14px Oswald,sans-serif';g.fillText(euros(jeu.sous),62,y0+21);
  g.fillStyle='rgba(255,255,255,.75)';g.font='500 11px Oswald,sans-serif';g.fillText('SAC '+jeu.sac.length+'/'+SACS[jeu.taille][2],62,y0+50);
  g.fillStyle='#fff';g.font='300 22px Oswald,sans-serif';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=8;g.fillText(moi.y<470?'La cathédrale':moi.y<1050?'La haute ville':moi.y<1700?'La Grand-Place':moi.y<1810?'Le canal':moi.y<2180?'Le marché':'Le Vieux Port',195,y0+24);g.shadowBlur=0;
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
    but=PORTES.find(n=>Math.hypot(x-n.x,y-(n.y-70))<150)||null;route=chercher(moi.x,moi.y,but?but.x:x,but?but.y:y);return}
  const m=mini();if(p.x>m.x-8&&p.x<m.x+m.w+8&&p.y>m.y-8&&p.y<m.y+m.h+20){plan=true;route=[];return}
  if(!pouce)pouce={id:e.pointerId,ox:p.x,oy:p.y,x:p.x,y:p.y,actif:false}}
function glisse(e,p){if(!pouce||e.pointerId!==pouce.id)return;pouce.x=p.x;pouce.y=p.y;const dx=p.x-pouce.ox,dy=p.y-pouce.oy,d=Math.hypot(dx,dy);
  if(d>10&&!pouce.actif){pouce.actif=true;route=[];but=null;dire('')}if(d>52){pouce.ox=p.x-dx/d*52;pouce.oy=p.y-dy/d*52}}
function lache(e,annule){if(!pouce||e.pointerId!==pouce.id)return;const q=pouce;pouce=null;if(annule||q.actif||etat!=='menu')return;
  const n=porte(),b=pastille();if(n&&Math.abs(q.ox-b.x)<b.w/2+8&&Math.abs(q.oy-b.y)<b.h/2+8){route=[];vibre(30);n.fait();return}
  /* un simple toucher : on y va à pied ; une enseigne ou une devanture : on y entre */
  const l=390/Z,h=VH/Z,x=borne(cam.x-l/2,0,VW-l)+q.ox/Z,y=borne(cam.y-h/2,0,VH2-h)+q.oy/Z;
  if(Math.abs(x-moi.x)<28&&y>moi.y-85&&y<moi.y+10){route=[];jouer(['salut','joie','danse'][moi.tour++%3]);vibre(15);return}
  but=PORTES.find(n=>Math.abs(x-n.x)<90&&y<n.y+16&&y>n.y-160&&n.id!=='mer')||(Math.hypot(x-P.bateau[0],y-P.bateau[1])<80?PORTES[4]:null);
  route=chercher(moi.x,moi.y,but?but.x:x,but?but.y:y)}
return{get ouverte(){return ouverte},entrer,sortir,dessin,appui,glisse,lache,moi,PORTES,libreA,chercher}})();
