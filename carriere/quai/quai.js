var Vh=0,Ol=1,Hh=2;var sr=1,Wh=2,Kr=3,Vi=0,Kt=1,Xt=2,_i=0,Jr=1,yi=2,zl=3,Gl=4,qh=5;var or=100,Xh=101,Yh=102,Zh=103,$h=104,Kh=200,Jh=201,Qh=202,jh=203,kl=204,Vl=205,ef=206,tf=207,nf=208,rf=209,sf=210,of=211,af=212,cf=213,lf=214,sa=0,oa=1,aa=2,Lr=3,ca=4,la=5,ua=6,ha=7,za=0,uf=1,hf=2,ti=0,Hl=1,Wl=2,ql=3,Xl=4,Yl=5,Qs=6,Zl=7,Tl="attached",ff="detached",$l=300,Mi=301,Hi=302,js=303,eo=304,nn=1e3,Cn=1001,$t=1002,kt=1003,Ga=1004;var Kl=1005;var Wt=1006,df=1007;var bi=1008;var sn=1009,Jl=1010,Ql=1011,Qr=1012,ka=1013,Xn=1014,fn=1015,Tn=1016,Va=1017,Ha=1018,ar=1020,jl=35902,eu=35899,tu=1021,nu=1022,yn=1023,Qn=1026,ni=1027,jr=1028,Wa=1029,Wi=1030,qa=1031;var Xa=1033,to=33776,no=33777,io=33778,ro=33779,Ya=35840,Za=35841,$a=35842,Ka=35843,Ja=36196,Qa=37492,ja=37496,ec=37488,tc=37489,so=37490,nc=37491,ic=37808,rc=37809,sc=37810,oc=37811,ac=37812,cc=37813,lc=37814,uc=37815,hc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,vc=36494,_c=36495,yc=36283,Mc=36284,oo=36285,bc=36286;var Es=2300,fa=2301,na=2302,El=2303,Rl=2400,Cl=2401,Pl=2402;var pf=3200;var ao=0,mf=1,Ft="",_t="srgb",Rs="srgb-linear",Cs="linear",Rt="srgb";var ia=7680;var gf=519,xf=512,vf=513,_f=514,iu=515,yf=516,Mf=517,ru=518,su=519,bf=35044;var ou="300 es",Pn=2e3,Dr=2001;function np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ip.Float16Array=Float16Array);function rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sf(){let i=Nr("canvas");return i.style.display="block",i}var eh={},Ur=null;function au(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function wf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=wf(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=wf(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in eh||(eh[e]=!0,nt(...i))}function Af(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Tf={[sa]:sa,[aa]:ua,[ca]:ca,[Lr]:la,[oa]:oa,[ua]:aa,[ha]:ha,[la]:Lr},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,da=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function sp(i,e){return(i%e+e)%e}function Qc(i,e,t){return(1-t)*i+t*e}function Sc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ap(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],p=s[o+1],x=s[o+2],T=s[o+3];if(f!==T||a!==h||l!==p||u!==x){let v=a*h+l*p+u*x+f*T;v<0&&(h=-h,p=-p,x=-x,T=-T,v=-v);let d=1-c;if(v<.9995){let M=Math.acos(v),P=Math.sin(M);d=Math.sin(d*M)/P,c=Math.sin(c*M)/P,a=a*d+h*c,l=l*d+p*c,u=u*d+x*c,f=f*d+T*c}else{a=a*d+h*c,l=l*d+p*c,u=u*d+x*c,f=f*d+T*c;let M=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=M,l*=M,u*=M,f*=M}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],x=s[o+3];return e[t]=c*x+u*f+a*p-l*h,e[t+1]=a*x+u*h+l*f-c*p,e[t+2]=l*x+u*p+c*h-a*f,e[t+3]=u*x-c*f-a*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),p=a(r/2),x=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"YZX":this._x=h*u*f+l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f-h*p*x;break;case"XZY":this._x=h*u*f-l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f+h*p*x;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-a)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>c&&n>f){let p=2*Math.sqrt(1+n-c-f);this._w=(u-a)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(c>f){let p=2*Math.sqrt(1+c-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+f-n-c);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new oe,th=new wt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],T=r[0],v=r[3],d=r[6],M=r[1],P=r[4],g=r[7],U=r[2],I=r[5],m=r[8];return s[0]=o*T+c*M+a*U,s[3]=o*v+c*P+a*I,s[6]=o*d+c*g+a*m,s[1]=l*T+u*M+f*U,s[4]=l*v+u*P+f*I,s[7]=l*d+u*g+f*m,s[2]=h*T+p*M+x*U,s[5]=h*v+p*P+x*I,s[8]=h*d+p*g+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,p=l*s-o*a,x=t*f+n*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=f*T,e[1]=(r*l-u*n)*T,e[2]=(c*n-r*o)*T,e[3]=h*T,e[4]=(u*t-r*a)*T,e[5]=(r*s-c*t)*T,e[6]=p*T,e[7]=(n*a-l*t)*T,e[8]=(o*t-n*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new at,nh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ft?Cs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:e,whitePoint:n,transfer:Cs,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var xt=cp();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Nr("canvas")),gr.width=e.width,gr.height=e.height;let r=gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lp=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(tl(r[o].image)):s.push(tl(r[o]))}else s=tl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var up=0,nl=new oe,hn=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=Wt,o=bi,c=yn,a=sn,l=i.DEFAULT_ANISOTROPY,u=Ft){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=cr(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case $t:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case $t:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=$l;hn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],p=a[5],x=a[9],T=a[2],v=a[6],d=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-T)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+T)<.1&&Math.abs(x+v)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,g=(p+1)/2,U=(d+1)/2,I=(u+h)/4,m=(f+T)/4,y=(x+v)/4;return P>g&&P>U?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=I/n,s=m/n):g>U?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=I/r,s=y/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=m/s,r=y/s),this.set(n,r,s,t),this}let M=Math.sqrt((v-x)*(v-x)+(f-T)*(f-T)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(v-x)/M,this.y=(f-T)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new hn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Br=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v)}set(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=c,d[13]=a,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=T,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),s=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,x=c*u,T=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=p+x*l,t[5]=h-T*l,t[9]=-c*a,t[2]=T-h*l,t[6]=x+p*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,p=a*f,x=l*u,T=l*f;t[0]=h+T*c,t[4]=x*c-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=p*c-x,t[6]=T+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,p=a*f,x=l*u,T=l*f;t[0]=h-T*c,t[4]=-o*f,t[8]=x+p*c,t[1]=p+x*c,t[5]=o*u,t[9]=T-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,p=o*f,x=c*u,T=c*f;t[0]=a*u,t[4]=x*l-p,t[8]=h*l+T,t[1]=a*f,t[5]=T*l+h,t[9]=p*l-x,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,p=o*l,x=c*a,T=c*l;t[0]=a*u,t[4]=T-h*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=p*f+x,t[10]=h-T*f}else if(e.order==="XZY"){let h=o*a,p=o*l,x=c*a,T=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+T,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=c*u,t[10]=T*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hp,e,fp)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Li.crossVectors(n,bn),Li.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Li.crossVectors(n,bn)),Li.normalize(),Ao.crossVectors(bn,Li),r[0]=Li.x,r[4]=Ao.x,r[8]=bn.x,r[1]=Li.y,r[5]=Ao.y,r[9]=bn.y,r[2]=Li.z,r[6]=Ao.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],T=n[6],v=n[10],d=n[14],M=n[3],P=n[7],g=n[11],U=n[15],I=r[0],m=r[4],y=r[8],R=r[12],E=r[1],k=r[5],L=r[9],z=r[13],$=r[2],A=r[6],F=r[10],q=r[14],G=r[3],K=r[7],j=r[11],Y=r[15];return s[0]=o*I+c*E+a*$+l*G,s[4]=o*m+c*k+a*A+l*K,s[8]=o*y+c*L+a*F+l*j,s[12]=o*R+c*z+a*q+l*Y,s[1]=u*I+f*E+h*$+p*G,s[5]=u*m+f*k+h*A+p*K,s[9]=u*y+f*L+h*F+p*j,s[13]=u*R+f*z+h*q+p*Y,s[2]=x*I+T*E+v*$+d*G,s[6]=x*m+T*k+v*A+d*K,s[10]=x*y+T*L+v*F+d*j,s[14]=x*R+T*z+v*q+d*Y,s[3]=M*I+P*E+g*$+U*G,s[7]=M*m+P*k+g*A+U*K,s[11]=M*y+P*L+g*F+U*j,s[15]=M*R+P*z+g*q+U*Y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],T=e[7],v=e[11],d=e[15],M=a*p-l*h,P=c*p-l*f,g=c*h-a*f,U=o*p-l*u,I=o*h-a*u,m=o*f-c*u;return t*(T*M-v*P+d*g)-n*(x*M-v*U+d*I)+r*(x*P-T*U+d*m)-s*(x*g-T*I+v*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],T=e[13],v=e[14],d=e[15],M=t*c-n*o,P=t*a-r*o,g=t*l-s*o,U=n*a-r*c,I=n*l-s*c,m=r*l-s*a,y=u*T-f*x,R=u*v-h*x,E=u*d-p*x,k=f*v-h*T,L=f*d-p*T,z=h*d-p*v,$=M*z-P*L+g*k+U*E-I*R+m*y;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/$;return e[0]=(c*z-a*L+l*k)*A,e[1]=(r*L-n*z-s*k)*A,e[2]=(T*m-v*I+d*U)*A,e[3]=(h*I-f*m-p*U)*A,e[4]=(a*E-o*z-l*R)*A,e[5]=(t*z-r*E+s*R)*A,e[6]=(v*g-x*m-d*P)*A,e[7]=(u*m-h*g+p*P)*A,e[8]=(o*L-c*E+l*y)*A,e[9]=(n*E-t*L-s*y)*A,e[10]=(x*I-T*g+d*M)*A,e[11]=(f*g-u*I-p*M)*A,e[12]=(c*R-o*k-a*y)*A,e[13]=(t*k-n*R+r*y)*A,e[14]=(T*P-x*U-v*M)*A,e[15]=(u*U-f*P+h*M)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,p=s*u,x=s*f,T=o*u,v=o*f,d=c*f,M=a*l,P=a*u,g=a*f,U=n.x,I=n.y,m=n.z;return r[0]=(1-(T+d))*U,r[1]=(p+g)*U,r[2]=(x-P)*U,r[3]=0,r[4]=(p-g)*I,r[5]=(1-(h+d))*I,r[6]=(v+M)*I,r[7]=0,r[8]=(x+P)*m,r[9]=(v-M)*m,r[10]=(1-(h+T))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(r[0],r[1],r[2]).length(),c=xr.set(r[4],r[5],r[6]).length(),a=xr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bn.copy(this);let l=1/o,u=1/c,f=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),x,T;if(a)x=s/(o-s),T=o*s/(o-s);else if(c===Pn)x=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(c===Dr)x=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),x,T;if(a)x=1/(o-s),T=o/(o-s);else if(c===Pn)x=-2/(o-s),T=-(o+s)/(o-s);else if(c===Dr)x=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new oe,Bn=new je,hp=new oe(0,0,0),fp=new oe(1,1,1),Li=new oe,Ao=new oe,bn=new oe,rh=new je,sh=new wt,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sh.setFromEuler(this),this.setFromQuaternion(sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,oh=new oe,vr=new wt,ci=new je,To=new oe,gs=new oe,pp=new oe,mp=new wt,ah=new oe(1,0,0),ch=new oe(0,1,0),lh=new oe(0,0,1),uh={type:"added"},gp={type:"removed"},_r={type:"childadded",child:null},il={type:"childremoved",child:null},rl=!0,sl=!0,vn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new In,n=new wt,r=new oe(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new at}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=rl,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(ah,e)}rotateY(e){return this.rotateOnAxis(ch,e)}rotateZ(e){return this.rotateOnAxis(lh,e)}translateOnAxis(e,t){return oh.copy(e).applyQuaternion(this.quaternion),this.position.add(oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ah,e)}translateY(e){return this.translateOnAxis(ch,e)}translateZ(e){return this.translateOnAxis(lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(gs,To,this.up):ci.lookAt(To,gs,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(ci),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(uh),_r.child=e,this.dispatchEvent(_r),_r.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(uh),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=e}};vn.DEFAULT_UP=new oe(0,1,0);var ft=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let T of e.hand.values()){let v=t.getJointPose(T,n),d=this._getHandJoint(l,T);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=sp(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ol(o,s,e+1/3),this.g=ol(o,s,e),this.b=ol(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return xt.workingToColorSpace(un.copy(this),e),Math.round(ht(un.r*255,0,255))*65536+Math.round(ht(un.g*255,0,255))*256+Math.round(ht(un.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(un.copy(this),t);let n=un.r,r=un.g,s=un.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=_t){xt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Ki),On.s===0&&(On.h=Ki.h),Ki.s===0&&(Ki.h=On.h);let n=Qc(On.h,Ki.h,t),r=Qc(On.s,Ki.s,t),s=Qc(On.l,Ki.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Xe;Xe.NAMES=Ef;var Is=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new oe,li=new oe,al=new oe,ui=new oe,yr=new oe,Mr=new oe,hh=new oe,cl=new oe,ll=new oe,ul=new oe,hl=new yt,fl=new yt,dl=new yt,Ls=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),li.subVectors(n,t),al.subVectors(e,t);let o=zn.dot(zn),c=zn.dot(li),a=zn.dot(al),l=li.dot(li),u=li.dot(al),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(l*a-c*u)*h,x=(o*u-c*a)*h;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,ui)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ui.x),a.addScaledVector(o,ui.y),a.addScaledVector(c,ui.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return hl.setScalar(0),fl.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(hl,s.x),o.addScaledVector(fl,s.y),o.addScaledVector(dl,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),li.subVectors(e,t),zn.cross(li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;yr.subVectors(r,n),Mr.subVectors(s,n),cl.subVectors(e,n);let a=yr.dot(cl),l=Mr.dot(cl);if(a<=0&&l<=0)return t.copy(n);ll.subVectors(e,r);let u=yr.dot(ll),f=Mr.dot(ll);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(yr,o);ul.subVectors(e,s);let p=yr.dot(ul),x=Mr.dot(ul);if(x>=0&&p<=x)return t.copy(s);let T=p*l-a*x;if(T<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(Mr,c);let v=u*x-p*f;if(v<=0&&f-u>=0&&p-x>=0)return hh.subVectors(s,r),c=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(hh,c);let d=1/(v+T+h);return o=T*d,c=h*d,t.copy(n).addScaledVector(yr,o).addScaledVector(Mr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),Ro.subVectors(this.max,xs),br.subVectors(e.a,xs),Sr.subVectors(e.b,xs),wr.subVectors(e.c,xs),!pl(vp,br,Sr,wr,Ro)))return!1;Di.subVectors(Sr,br),Ni.subVectors(wr,Sr),Ji.subVectors(br,wr);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Ji.z,Ji.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Ji.z,0,-Ji.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Ji.y,Ji.x,0];return pl(t,br,Sr,wr,Ro)?(Co.crossVectors(Di,Ni),t=[Co.x,Co.y,Co.z],pl(t,br,Sr,wr,Ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Gn=new oe,Eo=new Vn,br=new oe,Sr=new oe,wr=new oe,Di=new oe,Ni=new oe,Ji=new oe,xs=new oe,Ro=new oe,Co=new oe,Qi=new oe,vp=[1,0,0,0,1,0,0,0,1];function pl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Qi.fromArray(i,s);let c=r.x*Math.abs(Qi.x)+r.y*Math.abs(Qi.y)+r.z*Math.abs(Qi.z),a=e.dot(Qi),l=t.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Zt=new oe,Po=new Pe,_p=0,$e=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bf,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?cu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.array)}};var zr=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},yp=new Vn,vs=new oe,ml=new oe,Hn=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(ml)),this.expandByPoint(vs.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mp=0,Rn=new je,gl=new vn,Ar=new oe,Sn=new Vn,_s=new Vn,$n=new oe,Io=new oe,Lo=new oe,st=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?Gr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Sn.min),Lo.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];_s.setFromBufferAttribute(c),this.morphTargetsRelative?(Io.addVectors(Sn.min,_s.min),Lo.addVectors(Sn.max,_s.max),Sn.expandByPoint(Io),Sn.expandByPoint(Lo)):(Sn.expandByPoint(_s.min),Sn.expandByPoint(_s.max))}Sn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)$n.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared($n));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)$n.fromBufferAttribute(c,l),a&&(Ar.fromBufferAttribute(e,l),$n.add(Ar)),r=Math.max(r,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)c[R]=new oe,a[R]=new oe;let u=new oe,f=new oe,h=new oe,p=new Pe,x=new Pe,T=new Pe,v=new oe,d=new oe;function M(R,E,k){l[R]=l[E]=l[k]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,k),p.fromBufferAttribute(s,R),x.fromBufferAttribute(s,E),T.fromBufferAttribute(s,k),f.sub(u),h.sub(u),x.sub(p),T.sub(p);let L=1/(x.x*T.y-T.x*x.y);isFinite(L)&&(v.copy(f).multiplyScalar(T.y).addScaledVector(h,-x.y).multiplyScalar(L),d.copy(h).multiplyScalar(x.x).addScaledVector(f,-T.x).multiplyScalar(L),c[R].add(v),c[E].add(v),c[k].add(v),a[R].add(d),a[E].add(d),a[k].add(d))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let R=0,E=P.length;R<E;++R){let k=P[R],L=k.start,z=k.count;for(let $=L,A=Math.min(e.count,L+z);$<A;$+=3)M(e.getX($+0),e.getX($+1),e.getX($+2))}let g=new oe,U=new oe,I=new oe,m=new oe;function y(R){I.fromBufferAttribute(r,R),m.copy(I);let E=c[R];g.copy(E),g.sub(I.multiplyScalar(I.dot(E))).normalize(),g.lengthSq()===0&&(Math.abs(m.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(m,g).normalize()),U.crossVectors(m,E);let L=U.dot(a[R])<0?-1:1;o.setXYZW(R,g.x,g.y,g.z,L)}for(let R=0,E=n.count;R<E;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new oe,s=new oe,o=new oe,c=new oe,a=new oe,l=new oe,u=new oe,f=new oe;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),T=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,v),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,x),a.fromBufferAttribute(n,T),l.fromBufferAttribute(n,v),c.add(u),a.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(T,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),p=0,x=0;for(let T=0,v=a.length;T<v;T++){c.isInterleavedBufferAttribute?p=a[T]*c.data.stride+c.offset:p=a[T]*u;for(let d=0;d<u;d++)h[x++]=l[p++]}return new $e(h,u,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);a.push(p)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=new oe,bp=new oe,Sp=new at,kn=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xl.subVectors(n,t).cross(bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),r=this.coplanarPoint(xl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wp=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Jr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Vl,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new oe,vl=new oe,Do=new oe,No=new oe,kr=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vl.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),No.copy(this.origin).sub(vl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Do),c=No.dot(this.direction),a=-No.dot(Do),l=No.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*a-c,h=o*c-a,x=s*u,f>=0)if(h>=-x)if(h<=x){let T=1/u;f*=T,h*=T,p=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h<=-x?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l):h<=x?(f=0,h=Math.min(Math.max(-s,-a),s),p=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(vl).addScaledVector(Do,h),p}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),r=fi.dot(fi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,x=t.x-o.x,T=t.y-o.y,v=t.z-o.z,d=n.x-o.x,M=n.y-o.y,P=n.z-o.z,g=Math.abs(a),U=Math.abs(l),I=Math.abs(u),m,y,R,E,k,L,z,$,A,F,q,G;if(g>=U&&g>=I?(R=a,L=f,A=x,G=d,a>=0?(m=l,y=u,E=h,k=p,z=T,$=v,F=M,q=P):(m=u,y=l,E=p,k=h,z=v,$=T,F=P,q=M)):U>=I?(R=l,L=h,A=T,G=M,l>=0?(m=u,y=a,E=p,k=f,z=v,$=x,F=P,q=d):(m=a,y=u,E=f,k=p,z=x,$=v,F=d,q=P)):(R=u,L=p,A=v,G=P,u>=0?(m=a,y=l,E=f,k=h,z=x,$=T,F=d,q=M):(m=l,y=a,E=h,k=f,z=T,$=x,F=M,q=d)),R===0)return null;let K=m/R,j=y/R,Y=1/R,Z=E-K*L,ie=k-j*L,B=z-K*A,J=$-j*A,ne=F-K*G,he=q-j*G,V=ne*J-he*B,w=Z*he-ie*ne,H=B*ie-J*Z;if(r){if(V<0||w<0||H<0)return null}else if((V<0||w<0||H<0)&&(V>0||w>0||H>0))return null;let N=V+w+H;if(N===0)return null;let W=Y*(V*L+w*A+H*G);return(N>0?W<0:W>0)?null:this.at(W/N,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fh=new je,ji=new kr,Uo=new Hn,dh=new oe,Fo=new oe,Bo=new oe,Oo=new oe,ph=new oe,mh=new oe,gh=new oe,zo=new Pe,Go=new Pe,ko=new Pe,_l=new yt,Vo=new yt,xh=new oe,Ho=new oe,Oe=class extends vn{constructor(e=new st,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){Vo.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(_l.fromBufferAttribute(o[l],t),c?Vo.addScaledVector(_l,f):Vo.addScaledVector(_l.sub(n),f))}n.add(Vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(Uo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Uo,dh)===null||ji.origin.distanceToSquared(dh)>(e.far-e.near)**2))&&(fh.copy(s).invert(),ji.copy(e.ray).applyMatrix4(fh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,T=h.length;x<T;x++){let v=h[x],d=o[v.materialIndex],M=Math.max(v.start,p.start),P=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let g=M,U=P;g<U;g+=3){let I=c.getX(g),m=c.getX(g+1),y=c.getX(g+2);r=Wo(this,d,e,n,l,u,f,I,m,y),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),T=Math.min(c.count,p.start+p.count);for(let v=x,d=T;v<d;v+=3){let M=c.getX(v),P=c.getX(v+1),g=c.getX(v+2);r=Wo(this,o,e,n,l,u,f,M,P,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,T=h.length;x<T;x++){let v=h[x],d=o[v.materialIndex],M=Math.max(v.start,p.start),P=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let g=M,U=P;g<U;g+=3){let I=g,m=g+1,y=g+2;r=Wo(this,d,e,n,l,u,f,I,m,y),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),T=Math.min(a.count,p.start+p.count);for(let v=x,d=T;v<d;v+=3){let M=v,P=v+1,g=v+2;r=Wo(this,o,e,n,l,u,f,M,P,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Ap(i,e,t,n,r,s,o,c){let a;if(e.side===Kt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Vi,c),a===null)return null;Ho.copy(c),Ho.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ho);return l<t.near||l>t.far?null:{distance:l,point:Ho.clone(),object:i}}function Wo(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,Fo),i.getVertexAttribute("position",a,Bo),i.getVertexAttribute("position",l,Oo);let u=Ap(i,e,t,n,Fo,Bo,Oo,xh);if(u){let f=new oe;Ls.getBarycoord(xh,Fo,Bo,Oo,f),r&&(i.getVertexAttribute("uv",c,zo),i.getVertexAttribute("uv",a,Go),i.getVertexAttribute("uv",l,ko),u.uv=new Pe().addScaledVector(zo,f.x).addScaledVector(Go,f.y).addScaledVector(ko,f.z)),s&&(i.getVertexAttribute("uv1",c,zo),i.getVertexAttribute("uv1",a,Go),i.getVertexAttribute("uv1",l,ko),u.uv1=new Pe().addScaledVector(zo,f.x).addScaledVector(Go,f.y).addScaledVector(ko,f.z)),o&&(i.getVertexAttribute("normal",c,ph),i.getVertexAttribute("normal",a,mh),i.getVertexAttribute("normal",l,gh),u.normal=new oe().addScaledVector(ph,f.x).addScaledVector(mh,f.y).addScaledVector(gh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new oe,materialIndex:0};Ls.getNormal(Fo,Bo,Oo,h.normal),u.face=h,u.barycoord=f}return u}var ys=new yt,vh=new yt,_h=new yt,yh=new yt,Ms=new yt,qo=new oe,yl=new Hn,Mh=new je,Ml=new kr,Ds=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(r),e.ray.intersectsSphere(yl)!==!1&&(Mh.copy(r).invert(),Ml.copy(e.ray).applyMatrix4(Mh),!(this.boundingBox!==null&&Ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ml)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ms.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ms),n.x=Ms.x,n.y=Ms.y,n.z=Ms.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ff?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;vh.fromBufferAttribute(r.attributes.skinIndex,e),_h.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ys.copy(t),t.set(0,0,0,0)):(ys.set(t.x,t.y,t.z,1),t.set(0,0,0)),ys.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=_h.getComponent(s);if(o!==0){let c=vh.getComponent(s);yh.copy(ys).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(yh,o)}}return t.isVector4&&(t.w=ys.w),t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hr=class extends hn{constructor(e=null,t=1,n=1,r,s,o,c,a,l=kt,u=kt,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bh=new je,Tp=new je,Ns=class i{constructor(e=[],t=[]){this.uuid=cr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let c=e[s]?e[s].matrixWorld:Tp;bh.multiplyMatrices(c,t[s]),bh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hr(t,e,e,yn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(nt("Skeleton: No bone found with UUID:",s),o=new Vr),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let c=n[r];e.boneInverses.push(c.toArray())}return e}},gi=class extends $e{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new je,Sh=new je,Xo=[],wh=new Vn,Ep=new je,bs=new Oe,Ss=new Hn,on=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ep)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),wh.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(wh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Ss.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Tr),Sh.multiplyMatrices(n,Tr),bs.matrixWorld=Sh,bs.raycast(e,Xo);for(let o=0,c=Xo.length;o<c;o++){let a=Xo[o];a.instanceId=s,a.object=this,t.push(a)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(r*this.count),r,this.count,jr,fn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new Hn,Rp=new Pe(.5,.5),Yo=new oe,Fi=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],x=s[8],T=s[9],v=s[10],d=s[11],M=s[12],P=s[13],g=s[14],U=s[15];if(r[0].setComponents(l-o,p-u,d-x,U-M).normalize(),r[1].setComponents(l+o,p+u,d+x,U+M).normalize(),r[2].setComponents(l+c,p+f,d+T,U+P).normalize(),r[3].setComponents(l-c,p-f,d-T,U-P).normalize(),n)r[4].setComponents(a,h,v,g).normalize(),r[5].setComponents(l-a,p-h,d-v,U-g).normalize();else if(r[4].setComponents(l-a,p-h,d-v,U-g).normalize(),t===Pn)r[5].setComponents(l+a,p+h,d+v,U+g).normalize();else if(t===Dr)r[5].setComponents(a,h,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Rp.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ah=new je,ga=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ah.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Fi),n[r].setFromProjectionMatrix(Ah,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wr=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Th=new je,Il=new kr,Zo=new Hn,$o=new oe,Us=class extends vn{constructor(e=new st,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;Th.copy(r).invert(),Il.copy(e.ray).applyMatrix4(Th);let c=s/r.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=h,T=p;x<T;x++){let v=l.getX(x);$o.fromBufferAttribute(f,v),Eh($o,v,a,r,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,T=p;x<T;x++)$o.fromBufferAttribute(f,x),Eh($o,x,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function Eh(i,e,t,n,r,s,o){let c=Il.distanceSqToPoint(i);if(c<t){let a=new oe;Il.closestPointToPoint(i,a),a.applyMatrix4(n);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends hn{constructor(e=[],t=Mi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qt=class extends hn{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends hn{constructor(e,t,n=Xn,r,s,o,c=kt,a=kt,l,u=Qn,f=1){if(u!==Qn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bs=class extends xi{constructor(e,t=Xn,n=Mi,r,s,o=kt,c=kt,a,l=Qn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Os=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2));function x(T,v,d,M,P,g,U,I,m,y,R){let E=g/m,k=U/y,L=g/2,z=U/2,$=I/2,A=m+1,F=y+1,q=0,G=0,K=new oe;for(let j=0;j<F;j++){let Y=j*k-z;for(let Z=0;Z<A;Z++){let ie=Z*E-L;K[T]=ie*M,K[v]=Y*P,K[d]=$,l.push(K.x,K.y,K.z),K[T]=0,K[v]=0,K[d]=I>0?1:-1,u.push(K.x,K.y,K.z),f.push(Z/m),f.push(1-j/y),q+=1}}for(let j=0;j<y;j++)for(let Y=0;Y<m;Y++){let Z=h+Y+A*j,ie=h+Y+A*(j+1),B=h+(Y+1)+A*(j+1),J=h+(Y+1)+A*j;a.push(Z,ie,J),a.push(ie,B,J),G+=6}c.addGroup(p,G,R),p+=G,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ze=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],x=0,T=[],v=n/2,d=0;M(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function M(){let g=new oe,U=new oe,I=0,m=(t-e)/n;for(let y=0;y<=s;y++){let R=[],E=y/s,k=E*(t-e)+e;for(let L=0;L<=r;L++){let z=L/r,$=z*a+c,A=Math.sin($),F=Math.cos($);U.x=k*A,U.y=-E*n+v,U.z=k*F,f.push(U.x,U.y,U.z),g.set(A,m,F).normalize(),h.push(g.x,g.y,g.z),p.push(z,1-E),R.push(x++)}T.push(R)}for(let y=0;y<r;y++)for(let R=0;R<s;R++){let E=T[R][y],k=T[R+1][y],L=T[R+1][y+1],z=T[R][y+1];(e>0||R!==0)&&(u.push(E,k,z),I+=3),(t>0||R!==s-1)&&(u.push(k,L,z),I+=3)}l.addGroup(d,I,0),d+=I}function P(g){let U=x,I=new Pe,m=new oe,y=0,R=g===!0?e:t,E=g===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,v*E,0),h.push(0,E,0),p.push(.5,.5),x++;let k=x;for(let L=0;L<=r;L++){let $=L/r*a+c,A=Math.cos($),F=Math.sin($);m.x=R*F,m.y=v*E,m.z=R*A,f.push(m.x,m.y,m.z),h.push(0,E,0),I.x=A*.5+.5,I.y=F*.5*E+.5,p.push(I.x,I.y),x++}for(let L=0;L<r;L++){let z=U+L,$=k+L;g===!0?u.push($,$+1,z):u.push($+1,$,z),y+=3}l.addGroup(d,y,g===!0?1:2),d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xa=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let P=new oe,g=new oe,U=new oe;for(let I=0;I<t.length;I+=3)p(t[I+0],P),p(t[I+1],g),p(t[I+2],U),a(P,g,U,M)}function a(M,P,g,U){let I=U+1,m=[];for(let y=0;y<=I;y++){m[y]=[];let R=M.clone().lerp(g,y/I),E=P.clone().lerp(g,y/I),k=I-y;for(let L=0;L<=k;L++)L===0&&y===I?m[y][L]=R:m[y][L]=R.clone().lerp(E,L/k)}for(let y=0;y<I;y++)for(let R=0;R<2*(I-y)-1;R++){let E=Math.floor(R/2);R%2===0?(h(m[y][E+1]),h(m[y+1][E]),h(m[y][E])):(h(m[y][E+1]),h(m[y+1][E+1]),h(m[y+1][E]))}}function l(M){let P=new oe;for(let g=0;g<s.length;g+=3)P.x=s[g+0],P.y=s[g+1],P.z=s[g+2],P.normalize().multiplyScalar(M),s[g+0]=P.x,s[g+1]=P.y,s[g+2]=P.z}function u(){let M=new oe;for(let P=0;P<s.length;P+=3){M.x=s[P+0],M.y=s[P+1],M.z=s[P+2];let g=v(M)/2/Math.PI+.5,U=d(M)/Math.PI+.5;o.push(g,1-U)}x(),f()}function f(){for(let M=0;M<o.length;M+=6){let P=o[M+0],g=o[M+2],U=o[M+4],I=Math.max(P,g,U),m=Math.min(P,g,U);I>.9&&m<.1&&(P<.2&&(o[M+0]+=1),g<.2&&(o[M+2]+=1),U<.2&&(o[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function p(M,P){let g=M*3;P.x=e[g+0],P.y=e[g+1],P.z=e[g+2]}function x(){let M=new oe,P=new oe,g=new oe,U=new oe,I=new Pe,m=new Pe,y=new Pe;for(let R=0,E=0;R<s.length;R+=9,E+=6){M.set(s[R+0],s[R+1],s[R+2]),P.set(s[R+3],s[R+4],s[R+5]),g.set(s[R+6],s[R+7],s[R+8]),I.set(o[E+0],o[E+1]),m.set(o[E+2],o[E+3]),y.set(o[E+4],o[E+5]),U.copy(M).add(P).add(g).divideScalar(3);let k=v(U);T(I,E+0,M,k),T(m,E+2,P,k),T(y,E+4,g,k)}}function T(M,P,g,U){U<0&&M.x===1&&(o[P]=M.x-1),g.x===0&&g.z===0&&(o[P]=U/2/Math.PI+.5)}function v(M){return Math.atan2(M.z,-M.x)}function d(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new oe);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new oe,r=[],s=[],o=[],c=new oe,a=new je;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new oe)}s[0]=new oe,o[0]=new oe;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ht(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(a.makeRotationAxis(c,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(a.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends wn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,p=l-this.aY;a=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends qr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,p=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,p*=u,r(o,c,h,p)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Rh=new oe,Ch=new oe,bl=new lu,Sl=new lu,wl=new lu,Ln=class extends wn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new oe){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Ch.subVectors(r[0],r[1]).add(r[0]),l=Ch);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Rh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Rh),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),T=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p);T<1e-4&&(T=1),x<1e-4&&(x=T),v<1e-4&&(v=T),bl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,T,v),Sl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,T,v),wl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,T,v)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Sl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),wl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(bl.calc(a),Sl.calc(a),wl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ph(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function Cp(i,e){let t=1-i;return t*t*e}function Pp(i,e){return 2*(1-i)*i*e}function Ip(i,e){return i*i*e}function As(i,e,t,n){return Cp(i,e)+Pp(i,t)+Ip(i,n)}function Lp(i,e){let t=1-i;return t*t*t*e}function Dp(i,e){let t=1-i;return 3*t*t*i*e}function Np(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function Ts(i,e,t,n,r){return Lp(i,e)+Dp(i,t)+Np(i,n)+Up(i,r)}var zs=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(Ts(e,r.x,s.x,o.x,c.x),Ts(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends wn{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(Ts(e,r.x,s.x,o.x,c.x),Ts(e,r.y,s.y,o.y,c.y),Ts(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends wn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends wn{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(As(e,r.x,s.x,o.x),As(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends wn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(As(e,r.x,s.x,o.x),As(e,r.y,s.y,o.y),As(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Ph(c,a.x,l.x,u.x,f.x),Ph(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Ln,CubicBezierCurve:zs,CubicBezierCurve3:_a,EllipseCurve:qr,LineCurve:Gs,LineCurve3:ya,QuadraticBezierCurve:ks,QuadraticBezierCurve3:Vs,SplineCurve:Hs}),ba=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ma[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ws=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ks(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new zs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new qr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class extends Ws{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ws().fromJSON(r))}return this}};function Fp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Rf(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=kp(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let p=i[h],x=i[h+1];p<c&&(c=p),x<a&&(a=x),p>u&&(u=p),x>f&&(f=x)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return qs(s,o,t,c,a,l,0),o}function Rf(i,e,t,n,r){let s;if(r===Qp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ih(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ih(o/n|0,i[o],i[o+1],s);return s&&Yr(s,s.next)&&(Ys(s),s=s.next),s}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Xp(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Op(i,n,r,s):Bp(i)){e.push(a.i,i.i,l.i),Ys(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=zp(ir(i),e),qs(i,e,t,n,r,s,2)):o===2&&Gp(i,e,t,n,r,s):qs(ir(i),e,t,n,r,s,1);break}}}function Bp(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),p=Math.max(c,a,l),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=p&&ws(r,c,s,a,o,l,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Op(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Gt(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(c,a,l),x=Math.min(u,f,h),T=Math.max(c,a,l),v=Math.max(u,f,h),d=Ll(p,x,e,t,n),M=Ll(T,v,e,t,n),P=i.prevZ,g=i.nextZ;for(;P&&P.z>=d&&g&&g.z<=M;){if(P.x>=p&&P.x<=T&&P.y>=x&&P.y<=v&&P!==r&&P!==o&&ws(c,u,a,f,l,h,P.x,P.y)&&Gt(P.prev,P,P.next)>=0||(P=P.prevZ,g.x>=p&&g.x<=T&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&ws(c,u,a,f,l,h,g.x,g.y)&&Gt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;P&&P.z>=d;){if(P.x>=p&&P.x<=T&&P.y>=x&&P.y<=v&&P!==r&&P!==o&&ws(c,u,a,f,l,h,P.x,P.y)&&Gt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;g&&g.z<=M;){if(g.x>=p&&g.x<=T&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&ws(c,u,a,f,l,h,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function zp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Yr(n,r)&&Pf(n,t,t.next,r)&&Xs(n,r)&&Xs(r,n)&&(e.push(n.i,t.i,r.i),Ys(t),Ys(t.next),t=i=r),t=t.next}while(t!==i);return ir(t)}function Gp(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&$p(o,c)){let a=If(o,c);o=ir(o,o.next),a=ir(a,a.next),qs(o,e,t,n,r,s,0),qs(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function kp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Rf(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(Zp(l))}r.sort(Vp);for(let s=0;s<r.length;s++)t=Hp(r[s],t);return t}function Vp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Hp(i,e){let t=Wp(i,e);if(!t)return e;let n=If(t,i);return ir(n,n.next),ir(t,t.next)}function Wp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Yr(i,t))return t;do{if(Yr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Cf(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Xs(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&qp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function qp(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Xp(i,e,t,n){let r=i;do r.z===0&&(r.z=Ll(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Yp(r)}function Yp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ll(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Cf(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function ws(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Cf(i,e,t,n,r,s,o,c)}function $p(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kp(i,e)&&(Xs(i,e)&&Xs(e,i)&&Jp(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Yr(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yr(i,e){return i.x===e.x&&i.y===e.y}function Pf(i,e,t,n){let r=Jo(Gt(i,e,t)),s=Jo(Gt(i,e,n)),o=Jo(Gt(t,n,i)),c=Jo(Gt(t,n,e));return!!(r!==s&&o!==c||r===0&&Ko(i,t,e)||s===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||c===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function Kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Jp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function If(i,e){let t=Dl(i.i,i.x,i.y),n=Dl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ih(i,e,t,n){let r=Dl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Nl=class{static triangulate(e,t,n=2){return Fp(e,t,n)}},tr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Lh(e),Dh(n,e);let o=e.length;t.forEach(Lh);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Dh(n,t[a]);let c=Nl.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Lh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Dh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zs=class i extends st{constructor(e=new Xr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:jp,P,g=!1,U,I,m,y;if(d){P=d.getSpacedPoints(u),g=!0,h=!1;let Q=d.isCatmullRomCurve3?d.closed:!1;U=d.computeFrenetFrames(u,Q),I=new oe,m=new oe,y=new oe}h||(v=0,p=0,x=0,T=0);let R=c.extractPoints(l),E=R.shape,k=R.holes;!tr.isClockWise(E)&&(E=E.reverse());for(let Q=0,se=k.length;Q<se;Q++){let te=k[Q];tr.isClockWise(te)&&(k[Q]=te.reverse())}function z(Q){let te=10000000000000001e-36,ee=Q[0];for(let le=1;le<=Q.length;le++){let de=le%Q.length,_=Q[de],O=_.x-ee.x,D=_.y-ee.y,ue=O*O+D*D,C=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(ee.x),Math.abs(ee.y)),fe=te*C*C;if(ue<=fe){Q.splice(de,1),le--;continue}ee=_}}z(E),k.forEach(z);let $=k.length,A=E;for(let Q=0;Q<$;Q++){let se=k[Q];E=E.concat(se)}function F(Q,se,te){return se||rt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(se,te)}let q=E.length;function G(Q,se,te){let ee,le,de,_=Q.x-se.x,O=Q.y-se.y,D=te.x-Q.x,ue=te.y-Q.y,C=_*_+O*O,fe=_*ue-O*D;if(Math.abs(fe)>Number.EPSILON){let ye=Math.sqrt(C),Me=Math.sqrt(D*D+ue*ue),xe=se.x-O/ye,De=se.y+_/ye,ge=te.x-ue/Me,Ce=te.y+D/Me,S=((ge-xe)*ue-(Ce-De)*D)/(_*ue-O*D);ee=xe+_*S-Q.x,le=De+O*S-Q.y;let b=ee*ee+le*le;if(b<=2)return new Pe(ee,le);de=Math.sqrt(b/2)}else{let ye=!1;_>Number.EPSILON?D>Number.EPSILON&&(ye=!0):_<-Number.EPSILON?D<-Number.EPSILON&&(ye=!0):Math.sign(O)===Math.sign(ue)&&(ye=!0),ye?(ee=-O,le=_,de=Math.sqrt(C)):(ee=_,le=O,de=Math.sqrt(C/2))}return new Pe(ee/de,le/de)}let K=[];for(let Q=0,se=A.length,te=se-1,ee=Q+1;Q<se;Q++,te++,ee++)te===se&&(te=0),ee===se&&(ee=0),K[Q]=G(A[Q],A[te],A[ee]);let j=[],Y,Z=K.concat();for(let Q=0,se=$;Q<se;Q++){let te=k[Q];Y=[];for(let ee=0,le=te.length,de=le-1,_=ee+1;ee<le;ee++,de++,_++)de===le&&(de=0),_===le&&(_=0),Y[ee]=G(te[ee],te[de],te[_]);j.push(Y),Z=Z.concat(Y)}let ie;if(v===0)ie=tr.triangulateShape(A,k);else{let Q=[],se=[];for(let te=0;te<v;te++){let ee=te/v,le=p*Math.cos(ee*Math.PI/2),de=x*Math.sin(ee*Math.PI/2)+T;for(let _=0,O=A.length;_<O;_++){let D=F(A[_],K[_],de);w(D.x,D.y,-le),ee===0&&Q.push(D)}for(let _=0,O=$;_<O;_++){let D=k[_];Y=j[_];let ue=[];for(let C=0,fe=D.length;C<fe;C++){let ye=F(D[C],Y[C],de);w(ye.x,ye.y,-le),ee===0&&ue.push(ye)}ee===0&&se.push(ue)}}ie=tr.triangulateShape(Q,se)}let B=ie.length,J=x+T;for(let Q=0;Q<q;Q++){let se=h?F(E[Q],Z[Q],J):E[Q];g?(m.copy(U.normals[0]).multiplyScalar(se.x),I.copy(U.binormals[0]).multiplyScalar(se.y),y.copy(P[0]).add(m).add(I),w(y.x,y.y,y.z)):w(se.x,se.y,0)}for(let Q=1;Q<=u;Q++)for(let se=0;se<q;se++){let te=h?F(E[se],Z[se],J):E[se];g?(m.copy(U.normals[Q]).multiplyScalar(te.x),I.copy(U.binormals[Q]).multiplyScalar(te.y),y.copy(P[Q]).add(m).add(I),w(y.x,y.y,y.z)):w(te.x,te.y,f/u*Q)}for(let Q=v-1;Q>=0;Q--){let se=Q/v,te=p*Math.cos(se*Math.PI/2),ee=x*Math.sin(se*Math.PI/2)+T;for(let le=0,de=A.length;le<de;le++){let _=F(A[le],K[le],ee);w(_.x,_.y,f+te)}for(let le=0,de=k.length;le<de;le++){let _=k[le];Y=j[le];for(let O=0,D=_.length;O<D;O++){let ue=F(_[O],Y[O],ee);g?w(ue.x,ue.y+P[u-1].y,P[u-1].x+te):w(ue.x,ue.y,f+te)}}}ne(),he();function ne(){let Q=r.length/3;if(h){let se=0,te=q*se;for(let ee=0;ee<B;ee++){let le=ie[ee];H(le[2]+te,le[1]+te,le[0]+te)}se=u+v*2,te=q*se;for(let ee=0;ee<B;ee++){let le=ie[ee];H(le[0]+te,le[1]+te,le[2]+te)}}else{for(let se=0;se<B;se++){let te=ie[se];H(te[2],te[1],te[0])}for(let se=0;se<B;se++){let te=ie[se];H(te[0]+q*u,te[1]+q*u,te[2]+q*u)}}n.addGroup(Q,r.length/3-Q,0)}function he(){let Q=r.length/3,se=0;V(A,se),se+=A.length;for(let te=0,ee=k.length;te<ee;te++){let le=k[te];V(le,se),se+=le.length}n.addGroup(Q,r.length/3-Q,1)}function V(Q,se){let te=Q.length;for(;--te>=0;){let ee=te,le=te-1;le<0&&(le=Q.length-1);for(let de=0,_=u+v*2;de<_;de++){let O=q*de,D=q*(de+1),ue=se+ee+O,C=se+le+O,fe=se+le+D,ye=se+ee+D;N(ue,C,fe,ye)}}}function w(Q,se,te){a.push(Q),a.push(se),a.push(te)}function H(Q,se,te){W(Q),W(se),W(te);let ee=r.length/3,le=M.generateTopUV(n,r,ee-3,ee-2,ee-1);ce(le[0]),ce(le[1]),ce(le[2])}function N(Q,se,te,ee){W(Q),W(se),W(ee),W(se),W(te),W(ee);let le=r.length/3,de=M.generateSideWallUV(n,r,le-6,le-3,le-2,le-1);ce(de[0]),ce(de[1]),ce(de[3]),ce(de[1]),ce(de[2]),ce(de[3])}function W(Q){r.push(a[Q*3+0]),r.push(a[Q*3+1]),r.push(a[Q*3+2])}function ce(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return em(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ma[r.type]().fromJSON(r)),new i(n,e.options)}},jp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],p=e[r*3+1],x=e[r*3+2],T=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-x),new Pe(T,1-d)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(p,1-x),new Pe(v,1-d)]}};function em(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wn=class i extends xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qn=class i extends st{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new oe,h=new Pe,p=new oe,x=new oe,T=new oe,v=0,d=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:v=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-v,p.z=d*0,T.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case e.length-1:T.normalize(),a.push(T.x,T.y,T.z);break;default:v=e[M+1].x-e[M].x,d=e[M+1].y-e[M].y,p.x=d*1,p.y=-v,p.z=d*0,x.copy(p),p.x+=T.x,p.y+=T.y,p.z+=T.z,p.normalize(),a.push(p.x,p.y,p.z),T.copy(x)}for(let M=0;M<=t;M++){let P=n+M*u*r,g=Math.sin(P),U=Math.cos(P);for(let I=0;I<=e.length-1;I++){f.x=e[I].x*g,f.y=e[I].y,f.z=e[I].x*U,o.push(f.x,f.y,f.z),h.x=M/t,h.y=I/(e.length-1),c.push(h.x,h.y);let m=a[3*I+0]*g,y=a[3*I+1],R=a[3*I+0]*U;l.push(m,y,R)}}for(let M=0;M<t;M++)for(let P=0;P<e.length-1;P++){let g=P+M*e.length,U=g,I=g+e.length,m=g+e.length+1,y=g+1;s.push(U,I,y),s.push(m,y,I)}this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(c,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,p=[],x=[],T=[],v=[];for(let d=0;d<u;d++){let M=d*h-o;for(let P=0;P<l;P++){let g=P*f-s;x.push(g,-M,0),T.push(0,0,1),v.push(P/c),v.push(1-d/a)}}for(let d=0;d<a;d++)for(let M=0;M<c;M++){let P=M+l*d,g=M+l*(d+1),U=M+1+l*(d+1),I=M+1+l*d;p.push(P,g,I),p.push(g,U,I)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(T,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new oe,h=new oe,p=[],x=[],T=[],v=[];for(let d=0;d<=n;d++){let M=[],P=d/n,g=o+P*c,U=e*Math.cos(g),I=Math.sqrt(e*e-U*U),m=0;d===0&&o===0?m=.5/t:d===n&&a===Math.PI&&(m=-.5/t);for(let y=0;y<=t;y++){let R=y/t,E=r+R*s;f.x=-I*Math.cos(E),f.y=U,f.z=I*Math.sin(E),x.push(f.x,f.y,f.z),h.copy(f).normalize(),T.push(h.x,h.y,h.z),v.push(R+m,1-P),M.push(l++)}u.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let P=u[d][M+1],g=u[d][M],U=u[d+1][M],I=u[d+1][M+1];(d!==0||o>0)&&p.push(P,g,I),(d!==n-1||a<Math.PI)&&p.push(g,U,I)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(T,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bi=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],u=[],f=[],h=new oe,p=new oe,x=new oe;for(let T=0;T<=n;T++){let v=o+T/n*c;for(let d=0;d<=r;d++){let M=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(M),p.y=(e+t*Math.cos(v))*Math.sin(M),p.z=t*Math.sin(v),l.push(p.x,p.y,p.z),h.x=e*Math.cos(M),h.y=e*Math.sin(M),x.subVectors(p,h).normalize(),u.push(x.x,x.y,x.z),f.push(d/r),f.push(T/n)}}for(let T=1;T<=n;T++)for(let v=1;v<=r;v++){let d=(r+1)*T+v-1,M=(r+1)*(T-1)+v-1,P=(r+1)*(T-1)+v,g=(r+1)*T+v;a.push(d,M,g),a.push(M,P,g)}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vi=class i extends st{constructor(e=new Vs(new oe(-1,-1,0),new oe(-1,1,0),new oe(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new oe,a=new oe,l=new Pe,u=new oe,f=[],h=[],p=[],x=[];T(),this.setIndex(x),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function T(){for(let P=0;P<t;P++)v(P);v(s===!1?t:0),M(),d()}function v(P){u=e.getPointAt(P/t,u);let g=o.normals[P],U=o.binormals[P];for(let I=0;I<=r;I++){let m=I/r*Math.PI*2,y=Math.sin(m),R=-Math.cos(m);a.x=R*g.x+y*U.x,a.y=R*g.y+y*U.y,a.z=R*g.z+y*U.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function d(){for(let P=1;P<=t;P++)for(let g=1;g<=r;g++){let U=(r+1)*(P-1)+(g-1),I=(r+1)*P+(g-1),m=(r+1)*P+g,y=(r+1)*(P-1)+g;x.push(U,I,y),x.push(I,m,y)}}function M(){for(let P=0;P<=t;P++)for(let g=0;g<=r;g++)l.x=P/t,l.y=g/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Nh(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Nh(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let r in n)e[r]=n[r]}return e}function Nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Lf={clone:lr,merge:dn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new oe().fromArray(r.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sa=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Et=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lt=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Cl:s=e,c=2*t-n;break;case Pl:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Cl:o=e,a=2*n-t;break;case Pl:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),T=x*x,v=T*x,d=-h*v+2*h*T-h*x,M=(1+h)*v+(-1.5-2*h)*T+(-.5+h)*x+1,P=(-1-p)*v+(1.5+p)*T+.5*x,g=p*v-p*T;for(let U=0;U!==c;++U)s[U]=d*o[u+U]+M*o[l+U]+P*o[a+U]+g*o[f+U];return s}},Ea=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},Ra=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ca=class extends Oi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(r-t),T=1-x;for(let v=0;v!==c;++v)s[v]=o[l+v]*T+o[a+v]*x;return s}let h=c*2,p=e-1;for(let x=0;x!==c;++x){let T=o[l+x],v=o[a+x],d=p*h+x*2,M=f[d],P=f[d+1],g=e*h+x*2,U=u[g],I=u[g+1],m=sm(n,t,M,U,r);s[x]=Df(m,T,P,I,v)}return s}};function Df(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function rm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function sm(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Df(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=rm(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var An=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Qo(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break;case El:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qo(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qo(this.settings)&&(Fh(this.settings.inTangents,e),Fh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){rt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){rt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&rp(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let T=t[f+x];if(T!==t[h+x]||T!==t[p+x]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Qo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=fa;var zi=class extends An{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Es;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="color";var Ia=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName="number";var La=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)wt.slerpFlat(s,0,o,l-c,o,l,a);return s}},$s=class extends An{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends An{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Es;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="vector";var ra={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Bh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Bh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Bh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Na=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new Na,Zr=class{constructor(e){this.manager=e!==void 0?e:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Ua=class extends Zr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ra.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Rr.get(o);f===void 0&&(f=[],Rr.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Nr("img");function a(){u(),t&&t(this);let f=Rr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Rr.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),ra.remove(`image:${e}`);let h=Rr.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}Rr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ra.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Vt=class extends Zr{constructor(e){super(e)}load(e,t,n,r){let s=new hn,o=new Ua(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Fa=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Al=new je,Oh=new oe,zh=new oe,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Oh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Oh),zh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new oe,ea=new wt,Kn=new oe,Ks=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jo,ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Kn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ui=new oe,Gh=new Pe,kh=new Pe,gn=class extends Ks{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Gh,kh),t.subVectors(kh,Gh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends Ks{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends Ba{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Pr=1,$r=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let s=new gn(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let o=new gn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let c=new gn(Cr,Pr,e,t);c.layers=this.layers,this.add(c);let a=new gn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Cr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Oa=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",om=new RegExp("["+hu+"]","g"),fu="[^"+hu+"]",am="[^"+hu.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",fu),lm=/(WCOD+)?/.source.replace("WCOD",am),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),fm=new RegExp("^"+cm+lm+um+hm+"$"),dm=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Fl=class{constructor(e,t,n){let r=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(om,"")}static parseTrackName(e){let t=fm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);dm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(t.objectIndex)||ta.includes(r)||ta.includes(s)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Fl;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Bl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var di=pm();function pm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function mm(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),di.floatView[0]=i;let e=di.uint32View[0],t=e>>23&511;return di.baseTable[t]+((e&8388607)>>di.shiftTable[t])}function gm(i){let e=i>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[e]+(i&1023)]+di.exponentTable[e],di.floatView[0]}var ki=class{static toHalfFloat(e){return mm(e)}static fromHalfFloat(e){return gm(e)}};function du(i,e,t,n){let r=xm(n);switch(t){case tu:return i*e;case jr:return i*e/r.components*r.byteLength;case Wa:return i*e/r.components*r.byteLength;case Wi:return i*e*2/r.components*r.byteLength;case qa:return i*e*2/r.components*r.byteLength;case nu:return i*e*3/r.components*r.byteLength;case yn:return i*e*4/r.components*r.byteLength;case Xa:return i*e*4/r.components*r.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case $a:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case Qa:case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case so:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case vc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oo:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xm(i){switch(i){case sn:case Jl:return{byteLength:1,components:1};case Qr:case Ql:case Tn:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case Xn:case ka:case fn:return{byteLength:4,components:1};case jl:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function nd(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Am(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),a.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let p=0;for(let x=1;x<h.length;x++){let T=h[p],v=h[x];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++p,h[p]=v)}h.length=p+1;for(let x=0,T=h.length;x<T;x++){let v=h[x];i.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var Tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Im=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Om=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,zm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Gm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t0="gl_FragColor = linearToOutputTexel( gl_FragColor );",n0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,i0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,a0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,c0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,l0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,h0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,f0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,d0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,p0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,g0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,x0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,y0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,b0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,S0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,w0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,T0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,E0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,L0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,D0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,U0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,z0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,G0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,W0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Z0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,K0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Q0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,tg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,dg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_g=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Dg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ng=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,zg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Wg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Xg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Kg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,t1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:Tm,alphahash_pars_fragment:Em,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Bm,bsdfs:Om,iridescence_fragment:zm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Wm,color_fragment:qm,color_pars_fragment:Xm,color_pars_vertex:Ym,color_vertex:Zm,common:$m,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:Qm,emissivemap_fragment:jm,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:r0,envmap_pars_fragment:s0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:a0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:u0,fog_pars_fragment:h0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:v0,lights_toon_pars_fragment:_0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:A0,lights_fragment_end:T0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:I0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:B0,morphinstance_vertex:O0,morphcolor_vertex:z0,morphnormal_vertex:G0,morphtarget_pars_vertex:k0,morphtarget_vertex:V0,normal_fragment_begin:H0,normal_fragment_maps:W0,normal_pars_fragment:q0,normal_pars_vertex:X0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:Q0,opaque_fragment:j0,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:rg,roughnessmap_fragment:sg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:cg,shadowmap_vertex:lg,shadowmask_pars_fragment:ug,skinbase_vertex:hg,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Ag,background_frag:Tg,backgroundCube_vert:Eg,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Bg,linedashed_frag:Og,meshbasic_vert:zg,meshbasic_frag:Gg,meshlambert_vert:kg,meshlambert_frag:Vg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:qg,meshnormal_frag:Xg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:$g,meshphysical_frag:Kg,meshtoon_vert:Jg,meshtoon_frag:Qg,points_vert:jg,points_frag:e1,shadow_vert:t1,shadow_frag:n1,sprite_vert:i1,sprite_frag:r1},uo=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Mt(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:_i});s.uniforms.tEquirect.value=t;let o=new Oe(r,s),c=t.minFilter;return t.minFilter===bi&&(t.minFilter=Wt),new $r(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Oe(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(i,e,t){return new uo(i,{minFilter:bi,generateMipmaps:e,type:Tn,colorSpace:Rs,depthBuffer:t})}function ts(i,e,t){return new rn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Kt,blending:_i,depthTest:!1,depthWrite:!1})}function Uf(i){return ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Ff(i){return ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var s1=256,Bf=256,o1=512,gu=class{constructor(e){this._cubeMapGenerator=new Tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Sc(6/s),16),s1),c=Math.min(2*o,Bf),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ec(o,!1,!1),n.texture.minFilter=Wt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a1());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Mi||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Sc(r),Bf),o1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function a1(){return ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var qe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ri={basic:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:dn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:dn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:dn([qe.points,qe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:dn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:dn([qe.common,qe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:dn([qe.sprite,qe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:dn([qe.common,qe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:dn([qe.lights,qe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var wc={r:0,b:0,g:0},c1=new je,id=new at;id.set(-1,0,0,0,1,0,0,0,1);function l1(i,e,t,n,r,s){let o=new Xe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,p=new WeakMap,x=null;function T(U){let I=U.isScene===!0?U.background:null;if(I&&I.isTexture){let m=I.mapping;(m===Mi||m===Hi||m===js||m===eo)&&U.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=v(U):I=e.get(I)}return I}function v(U){let I=U.background,m=p.get(U);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(U,m));let y=U.backgroundBlurriness;if(m.texture!==I||m.version!==I.pmremVersion||m.blurriness!==y){let R=I.image;if(!(R&&(I.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;x===null&&(x=new gu(i)),m.renderTarget=x.fromTexture(I,y,m.renderTarget),m.texture!==I&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),I.addEventListener("dispose",m.onTextureDispose),m.texture=I),m.version=I.pmremVersion,m.blurriness=y}return m.renderTarget.texture}function d(U){let I=!1,m=T(U);m===null?P(o,c):m&&m.isColor&&(P(m,1),I=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(U,I){let m=T(I);m&&m.isCubeTexture?(l===void 0&&(l=new Oe(new Mt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:lr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,R,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(I.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(id),l.material.toneMapped=xt.getTransfer(m.colorSpace)!==Rt,(u!==m||f!==m.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new Oe(new vt(2,2),new rn({name:"BackgroundMaterial",uniforms:lr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,a.material.toneMapped=xt.getTransfer(m.colorSpace)!==Rt,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||f!==m.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),a.layers.enableAll(),U.unshift(a,a.geometry,a.material,0,0,null))}function P(U,I){U.getRGB(wc,uu(i)),t.buffers.color.setClear(wc.r,wc.g,wc.b,I,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(U,I=1){o.set(U),c=I,P(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,P(o,c)},render:d,addToRenderList:M,dispose:g}}function u1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(k,L,z,$,A){let F=!1,q=f(k,$,z,L);s!==q&&(s=q,l(s.object)),F=p(k,$,z,A),F&&x(k,$,z,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,g(k,L,z,$),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function a(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function f(k,L,z,$){let A=$.wireframe===!0,F=n[L.id];F===void 0&&(F={},n[L.id]=F);let q=k.isInstancedMesh===!0?k.id:0,G=F[q];G===void 0&&(G={},F[q]=G);let K=G[z.id];K===void 0&&(K={},G[z.id]=K);let j=K[A];return j===void 0&&(j=h(a()),K[A]=j),j}function h(k){let L=[],z=[],$=[];for(let A=0;A<t;A++)L[A]=0,z[A]=0,$[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:$,object:k,attributes:{},index:null}}function p(k,L,z,$){let A=s.attributes,F=L.attributes,q=0,G=z.getAttributes();for(let K in G)if(G[K].location>=0){let Y=A[K],Z=F[K];if(Z===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(Z=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(Z=k.instanceColor)),Y===void 0||Y.attribute!==Z||Z&&Y.data!==Z.data)return!0;q++}return s.attributesNum!==q||s.index!==$}function x(k,L,z,$){let A={},F=L.attributes,q=0,G=z.getAttributes();for(let K in G)if(G[K].location>=0){let Y=F[K];Y===void 0&&(K==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),K==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor));let Z={};Z.attribute=Y,Y&&Y.data&&(Z.data=Y.data),A[K]=Z,q++}s.attributes=A,s.attributesNum=q,s.index=$}function T(){let k=s.newAttributes;for(let L=0,z=k.length;L<z;L++)k[L]=0}function v(k){d(k,0)}function d(k,L){let z=s.newAttributes,$=s.enabledAttributes,A=s.attributeDivisors;z[k]=1,$[k]===0&&(i.enableVertexAttribArray(k),$[k]=1),A[k]!==L&&(i.vertexAttribDivisor(k,L),A[k]=L)}function M(){let k=s.newAttributes,L=s.enabledAttributes;for(let z=0,$=L.length;z<$;z++)L[z]!==k[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function P(k,L,z,$,A,F,q){q===!0?i.vertexAttribIPointer(k,L,z,A,F):i.vertexAttribPointer(k,L,z,$,A,F)}function g(k,L,z,$){T();let A=$.attributes,F=z.getAttributes(),q=L.defaultAttributeValues;for(let G in F){let K=F[G];if(K.location>=0){let j=A[G];if(j===void 0&&(G==="instanceMatrix"&&k.instanceMatrix&&(j=k.instanceMatrix),G==="instanceColor"&&k.instanceColor&&(j=k.instanceColor)),j!==void 0){let Y=j.normalized,Z=j.itemSize,ie=e.get(j);if(ie===void 0)continue;let B=ie.buffer,J=ie.type,ne=ie.bytesPerElement,he=J===i.INT||J===i.UNSIGNED_INT||j.gpuType===ka;if(j.isInterleavedBufferAttribute){let V=j.data,w=V.isInterleavedBuffer===!0?V.stride:V.itemSize,H=j.offset;if(V.isInstancedInterleavedBuffer||V.isInstancedBufferAttribute){for(let N=0;N<K.locationSize;N++)d(K.location+N,V.meshPerAttribute);k.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let N=0;N<K.locationSize;N++)v(K.location+N);i.bindBuffer(i.ARRAY_BUFFER,B);for(let N=0;N<K.locationSize;N++)P(K.location+N,Z/K.locationSize,J,Y,w*ne,(H+Z/K.locationSize*N)*ne,he)}else{if(j.isInstancedBufferAttribute){for(let V=0;V<K.locationSize;V++)d(K.location+V,j.meshPerAttribute);k.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let V=0;V<K.locationSize;V++)v(K.location+V);i.bindBuffer(i.ARRAY_BUFFER,B);for(let V=0;V<K.locationSize;V++)P(K.location+V,Z/K.locationSize,J,Y,Z*ne,Z/K.locationSize*V*ne,he)}}else if(q!==void 0){let Y=q[G];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(K.location,Y);break;case 3:i.vertexAttrib3fv(K.location,Y);break;case 4:i.vertexAttrib4fv(K.location,Y);break;default:i.vertexAttrib1fv(K.location,Y)}}}}M()}function U(){R();for(let k in n){let L=n[k];for(let z in L){let $=L[z];for(let A in $){let F=$[A];for(let q in F)u(F[q].object),delete F[q];delete $[A]}}delete n[k]}}function I(k){if(n[k.id]===void 0)return;let L=n[k.id];for(let z in L){let $=L[z];for(let A in $){let F=$[A];for(let q in F)u(F[q].object),delete F[q];delete $[A]}}delete n[k.id]}function m(k){for(let L in n){let z=n[L];for(let $ in z){let A=z[$];if(A[k.id]===void 0)continue;let F=A[k.id];for(let q in F)u(F[q].object),delete F[q];delete A[k.id]}}}function y(k){for(let L in n){let z=n[L],$=k.isInstancedMesh===!0?k.id:0,A=z[$];if(A!==void 0){for(let F in A){let q=A[F];for(let G in q)u(q[G].object),delete q[G];delete A[F]}delete z[$],Object.keys(z).length===0&&delete n[L]}}}function R(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:R,resetDefaultState:E,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:y,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:v,disableUnusedAttributes:M}}function h1(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function f1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==yn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let y=m===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==sn&&m!==fn&&!y&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(nt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:M,maxVaryings:P,maxFragmentUniforms:g,maxSamples:U,samples:I}}function d1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new kn,c=new at,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,T=f.clipIntersection,v=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||s&&!v)s?u(null):l();else{let M=s?0:n,P=M*4,g=d.clippingState||null;a.value=g,g=u(x,h,P,p);for(let U=0;U!==P;++U)g[U]=t[U];d.clippingState=g,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=M}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,x){let T=f!==null?f.length:0,v=null;if(T!==0){if(v=a.value,x!==!0||v===null){let d=p+T*4,M=h.matrixWorldInverse;c.getNormalMatrix(M),(v===null||v.length<d)&&(v=new Float32Array(d));for(let P=0,g=p;P!==T;++P,g+=4)o.copy(f[P]).applyMatrix4(M,c),o.normal.toArray(v,g),v[g+3]=o.constant}a.value=v,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}var Of=256,p1=3,m1=20,rd=256,sd=16,g1=3,x1=new oe,v1=new Xe,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=x1}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,p=a.autoClearDepth,x=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(v1));let v=new $r(n,r,u);return v.position.copy(c),v.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=p,a.autoClearStencil=x,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Of,Sc(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Hi?this._setSize(e.image.length===0?Of:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ec(e,!1,!1),n=Math.log2(e)-p1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_1(),this._integrationMaterial=y1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/sd);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-g1)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(rd*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function _1(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function y1(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function M1(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${m1}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function b1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===js||p===eo)if(e.has(h)){let x=e.get(h).texture;return c(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let T=new uo(x.height);return T.fromEquirectangularTexture(i,h),e.set(h,T),h.addEventListener("dispose",l),c(T.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,x=p===js||p===eo,T=p===Mi||p===Hi;if(x||T){let v=t.get(h),d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new ur(i)),v=x?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let M=h.image;return x&&M&&M.height>0||T&&M&&a(M)?(n===null&&(n=new ur(i)),v=x?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function c(h,p){return p===js?h.mapping=Mi:p===eo&&(h.mapping=Hi),h}function a(h){let p=0,x=6;for(let T=0;T<x;T++)h[T]!==void 0&&p++;return p===x}function l(h){let p=h.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function S1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Jn("WebGLRenderer: "+n+" extension not supported."),r}}}function w1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function c(x){a(x.target)}function a(x){x.index!==null&&e.remove(x.index);for(let v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",c),delete r[x.id],o.unregister(x);let T=s.get(x);T&&(e.remove(T),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,T){return r[T.id]!==void 0||(T.addEventListener("dispose",c),r[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function u(x){let T=x.attributes;for(let v in T)e.update(T[v],i.ARRAY_BUFFER)}function f(x){let T=x.index,v=x.attributes.position,d=0;if(v===void 0)return;let M=T!==null?T.count:v.count-1,P=v.count>=65535?Gr:zr,g=new P(Math.ceil(M/3)*6,1),U=g.array;if(T!==null){let m=T.array;d=T.version;for(let y=0,R=0;y<M;y+=3){let E=m[y+0],k=m[y+1],L=m[y+2];U[R++]=E,U[R++]=k,U[R++]=k,U[R++]=L,U[R++]=L,U[R++]=E}}else{d=v.version;for(let m=0,y=0;m<M;m+=3){let R=m+0,E=m+1,k=m+2;U[y++]=R,U[y++]=E,U[y++]=E,U[y++]=k,U[y++]=k,U[y++]=R}}g.version=d;let I=s.get(x);I&&e.remove(I),s.set(x,g)}function h(x){let T=s.get(x);if(T){let v=x.index;v!==null&&T.version<v.version&&f(x)}else f(x);return s.get(x)}function p(){for(let x in r){let T=r[x].deref();T!==void 0&&a(T)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function A1(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,p);let T=0;for(let v=0;v<p;v++)T+=h[v];t.update(T,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function T1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function E1(i,e,t){let n=new WeakMap,r=new yt;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let R=function(){m.dispose(),n.delete(c),c.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],d=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],P=0;p===!0&&(P=1),x===!0&&(P=2),T===!0&&(P=3);let g=c.attributes.position.count*P,U=1;g>e.maxTextureSize&&(U=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let I=new Float32Array(g*U*4*f),m=new nr(I,g,U,f);m.type=fn,m.needsUpdate=!0;let y=P*4;for(let E=0;E<f;E++){let k=v[E],L=d[E],z=M[E],$=g*U*4*E;for(let A=0;A<k.count;A++){let F=A*y;p===!0&&(r.fromBufferAttribute(k,A),I[$+F+0]=r.x,I[$+F+1]=r.y,I[$+F+2]=r.z,I[$+F+3]=0),x===!0&&(r.fromBufferAttribute(L,A),I[$+F+4]=r.x,I[$+F+5]=r.y,I[$+F+6]=r.z,I[$+F+7]=0),T===!0&&(r.fromBufferAttribute(z,A),I[$+F+8]=r.x,I[$+F+9]=r.y,I[$+F+10]=r.z,I[$+F+11]=z.itemSize===4?r.w:1)}}h={count:f,texture:m,size:new Pe(g,U)},n.set(c,h),c.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let T=0;T<l.length;T++)p+=l[T];let x=c.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function R1(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var C1={[Hl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Qs]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function P1(i,e,t,n,r,s){let o=new xn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new st;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let f=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(u,f),p=new rr(-1,1,1,-1,0,1),x=null,T=null,v=!1,d,M=null,P=[],g=!1,U=performance.now();this.setSize=function(I,m){o.setSize(I,m),c!==null&&c.setSize(I,m),a!==null&&a.setSize(I,m);for(let y=0;y<P.length;y++){let R=P[y];R.setSize&&R.setSize(I,m)}},this.setEffects=function(I){P=I,g=P.length>0&&P[0].isRenderPass===!0;let m=o.width,y=o.height;P.length>0&&c===null&&(c=new xn(m,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),a=new xn(m,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&P.some(E=>E.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new xi(m,y),s===!0&&(l.format=ni,l.type=ar)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let E=0;E<P.length;E++){let k=P[E];k.setSize&&k.setSize(m,y),R&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(I,m){if(v||I.toneMapping===ti&&P.length===0)return!1;if(M=m,m!==null){let y=m.width,R=m.height;(o.width!==y||o.height!==R)&&this.setSize(y,R)}return g===!1&&I.setRenderTarget(o),d=I.toneMapping,I.toneMapping=ti,!0},this.hasRenderPass=function(){return g},this.end=function(I){I.toneMapping=d,v=!0;let m=performance.now(),y=(m-U)/1e3;U=m;let R=o,E=c;for(let k=0;k<P.length;k++){let L=P[k];L.enabled!==!1&&(L.render(I,E,R,y),L.needsSwap!==!1&&(R=E,E=E===c?a:c))}if(x!==I.outputColorSpace||T!==I.toneMapping){x=I.outputColorSpace,T=I.toneMapping,f.defines={},xt.getTransfer(x)===Rt&&(f.defines.SRGB_TRANSFER="");let k=C1[T];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,I.setRenderTarget(M),I.render(h,p),M=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var od=new hn,ad=new xi(1,1),cd=new Bs(1),ld=new nr,ud=new Br,hd=new Fs,zf=[],Gf=[],kf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=zf[r];if(s===void 0&&(s=new Float32Array(r),zf[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=Gf[e];t===void 0&&(t=new Int32Array(e),Gf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),en(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),en(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;kf.set(n),i.uniformMatrix4fv(this.addr,!1,kf),en(t,n)}}function O1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Pc(i){return i.version===0&&(i.compareFunction=su,i.needsUpdate=!0),i}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Pc(ad):s=od,t.setTexture2D(e||s,r)}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ud,r)}function Z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Pc(cd):s=hd,t.setTextureCube(e||s,r)}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ld,r)}function K1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return O1;case 35667:case 35671:return z1;case 35668:case 35672:return G1;case 35669:case 35673:return k1;case 5125:return V1;case 36294:return H1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return $1}}function J1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function j1(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function ex(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function tx(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nx(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ix(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rx(i,e){i.uniform1iv(this.addr,e)}function sx(i,e){i.uniform2iv(this.addr,e)}function ox(i,e){i.uniform3iv(this.addr,e)}function ax(i,e){i.uniform4iv(this.addr,e)}function cx(i,e){i.uniform1uiv(this.addr,e)}function lx(i,e){i.uniform2uiv(this.addr,e)}function ux(i,e){i.uniform3uiv(this.addr,e)}function hx(i,e){i.uniform4uiv(this.addr,e)}function fx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pc(ad):o=od;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function dx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ud,s[o])}function px(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pc(cd):o=hd;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function mx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ld,s[o])}function gx(i){switch(i){case 5126:return J1;case 35664:return Q1;case 35665:return j1;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return ux;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Wf(i,e){i.seq.push(e),i.map[e.id]=e}function xx(i,e,t){let n=i.name,r=n.length;for(pu.lastIndex=0;;){let s=pu.exec(n),o=pu.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Wf(t,l===void 0?new xu(c,i,e):new vu(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new _u(c),Wf(t,f)),t=f}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);xx(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function qf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vx=37297,_x=0;function yx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var Xf=new at;function Mx(i){xt._getMatrix(Xf,xt.workingColorSpace,i);let e=`mat3( ${Xf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Cs:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Yf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+yx(i.getShaderSource(e),c)}else return s}function bx(i,e){let t=Mx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sx={[Hl]:"Linear",[Wl]:"Reinhard",[ql]:"Cineon",[Xl]:"ACESFilmic",[Qs]:"AgX",[Zl]:"Neutral",[Yl]:"Custom"};function wx(i,e){let t=Sx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new oe;function Ax(){xt.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function lo(i){return i!==""}function Zf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $f(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(Cx,Px)}function Px(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yu(t)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(Ix,Lx)}function Lx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Dx={[sr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Nx(i){return Dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ux={[Hi]:"ENVMAP_MODE_REFRACTION"};function Fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[za]:"ENVMAP_BLENDING_MULTIPLY",[uf]:"ENVMAP_BLENDING_MIX",[hf]:"ENVMAP_BLENDING_ADD"};function Ox(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[i.combine]||"ENVMAP_BLENDING_NONE"}function zx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=Nx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fx(t),f=Ox(t),h=Tx(t),p=Ex(s),x=r.createProgram(),T,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),v.length>0&&(v+=`
`)):(T=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),v=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?lt.tonemapping_pars_fragment:"",t.toneMapping!==ti?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,bx("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),o=yu(o),o=Zf(o,t),o=$f(o,t),c=yu(c),c=Zf(c,t),c=$f(c,t),o=Kf(o),c=Kf(c),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let M=d+T+o,P=d+v+c,g=qf(r,r.VERTEX_SHADER,M),U=qf(r,r.FRAGMENT_SHADER,P);r.attachShader(x,g),r.attachShader(x,U),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(E){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(x)||"",L=r.getShaderInfoLog(g)||"",z=r.getShaderInfoLog(U)||"",$=k.trim(),A=L.trim(),F=z.trim(),q=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,g,U);else{let K=Yf(r,g,"vertex"),j=Yf(r,U,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+$+`
`+K+`
`+j)}else $!==""?nt("WebGLProgram: Program Info Log:",$):(A===""||F==="")&&(G=!1);G&&(E.diagnostics={runnable:q,programLog:$,vertexShader:{log:A,prefix:T},fragmentShader:{log:F,prefix:v}})}r.deleteShader(g),r.deleteShader(U),m=new es(r,x),y=Rx(r,x)}let m;this.getUniforms=function(){return m===void 0&&I(this),m};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(x,vx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_x++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=g,this.fragmentShader=U,this}var Gx=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=Gx++,this.code=e,this.usedTimes=0}};function kx(i){return i===Wi||i===so||i===oo}function Vx(i,e,t,n,r,s){let o=new Ps,c=new Mu,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return a.add(m),m===0?"uv":`uv${m}`}function x(m,y,R,E,k,L){let z=E.fog,$=k.geometry,A=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,F=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,q=e.get(m.envMap||A,F),G=h[m.type],K=n.precision;m.precision!==null&&(K=n.getMaxPrecision(m.precision),K!==m.precision&&nt("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let j=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Y=j!==void 0?j.length:0,Z=0;$.morphAttributes.position!==void 0&&(Z=1),$.morphAttributes.normal!==void 0&&(Z=2),$.morphAttributes.color!==void 0&&(Z=3);let ie,B,J,ne;if(G){let Be=ri[G];ie=Be.vertexShader,B=Be.fragmentShader}else{ie=m.vertexShader,B=m.fragmentShader;let Be=c.getVertexShaderStage(m),it=c.getFragmentShaderStage(m);c.update(m,Be,it),J=Be.id,ne=it.id}let he=i.getRenderTarget(),V=i.state.buffers.depth.getReversed(),w=k.isInstancedMesh===!0,H=k.isBatchedMesh===!0,N=!!m.map,W=!!m.matcap,ce=!!q,Q=ce&&q.isPMREMTexture===!0,se=!!m.aoMap,te=!!m.lightMap,ee=!!m.bumpMap&&m.wireframe===!1,le=!!m.normalMap,de=!!m.displacementMap,_=!!m.emissiveMap,O=!!m.metalnessMap,D=!!m.roughnessMap,ue=m.anisotropy>0,C=m.clearcoat>0,fe=m.diffuseRoughness>0,ye=m.dispersion>0,Me=m.retroreflectivity>0,xe=m.iridescence>0,De=m.sheen>0,ge=m.transmission>0,Ce=ue&&!!m.anisotropyMap,S=C&&!!m.clearcoatMap,b=C&&!!m.clearcoatNormalMap,re=C&&!!m.clearcoatRoughnessMap,_e=fe&&!!m.diffuseRoughnessMap,pe=xe&&!!m.iridescenceMap,Re=xe&&!!m.iridescenceThicknessMap,we=De&&!!m.sheenColorMap,ve=De&&!!m.sheenRoughnessMap,be=!!m.specularMap,Ne=!!m.specularColorMap,ze=!!m.specularIntensityMap,ae=ge&&!!m.transmissionMap,Te=ge&&!!m.thicknessMap,Ie=!!m.gradientMap,Fe=!!m.alphaMap,Ge=m.alphaTest>0,We=!!m.alphaHash,et=!!m.extensions,Le=ti;m.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ct=Q?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,He={shaderID:G,shaderType:m.type,shaderName:m.name,vertexShader:ie,fragmentShader:B,defines:m.defines,customVertexShaderID:J,customFragmentShaderID:ne,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:H,batchingColor:H&&k._colorsTexture!==null,instancing:w,instancingColor:w&&k.instanceColor!==null,instancingMorph:w&&k.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:N,matcap:W,envMap:ce,envMapMode:ce&&q.mapping,envMapPMREM:Q,envMapMaxLod:Q?ct.length-1:null,envMapSize:Q?ct[0].width:null,aoMap:se,lightMap:te,bumpMap:ee,normalMap:le,displacementMap:de,emissiveMap:_,normalMapObjectSpace:le&&m.normalMapType===mf,normalMapTangentSpace:le&&m.normalMapType===ao,packedNormalMap:le&&m.normalMapType===ao&&kx(m.normalMap.format),metalnessMap:O,roughnessMap:D,anisotropy:ue,anisotropyMap:Ce,clearcoat:C,clearcoatMap:S,clearcoatNormalMap:b,clearcoatRoughnessMap:re,diffuseRoughness:fe,diffuseRoughnessMap:_e,dispersion:ye,retroreflection:Me,iridescence:xe,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:De,sheenColorMap:we,sheenRoughnessMap:ve,specularMap:be,specularColorMap:Ne,specularIntensityMap:ze,transmission:ge,transmissionMap:ae,thicknessMap:Te,gradientMap:Ie,opaque:m.transparent===!1&&m.blending===Jr&&m.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ge,alphaHash:We,combine:m.combine,mapUv:N&&p(m.map.channel),aoMapUv:se&&p(m.aoMap.channel),lightMapUv:te&&p(m.lightMap.channel),bumpMapUv:ee&&p(m.bumpMap.channel),normalMapUv:le&&p(m.normalMap.channel),displacementMapUv:de&&p(m.displacementMap.channel),emissiveMapUv:_&&p(m.emissiveMap.channel),metalnessMapUv:O&&p(m.metalnessMap.channel),roughnessMapUv:D&&p(m.roughnessMap.channel),anisotropyMapUv:Ce&&p(m.anisotropyMap.channel),clearcoatMapUv:S&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(m.sheenRoughnessMap.channel),specularMapUv:be&&p(m.specularMap.channel),specularColorMapUv:Ne&&p(m.specularColorMap.channel),specularIntensityMapUv:ze&&p(m.specularIntensityMap.channel),transmissionMapUv:ae&&p(m.transmissionMap.channel),thicknessMapUv:Te&&p(m.thicknessMap.channel),alphaMapUv:Fe&&p(m.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(le||ue),vertexNormals:!!$.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!$.attributes.uv&&(N||Fe),fog:!!z,useFog:m.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||$.attributes.normal===void 0&&le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:V,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Z,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:N&&m.map.isVideoTexture===!0&&xt.getTransfer(m.map.colorSpace)===Rt,decodeVideoTextureEmissive:_&&m.emissiveMap.isVideoTexture===!0&&xt.getTransfer(m.emissiveMap.colorSpace)===Rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xt,flipSided:m.side===Kt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||H)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return He.vertexUv1s=a.has(1),He.vertexUv2s=a.has(2),He.vertexUv3s=a.has(3),a.clear(),He}function T(m){let y=[];if(m.shaderID?y.push(m.shaderID):(y.push(m.customVertexShaderID),y.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)y.push(R),y.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(v(y,m),d(y,m)),y.push(m.customProgramCacheKey),y.join()}function v(m,y){m.push(y.precision),m.push(y.outputColorSpace),m.push(y.envMapMode),m.push(y.envMapPMREM),m.push(y.envMapMaxLod),m.push(y.envMapSize),m.push(y.mapUv),m.push(y.alphaMapUv),m.push(y.lightMapUv),m.push(y.aoMapUv),m.push(y.bumpMapUv),m.push(y.normalMapUv),m.push(y.displacementMapUv),m.push(y.emissiveMapUv),m.push(y.metalnessMapUv),m.push(y.roughnessMapUv),m.push(y.anisotropyMapUv),m.push(y.clearcoatMapUv),m.push(y.clearcoatNormalMapUv),m.push(y.clearcoatRoughnessMapUv),m.push(y.diffuseRoughnessMapUv),m.push(y.iridescenceMapUv),m.push(y.iridescenceThicknessMapUv),m.push(y.sheenColorMapUv),m.push(y.sheenRoughnessMapUv),m.push(y.specularMapUv),m.push(y.specularColorMapUv),m.push(y.specularIntensityMapUv),m.push(y.transmissionMapUv),m.push(y.thicknessMapUv),m.push(y.combine),m.push(y.fogExp2),m.push(y.sizeAttenuation),m.push(y.morphTargetsCount),m.push(y.numSunLights),m.push(y.numDirLights),m.push(y.numPointLights),m.push(y.numSpotLights),m.push(y.numSpotLightMaps),m.push(y.numHemiLights),m.push(y.numRectAreaLights),m.push(y.numSunLightShadows),m.push(y.numDirLightShadows),m.push(y.numPointLightShadows),m.push(y.numSpotLightShadows),m.push(y.numSpotLightShadowsWithMaps),m.push(y.numLightProbeGrids),m.push(y.shadowMapType),m.push(y.toneMapping),m.push(y.numClippingPlanes),m.push(y.numClipIntersection),m.push(y.depthPacking)}function d(m,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function M(m){let y=h[m.type],R;if(y){let E=ri[y];R=Lf.clone(E.uniforms)}else R=m.uniforms;return R}function P(m,y){let R=u.get(y);return R!==void 0?++R.usedTimes:(R=new zx(i,y,m,r),l.push(R),u.set(y,R)),R}function g(m){if(--m.usedTimes===0){let y=l.indexOf(m);l[y]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function U(m){c.remove(m)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:M,acquireProgram:P,releaseProgram:g,releaseShaderCache:U,programs:l,dispose:I}}function Hx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function c(h,p,x,T,v,d){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:x,materialVariant:o(h),groupOrder:T,renderOrder:h.renderOrder,z:v,group:d},i[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=x,M.materialVariant=o(h),M.groupOrder=T,M.renderOrder=h.renderOrder,M.z=v,M.group=d),e++,M}function a(h,p,x,T,v,d,M){M.reversedDepth===!0&&(v=-v);let P=c(h,p,x,T,v,d);x.transmission>0?n.push(P):x.transparent===!0?r.push(P):t.push(P)}function l(h,p,x,T,v,d){let M=c(h,p,x,T,v,d);x.transmission>0?n.unshift(M):x.transparent===!0?r.unshift(M):t.unshift(M)}function u(h,p){t.length>1&&t.sort(h||Wx),n.length>1&&n.sort(p||Qf),r.length>1&&r.sort(p||Qf)}function f(){for(let h=e,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function qx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new jf,i.set(n,[o])):r>=s.length?(o=new jf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new Xe};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zx=0;function $x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kx(i){let e=new Xx,t=Yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new oe,s=new je,o=new je;function c(l){let u=0,f=0,h=0,p=0,x=0,T=0,v=0,d=0,M=0,P=0,g=0,U=0,I=0,m=0,y=0,R=0;l.sort($x);for(let k=0,L=l.length;k<L;k++){let z=l[k],$=z.color,A=z.intensity,F=z.distance,q=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Wi?q=z.shadow.map.texture:q=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)u+=$.r*A,f+=$.g*A,h+=$.b*A;else if(z.isSunLight){let G=e.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=j,n.sunShadowMap[x]=q;let Y=K.getViewportCount();for(let Z=0;Z<Y;Z++)n.sunShadowMatrix[T+Z]=K.getMatrix(Z),n.sunShadowCascade[T+Z]=K._cascadeData[Z];T+=Y,x++}n.sun[p]=G,p++}else if(z.isDirectionalLight){let G=e.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[v]=j,n.directionalShadowMap[v]=q,n.directionalShadowMatrix[v]=z.shadow.matrix,U++}n.directional[v]=G,v++}else if(z.isSpotLight){let G=e.get(z);G.position.setFromMatrixPosition(z.matrixWorld),G.color.copy($).multiplyScalar(A),G.distance=F,G.coneCos=Math.cos(z.angle),G.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),G.decay=z.decay,n.spot[M]=G;let K=z.shadow;if(z.map&&(n.spotLightMap[y]=z.map,y++,K.updateMatrices(z),z.castShadow&&R++),n.spotLightMatrix[M]=K.matrix,z.castShadow){let j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[M]=j,n.spotShadowMap[M]=q,m++}M++}else if(z.isRectAreaLight){let G=e.get(z);G.color.copy($).multiplyScalar(A),G.halfWidth.set(z.width*.5,0,0),G.halfHeight.set(0,z.height*.5,0),n.rectArea[P]=G,P++}else if(z.isPointLight){let G=e.get(z);if(G.color.copy(z.color).multiplyScalar(z.intensity),G.distance=z.distance,G.decay=z.decay,z.castShadow){let K=z.shadow,j=t.get(z);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[d]=j,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=z.shadow.matrix,I++}n.point[d]=G,d++}else if(z.isHemisphereLight){let G=e.get(z);G.skyColor.copy(z.color).multiplyScalar(A),G.groundColor.copy(z.groundColor).multiplyScalar(A),n.hemi[g]=G,g++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let E=n.hash;(E.sunLength!==p||E.directionalLength!==v||E.pointLength!==d||E.spotLength!==M||E.rectAreaLength!==P||E.hemiLength!==g||E.numSunShadows!==x||E.numDirectionalShadows!==U||E.numPointShadows!==I||E.numSpotShadows!==m||E.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=v,n.spot.length=M,n.rectArea.length=P,n.point.length=d,n.hemi.length=g,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,E.sunLength=p,E.directionalLength=v,E.pointLength=d,E.spotLength=M,E.rectAreaLength=P,E.hemiLength=g,E.numSunShadows=x,E.numDirectionalShadows=U,E.numPointShadows=I,E.numSpotShadows=m,E.numSpotMaps=y,n.version=Zx++)}function a(l,u){let f=0,h=0,p=0,x=0,T=0,v=0,d=u.matrixWorldInverse;for(let M=0,P=l.length;M<P;M++){let g=l[M];if(g.isSunLight){let U=n.sun[f];U.direction.setFromMatrixPosition(g.matrixWorld),U.direction.transformDirection(d),f++}else if(g.isDirectionalLight){let U=n.directional[h];U.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),h++}else if(g.isSpotLight){let U=n.spot[x];U.position.setFromMatrixPosition(g.matrixWorld),U.position.applyMatrix4(d),U.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),x++}else if(g.isRectAreaLight){let U=n.rectArea[T];U.position.setFromMatrixPosition(g.matrixWorld),U.position.applyMatrix4(d),o.identity(),s.copy(g.matrixWorld),s.premultiply(d),o.extractRotation(s),U.halfWidth.set(g.width*.5,0,0),U.halfHeight.set(0,g.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),T++}else if(g.isPointLight){let U=n.point[p];U.position.setFromMatrixPosition(g.matrixWorld),U.position.applyMatrix4(d),p++}else if(g.isHemisphereLight){let U=n.hemi[v];U.direction.setFromMatrixPosition(g.matrixWorld),U.direction.transformDirection(d),v++}}}return{setup:c,setupView:a,state:n}}function ed(i){let e=new Kx(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function Jx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new ed(i),e.set(r,[c])):s>=o.length?(c=new ed(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,ev=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],tv=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],td=new je,co=new oe,mu=new oe;function nv(i,e,t){let n=new Fi,r=new Pe,s=new Pe,o=new yt,c=new wa,a=new Aa,l={},u=t.maxTextureSize,f={[Vi]:Kt,[Kt]:Vi,[Xt]:Xt},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Qx,fragmentShader:jx}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new st;x.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Oe(x,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let d=this.type;this.render=function(I,m,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;this.type===Wh&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let R=i.getRenderTarget(),E=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),L=i.state;L.setBlending(_i),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let z=d!==this.type;z&&m.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(A=>A.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,A=I.length;$<A;$++){let F=I[$],q=F.shadow;if(q===void 0){nt("WebGLShadowMap:",F,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let G=q.getFrameExtents();r.multiply(G),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,q.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=K,q.map===null||z===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Kr){if(F.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new xn(r.x,r.y,{format:Wi,type:Tn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),q.map.texture.name=F.name+".shadowMap",q.map.depthTexture=new xi(r.x,r.y,fn),q.map.depthTexture.name=F.name+".shadowMapDepth",q.map.depthTexture.format=Qn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt}else F.isPointLight?(q.map=new uo(r.x),q.map.depthTexture=new Bs(r.x,Xn)):(q.map=new xn(r.x,r.y),q.map.depthTexture=new xi(r.x,r.y,Xn)),q.map.depthTexture.name=F.name+".shadowMap",q.map.depthTexture.format=Qn,this.type===sr?(q.map.depthTexture.compareFunction=K?ru:iu,q.map.depthTexture.minFilter=Wt,q.map.depthTexture.magFilter=Wt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=kt,q.map.depthTexture.magFilter=kt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let j=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();F.isPointLight!==!0&&q.updateMatrices(F,y);let Y=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:y.layers;for(let Z=0;Z<j;Z++){let ie=q.getCamera(Z);if(F.isPointLight){let B=q.camera,J=q.matrix,ne=F.distance||B.far;ne!==B.far&&(B.far=ne,B.updateProjectionMatrix()),co.setFromMatrixPosition(F.matrixWorld),B.position.copy(co),mu.copy(B.position),mu.add(ev[Z]),B.up.copy(tv[Z]),B.lookAt(mu),B.updateMatrixWorld(),J.makeTranslation(-co.x,-co.y,-co.z),td.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),q._frustum.setFromProjectionMatrix(td,B.coordinateSystem,B.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Z),i.clear();else{Z===0&&(i.setRenderTarget(q.map),i.clear());let B=q.getViewport(Z);o.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),L.viewport(o)}n=q.getFrustum(Z),g(m,y,ie,F,Y,this.type)}q.isPointLightShadow!==!0&&this.type===Kr&&M(q,y),q.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(R,E,k)};function M(I,m){let y=e.update(T);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null?I.mapPass=new xn(r.x,r.y,{format:Wi,type:Tn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(m,null,y,h,T,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value.set(I.map.width,I.map.height),p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(m,null,y,p,T,null)}function P(I,m,y,R){let E=null,k=y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(k!==void 0)E=k;else if(E=y.isPointLight===!0?a:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let L=E.uuid,z=m.uuid,$=l[L];$===void 0&&($={},l[L]=$);let A=$[z];A===void 0&&(A=E.clone(),$[z]=A,m.addEventListener("dispose",U)),E=A}if(E.visible=m.visible,E.wireframe=m.wireframe,R===Kr?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:f[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,y.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=i.properties.get(E);L.light=y}return E}function g(I,m,y,R,E,k){if(I.visible===!1)return;if(I.layers.test(E)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&k===Kr)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,I.matrixWorld);let $=e.update(I),A=I.material;if(Array.isArray(A)){let F=$.groups;for(let q=0,G=F.length;q<G;q++){let K=F[q],j=A[K.materialIndex];if(j&&j.visible){let Y=P(I,j,R,k);I.onBeforeShadow(i,I,m,y,$,Y,K),i.renderBufferDirect(y,null,$,Y,I,K),I.onAfterShadow(i,I,m,y,$,Y,K)}}}else if(A.visible){let F=P(I,A,R,k);I.onBeforeShadow(i,I,m,y,$,F,null),i.renderBufferDirect(y,null,$,F,I,null),I.onAfterShadow(i,I,m,y,$,F,null)}}let z=I.children;for(let $=0,A=z.length;$<A;$++)g(z[$],m,y,R,E,k)}function U(I){I.target.removeEventListener("dispose",U);for(let y in l){let R=l[y],E=I.target.uuid;E in R&&(R[E].dispose(),delete R[E])}}}function iv(i,e){function t(){let ae=!1,Te=new yt,Ie=null,Fe=new yt(0,0,0,0);return{setMask:function(Ge){Ie!==Ge&&!ae&&(i.colorMask(Ge,Ge,Ge,Ge),Ie=Ge)},setLocked:function(Ge){ae=Ge},setClear:function(Ge,We,et,Le,ct){ct===!0&&(Ge*=Le,We*=Le,et*=Le),Te.set(Ge,We,et,Le),Fe.equals(Te)===!1&&(i.clearColor(Ge,We,et,Le),Fe.copy(Te))},reset:function(){ae=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let ae=!1,Te=!1,Ie=null,Fe=null,Ge=null;return{setReversed:function(We){if(Te!==We){let et=e.get("EXT_clip_control");We?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Te=We;let Le=Ge;Ge=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(We){We?V(i.DEPTH_TEST):w(i.DEPTH_TEST)},setMask:function(We){Ie!==We&&!ae&&(i.depthMask(We),Ie=We)},setFunc:function(We){if(Te&&(We=Tf[We]),Fe!==We){switch(We){case sa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=We}},setLocked:function(We){ae=We},setClear:function(We){Ge!==We&&(Ge=We,Te&&(We=1-We),i.clearDepth(We))},reset:function(){ae=!1,Ie=null,Fe=null,Ge=null,Te=!1}}}function r(){let ae=!1,Te=null,Ie=null,Fe=null,Ge=null,We=null,et=null,Le=null,ct=null;return{setTest:function(He){ae||(He?V(i.STENCIL_TEST):w(i.STENCIL_TEST))},setMask:function(He){Te!==He&&!ae&&(i.stencilMask(He),Te=He)},setFunc:function(He,Be,it){(Ie!==He||Fe!==Be||Ge!==it)&&(i.stencilFunc(He,Be,it),Ie=He,Fe=Be,Ge=it)},setOp:function(He,Be,it){(We!==He||et!==Be||Le!==it)&&(i.stencilOp(He,Be,it),We=He,et=Be,Le=it)},setLocked:function(He){ae=He},setClear:function(He){ct!==He&&(i.clearStencil(He),ct=He)},reset:function(){ae=!1,Te=null,Ie=null,Fe=null,Ge=null,We=null,et=null,Le=null,ct=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],T=null,v=!1,d=null,M=null,P=null,g=null,U=null,I=null,m=null,y=new Xe(0,0,0),R=0,E=!1,k=null,L=null,z=null,$=null,A=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,G=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(K)[1]),q=G>=1):K.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),q=G>=2);let j=null,Y={},Z=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),B=new yt().fromArray(Z),J=new yt().fromArray(ie);function ne(ae,Te,Ie,Fe){let Ge=new Uint8Array(4),We=i.createTexture();i.bindTexture(ae,We),i.texParameteri(ae,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ae,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Ie;et++)ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Ge):i.texImage2D(Te+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ge);return We}let he={};he[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),V(i.DEPTH_TEST),o.setFunc(Lr),le(!1),de(Ol),V(i.CULL_FACE),te(_i);function V(ae){u[ae]!==!0&&(i.enable(ae),u[ae]=!0)}function w(ae){u[ae]!==!1&&(i.disable(ae),u[ae]=!1)}function H(ae,Te){return ae===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[ae]===Te?!1:(i.bindFramebuffer(ae,Te),h[ae]=Te,!0)}function N(ae){return ae===i.FRAMEBUFFER&&(ae=i.DRAW_FRAMEBUFFER),h[ae]||null}function W(ae,Te){let Ie=x,Fe=!1;if(ae){Ie=p.get(Te),Ie===void 0&&(Ie=[],p.set(Te,Ie));let Ge=ae.textures;if(Ie.length!==Ge.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let We=0,et=Ge.length;We<et;We++)Ie[We]=i.COLOR_ATTACHMENT0+We;Ie.length=Ge.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function ce(ae){return T!==ae?(i.useProgram(ae),T=ae,!0):!1}let Q={[or]:i.FUNC_ADD,[Xh]:i.FUNC_SUBTRACT,[Yh]:i.FUNC_REVERSE_SUBTRACT};Q[Zh]=i.MIN,Q[$h]=i.MAX;let se={[Kh]:i.ZERO,[Jh]:i.ONE,[Qh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[sf]:i.SRC_ALPHA_SATURATE,[nf]:i.DST_COLOR,[ef]:i.DST_ALPHA,[jh]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[rf]:i.ONE_MINUS_DST_COLOR,[tf]:i.ONE_MINUS_DST_ALPHA,[of]:i.CONSTANT_COLOR,[af]:i.ONE_MINUS_CONSTANT_COLOR,[cf]:i.CONSTANT_ALPHA,[lf]:i.ONE_MINUS_CONSTANT_ALPHA};function te(ae,Te,Ie,Fe,Ge,We,et,Le,ct,He){if(ae===_i){v===!0&&(w(i.BLEND),v=!1);return}if(v===!1&&(V(i.BLEND),v=!0),ae!==qh){if(ae!==d||He!==E){if((M!==or||U!==or)&&(i.blendEquation(i.FUNC_ADD),M=or,U=or),He)switch(ae){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",ae);break}else switch(ae){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",ae);break}P=null,g=null,I=null,m=null,y.set(0,0,0),R=0,d=ae,E=He}return}Ge=Ge||Te,We=We||Ie,et=et||Fe,(Te!==M||Ge!==U)&&(i.blendEquationSeparate(Q[Te],Q[Ge]),M=Te,U=Ge),(Ie!==P||Fe!==g||We!==I||et!==m)&&(i.blendFuncSeparate(se[Ie],se[Fe],se[We],se[et]),P=Ie,g=Fe,I=We,m=et),(Le.equals(y)===!1||ct!==R)&&(i.blendColor(Le.r,Le.g,Le.b,ct),y.copy(Le),R=ct),d=ae,E=!1}function ee(ae,Te){ae.side===Xt?w(i.CULL_FACE):V(i.CULL_FACE);let Ie=ae.side===Kt;Te&&(Ie=!Ie),le(Ie),ae.blending===Jr&&ae.transparent===!1?te(_i):te(ae.blending,ae.blendEquation,ae.blendSrc,ae.blendDst,ae.blendEquationAlpha,ae.blendSrcAlpha,ae.blendDstAlpha,ae.blendColor,ae.blendAlpha,ae.premultipliedAlpha),o.setFunc(ae.depthFunc),o.setTest(ae.depthTest),o.setMask(ae.depthWrite),s.setMask(ae.colorWrite);let Fe=ae.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(ae.stencilWriteMask),c.setFunc(ae.stencilFunc,ae.stencilRef,ae.stencilFuncMask),c.setOp(ae.stencilFail,ae.stencilZFail,ae.stencilZPass)),O(ae.polygonOffset,ae.polygonOffsetFactor,ae.polygonOffsetUnits),ae.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):w(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(ae){k!==ae&&(ae?i.frontFace(i.CW):i.frontFace(i.CCW),k=ae)}function de(ae){ae!==Vh?(V(i.CULL_FACE),ae!==L&&(ae===Ol?i.cullFace(i.BACK):ae===Hh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):w(i.CULL_FACE),L=ae}function _(ae){ae!==z&&(q&&i.lineWidth(ae),z=ae)}function O(ae,Te,Ie){ae?(V(i.POLYGON_OFFSET_FILL),($!==Te||A!==Ie)&&($=Te,A=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):w(i.POLYGON_OFFSET_FILL)}function D(ae){ae?V(i.SCISSOR_TEST):w(i.SCISSOR_TEST)}function ue(ae){ae===void 0&&(ae=i.TEXTURE0+F-1),j!==ae&&(i.activeTexture(ae),j=ae)}function C(ae,Te,Ie){Ie===void 0&&(j===null?Ie=i.TEXTURE0+F-1:Ie=j);let Fe=Y[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},Y[Ie]=Fe),(Fe.type!==ae||Fe.texture!==Te)&&(j!==Ie&&(i.activeTexture(Ie),j=Ie),i.bindTexture(ae,Te||he[ae]),Fe.type=ae,Fe.texture=Te)}function fe(){let ae=Y[j];ae!==void 0&&ae.type!==void 0&&(i.bindTexture(ae.type,null),ae.type=void 0,ae.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function xe(){try{i.texSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function De(){try{i.texSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function S(){try{i.texStorage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function b(){try{i.texStorage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function re(){try{i.texImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function _e(){try{i.texImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function pe(ae){return f[ae]!==void 0?f[ae]:i.getParameter(ae)}function Re(ae,Te){f[ae]!==Te&&(i.pixelStorei(ae,Te),f[ae]=Te)}function we(ae){B.equals(ae)===!1&&(i.scissor(ae.x,ae.y,ae.z,ae.w),B.copy(ae))}function ve(ae){J.equals(ae)===!1&&(i.viewport(ae.x,ae.y,ae.z,ae.w),J.copy(ae))}function be(ae,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get(ae);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,ae.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set(ae,Fe))}function Ne(ae,Te,Ie){let Ge=l.get(Te).get(ae);a[Ge]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ge,Ie),a[Ge]=Ie)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,Y={},h={},a={},p=new WeakMap,x=[],T=null,v=!1,d=null,M=null,P=null,g=null,U=null,I=null,m=null,y=new Xe(0,0,0),R=0,E=!1,k=null,L=null,z=null,$=null,A=null,B.set(0,0,i.canvas.width,i.canvas.height),J.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:V,disable:w,bindFramebuffer:H,getBoundFramebuffer:N,drawBuffers:W,useProgram:ce,setBlending:te,setMaterial:ee,setFlipSided:le,setCullFace:de,setLineWidth:_,setPolygonOffset:O,setScissorTest:D,activeTexture:ue,bindTexture:C,unbindTexture:fe,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:re,texImage3D:_e,pixelStorei:Re,getParameter:pe,updateUBOMapping:be,uniformBlockBinding:Ne,texStorage2D:S,texStorage3D:b,texSubImage2D:xe,texSubImage3D:De,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ce,scissor:we,viewport:ve,reset:ze}}function rv(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,p=new WeakMap,x=new Set,T=new FinalizationRegistry(S=>x.delete(S)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(S,b){return v?new OffscreenCanvas(S,b):Nr("canvas")}function M(S,b,re){let _e=1,pe=Ce(S);if((pe.width>re||pe.height>re)&&(_e=re/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Re=Math.floor(_e*pe.width),we=Math.floor(_e*pe.height);h===void 0&&(h=d(Re,we));let ve=b?d(Re,we):h;return ve.width=Re,ve.height=we,ve.getContext("2d").drawImage(S,0,0,Re,we),nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+we+")."),ve}else return"data"in S&&nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),S;return S}function P(S){return S.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function g(S){i.generateMipmap(S)}function U(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(S,b,re,_e,pe,Re=!1){if(S!==null){if(i[S]!==void 0)return i[S];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let we;_e&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=b;if(b===i.RED&&(re===i.FLOAT&&(ve=i.R32F),re===i.HALF_FLOAT&&(ve=i.R16F),re===i.UNSIGNED_BYTE&&(ve=i.R8),re===i.UNSIGNED_SHORT&&we&&(ve=we.R16_EXT),re===i.SHORT&&we&&(ve=we.R16_SNORM_EXT)),b===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(ve=i.R8UI),re===i.UNSIGNED_SHORT&&(ve=i.R16UI),re===i.UNSIGNED_INT&&(ve=i.R32UI),re===i.BYTE&&(ve=i.R8I),re===i.SHORT&&(ve=i.R16I),re===i.INT&&(ve=i.R32I)),b===i.RG&&(re===i.FLOAT&&(ve=i.RG32F),re===i.HALF_FLOAT&&(ve=i.RG16F),re===i.UNSIGNED_BYTE&&(ve=i.RG8),re===i.UNSIGNED_SHORT&&we&&(ve=we.RG16_EXT),re===i.SHORT&&we&&(ve=we.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(ve=i.RG8UI),re===i.UNSIGNED_SHORT&&(ve=i.RG16UI),re===i.UNSIGNED_INT&&(ve=i.RG32UI),re===i.BYTE&&(ve=i.RG8I),re===i.SHORT&&(ve=i.RG16I),re===i.INT&&(ve=i.RG32I)),b===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),re===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),re===i.UNSIGNED_INT&&(ve=i.RGB32UI),re===i.BYTE&&(ve=i.RGB8I),re===i.SHORT&&(ve=i.RGB16I),re===i.INT&&(ve=i.RGB32I)),b===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),re===i.UNSIGNED_INT&&(ve=i.RGBA32UI),re===i.BYTE&&(ve=i.RGBA8I),re===i.SHORT&&(ve=i.RGBA16I),re===i.INT&&(ve=i.RGBA32I)),b===i.RGB&&(re===i.UNSIGNED_SHORT&&we&&(ve=we.RGB16_EXT),re===i.SHORT&&we&&(ve=we.RGB16_SNORM_EXT),re===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),re===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),b===i.RGBA){let be=Re?Cs:xt.getTransfer(pe);re===i.FLOAT&&(ve=i.RGBA32F),re===i.HALF_FLOAT&&(ve=i.RGBA16F),re===i.UNSIGNED_BYTE&&(ve=be===Rt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT&&we&&(ve=we.RGBA16_EXT),re===i.SHORT&&we&&(ve=we.RGBA16_SNORM_EXT),re===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function m(S,b){let re;return S?b===null||b===Xn||b===ar?re=i.DEPTH24_STENCIL8:b===fn?re=i.DEPTH32F_STENCIL8:b===Qr&&(re=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xn||b===ar?re=i.DEPTH_COMPONENT24:b===fn?re=i.DEPTH_COMPONENT32F:b===Qr&&(re=i.DEPTH_COMPONENT16),re}function y(S,b){return P(S)===!0||S.isFramebufferTexture&&S.minFilter!==kt&&S.minFilter!==Wt?Math.log2(Math.max(b.width,b.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?b.mipmaps.length:1}function R(S){let b=new WeakRef(S);n.get(S).__ref=b,x.add(b),T.register(S,b,b)}function E(S){let b=n.get(S).__ref;b!==void 0&&(x.delete(b),T.unregister(b))}function k(S){z(S.target)}function L(S){$(S.target)}function z(S){S.removeEventListener("dispose",k),E(S),F(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&f.delete(S)}function $(S){S.removeEventListener("dispose",L),E(S),G(S)}function A(){for(let S of x){let b=S.deref();b!==void 0&&(b.isRenderTarget===!0?$(b):z(b))}x.clear(),f.clear()}function F(S){let b=n.get(S);if(b.__webglInit===void 0)return;let re=S.source,_e=p.get(re);if(_e){let pe=_e[b.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&q(S),Object.keys(_e).length===0&&p.delete(re)}n.remove(S)}function q(S){let b=n.get(S);i.deleteTexture(b.__webglTexture);let re=S.source,_e=p.get(re);delete _e[b.__cacheKey],o.memory.textures--}function G(S){let b=n.get(S);b.__depthDisposeCallback&&b.__depthDisposeCallback();let re=S.depthTexture;if(re&&re.renderTarget===S&&z(re),S.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(b.__webglFramebuffer[pe]))for(let Re=0;Re<b.__webglFramebuffer[pe].length;Re++)i.deleteFramebuffer(b.__webglFramebuffer[pe][Re]);else i.deleteFramebuffer(b.__webglFramebuffer[pe]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[pe])}else{if(Array.isArray(b.__webglFramebuffer))for(let pe=0;pe<b.__webglFramebuffer.length;pe++)i.deleteFramebuffer(b.__webglFramebuffer[pe]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let pe=0;pe<b.__webglColorRenderbuffer.length;pe++)b.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[pe]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let _e=S.textures;for(let pe=0,Re=_e.length;pe<Re;pe++){let we=n.get(_e[pe]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(_e[pe])}n.remove(S)}let K=0;function j(){K=0}function Y(){return K}function Z(S){K=S}function ie(){let S=K;return S>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,S}function B(S){let b=[];return b.push(S.wrapS),b.push(S.wrapT),b.push(S.wrapR||0),b.push(S.magFilter),b.push(S.minFilter),b.push(S.anisotropy),b.push(S.internalFormat),b.push(S.format),b.push(S.type),b.push(S.generateMipmaps),b.push(S.mipmapsAutoUpdate),b.push(S.premultiplyAlpha),b.push(S.flipY),b.push(S.unpackAlignment),b.push(S.colorSpace),b.join()}function J(S,b){let re=n.get(S);if(S.isVideoTexture&&De(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&re.__version!==S.version){let _e=S.image;if(_e===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{te(re,S,b);return}}else S.isExternalTexture&&(re.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+b)}function ne(S,b){let re=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&re.__version!==S.version){te(re,S,b);return}else S.isExternalTexture&&(re.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+b)}function he(S,b){let re=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&re.__version!==S.version){te(re,S,b);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+b)}function V(S,b){let re=n.get(S);if(S.version>0&&re.__version!==S.version){ee(re,S,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+b)}let w={[nn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[$t]:i.MIRRORED_REPEAT},H={[kt]:i.NEAREST,[Ga]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[df]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},N={[xf]:i.NEVER,[su]:i.ALWAYS,[vf]:i.LESS,[iu]:i.LEQUAL,[_f]:i.EQUAL,[ru]:i.GEQUAL,[yf]:i.GREATER,[Mf]:i.NOTEQUAL};function W(S,b){let re=b.magFilter,_e=b.minFilter;if(b.type===fn&&b.format!==Qn&&b.format!==ni&&e.has("OES_texture_float_linear")===!1&&((re!==kt||_e!==kt&&_e!==Ga)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),re=kt,_e=_e!==kt&&_e!==Wt&&b.mipmaps.length>0?Ga:kt),i.texParameteri(S,i.TEXTURE_WRAP_S,w[b.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,w[b.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,w[b.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,H[re]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,H[_e]),b.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,N[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===kt||b.minFilter!==Kl&&b.minFilter!==bi||b.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(S,b){let re=!1;S.__webglInit===void 0&&(S.__webglInit=!0,b.addEventListener("dispose",k),R(b));let _e=b.source,pe=p.get(_e);pe===void 0&&(pe={},p.set(_e,pe));let Re=B(b);if(Re!==S.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,re=!0),pe[Re].usedTimes++;let we=pe[S.__cacheKey];we!==void 0&&(pe[S.__cacheKey].usedTimes--,we.usedTimes===0&&q(b)),S.__cacheKey=Re,S.__webglTexture=pe[Re].texture}return re}function Q(S,b,re){return Math.floor(Math.floor(S/re)/b)}function se(S,b,re,_e){let Re=S.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,re,_e,b.data);else{Re.sort((ze,ae)=>ze.start-ae.start);let we=0;for(let ze=1;ze<Re.length;ze++){let ae=Re[we],Te=Re[ze],Ie=ae.start+ae.count,Fe=Q(Te.start,b.width,4),Ge=Q(ae.start,b.width,4);Te.start<=Ie+1&&Fe===Ge&&Q(Te.start+Te.count-1,b.width,4)===Fe?ae.count=Math.max(ae.count,Te.start+Te.count-ae.start):(++we,Re[we]=Te)}Re.length=we+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),be=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let ze=0,ae=Re.length;ze<ae;ze++){let Te=Re[ze],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),Ge=Ie%b.width,We=Math.floor(Ie/b.width),et=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ge,We,et,Le,re,_e,b.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function te(S,b,re){let _e=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=ce(S,b),Re=b.source;t.bindTexture(_e,S.__webglTexture,i.TEXTURE0+re);let we=n.get(Re);if(Re.version!==we.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+re),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Le=xt.getPrimaries(xt.workingColorSpace),ct=b.colorSpace===Ft?null:xt.getPrimaries(b.colorSpace),He=b.colorSpace===Ft||Le===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let be=M(b.image,!1,r.maxTextureSize);be=ge(b,be);let Ne=s.convert(b.format,b.colorSpace),ze=s.convert(b.type),ae=I(b.internalFormat,Ne,ze,b.normalized,b.colorSpace,b.isVideoTexture);W(_e,b);let Te,Ie=b.mipmaps,Fe=b.isVideoTexture!==!0,Ge=we.__version===void 0||pe===!0,We=Re.dataReady,et=y(b,be);if(b.isDepthTexture)ae=m(b.format===ni,b.type),Ge&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,ae,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,ze,null));else if(b.isDataTexture)if(Ie.length>0){Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,ze,Te.data);b.generateMipmaps=!1}else Fe?(Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height),We&&se(b,be,Ne,ze)):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,ze,be.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Fe&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,Ie[0].width,Ie[0].height,be.depth);for(let Le=0,ct=Ie.length;Le<ct;Le++)if(Te=Ie[Le],b.format!==yn)if(Ne!==null)if(Fe){if(We)if(b.layerUpdates.size>0){let He=du(Te.width,Te.height,b.format,b.type);for(let Be of b.layerUpdates){let it=Te.data.subarray(Be*He/Te.data.BYTES_PER_ELEMENT,(Be+1)*He/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Te.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Ne,ze,Te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],b.format!==yn?Ne!==null?Fe?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Te.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,ze,Te.data)}else if(b.isDataArrayTexture)if(Fe){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,be.width,be.height,be.depth),We)if(b.layerUpdates.size>0){let Le=du(be.width,be.height,b.format,b.type);for(let ct of b.layerUpdates){let He=be.data.subarray(ct*Le/be.data.BYTES_PER_ELEMENT,(ct+1)*Le/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,be.width,be.height,1,Ne,ze,He)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ne,ze,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,be.width,be.height,be.depth,0,Ne,ze,be.data);else if(b.isData3DTexture)Fe?(Ge&&t.texStorage3D(i.TEXTURE_3D,et,ae,be.width,be.height,be.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ne,ze,be.data)):t.texImage3D(i.TEXTURE_3D,0,ae,be.width,be.height,be.depth,0,Ne,ze,be.data);else if(b.isFramebufferTexture){if(Ge)if(Fe)t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height);else{let Le=be.width,ct=be.height;for(let He=0;He<et;He++)t.texImage2D(i.TEXTURE_2D,He,ae,Le,ct,0,Ne,ze,null),Le>>=1,ct>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),be.hasAttribute("drawable")||be.setAttribute("drawable",""),be.parentNode!==Le){Le.appendChild(be),f.add(b),Le.onpaint=it=>{let Dt=it.changedElements;for(let Jt of f)Dt.includes(Jt.image)&&(Jt.needsUpdate=!0)},Le.requestPaint();return}let ct;try{ct=Le.getElementImageDefaultSize(be)}catch(it){if(it.name!=="InvalidStateError")throw it;Le.requestPaint();return}let He=Math.ceil(ct.width),Be=Math.ceil(ct.height);if(He===0||Be===0)return;(Ge||S.__width!==He||S.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=He,S.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,be,{width:He,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&Ge){let Le=Ce(Ie[0]);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,ze,Te):t.texImage2D(i.TEXTURE_2D,Le,ae,Ne,ze,Te);b.generateMipmaps=!1}else if(Fe){if(Ge){let Le=Ce(be);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ze,be)}else t.texImage2D(i.TEXTURE_2D,0,ae,Ne,ze,be);P(b)&&b.mipmapsAutoUpdate===!0&&g(_e),we.__version=Re.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function ee(S,b,re){if(b.image.length!==6)return;let _e=ce(S,b),pe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+re);let Re=n.get(pe);if(pe.version!==Re.__version||_e===!0){t.activeTexture(i.TEXTURE0+re);let we=xt.getPrimaries(xt.workingColorSpace),ve=b.colorSpace===Ft?null:xt.getPrimaries(b.colorSpace),be=b.colorSpace===Ft||we===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ne=b.isCompressedTexture||b.image[0].isCompressedTexture,ze=b.image[0]&&b.image[0].isDataTexture,ae=[];for(let Be=0;Be<6;Be++)!Ne&&!ze?ae[Be]=M(b.image[Be],!0,r.maxCubemapSize):ae[Be]=ze?b.image[Be].image:b.image[Be],ae[Be]=ge(b,ae[Be]);let Te=ae[0],Ie=s.convert(b.format,b.colorSpace),Fe=s.convert(b.type),Ge=I(b.internalFormat,Ie,Fe,b.normalized,b.colorSpace),We=b.isVideoTexture!==!0,et=Re.__version===void 0||_e===!0,Le=pe.dataReady,ct=y(b,Te);W(i.TEXTURE_CUBE_MAP,b);let He;if(b.isDepthTexture){if(Ge=m(b.format===ni,b.type),et)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ge,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){We&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,Te.width,Te.height);for(let Be=0;Be<6;Be++){He=ae[Be].mipmaps;for(let it=0;it<He.length;it++){let Dt=He[it];b.format!==yn?Ie!==null?We?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Dt.width,Dt.height,Ie,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,Ge,Dt.width,Dt.height,0,Dt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Dt.width,Dt.height,Ie,Fe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,Ge,Dt.width,Dt.height,0,Ie,Fe,Dt.data)}}}else{if(He=b.mipmaps,We&&et){He.length>0&&ct++;let Be=Ce(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(ze){We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ae[Be].width,ae[Be].height,Ie,Fe,ae[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,ae[Be].width,ae[Be].height,0,Ie,Fe,ae[Be].data);for(let it=0;it<He.length;it++){let Jt=He[it].image[Be].image;We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Jt.width,Jt.height,Ie,Fe,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,Ge,Jt.width,Jt.height,0,Ie,Fe,Jt.data)}}else{We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,ae[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,Ie,Fe,ae[Be]);for(let it=0;it<He.length;it++){let Dt=He[it];We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Ie,Fe,Dt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,Ge,Ie,Fe,Dt.image[Be])}}}P(b)&&b.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Re.__version=pe.version,b.onUpdate&&b.onUpdate(b)}S.__version=b.version}function le(S,b,re,_e,pe,Re){let we=s.convert(re.format,re.colorSpace),ve=s.convert(re.type),be=I(re.internalFormat,we,ve,re.normalized,re.colorSpace),Ne=n.get(b),ze=n.get(re);if(ze.__renderTarget=b,!Ne.__hasExternalTextures){let ae=Math.max(1,b.width>>Re),Te=Math.max(1,b.height>>Re);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,be,ae,Te,b.depth,0,we,ve,null):t.texImage2D(pe,Re,be,ae,Te,0,we,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),xe(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,ze.__webglTexture,0,Me(b)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,ze.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(S,b,re){if(i.bindRenderbuffer(i.RENDERBUFFER,S),b.depthBuffer){let _e=b.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,Re=m(b.stencilBuffer,pe),we=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),Re,b.width,b.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),Re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Re,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,S)}else{let _e=b.textures;for(let pe=0;pe<_e.length;pe++){let Re=_e[pe],we=s.convert(Re.format,Re.colorSpace),ve=s.convert(Re.type),be=I(Re.internalFormat,we,ve,Re.normalized,Re.colorSpace);xe(b)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(b),be,b.width,b.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(b),be,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,be,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _(S,b,re){let _e=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(b.depthTexture);pe.__renderTarget=b;let Re=_e?b.depthTexture.image[0]:b.depthTexture.image;(!pe.__webglTexture||Re.width!==b.width||Re.height!==b.height)&&(Re.width=b.width,Re.height=b.height,b.depthTexture.needsUpdate=!0),_e?V(b.depthTexture,0):J(b.depthTexture,0);let we=pe.__webglTexture,ve=Me(b),be=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+re:i.TEXTURE_2D,Ne=b.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qn)xe(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else if(b.depthTexture.format===ni)xe(b)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function O(S){let b=n.get(S),re=S.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==S.depthTexture){let _e=S.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),_e){let pe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),b.__depthDisposeCallback=pe}b.__boundDepthTexture=_e}if(S.depthTexture&&!b.__autoAllocateDepthBuffer)if(re)for(let _e=0;_e<6;_e++)_(b.__webglFramebuffer[_e],S,_e);else S.texture.mipmaps.length>0?_(b.__webglFramebuffer[0],S,0):_(b.__webglFramebuffer,S,0);else if(re){b.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[_e]),b.__webglDepthbuffer[_e]===void 0)b.__webglDepthbuffer[_e]=i.createRenderbuffer(),de(b.__webglDepthbuffer[_e],S,!1);else{let pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),de(b.__webglDepthbuffer,S,!1);else{let pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(S,b,re){let _e=n.get(S);b!==void 0&&le(_e.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&O(S)}function ue(S){let b=S.texture,re=n.get(S),_e=n.get(b);S.addEventListener("dispose",L),R(S);let pe=S.textures,Re=S.isWebGLCubeRenderTarget===!0,we=pe.length>1;if(we||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=b.version,o.memory.textures++),Re){re.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(b.mipmaps.length>0){re.__webglFramebuffer[ve]=[];for(let be=0;be<b.mipmaps.length;be++)re.__webglFramebuffer[ve][be]=i.createFramebuffer()}else re.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(b.mipmaps.length>0){re.__webglFramebuffer=[];for(let ve=0;ve<b.mipmaps.length;ve++)re.__webglFramebuffer[ve]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(we)for(let ve=0,be=pe.length;ve<be;ve++){let Ne=n.get(pe[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&xe(S)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let ve=0;ve<pe.length;ve++){let be=pe[ve];re.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[ve]);let Ne=s.convert(be.format,be.colorSpace),ze=s.convert(be.type),ae=I(be.internalFormat,Ne,ze,be.normalized,be.colorSpace,S.isXRRenderTarget===!0),Te=Me(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ae,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,re.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),de(re.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),W(i.TEXTURE_CUBE_MAP,b);for(let ve=0;ve<6;ve++)if(b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)le(re.__webglFramebuffer[ve][be],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else le(re.__webglFramebuffer[ve],S,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);P(b)?g(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ve=0,be=pe.length;ve<be;ve++){let Ne=pe[ve],ze=n.get(Ne),ae=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ae=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ze.__webglTexture),W(ae,Ne),le(re.__webglFramebuffer,S,Ne,i.COLOR_ATTACHMENT0+ve,ae,0),P(Ne)&&g(ae)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ve=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,_e.__webglTexture),W(ve,b),b.mipmaps.length>0)for(let be=0;be<b.mipmaps.length;be++)le(re.__webglFramebuffer[be],S,b,i.COLOR_ATTACHMENT0,ve,be);else le(re.__webglFramebuffer,S,b,i.COLOR_ATTACHMENT0,ve,0);P(b)?g(ve):b.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&O(S)}function C(S){let b=S.textures;for(let re=0,_e=b.length;re<_e;re++){let pe=b[re];if(P(pe)&&pe.mipmapsAutoUpdate===!0){let Re=U(S),we=n.get(pe).__webglTexture;t.bindTexture(Re,we),g(Re),t.unbindTexture()}}}let fe=[];function ye(S){if(S.samples>0){if(xe(S)===!1){let b=S.textures,re=S.width,_e=S.height,pe=i.COLOR_BUFFER_BIT,Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(S),ve=b.length>1;if(ve)for(let Ne=0;Ne<b.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ne=0;Ne<b.length;Ne++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let ze=n.get(b[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,re,_e,0,0,re,_e,pe,i.NEAREST),a===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Ne),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&fe.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<b.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let ze=n.get(b[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&a){let b=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Me(S){return Math.min(r.maxSamples,S.samples)}function xe(S){let b=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function De(S){let b=o.render.frame;u.get(S)!==b&&(u.set(S,b),S.update())}function ge(S,b){let re=S.colorSpace,_e=S.format,pe=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||re!==Rs&&re!==Ft&&(xt.getTransfer(re)===Rt?(_e!==yn||pe!==sn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",re)),b}function Ce(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=j,this.getTextureUnits=Y,this.setTextureUnits=Z,this.setTexture2D=J,this.setTexture2DArray=ne,this.setTexture3D=he,this.setTextureCube=V,this.rebindTextures=D,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=C,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xe,this.dispose=A}function sv(i,e){function t(n,r=Ft){let s,o=xt.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===nu)return i.RGB;if(n===yn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===jr)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===ro)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===$a||n===Ka)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Qa||n===ja||n===ec||n===tc||n===so||n===nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===Qa)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ec)return s.COMPRESSED_R11_EAC;if(n===tc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===so)return s.COMPRESSED_RG11_EAC;if(n===nc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ic)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===_c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xc)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===oo||n===bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ov=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,av=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,p=null,x=null,T=typeof XRWebGLBinding<"u",v=new Su,d={},M=t.getContextAttributes(),P=null,g=null,U=[],I=[],m=new Pe,y=null,R=null,E=new gn;E.viewport=new yt;let k=new gn;k.viewport=new yt;let L=[E,k],z=new Oa,$=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let J=U[B];return J===void 0&&(J=new Or,U[B]=J),J.getTargetRaySpace()},this.getControllerGrip=function(B){let J=U[B];return J===void 0&&(J=new Or,U[B]=J),J.getGripSpace()},this.getHand=function(B){let J=U[B];return J===void 0&&(J=new Or,U[B]=J),J.getHandSpace()};function F(B){let J=I.indexOf(B.inputSource);if(J===-1)return;let ne=U[J];ne!==void 0&&(ne.update(B.inputSource,B.frame,l||o),ne.dispatchEvent({type:B.type,data:B.inputSource}))}function q(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",G);for(let B=0;B<U.length;B++){let J=I[B];J!==null&&(I[B]=null,U[B].disconnect(J))}$=null,A=null,v.reset();for(let B in d)delete d[B];if(e.setRenderTarget(P),p=null,h=null,f=null,r=null,g=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(m.width,m.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){c=B,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&T&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",q),r.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,he=null,V=null;M.depth&&(V=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=M.stencil?ni:Qn,he=M.stencil?ar:Xn);let w={colorFormat:t.RGBA8,depthFormat:V,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(w),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new xn(h.textureWidth,h.textureHeight,{format:yn,type:sn,depthTexture:new xi(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ne={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new xn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(B){for(let J=0;J<B.removed.length;J++){let ne=B.removed[J],he=I.indexOf(ne);he>=0&&(I[he]=null,U[he].disconnect(ne))}for(let J=0;J<B.added.length;J++){let ne=B.added[J],he=I.indexOf(ne);if(he===-1){for(let w=0;w<U.length;w++)if(w>=I.length){I.push(ne),he=w;break}else if(I[w]===null){I[w]=ne,he=w;break}if(he===-1)break}let V=U[he];V&&V.connect(ne)}}function K(B,J){J===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(J.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let J=B.near,ne=B.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ne=v.depthFar)),z.near=k.near=E.near=J,z.far=k.far=E.far=ne,($!==z.near||A!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),$=z.near,A=z.far),z.layers.mask=B.layers.mask|6,E.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;let he=B.parent,V=z.cameras;K(z,he);for(let w=0;w<V.length;w++)K(V[w],he);z.projectionMatrix.copy(E.projectionMatrix),z.projectionMatrixInverse.copy(E.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),j(B,z,he)};function j(B,J,ne){ne===null?B.matrix.copy(J.matrixWorld):(B.matrix.copy(ne.matrixWorld),B.matrix.invert(),B.matrix.multiply(J.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(J.projectionMatrix),B.projectionMatrixInverse.copy(J.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=da*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(h===null&&p===null))return a},this.setFoveation=function(B){a=B,h!==null&&(h.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(B){return d[B]};let Y=null;function Z(B,J){if(u=J.getViewerPose(l||o),x=J,u!==null){let ne=u.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let he=!1;ne.length!==z.cameras.length&&(z.cameras.length=0,he=!0);for(let N=0;N<ne.length;N++){let W=ne[N],ce=null;if(p!==null)ce=p.getViewport(W);else{let se=f.getViewSubImage(h,W);ce=se.viewport,N===0&&(e.setRenderTargetTextures(g,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(g))}let Q=L[N];Q===void 0&&(Q=new gn,Q.layers.enable(N),Q.viewport=new yt,L[N]=Q),Q.matrix.fromArray(W.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(W.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ce.x,ce.y,ce.width,ce.height),N===0&&(z.matrix.copy(Q.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),he===!0&&z.cameras.push(Q)}let V=r.enabledFeatures;if(V&&V.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){f=n.getBinding();let N=f.getDepthInformation(ne[0]);N&&N.isValid&&N.texture&&v.init(N,r.renderState)}if(V&&V.includes("camera-access")&&T){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<ne.length;N++){let W=ne[N].camera;if(W){let ce=d[W];ce||(ce=new Os,d[W]=ce);let Q=f.getCameraImage(W);ce.sourceTexture=Q}}}}for(let ne=0;ne<U.length;ne++){let he=I[ne],V=U[ne];he!==null&&V!==void 0&&V.update(he,J,l||o)}Y&&Y(B,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),x=null}let ie=new nd;ie.setAnimationLoop(Z),this.setAnimationLoop=function(B){Y=B},this.dispose=function(){}}},cv=new je,fd=new at;fd.set(-1,0,0,0,1,0,0,0,1);function lv(i,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,uu(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,M,P,g){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,g)):d.isMeshMatcapMaterial?(s(v,d),x(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),T(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&c(v,d)):d.isPointsMaterial?a(v,d,M,P):d.isSpriteMaterial?l(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Kt&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Kt&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let M=e.get(d),P=M.envMap,g=M.envMapRotation;P&&(v.envMap.value=P,v.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(g)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(fd),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function c(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function a(v,d,M,P){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*M,v.scale.value=P*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function l(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,M){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=M.texture,v.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,d){d.matcap&&(v.matcap.value=d.matcap)}function T(v,d){let M=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(M.matrixWorld),v.nearDistance.value=M.shadow.camera.near,v.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function uv(i,e,t,n){let r={},s={};function o(M,P){let g=P.program;n.uniformBlockBinding(M,g,r[M.id])}function c(M,P){let g=r[M.id];g===void 0&&(x(M),g=a(M),r[M.id]=g,M.addEventListener("dispose",v));let U=P.program;n.updateUBOMapping(M,U);let I=e.render.frame;s[M.id]!==I&&(l(M),s[M.id]=I)}function a(M){let P=i.createBuffer(),g=M.__size,U=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,g,U),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function l(M){let P=r[M.id],g=M.uniforms,U=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let I=0,m=g.length;I<m;I++){let y=g[I];if(Array.isArray(y))for(let R=0,E=y.length;R<E;R++)u(y[R],I,R,U);else u(y,I,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,P,g,U){if(h(M,P,g,U)===!0){let I=M.__offset,m=M.value;if(Array.isArray(m)){let y=0;for(let R=0;R<m.length;R++){let E=m[R],k=T(E,!0);f(E,M.__data,y),y+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,M.__data)}}function f(M,P,g){typeof M=="number"||typeof M=="boolean"?P[g]=M:M.isMatrix3?(P[g]=M.elements[0],P[g+1]=M.elements[1],P[g+2]=M.elements[2],P[g+3]=0,P[g+4]=M.elements[3],P[g+5]=M.elements[4],P[g+6]=M.elements[5],P[g+7]=0,P[g+8]=M.elements[6],P[g+9]=M.elements[7],P[g+10]=M.elements[8],P[g+11]=0):ArrayBuffer.isView(M)?P.set(M.subarray(0,P.length-g),g):M.toArray(P,g)}function h(M,P,g,U){let I=M.value,m=P+"_"+g;if(Array.isArray(I)){U[m]===void 0&&(U[m]=[]);let y=U[m],R=!1;for(let E=0;E<I.length;E++)p(I[E],y,E)===!0&&(R=!0);return R}return p(I,U,m)}function p(M,P,g){if(P[g]===void 0)return typeof M=="number"||typeof M=="boolean"?P[g]=M:ArrayBuffer.isView(M)?P[g]=M.slice():P[g]=M.clone(),!0;{let U=P[g];if(typeof M=="number"||typeof M=="boolean"){if(U!==M)return P[g]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(U.equals(M)===!1)return U.copy(M),!0}}return!1}function x(M){let P=M.uniforms,g=0,U=16;for(let m=0,y=P.length;m<y;m++){let R=Array.isArray(P[m])?P[m]:[P[m]];for(let E=0,k=R.length;E<k;E++){let L=R[E],z=Array.isArray(L.value)?L.value:[L.value],$=Array.isArray(P[m])||Array.isArray(L.value),A=g;for(let q=0,G=z.length;q<G;q++){let K=z[q],j=T(K,$),Y=g%U,Z=Y%j.boundary,ie=Y+Z;g+=Z,ie!==0&&U-ie<j.storage&&(g+=U-ie),q===0&&(A=g),g+=j.storage}let F=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new F((g-A)/Float32Array.BYTES_PER_ELEMENT),L.__offset=A}}let I=g%U;return I>0&&(g+=U-I),M.__size=g,M.__cache={},this}function T(M,P){let g={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(g.boundary=4,g.storage=4):M.isVector2?(g.boundary=8,g.storage=8):M.isVector3||M.isColor?(g.boundary=16,g.storage=12):M.isVector4?(g.boundary=16,g.storage=16):M.isMatrix3?(g.boundary=16,g.storage=48):M.isMatrix4?(g.boundary=16,g.storage=64):M.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(g.boundary=16,g.storage=M.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",M),P===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(M){let P=M.target;P.removeEventListener("dispose",v),i.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function d(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:c,dispose:d}}var hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function fv(){return ii===null&&(ii=new Hr(hv,16,16,Wi,Tn),ii.name="DFG_LUT",ii.minFilter=Wt,ii.magFilter=Wt,ii.wrapS=Cn,ii.wrapT=Cn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Rc=class{constructor(e={}){let{canvas:t=Sf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=sn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let T=p,v=new Set([Xa,qa,Wa]),d=new Set([sn,Xn,Qr,ar,Va,Ha]),M=new Uint32Array(4),P=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,I=null,m=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,k=!1,L=null,z=null,$=null,A=null;this._outputColorSpace=_t;let F=0,q=0,G=null,K=-1,j=null,Y=new yt,Z=new yt,ie=null,B=new Xe(0),J=0,ne=t.width,he=t.height,V=1,w=null,H=null,N=new yt(0,0,ne,he),W=new yt(0,0,ne,he),ce=!1,Q=new Fi,se=new ga,te=!1,ee=!1,le=new je,de=new oe,_=new yt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function ue(){return G===null?V:1}let C=n;function fe(X,me){return t.getContext(X,me)}let ye,Me,xe,De,ge,Ce,S,b,re,_e,pe,Re,we,ve,be,Ne,ze,ae,Te,Ie,Fe,Ge,We;try{let X={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Be,!1),C===null){let me="webgl2";if(C=fe(me,X),C===null)throw fe(me)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(X){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),rt("WebGLRenderer: "+X.message),X}function et(){ye=new S1(C),ye.init(),Fe=new sv(C,ye),Me=new f1(C,ye,e,Fe),xe=new iv(C,ye),Me.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),z=C.createFramebuffer(),$=C.createFramebuffer(),A=C.createFramebuffer(),De=new T1(C),ge=new Hx,Ce=new rv(C,ye,xe,ge,Me,Fe,De),S=new b1(E),b=new Am(C),Ge=new u1(C,b),re=new w1(C,b,De,Ge),_e=new R1(C,re,b,Ge,De),ae=new E1(C,Me,Ce),be=new d1(ge),pe=new Vx(E,S,ye,Me,Ge,be),Re=new lv(E,ge),we=new qx,ve=new Jx(ye),ze=new l1(E,S,xe,_e,x,a),Ne=new nv(E,_e,Me),We=new uv(C,De,Me,xe),Te=new h1(C,ye,De),Ie=new A1(C,ye,De),De.programs=pe.programs,E.capabilities=Me,E.extensions=ye,E.properties=ge,E.renderLists=we,E.shadowMap=Ne,E.state=xe,E.info=De}T!==sn&&(R=new P1(T,t.width,t.height,c,r,s));let Le=new wu(E,C);this.xr=Le,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let X=ye.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){let X=ye.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(X){X===void 0||X===V||(V=X,this.setSize(ne,he,!1))},this.getSize=function(X){return X.set(ne,he)},this.setSize=function(X,me,Ee=!0){if(Le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=X,he=me,t.width=Math.floor(X*V),t.height=Math.floor(me*V),Ee===!0&&(t.style.width=X+"px",t.style.height=me+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,X,me)},this.getDrawingBufferSize=function(X){return X.set(ne*V,he*V).floor()},this.setDrawingBufferSize=function(X,me,Ee){ne=X,he=me,V=Ee,t.width=Math.floor(X*Ee),t.height=Math.floor(me*Ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,X,me)},this.setEffects=function(X){if(T===sn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(X){for(let me=0;me<X.length;me++)if(X[me].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(X||[])},this.getCurrentViewport=function(X){return X.copy(Y)},this.getViewport=function(X){return X.copy(N)},this.setViewport=function(X,me,Ee,Se){X.isVector4?N.set(X.x,X.y,X.z,X.w):N.set(X,me,Ee,Se),xe.viewport(Y.copy(N).multiplyScalar(ue()).round())},this.getScissor=function(X){return X.copy(W)},this.setScissor=function(X,me,Ee,Se){X.isVector4?W.set(X.x,X.y,X.z,X.w):W.set(X,me,Ee,Se),xe.scissor(Z.copy(W).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(X){xe.setScissorTest(ce=X)},this.setOpaqueSort=function(X){w=X},this.setTransparentSort=function(X){H=X},this.getClearColor=function(X){return X.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(X=!0,me=!0,Ee=!0){let Se=0;if(X){let Ae=!1;if(G!==null){let ke=G.texture.format;Ae=v.has(ke)}if(Ae){let ke=G.texture.type,Ke=d.has(ke),Ve=ze.getClearColor(),Ye=ze.getClearAlpha(),tt=Ve.r,ot=Ve.g,gt=Ve.b;Ke?(M[0]=tt,M[1]=ot,M[2]=gt,M[3]=Ye,C.clearBufferuiv(C.COLOR,0,M)):(P[0]=tt,P[1]=ot,P[2]=gt,P[3]=Ye,C.clearBufferiv(C.COLOR,0,P))}else Se|=C.COLOR_BUFFER_BIT}me&&(Se|=C.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ee&&(Se|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Se!==0&&C.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(X){X.setRenderer(this),L=X},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),R!==null&&R.dispose(),ze.dispose(),we.dispose(),ve.dispose(),Ce.dispose(),ge.dispose(),S.dispose(),_e.dispose(),re.dispose(),Ge.dispose(),We.dispose(),pe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Wu),Le.removeEventListener("sessionend",qu),Yi.stop()};function ct(X){X.preventDefault(),au("WebGLRenderer: Context Lost."),k=!0}function He(){au("WebGLRenderer: Context Restored."),k=!1;let X=De.autoReset,me=Ne.enabled,Ee=Ne.autoUpdate,Se=Ne.needsUpdate,Ae=Ne.type;et(),De.autoReset=X,Ne.enabled=me,Ne.autoUpdate=Ee,Ne.needsUpdate=Se,Ne.type=Ae}function Be(X){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function it(X){let me=X.target;me.removeEventListener("dispose",it),Dt(me)}function Dt(X){Jt(X),ge.remove(X)}function Jt(X){let me=ge.get(X).programs;me!==void 0&&(me.forEach(function(Ee){pe.releaseProgram(Ee)}),(X.isShaderMaterial||X.isNodeMaterial)&&pe.releaseShaderCache(X))}this.renderBufferDirect=function(X,me,Ee,Se,Ae,ke){me===null&&(me=O);let Ke=Ae.isMesh&&Ae.matrixWorld.determinantAffine()<0,Ve=jd(X,me,Ee,Se,Ae);xe.setMaterial(Se,Ke);let Ye=Ee.index,tt=1;if(Se.wireframe===!0){if(Ye=re.getWireframeAttribute(Ee),Ye===void 0)return;tt=2}let ot=Ee.drawRange,gt=Ee.attributes.position,Qe=ot.start*tt,dt=(ot.start+ot.count)*tt;ke!==null&&(Qe=Math.max(Qe,ke.start*tt),dt=Math.min(dt,(ke.start+ke.count)*tt)),Ye!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,Ye.count)):gt!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,gt.count));let Ht=dt-Qe;if(Ht<0||Ht===1/0)return;Ge.setup(Ae,Se,Ve,Ee,Ye);let It,Ct=Te;if(Ye!==null&&(It=b.get(Ye),Ct=Ie,Ct.setIndex(It)),Ae.isMesh)Se.wireframe===!0?(xe.setLineWidth(Se.wireframeLinewidth*ue()),Ct.setMode(C.LINES)):Ct.setMode(C.TRIANGLES);else if(Ae.isLine){let an=Se.linewidth;an===void 0&&(an=1),xe.setLineWidth(an*ue()),Ae.isLineSegments?Ct.setMode(C.LINES):Ae.isLineLoop?Ct.setMode(C.LINE_LOOP):Ct.setMode(C.LINE_STRIP)}else Ae.isPoints?Ct.setMode(C.POINTS):Ae.isSprite&&Ct.setMode(C.TRIANGLES);if(Ae.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{let an=Ae._multiDrawStarts,Je=Ae._multiDrawCounts,mn=Ae._multiDrawCount,Tt=Ye?b.get(Ye).bytesPerElement:1,Zi=ge.get(Se).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)Zi.setValue(C,"_gl_DrawID",cn),Ct.render(an[cn]/Tt,Je[cn])}else if(Ae.isInstancedMesh)Ct.renderInstances(Qe,Ht,Ae.count);else if(Ee.isInstancedBufferGeometry){let an=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,Je=Math.min(Ee.instanceCount,an);Ct.renderInstances(Qe,Ht,Je)}else Ct.render(Qe,Ht)};function Hu(X,me,Ee,Se){L!==null&&X.isNodeMaterial&&L.setObject(Se,X),te===!0&&be.setState(X,Ee,!1),X.transparent===!0&&X.side===Xt&&X.forceSinglePass===!1?(X.side=Kt,X.needsUpdate=!0,ms(X,me,Se),X.side=Vi,X.needsUpdate=!0,ms(X,me,Se),X.side=Xt):ms(X,me,Se)}this.compile=function(X,me,Ee=null){Ee===null&&(Ee=X),L!==null&&L.renderStart(X,me,Ee),I=ve.get(Ee),I.init(me),y.push(I),Ee.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(I.pushLight(Ae),Ae.castShadow&&I.pushShadow(Ae))}),X!==Ee&&X.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(I.pushLight(Ae),Ae.castShadow&&I.pushShadow(Ae))}),I.setupLights(),L!==null&&L.updateLights(I.state.lightsArray),ee=this.localClippingEnabled,te=be.init(this.clippingPlanes,ee),te===!0&&be.setGlobalState(this.clippingPlanes,me),L!==null&&Ne.render(I.state.shadowsArray,Ee,me);let Se=new Set;return X.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;let ke=Ae.material;if(ke)if(Array.isArray(ke))for(let Ke=0;Ke<ke.length;Ke++){let Ve=ke[Ke];Hu(Ve,Ee,me,Ae),Se.add(Ve)}else Hu(ke,Ee,me,Ae),Se.add(ke)}),I=y.pop(),L!==null&&L.renderEnd(),Se},this.compileAsync=function(X,me,Ee=null){let Se=this.compile(X,me,Ee);return new Promise(Ae=>{function ke(){if(Se.forEach(function(Ke){let Ye=ge.get(Ke).currentProgram;(Ye===void 0||Ye.isReady())&&Se.delete(Ke)}),Se.size===0){Ae(X);return}setTimeout(ke,10)}ye.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let $c=null;function Jd(X){$c&&$c(X)}function Wu(){Yi.stop()}function qu(){Yi.start()}let Yi=new nd;Yi.setAnimationLoop(Jd),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(X){$c=X,Le.setAnimationLoop(X),X===null?Yi.stop():Yi.start()},Le.addEventListener("sessionstart",Wu),Le.addEventListener("sessionend",qu),this.render=function(X,me){if(me!==void 0&&me.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;L!==null&&L.renderStart(X,me);let Ee=Le.enabled===!0&&Le.isPresenting===!0,Se=R!==null&&(G===null||Ee)&&R.begin(E,G);if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(me),me=Le.getCamera()),X.isScene===!0&&X.onBeforeRender(E,X,me,G),I=ve.get(X,y.length),I.init(me),I.state.textureUnits=Ce.getTextureUnits(),y.push(I),le.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),me.isArrayCamera?se.setFromArrayCamera(me):Q.setFromProjectionMatrix(le,Pn,me.reversedDepth),ee=this.localClippingEnabled,te=be.init(this.clippingPlanes,ee),U=we.get(X,m.length),U.init(),m.push(U),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ke=E.xr.getDepthSensingMesh();Ke!==null&&Kc(Ke,me,-1/0,E.sortObjects)}Kc(X,me,0,E.sortObjects),U.finish(),L!==null&&L.updateLights(I.state.lightsArray),E.sortObjects===!0&&U.sort(w,H),D=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,D&&ze.addToRenderList(U,X),this.info.autoReset===!0&&this.info.reset(),te===!0&&be.beginShadows();let Ae=I.state.shadowsArray;if(Ne.render(Ae,X,me),te===!0&&be.endShadows(),(Se&&R.hasRenderPass())===!1){let Ke=U.opaque,Ve=U.transmissive;if(I.setupLights(),me.isArrayCamera){let Ye=me.cameras;if(Ve.length>0)for(let tt=0,ot=Ye.length;tt<ot;tt++){let gt=Ye[tt];Yu(Ke,Ve,X,gt)}D&&ze.render(X);for(let tt=0,ot=Ye.length;tt<ot;tt++){let gt=Ye[tt];Xu(U,X,gt,gt.viewport)}}else Ve.length>0&&Yu(Ke,Ve,X,me),D&&ze.render(X),Xu(U,X,me)}G!==null&&q===0&&(Ce.updateMultisampleRenderTarget(G),Ce.updateRenderTargetMipmap(G)),Se&&R.end(E),X.isScene===!0&&X.onAfterRender(E,X,me),Ge.resetDefaultState(),K=-1,j=null,y.pop(),y.length>0?(I=y[y.length-1],Ce.setTextureUnits(I.state.textureUnits),te===!0&&be.setGlobalState(E.clippingPlanes,I.state.camera)):I=null,m.pop(),m.length>0?U=m[m.length-1]:U=null,L!==null&&L.renderEnd()};function Kc(X,me,Ee,Se){if(X.visible===!1)return;if(X.layers.test(me.layers)){if(X.isGroup)Ee=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(me);else if(X.isLight)I.pushLight(X),X.castShadow&&I.pushShadow(X);else if(X.isSprite){let Ke=me.isArrayCamera?se:Q;if(!X.frustumCulled||X.intersectsFrustum(Ke)){Se&&_.setFromMatrixPosition(X.matrixWorld).applyMatrix4(le);let Ve=_e.update(X),Ye=X.material;Ye.visible&&U.push(X,Ve,Ye,Ee,_.z,null,me)}}else if(X.isMesh||X.isLine||X.isPoints){let Ke=me.isArrayCamera?se:Q;if(!X.frustumCulled||X.intersectsFrustum(Ke)){let Ve=_e.update(X),Ye=X.material;if(Se&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),_.copy(X.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),_.copy(Ve.boundingSphere.center)),_.applyMatrix4(X.matrixWorld).applyMatrix4(le)),Array.isArray(Ye)){let tt=Ve.groups;for(let ot=0,gt=tt.length;ot<gt;ot++){let Qe=tt[ot],dt=Ye[Qe.materialIndex];dt&&dt.visible&&U.push(X,Ve,dt,Ee,_.z,Qe,me)}}else Ye.visible&&U.push(X,Ve,Ye,Ee,_.z,null,me)}}}let ke=X.children;for(let Ke=0,Ve=ke.length;Ke<Ve;Ke++)Kc(ke[Ke],me,Ee,Se)}function Xu(X,me,Ee,Se){let{opaque:Ae,transmissive:ke,transparent:Ke}=X;I.setupLightsView(Ee),te===!0&&be.setGlobalState(E.clippingPlanes,Ee),Se&&xe.viewport(Y.copy(Se)),Ae.length>0&&So(Ae,me,Ee),ke.length>0&&So(ke,me,Ee),Ke.length>0&&So(Ke,me,Ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Yu(X,me,Ee,Se){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[Se.id]===void 0){let Qe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[Se.id]=new xn(1,1,{generateMipmaps:!0,type:Qe?Tn:sn,minFilter:bi,samples:Math.max(4,Me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let ke=I.state.transmissionRenderTarget[Se.id],Ke=Se.viewport||Y;ke.setSize(Ke.z*E.transmissionResolutionScale,Ke.w*E.transmissionResolutionScale);let Ve=E.getRenderTarget(),Ye=E.getActiveCubeFace(),tt=E.getActiveMipmapLevel();E.setRenderTarget(ke),E.getClearColor(B),J=E.getClearAlpha(),J<1&&E.setClearColor(16777215,.5),E.clear(),D&&ze.render(Ee);let ot=E.toneMapping;E.toneMapping=ti;let gt=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),I.setupLightsView(Se),te===!0&&be.setGlobalState(E.clippingPlanes,Se),So(X,Ee,Se),Ce.updateMultisampleRenderTarget(ke),Ce.updateRenderTargetMipmap(ke),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let dt=0,Ht=me.length;dt<Ht;dt++){let It=me[dt],{object:Ct,geometry:an,material:Je,group:mn}=It;if(Je.side===Xt&&Ct.layers.test(Se.layers)){let Tt=Je.side;Je.side=Kt,Je.needsUpdate=!0,Zu(Ct,Ee,Se,an,Je,mn),Je.side=Tt,Je.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ce.updateMultisampleRenderTarget(ke),Ce.updateRenderTargetMipmap(ke))}E.setRenderTarget(Ve,Ye,tt),E.setClearColor(B,J),gt!==void 0&&(Se.viewport=gt),E.toneMapping=ot}function So(X,me,Ee){let Se=me.isScene===!0?me.overrideMaterial:null;for(let Ae=0,ke=X.length;Ae<ke;Ae++){let Ke=X[Ae],{object:Ve,geometry:Ye,group:tt}=Ke,ot=Ke.material;ot.allowOverride===!0&&Se!==null&&(ot=Se),Ve.layers.test(Ee.layers)&&Zu(Ve,me,Ee,Ye,ot,tt)}}function Zu(X,me,Ee,Se,Ae,ke){L!==null&&Ae.isNodeMaterial&&L.setObject(X,Ae),X.onBeforeRender(E,me,Ee,Se,Ae,ke),X.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),Ae.onBeforeRender(E,me,Ee,Se,X,ke),Ae.transparent===!0&&Ae.side===Xt&&Ae.forceSinglePass===!1?(Ae.side=Kt,Ae.needsUpdate=!0,E.renderBufferDirect(Ee,me,Se,Ae,X,ke),Ae.side=Vi,Ae.needsUpdate=!0,E.renderBufferDirect(Ee,me,Se,Ae,X,ke),Ae.side=Xt):E.renderBufferDirect(Ee,me,Se,Ae,X,ke),X.onAfterRender(E,me,Ee,Se,Ae,ke)}function $u(X){let me=0;for(let Ee of X)Ee.texture!==null&&me++;return me}function ms(X,me,Ee){me.isScene!==!0&&(me=O);let Se=ge.get(X),Ae=I.state.lights,ke=I.state.shadowsArray,Ke=Ae.state.version,Ve=pe.getParameters(X,Ae.state,ke,me,Ee,I.state.lightProbeGridArray),Ye=pe.getProgramCacheKey(Ve),tt=Se.programs;Se.environment=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?me.environment:null,Se.fog=me.fog;let ot=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap;Se.envMap=S.get(X.envMap||Se.environment,ot),Se.envMapRotation=Se.environment!==null&&X.envMap===null?me.environmentRotation:X.envMapRotation,tt===void 0&&(X.addEventListener("dispose",it),tt=new Map,Se.programs=tt,Se.programVariants=new Map);let gt=tt.get(Ye);if(gt!==void 0){if(Se.currentProgram===gt&&Se.lightsStateVersion===Ke)return Ju(X,Ve),gt}else Ve.uniforms=pe.getUniforms(X),L!==null&&X.isNodeMaterial&&L.build(X,Ee,Ve),X.onBeforeCompile(Ve,E),gt=pe.acquireProgram(Ve,Ye),tt.set(Ye,gt),Se.uniforms=Ve.uniforms;let Qe=Se.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(Qe.clippingPlanes=be.uniform),Ju(X,Ve),Se.needsLights=tp(X),Se.lightsStateVersion=Ke,Se.needsLights&&(Qe.ambientLightColor.value=Ae.state.ambient,Qe.sunLights.value=Ae.state.sun,Qe.sunLightShadows.value=Ae.state.sunShadow,Qe.directionalLights.value=Ae.state.directional,Qe.directionalLightShadows.value=Ae.state.directionalShadow,Qe.spotLights.value=Ae.state.spot,Qe.spotLightShadows.value=Ae.state.spotShadow,Qe.rectAreaLights.value=Ae.state.rectArea,Qe.ltc_1.value=Ae.state.rectAreaLTC1,Qe.ltc_2.value=Ae.state.rectAreaLTC2,Qe.pointLights.value=Ae.state.point,Qe.pointLightShadows.value=Ae.state.pointShadow,Qe.hemisphereLights.value=Ae.state.hemi,Qe.sunShadowMatrix.value=Ae.state.sunShadowMatrix,Qe.sunShadowCascade.value=Ae.state.sunShadowCascade,Qe.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,Qe.spotLightMatrix.value=Ae.state.spotLightMatrix,Qe.spotLightMap.value=Ae.state.spotLightMap,Qe.pointShadowMatrix.value=Ae.state.pointShadowMatrix),Se.numLightProbeGrids=$u(I.state.lightProbeGridArray),Se.currentProgram=gt,Se.uniformsList=null,gt}function Qd(X,me,Ee,Se,Ae){let ke=ge.get(X),Ke=ke.currentProgram.id+","+Se+","+Ae,Ve=ke.programVariants.get(Ke);return Ve===void 0?(Ve=ms(X,me,Ee),ke.programVariants.set(Ke,Ve)):(ke.currentProgram=Ve,ke.uniformsList=null,ke.outputColorSpace=Se,ke.toneMapping=Ae),Ve}function Ku(X){if(X.uniformsList===null){let me=X.currentProgram.getUniforms();X.uniformsList=es.seqWithValue(me.seq,X.uniforms)}return X.uniformsList}function Ju(X,me){let Ee=ge.get(X);Ee.outputColorSpace=me.outputColorSpace,Ee.batching=me.batching,Ee.batchingColor=me.batchingColor,Ee.instancing=me.instancing,Ee.instancingColor=me.instancingColor,Ee.instancingMorph=me.instancingMorph,Ee.skinning=me.skinning,Ee.morphTargets=me.morphTargets,Ee.morphNormals=me.morphNormals,Ee.morphColors=me.morphColors,Ee.morphTargetsCount=me.morphTargetsCount,Ee.numClippingPlanes=me.numClippingPlanes,Ee.numIntersection=me.numClipIntersection,Ee.vertexAlphas=me.vertexAlphas,Ee.vertexTangents=me.vertexTangents,Ee.toneMapping=me.toneMapping}function jd(X,me,Ee,Se,Ae){me.isScene!==!0&&(me=O),Ce.resetTextureUnits();let ke=me.fog,Ke=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial?me.environment:null,Ve=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xt.workingColorSpace,Ye=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial&&!Se.envMap||Se.isMeshPhongMaterial&&!Se.envMap,tt=S.get(Se.envMap||Ke,Ye),ot=Se.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,gt=!!Ee.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),Qe=!!Ee.morphAttributes.position,dt=!!Ee.morphAttributes.normal,Ht=!!Ee.morphAttributes.color,It=ti;Se.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(It=E.toneMapping);let Ct=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,an=Ct!==void 0?Ct.length:0,Je=ge.get(Se),mn=I.state.lights;if(te===!0&&(ee===!0||X!==j)){let Nt=X===j&&Se.id===K;be.setState(Se,X,Nt)}let Tt=!1,Zi=!1;Se.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==mn.state.version||Ae.isBatchedMesh&&Je.batching===!1||!Ae.isBatchedMesh&&Je.batching===!0||Ae.isBatchedMesh&&Je.batchingColor===!0&&Ae._colorsTexture===null||Ae.isBatchedMesh&&Je.batchingColor===!1&&Ae._colorsTexture!==null||Ae.isInstancedMesh&&Je.instancing===!1||!Ae.isInstancedMesh&&Je.instancing===!0||Ae.isSkinnedMesh&&Je.skinning===!1||!Ae.isSkinnedMesh&&Je.skinning===!0||Ae.isInstancedMesh&&Je.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&Je.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&Je.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&Je.instancingMorph===!1&&Ae.morphTexture!==null||Je.envMap!==tt||Se.fog===!0&&Je.fog!==ke||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==be.numPlanes||Je.numIntersection!==be.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==gt||Je.morphTargets!==Qe||Je.morphNormals!==dt||Je.morphColors!==Ht||Je.morphTargetsCount!==an||Je.numLightProbeGrids!==$u(I.state.lightProbeGridArray)?Tt=!0:(Je.outputColorSpace!==Ve||Je.toneMapping!==It)&&(Zi=!0):(Tt=!0,Je.__version=Se.version);let cn=Je.currentProgram;(Tt===!0||Zi===!0)&&(cn=Zi===!0?Qd(Se,me,Ae,Ve,It):ms(Se,me,Ae),L&&Se.isNodeMaterial&&L.onUpdateProgram(Se,cn,Je));let wo=!1,Ii=!1,$i=!1,bt=cn.getUniforms(),tn=Je.uniforms;if(xe.useProgram(cn.program)&&(wo=!0,Ii=!0,$i=!0),Se.id!==K&&(K=Se.id,Ii=!0),wo||j!==X){xe.buffers.depth.getReversed()&&X.reversedDepth!==!0&&(X._reversedDepth=!0,X.updateProjectionMatrix()),bt.setValue(C,"projectionMatrix",X.projectionMatrix),bt.setValue(C,"viewMatrix",X.matrixWorldInverse);let Qt=bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(C,de.setFromMatrixPosition(X.matrixWorld)),Me.logarithmicDepthBuffer&&bt.setValue(C,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&bt.setValue(C,"isOrthographic",X.isOrthographicCamera===!0),j!==X&&(j=X,Ii=!0,$i=!0)}if(Je.needsLights&&(mn.state.sunShadowMap.length>0&&bt.setValue(C,"sunShadowMap",mn.state.sunShadowMap,Ce),mn.state.directionalShadowMap.length>0&&bt.setValue(C,"directionalShadowMap",mn.state.directionalShadowMap,Ce),mn.state.spotShadowMap.length>0&&bt.setValue(C,"spotShadowMap",mn.state.spotShadowMap,Ce),mn.state.pointShadowMap.length>0&&bt.setValue(C,"pointShadowMap",mn.state.pointShadowMap,Ce)),Ae.isSkinnedMesh){bt.setOptional(C,Ae,"bindMatrix"),bt.setOptional(C,Ae,"bindMatrixInverse");let Nt=Ae.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),bt.setValue(C,"boneTexture",Nt.boneTexture,Ce))}Ae.isBatchedMesh&&(bt.setOptional(C,Ae,"batchingTexture"),bt.setValue(C,"batchingTexture",Ae._matricesTexture,Ce),bt.setOptional(C,Ae,"batchingIdTexture"),bt.setValue(C,"batchingIdTexture",Ae._indirectTexture,Ce),bt.setOptional(C,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&bt.setValue(C,"batchingColorTexture",Ae._colorsTexture,Ce));let Fn=Ee.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ae.update(Ae,Ee,cn),(Ii||Je.receiveShadow!==Ae.receiveShadow)&&(Je.receiveShadow=Ae.receiveShadow,bt.setValue(C,"receiveShadow",Ae.receiveShadow)),(Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial)&&Se.envMap===null&&me.environment!==null&&(tn.envMapIntensity.value=me.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=fv()),Ii){if(bt.setValue(C,"toneMappingExposure",E.toneMappingExposure),Je.needsLights&&ep(tn,$i),ke&&Se.fog===!0&&Re.refreshFogUniforms(tn,ke),Re.refreshMaterialUniforms(tn,Se,V,he,I.state.transmissionRenderTarget[X.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Nt=g,Qt=0;for(let Zn of I.state.lightProbeGridArray)Zn.texture!==null&&(Nt.textures[Qt]=Zn.texture,Nt.min[Qt]=Zn.boundingBox.min,Nt.max[Qt]=Zn.boundingBox.max,Nt.resolution[Qt]=Zn.resolution,Nt.intensity[Qt]=Zn.intensity,Qt++);for(let Zn in Nt)Nt[Zn].length=Qt;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution,tn.probesIntensity.value=Nt.intensity}es.upload(C,Ku(Je),tn,Ce)}if(Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(es.upload(C,Ku(Je),tn,Ce),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&bt.setValue(C,"center",Ae.center),bt.setValue(C,"modelViewMatrix",Ae.modelViewMatrix),bt.setValue(C,"normalMatrix",Ae.normalMatrix),bt.setValue(C,"modelMatrix",Ae.matrixWorld),Se.uniformsGroups!==void 0){let Nt=Se.uniformsGroups;for(let Qt=0,Zn=Nt.length;Qt<Zn;Qt++){let ju=Nt[Qt];We.update(ju,cn),We.bind(ju,cn)}}return cn}function ep(X,me){X.ambientLightColor.needsUpdate=me,X.sunLights.needsUpdate=me,X.sunLightShadows.needsUpdate=me,X.directionalLights.needsUpdate=me,X.directionalLightShadows.needsUpdate=me,X.pointLights.needsUpdate=me,X.pointLightShadows.needsUpdate=me,X.spotLights.needsUpdate=me,X.spotLightShadows.needsUpdate=me,X.rectAreaLights.needsUpdate=me,X.hemisphereLights.needsUpdate=me}function tp(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(X,me,Ee){let Se=ge.get(X);Se.__autoAllocateDepthBuffer=X.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),ge.get(X.texture).__webglTexture=me,ge.get(X.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:Ee,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(X,me){let Ee=ge.get(X);Ee.__webglFramebuffer=me,Ee.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(X,me=0,Ee=0){G=X,F=me,q=Ee;let Se=null,Ae=!1,ke=!1;if(X){let Ve=ge.get(X);if(Ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(C.FRAMEBUFFER,Ve.__webglFramebuffer),Y.copy(X.viewport),Z.copy(X.scissor),ie=X.scissorTest,xe.viewport(Y),xe.scissor(Z),xe.setScissorTest(ie),K=-1;return}else if(Ve.__webglFramebuffer===void 0)Ce.setupRenderTarget(X);else if(Ve.__hasExternalTextures)Ce.rebindTextures(X,ge.get(X.texture).__webglTexture,ge.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){let ot=X.depthTexture;if(Ve.__boundDepthTexture!==ot){if(ot!==null&&ge.has(ot)&&(X.width!==ot.image.width||X.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(X)}}let Ye=X.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);let tt=ge.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(tt[me])?Se=tt[me][Ee]:Se=tt[me],Ae=!0):X.samples>0&&Ce.useMultisampledRTT(X)===!1?Se=ge.get(X).__webglMultisampledFramebuffer:Array.isArray(tt)?Se=tt[Ee]:Se=tt,Y.copy(X.viewport),Z.copy(X.scissor),ie=X.scissorTest}else Y.copy(N).multiplyScalar(V).round(),Z.copy(W).multiplyScalar(V).round(),ie=ce;if(Ee!==0&&(Se=z),xe.bindFramebuffer(C.FRAMEBUFFER,Se)&&xe.drawBuffers(X,Se),xe.viewport(Y),xe.scissor(Z),xe.setScissorTest(ie),Ae){let Ve=ge.get(X.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve.__webglTexture,Ee)}else if(ke){let Ve=me;for(let Ye=0;Ye<X.textures.length;Ye++){let tt=ge.get(X.textures[Ye]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Ye,tt.__webglTexture,Ee,Ve)}}else if(X!==null&&Ee!==0){let Ve=ge.get(X.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Ve.__webglTexture,Ee)}K=-1};function Qu(X){let me=ge.get(X);return(me.__readFormat!==X.format||me.__readType!==X.type)&&(me.__readFormat=X.format,me.__readType=X.type,me.__formatReadable=Me.textureFormatReadable(X.format),me.__typeReadable=Me.textureTypeReadable(X.type)),me}this.readRenderTargetPixels=function(X,me,Ee,Se,Ae,ke,Ke,Ve=0){if(!(X&&X.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ge.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let tt=xe.getBoundFramebuffer(C.READ_FRAMEBUFFER);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Ye);try{let ot=X.textures[Ve],gt=ot.format,Qe=ot.type;X.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ve);let dt=Qu(ot);if(dt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}me>=0&&me<=X.width-Se&&Ee>=0&&Ee<=X.height-Ae&&C.readPixels(me,Ee,Se,Ae,Fe.convert(gt),Fe.convert(Qe),ke)}finally{xe.bindFramebuffer(C.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(X,me,Ee,Se,Ae,ke,Ke,Ve=0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ge.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(me>=0&&me<=X.width-Se&&Ee>=0&&Ee<=X.height-Ae){let tt=xe.getBoundFramebuffer(C.READ_FRAMEBUFFER);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Ye);let ot=X.textures[Ve],gt=ot.format,Qe=ot.type;X.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ve);let dt=Qu(ot);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.bufferData(C.PIXEL_PACK_BUFFER,ke.byteLength,C.STREAM_READ),C.readPixels(me,Ee,Se,Ae,Fe.convert(gt),Fe.convert(Qe),0),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(C.READ_FRAMEBUFFER,tt);let It=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Af(C,It,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ht),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ke),C.bindBuffer(C.PIXEL_PACK_BUFFER,null),C.deleteBuffer(Ht),C.deleteSync(It),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(X,me=null,Ee=0){let Se=Math.pow(2,-Ee),Ae=Math.floor(X.image.width*Se),ke=Math.floor(X.image.height*Se),Ke=me!==null?me.x:0,Ve=me!==null?me.y:0;Ce.setTexture2D(X,0),xe.activeTexture(C.TEXTURE0),C.copyTexSubImage2D(C.TEXTURE_2D,Ee,0,0,Ke,Ve,Ae,ke),xe.unbindTexture()},this.copyTextureToTexture=function(X,me,Ee=null,Se=null,Ae=0,ke=0){let Ke,Ve,Ye,tt,ot,gt,Qe,dt,Ht,It=X.isCompressedTexture?X.mipmaps[ke]:X.image;if(Ee!==null)Ke=Ee.max.x-Ee.min.x,Ve=Ee.max.y-Ee.min.y,Ye=Ee.isBox3?Ee.max.z-Ee.min.z:1,tt=Ee.min.x,ot=Ee.min.y,gt=Ee.isBox3?Ee.min.z:0;else{let bt=Math.pow(2,-Ae);Ke=Math.floor(X.width*bt),Ve=Math.floor(X.height*bt),X.isDataArrayTexture?Ye=It.depth:X.isData3DTexture?Ye=Math.floor(It.depth*bt):Ye=1,tt=0,ot=0,gt=0}Se!==null?(Qe=Se.x,dt=Se.y,Ht=Se.z):(Qe=0,dt=0,Ht=0);let Ct=Fe.convert(me.format),an=Fe.convert(me.type),Je;me.isData3DTexture?(Ce.setTexture3D(me,0),Je=C.TEXTURE_3D):me.isDataArrayTexture||me.isCompressedArrayTexture?(Ce.setTexture2DArray(me,0),Je=C.TEXTURE_2D_ARRAY):(Ce.setTexture2D(me,0),Je=C.TEXTURE_2D),xe.activeTexture(C.TEXTURE0),xe.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,me.flipY),xe.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),xe.pixelStorei(C.UNPACK_ALIGNMENT,me.unpackAlignment);let mn=xe.getParameter(C.UNPACK_ROW_LENGTH),Tt=xe.getParameter(C.UNPACK_IMAGE_HEIGHT),Zi=xe.getParameter(C.UNPACK_SKIP_PIXELS),cn=xe.getParameter(C.UNPACK_SKIP_ROWS),wo=xe.getParameter(C.UNPACK_SKIP_IMAGES);xe.pixelStorei(C.UNPACK_ROW_LENGTH,It.width),xe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,It.height),xe.pixelStorei(C.UNPACK_SKIP_PIXELS,tt),xe.pixelStorei(C.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(C.UNPACK_SKIP_IMAGES,gt);let Ii=X.isDataArrayTexture||X.isData3DTexture,$i=me.isDataArrayTexture||me.isData3DTexture;if(X.isDepthTexture){let bt=ge.get(X),tn=ge.get(me),Fn=ge.get(bt.__renderTarget),Nt=ge.get(tn.__renderTarget);xe.bindFramebuffer(C.READ_FRAMEBUFFER,Fn.__webglFramebuffer),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<Ye;Qt++)Ii&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.get(X).__webglTexture,Ae,gt+Qt),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ge.get(me).__webglTexture,ke,Ht+Qt)),C.blitFramebuffer(tt,ot,tt+Ke,ot+Ve,Qe,dt,Qe+Ke,dt+Ve,C.DEPTH_BUFFER_BIT,C.NEAREST);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||X.isRenderTargetTexture||ge.has(X)){let bt=ge.get(X),tn=ge.get(me);xe.bindFramebuffer(C.READ_FRAMEBUFFER,$),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,A);for(let Fn=0;Fn<Ye;Fn++)Ii?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.__webglTexture,Ae,gt+Fn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,Ae),$i?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,tn.__webglTexture,ke,Ht+Fn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,tn.__webglTexture,ke),Ae!==0?C.blitFramebuffer(tt,ot,tt+Ke,ot+Ve,Qe,dt,Qe+Ke,dt+Ve,C.COLOR_BUFFER_BIT,C.NEAREST):$i?C.copyTexSubImage3D(Je,ke,Qe,dt,Ht+Fn,tt,ot,Ke,Ve):C.copyTexSubImage2D(Je,ke,Qe,dt,tt,ot,Ke,Ve);xe.bindFramebuffer(C.READ_FRAMEBUFFER,null),xe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else $i?X.isDataTexture||X.isData3DTexture?C.texSubImage3D(Je,ke,Qe,dt,Ht,Ke,Ve,Ye,Ct,an,It.data):me.isCompressedArrayTexture?C.compressedTexSubImage3D(Je,ke,Qe,dt,Ht,It.width,It.height,Ye,Ct,It.data):C.texSubImage3D(Je,ke,Qe,dt,Ht,Ke,Ve,Ye,Ct,an,It):X.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ke,Qe,dt,Ke,Ve,Ct,an,It.data):X.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ke,Qe,dt,It.width,It.height,Ct,It.data):C.texSubImage2D(C.TEXTURE_2D,ke,Qe,dt,Ke,Ve,Ct,an,It);xe.pixelStorei(C.UNPACK_ROW_LENGTH,mn),xe.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Tt),xe.pixelStorei(C.UNPACK_SKIP_PIXELS,Zi),xe.pixelStorei(C.UNPACK_SKIP_ROWS,cn),xe.pixelStorei(C.UNPACK_SKIP_IMAGES,wo),ke===0&&me.generateMipmaps===!0&&me.mipmapsAutoUpdate===!0&&C.generateMipmap(Je),xe.unbindTexture()},this.initRenderTarget=function(X){ge.get(X).__webglFramebuffer===void 0&&Ce.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?Ce.setTextureCube(X,0):X.isData3DTexture?Ce.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?Ce.setTexture2DArray(X,0):Ce.setTexture2D(X,0),xe.unbindTexture()},this.resetState=function(){F=0,q=0,G=null,xe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Au=2560,Tu=896,is=32,Ic=8,dv=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,pv=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${dv}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
const float B0=1.15,B1=3.5; // base et sommet des nuages, en km
float rm(float x,float a,float b){return clamp((x-a)/(b-a),0.,1.);}
float dens(vec3 p,float h,bool fin){vec3 w=vec3(p.x+t*.004+dec.x,p.z+t*.0017+dec.y,0.);
 float g=texture(N,vec3(w.xy*.017,.31)).r,c=clamp((g*.62+texture(N,vec3(w.yx*.047,.73)).r*.38-couv)*3.4,0.,1.);if(c<=0.)return 0.;
 float ht=mix(.38,1.,c),f=rm(h,0.,.10)*rm(h,ht,ht*.45);float n=texture(N,vec3(w.x,h*1.6+t*.0008,w.y)*vec3(.15,.17,.15)).r;float d=rm(n*f,1.-c*.86,1.);if(d<=0.)return 0.;
 if(fin){float e=texture(N,vec3(w.x+.3*h,h*1.9-t*.002,w.y)*.92).r*.50+texture(N,vec3(w.y,h*1.9,w.x)*2.35).r*.31+texture(N,vec3(w.x,h*1.9,w.y+.4)*5.9).r*.19;e=1.-e;e=mix(e,1.-e,.55*(1.-rm(h,.0,.22)));d=rm(d,e*1.02*(1.-d*.30),1.);}return d*mix(.55,1.35,h);}
void main(){vec2 u=v;float a=(u.x-.5)*6.2831853,e=u.y*u.y*1.5707963;vec3 d=vec3(sin(a)*cos(e),sin(e),-cos(a)*cos(e));vec3 T;vec3 ciel=air(d,s,1e5,T);
 // voile tres haut, fin et etire
 vec2 q=d.xz/(d.y+.09)*.9;float ci=texture(N,vec3(q.x*.10+q.y*.03+t*.00012,q.y*.030,.52)).r*.6+texture(N,vec3(q.x*.33,q.y*.10+t*.0002,.18)).r*.4;ci=rm(ci,.42,.84);ci*=ci*smoothstep(.02,.22,d.y)*.50;
 vec3 p0=vec3(0.,RT+.03,0.);vec3 so=tr(ep(vec3(0.,RT+1.9,0.),s))*20.;float mu=dot(d,s);vec3 zen=vec3(0.),_;zen=air(normalize(vec3(-s.x,1.1,-s.z)),s,1e5,_);ciel=mix(ciel,so*(.075+.12*pow(max(mu,0.),9.))+zen*.55,ci);
 float t0=sph(p0,d,RT+B0).y,t1=sph(p0,d,RT+B1).y;vec3 C=vec3(0.);float tv=1.,dm=0.,pd=0.;
 if(t0<95.){t1=min(t1,t0+14.);float gd=(t1-t0)/34.,pt=clamp(gd*.22,.034,.12),j0=hs(gl_FragCoord.xy+gr*17.31),x=t0+gd*j0;bool de=false;int vi=0;
  float ph=mix(.0796*(1.-.72*.72)/pow(1.+.72*.72-1.44*mu,1.5),.0796*(1.-.2*.2)/pow(1.+.04+.4*mu,1.5),.42);
  for(int i=0;i<84;i++){if(tv<.02||x>t1)break;vec3 p=p0+d*x;float h=(length(p)-RT-B0)/(B1-B0);if(!de){if(dens(p,h,false)>0.){de=true;vi=0;x=max(t0,x-gd*.9+pt*j0);}else x+=gd;continue;}float dt=pt,D=dens(p,h,true);if(D<=.001){if(++vi>7){de=false;x+=gd*.5;continue;}}else{vi=0;
    float o=0.,l=.075;vec3 z=p;for(int j=0;j<4;j++){z+=s*l;float k=(length(z)-RT-B0)/(B1-B0);if(k>0.&&k<1.)o+=dens(z,k,false)*l*.72;l*=2.15;}o*=19.;
    // trois rebonds de lumiere approches : le coeur garde de la clarte
    vec3 li=so*(exp(-o)*ph*1.45+exp(-o*.30)*mix(ph,.0796,.6)*.36+exp(-o*.10)*.0796*.20)*(1.-.45*exp(-D*9.))*2.5+mix(zen*.42+so*.0035,zen*.95,h)*.62;
    float ex=exp(-D*dt*19.);C+=tv*(1.-ex)*li;dm+=tv*(1.-ex)*x;pd+=tv*(1.-ex);tv*=ex;}x+=dt;}
  if(pd>0.){dm/=pd;vec3 Tb;vec3 A=air(d,s,dm,Tb);float f=exp(-dm*dm/2600.);C=mix(ciel*(1.-tv),C*Tb+A*(1.-tv),f);}}
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function dd(i,e,t){let n=await new Promise((E,k)=>{let L=new Image;L.onload=()=>E(L),L.onerror=k,L.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let E=0;E<r;E++){let k=E%12*r,L=(E/12|0)*r;for(let z=0;z<r;z++)for(let $=0;$<r;$++)a[E*r*r+z*r+$]=c[((L+z)*s.width+k+$)*4]}let l=new Br(a,r,r,r);l.format=jr,l.type=sn,l.minFilter=l.magFilter=Wt,l.wrapS=l.wrapT=l.wrapR=nn,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let E=new xn(Au,Tu,{type:Tn,minFilter:Wt,magFilter:Wt,depthBuffer:!1,generateMipmaps:!1});return E.texture.wrapS=nn,E.texture.wrapT=Cn,E},f=u(),h=u(),p=u(),x=0,T=0,v=0,d=0,M=new rn({depthTest:!1,depthWrite:!1,blending:_i,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:pv}),P=new mi,g=new rr(-1,1,1,-1,0,1),U=new Oe(new vt(2,2),M);U.frustumCulled=!1,P.add(U);let I=new rn({side:Kt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:p.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),m=new Oe(new zt(500,64,32),I);m.frustumCulled=!1,m.renderOrder=10;function y(){let E=x%is,k=x/is|0,L=Au/is,z=Tu/Ic,$=i.getRenderTarget(),A=i.autoClear;if(i.autoClear=!1,p.scissorTest=!0,p.scissor.set(E*L,k*z,L,z),p.viewport.set(0,0,Au,Tu),M.uniforms.av.value=h.texture,M.uniforms.t.value=d,M.uniforms.gr.value=T%8,M.uniforms.mel.value=T?.34:1,i.setRenderTarget(p),i.render(P,g),i.setRenderTarget($),i.autoClear=A,++x===is*Ic){x=0,T++;let F=f;return f=T>1?h:p,h=p,p=F,T===1&&(f=u()),d=v,I.uniforms.b.value=h.texture,I.uniforms.a.value=T>1?f.texture:h.texture,I.uniforms.f.value=0,!0}return I.uniforms.f.value=x/(is*Ic),!1}let R=null;return{voute:m,dome:I,m:M,carreau:y,get carte(){return h.texture},get cible(){return h},get cycles(){return T},avance(E){v+=E},temps(E){v=d=E},total:is*Ic}}var Eu=4.627578119180662,mv=-1.25,Ru={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},pd=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${Eu.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function md(i,e,t,n="clapot"){let r=await new Promise((M,P)=>{let g=new Image;g.onload=()=>M(g),g.onerror=P,g.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let M=0;M<24;M++)a.set(c.getImageData(M%6*s,(M/6|0)*s,s,s).data,M*s*s*4);let l=new nr(a,s,s,24);l.format=yn,l.type=sn,l.magFilter=Wt,l.minFilter=bi,l.generateMipmaps=!0,l.wrapS=l.wrapT=nn,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],p=[];for(let M=0;M<=f;M++)for(let P=0;P<=u;P++){let g=P/u*2-1,U=M/f;h.push(Math.sign(g)*(Math.abs(g)*34+Math.pow(Math.abs(g),5)*2400),0,-.02-U*42-Math.pow(U,5)*2600)}for(let M=0;M<f;M++)for(let P=0;P<u;P++){let g=M*(u+1)+P,U=g+u+1;p.push(g,g+1,U,U,g+1,U+1)}let x=new st;x.setAttribute("position",new $e(new Float32Array(h),3)),x.setIndex(p);let T=new rn({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new oe},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Xe},clair:{value:new Xe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${pd}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${mv.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${pd}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
// reflet de la digue
vec4 darse(vec3 o,vec3 d){vec4 r=vec4(0.);float t=1e4;vec2 A[3];A[0]=dig[0];A[1]=dig[1];A[2]=dig[2];for(int i=0;i<2;i++){vec2 e=A[i+1]-A[i],n=vec2(-e.y,e.x),q=A[i]-o.xz;float k=dot(d.xz,n),u=dot(q,n)/(abs(k)<1e-4?1e-4:k);if(u>0.&&u<t){vec3 h=o+d*u;float s=dot(h.xz-A[i],e)/dot(e,e),y=h.y;if(s>-.02&&s<1.03){float al=smoothstep(1.9,1.2,y);if(al>.01){t=u;r=vec4(mix(vec3(.075,.068,.056),vec3(.15,.135,.11),smoothstep(-1.,1.2,y)),al);}}}}
return r;}
// le navire vu par un rayon : coque puis conteneurs, sans rien redessiner
vec2 boi(vec3 o,vec3 d,vec3 a,vec3 b){vec3 i=1./d,u=(a-o)*i,v=(b-o)*i,m=min(u,v),M=max(u,v);return vec2(max(max(m.x,m.y),m.z),min(min(M.x,M.y),M.z));}
vec4 nav(vec3 o,vec3 d){vec2 h=boi(o,d,vec3(6.5,-2.,-17.3),vec3(74.,5.4,-1.2)),c=boi(o,d,vec3(2.9,6.5,-16.8),vec3(54.4,16.,-1.6));float t=1e4,al=0.;vec3 k=vec3(0.);
if(h.y>max(h.x,0.)){t=max(h.x,0.);al=smoothstep(0.,1.6,h.y-t)*smoothstep(6.5,7.5,o.x+d.x*t);}
float dn=dot(d.xz,vec2(-.416,.909)),u=dot(vec2(-9.5,-9.25)-o.xz,vec2(-.416,.909))/min(dn,-1e-4);if(dn<0.&&(u>0.||o.z>-12.)){u=max(u,0.);vec3 q=o+d*u;float ex=-7.2-4.6*pow(max(0.,q.y+1.25)/9.9,1.15),to=5.3+2.8*smoothstep(1.,-2.5,q.x),a1=smoothstep(-.5,.5,q.x-ex)*(1.-smoothstep(7.,8.,q.x))*smoothstep(.35,-.35,q.y-to);if(a1>.01){al=max(al,a1);t=min(t,u);}}
if(t<1e3){float y=o.y+d.y*t;k=mix(vec3(.020,.022,.024),vec3(.115,.022,.014)*(.75+.05*y),smoothstep(-.35,.1,y));k=mix(k,vec3(.17,.155,.14),.30*smoothstep(1.2,1.6,y)*smoothstep(4.3,3.9,y)*step(13.5,o.x+d.x*t)*step(o.x+d.x*t,42.));}
if(c.y>max(c.x,0.)&&c.x<t){t=c.x;float s=fract(sin(floor((o.x+d.x*t-2.9)/13.1)*7.+floor((o.y+d.y*t-6.6)/2.6)*31.)*437.);float a2=smoothstep(0.,1.6,c.y-c.x);k=mix(k,mix(vec3(.12,.045,.03),vec3(.04,.075,.11),s),a2);al=max(al,a2);}return vec4(k,al);}
// bord de la coque a la flottaison
float cot(float x){float u=clamp((x+7.2)/21.,0.,1.);return -9.25+8.1*(1.-pow(1.-u,1.55));}
vec3 ci(vec3 v){float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,max(.02,sqrt(e/1.5707963)));return mix(texture2D(ca,u),texture2D(cb,u),cf).rgb;}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;vec2 p=w.xz;
 vec3 a=va(p,14.,am.x,1.,0.,0.),b=va(p,61.,am.y,.83,.557,.37),c=D<45.?va(p,3.9,am.z,.6,-.8,.61)*exp(-D*.05):vec3(0.);
 // une vague plus petite qu'un point de l'ecran n'est plus dessinee : elle rend seulement le reflet plus doux. C'est ce qui evite le scintillement
 float fw=max(length(dFdx(p)),length(dFdy(p)));vec3 wi=exp(-pow(vec3(fw)/vec3(1.15,5.,.34),vec3(2.)));
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(Eu*Eu).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
 vec3 N=normalize(vec3(-S.x,1.,-S.y));float nv=max(dot(N,V),.012);N=normalize(N+V*max(0.,.02-dot(N,V)));
 float F=.02+.98*pow(1.-nv,5.*exp(-2.2*al))/(1.+14.*pow(al,1.5));
 // reflet : deux lectures etalees, comme une surface qui tremble
 vec3 R=reflect(-V,N);R.y=abs(R.y)+al*.35;R=normalize(R);float e0=asin(clamp(R.y,0.,1.)),az=atan(R.x,-R.z)/6.2831853+.5;vec2 u1=vec2(az,max(.02,sqrt((e0+al*.18)/1.5707963))),u2=vec2(az+al*.03,max(.02,sqrt(min(1.5707963,e0+al*1.25)/1.5707963)));vec3 r=mix(texture2D(ca,u1),texture2D(cb,u1),cf).rgb*.58+mix(texture2D(ca,u2),texture2D(cb,u2),cf).rgb*.42;
 float omb=1.;if(gau>.5&&w.x<-14.&&w.z>-110.){vec4 nd=darse(w,normalize(vec3(R.x,max(.02,R.y),R.z)));r=mix(r,nd.rgb,nd.a);}if(bat>.5){vec3 rb=normalize(vec3(R.x,max(.02,R.y),R.z));vec4 nb=nav(w,rb);r=mix(r,nb.rgb,nb.a);vec2 o1=boi(w,sol,vec3(-9.,-2.,-15.),vec3(74.,6.5,-2.)),o2=boi(w,sol,vec3(2.9,5.,-16.8),vec3(54.4,16.,-1.6));omb=1.-max(smoothstep(0.,2.,o1.y-max(o1.x,0.)),smoothstep(0.,2.,o2.y-max(o2.x,0.)));}
 // soleil : la pente exacte de pres, la statistique des vagues au loin
 vec3 H=normalize(V+sol);float nh=max(dot(N,H),0.),a2=max(al*al,.0030),q=nh*nh*(a2-1.)+1.;float G=a2/(3.1416*q*q);float fh=.02+.98*pow(1.-max(dot(V,H),0.),5.);vec3 so=vec3(1.,.52,.20)*2.6*min(G*fh/(4.*nv+.16),5.)*omb;
 // corps de l'eau : sombre en profondeur, verte et lumineuse dans les cretes traversees par le soleil
 float h=a.z+b.z,cr=clamp(.5+h/(2.6*(am.x+am.y)),0.,1.),dos=pow(max(dot(-V,normalize(vec3(sol.x,.0,sol.z)))*.5+.5,0.),2.);vec3 co=mix(prof,clair,cr*cr*(.16+.5*dos)*smoothstep(.0,.10,max(.034,am.x+am.y*.4))+.05);float dt=-w.z,ba=smoothstep(7.,.2,dt);
 if(voir>.01){float pr=mix(1.4,7.5,smoothstep(0.,-16.,w.z))+ .5*sin(p.x*.35)*cos(p.y*.5);vec3 rf=refract(-V,N,.75);vec2 f=p+rf.xz/max(.25,-rf.y)*pr;vec3 z=texture(W,vec3(f*.021,3.)).xyz,z2=texture(W,vec3(f*.085+.3,9.)).xyz;float ro=smoothstep(.44,.60,z.z+.35*(z2.z-.5));vec3 fo=mix(vec3(.40,.37,.27),vec3(.07,.085,.055),ro)*(.75+.6*z2.z);vec3 k1=texture(W,vec3(f*.16+t*.010,mod(floor(t*5.),24.))).xyz,k2=texture(W,vec3(f*.19-t*.012,mod(floor(t*5.)+7.,24.))).xyz;float cau=pow(1.-abs(k1.z-k2.z)*2.2,9.);fo*=.62+1.5*cau*exp(-pr*.16);vec3 ab=exp(-pr*(1.+1./max(.3,-rf.y))*vec3(.34,.060,.072));co=mix(co,fo*ab*.85+clair*.30*(1.-ab),voir);}
 // entre le quai et la coque : eau encaissee, verte et sombre, avec le mince filet de ciel qui danse dedans
 float fe=0.,dc=99.;if(bat>.5&&w.z>-18.){float cz=cot(w.x);dc=w.x<-7.2?length(vec2(w.x+7.2,w.z+9.25)):max(0.,w.z-cz);float dq=-w.z,lar=max(.1,-cz);fe=smoothstep(-11.,3.,w.x)*exp(-max(0.,lar-1.)*.12);co*=mix(1.,.16+.34*smoothstep(0.,2.2,min(dc,dq+.15)),fe);co*=1.+fe*clamp(dot(S,vec2(.5,.85))*4.,-.55,.9);F=mix(F,min(1.,F*2.4+.035),fe);r*=mix(1.,.45+.55*smoothstep(.0,.35,dc),step(.0,dc));}
 vec3 col=co*(1.-F)*1.15+r*F+so;
 // moutons et lisere d'ecume contre la pierre
 if(ecume>0.||dt<1.6){vec3 e1=texture(W,vec3(p*.11+t*.006,5.)).xyz,e2=texture(W,vec3(p*.43-t*.01,14.)).xyz;float mo=e1.z*.55+e2.z*.45;
 if(ecume>0.){float cs=(a.z/am.x*.55+b.z/am.y*.6)+ (e2.z-.5)*3.2+(e1.z-.5)*2.;float m=smoothstep(1.75,2.9,cs);float tr=smoothstep(.55,.72,mo)*smoothstep(.6,2.2,cs)*.35;col=mix(col,vec3(.86,.80,.74)*.95,clamp(m*.9+tr,0.,1.)*ecume*(1.-.5*per));}
 float lz=dt-.05-.16*bord*(.5+.5*sin(t*.5+p.x*.7+2.*sin(p.x*.23)))-h*1.2;float li=smoothstep(.42*bord,.0,lz+ (mo-.5)*1.5*bord);col=mix(col,vec3(.72,.68,.60),li*(.35+.5*step(.5,mo))*min(1.,bord));}if(bat>.5&&dc<1.2&&w.z>-10.){float e3=texture(W,vec3(p*.31+t*.004,8.)).z*.6+texture(W,vec3(p*1.1-t*.007,17.)).z*.4;float fi=smoothstep(.16,.0,dc+(e3-.5)*.5)*.38+smoothstep(.62,.74,e3)*.22*smoothstep(1.2,.2,dc)*fe;col=mix(col,vec3(.30,.31,.27),fi);}col*=mix(1.,.72,ba*.5);
 // fondu dans l'air de l'horizon : pas de ligne dure
 if(D>45.){float dd=D-45.;col=mix(col,ci(normalize(vec3(-V.x,.004,-V.z))),1.-exp(-dd*dd/(380.*380.)));}
 gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),v=M=>{let P=Ru[M],g=T.uniforms;g.am.value.set(...P.a),g.prof.value.setRGB(...P.prof),g.clair.value.setRGB(...P.clair);for(let U of["ecume","voir","bord","vit"])g[U].value=P[U]};v(n);let d=new Oe(x,T);return d.frustumCulled=!1,d.renderOrder=1,{mer:d,m:T,choix:v}}function pt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new st;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(f.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,x,u),l+=x}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=gd(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let T=0;T<o[u].length;++T)p.push(o[u][T][h]);let x=gd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(x)}}}return a}function gd(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?fn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new $e(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){let T=u.getComponent(h,x);c.setComponent(h+f,x,T)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var gv=new Float64Array(1),Xy=new Int32Array(gv.buffer);var xd={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},rs=-1.15,Cu=8.1,Ue=rs-Cu,vd=-1.25,Dn=5.2,Pu=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),xv=i=>Dn+2.9*(1-Pu(-2.2,1.2,i))+.5*(1-Pu(-12,-3,i)),ho=i=>{let e=Math.max(0,(i-vd)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function hr(i,e){let t=Math.min(1,Math.max(0,(e-vd)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-ho(e))/n)),s=1.55+1.25*t,o=Cu*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=Pu(60,74,i);return Math.min(Cu,o)*(1-c*(.34-.26*t))}var _d=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),Si=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",_d).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},wi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",_d).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function yd(i,e,t={}){let n=new Vt,r=S=>new Promise((b,re)=>n.load("quai/"+S+".webp?v=1",_e=>{_e.colorSpace=Ft,_e.anisotropy=Math.min(S.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),b(_e)},0,re)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new ft,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new Xe},c2:{value:new Xe},c3:{value:new Xe}},p=S=>{let b=xd[S]||xd.rouge;h.c1.value.set(b[0]),h.c2.value.set(b[1]),h.c3.value.set(b[2])};p(t.coque||"rouge");let x=96,T=16,v=[],d=[],M=[],P=S=>{let b=v.length/3;for(let re=0;re<=x;re++){let _e=re/x,pe=_e<.55?.24*_e/.55:.24+.76*(_e-.55)/.45;for(let Re=0;Re<=T;Re++){let we=Re/T,ve=-2.4+(Dn+2.4)*we,be;be=ho(ve)+(74-ho(ve))*pe,ve=-2.4+(xv(be)+2.4)*we,be=ho(ve)+(74+.07*(ve-2)-ho(ve))*pe,v.push(be,ve,Ue+S*hr(be,ve)),d.push((be+12)/86,(ve+2.5)/11.5)}}for(let re=0;re<x;re++)for(let _e=0;_e<T;_e++){let pe=b+re*(T+1)+_e,Re=pe+T+1;S>0?M.push(pe,Re,pe+1,pe+1,Re,Re+1):M.push(pe,pe+1,Re,pe+1,Re+1,Re)}};P(1),P(-1);{let S=v.length/3;for(let b=0;b<=T;b++){let re=-2.4+(Dn+2.4)*b/T,_e=74+.07*(re-2),pe=hr(74,re);for(let Re of[1,-1])v.push(_e,re,Ue+Re*pe),d.push((60+Re*pe)/86,(re+2.5)/11.5)}for(let b=0;b<T;b++){let re=S+b*2;M.push(re,re+1,re+2,re+2,re+1,re+3)}}let g=new st;g.setAttribute("position",new $e(new Float32Array(v),3)),g.setAttribute("uv",new $e(new Float32Array(d),2)),g.setIndex(M),g.computeVertexNormals();let U=new Et({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:Xt});U.onBeforeCompile=S=>{Object.assign(S.uniforms,h),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(S,f)};let I=new Oe(g,U);l.add(I);let m=[],y=[],R=new Xe,E=(S,b)=>{let re=S.attributes.position.count,_e=new Float32Array(re*3);R.set(b);for(let pe=0;pe<re;pe++)_e.set([R.r,R.g,R.b],pe*3);return S.setAttribute("color",new $e(_e,3)),S.deleteAttribute("uv"),S.index?S.toNonIndexed():S},k=(S,b,re,_e,pe,Re,we,ve=m)=>{let be=new Mt(b-S,_e-re,Re-pe);be.translate((S+b)/2,(re+_e)/2,(pe+Re)/2),ve.push(E(be,we))},L=new wt,z=new oe(0,1,0),$=(S,b,re,_e,pe=6)=>{let Re=new oe(...S),we=new oe(...b).sub(Re),ve=we.length(),be=new Ze(re,re,ve,pe,1);be.applyQuaternion(L.setFromUnitVectors(z,we.normalize())),be.translate((S[0]+b[0])/2,(S[1]+b[1])/2,(S[2]+b[2])/2),m.push(E(be,_e))},A="#d9d4c6",F="#5c6266",q="#5a2c22",G="#17191b",K="#c08a1e",j=(S,b,re=A,_e=1.5,pe=1.05)=>{for(let Re=0;Re<S.length-1;Re++){let[we,ve]=S[Re],[be,Ne]=S[Re+1],ze=Math.hypot(be-we,Ne-ve),ae=Math.max(1,Math.round(ze/_e));for(let Te=0;Te<=ae;Te++){let Ie=we+(be-we)*Te/ae,Fe=ve+(Ne-ve)*Te/ae;$([Ie,b,Fe],[Ie,b+pe,Fe],.022,re,4)}for(let Te of[.38,.72,1.05])$([we,b+Te*pe,ve],[be,b+Te*pe,Ne],Te>1?.026:.016,re,4)}};{let S=[],b=[],re=(pe,Re,we,ve,be)=>{let Ne=S.length/3;for(let ze=0;ze<=ve;ze++){let ae=pe+(Re-pe)*ze/ve,Te=hr(ae,we)-.05;S.push(ae,we,Ue+Te,ae,we,Ue-Te)}for(let ze=0;ze<ve;ze++){let ae=Ne+ze*2;b.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3)}};re(-11.1,-2.3,7,26),re(-2.6,74,Dn,44);let _e=new st;_e.setAttribute("position",new $e(new Float32Array(S),3)),_e.setIndex(b),_e.computeVertexNormals(),m.push(E(_e.toNonIndexed(),q))}k(-2.4,-2.25,Dn,7.02,Ue-hr(-2.45,5.2)+.12,Ue+hr(-2.45,5.2)-.12,A),k(2.4,55.2,Dn,6.5,Ue-6.4,Ue+6.4,"#3c4246");let Y=[2.9,16,29.1,42.2],Z=12.19,ie=2.59;for(let S of Y){for(let b of[S+.15,S+Z-.15])for(let re of[1,-1])k(b-.16,b+.16,Dn,6.6,Ue+re*7.35-.16,Ue+re*7.35+.16,F),$([b,Dn,Ue+re*6.5],[b,6.5,Ue+re*7.3],.05,F,4);k(S,S+Z,6.48,6.6,Ue-7.5,Ue+7.5,F)}for(let S of[15.1,28.2,41.3]){for(let b=0;b<=6;b++)k(S+.38,S+.52,Dn,11.6,Ue-7.5+b*2.5-.07,Ue-7.5+b*2.5+.07,F);for(let b of[6.6,9.1,11.6])k(S+.12,S+.78,b-.08,b,Ue-7.6,Ue+7.6,F);j([[S+.45,Ue+7.6],[S+.45,Ue-7.6]],11.6,K,2.5)}j([[1.3,rs-.12],[43.4,rs-.12]],Dn,A,1.55),j([[47.2,rs-.12],[62,rs-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],Dn,A,1.55);for(let S of[1,-1]){let b=new Ze(.55,.55,1.2,18);b.rotateX(Math.PI/2),b.translate(-4.4,7.75,Ue+S*1.5),m.push(E(b,"#3c5a4a")),k(-5.1,-3.7,7,7.35,Ue+S*1.5-.75,Ue+S*1.5+.75,F);for(let re of[0,.55])$([-7.6+re,7,Ue+S*2.2],[-7.6+re,7.55,Ue+S*2.2],.14,G,10)}$([-6.3,7,Ue],[-6.3,15.5,Ue],.16,A,10),$([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,A),k(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,G),$([-6.3,13.5,Ue],[-2.5,7,Ue],.05,A);{let re=Ue+hr(-5.6,5.55),_e=new Ze(.55,.6,.3,18);_e.rotateX(Math.PI/2),_e.rotateX(.42),_e.rotateY(-.52),_e.translate(-5.6,5.55,re-.02),m.push(E(_e,"#2a2d30")),$([-5.6,5.55+.25,re+.16],[-5.6-.05,5.55-.9,re-.16],.13,G,8),$([-5.6-.75,5.55-.72,re-.24],[-5.6+.62,5.55-.85,re+.18],.17,G,8),$([-5.6-.75,5.55-.72,re-.24],[-5.6-.85,5.55-.05,re-.08],.1,G,6),$([-5.6+.62,5.55-.85,re+.18],[-5.6+.72,5.55-.15,re+.3],.1,G,6)}let B=56.2,J=65.4,ne=7.1;[[5.2,ne],[7.9,ne],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([S,b],re)=>{k(B+(re>1?.5:0),J-re*.25,S,S+2.7,Ue-b,Ue+b,A),k(B-.35+(re>1?.5:0),J+.7-re*.25,S+2.6,S+2.74,Ue-b-.75,Ue+b+.75,"#b9b5a8"),re<4&&j([[J+.6-re*.25,Ue+b+.7],[B-.3+(re>1?.5:0),Ue+b+.7]],S+2.74,A,1.6);for(let _e=0;_e<4;_e++){let pe=B+1.35+(re>1?.4:0)+_e*1.95;k(pe,pe+.62,S+1.15,S+1.95,Ue+b-.02,Ue+b+.035,"#0d1216",y),k(pe-.07,pe+.69,S+1.08,S+2.02,Ue+b-.02,Ue+b+.022,"#9f9b8f")}for(let _e=0;_e<6;_e++){let pe=Ue-b+1+_e*2.25;k(B+(re>1?.5:0)-.035,B+(re>1?.5:0)+.02,S+1.15,S+1.95,pe,pe+.7,"#0d1216",y)}}),k(B+.2,J-2.6,18.7,21.5,Ue-5.6,Ue+5.6,A),k(B+.1,J-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",y);for(let S=0;S<=10;S++)k(B+.05,B+.14,19.7,20.8,Ue-5.66+S*1.13-.05,Ue-5.66+S*1.13+.05,A);for(let S=0;S<=5;S++)k(B+.15+S*1.32,B+.25+S*1.32,19.7,20.8,Ue+5.6,Ue+5.69,A);k(B-.1,J-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),k(B+.3,B+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let S of[1,-1])k(B+.35,B+.42,18.7,19.8,Ue+S*5.6+(S>0?0:-3.1),Ue+S*5.6+(S>0?3.1:0),A),k(B+.35,B+2.55,18.7,19.8,Ue+S*8.66-.03,Ue+S*8.66+.03,A),$([B+1.4,16,Ue+S*6.6],[B+1.4,18.56,Ue+S*8.3],.09,A);j([[J-2.3,Ue+5.8],[B,Ue+5.8],[B,Ue-5.8]],21.66),$([B+3.2,21.6,Ue],[B+3.2,28.5,Ue],.2,A,10);for(let[S,b]of[[24.2,1.7],[26.4,1.2]])$([B+3.2,S,Ue-b],[B+3.2,S,Ue+b],.06,A),k(B+2.3,B+2.55,S+.25,S+.47,Ue-b,Ue+b,"#e9e4d8"),$([B+2.42,S,Ue],[B+2.42,S+.25,Ue],.1,F);for(let S of[1,-1])$([B+3.2,27,Ue],[B+5.2,21.6,Ue+S*1.6],.05,A);for(let[S,b,re]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])$([B+S,21.6,Ue+b],[B+S,21.6+re,Ue+b],.025,A,4);k(66.6,70.2,Dn,14.2,Ue-2.4,Ue+2.4,A),k(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),k(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let S of[-.8,0,.8])$([68.3,19,Ue+S],[68.5,20,Ue+S],.22,G,10);{let S=new Ze(.95,.95,4.4,16);S.scale(1,1,1),S.rotateZ(Math.PI/2),S.translate(61,9.4,Ue+8.55);let b=E(S,"#c4561c");k(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),m.push(b);for(let re of[59.3,62.7])$([re,7.9,Ue+7.1],[re,11.6,Ue+8.5],.11,A),$([re,11.6,Ue+8.5],[re,10.2,Ue+8.55],.03,G,4);for(let re of[-1,1]){let _e=new Ze(.25,.95,1,16);_e.rotateZ(-re*Math.PI/2),_e.translate(61+re*2.7,9.4,Ue+8.55),m.push(E(_e,"#c4561c"))}}{let S=[45.6,5.1,-.55],b=[35.4,.28,.55];for(let re of[0,.8]){$([S[0],S[1],S[2]+re],[b[0],b[1],b[2]+re],.07,"#a9adb0"),$([S[0],S[1]+1,S[2]+re],[b[0],b[1]+1,b[2]+re],.03,"#a9adb0");for(let _e=0;_e<=8;_e++){let pe=_e/8,Re=S[0]+(b[0]-S[0])*pe,we=S[1]+(b[1]-S[1])*pe,ve=S[2]+(b[2]-S[2])*pe+re;$([Re,we,ve],[Re,we+1,ve],.022,"#a9adb0",4)}}for(let re=0;re<30;re++){let _e=(re+.5)/30,pe=S[0]+(b[0]-S[0])*_e,Re=S[1]+(b[1]-S[1])*_e,we=S[2]+(b[2]-S[2])*_e;k(pe-.13,pe+.13,Re-.02,Re+.02,we,we+.8,"#777c80")}k(45.3,47.2,5.1,5.2,rs-.3,.3,F)}for(let S=-15;S<70;S+=8.5)if(S>-4){let b=new Ze(.5,.5,2.1,16);b.rotateZ(Math.PI/2),b.translate(S,-.55,-.58),m.push(E(b,"#131313"))}let V=[-16.5,-5.5,12.5,27.5];for(let S of V){let b=new qn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(re=>new Pe(...re)),40);b.translate(S,0,.78),m.push(E(b,"#4a4f52"));{let re=new Ze(.308,.3,.05,40);re.translate(S,.7,.78),m.push(E(re,"#c9921f"))}k(S-.42,S+.42,0,.035,.36,1.2,"#33302c")}let w=new Et({vertexColors:!0,roughness:.62,side:Xt});w.onBeforeCompile=S=>{S.uniforms.cq={value:s},S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(S,f)};let H=new Oe(pt(m),w);l.add(H);let N=new Et({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});N.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let W=new Oe(pt(y),N);l.add(W);let ce=.036,Q=[],se=(S,b,re,_e,pe=1)=>{let we=.2+ce,ve=S[0]-b,be=S[2]-.78,Ne=Math.hypot(ve,be),ze=Math.atan2(be,ve)+pe*Math.acos(we/Ne),ae=[b+Math.cos(ze)*we,re,.78+Math.sin(ze)*we],Te=[];for(let He=0;He<=18;He++){let Be=1-Math.pow(1-He/18,1.6);Te.push(new oe(S[0]+(ae[0]-S[0])*Be,S[1]+(ae[1]-S[1])*Be-_e*4*Be*(1-Be),S[2]+(ae[2]-S[2])*Be))}let Ie=46,Fe=2.85;for(let He=1;He<=Ie;He++){let Be=He/Ie,it=ze+pe*Be*Fe*6.2832,Dt=re-Be*Fe*ce*2.02;Te.push(new oe(b+Math.cos(it)*we,Dt,.78+Math.sin(it)*we))}let Ge=ze+pe*Fe*6.2832,We=re-Fe*ce*2.02;for(let[He,Be,it]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new oe(b+Math.cos(Ge+pe*He)*(we+it),Math.max(ce+.02,We+Be),.78+Math.sin(Ge+pe*He)*(we+it)));let et=new vi(new Ln(Te,!1,"centripetal"),230,ce,8),Le=et.attributes.uv,ct=new Float32Array(Le.count*3);for(let He=0;He<Le.count;He++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(He)*12.566));ct.set([.5*Be,.4*Be,.25*Be],He*3)}et.setAttribute("color",new $e(ct,3)),et.userData.l=1,Q.push(et.toNonIndexed());{let He=Te[Te.length-1],Be=new zt(ce*1.12,10,8);Be.translate(He.x,He.y,He.z);let it=Be.attributes.uv;for(let Jt=0;Jt<it.count;Jt++)it.setXY(Jt,0,0);let Dt=new Float32Array(it.count*3);for(let Jt=0;Jt<it.count;Jt++)Dt.set([.1,.085,.06],Jt*3);Be.setAttribute("color",new $e(Dt,3)),Q.push(Be.toNonIndexed())}},te=S=>Ue+hr(S,7.3)+.05;se([-9.2,7.25,te(-9.2)],-16.5,.55,.55),se([-8.6,7.25,te(-8.6)],-16.5,.325,.8),se([-3.4,7.25,te(-3.4)],-5.5,.5,.12),se([-2.2,7.2,te(-2.2)],12.5,.5,.6,-1);let ee=new Oe(pt(Q),(()=>{let S=new Et({vertexColors:!0,roughness:.95});return S.onBeforeCompile=b=>{b.vertexShader=b.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),Si(b,f)},S})());l.add(ee);let le=new Mt(Z,ie,2.44),de=le.attributes.uv,_={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},O=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((S,b)=>{let[re,_e,pe,Re]=_[S];for(let we=0;we<4;we++){let ve=b*4+we,be=de.getX(ve),Ne=de.getY(ve);de.setXY(ve,(re+1+be*(pe-2))/2048,1-(_e+1+(1-Ne)*(Re-2))/1024),b<2?O[ve*2]=256/2048:b>3&&(O[ve*2+1]=-256/1024)}}),le.setAttribute("saut",new $e(O,2));let D=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],ue=7,C=()=>(ue=ue*16807%2147483647)/2147483647,fe=[],ye=[3,4,5,5];Y.forEach((S,b)=>{for(let re=0;re<6;re++){let _e=ye[b]-(C()<.3?1:0);re===0&&(_e=[2,4,3,5][b]);for(let pe=0;pe<_e;pe++)fe.push([S,6.6+pe*(ie+.012),Ue+7.5-1.25-re*2.5])}});let Me=new Et({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});Me.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(S,f)};let xe=new on(le,Me,fe.length),De=new Float32Array(fe.length*4),ge=new je;return fe.forEach(([S,b,re],_e)=>{let pe=C()*4|0,Re=pe===0?[1,8,0][C()*3|0]:pe===1?[2,6,7][C()*3|0]:C()*D.length|0;R.set(D[Re]).multiplyScalar(.8+.4*C()),De.set([R.r,R.g,R.b,pe],_e*4),ge.makeTranslation(S+Z/2+(C()-.5)*.03,b+ie/2,re+(C()-.5)*.03),xe.setMatrixAt(_e,ge)}),le.setAttribute("teinte",new gi(De,4)),xe.frustumCulled=!1,l.add(xe),l.traverse(S=>{S.isMesh&&(S.castShadow=S.receiveShadow=!0,S.renderOrder=-1)}),W.castShadow=!1,{pile:S=>{let b=le.clone(),re=new on(b,Me,S.length),_e=new Float32Array(S.length*4);return S.forEach(([pe,Re,we,ve],be)=>{let Ne=C()*4|0;R.set(D[C()*D.length|0]).multiplyScalar(.8+.4*C()),_e.set([R.r,R.g,R.b,Ne],be*4),ge.makeRotationY(ve||0).setPosition(pe,Re+ie/2,we),re.setMatrixAt(be,ge)}),b.setAttribute("teinte",new gi(_e,4)),re.computeBoundingSphere(),re.castShadow=re.receiveShadow=!0,re},G:l,BO:V,vitres:W,pieces:H,cq:s,couleur:p,n:fe.length,tri:()=>l.children.reduce((S,b)=>S+(b.geometry.index?b.geometry.index.count:b.geometry.attributes.position.count)/3*(b.count||1),0)}}async function Md(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new ft,f=[],h=[],p=new Xe,x=11,T=()=>(x=x*16807%2147483647)/2147483647,v=(J,ne)=>{let he=J.attributes.position.count,V=new Float32Array(he*3);p.set(ne);for(let w=0;w<he;w++)V.set([p.r,p.g,p.b],w*3);return J.setAttribute("color",new $e(V,3)),J.deleteAttribute("uv"),J.index?J.toNonIndexed():J},d=(J,ne,he,V,w,H,N,W=f)=>{let ce=new Mt(ne-J,V-he,H-w);ce.translate((J+ne)/2,(he+V)/2,(w+H)/2),W.push(v(ce,N))},M=new wt,P=new oe(0,1,0),g=(J,ne,he,V,w=6,H=he)=>{let N=new oe(...J),W=new oe(...ne).sub(N),ce=W.length(),Q=new Ze(H,he,ce,w,1);Q.applyQuaternion(M.setFromUnitVectors(P,W.normalize())),Q.translate((J[0]+ne[0])/2,(J[1]+ne[1])/2,(J[2]+ne[2])/2),f.push(v(Q,V))},U=(J,ne,he,V,w,H,N=Math.PI)=>{let W=document.createElement("canvas");W.width=512,W.height=Math.round(512*ne/J);let ce=W.getContext("2d");he(ce,W.width,W.height);let Q=new qt(W);Q.colorSpace=_t,Q.anisotropy=4;let se=new Et({map:Q,roughness:.6});se.onBeforeCompile=ee=>e(ee,t);let te=new Oe(new vt(J,ne),se);te.rotation.y=N,te.position.set(V,w,H),u.add(te)},I=(J,ne,he,V,w,H)=>{J.fillStyle=H,J.font=`700 ${w}px Oswald`,J.textAlign="center",J.textBaseline="middle",J.fillText(ne,he,V)};try{await document.fonts.load("700 40px Oswald")}catch{}let m=[],y=(J,ne,he)=>m.push([J,ne,he]),R="#6f777b",E=33.6,k=[],L=[],z=[],$=[],A=[],F=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],q=(J,ne,he,V,w,H,N,W)=>{let ce=new oe(...J),Q=new oe(...ne).sub(ce).cross(new oe(...he).sub(ce)).normalize();for(let[se,te]of[[J,V],[ne,w],[he,H]])k.push(...se),L.push(...te),z.push(N.r,N.g,N.b),$.push(W),A.push(Q.x,Q.y,Q.z)},G=(J,ne,he,V,w,H,N,W)=>{q(J,ne,he,[0,0],[w,0],[w,H],N,W),q(J,he,V,[0,0],[w,H],[0,H],N,W)},K=(J,ne,he,V,w,H=0)=>{let N=new Xe(F[T()*F.length|0]).lerp(new Xe("#a39c92"),.35).multiplyScalar(.4+.2*T()),W=1+Math.floor(T()*90),ce=new Xe("#a65a3c").lerp(new Xe("#8a7566"),.35).multiplyScalar(.42+.25*T()),Q=J+he,se=ne+V,te=H+w;G([Q,H,ne],[J,H,ne],[J,te,ne],[Q,te,ne],he,w,N,W),G([J,H,ne],[J,H,se],[J,te,se],[J,te,ne],V,w,N,W),G([Q,H,se],[Q,H,ne],[Q,te,ne],[Q,te,se],V,w,N,W);let ee=.5,le=1.1+V*.1,de=ne+V/2;if(G([Q+ee,te-.1,ne-ee],[J-ee,te-.1,ne-ee],[J-ee,te+le,de],[Q+ee,te+le,de],he,1,ce,-W),G([J-ee,te-.1,se+ee],[Q+ee,te-.1,se+ee],[Q+ee,te+le,de],[J-ee,te+le,de],he,1,ce,-W),q([J,te,ne],[J,te,se],[J,te+le,de],[0,0],[0,0],[0,0],N,-.5),q([Q,te,se],[Q,te,ne],[Q,te+le,de],[0,0],[0,0],[0,0],N,-.5),T()<.7){let _=new Xe("#b98d6e"),O=J+he*(.2+.6*T());G([O+1.1,te,de-.3],[O,te,de-.3],[O,te+le+1.1,de-.3],[O+1.1,te+le+1.1,de-.3],1,1,_,-.5)}};for(let[J,ne,he,V]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let w=-J*1.55;for(;w<J*1.55;){let H=(8+T()*9)*V;T()>.06&&K(w,J+T()*3,H-.05,12,he*(.72+.5*T()),ne),w+=H}}let j=new st;for(let[J,ne,he]of[["position",k,3],["uv",L,2],["color",z,3],["graine",$,1],["normal",A,3]])j.setAttribute(J,new $e(new Float32Array(ne),he));let Y=new Et({vertexColors:!0,roughness:.9});Y.onBeforeCompile=J=>{J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(J,t),r(J,46e3)};let Z=new Oe(j,Y);l||u.add(Z);{let J=[],ne=[],V=ee=>62*Math.exp(-Math.pow((ee+70)/85,2))+36*Math.exp(-Math.pow((ee-190)/120,2))+30*Math.exp(-Math.pow((ee+330)/130,2))+5*Math.sin(ee*.045)+2.6*Math.sin(ee*.13+1)+14;for(let ee=0;ee<=120;ee++){let le=-520+1040*ee/120;J.push(le,-2,232,le,V(le)*.55,262,le,V(le),310)}for(let ee=0;ee<120;ee++)for(let le=0;le<2;le++){let de=ee*3+le;ne.push(de,de+1,de+3,de+3,de+1,de+4)}let w=new st;w.setAttribute("position",new $e(new Float32Array(J),3)),w.setIndex(ne),w.computeVertexNormals();let H=[];H.push(v(w,"#5d6147"));let N=(ee,le,de,_,O,D,ue)=>d(ee,le,de,_,O,D,ue,H),W=-70,ce=78;N(W-16,W+16,ce-8,ce+1,300,318,"#7d7263"),N(W-5,W+12,ce,ce+11,303,313,"#8f8474"),N(W-11,W-5,ce,ce+27,304,312,"#948977");let Q=new Ze(.6,3.1,5,10);Q.translate(W-8,ce+29.5,308),H.push(v(Q,"#c9b48c")),N(W-8.7,W-7.3,ce+32,ce+38,307.3,308.7,"#d9a441");let se=new Wn(5.2,2);se.scale(1,1.1,1),se.translate(W+7,ce+11,308),H.push(v(se,"#a9a79c"));let te=new Et({vertexColors:!0,roughness:1,side:Xt});te.onBeforeCompile=ee=>{e(ee,t),r(ee,12e4)},u.add(new Oe(pt(H),te))}if(i==="a"){if(!c){let ne=new vt(420,32);ne.rotateX(-Math.PI/2),ne.translate(0,.012,50.2);let he=new Et({map:s,roughness:.9});he.onBeforeCompile=N=>{N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(N,t),r(N,6e4)};let V=new Oe(ne,he);if(u.add(V),d(-210,210,0,.14,38.8,39.05,"#8d8479"),d(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let N=[-11.2,-3.6];for(let[Q,se]of[[-80,N[0]-.3],[N[1]+.3,80]]){d(Q,se,0,.42,E-.14,E+.14,"#67625a");let te=Math.round((se-Q)/2.6);for(let D=0;D<=te;D++){let ue=Q+(se-Q)*D/te;g([ue,.3,E],[ue,2.9,E],.036,R,8),g([ue,2.9,E],[ue,3.25,E+.3],.024,R,5)}for(let D of[.5,1.7,2.86])g([Q,D,E],[se,D,E],.018,R,5);for(let D of[.25,.6,.95])g([Q,2.9+.35*D,E+.3*D],[se,2.9+.35*D,E+.3*D],.008,"#8d9397",4);let ee=se-Q,le=new vt(ee,2.4),de=le.attributes.uv;for(let D=0;D<de.count;D++)de.setXY(D,de.getX(D)*ee,de.getY(D)*2.4);le.translate(0,1.68,0),le.translate((Q+se)/2,0,E);let _=new Et({color:"#8f989c",roughness:.5,transparent:!0,side:Xt,depthWrite:!1});_.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(D,t)};let O=new Oe(le,_);O.renderOrder=20,u.add(O)}for(let Q of N)d(Q-.3,Q+.3,0,3.1,E-.3,E+.3,"#6f675c"),d(Q-.37,Q+.37,3.1,3.24,E-.37,E+.37,"#7d7467");let W=N[0]+.35,ce=N[1]-.35;for(let Q of[.18,1.2,2.55])d(W,ce,Q-.05,Q+.05,E-.04,E+.04,"#2f4d5e");for(let Q of[W,(W+ce)/2,ce])d(Q-.05,Q+.05,.13,2.6,E-.04,E+.04,"#2f4d5e");for(let Q=W+.16;Q<ce;Q+=.16)g([Q,.2,E],[Q,2.55,E],.014,"#37596c",5);U(1.5,.9,(Q,se,te)=>{Q.fillStyle="#e7e2d4",Q.fillRect(0,0,se,te),Q.fillStyle="#8a2a1e",Q.fillRect(0,0,se,te*.34),I(Q,"QUAI 3",se/2,te*.18,80,"#f2ecdd"),I(Q,"ACC\xC8S R\xC9SERV\xC9",se/2,te*.55,64,"#23282c"),I(Q,"AUX DOCKERS",se/2,te*.82,64,"#23282c")},(W+ce)/2+1.9,1.75,E-.06)}let w=-1.6,H=36.2;d(w,w+2.8,0,.16,H,H+2.6,"#67625a"),d(w+.08,w+2.72,.16,1.05,H+.08,H+2.52,"#9c9686"),d(w+.08,w+2.72,2.25,2.55,H+.08,H+2.52,"#9c9686"),d(w-.2,w+3,2.55,2.68,H-.25,H+2.85,"#8a2a1e");for(let N of[w+.08,w+1.36,w+2.62])d(N,N+.1,1.05,2.25,H+.08,H+.18,"#9c9686");d(w+.14,w+2.66,1.05,2.25,H+.12,H+2.48,"#1a1d1f",h),g([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let N=0;N<9;N++)g([-3.2-N*.75,1,37],[-3.95-N*.75,1,37],.045,N%2?"#a52a1c":"#e9e4d8",8);g([-9.9,0,37],[-9.9,.95,37],.05,R);for(let[N,W]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let ce=W<45?1:-1;g([N,0,W],[N,7.2,W],.085,"#3c4448",8,.05),g([N,7.1,W],[N,7.5,W+ce*1.5],.04,"#3c4448",6),d(N-.14,N+.14,7.42,7.54,W+ce*1.35,W+ce*2,"#3c4448"),y(N,7.38,W+ce*1.7)}}let J=(ne,he,V)=>{g([ne,0,he],[ne+.5,V*.72,he],.2,"#4b3a2c",7,.13);for(let w=0;w<4;w++){let H=w*1.57+T();g([ne+.5,V*.68,he],[ne+.5+Math.cos(H)*1.7,V*.9,he+Math.sin(H)*1.5],.07,"#4b3a2c",5,.04)}for(let w=0;w<34;w++){let H=.45+T()*.65,N=new Wn(H,1),W=N.attributes.position,ce=N.attributes.normal;for(let te=0;te<W.count;te++){let ee=Math.round(W.getX(te)/H*9),le=Math.round(W.getY(te)/H*9),de=Math.round(W.getZ(te)/H*9),_=.72+.5*Math.abs(Math.sin(ee*1.7+le*3.1+de*2.3+w)),O=Math.hypot(ee,le,de)||1;W.setXYZ(te,W.getX(te)*_,W.getY(te)*_*.55,W.getZ(te)*_),ce.setXYZ(te,ee/O,le/O+.25,de/O)}let Q=T()*6.28,se=Math.sqrt(T())*2.9;N.translate(ne+.5+Math.cos(Q)*se,V*.95+T()*.75-se*.13,he+Math.sin(Q)*se),f.push(v(N,["#2b361f","#38442a","#434c2c","#323c22"][T()*4|0]))}};a||(J(-29,58.6,9),J(-17.5,59,10.5),J(8.5,58.7,9.6),J(13.5,60,8.4),J(29,58.8,10.2),J(-44,59,9),J(44,59,9.6))}else{let J=te=>new Promise((ee,le)=>new Vt().load("quai/"+te+".webp?v=1",de=>{de.colorSpace=Ft,de.wrapS=$t,de.anisotropy=4,ee(de)},0,le)),[ne,he]=await Promise.all([J("mur"),J("mur_r")]),V=160,w=4.6,H=[-11.4,-4.2],N=[];for(let[te,ee,le]of[[-80,H[0],0],[H[1],80,0],[H[0],H[1],3.55]]){let de=new vt(ee-te,w-le);de.rotateY(Math.PI);let _=de.attributes.uv;de.translate((te+ee)/2,(w+le)/2,E);for(let O=0;O<_.count;O++)_.setXY(O,(-de.attributes.position.getX(O)+80)/18,de.attributes.position.getY(O)/w);N.push(de)}let W=(te,ee,le,de)=>{let _=new Mt(ee-te,le,.3+E-de);_.translate((te+ee)/2,le/2,(de+E+.3)/2);let O=_.attributes.uv,D=_.attributes.position;for(let ue=0;ue<O.count;ue++)O.setXY(ue,(D.getX(ue)+D.getZ(ue)*.6+te*2.7)/18,Math.min(.935,D.getY(ue)/w));N.push(_)};for(let te=-77;te<80;te+=7.6){let ee=te+.6;ee>H[0]-.9&&ee<H[1]+.9||W(ee-.32,ee+.32,4.6,E-.22)}for(let te of H)W(te-.32,te+.32,4.95,E-.26);let ce=new Et({map:ne,normalMap:he,normalScale:new Pe(1,1),roughness:.92});ce.onBeforeCompile=te=>{te.uniforms.gra={value:s},te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(te,t)};let Q=new Oe(pt(N),ce);u.add(Q),d(-80,80,4.6,4.74,E-.12,E+.5,"#6e6658");for(let te=0;te<18;te++){let ee=H[0]+.32+te*(H[1]-H[0]-.64)/18,le=ee+(H[1]-H[0]-.64)/18;d(ee+.012,le-.012,.08,3.5,E+(te%2?.1:.13),E+.2,"#2c5a63")}for(let te of[.35,1.8,3.3])d(H[0]+.32,H[1]-.32,te-.07,te+.07,E+.03,E+.14,"#264d55");d((H[0]+H[1])/2-.04,(H[0]+H[1])/2+.04,.08,3.5,E,E+.14,"#1e3d44"),g([(H[0]+H[1])/2-.5,1.3,E-.02],[(H[0]+H[1])/2+.5,1.3,E-.02],.03,"#1b1d1f"),U(2.5,.8,(te,ee,le)=>{te.fillStyle="#8a2a1e",te.fillRect(0,0,ee,le),I(te,"QUAI 3",ee/2,le*.53,120,"#f0e8d6")},(H[0]+H[1])/2,4.08,E-.03);for(let te of[-16.5,-1.2,6.4,14,21.6]){g([te,3.75,E],[te,3.95,E-.55],.025,"#24282a");let ee=new Ze(.06,.24,.2,14);ee.translate(te,3.86,E-.6),f.push(v(ee,"#24404a")),y(te,3.76,E-.6)}g([10.9,0,E-.09],[10.9,4.5,E-.09],.06,"#5d4a3a",8),g([-19,0,E-.09],[-19,4.5,E-.09],.06,"#5d4a3a",8);let se=(te,ee,le)=>{for(let de=0;de<le;de++){let _=de*.15,O=(T()-.5)*.08;for(let D=0;D<6;D++)d(te+O+D*.205,te+O+D*.205+.15,_+.12,_+.145,ee,ee+.8,"#8a6a45");for(let D of[0,.36,.7])d(te+O,te+O+1.18,_+.02,_+.12,ee+D,ee+D+.09,"#6f5435")}};se(2.2,32.55,7),se(3.6,32.5,4)}let ie=n.clone();ie.onBeforeCompile=n.onBeforeCompile;let B=new Oe(pt(f.length?f:[v(new Mt(.01,.01,.01),"#000")]),ie);if(B.castShadow=B.receiveShadow=!0,u.add(B),h.length){let J=new Et({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});J.onBeforeCompile=ne=>e(ne,t),u.add(new Oe(pt(h),J))}if(m.length){let J=m.map(([ne,he,V])=>{let w=new Wn(i==="a"?.16:.1,1);return w.scale(1,.45,1),w.translate(ne,he,V),v((w.index,w),"#ffffff")});u.add(new Oe(pt(J),new Ot({color:new Xe(6,3.6,1.5)})))}return u.children.forEach(J=>{J.material.isMeshStandardMaterial&&J!==Z&&(J.receiveShadow=!0)}),Z.renderOrder=2,u}var ut=33.6,Nn=[-11.2,-3.6];async function bd({leger:i,cube:e,usure:t,grain:n}){let r=new ft,s=[],o=[],c=new Xe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(G,K,j=0)=>{let Y=G.attributes.position.count,Z=new Float32Array(Y*4);c.set(K);for(let ie=0;ie<Y;ie++)Z.set([c.r,c.g,c.b,j],ie*4);return G.setAttribute("peint",new $e(Z,4)),G.deleteAttribute("uv"),G.index?G.toNonIndexed():G},f=(G,K,j,Y,Z,ie,B,J=0)=>{let ne=new Mt(K-G,Y-j,ie-Z);ne.translate((G+K)/2,(j+Y)/2,(Z+ie)/2),s.push(u(ne,B,J))},h=new wt,p=new oe(0,1,0),x=(G,K,j,Y,Z=6,ie=0)=>{let B=new oe(...G),J=new oe(...K).sub(B),ne=J.length(),he=new Ze(j,j,ne,Z,1);he.applyQuaternion(h.setFromUnitVectors(p,J.normalize())),he.translate((G[0]+K[0])/2,(G[1]+K[1])/2,(G[2]+K[2])/2),s.push(u(he,Y,ie))},T=G=>new Promise((K,j)=>new Vt().load("quai/"+G+".webp?v=1",Y=>{Y.colorSpace=Ft,Y.wrapS=$t,Y.anisotropy=4,K(Y)},0,j)),[v,d]=await Promise.all([T("mur"),T("mur_r")]),M=(G,K,j,Y,Z,ie,B,J=0,ne=.018)=>{let he=K-G,V=Y-j,w=ie-Z,H=[],N=[],W=[],ce=(le,de,_,O,D,ue,C)=>{let fe=H.length/3;for(let[ye,Me]of[[0,0],[1,0],[1,1],[0,1]])H.push(le[0]+de[0]*O*ye+_[0]*D*Me,le[1]+de[1]*O*ye+_[1]*D*Me,le[2]+de[2]*O*ye+_[2]*D*Me),N.push(ue+O*ye/18,C+D*Me/4.6);W.push(fe,fe+1,fe+2,fe,fe+2,fe+3)},Q=J*.42/4.6+5e-4,se=ne;ce([K-se,j,Z],[-1,0,0],[0,1,0],he-2*se,V-se,B,Q),ce([G+se,j,ie],[1,0,0],[0,1,0],he-2*se,V-se,B+.21,Q),ce([G,j,Z+se],[0,0,1],[0,1,0],w-2*se,V-se,B+.37,Q),ce([K,j,ie-se],[0,0,-1],[0,1,0],w-2*se,V-se,B+.55,Q),ce([K-se,Y,Z+se],[-1,0,0],[0,0,1],he-2*se,w-2*se,B+.1,Q+.006);let te=(le,de,_,O)=>{let D=H.length/3;for(let ue of[le,de,_,O])H.push(...ue),N.push(B+(ue[0]+ue[2])/18,Q+Math.min(.08,(ue[1]-j)/4.6));W.push(D,D+1,D+2,D,D+2,D+3)};te([K-se,Y-se,Z],[G+se,Y-se,Z],[G+se,Y,Z+se],[K-se,Y,Z+se]),te([G+se,j,Z],[G,j,Z+se],[G,Y-se,Z+se],[G+se,Y-se,Z]),te([K,j,Z+se],[K-se,j,Z],[K-se,Y-se,Z],[K,Y-se,Z+se]),te([G,Y-se,ie-se],[G,Y-se,Z+se],[G+se,Y,Z+se],[G+se,Y,ie-se]),te([K,Y-se,Z+se],[K,Y-se,ie-se],[K-se,Y,ie-se],[K-se,Y,Z+se]);let ee=new st;ee.setAttribute("position",new $e(new Float32Array(H),3)),ee.setAttribute("uv",new $e(new Float32Array(N),2)),ee.setIndex(W),ee.computeVertexNormals(),o.push(ee)},P=new Et({map:v,normalMap:d,normalScale:new Pe(1.2,1.2),side:Xt,roughness:.94});P.onBeforeCompile=G=>{G.uniforms.gra={value:n},G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(G,e)};let g=[[Nn[0]-.62,Nn[0]],[Nn[1],Nn[1]+.62]];g.forEach(([G,K],j)=>{f(G+.02,K-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),M(G-.06,K+.06,0,.34,ut-.38,ut+.38,.11+j*.3,0,.03);{let Y=j?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],Z=.34;Y.forEach((ie,B)=>{let J=()=>l()*.018;M(G+J(),K-J(),Z,Z+ie-.004-l()*.006,ut-.31+J(),ut+.31-J(),.07+B*.173+j*.41,B%3,.012+l()*.022),Z+=ie})}M(G-.09,K+.09,3.14,3.27,ut-.41,ut+.41,.5+j*.2,1,.03),M(G+.03,K-.03,3.27,3.36,ut-.28,ut+.28,.8+j*.1,2,.04)});let U=[[-46,g[0][0]],[g[1][1],46]];for(let[G,K]of U){f(G,K,.02,.45,ut-.13,ut+.13,"#2e2a24");let j=Math.round((K-G)/1.5);for(let Z=0;Z<j;Z++){let ie=G+(K-G)*Z/j;M(ie+.003,ie+(K-G)/j-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let Y=Math.round((K-G)/1.1);for(let Z=0;Z<Y;Z++){let ie=G+(K-G)*Z/Y;M(ie+.003,ie+(K-G)/Y-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let I=new Oe(pt(o),P);r.add(I);let m="#59626a",y="#043650",R="#14181a",E=(G,K)=>{let j=new vt(K-G,2.42,Math.ceil((K-G)/.65),4),Y=j.attributes.position,Z=j.attributes.uv,ie=K-G;for(let B=0;B<Y.count;B++){let J=Y.getX(B)+(G+K)/2,ne=Y.getY(B)+1.7,he=J*1.31%1,V=Math.sin(Math.PI*(ne-.49)/2.42)*(.035+.03*Math.sin(J*.83)+.02*Math.sin(J*2.1));Z.setXY(B,J,ne+.012*Math.sin(J*1.3)),Y.setXYZ(B,J,ne,ut+V)}return j.computeVertexNormals(),j},k=[];for(let[G,K]of U){let j=Math.round((K-G)/2.6),Y=(K-G-.1)/j;for(let Z=0;Z<=j;Z++){let ie=G+.05+Y*Z,B=(l()-.5)*.02;x([ie,.44,ut-.02],[ie+B,2.93,ut-.02],.032,m,10),x([ie+B,2.92,ut-.02],[ie+B,3.28,ut-.3],.02,m,8);let J=new zt(.034,10,6);J.translate(ie+B,2.935,ut-.02),s.push(u(J,m)),f(ie-.07,ie+.07,.47,.485,ut-.1,ut+.08,m);for(let ne of[.62,1.15,1.7,2.25,2.8])f(ie-.037,ie+.037,ne-.012,ne+.012,ut-.057,ut+.02,"#747d84");Z%4===2&&x([ie,2.5,ut],[ie+1.05,.5,ut+.02],.02,m,8)}for(let Z of[.56,1.7,2.86])x([G,Z,ut+.012],[K,Z,ut+.012],.0065,"#7c858b",5);for(let Z of[.18,.58,.98]){let ie=2.92+.36*Z,B=ut-.02-.28*Z;for(let J=0;J<j;J++){let ne=G+.05+Y*J;for(let he=0;he<4;he++){let V=w=>-.2*w*(1-w);x([ne+Y*he/4,ie+V(he/4),B],[ne+Y*(he+1)/4,ie+V((he+1)/4),B],.0045,"#6a7076",4)}if(Math.abs(ne)<24)for(let he=0;he<12;he++){let V=(he+.5)/12,w=ne+Y*V,H=ie-.05*4*V*(1-V);x([w-.018,H-.022,B],[w+.018,H+.022,B],.0028,"#6a7076",3),x([w+.016,H-.018,B-.014],[w-.016,H+.018,B+.014],.0028,"#6a7076",3)}}}k.push(E(G+.02,K-.02))}let L=new Et({color:"#656e75",roughness:.5,transparent:!0,side:Xt,depthWrite:!1});L.onBeforeCompile=G=>{G.uniforms.usu={value:t},G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(G,e)};let z=new Oe(pt(k),L);z.renderOrder=20,r.add(z);{let G=Nn[0]+.06,K=Nn[1]-.06,j=ut-.02,Y=.16,Z=2.72;f(G-7,K,0,.022,j-.03,j+.03,"#3a3330"),f(G,K,Y,Y+.14,j-.05,j+.05,y,1),f(G,K,Z-.08,Z,j-.04,j+.04,y,1),f(G,K,1.18,1.24,j-.03,j+.03,y,1);for(let B of[G,G+(K-G)/3,G+(K-G)*2/3,K-.08])f(B,B+.08,Y+.14,Z-.08,j-.04,j+.04,y,1);let ie=Math.round((K-G)/.125);for(let B=1;B<ie;B++){let J=G+.04+(K-G-.08)*B/ie;f(J-.011,J+.011,Y+.14,Z+.17,j-.011,j+.011,y,1);let ne=new Ze(.001,.0165,.08,4);ne.rotateY(Math.PI/4),ne.translate(J,Z+.21,j),s.push(u(ne,y,1))}for(let B=0;B<3;B++){let J=G+(K-G)*B/3+.08,ne=G+(K-G)*(B+1)/3;x([J,Y+.14,j+.035],[ne,1.18,j+.035],.014,y,6,1)}for(let B of[G+.9,K-.9]){let J=new Ze(.085,.085,.05,20);J.rotateX(Math.PI/2),J.translate(B,.105,j),s.push(u(J,R)),f(B-.13,B+.13,.13,.2,j-.045,j+.045,y,1)}f(K-.3,K-.06,1.02,1.4,j-.07,j+.07,"#20282c",1),x([K-.2,1.28,j-.07],[K-.2,1.28,j-.13],.011,"#8a8f92",8),x([K-.2,1.28,j-.125],[K-.33,1.28,j-.125],.011,"#8a8f92",8);for(let B of[2.45])f(Nn[1]-.02,Nn[1]+0,B-.2,B+.2,j-.1,j+.1,m);for(let[B,J]of g){let ne=(B+J)/2;x([ne,2.62,ut-.31],[ne,2.62,ut-.47],.016,R,8),f(ne-.03,ne+.03,2.54,2.7,ut-.325,ut-.305,R);let he=new Ze(.03,.15,.11,18);he.translate(ne,2.66,ut-.5),s.push(u(he,R))}}let $=new Et({roughness:.5});$.onBeforeCompile=G=>{G.uniforms.usu={value:t},G.uniforms.gra={value:n},G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(G,e)};let A=new Oe(pt(s),$);r.add(A);try{await document.fonts.load("700 40px Oswald")}catch{}let F=(G,K,j,Y,Z,ie)=>{let B=document.createElement("canvas");B.width=640,B.height=Math.round(640*K/G);let J=B.getContext("2d"),ne=B.width,he=B.height;ie(J,ne,he);let V=3,w=()=>(V=V*16807%2147483647)/2147483647;for(let ce=0;ce<46;ce++){let Q=w()*ne,se=20+w()*he*.5,te=J.createLinearGradient(0,0,0,se);te.addColorStop(0,`rgba(60,38,22,${.05+.14*w()})`),te.addColorStop(1,"rgba(60,38,22,0)"),J.save(),J.translate(Q,w()<.6?0:w()*he*.6),J.fillStyle=te,J.fillRect(0,0,1+w()*5,se),J.restore()}for(let[ce,Q]of[[22,22],[ne-22,22],[22,he-22],[ne-22,he-22]]){let se=J.createRadialGradient(ce,Q+4,3,ce,Q+6,26);se.addColorStop(0,"rgba(74,30,12,.95)"),se.addColorStop(1,"rgba(74,30,12,0)"),J.fillStyle=se,J.fillRect(ce-28,Q-22,56,60),J.fillStyle="#4a4f52",J.beginPath(),J.arc(ce,Q,8,0,7),J.fill()}for(let ce=0;ce<9;ce++){let Q=w()<.5?w()*14:ne-w()*14,se=w()*he;J.fillStyle="#3b2115",J.beginPath(),J.ellipse(Q,se,3+w()*9,2+w()*7,w()*3,0,7),J.fill()}let H=new qt(B);H.colorSpace=_t,H.anisotropy=8;let N=new Et({map:H,color:"#8c8c8c",roughness:.8});N.onBeforeCompile=ce=>i(ce,e);let W=new Oe(new vt(G,K),N);W.rotation.y=Math.PI,W.position.set(j,Y,Z),W.receiveShadow=!0,r.add(W)},q=(G,K,j,Y,Z,ie,B=2)=>{G.fillStyle=ie,G.font=`700 ${Z}px Oswald`,G.letterSpacing=B+"px",G.textAlign="center",G.textBaseline="middle",G.fillText(K,j+B/2,Y)};F(1.35,.9,(Nn[0]+Nn[1])/2,1.82,ut-.075,(G,K,j)=>{G.fillStyle="#d9d3c2",G.fillRect(0,0,K,j),G.fillStyle="#7c2018",G.fillRect(0,0,K,j*.4),G.strokeStyle="#22282c",G.lineWidth=7,G.strokeRect(9,9,K-18,j-18),q(G,"QUAI 3",K/2,j*.22,128,"#ece5d3",6),q(G,"ACC\xC8S R\xC9SERV\xC9",K/2,j*.56,70,"#22282c",3),q(G,"AUX DOCKERS",K/2,j*.79,70,"#22282c",3)}),F(.46,.46,g[1][0]+.31,1.72,ut-.322,(G,K,j)=>{G.fillStyle="#b7862a",G.fillRect(0,0,K,j),G.strokeStyle="#1c1e1f",G.lineWidth=18,G.strokeRect(20,20,K-40,j-40),q(G,"DANGER",K/2,j*.27,128,"#1c1e1f",4),q(G,"ENGINS EN",K/2,j*.55,92,"#1c1e1f",3),q(G,"MAN\u0152UVRE",K/2,j*.76,92,"#1c1e1f",3)});{let G=g.map(([K,j])=>{let Y=new zt(.052,12,8);return Y.translate((K+j)/2,2.575,ut-.5),Y});r.add(new Oe(pt(G),new Ot({color:new Xe(7,4.2,1.8)})))}{let G=new vt(92,.9);G.rotateX(-Math.PI/2),G.translate(0,.012,ut-.42);let K=new Ot({color:"#0c0906",transparent:!0,depthWrite:!1});K.onBeforeCompile=Y=>{Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Nn[0].toFixed(2)},wP.x)*step(wP.x,${Nn[1].toFixed(2)}));`)};let j=new Oe(G,K);j.renderOrder=12,r.add(j)}return I.castShadow=I.receiveShadow=A.castShadow=A.receiveShadow=z.receiveShadow=!0,r}var Lc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],Dc=33.75,vv=38.9,si=39.2,ss=55.4,Nc=6.9,Sd=i=>i>0?38.35:56.15,wd=1.75;async function Ad({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new ft,o=[],c=[],a=new Xe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(A,F,q=0)=>{let G=A.attributes.position.count,K=new Float32Array(G*4);a.set(F);for(let j=0;j<G;j++)K.set([a.r,a.g,a.b,q],j*4);return A.setAttribute("peint",new $e(K,4)),A.deleteAttribute("uv"),A.index?A.toNonIndexed():A},h=(A,F,q,G,K,j,Y,Z=0,ie=o)=>{let B=new Mt(F-A,G-q,j-K);B.translate((A+F)/2,(q+G)/2,(K+j)/2),ie.push(f(B,Y,Z))},p=new wt,x=new oe(0,1,0),T=(A,F,q,G,K=8,j=0,Y=q)=>{let Z=new oe(...A),ie=new oe(...F).sub(Z),B=ie.length(),J=new Ze(Y,q,B,K,1);J.applyQuaternion(p.setFromUnitVectors(x,ie.normalize())),J.translate((A[0]+F[0])/2,(A[1]+F[1])/2,(A[2]+F[2])/2),o.push(f(J,G,j))},v=await new Promise((A,F)=>new Vt().load("quai/route.webp?v=1",q=>{q.colorSpace=Ft,q.wrapS=q.wrapT=$t,q.anisotropy=4,A(q)},0,F)),d=new vt(900,110);d.rotateX(-Math.PI/2),d.translate(0,0,Dc+55);let M=new Et({map:r,roughness:.9});M.onBeforeCompile=A=>{A.uniforms.rou={value:v},A.uniforms.lam={value:Lc.map(([F,q])=>new Pe(F,Sd(q)+q*wd))},A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${Lc.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${si.toFixed(2)},${si.toFixed(2)}+w.y,z)*smoothstep(${ss.toFixed(2)}+w.y,${ss.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${si.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((si+ss)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${si.toFixed(2)})*3.2)+exp(-max(0.,${ss.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${Dc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(Dc+.35).toFixed(2)})*1.9)*step(${(Dc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${Lc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(Nc*Nc).toFixed(1)}/(r2+${(Nc*Nc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(A,e),t(A,6e4)};let P=new Oe(d,M);s.add(P);let g="#4f4a42",U=(A,F)=>{for(let q=-90;q<90;q+=1){let G=A<45&&q>-12&&q<-3,K=G?.035:.15;if(Math.abs(q)>46&&q%2)continue;let j=Math.abs(q)>46?2:1;h(q+.004,q+j-.004,-.02,K+(u()-.5)*.008,A+(u()-.5)*.012,F,a.set(g).multiplyScalar(.8+.4*u()).getStyle())}};U(vv,si),U(ss,ss+.3);let I=(A,F,q)=>{let G=new Ze(q,q,.012,28);G.translate(A,.004,F),o.push(f(G,"#1b1c1d"));let K=new Ze(q*.82,q*.82,.004,28);K.translate(A,.012,F),o.push(f(K,"#2c2e2f"));for(let j=-3;j<4;j++)h(A-q*.72,A+q*.72,.012,.018,F+j*q*.2-.012,F+j*q*.2+.012,"#1a1b1c")};I(-1.4,43.2,.36),I(12.2,50.8,.36),I(-17,45,.36);for(let A of[-2.2,15.5,-20.5]){h(A,A+.75,0,.01,si+.02,si+.4,"#151617");for(let F=0;F<9;F++)h(A+.04+F*.08,A+.065+F*.08,.008,.02,si+.05,si+.37,"#2e3031")}let m="#1d3a36",y=[],R=[];Lc.forEach(([A,F])=>{let q=Sd(F),G=0;T([A,G,q],[A,G+.14,q],.17,m,14,1,.15),T([A,.14,q],[A,1.1,q],.105,m,14,1,.098),T([A,1.1,q],[A,1.16,q],.115,m,14,1,.1),T([A,1.16,q],[A,6.2,q],.078,m,12,1,.05);for(let J of[2.9,6.1])T([A,J,q],[A,J+.05,q],.082,m,12,1);h(A-.055,A+.055,.42,.78,q-.108*F-.012,q-.108*F+.012,"#16302c",1);let K=new Ln([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([J,ne])=>new oe(A,ne,q+F*J))),j=new vi(K,18,.036,8);o.push(f(j,m,1)),T([A,6.45,q+F*.03],[A,7.24,q+F*.62],.014,m,6,1);let Y=q+F*wd,Z=new Ze(.07,.23,.2,18);Z.scale(.9,1,1.35),Z.translate(A,7.24,Y),o.push(f(Z,m,1));let ie=new Ze(.24,.24,.03,18);ie.scale(.9,1,1.35),ie.translate(A,7.13,Y),o.push(f(ie,"#12211f",1));let B=new zt(.17,16,8);B.scale(.9,.42,1.35),B.translate(A,7.11,Y),R.push(B),y.push([A,7.08,Y])});{let K="#625c4d",j="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,K,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,j,1);for(let Z of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let ie of[35,37.3-.07])h(Z,Z+.07,1.06,2.3,ie,ie+.07,K,1);for(let Z of[-1.9,.9-.07])h(Z,Z+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,K,1);h(-1.9,.9,2.22,2.42,35,37.3,K,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,j,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let Z=0;Z<14;Z++)h(-1.9-.25+Z*.245,-1.9-.2+Z*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");T([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[Z,ie,B,J]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(Z,ie,1.06,2.22,B,J,"#ffffff",0,c);for(let Z of[-1.9+.03,.9-.036])h(Z,Z+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let Y=new zt(.07,10,6);Y.scale(1.6,.5,1),Y.translate((-1.9+.9)/2,2.18,(35+37.3)/2),R.push(Y)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let G=0;G<16;G++)h(-2.75-.1-(G+1)*.5,-2.75-.1-G*.5,.87,.97,37.9-.2,37.9-.16,G%2?"#a39f92":"#7d160d",1);let q=-2.75-8.2;T([q,0,37.9-.18],[q,.84,37.9-.18],.03,"#2b2e30");for(let G of[1,-1])T([q,.84,37.9-.18],[q,1,37.9-.18+G*.07],.014,"#2b2e30")}for(let A=-26;A<27;A+=1.9){if(A>-13&&A<-2.2||Math.abs(A-2.5)<.8||Math.abs(A+13.5)<.8||Math.abs(A-18.5)<.8)continue;T([A,0,38.62],[A,.86,38.62],.04,"#14191b",10,1),T([A,.86,38.62],[A,.9,38.62],.052,"#14191b",10,1);let F=new zt(.05,10,6);F.translate(A,.92,38.62),o.push(f(F,"#14191b",1)),T([A,.7,38.62],[A,.745,38.62],.042,"#8f8b80",10)}let E=new Et({roughness:.5});E.onBeforeCompile=A=>{A.uniforms.usu={value:n},A.uniforms.gra={value:r},A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(A,e),t(A,6e4)};let k=new Oe(pt(o),E);s.add(k);let L=new Et({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});L.onBeforeCompile=A=>i(A,e);let z=new Oe(pt(c),L);z.renderOrder=15,s.add(z);let $=A=>pt(A.map(F=>(F=F.index?F.toNonIndexed():F,F.deleteAttribute("uv"),F)));s.add(new Oe($(R),new Ot({color:new Xe(7,4.1,1.7)})));{let A=y.map(([G,K,j])=>{let Y=new vt(2.6,2.6);return Y.rotateY(Math.PI),Y.translate(G,K,j-.25),Y}),F=new Ot({color:new Xe(1,.5,.18),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1});F.onBeforeCompile=G=>{G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let q=new Oe(pt(A),F);q.renderOrder=16,s.add(q)}return P.receiveShadow=k.receiveShadow=k.castShadow=!0,s}var os=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Td({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new ft,c=(g,U)=>new Promise((I,m)=>new Vt().load("quai/"+g+".webp?v=2",y=>{y.colorSpace=_t,U&&(y.wrapS=y.wrapT=nn),y.anisotropy=U?2:1,I(y)},0,m)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new Lt({map:l});u.onBeforeCompile=g=>{i(g,t),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(g,6e4)};let f=new Lt({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=g=>{i(g,t),g.uniforms.tps=s,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(g,6e4)};let h=29,p=()=>(h=h*16807%2147483647)/2147483647,x=()=>p()*2-1,T=(g,U,I,m,y=1,R=.7)=>{let E=new Ln(g.map(Y=>new oe(...Y))),k=Math.max(4,g.length*3),L=U>.12?11:6,z=[],$=[],A=[],F=[],q=[],G=E.computeFrenetFrames(k,!1),K=E.getLength();for(let Y=0;Y<=k;Y++){let Z=Y/k,ie=E.getPointAt(Z),B=(U+(I-U)*Math.pow(Z,.8))*(1+(U>.2?.75*Math.exp(-Z*16):0));for(let J=0;J<=L;J++){let ne=J/L*6.2832,he=G.normals[Y].clone().multiplyScalar(Math.cos(ne)).addScaledVector(G.binormals[Y],Math.sin(ne)),V=U>.15?1+.05*Math.sin(ne*3+Z*9)+.04*Math.sin(ne*5-Z*13):1;z.push(ie.x+he.x*B*V,ie.y+he.y*B*V,ie.z+he.z*B*V),A.push(he.x,he.y,he.z),$.push(J/L*Math.max(1,Math.round(U*6)),Z*K*.42),F.push(y+(R-y)*Z)}}for(let Y=0;Y<k;Y++)for(let Z=0;Z<L;Z++){let ie=Y*(L+1)+Z,B=ie+L+1;q.push(ie,ie+1,B,B,ie+1,B+1)}let j=new st;j.setAttribute("position",new $e(new Float32Array(z),3)),j.setAttribute("normal",new $e(new Float32Array(A),3)),j.setAttribute("uv",new $e(new Float32Array($),2)),j.setAttribute("om",new $e(new Float32Array(F),1)),j.setIndex(q),m.push(j)},v=g=>{let U=[],I=[],m=[],y=[],R=[],E=[],k=[11.2,10,12.1][g],L=[.9,-1.3,.5][g],z=k*.64,$=[5.2,4.7,5.7][g],F=[L*1.15*.86,z,L*.18];T([[0,-.1,0],[L*.1,z*.25,.05],[L*.46,z*.55,-.08],[L*.8,z*.82,.1],F],.3,.19,U,.75,.95);let q=[],G=[5,4,6][g];for(let J=0;J<G;J++){let ne=J/G*6.283+p()*.6,he=$*(.38+.14*p()),V=[F[0]+Math.cos(ne)*he,k*.865+p()*.3,F[2]+Math.sin(ne)*he];T([[F[0]+x()*.03,z-.35,F[2]],[F[0]+Math.cos(ne)*he*.3,z+(V[1]-z)*.42,F[2]+Math.sin(ne)*he*.3],[F[0]+Math.cos(ne)*he*.68,z+(V[1]-z)*.8,F[2]+Math.sin(ne)*he*.68],V],.125,.055,U,.85,.5);for(let w=0;w<4;w++){let H=ne+(w-1.5)*.42+x()*.15,N=$*(.66+.24*p()),W=[F[0]+Math.cos(H)*N,k*.895+x()*.16-N/$*.25,F[2]+Math.sin(H)*N];T([[F[0]+Math.cos(ne)*he*.62,z+(V[1]-z)*.74,F[2]+Math.sin(ne)*he*.62],[(V[0]+W[0])/2,(V[1]+W[1])/2-.12,(V[2]+W[2])/2],W],.05,.018,U,.55,.35),q.push(W)}q.push(V)}let K=[];for(let J of q)K.push([J[0],J[1]+.28,J[2],.85+p()*.35]);for(let J=0;J<30;J++){let ne=J*2.39996,he=Math.sqrt((J+.5)/30)*$*.86;K.push([F[0]+Math.cos(ne)*he+x()*.25,k-.25-he/$*(he/$)*.55+p()*.22,F[2]+Math.sin(ne)*he+x()*.25,.8+p()*.42])}let j=new oe,Y=new oe,Z=new oe,ie=new oe;for(let[J,ne,he,V]of K){let w=Math.round(17*V);for(let H=0;H<w;H++){let N=1-1.62*(H+.5)/w,W=Math.sqrt(Math.max(0,1-N*N)),ce=H*2.39996+J*3;ie.set(Math.cos(ce)*W,N,Math.sin(ce)*W);let Q=J+ie.x*V*.72,se=ne+ie.y*V*.4,te=he+ie.z*V*.72;Z.copy(ie),Z.x+=x()*.5,Z.y+=.25+x()*.4,Z.z+=x()*.5,Z.normalize(),j.set(x(),x()*.5,x()).cross(Z).normalize(),Y.copy(Z).cross(j);let ee=V*(.46+.2*p()),le=p()*4|0,de=le%2*.5+.004,_=(le>>1)*.5+.004,O=I.length/3,D=(Q-F[0])/$,ue=(te-F[2])/$,C=Math.min(1,Math.hypot(D,ue)),fe=Math.min(1,Math.max(.05,.3+.52*ie.y+.25*C+(se-k*.93)*.22));for(let[ye,Me]of[[-1,-1],[1,-1],[1,1],[-1,1]]){I.push(Q+(j.x*ye+Y.x*Me)*ee,se+(j.y*ye+Y.y*Me)*ee,te+(j.z*ye+Y.z*Me)*ee);let xe=new oe(ie.x*.8+D*.5+(j.x*ye+Y.x*Me)*.35,ie.y*.75+.35+(j.y*ye+Y.y*Me)*.35,ie.z*.8+ue*.5+(j.z*ye+Y.z*Me)*.35).normalize();m.push(xe.x,xe.y,xe.z),y.push(de+(ye+1)/2*.492,_+(Me+1)/2*.492),R.push(Math.min(1,Math.max(.03,fe+Me*.04)))}E.push(O,O+1,O+2,O,O+2,O+3)}}let B=new st;return B.setAttribute("position",new $e(new Float32Array(I),3)),B.setAttribute("normal",new $e(new Float32Array(m),3)),B.setAttribute("uv",new $e(new Float32Array(y),2)),B.setAttribute("om",new $e(new Float32Array(R),1)),B.setIndex(E),[pt(U),B]},d=new je,M=new wt,P=new oe(0,1,0);for(let g=0;g<3;g++){let U=os.filter(y=>y[2]===g),[I,m]=v(g);for(let[y,R]of[[I,u],[m,f]]){let E=new on(y,R,U.length);U.forEach(([k,L,,z,$],A)=>{d.compose(new oe(k,0,L),M.setFromAxisAngle(P,$),new oe(z,z,z)),E.setMatrixAt(A,d)}),E.frustumCulled=!1,E.renderOrder=R===f?3:2,o.add(E)}}{let g=[];for(let[R,E]of os){let k=(L,z,$,A,F)=>{let q=new Mt(z-L,F,A-$);q.translate((L+z)/2,F/2,($+A)/2),g.push(q)};for(let L of[-1,1]){k(R-.85,R+.85,E+L*.85-.05,E+L*.85+.05,.03),k(R+L*.85-.05,R+L*.85+.05,E-.85,E+.85,.03);for(let z=0;z<5;z++)k(R+L*(.38+z*.1)-.018,R+L*(.38+z*.1)+.018,E-.8,E+.8,.022)}}let U=new Et({color:"#1c2022",roughness:.7});U.onBeforeCompile=R=>{e(R,t),n(R,6e4)},o.add(new Oe(pt(g),U));let I=os.map(([R,E,,k])=>{let L=new vt(11*k,7);return L.rotateX(-Math.PI/2),L.translate(R+.8,.016,E+1.1),L}),m=new Ot({color:"#0a0805",transparent:!0,depthWrite:!1});m.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let y=new Oe(pt(I),m);y.renderOrder=11,o.add(y)}return o}var _v=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function Uc(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],p=i[u*3+1]-i[l*3+1],x=i[u*3+2]-i[l*3+2],T=i[f*3]-i[l*3],v=i[f*3+1]-i[l*3+1],d=i[f*3+2]-i[l*3+2],M=p*d-x*v,P=x*T-h*d,g=h*v-p*T,U=(i[l*3]+i[u*3]+i[f*3])/3,I=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,m=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!_v.some(([E,k])=>M*(E-U)+P*(1.7-I)+g*(k-m)>0))continue;let y=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),R=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);y>n&&(R-1.7)/y<=.14||r.push([l,u,f,m])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let p=0;p<f;p++)o[h].push(u[l*f+p])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function as(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],p=t[l+6]-t[l],x=t[l+7]-t[l+1],T=t[l+8]-t[l+2],v=f*T-h*x,d=h*p-u*T,M=u*x-f*p,P=!1;for(let[g,U]of s)for(let I of[.3,1.72])if(v*(g-t[l])+d*(I-t[l+1])+M*(U-t[l+2])>0){P=!0;break}if(P){let g=(t[l]+t[l+3]+t[l+6])/3,U=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-g,g-19.6),Math.max(0,-U,U-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],p)=>f.set(l.array.subarray(h*u,h*u+u),p*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Ed=66;async function Rd({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=V=>V[o()*V.length|0],l=new Xe,u=(V,w=nn,H)=>new Promise((N,W)=>new Vt().load(V,ce=>{ce.colorSpace=H?_t:Ft,ce.wrapS=ce.wrapT=w,ce.anisotropy=2,N(ce)},0,W)),[f,h]=await Promise.all([u("tex/tuiles.jpg",nn,1),u("quai/mur.webp?v=1",$t)]),p=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let x=document.createElement("canvas");x.width=1024,x.height=512;{let V=x.getContext("2d");V.fillStyle="#777",V.fillRect(0,0,1024,512),p.forEach(([w,H,N],W)=>{let ce=W%2*512,Q=(W>>1)*128;V.fillStyle=H,V.fillRect(ce,Q,512,128),V.strokeStyle=N,V.globalAlpha=.5,V.lineWidth=4,V.strokeRect(ce+12,Q+12,488,104),V.globalAlpha=1,V.fillStyle=N,V.font="700 74px Oswald",V.letterSpacing="5px",V.textAlign="center",V.textBaseline="middle",V.fillText(w,ce+258,Q+69,452);for(let se=0;se<26;se++)V.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,V.fillRect(ce+o()*512,Q+o()*60,1+o()*4,30+o()*70)})}let T=new qt(x);T.colorSpace=_t,T.anisotropy=4;let v=[],d=[],M=[],P=[],g=[],U=[],I=(V,w,H,N,W,ce,Q,se,te=0)=>{let ee=v.length/3;l.set(Q),[V,w,H,N].forEach((le,de)=>{v.push(...le),d.push(...W),M.push(...ce[de]),P.push(l.r,l.g,l.b),g.push(se,te)}),U.push(ee,ee+1,ee+2,ee,ee+2,ee+3)},m=(V,w,H=0,N=0)=>[[H,N],[H+V,N],[H+V,N+w],[H,N+w]],y=(V,w,H,N,W,ce,Q,se,te)=>I([w,H,W],[V,H,W],[V,N,W],[w,N,W],[0,0,-1],te||m(w-V,N-H,-w,H),ce,Q,se),R=(V,w,H,N,W,ce,Q,se,te=0,ee)=>{y(V,w,H,N,W,Q,se,te,ee);let le=ce-W,de=N-H;I([V,H,W],[V,H,ce],[V,N,ce],[V,N,W],[-1,0,0],m(le,de),Q,se,te),I([w,H,ce],[w,H,W],[w,N,W],[w,N,ce],[1,0,0],m(le,de),Q,se,te),I([w,N,W],[V,N,W],[V,N,ce],[w,N,ce],[0,1,0],m(w-V,le),Q,se,te),I([V,H,W],[w,H,W],[w,H,ce],[V,H,ce],[0,-1,0],m(w-V,le),Q,se,te)},E=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],k=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],L="#756b5a",z="#14171a",$="#4a5054",A=(V,w,H,N,W,ce,Q,se)=>{let te=1+(o()*997|0),ee=o();y(V-H/2,V+H/2,w,w+N,W-.012,"#ffffff",2,te,m(1,1));let le=.13,de=W-.055;R(V-H/2-le,V-H/2,w-.02,w+N+le,de,W,Q,1),R(V+H/2,V+H/2+le,w-.02,w+N+le,de,W,Q,1),R(V-H/2,V+H/2,w+N,w+N+le,de,W,Q,1),R(V-H/2-le-.06,V+H/2+le+.06,w-.11,w-.02,W-.16,W,Q,1),se>1&&ee>.5&&R(V-.14,V+.14,w+N+.01,w+N+le+.07,W-.1,W,Q,1);let _=o(),O=H/2;if(_<.52)for(let D of[-1,1]){let ue=V+D*(H/2+.05),C=V+D*(H/2+.05+O),fe=o()<.25?.16:.03;I([Math.max(ue,C),w,W-.07-(C>ue?fe:0)],[Math.min(ue,C),w,W-.07-(C>ue?0:fe)],[Math.min(ue,C),w+N,W-.07-(C>ue?0:fe)],[Math.max(ue,C),w+N,W-.07-(C>ue?fe:0)],[D*.1*(fe>.1?2:0),0,-1],m(O,N),ce,3,te),I([Math.max(ue,C),w,W-.06],[Math.max(ue,C),w,W-.06],[Math.max(ue,C),w+N,W-.06],[Math.max(ue,C),w+N,W-.06],[1,0,0],m(.04,N),ce,3,te)}else if(_<.8)for(let D of[0,1])y(V-H/2+D*O+.012,V-H/2+(D+1)*O-.012,w+.01,w+N-.01,W-.045,ce,3,te,m(O,N));else for(let D of[-1,1]){let ue=V+D*H/2,C=O*.55,fe=O*.84,ye=[[ue,W-.03],[ue-D*C*.35,W-.03-fe]],Me=ye[0][0]>ye[1][0]?ye:[ye[1],ye[0]];I([Me[0][0],w,Me[0][1]],[Me[1][0],w,Me[1][1]],[Me[1][0],w+N,Me[1][1]],[Me[0][0],w+N,Me[0][1]],[-D*.9,0,-.43],m(O,N),ce,3,te)}},F=(V,w,H,N,W)=>{for(let se of[0,.1,.95])R(V,w,H+se,H+se+(se===.95?.045:.025),N-W-.025,N-W,z,4);let Q=Math.round((w-V)/.125);for(let se=0;se<=Q;se++){let te=V+(w-V)*se/Q;y(te-.009,te+.009,H,H+.95,N-W-.012,z,4)}for(let se of[V,w])for(let te of[.1,.95])R(se-.012,se+.012,H+te,H+te+.03,N-W,N,z,4)},q=(V,w,H,N,W,ce)=>{let se=H-.62;I([w,se,N-1.25],[V,se,N-1.25],[V,H,N-.03],[w,H,N-.03],[0,.9,-.45],m(w-V,1.3),W,10,ce),y(V,w,se-.24,se,N-1.25,W,10,ce,m(w-V,.24,0,1.3));for(let te of[V,w])I([te,se,N-1.25],[te,H,N],[te,H,N],[te,se,N-.02],[te===V?-1:1,0,0],m(.1,.1),W,10,ce)},G=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],K=0,j=[],Y=(V,w,H)=>{let N=V+w,W=Math.max(2,Math.round(w/2.38)),ce=w/W,Q=E[(H*4+2)%9],se=k[(H*3+1)%7],te=o()<.35?"#8a7f6c":L,ee=Ed+(o()<.3?.12:0),le=[4.05,3.45,3.15,2.75],de=o()<.28?2:o()<.75?3:4,_=1+(o()*97|0),O=le[0],D=le.slice(1,1+Math.min(3,de)).reduce((Me,xe)=>Me+xe,le[0])+(de>3?2.5:0)+.35;if(y(V,N,0,D,ee,Q,0,_),I([V,0,ee],[V,0,ee+12],[V,D,ee+12],[V,D,ee],[-1,0,0],m(12,D),Q,0,_),I([N,0,ee+12],[N,0,ee],[N,D,ee],[N,D,ee+12],[1,0,0],m(12,D),Q,0,_),j.push([V,N,D]),R(V,N,0,.55,ee-.05,ee,"#4c463b",1),R(V,N,le[0]-.16,le[0],ee-.1,ee,te,1),o()<.45)for(let Me of[V+.02,N-.34])for(let xe=0;xe<(D-.7)/.42;xe++)R(Me+(xe%2?.06:0),Me+.32-(xe%2?0:.06),.56+xe*.42,.94+xe*.42,ee-.035,ee,te,1);for(let Me=1;Me<=de;Me++){let xe=Me>3?2.5:le[Me],De=Me===1?2.28:Me===2?1.95:Me===3?1.55:1.05,ge=Me>3?.82:1.04,Ce=O+(Me===1?.42:Me===2?.72:Me===3?.66:.78),S=Me===1&&W>=3&&o()<.42;for(let b=0;b<W;b++){let re=V+ce*(b+.5);if(A(re,Ce,ge,De,ee,se,te,Me),(Me===1&&!S&&o()<.6||Me===2&&o()<.35)&&F(re-.62,re+.62,Ce-.02,ee,.2),Me>1&&o()<.1){let _e=a(["#8d8b84","#9a968c"]);R(re+.72,re+1.42,Ce-.15,Ce+.32,ee-.32,ee,_e,4)}if(Me>1&&Me<4&&o()<.11){let _e=Ce-.28;R(re-.95,re+.95,_e,_e+.012,ee-.52,ee-.505,"#55595c",4);for(let pe=-.85;pe<.7;){let Re=.28+o()*.4,we=.4+o()*.5;y(re+pe,re+pe+Re,_e-we,_e,ee-.51,a(G),11,o()*50,m(Re,we)),pe+=Re+.05+o()*.12}}}if(S){R(V+ce*.28,N-ce*.28,Ce-.2,Ce-.06,ee-.78,ee,te,1);for(let b=0;b<W;b++){let re=V+ce*(b+.5);for(let _e of[-.42,.42])R(re+_e-.07,re+_e+.07,Ce-.52,Ce-.2,ee-.52,ee,te,1)}if(F(V+ce*.3,N-ce*.3,Ce-.06,ee,.74),o()<.8)for(let b=V+ce*.5;b<N-ce*.5;b+=.5+o()*1.4)R(b,b+.34,Ce-.06,Ce+.16,ee-.66,ee-.44,"#6a3722",1),R(b-.05,b+.39,Ce+.16,Ce+.42+o()*.22,ee-.7,ee-.4,"#2b3a1d",12)}O+=xe,Me<de&&o()<.6&&R(V,N,O-.06,O+.05,ee-.06,ee,te,1)}R(V,N,D-.38,D-.2,ee-.2,ee,"#8a5a42",6),R(V,N,D-.2,D,ee-.4,ee,"#8a5a42",6);let ue=2.5,C=ee-.55;I([N+.04,D+.02,C],[V-.04,D+.02,C],[V-.04,D+ue,ee+6],[N+.04,D+ue,ee+6],[0,.93,-.36],m(w,6.9),"#ffffff",5,_),y(V-.04,N+.04,D-.02,D+.09,C,"#7a4330",6);for(let Me of[V,N])I(Me===V?[Me,D,ee]:[Me,D,ee+12],Me===V?[Me,D,ee+12]:[Me,D,ee],[Me,D+ue,ee+6],[Me,D+ue,ee+6],[Me===V?-1:1,0,0],m(3,1),Q,0,_);if(R(V,N,D+.03,D+.12,C-.1,C-.01,$,4),R(V+.1,V+.2,.5,D-.1,ee-.17,ee-.07,$,4),o()<.85){let Me=V+w*(.2+.6*o()),xe=D+ue*.62,De=1.3+o()*.7;R(Me,Me+.95,xe,xe+De,ee+4,ee+4.6,"#7b5a48",0,_),R(Me-.06,Me+1.01,xe+De,xe+De+.1,ee+3.94,ee+4.66,L,1);for(let ge=0;ge<3;ge++)R(Me+.1+ge*.28,Me+.28+ge*.28,xe+De+.1,xe+De+.42,ee+4.2,ee+4.38,"#8a4a33",1)}if(o()<.7){let Me=V+w*(.15+.7*o()),xe=D+ue*.75,De=2.1+o();y(Me-.02,Me+.02,xe,xe+De,ee+5,z,4),y(Me-.62,Me+.62,xe+De-.1,xe+De-.07,ee+5,z,4);for(let ge=0;ge<6;ge++)y(Me-.56+ge*.22,Me-.545+ge*.22,xe+De-.3+ge*.012,xe+De+.12-ge*.012,ee+5,z,4)}let fe=o()<.55&&K<p.length,ye=le[0]-.16;if(fe){let Me=K++,xe=p[Me][1],De=o()<.5?0:1,ge=V+.28,Ce=N-.28;R(ge,Ce,.12,ye-.1,ee-.14,ee,xe,13,_);let S=De?ge+.16:Ce-1.16;y(S,S+1,.16,2.72,ee-.155,"#ffffff",9,_,m(1,1));let b=De?S+1.14:ge+.16,re=De?Ce-.16:S-.14,_e=Math.max(1,Math.round((re-b)/1.9));for(let we=0;we<_e;we++){let ve=b+(re-b)*we/_e+.04,be=b+(re-b)*(we+1)/_e-.04;y(ve,be,.72,2.72,ee-.155,"#ffffff",7,_+we,m(be-ve,2))}let pe=Math.min(4.2,Ce-ge-.5),Re=(ge+Ce)/2;y(Re-pe/2,Re+pe/2,2.86,2.86+pe*.18,ee-.16,"#ffffff",8,0,(()=>{let we=Me%2*.5,ve=1-((Me>>1)+1)*.25;return[[we,ve],[we+.5,ve],[we+.5,ve+.25],[we,ve+.25]]})()),o()<.72&&q(b-.1,re+.1,2.86,ee-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),_)}else for(let Me=0;Me<W;Me++){let xe=V+ce*(Me+.5),De=o();if(Me===0||De<.18)R(xe-.66,xe+.66,.1,2.95,ee-.06,ee,te,1),y(xe-.52,xe+.52,.12,2.25,ee-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,_),y(xe-.52,xe+.52,2.3,2.82,ee-.07,"#ffffff",2,1+(o()*997|0),m(1,.5));else if(De<.72){let ge=Math.min(1,ce/2-.14);R(xe-ge-.1,xe+ge+.1,.1,3.1,ee-.05,ee,te,1),y(xe-ge,xe+ge,.1,2.98,ee-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),m(ge*2,2.9))}else{A(xe,1.25,.95,1.5,ee,se,te,1);for(let ge=0;ge<7;ge++)y(xe-.42+ge*.14-.01,xe-.42+ge*.14+.01,1.27,2.73,ee-.09,z,4)}}};{let V=-63,w=0;for(;V<63;){let H=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;Y(V,H,w++),V+=H+.02}}let Z=0,ie=(V,w,H,N,W,ce)=>{let Q=l.set(E[(Z++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),se=1+(o()*97|0),te=V+H,ee=ce+W;y(V,te,ce,ee,w,Q,20,se,m(H,W)),I([V,ce,w],[V,ce,w+N],[V,ee,w+N],[V,ee,w],[-1,0,0],m(N,W),Q,20,se+7),I([te,ce,w+N],[te,ce,w],[te,ee,w],[te,ee,w+N],[1,0,0],m(N,W),Q,20,se+3);let le=1.2+N*.11,de=w+N/2;if(o()<.8){I([te+.2,ee-.1,w-.5],[V-.2,ee-.1,w-.5],[V-.2,ee+le,de],[te+.2,ee+le,de],[0,.95,-.31],m(H,N*.55),"#ffffff",5,se),y(V-.2,te+.2,ee-.3,ee-.08,w-.45,"#7a4330",6);for(let _ of[V,te])I(_===V?[_,ee,w]:[_,ee,w+N],_===V?[_,ee,w+N]:[_,ee,w],[_,ee+le,de],[_,ee+le,de],[_===V?-1:1,0,0],m(1,1),Q,0,se)}else R(V,te,ee,ee+.9,w,w+.25,Q,0,se),o()<.6&&R(V+H*.3,V+H*.55,ee,ee+2.5,w+3,w+6,Q,0,se);if(o()<.8){let _=V+H*(.15+.6*o()),O=1.2+o();R(_,_+1,ee+le*.5,ee+le+O*.6,de-.8,de-.2,"#7b5a48",0,se)}if(o()<.5){let _=V+H*o();y(_-.03,_+.03,ee+le*.7,ee+le+2,de,z,4),y(_-.6,_+.6,ee+le+1.8,ee+le+1.86,de,z,4)}};for(let[V,w,H,N,W]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let ce=N;for(;ce<W;){let Q=7+o()*5;ie(ce,V,Math.min(Q,W-ce)-.03,12,H*(.8+.35*o()),w),ce+=Q}}for(let[V,w,H,N]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let W=-118;for(;W<118;){let ce=(7+o()*8)*N;o()>.05&&ie(W,V+o()*4,ce-.05,11,H*(.72+.5*o()),w),W+=ce}}Uc(v,U,[[v,3],[d,3],[M,2],[P,3],[g,2]],80);let B=new st;for(let[V,w,H]of[["position",v,3],["normal",d,3],["uv",M,2],["teinte",P,3],["genre",g,2]])B.setAttribute(V,new $e(new Float32Array(w),H));B.setIndex(U);let J=os.map(([V,w,H,N])=>{let W=[11.2,10,12.1][H]*N,ce=(Ed-w)/.9;return new yt(V+ce*.4+[.9,-1.3,.5][H]*.9*N,W*.915-ce*.15,[5.2,4.7,5.7][H]*N*.93,V+ce*.4)}),ne=new Lt({map:f});ne.onBeforeCompile=V=>{Object.assign(V.uniforms,{mur:{value:h},gra:{value:n},ens:{value:T},omb:{value:J}}),V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${os.length}];float rgF;vec3 feu;
float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ba(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}
// une vitre : reflet du ciel, ombre du linteau, rideaux, parfois allumee
vec3 vitre(vec2 f,float s,vec2 w,out vec3 e){float h=hf(vec2(s,1.7)),li=step(.84,h);vec3 c=mix(vec3(.030,.038,.048),vec3(.11,.145,.19),f.y*f.y*.7*hf(vec2(s,8.)));float rid=step(.45,hf(vec2(s,3.)))*(1.-ba(f,vec2(.30,-.1),vec2(.70,1.1),w+.05));c=mix(c,vec3(.085,.078,.066)*(.75+.25*sin(f.x*70.)),rid*.8);c*=mix(1.,.35,smoothstep(.80,1.,f.y))*mix(1.,.55,smoothstep(.10,.0,f.x));
e=vec3(1.,.47,.14)*li*(.20+.22*f.y)*(1.-rid*.5);float cr=max(smoothstep(.035+w.x,.035,abs(f.x-.5)),max(smoothstep(.022+w.y,.022,abs(f.y-.36)),smoothstep(.022+w.y,.022,abs(f.y-.70))));cr=max(cr,1.-ba(f,vec2(.05,.03),vec2(.95,.975),w));e*=1.-cr;return mix(c,vec3(.15,.14,.122),cr*.9);}`).replace("#include <map_fragment>",`float ty=vG.x,se=vG.y;vec2 u=vMapUv;feu=vec3(0.);rgF=.92;vec3 c=vT;float D=length(vViewPosition);vec2 q=vec2(abs(vNormal.x)>.8?wP.z:wP.x,wP.y);vec3 A=vec3(texture2D(gra,q*.35).r);
if(ty<.5){vec3 M=texture2D(mur,vec2((q.x+se*3.7)/23.,.36+q.y/24.)).rgb,M2=texture2D(mur,vec2((q.x+se*9.1)/61.,.30+q.y/52.)).rgb;c*=.55+.55*M.g+.45*M2.g;c=mix(c,c*vec3(.62,.60,.58),clamp(M.r*.75+M2.r*.45,0.,.75));c=mix(c,vec3(.19,.155,.115),smoothstep(.5,.9,M.b)*step(.55,hf(vec2(se,4.)))*.55);c*=.70+.30*A.r;c*=mix(.58,1.,smoothstep(.3,3.2,wP.y));}
else if(ty<1.5){c*=.62+.5*A.r+.25*texture2D(mur,q*vec2(.05,.11)).g;}
else if(ty<2.5){c=vitre(u,se,fwidth(u),feu);rgF=.25;}
else if(ty<3.5){float l=u.y/.058,wl=fwidth(l),la=mix(.5+.5*sin(l*6.2832),.5,smoothstep(.25,.7,wl));vec2 f=u/vec2(.52,2.);float ca=1.-ba(fract(vec2(u.x/.52,u.y/1.02)),vec2(.11,.06),vec2(.89,.94),fwidth(u)*1.5);c*=mix(.45+.75*la,.95,ca)*(.68+.42*hf(vec2(se,2.)))*(.7+.55*A.r);c=mix(c,vec3(.20,.17,.13),smoothstep(.66,.80,A.r*.6+.3*hf(vec2(se,6.)))*.5);rgF=.7;}
else if(ty<4.5){c*=.75+.5*A.r;rgF=.55;}
else if(ty<5.5){vec3 t=texture2D(map,u*.42).rgb;c=t*vec3(.50,.40,.36)*(.72+.4*texture2D(mur,q*vec2(.03,.04)+se).g+.25*A.r);c=mix(c,vec3(.09,.085,.06),smoothstep(.55,.8,texture2D(mur,vec2(wP.x*.05,wP.z*.09)).g)*.4);}
else if(ty<6.5){float k=fract(q.x/.21),a=sqrt(max(0.,1.-pow(k*2.-1.,2.)));c*=mix(.30+.95*a,.85,smoothstep(.3,.8,fwidth(q.x/.21)))*(.7+.5*A.r);}
else if(ty<7.5){vec2 w=fwidth(u);float li=step(.30,hf(vec2(se,5.)));c=mix(vec3(.05,.06,.07),vec3(.13,.17,.21),u.y*.35);float et=smoothstep(.03+w.y,.03,abs(fract(u.y/.52)-.5)*.52-.0)*step(u.y,1.6);float ob=step(.35,hf(floor(vec2(u.x/.17,u.y/.52))+se))*step(fract(u.y/.52),.25+.5*hf(floor(vec2(u.x/.17,u.y/.52))+se+9.));vec3 pr=mix(vec3(.28,.10,.05),vec3(.30,.27,.16),hf(floor(vec2(u.x/.17,u.y/.52))+3.));feu=li*(vec3(1.,.50,.17)*(.12+.13*u.y)*(1.-.75*ob)+pr*ob*.22)*(1.-et*.6);c=mix(c,pr*.4,ob*.6);rgF=.18;}
else if(ty<8.5){c=texture2D(ens,u).rgb*.55;rgF=.6;}
else if(ty<9.5){vec2 w=fwidth(u);float v=ba(u,vec2(.16,.40),vec2(.84,.94),w);c=mix(vec3(.10,.055,.03)*(.7+.6*A.r),vec3(.07,.08,.09),v);feu=vec3(1.,.58,.25)*v*.30*step(.3,hf(vec2(se,5.)));}
else if(ty<10.5){float b=smoothstep(.47,.53,abs(fract(u.x/.46)-.5)*2.);c=mix(c,vec3(.36,.33,.27),b)*(.75+.4*A.r);}
else if(ty<11.5){c*=.8+.35*sin(u.x*26.+se)*.5+.2*A.r;feu=c*.10;}
else if(ty<12.5){c*=.45+1.2*A.r*A.g*2.;}
else if(ty<13.5){vec2 w=fwidth(u);float pa=ba(fract(u/vec2(.72,1.05)),vec2(.10,.07),vec2(.90,.93),w*2.);c*=mix(.72,1.05,pa)*(.68+.5*A.r);rgF=.6;}
else if(ty<14.5){float l=u.y/.105,a=mix(.5+.5*sin(l*6.2832),.6,smoothstep(.25,.7,fwidth(l)));c*=(.55+.6*a)*(.55+.7*texture2D(mur,u*vec2(.11,.17)+se).g);float tg=smoothstep(.50,.53,texture2D(gra,u*vec2(.10,.16)+se*.37).r)*step(.5,hf(vec2(se,2.)))*ba(u,vec2(.1,.4),vec2(1.9,1.9),vec2(.2));c=mix(c,mix(vec3(.10,.19,.27),vec3(.30,.12,.16),hf(vec2(se,3.))),tg*.45);rgF=.62;}
else{vec2 v=u/vec2(2.45,3.05),f=floor(v),k=v-f,w=max(fwidth(v)*.6,vec2(.004));vec3 M=texture2D(mur,vec2((q.x+se*3.7)/23.,.36+q.y/24.)).rgb;c*=(.58+.75*M.g)*(1.-.35*M.r)*(.9+.2*A.r);float s2=hf(f+se)*900.,h=hf(f+se+2.);vec2 a=(k-vec2(.29,.16))/vec2(.42,.66);vec3 e;vec3 vi=vitre(clamp(a,0.,1.),s2,w/vec2(.42,.66),e);float fe=ba(k,vec2(.29,.16),vec2(.71,.82),w),ca=ba(k,vec2(.235,.12),vec2(.765,.87),w);c=mix(c,c*1.25+.02,ca*.8);vec3 vo=mix(vec3(.055,.085,.075),mix(vec3(.10,.085,.065),vec3(.045,.075,.11),step(.66,hf(vec2(se,5.)))),step(.33,hf(vec2(se,5.))));vo*=.7+.5*hf(vec2(s2,2.));float fer=step(.58,h);vec3 vl=vo*mix(.8+.35*sin(u.y*105.),.85,smoothstep(.2,.6,w.y*8.));c=mix(c,mix(vi,vl,fer),fe);feu=e*fe*(1.-fer)*.9;float cv=ba(k,vec2(.05,.155),vec2(.235,.825),w)+ba(k,vec2(.765,.155),vec2(.95,.825),w);c=mix(c,vl,cv*(1.-fer));c*=1.-.35*ba(k,vec2(.22,.04),vec2(.78,.115),w*2.);rgF=mix(.92,.3,fe*(1.-fer));}
// ombre des pins, avec des percees de soleil
if(wP.z<67.&&wP.y<13.5&&D<75.){float o=0.;{int i=int(clamp(floor((wP.x+41.5)/15.2+.5),0.,6.));vec2 d=(wP.xy-omb[i].xy)/vec2(omb[i].z,1.75);float ld=length(d),yb=omb[i].y-.9;if(ld<1.6){float br=texture2D(gra,wP.xy*.13).r;o=smoothstep(1.12,.72,ld+(br-.5)*.95);}o=max(o,smoothstep(.30,.20,abs(wP.x-mix(omb[i].w,omb[i].x,clamp(wP.y/yb,0.,1.))))*step(wP.y,yb));}ombre_=o;}
if(ty>1.5&&ty<2.5||ty>6.5&&ty<7.5)ombre_=max(ombre_,.93);else if(ty>19.)ombre_=max(ombre_,step(rgF,.5)*.9);
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(V,e),V.fragmentShader=V.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(V,34e3,50)};let he=new Oe(B,ne);return he.renderOrder=5,r.add(he),r.userData={tri:U.length/3},r}async function Cd({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new Xe,l=-62,u=312,f=(F,q)=>Math.sin(F*.041+q*.02)*3.1+Math.sin(F*.093-q*.07+1.3)*1.9+Math.sin(F*.21+q*.16)*.9+Math.sin(F*.47-q*.39)*.45,h=(F,q)=>{let G=(F-l)/74,K=(q-u)/66,j=(F-165)/120,Y=(F+300)/130,Z=(q-330)/80,ie=Math.max(0,(q-195)/60);return(84*Math.exp(-(G*G+K*K)*.95)+46*Math.exp(-(j*j+Z*Z))+52*Math.exp(-(Y*Y+Z*Z))+f(F,q)*Math.min(1,ie)+12)*Math.min(1,.25+ie)},p=[],x=[],T=[],v=[],d=[],M=[],P=(F,q,G,K,j)=>{K&&F.applyMatrix4(K);let Y=p.length/3,Z=F.attributes.position,ie=F.attributes.normal,B=F.attributes.uv;a.set(G);for(let J=0;J<Z.count;J++){p.push(Z.getX(J),Z.getY(J),Z.getZ(J)),x.push(ie.getX(J),ie.getY(J),ie.getZ(J));let ne=B?B.getX(J):0,he=B?B.getY(J):0;T.push(...j?j(ne,he,J):[ne,he]),v.push(a.r,a.g,a.b),d.push(q)}if(F.index)for(let J of F.index.array)M.push(Y+J);else for(let J=0;J<Z.count;J++)M.push(Y+J)};{let G=[],K=[];for(let Y=0;Y<=24;Y++)for(let Z=0;Z<=110;Z++){let ie=Z/110*2-1,B=l+40+Math.sign(ie)*(Math.abs(ie)*150+Math.pow(Math.abs(ie),3)*330),J=196+Math.pow(Y/24,1.1)*150;G.push(B,h(B,J),J)}for(let Y=0;Y<24;Y++)for(let Z=0;Z<110;Z++){let ie=Y*111+Z,B=ie+110+1;K.push(ie,B,ie+1,ie+1,B,B+1)}let j=new st;j.setAttribute("position",new $e(new Float32Array(G),3)),j.setIndex(K),j.computeVertexNormals(),P(j,0,"#8d8674")}{let q=[],G=[],K=Y=>{let Z=Math.abs(Y);return 142+56*Math.exp(-Math.pow((Y-210)/150,2))+66*Math.exp(-Math.pow((Y+330)/170,2))-62*Math.exp(-Math.pow((Y+70)/130,2))+15*Math.abs(Math.sin(Y*.021+.4))+9*Math.abs(Math.sin(Y*.057))+3*Math.sin(Y*.16)+1.6*Math.sin(Y*.41)-Z*.02};for(let Y=0;Y<=170;Y++){let Z=-880+1760*Y/170,ie=K(Z);for(let B=0;B<=5;B++){let J=B/5;q.push(Z+(J<1?Math.sin(Z*.09+B*2.1)*9:0),ie*Math.pow(J,.8)+(J>0&&J<1?Math.sin(Z*.13+B*1.7)*5:0),520+J*85+Math.sin(Z*.07+B)*9+Math.abs(Math.sin(Z*.045+B*.5))*34*(1-J*.6))}}for(let Y=0;Y<170;Y++)for(let Z=0;Z<5;Z++){let ie=Y*6+Z;G.push(ie,ie+1,ie+6,ie+6,ie+1,ie+7)}let j=new st;j.setAttribute("position",new $e(new Float32Array(q),3)),j.setIndex(G),j.computeVertexNormals(),P(j.toNonIndexed(),1,"#a39c8c")}let g=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],U=new je;for(let F=0;F<620;F++){let q=205+Math.pow(o(),.8)*92,G=l+40+c()*(q*.95),K=h(G,q),j=Math.hypot((G-l)/46,(q-u)/58);if(K<16||j<.72||o()<Math.max(0,(K-38)/46))continue;let Y=6+o()*6,Z=5.5+o()*6,ie=7+o()*3;if((K+Z+2-1.7)/q<.165)continue;let B=c()*.35,J=g[o()*7|0];U.makeRotationY(B).setPosition(G,K-1.5,q);let ne=new Mt(Y,Z+1.5,ie);ne.translate(0,(Z+1.5)/2,0);let he=[ie,ie,Y,Y,Y,Y];P(ne,2,J,U.clone(),(w,H,N)=>[w*he[N>>2]/2.6,H*(Z+1.5)/3+(N>>2===2||N>>2===3?-9:0)]);let V=new Ze(.01,1,1,4,1,!0);V.rotateY(Math.PI/4),V.scale(Y*.76,1.8,ie*.76),V.translate(0,Z+2.3,0),P(V.toNonIndexed(),3,"#7a4634",U.clone())}for(let F=0;F<520;F++){let q=o()*6.283,G=Math.sqrt(o()),K=l+Math.cos(q)*G*96,j=u-18+Math.sin(q)*G*72,Y=h(K,j);if(j<206||Math.hypot((K-l)/30,(j-u)/20)<1||j>u+22)continue;let Z=(o()<.35?2.6:1.3)*(.7+.6*o());if((Y+Z*2-1.7)/j<.165)continue;let ie=new Wn(Z,Z>2?1:0),B=ie.attributes.position,J=ie.attributes.normal;for(let ne=0;ne<B.count;ne++){let he=B.getX(ne),V=B.getY(ne),w=B.getZ(ne),H=Math.hypot(he,V,w),N=.78+.4*Math.abs(Math.sin(Math.round(he*7/Z)*1.7+Math.round(V*7/Z)*3.1+Math.round(w*7/Z)*2.3+F));B.setXYZ(ne,he*N,V*N*.72,w*N),J.setXYZ(ne,he/H,V/H+.2,w/H)}ie.translate(K,Y+Z*.45,j),P(ie,4,o()<.5?"#2c3a20":"#3a4526")}let I=.86,m=h(l,u)-3,y=new je().makeRotationY(.42).scale(new oe(I,I,I)).setPosition(l,m,u),R=new je,E=(F,q,G,K,j=0)=>(R.makeRotationY(j).setPosition(q,G,K),F.applyMatrix4(R),F),k=(F,q,G,K,j,Y,Z,ie="#ffffff",B=0,J=0)=>{let ne=new Mt(q-F,K-G,Y-j);ne.translate((F+q)/2,(G+K)/2,(j+Y)/2),P(ne,Z,ie,y,(he,V,w)=>{let H=w>>2;return H<2?[he*(J||B),V]:H<4?[0,-9]:[he*B,V]})},L=(F,q,G,K,j,Y,Z)=>{let ie=new Mt(1,1,1),B=ie.attributes.position;for(let ne=0;ne<B.count;ne++){let he=B.getX(ne)>0,V=B.getY(ne)>0,w=B.getZ(ne)>0,H=V?0:Z;B.setXYZ(ne,he?q+H:F-H,V?Y:j,w?K+H:G-H)}let J=ie.toNonIndexed();J.computeVertexNormals(),P(J,7,"#ffffff",y)};L(-31,27,-19,17,-10,7.5,3.2),L(-38,-20,-13,12,-10,4.5,3),L(16,35,-14,13,-10,5,3),L(-12,10,-25,-15,-10,3.5,2.6),k(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),k(-31.5,27.5,7.5,8.6,16.9,17.5,10),k(-38.4,-31,4.5,5.5,-13.4,-12.9,10),k(27,35.4,5,6,-14.4,-13.9,10);for(let F=0;F<7;F++)L(-27+F*8.4,-25.4+F*8.4,-20.6,-18,-10,5.6,1.4);k(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),k(-20.6,20.6,14.5,15.3,-11.1,11.1,10),k(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),k(-16.5,9,25,25.9,-9.1,9.1,10),k(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),k(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let F=new Ze(6,6,25.4,4,1,!1,Math.PI/4);F.scale(.42,1,1),F.rotateZ(Math.PI/2),E(F,-3.5,30.1,0),P(F,8,"#ffffff",y)}k(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),k(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let F=new Ze(6.2,6.2,10.5,20,1,!0);P(E(F,18.4,20.2,0),6,"#ffffff",y,(G,K)=>[G*9,K]);let q=new zt(6.2,18,8,0,6.2832,0,1.5708);q.scale(1,.62,1),P(E(q,18.4,25.5,0),8,"#ffffff",y)}{let F=new Ze(6.1,6.1,2.2,8);P(E(F,13,29.4,0,.39),5,"#ffffff",y,()=>[0,0]);let q=new Ze(5.5,5.5,6.2,24,1,!0);P(E(q,13,33.4,0),6,"#ffffff",y,(ie,B)=>[ie*12,B]);let G=new Ze(6,5.9,.7,24);P(E(G,13,36.8,0),10,"#ffffff",y);let K=new zt(5.5,32,14,0,6.2832,0,1.5708);K.scale(1,1.12,1);let j=K.attributes.position;for(let ie=0;ie<j.count;ie++){let B=Math.atan2(j.getZ(ie),j.getX(ie)),J=1+.035*Math.pow(Math.abs(Math.cos(B*6)),10);j.setX(ie,j.getX(ie)*J),j.setZ(ie,j.getZ(ie)*J)}K.computeVertexNormals(),P(E(K,13,37,0),8,"#ffffff",y,(ie,B)=>[ie*12,B]);let Y=new Ze(.75,.95,2,10);P(E(Y,13,43.9,0),10,"#ffffff",y);let Z=new zt(.55,10,8);P(E(Z,13,45.3,0),9,"#ffffff",y),k(12.9,13.1,45.6,47.9,-.1,.1,9),k(12.9,13.1,46.9,47.1,-.7,.7,9)}{k(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),k(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),k(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),k(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),k(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),k(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),k(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),k(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let Z of[-1,1])for(let ie of[-1,1]){let B=new qn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(J=>new Pe(...J)),8);P(E(B,-20.5+Z*(5.2-.3),43.1,ie*(5.2-.3)),10,"#ffffff",y)}for(let[Z,ie,B,J,ne,he]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let V=new Ze(J,B,ie-Z,16,1);P(E(V,-20.5,(Z+ie)/2,0),ne,"#ffffff",y,(w,H,N)=>he&&N<34?[w*he,H]:[0,-9])}let G=new qn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(Z=>new Pe(...Z)),18),K=G.attributes.position;for(let Z=0;Z<K.count;Z++){let ie=Math.atan2(K.getZ(Z),K.getX(Z)),B=K.getY(Z),J=B<5.8?1+.07*Math.sin(ie*9+B*.8):1;K.setX(Z,K.getX(Z)*J*(B>5&&B<7.5?1.15:1)),K.setZ(Z,K.getZ(Z)*J*.86)}G.computeVertexNormals(),P(E(G,-20.5,54.4,0),9,"#ffffff",y);let j=new zt(.62,10,8);j.scale(.8,1.5,.8),P(E(j,-20.5+1.15,61.1,-.75),9,"#ffffff",y);let Y=new zt(.36,10,8);P(E(Y,-20.5+1.15,62.2,-.8),9,"#ffffff",y)}for(let F=0;F<9;F++)k(-9+F*.5,-3-F*.1,-9+F*1.4,-8+F*1.4,-31+F*1.5,-24,10);Uc(p,M,[[p,3],[x,3],[T,2],[v,3],[d,1]],0);let z=new st;for(let[F,q,G]of[["position",p,3],["normal",x,3],["uv",T,2],["teinte",v,3],["genre",d,1]])z.setAttribute(F,new $e(new Float32Array(q),G));z.setIndex(M);let $=new Lt({map:n});$.onBeforeCompile=F=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${m.toFixed(2)})/${I.toFixed(2)};
if(ty<.5){float pe=normalize(wN).y,g=smoothstep(.34,.62,A*.55+A2*.35+(pe-.72)*.55);float s1=texture2D(map,vec2(wP.x*.03+wP.z*.012,wP.y*.12)).r,s2=texture2D(map,vec2(wP.x+wP.z*.5,wP.y)*.05+.3).r;vec3 ro=vec3(.25,.222,.18)*mix(.30,1.45,smoothstep(.25,.75,s1*.6+s2*.4));g=max(g,smoothstep(.54,.60,s2*.6+A*.4));c=mix(ro,vec3(.060,.072,.032)*(.45+1.1*A2),g*.9);}
else if(ty<1.5){float st=texture2D(map,vec2(wP.x*.006,wP.y*.021)).r,s2=texture2D(map,vec2(wP.x*.02,wP.y*.011)).r;float rv=texture2D(map,vec2(wP.x*.011+wP.y*.006,wP.y*.0035)).r;c=vec3(.20,.185,.165)*mix(.15,1.9,smoothstep(.28,.72,st*.35+s2*.25+rv*.4));c=mix(c,vec3(.085,.09,.055),smoothstep(.52,.72,s2+.25-wP.y*.0022)*.6);}
else if(ty<2.5){if(uB.y>-1.){vec2 k=fract(uB),w=fwidth(uB)*.7;float f=smoothstep(.17+w.x,.17-w.x,abs(k.x-.5))*smoothstep(.24+w.y,.24-w.y,abs(k.y-.5)),h=hc(floor(uB)+floor(wP.xz*.03));c*=.75+.4*A2;c=mix(c,mix(vec3(.035,.045,.055),vec3(.06,.09,.07),step(.5,h)),f*.9);fe=vec3(1.,.5,.16)*f*step(.90,h)*.35;}}
else if(ty<3.5){c*=.6+.7*A2;}
else if(ty<4.5){c*=.55+.9*A2;c*=mix(.55,1.05,clamp(normalize(wN).y*.5+.5,0.,1.));}
else if(ty<7.5&&ty>6.5){float a=hy/1.05,w=fwidth(a);float j=smoothstep(.42,.5,abs(fract(a)-.5))*(1.-smoothstep(.2,.6,w));c=vec3(.235,.205,.160)*(.55+.7*A2)*(1.-.28*j);c*=mix(.66,1.,smoothstep(-9.,4.,hy));}
else if(ty<8.5&&ty>7.5){float n=.5+.5*cos(uB.x*6.2832);c=vec3(.145,.165,.160)*(.75+.4*A2)*mix(.82,1.08,n);}
else if(ty<9.5&&ty>8.5){c=vec3(.66,.36,.05);fe=vec3(1.,.50,.07)*.42*clamp(dot(normalize(wN),normalize(vec3(-.5,.25,-.85)))+.35,0.,1.);}
else if(ty<10.5&&ty>9.5){c=vec3(.40,.375,.325)*(.75+.35*A2);}
else{// assises alternees de pierre blanche et de pierre verte
float a=hy/1.72,w=fwidth(a),b=smoothstep(.5-w,.5+w,abs(fract(a)*2.-1.));b=mix(b,.45,smoothstep(.35,.9,w));c=mix(vec3(.43,.40,.345),vec3(.125,.150,.125),b)*(.78+.34*A2);
if(ty>5.5&&uB.y>-1.){vec2 f=vec2(fract(uB.x),uB.y),z=fwidth(uB)*.7;float v=ty>10.5?arc(f,.36,.06,.66,.26,z):arc(f,.24,.16,.58,.20,z),e=ty>10.5?0.:arc(f,.34,.08,.60,.27,z);c=mix(c,vec3(.44,.41,.355),e*.85);c=mix(c,vec3(.040,.046,.052),v*.95);}}
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(F,e),t(F,3e5,60)};let A=new Oe(z,$);return A.renderOrder=6,r.add(A),r}async function Pd({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=[],o=[],c=[],a=[],l=[],u=new Xe,f=await new Promise((d,M)=>new Vt().load("quai/mur.webp?v=1",P=>{P.colorSpace=Ft,P.wrapS=P.wrapT=$t,d(P)},0,M)),h=(d,M,P)=>{let g=s.length/3,U=d.attributes.position,I=d.attributes.normal;u.set(M);for(let m=0;m<U.count;m++)s.push(U.getX(m),U.getY(m),U.getZ(m)),o.push(I.getX(m),I.getY(m),I.getZ(m)),c.push(u.r,u.g,u.b),a.push(P);for(let m of d.index.array)l.push(g+m)},p=(d,M,P,g,U,I,m,y)=>{let R=new Mt(Math.abs(M-d),g-P,I-U);R.translate((d+M)/2,(P+g)/2,(U+I)/2),h(R,m,y)};for(let d of[-1,1]){let M=g=>d*g;p(M(112),M(140),0,21,30,118,"#7f6a4c",1),p(M(111.5),M(112),20.4,21.4,29.6,118,"#8a7c64",0),p(M(111.6),M(112),4.9,5.3,30,118,"#8a7c64",0);for(let g=30;g<=118;g+=11)p(M(111.5),M(112),0,21,g-.5,g+.5,"#8a7c64",0);p(M(111.8),M(116),21.4,24.6,58,80,"#7f6a4c",1),p(M(111.4),M(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),p(M(93.5),M(110),0,8.2,57.5,84,"#6d6a5f",2),p(M(93.1),M(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let P=86;for(let g=36.5;g<130;g+=18.5){for(let U of[-3.1,3.1]){let I=new Ze(.75,.85,8.4,14);I.translate(M(P+U),4.2,g),h(I,"#77705f",0)}p(M(P-5),M(P+5),8.3,9.5,g-.9,g+.9,"#77705f",0)}p(M(P-6),M(P+6),9.5,11,27,135,"#7d7665",0),p(M(P-6.3),M(P-5.9),11,11.9,27,135,"#8a8372",0),p(M(P+5.9),M(P+6.3),11,11.9,27,135,"#8a8372",0);for(let g=30;g<135;g+=21){let U=new Ze(.07,.12,8,6);U.translate(M(P-6.1),15.5,g),h(U,"#3e4648",0),p(M(P-6.1),M(P-3.9),19.3,19.45,g-.06,g+.06,"#3e4648",0),p(M(P-4.4),M(P-3.7),19.2,19.32,g-.14,g+.14,"#ffffff",3)}}let x=new st;for(let[d,M,P]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])x.setAttribute(d,new $e(new Float32Array(M),P));x.setIndex(l);let T=new Lt({map:n});T.onBeforeCompile=d=>{d.uniforms.mur={value:f},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(d,e),t(d,46e3,45)};let v=new Oe(x,T);return v.renderOrder=4,r.add(v),r}var qi=Math.random,At=(i,e)=>i+qi()*(e-i),Id=(i,e,t)=>{let n=i.sampleRate,r=e*n|0,s=n*1.5|0,o=i.createBuffer(2,r,n);for(let c=0;c<2;c++){let a=new Float32Array(r+s),l=0,u=0,f=0,h=0;for(let x=0;x<r+s;x++){let T=qi()*2-1;t?(l=(l+.02*T)/1.02,a[x]=l*3.5):(u=.99765*u+T*.099,f=.963*f+T*.2965,h=.57*h+T*1.0527,a[x]=(u+f+h+T*.1848)*.16)}let p=o.getChannelData(c);for(let x=0;x<r;x++)if(x<s){let T=x/s;p[x]=a[x]*Math.sqrt(T)+a[r+x]*Math.sqrt(1-T)}else p[x]=a[x]}return o};function yv(i,e){let t=(y,R)=>{let E=i.createGain();return E.gain.value=y,E.connect(R),E},n=(y,R,E,k)=>{let L=i.createBiquadFilter();return L.type=y,L.frequency.value=R,L.Q.value=E,L.connect(k),L},r=(y,R)=>{if(!i.createStereoPanner)return R;let E=i.createStereoPanner();return E.pan.value=y,E.connect(R),E},s=i.createDynamicsCompressor();s.threshold.value=-20,s.ratio.value=3,s.attack.value=.02,s.release.value=.4,s.connect(e);let o=n("highpass",115,.3,n("lowpass",5e3,.3,t(1.5,s))),c=i.createConvolver();{let y=i.sampleRate,R=y*2.8|0,E=i.createBuffer(2,R,y);for(let k=0;k<2;k++){let L=E.getChannelData(k),z=0;for(let $=0;$<R;$++){let A=$/R,F=.1+.5*Math.pow(1-A,2);z+=F*(qi()*2-1-z),L[$]=z*Math.pow(1-A,2.6)*Math.min(1,$/(y*.02))}}c.buffer=E}c.connect(t(.9,o));let a=(y,R,E=1)=>{let k=i.createBufferSource();return k.buffer=y,k.loop=!0,k.playbackRate.value=E,k.connect(R),k.start(0,qi()*y.duration),k},l=Id(i,11,!0),u=Id(i,13,!1),f=t(.16,o);a(l,n("lowpass",520,.2,f));let h=t(.018,o),p=n("bandpass",420,.5,h);a(u,p,.8);let x=r(0,o),T=t(.8,x),v=t(.035,T);a(u,n("bandpass",620,.45,n("lowpass",1500,.3,v)),.9);let d=[0,1].map(y=>{let R=r(y?.35:-.35,T),E=t(0,R),k=n("bandpass",560,.5,n("lowpass",2200,.3,E));return a(u,k,y?1:.86),{g:E,f:k,t:At(0,2)}}),M=(y,R,E)=>{let k=i.createOscillator(),L=t(0,r(R,T)),z=At(260,620),$=At(.05,.11);k.frequency.setValueAtTime(z,y),k.frequency.exponentialRampToValueAtTime(z*At(1.25,1.7),y+$),L.gain.setValueAtTime(0,y),L.gain.linearRampToValueAtTime(E,y+.012),L.gain.exponentialRampToValueAtTime(1e-4,y+$+.05),k.connect(L),L.connect(c),k.start(y),k.stop(y+$+.08)},P=(y,R,E,k)=>{let L=At(.34,.55),z=i.createOscillator(),$=i.createOscillator(),A=r(R,o),F=i.createGain(),q=n("lowpass",2100,.4,F),G=n("bandpass",1250,.7,q);z.type="triangle",$.type="sawtooth";let K=t(1,G),j=t(.16,G);z.connect(K),$.connect(j);for(let Y of[z,$])Y.frequency.setValueAtTime(k*.8,y),Y.frequency.linearRampToValueAtTime(k*1.16,y+L*.28),Y.frequency.linearRampToValueAtTime(k*1.04,y+L*.6),Y.frequency.exponentialRampToValueAtTime(k*.68,y+L),Y.start(y),Y.stop(y+L+.1);F.gain.setValueAtTime(0,y),F.gain.linearRampToValueAtTime(E,y+L*.25),F.gain.linearRampToValueAtTime(E*.7,y+L*.6),F.gain.linearRampToValueAtTime(0,y+L+.05),F.connect(t(.22,A)),F.connect(t(.8,c))},g=y=>{let R=At(2.4,3.4),E=t(0,n("lowpass",520,.3,t(.35,c)));E.gain.setValueAtTime(0,y),E.gain.linearRampToValueAtTime(.21,y+.9),E.gain.setValueAtTime(.21,y+R-.6),E.gain.linearRampToValueAtTime(0,y+R+1.2);for(let[k,L]of[[116.5,1],[174.6,.7],[233,.45],[349,.16]]){let z=i.createOscillator();z.type="triangle",z.frequency.setValueAtTime(k*.985,y),z.frequency.linearRampToValueAtTime(k,y+.8),z.connect(t(L,E)),z.start(y),z.stop(y+R+1.4)}},U=(y,R)=>{let E=At(.9,1.12),k=r(R,c);for(let[L,z,$]of[[523,1,2.2],[1046*1.003,.35,1.4],[1410,.18,.8]]){let A=i.createOscillator(),F=t(0,k);A.frequency.value=L*E,F.gain.setValueAtTime(0,y),F.gain.linearRampToValueAtTime(.075*z,y+.012),F.gain.exponentialRampToValueAtTime(5e-5,y+$),A.connect(F),A.start(y),A.stop(y+$+.1)}},I=i.currentTime,m={v:I,c:I+At(5,9),h:I+At(28,45),m:I+At(11,18),l:I};return{avance(y=1.2){let R=i.currentTime+y;for(let E of d)for(;E.t+I<R;){let k=Math.max(i.currentTime,E.t+I),L=At(.7,1.9),z=At(1.4,3.6),$=At(.07,.34);E.g.gain.cancelScheduledValues(k),E.g.gain.setTargetAtTime($,k,L*.4),E.g.gain.setTargetAtTime(.008,k+L,z*.38),E.f.frequency.setTargetAtTime(At(620,900),k,L*.5),E.f.frequency.setTargetAtTime(At(330,460),k+L,z*.4);let A=qi()*5|0;for(let F=0;F<A;F++)M(k+L+At(0,z*.7),At(-.5,.5),At(.014,.045));E.t+=L+z+At(0,3.2)*qi()}for(;m.l<R;)f.gain.setTargetAtTime(At(.09,.21),m.l,3),h.gain.setTargetAtTime(At(.006,.034),m.l,2.6),p.frequency.setTargetAtTime(At(330,560),m.l,3),m.l+=At(5,9);for(;m.c<R;){let E=2+(qi()*3|0),k=At(-.8,.8),L=At(.11,.21),z=At(820,1020),$=m.c;for(let A=0;A<E;A++)P($,k+A*.06*(k>0?-1:1),L*(1-A*.15),z*(1-A*.025)),$+=At(.5,.8);m.c+=At(16,38)}for(;m.m<R;){let E=At(-.6,.6);U(m.m,E),qi()<.6&&U(m.m+At(.6,1.3),E),m.m+=At(14,32)}for(;m.h<R;)g(m.h),m.h+=At(95,170)},place(y,R,E){let k=i.currentTime;T.gain.setTargetAtTime(.3+.75*Math.exp(-Math.max(0,R)/9),k,.35),x.pan&&x.pan.setTargetAtTime(Math.sin(E)*.55,k,.25)}}}function Ld(i){let e=null,t=null,n=null,r=!0;try{r=localStorage.getItem("bd_son")!=="0"}catch{}let s=document.createElement("button");s.id="son",s.type="button",s.style.cssText="width:44px;justify-content:center;margin-left:auto;background:none;border:0;padding:0;pointer-events:auto;cursor:pointer;touch-action:manipulation";let o=()=>{s.setAttribute("aria-label",r?"Couper le son":"Mettre le son"),s.setAttribute("aria-pressed",r),s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(r?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+"</svg>"};o();let c=document.querySelector(".haut");c.insertBefore(s,c.children[1]||null);let a=()=>{if(!(!r||document.hidden))try{if(!e){let f=window.AudioContext||window.webkitAudioContext;if(!f)return;e=new f,n=e.createGain(),n.gain.value=0,n.connect(e.destination),t=yv(e,n),t.place(i.x,i.z,i.a),t.avance()}e.state!=="running"&&e.resume().catch(()=>{}),n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(.9,e.currentTime,1.1)}catch(f){console.warn("son",f)}},l=()=>{e&&(n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>{(!r||document.hidden)&&e.state==="running"&&e.suspend().catch(()=>{})},600))};for(let f of["pointerdown","pointerup","pointercancel","touchstart","touchend"])s.addEventListener(f,h=>h.stopPropagation());s.addEventListener("click",f=>{f.stopPropagation(),r=!r;try{localStorage.setItem("bd_son",r?"1":"0")}catch{}o(),r?a():l()});let u=f=>{s.contains(f.target)||(!e||e.state!=="running")&&a()};for(let f of["touchend","pointerup","click"])addEventListener(f,u,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>document.hidden?l():e&&a()),addEventListener("pagehide",()=>{e&&e.suspend().catch(()=>{})}),setInterval(()=>{e&&e.state==="running"&&r&&!document.hidden&&(t.place(i.x,i.z,i.a),t.avance())},400),{etat:()=>e?e.state+" "+n.gain.value.toFixed(2):"attente"}}var Ai={os:[["racine",null,[0,89.518,-0],[-.5,-.5,-.5,.5]],["Pelvis","racine",[0,0,0],[-.5,-.5,-.5,.5]],["Spine","Pelvis",[12.026,-.163,0],[-0,-0,-.0223,.9998]],["L_Thigh","Spine",[-12.021,-.372,8.837],[.0019,.9901,.138,-.0265]],["L_Calf","L_Thigh",[39.904,0,0],[-0,-0,-.0617,.9981]],["L_Foot","L_Calf",[39.669,0,-0],[.0149,-.0197,.0439,.9987]],["L_Toe0","L_Foot",[10.162,13.63,-0],[-0,0,.7071,.7071]],["R_Thigh","Spine",[-12.021,-.372,-8.837],[.0019,.9901,-.138,.0265]],["R_Calf","R_Thigh",[39.904,0,0],[-0,0,-.0617,.9981]],["R_Foot","R_Calf",[39.669,0,-0],[-.0149,.0197,.0439,.9987]],["R_Toe0","R_Foot",[10.162,13.63,0],[-0,0,.7071,.7071]],["Spine1","Spine",[15.317,-.012,-0],[0,0,-.0137,.9999]],["Spine2","Spine1",[15.318,-.012,-0],[-0,-0,.0156,.9999]],["Neck","Spine2",[19.914,1.563,0],[0,-0,.1685,.9857]],["Head","Neck",[6.927,0,-0],[-0,0,-.0729,.9973]],["R_Clavicle","Neck",[-6.207,.709,-7.282],[-.6135,.114,.7713,.1251]],["R_UpperArm","R_Clavicle",[14.108,-0,0],[-.09,-.267,-.0297,.959]],["R_Forearm","R_UpperArm",[28.58,0,0],[0,0,-.1794,.9838]],["R_Hand","R_Forearm",[27.092,0,-0],[.7148,-.0124,.036,.6983]],["L_Clavicle","Neck",[-6.207,.709,7.282],[.6135,-.114,.7713,.1251]],["L_UpperArm","L_Clavicle",[14.108,-0,-0],[.09,.267,-.0297,.959]],["L_Forearm","L_UpperArm",[28.58,-0,-0],[0,-0,-.1794,.9838]],["L_Hand","L_Forearm",[27.092,-0,0],[-.7148,.0124,.036,.6983]]],C:{repos:[2.7333333492279053,41,0],marche:[1.2000000476837158,18,3936],travail:[11.633333206176758,174,5664]},m:[[3418,14316,0,103828],[3146,14124,103828,97460]],g:201288};var oi=new wt,cs=new wt,Iu=new wt,Lu=new oe,bv=new oe,Bc=Ai.os.length,Fc=Bc*4+4,fo=Object.fromEntries(Ai.os.map((i,e)=>[i[0],e])),Oc=async()=>{let[i,e,t]=await Promise.all([fetch("quai/dockers.bin?v=1").then(n=>{if(!n.ok)throw Error("dockers");return n.arrayBuffer()}),...[1,2].map(n=>new Vt().loadAsync("quai/docker"+n+".webp?v=1"))]);for(let n of[e,t])n.colorSpace=_t,n.anisotropy=2;return{b:i,t:[e,t],g:new Int16Array(i.slice(Ai.g))}},Du=null,Nu=(i,e,t)=>{if(!Du){let r=document.createElement("canvas");r.width=r.height=64;let s=r.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.45,"rgba(0,0,0,.62)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,64,64),Du=new qt(r)}let n=new Oe(new vt(i,e).rotateX(-Math.PI/2),new Ot({map:Du,color:0,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return n.renderOrder=12,n};function ls(i,e,{mat:t,cube:n}){let[r,s,o]=Ai.m[e],c=new Int16Array(i.b.slice(o,o+r*6)),a=new Uint16Array(i.b.slice(o+r*6,o+r*10)),l=new Uint16Array(i.b.slice(o+r*10,o+r*10+s*2)),u=o+r*10+s*2,f=new st,h=new Float32Array(r*3);for(let g=0;g<r*3;g++)h[g]=c[g]/150;f.setAttribute("position",new $e(h,3)),f.setAttribute("uv",new $e(a,2,!0)),f.setAttribute("normal",new $e(new Int8Array(i.b.slice(u,u+r*4)),4,!0)),f.setAttribute("skinIndex",new $e(new Uint8Array(i.b.slice(u+r*4,u+r*8)),4)),f.setAttribute("skinWeight",new $e(new Uint8Array(i.b.slice(u+r*8,u+r*12)),4,!0)),f.setIndex(new $e(l,1));let p=Ai.os.map(([g,,U,I])=>{let m=new Vr;return m.name=g,m.position.fromArray(U),m.quaternion.fromArray(I),m});Ai.os.forEach(([,g],U)=>{g&&p[fo[g]].add(p[U])});let x=new Lt({map:i.t[e]});x.onBeforeCompile=g=>t(g,n);let T=new Ds(f,x);T.add(p[0]),T.updateMatrixWorld(!0),T.bind(new Ns(p)),T.frustumCulled=!1,T.receiveShadow=!0;let v=new ft;T.scale.setScalar(.01),v.add(T);let d=Nu(1.15,1.15,.55);d.position.y=.022,v.add(d);let M=(g,U,I,m)=>{let[y,R,E]=Ai.C[g],k=(U/y%1+1)%1*R,L=k|0,z=E+L*Fc,$=E+(L+1)%R*Fc,A=I*4,F=i.g;return m.set(F[z+A],F[z+A+1],F[z+A+2],F[z+A+3]).normalize(),Iu.set(F[$+A],F[$+A+1],F[$+A+2],F[$+A+3]).normalize(),m.slerp(Iu,k-L)},P=(g,U,I)=>{let[m,y,R]=Ai.C[g],E=(U/m%1+1)%1*y,k=E|0,L=i.g;return(L[R+k*Fc+Bc*4+I]*(1-E+k)+L[R+(k+1)%y*Fc+Bc*4+I]*(E-k))/100};return{G:v,os:fo,mesh:T,bone:g=>p[fo[g]],pose(g,U,I,m,y){for(let R=0;R<Bc;R++)M(I,m,R,oi),y<1&&(M(g,U,R,cs),oi.copy(cs.slerp(oi,y))),p[R].quaternion.copy(oi);for(let R=0;R<3;R++){let E=P(I,m,R),k=y<1?P(g,U,R)*(1-y)+E*y:E;p[0].position.setComponent(R,k)}},plie(g,U){p[fo[g]].quaternion.multiply(oi.setFromAxisAngle(Lu.set(0,0,1),U))},vise(g,U,I,m,y=1){if(y<=0)return;let R=p[fo[g]];v.updateMatrixWorld(!0),R.getWorldQuaternion(oi),Lu.set(1,0,0).applyQuaternion(oi),cs.setFromUnitVectors(Lu,bv.set(U,I,m).normalize()),cs.slerp(Iu.identity(),1-y),cs.multiply(oi),R.parent.getWorldQuaternion(oi),R.quaternion.copy(oi.invert().multiply(cs))}}}async function Dd(i,{mat:e,cube:t,outils:n}){let{L:r,met:s,bo:o,tige:c,M:a,tracteur:l,ROUES:u,formeRoue:f,remorque:h,marque:p,fab:x,RA:T}=n,v=new ft,d="#cfc8b6",M="#1d4f6e",P="#3d4447",g="#15181a",U=[[.62,.54,.42],[.62,.54,.42],[1.5,1.28,.96],[.46,.39,.29],[.95,.98,1],[.5,.43,.33]].map(Y=>new oe(...Y)),I=x(0,U,1),m=[],y=[],R=(...Y)=>o(...Y,m),E=(...Y)=>o(...Y,y),k=(Y,Z,ie,B,J=13,ne=8)=>c(Y,Z,ie,B,J,ne,m),L=-27.6,z=.95,$=-92,A=T;R(A-11.5,A-5.9,-1.6,8.2,L-.5,L,M,13),R(A+5.9,A+11.5,-1.6,8.2,L-.5,L,M,13),R(A-5.9,A+5.9,-1.6,z-.02,L-.5,L,M,13),R(A-5.9,A+5.9,7,8.2,L-.5,L,M,13);for(let Y of[-1,1])R(A+Y*11.5-.2,A+Y*11.5+.2,-1.6,8.2,-140,L,M,13);R(A-11.7,A+11.7,8.2,8.5,-140,L+.3,"#8a1c10",13),R(A-11.3,A+11.3,8.5,11.2,-138,L-.3,d,13),R(A-11.6,A+11.6,11.2,11.4,-138,L+.2,"#9b978c",13),R(A-10.6,A+10.6,11.4,14.1,-134,L-4.5,d,13),R(A-11,A+11,14.1,14.3,-134,L-3.6,"#9b978c",13),R(A-9.4,A+9.4,14.3,17,-128,L-11,d,13),R(A-9.8,A+9.8,17,17.2,-128,L-10.2,"#9b978c",13);for(let[Y,Z,ie]of[[9.3,L-.28,9.8],[12.1,L-4.48,9],[15,L-10.98,8]])for(let B=-ie;B<=ie-1;B+=1.95)(Y>10||Math.abs(B+.6)>4.4)&&R(A+B,A+B+1.15,Y,Y+1.05,Z,Z+.02,"#c98a3a",15);let F=(Y,Z,ie)=>{for(let B of[.5,1])k([A-ie,Y+B,Z],[A+ie,Y+B,Z],.025,"#d8d2c0",13,4);for(let B=-ie;B<=ie;B+=1.6)k([A+B,Y,Z],[A+B,Y+1,Z],.025,"#d8d2c0",13,4)};F(11.4,L+.1,11.4),F(14.3,L-3.7,10.8),F(17.2,L-10.3,9.6),R(A-2.6,A+2.6,17.2,23.5,-62,-54,M,13),R(A-2.7,A+2.7,20,21.6,-62.1,-53.9,"#e0a52c",13),R(A-2.75,A+2.75,23.5,24,-62.2,-53.8,g,13),k([A,17.2,-44],[A,25,-44],.16,"#d8d2c0"),k([A-2,23,-44],[A+2,23,-44],.06,"#d8d2c0"),R(A-6.15,A-5.75,z,7.1,L-.6,L+.12,"#000000",16),R(A+5.75,A+6.15,z,7.1,L-.6,L+.12,"#000000",16),R(A-6.15,A+6.15,6.95,7.35,L-.6,L+.12,"#a8690f",13),R(A-5.4,A+5.4,z-.18,z+.03,L-.3,-24.2,"#565b5c",5);for(let Y of[-1,1])k([A+Y*5.5,z,-25],[A+Y*5.95,6.8,L],.05,g,5),R(A+Y*6.9-.25,A+Y*6.9+.25,5.6,6,L,L+.25,g,13),R(A+Y*6.9-.2,A+Y*6.9+.2,5.64,5.96,L+.25,L+.27,"#f0dcae",15),k([A+Y*9.3,1.2,L],[A+Y*15,.5,-1.2],.045,"#9a8a68",9,6);R(A-3.7,A+3.7,8.72,11,L-.3,L-.18,M,13);for(let Y=$;Y<L-.5;Y+=3.2)E(A-10.9,A+10.9,z-.2,z,Y,Y+3.2,"#4d5250",5);for(let Y of[-1,1]){E(A+Y*11-.1,A+Y*11+.1,z,7,$,L-.5,d,13);for(let Z=$+1;Z<L-1;Z+=3.2)E(A+Y*10.7-.2,A+Y*10.7+.2,z,6.9,Z-.1,Z+.1,"#b0aa9a",13);for(let Z of[2,2.25])E(A+Y*10.5-.05,A+Y*10.5+.05,Z,Z+.08,$,L-.6,"#8a1c10",13)}E(A-11,A+11,6.9,7.1,$,L-.5,"#b0aa9a",13);for(let Y=$+1;Y<L-1;Y+=3.2)E(A-11,A+11,6.45,6.9,Y-.1,Y+.1,"#9a9486",13);for(let Y of[-7,-2.2,2.2,7])for(let Z=$+2.4;Z<L-1.5;Z+=6.4)E(A+Y-.12,A+Y+.12,6.32,6.42,Z-.9,Z+.9,g,13),E(A+Y-.09,A+Y+.09,6.28,6.33,Z-.85,Z+.85,"#fff0cf",15);E(A-11,A+11,z,7,$-.2,$,d,13);for(let Y of[-8.9,-5.3,-1.8,1.8,5.3,8.9])E(A+Y-.06,A+Y+.06,z,z+.006,$+2,L-1.5,"#b8922c",5);for(let Y of[-10.6,-7.1,-3.55,0,3.55,7.1,10.6])for(let Z=$+4;Z<L-2;Z+=4.8)E(A+Y-.12,A+Y+.12,z,z+.012,Z-.12,Z+.12,g,5);let q=(Y,Z,ie,B=a)=>{let J=r.length,ne=u.length;Y();let he=pt(r.splice(J)),V=u.splice(ne),w=new ft;w.add(new Oe(he,B));let H=new on(f(),B,V.length),N=new je;return V.forEach(([W,ce,Q,se,te],ee)=>H.setMatrixAt(ee,N.compose(new oe(W,ce,Q),new wt,new oe(te,se,se)))),H.frustumCulled=!1,w.add(H),ie!=null&&w.add(p(ie)),w.applyMatrix4(Z),w.traverse(W=>{W.receiveShadow=!0}),v.add(w),w},G=(Y,Z,ie,B=0,J=0)=>new je().makeTranslation(Y,Z,ie).multiply(new je().makeRotationY(B)).multiply(new je().makeRotationX(J)),K=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f"];[[-8.9,-79,1,0],[-8.9,-56.5,3,4],[8.9,-78,2,3],[8.9,-57.5,0,7],[-5.3,-74,4,2]].forEach(([Y,Z,ie,B])=>q(()=>h(0,0,K[ie],1,B),G(A+Y*.98,z,Z),B,I));let j=Math.atan(z/24.9);if(i==="a")q(()=>{h(0,0,K[0],0,0),l(0,1.2,"#a8690f",1)},G(A,.36,-14.6,0,j),0);else{q(()=>{h(0,0,K[1],0,1),l(0,1.2,"#a8690f",1)},G(A+.25,z,-40.6,Math.PI+.045),1,I);for(let ie of[-69.5,-55.2])E(A-1.7,A+1.7,z+.007,z+.014,ie-.08,ie+.08,"#e0c04a",5);let Y=await Oc(),Z=ls(Y,1,{mat:e,cube:U});Z.mesh.material.onBeforeCompile=ie=>{e(ie,U),ie.fragmentShader=ie.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")},Z.pose("repos",.4,"repos",.4,1),Z.G.position.set(A+1.25,z,-60.4),Z.G.rotation.y=-.12,v.add(Z.G),Z.vise("L_UpperArm",1,.1,.12),Z.vise("L_Forearm",1,.1,.1),Z.vise("L_Hand",1,.1,.1),Z.vise("R_UpperArm",-.5,-.8,.25),Z.vise("R_Forearm",-.1,.35,.9)}for(let[Y,Z]of[[m,a],[y,I]]){let ie=new Oe(pt(Y),Z);ie.receiveShadow=!0,v.add(ie)}{let Y=document.createElement("canvas");Y.width=1024,Y.height=300;let Z=Y.getContext("2d");Z.textAlign="center",Z.textBaseline="middle",Z.fillStyle="#efe8d6",Z.font="700 150px Oswald",Z.letterSpacing="18px",Z.fillText("LA SARDINE",520,100),Z.font="700 74px Oswald",Z.letterSpacing="14px",Z.fillText("MARSEILLE",520,232);let ie=new qt(Y);ie.colorSpace=_t,ie.anisotropy=4;let B=(J,ne,he,V)=>{let w=new Lt({map:ie,transparent:!0,depthWrite:!1});w.onBeforeCompile=N=>e(N,t);let H=new Oe(new vt(J,J*.293),w);H.position.set(ne,he,V),H.renderOrder=3,v.add(H)};B(4.9,A+8.75,3.4,L+.02),B(6.4,A,9.86,L-.16)}return v}var Sv=[{cle:"sifflet",nom:"Sifflet \xE0 bille",pour:"Placeur ro-ro",r:0,prix:160,v:[.3,.5,.7],dit:i=>`Le chauffeur r\xE9agit ${Math.round(i*100)} % plus vite`,txt:"M\xEAme les sourds se retournent."},{cle:"batons",nom:"B\xE2tons lumineux",pour:"Placeur ro-ro",r:0,prix:220,v:[.25,.4,.55],dit:i=>`Une rayure te co\xFBte ${Math.round(i*100)} % de moins`,txt:"Vol\xE9s \xE0 l\u2019a\xE9roport de Marignane, para\xEEt-il."},{cle:"visseuse",nom:"Visseuse neuve",pour:"Saisissage",r:1,prix:480,v:[.1,.2,.3],dit:i=>`Batterie jamais \xE0 plat, serre ${Math.round(i*100)} % plus vite`,txt:"Charg\xE9e. Oui, vraiment charg\xE9e."},{cle:"barre",nom:"Barre rallong\xE9e",pour:"Saisissage",r:0,prix:190,v:[.12,.22,.32],dit:i=>`Les cha\xEEnes demandent ${Math.round(i*100)} % de force en moins`,txt:"Un bout de tuyau, mais bien choisi."},{cle:"gants",nom:"Gants qui collent",pour:"Les twists",r:0,prix:200,v:[.08,.16,.24],dit:i=>`Le bac \xE0 twists pardonne ${Math.round(i*100)} cm de plus`,txt:"On les enl\xE8ve le soir, avec de la patience."},{cle:"talkie",nom:"Talkie-walkie",pour:"Les twists",r:1,prix:420,v:[.6,1.2,1.8],dit:i=>`${String(i).replace(".",",")} s de plus pour crier au portiqueur`,txt:"Canal 7. Le 8, c\u2019est la pizzeria."},{cle:"spanner",nom:"Spanner long",pour:"Les barres",r:0,prix:240,v:[.12,.22,.32],dit:i=>`Les ridoirs se serrent ${Math.round(i*100)} % plus vite`,txt:"Il ne rentre pas dans le vestiaire."},{cle:"siege",nom:"Si\xE8ge suspendu",pour:"Portiqueur",r:1,prix:650,v:[.14,.26,.38],dit:i=>`Le conteneur balance ${Math.round(i*100)} % de moins`,txt:"Ton dos te dit merci. Le conteneur aussi."},{cle:"camera",nom:"Cam\xE9ra de spreader",pour:"Portiqueur",r:1,prix:560,v:[4,8,12],dit:i=>`${i} s de plus avant de perdre des points`,txt:"On voit enfin ce qu\u2019on fait."},{cle:"thermos",nom:"Thermos de M\xE9m\xE9",pour:"Tous les postes",r:2,prix:1400,v:[.05,.08,.12],dit:i=>`Toutes tes paies, + ${Math.round(i*100)} %`,txt:"Personne ne sait ce qu\u2019il y a dedans."}],wv=[{cle:"pan",nom:"Pan bagnat",pour:"Une fois, au prochain poste",r:0,dit:()=>"Ta prochaine paie, + 30 %",txt:"L\u2019huile coule jusqu\u2019au coude."},{cle:"cafe",nom:"Caf\xE9 du foyer",pour:"Une fois, au prochain poste",r:0,dit:()=>"Tes \xE9toiles comptent double",txt:"La cuill\xE8re tient debout toute seule."}],Av=[{cle:"petrole",nom:"Gilet p\xE9trole",r:0,prix:180,c:["#12586b","#f2e3b8","#e9eef0"]},{cle:"rascasse",nom:"Gilet rascasse",r:0,prix:180,c:["#a32a1c","#ffb04a","#ece4d6"]},{cle:"minuit",nom:"Gilet minuit",r:1,prix:520,c:["#1a2140","#5fd0e6","#dff6ff"]},{cle:"calanque",nom:"Gilet calanque",r:1,prix:520,c:["#1f9d8a","#fff2d2","#f4f7f4"]},{cle:"rose",nom:"Gilet flamant",r:1,prix:620,c:["#e0558a","#ffe27a","#fff4f4"]},{cle:"or",nom:"Gilet noir et or",r:2,prix:3200,c:["#15151a","#d9a93e","#ffe39a"]}],Tv=[{cle:"chauffe",nom:"Bleu de chauffe",r:0,prix:300,txt:"Il se lave tout seul au bout de dix ans."},{cle:"virage",nom:"Virage nord",r:0,prix:450,txt:"Pour les soirs de match, et les lendemains."},{cle:"boule",nom:"Dimanche au boulodrome",r:0,prix:600,txt:"Mauvaise foi incluse."},{cle:"mistral",nom:"Coupe-vent Mistral",r:1,prix:900,txt:"Il claque au vent, mais ne l\xE2che rien."},{cle:"cuir",nom:"Blouson de Karim",r:1,prix:1500,et:20,txt:"Il jure que c\u2019est du cuir."},{cle:"capitaine",nom:"Capitaine au long cours",r:2,prix:2800,et:34,txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non."},{cle:"costume",nom:"Costume de l\u2019Estaque",r:2,prix:5e3,et:52,txt:"Pour signer des papiers sans les lire.",hors:1},{cle:"legende",nom:"La L\xE9gende",r:2,prix:15e3,et:108,txt:"On t\u2019entend arriver sans que tu parles.",hors:1},{cle:"pyjama",nom:"Pyjama de garde",r:1,prix:0,seul:1,txt:"Embauche \xE0 six heures, r\xE9veil \xE0 moins cinq."},{cle:"touriste",nom:"Touriste perdu",r:1,prix:0,seul:1,txt:"Il cherche la plage depuis mardi."},{cle:"pasteque",nom:"Past\xE8que de juillet",r:1,prix:0,seul:1,txt:"Ne reste pas trop longtemps au soleil."},{cle:"sardine",nom:"Sardine fra\xEEche",r:1,prix:0,seul:1,txt:"Celle qui a bouch\xE9 le port, c\u2019est toi."},{cle:"homard",nom:"Homard de la rade",r:2,prix:0,seul:1,txt:"On \xE9vite de te parler de cuisson."},{cle:"disco",nom:"Fi\xE8vre du samedi",r:2,prix:0,seul:1,txt:"On te voit depuis le Frioul."},{cle:"scaphandre",nom:"Scaphandrier",r:2,prix:0,seul:1,txt:"Pour chercher le t\xE9l\xE9phone tomb\xE9 \xE0 l\u2019eau."},{cle:"roi",nom:"Roi du port",r:2,prix:0,seul:1,txt:"\xC9lu par lui-m\xEAme, \xE0 l\u2019unanimit\xE9."}],Ev=[{cle:"glaciere",nom:"Glaci\xE8re",r:0,prix:150,txt:"Trois gla\xE7ons, et beaucoup d\u2019optimisme."},{cle:"chaise",nom:"Chaise de camping",r:0,prix:220,txt:"Interdite sur le quai. Donc confortable."},{cle:"poste",nom:"Poste radio",r:1,prix:700,txt:"Il ne capte que les matchs perdus."},{cle:"gabian",nom:"Gaston le gabian",r:2,prix:2600,txt:"Il ne t\u2019aime pas. Il aime ton sandwich."}],po=(i,e)=>i.map(t=>({...t,genre:e})),zM=[...po(Sv,"matos"),...po(wv,"coups"),...po(Av,"gilets"),...po(Tv,"tenues"),...po(Ev,"decos")];var Nd=[[0,"Docker occasionnel",1],[4,"Nouveau docker",1.1],[10,"Docker",1.2],[20,"Chauffeur",1.3],[34,"Pointeur",1.4],[52,"Docker mensuel",1.55],[76,"Contrema\xEEtre",1.7],[108,"Chef de service",1.9],[150,"Directeur du port",2.2],[210,"L\xE9gende du port",2.6]],Rv=12,Ud=[{cle:"placeur",nom:"Placeur ro-ro",le:"Le placeur",et:0,x:2,paie:64,page:"placeur.html?v=7",mot:"Cinq remorques \xE0 ranger dans la cale"},{cle:"saisie",nom:"Saisissage",le:"Le saisissage des remorques",et:4,x:2,paie:87,page:"saisie.html?v=4",mot:"Quatre remorques \xE0 encha\xEEner dans la cale"},{cle:"twists",nom:"Les twists",le:"Le poste des twists",et:10,x:3,paie:104,page:"twist.html?v=4",mot:"Six bo\xEEtes sous le portique"},{cle:"barres",nom:"Les barres",le:"Le saisissage des conteneurs",et:10,x:3,paie:101,page:"barres.html?v=3",mot:"Quatre croix \xE0 serrer au spanner, \xE0 bord"},{cle:"grue",nom:"Portiqueur",le:"Le portique",et:20,x:4,paie:118,page:"grue.html?v=4",mot:"Cinq conteneurs, trente m\xE8tres plus bas"}],zc=i=>((i||{}).etoiles||0)+((i||{}).xp||0)/Rv,us=i=>Nd.filter(e=>i>=e[0]).pop(),Cv=i=>Nd.find(e=>i<e[0]),Gc=(i,e)=>zc(i)>=e.et||!!((i||{}).records||{})[e.cle],Fd=i=>{let e=Cv(i);if(!e)return 1;let t=us(i);return(i-t[0])/(e[0]-t[0])};var Pv={placeur:{x:-16.8,z:9.5,nom:"Farid",v:"#f0641c",b:"#3a3f47",c:"#f2f0ea",p:[.86,.74,.64],ba:"#17110d",k:0,t:1,dit:"J\u2019ai cinq remorques et pas de place. Tu me les ranges ?"},saisie:{x:-15.2,z:23,nom:"Ange",v:"#e9df2c",b:"#7c2f22",c:"#2f6fc0",p:[1.02,.95,.9],k:1,t:.96,dit:"Si \xE7a roule en mer, c\u2019est pour toi. Alors serre."},twists:{x:15.6,z:22.5,nom:"Marius",v:"#8fd03a",b:"#22344f",c:"#c8321f",p:[.98,.88,.82],ba:"#a7a29b",k:0,t:1.02,dit:"Six bo\xEEtes, vingt-quatre twists. Et tes doigts, garde-les."},barres:{x:-1.2,z:5.2,nom:"Mamadou",v:"#f08a1a",b:"#6a6a45",c:"#f0c224",p:[.56,.42,.35],k:0,t:1.07,dit:"En croix, et au spanner. La mer, elle pardonne pas."},grue:{x:11.8,z:9.8,nom:"Loulou",v:"#2b62b8",b:"#b7ab92",c:"#f2f0ea",p:[1,.92,.88],ba:"#5a3a22",k:1,t:.98,dit:"Trente m\xE8tres l\xE0-haut. T\u2019as pas le vertige, au moins ?"}},Uu=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function Iv(i,e){let t=i.image,n=1152,r=768,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,n,r);let c=o.getImageData(0,0,n,r),a=c.data,l=Uu(e.v),u=Uu(e.b),f=Uu(e.c),h=(x,T,v)=>{for(let d=0;d<3;d++)a[x+d]=Math.min(255,T[d]*v)};for(let x=0,T=0;x<r;x++)for(let v=0;v<n;v++,T+=4){let d=a[T],M=a[T+1],P=a[T+2],g=v/n;g>.667?x/r<.4?(a[T]=Math.min(255,d*e.p[0]),a[T+1]=Math.min(255,M*e.p[1]),a[T+2]=Math.min(255,P*e.p[2])):x/r>.49&&g<.84&&!(g>.785&&x/r<.64)&&h(T,f,Math.min(1.1,Math.max(d,M,P)/(e.k?190:232))):d>110&&M>90&&P<M*.55&&d>=M*.95?h(T,l,Math.min(1.15,d/246)):P>d*1.35&&P>34?h(T,u,Math.min(1.5,P/(e.k?130:140))):e.k&&x/r>.82&&d>P*1.15&&d>90&&(a[T]=d*e.p[0],a[T+1]=M*e.p[1],a[T+2]=P*e.p[2])}if(o.putImageData(c,0,0),e.ba){let x=e.k?.9135:.8315,T=.192,v=document.createElement("canvas");v.width=n,v.height=r;let d=v.getContext("2d");d.fillStyle=e.ba;for(let M=0;M<5200;M++){let P=Math.random()*Math.PI,g=.55+Math.random()*.55,U=x+Math.cos(P)*.04*g*1.15,I=T+Math.sin(P)*.06*g-.006;d.globalAlpha=.3+Math.random()*.3,d.fillRect(U*n,I*r,1.5,3.2)}for(let M=0;M<900;M++)d.globalAlpha=.4,d.fillRect((x+(Math.random()-.5)*.036)*n,(T-.0045+(Math.random()-.5)*.008)*r,1.5,2.4);o.drawImage(v,0,0)}let p=new qt(s);return p.colorSpace=_t,p.anisotropy=2,p.flipY=i.flipY,p}var Lv={fl:'<svg viewBox="0 0 12 20" aria-hidden="true"><path d="M9.5 2L2 10l7.5 8"/></svg>'};function Bd({D:i,mat:e,cube:t,J:n,cam:r}){let s=new ft,o=document.createElement("style");o.textContent=`@font-face{font-family:Marcellus;src:url(/assets/fonts/marcellus-latin-400-normal.woff2) format('woff2');font-display:swap}@font-face{font-family:Jost;src:url(/assets/fonts/jost-latin-400-normal.woff2) format('woff2');font-display:swap}
.haut{z-index:3}.haut>*{font-family:Jost,sans-serif;font-weight:400;letter-spacing:0}.haut #sous{font:400 21px Marcellus,serif;color:#f3d48e}#mot{font-family:Jost,sans-serif!important}
.gens{all:unset;box-sizing:border-box;position:fixed;left:0;top:0;min-height:44px;padding:4px 10px;display:flex;flex-direction:column;align-items:center;justify-content:center;white-space:nowrap;text-align:center;font:400 20px/1.1 Marcellus,serif;color:#fff;text-shadow:0 1px 3px rgba(12,10,14,.9),0 0 12px rgba(12,10,14,.85);cursor:pointer;opacity:0;visibility:hidden;transition:opacity .25s;will-change:transform;touch-action:manipulation;z-index:1}.gens.on{opacity:1;visibility:visible}.gens small{font:400 14px/1.25 Jost,sans-serif;color:#f3d48e}.gens svg{display:none;width:9px;height:15px;fill:none;stroke:#f3d48e;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.gens.cote{flex-direction:row;gap:9px;background:rgba(15,14,17,.46);font-size:17px;border-radius:0 22px 22px 0;padding:4px 15px 4px 12px}.gens.cote svg{display:block}.gens.cote small{display:none}.gens.cote.d{flex-direction:row-reverse;border-radius:22px 0 0 22px;padding:4px 12px 4px 15px}.gens.cote.d svg{transform:scaleX(-1)}.gens.non{color:rgba(255,255,255,.72)}
#prendre{position:fixed;left:0;right:0;bottom:0;z-index:2;padding:70px 26px calc(env(safe-area-inset-bottom) + 22px);background:linear-gradient(transparent,rgba(15,14,17,.82) 64px,rgba(15,14,17,.92));font:400 17px/1.35 Jost,sans-serif;color:#fff;text-align:center;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .25s,transform .25s;pointer-events:none}#prendre.on{opacity:1;visibility:visible;transform:none}#prendre.on~#mot{opacity:0!important}#prendre h2{font:400 27px/1.15 Marcellus,serif;color:#f3d48e}#prendre p{max-width:420px;margin:6px auto 14px}#prendre a{pointer-events:auto;display:block;max-width:340px;margin:0 auto;min-height:52px;font:400 20px/50px Marcellus,serif;color:#fff;text-decoration:none;border:1px solid #f3d48e;border-radius:27px;touch-action:manipulation}#prendre a:active{background:rgba(243,212,142,.18)}#prendre a.non{border-color:rgba(255,255,255,.28);color:rgba(255,255,255,.78);font:400 17px/50px Jost,sans-serif}
@media (orientation:landscape) and (max-height:500px){#prendre{left:auto;width:360px;top:0;padding:0 calc(env(safe-area-inset-right) + 24px) 0 50px;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(90deg,transparent,rgba(15,14,17,.82) 50px,rgba(15,14,17,.9))}#prendre a{width:100%}}`,document.head.append(o);let c=document.getElementById("mot"),a=document.getElementById("vue"),l=document.createElement("section");l.id="prendre",l.innerHTML="<h2></h2><p></p><a></a>",document.body.insertBefore(l,c);let[u,f,h]=l.children,p=()=>((window.COMPTE||{}).jeu||{}).docker||{},x=(L,z={})=>{let $=new Lt({color:L,...z});return $.onBeforeCompile=A=>e(A,t),$},T={placeur:L=>{let z=new Oe(new Ze(2.1,2.1,34,12),new Ot({color:"#ff7a2c",toneMapped:!1}));z.position.y=22;let $=new Oe(new Ze(2.4,2.4,16,12),x("#1b1c1f"));$.position.y=-2,L.add(z,$)},saisie:L=>{let z=new Oe(new Ze(4.4,4.4,17,14),x("#1f6f7c"));z.position.y=9;let $=new Oe(new Ze(1.4,2.6,11,10),x("#9aa0a5"));$.position.y=23;let A=new Oe(new Mt(4.6,5.4,17),x("#1b1c1f"));A.position.set(0,5,-9);let F=new Oe(new Mt(8,10,6),x("#1f6f7c"));F.position.set(0,5,-19),L.add(z,$,A,F),L.rotation.x=.3},twists:L=>{for(let $ of[-3,7]){let A=new Oe(new Mt(8,7,12),x("#8b9298"));A.position.y=$,L.add(A)}let z=new Oe(new Ze(1.2,1.2,17,8),x("#d9a02c"));z.rotation.z=1.57,z.position.set(6,2,0),L.add(z)},barres:L=>{let z=new Oe(new Ze(1.9,1.9,150,10),x("#9aa0a5"));z.position.y=-4;let $=new Oe(new Bi(5,1.7,8,18,4.4),x("#9aa0a5"));$.position.y=74;let A=new Oe(new Ze(2.5,2.5,26,10),x("#d9a02c"));A.position.y=-62,L.add(z,$,A)},grue:L=>{let z=new Oe(new Mt(6,15,4),x("#1b1c1f"));z.position.y=5;let $=new Oe(new Ze(.6,.8,15,8),x("#1b1c1f"));$.position.set(-1.8,20,0);let A=new Oe(new Mt(6.4,5,4.4),x("#e0662a"));A.position.y=-1,L.add(z,$,A)}},v=Ud.map((L,z)=>{let $=Pv[L.cle],A=ls(i,$.k,{mat:e,cube:t}),F=document.createElement("button");A.mesh.material.map=Iv(i.t[$.k],$),A.G.position.set($.x,0,$.z),A.G.scale.setScalar($.t),s.add(A.G);let q=new ft;T[L.cle](q),q.position.set(8,0,3),q.traverse(K=>{K.frustumCulled=!1}),A.bone("R_Hand").add(q),F.type="button",F.className="gens",F.innerHTML=Lv.fl+`<span>${L.nom}</span><small></small>`,document.body.insertBefore(F,l);let G={...L,...$,metier:L.nom,prenom:$.nom,d:A,e:F,h:q,s:F.lastElementChild,w:0,m:"",ph:z*1.7};return F.onclick=()=>g(G),G}),d=new oe,M=null,P=L=>{let z=n.x-L.x,$=n.z-L.z,A=Math.hypot(z,$)||1,F=3.1;return{x:Math.max(-19.8,Math.min(19.4,L.x+z/A*F)),z:Math.max(.6,Math.min(32.4,L.z+$/A*F)),a:Math.atan2(L.x-n.x<0?n.x-L.x:-(L.x-n.x),n.z-L.z)}};function g(L){n.va={p:L,...P(L)},c.classList.remove("on")}let U=null;a.addEventListener("pointerdown",L=>{n.va=null,U={id:L.pointerId,x:L.clientX,y:L.clientY,t:L.timeStamp}}),a.addEventListener("pointerup",L=>{if(!U||L.pointerId!==U.id)return;let z=U;if(U=null,L.timeStamp-z.t>420||Math.hypot(L.clientX-z.x,L.clientY-z.y)>12)return;let $=null,A=1e9;for(let F of v){let q=I(F);q&&L.clientX>q[0]&&L.clientX<q[2]&&L.clientY>q[1]&&L.clientY<q[3]&&q[4]<A&&($=F,A=q[4])}$&&g($)});let I=L=>{if(d.set(L.x,1.95,L.z).project(r),d.z>1)return null;let z=(d.x+1)/2*innerWidth,$=(1-d.y)/2*innerHeight;d.set(L.x,0,L.z).project(r);let A=(1-d.y)/2*innerHeight,F=Math.max(24,(A-$)*.24);return[z-F,Math.min($,A-48),z+F,A,Math.hypot(n.x-L.x,n.z-L.z)]};function m(L){let z=p(),$=Gc(z,L),A=us(zc(z));u.textContent=L.prenom+", "+(L.cle==="grue"?"portiqueur":L.cle==="placeur"?"placeur ro-ro":L.cle==="saisie"?"saisisseur":L.cle==="twists"?"aux twists":"aux barres"),f.textContent=L.dit,h.textContent=$?"Prendre le poste, "+Math.round(L.paie*A[2])+" \u20AC":"Il faut \xEAtre "+us(L.et)[1].toLowerCase(),h.className=$?"":"non",$?h.href=L.page:h.removeAttribute("href")}let y=()=>v.forEach(L=>L.e.classList.toggle("non",!Gc(p(),L)));y(),window.COMPTE&&COMPTE.pret.then(()=>{y(),M&&m(M)}),addEventListener("pageshow",L=>{L.persisted&&(y(),M&&m(M))});{let L=new URLSearchParams(location.search).get("retour"),z=v.find($=>$.cle===(L==="twist"?"twists":L));if(z){let $=z.x>0?-1:1;n.x=Math.max(-19,Math.min(19,z.x+$*3.6)),n.z=Math.min(32,z.z+4.6),n.a=Math.atan2(n.x-z.x,n.z-z.z),n.b=-.06}}let R=[];function E(L){let z=innerWidth,$=innerHeight,A=0,F=0;R.length=0;for(let q of v){let G=q.e,K=G.classList;if(L||!window.__pret){K.remove("on");continue}d.set(q.x,2.22*q.t,q.z).project(r);let j=Math.hypot(n.x-q.x,n.z-q.z);if(d.z<1&&Math.abs(d.x)<.9&&Math.abs(d.y)<.86){let Z=Math.max(62,Math.min(z-62,(d.x+1)/2*z)),ie=Math.max(104,(1-d.y)/2*$);R.push({p:q,x:Z,y:ie,l:j})}else{let Z=Math.atan2(q.x-n.x,-(q.z-n.z))+n.a;Z=Math.atan2(Math.sin(Z),Math.cos(Z));let ie=Z>0,B=ie?F++:A++;K.add("cote","on"),K.toggle("d",ie);let J=$*($>z?.5:.44)+B*54;G.style.transform=ie?`translate(${z}px,${J}px) translateX(-100%)`:`translate(0,${J}px)`}}R.sort((q,G)=>q.l-G.l),R.forEach((q,G)=>{for(let Y=0;Y<4;Y++)for(let Z=0;Z<G;Z++){let ie=R[Z];Math.abs(ie.x-q.x)<128&&Math.abs(ie.y-q.y)<50&&(q.y=ie.y-50)}q.y=Math.max(104,q.y);let K=q.p.e.classList;K.remove("cote","d"),K.add("on"),q.p.e.style.transform=`translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px) translate(-50%,-100%)`;let j=Gc(p(),q.p)?Math.round(q.l)+" m":"D\xE8s "+us(q.p.et)[1].toLowerCase();j!==q.p.m&&(q.p.s.textContent=q.p.m=j)})}function k(L,z=.016){if(!window.__pret)return;if(n.va){let F=n.va,q=F.x-n.x,G=F.z-n.z,K=Math.hypot(q,G),j=Math.atan2(n.x-F.p.x,n.z-F.p.z),Y=Math.atan2(Math.sin(j-n.a),Math.cos(j-n.a));n.a+=Y*(1-Math.exp(-z*3.4)),n.b+=(-.05-n.b)*(1-Math.exp(-z*2.5)),(K<.25&&Math.abs(Y)<.06||(F.n=(F.n||0)+z)>12)&&(n.va=null)}let $=null,A=4.6;for(let F of v){let q=n.x-F.x,G=n.z-F.z,K=Math.hypot(q,G);if(K<A&&($=F,A=K),K>40)continue;F.w+=((K<9?1:0)-F.w)*Math.min(1,z*4),F.d.pose("repos",L+F.ph,"repos",L+F.ph,1);let j=F.d.G.rotation.y=Math.atan2(q,G),Y=Math.cos(j),Z=Math.sin(j),ie=(B,J,ne)=>[B*Y+ne*Z,J,-B*Z+ne*Y];if(F.d.vise("R_UpperArm",...ie(-.34,-.9,.18),.9),F.d.vise("R_Forearm",...ie(-.1,-.18,1),.9),F.d.vise("R_Hand",...ie(0,-.05,1),.9),F.w>.01&&K>4.9){let B=.28*Math.sin(L*6);F.d.vise("L_UpperArm",...ie(.85,.25,.35),F.w),F.d.vise("L_Forearm",...ie(.15+B,1,.25),F.w),F.d.vise("L_Hand",...ie(B*1.4,1,.2),F.w)}}$!==M&&(M=$,$&&m($),l.classList.toggle("on",!!$)),E($)}return window.__tab=L=>{let z=v[L];n.va=null,n.vx=n.vz=0,n.x=Math.max(-19,Math.min(19,z.x+(z.x>0?-1:1)*1.6)),n.z=Math.min(32,z.z+2.8),n.a=Math.atan2(n.x-z.x,n.z-z.z),n.b=-.05,M=null,k(0,.016);let $=h.getBoundingClientRect();return[$.left+$.width/2,$.top+$.height/2]},window.__tab.etat=()=>{let L=zc(p());return[us(L)[1],Math.floor(Fd(L)*100)]},window.__tab.P=v,window.__tab.boite=I,{G:s,vit:k}}var kc=160,go=-3,hs=14.406,dr=13.4,fr=17.6,Vc=1.45,Fu=2.59,xo=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),mo=(i,e)=>{for(let t=1;t<i.length;t++)if(e<i[t][0]){let[n,r]=i[t-1],[s,o]=i[t];return r+(o-r)*xo((e-n)/(s-n))}return i[i.length-1][1]},Dv=[[0,fr],[4,fr],[9,hs],[11,hs],[17,fr],[25,fr],[40,Vc],[65,Vc],[69,0],[71,0],[79,8],[87,8],[94,0],[96,0],[100,Vc],[125,Vc],[139,fr],[148,fr],[154,hs],[156,hs],[160,fr]],Hc=[[0,go],[17,go],[29,dr],[135,dr],[147,go],[160,go]],Nv=i=>i>10&&i<70||i>95&&i<155;async function Od({X:i,YH:e,mat:t,cube:n,pile:r,met:s,bo:o,tige:c,M:a,chariot:l}){let u=new ft,f="#4a5054",h="#22272a",p=new Oe(pt(l),a);p.receiveShadow=!0,u.add(p);let x=[],T=(...ne)=>o(...ne,x);T(-5.9,5.9,.1,.42,-.35,.35,"#b0591a",13);for(let ne of[-1,1]){T(ne*5.95-.16,ne*5.95+.16,.02,.4,-1.22,1.22,"#b0591a",13);for(let he of[-1.16,1.16])T(ne*6.02-.12,ne*6.02+.12,-.2,.25,he-.1,he+.1,h,13)}T(-1.9,1.9,.42,.95,-1,1,"#a8690f",13),T(-1.5,1.5,.95,1.25,-.8,.8,f,13);for(let ne of[-1.36,1.36])for(let he of[-.85,.85]){let V=new Ze(.34,.34,.14,16);V.rotateX(Math.PI/2),V.translate(ne,1.35,he),s(V,h,5,x)}let v=new Oe(pt(x),a);v.receiveShadow=!0;let d=r([[0,0,0,0]]);d.castShadow=!1,d.frustumCulled=!1,u.add(v,d);let M=new on(new Ze(.022,.022,1,4,1,!0),new Lt({color:"#15181a"}),8);M.frustumCulled=!1,u.add(M);let P=new je,g=new wt,U=new oe(0,1,0),I=new oe,m=new oe,y=new oe,R=new oe(1,1,1),E=[];(ne=>{o(-.055,.055,-.045,.045,-.075,.075,"#8a8f8c",5,ne);for(let he of[-1,1]){let V=new Ze(he>0?.022:.05,he>0?.05:.022,.07,8);V.translate(0,he*.08,0),s(V,"#b0761f",13,ne)}c([.05,0,0],[.2,-.02,.03],.011,"#b0761f",13,5,ne)})(E);let L=pt(E),z=[[-1,1],[-1,-1],[1,1],[1,-1]].map(([ne,he])=>{let V=new Oe(L,a);return V.userData.c=[ne*6.02,he*1.13],u.add(V),V}),$=Nu(14.5,4.6,.5);$.position.set(i,.02,dr),u.add($);let A=await Oc(),F=[-1,1].map((ne,he)=>({s:ne,d:ls(A,he,{mat:t,cube:n}),main:[0,1].map(()=>{let V=new Oe(L,a);return u.add(V),V})}));for(let ne of F)u.add(ne.d.G);let q=1.18,G=1.42,K=(ne,he)=>{let V=[],w=[i+ne*7.1,17],H=[i+ne*8,16.72],N=[i+ne*6.72,dr+1.13],W=[i+ne*6.72,dr-1.13],ce=Math.atan2(-ne,0),Q=0,se=w,te=Math.atan2(-ne*.8,-1),ee=D=>{D>Q&&V.push([Q,D,"repos",...se,...se,te]),Q=Math.max(Q,D)},le=(D,ue)=>{let C=Math.hypot(D[0]-se[0],D[1]-se[1]),fe=Math.atan2(D[0]-se[0],D[1]-se[1]);V.push([Q,Q+C/q+.25,"marche",...se,...D,fe]),Q+=C/q+.25,se=D,te=ue},de=(D,ue)=>(V.push([Q,Q+ue,D,...se,...se,te]),Q+=ue,Q),_={};ee(41.8+he),le(N,ce),_.r1=de("travail",4.4)-.5,le(W,ce),_.r2=de("travail",4.4)-.5;let O=[i+ne*7.7,dr+1.9];return le(O,0),le(H,0),_.b=de("bac",1.9)-.7,le(w,Math.atan2(-ne*.8,-1)),ne<0&&(ee(62.6),de("signe",2.3)),ee(101.6+he),le(H,0),_.p=de("bac",1.9)-.8,le(O,0),le(W,ce),_.m2=de("travail",4.4)-.9,le(N,ce),_.m1=de("travail",4.4)-.9,le(w,Math.atan2(-ne*.8,-1)),ne<0&&(ee(122.4),de("signe",2.3)),_.fin=Q,ee(kc),{S:V,e:_}};for(let ne of F)Object.assign(ne,K(ne.s,ne.s<0?0:.7));let j=(ne,he,V)=>{let w=V-he[0];return he[2]==="marche"?["marche",Y(he,V)/G*1.2+ne.s*.2]:he[2]==="travail"?["travail",1.9+w]:he[2]==="bac"?["travail",7.5+w*.5]:["repos",V+ne.s]},Y=(ne,he)=>Math.hypot(ne[5]-ne[3],ne[6]-ne[4])*Z(ne,he),Z=(ne,he)=>{let V=Math.min(1,Math.max(0,(he-ne[0])/(ne[1]-ne[0])));return V+.35*Math.sin(V*2*Math.PI)/(2*Math.PI)*-1},ie=(ne,he,V)=>{let w=(he-ne)%(2*Math.PI);return w>Math.PI&&(w-=2*Math.PI),w<-Math.PI&&(w+=2*Math.PI),ne+w*V},B=(ne,he,V)=>{let w=ne.S,H=w.findIndex(Me=>he<Me[1]);H<0&&(H=w.length-1);let N=w[H],W=w[H?H-1:0],ce=he-N[0],Q=xo(ce/.38),[se,te]=j(ne,W,Math.min(he,W[1])),[ee,le]=j(ne,N,he),de=ne.d;de.pose(se,te,ee,le,H?Q:1);let _=Z(N,he);de.G.position.set(N[3]+(N[5]-N[3])*_,0,N[4]+(N[6]-N[4])*_),de.G.rotation.y=ie(W[7],N[7],xo(ce/.55));let O=Me=>(N[2]===Me?Q:0)+(W[2]===Me&&H?1-Q:0),D=O("bac");D>0&&(de.plie("Spine",.34*D),de.plie("Spine1",.2*D));let ue=N[2]==="signe"?xo(ce/.5)*(1-xo((ce-1.8)/.5)):0;ue>0&&(de.vise("R_UpperArm",-.25*Math.cos(de.G.rotation.y),1,.25*Math.sin(de.G.rotation.y),ue),de.vise("R_Forearm",.05,1,0,ue));let C=O("repos");C>0&&V>3&&de.plie("Neck",-.34*C*Math.min(1,(V-3)/8)),de.G.updateMatrixWorld(!0);let fe=ne.e,ye=[he>fe.r1&&he<fe.b||he>fe.p&&he<fe.m2,he>fe.r2&&he<fe.b||he>fe.p&&he<fe.m1];ne.main.forEach((Me,xe)=>{Me.visible=ye[xe],ye[xe]&&(de.bone(xe?"L_Hand":"R_Hand").matrixWorld.decompose(Me.position,Me.quaternion,I),Me.position.add(I.set(8,-2,0).multiplyScalar(.01).applyQuaternion(Me.quaternion)))})},J=ne=>(mo(Hc,ne+.35)-2*mo(Hc,ne)+mo(Hc,ne-.35))/.1225;return u.userData.vit=ne=>{let he=(ne%kc+kc)%kc,V=mo(Dv,he),w=mo(Hc,he),H=Math.max(4,e-V-Fu-1.6),N=-J(he)*H/9.81*.62;for(let le of[29,147])he>le&&(N+=.16*Math.exp(-(he-le)/2.6)*Math.sin(1.05*(he-le))*Math.min(1,he-le));(V<.3||V<hs+.5&&w<0)&&(N*=.1);let W=w+N,ce=i+.02*Math.sin(he*.5)*Math.min(1,V);p.position.z=w,v.position.set(ce,V+Fu,W);let Q=Nv(he),se=he<=10||he>=155;d.position.set(Q?ce:i,Q?V:se?hs:0,Q?W:se?go:dr);let te=d.position.y,ee=0;for(let le of[-1.36,1.36])for(let de of[-.85,.85])for(let _ of[-.3,.3]){I.set(i+le*1.9+_,e-.4,w+de*2.1),m.set(ce+le+_,V+Fu+1.35,W+de),y.copy(I).sub(m);let O=y.length();g.setFromUnitVectors(U,y.multiplyScalar(1/O)),R.set(1,O,1),P.compose(I.add(m).multiplyScalar(.5),g,R),M.setMatrixAt(ee++,P)}M.instanceMatrix.needsUpdate=!0,$.material.opacity=te<12?.72*Math.exp(-te/2.1):0,$.visible=te<12;for(let le of F)B(le,he,te);z.forEach((le,de)=>{let _=F[de>>1].e,O=de&1;le.visible=he<(O?_.r2:_.r1)||he>(O?_.m2:_.m1),le.position.set(d.position.x+le.userData.c[0],te-.05,d.position.z+le.userData.c[1])})},u.userData.hommes=F,u.userData.D=A,u.userData.vit(0),u}async function zd({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:c,tige:a,M:l,MP:u,tracteur:f,ROUES:h,formeRoue:p,profil:x}=r,T=new ft,v=[],d=3,M=21.3,P="#a8721a",g="#8f6118",U="#4a5054",I="#22272a",m="#b9b3a4",y="#6d675c",R=(...w)=>c(...w,v),E=(w,H,N,W,ce=13,Q=8,se)=>a(w,H,N,W,ce,Q,v,se),k=(w,H,N="#a8790f")=>{let W=Math.hypot(H[0]-w[0],H[1]-w[1],H[2]-w[2]),ce=Math.max(1,Math.round(W/2));for(let Q of[.55,1.05])E([w[0],w[1]+Q,w[2]],[H[0],H[1]+Q,H[2]],.022,N,13,4);for(let Q=0;Q<=ce;Q++){let se=Q/ce,te=w[0]+(H[0]-w[0])*se,ee=w[1]+(H[1]-w[1])*se,le=w[2]+(H[2]-w[2])*se;E([te,ee,le],[te,ee+1.05,le],.022,N,13,4)}},L=29,z=46,$=(w,H,N,W=P,ce=g)=>{let se=[w-8.4,w+8.4];for(let de of se)for(let _ of[d,M]){R(de-.65,de+.65,2.3,L+1.6,_-.75,_+.75,W,13.4),R(de-.95,de+.95,2.1,3.1,_-.9,_+.9,ce,13.4);for(let O of[9,15.5,22.5])R(de-.7,de+.7,O,O+.18,_-.8,_+.8,ce,13.4)}for(let de of[d,M]){R(w-8.4,w+8.4,2.5,3.9,de-.55,de+.55,W,13.4),R(w-8.4,w+8.4,L-.2,L+1.5,de-.6,de+.6,W,13.4);for(let _ of se){R(_-2.9,_+2.9,1.45,2.15,de-.42,de+.42,ce,13.4);for(let O of[-1,1]){R(_+O*1.5-1.15,_+O*1.5+1.15,.62,1.5,de-.36,de+.36,"#000000",16);for(let D of N?[-.62,.62]:[0]){let ue=new Ze(.4,.4,.2,N?18:8);if(ue.rotateX(Math.PI/2),ue.translate(_+O*1.5+D,.41,de),o(ue,"#6a6c6a",5,v),N){let C=new Ze(.47,.47,.05,18);C.rotateX(Math.PI/2),C.translate(_+O*1.5+D,.41,de+.11),o(C,U,5,v);let fe=new Ze(.15,.15,.52,10);fe.rotateX(Math.PI/2),fe.translate(_+O*1.5+D,.41,de),o(fe,I,5,v)}}}}if(N)for(let _ of[-1,1])E([w+_*(8.4+2.9),.95,de],[w+_*(8.4+3.5),.95,de],.13,I,9,12),R(w+_*(8.4+2.75)-.1,w+_*(8.4+2.75)+.1,.5,1.45,de-.4,de+.4,"#8a1c10",13)}for(let de of se)R(de-.55,de+.55,12.6,14.1,d,M,W,13.4),R(de-.5,de+.5,L-.2,L+1.3,d,M,W,13.4),E([de,14,d+.5],[de,L-.2,(d+M)/2],.34,W,13.4,12),E([de,14,M-.5],[de,L-.2,(d+M)/2],.34,W,13.4,12);let te=L+1.5,ee=te+1.9;for(let de of[-1,1]){let _=w+de*2.9;R(_-.45,_+.45,te,ee,0,34,W,13.4),H?E([_,ee-.9,0],[_,ee+24.6,-5.2],.62,W,13.4,8):R(_-.45,_+.45,te,ee-.1,-25,-.25,W,13.4)}if(!H)for(let de of[-25,-17,-8,-1.5])R(w-2.9,w+2.9,te+.3,ee-.3,de,de+.6,ce,13.4);for(let de of[9,26,33.3])R(w-2.9,w+2.9,te+.3,ee-.3,de,de+.6,ce,13.4);let le=5.2;for(let de of[-1,1]){let _=w+de*2.7;E([w+de*8.4,L+1.4,d],[_,z,le],.42,W,13.4,12,.34),E([_,z,le],[w+de*8.4,L+1.4,M],.24,W,13.4,10),E([_,z,le],[w+de*2.9,ee,32],.1,ce,13.4,6),H?E([_,z,le],[w+de*2.9,ee+20,-4.3],.1,ce,13.4,6):(E([_,z,le],[w+de*2.9,ee,-11],.1,ce,13.4,6),E([_,z,le],[w+de*2.9,ee,-23],.1,ce,13.4,6))}R(w-3.2,w+3.2,z-.35,z+.45,le-.5,le+.5,W,13.4),R(w-4.9,w+4.9,38.6,39.2,d+.9,d+1.5,ce,13.4),R(w-3.5,w+3.5,ee,ee+.25,15,29,U,13),R(w-3.2,w+3.2,ee+.25,ee+4.4,16,28,m,13),R(w-3.4,w+3.4,ee+4.4,ee+4.65,15.8,28.2,"#1c4a5c",13)},A=35.2,F=8.4,q=L+1.5,G=q+1.9;$(A,!1,!0);{for(let w of[-1,1])k([A+w*3.75,G,-24.5],[A+w*3.75,G,14.6]),R(A+w*3.35,A+w*3.35+.9*(w>0?1:0)+(w<0?-0:0)+.02,G-.08,G,-24.6,15,U,13);k([A-3.9,G+.25,15],[A-3.9,G+.25,29]);for(let w=17.5;w<27;w+=2.2)R(A-3.23,A-3.19,G+2,G+3.1,w,w+1.3,"#000000",14);for(let w=0;w<7;w++)R(A-3.24,A-3.19,G+.7+w*.13,G+.77+w*.13,20,24,I,13);k([A-F-.55,14.1,d+.9],[A-F-.55,14.1,M-.9]),k([A+F+.55,14.1,d+.9],[A+F+.55,14.1,M-.9]);{let w=A-F-1.55,H=M-5.6,N=M-1.1,W=3.1,ce=1,Q=6,se=(L-3.1+.6)/Q;R(w-.5,w+.9,W-.08,W,N-.1,N+1.1,U,13);for(let te=0;te<Q;te++){let ee=ce>0?N:H,le=ce>0?H:N,de=w+(te%2?.42:-.42);for(let O of[-.34,.34])E([de+O,W,ee],[de+O,W+se,le],.07,g,13,5);for(let O=1;O<15;O++){let D=O/15,ue=ee+(le-ee)*D;R(de-.34,de+.34,W+se*D-.02,W+se*D+.02,ue-.13,ue+.13,U,13)}k([de+(te%2?.36:-.36),W,ee],[de+(te%2?.36:-.36),W+se,le]),W+=se;let _=ce>0?H-1.1:N;R(w-.85,w+.85,W-.08,W,_,_+1.1,U,13),k([w-.85,W,_],[w-.85,W,_+1.1]),E([w+.85,W-.06,_+.5],[A-F,W-.06,_+.5],.06,g,13,5),ce=-ce}}{let w=[A-F+4.4,5.9,d+.95];for(let N of[-.22,.22]){let W=new Bi(1.75,.06,6,36);W.translate(w[0],w[1],w[2]+N),o(W,g,13,v);for(let ce=0;ce<5;ce++){let Q=ce*.6283;E([w[0]-Math.cos(Q)*1.72,w[1]-Math.sin(Q)*1.72,w[2]+N],[w[0]+Math.cos(Q)*1.72,w[1]+Math.sin(Q)*1.72,w[2]+N],.035,g,13,4)}}let H=new Ze(1.25,1.25,.34,28);H.rotateX(Math.PI/2),H.translate(...w),o(H,"#17191b",9,v),R(w[0]-.3,w[0]+.3,3.9,5.8,d+.5,d+.75,g,13),E([w[0]-1.25,w[1],w[2]],[w[0]-1.25,.05,w[2]+.1],.04,"#17191b",9,6)}R(A-F+.66,A-F+1.3,3.9,5.7,M-.5,M+.4,"#8f8a7c",13);for(let w of[-1,1])for(let H of[6.5,17.5])R(A+w*(F-.7)-.25,A+w*(F-.7)+.25,12.15,12.6,H-.4,H+.4,I,13),R(A+w*(F-.7)-.2,A+w*(F-.7)+.2,12.1,12.16,H-.34,H+.34,"#f0dcae",15);for(let w of[-20,-5,26])for(let H of[-1,1])R(A+H*2.9-.3,A+H*2.9+.3,q-.45,q,w-.4,w+.4,I,13),R(A+H*2.9-.25,A+H*2.9+.25,q-.5,q-.44,w-.34,w+.34,"#f0dcae",15);for(let w of[-2.7,2.7]){let H=new zt(.22,12,8);H.translate(A+w,z+.75,5.2),o(H,"#d0200f",15,v)}for(let w of[A-F,A+F])for(let H of[d,M])R(w-.67,w+.67,3.9,5.3,H-.77,H+.77,"#000000",16)}function K(w){return w}let j=13.4,Y=[];{let w=(...se)=>c(...se,Y);w(A-3.3,A+3.3,q-.55,q-.1,0-2.6,0+2.6,U,13);for(let se of[-1,1])for(let te of[-2,2])w(A+se*2.9-.5,A+se*2.9+.5,q-.1,q+0,0+te-.3,0+te+.3,I,5);let N=A-3.6,W=A-1.2,ce=0-5.4,Q=0-2.9;w(N,W,q-3.4,q-.55,ce,Q,m,13),w(N-.04,W+.04,q-3,q-1.35,ce-.03,Q+.03,"#000000",14);for(let se of[N,W])for(let te of[ce,Q])w(se-.06,se+.06,q-3.4,q-.55,te-.06,te+.06,m,13);w(N-.15,W+.15,q-.6,q-.45,ce-.15,Q+.15,"#1c4a5c",13),w(A-3.3,A-1,q-.5,q-.2,ce,-2,U,13)}let Z=await Od({X:A,YH:q,mat:i,cube:e,pile:n,met:o,bo:c,tige:a,M:l,chariot:Y});T.add(Z),T.userData.man=Z,R(22.2,170,-.02,.012,M-.16,M+.16,"#1d1b19",9),R(22.2,170,0,.045,M-.035,M+.035,"#8b8a86",5);for(let w of[d,M])R(22.3,22.75,0,1.25,w-.45,w+.45,"#000000",16),E([22.75,1,w],[23,1,w],.16,I,9,12),R(21.5,22.4,0,.5,w-.35,w+.35,y,17);let ie=21;for(let w=1;w<33;w+=2.06){if(w>10.1&&w<16.2)continue;let H=s.length;x(w,w+1.98,ie),v.push(...s.splice(H))}{R(ie-.22,ie+.22,0,1.05,10-.22,10+.18,"#a8690f",13),R(ie-.25,ie+.25,1.05,1.12,10-.25,10+.21,I,13);for(let H=0;H<13;H++)R(ie-.04,ie+.04,.9,1.02,10+.25+H*.48,10+.25+(H+1)*.48,H%2?"#9d978a":"#8a1c10",13);E([ie,0,10+6.5],[ie,.9,10+6.5],.035,"#2b3134",5)}for(let w of[3.3,5.3,26.6,28.9])E([ie+.02,0,w],[ie+.02,3.3,w],.045,"#7b8080",5,8);{let w=[];for(let H=0;H<2;H++)for(let N=0;N<2;N++)for(let W=0;W<[[4,3],[3,4]][H][N];W++)w.push([88+H*2.62,W*2.602,12+N*12.8,-Math.PI/2]);T.add(n(w))}$(118,!0,!1,"#5f6c72","#525e63");{let w=(H,N,W,ce,Q="#9a8433")=>R(H,N,.004,.011,W,ce,Q,5);for(let H of[11.55,15.25])for(let N=22;N<84;N+=4.2)w(N,N+2.6,H-.07,H+.07);for(let H of[26.5,64]){w(H,H+2.2,j-.09,j+.09,"#a8a294");for(let N of[-1,1])for(let W=0;W<7;W++)w(H-.62+W*.12,H-.48+W*.12,j+N*(.06+W*.07)-.05,j+N*(.06+W*.07)+.05,"#a8a294")}for(let H of[M-2.3,M+1.9])w(A-F-3.6,A+F+3.6,H-.06,H+.06);for(let H=A-F-3.4;H<A+F+3;H+=1.5)for(let N of[M-2.1,M+1.05])for(let W=0;W<5;W++)w(H+W*.16,H+.3+W*.16,N+W*.16,N+.17+W*.16)}{let w=(N,W,ce)=>{R(N-.62,N+.62,.14,.2,W-.42,W+.42,ce,13);for(let Q of[-1,1])R(N+Q*.6-.03,N+Q*.6+.03,.14,.86,W-.42,W+.42,ce,13),R(N-.62,N+.62,.14,.86,W+Q*.4-.03,W+Q*.4+.03,ce,13),R(N+Q*.45-.08,N+Q*.45+.08,0,.14,W-.42,W+.42,I,13);for(let Q=0;Q<16;Q++){let se=Q*37%16/16-.5,te=Q*53%16/16-.5;R(N+se*1-.07,N+se*1+.07,.68+Q%3*.05,.8+Q%3*.05,W+te*.62-.05,W+te*.62+.05,Q%4?"#8a6a2a":"#5c5f5e",5)}};w(23.1,26.2,"#2c5a78"),w(24.6,26.25,"#8a1c10"),w(A-8,17.6,"#2c5a78"),w(A+8,17.6,"#2c5a78");let H=(N,W,ce=0)=>{for(let Q of[-.5,0,.5])R(N-.6,N+.6,ce+.02,ce+.1,W+Q-.05,W+Q+.05,"#6a4c2c",9);for(let Q=0;Q<6;Q++)R(N-.6+Q*.21,N-.45+Q*.21,ce+.1,ce+.13,W-.5,W+.5,"#8a6a42",9)};H(23.2,29.2),H(23.2,29.2,.13),H(23.25,29.15,.26),H(25.1,29.3);for(let[N,W,ce,Q]of[[-.55,0,-.45,.45],[.04,.56,-.45,.02],[.04,.56,.06,.46]])R(25.1+N,25.1+W,.13,.13+(N<0?.78:ce<0?.55:.62),29.3+ce,29.3+Q,N<0?"#7d6038":"#8f7045",9);for(let N of[.35,.72])R(24.54,25.11,0+N,N+.05,28.84,29.76,"#4a3a22",9);for(let N=0;N<4;N++){let W=new Bi(.38,.15,8,20);W.rotateX(Math.PI/2),W.translate(27+N%2*.05,.15+N*.28,29.1+N%3*.04),o(W,"#17191b",9,v)}R(28.6,31,.16,.24,27.9,29.5,U,13),R(28.8,29,0,.16,27.9,29.5,I,13),R(30.6,30.8,0,.16,27.9,29.5,I,13);for(let[N,W,ce,Q]of[[28.6,27.9,31,27.9],[28.6,29.5,31,29.5],[28.6,27.9,28.6,29.5],[31,27.9,31,29.5]])k([N,.24,W],[ce,.24,Q],"#b8860f");for(let[N,W]of[[28.6,27.9],[31,27.9],[28.6,29.5],[31,29.5]])E([N,.2,W],[29.8,2.5,28.7],.03,I,5,6);for(let N=0;N<6;N++)E([28.9+N*.12,.27,28.9],[30.9,.27+N*.02,28.3+N*.1],.02,"#7d8282",5,5);for(let[N,W]of[[23.4,16.3],[26.2,16.5],[30.9,16.5],[24.6,10.5],[28.2,10.4]])R(N-.19,N+.19,0,.04,W-.19,W+.19,I,9),E([N,.04,W],[N,.66,W],.14,"#b5401a",9,12,.03),E([N,.3,W],[N,.43,W],.098,"#c9c2b0",9,12,.073);{let W=24.099999999999998;R(25.2-1.15,25.2+1.15,0,.15,W-1.05,W+1.05,y,17),R(25.2-1.05,25.2+1.05,.15,2.55,W-.95,W+.95,"#8f8a7c",13),R(25.2-1.07,25.2+.4,1.15,2.1,W-.97,W+.97,"#000000",14);for(let[ce,Q]of[[-.8,-.29],[-.25,.26],[.3,.8]])R(25.2-1.076,25.2-1.068,1.25,2,W+ce,W+Q,"#8a5a24",15);for(let ce=0;ce<5;ce++)R(25.2-1.084,25.2-1.077,1.8+ce*.04,1.825+ce*.04,W-.8,W-.29,"#8a8272",13);R(25.2-1.084,25.2-1.077,1.25,1.34,W-.8,W+.8,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.44,W+.42,W+.5,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.6,W-.16,W+.1,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.52,W+.6,W+.72,"#8a1c10",13),R(25.2-1.12,25.2-1.05,1.1,1.15,W-.97,W+.97,"#6d7274",13),R(25.2-1.25,25.2+1.25,2.55,2.67,W-1.15,W+1.15,"#1c4a5c",13),R(25.2+.55,25.2+1,.2,2.2,W-.975,W-.955,"#1c4a5c",13),E([25.2+.2,2.67,W+.5],[25.2+.2,4,W+.5],.009,I,5,5),R(25.2-.9,25.2-.4,2.67,3,W-.3,W+.2,"#8a8f90",13)}}{let w=[];for(let N of[-1,1])for(let W of[6.5,17.5])w.push([A+N*(F-.7),12,W,1,.72,.38]);for(let N of[-20,-5,26])for(let W of[-1,1])w.push([A+W*2.9,q-.6,N,1,.72,.38]);for(let[N,W]of[[-36.7,33],[-59.5,14.5]])for(let ce of[-1.1,-.4,.4,1.1])w.push([N+ce,14.9,W-.2,1,.72,.38]);let H=(N,W,ce)=>{let Q=new st;Q.setAttribute("position",new $e(new Float32Array(N.flatMap(_=>_.slice(0,3))),3)),Q.setAttribute("color",new $e(new Float32Array(N.flatMap(_=>_.slice(3))),3));let se=document.createElement("canvas");se.width=se.height=64;let te=se.getContext("2d"),ee=te.createRadialGradient(32,32,0,32,32,32);ee.addColorStop(0,"rgba(255,255,255,1)"),ee.addColorStop(.12,"rgba(255,255,255,.55)"),ee.addColorStop(.4,"rgba(255,255,255,.13)"),ee.addColorStop(1,"rgba(255,255,255,0)"),te.fillStyle=ee,te.fillRect(0,0,64,64);let le=new Wr({size:W,vertexColors:!0,map:new qt(se),transparent:!0,depthWrite:!1,blending:yi,opacity:ce,fog:!1}),de=new Us(Q,le);return de.renderOrder=18,T.add(de),de};H(w,2.6,.55),T.userData.rouge=H([[A-2.7,z+.8,5.2,1,.1,.05],[A+2.7,z+.8,5.2,1,.1,.05],[118-2.7,z+.8,5.2,1,.1,.05],[118+2.7,z+.8,5.2,1,.1,.05]],4.2,1)}{let w=[],H=[],N=(le,de,_,O)=>{for(let D of[le,de,_])w.push(...D),H.push(O,O,O*.97)};N([-.07,0,-.02],[.07,0,-.02],[0,.05,.34],.62),N([-.07,0,-.02],[0,-.06,.05],[.07,0,-.02],.42),N([-.07,0,-.02],[.07,0,-.02],[0,.02,-.34],.6),N([-.1,0,-.32],[.1,0,-.32],[0,.02,-.12],.62);for(let le of[-1,1])N([le*.05,.02,.14],[le*.05,.02,-.08],[le*.36,.07,.12],.55),N([le*.05,.02,-.08],[le*.36,.07,-.05],[le*.36,.07,.12],.55),N([le*.36,.07,.12],[le*.36,.07,-.05],[le*.66,.03,-.06],.36),N([le*.66,.03,-.06],[le*.6,.04,.02],[le*.36,.07,.12],.2);let W=new st;W.setAttribute("position",new $e(new Float32Array(w),3)),W.setAttribute("color",new $e(new Float32Array(H),3));let ce=9,Q=new Ot({vertexColors:!0,side:Xt}),se=new on(W,Q,ce),te=new je;[[30,17,-14,13,.21],[34,20,-10,17,-.17],[24,14,-22,10,.26],[6,24,-26,20,.14],[-34,13,-12,12,-.22],[-44,19,2,18,.15],[46,38,2,15,.19],[14,11.5,-30,9,.28],[60,27,12,22,-.13]].forEach(([le,de,_,O,D],ue)=>{te.set(le,O,D,0,de,ue*1.7,0,0,_,0,0,0,0,0,0,1),se.setMatrixAt(ue,te)}),Q.onBeforeCompile=le=>{le.uniforms.tps=t,le.vertexShader=le.vertexShader.replace("#include <common>",`#include <common>
uniform float tps;`).replace("#include <begin_vertex>",`vec3 C=instanceMatrix[0].xyz;float R=instanceMatrix[1].x,W=instanceMatrix[2].x,F=instanceMatrix[1].y,a=F+tps*W,sg=sign(W);
vec3 transformed=position*1.35;float ba=smoothstep(.1,.5,sin(tps*.55+F*2.3))*sin(tps*9.+F)*.45+.10;transformed.y+=abs(position.x)*ba*1.35;transformed.x*=1.-.12*abs(ba);
float ro=-.35*sg;transformed.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*transformed.xy;vec2 av=vec2(-sin(a),cos(a))*sg,co=vec2(av.y,-av.x);transformed=vec3(C.x,C.y+sin(tps*.3+F)*1.2,C.z)+vec3(cos(a)*R+co.x*transformed.x+av.x*transformed.z,transformed.y,sin(a)*R+co.y*transformed.x+av.y*transformed.z);`).replace("#include <project_vertex>","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;")},se.frustumCulled=!1,T.add(se)}let B=[0,1].map(w=>{let H=new Oe(pt(v.filter(N=>{let W=N.attributes.peint.array[3];return(W<4.5||W>16.5)==!!w})),w?u:l);return H.castShadow=H.receiveShadow=!0,T.add(H),H}),J=(w,H,N,W,ce,Q,se)=>{let te=document.createElement("canvas");te.width=1024,te.height=Math.round(1024*H/w);let ee=te.getContext("2d");se(ee,te.width,te.height,(O,D,ue,C,fe)=>{ee.fillStyle=fe,ee.font=`700 ${C}px Oswald`,ee.letterSpacing="4px",ee.textAlign="center",ee.textBaseline="middle",ee.fillText(O,D,ue)});let le=new qt(te);le.colorSpace=_t,le.anisotropy=4;let de=new Lt({map:le,color:"#c4c4c4",alphaTest:.5});de.onBeforeCompile=O=>i(O,e);let _=new Oe(new vt(w,H),de);_.position.set(N,W,ce),_.rotation.y=Q,_.receiveShadow=!0,T.add(_)},ne="#b7962e",he="#1b1d1f",V="#e6dfcc";return J(2.5,1.02,ie-.05,2.2,4.3,-Math.PI/2,(w,H,N,W)=>{w.fillStyle=ne,w.fillRect(0,0,H,N),w.strokeStyle=he,w.lineWidth=14,w.strokeRect(18,18,H-36,N-36),W("ZONE DE LEVAGE",H/2,N*.36,122,he),W("ON NE PASSE PAS SOUS LA CHARGE",H/2,N*.72,56,he)}),J(9,1.1,A-F-.56,13.35,(d+M)/2,-Math.PI/2,(w,H,N,W)=>{w.fillStyle=P,w.clearRect(0,0,H,N),W("PORTIQUE 3",H*.36,N*.53,96,"#1b1d1f"),W("45 T",H*.8,N*.53,96,"#1b1d1f")}),J(2.7,1.9,ie-.05,2.25,27.75,-Math.PI/2,(w,H,N,W)=>{w.fillStyle="#d8d2c0",w.fillRect(0,0,H,N),w.fillStyle="#1f5a45",w.fillRect(0,0,H,N*.24),w.strokeStyle="#1f5a45",w.lineWidth=14,w.strokeRect(7,7,H-14,N-14),W("S\xC9CURIT\xC9",H/2,N*.13,118,V),W("JOURS SANS ACCIDENT",H*.36,N*.39,62,he),W("RECORD \xC0 BATTRE",H*.36,N*.62,62,he),W("JOURS SANS PASTIS",H*.36,N*.84,62,he),[["3",.39],["4",.62],["0",.84]].forEach(([ce,Q])=>{w.fillStyle="#1b1d1f",w.fillRect(H*.74,N*(Q-.095),H*.17,N*.19),W(ce,H*.825,N*Q,110,"#e8c23a")})}),T.userData.allege=()=>B.forEach(w=>as(w)),T.userData.vit=w=>{T.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(w*2.1),3),Z.userData.vit(T.userData.fige??w)},T}var Xi=[[-96,-1],[-97,-44],[-62,-70]],Gd={value:1};async function kd({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new ft,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new Xe,f=_=>new Promise((O,D)=>new Vt().load("quai/"+_+".webp?v=1",ue=>{ue.colorSpace=Ft,ue.wrapS=ue.wrapT=$t,ue.anisotropy=4,O(ue)},0,D)),h=await f("mur"),p=(_,O,D)=>{let ue=new Lt({map:n});return ue.onBeforeCompile=C=>{C.uniforms.mur={value:h},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(_?x:T)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),_&&(C.fragmentShader=C.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(C,O||e),D&&(C.fragmentShader=C.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")),t(C,9e4,40)},ue.customProgramCacheKey=()=>"terminal"+_+(D||0),ue},x=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,T=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);if(ty>13.2){vec3 h=texture2D(mur,vec2(q.x/17.+.21,wP.y/13.+.1)).rgb;float e=texture2D(map,q*.37).r;c*=.80+.4*e;c=mix(c,vec3(.13,.05,.02)*(.6+.8*A),clamp(smoothstep(.22,.80,h.r)*.8+smoothstep(.475,.53,B*.55+e*.45)*.75,0.,.85));c=mix(c,c*vec3(.5,.45,.42),smoothstep(6.,1.5,wP.y+(B-.5)*3.)*.6);}c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,v=p(0),d=p(1),M=[],P=(_,O,D,ue=M)=>{_.index&&(_=_.toNonIndexed()),_.deleteAttribute("uv");let C=_.attributes.position.count,fe=new Float32Array(C*4);u.set(O);for(let ye=0;ye<C;ye++)fe.set([u.r,u.g,u.b,D],ye*4);return _.setAttribute("peint",new $e(fe,4)),ue.push(_),_},g=(_,O,D,ue,C,fe,ye,Me,xe)=>{let De=new Mt(O-_,ue-D,fe-C);De.translate((_+O)/2,(D+ue)/2,(C+fe)/2),P(De,ye,Me,xe)},U=(_,O,D,ue,C,fe,ye=.03,Me)=>{let xe=new Zs(new Xr(_.map(De=>new Pe(...De))),{depth:D-O-2*ye,bevelEnabled:ye>0,bevelSize:ye,bevelThickness:ye,bevelOffset:-ye,bevelSegments:1,curveSegments:1});xe.rotateY(-Math.PI/2),xe.translate(D-ye,0,ue),P(xe,C,fe,Me)},I=new wt,m=new oe(0,1,0),y=(_,O,D,ue,C,fe=8,ye,Me=D)=>{let xe=new oe(..._),De=new oe(...O).sub(xe),ge=De.length(),Ce=new Ze(Me,D,ge,fe,1);Ce.applyQuaternion(I.setFromUnitVectors(m,De.normalize())),Ce.translate((_[0]+O[0])/2,(_[1]+O[1])/2,(_[2]+O[2])/2),P(Ce,ue,C,ye)},R=(_,O,D,ue,C=24)=>P(new vi(new Ln(_.map(fe=>new oe(...fe))),C,O,6),D,4,ue);for(let _ of[13,15.6])y([-20.95,0,_],[-20.95,3.2,_],.05,"#6f7678",5);let E="#6d675c",k=-20.9,L=(_,O,D)=>{let ue=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],C=[];for(let ye=0;ye<7;ye++){let[Me,xe]=ue[ye],[De,ge]=ue[ye+1];C.push(Me,xe,_,Me,xe,O,De,ge,O,Me,xe,_,De,ge,O,De,ge,_)}for(let[ye,Me]of[[_,1],[O,-1]])for(let xe=1;xe<7;xe++){let De=[...ue[0],ye],ge=[...ue[xe],ye],Ce=[...ue[xe+1],ye];Me>0?C.push(...De,...ge,...Ce):C.push(...De,...Ce,...ge)}let fe=new st;fe.setAttribute("position",new $e(new Float32Array(C),3)),fe.computeVertexNormals(),fe.translate(D,0,0),P(fe,E,17)};for(let _=1;_<33;_+=2.06)if(!(_>6.4&&_<12.4)&&(L(_,_+1.98,k+l()*.05),a()<.45)){let O=_+1;g(k-.055,k+.055,.82,.845,O-.1,O+.1,"#3a3f42",5),g(k-.045,k+.045,.845,.915,O-.075,O+.075,"#a8890f",13),y([k,.915,O],[k,.935,O],.048,"#1d2023",5,14);let D=new zt(.046,14,7,0,6.2832,0,1.5708);D.scale(1,1.25,1),D.translate(k,.935,O),P(D,"#b8640f",15)}{g(k-.22,k+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),g(k-.25,k+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let O=0;O<13;O++)g(k-.04,k+.04,.9,1.02,6.1+.25+O*.48,6.1+.25+(O+1)*.48,O%2?"#9d978a":"#8a1c10",13);y([k,0,6.1+6.5],[k,.9,6.1+6.5],.035,"#2b3134",5)}let z=[],$=(_,O,D,ue,C)=>z.push([_,O,D,ue,C,_]),A=()=>{let _=[],O=(D,ue,C,fe)=>{let ye=new qn(D.map(Me=>new Pe(...Me)),fe);ye.rotateZ(-Math.PI/2),P(ye,ue,C,_)};O([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),O([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let D of[1])for(let ue=0;ue<8;ue++){let C=ue/8*6.283,fe=new Ze(.035,.035,.06,6);fe.rotateZ(Math.PI/2),fe.translate(D*.32,Math.cos(C)*.27,Math.sin(C)*.27),P(fe,"#43474a",5,_)}return pt(_)},F=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],q=null,G=[],K=(_,O,D,ue=1,C=0)=>{G.push([_,O,C]);let fe=13.6,ye=O+fe,Me=1.26,xe=1.18,De=3.96;g(_-Me,_+Me,xe+.02,De-.06,O+.05,ye-.05,D,12),g(_-Me-.02,_+Me+.02,De-.1,De,O,ye,"#8c8a82",13),g(_-Me-.02,_+Me+.02,xe-.1,xe+.06,O,ye,"#4a4f52",13),g(_-Me,_+Me,xe,De-.05,O-.03,O+.06,"#9b978c",13);for(let ge of[-1,1])g(_+ge*Me-.05,_+ge*Me+.05,xe,De,O-.02,O+.08,"#8c8a82",13);g(_-Me,_+Me,xe,De-.05,ye-.06,ye+.03,"#99958a",13),g(_-.012,_+.012,xe+.05,De-.1,ye+.03,ye+.035,"#17191b",5);for(let ge of[-.85,-.35,.35,.85])y([_+ge,xe+.05,ye+.05],[_+ge,De-.1,ye+.05],.018,"#6d7274",5,6);for(let ge of[-.45,.45])g(_+ge-.06,_+ge+.06,.78,1.08,O+.3,ye-.2,"#2b3033",13);for(let ge of[0,1,2])for(let Ce of[-1,1])$(_+Ce*.98,.5,ye-1.7-ge*1.32,.5,.4);if(ue)for(let ge of[-.8,.8])g(_+ge-.06,_+ge+.06,.05,1.08,O+3.3,O+3.42,"#6b7073",5),g(_+ge-.16,_+ge+.16,0,.06,O+3.2,O+3.52,"#4a4f52",5);for(let ge of[-1,1])g(_+ge*1.2-.02,_+ge*1.2+.02,.48,.6,O+4.4,ye-5.2,"#8d918f",5),g(_+ge*1.2-.02,_+ge*1.2+.02,.76,.88,O+4.4,ye-5.2,"#8d918f",5);g(_-1.2,_+1.2,.45,.6,ye-.12,ye-.02,"#3a3f42",13);for(let ge of[-1,1]){g(_+ge*1-.2,_+ge*1+.2,.64,.82,ye-.03,ye+.015,"#22262a",13),g(_+ge*1.08-.09,_+ge*1.08+.09,.67,.79,ye+.01,ye+.03,"#9c1a12",15),g(_+ge*.9-.06,_+ge*.9+.06,.67,.79,ye+.01,ye+.03,"#a8590f",15),g(_+ge*.95-.3,_+ge*.95+.3,.12,.62,ye-.52,ye-.5,"#15171a",9);for(let Ce of[0,1,2]){let S=ye-1.7-Ce*1.32;g(_+ge*.98-.24,_+ge*.98+.24,1.03,1.06,S-.56,S+.56,"#1d2023",9),g(_+ge*.98-.24,_+ge*.98+.24,.86,1.06,S+.55,S+.57,"#1d2023",9)}for(let Ce=0;Ce<7;Ce++)g(_+ge*1.285-.004,_+ge*1.285+.004,1.12,1.17,O+.5+Ce*1.9,O+1.5+Ce*1.9,"#9a8a3a",5);g(_+ge*1.285-.006,_+ge*1.285+.006,1,1.07,O+6,O+6.14,"#b8640f",15)}g(_-.27,_+.27,.68,.79,ye+.01,ye+.03,"#b3ac98",5);for(let ge of[-1,1])for(let Ce=0;Ce<3;Ce++)g(_+ge*(.72+Ce*.14)-.055,_+ge*(.72+Ce*.14)+.055,1.22,1.72,ye+.032,ye+.036,Ce%2?"#a39d8f":"#8a1c10",13);for(let ge of[-.85,-.35,.35,.85]){g(_+ge-.05,_+ge+.11,1.75,1.8,ye+.05,ye+.09,"#8a8f90",5);for(let Ce of[1.3,2.5,3.7])g(_+ge-.045,_+ge+.045,Ce-.04,Ce+.04,ye+.03,ye+.07,"#5d6264",5)}if(ue)for(let ge of[-1,1])U([[0,0],[.34,0],[.1,.24],[0,.24]],_+ge*.98-.12,_+ge*.98+.12,ye-1.14,"#a8690f",13,0)},j=(_,O,D,ue)=>U(_,O,D,ue,"#000000",14,0),Y=(_,O,D,ue)=>{{let C=new Ze(.48,.52,.1,20);C.translate(_,1.06,O),P(C,"#202427",5)}if(ue){let C=O-4;g(_-.5,_+.5,.52,.92,O-4.5,O+1.15,"#2b3033",13),U([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],_-1.22,_+.12,C,D,13,.035),j([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],_-1.12,_+.02,C),j([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],_-1.1,_+0,C);for(let fe of[_-1.228,_+.113])j([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],fe,fe+.015,C),j([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],fe,fe+.015,C);g(_-1.28,_+.18,2.86,2.93,C-.06,C+1.76,"#b9b3a4",13),U([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],_+.2,_+1.2,C-.35,D,13,.04);for(let fe=0;fe<6;fe++)g(_+.34,_+1.06,1+fe*.085,1.04+fe*.085,C-.375,C-.34,"#191c1e",9);g(_-1.24,_+1.24,.5,.92,C-.62,C-.3,"#000000",16);for(let fe of[-.95,.95]){let ye=new Ze(.11,.11,.06,14);ye.rotateX(Math.PI/2),ye.translate(_+fe,1.06,C-.33),P(ye,"#e8d9b0",15)}{let fe=new Ze(.08,.09,.17,12);fe.translate(_-.5,3.02,C+.5),P(fe,"#d8761a",15)}y([_+1,1.55,C+1.85],[_+1,3.2,C+1.85],.065,"#777b7b",5,12),y([_+1,3.2,C+1.85],[_+1,3.32,C+2],.065,"#3a3d3e",5,12);for(let fe of[0,1,2])g(_-1.34,_-1.06,.4+fe*.26,.43+fe*.26,C+.95,C+1.5,"#3a4043",5);y([_-1.3,1.05,C+1.6],[_-1.3,2.5,C+1.55],.018,"#a8790f",13,6);for(let fe of[-1,1])g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,O-.62,O+.62,"#1d2023",9),$(_+fe*1,.52,O-3.35,.52,.34),$(_+fe*.93,.52,O,.52,.56)}else{let C=O-4.35;U([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],_-1.24,_+1.24,C,D,13,.045),U([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],_-1.12,_+1.12,C,D,13,.04),j([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],_-1.12,_+1.12,C),U([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],_-1.16,_+1.16,C,"#1b1f22",13,0);for(let fe of[_-1.248,_+1.233])j([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],fe,fe+.015,C);for(let fe of[_-1.246,_+1.238]){for(let ye of[.3,1.4])g(fe,fe+.008,1.3,2.92,C+ye,C+ye+.018,"#120f0e",9);g(fe-.012,fe+.02,1.78,1.83,C+1.12,C+1.32,"#1b1f22",5)}g(_-.98,_+.98,1.02,1.72,C-.02,C+.02,"#15181a",9);for(let fe=0;fe<6;fe++)g(_-.94,_+.94,1.06+fe*.11,1.11+fe*.11,C-.05,C+0,"#7b7f7d",5);g(_-1.25,_+1.25,.36,.96,C-.1,C+.24,"#24292c",13),g(_-.3,_+.3,.5,.62,C-.12,C-.09,"#b3ac98",5);for(let fe of[-1,1]){g(_+fe*.93-.24,_+fe*.93+.24,.66,.88,C-.13,C-.09,"#ece0bd",15),g(_+fe*1.18-.05,_+fe*1.18+.05,.68,.86,C-.125,C-.085,"#b8641a",15),y([_+fe*1.24,2.85,C+.28],[_+fe*1.46,2.8,C+.1],.016,"#1b1f22",5,6),y([_+fe*1.24,2.1,C+.25],[_+fe*1.46,2.15,C+.1],.016,"#1b1f22",5,6),U([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],_+fe*1.46-.12,_+fe*1.46+.12,C+.02,"#1b1f22",13,.03),g(_+fe*1.1-.16,_+fe*1.1+.16,.42,.46,C+1.45,C+1.95,"#555b5d",5),g(_+fe*1.1-.16,_+fe*1.1+.16,.72,.76,C+1.45,C+1.95,"#555b5d",5);{let ye=new Ze(.33,.33,1.15,18);ye.rotateX(Math.PI/2),ye.translate(_+fe*.86,.72,O-1.45),P(ye,"#90938f",5)}g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,O-.62,O+.62,"#1d2023",9),$(_+fe*1.02,.52,O-3.45,.52,.34),$(_+fe*.94,.52,O,.52,.58)}g(_-.45,_+.45,.55,.98,O-4,O+1.2,"#2b3033",13),y([_-.9,1,O-2],[_-.9,3.7,O-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([_,O],D)=>K(_+l()*.12,17.2+l()*.5,F[O],1,[0,2,3,5,6,7,1,4][D])),K(-38.6,15.4,F[2],0,4),Y(-38.6,16.6,"#a8690f",1),K(-44.4,1.9+3.2,F[0],0,1),Y(-44.4,6.3,"#8f2a1c",0),Y(-54.2,11.5,"#a8690f",1);let Z=(_,O,D,ue,C="#8d8778")=>{let fe=new vt(O-_,ue-D);fe.rotateX(-Math.PI/2),fe.translate((_+O)/2,.014,(D+ue)/2),P(fe,C,1)};for(let _=0;_<11;_++)Z(-25.35-_*3.8,-25.23-_*3.8,16.6,31.4);for(let _ of[-49.1,-39.7])for(let O=1.4;O<15;O+=2.6)Z(_,_+.14,O,O+1.5,"#93680f");Z(-50,-38.8,1,1.28,"#93680f");let ie=-44.4,B=5.2,J=-.1,ne=-25,he=.95,V=_=>he*(J-_)/(J-ne),w=(_,O,D,ue,C,fe,ye,Me)=>{let xe=new Mt(1,1,1),De=xe.attributes.position;for(let Ce=0;Ce<De.count;Ce++){let S=De.getZ(Ce)>0?ue:D;De.setXYZ(Ce,De.getX(Ce)>0?O:_,V(S)+(De.getY(Ce)>0?fe:C),S)}let ge=xe.toNonIndexed();ge.computeVertexNormals(),P(ge,ye,Me)},H="#41606a";g(ie-B-1.6,ie+B+1.6,-3.2,.02,-2.4,0,E,17),w(ie-B,ie+B,ne,J-.3,-.16,.02,"#4a4d4c",13);for(let _=-1.2;_>ne;_-=1.05)w(ie-B+.25,ie+B-.25,_-.05,_+.05,.02,.045,"#5d605e",5);for(let _ of[-1,1]){w(ie+_*B-.28,ie+_*B+.28,ne,J-.5,-1,.62,H,13),w(ie+_*B-.4,ie+_*B+.4,ne,J-.5,.58,.7,H,13),w(ie+_*B-.4,ie+_*B+.4,ne,J-.5,-1.08,-.96,H,13);for(let O=-2;O>ne;O-=2.1)w(ie+_*B-.38,ie+_*B+.38,O-.03,O+.03,-.96,.58,H,13);for(let O of[1.15,1.65])w(ie+_*B-.025,ie+_*B+.025,ne,J-.5,O,O+.05,"#a8790f",13);for(let O=-.8;O>ne;O-=2.1)w(ie+_*B-.03,ie+_*B+.03,O-.03,O+.03,.7,1.68,"#a8790f",13)}for(let _ of[-2.6,0,2.6])w(ie+_-.15,ie+_+.15,ne,J-.5,-.8,-.16,"#2e474f",13);for(let _=0;_<9;_++){let O=ie-B+.5+_*(B*2-1)/9;w(O+.03,O+(B*2-1)/9-.03,ne-3.1,ne-.05,-.1,0,"#000000",16)}{for(let ue of[-1,1]){let C=ie+ue*(B+1.5);g(C-1.25,C+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,E,17);for(let fe of[-1.1,1.1])g(C-.32,C+.32,1,10.2,-21.5+fe-.28,-21.5+fe+.28,H,13),g(C-.5,C+.5,.98,1.12,-21.5+fe-.45,-21.5+fe+.45,"#33393c",13);for(let fe=0;fe<4;fe++){let ye=1.3+fe*2.2;y([C,ye,-21.5-1.1],[C,ye+2.1,-21.5+1.1],.07,H,13,8),g(C-.12,C+.12,ye+2.05,ye+2.22,-21.5-1.1,-21.5+1.1,H,13)}y([C-ue*.75,V(-21.5)+.6,-21.5],[C-ue*.75,5.6,-21.5],.11,"#9aa0a1",5,12),y([C-ue*.75,5.4,-21.5],[C-ue*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let fe=new Ze(.13,.15,.26,12);fe.translate(C,10.2+1.03,-21.5),P(fe,"#c23015",15)}for(let fe of[-1.1,1.1]){g(C-.335,C+.335,1.12,2.5,-21.5+fe-.295,-21.5+fe+.295,"#000000",16);for(let ye of[3.2,5.4,7.6])for(let Me of[-.33,.325])g(C+Me,C+Me+.01,ye-.25,ye+.25,-21.5+fe-.2,-21.5+fe+.2,"#35535d",13);g(C-.55,C-.35,10.2-.5,10.2-.1,-21.5+fe-.3,-21.5+fe+.3,"#22272a",13),g(C-.54,C-.36,10.2-.53,10.2-.49,-21.5+fe-.26,-21.5+fe+.26,"#f0dcae",15)}for(let fe=0;fe<22;fe++)g(C+ue*.36,C+ue*.4,1.2+fe*.4,1.24+fe*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}g(ie-B-2.1,ie+B+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,H,13),g(ie-B-2.1,ie+B+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,H,13),g(ie-B-2.1,ie+B+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let ue of[-1.35,1.35])for(let C of[.5,1])g(ie-B-2.1,ie+B+2.1,10.2+.9+C,10.2+.94+C,-21.5+ue-.02,-21.5+ue+.02,"#a8790f",13);for(let ue=0;ue<=9;ue++)for(let C of[-1.35,1.35])g(ie-B-2.1+ue*1.6-.02,ie-B-2.1+ue*1.6+.02,10.2+.9,10.2+1.92,-21.5+C-.02,-21.5+C+.02,"#a8790f",13);let D=ie+B+.3;g(D,D+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),g(D-.03,D+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let ue of[D,D+1.1,D+2.24])for(let C of[-1.12,1.06])g(ue-.03,ue+.09,10.2+.9,10.2+3.3,-21.5+C,-21.5+C+.07,"#9a9586",13);g(D-.15,D+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let _ of[-9,-20,-31]){let O=ie+B+9.5;for(let[ue,C]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])y([O+ue,-3.4,_+C],[O+ue*.8,.4,_+C*.8],.34,"#33302c",5,14);g(O-1.6,O+1.6,.3,1.35,_-1.6,_+1.6,E,17);for(let ue of[-.8,.8]){let C=new Ze(.42,.6,.7,16);C.rotateZ(Math.PI/2),C.translate(O-1.95,.2,_+ue),P(C,"#15161a",9)}g(O-2.45,O-2.3,-1,1.5,_-1.4,_+1.4,"#1b1d20",9);let D=new qn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(ue=>new Pe(...ue)),16);D.translate(O,1.35,_),P(D,"#a8790f",13),y([O+1.3,1.35,_+1.3],[O+1.3,3.1,_+1.3],.05,"#8a8f90",5),g(O+1.2,O+1.4,3.05,3.25,_+1.2,_+1.4,"#2f7d52",15)}for(let[_,O]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let D=ie+B+9.9;g(D-.45,D+.45,1.22,1.34,O,_,"#4a4f52",5);for(let ue of[-.45,.45]){for(let fe of[.5,1])g(D+ue-.018,D+ue+.018,1.34+fe,1.37+fe,O,_,"#a8790f",13);let C=Math.ceil((_-O)/1.3);for(let fe=0;fe<=C;fe++){let ye=O+(_-O)*fe/C;g(D+ue-.022,D+ue+.022,1.3,2.37,ye-.022,ye+.022,"#a8790f",13)}g(D+ue-.012,D+ue+.012,1.34,1.46,O,_,"#a8790f",13)}for(let ue=O+.3;ue<_;ue+=.42)g(D-.44,D+.44,1.34,1.352,ue,ue+.05,"#6b7073",5);g(D-.36,D-.24,.98,1.22,O,_,"#3b4246",13),g(D+.24,D+.36,.98,1.22,O,_,"#3b4246",13)}g(ie+B+9.4,ie+B+10.4,0,1.3,-.6,.3,E,17);let N=(_,O)=>{g(_-.19,_+.19,0,.03,O-.19,O+.19,"#1b1d20",9);let D=new Ze(.035,.14,.62,14);D.translate(_,.34,O),P(D,"#b03d12",13);let ue=new Ze(.078,.103,.14,14);ue.translate(_,.4,O),P(ue,"#b8b2a4",13)};for(let[_,O]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])N(_,O);let W=(_,O)=>{let D=new st;D.setAttribute("position",new $e(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),D.computeVertexNormals(),D.translate(_,.016,O),P(D,"#9a9484",1)};W(-47.2,15.4),W(-41.6,15.4),Z(-49,-39.8,15.9,16.15,"#9a9484"),g(-330,-92,-3.2,0,-.05,70,E,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([_,O],D)=>{let ue=(C,fe,ye,Me,xe=1.1)=>y([_+C,ye,fe],[_+C,Me,fe],xe*.6,O,13,4);for(let C of[-9,9])ue(C,4,0,40),ue(C,26,0,36),y([_+C,36,4],[_+C,36,26],.55,O,13,4),y([_+C,14,4],[_+C,14,26],.6,O,13,4),y([_+C,14,26],[_+C,36,4],.35,O,13,4),y([_+C*.35,58,8],[_+C,40,4],.5,O,13,4),y([_+C*.35,58,8],[_+C,36,26],.45,O,13,4);for(let C of[14,40])y([_-9,C,4],[_+9,C,4],.6,O,13,4);y([_-9,36,26],[_+9,36,26],.55,O,13,4);for(let C of[-2.6,2.6]){y([_+C,38,2],[_+C,39,46],.75,O,13,4);let fe=D===1?.12:1.28,ye=42;y([_+C,38,2],[_+C,38+Math.sin(fe)*ye,2-Math.cos(fe)*ye],.7,O,13,4);for(let Me=1;Me<7;Me++){let xe=Me/7*ye;C>0&&y([_-2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],[_+2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],.3,O,13,4)}y([_+C,58,8],[_+C,38+Math.sin(fe)*ye*.72,2-Math.cos(fe)*ye*.72],.16,O,13,4)}g(_-3.5,_+3.5,39.5,44,32,42,"#a39d8d",13);{let C=new Ze(.5,.5,.8,8);C.translate(_,58.8,8),P(C,"#d03018",15)}});for(let[_,O]of[[-36.7,33],[-59.5,14.5]]){y([_,0,O],[_,15.5,O],.2,"#6f7678",5,10,void 0,.09),g(_-1.3,_+1.3,15.3,15.45,O-.06,O+.06,"#4a4f52",5);for(let D of[-1.1,-.4,.4,1.1])g(_+D-.24,_+D+.24,15,15.3,O-.3,O-.06,"#2b3033",13),g(_+D-.2,_+D+.2,14.97,15.03,O-.28,O-.08,"#f0dcae",15)}{g(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,E,17),g(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),g(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let D of[-1.1,1])for(let ue of[-1.1,1])g(-36.5+D-.03,-36.5+D+.13,.2,2.7,4.2+ue-.03,4.2+ue+.13,"#8f8a7c",13);g(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let _=[];for(let O=0;O<2;O++)for(let D=0;D<3;D++){let ue=6.9+D*12.7,C=[[3,2,3],[3,3,3]][O][D];for(let fe=0;fe<C;fe++)_.push([-68.5-O*2.62+l()*.04,fe*2.602,ue+l()*.05,Math.PI/2])}for(let O=0;O<2;O++)for(let D=0;D<2+O;D++)_.push([-71.2-O*.02,D*2.602,0+O*0,Math.PI/2]);o.add(s(_.filter(O=>O[2]>1)))}let ce=_=>{let[O,D,ue]=Xi,C=Math.hypot(D[0]-O[0],D[1]-O[1]),fe=Math.hypot(ue[0]-D[0],ue[1]-D[1]),ye=_*(C+fe);return ye<C?[O[0]+(D[0]-O[0])*ye/C,O[1]+(D[1]-O[1])*ye/C,Math.atan2(D[0]-O[0],D[1]-O[1])]:[D[0]+(ue[0]-D[0])*(ye-C)/fe,D[1]+(ue[1]-D[1])*(ye-C)/fe,Math.atan2(ue[0]-D[0],ue[1]-D[1])]},Q=43+43.6;for(let _=0;_<22;_++){let[O,D,ue]=ce((_+.5)/22),C=Q/22+.5,fe=(ye,Me,xe,De,ge,Ce)=>{let S=new Mt(Me-ye,De-xe,C);S.translate((ye+Me)/2,(xe+De)/2,0),S.rotateY(ue),S.translate(O,l()*.012,D),P(S,ge,Ce)};fe(-1.5,1.5,-3,.92,"#7d7362",1),fe(.95,1.55,.92,1.75,"#8b806d",2),fe(.88,1.62,1.75,1.9,"#968a74",1)}{let _=[0,1].map(D=>{let ue=new Wn(1,1),C=ue.attributes.position;for(let fe=0;fe<C.count;fe++){let ye=C.getX(fe),Me=C.getY(fe),xe=C.getZ(fe),De=Math.max(Math.abs(ye),Math.abs(Me),Math.abs(xe)),ge=.55,Ce=.86+.24*Math.abs(Math.sin(Math.round(ye*50)*.37+Math.round(Me*50)*.71+Math.round(xe*50)*.53+D*2));C.setXYZ(fe,ye*(1-ge+ge/De)*Ce,Me*(1-ge+ge/De)*Ce,xe*(1-ge+ge/De)*Ce)}return ue.computeVertexNormals(),ue}),O=[[],[]];for(let D=0;D<300;D++){let ue=a(),[C,fe,ye]=ce(ue),Me=a()<.5?1:-1,xe=a(),De=Me*(1.9+xe*3.1),ge=.85+a()*.8,Ce=.55-xe*2.1+l()*.18;O[D%2].push([C+Math.cos(ye)*De,Ce,fe-Math.sin(ye)*De,ge])}for(let D=0;D<46;D++){let ue=D/46*6.283*1,C=4.3+a()*2.2;O[D%2].push([Xi[2][0]+Math.cos(ue)*C,.35-(C-4.3)*.75,Xi[2][1]+Math.sin(ue)*C,.8+a()*.6])}_.forEach((D,ue)=>{let C=D;C.deleteAttribute("uv");let fe=C.attributes.position.count,ye=new Float32Array(fe*4);u.set("#9a8f7c");for(let De=0;De<fe;De++)ye.set([u.r,u.g,u.b,0],De*4);C.setAttribute("peint",new $e(ye,4));let Me=new on(C,d,O[ue].length),xe=new je;O[ue].forEach(([De,ge,Ce,S],b)=>{xe.compose(new oe(De,ge,Ce),new wt().setFromEuler(new In(a()*6,a()*6,a()*6)),new oe(S*(1+.3*l()),S*(.75+.25*a()),S*(1+.3*l()))),Me.setMatrixAt(b,xe)}),Me.computeBoundingSphere(),o.add(Me)})}{let[_,O]=Xi[2];{let D=new Ze(3.4,3.9,4.3,24);D.translate(_,-.95,O),P(D,E,17)}for(let D of[-.55,.55])for(let ue of[-.55,.55])y([_+D*1.35,1.2,O+ue*1.35],[_+D*.6,8.2,O+ue*.6],.055,"#2c6b4a",13,8);for(let D=0;D<6;D++){let ue=1.3+D*1.16,C=.72-D*.066,fe=C-.066;for(let[ye,Me,xe,De]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])y([_+ye*C,ue,O+Me*C],[_+xe*fe,ue+1.16,O+De*fe],.028,"#2c6b4a",13,5),y([_+ye*C,ue,O+Me*C],[_+xe*C,ue,O+De*C],.028,"#2c6b4a",13,5)}g(_-.9,_+.9,8.15,8.25,O-.9,O+.9,"#2b3134",13);for(let D of[.5,1])for(let ue of[-.88,.88])g(_-.9,_+.9,8.25+D,8.29+D,O+ue-.02,O+ue+.02,"#2c6b4a",13),g(_+ue-.02,_+ue+.02,8.25+D,8.29+D,O-.9,O+.9,"#2c6b4a",13);{let D=new Ze(.24,.24,.55,14);D.translate(_,8.75,O),P(D,"#3fd084",15)}{let D=new Ze(.05,.32,.22,14);D.translate(_,9.15,O),P(D,"#2b3134",13)}}{let _=A(),O=new on(_,v,z.length),D=new je;z.forEach(([ue,C,fe,ye,Me],xe)=>{D.compose(new oe(ue,C,fe),new wt().setFromAxisAngle(new oe(1,0,0),a()*6),new oe(Me,ye,ye)),O.setMatrixAt(xe,D)}),O.computeBoundingSphere(),O.castShadow=O.receiveShadow=!0,o.add(O)}let se=[0,1].map(_=>{let O=new Oe(pt(M.filter(D=>{let ue=D.attributes.peint.array[3];return(ue<4.5||ue>16.5)==!!_})),_?d:v);return O.castShadow=O.receiveShadow=!0,o.add(O),O});try{await document.fonts.load("700 40px Oswald")}catch{}{let _=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],O=document.createElement("canvas");O.width=2048,O.height=1536;let D=O.getContext("2d");D.textBaseline="middle";let ue=(ge,Ce,S,b,re,_e)=>{D.save(),D.translate(Ce,S),D.scale(b/50,b/50),D.fillStyle=D.strokeStyle=re,D.lineWidth=9,D.lineCap=D.lineJoin="round";let pe=we=>{D.beginPath(),we.forEach((ve,be)=>be?D.lineTo(...ve):D.moveTo(...ve))},Re=(we,ve,be,Ne=0,ze=7)=>{D.beginPath(),D.arc(we,ve,be,Ne,ze)};if(ge==="rame")for(let we of[-1,1])pe([[we*40,-44],[-we*22,24]]),D.stroke(),D.save(),D.translate(-we*30,34),D.rotate(we*.74),D.beginPath(),D.ellipse(0,0,11,21,0,0,7),D.fill(),D.restore();else if(ge==="soleil"){Re(0,0,23),D.fill();for(let we=0;we<10;we++){let ve=we*.6283;pe([[Math.cos(ve)*33,Math.sin(ve)*33],[Math.cos(ve)*46,Math.sin(ve)*46]]),D.stroke()}}else if(ge==="goutte")for(let[we,ve,be]of[[-14,4,1],[26,-18,.55]])D.beginPath(),D.moveTo(we,ve-44*be),D.bezierCurveTo(we+10*be,ve-14*be,we+28*be,ve,we+28*be,ve+14*be),D.arc(we,ve+14*be,28*be,0,Math.PI),D.bezierCurveTo(we-28*be,ve,we-10*be,ve-14*be,we,ve-44*be),D.fill();else ge==="lune"?(D.beginPath(),D.arc(-6,4,40,.5,5.2),D.quadraticCurveTo(-22,8,29,23),D.fill(),D.font="700 34px Oswald",D.textAlign="center",D.fillText("z",20,-4),D.font="700 24px Oswald",D.fillText("z",40,-28)):ge==="coeur"?(D.beginPath(),D.moveTo(0,42),D.bezierCurveTo(-70,-4,-34,-58,0,-22),D.bezierCurveTo(34,-58,70,-4,0,42),D.fill()):ge==="horloge"?(Re(0,0,40),D.stroke(),pe([[0,-24],[0,0],[18,12]]),D.stroke()):ge==="carton"?(D.lineWidth=8,pe([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),D.stroke(),pe([[0,0],[0,42]]),D.stroke()):(pe([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),D.stroke(),pe([[22,18],[40,34],[22,48]]),D.stroke());D.restore()},C=(ge,Ce,S,b,re,_e,pe="left")=>{D.fillStyle=_e,D.letterSpacing=b>60?"5px":"2px",D.font=`700 ${b}px Oswald`;let Re=D.measureText(ge).width;Re>re&&(D.font=`700 ${Math.floor(b*re/Re)}px Oswald`),D.textAlign=pe,D.fillText(ge,Ce,S)};_.forEach(([ge,Ce,S,b,re],_e)=>{let pe=_e%2*1024,Re=(_e>>1)*256;ue(re,pe+118,Re+122,84,b),C(ge,pe+236,Re+98,148,760,S),D.fillStyle=b,D.fillRect(pe+238,Re+181,70,8),C(Ce,pe+326,Re+187,46,670,S);let we=_e%4*512,ve=1024+(_e>>2)*256;ue(re,we+256,ve+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][_e]),C(ge,we+256,ve+184,96,470,"#1d2f3d","center")}),D.globalCompositeOperation="destination-out";for(let ge=0;ge<1500;ge++)D.globalAlpha=a()*.42,D.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);D.globalAlpha=.22;for(let ge=0;ge<2048;ge+=69)D.fillRect(ge,0,5,1024);let fe=new qt(O);fe.colorSpace=_t,fe.anisotropy=4;let ye=[],Me=(ge,Ce,S,b,re,_e,pe,Re)=>{let we=new vt(re,_e),ve=we.attributes.uv,[be,Ne,ze,ae]=Re?[ge%4*.25,1-(1024+(ge>>2)*256+256)/1536,.25,1/6]:[ge%2*.5,1-((ge>>1)*256+256)/1536,.5,1/6];for(let Te=0;Te<4;Te++)ve.setXY(Te,be+ve.getX(Te)*ze,Ne+ve.getY(Te)*ae);we.rotateY(pe),we.translate(Ce,S,b),ye.push(we)};for(let[ge,Ce,S]of G)Me(S,ge+1.286,2.62,Ce+6.8,9.2,2.3,Math.PI/2),Me(S,ge,2.55,Ce-.045,2.3,1.15,Math.PI,1);let xe=new Lt({map:fe,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});xe.onBeforeCompile=ge=>i(ge,e);let De=new Oe(pt(ye),xe);De.receiveShadow=!0,De.renderOrder=3,o.add(De),q=ge=>{let Ce=ye.length;Me(ge,1.286,2.62,6.8,9.2,2.3,Math.PI/2),Me(ge,-1.286,2.62,6.8,9.2,2.3,-Math.PI/2),Me(ge,0,2.55,-.045,2.3,1.15,Math.PI,1);let S=new Oe(pt(ye.splice(Ce)),xe);return S.renderOrder=3,S}}let te=(_,O,D,ue,C,fe,ye)=>{let Me=document.createElement("canvas");Me.width=1024,Me.height=Math.round(1024*O/_);let xe=Me.getContext("2d");xe.scale(1.6,1.6),ye(xe,640,Me.height/1.6);let De=new qt(Me);De.colorSpace=_t,De.anisotropy=4;let ge=new Lt({map:De,color:"#c4c4c4",alphaTest:.5});ge.onBeforeCompile=S=>i(S,e);let Ce=new Oe(new vt(_,O),ge);Ce.position.set(D,ue,C),Ce.rotation.y=fe,Ce.receiveShadow=!0,o.add(Ce)},ee=(_,O,D,ue,C,fe,ye="center")=>{_.fillStyle=fe,_.font=`700 ${C}px Oswald`,_.letterSpacing="3px",_.textAlign=ye,_.textBaseline="middle",_.fillText(O,D,ue)};te(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(_,O,D)=>{_.fillStyle="#2b6285",_.fillRect(0,0,O,D),_.strokeStyle="#d8d2c0",_.lineWidth=7,_.strokeRect(12,12,O-24,D-24),ee(_,"TERMINAL RO-RO",O/2,D*.37,78,"#e6dfcc"),ee(_,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",O/2,D*.72,33,"#e6dfcc")}),te(3,.9,ie,10.43,-20.1,0,(_,O,D)=>{_.fillStyle="#b7a13a",_.fillRect(0,0,O,D),_.strokeStyle="#1b1d1f",_.lineWidth=12,_.strokeRect(10,10,O-20,D-20),ee(_,"RAMPE 2",O/2,D*.54,128,"#1b1d1f")}),te(.62,.62,-20.84,1.28,9.4,Math.PI/2,(_,O,D)=>{_.fillStyle="#d8d2c0",_.beginPath(),_.arc(O/2,D/2,O*.49,0,7),_.fill(),_.fillStyle="#8a1c10",_.beginPath(),_.arc(O/2,D/2,O*.46,0,7),_.fill(),_.fillStyle="#d8d2c0",_.fillRect(O*.18,D*.42,O*.64,D*.16)});let le=new Ot({color:new Xe(.25,1,.55),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1,fog:!1});le.onBeforeCompile=_=>{_.uniforms.lu=Gd,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let de=new Oe(new vt(6,6),le);return de.position.set(Xi[2][0],8.75,Xi[2][1]),de.renderOrder=17,o.add(de),o.userData.allege=()=>se.forEach(_=>as(_)),o.userData.outils={L:M,met:P,bo:g,tige:y,M:v,MP:d,tracteur:Y,ROUES:z,formeRoue:A,profil:L,remorque:K,marque:q,fab:p,RA:ie},o.userData.vit=(_,O)=>{de.quaternion.copy(O.quaternion);let D=_%4/4;Gd.value=.22+1.1*Math.exp(-Math.pow((D-.5)*9,2))},o}var Ri=new URLSearchParams(location.search),Pi=i=>document.getElementById(i),ds=Pi("vue"),Pt=new Rc({canvas:ds,antialias:!0,powerPreference:"high-performance"});Pt.toneMapping=Qs;Pt.toneMappingExposure=1.42;var Yt=new mi,Mn=new gn(62,1,.05,900),mr=new oe(-.4,.15,-.9).normalize(),pn=new Js("#ffb878",4.4);pn.position.copy(mr).multiplyScalar(50);Yt.add(pn,pn.target);Yt.environmentIntensity=.8;Yt.fog=new Is("#caa081",.0052);Yt.fog.color.setRGB(.66,.55,.435);var Uv=new Vt,fs=(i,e,t)=>new Promise((n,r)=>Uv.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?_t:Ft,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Pt.capabilities.getMaxAnisotropy()),n(s)},0,r)),qd={value:new oe(.5,.5,.5)},Bt=null,Un=null;async function Fv(){Bt=await dd(Pt,mr,"quai/nuages.webp?v=1"),Yt.add(Bt.voute);let i=performance.now(),e=0;for(;!Bt.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Yd(),Un=await md("quai/vagues.webp?v=1",mr,Bt,Ru[Ri.get("mer")]?Ri.get("mer"):"clapot"),Yt.add(Un.mer),await Bv()}var _n=null,Xd={value:0};async function Bv(){let i=[0,1,2,3,4,5].map(()=>new oe),e=new Uint16Array(2560*4),t=16;for(let d=0;d<t;d++){let M=(d+.5)/t,P=M*M*Math.PI/2,g=Math.cos(P)*M*Math.PI/t*2*Math.PI/160;Pt.readRenderTargetPixels(Bt.cible,0,Math.floor(M*896),2560,1,e);for(let U=0;U<2560;U+=16){let I=(U/2560-.5)*2*Math.PI,m=[Math.sin(I)*Math.cos(P),0,Math.sin(P),0,-Math.cos(I)*Math.cos(P),0],y=[0,1,2].map(R=>ki.fromHalfFloat(e[U*4+R])*g);m[1]=-m[0],m[5]=-m[4];for(let R=0;R<6;R++)m[R]>0&&(i[R].x+=y[0]*m[R],i[R].y+=y[1]*m[R],i[R].z+=y[2]*m[R])}}let n=new oe(.17,.135,.105);for(let d of[0,1,4,5])i[d].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let d of i)d.multiplyScalar(1.02);_n=await yd(Pt,mr,{coque:Ri.get("coque"),cube:i}),Pt.shadowMap.enabled=!0,Pt.shadowMap.type=sr,Pt.shadowMap.autoUpdate=!1,Pt.shadowMap.needsUpdate=!0;let r=new oe(24,3,0);pn.target.position.copy(r),pn.position.copy(r).addScaledVector(mr,140),pn.updateMatrixWorld(),pn.target.updateMatrixWorld();let s=new je().lookAt(pn.position,r,new oe(0,1,0)).setPosition(pn.position).invert(),o=new oe(1e9,1e9,1e9),c=o.clone().negate(),a=new oe;for(let d of[[-13,75,-1.5,22,-18,1],[pr?-64:-24,46,0,5,0,35]])for(let M=0;M<8;M++)a.set(d[M&1],d[2+(M>>1&1)],d[4+(M>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=pn.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),pn.shadow.mapSize.set(2048,1024),pn.shadow.bias=-6e-4,pn.shadow.normalBias=.05,pn.shadow.radius=2.2,pn.castShadow=!0,Yt.traverse(d=>{d.isMesh&&d.material.isMeshStandardMaterial&&(d.receiveShadow=!0)});let u=new mi,f=new rn({side:Kt,depthWrite:!1,vertexShader:Bt.dome.vertexShader,fragmentShader:Bt.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Bt.carte},b:{value:Bt.carte},f:{value:1},s:{value:mr}}}),h=new Oe(Bt.voute.geometry,f);u.add(h);let p=new Oe(new vt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Ot({color:new Xe().setRGB(.17,.135,.105)}));u.add(p);let x=Pt.toneMapping;Pt.toneMapping=0;let T=new ur(Pt),v=T.fromScene(u,0,.1,900,{size:128}).texture;_n.vitres.material.envMap=v,_n.vitres.material.envMapIntensity=1.25,Yt.add(_n.G),Xd.value=1,Un&&(Un.m.uniforms.bat.value=1),Pt.toneMapping=x,T.dispose();{let d=await fs("grain_b",0,nn),M=Ri.get("fond")||"g";M>"f"?Ti.add(await Cd({mat:wi,cube:i,brume:Ei,grain:d})):Ti.add(await Md(M==="b"?"b":"a",{leger:Si,cube:i,pieces:_n.pieces.material,brume:Ei,grain:d,sansCloture:M>"b",sansRoute:M>"c",sansPins:M>"d",sansVille:M>"e"})),M>"e"&&Ti.add(await Rd({mat:wi,cube:i,brume:Ei,grain:d})),M>"d"&&Ti.add(await Td({mat:wi,leger:Si,cube:i,brume:Ei,grain:d,temps:Ci})),M>"c"&&Ti.add(await Ad({leger:Si,cube:i,brume:Ei,usure:_n.cq,grain:d})),M>"b"&&Ti.add(await bd({leger:Si,cube:i,usure:_n.cq,grain:d})),Yt.add(Ti),Ti.add(await Pd({mat:wi,cube:i,brume:Ei,grain:d})),pr&&(ai=await kd({mat:wi,cube:i,brume:Ei,grain:d,temps:Ci,pile:_n.pile}),Yt.add(ai),Ri.has("sans")||(Yn=await zd({mat:wi,cube:i,temps:Ci,pile:_n.pile,outils:ai.userData.outils}),Yt.add(Yn),Yc=Bd({D:Yn.userData.man.userData.D,mat:wi,cube:i,J:mt,cam:Mn}),Yt.add(Yc.G)),Ri.has("roro")&&Yt.add(await Dd(Ri.get("roro"),{mat:wi,cube:i,outils:ai.userData.outils})),Un&&(Un.m.uniforms.gau.value=1,Un.m.uniforms.dig.value.forEach((P,g)=>P.set(...Xi[g])))),Pt.shadowMap.needsUpdate=!0}}function Yd(){let i=new mi,e=new rn({side:Kt,depthWrite:!1,vertexShader:Bt.dome.vertexShader,fragmentShader:Bt.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:mr}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Bt.carte;let t=new Oe(Bt.voute.geometry,e);i.add(t);let n=Pt.toneMapping;Pt.toneMapping=0;let r=new ur(Pt),s=r.fromScene(i,0,.1,900,{size:512});Pt.toneMapping=n,Yt.environment=s.texture,r.dispose();let o=new oe,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Pt.readRenderTargetPixels(Bt.cible,0,Math.floor(u*896),2560,1,c);for(let p=0;p<2560;p+=16)o.x+=ki.fromHalfFloat(c[p*4])*h,o.y+=ki.fromHalfFloat(c[p*4+1])*h,o.z+=ki.fromHalfFloat(c[p*4+2])*h}qd.value.copy(o).multiplyScalar(Yt.environmentIntensity),window.__irr=o}var Ov={get value(){return Bt?Bt.dome.uniforms.a.value:null}},zv={get value(){return Bt?Bt.dome.uniforms.b.value:null}},Gv={get value(){return Bt?Bt.dome.uniforms.f.value:0}},Ei=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:Ov,cb:zv,cf:Gv}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},pr=!Ri.has("sans"),ai=null,Yn=null,Yc=null,Bu=(Ri.get("fond")||"g")>"c"?33.76:1500;async function kv(){let[i,e,t,n,r]=await Promise.all([fs("sol",1,$t),fs("relief",0,$t),fs("masque",0,$t),fs("grain_b",0,nn),fs("grain_c",0,nn)]),s=pr?new vt(1592,Bu):new vt(3e3,Bu);s.rotateX(-Math.PI/2),s.translate(pr?704:0,0,Bu/2);let o=s.attributes.uv,c=s.attributes.position;for(let v=0;v<c.count;v++)o.setXY(v,(c.getX(v)+20)/40,1-c.getZ(v)/33);let a=new Et({map:i,roughness:.9,metalness:0});a.onBeforeCompile=v=>{Object.assign(v.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Ci,uIrr:qd,uBat:Xd}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D tR,tM,tB,tC;uniform float tps;float eau_,hum_,rg_;vec3 nW;
float hz(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// deux tirages tournes du meme grain : aucune repetition visible
uniform vec3 uIrr;uniform float uBat;float cache_(vec3 p){float d=p.z+1.2,t=14./(d+.3),c=1./sqrt(1.+t*t);return 1.-uBat*.42*(1.-c)*smoothstep(-16.,4.,p.x);}vec3 gr(sampler2D t,vec2 p,vec2 gx,vec2 gy,float k){vec3 a=textureGrad(t,p,gx,gy).rgb;if(k<.01)return a;mat2 m=mat2(.8,.6,-.6,.8)*.83;vec2 q=m*p+.37;vec3 b=textureGrad(t,q,m*gx,m*gy).rgb;vec2 v=mat2(.8,-.6,.6,.8)*vec2(b.b-.5,.5-b.g);b.b=.5+v.x;b.g=.5-v.y;return mix(a,b,k);}`).replace("#include <map_fragment>",`#include <map_fragment>
{vec2 w=wP.xz;float D=length(vViewPosition);vec4 R=texture2D(tR,vMapUv),K=texture2D(tM,vMapUv);float KB=K.b;float k=smoothstep(.3,.7,.5+.5*sin(w.x*.9+1.7*sin(w.y*.63))*cos(w.y*.77));vec2 gu=w/1.1;gu.y=-gu.y;k*=1.-smoothstep(9.,13.,D);vec2 gx=dFdx(gu),gy=dFdy(gu);vec3 B=vec3(.5),C=vec3(.5),G;float pG=1.-smoothstep(20.,30.,D);if(pG>0.){if(KB<.97)B=gr(tB,gu,gx,gy,k);if(KB>.03)C=gr(tC,gu*.8,gx*.8,gy*.8,k);}G=mix(vec3(.5),mix(B,C,KB),pG);
float pres=exp(-D*.055);vec3 c=diffuseColor.rgb;c*=mix(1.,mix(.42+1.16*G.r,.5+1.*G.r,K.b),mix(.35,1.,pres));
// les miroirs hors du quai restent neutres
float gros=texture2D(tC,w*.043).r;c*=.80+.40*gros;
float mi=(G.r-.5)*.16;eau_=smoothstep(.49,.545,R.r+mi*.45);hum_=smoothstep(.20,.50,R.r+mi);float pl=1.-eau_;
c*=mix(1.,mix(.44,.58,K.b),hum_);c=mix(c,c*vec3(.55,.60,.62),eau_);
rg_=mix(.93,.80,K.b)-K.g*.34+(.5-G.r)*.25;rg_=mix(rg_,.36+.2*(.5-G.r),hum_);rg_=mix(rg_,.045,eau_);rg_=clamp(rg_,.045,1.);
vec2 n=R.gb*2.-1.;n=sign(n)*n*n*.62*(1.-eau_);vec2 d=(G.gb-.5)*2.*mix(1.25,.85,K.b)*mix(.25,1.,pres)*(1.-hum_*.45)*pl;vec2 on=vec2(sin(w.x*9.+w.y*5.+tps*1.3)+sin(w.x*-6.+w.y*11.+tps*1.7),cos(w.x*7.-w.y*8.+tps*1.5)+sin(w.x*12.+w.y*3.+tps*1.1))*.0035*eau_;
nW=normalize(vec3(n.y+d.y+on.x,1.,n.x+d.x+on.y));
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Ei(v)};{let v=new Oe(s,a);v.renderOrder=7,Yt.add(v)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let v=0;v<=1;v++)for(let[d,M]of h)l.push(v?1500:pr?-92:-1500,M,d),f.push(((v?1500:pr?-92:-1500)+20)/40,1-Math.min(1.1,.02-M*.5)/33);let p=h.length;for(let v=0;v<p-1;v++)u.push(v,v+1,p+v,p+v,v+1,p+v+1);let x=new st;x.setAttribute("position",new $e(new Float32Array(l),3)),x.setAttribute("uv",new $e(new Float32Array(f),2)),x.setIndex(u),x.computeVertexNormals();let T=new Et({map:i,roughness:.85,side:2});T.onBeforeCompile=v=>Ei(v),Yt.add(new Oe(x,T))}var Ci={value:0},mt={x:0,z:28,a:-.1,b:-.13,vx:0,vz:0},ps={},Vd=0,Wc=Pi("manche"),Zd=Pi("bout");function Vv(i,e){ps[i.pointerId]=e}ds.addEventListener("pointerdown",i=>{ds.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(ps).some(t=>t.g);Vv(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(Wc.style.left=i.clientX-58+"px",Wc.style.top=i.clientY-58+"px",Wc.classList.add("on")),Pi("mot").classList.remove("on")});ds.addEventListener("pointermove",i=>{let e=ps[i.pointerId];if(e&&(e.g||(mt.a-=(i.clientX-e.x)*.0052,mt.b=Math.max(-1.35,Math.min(.55,mt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));Zd.style.transform=`translate(${t*s}px,${n*s}px)`}});var $d=i=>{let e=ps[i.pointerId];e&&e.g&&(Wc.classList.remove("on"),Zd.style.transform=""),delete ps[i.pointerId]};ds.addEventListener("pointerup",$d);ds.addEventListener("pointercancel",$d);var En=Math.min(2,devicePixelRatio||1);function bo(){Pt.setPixelRatio(En),Pt.setSize(innerWidth,innerHeight,!1),Mn.aspect=innerWidth/innerHeight,Mn.fov=innerHeight>innerWidth?66:52,Mn.updateProjectionMatrix()}addEventListener("resize",bo);bo();var Ti=new ft;function Hv(){let i=Mn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*Mn.aspect),t=Math.abs(mt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(mt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;Ti.visible=o,_n&&(_n.G.visible=c||mt.z<4),Un&&(Un.mer.visible=c)}function ku(i){let e=0,t=0;for(let u of Object.values(ps))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,p=Math.hypot(f,h);if(p>6){let x=Math.min(1,(p-6)/40)/p;e=f*x,t=h*x}}let n=Math.cos(mt.a),r=Math.sin(mt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s;if(mt.va){let u=mt.va.x-mt.x,f=mt.va.z-mt.z,h=Math.hypot(u,f)||1,p=Math.min(6.2,h*3);o=u/h*p,c=f/h*p}let a=1-Math.exp(-i*9);if(mt.vx+=(o-mt.vx)*a,mt.vz+=(c-mt.vz)*a,mt.x=Math.max(pr?-19.9:-19.5,Math.min(19.5,mt.x+mt.vx*i)),mt.z=Math.max(.45,Math.min(32.5,mt.z+mt.vz*i)),_n)for(let u of _n.BO){let f=mt.x-u,h=mt.z-.78,p=Math.hypot(f,h)||.001;p<.72&&(mt.x=u+f/p*.72,mt.z=Math.max(.45,.78+h/p*.72))}let l=Math.hypot(mt.vx,mt.vz);Vd+=l*i*4.3,Mn.position.set(mt.x,1.66+Math.sin(Vd*2)*.012*Math.min(1,l),mt.z),Mn.rotation.set(mt.b,mt.a,0,"YXZ"),window.__pret&&Hv()}var Hd=0,_o=0,yo=0,qc=0,Mo=0,Zc=!1,Xc=5,vo=0,zu=3,Wd=En,Ou=Math.min(1.15,En);function Kd(i){if(zu>0){zu--;return}vo>0&&vo--,i<53?(Mo=0,++qc>1&&(qc=0,vo>0?(Xc=Math.min(600,Xc*4),vo=0,En=Math.max(Ou,En-.1),bo()):Zc?En>Ou&&(En=Math.max(Ou,En-.2),bo()):Zc=!0)):(qc=0,i>=57&&En<Wd-.01?++Mo>=Xc&&(Mo=0,vo=5,En=Math.min(Wd,En+.1),bo()):Mo=0)}document.addEventListener("visibilitychange",()=>{zu=2,qc=Mo=_o=yo=0});function Vu(i){let e=(i-Hd)/1e3||0,t=Math.min(.05,e);if(Hd=i,Ci.value+=t,ku(t),ai&&ai.userData.vit(Ci.value,Mn),Yn&&Yn.userData.vit(Ci.value),Yc&&Yc.vit(Ci.value,t),Un&&(Un.m.uniforms.t.value=Ci.value),Bt&&(Bt.avance(t),(!Zc||_o&1)&&Bt.carreau()),Pt.render(Yt,Mn),e<1&&(_o++,yo+=e),yo>1){let n=_o/yo;Pi("ips").textContent=Math.round(n)+" images/s \xB7 "+En.toFixed(1),Kd(n),_o=yo=0}Gu||requestAnimationFrame(Vu)}var Gu=0;Promise.all([kv(),Fv()]).then(()=>{ku(0),Pt.render(Yt,Mn),ai&&(ai.userData.allege(),Yn&&Yn.userData.allege(),as(_n.pieces)),Pi("mot").classList.add("on"),setTimeout(()=>Pi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(Vu)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();Pi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",Pi("mot").classList.add("on")});var Wv=Ld(mt);window.__q={son:Wv,man:()=>Yn.userData.man,instant(i){Yn&&(Yn.userData.fige=i,Yn.userData.vit(2.5))},bat:()=>_n,regle(i){return Kd(i),[+En.toFixed(2),Zc,Xc]},mer:()=>Un,J:mt,cam:Mn,ciel:()=>Bt,sc:Yt,so:pn,gl:Pt,ambiance:Yd,voir(i,e,t,n){Gu=1,Object.assign(mt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),ku(0),ai&&ai.userData.vit(2.5,Mn),Pt.render(Yt,Mn)},info:Pt.info,reprend(){Gu=0,requestAnimationFrame(Vu)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
