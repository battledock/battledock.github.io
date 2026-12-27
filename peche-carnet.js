/* Le carnet de la pêche : l'atlas par profondeur, puis la fiche de chaque poisson.
   Une prise : carnet[id] = [nombre, record en cm, 1re prise (ms), meilleur prix] — les deux derniers peuvent manquer. */
(()=>{
const {E,SURPRISES,RARETES,image,oublie}=Poissons;
let ORDRE=Poissons.ORDRE,TITRE='Atlas de la rade';
const LATIN={0:'Sardina pilchardus',17:'Engraulis encrasicolus',18:'Atherina boyeri',10:'Scomber scombrus',22:'Boops boops',1:'Coris julis',21:'Chromis chromis',19:'Gobius cobitis',24:'Oblada melanura',23:'Sarpa salpa',25:'Trachurus trachurus',26:'Mugil cephalus',11:'Diplodus sargus',31:'Lithognathus mormyrus',28:'Serranus scriba',29:'Symphodus tinca',32:'Pagellus erythrinus',20:'Parablennius gattorugine',2:'Mullus surmuletus',3:'Scorpaena porcus',27:'Belone belone',45:'Cheilopogon heterurus',47:'Sarda sarda',30:'Labrus merula',4:'Sparus aurata',33:'Pagrus pagrus',5:'Dicentrarchus labrax',12:'Zeus faber',40:'Trachinus draco',39:'Chelidonichthys lucerna',43:'Merluccius merluccius',36:'Solea solea',7:'Conger conger',51:'Scyliorhinus canicula',50:'Coryphaena hippurus',34:'Dentex dentex',49:'Sphyraena sphyraena',48:'Seriola dumerili',46:'Balistes capriscus',44:'Hippocampus guttulatus',35:'Sciaena umbra',38:'Raja clavata',37:'Scophthalmus maximus',41:'Lophius piscatorius',42:'Muraena helena',13:'Epinephelus marginatus',14:'Xiphias gladius',52:'Mola mola',15:'Thunnus thynnus',9:'Epinephelus gegeus',6:'Octopus vulgaris',8:'Caliga vetusta'};
const ZONES=[['surf','En surface'],['mi','Entre deux eaux'],['fond','Au fond']];
const nomZone=z=>ZONES.find(a=>a[0]===z)[1];
function pese(id,cm){if(id===8)return'0,8 kg';const f=E[id].a.forme,p=Math.pow(cm,3)*(E[id].kg?E[id].kg:id===27?.000002:f==='anguille'||id===14?.000004:f==='lune'?.000038:.000013);
 return p<1?Math.max(1,Math.round(p*1000))+' g':(p<10?p.toFixed(1).replace('.',','):Math.round(p))+' kg'}
const style=document.createElement('style');style.textContent=`
@font-face{font-family:Garamond;font-weight:400;font-style:italic;src:url(assets/fonts/eb-garamond-latin-400-italic.woff2) format('woff2');font-display:swap}
@font-face{font-family:Garamond;font-weight:500;src:url(assets/fonts/eb-garamond-latin-500-normal.woff2) format('woff2');font-display:swap}
@font-face{font-family:Garamond;font-weight:600;src:url(assets/fonts/eb-garamond-latin-600-normal.woff2) format('woff2');font-display:swap}
#atlas,#planche{position:fixed;inset:0;display:flex;flex-direction:column;color:#eaf6ff;font-family:Oswald,sans-serif;--g:calc(env(safe-area-inset-left) + var(--u)*12);--d:calc(env(safe-area-inset-right) + var(--u)*12)}
#atlas{z-index:4;background:linear-gradient(#4fb0c2,#1d7ea4 90px,#0d5078);animation:kvient .25s ease-out}
#planche{z-index:4;background:radial-gradient(circle at 50% 30%,#1c4f70,#0b2338 58%,#061524);animation:kvient .25s ease-out}
@keyframes kvient{from{opacity:0;transform:translateY(14px)}}
.ktete{flex:none;display:flex;align-items:center;gap:calc(var(--u)*10);padding:calc(env(safe-area-inset-top) + var(--u)*12) var(--d) calc(var(--u)*10) var(--g)}
.ktete h2{flex:1;min-width:0;text-align:center;font:700 calc(var(--u)*19) Oswald,sans-serif;letter-spacing:.14em;text-transform:uppercase;white-space:nowrap;text-shadow:0 2px 8px rgba(2,20,36,.4)}
.ktete .comp{flex:none;min-width:calc(var(--u)*42);text-align:center;white-space:nowrap;font:700 calc(var(--u)*15) Oswald,sans-serif;background:rgba(10,30,54,.9);border:1.5px solid #e7b968;border-radius:99px;padding:calc(var(--u)*7) calc(var(--u)*13);color:#ffdc99}
.kjauge{flex:none;height:2px;margin:0 var(--d) 0 var(--g);background:rgba(255,255,255,.18)}.kjauge i{display:block;height:100%;background:linear-gradient(90deg,#e7b968,#ffe6b4)}
.kfil{flex:1;min-height:0;overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain}
.kmer{min-height:100%;padding:calc(var(--u)*6) 0 calc(env(safe-area-inset-bottom) + var(--u)*24);background:linear-gradient(#1d7ea4 0,#0d5078 30%,#082c4c 62%,#04101f 100%)}
.klib{display:flex;align-items:baseline;gap:calc(var(--u)*9);padding:calc(var(--u)*14) var(--d) calc(var(--u)*4) var(--g);font:700 calc(var(--u)*13) Oswald,sans-serif;letter-spacing:.2em;text-transform:uppercase}
.klib i{flex:1;height:1px;align-self:center;background:linear-gradient(90deg,rgba(231,185,104,.8),transparent)}
.klib em{font:300 calc(var(--u)*12) Oswald,sans-serif;letter-spacing:.1em;color:#ffdc99}
.kg{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*108),1fr));gap:calc(var(--u)*4);padding:0 calc(var(--d) - var(--u)*6) 0 calc(var(--g) - var(--u)*6)}
.kf{display:flex;flex-direction:column;align-items:center;padding:calc(var(--u)*4) 1px calc(var(--u)*8);background:none;border:0;border-radius:calc(var(--u)*14);color:inherit;text-align:center;touch-action:pan-y}
.kf:active{background:rgba(255,255,255,.1)}
.kf canvas{width:100%;height:auto;aspect-ratio:2/1;filter:drop-shadow(0 6px 5px rgba(0,10,20,.5))}
.kf b{font:700 max(10px,calc(var(--u)*11.5))/1.25 Oswald,sans-serif;letter-spacing:.07em;text-transform:uppercase}
.kf small{font:300 max(9px,calc(var(--u)*10)) Oswald,sans-serif;letter-spacing:.09em;color:#b8d8e8}
.kf u{display:block;width:calc(var(--u)*18);height:2px;margin-top:calc(var(--u)*3);background:rgba(255,255,255,.25)}
.kf.r1 u{background:#62c07c}.kf.r2 u{background:#5ab4f4}.kf.r3 u{background:#b884ee}.kf.r4 u{background:#ffbe30}
.kf.non canvas{opacity:.55;filter:brightness(0)}.kf.non b{font-weight:300;color:#8ab0c8}
#planche .ktete h2{font:300 calc(var(--u)*13) Oswald,sans-serif;letter-spacing:.34em;color:#e7b968}
.kcorps{flex:1;min-height:0;display:flex;flex-direction:column;overflow-y:auto;touch-action:pan-y;padding:0 var(--d) calc(var(--u)*8) var(--g)}
.knom{flex:none;text-align:center}
.knom h3{font:600 calc(var(--u)*34)/1.1 Garamond,serif;color:#fff7e4}
.knom .lat{font:italic 400 calc(var(--u)*16) Garamond,serif;color:#b8cbd8}
.krar{display:inline-block;margin-top:calc(var(--u)*5);font:700 max(9px,calc(var(--u)*10.5)) Oswald,sans-serif;letter-spacing:.24em;text-transform:uppercase;border:1px solid #9ab0c0;color:#c4d4e0;padding:calc(var(--u)*2) calc(var(--u)*12)}
.krar.r1{border-color:#62c07c;color:#8ee0a4}.krar.r2{border-color:#5ab4f4;color:#8cc8f4}.krar.r3{border-color:#b884ee;color:#d0a8f8}.krar.r4{border-color:#ffbe30;color:#ffd470}
.kcadre{flex:1 0 calc(var(--u)*170);position:relative;display:flex;flex-direction:column;margin:calc(var(--u)*12) calc(var(--u)*3) 0;padding:calc(var(--u)*8) calc(var(--u)*10) calc(var(--u)*6);border:1px solid rgba(231,185,104,.55);outline:1px solid rgba(231,185,104,.28);outline-offset:4px;touch-action:pan-y}
.kvue{flex:1;min-height:0;position:relative}
.kvue canvas{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 14px 12px rgba(0,0,0,.55))}
.non .kvue canvas{opacity:.6;filter:brightness(0)}
.kcote{flex:none;position:relative;margin:calc(var(--u)*6) calc(var(--u)*20) calc(var(--u)*4);text-align:center;font:700 calc(var(--u)*13.5) Oswald,sans-serif;letter-spacing:.08em;color:#ffdc99;display:flex;align-items:center;gap:calc(var(--u)*9)}
.kcote:before,.kcote:after{content:"";flex:1;height:9px;background:linear-gradient(#e7b968,#e7b968) center/100% 1px no-repeat}
.kcote:before{border-left:1px solid #e7b968}.kcote:after{border-right:1px solid #e7b968}
.kst{flex:none;display:grid;grid-template-columns:repeat(4,1fr);margin-top:calc(var(--u)*16);border-top:1px solid rgba(231,185,104,.4);border-bottom:1px solid rgba(231,185,104,.4)}
.kst div{text-align:center;padding:calc(var(--u)*7) 1px}.kst div+div{border-left:1px solid rgba(231,185,104,.22)}
.kst b{display:block;font:700 calc(var(--u)*17) Oswald,sans-serif;white-space:nowrap}
.kst small{display:block;font:300 max(8px,calc(var(--u)*9.5)) Oswald,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#9ab8cc}
.kmot{flex:none;font:italic 400 calc(var(--u)*16.5)/1.3 Garamond,serif;color:#d8e4ea;text-align:center;padding:calc(var(--u)*10) calc(var(--u)*12) 0}
.khab{flex:none;display:flex;justify-content:center;gap:calc(var(--u)*7);margin-top:calc(var(--u)*9);font:300 max(9px,calc(var(--u)*10)) Oswald,sans-serif;letter-spacing:.18em;text-transform:uppercase;color:#6a8aa0}
.khab span{padding:calc(var(--u)*3) calc(var(--u)*9);border:1px solid rgba(255,255,255,.16);white-space:nowrap}.khab span.ici{border-color:#e7b968;color:#ffdc99;background:rgba(231,185,104,.12)}
.kband{flex:none;display:flex;gap:calc(var(--u)*7);overflow-x:auto;touch-action:pan-x;overscroll-behavior:contain;padding:calc(var(--u)*9) var(--d) calc(env(safe-area-inset-bottom) + var(--u)*9) var(--g);background:rgba(4,14,26,.88);border-top:1px solid #e7b968;scrollbar-width:none}
.kmini{flex:none;width:calc(var(--u)*66);height:calc(var(--u)*50);padding:0 2px;display:flex;align-items:center;justify-content:center;background:none;border:1px solid rgba(255,255,255,.16);touch-action:pan-x}
.kmini.ici{border:2px solid #e7b968;background:rgba(231,185,104,.14)}
.kmini canvas{width:100%;height:auto;aspect-ratio:2/1}.kmini.non canvas{filter:brightness(0) invert(.3)}
@media (orientation:landscape) and (max-height:600px){
.ktete{padding-bottom:calc(var(--u)*4)}
.kcorps{display:grid;grid-template-columns:1.15fr 1fr;grid-template-rows:auto auto auto auto 1fr;column-gap:calc(var(--u)*20);padding-top:calc(var(--u)*5)}
.kcadre{grid-column:1;grid-row:1/6;margin-top:0;min-height:0}
.kcorps>:not(.kcadre){grid-column:2}
.kst{margin-top:calc(var(--u)*10)}
.kband{padding-top:calc(var(--u)*5);padding-bottom:calc(env(safe-area-inset-bottom) + var(--u)*5)}
.kmini{height:calc(var(--u)*38)}}
`;document.head.appendChild(style);

/* la partie de l'image vraiment peinte, en unités du poisson */
const cadres=new Map();
function cadre(id){let r=cadres.get(id);if(r)return r;const d=image(id,1).getContext('2d').getImageData(0,0,280,200).data;let x0=280,y0=200,x1=0,y1=0;
 for(let y=0;y<200;y+=2)for(let x=0;x<280;x+=2)if(d[(y*280+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 r=[Math.max(0,x0-3),Math.max(0,y0-3),Math.min(280,x1+5),Math.min(200,y1+5)];cadres.set(id,r);return r}
/* les grands poissons remplissent la case, les petits un peu moins */
function peindre(c,id,W,H,k,petit){const[x0,y0,x1,y1]=cadre(id),z=Math.min(W/(x1-x0),H/(y1-y0),W/petit),w=(x1-x0)*z,h=(y1-y0)*z;
 c.width=W;c.height=H;const q=c.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(image(id,k),x0*k,y0*k,(x1-x0)*k,(y1-y0)*k,(W-w)/2,(H-h)/2,w,h)}

let carnet={},fermeApres=null,niveau=0,atlas=null,planche=null,courant=0,liste=[],guet=null,file=[],enCours=false,grand=null;
const vu=i=>!!(carnet[i]&&carnet[i][0]>0);
const vues=()=>ORDRE.filter(vu).length;
const euros=n=>n.toLocaleString('fr-FR')+' €';
/* les petites images se peignent par tranches, seulement quand on s'en approche */
function pomper(){const t=performance.now();while(file.length&&performance.now()-t<24){const c=file.shift();if(c.isConnected)peindre(c,+c.dataset.p,360,180,1.5,176)}
 if(file.length)setTimeout(pomper,16);else enCours=false}
function surveiller(racine,els){const o=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){o.unobserve(e.target);file.push(e.target)}if(file.length&&!enCours){enCours=true;setTimeout(pomper,0)}},{root:racine,rootMargin:'300px'});els.forEach(c=>o.observe(c));return o}
const RETOUR='<button type="button" class="rond" data-k="retour" aria-label="Retour"><svg class="i" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>';

const caseAtlas=i=>{const a=carnet[i],v=vu(i);return`<button type="button" class="kf r${E[i].rar} ${v?'':'non'}" data-k="voir" data-i="${i}"><canvas data-p="${i}" width="360" height="180"></canvas><b>${v?E[i].n.split(',')[0]:'Inconnu'}</b><small>${v?a[1]+' cm · ×'+a[0]:RARETES[E[i].rar]}</small><u></u></button>`};
const bloc=(titre,ids,compte)=>`<div class="klib">${titre}<i></i><em>${compte}</em></div><div class="kg">${ids.map(caseAtlas).join('')}</div>`;
function monterAtlas(){atlas=document.createElement('div');atlas.id='atlas';const sur=SURPRISES.filter(vu),n=vues();
 atlas.innerHTML=`<div class="ktete">${RETOUR}<h2>${TITRE}</h2><span class="comp">${n} / ${ORDRE.length}</span></div><div class="kjauge"><i style="width:${n/ORDRE.length*100}%"></i></div><div class="kfil"><div class="kmer">${ZONES.map(([z,t])=>{const ids=ORDRE.filter(i=>E[i].zone===z);return bloc(t,ids,ids.filter(vu).length+' / '+ids.length)}).join('')}${sur.length?bloc('Les surprises',sur,sur.length):''}</div></div>`;
 document.body.appendChild(atlas);atlas.addEventListener('click',clic);guet=surveiller(atlas.querySelector('.kfil'),atlas.querySelectorAll('canvas'))}

function monterPlanche(){planche=document.createElement('div');planche.id='planche';
 planche.innerHTML=`<div class="ktete">${RETOUR}<h2>Carnet</h2><span class="comp"></span></div><div class="kcorps"></div><div class="kband">${liste.map(i=>`<button type="button" class="kmini ${vu(i)?'':'non'}" data-k="aller" data-i="${i}" aria-label="${vu(i)?E[i].n.split(',')[0]:'Inconnu'}"><canvas data-p="${i}" width="360" height="180"></canvas></button>`).join('')}</div>`;
 document.body.appendChild(planche);planche.addEventListener('click',clic);
 let x0=null,y0=0;const corps=planche.querySelector('.kcorps');
 corps.addEventListener('pointerdown',e=>{x0=e.clientX;y0=e.clientY});
 corps.addEventListener('pointercancel',()=>x0=null);
 corps.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0,dy=e.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)voisin(dx<0?1:-1)});
 surveiller(planche.querySelector('.kband'),planche.querySelectorAll('.kmini canvas'))}
const voisin=s=>{const j=liste.indexOf(courant)+s;if(j>=0&&j<liste.length)remplir(liste[j])};
function remplir(id){courant=id;const e=E[id],a=carnet[id],v=vu(id),j=liste.indexOf(id),corps=planche.querySelector('.kcorps');
 const taille=j<ORDRE.length?'N° '+(j+1)+' / '+ORDRE.length:'Surprise';
 planche.querySelector('.comp').textContent=vues()+' / '+ORDRE.length;planche.querySelector('h2').textContent=taille;
 corps.className='kcorps '+(v?'':'non');corps.scrollTop=0;
 corps.innerHTML=`<div class="knom"><h3>${v?e.n.split(',')[0]:'Inconnu'}</h3><div class="lat">${v?LATIN[id]||e.lat||'':'Pas encore remonté'}</div><div class="krar r${e.rar}">${RARETES[e.rar]}</div></div>
 <div class="kcadre"><div class="kvue"><canvas></canvas></div><div class="kcote">${v?a[1]+' cm · record':'? cm'}</div></div>
 <div class="kst"><div><b>${v?a[0]:'—'}</b><small>Prises</small></div><div><b>${v?pese(id,a[1]):'—'}</b><small>Poids record</small></div><div><b>${v&&a[3]?euros(a[3]):'—'}</b><small>Meilleur prix</small></div><div><b>${v&&a[2]?new Date(a[2]).toLocaleDateString('fr-FR',{day:'2-digit',month:'2-digit'}):'—'}</b><small>1re prise</small></div></div>
 <p class="kmot">${v?e.mot:'Lance ta ligne '+({surf:'près de la surface',mi:'entre deux eaux',fond:'tout au fond'}[e.zone])+'.'}</p>
 <div class="khab">${ZONES.map(([z,t])=>`<span class="${z===e.zone?'ici':''}">${t}</span>`).join('')}</div>`;
 planche.querySelectorAll('.kmini').forEach(m=>{const ici=+m.dataset.i===id;m.classList.toggle('ici',ici);if(ici){const b=m.parentNode;b.scrollLeft=m.offsetLeft-b.clientWidth/2+m.offsetWidth/2}});
 dessiner()}
/* la grande image : à la taille exacte du cadre ; on jette la précédente pour ne pas remplir la mémoire */
function dessiner(){const c=planche&&planche.querySelector('.kvue canvas');if(!c)return;const id=courant;
 requestAnimationFrame(()=>{if(!c.isConnected||id!==courant)return;const D=Math.min(2.5,devicePixelRatio||1),W=Math.round(c.clientWidth*D),H=Math.round(c.clientHeight*D);if(!W||!H)return;
  const k=Math.max(1.5,Math.min(3.5,Math.ceil(Math.min(W,H*2)/200*2)/2));if(grand&&(grand[0]!==id||grand[1]!==k)&&grand[1]>1.5)oublie(grand[0],grand[1]);grand=[id,k];peindre(c,id,W,H,k,170)})}
addEventListener('resize',()=>{if(planche)setTimeout(dessiner,120)});

/* le bouton retour du téléphone referme la fiche, puis le carnet */
function clic(ev){const b=ev.target.closest('[data-k]');if(!b)return;const k=b.dataset.k;
 if(k==='retour'){if(history.state&&history.state.kn===niveau)history.back();else reculer()}
 else if(k==='voir'){const i=+b.dataset.i;if(niveau!==1)return;liste=ORDRE.concat(SURPRISES.filter(vu));niveau=2;history.pushState({kn:2},'');monterPlanche();remplir(i)}
 else if(k==='aller')remplir(+b.dataset.i)}
function reculer(){if(niveau===2){niveau=1;planche.remove();planche=null}
 else if(niveau===1){niveau=0;guet.disconnect();file=[];atlas.remove();atlas=null;const f=fermeApres;fermeApres=null;if(f)f()}}
addEventListener('popstate',()=>{const n=history.state&&history.state.kn||0;while(niveau>n)reculer()});
function ouvrir(c,auFermer,lieu){if(niveau)return;const cal=lieu==='calanques';ORDRE=cal?Poissons.CALANQUES:Poissons.ORDRE;TITRE=cal?'Les calanques':'Atlas de la rade';carnet=c;fermeApres=auFermer;niveau=1;history.pushState({kn:1},'');monterAtlas()}
window.CarnetPeche={ouvrir,pese,ouvert:()=>niveau};
})();
