/* La cabine d'essayage au bord du quai (creation.html seulement) : décor, lumière, caméra et gestes du perso */
window.Studio=function(cv,lire){
const g=cv.getContext('2d'),TAU=Math.PI*2;
let W=0,H=0,K=2,fond=null,but='buste',allure=0,sens=1,face=1,fete=-9,phase=0,t=0,avant=0,perso=null,cle='',cam=null,glisse=null;
const PT=Portrait();let ptCle='',cligneA=2,cligneFin=0,gx=0,gy=0,vx=0,vy=0,regardA=1,doigt=null,sourire=.2,joie=0;
const hasard=n=>()=>(n=(n*16807)%2147483647)/2147483647;
const rond=(c,x,y,a,b,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,a,b,0,0,TAU);c.fill()};
const halo=(c,x,y,r,col)=>{const q=c.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,col);q.addColorStop(1,'rgba(255,170,120,0)');c.fillStyle=q;c.fillRect(x-r,y-r,2*r,2*r)};
function peindre(){fond=document.createElement('canvas');fond.width=cv.width;fond.height=cv.height;const c=fond.getContext('2d');c.scale(K,K);const HZ=H*.55,SOL=H*.8,al=hasard(31);
 let q=c.createLinearGradient(0,0,0,HZ);[['#1d2458',0],['#57428a',.38],['#b4618c',.66],['#f08a80',.86],['#ffc58a',1]].forEach(([k,p])=>q.addColorStop(p,k));c.fillStyle=q;c.fillRect(0,0,W,HZ);
 for(let i=0;i<60;i++)rond(c,al()*W,al()*HZ*.45,al()*.9,al()*.9,'rgba(255,240,230,.7)');
 const sx=W*.7,sy=HZ-H*.09;halo(c,sx,sy,H*.42,'rgba(255,160,110,.5)');q=c.createLinearGradient(0,sy-40,0,sy+40);q.addColorStop(0,'#fff0c4');q.addColorStop(1,'#ff8a70');rond(c,sx,sy,H*.082,H*.082,q);
 for(const[x,y,w]of[[.1,.2,.34],[.55,.3,.3],[.05,.4,.22],[.72,.15,.24]]){for(let i=0;i<5;i++)rond(c,W*(x+w*(i/5+al()*.1)),HZ*y+al()*5,W*w*.17,5+al()*5,'rgba(92,52,112,.55)');rond(c,W*(x+w*.45),HZ*y+9,W*w*.5,3,'rgba(255,170,130,.55)')}
 c.fillStyle='#7a5088';c.beginPath();c.moveTo(0,HZ);for(let x=0;x<=W;x+=W/12)c.lineTo(x,HZ-26-al()*34);c.lineTo(W,HZ);c.fill();
 c.fillStyle='#33204e';for(let x=0;x<W;){const w=12+al()*22,h=10+al()*30;c.fillRect(x,HZ-h,w,h);if(al()<.6)for(let i=0;i<3;i++){c.fillStyle='#ffd08a';c.fillRect(x+3+al()*(w-7),HZ-h+4+al()*(h-9),1.8,2.4);c.fillStyle='#33204e'}x+=w}
 c.strokeStyle='#33204e';c.lineWidth=2.4;for(const x of[W*.14,W*.88]){const h=H*.19;c.beginPath();c.moveTo(x-12,HZ);c.lineTo(x-3,HZ-h);c.lineTo(x+3,HZ-h);c.lineTo(x+12,HZ);c.moveTo(x-30,HZ-h+2);c.lineTo(x+46,HZ-h+2);c.moveTo(x,HZ-h-16);c.lineTo(x+46,HZ-h+2);c.moveTo(x,HZ-h-16);c.lineTo(x-30,HZ-h+2);c.moveTo(x,HZ-h);c.lineTo(x,HZ-h-16);c.stroke()}
 q=c.createLinearGradient(0,HZ,0,SOL);q.addColorStop(0,'#d87e8a');q.addColorStop(.35,'#7a4c86');q.addColorStop(1,'#28204c');c.fillStyle=q;c.fillRect(0,HZ,W,SOL-HZ);
 for(let i=0;i<170;i++){const u=al()**1.4,y=HZ+2+u*(SOL-HZ),pres=al()<.55;c.fillStyle=pres?`rgba(255,214,160,${.7-u*.4})`:'rgba(190,170,240,.22)';c.fillRect(pres?sx+(al()-.5)*(20+u*110):al()*W,y,3+al()*u*24,1+u)}
 /* le plancher du ponton, en perspective */
 q=c.createLinearGradient(0,SOL-14,0,H);q.addColorStop(0,'#8a5560');q.addColorStop(.3,'#62394e');q.addColorStop(1,'#271634');c.fillStyle=q;c.fillRect(0,SOL-14,W,H-SOL+14);
 c.strokeStyle='rgba(20,8,32,.55)';c.lineWidth=1.4;for(let i=-9;i<=9;i++){c.beginPath();c.moveTo(W/2+i*W*.085,SOL-14);c.lineTo(W/2+i*W*.21,H);c.stroke()}
 for(let i=0;i<120;i++){c.fillStyle=al()<.5?'rgba(255,190,150,.12)':'rgba(15,5,25,.25)';c.fillRect(al()*W,SOL-10+al()*(H-SOL),6+al()*18,1)}
 c.fillStyle='#b9786c';c.fillRect(0,SOL-17,W,3.4);
 /* tonneau, caisses, bouée, bitte d'amarrage */
 const trait=(x,y,w,h)=>{c.strokeStyle='#1a0e2c';c.lineWidth=1.4;c.strokeRect(x,y,w,h)};
 const caisse=(x,y,w,h)=>{const d=c.createLinearGradient(x,y,x+w,y+h);d.addColorStop(0,'#9a6450');d.addColorStop(1,'#4a2a3c');c.fillStyle=d;c.fillRect(x,y,w,h);trait(x,y,w,h);trait(x+4,y+4,w-8,h-8);c.beginPath();c.moveTo(x+4,y+4);c.lineTo(x+w-4,y+h-4);c.stroke()};
 caisse(W*.02,SOL-46,52,46);caisse(W*.06,SOL-78,34,32);
 {const x=W*.88,y=SOL+4;const d=c.createLinearGradient(x-22,0,x+22,0);d.addColorStop(0,'#4a2a40');d.addColorStop(.6,'#8a5254');d.addColorStop(1,'#c07c62');c.fillStyle=d;c.beginPath();c.moveTo(x-18,y);c.quadraticCurveTo(x-27,y-28,x-18,y-56);c.lineTo(x+18,y-56);c.quadraticCurveTo(x+27,y-28,x+18,y);c.closePath();c.fill();c.strokeStyle='#1a0e2c';c.lineWidth=1.4;c.stroke();c.fillStyle='#24122e';c.fillRect(x-23,y-44,46,4);c.fillRect(x-23,y-16,46,4);rond(c,x,y-56,18,5,'#a86a5c')}
 c.lineWidth=7;c.strokeStyle='#c23c50';c.beginPath();c.arc(W*.83,SOL-72,13,0,TAU);c.stroke();c.strokeStyle='#f2e8e0';c.setLineDash([7,13.4]);c.stroke();c.setLineDash([]);
 /* le réverbère */
 {const x=W*.2,y=SOL-6,h=H*.5;c.fillStyle='#1f1236';c.fillRect(x-2.5,y-h,5,h);c.fillRect(x-9,y-10,18,10);c.fillStyle='#ffe2a6';c.beginPath();c.moveTo(x-9,y-h-20);c.lineTo(x+9,y-h-20);c.lineTo(x+6,y-h);c.lineTo(x-6,y-h);c.fill();c.fillStyle='#1f1236';c.beginPath();c.moveTo(x-14,y-h-19);c.lineTo(x,y-h-32);c.lineTo(x+14,y-h-19);c.fill();halo(c,x,y-h-10,70,'rgba(255,200,130,.55)')}
}
function taille(){const w=cv.clientWidth,h=cv.clientHeight;K=Math.min(2,devicePixelRatio||1);if(!w||!h)return false;if(Math.round(w*K)!==cv.width||Math.round(h*K)!==cv.height){cv.width=Math.round(w*K);cv.height=Math.round(h*K);W=w;H=h;cam=null;peindre()}return true}
/* la caméra : [zoom, hauteur visée dans le repère du perso, place de ce point à l'écran] */
function viser(){const base=H*.6/128;return{tete:[base*2.15,-99,.52],buste:[base*1.6,-72,.53],jambes:[base*1.45,-36,.55],pieds:[base*2.3,-14,.6],tout:[base,-58,.52]}[allure?'tout':but]}
function image(ms){
 requestAnimationFrame(image);const dt=Math.min(.05,(ms-avant)/1000||0);avant=ms;t+=dt;if(!taille())return;
 const a=lire(),k=JSON.stringify(a);if(k!==cle){cle=k;perso=a}

 if(but==='portrait'&&!allure){portrait(dt);return}
 const v=viser();if(!cam)cam=v.slice();for(let i=0;i<3;i++)cam[i]+=(v[i]-cam[i])*Math.min(1,dt*6);
 g.setTransform(1,0,0,1,0,0);g.drawImage(fond,0,0);g.setTransform(K,0,0,K,0,0);
 /* la vie du décor : reflets, mouettes, guirlande */
 const HZ=H*.55,SOL=H*.8;
 for(let i=0;i<26;i++){const p=(i*.618)%1,y=HZ+3+((i*.37)%1)*(SOL-HZ-20);g.fillStyle=`rgba(255,224,180,${Math.max(0,Math.sin(t*2.2+i*1.9))*.7})`;g.fillRect(W*p,y,4+i%5*3,1.3)}
 g.strokeStyle='#2c1c44';g.lineWidth=1.4;g.lineCap='round';for(let i=0;i<4;i++){const x=((i*137+t*(9+i*3))%(W+60))-30,y=H*(.16+i*.055)+Math.sin(t+i)*6,b=Math.sin(t*5+i)*3,s=5+i%2*2;g.beginPath();g.moveTo(x-s,y-b);g.quadraticCurveTo(x-s*.4,y-3,x,y);g.quadraticCurveTo(x+s*.4,y-3,x+s,y-b);g.stroke()}
 g.strokeStyle='rgba(31,18,54,.9)';g.lineWidth=1;g.beginPath();g.moveTo(0,H*.2);g.quadraticCurveTo(W*.5,H*.34,W,H*.17);g.stroke();
 g.globalCompositeOperation='lighter';for(let i=1;i<13;i++){const u=i/13,x=u*W,y=(1-u)*(1-u)*H*.2+2*(1-u)*u*H*.34+u*u*H*.17+4;halo(g,x,y,9+Math.sin(t*3+i)*1.5,'rgba(255,205,130,.8)')}g.globalCompositeOperation='source-over';
 /* le perso */
 const vit=[0,.95,1.45,0][allure],saut=Math.max(0,1-(t-fete)/.45),haut=Math.sin(saut*Math.PI)*7;
 if(allure===1||allure===2)phase+=dt*vit;else{const p=Math.round(phase*2)/2;phase+=(p-phase)*Math.min(1,dt*8)}
 face+=(sens-face)*Math.min(1,dt*10);
 const z=cam[0],X=W/2,Y=H*cam[2]-cam[1]*z;
 /* le projecteur au sol, et la lumière derrière lui */
 g.globalCompositeOperation='lighter';halo(g,X,Y-58*z,62*z,'rgba(255,190,150,.16)');g.save();g.translate(X,Y+4*z);g.scale(1,.2);halo(g,0,0,52*z,'rgba(255,196,130,.55)');g.restore();g.globalCompositeOperation='source-over';
 rond(g,X,Y+4.4*z,(19-haut*.6)*z,4*z,'rgba(20,6,34,.55)');
 g.save();g.translate(X,Y-haut*z);g.scale((Math.abs(face)<.12?.12*Math.sign(face||1):face)*z,z);
 const salut=allure===3;
 QuaiPerso.dessiner(g,perso,{phase,marche:allure===1||allure===2?1:0,course:allure===2?1:0,t,cligne:t%3.4<.13,regard:salut?.5:saut*.8,
   mains:salut?{devant:[-15+Math.sin(t*9)*3.5,-104+Math.abs(Math.cos(t*9))*1.5]}:undefined});
 g.restore();
 /* les étincelles quand on change quelque chose */
 if(t-fete<.8){const u=(t-fete)/.8,al=hasard(7);g.globalCompositeOperation='lighter';for(let i=0;i<22;i++){const an=al()*TAU,r=(22+al()*34)*z*(.35+u*.75),x=X+Math.cos(an)*r*.7,y=Y-62*z+Math.sin(an)*r,s=(1-u)*(2.4+al()*4);g.strokeStyle=`rgba(255,226,170,${1-u})`;g.lineWidth=1.3;g.beginPath();g.moveTo(x-s,y);g.lineTo(x+s,y);g.moveTo(x,y-s);g.lineTo(x,y+s);g.stroke()}g.globalCompositeOperation='source-over'}
 /* les bords s'assombrissent */
 {const q=g.createLinearGradient(0,0,0,H*.22);q.addColorStop(0,'rgba(14,8,36,.55)');q.addColorStop(1,'rgba(14,8,36,0)');g.fillStyle=q;g.fillRect(0,0,W,H*.22)}
}
/* le visage de près : peint quand il change, puis vivant (regard, clignements, sourire, souffle) */
function portrait(dt){
 const s=Math.min((H-46)/1300,W/880),x=W/2-525*s,y=H-1340*s;
 g.setTransform(1,0,0,1,0,0);g.drawImage(fond,0,0);g.setTransform(K,0,0,K,0,0);
 const k=cle+'|'+Math.round(s*K*1000);if(k!==ptCle){ptCle=k;PT.regler(perso,s*K)}
 g.fillStyle='rgba(18,10,42,.42)';g.fillRect(0,0,W,H);g.globalCompositeOperation='lighter';halo(g,W*.68,y+520*s,H*.55,'rgba(255,160,100,.3)');
 for(let i=0;i<14;i++){const u=(i*.618)%1,yy=(((i*.377)-t*.012*(1+i%3))%1+1)%1;halo(g,u*W,yy*H,7+i%4*5,`rgba(255,200,140,${.1+.1*Math.sin(t*1.3+i)})`)}g.globalCompositeOperation='source-over';
 if(t>cligneA){cligneFin=t+.17;cligneA=t+(Math.random()<.18?.32:2.2+Math.random()*3)}
 const c=t<cligneFin?Math.sin((cligneFin-t)/.17*Math.PI):0;
 if(doigt){vx=Math.max(-13,Math.min(13,(doigt[0]-W/2)/W*40));vy=Math.max(-5,Math.min(6,(doigt[1]-(y+525*s))/H*24))}
 else if(t>regardA){regardA=t+1.2+Math.random()*2.6;const loin=Math.random()<.4;vx=loin?(Math.random()-.5)*18:0;vy=loin?(Math.random()-.5)*5:0}
 gx+=(vx-gx)*Math.min(1,dt*16);gy+=(vy-gy)*Math.min(1,dt*16);
 joie=Math.max(0,1-(t-fete)/1.4);const cible=joie>0?.95:.18+Math.max(0,Math.sin(t*.37))*.14;sourire+=(cible-sourire)*Math.min(1,dt*7);
 g.fillStyle='rgba(10,4,26,.001)';PT.dessiner(g,x,y,s,{t,cligne:Math.min(1,c*1.15),gx,gy,sourire,hausse:Math.sin(Math.max(0,1-(t-fete)/.6)*Math.PI)});
 {const q=g.createLinearGradient(0,H-80,0,H);q.addColorStop(0,'rgba(22,14,44,0)');q.addColorStop(1,'rgba(22,14,44,.85)');g.fillStyle=q;g.fillRect(0,H-80,W,80);
  const q2=g.createLinearGradient(0,0,0,H*.2);q2.addColorStop(0,'rgba(14,8,36,.55)');q2.addColorStop(1,'rgba(14,8,36,0)');g.fillStyle=q2;g.fillRect(0,0,W,H*.2)}
 if(t-fete<.8){const u=(t-fete)/.8,al=hasard(7);g.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const an=al()*TAU,r=(.62+al()*.35)*430*s*(.7+u*.5),px=W/2+Math.cos(an)*r,py=y+520*s+Math.sin(an)*r,l=(1-u)*(3+al()*5);g.strokeStyle=`rgba(255,226,170,${1-u})`;g.lineWidth=1.3;g.beginPath();g.moveTo(px-l,py);g.lineTo(px+l,py);g.moveTo(px,py-l);g.lineTo(px,py+l);g.stroke()}g.globalCompositeOperation='source-over'}
}
const ou=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener('pointerdown',e=>doigt=ou(e));cv.addEventListener('pointermove',e=>{if(doigt)doigt=ou(e)});
for(const n of['pointerup','pointercancel','pointerleave'])cv.addEventListener(n,()=>doigt=null);
/* un glissement du doigt retourne le personnage */
cv.addEventListener('pointerdown',e=>glisse=e.clientX);
cv.addEventListener('pointerup',e=>{if(glisse===null)return;const d=e.clientX-glisse;glisse=null;if(Math.abs(d)>30)sens=Math.sign(d);else{fete=t}});
cv.addEventListener('pointercancel',()=>glisse=null);
requestAnimationFrame(image);
return{cadrer(c){but=c},allure(a){allure=a},fete(){fete=t}};
};
