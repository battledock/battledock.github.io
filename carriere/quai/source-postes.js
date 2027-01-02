// Les postes de travail du quai : un tableau d'embauche qu'on touche, et les chefs qui attendent devant chaque poste.
import {Group,Vector3,Vector2,Raycaster,Mesh,PlaneGeometry,BoxGeometry,CanvasTexture,SRGBColorSpace,MeshLambertMaterial,Color} from 'three';
import {creerDocker,tache} from './dockers.js';
import {POSTES,niveau,grade,suivant,avance,ouvert} from './grades.js';
const CHEFS={placeur:[-21.75,10.9,1],saisie:[-21.75,16.9,0],twists:[20.25,15.3,0],barres:[8.4,3.3,1],grue:[20.25,8.0,1]};
export const TAB={x:1.25,z:21.6,r:-.10};
const W=2.15,H=2.95,Y=1.98,CW=1080,CH=1481,HY=255,HL=(CH-HY)/POSTES.length,OR='#e9c273';
export function creerPostes({D,mat,cube,J,cam}){
 const G=new Group,st=document.createElement('style');st.textContent=`#prendre{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom) + 30px);width:min(330px,calc(100vw - 32px));padding:12px 18px;border:1.5px solid rgba(255,226,168,.75);border-radius:16px;background:rgba(24,17,11,.66);color:#fff;text-align:center;text-decoration:none;font:400 14px/1.4 Inter,sans-serif;opacity:0;visibility:hidden;transition:opacity .25s,visibility .25s;touch-action:manipulation}#prendre b{display:block;font:700 20px/1.25 Oswald,sans-serif;color:#ffe2a8;letter-spacing:.02em}#prendre.on{opacity:1;visibility:visible}#prendre.on~#mot{visibility:hidden}#prendre.ferme{border-color:rgba(255,255,255,.32)}#prendre.ferme b{color:#fff}`;document.head.append(st);
 const mot=document.getElementById('mot'),b=document.createElement('a');b.id='prendre';document.body.insertBefore(b,mot);for(const e of['pointerdown','touchstart','pointerup','touchend'])b.addEventListener(e,x=>x.stopPropagation());
 const compte=()=>((window.COMPTE||{}).jeu||{}).docker||{},manque=p=>{const g=grade(p.et)[1].toLowerCase(),d=compte(),s=suivant(niveau(d));return s&&s[0]===p.et?'Il faut être '+g+', tu y es à '+Math.floor(avance(niveau(d))*100)+' %':'Il faut être '+g};
 // ---- le tableau
 const m=o=>{const q=new MeshLambertMaterial(o);q.onBeforeCompile=s=>mat(s,cube);q.customProgramCacheKey=()=>'tab'+!!o.map;return q},T=new Group,bois=m({color:'#3a2a1c'}),fer=m({color:'#2b3134'}),bo=(w,h,d,x,y,z,q)=>{const e=new Mesh(new BoxGeometry(w,h,d),q);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;T.add(e)};
 for(const s of[-1,1]){bo(.09,3.52,.09,s*(W/2+.02),1.76,-.05,fer);bo(.5,.05,.7,s*(W/2+.02),.025,-.05,fer)}bo(W+.16,H+.16,.07,0,Y,-.02,bois);bo(W+.42,.06,.46,0,Y+H/2+.17,.10,fer);
 const c=document.createElement('canvas');c.width=CW;c.height=CH;const tx=new CanvasTexture(c);tx.colorSpace=SRGBColorSpace;tx.anisotropy=8;const face=new Mesh(new PlaneGeometry(W,H),m({map:tx,color:new Color(1.55,1.55,1.5)}));face.position.set(0,Y,.022);T.add(face);const ta=tache(3.2,1.6,.6);ta.position.set(0,.02,0);T.add(ta);T.position.set(TAB.x,0,TAB.z);T.rotation.y=TAB.r;G.add(T);
 let doigt=-1;const grain=Array.from({length:420},()=>[Math.random()*CW,Math.random()*CH,60+Math.random()*200,1+Math.random()*3,Math.random()*.02]);
 function peins(){const k=c.getContext('2d'),d=compte(),n=niveau(d),g=grade(n),s=suivant(n);k.setTransform(1,0,0,1,0,0);k.fillStyle='#1d4a47';k.fillRect(0,0,CW,CH);for(const[x,y,w,h,a]of grain){k.fillStyle=`rgba(255,255,255,${a})`;k.fillRect(x,y,w,h)}
  k.textBaseline='middle';k.textAlign='left';k.fillStyle='#efe6cf';k.font='700 108px Oswald';k.letterSpacing='3px';k.fillText('EMBAUCHE',60,100);k.letterSpacing='1px';k.textAlign='right';k.fillStyle=OR;k.font='700 48px Oswald';k.fillText(g[1],CW-60,76);k.fillStyle='rgba(239,230,207,.8)';k.font='500 40px Oswald';k.fillText(s?s[1]+' à '+Math.floor(avance(n)*100)+' %':'Plus haut, y a personne',CW-60,132);
  k.fillStyle='rgba(239,230,207,.22)';k.fillRect(60,200,CW-120,8);k.fillStyle=OR;k.fillRect(60,200,(CW-120)*Math.max(.01,avance(n)),8);
  POSTES.forEach((p,i)=>{const y=HY+HL*(i+.5),o=ouvert(d,p);if(i===doigt){k.fillStyle='rgba(233,194,115,.18)';k.fillRect(24,y-HL/2+6,CW-48,HL-12)}k.textAlign='left';k.fillStyle=o?'#f6efdc':'rgba(240,232,210,.5)';k.font='700 96px Oswald';k.fillText(p.nom,60,y-30);const r=(d.records||{})[p.cle];k.font='500 50px Oswald';k.fillStyle=o?OR:'rgba(240,232,210,.5)';k.fillText(o?(r?'Ta meilleure paie : '+Math.round(r.p)+' €':'À essayer'):grade(p.et)[1],62,y+56);
   k.textAlign='right';if(o){k.font='700 84px Oswald';k.fillStyle=OR;k.fillText(Math.round(p.paie*g[2])+' €',CW-60,y)}else{k.strokeStyle='rgba(240,232,210,.55)';k.lineWidth=8;k.lineJoin='round';k.strokeRect(CW-118,y-6,54,42);k.beginPath();k.arc(CW-91,y-8,17,Math.PI,0);k.stroke()}if(i<POSTES.length-1){k.fillStyle='rgba(239,230,207,.2)';k.fillRect(60,y+HL/2-1,CW-120,2)}});tx.needsUpdate=true}
 peins();Promise.all(['700 96px Oswald','500 50px Oswald'].map(f=>document.fonts.load(f))).then(peins);if(window.COMPTE)COMPTE.pret.then(peins);addEventListener('pageshow',()=>{doigt=-1;peins()});
 // ---- on touche une ligne : un toucher bref, sans glisser
 const v=new Vector3,ray=new Raycaster,so=new Vector2,vue=document.getElementById('vue');let t0=null,tm=0;
 const ligne=e=>{so.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(so,cam);const h=ray.intersectObject(face)[0];if(!h||h.distance>13)return-1;const i=Math.floor(((1-h.uv.y)*CH-HY)/HL);return i>=0&&i<POSTES.length?i:-1};
 const dit=t=>{mot.textContent=t;mot.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>mot.classList.remove('on'),3200)};
 vue.addEventListener('pointerdown',e=>{t0=t0?null:[e.clientX,e.clientY,e.timeStamp,e.pointerId]});
 vue.addEventListener('pointerup',e=>{const a=t0;t0=null;if(!a||a[3]!==e.pointerId||Math.hypot(e.clientX-a[0],e.clientY-a[1])>12||e.timeStamp-a[2]>600)return;const i=ligne(e);if(i<0)return;const p=POSTES[i];if(!ouvert(compte(),p))return dit(manque(p));doigt=i;peins();setTimeout(()=>{location.href=p.page},130)});
 vue.addEventListener('pointercancel',()=>{t0=null});
 // ---- les chefs
 const P=POSTES.map(p=>{const[x,z,k]=CHEFS[p.cle],d=creerDocker(D,k,{mat,cube});d.G.position.set(x,0,z);G.add(d.G);return{p,x,z,d,w:0}});let la=null;
 window.__tab=i=>{cam.updateMatrixWorld();v.set((.5-.5)*W,H/2-(HY+HL*(i+.5))/CH*H,0);face.updateMatrixWorld();face.localToWorld(v).project(cam);return[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]};
 window.__tab.etat=()=>{const n=niveau(compte());return[grade(n)[1],Math.floor(avance(n)*100)]};
 return{G,vit(t,dt=.016){if(!window.__pret)return;
  // on ne traverse pas le tableau
  {const c=Math.cos(TAB.r),s=Math.sin(TAB.r),dx=J.x-TAB.x,dz=J.z-TAB.z,lx=dx*c-dz*s,lz=dx*s+dz*c,mx=W/2+.55,mz=.62;if(Math.abs(lx)<mx&&Math.abs(lz)<mz){let nx=lx,nz=lz;if(mx-Math.abs(lx)<mz-Math.abs(lz))nx=Math.sign(lx||1)*mx;else nz=Math.sign(lz||1)*mz;J.x=TAB.x+nx*c+nz*s;J.z=TAB.z-nx*s+nz*c}}
  let pres=null,lp=7.5;for(const q of P){const dx=J.x-q.x,dz=J.z-q.z,l=Math.hypot(dx,dz);if(l<lp){pres=q;lp=l}v.set(q.x,1,q.z).project(cam);if(l>34&&!(v.z<1&&Math.abs(v.x)<1.1))continue;
   q.w+=((l<9?1:0)-q.w)*Math.min(1,dt*4);q.d.pose('repos',t,'repos',t,1);q.d.G.rotation.y=Math.atan2(dx,dz);if(q.w>.01){const a=q.d.G.rotation.y,c=Math.cos(a),s=Math.sin(a),f=(x,y,z)=>[x*c+z*s,y,-x*s+z*c],o=.28*Math.sin(t*6);q.d.vise('R_UpperArm',...f(-.85,.25,.35),q.w);q.d.vise('R_Forearm',...f(-.15+o,1,.25),q.w);q.d.vise('R_Hand',...f(o*1.4,1,.2),q.w)}}
  if(pres!==la){la=pres;if(pres){const p=pres.p,o=ouvert(compte(),p);b.classList.toggle('ferme',!o);if(o)b.href=p.page;else b.removeAttribute('href');b.innerHTML='<b>'+p.nom+'</b>'+(o?p.mot:manque(p))}b.classList.toggle('on',!!pres)}}}}
