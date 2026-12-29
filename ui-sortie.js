/* La Grande Sortie : l'interface (même langage que la Rade) */
(()=>{
const SVG={"voile": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" width=\"256\" height=\"256\"><defs><linearGradient id=\"or\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#fff1c4\"/><stop offset=\".5\" stop-color=\"#eec266\"/><stop offset=\"1\" stop-color=\"#b9822f\"/></linearGradient></defs><path d=\"M31 6v38\" stroke=\"#b9793f\" stroke-width=\"2.600\" stroke-linecap=\"round\"/><path d=\"M10 12C30 18 46 30 54 42L16 40C16 30 14 20 10 12Z\" fill=\"#fff6e2\"/><path d=\"M10 12 54 42\" stroke=\"url(#or)\" stroke-width=\"2.400\" stroke-linecap=\"round\"/><path d=\"M31 6l10 3-10 3z\" fill=\"#e05a3c\"/><path d=\"M7 44c14 4 36 4 50 0-3 8-10 12-18 12H24c-9 0-15-4-17-12Z\" fill=\"#f4eee0\"/><path d=\"M11 50c12 3 30 3 42 0-4 4-8 6-14 6H24c-6 0-10-2-13-6Z\" fill=\"#c4452f\"/><path d=\"M8 45c14 4 34 4 48 0\" fill=\"none\" stroke=\"url(#or)\" stroke-width=\"1.600\"/></svg>", "poisson": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 64 64\" width=\"256\" height=\"256\"><defs><linearGradient id=\"or\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"64\" gradientUnits=\"userSpaceOnUse\"><stop offset=\"0\" stop-color=\"#fff1c4\"/><stop offset=\".5\" stop-color=\"#eec266\"/><stop offset=\"1\" stop-color=\"#b9822f\"/></linearGradient></defs><path d=\"M44 32 59 18c-2 10-2 18 0 28Z\" fill=\"#35a7b8\"/><path d=\"M5 32C13 16 34 13 48 32 34 51 13 48 5 32Z\" fill=\"#35a7b8\"/><path d=\"M6 33c10 12 28 14 40 1-12 4-28 4-40-1Z\" fill=\"#e6f4ee\"/><path d=\"M22 19c5-8 14-8 19 0Z\" fill=\"#e05a3c\"/><path d=\"M19 22c5 6 5 14 0 20\" fill=\"none\" stroke=\"url(#or)\" stroke-width=\"1.600\"/><circle cx=\"13\" cy=\"29\" r=\"3\" fill=\"#fff8e8\"/><circle cx=\"12.500\" cy=\"29\" r=\"1.600\" fill=\"#10183a\"/><path d=\"M27 29q4 3 0 6M34 27q4 4 0 9\" fill=\"none\" stroke=\"#e6f4ee\" stroke-width=\"1.400\" stroke-linecap=\"round\"/></svg>"};
const icones={};for(const n in SVG){icones[n]=new Image();icones[n].src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(SVG[n])}
const rond=(x,y,r,f,st,l)=>{g.beginPath();g.arc(x,y,r,0,TAU);if(f){g.fillStyle=f;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=l||1;g.stroke()}};
const or=(y0,y1)=>{const d=g.createLinearGradient(0,y0,0,y1);d.addColorStop(0,'#fff1c4');d.addColorStop(.5,'#eec266');d.addColorStop(1,'#b9822f');return d};
function medaillon(x,y,r,dedans){
 g.save();g.shadowColor='rgba(0,0,10,.55)';g.shadowBlur=16;g.shadowOffsetY=7;rond(x,y,r+3,'rgba(14,17,46,.75)');g.restore();
 const d=g.createRadialGradient(x,y-r*.6,0,x,y-r*.6,r*1.75);d.addColorStop(0,'#4a63ad');d.addColorStop(.6,'#1a2457');d.addColorStop(1,'#0d1238');rond(x,y,r,d);
 if(dedans){g.save();g.beginPath();g.arc(x,y,r-2,0,TAU);g.clip();dedans();g.restore()}
 rond(x,y,r-1,null,or(y-r,y+r),2.2);g.strokeStyle='rgba(255,255,255,.28)';g.lineWidth=1.2;g.beginPath();g.arc(x,y,r-3.5,Math.PI*1.15,Math.PI*1.85);g.stroke()}
const ecrit=(t,x,y,f,c,al_,esp)=>{g.save();g.font=f;g.textAlign=al_||'center';if(esp)g.letterSpacing=esp+'px';g.shadowColor='rgba(3,6,24,.85)';g.shadowBlur=9;g.shadowOffsetY=2;g.fillStyle=c;g.fillText(t,x+(esp&&al_!=='left'&&al_!=='right'?esp/2:0),y);g.restore()};
const espace=(t,x,y,f,c,e)=>{g.font=f;const l=[...t],w=l.map(q=>g.measureText(q).width),tot=w.reduce((a,b)=>a+b)+e*(l.length-1);let p=x-tot/2;for(let i=0;i<l.length;i++){ecrit(l[i],p,y,f,c,'left');p+=w[i]+e}return tot};
const action=(t,y,taille,e)=>{const w=espace(t,195,y,'600 '+taille+'px EBG','#fff8e8',e)/2+16;filet(24,195-w,y-8);filet(366,195+w,y-8)};
const voileur=()=>{const b=G.b;if(b.rech>0)return;b.dash=1.6;b.rech=6;const v=Math.max(b.v,330);b.vx=Math.sin(b.a)*v;b.vy=-Math.cos(b.a)*v;vibre(30);gerbe(b.x,b.y,20);plouf(.25)};
const voile_haut=(h)=>{const d=g.createLinearGradient(0,0,0,h);d.addColorStop(0,'rgba(11,15,48,.94)');d.addColorStop(.55,'rgba(20,24,66,.55)');d.addColorStop(1,'rgba(20,24,66,0)');g.fillStyle=d;g.fillRect(-LX(),0,cv.width/K,h)};
const filet=(x0,x1,y)=>{const d=g.createLinearGradient(x0,0,x1,0);d.addColorStop(0,'rgba(241,210,146,0)');d.addColorStop(1,'rgba(241,210,146,.95)');g.fillStyle=d;g.fillRect(Math.min(x0,x1),y,Math.abs(x1-x0),1.2)};
function rose(x,y,r){const b=G.b,e=(r-6)/900;medaillon(x,y,r,()=>{
  g.save();g.translate(x,y);for(let i=0;i<8;i++){const L=i%2?r*.48:r*.82;g.rotate(i?TAU/8:0);g.fillStyle='rgba(241,210,146,.17)';g.beginPath();g.moveTo(0,-L);g.lineTo(r*.09,0);g.lineTo(0,0);g.fill();g.fillStyle='rgba(241,210,146,.07)';g.beginPath();g.moveTo(0,-L);g.lineTo(-r*.09,0);g.lineTo(0,0);g.fill()}g.restore();
  const ry=y+(RIVE-40-b.y)*e;if(ry>y-r){g.fillStyle='#8c5f3c';g.fillRect(x-r,y-r,2*r,ry-y+r)}
  for(const o of G.iles){if(!o.roc)rond(x+(o.x-b.x)*e,y+(o.y-b.y)*e,Math.max(1.8,o.r*e),'#cdb98f')}
  for(const o of G.bancs)if(o.n>0){const px=x+(o.x-b.x)*e,py=y+(o.y-b.y)*e;rond(px,py,2.4,['#8fe8ff','#7dffb0','#ff9ad2'][o.z]);rond(px,py,4.5,null,'rgba(143,232,255,.45)')}});
 const a=Math.atan2(PORT.y-b.y,PORT.x-b.x),d=Math.min(r-2,Math.hypot(PORT.x-b.x,PORT.y-b.y)*e);rond(x+Math.cos(a)*d,y+Math.sin(a)*d,4,'#ffd45e','#1a1030',1.5);
 g.save();g.translate(x,y);g.rotate(b.a);g.fillStyle='#fff8e8';g.beginPath();g.moveTo(0,-8);g.lineTo(5,6);g.lineTo(0,3);g.lineTo(-5,6);g.fill();g.restore()}
function hudRade(T){
 const b=G.b,o=bancProche(),W0=-LX(),W1=cv.width/K;
 let d=g.createLinearGradient(0,0,0,170);d.addColorStop(0,'rgba(11,15,48,.94)');d.addColorStop(.55,'rgba(20,24,66,.55)');d.addColorStop(1,'rgba(20,24,66,0)');g.fillStyle=d;g.fillRect(W0,0,W1,170);
 d=g.createLinearGradient(0,H-270,0,H);d.addColorStop(0,'rgba(20,20,62,0)');d.addColorStop(.5,'rgba(18,18,56,.72)');d.addColorStop(1,'rgba(6,8,28,.98)');g.fillStyle=d;g.fillRect(W0,H-270,W1,270);
 /* le haut, comme à la Rade */
 medaillon(36,38,20);g.strokeStyle=or(28,48);g.lineWidth=3;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(40,30);g.lineTo(31,38);g.lineTo(40,46);g.stroke();boutons.push({x:12,y:14,w:48,h:48,f:()=>{ecran='titre';joy=null}});
 ecrit(valeur()+' €',370,44,'600 24px EBG','#fff8e8','right');
 const zone=ZONES[o?o.z:(b.y<2000?0:b.y<3800?1:2)].nom;g.font='600 24px EBG';const place=2*(195-Math.max(66,g.measureText(valeur()+' €').width+40));let tz=32;g.font=tz+'px PF';while(tz>17&&g.measureText(zone).width>place){tz--;g.font=tz+'px PF'}ecrit(zone,195,48,tz+'px PF','#fff5e2');
 ecrit('Grande Sortie',180,70,'italic 400 15px EBG','#ffdcae');const lw=g.measureText('Grande Sortie').width;
 g.fillStyle='#c4401d';g.beginPath();g.roundRect(228,59,36,15,7.5);g.fill();g.strokeStyle='#ffe0a8';g.lineWidth=.8;g.stroke();ecrit('bêta',246,70,'600 11px EBG','#fff');
 /* l'action, comme « PÊCHER » */
 const ya=H-148;
 if(o){const plein=G.cale.length>=8;action(plein?'RENTRER':'MOUILLER',ya,23,9);
   ecrit(plein?'ta cale est pleine':'un banc frétille sous la coque',195,ya+21,'italic 400 14px EBG','#ffdcae');if(!plein)boutons.push({x:20,y:ya-34,w:350,h:62,f:()=>commencerPeche(o)})}
 if(G.msgT>0){g.globalAlpha=borne(G.msgT,0,1);const ym=o?ya-40:ya+4;ecrit(G.msg,195,ym,'italic 400 17px EBG','#fff5dc');g.globalAlpha=1}
 /* la flèche vers le port (cale pleine) ou le banc le plus proche */
 let c=G.cale.length>=8?PORT:null;if(!c){let m=1e9;for(const q of G.bancs)if(q.n>0){const l=Math.hypot(q.x-b.x,q.y-b.y);if(l<m){m=l;c=q}}}
 if(c){const sx=c.x-G.cx,sy=c.y-G.cy;if(sx<-20||sx>410||sy<0||sy>H){const a=Math.atan2(sy-H/2,sx-195),x=borne(195+Math.cos(a)*400,34,356),yf=borne(H/2+Math.sin(a)*600,120,H-235);
   medaillon(x,yf,18);g.save();g.translate(x,yf);g.rotate(a);g.fillStyle=c===PORT?'#ffd45e':'#bfefff';g.beginPath();g.moveTo(11,0);g.lineTo(-6,-7);g.lineTo(-2,0);g.lineTo(-6,7);g.fill();g.restore();ecrit(c===PORT?'Port':Math.round(Math.hypot(c.x-b.x,c.y-b.y)/10)+' m',x,yf+36,'600 13px EBG','#fff')}}
 /* les trois médaillons */
 const y=H-70;
 rose(70,y,33);ecrit('Carte',70,y+52,'600 14px EBG','#ffe9bd','center',.6);
 if(b.dash>0){const h=g.createRadialGradient(195,y-6,20,195,y-6,70);h.addColorStop(0,'rgba(255,214,120,.55)');h.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=h;g.fillRect(125,y-76,140,140)}
 medaillon(195,y-10,44,()=>g.drawImage(icones.voile,195-33,y-43,66,66));
 if(b.rech>0){g.strokeStyle='#ffe089';g.lineWidth=3;g.beginPath();g.arc(195,y-10,49,-Math.PI/2,-Math.PI/2+TAU*(1-b.rech/6));g.stroke()}
 ecrit('Coup de voile',195,y+52,'600 14px EBG','#ffe9bd','center',.6);
 boutons.push({x:148,y:y-58,w:94,h:96,f:voileur});
 medaillon(320,y,33,()=>g.drawImage(icones.poisson,320-23,y-23,46,46));
 for(let i=0;i<8;i++){const a=-Math.PI/2+i*TAU/8;g.strokeStyle=i<G.cale.length?'#8ff0ff':'rgba(241,210,146,.22)';g.lineWidth=4;g.beginPath();g.arc(320,y,39,a+.07,a+TAU/8-.07);g.stroke()}
 ecrit('Cale '+G.cale.length+'/8',320,y+52,'600 14px EBG','#ffe9bd','center',.6);
 if(joy){rond(joy.x0,joy.y0,54,'rgba(255,255,255,.1)','rgba(241,210,146,.65)',1.5);rond(joy.x,joy.y,22,or(joy.y-22,joy.y+22))}
}
/* le haut de l'écran pendant la pêche */
function hautPeche(){voile_haut(120);
 ecrit(valeur()+' €',370,44,'600 24px EBG','#fff8e8','right');ecrit('Cale '+G.cale.length+'/8',20,42,'600 17px EBG','#ffe9bd','left');
 if(G.serie>1)ecrit('Série ×'+G.serie,195,44,'24px PF','#fff5e2')}
function lever(f){const d=g.createLinearGradient(0,H-92,0,H);d.addColorStop(0,'rgba(6,8,28,0)');d.addColorStop(.6,'rgba(6,8,28,.85)');g.fillStyle=d;g.fillRect(-LX(),H-92,cv.width/K,92);action('LEVER L’ANCRE',H-34,17,5);boutons.push({x:60,y:H-66,w:270,h:52,f})}
window.UIMer={mer:hudRade,haut:hautPeche,lever};
})();
