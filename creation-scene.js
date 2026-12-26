/* Le studio de creation.html : bleu nuit, faisceau, socle. lire() donne l'apparence, bas() la hauteur prise par les commandes. */
window.Studio=function(cv,lire,bas){
const g=cv.getContext('2d'),TAU=Math.PI*2;
let W=0,H=0,K=2,sol=0,E=4,fond=null,pres=false,sens=1,face=1,fete=-9,t=0,avant=0,perso=null,cle='',z=0,glisse=null;
const halo=(c,x,y,a,b,rvb,al)=>{c.save();c.translate(x,y);c.scale(1,b/a);const q=c.createRadialGradient(0,0,0,0,0,a);q.addColorStop(0,`rgba(${rvb},${al})`);q.addColorStop(1,`rgba(${rvb},0)`);c.fillStyle=q;c.fillRect(-a,-a,2*a,2*a);c.restore()};
const rond=(c,x,y,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()};
function peindre(){fond=document.createElement('canvas');fond.width=cv.width;fond.height=cv.height;const c=fond.getContext('2d');c.scale(K,K);
 const X=W/2,R=Math.min(134,E*33),q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,'#0b1220');q.addColorStop(.6,'#17243b');q.addColorStop(1,'#080d18');c.fillStyle=q;c.fillRect(0,0,W,H);
 halo(c,X,sol*.58,W*.56,sol*.5,'96,132,190',.55);halo(c,X,sol*.44,W*.29,sol*.3,'190,212,245',.22);
 c.save();c.filter=`blur(${30*K}px)`;c.fillStyle='rgba(200,220,255,.09)';c.beginPath();c.moveTo(X-40,-60);c.lineTo(X+40,-60);c.lineTo(X+154,sol);c.lineTo(X-154,sol);c.fill();c.restore();
 halo(c,X,sol,R*1.42,R*.33,'170,200,245',.35);
 c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=60;c.shadowOffsetY=30;rond(c,X,sol+12,R,R*.21,'#121c30');c.restore();rond(c,X,sol+2,R,R*.21,'#24344f');
 c.strokeStyle='#f4ad63';c.lineWidth=1.5;c.beginPath();c.ellipse(X,sol+2,R*.9,R*.18,0,0,TAU);c.stroke()}
function taille(){const w=cv.clientWidth,h=cv.clientHeight,s=Math.round(h-bas()-34);if(!w||!h)return false;K=Math.min(2,devicePixelRatio||1);
 if(Math.round(w*K)!==cv.width||Math.round(h*K)!==cv.height||s!==sol){cv.width=Math.round(w*K);cv.height=Math.round(h*K);W=w;H=h;sol=s;E=Math.max(1.8,Math.min(4.05,(sol-(document.getElementById('retour').hidden?96:128))/114));peindre()}return true}
function image(ms){
 requestAnimationFrame(image);const dt=Math.min(.05,(ms-avant)/1000||0);avant=ms;t+=dt;if(!taille())return;
 const a=lire(),k=JSON.stringify(a);if(k!==cle){cle=k;perso=a}
 face+=(sens-face)*Math.min(1,dt*10);z+=((pres?1:0)-z)*Math.min(1,dt*6);
 g.setTransform(1,0,0,1,0,0);g.drawImage(fond,0,0);g.setTransform(K,0,0,K,0,0);
 const X=W/2;
 /* poussière dans le faisceau */
 for(let i=0;i<22;i++){const u=(i*.618+t*.012*(1+i%3))%1,y=sol-u*(sol-30),x=X+Math.sin(i*7.3+t*.3)*(40+(1-u)*100);g.fillStyle=`rgba(210,228,255,${.28*Math.sin(u*Math.PI)})`;g.fillRect(x,y,1.6,1.6)}
 /* le perso : en pied, ou de près pour le visage */
 const saut=Math.max(0,1-(t-fete)/.45),haut=Math.sin(saut*Math.PI)*7,e=E*(1+z*.55),Y=sol+z*(sol*.5+101*E*1.55-sol);
 rond(g,X+6,sol+2,16.5*E,2.3*E,`rgba(0,0,0,${.45*(1-z*.6)})`);
 g.save();g.translate(X,Y-haut*E);g.scale((Math.abs(face)<.12?.12*Math.sign(face||1):face)*e,e);
 QuaiPerso.dessiner(g,perso,{phase:0,marche:0,course:0,t,cligne:t%3.4<.13,regard:saut*.8});
 g.restore();
{const q=g.createLinearGradient(0,sol+14,0,sol+56);q.addColorStop(0,'rgba(10,16,30,0)');q.addColorStop(1,'rgba(10,16,30,'+(.96*z)+')');g.fillStyle=q;g.fillRect(0,sol+14,W,H-sol-14)}
 if(t-fete<.8){const u=(t-fete)/.8;let n=7;const al=()=>(n=(n*16807)%2147483647)/2147483647;g.lineWidth=1.3;g.strokeStyle=`rgba(255,226,170,${1-u})`;
  for(let i=0;i<22;i++){const an=al()*TAU,r=(22+al()*34)*E*(.35+u*.75),x=X+Math.cos(an)*r*.7,y=sol-62*E+Math.sin(an)*r,s=(1-u)*(2.4+al()*4);g.beginPath();g.moveTo(x-s,y);g.lineTo(x+s,y);g.moveTo(x,y-s);g.lineTo(x,y+s);g.stroke()}}
}
/* un glissement du doigt retourne le personnage */
cv.addEventListener('pointerdown',e=>glisse=e.clientX);
cv.addEventListener('pointerup',e=>{if(glisse===null)return;const d=e.clientX-glisse;glisse=null;if(Math.abs(d)>30)sens=Math.sign(d);else fete=t});
cv.addEventListener('pointercancel',()=>glisse=null);
requestAnimationFrame(image);
return{cadrer(v){pres=v},fete(){fete=t}};
};
