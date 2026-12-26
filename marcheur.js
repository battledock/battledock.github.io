/* Le personnage qui marche sur la Place (place.html) : le dessin de bonhomme.js, avec une démarche refaite de face,
   de dos et de trois quarts. Copie à part : retoucher ce fichier ne change aucun autre écran. */
const Marcheur=(()=>{
let g;
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const clair=(c,t)=>mel(c,'#ffffff',t),sombre=(c,t)=>mel(c,'#000000',t);
/* tracé : 'M x y', 'L x y', 'Q cx cy x y', 'C ...' */
const forme=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))};
const trait=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const rond=(x,y,a,c,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b||a,0,0,7);g.fill()};
/* volume : la forme, son ombre côté dos, un liseré du soleil côté face */
function volume(d,c,x0,x1,lisere){const p=new Path2D(d),gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,sombre(c,.38));gr.addColorStop(.55,c);gr.addColorStop(1,clair(c,.1));g.fillStyle=gr;g.fill(p);
 if(lisere){g.save();g.clip(p);g.translate(-1.1,.5);g.globalAlpha=.55;g.strokeStyle=lisere;g.lineWidth=1.3;g.stroke(new Path2D(lisere===1?'':d.split('Z')[0]));g.restore()}}


const PIED=4,L1=29,L2=27,SOL=62,CHEV=SOL-13,CADRE=[-70,-138,152,212],N=24,CACHE=new Map();
/* longueur d'un cycle (deux pas) : le pied posé avance exactement comme le sol, il ne glisse pas */
const PAS={marche:{S:52,d:.6,h:10},course:{S:62,d:.36,h:24}};
const mix=(a,b,k)=>a+(b-a)*k,doux=k=>{k=Math.max(0,Math.min(1,k));return k*k*(3-2*k)};
const cycle=course=>mix(PAS.marche.S/PAS.marche.d,PAS.course.S/PAS.course.d,course);
const DUREES={salut:2.2,joie:1.15,danse:3.2,montre:2.6,etire:2.8,gratte:2.4,regarde:3,poches:3.4};
/* la jambe : on pose le pied, le genou se déduit */
function jambeIK(hx,hy,fx,fy){const dx=fx-hx,dy=fy-hy,d=Math.min(Math.hypot(dx,dy),L1+L2-.05)||1,a=Math.atan2(dx,dy),q=Math.acos(Math.max(-1,Math.min(1,(L1*L1+d*d-L2*L2)/(2*L1*d))));
  const ge=[hx+Math.sin(a+q)*L1,hy+Math.cos(a+q)*L1],b=Math.atan2(fx-ge[0],fy-ge[1]);return{h:[hx,hy],ge,pi:[ge[0]+Math.sin(b)*L2,ge[1]+Math.cos(b)*L2]}}
function calculer(o){
  const{phase,marche,course,t}=o,u=phase/(Math.PI*2),S=mix(PAS.marche.S,PAS.course.S,course),d=mix(PAS.marche.d,PAS.course.d,course),H=mix(PAS.marche.h,PAS.course.h,course);
  const pied=(dec,repos)=>{const v=(((u+dec)%1)+1)%1;let x,y=0,r=0;
    if(v<d){const k=v/d;x=S/2-S*k;r=k<.18?-.28*(1-k/.18):k>.68?.62*Math.pow((k-.68)/.32,2):0;y=-Math.max(0,r)*11}
    else{const k=(v-d)/(1-d);x=-S/2+S*(course>.5?doux(k):.5-.5*Math.cos(Math.PI*k));y=-Math.sin(Math.PI*Math.pow(k,.8))*H-(1-k)*(1-k)*6.8;r=mix(.62+course*.35,-.28,doux(k*1.15))}
    return{x:mix(repos,x,marche),y:y*marche,r:r*marche}};
  const creux=56-Math.sqrt(56*56-(PAS.marche.S/2)**2),souffle=Math.sin(t*2.1)*(1-marche);
  const hyM=CHEV-55.6+creux*(1+Math.cos(u*Math.PI*4))/2,hyC=CHEV-50.5-7*Math.max(0,-Math.cos((u*2-d)*Math.PI*2));
  const P={hx:2,hy:mix(CHEV-55.9,mix(hyM,hyC,course),marche)+souffle*.35,penche:(.03*marche+.15*course)+(o.elan||0),tete:0,teteY:0,souffle,ecrase:0,saut:0,yeux:o.cligne?0:1,
    loin:pied(.5,6),pres:pied(0,-3),bras:[],tourne:0};
  const amp=mix(.42,.9,course)*marche,coude=mix(.22,1.35,course);
  for(const dec of[.5,0]){const w=(u+dec)*Math.PI*2,a=-Math.cos(w)*amp+course*.12;P.bras.push([a+(1-marche)*(.02+souffle*.012),a+mix(.16,coude,marche)+Math.max(0,-Math.cos(w-.7))*amp*.55])}
  P.tete=marche*(-.02-course*.07)+Math.sin(u*Math.PI*4-.9)*.022*marche+souffle*.008;P.teteY=-Math.cos(u*Math.PI*4-.8)*(.5+course)*marche;
  P.u=((u%1)+1)%1;P.m=marche;P.c=course;P.g=!!o.geste;
  /* de face et de dos : le bassin monte sur la jambe d'appui et s'y porte, sans à-coup */
  if(o.vue==='face'||o.vue==='dos'){const up=mix(Math.cos((P.u-.3)*Math.PI*4)*1.9,Math.cos((P.u-.44)*Math.PI*4)*3.6,course);
    P.sway=Math.cos((P.u-.3)*Math.PI*2)*mix(2.5,1.2,course)*marche+Math.sin(t*.75)*1.3*(1-marche);
    P.hy=CHEV-55.6+mix(0,up*-1+1.2,marche)+course*marche*2+souffle*.35;P.hx=2+P.sway;P.tete=souffle*.008+course*.05*marche;P.teteY=-Math.cos((P.u-.36)*Math.PI*4)*(.45+course*.5)*marche;P.penche=0}
  if(o.geste)gestes(P,o.geste,o.gt);
  return P}
/* les gestes : chacun entre et sort en douceur */
function gestes(P,nom,t){
  const D=DUREES[nom];if(!D||t>D)return;const k=doux(Math.min(t/.38,(D-t)/.38)),[L,R]=P.bras;
  const vers=(b,a,c,kk=k)=>{b[0]=mix(b[0],a,kk);b[1]=mix(b[1],c,kk)};
  if(nom==='salut'){vers(R,2.05,2.95+Math.sin(t*11)*.42);P.tete-=.07*k;P.hy+=Math.abs(Math.sin(t*5.5))*.8*k;P.sourire=k}
  else if(nom==='montre'){vers(R,.34,2.05);vers(L,.12,.9,k*.6);P.tete+=.24*k;P.penche+=.04*k}
  else if(nom==='etire'){const m=Math.sin(t*3)*.08;vers(R,3.2+m,3.32+m);vers(L,2.8+m,3.1+m);P.penche-=.13*k;P.tete-=.18*k;P.hy-=1.5*k;P.pres.r+=.2*k;if(t>.8&&t<2)P.yeux=0}
  else if(nom==='gratte'){vers(R,2.75,4.15+Math.sin(t*17)*.12);P.tete+=.11*k;P.penche+=.03*k}
  else if(nom==='regarde'){const g=Math.sin(t*2.2);P.tourne=k*(g<0?doux(-g*3):0);P.tete+=(g>0?-.2*doux(g*2):.05)*k;vers(R,.75,2.9,k*(g>0?doux(g*2):0))}
  else if(nom==='poches'){vers(R,-.18,.62);vers(L,-.12,.7);const b=Math.sin(t*3.4);P.pres.r+=Math.max(0,b)*.3*k;P.loin.r+=Math.max(0,b)*.3*k;P.hy-=Math.max(0,b)*3.2*k;P.pres.y-=Math.max(0,b)*3*k;P.loin.y-=Math.max(0,b)*3*k;P.tete-=.05*k}
  else if(nom==='joie'){const acc=t<.22?doux(t/.22):t<.32?1-doux((t-.22)/.1):0,v=(t-.28)/.56,air=v>0&&v<1?4*v*(1-v):0,choc=t>.84?Math.sin(doux((t-.84)/.31)*Math.PI):0;
    P.saut=air*30;P.hy+=acc*13+choc*9;P.pres.y-=air*15;P.loin.y-=air*9;P.pres.x+=air*7;P.loin.x-=air*9;P.pres.r+=air*.5;P.loin.r+=air*.7;P.penche+=acc*.2+choc*.14;
    const bk=doux(Math.min(1,Math.max(0,(t-.18)/.18)))*doux((D-t)/.28);vers(R,mix(-.6,3.15,doux((t-.18)/.2)),mix(.1,3.25,doux((t-.18)/.22)),Math.max(bk,acc));vers(L,mix(-.8,2.75,doux((t-.18)/.2)),mix(0,3,doux((t-.18)/.22)),Math.max(bk,acc));P.sourire=1;P.yeux=air>.5?0:P.yeux}
  else if(nom==='danse'){const b=t*7.4,s=Math.sin(b),c=Math.cos(b);P.hy+=(3+Math.abs(c)*5)*k;P.hx+=s*5*k;P.penche+=s*.09*k;P.tete-=Math.sin(b-.5)*.13*k;
    vers(R,1.25+s*.9,2.5+s*.7);vers(L,1.25-s*.9,2.5-s*.7);P.pres.y-=Math.max(0,s)*11*k;P.pres.r+=Math.max(0,s)*.5*k;P.loin.y-=Math.max(0,-s)*11*k;P.loin.r+=Math.max(0,-s)*.5*k;P.sourire=k}
}
function peindre(perso,P,course){
 const PAL=Perso.PALETTES,reflet='#ffd9a0',melF=c=>c;
 const coul=k=>{const v=perso[k];return typeof v==='string'?v:PAL[k][v]||PAL[k][0]};
 const veste=coul('veste'),pant=coul('pantalon'),chaus=coul('chaussures'),peau=coul('peau'),chev=coul('cheveux');
 const haut=perso.haut|0,bas=perso.bas|0,coif=perso.coiffe|0,barbe=perso.barbe|0,chap=perso.chapeau|0,s=P.souffle*.8,t=0;
 const manche=haut!==4,court_m=[1,13,14,15].includes(haut);
 const bras=(S,C,M,k)=>{const c=sombre(manche?veste:peau,k),p=sombre(peau,k);
  const seg=(a,b,w0,w1,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),x=-dy/n,y=dx/n;
   const d=`M ${a[0]+x*w0} ${a[1]+y*w0} L ${b[0]+x*w1} ${b[1]+y*w1} Q ${b[0]+dx/n*w1*1.6} ${b[1]+dy/n*w1*1.6} ${b[0]-x*w1} ${b[1]-y*w1} L ${a[0]-x*w0} ${a[1]-y*w0} Q ${a[0]-dx/n*w0*1.6} ${a[1]-dy/n*w0*1.6} ${a[0]+x*w0} ${a[1]+y*w0} Z`;
   trait(d,sombre(col,.5),1.3);volume(d,col,Math.min(a[0],b[0])-w0,Math.max(a[0],b[0])+w0);
   if(haut===8&&col===c){g.save();g.clip(new Path2D(d));for(let v=3;v<n+4;v+=6){const px=a[0]+dx/n*v,py=a[1]+dy/n*v;trait(`M ${px+x*9} ${py+y*9} L ${px-x*9} ${py-y*9}`,sombre(melF('#f2ece0'),k),2.2)}g.restore()}};
  seg(S,C,6.2,4.8,c);seg(C,M,4.8,3.2,court_m?p:c);
  if(manche&&!court_m){const u=.86;trait(`M ${C[0]+(M[0]-C[0])*u-1} ${C[1]+(M[1]-C[1])*u-3.6} l 2 7`,sombre(c,.35),1.8);trait(`M ${C[0]-3} ${C[1]-3} q 4 1 5 5`,sombre(c,.3),.8)}
  };

 const os=(a,b,w0,w1,col)=>{const dx=b[0]-a[0],ey=b[1]-a[1],n=Math.hypot(dx,ey)||1,x=-ey/n,y=dx/n;
  const d=`M ${a[0]+x*w0} ${a[1]+y*w0} Q ${a[0]+dx*.3+x*w0*1.08} ${a[1]+ey*.3+y*w0*1.08} ${b[0]+x*w1} ${b[1]+y*w1} Q ${b[0]+dx/n*w1*1.4} ${b[1]+ey/n*w1*1.4} ${b[0]-x*w1} ${b[1]-y*w1} Q ${a[0]+dx*.3-x*w0*1.08} ${a[1]+ey*.3-y*w0*1.08} ${a[0]-x*w0} ${a[1]-y*w0} Q ${a[0]-dx/n*w0*1.2} ${a[1]-ey/n*w0*1.2} ${a[0]+x*w0} ${a[1]+y*w0} Z`;
  trait(d,sombre(col,.5),1.3);volume(d,col,Math.min(a[0],b[0])-w0,Math.max(a[0],b[0])+w0)};
 const jambe=(f,hx,k)=>{const j=jambeIK(hx,P.hy,hx+f.x,CHEV+f.y),c=sombre(pant,k),court=bas===1||bas===5,jupe=bas===2||bas===4,pe=sombre(peau,k);
  os(j.ge,j.pi,6,4.2,court||jupe?pe:c);
  if(!jupe){os(j.h,j.ge,8.4,5.9,c);if(!court){rond(j.ge[0],j.ge[1],5.3,sombre(c,.06));os(j.ge,[mix(j.ge[0],j.pi[0],.86),mix(j.ge[1],j.pi[1],.86)],5.8,4.6,c)}}else os(j.h,j.ge,6.5,5.4,pe);
  g.save();g.translate(j.pi[0],j.pi[1]);g.rotate(f.r);g.translate(-46.75,-37);const dx=0,dy=0;
  const ch=sombre(chaus,k),haute=[0,4,5,7].includes(perso.souliers|0);
  volume(`M ${43+dx} ${(haute?31:36)+dy} L ${50.5+dx} ${(haute?31:35)+dy} Q ${51+dx} ${39+dy} ${56+dx} ${40+dy} Q ${64+dx} ${42+dy} ${63+dx} ${47+dy} L ${42+dx} ${47+dy} Q ${41+dx} ${42+dy} ${43+dx} ${36+dy} Z`,ch,42+dx,64+dx);
  forme(`M ${42+dx} ${46+dy} L ${63+dx} ${46+dy} Q ${63+dx} ${50+dy} ${59+dx} ${50+dy} L ${43+dx} ${50+dy} Z`,perso.souliers===1?melF('#e8e4da'):'#0b0806');
  trait(`M ${50+dx} ${39+dy} l -3 2 M ${53+dx} ${41+dy} l -3 2`,clair(ch,.35),.8);trait(`M ${55+dx} ${41+dy} q 6 1 7 5`,mel(ch,reflet,.4),.9);
  forme('M 42 46 L 63 46 Q 63 50 59 50 L 43 50 Z',perso.souliers===1?'#e8e4da':'#0b0806');
  g.restore();return j};
 /* le bras : deux angles (0 vers le bas, positif vers l'avant), et une main */
 const balance=(i,S,dos)=>{const[a,b]=P.bras[i],C=[S[0]+Math.sin(a)*21,S[1]+Math.cos(a)*21],M=[C[0]+Math.sin(b)*19,C[1]+Math.cos(b)*19];
  bras(S,C,M,dos);const p=sombre(peau,dos);g.save();g.translate(M[0],M[1]);g.rotate(-b);rond(0,3.2,3.9,sombre(p,.45),4.9);rond(0,3.2,3.2,p,4.2);
  trait('M 2.2 1 Q 5 2.6 3.6 5.4',sombre(p,.42),3.2);trait('M 2.2 1 Q 5 2.6 3.6 5.4',p,2);trait('M -1.6 4.6 l .4 2.4 M .4 5 l .2 2.2',sombre(p,.3),.5);g.restore()};
 const buste=f=>{g.save();g.translate(P.hx,P.hy-2);g.rotate(P.penche);f();g.restore()};
 g.save();g.translate(0,-P.saut);
 buste(()=>balance(0,[8,-45+s],.3));
 jambe(P.loin,P.hx+3,.3);
 buste(()=>{
 const torse=`M -11 -2 Q -14 -16 -10 -34 Q -8 ${-51+s} 3 ${-55+s} Q 12 ${-56+s} 17 ${-49+s} Q 20 ${-38+s} 16 -24 Q 13 -14 14 -3 Q 2 1 -11 -2 Z`;
 volume(torse,haut===4?melF('#e8e4da'):veste,-13,20);
 g.save();g.clip(new Path2D(torse));
 if(haut===8)for(let y=-48;y<2;y+=7)trait(`M -16 ${y} q 16 4 36 -1`,melF('#f2ece0'),2.6);
 if(haut===16)for(let i=-12;i<20;i+=8){trait(`M ${i} -58 L ${i+3} 8`,'rgba(0,0,0,.25)',3);trait(`M -16 ${i*2.6-24} L 22 ${i*2.6-28}`,'rgba(0,0,0,.25)',3)}
 if(haut===6||haut===17){forme('M -14 -54 L 6 -54 L 10 -36 L 9 8 L -14 8 Z',melF(haut===17?'#6a7048':'#3a3f4c'));forme('M -8 -22 h 10 v 9 h -10 Z',melF(haut===17?'#545a38':'#2c303a'))}
 if(haut===19)for(let y=-44;y<0;y+=9)trait(`M -15 ${y} q 16 5 36 -2`,sombre(veste,.3),1);
 g.restore();
 trait(`M 6 ${-52+s} Q 13 -38 11 -24 L 11 2`,sombre(veste,.32),.9);                      /* la fermeture */
 if([0,2,5,10,11,13,18].includes(haut))for(const y of[-41,-31,-21,-11])rond(13.4,y,.8,clair(veste,.45));
 trait(`M -6 -10 q 9 4 17 1 M -8 -28 q 6 5 4 13`,sombre(veste,.26),.8);
 volume('M -11.5 -4 Q 2 -1 14.2 -5 Q 17 2 13 7.4 Q 0 9 -9 7 Q -14 3 -11.5 -4 Z',pant,-13,17);   /* le bassin */
 if(bas!==2&&bas!==4){trait('M -11.2 -3 Q 2 0 14.2 -4',melF('#3a281a'),2.4);forme('M 8 -4.6 h 4 v 4 h -4 Z',melF('#c9a24a'))}
 trait(`M 12 ${-54+s} Q 19 ${-48+s} 18.4 -36 Q 16 -22 14 -8`,mel(veste,reflet,.5),1);
 if(haut===9)volume(`M -2 ${-57+s} Q -17 ${-55+s} -14 ${-42+s} Q -4 ${-40+s} 3 ${-52+s} Z`,veste,-16,4);

 if(haut===3){trait(`M 2 ${-54+s} Q 10 ${-48+s} 16 ${-52+s}`,sombre(veste,.3),3.4);for(let x=-9;x<14;x+=3)trait(`M ${x} -1 l 0 4`,sombre(veste,.28),.8)}

 });
 jambe(P.pres,P.hx-2,0);
 buste(()=>{
  g.save();g.translate(9,-57);g.rotate(P.tete);g.translate(-9,57+P.teteY);
  if(P.tourne>.5){g.translate(18,0);g.scale(-1,1)}
 g.save();g.translate(9,-70+s);
 const cheveuxBas=()=>{ /* ce qui tombe derrière la tête */
  if([4,5,6,7,14].includes(coif)){const l=coif===7?30:coif===6?22:coif===4?10:15;volume(`M -4 -11 Q -15 -8 -14 4 Q -15 ${l} -8 ${l+3} Q -1 ${l} 1 6 Z`,chev,-15,3);if(coif===14)trait(`M -11 2 q 4 4 0 8 q 4 4 0 8`,clair(chev,.18),.8)}
  if(coif===8)volume('M -9 -4 Q -21 -3 -18 14 Q -13 8 -12 4 Q -10 2 -8 2 Z',chev,-21,-7);
  if(coif===9){volume('M -8 -4 Q -18 -4 -18 6 Q -18 14 -13 20 Q -11 12 -9 8 Q -6 2 -8 -4 Z',chev,-18,-6);trait('M -13.5 -2.5 L -8.5 2',melF('#c8402e'),2.4)}
  if(coif===10)rond(-12,-3,5.5,chev);if(coif===11)rond(-4,-14,6,chev);
  if(coif===12||coif===13)for(let i=0;i<7;i++){rond(-10-Math.sin(i)*1.2,3+i*4,3.4-i*.25,chev,2.6);if(coif===13)rond(-4-Math.sin(i)*1.2,6+i*4,2.8-i*.2,sombre(chev,.2),2.2)}
  if(coif===17)for(let i=0;i<9;i++)trait(`M ${-9+i*1.1} -5 q -6 ${8+i} -${3+i%3} ${16+i%4*4}`,i%2?chev:sombre(chev,.3),2.6);
  if(coif===16)rond(-2,-6,15.5,chev,14.5)};
 cheveuxBas();
 volume('M -5 5 L -5 17 Q 0 20 6 16 L 6 8 Z',sombre(peau,.14),-6,7);
 volume('M 0 -11.5 Q 8 -11.5 9.6 -5 Q 10.4 -3 10 -1.6 L 13.4 3 Q 13.6 4.2 11 4.4 L 10.8 6 Q 12 6.8 10.2 7.6 Q 11 8.4 9.8 9.2 Q 10.6 12 6.5 12.4 Q 1 12.6 -3 9 Q -10.5 6 -10.8 -2 Q -10 -11 0 -11.5 Z',peau,-11,13);
 trait('M 8.6 -6 Q 10.2 -3.4 10 -1.6 L 13.2 2.8',mel(peau,reflet,.55),.8);
 rond(-2.2,1.4,2.3,sombre(peau,.14),3.1);trait('M -2.8 0 q 2 1 .6 3',sombre(peau,.34),.7);                 /* l'oreille */
 trait('M 4.6 -3.4 q 2.4 -1.4 4.8 -.2',sombre(chev,.1),1.3);rond(7.4,-.8,1.1,'#140d0a',1.2);trait('M 5.8 -1.6 q 1.6 -1 3.2 -.3',sombre(peau,.45),.6);
 trait('M 8.2 7.6 q 1.4 .5 2.4 .1',sombre(peau,.42),.9);
 /* barbe */
 if(barbe===1){g.globalAlpha=.35;forme('M -1 3 Q 5 8 10.8 6 Q 11 12 6.5 12.4 Q 0 12 -1 3 Z',chev);g.globalAlpha=1}
 if([2,3,4,5,8,11].includes(barbe)){const l=barbe===5?20:barbe===11?18:barbe===4?15.5:barbe===3?13.8:12.8;
  if(barbe===8)trait('M -2 2 Q -1 12 9.5 11.6',chev,2.4);else volume(`M -2 1 Q 2 6 7 5.6 L 11 5.8 Q 12 ${l-4} 8 ${l} Q ${barbe===11?5:1} ${l-3} ${barbe===11?3:-1} ${barbe===11?l:l-4} Q -4 8 -2 1 Z`,chev,-4,12);
  trait('M 8 7.8 l 2.6 .2',sombre(peau,.4),.8)}
 if(barbe===6)forme('M 7 9 Q 11 9 10.4 14 Q 7 15 5.6 11 Z',chev);
 if(barbe===7||barbe===6||barbe===10)trait('M 7 6 Q 10 4.8 12 6.2',chev,1.8);
 if(barbe===10)forme('M 8.4 9 l 2.4 0 l -1 4 Z',chev);if(barbe===9)forme('M -3 -3 L .4 -3 L 1 7 L -2.4 5 Z',chev);
 /* cheveux du dessus */
 if(coif!==20){const base='M -10.8 4 Q -13 -8 -5 -12.4 Q 3 -15 9 -10 Q 11 -8 9.4 -6 Q 4 -9 1 -7 Q -2 -5 -3 -1 Q -5 -2 -5.6 1 Q -6 6 -8 7 Z';
  if(coif===1||coif===19){g.globalAlpha=.55;forme(base,chev);g.globalAlpha=1;if(coif===19)volume('M -8 -10 Q -2 -23 11 -13 Q 5 -12 -5 -9 Z',chev,-9,11)}
  else{volume(base,chev,-13,11,0);
   if(coif===0||coif===2)volume('M -8 -10 Q -1 -18 10 -11 Q 3 -12 -6 -8 Z',chev,-9,11);
   if(coif===2){g.globalAlpha=.5;forme('M -11 0 Q -8 4 -5 2 L -6 6 L -9 7 Z',peau);g.globalAlpha=1}
   if(coif===3)forme('M -12 -3 Q -12 -16 1 -15 Q 12 -14 11 -4 Q 3 -7 -4 -5 Q -6 4 -10 5 Z',chev);
   if(coif===18)volume('M -7 -11 Q 2 -24 15 -14 Q 10 -12 8 -8 Q 2 -13 -6 -9 Z',chev,-7,15);
   if(coif===21)for(let i=0;i<8;i++)forme(`M ${-12+i*3} ${-9-Math.sin(i*.45)*3} l ${1+i%3} -6 l 3 7 Z`,chev);
   if(coif===15||coif===16||coif===14)for(let i=0;i<14;i++){const a=2.7+i*.27,R=coif===16?14:11;rond(-1+Math.cos(a)*R,-4+Math.sin(a)*R*.9,coif===14?2:2.9,i%3?chev:clair(chev,.1))}
   if(coif===16)forme('M -12 -6 Q -9 -18 4 -17 Q 13 -15 11 -7 Q 2 -10 -4 -6 Z',chev);
   trait('M -7 -10 Q 0 -14 8 -10 M -9 -5 Q -5 -11 1 -11',clair(chev,.22),.7)}}
 else trait('M -5 -10 Q 2 -12.5 8 -8',clair(peau,.25),1);
 if(perso.boucle)trait('M -1.8 4.6 a 1.8 1.8 0 1 0 .1 0','#e8c050',.9);
 /* couvre-chef */
 const tc=melF(['','#c8402e','#a83030','#9a3a2a','#3a4a68','#8a6a40','#2a2e3a','#22242c','#c8b898','#d8b46a','#b03a3a','#f0ece0','#e8b830'][chap]||'#c8402e');
 if(chap===1){volume('M -11 -4 Q -12 -17 1 -16 Q 11 -15 11 -7 Z',tc,-12,11);volume('M 7 -9 Q 18 -9 20 -5.4 Q 13 -6.4 8 -6 Z',sombre(tc,.15),7,20);rond(0,-16,1.4,clair(tc,.2))}
 if(chap===2){volume('M -11 -3 Q -11 -16 2 -15 Q 11 -13 10.6 -7 Q 0 -10 -11 -3 Z',tc,-11,11);forme('M -10 -4 q -9 3 -8 11 q 4 -5 8 -5 Z',tc)}
 if(chap===3||chap===10){volume('M -11.4 -3 Q -12 -19 0 -19 Q 11 -18 10.8 -7 Z',tc,-12,11);trait('M -11 -4.5 Q 0 -10 10.6 -7.6',sombre(tc,.3),3.4);for(let i=-8;i<10;i+=3)trait(`M ${i} -8 l -.6 -8`,sombre(tc,.18),.6);if(chap===10)rond(-1,-20.5,3.4,melF('#f0ece0'))}
 if(chap===4)volume('M 10 -9 Q 6 -19 -5 -17 Q -17 -12 -14 4 Q -13 13 -6 15 Q -9 2 -4 -5 Q 2 -12 10 -9 Z',veste,-16,10);
 if(chap===5||chap===9){volume('M -9 -7 Q -9 -19 1 -18 Q 10 -17 9 -9 Z',tc,-9,10);forme('M -18 -5 Q 0 -13 19 -8 Q 20 -5.6 15 -6 Q 0 -10 -16 -2.4 Z',sombre(tc,.12));trait('M -9 -9 Q 0 -13 9 -10',sombre(tc,.45),2)}
 if(chap===6){volume('M -13 -6 Q -12 -18 3 -17 Q 15 -14 11 -8 Q 0 -12 -13 -6 Z',tc,-13,14);trait('M 1 -17 l 1 -3',tc,1.6)}
 if(chap===7)volume('M -11 8 Q -14 -16 1 -16 Q 11 -15 10 -6 L 4 -5 Q 3 -1 5 3 Q 2 6 8 9 Q 2 13 -5 11 Z',tc,-13,11);
 if(chap===8)volume('M -10 -7 Q -9 -18 1 -17 Q 9 -16 9 -9 L 14 -3 Q 2 -9 -14 -2 Z',tc,-14,14);
 if(chap===11){volume('M -12 -8 Q -11 -19 2 -18 Q 13 -17 11 -10 Z',tc,-12,12);trait('M -10 -8 Q 0 -11 11 -10',melF('#1a1d28'),3);forme('M 7 -10 Q 16 -10 17 -6 Q 12 -8 8 -7 Z','#0c0e14');rond(5,-13,1.4,'#c9a24a')}
 if(chap===12)forme('M -9 -9 L -9 -18 L -4 -13 L 0 -20 L 4 -13 L 9 -17 L 9 -10 Z',tc);
 g.restore();
 /* le col */
 if(haut!==4&&haut!==9&&haut!==3&&haut!==1&&haut!==8){volume(`M 2 ${-56+s} L 16 ${-53+s} L 12 ${-48+s} L 5 ${-51+s} Z`,clair(veste,.08),2,16);if(haut===2||haut===11||haut===13)forme(`M 9 ${-53+s} L 17 ${-52+s} L 13 ${-44+s} Z`,clair(veste,.22))}


  /* paupières et sourire */
  g.save();g.translate(9,-70+s);
  if(!P.yeux){rond(7.4,-.9,1.9,peau,1.7);trait('M 5.8 -.5 q 1.6 1 3.3 -.1','#2a1a14',.8)}
  if(P.sourire>.5){forme('M 7.4 7 Q 9.4 9.8 11 7 Z','#5a2620');trait('M 7.6 7.3 L 10.8 7.3','#fff4ea',.7)}
  g.restore();g.restore();
  balance(1,[1,-44+s],0);
 });
 g.restore();
}
/* ---------- de face, de dos et de trois quarts : mêmes couleurs, mêmes coupes, mêmes habits ----------
   q : de combien il est tourné (-1 à gauche, 1 à droite, 0 bien en face). Centre du corps : x = 4. */
const CHAPEAU_C=['','#c8402e','#a83030','#9a3a2a','#3a4a68','#8a6a40','#2a2e3a','#22242c','#c8b898','#d8b46a','#b03a3a','#f0ece0','#e8b830'];
function peindreFace(perso,P,course,q,dos){
 const PAL=Perso.PALETTES,reflet='#ffd9a0';
 const coul=k=>{const v=perso[k];return typeof v==='string'?v:PAL[k][v]||PAL[k][0]};
 const veste=coul('veste'),pant=coul('pantalon'),chaus=coul('chaussures'),peau=coul('peau'),chev=coul('cheveux');
 const haut=perso.haut|0,bas=perso.bas|0,coif=perso.coiffe|0,barbe=perso.barbe|0,chap=perso.chapeau|0,s=P.souffle*.8;
 const court=bas===1||bas===5,jupe=bas===2||bas===4,manche=haut!==4,courtM=[1,13,14,15].includes(haut),etroit=1-Math.abs(q)*.16,loinK=q?(dos?-1:1)*Math.sign(q):0;
 const os=(a,b,w0,w1,col)=>{const dx=b[0]-a[0],ey=b[1]-a[1],n=Math.hypot(dx,ey)||1,x=-ey/n,y=dx/n;
  const d=`M ${a[0]+x*w0} ${a[1]+y*w0} L ${b[0]+x*w1} ${b[1]+y*w1} Q ${b[0]+dx/n*w1*1.4} ${b[1]+ey/n*w1*1.4} ${b[0]-x*w1} ${b[1]-y*w1} L ${a[0]-x*w0} ${a[1]-y*w0} Q ${a[0]-dx/n*w0*1.2} ${a[1]-ey/n*w0*1.2} ${a[0]+x*w0} ${a[1]+y*w0} Z`;
  trait(d,sombre(col,.5),1.3);volume(d,col,Math.min(a[0],b[0])-w0,Math.max(a[0],b[0])+w0);return d};
 const fond=dos?-1:1,hx=4+(P.hx-2),hy=P.hy;
 /* ---- les jambes : un vrai cycle — appui qui recule, jambe libre qui plie et repasse ---- */
 const m=P.m,cr=P.c;
 const jambe=(f,k)=>{const v=(P.u+(k<0?.5:0))%1,d=mix(.6,.38,cr);let z,lev=0;
   if(v<d)z=1-2*v/d;else{const j=(v-d)/(1-d);z=-1+2*doux(j);lev=Math.sin(Math.PI*Math.pow(j,.85))*mix(9,19,cr)}
   z*=m;lev*=m;if(P.g){z=f.x*.03;lev=Math.max(0,-f.y)}
   const prof=z*fond*mix(5.5,8,cr),H=[hx+k*5.6*etroit+q*k*-.6,hy+1],
   F=[4+k*(6.6-m*1.7)*etroit+q*z*9+P.sway*.12,CHEV+prof*.8-lev*.95],
   G=[(H[0]+F[0])/2+k*(.5+lev*.09)+q*(1.5+lev*.3+Math.max(0,z)*1.5),H[1]+(CHEV-H[1])*.5-lev*.3+prof*.18],
   loin=prof<-2.5?.16:0,c=sombre(pant,loin),pe=sombre(peau,loin),gros=1+prof*.007;
  os(G,F,5.7*gros,4.3*gros,court||jupe?pe:c);
  if(!jupe){os(H,G,7*gros,5.6*gros,c);if(!court){rond(G[0],G[1],5*gros,sombre(c,.04));os(G,[mix(G[0],F[0],.86),mix(G[1],F[1],.86)],5.5*gros,4.7*gros,c)}}else os(H,G,6,5.2,pe);
  /* la chaussure : bout vers nous de face, talon de dos */
  g.save();g.translate(F[0],F[1]);g.scale(gros,gros);const ch=sombre(chaus,loin),haute=[0,4,5,7].includes(perso.souliers|0),y0=haute?-6:-1,
    bx=q*4*(dos?-1:1),semelle=perso.souliers===1?'#e8e4da':'#0b0806',leve=dos?lev:0;
  volume(`M -5 ${y0} L 5 ${y0} Q ${5.5+Math.max(0,bx)} 5 ${6.4+bx*.6} 9 Q ${6.6+bx*.6} 13 ${bx*.6} 13 Q ${-6.6+bx*.6} 13 ${-6.4+bx*.6} 9 Q ${-5.5+Math.min(0,bx)} 5 -5 ${y0} Z`,ch,-7,7);
  forme(`M ${-6.6+bx*.6} ${10.5-leve*.12} Q ${bx*.6} ${12.5-leve*.2} ${6.6+bx*.6} ${10.5-leve*.12} Q ${6.6+bx*.6} 14 ${bx*.6} 14 Q ${-6.6+bx*.6} 14 ${-6.6+bx*.6} ${10.5-leve*.12} Z`,semelle);
  if(!dos){trait(`M ${-2+bx*.3} 2 L ${2+bx*.3} 3.6 M ${2+bx*.3} 2 L ${-2+bx*.3} 3.6 M ${-2+bx*.4} 5 L ${2+bx*.4} 6.4`,clair(ch,.35),.7);trait(`M ${-4+bx*.6} 9 q 4 -2 8 0`,mel(ch,reflet,.35),.8)}
  else trait(`M 0 ${y0+2} L 0 7`,sombre(ch,.3),.8);
  g.restore();return prof};
 /* ---- les bras : ce qui part vers l'avant raccourcit, ce qui se lève s'écarte ---- */
 const bras=(i,k)=>{const[a,b]=P.bras[i],haut_=doux((Math.abs(a)-.7)/1.6),E=[4+k*(k===loinK?11:14.6)*etroit+(hx-4)+(k===loinK?0:-loinK*1.2),hy-44+s*.4+(k===loinK?-1.2:0)],
   C=[E[0]+k*(2.7+haut_*12),E[1]+Math.cos(a)*20+Math.sin(a)*fond*(1-haut_)*4],plie=Math.max(0,Math.min(1,(b-a-.3)/1.4))*(1-haut_),
   M=[C[0]+k*(Math.sin(b)*(14*haut_)-plie*9-(1-haut_)*.7),C[1]+Math.cos(b)*18+Math.sin(b)*fond*(1-haut_)*4];
  let f=0;
  if(!P.g){const v=(P.u+(i?0:.5))%1;f=-Math.cos(v*Math.PI*2)*P.m*fond;const av=Math.max(0,f),ar=Math.max(0,-f),cr=P.c,
     repos=(1-P.m)*Math.sin(P.souffle*1.4+k)*.5;
    C[0]=E[0]+k*mix(3.2+repos,7.5,cr*P.m);C[1]=E[1]+mix(20-av*1.5-ar*3,15.5-av*3-ar*4,cr*P.m);
    M[0]=C[0]+mix(k*(.6+ar*1.4-av*5),-k*(5+av*6),cr*P.m);M[1]=C[1]+mix(17.6-av*6.5-ar*3.5,5-f*10,cr*P.m)}
  const c=sombre(manche?veste:peau,k===loinK?.18:0),d=os(E,C,5.6,4.4,c);os(C,M,4.4,3.1,courtM?peau:c);
  if(haut===8){g.save();g.clip(new Path2D(d));for(let v=E[1]+2;v<Math.max(C[1],E[1]+20);v+=6)trait(`M ${E[0]-20} ${v} l 40 0`,'#f2ece0',2.2);g.restore()}
  if(manche&&!courtM)trait(`M ${mix(C[0],M[0],.85)-3} ${mix(C[1],M[1],.85)} l 6 0`,sombre(c,.35),1.6);
  const an=Math.atan2(M[0]-C[0],M[1]-C[1]);g.save();g.translate(M[0],M[1]);g.rotate(-an);g.scale(1+f*.1,1+f*.1);rond(0,3,3.7,sombre(peau,.45),4.6);rond(0,3,3,peau,3.9);
  trait(`M ${-k*1.8} 1.4 q ${-k*2.6} 1.4 ${-k*1.4} 4`,peau,1.9);trait('M -1 5 l 0 2 M 1.2 5 l 0 1.8',sombre(peau,.3),.5);g.restore();
  return 0};
 /* ---- le torse et le bassin ---- */
 const torse=()=>{const w=15.5*etroit,t=11.5*etroit,x=4,
   d=`M ${x-5} ${-57+s} Q ${x-w} ${-56+s} ${x-w-.5} ${-45+s} Q ${x-w+1.5} -28 ${x-t} -14 L ${x-t-.6} -1 Q ${x} 2.5 ${x+t+.6} -1 L ${x+t} -14 Q ${x+w-1.5} -28 ${x+w+.5} ${-45+s} Q ${x+w} ${-56+s} ${x+5} ${-57+s} Z`;
  trait(d,sombre(haut===4?'#e8e4da':veste,.5),1.3);volume(d,haut===4?'#e8e4da':veste,x-w-2,x+w+2);
  g.save();g.clip(new Path2D(d));
  if(haut===8)for(let y=-48;y<2;y+=7)trait(`M ${x-22} ${y} q 22 3 44 0`,'#f2ece0',2.6);
  if(haut===16)for(let i=-20;i<22;i+=8){trait(`M ${x+i} -60 l 0 70`,'rgba(0,0,0,.25)',3);trait(`M ${x-22} ${i*2.4-24} l 44 0`,'rgba(0,0,0,.25)',3)}
  if(haut===19)for(let y=-44;y<0;y+=9)trait(`M ${x-22} ${y} q 22 4 44 0`,sombre(veste,.3),1);
  if(haut===6||haut===17){const c=haut===17?'#6a7048':'#3a3f4c';if(dos){trait(`M ${x-9} -56 L ${x+7} -26 M ${x+9} -56 L ${x-7} -26`,c,4);forme(`M ${x-13} -26 h 26 v 30 h -26 Z`,c)}
    else{forme(`M ${x-8} -40 L ${x+8} -40 L ${x+10} -24 L ${x+14} -24 L ${x+14} 6 L ${x-14} 6 L ${x-14} -24 L ${x-10} -24 Z`,c);trait(`M ${x-8} -40 L ${x-11} -56 M ${x+8} -40 L ${x+11} -56`,c,3);forme(`M ${x-5} -20 h 10 v 8 h -10 Z`,sombre(c,.2))}}
  g.restore();
  if(!dos){const z=x+q*6;if(haut!==8&&haut!==3&&haut!==4&&haut!==1&&haut!==6&&haut!==17){trait(`M ${z} ${-52+s} L ${z} -3`,sombre(veste,.32),1);if([0,2,5,10,11,13,18].includes(haut))for(const y of[-42,-32,-22,-12])rond(z+2.4,y,.9,clair(veste,.45))}
    if(haut!==4&&haut!==9&&haut!==3&&haut!==1&&haut!==8){forme(`M ${z-9} ${-57+s} L ${z-1} ${-52+s} L ${z-6} ${-47+s} Z`,clair(veste,.1));forme(`M ${z+9} ${-57+s} L ${z+1} ${-52+s} L ${z+6} ${-47+s} Z`,clair(veste,.1))}
    else trait(`M ${z-6} ${-57+s} Q ${z} ${-50+s} ${z+6} ${-57+s}`,sombre(haut===4?'#e8e4da':veste,.35),1.6);
    if(haut===3){trait(`M ${z-2.4} -50 l -.6 10 M ${z+2.4} -50 l .6 10`,'#f4ece0',1);trait(`M ${x-8} -16 Q ${x} -19 ${x+8} -16 L ${x+9} -7 L ${x-9} -7 Z`,sombre(veste,.28),.9)}
    trait(`M ${x-9} -28 q 4 5 3 12 M ${x+9} -30 q -4 6 -2 12`,sombre(veste,.22),.8)}
  else{trait(`M ${x-10} -40 q 10 5 20 0 M ${x} -36 L ${x} -6`,sombre(veste,.18),.9);
    if(haut===9||haut===3)volume(`M ${x-10} ${-56+s} Q ${x} ${-60+s} ${x+10} ${-56+s} Q ${x+8} ${-38+s} ${x} ${-37+s} Q ${x-8} ${-38+s} ${x-10} ${-56+s} Z`,sombre(veste,.08),x-12,x+12)}
  trait(`M ${x+w-1} ${-50+s} Q ${x+w-1} -34 ${x+t} -12`,mel(veste,reflet,.5),1);
  volume(`M ${x-t-.8} -4 Q ${x} -2 ${x+t+.8} -4 Q ${x+t+2} 3 ${x+t} 7 Q ${x} 10 ${x-t} 7 Q ${x-t-2} 3 ${x-t-.8} -4 Z`,pant,x-t-3,x+t+3);
  if(!jupe){trait(`M ${x-t-.5} -3 Q ${x} -1 ${x+t+.5} -3`,'#3a281a',2.6);if(!dos){forme(`M ${x+q*6-2.4} -4.4 h 4.8 v 4 h -4.8 Z`,'#c9a24a');trait(`M ${x+q*6} 0 l 0 7`,sombre(pant,.35),.8)}
    else trait(`M ${x} 0 l 0 8 M ${x-8} 1 q 3 4 6 2 M ${x+8} 1 q -3 4 -6 2`,sombre(pant,.3),.8)}
  else{const L=bas===4?34:13;volume(`M ${x-t-1} -3 Q ${x} -1 ${x+t+1} -3 L ${x+t+5} ${L} Q ${x} ${L+5} ${x-t-5} ${L} Z`,pant,x-t-6,x+t+6)}};
 /* ---- la tête ---- */
 const tete=()=>{const x=4,o=q*4.8,L=coif===7?30:coif===6?24:coif===4?14:coif===5?17:18,long=[4,5,6,7,14].includes(coif);
  const nattes=()=>{for(const k of[-1,1])for(let i=0;i<7;i++){rond(x+k*(10+Math.sin(i)*1.2),3+i*4,3.3-i*.24,chev,2.6);if(coif===13)rond(x+k*(13-i*.3),6+i*4,2.7-i*.2,sombre(chev,.2),2.2)}};
  const derriere=()=>{
   if(long){volume(`M ${x-11} -6 Q ${x-16} 6 ${x-13} ${L} Q ${x} ${L+5} ${x+13} ${L} Q ${x+16} 6 ${x+11} -6 Z`,chev,x-16,x+16);if(coif===14)for(const k of[-12,-5,3,10])trait(`M ${x+k} 4 q 4 4 0 8 q -4 4 0 8`,clair(chev,.18),.8)}
   if(coif===16)rond(x,-6,16.5,chev,15.5);if(coif===17)for(let i=0;i<11;i++)trait(`M ${x-10+i*2} -4 q ${(i-5)*1.2} 10 ${(i-5)*1.6} ${16+i%3*4}`,i%2?chev:sombre(chev,.3),2.8);
   if(coif===10)rond(x-o*2.2,dos?-2:-13,dos?6:5.5,chev);if(coif===11)rond(x,-17,6,chev);
   if(coif===8||coif===9){const dx=x-o*2.4+(dos?0:q?0:9);volume(`M ${dx-5} -6 Q ${dx-8} 10 ${dx-2} ${coif===9?22:16} Q ${dx+6} 10 ${dx+5} -6 Z`,chev,dx-8,dx+8);if(coif===9&&dos)trait(`M ${dx-4} -3 l 8 0`,'#c8402e',2.6)}
   if(coif===12||coif===13)nattes()};
  if(!dos)derriere();
  volume(`M ${x-5.4} 5 L ${x-5.4} 16 Q ${x} 20 ${x+5.4} 16 L ${x+5.4} 5 Z`,sombre(peau,.16),x-6,x+6);
  const crane=`M ${x} -12.5 Q ${x+10.6} -12.5 ${x+10.6} -1 Q ${x+10.6+q*.6} 6 ${x+6+o*.3} 10.6 Q ${x+o*.5} 14.4 ${x-6+o*.3} 10.6 Q ${x-10.6+q*.6} 6 ${x-10.6} -1 Q ${x-10.6} -12.5 ${x} -12.5 Z`;
  trait(crane,sombre(peau,.45),.8);volume(crane,peau,x-12,x+12);
  for(const k of[-1,1]){if((dos?-q:q)*k>.3)continue;const ex=x+k*(10.6-Math.max(0,(dos?q:-q)*k)*4.4);rond(ex,1.2,2.2,sombre(peau,.1),3.1);trait(`M ${ex} 0 q ${k*1} 1 0 2.6`,sombre(peau,.34),.7);if(perso.boucle)trait(`M ${ex} 4.6 a 1.8 1.8 0 1 0 .1 0`,'#e8c050',.9)}
  if(!dos){
   for(const k of[-1,1]){const ex=x+o+k*4.3*(1-Math.max(0,q*k)*.25);trait(`M ${ex-2.4} -3.8 q 2.4 -1.5 4.8 -.2`,sombre(chev,.1),1.3);
    if(P.yeux){rond(ex,-.6,1.55,'#f6f0e8',1.25);rond(ex+q*.5,-.6,1.05,'#140d0a',1.2);rond(ex+q*.5+.35,-1,.33,'#fff');trait(`M ${ex-1.9} -1.5 q 1.9 -1.1 3.8 0`,sombre(peau,.45),.6)}else trait(`M ${ex-1.8} -.6 q 1.8 1.1 3.6 0`,'#2a1a14',.9)}
   trait(`M ${x+o*1.25+.2} -.4 q ${1+q} 3 ${.4+q*.6} 4.2 q -1 .9 -2.1 .1`,sombre(peau,.32),.8);
   const bx=x+o*1.05;
   if(P.sourire>.5){forme(`M ${bx-3.4} 6.8 Q ${bx} 10.8 ${bx+3.4} 6.8 Z`,'#5a2620');trait(`M ${bx-2.4} 7.3 L ${bx+2.4} 7.3`,'#fff4ea',.8)}else trait(`M ${bx-2.8} 7.6 q 2.8 1.4 5.6 0`,sombre(peau,.45),1);
   /* la barbe */
   if(barbe===1){g.globalAlpha=.35;forme(`M ${x-10} 2 Q ${x-7} 12 ${x+o*.5} 13 Q ${x+7} 12 ${x+10} 2 Q ${bx+4} 8 ${bx} 5 Q ${bx-4} 8 ${x-10} 2 Z`,chev);g.globalAlpha=1}
   if([2,3,4,5,11].includes(barbe)){const l=barbe===5?22:barbe===11?19:barbe===4?16.5:barbe===3?14.6:13.4,e=barbe===11?5:8;
    volume(`M ${x-10.4} 1 Q ${x-8} 6 ${bx-4} 5.4 Q ${bx} 4.4 ${bx+4} 5.4 Q ${x+8} 6 ${x+10.4} 1 Q ${x+11} ${l-5} ${bx+e*.45} ${l} Q ${bx} ${l+1.6} ${bx-e*.45} ${l} Q ${x-11} ${l-5} ${x-10.4} 1 Z`,chev,x-11,x+11);
    forme(`M ${bx-3} 7.2 Q ${bx} 10 ${bx+3} 7.2 Q ${bx} 8.2 ${bx-3} 7.2 Z`,sombre(peau,.3))}
   if(barbe===8)trait(`M ${x-10} 2 Q ${x-8} 13 ${bx} 13 Q ${x+8} 13 ${x+10} 2`,chev,2.4);
   if(barbe===6)forme(`M ${bx-3} 9.4 Q ${bx} 8.6 ${bx+3} 9.4 L ${bx+1.6} 14 Q ${bx} 15 ${bx-1.6} 14 Z`,chev);
   if(barbe===7||barbe===6||barbe===10)trait(`M ${bx-4.4} 6.8 Q ${bx-2} 4.6 ${bx} 5.6 Q ${bx+2} 4.6 ${bx+4.4} 6.8`,chev,1.9);
   if(barbe===10)forme(`M ${bx-1.4} 9 L ${bx+1.4} 9 L ${bx} 13 Z`,chev);
   if(barbe===9)for(const k of[-1,1])forme(`M ${x+k*10.5} -3 L ${x+k*7.6} -3 L ${x+k*7} 7 L ${x+k*9.6} 5 Z`,chev)}
  else derriere();
  /* les cheveux */
  if(coif!==20){const rase=coif===1||coif===19;if(rase)g.globalAlpha=.55;
   if(dos){const bas_=coif===2||coif===0||coif===21||coif===18?6.5:9.5;volume(`M ${x} -14 Q ${x+12.4} -14 ${x+11.2} 0 Q ${x+10} ${bas_} ${x} ${bas_+1} Q ${x-10} ${bas_} ${x-11.2} 0 Q ${x-12.4} -14 ${x} -14 Z`,chev,x-12,x+12);
    if(long)volume(`M ${x-11.6} -4 Q ${x-13.6} 8 ${x-11} ${L} Q ${x} ${L+4} ${x+11} ${L} Q ${x+13.6} 8 ${x+11.6} -4 Z`,chev,x-14,x+14);
    if(q){const k=Math.sign(q);forme(`M ${x+k*7} -4 Q ${x+k*12.4} -3 ${x+k*10.8} 1 L ${x+k*13} 3.4 L ${x+k*10.4} 4.6 Q ${x+k*10} 10.4 ${x+k*4} 11 Q ${x+k*8} 4 ${x+k*7} -4 Z`,peau);
      if([2,3,4,5,8,11].includes(barbe))forme(`M ${x+k*10.4} 3 Q ${x+k*11} 12 ${x+k*4} 12.6 Q ${x+k*8} 8 ${x+k*8.4} 3 Z`,chev)}
    trait(`M ${x-7} -8 Q ${x} -13 ${x+7} -8 M ${x-6} -2 q 2 5 1 8 M ${x+5} -3 q -1 6 0 9`,clair(chev,.2),.8)}
   else{const fx=x+o*.6,front=coif===3?-3.4:coif===2?-7.6:-6.6;
    volume(`M ${x-11.4} 1.6 Q ${x-13} -13 ${x} -14.6 Q ${x+13} -13 ${x+11.4} 1.6 L ${x+9.4} -1 Q ${x+9.6} -6 ${fx+5} ${front} Q ${fx} ${front+(coif===3?.6:-2.2)} ${fx-3} ${front-.6} Q ${x-9.6} -6 ${x-9.4} -1 Z`,chev,x-13,x+13);
    if(long)for(const k of[-1,1])volume(`M ${x+k*8} -7 Q ${x+k*14} 3 ${x+k*11.6} ${L-3} Q ${x+k*9} ${L-6} ${x+k*9.4} 2 Z`,chev,x+k*14-3,x+k*14+3);
    if(coif===0||coif===2)volume(`M ${fx-9} -9 Q ${fx-1} -18.5 ${fx+10} -10 Q ${fx+2} -12 ${fx-7} -7 Z`,chev,fx-9,fx+10);
    trait(`M ${x-7} -10 Q ${x} -14 ${x+7} -10`,clair(chev,.22),.8)}
   g.globalAlpha=1;
   if(coif===19)volume(`M ${x-4} -9 Q ${x} -25 ${x+4} -9 Q ${x} -12 ${x-4} -9 Z`,chev,x-5,x+5);
   if(coif===18)volume(`M ${x-9} -10 Q ${x+q*8} -26 ${x+11} -12 Q ${x+4} -11 ${x} -9 Z`,chev,x-9,x+11);
   if(coif===21)for(let i=0;i<8;i++)forme(`M ${x-12+i*3} ${-9-Math.sin(i*.45)*3} l ${1+i%3-1} -7 l 4 7 Z`,chev);
   if(coif===15||coif===16||coif===14)for(let i=0;i<15;i++){const a=3+i*.245,R=coif===16?14:11.4;rond(x+Math.cos(a)*R,-4+Math.sin(a)*R*.95,coif===14?2:2.9,i%3?chev:clair(chev,.1))}}
  else trait(`M ${x-6} -9 Q ${x} -12.5 ${x+6} -9`,clair(peau,.25),1);
  /* le couvre-chef */
  const tc=CHAPEAU_C[chap]||'#c8402e',v=x+o*1.4;
  const dome=(y,h,c)=>volume(`M ${x-11.8} ${y} Q ${x-12} ${y-h} ${x} ${y-h} Q ${x+12} ${y-h} ${x+11.8} ${y} Q ${x} ${y-3} ${x-11.8} ${y} Z`,c,x-12,x+12);
  if(chap===1){dome(-5.6,13,tc);rond(x,-18,1.4,clair(tc,.2));if(!dos)volume(`M ${v-9} -7 Q ${v} -10 ${v+9} -7 Q ${v+7} -2.6 ${v} -3 Q ${v-7} -2.6 ${v-9} -7 Z`,sombre(tc,.15),v-9,v+9);else trait(`M ${x-5} -7 q 5 -4 10 0`,sombre(tc,.35),1.4)}
  if(chap===2){dome(-5,12,tc);trait(`M ${x-11.4} -6 Q ${x} -9 ${x+11.4} -6`,sombre(tc,.25),2.6);if(dos)forme(`M ${x-2} -5 l -5 12 l 7 -6 l 7 6 l -5 -12 Z`,tc)}
  if(chap===3||chap===10){dome(-5.6,16,tc);trait(`M ${x-11.4} -7 Q ${x} -10.6 ${x+11.4} -7`,sombre(tc,.3),3.6);for(let i=-9;i<10;i+=3)trait(`M ${x+i} -9 l ${-i*.06} -8`,sombre(tc,.18),.6);if(chap===10)rond(x,-23,3.4,'#f0ece0')}
  if(chap===4){const d=dos?`M ${x-13} 12 Q ${x-17} -21 ${x} -21 Q ${x+17} -21 ${x+13} 12 Q ${x} 18 ${x-13} 12 Z`:`M ${x-12} 13 Q ${x-17} -21 ${x} -21 Q ${x+17} -21 ${x+12} 13 L ${x+9} 8 Q ${x+13+o} -10 ${x+o} -10 Q ${x-13+o} -10 ${x-9} 8 Z`;volume(d,veste,x-16,x+16)}
  if(chap===5||chap===9){forme(`M ${x-17} -7 Q ${x} -13 ${x+17} -7 Q ${x} -2.6 ${x-17} -7 Z`,sombre(tc,.12));dome(-7.6,13,tc);trait(`M ${x-10.4} -10 Q ${x} -13 ${x+10.4} -10`,sombre(tc,.45),2)}
  if(chap===6){volume(`M ${x-13} -7 Q ${x-12} -19 ${x+2} -18.4 Q ${x+16} -16 ${x+11} -8 Q ${x} -11 ${x-13} -7 Z`,tc,x-13,x+14);trait(`M ${x+1} -18 l 1 -3`,tc,1.6)}
  if(chap===7){const d=dos?`M ${x-12} 12 Q ${x-15} -17 ${x} -17 Q ${x+15} -17 ${x+12} 12 Q ${x} 15 ${x-12} 12 Z`:`M ${x-11.6} 12 Q ${x-15} -17 ${x} -17 Q ${x+15} -17 ${x+11.6} 12 Q ${x} 17 ${x-11.6} 12 Z`;volume(d,tc,x-14,x+14);if(!dos){forme(`M ${x+o-8} -4 Q ${x+o} -7 ${x+o+8} -4 Q ${x+o+6} 2.6 ${x+o} .6 Q ${x+o-6} 2.6 ${x+o-8} -4 Z`,peau);for(const k of[-1,1])if(P.yeux)rond(x+o+k*4,-1.6,1.1,'#140d0a',1.2)}}
  if(chap===8)volume(`M ${x-13} -5 Q ${x-10} -18 ${x} -18.6 Q ${x+10} -18 ${x+13} -5 Q ${x} -11 ${x-13} -5 Z`,tc,x-14,x+14);
  if(chap===11){dome(-9,11,tc);trait(`M ${x-10.6} -10 Q ${x} -13 ${x+10.6} -10`,'#1a1d28',3.4);if(!dos){forme(`M ${v-8} -9 Q ${v} -11 ${v+8} -9 Q ${v} -4.6 ${v-8} -9 Z`,'#0c0e14');rond(v,-13.6,1.5,'#c9a24a')}}
  if(chap===12)forme(`M ${x-10} -9 L ${x-10} -18 L ${x-5} -13 L ${x} -21 L ${x+5} -13 L ${x+10} -18 L ${x+10} -9 Z`,tc)};
 /* ---- on assemble, du plus loin au plus proche ---- */
 const buste=f=>{g.save();g.translate(hx,hy-2);g.rotate(P.penche*.35*Math.sign(q||0)-P.sway*.006);g.translate(-4,0);g.translate(-hx+4,0);f();g.restore()};
 g.save();g.translate(0,-P.saut);
 const pa=P.loin.x*fond,pb=P.pres.x*fond;
 if(pa<pb){jambe(P.loin,-1);jambe(P.pres,1)}else{jambe(P.pres,1);jambe(P.loin,-1)}
 const bras_=()=>{g.save();g.translate(0,-hy+2);const r=[bras(0,-1),bras(1,1)];g.restore()};
 g.save();g.translate(0,hy-2);
 /* de dos, des mains qui partent devant sont cachées par le corps */
 const devant=i=>{const[a]=P.bras[i];if(!P.g)return -Math.cos(((P.u+(i?0:.5))%1)*Math.PI*2)*P.m*fond>-.3;if(loinK&&(i?1:-1)===loinK&&doux((Math.abs(a)-.7)/1.6)<.25)return false;return doux((Math.abs(a)-.7)/1.6)>.25||Math.sin(a)*fond>.12};
 const membre=(i,k)=>{g.save();g.translate(0,-(hy-2));bras(i,k);g.restore()};
 for(const[i,k]of[[0,-1],[1,1]])if(!devant(i))membre(i,k);
 g.translate(hx-4,0);g.translate(4,0);g.rotate(-P.sway*.007);g.translate(-4,0);torse();
 g.save();g.translate(4,-57);g.rotate(P.sway*.009);g.translate(-4,57);g.translate(q*1.6,-68.8+s+P.teteY+(dos?-1:1)*Math.max(-.2,Math.min(.3,P.tete))*7);tete();g.restore();
 g.translate(-(hx-4),0);
 for(const[i,k]of[[0,-1],[1,1]])if(devant(i))membre(i,k);
 g.restore();g.restore();
}
/* la vue choisit le dessin : de profil, de face ou de dos */
function vue_(perso,P,course,o){if(o.vue==='face'||o.vue==='dos')peindreFace(perso,P,course,o.q||0,o.vue==='dos');else peindre(perso,P,course)}
function image(perso,cle,i,o){
 const nom=cle+'|'+(o.vue||'')+(o.q||0)+'|'+i;let c=CACHE.get(nom);
 if(c){CACHE.delete(nom);CACHE.set(nom,c);return c}
 if(CACHE.size>=320)CACHE.delete(CACHE.keys().next().value);   /* les plus vieilles images s'en vont */
 const q=1.1;c=document.createElement('canvas');CACHE.set(nom,c);c.width=CADRE[2]*q;c.height=CADRE[3]*q;const avant=g;g=c.getContext('2d');g.scale(q,q);g.translate(-CADRE[0],-CADRE[1]);
 vue_(perso,calculer({phase:i/N*Math.PI*2,marche:1,course:0,t:0}),0,o);g=avant;
 return c;
}
/* (x,y) : sous les pieds. face va de -1 (gauche) à 1 (droite) : entre les deux, il se retourne */
function dessiner(c,x,y,o){
 const u=o.e/3,face=o.face||1,sx=(face<0?-1:1)*Math.max(.16,Math.abs(face));
 const P=o.cache&&!o.geste?null:calculer(o),saut=P?P.saut:0,om=1-saut/70;
 c.fillStyle=`rgba(50,22,66,${.3*om})`;c.beginPath();c.ellipse(x+2*o.e,y+.5,11.5*o.e*om,4.2*o.e*om,0,0,7);c.fill();
 c.save();c.translate(x,y);c.scale(u*sx,u);c.translate(-4,-SOL);
 if(P){g=c;vue_(o.perso,P,o.course,o)}
 else{const i=((Math.round(o.phase/(Math.PI*2)*N)%N)+N)%N;c.drawImage(image(o.perso,JSON.stringify(o.perso),i,o),CADRE[0],CADRE[1],CADRE[2],CADRE[3])}
 c.restore();
}
/* combien la phase avance pour une distance parcourue à l'écran */
const avance=(dist,course,e)=>dist/(cycle(course)*e/3)*Math.PI*2;
/* le cap (0 vers nous, PI de dos) donne la vue ; « avant » évite d'hésiter entre deux */
function vue(cap,avant){const a=Math.abs(cap),sens=cap<0?-1:1,B=[.39,1.18,1.96,2.75];
  let n=B.findIndex(b=>a<b);if(n<0)n=4;
  if(avant!==undefined&&n!==avant&&Math.abs(a-B[Math.min(n,avant)])<.12)n=avant;
  return{n,vue:['face','face','profil','dos','dos'][n],q:[0,sens,0,sens,0][n],face:n===2?sens:1}}
return{dessiner,avance,vue,DUREES}})();
