/* écran de connexion : le marin du joueur assis au bord du quai, sa canne à la main. Propre à index.html. */
(function(){
const K_=.43;          /* taille d'une unité du marin, en unités de la scène */
let choix=null,montre=true,sp=null,attendu=null,cle='';
const lumiere=()=>{const m=Scene.moment_();return m==='jour'?'jour':m==='nuit'?'lune':'soir'};
function refaire(echelle){
  if(!montre)return;const l=lumiere(),s=Math.min(1.3,K_*echelle),c=JSON.stringify(choix)+l+s.toFixed(2);
  if(c===cle)return;cle=c;
  if(attendu)attendu.annuler();
  const n=Marin.assis(choix||{},s,l,()=>{if(cle!==c)return;if(sp&&sp!==n)sp.liberer();sp=n});attendu=n;
}
/* av : l'avatar du compte ; 0 = pas encore créé ; null = on ne sait pas encore qui c'est (on ne montre personne) */
function moi(av){montre=av!==null;choix=av&&av.v2?av.v2:null;if(!montre){if(attendu)attendu.annuler();sp=attendu=null;cle=''}}
function canne(g,t,hx,hy,mx,my,tip,plie){
  const B=[mx-27,my+13],A=[mx+17,my-9],Cx=(A[0]+tip[0])/2-2,Cy=(A[1]+tip[1])/2-15-plie*.4;
  const pt=u=>[(1-u)*(1-u)*A[0]+2*u*(1-u)*Cx+u*u*tip[0],(1-u)*(1-u)*A[1]+2*u*(1-u)*Cy+u*u*tip[1]];
  const trait=(a,b,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()};
  const rond=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
  for(let i=0;i<30;i++){const u=i/30;trait(pt(u),pt((i+1)/30),'#8e6030',3.6*(1-u)+.7)}
  for(let i=0;i<30;i++){const u=i/30,a=pt(u),b=pt((i+1)/30),w=1.6*(1-u)+.2;trait([a[0],a[1]-w*.6],[b[0],b[1]-w*.6],'rgba(255,214,160,.65)',.5)}
  for(const u of[.08,.26,.45,.64,.82,.96]){const[x,y]=pt(u),r=1.3*(1-u)+.6;g.strokeStyle='rgba(176,184,198,.85)';g.lineWidth=.55;g.beginPath();g.arc(x,y+2.6*(1-u)+1.2,r,0,7);g.stroke()}
  trait(B,A,'#b07a46',5.4);trait([B[0]+1,B[1]-2],[A[0]-1,A[1]-1.8],'rgba(255,224,180,.55)',.9);
  trait([B[0]-2,B[1]+1],[B[0]+1,B[1]-.5],'#17100c',6.6);
  const M=u=>[B[0]+(A[0]-B[0])*u,B[1]+(A[1]-B[1])*u],m=M(1.02);
  trait(M(.92),M(1.1),'#7e8592',5);trait(m,[m[0]+3,m[1]+8],'#8f96a2',2.4);
  rond(m[0]+4,m[1]+11,5.2,'#2a2e38');rond(m[0]+4,m[1]+11,3.9,'#8f96a4');rond(m[0]+4,m[1]+11,2.5,'#8a3a30');rond(m[0]+4,m[1]+11,1.1,'#eef1f6');
  trait([m[0]+4,m[1]+11],[m[0]+9,m[1]+14],'#aab0ba',1.4);rond(m[0]+9,m[1]+14,1.9,'#14100e');
}
/* dessine et rend le bout de la canne, d'où part le fil */
function dessine(g,t,echelle){
  /* le décor garde son quai (chat, réverbère, seau) et donne le bout de la canne ; l'ancien pêcheur, lui, n'est plus dessiné */
  const QY=Scene.QY,plie=Math.sin(t*1.3);Scene.moi(null);const tip=Scene.pecheur(g,t,plie);
  refaire(echelle);
  if(!sp||!montre)return tip;
  const{X0,Y0,LARG,HAUT}=Marin.BOITE,k=K_,ox=142+60*k,oy=QY+238*k,hx=ox-60*k,hy=oy-270*k;
  const pose=im=>g.drawImage(im,ox+X0*k,oy+Y0*k,LARG*k,HAUT*k);
  g.fillStyle='rgba(8,4,16,.38)';g.beginPath();g.ellipse(hx+4,QY+1,24,4,0,0,7);g.fill();
  /* les jambes balancent en continu : le bas, sous le genou, pivote doucement ; le haut respire à peine */
  const corps=(t%3.7<.13&&sp.cligne)||sp.corps[0],gx=hx+130*k,gy=hy+18*k;
  g.save();g.beginPath();g.rect(0,0,390,gy+2*k);g.rect(0,gy,gx-50*k,900);g.clip();
  g.translate(hx,hy+30*k);g.scale(1,1+.004*Math.sin(t*1.9));g.translate(-hx,-hy-30*k);pose(corps);g.restore();
  g.save();g.beginPath();g.rect(gx-50*k,gy,400,900);g.clip();g.translate(gx,gy);g.rotate(.045*Math.sin(t*1.5));g.translate(-gx,-gy);pose(corps);g.restore();
  /* la canne passe sous la main */
  canne(g,t,hx,hy,ox+(-60+112)*k,oy+(-270-38)*k,tip,plie);
  pose(sp.bras);
  return tip;
}
window.IndexMarin={moi,dessine};
})();
