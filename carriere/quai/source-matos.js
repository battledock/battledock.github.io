// LA BOUTIQUE : tout ce qui s'achete ou se trouve dans un paquet, et ce que ca change dans les postes. Un seul endroit pour regler.
// Le compte range : matos{cle:niveau}, gilets[], gilet, tenues[], tenue, decos[], deco, coups{cle:nombre}, paquets{offert,ouverts}
export const RARE=['Courant','Rare','Légendaire'];
export const MATOS=[
 {cle:'sifflet',nom:'Sifflet à bille',pour:'Placeur ro-ro',r:0,prix:160,v:[.3,.5,.7],dit:v=>`Le chauffeur réagit ${Math.round(v*100)} % plus vite`,txt:'Même les sourds se retournent.'},
 {cle:'batons',nom:'Bâtons lumineux',pour:'Placeur ro-ro',r:0,prix:220,v:[.25,.4,.55],dit:v=>`Une rayure te coûte ${Math.round(v*100)} % de moins`,txt:'Volés à l’aéroport de Marignane, paraît-il.'},
 {cle:'visseuse',nom:'Visseuse neuve',pour:'Saisissage',r:1,prix:480,v:[.1,.2,.3],dit:v=>`Batterie jamais à plat, serre ${Math.round(v*100)} % plus vite`,txt:'Chargée. Oui, vraiment chargée.'},
 {cle:'barre',nom:'Barre rallongée',pour:'Saisissage',r:0,prix:190,v:[.12,.22,.32],dit:v=>`Les chaînes demandent ${Math.round(v*100)} % de force en moins`,txt:'Un bout de tuyau, mais bien choisi.'},
 {cle:'gants',nom:'Gants qui collent',pour:'Les twists',r:0,prix:200,v:[.08,.16,.24],dit:v=>`Le bac à twists pardonne ${Math.round(v*100)} cm de plus`,txt:'On les enlève le soir, avec de la patience.'},
 {cle:'talkie',nom:'Talkie-walkie',pour:'Les twists',r:1,prix:420,v:[.6,1.2,1.8],dit:v=>`${String(v).replace('.',',')} s de plus pour crier au portiqueur`,txt:'Canal 7. Le 8, c’est la pizzeria.'},
 {cle:'spanner',nom:'Spanner long',pour:'Les barres',r:0,prix:240,v:[.12,.22,.32],dit:v=>`Les ridoirs se serrent ${Math.round(v*100)} % plus vite`,txt:'Il ne rentre pas dans le vestiaire.'},
 {cle:'siege',nom:'Siège suspendu',pour:'Portiqueur',r:1,prix:650,v:[.14,.26,.38],dit:v=>`Le conteneur balance ${Math.round(v*100)} % de moins`,txt:'Ton dos te dit merci. Le conteneur aussi.'},
 {cle:'camera',nom:'Caméra de spreader',pour:'Portiqueur',r:1,prix:560,v:[4,8,12],dit:v=>`${v} s de plus avant de perdre des points`,txt:'On voit enfin ce qu’on fait.'},
 {cle:'thermos',nom:'Thermos de Mémé',pour:'Tous les postes',r:2,prix:1400,v:[.05,.08,.12],dit:v=>`Toutes tes paies, + ${Math.round(v*100)} %`,txt:'Personne ne sait ce qu’il y a dedans.'}];
export const COUPS=[
 {cle:'pan',nom:'Pan bagnat',pour:'Une fois, au prochain poste',r:0,dit:()=>'Ta prochaine paie, + 30 %',txt:'L’huile coule jusqu’au coude.'},
 {cle:'cafe',nom:'Café du foyer',pour:'Une fois, au prochain poste',r:0,dit:()=>'Tes étoiles comptent double',txt:'La cuillère tient debout toute seule.'}];
export const GILETS=[
 {cle:'petrole',nom:'Gilet pétrole',r:0,prix:180,c:['#12586b','#f2e3b8','#e9eef0']},
 {cle:'rascasse',nom:'Gilet rascasse',r:0,prix:180,c:['#a32a1c','#ffb04a','#ece4d6']},
 {cle:'minuit',nom:'Gilet minuit',r:1,prix:520,c:['#1a2140','#5fd0e6','#dff6ff']},
 {cle:'calanque',nom:'Gilet calanque',r:1,prix:520,c:['#1f9d8a','#fff2d2','#f4f7f4']},
 {cle:'rose',nom:'Gilet flamant',r:1,prix:620,c:['#e0558a','#ffe27a','#fff4f4']},
 {cle:'or',nom:'Gilet noir et or',r:2,prix:3200,c:['#15151a','#d9a93e','#ffe39a']}];
// les memes tenues qu'avant, memes cles, memes grades
export const TENUES=[
 {cle:'chauffe',nom:'Bleu de chauffe',r:0,prix:300,txt:'Il se lave tout seul au bout de dix ans.'},
 {cle:'virage',nom:'Virage nord',r:0,prix:450,txt:'Pour les soirs de match, et les lendemains.'},
 {cle:'boule',nom:'Dimanche au boulodrome',r:0,prix:600,txt:'Mauvaise foi incluse.'},
 {cle:'mistral',nom:'Coupe-vent Mistral',r:1,prix:900,txt:'Il claque au vent, mais ne lâche rien.'},
 {cle:'cuir',nom:'Blouson de Karim',r:1,prix:1500,et:20,txt:'Il jure que c’est du cuir.'},
 {cle:'capitaine',nom:'Capitaine au long cours',r:2,prix:2800,et:34,txt:'Le navire est resté à quai. L’uniforme, non.'},
 {cle:'costume',nom:'Costume de l’Estaque',r:2,prix:5000,et:52,txt:'Pour signer des papiers sans les lire.',hors:1},
 {cle:'legende',nom:'La Légende',r:2,prix:15000,et:108,txt:'On t’entend arriver sans que tu parles.',hors:1},
 // les loufoques : jamais en vente, seulement dans les caisses
 {cle:'pyjama',nom:'Pyjama de garde',r:1,prix:0,seul:1,txt:'Embauche à six heures, réveil à moins cinq.'},
 {cle:'touriste',nom:'Touriste perdu',r:1,prix:0,seul:1,txt:'Il cherche la plage depuis mardi.'},
 {cle:'pasteque',nom:'Pastèque de juillet',r:1,prix:0,seul:1,txt:'Ne reste pas trop longtemps au soleil.'},
 {cle:'sardine',nom:'Sardine fraîche',r:1,prix:0,seul:1,txt:'Celle qui a bouché le port, c’est toi.'},
 {cle:'homard',nom:'Homard de la rade',r:2,prix:0,seul:1,txt:'On évite de te parler de cuisson.'},
 {cle:'disco',nom:'Fièvre du samedi',r:2,prix:0,seul:1,txt:'On te voit depuis le Frioul.'},
 {cle:'scaphandre',nom:'Scaphandrier',r:2,prix:0,seul:1,txt:'Pour chercher le téléphone tombé à l’eau.'},
 {cle:'roi',nom:'Roi du port',r:2,prix:0,seul:1,txt:'Élu par lui-même, à l’unanimité.'}];
export const DECOS=[
 {cle:'glaciere',nom:'Glacière',r:0,prix:150,txt:'Trois glaçons, et beaucoup d’optimisme.'},
 {cle:'chaise',nom:'Chaise de camping',r:0,prix:220,txt:'Interdite sur le quai. Donc confortable.'},
 {cle:'poste',nom:'Poste radio',r:1,prix:700,txt:'Il ne capte que les matchs perdus.'},
 {cle:'gabian',nom:'Gaston le gabian',r:2,prix:2600,txt:'Il ne t’aime pas. Il aime ton sandwich.'}];
const met=(l,genre)=>l.map(o=>({...o,genre}));
export const TOUT=[...met(MATOS,'matos'),...met(COUPS,'coups'),...met(GILETS,'gilets'),...met(TENUES,'tenues'),...met(DECOS,'decos')];
export const trouve=(genre,cle)=>TOUT.find(o=>o.genre===genre&&o.cle===cle);
// chances de chaque carte, dans l'ordre courant, rare, legendaire ; sur : la derniere carte est rare au moins
export const PAQUETS=[
 {cle:'quai',nom:'Caisse du quai',prix:150,n:3,p:[78,19,3]},
 {cle:'large',nom:'Caisse du large',prix:450,n:5,p:[62,31,7],sur:1}];
export const RENDU=[20,70,300];
// prix pour passer au niveau suivant : 1, puis 1,6 fois, puis 2,4 fois
export const niveau=(j,cle)=>((j||{}).matos||{})[cle]||0;
export const prixSuivant=(o,n)=>Math.round(o.prix*[1,1.6,2.4][n]/10)*10;
export const atout=cle=>{const j=window.COMPTE&&window.COMPTE.jeu,o=MATOS.find(m=>m.cle===cle),n=Math.min(3,niveau(j,cle));return n?o.v[n-1]:0};
export const possede=(j,o)=>o.genre==='matos'?niveau(j,o.cle)>0:o.genre==='coups'?(((j||{}).coups||{})[o.cle]||0)>0:((j||{})[o.genre]||[]).includes(o.cle);
// range une carte dans le compte ; dit ce qu'elle a donne : neuf, niveau, ou des euros si on l'avait deja
export function range(j,o){
 if(o.genre==='coups'){j.coups={...j.coups,[o.cle]:((j.coups||{})[o.cle]||0)+1};return{neuf:0,mot:'Une de plus dans la poche'}}
 if(o.genre==='matos'){const n=niveau(j,o.cle);if(n<3){j.matos={...j.matos,[o.cle]:n+1};return n?{niv:n+1,mot:'Niveau '+(n+1)+' !'}:{neuf:1,mot:'Nouveau !'}}}
 else if(!possede(j,o)){j[o.genre]=[...j[o.genre]||[],o.cle];return{neuf:1,mot:'Nouveau !'}}
 j.sous=(j.sous||0)+RENDU[o.r];return{rend:RENDU[o.r],mot:'Tu l’as déjà, + '+RENDU[o.r]+' €'}}
// tire les cartes d'un paquet : jamais deux fois la meme dans un paquet
export function tire(p,al=Math.random){const pris=[];for(let i=0;i<p.n;i++){let x=al()*100,r=x<p.p[2]?2:x<p.p[2]+p.p[1]?1:0;if(p.sur&&i===p.n-1&&!pris.some(o=>o.r)&&!r)r=al()*100<p.p[2]/(p.p[1]+p.p[2])*100?2:1;const l=TOUT.filter(o=>o.r===r&&!o.hors&&!pris.includes(o));pris.push(l[Math.floor(al()*l.length)])}return pris.sort((a,b)=>a.r-b.r)}
