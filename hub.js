/* Le Dock Central : la rade au couchant et le bateau du joueur. Décor dessiné et animé ici, propre à hub.html. */
(function(){
const cv=document.getElementById('scene'),ecran=cv.getContext('2d');
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
let av=lire('bd_avatar'),coque=lire('bd_hub_bateau');
let W=390,H=844,K=1,D=2,HZ=452,SX=262,BX=200,BY=600,BK=.86;
let s=9;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const toile=(w,h,f)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*D*K));c.height=Math.max(1,Math.round(h*D*K));const g=c.getContext('2d');g.setTransform(D*K,0,0,D*K,0,0);f(g);return c};
const degrade=(g,y0,y1,st)=>{const d=g.createLinearGradient(0,y0,0,y1);st.forEach(([p,c])=>d.addColorStop(p,c));return d};
const halo=(g,x,y,R,col,o)=>{const d=g.createRadialGradient(x,y,0,x,y,R);d.addColorStop(0,`rgba(${col},${o})`);d.addColorStop(.35,`rgba(${col},${o*.42})`);d.addColorStop(1,`rgba(${col},0)`);g.fillStyle=d;g.fillRect(x-R,y-R,R*2,R*2)};
const ovale=(g,x,y,w,h,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,w/2,h/2,0,0,7);g.fill()};
let ciel,terre,voile_,nuages=[],eclats=[],ondes=[],lampes=[],barque=null,phare={x:360,y:430};

/* ---------- le bateau : le même qu'au chantier ---------- */
const TEINTES={ecume:'#f1ede2',marine:'#22385a',brique:'#a83a2c',pinede:'#3c7a55',safran:'#e0b040',azur:'#2e7f9e',corail:'#d9694c',lavande:'#7a6a9a',encre:'#23242c',or:'#d9a84a',nacre:'#e6dcf2',carbone:'#2b2f36',orfin:'#e8b73c'};
const TOILES={pirate:'#2a2a30',soie:'#b23a52',doree:'#e3b84e',ecrue:'#f2e8d0',blanche:'#fbfaf5',tannee:'#a0442e',nuit:'#2c3f62',ocre:'#d9a24a'};
const BASE={coque:'ecume',bande:'marine',carene:'brique',dedans:'azur',liston:'or',frise:'aucune',dorure:'aucune',motif:'uni',toile:'ecrue',teinte:'azur',embleme:'aucun',marque:'aucune',marqueC:'or',modele:'pointu',nom:'LA MOUETTE',nomC:'marine',pont:[],equip:[],fanion:'flamme',fanionC:'brique'};
function options(){const v=Object.assign({},BASE,coque),h=k=>TEINTES[v[k]]||TEINTES[BASE[k]],L=a=>Array.isArray(a)?a:[];
 return{coque:h('coque'),bande:h('bande'),carene:h('carene'),dedans:h('dedans'),liston:h('liston'),frise:v.frise,dorure:v.dorure,motif:v.motif,toile:TOILES[v.toile]||TOILES.ecrue,equip:L(v.equip),
  modele:['chalutier','goelette','yacht'].includes(v.modele)?v.modele:null,teinte:h('teinte'),embleme:v.embleme,marque:v.marque,marqueC:h('marqueC'),nom:String(v.nom||BASE.nom).toUpperCase().slice(0,14),nomC:h('nomC'),
  pont:L(v.pont).filter(i=>['lanterne','bouees','filet','caisses','casiers','rames'].includes(i)),fanion:v.fanion,fanionC:h('fanionC'),ferlee:false,repare:false}}
/* le bateau repris par la lumière du couchant */
function peindreBateau(){if(!window.Quai)return;
 try{Quai.ox=0;Quai.k=D*K*BK;Quai.bateau(options())}catch(e){return}
 const src=Quai.barque,w=src.width,h=src.height,copie=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;return[c,c.getContext('2d')]};
 const[lum,l]=copie();l.drawImage(src,0,0);l.globalCompositeOperation='source-atop';
 let t=l.createLinearGradient(0,0,w,0);[[0,'rgba(52,30,90,.4)'],[.45,'rgba(150,70,100,.14)'],[.75,'rgba(255,160,80,.3)'],[1,'rgba(255,206,120,.6)']].forEach(([p,c])=>t.addColorStop(p,c));l.fillStyle=t;l.fillRect(0,0,w,h);
 t=degrade(l,h*.55,h*.9,[[0,'rgba(20,16,60,0)'],[1,'rgba(20,16,60,.45)']]);l.fillStyle=t;l.fillRect(0,0,w,h);
 const[lis,m]=copie();m.drawImage(src,0,0);m.globalCompositeOperation='source-in';m.fillStyle='#ffd58a';m.fillRect(0,0,w,h);m.globalCompositeOperation='destination-out';const dec=w/430/.86*.9;m.drawImage(src,-6*dec,3*dec);
 l.drawImage(lis,0,0);barque=lum}

/* ---------- le décor peint une fois ---------- */
function preparer(){s=9;
 ciel=toile(W,H,q=>{q.fillStyle=degrade(q,0,HZ,[[0,'#0f1a3d'],[.22,'#2b3167'],[.45,'#6a4a86'],[.63,'#b4607f'],[.78,'#ec8669'],[.9,'#ffbb72'],[1,'#ffe0a0']]);q.fillRect(0,0,W,HZ+1);
  for(let i=0;i<W*.23;i++){q.fillStyle=`rgba(255,240,230,${r()*.7*(1-i/(W*.3))})`;q.beginPath();q.arc(r()*W,r()*HZ*.33,.3+r()*.8,0,7);q.fill()}
  halo(q,SX,HZ-14,250,'255,214,140',.95);halo(q,SX,HZ-14,90,'255,246,205',.9)});
 const nuage=(cx,bas_,w,h,haut,mil,lis,op,v)=>{const cw=w*1.6,ch=h*2.4,c=toile(cw,ch,g=>{for(let i=0;i<70;i++){const u=r()*2-1,x=cw/2+u*w/2,ry=h*(.18+r()*.5)*(1-u*u*.75),rx=Math.min(ry*(2+r()*3),cw*.18);ovale(g,x,h*1.8-ry*.6+(r()-.5)*h*.15,rx*2,ry*2,'#000')}
   g.globalCompositeOperation='source-in';g.fillStyle=degrade(g,h*.8,h*2,[[0,haut],[.62,mil],[1,lis]]);g.fillRect(0,0,cw,ch)});
  return{c,w:cw,h:ch,x:cx*W/390-cw/2,y:HZ-bas_-h*1.8,op,v}};
 nuages=[nuage(40,238,230,34,'#3a3470','#6d4a84','#e8808a',.85,1.6),nuage(350,262,210,40,'#332f6a','#74497f','#f08a7c',.9,1.2),
  nuage(96,146,250,30,'#7a4d82','#b85f7c','#ffc07a',.9,2.4),nuage(340,120,200,28,'#8a527e','#c96a74','#ffd488',.95,3),
  nuage(190,80,190,16,'#b8607a','#e8806a','#ffe6a0',.85,3.8),nuage(60,44,160,10,'#c86c74','#f29468','#ffeab0',.8,4.4)];
 terre=toile(W,H,q=>{
  q.save();q.beginPath();q.rect(0,0,W,HZ);q.clip();halo(q,SX,HZ-12,54,'255,255,230',1);q.fillStyle='#fff6d6';q.beginPath();q.arc(SX,HZ-10,30,0,7);q.fill();q.restore();
  const crete=(x0,x1,pts,top,bas,haut)=>{q.beginPath();q.moveTo(x0,HZ);let p=pts[0];q.lineTo(p[0],HZ+p[1]);for(let i=1;i<pts.length;i++){const n=pts[i];for(let k=1;k<=9;k++){const t=k/9;q.lineTo(p[0]+(n[0]-p[0])*t,HZ+p[1]+(n[1]-p[1])*t+(k<9?(r()-.5)*3.4:0))}p=n}q.lineTo(x1,HZ);q.closePath();q.fillStyle=degrade(q,HZ-haut,HZ,[[0,top],[1,bas]]);q.fill()};
  crete(0,210,[[0,-54],[30,-66],[62,-44],[96,-52],[140,-22],[210,0]],'#8f5c86','#d8848a',80);
  crete(W-112,W,[[W-112,0],[W-72,-22],[W-44,-52],[W,-62]],'#8f5c86','#d8848a',80);
  crete(0,150,[[0,-38],[24,-44],[50,-26],[78,-30],[112,-8],[150,0]],'#55376a','#8a5278',60);
  /* le phare, posé sur son cap rocheux qui sort de l'eau */
  const px=W-38,sol=HZ-17;phare={x:px,y:sol-55};
  crete(W-96,W,[[W-96,3],[W-76,-6],[W-62,-8],[px-14,-17],[px+14,-17],[W-12,-13],[W,-22]],'#4a3064','#6a4070',26);
  q.fillStyle='#3a2450';q.fillRect(W-96,HZ-1,96,5);
  for(let i=0;i<22;i++){const x=W-94+r()*92,y=HZ+1+r()*4;ovale(q,x,y,5+r()*9,3+r()*4,r()<.5?'#3a2450':'#53345f')}
  q.fillStyle='rgba(255,190,130,.55)';for(let i=0;i<16;i++)q.fillRect(W-90+r()*60,HZ-2-r()*9,3+r()*6,1);
  q.fillStyle='rgba(255,240,210,.7)';for(let i=0;i<14;i++)q.fillRect(W-100+i*7+r()*4,HZ+4+r()*2,4+r()*6,1);
  q.fillStyle='#4c3260';q.fillRect(px-11,sol-4,22,5);q.fillStyle='#3a2450';q.beginPath();q.moveTo(px-7,sol-4);q.lineTo(px-4,sol-48);q.lineTo(px+4,sol-48);q.lineTo(px+7,sol-4);q.fill();
  q.fillStyle='rgba(255,200,140,.55)';q.beginPath();q.moveTo(px-7,sol-4);q.lineTo(px-4,sol-48);q.lineTo(px-2.500,sol-48);q.lineTo(px-4.500,sol-4);q.fill();
  q.fillStyle='#3a2450';q.fillRect(px-7,sol-52,14,4);q.fillStyle='#fff2bc';q.fillRect(px-4,sol-60,8,8);q.fillStyle='#3a2450';q.beginPath();q.moveTo(px-6,sol-60);q.lineTo(px,sol-69);q.lineTo(px+6,sol-60);q.fill();
  lampes=[];for(let i=0;i<34;i++){const x=6+r()*100,y=HZ-3-r()*16*(1-x/130);lampes.push([x,y,r()*7]);q.fillStyle='#ffd88a';q.fillRect(x,y,1.4,1.6);halo(q,x,y,5,'255,210,130',.3)}
  const fond=H-HZ;
  q.fillStyle=degrade(q,HZ+4,H,[[0,'rgba(245,165,116,0)'],[.001,'#f5a574'],[.1,'#c4708a'],[.26,'#6d4c80'],[.48,'#2e2c5c'],[1,'#080d24']]);q.fillRect(0,HZ+4,W,fond);
  q.fillStyle=degrade(q,HZ,HZ+4,[[0,'#f5a574'],[1,'#f0a076']]);q.fillRect(0,HZ,W-96,4);
  for(let i=0;i<W*2.1;i++){const t=Math.pow(r(),1.6),y=HZ+5+t*fond*.8,w=5+t*54*(.3+r()),h=.6+t*2.2,c=r();ovale(q,r()*W,y,w,h,c<.3?`rgba(255,170,140,${.34*(1-t)})`:c<.5?`rgba(150,120,200,${.22*(1-t*.6)})`:`rgba(10,14,48,${.16+t*.2})`)}
  q.fillStyle='rgba(255,246,214,.9)';q.fillRect(0,HZ-.5,W-96,1);
  /* le reflet du phare */
  for(let i=0;i<12;i++){q.fillStyle=`rgba(255,236,170,${.5*(1-i/12)})`;q.fillRect(px-4+Math.sin(i*2)*3,HZ+6+i*4,8,1.200)}});
 eclats=[];for(let i=0;i<420;i++){const t=Math.pow(r(),1.3),y=HZ+2+t*Math.min(250,H-HZ),sp=16+t*120,x=SX+(r()+r()+r()-1.5)*sp*.8,w=3+r()*(8+t*26);eclats.push([x,y,w,.7+t*2,`rgb(255,${226-t*70|0},${168-t*60|0})`,(.9-t*.65)*(.4+r()*.6),r()*7,1+r()*2])}
 ondes=[];for(let i=0;i<46;i++){const t=r();ondes.push([r()*W,HZ+10+t*t*(H-HZ-20),10+t*46,.7+t*1.4,3+r()*8])}
 voile_=toile(W,H,q=>{q.fillStyle=degrade(q,0,170,[[0,'rgba(6,10,30,.55)'],[1,'rgba(6,10,30,0)']]);q.fillRect(0,0,W,170);
  q.fillStyle=degrade(q,H-230,H,[[0,'rgba(5,8,24,0)'],[1,'rgba(5,8,24,.9)']]);q.fillRect(0,H-230,W,230)})}

function goeland(g,x,y,z,a,bat){g.save();g.translate(x,y);g.rotate(a);g.scale(z,z*bat);g.fillStyle='rgba(52,30,70,.85)';g.fill(G);g.restore()}
const G=new Path2D('M-22 2C-16 -6 -8 -8 -1.500 -1C0 -2.500 2 -2.500 3 -1C9 -9 17 -8 24 -1C16 -5 10 -4 4 2.500C2.500 4.500 -.5 4.500 -2 2.500C-8 -5 -15 -4 -22 2Z');

function image_(ms){const t=ms/1000,q=ecran;q.setTransform(D*K,0,0,D*K,0,0);
 q.drawImage(ciel,0,0,W,H);
 for(const n of nuages){const L=W+n.w,x=((n.x+t*n.v+n.w)%L+L)%L-n.w;q.globalAlpha=n.op;q.drawImage(n.c,x,n.y,n.w,n.h)}q.globalAlpha=1;
 q.drawImage(terre,0,0,W,H);
 /* le faisceau qui tourne */
 const a=(t*.55)%(Math.PI*2),face=Math.max(0,Math.cos(a)),lon=Math.sin(a)*190,{x:px,y:py}=phare;
 let d=q.createLinearGradient(px,0,px+lon+.1,0);d.addColorStop(0,'rgba(255,240,190,.42)');d.addColorStop(1,'rgba(255,240,190,0)');q.fillStyle=d;q.beginPath();q.moveTo(px,py-2);q.lineTo(px+lon,py-20);q.lineTo(px+lon,py+14);q.lineTo(px,py+2);q.fill();
 halo(q,px,py,22+face*22,'255,236,170',.55+face*.4);
 for(let i=0;i<lampes.length;i+=3){const[x,y,p]=lampes[i];const o=Math.sin(t*1.7+p);if(o>.4)halo(q,x,y,5,'255,226,160',(o-.4))}
 /* la houle et le soleil qui pétille */
 for(const[x,y,w,h,v]of ondes){const X=(x+t*v)%(W+w)-w;ovale(q,X,y+Math.sin(t*1.4+x)*1.200,w,h,`rgba(255,190,170,${.09+.06*Math.sin(t+x)})`)}
 for(const[x,y,w,h,c,o,p,v]of eclats){const f=.55+.45*Math.sin(t*v+p);q.globalAlpha=o*f;ovale(q,x+Math.sin(t*.8+p)*2,y,w*(.7+.3*f),h,c)}q.globalAlpha=1;
 /* le bateau, qui se balance */
 if(barque){const k=BK,X=BX-215*k,houle=Math.sin(t*1.15)*3,roulis=Math.sin(t*.8)*.012;
  const h=barque.height;for(let i=0;i<34;i++){const sy=(385-i*5)/440*h,dy=BY-2+i*3.1*k+houle*.3;q.globalAlpha=.42*(1-i/34);q.drawImage(barque,0,sy,barque.width,h*5/440,X+Math.sin(i*1.7+t*1.8)*(1+i*.24),dy,430*k,2.6*k+.4)}q.globalAlpha=1;
  q.save();q.translate(BX,BY+houle);q.rotate(roulis);q.translate(-BX,-BY);q.drawImage(barque,X,BY-385*k,430*k,440*k);
  if(!options().modele){const lx=X+92*k,ly=BY-13*k;halo(q,lx,ly,34,'255,190,100',.66+.1*Math.sin(t*9)+.05*Math.sin(t*23));q.fillStyle='#fff0c0';q.beginPath();q.arc(lx,ly,3*k,0,7);q.fill()}q.restore();
  for(let i=0;i<30;i++){const u=Math.sin(i*12.9),v=(i*.618)%1;ovale(q,BX+u*150*k+Math.sin(t*1.3+i)*4,BY+2+v*9*(1-u*u),6+(i*7)%20,1,`rgba(255,226,190,${.22+.22*Math.sin(t*2+i)**2})`)}}
 /* les goélands */
 [[96,184,.8,-.1,0],[132,206,.5,.08,2],[70,156,.36,-.04,4]].forEach(([x,dy,z,an,p])=>goeland(q,x+Math.sin(t*.23+p)*26,HZ-dy+Math.sin(t*.7+p)*5,z,an,.75+.35*Math.sin(t*3.2+p)));
 q.drawImage(voile_,0,0,W,H);
}

const couche=matchMedia('(orientation:landscape) and (max-height:560px)');
const immobile=matchMedia('(prefers-reduced-motion:reduce)');
function taille(){const w=window.innerWidth,h=window.innerHeight;
 D=Math.min(2,window.devicePixelRatio||1);K=couche.matches?h/600:Math.min(w/390,h/700);W=Math.round(w/K);H=Math.round(h/K);
 /* le bateau se place entre le titre et le bouton Pêcher, l'horizon suit */
 const haut=document.querySelector('.cartel').getBoundingClientRect().bottom/K,bas=couche.matches?H-40:document.getElementById('pecher').getBoundingClientRect().top/K;
 BY=Math.round(bas-(couche.matches?20:52));BK=Math.max(.52,Math.min(.865,(BY-haut-20)/345));HZ=Math.round(BY-148*BK/.865);
 const libre=couche.matches?Math.round((w-360)/K):W;BX=libre*.513;SX=libre*.67;
 cv.width=Math.round(w*D);cv.height=Math.round(h*D);preparer();peindreBateau();image_(performance.now())}

let avant=0;
function boucle(ms){requestAnimationFrame(boucle);if(ms-avant<30||immobile.matches)return;avant=ms;image_(ms)}
let vu='';
function portrait(){const v=av&&av.v2;if(!v||!window.Marin||JSON.stringify(v)===vu)return;vu=JSON.stringify(v);
 Marin.pret().then(()=>document.getElementById('tete').replaceChildren(Marin.etapes({type:'portrait',choix:v,taille:160,vite:true})[0].faire()))}
const nommer=n=>{if(n)document.getElementById('nom').textContent=n};
window.Hub={moi(a,nom){av=a;nommer(nom);portrait();requestAnimationFrame(taille)},
 bateau(c){coque=c||null;try{localStorage.setItem('bd_hub_bateau',JSON.stringify(coque))}catch(e){}peindreBateau();image_(performance.now())}};
try{nommer(localStorage.getItem('bd_pseudo'))}catch(e){}
taille();portrait();requestAnimationFrame(boucle);
let attente=0;addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(taille,120)});
/* les polices arrivées, le nom du bateau se repeint juste */
if(document.fonts)Promise.all([document.fonts.load('700 20px Oswald'),document.fonts.load('900 30px PF')]).then(taille);

/* toucher un bouton : on s'enfonce, le noir tombe, on y va */
const voile=document.getElementById('voile');
document.querySelectorAll('#ui a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();a.classList.add('choisi');if(navigator.vibrate)navigator.vibrate(20);voile.className='ferme';setTimeout(()=>location.href=a.getAttribute('href'),390)}));
addEventListener('pageshow',e=>{if(e.persisted){voile.className='';document.querySelectorAll('.choisi').forEach(a=>a.classList.remove('choisi'))}});
})();
