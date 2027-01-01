// Couche « colline » : la colline calcaire, ses maisons et ses pins, la basilique et son fort, et le massif blanc au loin.
import {Group,Mesh,BufferGeometry,BufferAttribute,BoxGeometry,CylinderGeometry,SphereGeometry,LatheGeometry,IcosahedronGeometry,MeshLambertMaterial,Color,Vector2,Vector3,Matrix4} from 'three';
import {elague} from './elague.js';
export async function creerColline({mat,cube,brume,grain}){
 const G=new Group;let gr=61;const al=()=>(gr=(gr*16807)%2147483647)/2147483647,r2=()=>al()*2-1,cc=new Color;
 const X0=-62,Z0=312,bru=(x,z)=>Math.sin(x*.041+z*.02)*3.1+Math.sin(x*.093-z*.07+1.3)*1.9+Math.sin(x*.21+z*.16)*.9+Math.sin(x*.47-z*.39)*.45;
 const haut=(x,z)=>{const a=(x-X0)/74,b=(z-Z0)/66,c=(x-165)/120,d=(x+300)/130,e=(z-330)/80;const p=Math.max(0,(z-195)/60);return (84*Math.exp(-(a*a+b*b)*.95)+46*Math.exp(-(c*c+e*e))+52*Math.exp(-(d*d+e*e))+bru(x,z)*Math.min(1,p)+12)*Math.min(1,.25+p)};
 const P=[],N=[],U=[],C=[],K=[],I=[];
 const ajoute=(g,ty,co,m,uv)=>{if(m)g.applyMatrix4(m);const o=P.length/3,p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv;cc.set(co);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));const a=u?u.getX(i):0,b=u?u.getY(i):0;U.push(...(uv?uv(a,b,i):[a,b]));C.push(cc.r,cc.g,cc.b);K.push(ty)}if(g.index)for(const i of g.index.array)I.push(o+i);else for(let i=0;i<p.count;i++)I.push(o+i)};
 // ---- terrain
 {const nx=110,nz=24,p=[],ix=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const s=i/nx*2-1,x=X0+40+Math.sign(s)*(Math.abs(s)*150+Math.pow(Math.abs(s),3)*330),z=196+Math.pow(j/nz,1.1)*150;p.push(x,haut(x,z),z)}for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;ix.push(a,b,a+1,a+1,b,b+1)}const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(p),3));g.setIndex(ix);g.computeVertexNormals();ajoute(g,0,'#8d8674')}
 // le massif des calanques, tres loin derriere
 {const n=170,p=[],ix=[],cr=x=>{const a=Math.abs(x);return 142+56*Math.exp(-Math.pow((x-210)/150,2))+66*Math.exp(-Math.pow((x+330)/170,2))-62*Math.exp(-Math.pow((x+70)/130,2))+15*Math.abs(Math.sin(x*.021+.4))+9*Math.abs(Math.sin(x*.057))+3*Math.sin(x*.16)+1.6*Math.sin(x*.41)-a*.02};for(let i=0;i<=n;i++){const x=-880+1760*i/n,h=cr(x);for(let j=0;j<=5;j++){const t=j/5;p.push(x+(t<1?Math.sin(x*.09+j*2.1)*9:0),h*Math.pow(t,.8)+(t>0&&t<1?Math.sin(x*.13+j*1.7)*5:0),520+t*85+Math.sin(x*.07+j)*9+Math.abs(Math.sin(x*.045+j*.5))*34*(1-t*.6))}}for(let i=0;i<n;i++)for(let j=0;j<5;j++){const a=i*6+j;ix.push(a,a+1,a+6,a+6,a+1,a+7)}const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(p),3));g.setIndex(ix);g.computeVertexNormals();ajoute(g.toNonIndexed(),1,'#a39c8c')}
 // ---- maisons accrochees a la pente, pins et buissons
 const MU=['#84602a','#7c4534','#85765a','#8a6b3a','#6f7268','#8c5a3e','#8a8066'],tu=new Matrix4;
 for(let i=0;i<620;i++){const z=205+Math.pow(al(),.8)*92,x=X0+40+r2()*(z*.95),y=haut(x,z),d=Math.hypot((x-X0)/46,(z-Z0)/58);if(y<16||d<.72||al()<Math.max(0,(y-38)/46))continue;const w=6+al()*6,h=5.5+al()*6,p=7+al()*3;if((y+h+2-1.7)/z<.165)continue;const a=r2()*.35,co=MU[al()*7|0];tu.makeRotationY(a).setPosition(x,y-1.5,z);const b=new BoxGeometry(w,h+1.5,p);b.translate(0,(h+1.5)/2,0);const fa=[p,p,w,w,w,w];ajoute(b,2,co,tu.clone(),(u,v,k)=>[u*fa[k>>2]/2.6,v*(h+1.5)/3+((k>>2)===2||(k>>2)===3?-9:0)]);const r=new CylinderGeometry(.01,1,1,4,1,true);r.rotateY(Math.PI/4);r.scale(w*.76,1.8,p*.76);r.translate(0,h+2.3,0);ajoute(r.toNonIndexed(),3,'#7a4634',tu.clone());}
 for(let i=0;i<520;i++){const a=al()*6.283,r=Math.sqrt(al()),x=X0+Math.cos(a)*r*96,z=Z0-18+Math.sin(a)*r*72,y=haut(x,z);if(z<206||Math.hypot((x-X0)/30,(z-Z0)/20)<1||z>Z0+22)continue;const s=(al()<.35?2.6:1.3)*(.7+.6*al());if((y+s*2-1.7)/z<.165)continue;const g=new IcosahedronGeometry(s,s>2?1:0),q=g.attributes.position,n=g.attributes.normal;for(let k=0;k<q.count;k++){const a=q.getX(k),b=q.getY(k),c=q.getZ(k),l=Math.hypot(a,b,c),f=.78+.4*Math.abs(Math.sin(Math.round(a*7/s)*1.7+Math.round(b*7/s)*3.1+Math.round(c*7/s)*2.3+i));q.setXYZ(k,a*f,b*f*.72,c*f);n.setXYZ(k,a/l,b/l+.2,c/l)}g.translate(x,y+s*.45,z);ajoute(g,4,al()<.5?'#2c3a20':'#3a4526')}
 // ---- basilique : tout est construit le long de x puis pivote
 const S=.86,Y=haut(X0,Z0)-3,B=new Matrix4().makeRotationY(.42).scale(new Vector3(S,S,S)).setPosition(X0,Y,Z0),T=new Matrix4;
 const pose=(g,x,y,z,ry=0)=>{T.makeRotationY(ry).setPosition(x,y,z);g.applyMatrix4(T);return g};
 // genre 5 : pierre a bandes ; 6 : bandes + baies en arc ; 7 : fort ; 8 : plomb ; 9 : or ; 10 : pierre claire
 const boite=(x0,x1,y0,y1,z0,z1,ty,co='#ffffff',n=0,nz=0)=>{const g=new BoxGeometry(x1-x0,y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);ajoute(g,ty,co,B,(u,v,i)=>{const f=i>>2;return f<2?[u*(nz||n),v]:f<4?[0,-9]:[u*n,v]})};
 // fort : murs en talus et redans
 const fort=(x0,x1,z0,z1,y0,y1,t)=>{const g=new BoxGeometry(1,1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i)>0,b=p.getY(i)>0,c=p.getZ(i)>0,e=b?0:t;p.setXYZ(i,a?x1+e:x0-e,b?y1:y0,c?z1+e:z0-e)}const h=g.toNonIndexed();h.computeVertexNormals();ajoute(h,7,'#ffffff',B)};
 fort(-31,27,-19,17,-10,7.5,3.2);fort(-38,-20,-13,12,-10,4.5,3);fort(16,35,-14,13,-10,5,3);fort(-12,10,-25,-15,-10,3.5,2.6);
 boite(-31.5,27.5,7.5,8.6,-19.5,-18.9,10);boite(-31.5,27.5,7.5,8.6,16.9,17.5,10);boite(-38.4,-31,4.5,5.5,-13.4,-12.9,10);boite(27,35.4,5,6,-14.4,-13.9,10);
 for(let i=0;i<7;i++)fort(-27+i*8.4,-25.4+i*8.4,-20.6,-18,-10,5.6,1.4);
 // eglise basse puis nef, bas-cotes, transept
 boite(-20,20,7,14.5,-10.5,10.5,6,'#ffffff',9,5);boite(-20.6,20.6,14.5,15.3,-11.1,11.1,10);
 boite(-16,9,15.3,25.,-8.6,8.6,6,'#ffffff',3,2);boite(-16.5,9,25.,25.9,-9.1,9.1,10);boite(-16,9,25.9,29.6,-5.4,5.4,6,'#ffffff',6,2);boite(-16.4,9.2,29.6,30.3,-5.9,5.9,10);
 {const g=new CylinderGeometry(6,6,25.4,4,1,false,Math.PI/4);g.scale(.42,1,1);g.rotateZ(Math.PI/2);pose(g,-3.5,30.1,0);ajoute(g,8,'#ffffff',B)}
 boite(8,18,15.3,27.5,-11.5,11.5,6,'#ffffff',1,1);boite(7.6,18.4,27.5,28.4,-11.9,11.9,10);
 // abside
 {const g=new CylinderGeometry(6.2,6.2,10.5,20,1,true);ajoute(pose(g,18.4,20.2,0),6,'#ffffff',B,(u,v)=>[u*9,v]);const h=new SphereGeometry(6.2,18,8,0,6.2832,0,1.5708);h.scale(1,.62,1);ajoute(pose(h,18.4,25.5,0),8,'#ffffff',B)}
 // tambour et coupole nervuree
 {const g=new CylinderGeometry(6.1,6.1,2.2,8);ajoute(pose(g,13,29.4,0,.39),5,'#ffffff',B,()=>[0,0]);const t=new CylinderGeometry(5.5,5.5,6.2,24,1,true);ajoute(pose(t,13,33.4,0),6,'#ffffff',B,(u,v)=>[u*12,v]);const a=new CylinderGeometry(6.,5.9,.7,24);ajoute(pose(a,13,36.8,0),10,'#ffffff',B);const c=new SphereGeometry(5.5,32,14,0,6.2832,0,1.5708);c.scale(1,1.12,1);const p=c.attributes.position;for(let i=0;i<p.count;i++){const A=Math.atan2(p.getZ(i),p.getX(i)),k=1+.035*Math.pow(Math.abs(Math.cos(A*6)),10);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}c.computeVertexNormals();ajoute(pose(c,13,37.,0),8,'#ffffff',B,(u,v)=>[u*12,v]);const l=new CylinderGeometry(.75,.95,2,10);ajoute(pose(l,13,43.9,0),10,'#ffffff',B);const m=new SphereGeometry(.55,10,8);ajoute(pose(m,13,45.3,0),9,'#ffffff',B);boite(12.9,13.1,45.6,47.9,-.1,.1,9);boite(12.9,13.1,46.9,47.1,-.7,.7,9)}
 // clocher : base, beffroi, tambour, anges, statue doree
 {const c=-20.5,q=5.2;boite(c-q-.9,c+q+.9,7,15.6,-q-.9,q+.9,6,'#ffffff',2,2);boite(c-q-1.2,c+q+1.2,15.6,16.4,-q-1.2,q+1.2,10);boite(c-q,c+q,16.4,29,-q,q,6,'#ffffff',2,2);boite(c-q-.6,c+q+.6,29,30,-q-.6,q+.6,10);boite(c-q+.3,c+q-.3,30,33.4,-q+.3,q-.3,6,'#ffffff',5,5);boite(c-q-.7,c+q+.7,33.4,34.3,-q-.7,q+.7,10);boite(c-q+.5,c+q-.5,34.3,42,-q+.5,q-.5,11,'#ffffff',3,3);boite(c-q-.5,c+q+.5,42,43.1,-q-.5,q+.5,10);
  for(const a of[-1,1])for(const b of[-1,1]){const g=new LatheGeometry([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3.],[.3,3.5],[.34,3.9],[0,4.3]].map(v=>new Vector2(...v)),8);ajoute(pose(g,c+a*(q-.3),43.1,b*(q-.3)),10,'#ffffff',B)}
  for(const[y0,y1,r0,r1,ty,n]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){const g=new CylinderGeometry(r1,r0,y1-y0,16,1);ajoute(pose(g,c,(y0+y1)/2,0),ty,'#ffffff',B,(u,v,i)=>n&&i<34?[u*n,v]:[0,-9])}
  // la Vierge et l'Enfant : manteau qui s'evase, tete, couronne
  const g=new LatheGeometry([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9.],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(v=>new Vector2(...v)),18),p=g.attributes.position;for(let i=0;i<p.count;i++){const A=Math.atan2(p.getZ(i),p.getX(i)),y=p.getY(i),k=y<5.8?1+.07*Math.sin(A*9+y*.8):1;p.setX(i,p.getX(i)*k*(y>5&&y<7.5?1.15:1));p.setZ(i,p.getZ(i)*k*.86)}g.computeVertexNormals();ajoute(pose(g,c,54.4,0),9,'#ffffff',B);const e=new SphereGeometry(.62,10,8);e.scale(.8,1.5,.8);ajoute(pose(e,c+1.15,61.1,-.75),9,'#ffffff',B);const f=new SphereGeometry(.36,10,8);ajoute(pose(f,c+1.15,62.2,-.8),9,'#ffffff',B)}
 // escaliers et terrasses blanches devant
 for(let i=0;i<9;i++)boite(-9+i*.5,-3-i*.1,-9+i*1.4,-8+i*1.4,-31+i*1.5,-24,10);
 elague(P,I,[[P,3],[N,3],[U,2],[C,3],[K,1]],0);
 const g=new BufferGeometry;for(const[k,a,n]of[['position',P,3],['normal',N,3],['uv',U,2],['teinte',C,3],['genre',K,1]])g.setAttribute(k,new BufferAttribute(new Float32Array(a),n));g.setIndex(I);
 const m=new MeshLambertMaterial({map:grain});m.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;').replace('#include <begin_vertex>','#include <begin_vertex>\nvT=teinte;vG=genre;wP=position;wN=normal;uB=uv;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace('#include <map_fragment>',`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${Y.toFixed(2)})/${S.toFixed(2)};
if(ty<.5){float pe=normalize(wN).y,g=smoothstep(.34,.62,A*.55+A2*.35+(pe-.72)*.55);float s1=texture2D(map,vec2(wP.x*.03+wP.z*.012,wP.y*.12)).r,s2=texture2D(map,vec2(wP.x+wP.z*.5,wP.y)*.05+.3).r;vec3 ro=vec3(.25,.222,.18)*mix(.30,1.45,smoothstep(.25,.75,s1*.6+s2*.4));g=max(g,smoothstep(.54,.60,s2*.6+A*.4));c=mix(ro,vec3(.060,.072,.032)*(.45+1.1*A2),g*.9);}
else if(ty<1.5){float st=texture2D(map,vec2(wP.x*.006,wP.y*.021)).r,s2=texture2D(map,vec2(wP.x*.02,wP.y*.011)).r;float rv=texture2D(map,vec2(wP.x*.011+wP.y*.006,wP.y*.0035)).r;c=vec3(.20,.185,.165)*mix(.15,1.9,smoothstep(.28,.72,st*.35+s2*.25+rv*.4));c=mix(c,vec3(.085,.09,.055),smoothstep(.52,.72,s2+.25-wP.y*.0022)*.6);}
else if(ty<2.5){if(uB.y>-1.){vec2 k=fract(uB),w=fwidth(uB)*.7;float f=smoothstep(.17+w.x,.17-w.x,abs(k.x-.5))*smoothstep(.24+w.y,.24-w.y,abs(k.y-.5)),h=hc(floor(uB)+floor(wP.xz*.03));c*=.75+.4*A2;c=mix(c,mix(vec3(.035,.045,.055),vec3(.06,.09,.07),step(.5,h)),f*.9);fe=vec3(1.,.5,.16)*f*step(.90,h)*.35;}}
else if(ty<3.5){c*=.6+.7*A2;}
else if(ty<4.5){c*=.55+.9*A2;c*=mix(.55,1.05,clamp(normalize(wN).y*.5+.5,0.,1.));}
else if(ty<7.5&&ty>6.5){float a=hy/1.05,w=fwidth(a);float j=smoothstep(.42,.5,abs(fract(a)-.5))*(1.-smoothstep(.2,.6,w));c=vec3(.235,.205,.160)*(.55+.7*A2)*(1.-.28*j);c*=mix(.66,1.,smoothstep(-9.,4.,hy));}
else if(ty<8.5&&ty>7.5){float n=.5+.5*cos(uB.x*6.2832);c=vec3(.145,.165,.160)*(.75+.4*A2)*mix(.82,1.08,n);}
else if(ty<9.5&&ty>8.5){c=vec3(.66,.36,.05);fe=vec3(1.,.50,.07)*.42*clamp(dot(normalize(wN),normalize(vec3(-.5,.25,-.85)))+.35,0.,1.);}
else if(ty<10.5&&ty>9.5){c=vec3(.40,.375,.325)*(.75+.35*A2);}
else{// assises alternees de pierre blanche et de pierre verte
float a=hy/1.72,w=fwidth(a),b=smoothstep(.5-w,.5+w,abs(fract(a)*2.-1.));b=mix(b,.45,smoothstep(.35,.9,w));c=mix(vec3(.43,.40,.345),vec3(.125,.150,.125),b)*(.78+.34*A2);
if(ty>5.5&&uB.y>-1.){vec2 f=vec2(fract(uB.x),uB.y),z=fwidth(uB)*.7;float v=ty>10.5?arc(f,.36,.06,.66,.26,z):arc(f,.24,.16,.58,.20,z),e=ty>10.5?0.:arc(f,.34,.08,.60,.27,z);c=mix(c,vec3(.44,.41,.355),e*.85);c=mix(c,vec3(.040,.046,.052),v*.95);}}
diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=fe;');mat(s,cube);brume(s,300000,60)};
 const o=new Mesh(g,m);o.renderOrder=6;G.add(o);return G}
