// Le palonnier du portiqueur : il obeit a la main. Remplace manoeuvre.js dans la page du poste seulement.
import {Group,Mesh,InstancedMesh,CylinderGeometry,MeshLambertMaterial,Matrix4,Quaternion,Vector3} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {chargeDockers,tache} from './dockers.js';
export async function creerManoeuvre({X,YH,mat,cube,pile,met,bo,M,chariot}){
 const G=new Group,GR='#4a5054',NO='#22272a',tr=new Mesh(mergeGeometries(chariot),M);G.add(tr);
 const K=[],k=(...a)=>bo(...a,K);k(-5.9,5.9,.10,.42,-.35,.35,'#b0591a',13);for(const s of[-1,1]){k(s*5.95-.16,s*5.95+.16,.02,.40,-1.22,1.22,'#b0591a',13);for(const z of[-1.16,1.16]){k(s*6.02-.12,s*6.02+.12,-.16,.25,z-.1,z+.1,NO,13);k(s*5.6-.3,s*5.6+.3,.05,.34,z*1.06-.04,z*1.06+.04,'#c9a13a',13)}}k(-1.9,1.9,.42,.95,-1.,1.,'#a8690f',13);k(-1.5,1.5,.95,1.25,-.8,.8,GR,13);for(const s of[-1.36,1.36])for(const z of[-.85,.85]){const g=new CylinderGeometry(.34,.34,.14,16);g.rotateX(Math.PI/2);g.translate(s,1.35,z);met(g,NO,5,K)}
 const pal=new Mesh(mergeGeometries(K),M);G.add(pal);const cab=new InstancedMesh(new CylinderGeometry(.022,.022,1,4,1,true),new MeshLambertMaterial({color:'#15181a'}),8);cab.frustumCulled=false;G.add(cab);
 const m4=new Matrix4,q=new Quaternion,up=new Vector3(0,1,0),a=new Vector3,b=new Vector3,d=new Vector3,un=new Vector3(1,1,1),sol=tache(14.5,4.6,.5);G.add(sol);const D=await chargeDockers();
 G.userData.D=D;G.userData.vit=()=>{};G.userData.hommes=[];
 // zc : chariot, zl : charge, ys : face des verrous, ht : hauteur du dessus vu par la charge
 G.userData.pose=(zc,zl,ys,incl,bas,ht)=>{tr.position.z=zc;pal.position.set(X,ys,zl);pal.rotation.x=incl;let i=0;for(const s of[-1.36,1.36])for(const c of[-.85,.85])for(const e of[-.3,.3]){a.set(X+s*1.9+e,YH-.4,zc+c*2.1);b.set(X+s+e,ys+1.35,zl+c);d.copy(a).sub(b);const l=d.length();q.setFromUnitVectors(up,d.multiplyScalar(1/l));un.set(1,l,1);m4.compose(a.add(b).multiplyScalar(.5),q,un);cab.setMatrixAt(i++,m4)}cab.instanceMatrix.needsUpdate=true;sol.position.set(X,ht+.03,zl);sol.material.opacity=.25+.5*Math.exp(-(bas-ht)/4)};
 return G}
