/* les Calanques au couchant : falaises de calcaire, pins, parois sous-marines et gorgones. Indépendant du décor de la Rade. */
(function(){
let g,s=11;const al=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+al()*(b-a);
const lg=(x0,y0,x1,y1,...c)=>{const d=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const rg=(x,y,r,...c)=>{const d=g.createRadialGradient(x,y,0,x,y,r);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
const F=(d,f,a=1)=>{g.globalAlpha=a;g.fillStyle=f;g.fill(new Path2D(d));g.globalAlpha=1};
const S=(d,c,w,a=1)=>{g.globalAlpha=a;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d));g.globalAlpha=1};
const O=(x,y,r,f,a=1)=>{g.globalAlpha=a;g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1};
const E=(x,y,a,b,f,al_=1,rot=0)=>{g.globalAlpha=al_;g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill();g.globalAlpha=1};
const dans=(d,f)=>{g.save();g.clip(new Path2D(d));f();g.restore()};
const toile=(W,H,D,f)=>{const c=document.createElement('canvas');c.width=Math.round(W*D);c.height=Math.round(H*D);g=c.getContext('2d');g.setTransform(D,0,0,D,0,0);s=11;f();return c};

function nuage(x,y,w,a){g.save();g.globalAlpha=a;const c=new Path2D();c.rect(x-w,y-w,2*w,w);g.clip(c);
 const b=[[-.38,0,.14],[-.2,-.07,.2],[.02,-.13,.25],[.24,-.06,.19],[.42,0,.12]];
 for(const[dx,dy,r]of b)O(x+dx*w,y+dy*w,r*w,lg(0,y-w*.38,0,y,'#ffffff','#f4fafd','#bcd9ee'));for(const[dx,dy,r]of b)O(x+dx*w-r*w*.15,y+dy*w-r*w*.2,r*w*.62,'#fff',.55);g.restore()}
function phare(x,y,k){g.save();g.translate(x,y);g.scale(k,k);const c='M-13 0L-8 -104H8L13 0Z';dans(c,()=>{R(-14,-106,28,108,'#fbf8f0');R(-14,-38,28,22,'#d5473f');R(-14,-82,28,22,'#d5473f');R(-14,-106,28,108,lg(-13,0,13,0,'rgba(255,250,225,.3)','rgba(255,250,225,0)','rgba(20,50,90,.4)'))});
 R(-12,-109,24,5,'#27425e');R(-7,-124,14,15,'#bfe4ee');R(-7,-124,4,15,'#f4fdff');R(-.8,-124,1.6,15,'#27425e');F('M-10 -124L0 -137L10 -124Z','#d5473f');F('M-10 -124L0 -137L-1 -124Z','#f06a58');S('M0 -137V-145','#27425e',1.5);g.restore()}

/* ======== les calanques ======== */
const V=()=>'B';
const PAL={
 A:{ciel:['#0f5da8','#3a97d6','#9ad6f0','#eefaf2'],soleil:[.22,.34],halo:'255,248,214',nu:'#ffffff',lum:[250,240,214],mi:[214,198,168],omb:[112,108,122],ocre:[214,158,96],brume:[158,204,228],eau:['#b6ece2','#4fcfc6','#14a6b0','#0b7f98'],ecume:'#f4fffc',pin:['#1c4a34','#2f6b42','#5d9550','#9cc46a'],sens:1},
 B:{ciel:['#2c2f6e','#8a5590','#ef8f74','#ffd690'],soleil:[.5,.86],halo:'255,206,140',nu:'#ffb8a0',lum:[255,196,140],mi:[214,132,112],omb:[78,58,104],ocre:[226,112,72],brume:[222,150,150],eau:['#ffd0a0','#d8907c','#4a7896','#123e66'],ecume:'#fff0dc',pin:['#1a2a30','#2c4038','#566048','#c89860'],sens:-1},
 C:{ciel:['#1c6fb4','#62b4e0','#c4ebf2','#fff6dc'],soleil:[.76,.5],halo:'255,240,196',nu:'#ffffff',lum:[255,236,200],mi:[206,180,146],omb:[86,90,108],ocre:[206,142,82],brume:[176,214,226],eau:['#c8f0dc','#3cc4b4','#0c8c9c','#08647e'],ecume:'#f8fff6',pin:['#163c30','#285c3a','#54864a','#a8c468'],sens:-1}};
const hach=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const bruit=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hach(i,j),b=hach(i+1,j),c=hach(i,j+1),d=hach(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y,n=4)=>{let t=0,a=.5,f=1;for(let k=0;k<n;k++){t+=a*bruit(x*f+k*19,y*f+k*37);f*=2.07;a*=.5}return t};
const born=(v,a,b)=>v<a?a:v>b?b:v,mel=(a,b,t)=>a+(b-a)*t;
/* un pin d'Alep : tronc tordu, houppier en paquets éclairés d'un côté */
function pinA(x,y,t,p,sens,tronc=true){const c=p.pin;if(tronc){S(`M${x} ${y}q${2*t*sens} ${-5*t} ${1*t*sens} ${-10*t}`,'#4a3424',1.5*t,.9)}
 const cy=y-(tronc?11:2)*t,n=Math.round(13+t*5);
 for(let i=0;i<n;i++){const dx=U(-8,8)*t,dy=U(-3.6,2.6)*t-(1-Math.abs(dx)/(8*t))*2*t;E(x+dx,cy+dy,U(2,4)*t,U(1.4,2.6)*t,dy>0?c[0]:c[1])}
 for(let i=0;i<n*.7;i++){const dx=U(-7,7)*t,dy=U(-4.6,0)*t-(1-Math.abs(dx)/(8*t))*2*t;E(x+dx+sens*-1.4*t,cy+dy,U(.8,2)*t,U(.6,1.3)*t,al()<.3?c[3]:c[2],.95)}}
function maquis(x,y,t,p){for(let i=0;i<7;i++)E(x+U(-5,5)*t,y+U(-2.4,1.6)*t,U(1.6,3.4)*t,U(1.2,2.4)*t,p.pin[i<3?0:i<6?1:2])}
/* une paroi de calcaire : relief calculé point par point (arêtes, fissures, strates, coulures) puis éclairé */
function paroi(pts,base,p,o){const D_=1.6,xs=pts.map(q=>q[0]),ys=pts.map(q=>q[1]),x0=Math.floor(Math.min(...xs))-2,x1=Math.ceil(Math.max(...xs))+2,y0=Math.floor(Math.min(...ys))-30,y1=Math.ceil(base)+1;
 const w=Math.ceil((x1-x0)*D_),h=Math.ceil((y1-y0)*D_);if(w<2||h<2)return null;
 const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d');
 q.setTransform(D_,0,0,D_,-x0*D_,-y0*D_);q.beginPath();pts.forEach((v,i)=>i?q.lineTo(v[0],v[1]):q.moveTo(v[0],v[1]));q.closePath();if(o.trou){q.moveTo(o.trou[0][0],o.trou[0][1]);for(const v of o.trou.slice(1))q.lineTo(v[0],v[1]);q.closePath()}q.fillStyle='#000';q.fill('evenodd');
 const im=q.getImageData(0,0,w,h),d=im.data,H_=new Float32Array(w*h),e=o.ech||1,g0=o.graine||1;
 const F_=new Float32Array(w*h);
 const cell=(X,Y,g_)=>{const xi=Math.floor(X),yi=Math.floor(Y);let a=9,b=9,cx=0,cy=0,px=0,py=0;for(let v=-1;v<=1;v++)for(let u=-1;u<=1;u++){const i=xi+u,j=yi+v,fx=i+hach(i+g_,j),fy=j+hach(i,j+g_),q=(X-fx)*(X-fx)+(Y-fy)*(Y-fy);if(q<a){b=a;a=q;cx=i;cy=j;px=fx;py=fy}else if(q<b)b=q}
  return[hach(cx+g_*3,cy)-.5,hach(cx,cy+g_*5)-.5,hach(cx+7,cy+g_),X-px,Y-py,Math.sqrt(b)-Math.sqrt(a)]};
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i;if(!d[k*4+3])continue;const x=x0+i/D_,y=y0+j/D_,wp=fbm(x/(30*e)+g0,y/(30*e))-.5,wq=fbm(x/(12*e),y/(12*e)+g0,3)-.5,xx=x+wp*22*e+wq*7*e+y*(o.pente||0),yy=y+wp*30*e+wq*10*e;
  const A=cell(xx/(17*e),yy/(46*e),g0),B=cell(xx/(6.5*e)+31,yy/(13*e),g0+4);
  const contrefort=fbm(xx/(40*e)+g0*3,y/(150*e),3),vire=bruit(g0+x/(90*e),(y+wp*20*e)/(17*e));
  F_[k]=Math.max(0,.09-A[5])*2.6+Math.max(0,.07-B[5])*1.4;
  H_[k]=contrefort*5.2+(A[0]*A[3]+A[1]*A[4]*.7)*1.5+A[2]*.34+(B[0]*B[3]+B[1]*B[4])*.5-F_[k]*.9+Math.pow(vire,5)*1.6+fbm(x/(3*e),y/(3*e),2)*.16}
 const S_=p.sens,pas=2;
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i,a=d[k*4+3];if(!a)continue;const x=x0+i/D_,y=y0+j/D_;
  const v_=(n,f)=>d[n*4+3]?H_[n]:f;const gx=v_(j*w+Math.min(w-1,i+pas),H_[k])-v_(j*w+Math.max(0,i-pas),H_[k]),gy=v_(Math.min(h-1,j+pas)*w+i,H_[k])-v_(Math.max(0,j-pas)*w+i,H_[k]);
  let l=born(.62+(gx*S_*1.25+gy*.8)*1.15+(fbm(x/(40*e)+g0*3,y/(150*e),3)-.5)*.5-F_[k]*1.5,0,1);l=l*l*(3-2*l)*.55+l*.45;
  let col=l>.55?p.mi.map((v,n)=>mel(v,p.lum[n],(l-.55)/.45)):p.omb.map((v,n)=>mel(v,p.mi[n],l/.55));
  const oc=born((fbm(x/(30*e)+g0*7,y/(55*e),3)-.5)*4.5,0,1)*.68;col=col.map((v,n)=>mel(v,p.ocre[n]*(.55+l*.55),oc));
  const coul=born((bruit(x/(3.6*e)+g0,y/(90*e))-.6)*3.5,0,1)*born(fbm(x/24+4,y/70+g0)*3-1,0,1);col=col.map((v,n)=>mel(v,p.omb[n]*.82,coul*.5));
  const grain=(hach(i,j)-.5)*9;col=col.map(v=>v+grain);
  const pied=born(1-(base-y)/(13*e),0,1);col=col.map((v,n)=>mel(v,[62,68,58][n],Math.pow(pied,1.6)*.85));
  if(j>3&&d[(k-3*w)*4+3]<40)col=col.map((v,n)=>mel(v,p.lum[n],.55));
  col=col.map((v,n)=>mel(v,p.brume[n],born((o.loin||0)+born(1-(base-y)/70,0,1)*(o.loin||0)*.5,0,.9)));
  d[k*4]=col[0];d[k*4+1]=col[1];d[k*4+2]=col[2]}
 q.putImageData(im,0,0);
 /* la végétation : sur les vires et la crête */
 const avant=g;g=q;const loin=o.loin||0,t=(o.pins||1);
 const dedans=(x,y)=>{const i=Math.round((x-x0)*D_),j=Math.round((y-y0)*D_);return i>=0&&j>=0&&i<w&&j<h&&d[(j*w+i)*4+3]>200};
 g.globalAlpha=1;s=(g0*911+17)|0;g.globalCompositeOperation=loin>.3?'source-over':'source-over';
 const n=Math.round((x1-x0)*(y1-y0)/230*(o.vert===undefined?1:o.vert));
 for(let m=0;m<n;m++){const x=U(x0,x1),y=U(y0+30,base-18*e);if(!dedans(x,y))continue;const v=fbm(x/(26*e)+g0*5,y/(15*e),3);if(v<.54)continue;if(v>.63&&al()<.5)pinA(x,y,U(.34,.62)*t,p,S_,al()<.4);else maquis(x,y,U(.5,1)*t,p)}
 for(let i=1;i<pts.length-1;i++){const[x,y]=pts[i];if(y>base-22||al()<(o.crete===undefined?.35:o.crete))continue;pinA(x+U(-3,3),y+4*t,U(.55,1.05)*t,p,S_)}
 g=avant;if(loin){q.save();q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation='source-atop';q.globalAlpha=loin*.45;q.fillStyle=`rgb(${p.brume})`;q.fillRect(0,0,w,h);q.restore()}
 return{c,x0,y0,w:w/D_,h:h/D_,base}}
/* poser la paroi dans la mer : son reflet brisé par les rides, puis elle, puis l'écume au pied */
function poser(f,p,WL){if(!f)return;const k=f.c.height/f.h,fin=Math.min(WL+60,f.base+(f.base-f.y0)*.9);
 for(let y=f.base;y<fin;y+=1.6){const q=(y-f.base)/(fin-f.base),sy=(f.base-(y-f.base)*1.12-f.y0)*k;if(sy<0)break;g.globalAlpha=.62*(1-q*.85);
  g.drawImage(f.c,0,sy,f.c.width,Math.max(1,1.6*k),f.x0+Math.sin(y*.83)*(.8+q*9)+Math.sin(y*.27+f.x0)*q*6,y,f.w,1.9)}g.globalAlpha=1;
 g.drawImage(f.c,f.x0,f.y0,f.w,f.h);
 for(let i=0;i<f.w/5;i++){const x=f.x0+al()*f.w,i_=Math.round((x-f.x0)*k),j=Math.round((f.base-3-f.y0)*k),px=f.c.getContext('2d').getImageData(born(i_,0,f.c.width-1),born(j,0,f.c.height-1),1,1).data;if(px[3]<200)continue;E(x,f.base+U(-.8,1.6),U(2,8),U(.7,1.5),p.ecume,U(.45,.95))}}
/* une crête découpée entre x0 et x1 : hauteur(t) au-dessus de la base */
function profil(x0,x1,base,hf,graine){const p=[[x0,base]];for(let x=x0,i=0;x<=x1+.1;i++){const t=(x-x0)/(x1-x0);p.push([x,base-Math.max(3,hf(t)+(fbm(x/17+graine,graine,3)-.45)*34*Math.min(1,hf(t)/70))]);if(x>=x1)break;x=Math.min(x1,x+5+hach(i,graine)*7)}p.push([x1,base]);return p}
function bateauBlanc(x,y,k){F(`M${x-12*k} ${y}H${x+13*k}L${x+8*k} ${y+5*k}H${x-9*k}Z`,'#f4f6f2');F(`M${x} ${y-30*k}L${x+12*k} ${y-3*k}H${x+1*k}Z`,'#fffaf0');F(`M${x-1*k} ${y-26*k}V${y-3*k}H${x-10*k}Z`,'#e4d8c0');R(x-12*k,y+1*k,25*k,1.2*k,'#c4503c');E(x,y+9*k,10*k,1.4*k,'#ffffff',.5)}
function ciel(W,HZ){const p=PAL[V()];
 R(0,0,W,HZ+2,lg(0,0,0,HZ,...p.ciel));
 const sx=W*p.soleil[0],sy=HZ*p.soleil[1];R(0,0,W,HZ,rg(sx,sy,Math.max(190,W*.7),`rgba(${p.halo},.9)`,`rgba(${p.halo},.26)`,`rgba(${p.halo},0)`));O(sx,sy,V()==='B'?22:15,'#fffbea');
 g.save();if(V()==='B'){for(let i=0;i<16;i++){const x=U(-20,W),y=U(HZ*.12,HZ*.72),l=U(26,110);E(x,y,l,U(1.6,5),i%2?'#ff9c86':'#ffc894',U(.3,.75));E(x+U(-8,8),y-2.4,l*.6,U(1,2.4),'#7a4a86',U(.2,.5))}}
 else{nuage(W*.5,HZ*.42,Math.min(72,HZ*.42),.85);nuage(W*.12,HZ*.2,54,.55);nuage(W*.86,HZ*.14,46,.6)}g.restore()}
function decorCalanques(W,HZ,WL){const p=PAL[V()],h=HZ,e=born(HZ/220,.45,1.5),base=(q)=>HZ+(WL-HZ)*q;
 /* la mer */
 R(0,HZ,W,WL-HZ+80,lg(0,HZ,0,WL,...p.eau));
 /* au loin : les caps dans la brume */
 poser(paroi(profil(W*.12,W*.62,HZ+1,t=>h*.2*Math.sin(Math.PI*t)**.6+h*.05,3),HZ+1,p,{graine:3,ech:.6,loin:.72,pins:.35,vert:.5,crete:.6}),p,WL);
 poser(paroi(profil(W*.44,W*.9,HZ+4,t=>h*.33*Math.sin(Math.PI*Math.min(1,t*.85+.1))**.5,8),HZ+4,p,{graine:8,ech:.7,loin:.45,pins:.45,crete:.5}),p,WL);
 if(V()==='C'){ /* la grande arche */
  poser(paroi(profil(-10,W*.3,base(.16),t=>h*(.62-.5*t*t)+14*Math.sin(t*9),21),base(.16),p,{graine:21,ech:.85*e,loin:.16,pins:.7*e,pente:.15}),p,WL);
  const b=base(.34),L=W*.46,R_=W+12,H_=h*.93,arc=[];const cx=W*.715,ra=W*.19,ry=h*.64;
  const trou=[];for(let i=0;i<=26;i++){const a=Math.PI*(1-i/26),r=1+(hach(i,5)-.5)*.12;trou.push([cx+Math.cos(a)*ra*r*(1+.12*Math.sin(a)),b+3-Math.pow(Math.sin(a),.75)*ry*r])}
  const pts=[[L,b],[L+W*.01,b-H_*.3],[L-W*.01,b-H_*.5],[L+W*.04,b-H_*.74],[W*.62,b-H_*.86],[W*.68,b-H_*.83],[W*.74,b-H_*.96],[W*.82,b-H_*.9],[W*.88,b-H_],[W*.95,b-H_*.93],[R_,b-H_*1.04],[R_,b]];
  poser(paroi(pts,b,p,{graine:34,ech:1.05*e,pins:1.05*e,trou,vert:.8,crete:.15}),p,WL);
  /* la lumière passe sous l'arche */
  g.globalCompositeOperation='lighter';R(cx-ra,b-ry,ra*2,ry+40,rg(cx,b,ry*.9,`rgba(${p.halo},.24)`,`rgba(${p.halo},0)`));g.globalCompositeOperation='source-over';
  }
 else{ const soir=V()==='B';
  /* la paroi de gauche */
  poser(paroi(profil(-12,W*(soir?.34:.4),base(.2),t=>h*(.8*(1-t)**.8+.1)+16*Math.sin(t*10)*(1-t),soir?15:21),base(.2),p,{graine:soir?15:21,ech:.9*e,loin:.14,pins:.75*e,pente:soir?-.2:.18}),p,WL);
  /* la grande falaise de droite, et son éperon */
  poser(paroi(profil(W*.56,W+14,base(.3),t=>h*(.16+.84*Math.min(1,t*1.5)**.75)+14*Math.sin(t*13),soir?44:34),base(.3),p,{graine:soir?44:34,ech:1.1*e,pins:1.05*e,pente:soir?.16:-.14}),p,WL);
  poser(paroi(profil(W*.82,W+14,base(.62),t=>h*.34*Math.min(1,t*2.2)**.6,57),base(.62),p,{graine:57,ech:.8*e,pins:.8*e,crete:.2}),p,WL);
  }
 /* les rides du premier plan, et le soleil sur l'eau */
 s=71;for(let i=0;i<W*.6;i++){const q=Math.pow(al(),1.3),y=HZ+3+q*(WL-HZ),w=3+q*26*al()+q*7,x=U(-20,W);S(`M${x} ${y}q${w/2} ${-.5-q*2.6} ${w} 0`,al()<.62?p.ecume:'#06506a',.45+q*1.4,al()<.62?.3:.18)}
 const sx=W*(V()==='C'?.71:p.soleil[0]);for(let i=0;i<(V()==='B'?230:110);i++){const q=(i*.618)%1,y=HZ+1.5+q*q*(WL-HZ),dx=Math.sin(i*12.9)*(6+q*(V()==='B'?75:44));R(sx+dx,y,1.4+(i%6)+q*7,.7+q*.8,V()==='B'?'rgba(255,214,150,.85)':'rgba(255,252,228,.8)')}
 if(V()!=='B'){for(let i=0;i<4;i++){const x=U(W*.1,W*.9),y=U(HZ*.25,HZ*.75);S(`M${x-6} ${y}q3-4.4 6 0q3-4.4 6 0`,'#fff',1.3,.9)}}}
/* sous la surface : les parois qui plongent, les éboulis blancs, la posidonie */
const EAUX={A:['rgba(96,226,214,.42)','rgba(24,176,188,.94)','#0d8ca4','#08607e','#063852'],B:['rgba(214,150,140,.45)','rgba(58,124,148,.95)','#1c5a82','#103a62','#071c3a'],C:['rgba(90,220,196,.42)','rgba(16,156,164,.95)','#0a7488','#064c66','#042c42']};
function plonge(W,H,WL,SOL,k){const v=V(),prof=H-WL;
 const sousP={A:{lum:[150,232,214],mi:[60,150,158],omb:[14,62,88],ocre:[196,104,108],brume:[24,140,170],pin:['#0c4a44','#14665a','#2a8a68','#62b48a'],sens:1},B:{lum:[176,160,170],mi:[70,96,128],omb:[16,32,68],ocre:[170,80,118],brume:[34,80,118],pin:['#102c40','#1c4452','#346060','#6a8a78'],sens:-1},C:{lum:[140,222,196],mi:[50,132,136],omb:[8,48,70],ocre:[188,112,84],brume:[14,116,140],pin:['#083c36','#10584a','#247c58','#58a878'],sens:-1}}[v];
 const mur=(pts,base,gr,loin,ech)=>{const f=paroi(pts,base,sousP,{graine:gr,ech,loin,vert:.55,crete:1,pins:.5});if(f)g.drawImage(f.c,f.x0,f.y0,f.w,f.h)};
 const flanc=(cote,l,y0,gr,loin,bosse)=>{const X=t=>cote<0?-16+t*l:W+16-t*l,pts=[[X(0),H+6]];for(let i=0;i<=14;i++){const t=i/14;pts.push([X((Math.pow(t,bosse)*.82+.18*Math.min(1,t*5))*(1+(hach(i,gr)-.5)*.34)),y0+(SOL+26-y0)*t+(hach(gr,i)-.5)*14])}pts.push([X(1.12),H+6]);mur(pts,H+6,gr,loin,1.15);
  if(loin<.2){const coul=v==='B'?[['#9c2c48','#dc6a80'],['#a85a2c','#e09a60']]:[['#b42c34','#ee766a'],['#c06c1c','#f4b450']];
   for(const[t,n,h]of cote<0?[[.2,1,28],[.55,0,22]]:[[.14,0,34],[.5,1,24],[.74,0,17]]){const x=X((Math.pow(t,bosse)*.82+.18*Math.min(1,t*5))*.82),y=y0+(SOL+26-y0)*t+6;corail(x,y,h*k,coul[n][0],coul[n][1])}}};
 flanc(-1,W*.42,WL+prof*.3,63,.52,1.4);flanc(1,W*.5,WL+prof*.12,77,.48,1.6);
 if(v==='C'){ /* la grotte, sous l'arche */
  const x=W*.76,y=SOL+16,r=Math.min(W*.23,prof*.24);
  const pts=[];for(let i=0;i<=18;i++){const a=Math.PI*(1-i/18),q=1+(hach(i,9)-.5)*.26;pts.push([x+Math.cos(a)*r*1.5*q,y+10-Math.sin(a)*r*2.3*q])}const trou=[];for(let i=0;i<=16;i++){const a=Math.PI*(1-i/16),q=1+(hach(i,13)-.5)*.2;trou.push([x-r*.15+Math.cos(a)*r*.86*q,y+12-Math.sin(a)*r*1.56*q])}
  g.save();g.beginPath();trou.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.clip();R(x-r*1.6,y-r*2,r*3.2,r*2.3,rg(x+r*.1,y-r*.45,r*1.25,'#00060c','#021a28','#0a5a6c'));
  for(let i=0;i<70;i++)E(x+U(-r,r*.7),y-U(0,r*1.5),U(.5,1.6),U(.5,1.6),'#7ce8d8',U(.1,.5));g.restore();
  const f=paroi(pts,y+12,sousP,{graine:101,ech:.85,loin:.06,vert:.45,crete:1,trou});if(f)g.drawImage(f.c,f.x0,f.y0,f.w,f.h)}
 flanc(-1,W*.24,WL+prof*.48,91,.08,2.2);flanc(1,W*(v==='C'?.17:.29),WL+prof*(v==='C'?.62:.4),95,.08,2)}
/* la posidonie : de longs rubans penchés par le courant */
function posidonie(x,y,h,n,c){for(let i=0;i<n;i++){const dx=U(-14,14),l=h*U(.5,1.1),p=U(4,16),col=c[i%c.length];S(`M${x+dx} ${y}C${x+dx-2} ${y-l*.45} ${x+dx+p*.4} ${y-l*.75} ${x+dx+p} ${y-l}`,col,U(1.6,3),U(.75,1))}}
/* ---------- sous la surface ---------- */
const sable=(W,H,SOL)=>`M0 ${SOL}Q${W*.17} ${SOL-22} ${W*.36} ${SOL}T${W*.74} ${SOL+6}T${W} ${SOL-14}V${H}H0Z`;
/* un rocher : des facettes, des creux, des algues rases et la lumière sur le dessus */
function roc(x,y,a,b,graine){s=graine;const pts=[];for(let i=0;i<=14;i++){const t=Math.PI*(1-i/14),r=1+U(-.11,.11);pts.push([x+Math.cos(t)*a*r,y-Math.pow(Math.sin(t),.72)*b*r])}
 const d='M'+(x-a)+' '+(y+6)+pts.map(p=>'L'+p[0]+' '+p[1]).join('')+'L'+(x+a)+' '+(y+6)+'Z';
 F(d,lg(x-a*.5,y-b,x+a*.4,y,'#84a89c','#4c7076','#22404e','#0e2432'));
 dans(d,()=>{for(let i=1;i<13;i+=2){const p=pts[i];F(`M${p[0]} ${p[1]}L${pts[i+1][0]} ${pts[i+1][1]}L${x+U(-a*.4,a*.4)} ${y-U(b*.1,b*.6)}Z`,i<7?'#dcf6e8':'#04141f',i<7?.16:.24)}
  for(let i=0;i<a*3.4;i++){const px=x+U(-a,a),py=y-U(-4,b*1.05);E(px,py,U(.6,3),U(.5,2.2),['#5f9a6c','#b86a84','#d6b066','#0a2230','#8ac0a8','#7a58a0'][i%6],U(.25,.62))}
  for(let i=0;i<a/5;i++){const px=x+U(-a*.8,a*.8),py=y-U(b*.1,b*.8),r=U(1.6,4.5);E(px,py,r*1.3,r,'#051018',.6);S(`M${px-r} ${py+r*.7}q${r} ${r*.6} ${r*2} 0`,'#a8d0c0',.8,.45)}
  R(x-a,y-b*.45,a*2,b*.6,lg(0,y-b*.45,0,y+6,'rgba(4,18,30,0)','rgba(4,18,30,.55)'))});
 S('M'+pts.slice(1,9).map(p=>p[0]+' '+p[1]).join('L'),'#d8fff0',1.6,.38)}
function corail(x,y,h,c,c2){const br=(x,y,a,l,w,n)=>{const x2=x+Math.sin(a)*l,y2=y-Math.cos(a)*l,mx=x+Math.sin(a)*l*.5+U(-4,4),my=y-Math.cos(a)*l*.5;S(`M${x} ${y}Q${mx} ${my} ${x2} ${y2}`,c,w);S(`M${x-w*.2} ${y}Q${mx-w*.2} ${my} ${x2-w*.2} ${y2}`,c2,w*.35,.85);
  if(n>0){br(x2,y2,a-U(.25,.62),l*.78,w*.7,n-1);br(x2,y2,a+U(.25,.62),l*.78,w*.7,n-1)}else{O(x2,y2,w*.9,c2);O(x2-w*.3,y2-w*.3,w*.35,'#fff',.8)}};br(x,y,U(-.2,.2),h,4.6,3)}
function eponge(x,y,h,w,c,c2){const d=`M${x-w*.7} ${y}C${x-w*.9} ${y-h*.5} ${x-w*1.1} ${y-h*.8} ${x-w} ${y-h}H${x+w}C${x+w*1.1} ${y-h*.8} ${x+w*.9} ${y-h*.5} ${x+w*.7} ${y}Z`;F(d,lg(x-w,0,x+w,0,c2,c,c2));dans(d,()=>{for(let i=0;i<h;i++)O(x+U(-w,w),y-U(0,h),U(.5,1.4),i%2?'#fff':'#3a0c10',.3)});E(x,y-h,w,w*.42,c);E(x,y-h,w*.62,w*.24,'#2a0a18')}
function amphore(x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.rotate(1.22);E(8,2,14,32,'rgba(20,10,0,.3)');F('M-4 -34h8l1 8C14 -20 16 -4 12 10L4 34h-8L-12 10C-16 -4 -14 -20 -5 -26Z',lg(-15,0,15,0,'#f0aa7c','#b0603e','#5a2a1c'));R(-6,-37,12,4,'#c87850');S('M-4 -30C-16 -30 -16 -16 -12 -12M4 -30C16 -30 16 -16 12 -12','#a85838',3);for(const k_ of[-10,2,14])S(`M-12 ${k_}Q0 ${k_+4} 12 ${k_}`,'#f8c8a0',1,.55);for(let i=0;i<34;i++)E(U(-11,11),U(-20,26),U(.8,2.4),U(.8,1.8),i%2?'#8fc0a0':'#3a5a4a',.65);g.restore()}
function etoile(x,y,k,r){g.save();g.translate(x,y);g.scale(k,k*.8);g.rotate(r);E(2,3,15,13,'rgba(30,14,0,.32)');F('M0 -16Q3 -5 5 -4Q10 -7 16 -3Q10 0 8 3Q10 10 9 14Q4 10 0 8Q-4 10 -9 14Q-10 10 -8 3Q-10 0 -16 -3Q-10 -7 -5 -4Q-3 -5 0 -16Z',rg(-3,-4,19,'#d8a878','#a86038','#6c3418'));for(let i=0;i<5;i++){g.rotate(1.2566);for(const d of[4,7.5,11,13.6])O(0,-d,1.25-d*.05,'#ffe8c0')}g.restore()}
function coquille(x,y,k,r){g.save();g.translate(x,y);g.scale(k,k);g.rotate(r);E(1,2,9,4,'rgba(30,14,0,.3)');F('M0 4L-9 -3Q-8 -10 0 -10Q8 -10 9 -3Z',lg(0,-10,0,4,'#fff4e0','#e8b8a0'));for(let i=-3;i<=3;i++)S(`M0 3L${i*2.6} ${-9+Math.abs(i)}`,'#b87868',.8,.6);g.restore()}
/* l'épave et l'ancre, au loin dans le bleu */
function epave(x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.rotate(-.09);
 F('M-96 -8C-70 26 50 30 90 -22L84 -46L70 -28C30 -18 -40 -18 -78 -34Z','#0c4a68');
 S('M-84 -6C-40 10 30 12 80 -22M-76 4C-36 20 30 20 70 -8','#2a7090',2,.6);for(let i=0;i<9;i++)S(`M${-66+i*16} -20q3 18 0 32`,'#08384f',2,.7);
 F('M-22 -20L-10 -96L-6 -96L-12 -20Z','#0c4a68');S('M-30 -78L24 -66','#0c4a68',3.4);F('M-24 -75q10 24 -4 40q18 -8 26 -34Z','#1a5c78',.8);
 for(const px of[18,38,56])O(px,-4,4,'#06283c');g.restore()}
function ancre(x,y,k){g.save();g.translate(x,y);g.scale(k,k);g.rotate(.34);const c='#123c52';S('M0 -44V26',c,7);S('M-16 -28H16',c,5);g.beginPath();g.strokeStyle=c;g.lineWidth=4;g.arc(0,-52,8,0,7);g.stroke();S('M-30 6C-28 26 -12 30 0 28C12 30 28 26 30 6',c,7);F('M-36 12L-30 -2L-22 10Z',c);F('M36 12L30 -2L22 10Z',c);S('M-2 -42V22','#4a90a8',1.6,.7);S('M-2 -30q24 20 6 44','#8a7a50',2,.6);g.restore()}
/* un relief lointain : peint en petit puis agrandi, il devient flou comme dans l'eau */
function lointain(W,H,pas,dessin){const c=document.createElement('canvas');c.width=Math.ceil(W/pas);c.height=Math.ceil(H/pas);const avant=g;g=c.getContext('2d');g.scale(1/pas,1/pas);dessin();g=avant;g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(c,0,0,c.width*pas,c.height*pas)}
function fond(W,H,WL,SOL){
 const prof=H-WL,k=Math.max(.5,Math.min(1.15,prof/390,W/340));
 if(!window.FOND3D){
 R(0,WL-12,W,prof+12,lg(0,WL,0,H,...EAUX[V()]));
 R(0,WL,W,prof,rg(W*.83,WL-40,Math.max(W,prof)*.9,'rgba(190,255,235,.42)','rgba(120,230,230,.12)','rgba(120,230,230,0)'));}
 if(!window.FOND3D)plonge(W,H,WL,SOL,k);
 const P=Math.max(.5,Math.min(1.2,prof/390));
 s=57;for(let i=0;i<W/3;i++){const x=U(0,W),b=SOL-U(-4,20*P);S(`M${x} ${b}q${U(-2,6)} ${-U(8,18)*P} ${U(2,12)} ${-U(16,34)*P}`,i%2?'#12806c':'#0c6458',U(1.2,2.4),.7)}
 /* le sable */
 if(!window.FOND3D){
 const sab=sable(W,H,SOL);F(sab,lg(0,SOL-20,0,H,...(V()==='B'?['#d8c0a4','#a89078','#685c5c','#30303e']:['#f4ecca','#d4c79a','#8a8c6e','#3c5052'])));
 dans(sab,()=>{s=83;for(let j=0;j<(H-SOL+30)/11;j++){const y=SOL-12+j*11+U(-3,3);let d=`M-20 ${y}`;for(let x=-20;x<W+20;x+=U(26,44))d+=`q${U(10,20)} ${U(-6,-2)} ${U(26,44)} ${U(-2,2)}`;S(d,'#7a5c34',1.6,.26);g.save();g.translate(0,2.2);S(d,'#fff6d0',1.3,.34);g.restore()}
  for(let i=0;i<W*2.6;i++)E(U(0,W),U(SOL-24,H),U(.3,1.3),U(.25,.9),['#5a4228','#fff4d4','#a87c4c','#e8a888'][i%4],.5);
  for(let i=0;i<W/22;i++){const x=U(0,W),y=U(SOL+8,H-6),r=U(2,6);E(x+1.5,y+r*.45,r*1.2,r*.6,'#3a2a14',.35);E(x,y,r*1.15,r*.75,['#b8a888','#8c8474','#d8c4a0','#a89078'][i%4]);E(x-r*.3,y-r*.25,r*.5,r*.25,'#fff',.45)}
  R(0,SOL-24,W,H-SOL+24,lg(0,SOL+10,0,H,'rgba(6,30,60,0)','rgba(6,30,60,.55)'))});
 }
 /* les rochers du premier plan et ce qui pousse dessus */
 eponge(W-40*k,SOL-18*k,30*k,6.5*k,'#c89a30','#7c5c14');eponge(W-56*k,SOL-10*k,21*k,5.5*k,'#c89a30','#7c5c14');eponge(30*k,SOL-12*k,26*k,6*k,'#7c5a90','#40285a');
 s=97;for(const[x,y,n,h]of[[.2,24,26,52],[.4,8,14,34],[.66,18,22,46],[.8,48,18,40],[.06,70,20,60],[.94,66,22,58],[.5,80,12,34]])posidonie(W*x,SOL+y*k,h*k,n,V()==='B'?['#1c4a44','#346250','#687a48']:['#0f5c3c','#2c8448','#78a83c','#1a7050']);
 for(let i=0;i<(window.FOND3D?0:W/14);i++){const x=U(0,W),y=U(SOL+2,SOL+90*k),r=U(3,12)*k;E(x+2,y+r*.5,r*1.3,r*.5,'#14303a',.4);E(x,y,r*1.2,r*.8,lg(0,y-r,0,y+r,V()==='B'?'#d8c0bc':'#f4f4dc',V()==='B'?'#4a4a68':'#4c7470'))}
 amphore(W*.57,SOL+36*k,k);
 etoile(W*.45,SOL+56*k,k,.2);etoile(W*.86,SOL+40*k,k*.7,.9);
 coquille(W*.33,SOL+34*k,k,.3);coquille(W*.68,SOL+62*k,k*1.1,-.4);
 for(const[x,y,r]of[[W*.36,SOL+22,8*k],[W*.73,SOL+22,9*k],[W*.30,SOL+44,5.5*k]]){E(x+2,y+r*.5,r*1.5,r*.6,'#2a1a10',.4);for(let i=0;i<34;i++){const t=i*.185;S(`M${x} ${y}L${x+Math.cos(t)*r*2} ${y+Math.sin(t)*r*1.6}`,i%2?'#1c0c34':'#6a44a0',1)}O(x,y,r*.8,rg(x-2,y-3,r,'#8a5cbc','#24103c'))}
}
/* ---------- ce qui vit : la lumière, les reflets sur le sable, les herbes, les anémones ---------- */
/* des filets de lumière, en tuile qui se répète */
function reseauLumiere(){const n=128,c=document.createElement('canvas');c.width=c.height=n;const q=c.getContext('2d'),im=q.createImageData(n,n),pts=[];s=131;for(let j=0;j<5;j++)for(let i=0;i<5;i++)pts.push([(i+U(.1,.9))*n/5,(j+U(.1,.9))*n/5]);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=1e9,b=1e9;const xx=x+Math.sin(y*.147)*3,yy=y+Math.sin(x*.196)*3;for(const p of pts){let dx=Math.abs(xx-p[0]),dy=Math.abs(yy-p[1]);dx=Math.min(dx,Math.abs(n-dx));dy=Math.min(dy,Math.abs(n-dy));const d=dx*dx+dy*dy;if(d<a){b=a;a=d}else if(d<b)b=d}
  const v=Math.max(0,1-(Math.sqrt(b)-Math.sqrt(a))/7),i=(y*n+x)*4;im.data[i]=210;im.data[i+1]=255;im.data[i+2]=236;im.data[i+3]=Math.pow(v,2.4)*255}
 q.putImageData(im,0,0);return c}
let tuile=null;
function semer(W,H,WL,SOL){s=29;const k=Math.max(.5,Math.min(1.1,W/380,(H-WL)/300)),touffes=[];
 for(const[x,y,n,h]of[[.015,58,9,78],[.1,44,7,56],[.19,70,8,64],[.27,30,5,36],[.66,40,5,40],[.76,66,8,62],[.9,52,9,84],[.985,30,7,66]]){const b=[];for(let i=0;i<n;i++)b.push({dx:U(-16,16)*k,h:h*U(.5,1.12)*k,w:U(2.6,4.6)*k,p:U(0,6),pli:U(-12,12)*k,c:i%3});touffes.push({x:x*W,y:Math.min(H+4,SOL+y*k),b})}
 const anemones=[[.155,26,1],[.82,70,.85],[.53,92,.7]].map(([x,y,t],i)=>({x:x*W,y:Math.min(H-6,SOL+y*k),r:t*k,c:[['#a86a7a','#dcc0c4','#5c3040'],['#6a9c8c','#c4dcd0','#264c44'],['#b08458','#dcccac','#64401c']][i],p:i*2.1}));
 const plancton=[];for(let i=0;i<Math.min(90,W*(H-WL)/3600);i++)plancton.push([U(0,W),U(0,H-WL),U(.5,1.7),U(0,6),U(3,11)]);
 const banc=[];for(let i=0;i<34;i++)banc.push([U(-1,1),U(-1,1),U(0,6),U(.6,1.25)]);
 const rais=document.createElement('canvas');rais.width=Math.ceil(W/7);rais.height=Math.ceil((H-WL)/7);
 return{W,H,WL,SOL,k,touffes,anemones,plancton,banc,rais,sab:new Path2D(sable(W,H,SOL))}}
/* à peindre entre le décor et les poissons */
function lumiere(ctx,v,t){const{W,H,WL,SOL,k}=v,prof=H-WL;if(!tuile)tuile=reseauLumiere();
 ctx.save();
 /* le banc de petits poissons, très loin */
 const bx=((t*13)%(W+260))-130,by=WL+prof*.24+Math.sin(t*.3)*prof*.05;ctx.fillStyle='rgba(6,52,82,.42)';
 for(const[dx,dy,p,z]of v.banc){const x=bx+dx*70+Math.sin(t*1.3+p)*6,y=by+dy*26+Math.sin(t*1.7+p*2)*4,l=7*z*k;ctx.beginPath();ctx.moveTo(x+l,y);ctx.quadraticCurveTo(x,y-l*.45,x-l*.6,y);ctx.lineTo(x-l,y-l*.36);ctx.lineTo(x-l,y+l*.36);ctx.lineTo(x-l*.6,y);ctx.quadraticCurveTo(x,y+l*.45,x+l,y);ctx.fill()}
 /* les rais du soleil, dessinés en petit : agrandis, ils sont doux */
 const q=v.rais.getContext('2d'),rw=v.rais.width,rh=v.rais.height;q.clearRect(0,0,rw,rh);q.globalCompositeOperation='lighter';
 for(let i=0;i<9;i++){const x=rw*(i/8*1.25-.05)+Math.sin(t*.23+i*1.7)*rw*.035,w=rw*(.016+.034*((i*.618)%1))*(1+.25*Math.sin(t*.5+i*3)),a=.2+.14*Math.sin(t*.7+i*2.3),l=rh*(.55+.4*((i*.41)%1)),pente=rw*.16+(x/rw-.83)*-rw*.22;
  const d=q.createLinearGradient(0,0,0,l);d.addColorStop(0,`rgba(190,255,232,${a})`);d.addColorStop(1,'rgba(190,255,232,0)');q.fillStyle=d;q.beginPath();q.moveTo(x-w*.5,0);q.lineTo(x+w*.5,0);q.lineTo(x-pente+w*1.7,l);q.lineTo(x-pente-w*1.7,l);q.fill()}
 ctx.globalCompositeOperation='lighter';ctx.imageSmoothingEnabled=true;ctx.drawImage(v.rais,0,WL,rw*7,rh*7);
 /* les reflets qui dansent : sous la surface et sur le sable */
 const motif=ctx.createPattern(tuile,'repeat'),nappe=(y,h,ex,ey,dx,dy,a)=>{ctx.save();ctx.globalAlpha=a;ctx.translate(dx,y+dy);ctx.scale(ex,ey);ctx.fillStyle=motif;ctx.fillRect(-dx/ex-4,-dy/ey,(W+8)/ex,h/ey);ctx.restore()};
 const haut=Math.min(46,prof*.14);
 nappe(WL+3,haut*.5,1.5*k,.34*k,(t*14)%(192*k),0,.32);nappe(WL+3+haut*.5,haut*.6,2*k,.3*k,-(t*9)%(256*k),0,.14);
 ctx.save();ctx.clip(v.sab);
 nappe(SOL-24,H-SOL+24,1.05*k,.46*k,(t*7)%(134*k),Math.sin(t*.6)*4,.3);nappe(SOL-24,H-SOL+24,1.5*k,.6*k,-(t*5)%(192*k),Math.cos(t*.5)*5,.2);
 ctx.restore();ctx.restore();
 /* le plancton qui flotte dans la lumière */
 ctx.fillStyle='#e8fff6';for(const[x,y,r,p,vit]of v.plancton){ctx.globalAlpha=.16+.22*(1+Math.sin(t*1.4+p*3))/2;ctx.beginPath();ctx.arc((x+t*vit+Math.sin(t*.8+p)*6)%W,WL+12+(y+Math.sin(t*.5+p)*9+prof)%prof,r,0,7);ctx.fill()}ctx.globalAlpha=1}
/* à peindre devant les poissons : les herbiers et les anémones */
const VERTS=[['#17503a','#5e9a5c'],['#0c4038','#367c60'],['#2e5a30','#8a9e54']];
function vie(ctx,v,t){ctx.save();
 for(const f of v.touffes){for(const b of f.b){const x=f.x+b.dx,y=f.y,d=Math.sin(t*.9+b.p+f.x*.02)*b.h*.13+b.pli,h=b.h,w=b.w,[c0,c1]=VERTS[b.c],gr=ctx.createLinearGradient(0,y,0,y-h);gr.addColorStop(0,c0);gr.addColorStop(1,c1);ctx.fillStyle=gr;
   ctx.beginPath();ctx.moveTo(x-w,y);ctx.bezierCurveTo(x-w+d*.3,y-h*.4,x-w*1.2+d*.5,y-h*.75,x+d-w*.2,y-h);ctx.quadraticCurveTo(x+d+w*.7,y-h-1,x+d+w*.9,y-h*.94);ctx.bezierCurveTo(x+w*.8+d*.5,y-h*.7,x+w+d*.3,y-h*.36,x+w,y);ctx.fill();
   ctx.strokeStyle='rgba(220,255,190,.34)';ctx.lineWidth=.9;ctx.beginPath();ctx.moveTo(x,y);ctx.bezierCurveTo(x+d*.3,y-h*.4,x+d*.5,y-h*.74,x+d+w*.3,y-h*.95);ctx.stroke()}}
 ctx.lineCap='round';
 for(const a of v.anemones){const r=a.r,[c,clair,sombre]=a.c;ctx.fillStyle=sombre;ctx.beginPath();ctx.ellipse(a.x,a.y,13*r,9*r,0,Math.PI,0);ctx.fill();ctx.fillRect(a.x-13*r,a.y-1,26*r,4*r);
  for(let i=0;i<24;i++){const q=i/23-.5,an=q*3+Math.sin(t*1.5+i*.7+a.p)*.24,l=(19+7*((i*.37)%1))*r,x0=a.x+q*20*r,y0=a.y-5*r,x1=x0+Math.sin(an)*l,y1=y0-Math.cos(an)*l*(i%2?.82:1);
   ctx.strokeStyle=i%2?sombre:c;ctx.lineWidth=3.2*r;ctx.beginPath();ctx.moveTo(x0,y0);ctx.quadraticCurveTo(x0+Math.sin(an*.4)*l*.6+Math.sin(t*2+i)*2,y0-l*.62,x1,y1);ctx.stroke();ctx.fillStyle=clair;ctx.beginPath();ctx.arc(x1,y1,1.9*r,0,7);ctx.fill()}}
 ctx.restore()}
let memo=null;
window.DecorCalanques={peindre(W,H,D,HZ,WL,SOL){const cle=[W,H,D,HZ,WL,SOL].join();if(memo&&memo.cle===cle)return memo.d;const d={haut:toile(W,WL+70,D,()=>{ciel(W,HZ);decorCalanques(W,HZ,WL);g.globalCompositeOperation='destination-out';R(0,WL+10,W,64,lg(0,WL+10,0,WL+68,'rgba(0,0,0,0)','#000'));g.globalCompositeOperation='source-over'}),bas:toile(W,H,D,()=>fond(W,H,WL,SOL)),vivant:semer(W,H,WL,SOL)};memo={cle,d};return d},lumiere,vie};
})();
