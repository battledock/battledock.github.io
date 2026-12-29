/* La pétanque : les fonds peints en haute définition (le panorama qui éclaire la scène) et les cartes de relief des sols. */
'use strict';
window.DecorPetanque=(()=>{
let s=1;const r=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+r()*(b-a);

/* ---------- le panorama : azimut -1,6 à 1,6 rad, hauteur 0 à 0,7 ; l'horizon est en bas ---------- */
function panorama(lieu,L){s=41+lieu*7;const W=L,H=L/4,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.scale(L/4096,L/4096);
 const X=a=>(a/3.2+.5)*4096,Y=e=>1024-e/.7*1024;
 const lg=(y0,y1,...st)=>{const d=g.createLinearGradient(0,y0,0,y1);st.forEach((c,i)=>d.addColorStop(i/(st.length-1),c));return d};
 const F=(c,f)=>{g.fillStyle=c;g.beginPath();f();g.closePath();g.fill()},R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const E=(x,y,a,b,c,o=1,t=0)=>{g.globalAlpha=o;g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,t,0,7);g.fill();g.globalAlpha=1};
 const halo=(x,y,R_,c,o)=>{const d=g.createRadialGradient(x,y,0,x,y,R_);d.addColorStop(0,`rgba(${c},${o})`);d.addColorStop(1,`rgba(${c},0)`);g.fillStyle=d;g.fillRect(x-R_,y-R_,2*R_,2*R_)};
 const jour=lieu===2,SX=X(-.6),SY=Y(.3);
 R(0,0,4096,1024,jour?lg(0,1024,'#2a72c8','#5aa4e0','#b8dcee','#f6ead0'):lg(Y(.7),1024,'#141f52','#35397a','#76508c','#c56a7c','#f59a62','#ffd08a'));
 halo(SX,SY,900,'255,190,110',.55);halo(SX,SY,240,'255,240,200',.9);
 /* les nuages */
 for(let n=0;n<(jour?9:26);n++){const cx=U(0,4096),cy=U(Y(.36),Y(.1)),w=U(120,420),h=w*U(.08,.14),pres=Math.max(0,1-Math.abs(cx-SX)/1600);
  for(let i=0;i<46;i++){const u=U(-1,1),x=cx+u*w,y=cy-(1-u*u)*h*U(0,1),q=U(.25,.6)*w*(1-u*u*.6)*.5;
   E(x,y+q*.12,q,q*.36,jour?'#c8d8ea':`rgb(${120+pres*110|0},${70+pres*50|0},${124-pres*30|0})`,.34);E(x,y+q*.26,q*.8,q*.16,jour?'#ffffff':`rgb(255,${170+pres*60|0},${130+pres*30|0})`,.4)}}
 const crete=(base,amp,pas,coul,bosse)=>{const pts=[];let y=0;for(let x=-10;x<=4110;x+=pas){y=y*.82+U(-1,1)*amp*.22;pts.push([x,Y(base+(bosse?bosse(x):0))+y])}F(coul,()=>{g.moveTo(-10,1030);pts.forEach(p=>g.lineTo(...p));g.lineTo(4110,1030)});return pts};
 if(lieu<2){
  const b=X(.17),colline=x=>.045*Math.exp(-Math.pow((x-b)/330,2));
  crete(.085,36,16,lg(Y(.2),1024,'#8d6494','#c98a8c'),x=>colline(x)*.4+.02*Math.sin(x/310));
  const p=crete(.05,26,9,lg(Y(.17),1024,'#5d3f6e','#8c5a70'),x=>colline(x)*1.05);
  for(let i=0;i<2600;i++){const q=p[r()*p.length|0],y=q[1]+U(6,110);E(q[0]+U(-8,8),y,U(4,11),U(3,7),r()<.5?'#3f2c52':'#6c4668',.55)}
  /* la Bonne Mère : l'église rayée, son clocher et la statue dorée */
  const sol=Y(.05+colline(b)*1.05+.004);g.save();g.translate(b,sol);g.scale(.62,.62);g.translate(-b,-sol);
  R(b-84,sol-22,190,30,'#6a4258');R(b-52,sol-72,128,56,'#c89a82');for(let i=0;i<7;i++)R(b-52,sol-70+i*8,128,3,'#8a5c62');
  for(let i=0;i<6;i++){const x=b-42+i*19;F('#4a2c46',()=>{g.moveTo(x,sol-20);g.lineTo(x,sol-42);g.arc(x+5,sol-42,5,3.14,0);g.lineTo(x+10,sol-20)})}
  F('#a0685c',()=>{g.moveTo(b-56,sol-72);g.lineTo(b+12,sol-96);g.lineTo(b+80,sol-72)});E(b+44,sol-86,24,22,'#b8806c');R(b+43,sol-122,2,16,'#f4c76a');
  R(b-92,sol-150,38,134,'#d2a488');for(let i=0;i<14;i++)R(b-92,sol-146+i*9.500,38,3,'#96646a');R(b-97,sol-158,48,10,'#b88878');R(b-86,sol-196,26,40,'#c89880');
  for(const x of[b-82,b-70])F('#4a2c46',()=>{g.moveTo(x,sol-164);g.lineTo(x,sol-182);g.arc(x+4,sol-182,4,3.14,0);g.lineTo(x+8,sol-164)});
  halo(b-73,sol-222,70,'255,214,120',.85);F('#ffd368',()=>{g.moveTo(b-80,sol-196);g.lineTo(b-75,sol-232);g.lineTo(b-71,sol-232);g.lineTo(b-66,sol-196)});E(b-73,sol-236,5,6,'#ffe59a');R(b-70,sol-226,9,3,'#ffe59a');g.restore();
  /* la ville, deux rangs de façades aux volets clos et aux toits de tuiles */
  for(const[h0,h1,sombre]of[[.022,.062,0],[.008,.04,1]])for(let x=-20;x<4110;){const w=U(34,92),h=U(h0,h1)*1463*(lieu===1?.62:1),y=1010-h,t=r()*4|0;
   const mur=(sombre?['#9a5c50','#b4785c','#7c4a58','#a86850']:['#8a5c74','#a0707c','#74506c','#96646c'])[t];
   R(x,y,w,h+14,lg(y,1024,mur,'#4a2c48'));R(x,y,w*.16,h+14,'rgba(255,190,130,.22)');
   F(sombre?'#8c3c2e':'#7a4050',()=>{g.moveTo(x-3,y+1);g.lineTo(x+w*.16,y-U(7,14));g.lineTo(x+w*.84,y-U(7,14));g.lineTo(x+w+3,y+1)});R(x-3,y,w+6,3,'#e0a080');
   if(r()<.6)R(x+U(8,w-14),y-U(14,26),7,14,'#6a3a44');
   for(let wy=y+9;wy<1002;wy+=17)for(let wx=x+7;wx<x+w-10;wx+=14){const a=r();R(wx,wy,7,11,a>.84?'#ffd27a':'#3a2440');if(a>.84)halo(wx+3,wy+5,13,'255,200,110',.4);else if(a<.4){R(wx-2,wy,2,11,'#5c8c8a');R(wx+7,wy,2,11,'#5c8c8a')}R(wx-1,wy+11,9,2,'#d8a890')}
   x+=w+U(-4,3)}
 }else{
  /* la calanque : falaises de calcaire, pins d'Alep, l'eau turquoise au fond */
  const falaise=(sens,haut,teinte)=>{for(let k=0;k<3;k++){const x0=sens<0?X(-.07-k*.13):X(.1+k*.13),pts=[[x0,1010]];let y=1010;
     for(let i=1;i<=26;i++){const t=i/26;y=1010-Math.pow(t,.6)*(haut+k*.05)*1463+U(-26,26);pts.push([x0+sens*t*760+U(-10,10),y])}pts.push([sens<0?-20:4116,y],[sens<0?-20:4116,1030]);
     g.save();g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.clip();R(0,0,4096,1030,lg(Y(haut+.15),1010,teinte[k],'#a89480'));
     for(let i=0;i<520;i++){const x=U(0,4096),y=U(Y(haut+.2),1010),h=U(20,90);F(r()<.5?'rgba(110,80,70,.22)':'rgba(255,246,226,.3)',()=>{g.moveTo(x,y);g.lineTo(x+U(4,16),y+U(6,20));g.lineTo(x+U(-4,8),y+h);g.lineTo(x-U(3,12),y+h*U(.3,.7))})}
     for(let i=0;i<60;i++){const x=U(0,4096),y=U(Y(haut+.2),1000);R(x,y,U(60,220),U(1.500,4),'rgba(120,86,70,.3)')}
     g.restore();
     for(let i=2;i<pts.length-3;i+=2){const[x,y]=pts[i];if(r()<.75){R(x-2,y-14,4,24,'#5a3e2a');for(let j=0;j<70;j++)E(x+U(-34,34),y-22+U(-16,10)*(1-r()*.5),U(4,10),U(3,6),['#22482e','#3a6a38','#5c8a44'][r()*3|0])}}
     for(let j=0;j<240;j++){const i=1+(r()*24|0),[x,y]=pts[i];E(x+U(-30,30),y+U(20,260),U(4,13),U(3,8),r()<.6?'#40653a':'#668450',.85)}}};
  R(0,Y(.028),4096,40,lg(Y(.028),1024,'#1ea2b8','#7fe0d4'));for(let i=0;i<500;i++)R(U(0,4096),U(Y(.027),1018),U(6,34),2,'rgba(255,255,255,.7)');
  falaise(-1,.11,['#e8d8c0','#f2e6d0','#fbf0da']);falaise(1,.14,['#cdbfae','#dccdb8','#eadbc4'])}
 if(lieu===1){
  R(0,Y(.012),4096,30,lg(Y(.012),1024,'#c87c80','#4a3a6c'));
  for(let i=0;i<46;i++){const x=U(0,4096),y=1012+U(-6,6),l=U(46,110),h=U(90,230);F('#f0e4d8',()=>{g.moveTo(x-l/2,y-14);g.lineTo(x+l/2,y-18);g.lineTo(x+l*.34,y);g.lineTo(x-l*.36,y)});R(x-l*.4,y-6,l*.74,4,'#2c3f68');
   R(x-1.500,y-h,3,h-14,'#3a2a48');g.strokeStyle='rgba(58,42,72,.6)';g.lineWidth=1;g.beginPath();g.moveTo(x-l/2,y-14);g.lineTo(x,y-h);g.lineTo(x+l/2,y-18);g.stroke();if(r()<.4)F('#e8d8c8',()=>{g.moveTo(x+3,y-h+10);g.lineTo(x+l*.34,y-24);g.lineTo(x+3,y-24)})}}
 if(lieu===0){
  /* les platanes : troncs à l'écorce tachetée, ramures et milliers de feuilles */
  const feuille=(x,y,t,c)=>{g.save();g.translate(x,y);g.rotate(U(0,6.3));F(c,()=>{for(let i=0;i<10;i++){const a=i*.628,q=t*(i%2?.5:1);i?g.lineTo(Math.cos(a)*q,Math.sin(a)*q):g.moveTo(q,0)}});g.restore()};
  const touffe=(x,y,R_,n)=>{const clair=Math.max(0,1-Math.abs(x-SX)/1500);for(let i=0;i<n;i++){const a=U(0,6.3),d=Math.sqrt(r())*R_,px=x+Math.cos(a)*d*1.35,py=y+Math.sin(a)*d*.75,h=(py-y)/R_;
    feuille(px,py,U(7,14),h<-.3&&r()<.5?['#b09028','#d8ac38','#8a8c2c'][r()*3|0]:h>.2?['#142a1c','#1c3420','#243c22'][r()*3|0]:['#2c4a26','#3c5c2a','#586e2a',clair>.5?'#c89c34':'#46602c'][r()*4|0])}};
  for(const a of[-1.25,-.8,-.25,.25,.72,1.2]){const x=X(a)+U(-14,14),ep=Math.abs(a)<.4?15:24;
   const tronc=()=>{g.moveTo(x-ep*1.5,1024);g.quadraticCurveTo(x-ep*.9,960,x-ep*.8,840);g.lineTo(x-ep*.55,560);g.lineTo(x+ep*.55,560);g.lineTo(x+ep*.8,840);g.quadraticCurveTo(x+ep*.9,960,x+ep*1.5,1024)};
   F('#a08c6c',tronc);g.save();g.beginPath();tronc();g.closePath();g.clip();for(let i=0;i<170;i++)E(x+U(-ep,ep),U(560,1024),U(3,ep*.6),U(6,22),['#d8c8a0','#77674e','#5a5240','#bca882'][r()*4|0]);R(x-ep*2,540,ep*4,500,(()=>{const d=g.createLinearGradient(x-ep,0,x+ep,0);d.addColorStop(0,'rgba(255,190,110,.4)');d.addColorStop(.45,'rgba(0,0,0,0)');d.addColorStop(1,'rgba(20,10,30,.6)');return d})());g.restore();
   g.strokeStyle='#6c5a44';g.lineCap='round';for(const d of[-1,1,-.4,.5]){g.lineWidth=U(7,13);g.beginPath();g.moveTo(x,640);g.quadraticCurveTo(x+d*70,560,x+d*U(100,210),U(420,540));g.stroke()}}
  for(let i=0;i<150;i++){const a=U(-1.6,1.6),bord=Math.min(1,Math.max(0,(Math.abs(a)-.1)/.22)),e=U(.13+(1-bord)*.14,.62);touffe(X(a),Y(e),U(46,110),150)}
  for(let i=0;i<26;i++){const a=(r()<.5?-1:1)*U(.2,1.5);touffe(X(a),Y(U(.1,.19)),U(40,70),90)}
 }
 /* la brume au ras de l'horizon */
 R(0,Y(.04),4096,70,lg(Y(.04),1024,'rgba(255,200,150,0)',jour?'rgba(246,234,208,.7)':'rgba(236,150,110,.62)'));
 return c}

/* ---------- la carte de relief du sol : couleur et hauteur, raccordable, 2 m de côté ---------- */
function relief(lieu,N){s=97+lieu*11;const px=new Uint8Array(N*N*4),h=new Float32Array(N*N),col=new Float32Array(N*N*3);
 const bruit=(f,g_)=>{const t=new Float32Array(f*f);for(let i=0;i<t.length;i++)t[i]=r();return(x,y)=>{const u=x/N*f,v=y/N*f,i=u|0,j=v|0,a=u-i,b=v-j,q=a*a*(3-2*a),w=b*b*(3-2*b),T=(i,j)=>t[(j%f)*f+i%f];return(T(i,j)*(1-q)+T(i+1,j)*q)*(1-w)+(T(i,j+1)*(1-q)+T(i+1,j+1)*q)*w}};
 const gros=bruit(5),moyen=bruit(19),fin=bruit(96),grain=bruit(256),sens=bruit(4);
 const fond=[[[150,106,66],[196,156,104]],[[118,104,100],[166,148,130]],[[204,164,108],[246,214,152]]][lieu];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,t=Math.max(0,Math.min(1,(gros(x,y)*.6+moyen(x,y)*.4-.3)*2.2)),g=grain(x,y),f=fin(x,y);
  h[i]=.18+.16*moyen(x,y)+.08*f+.05*g;if(lieu===2)h[i]+=.2*Math.pow(.5+.5*Math.sin((y/N*17+sens(x,y)*2.4)*6.2832),2);
  const k=.86+.28*g+(f-.5)*.18;for(let c=0;c<3;c++)col[i*3+c]=(fond[0][c]*(1-t)+fond[1][c]*t)*k}
 const tons=[[[180,138,94],[208,172,126],[156,116,82],[220,192,152],[168,138,110]],[[150,140,136],[190,178,164],[110,100,104],[212,200,186],[132,108,96]],[[224,200,164],[248,236,212],[184,150,112],[236,184,156],[150,128,108]]][lieu];
 const n=[3200,3800,1500][lieu]*(N/1024)**2;
 for(let k=0;k<n;k++){const cx=r()*N,cy=r()*N,gr=r(),a=(3+gr*gr*gr*(lieu===2?15:13))*N/1024,b=a*U(.55,.9),an=U(0,3.14),co=Math.cos(an),si=Math.sin(an),t=tons[r()*tons.length|0],ht=.35+.55*(a/(18*N/1024))+r()*.1,lum=U(.82,1.14),R_=Math.ceil(a);
  for(let dy=-R_;dy<=R_;dy++)for(let dx=-R_;dx<=R_;dx++){let u=(dx*co+dy*si)/a,v=(-dx*si+dy*co)/b;const d=u*u+v*v;if(d>=1)continue;
   const x=((cx+dx|0)+N)%N,y=((cy+dy|0)+N)%N,i=y*N+x,z=.2+ht*Math.pow(1-d,.45)+(fin(x,y)-.5)*.12;if(z<=h[i])continue;h[i]=z;const m=lum*(.9+.2*grain(x,y));for(let c=0;c<3;c++)col[i*3+c]=t[c]*m}}
 for(let i=0;i<N*N;i++){px[i*4]=Math.min(255,col[i*3]);px[i*4+1]=Math.min(255,col[i*3+1]);px[i*4+2]=Math.min(255,col[i*3+2]);px[i*4+3]=Math.min(255,h[i]*255)}
 return px}
return{panorama,relief}})();
