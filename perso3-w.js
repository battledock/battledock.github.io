/* Le Marin peint à part, pour que l'écran ne fige jamais. Les images peintes sont gardées sur le téléphone. */
self.window=self;
self.document={createElement:()=>new OffscreenCanvas(1,1)};
importScripts('perso3.js?v=11');
const VERSION='11',MAX=600;
/* le tiroir des images déjà peintes ; s'il est indisponible, on peint à chaque fois */
const tiroir=new Promise(ok=>{try{const r=indexedDB.open('bd_marin',1);r.onupgradeneeded=()=>r.result.createObjectStore('im');
  r.onsuccess=()=>{const db=r.result,m=db.transaction('im','readwrite').objectStore('im'),n=m.count();n.onsuccess=()=>{if(n.result>MAX)m.clear();ok(db)};n.onerror=()=>ok(db)};r.onerror=()=>ok(null)}catch(e){ok(null)}});
const lire=async cle=>{const db=await tiroir;if(!db)return null;return new Promise(ok=>{const r=db.transaction('im').objectStore('im').get(cle);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>ok(null)})};
const garder=async(cle,v)=>{const db=await tiroir;if(db)try{db.transaction('im','readwrite').objectStore('im').put(v,cle)}catch(e){}};
let file=[],ordre=0,occupe=false;
const aRanger=[];
const reste=new Map();
onmessage=m=>{const d=m.data;
  if(d.presse){for(const e of file)if(e.id===d.presse&&e.nom==='marche'&&!(e.i%2))e.p=.5+(e.i%4)*.05;return}
  if(d.stop){file=file.filter(e=>e.id!==d.stop);reste.delete(d.stop);return}
  const l=Marin.etapes(d),base=VERSION+JSON.stringify([d.type,d.choix,d.s,d.lum,d.taille,d.sm]);
  reste.set(d.id,l.length);for(const e of l)file.push(Object.assign(e,{id:d.id,n:ordre++,cle:base+e.nom+e.i}));
  travailler();
};
async function travailler(){
  if(occupe)return;occupe=true;await Marin.pret();
  while(file.length){
    let j=0;for(let i=1;i<file.length;i++)if(file[i].p<file[j].p||(file[i].p===file[j].p&&file[i].n<file[j].n))j=i;
    const e=file.splice(j,1)[0];let im=null,cv=null;
    try{const garde_=await lire(e.cle);if(garde_)im=await createImageBitmap(garde_);else{cv=e.faire();im=await createImageBitmap(cv)}}catch(x){console.error(x);if(!e.rate){e.rate=1;file.push(e);await new Promise(r=>setTimeout(r,200));continue}}
    if(im&&reste.has(e.id)){const n=reste.get(e.id)-1;n?reste.set(e.id,n):reste.delete(e.id);postMessage({id:e.id,nom:e.nom,i:e.i,im,fin:!n},[im])}
    if(cv)aRanger.push([e.cle,cv]);
    if(!file.length)while(aRanger.length&&!file.length){const[cle,c]=aRanger.shift();try{await garder(cle,await c.convertToBlob({type:'image/webp',quality:.92}))}catch(x){}await new Promise(r=>setTimeout(r,0))}
    await new Promise(r=>setTimeout(r,0));   /* le temps d'entendre les annulations */
  }
  occupe=false;
}
