/* Le port de La Grande Sortie : le quai de la rade déjà peint pour le jeu (assets/lieux/quai.webp), détouré de son ciel.
   De jour il est éclairci, au couchant il retrouve ses lumières. Ne sert qu'à sortie.js. */
window.Port=(()=>{
/* l'image fait 1800 x 1153 ; posée sur 560 de large, son bas touche le bord de la carte */
const L=560,HT=L*1153/1800,E=L/1800;
const img=n=>{const i=new Image();i.src='assets/lieux/port-'+n+'.webp?v=1';return i},jour=img('jour'),soirI=img('soir');
function dessine(g,px,bas,T,soir){
 const x=px-L/2,y=bas-HT,pret=i=>i.complete&&i.naturalWidth;
 g.imageSmoothingQuality='high';
 if(pret(jour))g.drawImage(jour,x,y,L,HT);
 if(soir>0&&pret(soirI)){g.save();g.globalAlpha=soir;g.drawImage(soirI,x,y,L,HT);g.restore()}
 /* le fanal respire, les réverbères aussi au couchant */
 g.save();g.globalCompositeOperation='screen';
 const halo=(ix,iy,r,a)=>{const cx=x+ix*E,cy=y+iy*E,d=g.createRadialGradient(cx,cy,0,cx,cy,r);d.addColorStop(0,`rgba(255,222,150,${a})`);d.addColorStop(1,'rgba(255,222,150,0)');g.fillStyle=d;g.fillRect(cx-r,cy-r,r*2,r*2)};
 halo(408,230,34,.35+.3*Math.sin(T*2.2)+soir*.3);
 for(const ix of[569,1194,1472])halo(ix,683,26,.1+soir*.4);
 g.restore()}
return{dessine,HT}})();
