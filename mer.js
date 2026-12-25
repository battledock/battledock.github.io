/* La rade : le monde où l'on navigue et pêche, vu du ciel. Le jeu (partie.js) lui donne son état ; ici on dessine et on écoute le doigt. */
const cv=document.getElementById('jeu'),g=cv.getContext('2d');
const MW=1500,MH=2000;
let K=1,VH=800,av=null;
const al=n=>{const v=Math.sin(n*91.7+3.1)*43758.5453;return v-Math.floor(v)};
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const borne=(v,a,b)=>Math.max(a,Math.min(b,v)),doux=u=>u*u*(3-2*u);
const rond=(c,x,y,rx,ry,col,a)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a||0,0,7);c.fill()};
const poly=(c,p,col)=>{c.fillStyle=col;c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()};
const bar=(c,x,y,w,h,col,r)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r||0);c.fill()};
const ligne=(c,x0,y0,x1,y1,col,w)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x0,y0);c.lineTo(x1,y1);c.stroke()};

/* ---------- les îles ---------- */
const ILES=[
 {id:'port',nom:'LE PORT · LA VILLE',x:750,y:1760,rx:330,ry:170,quai:[750,1478],fait:()=>Ville.entrer()},
 {id:'momo',nom:'CHEZ MOMO · MATÉRIEL',x:265,y:1230,rx:150,ry:120,quai:[470,1255],fait:()=>boutique()},
 {id:'fanny',nom:'BAR DE FANNY · MISSIONS',x:1215,y:1170,rx:155,ry:125,quai:[1005,1195],fait:()=>mission()},
 {id:'phare',nom:'LE PHARE · POISSONS',x:1220,y:540,rx:120,ry:135,quai:[1050,590],fait:()=>voirCarnet()},
 {id:'if',nom:'LE CHÂTEAU D’IF',x:315,y:560,rx:185,ry:150,quai:[555,590],fait:()=>dire(au(['Le gardien : « On visite pas, on s’évade. »','Edmond Dantès te doit encore 20 balles.','Une voix au donjon : « Ramène du pain ! »']),3500)},
 {id:'tresor',nom:'ÎLE AU TRÉSOR',x:790,y:190,rx:115,ry:85,quai:[790,345],fait:()=>creuser()}];
function creuser(){const j=new Date().toDateString();if(jeu.tresor===j){dire('Plus rien à creuser. Reviens demain.',3000);return}
  const v=20+Math.floor(Math.random()*41);jeu.tresor=j;jeu.sous+=v;sauver();compteur();dire('Trésor du jour : +'+euros(v),3500);vibre([60,40,120])}
for(const[i,o]of ILES.entries()){const n=22;o.bord=[];for(let k=0;k<n;k++){const a=k/n*6.2832,q=1+(al(i*40+k)-.5)*(o.id==='port'?.16:.3);o.bord.push([Math.cos(a)*q,Math.sin(a)*q])}o.lum=[]}
function contour(o,e,dx,dy){const p=new Path2D(),n=o.bord.length,pt=k=>{const[a,b]=o.bord[k%n];return[(dx||0)+a*o.rx*e,(dy||0)+b*o.ry*e]};
  const m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];p.moveTo(...m(pt(0),pt(1)));for(let k=1;k<=n;k++){const q=pt(k);p.quadraticCurveTo(q[0],q[1],...m(q,pt(k+1)))}p.closePath();return p}

/* les éléments posés sur les îles */
function pin(c,x,y,r,v){rond(c,x+r*.75,y+r*.55,r*1.05,r*.7,'rgba(20,40,30,.32)');const t=['#27543d','#2f6244','#386a3f','#416f3c'][v%4];
  for(let k=0;k<7;k++){const a=k*.9+v;rond(c,x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.5,r*.58,r*.54,mel(t,'#10261c',.18))}
  rond(c,x,y,r*.82,r*.78,t);rond(c,x-r*.22,y-r*.26,r*.5,r*.46,mel(t,'#a8d890',.3));rond(c,x-r*.34,y-r*.4,r*.22,r*.2,mel(t,'#e8ffc0',.45))}
function maison(c,o,x,y,w,h,v){const mur=['#f4dcae','#eaa47c','#f6eee0','#a9cfd0','#e58f78','#efc56f','#d9b4c0'][v%7],toit=['#c85f3c','#b4503a','#d27a4a','#a4584e'][v%4],p=h*.55;
  poly(c,[[x,y+p],[x+w,y+p],[x+w+h*.55,y+p+h*.35],[x+h*.55,y+p+h*.35]],'rgba(30,20,50,.28)');
  bar(c,x,y,w,p+2,mur,1);c.fillStyle='rgba(60,20,50,.16)';c.fillRect(x+w*.8,y,w*.2,p+2);
  for(let k=5;k<w-7;k+=11){bar(c,x+k,y+p-11,5,7,'#465873',1);c.fillStyle=['#3f7d78','#8a4a34','#3a5a8c'][v%3];c.fillRect(x+k-2,y+p-11,2,7);c.fillRect(x+k+5,y+p-11,2,7);if(al(v*13+k)>.35)o.lum.push([x+k+2.5,y+p-7.5])}
  /* le toit de tuiles, deux pans */
  const haut=y-h*.62,f=y-h*.3;poly(c,[[x-3,y+1],[x+w+3,y+1],[x+w-6,f],[x+6,f]],toit);poly(c,[[x+6,f],[x+w-6,f],[x+w-1,haut],[x+1,haut]],mel(toit,'#ffd9a8',.28));
  c.strokeStyle='rgba(90,30,20,.25)';c.lineWidth=1;for(let k=5;k<w;k+=5){c.beginPath();c.moveTo(x+k,y);c.lineTo(x+k+(k<w/2?1:-1),haut+2);c.stroke()}
  ligne(c,x+6,f,x+w-6,f,'#f0b080',2);ligne(c,x-3,y+1.5,x+w+3,y+1.5,'rgba(60,20,20,.5)',1.5);
  bar(c,x+w*.68,haut-4,6,10,'#e8d8c0',1);bar(c,x+w*.68-1,haut-6,8,3,'#6a4a40',1)}
function ponton(c,x0,y0,x1,y1,w){const d=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);c.save();c.translate(x0,y0);c.rotate(a);
  bar(c,4,-w/2+7,d,w,'rgba(5,30,50,.3)',2);bar(c,0,-w/2,d,w,'#b9885a',2);for(let k=0;k<d;k+=7){c.fillStyle=al(k+x0)>.5?'#a9764c':'#c69668';c.fillRect(k,-w/2,6,w);c.fillStyle='rgba(60,30,10,.45)';c.fillRect(k+6,-w/2,1,w)}
  for(let k=6;k<=d;k+=26)for(const s of[-1,1]){rond(c,k,s*w/2,3.4,3.4,'#4a3022');rond(c,k-1,s*w/2-1,1.8,1.8,'#8a6448')}c.restore()}
function barque(c,x,y,a,col,e){c.save();c.translate(x,y);c.rotate(a);c.scale(e,e);rond(c,4,5,12,29,'rgba(5,30,50,.28)');
  const f=k=>{c.beginPath();c.moveTo(0,-30*k);c.bezierCurveTo(15*k,-15*k,14*k,16*k,8*k,26*k);c.quadraticCurveTo(0,29*k,-8*k,26*k);c.bezierCurveTo(-14*k,16*k,-15*k,-15*k,0,-30*k);c.fill()};
  c.fillStyle='#f6f2e8';f(1);c.fillStyle=col;f(.8);c.fillStyle='#b98a5c';f(.62);for(const q of[-8,6])bar(c,-8,q,16,3,'#8a5a3c',1);c.restore()}

function peindreIle(o){
  const m=110,w=o.rx*2+m*2,h=o.ry*2+m*2,E=Math.min(2,K),cn=document.createElement('canvas');cn.width=Math.round(w*E);cn.height=Math.round(h*E);const c=cn.getContext('2d');c.scale(E,E);c.translate(w/2,h/2);o.lum=[];
  let s=ILES.indexOf(o)*97+5;const r=()=>al(s+=1.37);
  /* les hauts-fonds */
  for(const[e,col]of[[1.46,'rgba(70,200,210,.16)'],[1.32,'rgba(90,215,210,.22)'],[1.2,'rgba(130,232,215,.34)'],[1.1,'rgba(185,245,220,.55)']])  {c.filter='blur(7px)';c.fillStyle=col;c.fill(contour(o,e));c.filter='none'}
  for(let k=0;k<26;k++){const a=r()*6.28,e=1.08+r()*.22;rond(c,Math.cos(a)*o.rx*e,Math.sin(a)*o.ry*e,3+r()*7,2+r()*4,'rgba(30,110,110,.3)',r()*3)}
  /* la falaise, la plage, le maquis */
  c.fillStyle='#6f625e';c.fill(contour(o,1.015,4,13));c.fillStyle='#a99584';c.fill(contour(o,1,0,7));
  let d=c.createLinearGradient(0,-o.ry,0,o.ry);d.addColorStop(0,'#f8ecc8');d.addColorStop(1,'#e6cd9c');c.fillStyle=d;c.fill(contour(o,.99));
  c.save();c.clip(contour(o,.98));for(let k=0;k<o.rx*o.ry/90;k++){c.fillStyle=r()>.5?'rgba(255,255,240,.6)':'rgba(150,110,70,.3)';c.fillRect((r()-.5)*o.rx*2.2,(r()-.5)*o.ry*2.2,1.3,1.3)}c.restore();
  const pave=o.id==='port';
  c.fillStyle=pave?'#c9a98c':'#8aa45c';c.fill(contour(o,.82,-2,-4));c.save();c.clip(contour(o,.82,-2,-4));
  if(pave){for(let y=-o.ry;y<o.ry;y+=13)for(let x=-o.rx*1.1;x<o.rx*1.1;x+=17){bar(c,x+((y/13)&1)*8,y,15.5,11.5,['#d8bb9c','#cfae90','#e0c6a8'][Math.floor(r()*3)],2)}}
  else{for(let k=0;k<o.rx*o.ry/130;k++)rond(c,(r()-.5)*o.rx*2,(r()-.5)*o.ry*2,4+r()*13,3+r()*8,['rgba(170,195,100,.45)','rgba(90,125,60,.4)','rgba(190,170,110,.3)'][Math.floor(r()*3)])}
  c.restore();
  /* les rochers du rivage */
  for(let k=0;k<o.rx/5;k++){const a=r()*6.28,e=.93+r()*.13,x=Math.cos(a)*o.rx*e,y=Math.sin(a)*o.ry*e,q=3+r()*7;if(y>o.ry*.35&&Math.abs(x)<o.rx*.4)continue;rond(c,x+2,y+3,q,q*.7,'rgba(30,30,40,.3)');rond(c,x,y,q,q*.75,'#968a82');rond(c,x-q*.25,y-q*.3,q*.55,q*.4,'#c4b8aa')}
  const pins=(n,ray,evite)=>{const l=[];for(let k=0;k<n*3&&l.length<n;k++){const a=r()*6.28,e=Math.sqrt(r())*ray,x=Math.cos(a)*o.rx*e,y=Math.sin(a)*o.ry*e;if(evite&&evite(x,y))continue;l.push([x,y,8+r()*8,Math.floor(r()*4)])}l.sort((a,b)=>a[1]-b[1]).forEach(p=>pin(c,...p))};
  if(o.id==='port'){
    for(const[x,y,w_,h_,v]of[[-240,-42,60,36,0],[-168,-58,52,40,1],[-104,-46,62,34,2],[44,-52,54,38,3],[110,-44,66,36,4],[190,-30,52,34,5],[-215,34,56,36,6],[-140,44,62,40,3],[-60,56,50,36,1],[30,50,58,38,0],[108,42,54,36,2],[180,46,48,32,4]])maison(c,o,x,y,w_,h_,v);
    /* la criée : auvent rayé et étals */
    for(let k=0;k<10;k++)poly(c,[[-36+k*7.4,-86],[-28.6+k*7.4,-86],[-28.6+k*7.4,-60],[-32.3+k*7.4,-55],[-36+k*7.4,-60]],k%2?'#f8f0e0':'#c8402e');
    bar(c,-34,-55,70,16,'#7a5036',2);for(let k=0;k<14;k++)rond(c,-28+k*4.6,-48+(k%2)*4,4,1.8,['#b8c8d8','#e8836a','#9ab0c4'][k%3],.3);
    /* la fontaine et ses platanes */
    rond(c,4,12,27,18,'rgba(40,20,50,.25)');rond(c,0,8,26,17,'#f2e8d6');rond(c,0,6,20,12.5,'#4fb4c4');bar(c,-3,-8,6,14,'#e8dcc4',2);rond(c,0,-8,9,5,'#f2e8d6');rond(c,0,-10,4,3,'#dff8ff');
    for(const[x,y]of[[-55,4],[58,8],[-70,-8],[240,14],[-262,8],[258,-18],[-20,108],[90,112],[-190,106]])pin(c,x,y,13,x&3);
    ponton(c,0,-o.ry*.9,0,-o.ry-58,30);for(const[x,v]of[[-52,0],[-92,1],[50,2],[94,3]])barque(c,x,-o.ry-22,v%2?.06:-.05,['#2c6a9c','#c8402e','#e8b840','#3f7d5a'][v],.85);
    o.lum.push([0,-o.ry-52],[-36,-58],[36,-58],[0,8])}
  if(o.id==='momo'){pins(30,.72,(x,y)=>Math.abs(x-20)<78&&Math.abs(y)<52);maison(c,o,-38,-12,86,46,5);
    bar(c,-24,-38,58,12,'#2c5a8c',3);c.fillStyle='#fff';c.font='700 9px Oswald,sans-serif';c.textAlign='center';c.fillText('CHEZ MOMO',5,-29);
    for(let k=0;k<7;k++){ligne(c,56+k*6,34,66+k*6,-12-k%3*4,'#c89a50',2);rond(c,66+k*6,-12-k%3*4,1.5,1.5,'#c8402e')}
    for(const[x,y]of[[-60,30],[-48,36]]){rond(c,x,y,8,7,'#8a5a36');rond(c,x,y-2,6,4.5,'#b08056')}
    ponton(c,o.rx*.86,8,o.rx+55,22,24);barque(c,o.rx+34,54,1.62,'#c8402e',.75)}
  if(o.id==='fanny'){pins(28,.72,(x,y)=>Math.abs(x+8)<82&&Math.abs(y-6)<62);maison(c,o,-52,-30,78,46,4);
    bar(c,-44,30,64,13,'#7a2a3a',3);c.fillStyle='#ffe0a0';c.font='700 9px Oswald,sans-serif';c.textAlign='center';c.fillText('LE BAR',-12,40);
    for(const[x,y,col]of[[44,6,'#c8402e'],[58,40,'#2c7a6a'],[12,62,'#e8a830']]){rond(c,x+6,y+8,15,9,'rgba(30,20,40,.25)');for(let k=0;k<8;k++){c.fillStyle=k%2?'#f8f0e0':col;c.beginPath();c.moveTo(x,y);c.arc(x,y,15,k*.785,(k+1)*.785);c.fill()}rond(c,x,y,2,2,'#4a3a30')}
    for(let k=0;k<9;k++){const x=-62+k*16,y=-62+Math.sin(k/8*3.14)*9;rond(c,x,y,2.6,3,['#ffd070','#ff8070','#90d8ff'][k%3]);o.lum.push([x,y])}
    ponton(c,-o.rx*.86,10,-o.rx-55,22,24);barque(c,-o.rx-34,54,-1.6,'#e8b840',.75)}
  if(o.id==='phare'){pins(20,.7,(x,y)=>Math.hypot(x,y+10)<52);maison(c,o,-58,34,50,30,2);
    rond(c,26,22,34,17,'rgba(30,20,40,.3)');rond(c,0,8,30,20,'#b8aaa0');rond(c,0,4,27,17,'#d8ccc0');
    for(let k=0;k<6;k++){const y=4-k*17,a=17-k*1.5,b=17-(k+1)*1.5;poly(c,[[-a,y],[a,y],[b,y-17],[-b,y-17]],k%2?'#c8402e':'#f8f2e6');poly(c,[[a*.35,y],[a,y],[b,y-17],[b*.35,y-17]],'rgba(60,20,50,.18)')}
    bar(c,-12,-101,24,5,'#2a2e3a',2);bar(c,-8,-114,16,13,'#ffe9a8',2);poly(c,[[-11,-113],[0,-124],[11,-113]],'#c8402e');o.lum.push([0,-108]);
    ponton(c,-o.rx*.85,30,-o.rx-48,48,22)}
  if(o.id==='if'){pins(34,.76,(x,y)=>Math.abs(x)<92&&Math.abs(y)<66);
    bar(c,-70,-18,152,66,'rgba(30,20,40,.28)',4);bar(c,-80,-42,150,70,'#d8c29c',3);for(let y=-38;y<26;y+=8)for(let x=-78+((y/8)&1)*7;x<64;x+=15){c.fillStyle='rgba(110,80,50,.18)';c.fillRect(x,y,13,6)}
    bar(c,-80,-50,150,14,'#eeddb8',2);for(let x=-78;x<68;x+=14)bar(c,x,-58,8,10,'#eeddb8',1);
    for(const[x,y]of[[-82,-38],[72,-38],[-82,24],[72,24]]){rond(c,x+9,y+14,27,17,'rgba(30,20,40,.28)');bar(c,x-21,y-24,42,42,'#cbb48c',8);rond(c,x,y-24,23,15,'#f0e0bc');rond(c,x,y-25,15,9,'#b49c76');for(let k=0;k<8;k++)bar(c,x+Math.cos(k*.785)*19-3,y-27+Math.sin(k*.785)*12-4,6,8,'#f0e0bc',1);bar(c,x-3,y-8,6,11,'#4a3a3a',3);o.lum.push([x,y-3])}
    bar(c,-18,-2,28,30,'#5a3e32',12);ligne(c,30,-58,30,-92,'#4a3a30',2);poly(c,[[31,-92],[56,-86],[31,-79]],'#c8402e');
    ponton(c,o.rx*.86,28,o.rx+52,36,24)}
  if(o.id==='tresor'){pins(14,.66,(x,y)=>Math.hypot(x,y-8)<30);
    for(const[x,y,a]of[[-52,26,-.4],[55,-6,.5]]){rond(c,x+16,y+8,20,8,'rgba(20,40,30,.3)');c.strokeStyle='#8a5e38';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,y+12);c.quadraticCurveTo(x+a*18,y-8,x+a*30,y-30);c.stroke();for(let k=0;k<6;k++){const b=k*1.047+a;rond(c,x+a*30+Math.cos(b)*13,y-30+Math.sin(b)*9,15,4.5,k%2?'#3f8a4a':'#52a055',b*.7)}rond(c,x+a*30,y-28,4,4,'#6a4428')}
    ligne(c,-13,-1,13,21,'#b8402e',6);ligne(c,13,-1,-13,21,'#b8402e',6);ponton(c,0,o.ry*.86,0,o.ry+48,22)}
  o.img=cn;o.iw=w;o.ih=h;o.rive=contour(o,1.02,0,6)}

/* ---------- l'eau ---------- */
const TONS={aube:{haut:'#2b7f9e',bas:'#1d5f8c',voile:'rgba(255,150,140,.16)',nuit:0},jour:{haut:'#1c93b0',bas:'#146a98',voile:null,nuit:0},soir:{haut:'#27688e',bas:'#1a3f70',voile:'rgba(255,120,70,.2)',nuit:.25},nuit:{haut:'#12395c',bas:'#0b2444',voile:'rgba(14,20,66,.44)',nuit:1}};
let ton=TONS.jour;
function tuile(){const n=256,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.strokeStyle='rgba(190,245,255,.55)';x.lineCap='round';
  for(let k=0;k<44;k++){const px=al(k)*n,py=al(k+50)*n,q=12+al(k+90)*24;x.lineWidth=.8+al(k+7)*1.6;x.globalAlpha=.22+al(k+3)*.3;
    for(const dx of[-n,0,n])for(const dy of[-n,0,n]){x.beginPath();x.moveTo(px+dx-q,py+dy);x.bezierCurveTo(px+dx-q*.3,py+dy-q*.5,px+dx+q*.3,py+dy+q*.4,px+dx+q,py+dy-q*.1);x.stroke()}}
  return c}
/* les reflets : une grande nappe peinte d'avance, qu'on fait seulement glisser */
let moire=null;
function peindreMoire(){const m=tuile();moire=document.createElement('canvas');moire.width=768;moire.height=Math.ceil((VH*1.12+256)/256)*256;const c=moire.getContext('2d');c.globalAlpha=.34*(1-ton.nuit*.5);for(let x=0;x<moire.width;x+=256)for(let y=0;y<moire.height;y+=256)c.drawImage(m,x,y)}
let fond=null;
function peindreFond(){fond=document.createElement('canvas');fond.width=(MW+1800)/6;fond.height=(MH+1800)/6;const c=fond.getContext('2d');c.scale(1/6,1/6);c.translate(900,900);
  const d=c.createLinearGradient(0,0,0,MH);d.addColorStop(0,ton.bas);d.addColorStop(.62,ton.haut);d.addColorStop(1,ton.bas);c.fillStyle=d;c.fillRect(-900,-900,MW+1800,MH+1800);
  /* grandes nappes sombres et claires */
  for(let k=0;k<30;k++){const x=al(k+200)*MW,y=al(k+240)*MH,q=90+al(k)*170,r=c.createRadialGradient(x,y,0,x,y,q);r.addColorStop(0,k%2?'rgba(8,36,70,.28)':'rgba(90,220,215,.16)');r.addColorStop(1,k%2?'rgba(8,36,70,0)':'rgba(90,220,215,0)');c.fillStyle=r;c.fillRect(x-q,y-q,q*2,q*2)}}
function eau(s,vx,vy,z){
  const l=390/z,h=VH/z;g.drawImage(fond,(vx+900)/6,(vy+900)/6,l/6,h/6,vx,vy,l,h);
  /* les reflets qui glissent */
  if(z>.6){const ox=Math.floor((vx-s*7)/256)*256+s*7,oy=Math.floor((vy-s*3)/256)*256+s*3;g.drawImage(moire,ox,oy)}
  if(z>.6)for(let i=Math.floor(vx/64);i<=(vx+l)/64;i++)for(let j=Math.floor(vy/64);j<=(vy+h)/64;j++){const n=i*131+j*17,p=Math.sin(s*(.8+al(n))+al(n+4)*6.3);if(p<.6)continue;const x=i*64+al(n+1)*60,y=j*64+al(n+2)*60,a=(p-.6)*2.2,q=2+a*3;
    g.strokeStyle=`rgba(235,252,255,${a*.8})`;g.lineWidth=1;g.beginPath();g.moveTo(x-q,y);g.lineTo(x+q,y);g.moveTo(x,y-q*.6);g.lineTo(x,y+q*.6);g.stroke()}
}
function ombre(x,y,a,e,s,k,alpha){g.save();g.translate(x,y);g.rotate(a);g.scale(e,e);g.fillStyle=`rgba(4,28,52,${alpha*.75})`;const q=Math.sin(s*7+k)*2.6;g.beginPath();g.moveTo(11,0);g.quadraticCurveTo(3,-5.5,-8,-1.2+q*.3);g.lineTo(-15,-4+q);g.lineTo(-13,q);g.lineTo(-15,4+q);g.lineTo(-8,1.2+q*.3);g.quadraticCurveTo(3,5.5,11,0);g.fill();g.restore()}
function faune(s){
  for(let k=0;k<16;k++){const cx=al(k+11)*(MW-200)+100,cy=al(k+31)*(MH-500)+100,R=25+al(k)*55,v=(al(k+5)>.5?1:-1)*(.18+al(k+6)*.2);
    for(let i=0;i<4;i++){const a=s*v+i*.42+k,x=cx+Math.cos(a)*(R+i*7),y=cy+Math.sin(a)*(R+i*7)*.7;ombre(x,y,Math.atan2(Math.cos(a)*.7*v,-Math.sin(a)*v),.8+al(k+i)*.6,s,i+k,.32)}}
  /* les dauphins, de temps en temps */
  const c=Math.floor(s/9),u=(s%9)/1.6;if(u<1){const x0=boat.x+(al(c)-.5)*330,y0=boat.y-120-al(c+2)*140;for(let i=0;i<2;i++){const v=u-i*.13;if(v<0||v>.87)continue;const x=x0+v*130+i*18,y=y0+i*26,z=Math.sin(v/.87*3.1416);
    rond(g,x,y,14*(1-z*.3),5,`rgba(4,28,52,${.35*(1-z*.5)})`);g.save();g.translate(x,y-z*30);g.rotate((v/.87-.5)*1.5);rond(g,0,0,18,6,'#5f7f9a');rond(g,2,2,14,3.4,'#cfe0ea');poly(g,[[-3,-5],[-9,-13],[5,-5]],'#4a6a86');poly(g,[[-16,0],[-25,-7],[-21,0],[-25,7]],'#4a6a86');rond(g,12,-1.5,1.2,1.2,'#10202c');g.restore();
    if(v<.12||v>.75)for(let j=0;j<8;j++)rond(g,x+Math.cos(j)*16,y+Math.sin(j*2)*5,1.8,1.8,'rgba(235,252,255,.8)')}}
}
/* le cargo, le ferry, les bouées et les cailloux */
function trafic(s){
  const x=((s*13)%2300)-400,y=880+Math.sin(s*.05)*30;g.save();g.translate(x,y);
  for(let i=0;i<26;i++){g.globalAlpha=.5*(1-i/26);for(const c of[-1,1])ligne(g,-95-i*11,c*(14+i*2.4),-103-i*11,c*(17+i*2.7),'#eafcff',2.4)}g.globalAlpha=1;
  rond(g,6,20,112,30,'rgba(5,30,50,.3)');poly(g,[[-100,-26],[78,-26],[118,0],[78,26],[-100,26]],'#22385a');poly(g,[[-94,-21],[74,-21],[106,0],[74,21],[-94,21]],'#b8a89c');ligne(g,-100,27,78,27,'#a83a2c',4);
  for(let i=0;i<5;i++)for(let j=0;j<3;j++){const col=['#c8503c','#2e80a0','#e0a030','#478c6a','#8a3a5c'][(i*2+j*3)%5];bar(g,-48+i*23,-20+j*14,21,12,col,1);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(-48+i*23,-20+j*14,21,3)}
  bar(g,-90,-17,34,34,'#f4f0e8',4);bar(g,-84,-11,12,22,'#2a3c58',2);rond(g,-66,0,6,6,'#c0392b');rond(g,-66,0,3,3,'#20222c');g.restore();
  for(const[bx,by]of[[620,1420],[880,1420],[640,430],[960,780],[420,900]]){const b=Math.sin(s*2+bx)*1.6;g.strokeStyle='rgba(230,250,255,.5)';g.lineWidth=1;g.beginPath();g.ellipse(bx,by+4,12+b,5,0,0,7);g.stroke();rond(g,bx,by+b,7,7,'#e0483a');rond(g,bx,by-2+b,3.4,3.4,'#f8f2e6');if(ton.nuit&&Math.sin(s*3+by)>.5)halo(bx,by+b,18,'255,90,70')}
  for(const[rx,ry,n]of[[610,860,7],[980,330,5],[120,880,6],[1380,880,5],[520,1500,3],[1150,1560,6],[180,1580,4]])for(let i=0;i<n;i++){const px=rx+(al(rx+i)-.5)*70,py=ry+(al(ry+i*3)-.5)*46,q=6+al(i+rx)*13;
    g.strokeStyle=`rgba(235,252,255,${.35+.2*Math.sin(s*2+i)})`;g.lineWidth=2;g.beginPath();g.ellipse(px,py+3,q+3+Math.sin(s*2+i),q*.62,0,0,7);g.stroke();rond(g,px,py+2,q,q*.66,'#70665f');rond(g,px-1,py-2,q*.82,q*.52,'#a89c90');rond(g,px-q*.3,py-q*.34,q*.36,q*.22,'#d0c4b4')}
}
function mouettes(s){for(let k=0;k<7;k++){const cx=al(k+70)*MW,cy=al(k+80)*MH,a=s*(.25+al(k)*.2)+k*2,x=cx+Math.cos(a)*110,y=cy+Math.sin(a)*70,b=Math.sin(s*5+k*3)*5;
  rond(g,x+34,y+46,9,3,'rgba(5,30,50,.18)');g.save();g.translate(x,y);g.rotate(a+1.57);g.strokeStyle='#f8f6f0';g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(-13,3-b);g.quadraticCurveTo(-6,-5,0,0);g.quadraticCurveTo(6,-5,13,3-b);g.stroke();rond(g,0,1,2.2,4.6,'#f8f6f0');g.restore()}}
const nuage=document.createElement('canvas');
function peindreNuage(){nuage.width=110;nuage.height=60;const c=nuage.getContext('2d');c.scale(.25,.25);for(let i=0;i<5;i++){const x=110+i*55,y=120+Math.sin(i*2)*30,r=c.createRadialGradient(x,y,0,x,y,90);r.addColorStop(0,'rgba(6,24,50,.14)');r.addColorStop(1,'rgba(6,24,50,0)');c.fillStyle=r;c.fillRect(x-90,y-90,180,180)}}
function nuages(s){for(let k=0;k<6;k++){const x=((al(k+120)*2200+s*(7+k))%2300)-400,y=al(k+130)*MH;g.drawImage(nuage,x-110,y-120,440,240)}}
function halo(x,y,r,rgb){const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,`rgba(${rgb},.75)`);d.addColorStop(.3,`rgba(${rgb},.22)`);d.addColorStop(1,`rgba(${rgb},0)`);g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2)}

/* ---------- ton bateau ---------- */
const boat={x:750,y:1450,a:0,v:0,vx:0,vy:0,lat:0},sillage=[],gerbes=[];
let cap=null,dest=null;   /* où l'on va, et l'île visée */
let zmin=1,plan=false;
/* le manche : il naît sous le pouce. Le turbo : une réserve qui se recharge. Les secousses : quand on tape la côte. */
let manche=null,turbo=0,reserve=1,secousse=0;
function turboter(){if(reserve<1||etat!=='menu')return;reserve=0;turbo=1.5;secousse=.35;vibre([30,40,60])}
function naviguer(dt){
  let veut=null,gaz=0;
  if(etat==='menu'){
    if(manche&&vueLarge()&&!manche.bouton&&(manche.actif||performance.now()-manche.quand>170)){manche.actif=true;cap=null;dest=null;const q=(manche.x-195)/125,c=Math.abs(q)<.1?0:borne(q-Math.sign(q)*.1,-1,1);manche.cote=c;veut=boat.a+c*1.25;gaz=1-Math.abs(c)*.25}
    else if(manche&&manche.actif&&!vueLarge()){const dx=manche.x-manche.ox,dy=manche.y-manche.oy,d=Math.hypot(dx,dy);if(d>6){veut=Math.atan2(dx,-dy);gaz=Math.min(1,d/52)}}
    else if(cap){const dx=cap.x-boat.x,dy=cap.y-boat.y,d=Math.hypot(dx,dy);
      if(d<22){cap=null;if(dest){const o=dest;dest=null;boat.v=boat.vx=boat.vy=0;vibre(30);o.fait()}}
      else{veut=Math.atan2(dx,-dy);gaz=Math.min(1,.2+d/190)}}
  }
  if(turbo>0){turbo-=dt;if(veut===null){veut=boat.a;gaz=1}else gaz=1}else reserve=Math.min(1,reserve+dt/6);
  if(veut!==null){const e=Math.atan2(Math.sin(veut-boat.a),Math.cos(veut-boat.a)),vit=manche&&manche.actif&&vueLarge()?.8*Math.abs(manche.cote||0):2.4+Math.min(1.6,Math.abs(boat.v)/90);boat.a+=borne(e,-dt*vit,dt*vit);if(Math.abs(e)>2)gaz*=.35}
  /* la vitesse se découpe en deux : ce qui va devant, et ce qui dérape sur le côté */
  const fx=Math.sin(boat.a),fy=-Math.cos(boat.a);let av_=boat.vx*fx+boat.vy*fy,cote=boat.vx*-fy+boat.vy*fx;
  const but=(turbo>0?340:200)*gaz;
  av_+=borne(but-av_,-dt*(veut===null?110:240),dt*(turbo>0?520:190));cote*=Math.exp(-dt*(vueLarge()?6:cap&&!manche?5:1.9));
  if(etat!=='menu'){av_*=Math.pow(.02,dt);cote*=Math.pow(.02,dt)}
  boat.lat=cote;boat.v=Math.max(0,av_);boat.vx=fx*av_-fy*cote;boat.vy=fy*av_+fx*cote;
  boat.x+=boat.vx*dt;boat.y+=boat.vy*dt;
  for(const o of ILES){const R=o.rx*1.16+18,S=o.ry*1.16+18,ex=(boat.x-o.x)/R,ey=(boat.y-o.y)/S,q=Math.hypot(ex,ey);if(q<1&&q>0){boat.x=o.x+ex/q*R;boat.y=o.y+ey/q*S;
    let nx=ex/R,ny=ey/S;const n=Math.hypot(nx,ny);nx/=n;ny/=n;const choc=-(boat.vx*nx+boat.vy*ny);
    if(choc>0){const r=cap&&!manche?1:1.35;boat.vx+=nx*choc*r;boat.vy+=ny*choc*r;if(choc>90&&!cap){secousse=Math.min(.5,choc/500);vibre(50);eclabousse(boat.x-nx*30,boat.y-ny*30,14)}}
    /* en pilote automatique, on glisse le long de la côte pour la contourner */
    if(cap&&!manche&&etat==='menu'){const sens=(cap.x-boat.x)*-ny+(cap.y-boat.y)*nx>0?1:-1;boat.x+=-ny*sens*120*dt;boat.y+=nx*sens*120*dt}}}
  boat.x=borne(boat.x,30,MW-30);boat.y=borne(boat.y,40,MH-30);
  if(boat.v>18)sillage.push({x:boat.x-Math.sin(boat.a)*38,y:boat.y+Math.cos(boat.a)*38,a:boat.a,t:0,f:Math.min(1.25,boat.v/180)});
  if(Math.abs(boat.lat)>45||turbo>0)eclabousse(boat.x-fx*(turbo>0?44:10)-fy*Math.sign(-boat.lat)*18,boat.y-fy*(turbo>0?44:10)+fx*Math.sign(-boat.lat)*18,2);
  for(const p of sillage)p.t+=dt;while(sillage.length&&sillage[0].t>1.6)sillage.shift();
  for(const p of gerbes){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.93;p.vy*=.93}while(gerbes.length&&(gerbes[0].t>.6||gerbes.length>90))gerbes.shift();
  secousse=Math.max(0,secousse-dt);
  const m=document.getElementById('menu');m.classList.toggle('roule',!!(manche&&manche.actif));
  const l=boat.y>1280?'joliette':'calanque';if(l!==lieu&&etat==='menu'){lieu=l;compteur()}
}
function eclabousse(x,y,n){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=20+Math.random()*90;gerbes.push({x:x+Math.random()*8-4,y:y+Math.random()*8-4,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0})}}

/* ---------- les bancs de poissons : des mouettes tournent au-dessus. On y pêche plus vite et ça se vend plus cher ---------- */
const bancs=[];
function nouveauBanc(){for(let k=0;k<40;k++){const x=120+Math.random()*(MW-240),y=330+Math.random()*1100;
  if(ILES.some(o=>Math.hypot((x-o.x)/(o.rx+170),(y-o.y)/(o.ry+170))<1)||bancs.some(b=>Math.hypot(x-b.x,y-b.y)<400)||Math.hypot(x-boat.x,y-boat.y)<330)continue;bancs.push({x,y,fin:t+40000+Math.random()*20000,reste:3});return}}
const surBanc=()=>bancs.find(b=>Math.hypot(boat.x-b.x,boat.y-b.y)<130)||null;
function videBanc(){const b=surBanc();if(b&&--b.reste<=0)bancs.splice(bancs.indexOf(b),1)}
function majBancs(){for(let i=bancs.length-1;i>=0;i--)if(t>bancs[i].fin&&!(peche()&&surBanc()===bancs[i]))bancs.splice(i,1);if(bancs.length<2&&intro===null)nouveauBanc()}
function dessinBancs(s){for(const b of bancs){const d=g.createRadialGradient(b.x,b.y,0,b.x,b.y,110);d.addColorStop(0,'rgba(160,255,230,.3)');d.addColorStop(1,'rgba(160,255,230,0)');g.fillStyle=d;g.fillRect(b.x-110,b.y-110,220,220);
  for(let i=0;i<14;i++){const a=s*(1.1+al(i)*.5)*(i%2?1:-1)+i,r=16+al(i+3)*55;ombre(b.x+Math.cos(a)*r,b.y+Math.sin(a)*r*.7,a+(i%2?1.57:-1.57),.9,s*2,i,.55)}
  for(let i=0;i<3;i++){const u=(s*.8+i*.37)%1,n=Math.floor(s*.8+i*.37)+i*9,x=b.x+(al(n)-.5)*110,y=b.y+(al(n+5)-.5)*70;
    if(u<.35){const h=Math.sin(u/.35*3.14)*22;g.save();g.translate(x+u*40,y-h);g.rotate((u/.35-.5)*2);rond(g,0,0,9,3.2,'#e4f2fa');poly(g,[[-8,0],[-14,-4],[-14,4]],'#8fb4cc');g.restore()}
    else{g.strokeStyle=`rgba(235,252,255,${(1-u)*.9})`;g.lineWidth=1.4;g.beginPath();g.ellipse(x+14,y,(u-.35)*34,(u-.35)*19,0,0,7);g.stroke()}}}}
function oiseauxBancs(s){for(const b of bancs)for(let k=0;k<5;k++){const a=s*(1.3+k*.09)+k*1.25,x=b.x+Math.cos(a)*(38+k*9),y=b.y-24+Math.sin(a)*(26+k*5),f=Math.sin(s*7+k*2)*5;
  rond(g,x+20,y+52,8,3,'rgba(5,30,50,.22)');g.save();g.translate(x,y);g.rotate(a+3.14);g.strokeStyle='#fdfbf4';g.lineWidth=2.8;g.lineCap='round';g.beginPath();g.moveTo(-12,3-f);g.quadraticCurveTo(-6,-5,0,0);g.quadraticCurveTo(6,-5,12,3-f);g.stroke();rond(g,0,1,2.2,4.4,'#fdfbf4');rond(g,0,-4,1,1.6,'#eaa764');g.restore()}}
/* les repères à l'écran : une flèche vers le banc hors champ, le manche, le turbo, le bouton pour accoster */
const boutonTurbo=()=>({x:344,y:VH-272,r:30});
const quaiProche=()=>ILES.find(o=>Math.hypot(boat.x-o.quai[0],boat.y-o.quai[1])<95);
const pastilleQuai=()=>({x:195,y:VH-272,w:150,h:40});
function reperes(s,vx,vy,z){
  for(const b of bancs){const x=(b.x-vx)*z,y=(b.y-vy)*z;if(x>0&&x<390&&y>200&&y<VH-240)continue;
    const cx=195,cy=VH/2,a=Math.atan2(y-cy,x-cx),k=Math.max(125,Math.min(165/Math.abs(Math.cos(a)||.001),(VH/2-190)/Math.abs(Math.sin(a)||.001))),px=cx+Math.cos(a)*k,py=cy+Math.sin(a)*k,m=Math.round(Math.hypot(b.x-boat.x,b.y-boat.y)/10)*5;
    rond(g,px,py,17+Math.sin(s*4)*1.5,17+Math.sin(s*4)*1.5,'rgba(255,246,232,.95)');g.save();g.translate(px,py);g.rotate(a);poly(g,[[20,-7],[30,0],[20,7]],'#fff6e8');g.restore();
    rond(g,px-1,py,8,4,'#1d7f9a');poly(g,[[px-8,py],[px-13,py-5],[px-13,py+5]],'#1d7f9a');g.fillStyle='#fff';g.font='500 10px Oswald,sans-serif';g.textAlign='center';g.fillText(m+' m',px,py+31)}
  const u=boutonTurbo(),pret_=reserve>=1;rond(g,u.x,u.y,u.r,u.r,pret_?'#eaa764':'rgba(6,14,26,.75)');g.strokeStyle=pret_?'#fff6e8':'#eaa764';g.lineWidth=3;g.beginPath();g.arc(u.x,u.y,u.r-2,-1.571,-1.571+6.283*reserve);g.stroke();
  poly(g,[[u.x+3,u.y-17],[u.x-9,u.y+1],[u.x-1,u.y+1],[u.x-4,u.y+12],[u.x+9,u.y-5],[u.x+1,u.y-5]],pret_?'#14100c':'rgba(255,246,232,.5)');g.fillStyle=pret_?'#14100c':'rgba(255,246,232,.6)';g.font='500 9px Oswald,sans-serif';g.textAlign='center';g.fillText('TURBO',u.x,u.y+22);
  const q=quaiProche(),b=surBanc();
  if(q&&boat.v<90){const p=pastilleQuai();bar(g,p.x-p.w/2,p.y-p.h/2,p.w,p.h,'#fff6e8',20);g.fillStyle='#14100c';g.font='500 15px Oswald,sans-serif';g.fillText('⚓ ACCOSTER',p.x,p.y+5)}
  else if(b){bar(g,101,VH-291,188,38,'rgba(6,30,40,.85)',19);g.fillStyle='#a8ffe0';g.font='500 13px Oswald,sans-serif';g.fillText('BANC ! LANCE TA LIGNE',195,VH-267)}
  if(manche&&manche.actif){g.strokeStyle='rgba(255,246,232,.55)';g.lineWidth=2;g.beginPath();g.arc(manche.ox,manche.oy,52,0,7);g.stroke();rond(g,manche.ox,manche.oy,52,52,'rgba(6,14,26,.22)');rond(g,manche.x,manche.y,23,23,'rgba(255,246,232,.9)')}
}
function eauBateau(){for(const p of gerbes){const u=p.t/.6;rond(g,p.x,p.y,3*(1-u)+.6,3*(1-u)+.6,`rgba(240,253,255,${1-u})`)}for(const p of sillage){const u=p.t/1.6,c=Math.cos(p.a),s=Math.sin(p.a),e=9+u*30,a=(1-u)*.7*p.f;
  for(const k of[-1,1])rond(g,p.x+c*e*k,p.y+s*e*k,2+u*2.4,4.6,`rgba(232,250,255,${a})`,p.a-k*.35);
  if(u<.35)rond(g,p.x+Math.sin(p.t*40)*5,p.y+Math.cos(p.t*31)*5,4-u*6,4-u*6,`rgba(255,255,255,${(1-u*2.8)*.8})`)}}
const couleur=(k,d)=>{const v=av&&av[k];return typeof v==='string'?v:(Perso.PALETTES[k]||[])[v]||d};
function capitaine(x,y,a,s){g.save();g.translate(x,y);g.rotate(a);const veste=couleur('veste','#24508c'),peau=couleur('peau','#d8a878'),chev=couleur('cheveux','#2b1d12'),chap=av&&av.chapeau|0;
  rond(g,3,5,13,10,'rgba(20,10,20,.3)');for(const k of[-1,1]){rond(g,k*5,-3+Math.sin(s*2)*.4*k,3.6,6,couleur('pantalon','#2c3654'));rond(g,k*5,-8,3.4,3.8,'#2a1a14')}
  for(const k of[-1,1]){ligne(g,k*10,1,k*11,-8,veste,6);rond(g,k*11,-9,2.8,2.8,peau)}
  rond(g,0,1,13,8.5,veste);rond(g,0,-1,10,5,mel(veste,'#ffffff',.16));if(av&&(av.haut|0)===8)for(const q of[-4,0,4])ligne(g,-10,1+q,10,1+q,'rgba(248,242,230,.85)',1.4);
  rond(g,0,0,7.4,7.4,peau);rond(g,0,1.4,7.2,6.4,chev);if(chap){const c=couleur('chapeauC','#a83a30');rond(g,0,0,7.6,7.4,c);rond(g,-2,-2,4,3.6,mel(c,'#ffffff',.22));rond(g,0,-6.4,4.6,2.6,mel(c,'#000000',.18))}else rond(g,-2,-1,3.6,3,mel(chev,'#ffffff',.18));
  g.restore()}
function bateau(s,vers){const roule=Math.sin(s*2)*.018;g.save();g.translate(boat.x,boat.y);g.rotate(boat.a+roule);g.scale(1-Math.min(.14,Math.abs(boat.lat)/900),turbo>0?1.05:1);
  const forme=(k,dx,dy)=>{g.beginPath();g.moveTo(dx,-52*k+dy);g.bezierCurveTo(24*k+dx,-28*k+dy,25*k+dx,22*k+dy,15*k+dx,43*k+dy);g.quadraticCurveTo(dx,49*k+dy,-15*k+dx,43*k+dy);g.bezierCurveTo(-25*k+dx,22*k+dy,-24*k+dx,-28*k+dy,dx,-52*k+dy);g.fill()};
  g.fillStyle='rgba(4,26,46,.32)';forme(1.03,7,10);g.strokeStyle=`rgba(235,252,255,${.35+.15*Math.sin(s*3)})`;g.lineWidth=2.4;g.beginPath();g.ellipse(0,0,28+Math.sin(s*2.4),55,0,0,7);g.stroke();
  g.fillStyle='#1c4a78';forme(1.04,0,3);g.fillStyle='#f8f4ea';forme(1,0,0);g.fillStyle='#d0432f';forme(.89,0,0);g.fillStyle='#f8f4ea';forme(.82,0,0);
  const d=g.createLinearGradient(-18,0,18,0);d.addColorStop(0,'#9a6a46');d.addColorStop(.45,'#d09c6a');d.addColorStop(1,'#a8764e');g.fillStyle=d;forme(.75,0,0);
  g.save();g.beginPath();g.ellipse(0,0,17,37,0,0,7);g.clip();for(let x=-15;x<18;x+=5)ligne(g,x,-42,x,42,'rgba(70,40,20,.35)',.8);g.restore();
  poly(g,[[0,-46],[12,-25],[-12,-25]],'#e8d8bc');ligne(g,0,-44,0,-27,'#8a5a3c',2);for(const y of[-17,24])bar(g,-17,y,34,6,'#8a5a3c',2);
  /* le seau, la corde, la glacière, la lanterne, le moteur */
  rond(g,-9,-10,5.4,5.4,'#8a96a8');rond(g,-9,-10,3.8,3.8,'#2a5a78');g.strokeStyle='#e8d09c';g.lineWidth=2;for(const q of[5,2.6]){g.beginPath();g.arc(9,-9,q,0,7);g.stroke()}
  bar(g,-11,30,15,10,'#2c7ab0',2);bar(g,-11,30,15,3,'#f8f4ea',2);bar(g,6,32,7,7,'#2a2e3a',2);rond(g,9.5,35.5,2.2,2.2,'#ffd070');
  bar(g,-6,42,12,14,'#2a2e3a',4);bar(g,-4,43,8,4,'#6a7080',2);ligne(g,0,42,0,32,'#4a4e5a',3);
  g.restore();
  const a=vers?Math.atan2(vers[0]-boat.x,-(vers[1]-boat.y)):boat.a;capitaine(boat.x,boat.y+2,a,s);if(ton.nuit)halo(boat.x,boat.y,70,'255,200,110')}

/* ---------- la pêche, depuis le bord ---------- */
const sauteur=document.createElement('canvas');
function grand(s,x,y,n){g.font='500 '+n+'px Oswald,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=10;g.fillText(s,x,y);g.shadowBlur=0}
const peche=()=>['lance','attente','mord','combat','mouette'].includes(etat);
function cibles(s){
  let fx=vise.x,fy=vise.y;
  if(etat==='lance'){fx=boat.x+(vise.x-boat.x)*vol;fy=boat.y+(vise.y-boat.y)*vol-Math.sin(vol*Math.PI)*90}
  if(etat==='combat'){fx+=(boat.x-fx)*prise*.62+Math.sin(s*7)*12*(1+tension);fy+=(boat.y-fy)*prise*.62+Math.cos(s*9)*8;if(saut){fx+=saut.s==='gauche'?-44:saut.s==='droite'?44:0;fy-=saut.s==='haut'?55:0}}
  if(etat==='mord'){fx+=Math.sin(s*34)*2;fy+=Math.cos(s*29)*2}
  return[fx,fy]}
function canne(s,fx,fy){
  const a=Math.atan2(fy-boat.y,fx-boat.x),c=Math.cos(a),n=Math.sin(a),plie=etat==='combat'?tension*16:etat==='mord'?5+Math.sin(s*30)*3:0;
  const x0=boat.x+c*8-n*7,y0=boat.y+n*8+c*7,x1=boat.x+c*52,y1=boat.y+n*52,mx=(x0+x1)/2-n*plie,my=(y0+y1)/2+c*plie-6,tx=x1-n*plie*.6,ty=y1+c*plie*.6;
  g.lineCap='round';g.strokeStyle='rgba(4,26,46,.35)';g.lineWidth=3;g.beginPath();g.moveTo(x0+5,y0+10);g.quadraticCurveTo(mx+8,my+16,tx+9,ty+18);g.stroke();
  for(const[col,w]of[['#3a2414',3.6],[['#d8b060','#4a90c0','#3a3a48','#f0d070'][jeu.canne],2]]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx,my,tx,ty);g.stroke()}
  rond(g,x0+c*9,y0+n*9,3.6,3.6,'#b8c0cc');rond(g,x0+c*9,y0+n*9,1.6,1.6,'#4a5060');
  return[tx,ty]}
function pecher(s){
  if(etat==='pret'){g.save();g.setLineDash([8,10]);g.lineDashOffset=-s*24;g.strokeStyle='rgba(255,240,214,.75)';g.lineWidth=2;g.beginPath();g.arc(boat.x,boat.y,150,0,7);g.stroke();g.restore();return}
  if(!peche())return;const[fx,fy]=cibles(s),dans=etat!=='lance';
  if(etat==='attente'){const u=borne(1-(quand-t)/3500,0,1),a=s*.7,d=80-u*66;ombre(fx+Math.cos(a)*d,fy+Math.sin(a)*d,a+3.14+Math.sin(s*3)*.2,1.3,s,1,.25+u*.3)}
  if(etat==='mord')ombre(fx+9,fy+6,3.7+Math.sin(s*22)*.2,1.6,s*3,1,.6);
  if(dans){g.lineWidth=1.3;for(let i=0;i<3;i++){const c=(s*(etat==='mord'?60:18)+i*12)%36;g.strokeStyle=`rgba(235,252,255,${.8*(1-c/36)})`;g.beginPath();g.ellipse(fx,fy,6+c,(6+c)*.6,0,0,7);g.stroke()}}
  if(etat==='combat'){const gros=1.6+POISSONS[poisson][4]*.7;ombre(fx,fy+8,Math.atan2(fy-boat.y,fx-boat.x)+Math.sin(s*11)*.5,gros,s*2.4,2,.6);for(let i=0;i<18;i++)rond(g,fx+Math.sin(s*17+i*2)*24,fy+Math.cos(s*13+i*3)*15,1.8,1.8,'rgba(240,253,255,.85)')}
  const[tx,ty]=canne(s,fx,fy),mou=etat==='combat'?0:18;
  g.strokeStyle=etat==='combat'&&tension>.75?'#ff7a68':'rgba(255,250,236,.9)';g.lineWidth=1.1;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo((tx+fx)/2,(ty+fy)/2+mou,fx,fy);g.stroke();
  if(etat!=='combat'){const b=Math.sin(s*3)*1.4+(etat==='mord'?4:0);rond(g,fx,fy+b,5,5,'#f8f2e6');g.fillStyle='#e0483a';g.beginPath();g.arc(fx,fy+b,5,Math.PI,0);g.fill();ligne(g,fx,fy+b-5,fx,fy+b-10,'#2a2a30',1.4)}
  if(etat==='combat'&&saut){if(saut.s==='haut'){g.save();g.translate(fx,fy-10);g.rotate(-.5);g.drawImage(sauteur,-44,-22,88,44);g.restore()}grand(SENS[saut.s][0],fx,fy-48,52)}
  if(etat==='mord')grand('!',fx,fy-24,46);
}

/* ---------- la caméra et l'image ---------- */
const cam={x:750,y:1430,z:1};let intro=null;const DUREE=3200;
function finIntro(){intro=null;document.getElementById('menu').classList.remove('entree')}
function taille(){const d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);K=cv.width/390;VH=cv.height/K;zmin=Math.min(390/MW,(VH-300)/MH);
  if(typeof Scene!=='undefined'){Scene.actualiser();ton=TONS[Scene.moment_()]||TONS.jour}
  if(document.body.dataset.lieu!=='port'){peindreMoire();peindreFond();peindreNuage();ILES.forEach(peindreIle)}}
let attendre=0;addEventListener('resize',()=>{clearTimeout(attendre);attendre=setTimeout(taille,120)});
function cadrer(dt,ms){
  let x=boat.x+boat.vx*.42,y=boat.y+boat.vy*.42+(etat==='menu'?35:0),z=1-Math.min(.22,boat.v/1400);
  if(peche()||etat==='pret'){z=1.12;if(peche()&&etat!=='mouette'){x=(boat.x+vise.x)/2;y=(boat.y+vise.y)/2+20}}
  if(plan&&etat==='menu'){x=MW/2;y=MH/2;z=zmin}
  const k=1-Math.pow(.02,dt);cam.x+=(x-cam.x)*k;cam.y+=(y-cam.y)*k;cam.z+=(z-cam.z)*k;
  if(intro!==null){if(!intro)intro=ms;const u=doux(Math.min(1,(ms-intro)/DUREE));cam.z=zmin*Math.pow(1/zmin,u);cam.x=MW/2+(boat.x-MW/2)*u;cam.y=MH/2+(boat.y+35-MH/2)*u;if(u>=1)finIntro()}
}
/* le coin haut-gauche de la vue, dans le monde */
function vue(){const l=390/cam.z,h=VH/cam.z;const j=secousse*14,jx=Math.sin(t*.09)*j,jy=Math.cos(t*.113)*j;return[(l>=MW?(MW-l)/2:borne(cam.x-l/2,0,MW-l))+jx,(h>=MH?(MH-h)/2:borne(cam.y-h/2,0,MH-h))+jy,cam.z]}
const haut=()=>{const m=document.getElementById('heure');return(m&&m.offsetTop?m.offsetTop:52)*390/innerWidth};
const mini=()=>({x:390-14-84,y:haut()+92,w:84,h:112});
function etiquettes(vx,vy,z){for(const o of ILES){let x=(o.x-vx)*z,y=(o.y-o.ry*(z<.6?.2:1)-(o.id==='port'?70:34)-vy)*z;if(o.id==='port'&&z>.6)y=(o.y-60-vy)*z;
  o.et=null;if(x<-40||x>430||y<150||y>VH-200)continue;g.font='500 '+(z<.6?9.5:11)+'px Oswald,sans-serif';const nom=z<.6?o.nom.split(' · ').pop():o.nom,w=g.measureText(nom).width+18;x=borne(x,w/2+6,384-w/2);
  g.shadowColor='rgba(0,0,0,.35)';g.shadowBlur=8;g.shadowOffsetY=3;bar(g,x-w/2,y-11,w,21,dest===o?'#eaa764':'#fff6e8',10.5);g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetY=0;poly(g,[[x-4,y+9],[x+4,y+9],[x,y+15]],dest===o?'#eaa764':'#fff6e8');
  g.fillStyle='#1c1008';g.textAlign='center';g.fillText(nom,x,y+3.8);o.et=[x-w/2-6,y-18,w+12,36]}}
function minicarte(vx,vy,z){const m=mini(),k=m.w/MW;if(plan){bar(g,m.x,m.y-6,m.w,26,'#eaa764',13);g.fillStyle='#14100c';g.font='500 12px Oswald,sans-serif';g.textAlign='center';g.fillText('FERMER',m.x+m.w/2,m.y+11);return}bar(g,m.x-3,m.y-3,m.w+6,m.h+6,'rgba(6,12,22,.85)',12);bar(g,m.x,m.y,m.w,m.h,ton.haut,9);
  for(const o of ILES){rond(g,m.x+o.x*k,m.y+o.y*k,o.rx*k*1.2,o.ry*k*1.2,'#e8d4a8');rond(g,m.x+o.x*k,m.y+o.y*k,o.rx*k*.7,o.ry*k*.7,o.id==='port'?'#c4603e':'#7a9a56')}
  g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1;g.strokeRect(m.x+borne(vx,0,MW)*k,m.y+borne(vy,0,MH)*k,Math.min(m.w,390/z*k),Math.min(m.h,VH/z*k));
  for(const b of bancs){const p=2.6+Math.sin(t/180)*1.2;rond(g,m.x+b.x*k,m.y+b.y*k,p,p,'#a8ffe0')}g.save();g.translate(m.x+boat.x*k,m.y+boat.y*k);g.rotate(boat.a);poly(g,[[0,-6],[4,4],[-4,4]],'#ff5a44');g.restore();
  g.fillStyle='rgba(255,255,255,.75)';g.font='500 9px Oswald,sans-serif';g.textAlign='center';g.fillText('CARTE',m.x+m.w/2,m.y+m.h+15)}
function dessin(ms){
  requestAnimationFrame(dessin);const dt=Math.min(.05,(ms-t)/1000||0);t=ms;maj(dt);
  if(etat==='fiche'&&document.getElementById('fiche').classList.contains('page'))return;   /* un écran couvre tout : inutile de peindre la mer */
  const s=ms/1000;if(document.body.dataset.lieu==='port'){if(Ville.ouverte)Ville.dessin(s,dt);return}if(window.Haut)return;   /* la mer est dessinée par haut.js */
  naviguer(dt);majBancs();cadrer(dt,ms);const[vx,vy,z]=vue();
  const large=vueLarge();document.getElementById('menu').classList.toggle('large',large);
  if(large){if(intro!==null)finIntro();Large.dessin(s,dt);dessinMouette(s);return}
  g.setTransform(K*z,0,0,K*z,-vx*K*z,-vy*K*z);
  eau(s,vx,vy,z);faune(s);
  const voit=(o)=>o.x+o.iw/2>vx&&o.x-o.iw/2<vx+390/z&&o.y+o.ih/2>vy&&o.y-o.ih/2<vy+VH/z;
  for(const o of ILES)if(voit(o)){g.save();g.translate(o.x,o.y);g.drawImage(o.img,-o.iw/2,-o.ih/2,o.iw,o.ih);
    /* l'écume qui respire sur la côte */
    for(const[e,a,v]of[[1.005,.75,14],[1.055,.35,-9]]){g.save();g.translate(0,6);g.scale(e+Math.sin(s*1.4+e*9)*.006,e+Math.sin(s*1.4+e*9)*.006);g.translate(0,-6);g.setLineDash([22,14,7,18]);g.lineDashOffset=s*v;g.strokeStyle=`rgba(240,253,255,${a})`;g.lineWidth=3;g.stroke(o.rive);g.restore()}g.restore()}
  trafic(s);dessinBancs(s);eauBateau();
  if(cap&&etat==='menu'){const p=(s*1.6)%1;g.strokeStyle=`rgba(255,226,180,${1-p})`;g.lineWidth=2.4;g.beginPath();g.ellipse(cap.x,cap.y,8+p*18,(8+p*18)*.6,0,0,7);g.stroke();rond(g,cap.x,cap.y,4,3,'#ffd9a0')}
  bateau(s,peche()?cibles(s):null);pecher(s);mouettes(s);oiseauxBancs(s);nuages(s);
  /* la lumière de l'heure, puis les lampes par-dessus */
  g.setTransform(K,0,0,K,0,0);
  if(ton.voile){g.globalCompositeOperation='source-atop';g.fillStyle=ton.voile;g.fillRect(0,0,390,VH);g.globalCompositeOperation='source-over'}
  if(ton.nuit){g.setTransform(K*z,0,0,K*z,-vx*K*z,-vy*K*z);g.globalCompositeOperation='lighter';
    for(const o of ILES)if(voit(o))for(const[x,y]of o.lum)halo(o.x+x,o.y+y,13+ton.nuit*9,'255,190,100');
    const ph=ILES[3],a=s*.6;if(ton.nuit>.5)for(const b of[a,a+3.1416]){const d=g.createRadialGradient(ph.x,ph.y-108,0,ph.x,ph.y-108,420);d.addColorStop(0,'rgba(255,235,170,.4)');d.addColorStop(1,'rgba(255,235,170,0)');poly(g,[[ph.x,ph.y-108],[ph.x+Math.cos(b-.11)*420,ph.y-108+Math.sin(b-.11)*420],[ph.x+Math.cos(b+.11)*420,ph.y-108+Math.sin(b+.11)*420]],d)}
    g.globalCompositeOperation='source-over';g.setTransform(K,0,0,K,0,0)}
  if(etat==='menu'&&intro===null){let d=g.createLinearGradient(0,0,0,210);d.addColorStop(0,'rgba(5,12,24,.78)');d.addColorStop(1,'rgba(5,12,24,0)');g.fillStyle=d;g.fillRect(0,0,390,210);
    d=g.createLinearGradient(0,VH-230,0,VH);d.addColorStop(0,'rgba(5,12,24,0)');d.addColorStop(.55,'rgba(5,12,24,.66)');d.addColorStop(1,'rgba(5,12,24,.92)');g.fillStyle=d;g.fillRect(0,VH-230,390,230);
    etiquettes(vx,vy,z);if(!plan)reperes(s,vx,vy,z);minicarte(vx,vy,z)}
  dessinMouette(s);
}

function dessinMouette(s){g.setTransform(K,0,0,K,0,0);
  if(etat==='mouette'&&mouette){const a=Math.min(1,(t-mouette.debut)/(mouette.fin-mouette.debut)),mx=430-a*210,my=VH*.24+a*VH*.28+Math.sin(s*9)*6,b=Math.sin(s*14)*14;
    mouette.x=mx;mouette.y=my;g.fillStyle='#f1ece4';g.beginPath();g.moveTo(mx-28,my-b);g.quadraticCurveTo(mx-11,my-11,mx,my-2);g.quadraticCurveTo(mx+11,my-11,mx+28,my-b);g.quadraticCurveTo(mx+10,my,mx+3,my+7);g.lineTo(mx-4,my+7);g.quadraticCurveTo(mx-10,my,mx-28,my-b);g.fill();poly(g,[[mx-4,my+2],[mx-14,my+6],[mx-4,my+7]],'#eaa764')}}

/* ---------- le doigt ---------- */
const vueLarge=()=>typeof Large!=='undefined'&&Large.actif;
const enScene=e=>({x:e.clientX*390/innerWidth,y:e.clientY*390/innerWidth});
const enMonde=p=>{const[vx,vy,z]=vue();return{x:vx+p.x/z,y:vy+p.y/z}};
function aller(o){dest=o;cap={x:o.quai[0],y:o.quai[1]};plan=false;dire('Cap sur '+o.nom.split(' · ')[0].toLowerCase().replace(/(^| )\S/g,c=>c.toUpperCase()),1600)}
cv.addEventListener('pointerdown',e=>{
  if(intro!==null){finIntro();cam.z=1;cam.x=boat.x;cam.y=boat.y+35;return}
  cv.setPointerCapture(e.pointerId);const p=enScene(e);
  if(Ville.ouverte){Ville.appui(e,p);return}
  if(vueLarge()&&['pret','attente','mord','combat'].includes(etat)){Peche.appui(e,p);return}
  if(etat==='menu'&&vueLarge()){if(!manche)manche={id:e.pointerId,ox:p.x,oy:p.y,x:p.x,y:p.y,actif:false,quand:performance.now(),bouton:Large.surBouton(p.x,p.y)};else Large.toucher(p.x,p.y)}
  else if(etat==='menu'){const m=mini(),u=boutonTurbo();if(p.x>m.x-8&&p.x<m.x+m.w+8&&p.y>m.y-8&&p.y<m.y+m.h+20){plan=!plan;return}
    if(!plan&&Math.hypot(p.x-u.x,p.y-u.y)<u.r+12){turboter();return}
    const q=quaiProche(),b=pastilleQuai();if(!plan&&q&&boat.v<90&&Math.abs(p.x-b.x)<b.w/2+8&&Math.abs(p.y-b.y)<b.h/2+8){cap=null;dest=null;boat.v=boat.vx=boat.vy=0;vibre(30);q.fait();return}
    if(!manche)manche={id:e.pointerId,ox:p.x,oy:p.y,x:p.x,y:p.y,actif:false}}
  else if(etat==='pret'&&vueLarge()){vise=Large.viser(p.x,p.y);ecran('lance');vol=0;dire('')}
  else if(etat==='pret'){const w=enMonde(p);let dx=w.x-boat.x,dy=w.y-boat.y,d=Math.hypot(dx,dy)||1;const n=borne(d,75,150);vise={x:boat.x+dx/d*n,y:boat.y+dy/d*n};ecran('lance');vol=0;dire('')}
  else if(etat==='attente'){pret();dire('Ligne remontée',1500)}
  else if(etat==='mord'){sprite(sauteur,poisson,true);combattre();parti=p}
  else if(etat==='combat'){tient=true;parti=p}
  else if(etat==='mouette'&&Math.hypot(p.x-mouette.x,p.y-mouette.y)<55){mouette=null;jeu.sous+=5;dire('Touchée · +5 €',1500);garder()}
});
cv.addEventListener('pointermove',e=>{const p=enScene(e);
  if(Ville.ouverte){Ville.glisse(e,p);return}
  if(vueLarge()&&etat!=='menu'){Peche.glisse(e,p);return}
  if(manche&&e.pointerId===manche.id){manche.x=p.x;manche.y=p.y;const dx=p.x-manche.ox,dy=p.y-manche.oy,d=Math.hypot(dx,dy);
    if(d>12&&!manche.actif&&!manche.bouton){manche.actif=true;cap=null;dest=null;plan=false;dire('')}
    if(d>52){manche.ox=p.x-dx/d*52;manche.oy=p.y-dy/d*52}}
  else if(etat==='combat'&&saut&&parti){const dx=p.x-parti.x,dy=p.y-parti.y,seuil=35,geste=dy<-seuil&&-dy>Math.abs(dx)?'haut':dx<-seuil?'gauche':dx>seuil?'droite':null;
    if(geste===saut.s){saut=null;prise+=.14;tension=Math.max(0,tension-.2);parti=p;sautQuand=t+1800+Math.random()*1800;vibre(30)}}});
/* un doigt posé puis relevé sans glisser : on va là (une île, ou un point sur la mer) */
function lacher(e,annule){
  if(Ville.ouverte){Ville.lache(e,annule);return}
  if(vueLarge()&&etat!=='menu'){Peche.lache(e,annule);return}
  if(manche&&e.pointerId===manche.id){const m=manche;manche=null;
    if(!annule&&!m.actif&&etat==='menu'&&vueLarge()){if(!Large.toucher(m.ox,m.oy)&&m.oy>Large.horizon()+12){const w=Large.monde(m.ox,m.oy);dest=null;cap={x:borne(w.x,30,MW-30),y:borne(w.y,40,MH-30)}}}
    else if(!annule&&!m.actif&&etat==='menu'){const p={x:m.ox,y:m.oy},w=enMonde(p),o=ILES.find(o=>o.et&&p.x>o.et[0]&&p.x<o.et[0]+o.et[2]&&p.y>o.et[1]&&p.y<o.et[1]+o.et[3])||ILES.find(o=>Math.hypot((w.x-o.x)/(o.rx*1.1),(w.y-o.y)/(o.ry*1.1))<1);
      if(o)aller(o);else{dest=null;cap={x:borne(w.x,30,MW-30),y:borne(w.y,40,MH-30)};plan=false}}
    return}
  tient=false;parti=null}
/* sans ça, le « clic » que le téléphone ajoute après le doigt tombe sur le bouton qui vient d'apparaître dessous */
cv.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});
cv.addEventListener('pointerup',e=>lacher(e));cv.addEventListener('pointercancel',e=>lacher(e,true));
addEventListener('contextmenu',e=>e.preventDefault());
window.Mer={moi(a){av=apparence(a)},boat,ILES,aller,bancs};
