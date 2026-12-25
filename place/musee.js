/* une place de la ville : ne touche qu'à elle */
(()=>{
const{SOL,mel,R,S,E,G,H,al,F,K,lum,pierre,corniche,arche,lanterne,lointain,bords,enseigne}=Place;
Place.lieux.musee={nom:'MUSÉE DE LA MER',porte:[62,328,300,524],
decor(){lointain(41);bords('#5a4a5a','#3c4a58');
 F('M 131 318 Q 131 244 195 244 Q 259 244 259 318 Z',G(244,318,['#78bcb0','#24545e']));for(const k of[-44,-22,0,22,44])K(`M ${195+k} 316 Q ${195+k*.75} 262 195 246`,'rgba(8,30,40,.5)',1.4);K('M 195 244 L 195 222','#d8b070',2.5);E(195,219,3.5,3.5,'#d8b070');
 pierre(132,316,126,30,'#b8a492',9);corniche(132,312,126);
 pierre(62,388,266,SOL-388,'#b09888',11);
 F('M 56 388 L 195 336 L 334 388 Z',G(336,388,['#c8ae9a','#8a6e68']));K('M 56 388 L 195 335 L 334 388','#ecd4b4',5);E(195,368,11,11,'#ecd4b4');K('M 189 368 Q 193 362 199 368 Q 193 374 189 368 M 199 368 L 203 364 L 203 372 Z','#5a3a40',1.6);
 corniche(62,388,266);enseigne('MUSÉE DE LA MER',402,226);
 R(116,438,158,SOL-446,'#ecd4b4',[40,40,3,3]);R(121,443,148,SOL-456,G(443,511,['#48c0d0','#12507a','#0a2444']),[36,36,0,0]);
 for(const x of[72,96,294,318]){R(x-7,436,14,SOL-446,G(436,SOL,['#ecd4b4','#8a707a']));R(x-3,440,1.2,SOL-456,'rgba(0,0,0,.22)');R(x+2,440,1.2,SOL-456,'rgba(0,0,0,.22)');R(x-10,432,20,6,'#f0dcc0');R(x-10,SOL-12,20,6,'#a89088')}
 for(let i=0;i<3;i++)R(56-i*6,SOL-8+i*3,278+i*12,3,'#c8aea0')},
devant(){lanterne(36,556);lanterne(354,556)},
vie(t,o){const g=Place.g;g.save();g.beginPath();g.roundRect(121,443,148,68,[36,36,0,0]);g.clip();
 o.poissons.forEach((im,n)=>{const v=.1+al(n+3)*.1,u=(al(n+1)+t*v*.5)%2,s=u<1?1:-1,p=u<1?u:2-u,w=26+al(n+9)*16,x=124+w/2+p*(142-w),y=462+al(n+5)*40+Math.sin(t*1.3+n)*3;g.save();g.translate(x,y);g.scale(s,1);g.drawImage(im,-w/2,-w/4,w,w/2);g.restore()});
 for(let i=0;i<10;i++){const u=(t*(.2+al(i)*.2)+al(i+4))%1;g.strokeStyle=`rgba(220,250,255,${.7*(1-u)})`;g.lineWidth=.7;g.beginPath();g.arc(128+al(i+2)*134,510-u*66,.8+al(i+6)*1.6,0,7);g.stroke()}
 g.restore();K('M 195 443 L 195 511','#ecd4b4',2);lum(195,478,110,'rgba(70,200,230,.2)')}};
})();
