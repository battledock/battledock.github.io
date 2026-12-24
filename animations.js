/* Animations du personnage, refaites à zéro : le dessin B est découpé en membres, puis articulé.
   Anim.dessine(g,x,y,ap,dir,etat,phase) : etat 'repos' | 'marche' | 'course' ; phase en cycles. */
(function(){
const BASES=new Map(),IMAGES=new Map();
const toile=()=>{const c=document.createElement('canvas');c.width=128;c.height=160;const g=c.getContext('2d');g.imageSmoothingEnabled=false;return[c,g]};
function base(ap,dir,cle){const k=cle+dir;let b=BASES.get(k);if(!b){const c=Perso.graverFin(Object.assign({},Perso.DEF_AP,ap),dir,0,false);
  const d=c.getContext('2d').getImageData(0,0,128,160).data,px=(x,y,def)=>{const i=(y*128+x)*4;return d[i+3]>200?'rgb('+d[i]+','+d[i+1]+','+d[i+2]+')':def};
  b={c,peau:px(dir==='bas'?64:69,dir==='bas'?70:97,'#e8c49a'),veste:'#444'};
  const n={};for(let y=78;y<101;y++)for(let x=55;x<75;x++){const i=(y*128+x)*4;if(d[i+3]>200&&d[i]+d[i+1]+d[i+2]>90){const col='rgb('+d[i]+','+d[i+1]+','+d[i+2]+')';n[col]=(n[col]||0)+1}}
  b.veste=Object.keys(n).sort((a,c)=>n[c]-n[a])[0]||b.veste;if(dir==='droite'){const f=Perso.graverFin(Object.assign({},Perso.DEF_AP,ap),'bas',0,false).getContext('2d').getImageData(50,93,1,1).data;b.avant=f[3]>200?'rgb('+f[0]+','+f[1]+','+f[2]+')':b.veste}
  if(BASES.size>60)BASES.clear();BASES.set(k,b)}return b}
/* un morceau de l'image, tourné autour d'un point puis décalé */
function piece(g,img,x,y,w,h,o){o=o||{};g.save();const px=o.px??x+w/2,py=o.py??y;g.translate(px+(o.dx||0),py+(o.dy||0));if(o.a)g.rotate(o.a);g.drawImage(img,x,y,w,h,x-px,y-py,w,h);g.restore()}
const sombre=(img,f)=>{const[c,g]=toile();g.drawImage(img,0,0);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(20,8,24,'+f+')';g.fillRect(0,0,128,160);return c};

/* ---- de profil : cuisses, mollets, bras à deux segments ---- */
function jambe(g,img,hanche,genou,dy){g.save();g.translate(65,105+dy);g.rotate(hanche);
  g.drawImage(img,55,103,24,21,-10,-2,24,21);g.translate(0,18);g.rotate(genou);g.drawImage(img,55,121,24,22,-10,-1,24,22);g.restore()}
function bras(g,b,epaule,coude,dy,loin){const o='#241418';g.save();g.translate(64,80+dy);g.rotate(epaule);
  const os=(w,h,c)=>{g.fillStyle=o;g.fillRect(-w/2-1,-2,w+2,h+2);g.fillStyle=c;g.fillRect(-w/2,-1,w,h);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(-w/2,-1,2,h)};
  os(8,13,b.veste);g.translate(0,11);g.rotate(coude);os(6,10,b.avant);g.fillStyle='rgba(255,255,255,.16)';g.fillRect(0,0,2,8);g.translate(0,9);os(5,5,b.peau);g.restore();
  }
function profil(g,b,etat,t){const c=etat==='course',m=etat!=='repos',A=c?.85:.48,u=t*6.2832;
  const dy=m?Math.round((c?-4:-2)*Math.abs(Math.sin(u))+(c?2:1)):Math.round(Math.sin(u)*.9),pench=c?.2:m?.04:0;
  const pas=d=>{const s=Math.sin(u+d),co=Math.cos(u+d);return m?[-A*s,(co>0?co*(c?1.7:.95):0)+(c?.15:0)]:[0,0]};
  const [h1,g1]=pas(0),[h2,g2]=pas(3.1416),loinImg=sombre(b.c,.38);
  const haut=()=>{g.translate(64,105+dy);g.rotate(pench);g.translate(-64,-105-dy)};
  const sw=m?Math.sin(u)*(c?1.15:.6):Math.sin(u)*.04,cd=c?-1.5:m?-.35:-.06;
  g.save();haut();const[fa,fg]=toile();bras(fg,b,-sw,cd,dy);g.drawImage(sombre(fa,.4),0,0);g.restore();
  jambe(g,loinImg,h2,g2,dy);jambe(g,b.c,h1,g1,dy);
  g.save();haut();
  const[tc,tg]=toile();tg.drawImage(b.c,0,0,128,106,0,0,128,106);
  tg.globalCompositeOperation='source-atop';tg.drawImage(b.c,56,78,3,25,59,78,14,25);   /* le bras peint disparaît, les rayures restent */
  g.drawImage(tc,0,dy);bras(g,b,sw,cd,dy);g.restore();
}
/* ---- en biais : le haut de trois quarts, les jambes qui font une vraie foulée vers le côté où l'on va ---- */
function enBiais(g,b,c,u,dy,cote){const A=c?.55:.3,[l,lg]=toile();
  const pas=d=>{const s=Math.sin(u+d),co=Math.cos(u+d);return[-A*s,(co>0?co*(c?1.3:.7):0)+(c?.1:0)]};
  const[h1,g1]=pas(0),[h2,g2]=pas(3.1416);jambe(lg,sombre(b.c,.3),h2,g2,dy);jambe(lg,b.c,h1,g1,dy);
  g.save();if(cote<0){g.translate(130,0);g.scale(-1,1)}g.drawImage(l,0,0);g.restore();
}
/* ---- de face et de dos : genoux qui montent, bras qui balancent, épaules qui roulent ---- */
function face(g,b,etat,t,dir,cligne){const c=etat==='course',m=etat!=='repos',u=t*6.2832,s=m?Math.sin(u):0;
  const dy=m?(c&&Math.abs(Math.cos(u))>.7?-2:0):0;
  const cote3=dir.includes('-')?(dir.endsWith('droite')?1:-1):0;
  if(cote3&&m)enBiais(g,b,c,u,dy,cote3);
  else for(const[x,w,v,cote]of(cote3?[[50,30,0,0]]:[[50,15,s,-1],[65,15,-s,1]])){const leve=Math.round(Math.max(0,v)*(c?11:6));
    const[l,lg]=toile();lg.drawImage(b.c,x,103,w,40,x,103,w,40);const img=v<-.3?sombre(l,.18):l;
    const bas=122+Math.max(dy,0)-leve;g.drawImage(img,x,103,w,19,x,103+dy,w,Math.max(6,bas-103-dy));g.drawImage(img,x,122,w,21,x+(leve>5?cote:0),bas,w,21)}
  g.save();
  /* les bras balancent d'avant en arrière : vus de face, ils restent le long du corps et raccourcissent, sans s'écarter */
  const bras=[[44,10,m?-s:0,1],[75,10,m?s:0,-1]].map(([x,w,v,dedans])=>{const av=v>0,h=Math.round(20*(m?(c?.78+(av?-.1:.06)*Math.abs(v):1-(av?.12:.07)*Math.abs(v)):1));
    return{av,f:()=>{const[l,lg]=toile();lg.drawImage(b.c,x,85,w,20,x,85,w,20);const img=!av&&Math.abs(v)>.3?sombre(l,.2):l;
      g.drawImage(img,x,85,w,20,x+(av?dedans*Math.round(v*(c?2:1)):0),85+dy,w,h);g.drawImage(b.c,x,74,w,11,x,74+dy,w,11)}}});
  bras.filter(a=>!a.av).forEach(a=>a.f());
  g.drawImage(b.c,54,73,21,33,54,73+dy,21,33);                                   /* le buste */
  bras.filter(a=>a.av).forEach(a=>a.f());
  g.drawImage(b.c,0,0,128,74,0,dy,128,74);                                /* la tête */
  if(cligne&&dir==='bas'){g.fillStyle=b.peau;g.fillRect(55,59+dy,7,5);g.fillRect(67,59+dy,7,5);g.fillStyle='#3a1c10';g.fillRect(56,62+dy,5,1);g.fillRect(68,62+dy,5,1)}
  g.restore();
}
const N={repos:16,marche:12,course:10};
function image(ap,dir,etat,i,cligne){const cle=JSON.stringify(ap),k=cle+dir+etat+i+(cligne?'c':'');let c=IMAGES.get(k);if(c)return c;
  const gauche=dir==='gauche',d=gauche?'droite':dir,b=base(ap,d,cle);const[cv,g]=toile();
  if(gauche){g.translate(128,0);g.scale(-1,1)}
  if(d==='droite')profil(g,b,etat,i/N[etat]);else face(g,b,etat,i/N[etat],d,cligne);
  if(IMAGES.size>900)IMAGES.clear();IMAGES.set(k,cv);return cv}
function dessine(g,x,y,ap,dir,etat,phase){
  const n=N[etat],t=etat==='repos'?performance.now()/2600+x*.013:phase,i=((Math.floor(t*n)%n)+n)%n;
  const cligne=etat==='repos'&&(performance.now()+x*37)%3400<130;
  g.drawImage(image(ap,dir||'bas',etat,i,cligne),Math.round(x-32),Math.round(y-70),64,80);
}
window.Anim={dessine,image,N};
})();
