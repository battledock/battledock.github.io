/* PERSO3 — personnage 3D modulaire (modèles « Universal Base Characters » de Quaternius, CC0). */
import * as THREE from 'three';
import {GLTFLoader} from './lib/three/GLTFLoader.js';
const D='assets/perso/';
export const COULEURS={
 peau:['#f2cdb0','#e6b28c','#d49a72','#bd8059','#99603f','#77472f','#533022'],
 cheveux:['#2a211d','#4a3120','#74491f','#a86f30','#d6a955','#ead59a','#9a9ea6','#b23b24','#70429c','#2d70a0'],
 yeux:[0,30,75,170,200,290],
 habit:[null,'#3d63a8','#1f2f55','#b8382c','#2f7a55','#f0c11f','#ee7a1c','#e8e2d2','#33333c','#7d5436','#a04f86']};
export const DEF={sexe:0,peau:1,yeux:0,coiffe:2,cheveux:1,barbe:0,tenue:0,haut:0,bas:0,chaussures:0,tete:0};
const COIFFES=['buzzedfemale','buzzed','simpleparted','long','buns'];
export const LISTES={sexe:['Homme','Femme'],coiffe:['chauve','rasés','court','raie','longs','chignons'],barbe:['aucune','barbe'],tenue:['chemise','veste de cuir'],tete:['rien','casque','bonnet']};

export function creer(canvas){
  const rendu=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
  rendu.setPixelRatio(Math.min(devicePixelRatio||1,2));rendu.toneMapping=THREE.ACESFilmicToneMapping;rendu.shadowMap.enabled=true;
  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,30);
  scene.add(new THREE.HemisphereLight('#dfe6ff','#8a6248',2));
  const sol=new THREE.DirectionalLight('#fff0d8',2.4);sol.position.set(-1.5,3,3);scene.add(sol);
  const contre=new THREE.DirectionalLight('#ff9a4a',2.8);contre.position.set(2.5,2,-2.5);scene.add(contre);
  const face=new THREE.DirectionalLight('#ffffff',.6);face.position.set(0,1.5,4);scene.add(face);
  const ombre=new THREE.Mesh(new THREE.CircleGeometry(.5,32),new THREE.MeshBasicMaterial({color:'#000',transparent:true,opacity:.28,depthWrite:false}));
  ombre.rotation.x=-Math.PI/2;ombre.scale.y=.6;scene.add(ombre);
  const socle=new THREE.Group();scene.add(socle);

  const charge=new GLTFLoader(),cache={},textures=new Map();
  const lire=n=>cache[n]||(cache[n]=charge.loadAsync(D+n+'.gltf'));
  const clip=fetch(D+'idle.json').then(r=>r.json()).then(j=>THREE.AnimationClip.parse(j.clip));

  /* recolore une texture : garde le relief (la luminosité), change la teinte */
  function teinte(map,couleur,mode){
    if(!map)return map;const cle=map.uuid+mode+couleur;if(textures.has(cle))return textures.get(cle);
    const img=map.image,c=document.createElement('canvas');c.width=img.width;c.height=img.height;
    const g=c.getContext('2d',{willReadFrequently:true});
    if(mode==='rotation'){g.filter='hue-rotate('+couleur+'deg)';g.drawImage(img,0,0)}
    else{g.drawImage(img,0,0);const d=g.getImageData(0,0,c.width,c.height),p=d.data;
      let s=0,n=0;for(let i=0;i<p.length;i+=64){const l=p[i]*.3+p[i+1]*.59+p[i+2]*.11;if(p[i+3]>200&&l>12){s+=l;n++}}
      const moy=s/(n||1),rvb=[1,3,5].map(i=>parseInt(couleur.slice(i,i+2),16));
      for(let i=0;i<p.length;i+=4){const k=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)/moy;
        for(let j=0;j<3;j++){const v=rvb[j];p[i+j]=mode==='habit'?v*Math.min(1.25,Math.pow(k,.6)):k<=1?v*(.25+.75*k):v+(255-v)*Math.min(1,(k-1)*.5)}}
      g.putImageData(d,0,0)}
    const t=map.clone();t.source=new THREE.Source(c);t.needsUpdate=true;textures.set(cle,t);return t;
  }
  function peindre(mesh,ap,habit){
    const o=mesh.userData.origine||(mesh.userData.origine=mesh.material),m=o.clone(),n=o.name;
    if(/Superhero|Regular/.test(n))m.map=teinte(o.map,COULEURS.peau[ap.peau],'peau');
    else if(/Hair/.test(n))m.map=teinte(o.map,COULEURS.cheveux[ap.cheveux],'peau');
    else if(/Eyes/.test(n))m.map=teinte(o.map,COULEURS.yeux[ap.yeux],'rotation');
    else if(habit&&COULEURS.habit[habit])m.map=teinte(o.map,COULEURS.habit[habit],'habit');
    m.side=/Hair/.test(n)?THREE.DoubleSide:o.side;mesh.material=m;
  }
  /* sous les habits, on ne garde du corps que la tête et le cou */
  function teteSeule(mesh){
    const g=mesh.geometry,si=g.attributes.skinIndex,sw=g.attributes.skinWeight,os=mesh.skeleton.bones,id=g.index.array,garde=[];
    const ok=v=>{let b=0,w=-1;for(let k=0;k<4;k++){const x=sw.getComponent(v,k);if(x>w){w=x;b=si.getComponent(v,k)}}return /head|neck/i.test(os[b].name)};
    for(let i=0;i<id.length;i+=3)if(ok(id[i])||ok(id[i+1])||ok(id[i+2]))garde.push(id[i],id[i+1],id[i+2]);
    mesh.geometry=g.clone();mesh.geometry.setIndex(garde);
  }
  const meshes=g=>{const l=[];g.updateMatrixWorld(true);g.traverse(o=>{if(o.isSkinnedMesh)l.push(o)});return l};
  const corps={};
  function preparer(sexe){
    return corps[sexe]||(corps[sexe]=Promise.all([lire('corps_'+sexe),clip]).then(([m,c])=>{
      const racine=m.scene,os={};racine.traverse(o=>{if(o.isBone)os[o.name]=o});
      for(const x of meshes(racine)){x.frustumCulled=false;if(/Superhero/.test(x.material.name))teteSeule(x)}
      const mix=new THREE.AnimationMixer(racine);mix.clipAction(c).play();mix.update(0);
      return{racine,os,mix,habits:new THREE.Group(),pieces:{},base:meshes(racine),chapeaux:null};
    }));
  }
  async function piece(c,nom){
    if(c.pieces[nom])return c.pieces[nom];
    return c.pieces[nom]=(async()=>{
      const src=(await lire(nom)).scene,groupe=new THREE.Group();
      for(const x of meshes(src)){
        const m=new THREE.SkinnedMesh(x.geometry,x.material);x.matrixWorld.decompose(m.position,m.quaternion,m.scale);
        m.bind(new THREE.Skeleton(x.skeleton.bones.map(b=>c.os[b.name]),x.skeleton.boneInverses),x.bindMatrix);
        m.frustumCulled=false;groupe.add(m);
      }
      c.racine.add(groupe);groupe.visible=false;return groupe;
    })();
  }
  function chapeaux(c){
    if(c.chapeaux)return c.chapeaux;
    c.mix.setTime(0);c.racine.updateMatrixWorld(true);
    const tete=c.os.Head.getWorldPosition(new THREE.Vector3()),mat=(col,r)=>new THREE.MeshStandardMaterial({color:col,roughness:r});
    const dome=(r,h,col,rug)=>new THREE.Mesh(new THREE.SphereGeometry(r,40,20,0,Math.PI*2,0,h),mat(col,rug));
    const casque=new THREE.Group(),d=dome(.128,Math.PI/2,'#f4c21a',.35),bord=new THREE.Mesh(new THREE.CylinderGeometry(.145,.148,.014,40),mat('#f4c21a',.35));
    const crete=new THREE.Mesh(new THREE.TorusGeometry(.128,.011,8,32,Math.PI),mat('#f4c21a',.35));crete.rotation.y=Math.PI/2;
    bord.position.z=.012;casque.add(d,bord,crete);
    const bonnet=new THREE.Group(),b=dome(.124,Math.PI*.52,'#b8382c',.95),revers=new THREE.Mesh(new THREE.TorusGeometry(.12,.022,10,40),mat('#922b23',.95));
    revers.rotation.x=Math.PI/2;b.scale.y=1.15;bonnet.add(b,revers);
    for(const g of [casque,bonnet]){g.position.set(tete.x,tete.y+.14,tete.z+.012);g.rotation.x=-.12;scene.add(g);g.updateMatrixWorld(true);c.os.Head.attach(g)}
    return c.chapeaux=[casque,bonnet];
  }
  let actuel=null,tour=0,angle=0,cible=0;
  async function appliquer(apparence){
    const ap=Object.assign({},DEF,apparence),ticket=++tour,s=ap.sexe?'f':'h';
    const c=await preparer(s),o=ap.tenue?'ranger':'peasant';
    const noms={haut1:`${o}_${s}_body`,haut2:`${o}_${s}_arms`,bas:`${o}_${s}_legs`,pieds:`${o}_${s}_feet`};
    if(ap.coiffe&&!(ap.tete&&ap.coiffe!==4))noms.poil='poil_'+COIFFES[ap.coiffe-1];
    if(ap.barbe)noms.barbe='poil_beard';
    const liste=await Promise.all(Object.entries(noms).map(async([k,n])=>[k,await piece(c,n)]));
    if(ticket!==tour)return;
    if(actuel!==c){if(actuel)socle.remove(actuel.racine);socle.add(c.racine);actuel=c}
    for(const p of Object.values(c.pieces))(await p).visible=false;
    const habit={haut1:ap.haut,haut2:ap.haut,bas:ap.bas,pieds:ap.chaussures};
    for(const [k,g] of liste){g.visible=true;g.children.forEach(m=>peindre(m,ap,habit[k]))}
    c.base.forEach(m=>peindre(m,ap));
    chapeaux(c).forEach((g,i)=>g.visible=ap.tete===i+1);
  }
  function cadrer(){
    const l=canvas.clientWidth,h=canvas.clientHeight;if(!l||!h)return;
    if(canvas.width!==Math.round(l*rendu.getPixelRatio())||canvas.height!==Math.round(h*rendu.getPixelRatio())){
      rendu.setSize(l,h,false);cam.aspect=l/h;
      const d=Math.max(2.18,1.2/cam.aspect)/(2*Math.tan(cam.fov*Math.PI/360));
      cam.position.set(0,1.15,d);cam.lookAt(0,.93,0);cam.updateProjectionMatrix()}
  }
  const horloge=new THREE.Clock();
  function image(){cadrer();const dt=Math.min(horloge.getDelta(),.1);if(actuel)actuel.mix.update(dt);
    angle+=(cible-angle)*.2;socle.rotation.y=angle;rendu.render(scene,cam)}
  rendu.setAnimationLoop(image);
  let doigt=null;
  canvas.style.touchAction='none';
  canvas.addEventListener('pointerdown',e=>{doigt=e.clientX;canvas.setPointerCapture(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(doigt!==null){cible+=(e.clientX-doigt)*.015;doigt=e.clientX}});
  for(const n of ['pointerup','pointercancel'])canvas.addEventListener(n,()=>doigt=null);
  return{appliquer,tourner:a=>cible+=a,image};
}
