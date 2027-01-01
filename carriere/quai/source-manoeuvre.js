// Le travail du Portique 3, comme sur un vrai quai. Tout se deduit de l'heure : rien ne peut se desynchroniser.
// Debarquement : la grue prend le conteneur a bord, le descend a hauteur d'homme et s'arrete. Les dockers approchent, retirent les quatre twists,
// les rangent au bac, s'ecartent, levent le bras. La grue pose. Puis l'inverse : la grue leve un peu, les dockers remettent les twists, et le conteneur repart a bord.
import {Group,Mesh,InstancedMesh,CylinderGeometry,MeshLambertMaterial,Matrix4,Quaternion,Vector3} from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {chargeDockers,creerDocker,tache} from './dockers.js';
export const DUREE=160;
const ZS=-3,YS=14.406,ZQ=13.4,YV=17.6,YT=1.45,HC=2.59,lis=x=>x<=0?0:x>=1?1:x*x*x*(x*(x*6-15)+10),piste=(K,t)=>{for(let i=1;i<K.length;i++)if(t<K[i][0]){const[a,u]=K[i-1],[b,v]=K[i];return u+(v-u)*lis((t-a)/(b-a))}return K[K.length-1][1]};
// bas du conteneur (ou du vide sous le palonnier) ; chariot
const Y=[[0,YV],[4,YV],[9,YS],[11,YS],[17,YV],[25,YV],[40,YT],[65,YT],[69,0],[71,0],[79,8],[87,8],[94,0],[96,0],[100,YT],[125,YT],[139,YV],[148,YV],[154,YS],[156,YS],[160,YV]],Z=[[0,ZS],[17,ZS],[29,ZQ],[135,ZQ],[147,ZS],[160,ZS]];
const PRIS=t=>t>10&&t<70||t>95&&t<155;
export async function creerManoeuvre({X,YH,mat,cube,pile,met,bo,tige,M,chariot}){
 const G=new Group,GR='#4a5054',NO='#22272a';
 const tr=new Mesh(mergeGeometries(chariot),M);tr.receiveShadow=true;G.add(tr);
 // palonnier
 const K=[],k=(...a)=>bo(...a,K);k(-5.9,5.9,.10,.42,-.35,.35,'#b0591a',13);for(const s of[-1,1]){k(s*5.95-.16,s*5.95+.16,.02,.40,-1.22,1.22,'#b0591a',13);for(const z of[-1.16,1.16])k(s*6.02-.12,s*6.02+.12,-.20,.25,z-.1,z+.1,NO,13)}k(-1.9,1.9,.42,.95,-1.,1.,'#a8690f',13);k(-1.5,1.5,.95,1.25,-.8,.8,GR,13);for(const s of[-1.36,1.36])for(const z of[-.85,.85]){const g=new CylinderGeometry(.34,.34,.14,16);g.rotateX(Math.PI/2);g.translate(s,1.35,z);met(g,NO,5,K)}
 const pal=new Mesh(mergeGeometries(K),M);pal.receiveShadow=true;const boite=pile([[0,0,0,0]]);boite.castShadow=false;boite.frustumCulled=false;G.add(pal,boite);
 const cab=new InstancedMesh(new CylinderGeometry(.022,.022,1,4,1,true),new MeshLambertMaterial({color:'#15181a'}),8);cab.frustumCulled=false;G.add(cab);const m4=new Matrix4,q=new Quaternion,up=new Vector3(0,1,0),a=new Vector3,b=new Vector3,d=new Vector3,un=new Vector3(1,1,1);
 // les twists : corps, deux tetes croisees, poignee
 const TW=[],tw=(l)=>{bo(-.055,.055,-.045,.045,-.075,.075,'#8a8f8c',5,l);for(const s of[-1,1]){const g=new CylinderGeometry(s>0?.022:.05,s>0?.05:.022,.07,8);g.translate(0,s*.08,0);met(g,'#b0761f',13,l)}tige([.05,0,0],[.20,-.02,.03],.011,'#b0761f',13,5,l)};tw(TW);const gt=mergeGeometries(TW),tws=[[-1,1],[-1,-1],[1,1],[1,-1]].map(([x,z])=>{const o=new Mesh(gt,M);o.userData.c=[x*6.02,z*1.13];G.add(o);return o});
 const sol=tache(14.5,4.6,.5);sol.position.set(X,.02,ZQ);G.add(sol);
 // ---- les deux hommes
 const D=await chargeDockers(),H=[-1,1].map((s,k)=>({s,d:creerDocker(D,k,{mat,cube}),main:[0,1].map(()=>{const o=new Mesh(gt,M);G.add(o);return o})}));for(const h of H)G.add(h.d.G);
 const VIT=1.18,FOUL=1.42;
 // suite d'actions d'un homme : [debut, fin, geste, x0,z0,x1,z1, cap]. s = -1 cote terre-plein, +1 cote chateau
 const suite=(s,dec)=>{const S=[],h=[X+s*7.1,17.0],bac=[X+s*8.0,16.72],c1=[X+s*6.72,ZQ+1.13],c2=[X+s*6.72,ZQ-1.13],cap=Math.atan2(-s,0);let t=0,p=h,cp=Math.atan2(-s*.8,-1);const reste=f=>{if(f>t)S.push([t,f,'repos',...p,...p,cp]);t=Math.max(t,f)},va=(q,f)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),c=Math.atan2(q[0]-p[0],q[1]-p[1]);S.push([t,t+l/VIT+.25,'marche',...p,...q,c]);t+=l/VIT+.25;p=q;cp=f},fait=(g,du)=>{S.push([t,t+du,g,...p,...p,cp]);t+=du;return t};
  const e={};reste(41.8+dec);va(c1,cap);e.r1=fait('travail',4.4)-.5;va(c2,cap);e.r2=fait('travail',4.4)-.5;const de=[X+s*7.7,ZQ+1.9];va(de,0);va(bac,0);e.b=fait('bac',1.9)-.7;va(h,Math.atan2(-s*.8,-1));if(s<0){reste(62.6);fait('signe',2.3)}
  reste(101.6+dec);va(bac,0);e.p=fait('bac',1.9)-.8;va(de,0);va(c2,cap);e.m2=fait('travail',4.4)-.9;va(c1,cap);e.m1=fait('travail',4.4)-.9;va(h,Math.atan2(-s*.8,-1));if(s<0){reste(122.4);fait('signe',2.3)}e.fin=t;reste(DUREE);return{S,e}};
 for(const h of H)Object.assign(h,suite(h.s,h.s<0?0:.7));
 const geste=(h,a,t)=>{const u=t-a[0];return a[2]==='marche'?['marche',dist(a,t)/FOUL*1.2+h.s*.2]:a[2]==='travail'?['travail',1.9+u]:a[2]==='bac'?['travail',7.5+u*.5]:['repos',t+h.s]},dist=(a,t)=>Math.hypot(a[5]-a[3],a[6]-a[4])*av(a,t),av=(a,t)=>{const u=Math.min(1,Math.max(0,(t-a[0])/(a[1]-a[0])));return u+.35*Math.sin(u*2*Math.PI)/(2*Math.PI)*-1};
 const ang=(a,b,w)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return a+d*w};
 const homme=(h,t,yC)=>{const S=h.S;let i=S.findIndex(a=>t<a[1]);if(i<0)i=S.length-1;const A=S[i],B=S[i?i-1:0],u=t-A[0],w=lis(u/.38),[ga,ta]=geste(h,B,Math.min(t,B[1])),[gb,tb]=geste(h,A,t),d=h.d;d.pose(ga,ta,gb,tb,i?w:1);const r=av(A,t);d.G.position.set(A[3]+(A[5]-A[3])*r,0,A[4]+(A[6]-A[4])*r);d.G.rotation.y=ang(B[7],A[7],lis(u/.55));
  const P=(g)=>(A[2]===g?w:0)+(B[2]===g&&i?(1-w):0),bac=P('bac');if(bac>0){d.plie('Spine',.34*bac);d.plie('Spine1',.20*bac)}const si=A[2]==='signe'?lis(u/.5)*(1-lis((u-1.8)/.5)):0;if(si>0){d.vise('R_UpperArm',-.25*Math.cos(d.G.rotation.y),1,.25*Math.sin(d.G.rotation.y),si);d.vise('R_Forearm',.05,1,0,si)}
  // ils suivent la charge des yeux quand ils attendent
  const re=P('repos');if(re>0&&yC>3)d.plie('Neck',-.34*re*Math.min(1,(yC-3)/8));
  d.G.updateMatrixWorld(true);const e=h.e,tient=[t>e.r1&&t<e.b||t>e.p&&t<e.m2,t>e.r2&&t<e.b||t>e.p&&t<e.m1];h.main.forEach((o,k)=>{o.visible=tient[k];if(tient[k]){const b=d.bone(k?'L_Hand':'R_Hand');b.matrixWorld.decompose(o.position,o.quaternion,a);o.position.add(a.set(8,-2,0).multiplyScalar(.01).applyQuaternion(o.quaternion))}})};
 const acc=t=>(piste(Z,t+.35)-2*piste(Z,t)+piste(Z,t-.35))/.1225;
 G.userData.vit=T=>{const t=((T%DUREE)+DUREE)%DUREE,y=piste(Y,t),z=piste(Z,t),L=Math.max(4,YH-y-HC-1.6);let ba=-acc(t)*L/9.81*.62;for(const te of[29,147])if(t>te)ba+=.16*Math.exp(-(t-te)/2.6)*Math.sin(1.05*(t-te))*Math.min(1,(t-te));if(y<.3||(y<YS+.5&&z<0))ba*=.1;const zc=z+ba,xc=X+.02*Math.sin(t*.5)*Math.min(1,y);
  tr.position.z=z;pal.position.set(xc,y+HC,zc);const pr=PRIS(t),bord=t<=10||t>=155;boite.position.set(pr?xc:X,pr?y:bord?YS:0,pr?zc:bord?ZS:ZQ);const yB=boite.position.y;
  let i=0;for(const s of[-1.36,1.36])for(const c of[-.85,.85])for(const e of[-.3,.3]){a.set(X+s*1.9+e,YH-.4,z+c*2.1);b.set(xc+s+e,y+HC+1.35,zc+c);d.copy(a).sub(b);const l=d.length();q.setFromUnitVectors(up,d.multiplyScalar(1/l));un.set(1,l,1);m4.compose(a.add(b).multiplyScalar(.5),q,un);cab.setMatrixAt(i++,m4)}cab.instanceMatrix.needsUpdate=true;
  sol.material.opacity=yB<12?.72*Math.exp(-yB/2.1):0;sol.visible=yB<12;
  for(const h of H)homme(h,t,yB);
  tws.forEach((o,k)=>{const e=H[k>>1].e,k2=k&1;o.visible=t<(k2?e.r2:e.r1)||t>(k2?e.m2:e.m1);o.position.set(boite.position.x+o.userData.c[0],yB-.05,boite.position.z+o.userData.c[1])})};
 G.userData.hommes=H;G.userData.D=D;G.userData.vit(0);return G}
