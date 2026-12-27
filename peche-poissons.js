/* les poissons : ce qu'ils valent, comment ils se battent, et comment on les dessine (aplats, lumières fines, aucun contour) */
(function(){
/* n: nom · cm: tailles · prix · force 0-1 (le combat) · zone · poids d'apparition · gestes du combat */
const E={
 0:{n:'Sardine',cm:[12,24],prix:6,force:.12,zone:'surf',w:40,g:[],mot:'Elle a ameuté tout le banc.',
   a:{h:26,dos:'#2c5f86',flanc:'#bfdce8',ventre:'#f6fbfc',nag:'#7ba6bc',queue:'f',m:'ligne'}},
 10:{n:'Maquereau',cm:[20,42],prix:10,force:.25,zone:'surf',w:28,g:['gauche','droite'],mot:'Rayé comme ta marinière.',
   a:{h:30,dos:'#1f6e6a',flanc:'#a9d4cc',ventre:'#f4faf6',nag:'#4f8f88',queue:'f',m:'zebre'}},
 1:{n:'Girelle',cm:[12,25],prix:12,force:.2,zone:'mi',w:20,g:['droite','gauche'],mot:'Elle s’est maquillée pour toi.',
   a:{h:30,dos:'#2e8a5a',flanc:'#f08a3a',ventre:'#f8e2b0',nag:'#3f9a9a',queue:'r',m:'bande'}},
 11:{n:'Sar',cm:[18,42],prix:28,force:.4,zone:'mi',w:20,g:['roche','roche','gauche'],mot:'Toujours à se cacher dans les rochers.',
   a:{h:48,dos:'#5a7688',flanc:'#cfdde2',ventre:'#f7faf8',nag:'#6a8290',queue:'f',m:'raies'}},
 4:{n:'Dorade royale',cm:[28,65],prix:55,force:.55,zone:'mi',w:13,g:['roche','gauche','droite'],mot:'Couronne dorée, sale caractère.',
   a:{h:52,dos:'#2f5670',flanc:'#b4cdd8',ventre:'#fbfbf4',nag:'#6f8c9c',queue:'f',m:'royale'}},
 5:{n:'Loup',cm:[36,90],prix:70,force:.62,zone:'mi',w:9,g:['saut','gauche','droite'],mot:'Le patron de la côte.',
   a:{h:34,dos:'#3a5266',flanc:'#aebfc8',ventre:'#f3f6f4',nag:'#5f7484',queue:'f',m:'ligne'}},
 12:{n:'Saint-Pierre',cm:[30,60],prix:90,force:.55,zone:'mi',w:5,g:['haut','droite'],mot:'Il a l’empreinte d’un pouce. Pas le tien.',
   a:{h:60,dos:'#7a6a3a',flanc:'#cbb676',ventre:'#f0e6c4',nag:'#8a7a48',queue:'r',m:'tache',epi:1}},
 2:{n:'Rouget',cm:[14,32],prix:22,force:.3,zone:'fond',w:22,g:['roche'],mot:'Il rougit, c’est mignon.',
   a:{h:32,dos:'#c2402f',flanc:'#ee8a6a',ventre:'#fbe0d0',nag:'#e8a060',queue:'f',m:'ecailles',barbe:1}},
 3:{n:'Rascasse',cm:[18,45],prix:30,force:.4,zone:'fond',w:17,g:['roche','roche'],mot:'Indispensable. Et ça pique.',
   a:{h:46,dos:'#8e2f22',flanc:'#d8603f',ventre:'#f0b088',nag:'#b8442e',queue:'r',m:'taches',epi:1,gueule:1}},
 6:{n:'Poulpe',cm:[30,85],prix:60,force:.6,zone:'fond',w:11,g:['colle','colle','haut'],mot:'Huit bras, zéro envie de venir.',a:{forme:'poulpe'}},
 7:{n:'Congre',cm:[70,180],prix:80,force:.72,zone:'fond',w:7,g:['roche','gauche','droite'],mot:'Ça, c’est pas une ficelle.',a:{forme:'congre'}},
 13:{n:'Mérou',cm:[45,120],prix:180,force:.82,zone:'fond',w:4,g:['roche','roche','bas'],mot:'Une armoire avec des lèvres.',
   a:{h:52,dos:'#4f3a26',flanc:'#8e6c46',ventre:'#d8bc8c',nag:'#5e442c',queue:'r',m:'taches',gueule:1}},
 15:{n:'Thon rouge',cm:[90,200],prix:320,force:.9,zone:'mi',w:2.2,g:['gauche','droite','bas'],mot:'Il tracte le bateau.',rare:1,
   a:{h:44,dos:'#13315a',flanc:'#6d8ca8',ventre:'#e8eef0',nag:'#e0b040',queue:'f',m:'thon'}},
 14:{n:'Espadon',cm:[110,200],prix:450,force:.95,zone:'surf',w:1.4,g:['saut','saut','gauche','droite'],mot:'Gare à la pointe.',rare:1,
   a:{h:36,dos:'#263a6a',flanc:'#7f94bc',ventre:'#e4e8ee',nag:'#34487a',queue:'f',m:'ligne',epee:1}},
 9:{n:'Gégé, le roi du port',cm:[150,200],prix:2000,force:1,zone:'fond',w:0,g:['roche','bas','gauche','droite','roche'],mot:'Il a cassé la ligne de Pépé en 1974.',rare:1,legende:1,
   a:{h:56,dos:'#7a4a12',flanc:'#d9a030',ventre:'#f8dc8a',nag:'#a86a18',queue:'r',m:'taches',gueule:1,couronne:1}},
 8:{n:'Vieille botte',cm:[26,46],prix:1,force:.15,zone:'fond',w:5,g:[],mot:'Du 44. Pied droit.',a:{forme:'botte'}},
 16:{n:'Coffre englouti',cm:[40,60],prix:220,force:.35,zone:'fond',w:1.6,g:[],mot:'Il sonne drôlement.',a:{forme:'coffre'},hors:1}};
const ORDRE=[0,10,1,2,11,3,4,6,5,12,7,13,15,14,9,8];

/* ---------- le dessin : un poisson regarde à droite, long de 214 unités, centré en (0,0) ---------- */
let g;
const lg=(x0,y0,x1,y1,c)=>{const d=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const rg=(x,y,r,a,b)=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,a);d.addColorStop(1,b);return d};
const F=(d,f,al=1)=>{g.globalAlpha=al;g.fillStyle=f;g.fill(typeof d==='string'?new Path2D(d):d);g.globalAlpha=1};
const S=(d,c,w,al=1)=>{g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d));g.globalAlpha=1};
const O=(x,y,r,f,al=1)=>{g.globalAlpha=al;g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1};
const El=(x,y,a,b,f,al=1,rot=0)=>{g.globalAlpha=al;g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill();g.globalAlpha=1};
let s=3;const al=()=>(s=(s*16807)%2147483647)/2147483647,U=(a,b)=>a+al()*(b-a);
const oeil=(x,y,r,iris)=>{O(x,y,r,'#f4f8f8');O(x,y,r*.8,rg(x,y-r*.2,r,'#ffe08a',iris||'#c4861c'));O(x+r*.1,y,r*.5,'#08111c');O(x+r*.32,y-r*.28,r*.2,'#fff');O(x-r*.15,y+r*.25,r*.1,'#fff',.8)};

function corps(a){const h=a.h,nez=a.epee?70:92,my=h*.12;
 const d=`M${nez} ${my}C${nez-5} ${-h*.5} 52 ${-h} 6 ${-h}C-30 ${-h} -56 ${-h*.42} -72 -9L-72 9C-56 ${h*.42} -30 ${h*.96} 6 ${h*.96}C50 ${h*.96} ${nez-8} ${h*.56} ${nez} ${my}Z`;
 /* la queue et ses rayons */
 const q=a.queue==='f'?'M-68 -8C-86 -12 -100 -30 -122 -44C-112 -20 -108 -8 -108 0C-108 8 -112 20 -122 44C-100 30 -86 12 -68 8Z':'M-68 -9C-96 -30 -118 -24 -118 0C-118 24 -96 30 -68 9Z';
 F(q,lg(-122,0,-68,0,[a.nag,a.dos]));g.save();g.clip(new Path2D(q));for(let i=-6;i<=6;i++)S(`M-66 ${i}Q-92 ${i*4} -126 ${i*8}`,'#eafaff',.9,.35);g.restore();
 /* les nageoires */
 if(a.epi){let p=`M-44 ${-h*.8}`;for(let i=0;i<7;i++){const x=-40+i*12;p+=`L${x} ${-h-22+Math.abs(i-3.5)*2}L${x+7} ${-h*.96}`}p+=`L46 ${-h*.72}Z`;F(p,lg(0,-h-22,0,-h*.6,[a.nag,a.dos]));for(let i=0;i<7;i++)S(`M${-36+i*12} ${-h*.8}L${-40+i*12} ${-h-20+Math.abs(i-3.5)*2}`,'#ffe8c8',1,.5)}
 else{F(`M-46 ${-h*.78}C-36 ${-h-20} -14 ${-h-14} -4 ${-h-4}C10 ${-h-22} 34 ${-h-14} 44 ${-h*.76}C14 ${-h*.96} -16 ${-h*.92} -46 ${-h*.78}Z`,lg(0,-h-20,0,-h*.7,[a.nag,a.dos]));for(let i=0;i<9;i++)S(`M${-36+i*9} ${-h*.86}l-5 -12`,'#eafaff',.8,.3)}
 F(`M-48 ${h*.66}C-46 ${h+16} -30 ${h+24} -12 ${h+18}C-14 ${h+6} -6 ${h+2} 4 ${h*.92}C-16 ${h*.9} -34 ${h*.82} -48 ${h*.66}Z`,lg(0,h*.6,0,h+24,[a.dos,a.nag]),.95);
 const corps_=new Path2D(d);F(corps_,lg(0,-h,0,h,[a.dos,a.dos,a.flanc,a.ventre,a.ventre,a.flanc]));
 g.save();g.clip(corps_);s=a.h*7+3;
  El(6,-h*.82,78,h*.3,'#0a1c30',.3);
  if(a.m!=='thon'&&a.m!=='ligne'){g.lineWidth=.8;for(let r=0;r*7<h*2;r++)for(let c=0;c<24;c++){const x=-72+c*6.6+(r%2)*3.3,y=-h+4+r*7;if(x>44)continue;g.strokeStyle='rgba(20,50,70,.16)';g.beginPath();g.arc(x,y,3.9,-1.15,1.15);g.stroke();g.strokeStyle='rgba(255,255,255,.32)';g.beginPath();g.arc(x-.9,y,3.9,-1,1);g.stroke()}}
  if(a.m==='zebre')for(let i=0;i<10;i++)S(`M${-62+i*13} ${-h}q10 ${h*.3} -2 ${h*.56}q-5 ${h*.2} 5 ${h*.36}`,'#0d3a44',4,.7);
  if(a.m==='raies')for(let i=0;i<6;i++)F(`M${-56+i*19} ${-h}h${i===0?11:6}l-3 ${h*2}h-${i===0?11:6}z`,'#14283c',.5);
  if(a.m==='bande'){S(`M-72 -2C-30 ${-h*.3} 30 ${-h*.3} 80 -2`,'#ffd048',9,.95);S(`M-72 6C-30 ${-h*.02} 30 ${-h*.02} 76 10`,'#2a6ac0',5,.85);El(38,-4,9,6,'#1c2c60',.8)}
  if(a.m==='taches')for(let i=0;i<46;i++)El(U(-68,70),U(-h,h*.6),U(2,7),U(1.6,5),i%3?'#2a1408':'#ffe0b0',i%3?.32:.28);
  if(a.m==='ecailles'){S(`M-72 0C-20 -6 30 -8 70 -2`,'#ffd070',5,.6)}
  if(a.m==='tache'){O(-2,2,19,'#e8d890',.75);O(-2,2,13,'#1c1a20',.85);for(let i=0;i<7;i++)S(`M${-50+i*18} ${-h}q14 ${h} -4 ${h*2}`,'#6a5424',1.6,.3)}
  if(a.m==='royale'){El(-8,10,54,h*.2,'#e8d9a8',.3);El(43,-h*.36,9,14,'#1c2434',.68,.32);El(41,8,4,8,'#c84a4a',.4,.3)}
  if(a.m==='thon'){S(`M-70 -4C-20 -14 30 -16 90 4`,'#f2f6f8',3,.55);S(`M-70 4C-30 -2 0 0 40 -4`,'#e8c860',2,.5)}
  F(new Path2D(`M-80 ${h*.64}C-20 ${h*1.12} 50 ${h*1.06} 100 ${h*.2}V${h+30}H-80Z`),'#163c58',.2);
  El(8,h*.06,58,h*.28,rg(8,h*.06,58,'rgba(255,255,255,.55)','rgba(255,255,255,0)'));
  S('M-72 -2C-30 -9 20 -12 56 -6','#1c3c54',1.3,.4);
 g.restore();
 if(a.m==='thon')for(let i=0;i<6;i++){F(`M${-66+i*7} ${-9-i*3.6}l6 -8l2 8Z`,'#f0c840');F(`M${-66+i*7} ${9+i*3.6}l6 8l2 -8Z`,'#f0c840')}
 if(a.epee){F(`M66 ${my-9}C92 ${my-7} 116 ${my-3} 138 ${my-1}C116 ${my+1} 92 ${my+1} 68 ${my+3}Z`,lg(68,0,138,0,[a.dos,'#8a9cc0']));S(`M70 ${my-5}L134 ${my-1}`,'#dfe8f4',1,.6)}
 /* la tête : opercule, joue, bouche, œil */
 S(`M46 ${-h*.7}C26 ${-h*.3} 28 ${h*.34} 48 ${h*.68}`,'#1c3448',2.2,.55);S(`M50 ${-h*.66}C33 ${-h*.28} 35 ${h*.3} 51 ${h*.62}`,'#fff',1.2,.55);
 if(a.gueule){S(`M${nez} ${my+1}Q${nez-16} ${my+13} ${nez-34} ${my+6}`,'#e8a898',6.5);S(`M${nez-1} ${my+3}Q${nez-16} ${my+10} ${nez-32} ${my+6}`,'#5a2430',2)}else{S(`M${nez-1} ${my-1}Q${nez-10} ${my+3} ${nez-18} ${my+1}`,'#5a3440',2);S(`M${nez-2} ${my+2}Q${nez-10} ${my+6} ${nez-17} ${my+3}`,'#e8b0a4',1.6,.9)}
 const ey=-h*.2,er=Math.min(12,6+h*.11);oeil(a.epee?48:64,ey,er,a.couronne?'#c02828':0);S(`M${(a.epee?48:64)-er} ${ey-er+1}Q${a.epee?48:64} ${ey-er-6} ${(a.epee?48:64)+er} ${ey-er+2}`,a.dos,2.4,.9);
 if(a.m==='royale'){S(`M56 ${-h*.62}Q72 ${-h*.56} 80 ${-h*.24}`,'#e8ac2c',6.5);S(`M56 ${-h*.64}Q70 ${-h*.6} 77 ${-h*.38}`,'#ffe89a',2.2)}
 if(a.barbe){S(`M${nez-12} ${my+6}q4 14 -6 22`,'#f4d8b0',2);S(`M${nez-18} ${my+7}q0 14 -12 18`,'#f4d8b0',1.6)}
 /* la nageoire de côté */
 const p='M36 8C22 2 -2 12 -20 36C6 38 30 28 36 8Z';F(p,lg(-20,36,36,8,[a.ventre,a.nag]),.88);g.save();g.clip(new Path2D(p));for(let i=0;i<6;i++)S(`M35 10Q${14-i*4} ${14+i*4} ${-18+i*9} 40`,a.dos,.8,.5);g.restore();
 if(a.couronne){F(`M10 ${-h-2}L6 ${-h-34}L22 ${-h-18}L32 ${-h-40}L42 ${-h-18}L58 ${-h-32}L52 ${-h+4}Z`,lg(0,-h-40,0,-h,['#fff0a0','#e0a020']));for(const x of[6,32,58])O(x,x===32?-h-40:-h-33,3.4,'#e8483a')}
 S(`M-68 -10C-30 ${-h*1.02} 42 ${-h*1.06} ${nez-12} ${-h*.3}`,'#dff6ff',1.6,.6)}

function poulpe(){const peau=['#f49a74','#d8604a','#a8382e'];
 const bras=(x0,y0,cx,cy,x1,y1,w)=>{for(let i=0;i<22;i++){const t=i/21,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1;O(x,y,w*(1-t*.82),t<.5?peau[1]:peau[2]);O(x-w*.2,y-w*.25,w*(1-t*.82)*.45,peau[0],.8);if(i%2&&i<20)O(x+w*.1,y+w*(1-t*.82)*.6,w*.22*(1-t*.6),'#ffd8c4')}};
 bras(10,6,-60,-30,-116,14,13);bras(6,14,-30,66,-96,44,12);bras(16,18,-12,10,-70,70,11);bras(34,22,10,80,-24,62,11);bras(48,22,54,82,10,74,10);bras(62,18,108,60,66,70,11);bras(70,8,118,40,112,70,11);bras(30,10,-40,30,-118,52,9);
 El(40,-18,50,46,rg(26,-38,76,peau[0],peau[2]),1,-.2);El(26,-40,22,15,'#ffc8a8',.45,-.5);s=41;for(let i=0;i<30;i++)El(U(4,76),U(-54,6),U(1.5,4),U(1.2,3),'#8e2c26',.4);
 for(const x of[36,68]){El(x,4,13,15,peau[1]);oeil(x,3,10,'#e0b040')}S('M46 22q6 5 13 0','#7a2420',2.4)}
function congre(){const d='M104 -2C100 -24 76 -30 52 -24C10 -12 -24 -36 -62 -26C-88 -18 -104 -4 -128 -12C-112 8 -88 12 -66 4C-30 -10 6 22 56 22C80 22 102 16 104 -2Z';
 F('M54 -23C10 -26 -24 -52 -70 -36C-94 -28 -112 -20 -128 -12C-96 -10 -70 -34 -40 -24C-8 -12 20 -10 54 -23Z','#3c4654');
 F(d,lg(0,-32,0,24,['#2c3442','#5c6674','#a8aeb4','#d8d8d0']));g.save();g.clip(new Path2D(d));s=9;for(let i=0;i<60;i++)El(U(-120,90),U(-30,6),U(1,3.4),U(.8,2.4),'#141a24',.35);S('M-118 -8C-84 4 -60 -24 -22 -14C12 -2 40 2 96 -4','#e8eef2',2,.4);g.restore();
 S('M58 -20C44 -8 46 10 60 19','#1c2430',2,.6);S('M103 2Q92 12 72 9','#2a1820',2.6);oeil(84,-9,8.5,'#c8d050');
 F('M46 4C30 -2 18 8 12 20C30 20 40 16 46 4Z','#4a5462',.9);S('M100 -10q10 -2 10 -10','#5c6674',2)}
function botte(){const d='M-40 -62L20 -64L22 -6C26 12 52 8 76 20C96 30 94 48 72 50L-28 50C-48 46 -46 24 -40 6Z';
 F(d,lg(-44,-60,80,50,['#b07c4c','#7a4e2c','#4a2a18']));g.save();g.clip(new Path2D(d));F(new Path2D('M-50 36H100V60H-50Z'),'#2a180e');S('M-34 -50V30M-20 -52h34','#e0b888',1.4,.5);for(let i=0;i<5;i++)S(`M2 ${-44+i*12}l18 6M20 ${-44+i*12}l-18 6`,'#f0e0c0',2);s=5;for(let i=0;i<40;i++)El(U(-40,86),U(-58,44),U(1,4),U(1,3),i%2?'#5a8a5a':'#2a1a10',.55);g.restore();
 El(-10,-63,31,6,'#2a180e');S('M-41 -62h62','#d8a878',3);S('M70 22q20 10 8 26','#e8c090',1.6,.5);S('M50 -36c14 6 4 20 16 26','#4a8a5a',3,.9)}
function coffre(){const bois=['#b47a44','#7a4a26'];
 F('M-66 -4C-66 -54 66 -54 66 -4Z',lg(0,-44,0,-4,bois));F('M-66 -4H66V52H-66Z',lg(0,-4,0,52,['#8a5830','#4e2c16']));
 for(const y of[12,30])S(`M-66 ${y}H66`,'#3a2010',1.4,.7);for(const x of[-48,42]){F(`M${x} -40h10v92h-10z`,lg(x,0,x+10,0,['#fff0a8','#d9a030','#8a5a10']))}
 F('M-68 -8h136v9h-136z','#d9a030');F('M-13 -12h26v30h-26z',lg(0,-12,0,18,['#ffe890','#c48a1c']));O(0,0,5,'#3a2410');F('M-2 1h4l2 11h-8z','#3a2410');
 s=8;for(let i=0;i<14;i++)O(U(-60,60),-8+U(-7,3),U(3,6),'#ffd048');for(let i=0;i<14;i++)O(U(-60,60),-9+U(-7,3),1.4,'#fff6c8')}

const cache=new Map();
/* la vignette d'une espèce, peinte une fois. k : pixels par unité */
function image(id,k=2,ombre=false){const cle=id+'|'+k+'|'+ombre;let c=cache.get(cle);if(c)return c;
 c=document.createElement('canvas');c.width=Math.ceil(280*k);c.height=Math.ceil(200*k);g=c.getContext('2d');g.setTransform(k,0,0,k,140*k,100*k);
 const a=E[id].a;if(a.forme==='poulpe')poulpe();else if(a.forme==='congre')congre();else if(a.forme==='botte')botte();else if(a.forme==='coffre')coffre();else corps(a);
 if(ombre){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-in';g.fillStyle=ombre==='nuit'?'#06253c':'#243446';g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='source-over'}
 cache.set(cle,c);return c}
/* le poisson dans la scène : long = longueur à l'écran, sens ±1, il ondule de la queue */
function nage(ctx,id,x,y,long,sens,angle,t,{ombre=false,alpha=1,vif=1,k=1.5}={}){
 const im=image(id,k,ombre),u=long/214,w=280*u,h=200*u,N=14,sw=im.width/N,dw=w/N,fixe=id===8||id===16;
 ctx.save();ctx.translate(x,y);ctx.scale(sens<0?-1:1,1);ctx.rotate(angle);ctx.globalAlpha=alpha;
 if(fixe)ctx.drawImage(im,-w/2,-h/2,w,h);
 else for(let i=0;i<N;i++){const q=1-i/(N-1),dy=Math.sin(t*9*vif+i*.55)*q*q*h*(id===7?.075:.035);ctx.drawImage(im,i*sw,0,sw,im.height,-w/2+i*dw,-h/2+dy,dw+.6,h)}
 ctx.restore()}
window.Poissons={E,ORDRE,image,nage};
})();
