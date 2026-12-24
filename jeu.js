const sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
const $=i=>document.getElementById(i);
/* nom, chance, taille mini, maxi, force, corps, ventre, forme */
const POISSONS=[
['Sardine',26,10,22,.6,'#6f93b8','#e4eef5'],['Girelle',20,12,25,.7,'#3f9a6a','#f08a3a'],
['Rouget',15,15,35,.8,'#d9503f','#f6c0a8'],['Rascasse',11,15,45,1,'#a83a2a','#e88a5a','epines'],
['Daurade',9,20,60,1.1,'#9aa6b4','#f0e6c0'],['Loup',7,30,85,1.25,'#54677a','#cdd8de'],
['Poulpe',5,25,90,1.3,'#b0527a','#e09ab4','poulpe'],['Congre',3,60,180,1.45,'#4a4a52','#9a9aa4','long'],
['Vieille botte',3,26,46,.5,'#6a4526','#3a2618','botte'],['Le Roi du Vieux-Port',1,90,200,1.7,'#e0a82a','#fff0a8','epines']];
function sprite(c,i,ombre){
  const [,,,,,dos,ventre,f]=POISSONS[i];c.width=48;c.height=30;const g=c.getContext('2d');
  const R=(x,y,w,h,col)=>{g.fillStyle=ombre?'#2a3560':col;g.fillRect(x,y,w,h)};
  if(f==='botte'){R(16,3,13,18,dos);R(16,18,24,8,dos);R(15,3,15,3,ventre);R(16,26,25,2,ventre);return}
  if(f==='poulpe'){for(let y=-9;y<=4;y++){const w=Math.round(Math.sqrt(81-y*y*(y<0?1:2.5)));R(24-w,12+y,w*2,1,y<0?dos:ventre)}
    for(let k=0;k<6;k++)for(let j=0;j<10;j++)R(12+k*4+Math.round(Math.sin(j*.8+k)*1.5),16+j,2,1,dos);
    R(19,9,3,3,'#fff');R(27,9,3,3,'#fff');R(20,10,2,2,'#111');R(28,10,2,2,'#111');return}
  const rx=17,ry=f==='long'?4:i===0?5:i===4?11:8;
  for(let x=-rx;x<=rx;x++){const h=Math.round(ry*Math.sqrt(Math.max(0,1-x*x/(rx*rx))));if(!h)continue;const y=15+(f==='long'?Math.round(Math.sin(x*.3)*3):0);
    R(27+x,y-h,1,h,dos);R(27+x,y,1,h,ventre);R(27+x,y-h,1,1,'#1c2030');R(27+x,y+h-1,1,1,'#1c2030')}
  for(let k=0;k<9;k++){const h=Math.round(ry*.95*(k/8))+1;R(11-k,15-h,1,h*2,dos)}
  if(f==='epines')for(let k=0;k<5;k++)R(20+k*4,15-ry-3,1,4,ventre);else R(23,15-ry-2,8,2,dos);
  R(38,12,3,3,'#fff');R(39,13,2,2,'#111');R(42,17,3,1,'#1c2030');
}

/* ---------- l'état ---------- */
const cv=$('jeu'),g=cv.getContext('2d');let W,H,Z,oy;
function taille(){const d=Math.min(2,devicePixelRatio||1);W=cv.width=Math.round(innerWidth*d);H=cv.height=Math.round(innerHeight*d);
  Z=Math.min(W/180,H/300);oy=Math.min(0,(H-390*Z)*.72)}
addEventListener('resize',taille);taille();
const PRIX=[3,4,7,10,16,22,24,34,1,300];
const CANNES=[['Bambou de pépé',0,1],['Canne en fibre',60,.82],['Carbone de compét’',220,.66],['La Excalibur',600,.5]];
const MOULINETS=[['Moulinet rouillé',0,1],['Moulinet huilé',90,1.3],['Moulinet turbo',350,1.65]];
const APPATS=[['Mie de pain',0,1],['Vers bien gras',70,.65],['Recette secrète de Mémé',280,.4]];
const SACS=[['Sac plastique',0,6],['Seau',80,10],['Glacière',260,18]];
const BOUTIQUE={canne:['🎣 Canne',CANNES],moulinet:['⚙️ Moulinet',MOULINETS],appat:['🪱 Appât',APPATS],sac:['🧺 Sac',SACS]};
const OBJETS=[['Un dentier','Il sourit encore. Toi moins.',9],['Une chaussette orpheline','Sa sœur est portée disparue depuis 2019.',2],['Un téléphone','47 appels manqués de « Maman ».',18],['Un slip léopard taille XXL','Quelqu’un est rentré très léger hier soir.',6],['Une bouteille avec un mot','« Tu me dois toujours 20 balles. » Signé : la mer.',20],['Une alliance','Histoire compliquée. Tu la revends sans poser de questions.',45]];
/* les missions de Fanny : poisson demandé, combien, récompense, le texte */
const MISSIONS=[
[0,3,25,'Mon chat fait la grève de la faim. Trois sardines, sinon il appelle la CGT.'],
[8,1,30,'Mon ex a perdu sa botte en partant par la fenêtre. Repêche-la, je veux la lui facturer.'],
[2,3,55,'Ce soir j’ai un rencard. Trois rougets. S’il est moche, je mange les trois.'],
[6,1,90,'Un client dit qu’un poulpe lui a pincé les fesses. Ramène le coupable.'],
[4,3,130,'Ma belle-mère vient manger. Trois daurades, ou une très grosse arête.'],
[5,2,200,'Deux loups. La mairie vient dîner et j’ai une terrasse à faire pardonner.'],
[7,1,300,'Un congre. Pour le mettre dans le lit de Marius. Il sait pourquoi.'],
[9,1,1000,'Le Roi du Vieux-Port. Attrape-le et la tournée est pour toute la ville.']];
const PHRASES={
marius:['Oh minot ! Ça sent la marée, ou c’est toi ?','Je paie cash. Enfin, cash : je paie.','Ta sardine a bouché le port, tu le savais ?','Le poisson est frais. Le vendeur, moins.'],
fanny:['Ici on fait crédit aux gens de plus de 90 ans accompagnés de leurs parents.','Le pastis c’est comme les seins : un c’est pas assez, trois c’est trop.','Toi tu as une tête à avoir une mission.'],
momo:['Une bonne canne, c’est comme le reste : c’est pas la taille… mais un peu quand même.','Garantie à vie. La vie de la canne.','Je l’ai testée moi-même. Dans ma baignoire.']};
let jeu={sous:0,sac:[],canne:0,moulinet:0,appat:0,taille:0,mission:0,fait:0,maj:0},carnet={},joueur=null,av=null,peauJ=2,estJour=true;
let etat='marche',t=0,quand=0,poisson=0,prise=0,tension=0,tient=false,vise={x:157,y:302},vol=0;
let coin=0,lieu='ponton',manche=null,parti=null,saut=null,sautQuand=0,serie=0,mouette=null,message=0;
const au=a=>a[Math.floor(Math.random()*a.length)];
const dire=(s,d)=>{$('dire').textContent=s;message=d?t+d:0};
const vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
function compteur(){$('sous').textContent='🪙 '+jeu.sous+'  ·  🐟 '+jeu.sac.length+'/'+SACS[jeu.taille][2]}

/* ---------- ce qu'on peut faire là où on est ---------- */
function bouton(texte,action){const b=$('action');if(!texte){b.hidden=true;return}if(b.textContent!==texte)b.textContent=texte;b.hidden=false;b.onclick=action}
function asseoir(i){
  if(jeu.sac.length>=SACS[jeu.taille][2]){dire('Sac plein ! Va voir Marius',2500);return}
  coin=i;lieu=Ville.COINS[i].lieu;pret();
}
function agir(){
  const l=Ville.proche();if(!l||etat!=='marche')return;manche=null;
  if(l.coin!==undefined)asseoir(l.coin);
  else if(l.gens.id==='marius')vendre();else if(l.gens.id==='fanny')mission();else if(l.gens.id==='momo')boutique();
  else{fiche('<h2>'+l.gens.nom+'</h2><p>« '+au(l.gens.dit)+' »</p>'+fermer);brancher()}
}
function marcher(){etat='marche';tient=false;manche=null;saut=null;mouette=null;$('jauges').hidden=true;$('fiche').hidden=true;dire('')}
function pret(){etat='pret';tient=false;saut=null;$('jauges').hidden=true;$('fiche').hidden=true;dire('Touche l’eau pour lancer')}

/* ---------- les fiches ---------- */
let assisDerriere=false;
function fiche(html){assisDerriere=etat==='pret';etat='fiche';bouton();dire('');$('carte').innerHTML=html;$('fiche').hidden=false;$('carte').scrollTop=0}
const fermer='<button id="fermer" class="gris">Fermer</button>';
function brancher(){const f=$('fermer');if(f)f.onclick=marcher}
function vendre(){
  const total=jeu.sac.reduce((s,f)=>s+f[2],0);
  fiche('<h2>Chez Marius</h2><p>« '+au(PHRASES.marius)+' »</p>'+(jeu.sac.length?jeu.sac.map(f=>'<div class="ligne"><canvas></canvas><div><b>'+POISSONS[f[0]][0]+'</b><small>'+f[1]+' cm · '+f[2]+' 🪙</small></div></div>').join('')+'<button id="tout">Tout vendre : '+total+' 🪙</button>':'<p>Ton sac est vide. Va pêcher.</p>')+fermer);
  $('carte').querySelectorAll('.ligne canvas').forEach((c,i)=>sprite(c,jeu.sac[i][0]));brancher();
  const b=$('tout');if(b)b.onclick=()=>{jeu.sous+=total;jeu.sac=[];sauver();compteur();marcher();dire('+'+total+' 🪙 ! Marius pleure un peu',2500)};
}
function mission(){
  const m=MISSIONS[jeu.mission];
  if(!m){fiche('<h2>Fanny</h2><p>« Tu as tout fait. Le quartier t’appelle Monsieur. »</p>'+fermer);brancher();return}
  const[p,n,prix,texte]=m,ok=jeu.fait>=n;
  fiche('<h2>Fanny</h2><p>« '+texte+' »</p><canvas></canvas><p><b>'+POISSONS[p][0]+' : '+Math.min(jeu.fait,n)+'/'+n+'</b><br>Récompense : '+prix+' 🪙</p>'+(ok?'<button id="rendre">Empocher</button>':'<p><small>'+Ville.COINS.filter(c=>c.chances[p]).map(c=>c.nom).join(' · ')+'</small></p>')+fermer);
  sprite($('carte').querySelector('canvas'),p);brancher();
  const b=$('rendre');if(b)b.onclick=()=>{jeu.sous+=prix;jeu.mission++;jeu.fait=0;sauver();compteur();mission()};
}
function boutique(){
  fiche('<h2>Chez Momo</h2><p>« '+au(PHRASES.momo)+' »</p>'+Object.entries(BOUTIQUE).map(([k,[titre,l]])=>{const cle=k==='sac'?'taille':k,s=l[jeu[cle]+1];return '<div class="ligne"><div><b>'+titre+'</b><small>'+l[jeu[cle]][0]+(s?' → '+s[0]:' · au maximum')+'</small></div></div>'+(s?'<button data-k="'+cle+'" data-p="'+s[1]+'"'+(jeu.sous<s[1]?' disabled':'')+'>'+s[1]+' 🪙</button>':'')}).join('')+fermer);
  brancher();$('carte').querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const p=+b.dataset.p;if(jeu.sous<p)return;jeu.sous-=p;jeu[b.dataset.k]++;sauver();compteur();boutique()});
}
function voirCarnet(){
  if(etat!=='marche'&&etat!=='pret')return;
  const retour=etat,n=Object.keys(carnet).length;
  fiche('<h2>Carnet '+n+'/'+POISSONS.length+'</h2>'+POISSONS.map((p,i)=>'<div class="ligne"><canvas></canvas><div><b>'+(carnet[i]?p[0]:'???')+'</b><small>'+(carnet[i]?carnet[i][0]+' pris · record '+carnet[i][1]+' cm':'pas encore pêché')+'</small></div></div>').join('')+'<button id="suite">Fermer</button>');
  $('carte').querySelectorAll('.ligne canvas').forEach((c,i)=>sprite(c,i,!carnet[i]));
  $('suite').onclick=()=>retour==='pret'?pret():marcher();
}
$('bcarnet').onclick=voirCarnet;

/* ---------- le plan ---------- */
const DESTINATIONS=[['⚓ Le ponton du cabanon',60,1872],['🐟 Poissonnerie de Marius',165,704],['📜 Bar Chez Fanny',305,704],['🛒 Matériel Chez Momo',590,704],['⛲ La place',1010,710],['🏘️ Le Panier',250,320],['🎬 La Joliette',900,1100],['🫒 Noailles',600,1490],['🍹 Les terrasses du port',900,1882],['🚌 La calanque',3554,312]];
function plan(){
  if(etat!=='marche'&&etat!=='pret')return;
  fiche('<h2>Où tu vas ?</h2><canvas></canvas>'+DESTINATIONS.map((d,i)=>'<button data-i="'+i+'">'+d[0]+'</button>').join('')+fermer);brancher();
  const cp=$('carte').querySelector('canvas');Ville.plan(cp);cp.style.cssText='width:100%;height:auto';
  $('carte').querySelectorAll('button[data-i]').forEach(b=>b.onclick=()=>{const[,x,y]=DESTINATIONS[+b.dataset.i],c=Ville.COINS.findIndex(c=>c.x===x);marcher();Ville.placer(x,y);if(c>=0)asseoir(c)});
}
$('bplan').onclick=plan;

/* ---------- la pêche ---------- */
function tirer(){const c=Ville.COINS[coin].chances;let n=Math.random()*c.reduce((s,v)=>s+v,0);return c.findIndex(v=>(n-=v)<0)}
function combattre(){etat='combat';prise=.3;tension=.2;tient=true;$('jauges').hidden=false;saut=null;sautQuand=t+600+Math.random()*900}
const SENS={haut:['▲','Il saute ! Glisse vers le HAUT'],gauche:['◀','Il file ! Glisse à GAUCHE'],droite:['▶','Il file ! Glisse à DROITE']};
function maj(dt){
  if(message&&t>message){message=0;$('dire').textContent=etat==='pret'?'Touche l’eau pour lancer':''}
  if(etat==='marche'){
    const n=manche?Math.hypot(manche.x-manche.x0,manche.y-manche.y0):0,m=40*W/innerWidth;
    const pris=Ville.avancer(dt,n>8?(manche.x-manche.x0)/m:0,n>8?(manche.y-manche.y0)/m:0);
    if(pris){jeu.sous+=5*pris;sauver();compteur();dire('+5 🪙 trouvés par terre',1500);vibre(30)}
    const l=Ville.proche();if(l)bouton(l.texte,agir);else bouton();
  }else if(etat==='pret')bouton('🏙️ Retour en ville',marcher);
  else bouton();
  if(etat==='lance'){vol+=dt/.6;if(vol>=1){etat='attente';quand=t+(1500+Math.random()*3500)*APPATS[jeu.appat][2];dire('Attends que ça morde…')}}
  else if(etat==='attente'&&t>quand){etat='mord';poisson=tirer();quand=t+1100;dire('Ça mord ! Touche !');vibre([80,40,80])}
  else if(etat==='mord'&&t>quand){pret();dire('Trop tard, il a filé',2000)}
  else if(etat==='combat'){
    const force=POISSONS[poisson][4],dur=force*CANNES[jeu.canne][2],rush=Math.sin(t*.0023*force)+Math.sin(t*.0061)>1;
    if(!saut&&t>sautQuand){saut={s:au(Object.keys(SENS)),fin:t+1500};vibre(60)}
    if(saut&&t>saut.fin){saut=null;tension+=.3*dur;prise-=.12;serie=0;sautQuand=t+1800+Math.random()*1800;vibre(120)}
    if(tient){prise+=dt*.15*MOULINETS[jeu.moulinet][2]/force;tension+=dt*(rush?.95:.34)*dur}else{tension-=dt*.75;prise-=dt*(rush?.09:.04)*force}
    tension=Math.max(0,tension);
    dire(saut?SENS[saut.s][1]:rush?'Il tire ! Lâche !':tient?'Mouline…':'Maintiens pour mouliner');
    $('prise').style.width=Math.min(100,prise*100)+'%';$('tension').style.width=Math.min(100,tension*100)+'%';
    $('tension').style.background=tension>.75?'#ff5a4a':tension>.45?'#ffb83a':'#7fd0ff';
    if(tension>=1){serie=0;pret();dire('CLAC ! Le fil a cassé',2500);vibre(250)}
    else if(prise<=0){serie=0;pret();dire('Il s’est barré en rigolant',2500)}
    else if(prise>=1)attrape();
  }
  else if(etat==='mouette'&&t>mouette.fin){mouette=null;serie=0;montrer('<h2>VOLÉ !</h2><p>La mouette s’est tirée avec ton poisson. Elle a même pas dit merci.</p>')}
}
function montrer(html){etat='fin';$('carte').innerHTML=html+'<button id="suite">Relancer</button><button id="lever" class="gris">Se lever</button>';
  setTimeout(()=>{if(etat!=='fin')return;$('fiche').hidden=false;$('suite').onclick=()=>{if(jeu.sac.length>=SACS[jeu.taille][2]){marcher();dire('Sac plein ! Va voir Marius',2500)}else pret()};$('lever').onclick=marcher},250)}
let prisEnCours=null;
function attrape(){
  tient=false;saut=null;$('jauges').hidden=true;dire('');vibre(150);
  if(Math.random()<.12){const[nom,texte,v]=au(OBJETS);jeu.sous+=v;sauver();compteur();montrer('<p>🎁 Trouvaille</p><h2>'+nom+'</h2><p>'+texte+'</p><p>+'+v+' 🪙</p>');return}
  const [,,mn,mx]=POISSONS[poisson],cm=Math.round(mn+Math.pow(Math.random(),1.7)*(mx-mn));
  prisEnCours=[poisson,cm];
  if(poisson!==8&&Math.random()<.22){etat='mouette';mouette={debut:t,fin:t+2200,x:0,y:0};dire('MOUETTE ! Tape-la !');vibre([60,30,60]);return}
  garder();
}
function garder(){
  const[p,cm]=prisEnCours,[nom,,mn,mx]=POISSONS[p],a=carnet[p],nouveau=!a,record=a&&cm>a[1];
  serie++;const bonus=1+Math.min(serie-1,5)*.1,prix=Math.round(PRIX[p]*(.6+.8*(cm-mn)/(mx-mn))*bonus)||1;
  carnet[p]=[(a?a[0]:0)+1,Math.max(cm,a?a[1]:0)];jeu.sac.push([p,cm,prix]);
  const m=MISSIONS[jeu.mission];if(m&&m[0]===p)jeu.fait++;sauver();compteur();
  montrer('<p>'+(nouveau?'✨ Nouvelle espèce !':record?'🏆 Record battu !':'Belle prise !')+'</p><h2>'+nom+'</h2><canvas></canvas><p>'+cm+' cm · vaut '+prix+' 🪙'+(serie>1?'<br>🔥 Série x'+serie:'')+(m&&m[0]===p?'<br>📜 Mission '+Math.min(jeu.fait,m[1])+'/'+m[1]:'')+'</p>');
  sprite($('carte').querySelector('canvas'),p);
}

/* ---------- le dessin ---------- */
function dessin(ms){
  requestAnimationFrame(dessin);const dt=Math.min(.05,(ms-t)/1000||0);t=ms;maj(dt);
  const s=ms/1000,u=Z,assis=etat!=='marche'&&!(etat==='fiche'&&!assisDerriere);
  g.imageSmoothingEnabled=false;
  if(!assis){
    Ville.dessiner(g,W,H,Z*.82,oy,s,av);
    if(manche&&etat==='marche'){const d=W/innerWidth,r=40*d,dx=manche.x-manche.x0,dy=manche.y-manche.y0,n=Math.max(1,Math.hypot(dx,dy)/r);
      g.fillStyle='rgba(10,20,45,.35)';g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=2*d;g.beginPath();g.arc(manche.x0,manche.y0,r,0,7);g.fill();g.stroke();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(manche.x0+dx/n,manche.y0+dy/n,r*.42,0,7);g.fill()}
    return;
  }
  g.fillStyle=estJour?'#2f7fd0':'#101230';g.fillRect(0,0,W,H);
  g.save();g.translate(Math.round(marge()),Math.round(oy));
  if(lieu==='ponton'){
    g.drawImage(Ponton.fond(s),0,0,180*Z,390*Z);g.drawImage(Ponton.couches().quai,0,0,180*Z,390*Z);
    calque.width=180;calque.height=390;Ponton.vie(calque.getContext('2d'),s);g.drawImage(calque,0,0,180*Z,390*Z);
    pecheur(s,u,true);g.drawImage(Ponton.devant(),0,0,180*Z,390*Z);Ponton.lucioles(pinceau,s);
  }else calanque(s,u);
  g.restore();
  const v=g.createRadialGradient(W/2,H*.55,W*.4,W/2,H*.55,H*.72);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,estJour?'rgba(4,30,60,.18)':'rgba(14,4,20,.5)');g.fillStyle=v;g.fillRect(0,0,W,H);
}
const marge=()=>(W-180*Z)/2;
const calque=document.createElement('canvas');
const pinceau={fillRect:(x,y,w,h)=>g.fillRect(x*Z,y*Z,w*Z,h*Z),set fillStyle(v){g.fillStyle=v},set globalAlpha(v){g.globalAlpha=v},createRadialGradient:(x,y,a,x2,y2,b)=>g.createRadialGradient(x*Z,y*Z,a*Z,x2*Z,y2*Z,b*Z)};
let cala=null;
function calanque(s,u){
  if(!cala)cala=Calanque.couches();
  const q=i=>g.drawImage(i,0,0,180*Z,390*Z),R=(x,y,l,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x*u),Math.round(y*u),Math.ceil(l*u),Math.ceil(h*u))};
  q(cala.decor);g.drawImage(cala.mer,0,196,180,194,0,196*Z,180*Z,194*Z);
  /* le clapot et le soleil qui scintillent */
  for(let i=0;i<120;i++){const k=(i%40)/40,y=198+((i*37)%180),x=((i*53.7+s*(3+i%5))%186)-6;if(Math.sin(s*2+i)<0)continue;g.globalAlpha=.55-k*.3;R(x,y,3+(i%7),1,'#d8fff6')}g.globalAlpha=1;
  for(let y=198;y<300;y+=3)if(Math.sin(s*3+y)>-.2)R(116+Math.sin(y*.7+s*1.7)*7,y,4+Math.abs(Math.sin(y+s))*8,1,'#ffffff');
  g.drawImage(cala.large,0,Math.round(Math.sin(s*1.2)*1.3*Z),180*Z,390*Z);
  for(let i=0;i<3;i++){const x=((s*(6+i)+i*71)%210)-15,y=62+i*31+Math.sin(s*.8+i)*4,a=Math.sin(s*7+i)>0?1:0;R(x,y,3,1,'#1d0f10');R(x+4,y,3,1,'#1d0f10');R(x+3,y+1,1,1,'#1d0f10');R(x-1,y-a,2,1,'#1d0f10');R(x+6,y-a,2,1,'#1d0f10')}
  q(cala.quai);pecheur(s,u,false);q(cala.devant);
  if(!estJour){g.globalCompositeOperation='multiply';R(-90,-60,360,520,'#8a6ab8');g.globalCompositeOperation='source-over'}
}
/* assis au bord : le même dessin partout, décalé jusqu'au coin de pêche */
function pecheur(s,u,reflet){
  g.save();
  const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x*u),Math.round(y*u),Math.ceil(w*u),Math.ceil(h*u))};
  const k=Z*5/6,souffle=Math.sin(s*2)>.55?k:0,px=119*Z-70*k,py=(Ponton.SOL-2)*Z-111*k,r=Ponton.reflet();
  if(reflet)for(let j=0;j<118;j+=2){g.globalAlpha=.3*(1-j/125);g.drawImage(r,0,28+j,128,2,px+Math.sin(j*.35+s*2.4)*k*3,(Ponton.SOL+58)*Z+j*k*.75,128*k,Math.ceil(1.2*k))}g.globalAlpha=1;
  g.fillStyle='rgba(20,6,10,.5)';g.beginPath();g.ellipse(116*Z,(Ponton.SOL-.5)*Z,19*k,3*k,0,0,7);g.fill();
  const m=Ponton.pecheur();g.drawImage(m,0,0,128,99,px,py+souffle,128*k,99*k);g.drawImage(m,0,99,128,61,px,py+99*k,128*k,61*k);
  const plie=etat==='combat'?tension*22+Math.sin(s*30)*tension*2:etat==='mord'?7+Math.sin(s*34)*2:Math.sin(s*1.3)*.8;
  const hx=px+68*k,hy=py+97*k+souffle,tx=(165-(etat==='combat'?tension*6:0))*u,ty=(209+plie)*u;
  const trait=(w,col,f)=>{g.lineWidth=w;g.strokeStyle=col;g.lineCap='round';g.beginPath();f();g.stroke()};
  const canne=()=>{g.moveTo(hx-8*k,hy+5*k);g.quadraticCurveTo((hx+tx)/2-2*u,(hy+ty)/2-(7+plie*.6)*u,tx,ty)};
  trait(2.2*u,'#1d0f10',canne);trait(1.15*u,['#d8a058','#e8e4d0','#5a5e78','#ffd23f'][jeu.canne],canne);
  let fx=vise.x,fy=vise.y;const bx=tx/u,by=ty/u,dans=etat==='attente'||etat==='mord'||etat==='combat';
  if(!dans&&etat!=='lance'){fx=bx-3+Math.sin(s*1.6)*1.5;fy=by+26}
  if(etat==='lance'){fx=bx+(vise.x-bx)*vol;fy=by+(vise.y-by)*vol-Math.sin(vol*Math.PI)*60}
  if(etat==='combat'){fx+=(144-fx)*prise*.7+Math.sin(s*12)*3*(1+tension);fy+=(282-fy)*prise*.6;if(saut){fx+=saut.s==='gauche'?-12:saut.s==='droite'?12:0;fy-=saut.s==='haut'?28:0}}
  if(etat==='attente')fy+=Math.sin(s*4)*.8;if(etat==='mord')fy+=3+Math.sin(s*30)*1.2;
  const Xb=fx*u,Y=fy*u;
  trait(Math.max(1.5,.45*u),etat==='combat'&&tension>.75?'#ff6a5a':'rgba(255,236,200,.9)',()=>{g.moveTo(tx,ty);g.quadraticCurveTo((tx+Xb)/2+(etat==='combat'?0:5*u),(ty+Y)/2+(dans&&etat!=='combat'?6*u:0),Xb,Y-2*u)});
  if(dans){g.strokeStyle='rgba(190,200,255,.6)';g.lineWidth=Math.max(1,.5*u);for(let i=0;i<2;i++){const c=(s*14+i*9)%18;g.globalAlpha=1-c/18;g.beginPath();g.ellipse(Xb,Y+2*u,(3+c)*u,(1+c*.28)*u,0,0,7);g.stroke()}g.globalAlpha=1}
  if(etat==='combat'){g.fillStyle='rgba(8,8,30,.55)';g.beginPath();g.ellipse(Xb+Math.sin(s*5)*4*u,Y+7*u,11*u,3.5*u,0,0,7);g.fill();
    for(let i=0;i<8;i++)R(fx+Math.sin(s*20+i*2)*9,fy-Math.abs(Math.cos(s*17+i))*8,1.2,1.2,'#dff4ff');
    if(saut){const c=document.createElement('canvas');sprite(c,poisson,true);if(saut.s==='haut')g.drawImage(c,Xb-24*u,Y-20*u,48*u,30*u);ecritIci(SENS[saut.s][0],fx,fy-24,24)}}
  else{R(fx-2.5,fy-4,5,8,'#1d0f10');R(fx-1.5,fy-3,3,3,'#f4ead8');R(fx-1.5,fy,3,3,'#e8423c')}
  g.fillStyle='#1d0f10';g.fillRect(hx-4*k,hy-3*k,11*k,9*k);g.fillStyle=Perso.PALETTES.peau[peauJ]||Perso.PALETTES.peau[2];g.fillRect(hx-3*k,hy-2*k,9*k,7*k);
  if(etat==='mord')ecritIci('!',fx,fy-10,20);
  g.restore();
  if(mouette){const a=Math.min(1,(t-mouette.debut)/(mouette.fin-mouette.debut)),mx=185-a*66,my=140+a*90+Math.sin(s*9)*4;
    mouette.x=mx*Z+marge();mouette.y=my*Z+oy;const b=Math.sin(s*16)*7;g.save();g.translate(mouette.x,my*Z+oy);g.scale(Z,Z);
    const P=(x,y,l,n,c)=>{g.fillStyle=c;g.fillRect(x,y,l,n)};P(-11,-6,22,12,'#1d0f10');P(-10,-5,20,10,'#fff');P(-18,-4-b,14,5,'#1d0f10');P(-17,-3-b,13,3,'#c8d0e0');P(6,-4-b,14,5,'#1d0f10');P(6,-3-b,13,3,'#c8d0e0');P(-15,-8,9,9,'#1d0f10');P(-14,-7,7,7,'#fff');P(-12,-5,2,2,'#1d0f10');P(-21,-3,7,3,'#ffb83a');g.restore()}
}
function ecritIci(s,x,y,taille){g.font=taille*Z+"px 'Lilita One',sans-serif";g.textAlign='center';g.lineWidth=2.4*Z;g.strokeStyle='#4a2406';g.strokeText(s,x*Z,y*Z);g.fillStyle='#ffd23a';g.fillText(s,x*Z,y*Z)}

/* ---------- le doigt ---------- */
const enScene=e=>{const d=W/innerWidth;return{sx:e.clientX*d,sy:e.clientY*d,x:(e.clientX*d-marge())/Z,y:(e.clientY*d-oy)/Z}};
cv.addEventListener('pointerdown',e=>{
  cv.setPointerCapture(e.pointerId);const p=enScene(e);
  if(etat==='marche'){manche={id:e.pointerId,x0:p.sx,y0:p.sy,x:p.sx,y:p.sy}}
  else if(etat==='pret'){etat='lance';vol=0;const rx=p.x;vise={x:Math.min(172,Math.max(146,rx)),y:Math.min(342,Math.max(292,p.y))};dire('')}
  else if(etat==='attente'){pret();dire('Ligne remontée',1500)}
  else if(etat==='mord'){combattre();parti={x:p.sx,y:p.sy}}
  else if(etat==='combat'){tient=true;parti={x:p.sx,y:p.sy}}
  else if(etat==='mouette'&&Math.hypot(p.sx-mouette.x,p.sy-mouette.y)<46*Z){mouette=null;jeu.sous+=5;dire('PAF ! +5 🪙',1500);garder()}
});
cv.addEventListener('pointermove',e=>{
  const p=enScene(e);
  if(etat==='marche'&&manche&&manche.id===e.pointerId){manche.x=p.sx;manche.y=p.sy}
  if(etat==='combat'&&saut&&parti){const dx=p.sx-parti.x,dy=p.sy-parti.y,seuil=W*.09;
    const geste=dy<-seuil&&-dy>Math.abs(dx)?'haut':dx<-seuil?'gauche':dx>seuil?'droite':null;
    if(geste===saut.s){saut=null;prise+=.14;tension=Math.max(0,tension-.2);parti={x:p.sx,y:p.sy};sautQuand=t+1800+Math.random()*1800;vibre(30)}}
});
for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,()=>{tient=false;parti=null;manche=null});
addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- la sauvegarde ---------- */
function fondre(b){for(const k in b){const a=carnet[k];carnet[k]=a?[Math.max(a[0],b[k][0]),Math.max(a[1],b[k][1])]:b[k]}}
let envoi=0;
function sauver(){
  jeu.maj=Date.now();
  try{localStorage.setItem('bd_carnet_'+joueur,JSON.stringify(carnet));localStorage.setItem('bd_jeu_'+joueur,JSON.stringify(jeu))}catch(e){}
  clearTimeout(envoi);envoi=setTimeout(async()=>{try{await sb.auth.updateUser({data:{carnet,jeu}})}catch(e){}},600);
}
sb.auth.getUser().then(({data})=>{
  if(!data.user){location.replace('index.html');return}
  const meta=data.user.user_metadata;
  if(meta.avatar===undefined){location.replace('creation.html');return}
  av=meta.avatar;joueur=data.user.id;peauJ=apparence(av).peau;
  let jour=true;try{jour=localStorage.getItem('bd_heure')!=='soir'}catch(e){}
  const heure=()=>{Ponton.preparer(av,jour);Ville.preparer();cala=null;estJour=jour;$('bheure').textContent=jour?'🌙':'☀️'};heure();$('bheure').hidden=false;
  $('bheure').onclick=()=>{jour=!jour;try{localStorage.setItem('bd_heure',jour?'jour':'soir')}catch(e){}heure()};
  fondre(meta.carnet||{});let ici_=null;try{fondre(JSON.parse(localStorage.getItem('bd_carnet_'+joueur)||'{}'));ici_=JSON.parse(localStorage.getItem('bd_jeu_'+joueur))}catch(e){}
  const garde=[meta.jeu,ici_].filter(Boolean).sort((a,b)=>b.maj-a.maj)[0];if(garde)Object.assign(jeu,garde);
  $('bcarnet').hidden=false;$('bplan').hidden=false;$('sous').hidden=false;compteur();
  dire('Glisse ton doigt pour marcher',5000);requestAnimationFrame(dessin);
});
