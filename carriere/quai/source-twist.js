// LES TWISTS : le poste des dockers sous le Portique 3. Un doigt : tourner la poignee, tirer, lancer au bac, lever le bras.
// Page independante. Le quai derriere est une vraie vue du jeu prise depuis cet endroit : l'oeil ne bouge pas, il tourne.
// Repere : l'oeil est en (0,1.55,0) et regarde vers z negatif ; la droite est x positif.
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Vector3,Raycaster,Vector2,Plane,TextureLoader,NoColorSpace,SRGBColorSpace,RepeatWrapping,MeshBasicMaterial,MeshLambertMaterial,PlaneGeometry,CylinderGeometry,SphereGeometry,BoxGeometry,AgXToneMapping,CanvasTexture,DirectionalLight,BufferGeometry,BufferAttribute,Points,PointsMaterial,InstancedMesh,Matrix4,Quaternion} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {mat} from './bateau.js';
import {creerAtelier} from './atelier.js';
import {chargeDockers,creerDocker,tache} from './dockers.js';
import {sonTwist} from './twist_son.js';
const $=i=>document.getElementById(i),borne=(a,b,x)=>Math.min(b,Math.max(a,x)),lis=x=>{x=borne(0,1,x);return x*x*(3-2*x)},mel=(a,b,k)=>a+(b-a)*k;
const OEIL=1.55,ZB=-2.45,CX=1.13,YT=1.45,LG=12.19,BAC=[0,-1.62],HB=.46,HAUT=15;
// ---- six boites : trois a deshabiller, une capricieuse, deux a habiller
const BO=[
 {nom:'Peuchère Line',co:'#8a2a1c',sens:'sort',dit:'Doucement les basses, on commence tranquille.',or:1},
 {nom:'Oursin Cargo',co:'#23506e',sens:'sort',dit:'Allez, celle-là elle est facile.',or:-1},
 {nom:'Ça Arrive',co:'#a06d1c',sens:'sort',dit:'Elle a fait trois fois le tour du monde, celle-là.',or:1,rouille:1},
 {nom:'Demain Maritime',co:'#2c5a45',sens:'sort',dit:'Ça souffle un peu là-haut.',or:-1,vent:.085,ev:1},
 {nom:'Fada Express',co:'#9a958a',sens:'entre',dit:'Celle-là repart. Mets-lui ses twists.',or:1},
 {nom:'Tranquille & Fils',co:'#5f2f45',sens:'entre',dit:'Dernière. Le mistral se lève, accroche-toi.',or:-1,vent:.07}];
const toile=$('vue'),gl=new WebGLRenderer({canvas:toile,antialias:true,powerPreference:'high-performance'});gl.toneMapping=AgXToneMapping;gl.toneMappingExposure=1.42;const sc=new Scene,cam=new PerspectiveCamera(60,1,.1,120);cam.rotation.order='YXZ';cam.position.set(0,OEIL,0);
let net=Math.min(2,devicePixelRatio||1),large=false;const taille=()=>{gl.setPixelRatio(net);gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;large=innerWidth>innerHeight};addEventListener('resize',taille);taille();
const CU=[[.50,.47,.44],[.74,.58,.44],[.66,.72,.80],[.20,.165,.13],[.62,.52,.43],[.46,.47,.50]].map(c=>new Vector3(...c));
const so=new DirectionalLight('#ffb878',1.35);so.position.set(-.80,.42,.62);sc.add(so);
const charge=(n,s=NoColorSpace)=>new TextureLoader().loadAsync('quai/'+n).then(t=>{t.colorSpace=s;t.anisotropy=4;return t});
let J=null,son=null;
// ---- le decor
const toileT=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=8;return t};
function porte(b,i){let g=i*77+5;const al=()=>(g=(g*16807)%2147483647)/2147483647;return toileT(1024,1088,(k,w,h)=>{k.fillStyle=b.co;k.fillRect(0,0,w,h);
  // ondes verticales de la tole, deux battants
  for(const x0 of[30,522]){for(let j=0;j<8;j++){const x=x0+12+j*58,l=46;const d=k.createLinearGradient(x,0,x+l,0);d.addColorStop(0,'rgba(0,0,0,.42)');d.addColorStop(.18,'rgba(0,0,0,.20)');d.addColorStop(.5,'rgba(255,240,215,.05)');d.addColorStop(.84,'rgba(255,240,215,.20)');d.addColorStop(1,'rgba(0,0,0,.12)');k.fillStyle=d;k.fillRect(x,44,l,h-88)}}
  k.fillStyle='rgba(10,10,12,.85)';k.fillRect(508,20,9,h-40);k.strokeStyle='rgba(10,10,12,.55)';k.lineWidth=7;k.strokeRect(24,24,w-48,h-48);
  // le nom, peint au pochoir puis use
  k.textAlign='center';k.textBaseline='middle';k.fillStyle='rgba(240,232,212,.93)';const m=b.nom.split(' ');const t=m.length>2?[m[0],m.slice(1).join(' ')]:m;t.forEach((s,j)=>{let c=150;k.font='700 '+c+'px Oswald';while(k.measureText(s.toUpperCase()).width>w-210&&c>60){c-=4;k.font='700 '+c+'px Oswald'}k.fillText(s.toUpperCase(),w/2,300+j*168)});
  k.font='500 38px Oswald';k.textAlign='left';k.fillText('BDKU '+(204618+i*7351)+' '+(i+3),560,84);k.fillText('45G1',560,128);k.font='500 24px Oswald';['MAX. 30 480 KG','TARE  3 820 KG','NET  26 660 KG'].forEach((s,j)=>k.fillText(s,566,700+j*32));
  k.globalCompositeOperation='source-atop';for(let j=0;j<900;j++){k.fillStyle=`rgba(20,14,10,${al()*.10})`;const s=2+al()*22;k.fillRect(al()*w,al()*h,s,1+al()*6)}
  const ro=b.rouille?1:.35;for(let j=0;j<70*ro;j++){const x=al()<.6?(al()<.5?al()*60:w-al()*60):al()*w,y=al()<.7?h-40-al()*190:40+al()*h*.8,r=6+al()*34*ro,d=k.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,'rgba(96,42,16,.85)');d.addColorStop(.6,'rgba(110,52,20,.5)');d.addColorStop(1,'rgba(110,52,20,0)');k.fillStyle=d;k.fillRect(x-r,y-r,2*r,2*r);const c=k.createLinearGradient(0,y,0,y+r*6);c.addColorStop(0,'rgba(104,48,18,.38)');c.addColorStop(1,'rgba(104,48,18,0)');k.fillStyle=c;k.fillRect(x-r*.22,y,r*.44,r*6)}
  const s=k.createLinearGradient(0,h-240,0,h);s.addColorStop(0,'rgba(26,20,15,0)');s.addColorStop(1,'rgba(26,20,15,.45)');k.fillStyle=s;k.fillRect(0,h-240,w,240)})}
async function decor(){
 const[gb,plan,D]=await Promise.all([charge('grain_b.webp?v=1').then(t=>{t.wrapS=t.wrapT=RepeatWrapping;return t}),charge('twist-quai.webp?v=1',SRGBColorSpace),chargeDockers(),document.fonts.load('700 40px Oswald'),document.fonts.load('500 40px Oswald')]);
 const A=await creerAtelier({mat,cube:CU,grain:gb}),peau=A.fab(0,CU,0),f0=peau.onBeforeCompile;peau.onBeforeCompile=s=>{f0(s);s.vertexShader=s.vertexShader.replace('wq=modelMatrix*wq;wP=wq.xyz;','wP=wq.xyz;')};peau.customProgramCacheKey=()=>'twist';
 // le quai, photographie du jeu : 190 degres de large
 {const g=new PlaneGeometry(1,1,76,44),p=g.attributes.position;for(let i=0;i<p.count;i++){const lo=p.getX(i)*190*Math.PI/180,la=p.getY(i)*110*Math.PI/180;p.setXYZ(i,60*Math.sin(lo)*Math.cos(la),60*Math.sin(la),-60*Math.cos(lo)*Math.cos(la))}const o=new Mesh(g,new MeshBasicMaterial({map:plan,toneMapped:false,depthWrite:false,depthTest:false}));o.position.set(0,OEIL,0);o.frustumCulled=false;o.renderOrder=-5;sc.add(o)}
 // le conteneur : origine au milieu du bas de la face avant
 const boite=new Group;sc.add(boite);const NO='#15181a',corps=BO.map((b,i)=>{const G=new Group,P=[],n=(...a)=>A.bo(...a,P),t=(a,c,r,co,ty=13,k=10)=>A.tige(a,c,r,co,ty,k,P),f='#'+b.co.slice(1);
  n(-1.16,1.16,.14,2.52,-LG+.1,-.05,f,13);for(const s of[-1,1]){n(s*1.19-.035,s*1.19+.035,.0,.16,-LG+.18,-.17,f,13);n(s*1.14-.08,s*1.14+.08,.12,2.47,-.13,.0,f,13);for(const y of[0,2.47])for(const z of[-.178,-LG])n(s*1.13-.09,s*1.13+.09,y,y+.12,z,z+.178,i===4?'#77736a':f,13);
   // trous des pieces de coin
   for(const y of[.06,2.53]){const e=new CylinderGeometry(.040,.040,.006,18);e.rotateX(Math.PI/2);e.scale(1.,.62,1);e.translate(s*1.13,y,.002);A.met(e,'#07080a',13,P)}{const e=new CylinderGeometry(.045,.045,.004,18);e.scale(.62,1,1.15);e.translate(s*1.13,-.001,-.089);A.met(e,'#07080a',13,P)}}
  n(-1.05,1.05,.02,.14,-.10,-.0,f,13);n(-1.05,1.05,2.47,2.59,-.10,0,f,13);for(let z=-.6;z>-LG;z-=.62)n(-1.16,1.16,.02,.14,z-.05,z+.05,'#33302c',13);n(-1.17,1.17,.13,.15,-LG+.1,-.05,'#4a3a2a',13);
  // barres, came et poignees des portes
  for(const x of[-.86,-.34,.34,.86]){t([x,.05,.045],[x,2.54,.045],.019,'#8b908e',5,10);for(const y of[.06,2.53])n(x-.05,x+.05,y-.035,y+.035,.0,.06,'#6d7274',5);for(const y of[.45,1.32,2.1])n(x-.045,x+.045,y-.03,y+.03,.0,.072,'#5d6264',5);const s=Math.sign(x)*(Math.abs(x)>.5?-1:-1);n(Math.min(x,x+s*.30),Math.max(x,x+s*.30),1.02,1.055,.055,.072,'#9a9f9c',5);n(x+s*.26-.03,x+s*.26+.03,.99,1.085,.0,.06,'#6d7274',5)}
  for(const s of[-1,1])for(const y of[.35,.95,1.6,2.25]){n(s*1.05-.04,s*1.05+.04,y-.06,y+.06,-.02,.03,f,13);t([s*1.06,y-.075,.02],[s*1.06,y+.075,.02],.018,'#4a4f50',5,8)}
  const m=new Mesh(mergeGeometries(P),peau);G.add(m);const mp=new MeshLambertMaterial({map:porte(b,i)});mp.onBeforeCompile=s=>mat(s,CU);mp.customProgramCacheKey=()=>'porte';const pl=new Mesh(new PlaneGeometry(2.1,2.33),mp);pl.position.set(0,1.305,.003);G.add(pl);G.visible=false;boite.add(G);return G});
 // palonnier et cables
 const pal=new Group;{const P=[],n=(...a)=>A.bo(...a,P),JA='#b0591a';n(-.35,.35,.10,.42,-LG+.1,-.1,JA,13);for(const z of[-.16,-LG+.16]){n(-1.22,1.22,.02,.40,z-.16,z+.16,JA,13);for(const s of[-1,1])n(s*1.16-.1,s*1.16+.1,-.16,.25,z-.10,z+.10,NO,13)}n(-1.0,1.0,.42,.95,-8,-4.2,'#a8690f',13);const c=new CylinderGeometry(.022,.022,30,5);for(const x of[-.85,.85])for(const z of[-4.7,-7.5])for(const e of[-.3,.3])A.met(c.clone().translate(x,15.9,z+e),'#15181a',5,P);pal.add(new Mesh(mergeGeometries(P),peau));sc.add(pal)}
 // un twist : plateau, collet, deux tetes, poignee a boule. Origine : la face qui touche le conteneur.
 const forme=(vieux)=>{const P=[],g1=vieux?'#6d4a33':'#8f9592',g2=vieux?'#7a4322':'#a4a9a5',co=vieux?'#8c3f14':'#d0680f';A.bo(-.088,.088,-.040,-.002,-.105,.105,g1,5,P);const cy=(r0,r1,h,y,c,k=16,sx=1,sz=1)=>{const g=new CylinderGeometry(r1,r0,h,k);g.scale(sx,1,sz);g.translate(0,y,0);A.met(g,c,5,P)};cy(.064,.064,.052,-.066,g2);cy(.070,.070,.012,-.096,g1);cy(.040,.040,.03,-.115,g1);cy(.022,.058,.062,-.158,g2,16,.72,1.25);cy(.058,.020,.062,.040,g2,16,.72,1.25);for(const s of[-1,1]){const e=new CylinderGeometry(.011,.011,.012,6);e.translate(s*.066,.004,.084);A.met(e,'#5d6264',5,P)}
  const H=[];A.tige([0,-.066,.05],[0,-.070,.235],.0135,co,13,10,H);const b=new SphereGeometry(.027,14,10);b.translate(0,-.070,.245);A.met(b,co,13,H);A.bo(-.024,.024,-.086,-.046,.045,.075,co,13,H);return[mergeGeometries(P),mergeGeometries(H)]},FO=[forme(0),forme(1)];
 const twist=()=>{const G=new Group,c=new Mesh(FO[0][0],peau),h=new Mesh(FO[0][1],peau);G.add(c,h);G.visible=false;sc.add(G);return{G,c,h,vieux(v){c.geometry=FO[v?1:0][0];h.geometry=FO[v?1:0][1]}}},TW=[twist(),twist()];
 // le bac
 const bac=new Group;{const P=[],n=(...a)=>A.bo(...a,P),BL='#245a78',w=.44,d=.32;n(-w,w,.10,.14,-d,d,'#1b2226',13);for(const s of[-1,1]){n(s*w-.02,s*w+.02,.10,HB,-d,d,BL,13);n(-w,w,.10,HB,s*d-.02,s*d+.02,BL,13);n(s*w-.035,s*w+.035,HB-.03,HB+.02,-d-.03,d+.03,'#2f7196',13);n(-w,w,HB-.03,HB+.02,s*d-.035,s*d+.035,'#2f7196',13);n(s*.28-.07,s*.28+.07,0,.10,-d,d,'#1b2226',13);for(const k of[-.22,0,.22])n(k-.02,k+.02,.12,HB-.03,s*d-.03,s*d+.03,'#1d4c66',13)}bac.add(new Mesh(mergeGeometries(P),peau));const e=new Mesh(new PlaneGeometry(.62,.16),new MeshBasicMaterial({map:toileT(512,132,(k,w,h)=>{k.font='700 104px Oswald';k.textAlign='center';k.textBaseline='middle';k.fillStyle='#e9dfc8';k.fillText('TWISTS',w/2,h*.55);k.globalCompositeOperation='destination-out';for(let i=0;i<160;i++){k.globalAlpha=Math.random()*.6;k.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*12,1+Math.random()*4)}}),transparent:true,toneMapped:false,color:'#9b9382'}));e.position.set(0,.285,d+.034);bac.add(e);bac.position.set(BAC[0],0,BAC[1]);sc.add(bac)}
 // twists deja ranges
 const RG=[];{const g=mergeGeometries([FO[0][0],FO[0][1]]),q=new Quaternion,m=new Matrix4,e=new Vector3,u=new Vector3(1,1,1);const o=new InstancedMesh(g,peau,22);let s=31;const al=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<22;i++){const k=i/22;q.setFromAxisAngle(e.set(al()-.5,al()-.5,al()-.5).normalize(),al()*6);m.compose(new Vector3((al()-.5)*.58,.20+k*.17,(al()-.5)*.34),q,u);o.setMatrixAt(i,m)}o.count=10;o.frustumCulled=false;bac.add(o);RG.push(o)}
 const so1=tache(4.2,LG+3,.55);so1.position.set(0,.02,ZB-LG/2);so1.renderOrder=1;sc.add(so1);const so2=tache(1.5,1.2,.75);so2.position.set(BAC[0],.02,BAC[1]);so2.renderOrder=1;sc.add(so2);
 const d=creerDocker(D,0,{mat,cube:CU}),ami=creerDocker(D,1,{mat,cube:CU});sc.add(d.G,ami.G);
 // poussiere et ecailles de rouille
 const rond=toileT(64,64,k=>{const r=k.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.4,'rgba(255,255,255,.45)');r.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=r;k.fillRect(0,0,64,64)});
 const nuee=(n,taille,co,o,map)=>{const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(n*3).fill(-9),3));const p=new Points(g,new PointsMaterial({size:taille,map,color:co,transparent:true,opacity:o,depthWrite:false,toneMapped:false}));p.frustumCulled=false;p.renderOrder=20;sc.add(p);return{p,n,v:new Float32Array(n*3),t:9}};
 return{boite,corps,pal,TW,bac,RG:RG[0],so1,d,ami,pous:nuee(70,.75,'#8d7c68',0,rond),ecl:nuee(36,.022,'#b5622a',1,null)}}
const jaillit=(N,x,y,z,f)=>{const a=N.p.geometry.attributes.position.array;for(let i=0;i<N.n;i++){const[px,py,pz,vx,vy,vz]=f(i/N.n);a.set([x+px,y+py,z+pz],i*3);N.v.set([vx,vy,vz],i*3)}N.t=0};
// ---- le geste des bras : deux os, le coude vers le bas
const S0=new Vector3,F0=new Vector3,H0=new Vector3,DD=new Vector3,PO=new Vector3,EL=new Vector3,W2=new Vector3;
function bras(d,c,T,w,px=0){if(w<=.01)return;const U=d.bone(c+'_UpperArm'),F=d.bone(c+'_Forearm'),H=d.bone(c+'_Hand');d.G.updateMatrixWorld(true);S0.setFromMatrixPosition(U.matrixWorld);F0.setFromMatrixPosition(F.matrixWorld);H0.setFromMatrixPosition(H.matrixWorld);const a=S0.distanceTo(F0),b=F0.distanceTo(H0);DD.copy(T).sub(S0);T=W2.copy(T).addScaledVector(DD.normalize(),-.085);DD.copy(T).sub(S0);const l=borne(.1,(a+b)*.995,DD.length());DD.normalize();const co=borne(-1,1,(a*a+l*l-b*b)/(2*a*l)),si=Math.sqrt(1-co*co);PO.set(px,-1,.25);PO.addScaledVector(DD,-PO.dot(DD)).normalize();EL.copy(DD).multiplyScalar(co).addScaledVector(PO,si);d.vise(c+'_UpperArm',EL.x,EL.y,EL.z,w);d.G.updateMatrixWorld(true);F0.setFromMatrixPosition(F.matrixWorld);DD.copy(T).sub(F0);d.vise(c+'_Forearm',DD.x,DD.y,DD.z,w);d.vise(c+'_Hand',DD.x,DD.y*.5+.03,DD.z,w)}
// ---- affichage
let parle=0,cri=0;const dit=(t,d=3000)=>{$('dit').textContent=t;$('dit').classList.add('on');parle=performance.now()+d;son&&son.voix()},tremble=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const crie=(t,fort)=>{const e=$('cri');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');e.classList.toggle('fort',!!fort);cri=performance.now()+(fort?2600:1200)};
const SENS={droite:-90,gauche:90,bas:0,haut:180};let aide='';
function guide(s,t,u){const k=s?s+t:'';if(k===aide)return;aide=k;const g=$('guide');if(!s){g.classList.remove('on');return}$('fleche').style.transform=`rotate(${SENS[s]}deg)`;$('g1').textContent=t;$('g2').textContent=u||'';g.classList.add('on')}
// ---- la partie
const B=()=>BO[J.i],cote=()=>J.c?1:-1,coin=(c,v=new Vector3)=>v.set((c?1:-1)*CX+J.sx,J.y,ZB-.089);
function commence(i){if(!i){J.notes=[];J.gain=0;J.serie=0;J.panier=0;J.S.RG.count=10;$('bourse').textContent='0 €'}J.i=i;const b=B(),sort=b.sens==='sort';J.S.corps.forEach((c,k)=>c.visible=k===i);J.etat='arrive';J.t=0;J.y=sort?HAUT:0;J.yp=sort?HAUT+2.59:HAUT;J.c=0;J.tb=0;J.rate=0;J.pen=0;J.ev=0;J.co=[0,1].map(k=>({e:sort?'mis':'vide',r:0,vx:b.rouille&&k===1?3:0,sg:0}));J.S.TW.forEach((t,k)=>{t.vieux(b.rouille&&k===1);t.G.visible=sort;t.rot=0;t.G.quaternion.identity()});J.main=null;J.pris=null;$('num').textContent=(i+1)+' sur '+BO.length;J.S.d.px=-1.6;J.S.d.pz=-2.1;guide();setTimeout(()=>{if(J.i===i)dit(b.dit,3000)},500)}
const appris=()=>J.i>(B().sens==='sort'?1:4);
const fini=c=>c.e==='range'||c.e==='sol'||c.e==='verrou';
function coinFini(){const k=J.co.findIndex(c=>!fini(c));J.pris=null;if(k<0){J.etat='signe';J.t=0;crie(J.co.some(c=>c.e==='sol')?'C’est dégagé':'Coins finis');return}J.c=k;J.tc=0}
function clac(c){c.e=B().sens==='sort'?'libre':'verrou';son&&son.clac();tremble(25);if(c.e==='verrou'){crie('Verrouillé');J.att=.45}else J.lib=[J.der[0],J.der[1]]}
function signe(){if(J.etat!=='signe'||J.bras)return;J.bras=.01;son&&son.cran();dit(['C’est bon pour moi !','Envoie !','Descends, descends…','Vas-y, pose !','Hisse !','Enlève, c’est bon !'][J.i],1800)}
function crieStop(){J.ev=3;son&&son.voix();crie('Oh ! Arrête !');dit('Pardon, j’ai éternué sur la manette.',2400);tremble(30)}
function finit(){const t=J.tb,b=B(),n=b.sens==='sort'?11:12,p=Math.round(borne(0,100,100-Math.max(0,t-n)*2.4-J.rate*16-J.pen));J.serie=p>=80?J.serie+1:0;const sr=J.serie>1?J.serie:0,g=Math.round(p*.14)+sr;J.gain+=g;J.notes.push({nom:b.nom,p,t:Math.round(t),rate:J.rate,g});$('bourse').textContent=J.gain+' €';$('bourse').classList.remove('on');void $('bourse').offsetWidth;$('bourse').classList.add('on');crie('+ '+g+' €'+(sr?', série de '+sr:''),0);son&&son.gagne(J.serie)}
const GR=[[0,'Docker occasionnel',1],[4,'Nouveau docker',1.1],[10,'Docker',1.2],[20,'Chauffeur',1.3],[34,'Pointeur',1.4],[52,'Docker mensuel',1.55],[76,'Contremaître',1.7],[108,'Chef de service',1.9],[150,'Directeur du port',2.2],[210,'Légende du port',2.6]],grade=e=>GR.filter(g=>e>=g[0]).pop();
async function paye(m){const C=window.COMPTE,el=$('paie');el.textContent='';if(!C)return;await C.pret;const d=C.jeu.docker||{},e0=d.etoiles||0,e=m>=85?3:m>=65?2:m>=40?1:0,g=grade(e0),s=Math.round(J.gain*g[2]),re={...(d.records||{})},v=re.twists||{p:0,e:0};re.twists={p:Math.max(v.p||0,s),e:Math.max(v.e||0,e)};C.payer(s,{...d,etoiles:e0+e,shifts:(d.shifts||0)+1,records:re,niveaux:d.niveaux||{}});const n=grade(e0+e);
 el.innerHTML='+ '+s+' € '+[0,1,2].map(k=>`<svg viewBox="0 0 24 24" class="${k<e?'on':''}"><path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/></svg>`).join('')+(n!==g?`<small>Tu passes ${n[1].toLowerCase()} !</small>`:'')}
function bilan(){if(J.etat==='bilan')return;J.etat='bilan';guide();const m=Math.round(J.notes.reduce((a,b)=>a+b.p,0)/J.notes.length);let r=0;try{r=+localStorage.getItem('bd_twists')||0;if(m>r)localStorage.setItem('bd_twists',m)}catch(e){}paye(m).catch(e=>console.warn('paie',e));
 $('total').textContent=m+' %';$('record').textContent=m>r&&r?'Nouveau record, avant : '+r+' %':r?'Ton record : '+Math.max(r,m)+' %':'Première bordée finie';$('liste').innerHTML=J.notes.map(n=>`<li><span>${n.nom.replace('&','&amp;')}</span><b>${n.p} %</b><small>${n.t} secondes${n.rate?', '+n.rate+' à côté du bac':''}</small></li>`).join('');$('fin').classList.add('on');$('hud').classList.add('cache')}
// ---- le doigt
const ray=new Raycaster,sou=new Vector2,plan=new Plane,N0=new Vector3(0,ZB-.089+.10-BAC[1],0),V=new Vector3,W=new Vector3;
// plan de la main : du coin du conteneur jusqu'au-dessus du bac
{const a=new Vector3(0,1.40,ZB+.05),b=new Vector3(1,1.40,ZB+.05),c=new Vector3(0,.62,BAC[1]);plan.setFromCoplanarPoints(a,b,c)}
const vers=(x,y,o)=>{sou.set(x/innerWidth*2-1,1-y/innerHeight*2);cam.updateMatrixWorld();ray.setFromCamera(sou,cam);return ray.ray.intersectPlane(plan,o)};
function debut(x,y,t){if(J.etat==='signe'){J.d0=[x,y];J.main={};return}J.main={x0:x,y0:y,x,y,t0:t,h:[[t,x,y]],ax:0};J.der=[x,y];const c=J.co[J.c];if(J.etat!=='coin')return;J.r0=c.r;if(c.e==='main'){J.dec=null}else if(c.e==='vide'&&J.tc>.25){c.e='main';J.dec=null;c.p=new Vector3(BAC[0],.45,BAC[1]);J.S.TW[J.c].G.visible=true;J.S.RG.count=Math.max(4,J.S.RG.count-1);son&&son.cran()}else if(c.e==='libre')J.lib=[x,y]}
function suit(x,y,t){if(!J.main)return;if(J.etat==='signe'){if(J.d0&&J.d0[1]-y>62)signe();return}const m=J.main;if(!m.h)return;const dx=x-m.x;m.x=x;m.y=y;J.der=[x,y];m.h.push([t,x,y]);if(m.h.length>12)m.h.shift();m.ax=Math.max(m.ax,Math.hypot(x-m.x0,y-m.y0));if(J.etat!=='coin'||J.ev===1)return;const c=J.co[J.c],b=B(),s=b.or*(b.sens==='sort'?1:-1),pas=dx*s/(.34*Math.min(innerWidth,480));
 if(c.e==='mis'||c.e==='pose'){const a=c.r;let n=c.r+pas;if(c.vx){n=borne(.0,.34,n);const sg=Math.sign(dx);if((n>=.33&&c.sg<=0)||(n<=.05&&c.sg>0)){if(n>=.33){c.vx--;son&&son.grince();tremble(18);coin(J.c,V);jaillit(J.S.ecl,V.x,V.y-.06,V.z+.06,()=>[(Math.random()-.5)*.16,0,(Math.random()-.5)*.16,(Math.random()-.5)*.5,Math.random()*.4,Math.random()*.5]);if(!c.vx)crie('Il vient !')}c.sg=n>=.33?1:-1}}c.r=borne(0,1,n);if((c.r*9|0)!==(a*9|0))son&&son.cran();if(c.r>=.995){c.r=1;clac(c)}}
 else if(c.e==='libre'&&J.lib&&y-J.lib[1]>22){c.e='main';coin(J.c,V);c.p=V.clone();vers(x,y,W);J.dec=V.clone().sub(W);J.S.RG;guide()}}
function lache(x,y,t,annule){const m=J.main;J.main=null;J.d0=null;if(!m||!m.h)return;if(J.etat!=='coin')return;if(J.ev===1){if(!annule&&m.ax<30)crieStop();return}const c=J.co[J.c];if(c.e!=='main'||B().sens!=='sort'||annule)return;
 // vitesse du doigt sur les 110 dernieres millisecondes
 const z=m.h[m.h.length-1],h=m.h.filter(a=>z[0]-a[0]<130),a=h.length>1?h[0]:m.h[Math.max(0,m.h.length-2)];const dt=t-z[0]>220?9:Math.max(.016,(z[0]-a[0])/1000);vers(a[1],a[2],V);vers(x,y,W);W.sub(V).multiplyScalar(1/dt);const v=W.length(),p=c.p;
 if(v<.5){if(Math.abs(p.x-BAC[0])<.5&&p.y<1.15){lance(c,BAC[0]+(p.x-BAC[0])*.3,1);return}return}
 if(W.y>1.2&&Math.abs(W.x)<.4)return;
 // ou tomberait-il ?
 const vy=borne(-4,2.6,W.y*.55),T=(vy+Math.sqrt(vy*vy+2*9.8*Math.max(.05,p.y-HB)))/9.8,x1=p.x+borne(-4,4,W.x*.62)*T;const e=x1-BAC[0];lance(c,Math.abs(e)<.72?BAC[0]+e*.35:x1,Math.abs(e)<.72,vy)}
function lance(c,x1,bon,vy=.6){const p=c.p,T=Math.max(.22,(vy+Math.sqrt(vy*vy+2*9.8*Math.max(.05,p.y-(bon?HB-.1:.06))))/9.8);c.e='vole';c.bon=bon;c.T=T;c.t=0;c.loin=Math.abs(p.x-BAC[0])>.55;c.v=new Vector3((x1-p.x)/T,vy,((bon?BAC[1]:BAC[1]+.1)-p.z)/T);c.w=new Vector3(3+Math.random()*4,(Math.random()-.5)*5,-c.v.x*3);J.att=.0}
let id=null;toile.addEventListener('pointerdown',e=>{e.preventDefault();reveil();if(!J||id!==null||J.etat==='bilan')return;id=e.pointerId;try{toile.setPointerCapture(id)}catch(x){}debut(e.clientX,e.clientY,e.timeStamp)});
toile.addEventListener('pointermove',e=>{if(e.pointerId===id)suit(e.clientX,e.clientY,e.timeStamp)});
for(const k of['pointerup','pointercancel','lostpointercapture'])toile.addEventListener(k,e=>{if(e.pointerId!==id)return;id=null;lache(e.clientX,e.clientY,e.timeStamp,k!=='pointerup')});
addEventListener('contextmenu',e=>e.preventDefault());
function reveil(){if(!son)son=sonTwist();son.reveille()}
$('rejoue').onclick=()=>{reveil();$('fin').classList.remove('on');$('hud').classList.remove('cache');commence(0)};
const bs=$('son'),sonActif=()=>{try{return localStorage.getItem('bd_son')!=='0'}catch(e){return true}},ds=()=>{const on=sonActif();bs.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(on?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>';bs.setAttribute('aria-label',on?'Couper le son':'Mettre le son')};ds();bs.onclick=()=>{try{localStorage.setItem('bd_son',sonActif()?'0':'1')}catch(e){}ds();reveil()};
document.addEventListener('visibilitychange',()=>{son&&son.visible(!document.hidden)});
// ---- ce que l'on conseille, seulement tant que ce n'est pas appris
function conseille(){if(J.etat==='signe'){if(J.bras||J.t<.35)return guide();return guide('haut',B().sens==='sort'?'Lève le bras, il pose':'Lève le bras, il hisse','Glisse vers le haut')}if(J.etat!=='coin')return guide();if(J.ev===1)return guide();const b=B(),c=J.co[J.c],ou=b.or*(b.sens==='sort'?1:-1)>0?'droite':'gauche';if(J.main&&J.main.ax>24&&c.e!=='libre'&&!c.vx)return guide();
 if(c.e==='mis'){if(c.vx)return guide(ou,'Il est grippé','Fais aller et venir la poignée');if(!appris()||J.tc>3)return guide(ou,'Tourne la poignée','Glisse vers la '+ou)}
 else if(c.e==='libre'){if(!appris()||J.tc>6)return guide('bas','Tire-le vers le bas','')}
 else if(c.e==='main'&&b.sens==='sort'){if(!appris()||J.tc>6)return guide(J.c?'gauche':'droite','Lance-le dans le bac','Un geste vif, et lâche')}
 else if(c.e==='vide'){if(!appris()||J.tc>3)return guide('haut','Prends un twist','Porte-le jusqu’au coin du conteneur')}
 else if(c.e==='pose'){if(!appris()||J.tc>6)return guide(ou,'Verrouille','Glisse vers la '+ou)}guide()}
// ---- boucle
let av=0,tps=0,nb=0,som=0;const VU={y:0,p:.28,f:66},M=new Vector3,M2=new Vector3,Q0=new Quaternion,Q1=new Quaternion;
function avance(dt){tps+=dt;const S=J.S,b=B(),sort=b.sens==='sort';J.t+=dt;let vt=0;const amp=(b.vent||.012)*(J.etat==='coin'||J.etat==='signe'?1:.5);J.sx=amp*Math.sin(tps*(b.vent?1.45:.9))*(J.y>.05?1:0);
 if(J.etat==='arrive'){if(sort){const k=borne(0,1,J.t/2.7);J.y=YT+(HAUT-YT)*Math.pow(1-k,2.6);J.yp=J.y+2.59;vt=1-k;if(k>=1){J.etat='coin';J.tc=0}}else{const k=borne(0,1,J.t/2.1);if(k<1){J.yp=2.59+(HAUT-2.59)*Math.pow(1-k,2.4);vt=1-k}else{if(!J.ac){J.ac=1;son&&son.clac()}const q=lis((J.t-2.35)/1.2);J.y=YT*q;J.yp=J.y+2.59;vt=q<1?.7:0;if(q>=1){J.etat='coin';J.tc=0;J.ac=0}}}}
 else if(J.etat==='coin'){J.tb+=dt;J.tc+=dt;const c=J.co[J.c];
  if(b.ev&&!J.ev&&J.c===1&&c.r>.25&&c.e==='mis'){J.ev=1;J.te=0;crie('Il descend tout seul ! Tape pour crier',1);tremble([30,40,30])}
  if(J.ev===1){J.te+=dt;J.y=YT-.42*lis(J.te/3.6);vt=.5;if(J.te>3.6){J.ev=3;J.pen+=30;J.secoue=.5;tremble(80);son&&son.pose();crie('Main retirée de justesse');dit('Et ben alors, tu dors ?',2400)}}else if(J.ev===3){J.y+=(YT-J.y)*Math.min(1,dt*3);if(YT-J.y<.004){J.y=YT;J.ev=4}vt=.3}else J.y=YT;J.yp=J.y+2.59;
  if(J.att){J.att-=dt;if(J.att<=0){J.att=0;coinFini()}}}
 else if(J.etat==='signe'){if(J.bras){J.bras+=dt;if(J.bras>.55){J.etat='part';J.t=0;finit()}}}
 else if(J.etat==='part'){if(sort){const k=borne(0,1,J.t/1.25);J.y=YT*(1-lis(k));J.yp=J.y+2.59;vt=k<1?.8:0;if(k>=1&&!J.pose){J.pose=1;J.secoue=.75;tremble(45);son&&son.pose();jaillit(S.pous,0,.12,ZB,()=>{const a=(Math.random()-.5)*3;return[a*.85,0,(Math.random()-.5)*.3,a*.5,.18+Math.random()*.35,.5+Math.random()*.9]})}}else{const k=J.t/2.2;J.y=YT+Math.pow(Math.max(0,k),2.2)*HAUT*.9;J.yp=J.y+2.59;vt=1}
  if(J.t>2.05&&!J.fondu){J.fondu=1;$('noir').classList.add('on')}if(J.t>2.42){J.pose=J.fondu=J.bras=0;$('noir').classList.remove('on');J.i+1<BO.length?commence(J.i+1):bilan()}}
 son&&son.treuil(vt);if(J.etat!=='bilan')conseille();
 S.boite.position.set(J.sx,J.y,ZB);S.pal.position.set(J.sx,J.yp,ZB);S.so1.material.opacity=.95*Math.exp(-J.y/1.9);S.so1.visible=J.y<12;
 // ---- les deux twists
 J.co.forEach((c,k)=>{const T=S.TW[k],g=T.G,or=b.or,a0=sort?or*-1.05:or*1.05,a=a0+(sort?or:-or)*2.1*c.r;T.h.rotation.y=a;
  if(c.e==='mis'||c.e==='libre'||c.e==='pose'||c.e==='verrou'){coin(k,g.position);if(c.e==='libre')g.position.y-=.022;if(c.vx||J.main&&c.e==='mis'&&k===J.c)g.position.x+=Math.sin(tps*60)*.0012;g.quaternion.slerp(Q0,Math.min(1,dt*14));g.visible=true;c.p=(c.p||new Vector3).copy(g.position)}
  else if(c.e==='main'){if(J.main&&J.main.h&&J.etat==='coin'){vers(J.main.x,J.main.y,M);if(!J.dec)J.dec=sort?c.p.clone().sub(M):new Vector3(0,.07,0);if(!sort)J.dec.multiplyScalar(1-Math.min(1,dt*2));else J.dec.multiplyScalar(1-Math.min(1,dt*3));M.add(J.dec);M.x=borne(-1.75,1.75,M.x);M.y=borne(.30,1.62,M.y);c.p.lerp(M,1-Math.exp(-dt*26));coin(k,M2);if(!sort){const d=Math.hypot(c.p.x-M2.x,c.p.y-M2.y);if(d<.115){c.e='pose';c.p.copy(M2);J.main.x0=J.main.x;son&&son.clac();tremble(15);crie('En place')}}else if(c.p.y>J.y-.05&&Math.abs(c.p.x)<1.3)c.p.y=J.y-.05}g.position.copy(c.p);Q1.setFromAxisAngle(M.set(0,0,1),.25*Math.sin(tps*2.2));g.quaternion.slerp(Q1,Math.min(1,dt*8))}
  else if(c.e==='vole'){c.t+=dt;c.v.y-=9.8*dt;c.p.addScaledVector(c.v,dt);g.position.copy(c.p);const l=c.w.length();Q1.setFromAxisAngle(M.copy(c.w).multiplyScalar(1/l),l*dt);g.quaternion.premultiply(Q1);if(c.t>=c.T||c.p.y<.05){if(c.bon){c.e='range';g.visible=false;S.RG.count=Math.min(22,S.RG.count+1);J.panier++;J.bac=1;son&&son.bac(J.panier);tremble(20);crie(c.loin?(J.panier>2?'Panier ! '+J.panier+' de suite':'Panier !'):'Rangé')}else{c.e='sol';c.p.y=.06;c.b=.35;J.rate++;J.panier=0;son&&son.tombe();crie('À côté !');dit(['C’est pas ramassé tout seul, hein.','Le bac est bleu, pour info.','Tu vises les mouettes ?'][J.rate%3],2200)}J.att=.35}}
  else if(c.e==='sol'){c.b=Math.max(0,c.b-dt);if(c.b>0){c.p.x+=c.v.x*dt*.5;c.p.y=.06+.10*Math.abs(Math.sin(c.b*18))*c.b*2;g.rotateX(c.w.x*dt)}g.position.copy(c.p)}
  else g.visible=false});
 J.bac=Math.max(0,(J.bac||0)-dt*3.5);S.bac.position.y=-.02*Math.sin(J.bac*9)*J.bac+.0;S.bac.rotation.z=.03*Math.sin(J.bac*14)*J.bac;
 // ---- le docker : il suit son twist
 const d=S.d,s=cote(),c=J.co[J.c],T=S.TW[J.c].G;let tx=s*(CX+.50),tz=ZB+.28,cap=Math.atan2(-s*.9,-.55),tient=0;
 if(J.etat==='coin'){if(c.e==='main'||c.e==='vole'){tx=c.e==='vole'?d.px:c.p.x+s*.40;if(s*tx<.72)tx=s*.72;tz=c.e==='vole'?d.pz:Math.min(-1.82,c.p.z-.16);cap=Math.atan2(-s*.9,.35)}tient=c.e==='vide'||c.e==='sol'||c.e==='range'||c.e==='vole'&&c.t>.12?0:1;if(J.ev===1)tient=0}
 else if(J.etat==='signe'||J.etat==='part'||J.etat==='bilan'){tx=s*1.72;tz=-3.15;cap=Math.atan2(-s*.55,.85)}
 const ex=tx-d.px,ez=tz-d.pz,l=Math.hypot(ex,ez),v=Math.min(l/dt,l>1.2?3.6:2.2),bo=l>.04&&v>.35;if(l>1e-4){d.px+=ex/l*v*dt;d.pz+=ez/l*v*dt}d.pas=(d.pas||0)+v*dt/1.42*1.2;d.m=mel(d.m||0,bo&&l>.12?1:0,Math.min(1,dt*9));const vise=l>.5?Math.atan2(ex,ez):cap;let da=(vise-(d.cap??vise))%(2*Math.PI);if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;d.cap=(d.cap??vise)+da*Math.min(1,dt*9);
 d.pose('repos',tps,'marche',d.pas,d.m);d.G.position.set(d.px,0,d.pz);d.G.rotation.y=d.cap;d.k=mel(d.k||0,tient&&l<.55?1:0,Math.min(1,dt*10));
 if(d.k>.01){const pe=borne(0,1,(1.25-T.position.y)/.6);d.plie('Spine',(.06+.26*pe)*d.k);d.plie('Spine1',.22*pe*d.k);M.copy(T.position);M.y-=.10;const r=s>0?'R':'L',g=s>0?'L':'R';T.updateMatrixWorld();if(c.e==='mis'||c.e==='pose'){M2.set(0,-.085,.20).applyAxisAngle(M.set(0,1,0),S.TW[J.c].h.rotation.y).add(T.position);bras(d,r,M2,d.k,s);M.copy(T.position);M.y-=.13;M.x+=s*.03;bras(d,g,M,d.k*.0,s)}else bras(d,r,M,d.k,s)}
 if(J.bras||J.etat==='part'){const w=J.etat==='part'?1-lis((J.t-1.1)/.5):lis(J.bras/.3);const r=s>0?'L':'R';d.vise(r+'_UpperArm',s*.25,1,.1,w);d.vise(r+'_Forearm',s*.05+.1*Math.sin(tps*9),1,.05,w);d.vise(r+'_Hand',.1*Math.sin(tps*9),1,0,w)}
 if(J.y>3&&J.etat==='arrive')d.plie('Neck',-.3);
 const am=S.ami,ok=J.etat==='coin';am.pose('repos',tps+1,'travail',2+tps%4.4,ok?1:0);am.G.position.set(-.5*Math.sin(Math.floor(tps/4.4))*2,0,ZB-LG-.75);am.G.rotation.y=.2;
 // ---- poussieres
 for(const N of[S.pous,S.ecl]){N.t+=dt;if(N.t<2.2){const a=N.p.geometry.attributes.position,l=N===S.ecl;for(let i=0;i<N.n;i++){if(l)N.v[i*3+1]-=5*dt;else{N.v[i*3]*=1-dt*1.6;N.v[i*3+2]*=1-dt*1.6}for(let k=0;k<3;k++)a.array[i*3+k]+=N.v[i*3+k]*dt;if(l&&a.array[i*3+1]<.02){a.array[i*3+1]=.02;N.v[i*3]=N.v[i*3+2]=0}}a.needsUpdate=true}if(N===S.pous)N.p.material.opacity=.22*Math.max(0,1-N.t/1.9);N.p.visible=N.t<2.2}
 // ---- l'oeil
 const yc=Math.atan(CX/-ZB);let vy=0,vp=.24,vf=large?50:68;if(J.etat==='coin'){const main=c.e==='main'||c.e==='vole'||c.e==='vide'||c.e==='range'||c.e==='sol';if(main){vy=-s*yc*(large?.35:.40);vp=large?-.36:-.225;vf=large?54:72}else{vy=-s*(yc+(large?-.06:.035));vp=-.045-(J.ev===1?.05:0);vf=large?33:39}}
  else if(J.etat==='signe'||J.etat==='part'){vy=-s*(large?.26:.36);vp=large?-.02:-.03;vf=large?50:66;if(J.etat==='part'&&!sort)vp=.2}else if(J.etat==='arrive'){const k=sort?lis((J.t-1.)/1.6):lis(J.t/1.8);vp=mel(large?.28:.36,large?-.02:.0,k);vy=.0}
 const f=1-Math.exp(-dt*(J.etat==='coin'?5:3));VU.y+=(vy-VU.y)*f;VU.p+=(vp-VU.p)*f;VU.f+=(vf-VU.f)*f;J.secoue=Math.max(0,(J.secoue||0)-dt*1.8);const q=J.secoue*J.secoue*.02;cam.rotation.set(VU.p+Math.sin(tps*53)*q+Math.sin(tps*.9)*.0012,VU.y+Math.sin(tps*41)*q,0);cam.fov=VU.f;cam.updateProjectionMatrix();
 const n=performance.now();if(parle&&n>parle){parle=0;$('dit').classList.remove('on')}if(cri&&n>cri){cri=0;$('cri').classList.remove('on')}}
function boucle(t){const br=(t-av)/1000||0;av=t;avance(Math.min(.05,br));gl.render(sc,cam);if(br<1&&!document.hidden){nb++;som+=br;if(som>1.5){const f=nb/som;if(f<48&&net>1.1){net=Math.max(1.1,net-.2);taille()}nb=som=0}}if(!window.__fige)requestAnimationFrame(boucle)}
decor().then(S=>{J={S,i:0,sx:0,y:HAUT,notes:[],gain:0,serie:0,der:[0,0]};commence(0);avance(.001);gl.render(sc,cam);document.body.classList.add('pret');window.__pret=1;window.__t={J,cam,gl,sc,avance,commence,debut,suit,lache,info:gl.info,BO,VU,rend(){gl.render(sc,cam)}};requestAnimationFrame(boucle)}).catch(e=>{console.error(e);window.__panne&&window.__panne()});
