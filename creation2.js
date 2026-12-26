/* La scène de creation.html : le quai au couchant, le marin en grand. Toucher le marin : il marche. */
window.Studio=function(cv,lire,bas,grosPlan){
const M=Marin,TAU=Math.PI*2;let g=cv.getContext('2d');
let W=0,H=0,K=2,t=0,avant=0,fete=-9,sp=null,seul=null,plein=null,apres=0,preparer=()=>{},vu='',attente=0,marche=false,pas=0,loupe=null,loupeVue='';
function taille(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;K=Math.min(3,devicePixelRatio||1);
  if(Math.round(w*K)!==cv.width||Math.round(h*K)!==cv.height){cv.width=Math.round(w*K);cv.height=Math.round(h*K)}W=w;H=h;return true}
const degrade=(y0,y1,a)=>{const q=g.createLinearGradient(0,y0,0,y1);a.forEach((v,i)=>q.addColorStop(i/(a.length-1),v));return q};
const rond=(x,y,rx,ry,c)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);g.fill()};
/* sol : la ligne des pieds ; u : une unité du décor */
let fige=null,figeCle='';
function decor(sol,u,dec){
  const hz=sol-46*u,cle=[cv.width,cv.height,Math.round(sol),u.toFixed(3)].join();
  if(cle!==figeCle){figeCle=cle;fige=fige||document.createElement('canvas');fige.width=cv.width;fige.height=cv.height;const ecran=g;g=fige.getContext('2d');g.setTransform(K,0,0,K,0,0);lointain(sol,u,hz);g=ecran}
  g.drawImage(fige,0,0,W,H);proche(sol,u,dec,hz);
}
/* le studio : velours bleu nuit, projecteur chaud, sol qui reflète */
function lointain(sol,u,hz){
  let n=7;const al=()=>(n=(n*16807)%2147483647)/2147483647,r=(x,y)=>x+al()*(y-x);
  const bloc=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const halo=(x,y,R,c,c2,sy)=>{g.save();g.translate(x,y);g.scale(1,sy);const q=g.createRadialGradient(0,0,0,0,0,R);q.addColorStop(0,c);q.addColorStop(1,c2);rond(0,0,R,R,q);g.restore()};
  bloc(0,0,W,H,degrade(0,hz,['#0a1024','#1c2a4c']));
  g.save();g.filter='blur(9px)';for(let x=-20;x<W+40;x+=46){const l=r(14,26);bloc(x,-20,l,hz+20,'rgba(120,160,230,.075)');bloc(x+l,-20,12,hz+20,'rgba(0,0,10,.28)')}g.restore();
  halo(W*.6,sol-205*u,270,'rgba(255,196,130,.55)','rgba(255,170,110,0)',1.15);
  halo(W*.6,sol-230*u,120,'rgba(255,230,190,.30)','rgba(255,200,150,0)',1.3);
  bloc(0,hz,W,H-hz,degrade(hz,H,['#2b3050','#171b32','#0d1122','#080a16']));
  bloc(0,hz,W,1.5,'rgba(255,214,160,.28)');
  halo(W*.6,sol+4,190,'rgba(255,200,135,.55)','rgba(255,180,120,0)',.24);
  halo(W*.6,sol+2,90,'rgba(255,235,200,.40)','rgba(255,200,150,0)',.2);
  g.save();g.globalCompositeOperation='lighter';g.filter='blur(14px)';g.fillStyle=degrade(0,sol,['rgba(255,220,170,.10)','rgba(255,200,140,.035)']);g.fill(new Path2D(`M${W*.54},-20 H${W*.66} L${W*.6+130},${sol} H${W*.6-130}Z`));g.restore();
  const q=g.createRadialGradient(W*.58,sol*.55,W*.25,W*.58,sol*.55,H*.75);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(1,'rgba(3,5,14,.55)');bloc(0,0,W,H,q);
  for(let i=0;i<2600;i++)bloc(al()*W,al()*H,1,1,al()<.5?'rgba(255,255,255,.028)':'rgba(0,0,0,.045)');
}
/* ce qui bouge : la poussière dans la lumière, et le sol qui défile quand il marche */
function proche(sol,u,dec,hz){
  let n=11;const al=()=>(n=(n*16807)%2147483647)/2147483647;
  for(let i=0;i<34;i++){const x=W*.6+(al()-.5)*240+Math.sin(t*.35+i)*7,y=40+al()*(sol-70)+Math.sin(t*.5+i*2.3)*6,R=.4+al()*.9;
    rond(x,y,R,R,`rgba(255,232,196,${.12+al()*.3+.08*Math.sin(t*1.3+i)})`)}
  g.strokeStyle='rgba(255,214,160,.10)';g.lineWidth=1.2;const p=96*u;
  for(let x=-((dec*u)%p)-p;x<W+p*2;x+=p){g.beginPath();g.moveTo(W/2+(x-W/2)*.82,hz+2);g.lineTo(W/2+(x-W/2)*1.35,sol+34*u);g.stroke()}
}
function image(ms){
  requestAnimationFrame(image);const dt=Math.min(.05,(ms-avant)/1000||0);avant=ms;t+=dt;if(!taille())return;
  const c=lire(),haut=H-bas(),sol=haut-44,k=Math.min(.95,(sol-92)/575,W/290),gp=grosPlan(),cle=JSON.stringify(c)+Math.round(k*50);
  /* un changement : le portrait tout de suite, la marche se peint quand on se pose */
  /* deux peintures, jamais mélangées : « seul » (debout, tout de suite) et « plein » (avec la marche). La seconde a toujours le dernier mot */
  if(cle!==vu){vu=cle;clearTimeout(attente);clearTimeout(apres);if(seul&&seul!==sp)seul.annuler();if(plein&&plein!==sp)plein.annuler();if(sp)sp.annuler();seul=plein=null;
    const copie=Object.assign({},c),ech=Math.min(1.6,k*K),sm=Math.min(1.1,ech);
    const montrer=n=>{if(sp&&sp!==n)sp.liberer();sp=n};
    preparer=()=>{if(vu!==cle||plein)return;plein=M.creer(copie,ech,'soir',{sm,pret:()=>{if(vu===cle)montrer(plein)}});if(marche)plein.presser()};
    attente=setTimeout(()=>M.pret().then(()=>{if(vu!==cle||plein)return;
      seul=M.creer(copie,ech,'soir',{seul:true,vite:true,pret:()=>{if(vu!==cle||(sp&&sp===plein))return;montrer(seul);apres=setTimeout(()=>preparer(),500)}})}),sp?30:0)}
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
    g.save();g.beginPath();g.arc(cx,cy,r,0,TAU);g.fillStyle='#17203c';g.fill();g.clip();const q=g.createRadialGradient(cx+r*.5,cy+r*.3,4,cx+r*.5,cy+r*.3,r*1.5);q.addColorStop(0,'#c98d66');q.addColorStop(1,'#c98d6600');g.fillStyle=q;g.fillRect(cx-r,cy-r,2*r,2*r);
    g.drawImage(loupe,cx-r,cy-r,2*r,2*r);g.restore();g.strokeStyle='#ffd9a0';g.lineWidth=2;g.beginPath();g.arc(cx,cy,r,0,TAU);g.stroke()}
  const q=g.createLinearGradient(0,0,0,130);q.addColorStop(0,'rgba(8,14,28,.75)');q.addColorStop(1,'rgba(8,14,28,0)');g.fillStyle=q;g.fillRect(0,0,W,130);
  if(sp&&!va){g.font='500 11px Oswald,sans-serif';g.textAlign='center';g.fillStyle=`rgba(255,226,180,${.55+.25*Math.sin(t*2.4)})`;g.fillText(marche?'UNE SECONDE…':'TOUCHE-LE POUR LE FAIRE MARCHER',W/2,sol+22);g.textAlign='left'}
}
cv.addEventListener('pointerup',()=>{marche=!marche;if(marche){fete=t;preparer();if(plein&&!plein.fini)plein.presser()}});
requestAnimationFrame(image);
return{fete(){fete=t}};
};
