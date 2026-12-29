/* La pétanque : le terrain, les boules et le ciel, tout calculé par la puce graphique (lumière à grande dynamique). */
'use strict';
window.Terrain3D=(()=>{
const FS=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
#define NB 13
uniform vec2 taille;uniform vec3 oeil,av,dr,ht;uniform float foc,lieu,temps;
uniform vec4 bo[NB];uniform vec4 te[NB];
const vec3 SOL_=vec3(-.52,.36,.77);
float h21(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
/* bruit de gradient (Perlin), octaves tournées, et cellules (Worley) pour les graviers */
vec2 grad(vec2 i){float a=h21(i)*6.2832;return vec2(cos(a),sin(a));}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.);
 float a=dot(grad(i),f),b=dot(grad(i+vec2(1,0)),f-vec2(1,0)),c=dot(grad(i+vec2(0,1)),f-vec2(0,1)),d=dot(grad(i+vec2(1,1)),f-vec2(1,1));
 return clamp(.5+.8*mix(mix(a,b,u.x),mix(c,d,u.x),u.y),0.,1.);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*bruit(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return v/.97;}
/* xy : du centre du caillou au point ; z : son numéro ; w : la distance à la fente */
vec4 cellules(vec2 p){vec2 i=floor(p),f=fract(p),v=vec2(0.);float a=8.,b=8.,n=0.;
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+23.))*.9,r=f-g-o;float d=dot(r,r);if(d<a){b=a;a=d;v=r;n=h21(i+g+51.);}else if(d<b)b=d;}
 return vec4(v,n,sqrt(b)-sqrt(a));}
/* le ciel de Marseille au soir, les collines, la Bonne Mère, les immeubles, les platanes */
vec3 ciel(vec3 d){
 float y=max(d.y,0.),az=atan(d.x,d.z);vec3 S=normalize(SOL_);
 vec3 c=mix(vec3(1.5,.82,.42),vec3(.62,.40,.55),smoothstep(0.,.16,y));c=mix(c,vec3(.10,.17,.42),smoothstep(.1,.6,y));
 if(lieu>1.5)c=mix(vec3(1.2,1.05,.8),vec3(.12,.42,.82),smoothstep(0.,.45,y));
 float s=max(dot(d,S),0.);c+=vec3(3.,1.9,.8)*pow(s,900.)*3.+vec3(1.2,.62,.25)*pow(s,14.)*.55;
 vec2 nw=vec2(az*2.4+temps*.004,y*13.);float nu=smoothstep(.46,.82,fbm(nw+1.8*vec2(fbm(nw*1.7),fbm(nw*1.7+9.))))*smoothstep(.03,.12,y)*smoothstep(.55,.2,y);c=mix(c,vec3(1.35,.62,.45),nu*.6);
 /* collines */
 float cr=.055+.05*fbm(vec2(az*2.2,3.))+.085*exp(-pow((az-.17)*5.,2.));
 if(lieu>1.5)cr=.07+.2*fbm(vec2(az*3.,9.))*smoothstep(.05,.55,abs(az));
 if(d.y<cr){vec3 h=vec3(.20,.13,.26)*(.75+.5*fbm(vec2(az*24.,d.y*80.)));if(lieu>1.5)h=vec3(.72,.62,.52)*(.45+.85*fbm(vec2(az*14.+fbm(vec2(az*30.,d.y*40.))*3.,d.y*95.)))-vec3(.3,.12,.2)*smoothstep(.55,.7,fbm(vec2(az*50.,d.y*70.)));c=mix(h,c,lieu>1.5?.08:.25);}
 if(lieu<1.5){
  /* la basilique sur sa colline */
  float bx=az-.17,base=.14;
  if((abs(bx)<.028&&d.y<base+.022&&d.y>base-.03)||(abs(bx+.022)<.007&&d.y<base+.065&&d.y>base))c=vec3(.33,.2,.27);
  if(length(vec2((bx+.022)*1.,d.y-base-.073))<.008)c=vec3(3.,1.9,.5);
  /* la ville */
  float u=az*26.,i=floor(u),h=.018+.045*h21(vec2(i,7.));if(lieu>.5)h*=.45;
  if(d.y<h){c=mix(vec3(.16,.08,.12),vec3(.42,.20,.17),h21(vec2(i,2.)));vec2 f=vec2(fract(u)*5.,d.y*260.);if(h21(floor(f)+i*13.)>.8&&fract(f.x)>.3&&fract(f.y)>.35&&d.y<h-.006)c=vec3(2.2,1.3,.45);}
  if(lieu>.5){/* mâts au port */ float m=fract(az*11.);if(abs(m-.5)<.012&&d.y<.09+.07*h21(vec2(floor(az*11.),4.)))c=vec3(.14,.09,.14);}
 }
 /* les platanes sur les côtés */
 if(lieu<.5){vec2 fw=vec2(az*9.,d.y*14.)+vec2(sin(temps*.7+d.y*30.),0.)*.03;float f=fbm(fw+fbm(fw*2.))+(1.-cellules(fw*7.).w)*.0+(fbm(vec2(az*55.,d.y*75.))-.5)*.55+.18;
  float masse=smoothstep(.07,.26,abs(az-.02))*smoothstep(.04,.1,d.y)+smoothstep(.14,.3,d.y)*.7;
  if(f*masse>.45){vec4 fe=cellules(vec2(az*48.,d.y*62.));c=mix(vec3(.022,.045,.03),vec3(.16,.17,.04),fe.z);c=mix(c,vec3(.55,.38,.07),smoothstep(.5,.75,fbm(fw*1.8))*step(.55,fe.z)*(.45+s));c*=.7+.6*smoothstep(0.,.3,fe.w);}
  float t=abs(abs(az-.02)-.24);if(t<.013+.005*bruit(vec2(d.y*40.,az))&&d.y<.16)c=mix(vec3(.16,.12,.10),vec3(.46,.38,.28),step(.55,fbm(vec2(az*130.,d.y*45.))));}
 return c;}
/* le sol : gravier, sable fin ou stabilisé */
vec3 matiere(vec2 p,float loin,out vec3 n){
 float det=1.-smoothstep(1.5,7.5,loin),mer=lieu>1.5?1.:0.;
 /* le relief du terrain, déformé par le bruit lui-même */
 vec2 w=vec2(fbm(p*.9),fbm(p*.9+19.));
 float gros=fbm(p*1.1+w*2.2);
 float h=fbm(p*5.+w*3.),hx=fbm(p*5.+w*3.+vec2(.12,0.))-h,hz=fbm(p*5.+w*3.+vec2(0.,.12))-h;
 n=vec3(-hx*1.6,1.,-hz*1.6);
 vec3 a=mix(vec3(.40,.26,.16),vec3(.72,.55,.34),smoothstep(.25,.75,gros));
 if(lieu>.5)a=mix(vec3(.28,.24,.23),vec3(.56,.48,.41),smoothstep(.25,.75,gros));
 if(mer>.5)a=mix(vec3(.66,.49,.30),vec3(.98,.83,.56),smoothstep(.25,.75,gros));
 if(det>0.){
  /* les graviers, un par cellule, bombés */
  vec4 c=cellules((p+(vec2(bruit(p*21.),bruit(p*21.+5.))-.5)*.05)*mix(21.,13.,mer));
  float pierre=step(mix(.35,.8,mer),c.z)*smoothstep(.02,.16,c.w)*det;
  vec3 teinte=a*(.84+.42*fract(c.z*7.3));teinte=mix(teinte,vec3(.62,.58,.54),step(.85,fract(c.z*13.1))*.35);
  a=mix(a*(1.-.12*det*(1.-mer)),teinte,pierre);
  n.xz+=c.xy*pierre*.9;
  float g=bruit(p*85.),gx=bruit(p*85.+vec2(.3,0.))-g,gz=bruit(p*85.+vec2(0.,.3))-g;
  n.xz-=vec2(gx,gz)*.6*det;a*=1.+(g-.5)*.3*det;}
 /* les rides du sable */
 if(mer>.5){float r=(p.y+w.x*.9+fbm(p*2.3)*.35)*24.;n.z+=cos(r)*.28*smoothstep(.35,.7,w.y)*(1.-smoothstep(3.,11.,loin));}
 n=normalize(n);
 a*=.84+.32*fbm(p*3.+w*4.);
 return a;}
/* l'ombre du feuillage */
float feuilles(vec2 p){if(lieu>.5)return 1.;float f=fbm(p*1.7+vec2(sin(temps*.4)*.05,0.));return 1.-smoothstep(.47,.6,f)*smoothstep(.2,1.6,abs(p.x-.4))*.62;}
float ombreBoules(vec3 p,vec3 S){float o=1.;for(int i=0;i<NB;i++){float r=bo[i].w;if(r<=0.)continue;vec3 v=bo[i].xyz-p;float t=dot(v,S);if(t>0.){float d=length(v-S*t);o*=1.-(1.-smoothstep(r*.65,r*1.5+t*.08,d))*.85;}o*=1.-.55*smoothstep(r*2.2,0.,length(v.xz))*smoothstep(r*3.,0.,v.y);}return o;}
vec3 solCouleur(vec3 ro,vec3 rd,float t,bool ombres){
 vec3 p=ro+rd*t,S=normalize(SOL_),n;vec3 a=matiere(p.xz,t,n);
 float o=feuilles(p.xz)*(ombres?ombreBoules(p,S):1.);
 vec3 c=a*(vec3(.24,.24,.36)+vec3(2.1,1.45,.85)*max(dot(n,S),0.)*o);
 if(abs(p.x)>2.12||p.z>13.6||p.z<-6.){c*=vec3(.62,.58,.6);if(lieu>.5&&lieu<1.5&&p.x>3.4){vec3 r=reflect(rd,normalize(vec3(sin(p.x*3.+temps)*.05,1.,sin(p.z*4.-temps)*.05)));c=ciel(r)*vec3(.35,.5,.65);}}
 /* le rond de lancer */
 float rc=abs(length(p.xz)-.3);c=mix(c,vec3(1.5,1.3,1.),smoothstep(.018,.008,rc)*.85);
 vec3 brume=lieu>1.5?vec3(.95,.86,.7):vec3(.92,.55,.40);return mix(c,brume,smoothstep(14.,70.,t)*.7);}
float boite(vec3 ro,vec3 rd,vec3 a,vec3 b,out vec3 n){vec3 m=1./rd,t1=(a-ro)*m,t2=(b-ro)*m,lo=min(t1,t2),hi=max(t1,t2);float tn=max(max(lo.x,lo.y),lo.z),tf=min(min(hi.x,hi.y),hi.z);if(tn>tf||tn<0.)return 1e5;n=-sign(rd)*step(lo.yzx,lo.xyz)*step(lo.zxy,lo.xyz);return tn;}
float sphere(vec3 ro,vec3 rd,vec4 s){vec3 o=ro-s.xyz;float b=dot(o,rd),c=dot(o,o)-s.w*s.w,h=b*b-c;if(h<0.)return 1e5;float t=-b-sqrt(h);return t>0.?t:1e5;}
/* le décor derrière un rayon (sans les boules) */
vec3 decor(vec3 ro,vec3 rd,bool ombres,out float td){
 float t=rd.y<0.?-ro.y/rd.y:1e5;vec3 n,nb=vec3(0.);float tb=1e5,u;
 u=boite(ro,rd,vec3(-2.12,0.,-1.),vec3(-2.,.11,13.62),n);if(u<tb){tb=u;nb=n;}
 u=boite(ro,rd,vec3(2.,0.,-1.),vec3(2.12,.11,13.62),n);if(u<tb){tb=u;nb=n;}
 u=boite(ro,rd,vec3(-2.12,0.,13.5),vec3(2.12,.16,13.62),n);if(u<tb){tb=u;nb=n;}
 if(tb<t){vec3 p=ro+rd*tb;td=tb;vec3 bois=mix(vec3(.24,.11,.05),vec3(.55,.30,.13),fbm(vec2(p.z*2.+p.x*40.,p.y*70.)));return bois*(vec3(.3,.28,.4)+vec3(2.,1.4,.8)*max(dot(nb,normalize(SOL_)),0.)*feuilles(p.xz));}
 td=t;if(t<1e4)return solCouleur(ro,rd,t,ombres);return ciel(rd);}
void main(){
 vec2 q=(gl_FragCoord.xy-taille*.5)/taille.y;vec3 rd=normalize(av*foc+dr*q.x+ht*q.y),ro=oeil;
 float td;vec3 c=decor(ro,rd,true,td);
 float tm=td;int k=-1;vec4 sp=vec4(0.),id=vec4(0.);
 for(int i=0;i<NB;i++){if(bo[i].w<=0.)continue;float t=sphere(ro,rd,bo[i]);
  /* bord adouci */
  if(t<tm){tm=t;k=i;sp=bo[i];id=te[i];}}
 if(k>=0){
  vec3 p=ro+rd*tm,n=normalize(p-sp.xyz),S=normalize(SOL_),r=reflect(rd,n);
  float ca=cos(id.w),sa=sin(id.w);vec3 m=vec3(n.x,ca*n.y-sa*n.z,sa*n.y+ca*n.z);
  float tr=r.y<0.?-p.y/r.y:1e5;vec3 env=r.y<0.?mix(vec3(.62,.45,.28),vec3(.3,.22,.2),-r.y):ciel(r);
  for(int i=0;i<NB;i++){if(i==k||bo[i].w<=0.)continue;float t=sphere(p,r,bo[i]);if(t<tr){tr=t;env=te[i].rgb*.7;}}
  float raie=1.;
  if(sp.w>.05){ /* les stries gravées */
   raie=1.-.55*(smoothstep(.028,.012,abs(abs(m.x)-.34))+smoothstep(.028,.012,abs(m.x)));
   float fr=pow(1.-max(dot(n,-rd),0.),3.);
   vec3 col=env*mix(id.rgb,vec3(1.),fr)*.95+id.rgb*(.10+.28*max(dot(n,S),0.));
   col+=vec3(5.,3.6,2.)*pow(max(dot(r,S),0.),45.)+vec3(.5,.65,1.)*pow(max(dot(r,normalize(vec3(.7,.5,-.5))),0.),24.);
   col*=raie*(.55+.45*smoothstep(-1.,.3,n.y));c=col;
  }else{ /* le cochonnet de bois peint */
   c=id.rgb*(vec3(.35,.3,.4)+vec3(1.8,1.35,.85)*max(dot(n,S),0.))+vec3(1.)*pow(max(dot(r,S),0.),30.)*.6;}
 }
 c*=lieu>1.5?.72:.92;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(.4545));
 vec2 v=gl_FragCoord.xy/taille-.5;c*=1.-dot(v,v)*.5;c+=(h21(gl_FragCoord.xy)-.5)/160.;
 gl_FragColor=vec4(c,1.);}`;
return function(cv){
 const gl=cv.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true});if(!gl)return null;
 const pr=gl.createProgram();
 for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(o));return null}gl.attachShader(pr,o)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.error(gl.getProgramInfoLog(pr));return null}gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 const U={};for(const n of['taille','oeil','av','dr','ht','foc','lieu','temps','bo','te'])U[n]=gl.getUniformLocation(pr,n);
 const bo=new Float32Array(52),te=new Float32Array(52),FOC=.86;
 let echelle=1,lent=0,dernier=0,W=1,H=1;
 const norme=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},croix=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
 let cam={o:[0,1.5,-2],av:[0,-.2,1],dr:[1,0,0],ht:[0,1,0]};
 function regarder(o,c){const av=norme(c.map((v,i)=>v-o[i])),dr=norme(croix([0,1,0],av)),ht=croix(av,dr);cam={o,av,dr,ht}}
 /* un point du monde vers l'écran (pixels CSS) */
 function projeter(x,y,z){const d=[x-cam.o[0],y-cam.o[1],z-cam.o[2]],s=v=>d[0]*v[0]+d[1]*v[1]+d[2]*v[2],p=s(cam.av);if(p<.1)return null;return[W/2+s(cam.dr)/p*FOC*H,H/2-s(cam.ht)/p*FOC*H]}
 function dessiner(boules,lieu,t){
  W=cv.clientWidth;H=cv.clientHeight;const now=performance.now();
  if(dernier&&now-dernier>34&&now-dernier<300)lent++;else lent=Math.max(0,lent-1);dernier=now;if(lent>40&&echelle>.6){echelle-=.15;lent=0}
  const d=Math.min(1.5,devicePixelRatio||1)*echelle,w=Math.round(W*d),h=Math.round(H*d);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);
  bo.fill(0);boules.slice(0,13).forEach((b,i)=>{bo.set([b.x,b.y+(b.c<0?.021:.017),b.z,b.c<0?Boules.RC*1.5:Boules.R*1.22],i*4);te.set([...b.teinte,b.tour||0],i*4)});
  gl.uniform2f(U.taille,w,h);gl.uniform3fv(U.oeil,cam.o);gl.uniform3fv(U.av,cam.av);gl.uniform3fv(U.dr,cam.dr);gl.uniform3fv(U.ht,cam.ht);
  gl.uniform1f(U.foc,FOC);gl.uniform1f(U.lieu,lieu);gl.uniform1f(U.temps,t);gl.uniform4fv(U.bo,bo);gl.uniform4fv(U.te,te);gl.drawArrays(gl.TRIANGLES,0,3)}
 return{regarder,projeter,dessiner,perdu:()=>gl.isContextLost()}}})();
