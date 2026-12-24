/* DOCKER3D — personnage modelé en volumes (SDF), éclairé en temps réel, rendu en pixel art.
   Docker3D.creer(canvas) -> {dessiner(apparence, angle, temps)} ; renvoie null sans WebGL2. */
(function(){
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
const PALETTES={
 peau:['#f8dcc4','#efc8a4','#e3b489','#d19c6e','#b98258','#9b6640','#7a4a2d','#573220'],
 cheveux:['#1d1714','#36241a','#553622','#76492a','#9b6630','#c4944a','#e3c06e','#f3e3b8','#8d929b','#d5d5d8','#a93a26','#d9653f','#70429c','#2d70a0','#3b8552','#cc4a80'],
 yeux:['#2a211c','#2f6f9e','#4a7d42','#7a4a2a','#6a4a86','#a07a28','#2f8f8a','#9a3f35'],
 veste:['#2f6b57','#35609a','#8f4a3c','#6a539a','#1d3557','#b4302c','#e9e4d6','#222a35','#e8871e','#e9c22f','#d9618e','#4f8f9c'],
 pantalon:['#2f3a57','#3d3532','#4c5a3a','#26262d','#8a7450','#1d3557','#d8cfb6','#7a3328','#e0a528'],
 chaussures:['#4a2f1d','#24211f','#e9e4d6','#1d3557','#8a2a3a','#c9902e']};
const LISTES={
 corps:['fine','svelte','moyenne','athlétique','forte'],
 formeYeux:['normal','plissé','rond','fatigué','doux','sévère'],
 sourcils:['fins','épais','arqués','froncés'],
 nez:['petit','droit','large','retroussé'],
 bouche:['neutre','sourire','sévère','surprise','lèvres','grimace'],
 marque:['aucun','taches','cicatrice','grain de beauté','joues roses','peinture'],
 coiffe:['courts','rasés','dégradé','bol','carré','mi-longs','longs','très longs','queue','couettes','chignon','chignon haut','tresse','tresses','ondulés','bouclés','afro','dreads','banane','crête','chauve','hirsute'],
 barbe:['aucune','3 jours','bouc fin','courte','pleine','longue','bouc','moustache','collier','favoris','impériale','fourchue'],
 haut:['veste','t-shirt','marinière','pull','débardeur','manteau','gilet fluo','salopette'],
 bas:['pantalon','short','jupe','treillis','jupe longue','bermuda'],
 souliers:['bottes','baskets','sandales','bottines'],
 chapeau:['aucun','casquette','bandana','bonnet','capuche','chapeau','béret','casque'],
 boucle:['aucune','anneau','perle','plume']};
const DEF={peau:2,yeux:0,formeYeux:0,sourcils:0,nez:1,bouche:1,marque:0,coiffe:0,cheveux:2,barbe:0,corps:2,haut:0,veste:4,bas:0,pantalon:0,souliers:0,chaussures:0,chapeau:0,boucle:0};

const VS=`#version 300 es
in vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
const FS=`#version 300 es
precision highp float;precision highp int;
uniform vec2 R;uniform float A,T;
uniform vec3 cPeau,cChev,cYeux,cHaut,cBas,cChau;
uniform int iCorps,iForme,iSourc,iNez,iBouche,iMarque,iCoiffe,iBarbe,iHaut,iBas,iSoul,iChap,iBoucle;
out vec4 o;
float sph(vec3 p,float r){return length(p)-r;}
float ell(vec3 p,vec3 r){float k0=length(p/r),k1=length(p/(r*r));return k0*(k0-1.)/max(k1,1e-4);}
float cap(vec3 p,vec3 a,vec3 b,float r1,float r2){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-mix(r1,r2,h);}
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
void U(inout vec2 r,float d,float m){if(d<r.x)r=vec2(d,m);}
const vec3 H=vec3(0.,1.66,0.);
float bob(){return sin(T*2.4)*.012;}

float cheveux(vec3 h){
  int c=iCoiffe;if(c==20)return 9.;
  float ep=c==1?.012:c==0?.04:c==2?.028:.065;
  float base=ell(h,vec3(.375,.385,.365)+ep);
  /* la coupe : on dégage le visage, et la nuque plus ou moins bas */
  float front=c==3?.09:c==4||c==5?.17:c==1?.22:.19;
  float bas=c==4?-.24:c==5?-.34:c==6?-.34:c==7?-.34:c==1?-.06:c==3?.0:-.08;
  float visage=max(-(h.z-.12),h.y-front-(c==14?.02*sin(h.x*30.):0.));
  float cote=(c==4||c==5||c==6||c==7)?-9.:max(h.y-.02,-h.z-.0);
  float d=max(base,-visage);
  d=max(d,-(h.y-bas-max(h.z,0.)*.9));
  if(c==2)d=max(d,-max(abs(h.x)*-1.+.27,h.y-.1));
  if(c==5)d=min(d,max(cap(h,vec3(0,-.05,-.16),vec3(0,-.46,-.17),.30,.24),h.z+.02));
  if(c==6)d=min(d,max(cap(h,vec3(0,-.05,-.17),vec3(0,-.68,-.2),.31,.2),h.z+.02));
  if(c==7)d=min(d,max(cap(h,vec3(0,-.05,-.18),vec3(0,-1.02,-.24),.33,.14),h.z+.04));
  if(c==8){d=min(d,cap(h,vec3(0,.12,-.38),vec3(0,-.45,-.52),.14,.05));}
  vec3 s=vec3(abs(h.x),h.yz);
  if(c==9)d=min(d,cap(s,vec3(.4,.06,-.08),vec3(.58,-.3,-.1),.14,.06));
  if(c==10)d=min(d,sph(h-vec3(0,.04,-.47),.17));
  if(c==11)d=min(d,sph(h-vec3(0,.5,-.04),.17));
  if(c==12){for(int i=0;i<5;i++){float f=float(i);d=min(d,sph(h-vec3(0,-.08-f*.14,-.4-f*.012),.11-f*.012));}}
  if(c==13){for(int i=0;i<5;i++){float f=float(i);d=min(d,sph(s-vec3(.35+f*.02,-.1-f*.13,.02),.09-f*.008));}}
  if(c==14)d+=.018*sin(h.x*26.+sin(h.y*18.)*1.5);
  if(c==15)d+=.03*sin(h.x*30.)*sin(h.y*30.)*sin(h.z*30.)-.015;
  if(c==16){d=max(sph(h-vec3(0,.11,-.06),.55)+.025*sin(h.x*24.)*sin(h.y*24.)*sin(h.z*24.),-max(-(h.z-.1),h.y-.2));d=max(d,-(h.y+.16));}
  if(c==17){for(int i=0;i<9;i++){float a=1.2+float(i)*.49;vec3 q=vec3(sin(a)*.38,.1,cos(a)*.37);d=min(d,cap(h,q,q*vec3(1.18,1,1.18)-vec3(0,.52,0),.065,.045));}}
  if(c==18)d=smin(d,ell(h-vec3(0,.4,.2),vec3(.21,.17,.24)),.07);
  if(c==19){d=max(ell(h,vec3(.39,.4,.38)),-(h.y+.05));d=max(d,-max(-(h.z-.12),h.y-.2));
    d=min(d,max(ell(h-vec3(0,.2,-.02),vec3(.075,.42,.43)),-max(-(h.z-.1),h.y-.2)));}
  if(c==21){for(int i=0;i<9;i++){float f=float(i);vec3 q=normalize(vec3(sin(f*2.4)*.8,.6+.35*sin(f*1.7),cos(f*2.4)*.7-.15));d=min(d,cap(h,q*.33,q*.56,.1,.008));}}
  return d;
}
float barbe(vec3 h){
  int b=iBarbe;if(b<2)return 9.;
  float coque=ell(h,vec3(.39,.4,.38));
  float bas=max(coque,max(h.y+.13,-h.z+.0));
  float bouche=ell(h-vec3(0,-.19,.36),vec3(.11,.045,.12));
  float moust=cap(vec3(abs(h.x),h.yz),vec3(0,-.14,.38),vec3(.13,-.17,.34),.035,.018);
  float menton=ell(h-vec3(0,-.33,.25),vec3(.11,.1,.13));
  if(b==2)return ell(h-vec3(0,-.3,.3),vec3(.05,.075,.08));
  if(b==3)return max(bas,-bouche);
  if(b==4)return max(smin(bas-.02,ell(h-vec3(0,-.36,.17),vec3(.25,.16,.2)),.06),-bouche);
  if(b==5)return max(smin(bas-.02,cap(h,vec3(0,-.32,.2),vec3(0,-.74,.3),.21,.05),.08),-bouche);
  if(b==6)return min(max(menton,-bouche),moust);
  if(b==7)return cap(vec3(abs(h.x),h.yz),vec3(0,-.135,.39),vec3(.18,-.2,.33),.052,.022);
  if(b==8)return max(bas,-(abs(h.y+.36)-.0)+.0)+0.*coque>8.?9.:max(max(coque,h.y+.27),-h.z-.02);
  if(b==9)return max(coque,max(max(h.y-.06,-h.y-.25),max(-abs(h.x)+.27,-h.z-.05)));
  if(b==10)return min(moust,cap(h,vec3(0,-.25,.35),vec3(0,-.45,.32),.04,.012));
  return max(min(bas-.015,cap(vec3(abs(h.x),h.yz),vec3(.06,-.34,.24),vec3(.17,-.62,.27),.1,.01)),-bouche);
}
float chapeau(vec3 h){
  int c=iChap;if(c==0)return 9.;
  float dome=max(ell(h-vec3(0,.02,0),vec3(.43,.43,.42)),-(h.y-.19));
  if(c==1)return min(dome,box(h-vec3(0,.2,.44),vec3(.25,.025,.2),.02));
  if(c==2)return min(max(ell(h,vec3(.43,.43,.42)),-(h.y-.16+h.z*-.18)),cap(h,vec3(.05,.12,-.42),vec3(.22,-.18,-.52),.07,.02));
  if(c==3)return min(min(max(ell(h-vec3(0,.06,-.01),vec3(.44,.47,.43)),-(h.y-.17)),max(ell(h,vec3(.455,.45,.445)),abs(h.y-.22)-.06)),sph(h-vec3(0,.57,-.04),.09));
  if(c==4)return max(ell(h-vec3(0,0,-.04),vec3(.47,.5,.46)),-ell(h-vec3(0,-.08,.3),vec3(.35,.38,.45)));
  if(c==5)return min(max(ell(h-vec3(0,.12,0),vec3(.38,.42,.37)),-(h.y-.23)),ell(h-vec3(0,.24,0),vec3(.66,.035,.62)));
  if(c==6){vec3 q=h-vec3(.07,.34,-.02);q.xy=mat2(.96,.28,-.28,.96)*q.xy;return min(ell(q,vec3(.5,.13,.46)),sph(q-vec3(0,.14,0),.035));}
  return min(min(max(ell(h-vec3(0,.04,0),vec3(.45,.46,.44)),-(h.y-.17)),ell(h-vec3(0,.19,.03),vec3(.54,.03,.53))),box(h-vec3(0,.47,0),vec3(.05,.04,.3),.03));
}
/* x = distance, y = matière */
vec2 map(vec3 p){
  vec2 r=vec2(9.,0.);
  float k=iCorps==0?.82:iCorps==1?.92:iCorps==2?1.:iCorps==3?1.06:1.3;
  float ep=iCorps==3?1.16:k;
  vec3 s=vec3(abs(p.x),p.yz);
  float b=bob();
  /* jambes */
  float jr=.1*mix(1.,k,.7);
  vec3 ha=vec3(.13,.72,0),ge=vec3(.15,.41,.01),ch=vec3(.17,.12,0);
  float jambe=min(cap(s,ha,ge,jr+.015,jr-.005),cap(s,ge,ch,jr-.008,jr-.025));
  bool court=iBas==1||iBas==5,jupe=iBas==2||iBas==4;
  if(court){float y=iBas==1?.52:.34;U(r,jambe,1.);U(r,max(jambe-.022,y-p.y),3.);}
  else if(jupe){U(r,jambe,1.);float y0=iBas==2?.46:.17;float t=clamp((.78-p.y)/(.78-y0),0.,1.);
    float rr=mix(.21*k,.33*k+(iBas==4?.04:0.),t);U(r,max(max(length(p.xz*vec2(1,1.25))-rr,p.y-.78),y0-p.y)*.85,3.);}
  else{U(r,jambe-.014,3.);if(iBas==3)U(r,box(s-vec3(.25*mix(1.,k,.5),.46,.02),vec3(.045,.08,.07),.025),3.);}
  /* chaussures */
  vec3 f=s-vec3(.17,.075,.06);
  float sole=box(s-vec3(.17,.028,.065),vec3(.115,.028,.17),.025);
  if(iSoul==2){U(r,ell(f,vec3(.095,.06,.15)),1.);U(r,sole,4.);U(r,max(ell(f,vec3(.11,.075,.17)),abs(p.z-.1)-.025),4.);}
  else{U(r,ell(f,vec3(.115,.09,.17)),4.);U(r,sole,iSoul==1?7.:6.);
    if(iSoul==0)U(r,cap(s,vec3(.17,.1,0),vec3(.16,.3,0),.108,.112),4.);
    if(iSoul==3)U(r,cap(s,vec3(.17,.1,0),vec3(.17,.18,0),.102,.1),4.);}
  /* buste */
  vec3 q=p-vec3(0,b,0);vec3 sq=vec3(abs(q.x),q.yz);
  float bassin=ell(q-vec3(0,.74,0),vec3(.22*k,.12,.16*k));
  U(r,bassin,jupe||!court?3.:3.);
  float tl=iHaut==5?.3:0.;
  float torse=cap(q*vec3(1,1,1.28),vec3(0,.84,0),vec3(0,1.1,0),.2*k,.23*ep);
  torse=smin(torse,cap(sq,vec3(0,1.13,0),vec3(.2*ep,1.14,0),.12,.11),.07);
  if(iHaut==5){float t=clamp((1.-q.y)/.6,0.,1.);torse=min(torse,max(max(length(q.xz*vec2(1,1.3))-mix(.21,.29,t)*k,q.y-1.),.42-q.y));}
  float m=2.;
  if(iHaut==7)m=(q.y<.98||(abs(abs(q.x)-.12)<.035&&q.z>0.)||(abs(q.x)<.15&&q.y<1.09&&q.z>.05))?3.:2.;
  if(iHaut==4&&q.y>1.04&&(abs(q.x)>.17||(abs(q.x)<.09&&q.z>0.&&q.y>1.13)))m=1.;
  U(r,torse,m);
  if(iHaut==6)U(r,max(torse-.022,max(abs(q.y-1.)-.19,.045-abs(q.x)+step(q.z,0.)*9.*0.)),8.);
  if(iHaut!=7&&iHaut!=5)U(r,max(torse-.012,abs(q.y-.8)-.028),6.);
  /* bras */
  float sw=sin(T*2.4)*.008;
  vec3 ep0=vec3(.27*ep,1.14,0),cou=vec3(.37*ep+sw,.91,.0),po=vec3(.4*ep+sw,.69,.06);
  float ar=.078*mix(1.,k,.8)*(iCorps==3?1.12:1.);
  float haut=cap(sq,ep0,cou,ar+.012,ar-.008),avant=cap(sq,cou,po,ar-.01,ar-.022);
  bool manche=iHaut==0||iHaut==3||iHaut==5||iHaut==2||iHaut==7;
  if(manche){U(r,smin(haut,avant,.03)-.006,iHaut==7?2.:2.);U(r,cap(sq,mix(cou,po,.82),po,ar-.008,ar-.012),9.);}
  else if(iHaut==4){U(r,min(haut,avant),1.);}
  else{U(r,min(haut,avant),1.);U(r,max(haut-.016,dot(sq-mix(ep0,cou,.65),normalize(cou-ep0))),iHaut==6?2.:2.);}
  U(r,sph(sq-(po+vec3(.008,-.065,.008)),.068),1.);
  /* cou et tête */
  U(r,cap(q,vec3(0,1.18,0),vec3(0,1.36,.01),.09*mix(1.,k,.6),.085),1.);
  if(iHaut==3)U(r,cap(q,vec3(0,1.2,0),vec3(0,1.27,0),.125,.11),9.);
  vec3 h=q-H;vec3 sh=vec3(abs(h.x),h.yz);
  float tete=smin(ell(h,vec3(.375,.385,.365)),ell(h-vec3(0,-.14,.04),vec3(.3*mix(1.,k,.35),.25,.31)),.09);
  tete=smin(tete,ell(sh-vec3(.375,-.07,-.02),vec3(.055,.085,.05)),.02);
  vec3 nz=h-vec3(0,-.075,.365);
  float nez=iNez==0?sph(nz,.033):iNez==1?cap(h,vec3(0,.02,.355),vec3(0,-.085,.395),.022,.038):iNez==2?ell(nz,vec3(.075,.045,.045)):sph(nz-vec3(0,.012,.018),.042);
  U(r,smin(tete,nez,.022),10.);
  float hc=cheveux(h);
  if(iChap>0&&iChap!=2)hc=max(hc,h.y-(iChap==4?-.0:.21)-max(-h.z,0.)*0.);
  if(iChap==4)hc=max(hc,ell(h-vec3(0,0,-.04),vec3(.45,.48,.44)));
  U(r,hc,5.);
  U(r,barbe(h),5.);
  U(r,chapeau(h),11.);
  if(iBoucle==1){vec2 t=vec2(length((sh-vec3(.415,-.18,0)).zy)-.05,sh.x-.415);U(r,length(t)-.016,12.);}
  if(iBoucle==2)U(r,sph(sh-vec3(.415,-.16,.015),.038),7.);
  if(iBoucle==3){U(r,ell(sh-vec3(.44,-.27,0),vec3(.022,.11,.045)),13.);U(r,sph(sh-vec3(.42,-.16,0),.022),12.);}
  return r;
}
vec3 peint(float m,vec3 p){
  vec3 q=p-vec3(0,bob(),0),h=q-H;
  if(m==2.){vec3 c=cHaut;
    if(iHaut==2)c=fract(q.y*11.)<.45?vec3(.93,.91,.85):cHaut;
    if(iHaut==0&&abs(q.x)<.014&&q.z>0.)c=cHaut*.5;
    if(iHaut==0&&q.z>0.&&abs(q.y-1.05)<.012&&abs(abs(q.x)-.12)<.065)c=cHaut*.55;if(iHaut==0&&q.z>0.&&q.y>1.13&&abs(abs(q.x)-(q.y-1.13)*.9-.02)<.022)c=cHaut*1.4;
    if(iHaut==5&&q.z>0.&&length(vec2(abs(abs(q.x)-.065),mod(q.y,.13)-.065))<.028&&q.y<1.12)c=vec3(.95,.78,.3);
    return c;}
  if(m==3.){if(iHaut==7&&q.z>0.&&length(vec2(abs(q.x)-.12,q.y-1.06))<.03)return vec3(.95,.78,.3);
    if(iBas==3&&sin(p.x*23.+p.y*9.)*sin(p.y*27.-p.z*19.)>.22)return cBas*.62;return cBas;}
  if(m==4.){if(iSoul==1&&p.z>.1&&fract(p.z*22.)<.35&&p.y>.12)return vec3(.95);return cChau;}
  if(m==5.){float m1=sin(atan(h.x,h.z)*19.+h.y*14.);return cChev*(m1>.55?1.18:m1<-.7?.86:1.);}
  if(m==6.)return vec3(.2,.13,.09);
  if(m==7.)return vec3(.95,.94,.9);
  if(m==8.)return abs(q.y-.93)<.028||abs(q.y-1.07)<.018?vec3(.88,.92,.94):vec3(.95,.86,.12);
  if(m==9.)return cHaut*.72;
  if(m==11.){vec3 c=iChap==5?vec3(.52,.34,.18):iChap==7?vec3(.96,.93,.88):iChap==2?vec3(.75,.15,.14):iChap==6?vec3(.13,.13,.18):iChap==4?cHaut*.85:cHaut*.9+.04;
    if(iChap==5&&h.y<.33&&h.y>.26)c=vec3(.2,.11,.07);if(iChap==2&&length(fract(h.xy*9.)-.5)<.17)c=vec3(.97);return c;}
  if(m==12.)return vec3(1.,.8,.25);
  if(m==13.)return vec3(.2,.7,.75);
  vec3 c=cPeau;
  if(m==10.&&h.z>.12){
    float ax=abs(h.x);vec2 e=vec2(ax-.145,h.y+.002);
    float ry=iForme==1?.028:iForme==2?.072:iForme==3?.038:iForme==4?.055:iForme==5?.04:.056,rx=iForme==2?.062:.068;
    if(fract(T*.27)>.965)ry=.008;
    if(iForme==4)e.y+=e.x*e.x*5.-.012;if(iForme==5)e.y-=e.x*.45;
    float d=length(e/vec2(rx,ry));
    if(iForme==3&&abs(h.y+.075)<.014&&abs(ax-.145)<.06)c=cPeau*.8;
    if(d<1.25&&e.y>0.&&d>1.)c=vec3(.2,.1,.08);
    if(d<1.){c=vec3(.97,.96,.94);vec2 i=vec2(ax-.138,h.y+.004);if(length(i)<.042)c=cYeux;if(length(i)<.022)c=vec3(.08,.05,.05);
      if(length(vec2(h.x-sign(h.x)*.138+.014,h.y-.018))<.015)c=vec3(1);}
    float sy=iSourc==2?.105-pow((ax-.15)*3.6,2.)*.16+.015:iSourc==3?.085+(ax-.15)*.55:.095-pow((ax-.15)*2.,2.)*.1;
    if(abs(h.y-sy)<(iSourc==1?.028:.014)&&ax>.065&&ax<.23)c=cChev*.7;
    vec2 b=vec2(h.x,h.y+.19);
    vec3 lv=mix(cPeau,vec3(.55,.16,.14),.75);
    if(iBouche==0&&abs(b.y)<.012&&ax<.065)c=lv;
    if(iBouche==1&&abs(b.y-b.x*b.x*4.5+.012)<.017&&ax<.105)c=lv;
    if(iBouche==2&&abs(b.y+b.x*b.x*5.-.01)<.014&&ax<.09)c=lv;
    if(iBouche==3&&length(b/vec2(.042,.052))<1.)c=vec3(.3,.07,.08);
    if(iBouche==4&&length(b/vec2(.082,.037))<1.)c=abs(b.y)<.007?lv*.6:vec3(.74,.22,.27);
    if(iBouche==5&&length(b/vec2(.098,.04))<1.)c=abs(b.y)<.006||fract(h.x*28.)<.18?vec3(.55,.5,.48):vec3(.97);
    if(iMarque==1&&h.y<-.06&&h.y>-.14&&ax>.1&&ax<.26&&fract(h.x*27.)<.34&&fract(h.y*31.)<.4)c=cPeau*.7;
    if(iMarque==2&&abs(h.x-.2+h.y*.45)<.012&&h.y>-.16&&h.y<.14)c=mix(cPeau,vec3(.6,.15,.15),.6);
    if(iMarque==3&&length(vec2(h.x+.13,h.y+.14))<.022)c=vec3(.2,.1,.07);
    if(iMarque==4&&length(vec2(ax-.22,h.y+.11)/vec2(1.3,1.))<.05)c=mix(c,vec3(.93,.35,.38),.5);
    if(iMarque==5&&h.y<-.07&&h.y>-.13&&ax>.13&&ax<.28)c=h.y>-.1?vec3(.13,.45,.85):vec3(.97);
    if(iBarbe==1&&h.y<-.12&&!(iBouche>2&&length(b/vec2(.09,.05))<1.)&&mod(floor(gl_FragCoord.x)+floor(gl_FragCoord.y),2.)<1.)c=mix(c,cChev,.24);
  }
  return c;
}
void main(){
  vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;
  float ca=cos(A),sa=sin(A);
  mat3 M=mat3(ca,0,-sa, 0,1,0, sa,0,ca);
  float px=2.42/R.y;
  vec3 ro=vec3(uv.x*2.42,1.13+uv.y*2.42+.0,3.);
  vec3 rd=normalize(vec3(0,-.09,-1.));ro.y+=.27;
  ro=M*ro;rd=M*rd;
  float t=1.4,mn=9.;vec2 h=vec2(9,0);bool hit=false;float mm=0.,tm=0.;
  for(int i=0;i<110;i++){h=map(ro+rd*t);if(h.x<mn){mn=h.x;mm=h.y;tm=t;}if(h.x<.0022){hit=true;break;}t+=h.x*.85;if(t>4.8)break;}
  if(!hit){if(mn<px*.95){o=vec4(peint(mm,ro+rd*tm)*.16+vec3(.03,.015,.05),1);}else o=vec4(0);return;}
  vec3 p=ro+rd*t,n=vec3(0);
  for(int i=0;i<4;i++){vec3 e=.5773*(2.*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.);n+=e*map(p+e*.003).x;}
  n=normalize(n);
  vec3 L=M*normalize(vec3(-.55,.65,.6)),Rl=M*normalize(vec3(.8,.25,-.45));
  float dif=dot(n,L);
  float sh=map(p+n*.02+L*.09).x;dif-=clamp((.07-sh)*9.,0.,.55);
  float ao=clamp(map(p+n*.08).x/.08,0.,1.);
  vec3 c=peint(h.y,p);
  float v=dif+(ao-.75)*.45;
  vec3 col=(h.y==1.||h.y==10.)?(v>.72?c*1.08:v>-.05?c:c*vec3(.84,.72,.74)):v>.72?c*1.13+vec3(.05,.035,.0):v>.22?c:v>-.2?c*vec3(.74,.67,.76):c*vec3(.56,.47,.66);
  float rim=max(dot(n,Rl),0.)*pow(1.-max(dot(n,-rd),0.),1.6);
  if(rim>.2)col=mix(col,vec3(1.,.66,.38),.55);
  o=vec4(col,1);
}`;

function creer(cv){
  const gl=cv.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true});if(!gl)return null;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));
  gl.useProgram(pr);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const U={};const u=n=>U[n]||(U[n]=gl.getUniformLocation(pr,n));
  return{dessiner(ap,angle,temps){
    const p=Object.assign({},DEF,ap);gl.viewport(0,0,cv.width,cv.height);
    gl.uniform2f(u('R'),cv.width,cv.height);gl.uniform1f(u('A'),angle);gl.uniform1f(u('T'),temps||0);
    [['cPeau','peau','peau'],['cChev','cheveux','cheveux'],['cYeux','yeux','yeux'],['cHaut','veste','veste'],['cBas','pantalon','pantalon'],['cChau','chaussures','chaussures']]
      .forEach(([n,k,pal])=>gl.uniform3fv(u(n),hex(PALETTES[pal][p[k]]||PALETTES[pal][0])));
    [['iCorps','corps'],['iForme','formeYeux'],['iSourc','sourcils'],['iNez','nez'],['iBouche','bouche'],['iMarque','marque'],['iCoiffe','coiffe'],['iBarbe','barbe'],['iHaut','haut'],['iBas','bas'],['iSoul','souliers'],['iChap','chapeau'],['iBoucle','boucle']]
      .forEach(([n,k])=>gl.uniform1i(u(n),p[k]|0));
    gl.drawArrays(gl.TRIANGLES,0,3);
  }};
}
window.Docker3D={creer,PALETTES,LISTES,DEF};
})();
