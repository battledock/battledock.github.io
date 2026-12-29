/* La pétanque : le terrain en relief, les boules et le ciel, calculés par la puce graphique en grande dynamique. */
'use strict';
window.Terrain3D=(()=>{
const FS=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define NB 13
uniform vec2 taille;uniform vec3 oeil,av,dr,ht;uniform float foc,lieu,temps,px,nuit;
uniform vec4 bo[NB];uniform vec4 te[NB];uniform float mo[NB];
uniform sampler2D pano,sol,fond;uniform float afond;
const vec3 SOL_=vec3(-.52,.36,.77);
const float CREUX=.028;
float h21(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*bruit(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return v/.94;}
/* le panorama, remis en grande dynamique : les clartés dépassent le blanc */
vec3 ciel(vec3 d,float flou){
 float u=atan(d.x,d.z)/3.2+.5;u=1.-abs(mod(u,2.)-1.);
 float v=1.-clamp(d.y/.7,0.,.999);
 vec3 c=texture2D(pano,vec2(u,v),flou).rgb;c=pow(c,vec3(2.2));
 float l=dot(c,vec3(.3,.6,.1));c*=1.+2.2*smoothstep(.45,.95,l);
 float s=max(dot(d,normalize(SOL_)),0.);c+=vec3(3.,1.9,.8)*pow(s,700.)*4.+vec3(.9,.45,.18)*pow(s,18.)*.35;
 c=mix(c,c*vec3(.07,.09,.22)+c*smoothstep(1.1,2.2,l)*.5,nuit);
 if(nuit>.5&&d.y>.12){vec2 q=vec2(atan(d.x,d.z),d.y)*90.;float a=h21(floor(q));if(a>.965)c+=vec3(.8,.85,1.)*smoothstep(.35,.05,length(fract(q)-.5))*(.6+.4*sin(temps*3.+a*90.));}
 return c;}
float feuilles(vec2 p){if(lieu>.5)return 1.;float f=fbm(p*1.7+vec2(sin(temps*.4)*.05,0.));return 1.-smoothstep(.47,.6,f)*smoothstep(.2,1.6,abs(p.x-.4))*.66;}
float ombreBoules(vec3 p,vec3 S){float o=1.;for(int i=0;i<NB;i++){float r=bo[i].w;if(r<=0.)continue;vec3 v=bo[i].xyz-p;float t=dot(v,S);if(t>0.){float d=length(v-S*t);o*=1.-(1.-smoothstep(r*.7,r*1.35+t*.07,d))*.88;}o*=1.-.6*smoothstep(r*2.,0.,length(v.xz))*smoothstep(r*3.,0.,v.y);}return o;}
vec3 solCouleur(vec3 ro,vec3 rd,float t){
 vec3 p=ro+rd*t,S=normalize(SOL_);
 float pres=1.-smoothstep(3.,8.,t);
 vec2 uv=p.xz/2.;
 /* la carte de relief : on descend dans les creux le long du regard (parallaxe avec occultation) */
 if(pres>0.){
  vec2 pas=rd.xz/max(-rd.y,.18)*CREUX/2./10.*pres;float z=1.,avant=1.,hv=texture2D(sol,uv).a;
  for(int i=0;i<10;i++){if(hv>=z)break;avant=hv-z;uv+=pas;z-=.1;hv=texture2D(sol,uv).a;}
  float ap=hv-z;uv-=pas*clamp(ap/max(ap-avant,.001),0.,1.);}
 float e=1./1024.,flou=-.3;
 vec4 m=texture2D(sol,uv,flou);
 float hx=texture2D(sol,uv+vec2(e*1.5,0.),flou).a-texture2D(sol,uv-vec2(e*1.5,0.),flou).a;
 float hz=texture2D(sol,uv+vec2(0.,e*1.5),flou).a-texture2D(sol,uv-vec2(0.,e*1.5),flou).a;
 vec3 n=normalize(vec3(-hx*3.2,1.,-hz*3.2));
 /* l'ombre propre des cailloux, vers le soleil */
 float ombre=1.;
 if(pres>0.){vec2 vs=S.xz/S.y*CREUX/2.;for(int i=1;i<=5;i++){float k=float(i)/5.;ombre=min(ombre,1.-clamp((texture2D(sol,uv+vs*k*(1.-m.a)).a-(m.a+k*(1.-m.a)))*5.,0.,1.)*.75*pres);}}
 vec3 a=pow(m.rgb,vec3(2.2));
 if(lieu<.5)a=mix(a,vec3(dot(a,vec3(.3,.6,.1)))*vec3(1.12,1.04,.94),.38);
 a*=.72+.56*fbm(p.xz*.8+fbm(p.xz*.55)*2.5);
 float o=feuilles(p.xz)*ombreBoules(p,S);
 vec3 amb=lieu>1.5?vec3(.34,.42,.62):vec3(.27,.23,.40);
 float ao=.55+.45*smoothstep(.15,.6,m.a);
 vec3 c=a*(amb*ao*(.6+.4*n.y)+vec3(3.1,2.1,1.15)*max(dot(n,S),0.)*o*ombre);
 c+=vec3(1.,.7,.4)*pow(max(dot(reflect(rd,n),S),0.),14.)*.12*o*ombre;
 if(abs(p.x)>2.12||p.z>13.6||p.z<-6.){c*=vec3(.6,.55,.6);if(lieu>.5&&lieu<1.5&&p.x>3.4){vec3 r=reflect(rd,normalize(vec3(sin(p.x*3.+temps)*.05,1.,sin(p.z*4.-temps)*.05)));c=ciel(r,0.)*vec3(.35,.5,.65);}}
 /* la nocturne : les projecteurs sur le terrain */
 c=mix(c,c*vec3(.55,.66,1.)*(.35+.85*exp(-dot((p.xz-vec2(0.,6.5))*vec2(.42,.17),(p.xz-vec2(0.,6.5))*vec2(.42,.17)))),nuit);
 float rc=abs(length(p.xz)-.3);c=mix(c,vec3(1.6,1.35,1.),smoothstep(.016,.007,rc)*.85);
 vec3 brume=lieu>1.5?vec3(.85,.74,.52):(lieu>.5?vec3(.42,.24,.30):vec3(.66,.36,.25));return mix(c,brume,smoothstep(14.,60.,t)*.75);}
float boite(vec3 ro,vec3 rd,vec3 a,vec3 b,out vec3 n){vec3 m=1./rd,t1=(a-ro)*m,t2=(b-ro)*m,lo=min(t1,t2),hi=max(t1,t2);float tn=max(max(lo.x,lo.y),lo.z),tf=min(min(hi.x,hi.y),hi.z);if(tn>tf||tn<0.)return 1e5;n=-sign(rd)*step(lo.yzx,lo.xyz)*step(lo.zxy,lo.xyz);return tn;}
/* le bois des bordures : veines, nœuds, arêtes usées */
vec3 bois(vec3 p,vec3 n,float h){
 /* le Mondial : bordures laquées bleu nuit et liseré d'or */
 if(nuit>.5){float e=smoothstep(.03,.018,h-p.y);vec3 b=mix(vec3(.014,.008,.012),vec3(.95,.62,.14),e);float r=pow(max(dot(n,normalize(vec3(0.,1.,.3))),0.),8.);return b*(.75+.5*max(dot(n,normalize(SOL_)),0.))+vec3(.3,.18,.08)*r;}
 float l=abs(n.x)>.5?p.z:p.x+p.z,w=p.y+p.x*(1.-abs(n.x));
 float v=fbm(vec2(l*1.6,w*55.+fbm(vec2(l*3.,w*9.))*5.));
 vec3 c=mix(vec3(.09,.035,.012),vec3(.36,.17,.06),smoothstep(.25,.75,v));
 c*=1.-.55*smoothstep(.012,0.,abs(fract(l/1.6)-.5)*1.6-.004);
 float arete=smoothstep(.014,0.,h-p.y);c=mix(c,vec3(.55,.33,.15),arete*.6);
 return c*(vec3(.3,.28,.42)+vec3(3.,2.,1.1)*max(dot(n,normalize(SOL_)),0.)*feuilles(p.xz))+vec3(.5,.3,.15)*arete;}
vec3 decor(vec3 ro,vec3 rd,out float td){
 float t=rd.y<0.?-ro.y/rd.y:1e5;vec3 n,nb=vec3(0.);float tb=1e5,u,hb=.11;
 u=boite(ro,rd,vec3(-2.13,0.,-1.),vec3(-2.,.11,13.62),n);if(u<tb){tb=u;nb=n;}
 u=boite(ro,rd,vec3(2.,0.,-1.),vec3(2.13,.11,13.62),n);if(u<tb){tb=u;nb=n;}
 u=boite(ro,rd,vec3(-2.13,0.,13.5),vec3(2.13,.16,13.62),n);if(u<tb){tb=u;nb=n;hb=.16;}
 if(tb<t){td=tb;return bois(ro+rd*tb,nb,hb);}
 td=t;if(t<1e4)return solCouleur(ro,rd,t);return ciel(rd,-.5);}
/* la lumière volumétrique : des rais qui passent entre les feuilles (ou depuis le soleil au large) */
vec3 rais(vec3 ro,vec3 rd,float td){
 vec3 S=normalize(SOL_);float fin=min(td,14.),pas=fin/14.,t=pas*h21(gl_FragCoord.xy),v=0.;
 for(int i=0;i<14;i++){vec3 p=ro+rd*t;vec2 q=p.xz+S.xz*(3.5-p.y)/S.y;
  float trou=lieu<.5?smoothstep(.56,.4,bruit(q*1.25+vec2(temps*.05,0.))*.65+bruit(q*3.1)*.35):smoothstep(.45,.75,bruit(vec2(dot(q,vec2(.83,.56))*1.3,temps*.04)));
  v+=trou*pas*smoothstep(1.,6.,t);t+=pas;}
 float ph=.35+2.2*pow(max(dot(rd,S),0.),3.);
 return (lieu>1.5?vec3(1.,.92,.72):vec3(1.,.68,.34))*v*ph*(lieu<.5?.009:.004);}
float sphere(vec3 ro,vec3 rd,vec4 s){vec3 o=ro-s.xyz;float b=dot(o,rd),c=dot(o,o)-s.w*s.w,h=b*b-c;if(h<0.)return 1e5;float t=-b-sqrt(h);return t>0.?t:1e5;}
/* la boule : acier forgé, stries gravées en creux, grain, éclats, et le reflet de tout ce qui l'entoure */
vec3 boule(vec3 p,vec3 rd,vec4 sp,vec4 id,int k,float mot){
 vec3 n=normalize(p-sp.xyz),S=normalize(SOL_);
 float ca=cos(id.w),sa=sin(id.w);mat3 M=mat3(1.,0.,0.,0.,ca,sa,0.,-sa,ca);
 vec3 m=vec3(n.x,ca*n.y-sa*n.z,sa*n.y+ca*n.z);
 if(sp.w<.075){
  float v=fbm(vec2(m.x*7.+m.z*3.,m.y*26.+fbm(m.xz*5.)*5.));
  vec3 c=id.rgb*(.7+.5*v);c*=1.-.3*step(.8,bruit(m.xy*23.+m.z*11.));
  vec3 r=reflect(rd,n);
  return c*(vec3(.3,.27,.4)+vec3(2.6,1.9,1.1)*max(dot(n,S),0.))+vec3(3.,2.2,1.4)*pow(max(dot(r,S),0.),60.)+ciel(vec3(r.x,abs(r.y),r.z),2.)*.08;}
 /* les gravures : les mêmes motifs que sur les images de la boutique */
 float g=0.,pente=0.,ang=atan(m.z,m.y);
 #define TRAIT(Q,L) {float d=m.x-(Q),w=smoothstep(L,L*.35,abs(d));g=max(g,w);pente+=w*sign(d)*smoothstep(0.,L*.65,abs(d));}
 if(mot<.5){TRAIT(0.,.034) TRAIT(.34,.034) TRAIT(-.34,.034)}
 else if(mot<1.5){TRAIT(0.,.022) TRAIT(.21,.022) TRAIT(-.21,.022) TRAIT(.42,.022) TRAIT(-.42,.022)}
 else if(mot<2.5){TRAIT(.16,.028) TRAIT(.27,.028) TRAIT(-.16,.028) TRAIT(-.27,.028)}
 else if(mot<3.5){TRAIT(.58,.03) TRAIT(-.58,.03) if(abs(m.x)<.55){float u=m.x*4.2,v=ang*2.2282;float d=min(abs(fract(u+v+.5)-.5),abs(fract(u-v+.5)-.5));g=max(g,smoothstep(.13,.04,d)*.85);}}
 else if(mot<4.5){TRAIT(.3,.034) TRAIT(-.3,.034) TRAIT(.38,.018) TRAIT(-.38,.018) float n=ang*18./6.2832;if(abs(m.x)<.1)g=max(g,smoothstep(.065,.035,length(vec2((fract(n+.5)-.5)*.349,m.x))));}
 else if(mot>5.5&&mot<6.5){float o=.13*sin(ang*4.);TRAIT(o,.032) TRAIT(o+.34,.032) TRAIT(o-.34,.032)}
 vec3 bosse=vec3(bruit(m.yz*38.),bruit(m.zx*38.+7.),bruit(m.xy*38.+13.))-.5;
 vec3 grain=vec3(bruit(m.yz*150.),bruit(m.zx*150.+3.),bruit(m.xy*150.+5.))-.5;
 float marteau=step(4.5,mot)*step(mot,5.5);
 vec3 coups=vec3(bruit(m.yz*7.),bruit(m.zx*7.+4.),bruit(m.xy*7.+9.))-.5;
 n=normalize(n+M*(vec3(-pente*.75,0.,0.)+bosse*.07+grain*.045+coups*.75*marteau));
 vec3 r=reflect(rd,n);
 vec3 env;
 if(r.y<0.){float t=-p.y/r.y;vec3 q=p+r*t;env=mix(vec3(.3,.29,.32),pow(texture2D(sol,q.xz/2.,2.).rgb,vec3(2.2)),.45)*(vec3(.5,.4,.45)+vec3(2.,1.4,.8)*ombreBoules(q,S)*feuilles(q.xz));}
 else env=ciel(r,.5)*(1.+.6*smoothstep(.1,.6,r.y));
 for(int i=0;i<NB;i++){if(i==k||bo[i].w<=0.)continue;float t=sphere(p,r,bo[i]);if(t<1e4)env=te[i].rgb*(.35+.5*max(dot(normalize(p+r*t-bo[i].xyz),S),0.));}
 float fr=pow(1.-max(dot(n,-rd),0.),4.);
 if(mot>6.5)id.rgb*=.42+.82*smoothstep(-.35,.35,sin(m.x*52.+fbm(m.yz*2.6+m.x*1.3)*24.+fbm(m.zx*4.)*8.));
 vec3 F=mix(id.rgb*.92,vec3(1.),fr);
 vec3 c=env*F*1.15+id.rgb*(.09+.28*max(dot(n,S),0.));
 float o=feuilles(sp.xz);
 c+=vec3(9.,6.5,3.6)*pow(max(dot(r,S),0.),160.)*o+vec3(1.4,.95,.55)*pow(max(dot(r,S),0.),14.)*o*id.rgb;
 c+=vec3(.7,.9,1.5)*pow(max(dot(r,normalize(vec3(.75,.45,-.45))),0.),40.);
 return c*(1.-.62*g)*(.5+.5*smoothstep(-1.,.1,m.y*0.+n.y));}
vec3 filmique(vec3 c){c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);return pow(c,vec3(.4545));}
void main(){
 vec2 q=(gl_FragCoord.xy-taille*.5)/taille.y;vec3 rd=normalize(av*foc+dr*q.x+ht*q.y),ro=oeil;
 float td;vec3 c=decor(ro,rd,td);
 /* les boules, au contour lissé sur un pixel */
 float devant=0.;
 for(int i=0;i<NB;i++){vec4 s=bo[i];if(s.w<=0.)continue;vec3 v=s.xyz-ro;float b=dot(v,rd);if(b<0.||b>td+s.w)continue;
  float d=length(v-rd*b),a=clamp((s.w-d)/(b*px)+.5,0.,1.);
  if(a>0.){float t=b-sqrt(max(s.w*s.w-d*d,0.));vec3 p=s.xyz+normalize(ro+rd*t-s.xyz)*s.w;c=mix(c,boule(p,rd,s,te[i],i,mo[i]),a);devant=max(devant,a);td=mix(td,t,step(.5,a));}}
 c+=rais(ro,rd,td)*(1.-nuit);
 /* éblouissement du soleil dans l'objectif */
 c+=vec3(1.,.6,.3)*pow(max(dot(rd,normalize(SOL_)),0.),6.)*.09*(1.-nuit);
 c*=lieu>1.5?.62:.88;
 c=filmique(c);
 float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.1);c*=mix(vec3(.94,.96,1.08),vec3(1.05,1.,.95),smoothstep(.2,.8,l));
 /* le décor en maillages, posé derrière le terrain (déjà étalonné) */
 if(afond>.5&&rd.z>0.&&(rd.y>=0.||ro.z-rd.z*ro.y/rd.y>15.)){
  vec3 d=normalize(ro+rd*((22.-ro.z)/rd.z)-vec3(0.,2.7,-2.1));vec2 w=vec2(atan(d.x,d.z)/2.+.5,1.-(d.y+.14)/.5);
  if(w.x>0.&&w.x<1.&&w.y>0.&&w.y<1.){vec4 f=texture2D(fond,w,-.5);c=mix(c,f.rgb,f.a*(1.-devant));}}
 vec2 v=gl_FragCoord.xy/taille-.5;c*=1.-dot(v,v)*.55;c+=(h21(gl_FragCoord.xy)-.5)/160.;
 gl_FragColor=vec4(c,1.);}`;
return function(cv){
 const gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true});if(!gl)return null;
 const pr=gl.createProgram();
 for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null}gl.attachShader(pr,o)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pr));return null}gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const U={};for(const n of['taille','oeil','av','dr','ht','foc','lieu','temps','px','nuit','bo','te','mo','pano','sol','fond','afond'])U[n]=gl.getUniformLocation(pr,n);
 gl.uniform1i(U.pano,0);gl.uniform1i(U.sol,1);gl.uniform1i(U.fond,2);
 const fonds={};let charges=0;
 function fondDe(lieu){let f=fonds[lieu];if(!f){f=fonds[lieu]={t:null};const im=new Image();im.onload=()=>{charges++;f.t=texture(2,false,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im))};im.src='assets/petanque/fond-'+lieu+'.webp?v=4'}return f.t}
 const max=gl.getParameter(gl.MAX_TEXTURE_SIZE),aniso=gl.getExtension('EXT_texture_filter_anisotropic');
 const texture=(unite,repete,remplir)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unite);gl.bindTexture(gl.TEXTURE_2D,t);remplir();gl.generateMipmap(gl.TEXTURE_2D);
  const w=repete?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,w);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));return t};
 const cartes={};let charge=-1;
 /* le décor et le relief d'un terrain, peints à la première visite */
 function charger(lieu){let k=cartes[lieu];if(!k){const L=Math.min(4096,max),N=1024;
   k=cartes[lieu]=[texture(0,false,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,DecorPetanque.panorama(lieu,L))),
    texture(1,true,()=>gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,DecorPetanque.relief(lieu,N)))]}
  k.forEach((t,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t)});charge=lieu}
 const bo=new Float32Array(52),te=new Float32Array(52),mo=new Float32Array(13),FOC=.86;
 let echelle=1,lent=0,dernier=0,W=1,H=1;
 const norme=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},croix=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 let cam={o:[0,1.5,-2],av:[0,-.2,1],dr:[1,0,0],ht:[0,1,0]};
 function regarder(o,c){const av=norme(c.map((v,i)=>v-o[i])),dr=norme(croix([0,1,0],av)),ht=croix(av,dr);cam={o,av,dr,ht}}
 function projeter(x,y,z){const d=[x-cam.o[0],y-cam.o[1],z-cam.o[2]],s=v=>d[0]*v[0]+d[1]*v[1]+d[2]*v[2],p=s(cam.av);if(p<.1)return null;return[W/2+s(cam.dr)/p*FOC*H,H/2-s(cam.ht)/p*FOC*H]}
 function dessiner(boules,lieu,t,nuit,net){
  gl.uniform1f(U.nuit,nuit||0);
  if(lieu!==charge)charger(lieu);
  const cle=nuit?'nuit':lieu,ft=cle===2?null:fondDe(cle);gl.activeTexture(gl.TEXTURE2);gl.bindTexture(gl.TEXTURE_2D,ft);gl.uniform1f(U.afond,ft&&max>=4096?1:0);
  W=cv.clientWidth;H=cv.clientHeight;const now=performance.now();
  /* un téléphone qui peine : on calcule moins de pixels */
  if(!net&&dernier&&now-dernier>34&&now-dernier<300)lent++;else lent=Math.max(0,lent-1);dernier=now;if(lent>24&&echelle>.55){echelle-=.15;lent=0}
  /* à l'arrêt : la pleine définition de l'écran ; en mouvement : moins, pour rester fluide */
  const d=net?Math.min(3,devicePixelRatio||1,Math.sqrt(3.2e6/(W*H))):Math.min(1.75,devicePixelRatio||1)*echelle,w=Math.round(W*d),h=Math.round(H*d);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
  bo.fill(0);boules.slice(0,13).forEach((b,i)=>{bo.set([b.x,b.y+(b.c<0?.021:.017),b.z,b.c<0?Boules.RC*1.5:Boules.R*1.22],i*4);te.set([...b.teinte,b.tour||0],i*4);mo[i]=b.motif||0});
  gl.uniform2f(U.taille,w,h);gl.uniform3fv(U.oeil,cam.o);gl.uniform3fv(U.av,cam.av);gl.uniform3fv(U.dr,cam.dr);gl.uniform3fv(U.ht,cam.ht);
  gl.uniform1f(U.foc,FOC);gl.uniform1f(U.lieu,lieu);gl.uniform1f(U.temps,t);gl.uniform1f(U.px,1/(FOC*h));gl.uniform4fv(U.bo,bo);gl.uniform4fv(U.te,te);gl.uniform1fv(U.mo,mo);gl.drawArrays(gl.TRIANGLES,0,3)}
 return{regarder,projeter,dessiner,charges:()=>charges,perdu:()=>gl.isContextLost()}}})();
