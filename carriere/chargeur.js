/* Chargement de la carrière. Indépendant des moteurs : si ce fichier manque, les lieux s'ouvrent quand même.
   - sur la page d'un lieu (data-lieu) : télécharge tout en montrant l'avancement, puis lance le moteur
   - ailleurs : Chargeur.avance('vallon') télécharge en silence pour plus tard */
(()=>{
const LIEUX={"vallon":{"js":"jeu.js?v=23","image":"entree.webp","titre":"Vallon des Auffes","mots":["On ouvre le vallon","On amarre les bateaux","On allume les réverbères","Josette sort les chaises"],"f":[["jeu.js?v=23",822744,"e5b9b8445c"],["monde.json?v=2",55438,"4cdebee6b0"],["monde.bin.gz?v=2",8663851,"6c26a04769"],["perso/docker_hd.glb",1648944,"38ab95bf6e"],["perso/corps_n.webp",88126,"1dc513e1b7"],["perso/tete_n.webp",143626,"27ad020ee6"],["perso/v_tete_n.webp",130122,"7743d01eb6"],["perso/h_tete_n.webp",31188,"e21c26d593"],["perso/h_corps.webp",381494,"fa5154297c"],["perso/h_ombre.webp",11212,"6888791317"],["perso/h_carreaux.webp",114772,"4753c5d32a"],["perso/m_haut.webp",1992,"8506467de9"],["perso/m_bas.webp",414,"1f98fe84e3"],["perso/m_bottes.webp",1436,"dcc5f8cfc0"],["perso/m_mains.webp",660,"d60f54912d"],["perso/v_tete.webp",42110,"9d3b3b35ec"],["perso/v_barbe.webp",80626,"83e616899e"],["perso/h_barbe.webp",58574,"419ef5956a"],["perso/v_sourcils.webp",8004,"73108b0ed0"],["perso/h_sourcils.webp",8208,"ded2672122"],["perso/v_bonnet.webp",112882,"26406f8d3e"],["perso/v_oreille.webp",2940,"5d7d2bbdee"],["tex/eau_n.jpg",248813,"add9912b15"],["tex/metal.webp",308092,"cf6cd0667e"],["tex/feuilles.webp",437068,"d057200b5f"],["tex/enduit.jpg",165512,"4f9792a5b4"],["tex/enduit_n.jpg",262632,"dbc2c77b40"],["tex/pave.jpg",156473,"be0ad09d16"],["tex/pave_n.jpg",178664,"780df2f88d"],["tex/mur.jpg",179423,"fbcce3ba37"],["tex/mur_n.jpg",287539,"5cad50154e"],["tex/tuiles.jpg",202783,"a574ae555b"],["tex/tuiles_n.jpg",170853,"ec67930530"],["tex/roche.jpg",292758,"bd4c30f781"],["tex/roche_n.jpg",340403,"de6efced82"],["tex/bois.jpg",43592,"32504e8061"],["tex/bois_n.jpg",64908,"0641efa5c0"],["tex/filet.jpg",91807,"6c1f76f10a"],["tex/filet_n.jpg",66508,"e70b4b8379"]],"suite":["paie.js?v=3","entree.webp","perso/grutier.glb","perso/grutier_body.webp","perso/grutier_head.webp","perso/grutier_helmet.webp","perso/pecheur.glb","perso/pecheur_body.webp","perso/pecheur_head.webp","perso/pecheur_opacity.webp","perso/dame.glb","perso/dame_body.webp","perso/dame_head.webp","perso/dame_opacity.webp","perso/ancien.glb","perso/ancien_body.webp","perso/ancien_head.webp","perso/ancien_opacity.webp"]},"joliette":{"js":"joliette.js?v=29","image":"joliette.webp","titre":"La Joliette","mots":["On ouvre les grilles","On empile les conteneurs","Dédé enfile son gilet","Le ferry accoste"],"f":[["joliette.js?v=29",939697,"9aa298a1d6"],["joliette.json?v=13",132911,"0a531e4882"],["joliette.bin.gz?v=13",11983021,"cc0a193e26"],["perso/h_gilet.webp",19258,"577f97bbcb"],["tex/bitume.jpg",340838,"d8fdc64438"],["tex/bitume_n.jpg",382172,"1a437a62b3"],["tex/tole.jpg",40896,"b8cf35c46c"],["tex/tole_n.jpg",35467,"6b8c0bc743"],["tex/marques.webp",132024,"b35628653c"],["tex/traces.webp",118402,"0bb6d649d1"],["tex/taches.webp",48862,"5346261c52"],["perso/docker_hd.glb",1648944,"38ab95bf6e"],["perso/corps_n.webp",88126,"1dc513e1b7"],["perso/tete_n.webp",143626,"27ad020ee6"],["perso/v_tete_n.webp",130122,"7743d01eb6"],["perso/h_tete_n.webp",31188,"e21c26d593"],["perso/h_corps.webp",381494,"fa5154297c"],["perso/h_ombre.webp",11212,"6888791317"],["perso/h_carreaux.webp",114772,"4753c5d32a"],["perso/m_haut.webp",1992,"8506467de9"],["perso/m_bas.webp",414,"1f98fe84e3"],["perso/m_bottes.webp",1436,"dcc5f8cfc0"],["perso/m_mains.webp",660,"d60f54912d"],["perso/v_tete.webp",42110,"9d3b3b35ec"],["perso/v_barbe.webp",80626,"83e616899e"],["perso/h_barbe.webp",58574,"419ef5956a"],["perso/v_sourcils.webp",8004,"73108b0ed0"],["perso/h_sourcils.webp",8208,"ded2672122"],["perso/v_bonnet.webp",112882,"26406f8d3e"],["perso/v_oreille.webp",2940,"5d7d2bbdee"],["tex/eau_n.jpg",248813,"add9912b15"],["tex/metal.webp",308092,"cf6cd0667e"],["tex/feuilles.webp",437068,"d057200b5f"],["tex/enduit.jpg",165512,"4f9792a5b4"],["tex/enduit_n.jpg",262632,"dbc2c77b40"],["tex/pave.jpg",156473,"be0ad09d16"],["tex/pave_n.jpg",178664,"780df2f88d"],["tex/mur.jpg",179423,"fbcce3ba37"],["tex/mur_n.jpg",287539,"5cad50154e"],["tex/tuiles.jpg",202783,"a574ae555b"],["tex/tuiles_n.jpg",170853,"ec67930530"],["tex/roche.jpg",292758,"bd4c30f781"],["tex/roche_n.jpg",340403,"de6efced82"],["tex/bois.jpg",43592,"32504e8061"],["tex/bois_n.jpg",64908,"0641efa5c0"],["tex/filet.jpg",91807,"6c1f76f10a"],["tex/filet_n.jpg",66508,"e70b4b8379"]],"suite":["paie.js?v=3","joliette.webp","poste-verrous.webp","poste-saisie.webp","poste-roro.webp","poste-portique.webp","perso/dede.glb","perso/dede_body.webp","perso/dede_head.webp","perso/dede_helmet.webp","perso/idriss.glb","perso/idriss_body.webp","perso/idriss_head.webp","perso/idriss_helmet.webp","perso/nadia.glb","perso/nadia_body.webp","perso/nadia_head.webp","perso/nadia_helmet.webp","perso/grutier.glb","perso/grutier_body.webp","perso/grutier_head.webp","perso/grutier_helmet.webp","perso/idriss_tools.webp","perso/dede-l.glb","perso/idriss-l.glb","perso/grutier-l.glb"]}};
const moi=document.currentScript,BASE=new URL('.',moi.src).href,lieu=moi.dataset.lieu,CACHE='bd-carriere';
const coffre=()=>'caches'in window?caches.open(CACHE).catch(()=>null):Promise.resolve(null);
const range=async(c,u,b)=>{try{const p=u.split('?')[0];for(const k of await c.keys())if(k.url.split('?')[0]===p&&k.url!==u)await c.delete(k);await c.put(u,new Response(b))}catch(e){}};
/* un fichier, octet par octet ; relancé s'il ne vient plus */
async function prend(f,vu,h,opt){/* h = empreinte du contenu : l'adresse change dès que le fichier change, donc jamais de vieille version */const u=BASE+(h?f.split('?')[0]+'?h='+h:f),c=h?await coffre():null;
  if(c){const r=await c.match(u).catch(()=>null);if(r){const b=await r.blob();if(b.size){vu(1);return b}}}
  for(let essai=0;;essai++){const ab=new AbortController();let garde=0;const veille=()=>{clearTimeout(garde);garde=setTimeout(()=>ab.abort(),20000)};veille();
    try{const r=await fetch(u,{signal:ab.signal,...opt});if(!r.ok)throw new Error(r.status+' '+f);const bouts=[];let n=0;
      if(r.body&&r.body.getReader){const l=r.body.getReader();for(;;){const{done,value}=await l.read();if(done)break;bouts.push(value);n+=value.length;veille();vu(n)}}else bouts.push(await r.arrayBuffer());
      clearTimeout(garde);const b=new Blob(bouts,{type:r.headers.get('content-type')||''});vu(1/0);if(c)range(c,u,b);return b}
    catch(e){clearTimeout(garde);vu(0);if(essai>=3)throw e;await new Promise(k=>setTimeout(k,700*(essai+1)))}}}

/* le temps qu'il fait à Marseille (données Open-Meteo, CC BY 4.0) ; sans réponse, le jeu invente un temps plausible */
try{const v=JSON.parse(localStorage.getItem('bd_meteo')||'null');if(!v||Date.now()-v.t>18e5){const a=new AbortController();setTimeout(()=>a.abort(),6000);fetch('https://api.open-meteo.com/v1/forecast?latitude=43.30&longitude=5.37&current=wind_speed_10m,wind_direction_10m,cloud_cover',{signal:a.signal}).then(r=>r.json()).then(j=>{const c=j.current;if(c&&isFinite(c.wind_speed_10m))localStorage.setItem('bd_meteo',JSON.stringify({t:Date.now(),vent:c.wind_speed_10m,dir:c.wind_direction_10m,nuages:c.cloud_cover}))}).catch(()=>{})}}catch(e){}

/* ---- à l'avance, sans gêner la page ouverte ---- */
let lance={};
async function avance(nom){const L=LIEUX[nom],n=navigator.connection;if(!L||lance[nom]||n&&(n.saveData||/(^|-)(2g|3g)$/.test(n.effectiveType||'')))return;lance[nom]=1;
  const file=[...L.f,...L.suite.map(x=>[x])];const suis=async()=>{while(file.length){try{const x=file.shift();await prend(x[0],()=>{},x[2],{priority:'low'})}catch(e){return}}};await Promise.all([suis(),suis()])}
window.Chargeur={avance};
if(!lieu)return;

/* ---- l'écran d'attente ---- */
const L=LIEUX[lieu],voile=document.getElementById('voile'),blobs={};
const st=document.createElement('style');st.textContent=`#voile{overflow:hidden;background:#1b1512}
#voile .im{position:absolute;inset:-3%;background:inherit;background:url(${L.image}) center/cover;filter:brightness(.62) saturate(.9);animation:vz 26s ease-in-out infinite alternate;will-change:transform}
#voile .om{position:absolute;inset:0;background:linear-gradient(180deg,rgba(24,15,10,.5),rgba(24,15,10,.12) 34%,rgba(24,15,10,.25) 55%,rgba(24,15,10,.88))}
#voile .ti{position:absolute;left:22px;right:22px;top:21%;text-align:center;font:700 clamp(34px,11.2vw,50px)/1.08 Oswald,sans-serif;text-wrap:balance;text-shadow:0 2px 18px rgba(30,14,6,.7)}
#voile .ba{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 44px);transform:translateX(-50%);width:min(420px,calc(100% - 56px))}
#voile .li{display:flex;justify-content:space-between;align-items:flex-end;gap:14px;margin-bottom:10px;text-shadow:0 1px 8px rgba(20,10,4,.8)}
#voile .li span{font:600 15px/1.3 Inter,sans-serif;color:#fff6e8}#voile .li b{font:700 24px/1 Oswald,sans-serif;color:#ffe2a8;font-variant-numeric:tabular-nums}
#voile .ra{position:relative;height:8px;border-radius:4px;background:rgba(255,246,228,.28);overflow:hidden}
#voile .ra i{position:absolute;inset:0;border-radius:4px;background:#ffc24a;transform:scaleX(0);transform-origin:0 50%;transition:transform .35s ease-out}
#voile .ra u{position:absolute;top:0;bottom:0;left:0;width:34%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.75),transparent);animation:vr 1.5s linear infinite;will-change:transform}
#voile .av{margin-top:12px;min-height:44px;font:400 14px/1.4 Inter,sans-serif;color:#ffe2c0;display:flex;align-items:center;justify-content:space-between;gap:12px;visibility:hidden}#voile .av.on{visibility:visible}
#voile .av button{pointer-events:auto;flex:none;height:44px;padding:0 20px;border-radius:22px;background:#fff3dc;color:#2a1a12;font:700 15px Oswald,sans-serif}
#emb,#sous{visibility:hidden}
@keyframes vz{from{transform:scale(1)}to{transform:scale(1.09)}}@keyframes vr{from{transform:translateX(-110%)}to{transform:translateX(400%)}}
@media(orientation:landscape){#voile .ti{top:14%}#voile .ba{bottom:calc(env(safe-area-inset-bottom) + 12px)}}
@media(prefers-reduced-motion:reduce){#voile .im{animation:none}}`;document.head.append(st);
voile.innerHTML=`<div class="im"></div><div class="om"></div><div class="ti">${L.titre}</div><div class="ba"><div class="li"><span></span><b>0 %</b></div><div class="ra"><i></i><u></u></div><div class="av"><p></p><button hidden>Réessayer</button></div></div>`;
const q=s=>voile.querySelector(s),mot=q('.li span'),pc=q('.li b'),rail=q('.ra i'),av=q('.av'),bt=q('.av button');bt.onclick=()=>location.reload();
let bouge=performance.now(),fini=false,phase=0,haut=0;
const dit=(t,b)=>{av.querySelector('p').textContent=t||'';av.className=t?'av on':'av';bt.hidden=!b};
const montre=v=>{v=Math.max(haut,v);if(v>haut){haut=v;bouge=performance.now();if(!phase)dit('')}rail.style.transform=`scaleX(${v})`;pc.textContent=Math.floor(v*100)+' %'};
mot.textContent=L.mots[0];
{const h=document.getElementById('hub');if(h)h.onclick=()=>{location.href='../hub.html'}}
const tour=setInterval(()=>{if(fini)return clearInterval(tour);const s=(performance.now()-bouge)/1000;
  if(phase){if(s>25)dit('C’est plus long que prévu sur ce téléphone.',1)}else if(s>14)dit(navigator.onLine===false?'Tu n’as plus de réseau.':'La connexion ne répond plus.',1);else if(s>6)dit(navigator.onLine===false?'Tu n’as plus de réseau.':'Connexion lente, ça continue.')},500);
const souffle=()=>new Promise(r=>{let f=0;const k=()=>{if(!f){f=1;r()}};requestAnimationFrame(()=>setTimeout(k,0));setTimeout(k,120)});
window.__charge={
  lire:async f=>new Response(await(blobs[f]||fetch(f).then(r=>r.blob()))),
  url:u=>{const f=u.replace(BASE,'').replace(/^\.\//,'');return blobs[f]?(blobs[f].u=blobs[f].u||URL.createObjectURL(blobs[f])):u},
  etape:(t,v)=>{mot.textContent=t;montre(v);return souffle()},
  /* le premier rendu bloque le téléphone un moment : la barre glisse toute seule pendant ce temps */
  dernier:t=>{mot.textContent=t;haut=.99;bouge=performance.now();pc.textContent='99 %';rail.style.transition='transform 5s cubic-bezier(.1,.6,.3,1)';rail.style.transform='scaleX(.99)';return souffle()},
  fini:()=>{fini=true;pc.textContent='100 %';rail.style.transition='transform .2s';rail.style.transform='scaleX(1)';for(const f in blobs){if(blobs[f].u)setTimeout(u=>URL.revokeObjectURL(u),30000,blobs[f].u);delete blobs[f]}setTimeout(()=>{voile.remove();st.remove()},1200)},
  panne:()=>{fini=true;mot.textContent='Le port n’a pas pu s’ouvrir.';dit('Vérifie ta connexion, puis réessaie.',1)}};
(async()=>{const T=L.f.reduce((a,x)=>a+x[1],0),vus=L.f.map(()=>0),essentiel=/\.(js|json|bin\.gz|glb)(\?|$)/;
  const maj=()=>{const p=vus.reduce((a,b)=>a+b,0)/T;montre(p*.86);mot.textContent=L.mots[Math.min(L.mots.length-1,Math.floor(p*L.mots.length))]};
  await Promise.all(L.f.map(async([f,n,h],i)=>{try{blobs[f]=await prend(f,o=>{vus[i]=o===1?n:Math.min(n,o);maj()},h);vus[i]=n;maj()}catch(e){if(essentiel.test(f))throw e;vus[i]=n;maj()}}));
  phase=1;dit('');await window.__charge.etape('On ouvre le port',.88);
  if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
  const s=document.createElement('script');s.type='module';s.src=window.__charge.url(L.js);s.onerror=window.__charge.panne;document.body.append(s);
})().catch(e=>{console.error(e);window.__charge.panne()});
})();
