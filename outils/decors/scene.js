import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+r()*(b-a),parmi=l=>l[r()*l.length|0];
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
let scene,nuit=false;
const tex=(w,h,f,rx=1,ry=1)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;return t};
const M=(color,o={})=>new THREE.MeshStandardMaterial({color,roughness:.85,...o});
const bruite=(base,n,a,w=256,h=256)=>tex(w,h,g=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){g.fillStyle=r()<.5?`rgba(60,30,20,${r()*a})`:`rgba(255,245,225,${r()*a})`;g.beginPath();g.ellipse(r()*w,r()*h,U(1,7),U(1,5),0,0,7);g.fill()}});
/* tous les maillages en coordonnées du jeu : x à droite, z vers le fond (three regarde à l'envers : on retourne x) */
function mesh(geo,mat,x=0,y=0,z=0,parent=scene,ombre=true){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=ombre;parent.add(m);return m}
const B=(w,h,d,mat,x,y,z,p)=>mesh(new THREE.BoxGeometry(w,h,d),mat,x,y,z,p);
const RB=(w,h,d,mat,x,y,z,p,ra=.04)=>mesh(new RoundedBoxGeometry(w,h,d,3,ra),mat,x,y,z,p);
const C=(r1,r2,h,mat,x,y,z,p,n=32)=>mesh(new THREE.CylinderGeometry(r1,r2,h,n),mat,x,y,z,p);
const tube=(pts,ra,mat,p=scene,n=24)=>mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q=>V(...q))),n,ra,10),mat,0,0,0,p);
const tour=(profil,mat,x,y,z,p=scene,n=48)=>mesh(new THREE.LatheGeometry(profil.map(q=>new THREE.Vector2(...q)),n),mat,x,y,z,p);
const groupe=(x,y,z,ry=0,p=scene)=>{const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;p.add(g);return g};

const crepi=['#e8b884','#d98c6a','#efd3a0','#c9786a','#e6a878','#d8c0a8','#b87c74','#f0c890'];
const volets=['#4f8a86','#6a86a8','#7c9a6a','#a8584a','#e8e0cc','#3c6478'];
function maison(x,z,w,et,o={}){const p=groupe(x,0,z,o.ry||0),he=2.7,h=et*he+.5,d=4,col=parmi(crepi),mur=M('#fff',{map:bruite(col,900,.09),roughness:.95}),pierre=M('#e8d4b8',{map:bruite('#e2cdb0',500,.14)}),vol=M(parmi(volets),{roughness:.6}),fer=M('#2a2430',{metalness:.6,roughness:.4}),bois=M('#5a3a2a');
 B(w,h,d,mur,0,h/2,0,p);B(w+.12,.45,d+.12,pierre,0,.22,0,p);
 B(w+.3,.18,d+.3,pierre,0,h,0,p);for(let i=0;i<w/.28;i++)B(.12,.12,.14,pierre,-w/2+i*.28+.14,h-.14,-d/2-.1,p);
 /* le toit de tuiles canal, une à une */
 const tu=[M('#b85a38'),M('#c8704a'),M('#a04a32')],pente=.42;const t=groupe(0,h+.08,-d/2-.25,0,p);t.rotation.x=-pente;const nx=Math.ceil((w+.3)/.22);
 for(let i=0;i<nx;i++){const m=mesh(new THREE.CylinderGeometry(.1,.11,(d/2+.45)/Math.cos(pente),10,1,true,Math.PI/2,Math.PI),tu[i%3],-w/2-.15+i*.22+.11,.05,(d/2+.45)/Math.cos(pente)/2,t);m.rotation.x=Math.PI/2;m.material.side=THREE.DoubleSide}
 B(w+.3,.04,(d/2+.45)/Math.cos(pente),tu[2],0,0,(d/2+.45)/Math.cos(pente)/2,t);
 for(let i=0;i<2;i++){const cx=U(-w/3,w/3);B(.35,.9,.35,mur,cx,h+1.1,U(-.3,.8),p);C(.09,.11,.25,tu[0],cx,h+1.65,0,p,12)}
 const n=Math.max(2,Math.round(w/1.45)),eL=w/n,front=-d/2;
 for(let e=0;e<et;e++)for(let i=0;i<n;i++){const wx=-w/2+eL*(i+.5),porte=e===0&&i===(n>>1),wh=porte?2.15:1.45,wy=porte?.45+wh/2:e*he+1.75,ww=porte?1:.72;
  const allume=r()<(nuit?.55:.12);
  RB(ww+.22,wh+.2,.14,pierre,wx,wy,front-.02,p);
  B(ww,wh,.1,porte?M(parmi(['#3c6478','#7a3a2a','#2c5a48'])):M(allume?'#ffd48a':'#2a2c40',allume?{emissive:'#ffb050',emissiveIntensity:nuit?1.6:.7}:{metalness:.7,roughness:.15}),wx,wy,front-.07,p);
  if(porte){mesh(new THREE.SphereGeometry(.035,12,8),M('#e8c070',{metalness:1,roughness:.3}),wx+.3,wy,front-.14,p);continue}
  B(.04,wh,.04,bois,wx,wy,front-.13,p);B(ww,.04,.04,bois,wx,wy+.15,front-.13,p);
  RB(ww+.34,.1,.26,pierre,wx,wy-wh/2-.08,front-.1,p,.02);
  const ferme=r()<.2;
  for(const c of[-1,1]){const g=groupe(wx+c*(ferme?ww/4:ww/2+ww/4+.03),wy,front-.13,ferme?0:c*U(-.25,.05),p);B(ww/2,wh,.05,vol,0,0,0,g);for(let k=0;k<11;k++)B(ww/2-.07,.04,.03,vol,0,-wh/2+.1+k*(wh-.2)/10,-.035,g).rotation.x=.5}
  if(e&&r()<.35){RB(ww+.8,.12,.6,pierre,wx,wy-wh/2-.1,front-.28,p,.02);const y0=wy-wh/2;for(let k=0;k<=9;k++)C(.014,.014,.75,fer,wx-(ww+.7)/2+k*(ww+.7)/9,y0+.33,front-.55,p,8);B(ww+.76,.05,.05,fer,wx,y0+.72,front-.55,p)}
  else if(r()<.4){C(.11,.08,.18,M('#b8603c'),wx-.2,wy-wh/2+.06,front-.18,p,16);for(let k=0;k<26;k++)mesh(new THREE.IcosahedronGeometry(U(.035,.07),0),M(r()<.7?'#4a7a3a':'#e03c50'),wx-.2+U(-.2,.2),wy-wh/2+U(.14,.34),front-.18+U(-.08,.08),p)}}
 return p}
const feuilleGeo=(()=>{const f=new THREE.Shape(),p=[[0,1],[.28,.45],[.85,.55],[.55,.05],[.8,-.4],[.2,-.3],[0,-.75],[-.2,-.3],[-.8,-.4],[-.55,.05],[-.85,.55],[-.28,.45]];p.forEach((q,i)=>i?f.lineTo(...q):f.moveTo(...q));return new THREE.ShapeGeometry(f)})();
function platane(x,z,h=7,o={}){const p=groupe(x,0,z),ecorce=M('#fff',{map:tex(256,512,(g,w,hh)=>{g.fillStyle='#a89474';g.fillRect(0,0,w,hh);for(let i=0;i<420;i++){g.fillStyle=parmi(['#e0d0a8','#7c6a4c','#c4b08c','#5e5a40','#d8c8a0']);g.beginPath();const cx=r()*w,cy=r()*hh,a=U(5,20),b=U(10,42);for(let k=0;k<9;k++){const an=k/9*6.283,q=U(.6,1.2);g.lineTo(cx+Math.cos(an)*a*q,cy+Math.sin(an)*b*q)}g.fill()}})});
 const tronc=tour([[.52,0],[.36,.25],[.3,1],[.27,2.2],[.31,3],[.2,3.5]],ecorce,0,0,0,p,24);
 const bouts=[];for(let i=0;i<6;i++){const a=i/6*6.283+U(-.3,.3),l=U(1.4,2.6),y=U(4.6,h-.5);const fin=[Math.cos(a)*l,y,Math.sin(a)*l*.7];tube([[0,3,0],[fin[0]*.35,3+(y-3)*.6,fin[2]*.35],fin],U(.07,.12),ecorce,p,16);bouts.push(fin)}bouts.push([0,h,0]);
 const mats=['#5c8a2c','#7aa232','#46702a','#c8a030','#3a5a26'].map(c=>M(c,{side:THREE.DoubleSide,roughness:.7,emissive:c,emissiveIntensity:nuit?.02:.12}));
 const N=o.n||1100;mats.forEach(m=>{const im=new THREE.InstancedMesh(feuilleGeo,m,N),q=new THREE.Object3D();for(let i=0;i<N;i++){const b=parmi(bouts),a=r()*6.283,u=U(-1,1),d=Math.cbrt(r())*1.45,q2=Math.sqrt(1-u*u);q.position.set(b[0]+Math.cos(a)*q2*d*1.25,b[1]+u*d*.75,b[2]+Math.sin(a)*q2*d);q.rotation.set(U(-1.4,1.4),r()*6.3,r()*6.3);q.scale.setScalar(U(.09,.16));q.updateMatrix();im.setMatrixAt(i,q.matrix)}im.castShadow=im.receiveShadow=true;p.add(im)});return p}
function table(x,z){const p=groupe(x,0,z),fer=M('#2c3040',{metalness:.7,roughness:.35});C(.42,.42,.04,M('#e8e0d0',{roughness:.3}),0,.74,0,p,40);C(.025,.025,.72,fer,0,.37,0,p);C(.22,.26,.04,fer,0,.02,0,p);
 for(let i=0;i<2;i++){C(.035,.04,.13,M('#f4e8b0',{transparent:true,opacity:.75,roughness:.1}),U(-.2,.2),.83,U(-.2,.2),p,16)}C(.03,.045,.28,M('#2c5a3c',{roughness:.15,metalness:.3}),.05,.9,.1,p,16);
 for(const a of[-1,1]){const c=groupe(a*.72,0,U(-.2,.2),a*Math.PI/2+U(-.3,.3),p),b=M(parmi(['#c8442c','#2c6a8a','#e0a830']),{metalness:.3,roughness:.5});RB(.42,.05,.4,b,0,.46,0,c,.02);for(const[i,j]of[[-1,-1],[-1,1],[1,-1],[1,1]])C(.018,.018,.46,fer,i*.18,.23,j*.17,c,8);
  for(const i of[-1,1])tube([[i*.19,.46,.18],[i*.19,.75,.22],[i*.15,.95,.25]],.018,fer,c,8);RB(.36,.12,.035,b,0,.86,.24,c,.015);RB(.34,.06,.03,b,0,.68,.22,c,.012)}}
function parasol(x,z,c1,c2){const p=groupe(x,0,z);C(.03,.03,2.5,M('#d8c8a8'),0,1.25,0,p,10);const n=16;for(let i=0;i<n;i++){const g=new THREE.ConeGeometry(1.35,.55,3,5,true,i/n*6.283,6.283/n);const m=mesh(g,M(i%2?c1:c2,{side:THREE.DoubleSide,roughness:.9}),0,2.45,0,p);
  const a=(i+.5)/n*6.283;mesh(new THREE.CircleGeometry(.2,12,Math.PI,Math.PI),M(i%2?c1:c2,{side:THREE.DoubleSide}),Math.sin(a)*1.32,2.18,Math.cos(a)*1.32,p).rotation.y=a}mesh(new THREE.SphereGeometry(.06,12,8),M('#e8c070',{metalness:1}),0,2.76,0,p)}
function enseigne(txt,w,h,fond,x,y,z,p=scene){return mesh(new THREE.PlaneGeometry(w,h),M('#fff',{map:tex(1024,Math.round(1024*h/w),(g,W,H)=>{g.fillStyle=fond;g.fillRect(0,0,W,H);g.strokeStyle='#f0d890';g.lineWidth=H*.06;g.strokeRect(H*.08,H*.08,W-H*.16,H-H*.16);g.fillStyle='#fff2d0';g.textAlign='center';g.textBaseline='middle';const police=/#1[34]090e|#5c0c20/.test(fond)?'900 {}px Cinzel':'700 {}px Georgia';let px=H*.56;g.font=police.replace('{}',px);const l=g.measureText(txt).width;if(l>W*.9)g.font=police.replace('{}',px*W*.9/l);g.fillText(txt,W/2,H*.54)}),side:THREE.DoubleSide}),x,y,z,p,false)}
function auvent(x,y,z,w,c1,c2){const t=tex(512,64,(g,W,H)=>{for(let i=0;i<14;i++){g.fillStyle=i%2?c1:c2;g.fillRect(i*W/14,0,W/14+1,H)}});const m=M('#fff',{map:t,side:THREE.DoubleSide});const geo=new THREE.PlaneGeometry(w,1.5,40,8),a=geo.attributes.position;for(let i=0;i<a.count;i++){const u=(a.getY(i)+.75)/1.5;a.setXYZ(i,a.getX(i),-(1-u)*.55+Math.sin(u*3.14)*.1,-(1-u)*1.3)}geo.computeVertexNormals();mesh(geo,m,x,y,z);
 for(let i=0;i<w/.34;i++){const f=mesh(new THREE.CircleGeometry(.17,12,Math.PI,Math.PI),M(i%2?c1:c2,{side:THREE.DoubleSide}),x-w/2+i*.34+.17,y-.55,z-1.3);f.rotation.y=Math.PI}}
function mobylette(x,z,ry){const p=groupe(x,0,z,ry),noir=M('#1c1c22',{roughness:.6}),chrome=M('#d8dce4',{metalness:1,roughness:.2}),peint=M('#c83a30',{metalness:.35,roughness:.3});
 for(const i of[-.6,.6]){mesh(new THREE.TorusGeometry(.27,.055,12,32),noir,i,.33,0,p);mesh(new THREE.TorusGeometry(.2,.015,8,32),chrome,i,.33,0,p);for(let k=0;k<6;k++)C(.006,.006,.4,chrome,i,.33,0,p,6).rotation.z=k*.52;tube([[i-.3,.55,0],[i,.68,0],[i+.28,.52,0]],.035,peint,p,12)}
 tube([[-.6,.33,0],[-.3,.55,0],[.05,.35,0],[.35,.4,0],[.6,.33,0]],.05,peint,p);RB(.5,.22,.2,peint,.05,.66,0,p,.08);RB(.5,.09,.18,noir,-.32,.75,0,p,.04);tube([[.6,.33,0],[.42,.9,0]],.03,chrome,p,6);tube([[.42,.9,-.28],[.4,.96,0],[.42,.9,.28]],.02,chrome,p,10);mesh(new THREE.SphereGeometry(.08,16,12),chrome,.52,.82,0,p)}
function fontaine(x,z){const p=groupe(x,0,z),pi=M('#fff',{map:bruite('#dccbb0',900,.2),roughness:.9}),eau=M('#8ac8d8',{metalness:.5,roughness:.08,transparent:true,opacity:.85});
 tour([[0,0],[1.5,0],[1.55,.12],[1.4,.2],[1.38,.62],[1.55,.7],[1.55,.8],[1.25,.8],[1.2,.3],[0,.3]],pi,0,0,0,p,8);C(1.22,1.22,.04,eau,0,.66,0,p,8);
 tour([[.3,0],[.34,.3],[.18,.5],[.14,1.3],[.22,1.45],[.62,1.6],[.66,1.72],[.5,1.7],[.1,1.62],[.09,2.2],[.2,2.3],[.06,2.45],[.1,2.55],[0,2.66]],pi,0,.5,0,p);
 const jet=M('#eaf8ff',{transparent:true,opacity:.6,emissive:'#9ad0e8',emissiveIntensity:.35});for(let i=0;i<6;i++){const a=i/6*6.283;tube([[Math.cos(a)*.6,2.2,Math.sin(a)*.6],[Math.cos(a)*.82,2.05,Math.sin(a)*.82],[Math.cos(a)*.95,1.2,Math.sin(a)*.95]],.018,jet,p,12)}}
function lampadaire(x,z){const p=groupe(x,0,z),fer=M('#1e2430',{metalness:.7,roughness:.4});tour([[.18,0],[.12,.15],[.07,.3],[.05,2.9],[.09,3],[.03,3.05]],fer,0,0,0,p,16);C(.2,.13,.38,M('#fff0c0',{emissive:'#ffc860',emissiveIntensity:nuit?3:.8,transparent:true,opacity:.9}),0,3.25,0,p,6);C(.05,.27,.18,fer,0,3.52,0,p,6);
 if(nuit){const l=new THREE.PointLight('#ffb050',18,11,1.6);l.position.set(0,3.2,-.1);p.add(l)}}
function banc(x,z){const p=groupe(x,0,z),bois=M('#8a5a32'),fer=M('#24402c',{metalness:.5});for(let i=0;i<4;i++)RB(1.8,.04,.1,bois,0,.46,i*.12-.18,p,.015);for(let i=0;i<3;i++)RB(1.8,.09,.035,bois,0,.62+i*.13,.28+i*.02,p,.012);for(const i of[-.8,.8]){tube([[i,0,-.22],[i,.45,-.15],[i,.45,.25],[i,.95,.34]],.028,fer,p,16);tube([[i,0,.3],[i,.45,.22]],.028,fer,p,6)}}
function guirlande(a,b,fleche,ampoules){const n=28,pts=[];for(let i=0;i<=n;i++){const u=i/n;pts.push([a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u-Math.sin(u*3.14)*fleche,a[2]+(b[2]-a[2])*u])}tube(pts,.012,M('#201c24'),scene,56);
 for(let i=1;i<n;i++){const[x,y,z]=pts[i];if(ampoules)mesh(new THREE.SphereGeometry(.07,10,8),M('#fff0c0',{emissive:'#ffc060',emissiveIntensity:nuit?3.5:1.2}),x,y-.1,z,scene,false);else{const f=new THREE.Shape();f.moveTo(-.15,0);f.lineTo(.15,0);f.lineTo(0,-.34);mesh(new THREE.ShapeGeometry(f),M(['#e8483c','#f4c440','#3ca8e0','#f4f0e4'][i%4],{side:THREE.DoubleSide}),x,y,z)}}}
function colline(cx,cz,rx,h,rz,col){const g=new THREE.SphereGeometry(1,120,60,0,6.283,0,1.571),a=g.attributes.position;for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),n=1+.13*Math.sin(x*9+z*7)+.08*Math.sin(x*23-z*17)+.04*Math.sin(x*51+y*40);a.setXYZ(i,x*rx*n,y*h*n,z*rz*n)}g.computeVertexNormals();mesh(g,M('#fff',{map:bruite(col,2600,.2,512,512),roughness:1}),cx,-.5,cz,scene,false);
 for(let i=0;i<420;i++){const a=U(3.5,5.9),b=Math.acos(U(.15,.93));const x=Math.cos(a)*Math.sin(b),y=Math.cos(b),z=Math.sin(a)*Math.sin(b);mesh(new THREE.IcosahedronGeometry(U(.6,1.8),1),M(parmi(['#3a5030','#4c6038','#2c4030'])),cx+x*rx,y*h-.5,cz+z*rz,scene,false).scale.y=.75}}
function bonneMere(x,y,z,k){const p=groupe(x,y,z);p.scale.setScalar(k);const raye=M('#fff',{map:tex(64,256,(g,w,h)=>{for(let i=0;i<22;i++){g.fillStyle=i%2?'#e6cfb0':'#b08478';g.fillRect(0,i*h/22,w,h/22+1)}})}),pierre=M('#d8c4a8'),vert=M('#6a9a8a'),or=M('#ffd060',{metalness:1,roughness:.25,emissive:'#ffb030',emissiveIntensity:nuit?1.4:.45}),noir=M('#3a2c3c');
 B(22,3,9,pierre,3,1.5,0,p);B(14,7,6,raye,6,6,0,p);mesh(new THREE.CylinderGeometry(3.2,3.2,14,3),M('#b8705c'),6,10.4,0,p).rotation.z=Math.PI/2;for(let i=0;i<6;i++){B(1,2.4,.3,noir,.6+i*2.2,5.4,-3.1,p);mesh(new THREE.CircleGeometry(.5,16,0,Math.PI),noir,.6+i*2.2,6.6,-3.27,p).rotation.y=Math.PI}
 mesh(new THREE.SphereGeometry(2.6,32,20,0,6.283,0,1.57),vert,10,10,0,p);C(.3,.3,1.6,or,10,13,0,p);B(4,17,4,raye,-4.5,11,0,p);B(5,.8,5,pierre,-4.5,19.6,0,p);B(3,4,3,raye,-4.5,22,0,p);for(const i of[-.6,.6])B(.7,2,.2,noir,-4.5+i,22,-1.6,p);C(1.1,1.5,1.2,pierre,-4.5,24.6,0,p,8);
 tour([[1,0],[.85,1],[.5,3],[.35,3.8],[.5,4.3],[.3,4.8],[0,5]],or,-4.5,25.2,0,p,24);mesh(new THREE.SphereGeometry(.45,16,12),or,-4.5,30.5,0,p);tube([[-4.3,28.2,-.3],[-3.6,28.8,-.6],[-3.5,29.5,-.6]],.18,or,p,8)}
function pointu(x,y,z,ry,coque,bande){const p=groupe(x,y,z,ry),L=5.4,nu=60,nv=56,pos=[],col=[],idx=[],c0=new THREE.Color(coque),c1=new THREE.Color(bande),c2=new THREE.Color('#a83a2c');
 for(let i=0;i<=nu;i++){const u=i/nu*2-1,larg=1.05*Math.pow(1-Math.pow(Math.abs(u),2.4),.8),sheer=.78+.45*u*u;for(let j=0;j<=nv;j++){const t=j/nv*2-1,a=t*1.5708;pos.push(u*L/2,sheer-Math.pow(Math.max(0,Math.cos(a)),.8)*(sheer+.15),Math.sin(a)*larg);const h=Math.abs(t),c=h>.93?c1:h>.86?new THREE.Color('#f0c860'):h<.38?c2:c0;col.push(c.r,c.g,c.b)}}
 for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1;idx.push(a,b,a+1,b,b+1,a+1)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,M('#fff',{vertexColors:true,side:THREE.DoubleSide,roughness:.3,metalness:.1}),0,0,0,p);
 const bois=M('#b07c44',{roughness:.4});for(const s_ of[-1,1])tube([...Array(13)].map((_,i)=>{const u=i/12*1.96-.98;return[u*L/2,.8+.45*u*u,s_*1.05*Math.pow(1-Math.pow(Math.abs(u),2.4),.8)]}),.055,bois,p,48);
 B(L*.7,.05,1.3,bois,0,.55,0,p);for(const i of[-L/2,L/2])C(.05,.08,.7,bois,i*.99,1.45,0,p);C(.045,.065,4.6,bois,.35,2.8,0,p);const v=tube([[-1.9,2.2,0],[.3,3.6,0],[2.4,5.4,0]],.035,bois,p);tube([[-1.7,2.22,0],[.3,3.5,0],[2.2,5.15,0]],.095,M('#e4d4b4',{roughness:1}),p,40);
 const cor=M('#8a7a60');for(const q of[[-L/2,1.3,0],[L/2,1.3,0],[-.5,.85,.95],[-.5,.85,-.95]])tube([[.35,5.05,0],q],.008,cor,p,2)}

const scenes={
 /* le Mondial : une arène au bord de la rade */
 mondial(){const acier=M('#8a94b0',{metalness:.8,roughness:.35}),marine=M('#140c12',{roughness:.45,metalness:.3}),or=M('#ffcc55',{metalness:1,roughness:.22,emissive:'#c88820',emissiveIntensity:.5}),blanc=M('#f4f0e8');
  for(const[x,y,z,i,c]of[[0,9,12,520,'#fff0d8'],[-9,8,19,160,'#ffd8a0'],[9,8,19,160,'#ffd8a0']]){const l=new THREE.PointLight(c,i,40,1.7);l.position.set(x,y,z);scene.add(l)}
  /* les gradins et le public */
  const rangs=8,pub=2600,corps=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.19,.26,4,10),M('#fff'),pub),tetes=new THREE.InstancedMesh(new THREE.SphereGeometry(.14,14,10),M('#fff'),pub),bras=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.045,.34,3,6),M('#fff'),pub*2),o=new THREE.Object3D(),col=new THREE.Color();let n=0,nb=0;
  for(let k=0;k<rangs;k++){const z=23+k*1.05,y=.75+k*.52;B(34,.18,1.1,marine,0,y-.1,z);B(34,y,.12,M(k%2?'#6a0e26':'#4c0a1c'),0,y/2-.1,z-.55);B(34,.05,.06,or,0,y,z-.56);
   for(let x=-16.5;x<16.5&&n<pub;x+=.5){if(Math.abs(Math.abs(x)-5.2)<.45)continue;const debout=r()<.18,px=x+U(-.07,.07),py=y+.3+(debout?.2:0);
    o.rotation.set(0,0,U(-.12,.12));o.position.set(px,py,z);o.scale.setScalar(U(.88,1.08));o.updateMatrix();corps.setMatrixAt(n,o.matrix);corps.setColorAt(n,col.set(parmi(['#8f1230','#b81c3c','#e8b84b','#f4ead0','#1c141c','#2c2028','#c87830','#f4ead0'])));
    o.position.set(px,py+.44,z-.02);o.updateMatrix();tetes.setMatrixAt(n,o.matrix);tetes.setColorAt(n,col.set(parmi(['#f0c8a0','#d8a070','#a87048','#704830','#f4d4b4'])));
    if(debout)for(const c of[-1,1]){o.position.set(px+c*.24,py+.42,z);o.rotation.set(0,0,-c*U(.25,.7));o.updateMatrix();bras.setMatrixAt(nb,o.matrix);bras.setColorAt(nb++,col.set('#e0ac80'))}n++}
   for(const x of[-5.2,5.2])B(.8,.14,1.1,acier,x,y-.05,z)}
  corps.count=tetes.count=n;bras.count=nb;for(const m of[corps,tetes,bras]){m.castShadow=m.receiveShadow=true;scene.add(m)}
  /* la main courante et les panneaux */
  const noms=[['BAR DES PLATANES','#14090e'],['CHEZ NINE','#5c0c20'],['MONDIAL DE LA RADE','#14090e'],['BATTLEDOCK','#5c0c20'],['LE PASTIS DU COIN','#14090e']];
  for(let i=-3;i<=3;i++){const[t,c]=i?noms[((i%5)+7)%5]:['★','#14090e'];enseigne(t,3.1,.72,c,i*3.2,.45,21.9);B(3.16,.07,.1,or,i*3.2,.86,21.9);B(.1,.9,.14,acier,i*3.2-1.6,.45,21.9)}
  /* le grand fronton */
  const yf=.75+rangs*.52;B(15,1.9,.3,or,0,yf+1.25,31.6);enseigne('MONDIAL DE LA RADE',14.6,1.6,'#14090e',0,yf+1.25,31.4);
  for(let x=-7.4;x<=7.4;x+=.42)for(const y of[yf+.22,yf+2.28])mesh(new THREE.SphereGeometry(.07,8,6),M('#fff4d0',{emissive:'#ffc860',emissiveIntensity:3}),x,y,31.35,scene,false);
  for(const x of[-6.5,0,6.5])B(.25,yf+.4,.25,acier,x,(yf+.4)/2,31.7);
  /* les mâts de projecteurs */
  for(const x of[-9.2,9.2]){for(const d of[-.3,.3])C(.07,.12,9.2,acier,x+d,4.6,30.5,scene,8);for(let y=.4;y<9;y+=.7)tube([[x-.3,y,30.5],[x+.3,y+.7,30.5]],.025,acier,scene,2);
   B(2.3,1.25,.25,marine,x,9.5,30.4);for(let i=0;i<4;i++)for(let j=0;j<2;j++)mesh(new THREE.CircleGeometry(.22,20),M('#fff',{emissive:'#eef4ff',emissiveIntensity:4,side:THREE.DoubleSide}),x-.78+i*.52,9.22+j*.56,30.25,scene,false)}
  /* les drapeaux */
  for(let i=-6;i<=6;i++){if(!i)continue;const x=i*1.45;if(Math.abs(x)>7.6)C(.025,.025,1.8,blanc,x,yf+.9,31.1,scene,6);const g=new THREE.PlaneGeometry(.85,.52,14,4),a=g.attributes.position;for(let k=0;k<a.count;k++)a.setZ(k,Math.sin(a.getX(k)*8+i)*.08*(a.getX(k)+.43));g.computeVertexNormals();
   if(Math.abs(x)>7.6)mesh(g,M(['#8f1230','#f4ead0','#e8b84b','#8f1230'][(i+8)%4],{side:THREE.DoubleSide}),x+.45,yf+1.55,31.1)}
  /* la coupe sur son socle, et le tapis */
  const tapis=mesh(new THREE.PlaneGeometry(2.6,6),M('#a81e30',{roughness:1}),0,.012,18.6);tapis.rotation.x=-Math.PI/2;
  C(.55,.65,.55,marine,0,.28,20.4);C(.57,.57,.06,or,0,.58,20.4);const p=groupe(0,.6,20.4);p.scale.setScalar(1.25);tour([[0,0],[.32,0],[.34,.08],[.18,.14],[.07,.24],[.07,.46],[.2,.54],[.38,.72],[.44,1.02],[.46,1.1],[.4,1.1],[.36,.95],[0,.7]],or,0,0,0,p);
  for(const c of[-1,1])tube([[c*.4,1.02,0],[c*.66,.96,0],[c*.62,.72,0],[c*.3,.62,0]],.04,or,p);
  for(const x of[-2.6,-1.6,1.6,2.6]){tour([[.16,0],[.05,.05],[.035,.8],[.07,.84],[0,.9]],or,x,0,19.2);if(x<0?x>-2:x<2)tube([[x,.8,19.2],[x*1.3,.62,19.2],[x*1.62,.8,19.2]],.035,M('#8a1828'),scene,14)}
  /* la rade derrière */
  colline(12,150,62,15,30,'#3c3a58');bonneMere(12,12,146,.62);colline(-62,170,60,13,30,'#343454');
  for(let i=0;i<420;i++)mesh(new THREE.SphereGeometry(U(.18,.34),6,4),M('#ffd890',{emissive:'#ffb050',emissiveIntensity:3}),U(-70,70),U(.4,7),U(112,128),scene,false)},
 /* A : la place du village */
 place(){platane(-6,19.5,7.4);platane(6.3,21,7);platane(-12,30,7.5,{n:600});platane(13,29,7.5,{n:600});
  maison(-10,35,6,2);maison(-3.4,34,6.8,2);maison(3,35.5,5.6,2);maison(9.2,34,6.4,2);maison(16,33,7,2,{ry:.35});maison(-17,33,7,2,{ry:-.35});maison(-25,28,8,3,{ry:-.6});maison(25,28,8,3,{ry:.6});
  auvent(-3.4,3.1,32,5.6,'#c8382c','#f4ead8');enseigne('BAR DES PLATANES',5,.62,'#1e4a44',-3.4,3.55,31.85);
  for(const[x,z]of[[-4.8,25],[-2.4,27],[-.5,24.5]])table(x,z);parasol(-4.8,25,'#c8382c','#f4ead8');parasol(-2.4,27,'#e8a830','#f4ead8');
  fontaine(2.9,23);banc(-3.3,17.6);mobylette(4,17.4,.25);lampadaire(-4.7,17);lampadaire(5,19);guirlande([-9,5.2,27],[9,5.2,27],1.2,false);
  colline(9,150,60,15,30,'#8a7a5c');bonneMere(9,12,146,.62)},
 /* B : le Vieux-Port */
 port(){const quai=M('#fff',{map:bruite('#cdb89c',1400,.2),roughness:.95});for(let i=-34;i<=34;i++){RB(1.14,.3,.8,quai,i*1.17,.06,17.6,scene,.05)}
  for(const x of[-6.5,-2.2,2.4,6.8])tour([[.2,0],[.14,.1],[.11,.34],[.2,.44],[.16,.52],[0,.55]],M('#2a2c34',{metalness:.7,roughness:.4}),x,.2,17.4);
  const g=new THREE.PlaneGeometry(500,230);const eau=mesh(g,new THREE.ShaderMaterial({uniforms:{t:{value:null}},vertexShader:'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
   fragmentShader:`uniform samplerCube t;varying vec3 p;
   void main(){vec3 d=p-vec3(0.,-2.74,-2.1);float l=length(d);d/=l;float k=clamp(14./l,.15,1.);
    float a=sin(p.x*2.3+p.z*.9)+sin(p.x*5.1-p.z*2.7)*.6+sin(p.z*4.3+p.x*1.1)*.8,b=sin(p.z*3.1-p.x*.4)+sin(p.z*7.9+p.x*3.3)*.6;
    vec3 q=normalize(d+vec3(a*.0045,b*.011,0.)*k);vec4 c=textureCube(t,q);
    float h=clamp(q.y*5.,0.,1.);vec3 ciel=mix(vec3(1.1,.55,.25),vec3(.09,.09,.28),h);
    vec3 r=mix(ciel,c.rgb,c.a)*.72+vec3(.006,.02,.045);r+=vec3(1.2,.6,.25)*pow(max(0.,sin(p.z*5.7+a*2.)*sin(p.x*3.9+b*1.7)),8.)*exp(-pow(p.x+14.,2.)/140.)*.9;
    gl_FragColor=vec4(r,1.);}`}),0,-.02,133,scene,false);eau.rotation.x=-Math.PI/2;eau.name='eau';
  pointu(-4.6,.1,21,.12,'#f1ede2','#22385a');pointu(3.2,.1,22.5,-.2,'#3c7a9a','#f1ede2');pointu(10.6,.1,25,.35,'#e0b040','#a83a2c');pointu(-11.5,.1,25,-.3,'#d9694c','#22385a');pointu(-1,.1,32,1.2,'#f1ede2','#3c7a55');pointu(8,.1,36,-1,'#f1ede2','#a83a2c');pointu(-9,.1,38,.6,'#2c6a58','#f1ede2');
  B(130,1.2,3,quai,0,.3,81.5);for(let i=0,x=-60;x<62;i++){const w=U(5,8.5);maison(x+w/2,85,w,2+(r()*2|0));x+=w+.15}
  colline(14,150,62,15,30,'#8a7a5c');bonneMere(14,12,146,.62);colline(-60,170,60,13,30,'#8c7c68');lampadaire(-7.6,17);lampadaire(8.2,17);banc(-4,15.8)},
 /* C : la ruelle, un soir d'été */
 soir(){maison(-8.6,24,7,3,{ry:-.5});maison(8.8,24,7,3,{ry:.5});maison(-16,17,9,2,{ry:-1.1});maison(16,17,9,2,{ry:1.1});maison(-4.4,33,6,3);maison(4.6,34,6,2);maison(0,48,9,3);maison(-13,34,8,2);maison(13,34,8,2);
  platane(-5.6,19,6.6,{n:700});
  for(const[z,y]of[[21,4.6],[27,5.6]]){tube([[-6,y,z],[0,y-.45,z],[6,y,z]],.012,M('#c8c0b0'),scene,30);for(let x=-4.6;x<4.8;x+=U(.75,1.3)){const w=U(.45,.85),h=U(.5,1.05),g=new THREE.PlaneGeometry(w,h,12,10),a=g.attributes.position;for(let i=0;i<a.count;i++)a.setZ(i,Math.sin(a.getX(i)*9+a.getY(i)*3)*.05*(.5-a.getY(i)/h));g.computeVertexNormals();mesh(g,M(parmi(['#f4f0e8','#d8485c','#4a78b8','#f0c850','#7ab8a0']),{side:THREE.DoubleSide,roughness:1}),x,y-.45*(1-(x/6)**2)-h/2,z)}}
  auvent(-4.4,3.1,31.9,5,'#2c5a78','#f4ead8');enseigne('CHEZ NINE',3.4,.6,'#7a2c2c',-4.4,3.55,31.8);
  for(const[x,z]of[[-4.8,26],[-2.4,27.5],[3.8,26.5]])table(x,z);lampadaire(-4,20);lampadaire(4.4,21);lampadaire(2.4,30);banc(4.6,18.5);mobylette(3,19.4,-.3);
  guirlande([-7,4.6,18.5],[7,4.6,18.5],1,true);guirlande([-7,4.4,24],[7,5,30],1,true)}};

window.rendre=async(nom)=>{await document.fonts.load('900 40px Cinzel');s={place:11,port:29,soir:47,mondial:83}[nom];nuit=nom==='soir'||nom==='mondial';
 const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:false});R.setSize(64,64);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=nuit?1.05:1.02;
 scene=new THREE.Scene();scene.fog=new THREE.Fog(nuit?'#2a2c5a':nom==='port'?'#e8a88a':'#f0b890',nom==='port'?70:30,nom==='port'?330:120);
 scene.add(new THREE.HemisphereLight(nuit?'#5a68b0':'#ffe0c8',nuit?'#2a1c30':'#7a5a50',nuit?1.1:1.25));
 const sol=new THREE.DirectionalLight(nuit?'#8090d8':'#ffc080',nuit?.7:3.1);sol.position.set(22,nom==='soir'?26:17,-12);sol.target.position.set(0,0,30);sol.castShadow=true;sol.shadow.mapSize.set(4096,4096);const c=sol.shadow.camera;c.left=c.bottom=-45;c.right=c.top=45;c.near=1;c.far=130;sol.shadow.bias=-.0004;sol.shadow.normalBias=.03;scene.add(sol,sol.target);
 const rim=new THREE.DirectionalLight('#ff9060',nuit?.25:1.1);rim.position.set(-20,8,40);scene.add(rim);
 scenes[nom]();
 /* l'ombre au pied des choses, sur un sol invisible */
 if(nom!=='port'){const p=mesh(new THREE.PlaneGeometry(90,50),new THREE.ShadowMaterial({opacity:.4}),0,.005,40);p.rotation.x=-Math.PI/2;p.castShadow=false}
 /* le monde du jeu a son x à droite : on retourne la scène pour three */
 const monde=new THREE.Scene();monde.fog=scene.fog;
 R.setClearColor(0x000000,0);
 const eau=scene.getObjectByName('eau');if(eau){const miroir=new THREE.WebGLCubeRenderTarget(2048,{generateMipmaps:false,type:THREE.HalfFloatType}),m=new THREE.CubeCamera(.5,600,miroir);m.position.set(0,-2.74,-2.1);eau.visible=false;m.update(R,scene);eau.visible=true;eau.material.uniforms.t.value=miroir.texture;}
 /* prise de vue directe, très large : bien plus fine qu'un cube */
 const G=-1.6,D=1.6,Bas=-.3,Haut=.8,cible=new THREE.WebGLRenderTarget(8192,2816,{type:THREE.HalfFloatType,generateMipmaps:false,minFilter:THREE.LinearFilter});
 const cam=new THREE.PerspectiveCamera();cam.position.set(0,2.7,-2.1);cam.lookAt(0,2.7,10);cam.updateMatrixWorld();const pr=.5;
 cam.projectionMatrix.makePerspective(G*pr,D*pr,Haut*pr,Bas*pr,pr,600);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
 R.setRenderTarget(cible);R.clear();R.render(scene,cam);
 /* mise à plat : azimut ±1 rad, hauteur -0,14 à 0,36 */
 R.setSize(4096,1024,false);
 const plat=new THREE.ShaderMaterial({uniforms:{t:{value:cible.texture},e:{value:nuit?1.05:1.02}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform sampler2D t;uniform float e;varying vec2 u;vec3 aces(vec3 c){return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);}
  vec4 lire(vec2 w){float a=(w.x-.5)*2.,y=w.y*.5-.14,h=sqrt(1.-y*y),dz=cos(a)*h;vec2 q=vec2((-sin(a)*h/dz+1.6)/3.2,(y/dz+.3)/1.1);return texture2D(t,q);}
  void main(){vec2 px=vec2(.25/4096.,.25/1024.);vec4 c=(lire(u+px)+lire(u-px)+lire(u+vec2(px.x,-px.y))+lire(u+vec2(-px.x,px.y)))*.25;vec3 k=c.a>0.?c.rgb/c.a:vec3(0.);gl_FragColor=vec4(pow(aces(k*e*.9),vec3(1./2.2)),c.a);}`});
 const q=new THREE.Scene();q.add(new THREE.Mesh(new THREE.PlaneGeometry(2,2),plat));R.toneMapping=THREE.NoToneMapping;R.setRenderTarget(null);R.render(q,new THREE.Camera());
 /* le ciel peint derrière, puis les maillages */
 const W=4096,H=1024,f=document.createElement('canvas');f.width=W;f.height=H;const g=f.getContext('2d'),Y=y=>H-(y+.14)/.5*H;
 const d=g.createLinearGradient(0,0,0,Y(0));(nom==='mondial'?[[0,'#07050a'],[.45,'#1c0a16'],[.75,'#5a1228'],[1,'#d8903c']]:nuit?[[0,'#0c1238'],[.45,'#27306a'],[.75,'#6a4c8a'],[1,'#f08a66']]:[[0,'#3c4488'],[.4,'#86649c'],[.72,'#e88a78'],[1,'#ffd89a']]).forEach(([p,c])=>d.addColorStop(p,c));g.fillStyle=d;g.fillRect(0,0,W,Y(0)+2);
 const halo=(x,y,R_,c,o)=>{const h=g.createRadialGradient(x,y,0,x,y,R_);h.addColorStop(0,`rgba(${c},${o})`);h.addColorStop(1,`rgba(${c},0)`);g.fillStyle=h;g.fillRect(x-R_,y-R_,2*R_,2*R_)};halo(900,Y(.09),700,'255,200,130',nuit?.3:.7);
 g.save();g.beginPath();g.rect(0,0,W,Y(0));g.clip();
 if(nuit)for(let i=0;i<700;i++){g.fillStyle=`rgba(230,235,255,${r()*.8})`;g.beginPath();g.arc(r()*W,r()*H*.45,U(.6,2),0,7);g.fill()}
 for(let n=0;n<22;n++){const cx=U(0,W),cy=U(Y(.3),Y(.07)),w=U(140,420);for(let i=0;i<60;i++){const u=U(-1,1),q_=U(.2,.5)*w*(1-u*u*.6)*.45;g.fillStyle=nuit?'rgba(150,100,150,.07)':'rgba(120,72,130,.09)';g.beginPath();g.ellipse(cx+u*w,cy-(1-u*u)*w*.09*r(),q_,q_*.28,0,0,7);g.fill();g.fillStyle=nuit?'rgba(255,150,120,.09)':'rgba(255,196,140,.14)';g.beginPath();g.ellipse(cx+u*w,cy+q_*.14,q_*.8,q_*.1,0,0,7);g.fill()}}
 g.restore();
 g.drawImage(R.domElement,0,0);
 return f.toDataURL('image/webp',.95)};
window.pret=true;
