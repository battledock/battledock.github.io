/* Le bateau en volume, pour la mer de La Grande Sortie : il pointe vraiment dans toutes les directions.
   Repère du bateau : x vers la proue, y vers tribord, z vers le haut. Ne sert qu'à sortie.js. */
(()=>{
const KY=.46,KZ=.93,TAU=Math.PI*2,VD=[0,KZ/Math.hypot(KZ,KY),KY/Math.hypot(KZ,KY)];
const rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const teinte=(c,l)=>{const a=rgb(c),v=l<0?[12,28,50]:[255,246,228],t=Math.min(1,Math.abs(l));return`rgb(${a.map((x,i)=>x+(v[i]-x)*t|0).join(',')})`};
const LUM=[-.55,.35,.76];
const lisse=t=>t<0?0:t>1?1:t*t*(3-2*t);

/* les coques : demi-largeur et hauteur du plat-bord le long du bateau (u : 0 à la poupe, 1 à la proue) */
const FORMES={
 pointu:{L:142,B:27,h:33,larg:u=>Math.pow(Math.sin(Math.PI*(.04+.92*u)),.6),tont:u=>12*Math.pow(Math.abs(u-.45)*2,2.2)},
 chalutier:{L:150,B:31,h:23,larg:u=>u<.55?.86+.14*lisse(u/.3):Math.pow(Math.cos((u-.55)/.45*Math.PI/2),.62),tont:u=>11*lisse((u-.55)/.45)},
 goelette:{L:166,B:28,h:22,larg:u=>u<.5?.68+.32*lisse(u/.45):Math.pow(Math.cos((u-.5)/.5*Math.PI/2),.75),tont:u=>8*Math.pow(Math.abs(u-.5)*2,2.4)+(u<.22?7:0)},
 yacht:{L:158,B:29,h:21,larg:u=>u<.45?.9+.1*lisse(u/.45):Math.pow(Math.cos((u-.45)/.55*Math.PI/2),.7),tont:u=>6*lisse((u-.5)/.5)}};
/* le galbe : [hauteur, largeur] de la flottaison au plat-bord, et ce que peint chaque virure */
const NIV=[[0,.6],[.1,.76],[.2,.87],[.3,.93],[.4,.965],[.45,.975],[.55,.99],[.66,1.005],[.77,1.015],[.8,1.02],[.95,1.035],[1,1.04]];
const PEINT=['carene','carene','carene','carene','blanc','coque','coque','coque','liston','bande','bois'];

const spline=(a,b,c,d)=>(-a+9*b+9*c-d)/16;
const FIN=[],PFIN=[];
for(let k=0;k<NIV.length-1;k++){const a=NIV[Math.max(0,k-1)],b=NIV[k],c=NIV[k+1],d=NIV[Math.min(NIV.length-1,k+2)];
 FIN.push(b,[(b[0]+c[0])/2,spline(a[1],b[1],c[1],d[1])]);PFIN.push(PEINT[k],PEINT[k])}
FIN.push(NIV[NIV.length-1]);
/* le vernis : la teinte, un reflet de soleil serré, et le ciel qui glisse sur les flancs vus de biais */
const H_V=(()=>{const h=LUM.map((v,i)=>v+VD[i]),l=Math.hypot(...h);return h.map(v=>v/l)})();
const vernis=(col,l,n,soir)=>{let c=rgb(col);const v=l<0?[8,22,44]:[255,240,214],t=Math.min(1,Math.abs(l));c=c.map((x,i)=>x+(v[i]-x)*t);
 const face=Math.max(0,n[0]*VD[0]+n[1]*VD[1]+n[2]*VD[2]),r=[0,1,2].map(i=>2*face*n[i]-VD[i]),
  ciel=r[2]>0?(soir>.3?[255,178,128]:[170,212,255]):[24,92,128],f=.03+.5*Math.pow(1-face,3),
  s=Math.max(0,n[0]*H_V[0]+n[1]*H_V[1]+n[2]*H_V[2]),eclat=Math.pow(s,60)*.85+Math.pow(s,9)*.22,bande=Math.exp(-Math.pow((r[2]-.1)*11,2))*.34;
 const gris=(c[0]+c[1]+c[2])/3;c=c.map(x=>Math.max(0,gris+(x-gris)*1.18));
 return`rgb(${c.map((x,i)=>{x+=(ciel[i]-x)*f;x+=(255-x)*bande;return Math.min(255,x+(255-x)*eclat)|0}).join(',')})`};

const choix=(c,depart,propre)=>c&&c!==depart?c:propre;
function couleurs(o){const m=o.modele||'pointu';
 if(m==='chalutier')return{coque:choix(o.coque,'#f1ede2','#24507e'),carene:choix(o.carene,'#a83a2c','#b83c32'),bande:null,liston:'#f4ecd8',dedans:'#a9794c'};
 if(m==='goelette')return{coque:choix(o.coque,'#f1ede2','#6a3018'),carene:choix(o.carene,'#a83a2c','#175058'),bande:null,liston:'#e8b73c',dedans:'#b98658'};
 if(m==='yacht')return{coque:choix(o.coque,'#f1ede2','#f6f8fa'),carene:choix(o.carene,'#a83a2c','#17324f'),bande:null,liston:'#d9a84a',dedans:'#c9a06c'};
 return o}

/* la voile peinte à plat, avec les mêmes dessins qu'au chantier : toile, motif, emblème */
const CADRE=[60,150,310,270];
function peindreToile(o,emb){const c=document.createElement('canvas');c.width=CADRE[2]*2;c.height=CADRE[3]*2;const q=c.getContext('2d');q.scale(2,2);q.translate(-CADRE[0],-CADRE[1]);
 const F=(d,f)=>{q.fillStyle=f;q.fill(new Path2D(d))},t=o.toile,m=o.teinte;
 const d=q.createLinearGradient(76,0,350,0);d.addColorStop(0,teinte(t,-.12));d.addColorStop(.25,teinte(t,.3));d.addColorStop(.65,t);d.addColorStop(1,teinte(t,-.15));q.fillStyle=d;q.fillRect(...CADRE);
 if(o.motif==='bandes')for(let i=0;i<3;i++)F(`M40 ${318+i*24} C150 ${340+i*24} 280 ${326+i*24} 380 ${288+i*24} L380 ${298+i*24} C280 ${336+i*24} 150 ${350+i*24} 40 ${329+i*24}Z`,m);
 if(o.motif==='pointe'){F('M60 150 L180 150 L180 228 C140 236 100 232 60 222Z',m);F('M60 234 C110 246 170 248 210 238 L220 250 C160 262 100 260 60 248Z',m)}
 if(o.motif==='raies')for(let i=0;i<7;i++)F(`M${96+i*40} 150 C${74+i*40} 250 ${66+i*40} 330 ${72+i*40} 420 L${91+i*40} 420 C${85+i*40} 330 ${93+i*40} 250 ${115+i*40} 150Z`,m);
 if(o.motif==='damier')for(let j=0;j<9;j++)for(let i=0;i<11;i++)if((i+j)%2){q.fillStyle=m;q.fillRect(70+i*27,160+j*29,27,29)}
 /* les coutures */
 for(let i=0;i<10;i++){const x=104+i*27;q.lineWidth=1.3;for(const[dx,col]of[[0,'rgba(110,80,48,.28)'],[2,'rgba(255,255,255,.45)']]){q.strokeStyle=col;q.stroke(new Path2D(`M${x+26+dx} ${150+i*24} C${x+4+dx} 250 ${x-6+dx} 330 ${x-2+dx} 420`))}}
 q.save();q.beginPath();q.rect(...CADRE);q.clip();Pbr.poser(q,'toile',...CADRE,.55,.7);q.restore();
 if(emb)q.drawImage(emb,0,0,132,108,168-70,306-57,140,114);
 return c}

function creer(o){
 const nomF=o.modele||'pointu',f=FORMES[nomF],c=couleurs(o),B={o,c,f,nom:nomF,toile:null};
 B.toile=peindreToile(o);
 if(o.embleme&&o.embleme!=='aucun'&&window.Quai){const im=new Image();im.onload=()=>B.toile=peindreToile(o,im);im.src=Quai.vignette('embleme',o.embleme,o.motif==='uni'&&o.teinte===o.toile?teinte(o.toile,-.4):o.teinte)}
 return B}

/* s : {a cap, g gîte, v vitesse de 0 à 1, vire vitesse de rotation, calme durée à l'arrêt, soir 0 à 1, marin, houle} */
function dessine(g,B,x,y,t,s){
 g.save();g.translate(x,y);g.scale(1.1,1.1);g.translate(-x,-y);
 const{f,c,o,nom}=B,L=f.L,fx=Math.sin(s.a),fy=-Math.cos(s.a),rx=Math.cos(s.a),ry=Math.sin(s.a);
 const gite=s.g||0,tang=Math.sin(t*1.9)*.025+s.v*.03;
 const M=(px,py,pz)=>{const zz=pz+py*gite+px*tang;return[px*fx+py*rx,px*fy+py*ry,zz]};
 const E=w=>[x+w[0],y+w[1]*KY-w[2]*KZ-(s.houle||0)],P=(a,b,d)=>E(M(a,b,d)),prof=w=>w[1]*VD[1]+w[2]*VD[2];
 const poly=(pts,col,bord)=>{g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();if(bord!==0){g.strokeStyle=col;g.lineWidth=.7;g.stroke()}};
 const trait=(pts,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};
 const eclaire=(a,b,d)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;return n.map(k=>k/l)};
 /* les stations de la coque */
 const N=44,st=[];for(let i=0;i<=N;i++){const u=i/N,w=f.larg(u)*f.B,h=f.h+f.tont(u),px=(u-.5)*L;st.push({px,w,h,u})}
 const pt=(i,cote,k)=>{const q=st[i],[hz,wl]=FIN[k],rec=(q.u-.5)*-L*.24*Math.pow(1-hz,1.8);return M(q.px+rec,cote*q.w*wl,q.h*hz)};
 const TON={carene:c.carene,blanc:'#f4ecd8',coque:c.coque,liston:c.liston,bande:c.bande||c.coque,bois:'#b98658'},bandes=PFIN.map(k=>TON[k]),V=FIN.length-1;
 /* le pont, puis les flancs qui nous font face */
 const bord=cote=>st.map((q,i)=>E(pt(i,cote,V)));
 const contour=[...bord(1),...bord(-1).reverse()];
 poly(contour,teinte(c.dedans,-.28));
 const plat=(q,cote)=>P(q.px*.93,cote*q.w*.82,q.h*.8),sol=st.map(q=>plat(q,1)).concat(st.map(q=>plat(q,-1)).reverse());
 for(const cote of[-1,1])for(let i=1;i<N-1;i++){const n=M(0,-cote,0);if(n[1]<=0)continue;poly([E(pt(i,cote,V)),E(pt(i+1,cote,V)),plat(st[i+1],cote),plat(st[i],cote)],c.dedans);if(i%5===0)trait([E(pt(i,cote,V)),plat(st[i],cote)],'rgba(10,30,50,.35)',1)}
 poly(sol,teinte(c.dedans,.06));
 const plan=(o0,ux,uy,k)=>[ux[0]*k,ux[1]*k,uy[0]*k,uy[1]*k,o0[0],o0[1]];
 {const o0=P(0,0,f.h*.8),a=P(1,0,f.h*.8),b=P(0,1,f.h*.8);g.save();g.beginPath();sol.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.clip();Pbr.poser(g,'bois',x-200,y-200,400,400,.55,1,plan(o0,[a[0]-o0[0],a[1]-o0[1]],[b[0]-o0[0],b[1]-o0[1]],.3));g.restore()}
 for(const k of[-.62,-.31,0,.31,.62])trait(st.slice(4,-4).map(q=>P(q.px*.93,k*q.w*.82,q.h*.8)),'rgba(12,30,48,.22)',.6);
 {const a=P(-L*.45,-f.B,f.h),b=P(L*.45,f.B,f.h),d=g.createLinearGradient(a[0],a[1],b[0]+.01,b[1]);d.addColorStop(.2,'rgba(255,255,255,0)');d.addColorStop(.48,'rgba(255,250,232,.28)');d.addColorStop(.6,'rgba(255,255,255,0)');poly(sol,d,0)}
 {const q=st[Math.round(.6*N)];trait([P(q.px,q.w*.92,q.h*.9),P(q.px,-q.w*.92,q.h*.9)],'#c29164',4)}
 const flancs=[];
 for(const cote of[-1,1])for(let i=0;i<N;i++)for(let k=0;k<V;k++){
  const a=pt(i,cote,k),b=pt(i+1,cote,k),d=pt(i+1,cote,k+1),e=pt(i,cote,k+1);let n=eclaire(a,b,e);const dehors=M(0,cote,0);if(n[0]*dehors[0]+n[1]*dehors[1]<0)n=n.map(v=>-v);
  if(n[0]*VD[0]+n[1]*VD[1]+n[2]*VD[2]<=0)continue;
  const l=n[0]*LUM[0]+n[1]*LUM[1]+n[2]*LUM[2];flancs.push([prof(a)+prof(d),[a,b,d,e].map(E),vernis(bandes[k],(l-.3)*.6-.24*Math.pow(1-FIN[k][0],2)+(PFIN[k]==='liston'?.1:0),n,s.soir)])}
 /* le tableau arrière */
 if(st[0].w>4){const n=[-fx,-fy,0];if(n[1]*VD[1]>0)for(let k=0;k<V;k++){const q=[pt(0,-1,k),pt(0,1,k),pt(0,1,k+1),pt(0,-1,k+1)];flancs.push([prof(q[0])+prof(q[2]),q.map(E),vernis(bandes[k],-.12,n,s.soir)])}}
 flancs.sort((a,b)=>a[0]-b[0]);for(const q of flancs)poly(q[1],q[2]);
 for(const cote of[-1,1]){if(M(0,cote,0)[1]<=.05)continue;const o0=P(0,cote*f.B,0),a=P(1,cote*f.B,0),b=P(0,cote*f.B,-1);
  g.save();g.beginPath();st.forEach((q,i)=>{const p=E(pt(i,cote,V));i?g.lineTo(...p):g.moveTo(...p)});for(let i=N;i>=0;i--)g.lineTo(...E(pt(i,cote,0)));g.closePath();g.clip();
  Pbr.poser(g,'bois',x-200,y-200,400,400,.3,1,plan(o0,[a[0]-o0[0],a[1]-o0[1]],[b[0]-o0[0],b[1]-o0[1]],.34));g.restore()}
 /* plat-bord, écume de flottaison */
  for(const cote of[-1,1]){const dehors=M(0,cote,0);if(dehors[1]<-.05)continue;
  for(const[k,col,ep]of[[4,'rgba(30,14,10,.16)',.6],[12,'rgba(30,40,60,.14)',.6],[14,'rgba(30,40,60,.14)',.6]])trait(st.map((q,i)=>E(pt(i,cote,k))).slice(1,-1),col,ep);
  trait(st.map((q,i)=>E(pt(i,cote,16))),c.liston,1.4);trait(st.map((q,i)=>E(pt(i,cote,16))).slice(3,-3).map(p=>[p[0],p[1]-.5]),'rgba(255,255,255,.55)',.5);
  /* la coulée de lumière sur le vernis, qui glisse doucement avec le roulis */
  const vu=lisse(dehors[1]*1.6);if(vu>0){const haut=st.map((q,i)=>E(pt(i,cote,19))),x0=haut[0][0],x1=haut[N][0],d=g.createLinearGradient(x0,0,x1+.01,0),m=.5+Math.sin(t*.7)*.14+gite*1.5,au=v=>Math.max(0,Math.min(1,v));
   d.addColorStop(au(m-.22),'rgba(255,255,255,0)');d.addColorStop(au(m),`rgba(255,255,255,${.95*vu})`);d.addColorStop(au(m+.22),'rgba(255,255,255,0)');
   trait(haut.slice(2,-2),d,2.4);trait(st.map((q,i)=>E(pt(i,cote,11))).slice(5,-5),d,.8)}}
 for(const cote of[-1,1]){const l=bord(cote);trait(l,'#6e4a32',3.6);trait(l.map(p=>[p[0],p[1]-.6]),'#b98658',2);trait(l.map(p=>[p[0],p[1]-1.3]),'#f0cf9c',.7);trait(l.slice(8,-8).map(p=>[p[0],p[1]-1.7]),'rgba(255,255,255,.75)',.5)}
  {const cote=M(0,1,0)[1]>0?1:-1,face=Math.abs(M(0,1,0)[1]);
  if(face>.3){const sur=(i,z)=>E(pt(i,cote,z));
   if(o.dorure&&o.dorure!=='aucune')trait(st.map((q,i)=>sur(i,18)).slice(2,-2),'#ffe2a0',1.8);
   if(o.frise&&o.frise!=='aucune')for(let i=6;i<N-4;i+=5){const p=sur(i,14);g.fillStyle=c.liston;g.beginPath();g.moveTo(p[0],p[1]-3);g.lineTo(p[0]+2.6,p[1]);g.lineTo(p[0],p[1]+3);g.lineTo(p[0]-2.6,p[1]);g.fill()}
   if(s.marque&&face>.6){const p=sur(Math.round(N*.8),6);g.drawImage(s.marque,p[0]-8,p[1]-6.5,16,13)}}}
 /* le nom, sur le flanc qu'on voit */
 {const cote=M(0,1,0)[1]>0?1:-1,face=Math.abs(M(0,1,0)[1]);if(face>.45){let p=P(-L*.2,cote*st[Math.round(N*.29)].w*.99,f.h*(nom==='pointu'?.3:.6)),q=P(L*.2,cote*st[Math.round(N*.71)].w*.99,f.h*(nom==='pointu'?.3:.6));if(p[0]>q[0])[p,q]=[q,p];const dx=q[0]-p[0],dy=q[1]-p[1],lg=Math.hypot(dx,dy);
   if(lg>24){g.save();g.translate((p[0]+q[0])/2,(p[1]+q[1])/2);g.rotate(Math.atan2(dy,dx));g.font='700 9px Oswald';g.textAlign='center';g.textBaseline='middle';g.fillStyle=nom==='pointu'?o.nomC:(rgb(c.coque).reduce((a,v)=>a+v,0)<420?'#fff4dc':'#14283a');g.globalAlpha=lisse((face-.45)*3);g.strokeStyle=nom==='pointu'?'rgba(255,250,235,.85)':'rgba(10,20,30,.45)';g.lineWidth=1.1;g.lineJoin='round';g.strokeText(o.nom,0,0,lg*.9);g.fillText(o.nom,0,0,lg*.9);g.restore();g.textBaseline='alphabetic'}}}
 /* ---- ce qui est sur le pont, du plus loin au plus près ---- */
 let devant=-1e9;
 const obj=[],met=(px,py,pz,fn)=>obj.push([prof(M(px,py,pz)),fn]);
 const boite=(x0,x1,demi,z0,z1,col,toit,vitres)=>{met((x0+x1)/2,0,(z0+z1)/2,()=>{
  const C=(a,b,d)=>M(a,b,d),faces=[[[x1,-demi],[x1,demi],[fx,fy]],[[x0,demi],[x0,-demi],[-fx,-fy]],[[x0,-demi],[x1,-demi],[-rx,-ry]],[[x1,demi],[x0,demi],[rx,ry]]];
  for(const[a,b,n]of faces){if(n[1]<=.02)continue;const q=[C(a[0],a[1],z0),C(b[0],b[1],z0),C(b[0],b[1],z1),C(a[0],a[1],z1)].map(E),l=n[0]*LUM[0]+n[1]*LUM[1];poly(q,teinte(col,l*.3-.05));
   if(vitres){const m=(u,v)=>{const bas=[q[0][0]+(q[1][0]-q[0][0])*u,q[0][1]+(q[1][1]-q[0][1])*u],ht=[q[3][0]+(q[2][0]-q[3][0])*u,q[3][1]+(q[2][1]-q[3][1])*u];return[bas[0]+(ht[0]-bas[0])*v,bas[1]+(ht[1]-bas[1])*v]};for(let i=0;i<vitres;i++){const u=(i+.18)/vitres,w=.64/vitres;poly([m(u,.42),m(u+w,.42),m(u+w,.82),m(u,.82)],s.soir>.3?'#ffe2a0':'#3f86a8')}}}
  poly([C(x0,-demi,z1),C(x1,-demi,z1),C(x1,demi,z1),C(x0,demi,z1)].map(E),toit)})};
 const mat=(px,z0,z1,w,col)=>met(px,0,(z0+z1)/2,()=>{trait([P(px,0,z0),P(px,0,z1)],'#5f4028',w);trait([P(px,-.8,z0),P(px,-.8,z1)],col||'#c8975f',w*.45);const p=P(px,0,z1+2);g.fillStyle='#e8b73c';g.beginPath();g.arc(p[0],p[1],2.2,0,TAU);g.fill()});
 const hauban=(a,b)=>met((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,()=>trait([P(...a),P(...b)],'rgba(30,30,44,.6)',.7));
 const fanion=(px,hz)=>met(px,0,hz+4,()=>{if(o.fanion==='aucun')return;const dir=s.v>.12?s.a+Math.PI:2.3,L2=24,h=[],b=[];for(let i=0;i<=7;i++){const k=i/7,on=Math.sin(t*(7+s.v*6)-i*1.1)*3.4*k,wx=Math.sin(dir)*k*L2+Math.cos(dir)*on,wy=-Math.cos(dir)*k*L2+Math.sin(dir)*on,p=M(px,0,hz),haut=(o.fanion==='carre'?4:4*(1-k)+.4),mid=haut;h.push(E([p[0]+wx,p[1]+wy,p[2]+mid-k*3*(1-s.v)]));b.push(E([p[0]+wx,p[1]+wy,p[2]-mid-k*3*(1-s.v)]))}poly(h.concat(b.reverse()),o.fanionC)});
 /* la voile : une toile tendue entre trois points, qui se gonfle, claque et pend */
 const voile=(A,Bp,Cp,tex,uv,phase)=>{
  const repos=1-lisse(s.v*3),claque=Math.min(1,Math.abs(s.vire||0)*.5)+repos*.35,plein=lisse(s.v*1.4);
  const n=6,cote=A.sens;
  const S=(i,j)=>{const a=i/n,b=j/n,d=1-a-b,env=27*a*b*d;let px=A[0]*d+Bp[0]*a+Cp[0]*b-4*a*b*L*.09,py=A[1]*d+Bp[1]*a+Cp[1]*b,pz=A[2]*d+Bp[2]*a+Cp[2]*b-4*b*d*7;
   py+=cote*env*(6+17*plein)+Math.sin(t*11+px*.14+pz*.1+phase)*claque*3.6*(.25+b)*Math.min(1,env+a*.5);pz-=repos*env*3;return M(px,py,pz)};
  const tri=[];for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){tri.push([[i,j],[i+1,j],[i,j+1]]);if(i+j<n-1)tri.push([[i+1,j],[i+1,j+1],[i,j+1]])}
  const coins=[S(0,0),S(n,0),S(0,n)],fond=(prof(coins[0])+prof(coins[1])+prof(coins[2]))/3+prof(M(0,0,0))*0;
  const bords=[];for(let i=0;i<=n;i++)bords.push(E(S(i,0)));for(let i=1;i<=n;i++)bords.push(E(S(n-i,i)));for(let i=n-1;i>0;i--)bords.push(E(S(0,i)));
  devant=Math.max(devant,fond+2,prof(M((A[0]+Bp[0])/2,(A[1]+Bp[1])/2,(A[2]+Bp[2])/2+1))+2);
  obj.push([fond,()=>{
   for(const tr of tri){const p=tr.map(([i,j])=>E(S(i,j))),s0=tr.map(([i,j])=>{const a=i/n,b=j/n,d0=1-a-b;return[(uv[0][0]*d0+uv[1][0]*a+uv[2][0]*b-4*a*b*30-CADRE[0])*2,(uv[0][1]*d0+uv[1][1]*a+uv[2][1]*b+4*b*d0*20-CADRE[1])*2]});
    const cx=(p[0][0]+p[1][0]+p[2][0])/3,cy=(p[0][1]+p[1][1]+p[2][1])/3,q=p.map(v=>{const dx=v[0]-cx,dy=v[1]-cy,l=Math.hypot(dx,dy)||1;return[v[0]+dx/l*1.1,v[1]+dy/l*1.1]});
    const[[u0,v0],[u1,v1],[u2,v2]]=s0,den=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0);if(!den)continue;
    const a=((p[1][0]-p[0][0])*(v2-v0)-(p[2][0]-p[0][0])*(v1-v0))/den,b=((p[1][1]-p[0][1])*(v2-v0)-(p[2][1]-p[0][1])*(v1-v0))/den,cc=((p[2][0]-p[0][0])*(u1-u0)-(p[1][0]-p[0][0])*(u2-u0))/den,dd=((p[2][1]-p[0][1])*(u1-u0)-(p[1][1]-p[0][1])*(u2-u0))/den;
    g.save();g.beginPath();g.moveTo(...q[0]);g.lineTo(...q[1]);g.lineTo(...q[2]);g.closePath();g.clip();g.transform(a,b,cc,dd,p[0][0]-a*u0-cc*v0,p[0][1]-b*u0-dd*v0);g.drawImage(tex,0,0);g.restore()}
   const xs=bords.map(p=>p[0]),ys=bords.map(p=>p[1]),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),
    d=g.createLinearGradient(x0,y0+(y1-y0)*.2,x1,y1-(y1-y0)*.2);d.addColorStop(0,'rgba(44,24,36,.3)');d.addColorStop(.36,'rgba(255,240,214,.08)');d.addColorStop(.6,'rgba(255,240,214,0)');d.addColorStop(1,'rgba(44,24,36,.34)');poly(bords,d,0);
   const h=g.createLinearGradient(0,y0+(y1-y0)*.6,0,y1);h.addColorStop(0,'rgba(60,30,30,0)');h.addColorStop(1,'rgba(60,30,30,.3)');poly(bords,h,0)}]);
  /* les bords cousus */
  for(const[de,vers]of[[[0,0],[n,0]],[[n,0],[0,n]],[[0,n],[0,0]]])for(let i=0;i<n;i++){const P0=[de[0]+(vers[0]-de[0])*i/n,de[1]+(vers[1]-de[1])*i/n],P1=[de[0]+(vers[0]-de[0])*(i+1)/n,de[1]+(vers[1]-de[1])*(i+1)/n],a=S(...P0),b=S(...P1);obj.push([(prof(a)+prof(b))/2+.6,()=>trait([E(a),E(b)],'rgba(255,252,240,.85)',1.1)])}};
 /* la voile prend le vent sur le côté : jamais à plat dans l'axe, pour qu'on la voie toujours */
 const la=Math.abs(Math.sin(s.a+.8)),lb=Math.abs(Math.sin(s.a-.8));if(B.cap===undefined)B.cap=B.bord=la>=lb?1:-1;if(la>lb+.25)B.cap=1;else if(lb>la+.25)B.cap=-1;B.bord+=(B.cap-B.bord)*.14;
 const br=.8*B.bord*(1-.85*Math.abs(Math.sin(s.a))),tourne=(px,py,pz,pivot)=>{const dx=px-pivot;return[pivot+dx*Math.cos(br),py+dx*Math.sin(br)*(dx<0?1:1),pz]};
 /* le marin vit sur le pont : il tient la barre quand ça avance, se cramponne au mât quand ça force, et vaque quand le bateau dort.
    Ses pieds sont au fond de la coque ; tout ce qui passe sous le plat-bord le plus proche est caché. */
 const creux=()=>{const rim=[bord(1),bord(-1)],xs=rim[0].concat(rim[1]).map(p=>p[0]),a=Math.min(...xs),z=Math.max(...xs),bas=[];
  for(let i=0;i<=36;i++){const X=a+(z-a)*(.004+.992*i/36);let m=-1e9;for(const l of rim)for(let k=1;k<l.length;k++){const p=l[k-1],q=l[k];if((X-p[0])*(X-q[0])<=0&&p[0]!==q[0])m=Math.max(m,p[1]+(q[1]-p[1])*(X-p[0])/(q[0]-p[0]))}if(m>-1e9)bas.push([X,m])}
  if(bas.length<2)return;g.beginPath();g.moveTo(a-60,y-500);g.lineTo(a-60,bas[0][1]);for(const p of bas)g.lineTo(...p);g.lineTo(z+60,bas[bas.length-1][1]);g.lineTo(z+60,y-500);g.closePath();g.clip()};
 const marinEn=(px,py)=>{const m=s.marin;if(!m)return;const vivant=nom==='pointu',dt=Math.max(0,Math.min(.1,t-(m.t===undefined?t:m.t)));m.t=t;
  const Q=m.poses||{},k=m.k*.6;
  if(m.x===undefined){m.x=px;m.y=py;m.sens=1;m.face=1;m.quoi='guet';m.fin=t+3;m.but=[px,py];m.d=0;m.force=0;m.n=0;m.haut=0;m.assis=false;m.passe=0}
  /* ce qu'il a envie de faire */
  const fort=s.v>.82||Math.abs(s.vire||0)>1.5,route=s.v>.1;if(fort)m.force=t+.9;
  let but,envie,regard=1;
  if(!vivant){but=[px,py];envie=!route&&(t%14)>10?'guet':'debout'}
  else if(t<m.force){but=[L*.03-13,0];envie='mat'}
  else if(route){but=[-L*.3,0];envie='barre'}
  else{if(t>m.fin){const l=[['guet',L*.29,0,4],['assis',-L*.16,0,7],['etire',-L*.16,0,1.8],['debout',L*.15,-f.B*.2,3],['guet',-L*.28,0,3.5],['assis',L*.16,f.B*.2,5]];m.n=(m.n+1)%l.length;const c=l[m.n];m.quoi=c[0];m.but=[c[1],c[2]];m.fin=t+c[3]+2.5}
   but=m.but;envie=m.quoi;regard=envie==='guet'&&(t%5.2)>3?-1:1}
  const ex=but[0]-m.x,ey=but[1]-m.y,d=Math.hypot(ex,ey),loin=d>1.5,assisVoulu=envie==='barre'||envie==='assis';
  /* on ne passe pas d'assis à debout d'un coup : un temps accroupi entre les deux */
  if(m.assis&&(loin||!assisVoulu)){m.assis=false;m.passe=t+.22}
  if(!m.assis&&!loin&&assisVoulu&&m.passe<t){if(!m.descend){m.descend=true;m.passe=t+.22}else{m.assis=true;m.descend=false}}
  if(loin||!assisVoulu)m.descend=false;
  const passage=m.passe>t,marche=loin&&!passage&&!m.assis;
  if(marche){const pas=Math.min(d,(t<m.force?62:30)*dt);m.x+=ex/d*pas;m.y+=ey/d*pas;m.d+=pas;const ecran=ex/d*fx+ey/d*rx;if(Math.abs(ecran)>.25)m.sens=ecran>0?1:-1}
  else if(Math.abs(fx)>.25)m.sens=(fx>0?1:-1)*regard;
  m.face+=(m.sens-m.face)*Math.min(1,dt*14);
  const assis=m.assis&&!passage,nomP=passage?'accroupi':marche?'pas'+Math.floor(m.d/(250*k)*8)%8:assis?(envie==='barre'?'barre':'assis'):envie==='barre'||envie==='assis'?'debout':envie;
  const im=Q[nomP]||m.im,z0=assis?f.h*1.05:f.h*.7;
  obj.push([Math.max(devant,prof(M(m.x,m.y,f.h+10))),()=>{const p=P(m.x,m.y,z0),sx=Math.sign(m.face||1)*Math.max(.3,Math.abs(m.face));
   g.save();creux();
   if(assis){const x0=p[0]-13,y0=p[1]+1.5;g.fillStyle='#6e4a32';g.fillRect(x0,y0+3,26,2.5);g.fillStyle='#c29164';g.fillRect(x0,y0,26,3.5);g.fillStyle='#6e4a32';g.fillRect(x0+3,y0+5,2.5,14);g.fillRect(x0+20,y0+5,2.5,14)}
   else{g.fillStyle='rgba(6,22,34,.28)';g.beginPath();g.ellipse(p[0],p[1],11,3.6,0,0,TAU);g.fill()}
   /* les pieds restent d'aplomb ; le buste accompagne la gîte, la houle et le virage */
   const pli=assis?(s.g||0)*-.2:(s.g||0)*-.4+(s.vire||0)*(envie==='mat'?.05:-.03)+(marche?0:Math.sin(t*1.7)*.012);
   const O=assis?[60*k,270*k]:[0,0];
   let tx=p[0],ty=p[1];
   /* au mât, il se place pour que ses mains se referment dessus */
   if(envie==='mat'&&!marche&&!passage&&im.mains){const main=im.mains[1],mx=P(L*.03,0,f.h+26)[0];tx+=(mx-(tx+sx*main[0]*k)+sx*1.5)*Math.min(1,Math.abs(fx)*1.6)}
   g.translate(tx,ty);g.rotate(pli);g.scale(sx,1+.008*Math.sin(t*2.2));g.translate(...O);
   g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,-150*k,-600*k,300*k,615*k);
   g.restore();
   /* à la barre : la main arrière tient vraiment le bois, qui part de la tête du gouvernail */
   if(assis&&envie==='barre'&&im.mains){const main=im.mains[1],hx=main[0]*k+O[0],hy=main[1]*k+O[1],c=Math.cos(pli),sn=Math.sin(pli),main2=[tx+c*hx*sx-sn*hy,ty+sn*hx*sx+c*hy],pied=P(-L*.5,0,f.h+9);
    trait([pied,main2],'#6e4a32',4);trait([pied,main2],'#b98658',2.4);
    g.fillStyle='#d9996f';g.beginPath();g.arc(main2[0],main2[1],2.1,0,TAU);g.fill()}
  }])};
 const lanterne=(px,py)=>met(px,py,f.h+14,()=>{const p=P(px,py,f.h+13),a=P(px,py,f.h-2);trait([a,p],'#4a3424',1.6);const al=.25+s.soir*.6,r=12+s.soir*22,d=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);d.addColorStop(0,`rgba(255,214,120,${al})`);d.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=d;g.fillRect(p[0]-r,p[1]-r,r*2,r*2);g.fillStyle='#fff0b8';g.beginPath();g.arc(p[0],p[1],2.6,0,TAU);g.fill();g.fillStyle='#c9922a';g.fillRect(p[0]-3,p[1]-4.6,6,2)});
 let cime;
 const poteau=(px,z0,z1,pomme)=>{met(px,0,(z0+z1)/2,()=>{const a=P(px*.97,0,z0),b=P(px,0,z1);trait([a,b],'#5c3a26',6);trait([a,b],'#a9794c',3.8);trait([[a[0]-1,a[1]],[b[0]-1,b[1]]],'#e8bd86',1.2);
  if(pomme){g.fillStyle='#a9794c';g.beginPath();g.ellipse(b[0],b[1]-4,3.8,5,0,0,TAU);g.fill();g.fillStyle='#f0cf9c';g.beginPath();g.ellipse(b[0]-1.2,b[1]-5.5,1.3,2.4,0,0,TAU);g.fill();trait([P(px,0,z1-5),P(px*.985,0,z1-6)],o.fanionC,6.4);trait([P(px*.98,0,z1-9),P(px*.975,0,z1-10)],'#f4ecd8',6)}})};
 if(nom==='pointu'){
  const px=L*.03,h=f.h,sommet=h+100;cime=[px,0,sommet];
  mat(px,h*.5,sommet,3.8);
  const tack=tourne(L*.47,0,h+9,px),pic=tourne(-L*.33,0,h+106,px),ecoute=tourne(-L*.33,0,h+14,px);tack.sens=B.bord;
  voile(tack,pic,ecoute,B.toile,[[356,386],[96,166],[108,392]],0);
  met((tack[0]+pic[0])/2,(tack[1]+pic[1])/2,(tack[2]+pic[2])/2+1,()=>{trait([P(...tack),P(...pic)],'#7a5236',3.2);trait([P(...tack),P(...pic)],'#c8975f',1.6);for(let i=1;i<10;i++){const k=i/10,p=P(tack[0]+(pic[0]-tack[0])*k,tack[1]+(pic[1]-tack[1])*k,tack[2]+(pic[2]-tack[2])*k);trait([[p[0]-2,p[1]+2],[p[0]+2,p[1]-2]],'#7a5a3a',1)}});
  hauban([px,0,sommet],[L*.5,0,h+20]);hauban([px,0,sommet],[-L*.49,0,h+18]);hauban([px,0,sommet-8],[px-8,f.B*1.02,h]);hauban([px,0,sommet-8],[px-8,-f.B*1.02,h]);
  fanion(px,sommet+3);
  /* l'étrave courbe du chantier et la petite pomme de poupe */
  met(L*.52,0,h+20,()=>{const l=[[.5,h*.55],[.525,h+2],[.53,h+14],[.515,h+25]].map(([u,z])=>P(L*u,0,z));trait(l,'#6e4a32',5);trait(l,'#a9794c',3.4);trait(l.map(p=>[p[0]-1,p[1]]),'#e8bd86',1.2);const p=l[3];g.fillStyle='#a9794c';g.beginPath();g.ellipse(p[0],p[1]-4,3.4,4.8,0,0,TAU);g.fill();g.fillStyle='#e8c494';g.beginPath();g.ellipse(p[0]-1,p[1]-5.5,1.2,2.2,0,0,TAU);g.fill();trait([P(L*.524,0,h+18),P(L*.52,0,h+19)],o.fanionC,6.6);trait([P(L*.528,0,h+14),P(L*.527,0,h+15)],'#f4ecd8',6.2)});
  poteau(-L*.5,h*.8,h+12,false);met(-L*.5,0,h+14,()=>{const p=P(-L*.5,0,h+13);g.fillStyle='#a9794c';g.beginPath();g.arc(p[0],p[1],3.4,0,TAU);g.fill();g.fillStyle='#e8c494';g.beginPath();g.arc(p[0]-1,p[1]-1,1.2,0,TAU);g.fill()});
  /* le gouvernail et la barre */
  met(-L*.54,0,8,()=>{const br2=(s.vire||0)*-3,pts=[P(-L*.47,0,h*.82),P(-L*.53,br2,h*.7),P(-L*.565,br2,h*.2),P(-L*.55,br2,0),P(-L*.47,0,0),P(-L*.45,0,h*.45)];poly(pts,o.carene);trait([pts[1],pts[2],pts[3]],teinte(o.carene,.4),1);for(const z of[h*.22,h*.55])trait([P(-L*.55,br2,z),P(-L*.47,0,z)],'#2c3440',1.8);trait([P(-L*.5,0,h*.8),P(-L*.5,0,h+9)],'#6a4730',3);if(!(s.marin&&s.marin.assis&&s.v>.1))trait([P(-L*.5,0,h+9),P(-L*.4,br2*2,h+11)],'#a9794c',2.6)});
  marinEn(L*.27,0);
  if(o.pont.includes('lanterne'))lanterne(-L*.38,0);
  const sur=(k,px,py,fn)=>{if(o.pont.includes(k))met(px,py,h+4,()=>fn(P(px,py,h*.8)))};
  sur('casiers',-L*.24,0,p=>{g.strokeStyle='#8a6040';g.lineWidth=1.4;for(const d of[0,-8]){g.fillStyle='#c29164';g.fillRect(p[0]-10,p[1]+d-7,20,7);g.strokeRect(p[0]-10,p[1]+d-7,20,7)}});
  sur('caisses',L*.1,0,p=>{for(const[a,b]of[[-9,0],[4,0],[-3,-10]]){g.fillStyle='#b98658';g.fillRect(p[0]+a,p[1]+b-9,11,10);g.strokeStyle='#6a4730';g.lineWidth=1.2;g.strokeRect(p[0]+a,p[1]+b-9,11,10)}});
  sur('filet',-L*.08,0,p=>{g.fillStyle='#2c4a44';g.beginPath();g.ellipse(p[0],p[1]-3,13,8,0,0,TAU);g.fill();g.fillStyle='#e8763c';for(const[a,b]of[[-8,-3],[1,-9],[8,-1]]){g.beginPath();g.arc(p[0]+a,p[1]+b,2.4,0,TAU);g.fill()}});
  sur('rames',-L*.02,f.B*.5,()=>{for(const z of[h+2,h+6])trait([P(-L*.3,f.B*.5,z),P(L*.2,f.B*.5,z+3)],'#c8975f',2)});
  if(o.pont.includes('bouees'))for(const px of[-L*.18,L*.2])for(const cote of[-1,1]){const n=M(0,cote,0);if(n[1]<.2)continue;met(px,cote*f.B*1.3,h*.6,()=>{const p=P(px,cote*f.B*1.08,h*.55);trait([P(px,cote*f.B*1.03,h),p],'#c4a878',1);g.fillStyle='#d9664e';g.beginPath();g.ellipse(p[0],p[1]+5,4,7,0,0,TAU);g.fill();g.fillStyle='#f4ecd8';g.fillRect(p[0]-4,p[1]+3,8,2.4)})}}
 else if(nom==='chalutier'){const h=f.h;cime=[-L*.02,0,h+66];
  boite(-L*.34,L*.04,f.B*.66,h-3,h+20,'#f2f4f6','#d8dee4',3);boite(-L*.28,-L*.04,f.B*.5,h+20,h+36,'#ffffff','#22385a',2);
  boite(-L*.4,-L*.33,6,h,h+34,'#c23a30','#1c2430');
  mat(-L*.02,h+36,h+66,3,'#e8eef2');mat(-L*.46,h-2,h+40,3,'#f4b440');fanion(-L*.02,h+68);
  marinEn(L*.2,0);lanterne(L*.4,0);
  for(const[a,b]of[[L*.11,8],[L*.11,-9]])boite(a-6,a+6,6,h-3,h+6,'#3f7da8','#5a9cc4');
  hauban([-L*.02,0,h+62],[L*.48,0,h+10]);hauban([-L*.02,0,h+62],[-L*.46,0,h+40])}
 else if(nom==='goelette'){const h=f.h;cime=[-L*.05,0,h+110];
  boite(-L*.46,-L*.28,f.B*.6,h-3,h+13,'#7a4a28','#c9922a',2);
  mat(L*.15,h-3,h+96,4.4);mat(-L*.05,h-3,h+110,4.8);
  const v=(pied,haut,fin,hbas,sens,ph)=>{const A=tourne(pied,0,hbas,pied),Bb=tourne(pied,0,haut,pied),C=tourne(fin,0,hbas+4,pied);A.sens=B.bord*sens;voile(A,Bb,C,B.toile,[[108,392],[120,160],[356,386]],ph)};
  v(-L*.05,h+106,-L*.34,h+22,1,0);v(L*.15,h+92,-L*.02,h+14,1,1.7);
  const foc=[L*.6,0,h+14];foc.sens=B.bord*.8;voile(foc,[L*.16,0,h+88],tourne(L*.22,0,h+12,L*.6),B.toile,[[356,386],[96,166],[108,392]],3);
  met(L*.55,0,h+8,()=>trait([P(L*.46,0,h+6),P(L*.62,0,h+15)],'#a9794c',3.4));
  hauban([-L*.05,0,h+108],[-L*.47,0,h+10]);hauban([L*.15,0,h+94],[L*.62,0,h+15]);fanion(-L*.05,h+112);
  marinEn(-L*.37,0);lanterne(-L*.47,0)}
 else{const h=f.h;cime=[-L*.16,0,h+52];
  boite(-L*.32,L*.14,f.B*.68,h-3,h+16,'#f8fafc','#e4ecf2',4);boite(-L*.26,-L*.02,f.B*.48,h+16,h+29,'#ffffff','#dfe8f0',2);
  mat(-L*.16,h+29,h+52,3,'#f4f8fa');fanion(-L*.16,h+54);marinEn(L*.27,0);lanterne(-L*.45,0);
  for(const cote of[-1,1])met(L*.3,cote*f.B*.7,h+8,()=>{const l=[];for(let i=17;i<=N;i+=2){const q=st[i];l.push(P(q.px,cote*q.w*.94,q.h+9));trait([P(q.px,cote*q.w*.94,q.h),l[l.length-1]],'#c8d4e0',1)}trait(l,'#f4f8fa',1.6)})}
 obj.sort((a,b)=>a[0]-b[0]);for(const q of obj)q[1]();
 const gros=p=>[x+(p[0]-x)*1.1,y+(p[1]-y)*1.1];
 g.restore();return{cime:gros(P(...cime)),flot:[-1,1].flatMap(cote=>st.map((q,i)=>gros(E(pt(i,cote,0)))))}}
window.Bateau3D={creer,dessine};
})();
