/* le pêcheur assis : le corps et les habits viennent de quai-perso.js, la canne est dessinée ici. Repère : la hanche, il regarde vers la droite */
(function(){
let g,P0;
const mel=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join('');
const clair=(c,t)=>mel(c,'#ffffff',t),sombre=(c,t)=>mel(c,'#000000',t);
/* tracé : 'M x y', 'L x y', 'Q cx cy x y', 'C ...' */
const forme=(d,c)=>{g.fillStyle=c;g.fill(new Path2D(d))};
const trait=(d,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(new Path2D(d))};
const rond=(x,y,a,c,b)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b||a,0,0,7);g.fill()};
const K=1.5;   /* une unité du corps = 1,5 unité de la canne */
const toile=document.createElement('canvas'),gt=toile.getContext('2d');
function dessine(ctx,o){
 g=ctx;const{perso,t,plie,canne,mouline,fonce,f,reflet,hx,hy,E,tip}=o;
 const melF=c=>mel(c,fonce,f);
 const tx=(tip[0]-hx)/E,ty=(tip[1]-hy)/E,tour=mouline?Math.sin(t*16)*.7:0;
 const pose={phase:0,marche:0,course:0,t,assis:true,calme:!!mouline,elan:.06,cligne:t%3.7<.13,mains:{fond:[35/K,-30/K],devant:[(20+tour)/K,(-22+tour*.5)/K]}};
 const m=g.getTransform(),r=Math.min(4,Math.hypot(m.a,m.b)*E*K);
 /* le corps, sur une toile à part pour lui donner la lumière du moment */
 const calque=(extra,x,y)=>{const w=Math.ceil(110*r),h=Math.ceil(130*r);if(toile.width!==w||toile.height!==h){toile.width=w;toile.height=h}
   gt.setTransform(1,0,0,1,0,0);gt.globalCompositeOperation='source-over';gt.clearRect(0,0,w,h);gt.setTransform(r,0,0,r,45*r,75*r);
   QuaiPerso.dessiner(gt,perso,Object.assign({},pose,extra));
   gt.setTransform(1,0,0,1,0,0);gt.globalCompositeOperation='source-atop';gt.globalAlpha=f*.8;gt.fillStyle=fonce;gt.fillRect(0,0,w,h);gt.globalAlpha=.1;gt.fillStyle=reflet;gt.fillRect(w*.5,0,w*.5,h);gt.globalAlpha=1;
   g.drawImage(toile,-45*K,-75*K,110*K,130*K)};
 g.save();g.translate(hx,hy);g.scale(E,E);
 /* ---- la canne : sa courbe ---- */
 const B=[2,-13],A=[40,-33],Cx=(A[0]+tx)/2-2,Cy=(A[1]+ty)/2-12-plie*.35;
 const pt=u=>[(1-u)*(1-u)*A[0]+2*u*(1-u)*Cx+u*u*tx,(1-u)*(1-u)*A[1]+2*u*(1-u)*Cy+u*u*ty];


 calque({sansBras:true});
 if(!o.sansCanne){
 const corps=[['#b98a48','#6a4218'],['#ddd8c4','#3a6a5a'],['#232834','#b02c34'],['#e8bc3a','#7a1f2a']][canne]||['#b98a48','#6a4218'];
 /* le blank, effilé */
 const N=30,haut_=[],bas_=[];for(let i=0;i<=N;i++){const u=i/N,[x,y]=pt(u),[a,b]=pt(Math.min(1,u+.02)),[c,d]=pt(Math.max(0,u-.02)),n=Math.hypot(a-c,b-d)||1,w=(1.9*(1-u)+.4);haut_.push(`${x+(b-d)/n*w} ${y-(a-c)/n*w}`);bas_.unshift(`${x-(b-d)/n*w} ${y+(a-c)/n*w}`)}
 forme('M '+haut_.join(' L ')+' L '+bas_.join(' L ')+' Z',melF(corps[0]));
 g.globalAlpha=.6;trait('M '+haut_.map(p=>p).join(' L '),mel(corps[0],reflet,.7),.45);g.globalAlpha=1;
 for(const u of[.04,.2,.38,.56,.74]){const[x,y]=pt(u),[a,b]=pt(u+.025);trait(`M ${x} ${y} L ${a} ${b}`,melF(corps[1]),4.4*(1-u)+1.1)}
 /* les anneaux et le fil qui les traverse */
 const fil=[[24,-16]];for(const u of[.12,.3,.47,.64,.81,.93]){const[x,y]=pt(u),r=2.4*(1-u)+.9,e=2.6*(1-u)+1.6;trait(`M ${x} ${y+1.6*(1-u)} l .4 ${e-r}`,'#9aa0aa',.6);g.strokeStyle='#d8dce4';g.lineWidth=.7;g.beginPath();g.ellipse(x+.4,y+e+.6,r*.65,r,0,0,7);g.stroke();fil.push([x+.4,y+e+.6])}
 fil.push([tx,ty]);trait('M '+fil.map(p=>p.join(' ')).join(' L '),'rgba(255,225,190,.75)',.45);
 /* poignée en liège, porte-moulinet en métal, talon */
 trait(`M ${B[0]} ${B[1]} L ${A[0]} ${A[1]}`,melF('#c89862'),5.6);
 trait(`M ${B[0]+1} ${B[1]-2} L ${A[0]-1} ${A[1]-1.6}`,mel('#e8c090',reflet,.3),.9);
 for(let i=1;i<9;i++){const u=i/9,x=B[0]+(A[0]-B[0])*u,y=B[1]+(A[1]-B[1])*u;rond(x+Math.sin(i*7)*1,y+Math.cos(i*5)*1.4,.55,melF('#8a6038'))}
 const M=u=>[B[0]+(A[0]-B[0])*u,B[1]+(A[1]-B[1])*u];
 const metal=(u,v,w)=>{const[x,y]=M(u),[a,b]=M(v);trait(`M ${x} ${y} L ${a} ${b}`,melF('#c4cad4'),w);trait(`M ${x} ${y-1.4} L ${a} ${b-1.4}`,'rgba(255,255,255,.5)',.6)};
 metal(.4,.64,5.6);
 trait(`M ${B[0]-2.6} ${B[1]+1.3} L ${B[0]+.6} ${B[1]-.4}`,'#14100e',7);
 /* le moulinet sous la main */
 const[mx,my]=M(.55);trait(`M ${mx} ${my+2} L ${mx+2} ${my+9}`,melF('#9aa0aa'),2.6);
 rond(mx+2.6,my+12,5.6,melF('#2a2e38'));rond(mx+2.6,my+12,4.3,melF('#c4cad4'));rond(mx+2.6,my+12,2.9,melF(corps[1]));rond(mx+2.6,my+12,1.3,'#e8ecf2');
 g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=.7;g.beginPath();g.arc(mx+2.6,my+12,5,-2.4,-.6);g.stroke();
 const a=mouline?t*16:.7,kx=mx+2.6+Math.cos(a)*6.6,ky=my+12+Math.sin(a)*6.6;trait(`M ${mx+2.6} ${my+12} L ${kx} ${ky}`,melF('#aab0ba'),1.6);rond(kx,ky,2.2,'#14100e');

 }
 calque({seulBras:true});
 g.restore();
}
window.Pecheur={dessine};
})();
