/* La Grande Sortie (bêta) : naviguer, chercher les bancs, pêcher, rentrer avant le mistral.
   Indépendant du reste : lit le bateau et le marin du joueur, n'écrit rien dans sa partie (ni argent, ni carnet). */
'use strict';
const TAU=Math.PI*2,cv=document.getElementById('c'),g=cv.getContext('2d');
const al=Math.random,U=(a,b)=>a+al()*(b-a),borne=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,ecart=a=>Math.atan2(Math.sin(a),Math.cos(a));
let K=1,H=800,lent=false;
function taille(){const d=Math.min(lent?1.5:2,devicePixelRatio||1);cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);K=Math.min(cv.width/390,cv.height/600);H=cv.height/K}
addEventListener('resize',taille);taille();
const LX=()=>(cv.width/K-390)/2; /* marge si écran large */
const F=Poissons.E;
const fondImg=new Image(),refImg=new Image();fondImg.src='assets/mer/profondeur.jpg';refImg.src='assets/mer/caustiques.webp';

/* ---------- son ---------- */
let AC=null,houle=null,muet=false;
function son(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)();const n=AC.sampleRate*3,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);let v=0;for(let i=0;i<n;i++){v=(v+(al()*2-1)*.04)*.985;d[i]=v}
 const s=AC.createBufferSource();s.buffer=b;s.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=600;houle=AC.createGain();houle.gain.value=.25;s.connect(f).connect(houle).connect(AC.destination);s.start()}catch(e){AC=null}}
function note(f,d,type,v,f2,quand){if(!AC||muet)return;const t=AC.currentTime+(quand||0),o=AC.createOscillator(),a=AC.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v||.12,t+.015);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(AC.destination);o.start(t);o.stop(t+d+.02)}
function plouf(v){if(!AC||muet)return;const n=AC.sampleRate*.35,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(al()*2-1)*Math.pow(1-i/n,2.5);const s=AC.createBufferSource();s.buffer=b;const f=AC.createBiquadFilter();f.type='bandpass';f.frequency.value=900;const a=AC.createGain();a.gain.value=v||.3;s.connect(f).connect(a).connect(AC.destination);s.start()}
const mouette=()=>{note(1500,.18,'triangle',.05,1000);note(1400,.22,'triangle',.04,850,.22)};
const gagne=r=>[523,659,784,1047,1319].slice(0,3+Math.min(2,r)).forEach((f,i)=>note(f,.5,'triangle',.11,0,i*.1));
const vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};

/* ---------- le monde ---------- */
const MW=3800,MH=5400,PORT={x:1900,y:5220};
let G=null,record=0;try{record=+localStorage.getItem('bd_sortie_record')||0}catch(e){}
function toile(w,h,f){const t=document.createElement('canvas');t.width=w;t.height=h;f(t.getContext('2d'));return t}
function blob(x,cx,cy,r,n,q){x.beginPath();const pts=[];for(let i=0;i<n;i++){const a=i/n*TAU,d=r*(1-q/2+al()*q);pts.push([cx+Math.cos(a)*d,cy+Math.sin(a)*d*.82])}
 for(let i=0;i<=n;i++){const p=pts[i%n],s=pts[(i+1)%n];const m=[(p[0]+s[0])/2,(p[1]+s[1])/2];i?x.quadraticCurveTo(p[0],p[1],m[0],m[1]):x.moveTo(m[0],m[1])}x.closePath()}
function ile(r,pins,graine){const m=Math.ceil(r*1.75),profil=Mer.profil(graine);return{m,profil,t:toile(m*2,m*2,x=>{
 /* la roche suit le même tracé que les hauts-fonds et l'écume calculés par la mer */
 const trace=(e,dx,dy,dent)=>{x.beginPath();for(let i=0;i<=192;i++){const a=i/192*TAU,d=r*e*Mer.lire(profil,a)*(1+(Math.sin(i*12.9898+graine)*43758.5453%1)*dent),px=m+dx+Math.cos(a)*d,py=m+dy+Math.sin(a)*d*.84;i?x.lineTo(px,py):x.moveTo(px,py)}x.closePath()};
 x.fillStyle='rgba(3,32,48,.38)';trace(1,9,13,0);x.fill();
 x.lineJoin='round';x.fillStyle='#6f5f52';trace(1.02,0,5,.035);x.fill();x.fillStyle='#a8937b';trace(.985,0,1,.045);x.fill();
 let d=x.createLinearGradient(m-r,m-r,m+r,m+r);d.addColorStop(0,'#fbf2de');d.addColorStop(.6,'#d9c7a6');d.addColorStop(1,'#a8947c');x.fillStyle=d;trace(.9,-2,-3,.06);x.fill();x.save();x.clip();
 for(let i=0;i<r*.7;i++){const a=al()*TAU,q=Math.sqrt(al())*r,px=m+Math.cos(a)*q,py=m+Math.sin(a)*q*.84,s=U(2,r*.11+3);
  x.fillStyle='rgba(120,96,76,.24)';blob(x,px+2,py+3,s,7,.8);x.fill();x.fillStyle='rgba(255,250,234,.55)';blob(x,px,py,s*.82,7,.8);x.fill()}
 /* les failles du calcaire */
 x.strokeStyle='rgba(96,76,60,.35)';x.lineWidth=1.2;for(let i=0;i<r*.1;i++){let a=al()*TAU,px=m+Math.cos(a)*r*.8,py=m+Math.sin(a)*r*.66;x.beginPath();x.moveTo(px,py);for(let k=0;k<5;k++){a+=U(-.6,.6);px-=Math.cos(a)*r*.07;py-=Math.sin(a)*r*.06;x.lineTo(px,py)}x.stroke()}
 if(pins){x.fillStyle='rgba(96,120,66,.5)';blob(x,m-r*.08,m-r*.06,r*.55,14,.7);x.fill()}
 x.restore();
 for(let i=0;i<pins*2;i++){const a=al()*TAU,q=Math.sqrt(al())*r*.55,px=m-r*.08+Math.cos(a)*q,py=m-r*.06+Math.sin(a)*q*.8,s=U(5,13);x.fillStyle='rgba(30,35,20,.3)';x.beginPath();x.arc(px+5,py+6,s,0,TAU);x.fill();
  for(const[k,z,o]of[['#244a30',1,0],['#3f7040',.72,-2],['#76a352',.36,-4]]){x.fillStyle=k;blob(x,px+o,py+o,s*z*1.1,11,.7);x.fill()}}
})}}
const ZONES=[{nom:'La Rade',l:[0,17,18,22,10,21,19,24]},{nom:'Les Calanques',l:[11,28,1,2,31,26,4,29,5,3]},{nom:'Le Grand Large',l:[47,50,12,34,48,15,14,13]}];
const VIE=1.6;
function nouvelleSortie(){
 G={ronds:[],b:{surf:0,z:0,vz:0,x:PORT.x,y:PORT.y-130,a:0,v:0,dash:0,rech:0,coque:3,invul:0},iles:[],bancs:[],objets:[],sillage:[],parts:[],textes:[],cale:[],t:0,duree:330,or:0,serie:0,mistral:false,dauphins:null,prochain:28,secousse:0,msg:'Suis les mouettes pour trouver le poisson',msgT:6};
 const I=[[330,2130,150,30],[1620,2000,190,45],[760,1650,95,14],[210,1250,210,55],[1380,1310,130,22],[1760,760,170,35],[620,720,120,18],[1100,430,75,6],[150,250,140,25]];
 const B=[[1900,4400,0],[1100,4100,0],[2700,4000,0],[500,4500,0],[3300,4700,0],[1900,3500,0],[2000,2900,1],[1050,2450,1],[3100,2900,1],[500,3200,1],[3350,2000,1],[1900,2200,1],[2300,1500,1],[840,840,2],[2800,660,2],[1800,360,2],[400,1700,2],[3400,1100,2],[1500,900,2]];
 const libre=(x,y,r)=>Math.hypot(x-PORT.x,y-PORT.y)>r+420&&!B.some(q=>Math.hypot(x-q[0],y-q[1])<r+110);
 for(const[x,y,r,p]of I){const X=x*2,Y=y*2;if(libre(X,Y,r))G.iles.push({x:X,y:Y,r,...ile(r,p,X+Y*3)})}
 for(const[x,y,r,p]of[[1500,4750,120,16],[2450,4650,90,10],[3000,3400,160,30],[1350,3150,100,12],[2500,2900,80,8],[300,3900,180,34],[2650,1950,140,24],[1400,2000,90,9],[3500,3300,130,20],[2100,1150,120,18],[700,300,100,12],[3300,400,150,26],[1650,2600,70,5]])if(libre(x,y,r))G.iles.push({x,y,r,...ile(r,p,x+y*3)});
 if(merGL)merGL.cotes(G.iles);
 B.forEach(([x,y,z])=>G.bancs.push(nouveauBanc(x,y,z)));

}
function nouveauBanc(x,y,z){return{x,y,z,n:2+(al()*3|0),ph:al()*9,ombres:Array.from({length:7},()=>({a:al()*TAU,r:U(14,52),s:U(.5,1.2)*(al()<.5?1:-1)}))}}

/* ---------- doigts ---------- */
let ecran='titre',joy=null,appui=false,doigtX=195,boutons=[];
function point(e){const r=cv.getBoundingClientRect(),d=cv.width/r.width;return{x:(e.clientX-r.left)*d/K-LX(),y:(e.clientY-r.top)*d/K}}
cv.addEventListener('pointerdown',e=>{e.preventDefault();son();if(AC&&AC.state==='suspended')AC.resume();const p=point(e);
 for(const b of boutons)if(p.x>=b.x&&p.x<=b.x+b.w&&p.y>=b.y&&p.y<=b.y+b.h){note(520,.08,'triangle',.08);vibre(10);b.f();return}
 if(ecran==='mer'&&!joy){joy={id:e.pointerId,x0:p.x,y0:p.y,x:p.x,y:p.y};cv.setPointerCapture(e.pointerId)}
 if(ecran==='peche'){appui=true;doigtX=p.x;toucherPeche(p)}});
cv.addEventListener('pointermove',e=>{const p=point(e);if(joy&&e.pointerId===joy.id){joy.x=p.x;joy.y=p.y}if(ecran==='peche'&&appui){doigtX=p.x;if(P)P.cible={x:p.x,y:p.y}}});
const lache=e=>{if(joy&&e.pointerId===joy.id)joy=null;appui=false};
cv.addEventListener('pointerup',lache);cv.addEventListener('pointercancel',lache);

/* ---------- la navigation ---------- */
function dire(m,d){G.msg=m;G.msgT=d||2.5}
function flotte(t,x,y,c){G.textes.push({t,x,y,c:c||'#fff7df',v:0})}
function gerbe(x,y,n,c){for(let i=0;i<n;i++){const a=al()*TAU,v=U(20,120);G.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,d:U(.4,.9),r:U(1.5,4),c:c||'#eafcff'})}}
function majMer(dt){
 const b=G.b;G.dt=dt;G.t+=dt;const reste=G.duree-G.t;
 if(!G.mistral&&reste<60){G.mistral=true;dire('Le mistral se lève ! Rentre au port',4);vibre([80,60,80]);note(160,1.4,'sawtooth',.1,90)}
 if(reste<=0){fin(false);return}
 /* la barque obéit tout de suite : la vitesse rejoint le pouce, la proue suit la vitesse */
 let jx=0,jy=0;
 if(joy){const dx=joy.x-joy.x0,dy=joy.y-joy.y0,d=Math.hypot(dx,dy);if(d>48){joy.x0=joy.x-dx/d*48;joy.y0=joy.y-dy/d*48}if(d>5){const f=borne((d-5)/29,0,1);jx=dx/d*f;jy=dy/d*f}}
 b.dash=Math.max(0,b.dash-dt);b.rech=Math.max(0,b.rech-dt);b.invul=Math.max(0,b.invul-dt);
 if(b.dash>0&&!jx&&!jy){jx=Math.sin(b.a);jy=-Math.cos(b.a)}
 /* la proue tourne vite, la coque glisse un peu : en virage serré elle dérape et charge une poussée */
 const pouce=Math.hypot(jx,jy),vmax=(b.dash>0?205:125)+(G.dauphins?22:0);
 if(b.a2===undefined)b.a2=b.a;
 if(pouce>.05){const voulu=Math.atan2(jx,-jy);b.a2+=ecart(voulu-b.a2)*(1-Math.exp(-dt*11))}
 let v=Math.hypot(b.vx||0,b.vy||0),cv_=v>8?Math.atan2(b.vx,-b.vy):b.a2;
 v=mix(v,pouce*vmax,1-Math.exp(-dt*(pouce>.05?(b.dash>0?9:6.5):2.2)));
 cv_+=ecart(b.a2-cv_)*(1-Math.exp(-dt*(v<90?16:4.4)));
 b.vx=Math.sin(cv_)*v;b.vy=-Math.cos(cv_)*v;b.v=v;b.a=b.a2;
 b.glisse=ecart(b.a2-cv_);
 if(Math.abs(b.glisse)>.3&&v>70&&pouce>.3&&b.z<=0){b.charge=Math.min(1.3,(b.charge||0)+dt*(.8+Math.abs(b.glisse)));
   const or=b.charge>.9?'#ff8a4a':b.charge>.45?'#ffd45e':'#eafcff';if(al()<dt*55)G.parts.push({x:b.x-Math.sin(cv_)*40+U(-12,12),y:b.y+Math.cos(cv_)*20+U(-6,10),vx:U(-70,70),vy:U(-70,30),t:0,d:U(.3,.6),r:U(2,5),c:or})}
 else if(b.charge>0&&(Math.abs(b.glisse)<.14||pouce<.1)){if(b.charge>.45){const f=b.charge>.9;b.dash=f?1.5:.8;const p=f?195:170;b.vx=Math.sin(b.a2)*p;b.vy=-Math.cos(b.a2)*p;flotte(f?'ÉNORME DÉRAPAGE !':'Belle glisse !',b.x,b.y-90,f?'#ffb070':'#ffe089');note(300,.35,'sawtooth',.08,900);plouf(.3);vibre(f?[30,30,60]:30);gerbe(b.x,b.y,f?30:16)}b.charge=0}
 if(b.face===undefined)b.face=1;if(b.vx>45)b.face=1;else if(b.vx<-45)b.face=-1;b.tour=mix(b.tour===undefined?b.face:b.tour,b.face,1-Math.exp(-dt*12));
 b.gite=mix(b.gite||0,borne(b.glisse*.55,-.22,.22),1-Math.exp(-dt*8));
 /* le saut */
 b.ecrase=Math.max(0,(b.ecrase||0)-dt*4);
 if(b.z>0||b.vz>0){b.z+=b.vz*dt;b.vz-=820*dt;if(b.z<=0){b.z=0;b.vz=0;b.ecrase=1;G.secousse=.22;plouf(.5);vibre(60);gerbe(b.x-34,b.y+6,16);gerbe(b.x+34,b.y+6,16);G.ronds.push({x:b.x,y:b.y+8,t:0})}}
 /* les gerbes d'étrave et le remous de poupe */
 if(b.z<=0&&b.v>90){const ux=b.vx/b.v,uy=b.vy/b.v,f=b.v/250;
  if(al()<dt*34*f){const c=al()<.5?-1:1;G.parts.push({x:b.x+ux*52,y:b.y+uy*22+6,vx:-uy*c*U(40,110)*f+ux*30,vy:ux*c*U(40,110)*f+uy*30-U(10,50),t:0,d:U(.3,.6),r:U(1.5,4)*f,c:'#f2feff'})}
  if(al()<dt*28*f)G.parts.push({x:b.x-ux*52+U(-10,10),y:b.y-uy*22+U(0,12),vx:U(-14,14),vy:U(-8,8),t:0,d:U(.6,1.1),r:U(3,7),c:'rgba(235,252,255,.7)'})}
 for(const r of G.ronds)r.t+=dt;G.ronds=G.ronds.filter(r=>r.t<.9);
 if(G.parts.length>150)G.parts.splice(0,G.parts.length-150);
 let vx=b.vx,vy=b.vy;
 if(G.mistral){const r=Math.sin(G.t*.9)*.5+.8;vx+=34*r;vy-=12*r;if(al()<dt*30)G.parts.push({x:b.x+U(-300,200),y:b.y+U(-450,450),vx:420,vy:-90,t:0,d:.5,r:1,vent:1})}
 b.x=borne(b.x+vx*dt,50,MW-50);b.y=borne(b.y+vy*dt,50,MH-60);
 for(const o of G.iles){if(o.roc&&b.z>14)continue;const dx=b.x-o.x,dy=(b.y-o.y)/.85,d=Math.hypot(dx,dy),m=o.r*.95+22;if(d<m){const nx=dx/(d||1),ny=dy/(d||1);b.x=o.x+nx*m;b.y=o.y+ny*m*.85;
   const choc=-(b.vx*nx+b.vy*ny);
   if(choc>0){b.vx+=nx*choc;b.vy+=ny*choc} /* on longe la côte */
 }}
 if(b.v>25)G.sillage.push({x:b.x-b.vx/b.v*44,y:b.y-b.vy/b.v*22+8,a:b.a,t:0,f:borne(b.v/105,0,1),n:G.n=(G.n||0)+1});
 b.vire=mix(b.vire||0,borne(ecart(b.a-(b.ap===undefined?b.a:b.ap))/Math.max(dt,.001),-3,3),1-Math.exp(-dt*6));b.ap=b.a;b.calme=b.v<14?(b.calme||0)+dt:0;
 /* dauphins */
 if(!G.dauphins&&G.t>G.prochain){G.dauphins={t:11};dire('Des dauphins ! Ils te portent',3);[900,1200,1500].forEach((f,i)=>note(f,.25,'sine',.06,f*1.5,i*.12))}
 if(G.dauphins){G.dauphins.t-=dt;if(G.dauphins.t<=0){G.dauphins=null;G.prochain=G.t+U(35,55)}}
 for(const o of G.objets){if(o.pris)continue;const d=Math.hypot(b.x-o.x,b.y-o.y);
  if(o.type==='caisse'&&d<38){o.pris=true;const v=10+(al()*5|0)*10;G.or+=v;flotte('+'+v+' € repêchés',o.x,o.y-20,'#ffe089');gerbe(o.x,o.y,18);plouf(.35);note(988,.3,'triangle',.1)}
  if(o.type==='epave'&&d<60){o.pris=true;G.or+=250;flotte('Le coffre de l’épave ! +250 €',o.x,o.y-30,'#ffe089');gerbe(o.x,o.y,50,'#ffe089');gagne(3);vibre([40,40,120])}}
 if(Math.hypot(b.x-PORT.x,b.y-PORT.y)<115&&G.t>5&&(G.cale.length||G.or)&&b.v<300){fin(true);return}
 if(al()<dt*.35){const c=G.bancs.find(o=>Math.hypot(o.x-b.x,o.y-b.y)<600);if(c)mouette()}
}
const bancProche=()=>G.bancs.find(o=>o.n>0&&Math.hypot(o.x-G.b.x,o.y-G.b.y)<80);

/* ---------- le dessin de la mer ---------- */
function nappe(img,t,ox,oy){if(!img.complete||!img.naturalWidth)return;const x0=-(((ox%t)+t)%t),y0=-(((oy%t)+t)%t);for(let x=x0;x<cv.width/K;x+=t)for(let y=y0;y<H;y+=t)g.drawImage(img,x-LX(),y,t+1,t+1)}
/* l'eau est peinte une fois en carreaux à la taille de l'écran, puis seulement recopiée : bien plus léger pour le téléphone */
let carreaux=null;
const merGL=Mer.creer();
/* la mer calculée ; faux si indisponible, l'ancienne prend le relais */
function eauVive(cx,cy,T){if(!merGL)return false;const W=cv.width/K;
 const c=merGL.rendre(cx-LX(),cy,W,H,lent?.65:Math.min(K,1.15),T,G&&ecran==='mer'&&G.mistral?1:0,G&&ecran==='mer'?borne((G.t/G.duree-.4)*2.2,0,1):0);
 if(!c)return false;g.imageSmoothingEnabled=true;g.drawImage(c,-LX(),0,W,H);return true}
function preparerEau(){const n=Math.round(520*K),m=Math.round(400*K);
 carreaux={n,m,K,fond:toile(n,n,q=>q.drawImage(fondImg,0,0,n,n)),ref:toile(m,m,q=>q.drawImage(refImg,0,0,m,m)),
  nuage:toile(256,256,q=>{const d=q.createRadialGradient(128,128,10,128,128,126);d.addColorStop(0,'rgba(3,30,62,.34)');d.addColorStop(1,'rgba(3,30,62,0)');q.fillStyle=d;q.fillRect(0,0,256,256)})}}
function paver(t,n,ox,oy){let x0=Math.round(-(((ox*K)%n+n)%n)),y0=Math.round(-(((oy*K)%n+n)%n));for(let x=x0;x<cv.width;x+=n)for(let y=y0;y<cv.height;y+=n)g.drawImage(t,x,y)}
function eau(cx,cy,T){
 if(eauVive(cx,cy,T))return;
 if(!fondImg.naturalWidth||!refImg.naturalWidth){g.fillStyle='#14798f';g.fillRect(-LX(),0,cv.width/K,H);return}
 if(!carreaux||carreaux.K!==K)preparerEau();
 g.save();g.setTransform(1,0,0,1,0,0);const bord=LX()*K,x=cx-bord/K;
 paver(carreaux.fond,carreaux.n,x,cy);
 /* deux réseaux de lumière qui glissent l'un sur l'autre */
 g.globalAlpha=.34;paver(carreaux.ref,carreaux.m,x+T*7+Math.sin(T*.7)*6,cy+T*4);
 if(!lent){g.globalAlpha=.2;paver(carreaux.ref,carreaux.m,x-T*5+170,cy-T*6+90+Math.cos(T*.6)*6)}g.restore();
 const W=cv.width/K,g0=-LX(),mod=(v,p)=>((v%p)+p)%p;
 /* l'ombre des nuages */
 if(!lent)for(let i=0;i<3;i++){const r=190+i*45;g.drawImage(carreaux.nuage,g0+mod(i*397-cx*.9+T*9,W+r*2)-r*2,mod(i*523-cy*.9+T*5,H+r*2)-r*2,r*2,r*1.5)}
 /* le soleil qui scintille sur l'eau */
 const C=88;g.fillStyle='#fffdf0';
 for(let i=Math.floor((cx+g0)/C);i<=(cx+g0+W)/C;i++)for(let j=Math.floor(cy/C);j<=(cy+H)/C;j++){const h=Math.abs(Math.sin(i*127.1+j*311.7)*43758.5453)%1,h2=(h*97)%1,v=Math.sin(T*(1.2+h2*1.8)+h*40);if(h<.35||v<.55)continue;
  const k=(v-.55)/.45,px=i*C+h2*C-cx,py=j*C+((h*13)%1)*C-cy,r=1.5+4.5*k*h;g.globalAlpha=.9*k;g.beginPath();g.moveTo(px-r,py);g.quadraticCurveTo(px,py,px,py-r*.7);g.quadraticCurveTo(px,py,px+r,py);g.quadraticCurveTo(px,py,px,py+r*.7);g.quadraticCurveTo(px,py,px-r,py);g.fill()}
 g.globalAlpha=1;
 const d=borne((3400-cy)/3000,0,1);if(d>.02){g.fillStyle=`rgba(6,30,92,${d*.4})`;g.fillRect(-LX(),0,W,H)}}
/* ---------- ton bateau : celui du chantier, avec ton marin à bord ---------- */
const TEINTES={ecume:'#f1ede2',marine:'#22385a',brique:'#a83a2c',pinede:'#3c7a55',safran:'#e0b040',azur:'#2e7f9e',corail:'#d9694c',lavande:'#7a6a9a',encre:'#23242c',or:'#d9a84a',nacre:'#e6dcf2',carbone:'#2b2f36',orfin:'#e8b73c'};
const TOILES={pirate:'#2a2a30',soie:'#b23a52',doree:'#e3b84e',ecrue:'#f2e8d0',blanche:'#fbfaf5',tannee:'#a0442e',nuit:'#2c3f62',ocre:'#d9a24a'};
const BASE={coque:'ecume',bande:'marine',carene:'brique',dedans:'azur',liston:'or',frise:'aucune',dorure:'aucune',motif:'uni',toile:'ecrue',teinte:'azur',embleme:'aucun',marque:'aucune',marqueC:'or',modele:'pointu',nom:'LA MOUETTE',nomC:'marine',pont:[],equip:[],fanion:'flamme',fanionC:'brique'};
let monBateau=null,monAvatar=null,marin=null,mains=[[30,-330],[60,-360]],sprites=null;
function rendu(){const v=Object.assign({},BASE,monBateau),h=k=>TEINTES[v[k]]||TEINTES[BASE[k]],L=a=>Array.isArray(a)?a:[];
 return{coque:h('coque'),bande:h('bande'),carene:h('carene'),dedans:h('dedans'),liston:h('liston'),frise:v.frise,dorure:v.dorure,motif:v.motif,toile:TOILES[v.toile]||TOILES.ecrue,equip:L(v.equip),mer:true,
  modele:['chalutier','goelette','yacht'].includes(v.modele)?v.modele:null,teinte:h('teinte'),embleme:v.embleme,marque:v.marque,marqueC:h('marqueC'),nom:String(v.nom||BASE.nom).toUpperCase().slice(0,14),nomC:h('nomC'),
  pont:L(v.pont).filter(i=>['lanterne','bouees','filet','caisses','casiers','rames'].includes(i)),fanion:v.fanion,fanionC:h('fanionC'),ferlee:false,repare:false}}
const CARENE=new Path2D('M28 399C96 427 240 431 358 390C356 434 330 466 290 478C220 489 150 489 106 481C62 470 36 442 28 399Z');
const rien=document.createElement('canvas');rien.width=rien.height=1;
const PIED=[280,444],Y0=60,HT=480; /* le dessin va de y=60 à 540 dans le repère du chantier */
function peindre(miroir){
 const k=Math.min(2.2,Math.max(.7,K*.62)),o=rendu(),c=toile(Math.ceil(440*k),Math.ceil(HT*k),()=>{}),q=c.getContext('2d');
 const proto=CanvasRenderingContext2D.prototype,ecrit=proto.fillText;
 /* de l'autre bord, le nom reste lisible */
 if(miroir)proto.fillText=function(t,x,y,m){this.save();this.translate(x,0);this.scale(-1,1);ecrit.call(this,t,0,y,m);this.restore()};
 try{
  Quai.ox=0;Quai.k=k;Quai.bateau(o);Quai.fond=Quai.devant=rien;
  q.setTransform(k,0,0,k,4*k,-Y0*k);Quai.dessine(q,o,0);
  q.save();q.clip(o.modele&&window.Bateaux?new Path2D(Bateaux.DEVANT[o.modele]):CARENE);q.drawImage(Quai.barque,-4,100,430,440);q.restore();
 }finally{proto.fillText=ecrit}
 return{c,k}}
/* un téléphone qui peine perd les détails de l'eau avant de saccader */
let marqueIm=null,volume=null,toileBateau=null,duree=16;
/* les poses du marin à bord, peintes une à une pour ne pas figer l'écran. bras : [lointain, proche], angles depuis le bas, positif vers l'avant */
function posesMarin(){const debout={pieds:[{x:-34,y:0,a:0},{x:30,y:0,a:0}],buste:.03,bas:4},l=[
 {nom:'debout',...debout,bras:[[-.1,.12],[.1,.3]]},
 {nom:'guet',...debout,bras:[[-.45,.75],[1.9,3.85]],buste:.09},
 {nom:'etire',...debout,bras:[[2.75,3.0],[2.95,3.3]],buste:-.1,bas:0},
 {nom:'mat',pieds:[{x:-70,y:0,a:0},{x:44,y:0,a:0}],buste:.17,bas:24,bras:[[1.0,1.85],[1.3,2.15]]},
 {nom:'barre',assis:true,buste:-.04,bras:[[.3,1.25],[-.8,-.3]]},
 {nom:'assis',assis:true,buste:.12,bras:[[.3,1.3],[.2,1.15]]},
 {nom:'accroupi',pieds:[{x:-34,y:0,a:0},{x:34,y:0,a:0}],buste:.34,bas:74,bras:[[.45,1.2],[.6,1.35]]}];
 /* la marche : huit temps, les pieds restent au sol quand ils portent, les bras balancent à l'opposé */
 const S=150,DUTY=.6,pied=p=>{p=(p%1+1)%1;if(p<DUTY)return{x:S/2-S*p/DUTY,y:0,a:p<.08?-.28*(1-p/.08):p>.44?(p-.44)*3.1:0};const u=(p-DUTY)/(1-DUTY),e=u*u*(3-2*u);return{x:-S/2+S*e,y:-34*Math.sin(Math.PI*u),a:.5*(1-u)**2-.28*u*u}};
 for(let i=0;i<8;i++){const p=i/8,c=Math.cos(p*TAU),a=c*.45;l.push({nom:'pas'+i,pieds:[pied(p+.5),pied(p)],buste:.06,bas:6-5*Math.abs(Math.sin(p*TAU)),bras:[[a,a+.35+.2*Math.max(0,a)],[-a,-a+.35+.2*Math.max(0,-a)]]})}
 return l}
function animerMarin(){if(!marin)return;marin.poses={};
 const l=Pecheur.etapes({type:'poses',choix:Pecheur.normal(monAvatar||{}),s:Math.max(.6,Math.min(.9,K*.36)),lum:'jour',poses:posesMarin()});
 const suite=n=>{const e=l[n];if(!e)return;try{marin.poses[e.nom]=e.faire()}catch(err){console.error(err);return}setTimeout(()=>suite(n+1),40)};setTimeout(()=>suite(0),150)}
function preparerBateau(){try{sprites=[peindre(false),peindre(true)];volume=Bateau3D.creer(rendu());{const o=rendu();if(o.marque!=='aucune'){const im=new Image();im.onload=()=>marqueIm=im;im.src=Quai.vignette('embleme',o.marque,o.marqueC)}}}catch(e){console.error(e)}}
/* x,y : le milieu de la coque à la ligne d'eau ; l : sa largeur ; face : 1 vers la droite, -1 vers la gauche.
   z : hauteur du saut ; ecrase : l'affaissement à la retombée. L'ombre et le reflet restent sur l'eau. */
function monPointu(x,y,l,face,angle,o){if(!sprites)return;o=o||{};const sp=o.vue||sprites[face<0?1:0],e=l/350,T=temps,z=o.z||0,ec=o.ecrase||0,
  large=!o.vue?1:o.vue.nom==='face'||o.vue.nom==='dos'?.56:.8;
 const lx=o.vue?e:(face<0?-e:e)*Math.max(.12,Math.abs(face)),W2=sp.c.width/sp.k,H2=sp.c.height/sp.k;
 g.save();g.translate(x,y);
 /* le reflet, qui tremble en bandes */
 if(z<30){g.save();g.scale(lx,-e*.5);g.globalAlpha=.2*(1-z/30);for(let i=0;i<7;i++){const h=34;g.save();g.beginPath();g.rect(-260,-(i+1)*h-8,520,h*.72);g.clip();g.drawImage(sp.c,-209+Math.sin(T*3.4+i*1.3)*(3+i*2),Y0-470,W2,H2);g.restore()}g.restore()}
 g.fillStyle=`rgba(2,25,40,${.32/(1+z/60)})`;g.beginPath();g.ellipse(4*e,8*e+z*.12,178*large*e/(1+z/160),26*e/(1+z/160),0,0,TAU);g.fill();
 g.translate(0,-z);g.rotate(angle||0);
 g.scale(lx*(1+ec*.12),e*(1-ec*.18));
 const pont=-80,sh=(o.voile||0)*(face<0?-1:1)*(face<0?-1:1);
 g.save();g.beginPath();g.rect(-260,pont,520,(z>4?530:488)-480-pont);g.clip();g.drawImage(sp.c,-209,Y0-470,W2,H2);g.restore();
 g.save();g.transform(1,0,-sh,1,sh*pont,0);g.beginPath();g.rect(-300,-480,600,480+pont+1);g.clip();g.drawImage(sp.c,-209,Y0-470,W2,H2);g.restore();
 g.restore()}

function oiseau(x,y,a,e,bat){g.save();g.translate(x,y);g.rotate(a);g.scale(e,e);const w=Math.sin(bat)*5;
 g.fillStyle='#fff';g.beginPath();g.moveTo(0,-4);g.quadraticCurveTo(9,-7-w*.3,18,w);g.quadraticCurveTo(8,0,0,3);g.quadraticCurveTo(-8,0,-18,w);g.quadraticCurveTo(-9,-7-w*.3,0,-4);g.fill();
 g.fillStyle='#40505c';g.beginPath();g.arc(17,w,1.8,0,TAU);g.arc(-17,w,1.8,0,TAU);g.fill();g.fillStyle='#e8a22a';g.fillRect(-1,-9,2,4);g.restore()}
function dauphin(x,y,a,saut){g.save();g.translate(x,y);g.rotate(a);const e=1+saut*.45;
 g.fillStyle='rgba(2,30,45,.25)';g.beginPath();g.ellipse(saut*16,saut*22,7,20,0,0,TAU);g.fill();g.scale(e,e);g.globalAlpha=.55+saut*.45;
 const d=g.createLinearGradient(-9,0,9,0);d.addColorStop(0,'#3d5a70');d.addColorStop(.5,'#8fb0c2');d.addColorStop(1,'#34506a');g.fillStyle=d;
 g.fill(new Path2D('M0 -27C3 -22 9 -14 8 -2C8 8 4 16 2 20L10 28L0 25L-10 28L-2 20C-4 16 -8 8 -8 -2C-9 -14 -3 -22 0 -27Z'));g.fill(new Path2D('M-7 -6L-17 4L-6 3ZM7 -6L17 4L6 3Z'));g.restore()}
/* à partir du bateau peint (320 x 320, posé en 160,220) : son reflet, retourné sur sa propre ligne de flottaison, et son ombre adoucie */
let miroirB=null,ombreB=null;
function sousLeBateau(flot,bx,by,T){
 const xs=flot.map(p=>p[0]),a=Math.min(...xs),z=Math.max(...xs),bas=x=>{x=borne(x,a+1,z-1);let m=0;for(let i=1;i<flot.length;i++){const p=flot[i-1],q=flot[i];if((x-p[0])*(x-q[0])<=0&&p[0]!==q[0])m=Math.max(m,p[1]+(q[1]-p[1])*(x-p[0])/(q[0]-p[0]))}return m||220};
 if(!miroirB){miroirB=toile(320,320,()=>{});ombreB=toile(80,80,()=>{})}
 const m=miroirB.getContext('2d'),k=toileBateau.width/320;m.clearRect(0,0,320,320);
 for(let x=20;x<300;x+=4){const yw=bas(x+2),h=Math.min(130,yw);m.save();m.translate(0,yw);m.scale(1,-.8);m.drawImage(toileBateau,x*k,(yw-h)*k,4*k,h*k,x,-h,4,h);m.restore()}
 /* le reflet ondule avec le clapot et s'efface en s'éloignant */
 for(let y=180;y<318;y+=3){const loin=borne((y-236)/80,0,1),dx=Math.sin(y*.19-T*3.1)*(1+loin*5)+Math.sin(y*.071+T*1.7)*(1+loin*3);
  g.globalAlpha=.6*(1-loin);g.drawImage(miroirB,0,y,320,3,bx+dx,by+y,320,3)}
 g.globalAlpha=1;
 /* l'ombre : la silhouette couchée sur l'eau, à l'opposé du soleil ; peinte en petit, donc floue */
 const o=ombreB.getContext('2d');o.globalCompositeOperation='source-over';o.clearRect(0,0,80,80);o.drawImage(toileBateau,0,0,80,80);o.globalCompositeOperation='source-in';o.fillStyle='#021a2e';o.fillRect(0,0,80,80);
 const y0=236;g.save();g.transform(1,0,-.5,-.3,bx+.5*y0+6,by+y0*1.3+6);g.imageSmoothingQuality='high';g.globalAlpha=.34;g.drawImage(ombreB,0,0,320,320);g.restore()}
/* la lumière volumétrique : des rais de soleil qui descendent du haut à gauche et respirent lentement */
let rai=null;
function rayons(T,soir){
 if(!rai)rai=toile(64,256,q=>{const d=q.createLinearGradient(0,0,64,0);d.addColorStop(0,'rgba(255,255,255,0)');d.addColorStop(.5,'rgba(255,255,255,1)');d.addColorStop(1,'rgba(255,255,255,0)');q.fillStyle=d;q.fillRect(0,0,64,256);
  q.globalCompositeOperation='destination-in';const v=q.createLinearGradient(0,0,0,256);v.addColorStop(0,'rgba(0,0,0,1)');v.addColorStop(.55,'rgba(0,0,0,.45)');v.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=v;q.fillRect(0,0,64,256)});
 if(!rai.chaud){rai.chaud=toile(64,256,q=>{q.drawImage(rai,0,0);q.globalCompositeOperation='source-in';q.fillStyle='#ffb45e';q.fillRect(0,0,64,256)})}
 const W=cv.width/K,x0=-LX()-40,y0=-70,L=Math.hypot(W,H)*1.05;g.save();g.globalCompositeOperation='screen';
 for(let i=0;i<6;i++){const a=.28+i*.165+Math.sin(T*.11+i*2.1)*.035,l=34+(i*53%70),f=(.5+.5*Math.sin(T*(.23+i*.04)+i*1.9));
  g.save();g.translate(x0,y0);g.rotate(a-Math.PI/2);g.globalAlpha=(.07+.17*f)*(1+soir*.6);g.drawImage(soir>.35?rai.chaud:rai,-l/2,0,l,L);g.restore()}
 const r=g.createRadialGradient(x0+30,y0+60,0,x0+30,y0+60,300);r.addColorStop(0,soir>.35?'rgba(255,170,90,.4)':'rgba(255,246,214,.3)');r.addColorStop(1,'rgba(255,240,200,0)');g.globalAlpha=1;g.fillStyle=r;g.fillRect(-LX(),0,W,420);
 g.restore()}
/* l'étalonnage, comme au cinéma : contraste, noirs bleutés, lumières chaudes contre ombres froides, bords assombris.
   Passe sur l'image finie, avant les compteurs, qui gardent leurs couleurs. */
let vignette=null;
function etalonnage(soir){
 const W=cv.width/K,X=-LX();g.save();
 if(!lent){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='soft-light';g.globalAlpha=.48;g.drawImage(cv,0,0);g.restore();g.save()}
 g.globalCompositeOperation='lighten';g.fillStyle=soir>.5?'#150d29':'#04152a';g.fillRect(X,0,W,H);
 const ton=(chaud,froid,a)=>{const d=g.createLinearGradient(X,0,X+W*.8,H);d.addColorStop(0,chaud);d.addColorStop(.5,'#808080');d.addColorStop(1,froid);g.globalAlpha=a;g.fillStyle=d;g.fillRect(X,0,W,H)};
 g.globalCompositeOperation='soft-light';ton('#ffcf80','#12808f',.62*(1-soir));if(soir>0)ton('#ff8c32','#32206e',.9*soir);
 if(!vignette)vignette=toile(128,256,q=>{q.scale(1,2);const d=q.createRadialGradient(64,60,34,64,64,100);d.addColorStop(0,'rgba(255,255,255,1)');d.addColorStop(1,'rgba(92,98,128,1)');q.fillStyle=d;q.fillRect(0,0,128,128)});
 g.globalCompositeOperation='screen';if(soir<1){const c=g.createRadialGradient(X,0,0,X,0,H*.4);c.addColorStop(0,'rgba(255,190,100,.09)');c.addColorStop(1,'rgba(255,190,100,0)');g.globalAlpha=1-soir*.6;g.fillStyle=c;g.fillRect(X,0,W,H)}
 g.globalCompositeOperation='multiply';g.globalAlpha=.6;g.drawImage(vignette,X,0,W,H);
 g.restore()}
function mer(T){
 const b=G.b,vw=390,cx=borne(b.x-vw/2+(b.vx||0)*.22,0,MW-vw),cy=borne(b.y-H*.55+(b.vy||0)*.26,0,MH-H);
 const suit=1-Math.exp(-G.dt*4.5);G.cx=G.cx===undefined?cx:mix(G.cx,cx,suit);G.cy=G.cy===undefined?cy:mix(G.cy,cy,suit);
 g.save();if(G.secousse>0)g.translate(U(-7,7)*G.secousse,U(-7,7)*G.secousse);
 const X=G.cx,Y=G.cy;eau(X,Y,T);g.translate(-X,-Y);
 const vu=(x,y,m)=>x>X-m-LX()&&x<X+390+m+LX()&&y>Y-m&&y<Y+H+m;
 /* le sillage : deux moustaches d'écume qui s'ouvrent en V, et le bouillon au milieu */
 g.lineCap='round';g.lineJoin='round';
 {const S=G.sillage,cote=(p,c,ec)=>[p.x+Math.cos(p.a)*c*ec,p.y+Math.sin(p.a)*c*ec*.8];
  for(let i=1;i<S.length;i++){const p=S[i-1],q=S[i];if(Math.hypot(p.x-q.x,p.y-q.y)>60)continue;const k=Math.min(1,q.t/VIE),f=(1-k)*(1-k)*q.f,e=s=>9+s.t*40;
   g.fillStyle=`rgba(190,240,245,${.2*f})`;g.beginPath();g.moveTo(...cote(p,-1,e(p)));g.lineTo(...cote(q,-1,e(q)));g.lineTo(...cote(q,1,e(q)));g.lineTo(...cote(p,1,e(p)));g.fill();
   for(const c of[-1,1]){g.strokeStyle=`rgba(246,255,255,${.7*f})`;g.lineWidth=4*(1-k)+.6;g.beginPath();g.moveTo(...cote(p,c,e(p)));g.lineTo(...cote(q,c,e(q)));g.stroke();
    g.strokeStyle=`rgba(225,252,255,${.4*f})`;g.lineWidth=2.5*(1-k)+.5;g.beginPath();g.moveTo(...cote(p,c,e(p)*.62));g.lineTo(...cote(q,c,e(q)*.62));g.stroke()}
   if(q.t<1){g.fillStyle=`rgba(255,255,255,${.75*(1-q.t)*q.f})`;for(let n=0;n<3;n++){const h=((q.n*7+n*13)%17)/17-.5;g.beginPath();g.arc(q.x+Math.cos(q.a)*h*(12+q.t*34),q.y+Math.sin(q.a)*h*(12+q.t*34),(1-q.t)*(2.6+n),0,TAU);g.fill()}}}}
 for(const r of G.ronds){g.strokeStyle=`rgba(240,253,255,${1-r.t/.9})`;g.lineWidth=4*(1-r.t/.9)+1;g.beginPath();g.ellipse(r.x,r.y,40+r.t*130,14+r.t*46,0,0,TAU);g.stroke()}
 /* bancs */
 for(const o of G.bancs){if(o.n<=0||!vu(o.x,o.y,120))continue;
  for(const f of o.ombres){const a=f.a+T*f.s,x=o.x+Math.cos(a)*f.r,y=o.y+Math.sin(a)*f.r*.7;g.save();g.translate(x,y);g.rotate(a+(f.s>0?Math.PI/2:-Math.PI/2));g.fillStyle='rgba(3,26,48,.38)';g.beginPath();g.ellipse(0,0,11+o.z*3,3.5+o.z,0,0,TAU);g.fill();g.beginPath();g.moveTo(-9,0);g.lineTo(-17-o.z*3,-4+Math.sin(T*9+f.a)*2);g.lineTo(-17-o.z*3,4+Math.sin(T*9+f.a)*2);g.fill();g.restore()}
  for(let i=0;i<3;i++){const k=(T*.6+i/3+o.ph)%1;g.strokeStyle=`rgba(230,252,255,${.6*(1-k)})`;g.lineWidth=1.5;g.beginPath();g.ellipse(o.x,o.y,18+k*56,(18+k*56)*.7,0,0,TAU);g.stroke()}
  for(let i=0;i<6;i++){const k=(T*1.3+i*.37)%1;g.fillStyle=`rgba(255,255,255,${1-k})`;g.beginPath();g.arc(o.x+Math.sin(i*7+o.ph)*34,o.y+Math.cos(i*5)*24,1+k*2.5,0,TAU);g.fill()}}
 /* le port */
 if(vu(PORT.x,PORT.y,400)){const px=PORT.x,py=PORT.y;
  const quai=(x,y,w,h)=>{g.fillStyle='rgba(3,30,45,.35)';g.fillRect(x+8,y+10,w,h);const d=g.createLinearGradient(x,y,x,y+h);d.addColorStop(0,'#e8dcc0');d.addColorStop(1,'#b7a688');g.fillStyle=d;g.fillRect(x,y,w,h);g.strokeStyle='rgba(95,75,55,.4)';g.lineWidth=1;for(let i=x+22;i<x+w;i+=22){g.beginPath();g.moveTo(i,y);g.lineTo(i,y+h);g.stroke()}};
  quai(px-290,py+55,580,200);quai(px-200,py-70,46,125);quai(px+154,py-70,46,125);
  for(let i=0;i<8;i++){const x=px-265+i*70,c=['#d98b63','#e7c27a','#c86a52','#e9d9b0'][i%4];g.fillStyle=c;g.fillRect(x,py+90,54,70);g.fillStyle='#8e3f30';g.beginPath();g.moveTo(x-5,py+92);g.lineTo(x+27,py+68);g.lineTo(x+59,py+92);g.fill();g.fillStyle='#35506a';for(let j=0;j<4;j++)g.fillRect(x+10+(j%2)*24,py+104+(j>>1)*24,10,14)}
  for(const s of[-1,1]){const x=px+177*s;g.fillStyle='#f7f1e2';g.beginPath();g.arc(x,py-70,17,0,TAU);g.fill();g.fillStyle=s<0?'#c0392b':'#2e7d4f';g.beginPath();g.arc(x,py-70,10,0,TAU);g.fill();
   const h=g.createRadialGradient(x,py-70,0,x,py-70,60);h.addColorStop(0,'rgba(255,230,150,'+(.35+.25*Math.sin(T*3+s))+')');h.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=h;g.fillRect(x-60,py-130,120,120)}
  g.setLineDash([8,10]);g.lineDashOffset=-T*20;g.strokeStyle='rgba(255,226,140,.9)';g.lineWidth=2.5;g.beginPath();g.ellipse(px,py,105,70,0,0,TAU);g.stroke();g.setLineDash([])}
 for(const o of G.objets){if(o.pris||!vu(o.x,o.y,80))continue;g.save();g.translate(o.x,o.y+(o.type==='caisse'?Math.sin(T*2+o.ph)*3:0));
  if(o.type==='caisse'){g.rotate(Math.sin(T+o.ph)*.25);g.fillStyle='rgba(2,25,40,.3)';g.fillRect(-9,-6,24,24);g.fillStyle='#a8743c';g.fillRect(-12,-12,24,24);g.strokeStyle='#5f3c1c';g.lineWidth=2.5;g.strokeRect(-12,-12,24,24);g.beginPath();g.moveTo(-12,-12);g.lineTo(12,12);g.stroke()}
  else{g.rotate(-.6);g.globalAlpha=.75;g.fillStyle='#3b2c20';g.beginPath();g.ellipse(0,0,26,62,0,0,TAU);g.fill();g.strokeStyle='#8a6a48';g.lineWidth=3;for(let i=-40;i<=40;i+=13){g.beginPath();g.moveTo(-23,i);g.lineTo(23,i+4);g.stroke()}g.fillStyle='#24180f';g.fillRect(-4,-52,8,100);g.globalAlpha=1;g.fillStyle='#ffd45e';for(let i=0;i<5;i++){const k=(T*.8+i*.2)%1;g.globalAlpha=1-k;g.beginPath();g.arc(Math.sin(i*4)*18,Math.cos(i*9)*30-k*14,2,0,TAU);g.fill()}}
  g.restore()}
 if(G.dauphins){const t=G.dauphins.t,s=Math.sin(b.a),c=Math.cos(b.a);[[-88,6],[86,-14],[-46,72]].forEach(([l,r],i)=>{const sa=Math.max(0,Math.sin(T*2.6+i*2.1)),ap=borne(Math.min(t,11-t),0,1);if(ap>.1)dauphin(b.x+c*l-s*r*ap,b.y+s*l+c*r*ap,b.a,sa)})}
 for(const o of G.iles){if(!vu(o.x,o.y,o.m))continue;if(!merGL){const p=Math.sin(T*1.6+o.x)*4;for(const[e,ep,al_]of[[1.1,9,.16],[1.04,4,.38]]){g.strokeStyle=`rgba(232,253,250,${al_})`;g.lineWidth=ep;g.beginPath();g.ellipse(o.x,o.y,o.r*e+p,o.r*e*.84+p,0,0,TAU);g.stroke()}}g.drawImage(o.t,o.x-o.m,o.y-o.m)}
 const tour=b.tour===undefined?1:b.tour;
 if(joy&&b.v>40){const ux=b.vx/b.v,uy=b.vy/b.v;g.save();g.translate(b.x+ux*86,b.y-18+uy*70);g.rotate(Math.atan2(uy,ux));g.strokeStyle='rgba(255,236,180,.85)';g.lineWidth=4;g.lineJoin='round';g.beginPath();g.moveTo(-6,-10);g.lineTo(6,0);g.lineTo(-6,10);g.stroke();g.restore()}
  /* tangage, roulis, gîte : la coque n'est jamais immobile */
 const sens=tour<0?-1:1,houle=Math.sin(T*2.3)*2.6+Math.sin(T*3.7+1)*1.4,
  ang=(b.vy||0)/250*.11*sens+Math.sin(T*1.9)*.028+Math.sin(T*13)*.006*(b.v/250)+(b.gite||0)*sens-(b.z>0?borne(b.vz/900,-.3,.3)*sens:(b.v/250)*.04*sens);
 if(volume){
  /* la houle sous la coque : il monte, redescend et roule avec elle (amorti près des côtes) */
  let flot=0,roulis=0;if(merGL){const t=T%3600,calme=G.iles.reduce((m,o)=>Math.min(m,borne((Math.hypot(b.x-o.x,(b.y-o.y)/.84)-o.r)/150,.12,1)),1),h=x=>Mer.relief(x,b.y+14,t);
   flot=borne((h(b.x)-.25)*32,-9,18)*calme*(G.mistral?1.4:1);roulis=borne((h(b.x+34)-h(b.x-34))*.32,-.14,.14)*calme}
  G.flot=mix(G.flot||0,flot,1-Math.exp(-G.dt*7));G.roulis=mix(G.roulis||0,roulis,1-Math.exp(-G.dt*5));
  /* à l'arrêt : des ronds dans l'eau, puis une mouette vient se poser en haut du mât */
  if(b.calme>.4)for(let i=0;i<3;i++){const k=(T*.45+i/3)%1;g.strokeStyle=`rgba(232,253,255,${.45*(1-k)*borne(b.calme-.4,0,1)})`;g.lineWidth=1.6;g.beginPath();g.ellipse(b.x,b.y+8,62+k*52,(62+k*52)*.6,0,0,TAU);g.stroke()}
  /* le bateau est peint à part, puis posé ; sur un téléphone qui peine, une image sur deux */
  if(!toileBateau){toileBateau=document.createElement('canvas');toileBateau.n=0}
  {const k=Math.min(K,3),w=320,h=320;
   if(toileBateau.k!==k){toileBateau.k=k;toileBateau.width=w*k;toileBateau.height=h*k;toileBateau.n=0}
   if(!(toileBateau.n++&1)||!lent){const q=toileBateau.getContext('2d');q.setTransform(1,0,0,1,0,0);q.clearRect(0,0,w*k,h*k);q.setTransform(k,0,0,k,0,0);toileBateau.r=Bateau3D.dessine(q,volume,160,220,T,{a:b.a,g:(b.gite||0)*.7+Math.sin(T*1.6)*.02+G.roulis,v:borne(b.v/125,0,1),vire:b.vire||0,marque:marqueIm,soir:borne((G.t/G.duree-.4)*2.2,0,1),houle:Math.sin(T*2.3)*1.8+Math.sin(T*3.7+1)})}
   sousLeBateau(toileBateau.r.flot,b.x-160,b.y+8-220-G.flot,T);
   g.drawImage(toileBateau,b.x-160,b.y+8-220-G.flot,w,h)}
  const r={cime:[toileBateau.r.cime[0]+b.x-160,toileBateau.r.cime[1]+b.y+8-220-G.flot]};
  const pose=borne((b.calme-2)/1.6,0,1),part=b.calme>0?0:1;G.mouette=mix(G.mouette||0,pose,1-Math.exp(-G.dt*(part?3:6)));
  if(G.mouette>.02){const k=G.mouette,mx=r.cime[0]+(1-k)*170,my=r.cime[1]-6-(1-k)*120;
   if(k>.95){g.save();g.translate(mx,my);g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,7,4.5,-.15,0,TAU);g.fill();g.beginPath();g.arc(6,-4+Math.sin(T*.9)*.6,3.2,0,TAU);g.fill();g.fillStyle='#9aa8b4';g.beginPath();g.ellipse(-2,-.5,5.5,2.4,-.15,0,TAU);g.fill();g.fillStyle='#40505c';g.beginPath();g.moveTo(-6,0);g.lineTo(-12,2);g.lineTo(-6,2);g.fill();g.fillStyle='#e8a22a';g.beginPath();g.moveTo(8.5,-4.5);g.lineTo(13,-3.4);g.lineTo(8.5,-2.6);g.fill();g.restore()}
   else{g.globalAlpha=borne(k*2,0,1);oiseau(mx,my,-1.2,.8,T*14);g.globalAlpha=1}}
 }
 if((b.charge||0)>.15){g.strokeStyle=b.charge>.9?'#ff8a4a':b.charge>.45?'#ffd45e':'rgba(235,252,255,.8)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.arc(b.x,b.y+28,26,Math.PI*.5-b.charge*1.15,Math.PI*.5+b.charge*1.15);g.stroke()}
 if(b.dash>0&&b.v>200){const ux=b.vx/b.v,uy=b.vy/b.v;g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2;for(let i=0;i<6;i++){const k=(T*3+i/6)%1,dec=(i-2.5)*22,px=b.x-ux*(40+k*130)-uy*dec,py=b.y-30-uy*(40+k*130)+ux*dec;g.globalAlpha=1-k;g.beginPath();g.moveTo(px,py);g.lineTo(px-ux*34,py-uy*34);g.stroke()}g.globalAlpha=1}
 for(const p of G.parts){const k=1-p.t/p.d;g.globalAlpha=k*(p.vent?.5:1);if(p.vent){g.strokeStyle='#fff';g.lineWidth=1.2;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-34,p.y+7);g.stroke()}else{g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r*k,0,TAU);g.fill()}}g.globalAlpha=1;
 /* les mouettes, au-dessus de tout */
 for(const o of G.bancs){if(o.n<=0||!vu(o.x,o.y,200))continue;for(let i=0;i<4;i++){const a=T*(.7+i*.09)+i*1.7+o.ph,r=46+i*15,x=o.x+Math.cos(a)*r,y=o.y-40+Math.sin(a)*r*.55;
   g.fillStyle='rgba(2,30,45,.2)';g.beginPath();g.ellipse(x+14,y+56,9,3,0,0,TAU);g.fill();oiseau(x,y,a+Math.PI,.85,T*7+i*2)}}
 for(const t of G.textes){g.globalAlpha=borne(2-t.v,0,1);texte(t.t,t.x,t.y-t.v*30,'600 17px EBG',t.c,'center',1)}g.globalAlpha=1;
 g.restore();
 const k=G.t/G.duree;
 rayons(T,borne((k-.4)*2.2,0,1));
 etalonnage(borne((k-.4)*2.2,0,1));
 if(G.mistral){g.fillStyle=`rgba(24,22,60,${borne((60-(G.duree-G.t))/60,0,1)*.45})`;g.fillRect(-LX(),0,cv.width/K,H)}

}
function texte(t,x,y,f,c,al_,ombre){g.font=f;g.textAlign=al_||'center';if(ombre){g.fillStyle='rgba(5,18,34,.65)';g.fillText(t,x+1,y+2)}g.fillStyle=c;g.fillText(t,x,y)}
function plaque(x,y,w,h,r,fond){g.fillStyle=fond||'rgba(9,27,46,.82)';g.beginPath();g.roundRect(x,y,w,h,r);g.fill();g.strokeStyle='#d9b978';g.lineWidth=1.2;g.beginPath();g.roundRect(x+2,y+2,w-4,h-4,Math.max(2,r-2));g.stroke()}
function bouton(t,x,y,w,h,f,or){plaque(x,y,w,h,h/2,or?'#e9c878':'rgba(9,27,46,.88)');texte(t,x+w/2,y+h/2+6,'600 17px EBG',or?'#1a2c42':'#fff5dc');boutons.push({x,y,w,h,f})}
const valeur=()=>G.or+G.cale.reduce((s,f)=>s+f.prix,0);
function hud(T){
 const b=G.b,reste=Math.max(0,G.duree-G.t);
 plaque(10,10,118,44,12);texte(valeur()+' €',69,31,'600 19px EBG','#ffe4a0');texte('cale '+G.cale.length+'/8',69,47,'italic 400 13px EBG','#cfe0ee');
 plaque(262,10,118,44,12);texte((reste/60|0)+':'+String(reste%60|0).padStart(2,'0'),321,31,'600 19px EBG',G.mistral?'#ff9d86':'#fff5dc');
 texte(G.mistral?'rentre vite':'avant le mistral',321,47,'italic 400 13px EBG','#cfe0ee');
 plaque(137,10,116,26,13,'#c4401d');texte('BÊTA EN COURS',195,28,'600 12px EBG','#fff');
 bouton('Quitter',10,62,82,32,()=>{ecran='titre';joy=null});
 /* la petite carte */
 const mx=318,my=64,mw=62,mh=mw*MH/MW;plaque(mx-3,my-3,mw+6,mh+6,8,'rgba(9,40,62,.7)');const e=mw/MW;
 for(const o of G.iles){if(o.roc)continue;g.fillStyle='#d8c8a4';g.beginPath();g.arc(mx+o.x*e,my+o.y*e,Math.max(1.5,o.r*e),0,TAU);g.fill()}
 for(const o of G.bancs)if(o.n>0){g.fillStyle=['#8fe8ff','#7dffb0','#ff9ad2'][o.z];g.fillRect(mx+o.x*e-1.5,my+o.y*e-1.5,3,3)}
 g.fillStyle='#ffd45e';g.fillRect(mx+PORT.x*e-4,my+PORT.y*e-2,8,4);g.fillStyle='#fff';g.beginPath();g.arc(mx+b.x*e,my+b.y*e,2.8,0,TAU);g.fill();
 /* flèche vers le port ou le banc le plus proche */
 const plein=G.cale.length>=8;let c=(G.mistral||plein)?PORT:null;if(!c){let d=1e9;for(const o of G.bancs)if(o.n>0){const q=Math.hypot(o.x-b.x,o.y-b.y);if(q<d){d=q;c=o}}}
 if(c){const sx=c.x-G.cx,sy=c.y-G.cy;if(sx<-20||sx>410||sy<0||sy>H){const a=Math.atan2(sy-H/2,sx-195),x=borne(195+Math.cos(a)*400,34,356),y=borne(H/2+Math.sin(a)*600,200,H-245);
   g.save();g.translate(x,y);plaque(-19,-19,38,38,19);g.rotate(a);g.fillStyle=c===PORT?'#ffd45e':'#bfefff';g.beginPath();g.moveTo(12,0);g.lineTo(-6,-8);g.lineTo(-2,0);g.lineTo(-6,8);g.fill();g.restore();texte(c===PORT?'Port':Math.round(Math.hypot(c.x-b.x,c.y-b.y)/10)+' m',x,y+35,'600 13px EBG','#fff','center',1)}}
 if(G.msgT>0){g.globalAlpha=borne(G.msgT,0,1);g.font='italic 400 16px EBG';const w=Math.min(290,g.measureText(G.msg).width+28);plaque(195-w/2,H-194,w,34,17);texte(G.msg,195,H-172,'italic 400 16px EBG','#fff5dc');g.globalAlpha=1}
 const o=bancProche();if(o){if(G.cale.length>=8)texte('Cale pleine : rentre vendre',195,H-100,'600 17px EBG','#ffe4a0','center',1);else bouton('Mouiller et pêcher · '+ZONES[o.z].nom,40,H-146,310,54,()=>commencerPeche(o),1)}
 /* coup de voile */
 const x=342,y=H-52;g.globalAlpha=b.rech>0?.45:1;plaque(x-30,y-30,60,60,30,b.dash>0?'#e9c878':undefined);texte('VOILE',x,y+5,'600 13px EBG',b.dash>0?'#1a2c42':'#fff5dc');g.globalAlpha=1;
 if(b.rech>0){g.strokeStyle='#e9c878';g.lineWidth=3;g.beginPath();g.arc(x,y,31,-Math.PI/2,-Math.PI/2+TAU*(1-b.rech/6));g.stroke()}
 boutons.push({x:x-34,y:y-34,w:68,h:68,f:()=>{if(b.rech<=0){b.dash=1.6;b.rech=6;const v=Math.max(b.v,330);b.vx=Math.sin(b.a)*v;b.vy=-Math.cos(b.a)*v;vibre(30);gerbe(b.x,b.y,20);plouf(.25)}}});
 if(joy){g.fillStyle='rgba(255,255,255,.12)';g.strokeStyle='rgba(255,245,220,.6)';g.lineWidth=1.5;g.beginPath();g.arc(joy.x0,joy.y0,54,0,TAU);g.fill();g.stroke();g.fillStyle='rgba(233,200,120,.9)';g.beginPath();g.arc(joy.x,joy.y,22,0,TAU);g.fill()}
}

/* ---------- la pêche, sous l'eau ---------- */
let P=null;
const SURF=()=>H*.3;
function commencerPeche(o){
 joy=null;appui=false;ecran='peche';G.b.v=G.b.vx=G.b.vy=G.b.z=G.b.vz=G.b.charge=0;plouf(.3);
 const tire=()=>{const l=ZONES[o.z].l,w=l.map(i=>F[i].w+.6),s=w.reduce((a,b)=>a+b);let n=al()*s;for(let i=0;i<l.length;i++)if((n-=w[i])<0)return l[i];return l[0]};
 const liste=Array.from({length:6},tire);if(o.z===2&&al()<.3)liste[0]=9;
 P={banc:o,etat:'leurre',hx:195,hy:SURF()+120,cible:{x:195,y:SURF()+150},t:0,
  poissons:liste.map((id,i)=>{const f=F[id],cm=Math.round(U(f.cm[0],f.cm[1]));return{id,cm,long:borne(34+cm*.85,44,170),x:U(30,360),y:SURF()+90+(H-SURF()-170)*((i+al())/6),s:al()<.5?1:-1,v:U(18,46),ph:al()*9,interet:0,peur:0}}),
  bulles:Array.from({length:30},()=>({x:al()*390,y:al()*H,r:U(1,3.5),v:U(15,45)}))};
}
function toucherPeche(p){
 if(!P)return;P.cible={x:p.x,y:p.y};
 if(P.etat==='touche'){P.etat='combat';const f=P.f,s=F[f.id].force;P.dist=1;P.tension=.35;P.endu=1;P.rush=0;P.prochainRush=U(.8,1.6);P.force=s;P.mou=0;P.dir=0;P.saut=0;vibre([30,30,90]);note(330,.25,'sawtooth',.12,660);gerbe2(f.x,f.y,14)}
}
const gerbe2=(x,y,n)=>{for(let i=0;i<n;i++)P.bulles.push({x:x+U(-20,20),y:y+U(-15,15),r:U(1.5,4),v:U(40,100),une:1})};
function quitterPeche(){ecran='mer';P=null;appui=false}
function majPeche(dt){
 P.t+=dt;const T=P.t,bas=H-55;G.t+=dt*.5; /* le jour passe aussi pendant la pêche */
 if(G.duree-G.t<=0){fin(false);return}
 for(const b of P.bulles){b.y-=b.v*dt;if(b.y<SURF()){if(b.une)b.mort=1;else b.y=H}}P.bulles=P.bulles.filter(b=>!b.mort);
 if(P.etat==='leurre'||P.etat==='touche'){
  const px=P.hx,py=P.hy;P.hx=mix(P.hx,borne(P.cible.x,20,370),dt*3.4);P.hy=mix(P.hy,borne(P.cible.y-46,SURF()+30,bas),dt*3.4);
  P.vit=mix(P.vit||0,Math.hypot(P.hx-px,P.hy-py)/dt,dt*5);
  for(const f of P.poissons){
   if(f===P.f&&P.etat==='touche')continue;
   const dx=P.hx-f.x,dy=P.hy-f.y,d=Math.hypot(dx,dy);f.peur=Math.max(0,f.peur-dt);
   if(d<70&&P.vit>330&&f.peur<=0){f.peur=1.4;f.s=dx>0?-1:1;f.interet=0;gerbe2(f.x,f.y,4)}
   const chasse=P.etat==='leurre'&&f.peur<=0&&d<130&&(dx*f.s>0||d<55);
   if(chasse){f.interet+=dt*(P.vit>12&&P.vit<200?.85:.22)*(1.25-F[f.id].force*.6);f.s=dx>0?1:-1;const bouche=f.x+f.s*f.long*.42,ex=P.hx-bouche;f.x+=borne(ex,-1,1)*f.v*.9*dt;f.y+=borne(dy,-1,1)*f.v*.7*dt;
     if(f.interet>1&&Math.hypot(P.hx-bouche,dy)<26){P.etat='touche';P.f=f;P.fenetre=1.0-F[f.id].force*.35;vibre(70);note(1180,.12,'square',.14);note(1560,.18,'square',.12,0,.09)}}
   else{f.interet=Math.max(0,f.interet-dt*.5);f.x+=f.s*f.v*(f.peur>0?4.5:1)*dt;f.y+=Math.sin(T*1.3+f.ph)*7*dt}
   if(f.x<-60){f.x=-60;f.s=1}if(f.x>450){f.x=450;f.s=-1}f.y=borne(f.y,SURF()+55,bas)}
  if(P.etat==='touche'){P.fenetre-=dt;if(P.fenetre<=0){const f=P.f;f.peur=2;f.interet=0;f.s*=-1;P.f=null;P.etat='leurre';G.serie=0;P.mot={t:'Trop tard, il a recraché',v:1.6}}}
 }else if(P.etat==='combat'){
  const f=P.f,s=P.force;P.prochainRush-=dt;P.rush=Math.max(0,P.rush-dt);
  if(P.prochainRush<=0){P.rush=U(.8,1.3+s*.6);P.prochainRush=P.rush+U(.8,2.2-s*.8);P.dir=al()<.5?-1:1;P.saut=(s>.25&&al()<.3+s*.2)?P.rush:0;vibre(P.saut?[60,40,60]:50);if(P.saut)plouf(.45);else note(200,.3,'sawtooth',.07,120)}
  if(P.saut)P.saut=Math.max(0,P.saut-dt);
  const mouline=appui,contre=appui&&P.rush>0&&!P.saut&&((doigtX-195)*P.dir<-35);
  let dT=0;
  if(P.saut>0)dT=mouline?.75:-.3;
  else if(P.rush>0)dT=mouline?(contre?.06+s*.08:.34+s*.4):-.22+s*.16;
  else dT=mouline?.1+s*.12:-.5;
  P.tension=borne(P.tension+dT*dt,0,1);
  if(mouline&&P.saut<=0){P.dist-=dt*(P.rush>0?(contre?.07:.015):.2-s*.11)*(1+(1-P.endu)*.5);if((P.clic=(P.clic||0)+dt)>.09){P.clic=0;note(1900+P.tension*900,.025,'square',.035)}}
  else if(P.rush>0)P.dist+=dt*s*.07;
  if(P.rush>0)P.endu=Math.max(0,P.endu-dt*(contre?.2:.07));
  P.mou=P.tension<.04?P.mou+dt:0;P.dist=borne(P.dist,0,1.15);
  const tx=195+(P.rush>0?P.dir*135:Math.sin(T*1.8)*55),ty=P.saut>0?SURF()-70*Math.sin(Math.min(1,P.saut)*Math.PI):SURF()+55+P.dist*(H-SURF()-190)+Math.sin(T*3)*14;
  const ax=f.x;f.x=mix(f.x,tx,dt*(P.rush>0?3.4:1.6));f.y=mix(f.y,ty,dt*2.6);if(Math.abs(f.x-ax)>.3)f.s=f.x>ax?1:-1;
  for(const o of P.poissons)if(o!==f){o.x+=o.s*o.v*2*dt;if(o.x<-90||o.x>480)o.s*=-1}
  if(al()<dt*14)gerbe2(f.x-f.s*f.long*.4,f.y,1);
  if(P.tension>=1)perdu('La ligne a cassé !');else if(P.mou>1.6)perdu('Trop de mou, il s’est décroché');else if(P.dist<=0)pris();
 }
 if(P&&P.mot){P.mot.v-=dt;if(P.mot.v<=0)P.mot=null}
}
function perdu(m){const f=P.f;P.poissons.splice(P.poissons.indexOf(f),1);P.f=null;P.etat='leurre';G.serie=0;P.mot={t:m,v:2};vibre(200);note(220,.5,'sawtooth',.14,70)}
function pris(){const f=P.f,p=F[f.id];G.serie++;const bonus=1+Math.min(4,G.serie-1)*.25,taille=.7+.6*(f.cm-p.cm[0])/(p.cm[1]-p.cm[0]||1),prix=Math.max(1,Math.round(p.prix*taille*bonus));
 G.cale.push({id:f.id,cm:f.cm,prix});P.poissons.splice(P.poissons.indexOf(f),1);P.prise={id:f.id,cm:f.cm,prix,bonus,t:0};P.etat='prise';P.f=null;P.banc.n--;gagne(p.rar);vibre([50,50,50,50,150]);plouf(.5)}
function apres(){if(P.banc.n<=0){const o=P.banc,z=o.z;setTimeout(()=>{if(!G)return;let x,y,k=0;do{x=U(150,MW-150);y=z===0?U(3500,4800):z===1?U(1700,3300):U(300,1500);k++}while(k<30&&G.iles.some(i=>Math.hypot(x-i.x,y-i.y)<i.r+100));Object.assign(o,nouveauBanc(x,y,z))},20000);quitterPeche();dire('Le banc a filé. Cherche le suivant',3)}
 else if(G.cale.length>=8){quitterPeche();dire('Cale pleine : rentre au port',4)}else{P.etat='leurre';P.prise=null}}
function peche(){
 const T=P.t,S=SURF(),z=P.banc.z,f=P.f;
 const ciel=g.createLinearGradient(0,0,0,S);ciel.addColorStop(0,G.mistral?'#3a3c68':['#5fb4e0','#4aa0d8','#3a6cb4'][z]);ciel.addColorStop(1,G.mistral?'#c58a90':'#f6e3bd');g.fillStyle=ciel;g.fillRect(-LX(),0,cv.width/K,S);
 g.fillStyle='rgba(255,246,215,.95)';g.beginPath();g.arc(320,S*.42,20,0,TAU);g.fill();
 g.fillStyle='#8fa6b4';g.beginPath();g.moveTo(-LX(),S);[[0,.72],[45,.55],[90,.78],[150,.92],[260,.86],[310,.66],[350,.74],[390,.6]].forEach(([x,y])=>g.lineTo(x,S*y));g.lineTo(cv.width/K,S);g.fill();
 const e=g.createLinearGradient(0,S,0,H);e.addColorStop(0,['#37b8c0','#1f98b4','#1668a0'][z]);e.addColorStop(.5,['#14688a','#0f527c','#0a3466'][z]);e.addColorStop(1,'#061a36');g.fillStyle=e;g.fillRect(-LX(),S,cv.width/K,H-S);
 g.globalCompositeOperation='screen';for(let i=0;i<6;i++){const x=i*80+Math.sin(T*.5+i*2)*30-40,r=g.createLinearGradient(0,S,0,H*.85);r.addColorStop(0,'rgba(180,240,230,.2)');r.addColorStop(1,'rgba(180,240,230,0)');g.fillStyle=r;g.beginPath();g.moveTo(x,S);g.lineTo(x+28,S);g.lineTo(x+120,H);g.lineTo(x+40,H);g.fill()}g.globalCompositeOperation='source-over';
 /* le fond */
 g.fillStyle=['#173f52','#0f3048','#09203c'][z];g.beginPath();g.moveTo(-LX(),H);for(let x=-20;x<=cv.width/K+20;x+=30)g.lineTo(x,H-40-Math.sin(x*.031+z*2)*18-Math.sin(x*.011)*14);g.lineTo(cv.width/K,H);g.fill();
 for(let i=0;i<14;i++){const x=i*31-6,h=26+(i*37%55);g.strokeStyle=i%2?'#1f6a58':'#2a7d5a';g.lineWidth=4;g.lineCap='round';g.beginPath();g.moveTo(x,H-28);g.quadraticCurveTo(x+Math.sin(T*1.4+i)*16,H-28-h*.6,x+Math.sin(T*1.4+i+1)*22,H-28-h);g.stroke()}
 /* la surface et la barque */
 g.strokeStyle='rgba(235,255,255,.8)';g.lineWidth=2;g.beginPath();for(let x=-LX();x<=cv.width/K;x+=8)g.lineTo(x,S+Math.sin(x*.05+T*2)*3+Math.sin(x*.13-T*3)*1.5);g.stroke();
 const l=monBateau&&monBateau.modele&&monBateau.modele!=='pointu'?138:158,ech=l/350,bx=92,by=S+Math.sin(T*1.6)*3,pench=Math.sin(T*1.3)*.02+(P.etat==='combat'?.04+P.tension*.05:0);
 monPointu(bx,by,l,1,pench);
 const pose=(dx,dy)=>{const x=dx*ech,y=dy*ech;return[bx+x*Math.cos(pench)-y*Math.sin(pench),by+x*Math.sin(pench)+y*Math.cos(pench)]};
 const plie=P.etat==='combat'?P.tension*30:0,n=pose(70,-48),m=pose(108,-92),tipx=m[0]+66,tipy=Math.max(48,m[1]-62+plie);
 g.lineCap='round';g.strokeStyle='#4a2f18';g.lineWidth=3;g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(m[0],m[1]);g.quadraticCurveTo(m[0]+32,m[1]-50,tipx,tipy);g.stroke();
 g.strokeStyle='#b98658';g.lineWidth=7;g.beginPath();g.moveTo(n[0],n[1]);g.lineTo(n[0]+(m[0]-n[0])*.55,n[1]+(m[1]-n[1])*.55);g.stroke();
 /* les poissons */
 for(const o of P.poissons){if(o===f&&P.etat==='combat')continue;Poissons.nage(g,o.id,o.x,o.y,o.long,o.s,0,T+o.ph,{k:1.3,vif:o.peur>0?2.4:1});
   if(o.interet>.1&&P.etat!=='combat'){g.strokeStyle='#ffe089';g.lineWidth=3;g.beginPath();g.arc(o.x,o.y-o.long*.3-10,8,-Math.PI/2,-Math.PI/2+TAU*Math.min(1,o.interet));g.stroke()}}
 /* la ligne */
 let hx=P.hx,hy=P.hy;if(f){hx=f.x+f.s*f.long*.45;hy=f.y}
 const tend=P.etat==='combat'?P.tension:0;g.strokeStyle=tend>.8?'#ff7a64':tend>.6?'#ffd45e':'rgba(255,255,255,.85)';g.lineWidth=1.3;g.beginPath();g.moveTo(tipx,tipy);g.quadraticCurveTo((tipx+hx)/2,(tipy+hy)/2+(tend<.15&&f?50:8),hx,hy);g.stroke();
 if(P.etat==='combat')Poissons.nage(g,f.id,f.x,f.y,f.long,f.s,P.saut>0?-f.s*.5:Math.sin(T*9)*.08,T,{k:1.6,vif:P.rush>0?2.8:1.6});
 else if(P.etat!=='prise'){const r=g.createRadialGradient(P.hx,P.hy,0,P.hx,P.hy,26);r.addColorStop(0,'rgba(255,230,150,.7)');r.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=r;g.fillRect(P.hx-26,P.hy-26,52,52);
   g.fillStyle='#e9573f';g.beginPath();g.ellipse(P.hx,P.hy,5,9,Math.sin(T*5)*.3,0,TAU);g.fill();g.strokeStyle='#eee';g.lineWidth=1.8;g.beginPath();g.arc(P.hx,P.hy+12,5,0,Math.PI*1.2);g.stroke()}
 for(const b of P.bulles){g.strokeStyle='rgba(220,250,255,.4)';g.lineWidth=1;g.beginPath();g.arc(b.x+Math.sin(T*2+b.y*.05)*3,b.y,b.r,0,TAU);g.stroke()}
}
function hudPeche(){
 const S=SURF(),f=P.f;
 plaque(10,10,118,40,12);texte(valeur()+' €',69,36,'600 18px EBG','#ffe4a0');
 plaque(262,10,118,40,12);texte('cale '+G.cale.length+'/8',321,36,'600 17px EBG','#fff5dc');
 if(G.serie>1)texte('Série ×'+G.serie,195,36,'600 18px EBG','#ffe4a0','center',1);
 if(P.etat==='leurre'){bouton('Lever l’ancre',125,H-58,140,42,quitterPeche);
   if(P.t<9){texte('Glisse ton doigt : le leurre le suit',195,S+30,'italic 400 17px EBG','#fff','center',1);texte('Remue-le doucement devant un poisson',195,S+52,'italic 400 17px EBG','#fff','center',1)}}
 if(P.etat==='touche'){const k=1+Math.sin(P.t*30)*.08;g.save();g.translate(195,H*.5);g.scale(k,k);plaque(-92,-36,184,72,36,'#e9573f');texte('FERRE !',0,12,'600 36px EBG','#fff');g.restore();texte('Touche l’écran',195,H*.5+62,'italic 400 16px EBG','#fff','center',1)}
 if(P.etat==='combat'){
  const t=P.tension,y=H-118;plaque(20,y,350,96,18);
  texte('Tension',38,y+22,'italic 400 14px EBG','#cfe0ee','left');g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.roundRect(38,y+28,314,14,7);g.fill();g.fillStyle=t>.8?'#ff6a52':t>.6?'#ffc84a':'#5fd89a';g.beginPath();g.roundRect(38,y+28,Math.max(14,314*t),14,7);g.fill();
  texte('Distance',38,y+62,'italic 400 14px EBG','#cfe0ee','left');g.fillStyle='rgba(255,255,255,.14)';g.beginPath();g.roundRect(38,y+68,314,9,4);g.fill();g.fillStyle='#e9c878';g.beginPath();g.roundRect(38,y+68,Math.max(9,314*(1-Math.min(1,P.dist))),9,4);g.fill();
  let m='Maintiens pour mouliner',c='#fff';if(P.saut>0){m='IL SAUTE : LÂCHE !';c='#ff9d86'}else if(P.rush>0){m=P.dir>0?'◀ TIRE À GAUCHE':'TIRE À DROITE ▶';c='#ffe089'}else if(t>.75){m='Relâche un peu';c='#ffc84a'}
  texte(m,195,S+40,'600 '+(P.rush>0||P.saut>0?26:19)+'px EBG',c,'center',1);texte(F[f.id].rar>=3?'Quelque chose d’énorme…':'Ça tire !',195,y-12,'italic 400 15px EBG','#e8f4ff','center',1)}
 if(P.etat==='prise'){const q=P.prise,p=F[q.id];q.t+=1/60;const k=Math.min(1,q.t*3.5),rc=['#cfe0ee','#8fe6a8','#7cc4ff','#d79bff','#ffd45e'][p.rar];
  g.fillStyle=`rgba(3,12,26,${.72*k})`;g.fillRect(-LX(),0,cv.width/K,H);g.save();g.translate(195,H*.34);
  for(let i=0;i<14;i++){g.rotate(TAU/14);g.fillStyle=rc;g.globalAlpha=.1*k;g.beginPath();g.moveTo(0,0);g.lineTo(230,-26+Math.sin(q.t)*4);g.lineTo(230,26);g.fill()}g.restore();g.globalAlpha=1;
  Poissons.nage(g,q.id,195,H*.34,Math.min(290,140+q.cm)*(.6+.4*k),1,Math.sin(q.t*2)*.05,q.t,{k:3});
  texte(Poissons.RARETES[p.rar].toUpperCase(),195,H*.52,'600 14px EBG',rc);texte(p.n,195,H*.52+38,'600 '+(p.n.length>18?25:32)+'px EBG','#fff8e8');texte(p.mot,195,H*.52+64,'italic 400 16px EBG','#cfe0ee');
  texte(q.cm+' cm  ·  '+q.prix+' €'+(q.bonus>1?'  (série ×'+q.bonus+')':''),195,H*.52+100,'600 19px EBG','#ffe4a0');
  if(q.t>.6)bouton('Continuer',115,H*.52+128,160,50,apres,1)}
 if(P.mot){g.globalAlpha=borne(P.mot.v,0,1);texte(P.mot.t,195,H*.5,'600 20px EBG','#ffd0c4','center',1);g.globalAlpha=1}
}

/* ---------- départ, retour ---------- */
let bilan=null;
function fin(rentre,naufrage){
 const brut=valeur(),total=rentre?brut:Math.round(brut/2),nouveau=total>record;if(nouveau){record=total;try{localStorage.setItem('bd_sortie_record',total)}catch(e){}}
 bilan={rentre,naufrage,total,nouveau,cale:G.cale.slice(),t:0};ecran='bilan';joy=null;P=null;rentre?gagne(3):note(200,.9,'sawtooth',.14,60);
}
function partir(){nouvelleSortie();ecran='mer';mouette()}
function titre(T){
 eau(0,T*14+900,T);const v=g.createLinearGradient(0,0,0,H);v.addColorStop(0,'rgba(4,20,40,.75)');v.addColorStop(.45,'rgba(4,20,40,.1)');v.addColorStop(1,'rgba(4,20,40,.85)');g.fillStyle=v;g.fillRect(-LX(),0,cv.width/K,H);
 monPointu(195+Math.sin(T*.6)*10,H*.53+Math.sin(T*1.4)*3,215,1,Math.sin(T*1.1)*.015);
 for(let i=0;i<3;i++){const a=T*.6+i*2.1;oiseau(195+Math.cos(a)*(100+i*20),H*.4+Math.sin(a)*70,a+Math.PI,1,T*7+i)}
 plaque(118,H*.11-24,154,30,15,'#c4401d');texte('BÊTA EN COURS',195,H*.11-4,'600 14px EBG','#fff');texte('La Grande Sortie',195,H*.11+44,'600 40px EBG','#fff8e8','center',1);
 ['Vire serré pour déraper et filer','Suis les mouettes, mouille, pêche','Rentre vendre avant le mistral'].forEach((t,i)=>texte(t,195,H*.61+i*27,'italic 400 18px EBG','#e6f2fb','center',1));
 bouton('Prendre la mer',85,H-152,220,54,partir,1);bouton('Retour à la Rade',105,H-88,180,40,rentrerRade);
 texte('Essai : rien n’est gagné ni perdu',195,H*.61+84,'italic 400 15px EBG','#ffd9a0','center',1);if(record)texte('Ton record d’essai : '+record+' €',195,H-24,'600 14px EBG','#ffe4a0','center',1)
}
function ecranBilan(T,dt){
 bilan.t+=dt;eau(0,T*10,T);g.fillStyle='rgba(4,16,34,.82)';g.fillRect(-LX(),0,cv.width/K,H);
 texte(bilan.rentre?'Retour au port':bilan.naufrage?'Naufrage !':'Le mistral t’a eu',195,62,'600 34px EBG','#fff8e8');
 texte(bilan.rentre?'Bêta : rien n’est ajouté à ta bourse':'Remorqué : la moitié du score est perdue',195,90,'italic 400 17px EBG','#cfe0ee');
 bilan.cale.slice(0,8).forEach((f,i)=>{if(bilan.t<i*.18)return;const x=104+(i%2)*182,y=140+(i>>1)*Math.min(78,(H-360)/4);Poissons.nage(g,f.id,x,y,Math.min(105,45+f.cm*.6),1,0,T+i,{k:1.5});texte(f.prix+' €',x,y+34,'600 15px EBG','#ffe4a0')});
 if(!bilan.cale.length)texte('Cale vide cette fois',195,H*.4,'italic 400 19px EBG','#cfe0ee');
 const n=Math.round(bilan.total*Math.min(1,bilan.t/1.6));texte(n+' €',195,H-182,'600 52px EBG','#ffe4a0');if(bilan.nouveau&&bilan.t>1.6)texte('NOUVEAU RECORD',195,H-154,'600 15px EBG','#8fe6a8');
 if(bilan.t>1){bouton('Repartir en mer',85,H-136,220,54,partir,1);bouton('Retour à la Rade',105,H-70,180,40,rentrerRade)}
}
let avant=0,temps=0;
function boucle(ms){
 const dt=Math.min(.05,(ms-avant)/1000||.016);avant=ms;temps+=dt;boutons=[];
 duree=duree*.95+dt*1000*.05;if(!lent&&duree>24&&temps>3){lent=true;taille()}
 g.setTransform(K,0,0,K,LX()*K,0);
 if(ecran==='titre')titre(temps);
 else if(ecran==='mer'){majMer(dt);if(ecran==='mer'){G.msgT-=dt;G.secousse=Math.max(0,G.secousse-dt);for(const s of G.sillage)s.t+=dt;G.sillage=G.sillage.filter(s=>s.t<VIE);for(const p of G.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt}G.parts=G.parts.filter(p=>p.t<p.d);for(const t of G.textes)t.v+=dt;G.textes=G.textes.filter(t=>t.v<2);mer(temps);hud(temps)}}
 else if(ecran==='peche'){majPeche(dt);if(ecran==='peche'){peche();hudPeche()}}
 else ecranBilan(temps,dt);
 if(houle)houle.gain.value=muet?0:(ecran==='peche'?.12:G&&G.mistral?.7:.28)*(1+Math.sin(temps*.7)*.3);
 requestAnimationFrame(boucle);
}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
function rentrerRade(){location.href='hub.html'}
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
(async()=>{
 await Promise.all(['600 20px EBG','italic 400 20px EBG','700 14px Oswald'].map(f=>document.fonts.load(f))).catch(()=>{});
 let meta=null,uid=null;
 if(window.supabase){
  const sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
  const ses=(await sb.auth.getSession()).data.session;if(!ses){location.replace('index.html');return}
  uid=ses.user.id;meta=ses.user.user_metadata||{};
  try{const u=await Promise.race([sb.auth.getUser(),new Promise(o=>setTimeout(()=>o(null),4000))]);if(u&&u.data&&u.data.user)meta=u.data.user.user_metadata||meta}catch(e){}
  if(!(meta.avatar&&meta.avatar.v2)){location.replace('creation.html');return}
 }
 monAvatar=meta&&meta.avatar?meta.avatar.v2:(lire('bd_avatar')||{}).v2||null;
 const jeu=[meta&&meta.jeu,uid&&lire('bd_jeu_'+uid)].filter(Boolean).sort((a,b)=>(b.maj||0)-(a.maj||0))[0];
 monBateau=jeu&&jeu.bateau&&jeu.bateau.c||lire('bd_hub_bateau');
 preparerBateau();requestAnimationFrame(boucle);
 try{await Pecheur.pret();marin={k:.25,im:Pecheur.etapes({type:'creer',choix:Pecheur.normal(monAvatar||{}),s:Math.max(.2,K*.62*.25),lum:'jour',seul:true,vite:true})[0].faire()};
  mains=[0,1].map(i=>{const{m,b}=Pecheur.MAIN[i];return[m[0]+Math.sin(b)*13,m[1]+Math.cos(b)*13]});preparerBateau()}catch(e){console.error(e)}
})();
