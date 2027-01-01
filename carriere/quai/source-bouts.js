// Couche « bouts » : ce qui ferme la ville a gauche et a droite. Viaduc de l'autoroute et grands batiments des docks : la rue ne file plus a l'infini.
import {Group,Mesh,BufferGeometry,BufferAttribute,BoxGeometry,CylinderGeometry,MeshLambertMaterial,TextureLoader,NoColorSpace,MirroredRepeatWrapping,Color} from 'three';
export async function creerBouts({mat,cube,brume,grain}){
 const G=new Group,P=[],N=[],C=[],K=[],I=[],cc=new Color,mu=await new Promise((o,k)=>new TextureLoader().load('quai/mur.webp?v=1',t=>{t.colorSpace=NoColorSpace;t.wrapS=t.wrapT=MirroredRepeatWrapping;o(t)},0,k));
 const aj=(g,co,ty)=>{const o=P.length/3,p=g.attributes.position,n=g.attributes.normal;cc.set(co);for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(cc.r,cc.g,cc.b);K.push(ty)}for(const i of g.index.array)I.push(o+i)};
 const bo=(x0,x1,y0,y1,z0,z1,co,ty)=>{const g=new BoxGeometry(Math.abs(x1-x0),y1-y0,z1-z0);g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);aj(g,co,ty)};
 for(const s of[-1,1]){const X=x=>s*x;
  // les docks : longue facade de pierre et de brique, arcades au pied, six niveaux
  bo(X(112),X(140),0,21,30,118,'#7f6a4c',1);bo(X(111.5),X(112),20.4,21.4,29.6,118,'#8a7c64',0);bo(X(111.6),X(112),4.9,5.3,30,118,'#8a7c64',0);for(let z=30;z<=118;z+=11)bo(X(111.5),X(112),0,21,z-.5,z+.5,'#8a7c64',0);
  bo(X(111.8),X(116),21.4,24.6,58,80,'#7f6a4c',1);bo(X(111.4),X(116.4),24.6,25.3,57.5,80.5,'#8a7c64',0);
  // hangar bas et bouquet d'arbres devant, pour casser la ligne
  bo(X(93.5),X(110),0,8.2,57.5,84,'#6d6a5f',2);bo(X(93.1),X(110.4),8.2,8.7,57.1,84.4,'#4a4d4c',0);
  // viaduc : piles, chevetres, tablier, glissieres, lampadaires
  const xv=86;for(let z=36.5;z<130;z+=18.5){for(const d of[-3.1,3.1]){const g=new CylinderGeometry(.75,.85,8.4,14);g.translate(X(xv+d),4.2,z);aj(g,'#77705f',0)}bo(X(xv-5),X(xv+5),8.3,9.5,z-.9,z+.9,'#77705f',0)}
  bo(X(xv-6),X(xv+6),9.5,11.0,27,135,'#7d7665',0);bo(X(xv-6.3),X(xv-5.9),11,11.9,27,135,'#8a8372',0);bo(X(xv+5.9),X(xv+6.3),11,11.9,27,135,'#8a8372',0);
  for(let z=30;z<135;z+=21){const g=new CylinderGeometry(.07,.12,8,6);g.translate(X(xv-6.1),15.5,z);aj(g,'#3e4648',0);bo(X(xv-6.1),X(xv-3.9),19.3,19.45,z-.06,z+.06,'#3e4648',0);bo(X(xv-4.4),X(xv-3.7),19.2,19.32,z-.14,z+.14,'#ffffff',3)}
 }
 const g=new BufferGeometry;for(const[k,a,n]of[['position',P,3],['normal',N,3],['teinte',C,3],['genre',K,1]])g.setAttribute(k,new BufferAttribute(new Float32Array(a),n));g.setIndex(I);
 const m=new MeshLambertMaterial({map:grain});m.onBeforeCompile=s=>{s.uniforms.mur={value:mu};s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;').replace('#include <begin_vertex>','#include <begin_vertex>\nvT=teinte;vG=genre;wP=position;wN=normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace('#include <map_fragment>',`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace('#include <emissivemap_fragment>','totalEmissiveRadiance+=fe;');mat(s,cube);brume(s,46000,45)};
 const o=new Mesh(g,m);o.renderOrder=4;G.add(o);return G}
