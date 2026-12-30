/* LE PERSONNAGE DE LA CRÉATION (../perso3.js, « le Marin ») dans la carrière :
   attente qui respire, clignement, marche à 32 images, élan, poussière, ombres. */
(function(){
window.HERO=function(pose0,perso0,cadence,joueur){
  const M=window.Marin;if(!M)return[pose0,perso0];
  const TAILLE=.108;                                   /* unités du monde par unité du dessin */
  let choix={};
  try{const s=JSON.parse(localStorage.getItem('sb-zpfkekiavlfphialvphi-auth-token')||'null'),
        a=(s&&s.user&&s.user.user_metadata.avatar)||JSON.parse(localStorage.getItem('bd_avatar')||'null');
      choix=(a&&a.v2)||{};}catch(e){}
  const VUES=['face','face34','profil','dos34','dos'],
        DIR=[[0,1],[1,1],[2,1],[3,1],[4,1],[3,-1],[2,-1],[1,-1]];       /* les angles de gauche : le miroir */
  const sp={};for(const v of VUES)sp[v]={repos:null,cligne:null,marche:[]};
  let taille=0,ouvrier=null,tour=0;
  const ranger=([v,nom,i],im)=>{if(nom==='marche')sp[v].marche[i]=im;else sp[v][nom]=im;};
  function lancer(s,premier){
    const ordre=[premier,...VUES.filter(v=>v!==premier)],liste=[];
    for(const v of ordre)liste.push([v,'repos',0]);
    for(const pas of[4,2,1])for(const v of ordre)for(let i=0;i<16;i+=pas)if(pas===4||i%(pas*2))liste.push([v,'marche',i]);
    for(const v of['face','face34','profil'])liste.push([v,'cligne',0]);
    const moi=++tour;if(ouvrier)ouvrier.terminate();ouvrier=null;
    const ici=()=>{const sc=document.createElement('script');sc.src='marin8.js?v=1';
      sc.onload=async()=>{await window.Marin8.pret();let n=0;const un=()=>{if(moi!==tour||n>=liste.length)return;ranger(liste[n],window.peindre8(choix,s,liste[n]));n++;setTimeout(un,40)};un()};
      document.head.appendChild(sc)};
    if(typeof Worker==='function'&&typeof OffscreenCanvas==='function'){
      ouvrier=new (window.__Worker||Worker)('marin8-w.js?v=1');ouvrier.onerror=()=>{ouvrier=null;ici()};
      ouvrier.onmessage=m=>{if(moi===tour)ranger(m.data.e,m.data.im)};ouvrier.postMessage({choix,s,liste});
    }else ici();
  }
  let dist=0,px=null,py=null,cible=0,vu=0,tourneA=0,pas0=0;const nuages=[],ombres=new WeakMap();
  const silhouette=im=>{let c=ombres.get(im);if(!c){c=document.createElement('canvas');c.width=Math.ceil(im.width/3);c.height=Math.ceil(im.height/3);
    const q=c.getContext('2d');q.drawImage(im,0,0,c.width,c.height);q.globalCompositeOperation='source-in';q.fillStyle='#241426';q.fillRect(0,0,c.width,c.height);ombres.set(im,c);}return c;};
  const ANGLE={bas:0,droite:2,haut:4,gauche:6};
  const perso=function(g,x,y,ap,dir,pas,marche,enCourse){
    const s=Math.min(.9,Math.round(TAILLE*g.getTransform().a*20)/20);
    if(!taille||s>taille*1.15){taille=s;lancer(s,VUES[DIR[cible][0]]);}
    const dx=px===null?0:joueur.x-px,dy=py===null?0:joueur.y-py,dd=Math.hypot(dx,dy);px=joueur.x;py=joueur.y;
    const t=Date.now()/1000;
    if(marche){if(dd>.05&&dd<20){cible=(Math.round(Math.atan2(dx,dy)/(Math.PI/4))+8)%8;dist+=dd;}
      else{const a=ANGLE[dir];if(a!==undefined)cible=a;dist+=1.2;}}
    if(vu!==cible&&t-tourneA>.045){vu=(vu+((cible-vu+8)%8<=4?1:7))%8;tourneA=t;}     /* il pivote, sans sauter */
    elan+=((marche?1:0)-elan)*.15;
    const k=TAILLE,B=M.BOITE,[n,sens]=DIR[vu],P=sp[VUES[n]];
    const i=Math.floor(dist/(M.PAS*k)*16)%16;
    let im=(t%3.7<.13&&!marche&&P.cligne)||P.repos;
    if(marche)im=P.marche[i]||P.marche[i&~1]||P.marche[i&~3]||im;
    if(!im){const a=VUES.find(v=>sp[v].repos);if(!a)return;im=sp[a].repos;}
    g.save();g.fillStyle='rgba(36,20,38,.3)';g.beginPath();g.ellipse(x,y+1,9,3.4,0,0,7);g.fill();
    g.globalAlpha=.26;g.translate(x,y+1);g.transform(1,0,-.85,-.42,0,0);g.scale(sens,1);
    g.drawImage(silhouette(im),B.X0*k,B.Y0*k,B.LARG*k,B.HAUT*k);g.restore();
    const appui=marche?Math.floor(dist/(M.PAS*k/2)):pas0;
    if(appui!==pas0){pas0=appui;nuages.push({x:-dx*3,y:-dy*3,t});}
    for(let j=nuages.length-1;j>=0;j--){const o=nuages[j],a=(t-o.t)/.55;if(a>1){nuages.splice(j,1);continue;}
      g.fillStyle='rgba(214,190,146,'+(.45*(1-a)).toFixed(2)+')';
      for(const[ox,oy,r]of[[-3,0,2.2],[1,-1,1.6],[4,0,1.3]]){g.beginPath();g.arc(x+o.x+ox*(1+a*1.4),y+oy+o.y-a*4,r*(.6+a),0,7);g.fill();}}
    g.save();g.translate(x,y+1);if(n===2)g.rotate(sens*.055*elan);g.scale(sens,marche?1:1+.004*Math.sin(t*2.1));
    g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,B.X0*k,B.Y0*k,B.LARG*k,B.HAUT*k);g.restore();
  };
  let elan=0;
  /* pour les essais */
  window.__hero={sp,pret:()=>VUES.every(v=>sp[v].repos&&sp[v].marche.filter(Boolean).length===16)&&sp.profil.cligne};
  return[pose0,perso];
};
})();
