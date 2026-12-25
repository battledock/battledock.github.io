/* La pêche depuis le bateau (port.html) : on vise une ombre, on anime l'appât, on ferre au bon moment, on combat.
   Ne touche ni à la navigation ni à la ville. Tout est en coordonnées d'écran (390 × VH). */
const Peche=(()=>{
let ombres=[],but=null,cible=null,vise_=null,suivi=null,doigt=null,prec=0,T_=0,endurance=1,cote=0,change=0,fonce=0,saut_=0,pause=0,tics=0,prochain=0,plonge=0,onde=[],taille_=null,actif_=false;
const haut_=()=>Large.horizon()+62,bas_=()=>VH-318;
const E=(x,y,a,b,c,r)=>rond(g,x,y,a,b,c,r);
const ETATS=['pret','lance','attente','mord','combat'];

function nouvelle(loin){
  const p=tirer(),q=Math.pow(Math.random(),1.5),f=POISSONS[p];
  const o={p,q,l:borne(30+f[3]*.2+q*18,36,78),x:40+Math.random()*310,u:Math.random(),a:Math.random()*6.28,v:9+Math.random()*12,fuit:0,peur:0,nee:loin?0:1};
  if(but&&Math.hypot(o.x-but.x,y_(o)-but.y)<110)o.x=(o.x+180)%350+20;return o}
const y_=o=>haut_()+o.u*(bas_()-haut_());
function debut(){actif_=true;but=vise_=cible=suivi=doigt=null;taille_=null;onde=[];ombres=[];for(let i=0;i<4;i++)ombres.push(nouvelle())}
function fuir(o,msg){if(!o)return;o.fuit=1.4;o.a=Math.atan2(y_(o)-but.y,o.x-but.x);if(o===suivi)suivi=null;if(msg)dire(msg,1600)}
function remettre(msg){pret();dire(msg,2200);suivi=null;but=null;doigt=null}

/* les ombres nagent : elles virent doucement et restent dans la zone */
function nager(o,dt){
  o.nee=Math.min(1,o.nee+dt);
  if(o.fuit>0){o.fuit-=dt;o.x+=Math.cos(o.a)*150*dt;o.u+=Math.sin(o.a)*150*dt/(bas_()-haut_());if(o.fuit<=0&&(o.x<-20||o.x>410||o.u<0||o.u>1))Object.assign(o,nouvelle(true));o.u=borne(o.u,-.1,1.1);return}
  if(o===suivi)return;
  o.a+=Math.sin(T_*.7+o.l)*dt*.9;o.x+=Math.cos(o.a)*o.v*dt;o.u+=Math.sin(o.a)*o.v*dt/(bas_()-haut_());
  if(o.x<30||o.x>360){o.a=Math.PI-o.a;o.x=borne(o.x,30,360)}if(o.u<0||o.u>1){o.a=-o.a;o.u=borne(o.u,0,1)}}

function maj(dt){
  if(!ETATS.includes(etat)||!Large.actif){if(etat==='menu')actif_=false;return false}
  if(!actif_)debut();T_+=dt;
  for(const o of ombres)nager(o,dt);
  for(const q of onde)q.t+=dt;onde=onde.filter(q=>q.t<.9);
  if(etat==='lance'){vol+=dt/.55;if(vol>=1){ecran('attente');onde.push({x:but.x,y:but.y,t:0});prec=T_;
      let peur=false;for(const o of ombres)if(Math.hypot(o.x-but.x,y_(o)-but.y)<20+o.l*.5){fuir(o);peur=true}
      dire(peur?'Plouf ! Tu lui es tombé dessus':'Tapote pour faire danser l’appât',2600)}}
  else if(etat==='attente'){
    if(!suivi&&T_-prec>7){prec=T_;dire('Rien ici ? Glisse vers le bas pour relancer',3000)}
    if(!suivi){let d0=150;for(const o of ombres){const d=Math.hypot(o.x-but.x,y_(o)-but.y);if(!o.fuit&&d<d0){d0=d;suivi=o}}}
    if(suivi){const dx=but.x-suivi.x,dy=but.y-y_(suivi),d=Math.hypot(dx,dy);suivi.a=Math.atan2(dy,dx);
      /* il vient tout seul, mais lentement : l'animation de l'appât l'attire bien plus vite */
      const pas_=3.5/APPATS[jeu.appat][2]*dt;suivi.x+=dx/d*pas_;suivi.u+=dy/d*pas_/(bas_()-haut_());
      if(d<suivi.l*.5+5){ecran('mord');tics=1+Math.floor(Math.random()*3);prochain=T_+.5;plonge=0;dire('Il goûte… attends !')}}}
  else if(etat==='mord'){
    if(plonge){if(T_>plonge){fuir(suivi,'Trop tard, il a recraché');ecran('attente')}}
    else if(T_>prochain){if(tics>0){tics--;prochain=T_+.5+Math.random()*.7;onde.push({x:but.x,y:but.y,t:.45});vibre(25)}
      else{plonge=T_+.85;onde.push({x:but.x,y:but.y,t:0});vibre([90,40,90]);dire('FERRE !')}}}
  else if(etat==='combat')combat(dt);
  return true}

function ferrer(){
  poisson=suivi.p;sprite(sauteur,poisson,true);combattre();saut=null;
  endurance=1;cote=Math.random()<.5?-1:1;change=T_+1.6;fonce=0;saut_=0;pause=T_+2.6;prise=.28;tension=.25;tient=false;vibre(60)}
/* le combat : contre son côté, lâcher quand il fonce, baisser la canne quand il saute */
function combat(dt){
  const force=POISSONS[poisson][4],dur=(.75+force*.25+suivi.q*.25)*CANNES[jeu.canne][2];
  if(T_>change){cote=-cote;change=T_+1.4+Math.random()*1.8;vibre(35)}
  if(!fonce&&!saut_&&T_>pause){if(force>=1.3&&Math.random()<.4){saut_=T_+1.2;vibre([40,30,40])}else{fonce=T_+.9+Math.random()*.6;vibre(120)}}
  if(fonce&&T_>fonce){fonce=0;pause=T_+1.8+Math.random()*2}
  if(saut_&&T_>saut_){saut_=0;pause=T_+2;tension+=.28;prise-=.08;vibre(150)}
  const sens=doigt?borne((doigt.x-195)/90,-1,1):0,contre=-sens*cote;   /* 1 : canne tirée à l'opposé du poisson */
  if(doigt){
    if(fonce){tension+=dt*.75*dur;prise-=dt*.02}
    else{const bon=contre>.35;prise+=dt*(bon?.17:.05)*MOULINETS[jeu.moulinet][2]*(1.5-endurance*.6)/(.6+force*.4);tension+=dt*(bon?.04:.27)*dur;if(bon)endurance=Math.max(0,endurance-dt*.14/force)}}
  else{tension-=dt*.6;prise-=dt*(fonce?.07:.035)*force*(.4+endurance*.6)}
  tension=Math.max(0,tension);
  dire(saut_?'IL SAUTE ! Glisse vers le bas':fonce?'IL FONCE ! LÂCHE !':!doigt?'Maintiens pour mouliner':contre>.35?'Bien ! Continue':cote<0?'Il part à gauche : tire à droite':'Il part à droite : tire à gauche');
  $('prise').style.width=borne(prise*100,0,100)+'%';$('tension').style.width=Math.min(100,tension*100)+'%';$('tension').style.background=tension>.75?'#ff5a4a':tension>.45?'#eaa764':'#9db4c8';
  if(tension>=1){serie=0;vibre(250);remettre('Le fil a cassé')}
  else if(prise<=0){serie=0;remettre('Il s’est décroché')}
  else if(prise>=1){actif_=false;doigt=null;taille_=suivi.q;attrape();taille_=null}}

/* ---------- le doigt ---------- */
const viser_=p=>({x:borne(p.x,28,362),y:borne(p.y,haut_(),bas_())});
function appui(e,p){
  if(etat==='pret'){doigt={id:e.pointerId,x:p.x,y:p.y};vise_=viser_(p)}
  else if(etat==='attente'){doigt={id:e.pointerId,x:p.x,y:p.y,y0:p.y};const trop=T_-prec<.55;prec=T_;onde.push({x:but.x,y:but.y,t:.3});vibre(12);
    if(!suivi)return;
    if(trop){suivi.peur++;if(suivi.peur>=2)fuir(suivi,'Trop nerveux : il s’est méfié');else dire('Doucement…',1000);return}
    const dx=but.x-suivi.x,dy=but.y-y_(suivi),d=Math.hypot(dx,dy)||1,n=Math.min(d,26);suivi.x+=dx/d*n;suivi.u+=dy/d*n/(bas_()-haut_());dire('Il approche…',900)}
  else if(etat==='mord'){if(plonge)ferrer();else{fuir(suivi,'Trop tôt ! Il a filé');ecran('attente')}}
  else if(etat==='combat'&&!doigt)doigt={id:e.pointerId,x:p.x,y:p.y,y0:p.y}}
function glisse(e,p){if(!doigt||e.pointerId!==doigt.id)return;doigt.x=p.x;doigt.y=p.y;
  if(etat==='pret')vise_=viser_(p);
  else if(etat==='attente'){if(p.y-doigt.y0>70)remettre('Ligne remontée');return}
  else if(etat==='combat'&&saut_&&p.y-doigt.y0>40){saut_=0;pause=T_+1.8;prise+=.1;tension=Math.max(0,tension-.2);doigt.y0=p.y;vibre(30)}
  else if(etat==='combat')doigt.y0=Math.min(doigt.y0,p.y)}
function lache(e,annule){if(!doigt||e.pointerId!==doigt.id)return;doigt=null;
  if(etat==='pret'){if(!annule&&vise_){but=vise_;ecran('lance');vol=0;dire('');vibre(20)}vise_=null}}

/* ---------- le dessin ---------- */
function ombre_(o){
  const x=o.x,y=y_(o),k=.55+.45*o.u,l=o.l*k,a=o.a,q=Math.sin(T_*(o.fuit>0?22:7)+o.l)*l*.12;
  g.save();g.globalAlpha=.78*o.nee;g.translate(x,y);g.scale(Math.cos(a)<0?-1:1,1);g.rotate(borne(Math.sin(a)*.35,-.35,.35));g.fillStyle='#07122a';
  g.beginPath();g.moveTo(l*.6,0);g.quadraticCurveTo(l*.1,-l*.3,-l*.4,-l*.05);g.lineTo(-l*.72,-l*.22+q);g.lineTo(-l*.62,q*.6);g.lineTo(-l*.72,l*.22+q);g.lineTo(-l*.4,l*.05);g.quadraticCurveTo(l*.1,l*.3,l*.6,0);g.fill();g.restore()}
const bulle=(x,y,s,c)=>{E(x,y,11,11,'rgba(8,13,28,.85)');g.font='700 15px Oswald,sans-serif';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y+5.5)};
function canne_(tx,ty,fx,fy,mou,rouge){const hx=220,hy=VH-184;g.strokeStyle='#2a1a14';g.lineWidth=3;g.lineCap='round';g.beginPath();g.moveTo(hx,hy);g.quadraticCurveTo(hx+8,ty+10,tx,ty);g.stroke();
  g.strokeStyle=rouge?'#ff6a58':'rgba(255,250,236,.92)';g.lineWidth=1.2;g.beginPath();g.moveTo(tx,ty);g.quadraticCurveTo((tx+fx)/2,(ty+fy)/2+mou,fx,fy);g.stroke()}
function dessin(s){
  if(!ETATS.includes(etat)||!actif_)return;
  const b=VH-84;
  if(etat!=='combat')for(const o of ombres)ombre_(o);
  for(const q of onde){const r=6+q.t*52;g.strokeStyle=`rgba(235,252,255,${.85*(1-q.t/.9)})`;g.lineWidth=1.4;g.beginPath();g.ellipse(q.x,q.y,r,r*.36,0,0,7);g.stroke()}
  if(etat==='pret'){canne_(262,b-226,262,b-190,0);
    if(vise_){const{x,y}=vise_;g.setLineDash([4,7]);g.strokeStyle='rgba(255,226,180,.9)';g.lineWidth=2;g.beginPath();g.moveTo(262,b-226);g.quadraticCurveTo((262+x)/2,y-90,x,y);g.stroke();g.setLineDash([]);
      g.beginPath();g.ellipse(x,y,22,9,0,0,7);g.stroke();E(x,y,4,3,'#ffd9a0')}}
  else if(etat==='lance'){const u=vol,x=262+(but.x-262)*u,y=b-226+(but.y-b+226)*u-Math.sin(u*Math.PI)*80;canne_(195+(but.x<195?-60:60),b-232,x,y,6);E(x,y,6,6,'#e0483a')}
  else if(etat==='attente'||etat==='mord'){
    const coule=etat==='mord'&&plonge,tic=onde.some(q=>q.t>=.45&&q.t<.7),fy=but.y+(coule?9:tic?4:Math.sin(s*3)*1.3);
    canne_(195+(but.x<195?-62:62),b-232+(coule?26:0),but.x,fy,coule?0:24,coule);
    if(!coule){E(but.x,fy,6.5,6.5,'#f8f2e6');g.fillStyle='#e0483a';g.beginPath();g.arc(but.x,fy,6.5,Math.PI,0);g.fill()}
    if(suivi){const y=y_(suivi);if(coule)bulle(but.x,but.y-30,'!','#ff7a68');else if(etat==='attente')bulle(suivi.x,y-20,'?','#a8ffe0')}}
  else if(etat==='combat'){
    const tremble=fonce?Math.sin(s*40)*5:Math.sin(s*9)*2,fx=borne(195+cote*(52+Math.sin(s*3)*22)*(1-prise*.4)+tremble,40,350),fy=bas_()-(bas_()-haut_())*(1-prise)*.85;
    const sens=doigt?borne((doigt.x-195)/90,-1,1):0;
    canne_(195+sens*96,b-236+tension*44,fx,fy,0,tension>.75);
    const l=POISSONS[poisson][4]*16+suivi.q*18+56;
    if(saut_){const u=1-(saut_-T_)/1.2;g.save();g.translate(fx,fy-Math.sin(u*Math.PI)*70);g.rotate((u-.5)*1.6*cote);g.scale(cote,1);g.drawImage(sauteur,-l,-l/2,l*2,l);g.restore()}
    else{g.save();g.globalAlpha=.72;g.translate(fx,fy+4);g.scale(cote,1);g.fillStyle='#050e22';g.beginPath();const q=Math.sin(s*(fonce?20:10))*l*.14;g.moveTo(l*.6,0);g.quadraticCurveTo(l*.1,-l*.28,-l*.4,-l*.05);g.lineTo(-l*.75,-l*.22+q);g.lineTo(-l*.62,q*.5);g.lineTo(-l*.75,l*.22+q);g.lineTo(-l*.4,l*.05);g.quadraticCurveTo(l*.1,l*.28,l*.6,0);g.fill();g.restore()}
    for(let i=0;i<(fonce?20:9);i++)E(fx-cote*(10+(i*13+s*60)%46),fy+Math.sin(s*13+i*3)*9,1.7,1.7,'rgba(240,253,255,.85)');
    /* la flèche : le sens où tirer */
    if(saut_){ligne(g,183,VH*.66,195,VH*.66+14,'#fff',5);ligne(g,195,VH*.66+14,207,VH*.66,'#fff',5)}
    else if(!fonce){const k=-cote,x=195+k*150,y=VH*.6;for(let i=0;i<3;i++){const a=.35+.65*((s*2.5-i*.3)%1);ligne(g,x-k*22+k*i*14,y-13,x-k*11+k*i*14,y,`rgba(255,226,180,${a})`,4);ligne(g,x-k*11+k*i*14,y,x-k*22+k*i*14,y+13,`rgba(255,226,180,${a})`,4)}}}}
return{maj,appui,glisse,lache,dessin,get taille(){return taille_},get ombres(){return ombres},get but(){return but},y:y_,get etat_(){return{suivi,plonge,cote,fonce,saut:saut_}}}})();
