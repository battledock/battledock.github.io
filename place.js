/* La place de la Joliette (ancien Battle Dock), avec les anciens personnages, pour le jeu de pêche. */
(function(){
const W=1200,H=1140;
let NUIT=0;
const moi={x:600,y:872,dir:'bas',pas:0,marche:false,dirVue:'bas'};
const versionNuit=C=>{if(C._nuit)return C._nuit;const s=C.toile,c=document.createElement('canvas');c.width=s.width;c.height=s.height;const g=c.getContext('2d');
  g.drawImage(s,0,0);g.globalCompositeOperation='multiply';g.fillStyle='#4a5288';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(s,0,0);return C._nuit=c};
function lueur(g,x,y,r,teinte){if(!NUIT)return;const m=/(\d+),\s*(\d+),\s*(\d+)/.exec(teinte)||[0,255,196,120],c='rgba('+m[1]+','+m[2]+','+m[3]+',';
  g.save();g.globalCompositeOperation='lighter';const d=g.createRadialGradient(x,y,1,x,y,r);d.addColorStop(0,c+'.34)');d.addColorStop(.5,c+'.12)');d.addColorStop(1,c+'0)');g.fillStyle=d;g.fillRect(x-r,y-r,r*2,r*2);g.restore()}
const E={ANIM_DECOR:{},joueur:moi,nuitDecor:()=>NUIT,versionNuit,melangeNuit:(j,n,k)=>k>.5?n:j,lueurNuit:lueur,cielDuMoment:()=>({lampes:NUIT,amb:[74,82,136],soleil:{cote:1,c:[0,0,0],f:0}})};
const J=faireJoliette(E),JOL=J.api;
/* le décor, sans les actions de l'ancien jeu */
const DECOR=JOL.decor();J.vue(DECOR,200,400);
const SOL0=JOL.sol(),SOL_J=JOL.solFin(SOL0),SOL_N=versionNuit({toile:SOL_J});
const CALQUES=new Map(),graver=(t,v)=>{const k=t+'|'+(v||0);let c=CALQUES.get(k);if(!c)CALQUES.set(k,c=JOL.graver(t,v));return c};

const tenue=a=>Object.assign({_civil:true,_beau:true},Perso.DEF_AP,{sac:0},a,{_pnj:true});
const GENS=[
 {id:'marius',x:452,y:842,nom:'Marius',action:'💰 Vendre',ap:{peau:3,coupe:0,veste:'#2176d9',pantalon:'#3a4358'}},
 {id:'fanny',x:322,y:528,nom:'Fanny',action:'📜 Mission',ap:{peau:2,coupe:3,veste:'#d7263d',pantalon:'#1c1c22'}},
 {id:'momo',x:550,y:264,nom:'Momo',action:'🛒 Acheter',ap:{peau:5,coupe:0,veste:'#17365a',pantalon:'#5a4a3a'}},
 {id:'josette',x:780,y:780,nom:'Mamie Josette',action:'💬 Parler',ap:{peau:1,coupe:4,cheveux:9,veste:'#7b4fd6',pantalon:'#5f6670'},dit:['Mon mari est parti pêcher en 1997. Il répond toujours pas, ce rat.','Mange quelque chose, tu es épais comme une sardine.','Le gros mord aux calanques. C’est là que j’ai connu Raymond.']},
 {id:'dede',x:790,y:600,nom:'Dédé',action:'💬 Parler',ap:{peau:2,coupe:0,cheveux:8,veste:'#e9e6dc',pantalon:'#c8a27a'},dit:['J’ai gagné aux boules en 1984. J’en parle pas. Sauf tous les jours.','Fanny ? Jamais embrassée. La Fanny des boules, si. Souvent.']},
 {id:'loulou',x:900,y:318,nom:'Loulou',action:'💬 Parler',ap:{peau:1,coupe:3,veste:'#ffd23f',pantalon:'#3f78c9'},dit:['Un pastis et un verre d’eau. Garde l’eau.','Il est quelle heure ? Apéro. Je demandais pour vérifier.']}
];
const COINS=[
 {x:600,y:982,nom:'Le ponton',texte:'⚓ Descendre au ponton',lieu:'ponton',chances:[34,26,18,10,6,0,6,0,8,0]},
 {x:1100,y:312,nom:'Les calanques',texte:'⛵ Navette des calanques',lieu:'calanque',chances:[0,12,8,14,22,20,10,9,3,3]}
];
const libre=(x,y)=>!JOL.bloque(x,y)&&!JOL.bloque(x-5,y)&&!JOL.bloque(x+5,y);
const hs=(i,j)=>{const v=Math.sin(i*127.1+j*311.7)*43758.5453;return v-Math.floor(v)};
const PIECES=[];for(let i=0;PIECES.length<24&&i<2000;i++){const x=30+hs(i,new Date().getDate())*(W-60)|0,y=260+hs(i+99,new Date().getDate())*720|0;if(libre(x,y))PIECES.push({x,y,pris:false})}
const cam={x:moi.x,y:moi.y},POUSSIERE=[],FIGURANTS=[];
function avancer(dt,jx,jy){
  const mg=Math.hypot(jx,jy);moi.marche=mg>.15;
  if(moi.marche){moi.court=mg>.92;const k=Math.min(1,mg)/mg,v=(moi.court?150:92)*dt,nx=moi.x+jx*k*v,ny=moi.y+jy*k*v;if(libre(nx,moi.y))moi.x=nx;if(libre(moi.x,ny))moi.y=ny;
    moi.dir=Math.abs(jx)>Math.abs(jy)*.6?(jx<0?'gauche':'droite'):(jy<0?'haut':'bas');moi.dirVue=moi.dir;moi.pas+=dt*(moi.court?1.7:1.3);
    if(moi.court&&Math.floor(moi.pas*2)!==moi.appui){moi.appui=Math.floor(moi.pas*2);POUSSIERE.push({x:moi.x,y:moi.y,v:.45})}}else moi.pas=0;
  for(let i=POUSSIERE.length;i--;)if((POUSSIERE[i].v-=dt)<=0)POUSSIERE.splice(i,1);
  let pris=0;for(const p of PIECES)if(!p.pris&&Math.hypot(p.x-moi.x,p.y-moi.y)<14){p.pris=true;pris++}return pris;
}
function proche(){
  for(let i=0;i<COINS.length;i++)if(Math.hypot(moi.x-COINS[i].x,moi.y-COINS[i].y)<30)return{coin:i,texte:COINS[i].texte};
  for(const p of GENS)if(Math.hypot(moi.x-p.x,moi.y-p.y)<34)return{gens:p,texte:p.action};
  return null;
}
function dessiner(g,VWp,VHp,dpr,t,dt,av,jour){
  NUIT=jour?0:1;
  const e=Math.max(1.2,Math.round(Math.max(VWp/dpr/196,VHp/dpr/400)*8)/8),S=e*dpr,VW=VWp/S,VH=VHp/S;
  cam.x+=(moi.x-cam.x)*Math.min(1,dt*7);cam.y+=(moi.y-30-cam.y)*Math.min(1,dt*7);
  if(Math.hypot(moi.x-cam.x,moi.y-cam.y)>220){cam.x=moi.x;cam.y=moi.y-30}
  const cx=Math.round(Math.max(0,Math.min(W-VW,cam.x-VW/2))*S)/S,cy=Math.round(Math.max(0,Math.min(H-VH,cam.y-VH/2))*S)/S;
  J.vue(DECOR,Math.ceil(VW),Math.ceil(VH));
  g.save();g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=false;
  const sol=NUIT?SOL_N:SOL_J;g.drawImage(sol,-cx,-cy,sol.width/2,sol.height/2);
  const liste=[];
  for(const o of DECOR){const x=o.x-cx,y=o.y-cy;
    if(o.anim&&E.ANIM_DECOR[o.anim]){liste.push({y:o.y,f:()=>E.ANIM_DECOR[o.anim](g,o,x,y)});continue}
    const C=graver(o.t,o.v);if(x+C.W/2<0||x-C.W/2>VW||y-C.sol>VH||y-C.sol+C.H<0)continue;
    liste.push({y:o.y,f:()=>{g.drawImage(NUIT?versionNuit(C):C.toile,Math.round(x-C.W/2),Math.round(y-C.sol),C.W,C.H);
      if(NUIT&&C.feux)for(const f of C.feux)if(f.r)lueur(g,x-C.W/2+f.x,y-C.sol+f.y,f.r*1.6,'255,220,150')}})}
  const gens=(x,y,ap,dir,pas,etat,qui)=>{const X=x-cx,Y=y-cy;if(X<-40||X>VW+40||Y<-20||Y>VH+80)return;liste.push({y,f:()=>{
    g.fillStyle='rgba(30,22,14,.22)';g.beginPath();g.ellipse(X,Y,11,4,0,0,7);g.fill();
    Anim.dessine(g,Math.round(X),Math.round(Y),ap,dir,etat,pas,qui)}})};
  gens(moi.x,moi.y,tenue(apparence(av)),moi.dir,moi.pas,moi.marche?(moi.court?'course':'marche'):'repos',moi.anim||(moi.anim={}));
  for(const d of POUSSIERE)liste.push({y:d.y-1,f:()=>{const k=1-d.v/.45;g.fillStyle='rgba(160,140,110,'+(.45*(1-k))+')';for(const s of[-1,1]){g.beginPath();g.arc(d.x-cx+s*(4+k*9),d.y-cy-k*4,2+k*3,0,7);g.fill()}}});
  for(const p of GENS)gens(p.x,p.y,p.tenue||(p.tenue=tenue(p.ap)),'bas',0,'repos',p.anim||(p.anim={}));
  JOL.figurants().forEach((f,n)=>{const q=FIGURANTS[n]||(FIGURANTS[n]={});q.tenue||(q.tenue=Object.assign({},Perso.DEF_AP,f.ap,{_pnj:true}));
    gens(f.x,f.y,q.tenue,f.dir,(t*1.1+n*.27)%1,f.marche!==false?'marche':'repos',q)});
  for(const a of JOL.acteurs())liste.push({y:a.y,f:()=>a.f(g,cx,cy)});
  for(const p of PIECES)if(!p.pris)liste.push({y:p.y,f:()=>{const x=p.x-cx,y=p.y-cy-6+Math.sin(t*3+p.y)*1.5,l=Math.max(1,Math.abs(Math.cos(t*3+p.x))*4);
    g.fillStyle='#8a5a10';g.beginPath();g.ellipse(x,y,l+1,5,0,0,7);g.fill();g.fillStyle='#ffd23f';g.beginPath();g.ellipse(x,y,l,4,0,0,7);g.fill()}});
  for(const c of COINS)liste.push({y:-1e4,f:()=>{g.strokeStyle='#ffd23f';g.lineWidth=2;g.globalAlpha=.6+.4*Math.sin(t*4);g.beginPath();g.ellipse(c.x-cx,c.y-cy,20,9,0,0,7);g.stroke();g.globalAlpha=1}});
  liste.sort((a,b)=>a.y-b.y);for(const o of liste)o.f();
  g.font="8px 'Lilita One',sans-serif";g.textAlign='center';g.lineWidth=2.4;g.lineJoin='round';
  const nom=(s,x,y,col)=>{g.strokeStyle='#241418';g.strokeText(s,x-cx,y-cy);g.fillStyle=col;g.fillText(s,x-cx,y-cy)};
  for(const p of GENS)nom(p.nom,p.x,p.y+11,'#fff');for(const c of COINS)nom('🎣 '+c.nom,c.x,c.y+13,'#ffe066');
  g.restore();
}
function plan(cv){cv.width=W/2;cv.height=H/2;const g=cv.getContext('2d');g.scale(.5,.5);g.drawImage(SOL_J,0,0,W,H);
  const n=NUIT;NUIT=0;DECOR.slice().sort((a,b)=>a.y-b.y).forEach(o=>{if(o.anim&&E.ANIM_DECOR[o.anim]){E.ANIM_DECOR[o.anim](g,o,o.x,o.y);return}const C=graver(o.t,o.v);g.drawImage(C.toile,o.x-C.W/2,o.y-C.sol,C.W,C.H)});NUIT=n;
  g.fillStyle='#fff';g.beginPath();g.arc(moi.x,moi.y-12,19,0,7);g.fill();g.fillStyle='#e8423c';g.beginPath();g.arc(moi.x,moi.y-12,12,0,7);g.fill()}
window.Place={W,H,COINS,GENS,avancer,proche,dessiner,plan,libre,ou:()=>({x:moi.x,y:moi.y}),placer:(x,y)=>{moi.x=x;moi.y=y;cam.x=x;cam.y=y-30}};
})();
