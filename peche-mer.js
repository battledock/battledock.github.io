/* La pêche (peche.html) : la mer de la Grande Sortie vue depuis le bateau (houle en relief, ciel HDR reflété,
   éclats du soleil, écume), la lumière volumétrique et l'étalonnage. Ne sert qu'à peche.js. */
'use strict';
window.MerCote=(()=>{
const FS=`
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 taille,vue;uniform float T,vent,f,hc,sx,sh,cal;
float h21(vec2 p){p=mod(p,289.);vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float bruit(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*bruit(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return v/.875;}
float houle(vec2 p){const vec2 d=vec2(.92,-.39);vec2 q=vec2(dot(p,d),dot(p,vec2(-d.y,d.x))*.55);
 vec2 w=vec2(bruit(q/170.+T*.05),bruit(q/170.+31.-T*.04));
 return bruit(q/74.+w*1.3-vec2(T*.42,0.))*.56+bruit(q/31.+w*2.-vec2(T*.66,T*.12))*.31+bruit(p/13.+w*3.+vec2(-T*.9,T*.55))*.13;}
float relief(vec2 p){float w=bruit(p/170.+vec2(T*.04,-T*.03))*3.4,
  a=.5+.5*cos(dot(p,vec2(.0164,.0386))-T*1.5+w),b=.5+.5*cos(dot(p,vec2(-.0362,.0601))-T*2.2+w*1.7+2.),
  g=bruit(p/115.+vec2(-T*.22,T*.09)),k=bruit(p/70.+vec2(-T*.35,T*.14)+31.);
 return a*a*a*(.45+.55*g)*.74+b*b*k*.17+bruit(p/52.+vec2(-T*.5,T*.2)+9.)*.09;}
vec3 soleil(){return normalize(vec3(sx,-1.,sh));}
vec3 ciel(vec3 r){float z=clamp(r.z,0.,1.);
 vec3 c=mix(vec3(.82,.93,.98),vec3(.09,.36,.70),pow(z,.55));
 vec2 q=r.xy/(z+.3)*2.1+vec2(T*.018,-T*.006);float n=fbm(q),nu=smoothstep(.46,.76,n);
 c=mix(c,mix(vec3(.74,.82,.92),vec3(1.2,1.18,1.14),smoothstep(.55,.8,n)),nu*(.85-.3*vent));
 float s=max(dot(r,soleil()),0.);
 c+=vec3(1.,.93,.74)*(pow(s,500.)*9.+pow(s,50.)*.55+pow(s,8.)*.1)*(1.-nu*.6);
 return c;}
void main(){
 vec2 e=vec2(gl_FragCoord.x,taille.y-gl_FragCoord.y)/taille*vue;
 float bas=max(e.y,.6),z=min(hc*f/bas,2600.),pres=clamp(bas/46.,0.,1.);
 vec2 p=vec2((e.x-vue.x*.5)*z/f,-z);
 float amp=17.*(1.+.8*vent),H0=relief(p),E=5.,
  Hx=(relief(p+vec2(E,0.))-H0)*amp/E,Hy=(relief(p+vec2(0.,E))-H0)*amp/E;
 float h=houle(p),hx=houle(p+vec2(2.6,0.))-h,hy=houle(p+vec2(0.,2.6))-h,force=mix(1.,1.7,vent)*mix(.25,1.,pres);
 float att=mix(.2,1.,pres);
 vec3 n=normalize(vec3(-Hx*1.2*att-hx*10.*force,-Hy*1.2*att-hy*10.*force,1.));
 vec3 V=normalize(vec3(-p.x,z,hc)),R=reflect(-V,n);R.z=abs(R.z);
 vec3 fondu=mix(vec3(.012,.25,.43),vec3(.012,.34,.44),cal);
 vec3 col=mix(fondu,fondu*1.5,pres*.35);
 float jour=dot(n,normalize(vec3(.45,-.4,.7)));
 col*=.45+1.05*clamp(jour,0.,1.);
 col+=vec3(.0,.24,.24)*smoothstep(.45,.95,H0)*att;
 float F=clamp(.05+.95*pow(1.-clamp(dot(n,V),0.,1.),4.),0.,.78);
 col=mix(col,ciel(R),F);
 col+=vec3(1.,.9,.66)*pow(max(dot(R,soleil()),0.),90.)*1.6;
 float mousse=smoothstep(.52-.14*vent,.78-.12*vent,H0)*smoothstep(.5,.76,fbm(p/8.-vec2(T*1.1,-T*.45)))*pres;
 col=mix(col,vec3(.92,.98,.98),mousse*.85);
 col*=1.-smoothstep(.56,.78,fbm(p/240.-vec2(T*.19,-T*.08)))*.13;
 col=mix(col,vec3(.70,.85,.92),(1.-smoothstep(0.,26.,e.y))*.75);
 col=mix(col,col*vec3(.45,.55,.72),vent*.7);
 vec3 fortes=max(col-.75,0.);col=min(col,vec3(.75))+fortes/(1.+fortes*3.2)*(1.+fortes*.5);
 gl_FragColor=vec4(col,1.);}`;
const c=document.createElement('canvas');let gl=null,U={},perdu=false,lent=false,avant=0,moy=16,n=0;
function monter(){const pr=gl.createProgram();
 for(const[t,s]of[[gl.VERTEX_SHADER,'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'],[gl.FRAGMENT_SHADER,FS]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(pr,o)}
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 for(const k of['taille','vue','T','vent','f','hc','sx','sh','cal'])U[k]=gl.getUniformLocation(pr,k)}
try{gl=c.getContext('webgl',{alpha:false,antialias:false,depth:false});if(gl){monter();
 c.addEventListener('webglcontextlost',e=>{e.preventDefault();perdu=true});c.addEventListener('webglcontextrestored',()=>{try{monter();perdu=false}catch(e){}})}}catch(e){console.warn(e);gl=null}
/* la mer, de l'horizon HZ à la ligne d'eau WL ; sans WebGL l'ancienne mer peinte reste */
function mer(g,W,HZ,WL,t,D,vent,cal){
 const m=performance.now();if(avant){moy=moy*.95+Math.min(100,m-avant)*.05;if(++n>180&&moy>26)lent=true}avant=m;
 if(!gl||perdu||gl.isContextLost())return;
 const h=WL-HZ+12,res=Math.min(D,lent?.7:1.25),w=Math.round(W*res),hh=Math.round(h*res),f=W*1.1,sy=Math.max(30,HZ*.3);
 if(c.width!==w||c.height!==hh){c.width=w;c.height=hh;gl.viewport(0,0,w,hh)}
 gl.uniform2f(U.taille,w,hh);gl.uniform2f(U.vue,W,h);gl.uniform1f(U.T,t%3600);gl.uniform1f(U.vent,vent);gl.uniform1f(U.f,f);
 gl.uniform1f(U.hc,130*(WL-HZ)/f);gl.uniform1f(U.sx,W*.33/f);gl.uniform1f(U.sh,(HZ-sy)/f);gl.uniform1f(U.cal,cal?1:0);
 gl.drawArrays(gl.TRIANGLES,0,3);g.drawImage(c,0,HZ,W,h)}
const toile=(w,h,f)=>{const t=document.createElement('canvas');t.width=w;t.height=h;f(t.getContext('2d'));return t};
let rai=null,vig=null;
/* les rayons qui tombent du soleil, sur le ciel, la mer puis sous la surface */
function lumiere(g,W,H,HZ,WL,t,vent){
 if(!rai)rai=toile(64,256,q=>{const d=q.createLinearGradient(0,0,64,0);d.addColorStop(0,'rgba(255,244,214,0)');d.addColorStop(.5,'rgba(255,244,214,1)');d.addColorStop(1,'rgba(255,244,214,0)');q.fillStyle=d;q.fillRect(0,0,64,256);
   q.globalCompositeOperation='destination-in';const v=q.createLinearGradient(0,0,0,256);v.addColorStop(0,'rgba(0,0,0,1)');v.addColorStop(.55,'rgba(0,0,0,.45)');v.addColorStop(1,'rgba(0,0,0,0)');q.fillStyle=v;q.fillRect(0,0,64,256)});
 const x=W*.83,y=Math.max(30,HZ*.3),L=H*.95,clair=1-vent*.85;g.save();g.globalCompositeOperation='screen';
 for(let i=0;i<7;i++){const a=-.12+i*.19+Math.sin(t*.11+i*2.1)*.035,l=26+(i*53%60),k=.5+.5*Math.sin(t*(.23+i*.04)+i*1.9);
  g.save();g.translate(x,y);g.rotate(a);g.globalAlpha=(.05+.15*k)*clair;g.drawImage(rai,-l/2,0,l,L);g.restore()}
 const r=g.createRadialGradient(x,y,0,x,y,W*.75);r.addColorStop(0,'rgba(255,240,200,.34)');r.addColorStop(1,'rgba(255,240,200,0)');g.globalAlpha=clair;g.fillStyle=r;g.fillRect(0,0,W,WL+W*.5);
 g.restore()}
/* l'étalonnage : contraste, noirs bleutés, lumières chaudes contre ombres froides, bords assombris */
function etalonnage(g,cv,W,H){g.save();
 if(!lent){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='soft-light';g.globalAlpha=.36;g.drawImage(cv,0,0);g.restore();g.save()}
 g.globalCompositeOperation='lighten';g.fillStyle='#04152a';g.fillRect(0,0,W,H);
 const d=g.createLinearGradient(W,0,0,H);d.addColorStop(0,'#ffcf80');d.addColorStop(.5,'#808080');d.addColorStop(1,'#12808f');g.globalCompositeOperation='soft-light';g.globalAlpha=.45;g.fillStyle=d;g.fillRect(0,0,W,H);
 if(!vig)vig=toile(128,256,q=>{q.scale(1,2);const v=q.createRadialGradient(64,60,34,64,64,100);v.addColorStop(0,'rgba(255,255,255,1)');v.addColorStop(1,'rgba(92,98,128,1)');q.fillStyle=v;q.fillRect(0,0,128,128)});
 g.globalCompositeOperation='multiply';g.globalAlpha=.5;g.drawImage(vig,0,0,W,H);g.restore()}
return{mer,lumiere,etalonnage}})();
