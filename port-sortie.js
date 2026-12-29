/* Le quai de La Grande Sortie, au nord de la carte : des dalles et le bord de pierre, sans bâtiments
   (pris dans la peinture du quai de la rade). Ne sert qu'à sortie.js. */
window.Port=(()=>{
const img=n=>{const i=new Image();i.src='assets/lieux/sol-'+n+'.webp?v=2';return i},jour=img('jour'),soirI=img('soir');
const pret=i=>i.complete&&i.naturalWidth;
/* gauche et large : le bord visible, en coordonnées du monde */
function dessine(g,px,T,soir,gauche,large){
 const w=480,HT=1330*w/1800;
 const peindre=(i,a)=>{if(!pret(i))return;g.save();g.globalAlpha=a;g.imageSmoothingQuality='high';
  for(let x=px-w/2-Math.ceil((px-w/2-gauche)/w)*w;x<gauche+large;x+=w)g.drawImage(i,x,0,w+.6,HT);g.restore()};
 peindre(jour,1);if(soir>0)peindre(soirI,soir);
 /* la terre se perd dans la nuit vers le haut : seul le bord du quai reste éclairé */
 const d=g.createLinearGradient(0,0,0,HT*.92);d.addColorStop(0,'rgba(11,15,48,1)');d.addColorStop(.4,'rgba(11,15,48,.82)');d.addColorStop(1,'rgba(11,15,48,.05)');g.fillStyle=d;g.fillRect(gauche,0,large,HT*.92)}
return{dessine}})();
