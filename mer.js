/* La mer en bruit procédural, calculée par la puce graphique : houle poussée par le vent, risées, hauts-fonds et ressac
   qui suivent le vrai tracé des côtes, reflets du soleil. Rien à télécharger, rien qui se répète.
   Si le téléphone n'a pas de WebGL, Mer.creer() rend null et l'ancienne eau reste. */
'use strict';
window.Mer=(()=>{
const N=64,ILES=6;
/* le même bruit dessine la côte sur l'île et sous l'eau */
const alea=(i,g)=>{const s=Math.sin(i*127.1+g*311.7)*43758.5453;return s-Math.floor(s)};
function profil(graine){const p=new Float32Array(N);
 for(let k=0;k<N;k++){let v=0;for(const[f,a]of[[4,.17],[9,.09],[19,.055]]){const u=k/N*f,i=Math.floor(u),t=u-i,s=t*t*(3-2*t);v+=a*((alea(i%f,graine+f)*(1-s)+alea((i+1)%f,graine+f)*s)*2-1)}p[k]=Math.max(.74,Math.min(1.2,1+v))}
 return p}
const lire=(p,a)=>{const u=((a/(Math.PI*2))%1+1)%1*N,i=Math.floor(u),t=u-i;return p[i%N]*(1-t)+p[(i+1)%N]*t};
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 taille,cam,vue;uniform float T,vent,soir,fin;uniform vec4 iles[${ILES}];uniform sampler2D cotes;
float h21(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*bruit(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return v/.875;}
/* la houle : allongée en travers du vent, déformée pour ne jamais faire de lignes droites */
float houle(vec2 p){const vec2 d=vec2(.92,-.39);vec2 q=vec2(dot(p,d),dot(p,vec2(-d.y,d.x))*.55);
 vec2 w=vec2(bruit(q/170.+T*.05),bruit(q/170.+31.-T*.04));
 float a=bruit(q/74.+w*1.3-vec2(T*.42,0.)),b=bruit(q/31.+w*2.-vec2(T*.66,T*.12)),c=bruit(p/13.+w*3.+vec2(-T*.9,T*.55));
 return a*.56+b*.31+c*.13*fin;}
/* la grande houle : de vraies bosses, crêtes pincées et creux ronds (0 à 1) */
float relief(vec2 p){
 float w=bruit(p/170.+vec2(T*.04,-T*.03))*3.4,
  a=.5+.5*cos(dot(p,vec2(.0386,-.0164))-T*1.5+w),
  b=.5+.5*cos(dot(p,vec2(.0601,.0362))-T*2.2+w*1.7+2.),
  g=bruit(p/115.+vec2(-T*.22,T*.09)),k=bruit(p/70.+vec2(-T*.35,T*.14)+31.);
 return a*a*a*(.45+.55*g)*.74+b*b*k*.17+bruit(p/52.+vec2(-T*.5,T*.2)+9.)*.09;}
/* un ciel à grande dynamique, calculé : azur, horizon laiteux, cumulus, et un soleil bien plus fort que le blanc.
   On ne le voit que dans l'eau, qui le reflète. */
vec3 ciel(vec3 r){
 float z=clamp(r.z,0.,1.);
 vec3 azur=mix(vec3(.07,.25,.68),vec3(.2,.19,.52),soir),horizon=mix(vec3(.74,.88,1.),vec3(1.55,.78,.42),soir);
 vec3 c=mix(horizon,azur,pow(z,mix(.6,1.5,soir)));
 c+=vec3(.3,.08,.16)*soir*exp(-pow((z-.45)*4.,2.));
 vec2 q=r.xy/(z+.3)*2.1+cam/1500.+vec2(T*.018,-T*.006);
 float n=fbm(q),nu=smoothstep(.46,.76,n);
 vec3 blanc=mix(mix(vec3(.72,.79,.92),vec3(1.25,1.22,1.16),smoothstep(.55,.8,n)),mix(vec3(.55,.3,.5),vec3(1.7,1.,.58),smoothstep(.5,.78,n)),soir);
 c=mix(c,blanc,nu*(.9-.3*vent));
 float s=max(dot(r,normalize(mix(vec3(-.3,-.56,.77),vec3(-.34,-.78,.52),soir))),0.);
 c+=mix(vec3(1.,.93,.76),vec3(1.,.52,.16),soir)*(pow(s,900.)*14.+pow(s,60.)*.7+pow(s,8.)*.12)*(1.-nu*.7);
 return c;}
/* distance à la côte la plus proche */
float rive(vec2 p){
 float cote=1e4;
 for(int i=0;i<${ILES};i++){vec4 o=iles[i];if(o.z<=0.)continue;vec2 r=vec2(p.x-o.x,(p.y-o.y)/.84);float l=length(r);if(l>o.z*2.3)continue;
  float k=texture2D(cotes,vec2(atan(r.y,r.x)/6.28318+.5/64.,(o.w+.5)/64.)).r*.6+.7;cote=min(cote,l-o.z*k);}
 return cote;}
void main(){
 vec2 p=cam+vec2(gl_FragCoord.x,taille.y-gl_FragCoord.y)/taille*vue;
 float cote=rive(p);
 float bord=cote+(fbm(p/38.)-.5)*34.;
 /* on lance un regard vers la mer et on s'arrête à la première vague : les crêtes cachent les creux */
 float amp=34.*(1.+.45*vent)*mix(.12,1.,smoothstep(8.,150.,cote)),H=0.;
 {vec2 s=p;float avant=-1.,ya=s.y+amp;
  for(int i=0;i<10;i++){float y=s.y+amp*(1.-float(i)/9.),h=relief(vec2(s.x,y)),ecart=h*amp-(y-s.y);
   if(ecart>=0.){float k=i==0?0.:ecart/(ecart-avant);p=vec2(s.x,mix(y,ya,clamp(k,0.,1.)));H=h;break;}avant=ecart;ya=y;}}
 float large=clamp((3600.-p.y)/2800.,0.,1.);
 float fond=fbm(p/520.+4.);
 vec3 col=mix(vec3(.02,.3,.45),vec3(.008,.15,.32),smoothstep(.3,.72,fond));
 col=mix(col,vec3(.008,.08,.24),large*.75);
 float haut=1.-smoothstep(0.,105.,bord);
 /* sable et roche sous l'eau claire, avec les mailles de lumière */
 if(haut>0.){float g=fbm(p/26.);vec3 sable=mix(vec3(.16,.55,.55),vec3(.55,.83,.72),smoothstep(.45,1.,haut));
  sable=mix(sable,vec3(.06,.30,.34),smoothstep(.55,.72,g)*.7);
  vec2 w=p/34.+vec2(bruit(p/41.+T*.3),bruit(p/41.-T*.27))*1.6;
  float m=1.-abs(bruit(w+T*.16)-bruit(w*1.13-T*.13+9.))*3.4;sable+=pow(max(m,0.),5.)*.3*haut;
  col=mix(col,sable,haut*haut*(3.-2.*haut));}
 /* relief et lumière : pente de la grande houle, plus le clapot par-dessus */
 float e=2.6,h=houle(p),hx=houle(p+vec2(e,0.))-h,hy=houle(p+vec2(0.,e))-h;
 float E=5.,H0=relief(p),Hx=(relief(p+vec2(E,0.))-H0)*amp/E,Hy=(relief(p+vec2(0.,E))-H0)*amp/E;
 float force=mix(1.,1.7,vent)*(1.-haut*.6);
 vec3 n=normalize(vec3(-Hx*1.25-hx*10.*force,-Hy*1.25-hy*10.*force,1.));
 float jour=dot(n,normalize(vec3(-.55,-.5,.62)));
 float clair=1.-haut*.65;
 /* creux sombres, dos éclairés, l'eau qui devient transparente en haut des crêtes */
 col*=mix(1.,.3+1.45*clamp(jour,0.,1.),.92);
 col*=1.+(H-.32)*.9*clair;
 col+=vec3(.0,.2,.2)*smoothstep(.52,.95,H)*clair*(.5+.5*clamp(Hy,0.,1.));
 /* le miroir : chaque facette renvoie le morceau de ciel qu'elle regarde, davantage en rasant */
 const vec3 V=vec3(0.,.648,.762);
 vec3 nm=normalize(vec3(n.xy*1.15,n.z)),R=reflect(-V,nm);
 R.z=abs(R.z);
 float F=clamp(.09+.95*pow(1.-clamp(dot(nm,V),0.,1.),3.),0.,.72)*(1.-haut*.7);
 col=mix(col,ciel(R),F);
 /* les îles : leur reflet tremblé côté spectateur, leur ombre fondue à l'opposé du soleil */
 if(cote>-4.&&cote<140.){
  float rf=rive(p-vec2(0.,30.)+n.xy*vec2(22.,12.));
  float mir=(1.-smoothstep(-10.,16.,rf))*smoothstep(0.,10.,cote);
  col=mix(col,mix(vec3(.5,.4,.28),vec3(.1,.24,.12),smoothstep(-30.,-55.,rf))*mix(vec3(1.),vec3(1.1,.75,.6),soir),mir*.68);
  float om=1.-smoothstep(-16.,30.,rive(p-vec2(34.,20.)*(1.+soir*.9)));
  col*=1.-om*.55*smoothstep(0.,12.,cote);}
 /* la crête qui blanchit et la traînée d'écume qu'elle laisse */
 float mousse=smoothstep(.5-.1*vent,.76-.1*vent,H)*smoothstep(.5,.76,fbm(p/8.-vec2(T*1.1,-T*.45)))*clair;
 col=mix(col,mix(vec3(.9,.97,.97),vec3(.98,.82,.66),soir),mousse*(.8+.2*vent)*(1.-.35*soir));
 /* les risées : des plaques froissées qui courent sous le vent */
 float ris=smoothstep(.56,.78,fbm(p/240.-vec2(T*.19,-T*.08)));
 col*=1.-ris*(.13+.08*vent);
 col+=ris*smoothstep(.6,.95,bruit(p/15.-vec2(T*1.6,-T*.7)))*.05;
 /* le ressac : la frange d'écume et la vague qui arrive sur la roche */
 if(cote<90.){float dentelle=fbm(p/8.+vec2(T*.5,-T*.35));
  float frange=(1.-smoothstep(2.,15.+7.*sin(T*1.3+bruit(p/60.)*6.),bord))*smoothstep(.3,.62,dentelle+.12);
  float phase=fract(bord/46.+T*.23+bruit(p/130.)*.8);
  float ligne=smoothstep(.84,.95,phase)*(1.-smoothstep(.96,1.,phase))*(1.-smoothstep(12.,70.,bord))*smoothstep(.42,.68,dentelle);
  col=mix(col,vec3(.95,.99,.97),clamp(frange+ligne*.75,0.,1.));}
 /* l'ombre des nuages */
 col*=1.-.17*smoothstep(.52,.76,fbm(p/430.-vec2(T*.035,T*.012)+19.));
 /* le couchant assombrit l'eau elle-même ; l'orange vient du ciel reflété */
 col=mix(col,col*vec3(.74,.72,.98),soir);
 /* les très fortes lumières s'arrondissent au lieu de brûler, comme sur une photo */
 vec3 fortes=max(col-.75,0.);col=min(col,vec3(.75))+fortes/(1.+fortes*3.2)*(1.+fortes*.5);
 gl_FragColor=vec4(col,1.);}`;
const fr=v=>v-Math.floor(v),md=v=>v-Math.floor(v/289)*289;
function h21(x,y){x=md(x);y=md(y);let a=fr(x*.1031),b=fr(y*.1031),c=fr(x*.1031);const d=a*(b+33.33)+b*(c+33.33)+c*(a+33.33);a+=d;b+=d;c+=d;return fr((a+b)*c)}
function bruit(x,y){const i=Math.floor(x),j=Math.floor(y);let u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);const a=h21(i,j),b=h21(i+1,j),c=h21(i,j+1),d=h21(i+1,j+1);return(a+(b-a)*u)*(1-v)+(c+(d-c)*u)*v}
const pas=(a,b,v)=>{const t=Math.max(0,Math.min(1,(v-a)/(b-a)));return t*t*(3-2*t)};
function relief(px,py,T){const w=bruit(px/170+T*.04,py/170-T*.03)*3.4,
 a=.5+.5*Math.cos(px*.0386-py*.0164-T*1.5+w),b=.5+.5*Math.cos(px*.0601+py*.0362-T*2.2+w*1.7+2),
 g=bruit(px/115-T*.22,py/115+T*.09),k=bruit(px/70-T*.35+31,py/70+T*.14+31);
 return a*a*a*(.45+.55*g)*.74+b*b*k*.17+bruit(px/52-T*.5+9,py/52+T*.2+9)*.09}
function creer(){
 const c=document.createElement('canvas'),gl=c.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance'});
 if(!gl)return null;
 let U,perdu=false;
 function monter(){const pr=gl.createProgram();
  for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  U={};for(const n of['taille','cam','vue','T','vent','soir','fin','iles','cotes'])U[n]=gl.getUniformLocation(pr,n)}
 try{monter()}catch(e){console.warn(e);return null}
 let profils=[];const table=new Uint8Array(N*N*4),tex=()=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,N,N,0,gl.RGBA,gl.UNSIGNED_BYTE,table);
  for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.REPEAT],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)};
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();perdu=true});
 c.addEventListener('webglcontextrestored',()=>{try{monter();tex();perdu=false}catch(e){console.warn(e)}});
 const liste=new Float32Array(ILES*4);
 return{
  cotes(iles){profils=iles;iles.slice(0,N).forEach((o,j)=>{for(let k=0;k<N;k++){const i=(j*N+k)*4;table[i]=Math.round((o.profil[k]-.7)/.6*255);table[i+3]=255}});tex()},
  /* x,y : coin haut gauche en mètres du monde ; w,h : étendue visible ; res : pixels calculés par unité */
  rendre(x,y,w,h,res,T,vent,soir){if(perdu||gl.isContextLost())return null;const W=Math.round(w*res),H=Math.round(h*res);
   if(c.width!==W||c.height!==H){c.width=W;c.height=H;gl.viewport(0,0,W,H)}
   const mx=x+w/2,my=y+h/2,pres=profils.map((o,j)=>[Math.hypot(o.x-mx,o.y-my)-o.r*1.6,o,j]).filter(a=>a[0]<Math.hypot(w,h)/2+60).sort((a,b)=>a[0]-b[0]);
   liste.fill(0);pres.slice(0,ILES).forEach(([,o,j],i)=>liste.set([o.x,o.y,o.r,j],i*4));
   gl.uniform2f(U.taille,W,H);gl.uniform2f(U.cam,x,y);gl.uniform2f(U.vue,w,h);gl.uniform1f(U.T,T%3600);gl.uniform1f(U.vent,vent);gl.uniform1f(U.soir,soir);gl.uniform1f(U.fin,res>.8?1:.4);
   gl.uniform4fv(U.iles,liste);gl.uniform1i(U.cotes,0);gl.drawArrays(gl.TRIANGLES,0,3);return c}}}
return{creer,profil,lire,relief}})();
