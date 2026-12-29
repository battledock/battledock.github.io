/* la boutique du matériel : les rayons, un rayon ouvert, mon sac. La partie (jeu) est la même que celle du chantier. */
(function(){
const $=i=>document.getElementById(i);
const sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
let jeu={sous:0,sac:[],canne:0,moulinet:0,appat:0,taille:0,mission:0,fait:0,maj:0},uid=null,envoi=Promise.resolve(),dernier=0,sur='',attendre=0,efface=0,vu=0;
const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const euros=n=>Math.round(n).toLocaleString('fr-FR')+' €';
const materiel=()=>jeu.materiel||{};
const ray=k=>RAYONS.findIndex(r=>r[0]===k);
/* ce qui est gratuit est à tout le monde */
const possede=(k,i)=>RAYONS[ray(k)][3][i][1]===0||(materiel().a||[]).includes(k+':'+i);
const porte=k=>{const v=(materiel().p||{})[k];return Number.isInteger(v)&&possede(k,v)?v:(RAYONS[ray(k)][3][0][1]===0?0:-1)};
const nombre=k=>RAYONS[ray(k)][3].filter((_,i)=>possede(k,i)).length;
function reprendre(distant){const g=[distant,uid&&lire('bd_jeu_'+uid)].filter(Boolean).sort((x,y)=>(y.maj||0)-(x.maj||0))[0];if(g)jeu=Object.assign({},jeu,g)}
function sauver(){jeu.maj=Date.now();if(!uid)return;try{localStorage.setItem('bd_jeu_'+uid,JSON.stringify(jeu))}catch(e){}
 const copie=JSON.parse(JSON.stringify(jeu));envoi=envoi.then(()=>sb.auth.updateUser({data:{jeu:copie}})).catch(()=>{})}

const bouchon=`<svg class="o" viewBox="-4 -4 108 108"><path d="M50 4v24M50 74v22" stroke="#6c7d8e" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="52" rx="23" ry="30" fill="url(#blanc)"/><path d="M27 52a23 30 0 0 1 46 0z" fill="url(#rouge)"/><ellipse cx="40" cy="36" rx="5" ry="10" fill="#fff" opacity=".65"/><circle cx="50" cy="96" r="4" fill="#c93f31"/></svg>`;
const couteau=`<svg class="o" viewBox="-4 -4 108 108"><g transform="rotate(-45 50 50)"><path d="M46 46H92Q100 46 92 56Q76 66 46 62Z" fill="url(#ac)"/><path d="M48 50H88" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><rect x="40" y="42" width="8" height="24" rx="3" fill="url(#or)"/><rect x="2" y="44" width="40" height="19" rx="9" fill="url(#bois)"/><circle cx="14" cy="53" r="3" fill="url(#or)"/><circle cx="29" cy="53" r="3" fill="url(#or)"/></g></svg>`;
const sac=`<svg class="o" viewBox="0 0 48 48"><path d="M12 18h24l3 24H9z" fill="url(#cuir)"/><path d="M17 18v-3a7 7 0 0 1 14 0v3" fill="none" stroke="#6e441f" stroke-width="3.500"/><rect x="16" y="27" width="16" height="9" rx="2.500" fill="url(#or)"/></svg>`;
const ic=(k,i)=>`<svg class="o" viewBox="-4 -4 108 108">${ART[k](i)}</svg>`;
/* les dessins des rayons, dans l'ordre du catalogue */
const TUILES=[['cannes',4],['moulinets',3],['fils',2],['hamecons',8],['appats',3],['leurres',3],['bouchons'],['couteaux'],['electro',2],['moteurs',4],['folies',7]];
const ouvert=()=>{const h=decodeURIComponent(location.hash.slice(1));return h==='sac'||ray(h)>=0?h:''};

function article(k,i){const r=RAYONS[ray(k)],[n,p]=r[3][i],[rn,rc]=RARETE(p),force=10+i*10,a=possede(k,i),est=porte(k)===i,cle=k+':'+i;
 const [mot,genre]=est?['✓ Utilisé','porte']:a?['Utiliser','amoi']:jeu.sous<p?[euros(p),'cher']:sur===cle?['Confirmer','sur']:[euros(p),''];
 return`<div class="a ${est?'porte':''}"><div class="v"><svg viewBox="-4 -4 108 108">${ART[k](i)}</svg></div><div class="d"><em style="color:${rc}">${rn}</em><b>${n}</b><span>${r[2]}<i><s style="width:${force}%"></s></i>${force}</span></div><button type="button" class="${genre}" data-k="${k}" data-i="${i}" ${uid?'':'disabled'}>${mot}</button></div>`}
function voir(){
 const h=ouvert(),gr=$('grille'),li=$('liste');
 $('sous').textContent=uid?Math.round(jeu.sous).toLocaleString('fr-FR'):'';
 gr.hidden=!!h;li.hidden=!h;
 if(!h){const total=RAYONS.reduce((s,r)=>s+nombre(r[0]),0);
  $('titre').textContent='Le matériel';$('sous-titre').textContent='Les rayons';
  gr.innerHTML=TUILES.map(([k,i],j)=>`<button type="button" class="r ${j===vu?'sel':''}" data-r="${k}">${k==='bouchons'?bouchon:k==='couteaux'?couteau:ic(k,i)}<b>${RAYONS[j][1]}</b><small>${nombre(k)} / 10</small></button>`).join('')+`<button type="button" class="r ${vu===11?'sel':''}" data-r="sac">${sac}<b>Mon sac</b><small>${total} objet${total>1?'s':''}</small></button>`;return}
 if(h==='sac'){const l=[];RAYONS.forEach(([k])=>{for(let i=0;i<10;i++)if(possede(k,i))l.push(article(k,i))});
  $('titre').textContent='Mon sac';$('sous-titre').textContent=l.length+' objet'+(l.length>1?'s':'');li.innerHTML=l.join('')||'<p class="vide">Ton sac est vide.</p>';return}
 $('titre').textContent=RAYONS[ray(h)][1];$('sous-titre').textContent=nombre(h)+' / 10';
 li.innerHTML=RAYONS[ray(h)][3].map((_,i)=>article(h,i)).join('');
}
function annoncer(t){$('info').textContent=t;$('info').classList.add('vu');clearTimeout(efface);efface=setTimeout(()=>$('info').classList.remove('vu'),1800)}
function ouvrir(){sur='';voir();$('liste').scrollTop=0}

$('grille').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(!b)return;const h=b.dataset.r;vu=h==='sac'?11:ray(h);history.pushState({rayon:h},'','#'+h);ouvrir()});
$('liste').addEventListener('click',e=>{const b=e.target.closest('button[data-k]');if(!b||!uid||Date.now()-dernier<350)return;dernier=Date.now();reprendre(jeu);
 const k=b.dataset.k,i=+b.dataset.i,[n,p]=RAYONS[ray(k)][3][i],cle=k+':'+i,m=materiel(),a=(m.a||[]).slice();
 if(porte(k)===i)return;
 if(!possede(k,i)){
  if(jeu.sous<p){sur='';voir();return annoncer('Il te manque '+euros(p-jeu.sous))}
  /* un premier toucher demande confirmation : pas d'achat par erreur en faisant défiler */
  if(sur!==cle){sur=cle;voir();clearTimeout(attendre);attendre=setTimeout(()=>{sur='';voir()},3000);return}
  jeu.sous-=p;a.push(cle);annoncer(n+' : c’est à toi');if(navigator.vibrate)navigator.vibrate(25)}
 sur='';jeu.materiel={a:a,p:Object.assign({},m.p,{[k]:i})};sauver();voir()});

/* retour : de la liste aux rayons, des rayons au dock (le bouton retour du téléphone fait pareil) */
const partir=()=>Promise.race([envoi,new Promise(o=>setTimeout(o,2500))]).then(()=>location.href='menu-peche.html');
$('retour').addEventListener('click',()=>{if(!ouvert())return partir();if(history.state&&history.state.rayon)history.back();else{history.replaceState(null,'',location.pathname);ouvrir()}});
addEventListener('popstate',ouvrir);
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

/* le fond : les courbes de profondeur d'une carte marine, très fines */
function fond(){const c=$('fond'),W=innerWidth,H=innerHeight,D=Math.min(2,devicePixelRatio||1),g=c.getContext('2d');c.width=Math.round(W*D);c.height=Math.round(H*D);g.scale(D,D);
 g.fillStyle='#f7f2e7';g.fillRect(0,0,W,H);
 const q=g.createRadialGradient(W/2,H*.3,10,W/2,H*.45,H*.8);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,W,H);
 const M=Math.min(W,H),B=[[-.05,.1,.3,1],[1.1,.3,.34,.9],[.15,.72,.36,.85],[.9,.95,.32,1],[.55,-.05,.2,.6]];
 const f=(x,y)=>{let v=0;for(const[a,b,r,k]of B){const dx=x-a*W,dy=y-b*H;v+=k*Math.exp(-(dx*dx+dy*dy)/(2*(r*M)**2))}return v+.05*Math.sin(x*.045+y*.02)+.04*Math.sin(y*.05-x*.017)};
 const P=5,nx=Math.ceil(W/P)+1,ny=Math.ceil(H/P)+1,V=new Float32Array(nx*ny);for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)V[j*nx+i]=f(i*P,j*P);
 const C=[[0,0],[1,0],[1,1],[0,1]];
 for(let n=1;n<=13;n++){const niv=n*.085;g.beginPath();
  for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const o=j*nx+i,v=[V[o],V[o+1],V[o+nx+1],V[o+nx]],t=[];for(let k=0;k<4;k++){const l=(k+1)%4;if((v[k]<niv)!==(v[l]<niv)){const u=(niv-v[k])/(v[l]-v[k]);t.push([(i+C[k][0]+(C[l][0]-C[k][0])*u)*P,(j+C[k][1]+(C[l][1]-C[k][1])*u)*P])}}for(let k=0;k+1<t.length;k+=2){g.moveTo(...t[k]);g.lineTo(...t[k+1])}}
  g.strokeStyle='rgba(40,100,120,'+(n%4?.13:.24)+')';g.lineWidth=.8;g.stroke()}
 /* une rose des vents au trait, à peine posée */
 g.save();g.translate(W/2,Math.max(70,H*.135));g.strokeStyle='rgba(150,115,50,.22)';g.lineWidth=.8;const r=Math.min(W,H*.56)*.23;for(const k of[1,.93,.55]){g.beginPath();g.arc(0,0,r*k,0,7);g.stroke()}
 for(let i=0;i<64;i++){const t=i*Math.PI/32;g.beginPath();g.moveTo(Math.cos(t)*r*.93,Math.sin(t)*r*.93);g.lineTo(Math.cos(t)*r*(i%8?.97:1),Math.sin(t)*r*(i%8?.97:1));g.stroke()}
 for(let i=0;i<8;i++){g.save();g.rotate(i*Math.PI/4);const l=r*(i%2?.82:1.22);g.beginPath();g.moveTo(0,-l);g.lineTo(r*.07,-r*.07);g.lineTo(0,0);g.lineTo(-r*.07,-r*.07);g.closePath();g.stroke();g.restore()}g.restore()}

let attente=0,taille='';const redessiner=()=>{const t=innerWidth+'x'+innerHeight;if(t===taille)return;taille=t;fond()};
addEventListener('resize',()=>{clearTimeout(attente);attente=setTimeout(redessiner,150)});
document.body.insertAdjacentHTML('beforeend',DEFS);
{const h=ouvert();if(h)vu=h==='sac'?11:ray(h)}
voir();redessiner();
(async()=>{const{data}=await sb.auth.getUser();
 if(!data.user){const s=await sb.auth.getSession();if(!s.data.session)location.replace('index.html');return}
 uid=data.user.id;reprendre(data.user.user_metadata.jeu);voir()})();
})();
