/* Le salon : les clients, les outils au doigt, la note et la caisse. */
'use strict';
(()=>{
const C=window.Cheveux,MAX=C.MAX,$=i=>document.getElementById(i),borne=(v,a,b)=>v<a?a:v>b?b:v;
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const trait=(x,y)=>{const ax=-76,ay=-40,bx=-42,by=-96,t=borne(((x-ax)*(bx-ax)+(y-ay)*(by-ay))/((bx-ax)**2+(by-ay)**2),0,1);return Math.hypot(x-ax-(bx-ax)*t,y-ay-(by-ay)*t)<6};

/* ---------- les clients : ce qu’ils ont en entrant (a) et ce qu’ils veulent (b) ---------- */
const CLIENTS=[
{id:'karim',nom:'Karim',titre:'docker, pressé',prix:18,naturel:[.13,.072,.04],outils:'Tondeuse, ciseaux, rasoir',
 dit:'« Un dégradé, de la longueur dessus, et un trait à gauche. J’ai un mariage. »',
 a:h=>({len:h.zone==='dessus'?8+h.g*2:h.zone==='cote'?5+h.g*1.5:3,boucle:h.zone==='dessus'?.15:0,col:0}),
 b:h=>({len:h.zone==='dessus'?(h.y>-60&&Math.abs(h.x)>55?1.2:5.5):h.zone==='cote'?(trait(h.x,h.y)?0:h.y<-48?1.2:h.y<-22?.7:.3):1.2,boucle:h.zone==='dessus'?.15:0,col:0})},
{id:'sofia',nom:'Sofia',titre:'capitaine de ferry',prix:30,naturel:[.045,.03,.028],outils:'Ciseaux, fer à lisser',
 dit:'« Un carré au menton, bien lisse. Les ondulations, j’en peux plus. »',
 a:h=>({len:h.zone==='fond'?21:h.zone==='cote'?20:19+h.g*3,boucle:.55,col:0}),
 b:(h,c,i)=>({len:carre(c,i),boucle:0,col:0})},
{id:'lea',nom:'Léa',titre:'chanteuse au cabaret',prix:42,naturel:[.11,.05,.025],outils:'Fer à boucler, spray (pointes)',
 dit:'« Garde la longueur ! Je veux des boucles et les pointes roses. »',
 a:h=>({len:h.zone==='cote'?15:h.zone==='fond'?16:14+h.g*2,boucle:0,col:0}),
 b:h=>({len:h.zone==='cote'?15:h.zone==='fond'?16:14+h.g*2,boucle:.9,col:0,pointes:3})},
{id:'marcel',nom:'Marcel',titre:'supporter depuis 1971',prix:25,naturel:[.45,.43,.42],outils:'Tondeuse, spray (tout)',
 dit:'« La brosse courte, et tout en bleu. Ce soir il y a match ! »',
 a:h=>({len:h.zone==='dessus'?7+h.g*2:6,boucle:.2,col:0}),
 b:h=>({len:h.zone==='dessus'?2:.7,boucle:0,col:4})}];
/* longueur d’un carré : la mèche s’arrête à hauteur du menton */
function carre(c,i){const h=c.m[i],sl=c.len[i],sb=c.boucle[i];c.len[i]=22;c.boucle[i]=0;C.forme(c,i);let k=1;while(k<21&&h.y+c.ry[i*MAX+k]<96)k++;c.len[i]=sl;c.boucle[i]=sb;C.forme(c,i);return k}

const cv=$('scene'),dessus=$('dessus'),gd=dessus.getContext('2d');
let R=null,fondTex=null,tetes={},c=null,client=null,num=0,but=null,depart=null,etat='accueil',vue={W:1,H:1,x:0,y:0,k:1},outil='ciseaux',sabot=2,couleur=3,pointes=true,
 doigt=null,chutes=[],temps=0,dernier=0,sale=true,jauge=0,notee=0;
let sb=null,uid=null,jeu={sous:0,maj:0},envoi=Promise.resolve();
const P=()=>jeu.coiffeur||(jeu.coiffeur={n:0,etoiles:0,best:{}});
function sauver(){jeu.maj=Date.now();if(!uid)return;ecrire('bd_jeu_'+uid,jeu);const d=JSON.parse(JSON.stringify({jeu}));envoi=envoi.then(()=>sb.auth.updateUser({data:d})).catch(()=>{})}
async function charger(){try{sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
 const s=await sb.auth.getSession(),u=s.data.session&&s.data.session.user;if(!u){location.replace('index.html');return}
 const frais=await sb.auth.getUser().catch(()=>null),user=frais&&frais.data&&frais.data.user||u,m=user.user_metadata||{};uid=user.id;
 jeu=Object.assign({sous:0,maj:0},[m.jeu,lire('bd_jeu_'+uid)].filter(Boolean).sort((a,b)=>(b.maj||0)-(a.maj||0))[0]);argent()}catch(e){console.warn(e)}}
const argent=()=>{$('sous').textContent=Math.round(jeu.sous||0).toLocaleString('fr-FR')+' €'};
const image=src=>new Promise((ok,non)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=non;i.src=src});

/* ---------- la tête à l’écran ---------- */
function cadrer(){const W=innerWidth,H=innerHeight,d=Math.min(2,devicePixelRatio||1);for(const x of[cv,dessus]){x.width=W*d;x.height=H*d}gd.setTransform(d,0,0,d,0,0);
 vue={W,H,x:W/2,y:0,k:1};
 if(etat==='coupe'){vue.k=Math.min(W/330,(H-250)/410);vue.y=Math.max(100+128*vue.k,H*.43)}
 else if(etat==='note'){vue.k=Math.min(W/420,(H-370)/290,.95);vue.y=Math.max(80+130*vue.k,H-262-262*vue.k)}
 else{vue.k=Math.min(W/390,(H-300)/330);vue.y=Math.max(115+135*vue.k,H*.4)}
 sale=true}
function styler(f){for(let i=0;i<c.N;i++){const s=f(c.m[i],c,i);c.len[i]=s.len;c.boucle[i]=s.boucle;c.vol[i]=0;for(let k=0;k<MAX;k++)c.col[i*MAX+k]=s.pointes&&k>=s.len*.55?s.pointes:s.col;C.forme(c,i);C.poser(c,i)}c.actif=60}
const photo=()=>({len:c.len.slice(),boucle:c.boucle.slice(),col:c.col.slice(),vol:c.vol.slice()});
const reprendre=p=>{c.len.set(p.len);c.boucle.set(p.boucle);c.col.set(p.col);c.vol.set(p.vol);for(let i=0;i<c.N;i++){C.forme(c,i);C.poser(c,i)}};
/* une vignette : la même tête, rendue en petit puis recopiée */
function vignette(cible,etatCheveux,content){const garde=photo();reprendre(etatCheveux);const d=cv.width/innerWidth,k=Math.min(innerWidth/290,innerHeight/320),v={W:innerWidth,H:innerHeight,x:innerWidth/2,y:150*k,k};
 R.dessiner(c,v,fondTex,tetes[content?client.id+'-content':client.id],0,null);
 const w=250*k,h=280*k;cible.width=250;cible.height=280;const x=cible.getContext('2d');x.drawImage(cv,(v.x-w/2)*d,(v.y-145*k)*d,w*d,h*d,0,0,250,280);reprendre(garde);sale=true}

/* ---------- la note ---------- */
function mesures(){let l=0,l0=0,b=0,b0=0,k=0,k0=0,nk=0,t=0,nt=0,f=0,nb=0,nl=0;
 for(let i=0;i<c.N;i++){const h=c.m[i];if(h.fond&&but.len[i]<10)continue;const tl=but.len[i],tol=Math.max(.15,tl*.12);
  if(tl===0){nt++;if(c.len[i]<.1)t++;continue}
  if(c.len[i]<.1)f++;
  l+=Math.min(8,Math.max(0,Math.abs(c.len[i]-tl)-tol));l0+=Math.min(8,Math.max(0,Math.abs(depart.len[i]-tl)-tol));nl++;
  if(tl>3){b+=Math.abs(c.boucle[i]-but.boucle[i]);b0+=Math.abs(depart.boucle[i]-but.boucle[i]);nb++}
  const n=Math.ceil(Math.min(tl,c.len[i],MAX-1));for(let j=1;j<=n;j++){const o=i*MAX+j,v=but.col[o],dep=depart.col[o];if(v!==dep){k0++;if(c.col[o]===v)k++}else{nk++;if(c.col[o]!==v)k--}}}
 const r=[],part=(e,e0,n)=>borne(e0>n*.08?1-e/e0:1-e/(n*1.5),0,1);
 r.push(['Longueur',part(l,l0,nl)]);
 if(b0>nb*.08)r.push([but.boucle.some(x=>x>.5)?'Boucles':'Lissage',borne(1-b/b0,0,1)]);
 if(k0>50)r.push(['Couleur',borne(k/k0,0,1)]);
 if(nt>3)r.push(['Trait',borne(t/nt*1.25-f/nt*.6,0,1)]);
 let total=r.reduce((s,x)=>s+x[1],0)/r.length;
 /* ce qu’on n’a pas demandé et qu’on a abîmé */
 if(k0<=50&&nk)total*=borne(1+k/nk*2,0,1);
 total*=borne(1-Math.max(0,f/c.N-.02)*3,0,1);
 return{r,total:Math.round(total*100)}}

/* ---------- les outils ---------- */
const dansSeg=(px,py,ax,ay,bx,by)=>{const dx=bx-ax,dy=by-ay,t=borne(((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(px-ax-dx*t,py-ay-dy*t)};
function tomber(i,de){const n=Math.floor(c.len[i]);if(n-de<1||chutes.length>260||Math.random()>.55)return;const o=i*MAX,t=c.col[o+n],p={x:[],y:[],ox:0,oy:0,vx:(Math.random()-.5)*1.6,vy:Math.random(),col:t?C.TEINTES[t]:c.naturel,t:0};for(let k=Math.max(0,Math.floor(de));k<=n;k++){p.x.push(c.px[o+k]);p.y.push(c.py[o+k])}if(p.x.length>1)chutes.push(p)}
function couper(i,a){if(a<c.len[i]-.05){tomber(i,a);c.len[i]=a;c.actif=60;return 1}return 0}
function agir(ax,ay,bx,by){let n=0;const mx=(bx-ax),my=(by-ay),md=Math.hypot(mx,my);
 for(let i=0;i<c.N;i++){const h=c.m[i],o=i*MAX,len=c.len[i];
  if(outil==='rasoir'){if(!h.fond&&len>0&&dansSeg(h.x,h.y,ax,ay,bx,by)<6.5){n+=couper(i,0)}continue}
  if(len<=0)continue;
  if(outil==='tondeuse'){const g=[0,.3,.7,1.2,2][sabot];if(len>g&&dansSeg(h.x,h.y,ax,ay,bx,by)<(h.fond?24:14))n+=couper(i,g);continue}
  const m=Math.min(MAX-1,Math.ceil(len));
  if(outil==='ciseaux'){for(let k=1;k<=m;k++){const j=o+k;if(Math.min(len,k)>0&&dansSeg(c.px[j],c.py[j],ax,ay,bx,by)<8){const a=Math.max(.5,k-.7);if(couper(i,a))n++;break}}continue}
  if(outil==='spray'){let touche=0;for(let k=0;k<=m;k++){if(pointes&&k<len*.55)continue;const j=o+k;if(dansSeg(c.px[j],c.py[j],ax,ay,bx,by)<24){if(c.col[j]!==couleur){c.col[j]=couleur;touche=1}}}
   /* une retouche suffit : la mèche prend sur toute la zone visée */
   if(touche){for(let k=pointes?Math.ceil(len*.55):0;k<MAX;k++)c.col[o+k]=couleur;n++}continue}
  let pres=0;for(let k=1;k<=m;k++){const j=o+k;if(dansSeg(c.px[j],c.py[j],ax,ay,bx,by)<19){pres=k;break}}
  if(!pres)continue;
  if(outil==='boucleur'){if(c.boucle[i]<.9){c.boucle[i]=Math.min(.9,c.boucle[i]+.09);C.forme(c,i);n++}}
  else if(outil==='lisseur'){if(c.boucle[i]>0||c.vol[i]>0){c.boucle[i]=Math.max(0,c.boucle[i]-.11);if(c.boucle[i]<.06)c.boucle[i]=0;c.vol[i]=Math.max(0,c.vol[i]-.15);C.forme(c,i);n++}}
  else if(outil==='peigne'&&md>1.5&&!h.fond){let x=c.dx[i]+mx/md*.3,y=c.dy[i]+my/md*.3;const d=Math.hypot(x,y)||1;c.dx[i]=x/d;c.dy[i]=y/d;C.forme(c,i);n++}}
 if(n){sale=true;if(outil==='tondeuse'||outil==='rasoir')vibre(8);else if(outil==='ciseaux')vibre(14)}}
/* l’outil travaille au-dessus du doigt : on voit toujours ce qu’on fait */
const DEC=66,enTete=(x,y)=>[(x-vue.x)/vue.k,(y-DEC-vue.y)/vue.k];

dessus.addEventListener('pointerdown',e=>{if(etat!=='coupe')return;e.preventDefault();try{dessus.setPointerCapture(e.pointerId)}catch(x){}doigt={x:e.clientX,y:e.clientY,p:enTete(e.clientX,e.clientY),t:temps};$('aide').hidden=true;if(outil!=='peigne')agir(...doigt.p,doigt.p[0]+.1,doigt.p[1])});
dessus.addEventListener('pointermove',e=>{if(!doigt)return;e.preventDefault();const p=enTete(e.clientX,e.clientY);agir(...doigt.p,...p);if(temps-notee>.25){notee=temps;noter()}doigt.x=e.clientX;doigt.y=e.clientY;doigt.p=p});
for(const n of['pointerup','pointercancel'])dessus.addEventListener(n,()=>{if(!doigt)return;doigt=null;noter()});
function noter(){if(etat!=='coupe')return;jauge=mesures().total;$('jauge').style.width=jauge+'%';$('pct').textContent=jauge+' %';$('humeur').textContent=jauge<20?'Il attend…':jauge<50?'Ça prend forme':jauge<75?'Pas mal !':jauge<90?'Très bien !':'Parfait !'}

/* ---------- dessin de l’outil sous le doigt ---------- */
function outilDessin(){gd.clearRect(0,0,vue.W,vue.H);if(etat!=='coupe'||!doigt)return;const x=doigt.x,y=doigt.y-DEC,g=gd,R2=(a,b,w,h,f,r)=>{g.fillStyle=f;g.beginPath();g.roundRect(a,b,w,h,r||3);g.fill()};
 g.save();g.strokeStyle='#ffffff66';g.setLineDash([3,6]);g.beginPath();g.moveTo(x,y+22);g.lineTo(doigt.x,doigt.y-14);g.stroke();g.setLineDash([]);g.translate(x,y);g.shadowColor='#0009';g.shadowBlur=10;g.shadowOffsetY=4;
 const metal=()=>{const l=g.createLinearGradient(-20,0,20,0);l.addColorStop(0,'#7b8398');l.addColorStop(.4,'#fbfcff');l.addColorStop(1,'#6a7288');return l},corps=()=>{const l=g.createLinearGradient(-18,0,18,0);l.addColorStop(0,'#141a34');l.addColorStop(.4,'#5a70b4');l.addColorStop(1,'#101630');return l};
 if(outil==='tondeuse'){g.rotate(.25);R2(-15,6,30,62,corps(),12);R2(-18,-6,36,16,metal());for(let i=-16;i<17;i+=4)R2(i,-13-sabot,2,9+sabot,'#e8ecf4',1);R2(-6,28,12,18,'#e9c680',5)}
 else if(outil==='ciseaux'){const o=.12+.3*Math.abs(Math.sin(temps*14));for(const s of[-1,1]){g.save();g.rotate(s*o);g.fillStyle=metal();g.beginPath();g.moveTo(-4,4);g.lineTo(0,-26);g.lineTo(4,4);g.fill();g.strokeStyle=metal();g.lineWidth=5;g.beginPath();g.moveTo(0,4);g.lineTo(-s*10,26);g.stroke();g.strokeStyle='#e9c680';g.lineWidth=4;g.beginPath();g.arc(-s*13,35,9,0,7);g.stroke();g.restore()}g.fillStyle='#e9c680';g.beginPath();g.arc(0,3,3,0,7);g.fill()}
 else if(outil==='rasoir'){g.rotate(.5);R2(-13,-7,26,13,metal(),2);R2(-3,6,6,56,'#5a2a1a',3);R2(-3,6,6,8,'#e9c680')}
 else if(outil==='peigne'){R2(-28,-6,56,13,'#f1d292',5);for(let i=-25;i<27;i+=5)R2(i,-20,2.4,16,'#f1d292',1);R2(-6,6,12,44,'#e9c680',5)}
 else if(outil==='seche'){g.rotate(.35);R2(-17,6,34,44,corps(),14);R2(-10,-12,20,20,metal(),4);R2(-6,46,12,34,'#1a2040',5);g.strokeStyle='#dff4ff88';g.lineWidth=2;g.shadowBlur=0;for(let i=-2;i<=2;i++){const d=(temps*90+i*13)%30;g.beginPath();g.moveTo(i*7,-18-d);g.lineTo(i*9,-30-d);g.stroke()}}
 else if(outil==='spray'){g.rotate(.2);R2(-14,4,28,56,corps(),7);const t=C.TEINTES[couleur];R2(-14,22,28,20,`rgb(${t.map(v=>v*255|0)})`,1);R2(-7,-8,14,13,metal());for(let i=0;i<34;i++){const d=Math.random()*26,a=-Math.PI/2+(Math.random()-.5)*1.5;g.fillStyle=`rgba(${t.map(v=>v*255|0)},${1-d/30})`;g.fillRect(Math.cos(a)*d,Math.sin(a)*d-10,2.4,2.4)}}
 else{const chaud=outil==='boucleur';g.rotate(.35);if(chaud){R2(-7,-26,14,54,metal(),7);R2(-9,26,18,46,corps(),8)}else{for(const s of[-1,1]){g.save();g.rotate(s*.09);R2(s*8-5,-22,10,48,corps(),4);R2(s>0?3:-7,-20,4,36,'#ffb060',2);g.restore()}R2(-9,26,18,40,corps(),8)}R2(-9,34,18,6,'#e9c680')}
 g.restore()}

/* ---------- la boucle ---------- */
function image_(t){requestAnimationFrame(image_);const s=t/1000;if(!c||!R||document.hidden)return;const dt=s-dernier;if(dt<1/62)return;dernier=s;temps=s;
 const vent=doigt&&outil==='seche'&&etat==='coupe'?{x:doigt.p[0],y:doigt.p[1]+30}:null;
 if(vent){for(let i=0;i<c.N;i++)if(c.vol[i]<.5&&c.len[i]>1&&Math.hypot(c.m[i].x-doigt.p[0],c.m[i].y-doigt.p[1])<55){c.vol[i]=Math.min(.5,c.vol[i]+.02);C.forme(c,i)}}
 if(doigt&&etat==='coupe'&&(outil==='boucleur'||outil==='lisseur'||outil==='spray'))agir(...doigt.p,doigt.p[0]+.1,doigt.p[1]);
 C.pas(c,s,vent);
 for(const p of chutes){p.vy+=.28;p.vx*=.99;p.ox+=p.vx+(vent?(p.x[0]+p.ox-vent.x)*.02:0);p.oy+=p.vy;p.t++}chutes=chutes.filter(p=>p.t<80);
 R.dessiner(c,vue,fondTex,tetes[etat==='note'&&jauge>=60?client.id+'-content':client.id],s,chutes);outilDessin()}

/* ---------- les écrans ---------- */
const ICONES={ciseaux:'<circle cx="7" cy="23" r="4"/><circle cx="23" cy="23" r="4"/><path d="M10 20 22 4M20 20 8 4"/>',tondeuse:'<rect x="9" y="11" width="12" height="16" rx="4"/><path d="M8 8h14M9 8V3M13 8V3M17 8V3M21 8V3"/>',
 rasoir:'<path d="M4 6h18l2 7H9z"/><path d="M21 13l4 14"/>',peigne:'<path d="M3 9h24v6H3zM6 15v9M10 15v9M14 15v9M18 15v9M22 15v9"/>',seche:'<path d="M5 7h15a7 7 0 010 12H5zM5 9H2v8h3M18 19l3 9h-6l-2-9"/>',
 boucleur:'<path d="M15 3v16M11 19h8v9h-8zM9 6c12 1 12 4 0 5 12 1 12 4 0 5"/>',lisseur:'<path d="M9 3l4 18M21 3l-4 18M12 21h6l1 7h-8z"/>',spray:'<rect x="10" y="11" width="11" height="17" rx="3"/><path d="M13 11V7h5v4M10 6H7M10 3 6 1M10 9l-4 2"/>'};
const NOMS={ciseaux:'Ciseaux',tondeuse:'Tondeuse',rasoir:'Rasoir',peigne:'Peigne',seche:'Sèche',boucleur:'Boucles',lisseur:'Lisseur',spray:'Teinture'};
const AIDE={ciseaux:'Passe en travers des mèches pour couper',tondeuse:'Glisse sur le crâne : le sabot fixe la longueur',rasoir:'Trace le trait, précisément',peigne:'Glisse dans le sens voulu',seche:'Maintiens : les cheveux volent et gonflent',boucleur:'Passe sur les mèches à boucler',lisseur:'Passe sur les mèches à lisser',spray:'Vaporise : pointes seules ou tout'};
function options(){const o=$('options');if(outil==='tondeuse')o.innerHTML='<span>Sabot</span>'+[1,2,3,4].map(n=>`<button data-sabot="${n}" class="${n===sabot?'on':''}">${n}</button>`).join('');
 else if(outil==='spray')o.innerHTML=[1,2,3,4,5,6].map(n=>`<button class="teinte ${n===couleur?'on':''}" data-teinte="${n}" aria-label="couleur ${n}" style="background:rgb(${C.TEINTES[n].map(v=>Math.round(v*255))})"></button>`).join('')+`<button data-pointes class="mot">${pointes?'Pointes':'Tout'}</button>`;
 else o.innerHTML='';o.hidden=!o.innerHTML;$('aide').textContent=AIDE[outil];$('aide').hidden=false;
 for(const b of document.querySelectorAll('[data-outil]'))b.classList.toggle('on',b.dataset.outil===outil)}
$('outils').innerHTML=Object.keys(NOMS).map(k=>`<button data-outil="${k}"><i><svg viewBox="0 0 30 30">${ICONES[k]}</svg></i>${NOMS[k]}</button>`).join('');
function ecran(e){etat=e;document.body.classList.remove('accueil','coupe','note');document.body.classList.add(e);doigt=null;chutes=[];cadrer()}
function accueillir(){client=CLIENTS[num%CLIENTS.length];c.naturel=client.naturel;
 /* mêmes mèches, peignage neuf */
 c.dx.set(c.dx0);c.dy.set(c.dy0);styler(client.b);but=photo();styler(client.a);depart=photo();
 ecran('accueil');$('nom').textContent=client.nom;$('metier').textContent='· '+client.titre;$('dit').textContent=client.dit;$('tarif').textContent=client.prix+' €';vignette($('voulu'),but,false)}
function coiffer(){ecran('coupe');outil='ciseaux';options();jauge=0;$('qui').textContent=client.nom;$('avec').textContent=client.outils;vignette($('modele'),but,false);noter()}
function finir(){const m=mesures(),p=m.total,et=borne(Math.round(p/20),1,5),paye=p<20?0:Math.round(client.prix*p/100),pour=et===5?6:et===4?3:0,fait=photo();jauge=p;
 ecran('note');vignette($('avant'),but,false);vignette($('apres'),fait,p>=60);
 $('etoiles').innerHTML='★'.repeat(et)+'<s>'+'★'.repeat(5-et)+'</s>';$('verdict').textContent=['Massacre…','Aïe.','Ça passe.','Belle coupe !','Chef-d’œuvre !'][et-1];
 const faible=m.r.slice().sort((a,b)=>a[1]-b[1])[0];
 $('avis').textContent=et===5?'« Je reviens toutes les semaines ! »':et>=4?`« Très propre. ${faible[0]} : un poil à revoir. »`:et>=2?`« Mouais… ${faible[0].toLowerCase()}, c’est pas ça. »`:'« Je vais garder une casquette. »';
 $('detail').innerHTML=m.r.map(([n,v])=>`<div><span>${n}</span><b><u style="width:${Math.round(v*100)}%"></u></b><em>${Math.round(v*100)} %</em></div>`).join('');
 $('paie').textContent=`Ressemblance ${p} % · ${paye?'payé '+paye+' €'+(pour?' + '+pour+' € de pourboire':''):'il n’a pas payé'}`;
 const s=P();s.n++;s.etoiles+=et;s.best[client.id]=Math.max(s.best[client.id]||0,p);jeu.sous=(jeu.sous||0)+paye+pour;sauver();argent();if(et>=4)vibre([30,60,30,60,90])}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.outil){outil=d.outil;options()}else if(d.sabot){sabot=+d.sabot;options()}else if(d.teinte){couleur=+d.teinte;options()}else if(d.pointes!==undefined){pointes=!pointes;options()}
 else if(b.id==='coiffer')coiffer();else if(b.id==='fini')finir();else if(b.id==='suivant'){num++;accueillir()}else if(b.id==='autre'){num++;accueillir()}
 else if(b.id==='retour'&&etat!=='accueil'){e.preventDefault();accueillir()}});
addEventListener('resize',()=>{if(c)cadrer()});
window.Salon={etat:()=>({etat,c,but,vue,client,jauge,mesures,outil}),styler:()=>{reprendre(but);noter()}};
(async()=>{try{R=C.rendu(cv);await charger();
 const noms=CLIENTS.flatMap(x=>[x.id,x.id+'-content']);const[fond,...ims]=await Promise.all([image('assets/coiffeur/salon.webp?v=2'),...noms.map(n=>image(`assets/coiffeur/${n}.webp?v=2`))]);
 fondTex=R.tex(fond);noms.forEach((n,i)=>tetes[n]=R.tex(ims[i]));
 c=C.creer();c.dx0=c.dx.slice();c.dy0=c.dy.slice();num=(P().n||0)%CLIENTS.length;accueillir();requestAnimationFrame(image_);document.body.classList.add('pret')}
 catch(e){console.error(e);$('charge').textContent='Le salon ne peut pas ouvrir sur ce téléphone.'}})();
})();
