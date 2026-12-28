/* Le bateau en volume, pour la mer de La Grande Sortie : il pointe vraiment dans toutes les directions.
   Repère du bateau : x vers la proue, y vers tribord, z vers le haut. Ne sert qu'à sortie.js. */
(()=>{
const KY=.74,KZ=.78,TAU=Math.PI*2,VD=[0,KZ/Math.hypot(KZ,KY),KY/Math.hypot(KZ,KY)];
const rgb=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16));
const teinte=(c,l)=>{const a=rgb(c),v=l<0?[12,28,50]:[255,246,228],t=Math.min(1,Math.abs(l));return`rgb(${a.map((x,i)=>x+(v[i]-x)*t|0).join(',')})`};
const LUM=[-.55,.35,.76];
const lisse=t=>t<0?0:t>1?1:t*t*(3-2*t);

/* les coques : demi-largeur et hauteur du plat-bord le long du bateau (u : 0 à la poupe, 1 à la proue) */
const FORMES={
 pointu:{L:136,B:27,h:19,larg:u=>Math.pow(Math.sin(Math.PI*(.05+.9*u)),.72),tont:u=>9*Math.pow(Math.abs(u-.46)*2,2.6)},
 chalutier:{L:150,B:31,h:23,larg:u=>u<.55?.86+.14*lisse(u/.3):Math.pow(Math.cos((u-.55)/.45*Math.PI/2),.62),tont:u=>11*lisse((u-.55)/.45)},
 goelette:{L:166,B:28,h:22,larg:u=>u<.5?.68+.32*lisse(u/.45):Math.pow(Math.cos((u-.5)/.5*Math.PI/2),.75),tont:u=>8*Math.pow(Math.abs(u-.5)*2,2.4)+(u<.22?7:0)},
 yacht:{L:158,B:29,h:21,larg:u=>u<.45?.9+.1*lisse(u/.45):Math.pow(Math.cos((u-.45)/.55*Math.PI/2),.7),tont:u=>6*lisse((u-.5)/.5)}};
/* les bandes de la coque : [hauteur, largeur, couleur] de la flottaison au plat-bord */
const NIV=[[0,.62],[.34,.88],[.44,.92],[.78,1],[1,1.03]];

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
 if(emb)q.drawImage(emb,0,0,132,108,168-70,306-57,140,114);
 return c}

function creer(o){
 const nomF=o.modele||'pointu',f=FORMES[nomF],c=couleurs(o),B={o,c,f,nom:nomF,toile:null};
 B.toile=peindreToile(o);
 if(o.embleme&&o.embleme!=='aucun'&&window.Quai){const im=new Image();im.onload=()=>B.toile=peindreToile(o,im);im.src=Quai.vignette('embleme',o.embleme,o.motif==='uni'&&o.teinte===o.toile?teinte(o.toile,-.4):o.teinte)}
 return B}

/* s : {a cap, g gîte, v vitesse de 0 à 1, vire vitesse de rotation, calme durée à l'arrêt, soir 0 à 1, marin, houle} */
function dessine(g,B,x,y,t,s){
 const{f,c,o,nom}=B,L=f.L,fx=Math.sin(s.a),fy=-Math.cos(s.a),rx=Math.cos(s.a),ry=Math.sin(s.a);
 const gite=s.g||0,tang=Math.sin(t*1.9)*.025+s.v*.03;
 const M=(px,py,pz)=>{const zz=pz+py*gite+px*tang;return[px*fx+py*rx,px*fy+py*ry,zz]};
 const E=w=>[x+w[0],y+w[1]*KY-w[2]*KZ-(s.houle||0)],P=(a,b,d)=>E(M(a,b,d)),prof=w=>w[1]*VD[1]+w[2]*VD[2];
 const poly=(pts,col,bord)=>{g.fillStyle=col;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill();if(bord!==0){g.strokeStyle=col;g.lineWidth=.7;g.stroke()}};
 const trait=(pts,col,w)=>{g.strokeStyle=col;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};
 const eclaire=(a,b,d)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-a[0],d[1]-a[1],d[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;return n.map(k=>k/l)};
 /* les stations de la coque */
 const N=18,st=[];for(let i=0;i<=N;i++){const u=i/N,w=f.larg(u)*f.B,h=f.h+f.tont(u),px=(u-.5)*L;st.push({px,w,h,u})}
 const pt=(i,cote,k)=>{const q=st[i],[hz,wl]=NIV[k],rec=k<2?(q.u-.5)*-L*.09*(1-k*.5):0;return M(q.px+rec,cote*q.w*wl,q.h*hz)};
 const bandes=[c.carene,c.liston,c.coque,c.bande||c.coque];
 /* ombre et reflet */
 g.fillStyle='rgba(2,28,44,.28)';g.beginPath();st.forEach((q,i)=>{const p=M(q.px,q.w*1.05,0);i?g.lineTo(x+p[0]+7,y+p[1]*KY+9):g.moveTo(x+p[0]+7,y+p[1]*KY+9)});for(let i=N;i>=0;i--){const p=M(st[i].px,-st[i].w*1.05,0);g.lineTo(x+p[0]+7,y+p[1]*KY+9)}g.fill();
 g.save();g.globalAlpha=.2*(1-s.v*.6);for(const cote of[-1,1])for(let k=1;k<4;k++){const pts=[];for(let i=0;i<=N;i+=2){const p=pt(i,cote,k);pts.push([x+p[0]+Math.sin(t*3+i)*1.6,y+p[1]*KY+p[2]*.7*KZ+3])}for(let i=N;i>=0;i-=2){const p=pt(i,cote,k+1);pts.push([x+p[0]+Math.sin(t*3+i+1)*1.6,y+p[1]*KY+p[2]*.7*KZ+3])}poly(pts,bandes[k],0)}g.restore();
 /* le pont, puis les flancs qui nous font face */
 const bord=cote=>st.map((q,i)=>E(pt(i,cote,4)));
 const contour=[...bord(1),...bord(-1).reverse()];
 poly(contour,teinte(c.dedans,-.18));
 poly(st.map((q,i)=>P(q.px*.93,q.w*.8,q.h-3)).concat(st.map((q,i)=>P(q.px*.93,-q.w*.8,q.h-3)).reverse()),c.dedans);
 for(let i=2;i<N-1;i++)trait([P(st[i].px,st[i].w*.78,st[i].h-3),P(st[i].px,-st[i].w*.78,st[i].h-3)],'rgba(40,24,12,.2)',.8);
 const flancs=[];
 for(const cote of[-1,1])for(let i=0;i<N;i++)for(let k=0;k<4;k++){
  const a=pt(i,cote,k),b=pt(i+1,cote,k),d=pt(i+1,cote,k+1),e=pt(i,cote,k+1);let n=eclaire(a,b,e);const dehors=M(0,cote,0);if(n[0]*dehors[0]+n[1]*dehors[1]<0)n=n.map(v=>-v);
  if(n[0]*VD[0]+n[1]*VD[1]+n[2]*VD[2]<=0)continue;
  const l=n[0]*LUM[0]+n[1]*LUM[1]+n[2]*LUM[2];flancs.push([prof(a)+prof(d),[a,b,d,e].map(E),teinte(bandes[k],(l-.45)*.55-(k===0?.08:0))])}
 /* le tableau arrière */
 if(st[0].w>4){const n=[-fx,-fy,0];if(n[1]*VD[1]>0)for(let k=0;k<4;k++){const q=[pt(0,-1,k),pt(0,1,k),pt(0,1,k+1),pt(0,-1,k+1)];flancs.push([prof(q[0])+prof(q[2]),q.map(E),teinte(bandes[k],-.12)])}}
 flancs.sort((a,b)=>a[0]-b[0]);for(const q of flancs)poly(q[1],q[2]);
 /* plat-bord, écume de flottaison */
 for(const cote of[-1,1]){const l=bord(cote);trait(l,'#6e4a32',3.6);trait(l,'#e8bd86',1.6)}
 for(const cote of[-1,1]){const n=M(0,cote,0);if(n[1]<-.15)continue;trait(st.map((q,i)=>{const p=E(pt(i,cote,0));return[p[0],p[1]+1.5+Math.sin(t*7+i*1.3)*1.2]}),`rgba(244,254,255,${.55+s.v*.4})`,1.8+s.v*3.2)}
 /* le nom, sur le flanc qu'on voit */
 {const cote=M(0,1,0)[1]>0?1:-1,face=Math.abs(M(0,1,0)[1]);if(face>.45){let p=P(-L*.2,cote*st[5].w*1.0,f.h*.6),q=P(L*.2,cote*st[13].w*1.0,f.h*.6);if(p[0]>q[0])[p,q]=[q,p];const dx=q[0]-p[0],dy=q[1]-p[1],lg=Math.hypot(dx,dy);
   if(lg>24){g.save();g.translate((p[0]+q[0])/2,(p[1]+q[1])/2);g.rotate(Math.atan2(dy,dx));g.font='700 10px Oswald';g.textAlign='center';g.textBaseline='middle';g.fillStyle=nom==='pointu'?o.nomC:(rgb(c.coque).reduce((a,v)=>a+v,0)<420?'#fff4dc':'#14283a');g.globalAlpha=lisse((face-.45)*3);g.fillText(o.nom,0,0,lg*.9);g.restore();g.textBaseline='alphabetic'}}}
 /* ---- ce qui est sur le pont, du plus loin au plus près ---- */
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
  const G=[(A[0]+Bp[0]+Cp[0])/3],n=6,cote=A.sens;
  const S=(i,j)=>{const a=i/n,b=j/n,d=1-a-b,env=27*a*b*d;let px=A[0]*d+Bp[0]*a+Cp[0]*b,py=A[1]*d+Bp[1]*a+Cp[1]*b,pz=A[2]*d+Bp[2]*a+Cp[2]*b;
   py+=cote*env*(3+15*plein)+Math.sin(t*11+px*.14+pz*.1+phase)*claque*3.6*(.25+b)*Math.min(1,env+a*.5);pz-=repos*env*3;return M(px,py,pz)};
  const tri=[];for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){tri.push([[i,j],[i+1,j],[i,j+1]]);if(i+j<n-1)tri.push([[i+1,j],[i+1,j+1],[i,j+1]])}
  for(const tr of tri){const w=tr.map(([i,j])=>S(i,j)),d=(prof(w[0])+prof(w[1])+prof(w[2]))/3;obj.push([d,()=>{
    const p=w.map(E),s0=tr.map(([i,j])=>{const a=i/n,b=j/n,d0=1-a-b;return[(uv[0][0]*d0+uv[1][0]*a+uv[2][0]*b-CADRE[0])*2,(uv[0][1]*d0+uv[1][1]*a+uv[2][1]*b-CADRE[1])*2]});
    const cx=(p[0][0]+p[1][0]+p[2][0])/3,cy=(p[0][1]+p[1][1]+p[2][1])/3,q=p.map(v=>{const dx=v[0]-cx,dy=v[1]-cy,l=Math.hypot(dx,dy)||1;return[v[0]+dx/l*.8,v[1]+dy/l*.8]});
    const[[u0,v0],[u1,v1],[u2,v2]]=s0,den=(u1-u0)*(v2-v0)-(u2-u0)*(v1-v0);if(!den)return;
    const a=((p[1][0]-p[0][0])*(v2-v0)-(p[2][0]-p[0][0])*(v1-v0))/den,b=((p[1][1]-p[0][1])*(v2-v0)-(p[2][1]-p[0][1])*(v1-v0))/den,cc=((p[2][0]-p[0][0])*(u1-u0)-(p[1][0]-p[0][0])*(u2-u0))/den,dd=((p[2][1]-p[0][1])*(u1-u0)-(p[1][1]-p[0][1])*(u2-u0))/den;
    g.save();g.beginPath();g.moveTo(...q[0]);g.lineTo(...q[1]);g.lineTo(...q[2]);g.closePath();g.clip();g.transform(a,b,cc,dd,p[0][0]-a*u0-cc*v0,p[0][1]-b*u0-dd*v0);g.drawImage(tex,0,0);g.restore();
    let nr=eclaire(...w);if(nr[1]*VD[1]+nr[2]*VD[2]<0)nr=nr.map(v=>-v);const l=nr[0]*LUM[0]+nr[1]*LUM[1]+nr[2]*LUM[2]-.55;g.fillStyle=l<0?`rgba(46,32,40,${Math.min(.34,-l*.34)})`:`rgba(255,250,232,${Math.min(.28,l*.5)})`;g.beginPath();g.moveTo(...p[0]);g.lineTo(...p[1]);g.lineTo(...p[2]);g.fill()}])}
  /* les bords cousus */
  for(const[de,vers]of[[[0,0],[n,0]],[[n,0],[0,n]],[[0,n],[0,0]]])for(let i=0;i<n;i++){const P0=[de[0]+(vers[0]-de[0])*i/n,de[1]+(vers[1]-de[1])*i/n],P1=[de[0]+(vers[0]-de[0])*(i+1)/n,de[1]+(vers[1]-de[1])*(i+1)/n],a=S(...P0),b=S(...P1);obj.push([(prof(a)+prof(b))/2+.6,()=>trait([E(a),E(b)],'rgba(255,252,240,.85)',1.1)])}};
 /* la voile prend le vent sur le côté : jamais à plat dans l'axe, pour qu'on la voie toujours */
 const veut=Math.sin(s.a-2.3);if(B.cap===undefined)B.cap=B.bord=veut<0?-1:1;if(Math.abs(veut)>.25)B.cap=veut<0?-1:1;B.bord+=(B.cap-B.bord)*.16;
 const br=(B.bord<0?-1:1)*(.55+.2*Math.abs(B.bord)),tourne=(px,py,pz,pivot)=>{const dx=px-pivot;return[pivot+dx*Math.cos(br),py+dx*Math.sin(br)*(dx<0?1:1),pz]};
 const marinEn=(px,py)=>{if(!s.marin)return;met(px,py,f.h+10,()=>{const p=P(px,py,f.h-3);g.save();g.translate(p[0],p[1]);g.rotate((s.vire||0)*-.07+Math.sin(t*2.1)*.02);Pecheur.poser(g,{repos:s.marin.im},0,0,s.marin.k*.42,null,fx>=0?1:-1,0);g.restore()})};
 const lanterne=(px,py)=>met(px,py,f.h+14,()=>{const p=P(px,py,f.h+13),a=P(px,py,f.h-2);trait([a,p],'#4a3424',1.6);const al=.25+s.soir*.6,r=12+s.soir*22,d=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r);d.addColorStop(0,`rgba(255,214,120,${al})`);d.addColorStop(1,'rgba(255,214,120,0)');g.fillStyle=d;g.fillRect(p[0]-r,p[1]-r,r*2,r*2);g.fillStyle='#fff0b8';g.beginPath();g.arc(p[0],p[1],2.6,0,TAU);g.fill();g.fillStyle='#c9922a';g.fillRect(p[0]-3,p[1]-4.6,6,2)});
 let cime;
 if(nom==='pointu'){
  const px=L*.04,h=f.h,sommet=h+92;cime=[px,0,sommet];
  mat(px,h-3,sommet,4.4);
  const tack=tourne(L*.45,0,h+5,px),pic=tourne(-L*.34,0,h+100,px),ecoute=tourne(-L*.31,0,h+13,px);tack.sens=B.bord;
  voile(tack,pic,ecoute,B.toile,[[356,386],[96,166],[108,392]],0);
  met((tack[0]+pic[0])/2,(tack[1]+pic[1])/2,(tack[2]+pic[2])/2+1,()=>{trait([P(...tack),P(...pic)],'#6a4730',3.6);trait([P(...tack),P(...pic)],'#c8975f',1.6)});
  hauban([px,0,sommet],[L*.48,0,h+8]);hauban([px,0,sommet],[-L*.47,0,h+8]);hauban([px,0,sommet-6],[px-6,f.B*.95,h]);hauban([px,0,sommet-6],[px-6,-f.B*.95,h]);
  fanion(px,sommet+3);
  /* la barre et l'étrave sculptée */
  met(-L*.4,0,h+4,()=>{trait([P(-L*.48,0,h+4),P(-L*.34,(s.vire||0)*-4,h+10)],'#8a6040',2.8)});
  met(L*.49,0,h+14,()=>{trait([P(L*.47,0,h+6),P(L*.5,0,h+24)],'#a9794c',4);const p=P(L*.5,0,h+27);g.fillStyle='#a9794c';g.beginPath();g.ellipse(p[0],p[1],3,4,0,0,TAU);g.fill();trait([P(L*.5,0,h+20),P(L*.485,0,h+19)],o.fanionC,3)});
  marinEn(-L*.27,0);lanterne(-L*.43,f.B*.3);
  met(L*.24,-4,h+3,()=>{for(const[a,b,r]of[[L*.25,-6,7],[L*.17,7,5.5]]){const p=P(a,b,h-2);g.fillStyle='#8a5a34';g.beginPath();g.ellipse(p[0],p[1],r,r*.8,0,0,TAU);g.fill();g.strokeStyle='#d8b078';g.lineWidth=1.2;g.beginPath();g.ellipse(p[0],p[1]-3,r*.8,r*.5,0,0,TAU);g.stroke()}})}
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
  for(const cote of[-1,1])met(L*.3,cote*f.B*.7,h+8,()=>{const l=[];for(let i=11;i<=N;i++){const q=st[i];l.push(P(q.px,cote*q.w*.94,q.h+9));trait([P(q.px,cote*q.w*.94,q.h),l[l.length-1]],'#c8d4e0',1)}trait(l,'#f4f8fa',1.6)})}
 obj.sort((a,b)=>a[0]-b[0]);for(const q of obj)q[1]();
 return{cime:P(...cime)}}
window.Bateau3D={creer,dessine};
})();
