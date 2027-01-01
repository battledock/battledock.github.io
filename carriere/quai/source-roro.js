// APERCU du poste ro-ro : le navire « La Sardine » au bout de la rampe, l'attelage, la cale. Charge seulement avec ?roro=a ou ?roro=b
import {Group,Mesh,InstancedMesh,Matrix4,Quaternion,Vector3,CanvasTexture,SRGBColorSpace,MeshLambertMaterial,MeshBasicMaterial,PlaneGeometry,CylinderGeometry,BoxGeometry,AdditiveBlending,Color} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {chargeDockers,creerDocker,tache} from './dockers.js';
export async function creerRoro(mode,{mat,cube,outils}){
 const{L,met,bo,tige,M,tracteur,ROUES,formeRoue,remorque,marque,fab,RA}=outils,G=new Group,BL='#cfc8b6',BU='#1d4f6e',GR='#3d4447',NO='#15181a';
 // lumiere de la cale : tubes chauds au plafond, jour froid par la porte, pas de soleil
 const ci=[[.62,.54,.42],[.62,.54,.42],[1.5,1.28,.96],[.46,.39,.29],[.95,.98,1.0],[.50,.43,.33]].map(c=>new Vector3(...c)),MI=fab(0,ci,1);
 const EX=[],IN=[],e=(...a)=>bo(...a,EX),n=(...a)=>bo(...a,IN),te=(a,b,r,co,ty=13,k=8)=>tige(a,b,r,co,ty,k,EX),ZP=-27.6,Y0=.95,ZF=-92,X=RA;
 // ---- coque et tableau arriere
 e(X-11.5,X-5.9,-1.6,8.2,ZP-.5,ZP,BU,13);e(X+5.9,X+11.5,-1.6,8.2,ZP-.5,ZP,BU,13);e(X-5.9,X+5.9,-1.6,Y0-.02,ZP-.5,ZP,BU,13);e(X-5.9,X+5.9,7.0,8.2,ZP-.5,ZP,BU,13);for(const s of[-1,1])e(X+s*11.5-.2,X+s*11.5+.2,-1.6,8.2,-140,ZP,BU,13);
 e(X-11.7,X+11.7,8.2,8.5,-140,ZP+.3,'#8a1c10',13);e(X-11.3,X+11.3,8.5,11.2,-138,ZP-.3,BL,13);e(X-11.6,X+11.6,11.2,11.4,-138,ZP+.2,'#9b978c',13);e(X-10.6,X+10.6,11.4,14.1,-134,ZP-4.5,BL,13);e(X-11,X+11,14.1,14.3,-134,ZP-3.6,'#9b978c',13);e(X-9.4,X+9.4,14.3,17,-128,ZP-11,BL,13);e(X-9.8,X+9.8,17,17.2,-128,ZP-10.2,'#9b978c',13);
 for(const[y,z,w]of[[9.3,ZP-.28,9.8],[12.1,ZP-4.48,9],[15,ZP-10.98,8]])for(let x=-w;x<=w-1;x+=1.95)if(y>10||Math.abs(x+.6)>4.4)e(X+x,X+x+1.15,y,y+1.05,z,z+.02,'#c98a3a',15);
 const ram=(y,z,w)=>{for(const h of[.5,1.0])te([X-w,y+h,z],[X+w,y+h,z],.025,'#d8d2c0',13,4);for(let x=-w;x<=w;x+=1.6)te([X+x,y,z],[X+x,y+1,z],.025,'#d8d2c0',13,4)};ram(11.4,ZP+.1,11.4);ram(14.3,ZP-3.7,10.8);ram(17.2,ZP-10.3,9.6);
 // cheminee et mat
 e(X-2.6,X+2.6,17.2,23.5,-62,-54,BU,13);e(X-2.7,X+2.7,20,21.6,-62.1,-53.9,'#e0a52c',13);e(X-2.75,X+2.75,23.5,24,-62.2,-53.8,NO,13);te([X,17.2,-44],[X,25,-44],.16,'#d8d2c0');te([X-2,23,-44],[X+2,23,-44],.06,'#d8d2c0');
 // cadre de porte, abattant, verins, feux
 e(X-6.15,X-5.75,Y0,7.1,ZP-.6,ZP+.12,'#000000',16);e(X+5.75,X+6.15,Y0,7.1,ZP-.6,ZP+.12,'#000000',16);e(X-6.15,X+6.15,6.95,7.35,ZP-.6,ZP+.12,'#a8690f',13);e(X-5.4,X+5.4,Y0-.18,Y0+.03,ZP-.3,-24.2,'#565b5c',5);for(const s of[-1,1]){te([X+s*5.5,Y0,-25],[X+s*5.95,6.8,ZP],.05,NO,5);e(X+s*6.9-.25,X+s*6.9+.25,5.6,6.0,ZP,ZP+.25,NO,13);e(X+s*6.9-.2,X+s*6.9+.2,5.64,5.96,ZP+.25,ZP+.27,'#f0dcae',15);te([X+s*9.3,1.2,ZP],[X+s*15,.5,-1.2],.045,'#9a8a68',9,6)}
 e(X-3.7,X+3.7,8.72,11.0,ZP-.3,ZP-.18,BU,13);
 // ---- la cale : pont, parois, membrures, tubes, travees peintes
 for(let z=ZF;z<ZP-.5;z+=3.2){n(X-10.9,X+10.9,Y0-.2,Y0,z,z+3.2,'#4d5250',5)}for(const s of[-1,1]){n(X+s*11-.1,X+s*11+.1,Y0,7,ZF,ZP-.5,BL,13);for(let z=ZF+1;z<ZP-1;z+=3.2){n(X+s*10.7-.2,X+s*10.7+.2,Y0,6.9,z-.1,z+.1,'#b0aa9a',13)}for(const y of[2.0,2.25])n(X+s*10.5-.05,X+s*10.5+.05,y,y+.08,ZF,ZP-.6,'#8a1c10',13)}
 n(X-11,X+11,6.9,7.1,ZF,ZP-.5,'#b0aa9a',13);for(let z=ZF+1;z<ZP-1;z+=3.2)n(X-11,X+11,6.45,6.9,z-.1,z+.1,'#9a9486',13);for(const x of[-7,-2.2,2.2,7])for(let z=ZF+2.4;z<ZP-1.5;z+=6.4){n(X+x-.12,X+x+.12,6.32,6.42,z-.9,z+.9,NO,13);n(X+x-.09,X+x+.09,6.28,6.33,z-.85,z+.85,'#fff0cf',15)}
 n(X-11,X+11,Y0,7,ZF-.2,ZF,BL,13);for(const x of[-8.9,-5.3,-1.8,1.8,5.3,8.9])n(X+x-.06,X+x+.06,Y0,Y0+.006,ZF+2,ZP-1.5,'#b8922c',5);for(const x of[-10.6,-7.1,-3.55,0,3.55,7.1,10.6])for(let z=ZF+4;z<ZP-2;z+=4.8)n(X+x-.12,X+x+.12,Y0,Y0+.012,z-.12,z+.12,NO,5);
 // ---- attelage : la fabrique du terminal, reprise telle quelle
 const attelage=(f,m,ma,Mat=M)=>{const a=L.length,b=ROUES.length;f();const g=mergeGeometries(L.splice(a)),r=ROUES.splice(b),H=new Group;H.add(new Mesh(g,Mat));const o=new InstancedMesh(formeRoue(),Mat,r.length),m4=new Matrix4;r.forEach(([x,y,z,R,w],i)=>o.setMatrixAt(i,m4.compose(new Vector3(x,y,z),new Quaternion,new Vector3(w,R,R))));o.frustumCulled=false;H.add(o);if(ma!=null)H.add(marque(ma));H.applyMatrix4(m);H.traverse(o=>{o.receiveShadow=true});G.add(H);return H};
 const P=(x,y,z,ry=0,rx=0)=>new Matrix4().makeTranslation(x,y,z).multiply(new Matrix4().makeRotationY(ry)).multiply(new Matrix4().makeRotationX(rx)),CO=['#234c6d','#7c2a1d','#a39c8b','#2e5646','#9a6a1f'];
 // remorques deja rangees
 [[-8.9,-79,1,0],[-8.9,-56.5,3,4],[8.9,-78,2,3],[8.9,-57.5,0,7],[-5.3,-74,4,2]].forEach(([x,z,c,ma])=>attelage(()=>remorque(0,0,CO[c],1,ma),P(X+x*.98,Y0,z),ma,MI));
 const pe=Math.atan(Y0/24.9);
 if(mode==='a'){attelage(()=>{remorque(0,0,CO[0],0,0);tracteur(0,1.2,'#a8690f',1)},P(X,.36,-14.6,0,pe),0)}
 else{attelage(()=>{remorque(0,0,CO[1],0,1);tracteur(0,1.2,'#a8690f',1)},P(X+.25,Y0,-40.6,Math.PI+.045),1,MI);
  for(const z of[-69.5,-55.2])n(X-1.7,X+1.7,Y0+.007,Y0+.014,z-.08,z+.08,'#e0c04a',5)
  const D=await chargeDockers(),d=creerDocker(D,1,{mat,cube:ci});d.mesh.material.onBeforeCompile=s=>{mat(s,ci);s.fragmentShader=s.fragmentShader.replaceAll('RE_Direct( directLight,','if(false)RE_Direct( directLight,')};d.pose('repos',.4,'repos',.4,1);d.G.position.set(X+1.25,Y0,-60.4);d.G.rotation.y=-.12;G.add(d.G);d.vise('L_UpperArm',1,.10,.12);d.vise('L_Forearm',1,.10,.10);d.vise('L_Hand',1,.1,.1);d.vise('R_UpperArm',-.5,-.8,.25);d.vise('R_Forearm',-.1,.35,.9)}
 for(const[l,m]of[[EX,M],[IN,MI]]){const o=new Mesh(mergeGeometries(l),m);o.receiveShadow=true;G.add(o)}
 // ---- nom du navire
 {const c=document.createElement('canvas');c.width=1024;c.height=300;const k=c.getContext('2d');k.textAlign='center';k.textBaseline='middle';k.fillStyle='#efe8d6';k.font='700 150px Oswald';k.letterSpacing='18px';k.fillText('LA SARDINE',520,100);k.font='700 74px Oswald';k.letterSpacing='14px';k.fillText('MARSEILLE',520,232);const t=new CanvasTexture(c);t.colorSpace=SRGBColorSpace;t.anisotropy=4;const mk=(w,x,y,z)=>{const m=new MeshLambertMaterial({map:t,transparent:true,depthWrite:false});m.onBeforeCompile=s=>mat(s,cube);const o=new Mesh(new PlaneGeometry(w,w*.293),m);o.position.set(x,y,z);o.renderOrder=3;G.add(o)};mk(4.9,X+8.75,3.4,ZP+.02);mk(6.4,X,9.86,ZP-.16)}
 return G}
