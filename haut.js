/* La mer vue d'en haut (port.html). Le jour : on dessine la route, le filet suit, la boucle fermée attrape.
   La nuit : le lamparo attire les poissons, on les pique au trident. Indépendant de la ville et des boutiques :
   il a sa toile, ses doigts, et ne prend au jeu que le sac, le carnet et l'argent. */
const Haut=(()=>{
const TAU=Math.PI*2,W=1100,HM=1600;
const c=document.createElement('canvas');c.id='haut';c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:1;touch-action:none';document.body.appendChild(c);
const g=c.getContext('2d');
let K=1,H=800,prec=0,T=0,pret_=false,nuit=false;
const al=Math.random,borne=(v,a,b)=>Math.max(a,Math.min(b,v)),ecart=a=>Math.atan2(Math.sin(a),Math.cos(a)),dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const fondImg=new Image(),refImg=new Image();fondImg.src='assets/mer/fond.jpg';refImg.src='assets/mer/reflets.webp';
function taille(){const d=Math.min(1.75,devicePixelRatio||1);c.width=Math.round(innerWidth*d);c.height=Math.round(innerHeight*d);K=c.width/390;H=c.height/K}
addEventListener('resize',taille);taille();

/* ---------- l'état ---------- */
const bateau={x:550,y:1150,a:0,rame:0};
let cam={x:355,y:700},doigt=null,route=[],sillage=[],bancs=[],isoles=[],rochers=[],meduses=[],bulles=[],secousse=0,msg='',msgFin=0,prise_=null,remonte=null,appris=false;
/* la nuit */
let lumiere=0,nuiteux=[],trait=null,recharge=0;
const dire_=(s,d)=>{msg=s;msgFin=T+(d||2)};
const cap=()=>SACS[jeu.taille][2];

/* les trois pilotages, au choix (gardé sur le téléphone) */
const MODES=['joystick','doigt','trace'],NOMS={joystick:'JOYSTICK',doigt:'SUIT LE DOIGT',trace:'TRACÉ'};
const AIDES={joystick:'Pose le pouce et incline : la barque suit',doigt:'La barque va sous ton doigt',trace:'Dessine la route, la barque la suit'};
let mode='joystick';try{const m=localStorage.getItem('bd_barre');if(MODES.includes(m))mode=m}catch(e){}
const surMode=p=>!nuit&&p.x<180&&p.y>78&&p.y<116;
function changerMode(){mode=MODES[(MODES.indexOf(mode)+1)%3];try{localStorage.setItem('bd_barre',mode)}catch(e){}route=[];dire_(AIDES[mode],2.6);vibre(15)}
function barrer(dt){
  if(!doigt||!doigt.glisse||mode==='trace')return 1;
  if(mode==='doigt'){const w={x:borne(doigt.x+cam.x,40,W-40),y:borne(doigt.y-58+cam.y,60,HM-60)},d=dist(w,bateau);route=d>6?[w]:[];return borne(d/45,.35,1.5)}
  const dx=doigt.x-doigt.x0,dy=doigt.y-doigt.y0,d=Math.hypot(dx,dy);
  if(d>56){doigt.x0=doigt.x-dx/d*56;doigt.y0=doigt.y-dy/d*56}
  if(d<9){route=[];return 0}
  const voulu=Math.atan2(dx,-dy);doigt.cap=doigt.cap===undefined?voulu:doigt.cap+ecart(voulu-doigt.cap)*Math.min(1,dt*9);
  route=[{x:bateau.x+Math.sin(doigt.cap)*24,y:bateau.y-Math.cos(doigt.cap)*24}];return borne(d/44,.3,1.2)}

/* ---------- le décor ---------- */
function rocher(r){const m=Math.ceil(r*3.2),t=document.createElement('canvas');t.width=t.height=m*2;const x=t.getContext('2d');x.scale(2,2);x.translate(m/2,m/2);
  x.fillStyle='rgba(2,30,40,.4)';x.filter='blur(5px)';x.beginPath();x.ellipse(9,13,r*1.15,r*.9,0,0,TAU);x.fill();x.filter='none';
  for(let i=0;i<9;i++){const px=(al()-.5)*r*1.1,py=(al()-.5)*r*.9,q=r*(.34+al()*.34),d=x.createRadialGradient(px-q*.4,py-q*.5,1,px,py,q*1.2);d.addColorStop(0,['#d8c8b4','#c4b4a4','#e0d0bc'][i%3]);d.addColorStop(.6,'#8a7a70');d.addColorStop(1,'#4c4448');x.fillStyle=d;x.beginPath();
    for(let k=0;k<=9;k++){const a=k/9*TAU,q2=q*(.82+al()*.32);x.lineTo(px+Math.cos(a)*q2,py+Math.sin(a)*q2*.82)}x.fill()}
  for(let i=0;i<14;i++){x.fillStyle=al()>.5?'rgba(70,110,60,.6)':'rgba(255,245,220,.35)';x.beginPath();x.arc((al()-.5)*r,(al()-.5)*r*.8,1+al()*3,0,TAU);x.fill()}
  return{t,m}}
function nouveauDecor(){
  rochers=[];for(let i=0;i<60&&rochers.length<9;i++){const o={x:90+al()*(W-180),y:120+al()*(HM-240),r:20+al()*20};if(dist(o,bateau)<200||rochers.some(q=>dist(o,q)<220))continue;Object.assign(o,rocher(o.r));rochers.push(o)}
  meduses=[];for(let i=0;i<5;i++)meduses.push({x:100+al()*900,y:150+al()*1300,a:al()*TAU,ph:al()*9})}

/* ---------- les poissons du jour ---------- */
const BANCS=[[0,22,38,3],[0,18,38,3],[1,9,46,8],[2,8,50,10],[0,20,38,3]];
function banc_(k,loin){const[p,n,l]=BANCS[k%BANCS.length];let x,y,i=0;do{x=130+al()*(W-260);y=170+al()*(HM-340);i++}while(i<30&&(Math.hypot(x-bateau.x,y-bateau.y)<(loin?520:190)||bancs.some(b=>Math.hypot(x-b.x,y-b.y)<230)));
  if(!loin&&k===0){x=bateau.x+10;y=bateau.y-215}
  const b={k,p,x,y,a:al()*TAU,v:16+al()*14,f:[]};
  for(let j=0;j<n;j++){const a=al()*TAU,d=Math.sqrt(al())*(34+n*2.6),f={dx:Math.cos(a)*d,dy:Math.sin(a)*d*.8,l:l*(.8+al()*.45),ph:al()*TAU,a:b.a};f.x=x+f.dx;f.y=y+f.dy;b.f.push(f)}return b}
function solitaire(loin){const n=al(),p=n<.3?4:n<.52?5:n<.68?3:n<.84?6:n<.95?8:7,l=[0,0,0,82,104,128,100,175,62][p];let x,y,i=0;do{x=100+al()*(W-200);y=140+al()*(HM-280);i++}while(i<30&&Math.hypot(x-bateau.x,y-bateau.y)<(loin?500:240));
  return{p,x,y,a:al()*TAU,v:p===8?4:20+al()*14,l,ph:al()*TAU,q:al()}}
function peupler(){bancs=[];for(let k=0;k<5;k++)bancs.push(banc_(k));isoles=[];for(let i=0;i<7;i++)isoles.push(solitaire())}
function nagerBanc(b,dt){
  const d=Math.hypot(b.x-bateau.x,b.y-bateau.y),peur=d<110&&route.length;
  if(peur)b.a+=ecart(Math.atan2(b.y-bateau.y,b.x-bateau.x)-b.a)*dt*2;else b.a+=Math.sin(T*.35+b.k*2)*dt*.5;
  if(b.x<120||b.x>W-120||b.y<160||b.y>HM-160)b.a+=ecart(Math.atan2(HM/2-b.y,W/2-b.x)-b.a)*dt*2;
  const v=b.v*(peur?1.5:1);b.x+=Math.cos(b.a)*v*dt;b.y+=Math.sin(b.a)*v*dt;
  for(const f of b.f){const co=Math.cos(T*.18+b.k),si=Math.sin(T*.18+b.k),tx=b.x+f.dx*co-f.dy*si+Math.sin(T*1.3+f.ph)*7,ty=b.y+f.dx*si+f.dy*co+Math.cos(T*1.1+f.ph*2)*7;
    let vx=(tx-f.x)*1.6+Math.cos(b.a)*v,vy=(ty-f.y)*1.6+Math.sin(b.a)*v;
    const e=Math.hypot(f.x-bateau.x,f.y-bateau.y);if(e<62){vx+=(f.x-bateau.x)/e*(62-e)*5;vy+=(f.y-bateau.y)/e*(62-e)*5}
    f.x+=vx*dt;f.y+=vy*dt;f.a+=ecart(Math.atan2(vy,vx)-f.a)*Math.min(1,dt*5);f.ph+=dt*(5+Math.hypot(vx,vy)*.08)}}
function nagerSeul(o,dt){
  const d=Math.hypot(o.x-bateau.x,o.y-bateau.y),peur=d<110&&o.p!==8;
  if(peur)o.a+=ecart(Math.atan2(o.y-bateau.y,o.x-bateau.x)-o.a)*dt*3;else o.a+=Math.sin(T*.5+o.l)*dt*.6;
  if(o.x<80||o.x>W-80||o.y<100||o.y>HM-100)o.a+=ecart(Math.atan2(HM/2-o.y,W/2-o.x)-o.a)*dt*2;
  const v=o.v*(peur?2.6:1);o.x+=Math.cos(o.a)*v*dt;o.y+=Math.sin(o.a)*v*dt;o.ph+=dt*(o.p===8?.8:3+v*.08)}

/* ---------- la barque ---------- */
const LONG=()=>820+jeu.canne*170,VIT=()=>165*(.92+MOULINETS[jeu.moulinet][2]*.12);
function coupe(a,b,c_,d){const s=(p,q,r)=>(q.x-p.x)*(r.y-p.y)-(q.y-p.y)*(r.x-p.x);return s(a,b,c_)*s(a,b,d)<0&&s(c_,d,a)*s(c_,d,b)<0}
const dedans=(p,poly)=>{let in_=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a.y>p.y)!==(b.y>p.y)&&p.x<(b.x-a.x)*(p.y-a.y)/(b.y-a.y)+a.x)in_=!in_}return in_};
const aire=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a.x*b.y-b.x*a.y},0))/2;
function avancer(dt){
  let reste=VIT()*barrer(dt)*dt,bouge=false;
  while(route.length&&reste>0){const p=route[0],d=dist(p,bateau);if(d<3){route.shift();continue}
    const n=Math.min(d,reste);bateau.x+=(p.x-bateau.x)/d*n;bateau.y+=(p.y-bateau.y)/d*n;reste-=n;bouge=true;
    bateau.a+=ecart(Math.atan2(p.x-bateau.x,-(p.y-bateau.y))-bateau.a)*Math.min(1,n/14)}
  bateau.x=borne(bateau.x,40,W-40);bateau.y=borne(bateau.y,60,HM-60);
  if(bouge){bateau.rame+=dt*7;
    for(const o of rochers)if(dist(o,bateau)<o.r+20){const a=Math.atan2(bateau.y-o.y,bateau.x-o.x);bateau.x=o.x+Math.cos(a)*(o.r+23);bateau.y=o.y+Math.sin(a)*(o.r+23);route=[];doigt=null;sillage=[];secousse=.35;vibre(180);dire_('Le filet s’est accroché !',2);return}
    const d=sillage.at(-1);if(!d||dist(d,bateau)>12){const n={x:bateau.x,y:bateau.y};if(d)boucler(d,n);if(!remonte)sillage.push(n)}
    let l=0;for(let i=sillage.length-1;i>0;i--){l+=dist(sillage[i],sillage[i-1]);if(l>LONG()){sillage.splice(0,i);break}}}}
function boucler(d,n){
  for(let i=sillage.length-12;i>=0;i--){const a=sillage[i],b=sillage[i+1];if(!b)continue;
    if(coupe(d,n,a,b)||(i<sillage.length-16&&dist(a,n)<24)){const poly=[...sillage.slice(i+1),n];/* une boucle vide ne compte pas : le filet reste à l'eau */
      if(jeu.sac.length<cap()&&aire(poly)>3500&&(bancs.some(b_=>b_.f.some(f=>dedans(f,poly)))||isoles.some(o=>dedans(o,poly)))){remonter(poly);return}}}}
function remonter(poly){
  const pris=[];for(const b of bancs)b.f=b.f.filter(f=>dedans(f,poly)?(pris.push({p:b.p,f,banc:b}),false):true);
  isoles=isoles.filter(o=>dedans(o,poly)?(pris.push({p:o.p,f:o,seul:true}),false):true);
  const pique=meduses.some(m=>dedans(m,poly)||poly.some(p=>dist(p,m)<14));
  sillage=[];route=[];doigt=null;
  if(pique)pris.splice(0,Math.floor(pris.length/2));
  for(const q of pris){q.x0=q.f.x;q.y0=q.f.y}
  remonte={poly,pris,t:0};vibre([50,30,50,30,120]);if(pique)dire_('Une méduse ! La moitié s’est sauvée',2.6)}
/* la prise entre dans le sac : une caisse par espèce */
function ranger(liste){
  const par={};for(const q of liste){const[,,mn,mx]=POISSONS[q.p],t=q.seul||q.q!==undefined?(q.f.q??al()):al()*.6,cm=Math.round(mn+t*(mx-mn));(par[q.p]||(par[q.p]=[])).push(cm)}
  const lignes=[];let total=0;
  for(const k in par){const p=+k,l=par[k],n=l.length,[nom,,mn,mx]=POISSONS[p],max=Math.max(...l),moy=l.reduce((s,v)=>s+v,0)/n;
    const prix=Math.max(1,Math.round(PRIX[p]*Math.pow(n,.7)*(.6+.8*(moy-mn)/(mx-mn))));
    if(jeu.sac.length>=cap())break;
    const a=carnet[p];carnet[p]=[(a?a[0]:0)+n,Math.max(max,a?a[1]:0)];jeu.sac.push([p,max,prix,n]);
    const m=MISSIONS[jeu.mission];if(m&&m[0]===p)jeu.fait+=n;
    lignes.push({p,n,nom,prix,neuf:!a});total+=prix}
  if(lignes.length){sauver();compteur();prise_={lignes:lignes.sort((a,b)=>b.prix-a.prix),total,t:0}}}

/* ---------- la nuit ---------- */
const POIDS=[[0,44],[2,20],[4,14],[5,10],[6,6],[7,5],[9,1]];
function nocturne(){let n=al()*(lumiere>.6?100:64),p=0;for(const[k,w]of POIDS){if((n-=w)<0){p=k;break}}
  const a=al()*TAU,d=290+al()*120,l=[46,0,60,0,92,112,96,165,0,140][p];
  return{p,x:bateau.x+Math.cos(a)*d,y:bateau.y+Math.sin(a)*d*1.2,a:a+Math.PI,l,ph:al()*TAU,r:p===0?55+al()*70:90+al()*90,sens:al()<.5?1:-1,v:p===0?44:p===9?70:p===7?34:38,q:al(),fuit:0,vie:14+al()*18}}
function nuitMaj(dt){
  lumiere=Math.min(1,lumiere+dt/(16*APPATS[jeu.appat][2]+8));recharge-=dt;
  while(nuiteux.length<9+Math.round(lumiere*9))nuiteux.push(nocturne());
  const lx=bateau.x,ly=bateau.y-78;
  for(const o of nuiteux){o.vie-=dt;let but;
    if(o.fuit>0){o.fuit-=dt;but=o.a}
    else{const dx=o.x-lx,dy=o.y-ly,d=Math.hypot(dx,dy),aa=Math.atan2(dy,dx),R=o.vie<0?600:o.r*(1.5-lumiere*.5);
      but=aa+o.sens*(Math.PI/2+borne((d-R)/90,-1,1)*1.2)}
    o.a+=ecart(but-o.a)*Math.min(1,dt*2.5);const v=o.v*(o.fuit>0?3.4:1)*(1+Math.sin(T*1.7+o.ph)*.2);o.x+=Math.cos(o.a)*v*dt;o.y+=Math.sin(o.a)*v*dt;o.ph+=dt*(4+v*.09)}
  nuiteux=nuiteux.filter(o=>!(o.vie<0&&Math.hypot(o.x-lx,o.y-ly)>420));
  if(trait){const t=trait;t.t+=dt;
    if(!t.fait&&t.t>=t.dur){t.fait=true;let pris=null,d0=1e9;for(const o of nuiteux){
        /* le corps du poisson est un segment : on mesure la distance à son dos */
        const ux=Math.cos(o.a),uy=Math.sin(o.a),k=borne((t.x-o.x)*ux+(t.y-o.y)*uy,-o.l*.4,o.l*.4),d=Math.hypot(t.x-o.x-ux*k,t.y-o.y-uy*k);if(d<o.l*.2+8&&d<d0){d0=d;pris=o}}
      bulles.push({x:t.x,y:t.y,t:0});
      for(const o of nuiteux){const d=Math.hypot(o.x-t.x,o.y-t.y);if(o!==pris&&d<80){o.fuit=.7;o.a=Math.atan2(o.y-t.y,o.x-t.x)}}
      if(pris){nuiteux.splice(nuiteux.indexOf(pris),1);t.pris=pris;vibre([40,30,70])}else{lumiere=Math.max(0,lumiere-.08);vibre(20);dire_('Raté ! Vise un peu devant lui',1.4)}}
    if(t.t>t.dur+.35){trait=null;if(t.pris)ranger([{p:t.pris.p,f:t.pris,q:t.pris.q}])}}}
function piquer(x,y){
  if(trait||recharge>0)return;if(jeu.sac.length>=cap()){dire_('Cale pleine : rentre au port',2.4);return}
  const d=Math.hypot(x-bateau.x,y-bateau.y);if(d>340){dire_('Trop loin : attends qu’il approche',1.6);return}
  trait={x,y,t:0,dur:.08+d/900,x0:bateau.x,y0:bateau.y-20};recharge=.55;vibre(15);appris=true}

/* ---------- le doigt ---------- */
const ecran_=e=>({x:e.clientX*390/innerWidth,y:e.clientY*390/innerWidth}),monde=p=>({x:p.x+cam.x,y:p.y+cam.y});
const BOUTON=()=>({x:75,y:H-70,w:240,h:48});
const surBouton=p=>{const b=BOUTON();return p.x>b.x&&p.x<b.x+b.w&&p.y>b.y&&p.y<b.y+b.h};
const surPerso=p=>p.x>285&&p.y>68&&p.y<108;
c.addEventListener('pointerdown',e=>{e.preventDefault();if(doigt||!pret_)return;const p=ecran_(e);doigt={id:e.pointerId,x:p.x,y:p.y,x0:p.x,y0:p.y,glisse:false,bouton:surBouton(p)?'port':surPerso(p)?'perso':surMode(p)?'mode':null};
  try{c.setPointerCapture(e.pointerId)}catch(err){}
  if(prise_&&prise_.t>.5)prise_=null});
c.addEventListener('pointermove',e=>{if(!doigt||e.pointerId!==doigt.id)return;const p=ecran_(e);doigt.x=p.x;doigt.y=p.y;
  if(!doigt.glisse&&Math.hypot(p.x-doigt.x0,p.y-doigt.y0)>14){doigt.glisse=true;doigt.bouton=null;if(!nuit&&!remonte){route=[];appris=true;if(jeu.sac.length>=cap())dire_('Cale pleine : rentre au port',2.4)}}
  if(doigt.glisse&&!nuit&&!remonte&&mode==='trace'){const w=monde(p),d=route.at(-1)||bateau;if(dist(w,d)>14&&route.length<400)route.push({x:borne(w.x,40,W-40),y:borne(w.y,60,HM-60)})}});
function fin(e,annule){if(!doigt||e.pointerId!==doigt.id)return;const d=doigt;doigt=null;if(d.glisse&&!nuit&&mode!=='trace')route=[];if(annule)return;const p=ecran_(e);
  if(!d.glisse){if(d.bouton==='port'&&surBouton(p)){vibre(25);ILES[0].fait();return}
    if(d.bouton==='perso'){location.href='creation.html#changer';return}
    if(d.bouton==='mode'&&surMode(p)){changerMode();return}
    if(nuit){const w=monde(p);piquer(w.x,w.y)}else if(!remonte){route=[monde(p)];appris=true}}}
c.addEventListener('pointerup',e=>fin(e,false));c.addEventListener('pointercancel',e=>fin(e,true));
c.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});

/* ---------- la boucle ---------- */
function maj(dt){
  if(secousse>0)secousse-=dt;for(const b of bulles)b.t+=dt;bulles=bulles.filter(b=>b.t<.9);
  if(prise_){prise_.t+=dt;if(prise_.t>3.4)prise_=null}
  for(const m of meduses){m.a+=Math.sin(T*.3+m.ph)*dt*.4;m.x=borne(m.x+Math.cos(m.a)*9*dt,60,W-60);m.y=borne(m.y+Math.sin(m.a)*9*dt,80,HM-80)}
  if(nuit){
    /* on rame en glissant le doigt ; les poissons suivent la lampe */
    if(doigt&&doigt.glisse){const dx=doigt.x-doigt.x0,dy=doigt.y-doigt.y0,d=Math.hypot(dx,dy),v=Math.min(1,d/90)*80;bateau.x=borne(bateau.x+dx/d*v*dt,80,W-80);bateau.y=borne(bateau.y+dy/d*v*dt,160,HM-160);bateau.a+=ecart(Math.atan2(dx,-dy)-bateau.a)*Math.min(1,dt*2);bateau.rame+=dt*5}
    nuitMaj(dt)}
  else{
    if(remonte){remonte.t+=dt;const u=Math.min(1,remonte.t/1.1),e=u*u*(3-2*u);for(const q of remonte.pris){q.f.x=q.x0+(bateau.x-q.x0)*e;q.f.y=q.y0+(bateau.y-q.y0)*e;q.f.a=Math.atan2(bateau.y-q.y0,bateau.x-q.x0);q.f.ph+=dt*22}
      if(u>=1){if(remonte.pris.length){ranger(remonte.pris);for(const q of remonte.pris)if(q.seul)isoles.push(solitaire(true))}remonte=null;bancs=bancs.map(b=>b.f.length<6?banc_(b.k,true):b)}}
    else avancer(dt);
    for(const b of bancs)nagerBanc(b,dt);for(const o of isoles)nagerSeul(o,dt)}
  /* le regard : il ne bouge presque pas tant qu'on dessine */
  const tx=borne(bateau.x-195,0,W-390),ty=borne(bateau.y-H*(nuit?.55:.56),0,Math.max(0,HM-H));let k=2.4;
  if(doigt&&doigt.glisse&&!nuit&&mode==='joystick')k=3.2;
  else if(doigt&&doigt.glisse&&!nuit){const ex=bateau.x-cam.x,ey=bateau.y-cam.y;k=(ex<42||ex>348||ey<115||ey>H-130)?1.4:0}
  const s=Math.min(1,dt*k);cam.x+=(tx-cam.x)*s;cam.y+=(ty-cam.y)*s}

/* ---------- le dessin ---------- */
const E=(x,y,a,b,col,r)=>{g.fillStyle=col;g.beginPath();g.ellipse(x,y,a,b,r||0,0,TAU);g.fill()};
const boite=(x,y,w,h,r,col)=>{g.fillStyle=col;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const txt=(s,x,y,n,w,col,al_,esp)=>{g.font=w+' '+n+'px Oswald,sans-serif';g.fillStyle=col;g.textAlign=al_||'center';if('letterSpacing'in g)g.letterSpacing=(esp??1)+'px';g.fillText(s,x,y);if('letterSpacing'in g)g.letterSpacing='0px'};
const lum=(x,y,r,col)=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,col);d.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r);g.globalCompositeOperation='source-over'};
function nappe(img,t,dx,dy){const ox=-(((cam.x+dx)%t)+t)%t,oy=-(((cam.y+dy)%t)+t)%t;for(let x=ox;x<390;x+=t)for(let y=oy;y<H;y+=t)g.drawImage(img,x,y,t+.6,t+.6)}
function mer(){
  g.fillStyle='#1a8f9c';g.fillRect(0,0,390,H);if(fondImg.complete&&fondImg.naturalWidth)nappe(fondImg,512,0,0);
  /* les fosses et les bancs de sable, pour casser la répétition */
  for(let i=0;i<14;i++){const x=(i*397)%W-cam.x,y=(i*613+170)%HM-cam.y,r=130+(i*53)%140;if(x<-r||x>390+r||y<-r||y>H+r)continue;g.drawImage(taches[i%3?0:1],x-r,y-r,2*r,2*r)}}
const taches=['rgba(3,48,88,.5)','rgba(255,232,170,.2)'].map(col=>{const t=document.createElement('canvas');t.width=t.height=128;const x=t.getContext('2d'),d=x.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,col);d.addColorStop(1,'rgba(3,48,88,0)');x.fillStyle=d;x.fillRect(0,0,128,128);return t});
function reflets(a){if(!refImg.complete||!refImg.naturalWidth)return;g.globalAlpha=a;nappe(refImg,330,-T*7,-T*4);g.globalAlpha=a*.6;nappe(refImg,250,T*6,T*3+90);g.globalAlpha=1}
const vu=(x,y,m)=>x-cam.x>-m&&x-cam.x<390+m&&y-cam.y>-m&&y-cam.y<H+m;
const poisson_=(p,x,y,a,l,ph,om)=>PoissonsHaut.dessiner(g,p,x-cam.x,y-cam.y,a,l,ph,om);
function barque(){
  const x=bateau.x-cam.x,y=bateau.y-cam.y,couleur=(k,d)=>{const v=av&&av[k],c_=typeof v==='string'?v:((Perso.PALETTES[k]||[])[v]||d);return /^#[0-9a-f]{6}$/i.test(c_)?c_:d};
  const veste=couleur('veste','#c02638'),peau=couleur('peau','#d09a70'),chev=couleur('cheveux','#3a2418');
  const P=(d,col)=>{g.fillStyle=col;g.fill(new Path2D(d))},L=(d,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.stroke(new Path2D(d))},lg=(...s)=>{const d=g.createLinearGradient(-32,0,32,0);s.forEach((v,i)=>d.addColorStop(i/(s.length-1),v));return d};
  g.save();g.translate(x,y);g.rotate(bateau.a);g.scale(.78,.78);
  E(9,16,32,70,'rgba(0,20,34,.3)');
  const k=Math.sin(bateau.rame)*.34;
  for(const s of[-1,1]){g.save();g.translate(s*22,4);g.rotate(s*k);L(`M 0 0 L ${s*58} 20`,'#7a4c2a',4.5);P(`M ${s*52} 12 q ${s*26} 6 ${s*22} 22 q ${-s*20} 2 ${-s*28} -12 Z`,'#c89058');g.restore()}
  P('M 0 -66 C 32 -34 36 20 22 58 Q 0 70 -22 58 C -36 20 -32 -34 0 -66 Z',lg('#e8dcc4','#fff8ea','#d8c8ac'));
  L('M 0 -62 C 29 -32 32 20 20 55 Q 0 65 -20 55 C -32 20 -29 -32 0 -62 Z','#2c6c9c',4);L('M 0 -57 C 25 -30 28 18 17 50 Q 0 59 -17 50 C -28 18 -25 -30 0 -57 Z','#b83a34',2);
  const pont=new Path2D('M 0 -52 C 21 -28 24 16 15 46 Q 0 53 -15 46 C -24 16 -21 -28 0 -52 Z');g.fillStyle=lg('#7a4428','#c08048','#8a5030');g.fill(pont);g.save();g.clip(pont);for(let i=-20;i<=20;i+=5)L(`M ${i} -56 L ${i} 56`,'rgba(40,12,0,.4)',.8);g.restore();
  for(const yy of[-22,30]){boite(-22,yy,44,7,2,'#5a3018');boite(-22,yy,44,2,1,'#c89058')}
  E(-9,40,8,8,'#8a98a8');E(-9,40,5.5,5.5,'#2a5a78');for(let i=0;i<3;i++){g.strokeStyle='#e0c890';g.lineWidth=2;g.beginPath();g.arc(9,39,8-i*2.6,0,TAU);g.stroke()}
  /* la caisse se remplit avec le sac */
  for(let i=0;i<Math.min(14,jeu.sac.length*2);i++)E(-10+(i%4)*6.5,-38+Math.floor(i/4)*4.5,4,1.6,['#cfe0ee','#8fb0c8','#e8836a'][i%3],.4);
  E(3,9,17,11,'rgba(0,0,0,.35)');E(0,4,17,10,veste);E(-5,2,8,6,'rgba(255,255,255,.16)');
  for(const s of[-1,1]){g.strokeStyle=veste;g.lineWidth=7;g.lineCap='round';g.beginPath();g.moveTo(s*13,3);g.quadraticCurveTo(s*19,-6,s*11,-10+Math.sin(bateau.rame)*5);g.stroke();E(s*11,-11+Math.sin(bateau.rame)*5,3.6,3.6,peau)}
  E(0,2,8.5,8.5,chev);E(-2,0,4,4,'rgba(255,220,180,.2)');
  if(nuit){g.strokeStyle='#2a1a10';g.lineWidth=3.5;g.beginPath();g.moveTo(0,-52);g.lineTo(0,-96);g.stroke();E(0,-100,9,9,'#fff4c8')}
  g.restore()}
function filet(pts,a){
  if(pts.length<2)return;const q=pts.map(p=>[p.x-cam.x,p.y-cam.y]);
  const trace=()=>{g.beginPath();g.moveTo(...q[0]);for(let i=1;i<q.length;i++)g.lineTo(...q[i])};
  g.save();g.globalAlpha=a;g.lineJoin=g.lineCap='round';g.strokeStyle='rgba(235,250,255,.2)';g.lineWidth=17;trace();g.stroke();g.setLineDash([2,5]);g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=15;g.lineCap='butt';trace();g.stroke();g.setLineDash([]);g.strokeStyle='#f4e4c0';g.lineWidth=2;trace();g.stroke();
  g.setLineDash([.1,23]);g.lineCap='round';g.strokeStyle='#e8642c';g.lineWidth=10;trace();g.stroke();g.strokeStyle='#ffd090';g.lineWidth=3.6;trace();g.stroke();g.restore()}
function meduse(m){const x=m.x-cam.x,y=m.y-cam.y,p=1+Math.sin(T*2.4+m.ph)*.12;lum(x,y,30,'rgba(255,140,220,.3)');
  g.strokeStyle='rgba(255,190,232,.7)';g.lineWidth=1.3;for(let i=0;i<7;i++){const a=m.a+Math.PI+(i-3)*.22;g.beginPath();g.moveTo(x+Math.cos(a)*9,y+Math.sin(a)*9);g.quadraticCurveTo(x+Math.cos(a)*20+Math.sin(T*3+i)*6,y+Math.sin(a)*20,x+Math.cos(a)*(30+i%2*6),y+Math.sin(a)*(30+i%2*6)+Math.sin(T*2+i)*5);g.stroke()}
  E(x,y,13*p,13*p,'rgba(255,170,224,.62)');E(x,y,8*p,8*p,'rgba(255,215,242,.6)');for(let i=0;i<4;i++)E(x+Math.cos(i*1.57+m.a)*4.5,y+Math.sin(i*1.57+m.a)*4.5,2.4,2.4,'rgba(200,60,150,.7)');E(x-4,y-5,3.5,2.2,'rgba(255,255,255,.7)',-.5)}
function dessinJour(){
  mer();
  for(const o of isoles)if(vu(o.x,o.y,120))poisson_(o.p,o.x,o.y,o.a,o.l,o.ph,true);for(const b of bancs)for(const f of b.f)if(vu(f.x,f.y,60))poisson_(b.p,f.x,f.y,f.a,f.l,f.ph,true);
  if(remonte)for(const q of remonte.pris)poisson_(q.p,q.f.x,q.f.y,q.f.a,q.f.l,q.f.ph,true);
  const taillef=1-(remonte?Math.min(1,remonte.t/1.1)*.3:0);
  for(const o of isoles)if(vu(o.x,o.y,120))poisson_(o.p,o.x,o.y,o.a,o.l,o.ph);for(const b of bancs)for(const f of b.f)if(vu(f.x,f.y,60))poisson_(b.p,f.x,f.y,f.a,f.l,f.ph);
  if(remonte)for(const q of remonte.pris)poisson_(q.p,q.f.x,q.f.y,q.f.a,q.f.l*taillef,q.f.ph);
  reflets(.2);
  for(const o of rochers)if(vu(o.x,o.y,100)){const x=o.x-cam.x,y=o.y-cam.y;g.strokeStyle=`rgba(240,253,255,${.5+.2*Math.sin(T*2+o.x)})`;g.lineWidth=2.5;g.beginPath();g.ellipse(x,y+4,o.r*1.25+Math.sin(T*2+o.x)*3,o.r+Math.sin(T*2+o.x)*2,0,0,TAU);g.stroke();g.drawImage(o.t,x-o.m/2,y-o.m/2,o.m,o.m)}
  for(const m of meduses)if(vu(m.x,m.y,50))meduse(m);
  if(remonte){const u=Math.min(1,remonte.t/1.1),e=u*u;filet(remonte.poly.concat([remonte.poly[0]]).map(p=>({x:p.x+(bateau.x-p.x)*e,y:p.y+(bateau.y-p.y)*e})),1-u*.6)}
  else filet(sillage.concat([{x:bateau.x,y:bateau.y}]),1);
  if(route.length&&mode==='trace'){g.setLineDash([3,9]);g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(bateau.x-cam.x,bateau.y-cam.y);for(const p of route)g.lineTo(p.x-cam.x,p.y-cam.y);g.stroke();g.setLineDash([])}
  barque()}
function dessinNuit(){
  mer();g.fillStyle='rgba(2,7,30,.82)';g.fillRect(0,0,390,H);
  const lx=bateau.x-cam.x+Math.sin(bateau.a)*78,ly=bateau.y-cam.y-Math.cos(bateau.a)*78,f=1+Math.sin(T*9)*.02+Math.sin(T*23)*.012,R=(150+lumiere*120)*f;
  lum(lx,ly,R*1.2,'rgba(40,150,150,.55)');lum(lx,ly,R*.62,'rgba(200,150,60,.5)');
  /* dans le noir les poissons sont à peine visibles ; la lampe les révèle */
  for(const o of nuiteux){const d=Math.hypot(o.x-cam.x-lx,o.y-cam.y-ly),v=borne(1.35-d/(R*1.15),.3,1);g.globalAlpha=v;if(v>.6)poisson_(o.p,o.x,o.y,o.a,o.l,o.ph,true);poisson_(o.p,o.x,o.y,o.a,o.l,o.ph);g.globalAlpha=1;
    if(o.p===9)lum(o.x-cam.x,o.y-cam.y,64,'rgba(255,200,70,.5)')}
  reflets(.07);
  for(let i=0;i<70;i++){const x=(((i*137.5-cam.x+Math.sin(T*.4+i)*14)%390)+390)%390,y=(((i*263.1-cam.y+Math.cos(T*.3+i*2)*14)%H)+H)%H;E(x,y,1.3,1.3,`rgba(120,255,220,${Math.max(0,Math.sin(T*1.6+i*2.1))*.75})`)}
  for(const m of meduses)if(vu(m.x,m.y,50))meduse(m);
  barque();lum(lx,ly,70,'rgba(255,225,150,.85)');
  if(trait){const t=trait,bx=bateau.x-cam.x,by=bateau.y-cam.y-16,tx=t.x-cam.x,ty=t.y-cam.y,u=t.t<t.dur?t.t/t.dur:1-(t.t-t.dur)/.35,x=bx+(tx-bx)*u,y=by+(ty-by)*u,a=Math.atan2(ty-by,tx-bx);
    g.strokeStyle='rgba(230,240,255,.5)';g.lineWidth=1;g.beginPath();g.moveTo(bx,by);g.lineTo(x,y);g.stroke();
    if(t.pris&&t.t>t.dur)PoissonsHaut.dessiner(g,t.pris.p,x,y,a+2.2,t.pris.l,t.t*30);
    g.save();g.translate(x,y);g.rotate(a);g.lineCap='round';g.strokeStyle='#a87048';g.lineWidth=4;g.beginPath();g.moveTo(-58,0);g.lineTo(-6,0);g.stroke();g.strokeStyle='#eef6ff';g.lineWidth=2.4;for(const s of[-7,0,7]){g.beginPath();g.moveTo(-8,0);g.quadraticCurveTo(-4,s,10,s);g.stroke()}g.restore()}}
function ecume(){for(const b of bulles){const x=b.x-cam.x,y=b.y-cam.y;g.strokeStyle=`rgba(235,252,255,${.9*(1-b.t/.9)})`;g.lineWidth=2;g.beginPath();g.arc(x,y,6+b.t*46,0,TAU);g.stroke();if(b.t<.4)for(let i=0;i<9;i++)E(x+Math.cos(i*.7)*(8+b.t*70),y+Math.sin(i*.7)*(8+b.t*70),2.4*(1-b.t/.4),2.4*(1-b.t/.4),'#eafcff')}}
function interface_(){
  let d=g.createLinearGradient(0,0,0,150);d.addColorStop(0,'rgba(3,10,24,.72)');d.addColorStop(1,'rgba(3,10,24,0)');g.fillStyle=d;g.fillRect(0,0,390,150);
  txt(nuit?'NUIT NOIRE':'LA CALANQUE',22,36,11,500,'#ffe2b4','left',4);txt(nuit?'LE LAMPARO':'LE FILET',21,70,29,700,'#fff','left',2);
  const s=euros(jeu.sous);g.font='500 14px Oswald,sans-serif';const w=g.measureText(s).width+40;boite(372-w,22,w,30,15,'rgba(5,12,28,.66)');E(388-w,37,5,5,'#f0b450');txt(s,360,42,14,500,'#fff','right');
  boite(294,70,78,28,14,'rgba(5,12,28,.5)');txt('MON PERSO',333,89,10,500,'#fff','center',1.5);
  if(nuit){txt('LUMIÈRE',22,96,9,500,'#ffe2b4','left',3);boite(22,103,120,6,3,'rgba(255,255,255,.18)');boite(22,103,Math.max(6,120*lumiere),6,3,lumiere>.6?'#ffd060':'#e0a860')}
  /* la cale et le retour au port */
  const n=jeu.sac.length,m=cap(),plein_=n>=m,b=BOUTON();boite(b.x,b.y,b.w,b.h,24,plein_?'#ffc884':'rgba(5,12,28,.84)');
  txt('⚓ RENTRER AU PORT',b.x+b.w/2-24,b.y+31,15,700,plein_?'#241004':'#fff','center',2);txt(n+'/'+m,b.x+b.w-30,b.y+31,14,500,plein_?'#241004':'#ffd9a0','center');
  /* la mission en cours */
  const mi=MISSIONS[jeu.mission];if(mi)txt('MISSION : '+Math.min(jeu.fait,mi[1])+'/'+mi[1]+' '+POISSONS[mi[0]][0].toUpperCase(),195,b.y-12,11,500,'rgba(255,255,255,.85)','center',2);
  let aide=T<msgFin?msg:'';
  if(!aide&&!appris)aide=nuit?'Touche un poisson pour le piquer':'Fais une boucle autour du banc';
  if(!nuit){boite(18,84,152,28,14,'rgba(5,12,28,.62)');txt('⇄ '+NOMS[mode],94,103,11,500,'#ffe2b4','center',1.5)}
  if(aide){g.font='500 15px Oswald,sans-serif';const lw=Math.min(360,g.measureText(aide.toUpperCase()).width*1.12+34);boite(195-lw/2,122,lw,36,18,'rgba(5,12,28,.82)');txt(aide.toUpperCase(),195,145,14,500,'#fff','center',1)}
  /* le banc le plus proche quand on n'en voit aucun */
  if(!nuit&&!remonte&&!bancs.some(b_=>vu(b_.x,b_.y,-30))){const q=bancs.reduce((a,z)=>dist(z,bateau)<dist(a,bateau)?z:a),dx=q.x-cam.x-195,dy=q.y-cam.y-H/2,k=Math.min(150/Math.abs(dx||1),(H/2-200)/Math.abs(dy||1)),x=195+dx*k,y=H/2+dy*k,a=Math.atan2(dy,dx);
    E(x,y,21,21,'rgba(5,12,28,.82)');g.save();g.translate(x,y);g.rotate(a);g.fillStyle='#8affd8';g.beginPath();g.moveTo(12,0);g.lineTo(-6,-8);g.lineTo(-2,0);g.lineTo(-6,8);g.fill();g.restore();txt('BANC',x,y+36,10,700,'#fff','center',2)}
  if(prise_){const p=prise_,u=Math.min(1,p.t/.3),a=Math.min(1,(3.4-p.t)/.3),h=62+p.lignes.length*44,y=176+(1-u)*-20;g.globalAlpha=Math.min(u,a);
    boite(46,y,298,h,22,'rgba(5,14,30,.93)');txt('REMONTÉ !',195,y+30,13,700,'#ffd9a0','center',4);
    p.lignes.forEach((l,i)=>{const yy=y+62+i*44;PoissonsHaut.dessiner(g,l.p,92,yy-6,0,66,T*8);txt(l.n+' × '+l.nom.toUpperCase(),136,yy,15,500,'#fff','left',1);if(l.neuf)txt('NOUVEAU',136,yy+14,9,700,'#8affd8','left',2);txt('+'+euros(l.prix),326,yy,15,700,'#ffd9a0','right')});g.globalAlpha=1}
  if(doigt&&doigt.glisse&&!nuit&&mode==='joystick'){E(doigt.x0,doigt.y0,56,56,'rgba(5,12,28,.28)');g.strokeStyle='rgba(255,226,180,.55)';g.lineWidth=1.5;g.beginPath();g.arc(doigt.x0,doigt.y0,56,0,TAU);g.stroke()}
  if(doigt&&doigt.glisse){E(doigt.x,doigt.y,24,24,'rgba(255,255,255,.18)');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(doigt.x,doigt.y,24,0,TAU);g.stroke()}}
function boucle(ms){
  requestAnimationFrame(boucle);const dt=Math.min(.05,(ms-prec)/1000||0);prec=ms;
  if(!joueur){return}
  if(!pret_){pret_=true;nuit=Scene.moment_()==='nuit';nouveauDecor();if(!nuit)peupler();else{bateau.x=550;bateau.y=800}cam.x=bateau.x-195;cam.y=bateau.y-H*.56}
  if(!$('fiche').hidden){c.style.visibility='hidden';return}c.style.visibility='';
  T+=dt;
  /* le jour tombe (ou se lève) pendant qu'on joue */
  if((Scene.moment_()==='nuit')!==nuit){nuit=!nuit;route=[];sillage=[];remonte=trait=null;nuiteux=[];lumiere=0;if(!nuit&&!bancs.length)peupler();dire_(nuit?'La nuit tombe : allume le lamparo':'Le jour se lève : sors le filet',3)}
  maj(dt);
  g.setTransform(K,0,0,K,0,0);
  const sx=secousse>0?Math.sin(T*70)*secousse*14:0;g.save();g.translate(sx,0);if(nuit)dessinNuit();else dessinJour();ecume();g.restore();interface_()}
requestAnimationFrame(boucle);
return{get etat_(){return{nuit,bateau,cam,bancs,isoles,nuiteux,sillage,route,prise_,remonte,rochers,meduses,lumiere}}}})();
window.Haut=Haut;
