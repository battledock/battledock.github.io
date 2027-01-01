// Sons du saisissage : metal sourd, jamais criard. Suit le bouton de son du jeu.
export function sonSaisie(){let vz=null,vf=null,vo=null,ac=null,v=null,br=null,mo=null,ouvert=true;const actif=()=>{try{return localStorage.getItem('bd_son')!=='0'}catch(e){return true}},ok=()=>ac&&ac.state==='running';
 const note=(f,d,g,dt=0,f2=f,ty='sine')=>{const t=ac.currentTime+dt,o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(a);a.connect(v);o.start(t);o.stop(t+d+.05)};
 const souffle=(fr,d,g,dt=0,q=.8)=>{const t=ac.currentTime+dt,s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=br;s.playbackRate.value=.9+Math.random()*.2;f.type='bandpass';f.frequency.value=fr;f.Q.value=q;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.01);a.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(f);f.connect(a);a.connect(v);s.start(t,Math.random());s.stop(t+d+.05)};
 const cree=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();const c=ac.createDynamicsCompressor(),l=ac.createBiquadFilter();c.threshold.value=-20;c.ratio.value=4;l.type='lowpass';l.frequency.value=2600;v=ac.createGain();v.gain.value=0;v.connect(l);l.connect(c);c.connect(ac.destination);
  br=ac.createBuffer(1,ac.sampleRate*2.5,ac.sampleRate);const d=br.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=br;s.loop=true;f.type='lowpass';f.frequency.value=260;g.gain.value=.05;s.connect(f);f.connect(g);g.connect(v);s.start();
  mo=ac.createGain();mo.gain.value=0;const mf=ac.createBiquadFilter();mf.type='lowpass';mf.frequency.value=300;mo.connect(v);mf.connect(mo);for(const[k,a]of[[74,.5],[111,.3],[148.6,.22]]){const o=ac.createOscillator(),b=ac.createGain();o.type='triangle';o.frequency.value=k;b.gain.value=a;o.connect(b);b.connect(mf);o.start()}};
 const regle=()=>{if(!ac)return;const on=actif()&&ouvert;if(on&&ac.state!=='running')ac.resume().catch(()=>{});v.gain.setTargetAtTime(on?.9:0,ac.currentTime,.2)};
 return{reveille(){try{if(!ac&&actif())cree();regle()}catch(e){}},visible(o){ouvert=o;regle();if(ac&&!o)setTimeout(()=>{if(!ouvert)ac.suspend().catch(()=>{})},700)},
  treuil(w){if(ok())mo.gain.setTargetAtTime(.22*Math.min(1,w),ac.currentTime,.18)},
  clac(){if(ok()){souffle(1500,.05,.22);note(230,.16,.20,0,120,'triangle');note(640,.12,.05,.012,520)}},
  cran(){if(ok())souffle(900,.035,.07)},
  grince(){if(ok()){souffle(520,.16,.16,0,5);note(170,.14,.05,0,205,'triangle')}},
  maille(g=.05){if(ok())for(let i=0;i<3;i++)souffle(1300+Math.random()*900,.03,g,i*.035+Math.random()*.02,3)},
  visse(w,x){if(ok()){if(!vz){vz=ac.createGain();vz.gain.value=0;vf=ac.createBiquadFilter();vf.type='lowpass';vf.frequency.value=700;vf.connect(vz);vz.connect(v);vo=[1,2.02,3.01].map((k,i)=>{const o=ac.createOscillator(),a=ac.createGain();o.type='triangle';o.k=k;o.frequency.value=120*k;a.gain.value=[.5,.3,.16][i];o.connect(a);a.connect(vf);o.start();return o})}const t=ac.currentTime;vz.gain.setTargetAtTime(.13*w,t,.05);for(const o of vo)o.frequency.setTargetAtTime(o.k*(85+95*w-45*Math.max(0,x-.35)),t,.06)}},
  tac(x){if(ok()){souffle(900,.03,.10+.08*x);note(150+60*x,.05,.08,0,110,'triangle')}},
  tend(x){if(ok()){note(110+170*x,.20,.05+.06*x,0,112+172*x,'triangle');souffle(700,.03,.05)}},
  casse(){if(ok()){note(190,.35,.34,0,60,'triangle');souffle(1500,.12,.34);this.maille(.14)}},
  houle(){if(ok()){note(48,2.2,.28,0,62);souffle(150,2.0,.22,0,.6);note(96,1.1,.07,.6,84,'triangle')}},
  bac(n=0){if(ok()){souffle(1100,.09,.22);note(175,.5,.20,0,150,'triangle');note(392*Math.pow(1.0595,Math.min(9,n*2)),.5,.07,.05);note(588*Math.pow(1.0595,Math.min(9,n*2)),.55,.05,.11);souffle(1400,.05,.08,.12)}},
  tombe(){if(ok()){note(140,.25,.16,0,90,'triangle');souffle(800,.08,.12);souffle(1000,.06,.07,.17);souffle(1000,.05,.04,.28)}},
  pose(){if(ok()){note(64,.8,.42,0,40);souffle(180,.5,.35,0,.5)}},
  voix(){if(ok()){note(300,.16,.05,0,250,'triangle');note(260,.22,.05,.18,210,'triangle')}},
  gagne(k=0){if(ok()){const h=Math.pow(1.0595,Math.min(7,k*2));[392,494,587].forEach((f,i)=>note(f*h,.55+i*.2,.055,.05+i*.13))}}}}
