/* CARRIÈRE LIBRE — le pont entre l'ancien moteur et le jeu d'aujourd'hui.
   L'ancien code ne reçoit qu'un FAUX client : il lit le pseudo, il n'écrit rien au serveur. */
(function(){
  const f=window.fetch.bind(window);
  const vrai=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98',{global:{fetch:(u,o)=>f(u,o)}});   /* le compte, lui, parle vraiment au serveur */
  window.fetch=(u,o)=>String(u&&u.url||u).includes('supabase.co')?Promise.resolve(new Response('[]',{headers:{'content-type':'application/json'}})):f(u,o);
  const compte=vrai.auth.getSession().then(r=>{
    const u=r.data.session&&r.data.session.user;
    if(!u){location.replace('../index.html');return new Promise(()=>{})}
    const m=u.user_metadata||{};let ici=null;try{ici=JSON.parse(localStorage.getItem('bd_jeu_'+u.id))}catch(e){}
    const jeu=[m.jeu,ici].filter(Boolean).sort((a,b)=>b.maj-a.maj)[0]||{};
    const pseudo=m.pseudo||'Docker';
    try{localStorage.setItem('bdl.nom',pseudo);localStorage.setItem('bdl.tuto.vu','1');['perso','pokedock','mondial'].forEach(a=>localStorage.setItem('bdl.annonce.'+a,'1'))}catch(e){}
    PONT.sous=Math.round(jeu.sous||0);
    return{id:u.id,user_metadata:{pseudo,nom:pseudo}};
  });
  const vide=()=>{const p=new Proxy(function(){},{get:(t,k)=>k==='then'?ok=>ok({data:null,error:null}):p,apply:()=>p});return p};
  const faux=()=>{const s=async()=>({data:{session:{user:await compte,access_token:''}}});
    return{auth:{getSession:s,refreshSession:s,getUser:async()=>({data:{user:await compte}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),updateUser:async()=>({data:{},error:null}),signOut:async()=>({})},
      from:vide,rpc:vide,channel:vide,removeChannel(){},storage:{from:vide},functions:{invoke:vide}}};

  /* ce qui est ouvert : la pêche, la criée, la trottinette, le passage port ⇄ forêt */
  const PORTES={peche:['Le Pêcheur Heureux','ALLER PÊCHER','../menu-peche.html'],poissonnerie:['La Criée','VENDRE TA PÊCHE','../criee.html']};
  function action(o,b,agir){
    if(o&&o.t==='x_stationVelo')return false;
    b.classList.remove('on','inerte');b.onclick=null;
    if(!o)return true;
    const p=PORTES[o.ouvre];
    if(p){b.innerHTML=p[0]+'<small>'+p[1]+'</small>';b.classList.add('on');b.onclick=()=>location.href=p[2]}
    else if(o.ouvre&&o.ouvre!=='metroForet'&&o.ouvre!=='tokyo'){b.innerHTML='Fermé<small>BIENTÔT</small>';b.classList.add('on','inerte')}
    return true;
  }
  /* habillage : la bourse du compte, retour au hub, ni sac ni ancien menu */
  function habiller(){
    const st=document.createElement('style');
    st.textContent='#haut,#b-plus,#b-courrier{display:none!important}#cl-hub{position:fixed;left:12px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:50;min-height:44px;padding:0 18px;border-radius:22px;border:1.5px solid #e9c680;background:rgba(12,18,48,.88);color:#fff0d6;font:600 16px Georgia,serif;display:flex;align-items:center;text-decoration:none}#cl-sous{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 10px);z-index:50;min-height:44px;padding:0 18px;border-radius:22px;border:1.5px solid #e9c680;background:rgba(12,18,48,.88);color:#fff0d6;font:600 16px Georgia,serif;display:flex;align-items:center}';
    document.head.appendChild(st);
    const a=document.createElement('a');a.id='cl-hub';a.href='../hub.html';a.textContent='‹ Hub';
    const s=document.createElement('div');s.id='cl-sous';
    document.body.append(a,s);
    compte.then(()=>s.textContent=PONT.sous.toLocaleString('fr-FR')+' €');
  }
  window.ETOILES_VENDUES=0;
  addEventListener('DOMContentLoaded',habiller);
  window.PONT={createClient:faux,action,sous:0};
})();
