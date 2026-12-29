/* Le port de La Grande Sortie, au nord de la carte : on rentre face à la ville, l'eau devant le quai, les maisons derrière,
   la colline et le ciel au fond. C'est la peinture du quai de la rade (assets/lieux/quai.webp). Ne sert qu'à sortie.js. */
window.Port=(()=>{
const img=n=>{const i=new Image();i.src='assets/lieux/port-'+n+'.webp?v=5';return i},jour=img('jour'),soirI=img('soir'),coteJ=img('cote-jour'),coteS=img('cote-soir');
const pret=i=>i.complete&&i.naturalWidth;
/* gauche et large : le bord visible, en coordonnées du monde ; la ville est centrée sur px et posée en haut de la carte */
function dessine(g,px,T,soir,gauche,large){
 const L=480,E=L/1800,HT=1330*E,x=px-L/2,w=1350*E;
 const peindre=(i,c,a)=>{if(!pret(i)||!pret(c))return;g.save();g.globalAlpha=a;g.imageSmoothingQuality='high';
  /* de part et d'autre, la ville continue */
  for(let bx=x-w;bx+w>gauche;bx-=w)g.drawImage(c,bx,0,w+.6,HT);
  for(let bx=x+L;bx<gauche+large;bx+=w)g.drawImage(c,bx-.6,0,w+.6,HT);
  g.drawImage(i,x,0,L,HT);g.restore()};
 peindre(jour,coteJ,1);if(soir>0)peindre(soirI,coteS,soir);
 /* le fanal respire, les réverbères aussi au couchant */
 g.save();g.globalCompositeOperation='screen';
 const halo=(ix,iy,r,a)=>{const cx=x+ix*E,cy=iy*E,d=g.createRadialGradient(cx,cy,0,cx,cy,r);d.addColorStop(0,`rgba(255,222,150,${a})`);d.addColorStop(1,'rgba(255,222,150,0)');g.fillStyle=d;g.fillRect(cx-r,cy-r,r*2,r*2)};
 halo(227,200,40,.3+.3*Math.sin(T*2.2)+soir*.3);
 for(const ix of[569,1194,1472])halo(ix,850,24,.1+soir*.4);
 g.restore()}
return{dessine}})();
