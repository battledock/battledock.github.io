/* La pêche (peche.html) : le fond marin calculé une fois par la puce graphique, en lumière à grande dynamique
   (soleil qui perce la surface, eau qui absorbe le rouge puis le vert, rais, caustiques, sable ridé, roches en relief),
   puis les coraux et objets peints, éclairés par-dessus. Sans WebGL, l'ancien fond peint reste. Ne sert qu'à peche.js. */
'use strict';
window.Fonds3D=(()=>{
const FS=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 taille;uniform float W,H,WL,SOL,k,y0,cal,bord[33];uniform vec4 rocs[4];
float h21(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*bruit(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return v/.97;}
/* les mailles de lumière */
float maille(vec2 p){p+=vec2(bruit(p*.7),bruit(p*.7+9.))*1.3;float a=1.-abs(bruit(p)-bruit(p*1.17+31.))*3.2;return pow(clamp(a,0.,1.),6.);}
/* facettes de pierre : la cellule la plus proche, et la distance à la fissure voisine */
vec3 pierre(vec2 p){vec2 i=floor(p),f=fract(p);float a=8.,b=8.;vec2 n=vec2(0.);
 for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+23.));float d=length(g+o-f);if(d<a){b=a;a=d;n=i+g;}else if(d<b)b=d;}
 return vec3(h21(n+5.)-.5,h21(n+11.)-.5,b-a);}
float crete(float x){float u=clamp(x/W,0.,1.)*32.;float v=bord[0];for(int i=0;i<32;i++){float f=float(i);if(u>=f&&u<=f+1.)v=mix(bord[i],bord[i+1],u-f);}return v;}
/* la couleur de l'eau : absorption selon la profondeur, lueur sous le soleil */
vec3 eau(vec2 p){
 float d=clamp((p.y-WL)/(H-WL),0.,1.);
 vec3 c=mix(vec3(.07,.55,.66),vec3(.015,.34,.55),smoothstep(0.,.45,d));
 c=mix(c,vec3(.004,.07,.17),smoothstep(.35,1.,d));
 c=mix(c,c*vec3(.9,.95,1.1),cal);
 vec2 s=(p-vec2(W*.8,WL-60.))/vec2(W*.75,(H-WL)*.55);
 c+=vec3(.45,1.,.9)*exp(-dot(s,s)*1.8)*.5;
 return c;}
/* les rais qui tombent de la surface */
float rais(vec2 p){
 vec2 o=vec2(W*.86,WL-260.);vec2 q=p-o;float a=atan(q.x,q.y);
 float n=bruit(vec2(a*17.,1.))*.6+bruit(vec2(a*43.,5.))*.4;
 return smoothstep(.45,.9,n)*exp(-max(p.y-WL,0.)/((H-WL)*.5))*smoothstep(WL-10.,WL+40.,p.y);}
/* lointain : trois rangs de récifs qui se perdent dans le bleu */
vec3 recifs(vec3 c,vec2 p){
 for(int i=0;i<3;i++){float f=float(i),P=clamp((H-WL)/390.,.5,1.2);
  float y=SOL-(150.-f*55.)*P+(fbm(vec2(p.x/(70.-f*12.)+f*17.,f))-.5)*(170.-f*35.)*P+(bruit(vec2(p.x/11.,f*3.))-.5)*12.;
  float m=smoothstep(-1.5-(2.-f)*2.,1.5+(2.-f)*2.,p.y-y);
  if(m>0.){vec3 r=vec3(.010,.075,.11)*(.6+.9*fbm(p/19.+f*7.));
   r+=vec3(.06,.30,.32)*exp(-max(p.y-y,0.)/14.)*(.35+f*.2);
   r=mix(eau(p),r,.28+f*.24);c=mix(c,r,m);}}
 return c;}
void main(){
 vec2 p=vec2(gl_FragCoord.x,taille.y-gl_FragCoord.y)/taille*vec2(W,H-y0)+vec2(0.,y0);
 vec3 c=eau(p);
 c=recifs(c,p);
 c+=vec3(.35,.95,.85)*rais(p)*.3;
 float yb=crete(p.x)+(bruit(vec2(p.x/23.,3.))-.5)*4.;
 /* le sable, en perspective : rides, grains, caustiques */
 float ds=p.y-yb;
 if(ds>-1.){
  float z=260./(max(ds,0.)+30.);vec2 s=vec2((p.x-W*.5)*z/4.,z*62.);
  float w=fbm(s/34.)*7.;
  float r0=sin(s.y*.3+w*2.+fbm(s/70.)*16.),rx=sin((s.y+1.6)*.3+w*2.+fbm((s+vec2(0.,1.6))/70.)*16.);
  float pente=(rx-r0)*1.1*smoothstep(.25,.7,fbm(s/120.+5.));
  vec3 n=normalize(vec3((bruit(s/3.)-.5)*.5,pente+(bruit(s/3.+9.)-.5)*.5,1.));
  float diff=clamp(dot(n,normalize(vec3(.35,-.55,.75))),0.,1.);
  vec3 alb=mix(vec3(.66,.47,.27),vec3(.96,.80,.53),fbm(p/47.));
  alb=mix(alb,vec3(.40,.36,.26),smoothstep(.56,.75,fbm(p/29.+11.))*.7);
  float g=h21(floor(p*1.7));alb*=.88+.24*g;alb+=vec3(.35)*step(.985,g);
  float loin=exp(-max(ds,0.)/70.);
  vec3 sab=alb*(vec3(.16,.30,.38)+vec3(1.,1.,.86)*diff*.9);
  sab+=alb*vec3(.9,1.5,1.25)*maille(vec2(s.x,s.y*.8)/21.)*(1.-loin)*1.25;
  sab*=1.-smoothstep(0.,1.,(p.y-SOL-25.)/(H-SOL))*.55;
  sab=mix(sab,eau(p)*1.1,loin*.62);
  c=mix(c,sab,smoothstep(-1.,1.5,ds));}
 /* les roches : un dôme bosselé, éclairé de la surface */
 for(int i=0;i<4;i++){vec4 o=rocs[i];
  vec2 u=vec2((p.x-o.x)/o.z,(o.y-p.y)/o.w);
  if(abs(u.x)>1.5||u.y>1.5||u.y<-.6)continue;
  /* ombre portée sur le sable */
  vec2 om=vec2(u.x+.18,u.y*o.w/(o.z*.28));c*=1.-.6*exp(-dot(om,om)*1.7)*step(yb,p.y);
  float g=fbm(p/(17.*k)+o.x),r=length(vec2(u.x,max(u.y,0.)))+(g-.5)*.34+(bruit(p/9.)-.5)*.05;
  float m=smoothstep(1.008,.992,r)*smoothstep(-.16,-.04,u.y+(g-.5)*.2);
  if(m>0.){
   vec2 q=p/(22.*k)+o.x;float h=fbm(q),hx=fbm(q+vec2(.12,0.))-h,hy=fbm(q+vec2(0.,.12))-h;
   vec3 fa=pierre((p+vec2(g*30.,h*34.))/(vec2(25.,19.)*k)+o.x);
   vec3 n=normalize(vec3(u.x*.9-hx*4.+fa.x*1.1,u.y*.8+hy*4.+fa.y*1.1,sqrt(max(1.-r*r,0.))+.25));
   vec3 L=normalize(vec3(.45,.72,.55));float diff=clamp(dot(n,L),0.,1.);
   vec3 alb=mix(vec3(.17,.19,.18),vec3(.36,.32,.26),fbm(p/44.+3.));
   alb=mix(alb,mix(vec3(.34,.37,.40),vec3(.66,.60,.50),fbm(p/52.+3.)),cal);
   alb=mix(alb,vec3(.30,.12,.22),smoothstep(.56,.76,fbm(p/34.+31.))*.8);
   alb=mix(alb,vec3(.13,.30,.17),smoothstep(.45,.68,fbm(p/30.+57.))*smoothstep(0.,.7,n.y));
   alb*=.88+.24*bruit(p/3.);
   float ao=smoothstep(-.1,.55,u.y)*.65+.35,creux=smoothstep(.0,.13,fa.z);
   vec3 roc=alb*(vec3(.07,.24,.36)+vec3(1.25,1.55,1.35)*diff)*ao*(.55+.45*creux)*(.9+.2*bruit(p/2.6));
   roc*=1.+.35*smoothstep(.93,1.,r)*step(0.,n.y);
   roc+=alb*vec3(1.1,1.8,1.5)*maille(p/(19.*k))*clamp(n.y,0.,1.)*.6;
   roc+=vec3(.25,.8,.8)*pow(1.-clamp(n.z,0.,1.),3.)*clamp(n.y+.3,0.,1.)*.55;
   roc=mix(roc,eau(p),.1+.14*cal+.3*cal*smoothstep(.3,1.,u.y));
   c=mix(c,roc,m);}}
 c+=vec3(.3,.85,.75)*rais(p)*.16;
 /* la neige marine */
 vec2 cel=floor(p/9.);float a=h21(cel);if(a>.93){vec2 q=fract(p/9.)-vec2(h21(cel+3.),h21(cel+7.))*.6-.2;c+=vec3(.5,.9,.9)*smoothstep(.13,0.,length(q))*(a-.93)*5.;}
 /* tons filmiques (ACES), puis gamma doux */
 c*=1.08;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(.86));
 c+=(h21(p*3.1)-.5)/180.;
 gl_FragColor=vec4(c,1.);}`;
let c=null,gl=null,U={},pret=null;
function monter(){
 if(pret!==null)return pret;
 try{c=document.createElement('canvas');gl=c.getContext('webgl',{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true});if(!gl)return pret=false;
  const pr=gl.createProgram();
  for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  for(const n of['taille','W','H','WL','SOL','k','y0','cal','bord','rocs'])U[n]=gl.getUniformLocation(pr,n);
  return pret=true}catch(e){console.warn(e);return pret=false}}
const toile=(w,h)=>{const t=document.createElement('canvas');t.width=w;t.height=h;return t};
/* la ligne du sable : la même que celle du décor peint, pour que les reflets qui dansent tombent juste */
function ligne(W,SOL){const seg=[[0,SOL,.17,SOL-22,.36,SOL],[.36,SOL,.55,SOL+22,.74,SOL+6],[.74,SOL+6,.93,SOL-10,1,SOL-14]],out=new Float32Array(33);
 for(let i=0;i<=32;i++){const x=i/32,s=seg.find(s=>x<=s[4])||seg[2];let a=0,b=1;for(let j=0;j<18;j++){const t=(a+b)/2,px=(1-t)*(1-t)*s[0]+2*(1-t)*t*s[2]+t*t*s[4];px<x?a=t:b=t}out[i]=(1-a)*(1-a)*s[1]+2*(1-a)*a*s[3]+a*a*s[5]}return out}
/* peints : le calque des coraux et objets (fond transparent) */
function composer(peints,W,H,D,WL,SOL,cal){
 if(!monter()||gl.isContextLost())return peints;
 const y0=WL-14,d=Math.min(D,2),w=Math.round(W*d),h=Math.round((H-y0)*d),k=Math.max(.5,Math.min(1.15,(H-WL)/390,W/340));
 c.width=w;c.height=h;gl.viewport(0,0,w,h);
 gl.uniform2f(U.taille,w,h);gl.uniform1f(U.W,W);gl.uniform1f(U.H,H);gl.uniform1f(U.WL,WL);gl.uniform1f(U.SOL,SOL);gl.uniform1f(U.k,k);gl.uniform1f(U.y0,y0);gl.uniform1f(U.cal,cal?1:0);
 gl.uniform1fv(U.bord,ligne(W,SOL));
 /* quatre roches là où poussent les coraux : [centre, pied, demi-largeur, hauteur] */
 gl.uniform4fv(U.rocs,new Float32Array(cal?[-34*k,SOL+50*k,112*k,300*k, W+34*k,SOL+50*k,128*k,390*k, W*.22,SOL+12,26*k,20*k, W*.74,SOL+18,34*k,24*k]
  :[W-34*k,SOL+26*k,78*k,132*k, W-108*k,SOL+40*k,48*k,58*k, 20*k,SOL+30*k,72*k,94*k, 88*k,SOL+42*k,40*k,42*k]));
 gl.drawArrays(gl.TRIANGLES,0,3);
 const fin=toile(peints.width,peints.height),q=fin.getContext('2d'),e=peints.width/W;
 q.drawImage(c,0,y0*e,fin.width,fin.height-y0*e);
 /* la surface reste transparente : on fond le haut dans la mer */
 q.globalCompositeOperation='destination-out';const v=q.createLinearGradient(0,y0*e,0,(WL+36)*e);v.addColorStop(0,'rgba(0,0,0,.6)');v.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=v;q.fillRect(0,y0*e,fin.width,(50)*e);
 /* les objets peints, éclairés d'en haut et posés avec leur ombre */
 const obj=toile(peints.width,peints.height),o=obj.getContext('2d');o.drawImage(peints,0,0);o.globalCompositeOperation='source-atop';
 const l=o.createLinearGradient(0,(SOL-130*k)*e,0,H*e);l.addColorStop(0,'rgba(180,255,240,.30)');l.addColorStop(.35,'rgba(120,220,230,.04)');l.addColorStop(.7,'rgba(4,22,48,.18)');l.addColorStop(1,'rgba(2,10,30,.55)');o.fillStyle=l;o.fillRect(0,0,obj.width,obj.height);
 q.globalCompositeOperation='source-over';q.shadowColor='rgba(1,14,28,.6)';q.shadowBlur=9*e;q.shadowOffsetY=4*e;q.shadowOffsetX=-3*e;q.drawImage(obj,0,0);
 return fin}
return{composer,dispo:monter}})();
