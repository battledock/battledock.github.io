/* Des textures « PBR » calculées au lancement : une hauteur sans raccord, ses normales, puis la lumière (diffuse et reflet selon la rugosité).
   Gris 128 = neutre : on les pose en « hard-light » sur les couleurs déjà peintes. Ne sert qu'à La Grande Sortie. */
window.Pbr=(()=>{
const N=256;
const hasard=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
/* bruit périodique : px et py cases dans la tuile, donc elle se répète sans couture */
const bruit=(u,v,px,py)=>{const x=u*px,y=v*py,i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);
 const h=(m,n)=>hasard((m%px+px)%px,(n%py+py)%py+px*.37);return(h(i,j)*(1-a)+h(i+1,j)*a)*(1-b)+(h(i,j+1)*(1-a)+h(i+1,j+1)*a)*b};
const fbm=(u,v,p,o)=>{let s=0,a=.5,t=0;for(let k=0;k<o;k++){s+=a*bruit(u,v,p<<k,p<<k);t+=a;a*=.55}return s/t};
function matiere(haut,rugueux,force){
 const H=new Float32Array(N*N);for(let y=0;y<N;y++)for(let x=0;x<N;x++)H[y*N+x]=haut(x/N,y/N);
 const c=document.createElement('canvas');c.width=c.height=N;const q=c.getContext('2d'),im=q.createImageData(N,N),d=im.data;
 const L=[-.52,-.52,.68],M=[-.28,-.28,.92],plat=L[2],brille=4+Math.pow(1-rugueux,2)*90;
 const at=(x,y)=>H[((y+N)%N)*N+((x+N)%N)];
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){let nx=(at(x-1,y)-at(x+1,y))*force,ny=(at(x,y-1)-at(x,y+1))*force;const l=Math.hypot(nx,ny,1);nx/=l;ny/=l;const nz=1/l;
  const diff=Math.max(0,nx*L[0]+ny*L[1]+nz*L[2])-plat,spec=(Math.pow(Math.max(0,nx*M[0]+ny*M[1]+nz*M[2]),brille)-Math.pow(M[2],brille))*(1-rugueux),
   creux=(at(x,y)-(at(x-4,y)+at(x+4,y)+at(x,y-4)+at(x,y+4))/4)*.7;
  const v=Math.max(0,Math.min(255,128+diff*150+spec*190+creux*160)),i=(y*N+x)*4;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}
 q.putImageData(im,0,0);return c}
const faite={};
const RECETTES={
 roche:()=>matiere((u,v)=>{const r=1-Math.abs(fbm(u,v,5,5)*2-1);return r*r*.8+fbm(u,v,16,3)*.22},.8,7),
 sable:()=>matiere((u,v)=>fbm(u,v,48,3)*.3+Math.sin((v*9+fbm(u,v,4,3)*1.6)*Math.PI*2)*.09,.55,7),
 bois:()=>matiere((u,v)=>{const w=bruit(u,v,3,5)*.5,fil=bruit(u,v+w*.04,6,64)*.6+bruit(u,v+w*.04,12,128)*.4,
   joint=Math.min(1,Math.abs((v*8)%1-.5)*14<6.2?1:Math.max(0,(.5-Math.abs((v*8)%1-.5))*16));return fil*.32+joint*.45},.3,5),
 toile:()=>matiere((u,v)=>(Math.sin(u*Math.PI*2*40)*Math.sin(v*Math.PI*2*40))*.05+bruit(u,v,96,5)*.08+bruit(u,v,5,96)*.08+fbm(u,v,5,3)*.5,.85,3)};
const tuile=nom=>faite[nom]||(faite[nom]=RECETTES[nom]());
/* pose une matière dans la découpe en cours ; m : [a,b,c,d,e,f] place la tuile (sinon telle quelle, à l'échelle k) */
function poser(q,nom,x,y,w,h,force,k,m){const p=q.createPattern(tuile(nom),'repeat');p.setTransform(m?new DOMMatrix(m):new DOMMatrix([k,0,0,k,0,0]));
 q.save();q.globalCompositeOperation='hard-light';q.globalAlpha=force;q.fillStyle=p;q.fillRect(x,y,w,h);q.restore()}
return{poser,tuile}})();
