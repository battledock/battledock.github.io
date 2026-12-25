/* La mer vue de derrière ton bateau (port.html). Ne fait que dessiner et traduire le doigt :
   la navigation, les bancs et la pêche restent dans mer.js / partie.js. Trois lumières selon l'heure. */
const Large=(()=>{
const F_=300,D=90,TOUR=Math.round(F_*Math.PI*2);
const TU=400,MG=24;   /* largeur d'une tuile du panorama, et son débord */
let chemin=0,appris=false,pano=null,cle='',zones=[],penche=0,angle=0,tps=0;
const HZ=()=>Math.round(VH*.49),HF=()=>(VH-130-HZ())*D;
const T={
 soir:{ciel:['#1b1a45','#5a3470','#c4557a','#f4905a','#ffd48a'],astre:[330,30,'#fff2cc','rgba(255,170,80,.75)'],roche:['#8a4a68','#4a2a52','#241634'],eau:['#f2a066','#a85670','#3a2a5c','#0c1030'],brille:'255,214,150',nuage:['rgba(255,150,120,.55)','rgba(120,60,120,.55)'],etoiles:30,nuit:1},
 nuit:{ciel:['#030720','#0a1640','#17336a','#2c5c8c','#5a94a8'],astre:[190,26,'#f4fbff','rgba(150,200,255,.55)'],roche:['#27496e','#142a4c','#081430'],eau:['#3f7896','#17426a','#08204a','#020a20'],brille:'190,235,255',nuage:['rgba(90,140,190,.35)','rgba(20,40,80,.5)'],etoiles:220,nuit:1},
 jour:{ciel:['#2a6ec4','#4f9be0','#8cc6ee','#cfe8ee','#ffeccc'],astre:[206,24,'#fffdf0','rgba(255,240,190,.34)'],roche:['#e8ddd0','#c8b4ac','#8a7884'],eau:['#9fe0dc','#2fb4bc','#0c708c','#063452'],brille:'255,255,240',nuage:['rgba(255,255,255,.75)','rgba(200,220,245,.55)'],etoiles:0,nuit:0}};
const moment=()=>{const m=Scene.moment_();return m==='jour'||m==='nuit'?m:'soir'};
const E=(x,y,a,b,c)=>rond(g,x,y,a,b,c),P=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))},K_=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.stroke(new Path2D(d))};
const lg=(y0,y1,...s)=>{const d=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>d.addColorStop(i/(s.length-1),c));return d};
const lum=(x,y,r,c)=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,c);d.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='lighter';g.fillStyle=d;g.fillRect(x-r,y-r,2*r,2*r);g.globalCompositeOperation='source-over'};

/* un rocher de calanque */
function falaise(x0,x1,h,coul,base,pins,grain){let n_=grain;const hz=()=>(n_=(n_*16807)%2147483647)/2147483647;const pts=[[x0,base]],n=12;for(let i=0;i<=n;i++){const u=i/n,env=Math.pow(Math.sin(Math.PI*Math.min(.97,Math.max(.03,u))),.55);pts.push([x0+(x1-x0)*u,base-h*env*(.72+hz()*.42)])}pts.push([x1,base]);
  const p=new Path2D();pts.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));g.fillStyle=lg(base-h,base,coul[0],coul[1]);g.fill(p);g.save();g.clip(p);
  for(let i=0;i<26;i++){const x=x0+hz()*(x1-x0),y=base-hz()*h,l=(.1+hz()*.3)*h;P(`M ${x} ${y} l ${l*.25} ${l} l ${-l*.45} ${-l*.2} Z`,i%3?coul[2]+'66':'rgba(255,240,220,.16)')}g.restore();
  if(pins){const k=Math.min(1,h/100);for(let i=1;i<n;i++)if(hz()<.7){const[x,y]=pts[i+1];for(let j=0;j<4;j++)E(x+(hz()-.5)*16*k,y+(2+hz()*5)*k,(3+hz()*5)*k,(2+hz()*3)*k,coul[2])}}}

/* le panorama complet (ciel, astre, côte lointaine, mer et reflets), peint une fois : on le fait tourner avec le cap */
function tuile(t,x0){
  const h=HZ(),H=Math.round(VH),c=document.createElement('canvas'),d=Math.min(2,K),W=TOUR,L_=TU+2*MG;c.width=Math.round(L_*d);c.height=Math.round(H*d);const x=c.getContext('2d');x.scale(d,d);x.translate(MG-x0,0);
  let n_=41;const hz=()=>(n_=(n_*16807)%2147483647)/2147483647;
  const dessine=(f)=>{f(0);f(TOUR);f(-TOUR)};
  x.fillStyle=(()=>{const q=x.createLinearGradient(0,0,0,h);t.ciel.forEach((v,i)=>q.addColorStop(i/(t.ciel.length-1),v));return q})();x.fillRect(x0-MG,0,L_,h);
  const e=(a,b,rx,ry,v)=>rond(x,a,b,rx,ry,v);
  for(let i=0;i<t.etoiles*4;i++){const sx=hz()*TOUR,sy=hz()*h*.7,r=hz()*1.1,a=.2+hz()*.7*(1-sy/h);dessine(o=>e(sx+o,sy,r,r,`rgba(255,255,255,${a})`))}
  const[ay_,ar,ac,ah]=t.astre,ax=262,ay=ay_*h/372;
  dessine(o=>{for(const r of[190,70]){const q=x.createRadialGradient(ax+o,ay,0,ax+o,ay,r);q.addColorStop(0,ah);q.addColorStop(1,'rgba(0,0,0,0)');x.globalCompositeOperation='lighter';x.fillStyle=q;x.fillRect(ax+o-r,ay-r,2*r,2*r)}x.globalCompositeOperation='source-over';e(ax+o,ay,ar,ar,ac);if(t===T.nuit){e(ax+o-8,ay-6,6,6,'rgba(140,180,210,.35)');e(ax+o+9,ay+8,4,4,'rgba(140,180,210,.35)')}});
  /* les nuages : peints au quart de la taille puis agrandis, ça les adoucit sans filtre de flou (beaucoup trop lent) */
  const nu=document.createElement('canvas');nu.width=Math.ceil(W/4);nu.height=Math.ceil(h/4);const y_=nu.getContext('2d');y_.scale(.25,.25);
  for(let i=0;i<90;i++){const sx=hz()*TOUR,sy=50+hz()*(h-125),w=30+hz()*80,l=[0,1,2,3,4].map(k=>[(hz()-.5)*w,hz()*6,w*(.25+hz()*.3),3+hz()*5,t.nuage[k<2?0:1]]);dessine(o=>l.forEach(([a,b,r,s,v])=>rond(y_,sx+o+a,sy+b,r,s,v)))}
  x.drawImage(nu,0,0,nu.width*4,nu.height*4);
  /* la côte au loin */
  for(let i=0;i<9;i++){const sx=i*TOUR/9+hz()*80;if(Math.abs(sx-ax)<120||Math.abs(sx-TOUR-ax)<120)continue;const w=90+hz()*110,ht=18+hz()*34,pts=[[sx,h]];for(let k=1;k<9;k++)pts.push([sx+w*k/9,h-ht*Math.sin(Math.PI*k/9)*(.7+hz()*.5)]);pts.push([sx+w,h]);
    dessine(o=>poly(x,pts.map(([a,b])=>[a+o,b]),mel(t.roche[1],t.ciel[3],.45)))}
  /* la mer, puis le reflet du ciel dedans */
  const q=x.createLinearGradient(0,h,0,H);t.eau.forEach((v,i)=>q.addColorStop(i/(t.eau.length-1),v));x.fillStyle=q;x.fillRect(x0-MG,h,L_,H-h);
  const im=document.createElement('canvas');im.width=c.width;im.height=Math.round(h*d);im.getContext('2d').drawImage(c,0,0,c.width,im.height,0,0,c.width,im.height);
  for(let y=0;y<190;y+=2){const u=y/190,dx=Math.sin(y*.55)*(1+u*9)+Math.sin(y*.17)*u*7;x.globalAlpha=.65*(1-u);x.drawImage(im,0,(h-y*1.15-3)*d,im.width,4,x0-MG+dx,h+y,L_,2)}x.globalAlpha=1;
  const l=x.createLinearGradient(0,h-6,0,h+18);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(.3,`rgba(${t.brille},.32)`);l.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=l;x.fillRect(x0-MG,h-6,L_,24);
  return c}

const peindre=t=>Array.from({length:Math.ceil(TOUR/TU)},(_,i)=>tuile(t,i*TU));
/* colle à l'écran la partie du tour que l'on regarde */
function fond(dec){const H=Math.round(VH),d=pano[0].height/H;
  for(let x=0;x<390;){const u=(dec+x)%TOUR,i=Math.floor(u/TU),dans=u-i*TU,w=Math.min(390-x,TU-dans,TOUR-u);
    g.drawImage(pano[i],(MG+dans)*d,0,w*d,pano[i].height,x,0,w+.6,H);x+=w}}

/* le monde vu depuis le bateau */
function proj(x,y){const dx=x-boat.x,dy=y-boat.y,fx=Math.sin(angle),fy=-Math.cos(angle),av_=dx*fx+dy*fy,cote=-dx*fy+dy*fx,d=av_+D;if(d<30)return null;return{x:195+cote*F_/d,y:HZ()+HF()/d,k:F_/d,d,av:av_,cote}}
function monde(px,py){const d=HF()/Math.max(14,py-HZ()),av_=Math.max(20,d-D),cote=(px-195)*d/F_,fx=Math.sin(angle),fy=-Math.cos(angle);return{x:boat.x+fx*av_-fy*cote,y:boat.y+fy*av_+fx*cote}}

const NOMS={port:'LE PORT',momo:'CHEZ MOMO',fanny:'CHEZ FANNY',phare:'LE PHARE',if:'CHÂTEAU D’IF',tresor:'L’ÎLE AU TRÉSOR'};
function ile(o,t,s){
  const c=proj(o.x,o.y);if(!c||c.av<20)return null;
  const w=Math.min(520,o.rx*2*c.k),x=c.x;if(x+w/2<-20||x-w/2>410)return null;
  const h=borne(o.rx*c.k*.5,10,132),devant=Math.max(40,c.av-o.ry*.9)+D,base=HZ()+borne(HF()/devant*.55,3,105),loin=borne((c.d-500)/1400,0,.55);
  const roche=t.roche.map(v=>mel(v,t.ciel[3],loin)),k=borne(h/90,.2,1.25);
  g.globalAlpha=.3;g.save();g.translate(0,base*1.45);g.scale(1,-.45);falaise(x-w/2,x+w/2,h,roche,base,false,o.rx*7+3);g.restore();g.globalAlpha=1;
  falaise(x-w/2,x+w/2,h,roche,base,o.id!=='tresor',o.rx*7+3);
  E(x,base,w*.52,2.5*k+1,`rgba(${t.brille},.5)`);
  const haut_=base-h*.86,maison=(mx,my,mur)=>{g.fillStyle=mur;g.fillRect(mx-9*k,my-13*k,18*k,13*k);poly(g,[[mx-11*k,my-13*k],[mx,my-22*k],[mx+11*k,my-13*k]],'#a8483c');g.fillStyle='#ffd890';g.fillRect(mx-5*k,my-9*k,3.5*k,5*k);g.fillRect(mx+2*k,my-9*k,3.5*k,5*k)};
  let cime=haut_;
  if(o.id==='phare'){const y=haut_+6*k;P(`M ${x-9*k} ${y} L ${x-5*k} ${y-46*k} L ${x+5*k} ${y-46*k} L ${x+9*k} ${y} Z`,t===T.jour?'#fffaf0':'#e8d0c0');P(`M ${x-8*k} ${y-46*k} L ${x} ${y-60*k} L ${x+8*k} ${y-46*k} Z`,'#b83c34');g.fillStyle='#fff4c8';g.fillRect(x-6*k,y-45*k,12*k,7*k);
    cime=y-60*k;if(t.nuit){lum(x,y-42*k,34*k,'rgba(255,220,140,.8)');g.globalCompositeOperation='lighter';const a=Math.sin(s*.7),q=g.createLinearGradient(x,0,x+260*a,0);q.addColorStop(0,'rgba(255,230,170,.32)');q.addColorStop(1,'rgba(255,230,170,0)');poly(g,[[x,y-44*k],[x+260*a,y-44*k-34],[x+260*a,y-44*k+26],[x,y-40*k]],q);g.globalCompositeOperation='source-over'}}
  else if(o.id==='port'){['#f4dcae','#eaa47c','#f6eee0','#a9cfd0','#e58f78','#efc56f','#d9b4c0'].forEach((m,i)=>maison(x+(i-3)*w*.11,base-3-(i%3)*h*.16,m));if(t.nuit)lum(x,base-h*.3,w*.35,'rgba(255,180,100,.28)')}
  else if(o.id==='if'){const y=haut_+10*k,m=t===T.jour?'#d8c4a8':'#8a6a78';g.fillStyle=m;g.fillRect(x-28*k,y-22*k,56*k,22*k);for(const q of[-30,14]){g.fillRect(x+q*k,y-36*k,16*k,36*k);for(let i=0;i<3;i++)g.fillRect(x+(q+i*6.4)*k,y-40*k,3.4*k,5*k)}g.fillStyle='#ffd890';g.fillRect(x-3*k,y-14*k,6*k,8*k);cime=y-40*k}
  else if(o.id==='tresor'){const y=haut_+8*k;K_(`M ${x} ${y} q ${4*k} ${-18*k} ${-2*k} ${-34*k}`,'#5a3a24',4*k);for(const[a,b]of[[-20,6],[-12,-12],[8,-13],[20,4]])K_(`M ${x-2*k} ${y-34*k} q ${a*k*.5} ${(b-8)*k} ${a*k} ${b*k}`,'#2f6a44',3.4*k);cime=y-48*k}
  else{maison(x,haut_+12*k,o.id==='momo'?'#f4dcae':'#eaa47c');cime=haut_-10*k;if(t.nuit)lum(x,haut_,22*k,'rgba(255,190,100,.7)')}
  return{o,x,y:cime,base,d:c.d}}

function texte(s,x,y,n,w,col,al_,esp){g.font=w+' '+n+'px Oswald,sans-serif';g.fillStyle=col;g.textAlign=al_||'center';if('letterSpacing'in g)g.letterSpacing=(esp||0)+'px';g.fillText(s,x,y);if('letterSpacing'in g)g.letterSpacing='0px'}
const pastille=(x,y,s,fond_,col,w_)=>{g.font='700 11px Oswald,sans-serif';const w=w_||g.measureText(s).width+30;bar(g,x-w/2,y-13,w,26,fond_,13);texte(s,x,y+4,11,700,col,'center',1);return[x-w/2-6,y-20,w+12,40]};

function banc(b,t,s){const p=proj(b.x,b.y);if(!p||p.av<10||p.x<-60||p.x>450)return false;const k=borne(p.k,.14,1.5);
  for(let i=0;i<3;i++){g.strokeStyle=`rgba(180,255,230,${.6-i*.16})`;g.lineWidth=1.3;g.beginPath();g.ellipse(p.x,p.y,(22+i*20+Math.sin(s*2+i)*3)*k,(6+i*5.5)*k,0,0,7);g.stroke()}
  lum(p.x,p.y,70*k,'rgba(120,255,210,.3)');
  const u=(s*.7+b.x*.01)%1.4;if(u<1){g.save();g.translate(p.x+(u-.5)*50*k,p.y-Math.sin(u*Math.PI)*44*k);g.rotate((u-.5)*1.7);g.scale(k*1.2,k*1.2);P('M -18 0 Q 0 -13 17 0 Q 0 10 -18 0 Z',lg(-10,8,'#f4fcff','#5a90b0'));P('M -16 0 L -28 -9 L -25 0 L -28 8 Z','#7ab0c8');E(10,-2,1.6,1.6,'#102030');g.restore()}
  for(let i=0;i<3;i++){const a=s*(1.2+i*.1)+i*2.1,x=p.x+Math.cos(a)*(20+i*9)*k,y=p.y-(70+i*12)*k+Math.sin(a)*7,f=Math.sin(s*7+i)*3;K_(`M ${x-8*k} ${y+f*k} q ${4*k} ${-6*k} ${8*k} 0 q ${4*k} ${-6*k} ${8*k} 0`,'#fdfbf4',1.4)}
  return true}

/* toi, de dos */
const coul=(k,d)=>{const v=av&&av[k];return typeof v==='string'?v:((Perso.PALETTES[k]||[])[v]||d)},hex=(k,d)=>{const c=coul(k,d);return /^#[0-9a-f]{6}$/i.test(c)?c:d};
const CHAP=['','#c8402e','#a83030','#9a3a2a','#3a4a68','#8a6a40','#2a2e3a','#22242c'];
function toi(x,sol,s,bout){
  const veste=hex('veste','#c02638'),pant=hex('pantalon','#34415c'),chaus=hex('chaussures','#6a4028'),peau=hex('peau','#c89068'),chev=hex('cheveux','#3a2418'),chap=av&&av.chapeau|0,coif=av&&av.coiffe|0;
  const corps=(d,c,x0,x1)=>{const q=new Path2D(d),d2=g.createLinearGradient(x0,0,x1,0);d2.addColorStop(0,mel(c,'#07060e',.55));d2.addColorStop(.5,mel(c,'#07060e',.18));d2.addColorStop(1,c);g.fillStyle=d2;g.fill(q);g.save();g.clip(q);g.translate(-1.3,.6);g.strokeStyle='rgba(255,190,130,.85)';g.lineWidth=1.5;g.stroke(q);g.restore()};
  g.save();g.translate(x,sol);g.scale(1.12,1.12);E(-4,1,34,6,'rgba(0,0,0,.45)');
  corps('M -15 -62 C -16 -44 -17 -26 -17 -8 L -5 -8 C -4 -26 -2 -44 0 -56 L 0 -64 Z',pant,-18,2);corps('M -18 -10 L -5 -10 L -4 -2 Q -4 1 -8 1 L -18 1 Q -21 0 -20 -4 Z',chaus,-20,-4);
  corps('M 0 -64 L 0 -56 C 2 -44 4 -26 6 -8 L 18 -8 C 17 -28 16 -46 14 -62 Z',pant,0,19);corps('M 5 -10 L 18 -10 L 21 -4 Q 22 1 18 1 L 8 1 Q 5 1 5 -2 Z',chaus,5,22);
  g.translate(0,Math.sin(s*2)*.5);
  if(!bout){ligne(g,25,-62,54,-168,'#2a1a14',2.6);ligne(g,25,-62,54,-168,'rgba(255,190,130,.6)',.8);K_(`M 54 -168 Q ${60+Math.sin(s*1.7)*3} -140 ${52+Math.sin(s*1.3)*4} -104`,'rgba(230,235,245,.55)',.6);E(27,-70,4.5,4.5,'#7a828e')}
  corps('M -20 -108 C -13 -117 -6 -118 -6 -122 L 6 -122 C 7 -118 15 -116 21 -108 C 24 -92 20 -76 17 -58 Q 0 -54 -17 -58 C -20 -76 -23 -92 -20 -108 Z',veste,-22,22);
  ligne(g,-16,-61,16,-61,'rgba(20,5,10,.6)',2.5);
  corps('M 19 -108 C 27 -102 28 -86 29 -72 L 27 -62 L 21 -62 C 21 -74 19 -82 16 -92 Z',mel(veste,'#000000',.08),16,29);E(25,-60,3.6,4.4,peau);
  corps('M -19 -108 C -28 -100 -28 -84 -27 -70 L -26 -58 L -20 -58 C -20 -72 -17 -84 -15 -94 Z',mel(veste,'#000000',.22),-28,-15);E(-23,-55,3.4,4.2,mel(peau,'#000000',.2));
  ligne(g,-12,-114,14,-72,'#2a1c18',3.4);corps('M 2 -88 C 14 -96 30 -88 30 -74 C 30 -62 18 -58 10 -62 C 2 -68 -2 -82 2 -88 Z','#6a6048',0,30);
  corps('M -5 -124 L 5 -124 L 6 -115 Q 0 -112 -6 -115 Z',peau,-6,6);E(-10.5,-131,2,3.2,mel(peau,'#000000',.2));E(11,-131,2,3.2,peau);
  corps('M -10 -134 C -11 -148 11 -149 11 -135 C 11 -127 8 -121 0 -121 C -7 -121 -10 -126 -10 -134 Z',coif===20?peau:chev,-11,11);
  if(coif===16)corps('M -16 -134 C -20 -160 20 -162 17 -135 C 15 -124 -14 -123 -16 -134 Z',chev,-18,18);
  else if([5,6,7,8,9,12,13,15,17].includes(coif))corps(`M -11 -136 C -12 -150 12 -151 12 -136 L ${coif===5?13:14} ${coif===7?-96:-110} Q 0 ${coif===7?-90:-106} -13 ${coif===7?-96:-110} Z`,chev,-13,14);
  if(chap){const c=CHAP[chap]||CHAP[1];corps(chap===4?'M -14 -120 C -20 -158 22 -160 14 -120 Q 0 -112 -14 -120 Z':'M -11 -138 C -12 -153 13 -154 12 -139 Q 0 -143 -11 -138 Z',chap===4?veste:c,-14,14);if(chap===5)P('M -18 -139 Q 0 -146 19 -139 Q 0 -134 -18 -139 Z',c)}
  g.restore()}

/* le pointu : renvoie le bout de la canne à l'écran */
function pointu(t,s,enPeche){
  const b=VH-84,v=Math.min(1,boat.v/200);
  E(195,b+52,128,20,'rgba(2,6,20,.5)');
  for(const c of[-1,1])for(let i=0;i<30;i++){const u=((i*.137+s*(.15+v))%1),a=.18+v*.5;K_(`M ${195+c*(92+u*130)} ${b+24+u*62+Math.sin(i*9)*6} q ${c*9} 2 ${c*(10+(i%5)*3)} 8`,`rgba(235,248,255,${a*(1-u)})`,1+(i%3)*.7)}
  g.save();g.translate(195,b+20+Math.sin(s*1.7)*2.5);g.rotate(penche+Math.sin(s*1.1)*.008);g.translate(-195,-b-20);
  P(`M 98 ${b} C 112 ${b-78} 160 ${b-150} 195 ${b-176} C 230 ${b-150} 278 ${b-78} 292 ${b} Z`,lg(b-170,b,'#fff6e4','#d8c0a0'));
  const pont=new Path2D(`M 112 ${b-6} C 125 ${b-72} 164 ${b-134} 195 ${b-158} C 226 ${b-134} 265 ${b-72} 278 ${b-6} Z`);g.fillStyle=lg(b-158,b,'#5a2e20','#b4723e');g.fill(pont);g.save();g.clip(pont);for(let i=-7;i<=7;i++){ligne(g,195+i*5,b-160,195+i*16,b,'rgba(30,8,0,.5)',1.2);ligne(g,196+i*5,b-160,198+i*16,b,'rgba(255,200,140,.22)',.7)}g.restore();
  ligne(g,195,b-176,195,b-198,'#d8a860',5);E(195,b-200,4.5,4.5,'#d8a860');
  for(let k=0;k<4;k++){g.strokeStyle=k%2?'#e0c898':'#b89868';g.lineWidth=3;g.beginPath();g.ellipse(148,b-30,18-k*4,8-k*1.8,0,0,7);g.stroke()}
  P(`M 234 ${b-44} l 26 0 l -3 28 l -20 0 Z`,lg(b-44,b-16,'#8aa0b0','#3a4858'));E(247,b-44,13,4,'#c8d8e0');
  toi(192,b-30,s,enPeche);
  const coque=new Path2D(`M 94 ${b-4} Q 195 ${b+14} 296 ${b-4} C 292 ${b+34} 262 ${b+62} 226 ${b+66} L 164 ${b+66} C 128 ${b+62} 98 ${b+34} 94 ${b-4} Z`);g.fillStyle=lg(b,b+66,t===T.jour?'#2a8ac0':'#2c5c84','#0e2038');g.fill(coque);g.save();g.clip(coque);
  K_(`M 90 ${b+13} Q 195 ${b+32} 300 ${b+13}`,'#f4ead4',6);K_(`M 94 ${b+24} Q 195 ${b+43} 296 ${b+24}`,'#c03c38',5);for(let y=36;y<66;y+=9)K_(`M 96 ${b+y} Q 195 ${b+y+16} 294 ${b+y}`,'rgba(0,0,0,.28)',1.2);g.restore();
  K_(`M 94 ${b-4} Q 195 ${b+14} 296 ${b-4}`,'#d89c60',8);K_(`M 96 ${b-7} Q 195 ${b+10} 294 ${b-7}`,'rgba(255,235,200,.7)',1.5);
  const nom=(window.__nom||'').toUpperCase();if(nom)texte(nom,195,b+54,12,700,'#ffe2b4','center',4);
  ligne(g,116,b-6,116,b-36,'#2a1c14',3);g.fillStyle='#ffd890';g.fillRect(111,b-48,10,13);P(`M 108 ${b-48} l 8 -7 l 8 7 Z`,'#2a1c14');lum(116,b-41,t.nuit?48:12,'rgba(255,190,100,.7)');
  g.restore()}

/* la ligne à l'eau */
function peche_(s){
  if(etat==='pret'){g.save();g.setLineDash([8,10]);g.lineDashOffset=-s*24;g.strokeStyle='rgba(255,240,214,.8)';g.lineWidth=2;g.beginPath();g.ellipse(195,HZ()+HF()/(D+230),170,34,0,0,7);g.stroke();g.restore();return}
  if(!peche())return;
  const[wx,wy]=cibles(s);let p=proj(wx,etat==='lance'?wy+Math.sin(vol*Math.PI)*90:wy)||{x:195,y:VH-260,k:1};
  const k=borne(p.k,.5,1.4),fx=borne(p.x,30,360);let fy=borne(p.y,HZ()+26,VH-310);if(etat==='lance')fy-=Math.sin(vol*Math.PI)*110;
  const b=VH-84,plie=etat==='combat'?tension*46:etat==='mord'?14+Math.sin(s*30)*8:0,hx=220,hy=b-100,dir=fx<195?-1:1,tx=195+dir*64+(fx-195)*.12,ty=b-232+plie;
  g.strokeStyle='#2a1a14';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo((hx+tx)/2,(hy+ty)/2-24,tx+(fx-tx)*plie*.004,ty);g.stroke();
  if(etat!=='lance'){for(let i=0;i<3;i++){const c=(s*(etat==='mord'?60:18)+i*12)%36;g.strokeStyle=`rgba(235,252,255,${.85*(1-c/36)})`;g.lineWidth=1.3;g.beginPath();g.ellipse(fx,fy,(8+c)*k,(3+c*.34)*k,0,0,7);g.stroke()}}
  if(etat==='attente'){const u=borne(1-(quand-t)/3500,0,1),a=s*.7,d=(80-u*66)*k;E(fx+Math.cos(a)*d,fy+Math.sin(a)*d*.35,13*k,4*k,`rgba(4,16,40,${.3+u*.3})`)}
  if(etat==='mord')E(fx+12,fy+4,26*k,8*k,'rgba(4,16,40,.6)');
  if(etat==='combat'){const gros=1.4+POISSONS[poisson][4]*.6;E(fx,fy+5,20*gros*k,6*gros*k,'rgba(4,16,40,.6)');for(let i=0;i<18;i++)E(fx+Math.sin(s*17+i*2)*30*k,fy+Math.cos(s*13+i*3)*11*k-6,1.8,1.8,'rgba(240,253,255,.85)')}
  g.strokeStyle=etat==='combat'&&tension>.75?'#ff7a68':'rgba(255,250,236,.92)';g.lineWidth=1.1;g.beginPath();g.moveTo(tx+(fx-tx)*plie*.004,ty);g.quadraticCurveTo((tx+fx)/2,(ty+fy)/2+(etat==='combat'?0:26),fx,fy);g.stroke();
  if(etat!=='combat'){const q=Math.sin(s*3)*1.4+(etat==='mord'?5:0);E(fx,fy+q,6*k,6*k,'#f8f2e6');g.fillStyle='#e0483a';g.beginPath();g.arc(fx,fy+q,6*k,Math.PI,0);g.fill()}
  if(etat==='combat'&&saut){if(saut.s==='haut'){g.save();g.translate(fx,fy-20);g.rotate(-.5);g.drawImage(sauteur,-44,-22,88,44);g.restore()}grand(SENS[saut.s][0],fx,fy-56,52)}
  if(etat==='mord')grand('!',fx,fy-26,46)}

/* les boutons */
const BM=()=>({x:42,y:VH-36}),BT=()=>({x:348,y:VH-36});
function interface_(vus,t,s){
  g.fillStyle=lg(0,160,'rgba(6,8,28,.6)','rgba(6,8,28,0)');g.fillRect(0,0,390,160);
  const h=52;g.shadowColor='rgba(0,0,20,.55)';g.shadowBlur=10;texte('MARSEILLE',24,h-11,11,500,'#ffe2b4','left',5);texte(lieu==='joliette'?'LE PORT':'AU LARGE',23,h+37,42,700,'#fff','left',2);g.shadowBlur=0;
  /* le nom des îles en vue */
  const pris=[];for(const v of vus.sort((a,b)=>a.d-b.d)){const nom=NOMS[v.o.id],y=borne(v.y-18,h+112,VH-330),x=borne(v.x,62,328);if(pris.some(p=>Math.abs(p[0]-x)<112&&Math.abs(p[1]-y)<30))continue;pris.push([x,y]);
    const z=pastille(x,y,nom,dest===v.o?'#eaa764':'rgba(8,12,30,.72)',dest===v.o?'#1c1008':'#ffe2b4');zones.push({z,fait:()=>aller(v.o)})}
  /* un banc hors de vue : de quel côté tourner */
  if(!vus.banc&&bancs.length&&!surBanc()){const b=bancs.reduce((a,q)=>Math.hypot(q.x-boat.x,q.y-boat.y)<Math.hypot(a.x-boat.x,a.y-boat.y)?q:a),dx=b.x-boat.x,dy=b.y-boat.y,cote=dx*Math.cos(angle)+dy*Math.sin(angle),m=Math.round(Math.hypot(dx,dy)/10)*5,x=cote<0?62:328;
    const z=pastille(x,HZ()+60,cote<0?'‹ BANC '+m+' m':'BANC '+m+' m ›','rgba(6,40,44,.85)','#a8ffe0');zones.push({z,fait:()=>{cap={x:b.x,y:b.y};dest=null}})}
  const q=quaiProche();
  if(q&&boat.v<90){const z=pastille(195,VH-302,'⚓ ACCOSTER','#fff6e8','#14100c',150);zones.push({z,fait:()=>{cap=null;dest=null;boat.v=boat.vx=boat.vy=0;vibre(30);q.fait()}})}
  else if(surBanc())pastille(195,VH-302,'BANC ! LANCE TA LIGNE','rgba(6,30,40,.88)','#a8ffe0');
  const rondb=p=>{E(p.x,p.y,23,23,'rgba(8,12,30,.66)');g.strokeStyle='rgba(255,226,180,.4)';g.lineWidth=1;g.beginPath();g.arc(p.x,p.y,23,0,7);g.stroke()};
  const m=BM(),u=BT();rondb(m);rondb(u);
  K_(`M ${m.x-10} ${m.y-7} l 7 -3 l 6 3 l 7 -3 v 17 l -7 3 l -6 -3 l -7 3 Z M ${m.x-3} ${m.y-10} v 17 M ${m.x+3} ${m.y-7} v 17`,'#ffe2b4',1.6);
  P(`M ${u.x+3} ${u.y-12} L ${u.x-8} ${u.y+3} H ${u.x-1} L ${u.x-4} ${u.y+13} L ${u.x+8} ${u.y-3} H ${u.x+1} Z`,reserve>=1?'#ffe2b4':'rgba(255,226,180,.35)');
  g.strokeStyle='#eaa764';g.lineWidth=2.5;g.beginPath();g.arc(u.x,u.y,23,-1.571,-1.571+6.283*reserve);g.stroke();
  zones.push({z:[m.x-28,m.y-28,56,56],fait:()=>{plan=true;dire('')}},{z:[u.x-28,u.y-28,56,56],fait:turboter});
  /* le pilotage : deux flèches qui s'allument du côté où l'on tourne */
  if(manche&&manche.actif){appris=true;const c=manche.cote||0;for(const k of[-1,1]){const a=.2+Math.max(0,c*k)*.8,x=195+k*168,y=VH*.66;for(let i=0;i<2;i++)K_(`M ${x-k*6+k*i*11} ${y-13} l ${k*10} 13 l ${-k*10} 13`,`rgba(255,226,180,${a})`,3.5)}
    E(manche.x,manche.y,26,26,'rgba(255,246,232,.16)');g.strokeStyle='rgba(255,246,232,.7)';g.lineWidth=2;g.beginPath();g.arc(manche.x,manche.y,26,0,7);g.stroke()}
  else if(!appris){g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=8;texte('MAINTIENS POUR AVANCER',195,HZ()+44,15,700,'#fff','center',3);texte('GAUCHE OU DROITE POUR TOURNER',195,HZ()+64,11,500,'#ffe2b4','center',2);g.shadowBlur=0}}

function dessin(s,dt){
  tps=s;const t=T[moment()],k=moment()+Math.round(VH);if(k!==cle){cle=k;pano=peindre(t)}
  /* le regard suit le cap sans à-coups ; le bateau penche dans les virages */
  const e=Math.atan2(Math.sin(boat.a-angle),Math.cos(boat.a-angle));angle+=e*Math.min(1,dt*9);penche+=(borne(e*.35,-.07,.07)-penche)*Math.min(1,dt*5);
  zones=[];chemin+=boat.v*dt;const H=Math.round(VH),dec=Math.round((((angle*F_)%TOUR)+TOUR)%TOUR);
  g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;
  g.fillStyle=t.eau[3];g.fillRect(0,0,390,H+2);fond(dec);
  const h=HZ();
  for(let i=0;i<190;i++){const u=(i*.618+chemin*(.0009+(i%5)*.00012))%1,y=h+4+u*u*(VH-h),l=3+u*26,x=(((i*137.5-angle*F_*(.4+u)+Math.sin(s*.6+i)*16)%430)+430)%430-20;
    K_(`M ${x-l/2} ${y} q ${l/2} ${u*2.5} ${l} 0`,`rgba(${t.brille},${(.07+.22*(1-u))*(.5+.5*Math.sin(s*2+i))})`,.5+u*1.4)}
  const vus=[];for(const o of[...ILES].sort((a,b)=>Math.hypot(b.x-boat.x,b.y-boat.y)-Math.hypot(a.x-boat.x,a.y-boat.y))){const v=ile(o,t,s);if(v)vus.push(v)}
  for(const b of bancs)if(banc(b,t,s))vus.banc=true;
  if(cap&&etat==='menu'){const p=proj(cap.x,cap.y);if(p){const u=(s*1.6)%1;g.strokeStyle=`rgba(255,226,180,${1-u})`;g.lineWidth=2;g.beginPath();g.ellipse(p.x,p.y,(8+u*18)*p.k,(3+u*6)*p.k,0,0,7);g.stroke()}}
  /* la vitesse : des filets d'eau qui filent sur les côtés */
  const vit=Math.min(1,boat.v/220);if(vit>.15)for(let i=0;i<22;i++){const u=(i*.381+chemin*.004)%1,c=i%2?1:-1,x0=195+c*(105+(i%7)*14+u*u*110),y0=h+40+u*u*(VH-h);ligne(g,x0,y0,x0+c*u*u*26,y0+6+u*u*46,`rgba(240,250,255,${vit*u*.7})`,.6+u*2)}
  pointu(t,s,peche());peche_(s);
  const d=g.createRadialGradient(195,VH*.53,200,195,VH*.53,VH*.7);d.addColorStop(0,'rgba(0,0,0,0)');d.addColorStop(1,'rgba(2,3,14,.5)');g.fillStyle=d;g.fillRect(0,0,390,VH);
  if(etat==='menu')interface_(vus,t,s)}
const surBouton=(x,y)=>zones.some(q=>x>=q.z[0]&&x<=q.z[0]+q.z[2]&&y>=q.z[1]&&y<=q.z[1]+q.z[3]);
/* un doigt posé sans glisser */
function toucher(x,y){const q=zones.find(q=>x>=q.z[0]&&x<=q.z[0]+q.z[2]&&y>=q.z[1]&&y<=q.z[1]+q.z[3]);if(q){vibre(12);q.fait();return true}return false}
/* où part la ligne quand on touche l'eau */
function viser(x,y){const w=monde(x,Math.max(y,HZ()+30)),dx=w.x-boat.x,dy=w.y-boat.y,d=Math.hypot(dx,dy)||1,n=borne(d,150,300);return{x:boat.x+dx/d*n,y:boat.y+dy/d*n}}
return{get actif(){return !plan},surBouton,dessin,toucher,viser,monde,horizon:HZ,get zones(){return zones}}})();
