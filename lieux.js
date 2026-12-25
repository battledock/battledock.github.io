/* La ville (page jeu.html) : quatre places que l'on fait glisser. Le ciel est celui de l'accueil (scene.js),
   chaque place est dans son fichier place/*.js. Garde l'interface « Ville » attendue par mer.js et partie.js. */
const Ville=(()=>{
const PORT=document.body.dataset.lieu==='port';
const ORDRE=['musee','capitainerie','criee','chantier'];
let ouverte=false,enRoute=false,idx=2,pos=2,doigt=null,temps=0,dtt=0,boutons=[],pieces=[],depuis=0,hauteur=0,pas=0,sens=1,saut=1;
const toiles={},poissons_={};
function entrer(){
  if(!PORT){location.href='jeu.html';return}
  if(enRoute||ouverte)return;enRoute=true;dire('Arrivée en ville…');
  Promise.all([500,700].map(w=>document.fonts.load(w+' 16px Oswald'))).catch(()=>{}).then(()=>{
    for(const id of ORDRE)if(!toiles[id])toiles[id]=Place.peindre(id);
    enRoute=false;ouverte=true;idx=pos=2;depuis=0;hauteur=0;dire('');accueil()})}
/* reprendre la mer : on garde la partie, puis on change de page */
function sortir(){
  if(!ouverte)return;ouverte=false;doigt=null;try{sessionStorage.setItem('bd_retour','1')}catch(e){}
  const partir=()=>location.href='port.html';
  Promise.race([sb.auth.updateUser({data:{carnet,jeu}}),new Promise(r=>setTimeout(r,700))]).then(partir,partir)}
function aller(n){const i=ORDRE.indexOf(n);if(i<0)return;idx=i;pieces=[];dire('');vibre(12)}
const lieu=()=>ORDRE[idx];
const especes=()=>Object.keys(carnet).map(Number).filter(i=>POISSONS[i]&&POISSONS[i][7]!=='botte');
const vignette_=i=>poissons_[i]||(poissons_[i]=(()=>{const c=document.createElement('canvas');sprite(c,i);return c})());

/* ---------- les gens ---------- */
const couleur=(p,k)=>{const P=Perso.PALETTES[k],v=p[k];return typeof v==='string'?v:(P&&(P[v]||P[0]))||'#888888'};
const CHAP=['','#c8402e','#a83030','#9a3a2a','#3a4a68','#8a6a40','#2a2e3a','#22242c'];
const hex=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#888888';
/* toi, de dos, avec ta tenue ; sac à l'épaule et canne à la main */
function joueur(x,sol){
  const{F,K,E,mel}=Place,p=av||apparence(0),veste=hex(couleur(p,'veste')),pant=hex(couleur(p,'pantalon')),chaus=hex(couleur(p,'chaussures')),peau=hex(couleur(p,'peau')),chev=hex(couleur(p,'cheveux'));
  const chap=p.chapeau|0,coif=p.coiffe|0,marche=Math.min(1,Math.abs(sens)),j=Math.sin(pas)*7*(pas?1:0),h=saut<.6?Math.sin(saut/.6*Math.PI)*18:0,souffle=Math.sin(temps*2)*.5;
  const corps=(d,c,x0,x1)=>{const q=new Path2D(d),d2=g.createLinearGradient(x0,0,x1,0);d2.addColorStop(0,mel(c,'#07060e',.55));d2.addColorStop(.5,mel(c,'#07060e',.18));d2.addColorStop(1,c);g.fillStyle=d2;g.fill(q);g.save();g.clip(q);g.translate(-1.3,.6);g.strokeStyle='rgba(255,178,115,.85)';g.lineWidth=1.5;g.stroke(q);g.restore()};
  g.save();g.translate(x,sol);g.scale(1.12,1.12);E(-4,1,34-h*.5,6,'rgba(0,0,0,.45)');g.translate(0,-h);
  for(const[s,d,b]of[[-1,'M -15 -62 C -16 -44 -17 -26 -17 -8 L -5 -8 C -4 -26 -2 -44 0 -56 L 0 -64 Z','M -18 -10 L -5 -10 L -4 -2 Q -4 1 -8 1 L -18 1 Q -21 0 -20 -4 Z'],[1,'M 0 -64 L 0 -56 C 2 -44 4 -26 6 -8 L 18 -8 C 17 -28 16 -46 14 -62 Z','M 5 -10 L 18 -10 L 21 -4 Q 22 1 18 1 L 8 1 Q 5 1 5 -2 Z']]){
    g.save();g.translate(0,Math.min(0,j*s));corps(d,pant,-18,19);corps(b,chaus,-20,22);g.restore()}
  g.translate(0,souffle);
  K('M 25 -62 L 54 -168','#2a1a14',2.6);K('M 25 -62 L 54 -168','rgba(255,190,130,.6)',.8);K(`M 54 -168 Q ${60+Math.sin(temps*1.7)*3} -140 ${52+Math.sin(temps*1.3)*4} -104`,'rgba(230,235,245,.55)',.6);E(27,-70,4.5,4.5,'#7a828e');E(27,-70,1.6,1.6,'#20242c');
  corps('M -20 -108 C -13 -117 -6 -118 -6 -122 L 6 -122 C 7 -118 15 -116 21 -108 C 24 -92 20 -76 17 -58 Q 0 -54 -17 -58 C -20 -76 -23 -92 -20 -108 Z',veste,-22,22);
  K('M 0 -116 C 2 -96 0 -78 1 -60','rgba(20,5,15,.45)',1);K('M -16 -62 Q 0 -58 16 -62','rgba(20,5,10,.6)',2.5);
  corps('M 19 -108 C 27 -102 28 -86 29 -72 L 27 -62 L 21 -62 C 21 -74 19 -82 16 -92 Z',mel(veste,'#000000',.08),16,29);E(25,-60,3.6,4.4,peau);
  corps('M -19 -108 C -28 -100 -28 -84 -27 -70 L -26 -58 L -20 -58 C -20 -72 -17 -84 -15 -94 Z',mel(veste,'#000000',.22),-28,-15);E(-23,-55,3.4,4.2,mel(peau,'#000000',.2));
  K('M -12 -114 C -2 -96 6 -84 14 -72','#2a1c18',3.4);corps('M 2 -88 C 14 -96 30 -88 30 -74 C 30 -62 18 -58 10 -62 C 2 -68 -2 -82 2 -88 Z','#6a6048',0,30);
  corps('M -5 -124 L 5 -124 L 6 -115 Q 0 -112 -6 -115 Z',peau,-6,6);
  E(-10.5,-131,2,3.2,mel(peau,'#000000',.2));E(11,-131,2,3.2,peau);
  corps('M -10 -134 C -11 -148 11 -149 11 -135 C 11 -127 8 -121 0 -121 C -7 -121 -10 -126 -10 -134 Z',coif===20?peau:chev,-11,11);
  if(coif===16)corps('M -16 -134 C -20 -160 20 -162 17 -135 C 15 -124 -14 -123 -16 -134 Z',chev,-18,18);
  else if([5,6,7,8,9,12,13,15,17].includes(coif))corps(`M -11 -136 C -12 -150 12 -151 12 -136 L ${coif===5?13:14} ${coif===7?-96:-110} Q 0 ${coif===7?-90:-106} -13 ${coif===7?-96:-110} Z`,chev,-13,14);
  if(chap){const c=CHAP[chap]||CHAP[1];corps(chap===4?'M -14 -120 C -20 -158 22 -160 14 -120 Q 0 -112 -14 -120 Z':'M -11 -138 C -12 -153 13 -154 12 -139 Q 0 -143 -11 -138 Z',chap===4?veste:c,-14,14);if(chap===5)F('M -18 -139 Q 0 -146 19 -139 Q 0 -134 -18 -139 Z',c)}
  g.restore()}
/* un passant en manteau, de profil, qui marche */
function passant(x,sol,e,c,s,ph){const{F,K,E,mel}=Place;g.save();g.translate(x,sol);g.scale(e*s,e);E(0,1,18,3.5,'rgba(0,0,0,.4)');
  for(const k of[1,-1]){const a=Math.sin(ph)*9*k;K(`M ${k*2} -42 L ${a} -2`,k>0?'#34344a':'#222232',7);F(`M ${a-4} -4 L ${a+6} -4 L ${a+9} 1 L ${a-4} 1 Z`,'#14101a')}
  const q=new Path2D('M -9 -88 C -4 -94 6 -93 9 -86 C 12 -72 11 -56 14 -36 Q 0 -31 -12 -36 C -10 -56 -12 -74 -9 -88 Z'),d=g.createLinearGradient(-12,0,14,0);d.addColorStop(0,mel(c,'#07060e',.55));d.addColorStop(1,c);g.fillStyle=d;g.fill(q);g.save();g.clip(q);g.translate(-1.3*s,.6);g.strokeStyle='rgba(255,178,115,.8)';g.lineWidth=1.5;g.stroke(q);g.restore();
  K(`M 1 -84 Q ${5-Math.sin(ph)*3} -70 ${7-Math.sin(ph)*7} -53`,'rgba(8,6,14,.6)',4.2);E(7-Math.sin(ph)*7,-51,2.4,2.8,'#b07858');
  E(1,-101,7,8.5,'#b88462');F('M -7 -101 C -9 -115 11 -115 9 -104 C 2 -107 -2 -103 -3 -97 Z','#241814');g.restore()}
const PASSANTS={musee:[[60,540,.74,'#46566e',11],[300,534,.7,'#6a3a4a',-8]],capitainerie:[[120,538,.8,'#7a5a3a',10],[270,534,.72,'#3f5a5a',-13]],criee:[[122,540,.82,'#46566e',12],[268,536,.78,'#7a5a3a',-9]],chantier:[[90,540,.8,'#5a4a6a',-10],[230,534,.72,'#6a5a44',14]]};

/* ---------- ce que chaque place propose ---------- */
const sac=()=>jeu.sac.reduce((s,f)=>s+f[2],0),pluriel=(n,m)=>n+' '+m+(n>1?'s':'');
const ACTIONS={
  criee:{sous:()=>jeu.sac.length?'Ton sac : '+pluriel(jeu.sac.length,'poisson'):'Ton sac est vide',porte:()=>vendre(),
    bouton:()=>jeu.sac.length?['TOUT VENDRE · '+euros(sac()),()=>{const t=sac();jeu.sous+=t;jeu.sac=[];sauver();compteur();vibre([40,40,90]);dire('+'+euros(t),2200);
      for(let i=0;i<34;i++)pieces.push({x:40+Math.random()*310,y:VH-130+Math.random()*30,vx:(Math.random()-.5)*60,vy:-160-Math.random()*220,t:-Math.random()*.25})}]:['VOIR LA CRIÉE',()=>vendre()]},
  capitainerie:{sous:()=>{const m=MISSIONS[jeu.mission];return m?'Mission : '+Math.min(jeu.fait,m[1])+' / '+m[1]+' · prime '+euros(m[2]):'Toutes les missions sont faites'},porte:()=>mission(),
    bouton:()=>{const m=MISSIONS[jeu.mission];return[m&&jeu.fait>=m[1]?'TOUCHER LA PRIME':'VOIR LA MISSION',mission]}},
  chantier:{sous:()=>'Cannes, appâts et matériel',porte:()=>boutique(),bouton:()=>['VOIR LE MATÉRIEL',boutique]},
  musee:{sous:()=>'Ton carnet : '+Object.keys(carnet).length+' espèces sur '+POISSONS.length,porte:()=>voirCarnet(),bouton:()=>['OUVRIR LE CARNET',voirCarnet]}};

/* ---------- le dessin ---------- */
function texte(s,x,y,t,w,col,esp,al_,max){g.font=w+' '+t+'px Oswald,sans-serif';g.fillStyle=col;g.textAlign=al_||'center';if('letterSpacing'in g)g.letterSpacing=(esp||0)+'px';
  g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=8;if(max)g.fillText(s,x,y,max);else g.fillText(s,x,y);g.shadowBlur=0;if('letterSpacing'in g)g.letterSpacing='0px'}
const zone=(x,y,w,h,fait)=>boutons.push({x,y,w,h,fait});
const decalage=()=>Math.round(VH-760);
function dessin(t_,dt){
  temps=t_;dtt=dt;depuis+=dt;boutons=[];saut+=dt;const dy=decalage();
  if(hauteur!==Math.round(VH)){hauteur=Math.round(VH);Scene.taille(hauteur,Math.min(2,K),(296+dy)/hauteur+.14)}
  const avant=pos;if(!doigt||!doigt.glisse)pos+=(idx-pos)*Math.min(1,dt*9);if(Math.abs(idx-pos)<.002&&!doigt)pos=idx;
  sens=(pos-avant)*390;if(Math.abs(sens)>.3)pas+=Math.abs(sens)*.06;else pas=0;
  g.setTransform(K,0,0,K,0,0);Scene.fond(g,temps);Place.sur(g);
  const o={poissons:especes().slice(0,12).map(vignette_)};
  ORDRE.forEach((id,i)=>{const x=(i-pos)*390;if(x<=-405||x>=405)return;g.save();g.translate(x,dy);g.drawImage(toiles[id],0,0,390,760);
    Place.lieux[id].vie(temps,o);
    for(const[x0,y,e,c,v]of PASSANTS[id]){const u=(((x0+temps*v)%520)+520)%520-65;passant(u,y,e,c,v<0?-1:1,temps*Math.abs(v)*.42)}
    g.restore()});
  g.save();g.translate(0,dy);
  for(let i=0;i<60;i++){const y=646+Place.al(i)*90,u=Math.sin(temps*(.8+Place.al(i+4))+i*5);if(u>0)Place.R(Place.al(i+3)*390-u*6,y,3+u*(4+Place.al(i+7)*16),1,`rgba(255,${170+Place.al(i)*50|0},120,${u*.4*(1-(y-646)/130)})`)}
  joueur(234,622);g.restore();
  for(const p of pieces){p.t+=dt;if(p.t<0)continue;p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;rond(g,p.x,p.y,6*Math.abs(Math.cos(p.t*9))+1,6.5,'#f0be64');rond(g,p.x,p.y,3*Math.abs(Math.cos(p.t*9)),3.4,'#ffe2a0')}
  pieces=pieces.filter(p=>p.y<VH+20);
  if(etat==='menu')interface_(dy);
  if(depuis<.4){g.fillStyle=`rgba(3,5,10,${1-depuis/.4})`;g.fillRect(0,0,390,VH)}}
function interface_(dy){
  const h=haut(),A=ACTIONS[lieu()];
  let d=g.createLinearGradient(0,0,0,h+170);d.addColorStop(0,'rgba(4,7,13,.82)');d.addColorStop(1,'rgba(4,7,13,0)');g.fillStyle=d;g.fillRect(0,0,390,h+170);
  d=g.createLinearGradient(0,VH-150,0,VH-70);d.addColorStop(0,'rgba(4,7,13,0)');d.addColorStop(1,'rgba(4,7,13,.95)');g.fillStyle=d;g.fillRect(0,VH-150,390,150);
  texte('MARSEILLE',24,h-12,12,500,'#ffd6a4',5,'left');ligne(g,140,h-16.5,194,h-16.5,'#eaa764',1);
  d=g.createLinearGradient(0,h+2,0,h+50);d.addColorStop(0,'#fff');d.addColorStop(1,'#ffd9ac');texte('LA VILLE',23,h+46,52,700,d,2,'left');
  texte(A.sous(),24,h+72,14,300,'#e8ded0',1.5,'left',340);
  bar(g,284,h-32,92,32,'rgba(8,13,24,.7)',16);rond(g,302,h-16,6,6,'#e8a840');texte(euros(jeu.sous),364,h-11,14,500,'#fff',.5,'right',56);
  /* les flèches */
  for(const[x,s,v]of[[6,-1,idx>0],[356,1,idx<ORDRE.length-1]])if(v){const y=312+dy;bar(g,x,y,28,46,'rgba(8,13,24,.62)',14);const cx=x+14;ligne(g,cx-s*3,y+16,cx+s*4,y+23,'#ffd6a4',2.2);ligne(g,cx+s*4,y+23,cx-s*3,y+30,'#ffd6a4',2.2);zone(x-6,y-8,40,62,()=>aller(ORDRE[idx+s]))}
  ORDRE.forEach((id,i)=>{const x=195+(i-1.5)*16;rond(g,x,VH-112,i===idx?4:2.6,i===idx?4:2.6,i===idx?'#eaa764':'rgba(255,255,255,.35)')});
  const[nom,fait]=A.bouton(),y=VH-100;d=g.createLinearGradient(0,y,0,y+50);d.addColorStop(0,'#ffc988');d.addColorStop(1,'#e2934c');g.shadowColor='rgba(230,140,60,.4)';g.shadowBlur=22;bar(g,24,y,342,50,d,14);g.shadowBlur=0;
  g.font='700 17px Oswald,sans-serif';g.fillStyle='#1c1008';g.textAlign='center';if('letterSpacing'in g)g.letterSpacing='3px';g.fillText(nom,196,y+31,320);if('letterSpacing'in g)g.letterSpacing='0px';zone(24,y,342,50,fait);
  bar(g,82,VH-42,226,34,'rgba(8,13,24,.72)',17);texte('⚓ REPRENDRE LA MER',195,VH-20,12,500,'#ffd6a4',2);zone(82,VH-46,226,42,sortir)}

/* ---------- le doigt ---------- */
function appui(e,p){if(etat!=='menu'||doigt)return;doigt={id:e.pointerId,ox:p.x,oy:p.y,x:p.x,depart:pos,glisse:false,quand:temps}}
function glisse(e,p){if(!doigt||e.pointerId!==doigt.id)return;const dx=p.x-doigt.ox;doigt.x=p.x;if(Math.hypot(dx,p.y-doigt.oy)>9)doigt.glisse=true;
  if(doigt.glisse)pos=borne(doigt.depart-dx/390,-.12,ORDRE.length-.88)}
function lache(e,annule){if(!doigt||e.pointerId!==doigt.id)return;const q=doigt;doigt=null;if(q.glisse){const dx=q.x-q.ox;let i=Math.round(pos);
    if(i===idx&&Math.abs(dx)>45&&temps-q.quand<.6)i=idx-Math.sign(dx);idx=borne(i,0,ORDRE.length-1);dire('');return}
  if(annule||etat!=='menu')return;
  const b=boutons.find(b=>q.ox>=b.x&&q.ox<=b.x+b.w&&q.oy>=b.y&&q.oy<=b.y+b.h);if(b){vibre(15);b.fait();return}
  if(Math.abs(pos-idx)>.05)return;const x=q.ox,y=q.oy-decalage();
  if(Math.abs(x-234)<36&&y>440&&y<630){saut=0;vibre(15);return}
  const[x0,y0,x1,y1]=Place.lieux[lieu()].porte;if(x>=x0&&x<=x1&&y>=y0&&y<=y1){vibre(15);ACTIONS[lieu()].porte()}}
/* sans ça, le « clic » que le téléphone ajoute après le doigt tombe sur le panneau qui vient de s'ouvrir et appuie tout seul sur un bouton */
cv.addEventListener('touchend',e=>{if(ouverte&&e.cancelable)e.preventDefault()},{passive:false});
return{get ouverte(){return ouverte},get lieu(){return lieu()},get boutons(){return boutons},entrer,sortir,dessin,appui,glisse,lache,aller}})();
