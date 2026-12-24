/* le quartier : le quai, les boutiques, la digue. Coordonnées en pixels de scène. */
(function(){
const LARG=830,H=390,SOL=Ponton.SOL,N='#1d0f10';
let toileMonde=null,pourJour=null;
function construire(){
  const jour=Ponton.jour(),c=document.createElement('canvas');c.width=LARG;c.height=H;const g=c.getContext('2d');g.imageSmoothingEnabled=false;
  const{R,rond,halo}=Ponton.outils(g),al=Ponton.al,couches=Ponton.couches();
  /* les pieux et le platelage sur toute la longueur */
  for(let x=128;x<730;x+=38){R(x-1,SOL,9,H-SOL,N);R(x,SOL,7,H-SOL,'#4a2a22');R(x+4,SOL,3,H-SOL,'#8a5438');R(x,SOL+12,7,3,'#c0a078');for(let y=SOL+46;y<SOL+60;y+=3)R(x+al(x+y)*3,y,4,3,'#2f6a52');R(x-6,SOL+58,19,1,jour?'#bfeaf4':'#8a90d0')}
  R(0,SOL-5,741,17,N);R(0,SOL-4,740,6,'#c8844a');R(0,SOL-4,740,1,'#ffc878');R(0,SOL+2,740,1,'#e8a45c');R(0,SOL+3,740,8,'#6a3a28');R(0,SOL+3,740,2,'#8a5032');
  for(let x=3;x<740;x+=11){R(x,SOL-4,1,6,'#7a4628');R(x+1,SOL-4,1,6,'#e8a860');R(x,SOL+3,1,8,N);R(x+5,SOL-2,4,1,'#a86a3c')}
  /* la digue en pierre et le grand phare */
  R(738,SOL-6,LARG-738,H,N);R(739,SOL-5,LARG-739,H,jour?'#a8a0a0':'#4c3c5c');
  for(let y=SOL-5,r=0;y<H;y+=11,r++)for(let x=739+(r%2)*9;x<LARG;x+=19){R(x,y,18,1,jour?'#d0c8c0':'#7a6488');R(x+18,y,1,11,N);R(x,y+10,19,1,N)}
  R(793,120,30,SOL-124,N);R(795,122,26,SOL-128,'#f4e4d0');R(795,122,7,SOL-128,'#c8a8b0');for(const y of[140,180,220])R(795,y,26,16,'#c0403c');
  R(789,112,38,10,N);R(797,96,22,18,N);R(800,99,16,12,jour?'#a8dcec':'#fff6c4');R(795,90,26,7,'#b83c44');R(805,84,6,6,N);R(802,SOL-34,12,28,N);R(804,SOL-32,8,26,'#6a3a28');
  /* les trois commerces */
  const facade=(x,l,h,mur,toit,store)=>{R(x-1,SOL-h-1,l+2,h-3,N);R(x,SOL-h,l,h-5,mur);for(let i=x+6;i<x+l;i+=8)R(i,SOL-h,1,h-5,'rgba(0,0,0,.18)');
    R(x-5,SOL-h-10,l+10,10,N);R(x-4,SOL-h-9,l+8,8,toit);for(let i=x-4;i<x+l+4;i+=5)R(i,SOL-h-9,1,8,'rgba(0,0,0,.25)');
    for(let i=0;i<l+8;i+=7){const xx=x-4+i,w=Math.min(7,l+8-i);R(xx,SOL-h+22,w,11,(i/7)%2?'#f4ead8':store);R(xx+1,SOL-h+33,w-2,2,(i/7)%2?'#f4ead8':store)}R(x-5,SOL-h+21,l+10,1,N)};
  /* Marius : l'étal à poissons */
  facade(170,62,92,'#3f6f8a','#b84c38','#2176d9');R(174,SOL-30,54,22,N);R(175,SOL-29,52,20,'#8a5030');R(175,SOL-33,52,5,'#dff4ff');
  for(let i=0;i<6;i++){R(178+i*8,SOL-36,5,3,['#c0d0e8','#d9503f','#9aa6b4'][i%3]);R(183+i*8,SOL-37,2,5,'#54677a')}
  /* Fanny : le bar */
  facade(296,70,104,'#8a3a4a','#5a3a6a','#d7263d');R(302,SOL-68,24,30,N);R(304,SOL-66,20,26,jour?'#6ab0d0':'#ffcf62');R(313,SOL-66,1,26,N);R(340,SOL-60,19,56,N);R(342,SOL-58,15,54,'#4a2418');R(353,SOL-32,2,3,'#ffd86a');
  if(!jour){halo(314,SOL-54,30,'#ffb850',.55);halo(349,SOL-70,20,'#ff6a8a',.6)}
  /* Momo : le matériel */
  facade(430,66,90,'#4a7a4a','#c87a32','#ffb83a');R(436,SOL-30,54,24,N);R(437,SOL-29,52,22,'#a0683a');R(437,SOL-29,52,2,'#e0a860');
  for(let i=0;i<5;i++){R(440+i*11,SOL-64,1,34,N);R(441+i*11,SOL-64,1,34,'#d8a058');R(439+i*11,SOL-42,5,5,['#d7263d','#2176d9','#ffd23f'][i%3])}
  /* bittes d'amarrage, caisses */
  for(const x of[150,262,410,520,580,640]){R(x-1,SOL-12,10,9,N);R(x,SOL-11,8,7,'#3a3e50');R(x-1,SOL-14,10,3,N);R(x+1,SOL-13,6,1,'#8a90a8')}
  for(const x of[544,556,550]){const y=x===550?SOL-24:SOL-14;R(x-1,y-1,13,12,N);R(x,y,11,10,'#a0683a');R(x,y,11,2,'#e0a860')}
  /* rochers et premier plan sous le quai */
  for(let x=0;x<LARG;x+=180)g.drawImage(couches.devant,x,0);
  g.drawImage(couches.quai,0,0);
  toileMonde=c;pourJour=jour;
}
window.Monde={LARG,
  toile(){if(!toileMonde||pourJour!==Ponton.jour())construire();return toileMonde},
  /* les coins de pêche : où l'on s'assoit, et ce qu'on y trouve (chances par poisson) */
  COINS:[
    {x:119,nom:'Le ponton',chances:[34,28,18,0,10,0,0,0,6,0]},
    {x:400,nom:'Derrière le bar',chances:[10,16,18,22,0,0,16,0,12,0]},
    {x:665,nom:'Le bout de la digue',chances:[0,0,0,14,24,28,8,18,3,4]}
  ],
  GENS:[
    {id:'marius',x:202,nom:'Marius',metier:'Poissonnier',ap:{peau:3,cheveux:1,coiffe:8,barbe:4,haut:0,veste:'#2176d9',pantalon:2,chapeau:0}},
    {id:'fanny',x:331,nom:'Fanny',metier:'Le bar',ap:{peau:2,cheveux:4,coiffe:10,haut:1,veste:'#d7263d',pantalon:0,boucle:1}},
    {id:'momo',x:463,nom:'Momo',metier:'Matériel',ap:{peau:5,cheveux:0,coiffe:1,barbe:2,haut:8,veste:'#17365a',pantalon:1,chapeau:1}}
  ]};
})();
