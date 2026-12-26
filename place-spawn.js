/* La Place : le lieu d'apparition. On marche au doigt (glisser = manette, toucher = y aller).
   Page indépendante : elle ne sert à aucun autre écran. */
(async function(){
const $=i=>document.getElementById(i),cv=$('jeu'),G=cv.getContext('2d');
if(!location.hash)history.replaceState(null,'',location.pathname+location.search+'#soir');
try{await Promise.all(['700 14px Oswald','500 9px Oswald'].map(f=>document.fonts.load(f)))}catch(e){}
const DPR=Math.min(2,window.devicePixelRatio||1);let S,VH;
const LW=1100,Y0=316,HZS=230,BG=1.37;let LH;
const fond=document.createElement('canvas'),F=fond.getContext('2d');
let av=null;try{av=JSON.parse(localStorage.getItem('bd_avatar'))}catch(e){}
const perso=apparence(av&&typeof av==='object'?av:{bas:0,haut:8,peau:2,barbe:3,veste:45,coiffe:16,chapeau:0,cheveux:3,pantalon:0,souliers:0,chaussures:11});

/* ---------- petits outils de dessin ---------- */
let g;
const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)},P=(f,...p)=>{g.fillStyle=f;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.fill()};
const GR=(y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
const E=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const T=(c,w,...p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke()};
const halo=(x,y,r,col)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
let graine=7;const al=()=>(graine=(graine*16807)%2147483647)/2147483647;
/* un dessin fait une fois pour toutes ; (0,0) = le pied de l'objet */
function image(x0,y0,w,h,f){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const avant=g;g=c.getContext('2d');g.scale(2,2);g.translate(-x0,-y0);f();g=avant;return{c,x0,y0,w,h}}
const lueur=image(-64,-64,128,128,()=>halo(0,0,64,'rgba(255,200,115,.6)'));

/* ---------- les objets ---------- */
const lampadaire=image(-20,-200,40,210,()=>{E(0,0,14,4.5,'rgba(0,0,0,.55)');T('#17131b',5.5,0,-2,0,-170);T('rgba(255,200,130,.35)',1,2,-8,2,-166);P('#17131b',-8,0,-5,-16,5,-16,8,0);R(-9,-188,18,19,'#ffe2a0');T('#17131b',1.6,0,-188,0,-169);T('#17131b',1.6,-9,-188,-9,-169,9,-169,9,-188);P('#17131b',-13,-188,0,-199,13,-188)});
const etal=image(-60,-105,125,120,()=>{E(2,2,58,8,'rgba(0,0,0,.5)');R(-46,-86,4,86,'#2a1c18');R(42,-86,4,86,'#2a1c18');R(-50,-36,100,36,GR(-36,0,'#62463a','#2a1c18'));for(let i=-38;i<50;i+=12)R(i,-32,1.2,32,'rgba(0,0,0,.45)');R(-54,-41,108,6,'#94705a');R(-48,-49,96,8,'#c4dcea');
 for(let i=0;i<8;i++){const x=-40+i*11.4,c=i%3?'#9ab0c4':'#d8826a';E(x,-48,6.4,2.6,c);P(c,x+5,-48,x+10,-52,x+10,-44);R(x-4,-49,1.2,1.2,'#101018')}
 for(let i=0;i<9;i++){const x=-58+i*13,c=i%2?'#e8dcc8':'#a83c40';P(c,x+3,-100,x+16,-100,x+13,-80,x,-80);E(x+6.5,-80,6.5,4.6,c)}R(-56,-103,116,4,'#1a1218');R(-2,-72,6,9,'#ffdf9a');
 R(-28,-30,56,15,'#171016');g.font='500 9px Oswald';g.textAlign='center';g.fillStyle='#ffd6a4';g.fillText('MARÉE DU JOUR',0,-19)});
const banc=chat=>image(-46,-60,96,70,()=>{E(2,1,46,7,'rgba(0,0,0,.5)');for(const i of[-34,34])T('#17141c',4,i,0,i,-40);for(const[y,c]of[[-40,'#6a4a36'],[-30,'#6a4a36'],[-17,'#8a6448']]){R(-40,y,80,6,c);R(-40,y,80,1.2,'rgba(255,205,150,.55)')}
 if(chat){E(14,-27,10,10,'#b87440');E(13,-41,7,6.6,'#b87440');P('#b87440',6,-43,7,-52,12,-46);P('#b87440',20,-43,20,-52,14,-47);R(9,-42,1.8,1.8,'#d8f08a');R(15,-42,1.8,1.8,'#d8f08a');T('#b87440',3.4,22,-21,32,-20,33,-30);E(13,-24,4.4,6.6,'#e8c8a0')}});
const pot=image(-22,-54,44,60,()=>{E(0,1,17,4.5,'rgba(0,0,0,.5)');P(GR(-22,0,'#b0603c','#5a2c1c'),-13,-22,13,-22,9,0,-9,0);R(-14,-25,28,4.4,'#c8744a');for(let i=0;i<30;i++)E((al()-.5)*28,-27-al()*17,4.4,3.4,al()<.5?'#2c5a44':'#3c7254');for(let i=0;i<10;i++)E((al()-.5)*25,-29-al()*19,2.8,2.8,['#ff8a9a','#ffd060','#f0e8ff'][i%3])});
const olivier=image(-60,-150,120,165,()=>{E(4,2,44,9,'rgba(0,0,0,.5)');P(GR(-34,0,'#8a7a74','#3a323a'),-30,-34,30,-34,25,0,-25,0);R(-33,-39,66,7,'#a8948a');T('#4a362a',9,0,-36,-4,-62,3,-84);T('#4a362a',5,-3,-62,-22,-92);T('#4a362a',5,0,-74,22,-100);
 for(const[cx,cy,r]of[[-24,-100,26],[22,-108,28],[-2,-124,28],[2,-92,24],[-34,-86,16],[36,-90,17]]){for(let i=0;i<90;i++){const a=al()*6.3,d=Math.sqrt(al())*r,x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d*.8;E(x,y,3.6,1.7,y<cy-r*.25?'#7c9c78':y>cy+r*.3?'#2c4236':'#4a6a52')}}});
const parasol=c=>image(-56,-124,112,134,()=>{E(2,2,44,8,'rgba(0,0,0,.45)');T('#2a2026',3,0,0,0,-104);P('#1f1a22',-14,0,0,-7,14,0);E(0,-34,28,8,'#c9b4a0');E(0,-36,28,8,'#e4d4c0');for(const s of[-1,1]){const x=s*40;T('#3a2a26',2.6,x-7,0,x-7,-22);T('#3a2a26',2.6,x+7,0,x+7,-22);R(x-10,-25,20,5,'#6a4a36');T('#3a2a26',2.6,x+s*8,-22,x+s*9,-50);R(x+s*9-2,-52,4,14,'#6a4a36')}
 R(-6,-50,5,13,'#2c5a44');R(5,-45,6,8,'#f4ece0');E(-14,-40,2.6,4,'#ffdf9a');
 for(let i=0;i<8;i++){const a=-54+i*13.5;P(i%2?c:'#efe4d2',0,-118,a,-86,a+13.5,-86);E(a+6.75,-86,6.8,4,i%2?c:'#efe4d2')}E(0,-119,3,3,'#d8a968')});
const caisses=image(-40,-66,84,74,()=>{E(2,0,40,6,'rgba(0,0,0,.5)');for(const[x,y,w,h]of[[-34,-28,34,28],[2,-22,30,22],[-22,-54,32,26]]){R(x,y,w,h,GR(y,y+h,'#6a4c38','#2c1e18'));g.strokeStyle='#1a100c';g.lineWidth=1.4;g.strokeRect(x+3,y+3,w-6,h-6);T('#1a100c',1.4,x+3,y+3,x+w-3,y+h-3);R(x,y,w,1.6,'rgba(255,205,150,.6)')}});
const tonneau=image(-20,-48,40,54,()=>{E(1,0,17,4,'rgba(0,0,0,.5)');P(GR(-40,0,'#6a4430','#2c1a12'),-13,0,-17,-20,-13,-40,13,-40,17,-20,13,0);R(-16,-32,32,3,'#171015');R(-16,-10,32,3,'#171015');E(0,-40,13,3.4,'#7a5440')});
const cabane=image(-100,-200,200,215,()=>{E(0,2,92,10,'rgba(0,0,0,.5)');R(-78,-112,156,112,GR(-112,0,'#3a262a','#4a302a'));for(let x=-68;x<78;x+=12)R(x,-112,1.6,112,'rgba(0,0,0,.4)');R(-78,-112,2,112,'rgba(150,180,255,.4)');
 P('#140e14',-94,-108,-48,-166,48,-166,94,-108);for(let i=1;i<7;i++)T('rgba(0,0,0,.55)',1.2,-94+i*7,-108-i*9,94-i*7,-108-i*9);T('rgba(160,185,255,.5)',1.6,-94,-108,-48,-166,48,-166);R(36,-188,15,28,'#140e14');R(-94,-110,188,6,'#08060a');
 R(-24,-78,48,78,'#0b080c');R(-20,-74,40,74,GR(-74,0,'#ffd28c','#b0662e'));for(let x=-12;x<20;x+=9)R(x,-74,1,74,'rgba(90,45,20,.3)');R(-12,-62,24,15,'#4a2616');R(-10,-60,20,11,'#d9b078');E(-1,-54.5,6,2.8,'#3e5660');R(-20,-26,40,3,'#5a2e1c');
 for(const x of[-64,36]){R(x-3,-80,34,36,'#0b080c');R(x,-77,28,30,GR(-77,-47,'#ffd690','#dd8c46'));R(x+13,-77,2,30,'#2a1810');R(x,-63,28,2,'#2a1810');R(x-4,-44,36,4,'#3a2620');for(let i=0;i<7;i++)E(x+i*4.6,-46,3,2.6,i%2?'#ff8a9a':'#3c7254')}
 R(-44,-104,88,19,'#120c10');g.strokeStyle='rgba(216,169,104,.75)';g.lineWidth=1;g.strokeRect(-41.5,-101.5,83,14);g.font='700 10px Oswald';g.textAlign='center';g.fillStyle='#ffd6a4';g.fillText('MA CABANE',0,-90.5);
 g.lineWidth=5;g.strokeStyle='#8a3030';g.beginPath();g.arc(63,-22,11,0,7);g.stroke();g.strokeStyle='#c8c0b8';g.setLineDash([6,11.3]);g.stroke();g.setLineDash([])});
const fontaine=image(-150,-235,300,285,()=>{E(0,14,146,42,'rgba(0,0,0,.45)');E(0,8,134,38,'#2b2632');R(-134,-14,268,22,GR(-14,8,'#8a7a78','#3a323c'));E(0,8,134,38,'rgba(0,0,0,0)');for(let i=-6;i<=6;i++){const x=i*20.5,y=-14+38*Math.sqrt(1-(x/134)**2);T('rgba(0,0,0,.3)',1.2,x,y,x,y+21)}
 E(0,-14,134,38,'#b4a094');E(0,-14,121,32,'#182a46');E(0,-11,111,27,'#24507a');
 const br=GR(-222,-64,'#ecbc7c','#6a4228');P(GR(-66,-10,'#a8928a','#453c46'),-24,-8,-16,-58,16,-58,24,-8);E(0,-8,30,8,'#6a5a60');R(-28,-68,56,11,'#b8a298');R(-28,-68,56,1.6,'#e8d8c8');
 g.strokeStyle=br;g.lineCap='round';g.lineWidth=11;g.beginPath();g.moveTo(0,-74);g.lineTo(0,-194);g.stroke();g.beginPath();g.moveTo(-50,-120);g.quadraticCurveTo(-40,-70,0,-74);g.quadraticCurveTo(40,-70,50,-120);g.stroke();
 P(br,-62,-112,-52,-138,-38,-114);P(br,62,-112,52,-138,38,-114);T(br,7,-32,-176,32,-176);E(-32,-176,5.6,5.6,br);E(32,-176,5.6,5.6,br);g.lineWidth=7;g.beginPath();g.arc(0,-208,13,0,7);g.stroke();T('rgba(255,235,200,.7)',1.6,-3,-84,-3,-190)});

/* x,y : le pied ; rx,ry : ce qu'on ne traverse pas ; l : lumière à cette hauteur */
const O=[];const poser=(img,x,y,rx,ry,l)=>O.push({img,x,y,rx,ry,l});
for(const x of[70,400,700,1030])poser(lampadaire,x,384,9,5,178);
poser(fontaine,550,520,138,40);
poser(etal,220,500,58,14,68);
poser(olivier,372,452,34,10);poser(olivier,728,452,34,10);
poser(parasol('#a83c40'),900,520,60,14,40);poser(parasol('#2c5a70'),990,640,60,14,40);
poser(banc(false),330,640,44,9);poser(banc(true),780,640,44,9);
for(const[x,y]of[[286,640],[824,640],[448,462],[652,462],[814,500],[60,560],[1062,780]])poser(pot,x,y,14,6);
poser(cabane,135,630,84,16,60);
poser(caisses,52,440,36,10);poser(tonneau,112,430,15,7);poser(tonneau,1066,430,15,7);
poser(lampadaire,250,800,9,5,178);poser(lampadaire,860,800,9,5,178);
poser(caisses,1040,880,36,10);poser(olivier,70,880,34,10);

/* ---------- le sol (une fois) ---------- */
let sol;
function paver(){sol=document.createElement('canvas');const k=1.5;sol.width=LW*k;sol.height=(LH-Y0)*k;g=sol.getContext('2d');g.scale(k,k);g.translate(0,-Y0);graine=11;
 R(0,Y0,LW,LH-Y0,GR(Y0,LH,'#433b48','#16131c'));
 for(let j=0,y=Y0+10;y<LH;j++){const h=Math.min(30,9+j*1.3),w=h*2.6;for(let x=-(j%2)*w/2;x<LW;x+=w){const v=al();R(x+1,y+1,w-2,h-2,v<.5?'rgba(255,215,190,'+(v*.09)+')':'rgba(0,0,0,'+((v-.5)*.3)+')');R(x+1,y+1,w-2,1,'rgba(255,220,190,.08)')}R(0,y,LW,1.2,'rgba(0,0,0,.45)');y+=h}
 R(0,Y0,LW,9,GR(Y0,Y0+9,'#74646a','#2a2530'));R(0,Y0,LW,1.6,'rgba(200,220,255,.6)');
 /* allées claires vers la cabane et vers la barque */
 for(const[a,b,c,d]of[[550,704,150,640],[550,704,905,400]])for(let i=0;i<=40;i++){const t=i/40;g.save();g.translate(a+(c-a)*t,b+(d-b)*t);g.scale(1,.42);halo(0,0,52,'rgba(216,180,140,.075)');g.restore()}
 /* la rose des vents, là où l'on apparaît */
 g.save();g.translate(550,704);g.scale(1,.36);for(const[r,c,w]of[[140,'rgba(216,169,104,.6)',3.4],[126,'rgba(216,169,104,.3)',1.6],[80,'rgba(216,169,104,.3)',1.6]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(0,0,r,0,7);g.stroke()}
 for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);const l=i%2?80:124;P('rgba(232,200,150,.5)',0,-l,12,-20,0,0);P('rgba(120,80,50,.6)',0,-l,-12,-20,0,0);g.restore()}g.restore();
 /* les bittes et la chaîne du quai (ouvert devant la passerelle) */
 for(let x=24;x<LW;x+=74){if(Math.abs(x-905)<60)continue;if(x+74<LW&&Math.abs(x+74-905)>=60){g.strokeStyle='#5c5664';g.lineWidth=1.8;g.beginPath();g.moveTo(x,Y0+3);g.quadraticCurveTo(x+37,Y0+20,x+74,Y0+3);g.stroke()}E(x,Y0+15,10,3.4,'rgba(0,0,0,.6)');P('#17141c',x-6,Y0+15,x-4.6,Y0-3,x+4.6,Y0-3,x+6,Y0+15);E(x,Y0-3,7,3.6,'#2c2832');R(x+1.4,Y0,1.6,13,'rgba(180,205,255,.55)')}
 /* flaques de lumière des réverbères */
 g.globalCompositeOperation='lighter';for(const o of O)if(o.l){g.save();g.translate(o.x,o.y+4);g.scale(1,.34);halo(0,0,o.l>100?120:100,'rgba(150,100,55,.4)');g.restore()}g.globalCompositeOperation='source-over'}

/* ---------- les barques, les mouettes, les gerbes d'eau ---------- */
function barque(x,y,w,coque,fanion,t){const b=Math.sin(t*1.3+x)*1.8;g.save();g.translate(x,y+b);g.rotate(Math.sin(t*.9+x)*.02);R(-1,-92,2.6,92,'#1a1218');T('rgba(200,210,240,.35)',.7,0,-90,-w/2+5,-6);T('rgba(200,210,240,.35)',.7,0,-90,w/2-5,-6);P(fanion,1,-90,1,-77,22,-83);
 P(coque,-w/2,-14,w/2,-17,w/2-18,8,-w/2+20,8);R(-w/2,-17,w,4,'#d8c4a8');R(-w*.3,-30,w*.26,14,'#2a2030');R(-w*.25,-27,7,7,'#ffd690');g.restore();
 for(let i=0;i<7;i++)R(x-w/2+((i*37)%w),y+12+i*2.2+Math.sin(t*2+i)*1,6+(i%3)*5,1,'rgba(200,215,255,.22)')}
const mouettes=[[462,628],[500,606],[668,596],[300,548],[760,790],[420,830]].map(([x,y],i)=>({x0:x,y0:y,x,y,z:0,vol:0,s:i%2?1:-1,i}));
function mouette(m,t){const picore=!m.vol&&Math.sin(t*3+m.i*2)>.7;g.save();g.translate(m.x,m.y-m.z);g.scale(m.s,1);
 if(!m.vol){E(0,0,9,2.6,'rgba(0,0,0,.4)');T('#e2a44a',1.2,-2,-5,-2,0);T('#e2a44a',1.2,2,-5,2,0);E(0,-9,9,5.6,'#dfe3ee');P('#7a8298',-13,-9,-2,-13,3,-9,-3,-7);const hy=picore?-5:-16;E(7,hy,4.6,4.4,'#f0f2f8');P('#e2a44a',10.6,hy-1,16,hy+1,10.6,hy+1.6);R(8,hy-2,1.4,1.4,'#14101a')}
 else{const a=Math.sin(t*18+m.i)*9;E(0,-9,9,4.6,'#dfe3ee');E(8,-12,4,3.8,'#f0f2f8');P('#c4cadc',-2,-11,-14,-11-a,5,-9);P('#eef0f6',0,-9,-8,-9-a*1.2,7,-8);P('#e2a44a',11,-13,16,-11,11,-11)}g.restore()}

/* ---------- le joueur ---------- */
const moi={x:550,y:706,vx:0,vy:0,pas:0,marche:0,course:0,cap:0,n:0,geste:null,gt:0,attente:0};
const libre=(x,y)=>x>24&&x<LW-24&&y>Y0+34&&y<LH-118&&!O.some(o=>((x-o.x)/(o.rx+13))**2+((y-o.y)/(o.ry+8))**2<1);
let but=null,doigt=null,cam={x:0,y:0},piece=null;
const echelle=y=>2+(y-Y0)/620*.72;
const toile=()=>{const w=innerWidth,h=innerHeight;cv.width=Math.round(w*DPR);cv.height=Math.round(h*DPR);S=cv.width/390;VH=cv.height/S;LH=Math.max(1010,Math.round(VH+230));
 fond.width=cv.width;const H=Math.round(VH);fond.height=cv.height;if(!location.hash)return;Scene.moi(null);Scene.taille(H,2,HZS/H+.14);Scene.lieu('joliette');paver()};
toile();addEventListener('resize',toile);

cv.addEventListener('pointerdown',e=>{if(doigt)return;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);doigt={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,t:performance.now(),glisse:false}});
cv.addEventListener('pointermove',e=>{if(!doigt||e.pointerId!==doigt.id)return;doigt.x=e.clientX;doigt.y=e.clientY;if(Math.hypot(doigt.x-doigt.x0,doigt.y-doigt.y0)>12)doigt.glisse=true;
 /* la manette suit le doigt : on peut faire demi-tour sans le lever */
 const dx=doigt.x-doigt.x0,dy=doigt.y-doigt.y0,d=Math.hypot(dx,dy);if(d>72){doigt.x0=doigt.x-dx/d*72;doigt.y0=doigt.y-dy/d*72}});
const lacher=e=>{if(!doigt||e.pointerId!==doigt.id)return;if(e.type==='pointerup'&&!doigt.glisse&&performance.now()-doigt.t<450){const k=390/innerWidth,x=doigt.x*k+cam.x,y=Math.max(Y0+36,doigt.y*k+cam.y);but={x,y,court:Math.hypot(x-moi.x,y-moi.y)>240,bloque:0,n:0}}doigt=null};
cv.addEventListener('pointerup',lacher);cv.addEventListener('pointercancel',lacher);
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});

const GESTES=['salut','joie','danse'],NOMS={salut:'Saluer',joie:'Sauter',danse:'Danser'};let ig=0;
const faire=n=>{moi.geste=n;moi.gt=0;moi.cap=0;but=null};
$('geste').onclick=()=>{faire(GESTES[ig]);ig=(ig+1)%3;$('geste').textContent=NOMS[GESTES[ig]]};

const ZONES=[{x:135,y:662,r:78,txt:'Entrer dans ma cabane',va:'creation.html#changer'},{x:905,y:372,r:84,txt:'Aller pêcher',va:'port.html'},{x:550,y:584,r:92,txt:'Faire un vœu',voeu:1}];
let zone=null;
$('aller').onclick=()=>{const z=zone;if(!z)return;if(z.voeu){faire('montre');piece={t:0,x:moi.x,y:moi.y-70*echelle(moi.y)/2};return}$('voile').style.opacity=1;setTimeout(()=>location.href=z.va,500)};

/* ---------- la boucle ---------- */
function avancer(dt,t){
 let dx=0,dy=0,v=0,court=false;
 if(doigt&&doigt.glisse){const x=doigt.x-doigt.x0,y=doigt.y-doigt.y0,d=Math.hypot(x,y);if(d>8){dx=x/d;dy=y/d;court=d>58;v=court?196:42+Math.min(1,d/48)*58;but=null;moi.geste=null}}
 else if(but){const x=but.x-moi.x,y=but.y-moi.y,d=Math.hypot(x,y);if(d<5)but=null;else{dx=x/d;dy=y/d;court=but.court&&d>60;v=court?196:Math.min(100,40+d*2);moi.geste=null}}
 const k=Math.min(1,dt*(v?9:12));moi.vx+=(dx*v-moi.vx)*k;moi.vy+=(dy*v*.78-moi.vy)*k;
 const ax=moi.x,ay=moi.y,nx=moi.x+moi.vx*dt,ny=moi.y+moi.vy*dt;
 if(libre(nx,ny)){moi.x=nx;moi.y=ny}else if(libre(nx,moi.y+Math.sign(moi.vy||1)*0)&&Math.abs(moi.vx)>8){moi.x=nx}else if(libre(moi.x,ny)&&Math.abs(moi.vy)>8){moi.y=ny}
 else{ /* face à un obstacle : on le contourne */
   const sp=Math.hypot(moi.vx,moi.vy);if(sp>8){const a=Math.atan2(moi.vy,moi.vx);for(const d of[.7,-.7,1.3,-1.3]){const x=moi.x+Math.cos(a+d)*sp*dt,y=moi.y+Math.sin(a+d)*sp*dt;if(libre(x,y)){moi.x=x;moi.y=y;break}}}}
 const fx=moi.x-ax,fy=(moi.y-ay)/.78,fait=Math.hypot(fx,fy),vit=fait/Math.max(dt,.001);
 if(but){but.n+=dt;but.bloque=vit<18?but.bloque+dt:0;if(but.bloque>.5||but.n>9)but=null}
 const bouge=vit>6;moi.marche+=((bouge?1:0)-moi.marche)*Math.min(1,dt*(bouge?10:8));moi.course+=((bouge&&vit>135?1:0)-moi.course)*Math.min(1,dt*6);
 if(bouge){moi.pas+=Marcheur.avance(fait,moi.course,echelle(moi.y));const a=Math.atan2(fx,fy);moi.cap+=Math.atan2(Math.sin(a-moi.cap),Math.cos(a-moi.cap))*Math.min(1,dt*13);moi.attente=0}
 else{moi.attente+=dt;
   /* à l'arrêt, il finit son pas puis se tourne peu à peu vers nous */
   const pose=Math.round(moi.pas/Math.PI)*Math.PI;moi.pas+=(pose-moi.pas)*Math.min(1,dt*6);
   if(moi.attente>1.4)moi.cap+=(0-moi.cap)*Math.min(1,dt*5);
   if(moi.attente>7&&!moi.geste){faire(['regarde','etire','gratte','poches'][Math.random()*4|0]);moi.attente=0}}
 if(moi.geste){moi.gt+=dt;if(moi.gt>Marcheur.DUREES[moi.geste])moi.geste=null}
 for(const m of mouettes){if(!m.vol&&Math.hypot(moi.x-m.x,moi.y-m.y)<(moi.course>.5?120:66)){m.vol=.001;m.s=m.x>moi.x?1:-1}
   if(m.vol){m.vol+=dt;if(m.vol<3){m.x+=m.s*150*dt;m.z+=(95+m.vol*30)*dt;m.y-=20*dt}if(m.vol>14&&Math.hypot(moi.x-m.x0,moi.y-m.y0)>190){m.vol=0;m.x=m.x0;m.y=m.y0;m.z=0}}}
 if(piece){piece.t+=dt;if(piece.t>1.7)piece=null}
 zone=ZONES.find(z=>Math.hypot(moi.x-z.x,(moi.y-z.y)*1.3)<z.r)||null;
 const b=$('aller');b.classList.toggle('cache',!zone);if(zone&&b.textContent!==zone.txt)b.textContent=zone.txt;$('geste').style.display=zone?'none':'';if(zone)$('aide').style.opacity=0;
}
function camera(dt,net){const cx=Math.max(0,Math.min(LW-390,moi.x-195+moi.vx*.3)),cy=Math.max(0,Math.min(LH-VH,moi.y-VH*.71+moi.vy*.3)),k=net?1:Math.min(1,dt*4);cam.x+=(cx-cam.x)*k;cam.y+=(cy-cam.y)*k}
function peindre(t){
 const cx=Math.round(cam.x*S)/S,cy=Math.round(cam.y*S)/S;
 F.setTransform(1,0,0,1,0,0);F.clearRect(0,0,fond.width,fond.height);F.setTransform(S,0,0,S,0,0);Scene.fond(F,t);
 G.setTransform(S,0,0,S,0,0);G.fillStyle='#0a0e18';G.fillRect(0,0,390,VH);
 /* le port au loin glisse moins vite que la place */
 const px=-cx*(390*BG-390)/(LW-390),py=Y0-(HZS+4)*BG-cy;G.drawImage(fond,0,0,fond.width,(HZS+44)*S,px,py,390*BG,(HZS+44)*BG);
 G.translate(-cx,-cy);g=G;
 barque(250,Y0-10,118,'#2c4a66','#e8dcc8',t);barque(640,Y0-14,96,'#6a2c30','#e8b860',t);barque(905,Y0-6,140,'#8a3a34','#ffd6a4',t);
 G.drawImage(sol,0,Y0,LW,LH-Y0);
 /* la passerelle vers la barque */
 P('#4a3830',884,Y0-8,926,Y0-8,942,Y0+46,868,Y0+46);for(let i=0;i<6;i++)R(884-i*3,Y0-4+i*9,42+i*6,1.6,'rgba(0,0,0,.45)');T('rgba(255,210,160,.5)',1.4,884,Y0-8,868,Y0+46);T('rgba(255,210,160,.5)',1.4,926,Y0-8,942,Y0+46);
 if(but){const p=1+Math.sin(t*7)*.12;G.strokeStyle='rgba(255,205,140,.9)';G.lineWidth=2.4;G.beginPath();G.ellipse(but.x,but.y,15*p,6*p,0,0,7);G.stroke()}
 /* du plus loin au plus proche */
 const liste=O.map(o=>({y:o.y,f:()=>{const i=o.img;if(o.x+i.x0>cx+390||o.x+i.x0+i.w<cx||o.y+i.y0>cy+VH||o.y+i.y0+i.h<cy)return;
     const devant=i.h>100&&o.y>moi.y&&Math.abs(o.x-moi.x)<i.w*.36&&o.y+i.y0<moi.y-20;if(devant)G.globalAlpha=.45;G.drawImage(i.c,o.x+i.x0,o.y+i.y0,i.w,i.h);G.globalAlpha=1;if(o.img===fontaine)eau(o,t)}}));
 for(const m of mouettes)liste.push({y:m.vol?9999:m.y,f:()=>mouette(m,t)});
 liste.push({y:moi.y,f:()=>{const e=echelle(moi.y),w=Marcheur.vue(moi.cap,moi.n);if(w.n!==moi.n){moi.n=w.n;moi.tour=t}const serre=Math.max(0,1-(t-(moi.tour||-9))/.11)*.14;
   G.save();G.translate(moi.x,moi.y);G.scale(1-serre,1);G.translate(-moi.x,-moi.y);
   Marcheur.dessiner(G,moi.x,moi.y,{perso,vue:w.vue,q:w.q,face:w.face,phase:moi.pas,marche:moi.marche,course:moi.course,t,cligne:t%3.4<.13,e,geste:moi.geste,gt:moi.gt});g=G;G.restore()}});
 liste.sort((a,b)=>a.y-b.y).forEach(o=>o.f());
 /* les lumières, par-dessus */
 G.globalCompositeOperation='lighter';
 for(const o of O)if(o.l){const r=o.l>100?64:52,p=1+Math.sin(t*3+o.x)*.03;G.drawImage(lueur.c,o.x-r*p,o.y-o.l-r*p,2*r*p,2*r*p)}
 for(const[a,b,s]of[[70,400,46],[400,700,30],[700,1030,46]]){const y=384-176;G.globalCompositeOperation='source-over';G.strokeStyle='rgba(20,16,24,.85)';G.lineWidth=1;G.beginPath();G.moveTo(a,y);G.quadraticCurveTo((a+b)/2,y+s*2,b,y);G.stroke();
   for(let i=1;i<14;i++){const u=i/14,x=a+(b-a)*u,h=y+4*u*(1-u)*s+4+Math.sin(t*1.6+i+a)*1;E(x,h,2.4,3.2,'#ffe6b0');G.globalCompositeOperation='lighter';G.drawImage(lueur.c,x-13,h-13,26,26);G.globalCompositeOperation='source-over'}}
 if(piece){const u=Math.min(1,piece.t/.8),x=piece.x+(550-piece.x)*u,y=piece.y+(540-piece.y)*u-110*4*u*(1-u);
   if(u<1){E(x,y,4*Math.abs(Math.cos(t*14))+.8,4,'#ffd860')}else{const k=(piece.t-.8)/.9;G.strokeStyle='rgba(190,235,255,'+(1-k)+')';G.lineWidth=2;G.beginPath();G.ellipse(550,540,6+k*44,(6+k*44)*.28,0,0,7);G.stroke();for(let i=0;i<10;i++){const a=i*.63,h=Math.sin(Math.PI*Math.min(1,k*1.4))*24;E(550+Math.cos(a)*k*34,540-h*(1+(i%3)*.3)+Math.sin(a)*k*9,1.8,1.8,'rgba(255,225,140,'+(1-k)+')')}}}
 G.globalCompositeOperation='source-over';
 /* la manette, sous le doigt */
 G.setTransform(S,0,0,S,0,0);if(doigt&&doigt.glisse){const k=390/innerWidth,x=doigt.x0*k,y=doigt.y0*k,dx=(doigt.x-doigt.x0)*k,dy=(doigt.y-doigt.y0)*k,d=Math.hypot(dx,dy),m=Math.min(1,56/(d||1));
   G.fillStyle='rgba(6,10,20,.35)';G.strokeStyle=d*(1/k)>58?'rgba(255,200,130,.95)':'rgba(255,255,255,.45)';G.lineWidth=2;G.beginPath();G.arc(x,y,54,0,7);G.fill();G.stroke();E(x+dx*m,y+dy*m,22,22,'rgba(255,214,164,.88)')}
}
function eau(o,t){g=G;G.globalCompositeOperation='lighter';
 for(const s of[-1,1])for(const[d,h]of[[102,76],[68,108]]){G.strokeStyle='rgba(150,215,255,.3)';G.lineWidth=2.6;G.beginPath();G.moveTo(o.x+s*20,o.y-60);G.quadraticCurveTo(o.x+s*d*.62,o.y-60-h,o.x+s*d,o.y-14);G.stroke();
   for(let i=0;i<20;i++){const u=(i/20+t*.9+d*.01)%1,x=o.x+s*(20+(d-20)*u),y=o.y-60-h*2*u*(1-u)+46*u*u;R(x+Math.sin(i*7+t*9)*1.6,y,1.8,1.8,'rgba(220,242,255,.85)')}
   const r=(t*1.6+d*.02+s)%1;G.strokeStyle='rgba(180,230,255,'+(.6*(1-r))+')';G.lineWidth=1.2;G.beginPath();G.ellipse(o.x+s*d,o.y-13,3+r*16,(3+r*16)*.3,0,0,7);G.stroke()}
 G.globalCompositeOperation='source-over'}
let avant=performance.now(),T0=0;
function image_(now){const dt=Math.min(.05,(now-avant)/1000);avant=now;T0+=dt;avancer(dt,T0);camera(dt);peindre(T0);requestAnimationFrame(image_)}
camera(0,true);faire('joie');peindre(0);$('voile').style.opacity=0;setTimeout(()=>$('aide').style.opacity=0,6000);
window.__place={moi,cam,libre,O,pas(dt){T0+=dt;avancer(dt,T0);camera(dt);peindre(T0)},auto:true};
if(!location.search.includes('film'))requestAnimationFrame(image_);
})();
