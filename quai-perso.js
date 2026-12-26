/* Le joueur du Quai : de trois quarts, grandes proportions, démarche calée sur les courbes réelles de la marche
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

/* ---- le dessin : de trois quarts, à l'encre, deux tons et un liseré de lumière ---- */
const ENCRE='#1a0e2c';
function forme(p){const c=new Path2D(),n=p.length;c.moveTo(p[0][0],p[0][1]);for(let i=0;i<n;i++){const a=p[(i-1+n)%n],b=p[i],d=p[(i+1)%n],e=p[(i+2)%n];
  c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}c.closePath();return c}
/* une pièce : l'ombre, la couleur décalée vers la lumière, les détails, le liseré, le trait */
function piece(g,c,col,o={}){g.save();g.clip(c);g.fillStyle=sombre(col,o.fort||.34);g.fill(c);g.save();g.translate(o.dx??1.9,o.dy??-1.3);g.fillStyle=col;g.fill(c);g.restore();
  if(o.dedans)o.dedans();g.save();g.translate(-.85,.55);g.strokeStyle=clair(col,.5);g.globalAlpha=o.lis??.8;g.lineWidth=.8;g.stroke(c);g.restore();g.restore();
  g.strokeStyle=ENCRE;g.lineWidth=o.trait||.65;g.lineJoin='round';g.stroke(c)}
function tube(pts,larg){const av=[],ar=[];for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,nx=dy/n,ny=-dx/n;
   av.push([pts[i][0]+nx*larg[i][0],pts[i][1]+ny*larg[i][0]]);ar.unshift([pts[i][0]-nx*larg[i][1],pts[i][1]-ny*larg[i][1]])}return forme(av.concat(ar))}
const entre=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
const trait=(g,c,w,d)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const rond=(g,x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const ligne=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};

/* la physique : écharpe en chaîne, boucles sur ressort */
const etats=new WeakMap();
function physique(perso,o,cou,m,c){let e=etats.get(perso);const dt=e?o.t-e.t:-1;
 if(!e||dt<0||dt>.25){e={t:o.t,y:cou[1],vy:0,r:0,vr:0,ch:[0,1].map(k=>Array.from({length:9},(_,i)=>{const x=cou[0]-3-i*(.6+1.9*m),y=cou[1]+2+k+i*(3-2.8*m);return[x,y,x,y]}))};etats.set(perso,e)}
 const pas=cl(dt,0,.05);if(pas>0){
  /* la tête : les boucles suivent avec un temps de retard */
  const acc=(cou[1]-e.y)/pas;e.vr+=(-190*e.r-13*e.vr-acc*1.15)*pas;e.r=cl(e.r+e.vr*pas,-1.6,1.6);e.y=cou[1];
  const n=Math.min(4,Math.ceil(pas/.012)),h=pas/n;
  for(let s=0;s<n;s++)e.ch.forEach((ch,k)=>{const vent=-(m*260+c*520),tps=e.t+h*s;ch[0]=[cou[0]-3.4,cou[1]+1.2+k*1.2,cou[0]-3.4,cou[1]+1.2+k*1.2];
    for(let i=1;i<ch.length;i++){const p=ch[i],x=p[0],y=p[1],ond=Math.sin(tps*(7+c*5)-i*.8+k*2)*(14+m*60+c*50)*(i/8);
      p[0]+=(p[0]-p[2])*.9+(vent*1.5-14-k*8)*h*h;p[1]+=(p[1]-p[3])*.9+(200+ond*1.3)*h*h;p[2]=x;p[3]=y}
    for(let it=0;it<4;it++)for(let i=1;i<ch.length;i++){const a=ch[i-1],b=ch[i],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,L=k?2.7:3.5;b[0]=a[0]+dx/d*L;b[1]=a[1]+dy/d*L;
      const dos=cou[0]-6-Math.max(0,b[1]-cou[1]-4)*.12;if(b[1]<cou[1]+28&&b[0]>dos)b[0]=dos}})}
 e.t=o.t;return e}

function dessiner(g,perso,o){
 const PAL=Perso.PALETTES,coul=k=>{const v=perso[k];return typeof v==='string'?v:PAL[k][v]||PAL[k][0]};
 const veste=coul('veste'),pant=coul('pantalon'),chaus=coul('chaussures'),peau=coul('peau'),chev=coul('cheveux'),creme='#f3ebe0',foulard='#c23c50';
 const P=pose(o),{A,B,hanche:[hx,hy],u,m,c}=P,t=o.t,haut=perso.haut|0;
 const penche=(2*m+8*c*m)*D+(o.elan||0),sx=Math.sin(penche),sy=-Math.cos(penche);
 const at=(d,av=0)=>[hx+sx*d+Math.cos(penche)*av,hy+sy*d+Math.sin(penche)*av];
 const resp=P.souffle*.4*(1-m),tors=Math.sin(u*TAU)*1.5*m;   /* les épaules tournent à l'opposé des hanches */
 const cou=at(32+resp*.5,1.2);
 const E=physique(perso,o,cou,m,c);

 const jambe=(J,loin)=>{const k=loin?.3:0,col=sombre(pant,k),H=[hx+(loin?3.4:-3),hy+(loin?.2:1.4)],ge=[H[0]+J.ge[0],H[1]+J.ge[1]-.6],ch=[H[0]+J.ch[0],hy+J.ch[1]];
  const bas=entre(ge,ch,.86);
  /* la chaussette, puis la basket montante */
  piece(g,tube([entre(ge,ch,.78),ch],[[2.5,2.5],[2.4,2.4]]),sombre(creme,k+.05));
  g.save();g.translate(ch[0],ch[1]);g.rotate(-J.pied);g.scale(.9,.94);const cc=sombre(chaus,k),se=sombre(creme,k);
  piece(g,forme([[-4.3,-4.4],[-.6,-3.6],[2.6,-4.4],[4.4,-1.8],[8,-.6],[11.8,.8],[12.8,2.8],[11,3.8],[2,3.9],[-4.6,3.6],[-5.4,.4]]),cc,{dedans:()=>{
    piece(g,forme([[7.4,-.4],[11.8,.8],[13,3],[9,3.6],[8.4,1.4]]),clair(cc,.12),{trait:.4});
    piece(g,forme([[-6,-5],[-2.4,-4],[-2,1],[-3,4],[-6,4]]),sombre(chaus,k+.3),{trait:.4});
    trait(g,sombre(cc,.45),.5,'M -2 2.8 C 1 1 4 .6 7.4 1.6 M -1 3.4 C 2 2 5 1.8 7 2.4');
    for(let i=0;i<4;i++){const x=.6+i*1.7,y=-3+i*.75;ligne(g,sombre(creme,k),.75,[[x,y],[x+1.9,y+1.3]]);ligne(g,sombre(creme,k),.75,[[x+1.8,y-.1],[x+.1,y+1.5]]);rond(g,x,y,.45,.45,'#d8b060')}}});
  trait(g,sombre(creme,k),.8,'M 2.6 -3.4 q -2.6 -2.6 -3 -.4 M 2.8 -3.4 q 2.4 -2 2.2 .4');
  piece(g,forme([[-5.4,2.7],[3,3],[11,2.6],[13,2.9],[12.4,4.9],[4,5.6],[-4.8,5.4]]),se,{dy:-.8,dedans:()=>{ligne(g,sombre(chaus,k+.1),.55,[[-5,3.9],[12.6,3.7]]);for(let x=-4;x<12;x+=1.7)ligne(g,sombre(se,.4),.45,[[x,4.6],[x+.5,5.7]])}});
  g.restore();
  /* le jean : d'une pièce, coutures, plis au genou, revers */
  const jean=tube([[H[0],H[1]-4],entre(H,ge,.3),entre(H,ge,.68),ge,entre(ge,ch,.3),entre(ge,ch,.64),bas],
    [[5.6,6],[6,5.8],[4.8,4.7],[4.3,4.4],[4.2,5],[3.3,3.7],[3.7,3.7]]);
  piece(g,jean,col,{dx:2.4,dedans:()=>{ligne(g,clair(col,.12),.45,[[H[0]-1.4,H[1]],[ge[0]-1.4,ge[1]],[bas[0]-1.2,bas[1]]]);
    const gx=ge[0],gy=ge[1];trait(g,sombre(col,.45),.7,`M ${gx-4} ${gy-2.6} q 3.4 2.6 6.6 .8 M ${gx-4.4} ${gy+1.2} q 3 1.4 5 0 M ${gx-3} ${gy+4} q 2 .8 3 -.2 M ${H[0]-3.6} ${H[1]+4} q 3.6 3 6.4 2.4 M ${bas[0]-3} ${bas[1]-4} q 2.6 1.6 5 .2`);
    trait(g,clair(col,.25),.6,`M ${gx-3} ${gy-.8} q 2.6 1 5 -.2`);if(!loin)trait(g,clair(col,.28),.5,`M ${H[0]-4.4} ${H[1]+.6} q 2.6 3.4 6 2.8`)}});
  const r=entre(ge,ch,.82),r2=entre(ge,ch,.9),dx=ch[0]-ge[0],dy=ch[1]-ge[1],n=Math.hypot(dx,dy)||1,nx=dy/n,ny=-dx/n,q=(p,w)=>[p[0]+nx*w,p[1]+ny*w];
  piece(g,forme([q(r,3.7),q(r2,3.8),entre(q(r2,0),ch,.1),q(r2,-3.8),q(r,-3.7),r]),clair(col,.16),{dx:1.4,trait:.55})};

 const bras=(dec,loin)=>{const k=loin?.3:0,col=sombre(veste,k),pe=sombre(peau,k*.45);
  const bal=-courbe(M.h,u+dec)+9,balC=-(courbe(C.h,u+dec)-12);
  const a=mix(loin?11:-9,mix(bal*.92,balC*1.2,c),m)*D+(1-m)*Math.sin(t*1.9+dec*6)*.025;
  const pli=mix(10,mix(16+Math.max(0,bal)*.9,86+balC*.45,c),m)*D;
  const ep=at(26.2+resp,loin?7.4+tors:-7.4-tors),S=[ep[0],ep[1]+1.4],co=[S[0]+Math.sin(a)*15.8,S[1]+Math.cos(a)*15.8],b=a+pli,po=[co[0]+Math.sin(b)*13.4,co[1]+Math.cos(b)*13.4];
  /* la main : paume, quatre doigts, pouce */
  g.save();g.translate(po[0],po[1]);g.rotate(-b-.06);
  for(let i=3;i>=0;i--){const x=-1.9+i*1.28,l=[3,3.9,4.1,3.4][i];piece(g,forme([[x-.75,3.4],[x+.75,3.4],[x+.8+.2,3.6+l*.7],[x+.25,3.9+l],[x-.55,3.6+l*.8]]),i%2?pe:sombre(pe,.05),{trait:.42,dx:.6,lis:.4})}
  piece(g,forme([[-2.5,-.6],[2.3,-.6],[3,2.2],[2.7,4.2],[0,4.8],[-2.6,3.9]]),pe,{trait:.5,dx:1});
  piece(g,forme([[1.6,.4],[3.4,1.4],[4.6,3.8],[4.2,5.2],[3,4.6],[1.6,2.8]]),pe,{trait:.45,dx:.7});
  g.restore();
  /* la manche, ses rayures, le poignet côtelé */
  const d0=entre(ep,co,.12);
  piece(g,tube([[ep[0],ep[1]-1.8],d0,entre(S,co,.55),co,entre(co,po,.4),entre(co,po,.88)],[[2.4,2.4],[4.3,4.3],[3.4,3.5],[3,3.1],[2.9,3],[2.3,2.3]]),col,{dx:1.6,dedans:()=>{
    if(haut===8)for(let v=0;v<9;v++){const av=v<5,q=av?entre(S,co,v/5+.08):entre(co,po,(v-5)/4+.06),an=av?a:b;ligne(g,sombre(creme,k),1.55,[[q[0]-Math.cos(an)*6,q[1]+Math.sin(an)*6+.7],[q[0],q[1]+1.3],[q[0]+Math.cos(an)*6,q[1]-Math.sin(an)*6+.7]])}
    trait(g,'rgba(20,8,50,.45)',.7,`M ${co[0]-3} ${co[1]-1.6} q 2.4 2 5.6 .2 M ${co[0]-2.4} ${co[1]+1.4} q 2 .8 3.6 -.4`)}});
  const p1=entre(co,po,.8),p2=entre(co,po,.94);piece(g,tube([p1,p2],[[2.7,2.7],[2.6,2.6]]),sombre(veste,k+.18),{trait:.5,dedans:()=>{for(let i=-2;i<=2;i++)ligne(g,'rgba(20,8,40,.4)',.35,[[p1[0]+i*1.1,p1[1]-1],[p2[0]+i*1.1,p2[1]+1]])}});
  if(!loin){const w=entre(co,po,.99);g.save();g.translate(w[0],w[1]);g.rotate(-b);ligne(g,'#3a2418',1.7,[[-2.3,0],[2.3,0]]);rond(g,-.2,0,1.5,1.5,'#e8c474');rond(g,-.2,0,.95,.95,'#f6f0e4');ligne(g,ENCRE,.3,[[-.2,0],[-.2,-.7]]);ligne(g,ENCRE,.3,[[-.2,0],[.35,.1]]);g.restore()}};

 const torse=()=>{const s=resp,w=tors;
  const pts=[at(-2,-7),at(7,-6.6),at(15,-7.8),at(22,-9.4-w),at(28.4+s,-10-w),at(31.4+s,-5),at(33.2+s,.6),at(31.4+s,5.6),at(28.4+s,9.8+w),at(22,9.4+w+s),at(15,8+s),at(7,6.2),at(-2,7),at(-3.4,0)];
  piece(g,forme(pts),veste,{dx:3.4,dy:-1.6,dedans:()=>{
    if(haut===8)for(let d=.6;d<31;d+=4){g.strokeStyle=creme;g.lineWidth=1.85;g.beginPath();g.moveTo(...at(d+.7,-12));g.bezierCurveTo(...at(d-.7,-4),...at(d-1.5,3),...at(d+.5,12));g.stroke()}
    g.fillStyle='rgba(20,8,50,.3)';g.fill(forme([at(33,-11),at(26,-7.4),at(14,-4.6),at(5,-5.4),at(-4,-4),at(-4,-11),at(14,-12)]));
    trait(g,'rgba(20,8,50,.4)',.8,['M',at(23,-6),'q 2.4 3.4 2 7','M',at(9,6),'q -3.4 -1 -6.4 -3.6','M',at(13,7),'q -2.6 -1.6 -3.6 -4','M',at(4,-5),'q 2 2.4 5.6 2.6'].join(' ').replace(/,/g,' '));
    trait(g,'rgba(255,230,205,.35)',.7,['M',at(25,4),'q -1 4 -6 4.6'].join(' ').replace(/,/g,' '))}});
  /* le haut du jean, la ceinture, la boucle */
  piece(g,forme([at(-1,-7),at(-1,.4),at(-1,7),at(-5.4,6.6),at(-8.4,1),at(-6.4,-7)]),sombre(pant,.04),{dedans:()=>{trait(g,clair(pant,.25),.45,['M',at(-2,2),'L',at(-7,1.4),'M',at(-2.6,-5),'q 1 3 -2.6 3.6'].join(' ').replace(/,/g,' '))}});
  ligne(g,ENCRE,3.1,[at(-1.6,-6.8),at(-2,0),at(-1.6,6.8)]);ligne(g,'#6a4228',2.1,[at(-1.6,-6.7),at(-2,0),at(-1.6,6.7)]);
  const bk=at(-1.9,3.2);g.fillStyle='#f0c468';g.strokeStyle=ENCRE;g.lineWidth=.5;g.beginPath();g.rect(bk[0]-1.7,bk[1]-1.5,3.4,3);g.fill();g.stroke();rond(g,bk[0],bk[1],.55,.55,'#6a4228');
  /* le bas côtelé */
  piece(g,tube([at(.9,-6.9),at(.2,0),at(.9,6.9)],[[1.5,1.5],[1.6,1.6],[1.5,1.5]]),sombre(veste,.18),{trait:.45,dedans:()=>{for(let i=-6.4;i<7;i+=1.25)ligne(g,'rgba(20,8,40,.42)',.4,[at(-.8,i),at(2,i)])}})};

 const coif=perso.coiffe|0,barbe=perso.barbe|0,chap=perso.chapeau|0,afro=coif>=14&&coif<=16,longs=[4,5,6,7,8,9,12,13,17].includes(coif),rase=coif===20||coif===1;
 const hasard=n=>()=>(n=(n*16807)%2147483647)/2147483647;
 const boucle=(x,y,r,a,col)=>{g.strokeStyle=col;g.lineWidth=.55;g.lineCap='round';g.beginPath();g.arc(x,y,r,a,a+3.9);g.stroke();g.beginPath();g.arc(x+r*.18,y+r*.1,r*.45,a+2,a+5);g.stroke()};
 const nuage=(cx,cy,rx,ry,n,gr)=>{const p=new Path2D();for(let i=0;i<n;i++){const an=i/n*TAU,x=cx+Math.cos(an)*rx,y=cy+Math.sin(an)*ry;p.moveTo(x+gr,y);p.arc(x,y,gr*(1+.14*Math.sin(i*2.6)),0,TAU)}p.moveTo(cx+rx,cy);p.ellipse(cx,cy,rx,ry,0,0,TAU);return p};
 function masse(p,col){g.strokeStyle=ENCRE;g.lineWidth=1.3;g.stroke(p);g.save();g.clip(p);g.fillStyle=sombre(col,.32);g.fillRect(-30,-50,60,60);g.translate(1.5,-1.7);g.fillStyle=col;g.fill(p);g.restore();g.save();g.clip(p);g.fillStyle=col;g.globalAlpha=.55;g.fill(p);g.restore()}

 const tete=()=>{g.save();g.translate(cou[0]+.4,cou[1]);g.rotate(penche*.2+Math.sin(u*TAU*2-.9)*.02*m+Math.sin(t*.8)*.02*(1-m)-(o.regard||0)*.13);g.scale(.98,.98);
  const r=E.r;
  /* les cheveux de derrière */
  if(afro&&!chap){g.save();g.translate(-r*.25,r*.8);masse(nuage(-1.6,-14.6,9.4,8.4,19,2.5),sombre(chev,.12));g.restore()}
  if(longs){piece(g,forme([[-3,-21],[-10,-16],[-11,-4],[-13-m*3,7+Math.sin(t*5)*m*1.5+r],[-6,9+r],[-3,1],[0,-10]]),chev,{dedans:()=>{for(let i=0;i<7;i++)trait(g,clair(chev,.2),.45,`M ${-8+i} -16 q -3 10 ${-2-m*2} 22`)}})}
  /* le cou */
  piece(g,forme([[-3.4,-6],[3.4,-5.4],[3.6,-.6],[4,3],[-3,3.4],[-3.6,-1]]),sombre(peau,.16),{dedans:()=>rond(g,1.6,-5,5.4,2.8,'rgba(40,10,40,.3)')});
  /* le visage de trois quarts */
  const visage=forme([[-6,-14],[-3.4,-18.8],[2,-19.8],[6.8,-17],[8.2,-13],[7.6,-10.6],[8.4,-8.4],[7.4,-5],[5.6,-1.8],[2.6,-.6],[-.8,-2],[-4,-4.6],[-6,-9]]);
  piece(g,visage,peau,{dx:2.1,fort:.24,dedans:()=>{rond(g,6,-7.4,2,1.3,'rgba(232,90,80,.22)');rond(g,-.6,-7.2,2.2,1.4,'rgba(232,90,80,.16)');rond(g,1,-18,7,2.6,'rgba(60,20,40,.22)')}});
  /* les yeux : blanc, iris, pupille, reflet, paupières, sourcils */
  const oeil=(x,y,w)=>{if(o.cligne){trait(g,sombre(peau,.6),.75,`M ${x-w} ${y} q ${w} 1 ${2*w} -.1`);return}
    const f=new Path2D(`M ${x-w} ${y+.1} Q ${x} ${y-1.85} ${x+w} ${y-.15} Q ${x} ${y+1.35} ${x-w} ${y+.1} Z`);g.fillStyle='#fbf4ee';g.fill(f);g.save();g.clip(f);rond(g,x+w*.24,y-.1,w*.56,1.05,'#6a3c22');rond(g,x+w*.3,y-.1,w*.27,.55,'#160a08');rond(g,x+w*.45,y-.55,.3,.3,'#fff');g.restore();
    trait(g,ENCRE,.62,`M ${x-w-.25} ${y} Q ${x} ${y-2.05} ${x+w+.2} ${y-.35}`);trait(g,sombre(peau,.3),.35,`M ${x-w*.8} ${y+1} q ${w*.8} .6 ${w*1.5} -.1`)};
  oeil(1.5,-10.9,1.8);oeil(6.2,-10.9,1.25);
  trait(g,sombre(chev,.28),1.25,'M -.8 -13.1 Q 1.6 -14.7 3.8 -13.3 M 5.2 -13.4 Q 6.4 -14.3 7.8 -13.2');
  trait(g,sombre(peau,.4),.6,'M 4.7 -11.4 C 4.9 -9.6 6.4 -8.2 6.1 -7.4 C 5.6 -6.8 4.6 -7 4.2 -7.4');rond(g,5.5,-8.3,.7,.5,clair(peau,.45));
  /* la barbe en mèches et la bouche */
  if(barbe>0&&barbe!==7&&barbe!==10){const l=barbe===5?7:barbe===11?6:barbe===4?3.6:barbe===3?2.2:barbe===1?-.6:1;
    const bp=forme([[-5.4,-9.6],[-3,-6.6],[.6,-6],[3,-6.6],[5,-6.2],[7.4,-5.8],[7.8,-4],[6.4,-1+l*.6],[3.2,.6+l],[-.4,-.6+l*.7],[-4,-3.8],[-5.8,-7.4]]);
    if(barbe===1){g.globalAlpha=.4;g.fillStyle=chev;g.fill(bp);g.globalAlpha=1}else piece(g,bp,chev,{dx:1.4,trait:.45,dedans:()=>{const al=hasard(9);for(let i=0;i<60;i++){const x=-6+al()*14,y=-9+al()*(10+l);trait(g,al()<.4?clair(chev,.24):sombre(chev,.32),.38,`M ${x} ${y} q ${.9} .5 ${.8} 1.7`)}}})}
  if([3,4,5,7,10,11].includes(barbe))piece(g,forme([[.8,-5],[3,-6.5],[4.8,-5.9],[6.4,-6.4],[7.9,-5],[5,-5.1],[3.2,-4.8]]),sombre(chev,.06),{trait:.35,dx:.6});
  trait(g,'#8a3840',.75,'M 2.9 -3.9 Q 4.8 -3.2 6.6 -4.2');trait(g,'#d88078',.55,'M 3.8 -2.9 q 1.1 .5 2 -.1');
  /* l'oreille */
  piece(g,forme([[-5,-11.6],[-3,-11.8],[-2.4,-9.6],[-3,-7.2],[-4.6,-7],[-5.6,-9]]),peau,{trait:.45,dx:.8,lis:.15,dedans:()=>trait(g,sombre(peau,.4),.45,'M -3.4 -10.8 q -1.6 0 -1.2 1.8 q .9 0 .8 1.2')});
  if(perso.boucle)trait(g,'#f0c95a',.75,'M -4.4 -6.8 a 1.2 1.2 0 1 0 .1 0');
  /* les cheveux de devant : mèches, boucles, reflets du couchant */
  if(!rase&&!chap){g.save();g.translate(r*.12,r*.55);
   if(afro){const p=new Path2D();[[-7.6,-12.4,3],[-8,-16.6,3.4],[-6,-20.2,3.6],[-2.4,-22.2,3.8],[1.8,-22.4,3.7],[5.6,-20.8,3.4],[8,-18,2.7],[-5.8,-9.6,2.1],[-3.4,-18.8,4],[1,-19.2,3.7],[5,-17.8,2.6],[-5.2,-15,3],[7.4,-15.6,1.6]].forEach(([x,y,R])=>{p.moveTo(x+R,y);p.arc(x,y,R,0,TAU)});
     g.strokeStyle=ENCRE;g.lineWidth=1.2;g.stroke(p);g.save();g.clip(p);g.fillStyle=sombre(chev,.22);g.fillRect(-16,-30,32,26);const al=hasard(5);
     for(let i=0;i<60;i++){const x=-11+al()*22,y=-26+al()*19,R=1.3+al()*1.1;rond(g,x,y,R,R,y<-19?(al()<.5?chev:clair(chev,.1)):(al()<.5?chev:sombre(chev,.14)))}
     for(let i=0;i<75;i++){const x=-11+al()*22,y=-26+al()*19;boucle(x,y,.8+al(),al()*TAU,y<-19&&x>-4?clair(chev,.3+al()*.2):al()<.5?clair(chev,.14):sombre(chev,.4))}g.restore();
     const al2=hasard(77);for(let i=0;i<22;i++){const an=2.9+i*.17,x=-.6+Math.cos(an)*(10+al2()),y=-16.4+Math.sin(an)*(8.8+al2());boucle(x,y,.75+al2()*.5,al2()*TAU,al2()<.5?chev:clair(chev,.2))}}
   else piece(g,forme([[-6.6,-7],[-8,-14],[-6,-20],[0,-22.6],[6,-21],[9,-16],[7.6,-15],[4.6,-17],[1,-15.6],[-2.6,-14],[-3.6,-9.6]]),chev,{dedans:()=>{for(let i=0;i<14;i++)trait(g,i%3?clair(chev,.22):sombre(chev,.35),.5,`M ${-7+i*1.05} ${-19-Math.sin(i*.25)*2.6} q 2.4 0 3.6 2.8`)}});
   g.restore()}
  if(chap){const tc=['','#c8402e','#a83030','#9a3a2a','#3a4a68','#8a6a40','#2a2e3a','#22242c','#c8b898','#d8b46a','#b03a3a','#f0ece0','#e8b830'][chap]||'#c8402e';
    piece(g,forme([[-7.6,-12.8],[-7.6,-19.6],[-1,-23.4],[6.6,-21.4],[9,-15.4],[1,-16.4]]),tc,{dedans:()=>{for(let i=0;i<6;i++)trait(g,sombre(tc,.3),.4,`M ${-6+i*2.6} -22 q -1 3 -.6 6`)}});
    piece(g,tube([[-7.8,-13.6],[.6,-17],[8.8,-15.4]],[[1.5,1.5],[1.7,1.7],[1.5,1.5]]),sombre(tc,.15),{trait:.45});
    if([1,5,9,11].includes(chap))piece(g,forme([[7,-17],[13.4,-15.4],[14,-13.8],[8,-14.6]]),sombre(tc,.18))}
  g.restore()};

 const pan=(k)=>{const ch=E.ch[k],col=k?sombre(foulard,.3):foulard,p=tube(ch,ch.map((_,i)=>{const w=(k?2.3:2.9)*(1-i*.035)+.2*Math.sin(i*1.7+t*3)*m;return[w,w]}));
  piece(g,p,col,{dx:1,dedans:()=>{for(const i of[6,7]){const a=ch[i];rond(g,a[0],a[1],.8,3.4,sombre(creme,k?.3:0),Math.atan2(ch[i][1]-ch[i-1][1],ch[i][0]-ch[i-1][0]))}}});
  const a=ch[7],b=ch[8],an=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let i=-2;i<=2;i++){const x=b[0]-Math.sin(an)*i*1.05,y=b[1]+Math.cos(an)*i*1.05;ligne(g,col,.55,[[x,y],[x+Math.cos(an+i*.12)*3,y+Math.sin(an+i*.12)*3]])}};
 const col_=()=>{const x=cou[0],y=cou[1];
  piece(g,forme([[x-5.4,y-2.4],[x-.6,y-.4],[x+4.2,y-2.6],[x+6.2,y+.6],[x+3.8,y+3.6],[x-.6,y+4.6],[x-5.2,y+2.6]]),foulard,{dedans:()=>{trait(g,sombre(foulard,.35),.7,`M ${x-5} ${y} q 5 3.4 11 -.4 M ${x-4} ${y+2.4} q 4.6 2.4 8.6 0`);trait(g,clair(foulard,.35),.55,`M ${x-3} ${y-1} q 3 1.8 7 -.2`)}});
  piece(g,forme([[x-4.4,y+.2],[x-1.6,y+.6],[x-1.4,y+3.8],[x-3.8,y+4.4],[x-5.4,y+2.4]]),sombre(foulard,.08),{trait:.45})};

 bras(.5,true);jambe(B,true);jambe(A,false);pan(1);torse();pan(0);col_();tete();bras(0,false);
}
return{dessiner,longueur}})();
