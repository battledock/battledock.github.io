// Couche « son » : l'ambiance du quai, entierement fabriquee ici, sans aucun fichier a telecharger.
// Regle : tout est doux, rien au-dessus de 5 kHz, rien de soudain. Jamais de bruits de pas.
const al=Math.random,entre=(a,b)=>a+al()*(b-a);
// boucle de bruit sans couture : les dernieres secondes se fondent dans les premieres
const boucle=(ac,d,brun)=>{const r=ac.sampleRate,n=d*r|0,f=r*1.5|0,b=ac.createBuffer(2,n,r);for(let c=0;c<2;c++){const t=new Float32Array(n+f);let y=0,a=0,e=0,g=0;for(let i=0;i<n+f;i++){const w=al()*2-1;if(brun){y=(y+.02*w)/1.02;t[i]=y*3.5}else{a=.99765*a+w*.099;e=.963*e+w*.2965;g=.57*g+w*1.0527;t[i]=(a+e+g+w*.1848)*.16}}const o=b.getChannelData(c);for(let i=0;i<n;i++){if(i<f){const k=i/f;o[i]=t[i]*Math.sqrt(k)+t[n+i]*Math.sqrt(1-k)}else o[i]=t[i]}}return b};
export function ambiance(ac,sortie){
 const G=(v,d)=>{const g=ac.createGain();g.gain.value=v;g.connect(d);return g},F=(type,f,q,d)=>{const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;b.connect(d);return b},PA=(p,d)=>{if(!ac.createStereoPanner)return d;const s=ac.createStereoPanner();s.pan.value=p;s.connect(d);return s};
 const co=ac.createDynamicsCompressor();co.threshold.value=-20;co.ratio.value=3;co.attack.value=.02;co.release.value=.4;co.connect(sortie);const bus=F('highpass',115,.3,F('lowpass',5000,.3,G(1.5,co)));
 // l'echo des coques et des facades
 const ec=ac.createConvolver();{const r=ac.sampleRate,n=r*2.8|0,b=ac.createBuffer(2,n,r);for(let c=0;c<2;c++){const o=b.getChannelData(c);let y=0;for(let i=0;i<n;i++){const t=i/n,k=.10+.5*Math.pow(1-t,2);y+=k*((al()*2-1)-y);o[i]=y*Math.pow(1-t,2.6)*Math.min(1,i/(r*.02))}}ec.buffer=b}ec.connect(G(.9,bus));
 const src=(b,d,v=1)=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=v;s.connect(d);s.start(0,al()*b.duration);return s};
 const B=boucle(ac,11,true),R=boucle(ac,13,false);
 // large, brise, clapot contre le quai
 const large=G(.16,bus);src(B,F('lowpass',520,.2,large));const brise=G(.018,bus),fb=F('bandpass',420,.5,brise);src(R,fb,.8);
 const eauP=PA(0,bus),eau=G(.8,eauP),fond=G(.035,eau);src(R,F('bandpass',620,.45,F('lowpass',1500,.3,fond)),.9);
 const vagues=[0,1].map(i=>{const p=PA(i?.35:-.35,eau),g=G(0,p),f=F('bandpass',560,.5,F('lowpass',2200,.3,g));src(R,f,i?1:.86);return{g,f,t:entre(0,2)}});
 const goutte=(t,p,v)=>{const o=ac.createOscillator(),g=G(0,PA(p,eau)),f=entre(260,620),d=entre(.05,.11);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*entre(1.25,1.7),t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d+.05);o.connect(g);g.connect(ec);o.start(t);o.stop(t+d+.08)};
 // gabian : cri voile, toujours loin, surtout dans l'echo
 const cri=(t,p,v,h)=>{const d=entre(.34,.55),o=ac.createOscillator(),o2=ac.createOscillator(),pa=PA(p,bus),g=ac.createGain(),l=F('lowpass',2100,.4,g),f=F('bandpass',1250,.7,l);o.type='triangle';o2.type='sawtooth';const a=G(1,f),b=G(.16,f);o.connect(a);o2.connect(b);for(const q of[o,o2]){q.frequency.setValueAtTime(h*.80,t);q.frequency.linearRampToValueAtTime(h*1.16,t+d*.28);q.frequency.linearRampToValueAtTime(h*1.04,t+d*.6);q.frequency.exponentialRampToValueAtTime(h*.68,t+d);q.start(t);q.stop(t+d+.1)}g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+d*.25);g.gain.linearRampToValueAtTime(v*.7,t+d*.6);g.gain.linearRampToValueAtTime(0,t+d+.05);g.connect(G(.22,pa));g.connect(G(.8,ec))};
 // corne d'un navire au large : trois notes graves qui respirent
 const corne=t=>{const d=entre(2.4,3.4),g=G(0,F('lowpass',520,.3,G(.35,ec)));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.21,t+.9);g.gain.setValueAtTime(.21,t+d-.6);g.gain.linearRampToValueAtTime(0,t+d+1.2);for(const[f,v]of[[116.5,1],[174.6,.7],[233,.45],[349,.16]]){const o=ac.createOscillator();o.type='triangle';o.frequency.setValueAtTime(f*.985,t);o.frequency.linearRampToValueAtTime(f,t+.8);o.connect(G(v,g));o.start(t);o.stop(t+d+1.4)}};
 // tintement : un cable touche un mat, tres bas
 const tinte=(t,p)=>{const h=entre(.9,1.12),pa=PA(p,ec);for(const[f,v,d]of[[523,1,2.2],[1046*1.003,.35,1.4],[1410,.18,.8]]){const o=ac.createOscillator(),g=G(0,pa);o.frequency.value=f*h;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.075*v,t+.012);g.gain.exponentialRampToValueAtTime(.00005,t+d);o.connect(g);o.start(t);o.stop(t+d+.1)}};
 const t0=ac.currentTime,pr={v:t0,c:t0+entre(5,9),h:t0+entre(28,45),m:t0+entre(11,18),l:t0};
 return{
  // programme ce qui doit arriver d'ici « h » secondes
  avance(h=1.2){const T=ac.currentTime+h;
   for(const w of vagues)while(w.t+t0<T){const t=Math.max(ac.currentTime,w.t+t0),m=entre(.7,1.9),d=entre(1.4,3.6),v=entre(.07,.34);w.g.gain.cancelScheduledValues(t);w.g.gain.setTargetAtTime(v,t,m*.4);w.g.gain.setTargetAtTime(.008,t+m,d*.38);w.f.frequency.setTargetAtTime(entre(620,900),t,m*.5);w.f.frequency.setTargetAtTime(entre(330,460),t+m,d*.4);const n=al()*5|0;for(let i=0;i<n;i++)goutte(t+m+entre(0,d*.7),entre(-.5,.5),entre(.014,.045));w.t+=m+d+entre(0,3.2)*al()}
   while(pr.l<T){large.gain.setTargetAtTime(entre(.09,.21),pr.l,3);brise.gain.setTargetAtTime(entre(.006,.034),pr.l,2.6);fb.frequency.setTargetAtTime(entre(330,560),pr.l,3);pr.l+=entre(5,9)}
   while(pr.c<T){const n=2+(al()*3|0),p=entre(-.8,.8),v=entre(.11,.21),h=entre(820,1020);let t=pr.c;for(let i=0;i<n;i++){cri(t,p+i*.06*(p>0?-1:1),v*(1-i*.15),h*(1-i*.025));t+=entre(.5,.8)}pr.c+=entre(16,38)}
   while(pr.m<T){const p=entre(-.6,.6);tinte(pr.m,p);if(al()<.6)tinte(pr.m+entre(.6,1.3),p);pr.m+=entre(14,32)}
   while(pr.h<T){corne(pr.h);pr.h+=entre(95,170)}},
  // plus on est pres du bord, plus on entend l'eau ; elle vient du cote ou elle se trouve
  place(x,z,a){const t=ac.currentTime;eau.gain.setTargetAtTime(.30+.75*Math.exp(-Math.max(0,z)/9),t,.35);if(eauP.pan)eauP.pan.setTargetAtTime(Math.sin(a)*.55,t,.25)}}}
// bouton et vie dans la page : le son demarre au premier toucher, s'arrete quand on quitte l'ecran, et le choix est retenu
export function brancheSon(J){let ac=null,am=null,vol=null,on=true;try{on=localStorage.getItem('bd_son')!=='0'}catch(e){}
 const b=document.createElement('button');b.id='son';b.type='button';b.style.cssText='width:44px;justify-content:center;margin-left:auto;background:none;border:0;padding:0;pointer-events:auto;cursor:pointer;touch-action:manipulation';
 const dessin=()=>{b.setAttribute('aria-label',on?'Couper le son':'Mettre le son');b.setAttribute('aria-pressed',on);b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(on?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+'</svg>'};dessin();
 const h=document.querySelector('.haut');h.insertBefore(b,h.children[1]||null);
 const lance=()=>{if(!on||document.hidden)return;try{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();vol=ac.createGain();vol.gain.value=0;vol.connect(ac.destination);am=ambiance(ac,vol);am.place(J.x,J.z,J.a);am.avance()}if(ac.state!=='running')ac.resume().catch(()=>{});vol.gain.cancelScheduledValues(ac.currentTime);vol.gain.setTargetAtTime(.9,ac.currentTime,1.1)}catch(e){console.warn('son',e)}};
 const coupe=()=>{if(!ac)return;vol.gain.cancelScheduledValues(ac.currentTime);vol.gain.setTargetAtTime(0,ac.currentTime,.12);setTimeout(()=>{if((!on||document.hidden)&&ac.state==='running')ac.suspend().catch(()=>{})},600)};
 for(const e of['pointerdown','pointerup','pointercancel','touchstart','touchend'])b.addEventListener(e,x=>x.stopPropagation());
 b.addEventListener('click',e=>{e.stopPropagation();on=!on;try{localStorage.setItem('bd_son',on?'1':'0')}catch(x){}dessin();on?lance():coupe()});
 const geste=e=>{if(b.contains(e.target))return;if(!ac||ac.state!=='running')lance()};for(const e of['touchend','pointerup','click'])addEventListener(e,geste,{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>document.hidden?coupe():ac&&lance());addEventListener('pagehide',()=>{if(ac)ac.suspend().catch(()=>{})});
 setInterval(()=>{if(ac&&ac.state==='running'&&on&&!document.hidden){am.place(J.x,J.z,J.a);am.avance()}},400);
 return{etat:()=>ac?ac.state+' '+vol.gain.value.toFixed(2):'attente'}}
