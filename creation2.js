/* La scène de creation.html : le quai au couchant, le docker en grand. lire() donne les choix, bas() la hauteur prise par les commandes. */
window.Studio=function(cv,lire,bas){
const g=cv.getContext('2d'),D=Docker,TAU=Math.PI*2;
let W=0,H=0,K=2,pres=false,z=0,fete=-9,t=0,avant=0,montre=null,cle='',voulu='';
D.charger(['decor','devant']);
/* les deux guirlandes du décor, pour les faire vivre */
const ampoules=[];for(const[x0,y0,x1,y1,creux]of[[-10,330,330,46,62],[690,20,1012,286,64]])for(let i=1;i<9;i++){const u=i/9;ampoules.push([x0+(x1-x0)*u,(1-u)*(1-u)*y0+2*u*(1-u)*((y0+y1)/2+creux*2)+u*u*y1+10])}
function taille(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;K=Math.min(2,devicePixelRatio||1);
  if(Math.round(w*K)!==cv.width||Math.round(h*K)!==cv.height){cv.width=Math.round(w*K);cv.height=Math.round(h*K)}W=w;H=h;return true}
function image(ms){
  requestAnimationFrame(image);const dt=Math.min(.05,(ms-avant)/1000||0);avant=ms;t+=dt;if(!taille())return;
  /* on ne change de tête que quand toutes ses pièces sont arrivées */
  const c=lire(),k=JSON.stringify(c);if(k!==voulu){voulu=k;const copie=D.normal(c);D.pret(copie).then(()=>{if(voulu===k)montre=copie})}
  z+=((pres?1:0)-z)*Math.min(1,dt*6);
  const sol=H-bas(),haut=(document.getElementById('retour').hidden?64:80),place=Math.max(200,sol-haut);
  /* en pied : de la coiffe (y 70) aux bottes (y 1340) ; de près : la tête et les épaules */
  const s1=Math.min(place/1270,(W-20)/720),s2=Math.min((W-116)/480,place/600);
  const s=s1+(s2-s1)*z,cx=505,cyF=705+(345-705)*z,cyE=(haut+sol)/2+(sol-(haut+sol)/2-635*s1)*(1-z);
  const X=W/2-cx*s,Y=cyE-cyF*s;
  g.setTransform(K,0,0,K,0,0);g.fillStyle='#101f3c';g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';
  const d=D.posee('decor');
  if(d){const sb=Math.max(s,W/1000),ax=W/2-500*sb,ay=Y+1288*s-1288*sb;g.drawImage(d,ax,ay,1000*sb,1375*sb);
    g.fillStyle='#39262c';g.fillRect(0,ay+1374*sb,W,H);
    g.save();g.translate(ax,ay);g.scale(sb,sb);g.globalCompositeOperation='lighter';
    ampoules.forEach(([x,y],i)=>{const o=.16+.1*Math.sin(t*2.3+i*1.7);const q=g.createRadialGradient(x,y,0,x,y,30);q.addColorStop(0,`rgba(255,196,110,${o})`);q.addColorStop(1,'rgba(255,196,110,0)');g.fillStyle=q;g.fillRect(x-30,y-30,60,60)});
    for(let i=0;i<34;i++){const o=Math.sin(t*(1.2+i%5*.3)+i*2.4);if(o<.2)continue;const y=900+(i*47)%270,x=(i%3?640:40)+(i*97)%330;g.fillStyle=`rgba(255,214,150,${.45*(o-.2)})`;g.fillRect(x-12*o,y,24*o,3)}
    g.restore()}
  g.save();g.translate(X,Y);g.scale(s,s);
  const av=D.posee('devant');if(av){const m=window.PERSO_MAN.devant;g.drawImage(av,m[0],m[1],m[2],m[3])}
  if(montre){const saut=Math.max(0,1-(t-fete)/.4);
    g.save();g.translate(500,1288);g.scale(1-.012*Math.sin(saut*Math.PI),1+.022*Math.sin(saut*Math.PI));g.translate(-500,-1288);
    D.dessiner(g,montre,{souffle:Math.sin(t*1.9),cligne:t%3.6<.13});g.restore()}
  g.restore();
  /* le titre reste lisible */
  const q=g.createLinearGradient(0,0,0,130);q.addColorStop(0,'rgba(8,14,28,.75)');q.addColorStop(1,'rgba(8,14,28,0)');g.fillStyle=q;g.fillRect(0,0,W,130);
  if(t-fete<.8){const u=(t-fete)/.8;let n=7;const al=()=>(n=(n*16807)%2147483647)/2147483647;g.lineWidth=1.4;g.strokeStyle=`rgba(255,226,170,${1-u})`;
    for(let i=0;i<22;i++){const an=al()*TAU,r=(230+al()*260)*s*(.45+u*.65),x=W/2+Math.cos(an)*r*.8,y=Y+(520-200*z)*s+Math.sin(an)*r,e=(1-u)*(2.4+al()*4);g.beginPath();g.moveTo(x-e,y);g.lineTo(x+e,y);g.moveTo(x,y-e);g.lineTo(x,y+e);g.stroke()}}
}
cv.addEventListener('pointerup',()=>fete=t);
requestAnimationFrame(image);
return{cadrer(v){pres=v},fete(){fete=t}};
};
