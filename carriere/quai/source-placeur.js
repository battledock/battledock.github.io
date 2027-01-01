// LE PLACEUR : premier poste du ro-ro. Dans la cale de La Sardine, on guide le chauffeur par gestes ; il obeit a la lettre.
// Page independante : rien ici ne touche au quai. Reperes : z grandit vers la porte, l'ecran de droite est x negatif.
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,InstancedMesh,Matrix4,Quaternion,Vector3,TextureLoader,NoColorSpace,SRGBColorSpace,RepeatWrapping,MirroredRepeatWrapping,MeshBasicMaterial,PlaneGeometry,AgXToneMapping,Color} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {mat} from './bateau.js';
import {creerAtelier} from './atelier.js';
import {chargeDockers,creerDocker,tache} from './dockers.js';
import {sonPlaceur} from './placeur_son.js';
const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search),borne=(a,b,x)=>Math.min(b,Math.max(a,x)),lis=x=>{x=borne(0,1,x);return x*x*(3-2*x)};
const LV=3.55,ZT=-9,ZP=30,ZF=-26,LW=9.38,AXE=10.58,DEMI=1.29; // largeur de travee, ligne d'arret, porte, fond, empattement, essieu, demi-largeur
// ---- les trois chauffeurs de la partie
const CH=[
 {ma:3,co:'#a39c8b',nom:'Sieste & Fils',dit:'Doucement, minot. J’ai tout mon temps.',vite:1.15,lent:.42,delai:.45,x:.55,a:.03,derive:0,voisins:[0,0]},
 {ma:1,co:'#234c6d',nom:'Fada Express',dit:'Allez allez, je suis déjà en retard !',vite:1.45,lent:.55,delai:.18,x:-.75,a:-.05,derive:.05,voisins:[1,1]},
 {ma:7,co:'#2e5646',nom:'Paumé',dit:'La gauche, c’est laquelle, déjà ?',vite:1.05,lent:.42,delai:.35,x:.4,a:.06,derive:-.03,inverse:1,voisins:[1,1]}];
const toile=$('vue'),gl=new WebGLRenderer({canvas:toile,antialias:true,powerPreference:'high-performance'});gl.toneMapping=AgXToneMapping;gl.toneMappingExposure=1.42;const sc=new Scene,cam=new PerspectiveCamera(58,1,.1,160);sc.background=new Color('#1b1a18');
let net=Math.min(2,devicePixelRatio||1);const taille=()=>{gl.setPixelRatio(net);gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerHeight>innerWidth?60:44;cam.updateProjectionMatrix()};addEventListener('resize',taille);taille();
const CU=[[.62,.54,.42],[.62,.54,.42],[1.5,1.28,.96],[.46,.39,.29],[.95,.98,1.0],[.50,.43,.33]].map(c=>new Vector3(...c));
const charge=(n,w,s=NoColorSpace)=>new TextureLoader().loadAsync('quai/'+n).then(t=>{t.colorSpace=s;if(w)t.wrapS=t.wrapT=w;t.anisotropy=4;return t});
let J=null,son=null;
async function decor(){
 const[gb,vue,D]=await Promise.all([charge('grain_b.webp?v=1',RepeatWrapping),charge('cale-porte.webp?v=1',0,SRGBColorSpace),chargeDockers()]);
 const A=await creerAtelier({mat,cube:CU,grain:gb}),MI=A.fab(0,CU,1),IN=[],n=(...a)=>A.bo(...a,IN),BL='#cfc8b6',NO='#15181a',te=(a,b,r,co,ty=13,k=8)=>A.tige(a,b,r,co,ty,k,IN);
 for(let z=ZF;z<ZP+.1;z+=4)n(-10.9,10.9,-.2,0,z,Math.min(z+4,ZP+.4),'#4d5250',5);
 for(const s of[-1,1]){n(s*11-.1,s*11+.1,0,6,ZF,ZP,BL,13);for(let z=ZF+1;z<ZP;z+=3.2)n(s*10.7-.2,s*10.7+.2,0,5.9,z-.1,z+.1,'#b0aa9a',13);for(const y of[1.05,1.3])n(s*10.5-.05,s*10.5+.05,y,y+.08,ZF,ZP,'#8a1c10',13);
  n(s*5.95-.2,s*5.95+.2,0,6.1,ZP-.1,ZP+.5,'#000000',16);n(s>0?5.9:-11,s>0?11:-5.9,0,6,ZP,ZP+.4,'#1d4f6e',13);te([s*5.5,.1,ZP+2.6],[s*5.9,5.8,ZP],.05,NO,5)}
 n(-11,11,5.9,6.1,ZF,ZP,'#b0aa9a',13);for(let z=ZF+1;z<ZP;z+=3.2)n(-11,11,5.45,5.9,z-.1,z+.1,'#9a9486',13);for(const x of[-7.1,-1.8,1.8,7.1])for(let z=ZF+2.4;z<ZP-1;z+=6.4){n(x-.12,x+.12,5.32,5.42,z-.9,z+.9,NO,13);n(x-.09,x+.09,5.28,5.33,z-.85,z+.85,'#fff0cf',15)}
 n(-11,11,0,6,ZF-.2,ZF,BL,13);for(const k of[-2.5,-1.5,-.5,.5,1.5,2.5])n(k*LV-.06,k*LV+.06,0,.008,ZF+2,ZP-1,'#b8922c',5);for(let k=-3;k<=3;k++)for(let z=ZF+4;z<ZP-1;z+=4.8)n(k*LV-.12,k*LV+.12,0,.012,z-.12,z+.12,NO,5);
 // la place : ligne d'arret, butees peintes, numero de travee
 n(-1.62,1.62,.008,.016,ZT-.10,ZT+.10,'#e0c04a',5);for(const s of[-1,1])n(s*1.45-.05,s*1.45+.05,.008,.016,ZT,ZT+13.4,'#8f8a7c',5);
 // rampe dehors
 n(-5.4,5.4,-.2,.01,ZP+.4,ZP+16,'#4a4d4c',13);for(let z=ZP+1.5;z<ZP+16;z+=1.05)n(-5.2,5.2,.01,.035,z-.05,z+.05,'#5d605e',5);for(const s of[-1,1]){n(s*5.4-.25,s*5.4+.25,-.2,.7,ZP+.6,ZP+16,'#41606a',13);for(const h of[1.15,1.65])n(s*5.4-.03,s*5.4+.03,h,h+.05,ZP+.6,ZP+16,'#a8790f',13)}
 const cale=new Mesh(mergeGeometries(IN),MI);sc.add(cale);
 const fond=new Mesh(new PlaneGeometry(18,18),new MeshBasicMaterial({map:vue,toneMapped:false}));fond.rotation.y=Math.PI;fond.position.set(0,3.15,ZP+17);sc.add(fond);
 const pose=(f,ma,G=new Group)=>{const a=A.L.length,b=A.ROUES.length;f();G.add(new Mesh(mergeGeometries(A.L.splice(a)),MI));const r=A.ROUES.splice(b),o=new InstancedMesh(A.formeRoue(),MI,r.length),m=new Matrix4;r.forEach(([x,y,z,R,w],i)=>o.setMatrixAt(i,m.compose(new Vector3(x,y,z),new Quaternion,new Vector3(w,R,R))));o.frustumCulled=false;G.add(o);if(ma!=null)G.add(A.marque(ma));return G};
 // chargement deja en place, nez vers la porte ; les deux voisins de la travee apparaissent selon la partie
 const gare=(x,z,c,ma)=>{const g=pose(()=>A.remorque(0,0,c,1,ma),ma);g.rotation.y=Math.PI;g.position.set(x,0,z+13.6);const t=tache(4.2,16,.5);t.position.set(x,.02,z+6.8);sc.add(t,g);return[g,t]};
 gare(LV*2,-9.3,'#9a6a1f',5);gare(-LV*2,-8.8,'#3d4348',6);const vo=[gare(LV,ZT+.1,'#7c2a1d',2),gare(-LV,ZT-.2,'#5d2c3f',0)];
 const cam3=CH.map(c=>{const r=pose(()=>A.remorque(0,0,c.co,0,c.ma),c.ma),t=pose(()=>A.tracteur(0,0,'#a8690f',1)),b=pose(()=>{for(const s of[-.8,.8]){A.bo(s-.06,s+.06,.05,1.08,3.3,3.42,'#6b7073',5);A.bo(s-.16,s+.16,0,.06,3.2,3.52,'#4a4f52',5)}A.ROUES.push([0,-9,0,.01,.01,0])}),o=tache(4.2,16.5,.55);o.position.set(0,.022,6.8);r.add(b,o);sc.add(r,t);r.visible=t.visible=false;return{r,t,b}});
 const d=creerDocker(D,0,{mat,cube:CU});d.G.position.set(1.85,0,ZT-1.7);sc.add(d.G);
 return{vo,cam3,d}}
// ---- les gestes du placeur, face au camion : bras gauche du corps = gauche de l'ecran
const P={recule:0,doucement:0,stop:0,avance:0,gauche:0,droite:0};
function gestes(d,t,dt){for(const k in P){const v=k==='gauche'?J.cote>0:k==='droite'?J.cote<0:J.ordre===k;P[k]+=((v?1:0)-P[k])*(1-Math.exp(-dt*9))}
 d.pose('repos',t,'repos',t,1);const o=.5+.5*Math.sin(t*5.2),l=.5+.5*Math.sin(t*3),b=(c,s,w)=>{const C=c+'_UpperArm',F=c+'_Forearm',H=c+'_Hand';
  const v=(k,a,f,h=f)=>{const q=P[k]*w;if(q<.01)return;d.vise(C,...a,q);d.vise(F,...f,q);d.vise(H,...h,q)};
  v('recule',[s*.45,-.25,.85],[s*.05,.35+.75*o,.95-.75*o]);v('doucement',[s*.55,-.35,.8],[s*.25,-.25+.35*l,1],[s*.1,-.1+.2*l,1]);v('stop',[s*.75,.75,.35],[-s*.25,1,.15]);v('avance',[s*.45,-.3+.25*o,.85],[s*.1,.15+.2*o,1],[0,.9,.5]);
  const k=s>0?'gauche':'droite',q=P[k];if(q>.01){d.vise(C,s,.08+.10*o,.15,q);d.vise(F,s,.10+.25*o,.12,q);d.vise(H,s,.1+.2*o,.1,q)}};
 b('L',1,1);b('R',-1,1)}
// ---- la remorque
const depart=i=>{const c=CH[i];return{i,c,ax:c.x+0,az:11.5+3.02,psi:c.a,al:0,v:0,file:[],cmd:{o:'stop',c:0},chocs:0,t:0,tape:0,fini:0,vmax:0}};
const arriere=T=>[T.ax-Math.sin(T.psi)*(13.6-AXE),T.az-Math.cos(T.psi)*(13.6-AXE)];
function place(T){const g=J.S.cam3[T.i],nx=T.ax+Math.sin(T.psi)*AXE,nz=T.az+Math.cos(T.psi)*AXE;g.r.position.set(nx,0,nz);g.r.rotation.y=Math.PI+T.psi;if(!T.parti){const k=T.ax+Math.sin(T.psi)*LW,l=T.az+Math.cos(T.psi)*LW;g.t.position.set(k,0,l);g.t.rotation.y=Math.PI+T.psi-T.al}}
// points du pourtour contre les voisins, la cloison et la butee
const touche=T=>{const s=Math.sin(T.psi),c=Math.cos(T.psi);for(let u=-3.02;u<=10.6;u+=1.135)for(const w of[-DEMI,DEMI]){const x=T.ax+s*u+c*w,z=T.az+c*u-s*w;for(const k of[0,1]){if(!T.c.voisins[k])continue;const vx=k?-LV:LV;if(Math.abs(x-vx)<1.27&&z>ZT-.2&&z<ZT+13.7)return k?-1:1}if(Math.abs(x)>10.4)return x>0?1:-1;if(z>ZP-.3&&z<ZP+.6&&Math.abs(x)>5.7)return x>0?1:-1;if(z<ZT-1.25)return 2}return 0};
function roule(T,dt){T.t+=dt;const c=T.c;
 T.file.push([T.t+c.delai,J.ordre,J.cote]);while(T.file.length&&T.file[0][0]<=T.t){const[,o,k]=T.file.shift();T.cmd.o=o;T.cmd.c=k}
 const o=T.cmd.o,sg=o==='avance'?-1:1,vc=o==='recule'?c.vite:o==='doucement'?c.lent:o==='avance'?-.8:0;T.v+=borne(-1.5*dt,(vc?.75:1.9)*dt,vc-T.v)*(1);if(!vc&&Math.abs(T.v)<1.9*dt)T.v=0;
 // k > 0 : vers la gauche de l'ecran (x positif), donc psi diminue
 let k=T.cmd.c*(c.inverse?-1:1);const ac=-k*.34+c.derive*(Math.abs(T.v)>.1?1:0);T.al+=borne(-.55*dt,.55*dt,ac*sg-T.al);
 const av=[T.ax,T.az,T.psi],pas=T.v*dt;T.psi+=pas*Math.tan(T.al)/LW;T.ax-=Math.sin(T.psi)*pas;T.az-=Math.cos(T.psi)*pas;
 const h=touche(T);if(h){[T.ax,T.az,T.psi]=av;if(T.t-T.tape>1&&Math.abs(T.v)>.05){T.chocs++;T.tape=T.t;J.secoue=.5;son&&son.choc();dit(h===2?'Oh ! Y a plus de place, là !':['Ça, c’était pas moi.','Aïe. Le voisin va être content.','Ça a fait crac, non ?'][T.chocs%3],2600)}T.v=0;if(J.ordre!=='avance'){ordre('stop')}}
 if(arriere(T)[1]>13.5&&T.v<0){T.v=0}}
// ---- affichage
let parle=0;const dit=(t,d=3200)=>{$('dit').textContent=t;$('dit').classList.add('on');parle=performance.now()+d};
const cm=v=>Math.round(Math.abs(v)*100),met=v=>v>=5?Math.round(v)+' m':v>=1?v.toFixed(1).replace('.',',')+' m':Math.round(v*100/5)*5+' cm';
function ordre(o){if(!J||J.etat!=='jeu')return;if(J.ordre!==o)son&&son.siffle(o);J.ordre=o;for(const b of document.querySelectorAll('[data-o]'))b.classList.toggle('on',b.dataset.o===o)}
function cote(c){if(!J)return;J.cote=c;$('ga').classList.toggle('on',c>0);$('dr').classList.toggle('on',c<0)}
function lisMesures(T){const[x,z]=arriere(T),e=z-ZT,ang=T.psi;let g,h;
 if(Math.abs(e)<=.35&&Math.abs(T.v)<.02){g='Sur la ligne'}else g=e>0?'Encore '+met(e):'Trop loin de '+met(-e);
 const dx=Math.abs(x)<.12?0:x;h=Math.abs(ang)>.05?(ang>0?'Il part à droite':'Il part à gauche'):dx?(cm(dx)+' cm trop '+(dx>0?'à gauche':'à droite')):'Bien dans l’axe';
 if(g!==J.g){J.g=g;$('haut1').textContent=g}if(h!==J.h){J.h=h;$('haut2').textContent=h}$('haut1').classList.toggle('ok',Math.abs(e)<=.35);return{x,e,ang}}
const ETAPES=[['Touche « Recule »',T=>J.ordre==='recule'||J.ordre==='doucement'],['Garde le doigt sur une flèche pour le dévier',T=>J.cote],['Relâche pour qu’il redresse',T=>!J.cote],['Ralentis-le avant la ligne jaune',T=>J.ordre==='doucement'||arriere(T)[1]<ZT+1.2],['« Stop » quand il est sur la ligne',T=>J.etat!=='jeu']];
function aide(T){const a=J.aide;if(a==null)return;if(a>=ETAPES.length){$('aide').classList.remove('on');J.aide=null;return}const[t,f]=ETAPES[a];if(J.at!==a){J.at=a;J.ad=performance.now();$('aide').textContent=t;$('aide').classList.add('on')}if(f(T)&&performance.now()-J.ad>900)J.aide++}
function note(T,m){const p=Math.max(0,100-Math.max(0,Math.abs(m.x)-.05)*130-Math.max(0,Math.abs(m.e)-.08)*70-Math.max(0,Math.abs(m.ang)-.006)*420-T.chocs*18);return Math.round(p)}
const MOTS=[[92,'Au millimètre'],[78,'Propre'],[60,'Ça rentre'],[35,'C’est de travers'],[0,'On dira que c’est garé']];
function finit(T,m){J.etat='pose';const p=note(T,m);J.notes.push({nom:T.c.nom,p,x:cm(m.x),e:cm(m.e),chocs:T.chocs});cote(0);J.ordre='stop';$('jeu').classList.add('cache');$('aide').classList.remove('on');$('haut1').textContent=MOTS.find(a=>p>=a[0])[1];$('haut2').textContent=p+' %'+(T.chocs?', '+T.chocs+(T.chocs>1?' chocs':' choc'):'');$('haut1').classList.add('ok');son&&son.pose();
 dit(T.c.inverse&&p>60?'Tu vois que je savais où c’était.':p>=78?'Chapeau, collègue.':p>=60?'Ça ira pour aujourd’hui.':'Bon. Personne ne regarde.',3200);T.dep=0}
function suite(){const i=J.T.i+1;if(i>=CH.length)return bilan();commence(i)}
function commence(i){const S=J.S;S.cam3.forEach((c,k)=>{c.r.visible=c.t.visible=k===i;c.b.visible=false});CH[i].voisins.forEach((v,k)=>S.vo[k].forEach(o=>o.visible=!!v));J.T=depart(i);J.etat='jeu';J.ordre='stop';J.g=J.h='';ordre('stop');cote(0);$('num').textContent=(i+1)+' sur '+CH.length;$('jeu').classList.remove('cache');place(J.T);setTimeout(()=>dit(CH[i].dit,4200),500);if(i===0&&!J.vu)J.aide=0}
const GR=[[0,'Docker occasionnel',1],[4,'Nouveau docker',1.1],[10,'Docker',1.2],[20,'Chauffeur',1.3],[34,'Pointeur',1.4],[52,'Docker mensuel',1.55],[76,'Contremaître',1.7],[108,'Chef de service',1.9],[150,'Directeur du port',2.2],[210,'Légende du port',2.6]],grade=e=>GR.filter(g=>e>=g[0]).pop();
// la paie : 20 € par remorque parfaite, multipliee par le grade. Meme bourse et memes etoiles que le reste du jeu
async function paye(m){const C=window.COMPTE,el=$('paie');el.textContent='';if(!C)return;await C.pret;const d=C.jeu.docker||{},e0=d.etoiles||0,e=m>=85?3:m>=65?2:m>=40?1:0,g=grade(e0),so=Math.round(J.notes.reduce((a,n)=>a+n.p*.2,0)*g[2]/5)*5,re={...(d.records||{})},v=re.placeur||{p:0,e:0};re.placeur={p:Math.max(v.p||0,so),e:Math.max(v.e||0,e)};C.payer(so,{...d,etoiles:e0+e,shifts:(d.shifts||0)+1,records:re,niveaux:d.niveaux||{}});const n=grade(e0+e);
 el.innerHTML='+ '+so+' € '+[0,1,2].map(k=>`<svg viewBox="0 0 24 24" class="${k<e?'on':''}"><path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/></svg>`).join('')+(n!==g?`<small>Tu passes ${n[1].toLowerCase()} !</small>`:'')}
function bilan(){if(J.etat==='bilan')return;J.etat='bilan';const m=Math.round(J.notes.reduce((a,b)=>a+b.p,0)/J.notes.length);let r=0;try{r=+localStorage.getItem('bd_placeur')||0;if(m>r)localStorage.setItem('bd_placeur',m)}catch(e){}paye(m).catch(e=>console.warn('paie',e));
 $('total').textContent=m+' %';$('record').textContent=m>r&&r?'Nouveau record, avant : '+r+' %':r?'Ton record : '+Math.max(r,m)+' %':'Première cale chargée';$('liste').innerHTML=J.notes.map(n=>`<li><span>${n.nom.replace('&','&amp;')}</span><b>${n.p} %</b><small>${n.x} cm de côté, ${n.e} cm de la ligne${n.chocs?', '+n.chocs+(n.chocs>1?' chocs':' choc'):''}</small></li>`).join('');$('fin').classList.add('on');$('hud').classList.add('cache')}
// ---- commandes : tactile d'abord, clavier en secours
for(const b of document.querySelectorAll('[data-o]'))b.addEventListener('pointerdown',e=>{e.preventDefault();reveil();ordre(b.dataset.o)});
for(const[id,c]of[['ga',1],['dr',-1]]){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();reveil();if(J&&J.etat==='jeu'){try{b.setPointerCapture(e.pointerId)}catch(x){}cote(c)}});for(const t of['pointerup','pointercancel','lostpointercapture'])b.addEventListener(t,()=>{if(J&&J.cote===c)cote(0)})}
addEventListener('keydown',e=>{const o={ArrowDown:'recule',s:'doucement',' ':'stop',ArrowUp:'avance'}[e.key];if(o)ordre(o);if(e.key==='ArrowLeft')cote(1);if(e.key==='ArrowRight')cote(-1)});addEventListener('keyup',e=>{if(/ArrowLeft|ArrowRight/.test(e.key))cote(0)});addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('blur',()=>cote(0));
function reveil(){if(!son)son=sonPlaceur();son.reveille()}
$('rejoue').onclick=()=>{reveil();$('fin').classList.remove('on');$('hud').classList.remove('cache');J.notes=[];J.vu=1;commence(0)};
const bs=$('son'),ds=()=>{const on=sonActif();bs.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(on?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>';bs.setAttribute('aria-label',on?'Couper le son':'Mettre le son')},sonActif=()=>{try{return localStorage.getItem('bd_son')!=='0'}catch(e){return true}};ds();bs.onclick=()=>{try{localStorage.setItem('bd_son',sonActif()?'0':'1')}catch(e){}ds();reveil()};
document.addEventListener('visibilitychange',()=>{if(document.hidden){cote(0);ordre('stop')}son&&son.visible(!document.hidden)});
// ---- boucle
let av=0,tps=0,nb=0,som=0,cz=0;const oeil=new Vector3(0,3.15,ZT-8.2),but=new Vector3;
function avance(dt){tps+=dt;const T=J.T,S=J.S;
 if(J.etat==='jeu'){roule(T,dt);place(T);const m=lisMesures(T);aide(T);if(J.ordre==='stop'&&!T.v&&T.t>2&&Math.abs(m.e)<=.45&&Math.abs(m.x)<.75&&Math.abs(m.ang)<.14){T.fini+=dt;if(T.fini>1.1)finit(T,m)}else T.fini=0}
 else if(J.etat==='pose'){T.dep+=dt;const c=S.cam3[T.i];c.b.visible=T.dep>1;if(T.dep>1.6){T.parti=1;const a=c.t.rotation.y,v=borne(0,3.2,(T.dep-1.6)*1.4)*dt;c.t.position.x-=Math.sin(a)*v;c.t.position.z-=Math.cos(a)*v;c.t.rotation.y+=(Math.PI-a)*Math.min(1,dt*.8)}if(T.dep>5.2)suite()}
 gestes(S.d,tps,dt);const z=arriere(T)[1],pr=lis((z-ZT)/16);S.d.G.position.z=ZT-1.7+pr*1.6;S.d.G.rotation.y=-.18-.10*pr;
 J.secoue=Math.max(0,J.secoue-dt*1.6);const q=J.secoue*J.secoue*.12;cam.position.set(oeil.x+Math.sin(tps*41)*q,oeil.y+Math.sin(tps*53)*q,oeil.z);but.set(T.ax*.25,1.0+.35*pr,ZT+3+pr*9);cam.lookAt(but);
 if(parle&&performance.now()>parle){parle=0;$('dit').classList.remove('on')}son&&son.moteur(J.etat==='jeu'?Math.abs(T.v):J.etat==='pose'&&T.dep>1.6?1:0,J.etat==='jeu'&&T.v>.05,lis(1-(z-ZT)/26))}
function boucle(t){const br=(t-av)/1000||0;av=t;avance(Math.min(.05,br));gl.render(sc,cam);if(br<1&&!document.hidden){nb++;som+=br;if(som>1.5){const f=nb/som;if(f<48&&net>1.1){net=Math.max(1.1,net-.2);taille()}nb=som=0}}if(!window.__fige)requestAnimationFrame(boucle)}
decor().then(S=>{J={S,T:null,etat:'jeu',ordre:'stop',cote:0,notes:[],secoue:0,aide:null};commence(0);avance(0);gl.render(sc,cam);document.body.classList.add('pret');window.__pret=1;window.__p={J,cam,gl,sc,avance,ordre,cote,arriere,commence,info:gl.info,rend(){gl.render(sc,cam)}};requestAnimationFrame(boucle)}).catch(e=>{console.error(e);window.__panne&&window.__panne()});
