/* La ville : les outils de dessin partagés par les quatre places. Chaque place a son propre fichier. */
const Place=(()=>{
let g=null;
const lieux={};
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const R=(x,y,w,h,f,r=0)=>{g.fillStyle=f;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const S=(x,y,w,h,r,col,l=2)=>{g.strokeStyle=col;g.lineWidth=l;g.beginPath();g.roundRect(x,y,w,h,r);g.stroke()};
const E=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const G=(y0,y1,s)=>{const d=g.createLinearGradient(0,y0,0,y1);s.forEach((c,i)=>d.addColorStop(i/(s.length-1),c));return d};
const H=(x,y,a,c)=>{const d=g.createRadialGradient(x,y,0,x,y,a);d.addColorStop(0,c);d.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=d;g.fillRect(x-a,y-a,2*a,2*a)};
const al=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};
const F=(d,f)=>{g.fillStyle=f;g.fill(new Path2D(d))},K=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const LG=(x0,x1,s)=>{const d=g.createLinearGradient(x0,0,x1,0);s.forEach((c,i)=>d.addColorStop(i/(s.length-1),c));return d};
const lum=(x,y,a,c)=>{g.globalCompositeOperation='lighter';H(x,y,a,c);g.globalCompositeOperation='source-over'};
/* une silhouette : forme remplie, ombre à gauche, liseré du couchant à droite */
function corps(d,c,x0,x1){const p=new Path2D(d);g.fillStyle=LG(x0,x1,[mel(c,'#07060e',.6),mel(c,'#07060e',.2),c]);g.fill(p);g.save();g.clip(p);g.translate(-1.3,.6);g.strokeStyle='rgba(255,178,115,.85)';g.lineWidth=1.5;g.stroke(p);g.restore()}
/* la pierre de taille */
function pierre(x,y,w,h,c,a=9){R(x,y,w,h,G(y,y+h,[mel(c,'#ffc090',.1),mel(c,'#0a0814',.38)]));for(let j=0,yy=y;yy<y+h;j++,yy+=a){R(x,yy,w,.6,'rgba(20,8,20,.35)');R(x,yy+.6,w,.5,'rgba(255,215,180,.12)');for(let xx=x+(j%2)*11;xx<x+w;xx+=22){R(xx,yy,.6,Math.min(a,y+h-yy),'rgba(20,8,20,.3)');if(al(xx*yy)>.7)R(xx+1,yy+1,Math.min(20,x+w-xx-1),Math.min(a-1.5,y+h-yy-1),al(xx+yy)>.5?'rgba(255,200,160,.06)':'rgba(0,0,10,.09)')}}}
const corniche=(x,y,w)=>{R(x-6,y,w+12,4,'#d8bc9c',1);R(x-4,y+4,w+8,2,'#8a6c68');for(let i=x-2;i<x+w;i+=6)R(i,y+6,3,3,'#a8887a');R(x,y+9,w,3,'rgba(0,0,0,.35)')};
function arche(cx,y,w,sol){const r=w/2,p=`M ${cx-r} ${sol} L ${cx-r} ${y+r} A ${r} ${r} 0 0 1 ${cx+r} ${y+r} L ${cx+r} ${sol} Z`;
 /* les claveaux */
 for(let i=0;i<=10;i++){const a0=Math.PI+i*Math.PI/11,a1=a0+Math.PI/11-.02,R1=r+10;g.fillStyle=i==5?'#e8d0ac':i%2?'#b89880':'#c8a888';g.beginPath();g.arc(cx,y+r,R1+(i==5?3:0),a0,a1);g.arc(cx,y+r,r,a1,a0,true);g.fill()}
 R(cx-r-10,y+r,10,sol-y-r,'#b89880');R(cx+r,y+r,10,sol-y-r,'#9a7a6a');for(let yy=y+r+12;yy<sol;yy+=14){R(cx-r-10,yy,10,.7,'rgba(20,8,20,.4)');R(cx+r,yy,10,.7,'rgba(20,8,20,.4)')}R(cx-r-12,y+r-3,14,5,'#e0c8a8');R(cx+r-2,y+r-3,14,5,'#e0c8a8');
 F(p,'#140c14');g.save();g.clip(new Path2D(p));
 R(cx-r,y,w,sol-y,G(y,sol,['#6a2c30','#c8683c','#ffcf88']));
 /* dedans : lanternes, étals, ombres de la foule */
 for(const k of[-.5,.45]){R(cx+k*r,y,.8,r*.8,'#2a1418');E(cx+k*r+.4,y+r*.85,4,3,'#fff0c0');lum(cx+k*r,y+r*.85,22,'rgba(255,220,140,.8)')}
 R(cx-r,sol-30,w,4,'#e8d8c0');R(cx-r,sol-26,w,12,'#4a2024');for(let i=0;i<7;i++){const px=cx-r+6+i*w/7;F(`M ${px-6} ${sol-32} Q ${px} ${sol-38} ${px+6} ${sol-32} L ${px+10} ${sol-35} L ${px+9} ${sol-30} Z`,i%3?'#9ab8c8':'#d8705a')}
 for(let i=0;i<3;i++){const px=cx-r*.6+i*r*.6+al(cx+i)*8,py=sol-38-al(i+cx)*6;E(px,py-20,5,6,'rgba(50,18,26,.8)');F(`M ${px-10} ${py+8} Q ${px-10} ${py-14} ${px} ${py-14} Q ${px+10} ${py-14} ${px+10} ${py+8} Z`,'rgba(50,18,26,.8)')}
 g.restore();
 /* la verrière en fer forgé */
 const fer='#160e18';K(p,fer,3);K(`M ${cx-r} ${y+r} L ${cx+r} ${y+r}`,fer,2.6);K(`M ${cx} ${y+r} L ${cx} ${sol} M ${cx-r*.5} ${y+r} L ${cx-r*.5} ${y+r+16} M ${cx+r*.5} ${y+r} L ${cx+r*.5} ${y+r+16} M ${cx-r} ${y+r+16} L ${cx+r} ${y+r+16}`,fer,1.4);
 for(let i=1;i<6;i++){const a=Math.PI+i*Math.PI/6;K(`M ${cx} ${y+r} L ${cx+r*Math.cos(a)} ${y+r+r*Math.sin(a)}`,fer,1.1)}K(`M ${cx-r*.55} ${y+r} A ${r*.55} ${r*.55} 0 0 1 ${cx+r*.55} ${y+r}`,fer,1.1);lum(cx,sol-20,r*1.9,'rgba(255,160,80,.28)')}
function lanterne(x,sol){const f='#120e18';F(`M ${x-8} ${sol} L ${x-5} ${sol-12} L ${x-2.4} ${sol-14} L ${x-1.6} ${sol-132} L ${x+1.6} ${sol-132} L ${x+2.4} ${sol-14} L ${x+5} ${sol-12} L ${x+8} ${sol} Z`,f);K(`M ${x+1.4} ${sol-130} L ${x+2} ${sol-16}`,'rgba(255,190,130,.5)',.8);R(x-5,sol-48,10,3,f,1);
 K(`M ${x} ${sol-122} C ${x-16} ${sol-126} ${x-16} ${sol-108} ${x-7} ${sol-110} M ${x} ${sol-122} C ${x+16} ${sol-126} ${x+16} ${sol-108} ${x+7} ${sol-110}`,f,1.3);
 F(`M ${x-9} ${sol-154} L ${x+9} ${sol-154} L ${x+6} ${sol-134} L ${x-6} ${sol-134} Z`,'#ffdf9c');K(`M ${x} ${sol-154} L ${x} ${sol-134} M ${x-9} ${sol-154} L ${x-6} ${sol-134} L ${x+6} ${sol-134} L ${x+9} ${sol-154}`,f,1.2);F(`M ${x-12} ${sol-154} Q ${x} ${sol-168} ${x+12} ${sol-154} Z`,f);E(x,sol-167,2,3,f);lum(x,sol-144,60,'rgba(255,190,110,.55)')}
const SOL=524;
function lointain(graine){let d='M 0 420';for(let x=0,i=0;x<390;i++){const w=14+al(i+graine)*22,y=350+al(i*3+graine)*46+(x>90&&x<300?30:0);d+=` L ${x} ${y} L ${x+w/2} ${y-6} L ${x+w} ${y}`;x+=w}d+=' L 390 540 L 0 540 Z';F(d,G(340,500,['rgba(92,62,86,.95)','#2c2038']));
 for(let i=0;i<70;i++){const x=al(i+graine*7)*390,y=412+al(i+90+graine)*80;R(x,y,2,3,'rgba(255,200,130,.75)')}}
function bords(g1='#6a3c48',g2='#3c4458'){for(const[x,w,y,c]of[[-14,62,330,g1],[342,62,314,g2]]){pierre(x,y,w,SOL-y,c,13);corniche(x,y,w);F(`M ${x-4} ${y} L ${x+8} ${y-16} L ${x+w-8} ${y-16} L ${x+w+4} ${y} Z`,'#5a2a30');
 for(let j=y+24;j<SOL-70;j+=46)for(const k of[.3,.72]){const cx=x+w*k-6,on=al(j*k+x)>.45;R(cx-2,j-3,16,34,'#8a6a68',[8,8,0,0]);R(cx,j,12,28,on?G(j,j+28,['#ffd590','#c0683c']):'#161428',[6,6,0,0]);R(cx+5.6,j,1,28,'#2a1620');R(cx-3,j+30,18,3,'#b89484')}R(x+w*.5-13,SOL-48,26,48,'#1c1018',[13,13,0,0])}}
function enseigne(t,y,w){R(195-w/2,y,w,30,'#141020');S(195-w/2+3,y+3,w-6,24,1,'#c89a64',1);g.font='700 16px Oswald';g.letterSpacing='5px';g.textAlign='center';g.fillStyle='#ffe0b0';g.fillText(t,197.5,y+21);g.letterSpacing='0px'}
function sol(toile){
 R(0,SOL,390,110,G(SOL,634,['#4a3440','#1c1826']));
 g.save();g.globalAlpha=.34;g.filter='blur(1.6px)';for(let j=0;j<100;j++)g.drawImage(toile,0,(SOL-2-j*1.15)*2,780,2,Math.sin(j*.45)*(.3+j*.012),SOL+j,390,1.6);g.restore();
 R(0,SOL,390,110,G(SOL,634,['rgba(20,14,26,0)','rgba(20,16,30,.75)']));R(0,SOL,390,1.5,'rgba(255,200,150,.6)');
 for(let y=SOL+8,h=8;y<634;y+=h,h*=1.3){R(0,y,390,.7,'rgba(0,0,0,.35)');for(let x=0;x<390;x+=h*4.4)K(`M ${x} ${y} L ${195+(x-195)*1.08} ${y-h*.77}`,'rgba(0,0,0,.25)',.7)}
 R(0,632,390,128,G(632,760,['#1a2030','#04070d']));
 R(0,628,390,14,G(628,642,['#8a7470','#141420']));R(0,628,390,1.4,'rgba(255,190,130,.75)');for(let x=24;x<390;x+=38)R(x,629,1,12,'rgba(0,0,0,.5)')}
/* le décor fixe d'une place est peint une seule fois ; le ciel reste transparent, il vit derrière */
function peindre(id){const c=document.createElement('canvas');c.width=780;c.height=1520;const avant=g;g=c.getContext('2d',{willReadFrequently:true});g.scale(2,2);
 lieux[id].decor();sol(c);if(lieux[id].devant)lieux[id].devant();
 const d=g.getImageData(0,0,780,1520),q=d.data;let n=12345;for(let i=0;i<q.length;i+=4){n=(n*1103515245+12345)&0x7fffffff;const e=((n>>16)/32768-.5)*9;q[i]+=e;q[i+1]+=e;q[i+2]+=e}g.putImageData(d,0,0);g=avant;return c}
return{lieux,SOL,peindre,sur:c=>g=c,get g(){return g},mel,R,S,E,G,H,al,F,K,lum,pierre,corniche,arche,lanterne,lointain,bords,enseigne}})();
