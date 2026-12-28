/* Le pointu vu sous d'autres angles, pour la mer de La Grande Sortie : de face, de dos, de trois quarts avant et arrière.
   Même main que le chantier (aplats, lumières fines, aucun contour) et même repère : l'eau vers y=478, le milieu à x=200.
   Les caps vers la gauche sont ces mêmes vues en miroir. Ne sert qu'à sortie.js. */
(()=>{
let g;
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16).padStart(2,'0')).join('');
const clair=(c,t)=>mel(c,'#fff6e6',t),fonce=(c,t)=>mel(c,'#10243a',t);
const trait=(pts,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke()};
const plein=(pts,c)=>{g.fillStyle=c;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()};
const E=(x,y,a,b,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const H=(x0,x1,st)=>{const d=g.createLinearGradient(x0,0,x1,0);st.forEach(([o,c])=>d.addColorStop(o,c));return d};
const V=(y0,y1,st)=>{const d=g.createLinearGradient(0,y0,0,y1);st.forEach(([o,c])=>d.addColorStop(o,c));return d};
const longeron=(a,b,w)=>{trait([a,b],'#6a4730',w);trait([[a[0]-w*.16,a[1]-w*.1],[b[0]-w*.16,b[1]-w*.1]],'#a9794c',w*.6);trait([[a[0]-w*.3,a[1]-w*.15],[b[0]-w*.3,b[1]-w*.15]],'#e0b888',Math.max(.8,w*.2))};
/* une courbe faite de cubiques, échantillonnée */
function courbe(p0,...segs){const out=[];let a=p0;segs.forEach(([c1,c2,b],s)=>{for(let i=s?1:0;i<=24;i++){const t=i/24,u=1-t;out.push([0,1].map(k=>u*u*u*a[k]+3*u*u*t*c1[k]+3*u*t*t*c2[k]+t*t*t*b[k]))}a=b});return out}
const entre=(a,b,f)=>a.map((p,i)=>{const q=b[Math.round(i*(b.length-1)/(a.length-1))];return[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]});

/* les quatre vues : plat-bord proche, plat-bord lointain, quille ; puis le gréement */
const VUES={
 face:{pres:[[112,376],[[128,398],[170,410],[200,412]],[[230,410],[272,398],[288,376]]],loin:[[112,376],[[124,350],[170,336],[200,334]],[[230,336],[276,350],[288,376]]],
  quille:[[112,376],[[116,436],[158,482],[200,490]],[[242,482],[284,436],[288,376]]],
  mat:[200,400,168],voile:{a:[224,152],b:[188,382],c:[300,362],v1:[292,240],v2:[246,392]},vergue:[[228,142],[184,392]],marin:[164,412,.9],devantVoile:false,etrave:[200,412,340],barre:null,nom:[200,438,0,64],lanterne:[166,338]},
 dos:{pres:[[112,378],[[128,402],[170,414],[200,416]],[[230,414],[272,402],[288,378]]],loin:[[112,378],[[124,350],[170,332],[200,330]],[[230,332],[276,350],[288,378]]],
  quille:[[112,378],[[116,440],[158,484],[200,490]],[[242,484],[284,440],[288,378]]],
  mat:[200,386,168],voile:{a:[176,150],b:[214,362],c:[92,372],v1:[104,236],v2:[150,392]},vergue:[[172,140],[218,372]],marin:[244,424,1.04],devantVoile:true,etrave:[200,330,292],barre:[200,416],nom:[200,452,0,66],lanterne:[140,388]},
 troisFace:{pres:[[78,366],[[104,406],[200,434],[330,402]]],loin:[[78,366],[[140,338],[268,344],[330,402]]],
  quille:[[78,366],[[80,436],[124,474],[198,482]],[[270,486],[318,456],[330,402]]],
  mat:[206,398,172],voile:{a:[108,156],b:[322,380],c:[122,384],v1:[84,266],v2:[222,408]},vergue:[[100,148],[330,388]],marin:[126,414,.96],devantVoile:false,etrave:[330,402,344],barre:null,nom:[218,446,.09,108],lanterne:[92,344]},
 troisDos:{pres:[[76,398],[[150,434],[262,414],[326,356]]],loin:[[76,398],[[96,356],[228,326],[326,356]]],
  quille:[[76,398],[[84,458],[140,490],[212,482]],[[272,472],[318,424],[326,356]]],
  mat:[198,388,166],voile:{a:[292,150],b:[92,376],c:[270,372],v1:[318,256],v2:[186,402]},vergue:[[300,142],[84,386]],marin:[118,438,1.02],devantVoile:false,etrave:[326,356,304],barre:[76,398],nom:[206,450,-.14,104],lanterne:[84,378]}};

function voile(o,emb,V_){const{a,b,c,v1,v2}=V_,chemin=()=>{g.beginPath();g.moveTo(...b);g.lineTo(...a);g.quadraticCurveTo(...v1,...c);g.quadraticCurveTo(...v2,...b);g.closePath()};
 const t=o.toile,m=o.teinte,xs=[a[0],b[0],c[0],v1[0]],x0=Math.min(...xs),x1=Math.max(...xs),y0=a[1],y1=Math.max(b[1],c[1],v2[1]),w=x1-x0,h=y1-y0;
 g.save();chemin();g.clip();
 g.fillStyle=H(x0,x1,[[0,fonce(t,.14)],[.28,clair(t,.3)],[.62,t],[1,fonce(t,.2)]]);g.fillRect(x0,y0,w,h);
 g.fillStyle=m;
 if(o.motif==='bandes')for(let i=0;i<3;i++){g.beginPath();const y=y0+h*(.62+i*.11);g.moveTo(x0,y);g.quadraticCurveTo(x0+w/2,y+26,x1,y-8);g.lineTo(x1,y+3);g.quadraticCurveTo(x0+w/2,y+37,x0,y+11);g.fill()}
 if(o.motif==='pointe')plein([[x0,y0],[x1,y0],[x1,y0+h*.3],[x0,y0+h*.36]],m);
 if(o.motif==='raies')for(let i=0;i<6;i++){g.fillRect(x0+w*(i/6+.03),y0,w*.07,h)}
 if(o.motif==='damier')for(let j=0;j<9;j++)for(let i=0;i<8;i++)if((i+j)%2)g.fillRect(x0+i*w/8,y0+j*h/9,w/8+.5,h/9+.5);
 /* les coutures, parallèles à la chute */
 for(let i=1;i<8;i++){const f=i/8,p=[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];for(const[dx,col,ep]of[[0,'rgba(120,88,56,.25)',.8],[1.4,'rgba(255,255,255,.4)',.6]]){g.strokeStyle=col;g.lineWidth=ep;g.beginPath();g.moveTo(p[0]+dx,p[1]);g.quadraticCurveTo(p[0]+(v1[0]-a[0])*(1-f)*.55+dx,p[1]+58*(1-f),p[0]+(c[0]-b[0])*(1-f)*.8+dx,p[1]+(c[1]-b[1])*(1-f)*.8+8);g.stroke()}}
 g.fillStyle=V(c[1]-48,y1,[[0,'rgba(110,80,50,0)'],[1,'rgba(110,80,50,.42)']]);g.fillRect(x0,c[1]-48,w,y1-c[1]+48);
 g.restore();
 const cx=(a[0]+b[0]+c[0]+v1[0])/4,cy=(a[1]+b[1]+c[1]+v1[1])/4+8;
 if(emb){const e=Math.min(1,w/190);g.save();g.translate(cx,cy);g.scale(e,1);g.drawImage(emb,-52,-42,104,85);g.restore()}
 g.strokeStyle='rgba(255,255,255,.72)';g.lineWidth=1.1;chemin();g.stroke()}

function peindre(q,nom_,o,emb,marin){g=q;const v=VUES[nom_],pres=courbe(...v.pres),loin=courbe(...v.loin),quille=courbe(...v.quille),
 [mx,my,haut]=v.mat,[ex,ey,et]=v.etrave;
 const bande=(f0,f1,c)=>plein([...entre(pres,quille,f0),...entre(pres,quille,f1).reverse()],c),ligne=(f,c,w)=>trait(entre(pres,quille,f),c,w);
 const xs=pres.map(p=>p[0]),g0=Math.min(...xs),g1=Math.max(...xs);
 const etrave=()=>{longeron([ex,ey+6],[ex+(nom_==='troisFace'?4:0),et],8);E(ex+(nom_==='troisFace'?4:0),et-5,4.6,6,'#a9794c');E(ex+(nom_==='troisFace'?3:-1),et-7,1.7,3,'#e8c494');g.fillStyle=o.fanionC;g.fillRect(ex-4.4,et+3,8.8,3);g.fillStyle='#f4ecd8';g.fillRect(ex-4,et+6,8,2)};
 const fil=(a,b)=>trait([a,b],'rgba(40,40,52,.6)',.8);
 if(nom_==='dos')etrave();
 /* le dedans : muraille du fond, plancher, bordés */
 plein([...loin,...pres.slice().reverse()],V(330,416,[[0,fonce(o.dedans,.38)],[1,fonce(o.dedans,.08)]]));
 const fond=entre(loin,pres,.3);plein([...fond,...pres.slice().reverse()],V(350,416,[[0,o.dedans],[1,clair(o.dedans,.1)]]));
 for(let i=4;i<pres.length-3;i+=5){const j=Math.round(i*(fond.length-1)/(pres.length-1));trait([fond[j],pres[i]],'rgba(10,30,50,.32)',1.7);trait([[fond[j][0]+1.6,fond[j][1]],[pres[i][0]+1.6,pres[i][1]]],'rgba(255,255,255,.14)',.8)}
 trait(loin,'#7a5236',5);trait(loin.map(p=>[p[0],p[1]-1]),'#b98658',2.4);trait(loin.map(p=>[p[0],p[1]-2]),'#f0cf9c',.9);
 /* les paniers et les cordages */
 for(const[x,y,r]of nom_==='dos'?[[158,378,13],[240,372,11]]:nom_==='face'?[[234,372,11],[176,368,9]]:nom_==='troisFace'?[[262,394,13],[238,382,10]]:[[232,372,12],[254,362,9]]){
  g.fillStyle=H(x-r,x+r,[[0,'#d3a672'],[.45,'#a9794c'],[1,'#6a4730']]);g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r*.75,y+r*1.1);g.quadraticCurveTo(x,y+r*1.5,x+r*.75,y+r*1.1);g.lineTo(x+r,y);g.fill();E(x,y,r,r*.4,'#5a3c28');E(x-r*.2,y-1,r*.55,r*.22,'#8fb4c4');g.strokeStyle='#e0b888';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y,r,r*.4,0,0,7);g.stroke()}
 /* le mât et le gréement */
 const mat=()=>{g.fillStyle=H(mx-5,mx+5,[[0,'#d3a672'],[.4,'#a9794c'],[1,'#6a4730']]);plein([[mx-4.6,my],[mx+4.6,my],[mx+2.4,haut],[mx-2.4,haut]],g.fillStyle);for(const y of[haut+16,haut+25]){g.fillStyle='#5a4030';g.fillRect(mx-3.4,y,6.8,2)}E(mx,haut-2,3.4,3.4,'#d9a84a');E(mx-.8,haut-2.8,1.1,1.1,'#fff0c0')};
 fil([mx,haut+4],[g0+4,pres[0][1]]);fil([mx,haut+4],[g1-4,pres[pres.length-1][1]]);fil([mx,haut+10],[mx-56,my-8]);fil([mx,haut+10],[mx+56,my-8]);
 const toile=()=>{voile(o,emb,v.voile);longeron(v.vergue[0],v.vergue[1],6);for(let i=1;i<10;i++){const f=i/10,x=v.vergue[0][0]+(v.vergue[1][0]-v.vergue[0][0])*f,y=v.vergue[0][1]+(v.vergue[1][1]-v.vergue[0][1])*f;trait([[x-2.4,y+2.4],[x+2.4,y-2.4]],'#7a5a3a',1.1)}fil(v.voile.c,[v.voile.c[0]+(mx-v.voile.c[0])*.25,my+8])};
 const homme=()=>marin&&marin(g,v.marin[0],v.marin[1],v.marin[2]);
 if(v.devantVoile){homme();mat();toile()}else{mat();toile();homme()}
 if(nom_==='face'){g.save();g.globalAlpha=.001;g.restore()}
 /* la coque : bande, liston, bordé, carène */
 g.save();g.beginPath();[...pres,...quille.slice().reverse()].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.clip();
 bande(-.05,1.05,o.coque);bande(-.05,.2,o.bande);ligne(.21,o.liston,2.6);
 for(const f of[.3,.38,.46,.54]){ligne(f,'rgba(30,40,60,.17)',.8);ligne(f+.012,'rgba(255,255,255,.3)',.7)}
 bande(.64,1.1,o.carene);ligne(.64,'#f4ecd8',2.6);ligne(.675,'rgba(20,30,50,.6)',1);
 g.fillStyle=V(380,490,[[0,'rgba(255,255,255,.14)'],[.4,'rgba(255,255,255,0)'],[.62,'rgba(16,36,58,.06)'],[1,'rgba(16,36,58,.48)']]);g.fillRect(0,300,400,220);
 g.fillStyle=H(g0,g1,[[0,'rgba(16,36,58,.46)'],[.24,'rgba(16,36,58,0)'],[.4,'rgba(255,246,228,.14)'],[.62,'rgba(16,36,58,0)'],[1,'rgba(16,36,58,.38)']]);g.fillRect(0,300,400,220);
 for(let i=0;i<30;i++){const x=g0+((i*.618)%1)*(g1-g0),y=448+((i*.371)%1)*34;trait([[x,y],[x,y+3+i%3]],'rgba(30,40,60,.2)',.7)}
 g.restore();
 trait(pres,'#7a5236',5.4);trait(pres.map(p=>[p[0],p[1]-1]),'#b98658',2.6);trait(pres.map(p=>[p[0],p[1]-2.2]),'#f0cf9c',1);
 /* le nom */
 {const[x,y,rot,l]=v.nom;g.save();g.translate(x,y);g.rotate(rot);g.font='700 '+(nom_==='face'||nom_==='dos'?10:12)+'px Oswald';g.textAlign='center';g.letterSpacing='1.2px';g.fillStyle=o.nomC;g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.0)';g.fillText(o.nom,0,0,l);g.restore();g.letterSpacing='0px';g.textAlign='left'}
 if(nom_!=='dos')etrave();
 /* le gouvernail et la barre, quand l'arrière est vers nous */
 if(v.barre){const[x,y]=v.barre;plein([[x-7,y+26],[x+7,y+26],[x+6,492],[x-6,492]],H(x-7,x+7,[[0,fonce(o.carene,.35)],[.45,o.carene],[1,fonce(o.carene,.25)]]));for(const d of[38,62]){g.fillStyle='#2c3440';g.fillRect(x-9,y+d,18,2.4)}longeron([x,y+28],[x,y-16],5);longeron([x,y-14],[x+(nom_==='dos'?22:28),y-22],4)}
 /* le fanion */
 if(o.fanion!=='aucun'){const x=mx+1,y=haut+1,s=nom_==='troisDos'||nom_==='face'?-1:1;g.fillStyle=o.fanionC;g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+s*11,y-4,x+s*22,y+6,x+s*36,y+1);g.bezierCurveTo(x+s*23,y+8,x+s*12,y+3,x,y+10);g.fill()}
 /* la lanterne */
 {const[x,y]=v.lanterne;trait([[x,y+22],[x,y+4]],'#4a3424',2);E(x,y,4.6,5.6,'#ffe9a8');g.fillStyle='#c9922a';g.fillRect(x-5,y-8,10,2.6);g.fillRect(x-4,y+4,8,2)}
}
window.PointuAngles={peindre,VUES};
})();
