/* La pétanque : la fête. Guirlandes et fanions des concours, lanternes, confettis, feux d'artifice. */
'use strict';
window.Fete=(()=>{
const TEINTES=['#ff5a4a','#ffd24a','#4ac8ff','#7aff8a','#ff7ad0','#fff2d0'];
const hasard=(a,b)=>a+Math.random()*(b-a),parmi=()=>TEINTES[Math.random()*TEINTES.length|0];
let parts=[],fusees=[],reste=0,prochain=0,boum=null;
function feux(duree){reste=Math.max(reste,duree);prochain=0}
function stop(){reste=0;parts=[];fusees=[]}
function confettis(W,H,n=90){for(let i=0;i<n;i++)parts.push({x:hasard(0,W),y:hasard(-H*.3,0),vx:hasard(-30,30),vy:hasard(60,170),g:25,v:hasard(2.5,4),c:parmi(),papier:hasard(0,6),frein:.995})}
function exploser(x,y){const c=parmi(),c2=parmi(),forme=Math.random()*3|0,n=110;
 for(let i=0;i<n;i++){const a=i/n*6.283+hasard(-.05,.05),v=forme===1?(i%2?190:105):forme===2?hasard(150,175):hasard(30,200);
  parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:70,v:hasard(1.1,2),c:i%3?c:c2,trainee:1,frein:.965,scint:forme===0})}
 parts.push({x,y,vx:0,y0:y,vy:0,g:0,v:.35,c,eclair:1});boum&&boum()}
/* les guirlandes tendues au-dessus du terrain, dans la perspective */
function decor(g,projeter,theme,t){if(!theme)return;
 const rangs=theme==='quartier'?[14]:[14,17];
 rangs.forEach((z,k)=>{const N=26,pts=[];for(let i=0;i<=N;i++){const u=i/N,x=-4.6+9.2*u,y=(theme==='rade'?5.7:4.3)+k*.25-Math.sin(u*3.1416)*.55+Math.sin(t*1.6+u*5+k*2)*.035,p=projeter(x,y,z);if(p)pts.push([...p,i])}
  if(pts.length<2)return;g.strokeStyle='rgba(30,20,40,.75)';g.lineWidth=1.2;g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
  const a=projeter(0,0,z),b=projeter(1,0,z);if(!a||!b)return;const m=Math.abs(b[0]-a[0]);
  for(const[x,y,i]of pts){const c=theme==='rade'?['#ffcf5a','#fff0c4','#ff5a6a'][(i+k)%3]:TEINTES[(i+k)%5];
   if(theme==='quartier'||(theme==='port'&&k===1)){const h=m*.24,l=m*.085,bat=Math.sin(t*4+i*1.3+k)*l*.5;g.fillStyle=c;g.beginPath();g.moveTo(x-l,y);g.lineTo(x+l,y);g.lineTo(x+bat,y+h);g.fill()}
   else{const s=.7+.3*Math.sin(t*3+i*2.1+k),r=m*.042;g.globalCompositeOperation='lighter';const d=g.createRadialGradient(x,y+r,0,x,y+r,r*5);d.addColorStop(0,theme==='port'?`rgba(255,196,110,${.55*s})`:`rgba(255,235,190,${.6*s})`);d.addColorStop(1,'rgba(255,190,100,0)');g.fillStyle=d;g.fillRect(x-r*5,y-r*4,r*10,r*10);g.globalCompositeOperation='source-over';
    g.fillStyle=theme==='rade'&&i%2?c:'#fff0c4';g.beginPath();g.arc(x,y+r,r,0,7);g.fill()}}});
 /* les lanternes qui montent, et les projecteurs du Mondial */
 if(theme==='port'){g.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const u=(t*.035+i*.143)%1,p=projeter(-5+i*1.7+Math.sin(t*.4+i)*.5,1+u*5,17);if(!p)continue;const d=g.createRadialGradient(p[0],p[1],0,p[0],p[1],16);d.addColorStop(0,'rgba(255,200,100,.95)');d.addColorStop(.3,'rgba(255,130,50,.55)');d.addColorStop(1,'rgba(255,90,30,0)');g.fillStyle=d;g.fillRect(p[0]-16,p[1]-16,32,32)}g.globalCompositeOperation='source-over'}
 if(theme==='rade'){g.globalCompositeOperation='lighter';for(const[s,ph]of[[-1,0],[1,2]]){const a=projeter(s*4.6,0,14);if(!a)continue;const x=a[0],y=a[1],v=Math.sin(t*.7+ph)*.45-s*.15;const d=g.createLinearGradient(x,y,x+Math.sin(v)*300,y-300);d.addColorStop(0,'rgba(255,214,140,.17)');d.addColorStop(1,'rgba(255,214,140,0)');g.fillStyle=d;g.beginPath();g.moveTo(x-3,y);g.lineTo(x+Math.sin(v-.1)*420,y-420);g.lineTo(x+Math.sin(v+.1)*420,y-420);g.lineTo(x+3,y);g.fill()}g.globalCompositeOperation='source-over'}}
/* les particules : fusées, gerbes, confettis */
function dessiner(g,dt,W,H){
 if(reste>0){reste-=dt;prochain-=dt;if(prochain<=0){prochain=hasard(.22,.6);fusees.push({x:hasard(W*.12,W*.88),y:H*.75,cible:hasard(H*.1,H*.38),vx:hasard(-25,25)})}}
 g.lineCap='round';
 for(let i=fusees.length-1;i>=0;i--){const f=fusees[i];f.y-=H*.75*dt;f.x+=f.vx*dt;g.strokeStyle='rgba(255,230,170,.85)';g.lineWidth=2;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x-f.vx*.03,f.y+22);g.stroke();if(f.y<=f.cible){fusees.splice(i,1);exploser(f.x,f.y)}}
 for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.v-=dt*(p.papier!==undefined?.6:1);if(p.v<=0||p.y>H+20){parts.splice(i,1);continue}
  const k=Math.pow(p.frein||1,dt*60);p.vx*=k;p.vy=p.vy*k+p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const a=Math.max(0,Math.min(1,p.v));
  if(p.eclair){g.globalCompositeOperation='lighter';const R=130,d=g.createRadialGradient(p.x,p.y,0,p.x,p.y,R);d.addColorStop(0,`rgba(255,240,215,${a*1.8})`);d.addColorStop(1,'rgba(255,200,140,0)');g.fillStyle=d;g.fillRect(p.x-R,p.y-R,R*2,R*2);g.globalCompositeOperation='source-over';continue}
  if(p.papier!==undefined){p.papier+=dt*7;g.save();g.translate(p.x+Math.sin(p.papier)*6,p.y);g.rotate(p.papier*.6);g.globalAlpha=a;g.fillStyle=p.c;g.fillRect(-4,-2.5,8,5*Math.abs(Math.cos(p.papier))+1);g.restore();continue}
  g.globalCompositeOperation='lighter';g.globalAlpha=a*(p.scint&&Math.random()<.3?.25:1);g.strokeStyle=p.c;g.lineWidth=2.4;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.07,p.y-p.vy*.07);g.stroke();g.fillStyle='#fff';g.fillRect(p.x-.8,p.y-.8,1.6,1.6);g.globalCompositeOperation='source-over';g.globalAlpha=1}
}
return{feux,stop,confettis,decor,dessiner,actif:()=>reste>0||parts.length>0||fusees.length>0,son:f=>boum=f}})();
