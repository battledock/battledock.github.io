/* Le port (page jeu.html) : un quai que l'on fait glisser et quatre boutiques où l'on entre.
   Les décors sont des images 3D calculées à l'avance (assets/lieux) ; ici on anime ce qui vit et on affiche le jeu.
   Chaque lieu a son bloc dans LIEUX : en corriger un ne touche pas les autres. Garde l'interface « Ville » attendue par mer.js et partie.js. */
const Ville=(()=>{
const PORT=document.body.dataset.lieu==='port';
let ouverte=false,enRoute=false,ici='quai',cam=0,elan=0,doigt=null,depuis=0,temps=0,dtt=0,boutons=[],pieces=[],phrase='';
const img={};
const charge=n=>new Promise((ok,non)=>{const i=new Image();i.onload=()=>ok(img[n]=i);i.onerror=()=>non(new Error(n));i.src='assets/lieux/'+n+'.webp?v=2'});
const NOMS=['quai','criee','momo','bar','aqua'];
const moi={x:465,geste:null,gt:0,calme:0,tour:0};
function entrer(){
  if(!PORT){location.href='jeu.html';return}
  if(enRoute||ouverte)return;enRoute=true;dire('Arrivée au port…');
  Promise.all(NOMS.map(charge)).then(()=>{enRoute=false;ouverte=true;ici='quai';cam=moi.x-195;depuis=0;accueil()},
    ()=>{enRoute=false;dire('Le port n’a pas chargé : touche l’écran');cv.addEventListener('pointerdown',entrer,{once:true})})}
/* reprendre la mer : on garde la partie, puis on change de page */
function sortir(){
  if(!ouverte)return;ouverte=false;doigt=null;try{sessionStorage.setItem('bd_retour','1')}catch(e){}
  const partir=()=>location.href='port.html';
  Promise.race([sb.auth.updateUser({data:{carnet,jeu}}),new Promise(r=>setTimeout(r,700))]).then(partir,partir)}
function aller(n){ici=n;depuis=0;elan=0;pieces=[];dire('');vibre(20);if(n==='momo')phrase=au(PHRASES.momo)}

/* ---------- la place de l'image à l'écran ---------- */
const echelle=()=>Math.max(1,VH/760);
const largeur=()=>img[ici].width/2*echelle();
const bord=()=>ici==='quai'?borne(cam,0,largeur()-390):(largeur()-390)/2;

/* ---------- petits outils de dessin ---------- */
function texte(s,x,y,taille_,poids,col,esp,max){
  g.font=poids+' '+taille_+'px Oswald,sans-serif';g.fillStyle=col;g.textAlign='center';
  if('letterSpacing'in g)g.letterSpacing=(esp||0)+'px';
  if(max)g.fillText(s,x+(esp||0)/2,y,max);else g.fillText(s,x+(esp||0)/2,y);
  if('letterSpacing'in g)g.letterSpacing='0px'}
function lueur(x,y,r,rgb,a){g.globalCompositeOperation='lighter';g.globalAlpha=a;halo(x,y,r,rgb);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
const lampe=(x,y,r,n,a)=>lueur(x,y,r,'255,190,110',(a||.32)+Math.sin(temps*2.3+n*4)*.03+Math.sin(temps*11+n)*.012);
function poussiere(x,y,w,h,n,rgb){for(let i=0;i<n;i++){const u=(al(i)+temps*(.006+al(i+4)*.012))%1,v=(al(i+9)+temps*(.004+al(i+2)*.008))%1;rond(g,x+w*u+Math.sin(temps*.7+i)*5,y+h*(1-v),1.1,1.1,`rgba(${rgb},${.45*Math.sin(v*Math.PI)})`)}}
function etincelles(x,y,w,h,n){for(let i=0;i<n;i++){const u=Math.sin(temps*(1.4+al(i)*2)+i*7);if(u<.86)continue;const a=(u-.86)/.14,px=x+al(i+3)*w,py=y+al(i+8)*h;ligne(g,px-3*a,py,px+3*a,py,`rgba(255,255,255,${a*.9})`,.8);ligne(g,px,py-3*a,px,py+3*a,`rgba(255,255,255,${a*.9})`,.8)}}

/* ---------- ce que chaque lieu anime et propose ---------- */
const PORTES=[{id:'aqua',nom:'L’AQUARIUM',x:212,x0:152,x1:282},{id:'bar',nom:'LE BAR',x:342,x0:282,x1:403},{id:'criee',nom:'LA CRIÉE',x:502,x0:403,x1:600},{id:'momo',nom:'CHEZ MOMO',x:666,x0:600,x1:735}];
const devant=()=>PORTES.reduce((a,p)=>Math.abs(p.x-bord()-195)<Math.abs(a.x-bord()-195)?p:a);
const PASSANTS=[[1,90,578,1,24],[2,300,612,-1,19],[3,560,580,-1,28],[4,720,608,1,21],[5,840,586,-1,17],[6,190,602,1,26]].map(([n,x,y,sens,v])=>({n,x,y,sens,v,pas:n,pause:0,gt:0}));
/* quelqu'un derrière un comptoir : on ne voit que ce qui dépasse */
function vendeur(n,x,pied,coupe_,e){g.save();g.beginPath();g.rect(x-110,0,220,coupe_);g.clip();const c=(temps+n*3)%9,geste=c<2.4?['salut','montre','gratte','regarde','joie'][Math.floor((temps+n*3)/9)%5]:null;
  Bonhomme.dessiner(g,x,pied,{perso:apparence(n),vue:'face',face:1,phase:0,marche:0,course:0,geste:geste&&c<Bonhomme.DUREES[geste]?geste:null,gt:c,t:temps+n,cligne:(temps+n)%3.1<.12,e});g.restore()}
const especes=()=>Object.keys(carnet).map(Number).filter(i=>POISSONS[i]&&POISSONS[i][7]!=='botte');
const poissons_={};
const vignette_=i=>poissons_[i]||(poissons_[i]=(()=>{const c=document.createElement('canvas');sprite(c,i);return c})());
const nomCourt=i=>i===9?'Le Roi':i===8?'Botte':POISSONS[i][0];
const LIEUX={
quai:{
  titre:'LE VIEUX QUAI',sous:()=>'Glisse pour te promener · touche une porte',
  vie(){
    /* le phare balaie le ciel, et de temps en temps un feu d'artifice derrière la ville */
    g.globalCompositeOperation='lighter';
    for(const s of[0,Math.PI]){const a=temps*.5+s,c=Math.cos(a),l=260*Math.abs(c)+30,x=114+Math.sign(c)*l,y=103+Math.sin(a)*34;const d=g.createLinearGradient(114,103,x,y);d.addColorStop(0,'rgba(255,238,180,.42)');d.addColorStop(1,'rgba(255,238,180,0)');poly(g,[[114,101],[x,y-22],[x,y+22],[114,105]],d)}
    for(let k=0;k<3;k++){const T=4.2+k*1.3,u=((temps+k*2.1)%T)/1.9,n=Math.floor((temps+k*2.1)/T)*3+k;if(u>1)continue;
      const x=190+al(n)*520,y=62+al(n+5)*90,col=['255,190,90','255,110,150','120,220,255','170,255,160'][n%4],r=(1-Math.pow(1-u,3))*(46+al(n+2)*30);
      lueur(x,y,r*1.6,col,.34*(1-u));g.globalCompositeOperation='lighter';
      for(let i=0;i<34;i++){const a=i/34*6.2832+al(n+i)*.2,q=r*(i%2?1:.66),px=x+Math.cos(a)*q,py=y+Math.sin(a)*q+u*u*30;ligne(g,px-Math.cos(a)*6*(1-u),py-Math.sin(a)*6*(1-u),px,py,`rgba(${col},${1-u*u})`,1.5)}}
    g.globalCompositeOperation='source-over';
    lueur(114,103,34,'255,236,180',.6);lueur(492,66,80,'255,170,110',.14+Math.sin(temps)*.03);
    /* l'eau qui scintille */
    for(let i=0;i<60;i++){const x=al(i)*900,y=668+al(i+7)*92,u=Math.sin(temps*(.8+al(i+3))+i*5);if(u>0)ligne(g,x-5*u-2,y,x+5*u+2,y,`rgba(255,${180+i%50},120,${u*.34})`,1)}
    [[284,425],[597,425],[736,425]].forEach(([x,y],n)=>{lampe(x,y,46,n,.5);lampe(x,595,58,n+3,.16)});
    lueur(212,493,55,'60,190,230',.16+Math.sin(temps*1.7)*.04);
    /* les mouettes */
    for(let i=0;i<6;i++){const x=(al(i+20)*1000+temps*(11+i*4))%1000-60,y=70+al(i+30)*130+Math.sin(temps*.7+i)*10,q=Math.sin(temps*4+i*2)*3.5;g.strokeStyle='rgba(230,236,255,.75)';g.lineWidth=1.4;g.beginPath();g.moveTo(x-7,y-q);g.quadraticCurveTo(x-3,y-4,x,y);g.quadraticCurveTo(x+3,y-4,x+7,y-q);g.stroke()}
    /* les gens du port, et toi */
    if(moi.geste){moi.gt+=dtt;if(moi.gt>Bonhomme.DUREES[moi.geste]){moi.geste=null;moi.calme=0}}else if((moi.calme+=dtt)>5){jouer(['regarde','montre','etire','gratte','poches'][Math.random()*5|0])}
    const gens=PASSANTS.map((p,i)=>{if(p.pause>0){p.pause-=dtt}else{p.x+=p.sens*p.v*dtt;p.pas+=Bonhomme.avance(p.v*dtt,0,1.4);if(p.x>880)p.sens=-1;if(p.x<20)p.sens=1;if(Math.random()<dtt*.05){p.pause=2+Math.random()*4;p.gt=0;p.geste=au(['salut','montre','regarde','joie','danse'])}}return p});
    gens.push({y:595,moi:true});gens.sort((a,b)=>a.y-b.y);
    for(const p of gens){const x=p.moi?moi.x:p.x,arret=p.moi||p.pause>0;rond(g,x,p.y,17,4.5,'rgba(0,0,0,.42)');
      if(!p.moi&&p.pause>0)p.gt+=dtt;const geste=p.moi?moi.geste:p.pause>0&&p.gt<Bonhomme.DUREES[p.geste]?p.geste:null;
      Bonhomme.dessiner(g,x,p.y,{perso:p.moi?av||apparence(0):apparence(p.n),vue:arret?'face':'profil',face:arret?1:p.sens,phase:arret?0:p.pas,marche:arret?0:1,course:0,geste,gt:p.moi?moi.gt:p.gt,t:temps+(p.n||0),cligne:(temps+(p.n||0))%3.4<.12,e:p.moi?1.55:1.4,cache:!p.moi&&!geste})}},
  cartes:()=>PORTES.map((p,i)=>[['AQUARIUM','LE BAR','CRIÉE','MOMO'][i],['Carnet','Missions','Vendre','Matériel'][i],()=>aller(p.id),p===devant()]),
  bouton:()=>{const p=devant();return['ENTRER · '+p.nom,()=>aller(p.id)]}},
criee:{
  titre:'LA CRIÉE',sous:()=>jeu.sac.length?'Ton sac : '+jeu.sac.length+' poisson'+(jeu.sac.length>1?'s':''):'Ton sac est vide',
  vie(){vendeur(2,250,612,478,3.7);lampe(46,217,62,0,.42);lampe(344,217,62,1,.42);
    for(let i=0;i<16;i++){const u=Math.sin(temps*(1+al(i))+i*3);if(u>.2)ligne(g,142+al(i+2)*24-u*5,326+i*4,150+al(i+2)*24+u*5,326+i*4,`rgba(255,226,180,${(u-.2)*.8})`,1.1)}
    etincelles(10,502,370,70,70)},
  cartes(){const lots={};for(const f of jeu.sac){const l=lots[f[0]]||(lots[f[0]]=[0,0,f[0]]);l[0]++;l[1]+=f[2]}
    const l=Object.values(lots).sort((a,b)=>b[1]-a[1]);const res=l.slice(0,l.length>3?2:3).map(([n,v,i])=>[nomCourt(i)+' × '+n,euros(v),vendre]);
    if(l.length>3)res.push(['+ '+(l.length-2)+' autres',euros(l.slice(2).reduce((s,x)=>s+x[1],0)),vendre]);return res},
  bouton(){const total=jeu.sac.reduce((s,f)=>s+f[2],0);
    if(!jeu.sac.length)return['PRENDRE LA MER',sortir];
    return['TOUT VENDRE · '+euros(total),()=>{jeu.sous+=total;jeu.sac=[];sauver();compteur();vibre([40,40,90]);dire('+'+euros(total),2200);
      for(let i=0;i<34;i++)pieces.push({x:40+Math.random()*310,y:500+Math.random()*30,vx:(Math.random()-.5)*60,vy:-160-Math.random()*220,t:-Math.random()*.25})}]}},
momo:{
  titre:'CHEZ MOMO',sous:()=>'« '+phrase+' »',
  vie(){vendeur(3,285,592,508,3.7);lampe(220,252,72,2,.42);lueur(220,520,120,'255,170,90',.1);poussiere(100,240,240,290,34,'255,220,170');
    for(let i=0;i<3;i++){const u=(temps*.35+i/3)%1;g.strokeStyle=`rgba(255,240,225,${.3*Math.sin(u*Math.PI)})`;g.lineWidth=2.2;g.beginPath();g.moveTo(14,498-u*40);g.quadraticCurveTo(14+Math.sin(temps*2+i)*8,488-u*40,14,478-u*40);g.stroke()}},
  cartes:()=>Object.entries(BOUTIQUE).map(([k,[nom]])=>[nom.toUpperCase(),'Niv. '+(jeu[k==='sac'?'taille':k]+1),boutique]),
  bouton:()=>{const achat=Object.entries(BOUTIQUE).some(([k,[,l]])=>{const s=l[jeu[k==='sac'?'taille':k]+1];return s&&s[1]<=jeu.sous});return[achat?'ACHAT POSSIBLE · VOIR':'VOIR LE MATÉRIEL',boutique]}},
bar:{
  titre:'LE BAR',sous:()=>{const m=MISSIONS[jeu.mission];return m?'« '+m[3]+' »':'Le quartier t’appelle Monsieur.'},
  vie(){vendeur(5,292,528,440,3.4);lampe(69,228,64,0,.36);lampe(321,228,64,1,.36);
    const coupe=Math.sin(temps*23)>.985||Math.sin(temps*3.1)>.997;lueur(195,93,105,'255,80,110',coupe?.04:.2+Math.sin(temps*5)*.02);
    for(const[x,y]of[[120,450],[223,443]])for(let i=0;i<5;i++){const u=(temps*.8+al(i+x))%1;rond(g,x-5+al(i+y)*10,y+11-u*22,.9,.9,`rgba(255,245,200,${.8*(1-u)})`)}
    poussiere(40,240,310,230,22,'255,200,160')},
  cartes(){const m=MISSIONS[jeu.mission];if(!m)return[];return[[nomCourt(m[0]).toUpperCase(),Math.min(jeu.fait,m[1])+' / '+m[1],mission],['PRIME',euros(m[2]),mission],['MISSION',(jeu.mission+1)+' / '+MISSIONS.length,mission]]},
  bouton(){const m=MISSIONS[jeu.mission];return[m&&jeu.fait>=m[1]?'TOUCHER LA PRIME':'VOIR LA MISSION',mission]}},
aqua:{
  titre:'AQUARIUM',sous:()=>'Ton carnet · '+Object.keys(carnet).length+' espèces sur '+POISSONS.length,
  vie(){g.save();g.beginPath();g.rect(58,195,271,273);g.clip();
    g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=80+i*56+Math.sin(temps*.4+i*2)*22;const d=g.createLinearGradient(0,195,0,430);d.addColorStop(0,'rgba(170,240,255,.13)');d.addColorStop(1,'rgba(170,240,255,0)');poly(g,[[x-6,195],[x+8,195],[x+44,430],[x+8,430]],d)}g.globalCompositeOperation='source-over';
    /* tes prises nagent dans le bassin */
    especes().forEach((i,n)=>{const v=.12+al(i+3)*.14,u=(al(i+1)+temps*v*.35)%2,sens=u<1?1:-1,p=u<1?u:2-u,w=34+POISSONS[i][4]*26,x=62+w/2+p*(263-w),y=232+al(i+5)*190+Math.sin(temps*1.3+i)*6;
      g.save();g.translate(x,y);g.scale(sens*(.9+.1*Math.abs(Math.cos(p*Math.PI))),1);g.rotate(Math.sin(temps*5+n)*.04);g.drawImage(vignette_(i),-w/2,-w/4,w,w/2);g.restore()});
    for(let i=0;i<26;i++){const x=i%2?104:286,u=(temps*(.12+al(i)*.1)+al(i+4))%1;g.strokeStyle=`rgba(220,250,255,${.75*(1-u*.5)})`;g.lineWidth=.8;g.beginPath();g.arc(x+Math.sin(temps*3+i)*4+al(i+2)*8,462-u*262,1+al(i+6)*2.4,0,7);g.stroke()}
    g.restore();
    /* les visiteurs, à contre-jour devant le bassin */
    g.save();g.filter='brightness(.28)';[[1,108,648,2.7],[4,282,664,3]].forEach(([n,x,y,e],i)=>{const c=(temps+i*5)%11;Bonhomme.dessiner(g,x,y,{perso:apparence(n),vue:'dos',face:1,phase:0,marche:0,course:0,geste:i&&c<Bonhomme.DUREES.montre?'montre':null,gt:c,t:temps+n,e})});g.restore();
    lueur(195,330,210,'70,190,230',.08+Math.sin(temps*.9)*.02);poussiere(30,470,330,120,20,'150,225,255')},
  cartes(){return[['LE LARGE',[1,3,4,5,6,7,9]],['LE PORT',[0,2,8]]].map(([n,l])=>[n,l.filter(i=>carnet[i]).length+' / '+l.length,voirCarnet])},
  bouton:()=>['OUVRIR LE CARNET',voirCarnet]}};
function jouer(nom){moi.geste=nom;moi.gt=0;moi.calme=0}

/* ---------- le dessin ---------- */
function coupe(s,max){g.font='300 14px Oswald,sans-serif';const l=[''];for(const m of s.split(' ')){const essai=l[l.length-1]?l[l.length-1]+' '+m:m;if(g.measureText(essai).width>max&&l[l.length-1])l.push(m);else l[l.length-1]=essai}return l}
function zone(x,y,w,h,fait){boutons.push({x,y,w,h,fait})}
function dessin(t_,dt){
  temps=t_;dtt=dt;depuis+=dt;boutons=[];const L=LIEUX[ici],s=echelle();
  if(ici==='quai'&&!doigt){cam=borne(cam+elan*dt,0,largeur()-390);elan*=Math.pow(.03,dt)}
  const bx=bord(),z=1+.06*Math.pow(Math.max(0,1-depuis*2),2);
  g.setTransform(K,0,0,K,0,0);g.fillStyle='#05070c';g.fillRect(0,0,390,VH);
  g.save();g.translate(195,VH*.4);g.scale(z,z);g.translate(-195,-VH*.4);g.translate(-bx,0);g.scale(s,s);
  g.drawImage(img[ici],0,0,img[ici].width/2,img[ici].height/2);L.vie();g.restore();
  /* les pièces de la vente */
  for(const p of pieces){p.t+=dt;if(p.t<0)continue;p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;rond(g,p.x,p.y,6*Math.abs(Math.cos(p.t*9))+1,6.5,'#f0be64');rond(g,p.x,p.y,3*Math.abs(Math.cos(p.t*9)),3.4,'#ffe2a0')}
  pieces=pieces.filter(p=>p.y<VH+20);
  if(etat!=='menu')return;
  /* le bas : titre, cartes, gros bouton */
  const bas=VH-14,q=ici==='quai',ht=q?146:236,hp=q?108:120;let d=g.createLinearGradient(0,bas-ht,0,bas-hp);d.addColorStop(0,'rgba(6,8,14,0)');d.addColorStop(1,'rgba(6,8,14,.93)');g.fillStyle=d;g.fillRect(0,bas-ht,390,ht-hp);g.fillStyle='rgba(6,8,14,.93)';g.fillRect(0,bas-hp-1,390,VH-bas+hp+1);
  if(!q){const sous=coupe(L.sous(),340).slice(0,2),h2=sous.length>1?17:0;
  texte(L.titre,195,bas-137-h2,34,300,'#f4e8d0',5);sous.forEach((l,i)=>texte(l,195,bas-116-h2+i*17,14,300,'#c8bcae',.6))}
  const cartes=L.cartes(),n=cartes.length;
  cartes.forEach(([a,b,fait,actif],i)=>{const w=(350-(n-1)*7)/n,x=20+i*(w+7),y=bas-102;
    bar(g,x,y,w,48,actif?'rgba(240,190,100,.22)':'rgba(255,255,255,.08)',10);g.strokeStyle=actif?'rgba(240,190,100,.8)':'rgba(255,255,255,.16)';g.lineWidth=1;g.stroke();
    texte(a,x+w/2,y+22,n>3?13:15,500,'#f4e8d0',.5,w-8);texte(b,x+w/2,y+39,11,300,'#f0be64',.5,w-8);zone(x,y,w,48,fait)});
  const[nom,fait]=L.bouton();d=g.createLinearGradient(0,bas-46,0,bas);d.addColorStop(0,'#fbd088');d.addColorStop(1,'#e5a94f');bar(g,20,bas-46,350,44,d,22);texte(nom,195,bas-18,17,700,'#1a1008',2.5,320);zone(20,bas-46,350,44,fait);
  /* le haut : retour ou la mer, et l'argent */
  const y=haut()-36;d=g.createLinearGradient(0,0,0,110);d.addColorStop(0,'rgba(5,8,16,.55)');d.addColorStop(1,'rgba(5,8,16,0)');g.fillStyle=d;g.fillRect(0,0,390,110);
  const pilule=(x,w)=>{bar(g,x,y,w,34,'rgba(8,10,18,.8)',17);g.strokeStyle='rgba(240,190,100,.5)';g.lineWidth=1;g.stroke()};
  pilule(282,94);rond(g,299,y+17,7,7,'#f0be64');texte(euros(jeu.sous),340,y+22,14,500,'#f4e8d0',0,62);
  if(ici==='quai'){pilule(14,124);texte('⚓ PRENDRE LA MER',76,y+22,12,500,'#f4e8d0',.5,112);zone(14,y-6,124,46,sortir)}
  else{pilule(14,34);ligne(g,34,y+10,27,y+17,'#f4e8d0',2.2);ligne(g,27,y+17,34,y+24,'#f4e8d0',2.2);zone(6,y-8,52,50,()=>aller('quai'))}
  if(depuis<.35){g.fillStyle=`rgba(3,5,10,${1-depuis/.35})`;g.fillRect(0,0,390,VH)}}

/* ---------- le doigt ---------- */
function appui(e,p){if(etat!=='menu'||doigt)return;doigt={id:e.pointerId,ox:p.x,oy:p.y,x:p.x,cam:bord(),glisse:false,quand:temps};elan=0}
function glisse(e,p){if(!doigt||e.pointerId!==doigt.id)return;const dx=p.x-doigt.ox;if(Math.hypot(dx,p.y-doigt.oy)>9)doigt.glisse=true;
  if(doigt.glisse&&ici==='quai'){const avant=cam;cam=borne(doigt.cam-dx,0,largeur()-390);const d=temps-doigt.quand;if(d>0){elan=borne((cam-avant)/Math.max(d,.016),-1400,1400);doigt.quand=temps}}}
function lache(e,annule){if(!doigt||e.pointerId!==doigt.id)return;const q=doigt;doigt=null;if(temps-q.quand>.12)elan=0;if(annule||q.glisse||etat!=='menu')return;elan=0;
  const b=boutons.find(b=>q.ox>=b.x&&q.ox<=b.x+b.w&&q.oy>=b.y&&q.oy<=b.y+b.h);if(b){vibre(15);b.fait();return}
  if(ici!=='quai'||q.oy>VH-160)return;const s=echelle(),x=(q.ox+bord())/s,y=q.oy/s;
  if(Math.abs(x-moi.x)<30&&y>490&&y<605){jouer(['salut','joie','danse'][moi.tour++%3]);vibre(15);return}
  const p=PORTES.find(p=>x>=p.x0&&x<p.x1&&y>290&&y<568);if(p){aller(p.id);return}
  if(y>668)sortir()}
/* sans ça, le « clic » que le téléphone ajoute après le doigt tombe sur le panneau qui vient de s'ouvrir et appuie tout seul sur un bouton */
cv.addEventListener('touchend',e=>{if(ouverte&&e.cancelable)e.preventDefault()},{passive:false});
return{get ouverte(){return ouverte},get lieu(){return ici},get boutons(){return boutons},entrer,sortir,dessin,appui,glisse,lache,aller,moi}})();
