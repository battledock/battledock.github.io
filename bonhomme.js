/* Le personnage vu de trois quarts. Les articulations sont placées en volume puis projetées :
   la marche reste juste dans toutes les directions. cap = 0 vers nous, PI de dos. */
const Bonhomme=(()=>{
const F='#2a1a22';
function dessiner(c,x,y,o){
  const{cap,phase,marche,course,t,e,look}=o,sa=Math.sin(cap),ca=Math.cos(cap);
  /* (côté, avant, haut) -> écran ; la profondeur décide de l'ordre */
  const P=(l,a,h)=>{const X=-ca*l+sa*a,Y=sa*l+ca*a;return[X,Y*.42-h,Y]};
  const A=(5.6+course*4)*marche,L=(3.2+course*4)*marche,penche=course*3.2*marche,bob=(1-Math.abs(Math.sin(phase)))*(1.2+course)*marche+(marche<.1?Math.sin(t*2.2)*.35:0);
  const trait=(pts,w,col)=>{c.lineCap='round';c.lineJoin='round';for(const[q,k]of[[w+1.3,F],[w,col]]){c.lineWidth=q;c.strokeStyle=k;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}};
  const disque=(p,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(p[0],p[1],r,0,7);c.fill()};
  /* le genou et le coude : deux os de longueur fixe entre la hanche et le pied */
  const pli=(a0,h0,a1,h1,l,sens)=>{const da=a1-a0,dh=h1-h0,d=Math.min(Math.hypot(da,dh),2*l-.01),m=Math.sqrt(l*l-d*d/4),n=Math.hypot(da,dh)||1;return[(a0+a1)/2+sens*(-dh/n)*m,(h0+h1)/2+sens*(da/n)*m]};
  const parts=[];
  for(const k of[-1,1]){const f=phase+(k>0?0:Math.PI),av_=Math.sin(f)*A,lev=Math.max(0,Math.cos(f))*L,hh=18+bob;
    const[ga,gh]=pli(0,hh,av_,lev+1.5,8.45,1);
    const hanche=P(k*3.3,0,hh),genou=P(k*3.3,ga,gh),pied=P(k*3.4,av_,lev+1.5),bout=P(k*3.4,av_+3.4,lev+1.1);
    parts.push([k*3.3*sa+av_*ca*.25-1,()=>{trait([hanche,genou,pied],4.6,look.bas);trait([pied,bout],4,look.pied)}]);
    const g=-Math.sin(f)*A*(.85+course*.3),mh=19+bob+course*5+Math.abs(g)*.18,[ca_,ch]=pli(penche,31+bob,g+penche*.6,mh,6.15,-1);
    const ep=P(k*6.6,penche,30.6+bob),coude=P(k*8.2,ca_,ch),main=P(k*8,g+penche*.6+course*2,mh);
    parts.push([k*7*sa+(g*ca)*.22+.3,()=>{trait([ep,coude],3.8,look.veste);trait([coude,main],3.1,look.manches);disque(main,2,F);disque(main,1.6,look.peau)}])}
  parts.push([0,()=>{const q=[P(-6.2,penche,31+bob),P(6.2,penche,31+bob),P(4.2,0,18.5+bob),P(-4.2,0,18.5+bob)];
    const forme=()=>{c.beginPath();q.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.closePath()};
    c.lineJoin='round';for(const[w,col]of[[6.4+Math.abs(sa)*3.6,F],[5+Math.abs(sa)*3.6,look.veste]]){forme();c.lineWidth=w;c.strokeStyle=col;c.stroke()}c.fillStyle=look.veste;forme();c.fill();
    /* rayures et lumière, sans déborder du torse */
    const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),g0=Math.min(...xs)-Math.abs(sa)*1.8-1.6,d0=Math.max(...xs)+Math.abs(sa)*1.8+1.6;c.save();c.beginPath();c.roundRect(g0,Math.min(...ys)-.5,d0-g0,Math.max(...ys)-Math.min(...ys)+1,3.5);c.clip();if(look.raye){c.strokeStyle='rgba(250,244,232,.92)';c.lineWidth=1.3;for(let h=29;h>19;h-=3.1){const a=P(-6.4,penche*.7,h+bob),b=P(6.4,penche*.7,h+bob);c.beginPath();c.moveTo(Math.min(a[0],b[0])-2,-h-bob);c.lineTo(Math.max(a[0],b[0])+2,-h-bob);c.stroke()}}
    c.fillStyle='rgba(255,240,200,.18)';c.fillRect(g0,-36-bob,(d0-g0)*.3,22);c.fillStyle='rgba(40,10,50,.2)';c.fillRect(d0-(d0-g0)*.3,-36-bob,(d0-g0)*.3,22);c.restore();
    trait([P(-3.6,0,18.4+bob),P(3.6,0,18.4+bob)],2,look.bas)}]);
  parts.push([9,()=>{const tete=P(0,penche*1.3,39.4+bob),[hx,hy]=tete,R=6.3;
    trait([P(0,penche,32+bob),P(0,penche*1.2,35+bob)],3.4,look.peau);
    disque(tete,R+.7,F);disque(tete,R,look.cheveux);
    c.save();c.beginPath();c.arc(hx,hy,R,0,7);c.clip();
    if(ca>-.45){const fx=hx+sa*3.4,fy=hy+1.5+(1-ca)*.3,rx=3.2+Math.max(0,ca)*2.1;c.fillStyle=look.peau;c.beginPath();c.ellipse(fx,fy,rx,5,0,0,7);c.fill()}
    c.fillStyle='rgba(255,240,210,.2)';c.beginPath();c.ellipse(hx-2.4,hy-3,3,2,-.6,0,7);c.fill();c.restore();
    for(const k of[-1,1]){const oe=P(k*2.3,penche*1.3+5.4,39+bob);if(oe[2]>2.2){c.fillStyle=F;c.beginPath();c.ellipse(oe[0],hy+.7,.85,1.15,0,0,7);c.fill()}}
    if(Math.abs(sa)>.35){const or=P(sa>0?-6:6,penche*1.3-.5,39+bob);if(or[2]>0)disque([or[0],hy+.8],1.5,look.peau)}
    if(look.chapeau){const col=look.chapeau;c.fillStyle=F;c.beginPath();c.arc(hx,hy-1.6,R+.9,Math.PI*1.0,Math.PI*2.0);c.fill();c.fillStyle=col;c.beginPath();c.arc(hx,hy-1.8,R+.2,Math.PI*1.02,Math.PI*1.98);c.fill();
      if(ca>-.6){c.fillStyle=mel(col,'#000000',.22);c.beginPath();c.ellipse(hx+sa*5.4,hy-2.2+Math.max(0,ca)*.6,3.4+Math.abs(ca)*2.4,1.9,0,0,7);c.fill()}
      c.fillStyle='rgba(255,245,220,.28)';c.beginPath();c.ellipse(hx-2,hy-6,2.6,1.4,-.4,0,7);c.fill()}
    else{c.fillStyle=look.cheveux;c.beginPath();c.arc(hx,hy-1,R+.3,Math.PI*1.05,Math.PI*1.95);c.quadraticCurveTo(hx+sa*3,hy-4.6,hx-R,hy-2.6);c.fill()}}]);
  c.save();c.translate(x,y);c.scale(e,e);
  c.fillStyle='rgba(50,22,66,.3)';c.beginPath();c.ellipse(3,.5,10-bob*.6,4.2-bob*.25,0,0,7);c.fill();
  parts.sort((a,b)=>a[0]-b[0]).forEach(p=>p[1]());c.restore()}
return{dessiner}})();
