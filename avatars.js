/* Les huit avatars, dessinés par personnage.js */
window.AVATARS=[
 {peau:2,cheveux:2,coiffe:0,barbe:2,haut:6,veste:8,pantalon:0},
 {peau:1,cheveux:3,coiffe:8,haut:1,veste:1,pantalon:4},
 {peau:5,cheveux:0,coiffe:1,barbe:4,haut:3,veste:16,pantalon:2,chapeau:3},
 {peau:6,cheveux:0,coiffe:16,haut:1,veste:30,pantalon:6},
 {peau:0,cheveux:10,coiffe:6,haut:0,veste:9,pantalon:1},
 {peau:3,cheveux:8,coiffe:0,barbe:5,haut:5,veste:11,pantalon:3,chapeau:5},
 {peau:2,cheveux:1,coiffe:10,haut:3,veste:18,pantalon:0,boucle:1},
 {peau:4,cheveux:1,coiffe:2,barbe:7,haut:1,veste:19,pantalon:5,chapeau:1}
];
/* a : numéro d'un modèle, ou apparence complète. cadre : [x,y,l,h] pour n'en montrer qu'une partie */
window.apparence=a=>Object.assign({_civil:true},Perso.DEF_AP,{sac:0},typeof a==='number'?AVATARS[a]||AVATARS[0]:a);
window.dessinerAvatar=function(cv,a,dir,cadre){
  const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingEnabled=false;
  if(cadre){cv.width=cadre[2]*2;cv.height=cadre[3]*2;g.imageSmoothingEnabled=false}
  g.scale(2,2);if(cadre)g.translate(-cadre[0],-cadre[1]);
  Perso.sprite(g,32,70,apparence(a),dir,0,false);
};
