/* les trois grands bateaux : chalutier, goélette, yacht. Ils prennent la coque, la carène, le nom et le fanion du joueur
   (la goélette prend aussi sa toile et son emblème). Peints dans le même repère que le pointu : l'eau est à y = 470. */
(()=>{
let g;
const mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const clair=(c,t)=>mix(c,'#ffffff',t),fonce=(c,t)=>mix(c,'#000000',t);
/* la couleur du joueur, sauf s'il a gardé celle de départ */
const choix=(c,depart,propre)=>c&&c!==depart?c:propre;
const sombre=c=>[1,3,5].reduce((a,i,k)=>a+parseInt(c.substr(i,2),16)*[.3,.59,.11][k],0)<140;
function nom(t,x,y,px,large,fond){const c=sombre(fond)?'#fff4dc':'#14283a';g.font='700 '+px+'px Oswald';g.letterSpacing='1.5px';const w=g.measureText(t).width;g.letterSpacing='0px';texte(t,x,y,w>large?px*large/w:px,c,w>large?1.5*large/w:1.5)}
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const RR=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const F=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))};
const S=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const T=(a,b,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
const O=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const E=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const V=(y0,y1,...c)=>{const d=g.createLinearGradient(0,y0,0,y1);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const H=(x0,x1,...c)=>{const d=g.createLinearGradient(x0,0,x1,0);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const clip=(d,f)=>{g.save();g.clip(new Path2D(d));f();g.restore()};
const texte=(t,x,y,px,c,sp=1.5,f='700',fam='Oswald')=>{g.font=f+' '+px+'px '+fam;g.textAlign='center';g.letterSpacing=sp+'px';g.fillStyle=c;g.fillText(t,x,y);g.letterSpacing='0px';g.textAlign='left'};
const hublot=(x,y,r)=>{O(x,y,r+1.8,H(x-r,x+r,'#f6e2a8','#a8822c'));O(x,y,r,V(y-r,y+r,'#bfe8f4','#2c6c8a'));E(x-r*.3,y-r*.35,r*.34,r*.22,'rgba(255,255,255,.8)')};
const vitre=(x,y,w,h,r=2)=>{RR(x-1.4,y-1.4,w+2.8,h+2.8,r+1,'#22324a');RR(x,y,w,h,r,V(y,y+h,'#c8ecf6','#3f85a4','#2a5f7e'));F(`M${x+1} ${y+h-1}L${x+w*.45} ${y+1}H${x+w*.65}L${x+w*.2} ${y+h-1}Z`,'rgba(255,255,255,.35)')};
const bouee=(x,y,r)=>{g.lineWidth=r*.62;g.strokeStyle='#f4ecd8';g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle='#d9483a';for(let i=0;i<4;i++){g.beginPath();g.arc(x,y,r,i*1.5708-.4,i*1.5708+.4);g.stroke()}};

/* ---------- A : le chalutier ---------- */
function chalutier(x,o){g=x;const c=choix(o.coque,'#f1ede2','#24507e'),k=choix(o.carene,'#a83a2c','#b83c32');
 const COQ='M24 410 L250 420 C300 418 340 402 378 378 C374 420 356 464 326 488 L62 490 C40 476 26 446 24 410Z';
 /* le portique arrière et son filet */
 for(const[a,b]of[[34,52],[84,60]])T([a,412],[b,282],H(30,90,'#f4b440','#c87818'),6);
 T([46,284],[68,284],'#e89828',7);O(57,292,5,'#2c3440');O(57,292,2,'#c8d0d8');T([57,297],[57,336],'#2c3440',1);S('M51 336q6 10 12 0','#2c3440',2.4);
 E(52,396,20,16,'#2c4a44');for(let i=-18;i<=18;i+=6){S(`M${52+i} 381q${-i*.2} 15 0 30`,'#5f9a8a',1)}S('M33 392h38M34 400h36','#5f9a8a',1);for(const[x,y]of[[42,384],[58,382],[66,394]])O(x,y,3.2,'#e8763c');
 /* le mât radar */
 T([150,322],[150,214],H(146,154,'#e8eef2','#8c9aa8'),4.5);T([150,240],[126,322],'#3a4350',1);T([150,240],[186,322],'#3a4350',1);T([132,246],[168,246],'#c8d0d8',3);RR(134,230,32,7,3,'#f4f6f8');R(146,236,8,8,'#8c9aa8');T([150,214],[150,196],'#3a4350',1.4);O(150,195,3,'#e0433a');
 /* la cheminée */
 F('M76 344 L80 292 H106 L108 344Z',H(76,108,'#a8322a','#e0584a','#8e2620'));R(79,292,28,10,'#1c2430');R(78,314,29,8,'#f4ecd8');O(94,318,3,'#22385a');
 /* la timonerie */
 RR(70,364,116,54,5,H(70,186,'#d8dee4','#ffffff','#b8c2cc'));
 F('M86 366 L92 320 H166 L178 366Z',H(86,178,'#e4e8ec','#ffffff','#c0cad2'));RR(84,312,92,10,4,V(312,322,'#3a5478','#22385a'));
 for(let i=0;i<4;i++)F(`M${97+i*19} 330h15l${2.2} 22h-17z`,V(330,352,'#c8ecf6','#2a5f7e'));for(let i=0;i<4;i++)F(`M${99+i*19} 350l7-19h4l-7 19z`,'rgba(255,255,255,.4)');
 R(68,362,122,5,'#22385a');for(const x of[92,118,144])hublot(x,386,7);bouee(170,388,9);
 /* les treuils et les caisses */
 RR(196,398,26,22,3,H(196,222,'#5a646c','#aab4bc','#4a545c'));E(209,400,10,4,'#c9922a');for(const[x,y]of[[226,400],[240,404]]){RR(x,y,18,18,2,V(y,y+18,'#4a90b8','#2a5a7a'));R(x,y+4,18,2,'rgba(255,255,255,.35)')}
 /* le bastingage */
 for(let x=190;x<=344;x+=17)T([x,416-(x>290?(x-290)*.3:0)],[x,397-(x>290?(x-290)*.4:0)],'#e8eef2',1.6);S('M188 397 L288 399 Q330 390 368 368','#f4f6f8',2.4);
 /* la coque */
 F(COQ,V(380,490,clair(c,.1),fonce(c,.15),fonce(c,.42)));
 clip(COQ,()=>{F('M0 456 C130 466 260 466 390 440 L390 500 L0 500Z',V(450,490,clair(k,.08),fonce(k,.3)));S('M0 456 C130 466 260 466 390 440','#f4ecd8',3.2);
  S('M20 424 L250 434 C300 432 345 414 386 388','#f4ecd8',6);S('M20 433 L250 443 C300 441 345 424 386 398','#e0a53a',2);
  R(0,370,390,130,H(20,380,'rgba(6,18,34,.45)','rgba(6,18,34,0)','rgba(255,255,255,.1)','rgba(6,18,34,.18)'));
  for(let x=40;x<360;x+=13)O(x,446+(x>290?-(x-290)*.2:0),.8,'rgba(255,255,255,.25)')});
 S('M24 410 L250 420 C300 418 340 402 378 378','#b8763c',4.6);S('M24 408 L250 418 C300 416 340 400 378 376','#f0cf9c',1.2);
 /* ancre, pneus, nom */
 g.save();g.translate(350,420);g.rotate(.25);S('M0-9V9M-5-5H5M-8 3C-6 10-2 11 0 11S6 10 8 3','#d8dee4',2.6);O(0,-11,2.6,'#d8dee4');g.restore();
 for(const x of[96,166,236]){T([x,420],[x,440],'#c4a878',1.2);O(x,450,11,'#1c2026');O(x,450,5,'#3a4048');S(`M${x-8} 445a9.500 9.500 0 0 1 8-5`,'rgba(255,255,255,.25)',2)}
 nom(o.nom,294,452,12,96,fonce(c,.2));
}
/* ---------- B : la goélette ---------- */
function voile(d,x0,x1,couture,t){F(d,H(x0,x1,fonce(t,.1),clair(t,.45),t,fonce(t,.16)));clip(d,()=>{for(let i=-6;i<20;i++)S(`M${x0+i*13} 100q14 150 4 320`,'rgba(150,115,65,.22)',.8);R(x0,couture,x1-x0,4,'rgba(150,115,65,.18)');R(x0,couture+44,x1-x0,4,'rgba(150,115,65,.18)')});S(d,'rgba(255,255,255,.8)',1.1)}
function goelette(x,o,outils){g=x;const c=choix(o.coque,'#f1ede2','#6a3018'),k=choix(o.carene,'#a83a2c','#175058'),t=o.toile&&o.toile!=='#f2e8d0'?o.toile:'#f0e2bc';
 const COQ='M22 372 H96 C104 396 112 412 130 418 C210 430 300 424 372 392 C366 436 338 474 296 488 C220 500 130 498 86 488 C48 474 26 434 22 372Z';
 const mat=(x,y)=>{T([x,420],[x,y],H(x-4,x+4,'#d3a672','#a9794c','#5f4028'),7);for(const q of[y+40,y+120])R(x-4,q,8,3,'#d9a84a');O(x,y-2,3.6,'#e8b73c')};
 T([330,404],[424,352],H(330,424,'#a9794c','#d3a672'),5);
 mat(148,150);mat(250,120);
 for(const[a,b]of[[[148,150],[24,372]],[[250,122],[148,152]],[[250,122],[418,354]],[[250,160],[376,394]],[[148,190],[60,372]]])T(a,b,'rgba(40,34,40,.55)',.8);
 voile('M145 182 L64 214 C54 270 50 320 46 352 C80 362 116 362 145 356Z',46,145,280,t);
 voile('M247 156 L170 186 C160 250 158 310 154 362 C190 374 220 372 247 366Z',154,247,270,t);
 voile('M254 140 C290 210 332 290 372 364 C334 372 296 372 262 366 C270 290 266 210 254 140Z',254,372,300,t);
 voile('M260 134 C316 196 368 268 414 350 C390 350 372 346 356 342 C332 266 302 196 260 134Z',260,414,260,t);
 if(o.embleme&&o.embleme!=='aucun'&&outils)outils.embleme(o.embleme,205,270,5,o.teinte);
 T([148,358],[42,354],'#8a6040',4);T([148,182],[60,216],'#8a6040',4);T([250,368],[150,364],'#8a6040',4);T([250,156],[166,188],'#8a6040',4);
 for(const[x,y,d]of[[148,148,1],[250,118,1]])F(`M${x} ${y-4}c12-5 20 6 38 1-12 8-24 2-38 11z`,o.fanionC);
 /* le château arrière : fenêtres allumées, fanal */
 RR(24,352,70,22,3,V(352,374,'#7a4a28','#4a2a16'));RR(20,346,78,8,3,H(20,98,'#f4d27a','#c9922a','#f4d27a'));
 for(const x of[31,52,73]){F(`M${x} 372v-9q7-9 14 0v9z`,V(354,372,'#fff2b8','#f0a83c'));T([x+7,357],[x+7,372],'#6a3c1c',1)}
 T([26,346],[26,330],'#5a4030',1.6);const d=g.createRadialGradient(26,324,0,26,324,20);d.addColorStop(0,'rgba(255,220,130,.8)');d.addColorStop(1,'rgba(255,220,130,0)');g.fillStyle=d;g.fillRect(6,304,40,40);RR(22,318,8,11,3,'#fff0b0');R(21,316,10,3,'#c9922a');
 /* la rambarde */
 for(let x=106;x<=356;x+=12){const y=x<130?412:x>300?420-(x-300)*.4:420+(x<220?(x-130)*.04:4-(x-220)*.05);RR(x-1.6,y-20,3.2,20,1.6,H(x-2,x+2,'#f0cf9c','#8a5a32'))}
 S('M100 396 C170 408 280 408 362 378','#8a5530',4);S('M100 394 C170 406 280 406 362 376','#f4d8a8',1.2);
 /* la coque vernie */
 F(COQ,V(372,495,clair(c,.14),c,fonce(c,.45)));
 clip(COQ,()=>{for(let y=384;y<470;y+=9)S(`M0 ${y} C120 ${y+30} 280 ${y+28} 390 ${y-20}`,'rgba(30,10,4,.35)',1);
  F('M0 462 C130 476 260 474 390 436 L390 510 L0 510Z',V(462,495,clair(k,.05),fonce(k,.35)));S('M0 462 C130 476 260 474 390 436','#e8c060',3);
  S('M14 392 H94 C102 412 112 428 132 434 C214 446 306 440 384 404','#e8b73c',4);S('M14 392 H94 C102 412 112 428 132 434 C214 446 306 440 384 404','#fff0bc',1);
  R(0,360,390,140,H(20,372,'rgba(20,6,2,.4)','rgba(20,6,2,0)','rgba(255,220,160,.14)','rgba(20,6,2,.2)'))});
 S('M22 372 H96 C104 396 112 412 130 418 C210 430 300 424 372 392','#e8b73c',4);
 for(const x of[52,78])hublot(x,416,7);for(const x of[154,190,226,262])hublot(x,446,5.5);
 S('M356 420c-8 14-24 18-36 12-10-6-4-18 6-14 8 4 2 12-4 8M366 402c2 8-4 14-12 14','#f4cc60',2.4);S('M30 446c10 14 28 16 38 8 8-8 0-18-9-12-6 5 0 12 5 7','#f4cc60',2.4);
 F('M372 392c10-4 18-14 22-24 4 8 2 16-4 20 4 6-4 18-14 18z',H(372,396,'#c9922a','#ffe59a'));
 nom(o.nom,214,465,10,150,fonce(c,.3));
}
/* ---------- C : le yacht ---------- */
function yacht(x,o){g=x;const c=choix(o.coque,'#f1ede2','#f6f8fa'),k=choix(o.carene,'#a83a2c','#17324f');
 const COQ='M30 404 C140 418 270 414 390 372 C370 428 336 470 290 488 L64 490 C46 480 34 452 30 404Z';
 /* l'arche radar et le pont supérieur */
 F('M96 322 L118 262 H136 L128 290 L150 322Z',H(96,150,'#c8d2dc','#ffffff'));RR(106,250,44,9,4.5,'#f4f8fa');E(128,246,11,6,'#e4ecf2');T([140,250],[146,220],'#8c9aa8',1.2);O(146,219,2.4,'#e0433a');
 F('M80 352 C92 326 108 318 134 318 H190 C214 320 232 334 248 352Z',V(318,354,'#ffffff','#d4dee8'));
 F('M168 324 H190 C208 326 220 336 232 348 H166Z',V(324,350,'#4a7a9c','#16324a'));F('M176 346l16-20h8l-16 20z','rgba(255,255,255,.3)');
 for(let x=90;x<=160;x+=14)T([x,350],[x,336],'#d8e0e8',1.3);T([86,336],[164,336],'#eef4f8',1.8);
 /* le salon */
 F('M50 414 C56 376 66 356 92 352 H236 C268 358 296 378 320 404Z',V(352,414,'#ffffff','#e8eef4','#c8d4e0'));
 F('M72 398 C76 374 84 364 100 362 H232 C252 366 268 376 284 392 C210 400 140 402 72 398Z',V(362,400,'#5a92b4','#1c3c58','#0e2236'));
 for(const x of[112,154,196,238])T([x,362],[x,400],'rgba(230,240,248,.8)',2);F('M84 396l30-34h14l-30 34z','rgba(255,255,255,.25)');F('M170 397l28-35h7l-28 35z','rgba(255,255,255,.18)');
 R(88,350,156,4,'#c8d4e0');
 /* le bastingage chromé */
 for(const x of[252,274,296,318,340,362])T([x,418-(x-250)*.28],[x+4,394-(x-250)*.34],H(x,x+5,'#f4f8fa','#8c9cac'),1.6);S('M240 392 C290 390 340 376 388 354','#f4f8fa',2.2);
 T([30,388],[78,388],'#eef4f8',2);for(const x of[34,52,70])T([x,406],[x,388],'#c8d4e0',1.6);
 /* la coque */
 F(COQ,V(372,490,clair(c,.3),c,fonce(c,.18)));
 clip(COQ,()=>{F('M0 446 C130 462 270 456 390 408 L390 510 L0 510Z',V(436,490,k,fonce(k,.4)));S('M0 446 C130 462 270 456 390 408','#d9a84a',2.6);S('M0 440 C130 456 270 450 390 401','#1c3a5e',2);
  F('M96 428 C160 434 250 432 318 414 C300 432 250 444 180 444 C140 444 112 438 96 428Z',V(414,446,'#3f6c8c','#0e2236'));S('M108 429 C170 435 240 434 308 418','rgba(190,230,245,.6)',1);
  R(0,360,390,140,H(30,390,'rgba(20,50,80,.22)','rgba(20,50,80,0)','rgba(255,255,255,.1)','rgba(20,50,80,.1)'))});
 S('M30 404 C140 418 270 414 390 372','#c9985c',4);S('M30 402 C140 416 270 412 390 370','#f4dcae',1.2);
 /* la plateforme de bain */
 RR(10,458,44,9,4,V(458,467,'#e8c494','#a9794c'));T([22,458],[22,436],'#d8e0e8',2);S('M22 436q10-6 16 4','#d8e0e8',2);
 nom(o.nom,66,433,10,54,c);
}
window.Bateaux={chalutier,goelette,yacht,
 /* ce qui passe devant les jambes du pêcheur */
 DEVANT:{chalutier:'M188 396 L288 398 Q330 389 372 368 C368 420 350 460 320 482 L188 486Z',goelette:'M100 394 C170 406 280 406 362 376 L372 392 C366 436 338 474 296 488 L100 494Z',yacht:'M30 404 C140 418 270 414 390 372 C370 428 336 470 290 488 L64 490 C46 480 34 452 30 404Z'},
 /* le matériel de l'atelier : décalage de chaque objet sur ce pont (absent = pas visible) */
 PLACES:{chalutier:{portecannes:[0,0],froide:[40,0],appats:[28,0],vivier:[2,0],canon:[0,0],lamparo:[10,-14],sirene:[14,-14]},
  goelette:{portecannes:[0,-30],froide:[0,4],appats:[0,4],treuil:[0,4],vivier:[0,4],canon:[0,6],lamparo:[6,-2],sirene:[16,-10]},
  yacht:{portecannes:[0,0],froide:[-118,-16],appats:[-116,-16],lamparo:[16,-24],sirene:[18,-22]}},
 GUIRLANDE:{chalutier:[[150,214],[30,300],[372,380]],goelette:[[250,124],[26,346],[420,352]],yacht:[[146,222],[34,388],[386,374]]},
};
})();
