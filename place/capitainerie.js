/* une place de la ville : ne touche qu'à elle */
(()=>{
const{SOL,mel,R,S,E,G,H,al,F,K,lum,pierre,corniche,arche,lanterne,lointain,bords,enseigne}=Place;
Place.lieux.capitainerie={nom:'CAPITAINERIE',porte:[76,314,190,524],
decor(){lointain(17);bords('#4a4a62','#6a4448');
 const g=Place.g;g.save();g.translate(85,40);
 pierre(166,232,58,200,'#b8a490',12);for(let y=262;y<380;y+=44){R(186,y,18,28,'#8a6a68',[9,9,0,0]);R(188,y+3,14,22,y==306?'#ffc478':'#161428',[7,7,0,0])}
 corniche(166,226,58);R(160,190,70,36,'#171224');for(let i=0;i<4;i++)R(165+i*15.5,195,13,27,G(195,222,['#fff0c0','#e8a050']));corniche(160,182,70);
 F('M 166 182 Q 195 138 224 182 Z','#8a3c34');K('M 195 160 L 195 122','#e8cca8',2);E(195,120,3,3,'#e8cca8'); g.restore();
 pierre(76,392,238,SOL-392,'#8a8a98',11);F('M 68 392 L 90 366 L 300 366 L 322 392 Z',G(366,392,['#8a4238','#48222a']));for(let x=80;x<316;x+=6.5)K(`M ${x} 391 L ${x+(195-x)*.1} 368`,'rgba(20,4,8,.4)',1.2);corniche(76,392,238);
 enseigne('CAPITAINERIE',408,196);
 for(const x of[92,134,240,282]){R(x-3,450,22,46,'#c8b098',[11,11,0,0]);R(x,453,16,40,G(453,493,['#ffd590','#c0683c']),[8,8,0,0]);R(x+7.5,453,1,40,'#2a1620');R(x,470,16,1,'#2a1620');R(x-5,496,26,4,'#d8bc9c')}
 R(168,448,54,SOL-448,'#c8b098',[27,27,0,0]);R(173,453,44,SOL-453,'#241420',[22,22,0,0]);R(194.5,455,1,SOL-455,'#0c0810');E(188,492,1.8,1.8,'#eaa764');E(202,492,1.8,1.8,'#eaa764');E(195,443,4,4,'#fff0c0');lum(195,450,40,'rgba(255,200,120,.45)')},
devant(){lanterne(36,556);
 K('M 318 566 L 326 530 M 366 566 L 358 530','#3a241c',3.5);R(314,502,56,42,'#241a20',3);S(314,502,56,42,3,'#a8784c',2.5);const g=Place.g;g.font='500 8px Oswald';g.textAlign='center';g.fillStyle='#ffe0b0';g.fillText('MISSIONS',342,514);for(let i=0;i<3;i++)R(322,520+i*7,40-i*7,1.2,'rgba(240,235,220,.7)');
 K('M 80 540 L 80 570 M 72 546 L 88 546 M 66 560 Q 68 572 80 572 Q 92 572 94 560','#141620',4);S(75,529,10,11,5,'#141620',3)},
vie(t){const g=Place.g;g.save();g.translate(85,40);g.save();g.globalCompositeOperation='lighter';for(const s of[0,Math.PI]){const a=t*.6+s,c=Math.cos(a),l=230*Math.abs(c)+20,x=195+Math.sign(c)*l,d=g.createLinearGradient(195,208,x,208);d.addColorStop(0,'rgba(255,236,180,.4)');d.addColorStop(1,'rgba(255,236,180,0)');g.fillStyle=d;g.beginPath();g.moveTo(195,205);g.lineTo(x,192+Math.sin(a)*20);g.lineTo(x,232+Math.sin(a)*20);g.lineTo(195,212);g.fill()}g.restore();
 lum(195,208,46,'rgba(255,220,150,.6)');const v=Math.sin(t*4)*3;F(`M 196 122 Q 208 ${119+v} 222 ${125+v} L 221 ${136+v} Q 208 ${131-v} 196 136 Z`,'#eaa764');g.restore()}};
})();
