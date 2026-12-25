/* Le dessin de la ville (vue de trois quarts). Ne se charge pas dans le jeu : il sert à produire assets/ville-*.webp et ville-plan.js. */
window.Peintre=()=>{
const W=1560,H=2600,S=2;const cv=document.createElement('canvas');cv.width=W*S;cv.height=H*S;const c=cv.getContext('2d');c.scale(S,S);
let n=7;const r=()=>{n+=1.37;const v=Math.sin(n*91.7+3.1)*43758.5453;return v-Math.floor(v)};
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const fonce=(a,t)=>mel(a,'#2a1430',t),clair=(a,t)=>mel(a,'#fff6d8',t);
const rond=(x,y,a,b,col,rot)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,rot||0,0,7);c.fill()};
const poly=(p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.closePath();c.fill()};
const bar=(x,y,w,h,col,ra)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,ra||0);c.fill()};
const ligne=(x0,y0,x1,y1,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};
const grad=(x0,y0,x1,y1,a,b)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,a);g.addColorStop(1,b);return g};
const lum=[];
const ombre=(pts)=>{poly(pts,'rgba(58,28,72,.26)')};
/* pavés irréguliers */
const paves=(x0,y0,x1,y1,cols,joint,t)=>{bar(x0,y0,x1-x0,y1-y0,joint);for(let y=y0;y<y1;y+=t*.72)for(let x=x0-r()*t;x<x1;){const w=t*(.7+r()*.7),col=cols[Math.floor(r()*cols.length)];bar(x+.6,y+.6+r()*.6,w-1.2,t*.72-1.4,col,2.6);ligne(x+2.4,y+1.8,x+w-3,y+1.8,'rgba(255,248,225,.45)',.8);if(r()<.035)rond(x+w*r(),y+t*.6,2.6,1.4,'rgba(100,130,60,.55)');x+=w}};
paves(0,0,W,H,['#e3c7a6','#d9bb9a','#e8d0b0','#d2b294','#dfc2a0'],'#b29478',13);
/* taches de lumière et d'usure */
for(let i=0;i<26;i++){const x=r()*W,y=r()*H,q=30+r()*70,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,i%2?'rgba(255,236,190,.22)':'rgba(120,70,60,.11)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-q,y-q,2*q,2*q)}

/* ---- une maison vue de trois quarts : façade, toit à quatre pans, ombre portée ---- */
const fenetre=(x,y,w,h,volet)=>{bar(x-1.6,y-2,w+3.2,h+3,'#fff1d6',1.5);bar(x,y,w,h,grad(x,y,x+w,y+h,'#31405e','#6e86a6'),1);ligne(x+w/2,y,x+w/2,y+h,'#fff1d6',.8);ligne(x,y+h*.4,x+w,y+h*.4,'#fff1d6',.8);
  for(const[a,s]of[[x-5.6,0],[x+w+1.6,1]]){bar(a,y-.5,4,h+1,volet,.8);for(let k=2;k<h;k+=2.6)ligne(a+.7,y+k,a+3.3,y+k,fonce(volet,.35),.6)}bar(x-2.5,y+h+1,w+5,2,'#e6cfa8',1);if(r()<.62)lum.push([x+w/2,y+h/2,w,h])};
const jardiniere=(x,y,w)=>{bar(x,y,w,3.6,'#a4583c',1);for(let k=1;k<w;k+=2.6){rond(x+k,y-.6-r()*1.6,2.1,1.8,'#4f8a46');if(r()<.55)rond(x+k,y-1.6-r()*1.4,1.3,1.2,['#e8486a','#ffd04a','#fff','#e86a3a'][Math.floor(r()*4)])}};
const toit=(x,y,w,d,col)=>{const h=d*.5,in_=Math.min(w*.26,d*.6),a=x-5,b=x+w+5;
  poly([[a,y+3],[b,y+3],[b-in_,y-h],[a+in_,y-h]],grad(x,y-h,x,y,clair(col,.16),col));
  poly([[a+in_,y-h],[b-in_,y-h],[b,y-d],[a,y-d]],grad(x,y-d,x,y-h,clair(col,.3),clair(col,.18)));
  poly([[a,y+3],[a+in_,y-h],[a,y-d]],clair(col,.1));poly([[b,y+3],[b-in_,y-h],[b,y-d]],fonce(col,.22));
  c.save();c.beginPath();c.rect(a,y-d,b-a,d+3);c.clip();for(let yy=y+3;yy>y-d;yy-=4.6)for(let xx=a+((yy/4.6|0)&1)*2.8;xx<b;xx+=5.6){c.strokeStyle='rgba(80,20,20,.2)';c.lineWidth=.9;c.beginPath();c.arc(xx,yy-3,2.8,.15,3);c.stroke()}c.restore();
  ligne(a+in_,y-h,b-in_,y-h,'#ffd0a0',2.4);for(const[p,q]of[[[a,y+3],[a+in_,y-h]],[[b,y+3],[b-in_,y-h]],[[a,y-d],[a+in_,y-h]],[[b,y-d],[b-in_,y-h]]])ligne(...p,...q,'rgba(255,210,170,.75)',1.6);
  bar(a,y+2,b-a,3.4,'#7a3a2c',1);ligne(a+1,y+2.6,b-1,y+2.6,'#e89a70',.8)};
const cheminee=(x,y)=>{poly([[x+7,y],[x+22,y+9],[x+18,y+13],[x+3,y+4]],'rgba(58,28,72,.25)');bar(x,y-12,7,14,'#e8d0ac');bar(x+4.6,y-12,2.4,14,'#b89878');bar(x-1.4,y-15,9.8,3.6,'#8a4a3a',1)};
const maison=(x,y,w,etages,d,mur,tc,volet,porte)=>{const hf=etages*23+6; /* y = pied de façade */
  bar(x,y-hf,w,hf,grad(x,y-hf,x,y,clair(mur,.14),mur));bar(x+w-7,y-hf,7,hf,fonce(mur,.14));
  for(let i=0;i<w*hf/70;i++)rond(x+r()*w,y-r()*hf,r()*2.4,r()*1.2,'rgba(150,80,50,.09)');
  bar(x,y-6,w,6,fonce(mur,.3));
  const nb=Math.max(1,Math.floor((w-6)/24)),pas=w/nb,p=Math.floor(r()*nb);
  for(let e=0;e<etages;e++)for(let i=0;i<nb;i++){const cx=x+pas*(i+.5),fy=y-hf+8+e*23;if(porte&&e===etages-1&&i===p){bar(cx-7.5,y-23,15,23,'#fff1d6',7);bar(cx-6,y-21.5,12,21.5,grad(cx-6,0,cx+6,0,volet,fonce(volet,.3)),6);ligne(cx,y-20,cx,y-2,fonce(volet,.45),.8);rond(cx+2.6,y-10,1,1,'#ffd870');bar(cx-9,y-2,18,3.4,'#cdb08c',1);continue}
    fenetre(cx-4.5,fy,9,13,volet);if(r()<.4)jardiniere(cx-7,fy+15,14)}
  toit(x,y-hf,w,d,tc);cheminee(x+w*(.6+r()*.2),y-hf-d*.6);bar(x,y-hf+5,w,3,'rgba(58,28,72,.22)')};
const auvent=(x,y,w,col)=>{ombre([[x+4,y+12],[x+w+10,y+12],[x+w+18,y+30],[x+14,y+30]]);const n=Math.round(w/11),p=w/n;for(let i=0;i<n;i++){const a=x+i*p,q=i%2?'#fdf3e0':col;poly([[a+4,y-4],[a+p+2,y-4],[a+p,y+13],[a,y+13]],grad(0,y-4,0,y+13,fonce(q,.14),clair(q,.12)));c.fillStyle=q;c.beginPath();c.arc(a+p/2,y+13,p/2,0,3.1416);c.fill();c.strokeStyle='rgba(90,40,30,.25)';c.lineWidth=.7;c.stroke()}ligne(x+3,y-4,x+w+3,y-4,'#5a3426',2)};
const enseigne=(cx,y,nom,col)=>{c.font='500 13px Oswald';const w=c.measureText(nom).width+24;bar(cx-w/2+3,y-9,w,21,'rgba(40,16,50,.3)',5);bar(cx-w/2,y-12,w,21,'#2b1c2c',5);c.strokeStyle='#e8b860';c.lineWidth=1.2;c.beginPath();c.roundRect(cx-w/2+2,y-10,w-4,17,3.5);c.stroke();c.fillStyle='#ffe9bc';c.textAlign='center';c.fillText(nom,cx,y+3.4)};
const boutique=(x,y,w,mur,tc,col,nom,type)=>{maison(x,y,w,2,52,mur,tc,col,false);
  /* le rez-de-chaussée devient une devanture */
  bar(x+6,y-27,w-12,27,'#4a2c28',3);const vit=(a,l)=>{bar(a,y-24,l,19,grad(a,y-24,a,y-5,'#ffd58a','#c8743c'),2);ligne(a+l/2,y-24,a+l/2,y-5,'#4a2c28',1.2);lum.push([a+l/2,y-14,l,19])};vit(x+11,(w-48)/2);vit(x+w-11-(w-48)/2,(w-48)/2);bar(x+w/2-9,y-25,18,25,'#6a3a28',2);bar(x+w/2-6,y-22,12,11,'#ffd890',2);rond(x+w/2+5,y-9,1.2,1.2,'#ffd870');lum.push([x+w/2,y-16,12,11]);
  auvent(x+2,y-31,w-4,col);enseigne(x+w/2,y-45,nom,col);
  if(type==='criee')for(let i=0;i<4;i++){const a=x+6+i*(w-12)/4,b=y+5;ombre([[a+4,b+4],[a+28,b+4],[a+31,b+17],[a+8,b+17]]);bar(a,b+5,24,11,'#8a5a34',2);bar(a,b,24,11,'#c8925c',2);bar(a+2,b+1,20,8,'#e8f4f8',1);for(let k=0;k<5;k++){const fx=a+5+r()*13,fy=b+3+r()*4,q=['#7a98b4','#e8705a','#98acc0'][(i+k)%3];rond(fx,fy,4.4,1.7,q,r()*.5-.25);poly([[fx-3,fy],[fx-6.5,fy-2],[fx-6.5,fy+2]],q)}}
  if(type==='momo'){for(let k=0;k<6;k++){const a=x+9+k*6;ligne(a+2,y+9,a+8,y-22,'#8a5a2c',2);ligne(a+8,y-22,a+8.6,y-25,'#e8486a',2)}bar(x+w-40,y+2,30,13,'#9a6a40',3);for(let k=0;k<4;k++)rond(x+w-34+k*6.4,y+3,3,3,['#e8486a','#ffd04a','#4a9ac0','#5ab070'][k])}
  /* la lanterne */
  ligne(x+w-3,y-36,x+w+5,y-36,'#2b1c2c',2);bar(x+w+1.5,y-35,7,10,'#ffd878',2);bar(x+w+1,y-37,8,3,'#2b1c2c',1);lum.push([x+w+5,y-30,7,10])};
const arbre=(x,y,q)=>{rond(x+q*.9,y+q*.35,q*1.25,q*.6,'rgba(58,28,72,.27)');bar(x-2.4,y-q*.7,4.8,q*.9,'#7a4a30',2);const t=['#2c5c3c','#3a7044','#4a8648','#6aa452','#92c060'];
  for(let k=0;k<5;k++)for(let i=0;i<(k<2?11:8);i++){const a=r()*6.28,d=Math.sqrt(r())*q*(1-k*.14);rond(x+Math.cos(a)*d-k*q*.07,y-q*1.15+Math.sin(a)*d*.8-k*q*.09,q*(.34-k*.035),q*(.3-k*.035),t[k])}
  for(let i=0;i<14;i++)rond(x-q*.6+r()*q,y-q*1.9+r()*q*.8,1,.8,'#c8e088')};
const cypres=(x,y,h)=>{rond(x+h*.3,y,h*.34,h*.1,'rgba(58,28,72,.27)');poly([[x,y-h],[x+h*.17,y-h*.5],[x+h*.13,y-3],[x-h*.13,y-3],[x-h*.17,y-h*.5]],'#24503a');poly([[x,y-h],[x-h*.17,y-h*.5],[x-h*.13,y-3],[x,y-3]],'#3c7048');for(let i=0;i<22;i++){const u=r();rond(x+(r()-.5)*h*.24*u,y-h+u*h*.9,1.8,3,'rgba(120,170,90,.45)')}};
const pot=(x,y)=>{rond(x+4,y+2,7,3.4,'rgba(58,28,72,.28)');poly([[x-5,y-7],[x+5,y-7],[x+3.6,y],[x-3.6,y]],'#c4683e');bar(x-6,y-9,12,3,'#e08a58',1);for(let i=0;i<10;i++)rond(x-5+r()*10,y-16+r()*8,3,2.6,'#4a8a46');for(let i=0;i<6;i++)rond(x-5+r()*10,y-17+r()*8,1.6,1.6,['#e8486a','#ffd04a','#fff'][i%3])};
const lampadaire=(x,y)=>{rond(x+9,y+2,11,3,'rgba(58,28,72,.26)');bar(x-3,y-4,6,5,'#2b2434',2);bar(x-1.3,y-34,2.6,32,'#3a3046');ligne(x-8,y-32,x+8,y-32,'#3a3046',1.6);for(const k of[-8,0,8]){const yy=k?y-31:y-40;bar(x+k-3,yy,6,8,'#ffe29a',2);bar(x+k-4,yy-2,8,2.6,'#2b2434',1);lum.push([x+k,yy+4,6,8])}};
/* un passant debout, vu de trois quarts */
const gens=(x,y,veste,chev,e,moi)=>{c.save();c.translate(x,y);c.scale(e||1,e||1);rond(6,1,10,3.6,'rgba(58,28,72,.3)');for(const[a,d]of[[-4.4,-1],[1,1]]){bar(a,-10,3.6,10+d,'#2c3654',1.5);bar(a-.3,-.8+d,4.4,2.6,'#2a1a14',1)}
  bar(-7,-23,14,14.5,grad(-7,0,7,0,clair(veste,.16),fonce(veste,.14)),5);ligne(-7.6,-20,-9,-11,veste,3.4);ligne(7.6,-20,9,-11,fonce(veste,.2),3.4);rond(-9,-10.4,1.8,1.8,'#e0aa82');rond(9,-10.4,1.8,1.8,'#c89470');
  if(moi)for(const q of[-19,-15.5,-12])ligne(-6,q,6,q,'rgba(250,244,232,.9)',1.2);rond(0,-28,5.6,5.8,'#e0aa82');rond(0,-30.6,6,4.2,chev);rond(-2,-31.6,2.4,1.6,clair(chev,.3));rond(-2,-27,.8,1,'#2a1a14');rond(2,-27,.8,1,'#2a1a14');c.restore()};
const fanions=(x0,y0,x1,y1,s)=>{const mx=(x0+x1)/2,my=(y0+y1)/2+(s||24);c.strokeStyle='#4a3038';c.lineWidth=.9;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.stroke();for(let k=1;k<14;k++){const u=k/14,x=(1-u)**2*x0+2*u*(1-u)*mx+u*u*x1,y=(1-u)**2*y0+2*u*(1-u)*my+u*u*y1;if(k%2){poly([[x-4,y],[x+4,y],[x+.6,y+10]],['#d0432f','#f8f0e0','#e8a830','#2c7a9c'][(k>>1)%4])}else{rond(x,y+4,2.6,3.4,'#ffcf6a');lum.push([x,y+4,5,7])}}};


const PAS=10,NX=W/PAS,NY=H/PAS,durs=new Uint8Array(NX*NY);
const bloc=(x,y,w,h,v)=>{for(let j=Math.max(0,Math.floor((y+4)/PAS));j<Math.min(NY,Math.ceil((y+h-4)/PAS));j++)for(let i=Math.max(0,Math.floor((x+4)/PAS));i<Math.min(NX,Math.ceil((x+w-4)/PAS));i++)durs[j*NX+i]=v===undefined?1:v};
const pris=[];const libre=(x,y,w,h)=>x>-30&&x+w<W+30&&!pris.some(z=>x<z[0]+z[2]&&x+w>z[0]&&y<z[1]+z[3]&&y+h>z[1]);const garder=(x,y,w,h)=>pris.push([x,y,w,h]);
const objets=[],ombres=[],lampes=[];const poser=(y,f)=>objets.push([y,f]);
/* ---- les rues ---- */
const bez=(p0,p1,p2,p3)=>Array.from({length:25},(_,i)=>{const u=i/24,v=1-u;return[0,1].map(k=>v*v*v*p0[k]+3*v*v*u*p1[k]+3*v*u*u*p2[k]+u*u*u*p3[k])});
const RUES=[
 [bez([780,480],[830,640],[730,860],[780,1110]),96],
 [bez([-20,830],[260,720],[430,930],[780,880]),62],[bez([780,880],[1100,830],[1300,960],[1580,840]),62],
 [bez([-20,1340],[240,1300],[360,1350],[560,1330]),80],[bez([1000,1330],[1200,1310],[1330,1370],[1580,1330]),80],
 [bez([260,840],[200,1080],[330,1300],[260,1720]),54],[bez([1300,890],[1370,1100],[1230,1400],[1300,1720]),54],
 [bez([780,1470],[790,1550],[770,1630],[780,1720]),110],
 [bez([-20,1660],[400,1630],[1100,1700],[1580,1660]),64],
 [bez([-20,1880],[420,1850],[1140,1900],[1580,1870]),60],
 [bez([260,1780],[330,1900],[200,2050],[260,2200]),56],[bez([780,1780],[780,1900],[780,2050],[780,2200]),100],[bez([1300,1780],[1240,1900],[1360,2050],[1300,2200]),56],
 [bez([-20,2190],[420,2170],[1140,2210],[1580,2190]),84]];
const chemin=(p)=>{const q=new Path2D();p.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));return q};
for(const[p,w]of RUES)for(let i=1;i<p.length;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],m=Math.ceil(Math.hypot(x1-x0,y1-y0)/12);for(let k=0;k<=m;k++)garder(x0+(x1-x0)*k/m-w/2,y0+(y1-y0)*k/m-w/2,w,w)}
/* ---- le sol ---- */
const motif=(cols,joint,t)=>{const m=document.createElement('canvas'),L=256;m.width=m.height=L*S;const g=m.getContext('2d');g.scale(S,S);g.fillStyle=joint;g.fillRect(0,0,L,L);const h=L/Math.round(L/(t*.72));
  for(let y=0;y<L;y+=h){let x=r()*t;const x0=x;while(x<x0+L-4){let w=t*(.7+r()*.7);if(x+w>x0+L-6)w=x0+L-x;const col=cols[Math.floor(r()*cols.length)],mo=r()<.035;for(const d of[0,-L]){g.fillStyle=col;g.beginPath();g.roundRect(x+d+.6,y+.8,w-1.2,h-1.5,2.6);g.fill();g.fillStyle='rgba(255,248,225,.4)';g.fillRect(x+d+2.4,y+1.6,w-5,.8);if(mo){g.fillStyle='rgba(100,130,60,.55)';g.fillRect(x+d+w*.3,y+h-2,5,2)}}x+=w}}
  const p=c.createPattern(m,'repeat');p.setTransform(new DOMMatrix([1/S,0,0,1/S,0,0]));return p};
const PAVE=motif(['#e3c7a6','#d9bb9a','#e8d0b0','#d2b294','#dfc2a0'],'#b29478',13),DALLE=motif(['#f0dcb8','#ebd4ae','#f4e2c0'],'#cdb08c',24),HERBE=()=>{};
c.fillStyle=PAVE;c.fillRect(0,0,W,H);
for(let i=0;i<190;i++){const x=r()*W,y=r()*H,q=30+r()*90,g=c.createRadialGradient(x,y,0,x,y,q);g.addColorStop(0,i%2?'rgba(255,236,190,.22)':'rgba(120,70,60,.11)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-q,y-q,2*q,2*q)}
c.lineJoin='round';c.lineCap='butt';for(const[p,w]of RUES){c.strokeStyle='#a98a70';c.lineWidth=w+7;c.stroke(chemin(p))}for(const[p,w]of RUES){c.strokeStyle=DALLE;c.lineWidth=w;c.stroke(chemin(p))}
/* escaliers de la grande rue */
c.save();c.beginPath();c.rect(680,480,200,400);c.clip();c.strokeStyle='#e6cea6';c.lineWidth=92;c.stroke(chemin(RUES[0][0]));c.setLineDash([4,13]);c.strokeStyle='rgba(150,105,75,.45)';c.stroke(chemin(RUES[0][0]));c.setLineDash([]);c.restore();

/* ---- la colline ---- */
const col=new Path2D();col.moveTo(-10,-10);col.lineTo(W+10,-10);col.lineTo(W+10,455);col.bezierCurveTo(1200,500,1000,400,880,440);col.lineTo(680,440);col.bezierCurveTo(520,400,300,500,-10,455);col.closePath();
c.fillStyle=grad(0,0,0,470,'#86a355','#9db662');c.fill(col);c.save();c.clip(col);for(let i=0;i<5200;i++){const x=r()*W,y=r()*470;rond(x,y,2+r()*10,1.4+r()*5,['rgba(185,210,110,.4)','rgba(80,118,55,.34)','rgba(200,180,110,.25)'][i%3])}for(let i=0;i<420;i++){const x=r()*W,y=r()*450;rond(x,y,1.5,1.5,['#fff6e0','#ffd04a','#e8688a'][i%3])}c.restore();
bez([780,470],[760,420],[800,370],[780,330]).forEach(([x,y],i)=>{if(i%2===0){bar(x-52,y-6,104,11,'#f0dcb4',2);bar(x-52,y+5,104,4,'#a8886c')}});
rond(780,318,190,56,'rgba(58,28,72,.2)');rond(780,310,190,56,'#e9d3ae');rond(780,310,150,42,DALLE);
garder(-40,0,W+80,500);bloc(0,0,W,470);bloc(720,300,120,180,0);bloc(620,290,320,60,0);

/* la cathédrale, vue de trois quarts */
const coupole=(x,y,q)=>{bar(x-q*.95,y-q*.55,q*1.9,q*.6,grad(x-q,0,x+q,0,'#f8e8c6','#c8ac8c'),3);for(let k=-q*.72;k<q*.7;k+=q*.28){bar(x+k,y-q*.44,q*.13,q*.34,'#4a3a58',q*.07);lum.push([x+k+q*.065,y-q*.27,q*.13,q*.34])}bar(x-q,y-q*.62,q*2,q*.1,'#fff2d4',2);
  c.fillStyle=grad(x-q,y-q,x+q,y,'#5aa0c0','#245470');c.beginPath();c.moveTo(x-q*.9,y-q*.6);c.bezierCurveTo(x-q,y-q*1.7,x-q*.3,y-q*1.95,x,y-q*1.98);c.bezierCurveTo(x+q*.3,y-q*1.95,x+q,y-q*1.7,x+q*.9,y-q*.6);c.fill();
  for(let k=-3;k<=3;k++){c.strokeStyle=k<0?'rgba(220,250,255,.55)':'rgba(20,50,80,.35)';c.lineWidth=1.6;c.beginPath();c.moveTo(x,y-q*1.97);c.quadraticCurveTo(x+k*q*.34,y-q*1.5,x+k*q*.29,y-q*.6);c.stroke()}
  bar(x-q*.13,y-q*2.22,q*.26,q*.28,'#f8e8c6',2);rond(x,y-q*2.28,q*.17,q*.12,'#e8b840');ligne(x,y-q*2.38,x,y-q*2.56,'#e8b840',2);ligne(x-4,y-q*2.49,x+4,y-q*2.49,'#e8b840',2)};
const tour=(x,y,h)=>{bar(x-24,y-h,48,h,grad(x-24,0,x+24,0,'#f8e6c0','#cfae8c'),2);for(const u of[.3,.56]){bar(x-24,y-h*u-22,48,4,'#fff2d4',1);fenetre(x-6,y-h*u-4,12,22,'#3f6a78')}rond(x,y-h*.84,12,12,'#8a5a48');rond(x,y-h*.84,10,10,'#fff6e0');ligne(x,y-h*.84,x,y-h*.84-7,'#3a2a30',1.6);ligne(x,y-h*.84,x+6,y-h*.84,'#3a2a30',1.6);
  poly([[x-30,y-h],[x,y-h-58],[x,y-h+8]],'#d8704a');poly([[x,y-h-58],[x+30,y-h],[x,y-h+8]],'#9c4434');rond(x,y-h-60,4,4,'#e8b840')};
ombres.push(()=>ombre([[900,290],[1020,330],[1010,372],[760,350],[780,290]]));
poser(292,()=>{tour(648,292,150);tour(912,292,150);coupole(690,215,34);coupole(870,215,34);bar(672,180,216,112,grad(0,180,0,292,'#fbebc8','#e6cca0'),2);bar(668,172,224,12,'#fff2d4',2);coupole(780,176,68);
  poly([[706,212],[780,176],[854,212]],'#f8e6c0');ligne(706,212,780,176,'#fff6dc',4);ligne(780,176,854,212,'#d0b290',4);bar(706,212,148,8,'#fff2d4');rond(780,199,9,9,'#4a6a98');
  for(let k=714;k<=846;k+=22){bar(k-4,220,8,62,grad(k-4,0,k+4,0,'#fff6dc','#c8ac8c'),2);bar(k-6,218,12,5,'#fff2d4')}
  bar(764,240,32,52,'#fff2d4',16);bar(767,244,26,48,'#5a3428',13);ligne(780,250,780,290,'#3a2018',1.4);lum.push([780,256,18,20]);for(let i=0;i<4;i++){bar(664-i*5,290+i*7,232+i*10,7,i%2?'#e2c8a0':'#f4e0ba',1)}});
/* moulin et observatoire */
const moulin=(x,y)=>{poser(y,()=>{poly([[x-30,y],[x+30,y],[x+22,y-70],[x-22,y-70]],grad(x-30,0,x+30,0,'#faead0','#c4a890'));bar(x-7,y-24,14,24,'#6a3a28',7);fenetre(x-4,y-54,8,11,'#3f7a5a');poly([[x-28,y-68],[x,y-104],[x+28,y-68]],'#b4503a');poly([[x,y-104],[x+28,y-68],[x,y-64]],'#8c3a2c');
  c.save();c.translate(x,y-76);for(let k=0;k<4;k++){c.save();c.rotate(k*1.5708+.45);ligne(0,0,72,0,'#6a4228',3.4);bar(20,2,50,15,'rgba(252,244,226,.95)',1);for(let q=26;q<70;q+=9)ligne(q,2,q,17,'#c0a080',1);ligne(20,9,70,9,'#c0a080',1);c.restore()}c.restore();rond(x,y-76,5,5,'#4a3022')})};
ombres.push(()=>{rond(190,262,60,20,'rgba(40,40,60,.28)');rond(1360,262,76,22,'rgba(40,40,60,.28)')});
moulin(160,256);poser(256,()=>{bar(1290,196,108,60,grad(1290,0,1398,0,'#faead0','#c8ac8c'),3);for(let k=1302;k<1390;k+=20)fenetre(k,214,8,20,'#3a5a8c');coupole(1344,200,38)});
/* remparts et tours */
const mur=(x0,x1,y0,y1)=>{const m=Math.ceil(Math.abs(x1-x0)/26);for(let i=0;i<m;i++){const x=x0+(x1-x0)*i/m,u=(i+.5)/m,y=y0+(y1-y0)*u+Math.sin(u*3.14)*(y0>y1?-12:12);poser(y,()=>{const w=(x1-x0)/m+1;bar(x,y-30,w,34,grad(0,y-30,0,y+4,'#ead6b0','#b89c80'));for(let k=0;k<3;k++)ligne(x,y-20+k*9,x+w,y-20+k*9,'rgba(120,90,70,.3)',.8);ligne(x+w*(i%2?.3:.7),y-20,x+w*(i%2?.3:.7),y-11,'rgba(120,90,70,.35)',.8);bar(x,y-36,w,7,'#fbebc8');bar(x+3,y-44,w*.5,9,'#f4e0ba',1)});ombres.push(()=>{const w=(x1-x0)/m+1;ombre([[x,y],[x+w,y],[x+w+16,y+17],[x+16,y+17]])})}};
mur(-20,700,455,440);mur(860,1580,440,455);
const tourR=(x,y,h)=>{ombres.push(()=>rond(x+22,y+10,40,17,'rgba(58,28,72,.3)'));poser(y+6,()=>{bar(x-24,y-h,48,h,grad(x-24,0,x+24,0,'#f8e6c0','#a88c74'));rond(x,y,24,9,'#a88c74');for(let k=14;k<h-6;k+=14)ligne(x-24,y-k,x+24,y-k,'rgba(120,90,70,.28)',.8);fenetre(x-4,y-h*.62,8,14,'#4a5a6a');rond(x,y-h,29,12,'#fbebc8');rond(x,y-h,21,8,'#c4a688');for(let k=0;k<8;k++)bar(x+Math.cos(k*.785)*26-4,y-h+Math.sin(k*.785)*10-9,8,10,'#f4e0ba',1.5);ligne(x,y-h-2,x,y-h-40,'#5a4038',2);poly([[x+1,y-h-40],[x+22,y-h-34],[x+1,y-h-27]],'#c83c2e')})};
for(const[x,y]of[[30,452],[360,458],[676,444],[884,444],[1200,458],[1530,452]])tourR(x,y,64);
/* la végétation de la colline */
const arbreO=(x,y,q)=>{ombres.push(()=>rond(x+q*.9,y+q*.35,q*1.25,q*.6,'rgba(58,28,72,.27)'));poser(y,()=>{const t=['#2c5c3c','#3a7044','#4a8648','#6aa452','#92c060'];bar(x-2.4,y-q*.7,4.8,q*.9,'#7a4a30',2);for(let k=0;k<5;k++)for(let i=0;i<(k<2?11:8);i++){const a=r()*6.28,d=Math.sqrt(r())*q*(1-k*.14);rond(x+Math.cos(a)*d-k*q*.07,y-q*1.15+Math.sin(a)*d*.8-k*q*.09,q*(.34-k*.035),q*(.3-k*.035),t[k])}for(let i=0;i<12;i++)rond(x-q*.6+r()*q,y-q*1.9+r()*q*.8,1,.8,'#c8e088')})};
for(let i=0;i<260;i++){const x=r()*W,y=30+r()*370;if((x>560&&x<1000&&y<400)||(x>90&&x<250&&y<300)||(x>1270&&x<1420&&y<300)||(x>730&&x<830))continue;if(r()<.45)poser(y,()=>cypres(x,y,34+r()*24));else arbreO(x,y,13+r()*11)}
for(const x of[716,844])for(let y=350;y<=440;y+=30)poser(y,()=>cypres(x+(x<780?-6:6),y,30));

/* ---- les grands lieux ---- */
const PX=780,PY=1290,PRX=250,PRY=168;garder(PX-PRX,PY-PRY,PRX*2,PRY*2);
const PORTES=[];
const commerce=(x,y,w,mur_,tc,col_,nom,type,id,lib)=>{const hf=52,d=58;garder(x-w/2-14,y-hf-d-10,w+28,hf+d+62);bloc(x-w/2-4,y-hf-d+10,w+8,hf+d-12);
  ombres.push(()=>ombre([[x+w/2,y-hf],[x+w/2+30,y-hf+24],[x+w/2+30,y+18],[x-w/2+12,y+18],[x-w/2,y],[x+w/2,y]]));
  poser(y,()=>{boutique(x-w/2,y,w,mur_,tc,col_,nom,type==='bar'||type==='aqua'?'':type);
    if(type==='aqua'){bar(x-w/2+12,y-25,w*.36,21,'#123c58',3);bar(x-w/2+14,y-23,w*.36-4,17,grad(0,y-23,0,y-6,'#4ad0e0','#1a80a8'),2);for(let k=0;k<6;k++){const a=x-w/2+18+r()*(w*.36-14),b=y-20+r()*12,q=['#ffb040','#ff7a5a','#fff'][k%3];rond(a,b,3.6,1.6,q);poly([[a-3,b],[a-6,b-2],[a-6,b+2]],q)}lum.push([x-w*.3,y-15,w*.34,16])}});
  if(type==='bar')for(const[dx,dy,q]of[[-w/2-36,14,'#a8325a'],[-w/2-2,46,'#e8a830'],[w/2+34,22,'#22786a']]){const a=x+dx,b=y+dy;garder(a-28,b-40,56,52);bloc(a-12,b-10,24,14);poser(b,()=>{rond(a+13,b+5,22,9,'rgba(58,28,72,.26)');for(const k of[-1,1]){bar(a+k*16-4,b-4,8,4,'#8a5a3a',2);ligne(a+k*16,b,a+k*16,b+4,'#5a3a2a',1.6)}rond(a,b-6,11,4.4,'#f6ecd8');ligne(a,b-4,a,b+3,'#5a3a2a',2);ligne(a,b-8,a,b-24,'#5a3a2a',1.6);for(let k=0;k<10;k++){const t=k*.628,u=t+.628;poly([[a,b-36],[a+Math.cos(t)*22,b-23+Math.sin(t)*9],[a+Math.cos(u)*22,b-23+Math.sin(u)*9]],k%2?'#fdf3e0':(Math.sin(t)<0?fonce(q,.12):q))}rond(a,b-36,2,2,'#e8b840')})}
  PORTES.push({id,nom:nom+' · '+lib,court:lib,x,y:y+34,et:[x,y-hf-d-8]})};
commerce(590,1122,170,'#f6e2b8','#c4583a','#c83c2e','LA CRIÉE','criee','criee','VENDRE');
commerce(970,1122,162,'#e2eede','#b8583c','#22786a','CHEZ MOMO','momo','momo','MATÉRIEL');
commerce(470,1530,150,'#efb4a0','#a4503c','#8a2e48','LE BAR','bar','bar','MISSIONS');
commerce(1092,1530,162,'#cfe4ea','#b4503a','#1c5a7a','AQUARIUM','aqua','aqua','POISSONS');
/* la mosaïque */
rond(PX,PY+6,PRX,PRY,'rgba(90,50,60,.3)');rond(PX,PY,PRX,PRY,'#e9d3ae');
const anneau=(a,b,col_,w)=>{c.strokeStyle=col_;c.lineWidth=w;c.beginPath();c.ellipse(PX,PY,a,b,0,0,7);c.stroke()};
for(let k=0;k<7;k++){const a=242-k*24,b=162-k*16,nb=92-k*10;for(let i=0;i<nb;i++){const t0=i/nb*6.283,t1=(i+.86)/nb*6.283,q=(t,m)=>[PX+Math.cos(t)*(a-m),PY+Math.sin(t)*(b-m*.66)];poly([q(t0,1),q(t1,1),q(t1,21),q(t0,21)],k%2?['#d39a74','#c88c68','#daa882'][i%3]:['#efdcb8','#e6cfa6','#f4e4c2'][i%3])}}
for(let i=0;i<8;i++){const a=i*.785,l=i%2?.6:.94,R=[PX+Math.cos(a)*240*l,PY+Math.sin(a)*160*l];poly([R,[PX+Math.cos(a+.2)*92,PY+Math.sin(a+.2)*61],[PX,PY]],'#3c6c86');poly([R,[PX+Math.cos(a-.2)*92,PY+Math.sin(a-.2)*61],[PX,PY]],'#f4e6c4')}
anneau(245,164,'#8a5a48',3.4);anneau(249,167,'#f8ecd0',2.4);
/* la fontaine */
ombres.push(()=>rond(PX+22,PY+20,100,50,'rgba(58,28,72,.28)'));bloc(PX-90,PY-52,180,104);
poser(PY+36,()=>{rond(PX,PY+12,92,52,'#b49a84');bar(PX-92,PY-4,184,16,'#cbb298');rond(PX,PY-4,92,52,'#f6e8cc');rond(PX,PY-3,79,43,'#8a7468');rond(PX,PY-1,77,41,grad(PX,PY-42,PX,PY+40,'#2a86a8','#5cd0d4'));
  for(let k=-4;k<=4;k++)ligne(PX+k*20,PY+30-Math.abs(k)*3,PX+k*20,PY+42-Math.abs(k)*5,'rgba(120,90,80,.35)',1.2);for(let i=0;i<36;i++){const a=r()*6.28,d=.3+r()*.65;rond(PX+Math.cos(a)*72*d,PY-1+Math.sin(a)*38*d,2+r()*4,.8,'rgba(230,255,255,.6)')}
  bar(PX-11,PY-48,22,48,grad(PX-11,0,PX+11,0,'#fdf2da','#b89c84'),4);rond(PX,PY-42,39,16,'#b49a84');rond(PX,PY-46,39,16,'#f6e8cc');rond(PX,PY-46,32,12,'#4ab8c8');bar(PX-6,PY-80,12,36,grad(PX-6,0,PX+6,0,'#fdf2da','#b89c84'),3);rond(PX,PY-78,18,7,'#f6e8cc');rond(PX,PY-79,13,5,'#4ab8c8');
  c.save();c.translate(PX,PY-100);c.rotate(-1.15);rond(0,0,18,8,'#d89a28');rond(1,-2,13,4,'#ffd864');poly([[-14,0],[-28,-10],[-24,0],[-28,10]],'#e8ac34');poly([[-2,-6],[6,-15],[8,-5]],'#e8ac34');rond(10,-1,1.6,1.6,'#4a2a10');c.restore();
  for(const[y0,y1,x]of[[PY-78,PY-48,29],[PY-48,PY-5,56]])for(const k of[-1,1]){c.strokeStyle='rgba(225,252,255,.9)';c.lineWidth=2.4;c.beginPath();c.moveTo(PX+k*12,y0);c.quadraticCurveTo(PX+k*x,y0-12,PX+k*(x+5),y1);c.stroke();rond(PX+k*(x+5),y1+1,7,2.8,'rgba(235,255,255,.75)')}
  c.strokeStyle='rgba(225,252,255,.9)';c.lineWidth=1.8;for(const k of[-1,1]){c.beginPath();c.moveTo(PX+11,PY-112);c.quadraticCurveTo(PX+11+k*24,PY-132,PX+11+k*32,PY-84);c.stroke()}});
const lampe=(x,y)=>{lampes.push([x,y-34]);bloc(x-5,y-8,10,10);ombres.push(()=>rond(x+9,y+2,11,3,'rgba(58,28,72,.26)'));poser(y,()=>lampadaire(x,y))};
const bancO=(x,y)=>{bloc(x-17,y-8,34,12);poser(y+6,()=>{bar(x-13,y+2,32,6,'rgba(58,28,72,.25)',2);bar(x-17,y-10,34,5,'#a86a40',2);bar(x-17,y-3,34,6,'#c08050',2);ligne(x-14,y+3,x-14,y+8,'#3a2a30',2);ligne(x+14,y+3,x+14,y+8,'#3a2a30',2)})};
const arbreB=(x,y,q)=>{bloc(x-8,y-12,16,16);garder(x-q,y-q*2,q*2,q*2+6);arbreO(x,y,q)};
for(const[x,y]of[[560,1190],[1000,1190],[545,1420],[1015,1420]])arbreB(x,y,27);
for(const[x,y]of[[590,1240],[970,1240],[588,1370],[972,1370]])bancO(x,y);
for(const[x,y]of[[660,1150],[900,1150],[660,1455],[900,1455],[520,1310],[1040,1310]])lampe(x,y);
/* l'arche sur la grande rue */
bloc(700,940,40,70);bloc(822,940,40,70);garder(690,880,180,140);
poser(1008,()=>{const x=780,y=968;bar(x-82,y-52,164,50,grad(0,y-52,0,y-2,'#f4dfb6','#e2c498'));c.fillStyle='rgba(58,28,72,.3)';c.beginPath();c.moveTo(x-46,y-2);c.quadraticCurveTo(x,y-28,x+46,y-2);c.lineTo(x+46,y+10);c.quadraticCurveTo(x,y-14,x-46,y+10);c.fill();c.fillStyle='#d8b890';c.beginPath();c.moveTo(x-50,y-2);c.quadraticCurveTo(x,y-36,x+50,y-2);c.lineTo(x+44,y-2);c.quadraticCurveTo(x,y-28,x-44,y-2);c.fill();bar(x-82,y-2,34,40,'#e8cda4');bar(x+48,y-2,34,40,'#cfae88');fenetre(x-71,y+8,10,16,'#3f7a5a');fenetre(x+60,y+8,10,16,'#3f7a5a');toit(x-78,y-52,156,40,'#c8603c');for(const k of[-52,-4,44]){fenetre(x+k,y-40,9,13,'#3f7a5a');jardiniere(x+k-3,y-25,16)}});
/* ---- le canal ---- */
const bord=(y,a)=>{const p=[];for(let x=-10;x<=W+20;x+=20)p.push([x,y+Math.sin(x/110+a)*8]);return p};
const h0=bord(1728,0),h1=bord(1800,.5);
poly([...h0,...h1.slice().reverse()],grad(0,1725,0,1805,'#14607e','#35b4bc'));
for(let i=1;i<h0.length;i++){const[a,b]=h0[i-1],[d,e]=h0[i];poly([[a,b],[d,e],[d,e+13],[a,b+13]],i%2?'#a08a7c':'#94806f');poly([[a,b+13],[d,e+13],[d,e+19],[a,b+19]],'rgba(6,40,60,.45)');ligne(a,b,d,e,'#f8e8c8',5)}
for(let i=1;i<h1.length;i++){const[a,b]=h1[i-1],[d,e]=h1[i];ligne(a,b,d,e,'#f8e8c8',6)}
for(let i=0;i<190;i++){const x=r()*W,y=1754+r()*40,l=3+r()*11;ligne(x,y,x+l,y,'rgba(220,252,255,.45)',1)}
garder(0,1716,W,100);bloc(0,1722,W,82);
const barque=(x,y,col_,a,e)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(e||1,e||1);rond(3,5,34,11,'rgba(4,30,50,.35)');poly([[-33,-4],[-24,-11],[22,-11],[34,-3],[22,7],[-24,7]],'#f6f0e2');poly([[-30,-4],[-22,-8],[20,-8],[29,-3],[20,3],[-22,3]],col_);poly([[-25,-4],[-20,-6],[18,-6],[23,-3],[18,1],[-20,1]],'#b88258');for(const q of[-9,8])bar(q,-7,4,9,'#8a5634');c.restore()};
const TEINTES=['#c8402e','#2c6a9c','#e8b840','#3f7d5a','#8a3a5c','#24486a'];
for(const x of[80,420,610,980,1130,1470])barque(x,1772+Math.sin(x)*6,TEINTES[Math.floor(r()*6)],r()*.2-.1);
const pont=(cx,w)=>{const x=cx-w/2;bloc(x+4,1710,w-8,104,0);poly([[x+w,1724],[x+w+28,1740],[x+w+28,1800],[x+w,1816]],'rgba(6,30,50,.35)');bar(x,1712,w,104,grad(x,0,x+w,0,'#efd9b2','#dcc096'),3);for(let y=1718;y<1812;y+=8){const u=1-Math.abs(y-1764)/52;ligne(x+6,y,x+w-6,y,`rgba(120,80,55,${.25+u*.15})`,1.4)}
  for(const k of[x,x+w-7]){bar(k+2,1710,7,110,'rgba(58,28,72,.25)',3);bar(k,1704,7,110,'#d8bc92',3);for(let y=1708;y<1808;y+=15)bar(k-1,y,9,8,'#f8ead0',2);for(const y of[1704,1812]){rond(k+3.5,y,6,6,'#f8ead0');rond(k+3.5,y-3,3.4,3.4,'#e8b840')}}};
pont(260,66);pont(780,112);pont(1300,66);
/* ---- le marché couvert et les étals ---- */
const etal=(x,y,col_)=>{bloc(x-24,y-20,48,24);ombres.push(()=>ombre([[x+24,y-20],[x+40,y-6],[x+40,y+10],[x-10,y+10],[x-22,y],[x+24,y]]));poser(y,()=>{bar(x-22,y-14,44,14,'#8a5a34',2);bar(x-22,y-18,44,8,'#c8925c',1);for(let k=0;k<6;k++){const q=['#7a98b4','#e8705a','#f0b040','#5ab070','#e8486a'][Math.floor(r()*5)];rond(x-17+k*7,y-15,3.6,2.4,q)}for(const k of[-21,19])bar(x+k,y-40,2.4,38,'#6a4028');for(let k=0;k<6;k++){const a=x-27+k*9,q=k%2?'#fdf3e0':col_;poly([[a+3,y-50],[a+12,y-50],[a+10,y-36],[a,y-36]],q);rond(a+5,y-36,5,3,q)}ligne(x-24,y-50,x+30,y-50,'#5a3426',2)})};
const halle=(x,y,w)=>{garder(x-w/2-10,y-130,w+20,160);bloc(x-w/2,y-110,w,112);ombres.push(()=>ombre([[x+w/2,y-44],[x+w/2+34,y-18],[x+w/2+34,y+18],[x-w/2+16,y+18],[x-w/2,y],[x+w/2,y]]));poser(y,()=>{bar(x-w/2,y-46,w,46,'#4a2c28');for(let k=x-w/2+14;k<x+w/2-20;k+=40){bar(k,y-30,26,22,'#ffd58a',2);lum.push([k+13,y-19,26,22]);for(let q=0;q<3;q++)rond(k+5+q*8,y-9,4,3,['#e8705a','#5ab070','#f0b040'][q])}for(let k=x-w/2;k<=x+w/2-6;k+=40){bar(k,y-46,8,46,grad(k,0,k+8,0,'#f8e6c0','#b89c80'));bar(k-2,y-48,12,5,'#fff2d4')}bar(x-w/2-4,y-52,w+8,8,'#fff2d4',2);toit(x-w/2,y-52,w,66,'#b4503a');bar(x-52,y-112,104,20,'#2b1c2c',5);c.fillStyle='#ffe9bc';c.font='500 13px Oswald';c.textAlign='center';c.fillText('LE MARCHÉ',x,y-98)})};
halle(520,2045,260);halle(1040,2045,260);
for(const[x,y,k]of[[420,2125,0],[480,2125,1],[540,2125,2],[600,2125,3],[960,2125,0],[1020,2125,1],[1080,2125,2],[1140,2125,3],[640,1975,1],[920,1975,2],[400,1975,0],[1160,1975,3],[380,2070,3],[1190,2070,0]])etal(x,y,['#c83c2e','#22786a','#e8a830','#3a5a8c'][k]);
/* petites places et jardins */
const jardin=(x,y,w,h)=>{garder(x-6,y-30,w+12,h+40);bloc(x,y,w,h);rond(x+w/2+8,y+h/2+10,w/2,h/2,'rgba(58,28,72,.14)');bar(x,y,w,h,'#ecd8b2',18);bar(x+6,y+6,w-12,h-12,'#8fae5c',14);for(let i=0;i<w*h/90;i++)rond(x+12+r()*(w-24),y+12+r()*(h-24),2+r()*8,1.4+r()*5,['rgba(185,210,110,.45)','rgba(80,118,55,.4)'][i%2]);for(let i=0;i<w*h/240;i++)rond(x+12+r()*(w-24),y+12+r()*(h-24),2,2,['#e8486a','#ffd04a','#fff'][i%3]);for(let i=0;i<w*h/2600;i++)arbreO(x+24+r()*(w-48),y+34+r()*(h-46),13+r()*8)};
jardin(40,950,150,110);jardin(1370,1040,150,120);jardin(620,620,100,100);jardin(850,690,100,90);jardin(50,1450,130,100);jardin(1390,1500,130,90);
/* ---- le quai, le phare, les pontons ---- */
const QUAI=[[-10,-10],[1570,-10],[1570,2262],[1360,2270],[1180,2250],[1130,2340],[1000,2370],[560,2370],[430,2340],[380,2250],[180,2270],[-10,2250]];
const mer2=new Path2D();mer2.moveTo(-10,2250);for(const p of QUAI.slice(2).reverse().slice(1))mer2.lineTo(...p);mer2.lineTo(1570,2262);mer2.lineTo(1570,2610);mer2.lineTo(-10,2610);mer2.closePath();
c.fillStyle=grad(0,2250,0,2600,'#2a9cae','#135a82');c.fill(mer2);c.save();c.clip(mer2);for(let i=0;i<900;i++){const x=r()*W,y=2250+r()*350,l=4+r()*16;ligne(x,y,x+l,y,`rgba(225,252,255,${.12+r()*.3})`,1.1)}c.restore();
for(let i=3;i<QUAI.length;i++){const[a,b]=QUAI[i-1],[d,e]=QUAI[i];poly([[a,b],[d,e],[d,e+16],[a,b+16]],'#94806f');poly([[a,b+16],[d,e+16],[d,e+24],[a,b+24]],'rgba(6,40,60,.45)');ligne(a,b,d,e,'#f8e8c8',7)}
{const[a,b]=QUAI[QUAI.length-1],[d,e]=[180,2270];ligne(a,b,d,e,'#f8e8c8',7)}
const dedans=(x,y)=>{let d=false;for(let i=0,j=QUAI.length-1;i<QUAI.length;j=i++){const[a,b]=QUAI[i],[p,q]=QUAI[j];if((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a)d=!d}return d};
for(let j=220;j<NY;j++)for(let i=0;i<NX;i++)if(!dedans(i*PAS+5,j*PAS+5))durs[j*NX+i]=1;
garder(0,2240,W,360);
const ponton=(cx,y0,y1,w)=>{bar(cx-w/2+6,y0+10,w,y1-y0,'rgba(5,30,50,.3)',2);bar(cx-w/2,y0,w,y1-y0,'#b9885a',2);for(let y=y0;y<y1;y+=8){bar(cx-w/2,y,w,7,r()>.5?'#a9764c':'#c69668');ligne(cx-w/2+3,y+1.5,cx+w/2-3,y+1.5,'rgba(255,230,190,.35)',.8)}for(let y=y0+8;y<=y1;y+=32)for(const k of[-1,1]){bar(cx+k*w/2-4,y-10,8,14,'#5a3a28',3);rond(cx+k*w/2,y-10,4,2.6,'#8a6448')}};
for(const[x,n_]of[[110,5],[300,4],[1260,4],[1450,5]]){ponton(x,2262,2262+n_*55+20,20);for(let i=0;i<n_;i++)for(const k of[-1,1])if(r()>.16)barque(x+k*48,2300+i*55,TEINTES[Math.floor(r()*6)],k>0?0:3.1416,.85)}
ponton(780,2360,2560,66);bloc(750,2350,60,212,0);barque(850,2510,'#c8402e',1.5708,1.6);
const phare=(x,y)=>{rond(x+26,y+12,52,20,'rgba(5,30,50,.35)');rond(x,y+6,46,22,'#8a7468');rond(x,y,44,20,'#e4d2b0');for(let k=0;k<7;k++){const yy=y-k*19,a=24-k*1.9,b=24-(k+1)*1.9;poly([[x-a,yy],[x+a,yy],[x+b,yy-19],[x-b,yy-19]],k%2?'#c83c2e':'#faf2e2');poly([[x+a*.3,yy],[x+a,yy],[x+b,yy-19],[x+b*.3,yy-19]],'rgba(58,28,72,.18)')}bar(x-17,y-139,34,7,'#2b2434',2);bar(x-11,y-158,22,19,'#ffe29a',3);ligne(x,y-158,x,y-139,'#2b2434',1.4);poly([[x-16,y-156],[x,y-178],[x+16,y-156]],'#c83c2e');lum.push([x,y-149,22,19]);lampes.push([x,y-149])};
rond(1000,2520,62,30,'#a08a7c');rond(1000,2512,56,25,'#c8ac8c');phare(1000,2510);
for(let x=40;x<W;x+=58){if(x>700&&x<860||x>380&&x<1180)continue;poser(2248,()=>{bar(x-4,2234,8,12,'#2b2434',3);rond(x,2234,6,3,'#4a4458')})}
const caisse=(x,y,p)=>{bloc(x,y-8,26,20);poser(y+12,()=>{rond(x+18,y+12,18,6,'rgba(58,28,72,.26)');bar(x,y,24,12,'#8a5a34',2);bar(x,y-7,24,10,'#c8925c',2);bar(x+2,y-5,20,7,p?'#e8f4f8':'#a87444',1);if(p)for(let k=0;k<5;k++){const a=x+5+r()*13,b=y-4+r()*3;rond(a,b,4.4,1.6,['#7a98b4','#e8705a','#98acc0'][k%3],r()*.5-.25)}})};
for(const[x,y]of[[420,2290],[450,2296],[436,2316],[1100,2290],[1070,2300],[470,2330],[1096,2318],[230,2200],[1350,2200]])caisse(x,y,r()<.6);
poser(2300,()=>{c.save();c.translate(560,2300);rond(16,8,30,10,'rgba(58,28,72,.28)');bar(-16,-8,32,16,'#6a5a52',4);bar(-9,-70,18,66,'#e8a830',3);ligne(-6,-64,6,-20,'#8a5a20',2);ligne(6,-64,-6,-20,'#8a5a20',2);ligne(0,-68,-86,-40,'#e8a830',8);ligne(0,-68,-86,-40,'#8a5a20',1.4);ligne(-86,-40,-86,-6,'#2b2434',1.2);bar(-96,-8,20,14,'#c8925c',2);bar(-12,-86,24,20,'#c83c2e',4);bar(-7,-82,14,9,'#9ed0e8',2);c.restore()});bloc(540,2285,44,28);
/* ---- les maisons : serrées, sans alignement, partout où il reste de la place ---- */
const MURS=['#f2d49c','#efb4a0','#f6ecda','#a8cccb','#f0c46c','#e88c76','#d9b4c0','#c4d8a8'],TOITS=['#c8603c','#b4503a','#d07a4a','#a4503c','#b8583c'],VOLETS=['#3f7a78','#3a5a8c','#8a4a34','#24506a','#3f7a5a'];
for(let y=540;y<2200;y+=11)for(let x=-14+((y/11)%5)*7;x<W;x+=13){const w=50+Math.floor(r()*4)*9,et=r()<.55?2:1,d=30+Math.floor(r()*3)*7,hf=et*23+6;
  if(!libre(x-7,y-hf-d-4,w+16,hf+d+14))continue;
  garder(x-7,y-hf-d-4,w+14,hf+d+12);bloc(x-5,y-hf-d+12,w+10,hf+d-12);const m=MURS[Math.floor(r()*8)],t=TOITS[Math.floor(r()*5)],v=VOLETS[Math.floor(r()*5)],p=r()<.8;
  ombres.push(()=>ombre([[x+w,y-hf],[x+w+hf*.42,y-hf+hf*.4],[x+w+hf*.42,y+hf*.24],[x+hf*.2,y+hf*.24],[x,y],[x+w,y]]));poser(y,()=>maison(x,y,w,et,d,m,t,v,p))}
for(let y=545;y<2200;y+=9)for(let x=-6;x<W;x+=9){const w=36+Math.floor(r()*3)*4,d=26,hf=29;if(!libre(x-6,y-hf-d-2,w+13,hf+d+8))continue;garder(x-6,y-hf-d-2,w+12,hf+d+7);bloc(x-5,y-hf-d+12,w+10,hf+d-12);const m=MURS[Math.floor(r()*8)],tt=TOITS[Math.floor(r()*5)],v=VOLETS[Math.floor(r()*5)];
  ombres.push(()=>ombre([[x+w,y-hf],[x+w+12,y-hf+12],[x+w+12,y+7],[x+6,y+7],[x,y],[x+w,y]]));poser(y,()=>maison(x,y,w,1,d,m,tt,v,true))}
/* ce qui reste : verdure, pots, bancs, lampes, tonneaux */
const potO=(x,y)=>{bloc(x-6,y-8,12,10);poser(y,()=>pot(x,y))};
const tonneau=(x,y)=>{bloc(x-9,y-10,18,14);poser(y,()=>{rond(x+7,y+1,11,4,'rgba(58,28,72,.28)');bar(x-8,y-18,16,18,'#8a5a36',5);ligne(x-8,y-13,x+8,y-13,'#4a3a40',1.6);ligne(x-8,y-5,x+8,y-5,'#4a3a40',1.6);rond(x,y-18,8,3.4,'#b08056')})};
for(let y=545;y<2215;y+=30)for(let x=18+((y/30)%2)*19;x<W;x+=38){const px=x+r()*12-6,py=y+r()*10-5;if(!libre(px-17,py-30,34,36))continue;const k=r();garder(px-15,py-18,30,24);
  if(k<.26)arbreB(px,py,12+r()*8);else if(k<.5)potO(px,py);else if(k<.57)tonneau(px,py);else if(k<.62)bancO(px,py);else if(k<.68)lampe(px,py);else if(k<.72)poser(py,()=>cypres(px,py,30+r()*14)),bloc(px-6,py-8,12,10)}
/* lampes et fanions le long des rues */
for(const k of[0,7,11]){const[p,w]=RUES[k];for(let i=3;i<p.length-2;i+=6){const[x,y]=p[i];if(y>1700&&y<1830||y<520||(y>880&&y<1020))continue;lampe(x-w/2-4,y);lampe(x+w/2+4,y);poser(y+200,()=>fanions(x-w/2-4,y-40,x+w/2+4,y-42,18))}}
for(const[x,y]of[[260,1340],[1300,1340],[120,1345],[1440,1340],[500,880],[1100,870]])poser(y+200,()=>fanions(x-50,y-78,x+50,y-80,20));
/* ---- on peint : le sol est fait, puis les ombres, puis tout ce qui est debout, du fond vers l'avant ---- */
ombres.forEach(f=>f());objets.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
c.fillStyle='rgba(255,176,96,.22)';c.globalCompositeOperation='soft-light';c.fillRect(0,0,W,H);c.globalCompositeOperation='source-over';
let g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'rgba(255,208,130,.1)');g.addColorStop(.5,'rgba(255,225,170,0)');g.addColorStop(1,'rgba(90,60,150,.13)');c.fillStyle=g;c.fillRect(0,0,W,H);
for(let j=0;j<NY;j++){durs[j*NX]=durs[j*NX+NX-1]=1}
PORTES.push({id:'mer',nom:'TON BATEAU · PRENDRE LA MER',court:'PRENDRE LA MER',x:780,y:2510,et:[850,2455]});
return{fond:cv,plan:{W,H,durs:Array.from(durs).join(''),lum:lum.map(a=>a.map(Math.round)),lampes:lampes.map(a=>a.map(Math.round)),portes:PORTES,depart:[780,2440],bateau:[850,2510],fontaine:[PX,PY],
  rues:RUES.map(([p])=>p.filter((_,i)=>i%3===0).map(a=>a.map(Math.round)))}}};
