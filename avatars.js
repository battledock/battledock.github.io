/* Les huit avatars, dessinés par personnage.js */
window.AVATARS=[
 {peau:2,cheveux:2,coiffe:0,barbe:2,haut:0,veste:'#d7263d',pantalon:'#3a4358'},
 {peau:1,cheveux:3,coiffe:8,haut:1,veste:'#2176d9',pantalon:'#111111'},
 {peau:5,cheveux:0,coiffe:1,barbe:4,haut:3,veste:'#17365a',pantalon:'#5a4a3a',chapeau:3},
 {peau:6,cheveux:0,coiffe:16,haut:1,veste:'#ffd23f',pantalon:'#3f78c9'},
 {peau:0,cheveux:10,coiffe:6,haut:0,veste:'#1f8a4c',pantalon:'#5f6670'},
 {peau:3,cheveux:8,coiffe:0,barbe:5,haut:8,veste:'#17365a',pantalon:'#c8a27a'},
 {peau:2,cheveux:1,coiffe:10,haut:3,veste:'#d7263d',pantalon:'#3a4358',boucle:1},
 {peau:4,cheveux:1,coiffe:2,barbe:7,haut:1,veste:'#ffffff',pantalon:'#c8a27a',chapeau:1}
];
/* a : numéro d'un modèle, ou apparence complète. cadre : [x,y,l,h] pour n'en montrer qu'une partie */
/* couleurs ajoutées à la suite : les anciens numéros ne bougent pas */
const PLUS={
veste:'#ff4d4d,#d7263d,#7a0f1f,#ff7a59,#ff9f1c,#ffd23f,#fff1a8,#c5e063,#5cbf4a,#1f8a4c,#0f4d36,#2ec4b6,#9fe0d8,#3db8f5,#2176d9,#1b3fae,#8fa8ff,#7b4fd6,#c38cff,#ff5fa2,#ffb3c9,#ffffff,#a8a8a8,#111111,#c8a27a,#7a4b2a',
pantalon:'#111111,#5f6670,#a8a8a8,#ffffff,#1b3fae,#3f78c9,#8fb4e0,#7a0f1f,#d7263d,#ff9f1c,#1f8a4c,#6b7f2a,#0f4d36,#2ec4b6,#7b4fd6,#ff5fa2,#c8a27a',
chaussures:'#111111,#ffffff,#d7263d,#ff7a1c,#ffd23f,#2f9e44,#2ec4b6,#2176d9,#7b4fd6,#ff5fa2,#8c8c8c,#c8a27a'};
for(const k in PLUS)for(const c of PLUS[k].split(','))if(!Perso.PALETTES[k].includes(c))Perso.PALETTES[k].push(c);
/* AU DÉBUT : seulement l'essentiel. Le reste est dessiné et gardé pour plus tard :
   pour débloquer quelque chose, ajouter son numéro (ou sa couleur) ici. */
const ids=(k,l)=>l.split(',').map(c=>Perso.PALETTES[k].indexOf(c));
window.DEBUT={
haut:[0,1,2,3,8],                 /* veste, t-shirt, chemise, pull, marinière */
bas:[0,1,2],souliers:[0,1,2],chapeau:[0,1,3],boucle:[0,1],sac:[0,1,2],
veste:ids('veste','#d7263d,#ff9f1c,#ffd23f,#1f8a4c,#2176d9,#17365a,#7b4fd6,#ff5fa2,#ffffff,#a8a8a8,#111111,#7a4b2a'),
pantalon:ids('pantalon','#3a4358,#3f78c9,#111111,#5f6670,#5a4a3a,#c8a27a'),
chaussures:ids('chaussures','#4a3524,#111111,#ffffff,#d7263d,#2176d9,#c8a27a')};
AVATARS.forEach(m=>{for(const k of ['veste','pantalon'])m[k]=Perso.PALETTES[k].indexOf(m[k])});
window.apparence=a=>Object.assign({_civil:true,_beau:true},Perso.DEF_AP,{sac:0},typeof a==='number'?AVATARS[a]||AVATARS[0]:a);
window.dessinerAvatar=function(cv,a,dir,cadre){
  const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingEnabled=false;
  if(cadre){cv.width=cadre[2]*2;cv.height=cadre[3]*2;g.imageSmoothingEnabled=false}
  g.scale(2,2);if(cadre)g.translate(-cadre[0],-cadre[1]);
  Perso.sprite(g,32,70,apparence(a),dir,0,false);
};
