/* CARRIÈRE — lit le compte (session, bourse) et n'écrit jamais rien */
window.COMPTE={jeu:{}};
COMPTE.pret=(async()=>{
  const sb=supabase.createClient('https://zpfkekiavlfphialvphi.supabase.co','eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwZmtla2lhdmxmcGhpYWx2cGhpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU3Mjc4MzIsImV4cCI6MjEwMTMwMzgzMn0.ORa4y_AMjuWbxboKm3o6Jn7ryYjkOm4mSgLa2Schv98');
  const{data}=await sb.auth.getSession(),u=data.session&&data.session.user;
  if(!u){location.replace('../index.html');return}
  const lis=()=>{const m=u.user_metadata||{};let ici=null;try{ici=JSON.parse(localStorage.getItem('bd_jeu_'+u.id))}catch(e){}
  const jeu=COMPTE.jeu=[m.jeu,ici].filter(Boolean).sort((a,b)=>b.maj-a.maj)[0]||{};
  document.getElementById('sous').textContent=Math.round(jeu.sous||0).toLocaleString('fr-FR')+' €'};
  lis();addEventListener('pageshow',e=>{if(e.persisted)lis()});
})().catch(e=>console.warn('compte',e));
