/* le centre-ville : une grande rue vue de face, où l'on marche dans les deux sens et en profondeur.
   Coordonnées en pixels de scène (comme le ponton). */
(function(){
const LARG=3600,H=390,BY=268,N='#1d0f10',RANGS=5,HT=H*RANGS+120;
/* les escaliers : par où l'on descend d'une rue à l'autre */
const ESC=[[],[[700,796],[1712,1808],[2900,2996]],[[372,468],[1400,1496],[2350,2446],[3300,3396]],[[860,956],[2000,2096],[3050,3146]],[[372,468],[1180,1276],[2010,2106],[2760,2856]]];
const al=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const toile=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]};
const pin=g=>{const R=(x,y,l,n,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(l),Math.round(n))};
  const rond=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const l=Math.round(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry+ry*.6))));R(cx-l,cy+y,l*2+1,1,c)}};
  const halo=(x,y,r,c,a)=>{const h=g.createRadialGradient(x,y,0,x,y,r),[u,v,w]=hex(c);h.addColorStop(0,`rgba(${u},${v},${w},${a})`);h.addColorStop(1,`rgba(${u},${v},${w},0)`);g.fillStyle=h;g.fillRect(x-r,y-r,2*r,2*r)};return{R,rond,halo}};
const F={A:'111101111101101',B:'110101110101110',C:'111100100100111',D:'110101101101110',E:'111100110100111',F:'111100110100100',G:'111100101101111',H:'101101111101101',I:'111010010010111',J:'001001001101111',K:'101101110101101',L:'100100100100111',M:'1000111011101011000110001',N:'110101101101101',O:'111101101101111',P:'111101111100100',Q:'111101101111001',R:'110101110101101',S:'111100111001111',T:'111010010010010',U:'101101101101111',V:'101101101101010',X:'101101010101101',Y:'101101010010010',Z:'111001010100111','\'':'010010000000000','É':'111100110100111',' ':'000000000000000','>':'100010001010100','<':'001010100010001'};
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
let objets=[],murs=[],lumieres=[],DY=0;
function objet(x,pied,l,h,dessin,mur){const[c,g]=toile(l,h);dessin(pin(g),g);pied+=DY;objets.push({c,x:Math.round(x-l/2),y:pied-h,pied});if(mur)murs.push([x-mur/2,pied-4,mur,7])}
const platane=x=>objet(x,BY+28,76,150,({R,rond})=>{R(33,66,11,82,N);R(34,66,9,82,'#a89478');for(let i=0;i<14;i++)R(34+al(i+x)*6,70+i*5.5,3,4,['#d8c8a4','#786450','#c0a884'][i%3]);R(41,66,2,82,'#d8c090');R(27,144,23,6,N);R(28,145,21,4,'#5a4438');
  const n=(a,b,r,s)=>{rond(a,b,r+1,s+1,N);rond(a,b,r,s,'#2f6438');rond(a+2,b-2,r-4,s-3,'#478444');rond(a+5,b-5,Math.round(r*.5),Math.round(s*.5),'#68a84c');for(let i=0;i<r*s/3;i++){const u=al(i*2.3+a)*2-1,v=al(i*4.7+b)*2-1;if(u*u+v*v<1)R(a+u*r,b+v*s,2,1,v<-.2?'#a8d060':'#1e4834')}};
  n(20,50,18,15);n(56,52,18,15);n(38,24,24,20);n(38,52,20,15)},10);
const reverbere=(x,pied,jour)=>lumieres.push([x,pied-101+DY])&&objet(x,pied,24,112,({R,halo})=>{R(10,18,4,90,N);R(11,18,2,90,'#4a5068');R(7,104,10,8,N);R(9,105,6,6,'#3a3e50');R(3,2,18,18,N);R(5,6,14,11,jour?'#b8d8e0':'#ffe49a');R(11,6,2,11,N);R(2,2,20,3,N);R(9,0,6,3,N);if(!jour)halo(12,11,12,'#ffd070',.9)},6);
const banc=x=>objet(x,BY+22,46,24,({R})=>{R(1,0,44,8,N);R(2,1,42,3,'#4aa878');R(2,5,42,2,'#2f7a5a');R(0,11,46,7,N);R(1,12,44,4,'#4aa878');R(4,18,4,6,N);R(38,18,4,6,N)},40);
const terrasse=(x,pied,parasol)=>objet(x,pied,48,78,({R,rond})=>{for(let j=0;j<14;j++){const w=8+j*1.5;R(24-w-1,4+j,w*2+2,1,N);for(let i=-w;i<w;i++)R(24+i,4+j,1,1,Math.floor((i+40)/8)%2?'#f6ead4':parasol)}R(1,18,46,2,N);R(23,20,2,42,N);rond(24,54,15,4,N);rond(24,53,13,3,'#e8e0d8');R(23,56,3,18,N);R(17,73,15,3,N);R(17,45,5,8,N);R(18,46,3,6,'#ffd23f');R(30,48,4,5,N);R(31,49,2,3,'#f4ead8');for(const a of[2,37]){R(a,52,9,3,N);R(a+1,55,2,21,N);R(a+6,55,2,21,N);R(a,62,9,3,'#a0683a')}},30);
const scooter=(x,pied,col)=>objet(x,pied,46,34,({R,rond})=>{for(const a of[9,36]){rond(a,26,7,7,N);rond(a,26,3,3,'#8a90a8')}R(8,16,28,10,N);R(9,17,26,8,col);R(9,17,26,2,mix(col,'#ffffff',.4));R(8,11,16,6,N);R(9,12,14,4,'#3a2a2a');R(32,6,5,18,N);R(33,7,3,16,col);R(29,3,11,4,N);R(38,8,4,5,'#ffe49a')},40);
const caisses=(x,pied)=>objet(x,pied,34,32,({R})=>{const c=(a,b)=>{R(a,b,18,16,N);R(a+1,b+1,16,14,'#a0683a');R(a+1,b+1,16,3,'#e0a860');for(let i=0;i<11;i++)R(a+3+i,b+5+i*.8,2,2,'#5a3418')};c(0,16);c(16,16);c(7,0)},30);
const fontaine=x=>objet(x,BY+30,86,76,({R,rond})=>{rond(43,62,42,12,N);rond(43,60,40,11,'#c8bcb0');rond(43,57,34,8,'#5ab8d8');rond(38,55,16,3,'#c8f0f8');R(38,16,11,42,N);R(39,17,9,40,'#d8d0c4');R(45,17,3,40,'#a89c94');rond(43,30,18,5,N);rond(43,28,16,4,'#d8d0c4');rond(43,27,12,2,'#8ad0e8');rond(43,12,7,7,N);rond(43,11,5,5,'#e8e0d4')},80);
const marcheurs=0,arret=x=>objet(x,BY+26,60,96,({R})=>{R(2,10,3,86,N);R(55,10,3,86,N);R(0,6,60,8,N);R(1,7,58,5,'#2176d9');R(6,16,48,48,N);R(7,17,46,46,'#a8d8e8');R(10,20,40,26,'#f6ead4');R(12,30,36,14,'#2a94c4');for(let j=0;j<12;j++){R(12,32-j,12-j,1,'#e8d4b8');R(36+j,32-j,12-j,1,'#d8c0a8')}mot(R,'CALANQUES',30,49,N,1);mot(R,'BUS',30,56,'#d8423c',1);R(8,74,44,5,N);R(9,75,42,3,'#4aa878')},56);
const panneau=(x,t)=>objet(x,BY+24,82,70,({R})=>{R(39,24,5,46,N);R(40,24,3,46,'#8a5030');R(1,6,80,22,N);R(3,8,76,18,'#e0a864');R(3,8,76,2,'#ffd890');mot(R,t,41,12,'#3a140c',2)},8);

let couches=null,pourJour=null;
/* les enseignes de chaque rue : nom, devanture, couleur du bois, couleur de la banne */
const RUES0=[
 [['SAVONNERIE','epice','#5a7a5a','#8ab84c'],['BARBIER','bar','#2a3a5a','#d7263d'],['DISQUES','tabac','#4a2a5a','#7b4fd6'],['GLACIER','pain','#7a3a5a','#ff7aa8'],['LIBRAIRIE','tabac','#2a5a3a','#3f8a5c'],['SALLE DE SPORT','peche','#3a3a44','#e8871e'],['FRIPERIE','tabac','#6a4a2a','#2ec4b6'],['SANTONS','epice','#8a5030','#c8322a'],['PHARMACIE','bar','#2a6a4a','#1f8a4c'],['TATOUAGE','bar','#1a1a22','#5a5e78'],['VOYANTE','tabac','#3a2a5a','#8a5ad0'],['GALERIE','epice','#4a4a5a','#2176d9']],
 [['MARIUS','poisson','#2f5a7a','#2176d9'],['CHEZ FANNY','bar','#6a2a3c','#d7263d'],['BOULANGERIE','pain','#8a5030','#e8871e'],['CHEZ MOMO','peche','#3f6a48','#1f8a4c'],['TABAC','tabac','#7a2a34','#b8323c'],['PRIMEUR','epice','#4a6a34','#5a9a3c'],['BOUCHERIE','poisson','#7a1a24','#d7263d'],['CORDONNIER','tabac','#5a3a24','#c87a32'],['FLEURISTE','epice','#3f6a5a','#ff7aa8'],['QUINCAILLERIE','peche','#3a4a6a','#ffb83a'],['KEBAB','pain','#8a2a1a','#ff9f1c'],['BAZAR','tabac','#4a5a8a','#2ec4b6']],
 [['LA BOUILLABAISSE','bar','#1a4a6a','#2176d9'],['PIZZA NINO','pain','#6a2a1a','#d7263d'],['LE PASTIS','bar','#5a5a1a','#ffd23f'],['GLACES','pain','#2a6a7a','#2ec4b6'],['LE MISTRAL','bar','#2a3a6a','#3db8f5'],['COQUILLAGES','poisson','#1a5a5a','#1f8a4c'],['BAR DU PORT','bar','#6a2a3c','#b8323c'],['CREPERIE','pain','#7a4a2a','#e8871e'],['CAPITAINERIE','peche','#24385a','#4a5a9a'],['SOUVENIRS','tabac','#8a3a5a','#ff5fa2'],['CHICHI FREGI','pain','#8a5a1a','#ffb83a'],['LA CRIEE','poisson','#3a4a5a','#5a7a9a']]
];
RUES0.splice(2,0,
 [['SARDINERIE','poisson','#3a5a6a','#3db8f5'],['BRICOLAGE','peche','#5a4a2a','#ffb83a'],['CINÉMA','tabac','#3a1a3a','#d7263d'],['LAVERIE','bar','#2a5a7a','#2ec4b6'],['FROMAGERIE','pain','#7a5a1a','#ffd23f'],['HORLOGER','tabac','#3a3a5a','#7b4fd6'],['JOUETS','epice','#7a2a4a','#ff5fa2'],['SURF SHOP','peche','#1a5a6a','#1f8a4c']],
 [['ÉPICES','epice','#8a4a1a','#e8871e'],['THÉ À LA MENTHE','bar','#1a5a3a','#1f8a4c'],['MIEL','pain','#8a6a1a','#ffb83a'],['OLIVES','epice','#4a5a1a','#8ab84c'],['TISSUS','tabac','#6a1a5a','#c38cff'],['SAVON','epice','#3a5a5a','#2ec4b6'],['POISSON FRIT','poisson','#7a2a1a','#d7263d'],['NAVETTES','pain','#7a4a2a','#c87a32']]);
const RUES=RUES0;
const placesDe={};   /* les vides de chaque rue : escaliers, belvédères, places */
function mur(g,jour){const{R,rond}=pin(g);
  R(0,0,LARG,BY,jour?'#b8a088':'#4a3a54');
  for(let y=0,r=0;y<BY;y+=12,r++)for(let x=-(r%2)*13;x<LARG;x+=26){R(x,y,25,11,jour?['#c4ac90','#b49c84','#ccb498'][Math.floor(al(x+y*3)*3)]:['#544260','#483856','#5c4a68'][Math.floor(al(x+y*3)*3)]);R(x,y,25,1,jour?'#dcc8ac':'#6c5878')}
  R(0,0,LARG,7,jour?'#e8d8c0':'#8a7490');R(0,7,LARG,3,N);
  for(let i=0;i<LARG/22;i++){const x=al(i*5)*LARG,y=14+al(i*9)*80,n=4+al(i)*7;for(let k=0;k<n;k++){const a=x+(al(i+k)-.5)*30,b=y+al(i*k+2)*26;rond(Math.round(a),Math.round(b),7,5,'#2f5a38');rond(Math.round(a+1),Math.round(b-1),5,3,'#478444');if(al(a)>.7)R(a,b,2,2,al(b)>.5?'#ff5fa2':'#c88ae8')}}
  for(let x=20;x<LARG;x+=9){R(x,-1,2,9,'#2a2430')}R(0,0,LARG,2,'#2a2430');
}
function escalier(g,x0,x1,jour){const{R,rond}=pin(g),l=x1-x0;
  R(x0-6,0,l+12,BY+2,N);R(x0,0,l,BY+2,jour?'#d8c0a0':'#6c5470');
  for(let y=0;y<BY;y+=13){R(x0,y,l,9,jour?'#e4d0ac':'#7e6480');R(x0,y,l,2,jour?'#fff0d0':'#a0849c');R(x0,y+9,l,4,jour?'#a88c70':'#4a3652')}
  for(const x of[x0-6,x1]){R(x,0,6,BY,'#8a7268');R(x+1,0,3,BY,'#c8ae94');for(let y=20;y<BY;y+=44){R(x-2,y,10,6,N);R(x-1,y+1,8,4,'#e8d4b4')}}
  R(x0+l/2-1,6,2,BY-6,'#2a2430');for(let y=18;y<BY;y+=38){R(x0+l/2-2,y,4,10,'#2a2430')}
  for(const[x,y]of[[x0+9,70],[x1-9,150],[x0+9,226]]){R(x-7,y,14,12,N);R(x-6,y+1,12,10,'#b86038');rond(x,y-4,8,6,'#2f6438');rond(x+1,y-6,5,4,'#68a84c');R(x-3,y-8,2,2,'#ff5a5a');R(x+3,y-5,2,2,'#ffd23f')}
}
function arcade(g,x0,x1,jour){const{R}=pin(g),n=Math.max(1,Math.round((x1-x0)/70)),l=(x1-x0)/n;
  R(x0-8,96,x1-x0+16,BY-96,N);R(x0-6,98,x1-x0+12,BY-98,jour?'#e8c890':'#7a5a68');R(x0-10,92,x1-x0+20,10,N);R(x0-9,93,x1-x0+18,7,'#f4e4c4');
  for(let i=0;i<n;i++){const cx=x0+l*(i+.5),r=l/2-8,haut=128;
    for(let y=haut;y<BY;y++){const d=Math.max(0,haut+r-y),w=Math.sqrt(Math.max(0,r*r-d*d));R(cx-w-3,y,w*2+6,1,'#a8846c');
      const c=y<196?(jour?['#5ca8e2','#8cc8ee','#c8e6f4'][Math.min(2,(y-haut)/24|0)]:['#452c6e','#b9526c','#ffb060'][Math.min(2,(y-haut)/24|0)]):y<200?(jour?'#e8f8ff':'#ffd470'):(jour?'#2a94c4':'#3a2c60');R(cx-w,y,w*2,1,c)}
    for(let k=0;k<14;k++)R(cx-r+6+al(k*3+x0+i)*(r*2-18),204+al(k*7+i)*52,4+al(k)*6,1,jour?'#a8ecf0':'#ff9a70');
    R(cx-10,214,24,5,'#fff0d8');R(cx-8,219,20,4,i%2?'#d7263d':'#2f6fb0');R(cx+1,180,2,34,N);for(let j=0;j<24;j++)R(cx+3,184+j,2+j*.4,1,'#f4ead8');
    R(cx-r,BY-24,r*2,3,'#2a2430');for(let k=cx-r+3;k<cx+r;k+=8)R(k,BY-22,2,22,'#2a2430')}
}
function batir(){
  const jour=Ponton.jour();objets=[];murs=[];lumieres=[];mini=null;
  const loin=fond(jour),[sol,g]=toile(LARG,HT),{R,rond}=pin(g);
  const M=jour?['#e8a85c','#d8705c','#f0d498','#c890a8','#8ab4b8','#e89870','#d4c4a0','#a8b888']:['#8a5058','#7a3c58','#8a6468','#6c4470','#4c5478','#8a4c5c','#6a5668','#546058'];
  const V=['#2f6a8a','#3f7a48','#8a3a4a','#c87a32','#4a5a9a','#2f7a6a'];
  /* la mer devant la dernière rue */
  const bas=H*RANGS;R(0,bas-4,LARG,HT-bas+4,jour?'#2a8ac0':'#1e2458');for(let i=0;i<800;i++)R(al(i*3)*LARG,bas+6+al(i*7)*(HT-bas-8),4+al(i)*12,1,jour?(i%3?'#5cc0e0':'#d0f4fa'):(i%3?'#46589a':'#c07088'));
  for(let r=0;r<RANGS;r++){
    DY=r*H;g.save();g.translate(0,DY);
    if(r>0)mur(g,jour);
    const vides=[...ESC[r],...[[[560,660],[1380,1490],[2500,2640]],[[930,1090],[2300,2440]],[[1800,1950],[2800,2900]],[[400,520],[1500,1640],[2450,2560]],[[1580,1690],[3100,3240]]][r]];
    let x=r===RANGS-1?150:96,k=0;const liste=RUES[r];placesDe[r]=vides;
    while(x<LARG-150&&k<90){
      const l=124+Math.floor(al(k*7+r*31)*4)*6,v=vides.find(([a,b])=>x<b+8&&x+l>a-8);
      if(v){x=v[1]+10;continue}
      if(x+l>LARG-110)break;
      const[nom,quoi,bois,store]=liste[k%liste.length],large_=Math.max(l,longueur(nom)*2+26);
      if(vides.some(([a,b])=>x<b+8&&x+large_>a-8)){x=vides.find(([a,b])=>x<b+8&&x+large_>a-8)[1]+10;continue}
      immeuble(g,x,large_,M[(k*3+r)%M.length],V[(k+r*2)%V.length],72+Math.floor(al(k*11+r)*4)*8,jour,()=>boutique(g,x,large_,nom,bois,store,jour,ETALS[quoi](g)));
      x+=large_+4;k++;
    }
    for(const[a,b]of ESC[r])escalier(g,a,b,jour);
    if(r>0)for(const[a,b]of vides)if(!ESC[r].some(e=>e[0]===a))arcade(g,a+8,b-8,jour);
    if(r===0)for(const[a,b]of[[0,92],...vides,[x,LARG]])trouee(g,a,b,jour);
    const fil=(x0,x1,y)=>{for(let a=x0;a<x1;a++){const t=(a-x0)/(x1-x0),yy=y+Math.sin(t*Math.PI)*9;R(a,yy,1,1,N);if((a-x0)%13===6){const c=['#d7263d','#ffd23f','#2176d9','#5cbf4a','#ff5fa2'][((a-x0)/13|0)%5];for(let j=0;j<8;j++)R(a-4+j*.5,yy+1+j,8-j,1,c)}}};
    for(const[a,b]of vides)if(!ESC[r].some(e=>e[0]===a))fil(a-4,b+4,104);
    rue(g,jour);
    for(const[a,b]of ESC[r]){R(a,BY-2,b-a,34,jour?'#e4d0ac':'#7e6480');for(let y=BY;y<BY+32;y+=8)R(a,y+6,b-a,2,jour?'#a88c70':'#4a3652')}
    g.restore();
    /* le mobilier de la rue */
    for(let a=130,i=0;a<LARG-40;a+=190,i++)if(!ESC[r].some(([p,q])=>a>p-20&&a<q+20))reverbere(a,BY+30,jour);
    for(let a=340,i=r;a<LARG-160;a+=257,i++){if(ESC[r].some(([p,q])=>a>p-50&&a<q+50))continue;
      const t=i%5;if(r===RANGS-1){terrasse(a,BY+24,['#d7263d','#2176d9','#ffb83a','#1f8a4c'][i%4]);terrasse(a+64,BY+24,['#d7263d','#2176d9','#ffb83a','#1f8a4c'][i%4])}
      else if(t===0)scooter(a,BY+31,['#3db8f5','#ff5fa2','#ffd23f'][i%3]);else if(t===1)caisses(a,BY+20);else if(t===2)platane(a);else if(t===3)banc(a);else terrasse(a,BY+24,'#d7263d')}
    for(const[a,b]of vides)if(!ESC[r].some(e=>e[0]===a)){platane(a+14);platane(b-14);if(b-a>130)fontaine((a+b)/2);else banc((a+b)/2)}
  }
  DY=(RANGS-1)*H;
  panneau(80,'< PORT');DY=0;arret(LARG-46);ESC[1].forEach(([a])=>panneau(a+48,'ESCALIER'));
  for(let r=1;r<RANGS-1;r++){DY=r*H;for(const[a]of ESC[r+1])panneau(a+48,'ESCALIER')}DY=0;
  /* bittes au bord de l'eau, et les pointus amarrés */
  DY=(RANGS-1)*H;for(let a=60;a<LARG;a+=150)objet(a,H-2,30,20,({R,rond})=>{rond(15,14,13,4,'#c0a078');rond(15,13,9,3,N);R(10,2,11,12,N);R(11,3,9,10,'#3a3e50');R(8,0,15,4,N);R(11,1,9,1,'#8a90a8')});DY=0;
  for(let a=120,i=0;a<LARG-80;a+=170,i++){const y=H*RANGS+34+(i%3)*14,c=['#d7263d','#2f6fb0','#3f8a5c','#ffb83a'][i%4];R(a-1,y-1,62,16,N);R(a,y,60,4,'#fff0d8');R(a+4,y+4,52,6,c);R(a+10,y+10,40,4,'#8a2830');R(a+28,y-46,2,46,N);for(let j=0;j<34;j++)R(a+30,y-43+j,2+j*.55,1,'#f4ead8');R(a+30,y-48,9,4,'#d8423c')}
  couches={loin,sol};pourJour=jour;
}
const GENS=[
 {id:'marius',x:165,y:H+BY+14,nom:'Marius',action:'💰 Vendre',ap:{peau:3,cheveux:1,coiffe:8,barbe:4,haut:0,veste:'#2176d9',pantalon:2}},
 {id:'fanny',x:305,y:H+BY+14,nom:'Fanny',action:'📜 Mission',ap:{peau:2,cheveux:4,coiffe:10,haut:1,veste:'#d7263d',pantalon:0,boucle:1}},
 {id:'momo',x:590,y:H+BY+14,nom:'Momo',action:'🛒 Acheter',ap:{peau:5,cheveux:0,coiffe:1,barbe:2,haut:8,veste:'#17365a',pantalon:1,chapeau:1}},
 {id:'josette',x:966,y:H+BY+22,nom:'Mamie Josette',action:'💬 Parler',ap:{peau:1,cheveux:7,coiffe:8,haut:3,veste:'#7b4fd6',pantalon:0},dit:['Mon mari est parti pêcher en 1997. Il répond toujours pas, ce rat.','Mange quelque chose, tu es épais comme une sardine.','Le gros mord dans la calanque. C’est là que j’ai connu Raymond.']},
 {id:'dede',x:850,y:H+BY+20,nom:'Dédé',action:'💬 Parler',ap:{peau:2,cheveux:6,coiffe:6,barbe:2,haut:1,veste:'#ffffff',pantalon:3,chapeau:1},dit:['J’ai gagné aux boules en 1984. J’en parle pas. Sauf tous les jours.','Au loto j’ai jamais eu que des numéros de téléphone. Et ils étaient faux.','Fanny ? Jamais embrassée. La Fanny des boules, si. Souvent.']},
 {id:'kevin',x:1120,y:H+BY+20,nom:'Kévin',action:'💬 Parler',ap:{peau:0,cheveux:3,coiffe:2,haut:1,veste:'#ff5fa2',pantalon:5},dit:['J’achète une pastèque. C’est pour la muscu.','Je sens le monoï ou le merguez ? Sois franc.','Le car des calanques est à l’heure. Une fois. En 2019.']},
 {id:'raoul',x:240,y:BY+18,nom:'Raoul le barbier',action:'💬 Parler',ap:{peau:4,cheveux:1,coiffe:2,barbe:4,haut:2,veste:'#ffffff',pantalon:2},dit:['Je te fais la même coupe que tout le monde ? C’est la seule que je sais.','Une oreille en moins, c’est offert.']},
 {id:'cleo',x:1435,y:BY+30,nom:'Madame Cléo',action:'💬 Parler',ap:{peau:2,cheveux:8,coiffe:10,haut:3,veste:'#7b4fd6',pantalon:2,boucle:1},dit:['Je vois… un poisson. C’est 20 balles pour savoir lequel.','Ton avenir sent un peu la sardine, minot.']},
 {id:'bruno',x:940,y:BY+18,nom:'Coach Bruno',action:'💬 Parler',ap:{peau:5,cheveux:0,coiffe:1,haut:1,veste:'#111111',pantalon:2},dit:['Tu soulèves combien ? En poisson, j’entends.','Le cardio c’est simple : la mouette part avec ton loup, tu cours.']},
 {id:'nino',x:310,y:4*H+BY+20,nom:'Nino',action:'💬 Parler',ap:{peau:2,cheveux:1,coiffe:2,barbe:2,haut:2,veste:'#d7263d',pantalon:2},dit:['Pizza à l’ananas ? Sors de mon trottoir.','La quatre fromages, c’est un fromage quatre fois. Secret.']},
 {id:'loulou',x:900,y:4*H+BY+46,nom:'Loulou',action:'💬 Parler',ap:{peau:1,cheveux:4,coiffe:8,haut:1,veste:'#ffd23f',pantalon:1},dit:['Un pastis et un verre d’eau. Garde l’eau.','Il est quelle heure ? Apéro. Je demandais pour vérifier.']},
 {id:'gaby',x:1635,y:4*H+BY+40,nom:'Capitaine Gaby',action:'💬 Parler',ap:{peau:3,cheveux:6,coiffe:6,barbe:4,haut:0,veste:'#17365a',pantalon:2,chapeau:1},dit:['J’ai navigué partout. Enfin, jusqu’aux îles du Frioul.','Mon bateau prend l’eau. Lui au moins il boit autre chose que du pastis.']},
 {id:'yvette',x:1000,y:2*H+BY+18,nom:'Yvette',action:'💬 Parler',ap:{peau:1,cheveux:6,coiffe:8,haut:3,veste:'#2ec4b6',pantalon:1},dit:['La laverie mange mes chaussettes. Toujours la gauche.','Au cinéma ils passent le même film depuis 1998. Je pleure encore.']},
 {id:'sam',x:2600,y:2*H+BY+30,nom:'Sam',action:'💬 Parler',ap:{peau:5,cheveux:0,coiffe:2,haut:1,veste:'#ff9f1c',pantalon:2},dit:['Je surfe. Enfin, quand y a des vagues. Donc jamais.','Ta canne, elle prend aussi le wifi ?']},
 {id:'hakim',x:700,y:3*H+BY+18,nom:'Hakim',action:'💬 Parler',ap:{peau:4,cheveux:1,coiffe:1,barbe:4,haut:0,veste:'#1f8a4c',pantalon:2},dit:['Un thé ? Tu refuses, je me vexe. Tu acceptes, tu restes trois heures.','Le secret des olives ? Si je te le dis, je dois te faire goûter les 40.']},
 {id:'zoe',x:2250,y:3*H+BY+30,nom:'Zoé',action:'💬 Parler',ap:{peau:2,cheveux:8,coiffe:10,haut:1,veste:'#c38cff',pantalon:1},dit:['Je cherche mon chat. Il est orange et il juge tout le monde.','Le poisson frit d\u2019en face, il nage encore un peu.']}];
/* les coins de pêche : on y va à pied, puis on s'assoit dans la vue du lieu */
const COINS=[
 {x:60,y:4*H+BY+44,nom:'Le ponton',texte:'⚓ Aller au ponton',lieu:'ponton',chances:[34,26,18,10,6,0,6,0,8,0]},
 {x:LARG-46,y:BY+44,nom:'La calanque',texte:'🚌 La calanque',lieu:'calanque',chances:[0,12,8,14,22,20,10,9,3,3]}
];
let x=250,y=H+BY+50,dir='bas',pas=0,bouge=false,camx=0,camy=0,mini=null,pieces=[];
const poses=new Map(),pigeons=[];
function perso(ap,d,p,b){const cle=JSON.stringify(ap)+d+(b?Math.floor(p*2)%16:'r');let c=poses.get(cle);
  if(!c){const[t,q]=toile(128,160);q.scale(2,2);Perso.sprite(q,32,70,apparence(ap),d,b?p:0,b);c=t;poses.set(cle,c)}return c}
const marche=(a,b)=>{let ok=false;for(let r=0;r<RANGS;r++){if(a>=20&&a<=LARG-14&&b>=r*H+BY+8&&b<=r*H+BY+104)ok=true;
  for(const[p,q]of ESC[r])if(a>=p+6&&a<=q-6&&b>=(r-1)*H+BY+100&&b<=r*H+BY+12)ok=true}return ok&&!murs.some(([mx,my,l,h])=>a>mx&&a<mx+l&&b>my&&b<my+h)};
function preparer(){
  if(pourJour!==Ponton.jour())batir();
  if(!pieces.length)for(let i=0,k=0;k<50&&i<2000;i++){const a=130+al(i*3.1+new Date().getDate())*(LARG-200),b=(i%RANGS)*H+BY+14+al(i*7.7+2)*84;if(marche(a,b)){pieces.push({x:a,y:b,pris:false});k++}}
  if(!pigeons.length)for(let i=0;i<50;i++){const c=[[1000,1],[560,0],[1620,4],[1420,0],[700,4],[2350,1],[1850,2],[450,3],[1550,3],[3150,4]][i/5|0];pigeons.push({x:c[0]+al(i)*70,y:c[1]*H+BY+48+al(i+4)*40,vol:0})}
}
function avancer(dt,jx,jy){
  const n=Math.hypot(jx,jy);bouge=n>.15;for(const p of pigeons){if(p.vol){p.vol+=dt;if(p.vol>9)p.vol=0}else if(Math.hypot(p.x-x,p.y-y)<26)p.vol=.01}
  if(!bouge)return 0;
  const v=Math.min(1,n)*dt,dx=jx/n*v*175,dy=jy/n*v*140;if(marche(x+dx,y))x+=dx;if(marche(x,y+dy))y+=dy;
  dir=Math.abs(jx)>Math.abs(jy)*.7?(jx>0?'droite':'gauche'):(jy>0?'bas':'haut');pas+=dt*14;
  let pris=0;for(const p of pieces)if(!p.pris&&Math.hypot(p.x-x,p.y-y)<12){p.pris=true;pris++}return pris;
}
function proche(){
  for(let i=0;i<COINS.length;i++)if(Math.abs(x-COINS[i].x)<30&&Math.abs(y-COINS[i].y)<60)return{coin:i,texte:COINS[i].texte};
  for(const p of GENS)if(Math.abs(x-p.x)<30&&Math.abs(y-p.y)<34)return{gens:p,texte:p.action};
  return null;
}
/* g : le canvas du jeu ; Z : points d'écran par pixel de scène ; oy : décalage vertical */
function dessiner(g,W,Hh,Z,oy,s,av){
  const jour=Ponton.jour(),vl=W/Z,vh=Hh/Z;camx=Math.max(0,Math.min(LARG-vl,x-vl/2));camy=Math.max(0,Math.min(HT-vh,y-vh*.74));
  const cz=Math.round(camx*Z),cy=Math.round(camy*Z);
  g.imageSmoothingEnabled=false;g.fillStyle=jour?'#2f7fd0':'#121338';g.fillRect(0,0,W,Hh);
  g.save();
  g.drawImage(couches.loin,-Math.round(camx*.35*Z),-cy,LARG*Z,BY*Z);
  g.translate(-cz,-cy);
  const sx=Math.floor(camx),sy=Math.floor(camy),sl=Math.min(LARG-sx,Math.ceil(vl)+2),sh=Math.min(HT-sy,Math.ceil(vh)+2);
  g.drawImage(couches.sol,sx,sy,sl,sh,sx*Z,sy*Z,sl*Z,sh*Z);
  g.scale(Z,Z);
  const R=(a,b,l,h,c)=>{g.fillStyle=c;g.fillRect(a,b,l,h)};
  /* mouettes, eau qui scintille, fontaines */
  for(let i=0;i<8;i++){const a=((s*(9+i*2)+i*290)%(LARG+60))-30,b=40+i*8+Math.sin(s+i)*4+(i>3?(RANGS-1)*H-30:0),v=Math.sin(s*7+i)>0?1:0;R(a,b,3,1,N);R(a+4,b,3,1,N);R(a+3,b+1,1,1,N);R(a-1,b-v,2,1,N);R(a+6,b-v,2,1,N)}
  for(let i=0;i<120;i++)if(Math.sin(s*2+i)>0)R((al(i*5)*LARG+s*9)%LARG,H*RANGS+6+al(i*9)*108,6,1,jour?'#e8ffff':'#ffd470');
  for(const[fx,fr]of[[1010,1]])for(let i=0;i<10;i++){const t=(s*1.1+i/10)%1;R(fx+Math.sin(i*2.4)*t*22,fr*H+BY+30-64+t*t*48-t*8,2,3,'rgba(220,248,255,.85)')}
  for(const p of pieces)if(!p.pris){const l=Math.max(1,Math.abs(Math.cos(s*3+p.x))*4),h=p.y-8+Math.sin(s*3+p.y)*2;R(p.x-l-1,h-5,l*2+2,10,N);R(p.x-l,h-4,l*2,8,'#ffd23f');R(p.x-l/2,h-2,l,2,'#fff6c4')}
  const vu=o=>o.x<camx+vl&&o.x+o.c.width>camx&&o.y<camy+vh&&o.y+o.c.height>camy;
  const k=5/6,liste=objets.filter(vu).map(o=>[o.pied,()=>g.drawImage(o.c,o.x,o.y)]);
  const quelquun=(px,py,c,souffle)=>[py,()=>{g.fillStyle='rgba(20,6,10,.4)';g.beginPath();g.ellipse(px,py,15,4,0,0,7);g.fill();g.drawImage(c,px-64*k,py-140*k-souffle,128*k,160*k)}];
  GENS.forEach((p,i)=>liste.push(quelquun(p.x,p.y,perso(p.ap,'bas',0,false),Math.sin(s*2+i)>.6?1:0)));
  liste.push(quelquun(x,y,perso(av,dir,pas,bouge),0));
  for(const p of pigeons)liste.push([p.y,()=>{const v=p.vol,a=p.x+v*40,b=p.y-v*70,picore=!v&&Math.sin(s*3+p.x)>.4?2:0;if(v>2)return;
    if(v){R(a-7,b-5-Math.sin(s*30)*4,6,2,'#c8d0e0');R(a+3,b-5-Math.sin(s*30)*4,6,2,'#c8d0e0')}R(a-4,b-6,9,6,N);R(a-3,b-5,7,4,'#8a92a8');R(a+2,b-10+picore*2,5,5,N);R(a+3,b-9+picore*2,3,3,'#5a8a8a');R(a+7,b-8+picore*2,2,1,'#e89040');if(!v){R(a-2,b,1,2,'#d8603c');R(a+2,b,1,2,'#d8603c')}}]);
  liste.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
  const nom=(t,a,b)=>{g.font="7px 'Lilita One',sans-serif";g.textAlign='center';g.lineWidth=2;g.lineJoin='round';g.strokeStyle=N;g.strokeText(t,a,b);g.fillStyle='#fff';g.fillText(t,a,b)};
  for(const p of GENS)if(Math.abs(p.x-x)<60)nom(p.nom,p.x,p.y+11);
  if(!jour){g.globalCompositeOperation='lighter';for(const[a,b]of lumieres){if(a<camx-50||a>camx+vl+50||b<camy-50||b>camy+vh+50)continue;const h=g.createRadialGradient(a,b,0,a,b,44);h.addColorStop(0,'rgba(255,180,80,.45)');h.addColorStop(1,'rgba(255,180,80,0)');g.fillStyle=h;g.fillRect(a-44,b-44,88,88)}g.globalCompositeOperation='source-over'}
  g.restore();
}
function plan(cv){preparer();cv.width=1200;cv.height=Math.round(HT/3);const g=cv.getContext('2d');g.fillStyle='#5ca8e2';g.fillRect(0,0,cv.width,cv.height);g.drawImage(couches.sol,0,0,cv.width,cv.height);
  g.fillStyle='#fff';g.beginPath();g.arc(x/3,y/3-10,17,0,7);g.fill();g.fillStyle='#e8423c';g.beginPath();g.arc(x/3,y/3-10,11,0,7);g.fill()}
window.Ville={LARG,HT,plan,COINS,GENS,preparer,avancer,proche,dessiner,marche,ou:()=>({x,y}),placer:(a,b)=>{x=a;y=b}};
})();
