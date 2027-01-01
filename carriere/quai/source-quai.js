// Petit quai, couche 1 : le sol seul. Tout est en metres ; z=0 au bord de l'eau, le joueur arrive par z=28.
import {WebGLRenderer,Scene,PerspectiveCamera,Mesh,PlaneGeometry,BufferGeometry,BufferAttribute,SphereGeometry,MeshStandardMaterial,ShaderMaterial,MeshBasicMaterial,DirectionalLight,Color,Vector3,TextureLoader,SRGBColorSpace,NoColorSpace,MirroredRepeatWrapping,RepeatWrapping,PMREMGenerator,AgXToneMapping,BackSide,FogExp2} from 'three';
const q=new URLSearchParams(location.search),$=i=>document.getElementById(i),toile=$('vue');
const gl=new WebGLRenderer({canvas:toile,antialias:true,powerPreference:'high-performance'});gl.toneMapping=AgXToneMapping;gl.toneMappingExposure=1.42;
const sc=new Scene(),cam=new PerspectiveCamera(62,1,.05,900),SOL=new Vector3(-.62,.30,-.72).normalize();
// ciel de fin de journee : sert a eclairer et a se refleter dans les flaques
const ciel=new ShaderMaterial({side:BackSide,depthWrite:false,uniforms:{s:{value:SOL}},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
fragmentShader:`varying vec3 d;uniform vec3 s;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,t=0.;for(int i=0;i<6;i++){t+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return t;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),c=max(dot(v,s),0.);vec3 k=mix(vec3(1.02,.66,.40),vec3(.30,.43,.66),smoothstep(0.,.42,y));k=mix(k,vec3(.13,.22,.42),smoothstep(.35,1.,y));k+=vec3(1.,.52,.20)*(pow(c,6.)*.55+pow(c,60.)*1.3);
vec2 p=v.xz/(y+.12);float m=fb(p*.9+vec2(2.,7.)),w=smoothstep(.46,.78,m)*smoothstep(.02,.16,y),o=fb(p*.9+vec2(2.,7.)+s.xz*.16);k=mix(k,mix(vec3(.38,.34,.40),vec3(1.5,1.0,.68),smoothstep(.16,-.10,o-m+.03))*(.75+.6*pow(c,3.)),w*.82);k+=vec3(40.,26.,13.)*smoothstep(.9994,.9998,c);if(v.y<0.)k=mix(vec3(1.02,.66,.40),vec3(.30,.27,.24),smoothstep(0.,-.12,v.y));gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const voute=new Mesh(new SphereGeometry(500,48,24),ciel);voute.frustumCulled=false;voute.renderOrder=-1;sc.add(voute);
{const e=new Scene();const m=new Mesh(voute.geometry,ciel);e.add(m);const a=gl.toneMapping;gl.toneMapping=0;sc.environment=new PMREMGenerator(gl).fromScene(e,0,.1,900,{size:512}).texture;gl.toneMapping=a;e.remove(m)}sc.environmentIntensity=.62;
const so=new DirectionalLight('#ffd3a4',4.6);so.position.copy(SOL).multiplyScalar(50);sc.add(so,so.target);sc.fog=new FogExp2('#caa081',.0052);sc.fog.color.setRGB(.66,.55,.435);
const ch=new TextureLoader(),T=(n,c,w)=>new Promise((o,k)=>ch.load('quai/'+n+'.webp?v=3',t=>{t.colorSpace=c?SRGBColorSpace:NoColorSpace;t.wrapS=t.wrapT=w;t.anisotropy=Math.min(8,gl.capabilities.getMaxAnisotropy());o(t)},0,k));
async function sol(){const[a,r,m,gb,gc]=await Promise.all([T('sol',1,MirroredRepeatWrapping),T('relief',0,MirroredRepeatWrapping),T('masque',0,MirroredRepeatWrapping),T('grain_b',0,RepeatWrapping),T('grain_c',0,RepeatWrapping)]);
const g=new PlaneGeometry(200,120);g.rotateX(-Math.PI/2);g.translate(0,0,60);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+20)/40,1-p.getZ(i)/33);
const M=new MeshStandardMaterial({map:a,roughness:.9,metalness:0});M.onBeforeCompile=s=>{Object.assign(s.uniforms,{tR:{value:r},tM:{value:m},tB:{value:gb},tC:{value:gc},tps:temps});
s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=position;');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 wP;uniform sampler2D tR,tM,tB,tC;uniform float tps;float eau_,hum_,rg_;vec3 nW;
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// deux tirages tournes du meme grain : aucune repetition visible
vec3 gr(sampler2D t,vec2 p,float k){vec3 a=texture2D(t,p).rgb;vec2 q=mat2(.8,.6,-.6,.8)*p*.83+.37;vec3 b=texture2D(t,q).rgb;vec2 v=mat2(.8,-.6,.6,.8)*vec2(b.b-.5,.5-b.g);b.b=.5+v.x;b.g=.5-v.y;return mix(a,b,k);}`)
.replace('#include <map_fragment>',`#include <map_fragment>
{vec2 w=wP.xz;float D=length(vViewPosition);vec4 R=texture2D(tR,vMapUv),K=texture2D(tM,vMapUv);float k=smoothstep(.3,.7,.5+.5*sin(w.x*.9+1.7*sin(w.y*.63))*cos(w.y*.77));vec2 gu=w/1.1;gu.y=-gu.y;vec3 B=gr(tB,gu,k),C=gr(tC,gu*.8,k),G=mix(B,C,K.b);
float pres=exp(-D*.055);vec3 c=diffuseColor.rgb;c*=mix(1.,mix(.42+1.16*G.r,.5+1.*G.r,K.b),mix(.35,1.,pres));
// les miroirs hors du quai restent neutres
float gros=texture2D(tC,w*.043).r;c*=.80+.40*gros;
float mi=(G.r-.5)*.16;eau_=smoothstep(.49,.545,R.r+mi*.45);hum_=smoothstep(.20,.50,R.r+mi);float pl=1.-eau_;
c*=mix(1.,mix(.44,.58,K.b),hum_);c=mix(c,c*vec3(.55,.60,.62),eau_);
rg_=mix(.93,.80,K.b)-K.g*.34+(.5-G.r)*.25;rg_=mix(rg_,.36+.2*(.5-G.r),hum_);rg_=mix(rg_,.045,eau_);rg_=clamp(rg_,.045,1.);
vec2 n=R.gb*2.-1.;n=sign(n)*n*n*.62*(1.-eau_);vec2 d=(G.gb-.5)*2.*mix(1.25,.85,K.b)*mix(.25,1.,pres)*(1.-hum_*.45)*pl;vec2 on=vec2(sin(w.x*9.+w.y*5.+tps*1.3)+sin(w.x*-6.+w.y*11.+tps*1.7),cos(w.x*7.-w.y*8.+tps*1.5)+sin(w.x*12.+w.y*3.+tps*1.1))*.0035*eau_;
nW=normalize(vec3(n.y+d.y+on.x,1.,n.x+d.x+on.y));
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`)
.replace('#include <roughnessmap_fragment>','float roughnessFactor=rg_;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(nW,0.)).xyz);')
};sc.add(new Mesh(g,M));
// nez du quai : arrete adoucie puis mur qui descend
const mur=[],ix=[],uv=[],pr=[[.0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-1.6]];for(let i=0;i<=1;i++)for(const[z,y]of pr){mur.push(i?100:-100,y,z);uv.push(((i?100:-100)+20)/40,1-Math.min(1.1,.02-y*.5)/33)}const n=pr.length;for(let j=0;j<n-1;j++)ix.push(j,j+1,n+j,n+j,j+1,n+j+1);const e=new BufferGeometry();e.setAttribute('position',new BufferAttribute(new Float32Array(mur),3));e.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2));e.setIndex(ix);e.computeVertexNormals();sc.add(new Mesh(e,new MeshStandardMaterial({map:a,roughness:.85,side:2,color:'#ffffff'})));
// fond provisoire a la place de la mer
const f=new Mesh(new PlaneGeometry(900,400),new MeshStandardMaterial({color:'#1b2f35',roughness:.16}));f.rotation.x=-Math.PI/2;f.position.set(0,-1.5,-200);sc.add(f)}
// deplacement : pouce gauche pour marcher, pouce droit pour regarder
const temps={value:0},J={x:0,z:28,a:0,b:-.16,vx:0,vz:0},D={};let pas=0;
const base=$('manche'),bt=$('bout');function po(e,t){D[e.pointerId]=t}
toile.addEventListener('pointerdown',e=>{toile.setPointerCapture(e.pointerId);const g=e.clientX<innerWidth*.5&&!Object.values(D).some(d=>d.g);po(e,{g,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY});if(g){base.style.left=e.clientX-58+'px';base.style.top=e.clientY-58+'px';base.classList.add('on')}$('mot').classList.remove('on')});
toile.addEventListener('pointermove',e=>{const d=D[e.pointerId];if(!d)return;if(!d.g){J.a-=(e.clientX-d.x)*.0052;J.b=Math.max(-1.35,Math.min(.55,J.b-(e.clientY-d.y)*.0045))}d.x=e.clientX;d.y=e.clientY;if(d.g){let x=d.x-d.x0,y=d.y-d.y0,l=Math.hypot(x,y),m=Math.min(1,46/(l||1));bt.style.transform=`translate(${x*m}px,${y*m}px)`}});
const fin=e=>{const d=D[e.pointerId];if(d&&d.g){base.classList.remove('on');bt.style.transform=''}delete D[e.pointerId]};toile.addEventListener('pointerup',fin);toile.addEventListener('pointercancel',fin);
let qual=Math.min(2,devicePixelRatio||1);function taille(){gl.setPixelRatio(qual);gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerHeight>innerWidth?66:52;cam.updateProjectionMatrix()}addEventListener('resize',taille);taille();
function pose(dt){let mx=0,mz=0;for(const d of Object.values(D))if(d.g){const x=d.x-d.x0,y=d.y-d.y0,l=Math.hypot(x,y);if(l>6){const k=Math.min(1,(l-6)/40)/l;mx=x*k;mz=y*k}}const c=Math.cos(J.a),s=Math.sin(J.a),v=3.1,tx=(mx*c+mz*s)*v,tz=(-mx*s+mz*c)*v,k=1-Math.exp(-dt*9);J.vx+=(tx-J.vx)*k;J.vz+=(tz-J.vz)*k;J.x=Math.max(-19.5,Math.min(19.5,J.x+J.vx*dt));J.z=Math.max(.45,Math.min(32.5,J.z+J.vz*dt));const vi=Math.hypot(J.vx,J.vz);pas+=vi*dt*4.3;cam.position.set(J.x,1.66+Math.sin(pas*2)*.012*Math.min(1,vi),J.z);cam.rotation.set(J.b,J.a,0,'YXZ')}
let av=0,im=0,tt=0,lent=0;function boucle(t){const dt=Math.min(.05,(t-av)/1000||0);av=t;temps.value+=dt;pose(dt);gl.render(sc,cam);im++;tt+=dt;if(tt>1){const f=im/tt;$('ips').textContent=Math.round(f)+' images/s';lent=f<40?lent+1:0;if(lent>2&&qual>1){qual=Math.max(1,qual-.25);lent=0;taille()}im=tt=0}if(!arret)requestAnimationFrame(boucle)}
let arret=0;sol().then(()=>{pose(0);gl.render(sc,cam);$('mot').classList.add('on');setTimeout(()=>$('mot').classList.remove('on'),4200);document.body.classList.add('pret');window.__pret=1;requestAnimationFrame(boucle)}).catch(e=>{console.error(e);$('mot').textContent='Le sol ne se charge pas. Vérifie ta connexion et recharge la page.';$('mot').classList.add('on')});
window.__q={J,voir(x,z,a,b){arret=1;Object.assign(J,{x,z,a,b,vx:0,vz:0});pose(0);gl.render(sc,cam)},info:gl.info,reprend(){arret=0;requestAnimationFrame(boucle)}};
