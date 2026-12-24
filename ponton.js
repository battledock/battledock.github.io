(function(){
const W=180,H=390;
const al=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const N='#1d0f10';
const HZ=196,SOL=262,SX=126;
let D=true;   /* jour ou soir */
function toile(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;return [c,g]}
function outils(g){
 const R=(x,y,l,n,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(l),Math.round(n))};
 const rond=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const l=Math.round(rx*Math.sqrt(Math.max(0,1-(y*y)/(ry*ry+ry*.6))));R(cx-l,cy+y,l*2,1,c)}};
 const halo=(x,y,r,c,a)=>{const h=g.createRadialGradient(x,y,0,x,y,r),[u,v,w]=hex(c);h.addColorStop(0,`rgba(${u},${v},${w},${a})`);h.addColorStop(.5,`rgba(${u},${v},${w},${a*.35})`);h.addColorStop(1,`rgba(${u},${v},${w},0)`);g.fillStyle=h;g.fillRect(x-r,y-r,2*r,2*r)};
 return {R,rond,halo};
}
function ciel(g,gn){
 const{R,rond,halo}=outils(g);
 const C=D?['#2f7fd0','#3b8cd8','#4a99de','#5aa6e3','#6cb3e8','#7fc0ec','#93ccef','#a7d7f1','#b9e0f2','#c9e8f3','#d8eef2','#e6f4f0']:['#121338','#1b1b4a','#2b2360','#452c6e','#663673','#8e4274','#b9526c','#dd6c5e','#f48d54','#ffb257','#ffd46c','#ffeb9c'];
 const Y=[0,30,56,82,104,124,142,157,170,180,188,193,HZ];
 C.forEach((c,i)=>{R(0,Y[i],W,Y[i+1]-Y[i],c);if(i<C.length-1)for(let k=0;k<3;k++){const y=Y[i+1]-3+k,p=[4,2,2][k];for(let x=(k===2?1:0);x<W;x+=p)R(x,y,k===1?1:1,1,C[i+1])}});
 for(let i=0;i<(D?0:90);i++){const x=al(i)*W,y=al(i+50)*al(i+50)*110;R(x,y,1,1,i%4?'#b9b0e8':'#fff8e0');if(i%17===0){R(x-1,y,3,1,'#fff8e0');R(x,y-1,1,3,'#fff8e0')}}
 /* le soleil qui se couche */
 if(D){halo(62,48,50,'#fffbe0',.9);rond(62,48,11,11,'#fff6b8');rond(62,48,8,8,'#fffdf0')}else{halo(SX,HZ-6,95,'#ffcf70',.75);rond(SX,HZ-5,19,19,'#ffe58a');rond(SX,HZ-5,16,16,'#fff6c4');rond(SX,HZ-7,11,11,'#fffdf0')}
 /* nuages : corps sombre, ventre éclairé par le soleil */
 const N2=outils(gn);
 const nuage=(cx,cy,l,h,corps,clair,bord)=>{if(D){corps='#f4fbff';clair='#dcecf8';bord='#b8d4ee'}const bulles=[];for(let i=0;i<9;i++){const t=i/8-.5;bulles.push([cx+t*l,cy-(i%2?(1-4*t*t)*h*.8+al(cx+i)*4:2),Math.round((i%2?l/9:l/13)+al(i*3+cy)*4)])}
  const[c,q]=toile(W,HZ),o=outils(q);for(const[x,y,r]of bulles)o.rond(Math.round(x),Math.round(y),r,Math.round(r*.72),corps);
  q.clearRect(0,cy+2,W,HZ);const d=q.getImageData(0,0,W,HZ).data,plein=(x,y)=>x>=0&&y>=0&&x<W&&y<HZ&&d[(y*W+x)*4+3]>0;
  for(let y=0;y<=cy+2;y++)for(let x=0;x<W;x++){if(!plein(x,y))continue;let col=corps;if(!plein(x,y+1)||!plein(x,y+2))col=bord;else if(!plein(x,y+4))col=clair;else if(!plein(x,y-1)||!plein(x-1,y-2))col=mix(corps,D?'#ffffff':'#e8a0c0',.28);N2.R(x,y,1,1,col)}
  N2.R(cx-l*.55,cy+4,l*.5,1,bord);N2.R(cx+l*.1,cy+5,l*.35,1,clair)};
 nuage(36,92,56,11,'#4a2f6c','#9a4c7c','#f08a70');nuage(146,70,46,9,'#3c2a68','#7c4078','#d86a78');nuage(104,132,62,9,'#7a3c72','#d8646a','#ffb46a');nuage(20,152,44,6,'#8c4470','#e8805e','#ffc86a');nuage(164,160,40,5,'#b85868','#ff9c5a','#ffdc80');
 /* les collines */
 const crete=(pts,c,rim,base)=>{for(let x=pts[0][0];x<pts[pts.length-1][0];x++){let i=0;while(pts[i+1][0]<=x)i++;const[a,b]=pts[i],[d,e]=pts[i+1],y=Math.round(b+(e-b)*(x-a)/(d-a)+al(x*.37)*2);R(x,y,1,base-y,c);R(x,y,1,1,rim)}};
 crete([[0,168],[30,162],[56,172],[104,168],[126,188],[150,192],[181,HZ]],D?'#8fb4c8':'#6a3a68',D?'#cfe0e4':'#d87870',HZ);
 crete([[0,182],[22,176],[46,180],[72,172],[96,182],[118,189],[134,HZ]],D?'#6e9a6a':'#3a2150',D?'#a8cc84':'#b85a6e',HZ);
 /* la ville au bord de l'eau */
 for(let x=0,i=0;x<132;i++){const l=7+Math.floor(al(i*5)*6),h=7+Math.floor(al(i*9)*9),y=HZ-h,c=(D?['#f0d8b0','#e8b088','#f4e8d0','#d89878']:['#5a2c50','#6e3454','#4a2450','#7c3c50'])[i%4];
  R(x,y,l,h,c);R(x+l-2,y,2,h,mix(c,D?'#ffffff':'#ffb070',.45));R(x,y,1,h,D?'#8a6458':'#2a1438');for(let k=0;k<3;k++)R(x+k,y-1-k,l-2*k,1,D?(k<2?'#c8603c':'#f09060'):(k<2?'#a8443c':'#d86a48'));
  for(let yy=y+2;yy<HZ-2;yy+=4)for(let xx=x+2;xx<x+l-2;xx+=3)R(xx,yy,1,2,D?(al(xx*7+yy)>.5?'#4a6a90':'#6a90b0'):al(xx*7+yy)>.5?(al(xx+yy)>.5?'#ffe07a':'#ffa850'):'#2a1438');x+=l}
 R(0,HZ-1,134,1,D?'#7a6a60':'#2a1438');
 /* le phare au bout de la digue */
 R(146,HZ-3,34,3,D?'#7a7480':'#2c1844');R(162,HZ-26,6,23,'#f4e4d0');R(162,HZ-26,2,23,'#c8a8b0');R(162,HZ-18,6,4,'#b83c44');R(162,HZ-9,6,3,'#b83c44');R(161,HZ-30,8,4,'#2c1844');R(163,HZ-29,4,2,'#fff6c4');R(163,HZ-32,4,2,'#b83c44');if(!D)halo(165,HZ-28,20,'#fff0b0',.8);
}
function mer(g,decor){
 const{R,halo}=outils(g);
 const C=D?['#a8e0e8','#80d0e0','#5cc0d8','#44accf','#3498c4','#2a86b8','#2274a8','#1c6296','#165284','#104270']:['#ffb96a','#e8826a','#b25c74','#7c4476','#53356c','#3a2c60','#2a2656','#1e214c','#161c42','#101638'];
 const Y=[HZ,199,204,211,220,232,248,268,298,338,H];
 C.forEach((c,i)=>R(0,Y[i],W,Y[i+1]-Y[i],c));
 /* le décor se reflète, ligne par ligne, avec le clapot */
 g.globalAlpha=.5;for(let y=HZ;y<HZ+58;y++){const d=y-HZ,dx=Math.round(Math.sin(d*1.1)*(d*.07)+Math.sin(d*.37)*1.5);if(d>24&&d%3===2)continue;g.globalAlpha=.55*(1-d/64);g.drawImage(decor,0,HZ-1-d,W,1,dx,y,W,1)}g.globalAlpha=1;
}
function barque(g,x,y,s,c){
 g.save();
 const{R}=outils(g),L=26*s;
 for(let j=0;j<7*s;j++){const t=j/(7*s),a=x+t*t*5*s,b=x+L-t*t*7*s;R(a-1,y+j,b-a+2,1,N);R(a,y+j,b-a,1,j<1?'#ffd9a0':j<2*s?'#eee0c8':j<5*s?c:'#8a2830')}
 R(x,y-1,L,1,N);R(x-1,y-3,2,3,N);R(x+L*.45,y-24*s,1,23*s,N);R(x+L*.45+1,y-24*s,1,23*s,'#e8a860');R(x+L*.45+2,y-22*s,1,17*s,'#f4e0c4');for(let j=0;j<17*s;j+=1)R(x+L*.45+2,y-22*s+j,3+Math.sin(j*.3)*1.5,1,'#e8ceb0');R(x+L*.45,y-26*s,4*s,2*s,'#d8423c');
 g.globalAlpha=.45;for(let j=1;j<12;j+=2)R(x+3+Math.sin(j)*2,y+7*s+j,L-8-j,1,N);for(let j=2;j<26;j+=3)R(x+L*.45+Math.sin(j)*1.6,y+8*s+j,1,2,'#e8a860');g.globalAlpha=1;g.restore();
}
function cabanon(g){
 const{R,rond,halo}=outils(g);
 /* murs */
 for(let x=0,i=0;x<46;x+=7,i++){const c=['#7a4830','#6c3e2c','#844e32'][i%3];R(x,152,7,SOL-152,c);R(x,152,1,SOL-152,'#2e160e');R(x+1,152,1,SOL-152,'#a86a44');for(let k=0;k<4;k++)R(x+2+al(i*7+k)*4,156+al(i+k*9)*100,1,5,'#4a2418');R(x+3,158,1,1,N);R(x+3,SOL-6,1,1,N)}
 R(46,150,3,SOL-150,N);R(44,152,2,SOL-152,'#d8895a');
 /* toit de tuiles */
 for(let r=0;r<6;r++){const y=124+r*5,fin=34+r*4;R(0,y,fin+2,6,N);for(let x=-(r%2)*3;x<fin;x+=6){R(x,y+1,5,3,['#b84c38','#a63e32','#c65a3e'][(r+x/6|0)%3]);R(x,y+1,5,1,'#f08a5a');R(x+1,y+4,3,1,'#7a2a26')}}
 R(0,154,56,3,N);R(0,153,55,1,'#c87a48');R(8,112,8,14,N);R(9,113,6,12,'#8a5a4a');R(7,110,10,3,N);
 /* la fenêtre allumée et ses fleurs */
 if(!D)halo(19,184,34,'#ffb850',.6);R(7,170,25,29,N);R(9,172,21,25,D?'#6ab0d0':'#ffcf62');R(9,172,21,9,D?'#a8dcec':'#ffe49a');R(9,172,6,25,'#c8443c');R(9,172,2,25,'#8a2830');R(26,172,4,25,'#c8443c');R(19,172,1,25,'#6c3e2c');R(9,184,21,1,'#6c3e2c');
 R(5,198,29,6,N);R(6,199,27,4,'#8a5030');for(let x=7;x<32;x+=3){R(x,196,2,3,'#3f7a48');R(x+al(x)*2,194+al(x*3)*2,2,2,['#ff6a6a','#ffb0c0','#ffd86a'][x%3])}
 /* bouée, filet, enseigne */
 for(let j=-9;j<=9;j++){const l=Math.round(Math.sqrt(86-j*j)),m=Math.abs(j)<4?Math.round(Math.sqrt(16-j*j)):0,c=Math.abs(j)<3?'#f4ead8':'#d8423c',x=19,y=224+j;R(x-l-1,y,l-m+1,1,N);R(x+m,y,l-m+1,1,N);R(x-l,y,l-m,1,c);R(x+m,y,l-m,1,c)}R(13,217,5,2,'#ff8a70');
 g.globalAlpha=.6;for(let y=204;y<240;y++)for(let x=32;x<45;x++)if((x+y)%5===0||(x-y+500)%5===0)R(x,y,1,1,'#e8d0a8');g.globalAlpha=1;R(31,203,15,2,N);rond(36,240,2,2,'#4ab0a0');rond(42,234,2,2,'#e89040');
 R(8,154,31,16,N);R(9,155,29,14,'#e0a864');R(9,155,29,1,'#ffd890');const F={B:'110101110101110',A:'010101111101101',T:'111010010010010',L:'100100100100111',E:'111100110100111',D:'110101101101110',O:'111101101101111',C:'111100100100111',K:'101101110101101'};const mot=(t,y)=>[...t].forEach((l,i)=>{for(let k=0;k<15;k++)if(F[l][k]==='1')R(23-(t.length*4-1)/2+i*4+k%3,y+(k/3|0),1,1,'#4a1e12')});mot('BATTLE',157);mot('DOCK',163);
}
function caisses(g){
 const{R,rond}=outils(g);
 const tonneau=(x,y)=>{R(x-1,y-1,16,22,N);R(x,y,14,20,'#8a5030');R(x,y,3,20,'#5a2e1e');R(x+10,y,3,20,'#c87a44');R(x,y+3,14,2,'#343846');R(x,y+15,14,2,'#343846');R(x+10,y+3,3,2,'#8a90a8');R(x+1,y-2,12,2,N);R(x+2,y-2,10,1,'#d8945a')};
 const caisse=(x,y,l,n)=>{R(x-1,y-1,l+2,n+2,N);R(x,y,l,n,'#a0683a');R(x,y,l,2,'#e0a860');R(x+l-2,y,2,n,'#d89050');R(x,y+n/2,l,1,'#5a3418');for(let k=0;k<n-4;k++)R(x+2+k*(l-5)/(n-4),y+3+k,2,1,'#5a3418')};
 tonneau(1,SOL-20);caisse(18,SOL-12,14,12);
 for(let i=0;i<3;i++){R(21+i*4,SOL-15,5,2,'#c0d0e8');R(25+i*4,SOL-16,2,4,'#8a9cc0');R(22+i*4,SOL-15,1,1,N)}
}
function ponton(g){
 const{R,halo}=outils(g),fin=128;
 for(const x of[14,54,92,fin-10]){R(x-1,SOL,9,H-SOL,N);R(x,SOL,7,H-SOL,'#4a2a22');R(x+4,SOL,3,H-SOL,'#8a5438');R(x,SOL+12,7,3,'#c0a078');R(x,SOL+15,7,1,N);
  for(let y=SOL+46;y<SOL+60;y+=3)R(x+al(x+y)*3,y,4,3,'#2f6a52');
  R(x-6,SOL+58,19,1,D?'#bfeaf4':'#8a90d0');R(x-3,SOL+61,13,1,D?'#7cc4dc':'#46589a');for(let y=SOL+62;y<H;y+=2){g.globalAlpha=.6*(1-(y-SOL-62)/80);R(x+Math.sin(y*.6+x)*3,y,7,1,'#140c1c')}g.globalAlpha=1}
 g.strokeStyle=N;for(const[a,b]of[[14,54],[54,92],[92,fin-10]]){g.lineWidth=2;g.beginPath();g.moveTo(a+4,SOL+14);g.quadraticCurveTo((a+b)/2+4,SOL+30,b+4,SOL+14);g.stroke();g.strokeStyle='#c0a078';g.lineWidth=.8;g.stroke();g.strokeStyle=N}
 /* le platelage : un dessus en perspective et un chant */
 R(0,SOL-5,fin+1,17,N);R(0,SOL-4,fin,6,'#c8844a');R(0,SOL-4,fin,1,'#ffc878');R(0,SOL+2,fin,1,'#e8a45c');R(0,SOL+3,fin,8,'#6a3a28');R(0,SOL+3,fin,2,'#8a5032');
 for(let x=3;x<fin;x+=11){R(x,SOL-4,1,6,'#7a4628');R(x+1,SOL-4,1,6,'#e8a860');R(x,SOL+3,1,8,N);R(x+4,SOL+6,1,1,'#d8a878');R(x+5,SOL-2,4,1,'#a86a3c')}
 /* le poteau et sa lanterne, la guirlande */
 R(61,SOL-48,5,44,N);R(62,SOL-47,3,43,'#8a5030');R(64,SOL-47,1,43,'#d89050');R(60,SOL-50,7,3,N);
 g.strokeStyle=N;g.lineWidth=.8;g.beginPath();g.moveTo(47,158);g.quadraticCurveTo(52,218,63,SOL-49);g.stroke();
 for(let t=.12;t<1;t+=.17){const x=(1-t)*(1-t)*47+2*t*(1-t)*52+t*t*63,y=(1-t)*(1-t)*158+2*t*(1-t)*218+t*t*(SOL-49);if(!D)halo(x,y+2,9,'#ffc860',.8);R(x-1,y,2,3,D?'#f4ead8':'#ffe49a')}
 if(!D)halo(70,SOL-38,42,'#ffb850',.55);R(66,SOL-45,6,1,N);R(67,SOL-44,7,2,N);R(68,SOL-42,5,8,D?'#8ab8c8':'#ffcf62');R(69,SOL-40,3,4,D?'#d0e8f0':'#fff6d0');R(67,SOL-34,7,2,N);
 /* le chat */
 const cx=77,cy=SOL-3;R(cx,cy-8,9,8,N);R(cx+1,cy-7,7,7,'#e8903c');R(cx+1,cy-7,3,7,'#b86830');R(cx+2,cy-15,8,7,N);R(cx+3,cy-14,6,5,'#e8903c');R(cx+2,cy-17,2,2,N);R(cx+8,cy-17,2,2,N);R(cx+3,cy-16,1,2,'#e8903c');R(cx+8,cy-16,1,2,'#e8903c');R(cx+7,cy-12,1,2,N);R(cx+9,cy-10,1,1,'#ffb0a0');R(cx+5,cy-5,3,5,'#fff0d8');R(cx+8,cy-7,1,7,'#ffc070');
}
/* le pêcheur : le sprite, puis la lumière du couchant */
function teinte(c,k){return '#'+hex(c).map(v=>Math.max(0,Math.min(255,v+k)).toString(16).padStart(2,'0')).join('')}
function pecheur(avatar){
 const ap=apparence(avatar),P0=Perso.PALETTES,coul=(v,l)=>typeof v==='string'?v:(l[v]||l[0]);
 const pant=coul(ap.pantalon,P0.pantalon),chaus=coul(ap.chaussures,P0.chaussures),peau=coul(ap.peau,P0.peau),court=ap.bas===1||ap.bas===2||ap.bas===4;
 const[s]=toile(128,160);dessinerAvatar(s,avatar,'droite');
 const[c,q]=toile(128,160),P=(x,y,l,n,col)=>{q.fillStyle=col;q.fillRect(x,y,l,n)};
 const jambe=(dx,dy,p,p2,p3,b,b2)=>{P(55+dx,99+dy,34,14,N);P(56+dx,100+dy,32,12,p);P(56+dx,100+dy,32,3,p2);P(56+dx,109+dy,30,3,p3);
  P(75+dx,108+dy,15,28,N);P(76+dx,108+dy,13,27,p);P(85+dx,108+dy,4,27,p2);P(76+dx,108+dy,3,27,p3);P(77+dx,110+dy,8,2,p3);if(court){P(77+dx,113+dy,11,20,teinte(peau,-10));P(85+dx,113+dy,3,20,teinte(peau,14))}
  P(75+dx,131+dy,23,13,N);P(76+dx,132+dy,17,10,b);P(90+dx,136+dy,7,6,b);P(76+dx,132+dy,17,3,b2);P(90+dx,136+dy,6,1,b2);P(78+dx,136+dy,8,1,b2);P(76+dx,141+dy,21,2,'#120a06')};
 jambe(5,-3,teinte(pant,-20),teinte(pant,-4),teinte(pant,-38),teinte(chaus,-26),teinte(chaus,-6));
 q.drawImage(s,0,0,128,104,0,0,128,104);
 jambe(0,0,teinte(pant,6),teinte(pant,32),teinte(pant,-20),chaus,teinte(chaus,44));
 P(55,99,20,4,'#6b4a2c');P(55,99,20,1,'#a07848');
 const im=q.getImageData(0,0,128,160),d=im.data,src=d.slice(),vide=(x,y)=>x<0||y<0||x>127||y>159||src[(y*128+x)*4+3]<128;
 for(let y=0;y<160;y++)for(let x=0;x<128;x++){const i=(y*128+x)*4;if(src[i+3]<128){d[i+3]=0;continue}
  const jour=Math.max(0,Math.min(1,(x-48)/38));
  const amb=D?[.93,.94,1]:[.86,.72,.84],chaud=D?[1.1,1.08,1.04]:[1.14,.96,.82];for(let k=0;k<3;k++)d[i+k]=Math.min(255,src[i+k]*(amb[k]+(chaud[k]-amb[k])*jour));
  const bord=vide(x+1,y)||vide(x+2,y)||vide(x,y-1)||vide(x+1,y-1);
  if(bord&&x>56){const f=D?.35:.72,L=D?[255,248,214]:[255,190,104];for(let k=0;k<3;k++)d[i+k]=d[i+k]*(1-f)+L[k]*f}
  else if(vide(x-1,y)||vide(x-2,y)){const f=D?.25:.35,L=D?[140,190,235]:[150,110,220];for(let k=0;k<3;k++)d[i+k]=d[i+k]*(1-f)+L[k]*f}
  d[i+3]=255}
 q.putImageData(im,0,0);return c;
}
function avant(g){
 const{R}=outils(g);
 /* poissons sous la surface */
 g.globalAlpha=.5;for(const[x,y,s,d]of[[112,322,1,1],[146,346,1.4,-1],[84,358,.9,1],[128,372,1,1]]){R(x,y,10*s,3*s,'#0a0c28');R(x+2*s,y-s,5*s,5*s,'#0a0c28');R(d>0?x-4*s:x+10*s,y-s,4*s,2*s,'#0a0c28');R(d>0?x-4*s:x+10*s,y+2*s,4*s,2*s,'#0a0c28')}g.globalAlpha=1;
 /* rochers au premier plan */
 const roc=(x0,x1,h,c)=>{for(let x=x0;x<x1;x++){const t=(x-x0)/(x1-x0),y=Math.round(H-Math.sin(t*Math.PI)*h-al(Math.floor(x/5)+x0)*5);R(x,y-1,1,H-y+1,N);R(x,y,1,H-y,c);R(x,y,1,2,D?'#c8c4c0':'#8a5a78');if(al(Math.floor((x+y)/4))>.6)R(x,y+5,1,6,D?'#56505c':'#1c1230')}R(x0,H-h*.4,x1-x0,1,D?'#bfeaf4':'#8a90d0')};
 roc(-12,46,30,D?'#8a8088':'#33224a');roc(30,66,15,D?'#746c78':'#2a1c40');roc(146,196,24,D?'#746c78':'#2a1c40');
 for(const[x,y]of[[6,362],[14,360],[22,361],[168,368],[174,369]])for(let k=0;k<5;k++)R(x+k*2-4,y-al(x+k)*12,1,6+al(k+x)*10,k%2?'#3f6a58':'#2a4a46');
}

/* ================= LA SCÈNE ANIMÉE ================= */
let cal=null,moi=null,buste=null;
function preparer(avatar,jour){
 if(jour!==undefined&&jour!==D){D=jour;cal=null}
 if(!cal){
  const[decor,d]=toile(W,H),[nuages,n]=toile(W,H);ciel(d,n);
  const tout=toile(W,H);tout[1].drawImage(decor,0,0);tout[1].drawImage(nuages,0,0);
  const[eau,e]=toile(W,H);mer(e,tout[0]);
  const[quai,q]=toile(W,H);ponton(q);cabanon(q);caisses(q);
  const[devant,v]=toile(W,H);avant(v);
  const b1=toile(W,H),b2=toile(W,H);barque(b1[1],142,214,1,'#2f6fb0');barque(b2[1],62,203,.55,'#3f8a5c');
  const[bas,bg]=toile(W,H);
  cal={decor,nuages,eau,quai,devant,b1:b1[0],b2:b2[0],bas,bg};
 }
 moi=pecheur(avatar);const[r,rg]=toile(128,160);rg.translate(0,160);rg.scale(1,-1);rg.drawImage(moi,0,0);buste=r;
}
/* le décor de ce qui est derrière le pêcheur, en petit, à chaque image (t en secondes) */
function fond(t){
 const g=cal.bg,{R,rond,halo}=outils(g);
 g.clearRect(0,0,W,H);g.drawImage(cal.decor,0,0);
 const d=(t*1.1)%W;g.drawImage(cal.nuages,Math.round(d),0);g.drawImage(cal.nuages,Math.round(d)-W,0);
 for(let i=0;i<3;i++){const x=((t*(5+i)+i*47)%(W+30))-15,y=104+i*9+Math.sin(t*.7+i)*3,a=Math.sin(t*7+i*2)>0?1:0;R(x,y,3,1,N);R(x+4,y,3,1,N);R(x+3,y+1,1,1,N);R(x-1,y-a,2,1,N);R(x+6,y-a,2,1,N)}
 /* la mer */
 g.drawImage(cal.eau,0,HZ,W,H-HZ,0,HZ,W,H-HZ);
 for(let y=HZ+1;y<H;y+=2){const k=(y-HZ)/(H-HZ),l=26*(1-k*.6)+al(y)*14-6+Math.sin(t*2.3+y)*3,x=SX+Math.sin(y*.7+t*1.6)*(2+k*7);if(k>.72&&al(y*3)>.5)continue;const c=D?(k<.28?'#ffffff':k<.55?'#d8f6fa':'#8cd0e4'):k<.1?'#fff6c4':k<.28?'#ffd470':k<.55?'#f0985c':'#a8607a';R(x-l/2,y,l*.72,1,c);R(x+l*.3+1,y,l*.2,1,c)}
 for(let i=0;i<300;i++){const u=al(i*3.3),y=HZ+2+u*u*(H-HZ-3),k=(y-HZ)/(H-HZ),l=1+u*10*(.4+al(i+9)),x=((al(i)*W+t*(1+k*7)*(i%2?1:-.6))%W+W)%W-l/2;if(Math.sin(t*1.7+i)<-.6)continue;
  R(x,y,l,1,D?(k<.08?'#e0fbfc':k<.2?'#a4e4ec':k<.45?'#60c0dc':'#2a78ac'):k<.08?'#ffe09a':k<.2?'#e89078':k<.45?'#6c4a86':'#2c3a70');if(k>.2&&i%5===0)R(x+1,y-1,l*.6,1,D?(k<.45?'#b8ecf4':'#4aa0cc'):k<.45?'#c07088':'#46589a')}
 /* les pointus tanguent */
 g.drawImage(cal.b2,0,Math.round(Math.sin(t*1.3+2)*.8));g.drawImage(cal.b1,0,Math.round(Math.sin(t*1.1)*1.4));
 /* le phare, la Bonne Mère */
 if(!D)halo(165,HZ-28,16+Math.max(0,Math.sin(t*1.5))*16,'#fff0b0',.5);
 return cal.bas;
}
function vie(g,t){
 const{R,rond,halo}=outils(g);
 for(let k=0;k<7;k++){const a=(t*.35+k/7)%1;g.globalAlpha=(D?.6:.32)*(1-a);rond(12+a*22+Math.sin(a*7)*2,Math.round(110-a*46),3+Math.round(a*5),2+Math.round(a*3),D?'#ffffff':'#d8b8d0')}g.globalAlpha=1;
 if(!D)halo(70,SOL-38,30+Math.sin(t*9)*2+Math.sin(t*23),'#ffb850',.22);if(!D)halo(19,184,30+Math.sin(t*3)*2,'#ffb850',.18);
 /* la queue du chat */
 const q=Math.round(Math.sin(t*1.8)*2),cx=77,cy=SOL-3;R(cx-4,cy-2,5,2,N);R(cx-6+q,cy-6,3,5,N);R(cx-5+q,cy-5,1,3,'#e8903c');R(cx-3,cy-1,4,1,'#e8903c');
}
function lucioles(g,t){
 const{R,halo}=outils(g);
 for(let i=0;i<(D?0:22);i++){const x=al(i*13)*W+Math.sin(t*.6+i)*5,y=190+al(i*17)*150+Math.cos(t*.45+i*2)*4,a=.5+.5*Math.sin(t*2.2+i*3);if(a<.15)continue;halo(x,y,3,'#ffe890',a*.9);g.globalAlpha=a;R(x,y,1,1,'#fff8c0');g.globalAlpha=1}
}
window.Ponton={W,H,SOL,
 preparer,fond,vie,lucioles,outils,al,jour:()=>D,couches:()=>cal,devant:()=>cal.devant,pecheur:()=>moi,reflet:()=>buste};
})();
