/* La ville du port : on s'y promène à pied. Tout est ici, la mer (mer.js) et les écrans (ecrans.js) ne changent pas. */
const Ville=(()=>{
const VW=1170,VH2=2100,E=1.5,Z=1.6,PAS=10,NX=VW/PAS,NY=VH2/PAS;
const durs=new Uint8Array(NX*NY);
function bloc(x,y,w,h){for(let j=Math.max(0,Math.floor((y+4)/PAS));j<Math.min(NY,Math.ceil((y+h-4)/PAS));j++)for(let i=Math.max(0,Math.floor((x+4)/PAS));i<Math.min(NX,Math.ceil((x+w-4)/PAS));i++)durs[j*NX+i]=1}
let c,s=1;const r=()=>al(s+=1.618);const o={lum:[]};
const chemin=p=>{const q=new Path2D();p.forEach((a,i)=>i?q.lineTo(a[0],a[1]):q.moveTo(a[0],a[1]));q.closePath();return q};
const doux_=(p,ray)=>{const q=new Path2D(),n=p.length,m=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];q.moveTo(...m(p[n-1],p[0]));for(let i=0;i<n;i++){q.arcTo(p[i][0],p[i][1],...m(p[i],p[(i+1)%n]),ray);q.lineTo(...m(p[i],p[(i+1)%n]))}q.closePath();return q};
const dans=(path,x,y)=>{c.save();c.setTransform(1,0,0,1,0,0);const v=c.isPointInPath(path,x,y);c.restore();return v};
const mer_=()=>{const d=c.createLinearGradient(0,0,0,VH2);d.addColorStop(0,'#146a98');d.addColorStop(.6,'#1c93b0');d.addColorStop(1,'#146a98');c.fillStyle=d;c.fillRect(0,0,VW,VH2);
  for(let k=0;k<40;k++){const x=al(k+200)*VW,y=al(k+240)*VH2,q=60+al(k)*140,g_=c.createRadialGradient(x,y,0,x,y,q);g_.addColorStop(0,k%2?'rgba(8,36,70,.28)':'rgba(90,220,215,.16)');g_.addColorStop(1,'rgba(8,36,70,0)');c.fillStyle=g_;c.fillRect(x-q,y-q,q*2,q*2)}
  const m=tuile();c.globalAlpha=.34;for(let x=0;x<VW;x+=256)for(let y=0;y<VH2;y+=256)c.drawImage(m,x,y);c.globalAlpha=1};
const pavage=(path,fond_,dalles)=>{c.fillStyle=fond_;c.fill(path);c.save();c.clip(path);for(let y=0;y<VH2;y+=11)for(let x=((y/11)&1)*8;x<VW+16;x+=17)bar(c,x-8,y,15.5,9.5,dalles[Math.floor(al(x*7+y)*dalles.length)],2);c.restore()};
/* une terre : hauts-fonds, mur de pierre, écume, quai pavé */
const terre=path=>{c.save();for(const[w,col]of[[60,'rgba(70,200,210,.16)'],[36,'rgba(100,220,212,.24)'],[18,'rgba(165,240,220,.34)']]){c.strokeStyle=col;c.lineWidth=w;c.stroke(path)}
  c.translate(3,14);c.fillStyle='rgba(5,30,55,.35)';c.fill(path);c.translate(-3,-5);c.fillStyle='#7c6c66';c.fill(path);c.translate(0,-3);c.fillStyle='#a8968a';c.fill(path);c.restore();
  pavage(path,'#c9ab8c',['#dcc2a3','#d3b597','#e2caac','#d8bd9e']);c.lineWidth=5;c.strokeStyle='#f2e6cc';c.stroke(path);
  c.save();c.translate(0,12);c.setLineDash([18,12,7,16]);c.lineWidth=2.4;c.strokeStyle='rgba(240,253,255,.7)';c.stroke(path);c.restore()};
const rue=(p,w)=>{c.lineJoin='round';c.lineCap='round';for(const[e,col]of[[w+5,'#a98f78'],[w,'#efdfc4']]){c.strokeStyle=col;c.lineWidth=e;c.beginPath();p.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.stroke()}};
const zones=[];const libre=(x,y,w,h)=>!zones.some(z=>x<z[0]+z[2]&&x+w>z[0]&&y<z[1]+z[3]&&y+h>z[1]);
const reserver=(x,y,w,h)=>zones.push([x,y,w,h]);
const arbre=(x,y,q)=>bloc(x-5,y-5,10,10)||pin(c,x,y,q||9,Math.floor(r()*4));
const cypres=(x,y,h)=>{rond(c,x+h*.35,y+2,h*.4,h*.13,'rgba(20,40,30,.32)');poly(c,[[x,y-h],[x+h*.2,y-h*.4],[x+h*.13,y],[x-h*.13,y],[x-h*.2,y-h*.4]],'#27543d');poly(c,[[x,y-h],[x-h*.2,y-h*.4],[x-h*.13,y],[x,y]],'#3f7048')};
/* les maisons du jeu, serrées en îlots, partout où il y a de la place */
const batir=(sol,y0,y1)=>{for(let y=y0;y<y1;y+=52)for(let x=8+al(y)*20;x<VW-20;){const w=38+Math.floor(r()*4)*7,h=24+Math.floor(r()*3)*6,yy=y+(r()-.5)*8;
  const pts=[[x-5,yy-h*.6],[x+w+5,yy-h*.6],[x-5,yy+h*.55+12],[x+w+9,yy+h*.55+12],[x+w/2,yy]];
  if(pts.every(p=>dans(sol,p[0],p[1]))&&libre(x-4,yy-h*.62,w+8,h*1.2+10)){if(r()<.1){arbre(x+12,yy+4,11);arbre(x+28,yy+12,9);x+=44}else{maison(c,o,x,yy,w,h,Math.floor(r()*28));x+=w+5+(r()<.14?16:0)}}else x+=9}};
const eventail=(x,y,col)=>{rond(c,x+5,y+7,12,7,'rgba(30,20,40,.25)');for(let k=0;k<8;k++){c.fillStyle=k%2?'#f8f0e0':col;c.beginPath();c.moveTo(x,y);c.arc(x,y,12,k*.785,(k+1)*.785);c.fill()}rond(c,x,y,1.8,1.8,'#4a3a30')};
const etals=(x,y,n,col)=>{bloc(x,y+6,n*30-4,18);for(let i=0;i<n;i++){const a=x+i*30;bar(c,a+4,y+6,26,20,'rgba(30,20,40,.25)',3);for(let k=0;k<5;k++){c.fillStyle=k%2?'#f8f0e0':col;c.fillRect(a+k*5.2,y,5.2,12)}bar(c,a,y+12,26,9,'#7a5036',2);for(let k=0;k<5;k++)rond(c,a+4+k*4.6,y+16+(k%2)*2,3.4,1.5,['#b8c8d8','#e8836a','#9ab0c4'][k%3],.3)}};
const halle=(x,y,w,h)=>{reserver(x-8,y-24,w+28,h+52);bar(c,x+12,y+14,w,h+14,'rgba(30,20,50,.3)',3);bar(c,x,y+h-6,w,22,'#e8d4b4',2);for(let k=8;k<w-14;k+=24){bar(c,x+k,y+h-1,15,17,'#5a3a34',8);o.lum.push([x+k+7,y+h+8])}
  poly(c,[[x-6,y+h/2],[x+w+6,y+h/2],[x+w+2,y+h],[x-2,y+h]],'#b4503a');poly(c,[[x+4,y-12],[x+w-4,y-12],[x+w+6,y+h/2],[x-6,y+h/2]],'#dc8660');for(let k=4;k<w;k+=8)ligne(c,x+k,y-10,x+k,y+h-2,'rgba(90,30,20,.24)',1);ligne(c,x,y+h/2,x+w,y+h/2,'#f6c090',3);
  for(let k=26;k<w-20;k+=44){bar(c,x+k,y+h/2-11,18,12,'#f4e4c8',2);poly(c,[[x+k-3,y+h/2-10],[x+k+9,y+h/2-19],[x+k+21,y+h/2-10]],'#a4584e')}};
const dome=(x,y,q)=>{reserver(x-q*1.9,y-q*1.8,q*3.8,q*3);bar(c,x-q*1.5+14,y-q*.4+14,q*3,q*1.5,'rgba(30,20,50,.3)',4);bar(c,x-q*1.6,y-q*.3,q*3.2,q*1.3,'#f2e2c0',3);for(let k=-q*1.45;k<q*1.4;k+=13){bar(c,x+k,y+q*.45,6,q*.45,'#5a4a68',3)}bar(c,x-q*1.7,y-q*.42,q*3.4,7,'#fff2d8',2);
  for(const d of[-1,1]){rond(c,x+d*q*1.15,y-q*.55,q*.42,q*.38,'#3c7aa0');rond(c,x+d*q*1.15-q*.14,y-q*.68,q*.18,q*.14,'#8cc8e0')}
  rond(c,x+10,y-q*.3+12,q,q*.8,'rgba(30,20,50,.3)');rond(c,x,y-q*.55,q,q*.9,'#f2e2c0');rond(c,x,y-q*.75,q*.92,q*.82,'#2f6f96');rond(c,x-q*.26,y-q,q*.48,q*.4,'#6ab0cc');for(let k=-3;k<=3;k++){c.strokeStyle='rgba(235,250,255,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(x,y-q*1.55);c.quadraticCurveTo(x+k*q*.36,y-q*1.2,x+k*q*.3,y-q*.1);c.stroke()}
  bar(c,x-5,y-q*1.78,10,13,'#f2e2c0',2);rond(c,x,y-q*1.82,6,5,'#e8b840');o.lum.push([x,y-q*1.7])};
const beffroi=(x,y,h)=>{reserver(x-22,y-h,44,h+14);poly(c,[[x-14,y],[x+14,y],[x+14+h*.5,y+h*.22],[x-14+h*.5,y+h*.22]],'rgba(30,20,50,.3)');bar(c,x-14,y-h*.72,28,h*.72+6,'#ecd8b4',2);bar(c,x+4,y-h*.72,10,h*.72+6,'rgba(90,40,60,.18)');for(const yy of[.62,.42,.22]){bar(c,x-5,y-h*yy,10,14,'#4a3a58',5)}rond(c,x,y-h*.66,8,8,'#fff6e0');ligne(c,x,y-h*.66,x,y-h*.66-6,'#3a2a30',1.4);ligne(c,x,y-h*.66,x+5,y-h*.66+1,'#3a2a30',1.4);poly(c,[[x-18,y-h*.72],[x,y-h],[x+18,y-h*.72]],'#c4603e');poly(c,[[x,y-h],[x+18,y-h*.72],[x,y-h*.72]],'#9c4838');o.lum.push([x,y-h*.66])};
const phare_=(x,y)=>{rond(c,x+22,y+10,34,14,'rgba(5,30,50,.3)');rond(c,x,y+4,24,17,'#8a7a72');rond(c,x,y,22,15,'#d8ccc0');for(let k=0;k<6;k++){const yy=y-k*14,a=13-k*1.2,b=13-(k+1)*1.2;poly(c,[[x-a,yy],[x+a,yy],[x+b,yy-14],[x-b,yy-14]],k%2?'#c8402e':'#f8f2e6')}bar(c,x-10,y-88,20,5,'#2a2e3a',2);bar(c,x-7,y-99,14,11,'#ffe9a8',2);poly(c,[[x-10,y-98],[x,y-108],[x+10,y-98]],'#c8402e');o.lum.push([x,y-93])};
const fontaine_=(x,y)=>{rond(c,x+5,y+6,30,19,'rgba(40,20,50,.25)');rond(c,x,y+2,28,18,'#f2e8d6');rond(c,x,y,22,13,'#4fb4c4');bar(c,x-3,y-16,6,16,'#e8dcc4',2);rond(c,x,y-16,10,5.5,'#f2e8d6');rond(c,x,y-18,4,3,'#dff8ff')};
const place=(x,y,w,h)=>{reserver(x-w/2,y-h/2,w,h);bar(c,x-w/2,y-h/2,w,h,'#ead6b4',14);c.save();c.beginPath();c.roundRect(x-w/2,y-h/2,w,h,14);c.clip();for(let k=1;k<9;k++){c.strokeStyle='rgba(150,100,70,.3)';c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,k*18,k*11,0,0,7);c.stroke()}c.restore()};
const marina=(x0,y0,dx,dy,n,cote)=>{ponton(c,x0,y0,x0+dx,y0+dy,13);const d=Math.hypot(dx,dy),ux=dx/d,uy=dy/d;for(let i=0;i<n;i++){const u=18+i*(d-24)/n;for(const k of cote||[-1,1]){if(r()<.14)continue;barque(c,x0+ux*u-uy*k*25,y0+uy*u+ux*k*25,Math.atan2(uy,ux)+(k>0?0:3.1416),['#2c6a9c','#c8402e','#e8b840','#3f7d5a','#8a3a5c','#24486a'][Math.floor(r()*6)],.62)}}};
const pont=(x0,y0,x1,y1,w)=>{const d=Math.hypot(x1-x0,y1-y0),a=Math.atan2(y1-y0,x1-x0);c.save();c.translate(x0,y0);c.rotate(a);bar(c,2,-w/2+12,d,w,'rgba(5,30,50,.35)',4);bar(c,-8,-w/2,d+16,w,'#cdb497',5);for(let k=0;k<d;k+=9)ligne(c,k,-w/2+4,k,w/2-4,'rgba(110,80,55,.3)',1);for(const q of[-1,1]){bar(c,-10,q*w/2-3,d+20,6,'#f4e6c8',3)}c.restore()};
const grue=(x,y,a)=>{c.save();c.translate(x,y);rond(c,14,12,18,10,'rgba(20,20,40,.3)');rond(c,0,0,12,12,'#6a5a52');bar(c,-8,-8,16,16,'#e8a830',3);c.rotate(a);ligne(c,4,9,58,9,'rgba(20,20,40,.25)',5);ligne(c,-16,0,54,0,'#e8a830',5);ligne(c,-16,0,54,0,'#8a5a20',1);bar(c,-20,-6,11,12,'#4a4a56',2);ligne(c,54,0,54,12,'#2a2a34',1);bar(c,48,10,12,10,'#a87444',2);c.restore()};
const rempart=(path)=>{c.save();c.translate(6,16);c.strokeStyle='rgba(30,20,50,.3)';c.lineWidth=20;c.stroke(path);c.translate(-6,-7);c.strokeStyle='#a89078';c.lineWidth=17;c.stroke(path);c.translate(0,-9);c.strokeStyle='#e4d2b0';c.lineWidth=13;c.stroke(path);c.setLineDash([7,8]);c.strokeStyle='#fff0d0';c.lineWidth=16;c.stroke(path);c.restore()};
const tourf=(x,y)=>{rond(c,x+14,y+14,24,15,'rgba(30,20,50,.3)');bar(c,x-18,y-20,36,36,'#c8b08c',9);rond(c,x,y-22,20,13,'#f0e0bc');rond(c,x,y-23,13,8,'#b49c76');for(let k=0;k<8;k++)bar(c,x+Math.cos(k*.785)*17-3,y-25+Math.sin(k*.785)*11-3,6,7,'#f0e0bc',1);reserver(x-22,y-30,44,48);o.lum.push([x,y-4])};
const quartier=(sol,y0,y1)=>batir(sol,y0,y1);

/* ---- à terre ---- */
const maisonG=(x,y,w,h,v,e)=>{const n0=o.lum.length,z=e||1.45;bloc(x,y-h*.62*z,w*z,(h*1.17+2)*z);c.save();c.translate(x,y);c.scale(e||1.45,e||1.45);maison(c,o,0,0,w,h,v);c.restore();for(let i=n0;i<o.lum.length;i++){const l=o.lum[i];o.lum[i]=[x+l[0]*z,y+l[1]*z]}};
const sol=(col,dalles)=>{const p=new Path2D();p.rect(-10,-10,410,780);pavage(p,col,dalles)};
const lampe=(x,y)=>{ligne(c,x,y,x+20,y+11,'rgba(30,20,40,.28)',3);rond(c,x,y,5,4,'#3a3a48');rond(c,x,y-3,4,4,'#ffe9a8');rond(c,x-1,y-4,1.6,1.6,'#fff')};
const banc=(x,y)=>{bar(c,x+4,y+5,34,11,'rgba(30,20,40,.25)',3);bar(c,x,y,34,11,'#9a6a44',3);for(let k=0;k<3;k++)ligne(c,x+2,y+3+k*3,x+32,y+3+k*3,'#6a4428',1)};
const caisse=(x,y,q,poisson)=>{bar(c,x+4,y+5,q,q*.75,'rgba(30,20,40,.28)',2);bar(c,x,y,q,q*.75,'#b98452',2);bar(c,x+2,y+2,q-4,q*.75-4,poisson?'#dce8ee':'#a87444',1);if(poisson)for(let k=0;k<4;k++)rond(c,x+5+r()*(q-10),y+4+r()*(q*.75-8),4.4,1.8,['#8aa8c0','#e8705a','#a0b4c4'][k%3],r()*.8)};
const pigeons=(x,y)=>{for(let i=0;i<8;i++){const a=x+r()*60,b=y+r()*36;rond(c,a+3,b+3,4,2,'rgba(30,20,40,.2)');rond(c,a,b,4,2.8,'#9aa0b4',r()*6);rond(c,a+2,b-1,2,2,'#7a8098')}};
const chat_=(x,y,col)=>{rond(c,x+3,y+4,9,6,'rgba(30,20,40,.22)');rond(c,x,y,8,5.5,col);rond(c,x+8,y-2,4.2,4,col);poly(c,[[x+6,y-5],[x+7,y-9],[x+9,y-5]],col);poly(c,[[x+10,y-5],[x+12,y-8],[x+12,y-3]],col);c.strokeStyle=col;c.lineWidth=2.4;c.beginPath();c.moveTo(x-7,y);c.quadraticCurveTo(x-16,y-2,x-13,y-10);c.stroke()};
/* un personnage vu du dessus, en marche : p = avancée du pas (-1..1) */
const marcheur=(x,y,a,p,veste,tete,e)=>{c.save();c.translate(x,y);c.scale(e||1,e||1);rond(c,5,7,14,11,'rgba(30,20,40,.3)');c.rotate(a);
  for(const k of[-1,1]){const d=k*p*9;rond(c,k*5.5,-d,3.8,6.4,'#2c3654');rond(c,k*5.5,-d-4,3.6,4.2,'#2a1a14')}
  for(const k of[-1,1]){const d=-k*p*8;ligne(c,k*11,0,k*13,-d,veste,6.4);rond(c,k*13,-d-1.5,3,3,'#e0aa82')}
  rond(c,0,0,13.5,8.6,veste);rond(c,0,-2,10,5,mel(veste,'#ffffff',.18));if(veste==='#24508c')for(const q of[-4,0,4])ligne(c,-10,q,10,q,'rgba(248,242,230,.85)',1.4);
  rond(c,0,0,7.6,7.6,'#e0aa82');rond(c,0,1.2,7.6,6.8,tete);rond(c,-2,-1,4,3.2,mel(tete,'#ffffff',.22));c.restore()};
const passants=l=>l.filter(([x,y])=>!(VW>400&&((x-585)/130)**2+((y-985)/95)**2<1)).forEach(([x,y,a,v])=>marcheur(x,y,a,Math.sin(v*2.3)*.6,['#c8402e','#f0ece0','#e8a830','#3a7a5a','#8a4a7a','#54708c'][v%6],['#2b1d12','#6b4726','#1c140d','#c9c9c9'][v%4],.82));
const scooter=(x,y,a,col)=>{c.save();c.translate(x,y);rond(c,8,11,17,30,'rgba(30,20,40,.3)',a);c.rotate(a);bar(c,-4,-36,8,15,'#1c1c24',4);bar(c,-4,22,8,15,'#1c1c24',4);
  const f=(k,q)=>{c.fillStyle=q;c.beginPath();c.moveTo(0,-30*k);c.bezierCurveTo(14*k,-28*k,12*k,-12*k,8*k,-6*k);c.bezierCurveTo(16*k,6*k,16*k,26*k,0,30*k);c.bezierCurveTo(-16*k,26*k,-16*k,6*k,-8*k,-6*k);c.bezierCurveTo(-12*k,-12*k,-14*k,-28*k,0,-30*k);c.fill()};f(1.06,mel(col,'#000000',.3));f(.96,col);f(.6,mel(col,'#ffffff',.22));
  ligne(c,-15,-19,15,-19,'#2a2a34',4);for(const k of[-1,1])rond(c,k*16,-19,2.6,2.6,'#1c1c24');rond(c,0,-29,4.4,3.4,'#fff2c0');bar(c,-7,4,14,20,'#3a2a2a',7);
  c.restore();c.save();c.translate(x,y);c.rotate(a);for(const k of[-1,1]){ligne(c,k*10,3,k*14,-17,'#24508c',6.4);rond(c,k*14,-18,3,3,'#e0aa82')}rond(c,0,5,12.5,8,'#24508c');for(const q of[1,5,9])ligne(c,-9,q,9,q,'rgba(248,242,230,.85)',1.4);rond(c,0,3,8,8,'#f4efe4');rond(c,0,3,8,3,'#c8402e');rond(c,-2.4,.6,3,2.4,'#fff');c.restore()};
const triporteur=(x,y,a)=>{c.save();c.translate(x,y);rond(c,9,13,28,48,'rgba(30,20,40,.3)',a);c.rotate(a);for(const[px,py]of[[-24,-28],[24,-28],[0,38]])bar(c,px-5,py-11,10,22,'#1c1c24',4);
  bar(c,-24,-44,48,48,'#2c6a9c',7);bar(c,-20,-40,40,40,'#b98a5c',4);for(let k=-13;k<20;k+=9)ligne(c,k,-40,k,0,'rgba(70,40,20,.3)',1);bar(c,-17,-37,18,16,'#e8d4b0',2);bar(c,3,-37,15,19,'#dce8ee',2);bar(c,-17,-18,35,15,'#dce8ee',2);for(let k=0;k<9;k++)rond(c,-13+al(k)*27,-14+al(k+4)*8,4.6,1.9,['#8aa8c0','#e8705a','#a0b4c4'][k%3],al(k+2));
  ligne(c,0,4,0,32,'#2c6a9c',6);ligne(c,-16,12,16,12,'#2a2a34',4);bar(c,-5,26,10,13,'#3a2a2a',5);
  for(const k of[-1,1]){ligne(c,k*10,23,k*14,13,'#24508c',6.4);rond(c,k*14,12,3,3,'#e0aa82')}rond(c,0,25,13,8.4,'#24508c');for(const q of[21,25,29])ligne(c,-9,q,9,q,'rgba(248,242,230,.85)',1.4);rond(c,0,23,7.8,7.8,'#a83a30');rond(c,-2,21,4,3.4,'#c04c3c');c.restore()};
const auto_=(x,y,a,col)=>{c.save();c.translate(x,y);rond(c,8,10,20,36,'rgba(30,20,40,.28)',a);c.rotate(a);for(const k of[-1,1])for(const q of[-22,20])bar(c,k*19-3,q-8,6,16,'#1c1c24',2);bar(c,-19,-34,38,68,col,14);bar(c,-14,-17,28,36,mel(col,'#000000',.2),8);bar(c,-13,-15,26,9,'#9ed0e8',4);bar(c,-13,11,26,6,'#9ed0e8',3);bar(c,-12,-5,24,15,mel(col,'#ffffff',.2),4);for(const k of[-1,1])rond(c,k*11,-32,3.6,2.4,'#fff2c0');c.restore()};
const commerce=(x,y,nom,col,type)=>{ /* (x,y) = centre de la devanture, au sol */
  const w=132;bar(c,x-w/2+14,y-70,w,86,'rgba(30,20,50,.28)',4);bar(c,x-w/2,y-40,w,40,'#f4e4c6',2);
  poly(c,[[x-w/2-6,y-38],[x+w/2+6,y-38],[x+w/2-8,y-66],[x-w/2+8,y-66]],'#b4503a');poly(c,[[x-w/2+8,y-66],[x+w/2-8,y-66],[x+w/2-2,y-100],[x-w/2+2,y-100]],'#d97f58');for(let k=-w/2+8;k<w/2;k+=7)ligne(c,x+k,y-98,x+k,y-40,'rgba(90,30,20,.22)',1);ligne(c,x-w/2+8,y-66,x+w/2-8,y-66,'#f4b488',2.6);bar(c,x+w*.24,y-110,10,18,'#e8d8c0',1);bar(c,x+w*.24-2,y-113,14,5,'#6a4a40',1);
  bar(c,x-w/2+8,y-28,w-52,24,'#3a2a3a',4);bar(c,x+w/2-36,y-30,24,30,'#7a4a34',4);bar(c,x+w/2-31,y-25,14,10,'#ffd890',2);o.lum.push([x-20,y-16]);
  for(let k=0;k<11;k++){const a=x-w/2+k*12;poly(c,[[a,y-36],[a+12,y-36],[a+13.5,y-20],[a+7.5,y-14],[a+1.5,y-20]],k%2?'#fbf1e0':col)}
  c.shadowColor='rgba(0,0,0,.35)';c.shadowBlur=5;c.shadowOffsetY=3;bar(c,x-48,y-58,96,19,'#2a1c28',4);c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;c.fillStyle='#fff2d4';c.font='500 11.5px Oswald';c.textAlign='center';c.fillText(nom,x,y-44.5);
  if(type==='criee')for(let i=0;i<4;i++)caisse(x-58+i*28,y+3,24,true);
  if(type==='momo'){for(let k=0;k<7;k++){ligne(c,x-58+k*9,y+18,x-50+k*9,y-16,'#c89a50',2.4);rond(c,x-50+k*9,y-16,1.6,1.6,'#c8402e')}rond(c,x+26,y+10,9,8,'#8a5a36');rond(c,x+26,y+8,6.6,5,'#b08056')}
  if(type==='bar')for(const[dx,dy,q]of[[-46,22,'#e8a830'],[2,30,'#c8402e'],[48,20,'#2c7a6a']]){for(const k of[-1,1])rond(c,x+dx+k*17,y+dy+5,5,5,'#8a5a3a');eventail(x+dx,y+dy,q)}
  if(type==='aqua'){bar(c,x-52,y+4,100,26,'#1c4a6a',10);bar(c,x-47,y+8,90,18,'#3ac0d4',8);for(let k=0;k<7;k++){const a=x-38+al(k+2)*72,b=y+12+al(k+7)*10;rond(c,a,b,5,2.2,['#f0b040','#e8705a','#f4f8fa'][k%3]);poly(c,[[a-4,b],[a-8,b-3],[a-8,b+3]],['#f0b040','#e8705a','#f4f8fa'][k%3])}}};
const jardin=(x,y,w,h)=>{bloc(x+6,y+6,w-12,h-12);bar(c,x,y,w,h,'#e8d6b0',16);bar(c,x+5,y+5,w-10,h-10,'#8aa45c',13);for(let i=0;i<w*h/110;i++)rond(c,x+10+r()*(w-20),y+10+r()*(h-20),3+r()*8,2+r()*5,['rgba(170,195,100,.45)','rgba(90,125,60,.4)'][i%2]);for(let i=0;i<w*h/1500;i++)arbre(x+18+r()*(w-36),y+18+r()*(h-36),11+r()*5);for(let i=0;i<24;i++)rond(c,x+10+r()*(w-20),y+10+r()*(h-20),2,2,['#e85a6a','#f0c040','#fff'][i%3])};
const manche_=(x,y,dx,dy)=>{rond(c,x,y,46,46,'rgba(6,14,26,.25)');c.strokeStyle='rgba(255,246,232,.6)';c.lineWidth=2;c.beginPath();c.arc(x,y,46,0,7);c.stroke();rond(c,x+dx,y+dy,21,21,'rgba(255,246,232,.92)')};
const trace=(x,y)=>{for(let i=1;i<7;i++)rond(c,x-i*3+((i%2)?5:-5),y+i*15,3,4.6,`rgba(120,80,60,${.28-i*.035})`)};



let fond=null,vignette=null,ouverte=false,plan=false,enRoute=false;
function peindre(){
  const cn=document.createElement('canvas');cn.width=VW*E;cn.height=VH2*E;c=cn.getContext('2d');c.scale(E,E);zones.length=0;s=7;o.lum=[];durs.fill(0);
/* le sol et la mer */
const sol_=chemin([[-20,-20],[1190,-20],[1190,1560],[1050,1590],[900,1570],[860,1660],[760,1690],[410,1690],[330,1650],[290,1570],[120,1590],[-20,1560]]);
mer_();terre(sol_);
/* la colline verte et les remparts */
const colline=doux_([[-30,-30],[1200,-30],[1200,250],[900,300],[760,230],[420,240],[250,310],[-30,260]],70);
c.fillStyle='#8aa45c';c.fill(colline);c.save();c.clip(colline);for(let i=0;i<2600;i++)rond(c,r()*VW,r()*320,3+r()*12,2+r()*7,['rgba(170,195,100,.45)','rgba(90,125,60,.4)','rgba(190,170,110,.3)'][i%3]);c.restore();
/* les rues */
const rues=[[[[585,300],[585,1700]],120],[[[-20,1000],[1190,1000]],92],[[[-20,560],[240,540],[430,620],[585,620]],64],[[[585,620],[760,620],[930,540],[1190,560]],64],[[[-20,1470],[1190,1470]],84],[[[215,560],[215,1470]],50],[[[955,550],[955,1470]],50]];
c.lineJoin='round';c.lineCap='butt';for(const[plus,col]of[[6,'#a98f78'],[0,'#efdfc4']])for(const[p,w]of rues){c.strokeStyle=col;c.lineWidth=w+plus;c.beginPath();p.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));c.stroke()}
rues.forEach(([p,w])=>{for(let i=1;i<p.length;i++){const[x0,y0]=p[i-1],[x1,y1]=p[i],n=Math.ceil(Math.hypot(x1-x0,y1-y0)/14);for(let k=0;k<=n;k++)reserver(x0+(x1-x0)*k/n-w/2,y0+(y1-y0)*k/n-w/2,w,w)}});
/* escaliers vers la cathédrale */
for(let k=0;k<11;k++){bar(c,500+k*2,322+k*13,170-k*4,11,k%2?'#f4e6c8':'#e4d0ac',2);ligne(c,500+k*2,333+k*13,670-k*2,333+k*13,'rgba(90,60,50,.3)',2)}
const rp=new Path2D();rp.moveTo(-20,268);rp.bezierCurveTo(200,330,300,230,500,248);const rp2=new Path2D();rp2.moveTo(670,248);rp2.bezierCurveTo(860,230,960,320,1190,258);
/* les grands lieux (réservés avant les maisons) */
const grandPlace=(x,y,rx,ry)=>{reserver(x-rx,y-ry,rx*2,ry*2);c.save();c.translate(0,6);c.fillStyle='rgba(80,50,50,.25)';c.beginPath();c.ellipse(x,y,rx+6,ry+6,0,0,7);c.fill();c.restore();c.fillStyle='#ecd9b8';c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();
  for(let k=1;k<=9;k++){c.strokeStyle=k%3?'rgba(150,100,70,.28)':'#c98a68';c.lineWidth=k%3?1.2:5;c.beginPath();c.ellipse(x,y,rx*k/9.6,ry*k/9.6,0,0,7);c.stroke()}
  for(let k=0;k<16;k++){const a=k*Math.PI/8;ligne(c,x+Math.cos(a)*rx*.34,y+Math.sin(a)*ry*.34,x+Math.cos(a)*rx*.93,y+Math.sin(a)*ry*.93,'rgba(150,100,70,.22)',1.2)}};
grandPlace(585,1000,215,170);
const lieux=[[318,862,'LA CRIÉE','#c8402e','criee'],[852,862,'CHEZ MOMO','#2c7a6a','momo'],[318,1222,'LE BAR','#8a2e48','bar'],[852,1222,'AQUARIUM','#1c4a6a','aqua']];
lieux.forEach(([x,y])=>reserver(x-105,y-170,210,215));
reserver(390,40,390,250);reserver(60,60,130,160);reserver(930,50,160,170);
/* jardins, marché */
const jard=[[40,640,140,130],[1000,1060,140,130],[650,370,190,150],[320,370,190,150],[40,1330,130,90]];jard.forEach(([x,y,w,h])=>reserver(x,y,w,h));
reserver(255,1330,280,100);reserver(635,1330,280,100);reserver(0,1505,1170,200);
/* les maisons, serrées, à l'échelle du personnage */
const terrasse=(x,y,w,h,v)=>{bloc(x,y-h*.5,w,h*1.5+16);const mur=['#f6eee0','#efc56f','#e58f78','#a9cfd0'][v%4];bar(c,x+10,y+8,w,h+18,'rgba(30,20,50,.28)',2);bar(c,x,y,w,h+16,mur,2);bar(c,x-2,y-h*.5,w+4,h*.5+4,'#e2c8a4',3);bar(c,x+3,y-h*.5+4,w-6,h*.5-5,'#c99a78',2);
  for(let k=6;k<w-8;k+=12){bar(c,x+k,y+h*.45,6,9,'#465873',3);o.lum.push([x+k+3,y+h*.6])}
  ligne(c,x+6,y-h*.36,x+w-6,y-h*.18,'#6a4a40',.8);for(let k=0;k<4;k++){const u=.14+k*.2;bar(c,x+w*u,y-h*.36+h*.18*u,6,8,['#f8f4ec','#c8402e','#2c6a9c','#e8b840'][(k+v)%4],1)}for(let k=0;k<3;k++)rond(c,x+8+k*9,y-4,4,3,'#3f7d5a')};
for(let y=330;y<1450;y+=66)for(let x=-24+al(y)*26;x<VW+10;){const w=36+Math.floor(r()*4)*7,h=24+Math.floor(r()*3)*6,e=1.4,W=w*e,yy=y+(r()-.5)*8;
  if(libre(x,yy-h*e*.66,W+4,h*e*1.25+12)){const q=r();if(q<.09){jardin(x,yy-30,54,58);x+=62}else{if(q<.2)terrasse(x,yy,W,h*e,Math.floor(r()*28));else maisonG(x,yy,w,h,Math.floor(r()*28),e);x+=W+7}}else x+=10}
jard.forEach(([x,y,w,h])=>jardin(x,y,w,h));
const petit=(x,y,k)=>{if(k<.3)arbre(x,y,11+r()*4);else if(k<.45){rond(c,x+3,y+4,9,6,'rgba(30,20,40,.25)');rond(c,x,y,8,6,'#b4603e');rond(c,x,y-3,8,6,'#3f7d5a');for(let q=0;q<4;q++)rond(c,x-5+r()*10,y-7+r()*7,2,2,['#e85a6a','#f0c040','#fff'][q%3])}
  else if(k<.58){bloc(x-9,y-6,24,16);caisse(x-10,y-8,20,k>.52);caisse(x+2,y+2,15)}else if(k<.66){banc(x-17,y-5)}else if(k<.74){rond(c,x+4,y+4,9,7,'rgba(30,20,40,.25)');rond(c,x,y,9,8,'#8a5a36');rond(c,x,y-2,6.5,5,'#b08056')}else if(k<.82){lampe(x,y)}else if(k<.92){for(const q of[-1,1])rond(c,x+q*16,y+5,5,5,'#8a5a3a');eventail(x,y,['#c8402e','#e8a830','#2c7a6a'][Math.floor(r()*3)])}else chat_(x,y,['#e89030','#3a3440','#f0ece0'][Math.floor(r()*3)])};
for(let y=340;y<1500;y+=40)for(let x=18+((y/40)&1)*22;x<VW;x+=44){const px=x+r()*10-5,py=y+r()*10-5;if(libre(px-17,py-16,34,32)){if(libre(px-30,py-34,60,56)&&r()<.6){maisonG(px-24,py,32,24,Math.floor(r()*28),1.3);reserver(px-28,py-30,60,54)}else{petit(px,py,r());reserver(px-16,py-14,32,28)}}}
/* le quai vivant */
for(let x=330;x<520;x+=62){etals(x,1545,2,['#2c7a6a','#c8402e','#e8a830'][x%3])}for(let x=690;x<880;x+=62){etals(x,1545,2,['#8a2e48','#3a5a8c','#c8402e'][x%3])}
for(const x of[340,400,460,710,770,830]){for(const q of[-1,1])rond(c,x+q*17,1625,5,5,'#8a5a3a');eventail(x,1620,x%3?'#c8402e':'#e8a830')}
for(const[x,y]of[[300,1545],[505,1650],[665,1650],[870,1545]])lampe(x,y);banc(480,1605);banc(660,1605);
for(const[x,y]of[[310,1600],[860,1610]]){rond(c,x,y,26,18,'rgba(90,120,110,.55)');for(let k=-3;k<4;k++){ligne(c,x+k*7,y-16,x+k*7,y+16,'rgba(40,60,60,.4)',1);ligne(c,x-24,y+k*5,x+24,y+k*5,'rgba(40,60,60,.4)',1)}for(let k=0;k<6;k++)rond(c,x-20+k*8,y-14,3,3,'#e8a830')}

/* la cathédrale, le beffroi, les tours */
c.fillStyle='#ecd9b8';c.beginPath();c.ellipse(585,268,190,52,0,0,7);c.fill();
dome(585,190,62);beffroi(465,262,150);beffroi(705,262,150);rempart(rp);rempart(rp2);[[14,268],[250,278],[492,248],[678,248],[920,278],[1156,262]].forEach(p=>tourf(...p));
/* le moulin et l'observatoire sur la colline */
const moulin=(x,y)=>{rond(c,x+20,y+20,32,18,'rgba(20,40,30,.3)');rond(c,x,y,26,20,'#e8d8bc');rond(c,x,y-6,24,18,'#b4503a');rond(c,x-6,y-12,11,8,'#dc8660');for(let k=0;k<4;k++){c.save();c.translate(x,y-6);c.rotate(k*1.5708+.5);ligne(c,0,0,58,0,'#7a5036',3);bar(c,18,1,38,12,'#f8f0e0',1);for(let q=24;q<54;q+=8)ligne(c,q,1,q,13,'#c8b090',1);c.restore()}rond(c,x,y-6,4,4,'#4a3022')};
moulin(122,130);dome(1010,150,34);
for(let i=0;i<150;i++){const x=r()*VW,y=10+r()*230;if(libre(x-12,y-18,24,32)){if(r()<.45)cypres(x,y+10,26+r()*18);else arbre(x,y,12+r()*7)}}
/* les quatre adresses */
const grand=(x,y,n,col,ty)=>{const n0=o.lum.length;bloc(x-99,y-145,198,143);if(ty==='criee')bloc(x-87,y+5,168,24);if(ty==='aqua')bloc(x-78,y+6,150,38);c.save();c.translate(x,y);c.scale(1.5,1.5);commerce(0,0,n,col,ty);c.restore();for(let i=n0;i<o.lum.length;i++){const l=o.lum[i];o.lum[i]=[x+l[0]*1.5,y+l[1]*1.5]}};
lieux.forEach(a=>grand(...a));
/* la place : fontaine monumentale */
rond(c,592,1010,96,62,'rgba(60,30,40,.25)');rond(c,585,1004,94,60,'#f6ecd8');rond(c,585,1000,84,52,'#3aa8c0');rond(c,570,990,52,28,'#6accd8');for(let k=0;k<8;k++){const a=k*.785,x=585+Math.cos(a)*58,y=1000+Math.sin(a)*36;c.strokeStyle='rgba(235,252,255,.85)';c.lineWidth=2.4;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo((x+585)/2,y-34,585,964);c.stroke();rond(c,x,y,7,3.4,'rgba(235,252,255,.6)')}
rond(c,585,1000,30,19,'#e8d8bc');bar(c,576,956,18,44,'#f2e6cc',4);rond(c,585,958,26,14,'#f6ecd8');rond(c,585,955,19,9,'#4fb4c4');bar(c,581,932,8,22,'#f2e6cc',3);rond(c,585,930,8,7,'#e8b840');
for(const[x,y]of[[430,905],[740,905],[430,1100],[740,1100]]){arbre(x,y,23);banc(x-17,y+32)}
for(const[x,y]of[[500,862],[670,862],[500,1140],[670,1140],[372,1000],[800,1000]])lampe(x,y);
/* le marché */
etals(262,1345,4,'#c8402e');etals(402,1345,4,'#2c7a6a');etals(642,1345,4,'#e8a830');etals(782,1345,4,'#3a5a8c');etals(300,1392,6,'#8a2e48');etals(690,1392,6,'#c8402e');
/* les cafés */
for(const[x,y,q]of[[450,800,'#c8402e'],[492,778,'#e8a830'],[690,780,'#2c7a6a'],[728,804,'#c8402e'],[140,960,'#e8a830'],[1040,955,'#8a2e48']]){for(const k of[-1,1])rond(c,x+k*17,y+5,5,5,'#8a5a3a');eventail(x,y,q)}
/* guirlandes de fanions et de lampions */
const fanions=(x0,y0,x1,y1)=>{const mx=(x0+x1)/2,my=(y0+y1)/2+22;c.strokeStyle='#5a4038';c.lineWidth=1.2;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,x1,y1);c.stroke();for(let k=1;k<12;k++){const u=k/12,x=(1-u)**2*x0+2*u*(1-u)*mx+u*u*x1,y=(1-u)**2*y0+2*u*(1-u)*my+u*u*y1;poly(c,[[x-4,y],[x+4,y],[x,y+10]],['#c8402e','#f8f0e0','#e8a830','#2c7a9c'][k%4])}};
for(const y of[390,470,560,700,760,1270,1340,1420])fanions(522,y,648,y-8);
/* le quai, le phare, le port */
for(let x=20;x<1170;x+=46){if(x>500&&x<670)continue;rond(c,x,1522,6,5,'#2a2a34')}
for(let x=50;x<300;x+=38)caisse(x,1530,24,x%76<38);for(let x=900;x<1120;x+=34)caisse(x,1532,22,false);
c.save();c.translate(130,1520);c.scale(1.5,1.5);grue(0,0,.9);c.restore();
marina(150,1590,0,330,9);marina(330,1665,0,290,8);marina(840,1665,0,290,8);marina(1020,1590,0,330,9);
ponton(c,585,1680,585,1960,54);
const jet=chemin([[1080,1560],[1190,1560],[1190,2010],[900,2030],[880,1990],[1110,1950]]);terre(jet);c.save();c.translate(930,1985);c.scale(1.5,1.5);phare_(0,0);c.restore();
barque(c,646,1905,3.1416,'#c8402e',1.7);

  murs();fond=cn;
  /* une petite copie pour la mini-carte et le plan : bien plus légère à redessiner à chaque image */
  vignette=document.createElement('canvas');vignette.width=VW/2;vignette.height=VH2/2;vignette.getContext('2d').drawImage(cn,0,0,VW/2,VH2/2)}
/* ce qui arrête le marcheur, en plus des maisons : la mer, les remparts, la fontaine */
const dedans=(x,y,x0,y0,x1,y1)=>x>x0&&x<x1&&y>y0&&y<y1;
const QUAI=[[0,0],[1170,0],[1170,1555],[1050,1585],[900,1565],[860,1655],[760,1685],[410,1685],[330,1645],[290,1565],[120,1585],[0,1555]];
const surTerre=(x,y)=>{let d=false;for(let i=0,j=QUAI.length-1;i<QUAI.length;j=i++){const[a,b]=QUAI[i],[p,q]=QUAI[j];if((b>y)!==(q>y)&&x<(p-a)*(y-b)/(q-b)+a)d=!d}return d};
function murs(){
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const x=i*PAS+5,y=j*PAS+5,k=j*NX+i;
    if(x<12||x>VW-12){durs[k]=1;continue}
    if(y<345){if(!dedans(x,y,505,250,665,345))durs[k]=1;continue}
    if(!surTerre(x,y)&&!dedans(x,y,562,1600,608,1955))durs[k]=1;
    if(dedans(x,y,562,1680,608,1955))durs[k]=0;
    if(((x-585)/102)**2+((y-1000)/68)**2<1)durs[k]=1;
    if(dedans(x,y,100,1500,170,1545))durs[k]=1}}
const libreA=(x,y)=>x>0&&y>0&&x<VW&&y<VH2&&!durs[(y/PAS|0)*NX+(x/PAS|0)];
/* le chemin le plus court, case par case, jusqu'à la case libre la plus proche du but */
function chercher(ax,ay,bx,by){
  const dep=(ay/PAS|0)*NX+(ax/PAS|0),de=new Int32Array(NX*NY).fill(-1),file=[dep];de[dep]=dep;let mieux=dep,md=1e9;
  for(let n=0;n<file.length;n++){const k=file[n],i=k%NX,j=k/NX|0,d=(i*PAS+5-bx)**2+(j*PAS+5-by)**2;if(d<md){md=d;mieux=k;if(d<50)break}
    for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+u,b=j+v,q=b*NX+a;if(a<0||b<0||a>=NX||b>=NY||de[q]>=0||durs[q]||(u&&v&&(durs[j*NX+a]||durs[b*NX+i])))continue;de[q]=k;file.push(q)}}
  const res=[];for(let k=mieux;k!==dep;k=de[k])res.push([k%NX*PAS+5,(k/NX|0)*PAS+5]);return res.reverse()}

/* les portes */
const PORTES=[
 {id:'criee',nom:'LA CRIÉE · VENDRE',x:318,y:905,et:[318,745],fait:()=>vendre()},
 {id:'momo',nom:'CHEZ MOMO · MATÉRIEL',x:852,y:885,et:[852,745],fait:()=>boutique()},
 {id:'bar',nom:'LE BAR · MISSIONS',x:318,y:1245,et:[318,1105],fait:()=>mission()},
 {id:'aqua',nom:'AQUARIUM · POISSONS',x:852,y:1285,et:[852,1105],fait:()=>voirCarnet()},
 {id:'mer',nom:'TON BATEAU · PRENDRE LA MER',x:588,y:1900,et:[640,1850],fait:()=>sortir()}];
const moi={x:588,y:1860,a:0,pas:0,v:0};
let route=[],but=null,pouce=null,cam={x:588,y:1700},badauds=[];
const RUES=[[[585,360],[585,1640]],[[20,1000],[470,1000]],[[700,1000],[1150,1000]],[[20,560],[240,540],[430,620],[585,620],[760,620],[930,540],[1150,560]],[[20,1470],[1150,1470]],[[215,570],[215,1460]],[[955,570],[955,1460]]];
for(let i=0;i<54;i++){const R=RUES[i%RUES.length],k=Math.floor(al(i+3)*(R.length-1));badauds.push({R,k,u:al(i*7),sens:i%2?1:-1,v:26+al(i+11)*30,dx:(al(i*3)-.5)*34,dy:(al(i*5)-.5)*34,n:i,x:0,y:0,a:0})}
function entrer(){
  if(enRoute)return;
  if(!fond){enRoute=true;dire('Arrivée au port…');
    setTimeout(()=>{try{peindre();enRoute=false;entrer()}catch(e){enRoute=false;fond=null;dire('Port : '+(e.message||e),6000)}},80);return}
  ouverte=true;plan=false;route=[];but=null;pouce=null;Object.assign(moi,{x:588,y:1822,a:0,v:0});cam.x=moi.x;cam.y=moi.y-120;
  accueil();dire('Bienvenue au port',2200)}
function sortir(){ouverte=false;pouce=null;route=[];const q=ILES[0].quai;boat.x=q[0];boat.y=q[1]-30;boat.a=0;boat.v=boat.vx=boat.vy=0;accueil();dire('Bon vent',1600)}
const porte=()=>PORTES.find(p=>Math.hypot(moi.x-p.x,moi.y-p.y)<52);
const pastille=()=>({x:195,y:VH-130,w:250,h:46});
const mini=()=>({x:390-14-78,y:haut()-36,w:78,h:140});
function avancer(dt){
  let dx=0,dy=0,f=0;
  if(etat==='menu'&&!plan){
    if(pouce&&pouce.actif){dx=pouce.x-pouce.ox;dy=pouce.y-pouce.oy;const d=Math.hypot(dx,dy)||1;f=Math.min(1,d/42);dx/=d;dy/=d}
    else if(route.length){const[x,y]=route[0];dx=x-moi.x;dy=y-moi.y;const d=Math.hypot(dx,dy)||1;f=1;dx/=d;dy/=d;if(d<7){route.shift();if(!route.length){const p=but;but=null;if(p&&Math.hypot(moi.x-p.x,moi.y-p.y)<52)p.fait()}}}}
  const vit=190*f;moi.v=vit;if(!vit||!ouverte)return;
  const nx=moi.x+dx*vit*dt,ny=moi.y+dy*vit*dt;if(libreA(nx,moi.y))moi.x=nx;if(libreA(moi.x,ny))moi.y=ny;
  moi.a=Math.atan2(dx,-dy);moi.pas+=dt*11*f}
function habit(k,d){const v=av&&av[k];return typeof v==='string'?v:(Perso.PALETTES[k]||[])[v]||d}
function joueur_(){
  const p=moi.v?Math.sin(moi.pas):0,veste=habit('veste','#24508c'),chap=av&&av.chapeau|0,tete=chap?habit('chapeauC','#a83a30'):habit('cheveux','#2b1d12');
  c.strokeStyle='#ffd08a';c.lineWidth=2;c.beginPath();c.ellipse(moi.x,moi.y+3,21,17,0,0,7);c.stroke();
  marcheur(moi.x,moi.y,moi.a,p,veste,tete,1.05)}
function dessin(t_,dt){
  avancer(dt);if(!ouverte)return;const g_=g;c=g_;
  const z=Z,l=390/z,h=VH/z,k=1-Math.pow(.004,dt);cam.x+=(moi.x-cam.x)*k;cam.y+=(moi.y-cam.y)*k;
  const vx=borne(cam.x-l/2,0,VW-l),vy=borne(cam.y-h/2,0,VH2-h);
  g.setTransform(K*z,0,0,K*z,-vx*K*z,-vy*K*z);
  g.drawImage(fond,vx*E,vy*E,l*E,h*E,vx,vy,l,h);
  const vu=(x,y,m)=>x>vx-m&&x<vx+l+m&&y>vy-m&&y<vy+h+m;
  /* l'eau de la fontaine */
  if(vu(585,1000,120))for(let i=0;i<3;i++){const u=(t_*.7+i/3)%1;g.strokeStyle=`rgba(235,252,255,${.7*(1-u)})`;g.lineWidth=1.6;g.beginPath();g.ellipse(585,1000,32+u*48,20+u*30,0,0,7);g.stroke()}
  for(const b of badauds){let[x0,y0]=b.R[b.k],[x1,y1]=b.R[b.k+1],d=Math.hypot(x1-x0,y1-y0);b.u+=b.sens*b.v*dt/d;
    if(b.u>1){if(b.k<b.R.length-2){b.k++;b.u=0}else{b.u=1;b.sens=-1}}else if(b.u<0){if(b.k>0){b.k--;b.u=1}else{b.u=0;b.sens=1}}
    [x0,y0]=b.R[b.k];[x1,y1]=b.R[b.k+1];b.x=x0+(x1-x0)*b.u+b.dx;b.y=y0+(y1-y0)*b.u+b.dy;
    if(vu(b.x,b.y,30)&&!(((b.x-585)/125)**2+((b.y-1000)/90)**2<1))marcheur(b.x,b.y,Math.atan2((x1-x0)*b.sens,-(y1-y0)*b.sens),Math.sin(t_*b.v*.22+b.n)*.7,['#c8402e','#f0ece0','#e8a830','#3a7a5a','#8a4a7a','#54708c'][b.n%6],['#2b1d12','#6b4726','#1c140d','#c9c9c9'][b.n%4],.9)}
  joueur_();
  /* le pointillé du trajet, les mouettes */
  for(let i=2;i<route.length;i+=3)rond(g,route[i][0],route[i][1],3,3,'rgba(255,246,232,.85)');
  if(route.length){const[x,y]=route[route.length-1],u=(t_*1.6)%1;g.strokeStyle=`rgba(255,226,180,${1-u})`;g.lineWidth=2.4;g.beginPath();g.ellipse(x,y,8+u*16,(8+u*16)*.6,0,0,7);g.stroke()}
  for(let i=0;i<14;i++){const x=(al(i)*VW+t_*(14+al(i+2)*22))%VW,y=al(i+9)*VH2+Math.sin(t_*.6+i)*30,q=Math.sin(t_*5+i)*3;if(!vu(x,y,20))continue;g.strokeStyle='rgba(255,255,255,.92)';g.lineWidth=2;g.beginPath();g.moveTo(x-8,y-q);g.quadraticCurveTo(x-3,y-5,x,y);g.quadraticCurveTo(x+3,y-5,x+8,y-q);g.stroke()}
  if(ton.voile){g.globalCompositeOperation='source-atop';g.fillStyle=ton.voile;g.fillRect(vx,vy,l,h);g.globalCompositeOperation='source-over'}
  if(ton.nuit){g.globalCompositeOperation='lighter';for(const[x,y]of o.lum)if(vu(x,y,30))halo(x,y,12+ton.nuit*8,'255,190,100');g.globalCompositeOperation='source-over'}
  g.setTransform(K,0,0,K,0,0);if(etat!=='menu')return;
  /* les enseignes, la porte, la mini-carte, le pouce */
  const ecr=(x,y)=>[(x-vx)*z,(y-vy)*z];
  g.textAlign='center';
  if(!plan){for(const p of PORTES){const[x,y]=ecr(...p.et);if(x<-60||x>450||y<150||y>VH-60||Math.hypot(moi.x-p.x,moi.y-p.y)<52)continue;g.font='500 11px Oswald,sans-serif';const nom=p.nom.split(' · ')[1],w=g.measureText(nom).width+20,X=borne(x,w/2+6,384-w/2);bar(g,X-w/2,y-11,w,22,'#fff6e8',11);g.fillStyle='#1c1008';g.fillText(nom,X,y+4)}}
  let d=g.createLinearGradient(0,0,0,150);d.addColorStop(0,'rgba(5,12,24,.7)');d.addColorStop(1,'rgba(5,12,24,0)');g.fillStyle=d;g.fillRect(0,0,390,150);
  const y0=haut()-36;bar(g,14,y0,96,32,'rgba(7,14,26,.82)',16);g.fillStyle='#ffd08a';g.font='500 14px Oswald,sans-serif';g.fillText(euros(jeu.sous),62,y0+21);
  g.fillStyle='rgba(255,255,255,.75)';g.font='500 11px Oswald,sans-serif';g.fillText('SAC '+jeu.sac.length+'/'+SACS[jeu.taille][2],62,y0+50);
  g.fillStyle='#fff';g.font='300 22px Oswald,sans-serif';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=8;g.fillText(moi.y<420?'La cathédrale':moi.y<760?'Les hauts quartiers':moi.y<1340?'La Grand-Place':moi.y<1480?'Le marché':'Le Vieux Port',195,y0+24);g.shadowBlur=0;
  const m=mini();
  if(plan){const p=grandPlan();g.fillStyle='rgba(5,10,20,.9)';g.fillRect(0,0,390,VH);g.drawImage(vignette,p.x,p.y,p.w,p.h);
    for(const q of PORTES){const x=p.x+q.x/VW*p.w,y=p.y+q.et[1]/VH2*p.h;g.font='500 10px Oswald,sans-serif';const nom=q.nom.split(' · ')[1],w=g.measureText(nom).width+16;bar(g,x-w/2,y-10,w,20,'#fff6e8',10);g.fillStyle='#1c1008';g.fillText(nom,x,y+4)}
    rond(g,p.x+moi.x/VW*p.w,p.y+moi.y/VH2*p.h,6,6,'#ff5a44');g.fillStyle='#fff';g.font='500 13px Oswald,sans-serif';g.fillText('TOUCHE OÙ TU VEUX ALLER',195,p.y+p.h+26);return}
  bar(g,m.x-3,m.y-3,m.w+6,m.h+6,'rgba(6,12,22,.85)',12);g.drawImage(vignette,m.x,m.y,m.w,m.h);g.strokeStyle='#fff';g.lineWidth=1.2;g.strokeRect(m.x+vx/VW*m.w,m.y+vy/VH2*m.h,l/VW*m.w,h/VH2*m.h);rond(g,m.x+moi.x/VW*m.w,m.y+moi.y/VH2*m.h,3.4,3.4,'#ff5a44');
  g.fillStyle='rgba(255,255,255,.8)';g.font='500 9px Oswald,sans-serif';g.fillText('PLAN',m.x+m.w/2,m.y+m.h+15);
  const p=porte();if(p){const q=pastille();bar(g,q.x-q.w/2,q.y-q.h/2,q.w,q.h,'#fff6e8',23);g.fillStyle='#14100c';g.font='500 15px Oswald,sans-serif';g.fillText(p.nom,q.x,q.y+5)}
  if(pouce&&pouce.actif){g.strokeStyle='rgba(255,246,232,.7)';g.lineWidth=2;rond(g,pouce.ox,pouce.oy,52,52,'rgba(6,14,26,.25)');g.beginPath();g.arc(pouce.ox,pouce.oy,52,0,7);g.stroke();rond(g,pouce.x,pouce.y,23,23,'rgba(255,246,232,.92)')}}
const grandPlan=()=>{const h=Math.min(VH-150,350*VH2/VW),w=h*VW/VH2;return{x:(390-w)/2,y:(VH-h)/2,w,h}};
function appui(e,p){
  if(etat!=='menu')return;
  if(plan){const q=grandPlan(),x=(p.x-q.x)/q.w*VW,y=(p.y-q.y)/q.h*VH2;plan=false;if(x<0||y<0||x>VW||y>VH2)return;
    but=PORTES.find(n=>Math.hypot(x-n.x,y-(n.y-70))<110)||null;route=chercher(moi.x,moi.y,but?but.x:x,but?but.y:y);return}
  const m=mini();if(p.x>m.x-8&&p.x<m.x+m.w+8&&p.y>m.y-8&&p.y<m.y+m.h+20){plan=true;route=[];return}
  if(!pouce)pouce={id:e.pointerId,ox:p.x,oy:p.y,x:p.x,y:p.y,actif:false}}
function glisse(e,p){if(!pouce||e.pointerId!==pouce.id)return;pouce.x=p.x;pouce.y=p.y;const dx=p.x-pouce.ox,dy=p.y-pouce.oy,d=Math.hypot(dx,dy);
  if(d>10&&!pouce.actif){pouce.actif=true;route=[];but=null;dire('')}if(d>52){pouce.ox=p.x-dx/d*52;pouce.oy=p.y-dy/d*52}}
function lache(e,annule){if(!pouce||e.pointerId!==pouce.id)return;const q=pouce;pouce=null;if(annule||q.actif||etat!=='menu')return;
  const n=porte(),b=pastille();if(n&&Math.abs(q.ox-b.x)<b.w/2+8&&Math.abs(q.oy-b.y)<b.h/2+8){route=[];vibre(30);n.fait();return}
  /* un simple toucher : on y va à pied ; une enseigne ou une devanture : on y entre */
  const l=390/Z,h=VH/Z,x=borne(cam.x-l/2,0,VW-l)+q.ox/Z,y=borne(cam.y-h/2,0,VH2-h)+q.oy/Z;
  but=PORTES.find(n=>Math.abs(x-n.x)<100&&y<n.y+20&&y>n.y-170&&n.id!=='mer')||(Math.hypot(x-646,y-1905)<80?PORTES[4]:null);
  route=chercher(moi.x,moi.y,but?but.x:x,but?but.y:y)}
return{get ouverte(){return ouverte},entrer,sortir,dessin,appui,glisse,lache,moi,PORTES,libreA,chercher}})();
