/* Le personnage debout : le même dessin que le pêcheur de la personnalisation (tête, torse, bras, chaussures),
   avec un squelette animé. Fichier à part : pecheur.js n'est pas modifié. */
const Bonhomme=(()=>{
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
function image(perso,cle,i){
 let jeu=CACHE.get(cle);if(!jeu){if(CACHE.size>12)CACHE.clear();CACHE.set(cle,jeu=[])}
 let c=jeu[i];
 if(!c){const q=1.1;c=jeu[i]=document.createElement('canvas');c.width=CADRE[2]*q;c.height=CADRE[3]*q;const avant=g;g=c.getContext('2d');g.scale(q,q);g.translate(-CADRE[0],-CADRE[1]);
  peindre(perso,calculer({phase:i/N*Math.PI*2,marche:1,course:0,t:0}),0);g=avant}
 return c;
}
/* (x,y) : sous les pieds. face va de -1 (gauche) à 1 (droite) : entre les deux, il se retourne */
function dessiner(c,x,y,o){
 const u=o.e/3,face=o.face||1,sx=(face<0?-1:1)*Math.max(.16,Math.abs(face));
 const P=o.cache&&!o.geste?null:calculer(o),saut=P?P.saut:0,om=1-saut/70;
 c.fillStyle=`rgba(50,22,66,${.3*om})`;c.beginPath();c.ellipse(x+2*o.e,y+.5,11.5*o.e*om,4.2*o.e*om,0,0,7);c.fill();
 c.save();c.translate(x,y);c.scale(u*sx,u);c.translate(-4,-SOL);
 if(P){g=c;peindre(o.perso,P,o.course)}
 else{const i=((Math.round(o.phase/(Math.PI*2)*N)%N)+N)%N;c.drawImage(image(o.perso,JSON.stringify(o.perso),i),CADRE[0],CADRE[1],CADRE[2],CADRE[3])}
 c.restore();
}
/* combien la phase avance pour une distance parcourue à l'écran */
const avance=(dist,course,e)=>dist/(cycle(course)*e/3)*Math.PI*2;
return{dessiner,avance,DUREES}})();
