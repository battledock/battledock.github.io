(function(){
const W=180,H=390,HZ=196,SOL=262,N='#1d0f10';
const al=n=>{const v=Math.sin(n*91.7)*43758.5;return v-Math.floor(v)};
const al2=(a,b)=>al(a*12.9898+b*4.1414);
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const mix=(a,b,t)=>{const A=hex(a),B=hex(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const toile=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;return[c,g]};
const pin=g=>{const R=(x,y,l,n,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(l),Math.round(n))};
 const rond=(cx,cy,rx,ry,c)=>{for(let y=-ry;y<=ry;y++){const l=Math.round(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry+ry*.6))));R(cx-l,cy+y,l*2+1,1,c)}};return{R,rond}};
/* bruit lissé */
const bruit=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,h=y-j,u=f*f*(3-2*f),v=h*h*(3-2*h);return (al2(i,j)*(1-u)+al2(i+1,j)*u)*(1-v)+(al2(i,j+1)*(1-u)+al2(i+1,j+1)*u)*v};
const ligne=(pts,x)=>{let i=0;while(i<pts.length-2&&pts[i+1][0]<=x)i++;const[a,b]=pts[i],[c,d]=pts[i+1];return b+(d-b)*(x-a)/(c-a)};
/* une falaise de calcaire : blocs verticaux, chaque bloc a sa lumière, fissures entre eux */
function falaise(g,haut,x0,x1,bas,rampe,graine,brume){
 const{R}=pin(g),CW=9,CH=17;
 const cellule=(x,y)=>{const wx=x+(bruit(x/7+graine,y/13)-.5)*9+y*.12,wy=y+(bruit(x/9,y/8+graine)-.5)*10;let m=1e9,m2=1e9,id=0,cx=0,cy=0;
  for(let j=Math.floor(wy/CH)-1;j<=Math.floor(wy/CH)+1;j++)for(let i=Math.floor(wx/CW)-1;i<=Math.floor(wx/CW)+1;i++){const px=(i+al2(i+graine,j))*CW,py=(j+al2(j,i+graine))*CH,d=((wx-px)/CW)**2+((wy-py)/CH)**2;if(d<m){m2=m;m=d;id=al2(i*3+graine,j*7);cx=(wx-px)/CW;cy=(wy-py)/CH}else if(d<m2)m2=d}
  return{id,cx,cy,bord:Math.sqrt(m2)-Math.sqrt(m)}};
 for(let x=x0;x<x1;x++){const sommet=Math.round(ligne(haut,x)+(bruit(x/3,graine)-.5)*5);
  for(let y=sommet;y<bas;y++){const c=cellule(x,y);
   let v=1.9+c.id*2.2+c.cx*1.7-c.cy*1.5+(bruit(x/2.5,y/2.5)-.5)*1.1+(bruit(x/22+graine,y/30)-.5)*2.4;
   if(c.bord<.09)v-=2.2;if(y-sommet<3)v+=1.6;if(y>bas-9)v-=1.3;
   let col=rampe[Math.max(0,Math.min(rampe.length-1,Math.floor(v)))];
   if(al2(x,Math.floor(y/5))>.975)col=rampe[0];
   if(y>bas-5)col=mix(col,'#6a5a30',.45);
   if(brume)col=mix(col,'#a8d4ee',brume);R(x,y,1,1,col)}
  R(x,sommet-1,1,1,brume?mix('#4a4a60','#a8d4ee',brume):'#4a3c50')}
}
/* un buisson de garrigue */
function buisson(g,x,y,r,brume){const{rond,R}=pin(g),f=c=>brume?mix(c,'#a8d4ee',brume):c;
 rond(x,y+1,r,Math.round(r*.6),f('#243c34'));rond(x,y,r,Math.round(r*.6),f('#3a6a40'));rond(x+1,y-1,Math.round(r*.6),Math.round(r*.35),f('#5c9048'));
 for(let i=0;i<r*2;i++)R(x-r+al(i+x)*r*2,y-r*.5+al(i*3+y)*r*.7,1,1,f(i%3?'#8cbc58':'#2a4a38'))}
/* un pin d'Alep : tronc tordu, houppiers en nappes */
function arbre(g,x,y,h,penche,e){const{R,rond}=pin(g);
 for(let i=0;i<h;i++){const t=i/h,px=x+penche*t*t+Math.sin(t*5)*1.5*e,l=Math.max(1,Math.round(3.2*e*(1-t*.6)));R(px-1,y-i,l+2,1,N);R(px,y-i,l,1,'#7a4a34');R(px+l-1,y-i,1,1,'#c08450')}
 const tx=x+penche,ty=y-h;
 const nappe=(cx,cy,rx,ry)=>{rond(cx,cy,rx+1,ry+1,N);rond(cx,cy,rx,ry,'#24503a');rond(cx+1,cy-1,rx-2,Math.max(1,ry-1),'#367044');rond(cx+2,cy-2,Math.round(rx*.55),Math.max(1,ry-2),'#579246');
  for(let i=0;i<rx*ry*1.4;i++){const a=al(i*2.7+cx)*2-1,b=al(i*5.1+cy)*2-1;if(a*a+b*b<1.1)R(cx+a*rx,cy+b*ry,1,1,b<-.2?(a>0?'#b4d466':'#72a84c'):'#1a3a30')}};
 nappe(tx-9*e,ty+9*e,Math.round(10*e),Math.round(5*e));nappe(tx+10*e,ty+6*e,Math.round(11*e),Math.round(5*e));nappe(tx+1,ty,Math.round(14*e),Math.round(7*e));nappe(tx-3*e,ty-6*e,Math.round(9*e),Math.round(4*e));
}
function ciel(g){const{R,rond}=pin(g);
 const C=['#2a78cc','#3786d4','#4694da','#57a2e0','#6ab0e6','#80bfea','#98cdee','#b0daf0','#c8e6f0','#dcefec','#ecf4e4'],Y=[0,26,52,78,102,124,143,159,173,184,191,HZ];
 C.forEach((c,i)=>{R(0,Y[i],W,Y[i+1]-Y[i],c);if(i<C.length-1)for(let k=0;k<3;k++){const y=Y[i+1]-3+k,p=[4,2,2][k];for(let x=k===2?1:0;x<W;x+=p)R(x,y,1,1,C[i+1])}});
 const h=g.createRadialGradient(132,44,0,132,44,62);h.addColorStop(0,'rgba(255,250,215,.95)');h.addColorStop(.25,'rgba(255,240,190,.4)');h.addColorStop(1,'rgba(255,240,190,0)');g.fillStyle=h;g.fillRect(70,0,124,110);rond(132,44,10,10,'#fff8c8');rond(132,44,7,7,'#fffef4');
 const nuage=(cx,cy,l,h)=>{const[c,q]=toile(),o=pin(q);for(let i=0;i<9;i++){const t=i/8-.5;o.rond(Math.round(cx+t*l),Math.round(cy-(1-4*t*t)*h*.7-al(i+cx)*3),Math.round(l/10+(1-4*t*t)*l/11),Math.round((l/10+(1-4*t*t)*l/11)*.75),'#fff')}
  const d=q.getImageData(0,0,W,H).data,plein=(x,y)=>x>=0&&y>=0&&x<W&&y<=cy&&d[(y*W+x)*4+3]>0;
  for(let y=0;y<=cy;y++)for(let x=0;x<W;x++)if(plein(x,y))R(x,y,1,1,!plein(x,y+2)?'#a8c8ea':!plein(x,y+5)?'#d4e8f8':!plein(x+1,y-2)?'#ffffff':'#f0f8ff')};
 nuage(40,46,58,12);nuage(96,104,40,8);nuage(170,128,34,7);
}
function decor(g){const{R,rond}=pin(g);ciel(g);
 /* le large entre les deux parois, et le cap au loin */
 const lointain=['#6c7c9c','#8296b0','#98acbc','#b0c0c4','#c4d0cc','#d8e0d4'];
 falaise(g,[[60,HZ],[74,178],[88,172],[104,184],[122,190],[136,HZ]],60,136,HZ,lointain,9,.18);
 /* parois du fond */
 const pale=['#8a84a0','#a89ca8','#c4b4b0','#dccab8','#eedcc4','#faecd2','#fff6e0'];
 falaise(g,[[0,88],[14,96],[30,118],[42,122],[56,156],[68,178],[78,HZ+8]],0,78,HZ+10,pale,4,.3);
 falaise(g,[[108,HZ+8],[118,172],[130,146],[146,140],[158,116],[180,108]],108,180,HZ+12,pale,6,.3);
 /* grandes parois */
 const roche=['#5c5474','#7e7088','#a69298','#c8b0a0','#e4ccae','#f6e4c2','#fff4da'];
 falaise(g,[[0,64],[8,58],[18,74],[24,96],[34,104],[40,140],[50,154],[56,196],[62,214]],0,62,218,roche,1,0);
 const ombre=['#3c3864','#514a74','#6c6084','#8c7a90','#ac949a','#d0b4a4','#f0d4ae'];
 falaise(g,[[134,226],[140,200],[146,166],[154,150],[160,108],[168,96],[180,90]],134,180,228,ombre,2,0);
 /* la végétation accrochée */
 for(const[x,y,r]of[[4,64,7],[14,70,6],[26,98,6],[35,108,5],[8,122,4],[44,152,5],[20,150,3],[50,168,4],[54,199,6],[38,196,5],[10,188,8],[28,207,7],[176,94,7],[166,100,6],[158,122,4],[172,150,4],[150,168,5],[164,182,6],[144,205,5],[178,200,8]])buisson(g,x,y,r,0);
 for(const[x,y,r]of[[66,180,3],[30,120,4],[122,170,3],[150,142,4],[170,112,4]])buisson(g,x,y,r,.3);
 arbre(g,6,64,20,9,.8);arbre(g,25,98,14,6,.55);arbre(g,170,96,22,-10,.85);arbre(g,153,149,13,-6,.5);
}
const EAU=['#9ef0e0','#62e0d4','#38cccc','#20b4c4','#189cb8','#1484a8','#126c98','#105886','#0e4672','#0c3660'];
function mer(g,dec){const{R}=pin(g);
 const Y=[HZ,200,206,214,226,246,272,300,332,362,H];EAU.forEach((c,i)=>{R(0,Y[i],W,Y[i+1]-Y[i],c);if(i<EAU.length-1)for(let x=i%2;x<W;x+=2)R(x,Y[i+1]-1,1,1,EAU[i+1])});
 /* les parois se reflètent */
 for(let y=HZ+2;y<HZ+88;y++){const d=y-HZ,src=Math.round(HZ+22-d*1.55),dx=Math.round(Math.sin(y*1.05)*(1+d*.045)+Math.sin(y*.31)*1.6);if(src<0||(d>40&&y%3===0))continue;g.globalAlpha=Math.max(0,.62-d/150);
   g.drawImage(dec,0,src,62,1,dx,y,62,1);g.drawImage(dec,132,src+8,48,1,132+dx,y,48,1)}g.globalAlpha=1;
 /* le fond qu'on voit à travers : rochers, posidonies */
 for(let i=0;i<46;i++){const x=al(i*7.3)*W,y=272+al(i*3.9)*112,r=4+al(i)*11;g.globalAlpha=.3-(y-272)/600;pin(g).rond(Math.round(x),Math.round(y),Math.round(r),Math.round(r*.45),'#06324a');g.globalAlpha=.3;pin(g).rond(Math.round(x+1),Math.round(y-2),Math.round(r*.6),Math.round(r*.2),'#8ae0c0')}
 for(let i=0;i<70;i++){const x=al(i*11)*W,y=300+al(i*5)*88,h=3+al(i)*9;g.globalAlpha=.4;for(let j=0;j<h;j++)R(x+Math.sin(j*.6+i)*1.5,y-j,1,1,i%3?'#1a6a48':'#3a9a58')}
 /* les lumières qui dansent au fond */
 for(let y=262;y<350;y++)for(let x=0;x<W;x++){const a=Math.sin(x*.27+Math.sin(y*.19)*2.4)+Math.sin(y*.33+Math.sin(x*.13)*2.2);if(Math.abs(a)<.09){g.globalAlpha=.3*(1-(y-262)/90);R(x,y,1,1,'#d8fff0')}}
 g.globalAlpha=1;
 for(const[x,y,s,d]of[[140,316,1,1],[152,324,.8,1],[128,336,1.1,1],[60,352,.9,-1],[74,344,.7,-1],[163,352,1.2,-1]]){g.globalAlpha=.65;R(x,y,8*s,2*s,'#0a3048');R(x+2*s,y-s,4*s,4*s,'#0a3048');R(d>0?x-3*s:x+8*s,y-s,3*s,4*s,'#0a3048');R(d>0?x+6*s:x+s,y,1,1,'#d8fff0')}g.globalAlpha=1;
 /* le soleil sur l'eau et le clapot */
 for(let y=HZ+1;y<300;y+=2){const k=(y-HZ)/104,l=(20-k*9)+al(y)*12-6,x=122+Math.sin(y*.7)*(2+k*7);if(al(y*3)<k*.6)continue;R(x-l/2,y,l*.65,1,k<.3?'#ffffff':'#d0fbf4');R(x+l*.3,y,l*.2,1,'#a0f0ea')}
 for(let i=0;i<280;i++){const u=al(i*3.3),y=HZ+2+u*u*(H-HZ-3),k=(y-HZ)/(H-HZ),l=1+u*9*(.4+al(i+9));g.globalAlpha=.75-k*.4;R(al(i)*W-l/2,y,l,1,i%3?mix('#d8fff6','#2a90b8',k):'#0c5478')}g.globalAlpha=1;
}
function large(g){const{R}=pin(g);
 /* un voilier au large, un pointu au mouillage */
 R(92,HZ,11,2,N);R(93,HZ,9,1,'#fff');R(97,HZ-13,1,13,'#5a5a6a');for(let j=0;j<11;j++)R(98,HZ-12+j,1+j*.6,1,'#fff');for(let j=0;j<9;j++)R(96-j*.5,HZ-10+j,j*.5+1,1,'#e8eef8');
 const x=76,y=222,L=36;for(let j=0;j<9;j++){const t=j/9,a=x+t*t*7,b=x+L-t*t*9;R(a-1,y+j,b-a+2,1,N);R(a,y+j,b-a,1,j<1?'#ffe0a8':j<3?'#fff4e0':j<6?'#2f7ab8':'#b8323c')}
 R(x-1,y+9,L-12,1,N);R(x,y-1,L,1,N);R(x-1,y-4,2,4,N);R(x+L-1,y-3,2,3,N);R(x+9,y-4,13,3,'#a86a3c');R(x+9,y-5,13,1,N);R(x+17,y-28,2,27,N);R(x+18,y-28,1,27,'#e8a860');for(let j=0;j<20;j++)R(x+19,y-26+j,2+Math.sin(j*.28)*3,1,'#f4e8d0');R(x+19,y-30,6,3,'#d8423c');
 g.globalAlpha=.4;for(let j=1;j<14;j+=2)R(x+5+Math.sin(j)*2,y+10+j,L-12-j,1,'#0a3048');for(let j=2;j<24;j+=2)R(x+17+Math.sin(j)*2,y+11+j,2,1,'#e8a860');g.globalAlpha=1;
}
/* la dalle de calcaire où l'on s'assoit : dessus clair, paroi qui plonge */
function dalle(g){const{R,rond}=pin(g);
 const bord=y=>{const d=y-SOL;return 127-(d<14?d*.15:d*.95-10)+(bruit(y/6,3)-.5)*11};
 const ramp=['#4a3c58','#6e5868','#96787a','#b8988a','#d8bc9c','#ecd4ae','#faeac6'];
 const[c,q]=toile();falaise(q,[[0,SOL+9],[60,SOL+10],[128,SOL+9]],0,134,356,ramp,12,0);
 for(let y=SOL;y<356;y++){const x=Math.round(bord(y));if(x<1)continue;g.drawImage(c,0,y,x,1,0,y,x,1);R(x,y,1,1,N);R(x-2,y,2,1,y<SOL+20?'#fff0c8':'#c8a890')}
 /* sous l'eau : la même roche, bleutée et floue */
 for(let y=318;y<362;y++){const x=Math.round(bord(y)+8+Math.sin(y*.9)*3),dx=Math.round(Math.sin(y*.8)*2);if(x<2)continue;g.globalAlpha=Math.min(.88,(y-318)/16+.35);R(dx,y,x,1,y<326?'#2a98ac':'#147a98');g.globalAlpha=.25;g.drawImage(c,0,y-14,Math.min(x,W),1,dx,y,Math.min(x,W),1)}g.globalAlpha=1;
 for(let x=0;x<W;x++){const y=318;if(x<bord(y)+2&&al(x*5)>.25)R(x,y+Math.sin(x*.5)*1.3,1,1,'#e8fff8');if(x<bord(y)-2&&al(x*9)>.5)R(x,y-2+Math.sin(x*.5),1,2,'#4a6a34')}
 /* le dessus */
 for(let x=0;x<129;x++){const y=SOL-5+Math.round((bruit(x/9,7)-.5)*2.6),b=SOL+9+Math.round((bruit(x/5,11)-.5)*4);R(x,y-1,1,1,N);R(x,y,1,b-y,x>105?'#f4deb4':'#e4c89e');R(x,y,1,2,'#fff2cc');R(x,b-3,1,3,'#b8947c');R(x,b,1,1,N)}
 for(let i=0;i<190;i++){const x=al(i*4.4)*126,y=SOL-3+al(i*8.8)*9;R(x,y,1+al(i)*2,1,['#c4a484','#fff6d8','#a88878'][i%3])}
 for(const x of[18,47,83,101]){for(let j=0;j<12;j++)R(x+Math.sin(j*.8+x)*1.5+j*.3,SOL-3+j,1,1,'#7a5c60')}
}
function affaires(g){const{R,rond}=pin(g),y=SOL-3;
 /* un grand pin penché qui fait de l'ombre */
 arbre(g,4,y+1,84,17,1.35);
 /* la serviette rayée, le panier, la bouteille, la glacière, le chat */
 for(let i=0;i<30;i++)R(16+i,y-1,1,4,(i/5|0)%2?'#f4ead8':'#d8423c');R(15,y+3,32,1,N);
 R(17,y-10,13,10,N);R(18,y-9,11,8,'#c89048');for(let i=18;i<29;i+=2)R(i,y-9,1,8,'#8a5a2c');R(18,y-9,11,2,'#f0c478');R(20,y-14,7,1,N);R(20,y-13,1,4,N);R(26,y-13,1,4,N);R(27,y-17,4,9,N);R(28,y-16,2,7,'#3a8a58');R(28,y-13,2,2,'#fff0d8');
 R(36,y-12,18,12,N);R(37,y-11,16,10,'#2f7ab8');R(37,y-11,16,3,'#e8f4fc');R(37,y-2,16,1,'#1c5a90');R(42,y-7,6,2,'#fff');
 const cx=68;R(cx,y-8,10,8,N);R(cx+1,y-7,8,6,'#e8903c');R(cx+1,y-7,3,6,'#b86830');R(cx+3,y-15,9,8,N);R(cx+4,y-14,7,6,'#f0a048');R(cx+3,y-17,2,2,N);R(cx+10,y-17,2,2,N);R(cx+5,y-11,2,1,N);R(cx+9,y-11,2,1,N);R(cx+7,y-9,2,1,'#ffb0a0');R(cx+6,y-5,3,5,'#fff0d8');R(cx-4,y-3,5,3,N);R(cx-5,y-7,3,5,N);R(cx-4,y-6,1,3,'#e8903c');R(cx-3,y-2,4,1,'#e8903c');
 /* un seau et les fleurs de la garrigue */
 R(87,y-9,10,9,N);R(88,y-8,8,7,'#8a92a8');R(88,y-8,2,7,'#c8d0e0');R(87,y-11,10,1,N);R(90,y-11,3,3,'#e8903c');
 for(const[x,c]of[[56,'#c88ae8'],[62,'#ffd23f'],[100,'#c88ae8']]){for(let k=0;k<6;k++){const px=x+al(x+k)*8-4,h=3+al(k*x)*5;R(px,y-h,1,h,'#3f7a48');R(px,y-h-1,2,2,c)}}
}
function devant(g){const{R,rond}=pin(g);
 const bloc=(haut,x0,x1,gr)=>falaise(g,haut,x0,x1,H,['#2a2448','#3c3258','#584468','#765c74','#96787e','#c4a08c','#ecc89c'],gr,0);
 bloc([[0,354],[10,346],[22,356],[34,366],[46,390]],0,46,15);bloc([[136,390],[148,368],[160,372],[170,354],[180,358]],136,180,17);
 buisson(g,6,349,8,0);buisson(g,174,357,9,0);buisson(g,158,372,5,0);
 for(const[x,y]of[[12,66],[58,40],[70,48]]){R(x+72,y+22,3,1,N);R(x+76,y+22,3,1,N);R(x+75,y+23,1,1,N);R(x+71,y+21,2,1,'#fff');R(x+78,y+21,2,1,'#fff')}
}
window.Calanque={W,H,SOL,HZ,couches(){const[d,a]=toile();decor(a);const[e,b]=toile();mer(b,d);const[m,c]=toile();large(c);const[q,f]=toile();dalle(f);affaires(f);const[v,h]=toile();devant(h);return{decor:d,mer:e,large:m,quai:q,devant:v}}};
})();
