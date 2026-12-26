/* Le docker illustré : des calques (assets/perso) empilés selon les choix. Repère commun : 1000 × 1375. */
window.Docker=(function(){
const MAN=window.PERSO_MAN,DIR='assets/perso/',V=1;
const PEAUX=['#d4936b','#e0a078','#c98560','#9a5c40','#6e3f2c'];
const YEUX=['#3f7a7c','#4a86b0','#6a4424','#5a7a34','#6a7a88'];
const POILS=['#eae4d8','#c0582a','#3a2430','#7a4a32','#d8a850','#9a96a0'];
const HAUTS=[['#efe2c4','#c9685c','#5c8c7c','#2e4066'],['#b84a38','#4a6a9a','#6a8a4a','#c89a3a'],['#e9ae24','#b8362c','#2c6a58','#34588c'],['#2c6466','#7a2c3a','#d8caa8','#2c4066']];
/* la marinière se reconnaît à la couleur de ses rayures */
const RAYURES=['#263f6a','#a83a30','#1f5a4a','#2e4066'];
const PANTS=['#3f5b69','#34465e','#6e5a46','#d0662a','#34383e'],BOTTES=['#35544a','#a63a34','#2e3a52','#2a3038','#d8a22a'],CHAPS=['#cc5138','#23365c','#efb83c','#347a64','#3a404a'];
const CARRURES=[[1,1,1],[1.09,.94,1.04],[.85,1,.95],[.9,.97,.96]];
const NB={pe:5,vi:4,ne:4,ye:5,bo:4,ag:2,ci:2,ch:5,po:6,ba:4,so:2,cv:5,cc:5,ha:4,hc:4,att:3,pa:5,bt:5,am:4,ca:4,pi:2,ta:2};
const DEF={pe:0,vi:0,ne:0,ye:0,bo:0,ag:1,ci:0,ch:1,po:0,ba:2,so:1,cv:1,cc:0,ha:0,hc:0,att:0,pa:0,bt:0,am:1,ca:0,pi:1,ta:1};
const normal=c=>{const o=Object.assign({},DEF);for(const k in NB){const v=c&&c[k];if(Number.isInteger(v)&&v>=0&&v<NB[k])o[k]=v}return o};
/* un docker au hasard, sans les mélanges qui jurent */
function hasard(){const o={};for(const k in NB)o[k]=Math.random()*NB[k]|0;
  o.pi=Math.random()<.2?1:0;o.ta=Math.random()<.3?1:0;o.ci=Math.random()<.35?1:0;
  if(o.ci){o.ba=0;o.bo=3;o.so=0;o.pi=0}else{if(o.bo===3)o.bo=2;if(o.ch===4)o.ch=2}
  return o}

/* la liste des calques, du fond vers l'avant : [clé, repère] */
function calques(c){
  const l=[],A=(k,r)=>{if(MAN[k])l.push([k,r||'corps'])},long=c.ha>1,sal=c.att===1;
  A('sol','fixe');A('caisse');A('ja_'+c.pa);A('ba_'+c.bt);A('jb_'+c.pa);A('bb_'+c.bt);
  if(c.ch===3||c.ch===4)A('dos_'+c.ch+'_'+c.po,'tete');
  A('bu_'+c.ha+'_'+c.hc);
  if(sal)A('sal_'+c.pa);else if(c.att===0&&c.ha!==2)A('bre');
  A('cei');A('cou_'+c.pe);if(c.ha)A('col_'+c.ha+'_'+c.hc);
  A('ore_'+c.pe+'_'+c.vi,'tete');A('tet_'+c.pe+'_'+c.vi+'_'+c.ag,'tete');A('yeu_'+c.ye+'_'+c.ci+'_'+c.ag,'tete');
  if(c.pi)A('tuy','tete');
  if(c.ba===1||c.ba===3)A('bfo_'+c.ba+'_'+c.po,'tete');
  A('bou_'+c.bo,'tete');if(c.ba>1)A('mou_'+c.po,'tete');
  A('nez_'+c.pe+'_'+c.ne,'tete');if(c.ch)A('che_'+c.ch+'_'+c.po,'tete');
  if(c.cv)A('cha_'+c.cv+'_'+c.cc,'tete');
  A('sou_'+c.po+'_'+c.so,c.cv>1?'sourcils':'tete');
  if(long)A('mlg_'+c.ha+'_'+c.hc);else{A('brg_'+c.pe+'_'+c.ta);A('mcg_'+c.ha+'_'+c.hc)}
  A('mg_'+c.pe);
  if(long)A('mld_'+c.ha+'_'+c.hc);else{A('brd_'+c.pe);A('mcd_'+c.ha+'_'+c.hc)}
  A('tas');A('md_'+c.pe);if(c.pi)A('pip','tete');
  if(c.am)A('ami_'+c.am,'ami');
  if(c.ch===4)A('tre_'+c.po,'tresse');
  return l;
}
const images={};
function image(k){let e=images[k];if(!e){const im=new Image();e=images[k]={im,pret:null};
  e.pret=new Promise(ok=>{im.onload=()=>ok(true);im.onerror=()=>{delete images[k];ok(false)};im.src=DIR+k+(k==='decor'?'.jpg':'.webp')+'?v='+V})}return e}
const charger=cles=>Promise.all(cles.map(k=>image(k).pret));
const pret=c=>charger(calques(normal(c)).map(x=>x[0]));
const posee=k=>{const e=images[k];return e&&e.im.complete&&e.im.naturalWidth?e.im:null};

function repere(g,r,sx,sy,hs,ny,c){
  if(r==='corps'){g.translate(500,1288);g.scale(sx,sy);g.translate(-500,-1288)}
  else if(r==='tete'||r==='sourcils'){g.translate(500,ny);g.scale(hs,hs);g.translate(-500,-470);if(r==='sourcils')g.translate(0,5)}
  else if(r==='ami')g.translate((1-sx)*190+(c.am===3?-34:0),ny-470);
  else if(r==='tresse')g.translate((hs-1)*120,ny-470);
}
/* dessine le docker dans le repère 1000 × 1375 du pinceau. o.souffle : -1 à 1, o.cligne : yeux fermés */
function dessiner(g,choix,o){
  const c=normal(choix),[sx,sy0,hs]=CARRURES[c.ca],sy=sy0*(1+.0045*((o&&o.souffle)||0)),ny=1288-818*sy;
  for(const[k,r]of calques(c)){
    if(o&&o.sans===k)continue;
    const im=posee(k)||(image(k),null);if(im){const m=MAN[k];g.save();repere(g,r,sx,sy,hs,ny,c);g.drawImage(im,m[0],m[1],m[2],m[3]);g.restore()}
    if(o&&o.cligne&&k.startsWith('nez_')){g.save();repere(g,'tete',sx,sy,hs,ny,c);paupieres(g,c);g.restore()}
  }
}
function paupieres(g,c){
  g.translate(500,470);g.rotate(-5*Math.PI/180);g.translate(-500,-470);
  for(const[x,y,q]of[[455,316,c.ci?1:c.ag?.76:.9],[556,312,1]]){
    g.fillStyle=PEAUX[c.pe];g.beginPath();g.moveTo(x-29,y+2);g.quadraticCurveTo(x,y-26*q,x+29,y-2);g.quadraticCurveTo(x,y+22,x-29,y+2);g.fill();
    g.strokeStyle='#1c0f12';g.lineWidth=5;g.lineCap='round';g.beginPath();g.moveTo(x-27,y+2);g.quadraticCurveTo(x,y+13,x+27,y-1);g.stroke()}
}
/* l'ancienne description, pour les petits personnages des autres écrans */
function ancien(choix){const c=normal(choix);return{
  peau:[3,2,4,5,6][c.pe],cheveux:[7,10,0,3,5,8][c.po],coiffe:[1,1,0,16,12][c.ch],barbe:[0,1,8,5][c.ba],
  haut:[8,2,0,3][c.ha],veste:c.ha===0?RAYURES[c.hc]:HAUTS[c.ha][c.hc],pantalon:PANTS[c.pa],chaussures:BOTTES[c.bt],chapeau:[0,3,1,5,2][c.cv]}}
return{PEAUX,YEUX,POILS,HAUTS,RAYURES,PANTS,BOTTES,CHAPS,CARRURES,NB,DEF,normal,hasard,calques,charger,pret,posee,dessiner,ancien,repere};
})();
