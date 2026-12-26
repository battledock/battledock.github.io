/* Le Dock Central : le phare, en plein jour. Décor dessiné et animé ici, propre à hub.html. */
(function(){
const cv=document.getElementById('scene'),sortie=cv.getContext('2d');
/* le marin a son calque à lui, à la pleine finesse de l'écran : le décor peut rester plus léger */
const calque=document.getElementById('marin'),net=calque.getContext('2d');let F=2,trace=null;
let W=390,Wv=390,H=760,K=1,D=2,hz=360,pied=480;   /* Wv : la largeur que le menu ne couvre pas */
let x=sortie;   /* le pinceau du moment */
let av=null;try{av=JSON.parse(localStorage.getItem('bd_avatar'))}catch(e){}
let graine=7;const alea=()=>(graine=(graine*16807)%2147483647)/2147483647;
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*D*K);c.height=Math.ceil(h*D*K);const g=c.getContext('2d');g.setTransform(D*K,0,0,D*K,0,0);return[c,g]};
const peint=f=>{const[c,g]=toile(W,H),a=x;x=g;f();x=a;return c};
const G=(x0,y0,x1,y1,...a)=>{const g=x.createLinearGradient(x0,y0,x1,y1);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g};
const R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
const P=(f,...p)=>{x.fillStyle=f;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.fill()};
const O=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const E=(a,b,rx,ry,f)=>{x.fillStyle=f;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill()};
const S=(f,w,a,b,c,d)=>{x.strokeStyle=f;x.lineWidth=w;x.lineCap='round';x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
function L(a,b,r,rvb,op){const d=x.createRadialGradient(a,b,0,a,b,r);d.addColorStop(0,'rgba('+rvb+','+op+')');d.addColorStop(.3,'rgba('+rvb+','+op*.46+')');d.addColorStop(.55,'rgba('+rvb+','+op*.18+')');d.addColorStop(.78,'rgba('+rvb+','+op*.05+')');d.addColorStop(1,'rgba('+rvb+',0)');R(a-r,b-r,r*2,r*2,d)}
let ciel_,terre,quai,grain,nuages=[],sauts=[];
let montre=null,attendu=null;
/* le marin : peint à la taille de l'écran, puis déplacé au doigt */
let cle='',pos=null,cible=null,marque=null,pas=0,sens=1;
const taillePerso=()=>Math.min(.46,(pied-150)/560);
function habiller(){const v=av&&av.v2;if(!v)return;const k=taillePerso(),s=Math.min(1.6,k*F*K),lum='jour',c=JSON.stringify(v)+s.toFixed(2)+lum;
  if(c===cle)return;cle=c;Marin.pret().then(()=>{if(cle!==c)return;if(attendu)attendu.annuler();const n=Marin.creer(v,s,lum,{sm:Math.min(1.15,s),pret:()=>{if(cle!==c)return;if(montre&&montre!==n)montre.liberer();montre=n}});attendu=n})}

const phare=()=>({x:Wv-94,y:hz+12});
function preparer(){
  graine=7;D=Math.min(1.75,window.devicePixelRatio||1);
  ciel_=peint(()=>{R(0,0,W,hz,G(0,0,0,hz,'#1f6cb8','#4d9bda','#96cdee','#e4f3f0'));
    const sy=Math.max(116,hz-188);L(92,sy,190,'255,246,214',.75);O(92,sy,23,'#fffbea');   /* le soleil reste sous le bandeau */
    R(0,hz,W,H-hz,G(0,hz,0,pied+60,'#86c9d4','#2f90b0','#14597f'));});
  terre=peint(()=>{
    /* les calanques au loin : calcaire clair et pins */
    P('#9dbccd',0,hz,0,hz-32,34,hz-52,62,hz-40,108,hz-22,150,hz-28,186,hz-8,214,hz);
    P('#bcd2da',34,hz-52,62,hz-40,44,hz-20,26,hz-30);P('#7ea6b8',0,hz,0,hz-16,40,hz-26,80,hz-8,122,hz-11,150,hz);
    for(let i=0;i<26;i++){const a=alea()*110,b=hz-3-alea()*9;E(a,b,2+alea()*3,1.6+alea()*2,'#4f8a86')}
    R(0,hz-1,W,2,'rgba(240,250,250,.7)');
    /* la houle : des traits clairs et sombres, plus larges de près */
    for(let i=0;i<220;i++){const q=alea(),y=hz+3+q*q*(H-hz),w=8+q*66*alea();R(alea()*(W+w)-w,y,w,.6+q,alea()<.5?'rgba(226,248,250,.17)':'rgba(8,52,86,.2)')}});
  quai=peint(()=>{
    const{x:fx,y:fy}=phare(),bg=[-30,pied+46],bd=[Wv+30,pied+34];
    /* l'ombre sur l'eau et le flanc de pierre de la jetée */
    P('rgba(6,40,66,.32)',fx-13,fy,fx+13,fy,Wv+70,pied+52,Wv+70,H,-70,H,-70,pied+74);
    P(G(0,fy,0,pied+70,'#8d7a68','#5c4a3e'),fx-14,fy,fx+14,fy,bd[0]+12,bd[1]+14,Wv+30,H,-30,H,bg[0]-14,bg[1]+16);
    P(G(0,fy,0,pied+50,'#d9d2c4','#e4cba2','#c79c6c'),fx-13,fy,fx+13,fy,...bd,...bg);
    S('#fff6e2',1.6,fx-13,fy,...bg);S('#fff0d6',1.2,fx+13,fy,...bd);
    /* les planches, de plus en plus larges en venant vers nous */
    for(let i=1;i<17;i++){const u=Math.pow(i/17,1.9),a=fx-13+u*(bg[0]-fx+13),b=fy+u*(bg[1]-fy),c=fx+13+u*(bd[0]-fx-13),d=fy+u*(bd[1]-fy);
      S('rgba(108,72,44,.5)',.5+u*1.7,a,b,c,d);S('rgba(255,244,220,.45)',.4+u,a,b+1+u*2,c,d+1+u*2);
      for(let j=0;j<5;j++){const q=alea();R(a+(c-a)*q,b+(d-b)*q+2+u*4,2+u*12,.7+u,'rgba(120,80,48,.3)')}}
    P(G(0,pied+36,0,H,'#9a744f','#4f392b'),...bg,...bd,Wv+30,H,-30,H);S('#f0d8ae',2.2,...bg,...bd);
    /* les lampadaires, éteints */
    for(const u of[.1,.27,.55]){const a=fx-13+u*(bg[0]-fx+13),b=fy+u*(bg[1]-fy),h=16+u*128,w=1+u*4.2;
      P('rgba(70,42,24,.22)',a,b-w,a+h*.55,b+h*.06,a+h*.55,b+h*.06+w,a,b+w);
      S('#223c52',w,a,b,a,b-h);S('rgba(190,220,240,.5)',w*.25,a-w*.25,b,a-w*.25,b-h);
      R(a-w*1.3,b-h-w*2.6,w*2.6,w*2.8,'#e8f6f8');R(a-w*1.3,b-h-w*2.6,w*.8,w*2.8,'#fff');P('#223c52',a-w*1.9,b-h-w*2.4,a,b-h-w*4.2,a+w*1.9,b-h-w*2.4);R(a-w*1.6,b-h,w*3.2,w*.9,'#223c52')}
    /* le phare sur ses rochers */
    for(let i=0;i<34;i++){const a=fx-34+alea()*68,b=fy-3+alea()*11,r=4+alea()*7;E(a,b,r,r*.55,alea()<.5?'#b3a797':'#8c8076');E(a-1,b-r*.22,r*.6,r*.25,'rgba(255,250,238,.55)')}
    R(fx-19,fy-10,38,8,'#cfc4b2');R(fx-19,fy-10,38,2,'#f4ecdc');
    const corps=()=>{x.beginPath();x.moveTo(fx-15,fy-10);x.lineTo(fx-8.5,fy-118);x.lineTo(fx+8.5,fy-118);x.lineTo(fx+15,fy-10);x.closePath()};
    x.save();corps();x.clip();R(fx-16,fy-120,32,112,'#fbf8f0');for(const[a,h]of[[-48,22],[-94,22]])R(fx-16,fy+a,32,h,'#d5473f');
    R(fx-16,fy-120,32,112,G(fx-15,0,fx+15,0,'rgba(255,250,225,.25)','rgba(255,250,225,0)','rgba(20,50,90,.38)'));x.restore();
    RR(fx-4,fy-24,8,14,4,'#27425e');R(fx-2,fy-66,4,8,'#27425e');R(fx-2,fy-104,4,7,'#27425e');
    R(fx-13,fy-123,26,5,'#27425e');for(let a=-12;a<=12;a+=4)R(fx+a-.4,fy-128,.8,5,'#27425e');R(fx-13,fy-129,26,1.2,'#27425e');
    R(fx-7,fy-140,14,17,'#bfe4ee');R(fx-7,fy-140,4,17,'#eefbff');R(fx-.7,fy-140,1.4,17,'#27425e');
    P('#d5473f',fx-11,fy-140,fx,fy-153,fx+11,fy-140);P('#f06a58',fx-11,fy-140,fx,fy-153,fx-2,fy-140);S('#27425e',1.2,fx,fy-153,fx,fy-160);
    /* les bittes et le cordage, au bord */
    for(const[a,b]of[[30,pied+40],[Wv-24,pied+31]]){E(a+9,b+2,15,3.5,'rgba(70,42,24,.3)');RR(a-7,b-19,14,21,3,'#2c4a60');E(a,b-19,10,4.6,'#46708c');R(a-7,b-17,2.5,18,'rgba(220,244,255,.45)');for(let j=0;j<4;j++)E(a,b-10+j*3,9,1.9,j%2?'#e8cf9c':'#c8a56e')}
  });
  grain=peint(()=>{R(0,0,W,170,G(0,0,0,170,'rgba(6,34,66,.46)','rgba(6,34,66,0)'))});   /* le titre reste lisible */
  nuages=[[20,hz-262,150,.9,3.2],[210,hz-208,118,.8,2.2],[330,hz-288,96,.7,4],[120,hz-92,84,.55,1.4]].map(([a,y,w,op,v])=>{const[c,g]=toile(w*1.5,w*.6),b=x;x=g;
    for(let i=0;i<16;i++){const u=alea(),cx=w*.75+(u-.5)*w,r=w*(.07+alea()*.11)*(1-Math.abs(u-.5)),cy=w*.4-r*.45+(alea()-.5)*w*.03;E(cx,cy,r*1.5,r*.8,G(0,cy-r,0,cy+r,'#ffffff','#c4e0f2'))}
    x=b;return{c,x:a*W/390,y,w:w*1.5,h:w*.6,op,v}});
}
function RR(a,b,w,h,r,f){x.fillStyle=f;x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h);x.fill()}

function mouette(a,b,s,bat){x.strokeStyle='#fff';x.lineWidth=1.5*s;x.lineCap='round';x.beginPath();x.moveTo(a-8*s,b-bat*s);x.quadraticCurveTo(a-4*s,b-4*s,a,b);x.quadraticCurveTo(a+4*s,b-4*s,a+8*s,b-bat*s);x.stroke()}
function voilier(a,y,s,t){const r=Math.sin(t*1.1+a*.05)*.02;x.save();x.translate(a,y+Math.sin(t*1.6)*.8);x.rotate(r);x.scale(s,s);
  P('#fffdf4',1,-52,1,-7,24,-7);P('#f2e6d0',-2,-44,-2,-7,-19,-7);S('#4a6478',1.4,0,-3,0,-54);P('#1f5f85',-24,-5,28,-5,19,4,-15,4);R(-24,-5,52,1.6,'#fff');x.restore();
  E(a,y+7*s,25*s,2.2*s,'rgba(8,52,86,.28)')}
function mer(t,dt){
  /* le soleil qui pétille sur l'eau */
  for(let i=0;i<120;i++){const q=(i*.618)%1,y=hz+2+q*q*(pied+40-hz),o=Math.sin(t*(1.2+(i%5)*.4)+i*2.4);if(o<.1)continue;const w=(2+(i*7)%11+q*12)*o,d=Math.sin(i*12.9)*(14+q*80);R(92+d-w/2+Math.sin(t+i)*3,y,w,.8+q,'rgba(255,255,244,'+.85*o*(1-q*.6)+')')}
  for(let i=0;i<36;i++){const y=hz+5+((i*47)%(pied-hz+30)),a=((i*97+t*(5+i%4*2))%(W+40))-20;R(a,y,5+(y-hz)*.08,.9,'rgba(255,255,255,'+(.13+.1*Math.sin(t+i))+')')}
  /* l'écume au pied du phare */
  const{x:fx,y:fy}=phare();for(let i=0;i<9;i++){const u=(t*.45+i*.37)%1;E(fx-36+i*9+Math.sin(i*5)*3,fy+9+Math.sin(i*3)*2,2+u*7,.8+u*1.2,'rgba(255,255,255,'+.55*(1-u)+')')}
  if(!sauts.length&&Math.random()<dt/5)sauts.push({x:40+Math.random()*120,y:hz+30+Math.random()*46,t:0,s:Math.random()<.5?-1:1});
  for(const s of sauts){s.t+=dt;const u=s.t/.75;
    if(u<1){x.save();x.translate(s.x+s.s*(u-.5)*40,s.y-Math.sin(u*3.14)*28);x.scale(s.s,1);x.rotate((u-.5)*2);P('#d8eef4',9,0,1,-4,-6,-1,-11,-5,-10,0,-11,5,-6,1,1,4);R(2,-1.5,1.6,1.6,'#0c2a44');x.restore()}
    for(const[dec,sens]of[[0,-1],[.75,1]]){const v=(s.t-dec)/1.3;if(v>0&&v<1){x.strokeStyle='rgba(240,252,255,'+.75*(1-v)+')';x.lineWidth=1;x.beginPath();x.ellipse(s.x+sens*20,s.y,3+v*24,1+v*6,0,0,7);x.stroke()}}}
  sauts=sauts.filter(s=>s.t<2.1)
}
function fanion(t){const{x:fx,y:fy}=phare(),a=fx,b=fy-160;x.fillStyle='#ffc75a';x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(a+7,b+Math.sin(t*5)*2,a+15,b+3+Math.sin(t*5+1.6)*2.5);x.lineTo(a,b+7);x.fill();
  const e=Math.max(0,Math.sin(t*1.3));if(e>.93){L(a,fy-131,20,'255,255,255',(e-.93)*13)}}

function joueur(t,dt){
  if(!montre)return;
  const k=taillePerso(),py=pied+14;if(pos===null)pos=Wv*.4;pos=Math.max(64,Math.min(Wv-40,pos));
  let va=null;
  if(cible!==null&&montre.fini){const d=cible-pos,v=Marin.PAS/1.12*k*dt;
    if(Math.abs(d)<=Math.max(v,1.5)){pos=cible;cible=null}else{sens=d<0?-1:1;pos+=sens*v;pas+=v/k;va=pas}}
  if(marque){const u=(t-marque.t)/.6;if(u<1){x.strokeStyle='rgba(255,250,232,'+(.8*(1-u))+')';x.lineWidth=1.6;x.beginPath();x.ellipse(marque.x,py+2,10+22*u,3+6*u,0,0,7);x.stroke()}}
  x.fillStyle='rgba(60,34,20,.34)';x.beginPath();x.ellipse(pos+20*k,py+2,88*k,9*k,0,0,7);x.fill();
  net.setTransform(F*K,0,0,F*K,0,0);net.imageSmoothingQuality='high';
  if(trace)net.clearRect(...trace);trace=[pos-200*k,py-640*k,400*k,670*k];
  Marin.poser(net,montre,pos,py,k,va,sens,t);
}
/* on touche ou on glisse sur le décor : le marin y va */
function aller(e){const X=e.clientX/K;cible=Math.max(46,Math.min(W-46,X));marque={x:cible,t:performance.now()/1000}}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);aller(e)});
cv.addEventListener('pointermove',e=>{if(cv.hasPointerCapture(e.pointerId))aller(e)});

/* on touche ou on glisse sur le décor : le marin y va */
function aller(e){const X=e.clientX/K;cible=Math.max(64,Math.min(Wv-40,X));marque={x:cible,t:performance.now()/1000}}
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);aller(e)});
cv.addEventListener('pointermove',e=>{if(cv.hasPointerCapture(e.pointerId))aller(e)});

let avant=0;
function image_(ms){
  requestAnimationFrame(image_);
  const t=ms/1000,dt=Math.min(.05,t-avant||0);avant=t;
  x=sortie;x.setTransform(D*K,0,0,D*K,0,0);
  x.drawImage(ciel_,0,0,W,H);
  for(const n of nuages){n.x+=n.v*dt;if(n.x>W)n.x=-n.w;x.globalAlpha=n.op;x.drawImage(n.c,n.x,n.y,n.w,n.h)}x.globalAlpha=1;
  x.drawImage(terre,0,0,W,H);
  voilier(((t*3+150)%(W+80))-40,hz+9,.42,t);voilier(78+Math.sin(t*.12)*18,hz+40,.82,t);
  mer(t,dt);
  x.drawImage(quai,0,0,W,H);
  fanion(t);
  x.drawImage(grain,0,0,W,H);
  for(let i=0;i<3;i++){const a=((t*13+i*31)%(W+200))-60,y=hz-150+i*13+Math.sin(t*.9+i*2)*7;mouette(a,y,i?.75:1,Math.sin(t*5+i*1.7)*4-1)}
  joueur(t,dt)
}

const couche=matchMedia('(orientation:landscape) and (max-height:600px)');
function taille(){
  const h=window.innerHeight,w=window.innerWidth,nav=document.getElementById('nav');
  /* la même scène sur tous les écrans : on l'agrandit sans jamais la couper en hauteur */
  D=Math.min(1.75,window.devicePixelRatio||1);K=couche.matches?h/620:Math.min(w/390,h/660);
  W=Math.round(w/K);H=Math.round(h/K);Wv=couche.matches?Math.round((w-nav.offsetWidth)/K):W;
  pied=couche.matches?H-70:Math.round((document.getElementById('pecher').offsetTop+nav.offsetTop)/K-32);hz=Math.round(pied-104);
  cv.width=Math.round(w*D);cv.height=Math.round(h*D);cv.style.height=h+'px';cible=null;
  F=Math.min(3,window.devicePixelRatio||1);calque.width=Math.round(w*F);calque.height=Math.round(h*F);calque.style.height=h+'px';trace=null;
  preparer();habiller();
}
/* le portrait et le nom, en haut à gauche */
let vu='';
function portrait(){const v=av&&av.v2;if(!v||JSON.stringify(v)===vu)return;vu=JSON.stringify(v);
  Marin.pret().then(()=>document.getElementById('tete').replaceChildren(Marin.etapes({type:'portrait',choix:v,taille:160,vite:true})[0].faire()))}
const nommer=n=>{if(n)document.getElementById('nom').textContent=n};
window.Hub={moi(a,nom){av=a;nommer(nom);habiller();portrait()}};
try{nommer(localStorage.getItem('bd_pseudo'))}catch(e){}
taille();portrait();
let attente=0;addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(taille,120)});
requestAnimationFrame(image_);

/* toucher un bouton : on s'enfonce, le noir tombe, on y va */
const voile=document.getElementById('voile');
/* les lieux pas encore ouverts le disent */
const info=document.getElementById('info');let efface=0;
document.querySelectorAll('[data-bientot]').forEach(b=>b.addEventListener('click',()=>{if(navigator.vibrate)navigator.vibrate(12);
  info.textContent=b.dataset.bientot+' ouvre bientôt';info.style.top=(couche.matches?16:document.getElementById('pecher').offsetTop+document.getElementById('nav').offsetTop-46)+'px';
  info.classList.add('vu');clearTimeout(efface);efface=setTimeout(()=>info.classList.remove('vu'),1600)}));
document.querySelectorAll('nav a,.profil').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();a.classList.add('choisi');if(navigator.vibrate)navigator.vibrate(20);voile.className='ferme';setTimeout(()=>location.href=a.getAttribute('href'),390)}));
addEventListener('pageshow',e=>{if(e.persisted){voile.className='';document.querySelectorAll('.choisi').forEach(a=>a.classList.remove('choisi'))}});
})();
