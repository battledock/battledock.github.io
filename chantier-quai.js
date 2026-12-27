/* le chantier : le quai, le pointu et le travail autour. Même main que l'index : aplats, lumières fines, aucun contour. */
(function(){
let g,s=5;const R_=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+R_()*(b-a);
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const clair=(c,t)=>mel(c,'#fff6e6',t),fonce=(c,t)=>mel(c,'#10243a',t);
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()};
const T=(pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()};
const O=(x,y,a,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,a,0,7);g.fill()};
const E=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const F=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))};
const S=(d,c,w,cap)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=cap||'round';g.stroke(new Path2D(d))};
const V=(y0,y1,st)=>{const d=g.createLinearGradient(0,y0,0,y1);st.forEach((c,i)=>d.addColorStop(i/(st.length-1),c));return d};
const Hz=(x0,x1,st)=>{const d=g.createLinearGradient(x0,0,x1,0);st.forEach(([o,c])=>d.addColorStop(o,c));return d};
/* une pièce de bois : le corps, l'arête éclairée, le dessous dans l'ombre */
function bois(x,y,w,h,c='#a9794c'){R(x,y,w,h,c);if(w>=h){R(x,y,w,Math.min(1,h*.3),clair(c,.45));R(x,y+h-Math.min(1.200,h*.3),w,Math.min(1.200,h*.3),fonce(c,.35))}else{R(x,y,Math.min(1,w*.3),h,clair(c,.45));R(x+w-Math.min(1.200,w*.3),y,Math.min(1.200,w*.3),h,fonce(c,.35))}}
const longeron=(x0,y0,x1,y1,w,c='#9a6c44')=>{T([[x0,y0],[x1,y1]],fonce(c,.25),w);T([[x0-w*.18,y0],[x1-w*.18,y1]],c,w*.62);T([[x0-w*.3,y0],[x1-w*.3,y1]],clair(c,.4),Math.max(.4,w*.18))};

/* ---------- le quai du chantier ---------- */
function sol(x0,x1,y0){const H=y0+170,W=x1-x0;
 R(x0,y0,W,H-y0,V(y0,y0+110,['#ddd5c4','#d3bd97','#b99269']));
 R(x0,y0,W,1.400,'#fff8e8');R(x0,y0+1.400,W,3,'#a99682');
 for(let y=y0+13,h=13;y<H;y+=h,h*=1.280){R(x0,y,W,.8,'rgba(110,86,62,.32)');R(x0,y+.9,W,.7,'rgba(255,248,230,.4)');for(let x=x0+U(10,50);x<x1;x+=U(44,76))T([[x,y],[x+(x-195)*.06,y+h]],'rgba(110,86,62,.26)',.7)}
 for(let i=0;i<W*1.4;i++){const y=y0+6+R_()*(H-y0);R(U(x0,x1),y,U(.6,2.200),.7,R_()<.5?'rgba(96,72,50,.2)':'rgba(255,246,226,.35)')}}
/* le hangar du chantier, comme ceux du quai d'en face en plus proche */
function hangar(y0){
 R(0,y0-112,74,112,V(y0-112,y0,['#eadfca','#cdbb9e']));
 P([[-6,y0-110],[30,y0-138],[82,y0-110]],'#b0533c');P([[30,y0-138],[82,y0-110],[72,y0-110]],'#8e3f30');T([[-6,y0-110],[30,y0-138],[82,y0-110]],'#e8a888',.9);
 for(let k=1;k<5;k++)T([[30-k*8,y0-138+k*6.200],[30+k*10.400,y0-138+k*5.800]],'rgba(80,30,20,.3)',.6);
 R(0,y0-110,74,2.400,'rgba(50,30,20,.28)');
 R(7,y0-101,60,13,'#22385a');R(7,y0-101,60,.8,'#6f89ac');g.fillStyle='#f4ecd8';g.font='700 7.200px Oswald';g.textAlign='center';g.letterSpacing='.6px';g.fillText('CHANTIER NAVAL',37,y0-92,55);g.letterSpacing='0px';g.textAlign='left';
 R(12,y0-78,46,78,V(y0-78,y0,['#25262e','#4a4038']));R(12,y0-78,46,1.200,'#7a6a5a');for(const x of[9,58])bois(x,y0-79,3.400,79,'#7a5a40');
 /* les outils au mur, à l'échelle */
 T([[18,y0-66],[52,y0-66]],'#8a6a48',1.200);
 P([[20,y0-63],[34,y0-61],[34,y0-59],[20,y0-56]],'#b8c2ca');R(17,y0-64,4,9,'#a9794c');
 longeron(40,y0-64,40,y0-52,1.600);R(36.500,y0-65,7,3.400,'#8a939c');
 for(let i=0;i<3;i++){T([[47+i*3.400,y0-64],[47+i*3.400,y0-56+i*2]],'#c4ced6',1);O(47+i*3.400,y0-65,1.200,'#a9794c')}
 g.strokeStyle='#c4a878';g.lineWidth=1.400;for(const r of[6,4.200]){g.beginPath();g.arc(26,y0-44,r,0,7);g.stroke()}
 bois(14,y0-12,32,3,'#8a6444');bois(16,y0-9,2,9,'#6a4a34');bois(42,y0-9,2,9,'#6a4a34')}
/* la potence : un mât d'acier, sa flèche, son palan */
function potence(y0){const x=372;
 R(x-6,y0-4,13,7,'#3a4350');R(x-2.400,y0-150,5,150,Hz(x-2.400,x+2.600,[[0,'#9a4a3c'],[.45,'#c4584a'],[1,'#7a342c']]));
 T([[x,y0-146],[318,y0-126]],'#a04a42',3.400);T([[x,y0-147],[318,y0-127]],'#e09080',.8);T([[x,y0-112],[340,y0-134]],'#8a3428',1.800);T([[x,y0-150],[318,y0-127]],'#2c3440',.6);
 O(320,y0-124,3,'#3a4350');O(320,y0-124,1.100,'#aab4bc');T([[320,y0-122],[320,y0-92]],'#2c3440',.7);R(317,y0-93,6,6,'#e0b040');g.strokeStyle='#3a4350';g.lineWidth=1.500;g.beginPath();g.arc(320,y0-83,3.200,-1.300,3.400);g.stroke()}


/* ---------- le pointu ---------- */
const COQUE='M34 404 C96 430 240 433 352 395 C352 434 330 464 290 475 C220 485 150 485 106 478 C64 468 40 442 34 404 Z';
const SHEER='M34 404 C96 430 240 433 352 395';
/* un point du liston, pour accrocher les frises */
const tonture=t=>{const u=1-t;return[u*u*u*34+3*u*u*t*96+3*u*t*t*240+t*t*t*352,u*u*u*404+3*u*u*t*430+3*u*t*t*433+t*t*t*395]};
function embleme(e,x,y,k,c){g.save();g.translate(x,y);g.scale(k,k);
 if(e==='etoile'){const p=[];for(let i=0;i<10;i++){const a=-1.5708+i*.6283,r=i%2?3.200:8;p.push([Math.cos(a)*r,Math.sin(a)*r])}P(p,c)}
 if(e==='ancre'){S('M0-5V8M-4-2H4M-7 2C-6 8-3 9 0 9S6 8 7 2',c,1.800);g.strokeStyle=c;g.beginPath();g.arc(0,-7,2,0,7);g.stroke()}
 if(e==='soleil'){O(0,0,4.400,c);for(let i=0;i<12;i++){const a=i*.5236;T([[Math.cos(a)*6,Math.sin(a)*6],[Math.cos(a)*9,Math.sin(a)*9]],c,1.300)}}
 if(e==='sardine'){F('M-9 0C-4-6 4-5 7-1L11-5 10 0 11 5 7 1C4 5-4 6-9 0Z',c);O(-5,-1,.9,'#fff6e6')}
 if(e==='poulpe'){for(const d of['M-4 2C-7 6-10 5-10 2','M-2 3C-4 8-6 10-8 8','M0 4C1 8-1 10-2 10','M2 3C4 8 7 10 8 7','M4 2C7 6 10 5 10 2'])S(d,c,2);F('M-6 2C-8-11 8-11 6 2C4 5-4 5-6 2Z',c);O(-2.200,-2,1.200,'#fff6e6');O(2.200,-2,1.200,'#fff6e6')}
 if(e==='oeil'){F('M-10 0C-5-7 5-7 10 0C5 5-5 5-10 0Z','#fff6e6');O(1.500,-.3,3.400,c);O(1.500,-.3,1.500,'#14222c');S('M-11-3.500C-5-10 6-10 12-3.500',c,1.500)}
 g.restore()}

const VOILE='M350 381 L100 166 C74 236 80 322 108 392 C182 412 282 404 350 381 Z';
function voilure(o){
 P([[218.600,424],[225.400,424],[224,192],[220.800,192]],Hz(218,226,[[0,'#d3a672'],[.4,'#a9794c'],[1,'#6a4730']]));
 for(const y of[206,214])R(219.500,y,6,1.600,'#5a4030');O(222.400,190.500,2.600,'#d9a84a');O(221.800,189.800,.9,'#fff0c0');
 const fil=(a,b)=>T([a,b],'rgba(40,40,52,.62)',.65);
 fil([222,195],[33,386]);fil([222,195],[357,357]);fil([222,200],[150,424]);fil([222,200],[282,424]);
 if(o.ferlee){
  for(const x of[108,306]){longeron(x-5,426,x,401,2.400);longeron(x+5,426,x,401,2.400)}
  longeron(52,398,350,390,3.600);
  for(let i=0;i<15;i++){const x=66+i*18.600,y=399-i*.5,m=i%5===2&&o.motif!=='uni',c=m?o.teinte:clair(o.toile,.25);E(x+4,y+2.600,11.500,4.200+(i%3)*.7,V(y-2,y+7,[c,fonce(c,.2)]));T([[x-3,y+4.500],[x+12,y+3.400]],'rgba(90,70,45,.3)',.6)}
  for(let i=0;i<9;i++){const x=72+i*31,y=398.600-i*.85;T([[x,y-2.500],[x+1.600,y+8]],'#7a5a3a',1.100)}
  return}
 const c=o.toile;
 g.save();g.clip(new Path2D(VOILE));
 F(VOILE,Hz(76,350,[[0,fonce(c,.14)],[.22,clair(c,.3)],[.6,c],[1,fonce(c,.18)]]));
 if(o.motif==='bandes')for(let i=0;i<3;i++)F(`M40 ${318+i*24} C150 ${340+i*24} 280 ${326+i*24} 380 ${288+i*24} L380 ${298+i*24} C280 ${336+i*24} 150 ${350+i*24} 40 ${329+i*24}Z`,o.teinte);
 if(o.motif==='pointe'){F('M60 150 L180 150 L180 228 C140 236 100 232 60 222Z',o.teinte);F('M60 234 C110 246 170 248 210 238 L220 250 C160 262 100 260 60 248Z',o.teinte)}
 if(o.motif==='raies')for(let i=0;i<7;i++)F(`M${96+i*40} 150 C${74+i*40} 250 ${66+i*40} 330 ${72+i*40} 420 L${91+i*40} 420 C${85+i*40} 330 ${93+i*40} 250 ${115+i*40} 150Z`,o.teinte);
 if(o.motif==='damier')for(let j=0;j<9;j++)for(let i=0;i<11;i++)if((i+j)%2){g.fillStyle=o.teinte;g.fillRect(70+i*27,160+j*29,27,29)}
 for(let i=0;i<9;i++){const x=104+i*27;S(`M${x+26} ${150+i*24} C${x+4} 250 ${x-6} 330 ${x-2} 420`,'rgba(120,92,56,.2)',.6);S(`M${x+27.200} ${150+i*24} C${x+5.200} 250 ${x-4.800} 330 ${x-.8} 420`,'rgba(255,255,255,.4)',.6)}
 g.globalAlpha=.5;F('M350 381 C280 352 190 372 108 392 C190 408 290 402 350 381Z',V(352,408,['rgba(110,80,50,0)','rgba(110,80,50,.55)']));
 F('M100 166 C74 236 80 322 108 392 C100 320 102 240 130 192Z','rgba(110,80,50,.3)');g.globalAlpha=1;
 g.restore();
 if(o.embleme!=='aucun'){if(o.motif!=='uni')O(168,292,30,clair(c,.2));embleme(o.embleme,168,292,2.600,o.motif==='uni'&&o.teinte===c?fonce(c,.4):o.teinte)}
 S('M100 166 C74 236 80 322 108 392 C182 412 282 404 350 381','rgba(255,255,255,.7)',.9);
 S('M106 388 C182 406 280 399 344 380','rgba(120,92,56,.45)',.5);
 longeron(358,388,92,159,3.800);
 for(let i=1;i<10;i++){const x=350-i*25,y=381-i*21.500;T([[x+1.500,y-3],[x-1.500,y+2]],'#7a5a3a',1)}
 fil([108,392],[60,420]);fil([350,383],[356,398])}
/* le fanion, en haut du mât : lui seul bouge */
function fanion(o,t){if(o.fanion==='aucun')return;
 const v=Math.sin(t*3.200),w=Math.sin(t*3.200+1.400),c=o.fanionC;
 if(o.fanion==='flamme')F(`M223 191 C234 ${188+v*2} 243 ${195+w*2.400} 258 ${192+v*2.600} C245 ${196+w*2} 234 ${197+v} 223 200Z`,c);
 if(o.fanion==='carre'){F(`M223 191 C231 ${188+v*2} 238 ${194+w*2} 247 ${191+v} L247 ${204+v} C238 ${207+w*2} 231 ${201+v*2} 223 204Z`,c);S(`M223 197.500 C231 ${194.500+v*2} 238 ${200.500+w*2} 247 ${197.500+v}`,'#fff6e6',2.400)}
 if(o.fanion==='fourche')F(`M223 191 C234 ${187+v*2} 244 ${194+w*2} 259 ${190+v*2} L249 ${197+w} L259 ${204+v*2} C244 ${207+w*2} 234 ${200+v*2} 223 203Z`,c)}
/* ---------- ce qu'on pose à bord ---------- */
const PONT={
 lanterne(){longeron(70,422,70,374,2.200,'#5a4634');const d=g.createRadialGradient(70,371,0,70,371,13);d.addColorStop(0,'rgba(255,214,130,.55)');d.addColorStop(1,'rgba(255,214,130,0)');g.fillStyle=d;g.fillRect(57,358,26,26);P([[65,366],[70,361],[75,366]],'#2c3440');R(66,366,8,10,'#ffe09a');R(66,366,2,10,'#fff6d0');R(65,365.500,10,1.400,'#2c3440');R(65,375.500,10,2,'#2c3440')},
 casiers(){for(const[x,y]of[[104,422],[134,424],[119,407]]){g.fillStyle='rgba(60,44,28,.55)';g.beginPath();g.arc(x+13,y,13,Math.PI,0);g.fill();g.strokeStyle='#c4a272';g.lineWidth=1;for(const r of[13,8.500,4]){g.beginPath();g.arc(x+13,y,r,Math.PI,0);g.stroke()}for(let i=1;i<6;i++){const a=Math.PI+i*Math.PI/6;T([[x+13,y],[x+13+Math.cos(a)*13,y+Math.sin(a)*13]],'#c4a272',.8)}R(x,y-1.400,26,2.400,'#8a6440')}},
 filet(){F('M158 430C160 408 174 398 186 405C194 394 210 402 212 430Z','#4f7a74');g.save();g.clip(new Path2D('M158 430C160 408 174 398 186 405C194 394 210 402 212 430Z'));for(let i=-6;i<14;i++){T([[152+i*7,434],[176+i*7,394]],'rgba(214,238,230,.55)',.6);T([[176+i*7,434],[152+i*7,394]],'rgba(214,238,230,.55)',.6)}g.restore();for(const[x,y]of[[167,410],[186,405],[200,408]]){O(x,y,3.400,'#d9764a');O(x-1,y-1,1.100,'#f4b896')}},
 caisses(){for(const[x,y,w]of[[258,406,28],[288,404,24],[268,392,26]]){bois(x,y,w,16,'#b98a5c');R(x,y+5,w,1,'rgba(70,44,22,.5)');R(x,y+10.500,w,1,'rgba(70,44,22,.5)');R(x+3,y,2,16,'#8a6440');R(x+w-5,y,2,16,'#8a6440')}E(280,391,9,3,'#8fb4c4');P([[288,391],[294,387],[293,395]],'#8fb4c4');O(274,390,.8,'#14283a')},
 rames(){for(const[a,b]of[[[238,428],[262,362]],[[262,428],[240,362]]]){longeron(a[0],a[1],b[0],b[1],2.400,'#b98a5c');const dx=(b[0]-a[0])/70,dy=(b[1]-a[1])/70;g.save();g.translate(b[0],b[1]);g.rotate(Math.atan2(dy,dx));E(6,0,11,3.600,'#c29a6c');R(-2,-.5,18,1,'#8a6440');g.restore()}},
};
/* les bouées pendent dehors, par-dessus la coque */
function bouees(){for(const x of[140,292]){T([[x,420],[x,440]],'#c4a878',1.200);g.fillStyle=Hz(x-6,x+6,[[0,'#d9664e'],[.35,'#e8806a'],[1,'#8e2f26']]);g.beginPath();g.roundRect(x-5.500,438,11,23,5.500);g.fill();R(x-5.500,447,11,3,'#f4ecd8');E(x-2,443,1.200,3,'rgba(255,255,255,.55)')}}
function dorure(d){const or='#d9a84a',lum='#ffe2a0';
 if(d==='volutes')for(const p of['M344 415C338 428 322 434 308 431C300 429 301 420 308 420C314 421 312 427 308 426M330 428C326 423 318 423 314 427','M46 418C54 431 70 437 82 434C90 432 89 424 82 424C77 425 79 430 83 429M60 431C64 426 72 427 74 431']){S(p,or,1.500);g.save();g.translate(0,-.5);S(p,lum,.5);g.restore()}
 if(d==='lauriers')for(const[x0,y0,x1,y1]of[[344,414,296,433],[46,418,94,435]]){T([[x0,y0],[x1,y1]],or,.9);for(let i=1;i<7;i++){const x=x0+(x1-x0)*i/7,y=y0+(y1-y0)*i/7,a=Math.atan2(y1-y0,x1-x0);for(const s_ of[-1,1]){g.save();g.translate(x,y);g.rotate(a+s_*.7);E(4,0,4,1.500,s_<0?lum:or);g.restore()}}}
 if(d==='cordage'){g.setLineDash([3,2]);g.save();g.translate(0,5);S(SHEER,or,2.600);g.translate(0,-.6);S(SHEER,lum,.8);g.restore();g.setLineDash([])}}
function frise(f,c){if(f==='aucune')return;
 if(f==='double'){for(const d of[34,39]){g.save();g.translate(0,d);S(SHEER,c,d<36?2.200:1.100);g.restore()}return}
 if(f==='vagues'){const p=[];for(let i=0;i<=120;i++){const[x,y]=tonture(i/120);p.push([x,y+36+Math.sin(i*.63)*2.800])}T(p,c,1.800);return}
 for(let i=0;i<44;i++){const[x,y]=tonture(i/44),[x2,y2]=tonture((i+1)/44);
  if(f==='damier')P(i%2?[[x,y+33],[x2,y2+33],[x2,y2+37],[x,y+37]]:[[x,y+37],[x2,y2+37],[x2,y2+41],[x,y+41]],c);
  if(f==='pointes')P([[x,y+33],[x2,y2+33],[(x+x2)/2,(y+y2)/2+41]],c)}}
/* ---------- l'atelier : le gros équipement ---------- */
const metal=(x0,x1,c)=>Hz(x0,x1,[[0,fonce(c,.35)],[.35,clair(c,.35)],[1,fonce(c,.4)]]);
const boite=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const EQ={
 cabine(o){const c=o.coque;
  boite(82,358,64,50,3,Hz(82,146,[[0,'#d9d0bc'],[.3,'#fbf6e8'],[1,'#b9ae96']]));
  for(let y=388;y<408;y+=5)R(84,y,60,.7,'rgba(90,70,45,.3)');
  P([[76,360],[88,347],[140,347],[152,360]],V(346,361,[clair(c,.3),fonce(c,.15)]));R(76,359,76,4,fonce(c,.35));R(88,347,52,1.200,clair(c,.55));
  for(const x of[88,108,128]){boite(x,366,15,17,2,'#2c3440');boite(x+1.500,367.500,12,14,1.200,V(367,382,['#bfe6f2','#3f7f9c']));P([[x+2,379],[x+9,368],[x+12,368],[x+5,381]],'rgba(255,255,255,.45)')}
  R(133,338,7,10,'#2c3440');R(132,337,9,2.400,'#d9a84a');T([[92,347],[92,326]],'#5a646c',1.200);O(92,325,1.800,'#e0433a');O(114,393,4.600,'#2c3440');O(114,393,3.200,'#9fd4e4')},
 froide(){boite(150,390,33,30,3,Hz(150,183,[[0,'#cfdde4'],[.3,'#ffffff'],[1,'#9fb4c0']]));boite(148,386,37,8,2.500,'#2e6a86');R(150,387,33,1.600,'#8fc4da');R(164,391,6,5,'#8a949e');
  for(let i=0;i<3;i++){const a=i*1.0472;T([[166.500-Math.cos(a)*7,407-Math.sin(a)*7],[166.500+Math.cos(a)*7,407+Math.sin(a)*7]],'#3f8fb4',1.600)}},
 appats(){boite(184,401,22,19,2,V(401,420,['#d5473f','#8e2a22']));R(184,401,22,4,'#e8705f');R(184,408,22,1,'rgba(40,10,6,.5)');g.strokeStyle='#3a4350';g.lineWidth=1.500;g.beginPath();g.arc(195,401,5,3.14,0);g.stroke();g.font='700 5.500px Oswald';g.textAlign='center';g.fillStyle='#fff4dc';g.fillText('APPÂTS',195,416);g.textAlign='left'},
 treuil(){R(207,414,24,6,'#2c3440');for(const x of[209,226])R(x,398,3.600,18,metal(x,x+3.600,'#8a949e'));boite(212,401,14,13,3,metal(212,226,'#c9922a'));for(let x=214;x<225;x+=2.200)R(x,401,1,13,'rgba(80,50,10,.5)');T([[229.500,403],[237,396],[240,397]],'#d9a84a',2);O(240,397,2.200,'#8e2f26')},
 vivier(){R(232,417,34,4,'#2c3440');boite(233,388,32,31,3,V(388,419,['#bfeaf4','#2b7f9a']));R(233,394,32,1,'rgba(255,255,255,.8)');
  for(const[x,y,s_,c]of[[243,402,1,'#f2a23c'],[256,410,-1,'#e8ecf2']]){E(x,y,6,2.800,c);P([[x-5*s_,y],[x-10*s_,y-3],[x-10*s_,y+3]],c);O(x+3*s_,y-.6,.8,'#14283a')}
  for(const[x,y]of[[238,398],[240,391],[260,397],[258,392]])O(x,y,1,'rgba(255,255,255,.85)');g.strokeStyle='#d9a84a';g.lineWidth=2;g.beginPath();g.roundRect(233,388,32,31,3);g.stroke();T([[237,392],[237,413]],'rgba(255,255,255,.55)',1.600)},
 canon(){g.save();g.translate(-14,-19);P([[318,420],[322,408],[344,408],[348,420]],'#7a5236');for(const x of[324,342]){O(x,418,5.500,'#3a2a1c');O(x,418,2,'#d9a84a')}
  g.save();g.translate(330,405);g.rotate(-.42);boite(-10,-6,34,12,5,V(-6,6,['#e8c060','#b8842a','#6a4a14']));boite(21,-7,6,14,2,'#c9922a');E(27,0,1.600,4.500,'#2a1c08');O(-11,0,3.600,'#b8842a');R(-1,-6.500,2.600,13,'#8a6420');g.restore();g.restore()},
};
const HORS={
 portecannes(){for(const[x0,x1,y1]of[[60,16,284],[76,48,266]]){longeron(x0,404,x1,y1,2.400,'#3a4350');T([[x0,404],[x0-(x0-x1)*.16,404-(404-y1)*.16]],'#d9a86a',4);
   for(const t of[.4,.65,.9]){const x=x0+(x1-x0)*t,y=404+(y1-404)*t;g.strokeStyle='#dfe8ee';g.lineWidth=.9;g.beginPath();g.arc(x-1.600,y,2,0,7);g.stroke()}
   T([[x1,y1],[x1-9,y1+44],[x1-7,y1+96]],'rgba(255,255,255,.65)',.6);O(x1-7,y1+97,2.600,'#e0433a')}},
 moteur(){g.save();g.translate(9,0);R(17,424,8,48,metal(17,25,'#5a646c'));P([[12,466],[32,466],[28,474],[16,474]],'#3a4350');for(const a of[-1,1])E(10,480+a*5,3,6,'#c9922a');O(12,480,3,'#8a949e');
  boite(4,394,34,32,9,V(394,426,['#3a4c6c','#14223a']));R(4,412,34,3.600,'#e0b040');R(9,397,20,2,'rgba(255,255,255,.45)');g.font='700 6.500px Oswald';g.fillStyle='#fff4dc';g.fillText('150 CV',10,409);R(34,400,10,5,'#2c3440');g.restore()},
 lamparo(){S('M338 404C332 360 338 322 372 320','#2c3440',3.400);S('M337.500 403C331.500 360 338 323 371 321','#8a949e',.9);
  const d=g.createRadialGradient(372,336,0,372,336,38);d.addColorStop(0,'rgba(255,240,170,.9)');d.addColorStop(.35,'rgba(255,214,110,.4)');d.addColorStop(1,'rgba(255,214,110,0)');g.fillStyle=d;g.fillRect(334,298,76,76);
  T([[372,320],[372,327]],'#2c3440',1.400);P([[360,334],[364,326],[380,326],[384,334]],'#2c3440');E(372,338,8,7,'#fff6c8');E(370,335.500,3,2.600,'#ffffff');R(360,333,24,2.400,'#c9922a')},
 sirene(){const or=Hz(350,384,[[0,'#8a6420'],[.45,'#ffe29a'],[1,'#b8842a']]);
  F('M352 432C350 418 354 404 362 394L370 397C363 408 362 420 366 428L374 424C372 434 368 438 362 438L358 446C356 440 354 436 348 436Z',or);
  F('M362 394C362 384 366 376 371 371L379 375C377 383 374 390 370 397Z',or);O(377.500,366,6,'#f4d27a');F('M375 359C366 360 362 368 364 378C360 381 356 381 353 386C362 388 368 382 370 374C372 366 377 364 383 366C384 361 380 359 375 359Z','#c9922a');
  S('M375 378C382 381 386 377 390 372','#f4d27a',2.600);O(390.500,371,1.800,'#ffe9a8');for(const[x,y]of[[357,420],[360,410],[364,402]])S(`M${x-3} ${y}q3 3 6 0`,'rgba(110,75,15,.6)',.8)},
 guirlande(o,q){const[h,b1,b2]=q||[[222,197],[33,386],[357,357]],c=['#ff6a5a','#ffd45a','#6ad88a','#6ac4ff','#ff9ad0'];let n=0;
  for(const[a,b]of[[h,b1],[h,b2]]){const p=[];for(let i=0;i<=30;i++){const t=i/30;p.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t+Math.sin(t*3.1416)*22])}T(p,'#2c3440',.9);
   for(let i=1;i<12;i++){const[x,y]=p[Math.round(i*2.5)],k=c[n++%5];const d=g.createRadialGradient(x,y+4,0,x,y+4,9);d.addColorStop(0,k+'cc');d.addColorStop(1,k+'00');g.fillStyle=d;g.fillRect(x-9,y-5,18,18);E(x,y+4,2.600,3.600,k);O(x-.8,y+2.600,.8,'#fff')}}},
};
/* le dauphin : derrière la coque au chantier, il saute devant en mer */
function dauphin(t,mer){const q=mer?(t%5.5)/1.7:((t%4)/1.9);if(q>1)return;
 const x0=mer?404:18,y0=mer?482:352,dx=mer?-70:92,h=mer?86:56,x=x0+dx*q,y=y0-Math.sin(q*3.1416)*h,a=Math.atan2(-Math.cos(q*3.1416)*3.1416*h,dx);
 g.save();g.translate(x,y);g.rotate(a);if(dx<0)g.scale(1,-1);g.scale(1.25,1.25);
 F('M-26 0C-16-12 8-13 22-3L31 1C26 4 20 4 16 5C2 11-14 7-22 2L-31 9C-29 3-29 1-30-1L-33-8Z',V(-12,9,['#4a6a8c','#7f9fbc','#eef4f8']));
 F('M-4-9C-1-18 4-19 8-18C4-14 6-11 8-9Z','#44607f');F('M2 4C0 12-5 14-9 14C-6 10-6 7-5 4Z','#5a7a9a');O(17,-2,1.300,'#14283a');S('M22 2.500Q26 3 30 1.500','#35506c',.8);g.restore();
 if(mer&&(q<.14||q>.86)){const px=q<.5?x0:x0+dx;for(let i=0;i<7;i++)O(px-14+i*5,y0-4-Math.abs(Math.sin(i*2.3))*14,1.600,'rgba(255,255,255,.85)')}}
function pointu(o){
 const eq=o.equip||[];
 voilure(o);
 if(eq.includes('portecannes'))HORS.portecannes();
 F('M37 428 L24 434 C17 448 17 466 22 480 L42 482 L52 464 C44 452 39 440 37 428Z',Hz(17,52,[[0,fonce(o.carene,.35)],[.4,o.carene],[1,fonce(o.carene,.25)]]));
 S('M24 434C18 448 18 466 22 479',clair(o.carene,.45),.9);for(const y of[442,466])R(20,y,18,2,'#2c3440');longeron(36,430,35,398,2.600);longeron(35,398,56,394,2.200);
 F('M36 404 C90 413 240 414 350 395 L352 395 C240 433 96 430 34 404Z',V(400,428,[fonce(o.dedans,.3),o.dedans]));
 for(let x=62;x<336;x+=21)T([[x,410],[x+1,421]],'rgba(10,30,50,.35)',1.600);
 bois(206,418,34,3,'#c29164');
 S('M36 404 C90 413 240 414 350 395','#8a6040',2.600);S('M36 403 C90 412 240 413 350 394',clair('#a9794c',.45),.7);
 for(const k of['lanterne','casiers','filet','caisses','rames'])if(o.pont.includes(k))PONT[k]();
 for(const k in EQ)if(eq.includes(k))EQ[k](o);
 g.save();g.clip(new Path2D(COQUE));
 R(20,380,350,120,o.coque);
 F('M20 390 L34 404 C96 430 240 433 352 395 L370 388 L370 406 C250 446 96 442 20 410Z',o.bande);
 S('M26 418 C96 445 240 448 362 408',o.liston,1.800);
 for(const d of[21,30,39,48,57]){g.save();g.translate(0,d);S(SHEER,'rgba(30,40,60,.17)',.7);g.translate(0,.9);S(SHEER,'rgba(255,255,255,.3)',.6);g.restore()}
 frise(o.frise,o.liston);
 F('M10 444 C100 471 250 472 372 434 L380 500 L10 500Z',o.carene);S('M10 444 C100 471 250 472 372 434','#f4ecd8',2.200);S('M10 446.500 C100 473.500 250 474.500 372 436.500','rgba(20,30,50,.6)',.8);
 for(let i=0;i<26;i++){const x=U(60,330),y=U(428,478);T([[x,y],[x,y+U(3,6)]],'rgba(30,40,60,.22)',.6);O(x-2,y+2,.45,'rgba(30,40,60,.3)')}
 R(20,380,350,120,V(400,486,['rgba(255,255,255,.14)','rgba(255,255,255,0)','rgba(16,36,58,.08)','rgba(16,36,58,.46)']));
 R(20,380,350,120,Hz(34,352,[[0,'rgba(16,36,58,.42)'],[.2,'rgba(16,36,58,0)'],[.74,'rgba(16,36,58,0)'],[1,'rgba(16,36,58,.3)']]));
 S('M70 432 C150 446 260 442 322 424','rgba(255,255,255,.2)',5);
 if(o.repare){F('M96 446 L150 450 L154 456 L146 457 L148 464 L104 460 L108 454 L94 452Z','#d9ae78');S('M97 447 L150 450.600','#f4d7a8',.8);S('M106 456 L147 459','rgba(120,80,40,.6)',.6);for(const[x,y]of[[104,451],[122,452],[140,453],[115,461],[134,462]])O(x,y,.7,'#5a4a3a')}
 g.restore();
 S(SHEER,'#7a5236',4.600);S('M34 403 C96 429 240 432 352 394','#b98658',2.400);S('M34 402 C96 428 240 431 352 393','#f0cf9c',.8);
 dorure(o.dorure);
 F('M346 410 C356 396 358 378 355 358 L362 356 C366 380 364 406 350 428Z',Hz(346,366,[[0,'#d3a672'],[.45,'#a9794c'],[1,'#6a4730']]));
 E(358.500,351,4.400,6,'#a9794c');E(357,349,1.600,3,'#e8c494');R(354.400,357,8.400,2.600,o.fanionC);R(354.800,359.600,8,2,'#f4ecd8');
 P([[31,406],[29,388],[35,387],[39,406]],'#8a6040');O(31.800,386,3.400,'#a9794c');O(31,385,1.100,'#e8c494');
 g.font='700 10px Oswald';g.textAlign='center';g.letterSpacing='1.400px';g.save();g.translate(226,452);g.rotate(-.028);g.fillStyle=o.nomC;g.fillText(o.nom,0,0,118);g.restore();g.letterSpacing='0px';g.textAlign='left';
 if(o.marque!=='aucune')embleme(o.marque,319,446,.95,o.marqueC);
 if(o.pont.includes('bouees'))bouees();
 for(const k of['moteur','lamparo','sirene','guirlande'])if(eq.includes(k))HORS[k]()}

/* ---------- le ber et le travail en cours ---------- */
function ber(){
 E(196,503,170,7,'rgba(60,40,24,.3)');E(196,501,120,4,'rgba(40,26,16,.3)');
 for(const x of[126,264]){bois(x-15,478,30,7,'#b0845a');bois(x-19,485,38,8,'#96704c');bois(x-24,493,48,9,'#80603f')}
 for(const[a,b,c,d]of[[58,503,76,454],[340,503,320,462],[96,503,112,474]]){longeron(a,b,c,d,3.600);bois(a-6,b-2,12,4,'#80603f')}}
function chantier(){
 /* l'échelle contre la poupe */
 for(const d of[0,12])longeron(50+d,515,72+d,406,2.200,'#b98a5c');for(let i=1;i<10;i++){const x=50+22*i/10.400,y=515-109*i/10.400;T([[x,y],[x+12,y]],'#8a6440',1.500);T([[x,y-.6],[x+12,y-.6]],'#e0bc8c',.5)}
 /* les tréteaux, la planche, les pots */
 for(const x of[272,340]){longeron(x,491,x-8,517,2.600);longeron(x,491,x+8,517,2.600);T([[x-5,506],[x+5,506]],'#8a6440',1.600)}
 bois(258,488,96,4,'#b8906a');
 const pot=(x,y,c)=>{R(x,y-11,9,11,Hz(x,x+9,[[0,'#8a949e'],[.35,'#e8eef2'],[1,'#6a747e']]));R(x,y-8,9,5,c);E(x+4.500,y-11,4.500,1.300,'#b8c2ca');E(x+4.500,y-11,3.400,.9,c);R(x+6,y-11,1.400,5,c);g.strokeStyle='#5a646c';g.lineWidth=.6;g.beginPath();g.arc(x+4.500,y-11,4.500,3.14,0);g.stroke()};
 pot(268,488,'#2e6a86');pot(281,488,'#e8e4da');pot(322,488,'#a83a2c');T([[300,486],[313,481]],'#8a6440',1.700);T([[298,487],[301,485.500]],'#2e6a86',3);
 /* le bois neuf, la caisse à outils, la scie, le maillet */
 for(let i=0;i<3;i++){const x=96+i*3,y=527-i*4.600;bois(x,y,88-i*7,4.200,['#c29a6c','#d0a878','#b98e60'][i]);E(x+88-i*7,y+2.100,1.400,2.100,'#ecd0a4')}
 R(202,514,28,15,V(514,529,['#3c6f86','#24495c']));R(202,514,28,1.200,'#8ab8cc');R(202,520,28,1,'rgba(10,30,45,.5)');g.strokeStyle='#3a4350';g.lineWidth=1.600;g.beginPath();g.moveTo(209,514);g.lineTo(209,509);g.lineTo(223,509);g.lineTo(223,514);g.stroke();R(214,519,4,3,'#d9a84a');
 P([[236,528],[262,518],[264,522],[240,531]],'#c8d0d8');T([[236,528],[262,518]],'#f4f8fa',.7);R(231,526,8,6,'#a9794c');
 longeron(284,528,268,524,2.200);R(264,519,6,10,'#96704c');
 /* la bitte et le cordage */
 P([[10,520],[12,507],[24,507],[26,520]],'#2a3038');O(18,506,6.400,'#2a3038');R(12,503,12,2,'#2a3038');R(14,501,7,1,'#9aa6b0');
 g.strokeStyle='#c4a878';g.lineWidth=1.700;for(const y of[512,515,517.600]){g.beginPath();g.ellipse(18,y,7.400,1.900,0,0,3.14);g.stroke()}
 for(let i=0;i<4;i++){g.beginPath();g.ellipse(362,524-i*2.200,15-i*2,4.400-i*.6,0,0,7);g.stroke()}
 for(let i=0;i<90;i++){const x=U(60,250),y=U(505,536),a=U(0,6);g.strokeStyle=R_()<.5?'#f0d4a4':'#c89c68';g.lineWidth=.7;g.beginPath();g.arc(x,y,U(.9,2),a,a+U(2.500,4.600));g.stroke()}}

const toile=(k,x0,y0,w,h,f)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);const q=c.getContext('2d');q.setTransform(k,0,0,k,-x0*k,-y0*k);g=q;s=5;f();return c};
/* tout est dessiné dans un repère où l'horizon est à 340 et le bateau tient entre 0 et 390 */
window.Quai={
 /* k : pixels par unité ; ox : ce qui dépasse de chaque côté quand l'écran est plus large que le bateau */
 peindre(k,ox){this.ox=ox;this.k=k;
  this.fond=toile(k,-ox,100,390+2*ox,530,()=>{const y0=456;sol(-ox,390+ox,y0);g.save();g.translate(-ox,0);if(ox>0)R(-4,y0-110,5,112,'#cdbb9e');hangar(y0+2);g.restore();g.save();g.translate(ox,0);potence(y0+8);g.restore();ber()});
  this.devant=toile(k,-ox,100,390+2*ox,530,()=>chantier())},
 bateau(o){const m=o.modele&&window.Bateaux&&Bateaux[o.modele];this.modele=m?o.modele:null;this.barque=toile(this.k,-4,100,430,440,()=>{s=19;if(!m)return pointu(o);
  const eq=o.equip||[],P=Bateaux.PLACES[o.modele],pose=(k,f)=>{if(!eq.includes(k)||!P[k])return;g.save();g.translate(P[k][0],P[k][1]);f[k](o);g.restore()};
  pose('portecannes',HORS);m(g,o,{embleme});
  for(const k of['froide','appats','treuil','vivier','canon'])pose(k,EQ);
  for(const k of['lamparo','sirene'])pose(k,HORS);
  if(eq.includes('guirlande'))HORS.guirlande(o,Bateaux.GUIRLANDE[o.modele])})},
 dessine(ctx,o,t){const w=390+2*this.ox,d=o.equip&&o.equip.includes('dauphin');ctx.drawImage(this.fond,-this.ox,100,w,530);g=ctx;if(d&&!o.mer)dauphin(t,false);ctx.drawImage(this.barque,-4,100,430,440);g=ctx;if(!this.modele)fanion(o,t);ctx.drawImage(this.devant,-this.ox,100,w,530);g=ctx;if(d&&o.mer)dauphin(t,true)},
 /* les vignettes du menu, peintes avec le même pinceau que le bateau */
 vignette(quoi,v,c,c2){const cv=document.createElement('canvas');cv.width=132;cv.height=108;const q=cv.getContext('2d'),a=g;g=q;
  if(quoi==='embleme'){if(v==='aucun'||v==='aucune')T([[52,54],[80,54]],'#a89878',5);else embleme(v,66,54,4.600,c)}
  if(quoi==='pont'){const B={lanterne:[52,354,36,72],casiers:[100,390,66,38],filet:[154,390,62,42],caisses:[254,384,62,42],rames:[228,352,46,78],bouees:[128,430,28,36]}[v],z=Math.min(124/B[2],100/B[3]);q.translate(66-(B[0]+B[2]/2)*z,54-(B[1]+B[3]/2)*z);q.scale(z,z);if(v==='bouees'){q.translate(-6,0);bouees_une()}else PONT[v]()}
  if(quoi==='modele'){const z=124/430;q.translate(66-211*z,54-308*z);q.scale(z,z);const o={coque:'#f1ede2',bande:'#22385a',carene:'#a83a2c',dedans:'#2e7f9e',liston:'#d9a84a',frise:'aucune',dorure:'aucune',motif:'uni',toile:'#f2e8d0',teinte:'#2e7f9e',embleme:'aucun',marque:'aucune',marqueC:'#d9a84a',nom:'',nomC:'#22385a',pont:[],equip:[],fanion:'flamme',fanionC:'#a83a2c',ferlee:false,repare:false};
   if(v==='pointu')pointu(o);else Bateaux[v](q,o)}
  if(quoi==='equip'){const B={portecannes:[4,262,82,146],appats:[180,394,32,30],lamparo:[328,304,62,100],vivier:[228,384,42,40],treuil:[204,392,40,30],froide:[146,382,42,42],moteur:[9,388,48,100],cabine:[74,320,82,92],guirlande:[60,230,180,130],sirene:[346,356,48,92],canon:[300,369,46,38],dauphin:[-44,-36,88,60]}[v],z=Math.min(124/B[2],100/B[3]);q.translate(66-(B[0]+B[2]/2)*z,54-(B[1]+B[3]/2)*z);q.scale(z,z);
   if(v==='dauphin'){g.translate(-18-92*.5,-352+56);dauphin(.95,false)}else(EQ[v]||HORS[v])({coque:'#22385a'})}
  if(quoi==='fanion'){q.translate(66-240*3,54-197*3);q.scale(3,3);longeron(222,216,222,188,2.400);if(v==='aucun')T([[232,197],[250,197]],'#a89878',2);else fanion({fanion:v,fanionC:c},0)}
  g=a;return cv.toDataURL()}
};
function bouees_une(){const x=148;T([[x,430],[x,440]],'#c4a878',1.200);g.fillStyle=Hz(x-6,x+6,[[0,'#d9664e'],[.35,'#e8806a'],[1,'#8e2f26']]);g.beginPath();g.roundRect(x-5.500,438,11,23,5.500);g.fill();R(x-5.500,447,11,3,'#f4ecd8')}
})();
