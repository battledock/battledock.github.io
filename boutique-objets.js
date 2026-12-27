/* la boutique : un dessin par article. Propre à boutique.html. */
/* un dessin par article : vectoriel, sans contour noir, un liseré clair */
const DEFS=(()=>{const G=(id,...c)=>`<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${c.map((v,i)=>`<stop offset="${i/(c.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
 return`<svg width="0" height="0" style="position:absolute"><defs>${G('or','#fff3b0','#f2c24e','#a86f14')}${G('ac','#f4f8fb','#b9c6d2','#6c7d8e')}${G('bois','#d9a86a','#a8713c','#6e441f')}${G('noir','#596273','#2a303c','#14181f')}${G('rouge','#f08068','#c93f31','#8a2119')}${G('bleu','#6fc0e8','#2b80b8','#14507c')}${G('vert','#7ccf9a','#32955f','#1a5c3a')}${G('blanc','#ffffff','#e6eaee','#b9c3cc')}${G('nacre','#fff6fb','#c6e4f4','#d9b8ee')}${G('rubis','#ff9db4','#e0315c','#7d0f33')}${G('cuir','#c98a55','#935a2e','#5e3517')}${G('eau','#bfeaf7','#57b7dc','#2379ab')}</defs></svg>`})();
const u=n=>`url(#${n})`;
const P=(d,f,o='')=>`<path d="${d}" fill="${f}" ${o}/>`;
let L=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const C=(x,y,r,f,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${o}/>`;
const E=(x,y,a,b,f,o='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${o}/>`;
const R=(x,y,w,h,r,f,o='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`;
const eclat=(x,y,s,c='#fff')=>P(`M${x} ${y-s}Q${x} ${y} ${x+s} ${y}Q${x} ${y} ${x} ${y+s}Q${x} ${y} ${x-s} ${y}Q${x} ${y} ${x} ${y-s}Z`,c);
const oeil=(x,y,r=3)=>C(x,y,r,'#fff')+C(x+.6,y,r*.55,'#14283a');
const poisson=(x,y,s,f,q=f)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-20 0C-10-14 12-13 22 0C12 13-10 14-20 0Z',f)}${P('M-17 0L-32-11Q-27 0-32 11Z',q)}${L('M-6-7Q10-11 17-3','#fff',2,'opacity=".55"')}${oeil(13,-2)}</g>`;

const ART={
cannes(i){const m=[['#c9b06a','#8a7a3a'],['#e2bd6c','#a27a30'],['#6fc0e8','#2b80b8'],['#7ccf9a','#2c8055'],['#596273','#1b2029'],['#e06a54','#9a2c22'],['#dfe8ef','#7f93a6'],['#ffffff','#2b80b8'],['#fff0a0','#c98a14'],['#6fe0d0','#c98a14']][i];
 let s=L('M17 85L88 13',m[1],i>4?5.6:4.6)+L('M17 84L88 12.5',m[0],2)+L('M12 90L31 71',i>6?'#1f3f66':'#c99a62',10)+L('M14 87L29 72','#fff',1.6,'opacity=".45"')+L('M31 71L36 66',u('or'),9);
 for(const t of[.42,.62,.8,.95]){const x=17+71*t,y=85-72*t;s+=C(x+3,y+3,3.4*(1.2-t*.5),'none',`stroke="${i>7?'#f2c24e':'#aebccb'}" stroke-width="1.6"`)}
 if(i<=1)for(const t of[.28,.5,.72])s+=L(`M${17+71*t-2.5} ${85-72*t-2.5}l5 5`,'#6e4a1c',2);
 s+=L('M88 13Q97 34 84 56','#e9f4fb',1)+E(84,60,4.5,7,u(i>7?'or':'rouge'))+E(84,56,4.5,3,'#fff')+L('M84 67v7q0 6-5 4','#8c9aa8',1.8);
 if(i===7)s+=L('M24 78l8-8','#c93f31',10,'stroke-linecap="butt"');
 if(i>=8)s+=C(34,68,3.4,u('rubis'))+eclat(70,24,8)+eclat(30,44,5)+eclat(90,42,4);
 if(i===9)s+=L('M82 6L88 13L95 8M88 13V3',u('or'),3);return s},
moulinets(i){const k=['bois','ac','bleu','ac','noir','rouge','noir','blanc','blanc','or'][i],a=i>=7?'or':i===0?'cuir':'ac';
 let s=R(30,14,40,8,4,u(a))+L('M50 20V36',u(a),8);
 if(i>=4&&i<=6||i===9){s+=R(20,34,54,42,19,u(k))+R(28,34,8,42,3,u(a))+R(58,34,8,42,3,u(a));for(let y=40;y<72;y+=5)s+=L(`M37 ${y}H57`,i===9?'#c93f31':'#dff2ff',2.4);s+=C(74,55,9,u(a))+L('M74 55L86 71',u(a),5)+E(87,75,6,8,u('noir'))}
 else{s+=C(48,58,27,u(k))+C(48,58,20,'none',`stroke="${i>=7?'#f2c24e':'#ffffff'}" stroke-width="2.4" opacity=".8"`)+C(48,58,13,u(a));for(let j=0;j<6;j++){const t=j*1.047;s+=C(48+Math.cos(t)*8,58+Math.sin(t)*8,2.6,'#2a303c',' opacity=".65"')}s+=C(48,58,3.4,u(a))+L('M48 58L78 76',u(a),5)+E(81,78,6,9,u(i>=7?'rubis':'noir'))}
 if(i===6)s+=R(22,70,26,14,4,u('noir'))+C(28,77,2.6,'#7dff9a')+L('M34 77h10','#f2c24e',2);
 if(i>=7)s+=eclat(30,40,7)+eclat(72,34,4);if(i===9)s+=eclat(20,70,6)+C(47,55,4,u('rubis'));return s},
fils(i){const c=['#e3d3b0','#eef6fb','#7ccf4a','#f08a2a','#cfeaf7','#f2d23a','#2b80b8','#b96ad0','#f2c24e','#8ff0e0'][i],f=i>=8?'or':i===0?'bois':i>=5?'noir':'ac';
 let s=E(50,80,30,9,u(f))+R(30,30,40,50,3,c);for(let y=33;y<78;y+=4.2)s+=L(`M31 ${y}Q50 ${y+5} 69 ${y}`,'#000',1,'opacity=".16"')+L(`M31 ${y-1.6}Q50 ${y+3} 69 ${y-1.6}`,'#fff',1,'opacity=".5"');
 s+=R(34,30,7,50,3,'#fff','opacity=".28"')+E(50,29,30,9,u(f))+E(50,26.5,27,7,'#fff','opacity=".22"')+E(50,28,7,3,'#14283a','opacity=".5"')+L('M69 52Q90 58 84 74T92 90',c,2);
 if(i>=7)s+=eclat(77,30,7)+eclat(20,56,5);if(i===9)s+=eclat(84,48,4)+eclat(24,88,4);return s},
hamecons(i){const k=['ac','ac','noir','ac','rouge','bleu','noir','ac','or','blanc'][i];
 const h=(x,y,z,c,w=6)=>`<g transform="translate(${x} ${y}) scale(${z})">${C(0,-34,7,'none',`stroke="${c}" stroke-width="${w*.7}"`)}${L('M0-27V8C0 34-34 34-32 6',c,w)}${L('M-32 6l8 12',c,w*.75)}${L('M-2-24V4','#fff',1.6,'opacity=".6"')}</g>`;
 if(i===0)return L('M22 70L70 22Q82 12 86 24Q88 34 74 36L34 76Q24 86 18 80Q12 74 22 70',u('ac'),5)+C(75,28,7,'none',`stroke="#6c7d8e" stroke-width="4"`)+L('M30 66l40-40','#fff',1.4,'opacity=".7"');
 if(i===1)return R(14,34,72,48,9,u('bleu'))+R(18,38,64,22,5,'#eaf6fc','opacity=".9"')+h(34,52,.38,'#6c7d8e',8)+h(56,52,.38,'#6c7d8e',8)+h(76,52,.38,'#6c7d8e',8)+R(30,66,40,9,4,'#fff')+L('M36 70.5h28','#14507c',3);
 if(i===2)return h(50,50,.95,'#5b6676')+`<g transform="translate(100 0) scale(-1 1)">${h(50,50,.95,'#5b6676')}</g>`+L('M50 58v26l-8-9M50 84l8-9',u('ac'),5);
 if(i===5)return h(40,52,.9,u(k))+h(70,44,.9,u(k))+L('M40 20Q55 4 70 12','#c93f31',3);
 if(i===7)return h(56,50,1.15,u('ac'),10)+R(48,4,16,12,4,u('cuir'));
 if(i===9)return P('M22 24Q50 12 78 24Q70 62 50 94Q32 62 22 24Z',u('blanc'))+P('M22 24Q50 12 78 24Q76 34 72 40Q50 30 28 40Q24 32 22 24Z',u('cuir'))+L('M34 40Q42 70 50 88','#fff',3)+C(50,14,7,'none',`stroke="url(#or)" stroke-width="4"`)+eclat(78,60,7,'#f2c24e')+eclat(20,56,5,'#f2c24e');
 let s=h(62,50,1.1,i===8?u('or'):u(k));if(i===4)s+=C(36,64,3,'#fff');if(i===6)s+=L('M8 34L34 62','#ff4a4a',2.4)+eclat(35,63,8,'#ffd0d0');if(i>=8)s+=eclat(28,28,7,'#f2c24e')+eclat(78,66,5,'#f2c24e');return s},
appats(i){const V=(d)=>L(d,'#c96a72',7)+L(d,'#f0a0a4',2.4);
 return[
 E(50,62,34,24,u('bois'))+P('M20 56Q50 28 80 56Q50 70 20 56Z','#e8c47c')+L('M34 50l8 8M48 44l8 9M62 48l7 8','#8a5a28',3)+C(30,88,3,'#e8c47c')+C(70,90,2.4,'#e8c47c'),
 R(22,44,56,42,8,u('ac'))+E(50,44,28,9,'#5b3a22')+V('M36 44q-8-18 4-22t6 14')+V('M56 42q10-22 18-8t-6 16')+V('M46 46q-2-12 10-12')+R(30,60,40,14,3,u('rouge')),
 [[34,58,-30],[62,52,20],[50,74,75]].map(([x,y,r])=>`<g transform="translate(${x} ${y}) rotate(${r})">${P('M0-26C16-16 16 10 0 24C-16 10-16-16 0-26Z',u('noir'))}${L('M0-20Q9-4 3 16','#8fb6d8',2)}</g>`).join(''),
 [[0,0,1],[8,28,.8]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M70 26C46 18 24 30 22 52C21 64 30 70 40 66C32 60 34 48 44 44C54 40 66 46 74 40Q80 30 70 26Z','#f59a76')}${L('M34 36l10 12M46 28l6 16M60 26l2 16','#fff',2,'opacity=".6"')}${oeil(70,31)}${L('M76 30Q92 20 90 8M76 34Q94 32 96 22','#e0745a',1.6)}${P('M40 66l-8 14 16-6z','#e0745a')}</g>`).join(''),
 P('M50 6C68 22 70 42 66 58H34C30 42 32 22 50 6Z','#f3b8c4')+P('M50 8L22 30Q34 34 38 28ZM50 8L78 30Q66 34 62 28Z','#e890a2')+[38,46,54,62].map((x,j)=>L(`M${x} 57q${j%2?9:-9} 14 0 24t${j%2?-4:4} 12`,'#e890a2',5)).join('')+oeil(42,48,5)+oeil(58,48,5),
 [[50,28,1],[54,52,1],[46,76,1]].map(([x,y])=>poisson(x,y,.95,u('ac'),'#6c7d8e')+L(`M${x-14} ${y-5}H${x+12}`,'#2b80b8',2.6)).join(''),
 [[38,58,24],[68,70,17]].map(([x,y,r])=>{let s='';for(let j=0;j<28;j++){const t=j*.2244;s+=L(`M${x} ${y}L${x+Math.cos(t)*(r+10)} ${y+Math.sin(t)*(r+10)}`,j%2?'#3a2358':'#5a3a80',2)}return s+C(x,y,r,'#4a2c6c')+C(x,y,r*.55,'#f0962a')+C(x,y,r*.25,'#ffd06a')}).join(''),
 L('M30 18q-8 8 0 16M50 12q-8 8 0 16M70 18q-8 8 0 16','#fff',3,'opacity=".75"')+P('M16 46H84Q84 86 50 88Q16 86 16 46Z',u('cuir'))+E(50,46,34,10,'#f0962a')+L('M8 50h10M82 50h10',u('cuir'),7)+E(38,45,10,4,'#d5473f')+E(62,47,9,3.4,'#ffe0a0')+C(52,43,3,'#3f9a5a'),
 E(50,70,36,14,u('or'))+R(14,52,72,18,3,u('or'))+E(50,52,36,14,u('noir'))+Array.from({length:40},(_,j)=>C(24+(j%10)*5.8+(j/10|0)%2*3,45+(j/10|0)*4.6,2.8,'#1c2230')+C(23+(j%10)*5.8+(j/10|0)%2*3,44+(j/10|0)*4.6,.8,'#9fb0c8')).join('')+eclat(80,32,7,'#f2c24e'),
 C(50,58,38,'#8ff0e0','opacity=".18"')+P('M50 8Q78 46 78 64A28 28 0 0 1 22 64Q22 46 50 8Z',u('nacre'))+L('M34 62Q34 48 46 30','#fff',5)+eclat(62,66,11)+eclat(20,30,6,'#8ff0e0')+eclat(84,36,5,'#8ff0e0')][i]},
leurres(i){const triple=(x,y)=>L(`M${x} ${y}v9q-1 8-8 4M${x} ${y+9}q1 8 8 4M${x} ${y+9}v8`,'#8c9aa8',2.2);
 if(i<2){const k=i?'ac':'cuir';return C(50,10,6,'none',`stroke="#8c9aa8" stroke-width="3"`)+`<g transform="rotate(14 50 46)">${P('M50 16C70 28 70 58 50 74C30 58 30 28 50 16Z',u(k))}${L('M44 28Q36 46 48 66','#fff',3,'opacity=".65"')}${i?'':C(56,40,4,'#c9722a')+C(48,54,3,'#a8521c')+C(58,56,2,'#c9722a')}</g>`+triple(41,72)}
 if(i===2)return L('M62 40v34q0 14-14 12t-8-12','#8c9aa8',4)+['#c93f31','#f2c24e','#3f9a5a','#2b80b8'].map((c,j)=>L(`M62 40Q${30+j*3} ${8+j*9} ${8+j*6} ${30+j*14}`,c,5)).join('')+C(62,36,8,u('noir'))+oeil(64,34)+C(62,44,5,u('or'));
 if(i===4)return C(50,8,5,'none',`stroke="#8c9aa8" stroke-width="3"`)+P('M50 14C70 30 68 60 58 74H42C32 60 30 30 50 14Z','#f07aa0')+[28,40,52,62].map(y=>L(`M36 ${y}Q50 ${y+7} 64 ${y}`,'#fff',3,'opacity=".6"')).join('')+oeil(43,28,4)+oeil(57,28,4)+[-2,-1,0,1,2].map(j=>L(`M${50+j*4} 74q${j*9} 4 ${j*9} 16`,'#8c9aa8',2.4)).join('');
 const k=[0,0,0,'bleu',0,'rouge','vert','ac','nacre','rubis'][i];
 let s=i===6?C(50,50,40,'#9dffb0','opacity=".2"'):'';
 if(i===7)s+=P('M12 50C20 34 36 34 40 40V62C32 68 20 66 12 50Z',u('ac'))+C(43,51,5,'#6c7d8e')+P('M46 40C62 30 82 36 90 50C82 64 62 68 46 62Z',u('ac'))+P('M14 50L3 36Q8 50 3 64Z','#6c7d8e')+L('M24 40Q56 34 80 44','#2b80b8',4)+oeil(77,46,4);
 else s+=poisson(52,50,i===5?1.25:1.35,u(k),i===9?'#7d0f33':'#6c7d8e');
 if(i===3)s+=L('M30 44q22-10 44 0','#f2c24e',3)+P('M82 52l10 12-14-4z','#dff2ff');
 if(i===5)s+=P('M76 40Q94 44 92 56Q82 58 74 54Z','#fff');
 if(i===6)s+=C(38,50,4,'#d8ffd0')+C(52,53,4,'#d8ffd0')+C(64,54,3,'#d8ffd0');
 if(i===8)s+=eclat(30,30,8,'#d9b8ee')+eclat(74,72,6,'#8ff0e0')+eclat(88,28,4);
 if(i===9)s+=P('M46 36l10 14-10 14-10-14z','#ff9db4','opacity=".7"')+eclat(28,26,8,'#ffb0c4')+eclat(84,70,6,'#ffb0c4');
 return s+triple(44,66)+(i>2?triple(70,62):'')},
bouchons(i){const tige=(y0,y1,c='#6c7d8e')=>L(`M50 ${y0}V${y1}`,c,3.6);
 const eau=L('M10 76q10-6 20 0t20 0t20 0t20 0','#57b7dc',2.6,'opacity=".7"');
 const corps=(rx,ry,y,h,b='blanc')=>E(50,y,rx,ry,u(b))+P(`M${50-rx} ${y}a${rx} ${ry} 0 0 1 ${2*rx} 0z`,u(h))+E(50-rx*.45,y-ry*.5,rx*.2,ry*.32,'#fff','opacity=".65"');
 const bout=y=>C(50,y,3.6,u('rouge'));
 if(i===0)return tige(10,30)+R(32,28,36,48,9,'#d9a96a')+E(50,30,18,6,'#eccb92')+[[40,44],[58,40],[47,58],[61,64],[38,68]].map(([x,y])=>C(x,y,2,'#9c6e28','opacity=".7"')).join('')+R(32,46,36,13,0,u('rouge'))+L('M40 52.500h20','#fff4dc',2.400)+tige(76,88)+bout(91);
 if(i===1)return L('M50 4V90','#e9dcc0',3.4)+P('M50 6Q70 26 58 56L50 66Q34 40 50 6Z',u('blanc'))+[18,28,38,48].map(y=>L(`M50 ${y+6}L61 ${y-2}M50 ${y+6}L41 ${y}`,'#8c9aa8',1.4)).join('')+P('M50 6Q62 18 63 30L50 34Z',u('rouge'),'opacity=".9"')+R(46,66,8,14,3,u('bois'))+bout(92)+eau;
 if(i===2)return tige(4,28)+corps(23,30,52,'rouge')+tige(82,94)+bout(95);
 if(i===3)return tige(4,20,'#6e441f')+corps(17,34,50,'bois','bois')+[34,44,58,68].map((y,j)=>R(34,y,32,4,2,['#c93f31','#f2c24e','#2b80b8','#32955f'][j],'opacity=".85"')).join('')+tige(84,95,'#6e441f')+bout(95);
 if(i===4)return L('M50 4V76','#2a303c',4)+R(45,6,10,12,3,'#f0962a')+R(45,18,10,7,1,'#32955f')+corps(12,24,56,'bleu')+C(50,86,6,'none',`stroke="url(#or)" stroke-width="3"`)+eau;
 if(i===5)return C(50,16,18,'#9dffb0','opacity=".28"')+C(50,16,10,'#d8ffd0','opacity=".7"')+tige(16,34,'#14283a')+C(50,16,5.500,'#7dff9a')+corps(19,27,58,'noir')+R(31,56,38,5,2,'#7dff9a')+tige(85,95)+bout(95)+eclat(74,14,6,'#9dffb0')+eclat(24,28,4,'#9dffb0');
 if(i===6)return P('M16 58Q14 82 48 82Q84 82 90 50Q76 60 64 56H30Q22 56 16 58Z',u('or'))+C(40,42,20,u('or'))+P('M22 40Q4 42 6 50Q16 56 26 50Z','#f0862a')+oeil(36,36,4.500)+L('M48 66q14 10 28-2','#a86f14',3)+L('M34 28q6-5 13-2','#fff',3,'opacity=".7"')+eau.replace(/76q/,'86q');
 if(i===7)return L('M50 8V34','#2a303c',3.600)+C(50,8,4.500,u('rubis'))+L('M36 14q-7 8 0 16M64 14q7 8 0 16M26 8q-12 14 0 28M74 8q12 14 0 28','#57b7dc',2.600)+corps(22,28,60,'noir')+R(38,56,24,14,3,'#0b2a44')+L('M41 64l5-4 4 5 4-7 5 5','#7dff9a',1.800)+tige(88,96)+bout(96);
 if(i===8)return tige(4,28,'#a86f14')+E(50,52,23,30,u('or'))+L('M27 52h46','#fff6d0',3)+E(40,36,5,10,'#fff','opacity=".7"')+C(50,64,6,u('rubis'))+tige(82,94,'#a86f14')+C(50,95,4,u('or'))+eclat(80,26,8,'#f2c24e')+eclat(20,62,5,'#f2c24e')+eclat(74,80,4,'#f2c24e');
 return C(50,52,40,'#cfeaff','opacity=".22"')+tige(4,24,'#a86f14')+C(50,52,28,u('nacre'))+L('M34 48Q36 34 48 30','#fff',5)+P('M36 24H64L58 14 54 20 50 10 46 20 42 14Z',u('or'))+tige(80,93,'#a86f14')+C(50,94,4,u('rubis'))+eclat(78,34,9)+eclat(20,68,6,'#8ff0e0')+eclat(80,72,5,'#d9b8ee')},
couteaux(i){const g=s=>`<g transform="rotate(-45 50 50)">${s}</g>`;
 const manche=(k,x=4,w=38)=>R(x,43,w,17,8,u(k));
 const rivets=C(15,51.500,2.600,u('or'))+C(30,51.500,2.600,u('or'));
 const garde=(k='or')=>R(40,39,7,26,3,u(k));
 const fil=(x=88)=>L(`M49 48H${x}`,'#fff',2.200,'opacity=".8"');
 if(i===0)return g(manche('ac',4,42)+L('M12 51.500h24','#fff',2,'opacity=".7"')+P('M44 48H62Q70 43 84 43Q96 45 96 52Q94 61 82 60Q70 59 62 55H44Z',u('ac'))+L('M66 48q12-3 24 1','#fff',2.400))+E(70,72,15,8,'#ffe08a')+L('M62 69q8-3 16 1','#fff',2);
 if(i===1)return g(P('M42 45H90Q88 56 70 60H42Z',u('ac'))+fil(80)+R(4,43,44,19,9,u('bois'))+R(40,43,9,19,3,u('ac'))+C(14,52.500,3,u('ac'))+C(44,52.500,3,u('or'))+L('M16 47h20','#f0cc90',2,'opacity=".7"'));
 if(i===2)return g(manche('bleu',6,44)+R(48,46,12,11,2,u('ac'))+R(58,38,32,27,6,u('ac'))+[0,1,2,3].map(j=>L(`M${63+j*7} 42v19`,'#5d6f80',3)).join('')+[0,1,2,3].map(j=>P(`M${60+j*7} 38l4-7 4 7z`,u('ac'))).join(''))+[[24,28],[34,18],[20,42]].map(([x,y])=>E(x,y,5,3.500,u('nacre'),`transform="rotate(-30 ${x} ${y})"`)).join('');
 if(i===3)return g(P('M40 47Q76 44 106 42Q86 60 40 58Z',u('ac'))+fil(92)+manche('noir',-4,46)+R(38,42,7,21,3,u('ac'))+L('M4 51.500h28','#8c9aa8',2.400));
 if(i===4)return L('M20 80Q4 96 26 96Q44 92 34 72','#c9a86a',4)+g(P('M44 44H84L96 50 90 61H44Z',u('ac'))+fil(84)+manche('bois')+[10,17,24,31].map(x=>L(`M${x} 44l5 15`,'#f0d8a0',3)).join('')+garde('ac'))+`<g transform="rotate(20 74 70)">${P('M74 46L80 82H68Z',u('ac'))}${C(74,85,6,'none',`stroke="url(#ac)" stroke-width="3.500"`)}</g>`;
 if(i===5)return g(P('M42 45Q76 36 98 48Q78 60 42 60Z',u('ac'))+fil(86)+P('M2 50Q6 40 22 43L44 44V60L20 60Q4 66 2 50Z','#f3e3c2')+R(38,43,9,18,2,u('ac'))+L('M14 52h16M22 46v12','#8a2119',2.200)+P('M42 44q6-9 12 0-6 3-12 0z',u('ac')));
 if(i===6)return g(P('M46 42H78L98 51.500 80 62H46Z',u('ac'))+[52,58,64,70].map(x=>P(`M${x} 42l3-6 3 6z`,u('ac'))).join('')+fil(86)+manche('noir',2,42)+[9,17,25,33].map(x=>R(x,43,3.500,17,1,'#f08a2a')).join('')+garde('noir')+C(3,51.500,6,u('ac')))+L('M70 78q10-6 18 0M76 90q8-5 14 0','#57b7dc',3);
 if(i===7)return g(P('M46 42H84Q104 46 92 58Q74 68 46 62Z',u('ac'))+[0,1,2].map(j=>L(`M50 ${47+j*5}q6-5 12 0t12 0t12 0t8-2`,'#4b5a6a',1.700)).join('')+fil(86)+manche('cuir')+rivets+garde('or'))+eclat(78,22,7);
 if(i===8)return g(P('M46 42H84Q106 44 92 58Q74 68 46 62Z',u('or'))+fil(88)+manche('noir')+rivets+garde('or')+C(5,51.500,6,u('or')))+eclat(80,18,9,'#f2c24e')+eclat(62,58,5,'#f2c24e')+eclat(22,54,4,'#f2c24e');
 return C(52,48,42,'#8ff0e0','opacity=".15"')+g(P('M46 43Q62 38 70 44Q84 34 104 48Q86 52 78 62Q66 56 46 61Z',u('nacre'))+L('M50 51.500H94','#0f7a84',2.200)+manche('or',2,42)+[12,20,28].map(x=>L(`M${x} 44v15`,'#a86f14',2.600)).join('')+P('M40 34Q52 44 47 51.500Q52 60 40 70Q44 52 40 34Z',u('or'))+C(43,51.500,4.500,u('rubis'))+C(3,51.500,6.500,u('rubis')))+eclat(78,16,10)+eclat(24,44,6,'#8ff0e0')+eclat(86,66,5,'#f2c24e')},
electro(i){const ecran=(k,d)=>R(12,18,76,58,9,u(k))+R(18,24,64,46,4,'#0b2a44')+d+R(38,76,24,8,3,u('noir'))+R(30,83,40,7,3,u('noir'));
 return[
 R(12,30,30,52,12,u('noir'))+R(58,30,30,52,12,u('noir'))+R(38,40,24,14,5,u('noir'))+R(17,18,20,16,6,u('ac'))+R(63,18,20,16,6,u('ac'))+E(27,78,13,7,u('eau'))+E(73,78,13,7,u('eau'))+L('M18 40v28M64 40v28','#fff',3,'opacity=".35"'),
 C(50,54,38,u('or'))+C(50,54,30,'#fdf6e0')+P('M50 28L58 54H42Z','#d5473f')+P('M50 80L58 54H42Z','#2a303c')+C(50,54,4,u('or'))+[0,1,2,3].map(k=>L(`M${50+Math.cos(k*1.571)*24} ${54+Math.sin(k*1.571)*24}L${50+Math.cos(k*1.571)*28} ${54+Math.sin(k*1.571)*28}`,'#8a5a0c',2.4)).join('')+R(44,8,12,10,4,u('or')),
 ecran('noir',L('M18 34Q34 30 46 36T82 32','#57d0e8',2)+L('M18 66Q32 58 44 62T66 54T82 60','#f2a02a',4)+poisson(52,48,.4,'#7dff9a')),
 L('M50 4V24','#2a303c',3)+R(20,24,60,40,18,u('or'))+C(50,44,17,u('noir'))+C(50,44,11,u('eau'))+C(45,39,4,'#fff')+P('M34 64h32l6 16H28z',u('noir'))+C(28,36,3,'#ff5a5a')+C(70,84,3,'#dff2ff')+C(80,74,2,'#dff2ff'),
 R(24,8,52,84,11,u('noir'))+R(30,16,40,52,4,'#bfe6f4')+P('M30 50Q44 40 52 52T70 46V68H30Z','#8fce8a')+L('M38 60Q46 48 54 50T62 28','#d5473f',3,'stroke-dasharray="5 4"')+P('M62 30c-9-10-4-17 0-17s9 7 0 17z','#d5473f')+C(50,80,6,u('ac')),
 ecran('ac',['#ffd23a','#f07a2a','#d5473f','#7a2a8a'].map((c,k)=>L(`M20 ${46+k*6}Q36 ${34+k*7} 52 ${48+k*5}T80 ${42+k*7}`,c,5)).join('')+poisson(38,34,.3,'#7dff9a')+poisson(64,36,.3,'#7dff9a')),
 R(44,52,12,34,3,u('ac'))+R(30,84,40,8,4,u('noir'))+E(50,42,36,20,u('blanc'))+R(14,42,72,9,4,u('ac'))+L('M16 24Q50-4 84 24M26 30Q50 10 74 30','#57b7dc',3,'opacity=".7"'),
 L('M26 34L74 66M74 34L26 66',u('noir'),6)+[[24,32],[76,32],[24,68],[76,68]].map(([x,y])=>E(x,y,17,4,'#9fd4ee','opacity=".75"')+C(x,y,4,u('ac'))).join('')+R(36,40,28,20,9,u('rouge'))+C(50,62,7,u('noir'))+C(50,62,3,'#57d0e8'),
 ecran('or',[0,1,2,3,4,5].map(k=>L(`M${22+k*2} ${50+k*3.6}l12-${8+(k%3)*4} 14 7 14-${10+(k%2)*5} 16 8`,'#57f0c8',1.3,'opacity=".85"')).join('')+poisson(46,38,.42,'#ffd23a'))+eclat(84,18,7),
 `<g transform="rotate(-28 50 46)">${R(4,34,28,24,3,u('bleu'))}${R(68,34,28,24,3,u('bleu'))}${L('M13 34v24M22 34v24M77 34v24M86 34v24M4 46h28M68 46h28','#bfe6f4',1.2)}${R(36,30,28,32,7,u('or'))}${L('M32 46h4M64 46h4',u('ac'),4)}${E(50,70,14,7,u('blanc'))}${L('M50 62v8M50 70v8',u('ac'),3)}</g>`+C(20,88,14,u('eau'))+eclat(84,86,6,'#f2c24e')+eclat(16,14,5)][i]},
moteurs(i){
 if(i===0)return L('M50 46V76',u('ac'),7)+E(50,86,26,7,u('noir'))+C(50,40,31,'none',`stroke="url(#ac)" stroke-width="3.500"`)+[0,120,240].map(r=>`<g transform="rotate(${r} 50 40)">${P('M50 38Q34 24 46 14Q60 16 50 38Z',u('bleu'))}</g>`).join('')+C(50,40,7,u('rouge'))+[18,31].map(r=>C(50,40,r,'none','stroke="#8c9aa8" stroke-width="1.200" opacity=".8"')).join('')+L('M86 28h10M88 40h10M86 52h8','#57b7dc',2.600);
 if(i===1)return L('M62 8q14 0 14 14','#2a303c',3)+R(38,6,26,42,12,u('rouge'))+R(46,14,10,16,5,u('blanc'))+L('M43 14v24','#fff',2.400,'opacity=".6"')+R(43,46,16,10,3,u('ac'))+R(47,54,8,22,2,u('ac'))+P('M34 74H68L64 86H38Z',u('ac'))+L('M10 90q10-8 20 0t20 0t20 0t20 0','#f0962a',4)+C(24,76,3,'#f0962a')+C(80,70,2.400,'#f0962a')+C(20,66,2,'#f0962a');
 const k=['','','blanc','noir','ac','rouge','noir','blanc'][i];
 const mot=(x,z,k)=>`<g transform="translate(${x} 0) scale(${z})">${P('M-22 14Q0 2 22 14L20 44Q0 52-20 44Z',u(k))}${L('M-16 18Q0 10 16 18','#fff',3,'opacity=".6"')}${R(-20,32,40,6,2,u(i>5?'or':'ac'))}${P('M-8 48H8L6 76H-6Z',u('ac'))}${P('M-14 70H14L10 78H-10Z',u('noir'))}${E(0,86,6,5,u('or'))}${P('M0 86Q-18 74-16 90ZM0 86Q18 98 16 82Z',u('or'))}</g>`;
 if(i===7)return mot(32,.92,'noir')+mot(68,.92,'noir')+eclat(84,12,6);
 if(i===8)return P('M14 34Q40 18 70 28L88 36V68L70 76Q40 86 14 70Z',u('rouge'))+E(16,52,9,19,u('noir'))+E(16,52,5,11,u('ac'))+E(88,52,6,16,u('noir'))+L('M26 34q20-8 42-2','#fff',3,'opacity=".6"')+R(34,46,40,7,3,u('blanc'))+L('M92 46h7M92 54h8M92 62h5','#57b7dc',3);
 if(i===9)return P('M62 40Q96 52 62 66Z','#f2a02a')+P('M62 45Q84 52 62 60Z','#fff0a0')+P('M10 30Q34 20 62 34V70Q34 84 10 74Z',u('ac'))+E(13,52,11,23,u('noir'))+[0,1,2,3,4,5,6,7].map(j=>L(`M13 52L${13+Math.cos(j*.785)*9} ${52+Math.sin(j*.785)*20}`,'#aebccb',2)).join('')+C(13,52,4,u('or'))+L('M26 30v46M46 30v46',u('noir'),2,'opacity=".6"')+L('M22 34q18-6 36 2','#fff',3,'opacity=".7"');
 return mot(52,i===2?.82:i===3?.9:1,k)+(i===2?L('M36 20L12 10',u('noir'),5):i===3?L('M34 22L10 18',u('ac'),5):'')+(i===6?eclat(80,16,7):'')},
folies(i){return[
 L('M16 84h68',u('bois'),7)+P('M38 74Q26 42 46 22Q66 8 72 30Q78 58 56 76Z',u('vert'))+P('M40 70Q32 50 46 40Q58 54 50 76Z',u('bleu'))+P('M42 74L30 96 50 80Z',u('rouge'))+C(58,28,11,'#fff')+oeil(60,28,4)+P('M68 24q16 2 8 20-2-10-12-10z',u('or'))+L('M48 74v10M58 74v10','#8c9aa8',3),
 P('M28 90Q18 52 40 44H62Q82 54 74 90Z','#f0962a')+C(50,36,22,'#f0962a')+P('M30 26L28 4 46 17ZM70 26L72 4 54 17Z','#f0962a')+P('M32 20L31 10 40 17ZM68 20L69 10 60 17Z','#f5b0a0')+E(50,46,13,9,'#fff0dc')+oeil(41,32,4)+oeil(59,32,4)+P('M47 41h6l-3 4z','#d5473f')+L('M36 45L16 42M36 49L18 52M64 45L84 42M64 49L82 52','#fff',1.4)+L('M76 88q20-4 14-30','#f0962a',9)+L('M38 62h8M56 70h9','#c9701c',3),
 L('M22 30L68 88M78 46L30 88',u('bois'),7)+L('M18 24L66 70H92',u('cuir'),5)+P('M20 26L64 68H86L82 76H58L14 32Z',u('rouge'))+L('M27 33L68 72','#fff',4)+L('M82 46V12',u('ac'),3)+P('M62 16Q82 0 98 16Z',u('rouge')),
 P('M10 52H90L82 88H18Z',u('bois'))+[28,42,56,70].map(x=>L(`M${x} 54v32`,'#f0cc90',2,'opacity=".5"')).join('')+E(50,52,40,12,u('blanc'))+E(50,52,33,8,u('eau'))+[[34,48,4],[46,44,5],[60,49,3],[66,45,2]].map(([x,y,r])=>C(x,y,r,'#fff','opacity=".9"')).join('')+L('M32 30q-7-8 0-16M50 28q-7-8 0-16M68 30q-7-8 0-16','#dff2ff',3,'opacity=".8"'),
 L('M66 34V18h12','#8c9aa8',5)+P('M42 42V30h30v12z',u('or'))+E(50,58,40,24,u('or'))+P('M12 50L2 40v36l10-10Z','#a86f14')+C(34,58,9,u('eau'),'stroke="#fff6d0" stroke-width="3"')+C(58,58,9,u('eau'),'stroke="#fff6d0" stroke-width="3"')+C(78,56,6,u('eau'),'stroke="#fff6d0" stroke-width="2.4"')+L('M24 40q26-10 52 0','#fff',3,'opacity=".6"'),
 L('M10 20H90',u('noir'),4)+L('M50 20v14',u('ac'),5)+P('M22 56Q24 34 52 34Q74 34 74 58Q74 74 50 74Q26 74 22 56Z',u('rouge'))+P('M50 38Q70 38 72 56H50Z',u('eau'))+L('M26 52L4 44',u('rouge'),8)+E(5,44,4,14,u('ac'))+L('M36 74v10M64 74v10M22 86h58',u('noir'),4),
 P('M4 92Q20 74 50 76T96 92Z','#7a8a96')+P('M36 78L42 30H58L64 78Z',u('blanc'))+P('M40 46h20l1 10H39zM38 64h24l1 10H37z',u('rouge'))+R(40,18,20,12,2,u('or'))+P('M36 18L50 6 64 18Z',u('rouge'))+P('M40 22L4 10v24ZM60 22l36-12v24Z','#fff0a0','opacity=".55"'),
 P('M4 62H96L80 84H22Z',u('blanc'))+P('M10 72H88L80 84H22Z',u('bleu'))+P('M22 62L30 46H72L84 62Z',u('blanc'))+P('M36 46l8-14h20l8 14z',u('blanc'))+L('M34 54h38M46 39h20','#14507c',5,'stroke-dasharray="7 3"')+L('M56 32V14M56 16l14 6-14 4',u('or'),3)+L('M2 90q12-8 24 0t24 0t24 0t24 0','#57b7dc',3)+L('M24 66h60',u('or'),2),
 E(50,76,48,18,u('eau'))+E(50,72,36,11,'#f7e2ae')+E(46,68,22,8,u('vert'))+L('M54 68Q64 46 58 26','#8a5530',5)+[[-30,4],[-18,-12],[4,-16],[24,-6],[26,10]].map(([x,y])=>L(`M58 26Q${58+x*.6} ${26+y-10} ${58+x} ${26+y+6}`,'#2f9a5a',5)).join('')+R(26,56,18,14,1,u('blanc'))+P('M23 57l12-11 12 11z',u('rouge'))+C(84,18,10,u('or'))+L('M70 80l10-2','#fff',2),
 C(50,44,42,'#8ff0e0','opacity=".16"')+L('M50 34V96',u('or'),6)+L('M20 14Q18 46 50 46T80 14M50 46V8',u('or'),7)+P('M20 2l-9 18h18zM50-2l-9 18h18zM80 2l-9 18h18z',u('or'))+R(42,44,16,9,3,u('or'))+C(50,48,4,u('rubis'))+C(50,92,5,u('rubis'))+eclat(14,58,8,'#f2c24e')+eclat(84,62,7,'#8ff0e0')+eclat(68,82,5,'#f2c24e')][i]}};

/* un dégradé ne se peint pas sur un trait parfaitement droit : couleur pleine dans ce cas */
{const L0=L,PLEIN={or:'#e6ae32',ac:'#b4c0cc',noir:'#2a303c',rouge:'#c93f31',bois:'#9c6e28',bleu:'#2b80b8',vert:'#2c9a5c',blanc:'#eef2f6',cuir:'#9a6a3c',eau:'#57b7dc',rubis:'#d8406a'};
L=(d,s,...r)=>L0(d,/^M[\d.\- ]+[VvHh][\d.\- ]+$/.test(d)&&/^url\(#(\w+)\)$/.test(s)?PLEIN[s.slice(5,-1)]||'#999':s,...r);}
/* une vraie canne : blank effilé, liège, porte-moulinet, anneaux ligaturés, fil, bouchon */
ART.cannes=i=>{const [c1,c2,lig]=[['#d8bd74','#8a7434','#6e4a1c'],['#ecc878','#9c6e28','#c93f31'],['#8fd4f6','#1f6fa6','#fff2c0'],['#8fe0ae','#1f7a4c','#fff2c0'],['#6b7486','#161b25','#d9a84a'],['#f4806a','#8a1e17','#f2d27a'],['#eef4f9','#6e8294','#2b80b8'],['#ffffff','#1d5f96','#c93f31'],['#fff3a8','#b87d0c','#fff8d8'],['#8ff4e0','#0f7a84','#ffd860']][i];
 const A=[18,84],B=[91,9],dx=B[0]-A[0],dy=B[1]-A[1],n=Math.hypot(dx,dy),nx=-dy/n,ny=dx/n,pt=(t,o=0)=>[A[0]+dx*t+nx*o,A[1]+dy*t+ny*o],f=p=>p[0].toFixed(1)+' '+p[1].toFixed(1),larg=t=>3.6-2.7*t+(i>6?.5:0);
 const bande=(t0,t1,w0,w1,col)=>P(`M${f(pt(t0,w0))}L${f(pt(t1,w1))}L${f(pt(t1,-w1))}L${f(pt(t0,-w0))}Z`,col);
 let s='';if(i>=8)s+=C(52,48,40,i===9?'#7ff0e0':'#ffd860','opacity=".13"');
 s+=bande(.2,1,larg(.2),larg(1),c2)+L(`M${f(pt(.2,larg(.2)*.45))}L${f(pt(1,larg(1)*.4))}`,c1,1.5);
 if(i<=1)for(const t of[.34,.55,.76])s+=bande(t-.008,t+.008,larg(t)+1,larg(t)+1,'#6e4a1c');
 /* la poignée */
 const liege=i>6?'#24466e':'#d9a96a';
 s+=bande(-.06,.07,5.6,5.2,liege)+bande(.07,.13,3.6,3.6,u(i>=8?'or':'ac'))+bande(.13,.2,5,4.2,liege)+bande(-.085,-.055,6,6,u('or'))+bande(.066,.078,5.6,5.6,u('or'))+bande(.198,.215,4.6,4.4,u('or'));
 if(i<=6)for(let k=0;k<9;k++){const p=pt(-.045+k*.027,(k%3-1)*2.4);s+=C(p[0],p[1],.8,'#8a5c2c','opacity=".7"')}
 /* le moulinet monté */
 {const p=pt(.1,9),q=pt(.1,3);s+=L(`M${f(q)}L${f(p)}`,u('ac'),3)+C(p[0],p[1]+1,7.5,u(['bois','ac','bleu','vert','noir','rouge','ac','bleu','or','or'][i]))+C(p[0],p[1]+1,4.4,'#fff','opacity=".8"')+C(p[0],p[1]+1,2.6,u('noir'))+L(`M${p[0]} ${p[1]+1}l7 7`,u('ac'),2.2)+C(p[0]+8,p[1]+9,2.6,u(i>=7?'rubis':'noir'))}
 /* les anneaux et le fil */
 let fil=`M${f(pt(.14,8))}`;for(const t of[.36,.53,.68,.82,.94,1]){const p=pt(t,larg(t)+4.2-t*2),b=pt(t,larg(t)*.6);fil+=`L${f(p)}`;s+=L(`M${f(b)}L${f(p)}`,u('ac'),1.3)+C(p[0],p[1],2.9-t*1.3,'none',`stroke="url(#${i>=8?'or':'ac'})" stroke-width="1.5"`)+bande(t-.028,t-.006,larg(t)+.5,larg(t)+.5,lig)}
 s+=L(fil,'#f4fbff',.7)+L(`M${f(pt(1,3))}Q100 34 85 62`,'#f4fbff',.8)+E(85,67,5,8,u('rouge'))+P('M80.400 64Q85 55 89.600 64Z','#fff')+L('M85 55v-5M85 75v6q0 6-5.500 4.500',u('ac'),1.6);
 if(i===7)s+=bande(.25,.3,4,3.9,'#fff')+bande(.3,.35,3.9,3.8,'#c93f31');
 if(i>=7){const p=pt(.165,0);s+=C(p[0],p[1],3,u('rubis'))}
 if(i>=8)s+=eclat(62,22,8)+eclat(36,44,5)+eclat(92,30,4)+eclat(14,62,4);
 if(i===9)s+=L('M84 4l7 5 8-4M91 9l1-10',u('or'),2.8)+C(91,9,3.4,u('rubis'));return s};
/* de vrais moulinets : spinning (pied, carter, bobine filée, anse, manivelle) et tambour tournant */
ART.moulinets=i=>{const k=['bois','ac','bleu','ac','noir','rouge','noir','blanc','blanc','or'][i],a=i>=7?'or':i===0?'cuir':'ac',fil=['#e3d3b0','#cfeaf7','#8fe06a','#f0b060','#f2d23a','#eef6fb','#ff8a5a','#c98ae0','#8ff0e0','#c93f31'][i];
 let s='';if(i>=8)s+=C(50,52,42,i===9?'#ffd860':'#cfeaff','opacity=".13"');
 if([4,5,6,9].includes(i)){
  s+=R(26,76,48,7,3.5,u('ac'))+R(44,66,12,12,3,u('ac'));
  s+=R(30,34,40,34,6,u('noir'));for(let y=38;y<66;y+=3)s+=L(`M31 ${y}H69`,fil,2.2);s+=R(31,35,38,9,4,'#fff','opacity=".25"');
  s+=L('M34 30H66M34 70H66',u('ac'),4);
  for(const x of[24,76])s+=E(x,51,13,27,u(k))+E(x,51,9,21,'none',`stroke="url(#${a})" stroke-width="2.500"`)+E(x,51,4,9,u(a));
  s+=L('M78 51L90 34M78 51L66 68',u(a),4.6)+E(91,31,5,8,u(i>=7?'rubis':'noir'),'transform="rotate(30 91 31)"')+E(65,71,5,8,u(i>=7?'rubis':'noir'),'transform="rotate(30 65 71)"')+C(78,51,6,u(a))+C(78,51,2,'#2a303c');
  for(let j=0;j<5;j++){const t=j*1.2566-1.57;s+=L(`M78 51l${Math.cos(t)*10} ${Math.sin(t)*10}`,u(a),2.4)}
  if(i===6)s+=R(36,14,28,15,4,u('noir'))+R(39,17,22,8,2,'#0d3b2e')+L('M42 21h10','#7dff9a',2);
  if(i===9)s+=C(24,51,4,u('rubis'))+eclat(16,20,7)+eclat(60,14,5)+eclat(88,78,5);
  return s}
 s+=R(20,8,44,7,3.5,u(a))+L('M42 14Q40 30 40 44',u(a),8);
 s+=E(38,54,19,21,u(k))+E(38,54,12,14,'none',`stroke="url(#${a})" stroke-width="2.200"`);
 s+=R(50,40,10,30,4,u(a))+R(58,36,22,38,4,u('noir'));for(let y=39;y<72;y+=2.8)s+=L(`M60 ${y}Q69 ${y+1.6} 78 ${y}`,fil,1.9);
 s+=R(60,37,6,36,2,'#fff','opacity=".28"')+E(81,55,6,21,u(k))+E(82,55,4,16,u(a))+R(85,49,7,12,3,u(k))+E(58,55,4,22,u(k));
 s+=L('M56 33C74 12 96 30 90 54',u('ac'),2.6)+C(56,33,3.4,u(a))+C(90,54,2.6,u(a));
 s+=C(38,55,7.5,u(a))+L('M38 55L20 76L14 76',u(a),5)+R(4,69,11,17,5.5,u(i>=7?'rubis':i===0?'bois':'noir'))+C(38,55,2.6,'#2a303c');
 for(let j=0;j<6;j++){const t=j*1.047+.4;s+=C(38+Math.cos(t)*15,54+Math.sin(t)*17,1.3,'#14283a','opacity=".45"')}
 if(i>=7)s+=eclat(24,28,7)+eclat(78,22,5)+eclat(86,84,4);return s};
