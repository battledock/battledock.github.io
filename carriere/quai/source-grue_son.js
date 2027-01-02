// Sons du portiqueur : metal sourd, jamais criard. Suit le bouton de son du jeu.
export function sonGrue(){let vt=null,ac=null,v=null,br=null,mo=null,ouvert=true;const actif=()=>{try{return localStorage.getItem('bd_son')!=='0'}catch(e){return true}},ok=()=>ac&&ac.state==='running';
 const note=(f,d,g,dt=0,f2=f,ty='sine')=>{const t=ac.currentTime+dt,o=ac.createOscillator(),a=ac.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.006);a.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(a);a.connect(v);o.start(t);o.stop(t+d+.05)};
 const souffle=(fr,d,g,dt=0,q=.8)=>{const t=ac.currentTime+dt,s=ac.createBufferSource(),f=ac.createBiquadFilter(),a=ac.createGain();s.buffer=br;s.playbackRate.value=.9+Math.random()*.2;f.type='bandpass';f.frequency.value=fr;f.Q.value=q;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.01);a.gain.exponentialRampToValueAtTime(.0005,t+d);s.connect(f);f.connect(a);a.connect(v);s.start(t,Math.random());s.stop(t+d+.05)};
 const cree=()=>{const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();const c=ac.createDynamicsCompressor(),l=ac.createBiquadFilter();c.threshold.value=-20;c.ratio.value=4;l.type='lowpass';l.frequency.value=2600;v=ac.createGain();v.gain.value=0;v.connect(l);l.connect(c);c.connect(ac.destination);
  br=ac.createBuffer(1,ac.sampleRate*2.5,ac.sampleRate);const d=br.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=br;s.loop=true;f.type='lowpass';f.frequency.value=260;g.gain.value=.05;s.connect(f);f.connect(g);g.connect(v);s.start();
  mo=ac.createGain();mo.gain.value=0;const mf=ac.createBiquadFilter();mf.type='lowpass';mf.frequency.value=300;mo.connect(v);mf.connect(mo);for(const[k,a]of[[74,.5],[111,.3],[148.6,.22]]){const o=ac.createOscillator(),b=ac.createGain();o.type='triangle';o.frequency.value=k;b.gain.value=a;o.connect(b);b.connect(mf);o.start()}};
 const regle=()=>{if(!ac)return;const on=actif()&&ouvert;if(on&&ac.state!=='running')ac.resume().catch(()=>{});v.gain.setTargetAtTime(on?.9:0,ac.currentTime,.2)};
 return{reveille(){try{if(!ac&&actif())cree();regle()}catch(e){}},visible(o){ouvert=o;regle();if(ac&&!o)setTimeout(()=>{if(!ouvert)ac.suspend().catch(()=>{})},700)},
  treuil(w){if(ok())mo.gain.setTargetAtTime(.22*Math.min(1,w),ac.currentTime,.18)},
  vent(w){if(!ok())return;if(!vt){const s=ac.createBufferSource(),f=ac.createBiquadFilter();vt=ac.createGain();vt.gain.value=0;s.buffer=br;s.loop=true;s.playbackRate.value=.6;f.type='bandpass';f.frequency.value=340;f.Q.value=.5;s.connect(f);f.connect(vt);vt.connect(v);s.start()}vt.gain.setTargetAtTime(.02+.13*w*(.7+.3*Math.sin(ac.currentTime*.9)),ac.currentTime,.4)},
  klaxon(){if(ok())for(const d of[0,.28]){note(330,.2,.09,d,330,'triangle');note(415,.2,.06,d,415,'triangle')}},
  clac(){if(ok()){souffle(1500,.05,.22);note(230,.16,.20,0,120,'triangle');note(640,.12,.05,.012,520)}},
  cran(){if(ok())souffle(900,.035,.07)},
  grince(){if(ok()){souffle(520,.16,.16,0,5);note(170,.14,.05,0,205,'triangle')}},
  bac(n=0){if(ok()){souffle(1100,.09,.22);note(175,.5,.20,0,150,'triangle');note(392*Math.pow(1.0595,Math.min(9,n*2)),.5,.07,.05);note(588*Math.pow(1.0595,Math.min(9,n*2)),.55,.05,.11);souffle(1400,.05,.08,.12)}},
  tombe(){if(ok()){note(140,.25,.16,0,90,'triangle');souffle(800,.08,.12);souffle(1000,.06,.07,.17);souffle(1000,.05,.04,.28)}},
  pose(){if(ok()){note(64,.8,.42,0,40);souffle(180,.5,.35,0,.5)}},
  voix(){if(ok()){note(300,.16,.05,0,250,'triangle');note(260,.22,.05,.18,210,'triangle')}},
  gagne(k=0){if(ok()){const h=Math.pow(1.0595,Math.min(7,k*2));[392,494,587].forEach((f,i)=>note(f*h,.55+i*.2,.055,.05+i*.13))}}}}
