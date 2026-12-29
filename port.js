/* Le port de La Grande Sortie : façades de rade, toits de tuiles, môles et fanaux.
   Peint une seule fois (textures, ombres douces), puis posé ; seules les lumières bougent. Ne sert qu'à sortie.js. */
window.Port=(()=>{
const X0=-340,Y0=-150,W=680,HT=340,TAU=Math.PI*2; /* repère : (0,0) = le port */
let cuit=null,nuit=null,echelle=0;
let graine=7;const h=()=>(graine=(graine*16807)%2147483647)/2147483647,U=(a,b)=>a+h()*(b-a),un=l=>l[h()*l.length|0];
const toile=s=>{const c=document.createElement('canvas');c.width=W*s;c.height=HT*s;const q=c.getContext('2d');q.setTransform(s,0,0,s,-X0*s,-Y0*s);return[c,q]};
const deg=(q,x0,y0,x1,y1,...c)=>{const d=q.createLinearGradient(x0,y0,x1,y1);c.forEach((k,i)=>d.addColorStop(i/(c.length-1),k));return d};
const bloc=(q,x,y,w,ht,f)=>{q.fillStyle=f;q.fillRect(x,y,w,ht)};
const matiere=(q,nom,x,y,w,ht,force,k)=>{q.save();q.beginPath();q.rect(x,y,w,ht);q.clip();Pbr.poser(q,nom,x,y,w,ht,force,k);q.restore()};
/* une ombre floue portée vers le bas à droite (le soleil vient du haut à gauche) */
const ombre=(q,s,f,dx,dy,flou,a)=>{q.save();q.shadowColor=`rgba(20,14,30,${a})`;q.shadowOffsetX=dx*s;q.shadowOffsetY=dy*s;q.shadowBlur=flou*s;f();q.restore()};

function pierre(q,s,x,y,w,ht){
 ombre(q,s,()=>bloc(q,x,y,w,ht,'#c9b99a'),7,9,12,.5);
 /* les dalles, chacune d'un ton */
 for(let j=0,yy=y;yy<y+ht;j++,yy+=13)for(let xx=x-(j%2)*11;xx<x+w;xx+=22){const a=Math.max(x,xx),b=Math.min(x+w,xx+21.3);if(b<=a)continue;
  bloc(q,a,yy,b-a,Math.min(12.3,y+ht-yy),un(['#d6c7a8','#cdbd9d','#dccfb2','#c6b494']));bloc(q,a,yy,b-a,.8,'rgba(255,250,232,.6)')}
 matiere(q,'roche',x,y,w,ht,.45,.35);
 bloc(q,x,y,w,3.5,deg(q,0,y,0,y+3.5,'#f3e8cd','#b9a682'));bloc(q,x,y+3.5,w,2,'rgba(60,45,35,.35)')}

function fenetre(q,s,n,x,y,w,ht,volet){
 bloc(q,x-1.6,y-1.6,w+3.2,ht+3.2,'#f6eeda');                       /* l'encadrement */
 bloc(q,x,y,w,ht,deg(q,x,y,x+w,y+ht,'#9fc4dc','#2b4a66','#16283c'));   /* la vitre renvoie le ciel */
 q.save();q.beginPath();q.rect(x,y,w,ht);q.clip();q.fillStyle='rgba(255,255,255,.35)';q.beginPath();q.moveTo(x,y+ht*.55);q.lineTo(x+w*.7,y);q.lineTo(x+w,y);q.lineTo(x,y+ht*.85);q.fill();
 bloc(q,x,y,w,2,'rgba(10,16,30,.5)');bloc(q,x,y,1.6,ht,'rgba(10,16,30,.4)');q.restore();
 bloc(q,x+w/2-.4,y,.8,ht,'#e9e2d0');bloc(q,x,y+ht*.42,w,.7,'#e9e2d0');
 ombre(q,s,()=>bloc(q,x-2.4,y+ht+1.4,w+4.8,2,'#efe4c8'),1,2,2,.45); /* l'appui */
 if(volet){const ferme=h()<.2,v=(vx,vw)=>{ombre(q,s,()=>bloc(q,vx,y-.5,vw,ht+1,volet),1.5,1.5,2,.4);for(let yy=y+1.2;yy<y+ht;yy+=2.2){bloc(q,vx+.7,yy,vw-1.4,.7,'rgba(0,0,0,.28)');bloc(q,vx+.7,yy+.7,vw-1.4,.5,'rgba(255,255,255,.25)')}};
  if(ferme){v(x,w/2-.3);v(x+w/2+.3,w/2-.3)}else{v(x-w*.46-1.4,w*.46);v(x+w+1.4,w*.46)}}
 if(h()<.5){n.fillStyle=un(['#ffd98a','#ffc46a','#ffe6ad']);n.fillRect(x,y,w,ht);n.fillStyle='rgba(120,60,20,.55)';n.fillRect(x+w/2-.4,y,.8,ht)}}

function maison(q,n,s,x,base,w,etages,teinte,volet){
 const rdc=23,et=19,ht=rdc+etages*et+5,y=base-ht;
 ombre(q,s,()=>bloc(q,x,y,w,ht,teinte),9,6,14,.55);
 /* l'enduit : grain, lumière qui glisse, coulures sous la corniche */
 bloc(q,x,y,w,ht,deg(q,x,y,x+w,y+ht,'rgba(255,240,205,.34)','rgba(255,240,205,0)','rgba(40,24,50,.24)'));
 matiere(q,'sable',x,y,w,ht,.5,.45);matiere(q,'roche',x,y,w,ht,.14,.7);
 for(let i=0;i<5;i++)bloc(q,x+U(2,w-4),y+4,U(1,2.4),U(10,34),'rgba(90,60,50,.08)');
 bloc(q,x,y,1.4,ht,'rgba(255,246,222,.55)');bloc(q,x+w-2,y,2,ht,'rgba(40,24,40,.3)');
 const nb=w>52?3:2,fw=nb===3?8.6:10,pas=w/nb;
 for(let e=0;e<etages;e++){const fy=y+9+e*et;for(let i=0;i<nb;i++)fenetre(q,s,n,x+pas*(i+.5)-fw/2,fy,fw,12,nb===3&&fw*2>pas-3?null:volet);
  if(e===etages-1&&h()<.75){const by=fy+13.5;ombre(q,s,()=>bloc(q,x+3,by,w-6,2.6,'#d9ccb0'),3,5,4,.5);q.strokeStyle='#26303c';q.lineWidth=.8;q.beginPath();q.moveTo(x+4,by-7);q.lineTo(x+w-4,by-7);for(let bx=x+4;bx<=x+w-4;bx+=3){q.moveTo(bx,by-7);q.lineTo(bx,by)}q.stroke();
   for(let i=0;i<3;i++){const px=x+U(8,w-8);bloc(q,px-2,by-3,4,3,'#a85638');q.fillStyle=un(['#3f7040','#57894a']);q.beginPath();q.arc(px,by-4.5,3,0,TAU);q.fill();q.fillStyle='#d9534a';q.fillRect(px-1,by-6,1.5,1.5)}}}
 /* le rez-de-chaussée : porte vernie, vitrine et store de toile */
 const ry=base-rdc;bloc(q,x,ry,w,rdc,'rgba(60,44,40,.18)');bloc(q,x,ry,w,1.6,'#f2e8ce');
 const px=x+4;bloc(q,px-1.4,ry+5.6,12.8,rdc-5.6,'#f6eeda');bloc(q,px,ry+7,10,rdc-7,un(['#5a3220','#1f4b5e','#6a2a24','#2e5a3c']));matiere(q,'bois',px,ry+7,10,rdc-7,.6,.2);
 bloc(q,px+1,ry+7,2,rdc-7,'rgba(255,255,255,.28)');bloc(q,px+7.4,ry+14,1.4,1.4,'#f1c65a');
 const vx=x+19,vw=w-23;bloc(q,vx,ry+8,vw,rdc-9,deg(q,vx,ry,vx+vw,base,'#8db4cc','#1e3448'));bloc(q,vx+vw/2-.5,ry+8,1,rdc-9,'#3a2c24');
 n.fillStyle='#ffca74';n.fillRect(vx,ry+8,vw,rdc-9);
 const c=un(['#b8402f','#1f5a78','#2f6b48','#d8942f']);
 ombre(q,s,()=>{q.fillStyle=c;q.beginPath();q.moveTo(vx-1,ry+4);q.lineTo(vx+vw+1,ry+4);q.lineTo(vx+vw+3,ry+10);q.lineTo(vx-3,ry+10);q.fill()},3,5,5,.5);
 for(let a=vx;a<vx+vw;a+=8)bloc(q,a,ry+4,4,6,'rgba(255,244,220,.75)');
 for(let a=vx-1;a<vx+vw+1;a+=4.4){q.fillStyle=c;q.beginPath();q.arc(a+1,ry+10,2.2,0,Math.PI);q.fill()}
 matiere(q,'toile',vx-3,ry+4,vw+6,9,.45,.25);
 /* la corniche et le toit de tuiles canal */
 ombre(q,s,()=>bloc(q,x-2.5,y-1,w+5,4,'#f1e6cc'),2,4,4,.45);
 const toit=14,tuiles=()=>{q.beginPath();q.moveTo(x-4,y);q.lineTo(x+4,y-toit);q.lineTo(x+w-4,y-toit);q.lineTo(x+w+4,y);q.closePath()};
 const chx=x+U(8,w-16);ombre(q,s,()=>bloc(q,chx,y-toit-7,7,11,'#c98a62'),3,2,3,.5);bloc(q,chx-1,y-toit-9,9,2.5,'#8a4a32');
 q.fillStyle='#b5563a';tuiles();q.fill();q.save();tuiles();q.clip();
 for(let j=0;j<4;j++)for(let a=x-6+(j%2)*2.5;a<x+w+6;a+=5){const ty=y-toit+j*3.6;q.fillStyle=un(['#c4633f','#ad4d33','#d0764c','#9c442f']);q.beginPath();q.ellipse(a+2.5,ty+2,2.5,3.4,0,0,TAU);q.fill();bloc(q,a+1,ty,1,3.5,'rgba(255,205,160,.5)')}
 Pbr.poser(q,'roche',x-6,y-toit-2,w+12,toit+4,.35,.4);bloc(q,x-6,y-toit,w+12,toit,deg(q,x,y-toit,x+w,y,'rgba(255,220,170,.25)','rgba(30,10,30,.3)'));q.restore();
 bloc(q,x+3,y-toit-1.6,w-6,2.4,'#8c3d2a')}

function platane(q,s,x,y){ombre(q,s,()=>bloc(q,x-1.6,y-14,3.2,14,'#8a7358'),6,3,5,.45);
 for(const[dx,dy,r,c]of[[0,-22,13,'#2c5234'],[-8,-17,9,'#335c3a'],[9,-18,9,'#3b6a40'],[-3,-26,9,'#4f8148'],[-6,-29,5,'#76a356']]){ombre(q,s,()=>{q.fillStyle=c;q.beginPath();for(let i=0;i<=14;i++){const a=i/14*TAU,d=r*U(.82,1.12);q.lineTo(x+dx+Math.cos(a)*d,y+dy+Math.sin(a)*d*.85)}q.fill()},4,5,6,.3)}}

/* un fanal : tour de pierre claire qui s'affine, bague de couleur, lanterne vitrée et coupole */
function fanal(q,s,x,y,c){
 const tour=()=>{q.beginPath();q.moveTo(x-12,y);q.lineTo(x-8,y-46);q.lineTo(x+8,y-46);q.lineTo(x+12,y);q.ellipse(x,y,12,4.5,0,0,Math.PI);q.closePath()};
 ombre(q,s,()=>{q.fillStyle='#e9dfc6';tour();q.fill()},14,8,12,.45);
 q.save();tour();q.clip();bloc(q,x-13,y-46,26,52,deg(q,x-12,0,x+12,0,'#cfc2a4','#fff8e6','#e9dfc6','#8d8070'));
 bloc(q,x-13,y-31,26,11,c);bloc(q,x-13,y-31,26,11,deg(q,x-12,0,x+12,0,'rgba(0,0,0,.2)','rgba(255,255,255,.35)','rgba(0,0,0,0)','rgba(0,0,0,.35)'));
 Pbr.poser(q,'roche',x-13,y-46,26,52,.3,.3);bloc(q,x-6,y-46,2.2,52,'rgba(255,255,255,.3)');q.restore();
 bloc(q,x-3,y-11,6,9,'#4a2c1e');
 ombre(q,s,()=>bloc(q,x-11,y-49,22,3.5,'#f4ecd6'),2,3,3,.4);
 bloc(q,x-6.5,y-60,13,11,deg(q,x-6,y-60,x+6,y-49,'#fff6cf','#f2b63e'));for(const a of[-6.5,-2.2,2.2,5.7])bloc(q,x+a,y-60,.9,11,'#2a3340');
 q.strokeStyle='#2a3340';q.lineWidth=.8;q.beginPath();q.moveTo(x-11,y-54);q.lineTo(x+11,y-54);for(let a=-11;a<=11;a+=4.4){q.moveTo(x+a,y-54);q.lineTo(x+a,y-49)}q.stroke();
 q.fillStyle=deg(q,x-9,0,x+9,0,'#3a2a2a',c,'#2a1c22');q.beginPath();q.moveTo(x-9,y-60);q.quadraticCurveTo(x-6,y-70,x,y-70);q.quadraticCurveTo(x+6,y-70,x+9,y-60);q.fill();
 bloc(q,x-.6,y-76,1.2,7,'#2a3340');q.fillStyle='#f1c65a';q.beginPath();q.arc(x,y-76,1.8,0,TAU);q.fill()}

function cuire(s){
 graine=7;echelle=s;const[c,q]=toile(s),[cn,n]=toile(s);
 pierre(q,s,-300,55,600,200);pierre(q,s,-202,-70,50,125);pierre(q,s,152,-70,50,125);
 /* bittes d'amarrage et anneaux sur le bord du quai */
 for(let x=-130;x<=130;x+=52){ombre(q,s,()=>{q.fillStyle='#2c3440';q.beginPath();q.ellipse(x,61,3.6,2.6,0,0,TAU);q.fill()},3,3,3,.5);bloc(q,x-1.4,56.5,2.8,4.5,'#39424f');bloc(q,x-1,57,1,3,'rgba(255,255,255,.4)')}
 const tons=['#d9855a','#e9bd68','#c45f4a','#efdcae','#d99a7c','#b9c4b0','#e3a94f'],volets=['#2f6d78','#3f6b45','#31507a','#8a3b32','#5e7f8c'];
 for(let x=-312,i=0;x<300;i++){const w=Math.round(U(42,62));if(i%4===3&&Math.abs(x)>60){platane(q,s,x+14,172);x+=28;continue}
  maison(q,n,s,x,176+U(-2,3),w,h()<.45?3:2,tons[(i*3+1)%tons.length],volets[(i*2)%volets.length]);x+=w+2}
 /* le trottoir au pied des maisons */
 pierre(q,s,-320,177,640,13);
 fanal(q,s,-177,-52,'#c0392b');fanal(q,s,177,-52,'#2e7d4f');
 cuit=c;nuit=cn}

function dessine(g,px,py,T,soir,K){
 const s=Math.max(1,Math.min(3,K));if(!cuit||Math.abs(s-echelle)>.4)cuire(s);
 g.imageSmoothingQuality='high';g.drawImage(cuit,px+X0,py+Y0,W,HT);
 if(soir>0){g.save();g.globalAlpha=soir*.9;g.globalCompositeOperation='screen';g.drawImage(nuit,px+X0,py+Y0,W,HT);g.restore()}
 /* les fanaux : un halo et un faisceau qui tourne */
 g.save();g.globalCompositeOperation='screen';
 for(const[dx,c]of[[-177,'255,120,90'],[177,'130,255,170']]){const x=px+dx,y=py-106,bat=.65+.35*Math.sin(T*2.4+dx),a=T*.9+dx;
  const r=g.createRadialGradient(x,y,0,x,y,46);r.addColorStop(0,`rgba(255,232,160,${(.45+soir*.4)*bat})`);r.addColorStop(.4,`rgba(${c},${.18*bat})`);r.addColorStop(1,'rgba(255,230,150,0)');g.fillStyle=r;g.fillRect(x-46,y-46,92,92);
  const L=90+soir*80,f=g.createLinearGradient(x,y,x+Math.cos(a)*L,y+Math.sin(a)*L*.5);f.addColorStop(0,`rgba(255,236,170,${.22+soir*.3})`);f.addColorStop(1,'rgba(255,236,170,0)');g.fillStyle=f;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a-.17)*L,y+Math.sin(a-.17)*L*.5);g.lineTo(x+Math.cos(a+.17)*L,y+Math.sin(a+.17)*L*.5);g.fill()}
 g.restore()}
return{dessine}})();
