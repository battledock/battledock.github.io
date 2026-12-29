/* La pétanque : les adversaires, les concours, l'argent, les boules, les terrains, et la partie. Ne sert qu'à petanque.html. */
'use strict';
(function(){
const $=i=>document.getElementById(i),B=Boules,cv=$('terrain'),sur=$('dessus'),g=sur.getContext('2d');
const GENS=[
 {id:'mireille',nom:'Mireille',titre:'La buraliste. Pointe, ne pardonne rien.',erreur:.085,tireur:.1,mise:10,tete:{pe:0,ch:0,po:1,ba:0,ag:1,cv:4,so:1},
  dit:{debut:'Dépêche-toi, j’ouvre le tabac à deux heures.',bien:'Ça, c’est du travail propre.',mal:'J’ai pas mes lunettes.',toi:'Tiens. Un coup de chance.',gagne:'Tu repasseras. Avec la monnaie.',perd:'Je te fais plus crédit.'}},
 {id:'karim',nom:'Karim',titre:'Dit le Compas. Mesure avant de parler.',erreur:.06,tireur:.3,mise:25,tete:{pe:2,ch:1,cc:2,po:0,ba:2,ag:0,cv:0},
  dit:{debut:'J’ai le mètre. Je dis ça, je dis rien.',bien:'Au millimètre.',mal:'Y’a un caillou. Je l’ai vu, le caillou.',toi:'Attends, je mesure quand même.',gagne:'Les maths, mon frère.',perd:'Ton mètre est truqué. Ah non, c’est le mien.'}},
 {id:'toussaint',nom:'Toussaint',titre:'Grutier. Tire sur tout ce qui brille.',erreur:.045,tireur:.85,mise:50,tete:{pe:4,ch:3,cc:1,po:2,ba:3,cv:2},
  dit:{debut:'Moi je pointe pas. Je déménage.',bien:'Carreau ! Signe en bas.',mal:'C’était un tir de reconnaissance.',toi:'Profite, je vais la sortir.',gagne:'Conteneur livré.',perd:'La grue était en panne.'}},
 {id:'nine',nom:'Nine',titre:'Vingt ans, championne. Lève pas les yeux de son téléphone.',erreur:.03,tireur:.55,mise:100,tete:{pe:1,ch:4,cc:3,po:5,ba:0,cv:1},
  dit:{debut:'On fait vite, j’ai un live.',bien:'Ok.',mal:'J’avais une notif.',toi:'Pas mal pour un boomer.',gagne:'Merci pour la vidéo.',perd:'Ça, je poste pas.'}},
 {id:'ange',nom:'Papé Ange',titre:'La légende. Trente-deux coupes et un genou.',erreur:.016,tireur:.5,mise:200,tete:{pe:1,ch:2,cc:4,po:0,ba:1,ag:1,cv:3},
  dit:{debut:'Ton grand-père jouait mieux. Voyons toi.',bien:'Et encore, j’ai mal au genou.',mal:'C’est pour te laisser espérer.',toi:'Là, il m’a plu.',gagne:'Reviens quand tu auras de la barbe.',perd:'La relève. Il était temps, vaï.'}}];
const BOULES=[['acier','Acier du dimanche','Ça roule. En principe.',0,[.62,.66,.74],.034],['inox','Inox striées','Un peu plus de régularité.',300,[.90,.93,1],.024],['bronze','Bronze du Panier','Lourdes, dociles.',900,[.95,.62,.30],.017],
 ['carbone','Carbone noir','Précises et intimidantes.',2000,[.20,.22,.27],.011],['or','Dorées de parvenu','On te déteste, mais tu vises juste.',6000,[1.25,.90,.32],.007]];
const TERRAINS=[{id:'quartier',nom:'Place des platanes',desc:'Gravier, ombre et mauvaise foi.',prix:0,lieu:0,frein:1.25,bosses:.3},{id:'port',nom:'Quai au couchant',desc:'Stabilisé : ça file.',prix:500,lieu:1,frein:.95,bosses:.14},{id:'calanque',nom:'La calanque',desc:'Sable et cailloux : ça freine et ça dévie.',prix:1500,lieu:2,frein:1.9,bosses:.75}];
const CONCOURS=[{id:'quartier',nom:'Concours du quartier',entree:30,prix:150,qui:['mireille','karim','toussaint'],t:'quartier'},{id:'port',nom:'Trophée du Port',entree:100,prix:600,qui:['karim','toussaint','nine'],t:'port'},{id:'rade',nom:'Mondial de la Rade',entree:300,prix:2000,qui:['toussaint','nine','ange'],t:'calanque'}];
const euros=n=>Math.round(n).toLocaleString('fr-FR')+' €',vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ---------- la partie du joueur : la même bourse que le reste du jeu ---------- */
let sb=null,uid=null,jeu={sous:0,maj:0},moi={nom:'Toi',tete:null},envoi=Promise.resolve();
const P=()=>jeu.petanque||(jeu.petanque={boules:['acier'],boule:'acier',terrains:['quartier'],terrain:'quartier',battus:[],coupes:{},v:0,d:0,points:0});
function sauver(){jeu.maj=Date.now();if(!uid)return;ecrire('bd_jeu_'+uid,jeu);const d=JSON.parse(JSON.stringify({jeu}));envoi=envoi.then(()=>sb.auth.updateUser({data:d})).catch(()=>{})}
async function charger(){try{sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
 const s=await sb.auth.getSession(),u=s.data.session&&s.data.session.user;if(!u){location.replace('index.html');return false}
 const frais=await sb.auth.getUser().catch(()=>null),user=frais&&frais.data&&frais.data.user||u,m=user.user_metadata||{};uid=user.id;
 jeu=Object.assign({sous:0,maj:0},[m.jeu,lire('bd_jeu_'+uid)].filter(Boolean).sort((a,b)=>(b.maj||0)-(a.maj||0))[0]);
 moi={nom:m.pseudo||'Toi',tete:m.avatar&&m.avatar.v2};return true}catch(e){console.warn(e);return false}}
const portrait=(c,choix)=>{try{window.Marin&&Marin.portrait(c,choix||{},true)}catch(e){}};

/* ---------- l'accueil ---------- */
let onglet='defi';
const bille=t=>`background:radial-gradient(circle at 35% 28%,#fff,rgb(${t.map(v=>Math.min(255,v*200)|0)}) 34%,rgb(${t.map(v=>v*60|0)}) 92%)`;
function accueil(){const p=P();etat='menu';M=null;['haut','bas','bulle','fin'].forEach(i=>$(i).hidden=true);const e=$('accueil');e.hidden=false;
 const rang=p.points>=60?'Légende du quartier':p.points>=30?'Terreur des platanes':p.points>=12?'Pointeur reconnu':'Touriste';
 let l='';
 if(onglet==='defi')l=GENS.map((a,i)=>{const ouvert=i===0||p.battus.includes(GENS[i-1].id),paie=jeu.sous>=a.mise;return`<div class="carte"><canvas width="104" height="104" data-tete="${a.id}"></canvas><div class="t"><b>${a.nom}${p.battus.includes(a.id)?' ✓':''}</b><small>${ouvert?a.titre:'Bats '+GENS[i-1].nom+' d’abord.'}</small></div>
  <div style="display:flex;flex-direction:column;gap:6px"><button class="pilule" data-jouer="${a.id}" data-mise="0" ${ouvert?'':'disabled'}>Amical</button><button class="pilule or" data-jouer="${a.id}" data-mise="${a.mise}" ${ouvert&&paie?'':'disabled'}>Miser ${a.mise} €</button></div></div>`}).join('');
 if(onglet==='concours')l=CONCOURS.map(c=>`<div class="carte"><div class="t"><b>${c.nom}${p.coupes[c.id]?' · 🏆 ×'+p.coupes[c.id]:''}</b><small>Trois parties d’affilée. À gagner : ${euros(c.prix)}.<br>${c.qui.map(q=>GENS.find(a=>a.id===q).nom).join(', ')}</small></div><button class="pilule or" data-concours="${c.id}" ${jeu.sous>=c.entree?'':'disabled'}>Inscription<br>${c.entree} €</button></div>`).join('');
 const magasin=(liste,cle,choisi,ligne)=>liste.map(x=>{const a=p[cle].includes(x.id),pris=p[choisi]===x.id;return`<div class="carte">${ligne(x)}<button class="pilule ${a?'':'or'}" data-${choisi}="${x.id}" ${pris||(!a&&jeu.sous<x.prix)?'disabled':''}>${pris?'Choisi':a?'Prendre':euros(x.prix)}</button></div>`}).join('');
 if(onglet==='boules')l=magasin(BOULES.map(([id,nom,desc,prix,t])=>({id,nom,desc,prix,t})),'boules','boule',x=>`<div class="bille" style="${bille(x.t)}"></div><div class="t"><b>${x.nom}</b><small>${x.desc}</small></div>`);
 if(onglet==='terrains')l=magasin(TERRAINS,'terrains','terrain',x=>`<div class="t"><b>${x.nom}</b><small>${x.desc}</small></div>`);
 e.innerHTML=`<div><div class="entete"><button class="pilule rond" id="retour" aria-label="Retour au port">‹</button><div class="pilule" style="padding:8px 18px;font:600 17px EBG">${euros(jeu.sous)}</div></div>
 <h1>Pétanque</h1><p>${rang} · ${p.v} victoire${p.v>1?'s':''}, ${p.d} défaite${p.d>1?'s':''}</p>
 <div class="onglets">${[['defi','Défis'],['concours','Concours'],['boules','Boules'],['terrains','Terrains']].map(([k,n])=>`<button class="pilule ${k===onglet?'pris':''}" data-onglet="${k}">${n}</button>`).join('')}</div>${l}</div>`;
 e.querySelectorAll('canvas[data-tete]').forEach(c=>portrait(c,GENS.find(a=>a.id===c.dataset.tete).tete))}
$('accueil').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,p=P();vibre(12);
 if(b.id==='retour'){location.href='hub.html';return}
 if(d.onglet){onglet=d.onglet;return accueil()}
 if(d.jouer){const a=GENS.find(x=>x.id===d.jouer),mise=+d.mise;if(jeu.sous<mise)return;jeu.sous-=mise;if(mise)sauver();return partie(a,{mise,terrain:p.terrain,but:7})}
 if(d.concours){const c=CONCOURS.find(x=>x.id===d.concours);if(jeu.sous<c.entree)return;jeu.sous-=c.entree;sauver();return tour({c,i:0})}
 for(const[cle,liste,prixDe]of[['boule','boules',id=>BOULES.find(x=>x[0]===id)[3]],['terrain','terrains',id=>TERRAINS.find(x=>x.id===id).prix]])if(d[cle]){const id=d[cle];if(!p[liste].includes(id)){const prix=prixDe(id);if(jeu.sous<prix)return;jeu.sous-=prix;p[liste].push(id)}p[cle]=id;sauver();T3.lieu=TERRAINS.find(x=>x.id===p.terrain).lieu;return accueil()}});
const tour=k=>partie(GENS.find(a=>a.id===k.c.qui[k.i]),{concours:k,mise:0,terrain:k.c.t,but:7});

/* ---------- la partie ---------- */
const T3={lieu:0};
let vue3d=null,etat='menu',M=null,haut=false,doigt=null,mode='pointe',attente=[],cumul=0,mesure=false;
const apres=(s,f)=>attente.push({s,f});
function parler(quoi){if(!M)return;$('bulle').hidden=false;$('bulle').firstElementChild.textContent=M.adv.dit[quoi]||quoi;M.bulle=3.2}
function partie(adv,o){$('accueil').hidden=true;$('fin').hidden=true;['haut','bas'].forEach(i=>$(i).hidden=false);
 const terrain=TERRAINS.find(t=>t.id===o.terrain);T3.lieu=terrain.lieu;attente=[];
 M={adv,o,terrain,score:[0,0],mene:0,debut:Math.random()<.5?0:1,boules:[],reste:[3,3],joueur:-1,bulle:0,actif:null};
 for(const[k,n,t]of[[0,moi.nom,moi.tete],[1,adv.nom,adv.tete]]){const e=$('c'+k);e.querySelector('b').textContent=n;portrait(e.querySelector('canvas'),t)}
 nouvelleMene();parler('debut')}
function tableau(){$('pts').innerHTML=`${M.score[0]} – ${M.score[1]}<small>en ${M.o.but}</small>`;
 for(const k of[0,1]){$('c'+k).querySelector('i').innerHTML=[0,1,2].map(i=>`<s class="${i<M.reste[k]?'':'vide'}"></s>`).join('');$('c'+k).classList.toggle('joue',M.joueur===k)}}
function aide(t){$('aide').textContent=t;$('aide').hidden=!t}
function commandes(oui){$('choix').hidden=!oui;$('choix').querySelectorAll('button').forEach(b=>b.classList.toggle('pris',b.dataset.m===mode))}
function nouvelleMene(){M.mene++;M.boules=[];M.reste=[3,3];M.joueur=-1;mesure=false;haut=false;tableau();commandes(false);aide('Mène '+M.mene+' · le cochonnet part');
 apres(.5,()=>{const j=B.lancer(-1,'pointe',5+Math.random()*3,(Math.random()-.5)*.14,0,M.terrain);j.teinte=[1.0,.62,.08];M.boules.push(j);M.actif=j;etat='roule'})}
function suite(){const j=M.boules[0];
 if(j.morte){aide('Cochonnet sorti : mène annulée');etat='pause';apres(1.8,nouvelleMene);return}
 const k=B.aQui(M.boules,M.reste,M.debut);tableau();
 if(k<0)return finMene();
 M.joueur=k;tableau();M.actif=null;
 if(k===0){etat='viser';commandes(true);const p=B.points(M.boules);aide(!M.boules.some(b=>b.c>=0)?'Glisse le doigt vers le haut pour lancer':p.camp===1?M.adv.nom+' a le point. À toi.':'À toi de jouer')}
 else{etat='ia';commandes(false);aide(M.adv.nom+' joue…');apres(1.1,()=>{const s=M.boules.map(b=>Object.assign({},b));const c=B.penser(s,1,M.adv,M.terrain);jeter(1,c.mode,c.d,c.a,0)})}}
function jeter(k,m,d,cap,effet){const b=B.lancer(k,m,d,cap,effet,M.terrain);b.teinte=k?(M.adv.id==='ange'?[.55,.42,.22]:[.55,.24,.16]):BOULES.find(x=>x[0]===P().boule)[4];
 M.avant=B.points(M.boules);M.boules.push(b);M.actif=b;M.reste[k]--;M.coup={k,m,carreau:false};etat='roule';haut=false;aide('');commandes(false);tableau();vibre(15);son(160,.12,.08)}
function commente(){const c=M.coup;if(!c)return;M.coup=null;const p=B.points(M.boules),b=M.boules[M.boules.length-1],j=M.boules[0];if(j.morte)return;
 const pres=B.dist(b,j)<.3&&!b.morte;
 if(c.carreau&&pres){aide('CARREAU !');vibre([40,30,80]);if(c.k===1)parler('bien');else parler('toi')}
 else if(c.k===1){if(pres&&p.camp===1)parler('bien');else if(p.camp===0&&Math.random()<.5)parler('mal')}
 else if(pres&&p.camp===0&&Math.random()<.6)parler('toi')}
function finMene(){etat='pause';mesure=true;M.joueur=-1;tableau();commandes(false);const p=B.points(M.boules);
 if(p.camp<0){aide('Égalité parfaite : mène nulle');apres(2.6,nouvelleMene);return}
 M.score[p.camp]=Math.min(M.o.but,M.score[p.camp]+p.n);M.debut=p.camp;tableau();
 aide((p.camp?M.adv.nom+' marque ':'Tu marques ')+p.n+' point'+(p.n>1?'s':''));vibre(30);
 apres(3,()=>M.score[p.camp]>=M.o.but?finPartie(p.camp===0):nouvelleMene())}
function finPartie(gagne){const p=P(),o=M.o,adv=M.adv;etat='fin';['haut','bas','bulle'].forEach(i=>$(i).hidden=true);
 let ligne='',bouton='';
 if(gagne){p.v++;p.points+=1+GENS.indexOf(adv);if(!p.battus.includes(adv.id))p.battus.push(adv.id);
  if(o.mise){jeu.sous+=o.mise*2;ligne='+'+euros(o.mise)}
  if(o.concours){const k=o.concours;if(k.i<2){ligne='Tour '+(k.i+1)+' passé';bouton='<button class="pilule" id="suivant">TOUR SUIVANT</button>';M.suivant={c:k.c,i:k.i+1}}else{jeu.sous+=k.c.prix;p.coupes[k.c.id]=(p.coupes[k.c.id]||0)+1;p.points+=10;ligne='Coupe gagnée · +'+euros(k.c.prix)}}}
 else{p.d++;if(o.mise)ligne='−'+euros(o.mise);if(o.concours)ligne='Éliminé du concours'}
 sauver();const e=$('fin');e.hidden=false;
 e.innerHTML=`<div class="fin"><h1>${gagne?'Gagné !':'Perdu'}</h1><p>${M.score[0]} – ${M.score[1]}${ligne?' · '+ligne:''}<br><i>« ${adv.dit[gagne?'perd':'gagne']} »</i></p>${bouton}<button class="pilule" id="ok">CONTINUER</button></div>`;
 $('ok').onclick=accueil;if(bouton)$('suivant').onclick=()=>tour(M.suivant)}
$('quitter').onclick=()=>{if(M&&(M.o.mise||M.o.concours)&&!confirm('Quitter ? La mise est perdue.'))return;if(M){if(M.o.mise){P().d++;sauver()}}attente=[];accueil()};
$('vue').onclick=()=>{haut=!haut;vibre(10)};
$('choix').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;commandes(true);vibre(10)};

/* ---------- le son ---------- */
let ac=null;
function son(f,d,v,type='triangle'){if(lire('bd_muet')===true||!ac)return;const t=ac.currentTime,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d)}

/* ---------- le geste : glisser vers le haut ; la longueur donne la distance, l'angle la direction, la courbe l'effet ---------- */
function geste(){const d=doigt,dx=d.x-d.x0,dy=d.y0-d.y,H=innerHeight;if(dy<24)return null;
 const L=Math.hypot(dx,dy);let ecart=0;for(const[x,y]of d.trace){const e=((x-d.x0)*-(d.y-d.y0)+(y-d.y0)*(d.x-d.x0))/(Math.hypot(d.x-d.x0,d.y-d.y0)||1);if(Math.abs(e)>Math.abs(ecart))ecart=e}
 return{d:1.5+Math.min(1,(L-24)/(H*.42))*9.5,a:Math.atan2(dx,Math.max(dy,70))*.4,effet:Math.abs(ecart)<L*.07?0:Math.max(-1,Math.min(1,-ecart/L*4))}}
cv.addEventListener('pointerdown',e=>{try{ac||(ac=new(window.AudioContext||window.webkitAudioContext)())}catch(_){}if(etat!=='viser'||doigt)return;cv.setPointerCapture(e.pointerId);doigt={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,trace:[]};haut=false});
cv.addEventListener('pointermove',e=>{if(!doigt||e.pointerId!==doigt.id)return;doigt.x=e.clientX;doigt.y=e.clientY;doigt.trace.push([e.clientX,e.clientY])});
cv.addEventListener('pointerup',e=>{if(!doigt||e.pointerId!==doigt.id)return;const c=etat==='viser'&&geste();doigt=null;if(!c)return;
 const err=BOULES.find(x=>x[0]===P().boule)[5];jeter(0,mode,c.d*(1+B.gauss()*err),c.a+B.gauss()*err*.25,c.effet)});
cv.addEventListener('pointercancel',()=>doigt=null);

/* ---------- la boucle : la physique, la caméra, l'image ---------- */
const cam={o:[0,1.55,-1.9],c:[0,0,4.6]};
function cible(){if(!M)return{o:[0,1.7,-1.6],c:[0,.2,5]};
 const j=M.boules[0],a=M.actif;
 if((haut||mesure)&&j)return{o:[j.x*.8,3.3,j.z-2.1],c:[j.x,0,j.z+.15]};
 if(etat==='roule'&&a){const z=Math.max(-1.9,Math.min(9,a.z-3));return{o:[a.x*.5,1.5,z],c:[a.x*.8,0,Math.max(4.6,a.z+1.2)]}}
 return{o:[0,1.55,-1.9],c:[0,0,4.6]}}
function reperes(){g.clearRect(0,0,sur.width,sur.height);if(!M||!vue3d)return;const j=M.boules[0];
 if(doigt&&etat==='viser'){const c=geste();if(c){const fin=mode==='tir'?c.d:c.d*.46;
  for(let i=1;i<=14;i++){const t=i/14*fin,p=vue3d.projeter(Math.sin(c.a)*t,.02,Math.cos(c.a)*t);if(p){g.fillStyle=`rgba(255,246,224,${.35+.5*i/14})`;g.beginPath();g.arc(p[0],p[1],2.6,0,7);g.fill()}}
  const anneau=(d,r,col)=>{g.strokeStyle=col;g.lineWidth=2.5;g.beginPath();for(let i=0;i<=24;i++){const t=i/24*6.283,p=vue3d.projeter(Math.sin(c.a)*d+Math.cos(t)*r,.02,Math.cos(c.a)*d+Math.sin(t)*r);if(p)i?g.lineTo(...p):g.moveTo(...p)}g.stroke()};
  anneau(fin,mode==='tir'?.16:.24,mode==='tir'?'#ff7a4a':'#ffd24a');if(mode==='pointe')anneau(c.d,.13,'rgba(255,246,224,.55)');
  g.font='600 15px EBG,serif';g.textAlign='center';g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=4;g.fillText(c.d.toFixed(1).replace('.',',')+' m'+(c.effet?' · effet '+(c.effet>0?'à droite':'à gauche'):''),doigt.x,doigt.y-46);g.shadowBlur=0}}
 /* les distances, quand on regarde de haut */
 if(j&&!j.morte&&(mesure||haut)&&etat!=='roule'){const p=B.points(M.boules),pj=vue3d.projeter(j.x,.05,j.z);if(!pj)return;g.font='600 13px EBG,serif';g.textAlign='center';
  for(const b of M.boules){if(b.c<0||b.morte)continue;const q=vue3d.projeter(b.x,.08,b.z);if(!q)continue;const tient=b.c===p.camp&&M.boules.filter(o=>o.c===1-b.c&&!o.morte).every(o=>B.dist(o,j)>B.dist(b,j));
   if(tient){g.strokeStyle='#ffd24a';g.lineWidth=1.5;g.beginPath();g.moveTo(...pj);g.lineTo(...q);g.stroke()}
   const t=Math.max(0,Math.round((B.dist(b,j)-B.R-B.RC)*100))+' cm';g.fillStyle=tient?'#ffd24a':'rgba(14,17,46,.82)';g.fillRect(q[0]-24,q[1]-30,48,17);g.fillStyle=tient?'#23170a':'#fff';g.fillText(t,q[0],q[1]-17)}}}
let avant=0,dessin=0;
function boucle(ms){requestAnimationFrame(boucle);const dt=Math.min(.1,(ms-avant)/1000||0);avant=ms;
 for(const a of[...attente]){a.s-=dt;if(a.s<=0){attente.splice(attente.indexOf(a),1);a.f()}}
 if(M&&M.bulle>0){M.bulle-=dt;if(M.bulle<=0)$('bulle').hidden=true}
 if(M&&etat==='roule'){cumul+=dt;while(cumul>=B.DT){cumul-=B.DT;for(const c of B.pas(M.boules,M.terrain)){
    if(c.sol)son(90,.09,.12*c.v,'sine');else if(c.bois)son(220,.08,.1);else{son(1900+Math.random()*500,.12,.05+.15*c.v);son(3100,.07,.04*c.v,'sine');if(c.v>.25)vibre(Math.round(20+40*c.v));if(c.tir&&M.coup&&M.coup.m==='tir')M.coup.carreau=true}}}
  if(!B.bouge(M.boules)){etat='pause';commente();const jack=M.boules.length===1;mesure=!jack;apres(jack?.5:1.5,()=>{mesure=false;suite()})}}
 if(!vue3d)return;const but=cible(),k=1-Math.exp(-dt*4.5);let ecart=0;
 for(const n of['o','c'])for(let i=0;i<3;i++){const d=but[n][i]-cam[n][i];cam[n][i]+=d*k;ecart+=Math.abs(d)}
 /* au repos on redessine moins souvent, pour la batterie */
 if(etat!=='roule'&&ecart<.01&&ms-dessin<(doigt?30:110))return;dessin=ms;
 vue3d.regarder(cam.o,cam.c);vue3d.dessiner(M?M.boules:[],T3.lieu,ms/1000);reperes()}
function taille(){const d=Math.min(2,devicePixelRatio||1);sur.width=innerWidth*d;sur.height=innerHeight*d;g.setTransform(d,0,0,d,0,0);dessin=0}
addEventListener('resize',taille);
window.Petanque={etat:()=>({etat,M,jeu})};
(async()=>{vue3d=Terrain3D(cv);taille();
 if(!vue3d){$('accueil').innerHTML='<div class="fin"><h1>Pétanque</h1><p>Ce téléphone ne sait pas dessiner le terrain en 3D.</p><a href="hub.html">Retour au port</a></div>';return}
 if(!await charger()){$('accueil').innerHTML='<div class="fin"><p>Pas de connexion.</p><a href="hub.html">Retour au port</a></div>';return}
 T3.lieu=TERRAINS.find(t=>t.id===P().terrain).lieu;accueil();requestAnimationFrame(boucle)})();
})();
