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

function assise(balance){const h=(84+balance*.4)*D,g=(88-balance*9)*D,ti=h-g,pied=ti+6*D;
 const ge=[Math.sin(h)*L1,Math.cos(h)*L1],ch=[ge[0]+Math.sin(ti)*L2,ge[1]+Math.cos(ti)*L2];return{ge,ch,pied,bas:ch[1]+4.6,x:ch[0]}}
function pose(o){const u=o.phase,m=o.marche,c=o.course;
 if(o.assis){const A=assise(Math.sin(o.t*1.7)*(o.calme?.3:1)),B=assise(Math.sin(o.t*1.7+2.5)*(o.calme?.3:1));return{A,B,hanche:[0,0],souffle:Math.sin(o.t*1.7),u,m,c}}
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
  g.save();if(o.sous!==undefined){const k=new Path2D();k.rect(-80,o.sous,160,200);g.clip(k)}g.strokeStyle=ENCRE;g.lineWidth=o.trait||.65;g.lineJoin='round';g.stroke(c);g.restore()}
function tube(pts,larg){const av=[],ar=[];for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,nx=dy/n,ny=-dx/n;
   av.push([pts[i][0]+nx*larg[i][0],pts[i][1]+ny*larg[i][0]]);ar.unshift([pts[i][0]-nx*larg[i][1],pts[i][1]-ny*larg[i][1]])}return forme(av.concat(ar))}
/* les cheveux : volume, mèches effilées, bande de brillance */
function lame(g,x0,y0,cx,cy,x1,y1,w,c){g.fillStyle=c;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx-w,cy-w,x1,y1);g.quadraticCurveTo(cx+w*.4,cy+w*.4,x0,y0);g.fill()}
function soie(g,p,chev,long,L=0){g.save();g.clip(p);
  const v=g.createRadialGradient(3,-23,1,0,-15,long?24+L:16);v.addColorStop(0,clair(chev,.2));v.addColorStop(.45,chev);v.addColorStop(1,sombre(chev,.42));g.fillStyle=v;g.fillRect(-20,-32,40,70);
  /* peu de mèches, larges, toutes dans le même sens */
  const fonce=sombre(chev,.36),moyen=clair(chev,.17),vif=clair(chev,.4),eclat=clair(chev,.62);
  if(long){
    for(const[x0,x1,w,c]of[[1.6,-12.6,1.9,fonce],[.6,-9,1.5,moyen],[2.4,-6,1.6,fonce],[1,-3.6,1.1,moyen],[3,-1.6,1.3,fonce]])lame(g,x0,-24.2,x1-2,-12,x1+1.2,7+L*.8,w,c);
    g.globalAlpha=.85;lame(g,.6,-23.6,-9,-20,-9.6,-9,1.5,vif);lame(g,-.4,-22.4,-7,-19,-7.8,-12,.6,eclat);lame(g,-8.6,-6,-10.6,0,-9,6+L*.6,1.1,vif);lame(g,2.6,-23.8,7,-22,8.8,-17,1,vif)}
  else{
    for(const[x0,y0,cx,cy,x1,y1,w,c]of[[9,-18,3,-27.4,-8,-18,2,moyen],[8,-17.6,2,-23.6,-7.6,-13.6,1.5,fonce],[5,-17.4,0,-20.6,-5,-12,1.2,moyen],[9.6,-19.6,5,-28.6,-5,-22.4,1.1,fonce]])lame(g,x0,y0,cx,cy,x1,y1,w,c);
    g.globalAlpha=.9;lame(g,8.4,-19.6,3,-26.6,-5,-20.4,1.3,vif);lame(g,6.6,-21.4,2.4,-25.4,-2.6,-22.2,.6,eclat);lame(g,4,-18.6,0,-21,-4,-17.4,.6,vif)}
  g.globalAlpha=1;
  g.restore();g.strokeStyle=ENCRE;g.lineWidth=.65;g.lineJoin='round';g.stroke(p)}
/* les cheveux, dans le même dessin que les habits : une belle silhouette, un aplat, une ombre franche, un reflet, quelques traits */
function crin(g,d,chev,o={}){const p=typeof d==='string'?new Path2D(d):d;g.save();g.lineJoin='round';g.strokeStyle=ENCRE;g.lineWidth=1.25;g.stroke(p);g.fillStyle=sombre(chev,.2);g.fill(p);g.clip(p);
  let n=57,j=0;const al=()=>(n=(n*16807)%2147483647)/2147483647,long=o.flux==='l';
  const brin=(x0,y0,cx,cy,x1,y1,w,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx-w,cy-w*.4,x1,y1);g.quadraticCurveTo(cx+w,cy+w*.4,x0,y0);g.fill()};
  /* de longues mèches souples : sillon sombre, corps, filet de lumière */
  const coul=l=>l>.7?clair(chev,.24):l>0?clair(chev,.09):l>-.6?chev:sombre(chev,.22);
  if(long){for(let x=-18;x<15;x+=1.5){const h=-27+al()*3,k=(x-1)*.2,X=1+(x-1)*.3,fin=30,l=(x+3)/9+(al()-.5),
        cx=x+k*1.2-1.4,cy=-15+al()*4,x1=x+k*.4+(al()-.5)*3,y1=fin;
      brin(X+.5,h,cx+.6,cy,x1+.6,y1,1.25,sombre(chev,.42));brin(X,h,cx,cy,x1,y1,.9,coul(l));
      brin(X,h+1,cx-.1,cy-2,x+k-.6,-5+al()*9,.26,clair(chev,l>0?.52:.3))}}
  else{for(let i=0;i<17;i++){const k=i/16,x0=12-k*5+(al()-.5),y0=-31+k*21,x1=-12+(al()-.5)*3,y1=-27+k*22+al()*2,cx=-1+(al()-.5)*3,cy=y0-7+al()*2,l=1-k*2+(al()-.5)*.8;
      brin(x0,y0+.7,cx,cy+1.1,x1,y1+.7,1.15,sombre(chev,.42));brin(x0,y0,cx,cy,x1,y1,.85,coul(l));
      if(i%2)brin(x0-2,y0+(cy-y0)*.5,cx,cy-.2,x1+3.5,y1+(cy-y1)*.5,.24,clair(chev,l>0?.52:.3))}}
  g.globalAlpha=.42;for(const x of o.om||[]){g.fillStyle=sombre(chev,.6);g.fill(new Path2D(x))}
  g.globalAlpha=.38;for(const x of o.lu||[]){g.fillStyle=clair(chev,.55);g.fill(new Path2D(x))}
  g.globalAlpha=1;g.restore();g.save();g.strokeStyle=sombre(chev,.68);g.lineWidth=.28;g.lineJoin='round';g.stroke(p);g.restore()}
/* boucles : un contour mousseux, puis des anglaises en volume (ombre dessous, lumière dessus), continues d'une couche à l'autre */
function croc(g,x,y,R,a0,a1,w,c){const P=[],Q=[];for(let i=0;i<=10;i++){const k=i/10,a=a0+(a1-a0)*k,h=w*Math.sin(Math.PI*(.08+.84*k)),co=Math.cos(a),si=Math.sin(a);P.push([x+co*(R+h),y+si*(R+h)]);Q.unshift([x+co*(R-h),y+si*(R-h)])}
  g.fillStyle=c;g.beginPath();P.concat(Q).forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.fill()}
function toison(g,ronds,chev,ox,oy,W,devant){let n=7;const al=()=>(n=(n*16807)%2147483647)/2147483647;
  /* la silhouette : chaque grand rond est bordé de petites boucles */
  const p=new Path2D(),rond_=(x,y,r)=>{p.moveTo(x+r,y);p.arc(x,y,r,0,TAU)};
  for(const[x,y,r]of ronds){rond_(x,y,r*.9);const nb=Math.round(r*3.4);for(let i=0;i<nb;i++){const a=i/nb*TAU+al()*.5;rond_(x+Math.cos(a)*r*.82,y+Math.sin(a)*r*.82,.75+al()*.55)}}
  g.save();g.lineCap='round';
  if(devant){g.save();g.translate(-.35,.8);g.globalAlpha=.3;g.fillStyle='#2a0c20';g.fill(p);g.restore()}
  else{g.strokeStyle=ENCRE;g.lineWidth=1.2;g.stroke(p)}
  g.clip(p);
  const v=g.createRadialGradient(ox+W*.45,oy-W*.55,1,ox,oy,W*1.5);v.addColorStop(0,clair(chev,.14));v.addColorStop(.5,sombre(chev,.14));v.addColorStop(1,sombre(chev,.52));g.fillStyle=v;g.fillRect(ox-20,oy-20,40,40);
  n=99;let j=0;
  for(let y=oy+13;y>oy-13;y-=1.55)for(let x=ox-15+((j++)%2)*.9;x<ox+15;x+=1.85){
    const X=x+(al()-.5)*1.1,Y=y+(al()-.5)*1.1,R=.62+al()*.55,a=al()*TAU,l=((X-ox)-(Y-oy)*1.3)/W+(al()-.5)*.55;
    const base=l>.75?clair(chev,.3):l>.2?clair(chev,.1):l>-.5?sombre(chev,.14):sombre(chev,.36);
    croc(g,X-.25,Y+.4,R,a,a+4.3,.42,sombre(chev,.6));croc(g,X,Y,R,a,a+4.3,.38,base);
    if(l>-.35)croc(g,X,Y-.05,R+.08,3.9,5.7,.17,l>.6?clair(chev,.62):clair(chev,.34))}
  g.restore();}
const entre=(a,b,k)=>[mix(a[0],b[0],k),mix(a[1],b[1],k)];
const trait=(g,c,w,d)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const rond=(g,x,y,a,b,c,r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,TAU);g.fill()};
const ligne=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();p.forEach((q,i)=>g[i?'lineTo':'moveTo'](q[0],q[1]));g.stroke()};

/* la physique : écharpe en chaîne, boucles sur ressort */
const etats=new WeakMap();
function physique(perso,o,cou,m,c){let e=etats.get(perso);const dt=e?o.t-e.t:-1;
 if(!e||dt<0||dt>.25){e={t:o.t,y:cou[1],vy:0,r:0,vr:0,ch:[]};etats.set(perso,e)}
 const pas=cl(dt,0,.05);if(pas>0){
  /* la tête : les boucles suivent avec un temps de retard */
  const acc=(cou[1]-e.y)/pas;e.vr+=(-190*e.r-13*e.vr-acc*1.15)*pas;e.r=cl(e.r+e.vr*pas,-1.6,1.6);e.y=cou[1];
  }
 /* les deux pans : à l'arrêt ils tombent, en mouvement ils filent derrière, avec une onde */
 e.ch=[0,1].map(k=>{const x0=cou[0]+mix(k?-3.6:2.2,-3.6,Math.min(1,m*1.6)),ch=[[x0,cou[1]+2+k]];
  for(let i=1;i<9;i++){const q=i/8,a=mix(k?.1:-.14,1.28+c*.24-k*.12,m)+Math.sin(o.t*(6+c*4)-i*.75+k*2)*(.04+m*.34)*q+Math.sin(o.t*1.7+i*.3+k)*.05*(1-m)*q-e.r*.08*q,L=k?2.6:mix(2.5,3.3,m),p=ch[i-1];
   ch.push([p[0]-Math.sin(a)*L,p[1]+Math.cos(a)*L])}return ch});
 e.t=o.t;return e}

function dessiner(g,perso,o){
 const PAL=Perso.PALETTES,coul=k=>{const v=perso[k];return typeof v==='string'?v:PAL[k][v]||PAL[k][0]};
 const veste=coul('veste'),pant=coul('pantalon'),chaus=coul('chaussures'),peau=coul('peau'),chev=coul('cheveux'),creme='#f3ebe0',foulard='#c23c50';
 const P=pose(o),{A,B,hanche:[hx,hy],u,m,c}=P,t=o.t,haut=perso.haut|0;
 const COUPES=['veste','tshirt','chemise','pull','debardeur','manteau','gilet','tunique'],
  coupe=haut>=8?(['mariniere','capuche','veste','manteau','tshirt','tshirt','tshirt','tshirt','bucheron','gilet','veste','doudoune'][haut-8]||'pull'):COUPES[haut]||'veste',
  bas_=['pantalon','short','jupe','pantalon','jupe','short'][perso.bas|0]||'pantalon',pied_=['bottes','baskets','sandales','bottes'][perso.souliers|0]||'baskets',
  manche=coupe==='debardeur'?0:(coupe==='tshirt'||coupe==='tunique')?.62:2,dessous=(coupe==='veste'||coupe==='gilet')?creme:veste,foulardOk=['mariniere','pull','veste','manteau'].includes(coupe),
  penche=(2*m+8*c*m)*D+(o.elan||0),sx=Math.sin(penche),sy=-Math.cos(penche);
 const at=(d,av=0)=>[hx+sx*d+Math.cos(penche)*av,hy+sy*d+Math.sin(penche)*av];
 const resp=P.souffle*.4*(1-m),tors=Math.sin(u*TAU)*1.5*m;   /* les épaules tournent à l'opposé des hanches */
 const cou=at(32+resp*.5,1.2);
 const E=physique(perso,o,cou,m,c);

 const soulier=(ch,angle,k)=>{const cc=sombre(chaus,k),se=sombre(creme,k),pe=sombre(peau,k*.45);
  g.save();g.translate(ch[0],ch[1]);g.rotate(-angle);g.scale(.9,.94);
  if(pied_==='sandales'){
    piece(g,forme([[-3,-3.6],[1.6,-3.8],[3.4,-1.4],[8,.2],[11.6,1.6],[11.4,3.2],[2,3.4],[-3.8,3],[-4,0]]),pe,{trait:.5,dedans:()=>{for(const x of[8.6,9.8,10.8])trait(g,sombre(pe,.4),.4,`M ${x} 1.2 l .6 1.8`)}});
    piece(g,forme([[-4.8,3],[3,3.4],[12.2,3],[12,4.8],[3,5.4],[-4.6,5]]),sombre('#7a4a2a',k),{dy:-.7});
    for(const d of['M -3.4 -1.6 Q 0 0 3.4 -2.2','M 4.6 -.8 Q 6.4 1.4 6 3.4','M -3.4 -1.6 L -3.6 3']){trait(g,ENCRE,2.1,d);trait(g,cc,1.3,d)}}
  else if(pied_==='bottes'){
    piece(g,forme([[-4.6,-10],[0,-10.6],[3.6,-9.8],[3.2,-4],[5,-1.6],[9,-.4],[12.2,1.4],[12.4,3.4],[3,3.6],[-4.8,3.4],[-5,-3]]),cc,{dedans:()=>{
      piece(g,forme([[-6,-11.4],[5,-11.4],[4.4,-8.4],[-5,-8.6]]),clair(cc,.18),{trait:.4});
      trait(g,sombre(cc,.45),.55,'M -4.4 -1 q 3 1.4 6 .2 M 6.4 -.6 q -1 2 .4 3.8');
      for(let i=0;i<4;i++){const y=-7+i*1.9;ligne(g,'#e8c888',.6,[[.6,y],[3.4,y+.8]]);rond(g,.6,y,.5,.5,'#d8b060')}}});
    piece(g,forme([[-5.4,2.8],[3,3.2],[12.6,2.8],[12.8,5.6],[8,6],[6,4.8],[2,4.8],[1,6],[-5.2,6]]),sombre('#3a2a24',k),{dy:-.8})}
  else{
    piece(g,forme([[-4.3,-4.4],[-.6,-3.6],[2.6,-4.4],[4.4,-1.8],[8,-.6],[11.8,.8],[12.8,2.8],[11,3.8],[2,3.9],[-4.6,3.6],[-5.4,.4]]),cc,{dedans:()=>{
      piece(g,forme([[7.4,-.4],[11.8,.8],[13,3],[9,3.6],[8.4,1.4]]),clair(cc,.12),{trait:.4});
      piece(g,forme([[-6,-5],[-2.4,-4],[-2,1],[-3,4],[-6,4]]),sombre(chaus,k+.3),{trait:.4});
      trait(g,sombre(cc,.45),.5,'M -2 2.8 C 1 1 4 .6 7.4 1.6');
      for(let i=0;i<4;i++){const x=.6+i*1.7,y=-3+i*.75;ligne(g,sombre(creme,k),.75,[[x,y],[x+1.9,y+1.3]]);ligne(g,sombre(creme,k),.75,[[x+1.8,y-.1],[x+.1,y+1.5]])}}});
    trait(g,sombre(creme,k),.8,'M 2.6 -3.4 q -2.6 -2.6 -3 -.4 M 2.8 -3.4 q 2.4 -2 2.2 .4');
    piece(g,forme([[-5.4,2.7],[3,3],[11,2.6],[13,2.9],[12.4,4.9],[4,5.6],[-4.8,5.4]]),se,{dy:-.8,dedans:()=>{ligne(g,sombre(chaus,k+.1),.55,[[-5,3.9],[12.6,3.7]])}})}
  g.restore()};
 const points=(J,loin)=>{const H=[hx+(loin?2.6:-2.4),hy+(loin?.2:.8)],ge=[H[0]+J.ge[0],H[1]+J.ge[1]-.4],ch=[H[0]+J.ch[0],hy+J.ch[1]];return{H,ge,ch}};
 const jambe=(J,loin)=>{const k=loin?.3:0,col=sombre(pant,k),pe=sombre(peau,k*.6),{H,ge,ch}=points(J,loin);
  const nue=bas_!=='pantalon',haut_=[H[0],H[1]-4];
  if(nue){piece(g,tube([haut_,entre(H,ge,.5),ge,entre(ge,ch,.3),entre(ge,ch,.66),ch],[[4.6,5],[4.2,4.2],[3,3],[2.9,3.8],[2,2.3],[1.9,1.9]]),pe,{dx:1.8,sous:H[1]+3,dedans:()=>trait(g,sombre(pe,.28),.6,`M ${ge[0]-1.6} ${ge[1]-.4} q 2 1.4 3.6 0`)});
    if(pied_==='baskets')piece(g,tube([entre(ge,ch,.78),ch],[[2.4,2.5],[2.2,2.2]]),sombre(creme,k),{trait:.45,dedans:()=>{const q=entre(ge,ch,.82);ligne(g,sombre(veste,k),.9,[[q[0]-3,q[1]],[q[0]+3,q[1]]])}})}
  soulier(ch,J.pied,k);
  if(bas_==='pantalon'){const botte=pied_==='bottes',fin=entre(ge,ch,botte?.7:.9);
    const jean=tube([haut_,entre(H,ge,.35),entre(H,ge,.72),ge,entre(ge,ch,.3),entre(ge,ch,.62),fin],[[5.4,5.8],[5.2,5],[4.3,4.2],[3.9,4],[3.8,4.3],[3.4,3.6],[3.7,3.7]]);
    piece(g,jean,col,{dx:2.2,sous:H[1]+2,dedans:()=>{const gx=ge[0],gy=ge[1];
      ligne(g,clair(col,.1),.45,[[H[0]-1.4,H[1]],[gx-1.4,gy],[fin[0]-1.2,fin[1]]]);
      trait(g,sombre(col,.42),.65,`M ${gx-4} ${gy-1.8} q 3.4 2.4 6.4 .8 M ${gx-3.6} ${gy+1.8} q 2.6 1.2 4.4 0 M ${fin[0]-3} ${fin[1]-3.6} q 2.6 1.6 5 .2`)}});
    const dx=ch[0]-ge[0],dy=ch[1]-ge[1],n=Math.hypot(dx,dy)||1,nx=dy/n,ny=-dx/n,q=(p,w)=>[p[0]+nx*w,p[1]+ny*w],a=entre(ge,ch,botte?.66:.84),b=entre(ge,ch,botte?.75:.93);
    piece(g,forme([q(a,3.9),q(b,4),entre(b,ch,.2),q(b,-4),q(a,-3.9),a]),clair(col,.14),{dx:1.4,trait:.55})}
  else if(bas_==='short'){const fin=entre(H,ge,.82);
    piece(g,tube([haut_,entre(H,ge,.4),fin],[[5.6,6],[5.3,5.2],[4.8,4.8]]),col,{dx:2,sous:H[1]+2,dedans:()=>{ligne(g,clair(col,.18),2.2,[[fin[0]-6,fin[1]-1],[fin[0]+6,fin[1]-1]]);trait(g,sombre(col,.4),.6,`M ${H[0]-4} ${H[1]+4} q 3.6 3 7 2`)}})}};
 /* la jupe : un seul tissu, qui suit les deux cuisses et traîne un peu */
 const jupe=()=>{const a=points(A,false),b=points(B,true),ka=entre(a.H,a.ge,.86),kb=entre(b.H,b.ge,.86),y=Math.max(ka[1],kb[1])+1;
  const x0=Math.min(ka[0],kb[0],hx-3)-5.4-m*1.2,x1=Math.max(ka[0],kb[0],hx+3)+5.4,onde=Math.sin(u*TAU*2)*1.1*m+E.r*.8;
  const p=forme([at(1,-7),at(1,7),[hx+8.4,hy+8],[x1,y-1.6+onde*.4],[x1-2,y+.6],[(x0+x1)/2,y+1.6+onde],[x0+2,y+.6],[x0,y-1.6-onde*.4],[hx-8.6,hy+8]]);
  piece(g,p,pant,{dx:2.6,dedans:()=>{for(let i=1;i<6;i++){const k=i/6;g.strokeStyle=sombre(pant,.36);g.lineWidth=.75;g.beginPath();g.moveTo(...at(-2,-6+12*k));g.quadraticCurveTo(hx+(k-.5)*13,hy+9,mix(x0,x1,k)+onde,y+2);g.stroke()}
    ligne(g,clair(pant,.2),.7,[[x0,y-2.6],[(x0+x1)/2,y-1],[x1,y-2.6]])}})};
 const bras=(dec,loin)=>{const k=loin?.3:0,col=sombre(veste,k),pe=sombre(peau,k*.45);
  const bal=-courbe(M.h,u+dec)+9,balC=-(courbe(C.h,u+dec)-12);
  let a=mix(loin?11:-9,mix(bal*.92,balC*1.2,c),m)*D+(1-m)*Math.sin(t*1.9+dec*6)*.025;
  const pli=mix(10,mix(16+Math.max(0,bal)*.9,86+balC*.45,c),m)*D;
  const ep=at(26.2+resp,loin?7.4+tors:-7.4-tors),S=[ep[0],ep[1]+1.4],cible=o.mains&&o.mains[loin?'fond':'devant'];
  let co=[S[0]+Math.sin(a)*15.8,S[1]+Math.cos(a)*15.8],b=a+pli,po=[co[0]+Math.sin(b)*13.4,co[1]+Math.cos(b)*13.4];
  if(cible){const dx=cible[0]-S[0],dy=cible[1]-S[1],d=cl(Math.hypot(dx,dy),4,29),dir=Math.atan2(dx,dy),al=Math.acos(cl((15.8*15.8+d*d-13.4*13.4)/(2*15.8*d),-1,1)),a1=dir-al;
    co=[S[0]+Math.sin(a1)*15.8,S[1]+Math.cos(a1)*15.8];po=[S[0]+Math.sin(dir)*d,S[1]+Math.cos(dir)*d];b=Math.atan2(po[0]-co[0],po[1]-co[1]);a=a1}
  /* la main : paume, quatre doigts, pouce */
  g.save();g.translate(po[0],po[1]);g.rotate(-b-.06);
  for(let i=3;i>=0;i--){const x=-1.9+i*1.28,l=[3,3.9,4.1,3.4][i];piece(g,forme([[x-.75,3.4],[x+.75,3.4],[x+.8+.2,3.6+l*.7],[x+.25,3.9+l],[x-.55,3.6+l*.8]]),i%2?pe:sombre(pe,.05),{trait:.42,dx:.6,lis:.4})}
  piece(g,forme([[-2.5,-.6],[2.3,-.6],[3,2.2],[2.7,4.2],[0,4.8],[-2.6,3.9]]),pe,{trait:.5,dx:1});
  piece(g,forme([[1.6,.4],[3.4,1.4],[4.6,3.8],[4.2,5.2],[3,4.6],[1.6,2.8]]),pe,{trait:.45,dx:.7});
  g.restore();
  if(manche<2){piece(g,tube([[ep[0],ep[1]-1],entre(S,co,.5),co,entre(co,po,.4),po],[[3.2,3.2],[3.3,3.3],[2.4,2.5],[2.6,2.6],[1.8,1.8]]),pe,{dx:1.3,sous:ep[1]+4});
    if(manche){const f=entre(S,co,manche);piece(g,tube([[ep[0],ep[1]-1.8],entre(S,co,.2),f],[[2.6,2.6],[4.4,4.4],[3.6,3.7]]),col,{dx:1.6,sous:ep[1]+3.5,dedans:()=>ligne(g,sombre(col,.3),1.6,[[f[0]-5,f[1]-.6],[f[0]+5,f[1]-.6]])})}}
  else{
  /* la manche, ses rayures, le poignet */
  const d0=entre(ep,co,.12);
  piece(g,tube([[ep[0],ep[1]-1.8],d0,entre(S,co,.55),co,entre(co,po,.4),entre(co,po,.88)],[[2.4,2.4],[4.3,4.3],[3.4,3.5],[3,3.1],[2.9,3],[2.3,2.3]]),col,{dx:1.6,sous:ep[1]+3.5,dedans:()=>{
    if(coupe==='bucheron'){for(let v=1;v<9;v++){const av=v<5,q=av?entre(S,co,v/5):entre(co,po,(v-5)/4+.1),an=av?a:b;ligne(g,'rgba(20,8,35,.4)',1.5,[[q[0]-Math.cos(an)*6,q[1]+Math.sin(an)*6],[q[0]+Math.cos(an)*6,q[1]-Math.sin(an)*6]])}ligne(g,'rgba(255,225,200,.35)',.6,[[S[0],S[1]],[co[0],co[1]],[po[0],po[1]]])}
    if(coupe==='doudoune')for(const q of[entre(S,co,.45),entre(S,co,.92),entre(co,po,.55)])trait(g,sombre(col,.4),.8,`M ${q[0]-4.6} ${q[1]-.6} q 4.6 2.4 9.2 0`);
    if(haut===8)for(let v=0;v<9;v++){const av=v<5,q=av?entre(S,co,v/5+.08):entre(co,po,(v-5)/4+.06),an=av?a:b;ligne(g,sombre(creme,k),1.55,[[q[0]-Math.cos(an)*6,q[1]+Math.sin(an)*6+.7],[q[0],q[1]+1.3],[q[0]+Math.cos(an)*6,q[1]-Math.sin(an)*6+.7]])}
    trait(g,'rgba(20,8,50,.45)',.7,`M ${co[0]-3} ${co[1]-1.6} q 2.4 2 5.6 .2 M ${co[0]-2.4} ${co[1]+1.4} q 2 .8 3.6 -.4`)}});
  const p1=entre(co,po,.8),p2=entre(co,po,.94);piece(g,tube([p1,p2],[[2.7,2.7],[2.6,2.6]]),coupe==='chemise'||coupe==='bucheron'?clair(col,.12):sombre(veste,k+.18),{trait:.5,dedans:()=>{for(let i=-2;i<=2;i++)ligne(g,'rgba(20,8,40,.4)',.35,[[p1[0]+i*1.1,p1[1]-1],[p2[0]+i*1.1,p2[1]+1]])}});
  }
  if(!loin){const w=entre(co,po,.99);g.save();g.translate(w[0],w[1]);g.rotate(-b);ligne(g,'#3a2418',1.7,[[-2.3,0],[2.3,0]]);rond(g,-.2,0,1.5,1.5,'#e8c474');rond(g,-.2,0,.95,.95,'#f6f0e4');ligne(g,ENCRE,.3,[[-.2,0],[-.2,-.7]]);ligne(g,ENCRE,.3,[[-.2,0],[.35,.1]]);g.restore()}};

 const chemin=(...p)=>p.map(v=>typeof v==='string'?v:v.join(' ')).join(' ');
 const bouton=d=>{const p=at(d,3.6);rond(g,p[0],p[1],.85,.85,creme);g.strokeStyle=ENCRE;g.lineWidth=.3;g.stroke()};
 const torse=()=>{const s=resp,w=tors,gros=coupe==='doudoune'?1.12:coupe==='tshirt'||coupe==='debardeur'?.95:1,A_=(d,av)=>at(d,av*gros);
  const long=coupe==='manteau'?-9:coupe==='tunique'?-7:0;
  const pts=[A_(-2+long,-7-long*.2),A_(7,-6.6),A_(15,-7.8),A_(22,-9.4-w),A_(28.4+s,-10-w),A_(31.4+s,-5),A_(33.2+s,.6),A_(31.4+s,5.6),A_(28.4+s,9.8+w),A_(22,9.4+w+s),A_(15,8+s),A_(7,6.2),A_(-2+long,7-long*.2),A_(-3.4+long,0)];
  const corps=forme(pts),base=coupe==='debardeur'?peau:veste;
  /* le bas du corps d'abord : ceinture de pantalon, ou rien sous une jupe */
  if(bas_!=='jupe'){piece(g,forme([at(1,-6.4),at(1,6.4),at(-3.4,6.4),at(-6,1.4),at(-4.6,-6)]),sombre(pant,.02),{trait:.55,dedans:()=>trait(g,sombre(pant,.45),.6,chemin('M',at(-.6,2.6),'Q',at(-3.6,3.4),at(-5,1.4)))});
   ligne(g,ENCRE,2.9,[at(.2,-6.4),at(-.2,0),at(.2,6.4)]);ligne(g,'#6a4228',1.9,[at(.2,-6.3),at(-.2,0),at(.2,6.3)]);
   const bk=at(0,3);g.fillStyle='#f0c468';g.strokeStyle=ENCRE;g.lineWidth=.5;g.beginPath();g.rect(bk[0]-1.5,bk[1]-1.3,3,2.6);g.fill();g.stroke()}
  if(coupe==='capuche')piece(g,forme([at(33,-2),at(31,-10.6),at(23,-11.6-E.r),at(20,-7),at(27,-4)]),sombre(veste,.16));
  piece(g,corps,base,{dx:3.2,dy:-1.6,dedans:()=>{
    if(coupe==='debardeur')piece(g,forme([at(-5,-12),at(20,-12),at(25,-5),at(33,-4.4),at(33.6,-1.6),at(25,.4),at(24,3.6),at(33,5),at(31,7.4),at(22,9),at(15,12),at(-5,12)]),veste,{trait:.55,dx:2.6});
    if(coupe==='mariniere')for(let d=1.6;d<31;d+=4){g.strokeStyle=creme;g.lineWidth=1.85;g.beginPath();g.moveTo(...at(d+.7,-12));g.bezierCurveTo(...at(d-.7,-4),...at(d-1.5,3),...at(d+.5,12));g.stroke()}
    if(coupe==='pull'){for(const av of[-4.6,1.4,6.2])for(let d=3;d<27;d+=3.2){const p=at(d,av),q=at(d+1.6,av+1.4),r=at(d+3.2,av);ligne(g,sombre(veste,.3),.6,[p,q,r])}
      for(let av=-8;av<9;av+=1.6)ligne(g,sombre(veste,.32),.45,[at(-3,av),at(2.4,av)])}
    if(coupe==='bucheron'){for(let d=2;d<33;d+=5.4){ligne(g,'rgba(20,8,35,.38)',2,[at(d,-12),at(d-.8,0),at(d,12)]);ligne(g,'rgba(255,225,200,.3)',.55,[at(d+2.4,-12),at(d+1.6,0),at(d+2.4,12)])}
      for(let av=-8;av<11;av+=5){ligne(g,'rgba(20,8,35,.3)',2,[at(-4,av),at(34,av)]);ligne(g,'rgba(255,225,200,.25)',.55,[at(-4,av+2.4),at(34,av+2.4)])}}
    if(coupe==='doudoune')for(const d of[4.6,11.4,18.2,25]){trait(g,sombre(veste,.42),.9,chemin('M',at(d,-12),'Q',at(d-2.6,0),at(d,12)));trait(g,clair(veste,.35),.7,chemin('M',at(d-1.4,-6),'Q',at(d-3.4,1),at(d-1.4,8)))}
    /* l'ombre du flanc et les plis : ils suivent le buste */
    g.fillStyle='rgba(20,8,50,.26)';g.fill(forme([at(33,-11),at(26,-7.4),at(14,-4.6),at(5,-5.4),at(-9,-4),at(-9,-11),at(14,-12)]));
    trait(g,'rgba(20,8,50,.36)',.75,chemin('M',at(9,6),'Q',at(8,3),at(5,2),'M',at(13,7),'Q',at(11,5.4),at(9.4,3)));
    if(coupe==='veste'||coupe==='gilet'||coupe==='manteau'){
      if(coupe!=='manteau'){piece(g,forme([at(34,1),at(32,6.4),at(15,7),at(-4,5.6),at(-4,1.6),at(16,2.4)]),dessous,{trait:.55,dx:1.6,dedans:()=>trait(g,'rgba(20,8,50,.3)',.6,chemin('M',at(18,6),'Q',at(14,4),at(10,4.6)))})}
      for(const[av,sens]of[[1.6,-1],[6.6,1]])piece(g,forme([at(33.6,av),at(30,av+sens*3.4),at(27.4,av+sens*1.6),at(21,av+sens*.2),at(29,av-sens*.8)]),clair(veste,.1),{trait:.5,dx:.8});
      ligne(g,sombre(veste,.45),.8,[at(21,coupe==='manteau'?4:1.6),at(-10,coupe==='manteau'?4:1.6)]);
      trait(g,sombre(veste,.45),.7,chemin('M',at(7,-6),'L',at(9,-1),'M',at(14,7),'L',at(17,8.4)));
      if(coupe==='manteau')for(const d of[3,9,15]){const p=at(d,5.6);rond(g,p[0],p[1],1,1,'#e8c474')}}
    if(coupe==='chemise'||coupe==='bucheron'){ligne(g,sombre(veste,.3),2.2,[at(31,3.6),at(15,3.8),at(-3,3.4)]);for(const d of[4,10,16,22])bouton(d);
      piece(g,forme([at(24,-6),at(24.4,-1),at(19,-1.4),at(18.6,-5.6)]),veste,{trait:.45,dx:.6})}
    if(coupe==='tshirt'){const a=at(21,3);g.strokeStyle=creme;g.lineWidth=.9;g.beginPath();g.arc(a[0],a[1],2.6,.1,Math.PI-.1);g.moveTo(a[0],a[1]-3);g.lineTo(a[0],a[1]+2.6);g.moveTo(a[0]-1.6,a[1]-1.4);g.lineTo(a[0]+1.6,a[1]-1.4);g.stroke()}
    if(coupe==='capuche'){piece(g,forme([at(11,-4),at(12,5.4),at(5,7),at(2,5.6),at(2,-5),at(5,-6)]),sombre(veste,.1),{trait:.55,dx:1.4})}
    if(coupe==='doudoune'){ligne(g,'#d8dde6',.9,[at(32,3),at(-3,3)])}
  }});
  /* le bas côtelé et le col */
  if(['mariniere','pull','capuche','tshirt','doudoune'].includes(coupe))piece(g,tube([at(.9,-6.9*gros),at(.2,0),at(.9,6.9*gros)],[[1.3,1.3],[1.4,1.4],[1.3,1.3]]),sombre(veste,.18),{trait:.45,dedans:()=>{for(let i=-7;i<7.5;i+=1.3)ligne(g,'rgba(20,8,40,.4)',.4,[at(-.8,i),at(2,i)])}})};
 /* par-dessus le buste, une fois le cou posé : cols et cordons */
 const col2=()=>{const x=cou[0],y=cou[1];
  if(coupe==='chemise'||coupe==='bucheron')for(const s of[-1,1])piece(g,forme([[x+s*.6,y+1.4],[x+s*4.6,y-.8],[x+s*5.8,y+2.6],[x+s*3,y+4.6]]),clair(veste,.14),{trait:.45,dx:.6});
  else if(coupe==='pull'||coupe==='doudoune')piece(g,tube([[x-4.6,y-.4],[x,y+1.6],[x+4.8,y-.4]],[[1.9,1.9],[2.4,2.4],[1.9,1.9]]),sombre(veste,.1),{trait:.5});
  else if(coupe==='tshirt'||coupe==='mariniere'||coupe==='tunique')trait(g,sombre(veste,.3),1.5,`M ${x-4.2} ${y+.6} q 4.4 3.6 8.8 0`);
  else if(coupe==='capuche'){piece(g,tube([[x-5,y-1],[x,y+2.2],[x+5.2,y-1]],[[1.7,1.7],[2.2,2.2],[1.7,1.7]]),veste,{trait:.5});
    for(const[dx,l]of[[0,11],[3.2,9]]){const bx=x+dx-E.r*1.4-m*1.6+Math.sin(u*TAU*2+dx)*m*1.3;g.strokeStyle=creme;g.lineWidth=.75;g.beginPath();g.moveTo(x+dx,y+3);g.quadraticCurveTo(x+dx+.6,y+3+l*.6,bx,y+3+l);g.stroke();rond(g,bx,y+3.6+l,.75,1.2,'#e8c474')}}};
 const coif=perso.coiffe|0,barbe=perso.barbe|0,chap=perso.chapeau|0,afro=coif===16,longs=coif>=4&&coif<=7,rase=coif===20||coif===1;
 const hasard=n=>()=>(n=(n*16807)%2147483647)/2147483647;
 const boucle=(x,y,r,a,col)=>{g.strokeStyle=col;g.lineWidth=.55;g.lineCap='round';g.beginPath();g.arc(x,y,r,a,a+3.9);g.stroke();g.beginPath();g.arc(x+r*.18,y+r*.1,r*.45,a+2,a+5);g.stroke()};
 const nuage=(cx,cy,rx,ry,n,gr)=>{const p=new Path2D();for(let i=0;i<n;i++){const an=i/n*TAU,x=cx+Math.cos(an)*rx,y=cy+Math.sin(an)*ry;p.moveTo(x+gr,y);p.arc(x,y,gr*(1+.14*Math.sin(i*2.6)),0,TAU)}p.moveTo(cx+rx,cy);p.ellipse(cx,cy,rx,ry,0,0,TAU);return p};
 function masse(p,col){g.strokeStyle=ENCRE;g.lineWidth=1.3;g.stroke(p);g.save();g.clip(p);g.fillStyle=sombre(col,.32);g.fillRect(-30,-50,60,60);g.translate(1.5,-1.7);g.fillStyle=col;g.fill(p);g.restore();g.save();g.clip(p);g.fillStyle=col;g.globalAlpha=.55;g.fill(p);g.restore()}

 const tete=()=>{g.save();g.translate(cou[0]+.4,cou[1]+2.1);g.rotate(penche*.2+Math.sin(u*TAU*2-.9)*.02*m+Math.sin(t*.8)*.02*(1-m)-(o.regard||0)*.13);g.scale(.98,.98);
  const r=E.r;
  /* les cheveux de derrière */
  const v=Math.sin(t*2.6)*.4-m*1.8+r*.6,LH=[0,0,0,-4,0,7,15,24][coif]||0;
  if(afro){g.save();if(chap){const k=new Path2D();k.rect(-30,-15.4,27,30);g.clip(k)}
    toison(g,chap?[[-8,-11,3.4],[-9,-15,3.4]]:[[-7.4,-12,3.6],[-9.6,-17,4],[-8,-22.4,4.2],[-3.4,-26,4.4],[2.4,-26.8,4.4],[7.6,-24.4,4],[10,-19.8,3],[-3,-19,7],[2.4,-20.6,6]],chev,0,-19,11);g.restore()}
  if(longs){const Y=LH+Math.sin(t*3)*m*.7;
    crin(g,coif===3?`M 0 -24 C -9 -24.6 -12 -17 -11 -10 C -10.4 -6 ${-12+v} -3 ${-10+v} 0 C -7 1.4 -3 .6 -1 -2 L 1 -10 Z`
     :`M 0 -24 C -9 -24.6 -12 -17 -11 -9 C -10.4 -3 ${-10.4+v} ${-1+Y*.5} ${-13+v} ${4+Y} C ${-10.6+v} ${4.4+Y} ${-9+v} ${3.6+Y} ${-8+v} ${2+Y} C ${-8.4+v} ${5+Y} ${-6.6+v} ${7+Y} ${-4+v} ${7.6+Y} C ${-3+v} ${5+Y} ${-1.4+v} ${3+Y} ${0+v*.5} ${3.6+Y} C -.6 0 -1 -4 0 -10 Z`,sombre(chev,.14),
     {flux:'l',om:[`M -5 -16 C -7 -6 -4 ${Y*.5} -6 ${6+Y} L 3 ${8+Y} L 3 -16 Z`],tr:[`M -7.6 -16 C -10 -8 -7.6 ${-1+Y*.5} ${-9.6+v} ${3+Y}`,`M -5 -12 C -6.4 -4 -3.6 ${Y*.5} ${-5+v} ${6+Y}`],tl:[`M -9 -14 C -10 -8 -9 ${-4+Y*.4} -10.4 ${Y*.7}`]})}
  if(!chap){const bal=v+Math.sin(u*TAU*2)*m*1.1;
   const natte=(x,y,n)=>{for(let i=0;i<n;i++){const X=x+bal*i/n,Y=y+i*3.2,W=2.5-i*.13;crin(g,`M ${X-W} ${Y} C ${X-W*.6} ${Y-1} ${X} ${Y} ${X+W*.3} ${Y+.8} C ${X+W} ${Y+.2} ${X+W*1.2} ${Y+1.6} ${X+W*.8} ${Y+2.8} C ${X+W*.3} ${Y+4.2} ${X-W*.3} ${Y+4.4} ${X-W*.7} ${Y+3.4} C ${X-W*1.2} ${Y+2.4} ${X-W*1.2} ${Y+1} ${X-W} ${Y} Z`,chev,
       {om:[`M ${X-3} ${Y+2.6} Q ${X} ${Y+1.4} ${X+3} ${Y+1} L ${X+3} ${Y+6} L ${X-3} ${Y+6} Z`],tr:[`M ${X-W*.8} ${Y+.6} Q ${X} ${Y+1.4} ${X+.2} ${Y+3.4}`],tl:[`M ${X+.2} ${Y+.8} Q ${X+W*.7} ${Y+1} ${X+W*.7} ${Y+2}`]})}
     const Y=y+n*3.2,X=x+bal;crin(g,`M ${X-1} ${Y} C ${X-2.6} ${Y+3} ${X-1.4} ${Y+5} ${X-2.4+bal*.3} ${Y+6.6} C ${X} ${Y+5.6} ${X+.4} ${Y+4} ${X+.6} ${Y+4.6} C ${X+1.4} ${Y+4} ${X+2} ${Y+2} ${X+1} ${Y} Z`,chev,{tr:[`M ${X} ${Y} Q ${X-1} ${Y+3} ${X-1.4} ${Y+5}`]});rond(g,X,Y+.4,1.6,1.1,'#c8402e')};
   const chignon=(x,y,R)=>crin(g,`M ${x-R} ${y} C ${x-R} ${y-R*1.3} ${x+R} ${y-R*1.3} ${x+R} ${y} C ${x+R} ${y+R*1.2} ${x-R} ${y+R*1.2} ${x-R} ${y} Z`,chev,
       {om:[`M ${x-R*1.5} ${y} C ${x-R*.4} ${y+R*.8} ${x+R*.6} ${y+R*.4} ${x+R*1.5} ${y-R*.4} L ${x+R*1.5} ${y+R*2} L ${x-R*1.5} ${y+R*2} Z`],lu:[`M ${x-R*.6} ${y-R*.55} Q ${x} ${y-R*1.05} ${x+R*.65} ${y-R*.55} Q ${x} ${y-R*.75} ${x-R*.6} ${y-R*.55} Z`],
        tr:[`M ${x-R*.8} ${y+R*.3} C ${x-R*.7} ${y-R*.8} ${x+R*.7} ${y-R*.7} ${x+R*.6} ${y+R*.1} C ${x+R*.4} ${y+R*.7} ${x-R*.3} ${y+R*.5} ${x-R*.2} ${y}`]});
   if(coif===8){crin(g,`M -6 -19 C -13 -23 ${-19+bal} -17 ${-17+bal} -8 C ${-15.6+bal} -3 ${-17+bal} 0 ${-19+bal*1.4} 3 C ${-14+bal} 3 ${-10+bal} -1 ${-10.6+bal*.6} -7 C -10.8 -11 -9 -13 -6 -14 Z`,chev,
       {flux:'l',om:[`M -8 -15 C -14 -14 ${-13+bal} -5 ${-18+bal} 4 L -4 6 Z`],lu:[`M -8 -19 C -12 -20.6 ${-15+bal} -16 ${-15.6+bal} -11 C -13 -16.4 -11 -18 -8 -19 Z`],tr:[`M -8 -17 C -13 -17 ${-14+bal} -8 ${-15+bal} -1`]});rond(g,-7.4,-17,2,2,'#c8402e')}
   if(coif===9){for(const[x,y,q]of[[-9,-15,-1],[9,-18,1]]){crin(g,`M ${x-1.6} ${y} C ${x+q*5-2} ${y+1} ${x+q*5+bal} ${y+8} ${x+q*3+bal} ${y+15} C ${x+q*2+bal} ${y+11} ${x+q+bal} ${y+10} ${x-q+bal} ${y+12} C ${x+q+bal*.5} ${y+7} ${x} ${y+4} ${x-1.6} ${y+1.6} Z`,chev,
       {flux:'l',om:[`M ${x-3} ${y+7} Q ${x+q*3} ${y+6} ${x+q*8} ${y+2} L ${x+q*8} ${y+18} L ${x-q*4} ${y+18} Z`],tr:[`M ${x} ${y+1} Q ${x+q*3+bal} ${y+6} ${x+q*2+bal} ${y+12}`]});rond(g,x,y,1.8,1.8,'#c8402e')}}
   if(coif===10)chignon(-9.4,-13,4.6);if(coif===11)chignon(-1.6,-26.6,4.8);
   if(coif===12)natte(-9.4,-9,7);if(coif===13){natte(-9.4,-9,7);natte(-4,-3,5)}
   if(coif===17){for(let i=0;i<11;i++){const x=-8+i*.8,y=-22+Math.abs(i-6)*.35,L=17+(i*5)%9,ex=x-4.6-(i%3)*1.3+bal,ey=y+L,d=new Path2D(`M ${x-1.2} ${y} C ${x-8} ${y+1} ${ex-2} ${y+L*.5} ${ex-1.2} ${ey} C ${ex-.8} ${ey+1.4} ${ex+1.2} ${ey+1.4} ${ex+1.3} ${ey} C ${ex+.6} ${y+L*.5} ${x-5} ${y+3} ${x+1.2} ${y+1} Z`);
       crin(g,d,i%2?chev:sombre(chev,.2),{flux:'l',tr:[.3,.45,.6,.75,.88].map(k=>`M ${x-6} ${y+L*k-.6} q ${5} 1.6 ${11} 0`)})}}
  }
  /* le cou */
  const doux=(perso.traits|0)===1,trt=sombre(peau,.55),ombre=sombre(peau,.17),lum=clair(peau,.22);
  g.fillStyle=ombre;g.fill(forme([[-3.8,-7],[3.4,-6.2],[3.3,-1],[3.9,2.4],[0,3.4],[-4,2.2],[-3.6,-1.6]]));
  g.fillStyle=peau;g.fill(new Path2D('M .6 -1 C 2.6 -1.4 3.4 -2.6 3.4 -3 L 3.9 2.4 Q 2 3.4 .4 3.3 Z'));
  /* le visage : mâchoire dessinée, menton net */
  const visage=new Path2D(doux
    ?'M -6 -12 C -6.2 -18.6 -1.6 -21 2.4 -20.6 C 6.6 -20.2 8.4 -17.2 8.3 -13.6 C 8.3 -12.2 7.7 -11.6 7.9 -10.6 C 8.1 -9.4 8.8 -8.8 8.6 -7.6 C 8.3 -4.6 6.4 -1.5 3.6 -.6 C .8 .1 -2.2 -1.8 -4 -4.4 C -5.4 -6.6 -6 -9 -6 -12 Z'
    :'M -6.2 -12 C -6.4 -18.6 -1.6 -21 2.4 -20.6 C 6.6 -20.2 8.5 -17.2 8.4 -13.6 C 8.4 -12.2 7.8 -11.6 8 -10.6 C 8.3 -9.4 9 -8.6 8.8 -7.4 C 8.6 -5 8.6 -2.6 7 -.8 C 5.8 .5 3.6 .6 1.8 0 C -1 -.9 -3.2 -3 -4.8 -5 C -5.8 -7 -6.2 -9 -6.2 -12 Z');
  {const q=g.createLinearGradient(-6,-4,9,-18);q.addColorStop(0,mel(peau,'#7a2a30',.14));q.addColorStop(.55,peau);q.addColorStop(1,clair(peau,.2));g.fillStyle=q;g.fill(visage)}
  g.save();g.clip(visage);
  /* un seul grand aplat d'ombre, et la lumière du couchant sur le devant */
  g.fillStyle=ombre;g.fill(new Path2D('M -8 -22 L -1.2 -18 C -2 -14 -3.2 -12 -2.8 -9 C -2.4 -5.4 1.4 -1.8 6.4 .2 L 4 3 L -8 3 Z'));
  {const h=(x,y,R,c)=>{const q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,c);q.addColorStop(1,c.replace(/[\d.]+\)$/,'0)'));g.fillStyle=q;g.fillRect(x-R,y-R,R*2,R*2)};
   h(2,-11,3,'rgba(130,45,55,.24)');h(6.6,-11,2,'rgba(130,45,55,.2)');h(3,-17.4,5,'rgba(255,240,220,.3)');h(6.6,-1.2,2,'rgba(255,230,205,.14)');h(1.4,-1,3.6,'rgba(120,40,50,.2)')}
  g.fillStyle=lum;g.fill(new Path2D('M 7.6 -20 C 8.4 -16.6 8 -13.4 7 -12 L 7.6 -10 C 8 -9 8 -8 7.4 -7 C 7.8 -5 7.4 -3 6.2 -1.4 L 10 -1 L 10 -20 Z'));
  {const q=g.createRadialGradient(5.8,-7.6,0,5.8,-7.6,3.2);q.addColorStop(0,'rgba(225,80,70,.22)');q.addColorStop(1,'rgba(225,80,70,0)');g.fillStyle=q;g.fillRect(2,-11,8,7)}
  g.restore();
  g.strokeStyle=trt;g.lineWidth=.32;g.stroke(visage);
  /* les yeux : en amande, sobres */
  const iris=['#8a4c22','#53301a','#9a7426','#5a8434','#3580bc','#6c8494'][(perso.yeux|0)%6];
  const oeil=(x,y,w)=>{const h=w*.7;
    if(o.cligne){trait(g,'#1e0e10',.5,`M ${x-w} ${y} Q ${x} ${y+h*.9} ${x+w} ${y-.1}`);return}
    const f=new Path2D(`M ${x-w} ${y+.15} C ${x-w*.55} ${y-h*1.1} ${x+w*.5} ${y-h*1.3} ${x+w} ${y-.3} C ${x+w*.5} ${y+h} ${x-w*.45} ${y+h*.95} ${x-w} ${y+.15} Z`);
    g.fillStyle='#fbf3ec';g.fill(f);g.save();g.clip(f);const ix=x+w*.18,r=h*.94;
    rond(g,ix,y,r,r,sombre(iris,.55));rond(g,ix,y,r*.8,r*.8,iris);rond(g,ix,y+r*.34,r*.5,r*.34,clair(iris,.42));rond(g,ix,y-.05,r*.42,r*.42,'#12060a');
    g.fillStyle='rgba(70,25,45,.28)';g.fillRect(x-w,y-h*1.6,w*2,h*.95);
    rond(g,ix+r*.34,y-r*.36,r*.27,r*.27,'#fff');rond(g,ix-r*.4,y+r*.38,r*.13,r*.13,'#fff');g.restore();
    trait(g,'#1c0c14',doux?.6:.52,`M ${x-w-.2} ${y+.2} C ${x-w*.55} ${y-h*1.15} ${x+w*.5} ${y-h*1.35} ${x+w+.1} ${y-.35} l ${doux?'.7 -.65':'.35 -.2'}`);
    if(doux)for(const k of[.45,.72]){trait(g,'#1c0c14',.22,`M ${x+w*k} ${y-h*(1.02-k*.3)} l .35 -.6`)}
    trait(g,sombre(peau,.42),.2,`M ${x-w*.75} ${y-h-.5} Q ${x+w*.1} ${y-h*1.75} ${x+w*.9} ${y-h-.3}`);
    trait(g,sombre(peau,.4),.18,`M ${x-w*.5} ${y+h*.88} Q ${x+w*.15} ${y+h*1.1} ${x+w*.75} ${y+h*.4}`)};
  oeil(1.8,-10.6,1.85);oeil(6.55,-10.7,1.22);
  /* les sourcils : nets, effilés */
  {const c=sombre(chev,.3),e=doux?.42:.72;g.fillStyle=c;g.fill(new Path2D(`M -.4 -12.6 C .8 ${-13.6-e} 2.8 ${-13.8-e} 4.2 ${-12.9-e*.3} L 4 -12.6 C 2.6 -13.2 1.2 -13.1 -.3 -12.3 Z`));
   g.fill(new Path2D(`M 5.4 ${-12.8-e*.5} C 6.2 ${-13.3-e} 7.4 ${-13.3-e} 8.2 -12.8 L 8 -12.5 C 7.2 -12.9 6.4 -12.9 5.5 -12.4 Z`))}
  /* le nez : un dessin fin, une ombre fondue */
  {const q=g.createLinearGradient(4,-9,7.2,-8);q.addColorStop(0,'rgba(140,50,50,0)');q.addColorStop(1,'rgba(140,50,50,.26)');g.fillStyle=q;g.fill(new Path2D('M 4.9 -10.4 C 5.3 -9 6.6 -7.8 6.8 -7 C 5.9 -6.2 4.6 -6.4 4.1 -6.9 C 4.6 -7.7 4.9 -9 4.9 -10.4 Z'))}
  trait(g,sombre(peau,.5),.3,doux?'M 6.2 -8 Q 7.1 -6.9 5.8 -6.7':'M 6 -8.6 Q 7.3 -7 5.9 -6.7');
  trait(g,sombre(peau,.5),.26,'M 4.5 -7.2 Q 4.3 -6.5 5.1 -6.6');rond(g,6.2,-7.6,.45,.4,'rgba(255,240,228,.65)');
  const poils=(bp,l)=>piece(g,bp,chev,{dx:1.4,trait:.3,lis:.2,dedans:()=>{const al=hasard(9);for(let i=0;i<60;i++){const x=-6+al()*14,y=-9+al()*(10+l);trait(g,al()<.4?clair(chev,.24):sombre(chev,.32),.38,`M ${x} ${y} q .9 .5 .8 1.7`)}}});
  const pleine=l=>forme([[-5.4,-9.6],[-3,-6.6],[.6,-6],[3,-6.6],[5,-6.2],[7.4,-5.8],[7.8,-4],[6.4,-1+l*.6],[3.2,.6+l],[-.4,-.6+l*.7],[-4,-3.8],[-5.8,-7.4]]);
  if(barbe===1){g.globalAlpha=.4;g.fillStyle=chev;g.fill(pleine(-.6));g.globalAlpha=1}
  if(barbe===2){g.globalAlpha=.75;g.fillStyle=chev;g.fill(forme([[-5,-9],[-3,-6],[0,-3],[4,-1.8],[7,-3.6],[6,-.6],[2.6,.2],[-1.6,-1.6],[-4.6,-5.4]]));g.globalAlpha=1}
  if(barbe===3)poils(pleine(1),1);if(barbe===4)poils(pleine(4),4);if(barbe===5)poils(pleine(10),10);
  if(barbe===6)poils(forme([[2,-2.4],[4.6,-2.8],[7.2,-2.6],[6.4,1.6],[4,3],[2,1.4]]),3);
  if(barbe===8)piece(g,tube([[-5,-9],[-3.4,-4.6],[.4,-1.2],[4,.2],[6.8,-2.4]],[[1,1],[1.3,1.3],[1.6,1.6],[1.5,1.5],[1,1]]),chev,{trait:.4});
  if(barbe===9)poils(forme([[-5.6,-11],[-2.8,-10.4],[-1.4,-5],[.6,-3.6],[-1.6,-2.4],[-4.8,-5]]),1);
  if(barbe===11){poils(forme([[-5.4,-9.6],[-3,-6.6],[.6,-6],[5,-6.2],[7.6,-5.6],[8,-2],[8.4,6],[5.4,2],[3.6,1],[1.6,3],[-.6,8],[-2,1],[-4.6,-4],[-5.8,-7.4]]),7)}
  if([3,4,5,7,10,11].includes(barbe))piece(g,new Path2D('M 1.6 -4.4 C 2.4 -5.8 3.8 -6.3 4.9 -5.7 C 5.9 -6.3 7.1 -5.9 8 -4.7 C 6.8 -5 5.8 -5 4.9 -4.8 C 3.8 -5 2.8 -4.8 1.6 -4.4 Z'),sombre(chev,.08),{trait:.18,dx:.5,lis:.5});
  if(barbe===7)trait(g,chev,1.5,'M 1.4 -4.6 q -1.6 .6 -1.6 -1.4 M 7.4 -4.6 q 1.4 .2 1.4 -1.4');
  if(barbe===10)poils(forme([[3.6,-2.4],[5.8,-2.4],[4.8,1.8]]),2);
  {const l=mel(peau,doux?'#a83848':'#8a3430',.45);g.fillStyle=doux?'#b8525a':sombre(l,.12);g.fill(new Path2D('M 2.9 -4.2 C 3.8 -4.7 4.4 -4.7 4.9 -4.4 C 5.4 -4.8 6.2 -4.7 6.9 -4.35 C 5.8 -3.9 4.2 -3.85 2.9 -4.2 Z'));
   g.fillStyle=doux?'#cf6c6e':clair(peau,.05);g.fill(new Path2D(doux?'M 3.2 -4.1 C 4.4 -3.8 5.6 -3.8 6.6 -4.2 C 5.8 -2.7 4.1 -2.6 3.2 -4.1 Z':'M 3.6 -3.8 C 4.6 -3.6 5.4 -3.6 6.2 -3.9 C 5.6 -3 4.4 -2.9 3.6 -3.8 Z'));
   trait(g,'#5a2226',.3,'M 2.7 -4.35 Q 3 -3.95 4.8 -3.9 Q 6.4 -3.95 7.2 -4.6');rond(g,5.4,-3.35,.45,.16,'rgba(255,225,215,.35)')}
  /* l'oreille */
  {const e=forme([[-5.6,-11.2],[-4,-11.6],[-3.2,-10],[-3.6,-8],[-4.8,-7.4],[-5.8,-9]]);g.fillStyle=peau;g.fill(e);g.strokeStyle=sombre(peau,.55);g.lineWidth=.28;g.stroke(e);trait(g,sombre(peau,.3),.35,'M -4.1 -10.6 q -1.2 .2 -.8 1.6 q .6 .1 .5 .9')}
  if(perso.boucle)trait(g,'#f0c95a',.75,'M -4.4 -6.8 a 1.2 1.2 0 1 0 .1 0');
  /* les cheveux de devant */
  if(!rase&&!chap){g.save();g.translate(r*.12,r*.55);
   const court=()=>crin(g,'M -6.6 -8.4 C -9 -11 -9.6 -15 -8.8 -18 C -7.6 -22.8 -2.6 -25 2.4 -25 C 5 -26 8.6 -25.4 10 -23.4 C 10.6 -23.4 11.2 -23.6 11.8 -24.2 C 11.8 -21.6 10.6 -20.2 9.4 -19.8 C 9.8 -18.4 9.4 -16.8 8.6 -15.4 C 7 -17 4.8 -17.8 2.4 -17.2 C .4 -16.8 -1.2 -15.6 -1.6 -14 C -1.8 -12.4 -2 -11 -2.6 -9.4 L -3.8 -12.2 C -4.8 -13.2 -5.8 -12.6 -6 -11.2 Z',chev,
     {om:['M -11 -7 L -11 -17 C -8 -16 -6.6 -14 -5 -12.6 L -5 -7 Z','M 10.6 -19 C 6 -20.4 1 -19.6 -2 -15 C -1.6 -19 3 -22.6 10.6 -21.6 Z','M -6.4 -16.6 C -3 -20.6 3 -22.6 9.6 -22.4 C 3.6 -20.8 -1.4 -19 -6.4 -16.6 Z'],
      lu:['M -6 -20.6 C -2.6 -24 3 -24.6 8 -23.4 L 4.6 -23.2 L 6 -22 C 3 -22.8 1 -22.8 -1 -22.2 L -.2 -23.4 C -2.6 -22.6 -4.4 -21.8 -6 -20.6 Z'],
      tr:['M -7.4 -14 C -7 -18 -3.6 -21 .6 -21.6','M 1 -18.2 C 3.6 -20.4 6.8 -20.6 9.4 -19.8'],tl:['M 4 -21.8 C 6.6 -22.6 9 -22 10.4 -22.8']});
   const meches=(E_,court_)=>{const y=E_*.55,w=Math.sin(t*3)*m*.5+v*.4,
       g1=court_?`C -9.6 -8 -9 -5.6 ${-9.6+w} -3.4 C -7.4 -3 -5.6 -4 -5 -5.4 C -4.6 -4.6 -4 -4 -3 -3.8 C -4.6 -7 -4.6 -10.6 -3.2 -13.6`
              :`C -9.4 -6 ${-7.6+w} ${-3+y*.4} ${-10+w} ${3+y} C ${-7.8+w} ${3.4+y} ${-6.2+w} ${2+y} ${-5.6+w} ${.4+y} C ${-5+w} ${2.4+y} ${-3.6+w} ${3.4+y} ${-2+w} ${3.4+y} C ${-4+w} ${y*.5} -5 -7 -3.2 -13.6`;
     crin(g,`M 2.4 -24.8 C -5 -26 -10.2 -20.6 -9.8 -13 ${g1} C -2 -16.8 .8 -18.4 2.4 -21.6 C 3.6 -19 5.8 -17.8 7.6 -16.8 C 8.4 -15.8 8.6 -14.2 9.6 -12.8 C 9.8 -13.8 10 -14.6 9.8 -15.6 C 11 -20.8 8.6 -25 2.4 -24.8 Z`,chev,
      {flux:'l',om:[`M 2.4 -21.6 C -2 -16 -7 -10 -5 ${y} L 1 ${y+6} L 1 -15 Z`,'M 2.4 -21.6 C 4 -19.4 7 -18.6 10.4 -15 L 10 -9 L 3 -15 Z'],
       lu:['M -8 -17.4 C -6 -22.6 -1.6 -24.2 2 -23.6 L -.4 -22.6 L .4 -21.6 C -2 -21.6 -3.4 -20.6 -4.4 -19.4 L -4.6 -20.8 C -6 -19.8 -7 -18.8 -8 -17.4 Z','M 3.6 -23.6 C 6.6 -23.4 8.6 -21.4 9.2 -18.8 C 7.4 -20.8 6 -21.6 4.6 -21.8 Z'],
       tr:[`M 1.6 -23.6 C -5 -20 -7.6 -13 -7.4 -6`,`M -5.6 -12 C -6.6 -6 -5.4 ${-1+y*.6} ${-7+w} ${1+y}`,'M 2.4 -23.4 C 5 -21 7.4 -20 9.4 -17'],tl:[`M -8.6 -12 C -8.8 -7 -7.8 ${-4+y*.5} -8.6 ${y*.8}`]})};
   if(afro)toison(g,[[-5.4,-18.6,3],[-2,-21.8,3.4],[2.8,-22.4,3.2],[6.6,-20.8,2.7],[8.6,-18,1.6],[1,-20,3]],chev,0,-19,11,true);
   else if(coif===15){toison(g,[[-7,-11,2],[-8,-15.4,2.8],[-6.4,-20,3.2],[-2.2,-23.2,3.4],[3,-23.8,3.2],[7.2,-21.6,2.7],[-3,-18.6,3],[1.6,-20.4,2.8]],chev,-.2,-17.5,9.6);
     toison(g,[[4.8,-19,2],[8,-18.6,1.9],[9,-15.8,1.2],[1.4,-19.6,2.2],[-2,-17.4,2]],chev,-.2,-17.5,9.6,true)}
   else if(coif===2)crin(g,'M -6.2 -9 C -8.6 -13 -8.8 -19 -4.6 -22.2 C -.6 -25 5.6 -24.6 8.4 -21.6 C 9.4 -20 9.4 -17.8 8.4 -16.2 C 6 -18.2 1.6 -18.4 -.8 -16.6 C -2 -15.4 -2 -12 -2.6 -9.8 L -3.8 -12.2 C -4.8 -13 -5.8 -12.6 -5.8 -11 Z',chev,
     {om:['M -10 -8 L -10 -18 C -6 -15 -4 -14 -1 -16.6 L -3 -8 Z'],lu:['M -4.6 -21 C -1 -23.6 3.6 -23.6 6.6 -22 L 4 -21.8 L 4.8 -21 C 1.6 -21.8 -1.6 -22 -4.6 -21 Z'],tr:['M -6 -18 C -3 -20.6 2 -21 7.6 -19.6'],tl:['M -2 -19.6 C 1 -21 4.4 -21 7 -20']});
   else if(coif===3)meches(0,true);
   else if(longs)meches(LH,false);
   else if(coif===14)crin(g,`M 2 -25 C -3 -27 -8.6 -23.6 -8.8 -19.6 C -12 -17.6 -11 -13.6 -9.4 -12 C -11.6 -9 -10.4 -5.4 ${-7.4+v*.3} -4.4 C -8 -6 -7.6 -6.8 -6.6 -7.4 C -5 -5.6 -3.4 -5.6 -2.4 -6.6 C -4.6 -8 -4.2 -10.6 -3 -12 C -1.6 -13.6 -2.4 -16 .4 -17.6 C 2 -18.6 2.4 -20 2.4 -21.4 C 3.6 -18.6 6 -19 7 -17 C 8 -15 7.4 -13.8 9.4 -13 C 10.8 -14.4 10 -16 10.6 -17.6 C 12.4 -20 10.2 -22.4 9 -22.6 C 8.6 -25 5 -26.4 2 -25 Z`,chev,
     {flux:'l',om:['M 2.4 -21.4 C -1 -17 -7 -15 -5 -6 L 0 -10 Z','M -12 -12 C -8 -13 -7 -10 -8 -7 L -12 -5 Z','M 2.4 -21.4 C 5 -19 9 -19 11 -14 L 6 -14 Z'],
      lu:['M -7.6 -19.6 C -5 -23.6 -1 -24.6 1.6 -23.6 C -2 -23 -3.6 -21.4 -4 -19.4 C -4.4 -21 -6 -21 -7.6 -19.6 Z','M 4 -24 C 7 -24 8.4 -22.4 8.4 -20.6 C 7 -22.4 5.6 -22.4 4 -24 Z'],
      tr:['M 1 -23.6 C -5 -21 -3 -17 -7.4 -15 C -10 -13 -7 -10 -8.6 -7','M -1 -19.6 C -4 -16 -2.6 -13 -5.4 -10','M 3.4 -23 C 7 -21 6 -19 9.4 -17']});
   else if(coif===18)crin(g,'M -6.6 -8.4 C -9 -11 -9.6 -15 -8.8 -18 C -7.6 -22 -4 -24 0 -23.6 C 0 -29 6 -32 11 -30 C 14 -28.8 15 -26 14 -23.4 C 13.4 -25 12.2 -25.6 11 -25.4 C 13 -22 11.4 -19 9.6 -18.4 C 9.6 -17 9.2 -16 8.6 -15.2 C 7 -17 4.8 -17.8 2.4 -17.2 C .4 -16.8 -1.2 -15.6 -1.6 -14 C -1.8 -12.4 -2 -11 -2.6 -9.4 L -3.8 -12.2 C -4.8 -13.2 -5.8 -12.6 -6 -11.2 Z',chev,
     {om:['M -11 -7 L -11 -17 C -8 -16 -6.6 -14 -5 -12.6 L -5 -7 Z','M 10 -18 C 6 -20 1 -19.6 -2 -15 C -1.6 -20 4 -23 12 -22 Z','M -8 -17 C -4 -21 2 -22 6 -25 C 8 -27 11 -26 11 -25.4 C 6 -23 3 -19 -6 -16 Z'],
      lu:['M 1.6 -25 C 3 -29.6 8 -30.6 11.6 -28.6 L 8 -28.8 L 9.4 -27.4 C 6 -28.4 3.6 -27.4 1.6 -25 Z','M -7 -19 C -5 -22 -2 -23 .6 -22.6 C -2 -21.8 -4.6 -20.8 -7 -19 Z'],
      tr:['M -7.4 -14 C -6 -20 0 -20 3 -25 C 5 -28 9 -28.6 12.4 -26','M -1 -18 C 3 -21 7 -22 11 -24.6'],tl:['M 3 -22.6 C 6 -25.6 9 -25.6 11 -27']});
   else if(coif===19){g.globalAlpha=.34;g.fillStyle=chev;g.fill(new Path2D('M -6.2 -9 C -8.6 -13 -8.8 -19 -4.6 -22 C 0 -24 6 -23 8.4 -20 C 9 -19 9 -17.8 8.4 -16.2 C 6 -18.2 1.6 -18.4 -.8 -16.6 C -2 -15.4 -2 -12 -2.6 -9.8 L -3.8 -12.2 C -4.8 -13 -5.8 -12.6 -5.8 -11 Z'));g.globalAlpha=1;
     crin(g,'M -8 -15 C -10 -18 -10 -21 -11 -22.6 C -9 -22.6 -8 -23 -7.6 -23.6 C -8 -26 -7.6 -27.6 -7 -29 C -5 -27.4 -3.6 -27 -3 -27 C -2.4 -29.6 -1 -31.4 .6 -32.4 C 1.4 -30 2.8 -29 3.6 -28.8 C 5 -30.4 7 -31.2 9 -31 C 8 -29 8 -27.4 8.4 -26.4 C 10 -26.6 11.4 -26 12.4 -24.8 C 10 -23.8 9.4 -22 9 -19.6 C 6 -21.8 1 -22.8 -2.6 -21.2 C -5.6 -19.8 -6.4 -17.6 -8 -15 Z',chev,
      {om:['M -12 -14 C -6 -23 3 -24.6 12 -21 L 12 -18 L -8 -12 Z'],lu:['M -6 -25 C -4 -24 -3 -25 -2 -27.4 C -1 -25 1 -25 2.4 -27 C 3 -25 5 -25.4 7 -28 C 6 -24 2 -23.6 -6 -22 Z'],tr:['M -7 -18 C -7 -22 -8 -23 -9.4 -22','M -3 -22 C -3 -25 -4 -26 -6 -27.6','M 1.6 -22.6 C 2 -26 1.6 -28 .8 -30','M 5.6 -22 C 6 -25 6.6 -27.6 8 -29.4']})}
   else if(coif===21)crin(g,'M -6.6 -8.4 C -8 -10 -9 -11 -11.4 -11 C -9.6 -12.6 -9.4 -14 -9.6 -15 C -11 -16 -12 -17 -12.6 -18.8 C -10.4 -18.6 -9.4 -19 -9 -20 C -9.6 -22 -9.6 -23.6 -9 -25 C -7 -23.6 -5.6 -23.6 -4.6 -24 C -3.6 -26.4 -2 -27.4 0 -28 C 0 -26.4 1 -25.4 2 -25.4 C 4 -27 6.6 -27.4 9.4 -26.6 C 8 -25.6 7.8 -24.6 8 -24 C 10.4 -23.6 12 -22 12.8 -19.8 C 11 -20.4 10 -20 9.6 -19.4 C 10.4 -17.6 10.2 -16 9.4 -14.6 C 8.8 -16.6 7.4 -17.4 6 -17.6 C 5.8 -16.4 5 -15 3.6 -14.4 C 3.8 -15.8 3.4 -16.8 2.6 -17.4 C .6 -16.8 -1 -15.6 -1.6 -13.6 C -1.8 -12.2 -2 -11 -2.6 -9.4 L -3.8 -12.2 C -4.8 -13.2 -5.8 -12.6 -6 -11.2 Z',chev,
     {om:['M -13 -7 L -13 -18 C -9 -17 -7 -14 -5 -12.6 L -5 -7 Z','M 12 -18 C 8 -20 2 -20 -2 -14.6 C -1 -20 4 -22.6 12 -21.4 Z'],lu:['M -6.6 -21.4 C -3 -25 2 -25.4 7 -24.4 L 3.6 -23.8 L 5 -22.4 C 1 -23.4 -3 -23 -6.6 -21.4 Z'],tr:['M -5 -15 C -7 -18 -8 -19 -11 -18.6','M -3 -19 C -5 -22 -6 -22.6 -8 -23.6','M 1 -20 C 0 -23 0 -25 .2 -26.6','M 4 -19.6 C 6 -22 8 -23 10.6 -22','M 2.6 -17.4 C 5 -19 8 -19 9.4 -17.4']});
   else if(coif===17){court()}
   else court();
   g.restore()}
  else if(!chap){g.globalAlpha=coif===1?.55:0;g.fillStyle=chev;g.fill(forme([[-6.4,-9],[-7.4,-15],[-5,-19.4],[1,-21.2],[6,-19],[8,-15.6],[3,-17],[-2,-15],[-3.6,-10]]));g.globalAlpha=1;if(coif===20)trait(g,clair(peau,.5),1,'M -2 -19.4 q 3.6 -1.4 7 .4')}
  if(chap){const tc=['','#d0402e','#b83434','#9a3a2a','#3a4a68','#8a6a40','#2a2e3a','#22242c','#d8cbaa','#e0bc70','#b83a44','#f2eee4','#f0bc30'][chap]||'#c8402e';
    const F=(p,c,o)=>piece(g,forme(p),c,o),bande=(p,w,c)=>piece(g,tube(p,p.map(()=>[w,w])),c,{trait:.45});
    const dome=(h,d)=>F([[-8,-14.6],[-7.6,-20],[-3.4,-h+1.2],[1,-h],[5.8,-h+1.8],[8.8,-19],[9.2,-15.4],[1,-17]],tc,{dedans:d});
    const coutures=()=>trait(g,sombre(tc,.32),.45,'M 1 -24 q -5 2 -6 8 M 1.4 -24 q 4 3 4.6 7.6');
    if(chap===1){dome(23.6,coutures);F([[6.4,-18],[13.6,-16.4],[14.8,-14.6],[8,-15]],sombre(tc,.14));bande([[-7.8,-15.2],[1,-17.4],[9,-16]],.9,sombre(tc,.2));rond(g,1,-23.6,1,.8,sombre(tc,.2))}
    else if(chap===2){dome(22.8,()=>{const al=hasard(3);for(let i=0;i<22;i++)rond(g,-8+al()*17,-23+al()*9,.55,.55,creme)});bande([[-8,-14.8],[1,-17.2],[9,-15.6]],1.3,sombre(tc,.12));F([[-7,-15.4],[-11.6-m*3,-12+Math.sin(t*7)*m],[-10,-9],[-8,-13]],tc)}
    else if(chap===3||chap===10){dome(25,()=>{for(let x=-7;x<9;x+=2)trait(g,sombre(tc,.3),.45,`M ${x} -16 Q ${x*.8} -22 ${x*.4} -25`)});bande([[-8,-15.4],[1,-17.8],[9.2,-16]],2,sombre(tc,.12));
      if(chap===10){const py=-26.4+E.r*.9;for(let i=0;i<10;i++)rond(g,1+Math.cos(i*.63)*2,py+Math.sin(i*.63)*2,1.5,1.5,i%2?creme:'#dcd4c4');rond(g,1,py,2,2,creme)}}
    else if(chap===4){F([[-10.4,-6],[-10.8,-18],[-6,-24.4],[2,-25],[8.4,-21.6],[10.4,-15],[8,-14.4],[5,-19.4],[-1,-20.4],[-5,-17],[-5.6,-9],[-4,-2]],veste,{dedans:()=>trait(g,sombre(veste,.35),.6,'M -8 -8 Q -10 -20 0 -23')});trait(g,sombre(veste,.3),1.3,'M 9.4 -15 Q 5 -21 -1 -20.4 Q -5.6 -18 -5.6 -9')}
    else if(chap===5){F([[-6.6,-16],[-5.8,-23.6],[-1,-25.4],[4,-23.6],[7.4,-24.2],[8.2,-16.6]],tc);bande([[-6.4,-17.6],[1,-19],[8,-18]],1.1,'#3a2418');F([[-12.4,-14],[-4,-17.6],[6,-18],[14.4,-15.4],[11,-14],[1,-15.4],[-9,-12.6]],sombre(tc,.06))}
    else if(chap===6){F([[-10.6,-15.4],[-9,-21.6],[-1,-24.4],[7.6,-22.6],[10.6,-18],[8.4,-15.6],[0,-17]],tc,{dedans:()=>trait(g,sombre(tc,.3),.5,'M -6 -21 q 6 -3 13 .4')});bande([[-8,-15.4],[1,-17.2],[9,-16]],.9,sombre(tc,.25));ligne(g,ENCRE,1.1,[[-.6,-24.2],[-1.2,-26.2]])}
    else if(chap===7){const k=new Path2D();k.addPath(forme([[-9,-3],[-9.6,-17],[-4,-23.6],[4,-23.6],[9.4,-17],[9,-8],[7,-2],[1,1.2],[-5,0]]));piece(g,k,tc,{dedans:()=>{for(let x=-8;x<10;x+=2.2)ligne(g,clair(tc,.12),.4,[[x,-24],[x,2]])}});
      F([[-1,-13.6],[4,-14],[9,-13],[8.4,-9],[3,-8.4],[-1.4,-9.4]],peau,{trait:.6});if(!o.cligne){oeil(1.6,-11,1.6);oeil(6,-11,1.2)}else{oeil(1.6,-11,1.6);oeil(6,-11,1.2)}}
    else if(chap===8){F([[-6.8,-17],[-5.6,-23],[1,-24.6],[7,-23],[8.6,-17.4]],tc);F([[-11.4,-13],[-6.8,-18.6],[1,-19.4],[9,-18.6],[13.6,-13.4],[1,-15.6]],tc,{dedans:()=>trait(g,sombre(tc,.25),.45,'M -9 -14 Q 1 -18 11.6 -14.2')})}
    else if(chap===9){F([[-6.6,-17],[-5,-23.4],[1,-25],[7,-23],[8.4,-17.4]],tc,{dedans:()=>{for(let i=-10;i<14;i+=1.7)ligne(g,sombre(tc,.22),.35,[[i,-27],[i+5,-15]])}});bande([[-6.4,-18],[1,-19.6],[8.4,-18.6]],1.1,'#b8404a');
      F([[-14,-14.6],[-6,-18],[2,-18.6],[10,-17.6],[16,-14.4],[10,-13.4],[1,-15.2],[-9,-13]],tc,{dedans:()=>{for(let i=-14;i<16;i+=1.8)ligne(g,sombre(tc,.25),.35,[[i,-19],[i+2,-13]])}})}
    else if(chap===11){F([[-9.6,-20.6],[-6,-24.8],[2,-25.8],[9,-23.6],[10.4,-20],[2,-20.6]],tc);F([[-8,-20.4],[1,-21.4],[9.4,-20],[9,-16],[1,-17.6],[-7.8,-15.6]],'#1f2c50');F([[6,-17],[13,-15.4],[13.6,-13.6],[7.6,-14.6]],'#16182a');ligne(g,'#e8c060',.8,[[-7.6,-17.4],[1,-19],[9,-17.6]]);rond(g,3,-19.6,1.5,1.5,'#e8c060')}
    else if(chap===12){F([[-8,-16.4],[-9,-26],[-4.4,-21.6],[0,-28],[4.4,-21.8],[9.4,-26.4],[9,-17],[1,-19.2]],tc,{dedans:()=>trait(g,clair(tc,.45),.6,'M -7 -18 Q 1 -21 8 -18.6')});for(const[x,y,c_]of[[-3,-19,'#d8405a'],[1.4,-19.8,'#3a8ad8'],[5.6,-19,'#3ab878']])rond(g,x,y,1.1,1.1,c_)}}
  g.restore()};

 const pan=(k)=>{const ch=E.ch[k],col=k?sombre(foulard,.3):foulard,p=tube(ch,ch.map((_,i)=>{const w=(k?2.3:2.9)*(1-i*.035)+.2*Math.sin(i*1.7+t*3)*m;return[w,w]}));
  piece(g,p,col,{dx:1,dedans:()=>{for(const i of[6,7]){const a=ch[i];rond(g,a[0],a[1],.8,3.4,sombre(creme,k?.3:0),Math.atan2(ch[i][1]-ch[i-1][1],ch[i][0]-ch[i-1][0]))}}});
  const a=ch[7],b=ch[8],an=Math.atan2(b[1]-a[1],b[0]-a[0]);for(let i=-2;i<=2;i++){const x=b[0]-Math.sin(an)*i*1.05,y=b[1]+Math.cos(an)*i*1.05;ligne(g,col,.55,[[x,y],[x+Math.cos(an+i*.12)*3,y+Math.sin(an+i*.12)*3]])}};
 const col_=()=>{if(!foulardOk)return;const x=cou[0],y=cou[1];
  piece(g,forme([[x-5.4,y-2.4],[x-.6,y-.4],[x+4.2,y-2.6],[x+6.2,y+.6],[x+3.8,y+3.6],[x-.6,y+4.6],[x-5.2,y+2.6]]),foulard,{dedans:()=>{trait(g,sombre(foulard,.35),.7,`M ${x-5} ${y} q 5 3.4 11 -.4 M ${x-4} ${y+2.4} q 4.6 2.4 8.6 0`);trait(g,clair(foulard,.35),.55,`M ${x-3} ${y-1} q 3 1.8 7 -.2`)}});
  piece(g,forme([[x-4.4,y+.2],[x-1.6,y+.6],[x-1.4,y+3.8],[x-3.8,y+4.4],[x-5.4,y+2.4]]),sombre(foulard,.08),{trait:.45})};

 if(o.seulBras){bras(0,false);return}
 bras(.5,true);jambe(B,true);jambe(A,false);if(foulardOk)pan(1);if(bas_==='jupe')jupe();torse();if(foulardOk){pan(0);col_()}else col2();tete();if(!o.sansBras)bras(0,false);
}
return{dessiner,longueur}})();
