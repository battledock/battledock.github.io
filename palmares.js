/* Le classement : une affiche ancienne pour le numéro 1, la liste imprimée dessous (ou à côté, téléphone couché).
   Les barques sont celles que les joueurs ont décorées au chantier. Lecture seule : la fonction palmares() du serveur. */
(function(){
const $=i=>document.getElementById(i),c=$('c'),ch=$('chips'),boite=$('liste'),cl=$('l');
let g=c.getContext('2d');
let sb=null;try{sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98')}catch(e){}

/* ---------- la barque de chaque joueur : mêmes couleurs qu'au chantier ---------- */
const TEINTES={ecume:'#f1ede2',marine:'#22385a',brique:'#a83a2c',pinede:'#3c7a55',safran:'#e0b040',azur:'#2e7f9e',corail:'#d9694c',lavande:'#7a6a9a',encre:'#23242c',or:'#d9a84a',nacre:'#e6dcf2',carbone:'#2b2f36',orfin:'#e8b73c'};
const TOILES={pirate:'#2a2a30',soie:'#b23a52',doree:'#e3b84e',ecrue:'#f2e8d0',blanche:'#fbfaf5',tannee:'#a0442e',nuit:'#2c3f62',ocre:'#d9a24a'};
const BASE={coque:'ecume',bande:'marine',carene:'brique',dedans:'azur',liston:'or',frise:'aucune',dorure:'aucune',motif:'uni',toile:'ecrue',teinte:'azur',embleme:'aucun',marque:'aucune',marqueC:'or',nom:'LA MOUETTE',nomC:'marine',pont:[],equip:[],fanion:'flamme',fanionC:'brique'};
const FORMES={frise:['aucune','double','vagues','damier','pointes'],dorure:['aucune','volutes','lauriers','cordage'],motif:['uni','bandes','pointe','raies','damier'],embleme:['aucun','ancre','soleil','etoile','sardine','poulpe'],marque:['aucune','etoile','ancre','soleil','sardine','oeil','poulpe'],fanion:['flamme','carre','fourche','aucun']};
const PONT=['lanterne','bouees','filet','caisses','casiers','rames'];
const EQUIP=['portecannes','appats','lamparo','vivier','treuil','froide','moteur','cabine','guirlande','canon','sirene','dauphin'];
/* ce que le joueur a enregistré n'est pas sûr : chaque valeur inconnue retombe sur celle de départ */
function rendu(b){const v=Object.assign({},BASE,b&&typeof b==='object'?b:{}),h=k=>TEINTES.hasOwnProperty(v[k])?TEINTES[v[k]]:TEINTES[BASE[k]],f=k=>FORMES[k].includes(v[k])?v[k]:BASE[k];
 return{coque:h('coque'),bande:h('bande'),carene:h('carene'),dedans:h('dedans'),liston:h('liston'),frise:f('frise'),dorure:f('dorure'),motif:f('motif'),
  toile:TOILES.hasOwnProperty(v.toile)?TOILES[v.toile]:TOILES.ecrue,teinte:h('teinte'),embleme:f('embleme'),marque:f('marque'),marqueC:h('marqueC'),
  nom:String(v.nom||BASE.nom).toUpperCase().slice(0,14),nomC:h('nomC'),pont:(Array.isArray(v.pont)?v.pont:[]).filter(i=>PONT.includes(i)),fanion:f('fanion'),fanionC:h('fanionC'),equip:(Array.isArray(v.equip)?v.equip:[]).filter(i=>EQUIP.includes(i)),modele:['chalutier','goelette','yacht'].includes(v.modele)?v.modele:null,mer:true,ferlee:false,repare:false}}
const coques=new Map();
function coque(j){const o=rendu(j.bateau),cle=JSON.stringify(o);let b=coques.get(cle);if(!b){Quai.ox=0;Quai.k=2;Quai.bateau(o);coques.set(cle,b=Quai.barque)}return b}
/* x au centre, eau à la ligne de flottaison */
function barque(j,x,eau,larg){const k=larg/353,q=2;g.drawImage(coque(j),0,0,430*q,364*q,x-larg/2-21*k,eau-364*k,430*k,364*k)}

/* ---------- le pinceau ---------- */
let W=0,H=0,D=1,graine=7,couche=false;
const al=()=>(graine=(graine*16807)%2147483647)/2147483647,U=(a,b)=>a+al()*(b-a);
const R=(x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
const P=(f,p)=>{g.fillStyle=f;g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.closePath();g.fill()};
const E=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()};
const RR=(x,y,w,h,r,f)=>{g.fillStyle=f;g.beginPath();g.roundRect?g.roundRect(x,y,w,h,r):g.rect(x,y,w,h);g.fill()};
const lin=(x0,y0,x1,y1,...a)=>{const q=g.createLinearGradient(x0,y0,x1,y1);a.forEach((v,i)=>q.addColorStop(i/(a.length-1),v));return q};
/* le texte rapetisse jusqu'à tenir dans la largeur donnée */
const T=(x,y,t,px,col,o={})=>{const f=o.f||'700 {}px Oswald';g.letterSpacing=(o.e||0)+'px';let p=px;g.font=f.replace('{}',p);while(o.m&&p>6&&g.measureText(t).width>o.m){p-=.5;g.font=f.replace('{}',p)}g.fillStyle=col;g.textAlign=o.a||'center';g.textBaseline='middle';g.fillText(t,x,y);const w=g.measureText(t).width;g.letterSpacing='0px';return w};
const PF9='900 {}px Playfair',PFI='italic 700 {}px Playfair';
const papier=(w,h)=>{R(0,0,w,h,'#f3e6c8');graine=11;for(let i=0;i<w*h/90;i++)R(U(0,w),U(0,h),1,1,al()<.5?'rgba(120,80,30,.12)':'rgba(255,255,255,.4)')};

/* ---------- les trois classements ---------- */
const nombre=n=>Math.round(n).toLocaleString('fr-FR').replace(/\u202f/g,' ');
const TRIS={
 sous:{val:j=>j.sous,dit:v=>nombre(v)+' €',sous:'N° 1 DU PORT'},
 gros:{val:j=>j.gros,dit:v=>v?nombre(v)+' cm':'—',sous:'LA PLUS GROSSE PRISE'},
 especes:{val:j=>j.especes,dit:v=>v+' / 70',sous:'LE CARNET LE PLUS REMPLI'}};
let tri='sous',joueurs=null,rangs=[];
function trier(){const t=TRIS[tri];rangs=joueurs?joueurs.slice().sort((a,b)=>t.val(b)-t.val(a)):[]}
/* personne n'a encore rien fait : l'affiche attend son champion */
const champion=()=>rangs.length&&TRIS[tri].val(rangs[0])>0?rangs[0]:null;

/* ---------- l'affiche ---------- */
let zone,fond,A;
function disposer(){
 W=innerWidth;H=innerHeight;D=Math.min(2,devicePixelRatio||1);
 couche=matchMedia('(orientation:landscape) and (max-height:600px)').matches;
 const uu=$('retour').offsetWidth/42,tete=document.querySelector('header').getBoundingClientRect();
 if(couche)ch.style.cssText=`right:${Math.max(10,14*uu)}px;top:${tete.top+tete.height/2}px;transform:translateY(-50%)`;
 else ch.style.cssText=`left:0;right:0;top:${tete.bottom+9*uu}px`;
 const haut=Math.round((couche?tete.bottom:ch.getBoundingClientRect().bottom)+9*uu),reste=H-haut,large=Math.min(W,560),x0=(W-large)/2;
 zone=couche?{hero:{x:0,y:haut,w:W*.5,h:reste-4},liste:{x:W*.52,y:haut+6,w:W*.48-14,h:reste-12}}
   :{hero:{x:x0,y:haut,w:large,h:Math.round(reste*.58)},liste:{x:x0+10,y:haut+Math.round(reste*.58)+4,w:large-20,h:reste-Math.round(reste*.58)-8}};
 c.width=Math.round(W*D);c.height=Math.round(H*D);c.style.height=H+'px';
 const h=zone.hero,m=10,x=h.x+m,y=h.y+m,w=h.w-2*m,a=h.h-m-4,hz=y+a*.56,cx=x+w*.56,rs=Math.min(a*.34,w*.34);
 A={x,y,w,a,hz,cx,rs,lb:Math.min(w*.74,a*.84),eau:y+a*.79};
 peindreFond();
 const l=zone.liste;boite.style.cssText=`left:${l.x}px;top:${l.y}px;width:${l.w}px;height:${l.h}px`;
 liste();affiche(performance.now())}
/* ce qui ne bouge pas est peint une seule fois */
function peindreFond(){
 fond=document.createElement('canvas');fond.width=c.width;fond.height=c.height;const vrai=g;g=fond.getContext('2d');g.setTransform(D,0,0,D,0,0);
 const {x,y,w,a,hz,cx,rs}=A;papier(W,H);
 R(0,0,W,zone.hero.y-4,'#14415c');R(0,zone.hero.y-4,W,4,'#c4563a');
 g.save();g.beginPath();g.rect(x,y,w,a);g.clip();
 R(x,y,w,a,lin(0,y,0,hz,'#e9774a','#f4a75a','#fbdc9c'));
 const sy=hz-rs*.55;for(let k=4;k>0;k--)E(cx,sy,rs*(1+k*.28),rs*(1+k*.28),'rgba(255,236,170,.13)');
 E(cx,sy,rs,rs,'#fff0c2');for(let k=0;k<6;k++)R(cx-rs,sy+rs*(.02+k*.14),rs*2,rs*(.015+k*.012),'#f6bf74');
 P('#a85f62',[x,hz,x,hz-a*.16,x+w*.1,hz-a*.21,x+w*.19,hz-a*.11,x+w*.27,hz-a*.14,x+w*.4,hz]);
 P('#7c4a5e',[x+w*.66,hz,x+w*.78,hz-a*.09,x+w*.88,hz-a*.07,x+w,hz-a*.15,x+w,hz]);
 {const px=x+w*.87,py=hz-a*.07,ph=a*.2,pl=ph*.11;P('#fdf4dc',[px-pl,py,px-pl*.62,py-ph,px+pl*.62,py-ph,px+pl,py]);for(const q of[.18,.56])P('#c4402f',[px-pl*(1-q*.4),py-ph*q,px-pl*(1-(q+.18)*.4),py-ph*(q+.18),px+pl*(1-(q+.18)*.4),py-ph*(q+.18),px+pl*(1-q*.4),py-ph*q]);R(px-pl*.8,py-ph-pl*1.1,pl*1.6,pl*1.1,'#14415c');P('#c4402f',[px-pl,py-ph-pl*1.1,px,py-ph-pl*2.4,px+pl,py-ph-pl*1.1])}
 R(x,hz,w,y+a-hz,lin(0,hz,0,y+a,'#3f9a9c','#1c6c7e','#0f4660'));
 graine=23;for(let k=0;k<90;k++){const t=al(),yy=hz+4+t*(y+a-hz);R(U(x,x+w),yy,U(8,30)*(t+.3),1+t*1.4,al()<.5?'rgba(255,255,255,.16)':'rgba(8,40,60,.25)')}
 g.restore();g=vrai}
/* ce qui vit : les reflets du soleil, les mouettes, la barque qui tangue */
function affiche(ms){
 if(!A)return;const s=ms/1000,{x,y,w,a,hz,cx,rs,lb,eau}=A;
 g.setTransform(1,0,0,1,0,0);g.drawImage(fond,0,0);g.setTransform(D,0,0,D,0,0);
 g.save();g.beginPath();g.rect(x,y,w,a);g.clip();
 graine=41;for(let k=0;k<46;k++){const t=k/46,yy=hz+2+t*t*(y+a-hz),lw=rs*(1.5-t)*U(.3,1),d=Math.sin(s*1.3+k*1.7)*6;R(cx-lw/2+U(-8,8)+d,yy,lw,1+t*3,'rgba(255,226,160,'+(.85-t*.5)+')')}
 [[.2,.2,1],[.27,.15,.7],[.8,.24,.8]].forEach(([dx,dy,k],i)=>{const px=x+w*dx+Math.sin(s*.3+i*2)*w*.04,py=y+a*dy+Math.sin(s*.9+i)*3,b=4+Math.sin(s*3+i*2)*2;g.strokeStyle='#6a3a48';g.lineWidth=1.8;g.beginPath();g.moveTo(px-9*k,py);g.quadraticCurveTo(px-4*k,py-b*k,px,py);g.quadraticCurveTo(px+4*k,py-b*k,px+9*k,py);g.stroke()});
 const n=champion(),moi=rangs.find(j=>j.moi),vu=n||moi||{bateau:null},houle=Math.sin(s*1.4)*2.2,roulis=Math.sin(s*1.1)*.012;
 g.save();g.globalAlpha=.25;g.translate(cx,eau);g.scale(1,-.28);barque(vu,0,0,lb);g.restore();
 g.save();g.translate(cx,eau+houle);g.rotate(roulis);barque(vu,0,0,lb);g.restore();
 for(let k=0;k<16;k++)E(cx+U(-.48,.48)*lb+Math.sin(s*1.6+k)*3,eau+U(-2,3),U(.03,.12)*lb,U(.8,1.8),'rgba(255,250,235,.8)');
 R(x,y+a-a*.26,w,a*.26,lin(0,y+a*.74,0,y+a,'rgba(9,36,54,0)','rgba(9,36,54,.92)','rgba(9,36,54,.96)'));
 const t=TRIS[tri],titre=!joueurs?'…':n?n.pseudo.toUpperCase():'À QUI LE TOUR ?',dessous=!joueurs?'LE PORT COMPTE SES PÊCHEURS':n?t.sous+'  ·  '+t.dit(t.val(n)):'LA PLACE DE N° 1 EST LIBRE';
 T(x+w/2,y+a*.875,titre,Math.min(52,a*.12),'#fff1cf',{f:PF9,e:n?5:1,m:w-26});
 T(x+w/2,y+a*.953,dessous,Math.max(9,Math.min(15,a*.038)),'#ffc96e',{e:2,m:w-20});
 g.restore();
 g.strokeStyle='#14415c';g.lineWidth=3;g.strokeRect(x,y,w,a);g.strokeStyle='rgba(255,241,207,.7)';g.lineWidth=1.2;g.strokeRect(x+5,y+5,w-10,a-10)}

/* ---------- la liste ---------- */
function liste(){
 const l=zone.liste,debut=champion()?1:0,vus=rangs.slice(debut),places=Math.max(vus.length,6-debut+0),
  cap=Math.max(50,Math.min(68,$('retour').offsetWidth*1.05)),gr=cap/50,rh=Math.max(30,Math.min(cap,l.h/Math.min(places,6))),total=Math.max(places,1),hc=Math.max(l.h,total*rh),dy=Math.max(0,(l.h-total*rh)/2),t=TRIS[tri];
 const dl=Math.min(D,hc>4000?1:D);cl.width=Math.round(l.w*dl);cl.height=Math.round(hc*dl);cl.style.height=hc+'px';
 const vrai=g;g=cl.getContext('2d');g.setTransform(dl,0,0,dl,0,0);g.clearRect(0,0,l.w,hc);
 let ligneMoi=-1;
 for(let k=0;k<total;k++){const j=vus[k],yy=dy+k*rh+rh/2,me=j&&j.moi,rang=debut+k+1;
  if(me){ligneMoi=k;RR(2,yy-rh*.44,l.w-4,rh*.88,4,'#c4563a')}
  g.globalAlpha=j?1:.38;
  T(rh*.46,yy+1,String(rang),rh*.5,me?'#fff1cf':'#c4563a',{f:PF9,m:rh*.8});
  if(j)barque(j,rh*1.35,yy+rh*.4,rh*.9);
  const val=j?t.dit(t.val(j)):'',pw=j?T(l.w-8,yy+1,val,Math.min(18*gr,rh*.39),me?'#fff1cf':'#14415c',{a:'right',m:l.w*.34}):0;
  const nw=T(rh*2,yy+1,j?j.pseudo:joueurs?'Place à prendre':'',Math.min(21*gr,rh*.45),me?'#fff':'#14415c',{a:'left',f:PFI,m:l.w-rh*2-pw-(j?30:12)});
  if(j){g.fillStyle=me?'rgba(255,241,207,.7)':'rgba(20,65,92,.4)';for(let px=rh*2+nw+9;px<l.w-pw-16;px+=7)g.fillRect(px,yy+rh*.12,2,2)}
  g.globalAlpha=1;
  if(k<total-1&&!me)R(4,dy+(k+1)*rh,l.w-8,.7,'rgba(20,65,92,.14)')}
 g=vrai;
 /* ma ligne reste en vue, même avec beaucoup de joueurs */
 boite.scrollTop=ligneMoi<0?0:Math.max(0,dy+ligneMoi*rh+rh/2-l.h/2)}

/* ---------- on ouvre ---------- */
let vue=0,pret=false;
function image(ms){requestAnimationFrame(image);if(!pret||ms-vue<33)return;vue=ms;affiche(ms)}
ch.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(!b)return;tri=b.dataset.t;ch.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(navigator.vibrate)navigator.vibrate(12);trier();if(pret){liste();affiche(performance.now())}});
$('retour').onclick=e=>{e.preventDefault();$('voile').classList.remove('ouvert');setTimeout(()=>location.href='menu-peche.html',300)};
$('info').onclick=()=>location.reload();
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
let attente=0;addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(()=>{if(pret)disposer()},150)});
const rate=()=>{$('info').textContent='Connexion trop lente · réessayer';$('info').style.display='block'};
const polices=Promise.all(['700 14px Oswald','900 20px Playfair','italic 700 14px Playfair'].map(f=>document.fonts.load(f))).catch(()=>{});
polices.then(()=>{disposer();pret=true;$('voile').classList.add('ouvert');requestAnimationFrame(image)});
(async()=>{
 const s=(await sb.auth.getSession()).data.session;if(!s){location.replace('index.html');return}
 const r=await sb.rpc('palmares');if(r.error||!Array.isArray(r.data))throw r.error;
 joueurs=r.data.map(j=>({pseudo:String(j.pseudo||'Docker'),sous:+j.sous||0,gros:+j.gros||0,especes:+j.especes||0,bateau:j.bateau,moi:!!j.moi}));
 trier();await polices;liste();affiche(performance.now());
})().catch(rate);
})();
