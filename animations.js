/* Animations du personnage : les poses dessinées de l'ancien moteur (personnage.js).
   Anim.dessine(g,x,y,ap,dir,etat,phase) : etat 'repos' | 'marche' | 'course' ; phase en cycles. */
(function(){
const IMAGES=new Map();
function dessine(g,x,y,ap,dir,etat,phase){
  const m=etat!=='repos',i=m?((Math.floor(phase*16)%16)+16)%16:0,cligne=!m&&(performance.now()+x*37)%3400<130;
  const k=JSON.stringify(ap)+dir+i+m+cligne;let c=IMAGES.get(k);
  if(!c){if(IMAGES.size>500)IMAGES.clear();IMAGES.set(k,c=Perso.graverFin(Object.assign({},Perso.DEF_AP,ap),dir||'bas',i/2,m,0,cligne))}
  g.drawImage(c,Math.round(x-32),Math.round(y-70),64,80);
}
window.Anim={dessine};
})();
