/* Animations complètes de l'ancien moteur (personnage.js, poseDe) :
   marche et course à 24 images, départ, arrêt, demi-tour, respiration, clignements, regards, report de poids.
   Anim.dessine(g,x,y,ap,dir,etat,phase,qui) : etat 'repos' | 'marche' | 'course' ; phase en cycles ;
   qui : un objet propre au personnage, où l'on garde ce qu'il faisait à l'image d'avant. */
(function(){
const GESTES=[[600,12,1.7],[620,12,1.9],[700,8,1.1],[710,8,1.1]];   /* report de poids, grande inspiration, regard à gauche, à droite */
function pose(ap,dir,etat,phase,q,t){
  const m=etat!=='repos';
  if(q.m===undefined){q.m=m;q.dir=dir;q.t0=-9;q.prochain=t+1.5+Math.random()*4;q.cl=t+Math.random()*3}
  if(m!==q.m){q.trans=m?200:220;q.t0=t;q.m=m;q.geste=null;q.prochain=t+2+Math.random()*3}
  else if(m&&dir!==q.dir){q.trans=(dir==='droite'||dir==='bas')?240:245;q.t0=t}
  q.dir=dir;
  const k=(t-q.t0)/(q.trans===220?.2:.13);
  if(q.trans&&k<1)return q.trans+Math.min(4,Math.floor(k*5));
  if(m)return 1+(((Math.floor(phase*24)%24)+24)%24);
  if(!q.geste&&t>q.prochain){const n=dir==='bas'?GESTES.length:2;q.geste=GESTES[Math.floor(Math.random()*n)];q.g0=t}
  if(q.geste){const[base,n,duree]=q.geste,u=(t-q.g0)/duree;if(u<1)return base+Math.min(n-1,Math.floor(u*n));q.geste=null;q.prochain=t+2.5+Math.random()*4}
  if(t>q.cl+.12)q.cl=t+2+Math.random()*3;
  return 100+(Math.floor(t*4.5)%8)+(t>q.cl?300:0);
}
function dessine(g,x,y,ap,dir,etat,phase,qui){
  const a=etat==='course'?(qui.court&&qui.de===ap?qui.court:(qui.de=ap,qui.court=Object.assign({},ap,{court:1}))):ap;
  const c=Perso.poseDe(a,dir||'bas',pose(ap,dir||'bas',etat,phase,qui,performance.now()/1000));
  g.drawImage(c,Math.round(x-Perso.CASE_L/2),Math.round(y-Perso.CASE_H+10),Perso.CASE_L,Perso.CASE_H);
}
window.Anim={dessine};
})();
