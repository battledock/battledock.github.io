// Petit quai, couche 1 : le sol seul. Tout est en metres ; z=0 au bord de l'eau, le joueur arrive par z=28.
import {creerCiel} from './ciel.js';
import {creerMer,MERS} from './mer.js';
import {creerBateau,leger,mat} from './bateau.js';
import {creerFond} from './fond.js';
import {creerCloture} from './cloture.js';
import {creerRoute} from './route.js';
import {creerPins} from './pins.js';
import {creerFacades} from './facades.js';
import {creerColline} from './colline.js';
import {creerBouts} from './bouts.js';
import {tailler} from './elague.js';
import {brancheSon} from './son.js';
import {creerRoro} from './roro.js';
import {creerPostes} from './postes.js';
import {creerPortique} from './portique.js';
import {creerTerminal,DIGUE} from './terminal.js';
import {Group,WebGLRenderer,Scene,PerspectiveCamera,Mesh,PlaneGeometry,BufferGeometry,BufferAttribute,SphereGeometry,MeshStandardMaterial,ShaderMaterial,MeshBasicMaterial,DirectionalLight,Color,Vector3,TextureLoader,SRGBColorSpace,NoColorSpace,MirroredRepeatWrapping,RepeatWrapping,PMREMGenerator,AgXToneMapping,DataUtils,BackSide,FogExp2,PCFShadowMap,Matrix4} from 'three';
const q=new URLSearchParams(location.search),$=i=>document.getElementById(i),toile=$('vue');
const gl=new WebGLRenderer({canvas:toile,antialias:true,powerPreference:'high-performance'});gl.toneMapping=AgXToneMapping;gl.toneMappingExposure=1.42;
const sc=new Scene(),cam=new PerspectiveCamera(62,1,.05,900),SOL=new Vector3(-.40,.150,-.90).normalize();
const so=new DirectionalLight('#ffb878',4.4);so.position.copy(SOL).multiplyScalar(50);sc.add(so,so.target);sc.environmentIntensity=.8;sc.fog=new FogExp2('#caa081',.0052);sc.fog.color.setRGB(.66,.55,.435);
const ch=new TextureLoader(),T=(n,c,w)=>new Promise((o,k)=>ch.load('quai/'+n+'.webp?v=3',t=>{t.colorSpace=c?SRGBColorSpace:NoColorSpace;t.wrapS=t.wrapT=w;t.anisotropy=Math.min(n==='sol'?8:n[0]==='g'?2:4,gl.capabilities.getMaxAnisotropy());o(t)},0,k));
const irr={value:new Vector3(.5,.5,.5)};let ciel=null,mer=null;async function leCiel(){ciel=await creerCiel(gl,SOL,'quai/nuages.webp?v=1');sc.add(ciel.voute);let t=performance.now(),nb=0;for(;;){const f=ciel.carreau();if(f)break;if(++nb%6===0||performance.now()-t>24){await new Promise(r=>requestAnimationFrame(r));t=performance.now()}}ambiance();mer=await creerMer('quai/vagues.webp?v=1',SOL,ciel,MERS[q.get('mer')]?q.get('mer'):'clapot');sc.add(mer.mer);await leBateau()}
// le navire : ombre portee calculee une seule fois, ciel cache au pied de la coque, reflet dans l'eau et les flaques
let bat=null;const uBat={value:0};async function leBateau(){// ciel recu dans six directions (droite, gauche, haut, bas, vers le quai, vers le large)
 const cu=[0,1,2,3,4,5].map(()=>new Vector3()),bu=new Uint16Array(2560*4),nn=16;for(let i=0;i<nn;i++){const v=(i+.5)/nn,el=v*v*Math.PI/2,dw=Math.cos(el)*v*Math.PI/nn*2*Math.PI/160;gl.readRenderTargetPixels(ciel.cible,0,Math.floor(v*896),2560,1,bu);for(let x=0;x<2560;x+=16){const az=(x/2560-.5)*2*Math.PI,d=[Math.sin(az)*Math.cos(el),0,Math.sin(el),0,-Math.cos(az)*Math.cos(el),0],co=[0,1,2].map(k=>DataUtils.fromHalfFloat(bu[x*4+k])*dw);d[1]=-d[0];d[5]=-d[4];for(let k=0;k<6;k++)if(d[k]>0){cu[k].x+=co[0]*d[k];cu[k].y+=co[1]*d[k];cu[k].z+=co[2]*d[k]}}}
 const sb=new Vector3(.17,.135,.105);for(const k of[0,1,4,5])cu[k].addScaledVector(sb,Math.PI/2);cu[3].addScaledVector(sb,Math.PI);for(const c of cu)c.multiplyScalar(1.02);
 bat=await creerBateau(gl,SOL,{coque:q.get('coque'),cube:cu});
 gl.shadowMap.enabled=true;gl.shadowMap.type=PCFShadowMap;gl.shadowMap.autoUpdate=false;gl.shadowMap.needsUpdate=true;
 const ce=new Vector3(24,3,0);so.target.position.copy(ce);so.position.copy(ce).addScaledVector(SOL,140);so.updateMatrixWorld();so.target.updateMatrixWorld();const V=new Matrix4().lookAt(so.position,ce,new Vector3(0,1,0)).setPosition(so.position).invert(),mi=new Vector3(1e9,1e9,1e9),ma=mi.clone().negate(),p=new Vector3();for(const a of[[-13,75,-1.5,22,-18,1],[GAU?-64:-24,46,0,5,0,35]])for(let i=0;i<8;i++){p.set(a[i&1],a[2+(i>>1&1)],a[4+(i>>2)]).applyMatrix4(V);mi.min(p);ma.max(p)}
 const c=so.shadow.camera;c.left=mi.x;c.right=ma.x;c.bottom=mi.y;c.top=ma.y;c.near=-ma.z-5;c.far=-mi.z+5;c.updateProjectionMatrix();so.shadow.mapSize.set(2048,1024);so.shadow.bias=-.0006;so.shadow.normalBias=.05;so.shadow.radius=2.2;so.castShadow=true;
 sc.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial)o.receiveShadow=true});
 // ambiance du navire : le ciel au-dessus, le beton dessous
 const e=new Scene(),d=new ShaderMaterial({side:BackSide,depthWrite:false,vertexShader:ciel.dome.vertexShader,fragmentShader:ciel.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:ciel.carte},b:{value:ciel.carte},f:{value:1},s:{value:SOL}}}),dm=new Mesh(ciel.voute.geometry,d);e.add(dm);const bas=new Mesh(new PlaneGeometry(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new MeshBasicMaterial({color:new Color().setRGB(.17,.135,.105)}));e.add(bas);
 const a=gl.toneMapping;gl.toneMapping=0;const pm=new PMREMGenerator(gl),t1=pm.fromScene(e,0,.1,900,{size:128}).texture;bat.vitres.material.envMap=t1;bat.vitres.material.envMapIntensity=1.25;
 sc.add(bat.G);uBat.value=1;if(mer){mer.m.uniforms.bat.value=1}gl.toneMapping=a;pm.dispose();{const gb=await T('grain_b',0,RepeatWrapping);const fo=q.get('fond')||'g';if(fo>'f')arr.add(await creerColline({mat,cube:cu,brume,grain:gb}));else arr.add(await creerFond(fo==='b'?'b':'a',{leger,cube:cu,pieces:bat.pieces.material,brume,grain:gb,sansCloture:fo>'b',sansRoute:fo>'c',sansPins:fo>'d',sansVille:fo>'e'}));if(fo>'e')arr.add(await creerFacades({mat,cube:cu,brume,grain:gb}));if(fo>'d')arr.add(await creerPins({mat,leger,cube:cu,brume,grain:gb,temps}));if(fo>'c')arr.add(await creerRoute({leger,cube:cu,brume,usure:bat.cq,grain:gb}));if(fo>'b')arr.add(await creerCloture({leger,cube:cu,usure:bat.cq,grain:gb}));sc.add(arr);arr.add(await creerBouts({mat,cube:cu,brume,grain:gb}));if(GAU){coin=await creerTerminal({mat,cube:cu,brume,grain:gb,temps,pile:bat.pile});sc.add(coin);if(!q.has('sans')){droite=await creerPortique({mat,cube:cu,temps,pile:bat.pile,outils:coin.userData.outils});sc.add(droite);postes=creerPostes({D:droite.userData.man.userData.D,mat,cube:cu,J,cam});sc.add(postes.G)}if(q.has('roro'))sc.add(await creerRoro(q.get('roro'),{mat,cube:cu,outils:coin.userData.outils}));if(mer){mer.m.uniforms.gau.value=1;mer.m.uniforms.dig.value.forEach((v,i)=>v.set(...DIGUE[i]))}}gl.shadowMap.needsUpdate=true}}
function ambiance(){const e=new Scene(),d=new ShaderMaterial({side:BackSide,depthWrite:false,vertexShader:ciel.dome.vertexShader,fragmentShader:ciel.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:SOL}}});d.defines={SANS_SOLEIL:1};d.uniforms.a.value=d.uniforms.b.value=ciel.carte;const m=new Mesh(ciel.voute.geometry,d);e.add(m);const a=gl.toneMapping;gl.toneMapping=0;const p=new PMREMGenerator(gl),r=p.fromScene(e,0,.1,900,{size:512});gl.toneMapping=a;sc.environment=r.texture;p.dispose();
// lumiere moyenne du ciel recue par un sol plat
const E=new Vector3(),b=new Uint16Array(2560*4),n=10;for(let i=0;i<n;i++){const v=(i+.5)/n,el=v*v*Math.PI/2,w=Math.sin(el)*Math.cos(el)*v*Math.PI/n*2*Math.PI/160;gl.readRenderTargetPixels(ciel.cible,0,Math.floor(v*896),2560,1,b);for(let x=0;x<2560;x+=16){E.x+=DataUtils.fromHalfFloat(b[x*4])*w;E.y+=DataUtils.fromHalfFloat(b[x*4+1])*w;E.z+=DataUtils.fromHalfFloat(b[x*4+2])*w}}irr.value.copy(E).multiplyScalar(sc.environmentIntensity);window.__irr=E}
// le sol file jusqu'a l'horizon et se fond dans la meme brume que la mer : aucune marche au bout du quai
const ca={get value(){return ciel?ciel.dome.uniforms.a.value:null}},cb={get value(){return ciel?ciel.dome.uniforms.b.value:null}},cf={get value(){return ciel?ciel.dome.uniforms.f.value:0}};
const brume=(s,k=42000,d0=25)=>{Object.assign(s.uniforms,{ca,cb,cf});s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D ca,cb;uniform float cf;').replace('#include <tonemapping_fragment>',`{float D=length(vViewPosition)-${d0.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${k.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace('#include <fog_fragment>','')};
const GAU=!q.has('sans');let coin=null,droite=null,postes=null;const FIN=(q.get('fond')||'g')>'c'?33.76:1500;async function sol(){const[a,r,m,gb,gc]=await Promise.all([T('sol',1,MirroredRepeatWrapping),T('relief',0,MirroredRepeatWrapping),T('masque',0,MirroredRepeatWrapping),T('grain_b',0,RepeatWrapping),T('grain_c',0,RepeatWrapping)]);
const g=GAU?new PlaneGeometry(1592,FIN):new PlaneGeometry(3000,FIN);g.rotateX(-Math.PI/2);g.translate(GAU?704:0,0,FIN/2);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)+20)/40,1-p.getZ(i)/33);
const M=new MeshStandardMaterial({map:a,roughness:.9,metalness:0});M.onBeforeCompile=s=>{Object.assign(s.uniforms,{tR:{value:r},tM:{value:m},tB:{value:gb},tC:{value:gc},tps:temps,uIrr:irr,uBat});
s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=position;');
s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 wP;uniform sampler2D tR,tM,tB,tC;uniform float tps;float eau_,hum_,rg_;vec3 nW;
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// deux tirages tournes du meme grain : aucune repetition visible
uniform vec3 uIrr;uniform float uBat;float cache_(vec3 p){float d=p.z+1.2,t=14./(d+.3),c=1./sqrt(1.+t*t);return 1.-uBat*.42*(1.-c)*smoothstep(-16.,4.,p.x);}vec3 gr(sampler2D t,vec2 p,vec2 gx,vec2 gy,float k){vec3 a=textureGrad(t,p,gx,gy).rgb;if(k<.01)return a;mat2 m=mat2(.8,.6,-.6,.8)*.83;vec2 q=m*p+.37;vec3 b=textureGrad(t,q,m*gx,m*gy).rgb;vec2 v=mat2(.8,-.6,.6,.8)*vec2(b.b-.5,.5-b.g);b.b=.5+v.x;b.g=.5-v.y;return mix(a,b,k);}`)
.replace('#include <map_fragment>',`#include <map_fragment>
{vec2 w=wP.xz;float D=length(vViewPosition);vec4 R=texture2D(tR,vMapUv),K=texture2D(tM,vMapUv);float KB=K.b;float k=smoothstep(.3,.7,.5+.5*sin(w.x*.9+1.7*sin(w.y*.63))*cos(w.y*.77));vec2 gu=w/1.1;gu.y=-gu.y;k*=1.-smoothstep(9.,13.,D);vec2 gx=dFdx(gu),gy=dFdy(gu);vec3 B=vec3(.5),C=vec3(.5),G;float pG=1.-smoothstep(20.,30.,D);if(pG>0.){if(KB<.97)B=gr(tB,gu,gx,gy,k);if(KB>.03)C=gr(tC,gu*.8,gx*.8,gy*.8,k);}G=mix(vec3(.5),mix(B,C,KB),pG);
float pres=exp(-D*.055);vec3 c=diffuseColor.rgb;c*=mix(1.,mix(.42+1.16*G.r,.5+1.*G.r,K.b),mix(.35,1.,pres));
// les miroirs hors du quai restent neutres
float gros=texture2D(tC,w*.043).r;c*=.80+.40*gros;
float mi=(G.r-.5)*.16;eau_=smoothstep(.49,.545,R.r+mi*.45);hum_=smoothstep(.20,.50,R.r+mi);float pl=1.-eau_;
c*=mix(1.,mix(.44,.58,K.b),hum_);c=mix(c,c*vec3(.55,.60,.62),eau_);
rg_=mix(.93,.80,K.b)-K.g*.34+(.5-G.r)*.25;rg_=mix(rg_,.36+.2*(.5-G.r),hum_);rg_=mix(rg_,.045,eau_);rg_=clamp(rg_,.045,1.);
vec2 n=R.gb*2.-1.;n=sign(n)*n*n*.62*(1.-eau_);vec2 d=(G.gb-.5)*2.*mix(1.25,.85,K.b)*mix(.25,1.,pres)*(1.-hum_*.45)*pl;vec2 on=vec2(sin(w.x*9.+w.y*5.+tps*1.3)+sin(w.x*-6.+w.y*11.+tps*1.7),cos(w.x*7.-w.y*8.+tps*1.5)+sin(w.x*12.+w.y*3.+tps*1.1))*.0035*eau_;
nW=normalize(vec3(n.y+d.y+on.x,1.,n.x+d.x+on.y));
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`)
.replace('#include <lights_fragment_maps>','float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;').replace('#include <roughnessmap_fragment>','float roughnessFactor=rg_;').replace('#include <normal_fragment_maps>','normal=normalize((viewMatrix*vec4(nW,0.)).xyz);')
brume(s)};{const o=new Mesh(g,M);o.renderOrder=7;sc.add(o)}
// nez du quai : arrete adoucie puis mur qui descend
const mur=[],ix=[],uv=[],pr=[[.0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let i=0;i<=1;i++)for(const[z,y]of pr){mur.push(i?1500:(GAU?-92:-1500),y,z);uv.push(((i?1500:(GAU?-92:-1500))+20)/40,1-Math.min(1.1,.02-y*.5)/33)}const n=pr.length;for(let j=0;j<n-1;j++)ix.push(j,j+1,n+j,n+j,j+1,n+j+1);const e=new BufferGeometry();e.setAttribute('position',new BufferAttribute(new Float32Array(mur),3));e.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2));e.setIndex(ix);e.computeVertexNormals();const MM=new MeshStandardMaterial({map:a,roughness:.85,side:2});MM.onBeforeCompile=s=>brume(s);sc.add(new Mesh(e,MM));
}
// deplacement : pouce gauche pour marcher, pouce droit pour regarder
const temps={value:0},J={...(/retour=grue/.test(location.search)?{x:15.6,z:8.6,a:-1.5,b:.03}:/retour=saisie/.test(location.search)?{x:-16.4,z:16.2,a:1.5,b:.02}:/retour=twists/.test(location.search)?{x:15.6,z:14.6,a:-1.5,b:.03}:/retour=/.test(location.search)?{x:-16.4,z:12.4,a:1.5,b:.02}:{x:0,z:28,a:0,b:-.16}),vx:0,vz:0},D={};let pas=0;
const base=$('manche'),bt=$('bout');function po(e,t){D[e.pointerId]=t}
toile.addEventListener('pointerdown',e=>{toile.setPointerCapture(e.pointerId);const g=e.clientX<innerWidth*.5&&!Object.values(D).some(d=>d.g);po(e,{g,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY});if(g){base.style.left=e.clientX-58+'px';base.style.top=e.clientY-58+'px';base.classList.add('on')}$('mot').classList.remove('on')});
toile.addEventListener('pointermove',e=>{const d=D[e.pointerId];if(!d)return;if(!d.g){J.a-=(e.clientX-d.x)*.0052;J.b=Math.max(-1.35,Math.min(.55,J.b-(e.clientY-d.y)*.0045))}d.x=e.clientX;d.y=e.clientY;if(d.g){let x=d.x-d.x0,y=d.y-d.y0,l=Math.hypot(x,y),m=Math.min(1,46/(l||1));bt.style.transform=`translate(${x*m}px,${y*m}px)`}});
const fin=e=>{const d=D[e.pointerId];if(d&&d.g){base.classList.remove('on');bt.style.transform=''}delete D[e.pointerId]};toile.addEventListener('pointerup',fin);toile.addEventListener('pointercancel',fin);
let qual=Math.min(2,devicePixelRatio||1);function taille(){gl.setPixelRatio(qual);gl.setSize(innerWidth,innerHeight,false);cam.aspect=innerWidth/innerHeight;cam.fov=innerHeight>innerWidth?66:52;cam.updateProjectionMatrix()}addEventListener('resize',taille);taille();
// ce qui est entierement dans ton dos n'est pas dessine : la ville quand tu regardes le navire, le navire quand tu regardes la ville
const arr=new Group();function trie(){const vf=cam.fov*Math.PI/360,hx=Math.atan(Math.tan(vf)*cam.aspect),p=Math.abs(J.b)+vf,la=p>1.35?4:Math.atan(Math.tan(hx)/Math.cos(p))+.06;let mi=1,ma=-1;if(la>3)mi=-1,ma=1;else for(let i=0;i<=12;i++){const c=Math.cos(J.a-la+la*i/6);if(c<mi)mi=c;if(c>ma)ma=c}const ville=mi<.01,large=ma>-.01;arr.visible=ville;if(bat)bat.G.visible=large||J.z<4;if(mer)mer.mer.visible=large}
function pose(dt){let mx=0,mz=0;for(const d of Object.values(D))if(d.g){const x=d.x-d.x0,y=d.y-d.y0,l=Math.hypot(x,y);if(l>6){const k=Math.min(1,(l-6)/40)/l;mx=x*k;mz=y*k}}const c=Math.cos(J.a),s=Math.sin(J.a),v=3.1,tx=(mx*c+mz*s)*v,tz=(-mx*s+mz*c)*v,k=1-Math.exp(-dt*9);J.vx+=(tx-J.vx)*k;J.vz+=(tz-J.vz)*k;J.x=Math.max(GAU?-19.9:-19.5,Math.min(19.5,J.x+J.vx*dt));J.z=Math.max(.45,Math.min(32.5,J.z+J.vz*dt));if(bat)for(const x of bat.BO){const dx=J.x-x,dz=J.z-.78,d=Math.hypot(dx,dz)||1e-3;if(d<.72){J.x=x+dx/d*.72;J.z=Math.max(.45,.78+dz/d*.72)}}const vi=Math.hypot(J.vx,J.vz);pas+=vi*dt*4.3;cam.position.set(J.x,1.66+Math.sin(pas*2)*.012*Math.min(1,vi),J.z);cam.rotation.set(J.b,J.a,0,'YXZ');if(window.__pret)trie()}
// nettete : baisse si le telephone peine, remonte par petits pas quand tout va bien, et retient le pas qui n'a pas tenu
let av=0,im=0,tt=0,lent=0,bien=0,lourd=false,attente=5,essai=0,chauffe=3;const QMAX=qual,QMIN=Math.min(1.15,qual);
function regle(f){if(chauffe>0){chauffe--;return}
if(essai>0)essai--;
if(f<53){bien=0;if(++lent>1){lent=0;if(essai>0){attente=Math.min(600,attente*4);essai=0;qual=Math.max(QMIN,qual-.1);taille()}else if(!lourd)lourd=true;else if(qual>QMIN){qual=Math.max(QMIN,qual-.2);taille()}}}
else{lent=0;if(f>=57&&qual<QMAX-.01){if(++bien>=attente){bien=0;essai=5;qual=Math.min(QMAX,qual+.1);taille()}}else bien=0}}
document.addEventListener('visibilitychange',()=>{chauffe=2;lent=bien=im=tt=0});
function boucle(t){const br=(t-av)/1000||0,dt=Math.min(.05,br);av=t;temps.value+=dt;pose(dt);if(coin)coin.userData.vit(temps.value,cam);if(droite)droite.userData.vit(temps.value);if(postes)postes.vit(temps.value,dt);if(mer)mer.m.uniforms.t.value=temps.value;if(ciel){ciel.avance(dt);if(!lourd||(im&1))ciel.carreau()}gl.render(sc,cam);if(br<1){im++;tt+=br}if(tt>1){const f=im/tt;$('ips').textContent=Math.round(f)+' images/s · '+qual.toFixed(1);regle(f);im=tt=0}if(!arret)requestAnimationFrame(boucle)}
let arret=0;Promise.all([sol(),leCiel()]).then(()=>{pose(0);gl.render(sc,cam);if(coin){coin.userData.allege();if(droite)droite.userData.allege();tailler(bat.pieces)}$('mot').classList.add('on');setTimeout(()=>$('mot').classList.remove('on'),4200);document.body.classList.add('pret');window.__pret=1;requestAnimationFrame(boucle)}).catch(e=>{console.error(e);if(window.__panne)return window.__panne();$('mot').textContent='Le sol ne se charge pas. Vérifie ta connexion et recharge la page.';$('mot').classList.add('on')});
const son=brancheSon(J);window.__q={son,man:()=>droite.userData.man,instant(s){if(droite){droite.userData.fige=s;droite.userData.vit(2.5)}},bat:()=>bat,regle(f){regle(f);return[+qual.toFixed(2),lourd,attente]},mer:()=>mer,J,cam,ciel:()=>ciel,sc,so,gl,ambiance,voir(x,z,a,b){arret=1;Object.assign(J,{x,z,a,b,vx:0,vz:0});pose(0);if(coin)coin.userData.vit(2.5,cam);gl.render(sc,cam)},info:gl.info,reprend(){arret=0;requestAnimationFrame(boucle)}};
