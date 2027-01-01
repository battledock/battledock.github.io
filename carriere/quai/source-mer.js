// Mer du port : vagues d'un vrai spectre, trois echelles, ciel vivant reflete, soleil casse en eclats.
import {DataArrayTexture,RGBAFormat,UnsignedByteType,LinearFilter,LinearMipmapLinearFilter,RepeatWrapping,ShaderMaterial,BufferGeometry,BufferAttribute,Mesh,Vector3,Vector2,Color} from 'three';
const KS=4.627578119180662,NIV=-1.25;
export const MERS={calme:{a:[.010,.022,.0016],prof:[.010,.040,.046],clair:[.05,.17,.15],ecume:0,voir:.0,bord:.45,vit:.8},
 clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.20,.15],ecume:.0,voir:0,bord:.3,vit:.28},
 mistral:{a:[.070,.20,.0070],prof:[.005,.026,.050],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},
 calanque:{a:[.018,.03,.0022],prof:[.006,.080,.100],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}};
const VA=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${KS.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;
export async function creerMer(url,sol,ciel,nom='clapot'){
 const im=await new Promise((o,k)=>{const i=new Image;i.onload=()=>o(i);i.onerror=k;i.src=url}),n=256,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const V=new Uint8Array(n*n*4*24);for(let i=0;i<24;i++)V.set(x.getImageData(i%6*n,(i/6|0)*n,n,n).data,i*n*n*4);
 const W=new DataArrayTexture(V,n,n,24);W.format=RGBAFormat;W.type=UnsignedByteType;W.magFilter=LinearFilter;W.minFilter=LinearMipmapLinearFilter;W.generateMipmaps=true;W.wrapS=W.wrapT=RepeatWrapping;W.anisotropy=2;W.needsUpdate=true;
 // grille serree pres du quai, tres lache au loin
 const NX=150,NZ=130,P=[],I=[];for(let j=0;j<=NZ;j++)for(let i=0;i<=NX;i++){const u=i/NX*2-1,v=j/NZ;P.push(Math.sign(u)*(Math.abs(u)*34+Math.pow(Math.abs(u),5)*2400),0,-.02-v*42-Math.pow(v,5)*2600)}for(let j=0;j<NZ;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+NX+1;I.push(a,a+1,b,b,a+1,b+1)}const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(P),3));g.setIndex(I);
 const m=new ShaderMaterial({uniforms:{W:{value:W},t:{value:0},vit:{value:1},am:{value:new Vector3()},ca:ciel.dome.uniforms.a,cb:ciel.dome.uniforms.b,cf:ciel.dome.uniforms.f,sol:{value:sol},prof:{value:new Color()},clair:{value:new Color()},ecume:{value:0},voir:{value:0},bord:{value:1}},
 vertexShader:`${VA}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${NIV.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:`precision highp sampler2DArray;${VA}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;
vec3 ci(vec3 v){float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,max(.02,sqrt(e/1.5707963)));return mix(texture2D(ca,u),texture2D(cb,u),cf).rgb;}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;vec2 p=w.xz;
 vec3 a=va(p,14.,am.x,1.,0.,0.),b=va(p,61.,am.y,.83,.557,.37),c=D<45.?va(p,3.9,am.z,.6,-.8,.61)*exp(-D*.05):vec3(0.);
 // une vague plus petite qu'un point de l'ecran n'est plus dessinee : elle rend seulement le reflet plus doux. C'est ce qui evite le scintillement
 float fw=max(length(dFdx(p)),length(dFdy(p)));vec3 wi=exp(-pow(vec3(fw)/vec3(1.15,5.,.34),vec3(2.)));
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;vec3 vv=${(KS*KS).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
 vec3 N=normalize(vec3(-S.x,1.,-S.y));float nv=max(dot(N,V),.012);N=normalize(N+V*max(0.,.02-dot(N,V)));
 float F=.02+.98*pow(1.-nv,5.*exp(-2.2*al))/(1.+14.*pow(al,1.5));
 // reflet : deux lectures etalees, comme une surface qui tremble
 vec3 R=reflect(-V,N);R.y=abs(R.y)+al*.35;R=normalize(R);float e0=asin(clamp(R.y,0.,1.)),az=atan(R.x,-R.z)/6.2831853+.5;vec2 u1=vec2(az,max(.02,sqrt((e0+al*.18)/1.5707963))),u2=vec2(az+al*.03,max(.02,sqrt(min(1.5707963,e0+al*1.25)/1.5707963)));vec3 r=mix(texture2D(ca,u1),texture2D(cb,u1),cf).rgb*.58+mix(texture2D(ca,u2),texture2D(cb,u2),cf).rgb*.42;
 // soleil : la pente exacte de pres, la statistique des vagues au loin
 vec3 H=normalize(V+sol);float nh=max(dot(N,H),0.),a2=max(al*al,.0030),q=nh*nh*(a2-1.)+1.;float G=a2/(3.1416*q*q);float fh=.02+.98*pow(1.-max(dot(V,H),0.),5.);vec3 so=vec3(1.,.52,.20)*2.6*min(G*fh/(4.*nv+.16),5.);
 // corps de l'eau : sombre en profondeur, verte et lumineuse dans les cretes traversees par le soleil
 float h=a.z+b.z,cr=clamp(.5+h/(2.6*(am.x+am.y)),0.,1.),dos=pow(max(dot(-V,normalize(vec3(sol.x,.0,sol.z)))*.5+.5,0.),2.);vec3 co=mix(prof,clair,cr*cr*(.16+.5*dos)*smoothstep(.0,.10,max(.034,am.x+am.y*.4))+.05);float ba=smoothstep(-7.,-.2,w.z);
 if(voir>.01){float pr=mix(1.4,7.5,smoothstep(0.,-16.,w.z))+ .5*sin(p.x*.35)*cos(p.y*.5);vec3 rf=refract(-V,N,.75);vec2 f=p+rf.xz/max(.25,-rf.y)*pr;vec3 z=texture(W,vec3(f*.021,3.)).xyz,z2=texture(W,vec3(f*.085+.3,9.)).xyz;float ro=smoothstep(.44,.60,z.z+.35*(z2.z-.5));vec3 fo=mix(vec3(.40,.37,.27),vec3(.07,.085,.055),ro)*(.75+.6*z2.z);vec3 k1=texture(W,vec3(f*.16+t*.010,mod(floor(t*5.),24.))).xyz,k2=texture(W,vec3(f*.19-t*.012,mod(floor(t*5.)+7.,24.))).xyz;float cau=pow(1.-abs(k1.z-k2.z)*2.2,9.);fo*=.62+1.5*cau*exp(-pr*.16);vec3 ab=exp(-pr*(1.+1./max(.3,-rf.y))*vec3(.34,.060,.072));co=mix(co,fo*ab*.85+clair*.30*(1.-ab),voir);}
 vec3 col=co*(1.-F)*1.15+r*F+so;
 // moutons et lisere d'ecume contre la pierre
 if(ecume>0.||w.z>-1.6){vec3 e1=texture(W,vec3(p*.11+t*.006,5.)).xyz,e2=texture(W,vec3(p*.43-t*.01,14.)).xyz;float mo=e1.z*.55+e2.z*.45;
 if(ecume>0.){float cs=(a.z/am.x*.55+b.z/am.y*.6)+ (e2.z-.5)*3.2+(e1.z-.5)*2.;float m=smoothstep(1.75,2.9,cs);float tr=smoothstep(.55,.72,mo)*smoothstep(.6,2.2,cs)*.35;col=mix(col,vec3(.86,.80,.74)*.95,clamp(m*.9+tr,0.,1.)*ecume*(1.-.5*per));}
 float lz=-w.z-.05-.16*bord*(.5+.5*sin(t*.5+p.x*.7+2.*sin(p.x*.23)))-h*1.2;float li=smoothstep(.42*bord,.0,lz+ (mo-.5)*1.5*bord);col=mix(col,vec3(.72,.68,.60),li*(.35+.5*step(.5,mo))*min(1.,bord));}col*=mix(1.,.72,ba*.5);
 // fondu dans l'air de l'horizon : pas de ligne dure
 if(D>45.){float dd=D-45.;col=mix(col,ci(normalize(vec3(-V.x,.004,-V.z))),1.-exp(-dd*dd/(380.*380.)));}
 gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`});
 const choix=k=>{const o=MERS[k],u=m.uniforms;u.am.value.set(...o.a);u.prof.value.setRGB(...o.prof);u.clair.value.setRGB(...o.clair);for(const z of['ecume','voir','bord','vit'])u[z].value=o[z]};choix(nom);const mer=new Mesh(g,m);mer.frustumCulled=false;mer.renderOrder=1;return{mer,m,choix}}
