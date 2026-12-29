/* la pêche : viser, lancer, ferrer, se battre, puis rentrer avant le mistral. La partie (jeu) est celle du chantier et de la boutique. */
(function(){
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d');
/* le lieu : la Rade, ou les Calanques (peche.html?lieu=calanques) */
const LIEU=new URLSearchParams(location.search).get('lieu')==='calanques'?'calanques':'rade',CAL=LIEU==='calanques';
const {E,SURPRISES,RARETES,CALANQUES}=Poissons,ORDRE=CAL?CALANQUES:Poissons.ORDRE,NB_ESPECES=ORDRE.length,LEGENDE=CAL?72:9,Fond=CAL?DecorCalanques:Decor;
let sb=null;try{sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98')}catch(e){}
const DEF={sous:0,sac:[],canne:0,moulinet:0,appat:0,taille:0,mission:0,fait:0,maj:0},APPATS=10;
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const vibre=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const borne=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,hasard=(a,b)=>a+Math.random()*(b-a),parmi=l=>l[Math.floor(Math.random()*l.length)];
const euros=n=>Math.round(n).toLocaleString('fr-FR')+' €';

/* ---------- le son, fabriqué sur place ---------- */
let ac=null,muet=lire('bd_muet')===true,tampon=null;
function reveil(){if(muet)return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();tampon=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=tampon.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(ac.state==='suspended')ac.resume()}catch(e){ac=null}}
function note(f,d,{v=.12,type='sine',vers=0,dans=0}={}){if(muet||!ac)return;const t=ac.currentTime+dans,o=ac.createOscillator(),a=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(vers)o.frequency.exponentialRampToValueAtTime(vers,t+d);a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(v,t+.012);a.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(a).connect(ac.destination);o.start(t);o.stop(t+d+.02)}
function souffle(d,f,{v=.2,vers=0,dans=0,q=1}={}){if(muet||!ac)return;const t=ac.currentTime+dans,s=ac.createBufferSource(),fi=ac.createBiquadFilter(),a=ac.createGain();s.buffer=tampon;fi.type='bandpass';fi.Q.value=q;fi.frequency.setValueAtTime(f,t);if(vers)fi.frequency.exponentialRampToValueAtTime(vers,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(fi).connect(a).connect(ac.destination);s.start(t);s.stop(t+d)}
const SON={lancer(){souffle(.35,700,{vers:2600,v:.14})},plouf(){souffle(.3,900,{vers:200,v:.35});note(300,.16,{vers:90,v:.12})},
 toc(){note(520,.07,{vers:300,v:.16,type:'triangle'})},mord(){note(660,.09,{type:'square',v:.09});note(990,.16,{type:'square',v:.09,dans:.09})},
 ferre(){note(180,.25,{vers:520,type:'sawtooth',v:.1});souffle(.2,1800,{v:.18})},clic(){note(1900,.018,{type:'square',v:.03})},
 alerte(){note(240,.12,{type:'sawtooth',v:.09})},bien(){note(700,.09,{v:.12});note(1050,.14,{v:.12,dans:.07})},
 casse(){note(900,.3,{vers:60,type:'sawtooth',v:.18});souffle(.12,3000,{v:.3})},perdu(){note(330,.18,{v:.12});note(220,.35,{v:.12,dans:.16})},
 gagne(n){[523,659,784,1047,1319].slice(0,3+n).forEach((f,i)=>note(f,.26,{v:.13,type:'triangle',dans:i*.09}))},
 piece(){note(1320,.07,{type:'square',v:.06});note(1760,.2,{type:'square',v:.06,dans:.06})},vent(){souffle(2.4,300,{vers:900,v:.5,q:.6});souffle(2,500,{vers:200,v:.35,dans:.3})}};
const HP='<svg class="i" viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/>';
const iconeSon=()=>$('son').innerHTML=HP+(muet?'<path d="M17 9l5 6M22 9l-5 6"/></svg>':'<path d="M17 8.500a5 5 0 0 1 0 7M19.500 6a9 9 0 0 1 0 12"/></svg>');
$('son').onclick=()=>{muet=!muet;ecrire('bd_muet',muet);iconeSon();reveil();SON.piece()};iconeSon();

/* ---------- la partie ---------- */
let jeu=Object.assign({},DEF),carnet={},uid=null,attenteEnvoi=0,envoi=Promise.resolve();
function fondre(b){if(!b||typeof b!=='object')return;for(const k in b){const n=b[k];if(!Array.isArray(n))continue;const a=carnet[k];carnet[k]=a?[Math.max(a[0],n[0]),Math.max(a[1],n[1]),a[2]&&n[2]?Math.min(a[2],n[2]):a[2]||n[2]||0,Math.max(a[3]||0,n[3]||0)]:n.slice(0,4)}}
function pousser(){clearTimeout(attenteEnvoi);attenteEnvoi=0;if(!uid||!sb)return envoi;const d=JSON.parse(JSON.stringify({jeu,carnet}));envoi=envoi.then(()=>sb.auth.updateUser({data:d})).catch(()=>{});return envoi}
function sauver(vite){jeu.maj=Date.now();if(!uid)return;ecrire('bd_jeu_'+uid,jeu);ecrire('bd_carnet_'+uid,carnet);clearTimeout(attenteEnvoi);if(vite)pousser();else attenteEnvoi=setTimeout(pousser,1500)}
/* le matériel équipé : 0 (rien) à 1 (le meilleur) */
const L=r=>{const p=jeu.materiel&&jeu.materiel.p,i=p&&p[r];return Number.isInteger(i)?borne((i+1)/10,0,1):0};
/* le gros équipement du chantier, monté à bord */
const AB=id=>{const e=jeu.bateau&&jeu.bateau.c&&jeu.bateau.c.equip;return Array.isArray(e)&&e.includes(id)};
/* les grands bateaux achetés au chantier */
const MOD=()=>{const m=jeu.bateau&&jeu.bateau.c&&jeu.bateau.c.modele;return['chalutier','goelette','yacht'].includes(m)?m:null};
const risque=n=>n<=4?0:Math.min(.6,(n-4)*.1)*(1-.6*L('moteurs'))*(AB('moteur')?.75:1)*(AB('cabine')?.6:1)*(MOD()==='chalutier'?.7:MOD()==='yacht'?.4:1);
function commande(){const [id,n]=parmi(CAL?[[53,3],[59,3],[60,3],[54,2],[67,2],[61,2],[62,2],[63,1],[68,1],[69,1],[70,1],[6,1]]:[[0,3],[17,3],[18,2],[10,2],[22,2],[21,2],[19,2],[1,2],[11,2],[2,2],[3,2],[24,2],[31,1],[28,1],[4,1],[5,1],[6,1]]);return{id,n,fait:0,prime:Math.round(E[id].prix*n*2.2/10)*10+20}}
/* au port, les poissons partent à la criée ; l'argent des primes et des trésors va dans la bourse.
   Au-delà de trente lots, les plus anciens sont vendus au prix de base. */
function debarquer(s){const lots=(s.p||[]).map(p=>[p[0],p[1],p[2]]),poisson=lots.reduce((a,l)=>a+l[2],0);let direct=Math.max(0,Math.round((s.g||0)-poisson));
 const stock=(Array.isArray(jeu.criee)?jeu.criee:[]).concat(lots);while(stock.length>30)direct+=stock.shift()[2];
 jeu.criee=stock;jeu.sous=Math.round((jeu.sous||0)+direct);jeu.sortie=null;return{direct,poisson,n:lots.length,stock:stock.length}}
function sortie(){let s=jeu.sortie;
 /* une sortie laissée ouverte sur l'autre lieu : sa glacière est débarquée */
 if(s&&(s.lieu||'rade')!==LIEU){debarquer(s);s=null}
 if(!s||s.v!==1||!(s.ap>=0)){s=jeu.sortie={v:1,lieu:LIEU,ap:APPATS+(AB('appats')?3:0)+(MOD()==='chalutier'?5:0),g:0,p:[],s:0,n:0,cmd:commande()}}return s}

/* ---------- le bateau : le même qu'au chantier ---------- */
const TEINTES={ecume:'#f1ede2',marine:'#22385a',brique:'#a83a2c',pinede:'#3c7a55',safran:'#e0b040',azur:'#2e7f9e',corail:'#d9694c',lavande:'#7a6a9a',encre:'#23242c',or:'#d9a84a',nacre:'#e6dcf2',carbone:'#2b2f36',orfin:'#e8b73c'};
const TOILES={pirate:'#2a2a30',soie:'#b23a52',doree:'#e3b84e',ecrue:'#f2e8d0',blanche:'#fbfaf5',tannee:'#a0442e',nuit:'#2c3f62',ocre:'#d9a24a'};
const BASE={coque:'ecume',bande:'marine',carene:'brique',dedans:'azur',liston:'or',frise:'aucune',dorure:'aucune',motif:'uni',toile:'ecrue',teinte:'azur',embleme:'aucun',marque:'aucune',marqueC:'or',nom:'LA MOUETTE',nomC:'marine',pont:[],fanion:'flamme',fanionC:'brique'};
function rendu(){const v=Object.assign({},BASE,jeu.bateau&&jeu.bateau.c),h=k=>TEINTES[v[k]]||TEINTES[BASE[k]];
 return{coque:h('coque'),bande:h('bande'),carene:h('carene'),dedans:h('dedans'),liston:h('liston'),frise:v.frise,dorure:v.dorure,motif:v.motif,toile:TOILES[v.toile]||TOILES.ecrue,equip:Array.isArray(v.equip)?v.equip:[],mer:true,modele:MOD(),teinte:h('teinte'),embleme:v.embleme,marque:v.marque,marqueC:h('marqueC'),nom:String(v.nom||BASE.nom).toUpperCase().slice(0,14),nomC:h('nomC'),pont:Array.isArray(v.pont)?v.pont.filter(i=>['lanterne','bouees','filet','caisses','casiers','rames'].includes(i)):[],fanion:v.fanion,fanionC:h('fanionC'),ferlee:!(v.motif!=='uni'||v.toile!=='ecrue'||v.embleme!=='aucun'),repare:false}}
const rien=document.createElement('canvas');rien.width=rien.height=1;
const CARENE=new Path2D('M28 399C96 427 240 431 358 390C356 434 330 466 290 478C220 489 150 489 106 481C62 470 36 442 28 399Z');
let coqueO=null;
function peindreBateau(){Quai.ox=0;Quai.k=bs*D;coqueO=rendu();Quai.bateau(coqueO);Quai.fond=Quai.devant=rien}

/* ---------- le marin ---------- */
let avatar=(lire('bd_avatar')||{}).v2||null,marin=null,mains=[[30,-330],[60,-360]],marinPret=false;
const PIED=[280,444];
function peindreMarin(){Pecheur.pret().then(()=>{const s=Math.max(.2,bs*.25*D);marin=Pecheur.etapes({type:'creer',choix:Pecheur.normal(avatar||{}),s,lum:'jour',seul:true,vite:true})[0].faire();
 mains=[0,1].map(i=>{const{m,b}=Pecheur.MAIN[i];return[m[0]+Math.sin(b)*13,m[1]+Math.cos(b)*13]});marinPret=true})}

/* ---------- la mise en page ---------- */
let W=0,H=0,D=1,U=1,couche=false,HZ=0,WL=0,SOL=0,bs=1,bx=0,sc=1,decor=null;
function disposer(){
 W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);couche=matchMedia('(orientation:landscape) and (max-height:600px)').matches;
 U=couche?Math.max(.6,Math.min(W*.00118,H*.00262)):Math.max(.75,Math.min(W*.002564,H*.001389));
 cv.width=Math.round(W*D);cv.height=Math.round(H*D);cv.style.width=W+'px';cv.style.height=H+'px';
 const haut=$('rang2').getBoundingClientRect().bottom||100*U;
 WL=Math.round(couche?H*.52:H*.43);
 bs=Math.max(.3,Math.min(W*(couche?.4:.77)/349,(WL-(couche?haut*.5:haut*.62))/280));
 bx=(couche?14:4)-17*bs;
 HZ=Math.round(WL-borne(WL*.36,44,140*Math.max(1,U)));
 SOL=Math.round(H-Math.max(couche?54:128*U,(H-WL)*.2));
 sc=borne(Math.min(W,H*.56)/397,.68,1.5)*(couche?.92:1);
 window.FOND3D=Fonds3D.dispo();decor=Fond.peindre(W,H,D,HZ,WL,SOL);if(window.FOND3D)decor=Object.assign({},decor,{bas:Fonds3D.composer(decor.bas,W,H,D,WL,SOL,CAL)});peindreBateau();peindreMarin();
 const n=Math.round(borne(W*(SOL-WL)/17000,5,9));while(banc.length<n)banc.push(naitre(null,true));banc.length=n;
 for(const f of banc){f.y=borne(f.y,WL+28,SOL-8);f.x=borne(f.x,-80,W+80)}
}

/* ---------- les poissons qui nagent ---------- */
const banc=[];
const ZONES={surf:[.06,.3],mi:[.32,.64],fond:[.7,.97]};
const profondeur=z=>WL+24+(SOL-WL-24)*hasard(...ZONES[z]);
const zoneDe=y=>{const q=(y-WL-24)/(SOL-WL-24);return q<.31?'surf':q<.68?'mi':'fond'};
function tirer(zone,boost=1){
 const leg=jeu.pris>=8&&Math.random()<.012*boost*(zone==='fond'?2.5:0);if(leg)return LEGENDE;
 const l=ORDRE.concat(SURPRISES,16).filter(i=>E[i].w&&(!zone||E[i].zone===zone));
 const p=l.map(i=>E[i].w*(E[i].rare||i===13||i===16?boost*(1+2*L('leurres'))*(AB('lamparo')?1.5:1):1));let n=Math.random()*p.reduce((a,b)=>a+b,0);
 for(let j=0;j<l.length;j++)if((n-=p[j])<0)return l[j];return l[0]}
const longueur=(id,cm)=>(34+Math.sqrt(cm)*7.4)*sc*(id===8?.8:id===16?.75:1);
function creerPoisson(id,boost=1){const e=E[id],q=Math.pow(Math.random(),1.7/(1+(boost-1)*.5)),cm=Math.round(mix(e.cm[0],e.cm[1],q));
 return{id,q,cm,or:!e.hors&&id!==8&&!e.legende&&Math.random()<.035*boost*(1+L('leurres'))*(AB('sirene')?2:1),long:longueur(id,cm),t:hasard(0,9)}}
function naitre(zone,partout,boost){const f=creerPoisson(tirer(zone,boost),boost),sens=Math.random()<.5?1:-1;
 Object.assign(f,{sens,x:partout?hasard(0,W):sens>0?-f.long:W+f.long,y:profondeur(E[f.id].zone),vx:sens*hasard(14,34)*sc*(E[f.id].zone==='surf'?1.4:1),etat:'libre'});
 if(f.id===8||f.id===16){f.vx=0;f.sens=1;f.y=SOL-f.long*.2;f.x=hasard(W*.15,W*.85)}return f}
function nagerBanc(dt){for(let i=0;i<banc.length;i++){const f=banc[i];if(f.etat==='vient')continue;
  if(f.etat==='fuit'){f.x+=f.sens*260*sc*dt;f.y+=20*dt}else{f.x+=f.vx*dt;if(f.vx)f.y+=Math.sin(temps*.9+f.t)*5*dt}
  if(f.x<-f.long-30||f.x>W+f.long+30)banc[i]=naitre(null,false)}}

/* ---------- l'état du jeu ---------- */
let etat='quai',temps=0,vise=null,ligne=null,touche=null,combat=null,tient=false,geste=null,flottants=[],gouttes=[],bulles=[],mouettes=null,tempete=0,secoue=0,banner=null;
/* la consigne du bas ; en combat elle passe au-dessus de la jauge, puis s'efface */
let efface=0;
const hauteJauge=()=>96*Math.max(.82,Math.min(1.25,U));
const dire=t=>{const c=$('consigne'),duel=etat==='combat'||etat==='filet';if(c.textContent!==t)c.textContent=t;clearTimeout(efface);
 $('bas').style.bottom=duel?(hauteJauge()+(couche?14:22*U))+'px':'';if(etat==='combat'&&t)efface=setTimeout(()=>c.textContent='',2600)};
const crier=(txt,col='#fff',x=W/2,y=WL+(SOL-WL)*.2,taille=26,duree=1.1)=>flottants.push({txt,col,x,y,taille,t:0,duree});
function eclabousse(x,n,force=1){for(let i=0;i<n;i++){const a=hasard(-2.8,-.35),v=hasard(40,190)*force;gouttes.push({x,y:WL,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:hasard(1,2.8)})}}
const vues=()=>ORDRE.filter(i=>carnet[i]&&carnet[i][0]>0).length;
function hud(){const s=sortie(),r=risque(s.n+1);
 $('gv').textContent=euros(s.g);$('av').textContent=s.ap;
 const n=vues();$('bcarnet').textContent='Carnet '+n+'/'+NB_ESPECES;
 const m=$('meteo');m.textContent=r?'Mistral '+Math.round(r*100)+' %':'Mer calme';m.classList.toggle('risque',r>0);
 const c=s.cmd,el=$('cmd');el.hidden=!c;if(c){const ok=c.fait>=c.n;el.textContent=ok?'Commande livrée ✓':'Commande : '+c.n+' '+E[c.id].n.toLowerCase()+(c.n>1&&!/[sx]$/.test(E[c.id].n)?/eau$/.test(E[c.id].n)?'x':'s':'')+' '+c.fait+'/'+c.n+' · +'+c.prime+' €';el.classList.toggle('ok',ok)}
 const b=$('rentrer');b.hidden=!(etat==='vise'&&s.n>0);b.textContent=s.g?'Rentrer au port · débarquer '+euros(s.g):'Rentrer au port'}
function viser(){etat='vise';vise=ligne=touche=combat=null;tient=false;
 const r=risque(sortie().n+1);
 dire(r?'Le mistral se lève : rentrer avec '+euros(sortie().g)+', ou tenter encore ?':jeu.pris>0?(sortie().s>1?'Série de '+sortie().s+' : la prochaine prise vaut plus. Lance !':'Touche l’eau : vise un poisson et lâche'):'Appuie sur l’eau près d’un poisson, et lâche quand le cercle est petit');hud()}

/* ---------- le lancer ---------- */
const rayonVise=t=>12+34*(1-(t%1.05)/1.05);
function lancer(){
 const s=sortie(),r=risque(s.n+1),parfait=rayonVise(temps-vise.t0)<=21;
 s.n++;
 if(Math.random()<r){mistral();return}
 s.ap--;sauver();
 const cible={x:vise.x,y:vise.y};vise=null;etat='lancer';
 const boost=(parfait?1.7:1)*(mouettes&&Math.abs(cible.x-mouettes.x)<64*sc?4:1);
 ligne={x:cible.x,y:WL,cx:cible.x,cy:cible.y,t:0,parfait,boost,rates:0,coup:0};
 if(boost>=4){crier('Les mouettes avaient raison !','#ffdc99');mouettes=null}else if(parfait){crier('LANCER PARFAIT','#ffe08a',cible.x,Math.max(WL+40,cible.y-34),20);SON.bien()}
 SON.lancer();dire('');hud()}
function approcher(){
 const f=ligne,R=150*sc;let choix=null,d=R;
 for(const p of banc){if(p.etat!=='libre'||p.id===8&&Math.random()<.5)continue;const q=Math.hypot(p.x-f.x,(p.y-f.y)*1.4);if(q<d){d=q;choix=p}}
 /* un lancer spécial attire autre chose que ce qui passait là */
 if(f.boost>=4||!choix||f.parfait&&Math.random()<.35){const p=naitre(zoneDe(f.y),false,f.boost);if(p.vx===0){p.x=f.x;p.y=SOL-p.long*.2}else{p.sens=f.x>W/2?-1:1;p.x=p.sens>0?-p.long*.6:W+p.long*.6;p.y=f.y}
   const i=banc.findIndex(q=>q.etat==='libre'&&q!==choix);if(i>=0)banc[i]=p;else banc.push(p);choix=p}
 choix.etat='vient';touche={p:choix,phase:'vient',t:0,delai:hasard(.5,1.7)*(AB('portecannes')?.75:1)*(1-.5*L('appats'))*(f.parfait?.55:1),tocs:Math.floor(hasard(0,L('bouchons')>.4?2.6:3.6)),prochain:0}}
const bouche=p=>p.long/214*92;
function touchePoisson(dt){
 const p=touche.p,f=ligne;touche.t+=dt;
 if(touche.phase==='vient'){ if(touche.t<touche.delai)return;
  const sens=f.x>=p.x?1:-1;p.sens=p.id===8||p.id===16?1:sens;const tx=f.x-p.sens*bouche(p),ty=f.y,dx=tx-p.x,dy=ty-p.y,d=Math.hypot(dx,dy),v=(p.id===8||p.id===16?600:130)*sc*dt;
  if(d<=v){p.x=tx;p.y=ty;touche.phase='tate';touche.t=0;touche.prochain=hasard(.3,.8)}else{p.x+=dx/d*v;p.y+=dy/d*v}}
 else if(touche.phase==='tate'){ f.coup=Math.max(0,f.coup-dt*5);p.x=f.x-p.sens*(bouche(p)+10*sc*(1-f.coup));
  if(touche.t>=touche.prochain){touche.t=0;if(touche.tocs>0){touche.tocs--;f.coup=1;SON.toc();vibre(18);crier('toc','#dff6ff',f.x,f.y-22,15,.5);touche.prochain=hasard(.45,1.1)}
     else{touche.phase='mord';f.coup=1;p.x=f.x-p.sens*bouche(p);SON.mord();vibre([90,50,90]);secoue=.25;eclabousse(entree(),6,.6)}}}
 else if(touche.phase==='mord'){ f.coup=1+Math.sin(temps*40)*.2;
  if(touche.t>.72+.35*L('hamecons')+.15*L('bouchons')){manque(p,'Parti avec l’appât…')}}}
function manque(p,txt){p.etat='fuit';p.sens=p.x<W/2?-1:1;crier(txt,'#ffd0c0',W/2,ligne.y-30,20,1.4);SON.perdu();touche=null;finLancer()}
function tropTot(){const p=touche.p;p.etat='fuit';p.sens=p.x<ligne.x?-1:1;touche=null;ligne.coup=0;ligne.rates++;vibre(60);
 if(ligne.rates>1){crier('Trop tôt ! Appât perdu','#ffd0c0',W/2,ligne.y-30,20,1.4);SON.perdu();finLancer()}else{crier('Trop tôt !','#ffd0c0',ligne.x,ligne.y-28,20);ligne.t=1}}
function finLancer(){etat='fin';setTimeout(apres,900)}
function apres(){const s=sortie();if(s.ap<=0){rentrer();return}
 if(!mouettes&&s.n>1&&Math.random()<.22){mouettes={x:hasard(W*.45,W*.9),t:0};setTimeout(()=>dire('Des mouettes ! Lance dessous'),60)}
 viser()}

/* ---------- le combat ---------- */
function ferrer(){
 const p=touche.p,parfait=touche.t<=.34,e=E[p.id],f=e.force*(.75+.5*p.q),i=banc.indexOf(p);if(i>=0)banc[i]=naitre(null,false);
 combat={p,e,f,parfait,T:.45,S:parfait?.75:1,D:borne(.5+.45*f,.5,1),brk:0,mou:0,or:0,duree:0,ph:'calme',t:0,fin:parfait?1.5:1.1,dir:0,loinX:borne(p.x,W*.42,W-p.long*.45),loinY:borne(p.y,WL+40,SOL-10),x:p.x,y:p.y,saut:0,vie:1,clic:0,rates:0};
 etat='combat';touche=null;tient=true;secoue=.2;SON.ferre();vibre(70);eclabousse(entree(),12);
 crier(parfait?'FERRAGE PARFAIT !':'FERRÉ !',parfait?'#ffe08a':'#fff',W/2,WL+(SOL-WL)*.2,parfait?30:26);
 if(e.legende)setTimeout(()=>crier(CAL?'C’EST MARIUS !':'C’EST GÉGÉ !','#ffb040',W/2,WL+(SOL-WL)*.36,34,1.8),500);
 dire('Maintiens pour mouliner · lâche quand ça tire');hud()}
const GESTES={haut:[0,-1,'Il fonce dans les rochers !','Glisse vers le HAUT'],bas:[0,1,'Il saute !','Glisse vers le BAS'],gauche:[1,0,'Il file à gauche !','Glisse à DROITE'],droite:[-1,0,'Il file à droite !','Glisse à GAUCHE']};
function phase(){const c=combat,m=c.e.g,x=Math.random();
 if(c.ph!=='calme'){c.ph='calme';c.fin=hasard(1.1,2.3)*(1.35-.6*c.f)+(c.S<.25?1:0);c.dir=0}
 else if(m.length&&x<.5&&c.S>.08){const q=parmi(m);
   if(q==='colle'){c.ph='colle';c.fin=3;c.colle=0;c.dir=0;SON.alerte();crier('Il colle au fond !','#ffdc99');}
   else{c.ph='geste';c.geste=q==='roche'?'haut':q==='saut'?'bas':q;if(q==='haut')c.geste='haut';c.fin=1.75-.55*c.f;SON.alerte();vibre(40);if(c.geste==='bas')c.saut=0}}
 else{c.ph='alerte';c.fin=.42;SON.alerte();vibre(30)}
 c.t=0}
function swipe(dx,dy){const c=combat;if(!c||c.ph!=='geste')return;const[gx,gy]=GESTES[c.geste];
 if(dx*gx+dy*gy>24&&Math.abs(dx*gx+dy*gy)>Math.abs(dx*gy-dy*gx)){c.S=Math.max(0,c.S-.15*(1.25-.5*c.f));c.T=Math.max(.3,c.T-.18);c.D=Math.max(.02,c.D-.04);c.ph='geste_ok';c.t=0;SON.bien();vibre(25);crier(parmi(['BIEN VU !','JOLI !','COSTAUD !']),'#a8ffb0',W/2,WL+(SOL-WL)*.3,28,.8);c.ph='alerte';phase()}}
function combattre(dt){const c=combat;c.t+=dt;c.duree+=dt;const P=c.f,calme=.12+.16*P,fort=.55+.34*P;
 let tire=calme;
 if(c.ph==='alerte'){if(c.t>=c.fin){c.ph='fonce';c.t=0;c.fin=hasard(.8,1.5)+P*.5;c.dir=Math.random()<.5?-1:1;secoue=.15}}
 else if(c.ph==='fonce'){tire=fort;if(c.t>=c.fin)phase()}
 else if(c.ph==='geste'){tire=calme+.2;if(c.t>=c.fin){c.T=Math.min(1,c.T+.24);c.D=Math.min(1.12,c.D+.12);c.S=Math.min(1,c.S+.08);crier('Raté…','#ffd0c0',W/2,WL+(SOL-WL)*.3,22,.7);c.ph='alerte';phase()}}
 else if(c.ph==='colle'){tire=.3+.1*P;const bon=c.T>.5&&c.T<.86;c.colle+=bon?dt:-dt*.4;c.colle=Math.max(0,c.colle);if(c.colle>1){crier('Décollé !','#a8ffb0');SON.bien();c.S=Math.max(0,c.S-.15);c.ph='alerte';phase()}else if(c.t>c.fin+1.5){c.ph='alerte';phase()}}
 else if(c.t>=c.fin)phase();
 const vise_=tire+(tient?.46-.09*L('cannes'):0);c.T+=(vise_-c.T)*Math.min(1,dt*(5-1.4*L('cannes')));c.T=borne(c.T,0,1.05);
 const or=c.T>=.5&&c.T<=.86;if(or)c.or+=dt;
 c.S=Math.max(0,c.S-dt*(or?.175-.095*P:.018)*(AB('dauphin')?1.25:1));
 const moul=(1+.6*L('moulinets'))*(AB('treuil')?1.3:1)*(MOD()==='yacht'?1.2:1);
 if(c.ph==='fonce')c.D+=tient?-dt*.02*c.vie:dt*(.05+.09*P)*c.S;
 else if(tient&&c.ph!=='colle')c.D-=dt*(.13*moul)*(1.2-.75*c.S)*(1.75-P)*(c.ph==='geste'?.4:1);
 else c.D+=dt*.012*c.S;
 c.D=Math.min(1.12,c.D);
 /* casse et décroche */
 if(c.T>=.97){c.brk+=dt;if(Math.random()<dt*9)SON.alerte();vibre(20)}else c.brk=Math.max(0,c.brk-dt*1.5);
 if(c.brk>.5+.6*L('fils')-.18*P)return perdre('Ligne cassée !',true);
 if(c.T<.22)c.mou+=dt;else c.mou=Math.max(0,c.mou-dt*2);
 if(c.mou>2.6+1.4*L('hamecons'))return perdre('Il s’est décroché !');
 /* le moulinet qui chante */
 if(tient){c.clic-=dt;if(c.clic<=0){SON.clic();c.clic=.11-.05*L('moulinets')}}
 if(c.D<=0){if(c.e.legende&&c.vie<3){c.vie++;c.S=1;c.D=.75;c.T=.5;c.ph='alerte';c.t=0;c.fin=.7;crier(CAL?'MARIUS SE RÉVEILLE !':'GÉGÉ SE RÉVEILLE !','#ffb040',W/2,WL+(SOL-WL)*.25,32,1.6);SON.vent();vibre([120,60,120])}
   else{etat='filet';c.t=0;c.T=.4;dire('Touche quand le cercle entoure le poisson')}}}
function placerPrise(dt){const c=combat,p=c.p,sous=etat==='filet';
 const ax=borne(boutX()+26*sc,p.long*.4,W-p.long*.4),ay=WL+Math.max(22,p.long*.2);
 let x=mix(ax,c.loinX,borne(c.D,0,1.1)),y=mix(ay,c.loinY,borne(c.D*1.25,0,1));
 let sens=-1,ang=Math.sin(temps*7)*.07;
 if(!sous){
  if(c.ph==='fonce'){x+=c.dir*46*sc*Math.min(1,c.t*3);y+=18*Math.sin(c.t*5);sens=c.dir;ang=Math.sin(temps*16)*.16}
  if(c.ph==='alerte'){x+=Math.sin(temps*60)*3}
  if(c.ph==='geste'){const q=Math.min(1,c.t*2.6),gq=c.geste;
   if(gq==='haut'){y=mix(y,SOL-p.long*.16,q);ang=.35}
   if(gq==='gauche'){x=mix(x,W*.14,q);sens=-1}
   if(gq==='droite'){x=mix(x,W*.88,q);sens=1}
   if(gq==='bas'){const a=Math.min(1,c.t/c.fin);y=WL-Math.sin(a*Math.PI)*(40+p.long*.45);ang=mix(-.7,.8,a);if(c.saut===0){c.saut=1;eclabousse(c.x,18,1.3);SON.plouf()}}}
  if(c.ph==='colle'){y=SOL-p.long*.14;ang=Math.sin(temps*20)*.05}
 }else{y=WL+Math.max(16,p.long*.14)+Math.sin(temps*3)*4}
 x=borne(x,p.long*.3,W-p.long*.3);
 const k=Math.min(1,dt*(c.ph==='geste'&&c.geste==='bas'?20:7));c.x+=(x-c.x)*k;c.y+=(y-c.y)*k;c.sens=sens;c.ang=ang;
 if(Math.random()<dt*(c.ph==='fonce'?14:3)&&c.y>WL+10)bulles.push({x:c.x-sens*p.long*.4,y:c.y,r:hasard(1,3.5),v:hasard(22,50)})}
const rayonFilet=()=>{const a=(combat.t*.85)%1;return 14+78*sc*(1-a)};
const cercleFilet=()=>Math.max(22*sc,combat.p.long*.4);
function filet(){const c=combat,r=rayonFilet(),vise_=cercleFilet();
 if(Math.abs(r-vise_)<=13*sc+4)attraper();
 else{c.rates++;if(c.rates>2)return perdre('Il a sauté de l’épuisette !');SON.perdu();vibre(80);crier('Raté ! Il repart','#ffd0c0');etat='combat';c.D=.28;c.S=Math.min(1,c.S+.18);c.ph='alerte';c.t=0;c.fin=.45;eclabousse(c.x,14);dire('Maintiens pour mouliner · lâche quand ça tire')}}
function perdre(txt,casse){const c=combat,s=sortie();combat=null;etat='fin';tient=false;(casse?SON.casse:SON.perdu)();vibre(casse?[200,60,80]:120);secoue=.35;s.s=0;sauver();dire('');hud();
 ficher(`<h2>${txt}</h2><div class="vitrine"><canvas data-p="${c.p.id}" data-ombre="1"></canvas></div><p>C’était ${c.e.hors?'un coffre':c.p.id===LEGENDE?(CAL?'MARIUS':'GÉGÉ'):'un poisson d’environ <b>'+c.p.cm+' cm</b>'}. ${c.D<.3?'Il était presque au bateau…':casse?'Lâche quand il tire.':'Garde la ligne tendue.'}</p><div class="boutons"><button type="button" class="gros sel" data-a="suite">Il me le faut !</button></div>`)}
function attraper(){const c=combat,p=c.p,e=c.e,s=sortie();combat=null;etat='fin';tient=false;eclabousse(c.x,24,1.3);SON.plouf();
 const perf=c.or/Math.max(.1,c.duree),qual=perf>.68?1.5:perf>.46?1.2:1;
 if(e.hors){const v=Math.round(hasard(80,420)*(1+L('couteaux')));s.g+=v;sauver();hud();SON.gagne(2);SON.piece();bond();
   ficher(`<h2>Trésor !</h2><div class="vitrine or"><canvas data-p="16"></canvas></div><div class="prix">+${euros(v)}</div><p>${parmi(['Des pièces, un dentier en or, et une lettre d’amour.','La caisse noire de l’ancien syndicat.','Les économies de la tante Fanny. Chut.'])}</p><div class="boutons"><button type="button" class="gros sel" data-a="suite">Dans la poche</button></div>`);return}
 s.s=p.id===8?s.s:s.s+1;jeu.pris=(jeu.pris||0)+(p.id===8?0:1);
 const a=carnet[p.id],nouveau=!a||!a[0],record=!nouveau&&p.cm>a[1];carnet[p.id]=[(a?a[0]:0)+1,Math.max(p.cm,a?a[1]:0),a&&a[0]?a[2]||0:Date.now(),a&&a[3]||0];
 const serie=1+.2*Math.min(5,Math.max(0,s.s-1)),objets=(1+.4*L('couteaux'))*(1+.15*L('folies'));
 const v=Math.max(1,Math.round(e.prix*(.6+p.q*1.1)*(p.or?4:1)*(p.id===8?1:serie*qual*objets*(AB('vivier')?1.15:1)*(MOD()==='goelette'?1.25:MOD()==='yacht'?1.4:1))));
 s.g+=v;s.p.push([p.id,p.cm,v]);carnet[p.id][3]=Math.max(carnet[p.id][3],v);
 let livre=0;const k=s.cmd;if(k&&k.id===p.id&&k.fait<k.n){k.fait++;if(k.fait===k.n){livre=k.prime;s.g+=k.prime}}
 sauver(true);hud();bond();SON.gagne(p.or||nouveau||e.rare?2:qual>1?1:0);vibre([40,40,40,40,120]);
 const pese=CarnetPeche.pese(p.id,p.cm);
 const tampons=[nouveau&&'Nouvelle espèce',record&&'Record battu',p.or&&'Doré ×4',qual===1.5?'Combat parfait ×1,5':qual>1?'Beau combat ×1,2':0,serie>1&&p.id!==8&&'Série ×'+serie.toFixed(1).replace('.',','),livre&&'Commande +'+livre+' €'].filter(Boolean).slice(0,4);
 ficher(`<h2>${e.n}${p.or?' doré':''}</h2><div class="rarete r${e.rar}">${p.id===8||p.id===6?'Surprise':RARETES[e.rar]}${nouveau&&p.id!==8&&p.id!==6?' · '+vues()+'/'+NB_ESPECES:''}</div><div class="vitrine ${p.or||e.legende?'or':''}"><canvas data-p="${p.id}"></canvas></div><div class="tampons">${tampons.map(t=>'<b>'+t+'</b>').join('')}</div>
 <div class="lignes"><div><b>${p.cm} cm</b><small>Taille</small></div><div><b>${pese}</b><small>Poids</small></div><div><b class="prix" style="font-size:calc(var(--u)*24)">+${euros(v)}</b><small>Prix de base</small></div></div>
 <p>${e.mot}</p><div class="boutons"><button type="button" class="gros sel" data-a="suite">${s.ap>0?'Encore !':'Rentrer au port'}</button></div>`)}
const bond=()=>{const g_=$('glac');g_.classList.remove('saute');void g_.offsetWidth;g_.classList.add('saute')};

/* ---------- le mistral, le retour ---------- */
function mistral(){etat='mistral';vise=null;tempete=.001;SON.vent();vibre([300,100,300]);dire('');hud();
 const s=sortie();
 /* la vague abîme la moitié de la valeur : les lots comme les pièces */
 setTimeout(()=>{const avant=s.g,poisson=s.p.reduce((a,p)=>a+p[2],0),autre=Math.floor(Math.max(0,s.g-poisson)*(AB('froide')?.75:.5));const reste=AB('froide')?.75:.5;s.p=s.p.map(p=>[p[0],p[1],Math.max(1,Math.floor(p[2]*reste))]);s.g=autre+s.p.reduce((a,p)=>a+p[2],0);rentrer(Math.max(0,avant-s.g))},2300)}
function rentrer(perdu){const s=sortie();etat='retour';vise=ligne=touche=combat=null;
 const top=s.p.slice().sort((a,b)=>b[2]-a[2])[0];
 const d=debarquer(s);sauver(true);tempete=0;mouettes=null;dire('');$('rentrer').hidden=true;if(d.direct||d.n)SON.piece();
 ficher(`<h2>${perdu!==undefined?'Le mistral !':'Retour au port'}</h2>${perdu?`<p>Une vague a abîmé la glacière : <b>−${euros(perdu)}</b></p>`:''}
 ${top?`<div class="vitrine"><canvas data-p="${top[0]}"></canvas></div><p>Ta plus belle prise : <b>${E[top[0]].n}, ${top[1]} cm</b></p>`:'<p>La glacière est vide. Ça arrive aux meilleurs.</p>'}
 <div class="lignes"><div><b>${d.stock}</b><small>Lot${d.stock>1?'s':''} à la criée</small></div>${d.direct?`<div><b>+${euros(d.direct)}</b><small>Primes et trésors</small></div>`:''}<div><b>${euros(jeu.sous)}</b><small>Ta bourse</small></div></div>
 <div class="boutons">${d.stock?'<button type="button" class="gros sel" data-a="criee" style="flex-basis:100%">Vendre à la criée ›</button>':''}<button type="button" class="gros ${d.stock?'clair':'sel'}" data-a="encore">Encore une sortie</button><button type="button" class="gros clair" data-a="port">Le port</button></div>`)}
let partir_=false;
function partir(vers='menu-peche.html'){if(partir_)return;partir_=true;$('voile').textContent=vers==='criee.html'?'La criée ouvre…':'Retour au port…';$('voile').classList.remove('ouvert');Promise.race([pousser(),new Promise(o=>setTimeout(o,2500))]).then(()=>location.href=vers)}

/* ---------- les fiches ---------- */
let ouverte=0,carnetOuvert=false;
function ficher(html){const f=$('fiche');f.innerHTML=`<div class="boite">${html}</div>`;f.hidden=false;ouverte=performance.now();
 const l=[...f.querySelectorAll('canvas[data-p]')],tour=++serieV,suite=i=>{if(tour!==serieV)return;for(const t=performance.now();i<l.length&&performance.now()-t<24;i++)vignette(l[i]);if(i<l.length)setTimeout(()=>suite(i),16)};suite(0)}
let serieV=0;
const cadres=new Map();
/* la partie de l'image vraiment peinte */
function cadre(id){let r=cadres.get(id);if(r)return r;const im=Poissons.image(id,1),d=im.getContext('2d').getImageData(0,0,im.width,im.height).data;let x0=280,y0=200,x1=0,y1=0;
 for(let y=0;y<200;y+=2)for(let x=0;x<280;x+=2)if(d[(y*280+x)*4+3]>40){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 r=[Math.max(0,x0-3),Math.max(0,y0-3),Math.min(280,x1+5),Math.min(200,y1+5)];cadres.set(id,r);return r}
function vignette(c){const id=+c.dataset.p,petit=c.dataset.petit,k=petit?1:2,im=Poissons.image(id,k,c.dataset.ombre?'ombre':false),[x0,y0,x1,y1]=cadre(id);
 c.width=petit?260:560;c.height=petit?150:270;const q=c.getContext('2d'),z=Math.min(c.width/(x1-x0),c.height/(y1-y0),c.width/180),w=(x1-x0)*z,h=(y1-y0)*z;
 q.drawImage(im,x0*k,y0*k,(x1-x0)*k,(y1-y0)*k,(c.width-w)/2,(c.height-h)/2,w,h)}
function montrerCarnet(retourHub){if(carnetOuvert||!['vise','quai'].includes(etat))return;carnetOuvert=true;
 CarnetPeche.ouvrir(carnet,()=>{if(retourHub){$('voile').textContent='Retour au port…';$('voile').classList.remove('ouvert');location.replace('menu-peche.html')}else{carnetOuvert=false;hud()}},LIEU)}
/* les images des poissons se préparent pendant qu'on vise, pour ne rien saccader au moment de jouer */
let chauffe=0;setInterval(()=>{if(chauffe<ORDRE.length&&decor&&!carnetOuvert&&etat==='vise'&&!vise)Poissons.image(ORDRE[chauffe++],1.5)},420);
$('fiche').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||performance.now()-ouverte<450)return;reveil();const a=b.dataset.a;$('fiche').hidden=true;
 if(a==='suite')apres();else if(a==='encore'){sortie();for(let i=0;i<banc.length;i++)banc[i]=naitre(null,true);viser()}else if(a==='port')partir();else if(a==='criee')partir('criee.html')});
$('bcarnet').onclick=()=>{reveil();montrerCarnet()};
$('rentrer').onclick=()=>{if(etat==='vise')rentrer()};
/* quitter débarque la glacière : rien n'est perdu */
$('retour').onclick=()=>{if(etat==='mistral'||!uid&&sb){if(!uid)location.href='menu-peche.html';return}const s=jeu.sortie;if(s&&s.n&&etat!=='retour'){debarquer(s);sauver()}partir()};

/* ---------- le doigt ---------- */
cv.addEventListener('pointerdown',e=>{reveil();e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}
 const x=e.clientX,y=e.clientY;
 if(etat==='vise'){if(y<HZ){dire('Touche l’eau pour lancer');return}vise={x:borne(x,20,W-20),y:borne(y,WL+28,SOL-6),t0:temps,id:e.pointerId}}
 else if(etat==='attente'&&touche){if(touche.phase==='mord')ferrer();else if(touche.phase==='tate')tropTot()}
 else if(etat==='combat'){tient=true;geste={x,y,t:temps,id:e.pointerId}}
 else if(etat==='filet')filet()});
cv.addEventListener('pointermove',e=>{const x=e.clientX,y=e.clientY;
 if(etat==='vise'&&vise&&e.pointerId===vise.id){vise.x=borne(x,20,W-20);vise.y=borne(y,WL+28,SOL-6)}
 else if(etat==='combat'&&geste&&e.pointerId===geste.id){const dx=x-geste.x,dy=y-geste.y;if(Math.hypot(dx,dy)>34){swipe(dx,dy);geste={x,y,t:temps,id:e.pointerId}}else if(temps-geste.t>.35)geste={x,y,t:temps,id:e.pointerId}}});
function lache(e){if(etat==='vise'&&vise&&e.pointerId===vise.id){if(e.type==='pointercancel')vise=null;else lancer()}if(!geste||e.pointerId===geste.id){tient=false;geste=null}}
addEventListener('pointerup',lache);addEventListener('pointercancel',lache);
addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('visibilitychange',()=>{if(document.hidden){tient=false;vise=null;if(attenteEnvoi)pousser()}});

/* ---------- le dessin ---------- */
const lg=(x0,y0,x1,y1,...c)=>{const d=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const trait=(pts,c,w,a=1)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();g.globalAlpha=1};
const rond=(x,y,r,f,a=1)=>{g.globalAlpha=a;g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1};
const anneau=(x,y,r,c,w,a=1,a0=0,a1=6.2832)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,Math.max(.5,r),a0,a1);g.stroke();g.globalAlpha=1};
const bloc=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
function mot(t,x,y,px,c,{a='center',f=700,bord=true,max=0}={}){g.font=f+' '+px+'px Oswald, sans-serif';if(max)while(px>9&&g.measureText(t).width>max){px-=1;g.font=f+' '+px+'px Oswald, sans-serif'}g.textAlign=a;g.textBaseline='middle';if(bord){g.lineJoin='round';g.strokeStyle='rgba(6,28,52,.82)';g.lineWidth=px*.22;g.strokeText(t,x,y)}g.fillStyle=c;g.fillText(t,x,y)}
let pose={x:0,y:0,a:0,tip:[0,0]};
const boutX=()=>bx+352*bs;
const entree=()=>{const c=combat?combat.x:ligne?ligne.x:W*.8;return borne(mix(pose.tip[0],c,.3),8,W-8)};
function bateau(){
 const houle=Math.sin(temps*1.5)*2+(tempete?Math.sin(temps*9)*7:0),roulis=Math.sin(temps*1.1)*.012+(tempete?Math.sin(temps*6)*.07:0)+(combat?combat.T*.018:0),by=WL-470*bs+houle;
 g.save();g.translate(bx+190*bs,by+470*bs);g.rotate(roulis);g.translate(-190*bs,-470*bs);
 const M=g.getTransform();
 g.save();g.scale(bs,bs);Quai.dessine(g,coqueO,temps);g.restore();
 /* le marin, qui se penche en arrière quand ça tire */
 const k=bs*.25,px=PIED[0]*bs,py=PIED[1]*bs,pench=combat?-(combat.T-.3)*.13-(tient?.03:0):Math.sin(temps*1.4)*.008+(etat==='lancer'?.12:0);
 g.save();g.translate(px,py);g.rotate(pench);if(marinPret)Pecheur.poser(g,{repos:marin},0,0,k,null,1,0);g.restore();
 /* le côté du bateau passe devant ses jambes */
 g.save();g.scale(bs,bs);g.clip(coqueO.modele&&window.Bateaux?new Path2D(Bateaux.DEVANT[coqueO.modele]):CARENE);g.drawImage(Quai.barque,-4,100,430,440);g.restore();
 /* la canne, tenue à deux mains, qui plie avec la tension */
 const T=p=>{const c=Math.cos(pench),s=Math.sin(pench);return[px+(p[0]*c-p[1]*s)*k,py+(p[0]*s+p[1]*c)*k]};
 const n=T(mains[0]),f=T(mains[1]),dx=f[0]-n[0],dy=f[1]-n[1],l=Math.hypot(dx,dy)||1,ux=dx/l,uy=dy/l,at=d=>[n[0]+ux*d*bs,n[1]+uy*d*bs];
 const tens=combat?combat.T:touche&&touche.phase==='mord'?.7:ligne?.14+(ligne.coup||0)*.2:.08;
 const butt=at(-22),grip=[f[0]+ux*12*bs,f[1]+uy*12*bs],lance=etat==='lancer'?Math.sin(Math.min(1,ligne.t*1.6)*Math.PI):0;
 const bout=[grip[0]+(106-18*tens+22*lance)*bs,grip[1]+(-118+92*tens+70*lance)*bs];bout[0]=Math.min(bout[0],W-12-bx);
 const c1=[grip[0]+ux*66*bs,grip[1]+uy*66*bs],c2=[bout[0]-(34+10*tens)*bs,bout[1]-(30+70*tens)*bs];
 const bz=t=>[0,1].map(i=>(1-t)**3*grip[i]+3*(1-t)**2*t*c1[i]+3*(1-t)*t*t*c2[i]+t**3*bout[i]);
 const z=Math.max(.62,bs);
 trait([butt,grip],'#4a3020',6*z);trait([butt,grip],'#d9a86a',4*z);trait([butt,at(-15)],'#2a303c',6.4*z);
 for(let i=0;i<24;i++)trait([bz(i/24),bz((i+1)/24)],'#1a2230',(4-i*.12)*z);
 for(let i=0;i<24;i++){const a=bz(i/24),b=bz((i+1)/24);trait([[a[0],a[1]-.9*z],[b[0],b[1]-.9*z]],'#a8c8e0',(1-i*.028)*z)}
 for(const t of[.2,.42,.62,.82,1]){const[x,y]=bz(t);anneau(x,y,(3-t*1.4)*z,'#e8f4fa',1.1*z)}
 const m=at(10),mx=m[0]+uy*8*z,my=m[1]-ux*8*z+6*z,tour=tient&&combat?temps*16:0;
 trait([m,[mx,my]],'#8fa0ac',2.6*z);rond(mx,my,7*z,lg(mx-6,my-6,mx+6,my+6,'#ffffff','#8c9cac','#4a5a6a'));rond(mx,my,3.8*z,'#2a303c');rond(mx,my,2.4*z,'#f2c24e');
 trait([[mx,my],[mx+Math.cos(tour)*8*z,my+Math.sin(tour)*8*z]],'#dfe8ee',2*z);rond(mx+Math.cos(tour)*8.6*z,my+Math.sin(tour)*8.6*z,2.3*z,'#c93f31');
 trait([[mx,my],bz(.2),bz(.62),bout],'#fff',.7,.7);
 /* les deux poings */
 const a=Math.atan2(uy,ux);for(const[p,loin]of[[f,1],[n,0]]){g.save();g.translate(p[0],p[1]);g.rotate(a);g.scale(k/.262*.86,k/.262*.86);const peau=couleurPeau(loin);
  bloc(-6,-5.4,12,11.2,4.6,peau[0]);for(let i=0;i<4;i++)bloc(-5.6+i*2.85,-.6,2.75,7,1.35,i%2?peau[0]:peau[2]);bloc(-4,-6.4,9,4,2,peau[2]);g.restore()}
 /* le scion, rapporté à l'écran */
 const Mo=g.getTransform();g.restore();const P=new DOMPoint(bout[0]*Mo.a+bout[1]*Mo.c+Mo.e,bout[0]*Mo.b+bout[1]*Mo.d+Mo.f);pose.tip=[P.x/D,P.y/D]}
const PEAU={};function couleurPeau(loin){const c=(Pecheur.PEAUX&&Pecheur.normal(avatar||{}).pe)||0,v=Pecheur.PEAUX[c],h=typeof v==='string'?v:Array.isArray(v)?v[0]:'#dea078',cle=h+loin;if(PEAU[cle])return PEAU[cle];
 const m=(q,vers,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(q.slice(i,i+2),16)*(1-t)+parseInt(vers.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
 const b=/^#[0-9a-f]{6}$/i.test(h)?h:'#dea078',o=loin?m(b,'#4a2014',.22):b;return PEAU[cle]=[o,m(o,'#4a2014',.25),m(o,'#ffe8d0',.3)]}
const vague=(x,amp)=>WL+Math.sin(x*.09+temps*2.3)*amp+Math.sin(x*.037-temps*1.6)*amp*.8;
function eau(){const amp=2.4+(tempete?9:0);g.save();g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+10;x+=10)g.lineTo(x,vague(x,amp));g.lineTo(W+10,H);g.clip();
 const h=WL-14;g.drawImage(decor.bas,0,h*D,W*D,(H-h)*D,0,h,W,H-h);
 /* le lamparo éclaire sous la surface */
 if(AB('lamparo')){const x=bx+(372+({chalutier:10,goelette:6,yacht:16}[MOD()]||0))*bs,d=g.createLinearGradient(0,WL,0,WL+170*sc);d.addColorStop(0,'rgba(255,236,160,.5)');d.addColorStop(1,'rgba(255,236,160,0)');g.fillStyle=d;g.beginPath();g.moveTo(x-10,WL-4);g.lineTo(x+10,WL-4);g.lineTo(x+70*sc,WL+170*sc);g.lineTo(x-70*sc,WL+170*sc);g.fill()}
 g.restore()}
function surface(){const amp=2.4+(tempete?9:0);for(const[d,c,w,a]of[[0,'#effdff',2.4,.95],[5,'#bff0f8',1.2,.4]]){const p=[];for(let x=0;x<=W+10;x+=10)p.push([x,vague(x,amp)+d]);trait(p,c,w,a)}}
function poissons(){const radar=L('electro');
 for(const f of banc){const cache=E[f.id].rare&&f.etat==='libre'&&!AB('lamparo');
  Poissons.nage(g,f.id,f.x,f.y,f.long,f.sens,0,temps+f.t,{ombre:cache?'nuit':false,alpha:cache?.62:f.etat==='libre'?.9:1,vif:f.etat==='fuit'?2.4:E[f.id].zone==='surf'?1.2:.75});
  if(f.or&&Math.random()<.16)bulles.push({x:f.x+hasard(-.4,.4)*f.long,y:f.y+hasard(-.2,.2)*f.long,r:hasard(1,2.6),v:8,or:1,vie:.5});
  if(cache)mot('?',f.x,f.y-f.long*.3,18*sc,'#ffdc99');
  else if(radar>0&&f.etat==='libre'&&f.x>0&&f.x<W)mot(radar>=.3?E[f.id].n.split(',')[0]+' · '+f.cm+' cm':f.cm+' cm',f.x,f.y-f.long*.27-6,Math.max(9,10*sc),'#d8fbff',{f:300})}}
function hamecon(x,y){const z=Math.max(.8,sc);trait([[x,y-9*z],[x,y+2*z]],'#e8f0f6',1.6*z);g.strokeStyle='#e8f0f6';g.lineWidth=1.6*z;g.beginPath();g.arc(x-3.4*z,y+2*z,3.4*z,0,3.4);g.stroke();rond(x,y-9*z,3.2*z,'#d5473f');rond(x,y+4*z,2.8*z,'#e8a0b0')}
function dessiner(){
 g.setTransform(D,0,0,D,0,0);
 if(secoue>0)g.translate(Math.sin(temps*90)*secoue*14,Math.cos(temps*70)*secoue*10);
 g.drawImage(decor.haut,0,0,W,WL+70);
 MerCote.mer(g,W,HZ,WL,temps,D,tempete?1:0,CAL);
 /* un voilier au loin, les mouettes */
 const vx=((temps*3+W*.42)%(W+80))-40;g.fillStyle='#fffdf4';g.beginPath();g.moveTo(vx,HZ-18);g.lineTo(vx,HZ+2);g.lineTo(vx+11,HZ+2);g.fill();g.fillStyle='#1f5f85';g.fillRect(vx-12,HZ+3,24,3.4);
 for(let i=0;i<3;i++){const x=mouettes&&i<3?mouettes.x+Math.sin(temps*(1.6+i*.3)+i*2.1)*(24+i*9):((temps*(9+i*3)+i*W*.3)%(W+60))-30,y=mouettes?WL-34-i*13+Math.cos(temps*2+i)*7:HZ*(.55+i*.08),a=Math.sin(temps*7+i*2)*3,z=mouettes?1.15:.8;
  trait([[x-9*z,y+a],[x-3*z,y-3*z],[x,y],[x+3*z,y-3*z],[x+9*z,y+a]],'#fff',1.8*z)}
 bateau();
 /* la ligne en l'air */
 const enJeu=combat||ligne&&etat!=='vise';let e=0;
 if(enJeu){e=entree();const bout=pose.tip,y=combat&&combat.y<WL?combat.y:null;
  if(y!==null)trait([bout,[combat.x-bouche(combat.p)*.8,y]],'#fff',1.1,.95);
  else if(etat==='lancer'){const q=Math.min(1,ligne.t/.45),x=mix(bout[0],ligne.cx,q),yy=mix(bout[1],WL,q)-Math.sin(q*Math.PI)*70*bs;if(q<1){trait([bout,[mix(bout[0],x,.5),mix(bout[1],yy,.5)-12],[x,yy]],'#fff',1,.9);hamecon(x,yy)}else trait([bout,[e,WL]],'#fff',1,.9)}
  else{const mou=combat?Math.max(0,.4-combat.T)*60:14;g.strokeStyle=combat&&combat.T>.9?'#ff9a80':'rgba(255,255,255,.95)';g.lineWidth=1.1;g.beginPath();g.moveTo(...bout);g.quadraticCurveTo((bout[0]+e)/2+mou,(bout[1]+WL)/2+mou,e,WL+2);g.stroke()}}
 eau();
 Fond.lumiere(g,decor.vivant,temps);
 poissons();
 Fond.vie(g,decor.vivant,temps);
 /* la ligne sous l'eau, l'hameçon */
 if(combat&&combat.y>=WL){const c=combat,u=c.p.long/214*90,m=[c.x+c.sens*Math.cos(c.ang)*u,c.y+Math.sin(c.ang)*u];trait([[e,WL+2],m],combat.T>.9?'#ff9a80':'#eafcff',1.2,.9)}
 else if(ligne&&!combat&&(etat==='attente'||etat==='lancer'&&ligne.t>.45)){const y=ligne.y+(ligne.coup||0)*9*sc;trait([[e,WL+2],[ligne.x,y-9]],'#eafcff',1,.85);if(!(touche&&touche.phase==='mord'))hamecon(ligne.x,y)}
 if(combat){const c=combat,p=c.p;
  const d=g.createRadialGradient(c.x,c.y,0,c.x,c.y,p.long*.85);d.addColorStop(0,p.or||c.e.legende?'rgba(255,224,120,.55)':c.T>=.5&&c.T<=.86?'rgba(255,240,170,.34)':'rgba(190,240,255,.26)');d.addColorStop(1,'rgba(190,240,255,0)');g.fillStyle=d;g.fillRect(c.x-p.long,c.y-p.long,p.long*2,p.long*2);
  Poissons.nage(g,p.id,c.x,c.y,p.long,c.sens,c.ang,temps,{vif:c.ph==='fonce'?2.3:1.3,k:2});
  if(c.ph==='alerte')mot('!',c.x,c.y-p.long*.36-10,38*sc,'#ff7a5a')}
 surface();
 MerCote.lumiere(g,W,H,HZ,WL,temps,tempete?1:0);MerCote.etalonnage(g,cv,W,H);
 if(vise){const r=rayonVise(temps-vise.t0),ok=r<=21,x=vise.x,y=vise.y;trait([[pose.tip[0],pose.tip[1]],[mix(pose.tip[0],x,.5),Math.min(pose.tip[1],WL)-46*bs],[x,WL]],'#fff',1.4,.55);g.setLineDash([3,6]);trait([[x,WL],[x,y-r]],'#fff',1.4,.6);g.setLineDash([]);
  anneau(x,y,16,'#ffd060',3,.95);anneau(x,y,r,ok?'#8dffa0':'#fff',ok?4:2.2);rond(x,y,3,'#fff')}
 if(ligne&&touche&&touche.phase==='mord'){const x=borne(ligne.x,58,W-58),y=Math.max(WL+44,ligne.y-46*sc),z=1+Math.sin(temps*26)*.1;rond(x,y,27*z,'#e0433a');anneau(x,y,27*z,'#fff',3);mot('!',x,y+1,36*z,'#fff',{bord:false});anneau(ligne.x,ligne.y,20+(touche.t*90)%40,'#fff',2,.6);mot('TOUCHE !',x,y+42*z,20,'#ffe08a')}
 if(etat==='filet'&&combat){const c=combat,r=rayonFilet(),v=cercleFilet(),ok=Math.abs(r-v)<=13*sc+4;anneau(c.x,c.y,v,'#ffd060',3,.9);anneau(c.x,c.y,r,ok?'#8dffa0':'#fff',ok?6:3);mot('ÉPUISETTE !',W/2,Math.min(SOL-30,c.y+v+40),28,ok?'#8dffa0':'#fff')}
 /* bulles et gouttes */
 for(const b of bulles){if(b.or){rond(b.x,b.y,b.r,'#ffe680',.9)}else{anneau(b.x,b.y,b.r,'#e8fcff',1,.75);rond(b.x-b.r*.35,b.y-b.r*.35,b.r*.3,'#fff',.8)}}
 for(const q of gouttes)rond(q.x,q.y,q.r,'#fff',.85);
 if(etat==='combat'&&combat)consignes();
 if(etat==='combat'&&combat||etat==='filet'&&combat)jauge();
 for(const f of flottants){const q=f.t/f.duree,z=q<.14?.6+q/.14*.55:q<.24?1.15-(q-.14)*1.5:1;g.globalAlpha=q>.75?(1-q)*4:1;mot(f.txt,borne(f.x,70,W-70),f.y-q*26,f.taille*z,f.col,{max:W-24});g.globalAlpha=1}
 if(tempete){g.fillStyle=`rgba(14,26,48,${Math.min(.55,tempete*.6)})`;g.fillRect(-20,-20,W+40,H+40);for(let i=0;i<46;i++){const x=W-((temps*900+i*137)%(W+200))+100,y=(i*97)%H;trait([[x,y],[x+46,y-6]],'#dcecff',1.6,.55)}mot('LE MISTRAL !',W/2,H*.3,42,'#fff')}}
function consignes(){const c=combat,y=WL+(SOL-WL)*.14,m=W-30;
 if(c.ph==='alerte'){mot('ÇA VA TIRER…',W/2,y,24,'#ffdc99',{max:m})}
 else if(c.ph==='fonce'){mot(tient?'LÂCHE !':'Laisse filer…',W/2,y,tient?36:24,tient?'#ff8a6a':'#a8ffb0',{max:m})}
 else if(c.ph==='colle'){mot('GARDE LA JAUGE DANS L’OR',W/2,y,21,'#ffdc99',{max:m});bloc(W/2-60,y+18,120,8,4,'rgba(6,28,52,.8)');bloc(W/2-59,y+19,118*borne(c.colle,0,1),6,3,'#8dffa0')}
 else if(c.ph==='geste'){const[gx,gy,t1,t2]=GESTES[c.geste],reste=1-c.t/c.fin,cx=W/2,cy=borne(WL+(SOL-WL)*.5,WL+100,SOL-50),d=Math.sin(temps*11)*8;
  rond(cx,cy,44*Math.max(.8,sc),'rgba(10,30,54,.86)');anneau(cx,cy,44*Math.max(.8,sc),'#ffd060',5,1,-1.5708,-1.5708+6.2832*Math.max(0,reste));
  g.save();g.translate(cx+gx*d,cy+gy*d);g.rotate(Math.atan2(gy,gx));trait([[-20,0],[18,0]],'#fff',8);trait([[4,-15],[20,0],[4,15]],'#fff',8);g.restore();
  mot(t1,W/2,y,21,'#fff',{max:m});mot(t2,W/2,y+28,25,'#ffe08a',{max:m})}}
function jauge(){const c=combat,w=Math.min(W-24,couche?360:420),h=hauteJauge(),x=(W-w)/2,y=H-h-(couche?8:14*U),z=h/96;
 bloc(x,y,w,h,18*z,'rgba(10,30,54,.9)');g.strokeStyle='#e7b968';g.lineWidth=1.4;g.stroke();
 const bx_=x+14,bw=w-28,by=y+28*z,bh=16*z;
 mot('TENSION',bx_,y+15*z,12*z,'#cfe0f0',{a:'left',f:300,bord:false});
 const etat_=c.T>.93?['ÇA VA CASSER','#ff7a5a']:c.T>.86?['TROP FORT','#ffa060']:c.T>=.5?['EN OR','#ffd860']:c.T>=.22?['Mouline','#cfe0f0']:['LIGNE MOLLE','#8ec8ff'];mot(etat_[0],x+w-14,y+15*z,14*z,etat_[1],{a:'right',bord:false});
 for(const[a,b,col]of[[0,.22,'#3a6a96'],[.22,.5,'#4a6276'],[.5,.86,'#e8b23a'],[.86,1,'#d0483a']]){g.fillStyle=col;g.fillRect(bx_+a*bw,by,(b-a)*bw-1.5,bh)}
 const p=bx_+borne(c.T,0,1)*bw+(c.T>.93?Math.sin(temps*60)*2:0);bloc(p-3.5,by-5*z,7,bh+10*z,3.5,'#fff');
 const l=(yy,nom,v,col,txt)=>{mot(nom,bx_,yy,11.5*z,'#cfe0f0',{a:'left',f:300,bord:false});const ax=bx_+74*z,aw=bw-74*z-48*z;bloc(ax,yy-4*z,aw,8*z,4*z,'rgba(255,255,255,.16)');if(v>0)bloc(ax,yy-4*z,Math.max(8*z,aw*v),8*z,4*z,col);mot(txt,x+w-14,yy,12*z,'#fff',{a:'right',bord:false})};
 l(y+61*z,c.e.legende?(CAL?'MARIUS ':'GÉGÉ ')+c.vie+'/3':'SA FORCE',c.S,'#e0603f',c.S<=.02?'à bout':Math.round(c.S*100)+' %');
 l(y+79*z,'DISTANCE',1-borne(c.D,0,1),'#5fd08a',Math.max(0,Math.round(c.D*24))+' m')}

/* ---------- la boucle ---------- */
let avant=0;
function boucle(ms){requestAnimationFrame(boucle);const dt=Math.min(.05,(ms-avant)/1000||0);avant=ms;if(!decor||!coqueO||carnetOuvert)return;
 temps+=dt;secoue=Math.max(0,secoue-dt);if(tempete)tempete+=dt;
 nagerBanc(dt);
 if(etat==='lancer'){ligne.t+=dt;if(ligne.t>.45){if(!ligne.plouf){ligne.plouf=1;eclabousse(ligne.cx,12,.8);SON.plouf()}ligne.y=mix(WL,ligne.cy,Math.min(1,(ligne.t-.45)/.45));if(ligne.t>=.9){etat='attente';ligne.t=0;touche=null;dire('Attends la vraie touche, le « ! »…')}}}
 else if(etat==='attente'){ligne.t+=dt;if(touche)touchePoisson(dt);else if(ligne.t>(ligne.rates?.4:.15))approcher()}
 else if(etat==='combat'&&combat){combattre(dt);if(combat)placerPrise(dt)}
 else if(etat==='filet'&&combat){combat.t+=dt;placerPrise(dt);if(combat.t>7)filet()}
 if(mouettes){mouettes.t+=dt}
 for(const b of bulles){b.y-=b.v*dt;b.x+=Math.sin(temps*5+b.y*.1)*8*dt;if(b.vie!==undefined)b.vie-=dt}bulles=bulles.filter(b=>b.y>WL+4&&(b.vie===undefined||b.vie>0));
 if(Math.random()<dt*1.6)bulles.push({x:hasard(0,W),y:SOL+hasard(0,20),r:hasard(1,2.6),v:hasard(18,36)});
 for(const q of gouttes){q.vy+=520*dt;q.x+=q.vx*dt;q.y+=q.vy*dt}gouttes=gouttes.filter(q=>q.y<WL+6);
 for(const f of flottants)f.t+=dt;flottants=flottants.filter(f=>f.t<f.duree);
 dessiner()}

/* ---------- on ouvre ---------- */
let attente=0;addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(()=>{disposer()},160)});
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
window.Peche={etat:()=>({etat,temps,banc,touche,combat,ligne,jeu,carnet,tient,W,H,WL,SOL})};
(async()=>{
 await Promise.all(['700 14px Oswald','300 14px Oswald'].map(f=>document.fonts.load(f))).catch(()=>{});
 if(!sb){$('voile').textContent='Pas de connexion, reviens au port.';return}
 const s=(await sb.auth.getSession()).data.session;if(!s){location.replace('index.html');return}
 uid=s.user.id;let meta=s.user.user_metadata||{};
 try{const u=await Promise.race([sb.auth.getUser(),new Promise(o=>setTimeout(()=>o(null),4000))]);if(u&&u.data&&u.data.user)meta=u.data.user.user_metadata||meta}catch(e){}
 if(!(meta.avatar&&meta.avatar.v2)){location.replace('creation.html');return}
 avatar=meta.avatar.v2;ecrire('bd_avatar',meta.avatar);
 jeu=Object.assign({},DEF,[meta.jeu,lire('bd_jeu_'+uid)].filter(Boolean).sort((a,b)=>(b.maj||0)-(a.maj||0))[0]);
 fondre(meta.carnet);fondre(lire('bd_carnet_'+uid));
 /* les Calanques se débloquent depuis la carte */
 if(CAL&&!(jeu.lieux&&jeu.lieux.calanques)){location.replace('carte.html');return}
 if(CAL)document.title='Battle Dock · Les Calanques';
 hud();disposer();viser();requestAnimationFrame(boucle);
 $('voile').classList.add('ouvert');
if(location.hash==='#carnet'){history.replaceState(null,'',location.pathname+location.search);montrerCarnet(true)}
})().catch(e=>{console.error(e);$('voile').textContent='Connexion trop lente, réessaie.';$('voile').onclick=()=>location.reload()});
})();
