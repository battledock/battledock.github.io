// Couche « facades » : premier rang en relief (trois-fenetres marseillais), rangs suivants dessines par calcul. Independante des autres couches.
import {Group,Mesh,BufferGeometry,BufferAttribute,MeshLambertMaterial,CanvasTexture,SRGBColorSpace,NoColorSpace,RepeatWrapping,MirroredRepeatWrapping,Color,TextureLoader,Vector4} from 'three';
import {PINS} from './pins.js';
import {elague} from './elague.js';
const ZF=66;
export async function creerFacades({mat,cube,brume,grain}){
 const G=new Group;let gr=97;const al=()=>(gr=(gr*16807)%2147483647)/2147483647,r2=()=>al()*2-1,un=a=>a[al()*a.length|0],cc=new Color;
 const T=(u,w=RepeatWrapping,s)=>new Promise((o,k)=>new TextureLoader().load(u,t=>{t.colorSpace=s?SRGBColorSpace:NoColorSpace;t.wrapS=t.wrapT=w;t.anisotropy=2;o(t)},0,k)),[tu,mu]=await Promise.all([T('tex/tuiles.jpg',RepeatWrapping,1),T('quai/mur.webp?v=1',MirroredRepeatWrapping)]);
 // ---- enseignes, peintes une fois dans une planche
 const NOMS=[['BAR DES DOCKS','#6d1f17','#f0e2c0'],['ÉPICERIE','#1f4a3a','#f0e2c0'],['HÔTEL DU BASSIN','#1d3350','#ead9b4'],['BOULANGERIE','#7a4a1c','#f6e8c8'],['CORDONNIER','#2d2a28','#e2c68a'],['COIFFEUR','#8a8272','#1d2a38'],['QUINCAILLERIE','#274a63','#f1e5c9'],['CHEZ LUCETTE','#5d2440','#f2e0c8']];
 try{await document.fonts.load('700 40px Oswald')}catch(e){}
 const cv=document.createElement('canvas');cv.width=1024;cv.height=512;{const k=cv.getContext('2d');k.fillStyle='#777';k.fillRect(0,0,1024,512);NOMS.forEach(([t,f,e],i)=>{const x=(i%2)*512,y=(i>>1)*128;k.fillStyle=f;k.fillRect(x,y,512,128);k.strokeStyle=e;k.globalAlpha=.5;k.lineWidth=4;k.strokeRect(x+12,y+12,488,104);k.globalAlpha=1;k.fillStyle=e;k.font='700 74px Oswald';k.letterSpacing='5px';k.textAlign='center';k.textBaseline='middle';k.fillText(t,x+258,y+69,452);for(let j=0;j<26;j++){k.fillStyle=`rgba(40,26,14,${.05+al()*.12})`;k.fillRect(x+al()*512,y+al()*60,1+al()*4,30+al()*70)}})}
 const en=new CanvasTexture(cv);en.colorSpace=SRGBColorSpace;en.anisotropy=4;
 // ---- fabrique : chaque face porte sa position, son dessin en metres, sa teinte, son type et son tirage
 const P=[],N=[],U=[],C=[],K=[],I=[];
 const face=(a,b,c,d,n,uv,co,ty,se=0)=>{const o=P.length/3;cc.set(co);[a,b,c,d].forEach((p,i)=>{P.push(...p);N.push(...n);U.push(...uv[i]);C.push(cc.r,cc.g,cc.b);K.push(ty,se)});I.push(o,o+1,o+2,o,o+2,o+3)};
 const rc=(w,h,u=0,v=0)=>[[u,v],[u+w,v],[u+w,v+h],[u,v+h]];
 // panneau tourne vers le quai (z-) ; x0 est a droite vu du quai
 const mur=(x0,x1,y0,y1,z,co,ty,se,uv)=>face([x1,y0,z],[x0,y0,z],[x0,y1,z],[x1,y1,z],[0,0,-1],uv||rc(x1-x0,y1-y0,-x1,y0),co,ty,se);
 const bo=(x0,x1,y0,y1,z0,z1,co,ty,se=0,uv)=>{mur(x0,x1,y0,y1,z0,co,ty,se,uv);const w=z1-z0,h=y1-y0;face([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0],rc(w,h),co,ty,se);face([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0],rc(w,h),co,ty,se);face([x1,y1,z0],[x0,y1,z0],[x0,y1,z1],[x1,y1,z1],[0,1,0],rc(x1-x0,w),co,ty,se);face([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0],rc(x1-x0,w),co,ty,se)};
 const MU=['#84602a','#7c4534','#85765a','#8a6b3a','#6f7268','#8c5a3e','#786b58','#8f7740','#6b4a44'],VO=['#3c4a48','#26382c','#4b4239','#2f4656','#5a5347','#3a2c22','#45564a'],PI='#756b5a',FE='#14171a',ZI='#4a5054';
 const fenetre=(x,y,w,h,z,vol,co,fl)=>{const se=1+(al()*997|0),c=al();
  // vitrage en retrait, encadrement de pierre, appui
  mur(x-w/2,x+w/2,y,y+h,z-.012,'#ffffff',2,se,rc(1,1));const e=.13,p=z-.055;bo(x-w/2-e,x-w/2,y-.02,y+h+e,p,z,co,1);bo(x+w/2,x+w/2+e,y-.02,y+h+e,p,z,co,1);bo(x-w/2,x+w/2,y+h,y+h+e,p,z,co,1);bo(x-w/2-e-.06,x+w/2+e+.06,y-.11,y-.02,z-.16,z,co,1);if(fl>1&&c>.5)bo(x-.14,x+.14,y+h+.01,y+h+e+.07,z-.10,z,co,1);
  // volets : rabattus au mur, tires, ou entrebailles
  const q=al(),l=w/2;if(q<.52)for(const s of[-1,1]){const a=x+s*(w/2+.05),b=x+s*(w/2+.05+l),o=al()<.25?.16:.03;face([Math.max(a,b),y,z-.07-(b>a?o:0)],[Math.min(a,b),y,z-.07-(b>a?0:o)],[Math.min(a,b),y+h,z-.07-(b>a?0:o)],[Math.max(a,b),y+h,z-.07-(b>a?o:0)],[s*.1*(o>.1?2:0),0,-1],rc(l,h),vol,3,se);face([Math.max(a,b),y,z-.06],[Math.max(a,b),y,z-.06],[Math.max(a,b),y+h,z-.06],[Math.max(a,b),y+h,z-.06],[1,0,0],rc(.04,h),vol,3,se)}
  else if(q<.80){for(const s of[0,1])mur(x-w/2+s*l+.012,x-w/2+(s+1)*l-.012,y+.01,y+h-.01,z-.045,vol,3,se,rc(l,h))}
  else for(const s of[-1,1]){const a=x+s*w/2,o=l*.55,d=l*.84,f=[[a,z-.03],[a-s*o*.35,z-.03-d]];const g=f[0][0]>f[1][0]?f:[f[1],f[0]];face([g[0][0],y,g[0][1]],[g[1][0],y,g[1][1]],[g[1][0],y+h,g[1][1]],[g[0][0],y+h,g[0][1]],[-s*.9,0,-.43],rc(l,h),vol,3,se)}};
 const rail=(x0,x1,y,z,d)=>{const h=.95;for(const k of[0,.10,h])bo(x0,x1,y+k,y+k+(k===h?.045:.025),z-d-.025,z-d,FE,4);const n=Math.round((x1-x0)/.125);for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;mur(x-.009,x+.009,y,y+h,z-d-.012,FE,4)}for(const x of[x0,x1]){for(const k of[.10,h])bo(x-.012,x+.012,y+k,y+k+.03,z-d,z,FE,4)}};
 const store=(x0,x1,y,z,co,se)=>{const d=1.25,b=y-.62;face([x1,b,z-d],[x0,b,z-d],[x0,y,z-.03],[x1,y,z-.03],[0,.9,-.45],rc(x1-x0,1.3),co,10,se);mur(x0,x1,b-.24,b,z-d,co,10,se,rc(x1-x0,.24,0,1.3));for(const x of[x0,x1])face([x,b,z-d],[x,y,z],[x,y,z],[x,b,z-.02],[x===x0?-1:1,0,0],rc(.1,.1),co,10,se)};
 const LINGE=['#8c8a82','#7a3a30','#3a5a78','#a08b56','#8f9a9c','#48604c'];let nEns=0;
 const MAIS=[];
 const maison=(x0,w,i)=>{const x1=x0+w,n=Math.max(2,Math.round(w/2.38)),b=w/n,co=MU[(i*4+2)%9],vol=VO[(i*3+1)%7],pi=al()<.35?'#8a7f6c':PI,z=ZF+(al()<.3?.12:0),H=[4.05,3.45,3.15,2.75],ne=al()<.28?2:al()<.75?3:4,se=1+(al()*97|0);let y=H[0];
  const top=H.slice(1,1+Math.min(3,ne)).reduce((a,c)=>a+c,H[0])+(ne>3?2.5:0)+.35;mur(x0,x1,0,top,z,co,0,se);face([x0,0,z],[x0,0,z+12],[x0,top,z+12],[x0,top,z],[-1,0,0],rc(12,top),co,0,se);face([x1,0,z+12],[x1,0,z],[x1,top,z],[x1,top,z+12],[1,0,0],rc(12,top),co,0,se);MAIS.push([x0,x1,top]);
  bo(x0,x1,0,.55,z-.05,z,'#4c463b',1);bo(x0,x1,H[0]-.16,H[0],z-.10,z,pi,1);if(al()<.45){for(const s of[x0+.02,x1-.34])for(let k=0;k<(top-.7)/.42;k++)bo(s+(k%2?.06:0),s+.32-(k%2?0:.06),.56+k*.42,.94+k*.42,z-.035,z,pi,1)}
  // etages
  for(let f=1;f<=ne;f++){const h=f>3?2.5:H[f],hf=f===1?2.28:f===2?1.95:f===3?1.55:1.05,wf=f>3?.82:1.04,yb=y+(f===1?.42:f===2?.72:f===3?.66:.78);const long=f===1&&n>=3&&al()<.42;
   for(let k=0;k<n;k++){const x=x0+b*(k+.5);fenetre(x,yb,wf,hf,z,vol,pi,f);if(f===1&&!long&&al()<.6||f===2&&al()<.35)rail(x-.62,x+.62,yb-.02,z,.20);
    if(f>1&&al()<.10){const c=un(['#8d8b84','#9a968c']);bo(x+.72,x+1.42,yb-.15,yb+.32,z-.32,z,c,4)}
    if(f>1&&f<4&&al()<.11){const yy=yb-.28;bo(x-.95,x+.95,yy,yy+.012,z-.52,z-.505,'#55595c',4);for(let t=-.85;t<.7;){const l=.28+al()*.4,d=.4+al()*.5;mur(x+t,x+t+l,yy-d,yy,z-.51,un(LINGE),11,al()*50,rc(l,d));t+=l+.05+al()*.12}}}
   if(long){bo(x0+b*.28,x1-b*.28,yb-.20,yb-.06,z-.78,z,pi,1);for(let k=0;k<n;k++){const x=x0+b*(k+.5);for(const s of[-.42,.42])bo(x+s-.07,x+s+.07,yb-.52,yb-.20,z-.52,z,pi,1)}rail(x0+b*.30,x1-b*.30,yb-.06,z,.74);if(al()<.8)for(let t=x0+b*.5;t<x1-b*.5;t+=.5+al()*1.4)bo(t,t+.34,yb-.06,yb+.16,z-.66,z-.44,'#6a3722',1),bo(t-.05,t+.39,yb+.16,yb+.42+al()*.22,z-.70,z-.40,'#2b3a1d',12)}
   y+=h;if(f<ne&&al()<.6)bo(x0,x1,y-.06,y+.05,z-.06,z,pi,1)}
  // genoise a deux rangs, toit, gouttiere, descente
  bo(x0,x1,top-.38,top-.20,z-.20,z,'#8a5a42',6);bo(x0,x1,top-.20,top,z-.40,z,'#8a5a42',6);const r=2.5,zz=z-.55;face([x1+.04,top+.02,zz],[x0-.04,top+.02,zz],[x0-.04,top+r,z+6],[x1+.04,top+r,z+6],[0,.93,-.36],rc(w,6.9),'#ffffff',5,se);mur(x0-.04,x1+.04,top-.02,top+.09,zz,'#7a4330',6);
  for(const s of[x0,x1])face(s===x0?[s,top,z]:[s,top,z+12],s===x0?[s,top,z+12]:[s,top,z],[s,top+r,z+6],[s,top+r,z+6],[s===x0?-1:1,0,0],rc(3,1),co,0,se);bo(x0,x1,top+.03,top+.12,zz-.10,zz-.01,ZI,4);bo(x0+.10,x0+.20,.5,top-.1,z-.17,z-.07,ZI,4);
  if(al()<.85){const x=x0+w*(.2+.6*al()),yc=top+r*.62,h=1.3+al()*.7;bo(x,x+.95,yc,yc+h,z+4,z+4.6,'#7b5a48',0,se);bo(x-.06,x+1.01,yc+h,yc+h+.1,z+3.94,z+4.66,PI,1);for(let k=0;k<3;k++)bo(x+.1+k*.28,x+.28+k*.28,yc+h+.1,yc+h+.42,z+4.2,z+4.38,'#8a4a33',1)}
  if(al()<.7){const x=x0+w*(.15+.7*al()),yc=top+r*.75,h=2.1+al();mur(x-.02,x+.02,yc,yc+h,z+5,FE,4);mur(x-.62,x+.62,yc+h-.1,yc+h-.07,z+5,FE,4);for(let k=0;k<6;k++)mur(x-.56+k*.22,x-.545+k*.22,yc+h-.30+k*.012,yc+h+.12-k*.012,z+5,FE,4)}
  // rez-de-chaussee : commerce, ou portes et rideaux
  const com=al()<.55&&nEns<NOMS.length,yr=H[0]-.16;if(com){const k=nEns++,c=NOMS[k][1],m=al()<.5?0:1,xa=x0+.28,xb=x1-.28;bo(xa,xb,.12,yr-.10,z-.14,z,c,13,se);const xp=m?xa+.16:xb-1.16;mur(xp,xp+1.,.16,2.72,z-.155,'#ffffff',9,se,rc(1,1));const va=m?xp+1.14:xa+.16,vb=m?xb-.16:xp-.14,nv=Math.max(1,Math.round((vb-va)/1.9));for(let j=0;j<nv;j++){const a=va+(vb-va)*j/nv+.04,bb=va+(vb-va)*(j+1)/nv-.04;mur(a,bb,.72,2.72,z-.155,'#ffffff',7,se+j,rc(bb-a,2))}const ew=Math.min(4.2,xb-xa-.5),xm=(xa+xb)/2;mur(xm-ew/2,xm+ew/2,2.86,2.86+ew*.18,z-.16,'#ffffff',8,0,(()=>{const u=(k%2)*.5,v=1-((k>>1)+1)*.25;return[[u,v],[u+.5,v],[u+.5,v+.25],[u,v+.25]]})());if(al()<.72)store(va-.1,vb+.1,2.86,z-.16,un(['#7a2018','#234a3c','#2a4460','#8a6a2a']),se)}
  else for(let k=0;k<n;k++){const x=x0+b*(k+.5),t=al();if(k===0||t<.18){bo(x-.66,x+.66,.1,2.95,z-.06,z,pi,1);mur(x-.52,x+.52,.12,2.25,z-.07,un(['#323c36','#3f2e24','#2e3946','#4c2e28']),13,se);mur(x-.52,x+.52,2.3,2.82,z-.07,'#ffffff',2,1+(al()*997|0),rc(1,.5))}else if(t<.72){const r=Math.min(1,b/2-.14);bo(x-r-.1,x+r+.1,.1,3.1,z-.05,z,pi,1);mur(x-r,x+r,.1,2.98,z-.06,un(['#5d605e','#4a5458','#6a6254','#3f4c44']),14,1+(al()*97|0),rc(r*2,2.9))}else{fenetre(x,1.25,.95,1.5,z,vol,pi,1);for(let j=0;j<7;j++)mur(x-.42+j*.14-.01,x-.42+j*.14+.01,1.27,2.73,z-.09,FE,4)}}};
 {let x=-63,i=0;while(x<63){const w=al()<.68?6.9+al()*.9:al()<.6?9.3+al()*1.2:4.9+al()*.5;maison(x,w,i++);x+=w+.02}}
 // ---- rangs suivants et extremites : memes couleurs, fenetres calculees
 let nl=0;const loin=(x,z,w,d,h,y0)=>{const co=cc.set(MU[(nl++*4+1)%9]).multiplyScalar(.9+.25*al()).getStyle(),se=1+(al()*97|0),x1=x+w,y=y0+h;mur(x,x1,y0,y,z,co,20,se,rc(w,h));face([x,y0,z],[x,y0,z+d],[x,y,z+d],[x,y,z],[-1,0,0],rc(d,h),co,20,se+7);face([x1,y0,z+d],[x1,y0,z],[x1,y,z],[x1,y,z+d],[1,0,0],rc(d,h),co,20,se+3);const r=1.2+d*.11,m=z+d/2;if(al()<.8){face([x1+.2,y-.1,z-.5],[x-.2,y-.1,z-.5],[x-.2,y+r,m],[x1+.2,y+r,m],[0,.95,-.31],rc(w,d*.55),'#ffffff',5,se);mur(x-.2,x1+.2,y-.3,y-.08,z-.45,'#7a4330',6);for(const s of[x,x1])face(s===x?[s,y,z]:[s,y,z+d],s===x?[s,y,z+d]:[s,y,z],[s,y+r,m],[s,y+r,m],[s===x?-1:1,0,0],rc(1,1),co,0,se)}else{bo(x,x1,y,y+.9,z,z+.25,co,0,se);if(al()<.6)bo(x+w*.3,x+w*.55,y,y+2.5,z+3,z+6,co,0,se)}if(al()<.8){const a=x+w*(.15+.6*al()),h2=1.2+al();bo(a,a+1,y+r*.5,y+r+h2*.6,m-.8,m-.2,'#7b5a48',0,se)}if(al()<.5){const a=x+w*al();mur(a-.03,a+.03,y+r*.7,y+r+2,m,FE,4);mur(a-.6,a+.6,y+r+1.8,y+r+1.86,m,FE,4)}};
 for(const[z,y0,hm,a,b]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let x=a;while(x<b){const w=7+al()*5;loin(x,z,Math.min(w,b-x)-.03,12,hm*(.8+.35*al()),y0);x+=w}}
 for(const[z,y0,hm,n]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let x=-118;while(x<118){const w=(7+al()*8)*n;if(al()>.05)loin(x,z+al()*4,w-.05,11,hm*(.72+.5*al()),y0);x+=w}}
 elague(P,I,[[P,3],[N,3],[U,2],[C,3],[K,2]],80);
 const g=new BufferGeometry;for(const[k,a,n]of[['position',P,3],['normal',N,3],['uv',U,2],['teinte',C,3],['genre',K,2]])g.setAttribute(k,new BufferAttribute(new Float32Array(a),n));g.setIndex(I);
 // ombres des pins sur les murs : le soleil bas les pousse de 3 m sur la droite
 const om=PINS.map(([x,z,v,s])=>{const H=[11.2,10.,12.1][v]*s,d=(ZF-z)/.9;return new Vector4(x+d*.40+[.9,-1.3,.5][v]*.9*s,H*.915-d*.15,[5.2,4.7,5.7][v]*s*.93,x+d*.40)});
 const m=new MeshLambertMaterial({map:tu});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{mur:{value:mu},gra:{value:grain},ens:{value:en},omb:{value:om}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvT=teinte;vG=genre;wP=position;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${PINS.length}];float rgF;vec3 feu;
float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ba(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}
// une vitre : reflet du ciel, ombre du linteau, rideaux, parfois allumee
vec3 vitre(vec2 f,float s,vec2 w,out vec3 e){float h=hf(vec2(s,1.7)),li=step(.84,h);vec3 c=mix(vec3(.030,.038,.048),vec3(.11,.145,.19),f.y*f.y*.7*hf(vec2(s,8.)));float rid=step(.45,hf(vec2(s,3.)))*(1.-ba(f,vec2(.30,-.1),vec2(.70,1.1),w+.05));c=mix(c,vec3(.085,.078,.066)*(.75+.25*sin(f.x*70.)),rid*.8);c*=mix(1.,.35,smoothstep(.80,1.,f.y))*mix(1.,.55,smoothstep(.10,.0,f.x));
e=vec3(1.,.47,.14)*li*(.20+.22*f.y)*(1.-rid*.5);float cr=max(smoothstep(.035+w.x,.035,abs(f.x-.5)),max(smoothstep(.022+w.y,.022,abs(f.y-.36)),smoothstep(.022+w.y,.022,abs(f.y-.70))));cr=max(cr,1.-ba(f,vec2(.05,.03),vec2(.95,.975),w));e*=1.-cr;return mix(c,vec3(.15,.14,.122),cr*.9);}`)
  .replace('#include <map_fragment>',`float ty=vG.x,se=vG.y;vec2 u=vMapUv;feu=vec3(0.);rgF=.92;vec3 c=vT;float D=length(vViewPosition);vec2 q=vec2(abs(vNormal.x)>.8?wP.z:wP.x,wP.y);vec3 A=vec3(texture2D(gra,q*.35).r);
if(ty<.5){vec3 M=texture2D(mur,vec2((q.x+se*3.7)/23.,.36+q.y/24.)).rgb,M2=texture2D(mur,vec2((q.x+se*9.1)/61.,.30+q.y/52.)).rgb;c*=.55+.55*M.g+.45*M2.g;c=mix(c,c*vec3(.62,.60,.58),clamp(M.r*.75+M2.r*.45,0.,.75));c=mix(c,vec3(.19,.155,.115),smoothstep(.5,.9,M.b)*step(.55,hf(vec2(se,4.)))*.55);c*=.70+.30*A.r;c*=mix(.58,1.,smoothstep(.3,3.2,wP.y));}
else if(ty<1.5){c*=.62+.5*A.r+.25*texture2D(mur,q*vec2(.05,.11)).g;}
else if(ty<2.5){c=vitre(u,se,fwidth(u),feu);rgF=.25;}
else if(ty<3.5){float l=u.y/.058,wl=fwidth(l),la=mix(.5+.5*sin(l*6.2832),.5,smoothstep(.25,.7,wl));vec2 f=u/vec2(.52,2.);float ca=1.-ba(fract(vec2(u.x/.52,u.y/1.02)),vec2(.11,.06),vec2(.89,.94),fwidth(u)*1.5);c*=mix(.45+.75*la,.95,ca)*(.68+.42*hf(vec2(se,2.)))*(.7+.55*A.r);c=mix(c,vec3(.20,.17,.13),smoothstep(.66,.80,A.r*.6+.3*hf(vec2(se,6.)))*.5);rgF=.7;}
else if(ty<4.5){c*=.75+.5*A.r;rgF=.55;}
else if(ty<5.5){vec3 t=texture2D(map,u*.42).rgb;c=t*vec3(.50,.40,.36)*(.72+.4*texture2D(mur,q*vec2(.03,.04)+se).g+.25*A.r);c=mix(c,vec3(.09,.085,.06),smoothstep(.55,.8,texture2D(mur,vec2(wP.x*.05,wP.z*.09)).g)*.4);}
else if(ty<6.5){float k=fract(q.x/.21),a=sqrt(max(0.,1.-pow(k*2.-1.,2.)));c*=mix(.30+.95*a,.85,smoothstep(.3,.8,fwidth(q.x/.21)))*(.7+.5*A.r);}
else if(ty<7.5){vec2 w=fwidth(u);float li=step(.30,hf(vec2(se,5.)));c=mix(vec3(.05,.06,.07),vec3(.13,.17,.21),u.y*.35);float et=smoothstep(.03+w.y,.03,abs(fract(u.y/.52)-.5)*.52-.0)*step(u.y,1.6);float ob=step(.35,hf(floor(vec2(u.x/.17,u.y/.52))+se))*step(fract(u.y/.52),.25+.5*hf(floor(vec2(u.x/.17,u.y/.52))+se+9.));vec3 pr=mix(vec3(.28,.10,.05),vec3(.30,.27,.16),hf(floor(vec2(u.x/.17,u.y/.52))+3.));feu=li*(vec3(1.,.50,.17)*(.12+.13*u.y)*(1.-.75*ob)+pr*ob*.22)*(1.-et*.6);c=mix(c,pr*.4,ob*.6);rgF=.18;}
else if(ty<8.5){c=texture2D(ens,u).rgb*.55;rgF=.6;}
else if(ty<9.5){vec2 w=fwidth(u);float v=ba(u,vec2(.16,.40),vec2(.84,.94),w);c=mix(vec3(.10,.055,.03)*(.7+.6*A.r),vec3(.07,.08,.09),v);feu=vec3(1.,.58,.25)*v*.30*step(.3,hf(vec2(se,5.)));}
else if(ty<10.5){float b=smoothstep(.47,.53,abs(fract(u.x/.46)-.5)*2.);c=mix(c,vec3(.36,.33,.27),b)*(.75+.4*A.r);}
else if(ty<11.5){c*=.8+.35*sin(u.x*26.+se)*.5+.2*A.r;feu=c*.10;}
else if(ty<12.5){c*=.45+1.2*A.r*A.g*2.;}
else if(ty<13.5){vec2 w=fwidth(u);float pa=ba(fract(u/vec2(.72,1.05)),vec2(.10,.07),vec2(.90,.93),w*2.);c*=mix(.72,1.05,pa)*(.68+.5*A.r);rgF=.6;}
else if(ty<14.5){float l=u.y/.105,a=mix(.5+.5*sin(l*6.2832),.6,smoothstep(.25,.7,fwidth(l)));c*=(.55+.6*a)*(.55+.7*texture2D(mur,u*vec2(.11,.17)+se).g);float tg=smoothstep(.50,.53,texture2D(gra,u*vec2(.10,.16)+se*.37).r)*step(.5,hf(vec2(se,2.)))*ba(u,vec2(.1,.4),vec2(1.9,1.9),vec2(.2));c=mix(c,mix(vec3(.10,.19,.27),vec3(.30,.12,.16),hf(vec2(se,3.))),tg*.45);rgF=.62;}
else{vec2 v=u/vec2(2.45,3.05),f=floor(v),k=v-f,w=max(fwidth(v)*.6,vec2(.004));vec3 M=texture2D(mur,vec2((q.x+se*3.7)/23.,.36+q.y/24.)).rgb;c*=(.58+.75*M.g)*(1.-.35*M.r)*(.9+.2*A.r);float s2=hf(f+se)*900.,h=hf(f+se+2.);vec2 a=(k-vec2(.29,.16))/vec2(.42,.66);vec3 e;vec3 vi=vitre(clamp(a,0.,1.),s2,w/vec2(.42,.66),e);float fe=ba(k,vec2(.29,.16),vec2(.71,.82),w),ca=ba(k,vec2(.235,.12),vec2(.765,.87),w);c=mix(c,c*1.25+.02,ca*.8);vec3 vo=mix(vec3(.055,.085,.075),mix(vec3(.10,.085,.065),vec3(.045,.075,.11),step(.66,hf(vec2(se,5.)))),step(.33,hf(vec2(se,5.))));vo*=.7+.5*hf(vec2(s2,2.));float fer=step(.58,h);vec3 vl=vo*mix(.8+.35*sin(u.y*105.),.85,smoothstep(.2,.6,w.y*8.));c=mix(c,mix(vi,vl,fer),fe);feu=e*fe*(1.-fer)*.9;float cv=ba(k,vec2(.05,.155),vec2(.235,.825),w)+ba(k,vec2(.765,.155),vec2(.95,.825),w);c=mix(c,vl,cv*(1.-fer));c*=1.-.35*ba(k,vec2(.22,.04),vec2(.78,.115),w*2.);rgF=mix(.92,.3,fe*(1.-fer));}
// ombre des pins, avec des percees de soleil
if(wP.z<67.&&wP.y<13.5&&D<75.){float o=0.;{int i=int(clamp(floor((wP.x+41.5)/15.2+.5),0.,6.));vec2 d=(wP.xy-omb[i].xy)/vec2(omb[i].z,1.75);float ld=length(d),yb=omb[i].y-.9;if(ld<1.6){float br=texture2D(gra,wP.xy*.13).r;o=smoothstep(1.12,.72,ld+(br-.5)*.95);}o=max(o,smoothstep(.30,.20,abs(wP.x-mix(omb[i].w,omb[i].x,clamp(wP.y/yb,0.,1.))))*step(wP.y,yb));}ombre_=o;}
if(ty>1.5&&ty<2.5||ty>6.5&&ty<7.5)ombre_=max(ombre_,.93);else if(ty>19.)ombre_=max(ombre_,step(rgF,.5)*.9);
diffuseColor.rgb=c;`).replace('float rgF;vec3 feu;','float rgF;vec3 feu;float ombre_=0.;').replace('#include <roughnessmap_fragment>','float roughnessFactor=rgF;').replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=feu;');mat(s,cube);
  s.fragmentShader=s.fragmentShader.replace('getDirectionalLightInfo( directionalLight, directLight );','getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;');brume(s,34000,50)};
 const o=new Mesh(g,m);o.renderOrder=5;G.add(o);G.userData={tri:I.length/3};return G}
