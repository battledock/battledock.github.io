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
void main(){
 vec2 p=cam+vec2(gl_FragCoord.x,taille.y-gl_FragCoord.y)/taille*vue;
 float large=clamp((3600.-p.y)/2800.,0.,1.);
 float fond=fbm(p/520.+4.);
 vec3 col=mix(vec3(.035,.33,.47),vec3(.015,.17,.33),smoothstep(.3,.72,fond));
 col=mix(col,vec3(.012,.09,.25),large*.75);
 /* distance à la côte la plus proche */
 float cote=1e4;
 for(int i=0;i<${ILES};i++){vec4 o=iles[i];if(o.z<=0.)continue;vec2 r=vec2(p.x-o.x,(p.y-o.y)/.84);float l=length(r);if(l>o.z*2.3)continue;
  float k=texture2D(cotes,vec2(atan(r.y,r.x)/6.28318+.5/64.,(o.w+.5)/64.)).r*.6+.7;cote=min(cote,l-o.z*k);}
 float bord=cote+(fbm(p/38.)-.5)*34.;
 float haut=1.-smoothstep(0.,105.,bord);
 /* sable et roche sous l'eau claire, avec les mailles de lumière */
 if(haut>0.){float g=fbm(p/26.);vec3 sable=mix(vec3(.16,.55,.55),vec3(.55,.83,.72),smoothstep(.45,1.,haut));
  sable=mix(sable,vec3(.06,.30,.34),smoothstep(.55,.72,g)*.7);
  vec2 w=p/34.+vec2(bruit(p/41.+T*.3),bruit(p/41.-T*.27))*1.6;
  float m=1.-abs(bruit(w+T*.16)-bruit(w*1.13-T*.13+9.))*3.4;sable+=pow(max(m,0.),5.)*.3*haut;
  col=mix(col,sable,haut*haut*(3.-2.*haut));}
 /* relief et lumière */
 float e=2.6,h=houle(p),hx=houle(p+vec2(e,0.))-h,hy=houle(p+vec2(0.,e))-h;
 float force=mix(1.,1.7,vent)*(1.-haut*.6);
 vec3 n=normalize(vec3(-hx*17.*force,-hy*17.*force,1.));
 float jour=dot(n,normalize(vec3(-.45,-.6,.66)));
 col*=.5+.74*jour;
 col*=1.+(h-.5)*.75*(1.-haut*.7);
 col=mix(col,vec3(.36,.68,.82),smoothstep(.55,.82,h)*.34);
 float eclat=pow(max(dot(n,normalize(vec3(-.3,-.42,.86))),0.),38.);
 col+=mix(vec3(1.,.96,.82),vec3(1.,.66,.3),soir)*eclat*smoothstep(.5,.85,bruit(p/11.+T*1.7))*(.6+.5*soir);
 /* les risées : des plaques froissées qui courent sous le vent */
 float ris=smoothstep(.56,.78,fbm(p/240.-vec2(T*.19,-T*.08)));
 col*=1.-ris*(.13+.08*vent);
 col+=ris*smoothstep(.6,.95,bruit(p/15.-vec2(T*1.6,-T*.7)))*.05;
 /* quand le mistral se lève, les crêtes moutonnent */
 if(vent>0.){float c=smoothstep(.66,.8,h)*smoothstep(.55,.75,bruit(p/19.-vec2(T*1.4,-T*.6)));col=mix(col,vec3(.93,.97,.96),c*vent*.85);}
 /* le ressac : la frange d'écume et la vague qui arrive sur la roche */
 if(cote<90.){float dentelle=fbm(p/8.+vec2(T*.5,-T*.35));
  float frange=(1.-smoothstep(2.,15.+7.*sin(T*1.3+bruit(p/60.)*6.),bord))*smoothstep(.3,.62,dentelle+.12);
  float phase=fract(bord/46.+T*.23+bruit(p/130.)*.8);
  float ligne=smoothstep(.84,.95,phase)*(1.-smoothstep(.96,1.,phase))*(1.-smoothstep(12.,70.,bord))*smoothstep(.42,.68,dentelle);
  col=mix(col,vec3(.95,.99,.97),clamp(frange+ligne*.75,0.,1.));}
 /* l'ombre des nuages */
 col*=1.-.17*smoothstep(.52,.76,fbm(p/430.-vec2(T*.035,T*.012)+19.));
 /* le couchant : les creux virent au bleu nuit, les crêtes prennent l'orange du ciel */
 col=mix(col,col*vec3(.78,.62,.9)+vec3(.6,.3,.08)*smoothstep(.52,.86,h)*(1.-haut*.6)+vec3(.05,.0,.03),soir*.85);
 gl_FragColor=vec4(col,1.);}`;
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
return{creer,profil,lire}})();
