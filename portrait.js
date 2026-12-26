/* Portrait détaillé et vivant du perso (création). Peint une fois par calques, puis animé. */
(function(){
const P=d=>new Path2D(d),L=1080,HT=1350;let g,S=1,sd=7;
const R=()=>(sd=(sd*16807)%2147483647)/2147483647,al=(a,b)=>a+(b-a)*R();
const F=(p,s)=>{g.fillStyle=s;g.fill(typeof p=='string'?P(p):p)};
const T=(d,s,w)=>{g.strokeStyle=s;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.stroke(typeof d=='string'?P(d):d)};
const clip=(p,f)=>{g.save();g.clip(typeof p=='string'?P(p):p);f();g.restore()};
const B=(n,f)=>{g.save();g.filter=`blur(${Math.max(.3,n*S)}px)`;f();g.restore()};
const O=(x,y,rx,ry,col,a,rot=0)=>{g.save();g.translate(x,y);g.rotate(rot);g.scale(rx,ry);const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(.55,`rgba(${col},${a*.55})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()};
const bz=(c,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*c[0][i]+3*u*u*t*c[1][i]+3*u*t*t*c[2][i]+t*t*t*c[3][i])};
const rvb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,k)=>{const x=rvb(a),y=rvb(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*k).toString(16).padStart(2,'0')).join('')},a_=(h,a)=>`rgba(${rvb(h)},${a})`;
function meches(a,b,n,cols,w,j=8,t0=0,t1=1){for(let i=0;i<n;i++){const k=R(),C=a.map((p,q)=>[p[0]+(b[q][0]-p[0])*k+al(-j,j),p[1]+(b[q][1]-p[1])*k+al(-j,j)]);
 const s=al(t0,t0+.25),e=al(t1-.3,t1);g.strokeStyle=cols[R()*cols.length|0];g.lineWidth=al(w*.5,w*1.4);g.lineCap='round';g.beginPath();for(let m=0;m<=14;m++){const p=bz(C,s+(e-s)*m/14);m?g.lineTo(...p):g.moveTo(...p)}g.stroke()}}
/* boucle de cheveux : ruban plein, ombré, puis fils fins */
function lock(c,w,base,clair,n){const pts=[],G=[],D=[];for(let i=0;i<=30;i++){const t=i/30,p=bz(c,t),q=bz(c,Math.min(1,t+.01)),o=bz(c,Math.max(0,t-.01)),dx=q[0]-o[0],dy=q[1]-o[1],l=Math.hypot(dx,dy)||1,e=w*Math.pow(Math.sin(Math.PI*(t*.8+.1)),.9);pts.push([p[0],p[1],-dy/l,dx/l,e]);G.push([p[0]-dy/l*e,p[1]+dx/l*e]);D.push([p[0]+dy/l*e,p[1]-dx/l*e])}
 const r=new Path2D();r.moveTo(...G[0]);G.forEach(p=>r.lineTo(...p));D.reverse().forEach(p=>r.lineTo(...p));r.closePath();
 B(8,()=>F(r,base));
 for(let i=0;i<n;i++){const k=al(-1,1),s0=al(0,8)|0,s1=al(22,36)|0,cl=R()<.3;g.strokeStyle=cl?clair:(R()<.5?'rgba(18,7,6,.6)':base);g.lineWidth=al(.7,2);g.lineCap='round';g.beginPath();for(let m=s0;m<=s1&&m<31;m++){const[x,y,nx,ny,e]=pts[m];m==s0?g.moveTo(x+nx*e*k,y+ny*e*k):g.lineTo(x+nx*e*k,y+ny*e*k)}g.stroke()}
 /* reflet satiné */
 g.save();g.clip(r);const[x,y]=bz(c,.3);O(x,y,w*1.5,w*2.6,'255,200,150',.3,Math.atan2(c[3][1]-c[0][1],c[3][0]-c[0][0])-1.57);g.restore()}
function rim(p,dx,dy,col,a,fl){const k=document.createElement('canvas');k.width=g.canvas.width;k.height=g.canvas.height;const h=k.getContext('2d');h.scale(S,S);h.fillStyle=col;h.fill(p);h.globalCompositeOperation='destination-out';h.translate(-dx,dy);h.filter=`blur(${fl*S}px)`;h.fill(p);g.save();g.clip(p);g.setTransform(1,0,0,1,0,0);g.globalAlpha=a;g.globalCompositeOperation='screen';g.drawImage(k,0,0);g.restore()}
const visageH=P('M 262 470 C 250 270 380 185 520 185 C 660 185 742 275 744 405 C 746 455 736 490 742 520 C 752 560 768 575 760 615 C 750 670 740 720 712 778 C 682 842 640 898 578 908 C 522 917 470 900 418 860 C 352 812 298 748 280 670 C 268 612 264 545 262 470 Z');
const visageF=P('M 266 470 C 256 275 385 190 520 190 C 655 190 738 280 740 405 C 742 455 732 490 738 520 C 750 565 756 585 746 625 C 732 690 705 750 668 805 C 634 855 604 886 562 892 C 516 898 470 874 420 832 C 362 782 310 722 290 655 C 274 600 268 540 266 470 Z');


/* les couleurs du perso */
function teintes(a){const Q=Perso.PALETTES,f=a.traits|0,
 p=mix(Q.peau[a.peau|0]||Q.peau[2],'#d27c58',.22),h=Q.cheveux[a.cheveux|0]||Q.cheveux[2],v=Q.veste[a.veste|0]||'#2176d9';
 return{f,p,po:mix(p,'#6e2624',.3),pc:mix(p,'#ffe4cc',.34),h,hf:mix(h,'#0a0404',.55),hm:mix(h,'#0a0404',.25),hc:mix(h,'#ffc890',.3),v,
  nb:[mix(h,'#0a0404',.35),h,mix(h,'#0a0404',.65),mix(h,'#d08a60',.22)],hl:[a_(mix(h,'#ffc488',.45),.75),a_(mix(h,'#ffdcaa',.55),.5),mix(h,'#c07040',.3)]}}
function peau(C){const q=g.createLinearGradient(260,300,760,750);q.addColorStop(0,C.po);q.addColorStop(.45,C.p);q.addColorStop(1,C.pc);return q}
const Vf=C=>C.f?visageF:visageH;
/* ---- derrière : les cheveux qui tombent, les attaches ---- */
function arriere(a,C){const c=a.coiffe|0,fond=(d)=>{F(P(d),C.hf)};
 if((c>=3&&c<=7)){const e=[0,0,0,.45,.62,.8,1,1.2][c],Y=y=>540+(y-540)*e,d=`M 500 130 C 280 130 190 290 200 500 C 210 ${Y(700)} 130 ${Y(820)} 170 ${Y(1010)} C 200 ${Y(1120)} 330 ${Y(1150)} 400 ${Y(1080)} L 640 ${Y(1060)} C 760 ${Y(1100)} 860 ${Y(1000)} 830 ${Y(880)} C 790 ${Y(760)} 810 ${Y(640)} 800 480 C 795 260 690 130 500 130 Z`;fond(d);
  clip(d,()=>{meches([[420,150],[150,300],[300,Y(700)],[150,Y(1040)]],[[500,160],[280,380],[420,Y(760)],[370,Y(1110)]],380,C.nb,2.4,10);meches([[560,150],[860,300],[720,Y(700)],[870,Y(950)]],[[520,170],[720,350],[640,Y(760)],[640,Y(1090)]],300,C.nb,2.4,10)})}
 const boule=(x,y,r)=>{F(P(`M ${x} ${y-r} a ${r} ${r} 0 1 0 1 0 Z`),C.hf);clip(P(`M ${x} ${y-r} a ${r} ${r} 0 1 0 1 0 Z`),()=>{for(let i=0;i<260;i++){const an=al(0,6.3),q=al(r*.2,r);g.strokeStyle=C.nb[R()*4|0];g.lineWidth=al(1,3);g.beginPath();g.arc(x+al(-9,9),y+al(-9,9),q,an,an+al(.6,1.8));g.stroke()}O(x+r*.3,y-r*.4,r*.8,r*.5,'255,200,150',.3)})};
 if(c===8){lock([[320,250],[80,230],[190,620],[120,900]],75,C.hm,C.hc,260);lock([[310,280],[150,330],[240,560],[220,800]],34,C.h,C.hc,90)}
 if(c===9)for(const[s,x]of[[-1,270],[1,750]]){lock([[x,330],[x+s*150,420],[x+s*40,650],[x+s*120,940]],60,C.hm,C.hc,200);F(P(`M ${x-22} 330 a 22 22 0 1 0 1 0 Z`),'#c8402e')}
 if(c===10)boule(215,640,115);
 if(c===11)boule(470,125,105);
 if(c===16){const d=new Path2D();for(let i=0;i<30;i++){const an=i/30*6.283,x=500+Math.cos(an)*330,y=400+Math.sin(an)*310;d.moveTo(x+55,y);d.arc(x,y,55,0,7)}d.moveTo(830,400);d.ellipse(500,400,330,310,0,0,7);F(d,C.hf);clip(d,()=>boucles(100,40,800,700,1500,14,C))}}
function boucles(x0,y0,w,h,n,r,C){for(let i=0;i<n;i++){const x=x0+al(0,w),y=y0+al(0,h),q=al(r*.5,r*1.3),an=al(0,6.3);g.strokeStyle=i%7===0&&x>w*.4+x0?C.hl[0]:C.nb[R()*4|0];g.lineWidth=al(2,4.5);g.lineCap='round';g.beginPath();g.arc(x,y,q,an,an+al(2.8,4.6));g.stroke()}}
/* ---- le buste et le cou ---- */
function torse(a,C){const f=C.f,pe=peau(C);let q;
 const cou=P(f?'M 372 700 C 390 850 384 950 340 1040 C 420 1150 620 1150 700 1050 C 652 980 646 900 664 770 Z':'M 318 680 C 345 840 340 940 290 1030 C 420 1160 640 1160 752 1045 C 690 975 682 880 706 750 Z');
 F(cou,pe);clip(cou,()=>{F(cou,'rgba(96,36,34,.2)');B(34,()=>F('M 250 640 L 760 720 C 690 900 620 965 540 965 C 430 950 340 850 250 760 Z','rgba(80,24,34,.55)'));B(30,()=>T('M 410 880 C 440 950 480 1000 520 1060','rgba(100,34,40,.2)',44));O(560,1010,90,70,'255,205,165',.25);B(14,()=>T('M 690 790 C 672 880 682 970 730 1040','rgba(255,205,160,.5)',20))});
 rim(cou,18,0,'#ffb070',.55,8);
 const buste=P(f?'M 40 1350 C 70 1160 170 1090 345 1030 C 400 1150 620 1160 700 1045 C 880 1095 1000 1170 1040 1350 Z':'M -20 1350 C 10 1140 130 1075 295 1018 C 370 1165 660 1170 748 1035 C 950 1085 1070 1170 1100 1350 Z');
 q=g.createLinearGradient(100,1050,1000,1250);q.addColorStop(0,mix(C.v,'#05040c',.75));q.addColorStop(.6,mix(C.v,'#0c0a18',.38));q.addColorStop(1,mix(C.v,'#ffc890',.2));F(buste,q);
 clip(buste,()=>{for(let x=0;x<1100;x+=13)T(`M ${x} 1000 Q ${x+30} 1180 ${x+10} 1350`,'rgba(0,0,0,.16)',4);for(let i=0;i<1600;i++){const x=al(0,1080),y=al(1020,1350);T(`M ${x} ${y} l 3 4`,i%2?'rgba(255,220,190,.08)':'rgba(0,0,0,.14)',2)}B(26,()=>T('M 300 1020 C 380 1180 650 1180 750 1035','rgba(0,0,0,.55)',60))});
 rim(buste,10,8,'#ff9d68',.5,6);
 const col=f?'M 345 1030 C 400 1150 620 1160 700 1045':'M 295 1018 C 370 1165 660 1170 748 1035';T(col,mix(C.v,'#0c0a18',.25),52);g.save();g.lineCap='butt';g.lineWidth=48;g.setLineDash([4,8]);g.strokeStyle='rgba(0,0,0,.3)';g.stroke(P(col));g.lineDashOffset=5;g.strokeStyle='rgba(255,215,180,.12)';g.stroke(P(col));g.restore()}
/* ---- le visage (sans yeux, bouche ni sourcils) ---- */
function figure(a,C){const f=C.f,V=Vf(C),peau_=peau(C);
 {const peau=peau_;
 const or=P('M 292 530 C 250 470 196 505 214 582 C 224 645 262 712 306 696 C 318 660 320 580 292 530 Z');F(or,peau);clip(or,()=>{F(or,'rgba(120,40,40,.3)');B(7,()=>T('M 284 545 C 240 515 222 565 244 620 C 256 645 282 640 280 668','rgba(100,30,32,.8)',15));B(4,()=>T('M 280 524 C 230 490 204 540 224 600','rgba(255,205,170,.5)',10))});
 F(V,peau);clip(V,()=>{
  B(46,()=>{F('M 220 150 C 320 330 290 560 345 720 C 390 830 470 900 560 960 L 200 950 Z','rgba(104,36,38,.55)')});
  O(565,300,190,120,'255,220,186',.55);O(690,610,85,70,'255,208,172',.55,-.4);O(390,620,100,80,'232,120,96',.28);O(680,640,75,60,'232,104,90',.3);
  O(425,515,125,75,'112,44,40',.5);O(655,515,95,66,'118,46,40',.42);
  O(330,720,110,150,'98,34,40',.35,-.5);
  if(!f){O(395,700,150,50,'96,36,34',.34,.65)}
  O(572,905,110,40,'255,205,165',.35);O(560,835,70,34,'255,212,176',.45);O(562,808,70,18,'110,40,42',.4);
  B(20,()=>T('M 740 250 C 732 400 728 480 742 530 C 770 590 750 660 720 750','rgba(255,196,140,.75)',24));
 });
 rim(V,16,4,'#ffb070',.85,6);
 /* grain de peau */
 clip(V,()=>{for(let i=0;i<5200;i++){const x=al(250,765),y=al(230,900);g.fillStyle=i%3?'rgba(120,50,40,.07)':'rgba(255,230,205,.09)';g.beginPath();g.arc(x,y,al(.7,2),0,7);g.fill()}});
 /* nez */
 B(13,()=>{F('M 532 505 C 548 560 542 610 520 660 C 508 690 530 712 560 704 C 575 640 560 560 556 505 Z','rgba(124,48,42,.42)');F('M 540 700 C 580 735 640 728 668 690 C 640 712 590 718 540 700 Z','rgba(100,32,36,.6)')});
 B(9,()=>T('M 590 505 C 592 560 606 610 622 648','rgba(255,222,190,.8)',17));O(622,662,30,26,'255,218,188',.85);
 B(4,()=>{T('M 542 654 C 512 664 510 702 544 710','rgba(132,52,46,.45)',6);T('M 652 654 C 672 666 674 690 656 700','rgba(132,52,46,.35)',5)});
 B(2,()=>{
 F('M 550 702 C 562 690 584 694 588 706 C 576 712 560 712 550 702 Z','rgba(90,28,30,.6)');F('M 626 706 C 634 694 650 692 658 698 C 652 708 638 712 626 706 Z','rgba(90,28,30,.55)');
 });
 B(3,()=>T('M 550 706 C 575 718 592 730 610 726 C 624 724 632 714 650 710','rgba(140,56,48,.35)',5));

 }
 if(a.boucle){O(246,706,30,30,'255,200,120',.4);g.strokeStyle='#f2c46a';g.lineWidth=7;g.beginPath();g.ellipse(250,712,15,23,0,0,7);g.stroke()}}
/* ---- la barbe ---- */
function barbe(a,C){const b=a.barbe|0;if(!b)return;const dy=C.f?-12:0;g.save();g.translate(0,dy);
 const poil=[mix(C.h,'#0a0404',.4),C.h,mix(C.h,'#0a0404',.6),a_(mix(C.h,'#d09870',.35),.7)];
 const trou=P('M 478 752 C 520 732 640 732 690 758 C 668 830 620 838 570 836 C 522 834 488 800 478 752 Z');
 const touffe=(z,x0,y0,x1,y1,n,L0,L1,fond)=>{clip(z,()=>{B(16,()=>F(z,a_(C.hf,fond)));g.save();const h=P('M-200 0H1300V1500H-200Z');h.addPath(trou);g.clip(h,'evenodd');for(let i=0;i<n;i++){const x=al(x0,x1),y=al(y0,y1),dx=(x-540)*.035,l=al(L0,L1);T(`M ${x} ${y} q ${dx*.3} ${l*.5} ${dx+al(-3,3)} ${l}`,poil[R()*4|0],al(.9,2))}g.restore()})};
 const zone=e=>P(`M 280 600 C 300 690 370 752 440 742 C 486 738 520 724 566 726 C 612 724 650 740 690 746 C 725 740 740 700 752 660 C 742 770 ${690+e*.2} ${872+e} 610 ${912+e} C 540 ${935+e} 470 ${915+e} 400 ${858+e*.6} C 320 795 285 720 280 600 Z`);
 if(b===1||b===2){const z=zone(0);clip(z,()=>{B(14,()=>F(z,a_(C.hf,b===1?.2:.38)));g.save();const h=P('M0 0H1080V1350H0Z');h.addPath(trou);g.clip(h,'evenodd');for(let i=0;i<(b===1?1800:3600);i++){const x=al(280,750),y=al(640,925);T(`M ${x} ${y} l ${al(-2,2)} ${al(2,b===1?5:8)}`,a_(C.hf,b===1?.55:.75),1.5)}g.restore()})}
 else if(b===3)touffe(zone(0),275,600,755,930,4200,6,17,.5);
 else if(b===4||b===5||b===11){const e=b===4?55:b===5?170:290,z=zone(e),n=4600+e*14;touffe(z,270,600,760,930+e,n,10,b===4?24:42,.85);
  if(e>100){clip(z,()=>{for(const[x,w]of[[420,34],[500,44],[590,44],[660,34]])lock([[x,800],[x-25,860+e*.35],[x+30,880+e*.7],[560+(x-560)*.4,930+e]],w,C.hm,C.hc,60)})}}
 else if(b===6)touffe(P('M 470 756 C 460 800 470 880 520 920 C 560 945 610 935 650 900 C 690 850 690 790 678 756 C 660 830 620 850 575 848 C 525 846 495 815 470 756 Z'),460,750,695,945,1500,6,18,.6);
 else if(b===8)touffe(P('M 280 600 C 300 780 420 885 560 892 C 680 885 735 780 752 660 C 748 790 690 900 570 930 C 420 930 300 800 280 600 Z'),280,600,755,935,2200,6,15,.7);
 else if(b===9)touffe(P('M 270 450 L 326 455 C 318 600 340 700 430 755 L 420 800 C 310 750 265 620 270 450 Z'),265,450,430,800,1100,6,16,.8);
 else if(b===10)touffe(P('M 545 835 C 570 828 600 828 615 836 C 605 870 590 892 578 895 C 565 880 552 862 545 835 Z'),545,830,615,890,420,5,16,.9);
 if([3,4,5,6,7,11].includes(b)){const big=b===7,cs=['#000000',C.h,mix(C.h,'#d09870',.3)].map((c,i)=>i?c:C.hf);
  B(8,()=>F('M 482 752 C 520 722 552 716 572 728 C 596 716 635 722 672 754 C 630 744 605 740 575 746 C 545 740 515 744 482 752 Z',a_(C.hf,.6)));
  meches([[572,728],[540,716],[500,736],[big?420:468,big?740:772]],[[572,746],[546,744],[512,752],[big?440:478,big?762:784]],big?260:150,cs,1.8,3);
  meches([[578,728],[610,716],[650,734],[big?730:686,big?736:770]],[[578,746],[606,744],[644,750],[big?712:676,big?760:780]],big?240:130,cs,1.8,3)}
 g.restore()}
/* ---- les cheveux de devant ---- */
function devant(a,C){const c=a.coiffe|0,nb=C.nb,hl=C.hl;
 if(c===20){O(560,250,130,60,'255,235,210',.45,-.15);return}
 const crane=P('M 268 530 C 240 360 290 195 520 188 C 690 182 750 280 744 450 C 725 340 660 270 520 268 C 420 270 345 330 320 520 Z');
 const court=P('M 262 560 C 205 440 205 280 285 190 C 340 115 440 90 530 105 C 640 80 760 130 778 250 C 792 320 775 400 748 455 C 742 390 732 340 690 310 C 640 290 590 318 520 312 C 440 306 390 330 350 370 C 315 410 320 470 318 520 C 302 505 282 520 290 575 Z');
 const plaque=P('M 264 540 C 225 390 270 200 520 176 C 700 168 775 280 748 450 C 730 340 650 268 520 262 C 420 262 340 330 318 530 C 300 515 282 520 264 540 Z');
 const rase=(z,n,f)=>{clip(z,()=>{B(12,()=>F(z,a_(C.hf,f)));for(let i=0;i<n;i++){const x=al(220,780),y=al(130,560);T(`M ${x} ${y} l ${al(-3,3)} ${al(-6,-2)}`,a_(i%5?C.hf:C.h,.8),1.6)}})};
 const favoris=()=>{if(C.f)return;B(8,()=>F('M 280 440 L 322 455 C 312 520 312 590 326 640 L 286 640 C 274 570 272 500 280 440 Z',a_(C.hf,.55)));for(let i=0;i<600;i++){const y=al(420,640),x=al(284,326)+(y-440)*.04;T(`M ${x} ${y} l ${al(-3,2)} ${al(7,14)}`,a_(C.hf,Math.max(0,.75-(y-440)/520)),1.5)}};
 const masse=z=>{B(16,()=>T('M 330 470 C 335 390 420 325 520 328 C 610 335 670 300 720 340','rgba(90,30,30,.4)',34));F(z,C.hf)};
 const flux=()=>{meches([[300,560],[240,400],[250,260],[330,170]],[[345,520],[320,400],[330,320],[420,260]],360,nb,1.8,6);meches([[400,330],[360,160],[560,60],[770,190]],[[470,330],[500,230],[640,190],[760,330]],620,nb,2.2,10);meches([[420,290],[400,150],[570,90],[740,180]],[[480,300],[520,200],[640,170],[740,260]],170,hl,1.6,8,.15,.9)};
 if(c===0){masse(court);clip(court,flux);for(let i=0;i<220;i++){const p=bz([[290,200],[380,70],[640,60],[760,200]],R());T(`M ${p[0]} ${p[1]+al(8,26)} q ${al(14,34)} ${al(-30,-10)} ${al(44,74)} ${al(-22,4)}`,R()<.3?C.hl[0]:C.hf,al(.8,1.8))}meches([[430,315],[420,150],[600,85],[775,215]],[[520,305],[560,200],[690,180],[752,300]],140,[C.hm,C.h,C.hc],1.5,12);favoris()}
 else if(c===1){rase(crane,4200,.45);favoris()}
 else if(c===2||c===19){rase(crane,3200,.32);favoris();
  if(c===2){const t=P('M 345 300 C 330 190 440 115 560 125 C 680 105 770 170 765 290 C 700 250 600 290 520 270 C 450 265 390 270 345 300 Z');F(t,C.hf);clip(t,flux);meches([[350,280],[400,130],[640,100],[775,230]],[[450,270],[520,190],[660,170],[750,280]],220,[C.hm,C.h,C.hc],1.6,10)}
  else for(let i=0;i<9;i++){const x=360+i*46,y=250-Math.sin(i/8*3.1)*60;lock([[x,y+60],[x-20,y-20],[x+10,y-90],[x+40,y-150+Math.abs(i-4)*16]],34,C.hm,C.hc,50)}}
 else if(c===18){masse(court);clip(court,flux);const t=P('M 340 320 C 300 150 450 60 600 40 C 760 30 830 160 770 300 C 720 210 640 230 560 290 C 480 320 400 300 340 320 Z');F(t,C.hf);clip(t,()=>{meches([[360,320],[300,100],[640,-20],[800,170]],[[470,320],[480,170],[660,110],[780,270]],520,nb,2.2,8);meches([[390,300],[360,120],[620,30],[780,160]],[[450,300],[470,180],[650,100],[770,250]],200,hl,1.8,6)});favoris()}
 else if(c===21){masse(court);clip(court,flux);for(let i=0;i<26;i++){const an=3.3+i*.11+al(-.05,.05),x=510+Math.cos(an)*180,y=330+Math.sin(an)*150,x2=510+Math.cos(an)*al(300,370),y2=330+Math.sin(an)*al(230,300);lock([[x,y],[x+al(-30,30),y-al(30,70)],[x2+al(-40,40),y2],[x2,y2+al(-10,30)]],al(20,34),R()<.5?C.hm:C.h,C.hc,26)}favoris()}
 else if(c===14){masse(court);clip(court,flux);for(let i=0;i<22;i++){const x=300+i*21,y=250-Math.sin(i/21*3.1)*110,s=i%2?30:-30;lock([[x,y],[x+60+s,y+10],[x-20-s,y+90],[x+40,y+al(100,i<6?330:150)]],24,i%3?C.hm:C.h,C.hc,40)}}
 else if(c===15){masse(court);const z=new Path2D();for(const[x,y,r]of[[290,460,60],[270,370,75],[300,270,85],[380,190,90],[480,150,95],[590,150,90],[690,200,85],[745,290,70],[750,370,50],[370,300,70],[480,250,80],[590,245,70],[680,270,60]]){z.moveTo(x+r,y);z.arc(x,y,r,0,7)}F(z,C.hf);clip(z,()=>boucles(200,50,650,480,620,24,C));for(let i=0;i<70;i++){const an=2.9+i*.052,x=515+Math.cos(an)*al(250,285),y=330+Math.sin(an)*al(210,245);boucles(x-10,y-10,20,20,1,18,C)}}
 else if(c===16){const z=new Path2D();for(const[x,y,r]of[[290,500,55],[270,400,80],[295,300,95],[370,215,100],[470,175,105],[590,175,100],[690,220,95],[755,310,70],[760,390,40],[390,290,60],[500,255,70],[610,255,65],[700,290,55]]){z.moveTo(x+r,y);z.arc(x,y,r,0,7)}F(z,C.hf);clip(z,()=>boucles(180,60,660,520,900,15,C))}
 else if(c===17){masse(court);clip(court,flux);for(let i=0;i<20;i++){const s=i<10?-1:1,k=(i%10)/10,x=520+s*k*60,y=160+k*30;lock([[x,y],[520+s*(200+k*120),130+k*90],[520+s*(300+al(-30,30)),330+k*200],[520+s*(250+al(-40,70)),al(620,900)-k*120]],19,i%2?C.hm:C.h,C.hc,26)}}
 else if(c>=8&&c<=13){F(plaque,C.hf);clip(plaque,()=>{meches([[300,520],[240,330],[300,240],[300,180]],[[420,270],[330,200],[260,330],[240,450]],300,nb,1.8,5);meches([[380,280],[420,190],[330,170],[240,300]],[[640,270],[560,170],[420,150],[260,260]],420,nb,1.8,5);meches([[600,265],[560,190],[440,170],[300,220]],[[740,420],[730,240],[560,150],[400,160]],360,nb,1.8,5);O(540,220,200,50,'255,200,150',.28,-.1)});favoris();
  const natte=(x,y,n,dx,r)=>{for(let i=0;i<n;i++){const k=i/n,px=x+dx*k,py=y+i*r*1.15,w=r*(1-k*.4);for(const s of[-1,1]){const p=new Path2D();p.ellipse(px+s*w*.38,py,w*.68,w,s*.6,0,7);F(p,s<0?C.hm:C.h);clip(p,()=>meches([[px+s*w,py-w],[px+s*w*.4,py-w*.3],[px,py],[px-s*w*.3,py+w]],[[px+s*w*.2,py-w],[px,py-w*.3],[px-s*w*.3,py+w*.3],[px-s*w*.6,py+w]],24,[C.hf,C.hc,C.h],1.5,4))}}F(P(`M ${x+dx-18} ${y+n*r*1.15-18} h 36 v 24 h -36 Z`),'#c8402e')};
  if(c===12)natte(268,600,10,110,40);if(c===13){natte(268,600,10,70,36);natte(760,580,9,-10,34)}}
 else{const calotte=P('M 552 182 C 430 140 290 200 248 340 C 225 430 245 520 232 600 C 300 540 300 450 345 390 C 400 320 490 270 556 196 C 610 270 700 320 735 420 C 750 480 735 540 775 600 C 790 500 800 420 780 340 C 745 210 660 150 552 182 Z');
  B(20,()=>T('M 300 500 C 330 370 450 300 550 210 C 640 310 720 360 735 480','rgba(90,30,30,.45)',30));
  F(calotte,C.hf);clip(calotte,()=>{meches([[556,170],[330,160],[240,330],[240,620]],[[556,200],[460,310],[320,400],[300,620]],520,nb,1.8,5);meches([[556,170],[730,150],[810,330],[785,620]],[[556,200],[650,310],[750,400],[730,620]],420,nb,1.8,5);meches([[550,180],[380,190],[280,330],[250,560]],[[545,200],[430,300],[330,380],[290,520]],130,hl,1.6,5,.1,.85);meches([[570,180],[710,190],[780,330],[780,520]],[[570,200],[660,290],[740,380],[750,500]],110,hl,1.6,5,.1,.85)});
  const e=[0,0,0,.45,.62,.8,1,1.2][c]||1,Y=y=>y<430?y:430+(y-430)*e;
  const M=[[[[540,190],[330,200],[330,420],[255,540]],34],[[[520,200],[290,260],[300,520],[235,700]],44],[[[260,420],[200,620],[330,720],[230,900]],52],[[[300,560],[260,720],[390,820],[270,1040]],58],[[[250,640],[150,780],[270,920],[180,1060]],40],[[[330,700],[340,840],[420,900],[350,1100]],36],
   [[[575,192],[760,220],[730,420],[790,570]],34],[[[590,200],[790,280],[720,520],[800,720]],40],[[[780,450],[830,620],[720,740],[830,900]],50],[[[735,430],[760,620],[690,760],[760,950]],36],[[[740,620],[690,760],[840,860],[750,1090]],52],[[[800,640],[880,780],[780,900],[870,1010]],32]]
   .map(([k,w])=>[k.map(([x,y])=>[x,Y(y)]),w]).filter(([k])=>e>.7||k[0][1]<600);
  for(const[k,w]of M)lock(k,w,C.hm,a_(C.hc,.85),130);
  for(const[k,w]of M.filter((x,i)=>[1,2,7,8].includes(i)))lock(k.map((p,i)=>[p[0]+al(-14,14),p[1]+i*4]),w*.34,C.h,a_(mix(C.hc,'#ffe0b0',.35),.9),40)}}
/* ---- sourcils ---- */
function sourcils(a,C){const f=C.f,c=mix(C.h,'#0c0605',.45),c2=mix(C.h,'#c08060',.25);
 B(7,()=>{T(f?'M 345 472 Q 420 430 500 458':'M 340 478 Q 420 438 508 475',a_(c,f?.4:.55),f?11:18);T(f?'M 618 456 Q 665 426 722 456':'M 614 472 Q 665 436 724 468',a_(c,f?.4:.55),f?9:15)});
 const sc=(k,ep,n)=>{for(let i=0;i<n;i++){const t=R(),p=bz(k,t),e=ep*(1-t*.65),x=p[0]+al(-4,4),y=p[1]+al(-e,e);T(`M ${x} ${y} q ${al(9,15)} ${al(-9,-2)} ${al(20,30)} ${t<.55?al(-10,-2):al(0,10)}`,R()<.25?a_(c2,.75):a_(c,.85),al(1.2,2.4))}};
 if(f){sc([[338,476],[390,438],[450,438],[505,462]],6,170);sc([[612,458],[650,434],[695,436],[726,460]],5,120)}else{sc([[332,482],[385,452],[450,455],[515,478]],17,430);sc([[608,474],[648,450],[695,450],[730,470]],15,300)}}
/* ---- les yeux : l'iris est peint une fois, le reste bouge ---- */
const YEUX=['#7a4620','#4a2a14','#8a6a24','#5a7a34','#3a72a8','#6a7a88'];
function iris(col){const k=document.createElement('canvas');k.width=k.height=128;const h=g;g=k.getContext('2d');g.translate(64,64);const r=60;
 const q=g.createRadialGradient(0,r*.35,2,0,0,r);q.addColorStop(0,mix(col,'#ffd890',.5));q.addColorStop(.55,col);q.addColorStop(1,mix(col,'#050202',.7));g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,7);g.fill();
 for(let i=0;i<110;i++){const x=al(0,6.29);T(`M ${Math.cos(x)*r*.42} ${Math.sin(x)*r*.42} L ${Math.cos(x)*r*.86} ${Math.sin(x)*r*.86}`,i%2?'rgba(255,225,160,.3)':'rgba(20,10,5,.35)',2)}
 g.fillStyle='#0d0504';g.beginPath();g.arc(0,0,r*.4,0,7);g.fill();O(0,r*.55,r*.7,r*.4,'255,225,160',.55);g=h;return k}
function oeil(ir,C,x,y,w,h,loin,k,gx,gy){const f=C.f;
 const h1=[[x-w,y+6],[x-w*.62,y-h*.95],[x+w*.3,y-h*1.25],[x+w,y-4]],bas=[[x-w,y+6],[x-w*.45,y+h*.92],[x+w*.52,y+h*.82],[x+w,y-4]];
 const haut=h1.map((p,i)=>[p[0],p[1]+(bas[i][1]-p[1])*k]);
 const c=(p,m)=>{if(m)p.moveTo(...m[0]);return p},courbe=(p,q)=>p.bezierCurveTo(...q[1],...q[2],...q[3]),inv=q=>[q[3],q[2],q[1],q[0]];
 O(x,y-h*1.4,w*1.15,h*.9,'130,54,46',.4);
 const s=new Path2D();s.moveTo(...h1[0]);courbe(s,h1);courbe(s,inv(bas));
 g.fillStyle=mix(C.p,'#a04838',.12);g.fill(s);
 const o=new Path2D();o.moveTo(...haut[0]);courbe(o,haut);courbe(o,inv(bas));
 g.save();g.clip(o);g.fillStyle='#f6ede8';g.fill(o);O(x-w,y,w*.8,h,'150,80,80',.55);O(x+w,y,w*.6,h,'150,80,80',.45);
 const ix=x+w*(loin?.1:.14)+gx,iy=y-3+gy,r=h*1.02;g.drawImage(ir,ix-r*(loin?.9:.98),iy-r*1.02,r*(loin?1.8:1.96),r*2.04);
 g.beginPath();g.moveTo(...haut[0]);courbe(g,haut);g.lineWidth=h*.5;g.strokeStyle='rgba(50,14,18,.3)';g.stroke();g.lineWidth=h*.24;g.stroke();
 g.fillStyle='rgba(255,252,245,.97)';g.beginPath();g.arc(ix+r*.34,iy-r*.3,r*.17,0,7);g.fill();g.fillStyle='rgba(255,230,205,.6)';g.beginPath();g.arc(ix-r*.38,iy+r*.4,r*.09,0,7);g.fill();g.restore();
 g.lineCap='round';g.strokeStyle='#23100e';g.lineWidth=f?9:6.5;g.beginPath();g.moveTo(...haut[0]);courbe(g,haut);g.stroke();
 g.strokeStyle='rgba(30,12,10,.85)';g.lineWidth=f?2.1:1.7;const n=f?30:20;for(let i=0;i<n;i++){const t=.08+.92*i/n,p=bz(haut,t),l=(f?16:8)*(.55+t*.6)*(1+.3*Math.sin(i*7)),d=(t-.4)*1.5;g.beginPath();g.moveTo(...p);g.quadraticCurveTo(p[0]+l*d*.35,p[1]-l*.75*(1-k*1.6),p[0]+l*d,p[1]-l*.7*(1-k*1.6));g.stroke()}
 g.strokeStyle='rgba(118,46,40,.5)';g.lineWidth=3.5;g.beginPath();g.moveTo(x-w*.92,y-h*.62);g.bezierCurveTo(x-w*.45,y-h*1.72,x+w*.45,y-h*1.85,x+w*.98,y-h*.7);g.stroke();
 T(`M ${x-w*.85} ${y+13} C ${x-w*.4} ${y+h*1.02} ${x+w*.5} ${y+h*.92} ${x+w*.95} ${y+2}`,'rgba(255,208,184,.6)',4);
 T(`M ${x-w*.7} ${y+h*.64} C ${x-w*.2} ${y+h*.98} ${x+w*.4} ${y+h*.86} ${x+w*.88} ${y+h*.25}`,'rgba(70,24,22,.45)',2.6)}
/* ---- la bouche : s = sourire de 0 à 1 ---- */
function bouche(C,s){const f=C.f,y=v=>v,xa=(f?478:468)-s*12,xb=(f?668:678)+s*12,ya=768-s*20,yb=758-s*18;
 const lh=mix(C.p,f?'#8a1c38':'#7a2428',f?.68:.5),lb=mix(C.p,f?'#c03a56':'#a03c3c',f?.62:.45),o=s*s*20;
 if(o>3){const d=`M ${xa+8} ${ya+2} C 525 772 620 772 ${xb-8} ${yb+2} C 645 ${782+o} 505 ${786+o} ${xa+8} ${ya+2} Z`;F(d,'#4a1418');clip(d,()=>{F(`M ${xa} ${ya-10} L ${xb} ${yb-10} L ${xb} ${776+o*.3} C 620 ${786+o*.3} 520 ${788+o*.3} ${xa} ${778} Z`,'#f4e9e2');O(575,778,110,9,'120,60,60',.35);for(const x of[522,548,575,603,628])T(`M ${x} 770 l 0 ${10+o*.3}`,'rgba(150,110,100,.3)',1.4)})}
 const hau=`M ${xa} ${ya} C 512 ${752-s*6} 540 ${f?730:740} 562 ${f?742:752} C 570 ${f?746:756} 580 ${f?746:756} 590 ${f?740:750} C 612 ${f?730:742} 634 ${752-s*6} ${xb} ${yb} C 645 771 606 774 576 775 C 540 777 508 ${776-s*3} ${xa} ${ya} Z`;
 F(hau,lh);const bas=`M ${xa+7} ${ya+2} C 525 ${776+o} 620 ${776+o} ${xb-7} ${yb+3} C 640 ${808+o*.9} 606 ${f?822:812} 572 ${(f?822:812)+o*.7} C 536 ${(f?820:808)+o*.8} 508 ${800+o*.6} ${xa+7} ${ya+2} Z`;
 F(bas,lb);clip(bas,()=>{O(586,(f?798:792)+o*.7,56,17,'255,215,200',.6);O(500,778+o*.4,40,30,'90,20,30',.4);for(let i=0;i<14;i++){const x=494+i*12;T(`M ${x} ${770+o*.6} q 2 22 ${(x-575)*-.04} 48`,'rgba(110,25,35,.2)',1.6)}});
 T(`M ${xa} ${ya} C 515 ${776-s*2} 545 768 574 773 C 605 ${778} 640 770 ${xb} ${yb}`,'#4e1a20',o>3?2.5:4);
 T(`M ${xa-3} ${ya-9*s-3} q -5 8 1 ${14+s*6} M ${xb+3} ${yb-9*s-3} q 5 8 -1 ${14+s*6}`,'rgba(110,40,36,'+(.12+s*.3)+')',3);
 T('M 534 741 Q 562 733 572 746 Q 588 733 606 742','rgba(255,215,185,.4)',3.5);O(576,842+o*.8,66,16,'100,34,38',.45)}
/* ---- l'assemblage et la vie ---- */
window.Portrait=function(){
 const calques={};let C=null,A=null,ir=null,cleIr='',s0=1;
 const couche=(nom,cle,fn)=>{let c=calques[nom];if(c&&c.cle===cle)return;const k=c?c.k:document.createElement('canvas');const w=Math.ceil(L*s0),h=Math.ceil(HT*s0);if(k.width!==w||k.height!==h){k.width=w;k.height=h}
  g=k.getContext('2d');S=s0;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h);g.scale(s0,s0);sd=nom.length*97+13;fn(A,C);calques[nom]={k,cle}};
 return{
  regler(a,ech){A=a;C=teintes(a);s0=ech;const b=[s0,C.f,a.cheveux|0].join(),p=[s0,C.f,a.peau|0].join();
   couche('arriere',b+','+(a.coiffe|0),arriere);couche('torse',p+','+(a.veste|0),torse);couche('figure',p+','+(a.boucle|0),figure);
   couche('barbe',b+','+(a.barbe|0),barbe);couche('devant',b+','+(a.coiffe|0),devant);couche('sourcils',b,sourcils);
   const y=(a.yeux|0)%YEUX.length;if(cleIr!==y+''){cleIr=y+'';g=null;const k=document.createElement('canvas');g=k.getContext('2d');sd=55;ir=iris(YEUX[y])}},
  /* x,y : coin du portrait à l'écran ; e : pixels d'écran par unité ; v : {t,cligne,gx,gy,sourire,hausse} */
  dessiner(c,x,y,e,v){if(!C)return;const t=v.t,souffle=Math.sin(t*1.7),img=(n)=>c.drawImage(calques[n].k,0,0,L,HT);
   const tete=(dy,rot)=>{c.translate(540,880);c.rotate(rot);c.translate(-540,-880+dy)};
   c.save();c.translate(x,y);c.scale(e,e);
   const dy=souffle*3.2-v.sourire*3,rot=Math.sin(t*.63)*.011+Math.sin(t*1.31)*.004+v.gx*.0006;
   c.save();tete(dy*.7,rot*.8+Math.sin(t*1.1)*.004);img('arriere');c.restore();
   c.save();c.translate(540,1350);c.scale(1+souffle*.0025,1+souffle*.004);c.translate(-540,-1350);img('torse');c.restore();
   c.save();tete(dy,rot);img('figure');g=c;
   const h=C.f?34:27,h0=C.f?33:26;oeil(ir,C,428,530,C.f?68:61,h,false,v.cligne,v.gx,v.gy);oeil(ir,C,668,526,C.f?49:44,h0,true,v.cligne,v.gx*.85,v.gy);
   c.save();c.translate(0,-v.hausse*11);img('sourcils');c.restore();
   bouche(C,v.sourire);img('barbe');
   c.translate(540,190);c.rotate(Math.sin(t*1.45)*.0045);c.translate(-540,-190);img('devant');c.restore();
   c.restore()}
 };
};
})();
