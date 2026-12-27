/* les poissons du premier lieu de pêche : ce qu'ils valent, comment ils se battent, et comment on les peint.
   Le corps est peint point par point (volume, écailles, motifs, reflets), les nageoires et la tête au trait fin. Aucun contour. */
(function(){
/* n: nom · cm: tailles · prix · force 0-1 (le combat) · zone · w: poids d'apparition · rar 0 à 4 · g: gestes du combat · a: la peinture */
const E={};
const P=(id,n,cm,prix,force,zone,w,rar,g,mot,a)=>{E[id]={n,cm,prix,force,zone,w,rar,g,mot,a,rare:rar>=3?1:0}};

/* ----- en surface ----- */
P(0,'Sardine',[12,24],6,.12,'surf',40,0,[],'Elle a ameuté tout le banc.',{H:21,V:21,front:.34,ec:3.4,dos:'#1d5a86',flanc:'#bcdcea',ventre:'#f7fbfc',nag:'#86b4c8',argent:1,irid:1,m:[['points',{v:-.3,n:9,r:2,c:'#173a5a',u:[.3,.74]}]],d:[[-6,26,17,'mo']],an:[[-58,-30,9,'mo']],q:'f',er:8});
P(17,'Anchois',[9,19],7,.1,'surf',34,0,[],'Sur une pizza, il finit toujours.',{H:15,V:14,front:.3,my:5,ec:3,dos:'#1f665c',flanc:'#cfe0e2',ventre:'#f8fbfa',nag:'#8ab4ac',argent:1,irid:1,bouche:'fendue',m:[['bande',{v:-.02,l:.2,c:'#eef8ff',a:.9}],['bande',{v:-.3,l:.09,c:'#163e48',a:.7}]],d:[[-10,20,13,'mo']],an:[[-52,-24,8,'mo']],q:'f',er:7.6,ex:70});
P(18,'Athérine',[6,15],5,.08,'surf',22,0,[],'Petite, transparente, vexée.',{H:13,V:14,front:.3,ec:3,dos:'#6f8a5e',flanc:'#d6e6cc',ventre:'#f6faee',nag:'#b8cca0',argent:.6,m:[['bande',{v:0,l:.17,c:'#f8ffff',a:.95}],['points',{v:-.55,n:22,r:1,c:'#3a4a2a'}]],d:[[10,24,11,'ep'],[-30,-6,10,'mo']],an:[[-40,-10,9,'mo']],q:'f',er:7.6});
P(10,'Maquereau',[20,42],10,.25,'surf',26,0,['gauche','droite'],'Rayé comme ta marinière.',{H:24,V:23,front:.26,ped:6,ec:0,dos:'#0f7a72',flanc:'#b6e0d8',ventre:'#f7fbf7',nag:'#4f948c',argent:1,irid:.6,m:[['zebre',{c:'#06303c',n:13,a:.85}]],d:[[6,34,18,'ep'],[-38,-16,11,'mo']],an:[[-44,-20,10,'mo']],finlets:'#3f8a82',q:'f',er:9});
P(22,'Bogue',[14,34],9,.2,'surf',24,0,['gauche'],'De grands yeux, zéro jugeote.',{H:23,V:22,front:.4,ec:4.4,dos:'#6a7a34',flanc:'#dfe6cc',ventre:'#fbfbf2',nag:'#b8ac5c',argent:.8,m:[['lignes',{v:[-.42,-.16,.1,.34],l:.035,c:'#c99a22',a:.8}],['tache',{u:.69,v:.12,rx:3,ry:4,c:'#2a2414'}]],d:[[-32,40,13,'ep']],an:[[-52,-22,9,'mo']],q:'f',er:11.5});
P(24,'Oblade',[16,34],16,.28,'surf',15,1,['droite','gauche'],'La tache au derrière, c’est sa signature.',{H:30,V:29,front:.48,ec:4.8,dos:'#3e5c74',flanc:'#cfdde4',ventre:'#f8fafa',nag:'#6a8496',argent:.9,m:[['lignes',{v:[-.5,-.3,-.1,.1,.3],l:.018,c:'#4a6070',a:.45}],['tache',{u:.07,v:-.05,rx:9,ry:11,c:'#0c141e',bord:'#ffffff'}]],d:[[-42,30,16,'ep']],an:[[-52,-18,13,'mo']],q:'f',er:11.5});
P(23,'Saupe',[18,48],18,.34,'surf',14,1,['gauche','droite'],'Elle broute, elle digère, elle tire.',{H:29,V:29,front:.62,ec:4.6,dos:'#55707c',flanc:'#c8d8d6',ventre:'#eef2ea',nag:'#98a476',argent:.7,m:[['lignes',{v:[-.56,-.38,-.2,-.02,.16,.34,.52],l:.04,c:'#d9aa1c',a:.85}],['tache',{u:.68,v:.14,rx:2.5,ry:4,c:'#1a1c18'}]],d:[[-40,34,13,'ep']],an:[[-54,-18,11,'mo']],q:'f',er:9});
P(25,'Chinchard',[18,45],14,.3,'surf',16,1,['droite','gauche'],'Il a une fermeture éclair sur le flanc.',{H:24,V:22,front:.36,ped:5.5,ec:3.2,dos:'#3a6a5e',flanc:'#bcd2d2',ventre:'#f4f8f6',nag:'#7a9a8c',argent:1,irid:1,m:[['carene',{c:'#c8b060'}],['tache',{u:.71,v:-.3,rx:3.6,ry:4.4,c:'#101a1c'}]],d:[[10,30,20,'ep'],[-52,-4,11,'mo']],an:[[-52,-12,9,'mo']],q:'c',er:11});
P(26,'Mulet',[25,65],20,.45,'surf',13,1,['saut','gauche'],'Il connaît le port mieux que toi.',{H:25,V:26,front:.3,chin:.6,ec:6,dos:'#4a5a62',flanc:'#aebcc0',ventre:'#eef0ea',nag:'#6c7c82',argent:.7,m:[['lignes',{v:[-.44,-.24,-.04,.16,.36],l:.05,c:'#46545c',a:.5}]],d:[[2,24,17,'ep'],[-44,-22,13,'mo']],an:[[-46,-22,13,'mo']],q:'f',er:8,iris:'#d8a838'});
P(27,'Orphie',[35,80],34,.45,'surf',7,2,['saut','saut','droite'],'Une aiguille avec des arêtes vertes.',{H:10.5,V:10.5,n:62,xm:-4,ped:4.5,front:.5,my:0,ec:2.6,dos:'#0e6a64',flanc:'#aed8d4',ventre:'#f4faf8',nag:'#4a9a90',argent:1,irid:1.4,bouche:'bec',bec:134,d:[[-60,-34,11,'mo']],an:[[-60,-34,10,'mo']],q:'f',qt:.72,er:6.4,ex:52,uo:.8});
P(45,'Poisson volant',[18,42],42,.4,'surf',5,2,['saut','saut','saut'],'Il a voulu finir dans l’avion.',{H:19,V:18,front:.34,ec:4,dos:'#173a86',flanc:'#9ec4ea',ventre:'#f4f8fc',nag:'#4a7ac8',argent:1,irid:1.3,d:[[-46,-20,11,'mo']],an:[[-48,-26,9,'mo']],q:'v',aile:'volant',er:10});
P(47,'Bonite',[35,80],75,.7,'surf',6,2,['gauche','droite','bas'],'Un obus avec des rayures.',{H:30,V:28,front:.3,ped:5,ec:0,dos:'#10386e',flanc:'#a6c4dc',ventre:'#f2f6f8',nag:'#2e5a8e',argent:1,irid:1.2,m:[['obliques',{c:'#06183a',v:.02}]],d:[[2,40,17,'ep'],[-34,-12,16,'faux']],an:[[-38,-16,14,'faux']],finlets:'#2e5a8e',q:'c',er:9});
P(50,'Coryphène',[50,130],220,.82,'surf',2.6,3,['saut','saut','gauche','droite'],'Verte, or, bleue. Et pressée.',{H:36,V:23,front:1,xm:46,chin:.3,my:8,ped:5,ec:3,dos:'#0a7a6c',flanc:'#c8d832',ventre:'#f8e868',nag:'#1466b8',irid:1.4,lim:-.35,m:[['points',{n:70,r:1.6,c:'#1468c8',v:0,etale:.9}]],d:[[-66,68,19,'long']],an:[[-62,-6,10,'mo']],q:'c',qt:1.1,er:8.4,ex:72,ey:2});
P(14,'Espadon',[110,200],450,.95,'surf',1.2,4,['saut','saut','gauche','droite'],'Gare à la pointe.',{H:27,V:23,n:66,front:.34,ped:5,ec:0,dos:'#1a2c5e',flanc:'#7890bc',ventre:'#e8eaf0',nag:'#2a3c70',argent:.8,irid:.9,bouche:'rostre',bec:138,d:[[0,40,36,'faux']],an:[[-40,-20,13,'faux']],q:'c',qt:1.15,er:10,ex:46});
P(52,'Poisson-lune',[60,200],600,.86,'surf',.7,4,['bas','droite','gauche'],'Une demi-lune qui n’a rien demandé.',{forme:'lune',ec:0,dos:'#5a6e82',flanc:'#aebcc8',ventre:'#e6e8e4',nag:'#4c6074',argent:.5,m:[['marbre',{c:'#ffffff',a:.35,e:16}],['marbre',{c:'#2a3a4c',a:.25,e:9,d:7}]],er:8});

/* ----- entre deux eaux ----- */
P(1,'Girelle',[12,25],12,.2,'mi',20,0,['droite','gauche'],'Elle s’est maquillée pour toi.',{H:21,V:20,front:.3,ec:3.4,dos:'#1f7a4c',flanc:'#f29a3c',ventre:'#f8e8c0',nag:'#3fa89a',argent:.5,irid:1,lim:-.4,m:[['dents',{v:-.14,l:.2,c:'#ff6a20'}],['bande',{v:.14,l:.14,c:'#1f6ad0',a:.85}],['tache',{u:.62,v:.04,rx:10,ry:6,c:'#16205a'}]],d:[[-56,44,11,'long']],an:[[-58,-6,9,'mo']],q:'r',er:7.4});
P(21,'Castagnole',[7,15],6,.1,'mi',22,0,[],'Noire, ronde, toujours en bande.',{H:36,V:34,n:88,front:.52,ec:8,dos:'#1c1c2c',flanc:'#5a4a48',ventre:'#8c7668',nag:'#241c2c',argent:.3,irid:1,lim:-.3,ecaille:[20,16,28],d:[[-42,32,21,'ep']],an:[[-48,-12,19,'mo']],q:'f',er:11});
P(11,'Sar',[18,42],28,.4,'mi',16,1,['roche','roche','gauche'],'Toujours à se cacher dans les rochers.',{H:40,V:36,front:.66,ec:5,dos:'#587486',flanc:'#d4e0e4',ventre:'#f9faf8',nag:'#6a8290',argent:1,irid:.7,m:[['barres',{u:[.12,.24,.36,.48,.6],l:[9,4,8,4,8],c:'#1a2c40',a:.6}],['tache',{u:.05,v:0,rx:8,ry:12,c:'#101a28'}]],d:[[-46,36,17,'ep']],an:[[-52,-14,14,'mo']],q:'f',er:10});
P(31,'Marbré',[18,45],30,.42,'mi',13,1,['droite','roche'],'Dessiné à la règle par un notaire.',{H:30,V:25,n:96,front:.34,my:10,ec:4.4,dos:'#6a7c84',flanc:'#d8e0de',ventre:'#fbfbf6',nag:'#8a9296',argent:1,irid:.8,m:[['barres',{u:[.1,.17,.24,.31,.38,.45,.52,.59,.66],l:[3,1.8,3,1.8,3,1.8,3,1.8,2.6],c:'#26343e',a:.68}]],d:[[-48,34,16,'ep']],an:[[-52,-20,11,'mo']],q:'f',er:8.6,ex:66});
P(28,'Serran',[12,28],18,.26,'mi',16,1,['roche','droite'],'On lui a gribouillé des mots sur la tête.',{H:27,V:26,front:.3,ec:4,dos:'#8a4630',flanc:'#e8c498',ventre:'#f8e6c6',nag:'#e8b830',argent:.3,m:[['barres',{u:[.2,.32,.45,.57],l:[9,9,10,8],c:'#7a2c1c',a:.6}],['tache',{u:.42,v:.55,rx:15,ry:10,c:'#7a9ae0',a:.8}],['reseau',{c:'#2a8ac8',u:[.74,.99],e:7}]],d:[[-48,36,14,'ep']],an:[[-52,-20,13,'mo']],q:'d',er:9.6,levre:1});
P(29,'Crénilabre paon',[14,38],24,.3,'mi',12,1,['roche','gauche'],'Il s’habille pour le carnaval.',{H:31,V:29,front:.4,ec:6,dos:'#1c6450',flanc:'#62b48a',ventre:'#d8e4a8',nag:'#2a7a8a',argent:.3,irid:1.3,m:[['points',{n:46,r:2.4,c:'#e0503c',v:.05,etale:.7}],['points',{n:40,r:1.8,c:'#38b0f0',v:0,etale:.85,d:5}],['tache',{u:.76,v:-.22,rx:5,ry:6,c:'#10203c',bord:'#60d0ff'}],['tache',{u:.05,v:-.1,rx:6,ry:7,c:'#10203c',bord:'#60d0ff'}]],d:[[-52,38,15,'ep']],an:[[-56,-18,15,'mo']],q:'r',er:8,levre:1,iris:'#d86030'});
P(30,'Labre merle',[18,45],38,.45,'mi',8,2,['roche','roche','droite'],'Bleu nuit, grosses lèvres, gros caractère.',{H:30,V:30,front:.46,ec:6.4,dos:'#0e1c44',flanc:'#27487e',ventre:'#5a82a8',nag:'#14285a',argent:.2,irid:1.6,lim:-.2,m:[['points',{n:80,r:1.4,c:'#6ac8ff',v:0,etale:.9}],['marbre',{c:'#05081c',a:.4,e:13}]],d:[[-54,40,15,'ep']],an:[[-58,-16,16,'mo']],q:'r',er:8,levre:1.4,bord:'#4aa8f0'});
P(32,'Pageot',[18,48],36,.42,'mi',11,1,['gauche','droite'],'Rose, piqué de bleu, très content de lui.',{H:33,V:29,front:.56,ec:4.8,dos:'#c4506a',flanc:'#f4b0ae',ventre:'#fceee8',nag:'#e88490',argent:.8,irid:1,m:[['points',{n:34,r:1.7,c:'#2a8ae0',v:-.45,etale:.4}],['tache',{u:.705,v:-.05,rx:2.4,ry:15,c:'#c01c30',a:.8}]],d:[[-48,32,17,'ep']],an:[[-52,-20,11,'mo']],q:'f',er:10});
P(4,'Dorade royale',[28,65],55,.55,'mi',9,2,['roche','gauche','droite'],'Couronne dorée, sale caractère.',{H:44,V:34,front:.82,xm:14,ec:5,dos:'#2a4e6c',flanc:'#bcd2dc',ventre:'#fcfbf2',nag:'#6f909e',argent:1,irid:1,m:[['lignes',{v:[-.42,-.22,-.02,.18,.38],l:.016,c:'#7a94a4',a:.45}],['tache',{u:.71,v:-.34,rx:8,ry:11,c:'#141c2c',a:.85}],['tache',{u:.695,v:.04,rx:3,ry:8,c:'#d83c34',a:.75}],['arche',{u:.86,v:-.56,c:'#ffb000'}]],d:[[-48,36,19,'ep']],an:[[-54,-16,13,'mo']],q:'f',er:9.4,ex:64,levre:.8});
P(33,'Pagre',[25,70],85,.62,'mi',5.5,2,['roche','bas','gauche'],'Un front de boxeur, tout rose.',{H:45,V:34,front:.92,xm:16,ec:5.2,dos:'#a82c40',flanc:'#ee8886',ventre:'#fbe4da',nag:'#d85866',argent:.8,irid:1.1,m:[['points',{n:44,r:1.6,c:'#48a0f0',v:-.35,etale:.55}],['tache',{u:.06,v:-.45,rx:6,ry:5,c:'#fbe8e4'}]],d:[[-50,34,20,'ep']],an:[[-54,-18,14,'mo']],q:'f',er:9.6,ex:62,levre:.8});
P(5,'Loup',[36,90],70,.62,'mi',8,2,['saut','gauche','droite'],'Le patron de la côte.',{H:27,V:26,front:.26,my:7,ec:4,dos:'#31495e',flanc:'#aec0ca',ventre:'#f5f7f4',nag:'#5f7686',argent:1,irid:.6,m:[['tache',{u:.71,v:-.34,rx:3.6,ry:6,c:'#101a24',a:.8}]],d:[[2,34,20,'ep'],[-44,-18,15,'mo']],an:[[-46,-22,12,'mo']],q:'f',er:8.4,bouche:'fendue',levre:.7});
P(12,'Saint-Pierre',[30,60],90,.55,'mi',4,2,['haut','droite'],'Il a l’empreinte d’un pouce. Pas le tien.',{H:52,V:48,front:.55,xm:18,my:8,ped:7,ec:2.6,dos:'#6e6030',flanc:'#cfb96c',ventre:'#f0e6bc',nag:'#8a7a40',argent:.7,m:[['marbre',{c:'#5a4a1c',a:.3,e:14}],['lignes',{v:[-.3,0,.3],l:.05,c:'#8a7430',a:.35,onde:.1}],['tache',{u:.46,v:-.02,rx:14,ry:14,c:'#1a1820',bord:'#f4e8a8',gros:1}]],d:[[-14,40,26,'fil'],[-52,-18,14,'mo']],an:[[-54,-4,14,'mo']],q:'r',er:9.6,ex:66,levre:.8,bouche:'fendue'});
P(34,'Denti',[35,100],190,.8,'mi',2.8,3,['roche','gauche','droite','bas'],'Il sourit. Compte tes doigts.',{H:42,V:33,front:.86,xm:18,ec:5,dos:'#27507a',flanc:'#9cbed6',ventre:'#eef2f2',nag:'#c8a850',argent:1,irid:1.3,m:[['points',{n:80,r:1.5,c:'#1e48a0',v:-.3,etale:.65}]],d:[[-50,36,20,'ep']],an:[[-54,-20,13,'mo']],q:'f',er:9.6,ex:62,dents:1,levre:.8});
P(49,'Barracuda',[50,120],160,.76,'mi',3.2,3,['saut','gauche','droite'],'Des dents, et pas de patience.',{H:17,V:16,n:98,front:.14,chin:.2,my:4,ped:5.5,ec:3,dos:'#2e4a4c',flanc:'#a8bcb8',ventre:'#eef2ee',nag:'#5a7468',argent:1,m:[['obliques',{c:'#122426',v:-.05,n:14}]],d:[[2,20,17,'ep'],[-46,-28,13,'mo']],an:[[-46,-28,12,'mo']],q:'f',er:7.6,ex:62,bouche:'fendue',dents:1,uo:.68});
P(48,'Sériole',[50,150],240,.88,'mi',2.2,3,['gauche','droite','bas','droite'],'Cent kilos de mauvaise volonté.',{H:31,V:29,front:.56,ped:5.5,ec:2.6,dos:'#3a6270',flanc:'#bccccc',ventre:'#f2f4ee',nag:'#b8a448',argent:1,irid:.9,m:[['bande',{v:-.1,l:.12,c:'#e8b820',a:.8}],['masque',{c:'#8a6418'}]],d:[[10,28,11,'ep'],[-54,4,18,'faux']],an:[[-52,-14,12,'faux']],q:'c',er:8.6,ex:68});
P(46,'Baliste',[18,50],95,.6,'mi',3.4,3,['roche','haut','bas'],'Il a une gâchette sur la tête.',{H:44,V:41,n:94,xm:4,front:.18,chin:.2,my:6,ped:9,ec:6.4,dos:'#4a5c5a',flanc:'#98a89a',ventre:'#d8d8bc',nag:'#4a7a86',argent:.4,m:[['marbre',{c:'#2a3c44',a:.35,e:15}],['reseau',{c:'#e8e4c0',u:[.05,.62],e:9,a:.3}],['lignes',{v:[.6,.76],l:.045,c:'#3aa0e8',a:.7,onde:.06}]],d:[[34,44,24,'epine'],[-44,8,24,'mo']],an:[[-44,6,24,'mo']],q:'c',qt:.8,er:8,ex:58,ey:-19,uo:.66,bord:'#58c0e0',levre:1});
P(15,'Thon rouge',[90,200],320,.9,'mi',1.4,4,['gauche','droite','bas'],'Il tracte le bateau.',{H:38,V:36,front:.36,ped:4.5,ec:0,dos:'#0c2450',flanc:'#6482a4',ventre:'#eaeef0',nag:'#2a4a70',argent:1,irid:1.1,lim:-.2,m:[['bande',{v:-.2,l:.1,c:'#e8d080',a:.5}],['points',{n:40,r:2.2,c:'#ffffff',v:.55,etale:.3,a:.45}]],d:[[4,34,19,'ep'],[-28,-6,30,'faux']],an:[[-30,-10,26,'faux']],finlets:'#f0c432',q:'c',qt:1.15,er:9.4,carene_q:1});

/* ----- au fond ----- */
P(19,'Gobie',[6,18],8,.12,'fond',26,0,[],'Il a la tête de ton oncle Marcel.',{H:21,V:18,n:94,xm:46,front:.8,chin:.8,my:6,ped:8,ec:3.6,dos:'#5a4a2c',flanc:'#a89064',ventre:'#e8dcb4',nag:'#9a8458',m:[['marbre',{c:'#2c1c08',a:.55,e:9}],['points',{n:60,r:1.6,c:'#f4e8c0',v:0,etale:.8}]],d:[[10,34,19,'ep'],[-52,0,16,'mo']],an:[[-50,-8,13,'mo']],q:'r',er:9,ex:68,ey:-10,levre:1.2,grosse_pec:1});
P(20,'Blennie',[7,20],9,.14,'fond',16,1,[],'Une crête de punk, une bouche de mérou.',{H:24,V:18,n:88,xm:40,front:1,chin:.7,my:8,ped:7,ec:0,dos:'#4a5c28',flanc:'#94a050',ventre:'#e0d890',nag:'#7a8a3c',m:[['barres',{u:[.14,.3,.46,.62],l:[10,10,10,10],c:'#24340c',a:.55}],['points',{n:50,r:1.3,c:'#58d0e8',v:-.1,etale:.7}],['tache',{u:.76,v:-.15,rx:4,ry:5,c:'#14243c',bord:'#70d8f0'}]],d:[[-62,44,16,'long']],an:[[-58,-4,11,'mo']],q:'r',er:8.6,ex:72,ey:-11,levre:1.4,cirre:1,grosse_pec:1});
P(2,'Rouget',[14,32],22,.3,'fond',20,1,['roche'],'Il rougit, c’est mignon.',{H:27,V:22,front:.84,xm:30,my:11,ec:5.4,dos:'#b8342c',flanc:'#f08c68',ventre:'#fce6d6',nag:'#eca464',argent:.5,irid:.8,m:[['lignes',{v:[-.08,.22],l:.07,c:'#f8c82c',a:.75}],['bande',{v:-.32,l:.16,c:'#a81c20',a:.55}]],d:[[2,28,21,'ep'],[-44,-20,12,'mo']],an:[[-46,-24,9,'mo']],q:'f',er:8.4,ex:68,barbe:1});
P(3,'Rascasse',[18,45],30,.4,'fond',15,1,['roche','roche'],'Indispensable. Et ça pique.',{H:37,V:31,n:92,xm:28,front:.72,chin:.6,my:8,ec:4.4,dos:'#8a2a1c',flanc:'#d86038',ventre:'#f4bc90',nag:'#c04c30',argent:.1,m:[['marbre',{c:'#3a0c06',a:.55,e:12}],['marbre',{c:'#ffd8a8',a:.45,e:7,d:9}],['points',{n:40,r:1.6,c:'#2a0804',v:0,etale:.9}]],d:[[-30,44,30,'pic'],[-56,-32,17,'mo']],an:[[-52,-24,18,'mo']],q:'r',er:10.5,ex:62,ey:-13,levre:1.6,lambeaux:1,grosse_pec:1});
P(40,'Vive',[18,45],48,.46,'fond',6,2,['roche','gauche'],'Surtout, ne pose pas le pied dessus.',{H:22,V:22,n:94,xm:26,front:.3,chin:.9,my:-4,ped:7,ec:3.6,dos:'#8a7024',flanc:'#dcc878',ventre:'#f6eed0',nag:'#c8b060',argent:.6,m:[['obliques',{c:'#2a78b8',v:.2,n:18,a:.55,bas:1}],['points',{n:40,r:1.6,c:'#4a3408',v:-.5,etale:.4}]],d:[[26,42,22,'pic',{c:'#141008'}],[-60,20,12,'mo']],an:[[-60,8,11,'mo']],q:'d',er:7.6,ex:68,ey:-9,bouche:'haut'});
P(39,'Grondin',[20,50],44,.44,'fond',7,2,['roche','bas'],'Il grogne. Vraiment.',{H:31,V:22,n:96,xm:40,front:.8,chin:.3,my:10,ped:5.5,ec:2.8,dos:'#a83c2c',flanc:'#e88060',ventre:'#f8e0cc',nag:'#d86048',argent:.5,m:[['marbre',{c:'#6a1808',a:.3,e:13}]],d:[[14,36,24,'ep'],[-54,8,12,'mo']],an:[[-52,2,11,'mo']],q:'d',aile:'grondin',er:9.6,ex:66,ey:-12,pattes:1});
P(43,'Merlu',[30,90],55,.55,'fond',7,2,['bas','gauche'],'Surgelé, il faisait moins le malin.',{H:22,V:22,n:98,xm:36,front:.3,chin:.5,my:5,ped:5,ec:3,dos:'#4a5660',flanc:'#aab6bc',ventre:'#eef0ec',nag:'#68747c',argent:.9,d:[[18,38,19,'ep'],[-62,8,12,'mo']],an:[[-62,-4,11,'mo']],q:'d',er:9.6,ex:68,bouche:'fendue',dents:1,levre:.6});
P(36,'Sole',[20,55],65,.42,'fond',6,2,['colle','roche'],'Elle te regarde de travers. Des deux yeux.',{forme:'sole',H:40,V:38,ec:2.6,dos:'#5a4024',flanc:'#9a7848',ventre:'#8a6a40',nag:'#6a5030',plat:1,m:[['marbre',{c:'#2a1806',a:.5,e:13}],['points',{n:70,r:2,c:'#e8cc90',v:0,etale:.9}],['points',{n:26,r:3,c:'#201004',v:0,etale:.7,d:11}]],er:6});
P(7,'Congre',[70,180],80,.72,'fond',5.5,2,['roche','gauche','droite'],'Ça, c’est pas une ficelle.',{forme:'anguille',T:21,ec:0,dos:'#262e3c',flanc:'#64707e',ventre:'#c8ccc8',nag:'#343e4e',argent:.5,m:[['marbre',{c:'#10141e',a:.35,e:10}]],er:8.4});
P(51,'Roussette',[35,80],90,.6,'fond',4.5,2,['bas','gauche','droite'],'Un petit requin qui a l’air de dormir.',{forme:'requin',H:21,V:17,n:96,ec:1.8,dos:'#8a6a44',flanc:'#c8a878',ventre:'#f0e6d0',nag:'#8a6c48',m:[['marbre',{c:'#5a3c1c',a:.35,e:18}],['points',{n:110,r:1.7,c:'#2c1a0c',v:-.15,etale:.75}]],er:6.6});
P(44,'Hippocampe',[6,16],120,.1,'fond',2.4,3,[],'Il s’est accroché à l’hameçon par politesse.',{forme:'cheval'});
P(35,'Corb',[25,70],130,.7,'fond',3.6,3,['roche','roche','droite'],'Le bossu chic des rochers.',{H:45,V:28,n:92,xm:16,front:.75,chin:.2,my:8,ec:5,dos:'#2e2420',flanc:'#8a7050',ventre:'#d8c498',nag:'#2a1e14',argent:.3,irid:.5,m:[['lignes',{v:[-.5,-.25,0,.25],l:.02,c:'#e8c060',a:.35,onde:.04}]],d:[[-4,38,26,'ep'],[-56,-6,17,'mo']],an:[[-46,-20,18,'mo']],q:'r',er:9.6,ex:66,blanc:1});
P(38,'Raie bouclée',[40,110],150,.72,'fond',3,3,['colle','colle','haut'],'Une crêpe qui plane.',{forme:'raie',ec:0,dos:'#7a5c38',flanc:'#a8865a',ventre:'#8c6c46',nag:'#6a5030',plat:1,m:[['marbre',{c:'#3a2408',a:.45,e:14}],['points',{n:46,r:2.6,c:'#f4e0ac',v:0,etale:.9}],['points',{n:70,r:1.3,c:'#1c0c02',v:0,etale:.95,d:3}]],er:6});
P(37,'Turbot',[30,90],170,.66,'fond',2.8,3,['colle','roche','colle'],'Carré, plat, hors de prix.',{forme:'sole',H:64,V:62,n:84,ec:0,dos:'#6a5a38',flanc:'#a89468',ventre:'#948258',nag:'#74643e',plat:1,m:[['marbre',{c:'#33270e',a:.5,e:12}],['points',{n:130,r:2.4,c:'#2e2008',v:0,etale:.92}],['points',{n:70,r:1.8,c:'#f0e0b0',v:0,etale:.92,d:6}]],er:6.2});
P(41,'Baudroie',[30,120],200,.75,'fond',2.4,3,['roche','colle','bas'],'Moche comme un lundi. Délicieuse.',{forme:'baudroie',ec:0,dos:'#4a3620',flanc:'#8a6c44',ventre:'#d4bc90',nag:'#5c442a',m:[['marbre',{c:'#1c0e02',a:.5,e:12}],['points',{n:60,r:1.8,c:'#e8d0a0',v:-.2,etale:.7}]],er:8});
P(42,'Murène',[50,150],180,.84,'fond',3,3,['roche','roche','gauche','droite'],'N’y mets pas les doigts. Jamais.',{forme:'anguille',T:23,murene:1,ec:0,dos:'#241608',flanc:'#4a3010',ventre:'#8a6c20',nag:'#2e1c08',argent:.2,m:[['marbre',{c:'#f4cc38',a:.9,e:11,seuil:.55}],['marbre',{c:'#f8e488',a:.7,e:5,d:13,seuil:.66}]],er:7});
P(13,'Mérou',[45,120],180,.82,'fond',3,3,['roche','roche','bas'],'Une armoire avec des lèvres.',{H:39,V:35,n:94,xm:26,front:.66,chin:.66,my:8,ped:11,ec:3.8,dos:'#3c2a18',flanc:'#806038',ventre:'#d0b07c',nag:'#4e3620',argent:.2,m:[['marbre',{c:'#160c02',a:.5,e:17}],['marbre',{c:'#f4dca4',a:.55,e:11,d:9,seuil:.58}],['points',{n:30,r:2,c:'#f8e8c0',v:0,etale:.8}]],d:[[-30,42,19,'ep'],[-56,-32,17,'mo']],an:[[-52,-24,19,'mo']],q:'r',er:10,ex:66,levre:2,grosse_pec:1,bord:'#e8c888'});
P(9,'Gégé, le roi du port',[150,200],2000,1,'fond',0,4,['roche','bas','gauche','droite','roche'],'Il a cassé la ligne de Pépé en 1974.',{H:43,V:38,n:94,xm:26,front:.68,chin:.7,my:8,ped:12,ec:5.4,dos:'#7a4206',flanc:'#e0a428',ventre:'#fbe490',nag:'#a86410',argent:.8,irid:1.6,m:[['marbre',{c:'#5a2a02',a:.4,e:17}],['points',{n:36,r:2.4,c:'#fff6c0',v:0,etale:.8}]],d:[[-30,42,20,'ep'],[-56,-32,18,'mo']],an:[[-52,-24,20,'mo']],q:'r',er:10,ex:66,levre:2.2,grosse_pec:1,bord:'#fff0a0',iris:'#d02818',couronne:1,cicatrice:1,barbe:2});
E[9].legende=1;E[9].rare=1;

/* ----- les surprises, hors des cinquante ----- */
P(6,'Poulpe',[30,85],60,.6,'fond',8,2,['colle','colle','haut'],'Huit bras, zéro envie de venir.',{forme:'poulpe'});
P(8,'Vieille botte',[26,46],1,.15,'fond',4,0,[],'Du 44. Pied droit.',{forme:'botte'});
P(16,'Coffre englouti',[40,60],220,.35,'fond',1.4,3,[],'Il sonne drôlement.',{forme:'coffre'});E[16].hors=1;

/* les cinquante, rangés comme dans le carnet : du plus courant au plus fou */
const ORDRE=[0,17,18,10,22,1,21,19,24,23,25,26,11,31,28,29,32,20,2,3,27,45,47,30,4,33,5,12,40,39,43,36,7,51,50,34,49,48,46,44,35,38,37,41,42,13,14,52,15,9];
const SURPRISES=[6,8];
const RARETES=['Commun','Peu commun','Rare','Épique','Légendaire'];

/* ================= la peinture ================= */
let g;
const rgb=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rgba=(h,a)=>'rgba('+rgb(h).join(',')+','+a+')';
const teinte=(h,k)=>'#'+rgb(h).map(v=>Math.round(k>0?v+(255-v)*k:v*(1+k)).toString(16).padStart(2,'0')).join('');
/* une couleur ramenée vers le gris, en hexadécimal */
const sourd=(h,q)=>{const c=rgb(h),m=c[0]*.3+c[1]*.59+c[2]*.11;return'#'+c.map(v=>Math.round(v+(m-v)*q).toString(16).padStart(2,'0')).join('')};
const lg=(x0,y0,x1,y1,c)=>{const d=g.createLinearGradient(x0,y0,x1,y1);c.forEach((v,i)=>d.addColorStop(i/(c.length-1),v));return d};
const rg=(x,y,r,a,b)=>{const d=g.createRadialGradient(x,y,0,x,y,r);d.addColorStop(0,a);d.addColorStop(1,b);return d};
const F=(d,f,al=1)=>{g.globalAlpha=al;g.fillStyle=f;g.fill(typeof d==='string'?new Path2D(d):d);g.globalAlpha=1};
const S=(d,c,w,al=1)=>{g.globalAlpha=al;g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke(typeof d==='string'?new Path2D(d):d);g.globalAlpha=1};
const O=(x,y,r,f,al=1)=>{g.globalAlpha=al;g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.globalAlpha=1};
const El=(x,y,a,b,f,al=1,rot=0)=>{g.globalAlpha=al;g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill();g.globalAlpha=1};
const dans=(d,f)=>{g.save();g.clip(typeof d==='string'?new Path2D(d):d);f();g.restore()};
let s=3;const al=()=>{s=(s*16807)%2147483647;if(s<=0)s+=2147483646;return s/2147483647},U=(a,b)=>a+al()*(b-a);
const borne=(v,a,b)=>v<a?a:v>b?b:v,lisse=(a,b,x)=>{const t=borne((x-a)/(b-a),0,1);return t*t*(3-2*t)};
const hach=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const bruit=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hach(i,j),b=hach(i+1,j),c=hach(i,j+1),d=hach(i+1,j+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v};
const fbm=(x,y)=>bruit(x,y)*.62+bruit(x*2.13+7,y*2.13+3)*.26+bruit(x*4.7+1,y*4.7+9)*.12;

/* ---------- les silhouettes ---------- */
function corpsChemin(a){const n=a.n||92,my=a.my??4,H=a.H,V=a.V,xm=a.xm??8,ped=a.ped??8,xp=-72,fr=a.front??.5,ch=a.chin??.45;
 return`M${n} ${my}C${n-(n-xm)*.03} ${my-H*fr} ${xm+(n-xm)*.56} ${-H} ${xm} ${-H}C${xm-(xm-xp)*.48} ${-H} ${xp+(xm-xp)*.24} ${-ped} ${xp} ${-ped}L${xp-7} ${-ped*1.02}L${xp-7} ${ped*1.02}L${xp} ${ped}C${xp+(xm-xp)*.26} ${ped} ${xm-(xm-xp)*.44} ${V} ${xm} ${V}C${xm+(n-xm)*.6} ${V} ${n-(n-xm)*.08} ${my+(V-my)*ch} ${n} ${my}Z`}
/* le serpent : la ligne du milieu ondule, l'épaisseur va de la queue à la tête */
const milieuA=x=>x>40?-2-3*lisse(40,100,x):-2+Math.sin((x-40)/30)*15*lisse(40,0,x);
const epaisA=(a,x)=>{const T=a.T;return x<-60?T*.14+T*.66*lisse(-124,-60,x):x<50?T*.8+T*.2*lisse(-60,20,x):T*(1-.56*lisse(50,104,x))};
function anguilleChemin(a){let h='',b=[];for(let x=-124;x<=104;x+=4){const c=milieuA(x),t=epaisA(a,x);h+=(h?'L':'M')+x+' '+(c-t);b.push('L'+x+' '+(c+t*(x>92?.8:1)))}return h+`Q112 ${milieuA(108)} 104 ${milieuA(104)+epaisA(a,104)*.8}`+b.reverse().join('')+'Z'}
function chemin(a){switch(a.forme){
 case'anguille':return anguilleChemin(a);
 case'lune':return'M94 6C92 -30 64 -62 16 -62C-20 -62 -52 -50 -60 -34C-66 -12 -66 12 -60 34C-52 52 -20 62 16 62C64 62 90 34 94 12Q97 9 94 6Z';
 case'sole':{const H=a.H,V=a.V,n=a.n||92;return`M${n} 2C${n} ${-H*.66} ${n*.56} ${-H} ${n*.1} ${-H}C-36 ${-H} -62 -22 -74 -8L-82 -8L-82 8L-74 8C-62 22 -36 ${V} ${n*.1} ${V}C${n*.56} ${V} ${n} ${V*.66} ${n} 2Z`}
 case'raie':return'M108 0C88 -8 70 -22 52 -40C36 -56 18 -74 6 -76C-4 -60 -16 -32 -40 -18C-50 -12 -56 -6 -66 -5L-132 -2L-132 2L-66 5C-56 6 -50 12 -40 18C-16 32 -4 60 6 76C18 74 36 56 52 40C70 22 88 8 108 0Z';
 case'baudroie':return'M100 -6C104 -18 90 -34 62 -40C30 -46 6 -30 -16 -20C-36 -13 -56 -8 -72 -8L-80 -8L-80 8L-72 8C-50 10 -32 18 -8 27C20 40 66 40 90 26C102 18 108 8 112 4C100 4 96 0 100 -6Z';
 case'requin':return'M96 4C98 -6 82 -18 52 -20C20 -24 -14 -16 -42 -10C-60 -7 -72 -7 -88 -7L-88 4C-72 5 -56 8 -40 10C-14 16 24 18 56 16C78 15 94 12 96 4Z';
 default:return corpsChemin(a)}}

/* ---------- le corps, point par point ---------- */
function peindreCorps(c,k,a){
 const W=c.width,H=c.height,m=document.createElement('canvas');m.width=W;m.height=H;const mq=m.getContext('2d');mq.setTransform(k,0,0,k,140*k,100*k);mq.fill(new Path2D(chemin(a)));
 const M=mq.getImageData(0,0,W,H).data,haut=new Float32Array(W),bas=new Float32Array(W);let x0=W,x1=0;
 for(let x=0;x<W;x++){let t=-1,b=-1;for(let y=0;y<H;y++)if(M[(y*W+x)*4+3]>110){if(t<0)t=y;b=y}if(t>=0){haut[x]=(t)/k-100;bas[x]=(b+1)/k-100;if(x<x0)x0=x;if(x>x1)x1=x}}
 const prof={haut:X=>haut[borne(Math.round((X+140)*k),x0,x1)],bas:X=>bas[borne(Math.round((X+140)*k),x0,x1)]};
 const img=g.createImageData(W,H),D=img.data;
 const dos=rgb(a.dos).map(v=>v*.82),flanc=rgb(a.flanc),ventre=rgb(a.ventre),lim=a.lim??-.1,n=a.n||92,xp=-72,Lg=n-xp,plat=a.plat,ec=(a.ec||0)*.84,irid=a.irid||0,argent=a.argent||0;
 const serpent=a.forme==='anguille',spec_=serpent?.26:plat?.09:.18+.2*argent;
 const uo=a.uo??(a.xm>30?.66:.72),tete=!plat&&!a.forme;
 const motifs=(a.m||[]).map(([t,o])=>({t,o,c:rgb(o.c),al:o.a??1,pts:t==='points'?semis(o,a,prof,xp,n):null}));
 for(let x=x0;x<=x1;x++){const X=(x+.5)/k-140,top=haut[x],bot=bas[x],mid=(top+bot)/2,demi=Math.max(.5,(bot-top)/2),u=(X-xp)/Lg;
  for(let y=Math.floor((top+100)*k)-1;y<=Math.ceil((bot+100)*k);y++){if(y<0||y>=H)continue;const i=(y*W+x)*4,A=M[i+3];if(!A)continue;
   const Y=(y+.5)/k-100,v=borne((Y-mid)/demi,-1,1);
   /* la robe : dos, flanc, ventre */
   let R,G,B;
   if(v<lim){const t=lisse(-.92,lim,v);R=dos[0]+(flanc[0]-dos[0])*t;G=dos[1]+(flanc[1]-dos[1])*t;B=dos[2]+(flanc[2]-dos[2])*t}
   else{const t=lisse(.16,.74,v);R=flanc[0]+(ventre[0]-flanc[0])*t;G=flanc[1]+(ventre[1]-flanc[1])*t;B=flanc[2]+(ventre[2]-flanc[2])*t}
   const mele=(cl,q)=>{if(q<=0)return;R+=(cl[0]-R)*q;G+=(cl[1]-G)*q;B+=(cl[2]-B)*q};
   /* les motifs */
   for(const p of motifs){const o=p.o;switch(p.t){
    case'bande':mele(p.c,lisse(o.l,o.l*.45,Math.abs(v-o.v-.04*u))*p.al*lisse(.02,.12,u)*lisse(.98,.8,u));break;
    case'lignes':for(const lv of o.v){const d=Math.abs(v-lv*(1-.12*(1-u))-(o.onde?Math.sin(X*.11+lv*9)*o.onde:0));if(d<o.l*1.8)mele(p.c,lisse(o.l*1.8,o.l*.6,d)*p.al*lisse(.76,.68,u))}break;
    case'barres':for(let j=0;j<o.u.length;j++){const d=Math.abs(X-(xp+o.u[j]*Lg)-v*v*5);if(d<o.l[j])mele(p.c,lisse(o.l[j],o.l[j]*.4,d)*p.al*lisse(.82,.05,v))}break;
    case'zebre':if(v<.04&&u<uo-.02){const t=(X+Math.sin(v*9+X*.09)*4+v*7)/(Lg*.6/o.n),f=Math.abs(t-Math.floor(t)-.5);mele(p.c,lisse(.2,.34,f)*lisse(.04,-.14,v)*p.al)}break;
    case'obliques':if((o.bas?v>-.4&&v<.6:v<o.v)&&u<uo-.02){const t=(X-v*demi*1.3)/(Lg/(o.n||12)),f=Math.abs(t-Math.floor(t)-.5);mele(p.c,lisse(.24,.4,f)*(o.bas?1:lisse(o.v,o.v-.2,v))*p.al)}break;
    case'marbre':{const e=o.e,q=fbm((X+(o.d||0)*13)/e,(Y+(o.d||0)*7)/e),se=o.seuil||.52;if(q>se-.06)mele(p.c,lisse(se-.06,se+.07,q)*p.al)}break;
    case'points':for(const q of p.pts){const dx=X-q[0];if(dx>q[2]+1||dx<-q[2]-1)continue;const d=Math.hypot(dx,(Y-q[1])*1.15);if(d<q[2]+.6)mele(p.c,lisse(q[2]+.6,q[2]*.55,d)*p.al)}break;
    case'tache':{const cx=xp+o.u*Lg,cy=mid+o.v*demi,d=Math.hypot((X-cx)/o.rx,(Y-cy)/o.ry);
      if(d<1.7){if(o.bord){const b=rgb(o.bord);mele(b,lisse(.34,0,Math.abs(d-(o.gros?1.22:1.3))-.06)*.9)}mele(p.c,lisse(1.12,.82,d)*p.al)}}break;
    case'reseau':if(u>o.u[0]&&u<o.u[1]&&v<.5){const q=fbm(X/o.e+3,Y/(o.e*.8)+5),d=Math.abs(q-.5);mele(p.c,lisse(.05,.012,d)*p.al)}break;
    case'masque':{const d=Math.abs((Y-mid+demi*.35)+(X-(xp+.82*Lg))*.62);if(X>xp+.6*Lg&&d<6)mele(p.c,lisse(6,2,d)*.75*lisse(.6,.68,u))}break;
    case'arche':{const cx=xp+o.u*Lg,cy=mid+o.v*demi,d=Math.abs(Math.hypot((X-cx+4)/1,(Y-cy-13))-14);if(X>cx-9&&Y<cy+9)mele(p.c,lisse(6.2,2.6,d)*lisse(14,8,Math.abs(X-cx+1)))}break;
    case'carene':{const vl=-.3+.34*lisse(.66,.36,u),d=Math.abs(v-vl);if(u<uo-.03&&d<.11){const dent=Math.abs((X/4.2)%1)>.5?1:.55;mele(p.c,lisse(.11,.03,d)*.8*dent);if(d<.035&&dent<1)mele([40,56,60],.5)}}break;}}
   /* les écailles : chacune prend la lumière à sa façon */
   let lu=0,eclat=0;
   if(ec){const force=(tete?lisse(uo+.02,uo-.1,u):1)*(1-.55*v*v*v*v)*lisse(.0,.08,u+.06);
    if(force>0){const eh=ec*.66,r0=Math.round(Y/eh),R2=ec*.66;let bx=-1e9,by=0,bi=0,bj=0;
     /* des écailles rondes qui se recouvrent : celle du côté de la tête passe dessus */
     for(let r=r0-1;r<=r0+1;r++){const dec=(r&1)*ec*.5,j0=Math.round((X+dec)/ec);for(let j=j0-1;j<=j0+1;j++){const cx=j*ec-dec,cy=r*eh,dx=X-cx,dy=Y-cy;if(cx>bx&&dx*dx+dy*dy<R2*R2){bx=cx;by=cy;bi=j;bj=r}}}
     if(bx>-1e9){const dx=(X-bx)/R2,dy=(Y-by)/R2,d=Math.sqrt(dx*dx+dy*dy),h=hach(bi,bj),bord=lisse(.62,.98,d)*lisse(.35,-.25,dx);
      lu=((h-.5)*.13-bord*.19+Math.max(0,1-Math.hypot(dx+.22,dy+.3)/.75)*.15)*force;
      if(h>.9&&v>-.5&&v<.45)eclat=Math.max(0,1-d/.7)*.4*force;
      if(a.ecaille)mele(a.ecaille,bord*.8*force)}}}
   else if(!plat){const q=fbm(X/2.2,Y/2.2);lu=(q-.5)*.14}
   /* le volume : la lumière vient d'en haut à gauche */
   const q_=(u-.52)*1.9,nx=q_*q_*q_*.42,ny=plat?v*v*v*.8:v*.95,nz=Math.sqrt(Math.max(.04,1-ny*ny-nx*nx*.5)),nn=1/Math.hypot(nx,ny,nz);
   const diff=Math.max(0,(-.24*nx-.64*ny+.73*nz)*nn),ref=Math.max(0,(-.13*nx-.38*ny+.915*nz)*nn),sp=Math.pow(ref,plat?10:30)*spec_;
   const grain=(hach(x>>1,y>>1)-.5)*.11+(fbm(X/3.4,Y/2.6)-.5)*.17;
   const lum=(plat?.56:.4)+(plat?.5:.68)*diff+lu+grain;
   R*=lum;G*=lum;B*=lum;
   if(argent&&!plat){const bd=Math.exp(-((v-.04)*(v-.04))/.03)*argent*(.55+.45*fbm(X/13,Y/5))*(tete?lisse(1,.8,u):1);R+=(232-R)*bd*.12;G+=(240-G)*bd*.13;B+=(246-B)*bd*.14}
   if(irid){const w=Math.exp(-((v+.26)*(v+.26))/.06)*irid,ph=u*8+v*3+fbm(X/11,Y/11)*4;R+=w*15*Math.sin(ph);G+=w*11*Math.sin(ph+2.1);B+=w*18*Math.sin(ph+4.2)}
   const br=sp*230*(.6+.8*fbm(X/9,Y/3))+eclat*120;R+=br;G+=br;B+=br*1.02;
   /* le reflet de la mer sous le ventre, le soleil sur l'échine */
   if(v>.74&&!plat){const t=lisse(.74,1,v)*.34;R+=(96-R)*t;G+=(204-G)*t;B+=(226-B)*t}
   if(v<-.84&&!plat){const t=lisse(-.84,-1,v)*.42;R+=(196-R)*t;G+=(232-G)*t;B+=(255-B)*t}
   /* l'opercule, la joue, la ligne du flanc */
   if(tete&&v>-.82&&v<.88){const xg=xp+uo*Lg+v*v*11-5,d=X-xg,f=lisse(.88,.55,Math.abs(v));
     if(d<0&&d>-7){const t=1-(1+d/7)*.34*f;R*=t;G*=t;B*=t}else if(d>=0&&d<2.6){const t=(1-d/2.6)*.34*f;R+=(255-R)*t;G+=(255-G)*t;B+=(255-B)*t}
     const d2=X-xg-13-v*v*3;if(Math.abs(d2)<1.3&&v>-.3&&v<.7){const t=1-.14*(1-Math.abs(d2)/1.3);R*=t;G*=t;B*=t}
     if(u<uo-.04&&u>.04){const vl=-.16-.14*Math.sin(u*4)+.08,dl=Math.abs(v-vl)*demi;if(dl<.9&&(X/3.2)%1<.7){const t=1-.22*(1-dl/.9);R*=t;G*=t;B*=t}}}
   const gris=R*.3+G*.59+B*.11;R+=(gris-R)*.13;G+=(gris-G)*.13;B+=(gris-B)*.11;
   D[i]=(R-128)*1.06+126;D[i+1]=(G-128)*1.06+126;D[i+2]=(B-128)*1.06+127;D[i+3]=A}}
 const t=document.createElement('canvas');t.width=W;t.height=H;t.getContext('2d').putImageData(img,0,0);
 return{im:t,prof}}
/* des points semés sur le corps, toujours aux mêmes endroits */
function semis(o,a,prof,xp,n){s=97+(o.d||0)*31+o.n;const l=[];const rond=a.forme==='sole'||a.forme==='raie';
 for(let i=0;i<o.n*3&&l.length<o.n;i++){const x=U(xp+4,xp+(n-xp)*(rond?.94:.76)),h=prof.haut(x),b=prof.bas(x),etale=o.etale??.35,v=borne((o.v||0)+U(-etale,etale),-.95,.95),y=(h+b)/2+v*(b-h)/2,r=o.r*U(.6,1.25);
  if(o.u&&((x-xp)/(n-xp)<o.u[0]||(x-xp)/(n-xp)>o.u[1]))continue;l.push([o.etale===undefined&&o.u?xp+(n-xp)*(o.u[0]+(o.u[1]-o.u[0])*(l.length+.5)/o.n):x,o.etale===undefined&&o.u?(h+b)/2+(o.v)*(b-h)/2:y,r])}
 return l}

/* ---------- les nageoires ---------- */
/* une voile : des rayons entre le corps et le bord, une membrane qui laisse passer la lumière */
function voile(base,bout,a,{creux=0,c1,c2,alpha=1,rayons=1,bord,epine=0,galbe=0}={}){
 c1=c1||a.dos;c2=c2||a.nag;const n=base.length,p=new Path2D();p.moveTo(base[0][0],base[0][1]);
 for(let i=0;i<n;i++){const t=bout[i];if(i===0){p.quadraticCurveTo((base[0][0]+t[0])/2+2,(base[0][1]+t[1])/2+Math.sign(t[1]-base[0][1])*galbe,t[0],t[1]);continue}
  const q=bout[i-1],mx=(q[0]+t[0])/2,my=(q[1]+t[1])/2,bx=(base[i][0]+base[i-1][0])/2,by=(base[i][1]+base[i-1][1])/2;
  if(creux)p.quadraticCurveTo(mx+(bx-mx)*creux,my+(by-my)*creux,t[0],t[1]);else p.quadraticCurveTo(mx+(mx-bx)*.06,my+(my-by)*.06,t[0],t[1])}
 p.quadraticCurveTo((bout[n-1][0]+base[n-1][0])/2,(bout[n-1][1]+base[n-1][1])/2+Math.sign(bout[n-1][1]-base[n-1][1])*galbe,base[n-1][0],base[n-1][1]);
 for(let i=n-2;i>=0;i--)p.lineTo(base[i][0],base[i][1]+(base[i][1]<bout[i][1]?-4:4));p.closePath();
 const m=(n-1)>>1;g.globalAlpha=alpha;g.fillStyle=lg(base[m][0],base[m][1],bout[m][0],bout[m][1],[rgba(c1,.96),rgba(c2,.74),rgba(c2,.46)]);g.fill(p);g.globalAlpha=1;
 if(rayons)dans(p,()=>{for(let i=0;i<n;i++){const b=base[i],t=bout[i];
   S(`M${b[0]} ${b[1]}Q${(b[0]+t[0])/2+1.6} ${(b[1]+t[1])/2} ${t[0]} ${t[1]}`,'#e8f4f8',epine?1.3:.7,epine?.4:.3);
   S(`M${b[0]+1.6} ${b[1]}Q${(b[0]+t[0])/2+3.4} ${(b[1]+t[1])/2} ${t[0]+1.4} ${t[1]}`,'#04101a',1,.38);
   if(!epine&&i<n-1){const b2=base[i+1],t2=bout[i+1];S(`M${(b[0]+b2[0])/2} ${(b[1]+b2[1])/2}L${(t[0]+t2[0])/2} ${(t[1]+t2[1])/2}`,'#04101a',.4,.28)}}
  s=Math.round(base[0][0]*9+bout[0][1])+77;for(let i=0;i<46;i++){const j=al()*(n-1)|0,q=U(.1,.9);O(base[j][0]+(bout[j][0]-base[j][0])*q+U(-3,3),base[j][1]+(bout[j][1]-base[j][1])*q,U(.4,1.2),'#06141c',U(.12,.35))}});
 if(bord)S(p,bord,.8,.34)}
function dorsale(f,a,prof,sens){const[x0,x1,h,type,o={}]=f,cote=sens<0?prof.haut:prof.bas,base=[],bout=[],long=x1-x0;
 const n=type==='epine'?3:type==='long'?22:type==='faux'?8:Math.max(5,Math.round(long/(type==='mo'?5.5:6.5)));
 for(let i=0;i<n;i++){const q=i/(n-1),x=x1-long*q,y=cote(x)-sens*2.5;let ht,px=0;
  if(type==='ep'){ht=h*(.45+.55*Math.sin(Math.min(1,q*1.5+.18)*Math.PI*.72))*(1-.3*q);px=-h*.34}
  else if(type==='pic'){ht=h*(.6+.4*Math.sin(q*3+.3))*(i%2?.9:1.06);px=-h*.3}
  else if(type==='fil'){ht=h*(i%2?1.25:.45)*(1-.35*q);px=-h*.55}
  else if(type==='faux'){ht=h*Math.pow(1-q,1.7)+h*.14;px=-h*.9*(1-q*.7)}
  else if(type==='long'){ht=h*(.75+.25*Math.sin(q*3.14))*(q<.05?.7:1);px=-7}
  else if(type==='epine'){ht=h*(1-q*.75);px=-h*.35}
  else{ht=h*(.55+.45*Math.sin(Math.min(1,q*1.25+.2)*Math.PI*.86))*(1-.45*q*q);px=-h*.45}
  base.push([x,y]);bout.push([x+px,y+sens*ht])}
 const sp=type==='ep'||type==='pic'||type==='fil'||type==='epine';
 voile(base,bout,a,{creux:type==='pic'?.55:type==='fil'?.75:type==='ep'?.26:0,epine:sp,c1:o.c,c2:o.c,bord:a.bord});
 if(sp)for(let i=0;i<n;i++)S(`M${base[i][0]} ${base[i][1]}L${bout[i][0]} ${bout[i][1]}`,teinte(o.c||a.nag,.35),i<n*.4?1.6:1.1,.85);
 if(a.blanc&&sens>0)S(`M${base[0][0]} ${base[0][1]}L${bout[0][0]} ${bout[0][1]}`,'#f4f4ee',1.5,.9)}
function queue(a,prof){const t=a.qt||1,ped=Math.max(4,(prof.bas(-72)-prof.haut(-72))/2),x=-70,type=a.q;
 const n=13,base=[],bout=[];
 for(let i=0;i<n;i++){const q=i/(n-1)*2-1,aq=Math.abs(q);let bx,by;
  if(type==='f'){bx=-90-31*Math.pow(aq,1.3);by=q*40}
  else if(type==='c'){bx=-91-30*Math.pow(aq,1.9);by=Math.sign(q)*Math.pow(aq,.9)*48}
  else if(type==='r'){bx=-106-13*Math.cos(q*1.35);by=q*29}
  else if(type==='v'){bx=-84-40*Math.pow(aq,1.2)-(q>0?10*aq:0);by=q*(q>0?46:34)}
  else{bx=-110+6*(1-q*q);by=q*31}
  base.push([x+(1-aq)*2,q*ped*.92]);bout.push([x+(bx-x)*t,by*t])}
 voile(base,bout,a,{c1:a.dos,c2:a.nag,bord:a.bord,galbe:type==='c'?11:type==='f'||type==='v'?8:0});
 /* le pédoncule se fond dans la voile */
 El(x-1,0,8,ped*.95,a.dos,.35);
 if(a.carene_q){F(`M-58 -2Q-72 -7 -84 -1Q-72 3 -58 2Z`,'#e8b830',.9)}}
function pectorale(a,prof){if(a.forme)return;const n=a.n||92,xp=-72,uo=a.uo??(a.xm>30?.66:.72),X=xp+uo*(n-xp)-7,h=prof.haut(X),b=prof.bas(X),Y=(h+b)/2+(b-h)*.14;
 const gr=a.grosse_pec?1.35:1,l=Math.min(40,(b-h)*.62+8)*gr,ouv=a.grosse_pec?.62:.42;
 const base=[],bout=[];for(let i=0;i<9;i++){const q=i/8,an=Math.PI-.12-ouv*1.5*q+ouv*.2,r=l*(1-.42*q*q)*(a.grosse_pec?1-.2*Math.abs(q-.4):1);base.push([X+1,Y-4+q*9]);bout.push([X+Math.cos(an)*r,Y+Math.sin(an)*r+q*3])}
 g.save();g.globalAlpha=.22;El(X-l*.4,Y+8,l*.42,6,'#05121f',.6,-.3);g.restore();
 voile(base,bout,a,{c1:a.flanc,c2:a.nag,alpha:.82});S(`M${X+3} ${Y-6}Q${X-1} ${Y} ${X+3} ${Y+7}`,'#08202f',1.6,.3)}
function pelvienne(a,prof){if(a.forme)return;const n=a.n||92,xp=-72,uo=a.uo??.72,X=xp+uo*(n-xp)-12,y=prof.bas(X)-4,l=Math.min(24,a.V*.55+6);
 const base=[],bout=[];for(let i=0;i<5;i++){const q=i/4;base.push([X+8-q*14,y]);bout.push([X-4-q*15,y+l*(1-.55*q)])}
 voile(base,bout,a,{c1:a.flanc,c2:a.nag,alpha:.92});if(a.blanc)S(`M${base[0][0]} ${base[0][1]+4}L${bout[0][0]} ${bout[0][1]}`,'#f4f4ee',1.5,.9)}
function ailes(a,prof){const n=a.n||92,X=-72+(a.uo??.72)*(n+72)-10,Y=(prof.haut(X)+prof.bas(X))/2+4;
 const vol=a.aile==='volant',base=[],bout=[];
 for(let i=0;i<13;i++){const q=i/12;if(vol){const an=3.44-q*.5,l=84*(1-.34*q*q);base.push([X-q*14,Y-4+q*10]);bout.push([X+Math.cos(an)*l,Y+Math.sin(an)*l])}
  else{const an=2.86-q*1.62,l=50+13*Math.sin(q*3.14);base.push([X-q*8,Y-2+q*8]);bout.push([X+Math.cos(an)*l,Y+Math.sin(an)*l*.86])}}
 voile(base,bout,a,{c1:a.flanc,c2:vol?'#3c78d0':'#d8603c',alpha:vol?.66:.95,creux:.1,bord:vol?'#cfe8ff':'#38a8f0'});
 dans('M-140 -100H140V100H-140Z',()=>{s=11;for(let i=0;i<22;i++){const j=1+(al()*11|0),q=U(.45,.86),px=base[j][0]+(bout[j][0]-base[j][0])*q,py=base[j][1]+(bout[j][1]-base[j][1])*q;O(px,py,U(1.2,2.6),vol?'#0e2460':'#144a9c',.75)}});
 if(a.pattes)for(let i=0;i<3;i++)S(`M${X-i*6} ${prof.bas(X-i*6)-5}q${-2-i*3} 12 ${4-i*7} ${20+i*2}`,'#e8886a',2.4)}
function finlets(a,prof){for(let i=0;i<6;i++){const x=-44-i*5.4,h=prof.haut(x),b=prof.bas(x);F(`M${x+2} ${h+1.6}L${x-5} ${h-6}L${x-4} ${h+1.4}Z`,a.finlets);F(`M${x+2} ${b-1.6}L${x-5} ${b+6}L${x-4} ${b-1.4}Z`,a.finlets)}}

/* ---------- la tête ---------- */
function oeil(x,y,r,iris){r*=.68;
 O(x,y,r*1.5,rg(x,y,r*1.5,'rgba(6,14,22,.5)','rgba(6,14,22,0)'));
 O(x,y,r*1.08,'#1a232a');
 const c=iris?sourd(iris,.3):'#8a8368';O(x,y,r*.94,rg(x-r*.15,y+r*.3,r*1.15,teinte(c,.42),teinte(c,-.45)));
 s=Math.round(x*7+y*3)+41;for(let i=0;i<30;i++){const t=i*.2094+U(-.08,.08);S(`M${x+Math.cos(t)*r*.6} ${y+Math.sin(t)*r*.6}L${x+Math.cos(t)*r*U(.78,.92)} ${y+Math.sin(t)*r*U(.78,.92)}`,i%2?'#141008':'#d8d0ac',r*.05,.45)}
 El(x+r*.06,y,r*.62,r*.6,'#04070a');
 dans(`M${x-r} ${y}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0Z`,()=>El(x,y-r*.9,r*1.15,r*.62,'#02080e',.6));
 El(x+r*.3,y-r*.32,r*.17,r*.12,'#eaf6ff',.9,-.6);
 g.save();g.strokeStyle='rgba(215,235,245,.28)';g.lineWidth=r*.1;g.beginPath();g.arc(x,y,r*.86,.3,2.2);g.stroke();g.restore()}
function tete(a,prof){const n=a.n||92,my=a.my??4,er=(a.er||9)*.92,ex=a.ex??n-23,h=prof.haut(ex),b=prof.bas(ex),ey=a.ey??Math.min(my-er*.6,h+(b-h)*.38),bouche=a.bouche,lv=a.levre||0;
 /* la bouche */
 if(bouche==='bec'){F(`M${n-8} ${my-4}C${n+18} ${my-2} ${a.bec-20} ${my-1} ${a.bec} ${my}C${a.bec-20} ${my+1} ${n+16} ${my+1} ${n-8} ${my+1}Z`,lg(n,my-4,n,my+2,[a.dos,'#8ab8b8']));F(`M${n-10} ${my+2}C${n+16} ${my+2} ${a.bec-24} ${my+2.4} ${a.bec-4} ${my+2}C${a.bec-24} ${my+4.6} ${n+16} ${my+6} ${n-10} ${my+6}Z`,'#c8dcd8');S(`M${n-12} ${my+1.6}L${a.bec-6} ${my+1.4}`,'#14322f',.7,.8)}
 else if(bouche==='rostre'){F(`M${n-12} ${my-8}C${n+14} ${my-6} ${a.bec-30} ${my-3} ${a.bec} ${my-1.4}C${a.bec-30} ${my+.6} ${n+14} ${my+1} ${n-6} ${my+2}Z`,lg(n,my-8,n,my+2,[a.dos,'#8c9cc0']));S(`M${n-6} ${my-5.4}L${a.bec-8} ${my-2}`,'#e4ecf8',.9,.65);S(`M${n+2} ${my+3}Q${n-10} ${my+8} ${n-22} ${my+6}`,'#2c2440',1.8)}
 else if(bouche==='haut'){S(`M${n-1} ${my}Q${n-7} ${my+14} ${n-20} ${my+17}`,'#4a3018',2);S(`M${n-2} ${my+3}Q${n-8} ${my+17} ${n-20} ${my+20}`,'#f4e8c8',1.6,.8)}
 else{const fendue=bouche==='fendue',long=fendue?25:14+lv*2.4,q=my+(fendue?6.5:3.4);
  if(lv){S(`M${n-1} ${my-1.2}C${n-long*.3} ${my-.6} ${n-long*.7} ${q-2.4} ${n-long} ${q-.6}`,teinte(sourd(a.flanc,.35),-.12),1.6+lv*1.9,.95);
   S(`M${n-2} ${my+2+lv*.8}C${n-long*.35} ${q+1+lv} ${n-long*.7} ${q+1.6+lv} ${n-long+2} ${q+1}`,teinte(sourd(a.ventre,.35),-.2),1.4+lv*1.7,.95);
   S(`M${n-3} ${my-2.2-lv*.4}C${n-long*.4} ${my-1.6} ${n-long*.7} ${q-4} ${n-long+2} ${q-2.4}`,'#ffffff',.6+lv*.2,.28)}
  S(`M${n-.4} ${my+.4}C${n-long*.3} ${my+1.2} ${n-long*.66} ${q-.8} ${n-long} ${q}`,'#170d0e',1.15+lv*.25,.92);
  /* l'os de la mâchoire, qui file sous l'œil */
  S(`M${n-5} ${my-3}C${n-long*.6} ${my-3.6} ${n-long-3} ${my-.5} ${n-long-2.4} ${q+2.6}`,teinte(a.dos,-.3),.8,.45);
  S(`M${n-6} ${my-1.6}C${n-long*.6} ${my-2.2} ${n-long-1.6} ${my+.4} ${n-long-1} ${q+2}`,'#f4fbff',.6,.32);
  S(`M${n-3} ${my+3.4+lv}C${n-long*.5} ${q+4+lv} ${n-long} ${q+4.5} ${n-long-6} ${q+2}`,teinte(a.dos,-.3),.7,.3);
  if(a.dents)for(let i=1;i<9;i++){const t=i/10,x=n-long*t,y=my+.5+(q-my-.5)*t*t;F(`M${x-.9} ${y-.3}l.9 ${2.8+(i%3===0?1.4:0)}l.9 ${-2.8-(i%3===0?1.4:0)}Z`,'#e8e4d4')}}
 /* la narine */
 if(!bouche||bouche==='fendue'){const nx=(ex+n)/2+2,ny=(ey+my)/2-3.4;El(nx,ny,1.5,1,'#0c1418',.85,-.4);El(nx-3.6,ny-.6,1,.8,'#0c1418',.6);S(`M${nx-1.6} ${ny-1.6}q2 -1 3.6 .4`,'#f4fbff',.6,.4)}
 /* les os de la joue et de l'ouïe */
 {const Xg=-72+(a.uo??(a.xm>30?.66:.72))*(n+72),hg=prof.haut(Xg),bg=prof.bas(Xg),m=(hg+bg)/2,d=(bg-hg)/2;
  S(`M${Xg+15} ${m-d*.34}C${Xg+10} ${m} ${Xg+10} ${m+d*.3} ${Xg+17} ${m+d*.5}C${Xg+24} ${m+d*.6} ${Xg+30} ${m+d*.5} ${Xg+36} ${m+d*.36}`,'#0a1a24',.9,.26);
  S(`M${Xg+13.6} ${m-d*.3}C${Xg+8.6} ${m} ${Xg+8.6} ${m+d*.3} ${Xg+15.6} ${m+d*.52}`,'#eaf6ff',.7,.26);
  S(`M${Xg+1} ${m+d*.2}C${Xg+7} ${m+d*.45} ${Xg+12} ${m+d*.62} ${Xg+20} ${m+d*.72}`,'#0a1a24',.7,.2);
  s=Math.round(n*13+d)+7;for(let i=0;i<6;i++)S(`M${Xg+4} ${m-d*.3}q${U(3,9)} ${U(-1,4)+i} ${U(8,16)} ${-d*.2+i*d*.14}`,'#0a1a24',.5,.14);
  s=Math.round(n*7)+19;for(let i=0;i<70;i++){const x=U(Xg+2,n-9),hh=prof.haut(x),bb=prof.bas(x);O(x,U(hh+2,hh+(bb-hh)*.42),U(.35,.95),'#06141c',U(.15,.4))}}
 oeil(ex,ey,er,a.iris||(a.couronne?'#c05018':0));
 S(`M${ex-er*.82} ${ey-er*.42}Q${ex} ${ey-er*1.1} ${ex+er*.82} ${ey-er*.36}`,teinte(a.dos,-.3),1.3,.5);
 if(a.barbe===1){S(`M${n-10} ${my+8}q5 14 -5 24`,'#fbe0b8',2);S(`M${n-17} ${my+10}q0 14 -12 20`,'#f4d0a8',1.6)}
 if(a.barbe===2){for(const[x,q,l]of[[6,14,26],[14,0,30],[22,-8,22]])S(`M${n-x} ${my+9}q${q*.5} ${l*.6} ${q-6} ${l*.8}`,'#c8b080',1.3,.9);S(`M${n-4} ${my+5}q14 3 12 18`,'#c8b080',1.5,.9)}
 if(a.cirre){S(`M${ex-2} ${ey-er-2}q-2 -12 4 -20`,a.nag,3);S(`M${ex} ${ey-er-10}q-8 -4 -9 -10M${ex+1} ${ey-er-12}q7 -3 9 -9`,a.nag,2)}
 if(a.lambeaux){s=23;for(let i=0;i<16;i++){const x=U(n-34,n-2),up=al()<.4,y=up?prof.haut(x)+2:U(my+6,prof.bas(x));S(`M${x} ${y}q${U(-4,4)} ${up?-6:6} ${U(-6,6)} ${up?-U(6,12):U(6,12)}`,i%2?'#b8684c':a.dos,U(1.6,3),.95)}
  for(let i=0;i<5;i++)F(`M${n-40+i*5} ${ey-er-2+i}l3 -7l2 8Z`,a.dos)}
 if(a.cicatrice){S(`M${ex-18} ${ey-14}L${ex-2} ${ey+16}`,'#7a2a10',2.4,.8);for(let i=0;i<4;i++)S(`M${ex-17+i*4} ${ey-6+i*6}l7 -3`,'#7a2a10',1.3,.8);
   S(`M${n-4} ${my}c14 4 22 14 14 24c-4 4 -9 -1 -5 -4`,'#c8ccd0',2.2)}
 if(a.couronne){for(const[x,y,t]of[[n-7,my+7,.5],[n-17,my+11,-.15],[n-3,my-3,2.4]]){g.save();g.translate(x,y);g.rotate(t);S('M0 0V9C0 15 -8 15 -7.5 8.5L-6 10','#05090c',2.6,.6);S('M0 -1V9C0 15 -8 15 -7.5 8.5L-6 10','#b8c4c8',1.3);O(0,-2,1.8,'#c8d0d4');S('M0 -2q7 -5 5 -13','#e8f0f0',.5,.55);g.restore()}}}

/* ---------- les formes à part ---------- */
function sole(c,k,a){const H=a.H,V=a.V,n=a.n||92;
 /* la frange de nageoires tout autour */
 const cote=sens=>{const b=[],t=[];for(let i=0;i<30;i++){const q=i/29,an=.12+q*2.9,x=Math.cos(an)*(n+2)*(q>.5?.88:1)-4,y=sens*Math.pow(Math.sin(an),.72)*(sens<0?H:V);b.push([x*.94,y*.72]);t.push([x-9-q*6,y*1.0+sens*(11+4*Math.sin(q*3.1))])}voile(b,t,a,{c1:a.flanc,c2:a.nag})};
 cote(-1);cote(1);a.q='r';queue({...a,qt:.86},{haut:()=>-9,bas:()=>9});
 const o=peindreCorps(c,k,a);g.drawImage(o.im,-140,-100,280,200);
 S(`M${n-4} 8Q${n-18} 18 ${n-30} 16`,'#2a1406',2.4);S(`M-70 0C-30 -2 10 -6 40 -4C52 -4 56 -18 66 -22`,'#20140a',1,.4);
 oeil(n-16,-12,6.4,'#b8881c');oeil(n-32,-24,6,'#b8881c');
 const p=[],q=[];for(let i=0;i<7;i++){p.push([n-42-i*2,-2+i*3]);q.push([n-64-i*3,0+i*7])}voile(p,q,a,{c1:a.flanc,c2:a.nag,alpha:.8});
 if(H>50){s=71;for(let i=0;i<40;i++){const x=U(-56,66),y=U(-H*.66,H*.66);O(x,y,U(1.6,3),'#3a2a10',.7);O(x-.7,y-.8,.9,'#e8d8a8',.8)}}}
function raie(c,k,a){
 S('M-64 0C-90 -2 -110 2 -136 0',a.dos,5);
 const o=peindreCorps(c,k,a);g.drawImage(o.im,-140,-100,280,200);
 S('M108 0C70 -4 20 -3 -40 -2L-130 0',teinte(a.dos,-.35),2.6,.45);
 if(!a.aigle)for(let i=0;i<17;i++){const x=66-i*11.4;F(`M${x+2} -2.6L${x-5} -7L${x-3} -1Z`,'#f4e4c0');F(`M${x+2} 0L${x-4} 2.6L${x-4} -1Z`,'#3a2408',.7)}
 for(const y of[-13,13]){El(58,y,9,7,teinte(a.dos,.12),1);oeil(60,y,5.2,'#b8941c');El(44,y*1.1,4.4,2.6,'#1c0e04',.9,.3*Math.sign(y))}
 if(!a.aigle)for(const y of[-1,1])for(const[x,oy]of[[10,44]]){O(x,y*oy,10,'#f0d890',.8);O(x,y*oy,6.5,'#2a1604',.9);O(x-2,y*oy-2,1.8,'#fff0c0')}
 S('M100 -3C70 -18 40 -52 8 -72',  '#fff2c8',1.4,.35)}
function anguille(c,k,a){
 /* la longue nageoire du dos et du ventre */
 for(const sens of[-1,1]){const b=[],t=[];for(let i=0;i<30;i++){const x=(sens<0?46:-2)-i*(sens<0?5.9:4.25),cm=milieuA(x),e=epaisA(a,x);b.push([x,cm+sens*(e-3)]);t.push([x-7,cm+sens*(e+(a.murene?8:6.5)*lisse(-124,-104,x)*(sens<0?1:.8))])}voile(b,t,a,{c1:a.dos,c2:a.nag,bord:a.murene?'#d8b838':'#10161f'})}
 const o=peindreCorps(c,k,a);g.drawImage(o.im,-140,-100,280,200);
 const y=milieuA(84);
 if(a.murene){F(`M112 ${y-2}C100 ${y} 84 ${y+4} 66 ${y+5}C82 ${y+10} 98 ${y+11} 108 ${y+9}Z`,'#2a0c10');
  for(let i=0;i<7;i++){const x=104-i*5.2;F(`M${x} ${y+1+i*.5}l-1.6 5.4l-1.6 -5Z`,'#fffaf0');F(`M${x-2} ${y+9.6-i*.5}l1.3 -4.4l1.6 4.4Z`,'#fffaf0')}
  S(`M110 ${y-12}q5 -6 4 -12M104 ${y-14}q2 -6 -1 -10`,'#e8c838',2.6);S(`M66 ${y+5}Q84 ${y+3} 110 ${y-3}`,'#e8c848',1.6,.8)}
 else{S(`M107 ${y+3}Q92 ${y+10} 70 ${y+8}`,'#1c1420',2.2);S(`M105 ${y+6}Q92 ${y+13} 74 ${y+11}`,'#d8c8c0',2,.7);S(`M104 ${y-10}q8 -1 10 -7`,a.dos,2.4)
  const p=[],q=[];for(let i=0;i<8;i++){const t=i/7;p.push([54,milieuA(54)-2+t*12]);q.push([34-Math.sin(t*3)*4,milieuA(54)-10+t*26])}voile(p,q,a,{c1:a.flanc,c2:a.nag,alpha:.85})}
 S(`M58 ${milieuA(58)-13}C46 ${milieuA(50)-4} 46 ${milieuA(50)+9} 58 ${milieuA(58)+15}`,'#0c1018',1.8,.5);
 oeil(88,milieuA(88)-6,a.er,a.murene?'#e8b818':'#b8c448')}
function requin(c,k,a){
 const aile=(d)=>{F(d,lg(0,-40,0,30,[a.dos,a.nag]));S(d,teinte(a.dos,.3),.8,.6)};
 aile('M-84 -5C-100 -12 -114 -26 -134 -30C-132 -20 -122 -16 -128 -12C-116 -8 -100 0 -84 3Z');
 aile('M-30 -12C-38 -26 -46 -32 -56 -30C-52 -22 -52 -16 -56 -9Z');aile('M-60 -8C-66 -18 -72 -20 -80 -19C-76 -14 -76 -10 -80 -6Z');
 aile('M-6 12C-14 24 -24 28 -34 26C-28 20 -28 16 -30 11Z');aile('M-46 9C-52 17 -60 19 -68 17C-64 13 -64 11 -66 7Z');
 const o=peindreCorps(c,k,a);g.drawImage(o.im,-140,-100,280,200);
 const p=new Path2D('M42 6C34 22 18 34 -2 36C8 24 12 14 16 4Z');F(p,lg(20,0,4,38,[a.flanc,a.nag]));S(p,'#f0e0c0',.8,.6);dans(p,()=>{if(!a.bleu)for(let i=0;i<26;i++){s=i*7+5;O(U(0,40),U(6,34),U(1,1.8),'#2c1a0c',.7)}});
 for(let i=0;i<5;i++)S(`M${52-i*5.4} -5q-4 7 0 14`,'#4a2c14',1.5,.75);
 S('M90 10Q80 15 68 12',  '#3a1c14',1.8);S('M92 0q-4 1 -5 4',  '#3a1c14',1.4,.7);
 if(a.bleu){oeil(72,-8,8.4,'#3a4a60');return}
 El(72,-8,8.6,5.4,'#14200c',1,-.12);El(72,-8,7,4.2,'#c8c048',1,-.12);El(72.5,-8,1.6,4,'#0c1008');O(75,-10,1.3,'#fff')}
function baudroie(c,k,a){
 queue({...a,q:'d',qt:.86},{haut:()=>-8,bas:()=>8});
 const b=[],t=[];for(let i=0;i<8;i++){const x=-12-i*7.6;b.push([x,-19+i*1.5]);t.push([x-9,-31+i*2.6])}voile(b,t,a,{creux:.3});
 const b2=[],t2=[];for(let i=0;i<7;i++){const x=-20-i*7.6;b2.push([x,20-i*1.7]);t2.push([x-9,31-i*2.9])}voile(b2,t2,a,{});
 s=31;for(let i=0;i<46;i++){const x=U(-40,98),up=al()<.4,y=up?-18-22*Math.sin(borne((x+16)/116,0,1)*3.14):20+16*Math.sin(borne((x+16)/116,0,1)*3.14);S(`M${x} ${y}q${U(-6,2)} ${up?-5:5} ${U(-9,5)} ${up?-U(4,10):U(4,10)}`,i%2?a.flanc:a.nag,U(1.6,3.6))}
 const o=peindreCorps(c,k,a);g.drawImage(o.im,-140,-100,280,200);
 /* la gueule et ses dents */
 F('M112 4C96 0 66 2 44 12C62 22 92 22 106 12Z','#2a0c0c');
 for(let i=0;i<9;i++){const q=i/8,x=106-q*56;F(`M${x} ${3+q*5}l-2.2 ${8-q*3}l-2.2 ${-7+q*2}Z`,'#fbf6e8');F(`M${x-3} ${17-q*3}l2 ${-9+q*3}l2.4 ${8-q*3}Z`,'#fbf6e8')}
 S('M112 4C96 0 66 2 44 12',teinte(a.flanc,.25),3.4);S('M44 12C62 24 94 26 108 14C112 11 114 8 112 6',teinte(a.ventre,-.1),4.4);
 oeil(62,-27,8.6,'#c89018');oeil(84,-24,6.4,'#c89018');
 /* la canne à pêche, avec son lampion */
 S('M72 -38C80 -74 110 -84 122 -62',a.dos,2.6);S('M50 -40q-4 -18 8 -26M36 -38q-8 -12 -2 -22',a.dos,1.8);
 O(123,-60,13,rg(123,-60,13,'rgba(190,255,230,.85)','rgba(190,255,230,0)'));O(123,-60,4.6,'#eafff6');O(121.6,-61.4,1.5,'#fff');S('M123 -55q3 6 -1 10M125 -56q6 3 6 9',a.flanc,1.4);
 const p=[],q=[];for(let i=0;i<9;i++){const tt=i/8;p.push([36-tt*8,10+tt*5]);q.push([18-Math.sin(tt*3)*6+tt*8,6+tt*40])}voile(p,q,a,{c1:a.flanc,c2:a.nag,creux:.3})}
function lune(c,k,a){
 const o=peindreCorps(c,k,a),p_=o.prof;
 const aile=sens=>{const b=[],t=[];for(let i=0;i<8;i++){const q=i/7;const x=-14-q*36;b.push([x,(sens<0?p_.haut(x):p_.bas(x))-sens*6]);t.push([-44-q*24-4*q,sens*(96-q*q*34)])}voile(b,t,a,{c1:a.dos,c2:a.nag})};aile(-1);aile(1);
 const b=[],t=[];for(let i=0;i<13;i++){const q=i/12*2-1;b.push([-60,q*32]);t.push([-74-(i%2)*4-5*(1-q*q),q*37])}voile(b,t,a,{c1:a.flanc,c2:a.nag,creux:.4});
 g.drawImage(o.im,-140,-100,280,200);
 S('M-56 -34C-48 -14 -48 14 -56 34',teinte(a.dos,-.2),3,.35);
 oeil(62,-10,8.4,'#a89858');S('M95 4q-8 3 -7 8q3 5 9 2',  '#4a2c34',3);S('M42 -6q-5 8 0 16','#24323f',2.2,.7);
 const p=[],q=[];for(let i=0;i<6;i++){const tt=i/5;p.push([38,2+tt*8]);q.push([20-Math.sin(tt*3)*5,-6+tt*24])}voile(p,q,a,{c1:a.flanc,c2:a.nag})}
function cheval(){
 const P_=[[52,-30],[38,-42],[18,-44],[8,-30],[10,-10],[22,8],[24,26],[14,44],[0,58],[-12,68],[-26,66],[-30,54],[-20,48],[-12,54]];
 const R=[8,13,15,11,13,19,18,13,9,7,6,5,4,2.4];
 const pt=t=>{const n=P_.length-1,i=Math.min(n-1,t*n|0),f=t*n-i,p0=P_[Math.max(0,i-1)],p1=P_[i],p2=P_[i+1],p3=P_[Math.min(n,i+2)];
  return[0,1].map(j=>.5*(2*p1[j]+(p2[j]-p0[j])*f+(2*p0[j]-5*p1[j]+4*p2[j]-p3[j])*f*f+(3*p1[j]-p0[j]-3*p2[j]+p3[j])*f*f*f)).concat(R[i]+(R[i+1]-R[i])*f)};
 /* la petite voile du dos */
 const b=[],t=[];for(let i=0;i<9;i++){const q=i/8;b.push([10+q*11,-14+q*26]);t.push([-14-Math.sin(q*3)*9+q*14,-20+q*42])}voile(b,t,{dos:'#7a5418',nag:'#b8975a'},{alpha:.8});
 for(let i=0;i<=150;i++){const[x,y,r]=pt(i/150);O(x+2,y+2,r,'#7a3c08',.55)}
 for(let i=0;i<=200;i++){const[x,y,r]=pt(i/200);O(x,y,r*.98,rg(x-r*.35,y-r*.4,r*1.5,'#c89448','#6a3c10'))}
 for(let i=3;i<40;i++){const t=i/40,[x,y,r]=pt(t),[x2,y2]=pt(t+.01),an=Math.atan2(y2-y,x2-x)+1.5708;S(`M${x+Math.cos(an)*r} ${y+Math.sin(an)*r}Q${x+(x2-x)*2} ${y+(y2-y)*2} ${x-Math.cos(an)*r} ${y-Math.sin(an)*r}`,'#3a2004',1.2,.6);
   O(x+Math.cos(an)*r*.98,y+Math.sin(an)*r*.98,1.2,'#d8b470');O(x-Math.cos(an)*r*.98,y-Math.sin(an)*r*.98,1.2,'#d8b470')}
 s=5;for(let i=0;i<260;i++){const[x,y,r]=pt(U(.02,.85));O(x+U(-r,r)*.7,y+U(-r,r)*.7,U(.4,1.1),i%4?'#2c1402':'#e8d4a0',.5)}
 /* la tête : le museau en trompette et la couronne */
 F('M46 -38C58 -36 70 -30 88 -20C92 -18 90 -10 85 -12C70 -20 58 -20 46 -20Z',lg(50,-38,60,-14,['#b88840','#6a3c10']));El(88,-15,3.4,5,'#8a4404',1,-.6);S('M50 -35C62 -32 72 -27 84 -20','#fff0b8',1.6,.7);
 for(const[x,y,l,an]of[[20,-42,13,-.5],[29,-45,17,-.15],[38,-43,12,.2],[12,-36,11,-1]]){S(`M${x} ${y}l${Math.sin(an)*l} ${-Math.cos(an)*l}`,'#8a5c20',2.6);O(x+Math.sin(an)*l,y-Math.cos(an)*l,1.2,'#d8b470')}
 oeil(36,-31,7.6,'#d83818');S('M26 -38q10 -7 20 1','#8a4404',2.4,.8)}

/* ---------- le poulpe, la botte, le coffre ---------- */
function poulpe(){const peau=['#f8a47c','#d8604a','#a2342c'];
 const bras=(x0,y0,cx,cy,x1,y1,w)=>{for(let i=0;i<46;i++){const t=i/45,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1,r=w*(1-t*.86);O(x,y,r,rg(x-r*.4,y-r*.5,r*1.6,peau[0],peau[2]));if(i%3===1&&i<42){O(x+w*.1,y+r*.66,r*.3,'#ffdccc');O(x+w*.1,y+r*.66,r*.13,'#c87060')}}};
 bras(10,6,-60,-30,-116,14,13);bras(6,14,-30,66,-96,44,12);bras(16,18,-12,10,-70,70,11);bras(34,22,10,80,-24,62,11);bras(48,22,54,82,10,74,10);bras(62,18,108,60,66,70,11);bras(70,8,118,40,112,70,11);bras(30,10,-40,30,-118,52,9);
 El(40,-18,50,46,rg(26,-38,76,peau[0],peau[2]),1,-.2);s=41;for(let i=0;i<120;i++)El(U(0,80),U(-58,14),U(.8,3),U(.6,2.2),i%3?'#8e2c26':'#ffd0b0',.4);El(26,-40,22,15,'#ffc8a8',.4,-.5);
 for(const x of[38,68]){El(x,3,10,10,peau[2],.9);El(x,3,6.6,5.6,'#b89438');El(x,3,5,1.7,'#0a0806');O(x+2,1,.9,'#fff',.8);S(`M${x-9} 0Q${x} -9 ${x+9} 0`,peau[2],3.4)}}
function botte(){const d='M-40 -62L20 -64L22 -6C26 12 52 8 76 20C96 30 94 48 72 50L-28 50C-48 46 -46 24 -40 6Z';
 F(d,lg(-44,-60,80,50,['#b07c4c','#7a4e2c','#4a2a18']));dans(d,()=>{F('M-50 36H100V60H-50Z','#2a180e');S('M-34 -50V30M-20 -52h34','#e0b888',1.4,.5);for(let i=0;i<5;i++)S(`M2 ${-44+i*12}l18 6M20 ${-44+i*12}l-18 6`,'#f0e0c0',2);s=5;for(let i=0;i<40;i++)El(U(-40,86),U(-58,44),U(1,4),U(1,3),i%2?'#5a8a5a':'#2a1a10',.55)});
 El(-10,-63,31,6,'#2a180e');S('M-41 -62h62','#d8a878',3);S('M70 22q20 10 8 26','#e8c090',1.6,.5);S('M50 -36c14 6 4 20 16 26','#4a8a5a',3,.9)}
function coffre(){const bois=['#b47a44','#7a4a26'];
 F('M-66 -4C-66 -54 66 -54 66 -4Z',lg(0,-44,0,-4,bois));F('M-66 -4H66V52H-66Z',lg(0,-4,0,52,['#8a5830','#4e2c16']));
 for(const y of[12,30])S(`M-66 ${y}H66`,'#3a2010',1.4,.7);for(const x of[-48,42]){F(`M${x} -40h10v92h-10z`,lg(x,0,x+10,0,['#fff0a8','#d9a030','#8a5a10']))}
 F('M-68 -8h136v9h-136z','#d9a030');F('M-13 -12h26v30h-26z',lg(0,-12,0,18,['#ffe890','#c48a1c']));O(0,0,5,'#3a2410');F('M-2 1h4l2 11h-8z','#3a2410');
 s=8;for(let i=0;i<14;i++)O(U(-60,60),-8+U(-7,3),U(3,6),'#ffd048');for(let i=0;i<14;i++)O(U(-60,60),-9+U(-7,3),1.4,'#fff6c8')}

/* ---------- un poisson complet ---------- */
function poisson(c,k,a){
 const F_={poulpe,botte,coffre,cheval}[a.forme];if(F_)return F_();
 if(a.forme==='sole')return sole(c,k,a);if(a.forme==='raie')return raie(c,k,a);if(a.forme==='anguille')return anguille(c,k,a);
 if(a.forme==='requin')return requin(c,k,a);if(a.forme==='baudroie')return baudroie(c,k,a);if(a.forme==='lune')return lune(c,k,a);
 const o=peindreCorps(c,k,a),p=o.prof;
 queue(a,p);
 for(const f of a.d||[])dorsale(f,a,p,-1);for(const f of a.an||[])dorsale(f,a,p,1);
 if(a.finlets)finlets(a,p);
 g.drawImage(o.im,-140,-100,280,200);
 pelvienne(a,p);tete(a,p);
 if(a.aile)ailes(a,p);else pectorale(a,p)}

const cache=new Map();
/* la vignette d'une espèce, peinte une fois. k : pixels par unité */
function image(id,k=2,ombre=false){const cle=id+'|'+k+'|'+ombre;let c=cache.get(cle);if(c)return c;
 c=document.createElement('canvas');c.width=Math.ceil(280*k);c.height=Math.ceil(200*k);
 if(ombre){const q=c.getContext('2d');q.drawImage(image(id,k),0,0);q.globalCompositeOperation='source-in';q.fillStyle=ombre==='nuit'?'#06253c':'#243446';q.fillRect(0,0,c.width,c.height)}
 else{g=c.getContext('2d');g.setTransform(k,0,0,k,140*k,100*k);poisson(c,k,E[id].a)}
 cache.set(cle,c);return c}
/* le poisson dans la scène : long = longueur à l'écran, sens ±1, il ondule de la queue */
function nage(ctx,id,x,y,long,sens,angle,t,{ombre=false,alpha=1,vif=1,k=1.5}={}){
 const im=image(id,k,ombre),u=long/214,w=280*u,h=200*u,N=16,sw=im.width/N,dw=w/N,a=E[id].a,f=a.forme,fixe=f==='botte'||f==='coffre'||f==='cheval';
 const amp=f==='anguille'?.075:f==='sole'||f==='raie'?.018:f==='lune'?.01:.038;
 ctx.save();ctx.translate(x,y);ctx.scale(sens<0?-1:1,1);ctx.rotate(angle);ctx.globalAlpha=alpha;
 if(fixe){if(f==='cheval')ctx.rotate(Math.sin(t*1.7)*.12);ctx.drawImage(im,-w/2,-h/2,w,h)}
 else for(let i=0;i<N;i++){const q=1-i/(N-1),dy=Math.sin(t*9*vif+i*.5)*q*q*h*amp;ctx.drawImage(im,i*sw,0,sw,im.height,-w/2+i*dw,-h/2+dy,dw+.6,h)}
 ctx.restore()}
const oublie=(id,k,ombre=false)=>cache.delete(id+'|'+k+'|'+ombre);
window.Poissons={E,ORDRE,SURPRISES,RARETES,image,nage,oublie};
})();
