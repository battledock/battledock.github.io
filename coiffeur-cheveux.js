/* Les cheveux (mèches simulées en Verlet) et leur rendu WebGL : décor, visage, ombre, mèches. */
'use strict';
window.Cheveux=(()=>{
const MAX=24,SL=9,TEINTES=[null,[.93,.74,.38],[.66,.25,.08],[.95,.36,.62],[.16,.42,.9],[.5,.2,.75],[.035,.03,.04]];
let S=5;const al=()=>(S=(S*16807)%2147483647)/2147483647;
const borne=(v,a,b)=>v<a?a:v>b?b:v;
/* la ligne des cheveux, en coordonnées de tête (y vers le bas, visage de -80 à 80) */
const haie=x=>Math.abs(x)<66?-84+28*Math.pow(x/66,4):4;
const crane=(x,y)=>y<-25?(x/80)**2+((y+25)/97)**2<=1.02:Math.abs(x)<=81;
function creer(){S=5;const m=[];
 /* nuque et arrière : derrière la tête */
 for(let i=0;i<420;i++){const t=i/419,a=Math.PI*(.93+1.14*t),x=Math.cos(a)*(70+al()*10),y=-25+Math.sin(a)*(82+al()*12);m.push({fond:1,x,y:y+al()*8})}
 let n=0;while(n<1500){const x=al()*162-81,y=al()*128-122;if(!crane(x,y)||!(y<haie(x)))continue;m.push({fond:0,x,y});n++}
 /* les tempes, plus fournies : c’est là que se joue le dégradé */
 for(let k=0;k<420;){const x=(k&1?1:-1)*(56+al()*25),y=al()*82-78;if(!crane(x,y)||!(y<haie(x)))continue;m.push({fond:0,x,y});k++}
 m.sort((a,b)=>b.fond-a.fond||(Math.abs(b.x)>60&&b.y>-70)-(Math.abs(a.x)>60&&a.y>-70)||a.y-b.y+(al()-.5)*6);
 const N=m.length,c={N,m,traits:[],len:new Float32Array(N),boucle:new Float32Array(N),vol:new Float32Array(N),col:new Uint8Array(N*MAX),
  px:new Float32Array(N*MAX),py:new Float32Array(N*MAX),qx:new Float32Array(N*MAX),qy:new Float32Array(N*MAX),
  rx:new Float32Array(N*MAX),ry:new Float32Array(N*MAX),dx:new Float32Array(N),dy:new Float32Array(N),actif:1};
 m.forEach((h,i)=>{const s=h.x<0?-1:1;h.zone=h.fond?'fond':(Math.abs(h.x)>60&&h.y>-72)?'cote':'dessus';h.phase=Math.floor((h.x+90)/13)*2.1+Math.floor((h.y+130)/17)*1.3+al()*.7;h.ton=al();h.g=al();
  let ax,ay;if(h.zone==='dessus'){ax=.82+(al()-.5)*.35+h.x*.002;ay=-.5+(al()-.5)*.3+Math.abs(h.x)*.003}else if(h.zone==='cote'){ax=s*(.22+al()*.1);ay=1}else{ax=h.x/80*.7;ay=(h.y+25)/97*.5+.45}
  const d=Math.hypot(ax,ay);c.dx[i]=ax/d;c.dy[i]=ay/d});
 return c}
/* la forme au repos d’une mèche : départ peigné, puis le poids, les boucles et le visage à contourner */
function forme(c,i){const h=c.m[i],o=i*MAX,len=c.len[i],boucle=c.boucle[i],vol=c.vol[i];
 let x=h.x,y=h.y;c.rx[o]=0;c.ry[o]=0;const lourd=borne((len-5)/6,0,1),cx=h.x>-12?1:-1;
 const ex=h.fond?h.x/80*.25:(h.zone==='cote'?(h.x<0?-.12:.12):(h.x<-12?-.3:.3));
 for(let k=1;k<MAX;k++){const w=borne((k-2.5)/3,0,1)*lourd;let ax=c.dx[i]*(1-w)+ex*w,ay=c.dy[i]*(1-w)+w;
  if(vol>0){const nx=h.x/80,ny=(h.y+25)/97;ax+=nx*vol*.8*(1-w);ay+=ny*vol*.8*(1-w)}
  const d=Math.hypot(ax,ay)||1;ax/=d;ay/=d;let X=x+ax*SL,Y=y+ay*SL;
  if(!h.fond&&Y>-62&&Y<104){const larg=Y<-30?70:76;const lim=haie(X);if(Y>lim&&Math.abs(X)<larg&&len>5){const cote=h.zone==='cote'?(h.x<0?-1:1):cx;X=x+cote*SL;Y=Math.min(y,-58)}}
  let ox=0,oy=0;if(boucle>0){const a=boucle*Math.min(1,k/3),t=k*1.45+h.phase;ox=(Math.sin(t)*7.5)*a;oy=(Math.cos(t)-1)*3*a}
  c.rx[o+k]=X+ox-h.x;c.ry[o+k]=Y+oy-h.y;x=X;y=Y}
 c.actif=90}
function poser(c,i){const h=c.m[i],o=i*MAX;for(let k=0;k<MAX;k++){c.px[o+k]=c.qx[o+k]=h.x+c.rx[o+k];c.py[o+k]=c.qy[o+k]=h.y+c.ry[o+k]}}
/* un pas de Verlet ; vent(x,y) ajoute le sèche-cheveux */
function pas(c,t,vent){const brise=Math.sin(t*1.3)*.035+Math.sin(t*3.1)*.02;
 for(let i=0;i<c.N;i++){const h=c.m[i],o=i*MAX,n=Math.min(MAX-1,Math.ceil(c.len[i]));if(n<1)continue;const long=borne(c.len[i]/12,0,1),raide=.42-.3*long,b=brise*(.3+long)*(1+h.g);
  for(let k=1;k<=n;k++){const j=o+k;let x=c.px[j],y=c.py[j],vx=(x-c.qx[j])*.86,vy=(y-c.qy[j])*.86;c.qx[j]=x;c.qy[j]=y;const f=k/n;vx+=b*f;
   if(vent){const dx=x-vent.x,dy=y-vent.y,d2=dx*dx+dy*dy;if(d2<14000){const d=Math.sqrt(d2)||1,F=(1-d2/14000)*3.2*(.3+f)*(.7+.6*Math.sin(t*23+h.g*40+k));vx+=dx/d*F;vy+=dy/d*F-.5*F*.3}}
   x+=vx;y+=vy;
   const tx=c.px[j-1]+c.rx[j]-c.rx[j-1],ty=c.py[j-1]+c.ry[j]-c.ry[j-1];x+=(tx-x)*raide;y+=(ty-y)*raide;
   const dx=x-c.px[j-1],dy=y-c.py[j-1],d=Math.hypot(dx,dy)||1,l=Math.hypot(c.rx[j]-c.rx[j-1],c.ry[j]-c.ry[j-1])||SL;c.px[j]=c.px[j-1]+dx/d*l;c.py[j]=c.py[j-1]+dy/d*l}}}

/* ---------- rendu ---------- */
function rendu(cv){const gl=cv.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:false});
 const prog=(v,f)=>{const P=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'precision mediump float;'+s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));gl.attachShader(P,o)}gl.linkProgram(P);
  const u={},a={};for(let i=0;i<gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(P,i).name;u[n]=gl.getUniformLocation(P,n)}for(let i=0;i<gl.getProgramParameter(P,gl.ACTIVE_ATTRIBUTES);i++){const n=gl.getActiveAttrib(P,i).name;a[n]=gl.getAttribLocation(P,n)}return{P,u,a}};
 const image=prog('attribute vec2 p;uniform vec4 r;uniform vec2 V;varying vec2 uv;void main(){uv=p;vec2 s=r.xy+p*r.zw;gl_Position=vec4(s.x/V.x*2.-1.,1.-s.y/V.y*2.,0,1);}',
  'uniform sampler2D t;varying vec2 uv;uniform float k;void main(){vec4 c=texture2D(t,uv);gl_FragColor=c*k;}');
 const meche=prog(`attribute vec2 p,tg;attribute float s,al;varying float A;attribute vec3 c;uniform vec4 w;uniform vec2 V,d;varying vec2 T,h;varying float S;varying vec3 C;
  void main(){T=tg;S=s;C=c;A=al;h=p+d;vec2 q=w.xy+(p+d)*w.z;gl_Position=vec4(q.x/V.x*2.-1.,1.-q.y/V.y*2.,0,1);}`,
  `uniform sampler2D tete;uniform float ombre,eau;varying vec2 T,h;varying float S,A;varying vec3 C;
  void main(){
   if(A<0.){if(ombre>0.){gl_FragColor=vec4(0);return;}float q=1.-smoothstep(.15,1.,length(T));float k=max(0.,-A)*q*texture2D(tete,(h+vec2(200,170))/vec2(400,460)).a;float n=fract(sin(dot(floor(h*1.3),vec2(12.9,78.2)))*43758.5);k*=.94+.12*n;gl_FragColor=vec4(C*vec3(1.1,.85,.72)*k,k);return;}
   float a=(1.-smoothstep(.3,1.,abs(S)))*A;
   if(ombre>0.){vec2 uv=(h+vec2(200,170))/vec2(400,460);a*=texture2D(tete,uv).a*ombre;gl_FragColor=vec4(.08,.02,.01,1)*a;return;}
   float g=fract(sin(dot(C.rg,vec2(91.7,47.3))+floor(S*2.)*3.1)*437.5);vec3 t=normalize(vec3(T,.25*(g-.5)));vec3 L=normalize(vec3(-.55,-.65,.55)),H=normalize(L+vec3(0,0,1));
   float th=dot(t,H),s2=pow(max(0.,1.-pow(th-.22,2.)),14.),dif=sqrt(max(0.,1.-pow(dot(t,L),2.)));
   float rond=.7+.3*sqrt(max(0.,1.-S*S)),jour=clamp(.95-h.x*.0022-h.y*.0016,.6,1.25);
   float bande=exp(-pow((h.y+98.+h.x*h.x*.006+(g-.5)*14.)/13.,2.));
   vec3 col=C*(.4+.7*dif)*rond*jour*(1.+.55*bande)+vec3(1.,.82,.6)*(s2*C*.2+bande*.018);
   
   col*=1.-.32*eau;col+=vec3(.55,.66,.8)*s2*eau*.12;
   gl_FragColor=vec4(col*a,a);}`);
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,0,1,1,0,1,1]),gl.STATIC_DRAW);
 const tex=img=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);for(const[p,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,p,v);return t};
 const bufF=gl.createBuffer(),bufA=gl.createBuffer();let data=new Float32Array(9*520000),nF=0,nA=0;
 /* les rubans : deux filaments par mèche, affinés vers la pointe */
 function tisser(c,fond,chutes){let v=0;const X=[],Y=[],K=[];
  const somme=(x,y,tx,ty,s,r,g,b,al=alpha)=>{data[v++]=x;data[v++]=y;data[v++]=tx;data[v++]=ty;data[v++]=s;data[v++]=r;data[v++]=g;data[v++]=b;data[v++]=al};let alpha=1;
  /* un voile doux, pour le cheveu ras : sa force suit la longueur */
  const voile=(x,y,R,col,al)=>{const q=(u,w)=>somme(x+u*R,y+w*R,u,w,0,col[0],col[1],col[2],-al);q(-1,-1);q(-1,-1);q(1,-1);q(-1,1);q(1,1);q(1,1)};
  /* un filament : n segments, décalé de dec, raccourci à fin, un point sur saut */
  const ruban=(n,larg,dec,c0,sombre,fin=1,saut=1)=>{const N=Math.max(1,Math.round(n*fin));for(let k=0;;k=Math.min(N,k+saut)){const a=k?k-1:0,b=k<N?k+1:N;let tx=X[b]-X[a],ty=Y[b]-Y[a];const d=Math.hypot(tx,ty)||1;tx/=d;ty/=d;const f=k/N,w=larg*(k===N?.06:1-.6*f*f),e=dec*Math.min(1,f*1.5),x=X[k]-ty*e,y=Y[k]+tx*e,col=K[k]||c0,m=sombre*(.66+.4*Math.min(1,k/4+f*.4)),r=col[0]*m,g=col[1]*m,bl=col[2]*m;
     if(!k)somme(x-ty*w,y+tx*w,tx,ty,1,r,g,bl);somme(x-ty*w,y+tx*w,tx,ty,1,r,g,bl);somme(x+ty*w,y-tx*w,tx,ty,-1,r,g,bl);if(k===N){somme(x+ty*w,y-tx*w,tx,ty,-1,r,g,bl);break}}};
  /* la racine : couvre le crâne sous les mèches, disparaît avec le rasoir */
  /* une seule nappe lisse (grille sans recouvrement) : la densité suit la longueur, sans moiré */
  if(!fond){const P=3.5,NX=58,NY=49,W=new Float32Array(NX*NY),L=new Float32Array(NX*NY),R=10;let teinte=c.naturel;
   for(let i=0;i<c.N;i++){const h=c.m[i],len=c.len[i];if(h.fond||len>=3.5)continue;if(c.col[i*MAX])teinte=TEINTES[c.col[i*MAX]];const gx=(h.x+100)/P,gy=(h.y+135)/P,n=R/P;
    for(let y=Math.max(0,Math.ceil(gy-n));y<NY&&y<=gy+n;y++)for(let x=Math.max(0,Math.ceil(gx-n));x<NX&&x<=gx+n;x++){const w=1-Math.hypot(x-gx,y-gy)/n;if(w>0){W[y*NX+x]+=w;L[y*NX+x]+=w*len}}}
   const A=new Float32Array(NX*NY);for(let k=0;k<NX*NY;k++)if(W[k]>0){const l=L[k]/W[k];A[k]=Math.min(.9,.2+.56*l)*Math.min(1,l*4)*Math.min(1,W[k]/2.2)}
   for(let p=0;p<2;p++){const B=A.slice();for(let y=1;y<NY-1;y++)for(let x=1;x<NX-1;x++){const k=y*NX+x;A[k]=(B[k]*4+2*(B[k-1]+B[k+1]+B[k-NX]+B[k+NX])+B[k-NX-1]+B[k-NX+1]+B[k+NX-1]+B[k+NX+1])/16}}
   const q=(x,y)=>somme(-100+x*P,-135+y*P,0,0,0,teinte[0],teinte[1],teinte[2],-A[y*NX+x]);
   /* bandes de triangles (TRIANGLE_STRIP) : une par ligne, reliées par des sommets doublés */
   for(let y=0;y<NY-1;y++){let a=NX,b=-1;for(let x=0;x<NX;x++)if(A[y*NX+x]+A[y*NX+NX+x]>.002){a=Math.min(a,x);b=x}if(b<0)continue;a=Math.max(0,a-1);b=Math.min(NX-1,b+1);q(a,y);for(let x=a;x<=b;x++){q(x,y);q(x,y+1)}q(b,y+1)}}
  if(!fond)for(let i=0;i<c.N;i++){const h=c.m[i],len=c.len[i];if(len<3.5)continue;K.length=0;const t=c.col[i*MAX],nx=h.x/80,ny=(h.y+25)/97,bord=nx*nx+ny*ny>.62,ux=bord?nx:c.dx[i],uy=bord?ny:c.dy[i];X[0]=h.x-ux*2;Y[0]=h.y-uy*2;X[1]=h.x+ux*4;Y[1]=h.y+uy*4;X[2]=h.x+ux*9;Y[2]=h.y+uy*9;ruban(2,3.2,0,t?TEINTES[t]:c.naturel,.85)}
  for(let i=0;i<c.N;i++){const h=c.m[i];if(!!h.fond!==fond)continue;const len=c.len[i];if(len<=0)continue;const o=i*MAX,plein=Math.floor(len),reste=len-plein;let n=0;K.length=0;
   const teinte=k=>{const t=c.col[o+k];return t?TEINTES[t]:c.naturel};
   for(let k=0;k<=plein&&k<MAX;k++){X[n]=c.px[o+k];Y[n]=c.py[o+k];K[n]=teinte(k);n++}
   if(reste>.04&&plein<MAX-1){const j=o+plein,f=len<.6?Math.max(reste,.28):reste;X[n]=c.px[j]+(c.px[j+1]-c.px[j])*f;Y[n]=c.py[j]+(c.py[j+1]-c.py[j])*f;K[n]=teinte(plein+1);n++}
   if(n<2)continue;const m=(fond?.62:1)*(.8+.4*h.ton),saut=c.boucle[i]>.05||len<8?1:2,nat=c.naturel,dg=h.g-.5,dt=h.ton-.5;
   if(len<=1.5){alpha=Math.min(.75,.06+len*len*.32);ruban(n-1,.5,0,nat,m);if(len>.9)ruban(n-1,.4,(h.g-.5)*9,nat,m*1.2);alpha=1;continue}
   if(fond){ruban(n-1,2.6,0,nat,m,1,saut);ruban(n-1,.8,dg*10,nat,m*1.25,.9,saut);continue}
   /* un cœur étroit, puis des cheveux fins de longueurs et de teintes différentes */
   ruban(n-1,1.15,0,nat,m*.92,1,saut);ruban(n-1,.55,dg*9,nat,m*1.3,.93+h.ton*.07,saut);ruban(n-1,.5,dt*14,nat,m*.8,.85+h.g*.15,saut);if(len<12)ruban(n-1,.38,-dg*17-dt*4,nat,m*1.6,.8+h.ton*.2,saut);ruban(n-1,.32,dt*22+dg*6,nat,m*1.1,.9+h.g*.18>1?1:.9+h.g*.1,saut)}
  /* le trait : la peau à nu, par-dessus les mèches voisines */
  if(!fond&&c.peau)for(const[ax,ay,bx,by]of c.traits){const n=8;K.length=0;for(let k=0;k<=n;k++){X[k]=ax+(bx-ax)*k/n;Y[k]=ay+(by-ay)*k/n}const tx=bx-ax,ty=by-ay,d=Math.hypot(tx,ty)||1;ruban(n,1.1,0,c.peau,.9);for(let k=0;k<=n;k++){X[k]+=-ty/d*.3;Y[k]+=tx/d*.3}}
  if(chutes&&!fond)for(const p of chutes){const n=p.x.length-1;K.length=0;for(let k=0;k<=n;k++){X[k]=p.x[k]+p.ox;Y[k]=p.y[k]+p.oy}ruban(n,1,0,p.col,1)}
  return Math.min(v,data.length)/9}
 function poil(buf,n,w,dec,ombre,t){gl.useProgram(meche.P);gl.bindBuffer(gl.ARRAY_BUFFER,buf);const a=meche.a;for(const[k,nb,o]of[['p',2,0],['tg',2,8],['s',1,16],['c',3,20],['al',1,32]]){gl.enableVertexAttribArray(a[k]);gl.vertexAttribPointer(a[k],nb,gl.FLOAT,false,36,o)}
  gl.uniform4f(meche.u.w,w.x,w.y,w.k,0);gl.uniform2f(meche.u.V,w.W,w.H);gl.uniform2f(meche.u.d,dec[0],dec[1]);gl.uniform1f(meche.u.ombre,ombre);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(meche.u.tete,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,n);for(const k in a)gl.disableVertexAttribArray(a[k])}
 function carre(P){gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(P.a.p);gl.vertexAttribPointer(P.a.p,2,gl.FLOAT,false,0,0)}
 function img(t,x,y,w,h,V){gl.useProgram(image.P);carre(image);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(image.u.t,0);gl.uniform4f(image.u.r,x,y,w,h);gl.uniform2f(image.u.V,V.W,V.H);gl.uniform1f(image.u.k,1);gl.drawArrays(gl.TRIANGLES,0,6);gl.disableVertexAttribArray(image.a.p)}
 /* vue : {W,H,x,y,k} position et échelle de la tête à l’écran (pixels CSS) */
 function dessiner(c,vue,fondTex,teteTex,temps,chutes,eau=0){gl.useProgram(meche.P);gl.uniform1f(meche.u.eau,eau);const W=cv.width,H=cv.height;if(!W||!H)return;
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,W,H);gl.disable(gl.BLEND);
  /* le miroir du décor (515,930 dans l’image 1030×2150) se cale sur la tête */
  let s=Math.max(vue.k/2.25,vue.W/1030,vue.H/2150);const bx=Math.min(0,Math.max(vue.W-1030*s,vue.x-515*s)),by=Math.min(0,Math.max(vue.H-2150*s,vue.y-930*s));
  img(fondTex,bx,by,1030*s,2150*s,vue);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  nA=tisser(c,true,null);gl.bindBuffer(gl.ARRAY_BUFFER,bufA);gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,nA*9),gl.DYNAMIC_DRAW);
  if(nA)poil(bufA,nA,vue,[0,0],0,teteTex);
  img(teteTex,vue.x-200*vue.k,vue.y-170*vue.k,400*vue.k,460*vue.k,vue);
  nF=tisser(c,false,chutes);gl.bindBuffer(gl.ARRAY_BUFFER,bufF);gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,nF*9),gl.DYNAMIC_DRAW);
  if(nF){poil(bufF,nF,vue,[4,8],.2,teteTex);poil(bufF,nF,vue,[0,0],0,teteTex)}
  gl.disable(gl.BLEND)}
 return{gl,tex,dessiner}}
return{MAX,SL,TEINTES,creer,forme,poser,pas,rendu,haie}})();
