/* Le Quai : un long quai à parcourir au doigt, du couchant à la nuit. Page indépendante (quai.html). */
(async function(){
const $=i=>document.getElementById(i),cv=$('jeu'),G=cv.getContext('2d');
try{await Promise.all(['700 14px Oswald','300 12px Oswald'].map(f=>document.fonts.load(f)))}catch(e){}
const W=390;let H,K,HZ,QY,t=0;
const mk=(w,h,k=K)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const g=c.getContext('2d');g.scale(k,k);return[c,g]};
K=2;
let n=9;const al=()=>(n=(n*16807)%2147483647)/2147483647;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,k)=>a+(b-a)*k,doux=k=>{k=cl(k);return k*k*(3-2*k)};
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const m=(a,b,k,o=1)=>{const x=rgb(a),y=rgb(b);return`rgba(${x.map((v,i)=>Math.round(mix(v,y[i],k))).join(',')},${o})`};
const halo=(g,x,y,r,col,mid)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);if(mid)q.addColorStop(.35,mid);q.addColorStop(1,col.replace(/[\d.]+\)$/,'0)'));g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r)};
const P=(g,f,p)=>{g.fillStyle=f;g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill()};
const L=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke()};
const E=(g,x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};

/* ---- ciel : du couchant à la nuit ---- */
const CIEL=[['#1d2b5c','#5a4a86','#b8628a','#f08a6a','#ffc476'],['#0c1440','#27275e','#5c3a70','#b4566a','#f08a62'],['#030718','#08112e','#101d46','#1e2c5c','#3a3f70']];
const amb=(k,i)=>k<.5?m(CIEL[0][i],CIEL[1][i],k*2):m(CIEL[1][i],CIEL[2][i],(k-.5)*2);
/* nuages : des bancs étirés, ventre allumé */
function banc(w,h,dessous){const[c,g]=mk(w+60,h+60);g.filter='blur(1.4px)';
 for(let i=0;i<90;i++){const u=al(),x=30+u*w,e=Math.max(0,Math.sin(u*Math.PI))**.7*(.55+.45*Math.sin(u*17+al())),r=2+al()*h*.34*Math.max(.15,e);E(g,x,30+h*.72-r*.7-al()*h*.2*Math.max(0,e),r*(1.5+al()),r,dessous)}
 for(let i=0;i<46;i++){const u=al(),x=30+u*w+(al()-.5)*40;E(g,x,30+h*.62+al()*h*.3,14+al()*42,1+al()*2.6,dessous)}
 g.globalCompositeOperation='source-atop';g.filter='none';const q=g.createLinearGradient(0,30,0,30+h);q.addColorStop(0,'rgba(48,32,88,.94)');q.addColorStop(.55,'rgba(122,60,108,.6)');q.addColorStop(1,'rgba(255,200,140,0)');g.fillStyle=q;g.fillRect(0,0,w+60,h+60);return c}
const nuages=[[banc(300,52,'#ff9a72'),-40,150,1],[banc(220,26,'#ffb47e'),210,232,1.6],[banc(340,30,'#ff8c78'),90,300,.8],[banc(180,18,'#ffc890'),-20,352,2.2],[banc(240,20,'#ffb080'),230,385,1.3]];
const etoiles=Array.from({length:230},()=>[al()*W,al()*al()*.92,al()<.06?1.5:.7,al()*6.3]);

/* ---- collines et ville au loin ---- */
function crete(g,w,base,amp,f,col){const p=[[0,base]];for(let x=0;x<=w;x+=6)p.push([x,base-amp*(.55+.3*Math.sin(x*f)+.15*Math.sin(x*f*3.1+2))-al()*1.6]);p.push([w,base]);P(g,col,p)}
const[c1,g1]=mk(760,240);crete(g1,760,240,120,.011,'#6e4a7a');
const[c2,g2]=mk(820,240);crete(g2,820,240,74,.017,'#4a3264');
const fen=[];const[c3,g3]=mk(900,200);
for(let x=0;x<900;){const w=9+al()*16,h=12+al()*26+(al()<.08?28:0),b=200;g3.fillStyle='#2c2048';g3.fillRect(x,b-h,w,h);if(al()<.6)P(g3,'#2c2048',[[x-1,b-h],[x+w/2,b-h-5-al()*5],[x+w+1,b-h]]);for(let y=b-h+4;y<b-4;y+=6)for(let xx=x+2;xx<x+w-2;xx+=4.5)if(al()<.2)fen.push([xx,y,al()]);x+=w+al()*3}
function grue(g,x,b,s){const c='#2c2048';L(g,c,3*s,[[x,b],[x+8*s,b-110*s]]);L(g,c,3*s,[[x+34*s,b],[x+26*s,b-110*s]]);L(g,c,1.2*s,[[x+2*s,b-30*s],[x+30*s,b-60*s],[x+6*s,b-84*s],[x+27*s,b-104*s]]);L(g,c,3.4*s,[[x-26*s,b-110*s],[x+94*s,b-110*s]]);L(g,c,3*s,[[x+17*s,b-110*s],[x+17*s,b-146*s]]);L(g,c,.9*s,[[x-24*s,b-111*s],[x+17*s,b-146*s],[x+92*s,b-111*s]]);L(g,c,.8*s,[[x+17*s,b-146*s],[x+52*s,b-111*s]]);L(g,c,.8*s,[[x+74*s,b-108*s],[x+74*s,b-72*s]]);g.fillStyle=c;g.fillRect(x+66*s,b-72*s,16*s,9*s)}
grue(g3,330,200,.95);grue(g3,452,200,.72);grue(g3,790,200,.85);
/* cargo */
const[cc,gc]=mk(230,70);P(gc,'#241a3e',[[4,46],[222,46],[206,64],[22,64]]);for(let i=0;i<14;i++)for(let j=0;j<(i%5===0?1:2+(i*7)%2);j++){gc.fillStyle=['#3c2450','#2e2a52','#46284a'][(i+j)%3];gc.fillRect(52+i*11,39-j*7,10,6.4)}gc.fillStyle='#2c2046';gc.fillRect(18,22,24,24);gc.fillRect(24,12,12,10);L(gc,'#2c2046',1.4,[[30,12],[30,2]]);


/* ================= le monde ================= */
const Z=1.6,MONDE=3500*Z,NOIR='#1b1030';
const R=(g,x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
const GR=(g,y0,y1,a,b)=>{const q=g.createLinearGradient(0,y0,0,y1);q.addColorStop(0,a);q.addColorStop(1,b);return q};
/* un décor dessiné une fois ; (0,0) = son pied, sur le quai */
function image(x0,y0,w,h,f){const[c,g]=mk(w,h,2.5);g.translate(-x0,-y0);f(g);return{c,x0,y0,w,h}}
const lueur=image(-64,-64,128,128,g=>halo(g,0,0,64,'rgba(255,190,110,.75)','rgba(255,160,90,.2)'));
const lum=(g,x,y,r,a=1)=>{g.globalAlpha=cl(a);g.drawImage(lueur.c,x-r,y-r,2*r,2*r);g.globalAlpha=1};
const lisere=(g,pts,a=.55,w=1)=>L(g,`rgba(255,170,130,${a})`,w,pts);
function planches(g,x,y,w,h,col,pas=9){R(g,x,y,w,h,GR(g,y,y+h,col,'#1e1230'));for(let i=x+pas;i<x+w;i+=pas){R(g,i,y,1.1,h,'rgba(10,4,24,.5)');R(g,i+1.1,y,.6,h,'rgba(255,190,150,.09)')}}
function fenetre(g,x,y,w,h){R(g,x-2.5,y-2.5,w+5,h+5,'#1a0e28');R(g,x,y,w,h,GR(g,y,y+h,'#ffe0a0','#f0904e'));R(g,x+w/2-.7,y,1.4,h,'#3a2030');R(g,x,y+h*.45,w,1.4,'#3a2030');R(g,x-4,y+h+2.5,w+8,3,'#4a2a40');lum(g,x+w/2,y+h/2,w*1.7,.55)}
function fleurs(g,x,y,w){for(let i=0;i<w;i+=3.2){E(g,x+i,y-al()*3,2.6,2.2,al()<.5?'#2e4a4c':'#3e6456');if(al()<.55)E(g,x+i,y-2-al()*4,1.5,1.5,['#ff8aa0','#ffd27a','#f4e8ff'][al()*3|0])}}
function enseigne(g,x,y,texte,w){R(g,x-w/2,y,w,17,'#1c0f26');g.strokeStyle='rgba(235,185,110,.8)';g.lineWidth=.8;g.strokeRect(x-w/2+2,y+2,w-4,13);g.font='700 9px Oswald';g.textAlign='center';g.letterSpacing='2px';g.fillStyle='#ffd9a8';g.fillText(texte,x+1,y+12);g.letterSpacing='0px'}
function tonneau(g,x){P(g,GR(g,-30,0,'#5e3440','#241030'),[[x-10,0],[x-13,-15],[x-10,-30],[x+10,-30],[x+13,-15],[x+10,0]]);R(g,x-12,-24,24,2.4,'#150a22');R(g,x-12,-8,24,2.4,'#150a22');E(g,x,-30,10,2.6,'#7a4850');lisere(g,[[x+10,-29],[x+12.6,-15],[x+10,-1]],.5)}
function caisse(g,x,y,w,h){R(g,x,y-h,w,h,GR(g,y-h,y,'#6a3e46','#2a1632'));g.strokeStyle='#1d0e26';g.lineWidth=1.1;g.strokeRect(x+2.5,y-h+2.5,w-5,h-5);L(g,'#1d0e26',1.1,[[x+2.5,y-h+2.5],[x+w-2.5,y-2.5]]);lisere(g,[[x,y-h],[x+w,y-h]],.6)}
function auvent(g,x,y,w,a,b){const n=Math.round(w/13),l=w/n;for(let i=0;i<n;i++){const c=i%2?b:a;P(g,c,[[x+i*l+4,y-18],[x+(i+1)*l+4,y-18],[x+(i+1)*l,y],[x+i*l,y]]);E(g,x+i*l+l/2,y,l/2,4.4,c)}P(g,'rgba(30,8,50,.28)',[[x,y-6],[x+w,y-6],[x+w,y+5],[x,y+5]]);R(g,x,y-21,w+6,3.4,'#1c0f26');lisere(g,[[x+4,y-21],[x+w+6,y-21]],.6)}
/* les gens assis ou debout : silhouettes habillées */
function quidam(g,x,y,haut,assis,s=1){g.save();g.translate(x,y);g.scale(s,1);
 if(assis){L(g,'#241636',6,[[0,-24],[13,-23],[14,-3]]);E(g,16,-2,4.4,2,'#140a20')}else{L(g,'#241636',5.4,[[-2,-30],[-3,-2]]);L(g,'#2c1c40',5.4,[[3,-30],[4,-2]]);E(g,-1,-1.4,4.4,2,'#140a20');E(g,6,-1.4,4.4,2,'#140a20')}
 const b=assis?-24:-30;P(g,haut,[[-7,b],[-6,b-22],[0,b-26],[6,b-22],[7,b]]);E(g,1,b-32,6.4,7,'#a8685c');E(g,-.6,b-35,7,5.4,'#2a142a');lisere(g,[[6,b-22],[7,b-2]],.65);g.restore()}

const D=[];const poser=(x,img,extra)=>D.push({x,img,extra});
/* la cabane du joueur */
poser(170,image(-100,-190,200,200,g=>{planches(g,-66,-100,132,100,'#4e2e48');lisere(g,[[66,-100],[66,0]],.5);
 P(g,'#22122e',[[-82,-96],[-40,-146],[40,-146],[82,-96]]);for(let i=1;i<7;i++){const y=-96-i*7.4;for(let x=-78+i*6;x<78-i*6;x+=9)E(g,x+(i%2)*4,y+4,4.6,3.4,i%2?'#3a1e3c':'#2e1834')}lisere(g,[[-82,-96],[-40,-146],[40,-146]],.75,1.4);R(g,-84,-98,168,6,'#140a20');
 R(g,26,-168,13,28,'#22122e');R(g,23,-171,19,5,'#140a20');
 R(g,-12,-72,36,72,'#140a20');R(g,-9,-68,30,68,GR(g,-68,0,'#ffd896','#c4683c'));R(g,-9,-30,30,2.4,'#6a3426');for(const[a,h]of[[-6,9],[1,13],[10,8]])R(g,a,-30-h,6,h,'#6a3426');P(g,'#2a1430',[[24,-72],[37,-77],[37,4],[24,0]]);lum(g,6,-34,60,.6);
 fenetre(g,-52,-70,28,28);fenetre(g,40,-70,18,26);fleurs(g,-54,-39,32);fleurs(g,39,-41,22);
 enseigne(g,0,-94,'MA CABANE',84);
 g.lineWidth=5;g.strokeStyle='#a83c50';g.beginPath();g.arc(-52,-18,9.5,0,7);g.stroke();g.strokeStyle='#efe2da';g.setLineDash([5,9.9]);g.stroke();g.setLineDash([]);
 L(g,'#4a2a36',1.6,[[60,0],[74,-118]]);L(g,'#4a2a36',1.6,[[66,0],[86,-104]]);L(g,'rgba(230,225,255,.45)',.5,[[74,-118],[72,-30]])}),
 (g,x,y)=>{for(let i=0;i<9;i++){const k=(t*.13+i/9)%1;E(g,x+32+k*30+Math.sin(k*8+i)*4,y-174-k*80,4+k*14,3+k*10,`rgba(200,160,200,${.2*(1-k)})`)}});
poser(300,image(-50,-90,100,95,g=>{caisse(g,-34,0,30,26);caisse(g,-2,0,26,21);caisse(g,-25,-26,27,22);tonneau(g,37)}),(g,x,y)=>chat(g,x-12,y-48,1));
function chat(g,x,y,s){g.save();g.translate(x,y);g.scale(s,1);E(g,0,-8,7,9,'#c0703c');E(g,2,-19,5.6,5.2,'#cc7c44');P(g,'#cc7c44',[[-3,-22],[-2,-30],[2,-23]]);P(g,'#cc7c44',[[4,-23],[8,-29],[7.6,-20]]);E(g,3,-6,3,5.4,'#f0cca8');
 const q=Math.sin(t*2)*5;g.strokeStyle='#c0703c';g.lineWidth=2.8;g.lineCap='round';g.beginPath();g.moveTo(-5,-3);g.quadraticCurveTo(-19,-1,-16+q*.4,-15+q*.3);g.stroke();if(t%3.3>.14){E(g,2.4,-20,1,1.3,'#e4ff9a');E(g,6,-20,1,1.3,'#e4ff9a')}g.restore()}
/* le marché aux poissons */
poser(560,image(-110,-150,220,160,g=>{for(const x of[-84,80])R(g,x,-104,4,104,'#2a1634');
 R(g,-88,-40,176,40,GR(g,-40,0,'#64384a','#24122e'));for(let x=-78;x<88;x+=13)R(g,x,-36,1.2,36,'rgba(10,4,24,.5)');R(g,-93,-45,186,6,'#8a5a62');lisere(g,[[-93,-45],[93,-45]],.8);
 P(g,'#b8d8e8',[[-86,-45],[-80,-58],[80,-58],[86,-45]]);for(let i=0;i<24;i++){const x=-70+(i%12)*12.6+(i>11?5:0),y=i>11?-49:-55,c=['#8aa4c4','#d88070','#a4bcd0','#c8a0b8'][i%4];E(g,x,y,6.6,2.5,c);P(g,c,[[x+5,y],[x+10,y-3.4],[x+10,y+3.4]]);E(g,x-3.6,y-.6,.7,.7,'#14081c')}
 auvent(g,-96,-104,186,'#b23a52','#f0dccc');enseigne(g,0,-30,'MARÉE DU JOUR',92);
 for(const x of[-48,48]){L(g,'#1c0f26',.8,[[x,-103],[x,-88]]);R(g,x-3.4,-88,6.8,8,'#ffe2a0');lum(g,x,-84,22,.9)}
 caisse(g,92,0,20,15);for(let i=0;i<5;i++)E(g,96+i*3.4,-17,3,1.6,'#a4bcd0')}),
 (g,x,y)=>{g.save();g.translate(x,y);g.scale(1.12,1.12);quidam(g,-23,-4,'#3c6a78',false);g.restore();g.save();g.translate(x,y);g.scale(1.12,1.12);g.translate(3,8);g.restore();const a=Math.sin(t*4)*.5+.5;L(g,'#3c6a78',4,[[x-21,y-60],[x-10,y-58-a*8],[x-6,y-70-a*12]]);R(g,x-88,y-40,176,3,'rgba(0,0,0,.2)')});
/* la terrasse du café */
poser(900,image(-130,-190,260,200,g=>{planches(g,-118,-132,150,132,'#5a3050',11);P(g,'#24122e',[[-126,-130],[-108,-158],[22,-158],[40,-130]]);lisere(g,[[-126,-130],[-108,-158],[22,-158]],.7,1.3);
 for(const x of[-104,-60,-16]){fenetre(g,x,-118,28,30);fleurs(g,x-2,-85,32)}R(g,-106,-52,42,52,'#160a22');R(g,-102,-48,34,48,GR(g,-48,0,'#ffd694','#b4603a'));fenetre(g,-50,-44,56,28);
 auvent(g,-118,-58,150,'#2c5a70','#f0dccc');enseigne(g,-44,-154,'CAFÉ DU PORT',96)}),
 (g,x,y)=>{const q=1.4/2.3;g.save();g.translate(x+66,y);g.scale(q,q);x=-66;y=0;for(const[dx,c,s]of[[30,'#a84858',1],[100,'#4a6aa0',-1]]){quidam(g,x+dx,y,c,true,s)}
   for(const dx of[62]){L(g,'#1c0f26',2.4,[[x+dx,y],[x+dx,y-28]]);E(g,x+dx,y-29,22,4.4,'#d8c0b4');R(g,x+dx-9,y-37,4,7,'#f4ece0');R(g,x+dx+6,y-44,4,14,'#2c5a44');E(g,x+dx,y-33,2.2,3.4,'#ffe8b0');lum(g,x+dx,y-34,26,.8+Math.sin(t*9)*.1)}
   for(let i=0;i<3;i++){const k=(t*.3+i/3)%1;E(g,x+56,y-40-k*18,1.4+k*2,1.4+k*2,`rgba(255,240,230,${.25*(1-k)})`)}g.restore()});
/* le musicien */
poser(1180,image(-40,-60,80,66,g=>{caisse(g,-16,0,28,22);P(g,'#2a1430',[[14,0],[34,0],[37,-7],[11,-7]]);for(let i=0;i<6;i++)E(g,17+i*3.4,-6,2,1,'#ffd860')}),
 (g,x,y)=>{quidam(g,x-6,y-4,'#6a4890',true);const s=Math.sin(t*11);g.save();g.translate(x+3,y-40);g.rotate(-.45);E(g,-3,0,9,8,'#b8703c');E(g,7,0,6,5.6,'#b8703c');E(g,0,0,2.6,2.6,'#2a1420');R(g,11,-1.6,22,3.2,'#5a3426');g.restore();
   L(g,'#6a4890',4,[[x-6,y-50],[x-10,y-38],[x+1+s,y-39+s*3]]);L(g,'#6a4890',4,[[x-2,y-50],[x+10,y-40],[x+20,y-49]]);E(g,x+1+s,y-39+s*3,2.4,2.4,'#a8685c');
   for(let i=0;i<4;i++){const k=(t*.35+i/4)%1,nx=x+16+Math.sin(k*9+i*2)*12+k*20,ny=y-68-k*76,a=(1-k)*.95;E(g,nx,ny,3,2.3,`rgba(255,226,180,${a})`,-.4);L(g,`rgba(255,226,180,${a})`,1,[[nx+2.6,ny],[nx+2.6,ny-10],[nx+6,ny-7]])}});
/* l'ancre du port */
poser(1420,image(-70,-200,140,210,g=>{P(g,GR(g,-40,0,'#6a5068','#281838'),[[-44,0],[-34,-36],[34,-36],[44,0]]);R(g,-40,-44,80,9,'#8a6a7c');lisere(g,[[-40,-44],[40,-44]],.9);enseigne(g,0,-27,'QUAI 7',48);
 const br=GR(g,-190,-44,'#d89a68','#4a2440');L(g,br,9,[[0,-52],[0,-156]]);g.strokeStyle=br;g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(-40,-92);g.quadraticCurveTo(-32,-46,0,-50);g.quadraticCurveTo(32,-46,40,-92);g.stroke();P(g,br,[[-52,-82],[-42,-110],[-28,-86]]);P(g,br,[[52,-82],[42,-110],[28,-86]]);L(g,br,6,[[-27,-140],[27,-140]]);E(g,-27,-140,4.6,4.6,br);E(g,27,-140,4.6,4.6,br);g.strokeStyle=br;g.lineWidth=5.4;g.beginPath();g.arc(0,-168,10.5,0,7);g.stroke();L(g,'rgba(255,226,190,.75)',1.3,[[2.8,-60],[2.8,-152]])}));
/* le carrousel */
const manege=image(-130,-70,260,75,g=>{P(g,GR(g,-18,0,'#8a3c5c','#2a1234'),[[-108,0],[-100,-18],[100,-18],[108,0]]);R(g,-104,-22,208,5,'#e0a86c');for(let x=-92;x<100;x+=23){E(g,x,-9,5,5,'#ffdc98');lum(g,x,-9,10,.8)}});
poser(1800,manege,(g,x,y)=>{const top=y-168;
 for(const x0 of[-92,92])L(g,'#d8a06a',3,[[x+x0,y-20],[x+x0,top+18]]);R(g,x-11,top+18,22,y-22-top-18,GR(g,top,y,'#c8708c','#5a2850'));for(let i=0;i<4;i++){R(g,x-8,top+32+i*27,16,19,'#ffdc98')}lum(g,x,y-80,90,.45);
 const chevaux=[0,1,2,3,4,5].map(i=>{const a=t*.55+i*Math.PI/3;return{a,i,z:Math.cos(a)}}).sort((p,q)=>p.z-q.z);
 for(const h of chevaux){const hx=x+Math.sin(h.a)*82,hy=y-56+Math.sin(t*2.4+h.i*2)*9+h.z*4,s=.82+h.z*.18,dir=h.z>0?1:-1,c=['#f4e4d8','#e89ab0','#9ac0e0'][h.i%3];L(g,'#e0b070',1.6,[[hx,top+14],[hx,y-20]]);g.save();g.translate(hx,hy);g.scale(s*dir,s);g.globalAlpha=h.z<0?.7:1;
   E(g,0,0,15,8,c);P(g,c,[[7,-3],[14,-22],[20,-20],[17,-4]]);E(g,20,-21,7,4.6,c,.4);P(g,c,[[14,-23],[15,-30],[19,-24]]);L(g,'#7a3458',3,[[13,-22],[9,-10],[7,-6]]);L(g,c,3,[[-8,4],[-14,14],[-10,20]]);L(g,c,3,[[-3,5],[-4,17]]);L(g,c,3,[[7,5],[15,11],[12,19]]);L(g,c,3,[[11,3],[20,8]]);L(g,'#7a3458',3.4,[[-14,-3],[-22,2],[-21,11]]);R(g,-6,-9,11,6,'#c8485e');g.globalAlpha=1;g.restore()}
 const n=12;for(let i=0;i<n;i++){const a=-112+i*224/n,b=a+224/n;P(g,i%2?'#c8485e':'#f2dccb',[[x,top-48],[x+a,top+8],[x+b,top+8]]);E(g,x+(a+b)/2,top+8,224/n/2,7,i%2?'#c8485e':'#f2dccb')}
 P(g,'rgba(40,10,60,.25)',[[x,top-48],[x-112,top+8],[x,top+8]]);R(g,x-114,top+6,228,6,'#e0a86c');L(g,'#1c0f26',1.6,[[x,top-48],[x,top-66]]);P(g,'#ffc070',[[x,top-66],[x+20,top-62+Math.sin(t*5)*2],[x,top-56]]);
 for(let i=0;i<=18;i++){const lx=x-108+i*12,on=(Math.floor(t*4)+i)%3===0;E(g,lx,top+9,2.2,2.2,on?'#fff4cc':'#ffc878');lum(g,lx,top+9,on?15:8,on?1:.6)}});
/* le pêcheur au bord */
poser(2110,image(-60,-40,90,46,g=>{caisse(g,-30,0,24,18);P(g,'#3a2448',[[-46,0],[-44,-14],[-34,-14],[-32,0]])}),(g,x,y)=>{quidam(g,x-18,y+4,'#7a6a40',true);R(g,x-26,y-57,18,4,'#c8a060');R(g,x-22,y-62,11,6,'#c8a060');
 const b=Math.sin(t*1.3)*2;L(g,'#4a2a36',1.8,[[x-8,y-40],[x+58,y-92+b]]);L(g,'rgba(235,230,255,.55)',.6,[[x+58,y-92+b],[x+66,y+110]]);E(g,x+66,y+110+Math.sin(t*2.6)*1.6,3,3,'#ff6a5a');for(const r of[0,.5]){const k=(t*.5+r)%1;g.strokeStyle=`rgba(255,210,190,${.6*(1-k)})`;g.lineWidth=.8;g.beginPath();g.ellipse(x+66,y+112,3+k*18,1+k*4,0,0,7);g.stroke()}});
/* l'embarcadère */
poser(2420,image(-60,-110,120,116,g=>{for(const x of[-40,40]){R(g,x-3,-78,6,78,'#4a2a3c');E(g,x,-78,4.4,2.6,'#8a5a5c');lisere(g,[[x+3,-76],[x+3,0]],.6)}enseigne(g,0,-92,'EMBARQUEMENT',84);L(g,'#1c0f26',1,[[-40,-78],[-32,-80]]);L(g,'#1c0f26',1,[[40,-78],[32,-80]]);
 g.lineWidth=4.6;g.strokeStyle='#a83c50';g.beginPath();g.arc(-40,-42,9,0,7);g.stroke();g.strokeStyle='#efe2da';g.setLineDash([5,9.1]);g.stroke();g.setLineDash([])}));
/* les conteneurs et la grue */
poser(2760,image(-140,-330,290,336,g=>{const cont=(x,y,w,c)=>{R(g,x,y-40,w,40,GR(g,y-40,y,c,'#22102c'));for(let i=x+6;i<x+w-3;i+=7)R(g,i,y-36,2,32,'rgba(10,4,24,.35)');g.strokeStyle='#1a0c24';g.lineWidth=2;g.strokeRect(x,y-40,w,40);lisere(g,[[x,y-40],[x+w,y-40]],.75)};
 cont(-118,0,88,'#9a3c4c');cont(-28,0,88,'#2e5c74');cont(-92,-40,88,'#a8743c');cont(62,0,56,'#4a6a58');g.font='700 11px Oswald';g.fillStyle='rgba(255,230,210,.7)';g.textAlign='center';g.fillText('BATTLEDOCK',-48,-55);
 const c='#2a1538';for(const x of[96,130])L(g,c,6,[[x,0],[x-10+(x>100?-4:4),-270]]);for(let y=-20;y>-250;y-=38){L(g,c,2,[[97,y],[126,y-38]]);L(g,c,2,[[128,y],[99,y-38]])}R(g,-110,-282,250,9,c);L(g,c,3,[[108,-282],[108,-322]]);L(g,c,1.4,[[-104,-282],[108,-322],[138,-282]]);R(g,104,-272,34,22,c);fenetre(g,112,-268,16,12);lisere(g,[[-110,-282],[140,-282]],.7)}),
 (g,x,y)=>{const b=Math.sin(t*.7)*8;const cx=x-64+Math.sin(t*.23)*26;L(g,'#1c0f26',1,[[cx,y-274],[cx+b,y-196]]);R(g,cx+b-26,y-196,52,25,'#8a3c70');R(g,cx+b-26,y-196,52,2,'rgba(255,190,150,.8)');for(let i=cx+b-20;i<cx+b+24;i+=7)R(g,i,y-192,2,18,'rgba(10,4,24,.3)');if(Math.sin(t*3)>0)lum(g,x+108,y-324,13)});
/* le banc et le marchand de glaces */
poser(3050,image(-90,-130,180,136,g=>{for(const i of[-62,-6]){L(g,'#1c0f26',3.4,[[i,0],[i,-34]])}for(const[y,c]of[[-34,'#6a3e46'],[-25,'#6a3e46'],[-15,'#8a5660']]){R(g,-70,y,72,5,c);lisere(g,[[-70,y],[2,y]],.5)}
 R(g,30,-42,48,34,GR(g,-42,-8,'#e8c0c8','#8a5070'));E(g,38,-7,8,8,'#1c0f26');E(g,70,-7,8,8,'#1c0f26');E(g,38,-7,3,3,'#e0b070');E(g,70,-7,3,3,'#e0b070');for(const x of[34,74])L(g,'#2a1634',2,[[x,-42],[x,-84]]);auvent(g,22,-84,62,'#d8607a','#fff0e4');enseigne(g,54,-34,'GLACES',40)}),
 (g,x,y)=>{quidam(g,x-52,y,'#a85a68',true);quidam(g,x-30,y,'#48608c',true,-1);chat(g,x-68,y-15,.8)});
/* le phare au bout */
poser(3380,image(-70,-260,140,266,g=>{const w=q=>24-11*q;P(g,GR(g,-200,0,'#f0dcd4','#6a507c'),[[-24,0],[-13,-200],[13,-200],[24,0]]);for(const q of[.16,.46,.76])P(g,'#a8405c',[[-w(q),-200*q],[-w(q+.14),-200*(q+.14)],[w(q+.14),-200*(q+.14)],[w(q),-200*q]]);P(g,'rgba(30,10,60,.32)',[[-24,0],[-13,-200],[-1,-200],[-3,0]]);
 R(g,-11,-58,22,58,'#22102c');E(g,0,-58,11,9,'#22102c');fenetre(g,-4,-120,8,12);R(g,-20,-207,40,7,'#22102c');for(let i=-18;i<=18;i+=6)R(g,i,-216,1.2,10,'#22102c');R(g,-19,-217,38,1.6,'#22102c');R(g,-11,-232,22,25,'#ffe8b0');for(const x of[-11,-4,3,10])R(g,x,-232,1.4,25,'#22102c');P(g,'#7a2c4c',[[-16,-232],[0,-252],[16,-232]]);lisere(g,[[0,-252],[16,-232]],.8)}),
 (g,x,y)=>{const a=Math.sin(t*.8);g.globalCompositeOperation='lighter';for(const s of[-1,1]){const lg=g.createLinearGradient(x,0,x+s*340,0);lg.addColorStop(0,`rgba(255,225,165,${.34*cl(s*a+.75)})`);lg.addColorStop(1,'rgba(255,225,165,0)');P(g,lg,[[x,y-224],[x+s*340,y-224-46+a*30],[x+s*340,y-224+30+a*30],[x,y-214]])}lum(g,x,y-220,58);g.globalCompositeOperation='source-over'});

/* réverbères, guirlandes, bittes, petits objets */
const LAMPES=[40,330,720,1060,1300,1580,2010,2300,2560,2920,3200];
const lampadaire=image(-20,-160,40,166,g=>{P(g,NOIR,[[-8,0],[-4,-13],[4,-13],[8,0]]);L(g,NOIR,4,[[0,-10],[0,-132]]);L(g,'rgba(255,170,130,.5)',.9,[[1.9,-8],[1.9,-128]]);L(g,NOIR,1.6,[[-8,-112],[8,-112]]);P(g,'#ffe0a0',[[-7,-147],[7,-147],[4.6,-132],[-4.6,-132]]);L(g,NOIR,1,[[0,-147],[0,-132]]);P(g,NOIR,[[-11,-146],[0,-157],[11,-146]]);R(g,-5.6,-132,11.2,2.6,NOIR)});
const bitte=image(-12,-22,24,26,g=>{P(g,NOIR,[[-7,0],[-5,-15],[5,-15],[7,0]]);E(g,0,-16,8,4,'#2e1c44');L(g,'rgba(255,180,135,.8)',1.1,[[4,-14],[6.2,-1]])});
const BITTES=[];for(let x=250;x<MONDE;x+=190)if(Math.abs(x-2420)>80)BITTES.push(x);
/* passants */
D.forEach(d=>{d.e={170:1.95,300:1.6,560:1.6,900:2.3,1180:1.45,1420:1.35,1800:1.7,2110:1.45,2420:1.65,2760:1.75,3050:1.6,3380:2.1}[d.x];d.x*=Z});LAMPES.forEach((x,i)=>LAMPES[i]=x*Z);BITTES.forEach((x,i)=>BITTES[i]=x*Z);
const gens=[{x:700*Z,v:26,p:apparence(2),s:1.2},{x:1600*Z,v:-30,p:apparence(5),s:1.16},{x:2900*Z,v:22,p:apparence(9),s:1.18}];

/* ================= le ciel et la mer ================= */
let haut,gh,petit,gp,c4,c1f,grain;
const fond_=[c1,c2,c3];
function taille(){const iw=innerWidth,ih=innerHeight;K=Math.min(2,(window.devicePixelRatio||1),900/iw*1)*iw/390;K=Math.min(K,2);H=Math.max(620,390*ih/iw);HZ=Math.round(H*.56);QY=HZ+Math.round(Math.min(190,H*.235));
 cv.width=Math.round(W*K);cv.height=Math.round(H*K);[haut,gh]=mk(W,HZ,K);[petit,gp]=mk(W,H,.16)}
/* le premier plan flou, une fois */
const devant=image(-60,-130,500,136,g=>{g.filter='blur(2.4px)';for(const x of[0,370]){P(g,'#0a0516',[[x-20,0],[x-13,-92],[x+13,-92],[x+20,0]]);E(g,x,-94,18,8,'#0a0516')}g.strokeStyle='#0a0516';g.lineWidth=5;g.beginPath();g.moveTo(0,-80);g.quadraticCurveTo(185,-18,370,-80);g.stroke();g.filter='none'});
/* les pierres du quai : un morceau qui se répète */
const TUILE=920,pierres=(()=>{const[c,g]=mk(TUILE,200,2);n=21;g.fillStyle=GR(g,0,170,'#3a2442','#0c0816');g.fillRect(0,0,TUILE,200);
 for(let j=0,y=10;j<9;j++){const h=14+j*1.4;for(let x=-(j%2)*24;x<TUILE;){const w=30+al()*40;g.fillStyle=`rgba(${al()<.5?'255,160,140':'0,0,0'},${al()*.09})`;g.fillRect(x+1,y+1,w-2,h-2);g.fillStyle='rgba(255,180,140,.12)';g.fillRect(x+2,y+1,w-4,.8);x+=w}g.fillStyle='rgba(0,0,0,.5)';g.fillRect(0,y,TUILE,1.2);y+=h}
 R(g,0,0,TUILE,9,'#4a3050');R(g,0,9,TUILE,3,'rgba(0,0,0,.45)');for(let x=40;x<TUILE;x+=58)R(g,x,0,1,9,'rgba(0,0,0,.4)');
 for(let x=110;x<TUILE;x+=230){g.strokeStyle='#0c0614';g.lineWidth=8;g.beginPath();g.arc(x,38,13,0,7);g.stroke();L(g,'#0c0614',6,[[x,12],[x,24]]);g.strokeStyle='rgba(255,150,120,.32)';g.lineWidth=1.2;g.beginPath();g.arc(x,38,16.6,-2.6,-.6);g.stroke()}
 for(let i=0;i<60;i++){const x=al()*TUILE,y=8+al()*6;E(g,x,y,3+al()*5,1.4,'rgba(60,100,80,.35)')}return c})();
const mouettes=Array.from({length:9},(_,i)=>[al()*420,.14+al()*.3,3+al()*4.5,al()*6.3,7+al()*10]);
function ciel(k,nuit,cam){const g=gh,DY=HZ-452;
 {const q=g.createLinearGradient(0,0,0,HZ);[0,.34,.62,.84,1].forEach((p,i)=>q.addColorStop(p,amb(k,i)));g.fillStyle=q;g.fillRect(0,0,W,HZ)}
 for(const[x,y,r,ph]of etoiles){g.fillStyle=`rgba(255,244,230,${nuit*(.55+.45*Math.sin(t*2+ph))+.04})`;g.fillRect(x,y*HZ,r,r)}
 const sx=282-cam*.012,sy=HZ+mix(-84,40,k);
 g.globalCompositeOperation='lighter';halo(g,sx,sy,330,`rgba(255,150,100,${.34*(1-k*.8)})`,`rgba(255,110,110,${.12*(1-k*.8)})`);halo(g,sx,sy,100,`rgba(255,200,130,${.7*(1-k)})`);
 for(let i=0;i<9;i++){const a=Math.PI+i*.38+Math.sin(t*.2+i)*.06;const lg=g.createLinearGradient(sx,sy,sx+Math.cos(a)*360,sy+Math.sin(a)*360);lg.addColorStop(0,`rgba(255,190,130,${.075*(1-k)})`);lg.addColorStop(1,'rgba(255,190,130,0)');P(g,lg,[[sx,sy],[sx+Math.cos(a-.06)*400,sy+Math.sin(a-.06)*400],[sx+Math.cos(a+.06)*400,sy+Math.sin(a+.06)*400]])}
 g.globalCompositeOperation='source-over';
 {const q=g.createLinearGradient(0,sy-52,0,sy+52);q.addColorStop(0,'#fff3cc');q.addColorStop(.55,'#ffc178');q.addColorStop(1,'#ff6e6a');E(g,sx,sy,52,52,q)}
 if(nuit>0){const lx=86,ly=DY+mix(330,170,doux((k-.6)/.4));g.globalAlpha=nuit;halo(g,lx,ly,60,'rgba(180,200,255,.4)');E(g,lx,ly,17,17,'#eef2ff');E(g,lx-5,ly-3,4,4,'rgba(150,165,215,.45)');E(g,lx+5,ly+6,3,3,'rgba(150,165,215,.4)');g.globalAlpha=1}
 for(const[c,x,y,v]of nuages){g.globalAlpha=1-nuit*.72;const w=c.width/2,X=(((x+t*v*2.4-cam*.03)%760)+760)%760-300;g.drawImage(c,X,y-30+DY*.6,w,c.height/2)}g.globalAlpha=1;
 g.drawImage(c1,-(cam*.03+20),HZ-234,760,240);g.drawImage(c2,-(60+cam*.06),HZ-230,820,240);
 {const q=g.createLinearGradient(0,HZ-90,0,HZ);q.addColorStop(0,'rgba(255,150,120,0)');q.addColorStop(1,`rgba(255,150,120,${.34*(1-k)+.05})`);g.fillStyle=q;g.fillRect(0,HZ-90,W,90)}
 const vx=cam*.15;g.drawImage(c3,-vx,HZ-198,900,200);
 for(const[x,y,s]of fen){const X=x-vx;if(X<0||X>W||s>.15+k*.85)continue;g.fillStyle=s<.1?'#fff0c8':'#ffbe72';g.fillRect(X,HZ-198+y,1.7,2.3)}
 for(const[x,h]of[[347,139],[465,105],[807,124]]){if(Math.sin(t*3+x)>.2)halo(g,x-vx,HZ-h,7,'rgba(255,90,80,.95)')}
 {const q=g.createLinearGradient(0,HZ-190,0,HZ);q.addColorStop(0,'rgba(8,12,44,0)');q.addColorStop(.6,`rgba(8,12,44,${nuit*.4})`);q.addColorStop(1,`rgba(8,12,44,${nuit*.34})`);g.fillStyle=q;g.fillRect(0,HZ-190,W,190)}
 const cargo=((300-t*4.4-cam*.2)%900+900)%900-300;g.drawImage(cc,cargo,HZ-62,230,70);for(let i=0;i<5;i++){g.fillStyle='#ffd08a';g.fillRect(cargo+22+i*4,HZ-35,1.6,2)}
 return sx}
function mer(k,nuit,cam,sx){
 {const q=G.createLinearGradient(0,HZ,0,H);q.addColorStop(0,amb(k,4));q.addColorStop(.25,amb(k,2));q.addColorStop(1,'#06071a');G.fillStyle=q;G.fillRect(0,HZ,W,H-HZ)}
 for(let y=0;y<QY-HZ+30;y+=1.7){const d=y/230,src=HZ-y*1.12-1.5;if(src<0)break;const off=Math.sin(y*.42-t*2.6)*(.6+d*7)+Math.sin(y*.13+t*1.7)*(d*6);G.globalAlpha=cl(.82-d*.66);G.drawImage(haut,0,src*K,haut.width,1.8*K,off,HZ+y,W,1.8)}
 G.globalAlpha=1;{const q=G.createLinearGradient(0,HZ,0,QY+40);q.addColorStop(0,'rgba(20,14,60,0)');q.addColorStop(1,'rgba(10,8,38,.6)');G.fillStyle=q;G.fillRect(0,HZ,W,QY+40-HZ)}
 G.globalCompositeOperation='lighter';n=311;const Hm=QY-HZ;
 for(let i=0;i<190;i++){const u=al()**1.5,y=HZ+2+u*Hm,larg=8+u*90,a=al(),p=al()*6.3,l=2+u*16*al(),s=Math.max(0,Math.sin(t*(2+a*2.4)+p));G.fillStyle=`rgba(255,${190+a*50|0},${130+a*60|0},${s*(1-k*.9)*.85})`;G.fillRect(sx+(al()-.5)*larg*2-l/2,y,l,1+u)}
 for(let i=0;i<90;i++){const u=al()**1.3,y=HZ+4+u*Hm,p=al()*6.3,s=Math.max(0,Math.sin(t*2.2+p));G.fillStyle=`rgba(200,215,255,${s*nuit*.6})`;G.fillRect(86+(al()-.5)*(10+u*60),y,2+u*9,1)}
 for(let i=0;i<80;i++){const u=al(),y=HZ+3+u*Hm,x=((al()*W*1.4+t*(3+u*14)-cam*u*.7)%(W*1.4)+W*1.4)%(W*1.4)-W*.2;G.fillStyle=`rgba(255,170,160,${.1+.1*Math.sin(t*2+i)})`;G.fillRect(x,y,4+u*20,.8+u*.6)}
 G.globalCompositeOperation='source-over';
 /* les bateaux au mouillage */
 for(const[x0,dy,s,v,c]of[[140,26,.75,.3,'#e89090'],[620,80,1.25,.55,'#f0d0b0'],[900,44,.95,.42,'#9ab0e0'],[1420,66,1.1,.5,'#e8b070'],[1800,34,.8,.34,'#f0c0d0']]){const x=x0-cam*v,b=Math.sin(t*1.4+x0)*1.3;if(x<-50||x>W+50)continue;G.save();G.translate(x,HZ+dy+b);G.scale(s,s);G.rotate(Math.sin(t*.9+x0)*.025);
   for(let i=0;i<9;i++){G.fillStyle=`rgba(12,8,32,${.55-i*.055})`;G.fillRect(-18+Math.sin(t*3+i)*3,8+i*3,36-i*2,1.6)}
   P(G,NOIR,[[-24,-3],[26,-4],[18,6],[-17,6]]);L(G,'rgba(255,170,130,.7)',.8,[[-24,-3],[26,-4]]);L(G,NOIR,1.4,[[0,-3],[0,-52]]);P(G,c,[[1.5,-50],[1.5,-9],[21,-9]]);P(G,'#6a3c68',[[-1.5,-44],[-1.5,-9],[-16,-9]]);E(G,0,-53,1.6,1.6,'#ffd890');lum(G,0,-53,11);G.restore()}
 /* des poissons qui sautent */
 {const per=4.6,i=Math.floor(t/per),u=(t-i*per-1)/.95,x=60+(i*137)%270,y0=HZ+60+(i*53)%70;
  if(u>0&&u<1){G.save();G.translate(x+u*34-17,y0-Math.sin(u*Math.PI)*42);G.rotate(Math.atan2(-Math.cos(u*Math.PI)*132,34));E(G,0,0,9,2.8,NOIR);P(G,NOIR,[[-7,0],[-13,-4],[-13,4]]);L(G,'rgba(255,180,130,.85)',.8,[[-5,-2.4],[6,-1.8]]);G.restore()}
  for(const[d,xx]of[[0,x-17],[.95,x+17]]){const w=t-i*per-1-d;if(w>0&&w<1.2){G.strokeStyle=`rgba(255,200,170,${.7*(1-w/1.2)})`;G.lineWidth=1;for(const r of[1,1.8]){G.beginPath();G.ellipse(xx,y0,4+w*22*r,1.4+w*5*r,0,0,7);G.stroke()}}}}
}
/* au pied du quai */
function bas(cam,nuit){const Y=QY+78;G.fillStyle=GR(G,Y,H,'#1a1238','#05040f');G.fillRect(0,Y,W,H-Y);R(G,0,Y,W,7,'rgba(0,0,0,.5)');G.globalCompositeOperation='lighter';
 for(const l of LAMPES){const x=l-cam;if(x<-60||x>W+60)continue;for(let i=0;i<22;i++){const k=i/22,w=(5+Math.abs(Math.sin(i*2.3+l))*20)*(.6+k);G.fillStyle=`rgba(255,180,100,${(.42+nuit*.35)*(1-k)})`;G.fillRect(x-w/2+Math.sin(t*2.4+i*.9)*(2+k*7),Y+8+i*3.6,w,1.3)}}
 for(let i=0;i<60;i++){const x=((i*97-cam*1.1+t*9)%(W+40)+W+40)%(W+40)-20,y=Y+10+(i*41)%90;G.fillStyle=`rgba(170,160,255,${.08+.07*Math.sin(t*2+i)})`;G.fillRect(x,y,6+(i%5)*5,1)}G.globalCompositeOperation='source-over'}

/* ================= le joueur ================= */
let av=null;try{av=JSON.parse(localStorage.getItem('bd_avatar'))}catch(e){}
const perso=apparence(av&&typeof av==='object'?av:{bas:0,haut:8,peau:2,barbe:3,veste:45,coiffe:16,chapeau:0,cheveux:3,pantalon:0,souliers:0,chaussures:11});
const S=1.22,[cj,gj]=mk(130,170,3),[ct,gt]=mk(130,170,3);
const moi={x:80,v:0,face:1,phase:0,marche:0,course:0,but:null,attente:0};
function joueur(x,nuit){gj.clearRect(0,0,130,170);gj.save();gj.translate(65,156);
 QuaiPerso.dessiner(gj,perso,{phase:moi.phase,marche:moi.marche,course:moi.course,t,cligne:t%3.6<.13,regard:doux((moi.attente-2)/1)*(1-doux((moi.attente-7)/1))});gj.restore();
 const lis=(col,dx,dy)=>{gt.save();gt.setTransform(1,0,0,1,0,0);gt.clearRect(0,0,ct.width,ct.height);gt.globalCompositeOperation='source-over';gt.drawImage(cj,0,0);gt.globalCompositeOperation='source-in';gt.fillStyle=col;gt.fillRect(0,0,ct.width,ct.height);gt.globalCompositeOperation='destination-out';gt.drawImage(cj,dx*3,dy*3);gt.restore()};
 E(G,x,QY+2,20+moi.course*5,3.6,'rgba(8,2,20,.6)');
 G.save();G.translate(x,QY+2);const sx=Math.abs(moi.face)<.16?.16*Math.sign(moi.face||1):moi.face;G.scale(sx*S,S);
 G.drawImage(cj,-65,-156,130,170);
 /* l'heure sur lui : un voile du soir, puis le liseré du soleil et le reflet froid dans le dos */
 lis('#ffc48c',-.7,.4);G.globalAlpha=.6;G.drawImage(ct,-65,-156,130,170);G.globalAlpha=1;lis('#8c96ee',.9,.2);G.globalAlpha=.4;G.drawImage(ct,-65,-156,130,170);G.globalAlpha=1;
 gt.save();gt.setTransform(1,0,0,1,0,0);gt.clearRect(0,0,ct.width,ct.height);gt.drawImage(cj,0,0);gt.globalCompositeOperation='source-in';gt.fillStyle='#1c1050';gt.fillRect(0,0,ct.width,ct.height);gt.restore();G.globalAlpha=.1+nuit*.26;G.drawImage(ct,-65,-156,130,170);G.globalAlpha=1;
 G.restore()}

/* ================= jeu ================= */
let cam=0,doigt=null,zone=null;
taille();addEventListener('resize',taille);
cv.addEventListener('pointerdown',e=>{if(doigt)return;cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);doigt={id:e.pointerId,x:e.clientX,t:performance.now()};$('aide').style.opacity=0});
cv.addEventListener('pointermove',e=>{if(doigt&&e.pointerId===doigt.id)doigt.x=e.clientX});
const lacher=e=>{if(!doigt||e.pointerId!==doigt.id)return;moi.but=e.type==='pointerup'&&performance.now()-doigt.t<260?cl(doigt.x*390/innerWidth+cam,30,MONDE-30):null;doigt=null};
cv.addEventListener('pointerup',lacher);cv.addEventListener('pointercancel',lacher);
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
const ZONES=[{x:170*Z,r:90,txt:'Entrer dans ma cabane',va:'creation.html#changer'},{x:2420*Z,r:110,txt:'Aller pêcher',va:'port.html'}];
const LIEUX=[[170,'Ma cabane'],[560,'Le marché'],[900,'La terrasse'],[1420,'L’ancre'],[1800,'Le manège'],[2420,'L’embarquement'],[2760,'Les conteneurs'],[3380,'Le phare']].map(([x,n])=>[x*Z,n]);
for(const[x]of LIEUX){const b=document.createElement('b');b.style.left=x/MONDE*100+'%';$('carte').appendChild(b)}
$('aller').onclick=()=>{if(!zone)return;$('voile').style.opacity=1;setTimeout(()=>location.href=zone.va,700)};
let lieu='';
function avancer(dt){
 let cible=moi.but;if(doigt)cible=cl(doigt.x*390/innerWidth+cam,30,MONDE-30);
 let v=0;if(cible!==null){const d=cible-moi.x,a=Math.abs(d);if(a>(doigt?14:3)){v=Math.sign(d)*(a>150?178:Math.min(72,30+a*1.4))}else if(!doigt)moi.but=null}
 moi.v+=(v-moi.v)*Math.min(1,dt*(v?5.5:8));if(!v&&Math.abs(moi.v)<6)moi.v=0;
 const x0=moi.x;moi.x=cl(moi.x+moi.v*dt,30,MONDE-30);const fait=Math.abs(moi.x-x0),vit=fait/Math.max(dt,1e-3);
 moi.marche+=((vit>8?1:0)-moi.marche)*Math.min(1,dt*7);moi.course+=(doux((vit-85)/70)-moi.course)*Math.min(1,dt*6);
 if(vit>8){moi.attente=0;moi.phase+=fait/(QuaiPerso.longueur(moi.course)*S)}else{moi.attente+=dt;if(moi.attente>9)moi.attente=0;
   const p=Math.round(moi.phase*2)/2;moi.phase+=(p-moi.phase)*Math.min(1,dt*6)}
 if(v)moi.sens=Math.sign(v);moi.face+=((moi.sens||1)-moi.face)*Math.min(1,dt*12);
 for(const q of gens){q.x+=q.v*dt;if(q.x<260||q.x>MONDE-260)q.v*=-1}
 zone=ZONES.find(z=>Math.abs(moi.x-z.x)<z.r)||null;const b=$('aller');b.classList.toggle('cache',!zone);if(zone&&b.textContent!==zone.txt)b.textContent=zone.txt;if(zone)$('aide').style.opacity=0;
 $('moi').style.left=moi.x/MONDE*100+'%';
 const l=LIEUX.find(q=>Math.abs(moi.x-q[0])<150),nom=l?l[1]:'Quai du soir';if(nom!==lieu){lieu=nom;$('lieu').textContent=nom}
}
const viseur=()=>cl(moi.x-195+(moi.sens||1)*52,0,MONDE-W);
function peindre(){
 /* le soir avance lentement, jusqu'à la nuit, puis revient */
 const k=.08+.92*(.5-.5*Math.cos(t/55)),nuit=doux((k-.45)/.55);
 const c=Math.round(cam*K)/K;const sx=ciel(k,nuit,c);
 G.setTransform(K,0,0,K,0,0);G.drawImage(haut,0,0,W,HZ);mer(k,nuit,c,sx);
 G.drawImage(pierres,0,0,pierres.width,pierres.height,-(c%TUILE),QY,TUILE,200);G.drawImage(pierres,-(c%TUILE)+TUILE,QY,TUILE,200);
 bas(c,nuit);
 L(G,m('#ffb482','#8c96ee',k,.9),1.2,[[0,QY+.6],[W,QY+.6]]);
 /* les décors */
 for(const d of D){const x=d.x-c;if(x<-460||x>W+460)continue;const i=d.img;const e=d.e;G.save();G.translate(x,QY+1);G.scale(e,e);G.drawImage(i.c,i.x0,i.y0,i.w,i.h);if(d.extra)d.extra(G,0,0);G.restore()}
 for(const[a,b]of[[330,720],[1060,1300],[1580,2010],[2920,3200]].map(p=>p.map(x=>x*Z))){const x=a-c,x2=b-c;if(x2<-20||x>W+20)continue;const Y=QY-205,s=34;G.strokeStyle='rgba(27,16,48,.95)';G.lineWidth=.9;G.beginPath();G.moveTo(x,Y);G.quadraticCurveTo((x+x2)/2,Y+s*2,x2,Y);G.stroke();
   const N=Math.round((b-a)/22);for(let j=1;j<N;j++){const u=j/N,lx=mix(x,x2,u);if(lx<-10||lx>W+10)continue;const ly=Y+4*u*(1-u)*s+3+Math.sin(t*1.7+j)*.8;E(G,lx,ly,1.8,2.4,'#ffe2a8');lum(G,lx,ly,9+nuit*5,.8)}}
 for(const l of LAMPES){const x=l-c;if(x<-90||x>W+90)continue;G.drawImage(lampadaire.c,x-32,QY+1-256,64,265.6);lum(G,x,QY-223,44+nuit*34,.55+nuit*.4);G.save();G.translate(x,QY+3);G.scale(1,.12);lum(G,0,0,58,.6+nuit*.4);G.restore()}
 for(const q of gens){const x=q.x-c;if(x<-50||x>W+50)continue;E(G,x,QY+2,15,2.6,'rgba(8,2,20,.45)');G.save();G.translate(x,QY+1);G.scale(Math.sign(q.v)*q.s,q.s);G.globalAlpha=.92;QuaiPerso.dessiner(G,q.p,{phase:t*Math.abs(q.v)/(QuaiPerso.longueur(0)*q.s),marche:1,course:0,t:t+q.s*9});G.restore()}
 for(const b of BITTES){const x=b-c;if(x>-20&&x<W+20)G.drawImage(bitte.c,x-12,QY+1-22,24,26)}
 joueur(moi.x-c,nuit);
 /* mouettes, lucioles, premier plan */
 for(const[x0,y0,s,p,v]of mouettes){const x=(((x0+t*v-c*.1)%(W+80))+W+80)%(W+80)-40,y=y0*HZ+Math.sin(t*.8+p)*7,a=Math.sin(t*5+p)*s*.55*(Math.sin(t*.7+p)>0?1:.25);G.strokeStyle=m('#2c1c44','#8890c0',nuit,.95);G.lineWidth=1.5;G.lineCap='round';G.beginPath();G.moveTo(x-s*1.7,y-a);G.quadraticCurveTo(x-s*.7,y-s*.5-a*.4,x,y);G.quadraticCurveTo(x+s*.7,y-s*.5-a*.4,x+s*1.7,y-a);G.stroke()}
 G.globalCompositeOperation='lighter';n=777;for(let i=0;i<30;i++){const x=(((al()*(W+60)+Math.sin(t*.6+i)*14+t*6-c*.9)%(W+60))+W+60)%(W+60)-30,y=QY-140+al()*150+Math.sin(t*1.1+i*2)*9,s=Math.max(0,Math.sin(t*1.8+i*1.3));lum(G,x,y,4,s*.9)}G.globalCompositeOperation='source-over';
 for(let x0=30;x0<MONDE*1.6;x0+=900){const x=x0-c*1.6;if(x>-440&&x<W+60)G.drawImage(devant.c,x-60,H-130,500,136)}
 /* la lumière déborde un peu, et les bords s'assombrissent */
 gp.globalCompositeOperation='source-over';gp.drawImage(cv,0,0,W,H);gp.globalCompositeOperation='multiply';gp.drawImage(petit,0,0,W,H);gp.globalCompositeOperation='source-over';
 G.globalCompositeOperation='screen';G.globalAlpha=.3;G.drawImage(petit,0,0,W,H);G.globalAlpha=1;G.globalCompositeOperation='source-over';
 {const q=G.createRadialGradient(W/2,H*.52,H*.3,W/2,H*.52,H*.72);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(4,2,16,.45)');G.fillStyle=q;G.fillRect(0,0,W,H)}
}
let avant=performance.now();
function boucle(now){const dt=Math.min(.05,(now-avant)/1000);avant=now;t+=dt;avancer(dt);cam+=(viseur()-cam)*Math.min(1,dt*2.6);peindre();requestAnimationFrame(boucle)}
moi.sens=1;moi.x=170*Z+120;cam=viseur();peindre();$('voile').style.opacity=0;setTimeout(()=>$('aide').style.opacity=0,7000);
window.__quai={moi,pas(dt){t+=dt;avancer(dt);cam+=(viseur()-cam)*Math.min(1,dt*2.6);peindre()},aller(x){moi.x=x;cam=viseur()}};
if(!location.search.includes('film'))requestAnimationFrame(boucle);
})();
