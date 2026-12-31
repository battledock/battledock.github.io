/* La pétanque : les adversaires, les concours, l'argent, les boules, les terrains, et la partie. Ne sert qu'à petanque.html. */
'use strict';
(function(){
const $=i=>document.getElementById(i),B=Boules,cv=$('terrain'),sur=$('dessus'),g=sur.getContext('2d');
const GENS=[
 {id:'mireille',nom:'Mireille',niveau:'Facile',titre:'La buraliste. Pointe tranquillement.',erreur:.26,tireur:0,mise:10,force:0,
  dit:{debut:'Dépêche-toi, j’ouvre le tabac à deux heures.',bien:'Ça, c’est du travail propre.',mal:'J’ai pas mes lunettes.',toi:'Tiens. Un coup de chance.',gagne:'Tu repasseras. Avec la monnaie.',perd:'Je te fais plus crédit.'}},
 {id:'toussaint',nom:'Toussaint',niveau:'Moyen',titre:'Grutier. Tire sur tout ce qui brille.',erreur:.042,tireur:.6,mise:50,force:0,
  dit:{debut:'Moi je pointe pas. Je déménage.',bien:'Carreau ! Signe en bas.',mal:'C’était un tir de reconnaissance.',toi:'Profite, je vais la sortir.',gagne:'Conteneur livré.',perd:'La grue était en panne.'}},
 {id:'ange',nom:'Papé Ange',niveau:'Très dur',titre:'La légende. Trente-deux coupes et un genou.',erreur:.004,tireur:1,mise:200,force:1,
  dit:{debut:'Ton grand-père jouait mieux. Voyons toi.',bien:'Et encore, j’ai mal au genou.',mal:'C’est pour te laisser espérer.',toi:'Là, il m’a plu.',gagne:'Reviens quand tu auras de la barbe.',perd:'La relève. Il était temps, vaï.'}}];
/* id, nom, texte, prix, teinte, erreur, motif gravé (le même que sur l'image) */
const BOULES=[['acier','Acier du dimanche','Ça roule. En principe.',0,[.62,.66,.74],.034,0],['inox','Inox striées','Un peu plus de régularité.',300,[.90,.93,1],.024,1],['bronze','Bronze du Panier','Lourdes, dociles.',900,[.95,.62,.30],.017,2],
 ['cuivre','Cuivre martelé','Chaque coup de marteau compte.',1400,[1.0,.56,.40],.014,5],['carbone','Carbone noir','Précises et intimidantes.',2000,[.20,.22,.27],.011,3],['bleu','Bleu calanque','Elles filent comme l’eau.',3500,[.24,.48,.95],.009,6],
 ['damas','Damas forgé','Mille plis, zéro excuse.',4500,[.62,.65,.72],.008,7],['or','Dorées de parvenu','On te déteste, mais tu vises juste.',6000,[1.25,.90,.32],.007,4]];
const maBoule=()=>BOULES.find(x=>x[0]===P().boule)||BOULES[0];
const images={};for(const[id]of BOULES){images[id]=new Image();images[id].src=`assets/boules/${id}.webp?v=1`}
const TERRAINS=[{id:'quartier',nom:'Place des platanes',desc:'Gravier, ombre et mauvaise foi.',prix:0,lieu:0,frein:1.25,bosses:.3},{id:'port',nom:'Quai au couchant',desc:'Stabilisé : ça file.',prix:500,lieu:1,frein:.95,bosses:.14},{id:'calanque',nom:'La calanque',desc:'Sable et cailloux : ça freine et ça dévie.',prix:1500,lieu:2,frein:1.9,bosses:.75}];
const CONCOURS=[{id:'quartier',nom:'Concours du quartier',entree:30,prix:150,qui:['mireille','toussaint'],t:'quartier'},{id:'port',nom:'Trophée du Port',entree:100,prix:600,qui:['toussaint','ange'],t:'port'},{id:'rade',nom:'Mondial de la Rade',entree:300,prix:2000,qui:['mireille','toussaint','ange'],t:'calanque'}];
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
const visage=a=>`assets/petanque/${a.id}.svg?v=1`;
/* le visage de l’adversaire dans le tableau des scores */
function visageSur(c,a){const im=new Image();im.onload=()=>{const x=c.getContext('2d');x.clearRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height)};im.src=visage(a)}
const portrait=(c,choix)=>{try{window.Marin&&Marin.portrait(c,choix||{},true)}catch(e){}};

/* ---------- le Mondial : la qualification et le tableau ---------- */
const FIGURANTS=['Gégé de l’Estaque','Fanny du Vallon','Les frères Sauveur','Dédé la Canne'];
const qualifie=p=>(p.coupes.port||0)>0;
const carteMondial=(p,c)=>{const q=qualifie(p);return`<div class="mcarte"><small>QUARTS · DEMIES · FINALE</small><b>MONDIAL<br>DE LA RADE</b>${p.coupes.rade?`<small>CHAMPION × ${p.coupes.rade}</small>`:''}<p>${q?'Tu es qualifié. À gagner : '+euros(c.prix)+'.':'Sur qualification : gagne d’abord le Trophée du Port.'}</p><button data-tableau ${q?'':'disabled'}>${q?'VOIR LE TABLEAU':'VERROUILLÉ'}</button></div>`};
/* tour : 0 quart, 1 demie, 2 finale, 3 champion */
function tableauMondial(t){const c=CONCOURS[2],[mi,to,an]=GENS.map(a=>a.nom),[a,b,d,e]=FIGURANTS,n=moi.nom;etat='menu';M=null;['haut','bas','bulle','fin'].forEach(i=>$(i).hidden=true);document.body.classList.add('mondial');
 const q=[[n,mi],[a,to],[b,d],[e,an]],gq=[n,to,b,an],s=[[gq[0],gq[1]],[gq[2],gq[3]]],f=[n,an];
 const match=(m,g,actif)=>`<div class="match${actif?' actif':''}">${m.map(x=>`<span class="${x===n?'moi':''}${g&&x!==g?' out':''}">${x}</span>`).join('')}</div>`;
 const bloc=(titre,h)=>`<h2>${titre}</h2><div class="tour">${h}</div>`;
 const ec=$('accueil');ec.hidden=false;ec.scrollTop=0;
 ec.innerHTML=`<div class="tableau" data-tour="${t}"><div class="entete"><button class="pilule rond" data-sortir aria-label="Retour"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:auto"><path d="M15 5l-7 7 7 7"/></svg></button><div class="pilule" style="padding:8px 18px">${euros(jeu.sous)}</div></div>
 <h1>MONDIAL<br>DE LA RADE</h1>
 ${bloc('QUARTS',q.map((m,i)=>match(m,t>0?gq[i]:null,t===0&&i===0)).join(''))}
 ${bloc('DEMI-FINALES',t>0?s.map((m,i)=>match(m,t>1?f[i]:null,t===1&&i===0)).join(''):match(['?','?'])+match(['?','?']))}
 ${bloc('FINALE',t>1?match(f,t>2?n:null,t===2):match(['?','?']))}
 ${t<3?`<button class="entrer" data-lance="${t}" ${t===0&&jeu.sous<c.entree?'disabled':''}>${t===0?'INSCRIPTION · '+c.entree+' €':t===1?'Jouer LA DEMIE':'JOUER LA FINALE'}</button>`:''}</div>`}

/* ---------- l'accueil ---------- */
let onglet=null;
const ICONES={defi:'<circle cx="22" cy="36" r="14" fill="url(#ac)"/><circle cx="44" cy="40" r="12" fill="url(#ac)"/><circle cx="38" cy="17" r="6" fill="#ffc928"/><path d="M12 33q9-6 20 0M35 38q8-5 17 0" fill="none" stroke="#3b4256" stroke-width="1.6"/>',
 concours:'<path d="M17 8h30v15c0 11-6 18-15 18s-15-7-15-18ZM29 40h6l1 9h-8ZM20 49h24l3 8H17Z" fill="#eec266"/><path d="M19 13H8c0 12 5 17 15 18M45 13h11c0 12-5 17-15 18" fill="none" stroke="#eec266" stroke-width="3.6"/>',
 boules:'<circle cx="32" cy="32" r="23" fill="url(#ac)"/><path d="M12 22q20-8 40 0M10 34q22 10 44 0M15 46q17 9 34 0" fill="none" stroke="#3b4256" stroke-width="1.8"/>',
 terrains:'<path d="M22 14h20l14 42H8Z" fill="#d9a15a" stroke="#fff1c4" stroke-width="3" stroke-linejoin="round"/><circle cx="32" cy="26" r="3" fill="#ffc928"/><circle cx="37" cy="40" r="6" fill="url(#ac)"/>'};
const NOMS={defi:'Défis',concours:'Concours',boules:'Boules',terrains:'Terrains'};
const suivant=p=>GENS.find(a=>!p.battus.includes(a.id))||GENS[GENS.length-1];
function menu(p,rang){const a=suivant(p),e=$('accueil');e.classList.add('menu');
 e.innerHTML=`<div class="vitrine"><div class="entete"><a class="pilule rond" href="hub.html" aria-label="Retour à l’accueil"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:auto"><path d="M15 5l-7 7 7 7"/></svg></a><div class="qui"><b>${moi.nom}</b><small>${rang}</small></div><div class="pilule argent">${euros(jeu.sous)}</div></div>
 <h1>Le Boulodrome</h1><div class="vide"></div><small class="contre">Contre ${a.nom}, ${a.niveau.toLowerCase()}</small><button class="jouer" data-rapide>Jouer</button>
 <nav>${Object.keys(NOMS).map(k=>`<button data-onglet="${k}"><u><svg viewBox="0 0 64 64"><defs><radialGradient id="ac" cx=".35" cy=".3"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#aab4c8"/><stop offset="1" stop-color="#3b4256"/></radialGradient></defs>${ICONES[k]}</svg></u>${NOMS[k]}</button>`).join('')}</nav></div>`}
/* venu du Vallon défier quelqu'un : on y retourne après la partie */
const DEFI=new URLSearchParams(location.search),VALLON=DEFI.get('contre');let defie=false;
function duVallon(){const a=GENS.find(x=>x.id===VALLON);if(!a)return false;defie=true;const p=P(),mise=DEFI.get('mise')==='1'&&jeu.sous>=a.mise?a.mise:0;history.replaceState(null,'','petanque.html');if(mise){jeu.sous-=mise;sauver()}partie(a,{mise,terrain:p.terrain,but:7});return true}
function accueil(){if(defie){location.replace('carriere/jeu.html');return}const p=P();document.body.classList.remove('mondial');etat='menu';M=null;['haut','bas','bulle','fin'].forEach(i=>$(i).hidden=true);const e=$('accueil');e.hidden=false;
 const rang=p.points>=60?'Légende du quartier':p.points>=30?'Terreur des platanes':p.points>=12?'Pointeur reconnu':'Touriste';
 if(!onglet)return menu(p,rang);e.classList.remove('menu');
 let l='';
 if(onglet==='defi')l=GENS.map((a,i)=>{const ouvert=i===0||p.battus.includes(GENS[i-1].id),paie=jeu.sous>=a.mise;return`<div class="carte"><img class="visage" src="${visage(a)}" alt=""><div class="t"><b>${a.nom}${p.battus.includes(a.id)?' ✓':''}</b><em>${a.niveau}</em><small>${ouvert?a.titre:'Bats '+GENS[i-1].nom+' d’abord.'}</small></div>
  <div style="display:flex;flex-direction:column;gap:6px"><button class="pilule" data-jouer="${a.id}" data-mise="0" ${ouvert?'':'disabled'}>Amical</button><button class="pilule or" data-jouer="${a.id}" data-mise="${a.mise}" ${ouvert&&paie?'':'disabled'}>Miser ${a.mise} €</button></div></div>`}).join('');
 if(onglet==='concours')l=CONCOURS.map(c=>c.id==='rade'?carteMondial(p,c):`<div class="carte"><div class="t"><b>${c.nom}${p.coupes[c.id]?' · '+p.coupes[c.id]+(p.coupes[c.id]>1?' coupes':' coupe'):''}</b><small>${c.qui.length===2?'Deux':'Trois'} parties d’affilée. À gagner : ${euros(c.prix)}.<br>${c.qui.map(q=>GENS.find(a=>a.id===q).nom).join(', ')}</small></div><button class="pilule or" data-concours="${c.id}" ${jeu.sous>=c.entree?'':'disabled'}>Inscription<br>${c.entree} €</button></div>`).join('');
 const magasin=(liste,cle,choisi,ligne)=>liste.map(x=>{const a=p[cle].includes(x.id),pris=p[choisi]===x.id;return`<div class="carte">${ligne(x)}<button class="pilule ${a?'':'or'}" data-${choisi}="${x.id}" ${pris||(!a&&jeu.sous<x.prix)?'disabled':''}>${pris?'Choisi':a?'Prendre':x.prix?euros(x.prix):'Gratuit'}</button></div>`}).join('');
 if(onglet==='boules')l=magasin(BOULES.map(([id,nom,desc,prix,t])=>({id,nom,desc,prix,t})),'boules','boule',x=>`<img class="bille" src="assets/boules/${x.id}.webp?v=1" alt=""><div class="t"><b>${x.nom}</b><small>${x.desc}</small></div>`);
 if(onglet==='terrains')l=magasin(TERRAINS,'terrains','terrain',x=>`<div class="t"><b>${x.nom}</b><small>${x.desc}</small></div>`);
 e.innerHTML=`<div><div class="entete"><button class="pilule rond" id="retour" aria-label="Retour au menu"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="display:block;margin:auto"><path d="M15 5l-7 7 7 7"/></svg></button><div class="pilule" style="padding:8px 18px;font:600 17px EBG">${euros(jeu.sous)}</div></div>
 <h1>Pétanque</h1><p>${rang} · ${p.v} victoire${p.v>1?'s':''}, ${p.d} défaite${p.d>1?'s':''}</p>
 <div class="onglets">${[['defi','Défis'],['concours','Concours'],['boules','Boules'],['terrains','Terrains']].map(([k,n])=>`<button class="pilule ${k===onglet?'pris':''}" data-onglet="${k}">${n}</button>`).join('')}</div>${l}</div>`;}
$('accueil').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b||b.disabled)return;const d=b.dataset,p=P();vibre(12);
 if(b.id==='retour'){onglet=null;return accueil()}
 if('rapide' in d)return partie(suivant(p),{mise:0,terrain:p.terrain,but:7});
 if('tableau' in d)return tableauMondial(0);
 if('sortir' in d){if(+$('accueil').querySelector('.tableau').dataset.tour>0&&!confirm('Quitter ? La mise est perdue.'))return;return accueil()}
 if(d.lance){const c=CONCOURS[2],i=+d.lance;if(!qualifie(p))return;if(!i){if(jeu.sous<c.entree)return;jeu.sous-=c.entree;sauver()}return tour({c,i})}
 if(d.onglet){onglet=d.onglet;return accueil()}
 if(d.jouer){const a=GENS.find(x=>x.id===d.jouer),mise=+d.mise;if(jeu.sous<mise)return;jeu.sous-=mise;if(mise)sauver();return partie(a,{mise,terrain:p.terrain,but:7})}
 if(d.concours){const c=CONCOURS.find(x=>x.id===d.concours);if(jeu.sous<c.entree)return;jeu.sous-=c.entree;sauver();return tour({c,i:0})}
 for(const[cle,liste,prixDe]of[['boule','boules',id=>BOULES.find(x=>x[0]===id)[3]],['terrain','terrains',id=>TERRAINS.find(x=>x.id===id).prix]])if(d[cle]){const id=d[cle];if(!p[liste].includes(id)){const prix=prixDe(id);if(jeu.sous<prix)return;jeu.sous-=prix;p[liste].push(id)}p[cle]=id;sauver();T3.lieu=TERRAINS.find(x=>x.id===p.terrain).lieu;return accueil()}});
const tour=k=>partie(GENS.find(a=>a.id===k.c.qui[k.i]),{concours:k,mise:0,terrain:k.c.t,but:7});

/* ---------- la partie ---------- */
const COUPE='<svg class="coupe" viewBox="0 0 64 64"><path d="M16 8h32v12c0 11-7 19-16 19S16 31 16 20z" fill="#f2c45c"/><path d="M16 12H8c0 10 4 14 11 15M48 12h8c0 10-4 14-11 15" fill="none" stroke="#f2c45c" stroke-width="4"/><path d="M29 38h6v10h-6zM20 48h24v8H20z" fill="#c8922f"/><path d="M22 11v9c0 7 3 12 6 14" stroke="#fff3c8" stroke-width="3" fill="none"/></svg>';
function annonce(t){const a=$('annonce');a.textContent=t;a.classList.remove('vue');void a.offsetWidth;a.classList.add('vue')}
const T3={lieu:0};
let vue3d=null,etat='menu',M=null,haut=false,doigt=null,mode='pointe',attente=[],cumul=0,mesure=false;
const apres=(s,f)=>attente.push({s,f});
function parler(quoi){if(!M)return;$('bulle').hidden=false;$('bulle').firstElementChild.textContent=M.adv.dit[quoi]||quoi;M.bulle=3.2}
function partie(adv,o){document.body.classList.toggle('mondial',!!o.concours&&o.concours.c.id==='rade');$('accueil').hidden=true;$('fin').hidden=true;['haut','bas'].forEach(i=>$(i).hidden=false);
 const terrain=TERRAINS.find(t=>t.id===o.terrain);T3.lieu=terrain.lieu;attente=[];
 Fete.stop();M={adv,o,terrain,fete:o.concours?o.concours.c.id:null,score:[0,0],mene:0,debut:Math.random()<.5?0:1,boules:[],reste:[3,3],joueur:-1,bulle:0,actif:null};
 for(const[k,n]of[[0,moi.nom],[1,adv.nom]])$('c'+k).querySelector('b').textContent=n;
 portrait($('c0').querySelector('canvas'),moi.tete);visageSur($('c1').querySelector('canvas'),adv);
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
 if(k===0){etat='viser';commandes(true);const p=B.points(M.boules);aide(!M.boules.some(b=>b.c>=0)?'Prends la boule en bas et monte le doigt':p.camp===1?M.adv.nom+' a le point. À toi.':'À toi de jouer')}
 else{etat='ia';commandes(false);aide(M.adv.nom+' joue…');apres(1.1,()=>{const s=M.boules.map(b=>Object.assign({},b));const c=B.penser(s,1,M.adv,M.terrain);jeter(1,c.mode,c.d,c.a,0)})}}
function jeter(k,m,d,cap,effet){const b=B.lancer(k,m,d,cap,effet,M.terrain);b.teinte=k?(M.adv.id==='ange'?[.55,.42,.22]:[.55,.24,.16]):maBoule()[4];b.motif=k?0:maBoule()[6];
 M.avant=B.points(M.boules);M.boules.push(b);M.actif=b;M.reste[k]--;M.coup={k,m,carreau:false};etat='roule';haut=false;aide('');commandes(false);tableau();vibre(15);son(160,.12,.08)}
function commente(){const c=M.coup;if(!c)return;M.coup=null;const p=B.points(M.boules),b=M.boules[M.boules.length-1],j=M.boules[0];if(j.morte)return;
 const pres=B.dist(b,j)<.3&&!b.morte;
 if(c.carreau&&pres){aide('CARREAU !');annonce('CARREAU !');Fete.confettis(innerWidth,innerHeight,c.k?0:60);vibre([40,30,80]);if(c.k===1)parler('bien');else parler('toi')}
 else if(c.k===1){if(pres&&p.camp===1)parler('bien');else if(p.camp===0&&Math.random()<.5)parler('mal')}
 else if(pres&&p.camp===0&&Math.random()<.6)parler('toi')}
function finMene(){etat='pause';mesure=true;M.joueur=-1;tableau();commandes(false);const p=B.points(M.boules);
 if(p.camp<0){aide('Égalité parfaite : mène nulle');apres(2.6,nouvelleMene);return}
 M.score[p.camp]=Math.min(M.o.but,M.score[p.camp]+p.n);M.debut=p.camp;tableau();
 aide((p.camp?M.adv.nom+' marque ':'Tu marques ')+p.n+' point'+(p.n>1?'s':''));vibre(30);
 if(!p.camp){annonce('+'+p.n);Fete.confettis(innerWidth,innerHeight,30*p.n);if(M.fete&&p.n>1)Fete.feux(1.2)}
 apres(3,()=>M.score[p.camp]>=M.o.but?finPartie(p.camp===0):nouvelleMene())}
function finPartie(gagne){const p=P(),o=M.o,adv=M.adv;etat='fin';['haut','bas','bulle'].forEach(i=>$(i).hidden=true);
 let ligne='',bouton='';
 if(gagne){p.v++;p.points+=1+GENS.indexOf(adv);if(!p.battus.includes(adv.id))p.battus.push(adv.id);
  if(o.mise){jeu.sous+=o.mise*2;ligne='+'+euros(o.mise)}
  if(o.concours){const k=o.concours;if(k.i<k.c.qui.length-1){const mondial=k.c.id==='rade';ligne=mondial?['Quart gagné','Demie gagnée'][k.i]:'Tour '+(k.i+1)+' passé';bouton='<button class="pilule" id="suivant">'+(mondial?'VOIR LE TABLEAU':'Tour suivant')+'</button>';M.suivant={c:k.c,i:k.i+1}}else{jeu.sous+=k.c.prix;p.coupes[k.c.id]=(p.coupes[k.c.id]||0)+1;p.points+=10;ligne='Coupe gagnée · +'+euros(k.c.prix)}}}
 else{p.d++;if(o.mise)ligne='−'+euros(o.mise);if(o.concours)ligne='Éliminé du concours'}
 sauver();const e=$('fin');e.hidden=false;
 /* le bouquet : une gerbe pour une victoire, un grand spectacle pour la coupe */
 const coupe=gagne&&o.concours&&!bouton;e.classList.toggle('nuit',gagne);
 if(gagne){Fete.feux(coupe?14:o.concours?6:3.5);Fete.confettis(innerWidth,innerHeight,coupe?220:90);vibre([60,60,60,60,120]);[523,659,784,1047].forEach((f,i)=>setTimeout(()=>son(f,.35,.12),i*130))}
 e.innerHTML=`<div class="fin">${coupe?COUPE:''}<h1>${coupe&&o.concours.c.id==='rade'?'Champion<br>du monde':coupe?'Champion !':gagne?'Gagné !':'Perdu'}</h1><p>${M.score[0]} – ${M.score[1]}${ligne?' · '+ligne:''}<br><i>« ${adv.dit[gagne?'perd':'gagne']} »</i></p>${bouton}<button class="pilule" id="ok">Continuer</button></div>`;
 $('ok').onclick=()=>{Fete.stop();accueil()};if(bouton)$('suivant').onclick=()=>{Fete.stop();if(M.suivant.c.id==='rade'){$('fin').hidden=true;tableauMondial(M.suivant.i)}else tour(M.suivant)}}
$('quitter').onclick=()=>{if(M&&(M.o.mise||M.o.concours)&&!confirm('Quitter ? La mise est perdue.'))return;if(M){if(M.o.mise){P().d++;sauver()}}attente=[];accueil()};
$('vue').onclick=()=>{haut=!haut;vibre(10)};
$('choix').onclick=e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;commandes(true);vibre(10)};

/* ---------- le son ---------- */
let ac=null;
Fete.son(()=>{son(70+Math.random()*30,.5,.16,'sine');son(1500+Math.random()*900,.18,.025,'square')});
function son(f,d,v,type='triangle'){if(lire('bd_muet')===true||!ac)return;const t=ac.currentTime,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d)}

/* ---------- le geste : la boule se prend en bas de l'écran, le doigt ne cache jamais le jeu ; haut = plus loin, côtés = direction, courbe = effet ---------- */
const poignee=()=>({x:innerWidth/2,y:innerHeight-52});
function geste(){const d=doigt,dy=d.y0-d.y,H=innerHeight;if(dy<16)return null;
 const L=Math.hypot(d.x-d.x0,dy);let ecart=0;for(const[x,y]of d.trace){const e=((x-d.x0)*-(d.y-d.y0)+(y-d.y0)*(d.x-d.x0))/(L||1);if(Math.abs(e)>Math.abs(ecart))ecart=e}
 return{d:1.5+Math.min(1,(dy-16)/Math.min(H*.38,320))*8.5,a:Math.max(-.32,Math.min(.32,(d.x-d.x0)*.0023)),effet:Math.abs(ecart)<L*.09?0:Math.max(-1,Math.min(1,-ecart/L*3.5))}}
cv.addEventListener('pointerdown',e=>{try{ac||(ac=new(window.AudioContext||window.webkitAudioContext)())}catch(_){}if(etat!=='viser'||doigt||e.clientY<innerHeight*.66)return;cv.setPointerCapture(e.pointerId);doigt={id:e.pointerId,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,trace:[]};haut=false});
cv.addEventListener('pointermove',e=>{if(!doigt||e.pointerId!==doigt.id)return;doigt.x=e.clientX;doigt.y=e.clientY;doigt.trace.push([e.clientX,e.clientY])});
cv.addEventListener('pointerup',e=>{if(!doigt||e.pointerId!==doigt.id)return;doigt.x=e.clientX;doigt.y=e.clientY;const c=etat==='viser'&&geste();doigt=null;if(!c)return;
 const err=maBoule()[5];jeter(0,mode,c.d*(1+B.gauss()*err),c.a+B.gauss()*err*.25,c.effet)});
cv.addEventListener('pointercancel',()=>doigt=null);

/* ---------- la boucle : la physique, la caméra, l'image ---------- */
const cam={o:[0,2.7,-2.1],c:[0,-.2,7.9]};
function cible(){if(!M)return{o:[0,2.7,-2.1],c:[0,.6,7.9]};
 const j=M.boules[0],a=M.actif;
 if((haut||mesure)&&j)return{o:[j.x*.8,3.5,j.z-2.3],c:[j.x,0,j.z+.1]};
 if(etat==='roule'&&a){const z=Math.max(-2.1,Math.min(8.5,a.z-4));return{o:[a.x*.5,2.5,z],c:[a.x*.7,-.6,z+9.5]}}
 return{o:[0,2.7,-2.1],c:[0,-.2,7.9]}}
function reperes(t,dt){const W=innerWidth,H=innerHeight;g.clearRect(0,0,W,H);
 if(M&&vue3d&&M.fete&&!haut&&!mesure)Fete.decor(g,vue3d.projeter,M.fete,t);
 Fete.dessiner(gf(),dt,W,H);
 $('aide').style.visibility=doigt?'hidden':'';
 if(!M||!vue3d||etat==='fin')return;const j=M.boules[0];
 if(etat==='viser'){const p=poignee(),dx=doigt?doigt.x-doigt.x0:0,dy=doigt?doigt.y-doigt.y0:0,x=p.x+Math.max(-70,Math.min(70,dx)),y=p.y+Math.max(-70,Math.min(30,dy*.4));
  if(doigt){g.strokeStyle='rgba(255,226,160,.7)';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(x,y);g.stroke()}
  g.strokeStyle=`rgba(255,214,110,${doigt?.9:.5+.35*Math.sin(t*4)})`;g.lineWidth=2.5;g.beginPath();g.arc(p.x,p.y,38,0,7);g.stroke();
  const im=images[maBoule()[0]];if(im.complete)g.drawImage(im,x-32,y-32,64,64);
  if(!doigt){g.fillStyle='rgba(255,246,224,.9)';g.beginPath();g.moveTo(p.x,p.y-58);g.lineTo(p.x-9,p.y-46);g.lineTo(p.x+9,p.y-46);g.fill()}}
 if(doigt&&etat==='viser'){const c=geste();if(c){const chute=mode==='tir'?c.d:c.d*.46,sol=(d,l=0)=>vue3d.projeter(Math.sin(c.a)*d+Math.cos(c.a)*l,.02,Math.cos(c.a)*d-Math.sin(c.a)*l);
  const col=mode==='tir'?'#ff6a3a':'#ffd24a';
  g.strokeStyle='rgba(20,14,40,.55)';g.lineWidth=6;g.setLineDash([2,11]);for(const passe of[0,1]){if(passe){g.strokeStyle='#fff6e0';g.lineWidth=3.5}g.beginPath();for(let i=0;i<=20;i++){const u=i/20,p=sol(Math.min(1.6,c.d*.5)+(c.d-Math.min(1.6,c.d*.5))*u,-c.effet*.25*Math.pow(u,3));if(p)i?g.lineTo(...p):g.moveTo(...p)}g.stroke()}g.setLineDash([]);
  const anneau=(d,r,coul,e)=>{g.beginPath();for(let i=0;i<=28;i++){const a=i/28*6.283,p=vue3d.projeter(Math.sin(c.a)*d+Math.cos(a)*r,.02,Math.cos(c.a)*d+Math.sin(a)*r);if(p)i?g.lineTo(...p):g.moveTo(...p)}g.strokeStyle='rgba(20,14,40,.6)';g.lineWidth=e+3;g.stroke();g.strokeStyle=coul;g.lineWidth=e;g.stroke()};
  if(mode==='pointe')anneau(chute,.14,'#fff6e0',2);anneau(c.d,.26+.03*Math.sin(t*8),col,3.5);anneau(c.d,.08,col,2.5);
  const q=sol(c.d);if(q){const txt=(mode==='tir'?'Cible ':'Arrivée ')+c.d.toFixed(1).replace('.',',')+' m'+(c.effet?' · effet':'');g.font='600 14px EBG,serif';g.textAlign='center';const w=g.measureText(txt).width+16;g.fillStyle='rgba(14,17,46,.88)';g.fillRect(q[0]-w/2,q[1]-46,w,21);g.fillStyle='#fff';g.fillText(txt,q[0],q[1]-31)}}}
 /* les distances, quand on regarde de haut */
 if(j&&!j.morte&&(mesure||haut)&&etat!=='roule'){const p=B.points(M.boules),pj=vue3d.projeter(j.x,.05,j.z);if(!pj)return;g.font='600 13px EBG,serif';g.textAlign='center';
  for(const b of M.boules){if(b.c<0||b.morte)continue;const q=vue3d.projeter(b.x,.08,b.z);if(!q)continue;const tient=b.c===p.camp&&M.boules.filter(o=>o.c===1-b.c&&!o.morte).every(o=>B.dist(o,j)>B.dist(b,j));
   if(tient){g.strokeStyle='#ffd24a';g.lineWidth=1.5;g.beginPath();g.moveTo(...pj);g.lineTo(...q);g.stroke()}
   const t=Math.max(0,Math.round((B.dist(b,j)-B.R-B.RC)*100))+' cm';g.fillStyle=tient?'#ffd24a':'rgba(14,17,46,.82)';g.fillRect(q[0]-24,q[1]-30,48,17);g.fillStyle=tient?'#23170a':'#fff';g.fillText(t,q[0],q[1]-17)}}}
const VITRINE=[[-1,-.1,6.2,[1,.62,.08]],[0,-.45,5.4,[.62,.66,.74]],[1,.35,6,[.55,.24,.16]],[0,.2,4.3,[.62,.66,.74]]].map(([c,x,z,teinte])=>({c,x,z,y:c<0?.03:.075,teinte,tour:x*9,motif:0}));
let avant=0,dessin=0,vu='';
const feuxCv=$('feux'),g2=feuxCv.getContext('2d');const gf=()=>{g2.clearRect(0,0,innerWidth,innerHeight);return g2};
function boucle(ms){requestAnimationFrame(boucle);const dt=Math.min(.1,(ms-avant)/1000||0);avant=ms;
 for(const a of[...attente]){a.s-=dt;if(a.s<=0){attente.splice(attente.indexOf(a),1);a.f()}}
 if(M&&M.bulle>0){M.bulle-=dt;if(M.bulle<=0)$('bulle').hidden=true}
 if(M&&etat==='roule'){cumul+=dt;while(cumul>=B.DT){cumul-=B.DT;for(const c of B.pas(M.boules,M.terrain)){
    if(c.sol)son(90,.09,.12*c.v,'sine');else if(c.bois)son(220,.08,.1);else{son(1900+Math.random()*500,.12,.05+.15*c.v);son(3100,.07,.04*c.v,'sine');if(c.v>.25)vibre(Math.round(20+40*c.v));if(c.tir&&M.coup&&M.coup.m==='tir')M.coup.carreau=true}}}
  if(!B.bouge(M.boules)){etat='pause';commente();const jack=M.boules.length===1;mesure=!jack;apres(jack?.5:1.5,()=>{mesure=false;suite()})}}
 if(!vue3d)return;const but=cible(),k=1-Math.exp(-dt*4.5);let ecart=0;
 for(const n of['o','c'])for(let i=0;i<3;i++){const d=but[n][i]-cam[n][i];cam[n][i]+=d*k;ecart+=Math.abs(d)}
 vue3d.regarder(cam.o,cam.c);reperes(ms/1000,dt);
 /* au repos on recalcule moins souvent le terrain, pour la batterie */
 const repos=etat!=='roule'&&ecart<.02,cle=repos?[M?M.boules.length:0,T3.lieu,M&&M.fete,innerWidth,innerHeight,vue3d.charges()].join():'';
 if(repos&&cle===vu&&(doigt||ms-dessin<2500))return;vu=cle;dessin=ms;
 vue3d.dessiner(M?M.boules:VITRINE,T3.lieu,ms/1000,M&&M.fete==='rade'?.75:0,repos)}
function taille(){const d=Math.min(2,devicePixelRatio||1);for(const[c,x]of[[sur,g],[feuxCv,g2]]){c.width=innerWidth*d;c.height=innerHeight*d;x.setTransform(d,0,0,d,0,0)}dessin=0}
addEventListener('resize',taille);
window.Petanque={etat:()=>({etat,M,jeu})};
(async()=>{vue3d=Terrain3D(cv);taille();
 if(!vue3d){$('accueil').innerHTML='<div class="fin"><h1>Pétanque</h1><p>Ce téléphone ne sait pas dessiner le terrain en 3D.</p><a href="hub.html">Retour à l’accueil</a></div>';return}
 if(!await charger()){$('accueil').innerHTML='<div class="fin"><p>Pas de connexion.</p><a href="hub.html">Retour à l’accueil</a></div>';return}
 T3.lieu=TERRAINS.find(t=>t.id===P().terrain).lieu;if(!duVallon())accueil();requestAnimationFrame(boucle)})();
})();
