/* Le décor du Dock Central : clair de lune, la cabane du joueur, le ponton. Tout est dessiné et animé ici. */
(function(){
const cv=document.getElementById('scene'),sortie=cv.getContext('2d');
let W=390,H=760,K=1,D=2,hz=360,pied=480,larg=0,haut_=0;
let x=sortie;   /* le pinceau du moment */
let av=null;try{av=JSON.parse(localStorage.getItem('bd_avatar'))}catch(e){}
/* l'heure : la même horloge que le reste du jeu (#aube #jour #soir #nuit pour forcer) */
const HEURES={
 aube:{ciel:['#1b2745','#4d5684','#b77f92','#ffd0a0'],astre:'soleil',ax:.7,ay:52,etoile:.2,lampe:.55,halo:'255,170,110',nuage:'110,70,110',loin:'#7c6c8c',pres:'#453d5c',grue:'#2c2742',brume:'255,200,185',eau:['rgba(60,45,80,.18)','rgba(30,32,62,.6)','rgba(8,10,22,.96)'],eclat:'255,212,160',bois:0,perso:['#2a1e3a',.3],voile:.28},
 jour:{ciel:['#1f62a8','#4a94d0','#93cbe8','#e4f4f8'],astre:'soleil',ax:.74,ay:200,etoile:0,lampe:0,halo:'255,240,200',nuage:'255,255,255',loin:'#8fb0c4',pres:'#5c8290',grue:'#35526a',brume:'225,245,255',eau:['rgba(30,130,170,.14)','rgba(14,80,120,.55)','rgba(5,30,52,.94)'],eclat:'255,255,255',bois:.3,perso:['#1a3050',.06],voile:.42},
 soir:{ciel:['#141334','#3d2b5e','#a84f68','#ffa25e'],astre:'soleil',ax:.68,ay:38,etoile:.35,lampe:.8,halo:'255,140,90',nuage:'80,35,75',loin:'#6a3f62',pres:'#34213f',grue:'#21172f',brume:'255,160,120',eau:['rgba(60,28,62,.16)','rgba(28,20,50,.64)','rgba(8,7,18,.96)'],eclat:'255,188,130',bois:0,perso:['#1c1030',.45],voile:.18},
 nuit:{ciel:['#030712','#0a1530','#1a3860','#46728c'],astre:'lune',ax:.74,ay:200,etoile:1,lampe:1,halo:'90,140,215',nuage:'9,17,38',loin:'#1a3050',pres:'#0d1a2d',grue:'#091321',brume:'110,150,200',eau:['rgba(12,34,60,.22)','rgba(6,16,34,.74)','rgba(3,6,14,.98)'],eclat:'218,234,255',bois:0,perso:['#0a1228',.68],voile:0}};
function quelle(){const f=location.hash.slice(1);if(HEURES[f])return f;const d=new Date(),h=d.getHours()+d.getMinutes()/60,c=Math.cos(2*Math.PI*((d-new Date(d.getFullYear(),0,1))/864e5+10)/365),lever=7.1+1.1*c,coucher=19.25-2.1*c;
  return h<lever-.7||h>=coucher+.7?'nuit':h<lever+1.2?'aube':h<coucher-1.2?'jour':'soir'}
let heure=quelle(),A=HEURES[heure];
let graine=7;const alea=()=>(graine=(graine*16807)%2147483647)/2147483647;
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w*D*K);c.height=Math.ceil(h*D*K);const g=c.getContext('2d');g.setTransform(D*K,0,0,D*K,0,0);return[c,g]};
const sur=(g,f)=>{const a=x;x=g;f();x=a};
const G=(x0,y0,x1,y1,...a)=>{const g=x.createLinearGradient(x0,y0,x1,y1);a.forEach((v,i)=>g.addColorStop(i/(a.length-1),v));return g};
const R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
const P=(f,...p)=>{x.fillStyle=f;x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.fill()};
const O=(a,b,r,f)=>{x.fillStyle=f;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
/* les lueurs sont peintes une fois, puis posées à la taille voulue */
const halos={};
function L(a,b,r,rvb,op,ry){let s=halos[rvb];if(!s){s=halos[rvb]=document.createElement('canvas');s.width=s.height=128;const g=s.getContext('2d'),d=g.createRadialGradient(64,64,0,64,64,64);d.addColorStop(0,'rgba('+rvb+',1)');d.addColorStop(.35,'rgba('+rvb+',.42)');d.addColorStop(1,'rgba('+rvb+',0)');g.fillStyle=d;g.fillRect(0,0,128,128)}
  x.save();x.globalCompositeOperation='lighter';x.globalAlpha=Math.max(0,Math.min(1,op));const h=ry||r;x.drawImage(s,a-r,b-h,r*2,h*2);x.restore()}

let fond,cime,cabane,ponton,haute,hg,etoiles=[],nuages=[],fumee=[],sauts=[],filante=null;
let persoC,persoG,teinteC,teinteG;
const PW=200,PH=270;
let montre=null;
/* le docker n'apparaît que quand toutes ses pièces sont là */
function habiller(){const v=av&&av.v2;if(!v){montre=null;return}const c=Docker.normal(v);Docker.pret(c).then(()=>{if(av&&av.v2===v)montre=c})}

function grue(p,h,col,e){const t=hz-h;x.strokeStyle=col;x.lineWidth=3*e;x.beginPath();x.moveTo(p-17*e,hz);x.lineTo(p-6*e,t);x.moveTo(p+17*e,hz);x.lineTo(p+6*e,t);x.moveTo(p-52*e,t);x.lineTo(p+88*e,t);x.stroke();
  x.lineWidth=e;x.beginPath();for(let y=hz;y>t+14*e;y-=16*e){const k=(hz-y)/h,a=17*e-11*e*k,b=17*e-11*e*(k+16*e/h);x.moveTo(p-a,y);x.lineTo(p+b,y-16*e);x.moveTo(p+a,y);x.lineTo(p-b,y-16*e)}
  x.moveTo(p-52*e,t);x.lineTo(p,t-30*e);x.lineTo(p+88*e,t);x.moveTo(p,t);x.lineTo(p,t-30*e);x.moveTo(p+58*e,t);x.lineTo(p+58*e,t+44*e);x.stroke();R(p+50*e,t+44*e,17*e,9*e,col)}
function crete(col,amp,pas){const p=[0,hz];for(let a=0;a<=W+pas;a+=pas)p.push(a,hz-amp*.35-alea()*amp*.65);p.push(W,hz);P(col,...p)}
let lumieres=[];
const cab=()=>({x:18,y:hz+4});
const lune=()=>({x:W*A.ax,y:A.ay<100?hz-A.ay:Math.max(128,hz-A.ay)});

function preparer(){
  graine=7;D=Math.min(1.75,window.devicePixelRatio||1);
  [fond]=(()=>{const[c,g]=toile(W,hz);sur(g,()=>{
    R(0,0,W,hz,G(0,0,0,hz,...A.ciel));
    if(A.etoile)for(let i=0;i<150;i++)O(alea()*W,alea()*hz*.82,alea()*.8,'rgba(255,255,255,'+(.15+alea()*.5)*A.etoile+')');
    const m=lune();L(m.x,m.y,170,A.halo,.5);
    if(A.astre==='soleil'){L(m.x,m.y,64,'255,225,170',.8);O(m.x,m.y,heure==='jour'?24:22,'#fff4d8')}
    else{O(m.x,m.y,33,'#e9eef2');x.save();x.beginPath();x.arc(m.x,m.y,33,0,7);x.clip();
    for(const[a,b,r]of[[-12,-9,9],[8,6,12],[-7,15,6],[15,-14,5],[-20,8,4],[3,-18,3]]){O(m.x+a,m.y+b,r,'rgba(130,148,180,.26)');O(m.x+a+1,m.y+b+1,r*.6,'rgba(120,138,170,.2)')}
    const v=x.createRadialGradient(m.x-10,m.y-10,8,m.x,m.y,34);v.addColorStop(.6,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(70,100,150,.45)');R(m.x-34,m.y-34,68,68,v);x.restore()}});return[c]})();
  [cime]=(()=>{const[c,g]=toile(W,hz);sur(g,()=>{
    crete(A.loin,62,30);R(0,hz-44,W,44,G(0,hz-44,0,hz,'rgba('+A.brume+',0)','rgba('+A.brume+',.24)'));
    crete(A.pres,30,13);
    lumieres=[];for(let i=0;i<64;i++){const a=alea()*W,b=hz-3-alea()*17;lumieres.push([a,b,alea()*7,i%5===0]);R(a,b,1.5,1.5,A.lampe?'#ffd08a':'#e8f0f2')}
    grue(W-50,128,A.grue,.85);grue(W*.52,82,A.grue,.55)});return[c]})();
  [cabane]=(()=>{const[c,g]=toile(W,hz+60);sur(g,()=>{const{x:cx,y:cy}=cab();
    for(const a of[8,46,86,124]){R(cx+a,cy-10,7,38,'#0a0705');R(cx+a,cy-10,2,38,'rgba(130,170,220,.18)')}
    x.strokeStyle='#0a0705';x.lineWidth=3;x.beginPath();x.moveTo(cx+12,cy-6);x.lineTo(cx+50,cy+22);x.moveTo(cx+90,cy-6);x.lineTo(cx+128,cy+22);x.stroke();
    R(cx-6,cy-14,152,8,'#1b110a');R(cx-6,cy-14,152,1.5,'rgba(255,190,110,.35)');
    R(cx+8,cy-86,122,72,G(cx,0,cx+130,0,'#2a1a11','#4d311e','#38241a'));for(let a=cx+17;a<cx+128;a+=10){R(a,cy-86,1.3,72,'rgba(0,0,0,.5)');R(a+1.3,cy-86,.8,72,'rgba(255,210,160,.08)')}
    R(cx+8,cy-86,122,9,'rgba(0,0,0,.35)');
    R(cx+99,cy-130,12,28,'#150f15');R(cx+97,cy-132,16,4,'#23202c');
    P('#181019',cx-5,cy-81,cx+69,cy-137,cx+143,cy-81);
    x.strokeStyle='rgba(0,0,0,.5)';x.lineWidth=1;for(let i=1;i<7;i++){const q=i/7;x.beginPath();x.moveTo(cx-5+74*(1-q),cy-137+56*q);x.lineTo(cx+69+74*q,cy-137+56*q);x.stroke()}
    x.strokeStyle='rgba(165,205,250,.5)';x.lineWidth=2;x.beginPath();x.moveTo(cx+69,cy-137);x.lineTo(cx+143,cy-81);x.stroke();
    R(cx-5,cy-82,148,3,'#0d090d');
    for(const a of[20,89]){R(cx+a-3,cy-70,32,34,'#1c100a');R(cx+a,cy-67,26,28,A.lampe?G(0,cy-67,0,cy-39,'#ffd58a','#f09a45'):G(0,cy-67,0,cy-39,'#bfe2ee','#4f88a6'));R(cx+a+12,cy-67,2,28,'#3a2415');R(cx+a,cy-54,26,2,'#3a2415');R(cx+a-3,cy-38,32,3,'#5a3b24')}
    R(cx+53,cy-60,32,46,'#1c100a');R(cx+56,cy-57,26,43,G(0,cy-57,0,cy-14,'#8a4f26','#54301a'));R(cx+69,cy-57,1,43,'rgba(0,0,0,.4)');O(cx+77,cy-36,1.8,'#ffd58a');R(cx+60,cy-52,18,10,A.lampe?'#ffc66e':'#8fc0d4');
    if(A.bois){x.save();x.globalCompositeOperation='source-atop';R(0,0,W,hz+60,'rgba(255,215,165,'+A.bois*.7+')');x.restore()}
    x.lineWidth=5;x.strokeStyle='#c9493c';x.beginPath();x.arc(cx+124,cy-28,7,0,7);x.stroke();x.strokeStyle='#eee3d2';x.setLineDash([5,6]);x.stroke();x.setLineDash([])});return[c]})();
  const py=pied;
  [ponton]=(()=>{const[c,g]=toile(W,H);sur(g,()=>{const cx=W/2+10;
    for(const a of[-108,-60,48,96]){R(cx+a,py,13,90,G(cx+a,0,cx+a+13,0,'#2b1f17','#0c0807'));R(cx+a,py,2,90,'rgba(150,190,240,.14)')}
    P(G(0,py-34,0,py+26,'#3d2e27','#1d1410'),cx-80,py-34,cx+80,py-34,cx+126,py+26,cx-126,py+26);
    x.strokeStyle='rgba(0,0,0,.55)';x.lineWidth=1.3;for(let i=-4;i<=4;i++){x.beginPath();x.moveTo(cx+i*18,py-34);x.lineTo(cx+i*28,py+26);x.stroke()}
    R(cx-80,py-34,160,1.4,'rgba(170,205,255,.45)');R(cx-126,py+26,252,11,'#190f0b');R(cx-126,py+26,252,1.4,'rgba(170,205,255,.5)');
    for(const a of[-116,108]){R(cx+a,py-8,10,36,'#150e0a');O(cx+a+5,py-8,5,'#2a1d14');x.strokeStyle='#8d7050';x.lineWidth=2;for(let j=0;j<4;j++){x.beginPath();x.ellipse(cx+a+5,py+1+j*3,6.4,1.8,0,0,7);x.stroke()}}
    R(cx+132,py-188,4,216,'#0b0a0c');R(cx+132,py-188,1,216,'rgba(160,200,250,.3)')});return[c]})();
  [haute,hg]=toile(W,hz);
  etoiles=Array.from({length:26},()=>[alea()*W,alea()*hz*.7,alea()*7,.6+alea()*.8]);
  nuages=Array.from({length:7},(_,i)=>{const w=130+alea()*170,[c,g]=toile(w,34);sur(g,()=>{for(let j=0;j<16;j++){const a=w*.2+alea()*w*.6,b=10+alea()*14,r=14+alea()*w*.16;x.save();x.translate(a,b);x.scale(1,.24);const d=x.createRadialGradient(0,0,0,0,0,r);d.addColorStop(0,'rgba('+A.nuage+',.5)');d.addColorStop(1,'rgba('+A.nuage+',0)');R(-r,-r,r*2,r*2,d);x.restore()}});return{c,w,x:alea()*(W+w)-w,y:hz-250+i*29+alea()*18,v:1.5+alea()*4}});
  persoC=document.createElement('canvas');teinteC=document.createElement('canvas');
  for(const c of[persoC,teinteC]){c.width=Math.ceil(PW*D*K);c.height=Math.ceil(PH*D*K)}
  persoG=persoC.getContext('2d');teinteG=teinteC.getContext('2d');
}

function ciel(t,dt){
  x.drawImage(fond,0,0,W,hz);
  for(const[a,b,ph,v]of A.etoile<1?[]:etoiles){const s=Math.max(0,Math.sin(t*v+ph));O(a,b,.5+s*.8,'rgba(255,255,255,'+(.2+s*.75)+')');if(s>.96)L(a,b,6,'200,225,255',.6)}
  if(A.etoile===1&&!filante&&Math.random()<dt/9)filante={x:40+Math.random()*W*.5,y:110+Math.random()*90,t:0};
  if(filante){filante.t+=dt;const u=filante.t/.8,a=filante.x+u*150,b=filante.y+u*62;x.strokeStyle=G(a-46,b-19,a,b,'rgba(255,255,255,0)','rgba(230,242,255,'+Math.sin(Math.min(1,u)*3.14)+')');x.lineWidth=1.4;x.beginPath();x.moveTo(a-46,b-19);x.lineTo(a,b);x.stroke();if(u>=1)filante=null}
  const m=lune();L(m.x,m.y,62+Math.sin(t*.8)*5,A.astre==='lune'?'200,225,255':A.halo,.14);
  for(const n of nuages){n.x+=n.v*dt;if(n.x>W)n.x=-n.w;x.drawImage(n.c,n.x,n.y,n.w,34)}
  /* deux mouettes au loin, devant la lune */
  for(let i=0;i<3;i++){const a=((t*11+i*26)%(W+260))-60,b=m.y+14+i*11+Math.sin(t*.9+i*2)*7,bat=Math.sin(t*5+i*1.7)*4;x.strokeStyle='rgba(5,10,22,.85)';x.lineWidth=1.3;x.lineCap='round';x.beginPath();x.moveTo(a-7,b-bat);x.quadraticCurveTo(a-3,b-3,a,b);x.quadraticCurveTo(a+3,b-3,a+7,b-bat);x.stroke();x.lineCap='butt'}
  x.drawImage(cime,0,0,W,hz);
  for(const[a,b,ph,gros]of lumieres)if(gros)L(a+.7,b+.7,6,'255,190,110',(.55+.35*Math.sin(t*1.7+ph))*A.lampe);
  for(const[a,b,ph]of[[W-50,hz-128-27,0],[W*.52,hz-82-18,1.4]]){const on=Math.sin(t*2.4+ph)>.2;O(a,b,1.5,on?'#ff6a58':'#5a1a1a');if(on)L(a,b,13,'255,70,50',.75)}
  /* un cargo qui passe au large, tout doucement */
  const cx=((t*4.2+210)%(W+240))-170,y=hz;P('#07101d',cx,y-13,cx+118,y-13,cx+108,y,cx+8,y);R(cx+7,y-34,20,22,'#07101d');R(cx+13,y-43,5,10,'#07101d');
  for(let i=0;i<6;i++)R(cx+32+i*13,y-21-(i*5%3)*4,12,9+(i*5%3)*4,'#0a1526');for(let i=0;i<5;i++)R(cx+10+(i%3)*5,y-30+(i/3|0)*7,2,2,'#ffd28a');R(cx+114,y-19,2,2,'#6fe08a');L(cx+115,y-18,7,'110,224,138',.6)
}

function maison(t,dt){
  const{x:cx,y:cy}=cab();x.drawImage(cabane,0,0,W,hz+60);
  const f=.82+.1*Math.sin(t*7.3)*Math.sin(t*3.1)+.05*Math.sin(t*17);
  for(const a of[33,102])L(cx+a,cy-53,40,'255,160,65',.5*f*A.lampe);
  L(cx+69,cy-46,26,'255,170,70',.45*f*A.lampe);L(cx+69,cy-6,54,'255,150,60',.28*f*A.lampe,14);
  if(Math.random()<dt*2.4)fumee.push({t:0,d:Math.random()*6});
  for(const p of fumee){p.t+=dt;const u=p.t/4.5;L(cx+105+u*u*46+Math.sin(p.t*1.7+p.d)*4,cy-136-u*78,5+u*19,'150,170,200',.22*Math.sin(Math.min(1,u)*3.14))}
  fumee=fumee.filter(p=>p.t<4.5)
}

function eau(t,dt){
  R(0,hz,W,H-hz,A.ciel[0]);
  const S=D*K,n=Math.min(H-hz,hz/1.05);
  for(let y=0;y<n;y+=2){const src=Math.max(0,hz-2-y*1.05),dx=Math.sin(y*.42-t*2.1)*(.5+y*.032)+Math.sin(y*.13+t*1.2)*y*.022;
    x.drawImage(haute,0,src*S,haute.width,2*S,dx-7,hz+y,W+14,2.4)}
  R(0,hz,W,H-hz,G(0,hz,0,hz+230,...A.eau));
  R(0,hz,W,1,'rgba(140,190,230,.3)');
  /* les éclats : sous la lune, sous les fenêtres */
  const m=lune(),{x:cx}=cab();
  for(let i=0;i<72;i++){const q=(i*.618)%1,y=hz+3+q*q*200,o=Math.sin(t*(1.3+(i%5)*.35)+i*2.4);if(o<0)continue;const w=(3+(i*7)%17)*o,d=Math.sin(i*12.9)*(9+(y-hz)*.17);R(m.x+d-w/2+Math.sin(t+i)*3,y,w,1.2,'rgba('+A.eclat+','+(.7*o*(1-(y-hz)/215))+')')}
  for(const a of[33,69,102])for(let i=0;i<14;i++){const y=hz+30+i*5.6,o=.6+.4*Math.sin(t*3+i*1.3+a),w=(4+(i*5)%9)*o;R(cx+a-w/2+Math.sin(t*2.2+i*.9+a)*(2+i*.25),y,w,1.4,'rgba(255,170,80,'+(.55*o*(1-i/15)*A.lampe)+')')}
  for(let i=0;i<40;i++){const y=hz+8+((i*47)%190),a=((i*97+t*(5+i%4*2))%(W+40))-20;R(a,y,6+(y-hz)*.06,.8,'rgba(160,200,240,'+(.05+.05*Math.sin(t+i))+')')}
  /* un poisson saute de temps en temps */
  if(!sauts.length&&Math.random()<dt/4.5)sauts.push({x:W*.55+Math.random()*W*.35,y:hz+28+Math.random()*48,t:0,s:Math.random()<.5?-1:1});
  for(const s of sauts){s.t+=dt;const u=s.t/.75;
    if(u<1){const a=s.x+s.s*(u-.5)*40,b=s.y-Math.sin(u*3.14)*30;x.save();x.translate(a,b);x.scale(s.s,1);x.rotate((u-.5)*2);P('#9fc4dc',9,0,1,-4,-6,-1,-11,-5,-10,0,-11,5,-6,1,1,4);R(2,-1.5,1.6,1.6,'#06101c');x.restore()}
    for(const[dec,sens]of[[0,-1],[.75,1]]){const v=(s.t-dec)/1.3;if(v>0&&v<1){x.strokeStyle='rgba(200,228,255,'+(.6*(1-v))+')';x.lineWidth=1;x.beginPath();x.ellipse(s.x+sens*20,s.y,3+v*24,1+v*6,0,0,7);x.stroke()}}}
  sauts=sauts.filter(s=>s.t<2.1)
}

function guirlande(t){
  const{x:cx,y:cy}=cab(),a=[cx+142,cy-82],b=[W/2+10+134,pied-186],c=[W*.55,cy-14+Math.sin(t*1.1)*3];
  x.strokeStyle='#05070c';x.lineWidth=1.1;x.beginPath();x.moveTo(...a);x.quadraticCurveTo(c[0],c[1],...b);x.stroke();
  for(let i=1;i<10;i++){const u=i/10,q=1-u,px=q*q*a[0]+2*u*q*c[0]+u*u*b[0],py=q*q*a[1]+2*u*q*c[1]+u*u*b[1],s=Math.sin(t*2+i)*1.2,o=.85+.15*Math.sin(t*3.3+i*2.1);
    R(px+s*.4-1,py,2,3,'#1a1410');O(px+s,py+5,2.3,A.lampe?'#ffe6b0':'#d8d2c4');L(px+s,py+5,14,'255,185,95',.75*o*A.lampe)}
}

function joueur(t){
  if(!montre)return;
  const a=W/2+14,py=pied+4,e=Math.min(.19,(pied-118)/1240),cote=D*K;
  x.fillStyle='rgba(0,0,0,.5)';x.beginPath();x.ellipse(a,py+3,66,9,0,0,7);x.fill();
  const g=persoG;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,persoC.width,persoC.height);g.setTransform(cote,0,0,cote,0,0);g.imageSmoothingQuality='high';
  g.save();g.translate(PW/2,PH-14);g.scale(e,e);g.translate(-500,-1288);
  Docker.dessiner(g,montre,{souffle:Math.sin(t*1.9),cligne:(t%3.7)<.13,sans:'sol'});g.restore();
  const teinte=(col,mode)=>{const z=teinteG;z.globalCompositeOperation='source-over';z.clearRect(0,0,teinteC.width,teinteC.height);z.drawImage(persoC,0,0);z.globalCompositeOperation=mode;z.fillStyle=col;z.fillRect(0,0,teinteC.width,teinteC.height);return teinteC};
  const X=a-PW/2,Y=py-(PH-14);
  x.drawImage(teinte('#ffbe78','source-in'),X-1,Y-.4,PW,PH);
  x.drawImage(teinte('#9fc8ff','source-in'),X+.9,Y-.3,PW,PH);
  x.drawImage(persoC,X,Y,PW,PH);
  x.globalAlpha=A.perso[1]*.6;x.drawImage(teinte(A.perso[0],'source-in'),X,Y,PW,PH);x.globalAlpha=1   /* la lumière du moment */
}

function lucioles(t){if(A.lampe<1)return;for(let i=0;i<9;i++){const a=(i*89+Math.sin(t*.4+i)*26+W)%W,b=pied-20-((t*6+i*53)%150),o=.5+.5*Math.sin(t*2+i*1.9);L(a,b,5,'255,214,150',.55*o)}}

let avant=0;
function image_(ms){
  requestAnimationFrame(image_);
  const t=ms/1000,dt=Math.min(.05,t-avant||0);avant=t;
  sur(hg,()=>{ciel(t,dt);maison(t,dt)});
  x=sortie;x.setTransform(D*K,0,0,D*K,0,0);
  x.drawImage(haute,0,0,W,hz);
  eau(t,dt);
  /* brume qui glisse sur l'eau */
  for(let i=0;i<4;i++)L(((i*130+t*(6+i*2))%(W+300))-150,hz+4+i*5,130,A.brume,heure==='jour'?.05:.11,14);
  x.drawImage(ponton,0,0,W,H);
  L(W/2+10,pied+4,100,'255,175,100',.13*A.lampe,26);
  if(A.voile)R(0,0,W,170,G(0,0,0,170,'rgba(6,14,30,'+A.voile+')','rgba(6,14,30,0)'));   /* le titre reste lisible */
  guirlande(t);joueur(t);lucioles(t)
}

function taille(){
  const h=window.innerHeight,w=window.innerWidth;
  if(w===larg&&Math.abs(h-haut_)<90)return;larg=w;haut_=h;
  D=Math.min(1.75,window.devicePixelRatio||1);K=w/390;H=Math.round(h/K);
  const boutons=document.querySelector('nav a').offsetTop+document.getElementById('nav').offsetTop;
  pied=Math.round(boutons/K-30);hz=Math.round(pied-122);
  cv.width=Math.round(w*D);cv.height=Math.round(h*D);cv.style.height=h+'px';
  preparer();
}
/* l'heure tourne pendant qu'on est là */
setInterval(()=>{const h=quelle();if(h!==heure){heure=h;A=HEURES[h];preparer()}},30000);
addEventListener('hashchange',()=>{heure=quelle();A=HEURES[heure];preparer()});
window.Hub={moi(a){av=a;habiller()}};
habiller();
taille();addEventListener('resize',taille);
requestAnimationFrame(image_);

/* toucher un bouton : on s'enfonce, le noir tombe, on y va */
const voile=document.getElementById('voile');
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();a.classList.add('choisi');if(navigator.vibrate)navigator.vibrate(20);voile.className='ferme';setTimeout(()=>location.href=a.getAttribute('href'),390)}));
addEventListener('pageshow',e=>{if(e.persisted){voile.className='';document.querySelectorAll('.choisi').forEach(a=>a.classList.remove('choisi'))}});
})();
