/* La pétanque : la physique des boules, les points, le cerveau des adversaires. Aucun dessin ici. */
'use strict';
window.Boules=(()=>{
const R=.075,RC=.042,LARG=2,LONG=13.5,G=9.81,DT=1/120;
const bosse=(x,z)=>Math.sin(x*7.3+z*3.1)*Math.sin(z*5.7-x*2.3);
const rayon=b=>b.c<0?RC:R;
/* un lancer : mode 'pointe' (tombe à mi-chemin et roule) ou 'tir' (arrive droit sur la cible) */
function lancer(c,mode,d,cap,effet,T){
 const h=.75,vol=mode==='tir'?.72+d*.05:.6+d*.05,tombe=mode==='tir'?d:d*.46,v=tombe/vol,bas=mode==='tir'?R:0;
 return{c,x:0,y:h,z:0,vx:Math.sin(cap)*v,vz:Math.cos(cap)*v,vy:(bas-h+G*vol*vol/2)/vol,cap,
  apres:mode==='tir'?.9:Math.sqrt(2*T.frein*Math.max(.02,d-tombe)),effet:effet||0,air:true,mode,tour:0,morte:false}}
/* un pas de simulation ; rend les chocs {v} */
function pas(boules,T){const chocs=[];
 for(const b of boules){if(b.morte)continue;const r=rayon(b);
  if(b.air){b.vy-=G*DT;b.x+=b.vx*DT;b.y+=b.vy*DT;b.z+=b.vz*DT;
   if(b.y<=r&&b.vy<0){b.y=r;
    if(b.vy<-1.2&&!b.rebond){b.rebond=1;const v=Math.hypot(b.vx,b.vz)||1,k=(b.apres??v*.45)/v;b.vx*=k;b.vz*=k;b.vy*=-.18;chocs.push({sol:1,v:Math.min(1,-b.vy/1),b})}
    else{b.air=false;b.vy=0;if(b.apres!=null&&!b.rebond){const v=Math.hypot(b.vx,b.vz)||1;b.vx*=b.apres/v;b.vz*=b.apres/v}b.apres=null;b.rebond=0}}}
  else{const v=Math.hypot(b.vx,b.vz);
   if(v>0){const n=Math.max(0,v-T.frein*DT*(b.c<0?1.5:1)),k=n/v;b.vx*=k;b.vz*=k;
    if(n>.05){const tx=-b.vz/(n||1),tz=b.vx/(n||1),a=(b.effet||0)*.45*(n<1.6?1:.4)+bosse(b.x,b.z)*T.bosses;b.vx-=tx*a*DT;b.vz-=tz*a*DT;b.tour+=n*DT/r}
    else b.vx=b.vz=0;
    b.x+=b.vx*DT;b.z+=b.vz*DT}}
  if(Math.abs(b.x)>LARG-r||b.z>LONG-r){if(b.y<.22){b.x=Math.max(-LARG+r,Math.min(LARG-r,b.x));b.z=Math.min(LONG-r,b.z);b.vx=b.vz=b.vy=0;b.air=false;b.morte=true;chocs.push({bois:1,v:.5,b})}}}
 for(let i=0;i<boules.length;i++)for(let j=i+1;j<boules.length;j++){const a=boules[i],b=boules[j];if(a.morte||b.morte)continue;
  const dx=b.x-a.x,dy=b.y-a.y,dz=b.z-a.z,m=rayon(a)+rayon(b),d2=dx*dx+dy*dy+dz*dz;if(d2>=m*m||d2<1e-9)continue;
  const d=Math.sqrt(d2),nx=dx/d,ny=dy/d,nz=dz/d,ma=a.c<0?.12:1,mb=b.c<0?.12:1,rel=(b.vx-a.vx)*nx+(b.vy-a.vy)*ny+(b.vz-a.vz)*nz;
  const frappe=a.mode==='tir'&&a.air||b.mode==='tir'&&b.air;const r=m-d;a.x-=nx*r*mb/(ma+mb);a.z-=nz*r*mb/(ma+mb);b.x+=nx*r*ma/(ma+mb);b.z+=nz*r*ma/(ma+mb);
  if(rel>=0)continue;const J=-1.86*rel/(1/ma+1/mb);
  for(const[o,s,mo]of[[a,-1,ma],[b,1,mb]]){o.vx+=s*J*nx/mo;o.vz+=s*J*nz/mo;o.vy+=s*J*ny/mo*.4;o.effet=0;o.apres=null;o.rebond=1;if(o.vy>.3||o.y>rayon(o)+.02)o.air=true;else o.vy=0}
  if(frappe)for(const o of[a,b]){o.vx*=.62;o.vz*=.62}
  chocs.push({v:Math.min(1,-rel/5),b,tir:a.mode==='tir'||b.mode==='tir'})}
 return chocs}
const bouge=bs=>bs.some(b=>!b.morte&&(b.air||b.vx||b.vz));
const jusquAuBout=(bs,T)=>{for(let i=0;i<1600&&bouge(bs);i++)pas(bs,T);return bs};
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
/* qui tient le point, et combien (camp 0 ou 1) */
function points(boules){const c=boules.find(b=>b.c<0);if(!c||c.morte)return{camp:-1,n:0};
 const l=[0,1].map(k=>boules.filter(b=>b.c===k&&!b.morte).map(b=>dist(b,c)).sort((a,b)=>a-b));
 const m0=l[0][0]??1e9,m1=l[1][0]??1e9;if(m0===m1)return{camp:-1,n:0};const g=m0<m1?0:1,lim=g?m0:m1;return{camp:g,n:l[g].filter(d=>d<lim).length}}
/* à qui de jouer : celui qui n'a pas le point, tant qu'il lui reste des boules */
function aQui(boules,reste,debut){if(!reste[0]&&!reste[1])return-1;if(!boules.some(b=>b.c>=0))return debut;
 const p=points(boules),k=p.camp<0?debut:1-p.camp;return reste[k]?k:1-k}
const gauss=()=>(Math.random()+Math.random()+Math.random()-1.5)*1.15;
/* l'adversaire essaie ses coups dans sa tête, garde le meilleur, puis tremble un peu */
function penser(boules,camp,perso,T){const c=boules.find(b=>b.c<0),D=Math.hypot(c.x,c.z),cap=Math.atan2(c.x,c.z);
 const note=(mode,d,a)=>{const s=boules.map(b=>Object.assign({},b));s.push(lancer(camp,mode,d,a,0,T));jusquAuBout(s,T);
  const j=s.find(b=>b.c<0);if(j.morte)return-3;const p=points(s),mien=s.filter(b=>b.c===camp&&!b.morte).map(b=>dist(b,j));
  return(p.camp===camp?p.n:p.camp<0?0:-p.n)*10-Math.min(3,...mien)};
 let best={n:-1e9};const essai=(mode,d,a,bonus=0)=>{const n=note(mode,d,a)+bonus;if(n>best.n)best={mode,d,a,n}};
 for(let i=-6;i<=8;i++)for(let j=-2;j<=2;j++)essai('pointe',D+i*.18,cap+j*.028);
 /* le champion affine son meilleur coup */
 if(perso.force){const b0=best;for(let i=-4;i<=4;i++)for(let j=-3;j<=3;j++)essai('pointe',b0.d+i*.04,b0.a+j*.007)}
 if(Math.random()<perso.tireur)for(const b of boules)if(b.c===1-camp&&!b.morte)for(const e of perso.force?[-.12,-.08,-.04,0,.04,.08,.12]:[-.08,0,.08])for(const c of perso.force?[-.012,0,.012]:[0])essai('tir',Math.hypot(b.x,b.z)+e,Math.atan2(b.x,b.z)+c,perso.force?0:2);
 const e=perso.erreur*(best.mode==='tir'?1.3:1);
 return{mode:best.mode,d:best.d*(1+gauss()*e),a:best.a+gauss()*e*.28}}
return{R,RC,LARG,LONG,DT,lancer,pas,bouge,dist,points,aQui,penser,gauss}})();
