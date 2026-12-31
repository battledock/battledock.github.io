/* LA JOLIETTE — la bourse du compte : la même que le reste du jeu (user_metadata.jeu + bd_jeu_<id>) */
(function(){
  const lire=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},ecrire=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
  let sb=null,uid=null,envoi=Promise.resolve();
  const recent=(a,b)=>Object.assign({sous:0,maj:0},[a,b].filter(Boolean).sort((x,y)=>(y.maj||0)-(x.maj||0))[0]);
  const C=window.COMPTE={jeu:{sous:0,maj:0}};
  C.pret=(async()=>{
    sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
    const s=await sb.auth.getSession(),u=s.data.session&&s.data.session.user;
    if(!u){location.replace('../index.html');return}
    const frais=await sb.auth.getUser().catch(()=>null),user=frais&&frais.data&&frais.data.user||u;
    uid=user.id;C.jeu=recent((user.user_metadata||{}).jeu,lire('bd_jeu_'+uid));
  })().catch(e=>console.warn('compte',e));
  /* le classement de la semaine : le serveur vérifie et range */
  const appel=async(f,a)=>{try{if(!uid)return null;const r=await Promise.race([sb.rpc(f,a),new Promise(k=>setTimeout(k,9000,{}))]);return r.data||null}catch(e){return null}};
  C.classer=(poste,paie,reste)=>appel('carriere_classer',{p_poste:poste,p_paie:Math.round(paie),p_reste:reste});
  C.classement=(poste,tout)=>appel('carriere_classement',{p_poste:poste,p_tout:!!tout});
  /* un achat, une vente, un réglage : on relit, on change, on enregistre */
  C.changer=f=>{if(uid)C.jeu=recent(C.jeu,lire('bd_jeu_'+uid));const r=f(C.jeu);C.jeu.sous=Math.max(0,Math.round(C.jeu.sous||0));C.jeu.maj=Date.now();if(uid){ecrire('bd_jeu_'+uid,C.jeu);const d=JSON.parse(JSON.stringify({jeu:C.jeu}));envoi=envoi.then(()=>sb.auth.updateUser({data:d})).catch(()=>{})}return r};
  /* on repart toujours de la dernière bourse connue, pour ne rien écraser */
  C.payer=(paie,docker)=>{
    if(uid)C.jeu=recent(C.jeu,lire('bd_jeu_'+uid));
    C.jeu.sous=Math.round((C.jeu.sous||0)+Math.max(0,paie));C.jeu.docker=docker;C.jeu.maj=Date.now();
    if(!uid)return envoi;
    ecrire('bd_jeu_'+uid,C.jeu);const d=JSON.parse(JSON.stringify({jeu:C.jeu}));
    return envoi=envoi.then(()=>sb.auth.updateUser({data:d})).catch(()=>{});
  };
})();
