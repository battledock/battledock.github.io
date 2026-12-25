const sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
const POISSONS=[
['Sardine',26,10,22,.6,'#6f93b8','#e4eef5'],['Girelle',20,12,25,.7,'#3f9a6a','#f08a3a'],
['Rouget',15,15,35,.8,'#d9503f','#f6c0a8'],['Rascasse',11,15,45,1,'#a83a2a','#e88a5a','epines'],
['Daurade',9,20,60,1.1,'#9aa6b4','#f0e6c0'],['Loup',7,30,85,1.25,'#54677a','#cdd8de'],
['Poulpe',5,25,90,1.3,'#b0527a','#e09ab4','poulpe'],['Congre',3,60,180,1.45,'#4a4a52','#9a9aa4','long'],
['Vieille botte',3,26,46,.5,'#6a4526','#3a2618','botte'],['Le Roi du Vieux-Port',1,90,200,1.7,'#e0a82a','#fff0a8','epines']];
const PRIX=[3,4,7,10,16,22,24,34,1,300];
const CANNES=[['Bambou de pépé',0,1],['Canne en fibre',60,.82],['Carbone de compét’',220,.66],['La Excalibur',600,.5]];
const MOULINETS=[['Moulinet rouillé',0,1],['Moulinet huilé',90,1.3],['Moulinet turbo',350,1.65]];
const APPATS=[['Mie de pain',0,1],['Vers bien gras',70,.65],['Recette secrète de Mémé',280,.4]];
const SACS=[['Sac plastique',0,6],['Seau',80,10],['Glacière',260,18]];
const BOUTIQUE={canne:['Canne',CANNES],moulinet:['Moulinet',MOULINETS],appat:['Appât',APPATS],sac:['Sac',SACS]};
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

const $=i=>document.getElementById(i);
/* poisson en silhouette lisse */
function sprite(c,i,ombre){
  const [,,,,,dos,ventre,f]=POISSONS[i];c.width=192;c.height=96;const g=c.getContext('2d');g.scale(4,4);
  const D=ombre?'#202a3a':dos,V=ombre?'#202a3a':ventre,P=(col,fn)=>{g.fillStyle=col;g.beginPath();fn();g.fill()};
  if(f==='botte'){P(D,()=>{g.moveTo(18,2);g.lineTo(28,2);g.lineTo(28,12);g.quadraticCurveTo(40,14,40,20);g.lineTo(18,20)});P(V,()=>g.rect(18,20,22,2));return}
  if(f==='poulpe'){P(D,()=>g.ellipse(24,9,9,8,0,0,7));g.strokeStyle=D;g.lineWidth=2;g.lineCap='round';for(let k=0;k<6;k++){g.beginPath();g.moveTo(17+k*2.8,13);g.quadraticCurveTo(10+k*5.5,18,8+k*6.5,22-(k%2)*3);g.stroke()}
    if(!ombre){P('#0a0e16',()=>{g.arc(21,10,1.3,0,7);g.arc(27,10,1.3,0,7)})}return}
  const ry=f==='long'?3:i===0?4.5:i===4?10:7.5;
  P(D,()=>{g.moveTo(10,12);g.lineTo(2,12-ry);g.quadraticCurveTo(6,12,2,12+ry);g.closePath()});
  P(D,()=>{g.moveTo(8,12);g.bezierCurveTo(16,12-ry*1.3,36,12-ry*1.3,46,12);g.closePath()});
  P(V,()=>{g.moveTo(8,12);g.bezierCurveTo(16,12+ry*1.3,36,12+ry*1.3,46,12);g.closePath()});
  if(f==='epines')for(let k=0;k<5;k++)P(D,()=>{g.moveTo(18+k*4,12-ry*.85);g.lineTo(19+k*4,12-ry-3.5);g.lineTo(22+k*4,12-ry*.85)});
  if(!ombre)P('#0a0e16',()=>g.arc(39,10.5,1.2,0,7));
}
let jeu={sous:0,sac:[],canne:0,moulinet:0,appat:0,taille:0,mission:0,fait:0,maj:0},carnet={},joueur=null;
let etat='menu',t=0,quand=0,poisson=0,prise=0,tension=0,tient=false,vol=0,vise={x:300,y:560};
let lieu='joliette',saut=null,sautQuand=0,serie=0,mouette=null,message=0,parti=null;
const COINS={joliette:{nom:'Quai de la Joliette',chances:[34,26,18,10,6,0,6,0,8,0]},calanque:{nom:'La calanque',chances:[0,12,8,14,22,20,10,9,3,3]}};
const au=a=>a[Math.floor(Math.random()*a.length)];
const dire=(s,d)=>{$('dire').textContent=s;message=d?t+d:0};
const vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const euros=n=>n.toLocaleString('fr-FR')+' €';
function compteur(){Scene.actualiser();$('sous').textContent=euros(jeu.sous);$('sac').textContent=jeu.sac.length?jeu.sac.length+' à vendre':'Sac vide';
  const d=new Date();$('heure').textContent=d.getHours()+' H '+String(d.getMinutes()).padStart(2,'0')+' · SAC '+jeu.sac.length+'/'+SACS[jeu.taille][2];$('lieu').textContent=COINS[lieu].nom}
const plein=()=>jeu.sac.length>=SACS[jeu.taille][2];

/* ---------- les écrans ---------- */
function ecran(e){etat=e;$('menu').hidden=e!=='menu';$('retour').hidden=!['pret','attente','mord','lance'].includes(e);$('jauges').hidden=e!=='combat';if(e!=='fiche'&&e!=='fin')$('fiche').hidden=true}
function accueil(){tient=false;saut=null;mouette=null;ecran('menu');dire('');compteur()}
function pret(){tient=false;saut=null;ecran('pret');dire('Touche l’eau pour lancer')}
function lancer(){if(plein()){dire('Sac plein : passe à la criée',2500);return}pret()}
function fiche(titre,corps,pied){ecran('fiche');dire('');$('carte').innerHTML='<header><h2>'+titre+'</h2><button id="fermer">Fermer</button></header>'+corps+(pied||'');$('fiche').hidden=false;$('carte').scrollTop=0;$('fermer').onclick=accueil}
const citation=s=>'<p class="dit">« '+s+' »</p>';
const ligne=(titre,sous,droite,dessin)=>'<div class="ligne">'+(dessin?'<canvas></canvas>':'')+'<div><b>'+titre+'</b><small>'+sous+'</small></div>'+(droite||'')+'</div>';
function peindreLignes(ids,ombre){$('carte').querySelectorAll('.ligne canvas').forEach((c,i)=>sprite(c,ids[i],ombre&&ombre(ids[i])))}
function vendre(){
  const total=jeu.sac.reduce((s,f)=>s+f[2],0);
  fiche('La criée',citation(au(PHRASES.marius))+(jeu.sac.length?jeu.sac.map(f=>ligne(POISSONS[f[0]][0],f[1]+' cm','<em>'+euros(f[2])+'</em>',true)).join(''):'<p class="vide">Rien à vendre.</p>'),jeu.sac.length?'<button class="plein" id="tout">Tout vendre · '+euros(total)+'</button>':'');
  peindreLignes(jeu.sac.map(f=>f[0]));
  const b=$('tout');if(b)b.onclick=()=>{jeu.sous+=total;jeu.sac=[];sauver();accueil();dire('+'+euros(total),2500)};
}
function mission(){
  const m=MISSIONS[jeu.mission];
  if(!m){fiche('Contrats',citation('Tu as tout fait. Le quartier t’appelle Monsieur.'));return}
  const[p,n,prix,texte]=m,ok=jeu.fait>=n;
  const ou=Object.values(COINS).filter(c=>c.chances[p]).map(c=>c.nom).join(' · ');
  fiche('Contrats',citation(texte)+ligne(POISSONS[p][0]+' · '+Math.min(jeu.fait,n)+'/'+n,ou,'<em>'+euros(prix)+'</em>',true),ok?'<button class="plein" id="rendre">Encaisser</button>':'');
  peindreLignes([p]);
  const b=$('rendre');if(b)b.onclick=()=>{jeu.sous+=prix;jeu.mission++;jeu.fait=0;sauver();compteur();mission()};
}
function boutique(){
  fiche('Matériel',citation(au(PHRASES.momo))+Object.entries(BOUTIQUE).map(([k,[titre,l]])=>{const cle=k==='sac'?'taille':k,s=l[jeu[cle]+1];
    return ligne(titre,l[jeu[cle]][0]+(s?' → '+s[0]:' · au maximum'),s?'<button class="prix" data-k="'+cle+'" data-p="'+s[1]+'"'+(jeu.sous<s[1]?' disabled':'')+'>'+euros(s[1])+'</button>':'')}).join(''));
  $('carte').querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const p=+b.dataset.p;if(jeu.sous<p)return;jeu.sous-=p;jeu[b.dataset.k]++;sauver();compteur();boutique()});
}
function voirCarnet(){
  const n=Object.keys(carnet).length;
  fiche('Carnet · '+n+'/'+POISSONS.length,POISSONS.map((p,i)=>ligne(carnet[i]?p[0]:'Inconnu',carnet[i]?carnet[i][0]+' pris · record '+carnet[i][1]+' cm':'pas encore pêché','',true)).join(''));
  peindreLignes(POISSONS.map((p,i)=>i),i=>!carnet[i]);
}
function changerLieu(){lieu=lieu==='joliette'?'calanque':'joliette';try{localStorage.setItem('bd_lieu',lieu)}catch(e){}Scene.lieu(lieu);compteur()}

/* ---------- la pêche ---------- */
function tirer(){const c=COINS[lieu].chances;let n=Math.random()*c.reduce((s,v)=>s+v,0);return c.findIndex(v=>(n-=v)<0)}
function combattre(){prise=.3;tension=.2;tient=true;saut=null;sautQuand=t+600+Math.random()*900;ecran('combat')}
const SENS={haut:['↑','Il saute ! Glisse vers le haut'],gauche:['←','Il file ! Glisse à gauche'],droite:['→','Il file ! Glisse à droite']};
function maj(dt){
  if(message&&t>message){message=0;$('dire').textContent=etat==='pret'?'Touche l’eau pour lancer':''}
  if(etat==='lance'){vol+=dt/.6;if(vol>=1){ecran('attente');quand=t+(1500+Math.random()*3500)*APPATS[jeu.appat][2];dire('Attends la touche…')}}
  else if(etat==='attente'&&t>quand){ecran('mord');poisson=tirer();quand=t+1100;dire('Ça mord ! Touche !');vibre([80,40,80])}
  else if(etat==='mord'&&t>quand){pret();dire('Trop tard',2000)}
  else if(etat==='combat'){
    const force=POISSONS[poisson][4],dur=force*CANNES[jeu.canne][2],rush=Math.sin(t*.0023*force)+Math.sin(t*.0061)>1;
    if(!saut&&t>sautQuand){saut={s:au(Object.keys(SENS)),fin:t+1500};vibre(60)}
    if(saut&&t>saut.fin){saut=null;tension+=.3*dur;prise-=.12;serie=0;sautQuand=t+1800+Math.random()*1800;vibre(120)}
    if(tient){prise+=dt*.15*MOULINETS[jeu.moulinet][2]/force;tension+=dt*(rush?.95:.34)*dur}else{tension-=dt*.75;prise-=dt*(rush?.09:.04)*force}
    tension=Math.max(0,tension);
    dire(saut?SENS[saut.s][1]:rush?'Il tire ! Lâche !':tient?'Mouline…':'Maintiens pour mouliner');
    $('prise').style.width=Math.min(100,prise*100)+'%';$('tension').style.width=Math.min(100,tension*100)+'%';
    $('tension').style.background=tension>.75?'#ff5a4a':tension>.45?'#eaa764':'#9db4c8';
    if(tension>=1){serie=0;pret();dire('Le fil a cassé',2500);vibre(250)}
    else if(prise<=0){serie=0;pret();dire('Il s’est barré',2500)}
    else if(prise>=1)attrape();
  }
  else if(etat==='mouette'&&t>mouette.fin){mouette=null;serie=0;montrer('<h3>Volé</h3><p>La mouette s’est tirée avec ton poisson. Elle n’a même pas dit merci.</p>')}
}
function montrer(html){ecran('fin');dire('');$('carte').innerHTML=html+'<button class="plein" id="suite">Relancer</button><button class="nu" id="lever">Retour au port</button>';
  setTimeout(()=>{if(etat!=='fin')return;$('fiche').hidden=false;$('suite').onclick=()=>{if(plein()){accueil();dire('Sac plein : passe à la criée',2500)}else pret()};$('lever').onclick=accueil},250)}
let prisEnCours=null;
function attrape(){
  tient=false;saut=null;vibre(150);
  if(Math.random()<.12){const[nom,texte,v]=au(OBJETS);jeu.sous+=v;sauver();compteur();montrer('<small>Trouvaille</small><h3>'+nom+'</h3><p>'+texte+'</p><p><em>+'+euros(v)+'</em></p>');return}
  const [,,mn,mx]=POISSONS[poisson],cm=Math.round(mn+Math.pow(Math.random(),1.7)*(mx-mn));
  prisEnCours=[poisson,cm];
  if(poisson!==8&&Math.random()<.22){ecran('mouette');mouette={debut:t,fin:t+2200,x:0,y:0};dire('Mouette ! Tape-la !');vibre([60,30,60]);return}
  garder();
}
function garder(){
  const[p,cm]=prisEnCours,[nom,,mn,mx]=POISSONS[p],a=carnet[p],nouveau=!a,record=a&&cm>a[1];
  serie++;const bonus=1+Math.min(serie-1,5)*.1,prix=Math.round(PRIX[p]*(.6+.8*(cm-mn)/(mx-mn))*bonus)||1;
  carnet[p]=[(a?a[0]:0)+1,Math.max(cm,a?a[1]:0)];jeu.sac.push([p,cm,prix]);
  const m=MISSIONS[jeu.mission];if(m&&m[0]===p)jeu.fait++;sauver();compteur();
  montrer('<small>'+(nouveau?'Nouvelle espèce':record?'Record battu':'Prise')+'</small><h3>'+nom+'</h3><canvas></canvas><p>'+cm+' cm · <em>'+euros(prix)+'</em>'+(serie>1?'<br>Série de '+serie:'')+(m&&m[0]===p?'<br>Contrat '+Math.min(jeu.fait,m[1])+'/'+m[1]:'')+'</p>');
  sprite($('carte').querySelector('canvas'),p);
}

/* ---------- le dessin ---------- */
const cv=$('jeu'),g=cv.getContext('2d');let K=1;
function taille(){const d=Math.min(2,devicePixelRatio||1);cv.width=Math.round(innerWidth*d);cv.height=Math.round(innerHeight*d);K=cv.width/390;Scene.taille(Math.round(cv.height/K),Math.min(2,K))}
let attendre=0;addEventListener('resize',()=>{clearTimeout(attendre);attendre=setTimeout(taille,120)});
function dessin(ms){
  requestAnimationFrame(dessin);const dt=Math.min(.05,(ms-t)/1000||0);t=ms;maj(dt);
  const s=ms/1000,HZ=Scene.HZ,H=Scene.H;g.setTransform(K,0,0,K,0,0);
  Scene.fond(g,s);
  const plie=etat==='combat'?tension*26+Math.sin(s*30)*tension*2:etat==='mord'?9+Math.sin(s*34)*3:Math.sin(s*1.3);
  const[bx,by]=Scene.pecheur(g,s,plie,{canne:jeu.canne,mouline:etat==='combat'&&tient}),dans=etat==='attente'||etat==='mord'||etat==='combat';
  let fx=vise.x,fy=vise.y;
  if(etat==='menu'||etat==='fiche'){fx=330;fy=Scene.QY+58}
  else if(!dans&&etat!=='lance'){fx=bx+2+Math.sin(s*1.6)*2;fy=by+52}
  if(etat==='lance'){fx=bx+(vise.x-bx)*vol;fy=by+(vise.y-by)*vol-Math.sin(vol*Math.PI)*110}
  if(etat==='combat'){fx+=(250-fx)*prise*.7+Math.sin(s*12)*6*(1+tension);fy+=(Scene.QY+30-fy)*prise*.6;if(saut){fx+=saut.s==='gauche'?-34:saut.s==='droite'?34:0;fy-=saut.s==='haut'?60:0}}
  if(etat==='attente')fy+=Math.sin(s*3)*1.5;if(etat==='mord')fy+=5+Math.sin(s*30)*2;
  g.strokeStyle=etat==='combat'&&tension>.75?'#ff6a5a':'rgba(255,215,170,.8)';g.lineWidth=.8;g.beginPath();g.moveTo(bx,by);g.quadraticCurveTo((bx+fx)/2+(etat==='combat'?0:8),(by+fy)/2+(dans&&etat!=='combat'?14:0),fx,fy);g.stroke();
  if(dans||etat==='menu'||etat==='fiche'){g.strokeStyle='#ffd9a8';g.lineWidth=.8;for(let i=0;i<3;i++){const c=(s*(etat==='mord'?48:16)+i*10)%30;g.globalAlpha=.7*(1-c/30);g.beginPath();g.ellipse(fx,fy,4+c,(4+c)*.28,0,0,7);g.stroke()}g.globalAlpha=1}
  if(dans){g.fillStyle='#eaa764';g.beginPath();g.arc(fx,fy-1,etat==='combat'?0:2.6,0,7);g.fill()}
  if(etat==='combat'){g.fillStyle='rgba(2,6,12,.6)';g.beginPath();g.ellipse(fx+Math.sin(s*5)*8,fy+12,26,7,0,0,7);g.fill();
    g.fillStyle='#e8f0f8';for(let i=0;i<14;i++){g.globalAlpha=.7;g.fillRect(fx+Math.sin(s*20+i*2)*18,fy-Math.abs(Math.cos(s*17+i))*16,1.6,1.6)}g.globalAlpha=1;
    if(saut){if(saut.s==='haut'){const c=sauteur;g.save();g.translate(fx,fy-4);g.rotate(-.5);g.drawImage(c,-34,-17,68,34);g.restore()}grand(SENS[saut.s][0],fx,fy-48,52)}}
  if(etat==='mord')grand('!',fx,fy-24,46);
  if(etat==='menu'||etat==='fiche')Scene.voile(g);
  if(mouette){const a=Math.min(1,(t-mouette.debut)/(mouette.fin-mouette.debut)),mx=420-a*190,my=HZ-120+a*230+Math.sin(s*9)*6,b=Math.sin(s*14)*14;
    mouette.x=mx;mouette.y=my;g.fillStyle='#f1ece4';g.beginPath();g.moveTo(mx-24,my-b);g.quadraticCurveTo(mx-10,my-10,mx,my-2);g.quadraticCurveTo(mx+10,my-10,mx+24,my-b);g.quadraticCurveTo(mx+9,my,mx+3,my+6);g.lineTo(mx-4,my+6);g.quadraticCurveTo(mx-9,my,mx-24,my-b);g.fill();g.fillStyle='#eaa764';g.beginPath();g.moveTo(mx-4,my+2);g.lineTo(mx-13,my+5);g.lineTo(mx-4,my+6);g.fill()}
}
const sauteur=document.createElement('canvas');
function grand(s,x,y,n){g.font='500 '+n+'px Oswald,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.7)';g.shadowBlur=10;g.fillText(s,x,y);g.shadowBlur=0}

/* ---------- le doigt ---------- */
const enScene=e=>({x:e.clientX*390/innerWidth,y:e.clientY*390/innerWidth});
cv.addEventListener('pointerdown',e=>{
  cv.setPointerCapture(e.pointerId);const p=enScene(e);
  if(etat==='pret'){ecran('lance');vol=0;vise={x:Math.min(372,Math.max(215,p.x)),y:Math.min(Scene.H*.86,Math.max(Scene.HZ+50,p.y))};dire('')}
  else if(etat==='attente'){pret();dire('Ligne remontée',1500)}
  else if(etat==='mord'){sprite(sauteur,poisson,true);combattre();parti=p}
  else if(etat==='combat'){tient=true;parti=p}
  else if(etat==='mouette'&&Math.hypot(p.x-mouette.x,p.y-mouette.y)<55){mouette=null;jeu.sous+=5;dire('Touchée · +5 €',1500);garder()}
});
cv.addEventListener('pointermove',e=>{
  const p=enScene(e);
  if(etat==='combat'&&saut&&parti){const dx=p.x-parti.x,dy=p.y-parti.y,seuil=35;
    const geste=dy<-seuil&&-dy>Math.abs(dx)?'haut':dx<-seuil?'gauche':dx>seuil?'droite':null;
    if(geste===saut.s){saut=null;prise+=.14;tension=Math.max(0,tension-.2);parti=p;sautQuand=t+1800+Math.random()*1800;vibre(30)}}
});
for(const n of ['pointerup','pointercancel'])cv.addEventListener(n,()=>{tient=false;parti=null});
addEventListener('contextmenu',e=>e.preventDefault());
$('lancer').onclick=lancer;$('retour').onclick=accueil;$('criee').onclick=vendre;$('materiel').onclick=boutique;$('contrats').onclick=mission;$('bcarnet').onclick=voirCarnet;$('lieu').onclick=changerLieu;

/* ---------- la sauvegarde ---------- */
function fondre(b){for(const k in b){const a=carnet[k];carnet[k]=a?[Math.max(a[0],b[k][0]),Math.max(a[1],b[k][1])]:b[k]}}
let envoi=0;
function sauver(){
  jeu.maj=Date.now();
  try{localStorage.setItem('bd_carnet_'+joueur,JSON.stringify(carnet));localStorage.setItem('bd_jeu_'+joueur,JSON.stringify(jeu))}catch(e){}
  clearTimeout(envoi);envoi=setTimeout(async()=>{try{await sb.auth.updateUser({data:{carnet,jeu}})}catch(e){}},600);
}
sb.auth.getUser().then(async({data})=>{
  if(!data.user){location.replace('index.html');return}
  const meta=data.user.user_metadata;
  if(meta.avatar===undefined){location.replace('creation.html');return}
  joueur=data.user.id;Scene.moi(meta.avatar);
  fondre(meta.carnet||{});let ici_=null;try{lieu=localStorage.getItem('bd_lieu')==='calanque'?'calanque':'joliette';fondre(JSON.parse(localStorage.getItem('bd_carnet_'+joueur)||'{}'));ici_=JSON.parse(localStorage.getItem('bd_jeu_'+joueur))}catch(e){}
  const garde=[meta.jeu,ici_].filter(Boolean).sort((a,b)=>b.maj-a.maj)[0];if(garde)Object.assign(jeu,garde);
  try{await document.fonts.load('500 20px Oswald')}catch(e){}
  taille();if(lieu!=='joliette')Scene.lieu(lieu);
  accueil();setInterval(compteur,20000);requestAnimationFrame(dessin);
});
