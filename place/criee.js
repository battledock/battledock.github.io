/* une place de la ville : ne touche qu'à elle */
(()=>{
const{SOL,mel,R,S,E,G,H,al,F,K,lum,pierre,corniche,arche,lanterne,lointain,bords,enseigne}=Place;
Place.lieux.criee={nom:'LA CRIÉE',porte:[60,300,332,524],
decor(){lointain(4);bords();
 /* LA CRIÉE */
 pierre(58,330,274,SOL-330,'#a87e66',11);
 /* toit et fronton */
 F('M 52 330 L 74 300 L 316 300 L 338 330 Z',G(300,330,['#8a4238','#48222a']));for(let x=60;x<332;x+=6.5)K(`M ${x} 329 L ${x+(195-x)*.1} 302`,'rgba(20,4,8,.4)',1.2);
 F('M 126 332 L 126 290 L 195 246 L 264 290 L 264 332 Z',G(246,332,['#c49a7c','#8a6460']));K('M 118 294 L 195 244 L 272 294','#e8cca8',6);K('M 122 299 L 195 252 L 268 299','#7a5650',2);E(195,240,4,4,'#e8cca8');K('M 195 236 L 195 210','#e8cca8',1.6);F('M 196 212 L 218 217 L 196 224 Z','#eaa764');
 E(195,292,21,21,'#e8cca8');E(195,292,17.5,17.5,'#fff2d8');lum(195,292,40,'rgba(255,220,160,.5)');for(let i=0;i<12;i++){const a=i*Math.PI/6;K(`M ${195+Math.cos(a)*13.5} ${292+Math.sin(a)*13.5} L ${195+Math.cos(a)*16} ${292+Math.sin(a)*16}`,'#2a1a20',1.2)}
 corniche(58,330,274);
 R(108,346,174,30,'#141020');S(111,349,168,24,1,'#c89a64',1);Place.g.font='700 17px Oswald';Place.g.letterSpacing='9px';Place.g.textAlign='center';Place.g.fillStyle='#ffe0b0';Place.g.fillText('LA CRIÉE',200,367);Place.g.letterSpacing='0px';
 for(const x of[82,308]){E(x,361,11,11,'#e8cca8');E(x,361,7.5,7.5,'#1c2438');K(`M ${x} 355 L ${x} 367 M ${x-4} 358 L ${x+4} 358 M ${x-6} 363 Q ${x} 370 ${x+6} 363`,'#eaa764',1.2)}
 corniche(58,384,274);
 arche(195,398,82,SOL);arche(103,416,58,SOL);arche(287,416,58,SOL);
 for(const x of[58,143,233,318]){R(x,396,14,SOL-396,G(396,SOL,['#d8bc9c','#6a505a']));R(x+3,400,1.5,SOL-410,'rgba(0,0,0,.25)');R(x+9,400,1.5,SOL-410,'rgba(0,0,0,.25)');R(x-2,396,18,6,'#e8d0ac');R(x-2,SOL-10,18,10,'#8a7070')}
},
devant(){lanterne(36,556);lanterne(354,556)},
vie(t){const d=new Date(),h=(d.getHours()%12+d.getMinutes()/60)*Math.PI/6,m=d.getMinutes()*Math.PI/30;
 K(`M 195 292 L ${195+Math.sin(h)*9} ${292-Math.cos(h)*9} M 195 292 L ${195+Math.sin(m)*13} ${292-Math.cos(m)*13}`,'#2a1a20',2);E(195,292,2,2,'#c0503c');
 for(const[x,r]of[[195,110],[103,70],[287,70]])lum(x,SOL-20,r,`rgba(255,160,80,${.07+.04*Math.sin(t*2.1+x)})`)}};
})();
