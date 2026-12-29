/* la scène de pêche, vue en coupe : le ciel et la côte en haut, la mer, le fond. Peinte une fois par taille d'écran. */
(function(){
let g,s=11;const al=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+al()*(b-a);
const lg=(x0,y0,x1,y1,...c)=>{const d=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const rg=(x,y,r,...c)=>{const d=g.createRadialGradient(x,y,0,x,y,r);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
const F=(d,f,a=1)=>{g.globalAlpha=a;g.fillStyle=f;g.fill(new Path2D(d));g.globalAlpha=1};
const S=(d,c,w,a=1)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d));g.globalAlpha=1};
const O=(x,y,r,f,a=1)=>{g.globalAlpha=a;g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1};
const E=(x,y,a,b,f,al_=1,rot=0)=>{g.globalAlpha=al_;g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill();g.globalAlpha=1};
const dans=(d,f)=>{g.save();g.clip(new Path2D(d));f();g.restore()};
const toile=(W,H,D,f)=>{const c=document.createElement('canvas');c.width=Math.round(W*D);c.height=Math.round(H*D);g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);s=11;f();return c};

function nuage(x,y,w,a){g.save();g.globalAlpha=a;const c=new Path2D();c.rect(x-w,y-w,2*w,w);g.clip(c);
 const b=[[-.38,0,.14],[-.2,-.07,.2],[.02,-.13,.25],[.24,-.06,.19],[.42,0,.12]];
 for(const[dx,dy,r]of b)O(x+dx*w,y+dy*w,r*w,lg(0,y-w*.38,0,y,'#ffffff','#f4fafd','#bcd9ee'));for(const[dx,dy,r]of b)O(x+dx*w-r*w*.15,y+dy*w-r*w*.2,r*w*.62,'#fff',.55);g.restore()}
function phare(x,y,k){g.save();g.translate(x,y);g.scale(k,k);const c='M-13 0L-8 -104H8L13 0Z';dans(c,()=>{R(-14,-106,28,108,'#fbf8f0');R(-14,-38,28,22,'#d5473f');R(-14,-82,28,22,'#d5473f');R(-14,-106,28,108,lg(-13,0,13,0,'rgba(255,250,225,.3)','rgba(255,250,225,0)','rgba(20,50,90,.4)'))});
 R(-12,-109,24,5,'#27425e');R(-7,-124,14,15,'#bfe4ee');R(-7,-124,4,15,'#f4fdff');R(-.8,-124,1.6,15,'#27425e');F('M-10 -124L0 -137L10 -124Z','#d5473f');F('M-10 -124L0 -137L-1 -124Z','#f06a58');S('M0 -137V-145','#27425e',1.5);g.restore()}

/* le ciel et la côte, jusqu'à l'horizon HZ */
function ciel(W,HZ){
 R(0,0,W,HZ,lg(0,0,0,HZ,'#1862a8','#3f8fd0','#8cc8ea','#e6f4ee'));
 const sx=W*.83,sy=Math.max(30,HZ*.3);R(0,0,W,HZ,rg(sx,sy,230,'rgba(255,244,205,.85)','rgba(255,244,205,.18)','rgba(255,244,205,0)'));O(sx,sy,Math.min(17,HZ*.09),'#fffbea');
 nuage(W*.16,HZ*.54,Math.min(100,HZ*.6),.95);nuage(W*.58,HZ*.47,Math.min(66,HZ*.45),.8);nuage(W*.94,HZ*.7,Math.min(88,HZ*.5),.85);nuage(W*.43,HZ*.8,Math.min(54,HZ*.3),.6);
 const h=Math.min(1,HZ/238),n=Math.ceil(W/397)+1;
 g.save();g.translate(0,HZ);g.scale(1,h);g.translate(0,-238);
 for(let i=0;i<n;i++){g.save();g.translate(i*397,0);
  F('M0 238V186L30 168L52 180L84 158L118 192L146 186L188 214L230 204L262 218L300 194L330 202L362 180L397 192V238Z','#a7c6d8');
  F('M30 168L52 180L40 204L18 196ZM84 158L118 192L96 200L80 182ZM362 180L397 192L378 208Z','#c6dbe4');g.restore()}
 g.restore();
 /* à gauche les falaises et le village, à droite le cap et son phare */
 g.save();g.translate(0,HZ);g.scale(Math.min(1,W/397),h);g.translate(0,-238);
  const fal='M0 238V206L14 204L22 214L40 208L58 220L70 217L92 231L112 238Z';F(fal,lg(0,202,0,238,'#f0e6cf','#c3b8a0'));
  dans(fal,()=>{for(let i=0;i<26;i++){const x=U(0,105);S(`M${x} ${238-U(8,32)}l${U(-2,3)} ${U(8,22)}`,'#8f8674',U(.6,1.6),.4)}});
  for(let i=0;i<44;i++){const x=U(0,96),top=206+Math.max(0,x-20)*.34;E(x,top+U(-2,5),U(2,4.6),U(1.6,3.4),['#3c7a6a','#4f8a72','#2f665e'][i%3])}
  for(const[x,ht,c]of[[104,9,'#f2d9b0'],[113,12,'#f6ece0'],[123,8,'#e9b08a'],[131,11,'#f4e2b4'],[141,7,'#f6ece0'],[149,9,'#e8c4a4']]){R(x,238-ht,8,ht,c);F(`M${x-1} ${238-ht}l5 -4l5 4Z`,'#c4604a');R(x+2,238-ht+2.4,1.4,2,'#4a6a86');R(x+5,238-ht+2.4,1.4,2,'#4a6a86')}
  R(118,214,4,24,'#eadcc4');F('M117 214l3 -7l3 7Z','#a8503c');
 g.restore();
 const k=Math.min(1,W/397);g.save();g.translate(W,HZ);g.scale(k,h);g.translate(-397,-238);
  F('M272 238Q286 226 304 225Q322 214 346 217Q372 210 397 215V238Z',lg(0,210,0,238,'#d8cdb4','#93897a'));
  for(let i=0;i<30;i++)E(U(346,397),218+U(-4,7),U(2,4.6),U(1.6,3),['#3c7a6a','#4f8a72'][i%2]);
  phare(318,221,.62);
 g.restore();
 R(0,HZ-1.4,W,1.6,'#f4fcfc')}

/* la mer vue d'un peu haut, de l'horizon à la coupe */
function mer(W,HZ,WL){R(0,HZ,W,WL-HZ+80,lg(0,HZ,0,WL,'#9ad4da','#48a8c0','#227f9e','#196c8c'));
 for(let i=0;i<W*.75;i++){const q=Math.pow(al(),1.5),y=HZ+2+q*(WL-HZ),w=3+q*30*al()+q*6,x=U(-20,W);S(`M${x} ${y}q${w/2} ${-.6-q*3.4} ${w} 0`,al()<.55?'#e8fbfc':'#0a4668',.5+q*1.7,al()<.55?.34:.24)}
 for(let i=0;i<120;i++){const q=(i*.618)%1,y=HZ+1.5+q*q*(WL-HZ),d=Math.sin(i*12.9)*(7+q*52);R(W*.8+d,y,1.4+(i%6)+q*7,.7+q*.8,'rgba(255,252,228,.85)')}}

/* ---------- sous la surface ---------- */
const sable=(W,H,SOL)=>`M0 ${SOL}Q${W*.17} ${SOL-22} ${W*.36} ${SOL}T${W*.74} ${SOL+6}T${W} ${SOL-14}V${H}H0Z`;
/* un rocher : des facettes, des creux, des algues rases et la lumière sur le dessus */
function roc(x,y,a,b,graine){if(window.FOND3D)return;s=graine;const pts=[];for(let i=0;i<=14;i++){const t=Math.PI*(1-i/14),r=1+U(-.11,.11);pts.push([x+Math.cos(t)*a*r,y-Math.pow(Math.sin(t),.72)*b*r])}
 const d='M'+(x-a)+' '+(y+6)+pts.map(p=>'L'+p[0]+' '+p[1]).join('')+'L'+(x+a)+' '+(y+6)+'Z';
 F(d,lg(x-a*.5,y-b,x+a*.4,y,'#84a89c','#4c7076','#22404e','#0e2432'));
 dans(d,()=>{for(let i=1;i<13;i+=2){const p=pts[i];F(`M${p[0]} ${p[1]}L${pts[i+1][0]} ${pts[i+1][1]}L${x+U(-a*.4,a*.4)} ${y-U(b*.1,b*.6)}Z`,i<7?'#dcf6e8':'#04141f',i<7?.16:.24)}
  for(let i=0;i<a*3.4;i++){const px=x+U(-a,a),py=y-U(-4,b*1.05);E(px,py,U(.6,3),U(.5,2.2),['#5f9a6c','#b86a84','#d6b066','#0a2230','#8ac0a8','#7a58a0'][i%6],U(.25,.62))}
  for(let i=0;i<a/5;i++){const px=x+U(-a*.8,a*.8),py=y-U(b*.1,b*.8),r=U(1.6,4.5);E(px,py,r*1.3,r,'#051018',.6);S(`M${px-r} ${py+r*.7}q${r} ${r*.6} ${r*2} 0`,'#a8d0c0',.8,.45)}
  R(x-a,y-b*.45,a*2,b*.6,lg(0,y-b*.45,0,y+6,'rgba(4,18,30,0)','rgba(4,18,30,.55)'))});
 S('M'+pts.slice(1,9).map(p=>p[0]+' '+p[1]).join('L'),'#d8fff0',1.6,.38)}
function corail(x,y,h,c,c2){const br=(x,y,a,l,w,n)=>{const x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l,mx=x+Math.sin(a)*l*.5+U(-4,4),my=y-Math.cos(a)*l*.5;S(`M${x} ${y}Q${mx} ${my} ${x2} ${y2}`,c,w);S(`M${x-w*.2} ${y}Q${mx-w*.2} ${my} ${x2-w*.2} ${y2}`,c2,w*.35,.85);
  if(n>0){br(x2,y2,a-U(.25,.62),l*.78,w*.7,n-1);br(x2,y2,a+U(.25,.62),l*.78,w*.7,n-1)}else{O(x2,y2,w*.9,c2);O(x2-w*.3,y2-w*.3,w*.35,'#fff',.8)}};br(x,y,U(-.2,.2),h,4.6,3)}
function eponge(x,y,h,w,c,c2){const d=`M${x-w*.7} ${y}C${x-w*.9} ${y-h*.5} ${x-w*1.1} ${y-h*.8} ${x-w} ${y-h}H${x+w}C${x+w*1.1} ${y-h*.8} ${x+w*.9} ${y-h*.5} ${x+w*.7} ${y}Z`;F(d,lg(x-w,0,x+w,0,c2,c,c2));dans(d,()=>{for(let i=0;i<h;i++)O(x+U(-w,w),y-U(0,h),U(.5,1.4),i%2?'#fff':'#3a0c10',.3)});E(x,y-h,w,w*.42,c);E(x,y-h,w*.62,w*.24,'#2a0a18')}
function amphore(x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.rotate(1.22);E(8,2,14,32,'rgba(20,10,0,.3)');F('M-4 -34h8l1 8C14 -20 16 -4 12 10L4 34h-8L-12 10C-16 -4 -14 -20 -5 -26Z',lg(-15,0,15,0,'#f0aa7c','#b0603e','#5a2a1c'));R(-6,-37,12,4,'#c87850');S('M-4 -30C-16 -30 -16 -16 -12 -12M4 -30C16 -30 16 -16 12 -12','#a85838',3);for(const k_ of[-10,2,14])S(`M-12 ${k_}Q0 ${k_+4} 12 ${k_}`,'#f8c8a0',1,.55);for(let i=0;i<34;i++)E(U(-11,11),U(-20,26),U(.8,2.4),U(.8,1.8),i%2?'#8fc0a0':'#3a5a4a',.65);g.restore()}
function etoile(x,y,k,r){g.save();g.translate(x,y);g.scale(k,k*.8);g.rotate(r);E(2,3,15,13,'rgba(30,14,0,.32)');F('M0 -16Q3 -5 5 -4Q10 -7 16 -3Q10 0 8 3Q10 10 9 14Q4 10 0 8Q-4 10 -9 14Q-10 10 -8 3Q-10 0 -16 -3Q-10 -7 -5 -4Q-3 -5 0 -16Z',rg(-3,-4,19,'#d8a878','#a86038','#6c3418'));for(let i=0;i<5;i++){g.rotate(1.2566);for(const d of[4,7.5,11,13.6])O(0,-d,1.25-d*.05,'#ffe8c0')}g.restore()}
function coquille(x,y,k,r){g.save();g.translate(x,y);g.scale(k,k);g.rotate(r);E(1,2,9,4,'rgba(30,14,0,.3)');F('M0 4L-9 -3Q-8 -10 0 -10Q8 -10 9 -3Z',lg(0,-10,0,4,'#fff4e0','#e8b8a0'));for(let i=-3;i<=3;i++)S(`M0 3L${i*2.6} ${-9+Math.abs(i)}`,'#b87868',.8,.6);g.restore()}
/* l'épave et l'ancre, au loin dans le bleu */
function epave(x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.rotate(-.09);
 F('M-96 -8C-70 26 50 30 90 -22L84 -46L70 -28C30 -18 -40 -18 -78 -34Z','#0c4a68');
 S('M-84 -6C-40 10 30 12 80 -22M-76 4C-36 20 30 20 70 -8','#2a7090',2,.6);for(let i=0;i<9;i++)S(`M${-66+i*16} -20q3 18 0 32`,'#08384f',2,.7);
 F('M-22 -20L-10 -96L-6 -96L-12 -20Z','#0c4a68');S('M-30 -78L24 -66','#0c4a68',3.4);F('M-24 -75q10 24 -4 40q18 -8 26 -34Z','#1a5c78',.8);
 for(const px of[18,38,56])O(px,-4,4,'#06283c');g.restore()}
function ancre(x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.rotate(.34);const c='#123c52';S('M0 -44V26',c,7);S('M-16 -28H16',c,5);g.beginPath();g.strokeStyle=c;g.lineWidth=4;g.arc(0,-52,8,0,7);g.stroke();S('M-30 6C-28 26 -12 30 0 28C12 30 28 26 30 6',c,7);F('M-36 12L-30 -2L-22 10Z',c);F('M36 12L30 -2L22 10Z',c);S('M-2 -42V22','#4a90a8',1.6,.7);S('M-2 -30q24 20 6 44','#8a7a50',2,.6);g.restore()}
/* un relief lointain : peint en petit puis agrandi, il devient flou comme dans l'eau */
function lointain(W,H,pas,dessin){const c=document.createElement('canvas');c.width=Math.ceil(W/pas);c.height=Math.ceil(H/pas);const avant=g;g=c.getContext('2d');g.scale(1/pas,1/pas);dessin();g=avant;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,c.width*pas,c.height*pas)}
function fond(W,H,WL,SOL){
 const prof=H-WL,k=Math.max(.5,Math.min(1.15,prof/390,W/340));
 if(!window.FOND3D){
 R(0,WL-12,W,prof+12,lg(0,WL,0,H,'rgba(72,200,208,.5)','rgba(28,150,182,.95)','#0e6c96','#094268','#052440'));
 R(0,WL,W,prof,rg(W*.83,WL-40,Math.max(W,prof)*.9,'rgba(190,255,235,.42)','rgba(120,230,230,.12)','rgba(120,230,230,0)'));}
 /* les fonds, de plus en plus proches et de plus en plus sombres */
 const crete=(y0,amp,col,al_,graine,pointe)=>{if(window.FOND3D){return}s=graine;let d=`M0 ${H}L0 ${y0}`,x=0;while(x<W){const l=U(24,66),h=U(.2,1)*amp;d+=pointe?`L${x+l*.3} ${y0-h}L${x+l*.55} ${y0-h*U(.6,1)}L${x+l} ${y0-U(0,amp*.25)}`:`Q${x+l*.5} ${y0-h*1.5} ${x+l} ${y0-U(0,amp*.25)}`;x+=l}F(d+`L${W+60} ${H}Z`,col,al_)};
 const P=Math.max(.5,Math.min(1.2,prof/390));
 lointain(W,H,6,()=>crete(SOL-128*P,108*P,'#1a86ac',.6,41,1));
 lointain(W,H,3,()=>{crete(SOL-78*P,82*P,'#106a90',.75,73,1);epave(W*.6,SOL-62*P,.82*k)});
 lointain(W,H,2,()=>{crete(SOL-30*P,44*P,'#0b5276',.85,19);ancre(W*.3,SOL-26*k,.7*k);s=57;for(let i=0;i<W/5;i++){const x=U(0,W),b=SOL-U(-4,22*P);S(`M${x} ${b}q${U(-8,8)} ${-U(14,30)*P} ${U(-9,9)} ${-U(26,56)*P}`,i%2?'#0d5c70':'#0a4a64',U(1.6,3),.85)}});
 /* le sable */
 if(!window.FOND3D){
 const sab=sable(W,H,SOL);F(sab,lg(0,SOL-20,0,H,'#f0dca8','#cfae76','#96794e','#5c4a36'));
 dans(sab,()=>{s=83;for(let j=0;j<(H-SOL+30)/11;j++){const y=SOL-12+j*11+U(-3,3);let d=`M-20 ${y}`;for(let x=-20;x<W+20;x+=U(26,44))d+=`q${U(10,20)} ${U(-6,-2)} ${U(26,44)} ${U(-2,2)}`;S(d,'#7a5c34',1.6,.26);g.save();g.translate(0,2.2);S(d,'#fff6d0',1.3,.34);g.restore()}
  for(let i=0;i<W*2.6;i++)E(U(0,W),U(SOL-24,H),U(.3,1.3),U(.25,.9),['#5a4228','#fff4d4','#a87c4c','#e8a888'][i%4],.5);
  for(let i=0;i<W/22;i++){const x=U(0,W),y=U(SOL+8,H-6),r=U(2,6);E(x+1.5,y+r*.45,r*1.2,r*.6,'#3a2a14',.35);E(x,y,r*1.15,r*.75,['#b8a888','#8c8474','#d8c4a0','#a89078'][i%4]);E(x-r*.3,y-r*.25,r*.5,r*.25,'#fff',.45)}
  R(0,SOL-24,W,H-SOL+24,lg(0,SOL+10,0,H,'rgba(6,30,60,0)','rgba(6,30,60,.55)'))});
 }
 /* les rochers du premier plan et ce qui pousse dessus */
 g.save();g.translate(W,SOL);g.scale(k,k);roc(-34,26,70,124,5);corail(-18,-82,22,'#9c3c34','#c8786a');corail(-62,-62,14,'#9c3c34','#c8786a');eponge(-52,-52,26,6,'#a88a40','#6c5420');eponge(-40,-58,36,7,'#a88a40','#6c5420');roc(-104,40,42,52,11);g.restore();
 g.save();g.translate(0,SOL);g.scale(k,k);roc(20,30,64,86,23);corail(42,-44,19,'#a86a34','#cc9a68');eponge(8,-50,30,6.5,'#6c5480','#3c2a4c');eponge(20,-46,20,5.5,'#6c5480','#3c2a4c');roc(86,42,34,36,31);g.restore();
 amphore(W*.57,SOL+36*k,k);
 etoile(W*.45,SOL+56*k,k,.2);etoile(W*.86,SOL+40*k,k*.7,.9);
 coquille(W*.33,SOL+34*k,k,.3);coquille(W*.68,SOL+62*k,k*1.1,-.4);
 for(const[x,y,r]of[[W*.36,SOL+22,8*k],[W*.73,SOL+22,9*k],[W*.30,SOL+44,5.5*k]]){E(x+2,y+r*.5,r*1.5,r*.6,'#2a1a10',.4);for(let i=0;i<34;i++){const t=i*.185;S(`M${x} ${y}L${x+Math.cos(t)*r*2} ${y+Math.sin(t)*r*1.6}`,i%2?'#1c0c34':'#6a44a0',1)}O(x,y,r*.8,rg(x-2,y-3,r,'#8a5cbc','#24103c'))}
}
/* ---------- ce qui vit : la lumière, les reflets sur le sable, les herbes, les anémones ---------- */
/* des filets de lumière, en tuile qui se répète */
function reseauLumiere(){const n=128,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),im=q.createImageData(n,n),pts=[];s=131;for(let j=0;j<5;j++)for(let i=0;i<5;i++)pts.push([(i+U(.1,.9))*n/5,(j+U(.1,.9))*n/5]);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=1e9,b=1e9;const xx=x+Math.sin(y*.147)*3,yy=y+Math.sin(x*.196)*3;for(const p of pts){let dx=Math.abs(xx-p[0]),dy=Math.abs(yy-p[1]);dx=Math.min(dx,Math.abs(n-dx));dy=Math.min(dy,Math.abs(n-dy));const d=dx*dx+dy*dy;if(d<a){b=a;a=d}else if(d<b)b=d}
  const v=Math.max(0,1-(Math.sqrt(b)-Math.sqrt(a))/7),i=(y*n+x)*4;im.data[i]=210;im.data[i+1]=255;im.data[i+2]=236;im.data[i+3]=Math.pow(v,2.4)*255}
 q.putImageData(im,0,0);return c}
let tuile=null;
function semer(W,H,WL,SOL){s=29;const k=Math.max(.5,Math.min(1.1,W/380,(H-WL)/300)),touffes=[];
 for(const[x,y,n,h]of[[.015,58,9,78],[.1,44,7,56],[.19,70,8,64],[.27,30,5,36],[.66,40,5,40],[.76,66,8,62],[.9,52,9,84],[.985,30,7,66]]){const b=[];for(let i=0;i<n;i++)b.push({dx:U(-16,16)*k,h:h*U(.5,1.12)*k,w:U(2.6,4.6)*k,p:U(0,6),pli:U(-12,12)*k,c:i%3});touffes.push({x:x*W,y:Math.min(H+4,SOL+y*k),b})}
 const anemones=[[.155,26,1],[.82,70,.85],[.53,92,.7]].map(([x,y,t],i)=>({x:x*W,y:Math.min(H-6,SOL+y*k),r:t*k,c:[['#a86a7a','#dcc0c4','#5c3040'],['#6a9c8c','#c4dcd0','#264c44'],['#b08458','#dcccac','#64401c']][i],p:i*2.1}));
 const plancton=[];for(let i=0;i<Math.min(90,W*(H-WL)/3600);i++)plancton.push([U(0,W),U(0,H-WL),U(.5,1.7),U(0,6),U(3,11)]);
 const banc=[];for(let i=0;i<34;i++)banc.push([U(-1,1),U(-1,1),U(0,6),U(.6,1.25)]);
 const rais=document.createElement('canvas');rais.width=Math.ceil(W/7);rais.height=Math.ceil((H-WL)/7);
 return{W,H,WL,SOL,k,touffes,anemones,plancton,banc,rais,sab:new Path2D(sable(W,H,SOL))}}
/* à peindre entre le décor et les poissons */
function lumiere(ctx,v,t){const{W,H,WL,SOL,k}=v,prof=H-WL;if(!tuile)tuile=reseauLumiere();
 ctx.save();
 /* le banc de petits poissons, très loin */
 const bx=((t*13)%(W+260))-130,by=WL+prof*.24+Math.sin(t*.3)*prof*.05;ctx.fillStyle='rgba(6,52,82,.42)';
 for(const[dx,dy,p,z]of v.banc){const x=bx+dx*70+Math.sin(t*1.3+p)*6,y=by+dy*26+Math.sin(t*1.7+p*2)*4,l=7*z*k;ctx.beginPath();ctx.moveTo(x+l,y);ctx.quadraticCurveTo(x,y-l*.45,x-l*.6,y);ctx.lineTo(x-l,y-l*.36);ctx.lineTo(x-l,y+l*.36);ctx.lineTo(x-l*.6,y);ctx.quadraticCurveTo(x,y+l*.45,x+l,y);ctx.fill()}
 /* les rais du soleil, dessinés en petit : agrandis, ils sont doux */
 const q=v.rais.getContext('2d'),rw=v.rais.width,rh=v.rais.height;q.clearRect(0,0,rw,rh);q.globalCompositeOperation='lighter';
 for(let i=0;i<9;i++){const x=rw*(i/8*1.25-.05)+Math.sin(t*.23+i*1.7)*rw*.035,w=rw*(.016+.034*((i*.618)%1))*(1+.25*Math.sin(t*.5+i*3)),a=.2+.14*Math.sin(t*.7+i*2.3),l=rh*(.55+.4*((i*.41)%1)),pente=rw*.16+(x/rw-.83)*-rw*.22;
  const d=q.createLinearGradient(0,0,0,l);d.addColorStop(0,`rgba(190,255,232,${a})`);d.addColorStop(1,'rgba(190,255,232,0)');q.fillStyle=d;q.beginPath();q.moveTo(x-w*.5,0);q.lineTo(x+w*.5,0);q.lineTo(x-pente+w*1.7,l);q.lineTo(x-pente-w*1.7,l);q.fill()}
 ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;ctx.drawImage(v.rais,0,WL,rw*7,rh*7);
 /* les reflets qui dansent : sous la surface et sur le sable */
 const motif=ctx.createPattern(tuile,'repeat'),nappe=(y,h,ex,ey,dx,dy,a)=>{ctx.save();ctx.globalAlpha=a;ctx.translate(dx,y+dy);ctx.scale(ex,ey);ctx.fillStyle=motif;ctx.fillRect(-dx/ex-4,-dy/ey,(W+8)/ex,h/ey);ctx.restore()};
 const haut=Math.min(46,prof*.14);
 nappe(WL+3,haut*.5,1.5*k,.34*k,(t*14)%(192*k),0,.32);nappe(WL+3+haut*.5,haut*.6,2*k,.3*k,-(t*9)%(256*k),0,.14);
 ctx.save();ctx.clip(v.sab);
 nappe(SOL-24,H-SOL+24,1.05*k,.46*k,(t*7)%(134*k),Math.sin(t*.6)*4,.3);nappe(SOL-24,H-SOL+24,1.5*k,.6*k,-(t*5)%(192*k),Math.cos(t*.5)*5,.2);
 ctx.restore();ctx.restore();
 /* le plancton qui flotte dans la lumière */
 ctx.fillStyle='#e8fff6';for(const[x,y,r,p,vit]of v.plancton){ctx.globalAlpha=.16+.22*(1+Math.sin(t*1.4+p*3))/2;ctx.beginPath();ctx.arc((x+t*vit+Math.sin(t*.8+p)*6)%W,WL+12+(y+Math.sin(t*.5+p)*9+prof)%prof,r,0,7);ctx.fill()}ctx.globalAlpha=1}
/* à peindre devant les poissons : les herbiers et les anémones */
const VERTS=[['#17503a','#5e9a5c'],['#0c4038','#367c60'],['#2e5a30','#8a9e54']];
function vie(ctx,v,t){ctx.save();
 for(const f of v.touffes){for(const b of f.b){const x=f.x+b.dx,y=f.y,d=Math.sin(t*.9+b.p+f.x*.02)*b.h*.13+b.pli,h=b.h,w=b.w,[c0,c1]=VERTS[b.c],gr=ctx.createLinearGradient(0,y,0,y-h);gr.addColorStop(0,c0);gr.addColorStop(1,c1);ctx.fillStyle=gr;
   ctx.beginPath();ctx.moveTo(x-w,y);ctx.bezierCurveTo(x-w+d*.3,y-h*.4,x-w*1.2+d*.5,y-h*.75,x+d-w*.2,y-h);ctx.quadraticCurveTo(x+d+w*.7,y-h-1,x+d+w*.9,y-h*.94);ctx.bezierCurveTo(x+w*.8+d*.5,y-h*.7,x+w+d*.3,y-h*.36,x+w,y);ctx.fill();
   ctx.strokeStyle='rgba(220,255,190,.34)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+d*.3,y-h*.4,x+d*.5,y-h*.74,x+d+w*.3,y-h*.95);ctx.stroke()}}
 ctx.lineCap='round';
 for(const a of v.anemones){const r=a.r,[c,clair,sombre]=a.c;ctx.fillStyle=sombre;ctx.beginPath();ctx.ellipse(a.x,a.y,13*r,9*r,0,Math.PI,0);ctx.fill();ctx.fillRect(a.x-13*r,a.y-1,26*r,4*r);
  for(let i=0;i<24;i++){const q=i/23-.5,an=q*3+Math.sin(t*1.5+i*.7+a.p)*.24,l=(19+7*((i*.37)%1))*r,x0=a.x+q*20*r,y0=a.y-5*r,x1=x0+Math.sin(an)*l,y1=y0-Math.cos(an)*l*(i%2?.82:1);
   ctx.strokeStyle=i%2?sombre:c;ctx.lineWidth=3.2*r;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(x0+Math.sin(an*.4)*l*.6+Math.sin(t*2+i)*2,y0-l*.62,x1,y1);ctx.stroke();ctx.fillStyle=clair;ctx.beginPath();ctx.arc(x1,y1,1.9*r,0,7);ctx.fill()}}
 ctx.restore()}
window.Decor={peindre(W,H,D,HZ,WL,SOL){return{haut:toile(W,WL+70,D,()=>{ciel(W,HZ);mer(W,HZ,WL);g.globalCompositeOperation='destination-out';R(0,WL+10,W,64,lg(0,WL+10,0,WL+68,'rgba(0,0,0,0)','#000'));g.globalCompositeOperation='source-over'}),bas:toile(W,H,D,()=>fond(W,H,WL,SOL)),vivant:semer(W,H,WL,SOL)}},lumiere,vie};
})();
