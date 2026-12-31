/* L'INDEX VIVANT : le quai vu du ciel. L'eau bouge, les goélands battent des ailes, les dockers marchent, le camion passe.
   Tout est placé en pixels de l'image du décor (1000 × 1613), puis agrandi pour couvrir l'écran. */
(function(){
const IW=1000,IH=1613,PM=1613/30.25;               /* pixels par mètre au sol */
const X=x=>500+x*PM,Y=y=>806.5-y*PM;
window.QUAI=function(boite,moment){
  const c=document.createElement('canvas');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .6s';
  const g=c.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power'});if(!g)return;
  const image=u=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=u});
  const prog=(v,f)=>{const p=g.createProgram();for(const[t,s]of[[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);g.attachShader(p,o)}g.linkProgram(p);const u={},n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);for(let i=0;i<n;i++){const a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}return{p,u,a:g.getAttribLocation(p,'q')}};
  const V='attribute vec2 q;uniform vec4 m;uniform vec2 o,f;varying vec2 v,w;void main(){v=q;vec2 p=q*2.-1.;w=o+vec2(p.x*m.x+p.y*m.z,p.x*m.y+p.y*m.w);gl_Position=vec4(w.x*f.x-1.,1.-w.y*f.y,0.,1.);}';
  const B='precision highp float;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float b(vec2 p){return n(p)*.6+n(p*2.1+7.)*.28+n(p*4.3+3.)*.12;}';
  let fond,sp;try{
    /* le décor : sous le bord du quai, l'image ondule et scintille */
    fond=prog(V,B+`varying vec2 v;uniform sampler2D t;uniform float s,nuit;void main(){vec2 p=v*vec2(1000.,1613.);float eau=smoothstep(1262.,1290.,p.y),pro=smoothstep(1262.,1420.,p.y);
      vec2 a=vec2(b(p*.011+vec2(s*.16,-s*.10))-.5,b(p*.012+vec2(-s*.11,s*.17)+40.)-.5),d=vec2(b(p*.045+vec2(s*.45,s*.2))-.5,b(p*.05-vec2(s*.3,s*.42)+9.)-.5);
      vec2 dep=(a*34.+d*9.)*eau*(.35+.65*pro);dep.y+=eau*(1.-pro)*4.*sin(s*1.1+p.x*.012);vec2 u=clamp(p+dep,vec2(0.,mix(0.,1270.,eau)),vec2(1000.,1612.))/vec2(1000.,1613.);vec3 c=texture2D(t,u).rgb;
      float r1=1.-abs(2.*b(p*vec2(.020,.030)+a*1.5+vec2(s*.12,-s*.09))-1.),r2=1.-abs(2.*b(p*vec2(.026,.022)-a*1.2+vec2(-s*.10,s*.11)+60.)-1.);float mail=pow(r1*r2,9.);
      float ec=pow(b(p*.085+vec2(s*.5,-s*.35)),7.)*b(p*.31+s*.8);c+=eau*(mail*mix(vec3(.17,.23,.21),vec3(.05,.08,.13),nuit)+ec*mix(vec3(1.5),vec3(.9,.7,.45),nuit));
      float nu=smoothstep(.50,.72,b(p*.0021+vec2(-s*.022,-s*.014)));c*=1.-.24*nu*(1.-.6*nuit);gl_FragColor=vec4(c,1.);}`);
    sp=prog(V.replace('varying vec2 v,w;','uniform vec4 r;varying vec2 v,w;').replace('v=q;','v=r.xy+q*r.zw;'),'precision mediump float;varying vec2 v;uniform sampler2D t;uniform vec4 k;void main(){vec4 c=texture2D(t,v);gl_FragColor=vec4(c.rgb*k.rgb,c.a)*k.a;}');
  }catch(e){return}
  const bu=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bu);g.bufferData(g.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),g.STATIC_DRAW);
  const tex=i=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,i);for(const[a,b]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,a,b);return t};
  let D,A,AW,AH,L=0,H=0,k=1,ox=0,oy=0;
  const taille=()=>{const w=boite.clientWidth,h=boite.clientHeight,d=Math.min(2,devicePixelRatio||1);if(!w||w===L&&h===H)return;L=w;H=h;c.width=Math.round(w*d);c.height=Math.round(h*d);k=Math.max(w/IW,h/IH);ox=(w-IW*k)/2;oy=(h-IH*k)*(w>h?.36:.38)};
  const utilise=(p,t)=>{g.useProgram(p.p);g.enableVertexAttribArray(p.a);g.vertexAttribPointer(p.a,2,g.FLOAT,false,0,0);g.bindTexture(g.TEXTURE_2D,t);g.uniform2f(p.u.f,2/L,2/H)};
  /* un acteur : son rectangle dans la planche, sa place dans le décor, son angle, sa taille */
  const pose=(sx,sy,w,h,x,y,a,e,r=1,v=1,b=1,al=1)=>{const C=Math.cos(a)*k*e/2,S=Math.sin(a)*k*e/2;g.uniform4f(sp.u.r,(sx+.5)/AW,(sy+.5)/AH,(w-1)/AW,(h-1)/AH);g.uniform4f(sp.u.m,C*w,S*w,-S*h,C*h);g.uniform2f(sp.u.o,ox+x*k,oy+y*k);g.uniform4f(sp.u.k,r,v,b,al);g.drawArrays(g.TRIANGLE_STRIP,0,4)};
  /* — les acteurs — */
  const marcheur=(t,y,sens,v,tour,dep)=>{const d=((t*v+dep)%tour+tour)%tour,x=sens*(d-tour/2);if(Math.abs(x)>11)return;const i=Math.floor(d/1.2*12)%12+(sens>0?0:12);pose(i%12*170,260+(sens>0?0:130),170,130,X(x+.75),Y(y-.1),0,1)};
  const camion=t=>{/* il arrive, s'arrête un moment au bord du quai, puis repart */const T=26,q=t%T,a=u=>1-Math.pow(1-Math.min(1,Math.max(0,u)),3),b=u=>Math.pow(Math.max(0,u),2.2);const x=q<6?-17+18.6*a(q/6):q<14?1.6:1.6+17*b((q-14)/6);if(x>18)return;const tr=q>5.4&&q<14?.006*Math.sin(t*60):0;pose(0,0,620,260,X(x+.9+tr),Y(-5.75),0,1)};
  /* un goéland suit une grande boucle ; il plane, puis donne quelques coups d'aile */
  const VOL=[{cx:-1.5,cy:7,rx:9.5,ry:6.5,v:.21,p:0,h:5,e:1.05},{cx:2.5,cy:-7,rx:9,ry:5.2,v:-.25,p:2.1,h:3.4,e:.95},{cx:0,cy:1,rx:12.5,ry:11,v:.15,p:4.0,h:7.5,e:1.2}];
  const place=(o,t)=>{const a=t*o.v+o.p;return[o.cx+o.rx*Math.cos(a)+1.2*Math.sin(a*2.3),o.cy+o.ry*Math.sin(a)+.8*Math.cos(a*1.7)]};
  const goelands=(t,ombre)=>{for(const o of VOL){const[x,y]=place(o,t),[x1,y1]=place(o,t+.12),cap=Math.atan2(x1-x,y1-y),ry=t*.31+o.p*3,bat=Math.max(0,Math.sin(ry))>.35,i=bat?Math.floor(t*11+o.p*5)%8:0,sx=i*170;if(ombre)pose(sx,520,170,150,X(x+o.h*.95),Y(y-o.h*.46),cap,o.e*.94,0,0,0,moment==='nuit'?.10:.26);else pose(sx,520,170,150,X(x),Y(y),cap,o.e)}};
  const dessine=t=>{taille();g.viewport(0,0,c.width,c.height);g.disable(g.BLEND);utilise(fond,D);g.uniform1f(fond.u.s,t);g.uniform1f(fond.u.nuit,moment==='nuit'?1:0);g.uniform4f(fond.u.m,IW*k/2,0,0,IH*k/2);g.uniform2f(fond.u.o,ox+IW*k/2,oy+IH*k/2);g.drawArrays(g.TRIANGLE_STRIP,0,4);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);utilise(sp,A);marcheur(t,-.32,1,1.15,27,11);marcheur(t,6.72,-1,1.05,31,20);marcheur(t,-4.55,-1,1.2,38,3);camion(t);goelands(t,true);goelands(t,false)};
  Promise.all([image('assets/index/vide-'+moment+'.webp?v=1'),image('assets/index/vie-'+moment+'.webp?v=1')]).then(([d,a])=>{D=tex(d);A=tex(a);AW=a.width;AH=a.height;boite.appendChild(c);const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;let t=4,p=0;dessine(t);c.style.opacity=1;window.__quai={dessine};if(calme){addEventListener('resize',()=>dessine(t));return}
    requestAnimationFrame(function f(m){requestAnimationFrame(f);if(document.hidden||window.__fige){p=m;return}t+=Math.min(.05,(m-p)/1000||0);p=m;dessine(t)})}).catch(()=>{})};
})();
