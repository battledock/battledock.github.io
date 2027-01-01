// LE PLACEUR : premier poste du ro-ro. Dans la cale de La Sardine, on guide le chauffeur par gestes ; il obeit a la lettre.
// Page independante : rien ici ne touche au quai. Reperes : z grandit vers la porte, l'ecran de droite est x negatif.
import {Points,PointsMaterial,BufferGeometry,BufferAttribute,AdditiveBlending,CanvasTexture,MeshLambertMaterial,WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,InstancedMesh,Matrix4,Quaternion,Vector3,TextureLoader,NoColorSpace,SRGBColorSpace,RepeatWrapping,MirroredRepeatWrapping,MeshBasicMaterial,PlaneGeometry,AgXToneMapping,Color} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {mat} from './bateau.js';
import {creerAtelier} from './atelier.js';
import {chargeDockers,creerDocker,tache} from './dockers.js';
import {sonPlaceur} from './placeur_son.js';
const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search),borne=(a,b,x)=>Math.min(b,Math.max(a,x)),lis=x=>{x=borne(0,1,x);return x*x*(3-2*x)};
const LV=3.55,ZT=-9,ZP=30,ZF=-26,LW=9.38,AXE=10.58,DEMI=1.29; // largeur de travee, ligne d'arret, porte, fond, empattement, essieu, demi-largeur
// ---- cinq remorques, cinq travees : la cale se remplit, et ce qu'on a mal gare gene la suite
const CH=[
 {ma:3,co:'#a39c8b',tr:-2,nom:'Sieste & Fils',dit:'Je te regarde, minot. Fais-moi signe.',vite:2.0,delai:.14,x:.5,a:-.03,d:13},
 {ma:1,co:'#234c6d',tr:2,nom:'Fada Express',dit:'Allez allez, je suis déjà en retard !',vite:2.9,delai:.06,x:-.8,a:.06,d:15,ev:'tel'},
 {ma:6,co:'#9a6a1f',tr:0,nom:'Carton Plein',dit:'C’est fragile. Enfin, c’était.',vite:2.3,delai:.10,x:.9,a:-.07,d:15,ev:'pieton'},
 {ma:7,co:'#2e5646',tr:-1,nom:'Paumé',dit:'La gauche, c’est laquelle, déjà ?',vite:2.5,delai:.12,x:-.6,a:.04,d:19,inverse:1},
 {ma:5,co:'#7c2a1d',tr:1,nom:'Demain',dit:'Ça bouge, non ? Tu trouves pas que ça bouge ?',vite:2.7,delai:.10,x:.6,a:-.05,d:20,ev:'houle'}];
const toile=$('vue'),gl=new WebGLRenderer({canvas:toile,antialias:true,powerPreference:'high-performance'});gl.toneMapping=AgXToneMapping;gl.toneMappingExposure=1.42;const sc=new Scene,cam=new PerspectiveCamera(58,1,.1,160);sc.background=new Color('#1b1a18');
let net=Math.min(2,devicePixelRatio||1);const taille=()=>{gl.setPixelRatio(net);gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerHeight>innerWidth?60:44;cam.updateProjectionMatrix()};addEventListener('resize',taille);taille();
const CU=[[.62,.54,.42],[.62,.54,.42],[1.5,1.28,.96],[.46,.39,.29],[.95,.98,1.0],[.50,.43,.33]].map(c=>new Vector3(...c));
const charge=(n,w,s=NoColorSpace)=>new TextureLoader().loadAsync('quai/'+n).then(t=>{t.colorSpace=s;if(w)t.wrapS=t.wrapT=w;t.anisotropy=4;return t});
let J=null,son=null;
// ---- la lumiere de la cale, calculee point par point : tubes du plafond, soleil par la porte, ombre des recoins, et le sol qui reflete le tout
const LU={cam:{value:new Vector3(0,0,-50)},feu:{value:0}};
const cale_lumiere=m=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.uniforms.uT=LU.cam;s.uniforms.uF=LU.feu;
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
uniform vec3 uT;uniform float uF;const vec3 SOLEIL=vec3(1.,.63,.33),TUBE=vec3(1.,.95,.85);
float tubes(vec3 p,vec3 n){float s=0.,dz=mod(p.z+23.6+3.2,6.4)-3.2;for(int i=0;i<4;i++){float x=i==0?-7.1:i==1?-1.8:i==2?1.8:7.1;vec3 d=vec3(x-p.x,5.2-p.y,-dz);float q=dot(d,d)+.5;d/=sqrt(q);s+=(max(dot(n,d),0.)*.85+.15)*max(d.y,.06)/(.35+q*.045);}return s;}`)
 .replace('#include <opaque_fragment>',`{vec3 N=normalize(wN);bool lampe=vC.a>14.5&&vC.a<15.5;if(!lampe){
float t=tubes(wP,N),ox=exp(-(10.95-abs(wP.x))*1.5)*step(abs(wP.x),10.94),oy=exp(-abs(wP.y)*2.6),oh=exp(-abs(5.95-wP.y)*1.8);
float ao=(N.y>.7&&wP.y<.3?1.-.6*ox:N.y<-.7&&wP.y>5.?1.-.55*ox:1.-.42*oy-.35*oh);
outgoingLight*=(.50+.78*t)*TUBE*ao*1.18;
float pr=clamp(1.-(30.-wP.z)/24.,0.,1.);pr*=pr;float la=1.-smoothstep(5.5,10.,abs(wP.x));outgoingLight+=diffuseColor.rgb*SOLEIL*pr*(.55*la+.15)*(N.y>.7?1.1:max(N.z,0.)*1.3+.22);
if(N.y>.9&&wP.y<.12&&wP.z<30.6){vec3 V=normalize(wP-cameraPosition);float g1=texture2D(map,wP.xz*.21).r,g2=texture2D(map,wP.xz*.075+.3).r,us=smoothstep(.36,.62,g1*.5+g2*.5);
 float lx=abs(mod(wP.x+1.775,3.55)-1.775),pn=exp(-pow((lx-.92)/.17,2.))*(.35+.65*texture2D(map,vec2(wP.x*.9,wP.z*.05)).r);outgoingLight*=1.-.34*pn;
 vec2 bu=(texture2D(map,wP.xz*.35).rg-.5)*.010;vec3 R=normalize(vec3(V.x+bu.x,-V.y,V.z+bu.y));float fr=.085+.60*pow(1.-clamp(-V.y,0.,1.),4.);vec3 re=vec3(.045,.042,.036);
 float k=5.3/R.y;vec3 h=wP+R*k;float l=.20+.035*k,z=abs(mod(h.z+23.6+3.2,6.4)-3.2),s=0.;for(int i=0;i<4;i++){float x=i==0?-7.1:i==1?-1.8:i==2?1.8:7.1;s+=1.-smoothstep(l*.5,l*2.2,abs(h.x-x));}re+=TUBE*s*(1.-smoothstep(.45,1.0+.07*k,z))*(1.-smoothstep(28.,31.,h.z))*.85;
 if(R.z>.02){float q=(30.-wP.z)/R.z;vec3 o=wP+R*q;float f2=.35+.05*q;re+=SOLEIL*1.15*(1.-smoothstep(5.9-f2*1.5,5.9+f2,abs(o.x)))*(1.-smoothstep(5.6-f2*3.5,6.+f2,o.y))*step(0.,q);
  float c=(uT.z-wP.z)/R.z;vec3 e=wP+R*c;if(c>0.&&e.z<30.){float w=.06+.075*c;float dans=(1.-smoothstep(1.28-w,1.28+w,abs(e.x-uT.x)))*smoothstep(.55-w,.60+w*.6,e.y)*(1.-smoothstep(3.95-w*2.,4.+w*2.,e.y));vec3 cu=vec3(.105,.10,.088);float fe=(1.-smoothstep(.05,.14+w,abs(abs(e.x-uT.x)-1.0)))*(1.-smoothstep(.03,.14+w,abs(e.y-.86)));re=mix(re,cu+fe*vec3(2.2,.13,.06)*(.35+uF),dans);}}
 outgoingLight+=re*fr*(.45+.85*us);}}}
#include <opaque_fragment>`)};const k=m.customProgramCacheKey;m.customProgramCacheKey=()=>k()+'cale';return m};
async function decor(){
 const[gb,vue,D]=await Promise.all([charge('grain_b.webp?v=1',RepeatWrapping),charge('cale-porte.webp?v=1',0,SRGBColorSpace),chargeDockers()]);
 const A=await creerAtelier({mat,cube:CU,grain:gb}),MI=cale_lumiere(A.fab(0,CU,1)),IN=[],n=(...a)=>A.bo(...a,IN),BL='#cfc8b6',NO='#15181a',te=(a,b,r,co,ty=13,k=8)=>A.tige(a,b,r,co,ty,k,IN);
 for(let z=ZF;z<ZP+.1;z+=4)n(-10.9,10.9,-.2,0,z,Math.min(z+4,ZP+.4),'#4d5250',5);
 for(const s of[-1,1]){n(s*11-.1,s*11+.1,0,2,ZF,ZP,'#2f6a68',13);n(s*11-.1,s*11+.1,2,6,ZF,ZP,'#d8cfb8',13);for(let z=ZF+1;z<ZP;z+=3.2){n(s*10.7-.2,s*10.7+.2,0,2,z-.1,z+.1,'#2a5f5d',13);n(s*10.7-.2,s*10.7+.2,2,5.9,z-.1,z+.1,'#c4bba5',13)}n(s*10.72-.2,s*10.72+.2,1.97,2.05,ZF,ZP,'#d9a93e',13);
  te([s*4.45,5.28,ZF],[s*4.45,5.28,ZP],.085,'#a02a1a',13,10);for(let z=ZF+4;z<ZP;z+=6.4){te([s*4.45,5.28,z],[s*4.45,5.05,z],.03,'#a02a1a',13,6);te([s*4.45,5.28,z+1.6],[s*4.45,5.9,z+1.6],.02,NO,5,5)}n(s*9.3-.42,s*9.3+.42,4.86,5.42,ZF,ZP,'#8d9391',13);for(let z=ZF+2;z<ZP;z+=3.2)n(s*9.3-.45,s*9.3+.45,4.83,5.45,z-.05,z+.05,'#6f7674',13);for(let z=ZF+5;z<ZP;z+=6.4)n(s*9.3-.28,s*9.3+.28,4.80,4.87,z-.5,z+.5,'#25292a',13);
  for(let z=ZT-3.4;z<ZP;z+=12.8){te([s*10.42,.95,z],[s*10.42,1.5,z],.10,'#b3200f',13,12);te([s*10.42,1.5,z],[s*10.42,1.62,z],.045,NO,5,8);n(s*10.6-.02,s*10.6+.02,1.85,2.25,z-.2,z+.2,'#b3200f',13)}for(let z=ZT+2;z<ZP;z+=6.4){te([s*10.48,3.0,z],[s*10.48,3.0,z+2.4],.035,'#4a4f50',5,6);for(let k=0;k<7;k++)te([s*10.45,3.0,z+.2+k*.33],[s*10.45,2.25-.12*(k%3),z+.2+k*.33],.022,k%2?'#8b8f8c':'#b5711f',5,5)}for(const y of[1.05,1.3])n(s*10.5-.05,s*10.5+.05,y,y+.08,ZF,ZP,'#8a1c10',13);
  n(s*5.95-.2,s*5.95+.2,0,6.1,ZP-.1,ZP+.5,'#000000',16);n(s>0?5.9:-11,s>0?11:-5.9,0,6,ZP,ZP+.4,'#1d4f6e',13);te([s*5.5,.1,ZP+2.6],[s*5.9,5.8,ZP],.05,NO,5)}
 n(-11,11,5.9,6.1,ZF,ZP,'#b0aa9a',13);for(let z=ZF+1;z<ZP;z+=3.2)n(-11,11,5.45,5.9,z-.1,z+.1,'#9a9486',13);for(const x of[-7.1,-1.8,1.8,7.1])for(let z=ZF+2.4;z<ZP-1;z+=6.4){n(x-.12,x+.12,5.32,5.42,z-.9,z+.9,NO,13);n(x-.09,x+.09,5.28,5.33,z-.85,z+.85,'#fff0cf',15)}
 n(-11,11,0,6,ZF-.2,ZF,BL,13);for(const k of[-2.5,-1.5,-.5,.5,1.5,2.5])n(k*LV-.06,k*LV+.06,0,.008,ZF+2,ZP-1,'#b8922c',5);for(let k=-3;k<=3;k++)for(let z=ZF+4;z<ZP-1;z+=4.8){te([k*LV,0,z],[k*LV,.014,z],.17,'#6b7170',5,16);te([k*LV,.014,z],[k*LV,.018,z],.115,'#0f1112',9,16)}
 // la place : ligne d'arret, butees peintes, numero de travee
 for(let k=-2;k<=2;k++)n(k*LV-1.62,k*LV+1.62,.008,.016,ZT-.07,ZT+.07,'#8f7a34',5);
 // rampe dehors
 n(-5.4,5.4,-.2,.01,ZP+.4,ZP+16,'#4a4d4c',13);for(let z=ZP+1.5;z<ZP+16;z+=1.05)n(-5.2,5.2,.01,.035,z-.05,z+.05,'#5d605e',5);for(const s of[-1,1]){n(s*5.4-.25,s*5.4+.25,-.2,.7,ZP+.6,ZP+16,'#41606a',13);for(const h of[1.15,1.65])n(s*5.4-.03,s*5.4+.03,h,h+.05,ZP+.6,ZP+16,'#a8790f',13)}
 const cale=new Mesh(mergeGeometries(IN),MI);sc.add(cale);
 const fond=new Mesh(new PlaneGeometry(18,18),new MeshBasicMaterial({map:vue,toneMapped:false}));fond.rotation.y=Math.PI;fond.position.set(0,3.15,ZP+17);sc.add(fond);
 const pose=(f,ma,G=new Group,dos)=>{const a=A.L.length,b=A.ROUES.length;f();G.add(new Mesh(mergeGeometries(A.L.splice(a)),MI));const r=A.ROUES.splice(b),o=new InstancedMesh(A.formeRoue(),MI,r.length),m=new Matrix4;r.forEach(([x,y,z,R,w],i)=>o.setMatrixAt(i,m.compose(new Vector3(x,y,z),new Quaternion,new Vector3(w,R,R))));o.frustumCulled=false;G.add(o);if(ma!=null)G.add(A.marque(ma,dos));return G};
 const cam3=CH.map(c=>{const r=pose(()=>{A.remorque(0,0,c.co,0,c.ma);A.bo(-1.16,1.16,2.46,3.80,13.6,13.70,'#efe6d2',13);A.bo(-1.16,1.16,2.34,2.46,13.6,13.70,c.co,13);A.bo(-1.16,1.16,3.80,3.86,13.6,13.70,c.co,13)},c.ma,undefined,1),t=pose(()=>A.tracteur(0,0,'#a8690f',1)),b=pose(()=>{for(const s of[-.8,.8]){A.bo(s-.06,s+.06,.05,1.08,3.3,3.42,'#6b7073',5);A.bo(s-.16,s+.16,0,.06,3.2,3.52,'#4a4f52',5)}A.ROUES.push([0,-9,0,.01,.01,0])}),o=tache(4.2,16.5,.55);o.position.set(0,.022,6.8);r.add(b,o);sc.add(r,t);r.visible=t.visible=false;return{r,t,b}});
 // la place a remplir, allumee au sol
 const but=new Group,cl=new MeshBasicMaterial({color:'#ffc95a',transparent:true,opacity:.9,depthWrite:false,toneMapped:false});for(const[x,z,w,h]of[[0,0,3.1,.16],[-1.5,1.3,.1,2.6],[1.5,1.3,.1,2.6]]){const o=new Mesh(new PlaneGeometry(w,h).rotateX(-Math.PI/2),cl);o.position.set(x,.03,ZT+z);o.renderOrder=13;but.add(o)}sc.add(but);const pi=creerDocker(D,1,{mat,cube:CU});pi.G.visible=false;sc.add(pi.G);
 // ---- numeros de travee, panneaux, halos, poussiere dans le soleil, feux de la remorque
 const ecrit=(w,h,f,lit)=>{const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*h/w);const k=c.getContext('2d');k.textAlign='center';k.textBaseline='middle';f(k,c.width,c.height);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;return new Mesh(new PlaneGeometry(w,h),new MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false,color:lit||'#b8b0a0'}))};
 for(let k=-2;k<=2;k++){const o=ecrit(1.5,1.5,(c,w,h)=>{c.fillStyle='#e8b93c';c.font='700 430px Oswald';c.fillText(String(3-k),w/2,h*.54);c.globalCompositeOperation='destination-out';for(let i=0;i<260;i++){c.globalAlpha=Math.random()*.5;c.fillRect(Math.random()*w,Math.random()*h,2+Math.random()*16,1+Math.random()*5)}},'#a3997f');o.rotation.set(-Math.PI/2,0,Math.PI);o.position.set(k*LV,.02,ZT-1.05);o.renderOrder=4;sc.add(o)}
 const pan=(x,t,u)=>{const o=ecrit(3.6,1.5,(c,w,h)=>{c.fillStyle='#e6ddc8';c.fillRect(0,0,w,h);c.strokeStyle='#8a1c10';c.lineWidth=10;c.strokeRect(12,12,w-24,h-24);c.fillStyle='#1f2629';c.font='700 74px Oswald';c.fillText(t,w/2,h*.37,w-60);c.fillStyle='#8a1c10';c.font='700 46px Oswald';c.fillText(u,w/2,h*.72,w-60)},'#8f8877');o.rotation.y=Math.PI;o.position.set(x,3.7,ZP-.03);sc.add(o)};pan(8.45,'SERRE À GAUCHE','L’AUTRE GAUCHE');pan(-8.45,'PONT 1','JOURS SANS RAYURE : 0');
 const rond=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const k=c.getContext('2d'),r=k.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.38)');r.addColorStop(1,'rgba(255,255,255,0)');k.fillStyle=r;k.fillRect(0,0,64,64);return new CanvasTexture(c)})();
 const nuee=(l,taille,co,o)=>{const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(l),3));const p=new Points(g,new PointsMaterial({size:taille,map:rond,color:co,transparent:true,opacity:o,depthWrite:false,blending:AdditiveBlending,toneMapped:false}));p.renderOrder=16;p.frustumCulled=false;sc.add(p);return p};
 {const l=[];for(const x of[-7.1,-1.8,1.8,7.1])for(let z=ZF+2.4;z<ZP-1;z+=6.4)for(const k of[-.6,0,.6])l.push(x,5.22,z+k);nuee(l,1.7,'#ffe6c0',.17)}
 const jour=new Mesh(new PlaneGeometry(26,15),new MeshBasicMaterial({map:rond,color:'#ffb067',transparent:true,opacity:.42,depthWrite:false,blending:AdditiveBlending,toneMapped:false}));jour.rotation.y=Math.PI;jour.position.set(0,3.2,ZP-2.5);jour.renderOrder=15;sc.add(jour);
 const gr=[];for(let i=0;i<90;i++)gr.push((Math.random()-.5)*16,Math.random()*5,ZT-5+Math.random()*26);const pous=nuee(gr,.045,'#ffd9a0',.55);
 const fl=new Mesh(mergeGeometries([-1,1].flatMap(s=>[new PlaneGeometry(.9,.9).translate(s*1.02,.86,13.9)])),new MeshBasicMaterial({map:rond,color:'#ff2a12',transparent:true,depthWrite:false,blending:AdditiveBlending,toneMapped:false})),fb=new Mesh(mergeGeometries([-1,1].map(s=>new PlaneGeometry(.55,.55).translate(s*.72,.86,13.9))),new MeshBasicMaterial({map:rond,color:'#fff0d0',transparent:true,depthWrite:false,blending:AdditiveBlending,toneMapped:false}));for(const o of[fl,fb]){o.renderOrder=17;o.frustumCulled=false;sc.add(o)}
 const d=creerDocker(D,0,{mat,cube:CU});d.G.position.set(CH[0].tr*LV+1.5,0,ZT-1.7);sc.add(d.G);
 return{cam3,d,but,cl,pi,fl,fb,pous}}
// ---- les gestes : les bras suivent le doigt. main = {x : vers la droite de l'ecran, y : vers soi}, null quand on lache
const P={recule:0,stop:0,avance:0,gauche:0,droite:0};let bat=0;
function gestes(d,t,dt){const m=J.main,c={recule:m?borne(0,1,m.y*1.5):0,avance:m?borne(0,1,-m.y*1.8):0,gauche:m?borne(0,1,-m.x*1.5):0,droite:m?borne(0,1,m.x*1.5):0,stop:m?0:1};for(const k in P)P[k]+=(c[k]-P[k])*(1-Math.exp(-dt*13));bat+=dt*(3.5+8*P.recule);
 d.pose('repos',t,'repos',t,1);const o=.5+.5*Math.sin(bat),b=(c,s)=>{const C=c+'_UpperArm',F=c+'_Forearm',H=c+'_Hand',v=(k,a,f,h=f)=>{const q=P[k];if(q<.01)return;d.vise(C,...a,q);d.vise(F,...f,q);d.vise(H,...h,q)};
  v('recule',[s*.45,-.25,.85],[s*.05,.35+.75*o,.95-.75*o]);v('stop',[s*.75,.75,.35],[-s*.25,1,.15]);v('avance',[s*.45,-.3+.25*o,.85],[s*.1,.15+.2*o,1],[0,.9,.5]);
  const q=P[s>0?'gauche':'droite'];if(q>.01){const h=.08+.45*Math.max(0,q-.6);d.vise(C,s,h,.15,q);d.vise(F,s,h+.2*o,.12,q);d.vise(H,s,h+.15*o,.1,q)}};b('L',1);b('R',-1)}
// ---- la remorque
const depart=i=>{const c=CH[i],X=c.tr*LV;return{i,c,X,ax:X+c.x,az:ZT+c.d+3.02,psi:c.a,al:0,v:0,file:[],cmd:[0,0],chocs:0,t:0,tape:0,fini:0,ev:0,pen:0}};
const arriere=T=>[T.ax-Math.sin(T.psi)*(13.6-AXE),T.az-Math.cos(T.psi)*(13.6-AXE)];
function place(T){const g=J.S.cam3[T.i];g.r.position.set(T.ax+Math.sin(T.psi)*AXE,0,T.az+Math.cos(T.psi)*AXE);g.r.rotation.y=Math.PI+T.psi;if(!g.part){g.t.position.set(T.ax+Math.sin(T.psi)*LW,0,T.az+Math.cos(T.psi)*LW);g.t.rotation.y=Math.PI+T.psi-T.al}}
// deux rectangles qui se croisent : les points du bord de l'un dans le repere de l'autre
const BORD=[];for(let u=-3.02;u<=10.6;u+=1.135)for(const w of[-DEMI,DEMI])BORD.push([u,w]);
const dans=(a,b)=>{const s=Math.sin(a.psi),c=Math.cos(a.psi),S=Math.sin(b.psi),C=Math.cos(b.psi);for(const[u,w]of BORD){const x=a.ax+s*u+c*w-b.ax,z=a.az+c*u-s*w-b.az,U=x*S+z*C,W=x*C-z*S;if(U>-3.02&&U<10.6&&Math.abs(W)<DEMI-.02)return true}return false};
const touche=T=>{for(const g of J.gares)if(dans(T,g)||dans(g,T))return 1;const s=Math.sin(T.psi),c=Math.cos(T.psi);for(const[u,w]of BORD){if(Math.abs(T.ax+s*u+c*w)>10.35)return 1;if(T.az+c*u-s*w<ZT-1.2)return 2}return 0};
function roule(T,dt){T.t+=dt;const c=T.c,m=J.main,z0=arriere(T)[1];
 if(c.ev==='tel'&&!T.ev&&z0-ZT<9.5){T.ev=1;T.sourd=1;dit('Allô ? Oui chérie, je recule, là.',60000);crie('Il est au téléphone ! Tapote pour siffler',1)}
 if(c.ev==='pieton'&&!T.ev&&z0-ZT<9){T.ev=1;const g=J.S.pi;g.G.visible=true;J.pieton={x:T.X-4.6,z:ZT+2.6,v:1.25,p:0};crie('Un collègue traverse !',1);son&&son.siffle('stop')}
 if(c.ev==='houle'&&!T.ev&&z0-ZT<17){T.ev=1;T.h0=T.t;crie('La houle !',1)}
 if(!T.sourd)T.file.push([T.t+c.delai,m?m.x:0,m?m.y:0]);while(T.file.length&&T.file[0][0]<=T.t){const f=T.file.shift();T.cmd=[f[1],f[2]]}
 let[x,y]=T.cmd;if(T.sourd)y=Math.max(y,.45);const vc=y>.12?c.vite*Math.pow((y-.12)/.88,1.25):y<-.2?-1.5*(-y-.2)/.8:0;T.v+=borne(-4.2*dt,2.4*dt,vc-T.v);if(!vc&&Math.abs(T.v)<.05)T.v=0;
 const k=Math.abs(x)<.1?0:Math.sign(x)*Math.pow((Math.abs(x)-.1)/.9,1.2)*(c.inverse?-1:1),sg=T.v<-.05?-1:1;T.al+=borne(-1.5*dt,1.5*dt,k*.5*sg-T.al);
 const av=[T.ax,T.az,T.psi],pas=T.v*dt;T.psi=borne(-.5,.5,T.psi+pas*Math.tan(T.al)/LW);T.ax-=Math.sin(T.psi)*pas;T.az-=Math.cos(T.psi)*pas;
 J.roulis=0;if(T.h0){const u=T.t-T.h0,f=Math.min(1,u)*Math.exp(-Math.max(0,u-7)*.6);J.roulis=Math.sin(u*1.15)*f;if(Math.abs(T.v)>.1)T.ax+=J.roulis*.24*dt}
 const h=touche(T);if(h){[T.ax,T.az,T.psi]=av;if(Math.abs(T.v)>.12&&T.t-T.tape>.8){T.chocs++;T.tape=T.t;J.secoue=Math.min(1,.35+Math.abs(T.v)*.3);tremble(60);son&&son.choc();crie(h===2?'Trop loin !':'Aïe !');dit(h===2?'Oh ! Y a plus de place, là !':['Ça, c’était pas moi.','Le voisin va être content.','Ça a fait crac, non ?'][T.chocs%3],2200)}T.v=-T.v*.25;T.sourd=0}
 const q=J.pieton;if(q){const r=arriere(T);if(r[1]-q.z<.5&&r[1]-q.z>-1&&Math.abs(r[0]-q.x)<1.55&&T.v>.05&&!q.tape){q.tape=1;T.pen+=25;T.v=0;J.secoue=.5;tremble(80);son&&son.choc();crie('Attention au collègue !');dit('Oh ! Je suis pas un plot, moi !',2600);q.v=3.4}}
 if(z0>ZT+c.d+1&&T.v<0)T.v=0}
function pieton(dt){const q=J.pieton;if(!q)return;const d=J.S.pi;q.x+=q.v*dt;q.p+=q.v*dt/1.42*1.2;d.pose('marche',q.p,'marche',q.p,1);d.G.position.set(q.x,0,q.z);d.G.rotation.y=Math.PI/2;if(q.x>J.T.X+5){if(!q.tape&&J.etat==='jeu')crie('C’est bon, vas-y');d.G.visible=false;J.pieton=null}}
// ---- affichage
let parle=0,cri=0;const dit=(t,d=3000)=>{$('dit').textContent=t;$('dit').classList.add('on');parle=performance.now()+d},tremble=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(e){}};
const crie=(t,fort)=>{const e=$('cri');e.textContent=t;e.classList.remove('on');void e.offsetWidth;e.classList.add('on');e.classList.toggle('fort',!!fort);cri=performance.now()+(fort?2600:1300)};
const cm=v=>Math.round(Math.abs(v)*100),met=v=>v>=3?Math.round(v)+' m':v>=1?v.toFixed(1).replace('.',',')+' m':Math.max(0,Math.round(v*100))+' cm';
function lisMesures(T){const[x,z]=arriere(T),e=z-ZT,dx=x-T.X,ang=T.psi;const g=e<-.04?'Trop loin':met(Math.max(0,e));const pr=Math.abs(e)<=.3;let h=Math.abs(dx)<.15&&Math.abs(ang)<.05?'Dans l’axe':cm(dx)+' cm trop '+(dx>0?'à gauche':'à droite');
 if(g!==J.g){J.g=g;$('haut1').textContent=g}if(h!==J.h){J.h=h;$('haut2').textContent=h}$('haut1').classList.toggle('ok',pr);return{x:dx,e,ang}}
function note(T,m){return Math.round(Math.max(0,100-Math.max(0,Math.abs(m.x)-.07)*95-Math.max(0,Math.abs(m.e)-.12)*70-Math.max(0,Math.abs(m.ang)-.012)*300-T.chocs*12-T.pen))}
const MOTS=[[93,'Au millimètre'],[80,'Propre'],[62,'Ça rentre'],[35,'De travers'],[0,'C’est garé, on va dire']];
function finit(T,m){const p=note(T,m);J.etat='pose';T.dep=0;J.gares.push(T);J.serie=p>=80?J.serie+1:0;const vite=T.t<9+(c=>c.d>16?4:0)(T.c)&&p>=62?2:0,sr=J.serie>1?J.serie:0,g=Math.round(p*.1+vite+sr);J.gain+=g;J.notes.push({nom:T.c.nom,p,x:cm(m.x),e:cm(m.e),chocs:T.chocs,g});
 $('haut1').textContent=MOTS.find(a=>p>=a[0])[1];$('haut1').classList.add('ok');$('haut2').textContent=p+' %';$('bourse').textContent=J.gain+' €';$('bourse').classList.remove('on');void $('bourse').offsetWidth;$('bourse').classList.add('on');crie('+ '+g+' €'+(sr?', série de '+J.serie:vite?', vite fait':''));tremble(p>=80?[25,40,25]:20);son&&son.pose(J.serie);
 dit(T.c.inverse&&p>60?'Tu vois que je savais où c’était.':p>=80?'Chapeau, collègue.':p>=62?'Ça ira pour aujourd’hui.':'Bon. Personne ne regarde.',2000);doigt(null)}
function commence(i){const S=J.S;if(!i){J.gares=[];J.notes=[];J.gain=0;J.serie=0;$('bourse').textContent='0 €';S.cam3.forEach(c=>{c.r.visible=c.t.visible=false;c.part=0})}const c=S.cam3[i];c.r.visible=c.t.visible=true;c.b.visible=false;c.part=0;J.T=depart(i);J.etat='jeu';J.roulis=0;J.pieton=null;S.pi.G.visible=false;J.g=J.h='';$('num').textContent=(i+1)+' sur '+CH.length;place(J.T);setTimeout(()=>{if(J.T.i===i&&J.etat==='jeu')dit(CH[i].dit,3200)},350);$('guide').classList.toggle('on',i===0);J.appris=i>0}
const GR=[[0,'Docker occasionnel',1],[4,'Nouveau docker',1.1],[10,'Docker',1.2],[20,'Chauffeur',1.3],[34,'Pointeur',1.4],[52,'Docker mensuel',1.55],[76,'Contremaître',1.7],[108,'Chef de service',1.9],[150,'Directeur du port',2.2],[210,'Légende du port',2.6]],grade=e=>GR.filter(g=>e>=g[0]).pop();
// la paie : 20 € par remorque parfaite, multipliee par le grade. Meme bourse et memes etoiles que le reste du jeu
async function paye(m){const C=window.COMPTE,el=$('paie');el.textContent='';if(!C)return;await C.pret;const d=C.jeu.docker||{},e0=d.etoiles||0,e=m>=85?3:m>=65?2:m>=40?1:0,g=grade(e0),so=Math.round(J.gain*g[2]),re={...(d.records||{})},v=re.placeur||{p:0,e:0};re.placeur={p:Math.max(v.p||0,so),e:Math.max(v.e||0,e)};C.payer(so,{...d,etoiles:e0+e,shifts:(d.shifts||0)+1,records:re,niveaux:d.niveaux||{}});const n=grade(e0+e);
 el.innerHTML='+ '+so+' € '+[0,1,2].map(k=>`<svg viewBox="0 0 24 24" class="${k<e?'on':''}"><path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/></svg>`).join('')+(n!==g?`<small>Tu passes ${n[1].toLowerCase()} !</small>`:'')}
function bilan(){if(J.etat==='bilan')return;J.etat='bilan';const m=Math.round(J.notes.reduce((a,b)=>a+b.p,0)/J.notes.length);let r=0;try{r=+localStorage.getItem('bd_placeur')||0;if(m>r)localStorage.setItem('bd_placeur',m)}catch(e){}paye(m).catch(e=>console.warn('paie',e));
 $('total').textContent=m+' %';$('record').textContent=m>r&&r?'Nouveau record, avant : '+r+' %':r?'Ton record : '+Math.max(r,m)+' %':'Première cale chargée';$('liste').innerHTML=J.notes.map(n=>`<li><span>${n.nom.replace('&','&amp;')}</span><b>${n.p} %</b><small>${n.x} cm de côté, ${n.e} cm de la ligne${n.chocs?', '+n.chocs+(n.chocs>1?' chocs':' choc'):''}</small></li>`).join('');$('fin').classList.add('on');$('hud').classList.add('cache');doigt(null)}
// ---- commande : un doigt, n'importe ou. On tire vers soi, il recule ; plus on tire, plus il va vite ; on penche, il tourne ; on lache, il s'arrete
let id=null,o0=null,t0=0,bouge=0;const geste=$('geste'),RY=92;
function doigt(m){if(!J)return;J.main=m;geste.classList.toggle('on',!!m);if(!m)id=null}
function siffle(){const T=J.T;son&&son.siffle('stop');crie('Fuit !');if(T.sourd){T.sourd=0;T.file=[];T.cmd=[0,0];dit('Oui oui, pardon ! Je te regarde.',2200)}}
function suit(e){let x=(e.clientX-o0[0])/RY,y=(e.clientY-o0[1])/RY;const l=Math.hypot(x,y);if(l>1.12){o0[0]+=x*RY*(1-1.12/l);o0[1]+=y*RY*(1-1.12/l);x*=1.12/l;y*=1.12/l}bouge=Math.max(bouge,l);doigt({x:borne(-1,1,x),y:borne(-1,1,y)});geste.style.transform=`translate(${o0[0]}px,${o0[1]}px)`;$('bille').style.transform=`translate(${x*RY}px,${y*RY}px)`;$('trait').setAttribute('d',`M0 0L${(x*RY).toFixed(1)} ${(y*RY).toFixed(1)}`);geste.style.setProperty('--f',Math.min(1,l).toFixed(2));if(!J.appris&&J.T.t>1&&arriere(J.T)[1]<ZT+10){J.appris=1;$('guide').classList.remove('on')}}
toile.addEventListener('pointerdown',e=>{e.preventDefault();reveil();if(!J||J.etat!=='jeu'||id!==null)return;id=e.pointerId;o0=[e.clientX,e.clientY];t0=e.timeStamp;bouge=0;try{toile.setPointerCapture(id)}catch(x){}suit(e)});
toile.addEventListener('pointermove',e=>{if(e.pointerId===id&&J.etat==='jeu')suit(e)});
for(const k of['pointerup','pointercancel','lostpointercapture'])toile.addEventListener(k,e=>{if(e.pointerId!==id)return;const bref=k==='pointerup'&&e.timeStamp-t0<(J.T.sourd?1500:350)&&bouge<.16;doigt(null);if(bref&&J.etat==='jeu')siffle()});
const TO={};const clavier=()=>{const x=(TO.ArrowRight?1:0)-(TO.ArrowLeft?1:0),y=(TO.ArrowDown?.8:0)-(TO.ArrowUp?.8:0);if(J&&J.etat==='jeu')J.main=x||y?{x,y}:null};addEventListener('keydown',e=>{if(e.key===' '&&J&&J.etat==='jeu')siffle();TO[e.key]=1;if(/^Arrow/.test(e.key))clavier()});addEventListener('keyup',e=>{TO[e.key]=0;if(/^Arrow/.test(e.key))clavier()});addEventListener('contextmenu',e=>e.preventDefault());addEventListener('blur',()=>doigt(null));
function reveil(){if(!son)son=sonPlaceur();son.reveille()}
$('rejoue').onclick=()=>{reveil();$('fin').classList.remove('on');$('hud').classList.remove('cache');commence(0)};
const bs=$('son'),ds=()=>{const on=sonActif();bs.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(on?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>';bs.setAttribute('aria-label',on?'Couper le son':'Mettre le son')},sonActif=()=>{try{return localStorage.getItem('bd_son')!=='0'}catch(e){return true}};ds();bs.onclick=()=>{try{localStorage.setItem('bd_son',sonActif()?'0':'1')}catch(e){}ds();reveil()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)doigt(null);son&&son.visible(!document.hidden)});
// ---- boucle
let av=0,tps=0,nb=0,som=0,pz=0,bipT=0;const oeil=new Vector3(CH[0].tr*LV+.22,3.1,ZT-8),vis=new Vector3(CH[0].tr*LV,1.2,ZT+8),A=new Vector3;
function avance(dt){tps+=dt;const S=J.S;let T=J.T;
 if(J.etat==='jeu'){const e0=arriere(T)[1]-ZT,ral=e0<1.3&&e0>-.3&&T.v>.15?.72:1;roule(T,dt*ral);place(T);const m=lisMesures(T);if(!J.main&&Math.abs(T.v)<.02&&T.t>1.5&&!T.sourd&&!J.pieton&&Math.abs(m.e)<=.55&&Math.abs(m.x)<1.25&&Math.abs(m.ang)<.3){T.fini+=dt;if(T.fini>.45)finit(T,m)}else T.fini=0;
  if(m.e<4&&T.v>.05&&tps>bipT){bipT=tps+borne(.09,.6,m.e*.16);son&&son.tic(m.e)}}
 else if(J.etat==='pose'){T.dep+=dt;if(T.dep>2.1)T.i+1<CH.length?commence(T.i+1):bilan()}
 // les tracteurs deteles repartent pendant que la partie continue
 for(const G of J.gares){const c=S.cam3[G.i];G.dep2=(G.dep2||0)+dt;c.b.visible=G.dep2>.35;if(G.dep2>.7&&c.t.visible){c.part=1;const a=c.t.rotation.y,v=Math.min(7,(G.dep2-.7)*3.2)*dt;c.t.position.x-=Math.sin(a)*v;c.t.position.z-=Math.cos(a)*v;c.t.rotation.y+=(Math.PI+Math.atan2(c.t.position.x,38-c.t.position.z)*1.1*(c.t.position.z>6?1:.2)-a)*Math.min(1,dt*1.6);if(c.t.position.z>40)c.t.visible=false}}
 T=J.T;gestes(S.d,tps,dt);pieton(dt);const z=arriere(T)[1],e=z-ZT,loin=lis(e/12),pres=J.etat==='jeu'?1-lis((e-.2)/3.2):J.etat==='pose'?1-lis(T.dep/1.4):0;
 const f=1-Math.exp(-dt*3.4);S.d.G.position.x+=(T.X+1.5-S.d.G.position.x)*(1-Math.exp(-dt*2.6));S.d.G.position.z=ZT-1.75+loin*1.3;S.d.G.rotation.y=-.2-.1*loin;S.but.position.x=T.X;S.but.visible=J.etat==='jeu';S.cl.opacity=.55+.35*Math.sin(tps*3.2);
 A.set(T.X+.22+.2*pres,3.1-.8*pres,ZT-8+1.3*pres);oeil.lerp(A,f);A.set(T.X+.15+(T.ax-T.X)*.3,1.15+.25*loin-.35*pres,ZT+2.5+loin*8);vis.lerp(A,f);J.secoue=Math.max(0,J.secoue-dt*1.7);const q=J.secoue*J.secoue*.16;cam.position.set(oeil.x+Math.sin(tps*41)*q,oeil.y+Math.sin(tps*53)*q,oeil.z);cam.up.set(Math.sin((J.roulis||0)*.075),1,0);cam.lookAt(vis);
 {const[x,z2]=arriere(T),r=S.cam3[T.i].r,fr=J.etat==='jeu'?(Math.abs(T.v)<.05||!J.main?1:.25):.1,rc=J.etat==='jeu'&&T.v>.05?1:0;LU.cam.value.set(x,0,z2);LU.feu.value+=(fr-LU.feu.value)*Math.min(1,dt*14);for(const o of[S.fl,S.fb]){o.position.copy(r.position);o.rotation.copy(r.rotation)}S.fl.material.opacity=.25+.75*LU.feu.value;S.fb.material.opacity+=(rc*.85-S.fb.material.opacity)*Math.min(1,dt*10);S.pous.position.set(Math.sin(tps*.11)*.5,Math.sin(tps*.17)*.25,-((tps*.12)%2))}
 const n=performance.now();if(parle&&n>parle){parle=0;$('dit').classList.remove('on')}if(cri&&n>cri){cri=0;$('cri').classList.remove('on')}son&&son.moteur(J.etat==='jeu'?Math.abs(T.v)*.6:.6,0,lis(1-e/26))}
function boucle(t){const br=(t-av)/1000||0;av=t;avance(Math.min(.05,br));gl.render(sc,cam);if(br<1&&!document.hidden){nb++;som+=br;if(som>1.5){const f=nb/som;if(f<48&&net>1.1){net=Math.max(1.1,net-.2);taille()}nb=som=0}}if(!window.__fige)requestAnimationFrame(boucle)}
decor().then(S=>{J={S,T:null,etat:'jeu',main:null,notes:[],gares:[],gain:0,serie:0,secoue:0,pieton:null};commence(0);avance(0);gl.render(sc,cam);document.body.classList.add('pret');window.__pret=1;window.__p={J,cam,gl,sc,avance,doigt,siffle,arriere,commence,info:gl.info,rend(){gl.render(sc,cam)}};requestAnimationFrame(boucle)}).catch(e=>{console.error(e);window.__panne&&window.__panne()});
