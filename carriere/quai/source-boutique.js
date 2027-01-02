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
const etat=o=>{if(o.genre==='matos'){const n=niveau(J(),o.cle);return n?crans(n)+(n<3?eu(prixSuivant(o,n)):'Au maximum'):eu(o.prix)}if(o.genre==='coups'){const n=(J().coups||{})[o.cle]||0;return n?n+' en poche':'Dans les paquets'}if(possede(J(),o))return porte(o)?'<em>Porté</em>'.replace('Porté',o.genre==='decos'?'Installé':'Porté'):'À toi';return ferme(o)?'Dès '+GR[o.et].toLowerCase():eu(o.prix)};
const bouton=(o,mur)=>`<button class="carte r${o.r}${mur&&!possede(J(),o)?' dos':''}" data-o="${o.genre}.${o.cle}" type="button">${mur&&!possede(J(),o)?'<span class="ver"></span><span class="tx"><b>?</b><small>'+RARE[o.r]+'</small></span>':face(o,mur?RARE[o.r]:etat(o))}</button>`;
// ---- les quatre rayons
const R={
 paquets(){const off=!(J().paquets||{}).offert;return`<div class="paquets">${PAQUETS.map(p=>{const g=off&&p.cle==='quai';return`<div class="pq"><button type="button" class="pi" data-p="${p.cle}" aria-label="${p.nom}"><img src="${IM}p_${p.cle}.webp?v=1" alt="" draggable="false"></button><button type="button" class="or" data-p="${p.cle}"${!g&&(J().sous||0)<p.prix?' data-pauvre':''}>${g?'Offert':eu(p.prix)}</button><p>${p.sur?'Une rare au moins':'Pour tenter le coup'}<br>${p.p[1]} % rare, ${p.p[2]} % légendaire</p></div>`}).join('')}</div>`},
 outils(){return`<div class="grille">${TOUT.filter(o=>o.genre==='matos').map(o=>bouton(o)).join('')}</div>`},
 style(){return['gilets','tenues','decos'].map((g,i)=>`<h2>${['Gilets','Tenues','À tes pieds, sur le quai'][i]}</h2><div class="grille">${TOUT.filter(o=>o.genre===g).map(o=>bouton(o)).join('')}</div>`).join('')},
 cartes(){const l=[...TOUT].sort((a,b)=>possede(J(),b)-possede(J(),a)||b.r-a.r),n=l.filter(o=>possede(J(),o)).length;return`<h2>${n} carte${n>1?'s':''} sur ${l.length}</h2><div class="grille">${l.map(o=>bouton(o,1)).join('')}</div>`}};
let ray='paquets';const sous=()=>{$('sous').textContent=eu(J().sous||0)};
function montre(r,haut){ray=r;sous();document.querySelectorAll('#rayons button').forEach(b=>b.setAttribute('aria-selected',b.dataset.r===r));$('etal').innerHTML=R[r]();$('etal').dataset.r=r;if(haut)$('etal').scrollTop=0}
// ---- la fiche
let vu=null;
function fiche(o){vu=o;const j=J(),n=o.genre==='matos'?niveau(j,o.cle):0,a=possede(j,o);let p='',b='',k='';
 if(o.genre==='matos'){p=o.v.map((v,i)=>`<li class="${i===n-1?'la':i<n?'fait':''}"><span>Niveau ${i+1}</span>${o.dit(v)}</li>`).join('');if(n<3){const x=prixSuivant(o,n);b=(n?'Améliorer, ':'Acheter, ')+eu(x);k=(j.sous||0)<x?'pauvre':'achat'}}
 else if(o.genre==='coups'){const q=(j.coups||{})[o.cle]||0;p=`<li class="la">${o.dit()}</li><li>${q?'Tu en as '+q+'. Ça part tout seul au prochain poste.':'Ça se trouve dans les paquets.'}</li>`}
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
 O={p,l:d,i:-1,dech:0,ph:'paquet',tap:0};sous();son.tourne();const src=`${IM}p_${cle}.webp?v=1`;
 $('ouvre').className='on';$('ouvre').innerHTML=`<canvas id="feu"></canvas><p id="aide">Déchire le haut, d’un coup de doigt</p><div id="pac"><img class="corps" src="${src}" alt="" draggable="false"><img class="reste" src="${src}" alt="" draggable="false"><img class="bande" src="${src}" alt="" draggable="false"><i class="lueur"></i></div><div id="tas"></div><div id="eu"></div>`;dechire(0)}
function dechire(x){O.dech=x;const s=$('pac').style;s.setProperty('--d',x);s.setProperty('--a',-x*26+'deg')}
function arrache(){if(O.ph!=='paquet')return;O.ph='sort';dechire(1);son.dechire();vib([30,30,50]);$('pac').classList.add('parti');$('aide').textContent='';
 $('tas').innerHTML=O.l.map((c,i)=>`<div class="tour" style="--i:${i}" data-i="${i}"><div class="pivot"><div class="arr"><span class="ver"></span></div><div class="carte r${c.o.r}">${face(c.o,c.o.genre==='matos'?c.o.pour:pour(c.o))}</div></div></div>`).join('');
 setTimeout(()=>{if(!O)return;$('tas').classList.add('la');setTimeout(suivante,calme?80:520)},calme?60:340)}
function suivante(){if(!O)return;const T=$('tas').children;if(O.i>=0)T[O.i].classList.add('finie');O.i++;$('eu').innerHTML='';if(O.i>=O.l.length)return bilan();O.ph='dos';for(let k=0;k<T.length;k++)T[k].style.setProperty('--q',Math.max(0,k-O.i));T[O.i].classList.add('cur');const r=O.l[O.i].o.r;$('ouvre').dataset.r=r?r:'';$('aide').textContent=(O.i+1)+' sur '+O.l.length+', touche la carte'}
function retourne(){const c=O.l[O.i],t=$('tas').children[O.i];O.ph='vue';const va=()=>{t.classList.add('face');son.tourne();vib(c.o.r?[20,50,40]:12);setTimeout(()=>{if(!O)return;son.carte(c.o.r);if(c.o.r)feu(c.o.r);$('ouvre').classList.toggle('eclat',c.o.r===2);$('eu').innerHTML=`<b class="r${c.o.r}">${RARE[c.o.r]}</b><span>${c.mot}</span><small>${c.o.genre==='matos'?c.o.dit(c.o.v[Math.min(2,(c.niv||(c.neuf?1:3))-1)]):c.o.genre==='coups'?c.o.dit():c.o.txt||'Une couleur de plus au port'}</small>`;$('aide').textContent=''},calme?40:330)};if(c.o.r===2&&!calme){O.ph='attend';t.classList.add('tremble');vib([20,60,20,60,20,60,60]);setTimeout(()=>{if(!O)return;t.classList.remove('tremble');O.ph='vue';va()},1050)}else va();O.t0=performance.now()}
function bilan(){O.ph='fin';$('ouvre').dataset.r='';$('ouvre').classList.remove('eclat');const p=O.p;$('tas').innerHTML='';$('eu').innerHTML='';$('aide').textContent='';const b=document.createElement('div');b.id='bilan';b.innerHTML=`<h1>${O.l.some(c=>c.o.r===2)?'Légendaire, rien que ça':O.l.some(c=>c.neuf)?'Belle prise':'Rien ne se perd'}</h1><div class="grille n${O.l.length}">${O.l.map(c=>`<div class="carte r${c.o.r}">${face(c.o,c.mot)}</div>`).join('')}</div><nav><button type="button" id="encore"${(J().sous||0)<p.prix?' hidden':''}>Encore un, ${eu(p.prix)}</button><button type="button" id="fini" class="or">Ranger les cartes</button></nav>`;$('ouvre').append(b);
 $('fini').onclick=()=>{$('ouvre').className='';$('ouvre').innerHTML='';O=null;montre(ray)};$('encore').onclick=()=>{O=null;$('ouvre').innerHTML='';ouvre(p.cle)}}
// etincelles
let etin=[],roule=0;function feu(r){const c=$('feu');if(!c||calme)return;const d=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*d;c.height=H*d;const n=r===2?110:36;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(r===2?190:120)*(.3+Math.random());etin.push({x:W/2,y:H*.43,vx:Math.cos(a)*v,vy:Math.sin(a)*v-70,t:0,d:.7+Math.random()*(r===2?1.3:.6),s:1+Math.random()*2.4,c:r===2?['#ffe39a','#ffc95a','#fff6de'][i%3]:['#8fe6ee','#d8fbff'][i%2]})}if(!roule){roule=performance.now();requestAnimationFrame(etincelle)}}
function etincelle(t){const c=$('feu'),dt=Math.min(.04,(t-roule)/1000);roule=t;if(!c){etin=[];roule=0;return}const k=c.getContext('2d'),d=c.width/innerWidth;k.setTransform(d,0,0,d,0,0);k.clearRect(0,0,innerWidth,innerHeight);k.globalCompositeOperation='lighter';etin=etin.filter(e=>(e.t+=dt)<e.d);for(const e of etin){e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=170*dt;e.vx*=1-dt*1.2;k.globalAlpha=1-e.t/e.d;k.fillStyle=e.c;k.beginPath();k.arc(e.x,e.y,e.s,0,7);k.fill()}if(etin.length)requestAnimationFrame(etincelle);else roule=0}
// ---- les doigts
let g0=null;const ov=$('ouvre');
ov.addEventListener('pointerdown',e=>{if(!O||O.ph!=='paquet')return;const r=$('pac').getBoundingClientRect();g0={id:e.pointerId,x:e.clientX,w:r.width,d:0,c:0};try{ov.setPointerCapture(e.pointerId)}catch(x){}});
ov.addEventListener('pointermove',e=>{if(!g0||e.pointerId!==g0.id||!O||O.ph!=='paquet')return;const d=Math.min(1,Math.abs(e.clientX-g0.x)/(g0.w*.78));if(d>O.dech){dechire(d);if((d*14|0)!==g0.c){g0.c=d*14|0;son.cran();vib(6)}}if(d>=1){g0=null;arrache()}});
const lache=e=>{if(!g0||e.pointerId!==g0.id)return;g0=null;if(!O||O.ph!=='paquet')return;if(O.dech>.55)return arrache();if(O.dech<.06&&++O.tap>1)return arrache();dechire(0);if(O.tap)$('aide').textContent='Glisse ton doigt sur le haut, ou touche encore'};
ov.addEventListener('pointerup',lache);ov.addEventListener('pointercancel',lache);
ov.addEventListener('click',()=>{if(!O)return;if(O.ph==='dos')retourne();else if(O.ph==='vue'&&performance.now()-O.t0>(calme?200:620)){$('ouvre').classList.remove('eclat');suivante()}});
$('rayons').onclick=e=>{const b=e.target.closest('button');if(b){montre(b.dataset.r,1);son.tourne()}};
$('etal').onclick=e=>{const p=e.target.closest('[data-p]');if(p)return ouvre(p.dataset.p);const b=e.target.closest('[data-o]');if(b)fiche(trouve(...b.dataset.o.split('.')))};
$('fiche').onclick=e=>{if(e.target===$('fiche')||e.target.id==='ferme')return $('fiche').classList.remove('on');if(e.target.id==='agir')agir()};
addEventListener('keydown',e=>{if(e.key==='Escape')$('fiche').classList.remove('on')});addEventListener('contextmenu',e=>e.preventDefault());addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.__b={etat:()=>O&&{ph:O.ph,i:O.i,l:O.l.map(c=>({n:c.o.cle,r:c.o.r,mot:c.mot}))},ouvre,force(l){O.l=l.map(([g,c])=>({o:trouve(g,c),neuf:1,mot:'Nouveau !'}))}};
C.pret.then(()=>{montre(['outils','style','cartes'].includes(location.hash.slice(1))?location.hash.slice(1):'paquets',1);document.documentElement.classList.add('pret');window.__pret=1});
