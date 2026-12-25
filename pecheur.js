/* le pêcheur assis, dessiné en courbes d'après le perso du joueur. Repère : la hanche, il regarde vers la droite */
(function(){
let g,P0;
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const clair=(c,t)=>mel(c,'#ffffff',t),sombre=(c,t)=>mel(c,'#000000',t);
/* tracé : 'M x y', 'L x y', 'Q cx cy x y', 'C ...' */
const forme=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))};
const trait=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const rond=(x,y,a,c,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b||a,0,0,7);g.fill()};
/* volume : la forme, son ombre côté dos, un liseré du soleil côté face */
function volume(d,c,x0,x1,lisere){const p=new Path2D(d),gr=g.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,sombre(c,.38));gr.addColorStop(.55,c);gr.addColorStop(1,clair(c,.1));g.fillStyle=gr;g.fill(p);
 if(lisere){g.save();g.clip(p);g.translate(-1.1,.5);g.globalAlpha=.55;g.strokeStyle=lisere;g.lineWidth=1.3;g.stroke(new Path2D(lisere===1?'':d.split('Z')[0]));g.restore()}}

function dessine(ctx,o){
 g=ctx;const{perso,t,plie,canne,mouline,fonce,f,reflet,hx,hy,E,tip}=o,PAL=Perso.PALETTES;
 const coul=k=>{const v=perso[k];return mel(typeof v==='string'?v:PAL[k][v]||PAL[k][0],fonce,f)},melF=c=>mel(c,fonce,f);
 const veste=coul('veste'),pant=coul('pantalon'),chaus=coul('chaussures'),peau=coul('peau'),chev=coul('cheveux');
 const haut=perso.haut|0,bas=perso.bas|0,coif=perso.coiffe|0,barbe=perso.barbe|0,chap=perso.chapeau|0,s=Math.sin(t*1.7)*.5;
 /* le bout de la canne, ramené dans le repère du pêcheur */
 const tx=(tip[0]-hx)/E,ty=(tip[1]-hy)/E;
 g.save();g.translate(hx,hy);g.scale(E,E);

 /* ---- jambe de derrière ---- */
 const jambe=(dx,dy,k)=>{const c=sombre(pant,k),court=bas===1||bas===5,jupe=bas===2||bas===4,pe=sombre(peau,k);
  const cuisse=`M ${-5+dx} ${-8+dy} Q ${16+dx} ${-11+dy} ${40+dx} ${-8+dy} Q ${51+dx} ${-7+dy} ${50+dx} ${1+dy} Q ${49+dx} ${8+dy} ${41+dx} ${8+dy} Q ${18+dx} ${8+dy} ${-5+dx} ${7+dy} Q ${-10+dx} ${dy} ${-5+dx} ${-8+dy} Z`;
  const tibia=`M ${39+dx} ${-5+dy} Q ${50+dx} ${-7+dy} ${50+dx} ${3+dy} Q ${51+dx} ${16+dy} ${50+dx} ${37+dy} L ${43+dx} ${38+dy} Q ${39+dx} ${20+dy} ${38+dx} ${6+dy} Z`;
  const ang=(Math.sin(t*1.7+(k?2.5:0))*.17-.05)*(mouline?.3:1);
  const balance=f=>{g.save();g.translate(44+dx,dy);g.rotate(ang);g.translate(-44-dx,-dy);f();g.restore()};
  balance(()=>volume(tibia,court||jupe?pe:c,36+dx,52+dx));
  if(jupe){const L=bas===4?24:4;volume(`M ${-10+dx} ${-10+dy} Q ${22+dx} ${-13+dy} ${48+dx} ${-8+dy} L ${52+dx} ${L+dy} Q ${28+dx} ${L+8+dy} ${-9+dx} ${9+dy} Z`,c,-10+dx,52+dx)}
  else if(court){volume(cuisse,c,-10+dx,50+dx);trait(`M ${40+dx} ${6+dy} L ${49+dx} ${2+dy}`,sombre(c,.3),1.4)}
  else{volume(cuisse,c,-10+dx,50+dx);rond(44+dx,dy,6,c);balance(()=>{volume(tibia,c,36+dx,52+dx);trait(`M ${43+dx} ${36+dy} L ${50+dx} ${35+dy}`,sombre(c,.35),2.4)});
   trait(`M ${38+dx} ${-2+dy} q 6 3 4 10 M ${-2+dx} ${-2+dy} q 10 4 24 1`,sombre(c,.28),.7)}
  balance(()=>{
  trait(`M ${48+dx} ${-4+dy} Q ${50+dx} ${10+dy} ${49+dx} ${33+dy}`,mel(court||jupe?pe:c,reflet,.45),.9);
  /* la chaussure */
  const ch=sombre(chaus,k),haute=[0,4,5,7].includes(perso.souliers|0);
  volume(`M ${43+dx} ${(haute?31:36)+dy} L ${50.5+dx} ${(haute?31:35)+dy} Q ${51+dx} ${39+dy} ${56+dx} ${40+dy} Q ${64+dx} ${42+dy} ${63+dx} ${47+dy} L ${42+dx} ${47+dy} Q ${41+dx} ${42+dy} ${43+dx} ${36+dy} Z`,ch,42+dx,64+dx);
  forme(`M ${42+dx} ${46+dy} L ${63+dx} ${46+dy} Q ${63+dx} ${50+dy} ${59+dx} ${50+dy} L ${43+dx} ${50+dy} Z`,perso.souliers===1?melF('#e8e4da'):'#0b0806');
  trait(`M ${50+dx} ${39+dy} l -3 2 M ${53+dx} ${41+dy} l -3 2`,clair(ch,.35),.8);trait(`M ${55+dx} ${41+dy} q 6 1 7 5`,mel(ch,reflet,.4),.9)})};
 jambe(6,-3,.34);

 /* ---- la canne : sa courbe ---- */
 const B=[2,-13],A=[40,-33],Cx=(A[0]+tx)/2-2,Cy=(A[1]+ty)/2-12-plie*.35;
 const pt=u=>[(1-u)*(1-u)*A[0]+2*u*(1-u)*Cx+u*u*tx,(1-u)*(1-u)*A[1]+2*u*(1-u)*Cy+u*u*ty];

 /* ---- bras de derrière ---- */
 const manche=haut!==4,court_m=[1,13,14,15].includes(haut);
 const bras=(S,C,M,k)=>{const c=sombre(manche?veste:peau,k),p=sombre(peau,k);
  const seg=(a,b,w0,w1,col)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy),x=-dy/n,y=dx/n;
   const d=`M ${a[0]+x*w0} ${a[1]+y*w0} L ${b[0]+x*w1} ${b[1]+y*w1} Q ${b[0]+dx/n*w1*1.6} ${b[1]+dy/n*w1*1.6} ${b[0]-x*w1} ${b[1]-y*w1} L ${a[0]-x*w0} ${a[1]-y*w0} Q ${a[0]-dx/n*w0*1.6} ${a[1]-dy/n*w0*1.6} ${a[0]+x*w0} ${a[1]+y*w0} Z`;
   trait(d,sombre(col,.5),1.3);volume(d,col,Math.min(a[0],b[0])-w0,Math.max(a[0],b[0])+w0);
   if(haut===8&&col===c){g.save();g.clip(new Path2D(d));for(let v=3;v<n+4;v+=6){const px=a[0]+dx/n*v,py=a[1]+dy/n*v;trait(`M ${px+x*9} ${py+y*9} L ${px-x*9} ${py-y*9}`,sombre(melF('#f2ece0'),k),2.2)}g.restore()}};
  seg(S,C,6.2,4.8,c);seg(C,M,4.8,3.2,court_m?p:c);
  if(manche&&!court_m){const u=.86;trait(`M ${C[0]+(M[0]-C[0])*u-1} ${C[1]+(M[1]-C[1])*u-3.6} l 2 7`,sombre(c,.35),1.8);trait(`M ${C[0]-3} ${C[1]-3} q 4 1 5 5`,sombre(c,.3),.8)}
  };
 bras([8,-47+s],[21,-27],[30,-26],.3);

 /* ---- le torse ---- */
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
 /* ---- la jambe de devant ---- */
 jambe(0,0,0);

 /* ---- la tête ---- */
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

 /* ---- la canne ---- */
 if(!o.sansCanne){
 const corps=[['#b98a48','#6a4218'],['#ddd8c4','#3a6a5a'],['#232834','#b02c34'],['#e8bc3a','#7a1f2a']][canne]||['#b98a48','#6a4218'];
 /* le blank, effilé */
 const N=30,haut_=[],bas_=[];for(let i=0;i<=N;i++){const u=i/N,[x,y]=pt(u),[a,b]=pt(Math.min(1,u+.02)),[c,d]=pt(Math.max(0,u-.02)),n=Math.hypot(a-c,b-d)||1,w=(1.9*(1-u)+.4);haut_.push(`${x+(b-d)/n*w} ${y-(a-c)/n*w}`);bas_.unshift(`${x-(b-d)/n*w} ${y+(a-c)/n*w}`)}
 forme('M '+haut_.join(' L ')+' L '+bas_.join(' L ')+' Z',melF(corps[0]));
 g.globalAlpha=.6;trait('M '+haut_.map(p=>p).join(' L '),mel(corps[0],reflet,.7),.45);g.globalAlpha=1;
 for(const u of[.04,.2,.38,.56,.74]){const[x,y]=pt(u),[a,b]=pt(u+.025);trait(`M ${x} ${y} L ${a} ${b}`,melF(corps[1]),4.4*(1-u)+1.1)}
 /* les anneaux et le fil qui les traverse */
 const fil=[[24,-16]];for(const u of[.12,.3,.47,.64,.81,.93]){const[x,y]=pt(u),r=2.4*(1-u)+.9,e=2.6*(1-u)+1.6;trait(`M ${x} ${y+1.6*(1-u)} l .4 ${e-r}`,'#9aa0aa',.6);g.strokeStyle='#d8dce4';g.lineWidth=.7;g.beginPath();g.ellipse(x+.4,y+e+.6,r*.65,r,0,0,7);g.stroke();fil.push([x+.4,y+e+.6])}
 fil.push([tx,ty]);trait('M '+fil.map(p=>p.join(' ')).join(' L '),'rgba(255,225,190,.75)',.45);
 /* poignée en liège, porte-moulinet en métal, talon */
 trait(`M ${B[0]} ${B[1]} L ${A[0]} ${A[1]}`,melF('#c89862'),5.6);
 trait(`M ${B[0]+1} ${B[1]-2} L ${A[0]-1} ${A[1]-1.6}`,mel('#e8c090',reflet,.3),.9);
 for(let i=1;i<9;i++){const u=i/9,x=B[0]+(A[0]-B[0])*u,y=B[1]+(A[1]-B[1])*u;rond(x+Math.sin(i*7)*1,y+Math.cos(i*5)*1.4,.55,melF('#8a6038'))}
 const M=u=>[B[0]+(A[0]-B[0])*u,B[1]+(A[1]-B[1])*u];
 const metal=(u,v,w)=>{const[x,y]=M(u),[a,b]=M(v);trait(`M ${x} ${y} L ${a} ${b}`,melF('#c4cad4'),w);trait(`M ${x} ${y-1.4} L ${a} ${b-1.4}`,'rgba(255,255,255,.5)',.6)};
 metal(.4,.64,5.6);
 trait(`M ${B[0]-2.6} ${B[1]+1.3} L ${B[0]+.6} ${B[1]-.4}`,'#14100e',7);
 /* le moulinet sous la main */
 const[mx,my]=M(.55);trait(`M ${mx} ${my+2} L ${mx+2} ${my+9}`,melF('#9aa0aa'),2.6);
 rond(mx+2.6,my+12,5.6,melF('#2a2e38'));rond(mx+2.6,my+12,4.3,melF('#c4cad4'));rond(mx+2.6,my+12,2.9,melF(corps[1]));rond(mx+2.6,my+12,1.3,'#e8ecf2');
 g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.7;g.beginPath();g.arc(mx+2.6,my+12,5,-2.4,-.6);g.stroke();
 const a=mouline?t*16:.7,kx=mx+2.6+Math.cos(a)*6.6,ky=my+12+Math.sin(a)*6.6;trait(`M ${mx+2.6} ${my+12} L ${kx} ${ky}`,melF('#aab0ba'),1.6);rond(kx,ky,2.2,'#14100e');

 }
 /* ---- la main de derrière se referme sur la poignée ---- */
 /* mains : repère de la canne (u le long, v vers le bas) */
 const ux=.885,uy=-.466,Q=(x,y,u,v)=>[x+ux*u-uy*v,y+uy*u+ux*v];
 /* un doigt : trois points, qui s'affine, avec son volume */
 const doigt=(a,b,c,w0,w1,p)=>{const L=[],R_=[],N=14;
  for(let i=0;i<=N;i++){const t_=i/N,q=1-t_,x=q*q*a[0]+2*q*t_*b[0]+t_*t_*c[0],y=q*q*a[1]+2*q*t_*b[1]+t_*t_*c[1],dx=q*(b[0]-a[0])+t_*(c[0]-b[0]),dy=q*(b[1]-a[1])+t_*(c[1]-b[1]),n=Math.hypot(dx,dy)||1,w=(w0+(w1-w0)*t_)*(1+.07*Math.sin(t_*6.28*1.5));L.push([x-dy/n*w,y+dx/n*w]);R_.unshift([x+dy/n*w,y-dx/n*w])}
  const fin=Math.atan2(c[1]-b[1],c[0]-b[0]),d=new Path2D();L.forEach(([x,y],i)=>i?d.lineTo(x,y):d.moveTo(x,y));d.arc(c[0],c[1],w1,fin+Math.PI/2,fin-Math.PI/2,true);R_.forEach(([x,y])=>d.lineTo(x,y));{const q=Math.atan2(b[1]-a[1],b[0]-a[0]);d.arc(a[0],a[1],w0,q-Math.PI/2,q+Math.PI/2,true)}d.closePath();
  g.save();g.shadowColor='rgba(20,8,4,.55)';g.shadowBlur=1.1*E;g.shadowOffsetX=-.35*E;g.fillStyle=p;g.fill(d);g.restore();
  g.save();g.clip(d);trait(`M ${a} Q ${b} ${c}`,'rgba(40,16,8,.16)',w0*2.4);trait(`M ${a[0]+.35} ${a[1]-.3} Q ${b[0]+.35} ${b[1]-.3} ${c[0]+.3} ${c[1]-.3}`,p,w0*1.3);trait(`M ${a[0]+.6} ${a[1]-.5} Q ${b[0]+.6} ${b[1]-.5} ${c[0]+.4} ${c[1]-.4}`,mel(p,'#ffffff',.08),w0*.5);g.restore()};
 const ongle=(x,y,r,a_,p)=>{g.save();g.translate(x,y);g.rotate(a_);rond(0,0,r,mel(p,'#e0a8a0',.35),r*.6);rond(r*.25,-r*.15,r*.45,clair(p,.38),r*.2);g.restore()};
 const paume=(d,p,x0,y0,x1,y1)=>{const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,clair(p,.12));gr.addColorStop(.55,p);gr.addColorStop(1,sombre(p,.3));g.save();g.shadowColor='rgba(20,8,4,.4)';g.shadowBlur=1.2*E;g.fillStyle=gr;g.fill(new Path2D(d));g.restore()};
 /* la main du fond porte la canne par en dessous : la paume, puis les bouts de doigts qui remontent devant */
 const manchette=(x,y,a_,k,w)=>{if(court_m||!manche)return;g.save();g.translate(x,y);g.rotate(a_);const c=sombre(veste,k);volume(`M -2.6 ${-w-.5} Q 0 ${-w-.2} 1.3 ${-w+.2} Q 2.1 0 1.3 ${w-.2} Q 0 ${w+.2} -2.6 ${w+.5} Z`,c,-3,3);trait(`M .2 ${-w+.1} Q .9 0 .2 ${w-.1}`,sombre(c,.35),.45);g.restore()};
 const mainFond=(x,y)=>{const p=sombre(peau,.14);
  paume(`M ${Q(x,y,-7.5,3.2)} C ${Q(x,y,-5,.4)} ${Q(x,y,3,.6)} ${Q(x,y,5.4,2.2)} C ${Q(x,y,6,5.6)} ${Q(x,y,1,7.6)} ${Q(x,y,-3.4,7.4)} L ${Q(x,y,-7,7.8)} Z`,p,x,y,x+3,y+8);
  doigt(Q(x,y,-6,1),Q(x,y,-5,-3.4),Q(x,y,-1,-3.6),1.6,1.15,p);   /* le pouce, par-dessus */
  manchette(...Q(x,y,-6,5.6),-.1,.3,3.1);
  [[3.9,1],[1.5,1.15],[-.9,1.15],[-3.2,1.05]].forEach(([u,w])=>{doigt(Q(x,y,u-1.6,5.4),Q(x,y,u+1.5,3.8),Q(x,y,u+.8,-.4),w*1.18,w,p);ongle(...Q(x,y,u+.9,-.1),w*.7,-1.9,p)})};
 /* la main de devant : on voit son dos, le poignet prolonge l'avant-bras, les doigts passent par-dessus et se referment dessous */
 const mainDevant=(x,y)=>{const p=peau,H=(a_,b_)=>[x+a_,y+b_];
  [[-3.1,1,4.2],[-.8,1.15,4.9],[1.6,1.22,5.1],[4,1.12,4.6]].forEach(([u,w,l])=>{doigt(Q(x,y,u-.6,-1.6),Q(x,y,u+2.3,l*.5),Q(x,y,u-.7,l),w*1.2,w,p)});
  paume(`M ${H(-6,-2.8)} C ${H(-4,-3.3)} ${H(-2.6,-6)} ${H(.8,-6.2)} C ${H(3.2,-6.4)} ${H(5,-5.6)} ${Q(x,y,4.6,-1.6)} Q ${Q(x,y,3.4,-.1)} ${Q(x,y,2.4,-1)} Q ${Q(x,y,1.2,.5)} ${Q(x,y,0,-.4)} Q ${Q(x,y,-1.2,1)} ${Q(x,y,-2.4,.2)} Q ${Q(x,y,-3.6,1.2)} ${Q(x,y,-4.6,.4)} C ${H(-4,3)} ${H(-5,3.1)} ${H(-6,2.9)} Z`,p,x-1,y-6,x+1,y+3);
  for(const u of[-3.1,-.8,1.6,4]){const[a_,b_]=Q(x,y,u-.3,-1.6);rond(a_,b_,.9,'rgba(255,225,200,.14)',.65)}
  doigt(H(-3.6,-3.6),H(.4,-8.6),Q(x,y,5.6,-4.2),1.95,1.15,clair(p,.04));ongle(...Q(x,y,5.5,-4.5),.95,-.3,p);manchette(x-4.6,y+.1,0,0,3.2)};
 mainFond(35,-30.5);
 /* ---- bras et main de devant, au moulinet ---- */
 const tour=mouline?Math.sin(t*16)*.7:0;
 bras([1,-45+s],[3,-21],[17+tour,-22+tour*.5],0);
 mainDevant(21+tour,-22.5);
 g.restore();
}
window.Pecheur={dessine};
})();
