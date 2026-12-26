/* La scène de creation.html : le quai au couchant, le marin en grand. Toucher le marin : il marche. */
window.Studio=function(cv,lire,bas,grosPlan){
const M=Marin,TAU=Math.PI*2;let g=cv.getContext('2d');
let W=0,H=0,K=2,t=0,avant=0,fete=-9,sp=null,attendu=null,apres=0,complet='',preparer=()=>{},vu='',attente=0,marche=false,pas=0,loupe=null,loupeVue='';
function taille(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;K=Math.min(2,devicePixelRatio||1);
  if(Math.round(w*K)!==cv.width||Math.round(h*K)!==cv.height){cv.width=Math.round(w*K);cv.height=Math.round(h*K)}W=w;H=h;return true}
const degrade=(y0,y1,a)=>{const q=g.createLinearGradient(0,y0,0,y1);a.forEach((v,i)=>q.addColorStop(i/(a.length-1),v));return q};
const rond=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()};
/* sol : la ligne des pieds ; u : une unité du décor */
let fige=null,figeCle='';
function decor(sol,u,dec){
  const hz=sol-118*u,cle=[cv.width,cv.height,Math.round(sol),u.toFixed(3)].join();
  if(cle!==figeCle){figeCle=cle;fige=fige||document.createElement('canvas');fige.width=cv.width;fige.height=cv.height;const ecran=g;g=fige.getContext('2d');g.setTransform(K,0,0,K,0,0);lointain(sol,u,hz);g=ecran}
  g.drawImage(fige,0,0,W,H);proche(sol,u,dec,hz);
}
function lointain(sol,u,hz){
  g.fillStyle=degrade(0,hz,['#15143a','#46265f','#a8467a','#f4806a','#ffc079']);g.fillRect(0,0,W,hz+2);
  let n=11;const al=()=>(n=(n*16807)%2147483647)/2147483647;
  for(let i=0;i<60;i++)rond(al()*W,al()*hz*.45,al()*1.1,al()*1.1,'#ffffff88');
  const q=g.createRadialGradient(W*.76,hz-60*u,8,W*.76,hz-60*u,300*u);q.addColorStop(0,'#ffe2a8bb');q.addColorStop(.3,'#ffae7048');q.addColorStop(1,'#ff8a7000');g.fillStyle=q;g.fillRect(0,0,W,hz);
  rond(W*.76,hz-54*u,46*u,46*u,'#ffefc6');
  g.fillStyle='#7a3a6c';g.beginPath();g.moveTo(0,hz);[[0,-6],[.12,-56],[.2,-34],[.36,-96],[.5,-24],[.63,-6],[1,-14],[1,0]].forEach(([a,b])=>g.lineTo(a*W,hz+b*u));g.fill();
  g.fillStyle=degrade(hz,sol-58*u,['#b4567a','#2c1845']);g.fillRect(0,hz,W,sol-58*u-hz+2);
  }
function proche(sol,u,dec,hz){
  let n=11;const al=()=>(n=(n*16807)%2147483647)/2147483647;
  for(let i=0;i<22;i++){const y=hz+4+i*2.6*u,w=(10+al()*(64-i*2))*u;g.fillStyle=`rgba(255,214,150,${.75-i/30})`;g.fillRect(W*.76-w/2+Math.sin(t*1.6+i*1.9)*5*u,y,w,1.5*u)}
  g.save();g.translate(W*.14,hz+4*u);g.scale(u,u);g.strokeStyle='#3a1c4a';g.lineWidth=4;g.stroke(new Path2D('M-22,0 L6,-240 L34,0 M6,-240 H122 M6,-240 L-32,-218 M104,-240 V-170 M92,-170 h24 v20 h-24z M-10,-78 L22,-128 M22,-78 L-10,-128'));g.lineWidth=2;g.stroke(new Path2D('M6,-266 V-240 M6,-266 L122,-240 M6,-266 L-32,-218'));g.restore();
  g.fillStyle=degrade(sol-58*u,sol+30*u,['#8a4a5c','#432440']);g.fillRect(0,sol-58*u,W,H);g.fillStyle='#ffb47a';g.fillRect(0,sol-59*u,W,2);
  g.strokeStyle='#24102a';g.lineWidth=2;const p=150*u;for(let x=-((dec*u)%p)-p;x<W+p;x+=p){g.beginPath();g.moveTo(x+40*u,sol-57*u);g.lineTo(x-6*u,sol+28*u);g.stroke();
    g.fillStyle='#140b1e';g.fillRect(x+100*u,sol-76*u,16*u,24*u);rond(x+108*u,sol-76*u,12*u,5*u,'#140b1e')}
  g.fillStyle='#1b0f24';g.fillRect(0,sol+28*u,W,H);g.fillStyle='#ffb47a55';g.fillRect(0,sol+28*u,W,2);
}
function image(ms){
  requestAnimationFrame(image);const dt=Math.min(.05,(ms-avant)/1000||0);avant=ms;t+=dt;if(!taille())return;
  const c=lire(),haut=H-bas(),sol=haut-44,k=Math.min(.95,(sol-92)/575,W/290),gp=grosPlan(),cle=JSON.stringify(c)+Math.round(k*50);
  /* un changement : le portrait tout de suite, la marche se peint quand on se pose */
  if(cle!==vu){vu=cle;clearTimeout(attente);clearTimeout(apres);if(attendu)attendu.annuler();complet='';const copie=Object.assign({},c),ech=Math.min(1.1,k*K);
    attente=setTimeout(()=>M.pret().then(()=>{if(vu!==cle)return;const n=M.creer(copie,ech,'soir',{seul:true,vite:true,pret:()=>{if(vu!==cle)return;if(sp&&sp!==n)sp.liberer();sp=n}});attendu=n}),sp?30:0);
    preparer=()=>{if(vu!==cle||complet===cle)return;complet=cle;const n=M.creer(copie,ech,'soir',{pret:()=>{if(vu!==cle)return;if(sp&&sp!==n)sp.liberer();sp=n}});attendu=n};
    apres=setTimeout(()=>preparer(),6000)}
  if(marche)preparer();
  g.setTransform(K,0,0,K,0,0);g.imageSmoothingQuality='high';
  const va=marche&&sp&&sp.fini;if(va)pas+=dt*M.PAS/1.12;
  decor(sol,Math.min(1,k*1.15),va?pas*k/Math.min(1,k*1.15):0);
  const x=gp?W*.62:W*.5;
  if(sp){rond(x,sol+2,58*k,8*k,'rgba(0,0,0,.4)');const saut=Math.max(0,1-(t-fete)/.4);
    g.save();g.translate(x,sol);g.scale(1-.012*Math.sin(saut*Math.PI),1+.022*Math.sin(saut*Math.PI));M.poser(g,sp,0,0,k,va?pas:null,1,t);g.restore()}
  /* le visage en gros pendant qu'on le façonne */
  if(gp&&sp){const r=Math.min(78,W*.2),cx=r+14,cy=Math.max(128+r,sol-460*k);
    if(loupeVue!==vu){loupeVue=vu;loupe=loupe||document.createElement('canvas');loupe.width=loupe.height=Math.round(2*r*K);M.portrait(loupe,c,true)}
    g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.fillStyle='#3a2458';g.fill();g.clip();const q=g.createRadialGradient(cx+r*.5,cy+r*.3,4,cx+r*.5,cy+r*.3,r*1.5);q.addColorStop(0,'#ff9a78');q.addColorStop(1,'#ff9a7800');g.fillStyle=q;g.fillRect(cx-r,cy-r,2*r,2*r);
    g.drawImage(loupe,cx-r,cy-r,2*r,2*r);g.restore();g.strokeStyle='#ffd9a0';g.lineWidth=2;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke()}
  const q=g.createLinearGradient(0,0,0,130);q.addColorStop(0,'rgba(8,14,28,.75)');q.addColorStop(1,'rgba(8,14,28,0)');g.fillStyle=q;g.fillRect(0,0,W,130);
  if(!marche&&sp){g.font='500 11px Oswald,sans-serif';g.textAlign='center';g.fillStyle=`rgba(255,226,180,${.55+.25*Math.sin(t*2.4)})`;g.fillText('TOUCHE-LE POUR LE FAIRE MARCHER',W/2,sol+22);g.textAlign='left'}
}
cv.addEventListener('pointerup',()=>marche=!marche);
requestAnimationFrame(image);
return{fete(){fete=t}};
};
