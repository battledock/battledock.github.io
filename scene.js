/* la scène « cinéma » : un décor fixe peint une fois, la vie redessinée à chaque image */
(function(){
const L=390;let H=760,HZ=430,QY=538,D=2,lieu='joliette',fixe,devant,motif;
let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const al=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};
let g;
const R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
const P=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill()};
const T=(pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()};
const rond=(x,y,a,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,a,0,7);g.fill()};
const grad=(y0,y1,st)=>{const d=g.createLinearGradient(0,y0,0,y1);st.forEach((c,i)=>d.addColorStop(i/(st.length-1),c));return d};
const halo=(x,y,a,c)=>{const d=g.createRadialGradient(x,y,0,x,y,a);d.addColorStop(0,c);d.addColorStop(1,'rgba(0,0,0,0)');R(x-a,y-a,2*a,2*a,d)};
const toile=()=>{const c=document.createElement('canvas');c.width=L*D;c.height=H*D;const x=c.getContext('2d');x.scale(D,D);return[c,x]};
/* quatre ambiances, choisies d'après le soleil à Marseille */
const AMBIANCES={
 aube:{ciel:['#141c36','#34446a','#8a7a98','#e8a0a0','#ffd2a8'],astre:[96,38,15,'#fff0d0'],lueur:'rgba(255,170,160,.5)',nuage:'#2c2c4c',colline:'#7a6478',ville:'#453c58',fen:'rgba(255,214,150,.55)',mer:['#b08088','#3c4660','#101828','#080c16'],reflet:'#ffd8c0',vague:'#c0c8e0'},
 jour:{ciel:['#1b4f82','#2e72a8','#5a9cc8','#98c6de','#d4e8ec'],astre:[252,196,14,'#fffdf0'],lueur:'rgba(255,250,220,.55)',nuage:'#f4f8fc',colline:'#8aa8bc',ville:'#c4b8a8',fen:'rgba(40,60,80,.55)',mer:['#6aa8c0','#2c6c90','#123c5c','#0a2438'],reflet:'#ffffff',vague:'#cde8f2'},
 soir:{ciel:['#070d18','#14263a','#3d4a5c','#b4705a','#eaa764'],astre:[262,34,17,'#ffe3b0'],lueur:'rgba(255,170,90,.5)',nuage:'#0b1524',colline:'#5a4a55',ville:'#2c2a3a',fen:'#ffd08a',mer:['#8a5f58','#23303f','#070c15','#04070d'],reflet:'#ffc98a',vague:'#9db4c8'},
 nuit:{ciel:['#02040c','#060c1c','#0c1730','#172746','#2a3c5c'],astre:[300,200,11,'#e8eefc'],lueur:'rgba(150,180,255,.28)',nuage:'#000208',colline:'#141e34',ville:'#0c1224',fen:'#ffce80',mer:['#1e3050','#0c1830','#050a16','#02040a'],reflet:'#bcd0f4',vague:'#5a7098'}};
let moment='soir',A=AMBIANCES.soir;
function quelMoment(d){const h=d.getHours()+d.getMinutes()/60,c=Math.cos(2*Math.PI*((d-new Date(d.getFullYear(),0,1))/864e5+10)/365),lever=7.1+1.1*c,coucher=19.25-2.1*c;
 return h<lever-.7||h>=coucher+.7?'nuit':h<lever+1.2?'aube':h<coucher-1.2?'jour':'soir'}
function regler(){const f=location.hash.slice(1),m=AMBIANCES[f]?f:quelMoment(new Date());if(m===moment)return false;moment=m;A=AMBIANCES[m];return true}
let SX=262;
/* quand on touche le décor : ce qui réagit, et depuis quand */
const R_={chat:-9,mouettes:-9,corne:-9,eau:null,eteint:false};
const bateauX=t=>(250+t*2.4)%640-178;
function toucher(x,y,t){
 if(Math.abs(x-49)<22&&y>QY-56&&y<QY){R_.chat=t;return'chat'}
 if(x<46&&y>QY-112&&y<QY){R_.eteint=!R_.eteint;return'lampe'}
 const X=bateauX(t);if(lieu==='joliette'&&x>X&&x<X+184&&y>HZ-46&&y<HZ+22){R_.corne=t;return'cargo'}
 if(y<HZ-20){R_.mouettes=t;return'mouettes'}
 if(y>HZ+4){R_.eau={x,y,t};return'eau'}
 return''}
function bulle(x,y,texte,a){g.globalAlpha=a;g.font='700 9px Oswald,sans-serif';g.textAlign='center';const w=g.measureText(texte).width+12;g.fillStyle='#fff4e2';g.beginPath();if(g.roundRect)g.roundRect(x-w/2,y-11,w,15,7);else g.rect(x-w/2,y-11,w,15);g.fill();P([[x-3,y+3.6],[x+3,y+3.6],[x-4,y+9]],'#fff4e2');g.fillStyle='#1c1008';g.fillText(texte,x,y);g.textAlign='left';g.globalAlpha=1}
function reactions(t){
 let u=t-R_.chat;if(u>=0&&u<1.8)bulle(58,QY-52-Math.min(1,u*4)*5,u<.9?'Miaou !':'Et ma sardine ?',Math.min(1,(1.8-u)*3));
 u=t-R_.corne;if(u>=0&&u<2.2){const x=Math.max(34,Math.min(L-34,bateauX(t)+92));bulle(x,HZ-58,'TUUUUT !',Math.min(1,(2.2-u)*3));
  for(let i=0;i<6;i++){const v=u*.9-i*.13;if(v>0&&v<1){g.globalAlpha=.6*(1-v);rond(bateauX(t)+5-v*30,HZ-22-v*48,3+v*11,'#eef2f6')}}g.globalAlpha=1}
 const e=R_.eau;if(e){u=t-e.t;if(u>2)R_.eau=null;else if(u>=0){
  for(let i=0;i<3;i++){const v=u*1.3-i*.22;if(v>0&&v<1){g.globalAlpha=.7*(1-v);g.strokeStyle=A.reflet;g.lineWidth=.9;g.beginPath();g.ellipse(e.x,e.y,4+v*30,(4+v*30)*.24,0,0,7);g.stroke()}}g.globalAlpha=1;
  /* un poisson saute là où l'on a touché */
  if(u<1){const px=e.x-16+u*32,py=e.y-Math.sin(u*Math.PI)*34;g.save();g.translate(px,py);g.rotate((u-.5)*2.4);g.fillStyle='#b8ccd8';g.beginPath();g.ellipse(0,0,8,3,0,0,7);g.fill();P([[-7,0],[-12,-3.6],[-12,3.6]],'#8aa4b8');g.fillStyle='#54708a';g.beginPath();g.ellipse(1,-1.2,6,1.4,0,0,7);g.fill();rond(4.6,-.6,.8,'#0b0d14');g.restore();
   for(let i=0;i<5;i++)if(u<.3||u>.75)rond(e.x+(u<.3?-16:16)+(i-2)*3,e.y-Math.abs(Math.sin(i*2.1))*7,.9,'#eef6fa')}}}
}
const GRUES=[[212,150,'#3a3444',0],[286,196,'#111521',1]];
/* la couleur d'une chose au loin : la sienne, noyée dans la lumière du moment */
const VOILE={aube:['#453c58',.45],jour:['#7a9ab4',.14],soir:['#1c1a2a',.58],nuit:['#070b18',.74]};
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const ton=(c,plus)=>mel(c,VOILE[moment][0],Math.min(.92,VOILE[moment][1]+(plus||0)));
const sombreur=()=>moment!=='jour';
const courbe=(x0,y0,cx,cy,x1,y1,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(cx,cy,x1,y1);g.stroke()};
const lampe=(x,y,a,c,h)=>{if(sombreur())halo(x,y,h||6,c.replace('1)','.45)'));rond(x,y,a,c)};
/* un conteneur : tôle ondulée, arête du haut éclairée */
function conteneur(x,y,w,h,c){R(x,y,w,h,c);g.fillStyle='rgba(0,0,0,.28)';for(let i=1.6;i<w-1;i+=2.1)g.fillRect(x+i,y+.8,.8,h-1.6);R(x,y,w,.6,'rgba(255,235,210,.35)');R(x,y+h-.6,w,.6,'rgba(0,0,0,.45)');R(x,y,.5,h,'rgba(0,0,0,.45)')}
const TEINTES=['#a8442e','#2e6a86','#c48a2c','#3c7a55','#7a3450','#8a8f98','#2b4a80'];
/* le portique : deux plans de jambes en treillis, salle des machines, mâture et haubans */
function grue(x,h,c,i){const sol=HZ-5,w=h*.42,t=sol-h*.68,loin=ton(i?'#c4503a':'#a04a42',i?.08:.2),fond=ton(i?'#8a3428':'#74343a',i?.14:.28),clair_=moment==='jour'?'rgba(255,255,255,.35)':'rgba(255,180,130,.3)';
 const jambe=(a,b,col,e)=>{T([[a,sol],[b,t]],col,e)};
 jambe(x+w*.1,x+w*.2,fond,h*.018);jambe(x+w*.9,x+w*.8,fond,h*.018);
 for(let k=0;k<4;k++){const y0=sol-h*.68*k/4,y1=sol-h*.68*(k+1)/4,q=k/4*.12,q1=(k+1)/4*.12;T([[x+w*q,y0],[x+w*(.2-q1*.6),y1]],fond,.6);T([[x+w*(1-q),y0],[x+w*(.8+q1*.6),y1]],fond,.6)}
 jambe(x,x+w*.12,loin,h*.028);jambe(x+w,x+w*.88,loin,h*.028);
 T([[x,sol],[x+w*.12,t]],clair_,.6);T([[x+w,sol],[x+w*.88,t]],clair_,.6);
 T([[x+w*.04,sol-h*.25],[x+w*.96,sol-h*.25]],loin,h*.018);T([[x+w*.05,sol-h*.25],[x+w*.88,t]],loin,h*.008);T([[x+w*.95,sol-h*.25],[x+w*.12,t]],loin,h*.005);
 for(const bx of[x,x+w]){R(bx-h*.04,sol-h*.012,h*.08,h*.02,fond);rond(bx-h*.025,sol+h*.006,h*.008,'#0a0c14');rond(bx+h*.025,sol+h*.006,h*.008,'#0a0c14')}
 /* la flèche : une poutre en treillis */
 const g0=x-h*.3,g1=x+w+h*.2,yb=t-h*.008,yh=t-h*.05;T([[g0,yb],[g1,yb]],loin,h*.015);T([[g0+4,yh],[g1-3,yh]],loin,h*.007);
 for(let u=g0;u<g1-4;u+=h*.052){T([[u,yb],[u+h*.026,yh],[u+h*.052,yb]],loin,.55)}
 T([[g0,yb],[g1,yb]],clair_,.5);
 /* salle des machines et mât */
 R(x+w*.52,yh-h*.052,h*.12,h*.052,ton('#d8d4c8',.1));R(x+w*.52,yh-h*.056,h*.12,h*.008,fond);for(let k=0;k<4;k++)R(x+w*.52+2+k*h*.028,yh-h*.035,h*.014,h*.016,A.fen);
 const sx=x+w*.45,sy=sol-h;T([[x+w*.3,yh],[sx,sy],[x+w*.66,yh]],loin,h*.014);T([[x+w*.37,(yh+sy)/2],[x+w*.55,(yh+sy)/2]],loin,.7);
 const hauban=(ex,ey)=>courbe(sx,sy,(sx+ex)/2,(sy+ey)/2+h*.012,ex,ey,ton('#20222c',.1),.55);
 hauban(g0+2,yh);hauban(x-h*.12,yh);hauban(g1-2,yh);hauban(x+w+h*.06,yh);
 /* échelle et cabine */
 for(let y=sol-h*.25;y>t+4;y-=3.4)T([[x+w*.14,y],[x+w*.14+3,y]],fond,.5);
}
/* ce qui bouge sur un portique : le chariot, ses deux câbles, le palonnier et parfois une boîte */
function manoeuvre(x,h,i,t){const w=h*.42,y=HZ-5-h*.68,cx=x-h*.2+(w+h*.3)*(.5+.5*Math.sin(t*(.11+i*.04)+i*2)),lev=.5+.5*Math.sin(t*.23+i*1.3),b=y+h*(.12+.24*lev),bal=Math.sin(t*1.1+i)*1.1*lev,c=ton('#14161e');
 R(cx-h*.035,y-h*.005,h*.07,h*.022,ton('#e0b040',.05));R(cx-h*.02,y+h*.017,h*.032,h*.026,ton('#d8d4c8',.15));R(cx-h*.015,y+h*.022,h*.02,h*.012,A.fen);
 T([[cx-h*.026,y+h*.02],[cx-h*.038+bal,b]],c,.55);T([[cx+h*.026,y+h*.02],[cx+h*.038+bal,b]],c,.55);
 R(cx-h*.052+bal,b,h*.104,h*.014,ton('#e0b040',.05));
 if(Math.sin(t*.115+i*1.3+1)>-.2){T([[cx-h*.045+bal,b+h*.014],[cx-h*.045+bal,b+h*.022]],c,.6);T([[cx+h*.045+bal,b+h*.014],[cx+h*.045+bal,b+h*.022]],c,.6);conteneur(cx-h*.055+bal,b+h*.022,h*.11,h*.05,ton(TEINTES[i?0:1]))}
}
/* le quai d'en face : hangars, piles de conteneurs, mur, défenses et réverbères */
function quai(){
 for(const[x,w,h]of[[2,62,20],[70,44,15],[322,66,23]]){const y=HZ-5-h;R(x,y,w,h,ton('#b8a48c',.1));P([[x-2,y],[x+w/2,y-8],[x+w+2,y]],ton('#8a4a38',.1));
  for(let i=x+4;i<x+w-5;i+=9){R(i,y+5,4,5,A.fen);R(i-1,y+13,6,h-13,ton('#3a3440'))}R(x,y,w,.8,'rgba(255,220,190,.3)')}
 let n=3;for(const[x,rangs]of[[118,[2,3,1,2]],[196,[1,2]],[256,[3,2,2,1,3]]])rangs.forEach((m,i)=>{for(let j=0;j<m;j++)conteneur(x+i*14,HZ-11-j*6.4,13.4,6,ton(TEINTES[(n+=3)%7],.06))});
 R(0,HZ-5,L,9,ton('#7a6e6a',.2));R(0,HZ-5,L,1,'rgba(255,225,195,.45)');R(0,HZ+2,L,2,'rgba(0,0,0,.4)');
 for(let x=8;x<L;x+=26){R(x,HZ-3,1.4,7,'rgba(0,0,0,.3)');g.strokeStyle='#0b0d14';g.lineWidth=1.4;g.beginPath();g.arc(x+13,HZ,2.2,0,7);g.stroke();R(x+5,HZ-6.6,2.4,2,ton('#20222c'))}
 for(let x=34;x<L;x+=72){T([[x,HZ-5],[x,HZ-22],[x+4,HZ-23]],ton('#20222c'),.8);lampe(x+4.4,HZ-22.4,1,'rgba(255,214,150,1)',9)}
}
function quaiProche(){
 const lum=moment==='jour',pierre=mel('#8a7a70',lum?'#3c5468':'#0c0e18',lum?.3:moment==='nuit'?.74:.55),bois=mel('#6a4a34',lum?'#2a3c4c':'#0a0b14',lum?.3:moment==='nuit'?.72:.56),lisere=lum?'rgba(255,255,255,.55)':moment==='nuit'?'rgba(150,180,255,.4)':'rgba(255,190,130,.65)';
 R(0,QY+10,166,H-QY,grad(QY+10,QY+170,['#0d0f18','#04060c']));
 /* les pieux, leurs cordages et la mousse au ras de l'eau */
 for(const x of[18,82,146]){R(x,QY+10,13,H,grad(QY,QY+160,[bois,'#05070c']));R(x,QY+10,2,120,'rgba(255,210,170,.09)');R(x+10,QY+10,3,H,'rgba(0,0,0,.45)');
  for(let y=QY+22;y<QY+34;y+=3.2)R(x-.8,y,14.6,2,mel('#b09468','#10101a',lum?.35:.62));
  for(let i=0;i<16;i++)rond(x+al(x+i)*13,QY+74+al(x+i+30)*26,1+al(i+x)*2.4,lum?'rgba(60,110,80,.55)':'rgba(30,70,55,.4)')}
 T([[30,QY+14],[82,QY+52]],bois,4);T([[94,QY+52],[146,QY+14]],bois,4);
 /* la margelle : des blocs de pierre */
 R(0,QY,176,11,grad(QY,QY+11,[pierre,mel(pierre,'#000000',.5)]));
 for(let x=14;x<176;x+=27){R(x,QY+1,1,10,'rgba(0,0,0,.45)');R(x+1,QY+1,.7,10,'rgba(255,255,255,.07)')}
 for(let i=0;i<90;i++)R(al(i)*172,QY+2+al(i+90)*8,1+al(i+7)*2,.7,al(i+3)>.5?'rgba(0,0,0,.25)':'rgba(255,240,220,.1)');
 R(0,QY,176,1.3,lisere);R(175,QY,1,11,lisere);R(0,QY+10.4,176,1.6,'rgba(0,0,0,.55)');
 /* le réverbère */
 const fer=mel('#2a3038','#05060a',lum?.1:.55);R(13,QY-92,3.4,92,fer);R(10,QY-7,9.4,7,fer);R(11.5,QY-52,6.4,2,fer);R(13.6,QY-92,.8,86,'rgba(255,200,150,.25)');
 T([[14.7,QY-90],[14.7,QY-100],[22,QY-104],[29,QY-100]],fer,2);P([[23,QY-100],[35,QY-100],[33,QY-97],[25,QY-97]],fer);P([[25,QY-97],[33,QY-97],[31.6,QY-86],[26.4,QY-86]],lum?'rgba(200,225,235,.5)':'#ffdc9a');R(26,QY-86,6,2,fer);
 /* la caisse et le seau */
 R(35,QY-19,27,19,bois);for(const y of[QY-19,QY-12.6,QY-6.2]){R(35,y,27,.8,lisere);R(35,y+5.4,27,1,'rgba(0,0,0,.45)')}R(37,QY-19,2.4,19,'rgba(0,0,0,.4)');R(58,QY-19,2.4,19,'rgba(0,0,0,.4)');
 const zinc=mel('#9aa6b0','#0c101a',lum?.15:.52);P([[94,QY-15],[111,QY-15],[108.5,QY],[96.5,QY]],zinc);R(93,QY-16.4,19,2,mel(zinc,'#ffffff',.22));R(97,QY-13,2,11,'rgba(255,255,255,.18)');g.strokeStyle=zinc;g.lineWidth=.9;g.beginPath();g.arc(102.5,QY-15,8.6,Math.PI,0);g.stroke();
 P([[99,QY-16],[104,QY-22],[103,QY-16]],'#c0705a');P([[105,QY-16],[109,QY-21],[109,QY-16]],'#7a9ab0');
 /* la bitte d'amarrage et son cordage */
 P([[68,QY],[70,QY-12],[82,QY-12],[84,QY]],fer);rond(76,QY-13,7.4,fer);R(69,QY-16,14,2.4,fer);R(71,QY-18,6,1.2,lisere);
 const corde=mel('#c4a878','#14121c',lum?.15:.5);for(const y of[QY-8,QY-5,QY-2.4]){g.strokeStyle=corde;g.lineWidth=2;g.beginPath();g.ellipse(76,y,8.6,2.2,0,0,Math.PI);g.stroke()}
 g.strokeStyle=corde;g.lineWidth=1.8;g.beginPath();g.moveTo(84,QY-4);g.bezierCurveTo(92,QY+3,88,QY+34,94,QY+60);g.stroke();
}
/* ce qui vit sur le quai : la flamme du réverbère et le chat qui attend sa part */
function vieQuai(t){
 const lum=moment==='jour',u=t-R_.chat,saut=u>=0&&u<.5?Math.sin(u*2*Math.PI)*9:0;
 if(R_.eteint){rond(29,QY-91,3,'#1a1c24')}
 else if(!lum){g.globalAlpha=.85+.15*Math.sin(t*7)*Math.sin(t*3.1);halo(29,QY-91,moment==='nuit'?78:52,'rgba(255,196,110,.42)');g.globalAlpha=1;rond(29,QY-91,2.2,'#fff4d6');
  g.save();g.translate(32,QY+1);g.scale(1,.16);halo(0,0,62,'rgba(255,196,110,.5)');g.restore()}
 const poil=mel('#d08a48','#14101c',lum?.05:moment==='nuit'?.62:.4),clair_=mel(poil,'#ffffff',.3),fonce_=mel(poil,'#000000',.35),x=48,y=QY-19-saut,q=Math.sin(t*(saut?14:1.4)),ov=(a,b,c,d,col,rot)=>{g.fillStyle=col;g.beginPath();g.ellipse(a,b,c,d,rot||0,0,7);g.fill()};
 g.strokeStyle=poil;g.lineWidth=3.2;g.lineCap='round';g.beginPath();g.moveTo(x-7,y-3);g.bezierCurveTo(x-16,y-1,x-18-q*2,y+6,x-13-q*4,y+11);g.stroke();
 ov(x-3,y-7,7.6,7.4,poil);ov(x+1,y-11,5,8,poil,.25);ov(x+3,y-9,2.6,5.6,clair_,.2);
 for(const dx of[2,6]){R(x+dx-1,y-8,2.4,8,poil);ov(x+dx+.6,y-.6,2,1.2,clair_)}
 const tx=x+4,ty=y-20+Math.sin(t*.7)*.3;ov(tx,ty,5.4,4.8,poil);P([[tx-4.6,ty-2],[tx-3.8,ty-8.4],[tx-.6,ty-4.2]],poil);P([[tx+1,ty-4.4],[tx+4.4,ty-8],[tx+5,ty-1.6]],poil);P([[tx-3.6,ty-3.4],[tx-3.4,ty-6.4],[tx-1.8,ty-4]],'#c98a8a');
 ov(tx+3,ty+1.8,2.8,2,clair_);if(Math.sin(t*.9)<.96){ov(tx+.4,ty-.8,.8,1.1,'#1a1206');ov(tx+3.8,ty-.8,.8,1.1,'#1a1206')}else T([[tx-.4,ty-.8],[tx+4.6,ty-.8]],fonce_,.5);
 rond(tx+4.4,ty+1,.6,'#8a4a48');for(const d of[-1,1])T([[tx+3.6,ty+1.8],[tx+10,ty+1+d*1.6]],'rgba(255,240,220,.5)',.3);
 for(let i=0;i<3;i++)T([[x-9+i*3,y-13+i*.3],[x-8+i*3,y-9]],fonce_,.9);
}
function peindre(){
 s=7;const[a,ax]=toile();g=ax;
 const k=HZ/430;
 SX=A.astre[0];const[,haut,ray,teinte]=A.astre,ay=HZ-haut*k;
 R(0,0,L,HZ,grad(0,HZ,A.ciel));
 if(moment==='nuit')for(let i=0;i<150;i++){g.globalAlpha=.2+al(i+3)*.7;rond(al(i)*L,al(i+40)*HZ*.8,al(i+80)>.93?1.2:.6,'#dfe8ff')}g.globalAlpha=1;
 halo(SX,ay,moment==='nuit'?110:230,A.lueur);rond(SX,ay,ray,teinte);
 const nuee=(x,y,w,h,c,a_)=>{g.save();g.translate(x,y);g.scale(w/h,1);const d=g.createRadialGradient(0,0,0,0,0,h);d.addColorStop(0,c);d.addColorStop(.45,c+'aa');d.addColorStop(1,c+'00');g.globalAlpha=a_;g.fillStyle=d;g.fillRect(-h,-h,2*h,2*h);g.restore()};
 for(let i=0;i<22;i++){const y=(50+r()*290)*k,x=r()*430-30,w=45+r()*130,h=5+r()*9,fort=moment==='jour'?.55:.4;
  for(let j=0;j<5;j++)nuee(x+(r()-.5)*w*1.3,y+(r()-.5)*h,w*(.35+r()*.5),h*(.5+r()*.6),A.nuage,fort*(.4+r()*.6));
  if(moment==='soir'||moment==='aube')nuee(x,y+h*.55,w*.7,h*.3,'#ffb47e',.35*(y/(340*k)));}
 let p=[[0,HZ]];for(let x=0;x<=L;x+=10)p.push([x,HZ-26-Math.sin(x/63)*11-Math.sin(x/23)*4]);p.push([L,HZ]);P(p,A.colline);
 if(lieu==='joliette'){
  for(let x=0;x<L;){const w=7+r()*14,h=7+r()*19;R(x,HZ-h,w,h,A.ville);for(let i=0;i<4;i++)if(r()>.6)R(x+2+r()*(w-4),HZ-h+2+r()*(h-4),1.2,1.6,A.fen);x+=w+1}
  for(const[x,h,c,i]of GRUES)grue(x,h,c,i);
  quai();
 }else{
  /* les falaises de calcaire */
  const falaise=(q,c,clair)=>{const pts=[q[0]];for(let i=1;i<q.length;i++){const[a,b]=q[i-1],[x,y]=q[i],n=5;for(let j=1;j<n;j++){const u=j/n;pts.push([a+(x-a)*u+(r()-.5)*5,Math.min(HZ,b+(y-b)*u+(r()-.5)*16)])}pts.push([x,y])}P(pts,c);for(let i=1;i<pts.length-1;i+=2){const[x,y]=pts[i];for(let j=0;j<2;j++){const u=x+(r()-.5)*34,v=y+r()*(HZ-y)*.8;T([[u,v],[u+(r()-.5)*7,v+12+r()*30]],clair,1+r())}}};
  falaise([[150,HZ],[196,HZ-70],[222,HZ-58],[250,HZ-96],[280,HZ-40],[305,HZ]],'#6b5560','rgba(255,190,140,.16)');
  falaise([[296,HZ],[318,HZ-130],[338,HZ-122],[352,HZ-200],[376,HZ-176],[L,HZ-215],[L,HZ]],'#2b2431','rgba(255,180,130,.14)');
  falaise([[0,HZ],[0,HZ-150],[24,HZ-168],[44,HZ-112],[70,HZ-126],[96,HZ-52],[138,HZ]],'#1a1826','rgba(255,180,130,.1)');
  for(let i=0;i<34;i++){const d=i%2,x=d?330+r()*60:r()*70,y=HZ-4-r()*40;g.fillStyle='#10131c';g.beginPath();g.ellipse(x,y,5+r()*9,4+r()*5,0,0,7);g.fill()}
 }
 R(0,HZ,L,H-HZ,grad(HZ,H,A.mer));
 grain(11,a,ax);fixe=a;
 const[b,bx]=toile();g=bx;
 quaiProche();
 devant=b;
}
function grain(n,c,x){const d=x.getImageData(0,0,c.width,c.height),q=d.data;let v=12345;for(let i=0;i<q.length;i+=4){v=(v*1103515245+12345)&0x7fffffff;const e=((v>>16)/32768-.5)*n;q[i]+=e;q[i+1]+=e;q[i+2]+=e}x.putImageData(d,0,0)}
function bateau(t){
 const x=(250+t*2.4)%640,y=HZ+15+Math.sin(t*.8)*.7,pente=Math.sin(t*.55)*.004,X=x-178;
 /* le reflet qui tremble, puis le sillage */
 for(let i=0;i<9;i++){g.globalAlpha=.4*(1-i/9);R(X+12+i*2+Math.sin(t*2+i)*2.4,y+4+i*2.1,150-i*9,1.3,ton('#10131f'))}g.globalAlpha=1;
 for(let i=0;i<22;i++){const u=(i*9+t*11)%190;g.globalAlpha=Math.max(0,.55*(1-u/190));R(X+10-u*.8+Math.sin(i*7)*3,y+2+Math.sin(t*3+i)*.8+(i%3)*1.6+u*.015,7+u*.05,.9,'#e8f0f6')}g.globalAlpha=1;
 g.save();g.translate(x-90,y);g.rotate(pente);g.translate(-(x-90),-y);
 const forme=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))};
 /* la coque */
 forme(`M ${X} ${y-15} L ${X+150} ${y-13} L ${X+160} ${y-19} L ${X+184} ${y-19} Q ${X+176} ${y-9} ${X+170} ${y-4} Q ${X+172} ${y} ${X+177} ${y+1} L ${X+166} ${y+3} L ${X+10} ${y+3} Q ${X+2} ${y-4} ${X} ${y-15} Z`,ton('#22385a'));
 forme(`M ${X+5} ${y-2} L ${X+168} ${y-2} Q ${X+170} ${y} ${X+177} ${y+1} L ${X+166} ${y+3} L ${X+10} ${y+3} Z`,ton('#a83a2c'));
 R(X+5,y-3,164,.8,'rgba(240,235,225,.55)');T([[X,y-15],[X+150,y-13],[X+160,y-19],[X+184,y-19]],'rgba(255,215,180,.55)',.8);
 for(let i=0;i<14;i++)rond(X+40+i*7.5,y-9,.55,i%4?'rgba(0,0,0,.5)':A.fen);
 rond(X+164,y-10,1.5,'rgba(0,0,0,.55)');T([[X+164,y-9],[X+164,y-5]],'rgba(0,0,0,.55)',.8);
 g.font='600 4.6px Oswald,sans-serif';g.fillStyle='rgba(240,235,225,.8)';g.textAlign='left';g.fillText('LA BONNE MÈRE',X+112,y-6.5);
 /* les piles de conteneurs */
 const PILES=[3,4,4,2,4,3,4,3,1];PILES.forEach((m,i)=>{for(let j=0;j<m;j++)conteneur(X+34+i*13,y-20.6-j*6.4,12.4,6.1,ton(TEINTES[Math.floor(al(i*11+j*5+2)*7)]))});
 for(let i=0;i<=9;i++)T([[X+33.6+i*13,y-14.5],[X+33.6+i*13,y-22]],ton('#20222c'),.6);
 /* le château : ponts, passerelle vitrée, cheminée, radar */
 R(X+8,y-30,22,16,ton('#e8e4da'));R(X+10,y-39,18,9,ton('#e8e4da',.05));R(X+6,y-44,26,5,ton('#dcd8ce'));
 for(let i=0;i<9;i++)R(X+8+i*2.6,y-42.6,1.8,2.2,sombreur()?'#ffd690':'#26384c');
 for(let j=0;j<3;j++){for(let i=0;i<4;i++)R(X+12+i*4.4,y-36.5+j*7,1.8,2,al(i+j*9)>.35?A.fen:'rgba(0,0,0,.4)');T([[X+7,y-31+j*7],[X+31,y-31+j*7]],'rgba(0,0,0,.3)',.6)}
 R(X+2,y-31,6,17,ton('#c0392b'));R(X+2,y-27,6,3,ton('#f0ece0'));R(X+2.5,y-33,5,2,'#0b0d14');
 T([[X+19,y-44],[X+19,y-58]],ton('#20222c'),.9);T([[X+14,y-52],[X+24,y-52]],ton('#20222c'),.6);
 const a=Math.cos(t*3)*5;T([[X+19-a,y-55],[X+19+a,y-55]],ton('#f0ece0'),1.1);
 if(Math.sin(t*2.4)>0)lampe(X+19,y-59,1,'rgba(255,106,80,1)',7);lampe(X+31,y-43,.8,'rgba(120,255,170,1)',5);
 T([[X+172,y-19],[X+172,y-32]],ton('#20222c'),.7);lampe(X+172,y-33,.9,'rgba(255,240,210,1)',6);
 T([[X+19,y-55],[X+172,y-32]],ton('#20222c',.2),.35);
 g.restore();
 /* la fumée et l'écume d'étrave */
 for(let i=0;i<9;i++){const u=((t*.22+i/9)%1);g.globalAlpha=.34*(1-u);rond(X+5-u*52+Math.sin(u*9+i)*3,y-34-u*26,1.6+u*8,moment==='jour'?'#e8eef4':'#8a7a86')}g.globalAlpha=1;
 for(let i=0;i<7;i++){const u=(t*2.2+i/7)%1;g.globalAlpha=.8*(1-u);rond(X+174-u*16,y+1.5-Math.sin(u*3.14)*3.2,.7+u,'#f0f6fa')}g.globalAlpha=1;
}
/* une mouette : deux ailes courbes à bout noir, qui bat puis plane */
function oiseau(x,y,e,t,n){const phase=t*(5.2+n%3*.6)+n*2.1,plane=Math.max(0,Math.sin(t*.45+n*1.7)),a=Math.sin(phase)*(1-plane*.85)+plane*.25,
 ly=-a*5.2,corps=moment==='jour'?'#f6f8fa':moment==='aube'?'#e8d4d8':moment==='soir'?'#2a2230':'#1c2438',bout=moment==='jour'?'#2a3440':'#0c0e16';
 g.save();g.translate(x,y+a*.9);g.scale(e,e);g.rotate(Math.sin(t*.6+n)*.08);
 for(const[sens,k]of[[-1,.82],[1,1]]){const ex=sens*11*k,ey=ly*k;g.fillStyle=sens<0?mel(corps,'#000000',.18):corps;g.beginPath();g.moveTo(sens*1,-.8);g.quadraticCurveTo(sens*5*k,ey*.9-3.2,ex,ey);g.quadraticCurveTo(sens*5.5*k,ey*.45-.4,sens*1,1.3);g.fill();
  g.fillStyle=bout;g.beginPath();g.moveTo(ex,ey);g.quadraticCurveTo(sens*8.6*k,ey*.9-1.7,sens*7.4*k,ey*.72-1.5);g.quadraticCurveTo(sens*8.4*k,ey*.72,ex,ey);g.fill()}
 g.fillStyle=corps;g.beginPath();g.ellipse(.4,.4,3.4,1.35,0,0,7);g.fill();rond(3.5,-.2,1.05,corps);T([[4.4,-.1],[5.8,.2]],'#e8a040',.6);P([[-2.6,0],[-5.6,-.5],[-5.2,1.4],[-2.4,1.2]],corps);
 g.restore()}
function oiseaux(t){if(moment==='nuit')return;
 const u=t-R_.mouettes,peur=u>=0&&u<5?Math.sin(u/5*Math.PI):0;
 for(const[v,dx,h,e,n]of[[11,40,.42,1,0],[9.4,190,.49,.72,1],[13,300,.37,.85,2],[7,110,.6,.5,3],[7,121,.617,.42,4],[7,97,.622,.4,5]]){
  oiseau((t*v+dx)%(L+80)-40+peur*(n%2?70:-70),HZ*h+Math.sin(t*.5+n*1.3)*7-peur*HZ*(.2+n*.03),e,peur?t*2.2:t,n)}}
/* le fil de pêche : fin, qui pend un peu, avec un éclat qui glisse dessus */
function fil(x0,y0,x1,y1,creux,cx,alerte,t){
 const mx=(x0+x1)/2+cx,my=(y0+y1)/2+creux,pt=u=>[(1-u)*(1-u)*x0+2*u*(1-u)*mx+u*u*x1,(1-u)*(1-u)*y0+2*u*(1-u)*my+u*u*y1],base=alerte?'255,110,90':'255,232,204';
 const d=g.createLinearGradient(x0,y0,x1,y1);d.addColorStop(0,'rgba('+base+',.95)');d.addColorStop(1,'rgba('+base+',.6)');
 courbe(x0+.5,y0+.6,mx+.5,my+.6,x1+.5,y1+.6,'rgba(0,0,0,.28)',.7);courbe(x0,y0,mx,my,x1,y1,d,.55);
 const u=(t*.45)%1.6;if(u<1){const[a,b]=pt(Math.max(0,u-.07)),[c,e]=pt(Math.min(1,u+.07));g.globalAlpha=Math.sin(u*3.14);T([[a,b],[c,e]],'#ffffff',.8);g.globalAlpha=1}
}
/* le bouchon, à moitié dans l'eau */
function bouchon(x,y,t){const p=Math.sin(t*2.6)*.12;g.save();g.translate(x,y);g.rotate(p);
 T([[0,-9],[0,-5]],'#e8e4da',.7);g.fillStyle='#e0483a';g.beginPath();g.ellipse(0,-2.6,2.7,3.2,0,Math.PI,0);g.fill();g.fillStyle='#f4f0e8';g.beginPath();g.ellipse(0,-2.6,2.7,2.6,0,0,Math.PI);g.fill();rond(-.9,-4,.7,'rgba(255,255,255,.75)');g.restore();
 for(let i=0;i<2;i++){const c=(t*9+i*13)%26;g.globalAlpha=.5*(1-c/26);g.strokeStyle=A.reflet;g.lineWidth=.6;g.beginPath();g.ellipse(x,y,3+c*.6,(3+c*.6)*.24,0,0,7);g.stroke()}g.globalAlpha=1}
function reflets(t){if(moment==='jour'||lieu!=='joliette')return;
 for(const[x,c,f]of[[34,'#ffd08a',1],[106,'#ffd08a',.7],[178,'#ffd08a',.8],[250,'#ffc070',.7],[334,'#ffd08a',1],[368,'#ffb060',.8],[SX,A.reflet,1.3]])
  for(let i=0;i<22;i++){const y=HZ+7+i*4.2,w=(2+i*.34)*f*(.6+.4*Math.sin(t*2.3+i*2+x));g.globalAlpha=.34*f*(1-i/22)*(.6+.4*Math.sin(t*3+i*1.3+x));R(x-w/2+Math.sin(t*1.6+i*.9+x)*(1+i*.16),y,Math.max(.4,w),1.2,c)}g.globalAlpha=1}
function mer(t){
 for(let i=0;i<430;i++){const u=al(i),y=HZ+2+u*u*(H-HZ),k=(y-HZ)/(H-HZ),refl=al(i+600)<.45,w=2+k*30*al(i+1200);
  const x=refl?SX+(al(i+1800)-.5)*(26+k*170)+Math.sin(t*1.4+i)*(2+k*8):((al(i+1800)*L+t*(2+k*12)*(i%2?1:-.6))%L+L)%L;
  g.globalAlpha=Math.max(0,(refl?.75*(1-k*.75):.16)*(.55+.45*Math.sin(t*2.1+i*1.7)));R(x-w/2,y+Math.sin(t*1.1+i)*.8,w,.8+k*1.4,refl?A.reflet:A.vague)}
 g.globalAlpha=1;
}
/* le pêcheur : voir pecheur.js. Ici, sa place, la lumière du moment et le bout de sa canne */
const OMBRE={aube:['#1a1830',.3],jour:['#0c2038',.1],soir:['#141020',.34],nuit:['#040814',.5]};
let perso=apparence(0);
function pecheur(t,plie,opt){
 const E=1.25,hx=140,hy=QY-8,tip=[hx+(124-plie*.45)*E,hy+(-94+plie)*E],[fonce,f]=OMBRE[moment];
 if(!perso)return tip;
 Pecheur.dessine(g,{perso,t,plie,canne:opt&&opt.canne||0,mouline:opt&&opt.mouline,fonce,f,reflet:A.reflet,hx,hy,E,tip});
 return tip;
}
window.Scene={L,
 moi(av){perso=av===null?null:apparence(av)},   /* null : personne, tant qu’on ne sait pas qui c’est */
 moment_:()=>moment,
 actualiser(){if(regler()&&fixe)peindre()},
 taille(h,d,q){regler();H=h;D=d;q=q||.655;HZ=Math.round(H*(q-.14));QY=Math.round(H*q);peindre()},   /* q : hauteur du quai, pour le laisser visible au-dessus d’un formulaire */
 lieu(l){lieu=l;peindre()},
 get H(){return H},get HZ(){return HZ},get QY(){return QY},
 /* plan : 'fond' puis pecheur puis 'premier' */
 fond(ctx,t){g=ctx;g.drawImage(fixe,0,0,L,H);
  if(lieu==='joliette'){for(const[x,h,,i]of GRUES){manoeuvre(x,h,i,t);if(Math.sin(t*1.8+i*3)>.3)lampe(x+h*.189,HZ-5-h-2,1.1,'rgba(255,106,80,1)',8)}}
  mer(t);reflets(t);if(lieu==='joliette')bateau(t);oiseaux(t)},
 toucher,reactions(ctx,t){g=ctx;reactions(t)},
 fil(ctx,...a){g=ctx;fil(...a)},bouchon(ctx,x,y,t){g=ctx;bouchon(x,y,t)},
 pecheur(ctx,t,plie,opt){g=ctx;g.drawImage(devant,0,0,L,H);vieQuai(t);return pecheur(t,plie,opt)},
 /* le bas s'assombrit pour le texte du menu */
 voile(ctx){g=ctx;R(0,QY,L,H-QY,grad(QY,H,['rgba(0,0,0,0)','rgba(3,6,12,.9)','rgba(3,6,12,.95)']))}
};
})();
