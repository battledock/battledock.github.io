/* le centre-ville : une grande rue vue de face, où l'on marche dans les deux sens et en profondeur.
   Coordonnées en pixels de scène (comme le ponton). */
(function(){
const LARG=1120,H=390,BY=268,N='#1d0f10';
const al=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]};
const pin=g=>{const R=(x,y,l,n,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(l),Math.round(n))};
  const rond=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const l=Math.round(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry+ry*.6))));R(cx-l,cy+y,l*2+1,1,c)}};
  const halo=(x,y,r,c,a)=>{const h=g.createRadialGradient(x,y,0,x,y,r),[u,v,w]=hex(c);h.addColorStop(0,`rgba(${u},${v},${w},${a})`);h.addColorStop(1,`rgba(${u},${v},${w},0)`);g.fillStyle=h;g.fillRect(x-r,y-r,2*r,2*r)};return{R,rond,halo}};
const F={A:'010101111101101',B:'110101110101110',C:'111100100100111',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'111100101101111',H:'101101111101101',I:'111010010010111',J:'001001001101111',K:'101101110101101',L:'100100100100111',M:'1000111011101011000110001',N:'110101101101101',O:'111101101101111',P:'111101111100100',Q:'111101101111001',R:'110101110101101',S:'111100111001111',T:'111010010010010',U:'101101101101111',V:'101101101101010',X:'101101010101101',Y:'101101010010010',Z:'111001010100111','\'':'010010000000000','É':'111100110100111',' ':'000000000000000','>':'100010001010100','<':'001010100010001'};
const large=c=>(F[c]||F[' ']).length/5;
const longueur=t=>[...t].reduce((n,c)=>n+large(c)+1,-1);
function mot(R,t,cx,y,col,e){const l=longueur(t)*e;let x=Math.round(cx-l/2);for(const c of t){const f=F[c]||F[' '];const w=large(c);for(let k=0;k<f.length;k++)if(f[k]==='1')R(x+(k%w)*e,y+(k/w|0)*e,e,e,col);if(c==='É'){R(x+e*1,y-e*2,e,e,col);R(x+e*2,y-e*3,e,e,col)}x+=(w+1)*e}}
function enseigne(R,t,cx,y,fond,clair){const l=longueur(t)*2+12;R(cx-l/2-2,y-2,l+4,18,N);R(cx-l/2,y,l,14,fond);R(cx-l/2,y,l,2,clair);R(cx-l/2,y+12,l,2,'rgba(0,0,0,.25)');mot(R,t,cx+1,y+3,'#3a140c',2);mot(R,t,cx,y+2,'#fff6dc',2)}

/* une fenêtre provençale : encadrement de pierre, volets à lames, jardinière */
function fenetre(g,x,y,volet,jour,graine){const{R,halo}=pin(g),allume=!jour&&al(graine)>.45,ferme=al(graine+3)>.82;
  R(x-3,y-3,24,37,N);R(x-2,y-2,22,35,'#f0e0c4');R(x-2,y-2,22,3,'#fff6e0');R(x,y,18,31,N);
  R(x+1,y+1,16,29,allume?'#ffcf62':jour?'#5a96c0':'#2a2c52');R(x+1,y+1,16,9,allume?'#ffe49a':jour?'#9accdf':'#44487a');
  if(!allume){for(let i=0;i<8;i++)R(x+3+i,y+17-i,1,3,'rgba(255,255,255,.45)')}else{R(x+1,y+1,5,29,'#c8443c');R(x+12,y+1,5,29,'#c8443c');halo(x+9,y+16,28,'#ffb850',.4)}
  R(x+8,y+1,2,29,'#f0e0c4');R(x+1,y+15,16,2,'#f0e0c4');
  const v=(vx,l)=>{R(vx-1,y-1,l+2,33,N);R(vx,y,l,31,volet);R(vx,y,l,2,mix(volet,'#ffffff',.35));for(let j=y+4;j<y+29;j+=4){R(vx+1,j,l-2,1,mix(volet,'#000000',.4));R(vx+1,j+1,l-2,1,mix(volet,'#ffffff',.2))}};
  if(ferme){v(x,8);v(x+10,8)}else{v(x-11,7);v(x+22,7)}
  R(x-5,y+33,28,3,N);R(x-4,y+33,26,2,'#e0ccac');
  if(al(graine+7)>.4){R(x-1,y+27,20,7,N);R(x,y+28,18,5,'#b86038');for(let i=0;i<9;i++){const px=x+i*2;R(px,y+24+al(graine+i)*3,2,4,'#3f7a48');if(i%2)R(px,y+23+al(graine*i)*3,2,2,['#ff5a5a','#ff9ab0','#ffd23f'][Math.floor(al(graine)*3)])}}
}
/* un immeuble : toit de tuiles, corniches, deux étages, puis le rez-de-chaussée donné par « bas » */
function immeuble(g,x,l,mur,volet,haut,jour,bas){const{R,rond}=pin(g),n=x+1;
  R(x,haut,l,BY-haut,N);R(x+1,haut,l-2,BY-haut,mur);
  for(let i=0;i<l*(BY-haut)/45;i++){const px=x+2+al(i*3.7+n)*(l-6),py=haut+al(i*9.1+n)*(BY-haut-4);R(px,py,1+al(i)*3,1,al(i+2)>.5?mix(mur,'#ffffff',.16):mix(mur,'#000000',.12))}
  for(let y=haut+4,i=0;y<BY-8;y+=9,i++){const w=i%2?7:11;R(x+1,y,w,8,'#e8d4b4');R(x+1,y,w,1,'#fff0d4');R(x+1,y+7,w,1,'#a8907c');R(x+l-1-w,y,w,8,'#c8ae94');R(x+l-1-w,y,w,1,'#e8d0b0');R(x+l-1-w,y+7,w,1,'#8a7268')}
  /* toit */
  R(x-4,haut-13,l+8,15,N);for(let r=0;r<3;r++)for(let px=x-3-(r%2)*3;px<x+l+3;px+=6){const a=Math.max(px,x-3),w=Math.min(px+5,x+l+3)-a;if(w<1)continue;R(a,haut-12+r*4,w,4,['#b84c38','#a63e32','#c65a3e'][(r+Math.floor(px/6))%3]);R(a,haut-12+r*4,w,1,'#f08a5a')}
  R(x-4,haut+1,l+8,4,'#f0dcc0');R(x-4,haut+4,l+8,2,N);R(x+1,haut+6,l-2,3,'rgba(0,0,0,.2)');
  R(x+14,haut-27,11,16,N);R(x+15,haut-26,9,14,'#a86a54');R(x+13,haut-29,13,4,N);R(x+l-30,haut-30,1,18,N);R(x+l-34,haut-29,9,1,N);R(x+l-33,haut-26,7,1,N);
  const nb=Math.max(2,Math.floor((l-20)/44));for(let e=0;e<2;e++)for(let i=0;i<nb;i++){const fx=x+Math.round((l/nb)*(i+.5))-9,fy=haut+16+e*47;fenetre(g,fx,fy,volet,jour,x+i*7+e*13);
    if(e===1&&i===(x>>3)%nb){R(fx-12,fy+28,42,3,N);for(let k=0;k<=40;k+=4)R(fx-11+k,fy+19,1,10,'#2a2430');R(fx-12,fy+18,42,2,'#2a2430')}}
  R(x+1,BY-112,l-2,5,'#e8d4b4');R(x+1,BY-108,l-2,2,N);
  if(bas)bas(x,l);
  R(x,BY-6,l,6,'#8a7268');R(x,BY-6,l,1,'#c8ae94');R(x,BY-1,l,1,N);
}
/* la devanture : grande vitrine, porte, banne à festons, enseigne */
function boutique(g,x,l,nom,bois,store,jour,etale){const{R,halo}=pin(g),y=BY-88,porte=x+l-42;
  R(x+7,y-2,l-14,BY-y+2,N);R(x+8,y-1,l-16,BY-y,bois);R(x+8,y-1,l-16,2,mix(bois,'#ffffff',.3));
  const vx=x+13,vl=porte-vx-6;R(vx-1,y+19,vl+2,54,N);R(vx,y+20,vl,52,jour?'#3c4a64':'#ffcf62');if(!jour)R(vx,y+20,vl,14,'#ffe49a');
  etale(vx,y+20,vl,52);
  for(let i=0;i<14;i++){R(vx+4+i,y+46-i*2,2,2,'rgba(255,255,255,.3)');R(vx+16+i,y+52-i*2,1,2,'rgba(255,255,255,.22)')}
  R(vx-3,y+72,vl+6,5,N);R(vx-2,y+72,vl+4,3,'#e0ccac');for(let i=vx;i<vx+vl;i+=9){R(i,y+78,7,7,mix(bois,'#000000',.25));R(i,y+78,7,1,mix(bois,'#ffffff',.2))}
  R(porte-2,y+14,32,BY-y-14,N);R(porte,y+16,28,BY-y-16,mix(bois,'#000000',.35));R(porte+3,y+19,22,40,jour?'#6ab0d0':'#ffcf62');R(porte+13,y+19,2,40,mix(bois,'#000000',.35));R(porte+3,y+19,22,10,jour?'#a8dcec':'#ffe49a');R(porte+22,y+62,3,5,'#ffd86a');R(porte-4,BY-4,36,4,'#c8b8a0');
  if(!jour){halo(vx+vl/2,y+46,60,'#ffb850',.4)}
  const bx=x+2,bl=l-4;R(bx-1,y-3,bl+2,20,N);for(let i=0;i<bl;i+=10){const w=Math.min(10,bl-i),c=(i/10)%2?'#f6ead4':store;R(bx+i,y-2,w,17,c);R(bx+i,y-2,w,4,mix(c,'#ffffff',.3));R(bx+i,y+11,w,4,mix(c,'#000000',.15));R(bx+i+1,y+15,w-2,3,c);R(bx+i+3,y+18,w-6,1,c)}R(x+8,y+19,l-16,4,'rgba(0,0,0,.28)');
  enseigne(R,nom,x+l/2,BY-106,mix(store,'#000000',.15),mix(store,'#ffffff',.4));
}
const ETALS={
 poisson:g=>(x,y,l,h)=>{const{R}=pin(g);R(x,y+32,l,20,'#8a5030');R(x,y+28,l,6,'#e4f6ff');for(let i=2;i<l-12;i+=14){const c=['#9ab4d0','#d9503f','#c8d0d8','#e89040'][(i/14|0)%4];R(x+i,y+26,10,4,N);R(x+i+1,y+27,8,2,c);R(x+i+9,y+25,3,5,c);R(x+i+2,y+27,1,1,N);R(x+i+3,y+38,9,3,N);R(x+i+4,y+39,7,1,c)}for(let i=4;i<l;i+=16){R(x+i,y+2,1,6,N);R(x+i-3,y+8,8,3,'#c8d0d8');R(x+i+5,y+7,3,5,'#c8d0d8')}},
 bar:g=>(x,y,l,h)=>{const{R}=pin(g);for(const py of[y+18,y+34]){R(x+2,py,l-4,2,'#5a3018');for(let i=4;i<l-6;i+=6){const c=['#3a8a58','#c8782c','#8a2838','#d8c04c','#4a78a8'][Math.floor(al(i+py)*5)],t=8+al(i*py)*5;R(x+i,py-t+3,4,t-3,c);R(x+i+1,py-t,2,4,c);R(x+i,py-t+6,4,3,'#f6ead4')}}R(x,y+40,l,12,'#6a3a24');R(x,y+40,l,2,'#e0a860')},
 pain:g=>(x,y,l,h)=>{const{R,rond}=pin(g);for(const py of[y+22,y+44]){R(x+2,py+3,l-4,3,'#8a5030');for(let i=8;i<l-6;i+=13){rond(x+i,py,6,4,N);rond(x+i,py,5,3,'#d8903c');R(x+i-3,py-2,2,3,'#ffd890');R(x+i+1,py-2,2,3,'#ffd890')}}},
 peche:g=>(x,y,l,h)=>{const{R,rond}=pin(g);for(let i=6;i<l-4;i+=9){R(x+i,y+4,2,44,'#d8a058');R(x+i-1,y+32,4,6,N);rond(x+i+1,y+4,1,1,'#f4ead8')}for(let i=12;i<l-6;i+=20){rond(x+i,y+42,5,5,N);rond(x+i,y+42,4,4,'#c0c8d8');rond(x+i,y+42,1,1,N)}for(let i=8;i<l;i+=14){R(x+i,y+12,4,7,'#e8423c');R(x+i,y+12,4,3,'#f4ead8')}},
 tabac:g=>(x,y,l,h)=>{const{R}=pin(g);for(let j=4;j<46;j+=11)for(let i=4;i<l-8;i+=9){const c=['#d8423c','#f4ead8','#2176d9','#ffd23f','#1f8a4c'][Math.floor(al(i*3+j)*5)];R(x+i,y+j,7,9,N);R(x+i+1,y+j+1,5,7,c);R(x+i+2,y+j+3,3,1,N)}},
 epice:g=>(x,y,l,h)=>{const{R,rond}=pin(g);for(let j=0;j<3;j++)for(let i=8;i<l-6;i+=14){const c=['#ff8a1c','#d8423c','#7ab83c','#ffd23f','#8a3a8a'][(i/14+j|0)%5],py=y+14+j*15;R(x+i-7,py,13,7,'#a0683a');R(x+i-7,py,13,1,'#e0a860');for(const[a,b]of[[-4,-2],[0,-3],[4,-2]])rond(x+i+a,py+b,2,2,c)}}
};
/* le ciel et les lointains, qui défilent moins vite que la rue */
function fond(jour){const[c,g]=toile(LARG,BY),{R,rond,halo}=pin(g);
  const C=jour?['#2f7fd0','#4594da','#5ca8e2','#78bce8','#98ceee','#b8def0','#d6ecee']:['#121338','#24205a','#452c6e','#7a3c72','#b9526c','#f08050','#ffc060'],Y=[0,40,80,120,160,200,235,BY];
  C.forEach((col,i)=>{R(0,Y[i],LARG,Y[i+1]-Y[i],col);if(i<C.length-1)for(let k=0;k<3;k++){const y=Y[i+1]-3+k,p=[4,2,2][k];for(let x=k===2?1:0;x<LARG;x+=p)R(x,y,1,1,C[i+1])}});
  if(!jour)for(let i=0;i<300;i++)R(al(i)*LARG,al(i+50)*110,1,1,i%4?'#b9b0e8':'#fff8e0');
  for(let k=0;k<14;k++){const cx=40+k*88+al(k)*30,cy=50+al(k*3)*55;for(const[dx,dy,r]of[[-16,3,8],[-5,-2,12],[9,0,10],[20,4,7]])rond(Math.round(cx+dx),Math.round(cy+dy),r,Math.round(r*.6),jour?'#e4f2fc':'#8a4a7c');for(const[dx,dy,r]of[[-6,-5,8],[8,-3,6]])rond(Math.round(cx+dx),Math.round(cy+dy),r,Math.round(r*.55),jour?'#ffffff':'#c8688c')}
  for(let x=0;x<LARG;x++){const y=Math.round(196+Math.sin(x*.021)*16+Math.sin(x*.057)*8+al(x*.37)*2);R(x,y,1,BY-y,jour?'#8aaec8':'#4a2a5c');R(x,y,1,1,jour?'#c4dce8':'#c86a78')}
  for(let x=0,i=0;x<LARG;i++){const l=12+al(i*5)*14,h=26+al(i*9)*34,col=(jour?['#e8d0b0','#d8a890','#f0e0c4','#c8b0a8']:['#5a2c50','#6e3454','#4a2450','#7c3c50'])[i%4];R(x,BY-h,l,h,col);R(x,BY-h-3,l,3,jour?'#c06a4c':'#8a3a40');for(let yy=BY-h+5;yy<BY-4;yy+=8)for(let xx=x+3;xx<x+l-3;xx+=6)R(xx,yy,2,4,jour?'#6a88a8':al(xx+yy)>.5?'#ffd86a':'#2a1438');x+=l}
  return c}
/* la mer, visible aux trouées de la rue */
function trouee(g,x0,x1,jour){const{R}=pin(g),y=BY-52;
  R(x0,y,x1-x0,52,jour?'#2a94c4':'#3a2c60');for(let i=0;i<(x1-x0)*1.5;i++)R(x0+al(i*3+x0)*(x1-x0-8),y+2+al(i*7)*40,3+al(i)*7,1,jour?(i%3?'#6cccdc':'#d8f8f8'):(i%3?'#a8607a':'#ffd470'));
  for(let k=0,bx=x0+18;bx<x1-20;bx+=46,k++){const by=y+14+k%2*8,c=['#d7263d','#2f6fb0','#3f8a5c'][k%3];R(bx-1,by-1,30,9,N);R(bx,by,28,3,'#fff0d8');R(bx+2,by+3,24,4,c);R(bx+13,by-34,2,34,N);for(let j=0;j<26;j++)R(bx+15,by-32+j,2+j*.45,1,'#f4ead8');R(bx+15,by-36,6,3,'#d8423c')}
  R(x0,BY-10,x1-x0,10,N);R(x0,BY-9,x1-x0,7,'#b8a8a0');R(x0,BY-9,x1-x0,1,'#e8d8cc');for(let i=x0+8;i<x1-4;i+=30){R(i,BY-18,8,10,N);R(i+1,BY-17,6,8,'#3a3e50')}
}
function rue(g,jour){const{R,rond}=pin(g);
  /* trottoir du fond */
  R(0,BY,LARG,32,jour?'#d8bc98':'#8a6a78');for(let y=BY,r=0;y<BY+32;y+=8,r++)for(let x=-(r%2)*9;x<LARG;x+=18){R(x,y,17,7,jour?['#dcc29e','#ceb08c','#e4cca8'][Math.floor(al(x*3+y)*3)]:['#8e6e7c','#806474','#967884'][Math.floor(al(x*3+y)*3)]);R(x,y,17,1,jour?'#f0dcbc':'#b08a94')}
  R(0,BY,LARG,3,'rgba(0,0,0,.3)');R(0,BY+32,LARG,6,jour?'#f0e4d0':'#b0949c');R(0,BY+36,LARG,4,N);
  /* la chaussée pavée */
  R(0,BY+40,LARG,50,jour?'#8a8088':'#3c3050');for(let y=BY+40,r=0;y<BY+90;y+=6,r++)for(let x=-(r%2)*4;x<LARG;x+=8){R(x,y,7,5,jour?['#948a90','#847a84','#9c9298'][Math.floor(al(x+y*5)*3)]:['#46385a','#3a2e4e','#4e4062'][Math.floor(al(x+y*5)*3)]);R(x+1,y,5,1,jour?'#b4aab0':'#6a5a7c')}
  for(const x of[440,860])for(let i=0;i<6;i++){R(x,BY+43+i*8,42,5,jour?'#f4ead8':'#b8a8c0');R(x,BY+47+i*8,42,1,'rgba(0,0,0,.25)')}
  /* trottoir de devant et bord du quai */
  R(0,BY+90,LARG,4,N);R(0,BY+94,LARG,H-BY-94,jour?'#c8ac8c':'#70566a');R(0,BY+94,LARG,2,jour?'#f0e4d0':'#b0949c');for(let x=0;x<LARG;x+=24){R(x,BY+96,1,H-BY-96,'rgba(0,0,0,.2)')}R(0,BY+110,LARG,1,'rgba(0,0,0,.2)');
}
/* les objets posés sur la rue : on passe devant ou derrière */
let objets=[],murs=[];
function objet(x,pied,l,h,dessin,mur){const[c,g]=toile(l,h);dessin(pin(g),g);objets.push({c,x:Math.round(x-l/2),y:pied-h,pied});if(mur)murs.push([x-mur/2,pied-4,mur,7])}
const platane=x=>objet(x,BY+28,76,150,({R,rond})=>{R(33,66,11,82,N);R(34,66,9,82,'#a89478');for(let i=0;i<14;i++)R(34+al(i+x)*6,70+i*5.5,3,4,['#d8c8a4','#786450','#c0a884'][i%3]);R(41,66,2,82,'#d8c090');R(27,144,23,6,N);R(28,145,21,4,'#5a4438');
  const n=(a,b,r,s)=>{rond(a,b,r+1,s+1,N);rond(a,b,r,s,'#2f6438');rond(a+2,b-2,r-4,s-3,'#478444');rond(a+5,b-5,Math.round(r*.5),Math.round(s*.5),'#68a84c');for(let i=0;i<r*s/3;i++){const u=al(i*2.3+a)*2-1,v=al(i*4.7+b)*2-1;if(u*u+v*v<1)R(a+u*r,b+v*s,2,1,v<-.2?'#a8d060':'#1e4834')}};
  n(20,50,18,15);n(56,52,18,15);n(38,24,24,20);n(38,52,20,15)},10);
const reverbere=(x,pied,jour)=>objet(x,pied,24,112,({R,halo})=>{R(10,18,4,90,N);R(11,18,2,90,'#4a5068');R(7,104,10,8,N);R(9,105,6,6,'#3a3e50');R(3,2,18,18,N);R(5,6,14,11,jour?'#b8d8e0':'#ffe49a');R(11,6,2,11,N);R(2,2,20,3,N);R(9,0,6,3,N);if(!jour)halo(12,11,12,'#ffd070',.9)},6);
const banc=x=>objet(x,BY+22,46,24,({R})=>{R(1,0,44,8,N);R(2,1,42,3,'#4aa878');R(2,5,42,2,'#2f7a5a');R(0,11,46,7,N);R(1,12,44,4,'#4aa878');R(4,18,4,6,N);R(38,18,4,6,N)},40);
const terrasse=(x,pied,parasol)=>objet(x,pied,48,78,({R,rond})=>{for(let j=0;j<14;j++){const w=8+j*1.5;R(24-w-1,4+j,w*2+2,1,N);for(let i=-w;i<w;i++)R(24+i,4+j,1,1,Math.floor((i+40)/8)%2?'#f6ead4':parasol)}R(1,18,46,2,N);R(23,20,2,42,N);rond(24,54,15,4,N);rond(24,53,13,3,'#e8e0d8');R(23,56,3,18,N);R(17,73,15,3,N);R(17,45,5,8,N);R(18,46,3,6,'#ffd23f');R(30,48,4,5,N);R(31,49,2,3,'#f4ead8');for(const a of[2,37]){R(a,52,9,3,N);R(a+1,55,2,21,N);R(a+6,55,2,21,N);R(a,62,9,3,'#a0683a')}},30);
const scooter=(x,pied,col)=>objet(x,pied,46,34,({R,rond})=>{for(const a of[9,36]){rond(a,26,7,7,N);rond(a,26,3,3,'#8a90a8')}R(8,16,28,10,N);R(9,17,26,8,col);R(9,17,26,2,mix(col,'#ffffff',.4));R(8,11,16,6,N);R(9,12,14,4,'#3a2a2a');R(32,6,5,18,N);R(33,7,3,16,col);R(29,3,11,4,N);R(38,8,4,5,'#ffe49a')},40);
const caisses=(x,pied)=>objet(x,pied,34,32,({R})=>{const c=(a,b)=>{R(a,b,18,16,N);R(a+1,b+1,16,14,'#a0683a');R(a+1,b+1,16,3,'#e0a860');for(let i=0;i<11;i++)R(a+3+i,b+5+i*.8,2,2,'#5a3418')};c(0,16);c(16,16);c(7,0)},30);
const fontaine=x=>objet(x,BY+30,86,76,({R,rond})=>{rond(43,62,42,12,N);rond(43,60,40,11,'#c8bcb0');rond(43,57,34,8,'#5ab8d8');rond(38,55,16,3,'#c8f0f8');R(38,16,11,42,N);R(39,17,9,40,'#d8d0c4');R(45,17,3,40,'#a89c94');rond(43,30,18,5,N);rond(43,28,16,4,'#d8d0c4');rond(43,27,12,2,'#8ad0e8');rond(43,12,7,7,N);rond(43,11,5,5,'#e8e0d4')},80);
const arret=x=>objet(x,BY+26,60,96,({R})=>{R(2,10,3,86,N);R(55,10,3,86,N);R(0,6,60,8,N);R(1,7,58,5,'#2176d9');R(6,16,48,48,N);R(7,17,46,46,'#a8d8e8');R(10,20,40,26,'#f6ead4');R(12,30,36,14,'#2a94c4');for(let j=0;j<12;j++){R(12,32-j,12-j,1,'#e8d4b8');R(36+j,32-j,12-j,1,'#d8c0a8')}mot(R,'CALANQUES',30,49,N,1);mot(R,'BUS',30,56,'#d8423c',1);R(8,74,44,5,N);R(9,75,42,3,'#4aa878')},56);
const panneau=(x,t)=>objet(x,BY+24,70,70,({R})=>{R(33,24,5,46,N);R(34,24,3,46,'#8a5030');R(3,6,64,22,N);R(5,8,60,18,'#e0a864');R(5,8,60,2,'#ffd890');mot(R,t,35,12,'#3a140c',2)},8);

let couches=null,pourJour=null;
function batir(){
  const jour=Ponton.jour();objets=[];murs=[];
  const loin=fond(jour),[sol,g]=toile(LARG,H),{R,rond}=pin(g);
  trouee(g,0,96,jour);trouee(g,500,636,jour);trouee(g,1030,LARG,jour);
  const im=(x,l,mur,volet,haut,nom,bois,store,quoi)=>immeuble(g,x,l,mur,volet,haut,jour,()=>boutique(g,x,l,nom,bois,store,jour,ETALS[quoi](g)));
  const M=jour?['#e8a85c','#d8705c','#f0d498','#c890a8','#8ab4b8','#e89870']:['#8a5058','#7a3c58','#8a6468','#6c4470','#4c5478','#8a4c5c'];
  im(96,138,M[2],'#2f6a8a',88,'MARIUS','#2f5a7a','#2176d9','poisson');
  im(234,142,M[1],'#3f7a48',72,'CHEZ FANNY','#6a2a3c','#d7263d','bar');
  im(376,124,M[0],'#8a3a4a',96,'BOULANGERIE','#8a5030','#e8871e','pain');
  im(636,136,M[4],'#c87a32',80,'CHEZ MOMO','#3f6a48','#1f8a4c','peche');
  im(772,124,M[3],'#4a5a9a',94,'TABAC','#7a2a34','#b8323c','tabac');
  im(896,134,M[5],'#2f7a6a',76,'PRIMEUR','#4a6a34','#5a9a3c','epice');
  /* linge tendu d'un immeuble à l'autre, fanions sur la place */
  const fil=(x0,x1,y,fn)=>{for(let x=x0;x<x1;x++){const t=(x-x0)/(x1-x0),yy=y+Math.sin(t*Math.PI)*8;R(x,yy,1,1,N);if((x-x0)%13===6)fn(x,yy,(x-x0)/13|0)}};
  fil(496,640,112,(x,y,i)=>{const c=['#d7263d','#ffd23f','#2176d9','#5cbf4a','#ff5fa2'][i%5];for(let j=0;j<8;j++)R(x-4+j*.5,y+1+j,8-j,1,c)});
  fil(360,396,150,(x,y)=>{R(x-5,y,11,12,'#f4ead8');R(x-8,y,3,5,'#f4ead8')});
  rue(g,jour);
  platane(522);platane(612);platane(1052);fontaine(568);banc(528);panneau(52,'< PORT');arret(1088);
  for(const x of[96,376,636,896])reverbere(x,BY+30,jour);for(const x of[240,620,780,1010])reverbere(x,BY+100,jour);
  terrasse(262,BY+24,'#d7263d');terrasse(350,BY+24,'#d7263d');scooter(424,BY+31,'#3db8f5');scooter(850,BY+31,'#ff5fa2');caisses(120,BY+20);caisses(1012,BY+20);
  /* premier plan : bittes et cordages au bord */
  for(let x=60;x<LARG;x+=150)objet(x,H-2,30,20,({R,rond})=>{rond(15,14,13,4,'#c0a078');rond(15,13,9,3,N);R(10,2,11,12,N);R(11,3,9,10,'#3a3e50');R(8,0,15,4,N);R(11,1,9,1,'#8a90a8')});
  couches={loin,sol};pourJour=jour;mini=null;
}
const GENS=[
 {id:'marius',x:208,y:BY+14,nom:'Marius',action:'💰 Vendre',ap:{peau:3,cheveux:1,coiffe:8,barbe:4,haut:0,veste:'#2176d9',pantalon:2}},
 {id:'fanny',x:306,y:BY+14,nom:'Fanny',action:'📜 Mission',ap:{peau:2,cheveux:4,coiffe:10,haut:1,veste:'#d7263d',pantalon:0,boucle:1}},
 {id:'momo',x:750,y:BY+14,nom:'Momo',action:'🛒 Acheter',ap:{peau:5,cheveux:0,coiffe:1,barbe:2,haut:8,veste:'#17365a',pantalon:1,chapeau:1}},
 {id:'josette',x:476,y:BY+22,nom:'Mamie Josette',action:'💬 Parler',ap:{peau:1,cheveux:7,coiffe:8,haut:3,veste:'#7b4fd6',pantalon:0},dit:['Mon mari est parti pêcher en 1997. Il répond toujours pas, ce rat.','Mange quelque chose, tu es épais comme une sardine.','Le gros mord dans la calanque. C’est là que j’ai connu Raymond.']},
 {id:'dede',x:820,y:BY+20,nom:'Dédé',action:'💬 Parler',ap:{peau:2,cheveux:6,coiffe:6,barbe:2,haut:1,veste:'#ffffff',pantalon:3,chapeau:1},dit:['J’ai gagné aux boules en 1984. J’en parle pas. Sauf tous les jours.','Au loto j’ai jamais eu que des numéros de téléphone. Et ils étaient faux.','Fanny ? Jamais embrassée. La Fanny des boules, si. Souvent.']},
 {id:'kevin',x:968,y:BY+20,nom:'Kévin',action:'💬 Parler',ap:{peau:0,cheveux:3,coiffe:2,haut:1,veste:'#ff5fa2',pantalon:5},dit:['J’achète une pastèque. C’est pour la muscu.','Je sens le monoï ou le merguez ? Sois franc.','Le car des calanques est à l’heure. Une fois. En 2019.']}
];
/* les coins de pêche : on y va à pied, puis on s'assoit dans la vue du lieu */
const COINS=[
 {x:52,y:BY+40,nom:'Le ponton',texte:'⚓ Aller au ponton',lieu:'ponton',chances:[34,26,18,10,6,0,6,0,8,0]},
 {x:1088,y:BY+44,nom:'La calanque',texte:'🚌 La calanque',lieu:'calanque',chances:[0,12,8,14,22,20,10,9,3,3]}
];
let x=130,y=BY+50,dir='bas',pas=0,bouge=false,camx=0,mini=null,pieces=[];
const poses=new Map(),pigeons=[];
function perso(ap,d,p,b){const cle=JSON.stringify(ap)+d+(b?Math.floor(p*2)%16:'r');let c=poses.get(cle);
  if(!c){const[t,q]=toile(128,160);q.scale(2,2);Perso.sprite(q,32,70,apparence(ap),d,b?p:0,b);c=t;poses.set(cle,c)}return c}
const marche=(a,b)=>a>=20&&a<=LARG-14&&b>=BY+8&&b<=BY+104&&!murs.some(([mx,my,l,h])=>a>mx&&a<mx+l&&b>my&&b<my+h);
function preparer(){
  if(pourJour!==Ponton.jour())batir();
  if(!pieces.length)for(let i=0,k=0;k<8&&i<300;i++){const a=130+al(i*3.1+new Date().getDate())*940,b=BY+14+al(i*7.7+2)*84;if(marche(a,b)){pieces.push({x:a,y:b,pris:false});k++}}
  if(!pigeons.length)for(let i=0;i<9;i++)pigeons.push({x:(i<5?545:700)+al(i)*60,y:BY+48+al(i+4)*40,vol:0});
}
function avancer(dt,jx,jy){
  const n=Math.hypot(jx,jy);bouge=n>.15;for(const p of pigeons){if(p.vol){p.vol+=dt;if(p.vol>9)p.vol=0}else if(Math.hypot(p.x-x,p.y-y)<26)p.vol=.01}
  if(!bouge)return 0;
  const v=Math.min(1,n)*dt,dx=jx/n*v*96,dy=jy/n*v*66;if(marche(x+dx,y))x+=dx;if(marche(x,y+dy))y+=dy;
  dir=Math.abs(jx)>Math.abs(jy)*.7?(jx>0?'droite':'gauche'):(jy>0?'bas':'haut');pas+=dt*11;
  let pris=0;for(const p of pieces)if(!p.pris&&Math.hypot(p.x-x,p.y-y)<12){p.pris=true;pris++}return pris;
}
function proche(){
  for(let i=0;i<COINS.length;i++)if(Math.abs(x-COINS[i].x)<30)return{coin:i,texte:COINS[i].texte};
  for(const p of GENS)if(Math.abs(x-p.x)<30&&Math.abs(y-p.y)<34)return{gens:p,texte:p.action};
  return null;
}
/* g : le canvas du jeu ; Z : points d'écran par pixel de scène ; oy : décalage vertical */
function dessiner(g,W,Hh,Z,oy,s,av){
  const jour=Ponton.jour(),vl=W/Z;camx=Math.max(0,Math.min(LARG-vl,x-vl/2));const cz=Math.round(camx*Z);
  g.imageSmoothingEnabled=false;g.fillStyle=jour?'#2f7fd0':'#121338';g.fillRect(0,0,W,Hh);
  g.save();g.translate(0,Math.round(oy));
  g.drawImage(couches.loin,-Math.round(camx*.35*Z),0,LARG*Z,BY*Z);
  g.drawImage(couches.sol,-cz,0,LARG*Z,H*Z);
  g.translate(-cz,0);g.scale(Z,Z);
  const R=(a,b,l,h,c)=>{g.fillStyle=c;g.fillRect(a,b,l,h)};
  /* mouettes, fumée, reflets qui vivent */
  for(let i=0;i<4;i++){const a=((s*(9+i*2)+i*290)%(LARG+60))-30,b=66+i*11+Math.sin(s+i)*4,v=Math.sin(s*7+i)>0?1:0;R(a,b,3,1,N);R(a+4,b,3,1,N);R(a+3,b+1,1,1,N);R(a-1,b-v,2,1,N);R(a+6,b-v,2,1,N)}
  for(const[x0,x1]of[[0,96],[500,636],[1030,LARG]])for(let i=0;i<16;i++){const a=x0+((al(i*5+x0)*(x1-x0)+s*7)%(x1-x0-6));if(Math.sin(s*2+i)>0)R(a,BY-48+al(i*9)*34,5,1,jour?'#e8ffff':'#ffd470')}
  for(let i=0;i<10;i++){const t=(s*1.1+i/10)%1;R(568+Math.sin(i*2.4)*t*22,BY+30-64+t*t*48-t*8,2,3,'rgba(220,248,255,.85)')}
  for(const p of pieces)if(!p.pris){const l=Math.max(1,Math.abs(Math.cos(s*3+p.x))*4),h=p.y-8+Math.sin(s*3+p.y)*2;R(p.x-l-1,h-5,l*2+2,10,N);R(p.x-l,h-4,l*2,8,'#ffd23f');R(p.x-l/2,h-2,l,2,'#fff6c4')}
  const k=5/6,liste=objets.map(o=>[o.pied,()=>g.drawImage(o.c,o.x,o.y)]);
  const quelquun=(px,py,c,souffle)=>[py,()=>{g.fillStyle='rgba(20,6,10,.4)';g.beginPath();g.ellipse(px,py,15,4,0,0,7);g.fill();g.drawImage(c,px-64*k,py-140*k-souffle,128*k,160*k)}];
  GENS.forEach((p,i)=>liste.push(quelquun(p.x,p.y,perso(p.ap,'bas',0,false),Math.sin(s*2+i)>.6?1:0)));
  liste.push(quelquun(x,y,perso(av,dir,pas,bouge),0));
  for(const p of pigeons)liste.push([p.y,()=>{const v=p.vol,a=p.x+v*40,b=p.y-v*70,picore=!v&&Math.sin(s*3+p.x)>.4?2:0;if(v>2)return;
    if(v){R(a-7,b-5-Math.sin(s*30)*4,6,2,'#c8d0e0');R(a+3,b-5-Math.sin(s*30)*4,6,2,'#c8d0e0')}R(a-4,b-6,9,6,N);R(a-3,b-5,7,4,'#8a92a8');R(a+2,b-10+picore*2,5,5,N);R(a+3,b-9+picore*2,3,3,'#5a8a8a');R(a+7,b-8+picore*2,2,1,'#e89040');if(!v){R(a-2,b,1,2,'#d8603c');R(a+2,b,1,2,'#d8603c')}}]);
  liste.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
  const nom=(t,a,b)=>{g.font="7px 'Lilita One',sans-serif";g.textAlign='center';g.lineWidth=2;g.lineJoin='round';g.strokeStyle=N;g.strokeText(t,a,b);g.fillStyle='#fff';g.fillText(t,a,b)};
  for(const p of GENS)if(Math.abs(p.x-x)<60)nom(p.nom,p.x,p.y+11);
  if(!jour){g.globalCompositeOperation='lighter';for(const a of[96,240,376,620,636,780,896,1010]){const b=a===240||a===620||a===780||a===1010?BY-1:BY-71,h=g.createRadialGradient(a,b,0,a,b,44);h.addColorStop(0,'rgba(255,180,80,.45)');h.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=h;g.fillRect(a-44,b-44,88,88)}g.globalCompositeOperation='source-over'}
  g.restore();
}
window.Ville={LARG,COINS,GENS,preparer,avancer,proche,dessiner,marche,ou:()=>({x,y}),placer:(a,b)=>{x=a;y=b}};
})();
