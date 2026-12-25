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
const COINS={joliette:{nom:'Le Port',chances:[34,26,18,10,6,0,6,0,8,0]},calanque:{nom:'Le Large',chances:[0,12,8,14,22,20,10,9,3,3]}};
const au=a=>a[Math.floor(Math.random()*a.length)];
const dire=(s,d)=>{$('dire').textContent=s;message=d?t+d:0};
const vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const euros=n=>n.toLocaleString('fr-FR')+' €';
function compteur(){Scene.actualiser();$('sous').textContent=euros(jeu.sous);
  const d=new Date();$('heure').textContent=d.getHours()+' H '+String(d.getMinutes()).padStart(2,'0')+' · SAC '+jeu.sac.length+'/'+SACS[jeu.taille][2];$('lieu').textContent=COINS[lieu].nom;
  /* sous chaque bouton du menu : ce qui t'y attend */
  const etat_=(id,texte,alerte)=>{$(id).querySelector('small').textContent=texte;$(id).classList.toggle('alerte',!!alerte)};
  const total=jeu.sac.reduce((s,f)=>s+f[2],0),m=MISSIONS[jeu.mission],achat=Object.entries(BOUTIQUE).some(([k,[,l]])=>{const s=l[jeu[k==='sac'?'taille':k]+1];return s&&s[1]<=jeu.sous});
  etat_('criee',total?'+'+euros(total):'Sac vide',total);
  etat_('materiel',achat?'Achat possible':'Améliorer',achat);
  etat_('contrats',!m?'Terminées':jeu.fait>=m[1]?'Prime à toucher':Math.min(jeu.fait,m[1])+' / '+m[1],m&&jeu.fait>=m[1]);
  etat_('bcarnet',Object.keys(carnet).length+' / '+POISSONS.length)}
const plein=()=>jeu.sac.length>=SACS[jeu.taille][2];

/* ---------- les écrans ---------- */
function ecran(e){etat=e;if(e!=='fiche')$('fiche').className='';if(e==='fin')$('carte').className='';$('menu').hidden=e!=='menu'||document.body.dataset.lieu==='port';$('retour').hidden=!['pret','attente','mord','lance'].includes(e);$('jauges').hidden=e!=='combat';if(e!=='fiche'&&e!=='fin')$('fiche').hidden=true}
function accueil(){tient=false;saut=null;mouette=null;ecran('menu');dire('');compteur()}
function pret(){tient=false;saut=null;ecran('pret');dire(typeof Peche!=='undefined'?'Vise devant une ombre, puis lâche':'Touche l’eau pour lancer')}
function lancer(){if(Ville.ouverte){Ville.sortir();return}if(plein()){dire('Sac plein : passe à la criée',2500);return}pret()}

/* ---------- la pêche ---------- */
function tirer(){const c=COINS[lieu].chances;let n=Math.random()*c.reduce((s,v)=>s+v,0);return c.findIndex(v=>(n-=v)<0)}
function combattre(){prise=.3;tension=.2;tient=true;saut=null;sautQuand=t+600+Math.random()*900;ecran('combat')}
const SENS={haut:['↑','Il saute ! Glisse vers le haut'],gauche:['←','Il file ! Glisse à gauche'],droite:['→','Il file ! Glisse à droite']};
function maj(dt){
  if(message&&t>message){message=0;$('dire').textContent=etat==='pret'?'Vise devant une ombre, puis lâche':''}
  if(typeof Peche!=='undefined'&&Peche.maj(dt))return;
  if(etat==='lance'){vol+=dt/.6;if(vol>=1){ecran('attente');quand=t+(1500+Math.random()*3500)*APPATS[jeu.appat][2]*(surBanc()?.35:1);dire('Attends la touche…')}}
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
function montrer(html){ecran('fin');dire('');$('carte').innerHTML=html+'<button class="plein" id="suite">Relancer</button><button class="nu" id="lever">Reprendre la mer</button>';
  setTimeout(()=>{if(etat!=='fin')return;$('fiche').hidden=false;$('suite').onclick=()=>{if(plein()){accueil();dire('Sac plein : passe à la criée',2500)}else pret()};$('lever').onclick=accueil},250)}
let prisEnCours=null;
function attrape(){
  tient=false;saut=null;vibre(150);
  if(Math.random()<.12){const[nom,texte,v]=au(OBJETS);jeu.sous+=v;sauver();compteur();montrer('<small>Trouvaille</small><h3>'+nom+'</h3><p>'+texte+'</p><p><em>+'+euros(v)+'</em></p>');return}
  const [,,mn,mx]=POISSONS[poisson],q=typeof Peche!=='undefined'&&Peche.taille!==null?Peche.taille:Math.pow(Math.random(),1.7),cm=Math.round(mn+q*(mx-mn));
  prisEnCours=[poisson,cm];
  if(poisson!==8&&Math.random()<.22){ecran('mouette');mouette={debut:t,fin:t+2200,x:0,y:0};dire('Mouette ! Tape-la !');vibre([60,30,60]);return}
  garder();
}
function garder(){
  const[p,cm]=prisEnCours,[nom,,mn,mx]=POISSONS[p],a=carnet[p],nouveau=!a,record=a&&cm>a[1];
  serie++;const bonus=1+Math.min(serie-1,5)*.1,banc=!!surBanc(),prix=Math.round(PRIX[p]*(.6+.8*(cm-mn)/(mx-mn))*bonus*(banc?1.5:1))||1;videBanc();
  carnet[p]=[(a?a[0]:0)+1,Math.max(cm,a?a[1]:0)];jeu.sac.push([p,cm,prix]);
  const m=MISSIONS[jeu.mission];if(m&&m[0]===p)jeu.fait++;sauver();compteur();
  montrer('<small>'+(nouveau?'Nouvelle espèce':record?'Record battu':'Prise')+'</small><h3>'+nom+'</h3><canvas></canvas><p>'+cm+' cm · <em>'+euros(prix)+'</em>'+(serie>1?'<br>Série de '+serie:'')+(banc?'<br>Banc de poissons : prix x1,5':'')+(m&&m[0]===p?'<br>Contrat '+Math.min(jeu.fait,m[1])+'/'+m[1]:'')+'</p>');
  sprite($('carte').querySelector('canvas'),p);
}

/* le dessin et le doigt : mer.js */
$('lancer').onclick=lancer;$('retour').onclick=accueil;$('criee').onclick=vendre;$('materiel').onclick=boutique;$('contrats').onclick=mission;$('bcarnet').onclick=voirCarnet;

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
  joueur=data.user.id;Mer.moi(meta.avatar);window.__nom=meta.pseudo||meta.nom||'';try{localStorage.setItem('bd_avatar',JSON.stringify(meta.avatar))}catch(e){}
  fondre(meta.carnet||{});let ici_=null;try{fondre(JSON.parse(localStorage.getItem('bd_carnet_'+joueur)||'{}'));ici_=JSON.parse(localStorage.getItem('bd_jeu_'+joueur))}catch(e){}
  const garde=[meta.jeu,ici_].filter(Boolean).sort((a,b)=>b.maj-a.maj)[0];if(garde)Object.assign(jeu,garde);
  try{await document.fonts.load('500 20px Oswald')}catch(e){}
  taille();
  accueil();
  if(document.body.dataset.lieu==='port')Ville.entrer();
  else{let retour=null;try{retour=sessionStorage.getItem('bd_retour');sessionStorage.removeItem('bd_retour')}catch(e){}
    if(retour){cam.x=boat.x;cam.y=boat.y+35}else{intro=0;$('menu').classList.add('entree')}}
  setInterval(compteur,20000);requestAnimationFrame(dessin);
});
