/* La criée : chaque prise passe en vente. Le prix monte, les acheteurs lâchent un à un, à toi d'adjuger à temps.
   jeu.criee = [[id du poisson, cm, prix de base], …] — rempli par la pêche au retour au port. */
(()=>{
let sb=null;try{sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98')}catch(e){}
const $=i=>document.getElementById(i),{E}=Poissons;
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const euros=n=>Math.round(n).toLocaleString('fr-FR')+' €';
const hasard=(a,b)=>a+Math.random()*(b-a);
const vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const ACHETEURS=[['La Table de Nine','#a83a2c'],['Bar des Docks','#22385a'],['Le Cabanon','#3c7a55'],['Chez Titin','#7a4a8a'],['La Mère Rose','#b06a1c']];

let jeu={},uid=null,envoi=Promise.resolve(),vente=null,etat='attente',rang=0,total=0,encaisse=0,confirme=0;
const lots=()=>Array.isArray(jeu.criee)?jeu.criee.filter(l=>Array.isArray(l)&&E[l[0]]):[];
function sauver(){jeu.maj=Date.now();if(!uid)return;try{localStorage.setItem('bd_jeu_'+uid,JSON.stringify(jeu))}catch(e){}
 const d=JSON.parse(JSON.stringify(jeu));envoi=envoi.then(()=>sb.auth.updateUser({data:{jeu:d}})).catch(()=>{})}

/* ---------- le son ---------- */
let ac=null;const muet=lire('bd_muet')===true;
function note(f,d,v=.1,type='sine',dans=0){if(muet)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();const t=ac.currentTime+dans,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.value=f;a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v,t+.008);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
const SON={tic:q=>note(600+q*500,.05,.05,'triangle'),marteau(){note(150,.18,.3,'square');note(90,.25,.3,'sine',.02);note(1320,.12,.07,'square',.12);note(1760,.22,.07,'square',.18)},rate(){note(300,.2,.12);note(190,.35,.12,'sine',.16)}};

/* ---------- la glace, la caisse, le poisson ---------- */
let s=7;const al=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+al()*(b-a);
const lg=(g,x0,y0,x1,y1,...c)=>{const d=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
function bois(g,x,y,w,h,c1,c2,veine){g.fillStyle=lg(g,x,y,x,y+h,c1,c2);g.fillRect(x,y,w,h);for(let i=0;i<w*h/110;i++){const px=U(x,x+w),py=U(y,y+h);g.strokeStyle=al()<.5?veine:'rgba(255,225,180,.18)';g.lineWidth=U(.5,1.4);g.beginPath();g.moveTo(px,py);g.bezierCurveTo(px+10,py+U(-1,1),px+20,py+U(-1,1),Math.min(x+w,px+U(14,40)),py);g.stroke()}}
let caisseO=null;
function caisse(w,h,D){const cle=w+'|'+h+'|'+D;if(caisseO&&caisseO.cle===cle)return caisseO;const c=document.createElement('canvas');c.width=w*D;c.height=h*D;c.cle=cle;const g=c.getContext('2d');g.scale(D,D);s=7;
 g.beginPath();g.roundRect(0,0,w,h,11);g.save();g.clip();bois(g,0,0,w,h,'#c99a5e','#94622f','rgba(80,45,15,.35)');
 const x=11,y=11,W=w-22,H=h-22;g.beginPath();g.roundRect(x,y,W,H,8);g.clip();g.fillStyle=lg(g,0,y,0,y+H,'#dff1f6','#a9cfdc');g.fillRect(x,y,W,H);
 for(let i=0;i<W*H/34;i++){const cx=U(x,x+W),cy=U(y,y+H),r=U(2.5,8),n=5+(al()*3|0);g.beginPath();for(let k=0;k<n;k++){const a=k/n*6.28+al(),q=r*U(.55,1.1);k?g.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q):g.moveTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}g.closePath();
  g.fillStyle=['#ffffff','#e8f7fb','#c4e2ec','#f4fdff','#b4d6e2'][al()*5|0];g.globalAlpha=U(.55,.95);g.fill();g.strokeStyle='#7fb0c4';g.globalAlpha=.25;g.lineWidth=.6;g.stroke();g.globalAlpha=1}
 g.strokeStyle='rgba(20,60,80,.35)';g.lineWidth=10;g.shadowColor='rgba(10,40,60,.45)';g.shadowBlur=14;g.strokeRect(x-5,y-5,W+10,H+10);g.restore();
 g.fillStyle='#4a3220';for(const[px,py]of[[6,6],[w-6,6],[6,h-6],[w-6,h-6]]){g.beginPath();g.arc(px,py,2.2,0,7);g.fill()}
 return caisseO=c}
const cadres=new Map();
function cadre(id,im){let r=cadres.get(id);if(r)return r;const d=im.getContext('2d').getImageData(0,0,im.width,im.height).data;let x0=im.width,y0=im.height,x1=0,y1=0;
 for(let y=0;y<im.height;y+=3)for(let x=0;x<im.width;x+=3)if(d[(y*im.width+x)*4+3]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 const k=im.width/280;r=[x0/k,y0/k,x1/k,y1/k];cadres.set(id,r);return r}
let montre=null,ancien=null;
function etal(id){montre=id;const c=$('etal').querySelector('canvas'),w=c.clientWidth,h=c.clientHeight,D=Math.min(2,devicePixelRatio||1);if(!w||!h)return;
 c.width=w*D;c.height=h*D;const g=c.getContext('2d');g.drawImage(caisse(w,h,D),0,0);if(id===null)return;
 const k=2.5;if(ancien!==null&&ancien!==id)Poissons.oublie(ancien,k);ancien=id;
 const im=Poissons.image(id,k),[x0,y0,x1,y1]=cadre(id,im),z=Math.min((w-44)/(x1-x0),(h-24)/(y1-y0)),W=(x1-x0)*z,H=(y1-y0)*z;
 g.save();g.scale(D,D);g.shadowColor='rgba(10,40,60,.5)';g.shadowBlur=16;g.shadowOffsetY=9;g.imageSmoothingQuality='high';
 g.drawImage(im,x0*k,y0*k,(x1-x0)*k,(y1-y0)*k,(w-W)/2,(h-H)/2,W,H);g.restore()}

/* ---------- la salle : les fenêtres sur le port, le plancher ---------- */
function salle(){const c=$('fond'),W=innerWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1);c.width=W*D;c.height=H*D;const g=c.getContext('2d');g.scale(D,D);s=11;
 g.fillStyle=lg(g,0,0,0,H,'#ece3cf','#d8ccb2');g.fillRect(0,0,W,H);
 const e=$('etal').getBoundingClientRect(),sol=Math.round(e.top+e.height*.62),haut=$('retour').getBoundingClientRect().bottom+14;
 const n=Math.max(3,Math.round(W/130)),pas=W/n,l=pas*.76;
 for(let i=0;i<n;i++){const x=i*pas+(pas-l)/2,arc=Math.min(l/2,(sol-haut)*.4),y=haut+arc;if(sol-haut<50)break;
  const forme=()=>{g.beginPath();g.moveTo(x,sol);g.lineTo(x,y);g.ellipse(x+l/2,y,l/2,arc,0,Math.PI,0);g.lineTo(x+l,sol)};
  g.save();forme();g.clip();const mer=sol-(sol-haut)*.3;g.fillStyle=lg(g,0,haut,0,mer,'#5fb4e2','#d8f2f4');g.fillRect(x,haut,l,mer-haut);g.fillStyle=lg(g,0,mer,0,sol,'#3fb0c4','#14688c');g.fillRect(x,mer,l,sol-mer);
  g.fillStyle='rgba(255,255,255,.55)';for(let k=0;k<40;k++)g.fillRect(U(x,x+l),U(mer+4,sol),U(4,14),1);
  for(let k=0;k<3;k++){const bx=x+U(6,l-14),by=U(mer-3,mer+20);g.fillStyle='#5a4632';g.fillRect(bx-1,by-U(30,52),1.4,44);g.fillStyle='#f4efe0';g.beginPath();g.moveTo(bx-13,by);g.lineTo(bx+14,by);g.lineTo(bx+8,by+7);g.lineTo(bx-9,by+7);g.fill()}
  g.restore();g.strokeStyle='#b8a580';g.lineWidth=6;forme();g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(x+l/2,y-arc);g.lineTo(x+l/2,sol);g.moveTo(x,y);g.lineTo(x+l,y);g.stroke()}
 bois(g,0,sol,W,H-sol,'#8a5a32','#4a2c16','rgba(40,20,5,.45)');g.fillStyle='#d9b36a';g.fillRect(0,sol-4,W,7)}

/* ---------- le cadran ---------- */
function cadran(){let t='';for(let i=0;i<60;i++){const a=i*6,l=i%5?5:12;t+=`<line x1="0" y1="-96" x2="0" y2="${-96+l}" stroke="${i%5?'#a89878':'#2a1a12'}" stroke-width="${i%5?1:2.4}" transform="rotate(${a})"/>`}
 $('cadran').innerHTML=`<svg viewBox="-120 -120 240 240"><defs><linearGradient id="or" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8e0a0"/><stop offset=".5" stop-color="#a87820"/><stop offset="1" stop-color="#f0cc78"/></linearGradient></defs>
 <circle r="117" fill="url(#or)"/><circle r="106" fill="#2a1a12"/><circle r="100" fill="#fffaf0"/>${t}
 <circle r="74" fill="none" stroke="rgba(20,40,58,.1)" stroke-width="7"/><circle id="arc" r="74" fill="none" stroke="#e99a45" stroke-width="7" stroke-linecap="round" pathLength="100" stroke-dasharray="0 100" transform="rotate(-90)"/>
 <line id="aiguille" x1="0" y1="-64" x2="0" y2="-97" stroke="#c4382c" stroke-width="3.4" stroke-linecap="round"/>
 <text id="t1" y="-30" text-anchor="middle" font-family="Oswald" font-weight="300" font-size="11" letter-spacing="2.4" fill="#76756b"></text>
 <text id="t2" y="15" text-anchor="middle" font-family="PF" font-weight="900" font-size="42" fill="#2a1a12"></text>
 <text id="t3" y="40" text-anchor="middle" font-family="Oswald" font-weight="300" font-size="11" letter-spacing="2.4" fill="#2f8a4c"></text></svg>`}
function afficher(haut,prix,bas,q,couleur='#2f8a4c'){$('t1').textContent=haut;const t=$('t2');t.textContent=prix;t.setAttribute('font-size',prix.length>8?30:prix.length>6?36:42);$('t3').textContent=bas;$('t3').setAttribute('fill',couleur);
 $('arc').setAttribute('stroke-dasharray',Math.max(0,Math.min(100,q*100))+' 100');$('aiguille').setAttribute('transform',`rotate(${q*360})`)}

/* ---------- les acheteurs ---------- */
function peindreAcheteurs(){const l=vente?vente.a:ACHETEURS.slice(0,3).map(([n,c])=>({n,c,mise:0,dit:'attend'}));
 $('acheteurs').innerHTML=l.map(a=>`<div class="a ${a.parti?'parti':a.doute?'doute':''} ${vente&&vente.mene===a?'mene':''}"><i style="background:${a.c}">${a.n.replace(/^(La |Le |Chez |Bar des )(Table de )?(Mère )?/,'')[0]}</i><b>${a.n}</b><em>${a.dit}</em><u>${a.mise?euros(a.mise):''}</u></div>`).join('')}

/* ---------- la vente ---------- */
/* trois acheteurs, chacun avec sa limite secrète ; certains hésitent avant de lâcher, certains font semblant */
function preparer(lot){const v=lot[2],noms=ACHETEURS.slice().sort(()=>Math.random()-.5).slice(0,3);
 const a=noms.map(([n,c])=>{const lim=v*hasard(.72,1.6),r=Math.random();return{n,c,lim,mise:0,dit:'prêt',doute:false,parti:false,hes:r<.2?Infinity:lim*hasard(.82,.97),bluff:Math.random()<.25?lim*hasard(.45,.65):0}});
 if(Math.max(...a.map(x=>x.lim))<v*1.05){const x=a[Math.random()*3|0];x.lim=v*hasard(1.05,1.4);x.hes=x.lim*.9}
 /* même pour une petite prise, on laisse le temps d'au moins trois mises */
 const prix=Math.max(1,Math.round(v*.6)),pas=Math.max(1,Math.round(v*.045)),top=a.reduce((m,x)=>x.lim>m.lim?x:m);if(top.lim<prix+pas*3){top.lim=prix+pas*3;top.hes=prix+pas*2}
 return{lot,v,a,prix,pas,mene:null,t:0,n:0}}
function monter(){const c=vente;c.n++;c.prix+=c.pas;
 for(const a of c.a){if(a.parti)continue;
  if(a.lim<c.prix){a.parti=true;a.doute=false;a.dit='abandonne';continue}
  const bluffe=a.bluff&&c.prix>=a.bluff&&c.prix<a.bluff+c.pas*3;a.doute=bluffe||c.prix>=a.hes;a.dit=a.doute?'hésite…':'suit'}
 const la=c.a.filter(a=>!a.parti);
 if(!la.length){invendu();return}
 const autres=la.filter(a=>a!==c.mene&&!a.doute),m=autres.length?autres[Math.random()*autres.length|0]:la[Math.random()*la.length|0];
 c.mene=m;m.mise=c.prix;if(!m.doute)m.dit='mise';
 SON.tic(Math.min(1,c.prix/c.v/1.6));peindreAcheteurs();
 afficher('LOT '+rang+' SUR '+total,euros(c.prix),'▲ ÇA MONTE',c.prix/c.v/1.8);
 $('go').textContent='Adjugé ! · '+euros(c.prix)}
function commencer(){const l=lots();if(!l.length){fin();return}
 rang++;vente=preparer(l[0]);etat='vente';$('tampon')&&$('tampon').remove();montrerLot(l[0]);
 vente.mene=null;peindreAcheteurs();afficher('LOT '+rang+' SUR '+total,euros(vente.prix),'MISE À PRIX',vente.prix/vente.v/1.8);
 $('go').className='btn adj';$('go').textContent='Adjugé ! · '+euros(vente.prix);$('tout').classList.add('vide');vente.debut=performance.now();vente.t=-.5}
function montrerLot([id,cm]){const e=E[id];$('nom').textContent=e.n.split(',')[0]+' · '+cm+' cm';etal(id)}
function retirer(prix){jeu.criee=lots().slice(1);jeu.sous=Math.round((jeu.sous||0)+prix);encaisse+=prix;sauver();$('sous').textContent=Math.round(jeu.sous).toLocaleString('fr-FR')}
function tamponner(titre,sous){$('tampon')&&$('tampon').remove();const d=document.createElement('div');d.id='tampon';d.innerHTML=`<b>${titre}</b><span>${sous}</span>`;$('etal').appendChild(d)}
function apres(){etat='apres';const reste=lots().length;$('go').className='btn';$('go').textContent=reste?'Lot suivant ›':'Voir le total ›';majTout()}
function adjuger(){const c=vente;if(etat!=='vente'||performance.now()-c.debut<700)return;
 const a=c.mene||c.a[0],p=c.prix,q=p/c.v;SON.marteau();vibre([50,40,90]);retirer(p);
 for(const x of c.a)if(x!==a){x.dit=x.parti?'abandonne':'raté';x.parti=true}a.dit='remporte';a.mise=p;a.doute=false;c.mene=a;peindreAcheteurs();
 tamponner('Adjugé !',euros(p)+' · '+a.n);
 afficher(q>=1.3?'COUP DE MAÎTRE':q>=1?'BELLE VENTE':'PETIT PRIX',euros(p),(p>=c.v?'+':'−')+euros(Math.abs(p-c.v))+' SUR LA BASE',q/1.8,p>=c.v?'#2f8a4c':'#c4501c');apres()}
function invendu(){const c=vente,p=Math.max(1,Math.round(c.v*.5));SON.rate();vibre(200);retirer(p);c.mene=null;peindreAcheteurs();
 tamponner('Invendu','Le grossiste reprend : '+euros(p));afficher('TROP GOURMAND',euros(p),'PLUS D’ACHETEUR',0,'#c4501c');apres()}
function majTout(){const l=lots(),b=$('tout');confirme=0;const somme=l.reduce((a,x)=>a+x[2],0);b.classList.toggle('vide',!l.length);b.textContent=l.length?'Vendre '+(l.length>1?'les '+l.length+' lots':'le lot')+' sans enchère · '+euros(somme):'—'}
function toutVendre(){const l=lots();if(!l.length||etat==='vente')return;
 if(!confirme){confirme=Date.now();$('tout').textContent='Touche encore pour confirmer';setTimeout(()=>{if(confirme&&Date.now()-confirme>2900)majTout()},3000);return}
 if(Date.now()-confirme<350)return;
 const somme=l.reduce((a,x)=>a+x[2],0);jeu.criee=[];jeu.sous=Math.round((jeu.sous||0)+somme);encaisse+=somme;sauver();$('sous').textContent=Math.round(jeu.sous).toLocaleString('fr-FR');SON.marteau();fin()}
function fin(){etat='fin';vente=null;$('tampon')&&$('tampon').remove();etal(null);
 const rien=!encaisse;$('nom').textContent=rien?'Rien à vendre':'Vente terminée';
 if(!rien)tamponner('+'+euros(encaisse),'dans ta bourse');else tamponner('La glace attend','Rapporte du poisson');
 peindreAcheteurs();afficher('LA CRIÉE',rien?'0 €':euros(encaisse),rien?'PAS DE LOT':'ENCAISSÉ',rien?0:1,'#76756b');
 $('go').hidden=true;$('pecher').hidden=false;$('tout').classList.add('vide')}
function repos(){const l=lots();if(!l.length){fin();return}
 etat='attente';montrerLot(l[0]);peindreAcheteurs();afficher(l.length+(l.length>1?' LOTS':' LOT'),euros(l.reduce((a,x)=>a+x[2],0)),'PRIX DE BASE',0,'#76756b');majTout()}

$('go').addEventListener('click',()=>{if(etat==='vente')adjuger();else if(etat==='attente'||etat==='apres')commencer()});
$('tout').addEventListener('click',toutVendre);
/* on laisse partir l'enregistrement avant de changer de page */
for(const id of['retour','pecher'])$(id).addEventListener('click',e=>{e.preventDefault();const u=e.currentTarget.href;$('voile').textContent='';$('voile').classList.remove('ouvert');Promise.race([envoi,new Promise(o=>setTimeout(o,2500))]).then(()=>location.href=u)});
addEventListener('contextmenu',e=>e.preventDefault());
let avant=0;
function boucle(ms){requestAnimationFrame(boucle);const dt=Math.min(.05,(ms-avant)/1000||0);avant=ms;
 if(etat!=='vente'||document.hidden)return;vente.t+=dt;
 /* les enchères s'accélèrent */
 if(vente.t>=Math.max(.3,.52-vente.n*.012)){vente.t=0;monter()}}
let attente=0;function disposer(){salle();etal(montre)}
addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(disposer,150)});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.Criee={etat:()=>({etat,vente,lots:lots(),sous:jeu.sous,encaisse})};

(async()=>{
 await Promise.all(['700 14px Oswald','300 14px Oswald','900 14px PF','italic 14px Gar'].map(f=>document.fonts.load(f).catch(()=>{})));
 if(!sb){$('voile').textContent='Pas de connexion, reviens au port.';$('voile').onclick=()=>location.href='menu-peche.html';return}
 const se=(await sb.auth.getSession()).data.session;if(!se){location.replace('index.html');return}
 uid=se.user.id;let meta=se.user.user_metadata||{};
 try{const u=await Promise.race([sb.auth.getUser(),new Promise(o=>setTimeout(()=>o(null),4000))]);if(u&&u.data&&u.data.user)meta=u.data.user.user_metadata||meta}catch(e){}
 jeu=Object.assign({},[meta.jeu,lire('bd_jeu_'+uid)].filter(Boolean).sort((a,b)=>(b.maj||0)-(a.maj||0))[0]);
 total=lots().length;$('sous').textContent=Math.round(jeu.sous||0).toLocaleString('fr-FR');
 cadran();peindreAcheteurs();disposer();repos();requestAnimationFrame(boucle);$('voile').classList.add('ouvert');
})().catch(e=>{console.error(e);$('voile').textContent='Connexion trop lente, réessaie.';$('voile').onclick=()=>location.reload()});
})();
