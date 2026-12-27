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

function roc(x,y,a,b,c,c2){const d=`M${x-a} ${y}L${x-a*.92} ${y-b*.45}L${x-a*.62} ${y-b*.86}L${x-a*.28} ${y-b*.8}L${x} ${y-b*1.12}L${x+a*.34} ${y-b*.92}L${x+a*.7} ${y-b*.74}L${x+a*.95} ${y-b*.34}L${x+a} ${y}Z`;F(d,lg(x-a*.4,y-b*1.1,x+a*.3,y,c,c2));
 dans(d,()=>{F(`M${x-a*.62} ${y-b*.86}L${x-a*.28} ${y-b*.8}L${x} ${y-b*1.12}L${x-a*.1} ${y-b*.5}L${x-a*.55} ${y-b*.34}Z`,'#e0f4ec',.22);F(`M${x+a*.34} ${y-b*.92}L${x+a*.2} ${y-b*.3}L${x+a*.62} ${y}H${x+a}V${y-b}Z`,'#04182a',.3);
  for(let i=0;i<a*1.4;i++)E(x+U(-a,a),y-U(0,b),U(.8,2.6),U(.6,1.8),['#6aa27c','#c8788a','#d8b46a','#0c2a38'][i%4],.45)})}
function gorgone(x,y,h,c){const br=(x,y,a,l,w,n)=>{const x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l;S(`M${x} ${y}Q${x+Math.sin(a)*l*.5+U(-4,4)} ${y-Math.cos(a)*l*.5} ${x2} ${y2}`,c,w);if(n>0){br(x2,y2,a-U(.25,.65),l*.78,w*.68,n-1);br(x2,y2,a+U(.25,.65),l*.78,w*.68,n-1)}};br(x,y,U(-.15,.15),h,4,4)}
function amphore(x,y){g.save();g.translate(x,y);g.rotate(1.22);F('M-4 -34h8l1 8C14 -20 16 -4 12 10L4 34h-8L-12 10C-16 -4 -14 -20 -5 -26Z',lg(-15,0,15,0,'#e0966a','#b0603e','#6a3424'));R(-6,-37,12,4,'#c87850');S('M-4 -30C-16 -30 -16 -16 -12 -12M4 -30C16 -30 16 -16 12 -12','#a85838',3);for(const k of[-10,2,14])S(`M-12 ${k}Q0 ${k+4} 12 ${k}`,'#f0c098',1,.5);for(let i=0;i<26;i++)E(U(-11,11),U(-20,26),U(.8,2),U(.8,1.6),i%2?'#8fc0a0':'#3a5a4a',.6);g.restore()}

/* sous la surface : l'eau, les lointains, le sable et les rochers ; SOL : le haut du sable */
function fond(W,H,WL,SOL){
 R(0,WL-12,W,H-WL+12,lg(0,WL,0,H,'rgba(46,158,184,.55)','rgba(20,120,154,.96)','#0b5078','#083456','#052038'));
 const P=Math.max(.45,Math.min(1.2,(H-WL)/390));
 g.save();g.translate(0,H);g.scale(1,P);
  F(`M0 -178Q${W*.06} -250 ${W*.15} -208L${W*.21} -226Q${W*.3} -170 ${W*.38} -182T${W*.58} -196L${W*.66} -176Q${W*.79} -190 ${W*.84} -250L${W*.91} -232Q${W*.97} -270 ${W} -240V0H0Z`,'#10638a',.55);
  F(`M0 -142Q${W*.13} -190 ${W*.24} -138T${W*.53} -148Q${W*.63} -132 ${W*.73} -168T${W} -172V0H0Z`,'#0a4a6c',.8);
 g.restore();
 const sab=`M0 ${SOL}Q${W*.17} ${SOL-22} ${W*.36} ${SOL}T${W*.74} ${SOL+6}T${W} ${SOL-14}V${H}H0Z`;F(sab,lg(0,SOL-20,0,H,'#e2cc98','#b89a68','#7a6444'));
 dans(sab,()=>{for(let i=0;i<W*.16;i++){const x=U(-10,W),y=U(SOL-6,H);S(`M${x} ${y}q${U(8,16)} -4 ${U(18,34)} 0`,'#6e5636',1,.3);S(`M${x} ${y+1.6}q${U(8,16)} -4 ${U(18,34)} 0`,'#fff4d0',1,.34)}
  for(let i=0;i<W*.5;i++)E(U(0,W),U(SOL-4,H),U(.4,1.6),U(.3,1),i%2?'#5a4630':'#fff2d0',.45);R(0,SOL-20,W,H-SOL+20,lg(0,SOL+20,0,H,'rgba(4,20,40,0)','rgba(4,20,40,.5)'))});
 const k=Math.max(.5,Math.min(1.15,(H-WL)/390,W/340));
 g.save();g.translate(W,SOL);g.scale(k,k);
  roc(-41,22,66,108,'#7c9896','#1f3a48');gorgone(-19,-64,21,'#e8624a');roc(-103,36,40,48,'#8ea29a','#2c464e');
  E(-45,-10,21,16,'#0a1c26');g.restore();
 g.save();g.translate(0,SOL);g.scale(k,k);
  roc(24,24,60,74,'#76908e','#1f3844');gorgone(40,-32,19,'#f0a040');roc(82,38,32,32,'#8ea29a','#30484e');g.restore();
 amphore(W*.55,SOL+34*k);
 for(const[x,y,r]of[[W*.36,SOL+26,9*k],[W*.68,SOL+18,8*k],[W*.31,SOL+44,5.5*k]]){for(let i=0;i<28;i++){const t=i*.2244;S(`M${x} ${y}L${x+Math.cos(t)*r*1.9} ${y+Math.sin(t)*r*1.5}`,i%2?'#2c1848':'#5a3a84',1.1)}O(x,y,r*.8,rg(x-2,y-3,r,'#7a50a8','#2c1848'))}
 g.save();g.translate(W*.44,SOL+52*k);g.rotate(.2);g.scale(k,k);F('M0 -15Q3 -5 5 -4Q10 -6 15 -3Q10 0 8 3Q9 9 9 13Q4 10 0 8Q-4 10 -9 13Q-9 9 -8 3Q-10 0 -15 -3Q-10 -6 -5 -4Q-3 -5 0 -15Z',rg(0,0,16,'#ffc06a','#e8701c'));for(let i=0;i<5;i++){g.rotate(1.2566);O(0,-7,1,'#ffe8c0');O(0,-10.5,.8,'#ffe8c0')}g.restore();
}
/* les herbiers, en deux couleurs : ils bougent, donc peints à chaque image */
function herbes(W,SOL){s=29;const l=[],k=Math.max(.5,Math.min(1.1,W/380));for(let i=0;i<64;i++){const x=al()<.56?U(-4,W*.3):U(W*.66,W+4);l.push({x,y:SOL+U(14,66)*k,h:U(18,66)*k,c:al()<.5,p:U(0,6)})}return l}
function herbe(ctx,a,t){const d=Math.sin(t*1.1+a.p)*9,x=a.x,y=a.y,h=a.h;ctx.fillStyle=a.c?'#4f9a62':'#2c7a5e';ctx.beginPath();ctx.moveTo(x-2.4,y);ctx.bezierCurveTo(x+d*.7,y-h*.35,x-d*.5,y-h*.7,x+d,y-h);ctx.bezierCurveTo(x-d*.2,y-h*.66,x+d*.9+4,y-h*.34,x+2.8,y);ctx.fill()}
window.Decor={peindre(W,H,D,HZ,WL,SOL){return{haut:toile(W,WL+70,D,()=>{ciel(W,HZ);mer(W,HZ,WL)}),bas:toile(W,H,D,()=>fond(W,H,WL,SOL)),herbes:herbes(W,SOL)}},herbe};
})();
