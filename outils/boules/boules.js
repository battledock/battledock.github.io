import * as THREE from 'three';
const h=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};
const br=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z);let f=x-i,g=y-j,l=z-k;f*=f*(3-2*f);g*=g*(3-2*g);l*=l*(3-2*l);const m=(a,b,t)=>a+(b-a)*t;
 return m(m(m(h(i,j,k),h(i+1,j,k),f),m(h(i,j+1,k),h(i+1,j+1,k),f),g),m(m(h(i,j,k+1),h(i+1,j,k+1),f),m(h(i,j+1,k+1),h(i+1,j+1,k+1),f),g),l)};
const fbm=(x,y,z)=>br(x,y,z)*.55+br(x*2.1,y*2.1,z*2.1)*.3+br(x*4.3,y*4.3,z*4.3)*.15;
const lisse=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const trait=(d,w=.022)=>1-lisse(w*.35,w,Math.abs(d));
/* id : couleur, rugosité, motif (les mêmes numéros que dans la partie) */
const B={acier:['#b4bac8',.34,0],inox:['#eef1f8',.09,1],bronze:['#c98a48',.3,2],cuivre:['#e08a62',.24,5],carbone:['#3a3e4a',.38,3],bleu:['#4a82e8',.16,6],damas:['#a8aeba',.22,7],or:['#ffc84e',.1,4]};
function motif(k,x,y,z){let creux=0,teinte=1,bosse=0;const a=Math.atan2(z,y);
 const lignes=(l,w)=>{for(const q of l)creux=Math.max(creux,trait(x-q,w))};
 if(k===0)lignes([0,.34,-.34],.03);
 if(k===1)lignes([-.42,-.21,0,.21,.42],.018);
 if(k===2){lignes([.16,.27,-.16,-.27],.024);teinte=.78+.44*fbm(x*3,y*3,z*3)}
 if(k===3){if(Math.abs(x)<.55){const u=x*4.2,v=a*2.2282;const d=Math.min(Math.abs(u+v-Math.round(u+v)),Math.abs(u-v-Math.round(u-v)));creux=trait(d,.11)*.85}lignes([.58,-.58],.028)}
 if(k===4){lignes([.3,-.3],.032);lignes([.38,-.38],.016);if(Math.abs(x)<.1){const n=a*18/6.2832,p=Math.hypot((n-Math.round(n))*.349,x);creux=Math.max(creux,1-lisse(.035,.06,p))}}
 if(k===5){let m1=9,m2=9;const X=x*5.5,Y=y*5.5,Z=z*5.5,i0=Math.floor(X),j0=Math.floor(Y),k0=Math.floor(Z);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let l=-1;l<2;l++){const I=i0+i,J=j0+j,L=k0+l,d=Math.hypot(I+h(I,J,L)-X,J+h(J,L,I)-Y,L+h(L,I,J)-Z);if(d<m1){m2=m1;m1=d}else if(d<m2)m2=d}bosse=-.026*Math.max(0,1-m1*m1*1.3)}
 if(k===6){const o=.13*Math.sin(a*4);lignes([o,o+.34,o-.34],.028)}
 if(k===7){const s=Math.sin(x*52+fbm(x*2.6,y*2.6,z*2.6)*24+fbm(y*4,z*4,x*4)*8);teinte=.42+.82*lisse(-.35,.35,s);bosse=.0025*s}
 return{creux,teinte,bosse}}
function studio(){const s=new THREE.Scene();s.add(new THREE.Mesh(new THREE.SphereGeometry(20,64,32),new THREE.ShaderMaterial({side:THREE.BackSide,vertexShader:'varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  fragmentShader:'varying vec3 p;void main(){float y=normalize(p).y;vec3 c=y>0.?mix(vec3(1.1,.62,.36),vec3(.14,.17,.42),smoothstep(0.,.55,y)):mix(vec3(.34,.2,.11),vec3(.04,.03,.05),smoothstep(0.,-.6,y));gl_FragColor=vec4(c,1.);}'})));
 const boite=(w,h_,x,y,z,c,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h_),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(i),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m)};
 boite(8,6,-9,9,8,'#fff4e4',5.5);boite(2,11,12,2,4,'#cfe0ff',2.6);boite(14,1,0,13,-2,'#ffffff',2);boite(5,3,8,-2,-11,'#ffb060',3);return s}
window.rendre=()=>{const R=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});R.setSize(768,768);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.05;
 const env=new THREE.PMREMGenerator(R).fromScene(studio(),.01).texture,cam=new THREE.PerspectiveCamera(20,1,.1,50);cam.position.set(0,.55,6.5);cam.lookAt(0,-.04,0);const out={};
 for(const[id,[col,rug,k]]of Object.entries(B)){const sc=new THREE.Scene();sc.environment=env;const l=new THREE.DirectionalLight('#fff0da',1.6);l.position.set(-3,4,4);sc.add(l);
  const g=new THREE.SphereGeometry(1,720,480),p=g.attributes.position,cols=new Float32Array(p.count*3),base=new THREE.Color(col);
  /* la boule est penchée pour montrer ses stries */
  const q=new THREE.Quaternion().setFromEuler(new THREE.Euler(.22,.3,-1.12)),inv=q.clone().invert(),v=new THREE.Vector3(),m=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();m.copy(v).applyQuaternion(inv);const t=motif(k,m.x,m.y,m.z),grain=br(m.x*90,m.y*90,m.z*90)-.5,r=1-t.creux*.03+t.bosse+grain*(k===0?.0022:k===3?.0016:.0004);
   p.setXYZ(i,v.x*r,v.y*r,v.z*r);const s=t.teinte*(1-t.creux*.7)*(1+grain*(k===0?.16:.05));cols.set([base.r*s,base.g*s,base.b*s],i*3)}
  g.setAttribute('color',new THREE.BufferAttribute(cols,3));g.computeVertexNormals();
  sc.add(new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,metalness:1,roughness:rug,clearcoat:k===3?0:.35,clearcoatRoughness:.12,envMapIntensity:1.15})));
  R.render(sc,cam);const c=document.createElement('canvas');c.width=c.height=320;const x=c.getContext('2d');
  x.save();x.translate(160,286);x.scale(1,.2);const o=x.createRadialGradient(0,0,6,0,0,130);o.addColorStop(0,'rgba(0,0,0,.75)');o.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=o;x.fillRect(-140,-140,280,280);x.restore();
  x.imageSmoothingQuality='high';x.drawImage(R.domElement,0,0,320,320);out[id]=c.toDataURL('image/webp',.94)}
 return out};
window.pret=true;
