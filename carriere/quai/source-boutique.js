// LA BOUTIQUE du hub : paquets a ouvrir, equipement qui sert dans les postes, style, et toutes les cartes. Page independante.
import {TOUT,PAQUETS,RARE,trouve,niveau,prixSuivant,possede,range,tire} from './matos.js';
import {son} from './boutique_son.js';
const $=i=>document.getElementById(i),C=window.COMPTE,eu=n=>Math.round(n).toLocaleString('fr-FR')+' €',vib=x=>{try{navigator.vibrate&&navigator.vibrate(x)}catch(e){}},J=()=>C.jeu,IM='assets/boutique/';
const image=o=>IM+(o.genre==='gilets'?'g_':o.genre==='tenues'?'t_':'')+o.cle+'.webp?v=1',etoiles=()=>(J().docker||{}).etoiles||0;
const GR={20:'Chauffeur',34:'Pointeur',52:'Docker mensuel',108:'Chef de service'};
const CLE={gilets:'gilet',tenues:'tenue',decos:'deco'},porte=o=>J()[CLE[o.genre]]===o.cle,ferme=o=>o.et&&etoiles()<o.et&&!possede(J(),o);
const pour=o=>o.pour||(o.genre==='decos'?'À côté de toi, au port':'Sur ton docker');
// ---- une carte, la meme partout
const face=(o,bas='')=>`<span class="im" style="background-image:url(${image(o)})"></span><span class="tx"><b>${o.nom}</b><small>${bas}</small></span>`;
const crans=n=>`<i class="cr">${[1,2,3].map(k=>`<u class="${k<=n?'on':''}"></u>`).join('')}</i>`;
const etat=o=>{if(o.genre==='matos'){const n=niveau(J(),o.cle);return n?crans(n)+(n<3?eu(prixSuivant(o,n)):'Au maximum'):eu(o.prix)}if(o.genre==='coups'){const n=(J().coups||{})[o.cle]||0;return n?n+' en poche':'Dans les caisses'}if(possede(J(),o))return porte(o)?'<em>Porté</em>'.replace('Porté',o.genre==='decos'?'Installé':'Porté'):'À toi';return ferme(o)?'Dès '+GR[o.et].toLowerCase():eu(o.prix)};
const bouton=(o,mur)=>`<button class="carte r${o.r}${mur&&!possede(J(),o)?' dos':''}" data-o="${o.genre}.${o.cle}" type="button">${mur&&!possede(J(),o)?'<span class="ver"></span><span class="tx"><b>?</b><small>'+RARE[o.r]+'</small></span>':face(o,mur?RARE[o.r]:etat(o))}</button>`;
// ---- les quatre rayons
const R={
 paquets(){const off=!(J().paquets||{}).offert;return`<div class="paquets">${PAQUETS.map(p=>{const g=off&&p.cle==='quai';return`<div class="pq"><button type="button" class="pi" data-p="${p.cle}" aria-label="${p.nom}"><img src="${IM}p_${p.cle}.webp?v=2" alt="" draggable="false"></button><div><h2>${p.nom}</h2><p>${p.n} cartes${p.sur?', une rare au moins':''}<br>${p.p[1]} % rare, ${p.p[2]} % légendaire</p><button type="button" class="or" data-p="${p.cle}"${!g&&(J().sous||0)<p.prix?' data-pauvre':''}>${g?'Offerte':eu(p.prix)}</button></div></div>`}).join('')}</div>`},
 outils(){return`<div class="grille">${TOUT.filter(o=>o.genre==='matos').map(o=>bouton(o)).join('')}</div>`},
 style(){return['gilets','tenues','decos'].map((g,i)=>`<h2>${['Gilets','Tenues','À tes pieds, sur le quai'][i]}</h2><div class="grille">${TOUT.filter(o=>o.genre===g).map(o=>bouton(o)).join('')}</div>`).join('')},
 cartes(){const l=[...TOUT].sort((a,b)=>possede(J(),b)-possede(J(),a)||b.r-a.r),n=l.filter(o=>possede(J(),o)).length;return`<h2>${n} carte${n>1?'s':''} sur ${l.length}</h2><div class="grille">${l.map(o=>bouton(o,1)).join('')}</div>`}};
let ray='paquets';const sous=()=>{$('sous').textContent=eu(J().sous||0)};
function montre(r,haut){ray=r;sous();document.querySelectorAll('#rayons button').forEach(b=>b.setAttribute('aria-selected',b.dataset.r===r));$('etal').innerHTML=R[r]();$('etal').dataset.r=r;if(haut)$('etal').scrollTop=0}
// ---- la fiche
let vu=null;
function fiche(o){vu=o;const j=J(),n=o.genre==='matos'?niveau(j,o.cle):0,a=possede(j,o);let p='',b='',k='';
 if(o.genre==='matos'){p=o.v.map((v,i)=>`<li class="${i===n-1?'la':i<n?'fait':''}"><span>Niveau ${i+1}</span>${o.dit(v)}</li>`).join('');if(n<3){const x=prixSuivant(o,n);b=(n?'Améliorer, ':'Acheter, ')+eu(x);k=(j.sous||0)<x?'pauvre':'achat'}}
 else if(o.genre==='coups'){const q=(j.coups||{})[o.cle]||0;p=`<li class="la">${o.dit()}</li><li>${q?'Tu en as '+q+'. Ça part tout seul au prochain poste.':'Ça se trouve dans les caisses.'}</li>`}
 else if(a){b=porte(o)?(o.genre==='decos'?'Ranger':'Enlever'):o.genre==='decos'?'Installer':'Porter';k='mettre'}
 else if(ferme(o))p=`<li>S’achète à partir de ${GR[o.et].toLowerCase()}</li>`;else{b='Acheter, '+eu(o.prix);k=(j.sous||0)<o.prix?'pauvre':'achat'}
 $('fiche').innerHTML=`<div class="feuille r${o.r}" role="dialog" aria-label="${o.nom}"><div class="grand" style="background-image:url(${image(o)})"></div><div class="dit"><small class="ra">${RARE[o.r]}</small><h1>${o.nom}</h1><p class="po">${pour(o)}</p><p>${o.txt||''}</p>${p?`<ul>${p}</ul>`:''}${b?`<button type="button" class="or" id="agir" data-k="${k}">${b}</button>`:''}<p id="manque" aria-live="polite"></p><button type="button" id="ferme">Fermer</button></div></div>`;$('fiche').classList.add('on')}
const payeSi=(x,f)=>{let ok=false;C.changer(j=>{if((j.sous||0)<x)return;j.sous-=x;f(j);ok=true});return ok};
const mets=(j,o,oui)=>{const k=CLE[o.genre];j[k]=oui?o.cle:null;if(oui&&k==='gilet')j.tenue=null;if(oui&&k==='tenue')j.gilet=null};
function agir(){const o=vu,k=$('agir').dataset.k;if(k==='pauvre'){const x=o.genre==='matos'?prixSuivant(o,niveau(J(),o.cle)):o.prix;$('manque').textContent='Il te manque '+eu(x-(J().sous||0))+'. Un tour au travail ?';vib(20);return}
 if(k==='mettre'){const p=porte(o);C.changer(j=>mets(j,o,!p));son.tourne();vib(12)}
 else if(o.genre==='matos'){const n=niveau(J(),o.cle);if(payeSi(prixSuivant(o,n),j=>{j.matos={...j.matos,[o.cle]:n+1}})){son.achat();vib([14,40,24])}}
 else if(payeSi(o.prix,j=>{j[o.genre]=[...j[o.genre]||[],o.cle];mets(j,o,true)})){son.achat();vib([14,40,24])}
 fiche(o);montre(ray)}
// ---- l'ouverture : on dechire d'un doigt, on retourne les cartes une a une. Tout est range dans le compte avant l'animation.
let O=null;const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
function ouvre(cle){const p=PAQUETS.find(q=>q.cle===cle),off=cle==='quai'&&!(J().paquets||{}).offert;if(!off&&(J().sous||0)<p.prix){const m=$('mot');m.textContent='Il te manque '+eu(p.prix-(J().sous||0))+'. Un tour au travail ?';m.classList.add('on');clearTimeout(ouvre.t);ouvre.t=setTimeout(()=>m.classList.remove('on'),3200);vib(20);return}
 const l=tire(p);let d=null;if(!payeSi(off?0:p.prix,j=>{d=l.map(o=>({o,...range(j,o)}));j.paquets={...j.paquets,offert:1,ouverts:((j.paquets||{}).ouverts||0)+1}}))return;
 O={p,l:d,i:-1,coup:0,n:0,ph:'paquet',im:null};sous();son.tourne();
 $('ouvre').className='on c-'+cle;$('ouvre').innerHTML=`<canvas id="feu"></canvas><p id="aide">Fais levier : tire vers le bas</p><div id="pac"><i class="halo"></i><canvas id="caisse" width="${CT}" height="${CT}"></canvas><canvas id="couv" width="${CT}" height="${CT}"></canvas><svg id="tire" viewBox="0 0 40 90" aria-hidden="true"><path d="M20 6v70M6 62l14 15 14-15"/></svg></div><div id="tas"></div><div id="eu"></div>`;
 const o=O;planche(cle).then(im=>{if(O!==o)return;o.im=im;dessine(0);$('pac').classList.add('la')})}
// la caisse : une planche de 24 images tirees du vrai modele, 580 de cote, 6 par ligne. 0 fermee ; par coup 5 images de levier et 2 de retour ; 22 ouverte ; 23 le couvercle
const CT=580,PL={},planche=c=>PL[c]=PL[c]||new Promise((f,n)=>{const i=new Image;i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>f(i));i.onerror=()=>{delete PL[c];n(Error('caisse'))};i.src=IM+'c_'+c+'.webp?v=1'});
function dessine(n,ou='caisse'){if(!O||!O.im||!$(ou))return;if(ou==='caisse')O.n=n;const k=$(ou).getContext('2d');k.clearRect(0,0,CT,CT);k.drawImage(O.im,n%6*CT,(n/6|0)*CT,CT,CT,0,0,CT,CT)}
const base=()=>O.coup*7;
function force(x){const n=x<=.02?base():base()+Math.min(5,Math.ceil(x*5));if(n!==O.n){if(n>O.n){son.grince();vib(5)}dessine(n)}$('ouvre').style.setProperty('--lu',Math.min(1,(O.coup+x)/3))}
function craque(){if(!O||O.ph!=='paquet')return;const o=O,fin=O.coup===2;g0=null;dessine(base()+5);son.craque(fin?2:1);vib(fin?[40,30,70]:[26]);eclats(fin?46:16);const P=$('pac');P.classList.remove('choc');void P.offsetWidth;P.classList.add('choc');$('tire').classList.add('vu');
 if(fin)return arrache();O.ph='retour';[6,7].forEach((k,i)=>setTimeout(()=>{if(O!==o)return;dessine(base()+k);if(i){o.coup++;o.ph='paquet';$('aide').textContent=o.coup===1?'Ça vient, encore':'Un dernier coup'}},calme?10:90+i*75))}
function tape(){if(!O||O.ph!=='paquet'||!O.im)return;const o=O,c=O.coup;let k=0;o.ph='auto';(function pas(){if(O!==o||o.coup!==c)return;k++;dessine(base()+k);if(k%2)son.grince();if(k<5)setTimeout(pas,calme?8:38);else{o.ph='paquet';craque()}})()}
function arrache(){O.ph='sort';$('aide').textContent='';$('ouvre').style.setProperty('--lu',1);dessine(22);dessine(23,'couv');$('pac').classList.add('ouverte');
 $('tas').innerHTML=O.l.map((c,i)=>`<div class="tour" style="--i:${i}" data-i="${i}"><div class="pivot"><div class="arr"><span class="ver"></span></div><div class="carte r${c.o.r}">${face(c.o,c.o.genre==='matos'?c.o.pour:pour(c.o))}</div></div></div>`).join('');const o=O;
 setTimeout(()=>{if(O!==o)return;son.tourne();$('pac').classList.add('partie');$('tas').classList.add('la');setTimeout(()=>{if(O===o)suivante()},calme?80:620)},calme?120:1050)}
function suivante(){if(!O)return;const T=$('tas').children;if(O.i>=0)T[O.i].classList.add('finie');O.i++;$('eu').innerHTML='';if(O.i>=O.l.length)return bilan();O.ph='dos';for(let k=0;k<T.length;k++)T[k].style.setProperty('--q',Math.max(0,k-O.i));T[O.i].classList.add('cur');const r=O.l[O.i].o.r;$('ouvre').dataset.r=r?r:'';$('aide').textContent=(O.i+1)+' sur '+O.l.length+', touche la carte'}
function retourne(){const c=O.l[O.i],t=$('tas').children[O.i];O.ph='vue';const va=()=>{t.classList.add('face');son.tourne();vib(c.o.r?[20,50,40]:12);setTimeout(()=>{if(!O)return;son.carte(c.o.r);if(c.o.r)feu(c.o.r);$('ouvre').classList.toggle('eclat',c.o.r===2);$('eu').innerHTML=`<b class="r${c.o.r}">${RARE[c.o.r]}</b><span>${c.mot}</span><small>${c.o.genre==='matos'?c.o.dit(c.o.v[Math.min(2,(c.niv||(c.neuf?1:3))-1)]):c.o.genre==='coups'?c.o.dit():c.o.txt||'Une couleur de plus au port'}</small>`;$('aide').textContent=''},calme?40:330)};if(c.o.r===2&&!calme){O.ph='attend';t.classList.add('tremble');vib([20,60,20,60,20,60,60]);setTimeout(()=>{if(!O)return;t.classList.remove('tremble');O.ph='vue';va()},1050)}else va();O.t0=performance.now()}
function bilan(){O.ph='fin';$('ouvre').dataset.r='';$('ouvre').classList.remove('eclat');const p=O.p;$('tas').innerHTML='';$('eu').innerHTML='';$('aide').textContent='';const b=document.createElement('div');b.id='bilan';b.innerHTML=`<h1>${O.l.some(c=>c.o.r===2)?'Légendaire, rien que ça':O.l.some(c=>c.neuf)?'Belle prise':'Rien ne se perd'}</h1><div class="grille n${O.l.length}">${O.l.map(c=>`<div class="carte r${c.o.r}">${face(c.o,c.mot)}</div>`).join('')}</div><nav><button type="button" id="encore"${(J().sous||0)<p.prix?' hidden':''}>Encore un, ${eu(p.prix)}</button><button type="button" id="fini" class="or">Ranger les cartes</button></nav>`;$('ouvre').append(b);
 $('fini').onclick=()=>{$('ouvre').className='';$('ouvre').innerHTML='';O=null;montre(ray)};$('encore').onclick=()=>{O=null;$('ouvre').innerHTML='';ouvre(p.cle)}}
// etincelles
let etin=[],roule=0;function eclats(n){const c=$('feu');if(!c||calme)return;const q=$('pac').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);if(!etin.length){c.width=innerWidth*d;c.height=innerHeight*d}const l=O.p.cle==='large'?['#3c5478','#22324b','#f6d07c']:['#d9a566','#8a5524','#f0c98c'];for(let i=0;i<n;i++){const a=-Math.PI*Math.random(),v=90+Math.random()*(n>20?330:190);etin.push({x:q.left+q.width*(.3+Math.random()*.42),y:q.top+q.height*.40,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,d:.5+Math.random()*.6,s:1.2+Math.random()*2,c:l[i%3],b:Math.random()*6,w:(Math.random()-.5)*22,L:4+Math.random()*12})}if(!roule){roule=performance.now();requestAnimationFrame(etincelle)}}
function feu(r){const c=$('feu');if(!c||calme)return;const d=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*d;c.height=H*d;const n=r===2?110:36;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(r===2?190:120)*(.3+Math.random());etin.push({x:W/2,y:H*.43,vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,d:.7+Math.random()*(r===2?1.3:.6),s:1+Math.random()*2.4,c:r===2?['#ffe39a','#ffc95a','#fff6de'][i%3]:['#8fe6ee','#d8fbff'][i%2]})}if(!roule){roule=performance.now();requestAnimationFrame(etincelle)}}
function etincelle(t){const c=$('feu'),dt=Math.min(.04,(t-roule)/1000);roule=t;if(!c){etin=[];roule=0;return}const k=c.getContext('2d'),d=c.width/innerWidth;k.setTransform(d,0,0,d,0,0);k.clearRect(0,0,innerWidth,innerHeight);etin=etin.filter(e=>(e.t+=dt)<e.d);for(const e of etin){e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=(e.L?760:170)*dt;e.vx*=1-dt*1.2;k.globalAlpha=1-e.t/e.d;k.fillStyle=e.c;if(e.L){const a=e.b+e.w*e.t,x=Math.cos(a)*e.L/2,y=Math.sin(a)*e.L/2;k.strokeStyle=e.c;k.lineWidth=e.s;k.beginPath();k.moveTo(e.x-x,e.y-y);k.lineTo(e.x+x,e.y+y);k.stroke()}else{k.beginPath();k.arc(e.x,e.y,e.s,0,7);k.fill()}}if(etin.length)requestAnimationFrame(etincelle);else roule=0}
// ---- les doigts
let g0=null;const ov=$('ouvre');
ov.addEventListener('pointerdown',e=>{if(!O||O.ph!=='paquet'||!O.im)return;g0={id:e.pointerId,y:e.clientY,x:e.clientX,m:0};try{ov.setPointerCapture(e.pointerId)}catch(x){}});
ov.addEventListener('pointermove',e=>{if(!g0||e.pointerId!==g0.id||!O||O.ph!=='paquet')return;const d=e.clientY-g0.y;g0.m=Math.max(g0.m,Math.hypot(d,e.clientX-g0.x));const x=Math.max(0,Math.min(1,(d-6)/Math.min(120,innerHeight*.17)));force(x);if(x>=1)craque()});
const lache=e=>{if(!g0||e.pointerId!==g0.id)return;const m=g0.m;g0=null;if(!O||O.ph!=='paquet')return;if(m<10&&e.type==='pointerup')return tape();force(0)};
ov.addEventListener('pointerup',lache);ov.addEventListener('pointercancel',lache);
ov.addEventListener('click',()=>{if(!O)return;if(O.ph==='dos')retourne();else if(O.ph==='vue'&&performance.now()-O.t0>(calme?200:620)){$('ouvre').classList.remove('eclat');suivante()}});
$('rayons').onclick=e=>{const b=e.target.closest('button');if(b){montre(b.dataset.r,1);son.tourne()}};
$('etal').onclick=e=>{const p=e.target.closest('[data-p]');if(p)return ouvre(p.dataset.p);const b=e.target.closest('[data-o]');if(b)fiche(trouve(...b.dataset.o.split('.')))};
$('fiche').onclick=e=>{if(e.target===$('fiche')||e.target.id==='ferme')return $('fiche').classList.remove('on');if(e.target.id==='agir')agir()};
addEventListener('keydown',e=>{if(e.key==='Escape')$('fiche').classList.remove('on')});addEventListener('contextmenu',e=>e.preventDefault());addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.__b={etat:()=>O&&{ph:O.ph,i:O.i,coup:O.coup,im:!!O.im,n:O.n,l:O.l.map(c=>({n:c.o.cle,r:c.o.r,mot:c.mot}))},ouvre,force(l){O.l=l.map(([g,c])=>({o:trouve(g,c),neuf:1,mot:'Nouveau !'}))}};
C.pret.then(()=>{montre(['outils','style','cartes'].includes(location.hash.slice(1))?location.hash.slice(1):'paquets',1);document.documentElement.classList.add('pret');window.__pret=1;setTimeout(()=>planche((J().paquets||{}).offert&&(J().sous||0)>=450?'large':'quai').catch(()=>{}),700)});
