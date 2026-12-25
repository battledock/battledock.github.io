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
let SX=262;const GRUES=[[212,150,'#3a3444',0],[286,196,'#111521',1]];
function grue(x,h,c){const sol=HZ,w=h*.42,t=sol-h*.68;T([[x,sol],[x+w*.12,t]],c,h*.035);T([[x+w,sol],[x+w*.88,t]],c,h*.035);T([[x+w*.04,sol-h*.25],[x+w*.96,sol-h*.25]],c,h*.02);
 T([[x+w*.06,sol-h*.25],[x+w*.88,t]],c,h*.009);R(x-h*.3,t-h*.04,w+h*.5,h*.055,c);T([[x+w*.3,t],[x+w*.45,sol-h],[x+w*.75,t]],c,h*.02);T([[x+w*.45,sol-h],[x-h*.28,t]],c,h*.007);T([[x+w*.45,sol-h],[x+w+h*.18,t]],c,h*.007);R(x+w*.55,t-h*.09,h*.1,h*.06,c)}
function peindre(){
 s=7;const[a,ax]=toile();g=ax;
 const k=HZ/430;
 SX=A.astre[0];const[,haut,ray,teinte]=A.astre,ay=HZ-haut*k;
 R(0,0,L,HZ,grad(0,HZ,A.ciel));
 if(moment==='nuit')for(let i=0;i<150;i++){g.globalAlpha=.2+al(i+3)*.7;rond(al(i)*L,al(i+40)*HZ*.8,al(i+80)>.93?1.2:.6,'#dfe8ff')}g.globalAlpha=1;
 halo(SX,ay,moment==='nuit'?110:230,A.lueur);rond(SX,ay,ray,teinte);
 for(let i=0;i<26;i++){const y=(60+r()*280)*k,x=r()*430-60,w=60+r()*170;g.globalAlpha=(.05+r()*.12)*(moment==='jour'?2:1);g.fillStyle=A.nuage;g.beginPath();g.ellipse(x,y,w,2+r()*5,0,0,7);g.fill()}g.globalAlpha=1;
 let p=[[0,HZ]];for(let x=0;x<=L;x+=10)p.push([x,HZ-26-Math.sin(x/63)*11-Math.sin(x/23)*4]);p.push([L,HZ]);P(p,A.colline);
 if(lieu==='joliette'){
  for(let x=0;x<L;){const w=7+r()*14,h=7+r()*19;R(x,HZ-h,w,h,A.ville);for(let i=0;i<4;i++)if(r()>.6)R(x+2+r()*(w-4),HZ-h+2+r()*(h-4),1.2,1.6,A.fen);x+=w+1}
  for(const[x,h,c]of GRUES)grue(x,h,c);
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
 P([[0,QY],[176,QY],[176,QY+9],[0,QY+9]],'#05080e');R(0,QY+9,168,H,'#05080e');R(0,QY,176,1.2,'rgba(255,205,150,.75)');for(const x of[26,88,150])R(x,QY,9,H,'#05080e');
 rond(52,QY-4,6,'#05080e');R(46,QY-10,12,8,'#05080e');devant=b;
}
function grain(n,c,x){const d=x.getImageData(0,0,c.width,c.height),q=d.data;let v=12345;for(let i=0;i<q.length;i+=4){v=(v*1103515245+12345)&0x7fffffff;const e=((v>>16)/32768-.5)*n;q[i]+=e;q[i+1]+=e;q[i+2]+=e}x.putImageData(d,0,0)}
function bateau(t){
 const x=(180+t*1.2)%620,y=HZ+Math.sin(t*.8)*.6;
 P([[x-160,y-13],[x-2,y-13],[x-14,y+2],[x-146,y+2]],'#111521');
 for(let i=0;i<9;i++)for(let j=0;j<1+Math.floor(al(i)*3);j++)R(x-136+i*12,y-20-j*7,11,6,['#1b2230','#2a1f26','#16262e'][Math.floor(al(i*7+j)*3)]);
 R(x-26,y-36,12,23,'#111521');R(x-20,y-46,3,10,'#111521');if(Math.sin(t*2)>0)rond(x-18.5,y-47,1.3,'#ff6a50');
}
function mer(t){
 for(let i=0;i<430;i++){const u=al(i),y=HZ+2+u*u*(H-HZ),k=(y-HZ)/(H-HZ),refl=al(i+600)<.45,w=2+k*30*al(i+1200);
  const x=refl?SX+(al(i+1800)-.5)*(26+k*170)+Math.sin(t*1.4+i)*(2+k*8):((al(i+1800)*L+t*(2+k*12)*(i%2?1:-.6))%L+L)%L;
  g.globalAlpha=Math.max(0,(refl?.75*(1-k*.75):.16)*(.55+.45*Math.sin(t*2.1+i*1.7)));R(x-w/2,y+Math.sin(t*1.1+i)*.8,w,.8+k*1.4,refl?A.reflet:A.vague)}
 g.globalAlpha=1;
}
/* le pêcheur : le perso du joueur (sa tête, sa coupe, sa tenue), pris à contre-jour */
const OMBRE={aube:['#1a1830',.34],jour:['#0c2038',.14],soir:['#0a0e18',.4],nuit:['#040814',.56]};
let perso=apparence(0),tete=null,teteDe='';
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
function tetePrete(){
 if(tete&&teteDe===moment)return tete;teteDe=moment;const c=document.createElement('canvas');c.width=60;c.height=47;const x=c.getContext('2d');
 x.drawImage(Perso.poseDe(perso,'droite',0),36,28,60,47,0,0,60,47);x.globalCompositeOperation='source-atop';x.globalAlpha=OMBRE[moment][1];x.fillStyle=OMBRE[moment][0];x.fillRect(0,0,60,47);return tete=c}
function pecheur(t,plie){
 const X=130,y=QY,o=Math.sin(t*1.7)*.8,E=1.3,[fonce,f]=OMBRE[moment],PAL=Perso.PALETTES;
 const teint=(k)=>{const v=perso[k];return mel(typeof v==='string'?v:PAL[k][v]||PAL[k][0],fonce,f)};
 const veste=teint('veste'),pant=teint('pantalon'),chaus=teint('chaussures'),peau=teint('peau'),court=[1,2,4].includes(perso.bas|0);
 g.save();g.translate(X,y);g.scale(E,E);g.translate(-X,-y);
 /* les jambes pendent au bord du quai */
 T([[X-8,y-5],[X+14,y-3]],pant,9);T([[X+14,y-3],[X+19,y+18]],court?peau:pant,7);if(court)T([[X+13,y-3],[X+15,y+6]],pant,8);T([[X+19,y+20],[X+25,y+21]],chaus,6);
 P([[X-13,y-3],[X-15,y-30+o],[X-9,y-42+o],[X+3,y-43+o],[X+8,y-30+o],[X+7,y-4]],veste);
 g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(tetePrete(),X-19,y-67+o,34,26.6);
 T([[X-4,y-35+o],[X+9,y-23],[X+21,y-27]],mel(veste,'#000000',.22),6);rond(X+22,y-27,2.8,peau);
 g.globalAlpha=.55;T([[X+3,y-42+o],[X+8,y-30+o],[X+7,y-7]],A.reflet,1);T([[X+19,y],[X+22,y+15]],A.reflet,.8);g.globalAlpha=1;
 const bx=X+128-plie*.5,by=y-92+plie;
 g.strokeStyle='#05080e';g.lineWidth=1.8;g.beginPath();g.moveTo(X+16,y-25);g.quadraticCurveTo(X+84,y-74-plie*.3,bx,by);g.stroke();
 g.restore();
 return[X+(bx-X)*E,y+(by-y)*E];
}
window.Scene={L,
 moi(av){perso=apparence(av);tete=null},
 moment_:()=>moment,
 actualiser(){if(regler()&&fixe)peindre()},
 taille(h,d){regler();H=h;D=d;HZ=Math.round(H*.566);QY=Math.round(H*.708);peindre()},
 lieu(l){lieu=l;peindre()},
 get H(){return H},get HZ(){return HZ},get QY(){return QY},
 /* plan : 'fond' puis pecheur puis 'premier' */
 fond(ctx,t){g=ctx;g.drawImage(fixe,0,0,L,H);
  if(lieu==='joliette'){for(const[x,h,,i]of GRUES){const w=h*.42,y=HZ-h*.68,cx=x-h*.2+(w+h*.3)*(.5+.5*Math.sin(t*(.13+i*.05)+i*2)),b=y+h*(.16+.14*(.5+.5*Math.sin(t*.29+i)));T([[cx,y],[cx,b]],'#111521',1);R(cx-h*.045,b,h*.09,h*.04,'#111521')}
   if(Math.sin(t*1.8)>.3)rond(286+196*.42*.45,HZ-196-2,1.6,'#ff6a50');bateau(t)}
  mer(t);
  for(let i=0;i<(moment==='nuit'?0:3);i++){const x=((t*(9+i*2)+i*140)%(L+60))-30,y=HZ*.42+i*22+Math.sin(t*.6+i)*5,a=Math.sin(t*5+i*2)*3;T([[x-6,y-a],[x,y],[x+6,y-a]],'rgba(9,14,24,.75)',1.2)}},
 pecheur(ctx,t,plie){g=ctx;g.drawImage(devant,0,0,L,H);return pecheur(t,plie)},
 /* le bas s'assombrit pour le texte du menu */
 voile(ctx){g=ctx;R(0,QY,L,H-QY,grad(QY,H,['rgba(0,0,0,0)','rgba(3,6,12,.9)','rgba(3,6,12,.95)']))}
};
})();
