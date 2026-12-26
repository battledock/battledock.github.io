/* Le joueur du Quai : de profil, grandes proportions, démarche calée sur les courbes réelles de la marche
   (hanche, genou, cheville). Fichier propre à quai.html. Repère : il regarde à droite, sol en y = 0, taille ≈ 106. */
const QuaiPerso=(()=>{
const TAU=Math.PI*2,D=Math.PI/180;
const mix=(a,b,k)=>a+(b-a)*k,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),doux=k=>{k=cl(k);return k*k*(3-2*k)};
const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mel=(a,b,k)=>{const x=rgb(a),y=rgb(b);return'#'+x.map((v,i)=>Math.round(mix(v,y[i],k)).toString(16).padStart(2,'0')).join('')};
const sombre=(c,k)=>mel(c,'#140a2a',k),clair=(c,k)=>mel(c,'#ffe2c4',k);
/* courbes périodiques (degrés), dix points par cycle, 0 = le talon touche le sol */
const M={h:[28,26,18,8,-2,-9,-10,2,18,28,28],g:[4,17,16,9,6,12,36,62,56,24,4],c:[2,-5,2,6,9,11,-2,-18,-7,0,2]};
const C={h:[30,24,12,-2,-14,-18,-2,24,42,40,30],g:[24,44,40,30,24,42,80,118,112,62,24],c:[6,16,22,12,-18,-26,-12,0,6,8,6]};
function courbe(t,u){const n=10,v=(((u%1)+1)%1)*n,i=Math.floor(v),f=v-i,p=k=>t[((i+k)%n+n)%n];const a=p(-1),b=p(0),c=p(1),d=p(2);
 return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f*f+(3*b-a-3*c+d)*f*f*f)}
const L1=28,L2=27,TALON=[-3.6,4.6],POINTE=[10.4,4.6];
function jambe(u,marche,course,repos){
 const a=k=>mix(repos[k],mix(courbe(M[k],u),courbe(C[k],u),course),marche);
 const h=a('h')*D,g=a('g')*D,c=a('c')*D;const t=h,ti=h-g,pied=ti+c;           /* angles depuis la verticale, + vers l'avant */
 const ge=[Math.sin(t)*L1,Math.cos(t)*L1],ch=[ge[0]+Math.sin(ti)*L2,ge[1]+Math.cos(ti)*L2];
 const rot=p=>[ch[0]+p[0]*Math.cos(pied)+p[1]*Math.sin(pied),ch[1]-p[0]*Math.sin(pied)+p[1]*Math.cos(pied)];
 const talon=rot(TALON),pointe=rot(POINTE);return{ge,ch,pied,bas:Math.max(talon[1],pointe[1]),x:(talon[1]>pointe[1]?talon[0]:pointe[0])}}
const REPOS=[{h:10,g:6,c:-3},{h:-11,g:2,c:8}];
/* la longueur d'une foulée : ce dont le pied d'appui recule, pour que rien ne glisse */
function foulee(course){let s=0,prec=null;const N=200;for(let i=0;i<=N;i++){const u=i/N,a=jambe(u,1,course,REPOS[0]),b=jambe(u+.5,1,course,REPOS[1]),q=a.bas>=b.bas?0:1,f=q?b:a;
  if(prec&&prec.q===q)s+=Math.max(0,prec.x-f.x);prec={q,x:f.x}}return s*(1+course*.55)}
const FM=foulee(0),FC=foulee(1);
const longueur=course=>mix(FM,FC,course);

function pose(o){const u=o.phase,m=o.marche,c=o.course;
 const A=jambe(u,m,c,REPOS[0]),B=jambe(u+.5,m,c,REPOS[1]);
 const vol=c*m*Math.max(0,Math.sin((u*2-.62)*TAU))*4.2;
 const souffle=Math.sin(o.t*2.2);
 const hanche=[Math.sin(o.t*.55)*1.1*(1-m),-Math.max(A.bas,B.bas)-vol+souffle*.18*(1-m)];
 return{A,B,hanche,souffle,u,m,c}}

/* une forme souple passant par des points (Catmull-Rom fermé) */
function lisse(g,p){g.beginPath();const n=p.length;g.moveTo(p[0][0],p[0][1]);for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n],d=p[(i+2)%n];
  g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1])}g.closePath()}
/* un membre : une silhouette continue, avec le galbe (cuisse, mollet, avant-bras) */
function membre(g,pts,larg,col,x0){larg=larg.map(l=>[l[0]*1.24,l[1]*1.24]);const av=[],ar=[];for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,nx=dy/n,ny=-dx/n;
   av.push([pts[i][0]+nx*larg[i][0],pts[i][1]+ny*larg[i][0]]);ar.unshift([pts[i][0]-nx*larg[i][1],pts[i][1]-ny*larg[i][1]])}
 lisse(g,av.concat(ar));const gr=g.createLinearGradient(x0-11,0,x0+11,0);gr.addColorStop(0,sombre(col,.45));gr.addColorStop(.5,col);gr.addColorStop(1,clair(col,.14));g.fillStyle=gr;g.fill();g.strokeStyle='rgba(18,8,40,.55)';g.lineWidth=.8;g.stroke()}
membre.contour=(g,p)=>{g.strokeStyle='rgba(18,8,45,.4)';g.lineWidth=.9;g.lineCap='round';for(const c of[-1,1]){g.beginPath();p.forEach((q,i)=>{const r=[4.6,3.3,2.5][i];g[i?'lineTo':'moveTo'](q[0]+c*r,q[1])});g.stroke()}};
const entre=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
const trait=(g,c,w,d)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const rond=(g,x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};

function dessiner(g,perso,o){
 const PAL=Perso.PALETTES,coul=k=>{const v=perso[k];return typeof v==='string'?v:PAL[k][v]||PAL[k][0]};
 let veste=coul('veste'),pant=coul('pantalon'),chaus=coul('chaussures');const peau=coul('peau'),chev=coul('cheveux');
 const P=pose(o),{A,B,hanche:[hx,hy],u,m,c}=P,t=o.t;
 const penche=(2.5*m+9*c*m)*D+(o.elan||0),sx=Math.sin(penche),sy=-Math.cos(penche);
 const at=(d,av=0)=>(av*=1.42,[hx+sx*d+Math.cos(penche)*av,hy+sy*d+Math.sin(penche)*av]);   /* le long du dos, et vers l'avant */
 const ep=at(27.5+P.souffle*.25*(1-m),.4),cou=at(32.5+P.souffle*.25*(1-m),1.4);

 const dessinJambe=(J,loin)=>{const k=loin?.34:0,col=sombre(pant,k),H=[hx+(loin?1.2:-.8),hy+1],ge=[H[0]+J.ge[0],hy+J.ge[1]],ch=[H[0]+J.ch[0],hy+J.ch[1]];
  /* la chaussure : une basket montante, semelle et lacets */
  g.save();g.translate(ch[0],ch[1]);g.rotate(-J.pied);g.scale(.86,.95);const cc=sombre(chaus,k);
  lisse(g,[[-4,-3.4],[0,-3.9],[3.2,-3],[5.6,-.4],[9.6,.7],[11.8,2.4],[11.4,4],[2,4.2],[-4.4,4],[-5,.4]]);const gr=g.createLinearGradient(0,-4,0,5);gr.addColorStop(0,clair(cc,.25));gr.addColorStop(1,sombre(cc,.2));g.fillStyle=gr;g.fill();
  lisse(g,[[-4.8,2.9],[2,3.1],[11.6,2.8],[11.4,4.8],[3,5.2],[-4.6,5]]);g.fillStyle=sombre('#efe6dc',k);g.fill();trait(g,sombre('#3a2c3c',k),.5,'M -4.4 4.9 L 11 4.7');
  trait(g,sombre(cc,.45),.55,'M .6 -2.6 l 2.6 .2 M 1.8 -1.3 l 2.8 .3 M 3.4 0 l 2.8 .4 M -3.6 -1.4 q 2 1.6 1.4 4');g.restore();
  /* la jambe, d'une seule pièce */
  membre(g,[[H[0],H[1]-3],entre(H,ge,.45),ge,entre(ge,ch,.34),entre(ge,ch,.72),entre(ge,ch,.93)],
    [[6.2,6.6],[5.5,5.6],[3.9,3.9],[3.5,4.4],[2.9,3.1],[3.1,3.1]],col,ge[0]);
  trait(g,sombre(col,.35),.7,`M ${ge[0]-3} ${ge[1]-2} q 3 2 5.4 .4 M ${ge[0]-2.6} ${ge[1]+1.4} q 2.4 1 3.6 .2`);
  const r=entre(ge,ch,.93);trait(g,clair(col,.18),1.1,`M ${r[0]-3} ${r[1]} L ${r[0]+3.1} ${r[1]-.2}`)};

 const dessinBras=(dec,loin)=>{const k=loin?.36:0,col=sombre(veste,k);
  const bal=-courbe(M.h,u+dec)+9,balC=-(courbe(C.h,u+dec)-12);
  const a=mix(loin?9:-9,mix(bal*.95,balC*1.25,c),m)*D+(1-m)*Math.sin(t*2.2+dec*6)*.02;
  const pli=mix(9,mix(20+Math.max(0,bal)*.9,88+balC*.45,c),m)*D;
  const S=[ep[0]+(loin?mix(6,2,m):mix(-3.4,-1,m)),ep[1]+3],co=[S[0]+Math.sin(a)*17,S[1]+Math.cos(a)*17],b=a+pli,po=[co[0]+Math.sin(b)*15,co[1]+Math.cos(b)*15];
  /* la main : paume, doigts et pouce */
  g.save();g.translate(po[0],po[1]);g.rotate(-b-.08);g.scale(1.15,1.15);const p=sombre(peau,k);
  lisse(g,[[-1.9,-.5],[1.8,-.4],[2.4,2.6],[2,5.4],[.6,6.8],[-1.2,6.2],[-2.3,3]]);g.fillStyle=p;g.fill();
  lisse(g,[[1.2,.8],[3.1,2.4],[3.4,4.4],[2.2,4.4],[1.2,2.8]]);g.fill();trait(g,sombre(p,.3),.45,'M -.3 3.4 l .2 3 M 1 3.8 l 0 2.4');g.restore();
  membre(g,[[S[0]-sx*1.6,S[1]+2*sy*-.2-1.6],entre(S,co,.5),co,entre(co,po,.45),entre(co,po,.9)],[[3.7,4],[3.2,3.3],[2.7,2.8],[2.5,2.6],[2.1,2.1]],col,co[0]);
  if((perso.haut|0)===8){g.save();g.clip();g.globalAlpha=.96;for(let v=0;v<8;v++){const q=v<4?entre(S,co,v/4+.12):entre(co,po,(v-4)/4+.1),an=v<4?a:b;trait(g,sombre('#efe6dc',k+.06),1.5,`M ${q[0]-Math.cos(an)*6} ${q[1]+Math.sin(an)*6} L ${q[0]+Math.cos(an)*6} ${q[1]-Math.sin(an)*6}`)}g.restore()}
  const q=entre(co,po,.9);trait(g,sombre(col,.2),2,`M ${q[0]-Math.cos(b)*2} ${q[1]+Math.sin(b)*2} L ${q[0]+Math.cos(b)*2} ${q[1]-Math.sin(b)*2}`);
  if(!loin){membre.contour(g,[[S[0],S[1]],co,po])}trait(g,sombre(col,.35),.6,`M ${co[0]-2} ${co[1]-1} q 2 1.6 4 .2`)};

 const tete=()=>{g.save();g.translate(cou[0]+.6,cou[1]);g.rotate(penche*.25+Math.sin(u*TAU*2-.9)*.018*m-(o.regard||0)*.14);g.scale(.86,.86);
  const coif=perso.coiffe|0,barbe=perso.barbe|0,afro=coif===16||coif===15||coif===14,longs=[4,5,6,7,8,9,12,13,17].includes(coif),rase=coif===20||coif===1;
  if(afro){for(let i=0;i<26;i++){const an=1.75+i*.175,R=9.6+Math.sin(i*2.7)*.6;rond(g,.2+Math.cos(an)*R,-12.6+Math.sin(an)*R*.95,3.4,3.4,i%2?chev:sombre(chev,.18))}}
  if(longs){lisse(g,[[-2,-17],[-8.6,-12],[-9.6,-2],[-11-m*2.5,6+Math.sin(t*5)*m],[-5,7],[-3,0],[1,-8]]);g.fillStyle=chev;g.fill()}
  /* cou puis visage de profil : front, arcade, nez, lèvres, menton, mâchoire */
  lisse(g,[[-3,-6],[2.6,-5],[3,0],[3.6,3],[-2.6,3],[-3.2,-1]]);g.fillStyle=sombre(peau,.2);g.fill();
  const v=new Path2D('M -1.5 -19 C 4 -19.6 7.4 -16.6 7.4 -12.8 C 7.5 -11.6 7.1 -11 7.4 -10.3 C 8.2 -9 9.6 -8 9.5 -7.2 C 9.3 -6.6 8.2 -6.7 7.6 -6.4 C 8 -5.6 8.2 -5 7.5 -4.6 C 8 -4.2 8 -3.6 7.2 -3.2 C 7.8 -2 7 -.6 5 -.4 C 2.4 -.4 .2 -1.6 -1.6 -3 C -5 -3.4 -7.4 -7 -7.4 -11 C -7.4 -16 -5.6 -18.6 -1.5 -19 Z');
  const gr=g.createLinearGradient(-8,0,10,0);gr.addColorStop(0,sombre(peau,.3));gr.addColorStop(.6,peau);gr.addColorStop(1,clair(peau,.22));g.fillStyle=gr;g.fill(v);
  rond(g,3.6,-7.6,2.2,1.6,'rgba(230,90,90,.16)');
  /* l'œil, la paupière, le sourcil */
  if(o.cligne)trait(g,sombre(peau,.55),.6,'M 3.6 -10.4 q 1.4 .8 2.8 -.1');else{rond(g,5,-10.5,1.45,1.05,'#f4ece6');rond(g,5.6,-10.5,.78,.95,'#2a1612');rond(g,5.9,-10.9,.26,.26,'#fff');trait(g,sombre(peau,.6),.6,'M 3.4 -11.3 q 1.6 -1 3.2 -.1')}
  trait(g,sombre(chev,.25),1.05,'M 3 -12.9 q 2 -1.3 4.2 -.4');trait(g,sombre(peau,.35),.55,'M 7.6 -6.6 q -.8 .5 -1.6 .1 M 5.6 -4.5 l 1.8 0');
  /* l'oreille */
  rond(g,-1.6,-9,2,2.8,sombre(peau,.1));trait(g,sombre(peau,.4),.6,'M -1 -10.6 q -2 .6 -1.2 2.4 q 1 .2 1 1.4');if(perso.boucle)trait(g,'#f0c95a',.7,'M -1.6 -6 a 1.3 1.3 0 1 0 .1 0');
  /* la barbe, en mèches */
  if(barbe>0&&barbe!==7&&barbe!==10){const l=barbe===5?7:barbe===11?6:barbe===4?3.4:barbe===3?2:barbe===1?-.4:1;
    const bp=new Path2D(`M -1.6 -9 C -.6 -5.4 1.6 -4.8 4 -5.2 C 5.6 -5.8 7 -5.6 8 -4.8 L 7.4 -4.2 C 6 -4.4 5.6 -3.6 6.6 -3.2 L 7.8 -2.6 C 8.4 ${l-1} 6.4 ${l+1.2} 4 ${l+.8} C 0 ${l} -3.4 -2.6 -3.2 -7.6 Z`);
    g.globalAlpha=barbe===1?.45:1;g.fillStyle=chev;g.fill(bp);g.globalAlpha=1;if(barbe!==1){g.save();g.clip(bp);for(let i=0;i<30;i++){const x=-3+(i*7.3)%11,y=-7+(i*4.7)%(8+l);trait(g,i%3?clair(chev,.2):sombre(chev,.3),.45,`M ${x} ${y} q 1 .6 1.1 1.8`)}g.restore()}}
  if(barbe===7||barbe===10||barbe===3||barbe===4||barbe===5)trait(g,sombre(chev,.1),1,'M 5.2 -5.4 q 1.8 -.8 3.2 .2');
  /* les cheveux : boucles en trois tons et reflets du couchant */
  const chap=perso.chapeau|0;
  if(!rase&&!chap){
   if(afro){let n=5;const al=()=>(n=(n*16807)%2147483647)/2147483647;
     lisse(g,[[-9.6,-12],[-8,-20.6],[-.6,-23.4],[7,-20.6],[8.6,-15.6],[5.6,-15.4],[1.4,-16],[-2.6,-13.4],[-4,-8.6],[-8,-7]]);g.fillStyle=chev;g.fill();
     for(let i=0;i<70;i++){const an=al()*TAU,R=Math.sqrt(al()),x=-.6+Math.cos(an)*R*9,y=-18+Math.sin(an)*R*5.6;rond(g,x,y,1.7,1.7,y<-19?clair(chev,.1+al()*.14):al()<.5?chev:sombre(chev,.22))}
     for(let i=0;i<20;i++){const an=3.05+i*.17,x=-.4+Math.cos(an)*9.6,y=-14.6+Math.sin(an)*8.6;rond(g,x,y,2.1,2.1,i%2?chev:sombre(chev,.15))}
     for(let i=0;i<18;i++){const x=-6+al()*13,y=-23+al()*6;trait(g,clair(chev,.34),.5,`M ${x} ${y} q 1.4 -1 2 .5 q -.2 1.2 -1.2 .8`)}}
   else{lisse(g,[[-8,-10],[-7.8,-17],[-2,-20.8],[5,-20],[8.2,-15.4],[4.6,-15.8],[0,-15],[-2.6,-12],[-3.6,-6.6],[-6.6,-6]]);g.fillStyle=chev;g.fill();for(let i=0;i<9;i++)trait(g,clair(chev,.26),.55,`M ${-6+i*1.3} ${-18.6-Math.sin(i*.4)*1.6} q 2 -.6 3.4 1.6`)}}
  if(chap){const tc=['','#c8402e','#a83030','#9a3a2a','#3a4a68','#8a6a40','#2a2e3a','#22242c','#c8b898','#d8b46a','#b03a3a','#f0ece0','#e8b830'][chap]||'#c8402e';
    lisse(g,[[-8.4,-12.6],[-7,-21],[0,-23.4],[7,-20.4],[8,-14.4],[0,-15.6]]);g.fillStyle=tc;g.fill();trait(g,sombre(tc,.3),1.6,'M -8 -13.2 Q 0 -17 8 -14.6');if([1,5,9,11].includes(chap)){lisse(g,[[6.6,-16],[12,-15],[13.4,-13.6],[7.4,-13.8]]);g.fillStyle=sombre(tc,.2);g.fill()}}
  g.restore()};

 const torse=()=>{const s=P.souffle*.35*(1-m);
  const pts=[at(-2,-5.8),at(8,-5),at(17,-6.2),at(25,-7.2),at(31,-4.4),at(33,0),at(31,4.6),at(24,7.4+s),at(16,6.6+s),at(8,5),at(1,5.6),at(-3,3),at(-3.6,-2)];
  lisse(g,pts);const gr=g.createLinearGradient(hx-12,0,hx+13,0);gr.addColorStop(0,sombre(veste,.42));gr.addColorStop(.55,veste);gr.addColorStop(1,clair(veste,.2));g.fillStyle=gr;g.fill();
  g.save();g.clip();const haut=perso.haut|0;
  if(haut===8)for(let d=3;d<31;d+=4.4){const a=at(d,-10),b=at(d-1.4,0),c2=at(d+.2,11);g.strokeStyle='#efe6dc';g.lineWidth=1.7;g.beginPath();g.moveTo(...a);g.quadraticCurveTo(...b,...c2);g.stroke()}
  const o2=g.createLinearGradient(hx-12,0,hx+13,0);o2.addColorStop(0,'rgba(20,8,50,.5)');o2.addColorStop(.5,'rgba(20,8,50,0)');g.fillStyle=o2;g.fillRect(hx-20,hy-40,40,48);
  trait(g,'rgba(20,8,50,.28)',1.1,`M ${at(20,-6)} q 3 3 6.4 3 M ${at(9,3)} q -2.4 2 -6 1.6 M ${at(14,6)} q -3 -1 -4.4 -3.6`.replace(/,/g,' '));
  g.restore();
  /* le bas côtelé, la ceinture, le col */
  const h1=at(-.6,-6),h2=at(-.6,5.8);trait(g,sombre(veste,.3),2.4,`M ${h1[0]} ${h1[1]} L ${h2[0]} ${h2[1]}`);
  lisse(g,[at(-1.6,-5.8),at(-1.6,5.4),at(-6,4.8),at(-7,0),at(-5.6,-6)]);g.fillStyle=sombre(pant,.08);g.fill();
  const b1=at(-2.4,-5.8),b2=at(-2.4,5.4);trait(g,'#3a2418',1.5,`M ${b1[0]} ${b1[1]} L ${b2[0]} ${b2[1]}`);const bk=at(-2.4,3.4);g.fillStyle='#e0b460';g.fillRect(bk[0]-1,bk[1]-1,2.2,2)};

 const echarpe=()=>{const col='#b83a4e',o0=[cou[0]-1,cou[1]-.5];const bande=(dy,L,ph,cc,w)=>{const a=[],b=[];for(let i=0;i<=10;i++){const k=i/10,x=o0[0]-3-k*(mix(3,5+L*(1+c*.7),m)),y=o0[1]+dy+k*mix(9,4-c*4,m)+Math.sin(t*(5+c*4)-k*5+ph)*(.4+k*(1.2+m*2.4));
     const e=w*(1-k*.25);a.push([x,y-e]);b.unshift([x+mix(e*1.6,0,m),y+e])}lisse(g,a.concat(b));g.fillStyle=cc;g.fill();return b[0]};
  bande(1.6,13,1.6,sombre(col,.35),2.1);const bout=bande(0,18,0,col,2.5);trait(g,clair(col,.3),.6,`M ${bout[0]} ${bout[1]} l -1.6 2.4 M ${bout[0]+1} ${bout[1]} l -.6 2.8`);
  lisse(g,[[cou[0]-5,cou[1]-2.2],[cou[0]+.6,cou[1]-1],[cou[0]+5,cou[1]-2],[cou[0]+5.6,cou[1]+2.2],[cou[0],cou[1]+3.8],[cou[0]-5,cou[1]+2]]);g.fillStyle=col;g.fill();
  trait(g,clair(col,.25),.7,`M ${cou[0]-4} ${cou[1]-.6} q 4 2 8.6 -.2`);trait(g,sombre(col,.3),.7,`M ${cou[0]-4} ${cou[1]+1.6} q 4 1.6 8.6 0`)};

 dessinBras(.5,true);dessinJambe(B,true);dessinJambe(A,false);torse();tete();echarpe();dessinBras(0,false);
}
return{dessiner,longueur}})();
