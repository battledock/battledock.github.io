// Couche « portique » : la grue de quai du Massilia, a droite. Elle roule sur le rail du bord (z=3) et sur un rail pose en retrait (z=21.3).
import {Group,Mesh,InstancedMesh,BoxGeometry,CylinderGeometry,SphereGeometry,TorusGeometry,Matrix4,Quaternion,Vector3,CanvasTexture,SRGBColorSpace,MeshLambertMaterial,PlaneGeometry} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {tailler} from './elague.js';
export async function creerPortique({mat,cube,temps,pile,outils}){
 const{L,met,bo,tige,M,MP,tracteur,ROUES,formeRoue,profil}=outils,G=new Group,P=[],Z1=3,Z2=21.3,JA='#a8721a',JB='#8f6118',GR='#4a5054',NO='#22272a',BL='#b9b3a4',BE='#6d675c';
 const B=(...a)=>bo(...a,P),T=(a,b,r,co,ty=13,n=8,r1)=>tige(a,b,r,co,ty,n,P,r1);
 const garde=(a,b,co='#a8790f')=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.round(d/2));for(const h of[.55,1.05])T([a[0],a[1]+h,a[2]],[b[0],b[1]+h,b[2]],.022,co,13,4);for(let i=0;i<=n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=a[2]+(b[2]-a[2])*t;T([x,y,z],[x,y+1.05,z],.022,co,13,4)}};
 const H=29,AP=46; // dessous des poutres, sommet du chevalet
 const charpente=(X,leve,fin,c1=JA,c2=JB)=>{const E=8.4,xs=[X-E,X+E];
  for(const x of xs)for(const z of[Z1,Z2]){B(x-.65,x+.65,2.3,H+1.6,z-.75,z+.75,c1,13);B(x-.95,x+.95,2.1,3.1,z-.9,z+.9,c2,13);for(const y of[9,15.5,22.5])B(x-.70,x+.70,y,y+.18,z-.80,z+.80,c2,13)}
  for(const z of[Z1,Z2]){B(X-E,X+E,2.5,3.9,z-.55,z+.55,c1,13);B(X-E,X+E,H-.2,H+1.5,z-.6,z+.6,c1,13);
   for(const x of xs){B(x-2.9,x+2.9,1.45,2.15,z-.42,z+.42,c2,13);for(const s of[-1,1]){B(x+s*1.5-1.15,x+s*1.5+1.15,.62,1.5,z-.36,z+.36,'#000000',16);for(const k of fin?[-.62,.62]:[0]){const g=new CylinderGeometry(.40,.40,.20,fin?18:8);g.rotateX(Math.PI/2);g.translate(x+s*1.5+k,.41,z);met(g,'#6a6c6a',5,P);if(fin){const h=new CylinderGeometry(.47,.47,.05,18);h.rotateX(Math.PI/2);h.translate(x+s*1.5+k,.41,z+.11);met(h,GR,5,P);const j=new CylinderGeometry(.15,.15,.52,10);j.rotateX(Math.PI/2);j.translate(x+s*1.5+k,.41,z);met(j,NO,5,P)}}}}
   if(fin)for(const s of[-1,1]){T([X+s*(E+2.9),.95,z],[X+s*(E+3.5),.95,z],.13,NO,9,12);B(X+s*(E+2.75)-.1,X+s*(E+2.75)+.1,.5,1.45,z-.4,z+.4,'#8a1c10',13)}}
  for(const x of xs){B(x-.55,x+.55,12.6,14.1,Z1,Z2,c1,13);B(x-.5,x+.5,H-.2,H+1.3,Z1,Z2,c1,13);T([x,14,Z1+.5],[x,H-.2,(Z1+Z2)/2],.34,c1,13,12);T([x,14,Z2-.5],[x,H-.2,(Z1+Z2)/2],.34,c1,13,12)}
  // poutres jumelles, puis la fleche cote navire
  const y0=H+1.5,y1=y0+1.9;for(const s of[-1,1]){const x=X+s*2.9;B(x-.45,x+.45,y0,y1,0,34,c1,13);if(!leve)B(x-.45,x+.45,y0,y1-.1,-25,-.25,c1,13);else T([x,y1-.9,0],[x,y1+24.6,-5.2],.62,c1,13,8)}
  if(!leve)for(const z of[-25,-17,-8,-1.5])B(X-2.9,X+2.9,y0+.3,y1-.3,z,z+.6,c2,13);for(const z of[9,26,33.3])B(X-2.9,X+2.9,y0+.3,y1-.3,z,z+.6,c2,13);
  // chevalet et haubans
  const zA=5.2;for(const s of[-1,1]){const x=X+s*2.7;T([X+s*E,H+1.4,Z1],[x,AP,zA],.42,c1,13,12,.34);T([x,AP,zA],[X+s*E,H+1.4,Z2],.24,c1,13,10);T([x,AP,zA],[X+s*2.9,y1,32],.10,c2,13,6);if(!leve){T([x,AP,zA],[X+s*2.9,y1,-11],.10,c2,13,6);T([x,AP,zA],[X+s*2.9,y1,-23],.10,c2,13,6)}else T([x,AP,zA],[X+s*2.9,y1+20,-4.3],.10,c2,13,6)}
  B(X-3.2,X+3.2,AP-.35,AP+.45,zA-.5,zA+.5,c1,13);B(X-4.9,X+4.9,38.6,39.2,Z1+.9,Z1+1.5,c2,13);
  // salle des machines
  B(X-3.5,X+3.5,y1,y1+.25,15,29,GR,13);B(X-3.2,X+3.2,y1+.25,y1+4.4,16,28,BL,13);B(X-3.4,X+3.4,y1+4.4,y1+4.65,15.8,28.2,'#1c4a5c',13)};
 const X=37,E=8.4,YH=H+1.5,y1=YH+1.9;charpente(X,false,true);
 {// details qu'on lit depuis le quai
  for(const s of[-1,1]){garde([X+s*3.75,y1,-24.5],[X+s*3.75,y1,14.6]);B(X+s*3.35,X+s*3.35+.9*(s>0?1:0)+(s<0?-.0:0)+.02,y1-.08,y1,-24.6,15,GR,13)}garde([X-3.9,y1+.25,15],[X-3.9,y1+.25,29]);for(let z=17.5;z<27;z+=2.2){B(X-3.23,X-3.19,y1+2.0,y1+3.1,z,z+1.3,'#000000',14)}for(let k=0;k<7;k++)B(X-3.24,X-3.19,y1+.7+k*.13,y1+.77+k*.13,20,24,NO,13);
  garde([X-E-.55,14.1,Z1+.9],[X-E-.55,14.1,Z2-.9]);garde([X+E+.55,14.1,Z1+.9],[X+E+.55,14.1,Z2-.9]);
  // escalier : six volees contre le pied cote ville
  {const x=X-E-1.55,a=Z2-5.6,b=Z2-1.1;let y=3.1,d=1;const n=6,h=(H-3.1+.6)/n;B(x-.5,x+.9,y-.08,y,b-.1,b+1.1,GR,13);for(let i=0;i<n;i++){const z0=d>0?b:a,z2=d>0?a:b,X0=x+(i%2?.42:-.42);for(const s of[-.34,.34])T([X0+s,y,z0],[X0+s,y+h,z2],.07,c_(JB),13,5);for(let k=1;k<15;k++){const t=k/15,z=z0+(z2-z0)*t;B(X0-.34,X0+.34,y+h*t-.02,y+h*t+.02,z-.13,z+.13,GR,13)}garde([X0+(i%2?.36:-.36),y,z0],[X0+(i%2?.36:-.36),y+h,z2]);y+=h;const q=d>0?a-1.1:b;B(x-.85,x+.85,y-.08,y,q,q+1.1,GR,13);garde([x-.85,y,q],[x-.85,y,q+1.1]);T([x+.85,y-.06,q+.5],[X-E,y-.06,q+.5],.06,JB,13,5);d=-d}}
  // tambour du cable, boitier electrique
  {const c=[X-E+4.4,5.9,Z1+.95];for(const s of[-.22,.22]){const g=new TorusGeometry(1.75,.06,6,36);g.translate(c[0],c[1],c[2]+s);met(g,JB,13,P);for(let k=0;k<5;k++){const v=k*.6283;T([c[0]-Math.cos(v)*1.72,c[1]-Math.sin(v)*1.72,c[2]+s],[c[0]+Math.cos(v)*1.72,c[1]+Math.sin(v)*1.72,c[2]+s],.035,JB,13,4)}}const g=new CylinderGeometry(1.25,1.25,.34,28);g.rotateX(Math.PI/2);g.translate(...c);met(g,'#17191b',9,P);B(c[0]-.3,c[0]+.3,3.9,5.8,Z1+.5,Z1+.75,JB,13);T([c[0]-1.25,c[1],c[2]],[c[0]-1.25,.05,c[2]+.1],.04,'#17191b',9,6)}
  B(X-E+.66,X-E+1.3,3.9,5.7,Z2-.5,Z2+.4,'#8f8a7c',13);
  for(const s of[-1,1])for(const z of[6.5,17.5]){B(X+s*(E-.7)-.25,X+s*(E-.7)+.25,12.15,12.6,z-.4,z+.4,NO,13);B(X+s*(E-.7)-.2,X+s*(E-.7)+.2,12.10,12.16,z-.34,z+.34,'#f0dcae',15)}for(const z of[-20,-5,26])for(const s of[-1,1]){B(X+s*2.9-.3,X+s*2.9+.3,YH-.45,YH,z-.4,z+.4,NO,13);B(X+s*2.9-.25,X+s*2.9+.25,YH-.5,YH-.44,z-.34,z+.34,'#f0dcae',15)}
  for(const s of[-2.7,2.7]){const g=new SphereGeometry(.22,12,8);g.translate(X+s,AP+.75,5.2);met(g,'#d0200f',15,P)}
  // bandes de securite au pied
  for(const x of[X-E,X+E])for(const z of[Z1,Z2])B(x-.67,x+.67,3.9,5.3,z-.77,z+.77,'#000000',16)}
 function c_(c){return c}
 // ---- chariot, cabine du grutier, cables
 const ZC=13.4,YC=6.6; // file du camion, dessous du conteneur
 {B(X-3.3,X+3.3,YH-.55,YH-.1,ZC-2.6,ZC+2.6,GR,13);for(const s of[-1,1])for(const z of[-2,2])B(X+s*2.9-.5,X+s*2.9+.5,YH-.1,YH+.0,ZC+z-.3,ZC+z+.3,NO,5);
  const a=X-3.6,b=X-1.2,z0=ZC-5.4,z1=ZC-2.9;B(a,b,YH-3.4,YH-.55,z0,z1,BL,13);B(a-.04,b+.04,YH-3.0,YH-1.35,z0-.03,z1+.03,'#000000',14);for(const x of[a,b])for(const z of[z0,z1])B(x-.06,x+.06,YH-3.4,YH-.55,z-.06,z+.06,BL,13);B(a-.15,b+.15,YH-.6,YH-.45,z0-.15,z1+.15,'#1c4a5c',13);B(X-3.3,X-1,YH-.5,YH-.2,z0,ZC-2,GR,13)}
 // ---- la charge : palonnier, conteneur, cables ; elle se balance a peine
 const charge=new Group,K=[];{const k=(...a)=>bo(...a,K),yT=YC+2.59;k(-5.9,5.9,yT+.10,yT+.42,-.35,.35,'#b0591a',13);for(const s of[-1,1]){k(s*5.95-.16,s*5.95+.16,yT+.02,yT+.40,-1.22,1.22,'#b0591a',13);for(const z of[-1.16,1.16])k(s*6.02-.12,s*6.02+.12,yT-.28,yT+.25,z-.1,z+.1,NO,13)}k(-1.9,1.9,yT+.42,yT+.95,-1.0,1.0,'#a8690f',13);k(-1.5,1.5,yT+.95,yT+1.25,-.8,.8,GR,13);for(const s of[-1.7,1.7])for(const z of[-.85,.85]){const g=new CylinderGeometry(.34,.34,.14,16);g.rotateX(Math.PI/2);g.translate(s*.8,yT+1.35,z);met(g,NO,5,K);for(const d of[-.30,.30])tige([s*.8+d,yT+1.35,z],[s*1.5+d,YH-.4,z*2.1],.022,'#1b1e20',9,4,K)}
  const o=new Mesh(mergeGeometries(K),M);o.castShadow=o.receiveShadow=true;const c=pile([[0,YC,0,0]]);charge.add(o,c);charge.position.set(X,0,ZC);G.add(charge)}
 // ---- le tracteur qui attend dessous, remorque plateau vide
 const roues=[];{const n=L.length,m=ROUES.length;tracteur(0,0,'#a8690f',1);const v=L.splice(n),r=ROUES.splice(m),q=new Matrix4().makeRotationY(Math.PI/2).setPosition(X-5.3,0,ZC);for(const g of v){g.applyMatrix4(q);P.push(g)}for(const[x,y,z,R,w]of r)roues.push([X-5.3+z,y,ZC-x,R,w]);
  for(const s of[-.5,.5])B(X-6.2,X+6.4,1.02,1.34,ZC+s-.08,ZC+s+.08,'#2b3033',13);for(let k=0;k<8;k++)B(X-6.1+k*1.76,X-5.95+k*1.76,1.20,1.36,ZC-1.2,ZC+1.2,'#2b3033',13);for(const s of[-1.2,1.2])B(X-6.2,X+6.4,1.18,1.36,ZC+s-.05,ZC+s+.05,'#8a1c10',13);B(X+6.3,X+6.45,.6,1.36,ZC-1.2,ZC+1.2,'#000000',16);for(const k of[3.6,4.9])for(const s of[-1,1])roues.push([X+k,.5,ZC+s*.93,.5,.5])}
 {const o=new InstancedMesh(formeRoue(),M,roues.length),m=new Matrix4,q=new Quaternion().setFromAxisAngle(new Vector3(0,1,0),Math.PI/2);roues.forEach(([x,y,z,r,w],i)=>{m.compose(new Vector3(x,y,z),q,new Vector3(w,r,r));o.setMatrixAt(i,m)});o.computeBoundingSphere();o.castShadow=o.receiveShadow=true;G.add(o)}
 // ---- rail en retrait, butoirs ; separation avec la zone de levage
 B(23,170,-.02,.012,Z2-.16,Z2+.16,'#1d1b19',9);B(23,170,.0,.045,Z2-.035,Z2+.035,'#8b8a86',5);for(const z of[Z1,Z2]){B(23.0,23.5,0,1.25,z-.45,z+.45,'#000000',16);T([23.5,1.,z],[23.8,1.,z],.16,NO,9,12);B(22.3,23.1,0,.5,z-.35,z+.35,BE,17)}
 const XD=21;for(let z=1.;z<33;z+=2.06){if(z>10.1&&z<16.2)continue;const n=L.length;profil(z,z+1.98,XD);P.push(...L.splice(n))}
 {const z=10.;B(XD-.22,XD+.22,0,1.05,z-.22,z+.18,'#a8690f',13);B(XD-.25,XD+.25,1.05,1.12,z-.25,z+.21,NO,13);for(let i=0;i<13;i++)B(XD-.04,XD+.04,.90,1.02,z+.25+i*.48,z+.25+(i+1)*.48,i%2?'#9d978a':'#8a1c10',13);T([XD,0,z+6.5],[XD,.9,z+6.5],.035,'#2b3134',5)}
 for(const z of[17.,19.9])T([XD+.02,0,z],[XD+.02,3.3,z],.045,'#7b8080',5,8);
 // ---- au fond : piles de conteneurs et deuxieme portique, fleche levee
 {const C=[];for(let r=0;r<2;r++)for(let k=0;k<2;k++)for(let h=0;h<[[4,3],[3,4]][r][k];h++)C.push([88+r*2.62,h*2.602,12+k*12.8,-Math.PI/2]);G.add(pile(C))}
 charpente(118,true,false,'#5f6c72','#525e63');
 const tas=[0,1].map(k=>{const o=new Mesh(mergeGeometries(P.filter(g=>{const t=g.attributes.peint.array[3];return(t<4.5||t>16.5)==!!k})),k?MP:M);o.castShadow=o.receiveShadow=true;G.add(o);return o});
 // ---- panneaux
 const pan=(w,h,x,y,z,ry,f)=>{const c=document.createElement('canvas');c.width=1024;c.height=Math.round(1024*h/w);const k=c.getContext('2d');f(k,c.width,c.height,(t,x,y,s,co)=>{k.fillStyle=co;k.font=`700 ${s}px Oswald`;k.letterSpacing='4px';k.textAlign='center';k.textBaseline='middle';k.fillText(t,x,y)});const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;const m=new MeshLambertMaterial({map:t,color:'#c4c4c4',alphaTest:.5});m.onBeforeCompile=s=>mat(s,cube);const o=new Mesh(new PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry;o.receiveShadow=true;G.add(o)};
 const J='#b7962e',N='#1b1d1f',I='#e6dfcc';
 pan(3.3,1.35,XD-.05,2.55,18.45,-Math.PI/2,(k,w,h,t)=>{k.fillStyle=J;k.fillRect(0,0,w,h);k.strokeStyle=N;k.lineWidth=14;k.strokeRect(18,18,w-36,h-36);t('ZONE DE LEVAGE',w/2,h*.36,122,N);t('ON NE PASSE PAS SOUS LA CHARGE',w/2,h*.72,56,N)});
 pan(9,1.1,X-E-.56,13.35,(Z1+Z2)/2,-Math.PI/2,(k,w,h,t)=>{k.fillStyle=JA;k.clearRect(0,0,w,h);t('PORTIQUE 3',w*.36,h*.53,96,'#1b1d1f');t('45 T',w*.80,h*.53,96,'#1b1d1f')});
 G.userData.allege=()=>tas.forEach(o=>tailler(o));
 G.userData.vit=t=>{charge.rotation.z=0;charge.position.x=X+Math.sin(t*.42)*.10;charge.position.z=ZC+Math.sin(t*.31+1)*.07;charge.rotation.y=Math.sin(t*.23)*.012};
 return G}
