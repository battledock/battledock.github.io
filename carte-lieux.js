/* La carte des lieux de pêche. Le fond est une image peinte d'avance : assets/carte/monde.webp,
   qui couvre le monde de x -450 à 850 et de y -120 à 960 (1,6 pixel par unité). */
(()=>{
let sb=null;try{sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98')}catch(e){}
const $=id=>document.getElementById(id);
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
/* nom, x, y, description, nouveaux poissons, espèces à avoir pêchées, prix */
const LIEUX=[
 {id:'rade',n:'La Rade',x:170,y:520,d:'Le port, eaux calmes',nb:50,ouvert:'peche.html'},
 {id:'calanques',n:'Les Calanques',x:276,y:428,d:'Eaux claires, roches blanches',nb:20,esp:15,prix:1500},
 {id:'ile',n:'L’Île aux Mouettes',x:132,y:322,d:'Une tour oubliée, des mouettes partout',nb:20,esp:30,prix:6000},
 {id:'epave',n:'L’Épave',x:286,y:216,d:'Pêche de nuit sur un vieux cargo',nb:15,esp:45,prix:15000},
 {id:'large',n:'Le Grand Large',x:198,y:112,d:'Là où rôdent les géants',nb:20,esp:70,prix:50000}];
const BATEAU='<svg viewBox="0 0 24 24"><path d="M12 3v12l8 0zM10 6l-6 9h6zM3 17h18l-3 4H6z"/></svg>';
const CADENAS='<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
const nombre=n=>n.toLocaleString('fr-FR');
let sous=0,especes=0,choisi=LIEUX[1],s=1,ox=0,oy=0,bornes=null;

const points=LIEUX.map(l=>{const b=document.createElement('button');b.type='button';b.className='pt';b.dataset.id=l.id;b.setAttribute('aria-label',l.n);$('mer').appendChild(b);
 b.addEventListener('click',()=>{if(glisse)return;choisi=l;montrer();disposer()});return b});
function peindrePoints(){LIEUX.forEach((l,i)=>{const b=points[i];b.className='pt'+(l.ouvert?' ouvert':'')+(l===choisi?' ici':'');
 b.innerHTML=`<div><span>${l.ouvert?BATEAU:CADENAS}</span><b>${l.n}</b><small>${l.ouvert?Math.min(especes,50)+' / 50':l.esp+' espèces'}</small></div>`})}

const barre=(titre,v,max,unite)=>`<div><p><span>${titre}</span><b>${nombre(Math.min(v,max))} / ${nombre(max)}${unite}</b></p><u><i style="width:${Math.min(100,v/max*100)}%"></i></u></div>`;
function montrer(){const l=choisi,f=$('feuille');let bas;
 if(l.ouvert)bas=`<div class="cond une">${barre('Espèces pêchées',especes,50,'')}</div><a class="btn" href="${l.ouvert}">Pêcher ici ›</a>`;
 else{const me=l.esp-especes,ma=l.prix-sous;
  bas=`<div class="cond">${barre('Espèces',especes,l.esp,'')}${barre('Bourse',sous,l.prix,' €')}</div><div class="btn">${CADENAS}${me>0?'Encore '+me+' espèce'+(me>1?'s':''):ma>0?'Encore '+nombre(ma)+' €':'Bientôt ouvert'}</div>`}
 f.innerHTML=`<div class="haut"><img src="assets/carte/${l.id}.webp" alt=""><div><h2>${l.n}</h2><p>${l.d}<em>${l.nb} ${l.ouvert?'':'nouveaux '}poissons</em></p>${l.ouvert?'':'<div class="mys"><i>?</i><i>?</i><i>?</i><i>?</i></div>'}</div></div>${bas}`;
 peindrePoints()}

/* la carte se cale dans la place laissée libre ; si elle ne tient pas, on la fait glisser */
const borne=(v,a,b)=>a>b?(a+b)/2:Math.max(a,Math.min(b,v));
function disposer(recentrer){const W=innerWidth,H=innerHeight,f=$('feuille').getBoundingClientRect(),tete=document.querySelector('header').getBoundingClientRect(),cote=W>H&&H<=600;
 const x0=0,x1=cote?f.left:W,y0=cote?6:tete.bottom,y1=cote?H:f.top;
 /* peu de hauteur : des repères plus petits, pour que les lieux tiennent */
 const serre=y1-y0<400,bas=serre?36:60;$('mer').classList.toggle('serre',serre);
 s=Math.max(serre?.56:.74,Math.min(1.35,(x1-x0)/330,(y1-y0-(serre?70:100))/408));
 /* limites : les lieux restent atteignables, l'image couvre toujours l'écran */
 const axe=(d0,d1,m0,m1,M0,M1,T)=>{const a=d1-m1*s,b=d0-m0*s,mil=(d0+d1)/2-(m0+m1)/2*s;const lim=v=>borne(v,T-M1*s,-M0*s);return a>b?[lim(mil),lim(mil)]:[lim(a),lim(b)]};
 bornes={x:axe(x0,x1,60,375,-450,850,W),y:axe(y0+26,y1-bas,112,520,-120,960,H)};
 if(recentrer){ox=(x0+x1)/2-choisi.x*s;oy=(y0+y1)/2-choisi.y*s}
 /* le lieu choisi reste visible */
 ox=borne(ox,x0+76-choisi.x*s,x1-76-choisi.x*s);oy=borne(oy,y0+26-choisi.y*s,y1-bas-choisi.y*s);
 placer()}
function placer(){ox=borne(ox,bornes.x[0],bornes.x[1]);oy=borne(oy,bornes.y[0],bornes.y[1]);
 $('monde').style.transform=`translate(${ox-450*s}px,${oy-120*s}px) scale(${s/1.6})`;
 LIEUX.forEach((l,i)=>points[i].style.transform=`translate(${ox+l.x*s}px,${oy+l.y*s}px)`)}

let doigt=null,glisse=false;
$('mer').addEventListener('pointerdown',e=>{doigt={x:e.clientX,y:e.clientY,ox,oy,id:e.pointerId};glisse=false});
addEventListener('pointermove',e=>{if(!doigt||e.pointerId!==doigt.id)return;const dx=e.clientX-doigt.x,dy=e.clientY-doigt.y;if(!glisse&&Math.hypot(dx,dy)<8)return;glisse=true;ox=doigt.ox+dx;oy=doigt.oy+dy;placer()});
['pointerup','pointercancel'].forEach(t=>addEventListener(t,()=>{doigt=null;setTimeout(()=>glisse=false,0)}));
addEventListener('resize',()=>disposer(true));

(async()=>{
 const image=$('monde'),chargee=new Promise((ok,non)=>{image.onload=ok;image.onerror=non});image.src='assets/carte/monde.webp?v=1';
 if(!sb){$('voile').textContent='Pas de connexion, reviens au port.';$('voile').onclick=()=>location.href='hub.html';return}
 const se=(await sb.auth.getSession()).data.session;if(!se){location.replace('index.html');return}
 const uid=se.user.id;let meta=se.user.user_metadata||{};
 try{const u=await Promise.race([sb.auth.getUser(),new Promise(o=>setTimeout(()=>o(null),2500))]);if(u&&u.data&&u.data.user)meta=u.data.user.user_metadata||meta}catch(e){}
 const jeu=[meta.jeu,lire('bd_jeu_'+uid)].filter(Boolean).sort((a,b)=>(b.maj||0)-(a.maj||0))[0]||{};
 sous=Math.round(jeu.sous||0);
 /* les 50 poissons de la Rade : ni le poulpe (6), ni la botte (8), ni le coffre (16) */
 const pris=new Set();for(const c of[meta.carnet,lire('bd_carnet_'+uid)])for(const k in c||{})if(+k>=0&&+k<=52&&![6,8,16].includes(+k)&&c[k]&&c[k][0]>0)pris.add(+k);
 especes=pris.size;
 choisi=LIEUX.find(l=>!l.ouvert&&(especes<l.esp||sous<l.prix))||LIEUX[1];
 $('sous').textContent=nombre(sous);montrer();
 await Promise.all([chargee,...['700 14px Oswald','300 14px Oswald'].map(f=>document.fonts.load(f).catch(()=>{}))]);
 disposer(true);$('voile').classList.add('ouvert');
})().catch(e=>{console.error(e);$('voile').textContent='Connexion trop lente, réessaie.';$('voile').onclick=()=>location.reload()});
})();
