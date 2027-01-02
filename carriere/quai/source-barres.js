// LE SAISISSAGE DES CONTENEURS : barres en croix, ridoirs, spanner. Un doigt. Fabrique par barres.py.
// Le pont derriere est une vraie vue du jeu prise depuis cet endroit : l'oeil ne bouge pas, il tourne. Oeil en (0,1.55,0), vers z negatif.
import {solde} from './grades.js';
import {atout} from './matos.js';
import {WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,Vector3,Raycaster,Vector2,Plane,TextureLoader,NoColorSpace,SRGBColorSpace,RepeatWrapping,MeshBasicMaterial,MeshLambertMaterial,PlaneGeometry,CylinderGeometry,SphereGeometry,TorusGeometry,RingGeometry,AgXToneMapping,CanvasTexture,DirectionalLight,Matrix4,Quaternion} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {mat} from './bateau.js';
import {creerAtelier} from './atelier.js';
import {chargeDockers,creerDocker,tache} from './dockers.js';
import {sonBarres} from './barres_son.js';
const $=i=>document.getElementById(i),borne=(a,b,x)=>Math.min(b,Math.max(a,x)),lis=x=>{x=borne(0,1,x);return x*x*(3-2*x)},mel=(a,b,k)=>a+(b-a)*k;
const OEIL=1.55;
// ---- quatre croix : deux au deuxieme etage, deux au troisieme avec la grande barre
const F=-4.1,KC=2.602,Y0=.15,CX=1.13,PX=.98,LR=.95,LG=12.19;
const BO=[
 {nom:'Peuchère Line',co:'#8a2a1c',h:2,zone:[.60,.82],dit:'En croix, et au spanner. Tranquille, la mer est plate.'},
 {nom:'Oursin Cargo',co:'#23506e',h:2,zone:[.64,.80],dit:'Pareil à côté. Et serre les deux pareil.'},
 {nom:'Ça Arrive',co:'#a06d1c',h:3,zone:[.62,.80],dit:'Étage du dessus. Prends la grande barre.'},
 {nom:'Demain Maritime',co:'#2c5a45',h:3,zone:[.66,.80],houle:1,dit:'Ça commence à danser. Vise bien le trou.'}];
const toile=$('vue'),gl=new WebGLRenderer({canvas:toile,antialias:true,powerPreference:'high-performance'});gl.toneMapping=AgXToneMapping;gl.toneMappingExposure=1.42;gl.shadowMap.enabled=true;const sc=new Scene,cam=new PerspectiveCamera(70,1,.1,140);cam.rotation.order='YXZ';cam.position.set(0,OEIL,0);
let net=Math.min(2,devicePixelRatio||1),large=false;const taille=()=>{gl.setPixelRatio(net);gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;large=innerWidth>innerHeight};addEventListener('resize',taille);taille();
const CU=[[.46,.45,.46],[.62,.52,.44],[.72,.78,.88],[.26,.21,.17],[.66,.58,.50],[.44,.46,.50]].map(c=>new Vector3(...c));
const so=new DirectionalLight('#ffbf86',3.0);so.position.set(-9,5.2,6.5);so.target.position.set(0,2,F);so.castShadow=true;so.shadow.mapSize.set(1024,1024);Object.assign(so.shadow.camera,{left:-4.5,right:4.5,top:5.5,bottom:-4,near:1,far:24});so.shadow.bias=-.0008;so.shadow.normalBias=.02;sc.add(so,so.target);
const charge=(n,s=NoColorSpace)=>new TextureLoader().loadAsync('quai/'+n).then(t=>{t.colorSpace=s;t.anisotropy=4;return t});
let J=null,son=null;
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
 const[gb,plan,D]=await Promise.all([charge('grain_b.webp?v=1').then(t=>{t.wrapS=t.wrapT=RepeatWrapping;return t}),charge('barres-pont.webp?v=1',SRGBColorSpace),chargeDockers(),document.fonts.load('700 40px Oswald'),document.fonts.load('500 40px Oswald')]);
 const A=await creerAtelier({mat,cube:CU,grain:gb}),peau=A.fab(0,CU,0),f0=peau.onBeforeCompile;peau.onBeforeCompile=s=>{f0(s);s.vertexShader=s.vertexShader.replace('wq=modelMatrix*wq;wP=wq.xyz;','wP=wq.xyz;')};peau.customProgramCacheKey=()=>'barres';const ME=(P,ombre=1)=>{const m=new Mesh(mergeGeometries(P),peau);m.castShadow=!!ombre;m.receiveShadow=true;return m};
 {const g=new PlaneGeometry(1,1,76,44),p=g.attributes.position;for(let i=0;i<p.count;i++){const lo=p.getX(i)*190*Math.PI/180,la=p.getY(i)*110*Math.PI/180;p.setXYZ(i,70*Math.sin(lo)*Math.cos(la),70*Math.sin(la),-70*Math.cos(lo)*Math.cos(la))}const o=new Mesh(g,new MeshBasicMaterial({map:plan,toneMapped:false,depthWrite:false,depthTest:false}));o.position.y=OEIL;o.frustumCulled=false;o.renderOrder=-5;sc.add(o);sc.userData.fond=o}
 const boite=new Group;sc.add(boite);const NO='#15181a',corps=BO.map((b,i)=>{const G=new Group,P=[],n=(...a)=>A.bo(...a,P),t=(a,c,r,co,ty=13,k=10)=>A.tige(a,c,r,co,ty,k,P),f='#'+b.co.slice(1);
  n(-1.16,1.16,.14,2.52,-LG+.1,-.05,f,13);for(const s of[-1,1]){n(s*1.19-.035,s*1.19+.035,.0,.16,-LG+.18,-.17,f,13);n(s*1.14-.08,s*1.14+.08,.12,2.47,-.13,.0,f,13);for(const y of[0,2.47])for(const z of[-.178,-LG])n(s*1.13-.09,s*1.13+.09,y,y+.12,z,z+.178,i===4?'#77736a':f,13);
   // trous des pieces de coin
   for(const y of[.06,2.53]){const e=new CylinderGeometry(.040,.040,.006,18);e.rotateX(Math.PI/2);e.scale(1.,.62,1);e.translate(s*1.13,y,.002);A.met(e,'#07080a',13,P)}{const e=new CylinderGeometry(.045,.045,.004,18);e.scale(.62,1,1.15);e.translate(s*1.13,-.001,-.089);A.met(e,'#07080a',13,P)}}
  n(-1.05,1.05,.02,.14,-.10,-.0,f,13);n(-1.05,1.05,2.47,2.59,-.10,0,f,13);for(let z=-.6;z>-LG;z-=.62)n(-1.16,1.16,.02,.14,z-.05,z+.05,'#33302c',13);n(-1.17,1.17,.13,.15,-LG+.1,-.05,'#4a3a2a',13);
  // barres, came et poignees des portes
  for(const x of[-.86,-.34,.34,.86]){t([x,.05,.045],[x,2.54,.045],.019,'#8b908e',5,10);for(const y of[.06,2.53])n(x-.05,x+.05,y-.035,y+.035,.0,.06,'#6d7274',5);for(const y of[.45,1.32,2.1])n(x-.045,x+.045,y-.03,y+.03,.0,.072,'#5d6264',5);const s=Math.sign(x)*(Math.abs(x)>.5?-1:-1);n(Math.min(x,x+s*.30),Math.max(x,x+s*.30),1.02,1.055,.055,.072,'#9a9f9c',5);n(x+s*.26-.03,x+s*.26+.03,.99,1.085,.0,.06,'#6d7274',5)}
  for(const s of[-1,1])for(const y of[.35,.95,1.6,2.25]){n(s*1.05-.04,s*1.05+.04,y-.06,y+.06,-.02,.03,f,13);t([s*1.06,y-.075,.02],[s*1.06,y+.075,.02],.018,'#4a4f50',5,8)}
  const m=new Mesh(mergeGeometries(P),peau);G.add(m);const mp=new MeshLambertMaterial({map:porte(b,i)});mp.onBeforeCompile=s=>mat(s,CU);mp.customProgramCacheKey=()=>'porte';const pl=new Mesh(new PlaneGeometry(2.1,2.33),mp);pl.position.set(0,1.305,.003);G.add(pl);G.visible=false;boite.add(G);return G});
 corps.forEach(G=>G.traverse(o=>{if(o.isMesh)o.receiveShadow=true}));
 // la passerelle : caillebotis, limon, platines
 {const P=[],n=(...a)=>A.bo(...a,P);n(-5,5,-.16,-.10,F-.0,F+4.3,'#0c0e10',13);for(let x=-5;x<5;x+=.075)n(x-.008,x+.008,-.04,.0,F+.02,F+4.2,'#4b5155',5);for(let z=F+.10;z<F+4.2;z+=.30)n(-5,5,-.045,-.006,z-.008,z+.008,'#3d4347',5);n(-5,5,-.1,.02,F-.05,F+.05,'#3a4044',13);for(const s of[-1,1]){n(s*PX-.12,s*PX+.12,.0,.022,F+.30,F+.62,'#6d7274',5);for(const e of[-1,1])n(s*PX+e*.035-.011,s*PX+e*.035+.011,.0,.10,F+.41,F+.53,'#8b9094',5)}const m=ME(P,0);sc.add(m)}
 // la barre : tete ovale, tige, trois boules au pied. Origine : la tete ; elle pend vers -y
 const barre=L=>{const P=[],c='#a3aaa8',cy=(r0,r1,h,y,co=c,k=12)=>{const g=new CylinderGeometry(r1,r0,h,k);g.translate(0,y,0);A.met(g,co,5,P)};cy(.0155,.0155,L-.05,-L/2);{const g=new SphereGeometry(.034,14,10);g.scale(1.25,.8,.8);A.met(g,'#c9762a',13,P)}cy(.022,.022,.05,-.055,'#c9762a');for(const k of[0,1,2]){const g=new SphereGeometry(.027,12,8);g.translate(0,-L+k*.11,0);A.met(g,'#8b9290',5,P)}cy(.0175,.0175,.34,-L+.62,'#c9a13a');return mergeGeometries(P)};
 const dist=h=>new Vector3(CX+PX,Y0+KC*(h-1)+.06-.09,.48).length(),GB={2:barre(dist(2)-LR),3:barre(dist(3)-LR)};
 // le ridoir : oeil au sol, deux vis, un corps a fenetre, une machoire. Axe : y, de la platine vers la barre
 const corpsR=(()=>{const P=[],OR='#c46a17';for(const y of[.30,.66]){const g=new CylinderGeometry(.034,.034,.06,14);g.translate(0,y,0);A.met(g,OR,13,P)}for(const s of[-1,1])A.bo(s*.027-.008,s*.027+.008,.30,.66,-.013,.013,OR,13,P);return mergeGeometries(P)})(),visR=(()=>{const P=[],c=(r,y0,y1,co)=>{const g=new CylinderGeometry(r,r,y1-y0,10);g.translate(0,(y0+y1)/2,0);A.met(g,co,5,P)};c(.0145,.05,.40,'#9aa09d');c(.0145,.56,.86,'#9aa09d');for(let i=0;i<11;i++){c(.018,.13+i*.014,.136+i*.014,'#767c79');c(.018,.69+i*.013,.696+i*.013,'#767c79')}{const t=new TorusGeometry(.036,.012,8,16);t.translate(0,.02,0);A.met(t,'#8b9290',5,P)}for(const s of[-1,1])A.bo(s*.036-.008,s*.036+.008,.84,.985,-.020,.020,'#8b9290',5,P);A.bo(-.044,.044,.83,.865,-.022,.022,'#8b9290',5,P);return mergeGeometries(P)})();
 const cr=[0,1].map(()=>{const b=new Mesh(GB[2],peau),r=new Group,c=new Mesh(corpsR,peau),v=new Mesh(visR,peau);for(const o of[b,c,v]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false}r.add(c,v);sc.add(b,r);return{b,r,c,tour:.4}});
 // le spanner : fourche a l'origine, manche vers +y
 const spa=(()=>{const P=[],c='#aab0ae';A.bo(-.021,.021,.055,.60,-.007,.007,c,5,P);A.bo(-.027,.027,.50,.60,-.010,.010,'#2f6a8a',13,P);for(const s of[-1,1])A.bo(s*.046-.014,s*.046+.014,-.03,.06,-.010,.010,c,5,P);A.bo(-.058,.058,.045,.085,-.010,.010,c,5,P);const m=ME(P);m.frustumCulled=false;m.visible=false;sc.add(m);return m})();
 const halo=new Mesh(new RingGeometry(.10,.135,40),new MeshBasicMaterial({color:'#ffc95a',transparent:true,depthTest:false,depthWrite:false,toneMapped:false}));halo.renderOrder=18;sc.add(halo);
 const d=creerDocker(D,0,{mat,cube:CU}),ami=creerDocker(D,1,{mat,cube:CU});for(const o of[d,ami]){o.G.traverse(m=>{if(m.isMesh)m.castShadow=true});sc.add(o.G)}for(const s of[-1,1]){}
 return{boite,corps,cr,GB,dist,spa,halo,d,ami,A}}
const S0=new Vector3,E0=new Vector3,H0=new Vector3,DD=new Vector3,PO=new Vector3,EL=new Vector3,W2=new Vector3;
function membre(d,n,T,w,pole,rac=0){if(w<=.01)return;const[U,F,H]=n.map(k=>d.bone(k));d.G.updateMatrixWorld(true);S0.setFromMatrixPosition(U.matrixWorld);E0.setFromMatrixPosition(F.matrixWorld);H0.setFromMatrixPosition(H.matrixWorld);const A=S0.distanceTo(E0),B=E0.distanceTo(H0);DD.copy(T).sub(S0);T=W2.copy(T).addScaledVector(DD.normalize(),-rac);DD.copy(T).sub(S0);const l=borne(.08,(A+B)*.995,DD.length());DD.normalize();const co=borne(-1,1,(A*A+l*l-B*B)/(2*A*l)),si=Math.sqrt(1-co*co);PO.copy(pole);PO.addScaledVector(DD,-PO.dot(DD)).normalize();EL.copy(DD).multiplyScalar(co).addScaledVector(PO,si);d.vise(n[0],EL.x,EL.y,EL.z,w);d.G.updateMatrixWorld(true);E0.setFromMatrixPosition(F.matrixWorld);DD.copy(T).sub(E0);d.vise(n[1],DD.x,DD.y,DD.z,w)}
const PL=new Vector3,MA=new Vector3,MB=new Vector3,pied=[new Vector3,new Vector3],pq=[new Quaternion,new Quaternion],qa=new Quaternion;
const bras=(d,c,T,w,ox,oz)=>{PL.set(ox,-.8,oz);membre(d,[c+'_UpperArm',c+'_Forearm',c+'_Hand'],T,w,PL,.085);d.vise(c+'_Hand',DD.x,DD.y*.6,DD.z,w)};
function accroupi(d,k){if(k<.01)return;d.G.updateMatrixWorld(true);['L','R'].forEach((c,i)=>{const f=d.bone(c+'_Foot');pied[i].setFromMatrixPosition(f.matrixWorld);f.getWorldQuaternion(pq[i])});const r=d.bone('racine');r.position.y-=47*k;const s=Math.sin(d.G.rotation.y),c=Math.cos(d.G.rotation.y);r.position.z-=8*k;d.plie('Spine',.40*k);d.plie('Spine1',.24*k);d.plie('Neck',-.25*k);['L','R'].forEach((n,i)=>{const e=i?-1:1;PL.set(s+c*e*.35,.1,c-s*e*.35);membre(d,[n+'_Thigh',n+'_Calf',n+'_Foot'],pied[i],1,PL);d.G.updateMatrixWorld(true);const f=d.bone(n+'_Foot');f.parent.getWorldQuaternion(qa);f.quaternion.copy(qa.invert().multiply(pq[i]))})}
// ---- affichage
let parle=0,cri=0;const dit=(t,d=3000)=>{$('dit').textContent=t;$('dit').classList.add('on');parle=performance.now()+d;son&&son.voix()},tremble=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const crie=(t,fort)=>{const e=$('cri');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');e.classList.toggle('fort',!!fort);cri=performance.now()+(fort?2400:1200)};
const SENS={droite:-90,gauche:90,bas:0,haut:180};let aide='';
function guide(s,t,u){const k=s?s+t:'';if(k===aide)return;aide=k;const g=$('guide');if(!s){g.classList.remove('on');return}const ro=s==='rond'||s==='appui';$('fleche').style.display=ro?'none':'';$('rond').style.display=s==='rond'?'':'none';$('appui').style.display=s==='appui'?'':'none';if(!ro)$('fleche').style.transform=`rotate(${SENS[s]}deg)`;$('g1').textContent=t;$('g2').textContent=u||'';g.classList.add('on')}
// la jauge : un arc fin autour du fusil
const ARC=250,arc=(x0,x1,r=62)=>{const f=x=>{const g=(-ARC/2+ARC*x-90)*Math.PI/180;return[(r*Math.cos(g)).toFixed(1),(r*Math.sin(g)).toFixed(1)]},p=f(x0),q=f(x1);return`M${p[0]} ${p[1]}A${r} ${r} 0 ${(x1-x0)*ARC>180?1:0} 1 ${q[0]} ${q[1]}`};
for(const i of[0,1]){const e=$('j'+i);e.querySelector('.fond').setAttribute('d',arc(0,1,46));e.querySelector('.rouge').setAttribute('d',arc(.93,1,46))}
// ---- la partie
const T=()=>BO[J.i],cote=k=>k?1:-1,trou=(k,v=new Vector3)=>v.set(cote(k)*CX+J.bx,Y0+KC*(T().h-1)+.06,F+.045+k*.05),plat=(k,v=new Vector3)=>v.set(-cote(k)*PX,.06,F+.47+k*.05);
function prepare(k){J.k=k;J.ph='haut0';J.tc=0;J.main=null;J.cal=0;const s=cote(k);J.tip.set(s*-.15,1.25,F+.35);J.tv.set(0,0,0);J.lo=null}
function commence(i){if(!i){J.notes=[];J.gain=0;J.serie=0;$('bourse').textContent='0 €'}J.i=i;const S=J.S;S.corps.forEach(c=>c.visible=false);for(let j=0;j<3;j++){const c=S.corps[(i+j)%4];c.visible=true;c.position.set(0,Y0+j*KC,0)}S.cr.forEach(c=>{c.b.geometry=S.GB[T().h];c.la=0;c.at=0;c.a=null});J.te=[0,0];J.tt=0;J.rate=0;J.pen=0;J.trav=0;J.bx=0;J.etat='jeu';J.t=0;J.bp=0;J.sel=0;$('num').textContent=(i+1)+' sur '+BO.length;for(const e of[0,1])$('j'+e).querySelector('.zone').setAttribute('d',arc(T().zone[0],T().zone[1],46));prepare(0);setTimeout(()=>{if(J.i===i&&J.etat==='jeu')dit(T().dit,3400)},400)}
const appris=()=>J.i>0;
const bourse=()=>{const b=$('bourse');b.textContent=J.gain+' €';b.classList.remove('on');void b.offsetWidth;b.classList.add('on')};
function accroche(){const c=J.S.cr[J.k];c.la=1;J.ph='pied0';J.main=null;J.tc=0;J.sw=.5;son&&son.clac();tremble(25);crie('Dedans !')}
function attache(){const c=J.S.cr[J.k];c.at=1;J.te[J.k]=.26;J.main=null;son&&son.clac();tremble(18);if(J.k===0){crie('Et la croix');prepare(1)}else{crie('Au spanner');J.ph='serre';J.sel=1;J.tc=0;J.bp=0;J.cal=0}}
// le spanner : on tire, on revient, on recommence. Serrer une barre tend un peu l'autre.
function tire(d){if(Math.abs(J.S.d.px-J.dx)>1.1)return;const S=.40*Math.min(innerWidth,460),a=J.bp;J.bp=borne(0,1,J.bp+d/S);const p=J.bp-a,i=J.sel;if(p>0){const av=J.tr[i],g=p*.125*(1+atout('spanner'))*(1-.25*borne(0,1,(J.te[i]-.5)*2));J.te[i]+=g;J.te[1-i]+=g*.18;J.S.cr[i].tour+=p*1.9;if((J.te[i]*24|0)!==(av*24|0)){son&&son.tend(J.te[i]);tremble(8)}J.tr[i]=J.te[i];if(J.bp>=1&&a<1)son&&son.cran();
  if(J.te[i]-J.te[1-i]>.36&&!J.trav){J.trav=1;J.pen+=10;crie('Elle part de travers',1);dit('Un peu l’une, un peu l’autre !',2200)}
  if(J.te[i]>1.03){J.te[i]=.34;J.rate++;J.main=null;J.bp=0;J.secoue=.6;son&&son.casse();tremble([50,30,50]);crie('Ça a ripé !');dit(['Le spanner, pas le marteau.','Mes doigts ! Enfin, les tiens.','T’as mangé quoi ce matin ?'][J.rate%3],2300)}}else if(J.bp<=0&&a>0)son&&son.cran()}
function finit(){const t=T(),z=t.zone,m=(z[0]+z[1])/2,l=(z[1]-z[0])/2;let p=100;for(const e of[0,1]){const x=Math.abs(J.te[e]-m)/l;p-=x<=1?x*7:7+(x-1)*26}p-=Math.max(0,Math.abs(J.te[0]-J.te[1])-.05)*60+J.rate*20+J.pen+Math.max(0,J.tt-(t.h>2?40:32))*1.1;J.p=Math.round(borne(0,100,p));J.etat='houle';J.t=0;crie('La houle !',1);son&&son.houle();tremble([40,60,40]);guide()}
function verdict(){J.etat='verdict';J.t=0;const p=J.p,bo=p>=80;J.serie=bo?J.serie+1:0;const g=Math.max(1,Math.round(p*.24))+(J.serie>1?J.serie:0);J.gain+=g;bourse();J.notes.push({nom:T().nom,p,t:Math.round(J.tt),r:J.rate});crie(bo?'Pas un millimètre, + '+g+' €':p>=55?'Ça tient, + '+g+' €':'Ça a bougé, + '+g+' €');dit(bo?['Belle croix, collègue.','Le bosco est content. C’est rare.','Elle ira jusqu’à Alger comme ça.','Même la mer a compris.'][J.i]:p>=55?'Ça passe. Mais regarde pas trop.':'On va la resserrer en douce, hein.',2200);if(bo)son&&son.gagne(J.serie);else if(p<55)son&&son.pose()}
const paye=m=>solde('barres',m,J.gain);
function bilan(){if(J.etat==='bilan')return;J.etat='bilan';guide();const m=Math.round(J.notes.reduce((a,b)=>a+b.p,0)/J.notes.length);let r=0;try{r=+localStorage.getItem('bd_barres')||0;if(m>r)localStorage.setItem('bd_barres',m)}catch(e){}paye(m).catch(e=>console.warn('paie',e));
 $('total').textContent=m+' %';$('record').textContent=m>r&&r?'Nouveau record, avant : '+r+' %':r?'Ton record : '+Math.max(r,m)+' %':'Première travée saisie';$('liste').innerHTML=J.notes.map(n=>`<li><span>${n.nom}</span><b>${n.p} %</b><small>${n.t} secondes${n.r?', le spanner a ripé '+n.r+' fois':n.p>=80?', rien n’a bougé':''}</small></li>`).join('');$('fin').classList.add('on');$('hud').classList.add('cache')}
// ---- le doigt
const ray=new Raycaster,sou=new Vector2,plan=new Plane(new Vector3(0,0,1),-(F+.18)),M=new Vector3,M2=new Vector3,M3=new Vector3;
const vers=(x,y,o)=>{sou.set(x/innerWidth*2-1,1-y/innerHeight*2);cam.updateMatrixWorld();ray.setFromCamera(sou,cam);return ray.ray.intersectPlane(plan,o)||o},ecran=p=>{M3.copy(p).project(cam);return[(M3.x+1)/2*innerWidth,(1-M3.y)/2*innerHeight]};
function debut(x,y){if(J.etat!=='jeu')return;J.main={x,y};if(J.ph==='haut0'){J.ph='haut';J.lo=null;son&&son.maille()}else if(J.ph==='haut')J.lo=null;else if(J.ph==='pied0'){J.ph='pied';J.lo=null;son&&son.maille()}else if(J.ph==='pied')J.lo=null;else if(J.ph==='serre'){const k=x<innerWidth/2?1:0;if(k!==J.sel){J.sel=k;J.bp=0;son&&son.cran()}}}
function suit(x,y){const m=J.main;if(!m)return;const dx=x-m.x;m.x=x;m.y=y;if(J.ph==='serre'&&J.etat==='jeu')tire(-dx*cote(J.sel))}
function lache(){J.main=null}
let id=null;toile.addEventListener('pointerdown',e=>{e.preventDefault();reveil();if(!J||id!==null||J.etat==='bilan')return;id=e.pointerId;try{toile.setPointerCapture(id)}catch(x){}debut(e.clientX,e.clientY,e.timeStamp)});
toile.addEventListener('pointermove',e=>{if(e.pointerId===id)suit(e.clientX,e.clientY,e.timeStamp)});
for(const k of['pointerup','pointercancel','lostpointercapture'])toile.addEventListener(k,e=>{if(e.pointerId!==id)return;id=null;lache(e.clientX,e.clientY,e.timeStamp,k!=='pointerup')});
addEventListener('contextmenu',e=>e.preventDefault());
$('rejoue').onclick=()=>{reveil();$('fin').classList.remove('on');$('hud').classList.remove('cache');commence(0)};
const bs=$('son'),sonActif=()=>{try{return localStorage.getItem('bd_son')!=='0'}catch(e){return true}},ds=()=>{const on=sonActif();bs.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(on?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>';bs.setAttribute('aria-label',on?'Couper le son':'Mettre le son')};ds();bs.onclick=()=>{try{localStorage.setItem('bd_son',sonActif()?'0':'1')}catch(e){}ds();reveil()};
document.addEventListener('visibilitychange',()=>{son&&son.visible(!document.hidden)});
function reveil(){if(!son)son=sonBarres();son.reveille()}
function conseille(){if(J.etat!=='jeu')return guide();if(J.ph==='haut0')return!appris()||J.tc>3?guide('haut','Lève la barre','Vise le trou, dans le coin du conteneur'):guide();if(J.ph==='haut')return J.main||appris()&&J.tc<9?guide():guide('haut','Garde le doigt posé','Elle est lourde');if(J.ph==='pied0')return!appris()||J.tc>3?guide('haut','Monte le ridoir','Porte-le au pied de la barre'):guide();
 if(J.ph==='serre'){if(J.main||appris()&&J.tc<7)return guide();const z=T().zone,a=J.te[J.sel]>=z[0]&&J.te[1-J.sel]<z[0];if(a)return guide(J.sel?'droite':'gauche','À l’autre','Touche l’autre ridoir');return guide(cote(J.sel)>0?'gauche':'droite','Tire le spanner','Reviens, et recommence')}guide()}
// ---- boucle
let av=0,tps=0,nb=0,som=0;const VU={y:0,p:.1,f:72},UP=new Vector3(0,1,0),q0=new Quaternion,U=new Vector3,N=new Vector3,B2=new Vector3,m4=new Matrix4;
function avance(dt){tps+=dt;const S=J.S,t=T(),k=J.k,s=cote(k),z=t.zone;J.t+=dt;const Lb=S.dist(t.h)-LR;
 const vague=t.houle&&J.etat==='jeu'?Math.sin(tps*1.15):0;let roulis=vague*.9;
 if(J.etat==='jeu'){J.tc+=dt;J.tt+=dt;J.bx+=((J.ph==='serre'?(J.te[1]-J.te[0])*.05:0)-J.bx)*Math.min(1,dt*5);
  if(J.ph==='haut'||J.ph==='haut0'){const w=t.h>2?4.3:6.2;if(J.main&&J.ph==='haut'){vers(J.main.x,J.main.y,M);M.y+=.16;if(!J.lo)J.lo=J.tip.clone().sub(M).setZ(0);J.lo.multiplyScalar(1-Math.min(1,dt*3.2));M.add(J.lo);M.y=borne(.7,Y0+KC*2+1,M.y);M.x=borne(-2,2,M.x)}else{M.copy(J.tip);M.y+=(1.25-J.tip.y)*Math.min(1,dt*1.6)+(-.02);M.x+=(-s*.15-J.tip.x)*dt}
   M.z=F+.13+.25*borne(0,1,(1.9-J.tip.y)/.8);M.x+=vague*.05;for(const c of'xyz')J.tv[c]+=(w*w*(M[c]-J.tip[c])-2*.42*w*J.tv[c])*dt;J.tip.addScaledVector(J.tv,dt);if(t.h>2)J.tip.x+=Math.sin(tps*2.3)*.0016*(J.main?1:0);
   trou(k,M2);const e=Math.hypot(J.tip.x-M2.x,J.tip.y-M2.y),v=Math.hypot(J.tv.x,J.tv.y);if(J.main&&e<.13){if(v<1.0){J.cal+=dt;if(J.cal>.09)accroche()}else if(tps-(J.ti||0)>.5){J.ti=tps;son&&son.cran()}}else J.cal=0}
  else if(J.ph==='pied'||J.ph==='pied0'){const c=S.cr[k];J.sw*=1-dt*.5;plat(k,M2);c.a=c.a||N.set(s*.93,.12,.34).normalize().clone();if(J.main&&J.ph==='pied'){vers(J.main.x,J.main.y,M);M.z=F+.35;if(!J.lo)J.lo=c.a.clone().multiplyScalar(LR).add(M2).sub(M);J.lo.multiplyScalar(1-Math.min(1,dt*3.2));M.add(J.lo).sub(M2);if(M.y<.1)M.y=.1;c.a.lerp(M.normalize(),1-Math.exp(-dt*16)).normalize()}else c.a.lerp(N.set(s*.93,.12,.34).normalize(),1-Math.exp(-dt*5)).normalize();
   M.copy(c.a).multiplyScalar(LR).add(M2);if(J.main&&J.pf&&M.distanceTo(J.pf)<.15)attache()}
  else if(J.ph==='serre'){const ok=e=>J.te[e]>=z[0]-.015&&J.te[e]<=z[1]+.13;if(!J.main&&ok(0)&&ok(1)){J.cal+=dt;if(J.cal>.5)finit()}else J.cal=0}}
 else if(J.etat==='houle'){const f=lis(J.t/.5)*(1-lis((J.t-2.2)/.6));roulis=Math.sin(J.t*2.5)*f*3.2;const l=borne(.02,1,(100-J.p)/70);J.bx=Math.sin(J.t*2.5-.3)*f*.13*l+(J.p<55?.07*lis(J.t/2):0);if(J.t>2.8)verdict()}
 else if(J.etat==='verdict'){if(J.t>1.8&&!J.fondu){J.fondu=1;$('noir').classList.add('on')}if(J.t>2.15){J.fondu=0;$('noir').classList.remove('on');J.i+1<BO.length?commence(J.i+1):bilan()}}
 if(J.etat!=='bilan')conseille();
 S.boite.position.set(0,0,F);for(let j=0;j<3;j++)S.corps[(J.i+j)%4].position.x=J.bx*(j/(t.h-1));
 // ---- barres et ridoirs
 let hA=null,hB=null;S.cr.forEach((c,e)=>{const g=cote(e);plat(e,M2);const act=J.etat==='jeu'&&e===k&&J.ph!=='serre';
  if(c.at){trou(e,M);U.copy(M).sub(M2).normalize();c.b.visible=true;c.b.position.copy(M);c.b.quaternion.setFromUnitVectors(UP,U);c.a=c.a||new Vector3;c.a.copy(U);const vi=J.te[e]<.5?Math.sin(tps*3+e)*.006*(1-J.te[e]*2):0;c.b.position.z+=vi}
  else if(c.la){trou(e,M);U.copy(M).sub(M2).normalize();U.x-=J.sw*.22*Math.sin(tps*2.6)*g;U.z-=.03;U.normalize();c.b.visible=true;c.b.position.copy(M);c.b.quaternion.setFromUnitVectors(UP,U);J.pf=(J.pf||new Vector3).copy(M).addScaledVector(U,-Lb);hA=MA.copy(J.pf).addScaledVector(U,.35);if(c.a)hB=MB.copy(M2).addScaledVector(c.a,.62)}
  else if(act){M.set(-g*.78,1.02,F+.78);U.copy(J.tip).sub(M).normalize();c.b.visible=true;c.b.position.copy(J.tip);c.b.quaternion.setFromUnitVectors(UP,U);hA=MA.copy(M).addScaledVector(U,.18);hB=MB.copy(M).addScaledVector(U,-.28)}
  else c.b.visible=false;
  if(!c.a)c.a=new Vector3(g*.93,.12,.34).normalize();c.r.position.copy(M2);c.r.quaternion.setFromUnitVectors(UP,c.a);c.c.rotation.y=c.tour});
 // ---- halo : ou aller
 {const h=S.halo;h.visible=false;if(J.etat==='jeu'){if(J.ph==='haut'||J.ph==='haut0'){trou(k,h.position);h.position.z=F+.06;h.visible=true}else if(J.ph==='pied'||J.ph==='pied0'){if(J.pf){h.position.copy(J.pf);h.visible=true}}h.material.opacity=.55+.4*Math.sin(tps*4.5)}}
 // ---- le spanner
 const se=J.etat==='jeu'&&J.ph==='serre';S.spa.visible=se;if(se){const e=J.sel,c=S.cr[e],g=cote(e);plat(e,M2);U.copy(c.a);M.copy(M2).addScaledVector(U,.48);J.bv=mel(J.bv??0,J.bp,Math.min(1,dt*18));const f=.30+J.bv*1.05;N.set(0,0,1).addScaledVector(U,-U.z).normalize();B2.set(-g,0,0).addScaledVector(U,U.x*g).normalize();N.multiplyScalar(Math.cos(f)).addScaledVector(B2,Math.sin(f)).normalize();B2.crossVectors(N,U).normalize();S.spa.position.copy(M);S.spa.quaternion.setFromRotationMatrix(m4.makeBasis(B2,N,U.clone()));hA=MA.copy(M).addScaledVector(N,.50);hB=MB.copy(M).addScaledVector(c.a,.30)}
 // ---- le docker
 const d=S.d,dans=J.etat==='jeu',e=se?J.sel:k,g=cote(e);let tx=-g*(se?1.24:1.36),tz=F+(se?.92:.92),cap=Math.atan2(g*.85,-.5);if(J.ph==='haut'||J.ph==='haut0'){tx=-g*.92;tz=F+1.12;cap=Math.atan2(g*.55,-.85)}if(!dans){tx=1.06;tz=F+1.0;cap=-.2}J.dx=tx;if(d.px==null){d.px=tx;d.pz=tz}
 const ex=tx-d.px,ez=tz-d.pz,l=Math.hypot(ex,ez),v=Math.min(l/Math.max(dt,1e-3),2.8);if(l>1e-4){d.px+=ex/l*v*dt;d.pz+=ez/l*v*dt}d.pas=(d.pas||0)+v*dt/1.42*1.2;d.m=mel(d.m||0,l>.08?1:0,Math.min(1,dt*9));const vi=l>.45?Math.atan2(ex,ez):cap;let da=(vi-(d.cap??vi))%(2*Math.PI);if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;d.cap=(d.cap??vi)+da*Math.min(1,dt*9);
 d.pose('repos',tps,'marche',d.pas,d.m);d.G.position.set(d.px,0,d.pz);d.G.rotation.y=d.cap;const bas=dans&&(se||J.ph[0]==='p')?(se?1:.70):0;d.a=mel(d.a||0,bas,Math.min(1,dt*6));accroupi(d,d.a);d.g=mel(d.g||0,hA&&l<.6?1:0,Math.min(1,dt*9));if(hA){bras(d,g>0?'L':'R',hA,d.g,-g*.5,.4);if(hB)bras(d,g>0?'R':'L',hB,d.g,-g*.3,.5)}
 if(dans&&J.ph==='haut')d.plie('Neck',-.22);if(J.etat==='houle')d.plie('Spine',.08*Math.sin(J.t*2.5));if(J.etat==='verdict'&&J.p>=80){const w=lis(J.t/.25)*(1-lis((J.t-1.5)/.4));d.vise('R_UpperArm',-.6,.25,.1,w);d.vise('R_Forearm',-.25,1,0,w);d.vise('R_Hand',0,1,0,w)}
 const am=S.ami;am.pose('travail',tps%11,'travail',tps%11,1);am.G.position.set(3.1,0,F+.9);am.G.rotation.y=Math.PI;
 // ---- les deux jauges
 for(const i of[0,1]){const j=$('j'+i);j.classList.toggle('on',se);if(se){plat(i,M);M.addScaledVector(S.cr[i].a,.48);const p=ecran(M),x=borne(0,1,J.te[i]);j.style.transform=`translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`;j.querySelector('.plein').setAttribute('d',arc(0,Math.max(.004,x),46));j.querySelector('.aig').setAttribute('transform',`rotate(${(-ARC/2+ARC*x).toFixed(1)})`);j.classList.toggle('bon',J.te[i]>=z[0]&&J.te[i]<=z[1]);j.classList.toggle('trop',J.te[i]>z[1]);j.classList.toggle('sel',i===J.sel)}}
 // ---- l'oeil : il tourne, il ne bouge pas
 let vy=0,vp=.05,vf=large?60:74;if(dans){if(J.ph==='haut'||J.ph==='haut0'){vp=t.h>2?borne(.06,large?.40:.25,(J.tip.y-1.6)*.11):large?.06:.10;vf=large?(t.h>2?62:58):t.h>2?80:75}else{vp=large?-.14:-.085;vf=large?46:72;vy=large?0:g*(se?.085:.13)}}else{vp=t.h>2?.16:.04;vf=large?62:78}
 const f=1-Math.exp(-dt*3.6);VU.y+=(vy-VU.y)*f;VU.p+=(vp-VU.p)*f;VU.f+=(vf-VU.f)*f;J.secoue=Math.max(0,(J.secoue||0)-dt*1.8);const q=J.secoue*J.secoue*.025;cam.rotation.set(VU.p+Math.sin(tps*53)*q+Math.sin(tps*.9)*.0015,VU.y+Math.sin(tps*41)*q,roulis*.0175*.8);cam.fov=VU.f;cam.updateProjectionMatrix();
 const n=performance.now();if(parle&&n>parle){parle=0;$('dit').classList.remove('on')}if(cri&&n>cri){cri=0;$('cri').classList.remove('on')}}
function boucle(t){const br=(t-av)/1000||0;av=t;avance(Math.min(.04,br));gl.render(sc,cam);if(br<1&&!document.hidden){nb++;som+=br;if(som>1.5){const f=nb/som;if(f<48&&net>1.1){net=Math.max(1.1,net-.2);taille()}nb=som=0}}if(!window.__fige)requestAnimationFrame(boucle)}
decor().then(S=>{J={S,i:0,k:0,bx:0,sw:0,tip:new Vector3,tv:new Vector3,te:[0,0],tr:[0,0],notes:[],gain:0,serie:0,etat:'jeu',t:0};commence(0);avance(.016);gl.render(sc,cam);document.body.classList.add('pret');window.__pret=1;window.__b={J,cam,gl,sc,avance,commence,debut,suit,lache,ecran,trou,plat,BO,cote,Vector3,LR,info:gl.info,rend(){gl.render(sc,cam)}};requestAnimationFrame(boucle)}).catch(e=>{console.error(e);window.__panne&&window.__panne()});
