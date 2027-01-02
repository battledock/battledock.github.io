// Les grades et les postes qu'ils ouvrent. Un seul endroit pour les regler.
// Le compte garde « etoiles » a son ancienne echelle (les boutiques s'en servent) : un tour n'en donne plus qu'une petite part, rangee dans « xp » (douziemes).
import {atout} from './matos.js';
export const GR=[[0,'Docker occasionnel',1],[4,'Nouveau docker',1.1],[10,'Docker',1.2],[20,'Chauffeur',1.3],[34,'Pointeur',1.4],[52,'Docker mensuel',1.55],[76,'Contremaître',1.7],[108,'Chef de service',1.9],[150,'Directeur du port',2.2],[210,'Légende du port',2.6]];
export const PART=12;
// etoiles : ce qu'il faut pour que le poste s'ouvre ; x : douziemes gagnes par etoile du tour ; paie : un tres bon tour, au premier grade
export const POSTES=[
 {cle:'placeur',nom:'Placeur ro-ro',le:'Le placeur',et:0,x:2,paie:64,page:'placeur.html?v=7',mot:'Cinq remorques à ranger dans la cale'},
 {cle:'saisie',nom:'Saisissage',le:'Le saisissage des remorques',et:4,x:2,paie:87,page:'saisie.html?v=4',mot:'Quatre remorques à enchaîner dans la cale'},
 {cle:'twists',nom:'Les twists',le:'Le poste des twists',et:10,x:3,paie:104,page:'twist.html?v=4',mot:'Six boîtes sous le portique'},
 {cle:'barres',nom:'Les barres',le:'Le saisissage des conteneurs',et:10,x:3,paie:101,page:'barres.html?v=3',mot:'Quatre croix à serrer au spanner, à bord'},
 {cle:'grue',nom:'Portiqueur',le:'Le portique',et:20,x:4,paie:118,page:'grue.html?v=4',mot:'Cinq conteneurs, trente mètres plus bas'}];
export const niveau=d=>((d||{}).etoiles||0)+((d||{}).xp||0)/PART,grade=n=>GR.filter(g=>n>=g[0]).pop(),suivant=n=>GR.find(g=>n<g[0]);
export const ouvert=(d,p)=>niveau(d)>=p.et||!!((d||{}).records||{})[p.cle];
// ou on en est entre deux grades, de 0 a 1
export const avance=n=>{const s=suivant(n);if(!s)return 1;const g=grade(n);return(n-g[0])/(s[0]-g[0])};
const ET='<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/>';
// la fin d'un poste : note en %, gain en euros. Paie, etoiles du tour, chemin vers le grade suivant
export async function solde(cle,note,gain){const C=window.COMPTE,el=document.getElementById('paie');el.textContent='';if(!C)return;await C.pret;const d=C.jeu.docker||{},p=POSTES.find(p=>p.cle===cle),n0=niveau(d),g=grade(n0),e=note>=85?3:note>=65?2:note>=40?1:0,co={...C.jeu.coups},pan=co.pan>0&&gain>0,cafe=co.cafe>0&&e>0,s=Math.round(gain*g[2]*(1+atout('thermos')+(pan?.3:0))),re={...(d.records||{})},v=re[cle]||{p:0,e:0};re[cle]={p:Math.max(v.p||0,s),e:Math.max(v.e||0,e)};
 const avant=POSTES.filter(q=>!ouvert(d,q)),xp=(d.xp||0)+e*p.x*(cafe?2:1),nd={...d,etoiles:(d.etoiles||0)+Math.floor(xp/PART),xp:xp%PART,shifts:(d.shifts||0)+1,records:re,niveaux:d.niveaux||{}};if(pan)co.pan--;if(cafe)co.cafe--;if(pan||cafe)C.jeu.coups=co;C.payer(s,nd);if(pan||cafe)C.changer(j=>{j.coups=co});
 const n=niveau(nd),h=grade(n),su=suivant(n),neuf=avant.filter(q=>ouvert(nd,q)),pc=x=>Math.floor(x*100);
 el.innerHTML='+ '+s+' € '+[0,1,2].map(k=>`<svg viewBox="0 0 24 24" class="${k<e?'on':''}">${ET}</svg>`).join('')+(pan||cafe?`<small>${[pan?'Pan bagnat, + 30 %':'',cafe?'Café du foyer, étoiles doubles':''].filter(Boolean).join('. ')}</small>`:'')+(h!==g?`<small>Tu passes ${h[1].toLowerCase()} !${neuf.length?' '+neuf.map(q=>q.le).join(', ')+' s’ouvre à toi.':''}</small>`:'')+(su?`<span class="route" style="display:block;width:min(250px,76vw);margin:9px auto 0;font:400 13px/1.4 Jost,sans-serif;color:#fff"><span style="display:block;height:4px;border-radius:2px;background:rgba(255,246,230,.24);overflow:hidden;margin-bottom:5px"><span class="jus" style="display:block;height:100%;border-radius:2px;background:#f3d48e;transform-origin:left;transform:scaleX(${h===g?avance(n0):0});transition:transform 1.1s .35s ease-out"></span></span>${su[1]} à ${pc(avance(n))} %</span>`:'');
 const j=el.querySelector('.jus');if(j)requestAnimationFrame(()=>requestAnimationFrame(()=>{j.style.transform=`scaleX(${avance(n)})`}))}
