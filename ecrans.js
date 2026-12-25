/* les quatre écrans du menu. Chacun a sa fonction et ses classes : en corriger un ne touche pas les autres.
   Ils lisent l'état du jeu (partie.js) au moment où on les ouvre. */
const trace=d=>'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>';
const ICONES={
 canne:trace('<path d="M6 42 40 6"/><path d="M6 42l7-7" stroke-width="6"/><circle cx="18" cy="35" r="5"/><path d="M40 6v24a3 3 0 0 1-6 0"/>'),
 moulinet:trace('<circle cx="22" cy="28" r="13"/><circle cx="22" cy="28" r="5"/><path d="M22 15V7h10"/><path d="M26 31l13 8"/><circle cx="40" cy="40" r="3"/>'),
 appat:trace('<path d="M8 34c4-12 10 4 16-6s8 6 16-10"/><circle cx="40" cy="17" r="2" fill="currentColor"/>'),
 sac:trace('<path d="M10 18h28l-3 24H13z"/><path d="M16 18c0-14 16-14 16 0"/><path d="M11 26h26"/>')};
/* l'ossature commune : retour, argent, grand titre, à quoi sert l'écran */
function page(cle,titre,aide,corps,pied){
  ecran('fiche');dire('');$('fiche').className='page';
  $('carte').className='p-'+cle;
  $('carte').innerHTML='<div class="p-haut"><button id="fermer">← Retour</button><span class="p-argent">'+euros(jeu.sous)+'</span></div><h2>'+titre+'</h2><p class="p-aide">'+aide+'</p>'+corps+(pied?'<div class="p-pied">'+pied+'</div>':'');
  $('fiche').hidden=false;$('carte').scrollTop=0;$('fermer').onclick=accueil;
}
const dessins=(sel,ids,ombre)=>$('carte').querySelectorAll(sel).forEach((c,i)=>sprite(c,ids[i],ombre&&ombre(ids[i])));

/* ---------- vendre ---------- */
function vendre(){
  const total=jeu.sac.reduce((s,f)=>s+f[2],0),max=SACS[jeu.taille][2];
  const jauge='<div class="v-sac"><span>Ton sac</span><b>'+jeu.sac.length+' / '+max+'</b><i><u style="width:'+jeu.sac.length/max*100+'%"></u></i></div>';
  if(!jeu.sac.length){page('vendre','Vendre','Ici, tes poissons deviennent de l’argent.',jauge+'<div class="v-vide"><canvas></canvas><b>Ton sac est vide</b><p>Pêche un poisson, puis reviens le vendre.</p></div>','<button class="plein" id="aller">Aller pêcher</button>');sprite($('carte').querySelector('.v-vide canvas'),0,true);$('aller').onclick=lancer;return}
  page('vendre','Vendre','Ici, tes poissons deviennent de l’argent.',jauge+jeu.sac.map(f=>'<div class="v-prise"><canvas></canvas><div><b>'+POISSONS[f[0]][0]+'</b><small>'+f[1]+' cm</small></div><em>'+euros(f[2])+'</em></div>').join(''),'<button class="plein" id="tout">Tout vendre · +'+euros(total)+'</button>');
  dessins('.v-prise canvas',jeu.sac.map(f=>f[0]));
  $('tout').onclick=()=>{jeu.sous+=total;jeu.sac=[];sauver();accueil();dire('+'+euros(total),2500)};
}

/* ---------- matériel ---------- */
function boutique(){
  const effet={canne:(a,b)=>'Le fil casse moins : tension −'+Math.round((1-b[2]/a[2])*100)+' %',
    moulinet:(a,b)=>'Tu remontes '+Math.round((b[2]/a[2]-1)*100)+' % plus vite',
    appat:(a,b)=>'Ça mord '+Math.round((1-b[2]/a[2])*100)+' % plus vite',
    sac:(a,b)=>'Tu portes '+b[2]+' poissons au lieu de '+a[2]};
  page('materiel','Matériel','Améliore ton équipement pour attraper plus gros, plus vite.',Object.entries(BOUTIQUE).map(([k,[titre,l]])=>{
    const cle=k==='sac'?'taille':k,n=jeu[cle],a=l[n],s=l[n+1],manque=s?s[1]-jeu.sous:0;
    return '<section class="m-obj"><div class="m-tete">'+ICONES[k]+'<div><small>'+titre+' · niveau '+(n+1)+' sur '+l.length+'</small><b>'+a[0]+'</b><i>'+l.map((x,i)=>'<u'+(i<=n?' class="on"':'')+'></u>').join('')+'</i></div></div>'+
      (s?'<div class="m-suite"><span>Suivant : <b>'+s[0]+'</b></span><p>'+effet[k](a,s)+'</p><button data-k="'+cle+'" data-p="'+s[1]+'"'+(manque>0?' disabled':'')+'>'+(manque>0?'Il te manque '+euros(manque):'Acheter · '+euros(s[1]))+'</button></div>':'<div class="m-suite"><p>Au maximum.</p></div>')+'</section>'}).join(''));
  $('carte').querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const p=+b.dataset.p;if(jeu.sous<p)return;jeu.sous-=p;jeu[b.dataset.k]++;sauver();compteur();const y=$('carte').scrollTop;boutique();$('carte').scrollTop=y;vibre(30)});
}

/* ---------- missions ---------- */
function mission(){
  const m=MISSIONS[jeu.mission],aide='On te commande un poisson. Attrape-le, encaisse la prime.';
  if(!m){page('mission','Missions',aide,'<p class="c-fin">Toutes les missions sont faites. Le quartier t’appelle Monsieur.</p>');return}
  const[p,n,prix,texte]=m,fait=Math.min(jeu.fait,n),ok=fait>=n;
  const ou=Object.keys(COINS).filter(k=>COINS[k].chances[p]),ici=ou.includes(lieu)?lieu:ou[0];
  page('mission','Missions',aide,
    '<section class="c-carte"><small>Mission '+(jeu.mission+1)+' sur '+MISSIONS.length+' · de la part de Fanny</small><p>«\u00a0'+texte+'\u00a0»</p>'+
    '<div class="c-cible"><canvas></canvas><div><small>À pêcher</small><b>'+n+' × '+POISSONS[p][0]+'</b></div></div>'+
    '<div class="c-suivi"><i><u style="width:'+fait/n*100+'%"></u></i><span>'+fait+' / '+n+'</span></div>'+
    '<dl><div><dt>Où</dt><dd>'+ou.map(k=>COINS[k].nom).join(' ou ')+'</dd></div><div><dt>Prime</dt><dd><em>'+euros(prix)+'</em></dd></div></dl></section>',
    ok?'<button class="plein" id="rendre">Encaisser '+euros(prix)+'</button>':'<button class="plein" id="aller">Pêcher : '+COINS[ici].nom+'</button>');
  dessins('.c-cible canvas',[p]);
  const r=$('rendre');if(r)r.onclick=()=>{jeu.sous+=prix;jeu.mission++;jeu.fait=0;sauver();compteur();mission();vibre(60)};
  const a=$('aller');if(a)a.onclick=()=>{if(Ville.ouverte){Ville.sortir();return}if(lieu===ici){accueil();lancer()}else{accueil();dire(ici==='calanque'?'Mets le cap au large':'Reviens près du port',3000)}};
}

/* ---------- les poissons ---------- */
function voirCarnet(){
  const n=Object.keys(carnet).length;
  page('carnet','Poissons','Ta collection. Il te reste '+(POISSONS.length-n)+' espèces à découvrir.',
    '<div class="k-suivi"><i><u style="width:'+n/POISSONS.length*100+'%"></u></i><span>'+n+' / '+POISSONS.length+'</span></div><div class="k-grille">'+
    POISSONS.map((p,i)=>{const c=carnet[i],ou=Object.values(COINS).filter(x=>x.chances[i]).map(x=>x.nom.toString()).join(', ');
      return '<div class="k-fiche'+(c?' pris':'')+'"><canvas></canvas><b>'+(c?p[0]:'? ? ?')+'</b><small>'+(c?'Record '+c[1]+' cm<br>Pris '+c[0]+' fois':'Se cache : '+ou)+'</small></div>'}).join('')+'</div>');
  dessins('.k-fiche canvas',POISSONS.map((p,i)=>i),i=>!carnet[i]);
}
