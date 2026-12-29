/* le chantier : choisir, essayer sur le bateau, acheter. La partie est la même que celle de la pêche (jeu). */
(function(){
const $=i=>document.getElementById(i);
const sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
/* ---------- le catalogue ---------- */
const TEINTES={nacre:['Nacre','#e6dcf2'],carbone:['Carbone','#2b2f36'],orfin:['Or fin','#e8b73c'],ecume:['Écume','#f1ede2'],marine:['Marine','#22385a'],brique:['Brique','#a83a2c'],pinede:['Pinède','#3c7a55'],safran:['Safran','#e0b040'],azur:['Azur','#2e7f9e'],corail:['Corail','#d9694c'],lavande:['Lavande','#7a6a9a'],encre:['Encre','#23242c'],or:['Or','#d9a84a']};
const couleurs=(ids,prix,portee)=>ids.map(i=>[i,TEINTES[i][0],i===portee?0:prix]);
const C={
 coque:couleurs(['ecume','marine','brique','pinede','safran','azur','corail','lavande','encre'],90,'ecume'),
 bande:couleurs(['marine','ecume','brique','pinede','safran','azur','corail','encre'],40,'marine'),
 carene:couleurs(['brique','marine','pinede','encre','azur','safran','corail'],40,'brique'),
 dedans:couleurs(['azur','ecume','pinede','brique','safran','marine'],30,'azur'),
 liston:couleurs(['or','ecume','brique','azur','safran','encre','corail'],25,'or'),
 frise:[['aucune','Aucune',0],['double','Filets',50],['vagues','Vagues',80],['damier','Damier',90],['pointes','Pointes',90]],
 dorure:[['aucune','Aucune',0],['volutes','Volutes',150],['lauriers','Lauriers',150],['cordage','Cordage',100]],
 motif:[['uni','Unie',0],['bandes','Bandes',80],['pointe','Pointe',80],['raies','Rayée',120],['damier','Damier',150]],
 toile:[['pirate','Pirate',2500,'#2a2a30'],['soie','Soie rouge',6000,'#b23a52'],['doree','Voile d’or',16000,'#e3b84e'],['ecrue','Écrue',0,'#f2e8d0'],['blanche','Blanche',40,'#fbfaf5'],['tannee','Tannée',150,'#a0442e'],['nuit','Nuit',120,'#2c3f62'],['ocre','Ocre',120,'#d9a24a']],
 teinte:couleurs(['azur','brique','marine','pinede','safran','encre','ecume','corail'],30,'azur'),
 embleme:[['aucun','Aucun',0],['ancre','Ancre',60],['soleil','Soleil',80],['etoile','Étoile',60],['sardine','Sardine',80],['poulpe','Poulpe',100]],
 marque:[['aucune','Aucune',0],['etoile','Étoile',50],['ancre','Ancre',50],['soleil','Soleil',70],['sardine','Sardine',70],['oeil','Œil',90],['poulpe','Poulpe',90]],
 marqueC:couleurs(['or','marine','brique','azur','ecume','pinede','encre'],20,'or'),
 nomC:couleurs(['marine','ecume','brique','or','encre','azur','pinede'],20,'marine'),
 pont:[['lanterne','Lanterne',70],['bouees','Bouées',40],['filet','Filet',50],['caisses','Caisses',60],['casiers','Casiers',80],['rames','Rames',50]],
 fanion:[['flamme','Flamme',0],['carre','Carré',30],['fourche','Fourche',40],['aucun','Aucun',0]],
 fanionC:couleurs(['brique','safran','marine','azur','pinede','ecume','encre','corail'],20,'brique')};
/* plus rien n'est donné : les finitions coûtent sept fois plus, et il y a du très haut de gamme */
for(const k in C)for(const x of C[k])x[2]=Math.round(x[2]*7/50)*50;
C.toile.sort((x,y)=>x[2]-y[2]);for(const [i,p] of [['pirate',2500],['soie',6000],['doree',16000]])C.toile.find(x=>x[0]===i)[2]=p;
C.coque.push(['nacre','Nacre',9000],['carbone','Carbone',18000],['orfin','Or fin',60000]);
/* l'atelier : du vrai équipement, visible à bord et utile en mer */
C.eqP=[['portecannes','Tangons',3500,'Ça mord 25 % plus vite'],['appats','Appâts',6000,'+3 appâts par sortie'],['lamparo','Lamparo',14000,'Les poissons rares sortent de l’ombre et viennent plus'],['vivier','Vivier',32000,'+15 % sur la valeur de chaque prise'],['treuil','Treuil',55000,'Tu ramènes 30 % plus vite']];
C.eqM=[['froide','Frigo',5000,'Le mistral n’abîme plus qu’un quart de la glacière'],['moteur','Moteur',22000,'Mistral 25 % moins fréquent'],['cabine','Cabine',75000,'Mistral 40 % moins fréquent']];
C.eqX=[['guirlande','Guirlande',9000,'Pour frimer au port'],['canon','Canon',45000,'Pour saluer. À blanc.'],['sirene','Sirène',120000,'Poissons dorés deux fois plus fréquents'],['dauphin','Dauphin',300000,'Il rabat le poisson : il se fatigue 25 % plus vite']];
C.modele=[['pointu','Pointu',0,''],['chalutier','Chalutier',150000,'+5 appâts par sortie et mistral 30 % moins fréquent'],['goelette','Goélette',450000,'+25 % sur la valeur de chaque prise'],['yacht','Yacht',1500000,'+40 % sur les prises, mistral 60 % moins fréquent, moulinage 20 % plus vite']];
/* ce qui se voit sur les grands bateaux ; le reste ne se voit que sur le pointu */
const VU={chalutier:['coque','carene','nom','fanionC','portecannes','froide','appats','vivier','canon','lamparo','sirene','guirlande','dauphin'],
 goelette:['coque','carene','nom','fanionC','toile','teinte','embleme','portecannes','froide','appats','treuil','vivier','canon','lamparo','sirene','guirlande','dauphin'],
 yacht:['coque','carene','nom','portecannes','froide','appats','lamparo','sirene','guirlande','dauphin']};
function note(){if(!essai)return'';const{cat,id}=essai,m=choix().modele,cache=cat!=='modele'&&m!=='pointu'&&!VU[m].includes(equipement(cat)?id:cat),a=article(cat,id),eff=equipement(cat)||cat==='modele'?a[3]:'';
 return[eff,cache?'Visible seulement sur le pointu':''].filter(Boolean).join(' · ')}
const equipement=cat=>cat.startsWith('eq'),multi=cat=>cat==='pont'||equipement(cat),liste=cat=>cat==='pont'?'pont':'equip';
const ONGLETS=[
 ['atelier','Atelier',[['modele','Bateaux'],['eqP','Pêche'],['eqM','Mer'],['eqX','Prestige']],'<path d="M14 6a4 4 0 0 0 5 5l-9 9a2.500 2.500 0 0 1-4-4l9-9zM4 5l5 5M3 7l3-3 4 2-2 4z"/>'],
 ['coque','Coque',[['coque','Bordé'],['bande','Bande'],['carene','Carène'],['dedans','Intérieur']],'<path d="M3 13c6 2 12 2 18-1-1 5-4 8-8 8h-3c-4 0-6-3-7-7zM4 13l16-1"/>'],
 ['decor','Décor',[['liston','Liston'],['frise','Frise'],['dorure','Dorures']],'<path d="M3 9q3-4 6 0t6 0 6 0M3 16q3-4 6 0t6 0 6 0"/>'],
 ['voile','Voile',[['motif','Motif'],['toile','Toile'],['teinte','Couleur'],['embleme','Emblème']],'<path d="M12 3v18M12 4 4 17h8M14 7l6 10h-6M5 21h14"/>'],
 ['nom','Nom',[['nom','Nom'],['nomC','Lettres'],['marque','Marque'],['marqueC','Teinte']],'<path d="M5 6h14M12 6v13M9 19h6"/>'],
 ['pont','Pont',[['pont','À bord']],'<path d="M4 10h16v10H4zM4 15h16M12 10v10M7 10l2-5h6l2 5"/>'],
 ['fanion','Fanion',[['fanion','Forme'],['fanionC','Couleur']],'<path d="M6 21V4M6 5h13l-4 4 4 4H6"/>']];
const BASE={coque:'ecume',bande:'marine',carene:'brique',dedans:'azur',liston:'or',frise:'aucune',dorure:'aucune',motif:'uni',toile:'ecrue',teinte:'azur',embleme:'aucun',marque:'aucune',marqueC:'or',modele:'pointu',nom:'LA MOUETTE',nomC:'marine',pont:[],equip:[],fanion:'flamme',fanionC:'brique'};
const DEF={sous:0,sac:[],canne:0,moulinet:0,appat:0,taille:0,mission:0,fait:0,maj:0};

/* ---------- la partie ---------- */
let jeu=Object.assign({},DEF),c,a,uid=null,onglet=0,sous=[0,0,0,0,0,0,0],essai=null,envoi=Promise.resolve();
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const article=(cat,id)=>C[cat].find(x=>x[0]===id);
const propre=t=>String(t||'').replace(/[<>&]/g,'').replace(/\s+/g,' ').toUpperCase().slice(0,14);
function normer(){const b=jeu.bateau||{};c=Object.assign({},BASE,b.c);a=Array.isArray(b.a)?b.a.slice():[];
 for(const k in C)if(!multi(k)&&!article(k,c[k]))c[k]=BASE[k];
 if(c.modele!=='pointu'&&!a.includes('modele:'+c.modele))c.modele='pointu';
 c.pont=(Array.isArray(c.pont)?c.pont:[]).filter(i=>article('pont',i));
 c.equip=(Array.isArray(c.equip)?c.equip:[]).filter(i=>['eqP','eqM','eqX'].some(k=>article(k,i)&&a.includes(k+':'+i)));c.nom=propre(c.nom).trim()||BASE.nom}
normer();
const possede=(cat,id)=>article(cat,id)[2]===0||a.includes(cat+':'+id);
/* la partie la plus récente entre le téléphone et le compte */
function reprendre(distant){const g=[distant,uid&&lire('bd_jeu_'+uid)].filter(Boolean).sort((x,y)=>(y.maj||0)-(x.maj||0))[0];jeu=Object.assign({},DEF,g);normer()}
function sauver(){jeu.bateau=Object.assign({},jeu.bateau,{c:c,a:a});jeu.maj=Date.now();if(!uid)return;
 try{localStorage.setItem('bd_jeu_'+uid,JSON.stringify(jeu))}catch(e){}
 const copie=JSON.parse(JSON.stringify(jeu));envoi=envoi.then(()=>sb.auth.updateUser({data:{jeu:copie}})).catch(()=>{})}

/* ---------- ce qu'on voit : la partie, plus l'essai en cours ---------- */
function choix(){const v=Object.assign({},c,{pont:c.pont.slice(),equip:c.equip.slice()});if(essai){if(multi(essai.cat))v[liste(essai.cat)].push(essai.id);else v[essai.cat]=essai.id}return v}
function rendu(){const v=choix(),h=(k,i)=>TEINTES[i][1];
 return{coque:h(0,v.coque),bande:h(0,v.bande),carene:h(0,v.carene),dedans:h(0,v.dedans),liston:h(0,v.liston),frise:v.frise,dorure:v.dorure,motif:v.motif,toile:article('toile',v.toile)[3],teinte:h(0,v.teinte),embleme:v.embleme,marque:v.marque,marqueC:h(0,v.marqueC),nom:v.nom,nomC:h(0,v.nomC),pont:v.pont,equip:v.equip,modele:v.modele,fanion:v.fanion,fanionC:h(0,v.fanionC),ferlee:ONGLETS[onglet][0]!=='voile',repare:v.frise==='aucune'&&!['voile','decor'].includes(ONGLETS[onglet][0])}}

/* ---------- le décor ---------- */
const cv=$('c'),g=cv.getContext('2d'),couche=matchMedia('(orientation:landscape) and (max-height:600px)');
let O=rendu(),K=1,kf=1,ox=0,yH=300,prete=false,large=0,haut=0;
function disposer(){
 const W=innerWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1),nav=$('nav').getBoundingClientRect(),tete=document.querySelector('header').getBoundingClientRect();
 large=W;haut=H;
 const vw=couche.matches?nav.left:W,vh=couche.matches?H:nav.top;
 /* le bateau et son chantier : 390 de large, 375 de haut, sous le titre */
 kf=Math.max(.2,Math.min(vw/390,(vh-tete.bottom-4)/374));
 ox=(vw/kf-390)/2;yH=vh-193*kf;
 K=D;cv.width=Math.round(W*D);cv.height=Math.round(H*D);cv.style.height=H+'px';
 /* le port, derrière : sa largeur remplit la vue, son horizon suit le bateau */
 const kb=vw/390,HZ=Math.max(120,Math.round(yH/kb)),Hs=HZ+220;
 Scene.taille(Hs,Math.min(2,kb*D),HZ/Hs+.14);Scene.kb=kb;
 Quai.peindre(kf*D,ox);barque();
}
function barque(){O=rendu();Quai.bateau(O);placer()}
/* le bouton d'achat : sous le bateau debout, au-dessus du menu couché */
function placer(){const b=$('acheter'),f=$('effet');if(b.hidden)return;const nav=$('nav').getBoundingClientRect();
 b.style.left=(couche.matches?nav.left+nav.width/2:innerWidth/2)+'px';
 b.style.top=Math.max(4,(couche.matches?$('onglets').getBoundingClientRect().top:nav.top)-b.offsetHeight-8)+'px';f.style.left=b.style.left;f.style.top=Math.max(2,parseFloat(b.style.top)-f.offsetHeight-6)+'px'}
/* trente images par seconde suffisent au port : le téléphone chauffe moitié moins */
let vue=0;
function image(ms){requestAnimationFrame(image);if(!prete||ms-vue<30)return;vue=ms;const s=ms/1000,kb=Scene.kb;
 g.setTransform(kb*K,0,0,kb*K,0,0);Scene.fond(g,s);
 g.setTransform(kf*K,0,0,kf*K,ox*kf*K,(yH-340*kf)*K);Quai.dessine(g,O,s)}

/* ---------- le menu ---------- */
const vignettes={};
const vig=(q,v,col)=>vignettes[q+v+col]||(vignettes[q+v+col]='<img alt="" src="'+Quai.vignette(q,v,col)+'">');
const coq=(x,y,z)=>`<svg viewBox="30 380 340 120"><path d="M34 404C96 430 240 433 352 395C352 434 330 464 290 475C220 485 150 485 106 478C64 468 40 442 34 404Z" fill="${x}"/><path d="M34 404C96 430 240 433 352 395L348 414C240 450 100 446 39 421Z" fill="${y}"/><path d="M48 448C110 470 250 470 336 446C325 462 310 471 290 475C220 485 150 485 106 478C80 472 62 462 48 448Z" fill="${z}"/></svg>`;
const trait=(d,col,w)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const des=d=>`<svg viewBox="0 0 46 36">${d}</svg>`;
const FRISE={aucune:trait('M15 18h16','#a89878',3),double:trait('M4 15q19 8 38 0','#c9922a',3)+trait('M4 22q19 8 38 0','#c9922a',1.500),vagues:trait('M3 19q5-9 10 0t10 0 10 0 10 0','#c9922a',2.600),damier:[0,1,2,3,4,5].map(i=>`<rect x="${5+i*6}" y="${i%2?18:12}" width="6" height="6" fill="#c9922a"/>`).join(''),pointes:'<path d="M4 12h38l-4.750 11-4.750-11-4.750 11-4.750-11-4.750 11-4.750-11-4.750 11z" fill="#c9922a"/>'};
const DORURE={aucune:FRISE.aucune,volutes:trait('M40 8c-6 12-22 18-32 16-9-2-8-14 1-13 7 1 6 10-1 9M32 17c-4-7-12-8-17-4','#c9922a',2.400),lauriers:trait('M6 30C20 28 32 20 40 6M14 28q-2-8 4-10 4 7-4 10M24 23q-1-9 5-10 3 8-5 10M20 28q8 2 10-5-8-3-10 5','#c9922a',2.200),cordage:'<path d="M5 24q18-16 36 0" fill="none" stroke="#c9922a" stroke-width="6" stroke-dasharray="5 2.500"/>'};
const voileSvg=(motif,toile,teinte,n)=>`<svg viewBox="70 155 290 260"><clipPath id="v${n}"><path d="M350 381L100 166C74 236 80 322 108 392C182 412 282 404 350 381Z"/></clipPath><g clip-path="url(#v${n})"><rect x="60" y="150" width="300" height="270" fill="${toile}"/>${motif==='bandes'?[0,1,2].map(i=>`<rect x="60" y="${286+i*42}" width="300" height="20" fill="${teinte}"/>`).join(''):motif==='pointe'?`<rect x="60" y="150" width="300" height="96" fill="${teinte}"/>`:motif==='raies'?[0,1,2,3].map(i=>`<rect x="${100+i*64}" y="150" width="30" height="270" fill="${teinte}"/>`).join(''):motif==='damier'?[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].filter(i=>(i%3+Math.floor(i/3))%2).map(i=>`<rect x="${90+(i%3)*80}" y="${155+Math.floor(i/3)*50}" width="80" height="50" fill="${teinte}"/>`).join(''):''}</g><path d="M350 381L100 166C74 236 80 322 108 392C182 412 282 404 350 381Z" fill="none" stroke="#b89c6c" stroke-width="8"/></svg>`;
function icone(cat,id,v){const h=i=>TEINTES[i][1];
 if(cat==='coque')return coq(h(id),h(v.bande),h(v.carene));
 if(cat==='bande')return coq(h(v.coque),h(id),h(v.carene));
 if(cat==='carene')return coq(h(v.coque),h(v.bande),h(id));
 if(cat==='frise')return des(FRISE[id]);
 if(cat==='dorure')return des(DORURE[id]);
 const toile=article('toile',v.toile)[3];
 if(cat==='motif')return voileSvg(id,toile,h(v.teinte),'m'+id);
 if(cat==='toile')return voileSvg('uni',article('toile',id)[3],'','t'+id);
 if(cat==='embleme')return vig('embleme',id,h(v.teinte));
 if(cat==='marque')return vig('embleme',id,h(v.marqueC));
 if(cat==='pont')return vig('pont',id,'');
 if(equipement(cat))return vig('equip',id,'');
 if(cat==='modele')return vig('modele',id,'');
 if(cat==='fanion')return vig('fanion',id,h(v.fanionC));
 return`<s style="background:${h(id)}"></s>`}
const euros=n=>Math.round(n).toLocaleString('fr-FR')+' €';
function menu(garder){
 const [,,parts,]=ONGLETS[onglet],cat=parts[sous[onglet]][0],v=choix(),boite=$('choix'),rang=boite.querySelector('.rang'),pos=garder&&rang?rang.scrollLeft:0;
 $('sous').textContent=uid?Math.round(jeu.sous).toLocaleString('fr-FR'):'';
 $('onglets').innerHTML=ONGLETS.map(([,n,,d],i)=>`<button type="button" class="o carte ${i===onglet?'sel':''}" data-o="${i}"><svg class="i" viewBox="0 0 24 24">${d}</svg>${n}</button>`).join('');
 $('sousmenu').innerHTML=parts.map(([k,n],i)=>`<button type="button" class="${i===sous[onglet]?'on':''}" data-s="${i}">${n}</button>`).join('');
 if(cat==='nom'){boite.innerHTML=`<div class="saisie"><label class="carte"><span>Le nom peint sur la coque</span><input id="nomsaisi" maxlength="14" autocomplete="off" spellcheck="false" enterkeyhint="done"></label></div>`;
  const i=$('nomsaisi');i.value=c.nom;
  i.oninput=()=>{const t=propre(i.value);if(t.trim()){c.nom=t;barque()}};
  i.onchange=()=>{c.nom=propre(i.value).trim()||BASE.nom;i.value=c.nom;barque();sauver();annoncer('Nom peint sur la coque')};
  i.onkeydown=e=>{if(e.key==='Enter')i.blur()};
 }else{
  boite.innerHTML=`<div class="rang ${C[cat].length>5?'plus':''}">`+C[cat].map(([id,n,p])=>{const porte=multi(cat)?v[liste(cat)].includes(id):v[cat]===id,a_=possede(cat,id),
   mot=p===0?(porte?'Choisi':'Gratuit'):a_?(porte?(multi(cat)?'À bord':'Choisi'):'À toi'):euros(p);
   return`<button type="button" class="t carte ${porte?'sel':''}" data-id="${id}"><i>${icone(cat,id,v)}</i><b>${n}</b><small>${mot}</small></button>`}).join('')+'</div>';
  boite.firstChild.scrollLeft=pos;
  if(!garder){const s=boite.querySelector('.sel');if(s)boite.firstChild.scrollLeft=Math.max(0,s.offsetLeft-boite.firstChild.offsetLeft-s.offsetWidth*2)}}
 const f=$('effet'),dit=note();f.hidden=!dit;f.textContent=dit;
 const b=$('acheter');b.hidden=!essai;
 if(essai){const p=article(essai.cat,essai.id)[2],assez=jeu.sous>=p;b.disabled=!uid||!assez;b.textContent=assez?'Acheter · '+euros(p):'Il te manque '+euros(p-jeu.sous);placer()}
}
let efface=0;function annoncer(t){$('info').textContent=t;$('info').classList.add('vu');clearTimeout(efface);efface=setTimeout(()=>$('info').classList.remove('vu'),1800)}
function changer(){essai=null;barque();menu()}
$('onglets').addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(!b)return;onglet=+b.dataset.o;changer()});
$('sousmenu').addEventListener('click',e=>{const b=e.target.closest('[data-s]');if(!b)return;sous[onglet]=+b.dataset.s;changer()});
$('choix').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(!b)return;
 const cat=ONGLETS[onglet][2][sous[onglet]][0],id=b.dataset.id;
 if(multi(cat)){const l=liste(cat),eff=equipement(cat)?article(cat,id)[3]:'';
   if(c[l].includes(id)){c[l]=c[l].filter(x=>x!==id);essai=null;sauver();if(eff)annoncer('Démonté')}
   else if(possede(cat,id)){c[l]=c[l].concat(id);essai=null;sauver();if(eff)annoncer(eff)}
   else essai=essai&&essai.id===id?null:{cat,id}}
 else if(possede(cat,id)){essai=null;if(c[cat]!==id){c[cat]=id;sauver();if(cat==='modele'&&article(cat,id)[3])annoncer(article(cat,id)[3])}}
 else essai={cat,id};
 barque();menu(true)});
let dernier=0;
$('acheter').onclick=()=>{
 if(!essai||!uid||Date.now()-dernier<600)return;dernier=Date.now();const {cat,id}=essai;reprendre(jeu);
 const p=article(cat,id)[2];if(possede(cat,id)||jeu.sous<p){essai=null;barque();return menu(true)}
 jeu.sous-=p;a.push(cat+':'+id);if(multi(cat)){const l=liste(cat);if(!c[l].includes(id))c[l].push(id)}else c[cat]=id;
 essai=null;sauver();barque();menu(true);annoncer(article(cat,id)[1]+' : c’est à toi');if(navigator.vibrate)navigator.vibrate(25)};
$('retour').onclick=e=>{e.preventDefault();$('voile').classList.remove('ouvert');Promise.race([envoi,new Promise(o=>setTimeout(o,2500))]).then(()=>setTimeout(()=>location.href='menu-peche.html',250))};
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
/* le clavier qui s'ouvre ne doit pas écraser le décor */
let attente=0;addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(()=>{if(document.activeElement&&document.activeElement.id==='nomsaisi'&&innerWidth===large&&innerHeight<haut)return;disposer()},150)});

/* ---------- on ouvre ---------- */
const police=Promise.all(['700 14px Oswald','300 14px Oswald'].map(f=>document.fonts.load(f))).catch(()=>{});
police.then(()=>{menu();disposer();prete=true;requestAnimationFrame(image)});
(async()=>{
 const s=(await sb.auth.getSession()).data.session;if(!s){location.replace('index.html');return}
 await police;
 uid=s.user.id;reprendre(s.user.user_metadata&&s.user.user_metadata.jeu);barque();menu();$('voile').classList.add('ouvert');
 const u=(await sb.auth.getUser()).data.user;
 if(u){const m=u.user_metadata;if(!(m.avatar&&m.avatar.v2)){location.replace('creation.html');return}
  reprendre([m.jeu,jeu].filter(Boolean).sort((x,y)=>(y.maj||0)-(x.maj||0))[0]);barque();menu(true)}
})().catch(()=>{$('voile').classList.add('ouvert');annoncer('Connexion trop lente, reviens au menu.')});
})();
