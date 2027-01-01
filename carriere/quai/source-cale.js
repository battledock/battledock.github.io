// La cale de La Sardine, partagee par les postes. Tire de placeur.js par cale.py : ne pas modifier a la main.
import {Points,PointsMaterial,BufferGeometry,BufferAttribute,AdditiveBlending,CanvasTexture,MeshLambertMaterial,WebGLRenderer,Scene,PerspectiveCamera,Group,Mesh,InstancedMesh,Matrix4,Quaternion,Vector3,TextureLoader,NoColorSpace,SRGBColorSpace,RepeatWrapping,MirroredRepeatWrapping,MeshBasicMaterial,PlaneGeometry,AgXToneMapping,Color} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {mat} from './bateau.js';
import {creerAtelier} from './atelier.js';
import {chargeDockers,creerDocker,tache} from './dockers.js';
const LV=3.55,ZT=-9,ZP=30,ZF=-26;
export const LU={cam:{value:new Vector3(0,0,-50)},feu:{value:0}};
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
export async function creerCale({sc,CH,CU,charge}){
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
 
 return{cam3,A,D,MI,but,pi,fl,fb,pous}}
