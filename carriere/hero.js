/* LE PERSONNAGE DE LA CRÉATION (../perso3.js, « le Marin ») dans la carrière :
   attente qui respire, clignement, marche à 32 images, élan, poussière, ombres. */
(function(){
/* l'atelier de peinture vit à la racine du site : on l'y envoie */
if(window.Worker){const W=window.Worker;window.Worker=function(u,o){return new W(String(u).startsWith('perso3-w')?'../'+u:u,o)};}
window.HERO=function(pose0,perso0,cadence){
  const M=window.Marin;if(!M)return[pose0,perso0];
  const TAILLE=.108;                                   /* unités du monde par unité du dessin */
  let choix={};
  try{const s=JSON.parse(localStorage.getItem('sb-zpfkekiavlfphialvphi-auth-token')||'null'),
        a=(s&&s.user&&s.user.user_metadata.avatar)||JSON.parse(localStorage.getItem('bd_avatar')||'null');
      choix=(a&&a.v2)||{};}catch(e){}
  let sp=null,taille=0,dist=0,sens=1,elan=0,pas0=0;const nuages=[],ombres=new WeakMap();
  const silhouette=im=>{let c=ombres.get(im);if(!c){c=document.createElement('canvas');c.width=Math.ceil(im.width/3);c.height=Math.ceil(im.height/3);
    const q=c.getContext('2d');q.drawImage(im,0,0,c.width,c.height);q.globalCompositeOperation='source-in';q.fillStyle='#241426';q.fillRect(0,0,c.width,c.height);ombres.set(im,c);}return c;};
  const perso=function(g,x,y,ap,dir,pas,marche,enCourse){
    const s=TAILLE*g.getTransform().a;
    if(!sp||s>taille*1.15){taille=s;const n=M.creer(choix,s,'jour',{pret:()=>{if(sp&&sp!==n)sp.liberer();sp=n;}});if(!sp)sp=n;}
    if(!sp.repos)return;                               /* il se peint : une fraction de seconde */
    const d=String(dir||'');if(d.includes('gauche'))sens=-1;else if(d.includes('droite'))sens=1;
    /* le moteur compte les pas selon le chemin parcouru : les pieds ne glissent pas */
    const t=Date.now()/1000;
    if(marche)dist=(pas||0)/cadence;
    elan+=((marche?1:0)-elan)*.15;
    const k=TAILLE,B=M.BOITE,enPas=marche?dist/k:null;
    /* l'ombre : une tache aux pieds, et la silhouette couchée à l'opposé du soleil */
    g.save();g.fillStyle='rgba(36,20,38,.3)';g.beginPath();g.ellipse(x,y+1,9,3,0,0,7);g.fill();
    let im=sp.repos;if(marche&&sp.fini){const i=((Math.floor(enPas/M.PAS*32)%32)+32)%32;im=sp.marche[i]||sp.marche[i&~1]||sp.marche[i&~3]||im;}
    g.globalAlpha=.26;g.translate(x,y+1);g.transform(1,0,-.85,-.42,0,0);g.scale(sens,1);
    g.drawImage(silhouette(im),B.X0*k,B.Y0*k,B.LARG*k,B.HAUT*k);g.restore();
    const pied=marche?Math.floor(dist/(M.PAS*k/2)):0;   /* la poussière, à chaque appui */
    if(marche&&pied!==pas0){pas0=pied;nuages.push({x:-sens*3,y:0,t});}
    for(let i=nuages.length-1;i>=0;i--){const n=nuages[i],a=(t-n.t)/.55;if(a>1){nuages.splice(i,1);continue;}
      g.fillStyle='rgba(214,190,146,'+(.5*(1-a)).toFixed(2)+')';
      for(const[ox,oy,r]of[[-3,0,2.2],[1,-1,1.6],[4,0,1.3]]){g.beginPath();g.arc(x+n.x+ox*(1+a*1.4),y+oy-a*4,r*(.6+a),0,7);g.fill();}}
    g.save();g.translate(x,y+1);g.rotate(sens*.055*elan*(enCourse?1.8:1));g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
    M.poser(g,sp,0,0,k,enPas,sens,t);g.restore();
  };
  return[pose0,perso];
};
})();
