/* la carte du port, vue de dessus. Tout est en « pixels de carte ». */
(function(){
const L=960,H=960,N='#241418';
const al=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]};
const pin=g=>{const R=(x,y,l,n,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(l),Math.round(n))};
  const rond=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const l=Math.round(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry+ry*.6))));R(cx-l,cy+y,l*2,1,c)}};return{R,rond}};

/* où l'on peut marcher [x,y,l,h], et ce qui bloque */
const SOLS=[[16,150,928,462],[16,600,160,190],[232,600,36,190],[196,780,108,40],[478,600,36,150],[804,600,56,270],[778,860,108,60]];
const MURS=[];
const marche=(x,y)=>SOLS.some(([a,b,l,h])=>x>=a&&x<=a+l&&y>=b&&y<=b+h)&&!MURS.some(([a,b,l,h])=>x>a&&x<a+l&&y>b&&y<b+h);

/* les objets debout : triés par leur pied, on peut passer derrière */
const OBJETS=[];
function objet(x,pied,l,h,dessin,mur){const[c,g]=toile(l,h);dessin(pin(g),g);OBJETS.push({c,x:Math.round(x-l/2),y:pied-h,pied});if(mur)MURS.push([x-mur[0]/2,pied-mur[1],mur[0],mur[1]])}
function maison(x,pied,l,h,mur,toit,volet,nom,store){
  objet(x,pied,l+10,h+44,({R},g)=>{const W=l+10,T=h+44;
    R(4,T-h-1,l+2,h+1,N);R(5,T-h,l,h,mur);R(5,T-h,l,3,'rgba(0,0,0,.25)');R(l-3,T-h,8,h,'rgba(0,0,0,.14)');
    R(0,T-h-34,W,35,N);for(let i=0;i<33;i+=6){R(1,T-h-33+i,W-2,5,toit);R(1,T-h-33+i,W-2,1,'rgba(255,255,255,.35)');for(let k=(i%12?3:0)+1;k<W-2;k+=8)R(k,T-h-33+i,1,5,'rgba(0,0,0,.22)')}
    R(W-22,T-h-44,10,16,N);R(W-21,T-h-43,8,14,'#a86a54');
    const porte=5+l/2-8;R(porte-1,T-27,18,27,N);R(porte,T-26,16,26,'#5a3020');R(porte+12,T-14,2,3,'#ffd86a');
    for(const fx of[11,l-15])if(l>50){R(fx-1,T-h+10,16,18,N);R(fx,T-h+11,14,16,'#8ac8e0');R(fx+6,T-h+11,2,16,N);R(fx-5,T-h+10,4,18,volet);R(fx+15,T-h+10,4,18,volet)}
    if(store){for(let i=0;i<l+6;i+=8)R(2+i,T-38,Math.min(8,l+6-i),9,(i/8)%2?'#f4ead8':store);R(2,T-29,l+6,2,N)}
    if(nom){g.font="9px 'Lilita One',sans-serif";const m=Math.ceil(g.measureText(nom).width)+8;R(W/2-m/2-1,T-h-4,m+2,14,N);R(W/2-m/2,T-h-3,m,12,'#e8b468');g.fillStyle='#4a1e12';g.textAlign='center';g.fillText(nom,W/2,T-h+6)}
  },[l,h*.7]);
}
function pin_(x,pied,s){objet(x,pied,40*s,54*s,({R,rond})=>{const w=40*s,h=54*s;R(w/2-3,h-20*s,6,20*s,'#4a2a1c');for(const[dx,dy,r]of[[0,.3,18],[-8,.45,12],[9,.43,11],[1,.17,12]]){rond(w/2+dx*s,h*dy+4*s,r*s+1,r*.72*s+1,N);rond(w/2+dx*s,h*dy+4*s,r*s,r*.72*s,'#2f6a3c');rond(w/2+dx*s-3,h*dy+1,r*.6*s,r*.4*s,'#4a8c48')}},[10,8])}
function etal(x,pied,toit,marchandise){objet(x,pied,66,52,({R})=>{R(4,18,3,34,N);R(59,18,3,34,N);for(let i=0;i<66;i+=11){R(i,4,11,16,(i/11)%2?'#f4ead8':toit);R(i+1,20,9,4,(i/11)%2?'#f4ead8':toit)}R(0,3,66,2,N);R(5,30,56,20,N);R(6,31,54,18,'#a0683a');R(6,31,54,3,'#e0a860');for(let i=0;i<7;i++){R(9+i*7,35,6,6,marchandise[i%marchandise.length]);R(10+i*7,36,2,2,'#fff6')}},[58,18])}
function caisse(x,pied){objet(x,pied,18,18,({R})=>{R(0,0,18,18,N);R(1,1,16,16,'#a0683a');R(1,1,16,4,'#e0a860');for(let i=0;i<12;i++)R(3+i,6+i*.8,2,2,'#5a3418')},[16,12])}
function banc(x,pied){objet(x,pied,36,18,({R})=>{R(0,2,36,5,N);R(1,3,34,3,'#2f7a5a');R(0,8,36,6,N);R(1,9,34,4,'#3f9a6a');R(3,14,3,4,N);R(30,14,3,4,N)},[34,8])}
function lampe(x,pied){objet(x,pied,14,46,({R})=>{R(5,10,4,36,N);R(2,42,10,4,N);R(1,0,12,12,N);R(3,2,8,8,'#ffe49a');R(0,0,14,2,N)},[6,6])}

function batir(){
  /* les maisons du fond */
  const M=['#e8b06a','#d87a6a','#f0d8a8','#8ab4c4','#c89ab4','#a8c48a'],T=['#c0583c','#a8443c','#c87a48'],V=['#2f6a8a','#3f7a48','#8a3a4a'];
  [70,170,265,390,495,600,705,815,895].forEach((x,i)=>{if(i===2)return;maison(x,262+(i%2)*8,i===8?76:80,54+(i*7)%18,M[i%6],T[i%3],V[i%3])});
  maison(265,268,88,62,'#3f6f8a','#b84c38','#2176d9','LE PHOCÉEN');
  /* les commerces de la place */
  maison(330,420,104,66,'#8a3a4a','#5a3a6a','#3a2a4a','CHEZ FANNY','#d7263d');
  maison(660,420,100,62,'#4a7a4a','#c87a32','#2f4a2f','CHEZ MOMO','#ffb83a');
  etal(500,434,'#2176d9',['#c0d0e8','#d9503f','#9aa6b4']);
  etal(120,430,'#d7263d',['#ff6a4a','#ffd23f','#5cbf4a']);etal(820,440,'#1f8a4c',['#c38cff','#ffb3c9','#ffd23f']);
  /* le cabanon, chez toi */
  maison(150,568,70,50,'#7a4830','#b84c38','#c8443c','BATTLE DOCK');
  /* la fontaine */
  objet(495,366,60,56,({R,rond})=>{rond(30,40,29,14,N);rond(30,39,27,12,'#c8c0b8');rond(30,38,22,9,'#5ab8d8');R(26,10,8,30,N);R(27,11,6,28,'#d8d0c8');rond(30,10,12,5,N);rond(30,9,10,3,'#d8d0c8')},[54,24]);
  /* terrasses, bancs, lampes */
  for(const[x,y]of[[270,462],[390,462]])objet(x,y,30,30,({R,rond})=>{rond(15,10,14,8,N);rond(15,9,12,6,'#f4ead8');R(14,14,3,14,N);R(8,27,15,3,N);R(12,5,4,6,'#ffd23f')},[24,12]);
  banc(420,330);banc(575,330);banc(720,520);
  for(const[x,y]of[[215,360],[580,385],[760,345],[60,520],[360,575],[600,575],[900,575],[832,880]])lampe(x,y);
  for(const[x,y]of[[590,560],[610,564],[600,548],[752,590],[930,480],[914,490],[210,570]])caisse(x,y);
  for(const[x,y,s]of[[40,190,1],[130,170,.8],[345,190,.9],[760,175,.8],[935,210,1],[40,330,1],[930,340,1.1],[905,380,.9],[40,390,.9],[760,500,.8]])pin_(x,y,s);
  /* les pétanqueurs ont leur terrain ; le phare au bout de la digue */
  objet(852,894,44,110,({R})=>{R(8,22,28,88,N);R(10,24,24,84,'#f4e4d0');R(10,24,7,84,'#c8a8b0');for(const y of[36,62,88])R(10,y,24,12,'#c0403c');R(5,16,34,8,N);R(12,4,20,13,N);R(14,6,16,10,'#fff6c4');R(10,0,24,5,'#b83c44')},[30,26]);
}

/* le sol, peint une fois */
function sol(){
  const[c,g]=toile(L,H),{R,rond}=pin(g);
  /* la colline */
  R(0,0,L,210,'#7a9a54');for(let i=0;i<900;i++){const x=al(i)*L,y=al(i+7)*200;R(x,y,3,2,['#8aac5c','#688a48','#9ab868'][i%3]);if(i%11===0){rond(x,y,7,4,'#4a6e3c');rond(x-2,y-2,4,2,'#6a904c')}if(i%37===0)R(x,y,2,2,'#c89ae8')}
  for(let i=0;i<60;i++){const x=al(i+400)*L,y=al(i+90)*120;rond(x,y,4+al(i)*8,3+al(i+2)*4,'#a8a498');R(x-3,y-3,6,1,'#d0ccc0')}
  /* les pavés */
  R(0,205,L,350,'#d0b490');for(let y=205,r=0;y<555;y+=10,r++)for(let x=-(r%2)*8;x<L;x+=16){R(x,y,15,9,['#d8bc98','#c8ac88','#dcc4a0'][Math.floor(al(x*3+y)*3)]);R(x,y,15,1,'#e8d0ac')}
  R(0,205,L,3,'#8a7458');
  /* la place, plus claire, et le terrain de boules */
  rond(495,350,120,55,'#e8d4b4');rond(495,350,110,48,'#dcc8a8');
  R(596,440,140,96,'#8a6a48');R(600,444,132,88,'#c8a474');for(let i=0;i<300;i++)R(600+al(i)*130,444+al(i+5)*86,2,1,'#a8845c');for(const[x,y]of[[650,480],[668,492],[690,470],[655,500]]){rond(x,y,3,3,N);R(x-1,y-2,2,1,'#d8e0f0')}R(676,486,3,3,'#e8423c');
  /* le quai en pierre */
  R(0,550,L,62,'#a8a0a0');for(let y=550,r=0;y<600;y+=12,r++)for(let x=-(r%2)*10;x<L;x+=22){R(x,y,21,11,'#b8b0ac');R(x,y,21,1,'#d8d0c8')}
  R(0,600,L,14,'#6a5a64');R(0,600,L,2,'#e0d8d0');for(let x=0;x<L;x+=30)R(x,602,1,12,N);R(0,613,L,3,N);
  for(let x=40;x<L;x+=90){rond(x,594,5,4,N);rond(x,592,3,2,'#6a7088')}
  /* la plage */
  R(0,600,180,196,'#ecd49c');for(let i=0;i<500;i++)R(al(i)*178,602+al(i+3)*190,2,1,i%2?'#d8bc80':'#f8e8bc');for(let x=0;x<182;x+=4){const y=794+Math.sin(x*.09)*4;R(x,y-4,4,8,'#f8f4e8')}R(180,612,3,184,'#c8ac78');
  R(40,690,30,18,'#e8423c');R(46,690,6,18,'#f4ead8');R(60,690,6,18,'#f4ead8');rond(110,660,17,12,N);rond(110,659,15,10,'#2176d9');R(108,650,4,18,'#f4ead8');
  /* les pontons */
  const planches=(x,y,l,h)=>{R(x-3,y,l+6,h+4,N);R(x,y,l,h,'#b87a48');for(let j=y;j<y+h;j+=8){R(x,j,l,1,'#e8ac6c');R(x,j+7,l,1,'#7a4a2c');R(x+3,j+3,2,2,'#5a3418');R(x+l-5,j+3,2,2,'#5a3418')}for(let j=y+10;j<=y+h;j+=44)for(const i of[x-5,x+l-1]){R(i,j,6,13,N);R(i+1,j+1,4,10,'#6a3a28');R(i+1,j+1,4,3,'#d89050')}};
  planches(228,612,44,170);planches(192,778,116,46);planches(474,612,44,142);
  /* la digue */
  const pierre=(x,y,l,h)=>{for(let i=0;i<(l+h)/6;i++){const px=i%2?x-6+al(i)*4:x+l+2-al(i)*4,py=y+al(i+9)*h;rond(px,py,9,6,N);rond(px,py-1,7,5,'#8a8490')}R(x,y,l,h,'#b0a8a4');for(let j=y,r=0;j<y+h;j+=13,r++)for(let i=x-(r%2)*9;i<x+l;i+=18){const a=Math.max(i,x),w=Math.min(i+17,x+l)-a;R(a,j,w,12,'#bcb4ae');R(a,j,w,1,'#dcd4cc')}};
  pierre(800,612,64,250);pierre(774,856,116,68);
  return c;
}

const GENS=[
 {id:'marius',x:500,y:452,nom:'Marius',action:'💰 Vendre',ap:{peau:3,cheveux:1,coiffe:8,barbe:4,haut:0,veste:'#2176d9',pantalon:2}},
 {id:'fanny',x:330,y:438,nom:'Fanny',action:'📜 Mission',ap:{peau:2,cheveux:4,coiffe:10,haut:1,veste:'#d7263d',pantalon:0,boucle:1}},
 {id:'momo',x:660,y:438,nom:'Momo',action:'🛒 Acheter',ap:{peau:5,cheveux:0,coiffe:1,barbe:2,haut:8,veste:'#17365a',pantalon:1,chapeau:1}},
 {id:'dede',x:628,y:504,nom:'Dédé',action:'💬 Parler',ap:{peau:2,cheveux:6,coiffe:6,barbe:2,haut:1,veste:'#ffffff',pantalon:3,chapeau:1},dit:['Tu tires ou tu pointes ? Réponds bien, ça dit tout sur toi.','J’ai gagné en 1984. J’en parle pas. Sauf tous les jours.','Fanny ? Jamais embrassée. La Fanny des boules, si. Souvent.']},
 {id:'josette',x:420,y:338,nom:'Mamie Josette',action:'💬 Parler',ap:{peau:1,cheveux:7,coiffe:8,haut:3,veste:'#7b4fd6',pantalon:0},dit:['Mon mari est parti pêcher en 1997. Il répond toujours pas, ce rat.','Mange quelque chose, tu es épais comme une sardine.','Le phare ? C’est là-bas que mord le gros. Et que j’ai connu Raymond.']},
 {id:'kevin',x:100,y:740,nom:'Kévin',action:'💬 Parler',ap:{peau:0,cheveux:3,coiffe:2,haut:1,veste:'#ff5fa2',pantalon:5},dit:['Je bronze depuis ce matin. Je sens le merguez.','Tu peux me mettre de la crème ? Non ? Tout le monde dit non.','L’eau est à 14. Ça rend modeste, je te préviens.']}
];
/* les coins de pêche : decor = le fond de la vue de côté */
const COINS=[
 {x:250,y:804,nom:'Le ponton',decor:119,chances:[34,28,18,0,10,0,0,0,6,0]},
 {x:496,y:736,nom:'Le ponton des pointus',decor:400,chances:[10,16,18,22,0,0,16,0,12,0]},
 {x:152,y:770,nom:'La plage',decor:400,chances:[20,10,26,0,28,8,0,0,8,0]},
 {x:806,y:908,nom:'Sous le phare',decor:665,chances:[0,0,0,14,24,28,8,18,3,4]}
];
let fondSol=null,x=200,y=575,dir='bas',pas=0,bouge=false,camx=0,camy=0,pieces=[];
const poses=new Map();
function perso(ap,d,p,b){
  const cle=JSON.stringify(ap)+d+(b?Math.floor(p*2)%16:'r');let c=poses.get(cle);
  if(!c){const[t,q]=toile(128,160);q.scale(2,2);Perso.sprite(q,32,70,apparence(ap),d,b?p:0,b);c=t;poses.set(cle,c)}return c;
}
function preparer(){
  if(fondSol)return;fondSol=sol();batir();
  for(let i=0,k=0;k<10&&i<900;i++){const px=30+al(i*3.1+new Date().getDate())*900,py=170+al(i*7.7+2)*740;if(marche(px,py)){pieces.push({x:px,y:py,pris:false});k++}}
}
/* jx,jy : le manche, entre -1 et 1. Rend le nombre de pièces ramassées. */
function avancer(dt,jx,jy){
  const n=Math.hypot(jx,jy);bouge=n>.15;if(!bouge)return 0;
  const v=118*Math.min(1,n)*dt,dx=jx/n*v,dy=jy/n*v;
  if(marche(x+dx,y))x+=dx;if(marche(x,y+dy))y+=dy;
  dir=Math.abs(jx)>Math.abs(jy)?(jx>0?'droite':'gauche'):(jy>0?'bas':'haut');pas+=dt*11;
  let pris=0;for(const p of pieces)if(!p.pris&&Math.hypot(p.x-x,p.y-y)<15){p.pris=true;pris++}return pris;
}
function proche(){
  for(let i=0;i<COINS.length;i++)if(Math.hypot(x-COINS[i].x,y-COINS[i].y)<34)return{coin:i,texte:'🎣 Pêcher'};
  for(const p of GENS)if(Math.hypot(x-p.x,y-p.y)<40)return{gens:p,texte:p.action};
  return null;
}
function dessiner(g,W,Hh,s,av,jour){
  const Z=W/235,vl=W/Z,vh=Hh/Z;
  camx=Math.max(0,Math.min(L-vl,x-vl/2));camy=Math.max(0,Math.min(H-vh,y-vh*.55));
  g.save();g.imageSmoothingEnabled=false;g.scale(Z,Z);g.translate(-Math.round(camx*Z)/Z,-Math.round(camy*Z)/Z);
  const R=(a,b,l,h,c)=>{g.fillStyle=c;g.fillRect(a,b,l,h)};
  /* la mer qui bouge, puis la terre par-dessus */
  R(camx-2,camy-2,vl+4,vh+4,'#2a8ac0');R(0,850,L,H,'#2274a8');
  for(let i=0;i<520;i++){const a=((al(i)*L+s*(6+i%9))%L),b=615+al(i+31)*345;if(a<camx-20||a>camx+vl||b<camy||b>camy+vh||Math.sin(s*1.6+i)<-.4)continue;R(a,b,4+al(i+4)*14,1.5,i%4?'#5cc0e0':'#c8f0fa')}
  g.drawImage(fondSol,0,0,L,600,0,0,L,600);
  /* sous la ligne du quai, seules les parties pleines */
  g.drawImage(fondSol,0,600,L,H-600,0,600,L,H-600);
  /* les barques */
  for(const[bx,by,c,k]of[[180,690,'#d7263d',0],[320,720,'#2f6fb0',1],[425,665,'#ffb83a',2],[565,700,'#3f8a5c',3],[640,650,'#f4ead8',4],[730,780,'#7b4fd6',5],[380,880,'#d8603c',6]]){
    const d=Math.sin(s*1.4+k)*2;for(let j=-24;j<=24;j++){const l=Math.round(13*Math.sqrt(1-(j/25)**2));R(bx-l,by+j+d,l*2,1,N);if(l>2){R(bx-l+1,by+j+d,l*2-2,1,c);if(l>5&&Math.abs(j)<19)R(bx-l+4,by+j+d,l*2-8,1,'#a0683a')}}R(bx-8,by-5+d,16,4,'#e0a860');R(bx-8,by+9+d,16,4,'#e0a860')}
  /* les coins de pêche et les pièces */
  for(const c of COINS){g.strokeStyle='#ffe066';g.lineWidth=1.5;g.globalAlpha=.6+.4*Math.sin(s*4);g.beginPath();g.ellipse(c.x,c.y,15,8,0,0,7);g.stroke();g.globalAlpha=1}
  for(const p of pieces)if(!p.pris){const l=Math.max(1,Math.abs(Math.cos(s*3+p.x))*4),h=p.y-6+Math.sin(s*3+p.y)*2;R(p.x-l-1,h-5,l*2+2,10,N);R(p.x-l,h-4,l*2,8,'#ffd23f');R(p.x-l/2,h-2,l,2,'#fff6c4')}
  /* tout ce qui est debout, du fond vers l'avant */
  const k=.43,liste=OBJETS.map(o=>[o.pied,()=>g.drawImage(o.c,o.x,o.y)]);
  const quelquun=(px,py,c)=>[py,()=>{R(px-9,py-2,18,4,'rgba(20,6,10,.35)');g.drawImage(c,px-64*k,py-140*k,128*k,160*k)}];
  for(const p of GENS)liste.push(quelquun(p.x,p.y,perso(p.ap,'bas',0,false)));
  liste.push(quelquun(x,y,perso(av,dir,pas,bouge)));
  liste.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
  const nom=(t,a,b,c,t2)=>{g.font=(t2||9)+"px 'Lilita One',sans-serif";g.textAlign='center';g.lineWidth=2.5;g.lineJoin='round';g.strokeStyle=N;g.strokeText(t,a,b);g.fillStyle=c;g.fillText(t,a,b)};
  for(const p of GENS)nom(p.nom,p.x,p.y+11,'#fff');
  for(const c of COINS)nom('🎣 '+c.nom,c.x,c.y+20,'#ffe066',8);
  /* le soir */
  if(!jour){g.globalCompositeOperation='multiply';R(camx-2,camy-2,vl+4,vh+4,'#7a62b0');g.globalCompositeOperation='lighter';
    for(const[a,b]of[[215,320],[580,345],[760,305],[60,480],[360,535],[600,535],[900,535],[832,840],[852,788],[330,395],[660,395]]){const h=g.createRadialGradient(a,b,0,a,b,55);h.addColorStop(0,'rgba(255,180,80,.55)');h.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=h;g.fillRect(a-55,b-55,110,110)}g.globalCompositeOperation='source-over'}
  g.restore();
}
/* la petite carte, en haut à gauche */
let mini=null;
function plan(g,px,py,t){
  if(!mini){const[c,q]=toile(120,120);q.fillStyle='#2a8ac0';q.fillRect(0,0,120,120);q.drawImage(fondSol,0,0,120,120);for(const o of OBJETS)if(o.c.width>50)q.drawImage(o.c,o.x/8,o.y/8,o.c.width/8,o.c.height/8);mini=c}
  g.save();g.translate(px,py);g.fillStyle='#10182c';g.fillRect(-3,-3,t+6,t+6);g.drawImage(mini,0,0,t,t);const e=t/L;
  const pt=(a,b,c,r)=>{g.fillStyle=c;g.beginPath();g.arc(a*e,b*e,r,0,7);g.fill()};
  for(const c of COINS)pt(c.x,c.y,'#ffe066',t/36);pt(x,y,'#fff',t/22);pt(x,y,'#e8423c',t/34);g.restore();
}
window.Carte={L,H,COINS,GENS,preparer,avancer,proche,dessiner,plan,marche,
  ou:()=>({x,y}),placer:(a,b)=>{x=a;y=b},ecran:W=>({Z:W/250,camx,camy})};
})();
