var qh=0,Ol=1,Xh=2;var sr=1,Yh=2,Jr=3,Vi=0,Kt=1,Xt=2,_i=0,Qr=1,yi=2,zl=3,Gl=4,Zh=5;var or=100,$h=101,Kh=102,Jh=103,Qh=104,jh=200,ef=201,tf=202,nf=203,kl=204,Vl=205,rf=206,sf=207,of=208,af=209,cf=210,lf=211,uf=212,hf=213,ff=214,oa=0,aa=1,ca=2,Dr=3,la=4,ua=5,ha=6,fa=7,Ga=0,df=1,pf=2,ti=0,Hl=1,Wl=2,ql=3,Xl=4,Yl=5,Qs=6,Zl=7,Tl="attached",mf="detached",$l=300,Mi=301,Hi=302,js=303,eo=304,nn=1e3,Cn=1001,$t=1002,kt=1003,ka=1004;var Kl=1005;var Wt=1006,gf=1007;var bi=1008;var sn=1009,Jl=1010,Ql=1011,jr=1012,Va=1013,Xn=1014,fn=1015,Tn=1016,Ha=1017,Wa=1018,ar=1020,jl=35902,eu=35899,tu=1021,nu=1022,yn=1023,Qn=1026,ni=1027,es=1028,qa=1029,Wi=1030,Xa=1031;var Ya=1033,to=33776,no=33777,io=33778,ro=33779,Za=35840,$a=35841,Ka=35842,Ja=35843,Qa=36196,ja=37492,ec=37496,tc=37488,nc=37489,so=37490,ic=37491,rc=37808,sc=37809,oc=37810,ac=37811,cc=37812,lc=37813,uc=37814,hc=37815,fc=37816,dc=37817,pc=37818,mc=37819,gc=37820,xc=37821,vc=36492,_c=36494,yc=36495,Mc=36283,bc=36284,oo=36285,Sc=36286;var Es=2300,da=2301,ia=2302,El=2303,Rl=2400,Cl=2401,Pl=2402;var xf=3200;var ao=0,vf=1,Ft="",_t="srgb",Rs="srgb-linear",Cs="linear",Rt="srgb";var ra=7680;var _f=519,yf=512,Mf=513,bf=514,iu=515,Sf=516,wf=517,ru=518,su=519,Af=35044;var ou="300 es",Pn=2e3,Nr=2001;function ip(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rp.Float16Array=Float16Array);function sp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Tf(){let i=Ur("canvas");return i.style.display="block",i}var ih={},Fr=null;function au(...i){let e="THREE."+i.shift();Fr?Fr("log",e,...i):console.log(e,...i)}function Ef(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Ef(i);let e="THREE."+i.shift();if(Fr)Fr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Ef(i);let e="THREE."+i.shift();if(Fr)Fr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in ih||(ih[e]=!0,nt(...i))}function Rf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Cf={[oa]:oa,[ca]:ha,[la]:la,[Dr]:ua,[aa]:aa,[ha]:ca,[fa]:fa,[ua]:Dr},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,pa=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function op(i,e){return(i%e+e)%e}function Qc(i,e,t){return(1-t)*i+t*e}function wc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function cu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ap(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=cu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],p=s[o+1],x=s[o+2],T=s[o+3];if(f!==T||a!==h||l!==p||u!==x){let v=a*h+l*p+u*x+f*T;v<0&&(h=-h,p=-p,x=-x,T=-T,v=-v);let d=1-c;if(v<.9995){let b=Math.acos(v),P=Math.sin(b);d=Math.sin(d*b)/P,c=Math.sin(c*b)/P,a=a*d+h*c,l=l*d+p*c,u=u*d+x*c,f=f*d+T*c}else{a=a*d+h*c,l=l*d+p*c,u=u*d+x*c,f=f*d+T*c;let b=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=b,l*=b,u*=b,f*=b}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],x=s[o+3];return e[t]=c*x+u*f+a*p-l*h,e[t+1]=a*x+u*h+l*f-c*p,e[t+2]=l*x+u*p+c*h-a*f,e[t+3]=u*x-c*f-a*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),p=a(r/2),x=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"YZX":this._x=h*u*f+l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f-h*p*x;break;case"XZY":this._x=h*u*f-l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f+h*p*x;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-a)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>c&&n>f){let p=2*Math.sqrt(1+n-c-f);this._w=(u-a)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(c>f){let p=2*Math.sqrt(1+c-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+f-n-c);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jc.copy(this).projectOnVector(e),this.sub(jc)}reflect(e){return this.sub(jc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jc=new oe,rh=new wt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],T=r[0],v=r[3],d=r[6],b=r[1],P=r[4],g=r[7],F=r[2],I=r[5],m=r[8];return s[0]=o*T+c*b+a*F,s[3]=o*v+c*P+a*I,s[6]=o*d+c*g+a*m,s[1]=l*T+u*b+f*F,s[4]=l*v+u*P+f*I,s[7]=l*d+u*g+f*m,s[2]=h*T+p*b+x*F,s[5]=h*v+p*P+x*I,s[8]=h*d+p*g+x*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,p=l*s-o*a,x=t*f+n*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=f*T,e[1]=(r*l-u*n)*T,e[2]=(c*n-r*o)*T,e[3]=h*T,e[4]=(u*t-r*a)*T,e[5]=(r*s-c*t)*T,e[6]=p*T,e[7]=(n*a-l*t)*T,e[8]=(o*t-n*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(el.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(el.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(el.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},el=new at,sh=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){let i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ft?Cs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:e,whitePoint:n,transfer:Cs,toXYZ:sh,fromXYZ:oh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:sh,fromXYZ:oh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var xt=lp();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xr,ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xr===void 0&&(xr=Ur("canvas")),xr.width=e.width,xr.height=e.height;let r=xr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},up=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(tl(r[o].image)):s.push(tl(r[o]))}else s=tl(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function tl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var hp=0,nl=new oe,hn=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=Wt,o=bi,c=yn,a=sn,l=i.DEFAULT_ANISOTROPY,u=Ft){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=cr(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nl).x}get height(){return this.source.getSize(nl).y}get depth(){return this.source.getSize(nl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$l)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case $t:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case $t:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=$l;hn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],p=a[5],x=a[9],T=a[2],v=a[6],d=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-T)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+T)<.1&&Math.abs(x+v)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,g=(p+1)/2,F=(d+1)/2,I=(u+h)/4,m=(f+T)/4,M=(x+v)/4;return P>g&&P>F?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=I/n,s=m/n):g>F?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=I/r,s=M/r):F<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(F),n=m/s,r=M/s),this.set(n,r,s,t),this}let b=Math.sqrt((v-x)*(v-x)+(f-T)*(f-T)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(v-x)/b,this.y=(f-T)/b,this.z=(h-u)/b,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ga=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new hn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Or=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v)}set(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=c,d[13]=a,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=x,d[11]=T,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/vr.setFromMatrixColumn(e,0).length(),s=1/vr.setFromMatrixColumn(e,1).length(),o=1/vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,x=c*u,T=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=p+x*l,t[5]=h-T*l,t[9]=-c*a,t[2]=T-h*l,t[6]=x+p*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,p=a*f,x=l*u,T=l*f;t[0]=h+T*c,t[4]=x*c-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=p*c-x,t[6]=T+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,p=a*f,x=l*u,T=l*f;t[0]=h-T*c,t[4]=-o*f,t[8]=x+p*c,t[1]=p+x*c,t[5]=o*u,t[9]=T-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,p=o*f,x=c*u,T=c*f;t[0]=a*u,t[4]=x*l-p,t[8]=h*l+T,t[1]=a*f,t[5]=T*l+h,t[9]=p*l-x,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,p=o*l,x=c*a,T=c*l;t[0]=a*u,t[4]=T-h*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=p*f+x,t[10]=h-T*f}else if(e.order==="XZY"){let h=o*a,p=o*l,x=c*a,T=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+T,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=c*u,t[10]=T*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fp,e,dp)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Li.crossVectors(n,bn),Li.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Li.crossVectors(n,bn)),Li.normalize(),To.crossVectors(bn,Li),r[0]=Li.x,r[4]=To.x,r[8]=bn.x,r[1]=Li.y,r[5]=To.y,r[9]=bn.y,r[2]=Li.z,r[6]=To.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],T=n[6],v=n[10],d=n[14],b=n[3],P=n[7],g=n[11],F=n[15],I=r[0],m=r[4],M=r[8],C=r[12],E=r[1],z=r[5],Z=r[9],Q=r[13],se=r[2],y=r[6],D=r[10],G=r[14],U=r[3],V=r[7],$=r[11],X=r[15];return s[0]=o*I+c*E+a*se+l*U,s[4]=o*m+c*z+a*y+l*V,s[8]=o*M+c*Z+a*D+l*$,s[12]=o*C+c*Q+a*G+l*X,s[1]=u*I+f*E+h*se+p*U,s[5]=u*m+f*z+h*y+p*V,s[9]=u*M+f*Z+h*D+p*$,s[13]=u*C+f*Q+h*G+p*X,s[2]=x*I+T*E+v*se+d*U,s[6]=x*m+T*z+v*y+d*V,s[10]=x*M+T*Z+v*D+d*$,s[14]=x*C+T*Q+v*G+d*X,s[3]=b*I+P*E+g*se+F*U,s[7]=b*m+P*z+g*y+F*V,s[11]=b*M+P*Z+g*D+F*$,s[15]=b*C+P*Q+g*G+F*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],T=e[7],v=e[11],d=e[15],b=a*p-l*h,P=c*p-l*f,g=c*h-a*f,F=o*p-l*u,I=o*h-a*u,m=o*f-c*u;return t*(T*b-v*P+d*g)-n*(x*b-v*F+d*I)+r*(x*P-T*F+d*m)-s*(x*g-T*I+v*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],T=e[13],v=e[14],d=e[15],b=t*c-n*o,P=t*a-r*o,g=t*l-s*o,F=n*a-r*c,I=n*l-s*c,m=r*l-s*a,M=u*T-f*x,C=u*v-h*x,E=u*d-p*x,z=f*v-h*T,Z=f*d-p*T,Q=h*d-p*v,se=b*Q-P*Z+g*z+F*E-I*C+m*M;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let y=1/se;return e[0]=(c*Q-a*Z+l*z)*y,e[1]=(r*Z-n*Q-s*z)*y,e[2]=(T*m-v*I+d*F)*y,e[3]=(h*I-f*m-p*F)*y,e[4]=(a*E-o*Q-l*C)*y,e[5]=(t*Q-r*E+s*C)*y,e[6]=(v*g-x*m-d*P)*y,e[7]=(u*m-h*g+p*P)*y,e[8]=(o*Z-c*E+l*M)*y,e[9]=(n*E-t*Z-s*M)*y,e[10]=(x*I-T*g+d*b)*y,e[11]=(f*g-u*I-p*b)*y,e[12]=(c*C-o*z-a*M)*y,e[13]=(t*z-n*C+r*M)*y,e[14]=(T*P-x*F-v*b)*y,e[15]=(u*F-f*P+h*b)*y,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,p=s*u,x=s*f,T=o*u,v=o*f,d=c*f,b=a*l,P=a*u,g=a*f,F=n.x,I=n.y,m=n.z;return r[0]=(1-(T+d))*F,r[1]=(p+g)*F,r[2]=(x-P)*F,r[3]=0,r[4]=(p-g)*I,r[5]=(1-(h+d))*I,r[6]=(v+b)*I,r[7]=0,r[8]=(x+P)*m,r[9]=(v-b)*m,r[10]=(1-(h+T))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=vr.set(r[0],r[1],r[2]).length(),c=vr.set(r[4],r[5],r[6]).length(),a=vr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bn.copy(this);let l=1/o,u=1/c,f=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),x,T;if(a)x=s/(o-s),T=o*s/(o-s);else if(c===Pn)x=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(c===Nr)x=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),x,T;if(a)x=1/(o-s),T=o/(o-s);else if(c===Pn)x=-2/(o-s),T=-(o+s)/(o-s);else if(c===Nr)x=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},vr=new oe,Bn=new je,fp=new oe(0,0,0),dp=new oe(1,1,1),Li=new oe,To=new oe,bn=new oe,ah=new je,ch=new wt,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ch.setFromEuler(this),this.setFromQuaternion(ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Ps=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pp=0,lh=new oe,_r=new wt,ci=new je,Eo=new oe,gs=new oe,mp=new oe,gp=new wt,uh=new oe(1,0,0),hh=new oe(0,1,0),fh=new oe(0,0,1),dh={type:"added"},xp={type:"removed"},yr={type:"childadded",child:null},il={type:"childremoved",child:null},rl=!0,sl=!0,vn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new In,n=new wt,r=new oe(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new at}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=rl,this.matrixWorldAutoUpdate=sl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ps,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(uh,e)}rotateY(e){return this.rotateOnAxis(hh,e)}rotateZ(e){return this.rotateOnAxis(fh,e)}translateOnAxis(e,t){return lh.copy(e).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(uh,e)}translateY(e){return this.translateOnAxis(hh,e)}translateZ(e){return this.translateOnAxis(fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(gs,Eo,this.up):ci.lookAt(Eo,gs,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),_r.setFromRotationMatrix(ci),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dh),yr.child=e,this.dispatchEvent(yr),yr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xp),il.child=e,this.dispatchEvent(il),il.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dh),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),rl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sl=e}};vn.DEFAULT_UP=new oe(0,1,0);var ft=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let T of e.hand.values()){let v=t.getJointPose(T,n),d=this._getHandJoint(l,T);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=op(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=ol(o,s,e+1/3),this.g=ol(o,s,e),this.b=ol(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return xt.workingToColorSpace(un.copy(this),e),Math.round(ht(un.r*255,0,255))*65536+Math.round(ht(un.g*255,0,255))*256+Math.round(ht(un.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(un.copy(this),t);let n=un.r,r=un.g,s=un.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=_t){xt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Ki),On.s===0&&(On.h=Ki.h),Ki.s===0&&(Ki.h=On.h);let n=Qc(On.h,Ki.h,t),r=Qc(On.s,Ki.s,t),s=Qc(On.l,Ki.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Xe;Xe.NAMES=Pf;var Is=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new oe,li=new oe,al=new oe,ui=new oe,Mr=new oe,br=new oe,ph=new oe,cl=new oe,ll=new oe,ul=new oe,hl=new yt,fl=new yt,dl=new yt,Ls=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),li.subVectors(n,t),al.subVectors(e,t);let o=zn.dot(zn),c=zn.dot(li),a=zn.dot(al),l=li.dot(li),u=li.dot(al),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(l*a-c*u)*h,x=(o*u-c*a)*h;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,ui)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ui.x),a.addScaledVector(o,ui.y),a.addScaledVector(c,ui.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return hl.setScalar(0),fl.setScalar(0),dl.setScalar(0),hl.fromBufferAttribute(e,t),fl.fromBufferAttribute(e,n),dl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(hl,s.x),o.addScaledVector(fl,s.y),o.addScaledVector(dl,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),li.subVectors(e,t),zn.cross(li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;Mr.subVectors(r,n),br.subVectors(s,n),cl.subVectors(e,n);let a=Mr.dot(cl),l=br.dot(cl);if(a<=0&&l<=0)return t.copy(n);ll.subVectors(e,r);let u=Mr.dot(ll),f=br.dot(ll);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(Mr,o);ul.subVectors(e,s);let p=Mr.dot(ul),x=br.dot(ul);if(x>=0&&p<=x)return t.copy(s);let T=p*l-a*x;if(T<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(br,c);let v=u*x-p*f;if(v<=0&&f-u>=0&&p-x>=0)return ph.subVectors(s,r),c=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(ph,c);let d=1/(v+T+h);return o=T*d,c=h*d,t.copy(n).addScaledVector(Mr,o).addScaledVector(br,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xs),Co.subVectors(this.max,xs),Sr.subVectors(e.a,xs),wr.subVectors(e.b,xs),Ar.subVectors(e.c,xs),!pl(_p,Sr,wr,Ar,Co)))return!1;Di.subVectors(wr,Sr),Ni.subVectors(Ar,wr),Ji.subVectors(Sr,Ar);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Ji.z,Ji.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Ji.z,0,-Ji.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Ji.y,Ji.x,0];return pl(t,Sr,wr,Ar,Co)?(Po.crossVectors(Di,Ni),t=[Po.x,Po.y,Po.z],pl(t,Sr,wr,Ar,Co)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Gn=new oe,Ro=new Vn,Sr=new oe,wr=new oe,Ar=new oe,Di=new oe,Ni=new oe,Ji=new oe,xs=new oe,Co=new oe,Po=new oe,Qi=new oe,_p=[1,0,0,0,1,0,0,0,1];function pl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Qi.fromArray(i,s);let c=r.x*Math.abs(Qi.x)+r.y*Math.abs(Qi.y)+r.z*Math.abs(Qi.z),a=e.dot(Qi),l=t.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Zt=new oe,Io=new Pe,yp=0,$e=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Af,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?cu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Io.fromBufferAttribute(this,t),Io.applyMatrix3(e),this.setXY(t,Io.x,Io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ap(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cp(e,this.array)}};var Gr=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var kr=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mp=new Vn,vs=new oe,ml=new oe,Hn=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Mp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vs.subVectors(e,this.center);let t=vs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(vs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ml.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vs.copy(e.center).add(ml)),this.expandByPoint(vs.copy(e.center).sub(ml))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bp=0,Rn=new je,gl=new vn,Tr=new oe,Sn=new Vn,_s=new Vn,$n=new oe,Lo=new oe,Do=new oe,st=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ip(e)?kr:Gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Tr).negate(),this.translate(Tr.x,Tr.y,Tr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Lo.addVectors(this.boundingBox.min,Sn.min),Do.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Lo),this.boundingBox.expandByPoint(Do)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];_s.setFromBufferAttribute(c),this.morphTargetsRelative?(Lo.addVectors(Sn.min,_s.min),Do.addVectors(Sn.max,_s.max),Sn.expandByPoint(Lo),Sn.expandByPoint(Do)):(Sn.expandByPoint(_s.min),Sn.expandByPoint(_s.max))}Sn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)$n.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared($n));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)$n.fromBufferAttribute(c,l),a&&(Tr.fromBufferAttribute(e,l),$n.add(Tr)),r=Math.max(r,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)c[C]=new oe,a[C]=new oe;let u=new oe,f=new oe,h=new oe,p=new Pe,x=new Pe,T=new Pe,v=new oe,d=new oe;function b(C,E,z){l[C]=l[E]=l[z]=1,u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,E),h.fromBufferAttribute(n,z),p.fromBufferAttribute(s,C),x.fromBufferAttribute(s,E),T.fromBufferAttribute(s,z),f.sub(u),h.sub(u),x.sub(p),T.sub(p);let Z=1/(x.x*T.y-T.x*x.y);isFinite(Z)&&(v.copy(f).multiplyScalar(T.y).addScaledVector(h,-x.y).multiplyScalar(Z),d.copy(h).multiplyScalar(x.x).addScaledVector(f,-T.x).multiplyScalar(Z),c[C].add(v),c[E].add(v),c[z].add(v),a[C].add(d),a[E].add(d),a[z].add(d))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let C=0,E=P.length;C<E;++C){let z=P[C],Z=z.start,Q=z.count;for(let se=Z,y=Math.min(e.count,Z+Q);se<y;se+=3)b(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let g=new oe,F=new oe,I=new oe,m=new oe;function M(C){I.fromBufferAttribute(r,C),m.copy(I);let E=c[C];g.copy(E),g.sub(I.multiplyScalar(I.dot(E))).normalize(),g.lengthSq()===0&&(Math.abs(m.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(m,g).normalize()),F.crossVectors(m,E);let Z=F.dot(a[C])<0?-1:1;o.setXYZW(C,g.x,g.y,g.z,Z)}for(let C=0,E=n.count;C<E;++C)l[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new oe,s=new oe,o=new oe,c=new oe,a=new oe,l=new oe,u=new oe,f=new oe;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),T=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,v),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,x),a.fromBufferAttribute(n,T),l.fromBufferAttribute(n,v),c.add(u),a.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(T,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),p=0,x=0;for(let T=0,v=a.length;T<v;T++){c.isInterleavedBufferAttribute?p=a[T]*c.data.stride+c.offset:p=a[T]*u;for(let d=0;d<u;d++)h[x++]=l[p++]}return new $e(h,u,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);a.push(p)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var xl=new oe,Sp=new oe,wp=new at,kn=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xl.subVectors(n,t).cross(Sp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wp.getNormalMatrix(e),r=this.coplanarPoint(xl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ap=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Qr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=Vl,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new oe,vl=new oe,No=new oe,Uo=new oe,Vr=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vl.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Uo.copy(this.origin).sub(vl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(No),c=Uo.dot(this.direction),a=-Uo.dot(No),l=Uo.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*a-c,h=o*c-a,x=s*u,f>=0)if(h>=-x)if(h<=x){let T=1/u;f*=T,h*=T,p=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h<=-x?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l):h<=x?(f=0,h=Math.min(Math.max(-s,-a),s),p=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(vl).addScaledVector(No,h),p}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),r=fi.dot(fi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,x=t.x-o.x,T=t.y-o.y,v=t.z-o.z,d=n.x-o.x,b=n.y-o.y,P=n.z-o.z,g=Math.abs(a),F=Math.abs(l),I=Math.abs(u),m,M,C,E,z,Z,Q,se,y,D,G,U;if(g>=F&&g>=I?(C=a,Z=f,y=x,U=d,a>=0?(m=l,M=u,E=h,z=p,Q=T,se=v,D=b,G=P):(m=u,M=l,E=p,z=h,Q=v,se=T,D=P,G=b)):F>=I?(C=l,Z=h,y=T,U=b,l>=0?(m=u,M=a,E=p,z=f,Q=v,se=x,D=P,G=d):(m=a,M=u,E=f,z=p,Q=x,se=v,D=d,G=P)):(C=u,Z=p,y=v,U=P,u>=0?(m=a,M=l,E=f,z=h,Q=x,se=T,D=d,G=b):(m=l,M=a,E=h,z=f,Q=T,se=x,D=b,G=d)),C===0)return null;let V=m/C,$=M/C,X=1/C,Y=E-V*Z,re=z-$*Z,B=Q-V*y,K=se-$*y,te=D-V*U,le=G-$*U,k=te*K-le*B,A=Y*le-re*te,H=B*re-K*Y;if(r){if(k<0||A<0||H<0)return null}else if((k<0||A<0||H<0)&&(k>0||A>0||H>0))return null;let N=k+A+H;if(N===0)return null;let W=X*(k*Z+A*y+H*U);return(N>0?W<0:W>0)?null:this.at(W/N,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ga,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mh=new je,ji=new Vr,Fo=new Hn,gh=new oe,Bo=new oe,Oo=new oe,zo=new oe,xh=new oe,vh=new oe,_h=new oe,Go=new Pe,ko=new Pe,Vo=new Pe,_l=new yt,Ho=new yt,yh=new oe,Wo=new oe,Oe=class extends vn{constructor(e=new st,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){Ho.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(_l.fromBufferAttribute(o[l],t),c?Ho.addScaledVector(_l,f):Ho.addScaledVector(_l.sub(n),f))}n.add(Ho)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(Fo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Fo,gh)===null||ji.origin.distanceToSquared(gh)>(e.far-e.near)**2))&&(mh.copy(s).invert(),ji.copy(e.ray).applyMatrix4(mh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,T=h.length;x<T;x++){let v=h[x],d=o[v.materialIndex],b=Math.max(v.start,p.start),P=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let g=b,F=P;g<F;g+=3){let I=c.getX(g),m=c.getX(g+1),M=c.getX(g+2);r=qo(this,d,e,n,l,u,f,I,m,M),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),T=Math.min(c.count,p.start+p.count);for(let v=x,d=T;v<d;v+=3){let b=c.getX(v),P=c.getX(v+1),g=c.getX(v+2);r=qo(this,o,e,n,l,u,f,b,P,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,T=h.length;x<T;x++){let v=h[x],d=o[v.materialIndex],b=Math.max(v.start,p.start),P=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let g=b,F=P;g<F;g+=3){let I=g,m=g+1,M=g+2;r=qo(this,d,e,n,l,u,f,I,m,M),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),T=Math.min(a.count,p.start+p.count);for(let v=x,d=T;v<d;v+=3){let b=v,P=v+1,g=v+2;r=qo(this,o,e,n,l,u,f,b,P,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Tp(i,e,t,n,r,s,o,c){let a;if(e.side===Kt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Vi,c),a===null)return null;Wo.copy(c),Wo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wo);return l<t.near||l>t.far?null:{distance:l,point:Wo.clone(),object:i}}function qo(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,Bo),i.getVertexAttribute("position",a,Oo),i.getVertexAttribute("position",l,zo);let u=Tp(i,e,t,n,Bo,Oo,zo,yh);if(u){let f=new oe;Ls.getBarycoord(yh,Bo,Oo,zo,f),r&&(i.getVertexAttribute("uv",c,Go),i.getVertexAttribute("uv",a,ko),i.getVertexAttribute("uv",l,Vo),u.uv=new Pe().addScaledVector(Go,f.x).addScaledVector(ko,f.y).addScaledVector(Vo,f.z)),s&&(i.getVertexAttribute("uv1",c,Go),i.getVertexAttribute("uv1",a,ko),i.getVertexAttribute("uv1",l,Vo),u.uv1=new Pe().addScaledVector(Go,f.x).addScaledVector(ko,f.y).addScaledVector(Vo,f.z)),o&&(i.getVertexAttribute("normal",c,xh),i.getVertexAttribute("normal",a,vh),i.getVertexAttribute("normal",l,_h),u.normal=new oe().addScaledVector(xh,f.x).addScaledVector(vh,f.y).addScaledVector(_h,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new oe,materialIndex:0};Ls.getNormal(Bo,Oo,zo,h.normal),u.face=h,u.barycoord=f}return u}var ys=new yt,Mh=new yt,bh=new yt,Sh=new yt,Ms=new yt,Xo=new oe,yl=new Hn,wh=new je,Ml=new Vr,Ds=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tl,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingBox.expandByPoint(Xo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xo),this.boundingSphere.expandByPoint(Xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(r),e.ray.intersectsSphere(yl)!==!1&&(wh.copy(r).invert(),Ml.copy(e.ray).applyMatrix4(wh),!(this.boundingBox!==null&&Ml.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ml)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Ms.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Ms),n.x=Ms.x,n.y=Ms.y,n.z=Ms.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Tl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===mf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Mh.fromBufferAttribute(r.attributes.skinIndex,e),bh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ys.copy(t),t.set(0,0,0,0)):(ys.set(t.x,t.y,t.z,1),t.set(0,0,0)),ys.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=bh.getComponent(s);if(o!==0){let c=Mh.getComponent(s);Sh.copy(ys).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(Sh,o)}}return t.isVector4&&(t.w=ys.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wr=class extends hn{constructor(e=null,t=1,n=1,r,s,o,c,a,l=kt,u=kt,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ah=new je,Ep=new je,Ns=class i{constructor(e=[],t=[]){this.uuid=cr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let c=e[s]?e[s].matrixWorld:Ep;Ah.multiplyMatrices(c,t[s]),Ah.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Wr(t,e,e,yn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(nt("Skeleton: No bone found with UUID:",s),o=new Hr),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let c=n[r];e.boneInverses.push(c.toArray())}return e}},gi=class extends $e{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Er=new je,Th=new je,Yo=[],Eh=new Vn,Rp=new je,bs=new Oe,Ss=new Hn,on=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Rp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Eh.copy(e.boundingBox).applyMatrix4(Er),this.boundingBox.union(Eh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Er),Ss.copy(e.boundingSphere).applyMatrix4(Er),this.boundingSphere.union(Ss)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),e.ray.intersectsSphere(Ss)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Er),Th.multiplyMatrices(n,Er),bs.matrixWorld=Th,bs.raycast(e,Yo);for(let o=0,c=Yo.length;o<c;o++){let a=Yo[o];a.instanceId=s,a.object=this,t.push(a)}Yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(r*this.count),r,this.count,es,fn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new Hn,Cp=new Pe(.5,.5),Zo=new oe,Fi=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],x=s[8],T=s[9],v=s[10],d=s[11],b=s[12],P=s[13],g=s[14],F=s[15];if(r[0].setComponents(l-o,p-u,d-x,F-b).normalize(),r[1].setComponents(l+o,p+u,d+x,F+b).normalize(),r[2].setComponents(l+c,p+f,d+T,F+P).normalize(),r[3].setComponents(l-c,p-f,d-T,F-P).normalize(),n)r[4].setComponents(a,h,v,g).normalize(),r[5].setComponents(l-a,p-h,d-v,F-g).normalize();else if(r[4].setComponents(l-a,p-h,d-v,F-g).normalize(),t===Pn)r[5].setComponents(l+a,p+h,d+v,F+g).normalize();else if(t===Nr)r[5].setComponents(a,h,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Cp.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Zo.x=r.normal.x>0?e.max.x:e.min.x,Zo.y=r.normal.y>0?e.max.y:e.min.y,Zo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Rh=new je,xa=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Rh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Fi),n[r].setFromProjectionMatrix(Rh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qr=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new je,Il=new Vr,$o=new Hn,Ko=new oe,Us=class extends vn{constructor(e=new st,t=new qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),$o.radius+=s,e.ray.intersectsSphere($o)===!1)return;Ch.copy(r).invert(),Il.copy(e.ray).applyMatrix4(Ch);let c=s/r.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=h,T=p;x<T;x++){let v=l.getX(x);Ko.fromBufferAttribute(f,v),Ph(Ko,v,a,r,e,t,this)}}else{let h=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=h,T=p;x<T;x++)Ko.fromBufferAttribute(f,x),Ph(Ko,x,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function Ph(i,e,t,n,r,s,o){let c=Il.distanceSqToPoint(i);if(c<t){let a=new oe;Il.closestPointToPoint(i,a),a.applyMatrix4(n);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Fs=class extends hn{constructor(e=[],t=Mi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qt=class extends hn{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends hn{constructor(e,t,n=Xn,r,s,o,c=kt,a=kt,l,u=Qn,f=1){if(u!==Qn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Bs=class extends xi{constructor(e,t=Xn,n=Mi,r,s,o=kt,c=kt,a,l=Qn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Os=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2));function x(T,v,d,b,P,g,F,I,m,M,C){let E=g/m,z=F/M,Z=g/2,Q=F/2,se=I/2,y=m+1,D=M+1,G=0,U=0,V=new oe;for(let $=0;$<D;$++){let X=$*z-Q;for(let Y=0;Y<y;Y++){let re=Y*E-Z;V[T]=re*b,V[v]=X*P,V[d]=se,l.push(V.x,V.y,V.z),V[T]=0,V[v]=0,V[d]=I>0?1:-1,u.push(V.x,V.y,V.z),f.push(Y/m),f.push(1-$/M),G+=1}}for(let $=0;$<M;$++)for(let X=0;X<m;X++){let Y=h+X+y*$,re=h+X+y*($+1),B=h+(X+1)+y*($+1),K=h+(X+1)+y*$;a.push(Y,re,K),a.push(re,B,K),U+=6}c.addGroup(p,U,C),p+=U,h+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ze=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],x=0,T=[],v=n/2,d=0;b(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function b(){let g=new oe,F=new oe,I=0,m=(t-e)/n;for(let M=0;M<=s;M++){let C=[],E=M/s,z=E*(t-e)+e;for(let Z=0;Z<=r;Z++){let Q=Z/r,se=Q*a+c,y=Math.sin(se),D=Math.cos(se);F.x=z*y,F.y=-E*n+v,F.z=z*D,f.push(F.x,F.y,F.z),g.set(y,m,D).normalize(),h.push(g.x,g.y,g.z),p.push(Q,1-E),C.push(x++)}T.push(C)}for(let M=0;M<r;M++)for(let C=0;C<s;C++){let E=T[C][M],z=T[C+1][M],Z=T[C+1][M+1],Q=T[C][M+1];(e>0||C!==0)&&(u.push(E,z,Q),I+=3),(t>0||C!==s-1)&&(u.push(z,Z,Q),I+=3)}l.addGroup(d,I,0),d+=I}function P(g){let F=x,I=new Pe,m=new oe,M=0,C=g===!0?e:t,E=g===!0?1:-1;for(let Z=1;Z<=r;Z++)f.push(0,v*E,0),h.push(0,E,0),p.push(.5,.5),x++;let z=x;for(let Z=0;Z<=r;Z++){let se=Z/r*a+c,y=Math.cos(se),D=Math.sin(se);m.x=C*D,m.y=v*E,m.z=C*y,f.push(m.x,m.y,m.z),h.push(0,E,0),I.x=y*.5+.5,I.y=D*.5*E+.5,p.push(I.x,I.y),x++}for(let Z=0;Z<r;Z++){let Q=F+Z,se=z+Z;g===!0?u.push(se,se+1,Q):u.push(se+1,se,Q),M+=3}l.addGroup(d,M,g===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var va=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let P=new oe,g=new oe,F=new oe;for(let I=0;I<t.length;I+=3)p(t[I+0],P),p(t[I+1],g),p(t[I+2],F),a(P,g,F,b)}function a(b,P,g,F){let I=F+1,m=[];for(let M=0;M<=I;M++){m[M]=[];let C=b.clone().lerp(g,M/I),E=P.clone().lerp(g,M/I),z=I-M;for(let Z=0;Z<=z;Z++)Z===0&&M===I?m[M][Z]=C:m[M][Z]=C.clone().lerp(E,Z/z)}for(let M=0;M<I;M++)for(let C=0;C<2*(I-M)-1;C++){let E=Math.floor(C/2);C%2===0?(h(m[M][E+1]),h(m[M+1][E]),h(m[M][E])):(h(m[M][E+1]),h(m[M+1][E+1]),h(m[M+1][E]))}}function l(b){let P=new oe;for(let g=0;g<s.length;g+=3)P.x=s[g+0],P.y=s[g+1],P.z=s[g+2],P.normalize().multiplyScalar(b),s[g+0]=P.x,s[g+1]=P.y,s[g+2]=P.z}function u(){let b=new oe;for(let P=0;P<s.length;P+=3){b.x=s[P+0],b.y=s[P+1],b.z=s[P+2];let g=v(b)/2/Math.PI+.5,F=d(b)/Math.PI+.5;o.push(g,1-F)}x(),f()}function f(){for(let b=0;b<o.length;b+=6){let P=o[b+0],g=o[b+2],F=o[b+4],I=Math.max(P,g,F),m=Math.min(P,g,F);I>.9&&m<.1&&(P<.2&&(o[b+0]+=1),g<.2&&(o[b+2]+=1),F<.2&&(o[b+4]+=1))}}function h(b){s.push(b.x,b.y,b.z)}function p(b,P){let g=b*3;P.x=e[g+0],P.y=e[g+1],P.z=e[g+2]}function x(){let b=new oe,P=new oe,g=new oe,F=new oe,I=new Pe,m=new Pe,M=new Pe;for(let C=0,E=0;C<s.length;C+=9,E+=6){b.set(s[C+0],s[C+1],s[C+2]),P.set(s[C+3],s[C+4],s[C+5]),g.set(s[C+6],s[C+7],s[C+8]),I.set(o[E+0],o[E+1]),m.set(o[E+2],o[E+3]),M.set(o[E+4],o[E+5]),F.copy(b).add(P).add(g).divideScalar(3);let z=v(F);T(I,E+0,b,z),T(m,E+2,P,z),T(M,E+4,g,z)}}function T(b,P,g,F){F<0&&b.x===1&&(o[P]=b.x-1),g.x===0&&g.z===0&&(o[P]=F/2/Math.PI+.5)}function v(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new oe);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new oe,r=[],s=[],o=[],c=new oe,a=new je;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new oe)}s[0]=new oe,o[0]=new oe;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ht(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(a.makeRotationAxis(c,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(a.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Xr=class extends wn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,p=l-this.aY;a=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},_a=class extends Xr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lu(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,p=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,p*=u,r(o,c,h,p)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Ih=new oe,Lh=new oe,bl=new lu,Sl=new lu,wl=new lu,Ln=class extends wn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new oe){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Lh.subVectors(r[0],r[1]).add(r[0]),l=Lh);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Ih.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ih),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),T=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p);T<1e-4&&(T=1),x<1e-4&&(x=T),v<1e-4&&(v=T),bl.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,T,v),Sl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,T,v),wl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,T,v)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),Sl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),wl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(bl.calc(a),Sl.calc(a),wl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Dh(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function Pp(i,e){let t=1-i;return t*t*e}function Ip(i,e){return 2*(1-i)*i*e}function Lp(i,e){return i*i*e}function As(i,e,t,n){return Pp(i,e)+Ip(i,t)+Lp(i,n)}function Dp(i,e){let t=1-i;return t*t*t*e}function Np(i,e){let t=1-i;return 3*t*t*i*e}function Up(i,e){return 3*(1-i)*i*i*e}function Fp(i,e){return i*i*i*e}function Ts(i,e,t,n,r){return Dp(i,e)+Np(i,t)+Up(i,n)+Fp(i,r)}var zs=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(Ts(e,r.x,s.x,o.x,c.x),Ts(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ya=class extends wn{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(Ts(e,r.x,s.x,o.x,c.x),Ts(e,r.y,s.y,o.y,c.y),Ts(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gs=class extends wn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ma=class extends wn{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(As(e,r.x,s.x,o.x),As(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends wn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(As(e,r.x,s.x,o.x),As(e,r.y,s.y,o.y),As(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Hs=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Dh(c,a.x,l.x,u.x,f.x),Dh(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},ba=Object.freeze({__proto__:null,ArcCurve:_a,CatmullRomCurve3:Ln,CubicBezierCurve:zs,CubicBezierCurve3:ya,EllipseCurve:Xr,LineCurve:Gs,LineCurve3:Ma,QuadraticBezierCurve:ks,QuadraticBezierCurve3:Vs,SplineCurve:Hs}),Sa=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ba[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ba[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Ws=class extends Sa{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Gs(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ks(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new zs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Hs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new Xr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yr=class extends Ws{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Ws().fromJSON(r))}return this}};function Bp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=If(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=Vp(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let p=i[h],x=i[h+1];p<c&&(c=p),x<a&&(a=x),p>u&&(u=p),x>f&&(f=x)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return qs(s,o,t,c,a,l,0),o}function If(i,e,t,n,r){let s;if(r===jp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Nh(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Nh(o/n|0,i[o],i[o+1],s);return s&&Zr(s,s.next)&&(Ys(s),s=s.next),s}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Ys(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function qs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Yp(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?zp(i,n,r,s):Op(i)){e.push(a.i,i.i,l.i),Ys(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=Gp(ir(i),e),qs(i,e,t,n,r,s,2)):o===2&&kp(i,e,t,n,r,s):qs(ir(i),e,t,n,r,s,1);break}}}function Op(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),p=Math.max(c,a,l),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=p&&ws(r,c,s,a,o,l,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function zp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Gt(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(c,a,l),x=Math.min(u,f,h),T=Math.max(c,a,l),v=Math.max(u,f,h),d=Ll(p,x,e,t,n),b=Ll(T,v,e,t,n),P=i.prevZ,g=i.nextZ;for(;P&&P.z>=d&&g&&g.z<=b;){if(P.x>=p&&P.x<=T&&P.y>=x&&P.y<=v&&P!==r&&P!==o&&ws(c,u,a,f,l,h,P.x,P.y)&&Gt(P.prev,P,P.next)>=0||(P=P.prevZ,g.x>=p&&g.x<=T&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&ws(c,u,a,f,l,h,g.x,g.y)&&Gt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;P&&P.z>=d;){if(P.x>=p&&P.x<=T&&P.y>=x&&P.y<=v&&P!==r&&P!==o&&ws(c,u,a,f,l,h,P.x,P.y)&&Gt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;g&&g.z<=b;){if(g.x>=p&&g.x<=T&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&ws(c,u,a,f,l,h,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Gp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Zr(n,r)&&Df(n,t,t.next,r)&&Xs(n,r)&&Xs(r,n)&&(e.push(n.i,t.i,r.i),Ys(t),Ys(t.next),t=i=r),t=t.next}while(t!==i);return ir(t)}function kp(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Kp(o,c)){let a=Nf(o,c);o=ir(o,o.next),a=ir(a,a.next),qs(o,e,t,n,r,s,0),qs(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function Vp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=If(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push($p(l))}r.sort(Hp);for(let s=0;s<r.length;s++)t=Wp(r[s],t);return t}function Hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Wp(i,e){let t=qp(i,e);if(!t)return e;let n=Nf(t,i);return ir(n,n.next),ir(t,t.next)}function qp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Zr(i,t))return t;do{if(Zr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Lf(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Xs(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Xp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function Xp(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Yp(i,e,t,n){let r=i;do r.z===0&&(r.z=Ll(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Zp(r)}function Zp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Ll(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function $p(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lf(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function ws(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Lf(i,e,t,n,r,s,o,c)}function Kp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jp(i,e)&&(Xs(i,e)&&Xs(e,i)&&Qp(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Zr(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zr(i,e){return i.x===e.x&&i.y===e.y}function Df(i,e,t,n){let r=Qo(Gt(i,e,t)),s=Qo(Gt(i,e,n)),o=Qo(Gt(t,n,i)),c=Qo(Gt(t,n,e));return!!(r!==s&&o!==c||r===0&&Jo(i,t,e)||s===0&&Jo(i,n,e)||o===0&&Jo(t,i,n)||c===0&&Jo(t,e,n))}function Jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function Jp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Xs(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Qp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nf(i,e){let t=Dl(i.i,i.x,i.y),n=Dl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Nh(i,e,t,n){let r=Dl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dl(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function jp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Nl=class{static triangulate(e,t,n=2){return Bp(e,t,n)}},tr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Uh(e),Fh(n,e);let o=e.length;t.forEach(Uh);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Fh(n,t[a]);let c=Nl.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Uh(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Fh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Zs=class i extends st{constructor(e=new Yr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:em,P,g=!1,F,I,m,M;if(d){P=d.getSpacedPoints(u),g=!0,h=!1;let J=d.isCatmullRomCurve3?d.closed:!1;F=d.computeFrenetFrames(u,J),I=new oe,m=new oe,M=new oe}h||(v=0,p=0,x=0,T=0);let C=c.extractPoints(l),E=C.shape,z=C.holes;!tr.isClockWise(E)&&(E=E.reverse());for(let J=0,ie=z.length;J<ie;J++){let ee=z[J];tr.isClockWise(ee)&&(z[J]=ee.reverse())}function Q(J){let ee=10000000000000001e-36,j=J[0];for(let ue=1;ue<=J.length;ue++){let de=ue%J.length,_=J[de],O=_.x-j.x,L=_.y-j.y,he=O*O+L*L,R=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(j.x),Math.abs(j.y)),fe=ee*R*R;if(he<=fe){J.splice(de,1),ue--;continue}j=_}}Q(E),z.forEach(Q);let se=z.length,y=E;for(let J=0;J<se;J++){let ie=z[J];E=E.concat(ie)}function D(J,ie,ee){return ie||rt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ie,ee)}let G=E.length;function U(J,ie,ee){let j,ue,de,_=J.x-ie.x,O=J.y-ie.y,L=ee.x-J.x,he=ee.y-J.y,R=_*_+O*O,fe=_*he-O*L;if(Math.abs(fe)>Number.EPSILON){let ye=Math.sqrt(R),Me=Math.sqrt(L*L+he*he),xe=ie.x-O/ye,De=ie.y+_/ye,ge=ee.x-he/Me,Ce=ee.y+L/Me,w=((ge-xe)*he-(Ce-De)*L)/(_*he-O*L);j=xe+_*w-J.x,ue=De+O*w-J.y;let S=j*j+ue*ue;if(S<=2)return new Pe(j,ue);de=Math.sqrt(S/2)}else{let ye=!1;_>Number.EPSILON?L>Number.EPSILON&&(ye=!0):_<-Number.EPSILON?L<-Number.EPSILON&&(ye=!0):Math.sign(O)===Math.sign(he)&&(ye=!0),ye?(j=-O,ue=_,de=Math.sqrt(R)):(j=_,ue=O,de=Math.sqrt(R/2))}return new Pe(j/de,ue/de)}let V=[];for(let J=0,ie=y.length,ee=ie-1,j=J+1;J<ie;J++,ee++,j++)ee===ie&&(ee=0),j===ie&&(j=0),V[J]=U(y[J],y[ee],y[j]);let $=[],X,Y=V.concat();for(let J=0,ie=se;J<ie;J++){let ee=z[J];X=[];for(let j=0,ue=ee.length,de=ue-1,_=j+1;j<ue;j++,de++,_++)de===ue&&(de=0),_===ue&&(_=0),X[j]=U(ee[j],ee[de],ee[_]);$.push(X),Y=Y.concat(X)}let re;if(v===0)re=tr.triangulateShape(y,z);else{let J=[],ie=[];for(let ee=0;ee<v;ee++){let j=ee/v,ue=p*Math.cos(j*Math.PI/2),de=x*Math.sin(j*Math.PI/2)+T;for(let _=0,O=y.length;_<O;_++){let L=D(y[_],V[_],de);A(L.x,L.y,-ue),j===0&&J.push(L)}for(let _=0,O=se;_<O;_++){let L=z[_];X=$[_];let he=[];for(let R=0,fe=L.length;R<fe;R++){let ye=D(L[R],X[R],de);A(ye.x,ye.y,-ue),j===0&&he.push(ye)}j===0&&ie.push(he)}}re=tr.triangulateShape(J,ie)}let B=re.length,K=x+T;for(let J=0;J<G;J++){let ie=h?D(E[J],Y[J],K):E[J];g?(m.copy(F.normals[0]).multiplyScalar(ie.x),I.copy(F.binormals[0]).multiplyScalar(ie.y),M.copy(P[0]).add(m).add(I),A(M.x,M.y,M.z)):A(ie.x,ie.y,0)}for(let J=1;J<=u;J++)for(let ie=0;ie<G;ie++){let ee=h?D(E[ie],Y[ie],K):E[ie];g?(m.copy(F.normals[J]).multiplyScalar(ee.x),I.copy(F.binormals[J]).multiplyScalar(ee.y),M.copy(P[J]).add(m).add(I),A(M.x,M.y,M.z)):A(ee.x,ee.y,f/u*J)}for(let J=v-1;J>=0;J--){let ie=J/v,ee=p*Math.cos(ie*Math.PI/2),j=x*Math.sin(ie*Math.PI/2)+T;for(let ue=0,de=y.length;ue<de;ue++){let _=D(y[ue],V[ue],j);A(_.x,_.y,f+ee)}for(let ue=0,de=z.length;ue<de;ue++){let _=z[ue];X=$[ue];for(let O=0,L=_.length;O<L;O++){let he=D(_[O],X[O],j);g?A(he.x,he.y+P[u-1].y,P[u-1].x+ee):A(he.x,he.y,f+ee)}}}te(),le();function te(){let J=r.length/3;if(h){let ie=0,ee=G*ie;for(let j=0;j<B;j++){let ue=re[j];H(ue[2]+ee,ue[1]+ee,ue[0]+ee)}ie=u+v*2,ee=G*ie;for(let j=0;j<B;j++){let ue=re[j];H(ue[0]+ee,ue[1]+ee,ue[2]+ee)}}else{for(let ie=0;ie<B;ie++){let ee=re[ie];H(ee[2],ee[1],ee[0])}for(let ie=0;ie<B;ie++){let ee=re[ie];H(ee[0]+G*u,ee[1]+G*u,ee[2]+G*u)}}n.addGroup(J,r.length/3-J,0)}function le(){let J=r.length/3,ie=0;k(y,ie),ie+=y.length;for(let ee=0,j=z.length;ee<j;ee++){let ue=z[ee];k(ue,ie),ie+=ue.length}n.addGroup(J,r.length/3-J,1)}function k(J,ie){let ee=J.length;for(;--ee>=0;){let j=ee,ue=ee-1;ue<0&&(ue=J.length-1);for(let de=0,_=u+v*2;de<_;de++){let O=G*de,L=G*(de+1),he=ie+j+O,R=ie+ue+O,fe=ie+ue+L,ye=ie+j+L;N(he,R,fe,ye)}}}function A(J,ie,ee){a.push(J),a.push(ie),a.push(ee)}function H(J,ie,ee){W(J),W(ie),W(ee);let j=r.length/3,ue=b.generateTopUV(n,r,j-3,j-2,j-1);ce(ue[0]),ce(ue[1]),ce(ue[2])}function N(J,ie,ee,j){W(J),W(ie),W(j),W(ie),W(ee),W(j);let ue=r.length/3,de=b.generateSideWallUV(n,r,ue-6,ue-3,ue-2,ue-1);ce(de[0]),ce(de[1]),ce(de[3]),ce(de[1]),ce(de[2]),ce(de[3])}function W(J){r.push(a[J*3+0]),r.push(a[J*3+1]),r.push(a[J*3+2])}function ce(J){s.push(J.x),s.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return tm(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ba[r.type]().fromJSON(r)),new i(n,e.options)}},em={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],p=e[r*3+1],x=e[r*3+2],T=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-x),new Pe(T,1-d)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(p,1-x),new Pe(v,1-d)]}};function tm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wn=class i extends va{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qn=class i extends st{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new oe,h=new Pe,p=new oe,x=new oe,T=new oe,v=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:v=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,p.x=d*1,p.y=-v,p.z=d*0,T.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case e.length-1:T.normalize(),a.push(T.x,T.y,T.z);break;default:v=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,p.x=d*1,p.y=-v,p.z=d*0,x.copy(p),p.x+=T.x,p.y+=T.y,p.z+=T.z,p.normalize(),a.push(p.x,p.y,p.z),T.copy(x)}for(let b=0;b<=t;b++){let P=n+b*u*r,g=Math.sin(P),F=Math.cos(P);for(let I=0;I<=e.length-1;I++){f.x=e[I].x*g,f.y=e[I].y,f.z=e[I].x*F,o.push(f.x,f.y,f.z),h.x=b/t,h.y=I/(e.length-1),c.push(h.x,h.y);let m=a[3*I+0]*g,M=a[3*I+1],C=a[3*I+0]*F;l.push(m,M,C)}}for(let b=0;b<t;b++)for(let P=0;P<e.length-1;P++){let g=P+b*e.length,F=g,I=g+e.length,m=g+e.length+1,M=g+1;s.push(F,I,M),s.push(m,M,I)}this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(c,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,p=[],x=[],T=[],v=[];for(let d=0;d<u;d++){let b=d*h-o;for(let P=0;P<l;P++){let g=P*f-s;x.push(g,-b,0),T.push(0,0,1),v.push(P/c),v.push(1-d/a)}}for(let d=0;d<a;d++)for(let b=0;b<c;b++){let P=b+l*d,g=b+l*(d+1),F=b+1+l*(d+1),I=b+1+l*d;p.push(P,g,I),p.push(g,F,I)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(T,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new oe,h=new oe,p=[],x=[],T=[],v=[];for(let d=0;d<=n;d++){let b=[],P=d/n,g=o+P*c,F=e*Math.cos(g),I=Math.sqrt(e*e-F*F),m=0;d===0&&o===0?m=.5/t:d===n&&a===Math.PI&&(m=-.5/t);for(let M=0;M<=t;M++){let C=M/t,E=r+C*s;f.x=-I*Math.cos(E),f.y=F,f.z=I*Math.sin(E),x.push(f.x,f.y,f.z),h.copy(f).normalize(),T.push(h.x,h.y,h.z),v.push(C+m,1-P),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){let P=u[d][b+1],g=u[d][b],F=u[d+1][b],I=u[d+1][b+1];(d!==0||o>0)&&p.push(P,g,I),(d!==n-1||a<Math.PI)&&p.push(g,F,I)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(T,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bi=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],u=[],f=[],h=new oe,p=new oe,x=new oe;for(let T=0;T<=n;T++){let v=o+T/n*c;for(let d=0;d<=r;d++){let b=d/r*s;p.x=(e+t*Math.cos(v))*Math.cos(b),p.y=(e+t*Math.cos(v))*Math.sin(b),p.z=t*Math.sin(v),l.push(p.x,p.y,p.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),x.subVectors(p,h).normalize(),u.push(x.x,x.y,x.z),f.push(d/r),f.push(T/n)}}for(let T=1;T<=n;T++)for(let v=1;v<=r;v++){let d=(r+1)*T+v-1,b=(r+1)*(T-1)+v-1,P=(r+1)*(T-1)+v,g=(r+1)*T+v;a.push(d,b,g),a.push(b,P,g)}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vi=class i extends st{constructor(e=new Vs(new oe(-1,-1,0),new oe(-1,1,0),new oe(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new oe,a=new oe,l=new Pe,u=new oe,f=[],h=[],p=[],x=[];T(),this.setIndex(x),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function T(){for(let P=0;P<t;P++)v(P);v(s===!1?t:0),b(),d()}function v(P){u=e.getPointAt(P/t,u);let g=o.normals[P],F=o.binormals[P];for(let I=0;I<=r;I++){let m=I/r*Math.PI*2,M=Math.sin(m),C=-Math.cos(m);a.x=C*g.x+M*F.x,a.y=C*g.y+M*F.y,a.z=C*g.z+M*F.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function d(){for(let P=1;P<=t;P++)for(let g=1;g<=r;g++){let F=(r+1)*(P-1)+(g-1),I=(r+1)*P+(g-1),m=(r+1)*P+g,M=(r+1)*(P-1)+g;x.push(F,I,M),x.push(I,m,M)}}function b(){for(let P=0;P<=t;P++)for(let g=0;g<=r;g++)l.x=P/t,l.y=g/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ba[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Bh(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Bh(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let r in n)e[r]=n[r]}return e}function Bh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Uf={clone:lr,merge:dn},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new oe().fromArray(r.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wa=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Et=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lt=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Ga,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Aa=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ta=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Rr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ea=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rl,endingEnd:Rl}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Cl:s=e,c=2*t-n;break;case Pl:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Cl:o=e,a=2*n-t;break;case Pl:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),T=x*x,v=T*x,d=-h*v+2*h*T-h*x,b=(1+h)*v+(-1.5-2*h)*T+(-.5+h)*x+1,P=(-1-p)*v+(1.5+p)*T+.5*x,g=p*v-p*T;for(let F=0;F!==c;++F)s[F]=d*o[u+F]+b*o[l+F]+P*o[a+F]+g*o[f+F];return s}},Ra=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},Ca=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Pa=class extends Oi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(r-t),T=1-x;for(let v=0;v!==c;++v)s[v]=o[l+v]*T+o[a+v]*x;return s}let h=c*2,p=e-1;for(let x=0;x!==c;++x){let T=o[l+x],v=o[a+x],d=p*h+x*2,b=f[d],P=f[d+1],g=e*h+x*2,F=u[g],I=u[g+1],m=om(n,t,b,F,r);s[x]=Ff(m,T,P,I,v)}return s}};function Ff(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function sm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function om(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Ff(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=sm(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var An=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Rr(t,this.TimeBufferType),this.values=Rr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Rr(e.times,Array),values:Rr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),jo(e.settings)&&(n.settings={inTangents:Rr(e.settings.inTangents,Array),outTangents:Rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ca(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Pa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Es:t=this.InterpolantFactoryMethodDiscrete;break;case da:t=this.InterpolantFactoryMethodLinear;break;case ia:t=this.InterpolantFactoryMethodSmooth;break;case El:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ia;case this.InterpolantFactoryMethodBezier:return El}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;jo(this.settings)&&(Oh(this.settings.inTangents,e),Oh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;jo(this.settings)&&(zh(this.settings.inTangents,e),zh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){rt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){rt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&sp(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ia,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let T=t[f+x];if(T!==t[h+x]||T!==t[p+x]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,jo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Oh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=da;var zi=class extends An{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Es;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ia=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName="color";var La=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};La.prototype.ValueTypeName="number";var Da=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)wt.slerpFlat(s,0,o,l-c,o,l,a);return s}},$s=class extends An{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}};$s.prototype.ValueTypeName="quaternion";$s.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends An{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Es;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Na.prototype.ValueTypeName="vector";var sa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Gh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Gh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Gh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ua=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bf=new Ua,$r=class{constructor(e){this.manager=e!==void 0?e:Bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,Fa=class extends $r{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=sa.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Cr.get(o);f===void 0&&(f=[],Cr.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Ur("img");function a(){u(),t&&t(this);let f=Cr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}Cr.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),sa.remove(`image:${e}`);let h=Cr.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}Cr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),sa.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Vt=class extends $r{constructor(e){super(e)}load(e,t,n,r){let s=new hn,o=new Fa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ba=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Al=new je,kh=new oe,Vh=new oe,Oa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;kh.setFromMatrixPosition(e.matrixWorld),t.position.copy(kh),Vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Al.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Al,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Al)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ea=new oe,ta=new wt,Kn=new oe,Ks=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ea,ta,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ea,ta,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ea,ta,Kn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ui=new oe,Hh=new Pe,Wh=new Pe,gn=class extends Ks{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pa*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Hh,Wh),t.subVectors(Wh,Hh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends Ks{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ul=class extends Oa{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Js=class extends Ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Pr=-90,Ir=1,Kr=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let s=new gn(Pr,Ir,e,t);s.layers=this.layers,this.add(s);let o=new gn(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let c=new gn(Pr,Ir,e,t);c.layers=this.layers,this.add(c);let a=new gn(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let l=new gn(Pr,Ir,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},za=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var hu="\\[\\]\\.:\\/",am=new RegExp("["+hu+"]","g"),fu="[^"+hu+"]",cm="[^"+hu.replace("\\.","")+"]",lm=/((?:WC+[\/:])*)/.source.replace("WC",fu),um=/(WCOD+)?/.source.replace("WCOD",cm),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fu),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fu),dm=new RegExp("^"+lm+um+hm+fm+"$"),pm=["material","materials","bones","map"],na=["__proto__","constructor","prototype"],Fl=class{constructor(e,t,n){let r=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(am,"")}static parseTrackName(e){let t=dm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);pm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(na.includes(n)||na.includes(t.objectIndex)||na.includes(r)||na.includes(s)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Fl;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var Bl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var di=mm();function mm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function gm(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),di.floatView[0]=i;let e=di.uint32View[0],t=e>>23&511;return di.baseTable[t]+((e&8388607)>>di.shiftTable[t])}function xm(i){let e=i>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[e]+(i&1023)]+di.exponentTable[e],di.floatView[0]}var ki=class{static toHalfFloat(e){return gm(e)}static fromHalfFloat(e){return xm(e)}};function du(i,e,t,n){let r=vm(n);switch(t){case tu:return i*e;case es:return i*e/r.components*r.byteLength;case qa:return i*e/r.components*r.byteLength;case Wi:return i*e*2/r.components*r.byteLength;case Xa:return i*e*2/r.components*r.byteLength;case nu:return i*e*3/r.components*r.byteLength;case yn:return i*e*4/r.components*r.byteLength;case Ya:return i*e*4/r.components*r.byteLength;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case io:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $a:case Ja:return Math.max(i,16)*Math.max(e,8)/4;case Za:case Ka:return Math.max(i,8)*Math.max(e,8)/2;case Qa:case ja:case tc:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ec:case so:case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vc:case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mc:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case oo:case Sc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vm(i){switch(i){case sn:case Jl:return{byteLength:1,components:1};case jr:case Ql:case Tn:return{byteLength:2,components:1};case Ha:case Wa:return{byteLength:2,components:4};case Xn:case Va:case fn:return{byteLength:4,components:1};case jl:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sd(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Tm(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),a.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let p=0;for(let x=1;x<h.length;x++){let T=h[p],v=h[x];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++p,h[p]=v)}h.length=p+1;for(let x=0,T=h.length;x<T;x++){let v=h[x];i.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Im=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Nm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Um=`#ifdef USE_BATCHING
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
#endif`,Fm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Om=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,km=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,t0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,n0="gl_FragColor = linearToOutputTexel( gl_FragColor );",i0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,h0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,d0=`#ifdef USE_GRADIENTMAP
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
}`,p0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,x0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ANISOTROPY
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
#endif`,_0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,M0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,S0=`PhysicalMaterial material;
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
#endif`,w0=`uniform sampler2D dfgLUT;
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
}`,A0=`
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
#endif`,T0=`#if defined( RE_IndirectDiffuse )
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
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,R0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,C0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,I0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,N0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,U0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,O0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,z0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,k0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,H0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,J0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,j0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ng=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ig=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hg=`float getShadowMask() {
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
}`,fg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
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
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_g=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ng=`#define DISTANCE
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`uniform float scale;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Hg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Jg=`#define STANDARD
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
}`,Qg=`#define TOON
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
}`,jg=`#define TOON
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
}`,e1=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,n1=`#include <common>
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
}`,i1=`uniform vec3 color;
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
}`,r1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Em,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:Pm,alphatest_fragment:Im,alphatest_pars_fragment:Lm,aomap_fragment:Dm,aomap_pars_fragment:Nm,batching_pars_vertex:Um,batching_vertex:Fm,begin_vertex:Bm,beginnormal_vertex:Om,bsdfs:zm,iridescence_fragment:Gm,bumpmap_pars_fragment:km,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:Wm,clipping_planes_vertex:qm,color_fragment:Xm,color_pars_fragment:Ym,color_pars_vertex:Zm,color_vertex:$m,common:Km,defaultnormal_vertex:Jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:jm,emissivemap_fragment:e0,emissivemap_pars_fragment:t0,colorspace_fragment:n0,colorspace_pars_fragment:i0,envmap_fragment:r0,envmap_common_pars_fragment:s0,envmap_pars_fragment:o0,envmap_pars_vertex:a0,envmap_physical_pars_fragment:v0,envmap_vertex:c0,fog_vertex:l0,fog_pars_vertex:u0,fog_fragment:h0,fog_pars_fragment:f0,gradientmap_pars_fragment:d0,lightmap_pars_fragment:p0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:g0,lights_pars_begin:x0,lights_toon_fragment:_0,lights_toon_pars_fragment:y0,lights_phong_fragment:M0,lights_phong_pars_fragment:b0,lights_physical_fragment:S0,lights_physical_pars_fragment:w0,lights_fragment_begin:A0,lights_fragment_maps:T0,lights_fragment_end:E0,lightprobes_pars_fragment:R0,logdepthbuf_fragment:C0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:I0,logdepthbuf_vertex:L0,map_fragment:D0,map_pars_fragment:N0,map_particle_fragment:U0,map_particle_pars_fragment:F0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:O0,morphinstance_vertex:z0,morphcolor_vertex:G0,morphnormal_vertex:k0,morphtarget_pars_vertex:V0,morphtarget_vertex:H0,normal_fragment_begin:W0,normal_fragment_maps:q0,normal_pars_fragment:X0,normal_pars_vertex:Y0,normal_vertex:Z0,normalmap_pars_fragment:$0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:J0,clearcoat_pars_fragment:Q0,iridescence_pars_fragment:j0,opaque_fragment:eg,packing:tg,premultiplied_alpha_fragment:ng,project_vertex:ig,dithering_fragment:rg,dithering_pars_fragment:sg,roughnessmap_fragment:og,roughnessmap_pars_fragment:ag,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:lg,shadowmap_vertex:ug,shadowmask_pars_fragment:hg,skinbase_vertex:fg,skinning_pars_vertex:dg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:xg,tonemapping_fragment:vg,tonemapping_pars_fragment:_g,transmission_fragment:yg,transmission_pars_fragment:Mg,uv_pars_fragment:bg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Ag,background_vert:Tg,background_frag:Eg,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Pg,cube_frag:Ig,depth_vert:Lg,depth_frag:Dg,distance_vert:Ng,distance_frag:Ug,equirect_vert:Fg,equirect_frag:Bg,linedashed_vert:Og,linedashed_frag:zg,meshbasic_vert:Gg,meshbasic_frag:kg,meshlambert_vert:Vg,meshlambert_frag:Hg,meshmatcap_vert:Wg,meshmatcap_frag:qg,meshnormal_vert:Xg,meshnormal_frag:Yg,meshphong_vert:Zg,meshphong_frag:$g,meshphysical_vert:Kg,meshphysical_frag:Jg,meshtoon_vert:Qg,meshtoon_frag:jg,points_vert:e1,points_frag:t1,shadow_vert:n1,shadow_frag:i1,sprite_vert:r1,sprite_frag:s1},uo=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Fs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mt(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:_i});s.uniforms.tEquirect.value=t;let o=new Oe(r,s),c=t.minFilter;return t.minFilter===bi&&(t.minFilter=Wt),new Kr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ec=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Kr(1,10,null),this._boxMesh=new Oe(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rc(i,e,t){return new uo(i,{minFilter:bi,generateMipmaps:e,type:Tn,colorSpace:Rs,depthBuffer:t})}function ns(i,e,t){return new rn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Kt,blending:_i,depthTest:!1,depthWrite:!1})}function Of(i){return ns(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(i){return ns(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var o1=256,Gf=256,a1=512,gu=class{constructor(e){this._cubeMapGenerator=new Ec(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(wc(6/s),16),o1),c=Math.min(2*o,Gf),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Rc(o,!1,!1),n.texture.minFilter=Wt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c1());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Mi||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(wc(r),Gf),a1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function c1(){return ns("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ri={basic:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:dn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:dn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:dn([qe.points,qe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:dn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:dn([qe.common,qe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:dn([qe.sprite,qe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:dn([qe.common,qe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:dn([qe.lights,qe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Ac={r:0,b:0,g:0},l1=new je,od=new at;od.set(-1,0,0,0,1,0,0,0,1);function u1(i,e,t,n,r,s){let o=new Xe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,p=new WeakMap,x=null;function T(F){let I=F.isScene===!0?F.background:null;if(I&&I.isTexture){let m=I.mapping;(m===Mi||m===Hi||m===js||m===eo)&&F.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=v(F):I=e.get(I)}return I}function v(F){let I=F.background,m=p.get(F);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},p.set(F,m));let M=F.backgroundBlurriness;if(m.texture!==I||m.version!==I.pmremVersion||m.blurriness!==M){let C=I.image;if(!(C&&(I.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;x===null&&(x=new gu(i)),m.renderTarget=x.fromTexture(I,M,m.renderTarget),m.texture!==I&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),I.addEventListener("dispose",m.onTextureDispose),m.texture=I),m.version=I.pmremVersion,m.blurriness=M}return m.renderTarget.texture}function d(F){let I=!1,m=T(F);m===null?P(o,c):m&&m.isColor&&(P(m,1),I=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(F,I){let m=T(I);m&&m.isCubeTexture?(l===void 0&&(l=new Oe(new Mt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:lr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(l1.makeRotationFromEuler(I.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(od),l.material.toneMapped=xt.getTransfer(m.colorSpace)!==Rt,(u!==m||f!==m.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),l.layers.enableAll(),F.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new Oe(new vt(2,2),new rn({name:"BackgroundMaterial",uniforms:lr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,a.material.toneMapped=xt.getTransfer(m.colorSpace)!==Rt,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||f!==m.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=m,f=m.version,h=i.toneMapping),a.layers.enableAll(),F.unshift(a,a.geometry,a.material,0,0,null))}function P(F,I){F.getRGB(Ac,uu(i)),t.buffers.color.setClear(Ac.r,Ac.g,Ac.b,I,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(F,I=1){o.set(F),c=I,P(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(F){c=F,P(o,c)},render:d,addToRenderList:b,dispose:g}}function h1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(z,Z,Q,se,y){let D=!1,G=f(z,se,Q,Z);s!==G&&(s=G,l(s.object)),D=p(z,se,Q,y),D&&x(z,se,Q,y),y!==null&&e.update(y,i.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,g(z,Z,Q,se),y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(y).buffer))}function a(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function f(z,Z,Q,se){let y=se.wireframe===!0,D=n[Z.id];D===void 0&&(D={},n[Z.id]=D);let G=z.isInstancedMesh===!0?z.id:0,U=D[G];U===void 0&&(U={},D[G]=U);let V=U[Q.id];V===void 0&&(V={},U[Q.id]=V);let $=V[y];return $===void 0&&($=h(a()),V[y]=$),$}function h(z){let Z=[],Q=[],se=[];for(let y=0;y<t;y++)Z[y]=0,Q[y]=0,se[y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:Q,attributeDivisors:se,object:z,attributes:{},index:null}}function p(z,Z,Q,se){let y=s.attributes,D=Z.attributes,G=0,U=Q.getAttributes();for(let V in U)if(U[V].location>=0){let X=y[V],Y=D[V];if(Y===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(Y=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(Y=z.instanceColor)),X===void 0||X.attribute!==Y||Y&&X.data!==Y.data)return!0;G++}return s.attributesNum!==G||s.index!==se}function x(z,Z,Q,se){let y={},D=Z.attributes,G=0,U=Q.getAttributes();for(let V in U)if(U[V].location>=0){let X=D[V];X===void 0&&(V==="instanceMatrix"&&z.instanceMatrix&&(X=z.instanceMatrix),V==="instanceColor"&&z.instanceColor&&(X=z.instanceColor));let Y={};Y.attribute=X,X&&X.data&&(Y.data=X.data),y[V]=Y,G++}s.attributes=y,s.attributesNum=G,s.index=se}function T(){let z=s.newAttributes;for(let Z=0,Q=z.length;Z<Q;Z++)z[Z]=0}function v(z){d(z,0)}function d(z,Z){let Q=s.newAttributes,se=s.enabledAttributes,y=s.attributeDivisors;Q[z]=1,se[z]===0&&(i.enableVertexAttribArray(z),se[z]=1),y[z]!==Z&&(i.vertexAttribDivisor(z,Z),y[z]=Z)}function b(){let z=s.newAttributes,Z=s.enabledAttributes;for(let Q=0,se=Z.length;Q<se;Q++)Z[Q]!==z[Q]&&(i.disableVertexAttribArray(Q),Z[Q]=0)}function P(z,Z,Q,se,y,D,G){G===!0?i.vertexAttribIPointer(z,Z,Q,y,D):i.vertexAttribPointer(z,Z,Q,se,y,D)}function g(z,Z,Q,se){T();let y=se.attributes,D=Q.getAttributes(),G=Z.defaultAttributeValues;for(let U in D){let V=D[U];if(V.location>=0){let $=y[U];if($===void 0&&(U==="instanceMatrix"&&z.instanceMatrix&&($=z.instanceMatrix),U==="instanceColor"&&z.instanceColor&&($=z.instanceColor)),$!==void 0){let X=$.normalized,Y=$.itemSize,re=e.get($);if(re===void 0)continue;let B=re.buffer,K=re.type,te=re.bytesPerElement,le=K===i.INT||K===i.UNSIGNED_INT||$.gpuType===Va;if($.isInterleavedBufferAttribute){let k=$.data,A=k.isInterleavedBuffer===!0?k.stride:k.itemSize,H=$.offset;if(k.isInstancedInterleavedBuffer||k.isInstancedBufferAttribute){for(let N=0;N<V.locationSize;N++)d(V.location+N,k.meshPerAttribute);z.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let N=0;N<V.locationSize;N++)v(V.location+N);i.bindBuffer(i.ARRAY_BUFFER,B);for(let N=0;N<V.locationSize;N++)P(V.location+N,Y/V.locationSize,K,X,A*te,(H+Y/V.locationSize*N)*te,le)}else{if($.isInstancedBufferAttribute){for(let k=0;k<V.locationSize;k++)d(V.location+k,$.meshPerAttribute);z.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let k=0;k<V.locationSize;k++)v(V.location+k);i.bindBuffer(i.ARRAY_BUFFER,B);for(let k=0;k<V.locationSize;k++)P(V.location+k,Y/V.locationSize,K,X,Y*te,Y/V.locationSize*k*te,le)}}else if(G!==void 0){let X=G[U];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(V.location,X);break;case 3:i.vertexAttrib3fv(V.location,X);break;case 4:i.vertexAttrib4fv(V.location,X);break;default:i.vertexAttrib1fv(V.location,X)}}}}b()}function F(){C();for(let z in n){let Z=n[z];for(let Q in Z){let se=Z[Q];for(let y in se){let D=se[y];for(let G in D)u(D[G].object),delete D[G];delete se[y]}}delete n[z]}}function I(z){if(n[z.id]===void 0)return;let Z=n[z.id];for(let Q in Z){let se=Z[Q];for(let y in se){let D=se[y];for(let G in D)u(D[G].object),delete D[G];delete se[y]}}delete n[z.id]}function m(z){for(let Z in n){let Q=n[Z];for(let se in Q){let y=Q[se];if(y[z.id]===void 0)continue;let D=y[z.id];for(let G in D)u(D[G].object),delete D[G];delete y[z.id]}}}function M(z){for(let Z in n){let Q=n[Z],se=z.isInstancedMesh===!0?z.id:0,y=Q[se];if(y!==void 0){for(let D in y){let G=y[D];for(let U in G)u(G[U].object),delete G[U];delete y[D]}delete Q[se],Object.keys(Q).length===0&&delete n[Z]}}}function C(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:C,resetDefaultState:E,dispose:F,releaseStatesOfGeometry:I,releaseStatesOfObject:M,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:v,disableUnusedAttributes:b}}function f1(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function d1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==yn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let M=m===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==sn&&m!==fn&&!M&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(nt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:g,maxSamples:F,samples:I}}function p1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new kn,c=new at,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,T=f.clipIntersection,v=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||s&&!v)s?u(null):l();else{let b=s?0:n,P=b*4,g=d.clippingState||null;a.value=g,g=u(x,h,P,p);for(let F=0;F!==P;++F)g[F]=t[F];d.clippingState=g,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,x){let T=f!==null?f.length:0,v=null;if(T!==0){if(v=a.value,x!==!0||v===null){let d=p+T*4,b=h.matrixWorldInverse;c.getNormalMatrix(b),(v===null||v.length<d)&&(v=new Float32Array(d));for(let P=0,g=p;P!==T;++P,g+=4)o.copy(f[P]).applyMatrix4(b,c),o.normal.toArray(v,g),v[g+3]=o.constant}a.value=v,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}var kf=256,m1=3,g1=20,ad=256,cd=16,x1=3,v1=new oe,_1=new Xe,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ec(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=v1}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,p=a.autoClearDepth,x=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(_1));let v=new Kr(n,r,u);return v.position.copy(c),v.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=p,a.autoClearStencil=x,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,wc(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Hi?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Rc(e,!1,!1),n=Math.log2(e)-m1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y1(),this._integrationMaterial=M1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/cd);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-x1)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(ad*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=b1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function y1(){return ns("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function M1(){return ns("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cd}},`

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
	`)}function b1(){return ns("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g1}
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
	`)}function S1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===js||p===eo)if(e.has(h)){let x=e.get(h).texture;return c(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let T=new uo(x.height);return T.fromEquirectangularTexture(i,h),e.set(h,T),h.addEventListener("dispose",l),c(T.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,x=p===js||p===eo,T=p===Mi||p===Hi;if(x||T){let v=t.get(h),d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new ur(i)),v=x?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let b=h.image;return x&&b&&b.height>0||T&&b&&a(b)?(n===null&&(n=new ur(i)),v=x?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function c(h,p){return p===js?h.mapping=Mi:p===eo&&(h.mapping=Hi),h}function a(h){let p=0,x=6;for(let T=0;T<x;T++)h[T]!==void 0&&p++;return p===x}function l(h){let p=h.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function w1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Jn("WebGLRenderer: "+n+" extension not supported."),r}}}function A1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function c(x){a(x.target)}function a(x){x.index!==null&&e.remove(x.index);for(let v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",c),delete r[x.id],o.unregister(x);let T=s.get(x);T&&(e.remove(T),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,T){return r[T.id]!==void 0||(T.addEventListener("dispose",c),r[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function u(x){let T=x.attributes;for(let v in T)e.update(T[v],i.ARRAY_BUFFER)}function f(x){let T=x.index,v=x.attributes.position,d=0;if(v===void 0)return;let b=T!==null?T.count:v.count-1,P=v.count>=65535?kr:Gr,g=new P(Math.ceil(b/3)*6,1),F=g.array;if(T!==null){let m=T.array;d=T.version;for(let M=0,C=0;M<b;M+=3){let E=m[M+0],z=m[M+1],Z=m[M+2];F[C++]=E,F[C++]=z,F[C++]=z,F[C++]=Z,F[C++]=Z,F[C++]=E}}else{d=v.version;for(let m=0,M=0;m<b;m+=3){let C=m+0,E=m+1,z=m+2;F[M++]=C,F[M++]=E,F[M++]=E,F[M++]=z,F[M++]=z,F[M++]=C}}g.version=d;let I=s.get(x);I&&e.remove(I),s.set(x,g)}function h(x){let T=s.get(x);if(T){let v=x.index;v!==null&&T.version<v.version&&f(x)}else f(x);return s.get(x)}function p(){for(let x in r){let T=r[x].deref();T!==void 0&&a(T)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function T1(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,p);let T=0;for(let v=0;v<p;v++)T+=h[v];t.update(T,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function E1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function R1(i,e,t){let n=new WeakMap,r=new yt;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let C=function(){m.dispose(),n.delete(c),c.removeEventListener("dispose",C)};h!==void 0&&h.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],d=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],P=0;p===!0&&(P=1),x===!0&&(P=2),T===!0&&(P=3);let g=c.attributes.position.count*P,F=1;g>e.maxTextureSize&&(F=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let I=new Float32Array(g*F*4*f),m=new nr(I,g,F,f);m.type=fn,m.needsUpdate=!0;let M=P*4;for(let E=0;E<f;E++){let z=v[E],Z=d[E],Q=b[E],se=g*F*4*E;for(let y=0;y<z.count;y++){let D=y*M;p===!0&&(r.fromBufferAttribute(z,y),I[se+D+0]=r.x,I[se+D+1]=r.y,I[se+D+2]=r.z,I[se+D+3]=0),x===!0&&(r.fromBufferAttribute(Z,y),I[se+D+4]=r.x,I[se+D+5]=r.y,I[se+D+6]=r.z,I[se+D+7]=0),T===!0&&(r.fromBufferAttribute(Q,y),I[se+D+8]=r.x,I[se+D+9]=r.y,I[se+D+10]=r.z,I[se+D+11]=Q.itemSize===4?r.w:1)}}h={count:f,texture:m,size:new Pe(g,F)},n.set(c,h),c.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let T=0;T<l.length;T++)p+=l[T];let x=c.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function C1(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var P1={[Hl]:"LINEAR_TONE_MAPPING",[Wl]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Qs]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function I1(i,e,t,n,r,s){let o=new xn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new st;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let f=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(u,f),p=new rr(-1,1,1,-1,0,1),x=null,T=null,v=!1,d,b=null,P=[],g=!1,F=performance.now();this.setSize=function(I,m){o.setSize(I,m),c!==null&&c.setSize(I,m),a!==null&&a.setSize(I,m);for(let M=0;M<P.length;M++){let C=P[M];C.setSize&&C.setSize(I,m)}},this.setEffects=function(I){P=I,g=P.length>0&&P[0].isRenderPass===!0;let m=o.width,M=o.height;P.length>0&&c===null&&(c=new xn(m,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),a=new xn(m,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=r===!0&&P.some(E=>E.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&l===null&&(l=new xi(m,M),s===!0&&(l.format=ni,l.type=ar)),o.dispose(),o.depthTexture=C?l:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let E=0;E<P.length;E++){let z=P[E];z.setSize&&z.setSize(m,M),C&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(I,m){if(v||I.toneMapping===ti&&P.length===0)return!1;if(b=m,m!==null){let M=m.width,C=m.height;(o.width!==M||o.height!==C)&&this.setSize(M,C)}return g===!1&&I.setRenderTarget(o),d=I.toneMapping,I.toneMapping=ti,!0},this.hasRenderPass=function(){return g},this.end=function(I){I.toneMapping=d,v=!0;let m=performance.now(),M=(m-F)/1e3;F=m;let C=o,E=c;for(let z=0;z<P.length;z++){let Z=P[z];Z.enabled!==!1&&(Z.render(I,E,C,M),Z.needsSwap!==!1&&(C=E,E=E===c?a:c))}if(x!==I.outputColorSpace||T!==I.toneMapping){x=I.outputColorSpace,T=I.toneMapping,f.defines={},xt.getTransfer(x)===Rt&&(f.defines.SRGB_TRANSFER="");let z=P1[T];z&&(f.defines[z]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=C.texture,I.setRenderTarget(b),I.render(h,p),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var ld=new hn,ud=new xi(1,1),hd=new Bs(1),fd=new nr,dd=new Or,pd=new Fs,Vf=[],Hf=[],Wf=new Float32Array(16),qf=new Float32Array(9),Xf=new Float32Array(4);function is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Vf[r];if(s===void 0&&(s=new Float32Array(r),Vf[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Pc(i,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function U1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Xf.set(n),i.uniformMatrix2fv(this.addr,!1,Xf),en(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;qf.set(n),i.uniformMatrix3fv(this.addr,!1,qf),en(t,n)}}function O1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),en(t,n)}}function z1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function H1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function X1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Ic(i){return i.version===0&&(i.compareFunction=su,i.needsUpdate=!0),i}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Ic(ud):s=ld,t.setTexture2D(e||s,r)}function Z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||dd,r)}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Ic(hd):s=pd,t.setTextureCube(e||s,r)}function K1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||fd,r)}function J1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return B1;case 35676:return O1;case 5124:case 35670:return z1;case 35667:case 35671:return G1;case 35668:case 35672:return k1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return W1;case 36295:return q1;case 36296:return X1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return K1}}function Q1(i,e){i.uniform1fv(this.addr,e)}function j1(i,e){let t=is(e,this.size,2);i.uniform2fv(this.addr,t)}function ex(i,e){let t=is(e,this.size,3);i.uniform3fv(this.addr,t)}function tx(i,e){let t=is(e,this.size,4);i.uniform4fv(this.addr,t)}function nx(i,e){let t=is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ix(i,e){let t=is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){let t=is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sx(i,e){i.uniform1iv(this.addr,e)}function ox(i,e){i.uniform2iv(this.addr,e)}function ax(i,e){i.uniform3iv(this.addr,e)}function cx(i,e){i.uniform4iv(this.addr,e)}function lx(i,e){i.uniform1uiv(this.addr,e)}function ux(i,e){i.uniform2uiv(this.addr,e)}function hx(i,e){i.uniform3uiv(this.addr,e)}function fx(i,e){i.uniform4uiv(this.addr,e)}function dx(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ic(ud):o=ld;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function px(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||dd,s[o])}function mx(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ic(hd):o=pd;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function gx(i,e,t){let n=this.cache,r=e.length,s=Pc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||fd,s[o])}function xx(i){switch(i){case 5126:return Q1;case 35664:return j1;case 35665:return ex;case 35666:return tx;case 35674:return nx;case 35675:return ix;case 35676:return rx;case 5124:case 35670:return sx;case 35667:case 35671:return ox;case 35668:case 35672:return ax;case 35669:case 35673:return cx;case 5125:return lx;case 36294:return ux;case 36295:return hx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return px;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}var xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J1(t.type)}},vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xx(t.type)}},_u=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},pu=/(\w+)(\])?(\[|\.)?/g;function Yf(i,e){i.seq.push(e),i.map[e.id]=e}function vx(i,e,t){let n=i.name,r=n.length;for(pu.lastIndex=0;;){let s=pu.exec(n),o=pu.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Yf(t,l===void 0?new xu(c,i,e):new vu(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new _u(c),Yf(t,f)),t=f}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);vx(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _x=37297,yx=0;function Mx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var $f=new at;function bx(i){xt._getMatrix($f,xt.workingColorSpace,i);let e=`mat3( ${$f.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Cs:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Mx(i.getShaderSource(e),c)}else return s}function Sx(i,e){let t=bx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var wx={[Hl]:"Linear",[Wl]:"Reinhard",[ql]:"Cineon",[Xl]:"ACESFilmic",[Qs]:"AgX",[Zl]:"Neutral",[Yl]:"Custom"};function Ax(i,e){let t=wx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Tc=new oe;function Tx(){xt.getLuminanceCoefficients(Tc);let i=Tc.x.toFixed(4),e=Tc.y.toFixed(4),t=Tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function Rx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Cx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function lo(i){return i!==""}function Jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Px=/^[ \t]*#include +<([\w\d./]+)>/gm;function yu(i){return i.replace(Px,Ix)}function Ix(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return yu(t)}var Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(i){return i.replace(Lx,Dx)}function Dx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Nx={[sr]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function Ux(i){return Nx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Fx={[Hi]:"ENVMAP_MODE_REFRACTION"};function Bx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Fx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ox={[Ga]:"ENVMAP_BLENDING_MULTIPLY",[df]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function zx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ox[i.combine]||"ENVMAP_BLENDING_NONE"}function Gx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=Ux(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Bx(t),f=zx(t),h=Ex(t),p=Rx(s),x=r.createProgram(),T,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(lo).join(`
`),v.length>0&&(v+=`
`)):(T=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),v=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?lt.tonemapping_pars_fragment:"",t.toneMapping!==ti?Ax("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Sx("linearToOutputTexel",t.outputColorSpace),Tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(lo).join(`
`)),o=yu(o),o=Jf(o,t),o=Qf(o,t),c=yu(c),c=Jf(c,t),c=Qf(c,t),o=jf(o),c=jf(c),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",t.glslVersion===ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=d+T+o,P=d+v+c,g=Zf(r,r.VERTEX_SHADER,b),F=Zf(r,r.FRAGMENT_SHADER,P);r.attachShader(x,g),r.attachShader(x,F),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(E){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(x)||"",Z=r.getShaderInfoLog(g)||"",Q=r.getShaderInfoLog(F)||"",se=z.trim(),y=Z.trim(),D=Q.trim(),G=!0,U=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,g,F);else{let V=Kf(r,g,"vertex"),$=Kf(r,F,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+se+`
`+V+`
`+$)}else se!==""?nt("WebGLProgram: Program Info Log:",se):(y===""||D==="")&&(U=!1);U&&(E.diagnostics={runnable:G,programLog:se,vertexShader:{log:y,prefix:T},fragmentShader:{log:D,prefix:v}})}r.deleteShader(g),r.deleteShader(F),m=new ts(r,x),M=Cx(r,x)}let m;this.getUniforms=function(){return m===void 0&&I(this),m};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(x,_x)),C},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=g,this.fragmentShader=F,this}var kx=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bu(e),t.set(e,n)),n}},bu=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Vx(i){return i===Wi||i===so||i===oo}function Hx(i,e,t,n,r,s){let o=new Ps,c=new Mu,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(m){return a.add(m),m===0?"uv":`uv${m}`}function x(m,M,C,E,z,Z){let Q=E.fog,se=z.geometry,y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,D=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,G=e.get(m.envMap||y,D),U=h[m.type],V=n.precision;m.precision!==null&&(V=n.getMaxPrecision(m.precision),V!==m.precision&&nt("WebGLProgram.getParameters:",m.precision,"not supported, using",V,"instead."));let $=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,X=$!==void 0?$.length:0,Y=0;se.morphAttributes.position!==void 0&&(Y=1),se.morphAttributes.normal!==void 0&&(Y=2),se.morphAttributes.color!==void 0&&(Y=3);let re,B,K,te;if(U){let Be=ri[U];re=Be.vertexShader,B=Be.fragmentShader}else{re=m.vertexShader,B=m.fragmentShader;let Be=c.getVertexShaderStage(m),it=c.getFragmentShaderStage(m);c.update(m,Be,it),K=Be.id,te=it.id}let le=i.getRenderTarget(),k=i.state.buffers.depth.getReversed(),A=z.isInstancedMesh===!0,H=z.isBatchedMesh===!0,N=!!m.map,W=!!m.matcap,ce=!!G,J=ce&&G.isPMREMTexture===!0,ie=!!m.aoMap,ee=!!m.lightMap,j=!!m.bumpMap&&m.wireframe===!1,ue=!!m.normalMap,de=!!m.displacementMap,_=!!m.emissiveMap,O=!!m.metalnessMap,L=!!m.roughnessMap,he=m.anisotropy>0,R=m.clearcoat>0,fe=m.diffuseRoughness>0,ye=m.dispersion>0,Me=m.retroreflectivity>0,xe=m.iridescence>0,De=m.sheen>0,ge=m.transmission>0,Ce=he&&!!m.anisotropyMap,w=R&&!!m.clearcoatMap,S=R&&!!m.clearcoatNormalMap,ne=R&&!!m.clearcoatRoughnessMap,_e=fe&&!!m.diffuseRoughnessMap,pe=xe&&!!m.iridescenceMap,Re=xe&&!!m.iridescenceThicknessMap,we=De&&!!m.sheenColorMap,ve=De&&!!m.sheenRoughnessMap,be=!!m.specularMap,Ne=!!m.specularColorMap,ze=!!m.specularIntensityMap,ae=ge&&!!m.transmissionMap,Te=ge&&!!m.thicknessMap,Ie=!!m.gradientMap,Fe=!!m.alphaMap,Ge=m.alphaTest>0,We=!!m.alphaHash,et=!!m.extensions,Le=ti;m.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ct=J?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,He={shaderID:U,shaderType:m.type,shaderName:m.name,vertexShader:re,fragmentShader:B,defines:m.defines,customVertexShaderID:K,customFragmentShaderID:te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:V,batching:H,batchingColor:H&&z._colorsTexture!==null,instancing:A,instancingColor:A&&z.instanceColor!==null,instancingMorph:A&&z.morphTexture!==null,outputColorSpace:le===null?i.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:N,matcap:W,envMap:ce,envMapMode:ce&&G.mapping,envMapPMREM:J,envMapMaxLod:J?ct.length-1:null,envMapSize:J?ct[0].width:null,aoMap:ie,lightMap:ee,bumpMap:j,normalMap:ue,displacementMap:de,emissiveMap:_,normalMapObjectSpace:ue&&m.normalMapType===vf,normalMapTangentSpace:ue&&m.normalMapType===ao,packedNormalMap:ue&&m.normalMapType===ao&&Vx(m.normalMap.format),metalnessMap:O,roughnessMap:L,anisotropy:he,anisotropyMap:Ce,clearcoat:R,clearcoatMap:w,clearcoatNormalMap:S,clearcoatRoughnessMap:ne,diffuseRoughness:fe,diffuseRoughnessMap:_e,dispersion:ye,retroreflection:Me,iridescence:xe,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:De,sheenColorMap:we,sheenRoughnessMap:ve,specularMap:be,specularColorMap:Ne,specularIntensityMap:ze,transmission:ge,transmissionMap:ae,thicknessMap:Te,gradientMap:Ie,opaque:m.transparent===!1&&m.blending===Qr&&m.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ge,alphaHash:We,combine:m.combine,mapUv:N&&p(m.map.channel),aoMapUv:ie&&p(m.aoMap.channel),lightMapUv:ee&&p(m.lightMap.channel),bumpMapUv:j&&p(m.bumpMap.channel),normalMapUv:ue&&p(m.normalMap.channel),displacementMapUv:de&&p(m.displacementMap.channel),emissiveMapUv:_&&p(m.emissiveMap.channel),metalnessMapUv:O&&p(m.metalnessMap.channel),roughnessMapUv:L&&p(m.roughnessMap.channel),anisotropyMapUv:Ce&&p(m.anisotropyMap.channel),clearcoatMapUv:w&&p(m.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&p(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&p(m.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&p(m.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&p(m.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(m.sheenColorMap.channel),sheenRoughnessMapUv:ve&&p(m.sheenRoughnessMap.channel),specularMapUv:be&&p(m.specularMap.channel),specularColorMapUv:Ne&&p(m.specularColorMap.channel),specularIntensityMapUv:ze&&p(m.specularIntensityMap.channel),transmissionMapUv:ae&&p(m.transmissionMap.channel),thicknessMapUv:Te&&p(m.thicknessMap.channel),alphaMapUv:Fe&&p(m.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(ue||he),vertexNormals:!!se.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!se.attributes.uv&&(N||Fe),fog:!!Q,useFog:m.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||se.attributes.normal===void 0&&ue===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:k,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:se.attributes.position!==void 0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Y,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:N&&m.map.isVideoTexture===!0&&xt.getTransfer(m.map.colorSpace)===Rt,decodeVideoTextureEmissive:_&&m.emissiveMap.isVideoTexture===!0&&xt.getTransfer(m.emissiveMap.colorSpace)===Rt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xt,flipSided:m.side===Kt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||H)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return He.vertexUv1s=a.has(1),He.vertexUv2s=a.has(2),He.vertexUv3s=a.has(3),a.clear(),He}function T(m){let M=[];if(m.shaderID?M.push(m.shaderID):(M.push(m.customVertexShaderID),M.push(m.customFragmentShaderID)),m.defines!==void 0)for(let C in m.defines)M.push(C),M.push(m.defines[C]);return m.isRawShaderMaterial===!1&&(v(M,m),d(M,m)),M.push(m.customProgramCacheKey),M.join()}function v(m,M){m.push(M.precision),m.push(M.outputColorSpace),m.push(M.envMapMode),m.push(M.envMapPMREM),m.push(M.envMapMaxLod),m.push(M.envMapSize),m.push(M.mapUv),m.push(M.alphaMapUv),m.push(M.lightMapUv),m.push(M.aoMapUv),m.push(M.bumpMapUv),m.push(M.normalMapUv),m.push(M.displacementMapUv),m.push(M.emissiveMapUv),m.push(M.metalnessMapUv),m.push(M.roughnessMapUv),m.push(M.anisotropyMapUv),m.push(M.clearcoatMapUv),m.push(M.clearcoatNormalMapUv),m.push(M.clearcoatRoughnessMapUv),m.push(M.diffuseRoughnessMapUv),m.push(M.iridescenceMapUv),m.push(M.iridescenceThicknessMapUv),m.push(M.sheenColorMapUv),m.push(M.sheenRoughnessMapUv),m.push(M.specularMapUv),m.push(M.specularColorMapUv),m.push(M.specularIntensityMapUv),m.push(M.transmissionMapUv),m.push(M.thicknessMapUv),m.push(M.combine),m.push(M.fogExp2),m.push(M.sizeAttenuation),m.push(M.morphTargetsCount),m.push(M.numSunLights),m.push(M.numDirLights),m.push(M.numPointLights),m.push(M.numSpotLights),m.push(M.numSpotLightMaps),m.push(M.numHemiLights),m.push(M.numRectAreaLights),m.push(M.numSunLightShadows),m.push(M.numDirLightShadows),m.push(M.numPointLightShadows),m.push(M.numSpotLightShadows),m.push(M.numSpotLightShadowsWithMaps),m.push(M.numLightProbeGrids),m.push(M.shadowMapType),m.push(M.toneMapping),m.push(M.numClippingPlanes),m.push(M.numClipIntersection),m.push(M.depthPacking)}function d(m,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function b(m){let M=h[m.type],C;if(M){let E=ri[M];C=Uf.clone(E.uniforms)}else C=m.uniforms;return C}function P(m,M){let C=u.get(M);return C!==void 0?++C.usedTimes:(C=new Gx(i,M,m,r),l.push(C),u.set(M,C)),C}function g(m){if(--m.usedTimes===0){let M=l.indexOf(m);l[M]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function F(m){c.remove(m)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:b,acquireProgram:P,releaseProgram:g,releaseShaderCache:F,programs:l,dispose:I}}function Wx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function c(h,p,x,T,v,d){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:p,material:x,materialVariant:o(h),groupOrder:T,renderOrder:h.renderOrder,z:v,group:d},i[e]=b):(b.id=h.id,b.object=h,b.geometry=p,b.material=x,b.materialVariant=o(h),b.groupOrder=T,b.renderOrder=h.renderOrder,b.z=v,b.group=d),e++,b}function a(h,p,x,T,v,d,b){b.reversedDepth===!0&&(v=-v);let P=c(h,p,x,T,v,d);x.transmission>0?n.push(P):x.transparent===!0?r.push(P):t.push(P)}function l(h,p,x,T,v,d){let b=c(h,p,x,T,v,d);x.transmission>0?n.unshift(b):x.transparent===!0?r.unshift(b):t.unshift(b)}function u(h,p){t.length>1&&t.sort(h||qx),n.length>1&&n.sort(p||td),r.length>1&&r.sort(p||td)}function f(){for(let h=e,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function Xx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new nd,i.set(n,[o])):r>=s.length?(o=new nd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new Xe};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function Zx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var $x=0;function Kx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jx(i){let e=new Yx,t=Zx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new oe,s=new je,o=new je;function c(l){let u=0,f=0,h=0,p=0,x=0,T=0,v=0,d=0,b=0,P=0,g=0,F=0,I=0,m=0,M=0,C=0;l.sort(Kx);for(let z=0,Z=l.length;z<Z;z++){let Q=l[z],se=Q.color,y=Q.intensity,D=Q.distance,G=null;if(Q.shadow&&Q.shadow.map&&(Q.shadow.map.texture.format===Wi?G=Q.shadow.map.texture:G=Q.shadow.map.depthTexture||Q.shadow.map.texture),Q.isAmbientLight)u+=se.r*y,f+=se.g*y,h+=se.b*y;else if(Q.isSunLight){let U=e.get(Q);if(U.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let V=Q.shadow,$=t.get(Q);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[x]=$,n.sunShadowMap[x]=G;let X=V.getViewportCount();for(let Y=0;Y<X;Y++)n.sunShadowMatrix[T+Y]=V.getMatrix(Y),n.sunShadowCascade[T+Y]=V._cascadeData[Y];T+=X,x++}n.sun[p]=U,p++}else if(Q.isDirectionalLight){let U=e.get(Q);if(U.color.copy(Q.color).multiplyScalar(Q.intensity),Q.castShadow){let V=Q.shadow,$=t.get(Q);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.directionalShadow[v]=$,n.directionalShadowMap[v]=G,n.directionalShadowMatrix[v]=Q.shadow.matrix,F++}n.directional[v]=U,v++}else if(Q.isSpotLight){let U=e.get(Q);U.position.setFromMatrixPosition(Q.matrixWorld),U.color.copy(se).multiplyScalar(y),U.distance=D,U.coneCos=Math.cos(Q.angle),U.penumbraCos=Math.cos(Q.angle*(1-Q.penumbra)),U.decay=Q.decay,n.spot[b]=U;let V=Q.shadow;if(Q.map&&(n.spotLightMap[M]=Q.map,M++,V.updateMatrices(Q),Q.castShadow&&C++),n.spotLightMatrix[b]=V.matrix,Q.castShadow){let $=t.get(Q);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,n.spotShadow[b]=$,n.spotShadowMap[b]=G,m++}b++}else if(Q.isRectAreaLight){let U=e.get(Q);U.color.copy(se).multiplyScalar(y),U.halfWidth.set(Q.width*.5,0,0),U.halfHeight.set(0,Q.height*.5,0),n.rectArea[P]=U,P++}else if(Q.isPointLight){let U=e.get(Q);if(U.color.copy(Q.color).multiplyScalar(Q.intensity),U.distance=Q.distance,U.decay=Q.decay,Q.castShadow){let V=Q.shadow,$=t.get(Q);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,n.pointShadow[d]=$,n.pointShadowMap[d]=G,n.pointShadowMatrix[d]=Q.shadow.matrix,I++}n.point[d]=U,d++}else if(Q.isHemisphereLight){let U=e.get(Q);U.skyColor.copy(Q.color).multiplyScalar(y),U.groundColor.copy(Q.groundColor).multiplyScalar(y),n.hemi[g]=U,g++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let E=n.hash;(E.sunLength!==p||E.directionalLength!==v||E.pointLength!==d||E.spotLength!==b||E.rectAreaLength!==P||E.hemiLength!==g||E.numSunShadows!==x||E.numDirectionalShadows!==F||E.numPointShadows!==I||E.numSpotShadows!==m||E.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=v,n.spot.length=b,n.rectArea.length=P,n.point.length=d,n.hemi.length=g,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=F,n.directionalShadowMap.length=F,n.directionalShadowMatrix.length=F,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+M-C,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=C,E.sunLength=p,E.directionalLength=v,E.pointLength=d,E.spotLength=b,E.rectAreaLength=P,E.hemiLength=g,E.numSunShadows=x,E.numDirectionalShadows=F,E.numPointShadows=I,E.numSpotShadows=m,E.numSpotMaps=M,n.version=$x++)}function a(l,u){let f=0,h=0,p=0,x=0,T=0,v=0,d=u.matrixWorldInverse;for(let b=0,P=l.length;b<P;b++){let g=l[b];if(g.isSunLight){let F=n.sun[f];F.direction.setFromMatrixPosition(g.matrixWorld),F.direction.transformDirection(d),f++}else if(g.isDirectionalLight){let F=n.directional[h];F.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(d),h++}else if(g.isSpotLight){let F=n.spot[x];F.position.setFromMatrixPosition(g.matrixWorld),F.position.applyMatrix4(d),F.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(d),x++}else if(g.isRectAreaLight){let F=n.rectArea[T];F.position.setFromMatrixPosition(g.matrixWorld),F.position.applyMatrix4(d),o.identity(),s.copy(g.matrixWorld),s.premultiply(d),o.extractRotation(s),F.halfWidth.set(g.width*.5,0,0),F.halfHeight.set(0,g.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),T++}else if(g.isPointLight){let F=n.point[p];F.position.setFromMatrixPosition(g.matrixWorld),F.position.applyMatrix4(d),p++}else if(g.isHemisphereLight){let F=n.hemi[v];F.direction.setFromMatrixPosition(g.matrixWorld),F.direction.transformDirection(d),v++}}}return{setup:c,setupView:a,state:n}}function id(i){let e=new Jx(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function Qx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new id(i),e.set(r,[c])):s>=o.length?(c=new id(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ev=`uniform sampler2D shadow_pass;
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
}`,tv=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],nv=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],rd=new je,co=new oe,mu=new oe;function iv(i,e,t){let n=new Fi,r=new Pe,s=new Pe,o=new yt,c=new Aa,a=new Ta,l={},u=t.maxTextureSize,f={[Vi]:Kt,[Kt]:Vi,[Xt]:Xt},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:jx,fragmentShader:ev}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new st;x.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Oe(x,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let d=this.type;this.render=function(I,m,M){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;this.type===Yh&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(_i),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let Q=d!==this.type;Q&&m.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(y=>y.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,y=I.length;se<y;se++){let D=I[se],G=D.shadow;if(G===void 0){nt("WebGLShadowMap:",D,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);let U=G.getFrameExtents();r.multiply(U),s.copy(G.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/U.x),r.x=s.x*U.x,G.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/U.y),r.y=s.y*U.y,G.mapSize.y=s.y));let V=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=V,G.map===null||Q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Jr){if(D.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new xn(r.x,r.y,{format:Wi,type:Tn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),G.map.texture.name=D.name+".shadowMap",G.map.depthTexture=new xi(r.x,r.y,fn),G.map.depthTexture.name=D.name+".shadowMapDepth",G.map.depthTexture.format=Qn,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt}else D.isPointLight?(G.map=new uo(r.x),G.map.depthTexture=new Bs(r.x,Xn)):(G.map=new xn(r.x,r.y),G.map.depthTexture=new xi(r.x,r.y,Xn)),G.map.depthTexture.name=D.name+".shadowMap",G.map.depthTexture.format=Qn,this.type===sr?(G.map.depthTexture.compareFunction=V?ru:iu,G.map.depthTexture.minFilter=Wt,G.map.depthTexture.magFilter=Wt):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=kt,G.map.depthTexture.magFilter=kt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==r.x||G.map.height!==r.y)&&G.map.setSize(r.x,r.y);let $=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();D.isPointLight!==!0&&G.updateMatrices(D,M);let X=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:M.layers;for(let Y=0;Y<$;Y++){let re=G.getCamera(Y);if(D.isPointLight){let B=G.camera,K=G.matrix,te=D.distance||B.far;te!==B.far&&(B.far=te,B.updateProjectionMatrix()),co.setFromMatrixPosition(D.matrixWorld),B.position.copy(co),mu.copy(B.position),mu.add(tv[Y]),B.up.copy(nv[Y]),B.lookAt(mu),B.updateMatrixWorld(),K.makeTranslation(-co.x,-co.y,-co.z),rd.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),G._frustum.setFromProjectionMatrix(rd,B.coordinateSystem,B.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(G.map),i.clear());let B=G.getViewport(Y);o.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),Z.viewport(o)}n=G.getFrustum(Y),g(m,M,re,D,X,this.type)}G.isPointLightShadow!==!0&&this.type===Jr&&b(G,M),G.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(C,E,z)};function b(I,m){let M=e.update(T);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null?I.mapPass=new xn(r.x,r.y,{format:Wi,type:Tn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(m,null,M,h,T,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value.set(I.map.width,I.map.height),p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(m,null,M,p,T,null)}function P(I,m,M,C){let E=null,z=M.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(z!==void 0)E=z;else if(E=M.isPointLight===!0?a:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let Z=E.uuid,Q=m.uuid,se=l[Z];se===void 0&&(se={},l[Z]=se);let y=se[Q];y===void 0&&(y=E.clone(),se[Q]=y,m.addEventListener("dispose",F)),E=y}if(E.visible=m.visible,E.wireframe=m.wireframe,C===Jr?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:f[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Z=i.properties.get(E);Z.light=M}return E}function g(I,m,M,C,E,z){if(I.visible===!1)return;if(I.layers.test(E)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&z===Jr)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,I.matrixWorld);let se=e.update(I),y=I.material;if(Array.isArray(y)){let D=se.groups;for(let G=0,U=D.length;G<U;G++){let V=D[G],$=y[V.materialIndex];if($&&$.visible){let X=P(I,$,C,z);I.onBeforeShadow(i,I,m,M,se,X,V),i.renderBufferDirect(M,null,se,X,I,V),I.onAfterShadow(i,I,m,M,se,X,V)}}}else if(y.visible){let D=P(I,y,C,z);I.onBeforeShadow(i,I,m,M,se,D,null),i.renderBufferDirect(M,null,se,D,I,null),I.onAfterShadow(i,I,m,M,se,D,null)}}let Q=I.children;for(let se=0,y=Q.length;se<y;se++)g(Q[se],m,M,C,E,z)}function F(I){I.target.removeEventListener("dispose",F);for(let M in l){let C=l[M],E=I.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function rv(i,e){function t(){let ae=!1,Te=new yt,Ie=null,Fe=new yt(0,0,0,0);return{setMask:function(Ge){Ie!==Ge&&!ae&&(i.colorMask(Ge,Ge,Ge,Ge),Ie=Ge)},setLocked:function(Ge){ae=Ge},setClear:function(Ge,We,et,Le,ct){ct===!0&&(Ge*=Le,We*=Le,et*=Le),Te.set(Ge,We,et,Le),Fe.equals(Te)===!1&&(i.clearColor(Ge,We,et,Le),Fe.copy(Te))},reset:function(){ae=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let ae=!1,Te=!1,Ie=null,Fe=null,Ge=null;return{setReversed:function(We){if(Te!==We){let et=e.get("EXT_clip_control");We?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Te=We;let Le=Ge;Ge=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(We){We?k(i.DEPTH_TEST):A(i.DEPTH_TEST)},setMask:function(We){Ie!==We&&!ae&&(i.depthMask(We),Ie=We)},setFunc:function(We){if(Te&&(We=Cf[We]),Fe!==We){switch(We){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case Dr:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ua:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=We}},setLocked:function(We){ae=We},setClear:function(We){Ge!==We&&(Ge=We,Te&&(We=1-We),i.clearDepth(We))},reset:function(){ae=!1,Ie=null,Fe=null,Ge=null,Te=!1}}}function r(){let ae=!1,Te=null,Ie=null,Fe=null,Ge=null,We=null,et=null,Le=null,ct=null;return{setTest:function(He){ae||(He?k(i.STENCIL_TEST):A(i.STENCIL_TEST))},setMask:function(He){Te!==He&&!ae&&(i.stencilMask(He),Te=He)},setFunc:function(He,Be,it){(Ie!==He||Fe!==Be||Ge!==it)&&(i.stencilFunc(He,Be,it),Ie=He,Fe=Be,Ge=it)},setOp:function(He,Be,it){(We!==He||et!==Be||Le!==it)&&(i.stencilOp(He,Be,it),We=He,et=Be,Le=it)},setLocked:function(He){ae=He},setClear:function(He){ct!==He&&(i.clearStencil(He),ct=He)},reset:function(){ae=!1,Te=null,Ie=null,Fe=null,Ge=null,We=null,et=null,Le=null,ct=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],T=null,v=!1,d=null,b=null,P=null,g=null,F=null,I=null,m=null,M=new Xe(0,0,0),C=0,E=!1,z=null,Z=null,Q=null,se=null,y=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,U=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=U>=1):V.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=U>=2);let $=null,X={},Y=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),B=new yt().fromArray(Y),K=new yt().fromArray(re);function te(ae,Te,Ie,Fe){let Ge=new Uint8Array(4),We=i.createTexture();i.bindTexture(ae,We),i.texParameteri(ae,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ae,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Ie;et++)ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Ge):i.texImage2D(Te+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ge);return We}let le={};le[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),le[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),le[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),k(i.DEPTH_TEST),o.setFunc(Dr),ue(!1),de(Ol),k(i.CULL_FACE),ee(_i);function k(ae){u[ae]!==!0&&(i.enable(ae),u[ae]=!0)}function A(ae){u[ae]!==!1&&(i.disable(ae),u[ae]=!1)}function H(ae,Te){return ae===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[ae]===Te?!1:(i.bindFramebuffer(ae,Te),h[ae]=Te,!0)}function N(ae){return ae===i.FRAMEBUFFER&&(ae=i.DRAW_FRAMEBUFFER),h[ae]||null}function W(ae,Te){let Ie=x,Fe=!1;if(ae){Ie=p.get(Te),Ie===void 0&&(Ie=[],p.set(Te,Ie));let Ge=ae.textures;if(Ie.length!==Ge.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let We=0,et=Ge.length;We<et;We++)Ie[We]=i.COLOR_ATTACHMENT0+We;Ie.length=Ge.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function ce(ae){return T!==ae?(i.useProgram(ae),T=ae,!0):!1}let J={[or]:i.FUNC_ADD,[$h]:i.FUNC_SUBTRACT,[Kh]:i.FUNC_REVERSE_SUBTRACT};J[Jh]=i.MIN,J[Qh]=i.MAX;let ie={[jh]:i.ZERO,[ef]:i.ONE,[tf]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[of]:i.DST_COLOR,[rf]:i.DST_ALPHA,[nf]:i.ONE_MINUS_SRC_COLOR,[Vl]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(ae,Te,Ie,Fe,Ge,We,et,Le,ct,He){if(ae===_i){v===!0&&(A(i.BLEND),v=!1);return}if(v===!1&&(k(i.BLEND),v=!0),ae!==Zh){if(ae!==d||He!==E){if((b!==or||F!==or)&&(i.blendEquation(i.FUNC_ADD),b=or,F=or),He)switch(ae){case Qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",ae);break}else switch(ae){case Qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case zl:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",ae);break}P=null,g=null,I=null,m=null,M.set(0,0,0),C=0,d=ae,E=He}return}Ge=Ge||Te,We=We||Ie,et=et||Fe,(Te!==b||Ge!==F)&&(i.blendEquationSeparate(J[Te],J[Ge]),b=Te,F=Ge),(Ie!==P||Fe!==g||We!==I||et!==m)&&(i.blendFuncSeparate(ie[Ie],ie[Fe],ie[We],ie[et]),P=Ie,g=Fe,I=We,m=et),(Le.equals(M)===!1||ct!==C)&&(i.blendColor(Le.r,Le.g,Le.b,ct),M.copy(Le),C=ct),d=ae,E=!1}function j(ae,Te){ae.side===Xt?A(i.CULL_FACE):k(i.CULL_FACE);let Ie=ae.side===Kt;Te&&(Ie=!Ie),ue(Ie),ae.blending===Qr&&ae.transparent===!1?ee(_i):ee(ae.blending,ae.blendEquation,ae.blendSrc,ae.blendDst,ae.blendEquationAlpha,ae.blendSrcAlpha,ae.blendDstAlpha,ae.blendColor,ae.blendAlpha,ae.premultipliedAlpha),o.setFunc(ae.depthFunc),o.setTest(ae.depthTest),o.setMask(ae.depthWrite),s.setMask(ae.colorWrite);let Fe=ae.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(ae.stencilWriteMask),c.setFunc(ae.stencilFunc,ae.stencilRef,ae.stencilFuncMask),c.setOp(ae.stencilFail,ae.stencilZFail,ae.stencilZPass)),O(ae.polygonOffset,ae.polygonOffsetFactor,ae.polygonOffsetUnits),ae.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):A(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(ae){z!==ae&&(ae?i.frontFace(i.CW):i.frontFace(i.CCW),z=ae)}function de(ae){ae!==qh?(k(i.CULL_FACE),ae!==Z&&(ae===Ol?i.cullFace(i.BACK):ae===Xh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):A(i.CULL_FACE),Z=ae}function _(ae){ae!==Q&&(G&&i.lineWidth(ae),Q=ae)}function O(ae,Te,Ie){ae?(k(i.POLYGON_OFFSET_FILL),(se!==Te||y!==Ie)&&(se=Te,y=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):A(i.POLYGON_OFFSET_FILL)}function L(ae){ae?k(i.SCISSOR_TEST):A(i.SCISSOR_TEST)}function he(ae){ae===void 0&&(ae=i.TEXTURE0+D-1),$!==ae&&(i.activeTexture(ae),$=ae)}function R(ae,Te,Ie){Ie===void 0&&($===null?Ie=i.TEXTURE0+D-1:Ie=$);let Fe=X[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},X[Ie]=Fe),(Fe.type!==ae||Fe.texture!==Te)&&($!==Ie&&(i.activeTexture(Ie),$=Ie),i.bindTexture(ae,Te||le[ae]),Fe.type=ae,Fe.texture=Te)}function fe(){let ae=X[$];ae!==void 0&&ae.type!==void 0&&(i.bindTexture(ae.type,null),ae.type=void 0,ae.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function xe(){try{i.texSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function De(){try{i.texSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function w(){try{i.texStorage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function S(){try{i.texStorage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function ne(){try{i.texImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function _e(){try{i.texImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function pe(ae){return f[ae]!==void 0?f[ae]:i.getParameter(ae)}function Re(ae,Te){f[ae]!==Te&&(i.pixelStorei(ae,Te),f[ae]=Te)}function we(ae){B.equals(ae)===!1&&(i.scissor(ae.x,ae.y,ae.z,ae.w),B.copy(ae))}function ve(ae){K.equals(ae)===!1&&(i.viewport(ae.x,ae.y,ae.z,ae.w),K.copy(ae))}function be(ae,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get(ae);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,ae.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set(ae,Fe))}function Ne(ae,Te,Ie){let Ge=l.get(Te).get(ae);a[Ge]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ge,Ie),a[Ge]=Ie)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},$=null,X={},h={},a={},p=new WeakMap,x=[],T=null,v=!1,d=null,b=null,P=null,g=null,F=null,I=null,m=null,M=new Xe(0,0,0),C=0,E=!1,z=null,Z=null,Q=null,se=null,y=null,B.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:k,disable:A,bindFramebuffer:H,getBoundFramebuffer:N,drawBuffers:W,useProgram:ce,setBlending:ee,setMaterial:j,setFlipSided:ue,setCullFace:de,setLineWidth:_,setPolygonOffset:O,setScissorTest:L,activeTexture:he,bindTexture:R,unbindTexture:fe,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:ne,texImage3D:_e,pixelStorei:Re,getParameter:pe,updateUBOMapping:be,uniformBlockBinding:Ne,texStorage2D:w,texStorage3D:S,texSubImage2D:xe,texSubImage3D:De,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ce,scissor:we,viewport:ve,reset:ze}}function sv(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,p=new WeakMap,x=new Set,T=new FinalizationRegistry(w=>x.delete(w)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(w,S){return v?new OffscreenCanvas(w,S):Ur("canvas")}function b(w,S,ne){let _e=1,pe=Ce(w);if((pe.width>ne||pe.height>ne)&&(_e=ne/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let Re=Math.floor(_e*pe.width),we=Math.floor(_e*pe.height);h===void 0&&(h=d(Re,we));let ve=S?d(Re,we):h;return ve.width=Re,ve.height=we,ve.getContext("2d").drawImage(w,0,0,Re,we),nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+we+")."),ve}else return"data"in w&&nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),w;return w}function P(w){return w.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:w.generateMipmaps}function g(w){i.generateMipmap(w)}function F(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(w,S,ne,_e,pe,Re=!1){if(w!==null){if(i[w]!==void 0)return i[w];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let we;_e&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=S;if(S===i.RED&&(ne===i.FLOAT&&(ve=i.R32F),ne===i.HALF_FLOAT&&(ve=i.R16F),ne===i.UNSIGNED_BYTE&&(ve=i.R8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.R16_EXT),ne===i.SHORT&&we&&(ve=we.R16_SNORM_EXT)),S===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.R8UI),ne===i.UNSIGNED_SHORT&&(ve=i.R16UI),ne===i.UNSIGNED_INT&&(ve=i.R32UI),ne===i.BYTE&&(ve=i.R8I),ne===i.SHORT&&(ve=i.R16I),ne===i.INT&&(ve=i.R32I)),S===i.RG&&(ne===i.FLOAT&&(ve=i.RG32F),ne===i.HALF_FLOAT&&(ve=i.RG16F),ne===i.UNSIGNED_BYTE&&(ve=i.RG8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.RG16_EXT),ne===i.SHORT&&we&&(ve=we.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ne===i.UNSIGNED_INT&&(ve=i.RG32UI),ne===i.BYTE&&(ve=i.RG8I),ne===i.SHORT&&(ve=i.RG16I),ne===i.INT&&(ve=i.RG32I)),S===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ne===i.UNSIGNED_INT&&(ve=i.RGB32UI),ne===i.BYTE&&(ve=i.RGB8I),ne===i.SHORT&&(ve=i.RGB16I),ne===i.INT&&(ve=i.RGB32I)),S===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ne===i.BYTE&&(ve=i.RGBA8I),ne===i.SHORT&&(ve=i.RGBA16I),ne===i.INT&&(ve=i.RGBA32I)),S===i.RGB&&(ne===i.UNSIGNED_SHORT&&we&&(ve=we.RGB16_EXT),ne===i.SHORT&&we&&(ve=we.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),S===i.RGBA){let be=Re?Cs:xt.getTransfer(pe);ne===i.FLOAT&&(ve=i.RGBA32F),ne===i.HALF_FLOAT&&(ve=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ve=be===Rt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.RGBA16_EXT),ne===i.SHORT&&we&&(ve=we.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function m(w,S){let ne;return w?S===null||S===Xn||S===ar?ne=i.DEPTH24_STENCIL8:S===fn?ne=i.DEPTH32F_STENCIL8:S===jr&&(ne=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Xn||S===ar?ne=i.DEPTH_COMPONENT24:S===fn?ne=i.DEPTH_COMPONENT32F:S===jr&&(ne=i.DEPTH_COMPONENT16),ne}function M(w,S){return P(w)===!0||w.isFramebufferTexture&&w.minFilter!==kt&&w.minFilter!==Wt?Math.log2(Math.max(S.width,S.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?S.mipmaps.length:1}function C(w){let S=new WeakRef(w);n.get(w).__ref=S,x.add(S),T.register(w,S,S)}function E(w){let S=n.get(w).__ref;S!==void 0&&(x.delete(S),T.unregister(S))}function z(w){Q(w.target)}function Z(w){se(w.target)}function Q(w){w.removeEventListener("dispose",z),E(w),D(w),w.isVideoTexture&&u.delete(w),w.isHTMLTexture&&f.delete(w)}function se(w){w.removeEventListener("dispose",Z),E(w),U(w)}function y(){for(let w of x){let S=w.deref();S!==void 0&&(S.isRenderTarget===!0?se(S):Q(S))}x.clear(),f.clear()}function D(w){let S=n.get(w);if(S.__webglInit===void 0)return;let ne=w.source,_e=p.get(ne);if(_e){let pe=_e[S.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&G(w),Object.keys(_e).length===0&&p.delete(ne)}n.remove(w)}function G(w){let S=n.get(w);i.deleteTexture(S.__webglTexture);let ne=w.source,_e=p.get(ne);delete _e[S.__cacheKey],o.memory.textures--}function U(w){let S=n.get(w);S.__depthDisposeCallback&&S.__depthDisposeCallback();let ne=w.depthTexture;if(ne&&ne.renderTarget===w&&Q(ne),w.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(S.__webglFramebuffer[pe]))for(let Re=0;Re<S.__webglFramebuffer[pe].length;Re++)i.deleteFramebuffer(S.__webglFramebuffer[pe][Re]);else i.deleteFramebuffer(S.__webglFramebuffer[pe]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[pe])}else{if(Array.isArray(S.__webglFramebuffer))for(let pe=0;pe<S.__webglFramebuffer.length;pe++)i.deleteFramebuffer(S.__webglFramebuffer[pe]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let pe=0;pe<S.__webglColorRenderbuffer.length;pe++)S.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[pe]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let _e=w.textures;for(let pe=0,Re=_e.length;pe<Re;pe++){let we=n.get(_e[pe]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(_e[pe])}n.remove(w)}let V=0;function $(){V=0}function X(){return V}function Y(w){V=w}function re(){let w=V;return w>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+r.maxTextures),V+=1,w}function B(w){let S=[];return S.push(w.wrapS),S.push(w.wrapT),S.push(w.wrapR||0),S.push(w.magFilter),S.push(w.minFilter),S.push(w.anisotropy),S.push(w.internalFormat),S.push(w.format),S.push(w.type),S.push(w.generateMipmaps),S.push(w.mipmapsAutoUpdate),S.push(w.premultiplyAlpha),S.push(w.flipY),S.push(w.unpackAlignment),S.push(w.colorSpace),S.join()}function K(w,S){let ne=n.get(w);if(w.isVideoTexture&&De(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&ne.__version!==w.version){let _e=w.image;if(_e===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(ne,w,S);return}}else w.isExternalTexture&&(ne.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+S)}function te(w,S){let ne=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&ne.__version!==w.version){ee(ne,w,S);return}else w.isExternalTexture&&(ne.__webglTexture=w.sourceTexture?w.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+S)}function le(w,S){let ne=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&ne.__version!==w.version){ee(ne,w,S);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+S)}function k(w,S){let ne=n.get(w);if(w.version>0&&ne.__version!==w.version){j(ne,w,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+S)}let A={[nn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[$t]:i.MIRRORED_REPEAT},H={[kt]:i.NEAREST,[ka]:i.NEAREST_MIPMAP_NEAREST,[Kl]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[gf]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},N={[yf]:i.NEVER,[su]:i.ALWAYS,[Mf]:i.LESS,[iu]:i.LEQUAL,[bf]:i.EQUAL,[ru]:i.GEQUAL,[Sf]:i.GREATER,[wf]:i.NOTEQUAL};function W(w,S){let ne=S.magFilter,_e=S.minFilter;if(S.type===fn&&S.format!==Qn&&S.format!==ni&&e.has("OES_texture_float_linear")===!1&&((ne!==kt||_e!==kt&&_e!==ka)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=kt,_e=_e!==kt&&_e!==Wt&&S.mipmaps.length>0?ka:kt),i.texParameteri(w,i.TEXTURE_WRAP_S,A[S.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,A[S.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,A[S.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,H[ne]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,H[_e]),S.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,N[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===kt||S.minFilter!==Kl&&S.minFilter!==bi||S.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ce(w,S){let ne=!1;w.__webglInit===void 0&&(w.__webglInit=!0,S.addEventListener("dispose",z),C(S));let _e=S.source,pe=p.get(_e);pe===void 0&&(pe={},p.set(_e,pe));let Re=B(S);if(Re!==w.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),pe[Re].usedTimes++;let we=pe[w.__cacheKey];we!==void 0&&(pe[w.__cacheKey].usedTimes--,we.usedTimes===0&&G(S)),w.__cacheKey=Re,w.__webglTexture=pe[Re].texture}return ne}function J(w,S,ne){return Math.floor(Math.floor(w/ne)/S)}function ie(w,S,ne,_e){let Re=w.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,ne,_e,S.data);else{Re.sort((ze,ae)=>ze.start-ae.start);let we=0;for(let ze=1;ze<Re.length;ze++){let ae=Re[we],Te=Re[ze],Ie=ae.start+ae.count,Fe=J(Te.start,S.width,4),Ge=J(ae.start,S.width,4);Te.start<=Ie+1&&Fe===Ge&&J(Te.start+Te.count-1,S.width,4)===Fe?ae.count=Math.max(ae.count,Te.start+Te.count-ae.start):(++we,Re[we]=Te)}Re.length=we+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),be=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ze=0,ae=Re.length;ze<ae;ze++){let Te=Re[ze],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),Ge=Ie%S.width,We=Math.floor(Ie/S.width),et=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ge,We,et,Le,ne,_e,S.data)}w.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ee(w,S,ne){let _e=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=ce(w,S),Re=S.source;t.bindTexture(_e,w.__webglTexture,i.TEXTURE0+ne);let we=n.get(Re);if(Re.version!==we.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Le=xt.getPrimaries(xt.workingColorSpace),ct=S.colorSpace===Ft?null:xt.getPrimaries(S.colorSpace),He=S.colorSpace===Ft||Le===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let be=b(S.image,!1,r.maxTextureSize);be=ge(S,be);let Ne=s.convert(S.format,S.colorSpace),ze=s.convert(S.type),ae=I(S.internalFormat,Ne,ze,S.normalized,S.colorSpace,S.isVideoTexture);W(_e,S);let Te,Ie=S.mipmaps,Fe=S.isVideoTexture!==!0,Ge=we.__version===void 0||pe===!0,We=Re.dataReady,et=M(S,be);if(S.isDepthTexture)ae=m(S.format===ni,S.type),Ge&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,ae,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,ze,null));else if(S.isDataTexture)if(Ie.length>0){Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,ze,Te.data);S.generateMipmaps=!1}else Fe?(Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height),We&&ie(S,be,Ne,ze)):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,ze,be.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,Ie[0].width,Ie[0].height,be.depth);for(let Le=0,ct=Ie.length;Le<ct;Le++)if(Te=Ie[Le],S.format!==yn)if(Ne!==null)if(Fe){if(We)if(S.layerUpdates.size>0){let He=du(Te.width,Te.height,S.format,S.type);for(let Be of S.layerUpdates){let it=Te.data.subarray(Be*He/Te.data.BYTES_PER_ELEMENT,(Be+1)*He/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Te.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Ne,ze,Te.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],S.format!==yn?Ne!==null?Fe?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Te.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,ze,Te.data)}else if(S.isDataArrayTexture)if(Fe){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,be.width,be.height,be.depth),We)if(S.layerUpdates.size>0){let Le=du(be.width,be.height,S.format,S.type);for(let ct of S.layerUpdates){let He=be.data.subarray(ct*Le/be.data.BYTES_PER_ELEMENT,(ct+1)*Le/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,be.width,be.height,1,Ne,ze,He)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ne,ze,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,be.width,be.height,be.depth,0,Ne,ze,be.data);else if(S.isData3DTexture)Fe?(Ge&&t.texStorage3D(i.TEXTURE_3D,et,ae,be.width,be.height,be.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ne,ze,be.data)):t.texImage3D(i.TEXTURE_3D,0,ae,be.width,be.height,be.depth,0,Ne,ze,be.data);else if(S.isFramebufferTexture){if(Ge)if(Fe)t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height);else{let Le=be.width,ct=be.height;for(let He=0;He<et;He++)t.texImage2D(i.TEXTURE_2D,He,ae,Le,ct,0,Ne,ze,null),Le>>=1,ct>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),be.hasAttribute("drawable")||be.setAttribute("drawable",""),be.parentNode!==Le){Le.appendChild(be),f.add(S),Le.onpaint=it=>{let Dt=it.changedElements;for(let Jt of f)Dt.includes(Jt.image)&&(Jt.needsUpdate=!0)},Le.requestPaint();return}let ct;try{ct=Le.getElementImageDefaultSize(be)}catch(it){if(it.name!=="InvalidStateError")throw it;Le.requestPaint();return}let He=Math.ceil(ct.width),Be=Math.ceil(ct.height);if(He===0||Be===0)return;(Ge||w.__width!==He||w.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),w.__width=He,w.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,be,{width:He,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&Ge){let Le=Ce(Ie[0]);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,ze,Te):t.texImage2D(i.TEXTURE_2D,Le,ae,Ne,ze,Te);S.generateMipmaps=!1}else if(Fe){if(Ge){let Le=Ce(be);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ze,be)}else t.texImage2D(i.TEXTURE_2D,0,ae,Ne,ze,be);P(S)&&S.mipmapsAutoUpdate===!0&&g(_e),we.__version=Re.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function j(w,S,ne){if(S.image.length!==6)return;let _e=ce(w,S),pe=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+ne);let Re=n.get(pe);if(pe.version!==Re.__version||_e===!0){t.activeTexture(i.TEXTURE0+ne);let we=xt.getPrimaries(xt.workingColorSpace),ve=S.colorSpace===Ft?null:xt.getPrimaries(S.colorSpace),be=S.colorSpace===Ft||we===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ne=S.isCompressedTexture||S.image[0].isCompressedTexture,ze=S.image[0]&&S.image[0].isDataTexture,ae=[];for(let Be=0;Be<6;Be++)!Ne&&!ze?ae[Be]=b(S.image[Be],!0,r.maxCubemapSize):ae[Be]=ze?S.image[Be].image:S.image[Be],ae[Be]=ge(S,ae[Be]);let Te=ae[0],Ie=s.convert(S.format,S.colorSpace),Fe=s.convert(S.type),Ge=I(S.internalFormat,Ie,Fe,S.normalized,S.colorSpace),We=S.isVideoTexture!==!0,et=Re.__version===void 0||_e===!0,Le=pe.dataReady,ct=M(S,Te);W(i.TEXTURE_CUBE_MAP,S);let He;if(S.isDepthTexture){if(Ge=m(S.format===ni,S.type),et)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ge,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){We&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,Te.width,Te.height);for(let Be=0;Be<6;Be++){He=ae[Be].mipmaps;for(let it=0;it<He.length;it++){let Dt=He[it];S.format!==yn?Ie!==null?We?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Dt.width,Dt.height,Ie,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,Ge,Dt.width,Dt.height,0,Dt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Dt.width,Dt.height,Ie,Fe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,Ge,Dt.width,Dt.height,0,Ie,Fe,Dt.data)}}}else{if(He=S.mipmaps,We&&et){He.length>0&&ct++;let Be=Ce(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(ze){We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ae[Be].width,ae[Be].height,Ie,Fe,ae[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,ae[Be].width,ae[Be].height,0,Ie,Fe,ae[Be].data);for(let it=0;it<He.length;it++){let Jt=He[it].image[Be].image;We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Jt.width,Jt.height,Ie,Fe,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,Ge,Jt.width,Jt.height,0,Ie,Fe,Jt.data)}}else{We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,ae[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,Ie,Fe,ae[Be]);for(let it=0;it<He.length;it++){let Dt=He[it];We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Ie,Fe,Dt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,Ge,Ie,Fe,Dt.image[Be])}}}P(S)&&S.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Re.__version=pe.version,S.onUpdate&&S.onUpdate(S)}w.__version=S.version}function ue(w,S,ne,_e,pe,Re){let we=s.convert(ne.format,ne.colorSpace),ve=s.convert(ne.type),be=I(ne.internalFormat,we,ve,ne.normalized,ne.colorSpace),Ne=n.get(S),ze=n.get(ne);if(ze.__renderTarget=S,!Ne.__hasExternalTextures){let ae=Math.max(1,S.width>>Re),Te=Math.max(1,S.height>>Re);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,be,ae,Te,S.depth,0,we,ve,null):t.texImage2D(pe,Re,be,ae,Te,0,we,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),xe(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,ze.__webglTexture,0,Me(S)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,ze.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(w,S,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,w),S.depthBuffer){let _e=S.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,Re=m(S.stencilBuffer,pe),we=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(S),Re,S.width,S.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(S),Re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,w)}else{let _e=S.textures;for(let pe=0;pe<_e.length;pe++){let Re=_e[pe],we=s.convert(Re.format,Re.colorSpace),ve=s.convert(Re.type),be=I(Re.internalFormat,we,ve,Re.normalized,Re.colorSpace);xe(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(S),be,S.width,S.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(S),be,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,be,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _(w,S,ne){let _e=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(S.depthTexture);pe.__renderTarget=S;let Re=_e?S.depthTexture.image[0]:S.depthTexture.image;(!pe.__webglTexture||Re.width!==S.width||Re.height!==S.height)&&(Re.width=S.width,Re.height=S.height,S.depthTexture.needsUpdate=!0),_e?k(S.depthTexture,0):K(S.depthTexture,0);let we=pe.__webglTexture,ve=Me(S),be=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ne=S.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===Qn)xe(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else if(S.depthTexture.format===ni)xe(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function O(w){let S=n.get(w),ne=w.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==w.depthTexture){let _e=w.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),_e){let pe=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),S.__depthDisposeCallback=pe}S.__boundDepthTexture=_e}if(w.depthTexture&&!S.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)_(S.__webglFramebuffer[_e],w,_e);else w.texture.mipmaps.length>0?_(S.__webglFramebuffer[0],w,0):_(S.__webglFramebuffer,w,0);else if(ne){S.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[_e]),S.__webglDepthbuffer[_e]===void 0)S.__webglDepthbuffer[_e]=i.createRenderbuffer(),de(S.__webglDepthbuffer[_e],w,!1);else{let pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=S.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}}else if(w.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),de(S.__webglDepthbuffer,w,!1);else{let pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(w,S,ne){let _e=n.get(w);S!==void 0&&ue(_e.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&O(w)}function he(w){let S=w.texture,ne=n.get(w),_e=n.get(S);w.addEventListener("dispose",Z),C(w);let pe=w.textures,Re=w.isWebGLCubeRenderTarget===!0,we=pe.length>1;if(we||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=S.version,o.memory.textures++),Re){ne.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(S.mipmaps.length>0){ne.__webglFramebuffer[ve]=[];for(let be=0;be<S.mipmaps.length;be++)ne.__webglFramebuffer[ve][be]=i.createFramebuffer()}else ne.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(S.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ve=0;ve<S.mipmaps.length;ve++)ne.__webglFramebuffer[ve]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(we)for(let ve=0,be=pe.length;ve<be;ve++){let Ne=n.get(pe[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&xe(w)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ve=0;ve<pe.length;ve++){let be=pe[ve];ne.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ve]);let Ne=s.convert(be.format,be.colorSpace),ze=s.convert(be.type),ae=I(be.internalFormat,Ne,ze,be.normalized,be.colorSpace,w.isXRRenderTarget===!0),Te=Me(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ae,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),de(ne.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),W(i.TEXTURE_CUBE_MAP,S);for(let ve=0;ve<6;ve++)if(S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)ue(ne.__webglFramebuffer[ve][be],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else ue(ne.__webglFramebuffer[ve],w,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);P(S)?g(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ve=0,be=pe.length;ve<be;ve++){let Ne=pe[ve],ze=n.get(Ne),ae=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ae=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ze.__webglTexture),W(ae,Ne),ue(ne.__webglFramebuffer,w,Ne,i.COLOR_ATTACHMENT0+ve,ae,0),P(Ne)&&g(ae)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ve=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,_e.__webglTexture),W(ve,S),S.mipmaps.length>0)for(let be=0;be<S.mipmaps.length;be++)ue(ne.__webglFramebuffer[be],w,S,i.COLOR_ATTACHMENT0,ve,be);else ue(ne.__webglFramebuffer,w,S,i.COLOR_ATTACHMENT0,ve,0);P(S)?g(ve):S.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}w.depthBuffer&&O(w)}function R(w){let S=w.textures;for(let ne=0,_e=S.length;ne<_e;ne++){let pe=S[ne];if(P(pe)&&pe.mipmapsAutoUpdate===!0){let Re=F(w),we=n.get(pe).__webglTexture;t.bindTexture(Re,we),g(Re),t.unbindTexture()}}}let fe=[];function ye(w){if(w.samples>0){if(xe(w)===!1){let S=w.textures,ne=w.width,_e=w.height,pe=i.COLOR_BUFFER_BIT,Re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(w),ve=S.length>1;if(ve)for(let Ne=0;Ne<S.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ne=0;Ne<S.length;Ne++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let ze=n.get(S[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,pe,i.NEAREST),a===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Ne),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&fe.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<S.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let ze=n.get(S[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&a){let S=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Me(w){return Math.min(r.maxSamples,w.samples)}function xe(w){let S=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(w){let S=o.render.frame;u.get(w)!==S&&(u.set(w,S),w.update())}function ge(w,S){let ne=w.colorSpace,_e=w.format,pe=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||ne!==Rs&&ne!==Ft&&(xt.getTransfer(ne)===Rt?(_e!==yn||pe!==sn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ne)),S}function Ce(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=$,this.getTextureUnits=X,this.setTextureUnits=Y,this.setTexture2D=K,this.setTexture2DArray=te,this.setTexture3D=le,this.setTextureCube=k,this.rebindTextures=L,this.setupRenderTarget=he,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=O,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=xe,this.dispose=y}function ov(i,e){function t(n,r=Ft){let s,o=xt.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===Ha)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Wa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===eu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Ql)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===Va)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===nu)return i.RGB;if(n===yn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===es)return i.RED;if(n===qa)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Xa)return i.RG_INTEGER;if(n===Ya)return i.RGBA_INTEGER;if(n===to||n===no||n===io||n===ro)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===to)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===to)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===$a||n===Ka||n===Ja)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Za)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ja)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===ja||n===ec||n===tc||n===nc||n===so||n===ic)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Qa||n===ja)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ec)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return s.COMPRESSED_R11_EAC;if(n===nc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===so)return s.COMPRESSED_RG11_EAC;if(n===ic)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc||n===xc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vc||n===_c||n===yc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vc)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mc||n===bc||n===oo||n===Sc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Mc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cv=`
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

}`,Su=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Os(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:av,fragmentShader:cv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,p=null,x=null,T=typeof XRWebGLBinding<"u",v=new Su,d={},b=t.getContextAttributes(),P=null,g=null,F=[],I=[],m=new Pe,M=null,C=null,E=new gn;E.viewport=new yt;let z=new gn;z.viewport=new yt;let Z=[E,z],Q=new za,se=null,y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let K=F[B];return K===void 0&&(K=new zr,F[B]=K),K.getTargetRaySpace()},this.getControllerGrip=function(B){let K=F[B];return K===void 0&&(K=new zr,F[B]=K),K.getGripSpace()},this.getHand=function(B){let K=F[B];return K===void 0&&(K=new zr,F[B]=K),K.getHandSpace()};function D(B){let K=I.indexOf(B.inputSource);if(K===-1)return;let te=F[K];te!==void 0&&(te.update(B.inputSource,B.frame,l||o),te.dispatchEvent({type:B.type,data:B.inputSource}))}function G(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",U);for(let B=0;B<F.length;B++){let K=I[B];K!==null&&(I[B]=null,F[B].disconnect(K))}se=null,y=null,v.reset();for(let B in d)delete d[B];if(e.setRenderTarget(P),p=null,h=null,f=null,r=null,g=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(m.width,m.height,!1),C!==null){let B=C.camera;B.fov=C.fov,B.zoom=C.zoom,B.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){c=B,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&T&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",G),r.addEventListener("inputsourceschange",U),b.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,le=null,k=null;b.depth&&(k=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?ni:Qn,le=b.stencil?ar:Xn);let A={colorFormat:t.RGBA8,depthFormat:k,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(A),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new xn(h.textureWidth,h.textureHeight,{format:yn,type:sn,depthTexture:new xi(h.textureWidth,h.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new xn(p.framebufferWidth,p.framebufferHeight,{format:yn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(B){for(let K=0;K<B.removed.length;K++){let te=B.removed[K],le=I.indexOf(te);le>=0&&(I[le]=null,F[le].disconnect(te))}for(let K=0;K<B.added.length;K++){let te=B.added[K],le=I.indexOf(te);if(le===-1){for(let A=0;A<F.length;A++)if(A>=I.length){I.push(te),le=A;break}else if(I[A]===null){I[A]=te,le=A;break}if(le===-1)break}let k=F[le];k&&k.connect(te)}}function V(B,K){K===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(K.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let K=B.near,te=B.far;v.texture!==null&&(v.depthNear>0&&(K=v.depthNear),v.depthFar>0&&(te=v.depthFar)),Q.near=z.near=E.near=K,Q.far=z.far=E.far=te,(se!==Q.near||y!==Q.far)&&(r.updateRenderState({depthNear:Q.near,depthFar:Q.far}),se=Q.near,y=Q.far),Q.layers.mask=B.layers.mask|6,E.layers.mask=Q.layers.mask&-5,z.layers.mask=Q.layers.mask&-3;let le=B.parent,k=Q.cameras;V(Q,le);for(let A=0;A<k.length;A++)V(k[A],le);Q.projectionMatrix.copy(E.projectionMatrix),Q.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&B.isPerspectiveCamera&&(C={camera:B,fov:B.fov,zoom:B.zoom}),$(B,Q,le)};function $(B,K,te){te===null?B.matrix.copy(K.matrixWorld):(B.matrix.copy(te.matrixWorld),B.matrix.invert(),B.matrix.multiply(K.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(K.projectionMatrix),B.projectionMatrixInverse.copy(K.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=pa*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(h===null&&p===null))return a},this.setFoveation=function(B){a=B,h!==null&&(h.fixedFoveation=B),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(Q)},this.getCameraTexture=function(B){return d[B]};let X=null;function Y(B,K){if(u=K.getViewerPose(l||o),x=K,u!==null){let te=u.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let le=!1;te.length!==Q.cameras.length&&(Q.cameras.length=0,le=!0);for(let N=0;N<te.length;N++){let W=te[N],ce=null;if(p!==null)ce=p.getViewport(W);else{let ie=f.getViewSubImage(h,W);ce=ie.viewport,N===0&&(e.setRenderTargetTextures(g,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(g))}let J=Z[N];J===void 0&&(J=new gn,J.layers.enable(N),J.viewport=new yt,Z[N]=J),J.matrix.fromArray(W.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(W.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ce.x,ce.y,ce.width,ce.height),N===0&&(Q.matrix.copy(J.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),le===!0&&Q.cameras.push(J)}let k=r.enabledFeatures;if(k&&k.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){f=n.getBinding();let N=f.getDepthInformation(te[0]);N&&N.isValid&&N.texture&&v.init(N,r.renderState)}if(k&&k.includes("camera-access")&&T){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<te.length;N++){let W=te[N].camera;if(W){let ce=d[W];ce||(ce=new Os,d[W]=ce);let J=f.getCameraImage(W);ce.sourceTexture=J}}}}for(let te=0;te<F.length;te++){let le=I[te],k=F[te];le!==null&&k!==void 0&&k.update(le,K,l||o)}X&&X(B,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),x=null}let re=new sd;re.setAnimationLoop(Y),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},lv=new je,md=new at;md.set(-1,0,0,0,1,0,0,0,1);function uv(i,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,uu(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,b,P,g){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&p(v,d,g)):d.isMeshMatcapMaterial?(s(v,d),x(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),T(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&c(v,d)):d.isPointsMaterial?a(v,d,b,P):d.isSpriteMaterial?l(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Kt&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Kt&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let b=e.get(d),P=b.envMap,g=b.envMapRotation;P&&(v.envMap.value=P,v.envMapRotation.value.setFromMatrix4(lv.makeRotationFromEuler(g)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(md),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function c(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function a(v,d,b,P){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*b,v.scale.value=P*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function l(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function p(v,d,b){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,d){d.matcap&&(v.matcap.value=d.matcap)}function T(v,d){let b=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function hv(i,e,t,n){let r={},s={};function o(b,P){let g=P.program;n.uniformBlockBinding(b,g,r[b.id])}function c(b,P){let g=r[b.id];g===void 0&&(x(b),g=a(b),r[b.id]=g,b.addEventListener("dispose",v));let F=P.program;n.updateUBOMapping(b,F);let I=e.render.frame;s[b.id]!==I&&(l(b),s[b.id]=I)}function a(b){let P=i.createBuffer(),g=b.__size,F=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,g,F),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function l(b){let P=r[b.id],g=b.uniforms,F=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let I=0,m=g.length;I<m;I++){let M=g[I];if(Array.isArray(M))for(let C=0,E=M.length;C<E;C++)u(M[C],I,C,F);else u(M,I,0,F)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,P,g,F){if(h(b,P,g,F)===!0){let I=b.__offset,m=b.value;if(Array.isArray(m)){let M=0;for(let C=0;C<m.length;C++){let E=m[C],z=T(E,!0);f(E,b.__data,M),M+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}function f(b,P,g){typeof b=="number"||typeof b=="boolean"?P[g]=b:b.isMatrix3?(P[g]=b.elements[0],P[g+1]=b.elements[1],P[g+2]=b.elements[2],P[g+3]=0,P[g+4]=b.elements[3],P[g+5]=b.elements[4],P[g+6]=b.elements[5],P[g+7]=0,P[g+8]=b.elements[6],P[g+9]=b.elements[7],P[g+10]=b.elements[8],P[g+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-g),g):b.toArray(P,g)}function h(b,P,g,F){let I=b.value,m=P+"_"+g;if(Array.isArray(I)){F[m]===void 0&&(F[m]=[]);let M=F[m],C=!1;for(let E=0;E<I.length;E++)p(I[E],M,E)===!0&&(C=!0);return C}return p(I,F,m)}function p(b,P,g){if(P[g]===void 0)return typeof b=="number"||typeof b=="boolean"?P[g]=b:ArrayBuffer.isView(b)?P[g]=b.slice():P[g]=b.clone(),!0;{let F=P[g];if(typeof b=="number"||typeof b=="boolean"){if(F!==b)return P[g]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(F.equals(b)===!1)return F.copy(b),!0}}return!1}function x(b){let P=b.uniforms,g=0,F=16;for(let m=0,M=P.length;m<M;m++){let C=Array.isArray(P[m])?P[m]:[P[m]];for(let E=0,z=C.length;E<z;E++){let Z=C[E],Q=Array.isArray(Z.value)?Z.value:[Z.value],se=Array.isArray(P[m])||Array.isArray(Z.value),y=g;for(let G=0,U=Q.length;G<U;G++){let V=Q[G],$=T(V,se),X=g%F,Y=X%$.boundary,re=X+Y;g+=Y,re!==0&&F-re<$.storage&&(g+=F-re),G===0&&(y=g),g+=$.storage}let D=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new D((g-y)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=y}}let I=g%F;return I>0&&(g+=F-I),b.__size=g,b.__cache={},this}function T(b,P){let g={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=16,g.storage=48):b.isMatrix4?(g.boundary=16,g.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(g.boundary=16,g.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(b){let P=b.target;P.removeEventListener("dispose",v),i.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function d(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:c,dispose:d}}var fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function dv(){return ii===null&&(ii=new Wr(fv,16,16,Wi,Tn),ii.name="DFG_LUT",ii.minFilter=Wt,ii.magFilter=Wt,ii.wrapS=Cn,ii.wrapT=Cn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Cc=class{constructor(e={}){let{canvas:t=Tf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=sn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let T=p,v=new Set([Ya,Xa,qa]),d=new Set([sn,Xn,jr,ar,Ha,Wa]),b=new Uint32Array(4),P=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},F=null,I=null,m=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,z=!1,Z=null,Q=null,se=null,y=null;this._outputColorSpace=_t;let D=0,G=0,U=null,V=-1,$=null,X=new yt,Y=new yt,re=null,B=new Xe(0),K=0,te=t.width,le=t.height,k=1,A=null,H=null,N=new yt(0,0,te,le),W=new yt(0,0,te,le),ce=!1,J=new Fi,ie=new xa,ee=!1,j=!1,ue=new je,de=new oe,_=new yt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function he(){return U===null?k:1}let R=n;function fe(q,me){return t.getContext(q,me)}let ye,Me,xe,De,ge,Ce,w,S,ne,_e,pe,Re,we,ve,be,Ne,ze,ae,Te,Ie,Fe,Ge,We;try{let q={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Be,!1),R===null){let me="webgl2";if(R=fe(me,q),R===null)throw fe(me)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(q){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),rt("WebGLRenderer: "+q.message),q}function et(){ye=new w1(R),ye.init(),Fe=new ov(R,ye),Me=new d1(R,ye,e,Fe),xe=new rv(R,ye),Me.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),Q=R.createFramebuffer(),se=R.createFramebuffer(),y=R.createFramebuffer(),De=new E1(R),ge=new Wx,Ce=new sv(R,ye,xe,ge,Me,Fe,De),w=new S1(E),S=new Tm(R),Ge=new h1(R,S),ne=new A1(R,S,De,Ge),_e=new C1(R,ne,S,Ge,De),ae=new R1(R,Me,Ce),be=new p1(ge),pe=new Hx(E,w,ye,Me,Ge,be),Re=new uv(E,ge),we=new Xx,ve=new Qx(ye),ze=new u1(E,w,xe,_e,x,a),Ne=new iv(E,_e,Me),We=new hv(R,De,Me,xe),Te=new f1(R,ye,De),Ie=new T1(R,ye,De),De.programs=pe.programs,E.capabilities=Me,E.extensions=ye,E.properties=ge,E.renderLists=we,E.shadowMap=Ne,E.state=xe,E.info=De}T!==sn&&(C=new I1(T,t.width,t.height,c,r,s));let Le=new wu(E,R);this.xr=Le,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let q=ye.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=ye.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(q){q===void 0||q===k||(k=q,this.setSize(te,le,!1))},this.getSize=function(q){return q.set(te,le)},this.setSize=function(q,me,Ee=!0){if(Le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}te=q,le=me,t.width=Math.floor(q*k),t.height=Math.floor(me*k),Ee===!0&&(t.style.width=q+"px",t.style.height=me+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,q,me)},this.getDrawingBufferSize=function(q){return q.set(te*k,le*k).floor()},this.setDrawingBufferSize=function(q,me,Ee){te=q,le=me,k=Ee,t.width=Math.floor(q*Ee),t.height=Math.floor(me*Ee),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,q,me)},this.setEffects=function(q){if(T===sn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(q){for(let me=0;me<q.length;me++)if(q[me].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(q||[])},this.getCurrentViewport=function(q){return q.copy(X)},this.getViewport=function(q){return q.copy(N)},this.setViewport=function(q,me,Ee,Se){q.isVector4?N.set(q.x,q.y,q.z,q.w):N.set(q,me,Ee,Se),xe.viewport(X.copy(N).multiplyScalar(he()).round())},this.getScissor=function(q){return q.copy(W)},this.setScissor=function(q,me,Ee,Se){q.isVector4?W.set(q.x,q.y,q.z,q.w):W.set(q,me,Ee,Se),xe.scissor(Y.copy(W).multiplyScalar(he()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(q){xe.setScissorTest(ce=q)},this.setOpaqueSort=function(q){A=q},this.setTransparentSort=function(q){H=q},this.getClearColor=function(q){return q.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(q=!0,me=!0,Ee=!0){let Se=0;if(q){let Ae=!1;if(U!==null){let ke=U.texture.format;Ae=v.has(ke)}if(Ae){let ke=U.texture.type,Ke=d.has(ke),Ve=ze.getClearColor(),Ye=ze.getClearAlpha(),tt=Ve.r,ot=Ve.g,gt=Ve.b;Ke?(b[0]=tt,b[1]=ot,b[2]=gt,b[3]=Ye,R.clearBufferuiv(R.COLOR,0,b)):(P[0]=tt,P[1]=ot,P[2]=gt,P[3]=Ye,R.clearBufferiv(R.COLOR,0,P))}else Se|=R.COLOR_BUFFER_BIT}me&&(Se|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ee&&(Se|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Se!==0&&R.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(q){q.setRenderer(this),Z=q},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),C!==null&&C.dispose(),ze.dispose(),we.dispose(),ve.dispose(),Ce.dispose(),ge.dispose(),w.dispose(),_e.dispose(),ne.dispose(),Ge.dispose(),We.dispose(),pe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Yu),Le.removeEventListener("sessionend",Zu),Yi.stop()};function ct(q){q.preventDefault(),au("WebGLRenderer: Context Lost."),z=!0}function He(){au("WebGLRenderer: Context Restored."),z=!1;let q=De.autoReset,me=Ne.enabled,Ee=Ne.autoUpdate,Se=Ne.needsUpdate,Ae=Ne.type;et(),De.autoReset=q,Ne.enabled=me,Ne.autoUpdate=Ee,Ne.needsUpdate=Se,Ne.type=Ae}function Be(q){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function it(q){let me=q.target;me.removeEventListener("dispose",it),Dt(me)}function Dt(q){Jt(q),ge.remove(q)}function Jt(q){let me=ge.get(q).programs;me!==void 0&&(me.forEach(function(Ee){pe.releaseProgram(Ee)}),(q.isShaderMaterial||q.isNodeMaterial)&&pe.releaseShaderCache(q))}this.renderBufferDirect=function(q,me,Ee,Se,Ae,ke){me===null&&(me=O);let Ke=Ae.isMesh&&Ae.matrixWorld.determinantAffine()<0,Ve=ep(q,me,Ee,Se,Ae);xe.setMaterial(Se,Ke);let Ye=Ee.index,tt=1;if(Se.wireframe===!0){if(Ye=ne.getWireframeAttribute(Ee),Ye===void 0)return;tt=2}let ot=Ee.drawRange,gt=Ee.attributes.position,Qe=ot.start*tt,dt=(ot.start+ot.count)*tt;ke!==null&&(Qe=Math.max(Qe,ke.start*tt),dt=Math.min(dt,(ke.start+ke.count)*tt)),Ye!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,Ye.count)):gt!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,gt.count));let Ht=dt-Qe;if(Ht<0||Ht===1/0)return;Ge.setup(Ae,Se,Ve,Ee,Ye);let It,Ct=Te;if(Ye!==null&&(It=S.get(Ye),Ct=Ie,Ct.setIndex(It)),Ae.isMesh)Se.wireframe===!0?(xe.setLineWidth(Se.wireframeLinewidth*he()),Ct.setMode(R.LINES)):Ct.setMode(R.TRIANGLES);else if(Ae.isLine){let an=Se.linewidth;an===void 0&&(an=1),xe.setLineWidth(an*he()),Ae.isLineSegments?Ct.setMode(R.LINES):Ae.isLineLoop?Ct.setMode(R.LINE_LOOP):Ct.setMode(R.LINE_STRIP)}else Ae.isPoints?Ct.setMode(R.POINTS):Ae.isSprite&&Ct.setMode(R.TRIANGLES);if(Ae.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{let an=Ae._multiDrawStarts,Je=Ae._multiDrawCounts,mn=Ae._multiDrawCount,Tt=Ye?S.get(Ye).bytesPerElement:1,Zi=ge.get(Se).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)Zi.setValue(R,"_gl_DrawID",cn),Ct.render(an[cn]/Tt,Je[cn])}else if(Ae.isInstancedMesh)Ct.renderInstances(Qe,Ht,Ae.count);else if(Ee.isInstancedBufferGeometry){let an=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,Je=Math.min(Ee.instanceCount,an);Ct.renderInstances(Qe,Ht,Je)}else Ct.render(Qe,Ht)};function Xu(q,me,Ee,Se){Z!==null&&q.isNodeMaterial&&Z.setObject(Se,q),ee===!0&&be.setState(q,Ee,!1),q.transparent===!0&&q.side===Xt&&q.forceSinglePass===!1?(q.side=Kt,q.needsUpdate=!0,ms(q,me,Se),q.side=Vi,q.needsUpdate=!0,ms(q,me,Se),q.side=Xt):ms(q,me,Se)}this.compile=function(q,me,Ee=null){Ee===null&&(Ee=q),Z!==null&&Z.renderStart(q,me,Ee),I=ve.get(Ee),I.init(me),M.push(I),Ee.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(I.pushLight(Ae),Ae.castShadow&&I.pushShadow(Ae))}),q!==Ee&&q.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(I.pushLight(Ae),Ae.castShadow&&I.pushShadow(Ae))}),I.setupLights(),Z!==null&&Z.updateLights(I.state.lightsArray),j=this.localClippingEnabled,ee=be.init(this.clippingPlanes,j),ee===!0&&be.setGlobalState(this.clippingPlanes,me),Z!==null&&Ne.render(I.state.shadowsArray,Ee,me);let Se=new Set;return q.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;let ke=Ae.material;if(ke)if(Array.isArray(ke))for(let Ke=0;Ke<ke.length;Ke++){let Ve=ke[Ke];Xu(Ve,Ee,me,Ae),Se.add(Ve)}else Xu(ke,Ee,me,Ae),Se.add(ke)}),I=M.pop(),Z!==null&&Z.renderEnd(),Se},this.compileAsync=function(q,me,Ee=null){let Se=this.compile(q,me,Ee);return new Promise(Ae=>{function ke(){if(Se.forEach(function(Ke){let Ye=ge.get(Ke).currentProgram;(Ye===void 0||Ye.isReady())&&Se.delete(Ke)}),Se.size===0){Ae(q);return}setTimeout(ke,10)}ye.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let $c=null;function Qd(q){$c&&$c(q)}function Yu(){Yi.stop()}function Zu(){Yi.start()}let Yi=new sd;Yi.setAnimationLoop(Qd),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(q){$c=q,Le.setAnimationLoop(q),q===null?Yi.stop():Yi.start()},Le.addEventListener("sessionstart",Yu),Le.addEventListener("sessionend",Zu),this.render=function(q,me){if(me!==void 0&&me.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;Z!==null&&Z.renderStart(q,me);let Ee=Le.enabled===!0&&Le.isPresenting===!0,Se=C!==null&&(U===null||Ee)&&C.begin(E,U);if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(me),me=Le.getCamera()),q.isScene===!0&&q.onBeforeRender(E,q,me,U),I=ve.get(q,M.length),I.init(me),I.state.textureUnits=Ce.getTextureUnits(),M.push(I),ue.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),me.isArrayCamera?ie.setFromArrayCamera(me):J.setFromProjectionMatrix(ue,Pn,me.reversedDepth),j=this.localClippingEnabled,ee=be.init(this.clippingPlanes,j),F=we.get(q,m.length),F.init(),m.push(F),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ke=E.xr.getDepthSensingMesh();Ke!==null&&Kc(Ke,me,-1/0,E.sortObjects)}Kc(q,me,0,E.sortObjects),F.finish(),Z!==null&&Z.updateLights(I.state.lightsArray),E.sortObjects===!0&&F.sort(A,H),L=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,L&&ze.addToRenderList(F,q),this.info.autoReset===!0&&this.info.reset(),ee===!0&&be.beginShadows();let Ae=I.state.shadowsArray;if(Ne.render(Ae,q,me),ee===!0&&be.endShadows(),(Se&&C.hasRenderPass())===!1){let Ke=F.opaque,Ve=F.transmissive;if(I.setupLights(),me.isArrayCamera){let Ye=me.cameras;if(Ve.length>0)for(let tt=0,ot=Ye.length;tt<ot;tt++){let gt=Ye[tt];Ku(Ke,Ve,q,gt)}L&&ze.render(q);for(let tt=0,ot=Ye.length;tt<ot;tt++){let gt=Ye[tt];$u(F,q,gt,gt.viewport)}}else Ve.length>0&&Ku(Ke,Ve,q,me),L&&ze.render(q),$u(F,q,me)}U!==null&&G===0&&(Ce.updateMultisampleRenderTarget(U),Ce.updateRenderTargetMipmap(U)),Se&&C.end(E),q.isScene===!0&&q.onAfterRender(E,q,me),Ge.resetDefaultState(),V=-1,$=null,M.pop(),M.length>0?(I=M[M.length-1],Ce.setTextureUnits(I.state.textureUnits),ee===!0&&be.setGlobalState(E.clippingPlanes,I.state.camera)):I=null,m.pop(),m.length>0?F=m[m.length-1]:F=null,Z!==null&&Z.renderEnd()};function Kc(q,me,Ee,Se){if(q.visible===!1)return;if(q.layers.test(me.layers)){if(q.isGroup)Ee=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(me);else if(q.isLight)I.pushLight(q),q.castShadow&&I.pushShadow(q);else if(q.isSprite){let Ke=me.isArrayCamera?ie:J;if(!q.frustumCulled||q.intersectsFrustum(Ke)){Se&&_.setFromMatrixPosition(q.matrixWorld).applyMatrix4(ue);let Ve=_e.update(q),Ye=q.material;Ye.visible&&F.push(q,Ve,Ye,Ee,_.z,null,me)}}else if(q.isMesh||q.isLine||q.isPoints){let Ke=me.isArrayCamera?ie:J;if(!q.frustumCulled||q.intersectsFrustum(Ke)){let Ve=_e.update(q),Ye=q.material;if(Se&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),_.copy(q.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),_.copy(Ve.boundingSphere.center)),_.applyMatrix4(q.matrixWorld).applyMatrix4(ue)),Array.isArray(Ye)){let tt=Ve.groups;for(let ot=0,gt=tt.length;ot<gt;ot++){let Qe=tt[ot],dt=Ye[Qe.materialIndex];dt&&dt.visible&&F.push(q,Ve,dt,Ee,_.z,Qe,me)}}else Ye.visible&&F.push(q,Ve,Ye,Ee,_.z,null,me)}}}let ke=q.children;for(let Ke=0,Ve=ke.length;Ke<Ve;Ke++)Kc(ke[Ke],me,Ee,Se)}function $u(q,me,Ee,Se){let{opaque:Ae,transmissive:ke,transparent:Ke}=q;I.setupLightsView(Ee),ee===!0&&be.setGlobalState(E.clippingPlanes,Ee),Se&&xe.viewport(X.copy(Se)),Ae.length>0&&wo(Ae,me,Ee),ke.length>0&&wo(ke,me,Ee),Ke.length>0&&wo(Ke,me,Ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ku(q,me,Ee,Se){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[Se.id]===void 0){let Qe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[Se.id]=new xn(1,1,{generateMipmaps:!0,type:Qe?Tn:sn,minFilter:bi,samples:Math.max(4,Me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let ke=I.state.transmissionRenderTarget[Se.id],Ke=Se.viewport||X;ke.setSize(Ke.z*E.transmissionResolutionScale,Ke.w*E.transmissionResolutionScale);let Ve=E.getRenderTarget(),Ye=E.getActiveCubeFace(),tt=E.getActiveMipmapLevel();E.setRenderTarget(ke),E.getClearColor(B),K=E.getClearAlpha(),K<1&&E.setClearColor(16777215,.5),E.clear(),L&&ze.render(Ee);let ot=E.toneMapping;E.toneMapping=ti;let gt=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),I.setupLightsView(Se),ee===!0&&be.setGlobalState(E.clippingPlanes,Se),wo(q,Ee,Se),Ce.updateMultisampleRenderTarget(ke),Ce.updateRenderTargetMipmap(ke),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let dt=0,Ht=me.length;dt<Ht;dt++){let It=me[dt],{object:Ct,geometry:an,material:Je,group:mn}=It;if(Je.side===Xt&&Ct.layers.test(Se.layers)){let Tt=Je.side;Je.side=Kt,Je.needsUpdate=!0,Ju(Ct,Ee,Se,an,Je,mn),Je.side=Tt,Je.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ce.updateMultisampleRenderTarget(ke),Ce.updateRenderTargetMipmap(ke))}E.setRenderTarget(Ve,Ye,tt),E.setClearColor(B,K),gt!==void 0&&(Se.viewport=gt),E.toneMapping=ot}function wo(q,me,Ee){let Se=me.isScene===!0?me.overrideMaterial:null;for(let Ae=0,ke=q.length;Ae<ke;Ae++){let Ke=q[Ae],{object:Ve,geometry:Ye,group:tt}=Ke,ot=Ke.material;ot.allowOverride===!0&&Se!==null&&(ot=Se),Ve.layers.test(Ee.layers)&&Ju(Ve,me,Ee,Ye,ot,tt)}}function Ju(q,me,Ee,Se,Ae,ke){Z!==null&&Ae.isNodeMaterial&&Z.setObject(q,Ae),q.onBeforeRender(E,me,Ee,Se,Ae,ke),q.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),Ae.onBeforeRender(E,me,Ee,Se,q,ke),Ae.transparent===!0&&Ae.side===Xt&&Ae.forceSinglePass===!1?(Ae.side=Kt,Ae.needsUpdate=!0,E.renderBufferDirect(Ee,me,Se,Ae,q,ke),Ae.side=Vi,Ae.needsUpdate=!0,E.renderBufferDirect(Ee,me,Se,Ae,q,ke),Ae.side=Xt):E.renderBufferDirect(Ee,me,Se,Ae,q,ke),q.onAfterRender(E,me,Ee,Se,Ae,ke)}function Qu(q){let me=0;for(let Ee of q)Ee.texture!==null&&me++;return me}function ms(q,me,Ee){me.isScene!==!0&&(me=O);let Se=ge.get(q),Ae=I.state.lights,ke=I.state.shadowsArray,Ke=Ae.state.version,Ve=pe.getParameters(q,Ae.state,ke,me,Ee,I.state.lightProbeGridArray),Ye=pe.getProgramCacheKey(Ve),tt=Se.programs;Se.environment=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?me.environment:null,Se.fog=me.fog;let ot=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap;Se.envMap=w.get(q.envMap||Se.environment,ot),Se.envMapRotation=Se.environment!==null&&q.envMap===null?me.environmentRotation:q.envMapRotation,tt===void 0&&(q.addEventListener("dispose",it),tt=new Map,Se.programs=tt,Se.programVariants=new Map);let gt=tt.get(Ye);if(gt!==void 0){if(Se.currentProgram===gt&&Se.lightsStateVersion===Ke)return eh(q,Ve),gt}else Ve.uniforms=pe.getUniforms(q),Z!==null&&q.isNodeMaterial&&Z.build(q,Ee,Ve),q.onBeforeCompile(Ve,E),gt=pe.acquireProgram(Ve,Ye),tt.set(Ye,gt),Se.uniforms=Ve.uniforms;let Qe=Se.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(Qe.clippingPlanes=be.uniform),eh(q,Ve),Se.needsLights=np(q),Se.lightsStateVersion=Ke,Se.needsLights&&(Qe.ambientLightColor.value=Ae.state.ambient,Qe.sunLights.value=Ae.state.sun,Qe.sunLightShadows.value=Ae.state.sunShadow,Qe.directionalLights.value=Ae.state.directional,Qe.directionalLightShadows.value=Ae.state.directionalShadow,Qe.spotLights.value=Ae.state.spot,Qe.spotLightShadows.value=Ae.state.spotShadow,Qe.rectAreaLights.value=Ae.state.rectArea,Qe.ltc_1.value=Ae.state.rectAreaLTC1,Qe.ltc_2.value=Ae.state.rectAreaLTC2,Qe.pointLights.value=Ae.state.point,Qe.pointLightShadows.value=Ae.state.pointShadow,Qe.hemisphereLights.value=Ae.state.hemi,Qe.sunShadowMatrix.value=Ae.state.sunShadowMatrix,Qe.sunShadowCascade.value=Ae.state.sunShadowCascade,Qe.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,Qe.spotLightMatrix.value=Ae.state.spotLightMatrix,Qe.spotLightMap.value=Ae.state.spotLightMap,Qe.pointShadowMatrix.value=Ae.state.pointShadowMatrix),Se.numLightProbeGrids=Qu(I.state.lightProbeGridArray),Se.currentProgram=gt,Se.uniformsList=null,gt}function jd(q,me,Ee,Se,Ae){let ke=ge.get(q),Ke=ke.currentProgram.id+","+Se+","+Ae,Ve=ke.programVariants.get(Ke);return Ve===void 0?(Ve=ms(q,me,Ee),ke.programVariants.set(Ke,Ve)):(ke.currentProgram=Ve,ke.uniformsList=null,ke.outputColorSpace=Se,ke.toneMapping=Ae),Ve}function ju(q){if(q.uniformsList===null){let me=q.currentProgram.getUniforms();q.uniformsList=ts.seqWithValue(me.seq,q.uniforms)}return q.uniformsList}function eh(q,me){let Ee=ge.get(q);Ee.outputColorSpace=me.outputColorSpace,Ee.batching=me.batching,Ee.batchingColor=me.batchingColor,Ee.instancing=me.instancing,Ee.instancingColor=me.instancingColor,Ee.instancingMorph=me.instancingMorph,Ee.skinning=me.skinning,Ee.morphTargets=me.morphTargets,Ee.morphNormals=me.morphNormals,Ee.morphColors=me.morphColors,Ee.morphTargetsCount=me.morphTargetsCount,Ee.numClippingPlanes=me.numClippingPlanes,Ee.numIntersection=me.numClipIntersection,Ee.vertexAlphas=me.vertexAlphas,Ee.vertexTangents=me.vertexTangents,Ee.toneMapping=me.toneMapping}function ep(q,me,Ee,Se,Ae){me.isScene!==!0&&(me=O),Ce.resetTextureUnits();let ke=me.fog,Ke=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial?me.environment:null,Ve=U===null?E.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:xt.workingColorSpace,Ye=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial&&!Se.envMap||Se.isMeshPhongMaterial&&!Se.envMap,tt=w.get(Se.envMap||Ke,Ye),ot=Se.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,gt=!!Ee.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),Qe=!!Ee.morphAttributes.position,dt=!!Ee.morphAttributes.normal,Ht=!!Ee.morphAttributes.color,It=ti;Se.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(It=E.toneMapping);let Ct=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,an=Ct!==void 0?Ct.length:0,Je=ge.get(Se),mn=I.state.lights;if(ee===!0&&(j===!0||q!==$)){let Nt=q===$&&Se.id===V;be.setState(Se,q,Nt)}let Tt=!1,Zi=!1;Se.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==mn.state.version||Ae.isBatchedMesh&&Je.batching===!1||!Ae.isBatchedMesh&&Je.batching===!0||Ae.isBatchedMesh&&Je.batchingColor===!0&&Ae._colorsTexture===null||Ae.isBatchedMesh&&Je.batchingColor===!1&&Ae._colorsTexture!==null||Ae.isInstancedMesh&&Je.instancing===!1||!Ae.isInstancedMesh&&Je.instancing===!0||Ae.isSkinnedMesh&&Je.skinning===!1||!Ae.isSkinnedMesh&&Je.skinning===!0||Ae.isInstancedMesh&&Je.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&Je.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&Je.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&Je.instancingMorph===!1&&Ae.morphTexture!==null||Je.envMap!==tt||Se.fog===!0&&Je.fog!==ke||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==be.numPlanes||Je.numIntersection!==be.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==gt||Je.morphTargets!==Qe||Je.morphNormals!==dt||Je.morphColors!==Ht||Je.morphTargetsCount!==an||Je.numLightProbeGrids!==Qu(I.state.lightProbeGridArray)?Tt=!0:(Je.outputColorSpace!==Ve||Je.toneMapping!==It)&&(Zi=!0):(Tt=!0,Je.__version=Se.version);let cn=Je.currentProgram;(Tt===!0||Zi===!0)&&(cn=Zi===!0?jd(Se,me,Ae,Ve,It):ms(Se,me,Ae),Z&&Se.isNodeMaterial&&Z.onUpdateProgram(Se,cn,Je));let Ao=!1,Ii=!1,$i=!1,bt=cn.getUniforms(),tn=Je.uniforms;if(xe.useProgram(cn.program)&&(Ao=!0,Ii=!0,$i=!0),Se.id!==V&&(V=Se.id,Ii=!0),Ao||$!==q){xe.buffers.depth.getReversed()&&q.reversedDepth!==!0&&(q._reversedDepth=!0,q.updateProjectionMatrix()),bt.setValue(R,"projectionMatrix",q.projectionMatrix),bt.setValue(R,"viewMatrix",q.matrixWorldInverse);let Qt=bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(R,de.setFromMatrixPosition(q.matrixWorld)),Me.logarithmicDepthBuffer&&bt.setValue(R,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&bt.setValue(R,"isOrthographic",q.isOrthographicCamera===!0),$!==q&&($=q,Ii=!0,$i=!0)}if(Je.needsLights&&(mn.state.sunShadowMap.length>0&&bt.setValue(R,"sunShadowMap",mn.state.sunShadowMap,Ce),mn.state.directionalShadowMap.length>0&&bt.setValue(R,"directionalShadowMap",mn.state.directionalShadowMap,Ce),mn.state.spotShadowMap.length>0&&bt.setValue(R,"spotShadowMap",mn.state.spotShadowMap,Ce),mn.state.pointShadowMap.length>0&&bt.setValue(R,"pointShadowMap",mn.state.pointShadowMap,Ce)),Ae.isSkinnedMesh){bt.setOptional(R,Ae,"bindMatrix"),bt.setOptional(R,Ae,"bindMatrixInverse");let Nt=Ae.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),bt.setValue(R,"boneTexture",Nt.boneTexture,Ce))}Ae.isBatchedMesh&&(bt.setOptional(R,Ae,"batchingTexture"),bt.setValue(R,"batchingTexture",Ae._matricesTexture,Ce),bt.setOptional(R,Ae,"batchingIdTexture"),bt.setValue(R,"batchingIdTexture",Ae._indirectTexture,Ce),bt.setOptional(R,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&bt.setValue(R,"batchingColorTexture",Ae._colorsTexture,Ce));let Fn=Ee.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ae.update(Ae,Ee,cn),(Ii||Je.receiveShadow!==Ae.receiveShadow)&&(Je.receiveShadow=Ae.receiveShadow,bt.setValue(R,"receiveShadow",Ae.receiveShadow)),(Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial)&&Se.envMap===null&&me.environment!==null&&(tn.envMapIntensity.value=me.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=dv()),Ii){if(bt.setValue(R,"toneMappingExposure",E.toneMappingExposure),Je.needsLights&&tp(tn,$i),ke&&Se.fog===!0&&Re.refreshFogUniforms(tn,ke),Re.refreshMaterialUniforms(tn,Se,k,le,I.state.transmissionRenderTarget[q.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Nt=g,Qt=0;for(let Zn of I.state.lightProbeGridArray)Zn.texture!==null&&(Nt.textures[Qt]=Zn.texture,Nt.min[Qt]=Zn.boundingBox.min,Nt.max[Qt]=Zn.boundingBox.max,Nt.resolution[Qt]=Zn.resolution,Nt.intensity[Qt]=Zn.intensity,Qt++);for(let Zn in Nt)Nt[Zn].length=Qt;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution,tn.probesIntensity.value=Nt.intensity}ts.upload(R,ju(Je),tn,Ce)}if(Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(ts.upload(R,ju(Je),tn,Ce),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&bt.setValue(R,"center",Ae.center),bt.setValue(R,"modelViewMatrix",Ae.modelViewMatrix),bt.setValue(R,"normalMatrix",Ae.normalMatrix),bt.setValue(R,"modelMatrix",Ae.matrixWorld),Se.uniformsGroups!==void 0){let Nt=Se.uniformsGroups;for(let Qt=0,Zn=Nt.length;Qt<Zn;Qt++){let nh=Nt[Qt];We.update(nh,cn),We.bind(nh,cn)}}return cn}function tp(q,me){q.ambientLightColor.needsUpdate=me,q.sunLights.needsUpdate=me,q.sunLightShadows.needsUpdate=me,q.directionalLights.needsUpdate=me,q.directionalLightShadows.needsUpdate=me,q.pointLights.needsUpdate=me,q.pointLightShadows.needsUpdate=me,q.spotLights.needsUpdate=me,q.spotLightShadows.needsUpdate=me,q.rectAreaLights.needsUpdate=me,q.hemisphereLights.needsUpdate=me}function np(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(q,me,Ee){let Se=ge.get(q);Se.__autoAllocateDepthBuffer=q.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),ge.get(q.texture).__webglTexture=me,ge.get(q.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:Ee,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(q,me){let Ee=ge.get(q);Ee.__webglFramebuffer=me,Ee.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(q,me=0,Ee=0){U=q,D=me,G=Ee;let Se=null,Ae=!1,ke=!1;if(q){let Ve=ge.get(q);if(Ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(R.FRAMEBUFFER,Ve.__webglFramebuffer),X.copy(q.viewport),Y.copy(q.scissor),re=q.scissorTest,xe.viewport(X),xe.scissor(Y),xe.setScissorTest(re),V=-1;return}else if(Ve.__webglFramebuffer===void 0)Ce.setupRenderTarget(q);else if(Ve.__hasExternalTextures)Ce.rebindTextures(q,ge.get(q.texture).__webglTexture,ge.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let ot=q.depthTexture;if(Ve.__boundDepthTexture!==ot){if(ot!==null&&ge.has(ot)&&(q.width!==ot.image.width||q.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(q)}}let Ye=q.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);let tt=ge.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(tt[me])?Se=tt[me][Ee]:Se=tt[me],Ae=!0):q.samples>0&&Ce.useMultisampledRTT(q)===!1?Se=ge.get(q).__webglMultisampledFramebuffer:Array.isArray(tt)?Se=tt[Ee]:Se=tt,X.copy(q.viewport),Y.copy(q.scissor),re=q.scissorTest}else X.copy(N).multiplyScalar(k).round(),Y.copy(W).multiplyScalar(k).round(),re=ce;if(Ee!==0&&(Se=Q),xe.bindFramebuffer(R.FRAMEBUFFER,Se)&&xe.drawBuffers(q,Se),xe.viewport(X),xe.scissor(Y),xe.setScissorTest(re),Ae){let Ve=ge.get(q.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve.__webglTexture,Ee)}else if(ke){let Ve=me;for(let Ye=0;Ye<q.textures.length;Ye++){let tt=ge.get(q.textures[Ye]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ye,tt.__webglTexture,Ee,Ve)}}else if(q!==null&&Ee!==0){let Ve=ge.get(q.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ve.__webglTexture,Ee)}V=-1};function th(q){let me=ge.get(q);return(me.__readFormat!==q.format||me.__readType!==q.type)&&(me.__readFormat=q.format,me.__readType=q.type,me.__formatReadable=Me.textureFormatReadable(q.format),me.__typeReadable=Me.textureTypeReadable(q.type)),me}this.readRenderTargetPixels=function(q,me,Ee,Se,Ae,ke,Ke,Ve=0){if(!(q&&q.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ge.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let tt=xe.getBoundFramebuffer(R.READ_FRAMEBUFFER);xe.bindFramebuffer(R.READ_FRAMEBUFFER,Ye);try{let ot=q.textures[Ve],gt=ot.format,Qe=ot.type;q.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve);let dt=th(ot);if(dt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}me>=0&&me<=q.width-Se&&Ee>=0&&Ee<=q.height-Ae&&R.readPixels(me,Ee,Se,Ae,Fe.convert(gt),Fe.convert(Qe),ke)}finally{xe.bindFramebuffer(R.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(q,me,Ee,Se,Ae,ke,Ke,Ve=0){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ge.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(me>=0&&me<=q.width-Se&&Ee>=0&&Ee<=q.height-Ae){let tt=xe.getBoundFramebuffer(R.READ_FRAMEBUFFER);xe.bindFramebuffer(R.READ_FRAMEBUFFER,Ye);let ot=q.textures[Ve],gt=ot.format,Qe=ot.type;q.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve);let dt=th(ot);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.bufferData(R.PIXEL_PACK_BUFFER,ke.byteLength,R.STREAM_READ),R.readPixels(me,Ee,Se,Ae,Fe.convert(gt),Fe.convert(Qe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(R.READ_FRAMEBUFFER,tt);let It=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Rf(R,It,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ke),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ht),R.deleteSync(It),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(q,me=null,Ee=0){let Se=Math.pow(2,-Ee),Ae=Math.floor(q.image.width*Se),ke=Math.floor(q.image.height*Se),Ke=me!==null?me.x:0,Ve=me!==null?me.y:0;Ce.setTexture2D(q,0),xe.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,Ee,0,0,Ke,Ve,Ae,ke),xe.unbindTexture()},this.copyTextureToTexture=function(q,me,Ee=null,Se=null,Ae=0,ke=0){let Ke,Ve,Ye,tt,ot,gt,Qe,dt,Ht,It=q.isCompressedTexture?q.mipmaps[ke]:q.image;if(Ee!==null)Ke=Ee.max.x-Ee.min.x,Ve=Ee.max.y-Ee.min.y,Ye=Ee.isBox3?Ee.max.z-Ee.min.z:1,tt=Ee.min.x,ot=Ee.min.y,gt=Ee.isBox3?Ee.min.z:0;else{let bt=Math.pow(2,-Ae);Ke=Math.floor(q.width*bt),Ve=Math.floor(q.height*bt),q.isDataArrayTexture?Ye=It.depth:q.isData3DTexture?Ye=Math.floor(It.depth*bt):Ye=1,tt=0,ot=0,gt=0}Se!==null?(Qe=Se.x,dt=Se.y,Ht=Se.z):(Qe=0,dt=0,Ht=0);let Ct=Fe.convert(me.format),an=Fe.convert(me.type),Je;me.isData3DTexture?(Ce.setTexture3D(me,0),Je=R.TEXTURE_3D):me.isDataArrayTexture||me.isCompressedArrayTexture?(Ce.setTexture2DArray(me,0),Je=R.TEXTURE_2D_ARRAY):(Ce.setTexture2D(me,0),Je=R.TEXTURE_2D),xe.activeTexture(R.TEXTURE0),xe.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,me.flipY),xe.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),xe.pixelStorei(R.UNPACK_ALIGNMENT,me.unpackAlignment);let mn=xe.getParameter(R.UNPACK_ROW_LENGTH),Tt=xe.getParameter(R.UNPACK_IMAGE_HEIGHT),Zi=xe.getParameter(R.UNPACK_SKIP_PIXELS),cn=xe.getParameter(R.UNPACK_SKIP_ROWS),Ao=xe.getParameter(R.UNPACK_SKIP_IMAGES);xe.pixelStorei(R.UNPACK_ROW_LENGTH,It.width),xe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,It.height),xe.pixelStorei(R.UNPACK_SKIP_PIXELS,tt),xe.pixelStorei(R.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(R.UNPACK_SKIP_IMAGES,gt);let Ii=q.isDataArrayTexture||q.isData3DTexture,$i=me.isDataArrayTexture||me.isData3DTexture;if(q.isDepthTexture){let bt=ge.get(q),tn=ge.get(me),Fn=ge.get(bt.__renderTarget),Nt=ge.get(tn.__renderTarget);xe.bindFramebuffer(R.READ_FRAMEBUFFER,Fn.__webglFramebuffer),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<Ye;Qt++)Ii&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(q).__webglTexture,Ae,gt+Qt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(me).__webglTexture,ke,Ht+Qt)),R.blitFramebuffer(tt,ot,tt+Ke,ot+Ve,Qe,dt,Qe+Ke,dt+Ve,R.DEPTH_BUFFER_BIT,R.NEAREST);xe.bindFramebuffer(R.READ_FRAMEBUFFER,null),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||q.isRenderTargetTexture||ge.has(q)){let bt=ge.get(q),tn=ge.get(me);xe.bindFramebuffer(R.READ_FRAMEBUFFER,se),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,y);for(let Fn=0;Fn<Ye;Fn++)Ii?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.__webglTexture,Ae,gt+Fn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,bt.__webglTexture,Ae),$i?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tn.__webglTexture,ke,Ht+Fn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,tn.__webglTexture,ke),Ae!==0?R.blitFramebuffer(tt,ot,tt+Ke,ot+Ve,Qe,dt,Qe+Ke,dt+Ve,R.COLOR_BUFFER_BIT,R.NEAREST):$i?R.copyTexSubImage3D(Je,ke,Qe,dt,Ht+Fn,tt,ot,Ke,Ve):R.copyTexSubImage2D(Je,ke,Qe,dt,tt,ot,Ke,Ve);xe.bindFramebuffer(R.READ_FRAMEBUFFER,null),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else $i?q.isDataTexture||q.isData3DTexture?R.texSubImage3D(Je,ke,Qe,dt,Ht,Ke,Ve,Ye,Ct,an,It.data):me.isCompressedArrayTexture?R.compressedTexSubImage3D(Je,ke,Qe,dt,Ht,It.width,It.height,Ye,Ct,It.data):R.texSubImage3D(Je,ke,Qe,dt,Ht,Ke,Ve,Ye,Ct,an,It):q.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ke,Qe,dt,Ke,Ve,Ct,an,It.data):q.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ke,Qe,dt,It.width,It.height,Ct,It.data):R.texSubImage2D(R.TEXTURE_2D,ke,Qe,dt,Ke,Ve,Ct,an,It);xe.pixelStorei(R.UNPACK_ROW_LENGTH,mn),xe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Tt),xe.pixelStorei(R.UNPACK_SKIP_PIXELS,Zi),xe.pixelStorei(R.UNPACK_SKIP_ROWS,cn),xe.pixelStorei(R.UNPACK_SKIP_IMAGES,Ao),ke===0&&me.generateMipmaps===!0&&me.mipmapsAutoUpdate===!0&&R.generateMipmap(Je),xe.unbindTexture()},this.initRenderTarget=function(q){ge.get(q).__webglFramebuffer===void 0&&Ce.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?Ce.setTextureCube(q,0):q.isData3DTexture?Ce.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?Ce.setTexture2DArray(q,0):Ce.setTexture2D(q,0),xe.unbindTexture()},this.resetState=function(){D=0,G=0,U=null,xe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var Au=2560,Tu=896,rs=32,Lc=8,pv=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,mv=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${pv}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function gd(i,e,t){let n=await new Promise((E,z)=>{let Z=new Image;Z.onload=()=>E(Z),Z.onerror=z,Z.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let E=0;E<r;E++){let z=E%12*r,Z=(E/12|0)*r;for(let Q=0;Q<r;Q++)for(let se=0;se<r;se++)a[E*r*r+Q*r+se]=c[((Z+Q)*s.width+z+se)*4]}let l=new Or(a,r,r,r);l.format=es,l.type=sn,l.minFilter=l.magFilter=Wt,l.wrapS=l.wrapT=l.wrapR=nn,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let E=new xn(Au,Tu,{type:Tn,minFilter:Wt,magFilter:Wt,depthBuffer:!1,generateMipmaps:!1});return E.texture.wrapS=nn,E.texture.wrapT=Cn,E},f=u(),h=u(),p=u(),x=0,T=0,v=0,d=0,b=new rn({depthTest:!1,depthWrite:!1,blending:_i,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:mv}),P=new mi,g=new rr(-1,1,1,-1,0,1),F=new Oe(new vt(2,2),b);F.frustumCulled=!1,P.add(F);let I=new rn({side:Kt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:p.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),m=new Oe(new zt(500,64,32),I);m.frustumCulled=!1,m.renderOrder=10;function M(){let E=x%rs,z=x/rs|0,Z=Au/rs,Q=Tu/Lc,se=i.getRenderTarget(),y=i.autoClear;if(i.autoClear=!1,p.scissorTest=!0,p.scissor.set(E*Z,z*Q,Z,Q),p.viewport.set(0,0,Au,Tu),b.uniforms.av.value=h.texture,b.uniforms.t.value=d,b.uniforms.gr.value=T%8,b.uniforms.mel.value=T?.34:1,i.setRenderTarget(p),i.render(P,g),i.setRenderTarget(se),i.autoClear=y,++x===rs*Lc){x=0,T++;let D=f;return f=T>1?h:p,h=p,p=D,T===1&&(f=u()),d=v,I.uniforms.b.value=h.texture,I.uniforms.a.value=T>1?f.texture:h.texture,I.uniforms.f.value=0,!0}return I.uniforms.f.value=x/(rs*Lc),!1}let C=null;return{voute:m,dome:I,m:b,carreau:M,get carte(){return h.texture},get cible(){return h},get cycles(){return T},avance(E){v+=E},temps(E){v=d=E},total:rs*Lc}}var Eu=4.627578119180662,gv=-1.25,Ru={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},xd=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${Eu.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function vd(i,e,t,n="clapot"){let r=await new Promise((b,P)=>{let g=new Image;g.onload=()=>b(g),g.onerror=P,g.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let b=0;b<24;b++)a.set(c.getImageData(b%6*s,(b/6|0)*s,s,s).data,b*s*s*4);let l=new nr(a,s,s,24);l.format=yn,l.type=sn,l.magFilter=Wt,l.minFilter=bi,l.generateMipmaps=!0,l.wrapS=l.wrapT=nn,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],p=[];for(let b=0;b<=f;b++)for(let P=0;P<=u;P++){let g=P/u*2-1,F=b/f;h.push(Math.sign(g)*(Math.abs(g)*34+Math.pow(Math.abs(g),5)*2400),0,-.02-F*42-Math.pow(F,5)*2600)}for(let b=0;b<f;b++)for(let P=0;P<u;P++){let g=b*(u+1)+P,F=g+u+1;p.push(g,g+1,F,F,g+1,F+1)}let x=new st;x.setAttribute("position",new $e(new Float32Array(h),3)),x.setIndex(p);let T=new rn({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new oe},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Xe},clair:{value:new Xe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${xd}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${gv.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${xd}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),v=b=>{let P=Ru[b],g=T.uniforms;g.am.value.set(...P.a),g.prof.value.setRGB(...P.prof),g.clair.value.setRGB(...P.clair);for(let F of["ecume","voir","bord","vit"])g[F].value=P[F]};v(n);let d=new Oe(x,T);return d.frustumCulled=!1,d.renderOrder=1,{mer:d,m:T,choix:v}}function pt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new st;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(f.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,x,u),l+=x}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=_d(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let T=0;T<o[u].length;++T)p.push(o[u][T][h]);let x=_d(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(x)}}}return a}function _d(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?fn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new $e(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){let T=u.getComponent(h,x);c.setComponent(h+f,x,T)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var xv=new Float64Array(1),Xy=new Int32Array(xv.buffer);var yd={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},ss=-1.15,Cu=8.1,Ue=ss-Cu,Md=-1.25,Dn=5.2,Pu=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),vv=i=>Dn+2.9*(1-Pu(-2.2,1.2,i))+.5*(1-Pu(-12,-3,i)),ho=i=>{let e=Math.max(0,(i-Md)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function hr(i,e){let t=Math.min(1,Math.max(0,(e-Md)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-ho(e))/n)),s=1.55+1.25*t,o=Cu*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=Pu(60,74,i);return Math.min(Cu,o)*(1-c*(.34-.26*t))}var bd=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),Si=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",bd).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},wi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",bd).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function Sd(i,e,t={}){let n=new Vt,r=w=>new Promise((S,ne)=>n.load("quai/"+w+".webp?v=1",_e=>{_e.colorSpace=Ft,_e.anisotropy=Math.min(w.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),S(_e)},0,ne)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new ft,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new Xe},c2:{value:new Xe},c3:{value:new Xe}},p=w=>{let S=yd[w]||yd.rouge;h.c1.value.set(S[0]),h.c2.value.set(S[1]),h.c3.value.set(S[2])};p(t.coque||"rouge");let x=96,T=16,v=[],d=[],b=[],P=w=>{let S=v.length/3;for(let ne=0;ne<=x;ne++){let _e=ne/x,pe=_e<.55?.24*_e/.55:.24+.76*(_e-.55)/.45;for(let Re=0;Re<=T;Re++){let we=Re/T,ve=-2.4+(Dn+2.4)*we,be;be=ho(ve)+(74-ho(ve))*pe,ve=-2.4+(vv(be)+2.4)*we,be=ho(ve)+(74+.07*(ve-2)-ho(ve))*pe,v.push(be,ve,Ue+w*hr(be,ve)),d.push((be+12)/86,(ve+2.5)/11.5)}}for(let ne=0;ne<x;ne++)for(let _e=0;_e<T;_e++){let pe=S+ne*(T+1)+_e,Re=pe+T+1;w>0?b.push(pe,Re,pe+1,pe+1,Re,Re+1):b.push(pe,pe+1,Re,pe+1,Re+1,Re)}};P(1),P(-1);{let w=v.length/3;for(let S=0;S<=T;S++){let ne=-2.4+(Dn+2.4)*S/T,_e=74+.07*(ne-2),pe=hr(74,ne);for(let Re of[1,-1])v.push(_e,ne,Ue+Re*pe),d.push((60+Re*pe)/86,(ne+2.5)/11.5)}for(let S=0;S<T;S++){let ne=w+S*2;b.push(ne,ne+1,ne+2,ne+2,ne+1,ne+3)}}let g=new st;g.setAttribute("position",new $e(new Float32Array(v),3)),g.setAttribute("uv",new $e(new Float32Array(d),2)),g.setIndex(b),g.computeVertexNormals();let F=new Et({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:Xt});F.onBeforeCompile=w=>{Object.assign(w.uniforms,h),w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(w,f)};let I=new Oe(g,F);l.add(I);let m=[],M=[],C=new Xe,E=(w,S)=>{let ne=w.attributes.position.count,_e=new Float32Array(ne*3);C.set(S);for(let pe=0;pe<ne;pe++)_e.set([C.r,C.g,C.b],pe*3);return w.setAttribute("color",new $e(_e,3)),w.deleteAttribute("uv"),w.index?w.toNonIndexed():w},z=(w,S,ne,_e,pe,Re,we,ve=m)=>{let be=new Mt(S-w,_e-ne,Re-pe);be.translate((w+S)/2,(ne+_e)/2,(pe+Re)/2),ve.push(E(be,we))},Z=new wt,Q=new oe(0,1,0),se=(w,S,ne,_e,pe=6)=>{let Re=new oe(...w),we=new oe(...S).sub(Re),ve=we.length(),be=new Ze(ne,ne,ve,pe,1);be.applyQuaternion(Z.setFromUnitVectors(Q,we.normalize())),be.translate((w[0]+S[0])/2,(w[1]+S[1])/2,(w[2]+S[2])/2),m.push(E(be,_e))},y="#d9d4c6",D="#5c6266",G="#5a2c22",U="#17191b",V="#c08a1e",$=(w,S,ne=y,_e=1.5,pe=1.05)=>{for(let Re=0;Re<w.length-1;Re++){let[we,ve]=w[Re],[be,Ne]=w[Re+1],ze=Math.hypot(be-we,Ne-ve),ae=Math.max(1,Math.round(ze/_e));for(let Te=0;Te<=ae;Te++){let Ie=we+(be-we)*Te/ae,Fe=ve+(Ne-ve)*Te/ae;se([Ie,S,Fe],[Ie,S+pe,Fe],.022,ne,4)}for(let Te of[.38,.72,1.05])se([we,S+Te*pe,ve],[be,S+Te*pe,Ne],Te>1?.026:.016,ne,4)}};{let w=[],S=[],ne=(pe,Re,we,ve,be)=>{let Ne=w.length/3;for(let ze=0;ze<=ve;ze++){let ae=pe+(Re-pe)*ze/ve,Te=hr(ae,we)-.05;w.push(ae,we,Ue+Te,ae,we,Ue-Te)}for(let ze=0;ze<ve;ze++){let ae=Ne+ze*2;S.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3)}};ne(-11.1,-2.3,7,26),ne(-2.6,74,Dn,44);let _e=new st;_e.setAttribute("position",new $e(new Float32Array(w),3)),_e.setIndex(S),_e.computeVertexNormals(),m.push(E(_e.toNonIndexed(),G))}z(-2.4,-2.25,Dn,7.02,Ue-hr(-2.45,5.2)+.12,Ue+hr(-2.45,5.2)-.12,y),z(2.4,55.2,Dn,6.5,Ue-6.4,Ue+6.4,"#3c4246");let X=[2.9,16,29.1,42.2],Y=12.19,re=2.59;for(let w of X){for(let S of[w+.15,w+Y-.15])for(let ne of[1,-1])z(S-.16,S+.16,Dn,6.6,Ue+ne*7.35-.16,Ue+ne*7.35+.16,D),se([S,Dn,Ue+ne*6.5],[S,6.5,Ue+ne*7.3],.05,D,4);z(w,w+Y,6.48,6.6,Ue-7.5,Ue+7.5,D)}for(let w of[15.1,28.2,41.3]){for(let S=0;S<=6;S++)z(w+.38,w+.52,Dn,11.6,Ue-7.5+S*2.5-.07,Ue-7.5+S*2.5+.07,D);for(let S of[6.6,9.1,11.6])z(w+.12,w+.78,S-.08,S,Ue-7.6,Ue+7.6,D);$([[w+.45,Ue+7.6],[w+.45,Ue-7.6]],11.6,V,2.5)}$([[1.3,ss-.12],[43.4,ss-.12]],Dn,y,1.55),$([[47.2,ss-.12],[62,ss-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],Dn,y,1.55);for(let w of[1,-1]){let S=new Ze(.55,.55,1.2,18);S.rotateX(Math.PI/2),S.translate(-4.4,7.75,Ue+w*1.5),m.push(E(S,"#3c5a4a")),z(-5.1,-3.7,7,7.35,Ue+w*1.5-.75,Ue+w*1.5+.75,D);for(let ne of[0,.55])se([-7.6+ne,7,Ue+w*2.2],[-7.6+ne,7.55,Ue+w*2.2],.14,U,10)}se([-6.3,7,Ue],[-6.3,15.5,Ue],.16,y,10),se([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,y),z(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,U),se([-6.3,13.5,Ue],[-2.5,7,Ue],.05,y);{let ne=Ue+hr(-5.6,5.55),_e=new Ze(.55,.6,.3,18);_e.rotateX(Math.PI/2),_e.rotateX(.42),_e.rotateY(-.52),_e.translate(-5.6,5.55,ne-.02),m.push(E(_e,"#2a2d30")),se([-5.6,5.55+.25,ne+.16],[-5.6-.05,5.55-.9,ne-.16],.13,U,8),se([-5.6-.75,5.55-.72,ne-.24],[-5.6+.62,5.55-.85,ne+.18],.17,U,8),se([-5.6-.75,5.55-.72,ne-.24],[-5.6-.85,5.55-.05,ne-.08],.1,U,6),se([-5.6+.62,5.55-.85,ne+.18],[-5.6+.72,5.55-.15,ne+.3],.1,U,6)}let B=56.2,K=65.4,te=7.1;[[5.2,te],[7.9,te],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([w,S],ne)=>{z(B+(ne>1?.5:0),K-ne*.25,w,w+2.7,Ue-S,Ue+S,y),z(B-.35+(ne>1?.5:0),K+.7-ne*.25,w+2.6,w+2.74,Ue-S-.75,Ue+S+.75,"#b9b5a8"),ne<4&&$([[K+.6-ne*.25,Ue+S+.7],[B-.3+(ne>1?.5:0),Ue+S+.7]],w+2.74,y,1.6);for(let _e=0;_e<4;_e++){let pe=B+1.35+(ne>1?.4:0)+_e*1.95;z(pe,pe+.62,w+1.15,w+1.95,Ue+S-.02,Ue+S+.035,"#0d1216",M),z(pe-.07,pe+.69,w+1.08,w+2.02,Ue+S-.02,Ue+S+.022,"#9f9b8f")}for(let _e=0;_e<6;_e++){let pe=Ue-S+1+_e*2.25;z(B+(ne>1?.5:0)-.035,B+(ne>1?.5:0)+.02,w+1.15,w+1.95,pe,pe+.7,"#0d1216",M)}}),z(B+.2,K-2.6,18.7,21.5,Ue-5.6,Ue+5.6,y),z(B+.1,K-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",M);for(let w=0;w<=10;w++)z(B+.05,B+.14,19.7,20.8,Ue-5.66+w*1.13-.05,Ue-5.66+w*1.13+.05,y);for(let w=0;w<=5;w++)z(B+.15+w*1.32,B+.25+w*1.32,19.7,20.8,Ue+5.6,Ue+5.69,y);z(B-.1,K-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),z(B+.3,B+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let w of[1,-1])z(B+.35,B+.42,18.7,19.8,Ue+w*5.6+(w>0?0:-3.1),Ue+w*5.6+(w>0?3.1:0),y),z(B+.35,B+2.55,18.7,19.8,Ue+w*8.66-.03,Ue+w*8.66+.03,y),se([B+1.4,16,Ue+w*6.6],[B+1.4,18.56,Ue+w*8.3],.09,y);$([[K-2.3,Ue+5.8],[B,Ue+5.8],[B,Ue-5.8]],21.66),se([B+3.2,21.6,Ue],[B+3.2,28.5,Ue],.2,y,10);for(let[w,S]of[[24.2,1.7],[26.4,1.2]])se([B+3.2,w,Ue-S],[B+3.2,w,Ue+S],.06,y),z(B+2.3,B+2.55,w+.25,w+.47,Ue-S,Ue+S,"#e9e4d8"),se([B+2.42,w,Ue],[B+2.42,w+.25,Ue],.1,D);for(let w of[1,-1])se([B+3.2,27,Ue],[B+5.2,21.6,Ue+w*1.6],.05,y);for(let[w,S,ne]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])se([B+w,21.6,Ue+S],[B+w,21.6+ne,Ue+S],.025,y,4);z(66.6,70.2,Dn,14.2,Ue-2.4,Ue+2.4,y),z(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),z(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let w of[-.8,0,.8])se([68.3,19,Ue+w],[68.5,20,Ue+w],.22,U,10);{let w=new Ze(.95,.95,4.4,16);w.scale(1,1,1),w.rotateZ(Math.PI/2),w.translate(61,9.4,Ue+8.55);let S=E(w,"#c4561c");z(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),m.push(S);for(let ne of[59.3,62.7])se([ne,7.9,Ue+7.1],[ne,11.6,Ue+8.5],.11,y),se([ne,11.6,Ue+8.5],[ne,10.2,Ue+8.55],.03,U,4);for(let ne of[-1,1]){let _e=new Ze(.25,.95,1,16);_e.rotateZ(-ne*Math.PI/2),_e.translate(61+ne*2.7,9.4,Ue+8.55),m.push(E(_e,"#c4561c"))}}{let w=[45.6,5.1,-.55],S=[35.4,.28,.55];for(let ne of[0,.8]){se([w[0],w[1],w[2]+ne],[S[0],S[1],S[2]+ne],.07,"#a9adb0"),se([w[0],w[1]+1,w[2]+ne],[S[0],S[1]+1,S[2]+ne],.03,"#a9adb0");for(let _e=0;_e<=8;_e++){let pe=_e/8,Re=w[0]+(S[0]-w[0])*pe,we=w[1]+(S[1]-w[1])*pe,ve=w[2]+(S[2]-w[2])*pe+ne;se([Re,we,ve],[Re,we+1,ve],.022,"#a9adb0",4)}}for(let ne=0;ne<30;ne++){let _e=(ne+.5)/30,pe=w[0]+(S[0]-w[0])*_e,Re=w[1]+(S[1]-w[1])*_e,we=w[2]+(S[2]-w[2])*_e;z(pe-.13,pe+.13,Re-.02,Re+.02,we,we+.8,"#777c80")}z(45.3,47.2,5.1,5.2,ss-.3,.3,D)}for(let w=-15;w<70;w+=8.5)if(w>-4){let S=new Ze(.5,.5,2.1,16);S.rotateZ(Math.PI/2),S.translate(w,-.55,-.58),m.push(E(S,"#131313"))}let k=[-16.5,-5.5,12.5,27.5];for(let w of k){let S=new qn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(ne=>new Pe(...ne)),40);S.translate(w,0,.78),m.push(E(S,"#4a4f52"));{let ne=new Ze(.308,.3,.05,40);ne.translate(w,.7,.78),m.push(E(ne,"#c9921f"))}z(w-.42,w+.42,0,.035,.36,1.2,"#33302c")}let A=new Et({vertexColors:!0,roughness:.62,side:Xt});A.onBeforeCompile=w=>{w.uniforms.cq={value:s},w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(w,f)};let H=new Oe(pt(m),A);l.add(H);let N=new Et({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});N.onBeforeCompile=w=>{w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let W=new Oe(pt(M),N);l.add(W);let ce=.036,J=[],ie=(w,S,ne,_e,pe=1)=>{let we=.2+ce,ve=w[0]-S,be=w[2]-.78,Ne=Math.hypot(ve,be),ze=Math.atan2(be,ve)+pe*Math.acos(we/Ne),ae=[S+Math.cos(ze)*we,ne,.78+Math.sin(ze)*we],Te=[];for(let He=0;He<=18;He++){let Be=1-Math.pow(1-He/18,1.6);Te.push(new oe(w[0]+(ae[0]-w[0])*Be,w[1]+(ae[1]-w[1])*Be-_e*4*Be*(1-Be),w[2]+(ae[2]-w[2])*Be))}let Ie=46,Fe=2.85;for(let He=1;He<=Ie;He++){let Be=He/Ie,it=ze+pe*Be*Fe*6.2832,Dt=ne-Be*Fe*ce*2.02;Te.push(new oe(S+Math.cos(it)*we,Dt,.78+Math.sin(it)*we))}let Ge=ze+pe*Fe*6.2832,We=ne-Fe*ce*2.02;for(let[He,Be,it]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new oe(S+Math.cos(Ge+pe*He)*(we+it),Math.max(ce+.02,We+Be),.78+Math.sin(Ge+pe*He)*(we+it)));let et=new vi(new Ln(Te,!1,"centripetal"),230,ce,8),Le=et.attributes.uv,ct=new Float32Array(Le.count*3);for(let He=0;He<Le.count;He++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(He)*12.566));ct.set([.5*Be,.4*Be,.25*Be],He*3)}et.setAttribute("color",new $e(ct,3)),et.userData.l=1,J.push(et.toNonIndexed());{let He=Te[Te.length-1],Be=new zt(ce*1.12,10,8);Be.translate(He.x,He.y,He.z);let it=Be.attributes.uv;for(let Jt=0;Jt<it.count;Jt++)it.setXY(Jt,0,0);let Dt=new Float32Array(it.count*3);for(let Jt=0;Jt<it.count;Jt++)Dt.set([.1,.085,.06],Jt*3);Be.setAttribute("color",new $e(Dt,3)),J.push(Be.toNonIndexed())}},ee=w=>Ue+hr(w,7.3)+.05;ie([-9.2,7.25,ee(-9.2)],-16.5,.55,.55),ie([-8.6,7.25,ee(-8.6)],-16.5,.325,.8),ie([-3.4,7.25,ee(-3.4)],-5.5,.5,.12),ie([-2.2,7.2,ee(-2.2)],12.5,.5,.6,-1);let j=new Oe(pt(J),(()=>{let w=new Et({vertexColors:!0,roughness:.95});return w.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),Si(S,f)},w})());l.add(j);let ue=new Mt(Y,re,2.44),de=ue.attributes.uv,_={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},O=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((w,S)=>{let[ne,_e,pe,Re]=_[w];for(let we=0;we<4;we++){let ve=S*4+we,be=de.getX(ve),Ne=de.getY(ve);de.setXY(ve,(ne+1+be*(pe-2))/2048,1-(_e+1+(1-Ne)*(Re-2))/1024),S<2?O[ve*2]=256/2048:S>3&&(O[ve*2+1]=-256/1024)}}),ue.setAttribute("saut",new $e(O,2));let L=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],he=7,R=()=>(he=he*16807%2147483647)/2147483647,fe=[],ye=[3,4,5,5];X.forEach((w,S)=>{for(let ne=0;ne<6;ne++){let _e=ye[S]-(R()<.3?1:0);ne===0&&(_e=[2,4,3,5][S]);for(let pe=0;pe<_e;pe++)fe.push([w,6.6+pe*(re+.012),Ue+7.5-1.25-ne*2.5])}});let Me=new Et({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});Me.onBeforeCompile=w=>{w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(w,f)};let xe=new on(ue,Me,fe.length),De=new Float32Array(fe.length*4),ge=new je;return fe.forEach(([w,S,ne],_e)=>{let pe=R()*4|0,Re=pe===0?[1,8,0][R()*3|0]:pe===1?[2,6,7][R()*3|0]:R()*L.length|0;C.set(L[Re]).multiplyScalar(.8+.4*R()),De.set([C.r,C.g,C.b,pe],_e*4),ge.makeTranslation(w+Y/2+(R()-.5)*.03,S+re/2,ne+(R()-.5)*.03),xe.setMatrixAt(_e,ge)}),ue.setAttribute("teinte",new gi(De,4)),xe.frustumCulled=!1,l.add(xe),l.traverse(w=>{w.isMesh&&(w.castShadow=w.receiveShadow=!0,w.renderOrder=-1)}),W.castShadow=!1,{pile:w=>{let S=ue.clone(),ne=new on(S,Me,w.length),_e=new Float32Array(w.length*4);return w.forEach(([pe,Re,we,ve],be)=>{let Ne=R()*4|0;C.set(L[R()*L.length|0]).multiplyScalar(.8+.4*R()),_e.set([C.r,C.g,C.b,Ne],be*4),ge.makeRotationY(ve||0).setPosition(pe,Re+re/2,we),ne.setMatrixAt(be,ge)}),S.setAttribute("teinte",new gi(_e,4)),ne.computeBoundingSphere(),ne.castShadow=ne.receiveShadow=!0,ne},G:l,BO:k,vitres:W,pieces:H,cq:s,couleur:p,n:fe.length,tri:()=>l.children.reduce((w,S)=>w+(S.geometry.index?S.geometry.index.count:S.geometry.attributes.position.count)/3*(S.count||1),0)}}async function wd(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new ft,f=[],h=[],p=new Xe,x=11,T=()=>(x=x*16807%2147483647)/2147483647,v=(K,te)=>{let le=K.attributes.position.count,k=new Float32Array(le*3);p.set(te);for(let A=0;A<le;A++)k.set([p.r,p.g,p.b],A*3);return K.setAttribute("color",new $e(k,3)),K.deleteAttribute("uv"),K.index?K.toNonIndexed():K},d=(K,te,le,k,A,H,N,W=f)=>{let ce=new Mt(te-K,k-le,H-A);ce.translate((K+te)/2,(le+k)/2,(A+H)/2),W.push(v(ce,N))},b=new wt,P=new oe(0,1,0),g=(K,te,le,k,A=6,H=le)=>{let N=new oe(...K),W=new oe(...te).sub(N),ce=W.length(),J=new Ze(H,le,ce,A,1);J.applyQuaternion(b.setFromUnitVectors(P,W.normalize())),J.translate((K[0]+te[0])/2,(K[1]+te[1])/2,(K[2]+te[2])/2),f.push(v(J,k))},F=(K,te,le,k,A,H,N=Math.PI)=>{let W=document.createElement("canvas");W.width=512,W.height=Math.round(512*te/K);let ce=W.getContext("2d");le(ce,W.width,W.height);let J=new qt(W);J.colorSpace=_t,J.anisotropy=4;let ie=new Et({map:J,roughness:.6});ie.onBeforeCompile=j=>e(j,t);let ee=new Oe(new vt(K,te),ie);ee.rotation.y=N,ee.position.set(k,A,H),u.add(ee)},I=(K,te,le,k,A,H)=>{K.fillStyle=H,K.font=`700 ${A}px Oswald`,K.textAlign="center",K.textBaseline="middle",K.fillText(te,le,k)};try{await document.fonts.load("700 40px Oswald")}catch{}let m=[],M=(K,te,le)=>m.push([K,te,le]),C="#6f777b",E=33.6,z=[],Z=[],Q=[],se=[],y=[],D=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],G=(K,te,le,k,A,H,N,W)=>{let ce=new oe(...K),J=new oe(...te).sub(ce).cross(new oe(...le).sub(ce)).normalize();for(let[ie,ee]of[[K,k],[te,A],[le,H]])z.push(...ie),Z.push(...ee),Q.push(N.r,N.g,N.b),se.push(W),y.push(J.x,J.y,J.z)},U=(K,te,le,k,A,H,N,W)=>{G(K,te,le,[0,0],[A,0],[A,H],N,W),G(K,le,k,[0,0],[A,H],[0,H],N,W)},V=(K,te,le,k,A,H=0)=>{let N=new Xe(D[T()*D.length|0]).lerp(new Xe("#a39c92"),.35).multiplyScalar(.4+.2*T()),W=1+Math.floor(T()*90),ce=new Xe("#a65a3c").lerp(new Xe("#8a7566"),.35).multiplyScalar(.42+.25*T()),J=K+le,ie=te+k,ee=H+A;U([J,H,te],[K,H,te],[K,ee,te],[J,ee,te],le,A,N,W),U([K,H,te],[K,H,ie],[K,ee,ie],[K,ee,te],k,A,N,W),U([J,H,ie],[J,H,te],[J,ee,te],[J,ee,ie],k,A,N,W);let j=.5,ue=1.1+k*.1,de=te+k/2;if(U([J+j,ee-.1,te-j],[K-j,ee-.1,te-j],[K-j,ee+ue,de],[J+j,ee+ue,de],le,1,ce,-W),U([K-j,ee-.1,ie+j],[J+j,ee-.1,ie+j],[J+j,ee+ue,de],[K-j,ee+ue,de],le,1,ce,-W),G([K,ee,te],[K,ee,ie],[K,ee+ue,de],[0,0],[0,0],[0,0],N,-.5),G([J,ee,ie],[J,ee,te],[J,ee+ue,de],[0,0],[0,0],[0,0],N,-.5),T()<.7){let _=new Xe("#b98d6e"),O=K+le*(.2+.6*T());U([O+1.1,ee,de-.3],[O,ee,de-.3],[O,ee+ue+1.1,de-.3],[O+1.1,ee+ue+1.1,de-.3],1,1,_,-.5)}};for(let[K,te,le,k]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let A=-K*1.55;for(;A<K*1.55;){let H=(8+T()*9)*k;T()>.06&&V(A,K+T()*3,H-.05,12,le*(.72+.5*T()),te),A+=H}}let $=new st;for(let[K,te,le]of[["position",z,3],["uv",Z,2],["color",Q,3],["graine",se,1],["normal",y,3]])$.setAttribute(K,new $e(new Float32Array(te),le));let X=new Et({vertexColors:!0,roughness:.9});X.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(K,t),r(K,46e3)};let Y=new Oe($,X);l||u.add(Y);{let K=[],te=[],k=j=>62*Math.exp(-Math.pow((j+70)/85,2))+36*Math.exp(-Math.pow((j-190)/120,2))+30*Math.exp(-Math.pow((j+330)/130,2))+5*Math.sin(j*.045)+2.6*Math.sin(j*.13+1)+14;for(let j=0;j<=120;j++){let ue=-520+1040*j/120;K.push(ue,-2,232,ue,k(ue)*.55,262,ue,k(ue),310)}for(let j=0;j<120;j++)for(let ue=0;ue<2;ue++){let de=j*3+ue;te.push(de,de+1,de+3,de+3,de+1,de+4)}let A=new st;A.setAttribute("position",new $e(new Float32Array(K),3)),A.setIndex(te),A.computeVertexNormals();let H=[];H.push(v(A,"#5d6147"));let N=(j,ue,de,_,O,L,he)=>d(j,ue,de,_,O,L,he,H),W=-70,ce=78;N(W-16,W+16,ce-8,ce+1,300,318,"#7d7263"),N(W-5,W+12,ce,ce+11,303,313,"#8f8474"),N(W-11,W-5,ce,ce+27,304,312,"#948977");let J=new Ze(.6,3.1,5,10);J.translate(W-8,ce+29.5,308),H.push(v(J,"#c9b48c")),N(W-8.7,W-7.3,ce+32,ce+38,307.3,308.7,"#d9a441");let ie=new Wn(5.2,2);ie.scale(1,1.1,1),ie.translate(W+7,ce+11,308),H.push(v(ie,"#a9a79c"));let ee=new Et({vertexColors:!0,roughness:1,side:Xt});ee.onBeforeCompile=j=>{e(j,t),r(j,12e4)},u.add(new Oe(pt(H),ee))}if(i==="a"){if(!c){let te=new vt(420,32);te.rotateX(-Math.PI/2),te.translate(0,.012,50.2);let le=new Et({map:s,roughness:.9});le.onBeforeCompile=N=>{N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(N,t),r(N,6e4)};let k=new Oe(te,le);if(u.add(k),d(-210,210,0,.14,38.8,39.05,"#8d8479"),d(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let N=[-11.2,-3.6];for(let[J,ie]of[[-80,N[0]-.3],[N[1]+.3,80]]){d(J,ie,0,.42,E-.14,E+.14,"#67625a");let ee=Math.round((ie-J)/2.6);for(let L=0;L<=ee;L++){let he=J+(ie-J)*L/ee;g([he,.3,E],[he,2.9,E],.036,C,8),g([he,2.9,E],[he,3.25,E+.3],.024,C,5)}for(let L of[.5,1.7,2.86])g([J,L,E],[ie,L,E],.018,C,5);for(let L of[.25,.6,.95])g([J,2.9+.35*L,E+.3*L],[ie,2.9+.35*L,E+.3*L],.008,"#8d9397",4);let j=ie-J,ue=new vt(j,2.4),de=ue.attributes.uv;for(let L=0;L<de.count;L++)de.setXY(L,de.getX(L)*j,de.getY(L)*2.4);ue.translate(0,1.68,0),ue.translate((J+ie)/2,0,E);let _=new Et({color:"#8f989c",roughness:.5,transparent:!0,side:Xt,depthWrite:!1});_.onBeforeCompile=L=>{L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(L,t)};let O=new Oe(ue,_);O.renderOrder=20,u.add(O)}for(let J of N)d(J-.3,J+.3,0,3.1,E-.3,E+.3,"#6f675c"),d(J-.37,J+.37,3.1,3.24,E-.37,E+.37,"#7d7467");let W=N[0]+.35,ce=N[1]-.35;for(let J of[.18,1.2,2.55])d(W,ce,J-.05,J+.05,E-.04,E+.04,"#2f4d5e");for(let J of[W,(W+ce)/2,ce])d(J-.05,J+.05,.13,2.6,E-.04,E+.04,"#2f4d5e");for(let J=W+.16;J<ce;J+=.16)g([J,.2,E],[J,2.55,E],.014,"#37596c",5);F(1.5,.9,(J,ie,ee)=>{J.fillStyle="#e7e2d4",J.fillRect(0,0,ie,ee),J.fillStyle="#8a2a1e",J.fillRect(0,0,ie,ee*.34),I(J,"QUAI 3",ie/2,ee*.18,80,"#f2ecdd"),I(J,"ACC\xC8S R\xC9SERV\xC9",ie/2,ee*.55,64,"#23282c"),I(J,"AUX DOCKERS",ie/2,ee*.82,64,"#23282c")},(W+ce)/2+1.9,1.75,E-.06)}let A=-1.6,H=36.2;d(A,A+2.8,0,.16,H,H+2.6,"#67625a"),d(A+.08,A+2.72,.16,1.05,H+.08,H+2.52,"#9c9686"),d(A+.08,A+2.72,2.25,2.55,H+.08,H+2.52,"#9c9686"),d(A-.2,A+3,2.55,2.68,H-.25,H+2.85,"#8a2a1e");for(let N of[A+.08,A+1.36,A+2.62])d(N,N+.1,1.05,2.25,H+.08,H+.18,"#9c9686");d(A+.14,A+2.66,1.05,2.25,H+.12,H+2.48,"#1a1d1f",h),g([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let N=0;N<9;N++)g([-3.2-N*.75,1,37],[-3.95-N*.75,1,37],.045,N%2?"#a52a1c":"#e9e4d8",8);g([-9.9,0,37],[-9.9,.95,37],.05,C);for(let[N,W]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let ce=W<45?1:-1;g([N,0,W],[N,7.2,W],.085,"#3c4448",8,.05),g([N,7.1,W],[N,7.5,W+ce*1.5],.04,"#3c4448",6),d(N-.14,N+.14,7.42,7.54,W+ce*1.35,W+ce*2,"#3c4448"),M(N,7.38,W+ce*1.7)}}let K=(te,le,k)=>{g([te,0,le],[te+.5,k*.72,le],.2,"#4b3a2c",7,.13);for(let A=0;A<4;A++){let H=A*1.57+T();g([te+.5,k*.68,le],[te+.5+Math.cos(H)*1.7,k*.9,le+Math.sin(H)*1.5],.07,"#4b3a2c",5,.04)}for(let A=0;A<34;A++){let H=.45+T()*.65,N=new Wn(H,1),W=N.attributes.position,ce=N.attributes.normal;for(let ee=0;ee<W.count;ee++){let j=Math.round(W.getX(ee)/H*9),ue=Math.round(W.getY(ee)/H*9),de=Math.round(W.getZ(ee)/H*9),_=.72+.5*Math.abs(Math.sin(j*1.7+ue*3.1+de*2.3+A)),O=Math.hypot(j,ue,de)||1;W.setXYZ(ee,W.getX(ee)*_,W.getY(ee)*_*.55,W.getZ(ee)*_),ce.setXYZ(ee,j/O,ue/O+.25,de/O)}let J=T()*6.28,ie=Math.sqrt(T())*2.9;N.translate(te+.5+Math.cos(J)*ie,k*.95+T()*.75-ie*.13,le+Math.sin(J)*ie),f.push(v(N,["#2b361f","#38442a","#434c2c","#323c22"][T()*4|0]))}};a||(K(-29,58.6,9),K(-17.5,59,10.5),K(8.5,58.7,9.6),K(13.5,60,8.4),K(29,58.8,10.2),K(-44,59,9),K(44,59,9.6))}else{let K=ee=>new Promise((j,ue)=>new Vt().load("quai/"+ee+".webp?v=1",de=>{de.colorSpace=Ft,de.wrapS=$t,de.anisotropy=4,j(de)},0,ue)),[te,le]=await Promise.all([K("mur"),K("mur_r")]),k=160,A=4.6,H=[-11.4,-4.2],N=[];for(let[ee,j,ue]of[[-80,H[0],0],[H[1],80,0],[H[0],H[1],3.55]]){let de=new vt(j-ee,A-ue);de.rotateY(Math.PI);let _=de.attributes.uv;de.translate((ee+j)/2,(A+ue)/2,E);for(let O=0;O<_.count;O++)_.setXY(O,(-de.attributes.position.getX(O)+80)/18,de.attributes.position.getY(O)/A);N.push(de)}let W=(ee,j,ue,de)=>{let _=new Mt(j-ee,ue,.3+E-de);_.translate((ee+j)/2,ue/2,(de+E+.3)/2);let O=_.attributes.uv,L=_.attributes.position;for(let he=0;he<O.count;he++)O.setXY(he,(L.getX(he)+L.getZ(he)*.6+ee*2.7)/18,Math.min(.935,L.getY(he)/A));N.push(_)};for(let ee=-77;ee<80;ee+=7.6){let j=ee+.6;j>H[0]-.9&&j<H[1]+.9||W(j-.32,j+.32,4.6,E-.22)}for(let ee of H)W(ee-.32,ee+.32,4.95,E-.26);let ce=new Et({map:te,normalMap:le,normalScale:new Pe(1,1),roughness:.92});ce.onBeforeCompile=ee=>{ee.uniforms.gra={value:s},ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(ee,t)};let J=new Oe(pt(N),ce);u.add(J),d(-80,80,4.6,4.74,E-.12,E+.5,"#6e6658");for(let ee=0;ee<18;ee++){let j=H[0]+.32+ee*(H[1]-H[0]-.64)/18,ue=j+(H[1]-H[0]-.64)/18;d(j+.012,ue-.012,.08,3.5,E+(ee%2?.1:.13),E+.2,"#2c5a63")}for(let ee of[.35,1.8,3.3])d(H[0]+.32,H[1]-.32,ee-.07,ee+.07,E+.03,E+.14,"#264d55");d((H[0]+H[1])/2-.04,(H[0]+H[1])/2+.04,.08,3.5,E,E+.14,"#1e3d44"),g([(H[0]+H[1])/2-.5,1.3,E-.02],[(H[0]+H[1])/2+.5,1.3,E-.02],.03,"#1b1d1f"),F(2.5,.8,(ee,j,ue)=>{ee.fillStyle="#8a2a1e",ee.fillRect(0,0,j,ue),I(ee,"QUAI 3",j/2,ue*.53,120,"#f0e8d6")},(H[0]+H[1])/2,4.08,E-.03);for(let ee of[-16.5,-1.2,6.4,14,21.6]){g([ee,3.75,E],[ee,3.95,E-.55],.025,"#24282a");let j=new Ze(.06,.24,.2,14);j.translate(ee,3.86,E-.6),f.push(v(j,"#24404a")),M(ee,3.76,E-.6)}g([10.9,0,E-.09],[10.9,4.5,E-.09],.06,"#5d4a3a",8),g([-19,0,E-.09],[-19,4.5,E-.09],.06,"#5d4a3a",8);let ie=(ee,j,ue)=>{for(let de=0;de<ue;de++){let _=de*.15,O=(T()-.5)*.08;for(let L=0;L<6;L++)d(ee+O+L*.205,ee+O+L*.205+.15,_+.12,_+.145,j,j+.8,"#8a6a45");for(let L of[0,.36,.7])d(ee+O,ee+O+1.18,_+.02,_+.12,j+L,j+L+.09,"#6f5435")}};ie(2.2,32.55,7),ie(3.6,32.5,4)}let re=n.clone();re.onBeforeCompile=n.onBeforeCompile;let B=new Oe(pt(f.length?f:[v(new Mt(.01,.01,.01),"#000")]),re);if(B.castShadow=B.receiveShadow=!0,u.add(B),h.length){let K=new Et({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});K.onBeforeCompile=te=>e(te,t),u.add(new Oe(pt(h),K))}if(m.length){let K=m.map(([te,le,k])=>{let A=new Wn(i==="a"?.16:.1,1);return A.scale(1,.45,1),A.translate(te,le,k),v((A.index,A),"#ffffff")});u.add(new Oe(pt(K),new Ot({color:new Xe(6,3.6,1.5)})))}return u.children.forEach(K=>{K.material.isMeshStandardMaterial&&K!==Y&&(K.receiveShadow=!0)}),Y.renderOrder=2,u}var ut=33.6,Nn=[-11.2,-3.6];async function Ad({leger:i,cube:e,usure:t,grain:n}){let r=new ft,s=[],o=[],c=new Xe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(U,V,$=0)=>{let X=U.attributes.position.count,Y=new Float32Array(X*4);c.set(V);for(let re=0;re<X;re++)Y.set([c.r,c.g,c.b,$],re*4);return U.setAttribute("peint",new $e(Y,4)),U.deleteAttribute("uv"),U.index?U.toNonIndexed():U},f=(U,V,$,X,Y,re,B,K=0)=>{let te=new Mt(V-U,X-$,re-Y);te.translate((U+V)/2,($+X)/2,(Y+re)/2),s.push(u(te,B,K))},h=new wt,p=new oe(0,1,0),x=(U,V,$,X,Y=6,re=0)=>{let B=new oe(...U),K=new oe(...V).sub(B),te=K.length(),le=new Ze($,$,te,Y,1);le.applyQuaternion(h.setFromUnitVectors(p,K.normalize())),le.translate((U[0]+V[0])/2,(U[1]+V[1])/2,(U[2]+V[2])/2),s.push(u(le,X,re))},T=U=>new Promise((V,$)=>new Vt().load("quai/"+U+".webp?v=1",X=>{X.colorSpace=Ft,X.wrapS=$t,X.anisotropy=4,V(X)},0,$)),[v,d]=await Promise.all([T("mur"),T("mur_r")]),b=(U,V,$,X,Y,re,B,K=0,te=.018)=>{let le=V-U,k=X-$,A=re-Y,H=[],N=[],W=[],ce=(ue,de,_,O,L,he,R)=>{let fe=H.length/3;for(let[ye,Me]of[[0,0],[1,0],[1,1],[0,1]])H.push(ue[0]+de[0]*O*ye+_[0]*L*Me,ue[1]+de[1]*O*ye+_[1]*L*Me,ue[2]+de[2]*O*ye+_[2]*L*Me),N.push(he+O*ye/18,R+L*Me/4.6);W.push(fe,fe+1,fe+2,fe,fe+2,fe+3)},J=K*.42/4.6+5e-4,ie=te;ce([V-ie,$,Y],[-1,0,0],[0,1,0],le-2*ie,k-ie,B,J),ce([U+ie,$,re],[1,0,0],[0,1,0],le-2*ie,k-ie,B+.21,J),ce([U,$,Y+ie],[0,0,1],[0,1,0],A-2*ie,k-ie,B+.37,J),ce([V,$,re-ie],[0,0,-1],[0,1,0],A-2*ie,k-ie,B+.55,J),ce([V-ie,X,Y+ie],[-1,0,0],[0,0,1],le-2*ie,A-2*ie,B+.1,J+.006);let ee=(ue,de,_,O)=>{let L=H.length/3;for(let he of[ue,de,_,O])H.push(...he),N.push(B+(he[0]+he[2])/18,J+Math.min(.08,(he[1]-$)/4.6));W.push(L,L+1,L+2,L,L+2,L+3)};ee([V-ie,X-ie,Y],[U+ie,X-ie,Y],[U+ie,X,Y+ie],[V-ie,X,Y+ie]),ee([U+ie,$,Y],[U,$,Y+ie],[U,X-ie,Y+ie],[U+ie,X-ie,Y]),ee([V,$,Y+ie],[V-ie,$,Y],[V-ie,X-ie,Y],[V,X-ie,Y+ie]),ee([U,X-ie,re-ie],[U,X-ie,Y+ie],[U+ie,X,Y+ie],[U+ie,X,re-ie]),ee([V,X-ie,Y+ie],[V,X-ie,re-ie],[V-ie,X,re-ie],[V-ie,X,Y+ie]);let j=new st;j.setAttribute("position",new $e(new Float32Array(H),3)),j.setAttribute("uv",new $e(new Float32Array(N),2)),j.setIndex(W),j.computeVertexNormals(),o.push(j)},P=new Et({map:v,normalMap:d,normalScale:new Pe(1.2,1.2),side:Xt,roughness:.94});P.onBeforeCompile=U=>{U.uniforms.gra={value:n},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(U,e)};let g=[[Nn[0]-.62,Nn[0]],[Nn[1],Nn[1]+.62]];g.forEach(([U,V],$)=>{f(U+.02,V-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),b(U-.06,V+.06,0,.34,ut-.38,ut+.38,.11+$*.3,0,.03);{let X=$?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],Y=.34;X.forEach((re,B)=>{let K=()=>l()*.018;b(U+K(),V-K(),Y,Y+re-.004-l()*.006,ut-.31+K(),ut+.31-K(),.07+B*.173+$*.41,B%3,.012+l()*.022),Y+=re})}b(U-.09,V+.09,3.14,3.27,ut-.41,ut+.41,.5+$*.2,1,.03),b(U+.03,V-.03,3.27,3.36,ut-.28,ut+.28,.8+$*.1,2,.04)});let F=[[-46,g[0][0]],[g[1][1],46]];for(let[U,V]of F){f(U,V,.02,.45,ut-.13,ut+.13,"#2e2a24");let $=Math.round((V-U)/1.5);for(let Y=0;Y<$;Y++){let re=U+(V-U)*Y/$;b(re+.003,re+(V-U)/$-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let X=Math.round((V-U)/1.1);for(let Y=0;Y<X;Y++){let re=U+(V-U)*Y/X;b(re+.003,re+(V-U)/X-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let I=new Oe(pt(o),P);r.add(I);let m="#59626a",M="#043650",C="#14181a",E=(U,V)=>{let $=new vt(V-U,2.42,Math.ceil((V-U)/.65),4),X=$.attributes.position,Y=$.attributes.uv,re=V-U;for(let B=0;B<X.count;B++){let K=X.getX(B)+(U+V)/2,te=X.getY(B)+1.7,le=K*1.31%1,k=Math.sin(Math.PI*(te-.49)/2.42)*(.035+.03*Math.sin(K*.83)+.02*Math.sin(K*2.1));Y.setXY(B,K,te+.012*Math.sin(K*1.3)),X.setXYZ(B,K,te,ut+k)}return $.computeVertexNormals(),$},z=[];for(let[U,V]of F){let $=Math.round((V-U)/2.6),X=(V-U-.1)/$;for(let Y=0;Y<=$;Y++){let re=U+.05+X*Y,B=(l()-.5)*.02;x([re,.44,ut-.02],[re+B,2.93,ut-.02],.032,m,10),x([re+B,2.92,ut-.02],[re+B,3.28,ut-.3],.02,m,8);let K=new zt(.034,10,6);K.translate(re+B,2.935,ut-.02),s.push(u(K,m)),f(re-.07,re+.07,.47,.485,ut-.1,ut+.08,m);for(let te of[.62,1.15,1.7,2.25,2.8])f(re-.037,re+.037,te-.012,te+.012,ut-.057,ut+.02,"#747d84");Y%4===2&&x([re,2.5,ut],[re+1.05,.5,ut+.02],.02,m,8)}for(let Y of[.56,1.7,2.86])x([U,Y,ut+.012],[V,Y,ut+.012],.0065,"#7c858b",5);for(let Y of[.18,.58,.98]){let re=2.92+.36*Y,B=ut-.02-.28*Y;for(let K=0;K<$;K++){let te=U+.05+X*K;for(let le=0;le<4;le++){let k=A=>-.2*A*(1-A);x([te+X*le/4,re+k(le/4),B],[te+X*(le+1)/4,re+k((le+1)/4),B],.0045,"#6a7076",4)}if(Math.abs(te)<24)for(let le=0;le<12;le++){let k=(le+.5)/12,A=te+X*k,H=re-.05*4*k*(1-k);x([A-.018,H-.022,B],[A+.018,H+.022,B],.0028,"#6a7076",3),x([A+.016,H-.018,B-.014],[A-.016,H+.018,B+.014],.0028,"#6a7076",3)}}}z.push(E(U+.02,V-.02))}let Z=new Et({color:"#656e75",roughness:.5,transparent:!0,side:Xt,depthWrite:!1});Z.onBeforeCompile=U=>{U.uniforms.usu={value:t},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(U,e)};let Q=new Oe(pt(z),Z);Q.renderOrder=20,r.add(Q);{let U=Nn[0]+.06,V=Nn[1]-.06,$=ut-.02,X=.16,Y=2.72;f(U-7,V,0,.022,$-.03,$+.03,"#3a3330"),f(U,V,X,X+.14,$-.05,$+.05,M,1),f(U,V,Y-.08,Y,$-.04,$+.04,M,1),f(U,V,1.18,1.24,$-.03,$+.03,M,1);for(let B of[U,U+(V-U)/3,U+(V-U)*2/3,V-.08])f(B,B+.08,X+.14,Y-.08,$-.04,$+.04,M,1);let re=Math.round((V-U)/.125);for(let B=1;B<re;B++){let K=U+.04+(V-U-.08)*B/re;f(K-.011,K+.011,X+.14,Y+.17,$-.011,$+.011,M,1);let te=new Ze(.001,.0165,.08,4);te.rotateY(Math.PI/4),te.translate(K,Y+.21,$),s.push(u(te,M,1))}for(let B=0;B<3;B++){let K=U+(V-U)*B/3+.08,te=U+(V-U)*(B+1)/3;x([K,X+.14,$+.035],[te,1.18,$+.035],.014,M,6,1)}for(let B of[U+.9,V-.9]){let K=new Ze(.085,.085,.05,20);K.rotateX(Math.PI/2),K.translate(B,.105,$),s.push(u(K,C)),f(B-.13,B+.13,.13,.2,$-.045,$+.045,M,1)}f(V-.3,V-.06,1.02,1.4,$-.07,$+.07,"#20282c",1),x([V-.2,1.28,$-.07],[V-.2,1.28,$-.13],.011,"#8a8f92",8),x([V-.2,1.28,$-.125],[V-.33,1.28,$-.125],.011,"#8a8f92",8);for(let B of[2.45])f(Nn[1]-.02,Nn[1]+0,B-.2,B+.2,$-.1,$+.1,m);for(let[B,K]of g){let te=(B+K)/2;x([te,2.62,ut-.31],[te,2.62,ut-.47],.016,C,8),f(te-.03,te+.03,2.54,2.7,ut-.325,ut-.305,C);let le=new Ze(.03,.15,.11,18);le.translate(te,2.66,ut-.5),s.push(u(le,C))}}let se=new Et({roughness:.5});se.onBeforeCompile=U=>{U.uniforms.usu={value:t},U.uniforms.gra={value:n},U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(U,e)};let y=new Oe(pt(s),se);r.add(y);try{await document.fonts.load("700 40px Oswald")}catch{}let D=(U,V,$,X,Y,re)=>{let B=document.createElement("canvas");B.width=640,B.height=Math.round(640*V/U);let K=B.getContext("2d"),te=B.width,le=B.height;re(K,te,le);let k=3,A=()=>(k=k*16807%2147483647)/2147483647;for(let ce=0;ce<46;ce++){let J=A()*te,ie=20+A()*le*.5,ee=K.createLinearGradient(0,0,0,ie);ee.addColorStop(0,`rgba(60,38,22,${.05+.14*A()})`),ee.addColorStop(1,"rgba(60,38,22,0)"),K.save(),K.translate(J,A()<.6?0:A()*le*.6),K.fillStyle=ee,K.fillRect(0,0,1+A()*5,ie),K.restore()}for(let[ce,J]of[[22,22],[te-22,22],[22,le-22],[te-22,le-22]]){let ie=K.createRadialGradient(ce,J+4,3,ce,J+6,26);ie.addColorStop(0,"rgba(74,30,12,.95)"),ie.addColorStop(1,"rgba(74,30,12,0)"),K.fillStyle=ie,K.fillRect(ce-28,J-22,56,60),K.fillStyle="#4a4f52",K.beginPath(),K.arc(ce,J,8,0,7),K.fill()}for(let ce=0;ce<9;ce++){let J=A()<.5?A()*14:te-A()*14,ie=A()*le;K.fillStyle="#3b2115",K.beginPath(),K.ellipse(J,ie,3+A()*9,2+A()*7,A()*3,0,7),K.fill()}let H=new qt(B);H.colorSpace=_t,H.anisotropy=8;let N=new Et({map:H,color:"#8c8c8c",roughness:.8});N.onBeforeCompile=ce=>i(ce,e);let W=new Oe(new vt(U,V),N);W.rotation.y=Math.PI,W.position.set($,X,Y),W.receiveShadow=!0,r.add(W)},G=(U,V,$,X,Y,re,B=2)=>{U.fillStyle=re,U.font=`700 ${Y}px Oswald`,U.letterSpacing=B+"px",U.textAlign="center",U.textBaseline="middle",U.fillText(V,$+B/2,X)};D(1.35,.9,(Nn[0]+Nn[1])/2,1.82,ut-.075,(U,V,$)=>{U.fillStyle="#d9d3c2",U.fillRect(0,0,V,$),U.fillStyle="#7c2018",U.fillRect(0,0,V,$*.4),U.strokeStyle="#22282c",U.lineWidth=7,U.strokeRect(9,9,V-18,$-18),G(U,"QUAI 3",V/2,$*.22,128,"#ece5d3",6),G(U,"ACC\xC8S R\xC9SERV\xC9",V/2,$*.56,70,"#22282c",3),G(U,"AUX DOCKERS",V/2,$*.79,70,"#22282c",3)}),D(.46,.46,g[1][0]+.31,1.72,ut-.322,(U,V,$)=>{U.fillStyle="#b7862a",U.fillRect(0,0,V,$),U.strokeStyle="#1c1e1f",U.lineWidth=18,U.strokeRect(20,20,V-40,$-40),G(U,"DANGER",V/2,$*.27,128,"#1c1e1f",4),G(U,"ENGINS EN",V/2,$*.55,92,"#1c1e1f",3),G(U,"MAN\u0152UVRE",V/2,$*.76,92,"#1c1e1f",3)});{let U=g.map(([V,$])=>{let X=new zt(.052,12,8);return X.translate((V+$)/2,2.575,ut-.5),X});r.add(new Oe(pt(U),new Ot({color:new Xe(7,4.2,1.8)})))}{let U=new vt(92,.9);U.rotateX(-Math.PI/2),U.translate(0,.012,ut-.42);let V=new Ot({color:"#0c0906",transparent:!0,depthWrite:!1});V.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Nn[0].toFixed(2)},wP.x)*step(wP.x,${Nn[1].toFixed(2)}));`)};let $=new Oe(U,V);$.renderOrder=12,r.add($)}return I.castShadow=I.receiveShadow=y.castShadow=y.receiveShadow=Q.receiveShadow=!0,r}var Dc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],Nc=33.75,_v=38.9,si=39.2,os=55.4,Uc=6.9,Td=i=>i>0?38.35:56.15,Ed=1.75;async function Rd({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new ft,o=[],c=[],a=new Xe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(y,D,G=0)=>{let U=y.attributes.position.count,V=new Float32Array(U*4);a.set(D);for(let $=0;$<U;$++)V.set([a.r,a.g,a.b,G],$*4);return y.setAttribute("peint",new $e(V,4)),y.deleteAttribute("uv"),y.index?y.toNonIndexed():y},h=(y,D,G,U,V,$,X,Y=0,re=o)=>{let B=new Mt(D-y,U-G,$-V);B.translate((y+D)/2,(G+U)/2,(V+$)/2),re.push(f(B,X,Y))},p=new wt,x=new oe(0,1,0),T=(y,D,G,U,V=8,$=0,X=G)=>{let Y=new oe(...y),re=new oe(...D).sub(Y),B=re.length(),K=new Ze(X,G,B,V,1);K.applyQuaternion(p.setFromUnitVectors(x,re.normalize())),K.translate((y[0]+D[0])/2,(y[1]+D[1])/2,(y[2]+D[2])/2),o.push(f(K,U,$))},v=await new Promise((y,D)=>new Vt().load("quai/route.webp?v=1",G=>{G.colorSpace=Ft,G.wrapS=G.wrapT=$t,G.anisotropy=4,y(G)},0,D)),d=new vt(900,110);d.rotateX(-Math.PI/2),d.translate(0,0,Nc+55);let b=new Et({map:r,roughness:.9});b.onBeforeCompile=y=>{y.uniforms.rou={value:v},y.uniforms.lam={value:Dc.map(([D,G])=>new Pe(D,Td(G)+G*Ed))},y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${Dc.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${si.toFixed(2)},${si.toFixed(2)}+w.y,z)*smoothstep(${os.toFixed(2)}+w.y,${os.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${si.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((si+os)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${si.toFixed(2)})*3.2)+exp(-max(0.,${os.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${Nc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(Nc+.35).toFixed(2)})*1.9)*step(${(Nc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${Dc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(Uc*Uc).toFixed(1)}/(r2+${(Uc*Uc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(y,e),t(y,6e4)};let P=new Oe(d,b);s.add(P);let g="#4f4a42",F=(y,D)=>{for(let G=-90;G<90;G+=1){let U=y<45&&G>-12&&G<-3,V=U?.035:.15;if(Math.abs(G)>46&&G%2)continue;let $=Math.abs(G)>46?2:1;h(G+.004,G+$-.004,-.02,V+(u()-.5)*.008,y+(u()-.5)*.012,D,a.set(g).multiplyScalar(.8+.4*u()).getStyle())}};F(_v,si),F(os,os+.3);let I=(y,D,G)=>{let U=new Ze(G,G,.012,28);U.translate(y,.004,D),o.push(f(U,"#1b1c1d"));let V=new Ze(G*.82,G*.82,.004,28);V.translate(y,.012,D),o.push(f(V,"#2c2e2f"));for(let $=-3;$<4;$++)h(y-G*.72,y+G*.72,.012,.018,D+$*G*.2-.012,D+$*G*.2+.012,"#1a1b1c")};I(-1.4,43.2,.36),I(12.2,50.8,.36),I(-17,45,.36);for(let y of[-2.2,15.5,-20.5]){h(y,y+.75,0,.01,si+.02,si+.4,"#151617");for(let D=0;D<9;D++)h(y+.04+D*.08,y+.065+D*.08,.008,.02,si+.05,si+.37,"#2e3031")}let m="#1d3a36",M=[],C=[];Dc.forEach(([y,D])=>{let G=Td(D),U=0;T([y,U,G],[y,U+.14,G],.17,m,14,1,.15),T([y,.14,G],[y,1.1,G],.105,m,14,1,.098),T([y,1.1,G],[y,1.16,G],.115,m,14,1,.1),T([y,1.16,G],[y,6.2,G],.078,m,12,1,.05);for(let K of[2.9,6.1])T([y,K,G],[y,K+.05,G],.082,m,12,1);h(y-.055,y+.055,.42,.78,G-.108*D-.012,G-.108*D+.012,"#16302c",1);let V=new Ln([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([K,te])=>new oe(y,te,G+D*K))),$=new vi(V,18,.036,8);o.push(f($,m,1)),T([y,6.45,G+D*.03],[y,7.24,G+D*.62],.014,m,6,1);let X=G+D*Ed,Y=new Ze(.07,.23,.2,18);Y.scale(.9,1,1.35),Y.translate(y,7.24,X),o.push(f(Y,m,1));let re=new Ze(.24,.24,.03,18);re.scale(.9,1,1.35),re.translate(y,7.13,X),o.push(f(re,"#12211f",1));let B=new zt(.17,16,8);B.scale(.9,.42,1.35),B.translate(y,7.11,X),C.push(B),M.push([y,7.08,X])});{let V="#625c4d",$="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,V,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,$,1);for(let Y of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let re of[35,37.3-.07])h(Y,Y+.07,1.06,2.3,re,re+.07,V,1);for(let Y of[-1.9,.9-.07])h(Y,Y+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,V,1);h(-1.9,.9,2.22,2.42,35,37.3,V,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,$,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let Y=0;Y<14;Y++)h(-1.9-.25+Y*.245,-1.9-.2+Y*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");T([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[Y,re,B,K]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(Y,re,1.06,2.22,B,K,"#ffffff",0,c);for(let Y of[-1.9+.03,.9-.036])h(Y,Y+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let X=new zt(.07,10,6);X.scale(1.6,.5,1),X.translate((-1.9+.9)/2,2.18,(35+37.3)/2),C.push(X)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let U=0;U<16;U++)h(-2.75-.1-(U+1)*.5,-2.75-.1-U*.5,.87,.97,37.9-.2,37.9-.16,U%2?"#a39f92":"#7d160d",1);let G=-2.75-8.2;T([G,0,37.9-.18],[G,.84,37.9-.18],.03,"#2b2e30");for(let U of[1,-1])T([G,.84,37.9-.18],[G,1,37.9-.18+U*.07],.014,"#2b2e30")}for(let y=-26;y<27;y+=1.9){if(y>-13&&y<-2.2||Math.abs(y-2.5)<.8||Math.abs(y+13.5)<.8||Math.abs(y-18.5)<.8)continue;T([y,0,38.62],[y,.86,38.62],.04,"#14191b",10,1),T([y,.86,38.62],[y,.9,38.62],.052,"#14191b",10,1);let D=new zt(.05,10,6);D.translate(y,.92,38.62),o.push(f(D,"#14191b",1)),T([y,.7,38.62],[y,.745,38.62],.042,"#8f8b80",10)}let E=new Et({roughness:.5});E.onBeforeCompile=y=>{y.uniforms.usu={value:n},y.uniforms.gra={value:r},y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(y,e),t(y,6e4)};let z=new Oe(pt(o),E);s.add(z);let Z=new Et({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});Z.onBeforeCompile=y=>i(y,e);let Q=new Oe(pt(c),Z);Q.renderOrder=15,s.add(Q);let se=y=>pt(y.map(D=>(D=D.index?D.toNonIndexed():D,D.deleteAttribute("uv"),D)));s.add(new Oe(se(C),new Ot({color:new Xe(7,4.1,1.7)})));{let y=M.map(([U,V,$])=>{let X=new vt(2.6,2.6);return X.rotateY(Math.PI),X.translate(U,V,$-.25),X}),D=new Ot({color:new Xe(1,.5,.18),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1});D.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let G=new Oe(pt(y),D);G.renderOrder=16,s.add(G)}return P.receiveShadow=z.receiveShadow=z.castShadow=!0,s}var as=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Cd({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new ft,c=(g,F)=>new Promise((I,m)=>new Vt().load("quai/"+g+".webp?v=2",M=>{M.colorSpace=_t,F&&(M.wrapS=M.wrapT=nn),M.anisotropy=F?2:1,I(M)},0,m)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new Lt({map:l});u.onBeforeCompile=g=>{i(g,t),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(g,6e4)};let f=new Lt({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=g=>{i(g,t),g.uniforms.tps=s,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(g,6e4)};let h=29,p=()=>(h=h*16807%2147483647)/2147483647,x=()=>p()*2-1,T=(g,F,I,m,M=1,C=.7)=>{let E=new Ln(g.map(X=>new oe(...X))),z=Math.max(4,g.length*3),Z=F>.12?11:6,Q=[],se=[],y=[],D=[],G=[],U=E.computeFrenetFrames(z,!1),V=E.getLength();for(let X=0;X<=z;X++){let Y=X/z,re=E.getPointAt(Y),B=(F+(I-F)*Math.pow(Y,.8))*(1+(F>.2?.75*Math.exp(-Y*16):0));for(let K=0;K<=Z;K++){let te=K/Z*6.2832,le=U.normals[X].clone().multiplyScalar(Math.cos(te)).addScaledVector(U.binormals[X],Math.sin(te)),k=F>.15?1+.05*Math.sin(te*3+Y*9)+.04*Math.sin(te*5-Y*13):1;Q.push(re.x+le.x*B*k,re.y+le.y*B*k,re.z+le.z*B*k),y.push(le.x,le.y,le.z),se.push(K/Z*Math.max(1,Math.round(F*6)),Y*V*.42),D.push(M+(C-M)*Y)}}for(let X=0;X<z;X++)for(let Y=0;Y<Z;Y++){let re=X*(Z+1)+Y,B=re+Z+1;G.push(re,re+1,B,B,re+1,B+1)}let $=new st;$.setAttribute("position",new $e(new Float32Array(Q),3)),$.setAttribute("normal",new $e(new Float32Array(y),3)),$.setAttribute("uv",new $e(new Float32Array(se),2)),$.setAttribute("om",new $e(new Float32Array(D),1)),$.setIndex(G),m.push($)},v=g=>{let F=[],I=[],m=[],M=[],C=[],E=[],z=[11.2,10,12.1][g],Z=[.9,-1.3,.5][g],Q=z*.64,se=[5.2,4.7,5.7][g],D=[Z*1.15*.86,Q,Z*.18];T([[0,-.1,0],[Z*.1,Q*.25,.05],[Z*.46,Q*.55,-.08],[Z*.8,Q*.82,.1],D],.3,.19,F,.75,.95);let G=[],U=[5,4,6][g];for(let K=0;K<U;K++){let te=K/U*6.283+p()*.6,le=se*(.38+.14*p()),k=[D[0]+Math.cos(te)*le,z*.865+p()*.3,D[2]+Math.sin(te)*le];T([[D[0]+x()*.03,Q-.35,D[2]],[D[0]+Math.cos(te)*le*.3,Q+(k[1]-Q)*.42,D[2]+Math.sin(te)*le*.3],[D[0]+Math.cos(te)*le*.68,Q+(k[1]-Q)*.8,D[2]+Math.sin(te)*le*.68],k],.125,.055,F,.85,.5);for(let A=0;A<4;A++){let H=te+(A-1.5)*.42+x()*.15,N=se*(.66+.24*p()),W=[D[0]+Math.cos(H)*N,z*.895+x()*.16-N/se*.25,D[2]+Math.sin(H)*N];T([[D[0]+Math.cos(te)*le*.62,Q+(k[1]-Q)*.74,D[2]+Math.sin(te)*le*.62],[(k[0]+W[0])/2,(k[1]+W[1])/2-.12,(k[2]+W[2])/2],W],.05,.018,F,.55,.35),G.push(W)}G.push(k)}let V=[];for(let K of G)V.push([K[0],K[1]+.28,K[2],.85+p()*.35]);for(let K=0;K<30;K++){let te=K*2.39996,le=Math.sqrt((K+.5)/30)*se*.86;V.push([D[0]+Math.cos(te)*le+x()*.25,z-.25-le/se*(le/se)*.55+p()*.22,D[2]+Math.sin(te)*le+x()*.25,.8+p()*.42])}let $=new oe,X=new oe,Y=new oe,re=new oe;for(let[K,te,le,k]of V){let A=Math.round(17*k);for(let H=0;H<A;H++){let N=1-1.62*(H+.5)/A,W=Math.sqrt(Math.max(0,1-N*N)),ce=H*2.39996+K*3;re.set(Math.cos(ce)*W,N,Math.sin(ce)*W);let J=K+re.x*k*.72,ie=te+re.y*k*.4,ee=le+re.z*k*.72;Y.copy(re),Y.x+=x()*.5,Y.y+=.25+x()*.4,Y.z+=x()*.5,Y.normalize(),$.set(x(),x()*.5,x()).cross(Y).normalize(),X.copy(Y).cross($);let j=k*(.46+.2*p()),ue=p()*4|0,de=ue%2*.5+.004,_=(ue>>1)*.5+.004,O=I.length/3,L=(J-D[0])/se,he=(ee-D[2])/se,R=Math.min(1,Math.hypot(L,he)),fe=Math.min(1,Math.max(.05,.3+.52*re.y+.25*R+(ie-z*.93)*.22));for(let[ye,Me]of[[-1,-1],[1,-1],[1,1],[-1,1]]){I.push(J+($.x*ye+X.x*Me)*j,ie+($.y*ye+X.y*Me)*j,ee+($.z*ye+X.z*Me)*j);let xe=new oe(re.x*.8+L*.5+($.x*ye+X.x*Me)*.35,re.y*.75+.35+($.y*ye+X.y*Me)*.35,re.z*.8+he*.5+($.z*ye+X.z*Me)*.35).normalize();m.push(xe.x,xe.y,xe.z),M.push(de+(ye+1)/2*.492,_+(Me+1)/2*.492),C.push(Math.min(1,Math.max(.03,fe+Me*.04)))}E.push(O,O+1,O+2,O,O+2,O+3)}}let B=new st;return B.setAttribute("position",new $e(new Float32Array(I),3)),B.setAttribute("normal",new $e(new Float32Array(m),3)),B.setAttribute("uv",new $e(new Float32Array(M),2)),B.setAttribute("om",new $e(new Float32Array(C),1)),B.setIndex(E),[pt(F),B]},d=new je,b=new wt,P=new oe(0,1,0);for(let g=0;g<3;g++){let F=as.filter(M=>M[2]===g),[I,m]=v(g);for(let[M,C]of[[I,u],[m,f]]){let E=new on(M,C,F.length);F.forEach(([z,Z,,Q,se],y)=>{d.compose(new oe(z,0,Z),b.setFromAxisAngle(P,se),new oe(Q,Q,Q)),E.setMatrixAt(y,d)}),E.frustumCulled=!1,E.renderOrder=C===f?3:2,o.add(E)}}{let g=[];for(let[C,E]of as){let z=(Z,Q,se,y,D)=>{let G=new Mt(Q-Z,D,y-se);G.translate((Z+Q)/2,D/2,(se+y)/2),g.push(G)};for(let Z of[-1,1]){z(C-.85,C+.85,E+Z*.85-.05,E+Z*.85+.05,.03),z(C+Z*.85-.05,C+Z*.85+.05,E-.85,E+.85,.03);for(let Q=0;Q<5;Q++)z(C+Z*(.38+Q*.1)-.018,C+Z*(.38+Q*.1)+.018,E-.8,E+.8,.022)}}let F=new Et({color:"#1c2022",roughness:.7});F.onBeforeCompile=C=>{e(C,t),n(C,6e4)},o.add(new Oe(pt(g),F));let I=as.map(([C,E,,z])=>{let Z=new vt(11*z,7);return Z.rotateX(-Math.PI/2),Z.translate(C+.8,.016,E+1.1),Z}),m=new Ot({color:"#0a0805",transparent:!0,depthWrite:!1});m.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let M=new Oe(pt(I),m);M.renderOrder=11,o.add(M)}return o}var yv=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function Fc(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],p=i[u*3+1]-i[l*3+1],x=i[u*3+2]-i[l*3+2],T=i[f*3]-i[l*3],v=i[f*3+1]-i[l*3+1],d=i[f*3+2]-i[l*3+2],b=p*d-x*v,P=x*T-h*d,g=h*v-p*T,F=(i[l*3]+i[u*3]+i[f*3])/3,I=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,m=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!yv.some(([E,z])=>b*(E-F)+P*(1.7-I)+g*(z-m)>0))continue;let M=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),C=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);M>n&&(C-1.7)/M<=.14||r.push([l,u,f,m])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let p=0;p<f;p++)o[h].push(u[l*f+p])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function cs(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],p=t[l+6]-t[l],x=t[l+7]-t[l+1],T=t[l+8]-t[l+2],v=f*T-h*x,d=h*p-u*T,b=u*x-f*p,P=!1;for(let[g,F]of s)for(let I of[.3,1.72])if(v*(g-t[l])+d*(I-t[l+1])+b*(F-t[l+2])>0){P=!0;break}if(P){let g=(t[l]+t[l+3]+t[l+6])/3,F=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-g,g-19.6),Math.max(0,-F,F-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],p)=>f.set(l.array.subarray(h*u,h*u+u),p*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Pd=66;async function Id({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=k=>k[o()*k.length|0],l=new Xe,u=(k,A=nn,H)=>new Promise((N,W)=>new Vt().load(k,ce=>{ce.colorSpace=H?_t:Ft,ce.wrapS=ce.wrapT=A,ce.anisotropy=2,N(ce)},0,W)),[f,h]=await Promise.all([u("tex/tuiles.jpg",nn,1),u("quai/mur.webp?v=1",$t)]),p=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let x=document.createElement("canvas");x.width=1024,x.height=512;{let k=x.getContext("2d");k.fillStyle="#777",k.fillRect(0,0,1024,512),p.forEach(([A,H,N],W)=>{let ce=W%2*512,J=(W>>1)*128;k.fillStyle=H,k.fillRect(ce,J,512,128),k.strokeStyle=N,k.globalAlpha=.5,k.lineWidth=4,k.strokeRect(ce+12,J+12,488,104),k.globalAlpha=1,k.fillStyle=N,k.font="700 74px Oswald",k.letterSpacing="5px",k.textAlign="center",k.textBaseline="middle",k.fillText(A,ce+258,J+69,452);for(let ie=0;ie<26;ie++)k.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,k.fillRect(ce+o()*512,J+o()*60,1+o()*4,30+o()*70)})}let T=new qt(x);T.colorSpace=_t,T.anisotropy=4;let v=[],d=[],b=[],P=[],g=[],F=[],I=(k,A,H,N,W,ce,J,ie,ee=0)=>{let j=v.length/3;l.set(J),[k,A,H,N].forEach((ue,de)=>{v.push(...ue),d.push(...W),b.push(...ce[de]),P.push(l.r,l.g,l.b),g.push(ie,ee)}),F.push(j,j+1,j+2,j,j+2,j+3)},m=(k,A,H=0,N=0)=>[[H,N],[H+k,N],[H+k,N+A],[H,N+A]],M=(k,A,H,N,W,ce,J,ie,ee)=>I([A,H,W],[k,H,W],[k,N,W],[A,N,W],[0,0,-1],ee||m(A-k,N-H,-A,H),ce,J,ie),C=(k,A,H,N,W,ce,J,ie,ee=0,j)=>{M(k,A,H,N,W,J,ie,ee,j);let ue=ce-W,de=N-H;I([k,H,W],[k,H,ce],[k,N,ce],[k,N,W],[-1,0,0],m(ue,de),J,ie,ee),I([A,H,ce],[A,H,W],[A,N,W],[A,N,ce],[1,0,0],m(ue,de),J,ie,ee),I([A,N,W],[k,N,W],[k,N,ce],[A,N,ce],[0,1,0],m(A-k,ue),J,ie,ee),I([k,H,W],[A,H,W],[A,H,ce],[k,H,ce],[0,-1,0],m(A-k,ue),J,ie,ee)},E=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],z=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],Z="#756b5a",Q="#14171a",se="#4a5054",y=(k,A,H,N,W,ce,J,ie)=>{let ee=1+(o()*997|0),j=o();M(k-H/2,k+H/2,A,A+N,W-.012,"#ffffff",2,ee,m(1,1));let ue=.13,de=W-.055;C(k-H/2-ue,k-H/2,A-.02,A+N+ue,de,W,J,1),C(k+H/2,k+H/2+ue,A-.02,A+N+ue,de,W,J,1),C(k-H/2,k+H/2,A+N,A+N+ue,de,W,J,1),C(k-H/2-ue-.06,k+H/2+ue+.06,A-.11,A-.02,W-.16,W,J,1),ie>1&&j>.5&&C(k-.14,k+.14,A+N+.01,A+N+ue+.07,W-.1,W,J,1);let _=o(),O=H/2;if(_<.52)for(let L of[-1,1]){let he=k+L*(H/2+.05),R=k+L*(H/2+.05+O),fe=o()<.25?.16:.03;I([Math.max(he,R),A,W-.07-(R>he?fe:0)],[Math.min(he,R),A,W-.07-(R>he?0:fe)],[Math.min(he,R),A+N,W-.07-(R>he?0:fe)],[Math.max(he,R),A+N,W-.07-(R>he?fe:0)],[L*.1*(fe>.1?2:0),0,-1],m(O,N),ce,3,ee),I([Math.max(he,R),A,W-.06],[Math.max(he,R),A,W-.06],[Math.max(he,R),A+N,W-.06],[Math.max(he,R),A+N,W-.06],[1,0,0],m(.04,N),ce,3,ee)}else if(_<.8)for(let L of[0,1])M(k-H/2+L*O+.012,k-H/2+(L+1)*O-.012,A+.01,A+N-.01,W-.045,ce,3,ee,m(O,N));else for(let L of[-1,1]){let he=k+L*H/2,R=O*.55,fe=O*.84,ye=[[he,W-.03],[he-L*R*.35,W-.03-fe]],Me=ye[0][0]>ye[1][0]?ye:[ye[1],ye[0]];I([Me[0][0],A,Me[0][1]],[Me[1][0],A,Me[1][1]],[Me[1][0],A+N,Me[1][1]],[Me[0][0],A+N,Me[0][1]],[-L*.9,0,-.43],m(O,N),ce,3,ee)}},D=(k,A,H,N,W)=>{for(let ie of[0,.1,.95])C(k,A,H+ie,H+ie+(ie===.95?.045:.025),N-W-.025,N-W,Q,4);let J=Math.round((A-k)/.125);for(let ie=0;ie<=J;ie++){let ee=k+(A-k)*ie/J;M(ee-.009,ee+.009,H,H+.95,N-W-.012,Q,4)}for(let ie of[k,A])for(let ee of[.1,.95])C(ie-.012,ie+.012,H+ee,H+ee+.03,N-W,N,Q,4)},G=(k,A,H,N,W,ce)=>{let ie=H-.62;I([A,ie,N-1.25],[k,ie,N-1.25],[k,H,N-.03],[A,H,N-.03],[0,.9,-.45],m(A-k,1.3),W,10,ce),M(k,A,ie-.24,ie,N-1.25,W,10,ce,m(A-k,.24,0,1.3));for(let ee of[k,A])I([ee,ie,N-1.25],[ee,H,N],[ee,H,N],[ee,ie,N-.02],[ee===k?-1:1,0,0],m(.1,.1),W,10,ce)},U=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],V=0,$=[],X=(k,A,H)=>{let N=k+A,W=Math.max(2,Math.round(A/2.38)),ce=A/W,J=E[(H*4+2)%9],ie=z[(H*3+1)%7],ee=o()<.35?"#8a7f6c":Z,j=Pd+(o()<.3?.12:0),ue=[4.05,3.45,3.15,2.75],de=o()<.28?2:o()<.75?3:4,_=1+(o()*97|0),O=ue[0],L=ue.slice(1,1+Math.min(3,de)).reduce((Me,xe)=>Me+xe,ue[0])+(de>3?2.5:0)+.35;if(M(k,N,0,L,j,J,0,_),I([k,0,j],[k,0,j+12],[k,L,j+12],[k,L,j],[-1,0,0],m(12,L),J,0,_),I([N,0,j+12],[N,0,j],[N,L,j],[N,L,j+12],[1,0,0],m(12,L),J,0,_),$.push([k,N,L]),C(k,N,0,.55,j-.05,j,"#4c463b",1),C(k,N,ue[0]-.16,ue[0],j-.1,j,ee,1),o()<.45)for(let Me of[k+.02,N-.34])for(let xe=0;xe<(L-.7)/.42;xe++)C(Me+(xe%2?.06:0),Me+.32-(xe%2?0:.06),.56+xe*.42,.94+xe*.42,j-.035,j,ee,1);for(let Me=1;Me<=de;Me++){let xe=Me>3?2.5:ue[Me],De=Me===1?2.28:Me===2?1.95:Me===3?1.55:1.05,ge=Me>3?.82:1.04,Ce=O+(Me===1?.42:Me===2?.72:Me===3?.66:.78),w=Me===1&&W>=3&&o()<.42;for(let S=0;S<W;S++){let ne=k+ce*(S+.5);if(y(ne,Ce,ge,De,j,ie,ee,Me),(Me===1&&!w&&o()<.6||Me===2&&o()<.35)&&D(ne-.62,ne+.62,Ce-.02,j,.2),Me>1&&o()<.1){let _e=a(["#8d8b84","#9a968c"]);C(ne+.72,ne+1.42,Ce-.15,Ce+.32,j-.32,j,_e,4)}if(Me>1&&Me<4&&o()<.11){let _e=Ce-.28;C(ne-.95,ne+.95,_e,_e+.012,j-.52,j-.505,"#55595c",4);for(let pe=-.85;pe<.7;){let Re=.28+o()*.4,we=.4+o()*.5;M(ne+pe,ne+pe+Re,_e-we,_e,j-.51,a(U),11,o()*50,m(Re,we)),pe+=Re+.05+o()*.12}}}if(w){C(k+ce*.28,N-ce*.28,Ce-.2,Ce-.06,j-.78,j,ee,1);for(let S=0;S<W;S++){let ne=k+ce*(S+.5);for(let _e of[-.42,.42])C(ne+_e-.07,ne+_e+.07,Ce-.52,Ce-.2,j-.52,j,ee,1)}if(D(k+ce*.3,N-ce*.3,Ce-.06,j,.74),o()<.8)for(let S=k+ce*.5;S<N-ce*.5;S+=.5+o()*1.4)C(S,S+.34,Ce-.06,Ce+.16,j-.66,j-.44,"#6a3722",1),C(S-.05,S+.39,Ce+.16,Ce+.42+o()*.22,j-.7,j-.4,"#2b3a1d",12)}O+=xe,Me<de&&o()<.6&&C(k,N,O-.06,O+.05,j-.06,j,ee,1)}C(k,N,L-.38,L-.2,j-.2,j,"#8a5a42",6),C(k,N,L-.2,L,j-.4,j,"#8a5a42",6);let he=2.5,R=j-.55;I([N+.04,L+.02,R],[k-.04,L+.02,R],[k-.04,L+he,j+6],[N+.04,L+he,j+6],[0,.93,-.36],m(A,6.9),"#ffffff",5,_),M(k-.04,N+.04,L-.02,L+.09,R,"#7a4330",6);for(let Me of[k,N])I(Me===k?[Me,L,j]:[Me,L,j+12],Me===k?[Me,L,j+12]:[Me,L,j],[Me,L+he,j+6],[Me,L+he,j+6],[Me===k?-1:1,0,0],m(3,1),J,0,_);if(C(k,N,L+.03,L+.12,R-.1,R-.01,se,4),C(k+.1,k+.2,.5,L-.1,j-.17,j-.07,se,4),o()<.85){let Me=k+A*(.2+.6*o()),xe=L+he*.62,De=1.3+o()*.7;C(Me,Me+.95,xe,xe+De,j+4,j+4.6,"#7b5a48",0,_),C(Me-.06,Me+1.01,xe+De,xe+De+.1,j+3.94,j+4.66,Z,1);for(let ge=0;ge<3;ge++)C(Me+.1+ge*.28,Me+.28+ge*.28,xe+De+.1,xe+De+.42,j+4.2,j+4.38,"#8a4a33",1)}if(o()<.7){let Me=k+A*(.15+.7*o()),xe=L+he*.75,De=2.1+o();M(Me-.02,Me+.02,xe,xe+De,j+5,Q,4),M(Me-.62,Me+.62,xe+De-.1,xe+De-.07,j+5,Q,4);for(let ge=0;ge<6;ge++)M(Me-.56+ge*.22,Me-.545+ge*.22,xe+De-.3+ge*.012,xe+De+.12-ge*.012,j+5,Q,4)}let fe=o()<.55&&V<p.length,ye=ue[0]-.16;if(fe){let Me=V++,xe=p[Me][1],De=o()<.5?0:1,ge=k+.28,Ce=N-.28;C(ge,Ce,.12,ye-.1,j-.14,j,xe,13,_);let w=De?ge+.16:Ce-1.16;M(w,w+1,.16,2.72,j-.155,"#ffffff",9,_,m(1,1));let S=De?w+1.14:ge+.16,ne=De?Ce-.16:w-.14,_e=Math.max(1,Math.round((ne-S)/1.9));for(let we=0;we<_e;we++){let ve=S+(ne-S)*we/_e+.04,be=S+(ne-S)*(we+1)/_e-.04;M(ve,be,.72,2.72,j-.155,"#ffffff",7,_+we,m(be-ve,2))}let pe=Math.min(4.2,Ce-ge-.5),Re=(ge+Ce)/2;M(Re-pe/2,Re+pe/2,2.86,2.86+pe*.18,j-.16,"#ffffff",8,0,(()=>{let we=Me%2*.5,ve=1-((Me>>1)+1)*.25;return[[we,ve],[we+.5,ve],[we+.5,ve+.25],[we,ve+.25]]})()),o()<.72&&G(S-.1,ne+.1,2.86,j-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),_)}else for(let Me=0;Me<W;Me++){let xe=k+ce*(Me+.5),De=o();if(Me===0||De<.18)C(xe-.66,xe+.66,.1,2.95,j-.06,j,ee,1),M(xe-.52,xe+.52,.12,2.25,j-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,_),M(xe-.52,xe+.52,2.3,2.82,j-.07,"#ffffff",2,1+(o()*997|0),m(1,.5));else if(De<.72){let ge=Math.min(1,ce/2-.14);C(xe-ge-.1,xe+ge+.1,.1,3.1,j-.05,j,ee,1),M(xe-ge,xe+ge,.1,2.98,j-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),m(ge*2,2.9))}else{y(xe,1.25,.95,1.5,j,ie,ee,1);for(let ge=0;ge<7;ge++)M(xe-.42+ge*.14-.01,xe-.42+ge*.14+.01,1.27,2.73,j-.09,Q,4)}}};{let k=-63,A=0;for(;k<63;){let H=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;X(k,H,A++),k+=H+.02}}let Y=0,re=(k,A,H,N,W,ce)=>{let J=l.set(E[(Y++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),ie=1+(o()*97|0),ee=k+H,j=ce+W;M(k,ee,ce,j,A,J,20,ie,m(H,W)),I([k,ce,A],[k,ce,A+N],[k,j,A+N],[k,j,A],[-1,0,0],m(N,W),J,20,ie+7),I([ee,ce,A+N],[ee,ce,A],[ee,j,A],[ee,j,A+N],[1,0,0],m(N,W),J,20,ie+3);let ue=1.2+N*.11,de=A+N/2;if(o()<.8){I([ee+.2,j-.1,A-.5],[k-.2,j-.1,A-.5],[k-.2,j+ue,de],[ee+.2,j+ue,de],[0,.95,-.31],m(H,N*.55),"#ffffff",5,ie),M(k-.2,ee+.2,j-.3,j-.08,A-.45,"#7a4330",6);for(let _ of[k,ee])I(_===k?[_,j,A]:[_,j,A+N],_===k?[_,j,A+N]:[_,j,A],[_,j+ue,de],[_,j+ue,de],[_===k?-1:1,0,0],m(1,1),J,0,ie)}else C(k,ee,j,j+.9,A,A+.25,J,0,ie),o()<.6&&C(k+H*.3,k+H*.55,j,j+2.5,A+3,A+6,J,0,ie);if(o()<.8){let _=k+H*(.15+.6*o()),O=1.2+o();C(_,_+1,j+ue*.5,j+ue+O*.6,de-.8,de-.2,"#7b5a48",0,ie)}if(o()<.5){let _=k+H*o();M(_-.03,_+.03,j+ue*.7,j+ue+2,de,Q,4),M(_-.6,_+.6,j+ue+1.8,j+ue+1.86,de,Q,4)}};for(let[k,A,H,N,W]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let ce=N;for(;ce<W;){let J=7+o()*5;re(ce,k,Math.min(J,W-ce)-.03,12,H*(.8+.35*o()),A),ce+=J}}for(let[k,A,H,N]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let W=-118;for(;W<118;){let ce=(7+o()*8)*N;o()>.05&&re(W,k+o()*4,ce-.05,11,H*(.72+.5*o()),A),W+=ce}}Fc(v,F,[[v,3],[d,3],[b,2],[P,3],[g,2]],80);let B=new st;for(let[k,A,H]of[["position",v,3],["normal",d,3],["uv",b,2],["teinte",P,3],["genre",g,2]])B.setAttribute(k,new $e(new Float32Array(A),H));B.setIndex(F);let K=as.map(([k,A,H,N])=>{let W=[11.2,10,12.1][H]*N,ce=(Pd-A)/.9;return new yt(k+ce*.4+[.9,-1.3,.5][H]*.9*N,W*.915-ce*.15,[5.2,4.7,5.7][H]*N*.93,k+ce*.4)}),te=new Lt({map:f});te.onBeforeCompile=k=>{Object.assign(k.uniforms,{mur:{value:h},gra:{value:n},ens:{value:T},omb:{value:K}}),k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${as.length}];float rgF;vec3 feu;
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(k,e),k.fragmentShader=k.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(k,34e3,50)};let le=new Oe(B,te);return le.renderOrder=5,r.add(le),r.userData={tri:F.length/3},r}async function Ld({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new Xe,l=-62,u=312,f=(D,G)=>Math.sin(D*.041+G*.02)*3.1+Math.sin(D*.093-G*.07+1.3)*1.9+Math.sin(D*.21+G*.16)*.9+Math.sin(D*.47-G*.39)*.45,h=(D,G)=>{let U=(D-l)/74,V=(G-u)/66,$=(D-165)/120,X=(D+300)/130,Y=(G-330)/80,re=Math.max(0,(G-195)/60);return(84*Math.exp(-(U*U+V*V)*.95)+46*Math.exp(-($*$+Y*Y))+52*Math.exp(-(X*X+Y*Y))+f(D,G)*Math.min(1,re)+12)*Math.min(1,.25+re)},p=[],x=[],T=[],v=[],d=[],b=[],P=(D,G,U,V,$)=>{V&&D.applyMatrix4(V);let X=p.length/3,Y=D.attributes.position,re=D.attributes.normal,B=D.attributes.uv;a.set(U);for(let K=0;K<Y.count;K++){p.push(Y.getX(K),Y.getY(K),Y.getZ(K)),x.push(re.getX(K),re.getY(K),re.getZ(K));let te=B?B.getX(K):0,le=B?B.getY(K):0;T.push(...$?$(te,le,K):[te,le]),v.push(a.r,a.g,a.b),d.push(G)}if(D.index)for(let K of D.index.array)b.push(X+K);else for(let K=0;K<Y.count;K++)b.push(X+K)};{let U=[],V=[];for(let X=0;X<=24;X++)for(let Y=0;Y<=110;Y++){let re=Y/110*2-1,B=l+40+Math.sign(re)*(Math.abs(re)*150+Math.pow(Math.abs(re),3)*330),K=196+Math.pow(X/24,1.1)*150;U.push(B,h(B,K),K)}for(let X=0;X<24;X++)for(let Y=0;Y<110;Y++){let re=X*111+Y,B=re+110+1;V.push(re,B,re+1,re+1,B,B+1)}let $=new st;$.setAttribute("position",new $e(new Float32Array(U),3)),$.setIndex(V),$.computeVertexNormals(),P($,0,"#8d8674")}{let G=[],U=[],V=X=>{let Y=Math.abs(X);return 142+56*Math.exp(-Math.pow((X-210)/150,2))+66*Math.exp(-Math.pow((X+330)/170,2))-62*Math.exp(-Math.pow((X+70)/130,2))+15*Math.abs(Math.sin(X*.021+.4))+9*Math.abs(Math.sin(X*.057))+3*Math.sin(X*.16)+1.6*Math.sin(X*.41)-Y*.02};for(let X=0;X<=170;X++){let Y=-880+1760*X/170,re=V(Y);for(let B=0;B<=5;B++){let K=B/5;G.push(Y+(K<1?Math.sin(Y*.09+B*2.1)*9:0),re*Math.pow(K,.8)+(K>0&&K<1?Math.sin(Y*.13+B*1.7)*5:0),520+K*85+Math.sin(Y*.07+B)*9+Math.abs(Math.sin(Y*.045+B*.5))*34*(1-K*.6))}}for(let X=0;X<170;X++)for(let Y=0;Y<5;Y++){let re=X*6+Y;U.push(re,re+1,re+6,re+6,re+1,re+7)}let $=new st;$.setAttribute("position",new $e(new Float32Array(G),3)),$.setIndex(U),$.computeVertexNormals(),P($.toNonIndexed(),1,"#a39c8c")}let g=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],F=new je;for(let D=0;D<620;D++){let G=205+Math.pow(o(),.8)*92,U=l+40+c()*(G*.95),V=h(U,G),$=Math.hypot((U-l)/46,(G-u)/58);if(V<16||$<.72||o()<Math.max(0,(V-38)/46))continue;let X=6+o()*6,Y=5.5+o()*6,re=7+o()*3;if((V+Y+2-1.7)/G<.165)continue;let B=c()*.35,K=g[o()*7|0];F.makeRotationY(B).setPosition(U,V-1.5,G);let te=new Mt(X,Y+1.5,re);te.translate(0,(Y+1.5)/2,0);let le=[re,re,X,X,X,X];P(te,2,K,F.clone(),(A,H,N)=>[A*le[N>>2]/2.6,H*(Y+1.5)/3+(N>>2===2||N>>2===3?-9:0)]);let k=new Ze(.01,1,1,4,1,!0);k.rotateY(Math.PI/4),k.scale(X*.76,1.8,re*.76),k.translate(0,Y+2.3,0),P(k.toNonIndexed(),3,"#7a4634",F.clone())}for(let D=0;D<520;D++){let G=o()*6.283,U=Math.sqrt(o()),V=l+Math.cos(G)*U*96,$=u-18+Math.sin(G)*U*72,X=h(V,$);if($<206||Math.hypot((V-l)/30,($-u)/20)<1||$>u+22)continue;let Y=(o()<.35?2.6:1.3)*(.7+.6*o());if((X+Y*2-1.7)/$<.165)continue;let re=new Wn(Y,Y>2?1:0),B=re.attributes.position,K=re.attributes.normal;for(let te=0;te<B.count;te++){let le=B.getX(te),k=B.getY(te),A=B.getZ(te),H=Math.hypot(le,k,A),N=.78+.4*Math.abs(Math.sin(Math.round(le*7/Y)*1.7+Math.round(k*7/Y)*3.1+Math.round(A*7/Y)*2.3+D));B.setXYZ(te,le*N,k*N*.72,A*N),K.setXYZ(te,le/H,k/H+.2,A/H)}re.translate(V,X+Y*.45,$),P(re,4,o()<.5?"#2c3a20":"#3a4526")}let I=.86,m=h(l,u)-3,M=new je().makeRotationY(.42).scale(new oe(I,I,I)).setPosition(l,m,u),C=new je,E=(D,G,U,V,$=0)=>(C.makeRotationY($).setPosition(G,U,V),D.applyMatrix4(C),D),z=(D,G,U,V,$,X,Y,re="#ffffff",B=0,K=0)=>{let te=new Mt(G-D,V-U,X-$);te.translate((D+G)/2,(U+V)/2,($+X)/2),P(te,Y,re,M,(le,k,A)=>{let H=A>>2;return H<2?[le*(K||B),k]:H<4?[0,-9]:[le*B,k]})},Z=(D,G,U,V,$,X,Y)=>{let re=new Mt(1,1,1),B=re.attributes.position;for(let te=0;te<B.count;te++){let le=B.getX(te)>0,k=B.getY(te)>0,A=B.getZ(te)>0,H=k?0:Y;B.setXYZ(te,le?G+H:D-H,k?X:$,A?V+H:U-H)}let K=re.toNonIndexed();K.computeVertexNormals(),P(K,7,"#ffffff",M)};Z(-31,27,-19,17,-10,7.5,3.2),Z(-38,-20,-13,12,-10,4.5,3),Z(16,35,-14,13,-10,5,3),Z(-12,10,-25,-15,-10,3.5,2.6),z(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),z(-31.5,27.5,7.5,8.6,16.9,17.5,10),z(-38.4,-31,4.5,5.5,-13.4,-12.9,10),z(27,35.4,5,6,-14.4,-13.9,10);for(let D=0;D<7;D++)Z(-27+D*8.4,-25.4+D*8.4,-20.6,-18,-10,5.6,1.4);z(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),z(-20.6,20.6,14.5,15.3,-11.1,11.1,10),z(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),z(-16.5,9,25,25.9,-9.1,9.1,10),z(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),z(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let D=new Ze(6,6,25.4,4,1,!1,Math.PI/4);D.scale(.42,1,1),D.rotateZ(Math.PI/2),E(D,-3.5,30.1,0),P(D,8,"#ffffff",M)}z(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),z(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let D=new Ze(6.2,6.2,10.5,20,1,!0);P(E(D,18.4,20.2,0),6,"#ffffff",M,(U,V)=>[U*9,V]);let G=new zt(6.2,18,8,0,6.2832,0,1.5708);G.scale(1,.62,1),P(E(G,18.4,25.5,0),8,"#ffffff",M)}{let D=new Ze(6.1,6.1,2.2,8);P(E(D,13,29.4,0,.39),5,"#ffffff",M,()=>[0,0]);let G=new Ze(5.5,5.5,6.2,24,1,!0);P(E(G,13,33.4,0),6,"#ffffff",M,(re,B)=>[re*12,B]);let U=new Ze(6,5.9,.7,24);P(E(U,13,36.8,0),10,"#ffffff",M);let V=new zt(5.5,32,14,0,6.2832,0,1.5708);V.scale(1,1.12,1);let $=V.attributes.position;for(let re=0;re<$.count;re++){let B=Math.atan2($.getZ(re),$.getX(re)),K=1+.035*Math.pow(Math.abs(Math.cos(B*6)),10);$.setX(re,$.getX(re)*K),$.setZ(re,$.getZ(re)*K)}V.computeVertexNormals(),P(E(V,13,37,0),8,"#ffffff",M,(re,B)=>[re*12,B]);let X=new Ze(.75,.95,2,10);P(E(X,13,43.9,0),10,"#ffffff",M);let Y=new zt(.55,10,8);P(E(Y,13,45.3,0),9,"#ffffff",M),z(12.9,13.1,45.6,47.9,-.1,.1,9),z(12.9,13.1,46.9,47.1,-.7,.7,9)}{z(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),z(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),z(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),z(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),z(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),z(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),z(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),z(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let Y of[-1,1])for(let re of[-1,1]){let B=new qn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(K=>new Pe(...K)),8);P(E(B,-20.5+Y*(5.2-.3),43.1,re*(5.2-.3)),10,"#ffffff",M)}for(let[Y,re,B,K,te,le]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let k=new Ze(K,B,re-Y,16,1);P(E(k,-20.5,(Y+re)/2,0),te,"#ffffff",M,(A,H,N)=>le&&N<34?[A*le,H]:[0,-9])}let U=new qn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(Y=>new Pe(...Y)),18),V=U.attributes.position;for(let Y=0;Y<V.count;Y++){let re=Math.atan2(V.getZ(Y),V.getX(Y)),B=V.getY(Y),K=B<5.8?1+.07*Math.sin(re*9+B*.8):1;V.setX(Y,V.getX(Y)*K*(B>5&&B<7.5?1.15:1)),V.setZ(Y,V.getZ(Y)*K*.86)}U.computeVertexNormals(),P(E(U,-20.5,54.4,0),9,"#ffffff",M);let $=new zt(.62,10,8);$.scale(.8,1.5,.8),P(E($,-20.5+1.15,61.1,-.75),9,"#ffffff",M);let X=new zt(.36,10,8);P(E(X,-20.5+1.15,62.2,-.8),9,"#ffffff",M)}for(let D=0;D<9;D++)z(-9+D*.5,-3-D*.1,-9+D*1.4,-8+D*1.4,-31+D*1.5,-24,10);Fc(p,b,[[p,3],[x,3],[T,2],[v,3],[d,1]],0);let Q=new st;for(let[D,G,U]of[["position",p,3],["normal",x,3],["uv",T,2],["teinte",v,3],["genre",d,1]])Q.setAttribute(D,new $e(new Float32Array(G),U));Q.setIndex(b);let se=new Lt({map:n});se.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(D,e),t(D,3e5,60)};let y=new Oe(Q,se);return y.renderOrder=6,r.add(y),r}async function Dd({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=[],o=[],c=[],a=[],l=[],u=new Xe,f=await new Promise((d,b)=>new Vt().load("quai/mur.webp?v=1",P=>{P.colorSpace=Ft,P.wrapS=P.wrapT=$t,d(P)},0,b)),h=(d,b,P)=>{let g=s.length/3,F=d.attributes.position,I=d.attributes.normal;u.set(b);for(let m=0;m<F.count;m++)s.push(F.getX(m),F.getY(m),F.getZ(m)),o.push(I.getX(m),I.getY(m),I.getZ(m)),c.push(u.r,u.g,u.b),a.push(P);for(let m of d.index.array)l.push(g+m)},p=(d,b,P,g,F,I,m,M)=>{let C=new Mt(Math.abs(b-d),g-P,I-F);C.translate((d+b)/2,(P+g)/2,(F+I)/2),h(C,m,M)};for(let d of[-1,1]){let b=g=>d*g;p(b(112),b(140),0,21,30,118,"#7f6a4c",1),p(b(111.5),b(112),20.4,21.4,29.6,118,"#8a7c64",0),p(b(111.6),b(112),4.9,5.3,30,118,"#8a7c64",0);for(let g=30;g<=118;g+=11)p(b(111.5),b(112),0,21,g-.5,g+.5,"#8a7c64",0);p(b(111.8),b(116),21.4,24.6,58,80,"#7f6a4c",1),p(b(111.4),b(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),p(b(93.5),b(110),0,8.2,57.5,84,"#6d6a5f",2),p(b(93.1),b(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let P=86;for(let g=36.5;g<130;g+=18.5){for(let F of[-3.1,3.1]){let I=new Ze(.75,.85,8.4,14);I.translate(b(P+F),4.2,g),h(I,"#77705f",0)}p(b(P-5),b(P+5),8.3,9.5,g-.9,g+.9,"#77705f",0)}p(b(P-6),b(P+6),9.5,11,27,135,"#7d7665",0),p(b(P-6.3),b(P-5.9),11,11.9,27,135,"#8a8372",0),p(b(P+5.9),b(P+6.3),11,11.9,27,135,"#8a8372",0);for(let g=30;g<135;g+=21){let F=new Ze(.07,.12,8,6);F.translate(b(P-6.1),15.5,g),h(F,"#3e4648",0),p(b(P-6.1),b(P-3.9),19.3,19.45,g-.06,g+.06,"#3e4648",0),p(b(P-4.4),b(P-3.7),19.2,19.32,g-.14,g+.14,"#ffffff",3)}}let x=new st;for(let[d,b,P]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])x.setAttribute(d,new $e(new Float32Array(b),P));x.setIndex(l);let T=new Lt({map:n});T.onBeforeCompile=d=>{d.uniforms.mur={value:f},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(d,e),t(d,46e3,45)};let v=new Oe(x,T);return v.renderOrder=4,r.add(v),r}var qi=Math.random,At=(i,e)=>i+qi()*(e-i),Nd=(i,e,t)=>{let n=i.sampleRate,r=e*n|0,s=n*1.5|0,o=i.createBuffer(2,r,n);for(let c=0;c<2;c++){let a=new Float32Array(r+s),l=0,u=0,f=0,h=0;for(let x=0;x<r+s;x++){let T=qi()*2-1;t?(l=(l+.02*T)/1.02,a[x]=l*3.5):(u=.99765*u+T*.099,f=.963*f+T*.2965,h=.57*h+T*1.0527,a[x]=(u+f+h+T*.1848)*.16)}let p=o.getChannelData(c);for(let x=0;x<r;x++)if(x<s){let T=x/s;p[x]=a[x]*Math.sqrt(T)+a[r+x]*Math.sqrt(1-T)}else p[x]=a[x]}return o};function Mv(i,e){let t=(M,C)=>{let E=i.createGain();return E.gain.value=M,E.connect(C),E},n=(M,C,E,z)=>{let Z=i.createBiquadFilter();return Z.type=M,Z.frequency.value=C,Z.Q.value=E,Z.connect(z),Z},r=(M,C)=>{if(!i.createStereoPanner)return C;let E=i.createStereoPanner();return E.pan.value=M,E.connect(C),E},s=i.createDynamicsCompressor();s.threshold.value=-20,s.ratio.value=3,s.attack.value=.02,s.release.value=.4,s.connect(e);let o=n("highpass",115,.3,n("lowpass",5e3,.3,t(1.5,s))),c=i.createConvolver();{let M=i.sampleRate,C=M*2.8|0,E=i.createBuffer(2,C,M);for(let z=0;z<2;z++){let Z=E.getChannelData(z),Q=0;for(let se=0;se<C;se++){let y=se/C,D=.1+.5*Math.pow(1-y,2);Q+=D*(qi()*2-1-Q),Z[se]=Q*Math.pow(1-y,2.6)*Math.min(1,se/(M*.02))}}c.buffer=E}c.connect(t(.9,o));let a=(M,C,E=1)=>{let z=i.createBufferSource();return z.buffer=M,z.loop=!0,z.playbackRate.value=E,z.connect(C),z.start(0,qi()*M.duration),z},l=Nd(i,11,!0),u=Nd(i,13,!1),f=t(.16,o);a(l,n("lowpass",520,.2,f));let h=t(.018,o),p=n("bandpass",420,.5,h);a(u,p,.8);let x=r(0,o),T=t(.8,x),v=t(.035,T);a(u,n("bandpass",620,.45,n("lowpass",1500,.3,v)),.9);let d=[0,1].map(M=>{let C=r(M?.35:-.35,T),E=t(0,C),z=n("bandpass",560,.5,n("lowpass",2200,.3,E));return a(u,z,M?1:.86),{g:E,f:z,t:At(0,2)}}),b=(M,C,E)=>{let z=i.createOscillator(),Z=t(0,r(C,T)),Q=At(260,620),se=At(.05,.11);z.frequency.setValueAtTime(Q,M),z.frequency.exponentialRampToValueAtTime(Q*At(1.25,1.7),M+se),Z.gain.setValueAtTime(0,M),Z.gain.linearRampToValueAtTime(E,M+.012),Z.gain.exponentialRampToValueAtTime(1e-4,M+se+.05),z.connect(Z),Z.connect(c),z.start(M),z.stop(M+se+.08)},P=(M,C,E,z)=>{let Z=At(.34,.55),Q=i.createOscillator(),se=i.createOscillator(),y=r(C,o),D=i.createGain(),G=n("lowpass",2100,.4,D),U=n("bandpass",1250,.7,G);Q.type="triangle",se.type="sawtooth";let V=t(1,U),$=t(.16,U);Q.connect(V),se.connect($);for(let X of[Q,se])X.frequency.setValueAtTime(z*.8,M),X.frequency.linearRampToValueAtTime(z*1.16,M+Z*.28),X.frequency.linearRampToValueAtTime(z*1.04,M+Z*.6),X.frequency.exponentialRampToValueAtTime(z*.68,M+Z),X.start(M),X.stop(M+Z+.1);D.gain.setValueAtTime(0,M),D.gain.linearRampToValueAtTime(E,M+Z*.25),D.gain.linearRampToValueAtTime(E*.7,M+Z*.6),D.gain.linearRampToValueAtTime(0,M+Z+.05),D.connect(t(.22,y)),D.connect(t(.8,c))},g=M=>{let C=At(2.4,3.4),E=t(0,n("lowpass",520,.3,t(.35,c)));E.gain.setValueAtTime(0,M),E.gain.linearRampToValueAtTime(.21,M+.9),E.gain.setValueAtTime(.21,M+C-.6),E.gain.linearRampToValueAtTime(0,M+C+1.2);for(let[z,Z]of[[116.5,1],[174.6,.7],[233,.45],[349,.16]]){let Q=i.createOscillator();Q.type="triangle",Q.frequency.setValueAtTime(z*.985,M),Q.frequency.linearRampToValueAtTime(z,M+.8),Q.connect(t(Z,E)),Q.start(M),Q.stop(M+C+1.4)}},F=(M,C)=>{let E=At(.9,1.12),z=r(C,c);for(let[Z,Q,se]of[[523,1,2.2],[1046*1.003,.35,1.4],[1410,.18,.8]]){let y=i.createOscillator(),D=t(0,z);y.frequency.value=Z*E,D.gain.setValueAtTime(0,M),D.gain.linearRampToValueAtTime(.075*Q,M+.012),D.gain.exponentialRampToValueAtTime(5e-5,M+se),y.connect(D),y.start(M),y.stop(M+se+.1)}},I=i.currentTime,m={v:I,c:I+At(5,9),h:I+At(28,45),m:I+At(11,18),l:I};return{avance(M=1.2){let C=i.currentTime+M;for(let E of d)for(;E.t+I<C;){let z=Math.max(i.currentTime,E.t+I),Z=At(.7,1.9),Q=At(1.4,3.6),se=At(.07,.34);E.g.gain.cancelScheduledValues(z),E.g.gain.setTargetAtTime(se,z,Z*.4),E.g.gain.setTargetAtTime(.008,z+Z,Q*.38),E.f.frequency.setTargetAtTime(At(620,900),z,Z*.5),E.f.frequency.setTargetAtTime(At(330,460),z+Z,Q*.4);let y=qi()*5|0;for(let D=0;D<y;D++)b(z+Z+At(0,Q*.7),At(-.5,.5),At(.014,.045));E.t+=Z+Q+At(0,3.2)*qi()}for(;m.l<C;)f.gain.setTargetAtTime(At(.09,.21),m.l,3),h.gain.setTargetAtTime(At(.006,.034),m.l,2.6),p.frequency.setTargetAtTime(At(330,560),m.l,3),m.l+=At(5,9);for(;m.c<C;){let E=2+(qi()*3|0),z=At(-.8,.8),Z=At(.11,.21),Q=At(820,1020),se=m.c;for(let y=0;y<E;y++)P(se,z+y*.06*(z>0?-1:1),Z*(1-y*.15),Q*(1-y*.025)),se+=At(.5,.8);m.c+=At(16,38)}for(;m.m<C;){let E=At(-.6,.6);F(m.m,E),qi()<.6&&F(m.m+At(.6,1.3),E),m.m+=At(14,32)}for(;m.h<C;)g(m.h),m.h+=At(95,170)},place(M,C,E){let z=i.currentTime;T.gain.setTargetAtTime(.3+.75*Math.exp(-Math.max(0,C)/9),z,.35),x.pan&&x.pan.setTargetAtTime(Math.sin(E)*.55,z,.25)}}}function Ud(i){let e=null,t=null,n=null,r=!0;try{r=localStorage.getItem("bd_son")!=="0"}catch{}let s=document.createElement("button");s.id="son",s.type="button",s.style.cssText="width:44px;justify-content:center;margin-left:auto;background:none;border:0;padding:0;pointer-events:auto;cursor:pointer;touch-action:manipulation";let o=()=>{s.setAttribute("aria-label",r?"Couper le son":"Mettre le son"),s.setAttribute("aria-pressed",r),s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(r?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+"</svg>"};o();let c=document.querySelector(".haut");c.insertBefore(s,c.children[1]||null);let a=()=>{if(!(!r||document.hidden))try{if(!e){let f=window.AudioContext||window.webkitAudioContext;if(!f)return;e=new f,n=e.createGain(),n.gain.value=0,n.connect(e.destination),t=Mv(e,n),t.place(i.x,i.z,i.a),t.avance()}e.state!=="running"&&e.resume().catch(()=>{}),n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(.9,e.currentTime,1.1)}catch(f){console.warn("son",f)}},l=()=>{e&&(n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>{(!r||document.hidden)&&e.state==="running"&&e.suspend().catch(()=>{})},600))};for(let f of["pointerdown","pointerup","pointercancel","touchstart","touchend"])s.addEventListener(f,h=>h.stopPropagation());s.addEventListener("click",f=>{f.stopPropagation(),r=!r;try{localStorage.setItem("bd_son",r?"1":"0")}catch{}o(),r?a():l()});let u=f=>{s.contains(f.target)||(!e||e.state!=="running")&&a()};for(let f of["touchend","pointerup","click"])addEventListener(f,u,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>document.hidden?l():e&&a()),addEventListener("pagehide",()=>{e&&e.suspend().catch(()=>{})}),setInterval(()=>{e&&e.state==="running"&&r&&!document.hidden&&(t.place(i.x,i.z,i.a),t.avance())},400),{etat:()=>e?e.state+" "+n.gain.value.toFixed(2):"attente"}}var Ai={os:[["racine",null,[0,89.518,-0],[-.5,-.5,-.5,.5]],["Pelvis","racine",[0,0,0],[-.5,-.5,-.5,.5]],["Spine","Pelvis",[12.026,-.163,0],[-0,-0,-.0223,.9998]],["L_Thigh","Spine",[-12.021,-.372,8.837],[.0019,.9901,.138,-.0265]],["L_Calf","L_Thigh",[39.904,0,0],[-0,-0,-.0617,.9981]],["L_Foot","L_Calf",[39.669,0,-0],[.0149,-.0197,.0439,.9987]],["L_Toe0","L_Foot",[10.162,13.63,-0],[-0,0,.7071,.7071]],["R_Thigh","Spine",[-12.021,-.372,-8.837],[.0019,.9901,-.138,.0265]],["R_Calf","R_Thigh",[39.904,0,0],[-0,0,-.0617,.9981]],["R_Foot","R_Calf",[39.669,0,-0],[-.0149,.0197,.0439,.9987]],["R_Toe0","R_Foot",[10.162,13.63,0],[-0,0,.7071,.7071]],["Spine1","Spine",[15.317,-.012,-0],[0,0,-.0137,.9999]],["Spine2","Spine1",[15.318,-.012,-0],[-0,-0,.0156,.9999]],["Neck","Spine2",[19.914,1.563,0],[0,-0,.1685,.9857]],["Head","Neck",[6.927,0,-0],[-0,0,-.0729,.9973]],["R_Clavicle","Neck",[-6.207,.709,-7.282],[-.6135,.114,.7713,.1251]],["R_UpperArm","R_Clavicle",[14.108,-0,0],[-.09,-.267,-.0297,.959]],["R_Forearm","R_UpperArm",[28.58,0,0],[0,0,-.1794,.9838]],["R_Hand","R_Forearm",[27.092,0,-0],[.7148,-.0124,.036,.6983]],["L_Clavicle","Neck",[-6.207,.709,7.282],[.6135,-.114,.7713,.1251]],["L_UpperArm","L_Clavicle",[14.108,-0,-0],[.09,.267,-.0297,.959]],["L_Forearm","L_UpperArm",[28.58,-0,-0],[0,-0,-.1794,.9838]],["L_Hand","L_Forearm",[27.092,-0,0],[-.7148,.0124,.036,.6983]]],C:{repos:[2.7333333492279053,41,0],marche:[1.2000000476837158,18,3936],travail:[11.633333206176758,174,5664]},m:[[3418,14316,0,103828],[3146,14124,103828,97460]],g:201288};var oi=new wt,ls=new wt,Iu=new wt,Lu=new oe,Sv=new oe,Oc=Ai.os.length,Bc=Oc*4+4,fo=Object.fromEntries(Ai.os.map((i,e)=>[i[0],e])),zc=async()=>{let[i,e,t]=await Promise.all([fetch("quai/dockers.bin?v=1").then(n=>{if(!n.ok)throw Error("dockers");return n.arrayBuffer()}),...[1,2].map(n=>new Vt().loadAsync("quai/docker"+n+".webp?v=1"))]);for(let n of[e,t])n.colorSpace=_t,n.anisotropy=2;return{b:i,t:[e,t],g:new Int16Array(i.slice(Ai.g))}},Du=null,Nu=(i,e,t)=>{if(!Du){let r=document.createElement("canvas");r.width=r.height=64;let s=r.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.45,"rgba(0,0,0,.62)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,64,64),Du=new qt(r)}let n=new Oe(new vt(i,e).rotateX(-Math.PI/2),new Ot({map:Du,color:0,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return n.renderOrder=12,n};function us(i,e,{mat:t,cube:n}){let[r,s,o]=Ai.m[e],c=new Int16Array(i.b.slice(o,o+r*6)),a=new Uint16Array(i.b.slice(o+r*6,o+r*10)),l=new Uint16Array(i.b.slice(o+r*10,o+r*10+s*2)),u=o+r*10+s*2,f=new st,h=new Float32Array(r*3);for(let g=0;g<r*3;g++)h[g]=c[g]/150;f.setAttribute("position",new $e(h,3)),f.setAttribute("uv",new $e(a,2,!0)),f.setAttribute("normal",new $e(new Int8Array(i.b.slice(u,u+r*4)),4,!0)),f.setAttribute("skinIndex",new $e(new Uint8Array(i.b.slice(u+r*4,u+r*8)),4)),f.setAttribute("skinWeight",new $e(new Uint8Array(i.b.slice(u+r*8,u+r*12)),4,!0)),f.setIndex(new $e(l,1));let p=Ai.os.map(([g,,F,I])=>{let m=new Hr;return m.name=g,m.position.fromArray(F),m.quaternion.fromArray(I),m});Ai.os.forEach(([,g],F)=>{g&&p[fo[g]].add(p[F])});let x=new Lt({map:i.t[e]});x.onBeforeCompile=g=>t(g,n);let T=new Ds(f,x);T.add(p[0]),T.updateMatrixWorld(!0),T.bind(new Ns(p)),T.frustumCulled=!1,T.receiveShadow=!0;let v=new ft;T.scale.setScalar(.01),v.add(T);let d=Nu(1.15,1.15,.55);d.position.y=.022,v.add(d);let b=(g,F,I,m)=>{let[M,C,E]=Ai.C[g],z=(F/M%1+1)%1*C,Z=z|0,Q=E+Z*Bc,se=E+(Z+1)%C*Bc,y=I*4,D=i.g;return m.set(D[Q+y],D[Q+y+1],D[Q+y+2],D[Q+y+3]).normalize(),Iu.set(D[se+y],D[se+y+1],D[se+y+2],D[se+y+3]).normalize(),m.slerp(Iu,z-Z)},P=(g,F,I)=>{let[m,M,C]=Ai.C[g],E=(F/m%1+1)%1*M,z=E|0,Z=i.g;return(Z[C+z*Bc+Oc*4+I]*(1-E+z)+Z[C+(z+1)%M*Bc+Oc*4+I]*(E-z))/100};return{G:v,os:fo,mesh:T,bone:g=>p[fo[g]],pose(g,F,I,m,M){for(let C=0;C<Oc;C++)b(I,m,C,oi),M<1&&(b(g,F,C,ls),oi.copy(ls.slerp(oi,M))),p[C].quaternion.copy(oi);for(let C=0;C<3;C++){let E=P(I,m,C),z=M<1?P(g,F,C)*(1-M)+E*M:E;p[0].position.setComponent(C,z)}},plie(g,F){p[fo[g]].quaternion.multiply(oi.setFromAxisAngle(Lu.set(0,0,1),F))},vise(g,F,I,m,M=1){if(M<=0)return;let C=p[fo[g]];v.updateMatrixWorld(!0),C.getWorldQuaternion(oi),Lu.set(1,0,0).applyQuaternion(oi),ls.setFromUnitVectors(Lu,Sv.set(F,I,m).normalize()),ls.slerp(Iu.identity(),1-M),ls.multiply(oi),C.parent.getWorldQuaternion(oi),C.quaternion.copy(oi.invert().multiply(ls))}}}async function Fd(i,{mat:e,cube:t,outils:n}){let{L:r,met:s,bo:o,tige:c,M:a,tracteur:l,ROUES:u,formeRoue:f,remorque:h,marque:p,fab:x,RA:T}=n,v=new ft,d="#cfc8b6",b="#1d4f6e",P="#3d4447",g="#15181a",F=[[.62,.54,.42],[.62,.54,.42],[1.5,1.28,.96],[.46,.39,.29],[.95,.98,1],[.5,.43,.33]].map(X=>new oe(...X)),I=x(0,F,1),m=[],M=[],C=(...X)=>o(...X,m),E=(...X)=>o(...X,M),z=(X,Y,re,B,K=13,te=8)=>c(X,Y,re,B,K,te,m),Z=-27.6,Q=.95,se=-92,y=T;C(y-11.5,y-5.9,-1.6,8.2,Z-.5,Z,b,13),C(y+5.9,y+11.5,-1.6,8.2,Z-.5,Z,b,13),C(y-5.9,y+5.9,-1.6,Q-.02,Z-.5,Z,b,13),C(y-5.9,y+5.9,7,8.2,Z-.5,Z,b,13);for(let X of[-1,1])C(y+X*11.5-.2,y+X*11.5+.2,-1.6,8.2,-140,Z,b,13);C(y-11.7,y+11.7,8.2,8.5,-140,Z+.3,"#8a1c10",13),C(y-11.3,y+11.3,8.5,11.2,-138,Z-.3,d,13),C(y-11.6,y+11.6,11.2,11.4,-138,Z+.2,"#9b978c",13),C(y-10.6,y+10.6,11.4,14.1,-134,Z-4.5,d,13),C(y-11,y+11,14.1,14.3,-134,Z-3.6,"#9b978c",13),C(y-9.4,y+9.4,14.3,17,-128,Z-11,d,13),C(y-9.8,y+9.8,17,17.2,-128,Z-10.2,"#9b978c",13);for(let[X,Y,re]of[[9.3,Z-.28,9.8],[12.1,Z-4.48,9],[15,Z-10.98,8]])for(let B=-re;B<=re-1;B+=1.95)(X>10||Math.abs(B+.6)>4.4)&&C(y+B,y+B+1.15,X,X+1.05,Y,Y+.02,"#c98a3a",15);let D=(X,Y,re)=>{for(let B of[.5,1])z([y-re,X+B,Y],[y+re,X+B,Y],.025,"#d8d2c0",13,4);for(let B=-re;B<=re;B+=1.6)z([y+B,X,Y],[y+B,X+1,Y],.025,"#d8d2c0",13,4)};D(11.4,Z+.1,11.4),D(14.3,Z-3.7,10.8),D(17.2,Z-10.3,9.6),C(y-2.6,y+2.6,17.2,23.5,-62,-54,b,13),C(y-2.7,y+2.7,20,21.6,-62.1,-53.9,"#e0a52c",13),C(y-2.75,y+2.75,23.5,24,-62.2,-53.8,g,13),z([y,17.2,-44],[y,25,-44],.16,"#d8d2c0"),z([y-2,23,-44],[y+2,23,-44],.06,"#d8d2c0"),C(y-6.15,y-5.75,Q,7.1,Z-.6,Z+.12,"#000000",16),C(y+5.75,y+6.15,Q,7.1,Z-.6,Z+.12,"#000000",16),C(y-6.15,y+6.15,6.95,7.35,Z-.6,Z+.12,"#a8690f",13),C(y-5.4,y+5.4,Q-.18,Q+.03,Z-.3,-24.2,"#565b5c",5);for(let X of[-1,1])z([y+X*5.5,Q,-25],[y+X*5.95,6.8,Z],.05,g,5),C(y+X*6.9-.25,y+X*6.9+.25,5.6,6,Z,Z+.25,g,13),C(y+X*6.9-.2,y+X*6.9+.2,5.64,5.96,Z+.25,Z+.27,"#f0dcae",15),z([y+X*9.3,1.2,Z],[y+X*15,.5,-1.2],.045,"#9a8a68",9,6);C(y-3.7,y+3.7,8.72,11,Z-.3,Z-.18,b,13);for(let X=se;X<Z-.5;X+=3.2)E(y-10.9,y+10.9,Q-.2,Q,X,X+3.2,"#4d5250",5);for(let X of[-1,1]){E(y+X*11-.1,y+X*11+.1,Q,7,se,Z-.5,d,13);for(let Y=se+1;Y<Z-1;Y+=3.2)E(y+X*10.7-.2,y+X*10.7+.2,Q,6.9,Y-.1,Y+.1,"#b0aa9a",13);for(let Y of[2,2.25])E(y+X*10.5-.05,y+X*10.5+.05,Y,Y+.08,se,Z-.6,"#8a1c10",13)}E(y-11,y+11,6.9,7.1,se,Z-.5,"#b0aa9a",13);for(let X=se+1;X<Z-1;X+=3.2)E(y-11,y+11,6.45,6.9,X-.1,X+.1,"#9a9486",13);for(let X of[-7,-2.2,2.2,7])for(let Y=se+2.4;Y<Z-1.5;Y+=6.4)E(y+X-.12,y+X+.12,6.32,6.42,Y-.9,Y+.9,g,13),E(y+X-.09,y+X+.09,6.28,6.33,Y-.85,Y+.85,"#fff0cf",15);E(y-11,y+11,Q,7,se-.2,se,d,13);for(let X of[-8.9,-5.3,-1.8,1.8,5.3,8.9])E(y+X-.06,y+X+.06,Q,Q+.006,se+2,Z-1.5,"#b8922c",5);for(let X of[-10.6,-7.1,-3.55,0,3.55,7.1,10.6])for(let Y=se+4;Y<Z-2;Y+=4.8)E(y+X-.12,y+X+.12,Q,Q+.012,Y-.12,Y+.12,g,5);let G=(X,Y,re,B=a)=>{let K=r.length,te=u.length;X();let le=pt(r.splice(K)),k=u.splice(te),A=new ft;A.add(new Oe(le,B));let H=new on(f(),B,k.length),N=new je;return k.forEach(([W,ce,J,ie,ee],j)=>H.setMatrixAt(j,N.compose(new oe(W,ce,J),new wt,new oe(ee,ie,ie)))),H.frustumCulled=!1,A.add(H),re!=null&&A.add(p(re)),A.applyMatrix4(Y),A.traverse(W=>{W.receiveShadow=!0}),v.add(A),A},U=(X,Y,re,B=0,K=0)=>new je().makeTranslation(X,Y,re).multiply(new je().makeRotationY(B)).multiply(new je().makeRotationX(K)),V=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f"];[[-8.9,-79,1,0],[-8.9,-56.5,3,4],[8.9,-78,2,3],[8.9,-57.5,0,7],[-5.3,-74,4,2]].forEach(([X,Y,re,B])=>G(()=>h(0,0,V[re],1,B),U(y+X*.98,Q,Y),B,I));let $=Math.atan(Q/24.9);if(i==="a")G(()=>{h(0,0,V[0],0,0),l(0,1.2,"#a8690f",1)},U(y,.36,-14.6,0,$),0);else{G(()=>{h(0,0,V[1],0,1),l(0,1.2,"#a8690f",1)},U(y+.25,Q,-40.6,Math.PI+.045),1,I);for(let re of[-69.5,-55.2])E(y-1.7,y+1.7,Q+.007,Q+.014,re-.08,re+.08,"#e0c04a",5);let X=await zc(),Y=us(X,1,{mat:e,cube:F});Y.mesh.material.onBeforeCompile=re=>{e(re,F),re.fragmentShader=re.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")},Y.pose("repos",.4,"repos",.4,1),Y.G.position.set(y+1.25,Q,-60.4),Y.G.rotation.y=-.12,v.add(Y.G),Y.vise("L_UpperArm",1,.1,.12),Y.vise("L_Forearm",1,.1,.1),Y.vise("L_Hand",1,.1,.1),Y.vise("R_UpperArm",-.5,-.8,.25),Y.vise("R_Forearm",-.1,.35,.9)}for(let[X,Y]of[[m,a],[M,I]]){let re=new Oe(pt(X),Y);re.receiveShadow=!0,v.add(re)}{let X=document.createElement("canvas");X.width=1024,X.height=300;let Y=X.getContext("2d");Y.textAlign="center",Y.textBaseline="middle",Y.fillStyle="#efe8d6",Y.font="700 150px Oswald",Y.letterSpacing="18px",Y.fillText("LA SARDINE",520,100),Y.font="700 74px Oswald",Y.letterSpacing="14px",Y.fillText("MARSEILLE",520,232);let re=new qt(X);re.colorSpace=_t,re.anisotropy=4;let B=(K,te,le,k)=>{let A=new Lt({map:re,transparent:!0,depthWrite:!1});A.onBeforeCompile=N=>e(N,t);let H=new Oe(new vt(K,K*.293),A);H.position.set(te,le,k),H.renderOrder=3,v.add(H)};B(4.9,y+8.75,3.4,Z+.02),B(6.4,y,9.86,Z-.16)}return v}var wv=[{cle:"sifflet",nom:"Sifflet \xE0 bille",pour:"Placeur ro-ro",r:0,prix:160,v:[.3,.5,.7],dit:i=>`Le chauffeur r\xE9agit ${Math.round(i*100)} % plus vite`,txt:"M\xEAme les sourds se retournent."},{cle:"batons",nom:"B\xE2tons lumineux",pour:"Placeur ro-ro",r:0,prix:220,v:[.25,.4,.55],dit:i=>`Une rayure te co\xFBte ${Math.round(i*100)} % de moins`,txt:"Vol\xE9s \xE0 l\u2019a\xE9roport de Marignane, para\xEEt-il."},{cle:"visseuse",nom:"Visseuse neuve",pour:"Saisissage",r:1,prix:480,v:[.1,.2,.3],dit:i=>`Batterie jamais \xE0 plat, serre ${Math.round(i*100)} % plus vite`,txt:"Charg\xE9e. Oui, vraiment charg\xE9e."},{cle:"barre",nom:"Barre rallong\xE9e",pour:"Saisissage",r:0,prix:190,v:[.12,.22,.32],dit:i=>`Les cha\xEEnes demandent ${Math.round(i*100)} % de force en moins`,txt:"Un bout de tuyau, mais bien choisi."},{cle:"gants",nom:"Gants qui collent",pour:"Les twists",r:0,prix:200,v:[.08,.16,.24],dit:i=>`Le bac \xE0 twists pardonne ${Math.round(i*100)} cm de plus`,txt:"On les enl\xE8ve le soir, avec de la patience."},{cle:"talkie",nom:"Talkie-walkie",pour:"Les twists",r:1,prix:420,v:[.6,1.2,1.8],dit:i=>`${String(i).replace(".",",")} s de plus pour crier au portiqueur`,txt:"Canal 7. Le 8, c\u2019est la pizzeria."},{cle:"spanner",nom:"Spanner long",pour:"Les barres",r:0,prix:240,v:[.12,.22,.32],dit:i=>`Les ridoirs se serrent ${Math.round(i*100)} % plus vite`,txt:"Il ne rentre pas dans le vestiaire."},{cle:"siege",nom:"Si\xE8ge suspendu",pour:"Portiqueur",r:1,prix:650,v:[.14,.26,.38],dit:i=>`Le conteneur balance ${Math.round(i*100)} % de moins`,txt:"Ton dos te dit merci. Le conteneur aussi."},{cle:"camera",nom:"Cam\xE9ra de spreader",pour:"Portiqueur",r:1,prix:560,v:[4,8,12],dit:i=>`${i} s de plus avant de perdre des points`,txt:"On voit enfin ce qu\u2019on fait."},{cle:"thermos",nom:"Thermos de M\xE9m\xE9",pour:"Tous les postes",r:2,prix:1400,v:[.05,.08,.12],dit:i=>`Toutes tes paies, + ${Math.round(i*100)} %`,txt:"Personne ne sait ce qu\u2019il y a dedans."}],Av=[{cle:"pan",nom:"Pan bagnat",pour:"Une fois, au prochain poste",r:0,dit:()=>"Ta prochaine paie, + 30 %",txt:"L\u2019huile coule jusqu\u2019au coude."},{cle:"cafe",nom:"Caf\xE9 du foyer",pour:"Une fois, au prochain poste",r:0,dit:()=>"Tes \xE9toiles comptent double",txt:"La cuill\xE8re tient debout toute seule."}],Tv=[{cle:"petrole",nom:"Gilet p\xE9trole",r:0,prix:180,c:["#12586b","#f2e3b8","#e9eef0"]},{cle:"rascasse",nom:"Gilet rascasse",r:0,prix:180,c:["#a32a1c","#ffb04a","#ece4d6"]},{cle:"minuit",nom:"Gilet minuit",r:1,prix:520,c:["#1a2140","#5fd0e6","#dff6ff"]},{cle:"calanque",nom:"Gilet calanque",r:1,prix:520,c:["#1f9d8a","#fff2d2","#f4f7f4"]},{cle:"rose",nom:"Gilet flamant",r:1,prix:620,c:["#e0558a","#ffe27a","#fff4f4"]},{cle:"or",nom:"Gilet noir et or",r:2,prix:3200,c:["#15151a","#d9a93e","#ffe39a"]}],Ev=[{cle:"chauffe",nom:"Bleu de chauffe",r:0,prix:300,txt:"Il se lave tout seul au bout de dix ans."},{cle:"virage",nom:"Virage nord",r:0,prix:450,txt:"Pour les soirs de match, et les lendemains."},{cle:"boule",nom:"Dimanche au boulodrome",r:0,prix:600,txt:"Mauvaise foi incluse."},{cle:"mistral",nom:"Coupe-vent Mistral",r:1,prix:900,txt:"Il claque au vent, mais ne l\xE2che rien."},{cle:"cuir",nom:"Blouson de Karim",r:1,prix:1500,et:20,txt:"Il jure que c\u2019est du cuir."},{cle:"capitaine",nom:"Capitaine au long cours",r:2,prix:2800,et:34,txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non."},{cle:"costume",nom:"Costume de l\u2019Estaque",r:2,prix:5e3,et:52,txt:"Pour signer des papiers sans les lire.",hors:1},{cle:"legende",nom:"La L\xE9gende",r:2,prix:15e3,et:108,txt:"On t\u2019entend arriver sans que tu parles.",hors:1},{cle:"pyjama",nom:"Pyjama de garde",r:1,prix:0,seul:1,txt:"Embauche \xE0 six heures, r\xE9veil \xE0 moins cinq."},{cle:"touriste",nom:"Touriste perdu",r:1,prix:0,seul:1,txt:"Il cherche la plage depuis mardi."},{cle:"pasteque",nom:"Past\xE8que de juillet",r:1,prix:0,seul:1,txt:"Ne reste pas trop longtemps au soleil."},{cle:"sardine",nom:"Sardine fra\xEEche",r:1,prix:0,seul:1,txt:"Celle qui a bouch\xE9 le port, c\u2019est toi."},{cle:"homard",nom:"Homard de la rade",r:2,prix:0,seul:1,txt:"On \xE9vite de te parler de cuisson."},{cle:"disco",nom:"Fi\xE8vre du samedi",r:2,prix:0,seul:1,txt:"On te voit depuis le Frioul."},{cle:"scaphandre",nom:"Scaphandrier",r:2,prix:0,seul:1,txt:"Pour chercher le t\xE9l\xE9phone tomb\xE9 \xE0 l\u2019eau."},{cle:"roi",nom:"Roi du port",r:2,prix:0,seul:1,txt:"\xC9lu par lui-m\xEAme, \xE0 l\u2019unanimit\xE9."}],Rv=[{cle:"glaciere",nom:"Glaci\xE8re",r:0,prix:150,txt:"Trois gla\xE7ons, et beaucoup d\u2019optimisme."},{cle:"chaise",nom:"Chaise de camping",r:0,prix:220,txt:"Interdite sur le quai. Donc confortable."},{cle:"poste",nom:"Poste radio",r:1,prix:700,txt:"Il ne capte que les matchs perdus."},{cle:"gabian",nom:"Gaston le gabian",r:2,prix:2600,txt:"Il ne t\u2019aime pas. Il aime ton sandwich."}],po=(i,e)=>i.map(t=>({...t,genre:e})),zM=[...po(wv,"matos"),...po(Av,"coups"),...po(Tv,"gilets"),...po(Ev,"tenues"),...po(Rv,"decos")];var Bd=[[0,"Docker occasionnel",1],[4,"Nouveau docker",1.1],[10,"Docker",1.2],[20,"Chauffeur",1.3],[34,"Pointeur",1.4],[52,"Docker mensuel",1.55],[76,"Contrema\xEEtre",1.7],[108,"Chef de service",1.9],[150,"Directeur du port",2.2],[210,"L\xE9gende du port",2.6]],Cv=12,Uu=[{cle:"placeur",nom:"Placeur ro-ro",le:"Le placeur",et:0,x:2,paie:64,page:"placeur.html?v=7",mot:"Cinq remorques \xE0 ranger dans la cale"},{cle:"saisie",nom:"Saisissage",le:"Le saisissage des remorques",et:4,x:2,paie:87,page:"saisie.html?v=4",mot:"Quatre remorques \xE0 encha\xEEner dans la cale"},{cle:"twists",nom:"Les twists",le:"Le poste des twists",et:10,x:3,paie:104,page:"twist.html?v=4",mot:"Six bo\xEEtes sous le portique"},{cle:"barres",nom:"Les barres",le:"Le saisissage des conteneurs",et:10,x:3,paie:101,page:"barres.html?v=3",mot:"Quatre croix \xE0 serrer au spanner, \xE0 bord"},{cle:"grue",nom:"Portiqueur",le:"Le portique",et:20,x:4,paie:118,page:"grue.html?v=4",mot:"Cinq conteneurs, trente m\xE8tres plus bas"}],mo=i=>((i||{}).etoiles||0)+((i||{}).xp||0)/Cv,fr=i=>Bd.filter(e=>i>=e[0]).pop(),Fu=i=>Bd.find(e=>i<e[0]),Bu=(i,e)=>mo(i)>=e.et||!!((i||{}).records||{})[e.cle],Gc=i=>{let e=Fu(i);if(!e)return 1;let t=fr(i);return(i-t[0])/(e[0]-t[0])};var Pv={placeur:{x:-16.8,z:9.5,nom:"Farid",v:"#f0641c",b:"#3a3f47",c:"#f2f0ea",p:[.86,.74,.64],ba:"#17110d",k:0,t:1,dit:"J\u2019ai cinq remorques et pas de place. Tu me les ranges ?"},saisie:{x:-15.2,z:23,nom:"Ange",v:"#e9df2c",b:"#7c2f22",c:"#2f6fc0",p:[1.02,.95,.9],k:1,t:.96,dit:"Si \xE7a roule en mer, c\u2019est pour toi. Alors serre."},twists:{x:15.6,z:22.5,nom:"Marius",v:"#8fd03a",b:"#22344f",c:"#c8321f",p:[.98,.88,.82],ba:"#a7a29b",k:0,t:1.02,dit:"Six bo\xEEtes, vingt-quatre twists. Et tes doigts, garde-les."},barres:{x:-1.2,z:5.2,nom:"Mamadou",v:"#f08a1a",b:"#6a6a45",c:"#f0c224",p:[.56,.42,.35],k:0,t:1.07,dit:"En croix, et au spanner. La mer, elle pardonne pas."},grue:{x:11.8,z:9.8,nom:"Loulou",v:"#2b62b8",b:"#b7ab92",c:"#f2f0ea",p:[1,.92,.88],ba:"#5a3a22",k:1,t:.98,dit:"Trente m\xE8tres l\xE0-haut. T\u2019as pas le vertige, au moins ?"}},Iv={placeur:"Dans la cale",saisie:"Aux cha\xEEnes",twists:"Sous le portique",barres:"\xC0 bord, au spanner",grue:"Tout l\xE0-haut"},Ou=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function Lv(i,e){let t=i.image,n=1152,r=768,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,n,r);let c=o.getImageData(0,0,n,r),a=c.data,l=Ou(e.v),u=Ou(e.b),f=Ou(e.c),h=(x,T,v)=>{for(let d=0;d<3;d++)a[x+d]=Math.min(255,T[d]*v)};for(let x=0,T=0;x<r;x++)for(let v=0;v<n;v++,T+=4){let d=a[T],b=a[T+1],P=a[T+2],g=v/n;g>.667?x/r<.4?(a[T]=Math.min(255,d*e.p[0]),a[T+1]=Math.min(255,b*e.p[1]),a[T+2]=Math.min(255,P*e.p[2])):x/r>.49&&g<.84&&!(g>.785&&x/r<.64)&&h(T,f,Math.min(1.1,Math.max(d,b,P)/(e.k?190:232))):d>110&&b>90&&P<b*.55&&d>=b*.95?h(T,l,Math.min(1.15,d/246)):P>d*1.35&&P>34?h(T,u,Math.min(1.5,P/(e.k?130:140))):e.k&&x/r>.82&&d>P*1.15&&d>90&&(a[T]=d*e.p[0],a[T+1]=b*e.p[1],a[T+2]=P*e.p[2])}if(o.putImageData(c,0,0),e.ba){let x=e.k?.9135:.8315,T=.192,v=document.createElement("canvas");v.width=n,v.height=r;let d=v.getContext("2d");d.fillStyle=e.ba;for(let b=0;b<5200;b++){let P=Math.random()*Math.PI,g=.55+Math.random()*.55,F=x+Math.cos(P)*.04*g*1.15,I=T+Math.sin(P)*.06*g-.006;d.globalAlpha=.3+Math.random()*.3,d.fillRect(F*n,I*r,1.5,3.2)}for(let b=0;b<900;b++)d.globalAlpha=.4,d.fillRect((x+(Math.random()-.5)*.036)*n,(T-.0045+(Math.random()-.5)*.008)*r,1.5,2.4);o.drawImage(v,0,0)}let p=new qt(s);return p.colorSpace=_t,p.anisotropy=2,p.flipY=i.flipY,p}function Od({D:i,mat:e,cube:t,J:n,cam:r}){let s=new ft,o=document.createElement("style");o.textContent=`@font-face{font-family:Marcellus;src:url(/assets/fonts/marcellus-latin-400-normal.woff2) format('woff2');font-display:swap}@font-face{font-family:Jost;src:url(/assets/fonts/jost-latin-400-normal.woff2) format('woff2');font-display:swap}
.haut{z-index:3}.haut>*{font-family:Jost,sans-serif;font-weight:400;letter-spacing:0}.haut #sous{font:400 21px Marcellus,serif;color:#f3d48e}#mot{font-family:Jost,sans-serif!important}
#emb{all:unset;pointer-events:auto;box-sizing:border-box;height:44px;padding:0 20px;border-radius:22px;background:#fff;color:#2b2420;font:400 18px/44px Marcellus,serif;text-align:center;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 12px rgba(20,12,8,.28)}#emb:active{filter:brightness(.93)}@media(min-width:375px){#emb{position:absolute;left:50%;transform:translateX(-50%)}}
#fond{position:fixed;inset:0;z-index:6;background:rgba(18,14,16,.5);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s}#fond.on{opacity:1;visibility:visible}
#feuille{position:fixed;z-index:7;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 12px);margin:0 auto;width:min(440px,calc(100% - 24px));max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 24px);overflow:auto;overscroll-behavior:contain;padding:20px 16px 8px;border-radius:24px;background:#fff;color:#2b2420;font:400 16px/1.3 Jost,sans-serif;opacity:0;visibility:hidden;transform:translateY(24px);transition:opacity .22s,transform .22s,visibility .22s}#feuille.on{opacity:1;visibility:visible;transform:none}
#feuille h2{font:400 30px/1.05 Marcellus,serif;padding:0 4px}#rang{margin:9px 4px 15px;color:#75675b;font-size:16px}#rang div{display:flex;justify-content:space-between;gap:12px;white-space:nowrap}#rang i{display:block;height:5px;margin-top:7px;border-radius:3px;background:#eee7de;overflow:hidden}#rang s{display:block;height:100%;border-radius:3px;background:#c8472c}
.metier{position:relative;display:flex;align-items:center;gap:14px;height:76px;margin-bottom:8px;padding-right:14px;border-radius:16px;overflow:hidden;background:#f7f2ea;color:#2b2420;text-decoration:none;touch-action:manipulation}a.metier:active{background:#efe6d9}.metier img{flex:none;width:92px;height:76px;object-fit:cover}.metier div{flex:1;min-width:0}.metier b{display:block;font:400 20px/1.15 Marcellus,serif;white-space:nowrap}.metier span{display:block;margin-top:2px;font-size:15.5px;line-height:1.2;color:#75675b;white-space:nowrap}.metier em{flex:none;font-style:normal;text-align:right;font:400 18px/1.2 Marcellus,serif;white-space:nowrap}.metier em svg{width:15px;height:15px;fill:#e4dbcf;margin-left:1px}.metier em svg.on{fill:#dd9a2b}.metier em small{display:block;height:17px}.metier.ferme{background:#faf7f2;color:#9a8d80}.metier.ferme span{color:#8a7d70}.metier.ferme img{filter:grayscale(1);opacity:.45}.metier.ferme em svg{width:22px;height:22px;fill:none;stroke:#a89b8d;stroke-width:1.8;stroke-linejoin:round}
#rester{all:unset;display:block;width:100%;text-align:center;font:400 17px/48px Jost,sans-serif;color:#75675b;cursor:pointer;touch-action:manipulation}
@media (max-height:600px) and (orientation:portrait){.metier{height:62px;margin-bottom:6px}.metier img{width:76px;height:62px}#feuille{padding-top:15px}#feuille h2{font-size:26px}#rang{margin:6px 4px 11px}}@media (max-width:345px){#rang{font-size:14px}#rang div{gap:6px}.metier em{font-size:16.5px}.metier b{font-size:18px}.metier span{font-size:14.5px}.metier{gap:10px;padding-right:10px}#emb{padding:0 13px;font-size:16.5px}}
@media (orientation:landscape) and (max-height:500px){#feuille{width:min(720px,calc(100% - 24px - env(safe-area-inset-left) - env(safe-area-inset-right)));padding:14px 16px 4px;bottom:calc(env(safe-area-inset-bottom) + 8px);max-height:calc(100% - 16px)}#feuille h2{font-size:25px}#metiers{display:grid;grid-template-columns:1fr 1fr;gap:8px}.metier{height:66px;margin:0}.metier img{width:80px;height:66px}#rang{margin:5px 4px 10px}#rester{position:absolute;right:16px;top:8px;width:auto;line-height:44px}}
#prendre{position:fixed;left:0;right:0;bottom:0;z-index:2;padding:70px 26px calc(env(safe-area-inset-bottom) + 22px);background:linear-gradient(transparent,rgba(15,14,17,.82) 64px,rgba(15,14,17,.92));font:400 17px/1.35 Jost,sans-serif;color:#fff;text-align:center;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .25s,transform .25s;pointer-events:none}#prendre.on{opacity:1;visibility:visible;transform:none}#prendre.on~#mot{opacity:0!important}#prendre h2{font:400 27px/1.15 Marcellus,serif;color:#f3d48e}#prendre p{max-width:420px;margin:6px auto 14px}#prendre a{pointer-events:auto;display:block;max-width:340px;margin:0 auto;min-height:52px;font:400 20px/50px Marcellus,serif;color:#fff;text-decoration:none;border:1px solid #f3d48e;border-radius:27px;touch-action:manipulation}#prendre a:active{background:rgba(243,212,142,.18)}#prendre a.non{border-color:rgba(255,255,255,.28);color:rgba(255,255,255,.78);font:400 17px/50px Jost,sans-serif}
@media (orientation:landscape) and (max-height:500px){#prendre{left:auto;width:360px;top:0;padding:0 calc(env(safe-area-inset-right) + 24px) 0 50px;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(90deg,transparent,rgba(15,14,17,.82) 50px,rgba(15,14,17,.9))}#prendre a{width:100%}}`,document.head.append(o);let c=document.getElementById("mot"),a=document.getElementById("vue"),l=document.createElement("section");l.id="prendre",l.innerHTML="<h2></h2><p></p><a></a>",document.body.insertBefore(l,c);let[u,f,h]=l.children,p=()=>((window.COMPTE||{}).jeu||{}).docker||{},x=(y,D={})=>{let G=new Lt({color:y,...D});return G.onBeforeCompile=U=>e(U,t),G},T={placeur:y=>{let D=new Oe(new Ze(2.1,2.1,34,12),new Ot({color:"#ff7a2c",toneMapped:!1}));D.position.y=22;let G=new Oe(new Ze(2.4,2.4,16,12),x("#1b1c1f"));G.position.y=-2,y.add(D,G)},saisie:y=>{let D=new Oe(new Ze(4.4,4.4,17,14),x("#1f6f7c"));D.position.y=9;let G=new Oe(new Ze(1.4,2.6,11,10),x("#9aa0a5"));G.position.y=23;let U=new Oe(new Mt(4.6,5.4,17),x("#1b1c1f"));U.position.set(0,5,-9);let V=new Oe(new Mt(8,10,6),x("#1f6f7c"));V.position.set(0,5,-19),y.add(D,G,U,V),y.rotation.x=.3},twists:y=>{for(let G of[-3,7]){let U=new Oe(new Mt(8,7,12),x("#8b9298"));U.position.y=G,y.add(U)}let D=new Oe(new Ze(1.2,1.2,17,8),x("#d9a02c"));D.rotation.z=1.57,D.position.set(6,2,0),y.add(D)},barres:y=>{let D=new Oe(new Ze(1.9,1.9,150,10),x("#9aa0a5"));D.position.y=-4;let G=new Oe(new Bi(5,1.7,8,18,4.4),x("#9aa0a5"));G.position.y=74;let U=new Oe(new Ze(2.5,2.5,26,10),x("#d9a02c"));U.position.y=-62,y.add(D,G,U)},grue:y=>{let D=new Oe(new Mt(6,15,4),x("#1b1c1f"));D.position.y=5;let G=new Oe(new Ze(.6,.8,15,8),x("#1b1c1f"));G.position.set(-1.8,20,0);let U=new Oe(new Mt(6.4,5,4.4),x("#e0662a"));U.position.y=-1,y.add(D,G,U)}},v=Uu.map((y,D)=>{let G=Pv[y.cle],U=us(i,G.k,{mat:e,cube:t});U.mesh.material.map=Lv(i.t[G.k],G),U.G.position.set(G.x,0,G.z),U.G.scale.setScalar(G.t),s.add(U.G);let V=new ft;return T[y.cle](V),V.position.set(8,0,3),V.traverse($=>{$.frustumCulled=!1}),U.bone("R_Hand").add(V),{...y,...G,metier:y.nom,prenom:G.nom,d:U,h:V,w:0,ph:D*1.7}}),d=new oe,b=null,P=document.createElement("div"),g=document.createElement("section"),F=document.createElement("button");P.id="fond",g.id="feuille",g.setAttribute("aria-label","L\u2019embauche"),F.id="emb",F.type="button",F.textContent="Embauche",document.body.append(P,g);{let y=document.querySelector(".haut");y&&y.insertBefore(F,y.children[1]||null)}let I='<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/>';function m(){let y=p(),D=mo(y),G=fr(D),U=Fu(D),V=y.records||{};n.va=null,g.innerHTML=`<h2>L\u2019embauche</h2><div id="rang"><div><span>${G[1]}</span>${U?`<span>${U[1]} ${Math.floor(Gc(D)*100)} %</span>`:""}</div><i><s style="width:${Math.max(2,Gc(D)*100)}%"></s></i></div><div id="metiers">`+Uu.map($=>{let X=Bu(y,$),Y=(V[$.cle]||{}).e||0,re=`<img src="quai/metier-${$.cle}.webp?v=1" alt="">`;return X?`<a class="metier" href="${$.page}">${re}<div><b>${$.nom}</b><span>${Iv[$.cle]}</span></div><em>${Y?"<small>"+[1,2,3].map(B=>`<svg viewBox="0 0 24 24" class="${B<=Y?"on":""}">${I}</svg>`).join("")+"</small>":""}${Math.round($.paie*G[2])} \u20AC</em></a>`:`<div class="metier ferme">${re}<div><b>${$.nom}</b><span>D\xE8s ${fr($.et)[1].toLowerCase()}</span></div><em><svg viewBox="0 0 24 24" aria-label="ferm\xE9"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg></em></div>`}).join("")+'</div><button id="rester" type="button">Rester sur le quai</button>',g.scrollTop=0,g.classList.add("on"),P.classList.add("on"),g.querySelector("#rester").onclick=M}let M=()=>{g.classList.remove("on"),P.classList.remove("on")};F.onclick=m,P.onclick=M;let C=y=>{let D=n.x-y.x,G=n.z-y.z,U=Math.hypot(D,G)||1,V=3.1;return{x:Math.max(-19.8,Math.min(19.4,y.x+D/U*V)),z:Math.max(.6,Math.min(32.4,y.z+G/U*V)),a:Math.atan2(y.x-n.x<0?n.x-y.x:-(y.x-n.x),n.z-y.z)}};function E(y){n.va={p:y,...C(y)},c.classList.remove("on")}let z=null;a.addEventListener("pointerdown",y=>{n.va=null,z={id:y.pointerId,x:y.clientX,y:y.clientY,t:y.timeStamp}}),a.addEventListener("pointerup",y=>{if(!z||y.pointerId!==z.id)return;let D=z;if(z=null,y.timeStamp-D.t>420||Math.hypot(y.clientX-D.x,y.clientY-D.y)>12)return;let G=null,U=1e9;for(let V of v){let $=Z(V);$&&y.clientX>$[0]&&y.clientX<$[2]&&y.clientY>$[1]&&y.clientY<$[3]&&$[4]<U&&(G=V,U=$[4])}G&&E(G)});let Z=y=>{if(d.set(y.x,1.95,y.z).project(r),d.z>1)return null;let D=(d.x+1)/2*innerWidth,G=(1-d.y)/2*innerHeight;d.set(y.x,0,y.z).project(r);let U=(1-d.y)/2*innerHeight,V=Math.max(28,(U-G)*.26);return[D-V,Math.min(G,U-56),D+V,U,Math.hypot(n.x-y.x,n.z-y.z)]};function Q(y){let D=p(),G=Bu(D,y),U=fr(mo(D));u.textContent=y.prenom+", "+(y.cle==="grue"?"portiqueur":y.cle==="placeur"?"placeur ro-ro":y.cle==="saisie"?"saisisseur":y.cle==="twists"?"aux twists":"aux barres"),f.textContent=y.dit,h.textContent=G?"Prendre le poste, "+Math.round(y.paie*U[2])+" \u20AC":"Il faut \xEAtre "+fr(y.et)[1].toLowerCase(),h.className=G?"":"non",G?h.href=y.page:h.removeAttribute("href")}window.COMPTE&&COMPTE.pret.then(()=>{b&&Q(b)}),addEventListener("pageshow",y=>{y.persisted&&(M(),b&&Q(b))});{let y=new URLSearchParams(location.search).get("retour"),D=v.find(G=>G.cle===(y==="twist"?"twists":y));if(D){let G=D.x>0?-1:1;n.x=Math.max(-19,Math.min(19,D.x+G*3.6)),n.z=Math.min(32,D.z+4.6),n.a=Math.atan2(n.x-D.x,n.z-D.z),n.b=-.06}}function se(y,D=.016){if(!window.__pret)return;if(n.va){let V=n.va,$=V.x-n.x,X=V.z-n.z,Y=Math.hypot($,X),re=Math.atan2(n.x-V.p.x,n.z-V.p.z),B=Math.atan2(Math.sin(re-n.a),Math.cos(re-n.a));n.a+=B*(1-Math.exp(-D*3.4)),n.b+=(-.05-n.b)*(1-Math.exp(-D*2.5)),(Y<.25&&Math.abs(B)<.06||(V.n=(V.n||0)+D)>12)&&(n.va=null)}let G=null,U=4.6;for(let V of v){let $=n.x-V.x,X=n.z-V.z,Y=Math.hypot($,X);if(Y<U&&(G=V,U=Y),Y>40)continue;V.w+=((Y<9?1:0)-V.w)*Math.min(1,D*4),V.d.pose("repos",y+V.ph,"repos",y+V.ph,1);let re=V.d.G.rotation.y=Math.atan2($,X),B=Math.cos(re),K=Math.sin(re),te=(le,k,A)=>[le*B+A*K,k,-le*K+A*B];if(V.d.vise("R_UpperArm",...te(-.34,-.9,.18),.9),V.d.vise("R_Forearm",...te(-.1,-.18,1),.9),V.d.vise("R_Hand",...te(0,-.05,1),.9),V.w>.01&&Y>4.9){let le=.28*Math.sin(y*6);V.d.vise("L_UpperArm",...te(.85,.25,.35),V.w),V.d.vise("L_Forearm",...te(.15+le,1,.25),V.w),V.d.vise("L_Hand",...te(le*1.4,1,.2),V.w)}}G!==b&&(b=G,G&&Q(G),l.classList.toggle("on",!!G))}return window.__tab=y=>{let D=v[y];n.va=null,n.vx=n.vz=0,n.x=Math.max(-19,Math.min(19,D.x+(D.x>0?-1:1)*1.6)),n.z=Math.min(32,D.z+2.8),n.a=Math.atan2(n.x-D.x,n.z-D.z),n.b=-.05,b=null,se(0,.016);let G=h.getBoundingClientRect();return[G.left+G.width/2,G.top+G.height/2]},window.__tab.etat=()=>{let y=mo(p());return[fr(y)[1],Math.floor(Gc(y)*100)]},window.__tab.P=v,window.__tab.boite=Z,{G:s,vit:se}}var kc=160,xo=-3,hs=14.406,pr=13.4,dr=17.6,Vc=1.45,zu=2.59,vo=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),go=(i,e)=>{for(let t=1;t<i.length;t++)if(e<i[t][0]){let[n,r]=i[t-1],[s,o]=i[t];return r+(o-r)*vo((e-n)/(s-n))}return i[i.length-1][1]},Dv=[[0,dr],[4,dr],[9,hs],[11,hs],[17,dr],[25,dr],[40,Vc],[65,Vc],[69,0],[71,0],[79,8],[87,8],[94,0],[96,0],[100,Vc],[125,Vc],[139,dr],[148,dr],[154,hs],[156,hs],[160,dr]],Hc=[[0,xo],[17,xo],[29,pr],[135,pr],[147,xo],[160,xo]],Nv=i=>i>10&&i<70||i>95&&i<155;async function zd({X:i,YH:e,mat:t,cube:n,pile:r,met:s,bo:o,tige:c,M:a,chariot:l}){let u=new ft,f="#4a5054",h="#22272a",p=new Oe(pt(l),a);p.receiveShadow=!0,u.add(p);let x=[],T=(...te)=>o(...te,x);T(-5.9,5.9,.1,.42,-.35,.35,"#b0591a",13);for(let te of[-1,1]){T(te*5.95-.16,te*5.95+.16,.02,.4,-1.22,1.22,"#b0591a",13);for(let le of[-1.16,1.16])T(te*6.02-.12,te*6.02+.12,-.2,.25,le-.1,le+.1,h,13)}T(-1.9,1.9,.42,.95,-1,1,"#a8690f",13),T(-1.5,1.5,.95,1.25,-.8,.8,f,13);for(let te of[-1.36,1.36])for(let le of[-.85,.85]){let k=new Ze(.34,.34,.14,16);k.rotateX(Math.PI/2),k.translate(te,1.35,le),s(k,h,5,x)}let v=new Oe(pt(x),a);v.receiveShadow=!0;let d=r([[0,0,0,0]]);d.castShadow=!1,d.frustumCulled=!1,u.add(v,d);let b=new on(new Ze(.022,.022,1,4,1,!0),new Lt({color:"#15181a"}),8);b.frustumCulled=!1,u.add(b);let P=new je,g=new wt,F=new oe(0,1,0),I=new oe,m=new oe,M=new oe,C=new oe(1,1,1),E=[];(te=>{o(-.055,.055,-.045,.045,-.075,.075,"#8a8f8c",5,te);for(let le of[-1,1]){let k=new Ze(le>0?.022:.05,le>0?.05:.022,.07,8);k.translate(0,le*.08,0),s(k,"#b0761f",13,te)}c([.05,0,0],[.2,-.02,.03],.011,"#b0761f",13,5,te)})(E);let Z=pt(E),Q=[[-1,1],[-1,-1],[1,1],[1,-1]].map(([te,le])=>{let k=new Oe(Z,a);return k.userData.c=[te*6.02,le*1.13],u.add(k),k}),se=Nu(14.5,4.6,.5);se.position.set(i,.02,pr),u.add(se);let y=await zc(),D=[-1,1].map((te,le)=>({s:te,d:us(y,le,{mat:t,cube:n}),main:[0,1].map(()=>{let k=new Oe(Z,a);return u.add(k),k})}));for(let te of D)u.add(te.d.G);let G=1.18,U=1.42,V=(te,le)=>{let k=[],A=[i+te*7.1,17],H=[i+te*8,16.72],N=[i+te*6.72,pr+1.13],W=[i+te*6.72,pr-1.13],ce=Math.atan2(-te,0),J=0,ie=A,ee=Math.atan2(-te*.8,-1),j=L=>{L>J&&k.push([J,L,"repos",...ie,...ie,ee]),J=Math.max(J,L)},ue=(L,he)=>{let R=Math.hypot(L[0]-ie[0],L[1]-ie[1]),fe=Math.atan2(L[0]-ie[0],L[1]-ie[1]);k.push([J,J+R/G+.25,"marche",...ie,...L,fe]),J+=R/G+.25,ie=L,ee=he},de=(L,he)=>(k.push([J,J+he,L,...ie,...ie,ee]),J+=he,J),_={};j(41.8+le),ue(N,ce),_.r1=de("travail",4.4)-.5,ue(W,ce),_.r2=de("travail",4.4)-.5;let O=[i+te*7.7,pr+1.9];return ue(O,0),ue(H,0),_.b=de("bac",1.9)-.7,ue(A,Math.atan2(-te*.8,-1)),te<0&&(j(62.6),de("signe",2.3)),j(101.6+le),ue(H,0),_.p=de("bac",1.9)-.8,ue(O,0),ue(W,ce),_.m2=de("travail",4.4)-.9,ue(N,ce),_.m1=de("travail",4.4)-.9,ue(A,Math.atan2(-te*.8,-1)),te<0&&(j(122.4),de("signe",2.3)),_.fin=J,j(kc),{S:k,e:_}};for(let te of D)Object.assign(te,V(te.s,te.s<0?0:.7));let $=(te,le,k)=>{let A=k-le[0];return le[2]==="marche"?["marche",X(le,k)/U*1.2+te.s*.2]:le[2]==="travail"?["travail",1.9+A]:le[2]==="bac"?["travail",7.5+A*.5]:["repos",k+te.s]},X=(te,le)=>Math.hypot(te[5]-te[3],te[6]-te[4])*Y(te,le),Y=(te,le)=>{let k=Math.min(1,Math.max(0,(le-te[0])/(te[1]-te[0])));return k+.35*Math.sin(k*2*Math.PI)/(2*Math.PI)*-1},re=(te,le,k)=>{let A=(le-te)%(2*Math.PI);return A>Math.PI&&(A-=2*Math.PI),A<-Math.PI&&(A+=2*Math.PI),te+A*k},B=(te,le,k)=>{let A=te.S,H=A.findIndex(Me=>le<Me[1]);H<0&&(H=A.length-1);let N=A[H],W=A[H?H-1:0],ce=le-N[0],J=vo(ce/.38),[ie,ee]=$(te,W,Math.min(le,W[1])),[j,ue]=$(te,N,le),de=te.d;de.pose(ie,ee,j,ue,H?J:1);let _=Y(N,le);de.G.position.set(N[3]+(N[5]-N[3])*_,0,N[4]+(N[6]-N[4])*_),de.G.rotation.y=re(W[7],N[7],vo(ce/.55));let O=Me=>(N[2]===Me?J:0)+(W[2]===Me&&H?1-J:0),L=O("bac");L>0&&(de.plie("Spine",.34*L),de.plie("Spine1",.2*L));let he=N[2]==="signe"?vo(ce/.5)*(1-vo((ce-1.8)/.5)):0;he>0&&(de.vise("R_UpperArm",-.25*Math.cos(de.G.rotation.y),1,.25*Math.sin(de.G.rotation.y),he),de.vise("R_Forearm",.05,1,0,he));let R=O("repos");R>0&&k>3&&de.plie("Neck",-.34*R*Math.min(1,(k-3)/8)),de.G.updateMatrixWorld(!0);let fe=te.e,ye=[le>fe.r1&&le<fe.b||le>fe.p&&le<fe.m2,le>fe.r2&&le<fe.b||le>fe.p&&le<fe.m1];te.main.forEach((Me,xe)=>{Me.visible=ye[xe],ye[xe]&&(de.bone(xe?"L_Hand":"R_Hand").matrixWorld.decompose(Me.position,Me.quaternion,I),Me.position.add(I.set(8,-2,0).multiplyScalar(.01).applyQuaternion(Me.quaternion)))})},K=te=>(go(Hc,te+.35)-2*go(Hc,te)+go(Hc,te-.35))/.1225;return u.userData.vit=te=>{let le=(te%kc+kc)%kc,k=go(Dv,le),A=go(Hc,le),H=Math.max(4,e-k-zu-1.6),N=-K(le)*H/9.81*.62;for(let ue of[29,147])le>ue&&(N+=.16*Math.exp(-(le-ue)/2.6)*Math.sin(1.05*(le-ue))*Math.min(1,le-ue));(k<.3||k<hs+.5&&A<0)&&(N*=.1);let W=A+N,ce=i+.02*Math.sin(le*.5)*Math.min(1,k);p.position.z=A,v.position.set(ce,k+zu,W);let J=Nv(le),ie=le<=10||le>=155;d.position.set(J?ce:i,J?k:ie?hs:0,J?W:ie?xo:pr);let ee=d.position.y,j=0;for(let ue of[-1.36,1.36])for(let de of[-.85,.85])for(let _ of[-.3,.3]){I.set(i+ue*1.9+_,e-.4,A+de*2.1),m.set(ce+ue+_,k+zu+1.35,W+de),M.copy(I).sub(m);let O=M.length();g.setFromUnitVectors(F,M.multiplyScalar(1/O)),C.set(1,O,1),P.compose(I.add(m).multiplyScalar(.5),g,C),b.setMatrixAt(j++,P)}b.instanceMatrix.needsUpdate=!0,se.material.opacity=ee<12?.72*Math.exp(-ee/2.1):0,se.visible=ee<12;for(let ue of D)B(ue,le,ee);Q.forEach((ue,de)=>{let _=D[de>>1].e,O=de&1;ue.visible=le<(O?_.r2:_.r1)||le>(O?_.m2:_.m1),ue.position.set(d.position.x+ue.userData.c[0],ee-.05,d.position.z+ue.userData.c[1])})},u.userData.hommes=D,u.userData.D=y,u.userData.vit(0),u}async function Gd({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:c,tige:a,M:l,MP:u,tracteur:f,ROUES:h,formeRoue:p,profil:x}=r,T=new ft,v=[],d=3,b=21.3,P="#a8721a",g="#8f6118",F="#4a5054",I="#22272a",m="#b9b3a4",M="#6d675c",C=(...A)=>c(...A,v),E=(A,H,N,W,ce=13,J=8,ie)=>a(A,H,N,W,ce,J,v,ie),z=(A,H,N="#a8790f")=>{let W=Math.hypot(H[0]-A[0],H[1]-A[1],H[2]-A[2]),ce=Math.max(1,Math.round(W/2));for(let J of[.55,1.05])E([A[0],A[1]+J,A[2]],[H[0],H[1]+J,H[2]],.022,N,13,4);for(let J=0;J<=ce;J++){let ie=J/ce,ee=A[0]+(H[0]-A[0])*ie,j=A[1]+(H[1]-A[1])*ie,ue=A[2]+(H[2]-A[2])*ie;E([ee,j,ue],[ee,j+1.05,ue],.022,N,13,4)}},Z=29,Q=46,se=(A,H,N,W=P,ce=g)=>{let ie=[A-8.4,A+8.4];for(let de of ie)for(let _ of[d,b]){C(de-.65,de+.65,2.3,Z+1.6,_-.75,_+.75,W,13.4),C(de-.95,de+.95,2.1,3.1,_-.9,_+.9,ce,13.4);for(let O of[9,15.5,22.5])C(de-.7,de+.7,O,O+.18,_-.8,_+.8,ce,13.4)}for(let de of[d,b]){C(A-8.4,A+8.4,2.5,3.9,de-.55,de+.55,W,13.4),C(A-8.4,A+8.4,Z-.2,Z+1.5,de-.6,de+.6,W,13.4);for(let _ of ie){C(_-2.9,_+2.9,1.45,2.15,de-.42,de+.42,ce,13.4);for(let O of[-1,1]){C(_+O*1.5-1.15,_+O*1.5+1.15,.62,1.5,de-.36,de+.36,"#000000",16);for(let L of N?[-.62,.62]:[0]){let he=new Ze(.4,.4,.2,N?18:8);if(he.rotateX(Math.PI/2),he.translate(_+O*1.5+L,.41,de),o(he,"#6a6c6a",5,v),N){let R=new Ze(.47,.47,.05,18);R.rotateX(Math.PI/2),R.translate(_+O*1.5+L,.41,de+.11),o(R,F,5,v);let fe=new Ze(.15,.15,.52,10);fe.rotateX(Math.PI/2),fe.translate(_+O*1.5+L,.41,de),o(fe,I,5,v)}}}}if(N)for(let _ of[-1,1])E([A+_*(8.4+2.9),.95,de],[A+_*(8.4+3.5),.95,de],.13,I,9,12),C(A+_*(8.4+2.75)-.1,A+_*(8.4+2.75)+.1,.5,1.45,de-.4,de+.4,"#8a1c10",13)}for(let de of ie)C(de-.55,de+.55,12.6,14.1,d,b,W,13.4),C(de-.5,de+.5,Z-.2,Z+1.3,d,b,W,13.4),E([de,14,d+.5],[de,Z-.2,(d+b)/2],.34,W,13.4,12),E([de,14,b-.5],[de,Z-.2,(d+b)/2],.34,W,13.4,12);let ee=Z+1.5,j=ee+1.9;for(let de of[-1,1]){let _=A+de*2.9;C(_-.45,_+.45,ee,j,0,34,W,13.4),H?E([_,j-.9,0],[_,j+24.6,-5.2],.62,W,13.4,8):C(_-.45,_+.45,ee,j-.1,-25,-.25,W,13.4)}if(!H)for(let de of[-25,-17,-8,-1.5])C(A-2.9,A+2.9,ee+.3,j-.3,de,de+.6,ce,13.4);for(let de of[9,26,33.3])C(A-2.9,A+2.9,ee+.3,j-.3,de,de+.6,ce,13.4);let ue=5.2;for(let de of[-1,1]){let _=A+de*2.7;E([A+de*8.4,Z+1.4,d],[_,Q,ue],.42,W,13.4,12,.34),E([_,Q,ue],[A+de*8.4,Z+1.4,b],.24,W,13.4,10),E([_,Q,ue],[A+de*2.9,j,32],.1,ce,13.4,6),H?E([_,Q,ue],[A+de*2.9,j+20,-4.3],.1,ce,13.4,6):(E([_,Q,ue],[A+de*2.9,j,-11],.1,ce,13.4,6),E([_,Q,ue],[A+de*2.9,j,-23],.1,ce,13.4,6))}C(A-3.2,A+3.2,Q-.35,Q+.45,ue-.5,ue+.5,W,13.4),C(A-4.9,A+4.9,38.6,39.2,d+.9,d+1.5,ce,13.4),C(A-3.5,A+3.5,j,j+.25,15,29,F,13),C(A-3.2,A+3.2,j+.25,j+4.4,16,28,m,13),C(A-3.4,A+3.4,j+4.4,j+4.65,15.8,28.2,"#1c4a5c",13)},y=35.2,D=8.4,G=Z+1.5,U=G+1.9;se(y,!1,!0);{for(let A of[-1,1])z([y+A*3.75,U,-24.5],[y+A*3.75,U,14.6]),C(y+A*3.35,y+A*3.35+.9*(A>0?1:0)+(A<0?-0:0)+.02,U-.08,U,-24.6,15,F,13);z([y-3.9,U+.25,15],[y-3.9,U+.25,29]);for(let A=17.5;A<27;A+=2.2)C(y-3.23,y-3.19,U+2,U+3.1,A,A+1.3,"#000000",14);for(let A=0;A<7;A++)C(y-3.24,y-3.19,U+.7+A*.13,U+.77+A*.13,20,24,I,13);z([y-D-.55,14.1,d+.9],[y-D-.55,14.1,b-.9]),z([y+D+.55,14.1,d+.9],[y+D+.55,14.1,b-.9]);{let A=y-D-1.55,H=b-5.6,N=b-1.1,W=3.1,ce=1,J=6,ie=(Z-3.1+.6)/J;C(A-.5,A+.9,W-.08,W,N-.1,N+1.1,F,13);for(let ee=0;ee<J;ee++){let j=ce>0?N:H,ue=ce>0?H:N,de=A+(ee%2?.42:-.42);for(let O of[-.34,.34])E([de+O,W,j],[de+O,W+ie,ue],.07,g,13,5);for(let O=1;O<15;O++){let L=O/15,he=j+(ue-j)*L;C(de-.34,de+.34,W+ie*L-.02,W+ie*L+.02,he-.13,he+.13,F,13)}z([de+(ee%2?.36:-.36),W,j],[de+(ee%2?.36:-.36),W+ie,ue]),W+=ie;let _=ce>0?H-1.1:N;C(A-.85,A+.85,W-.08,W,_,_+1.1,F,13),z([A-.85,W,_],[A-.85,W,_+1.1]),E([A+.85,W-.06,_+.5],[y-D,W-.06,_+.5],.06,g,13,5),ce=-ce}}{let A=[y-D+4.4,5.9,d+.95];for(let N of[-.22,.22]){let W=new Bi(1.75,.06,6,36);W.translate(A[0],A[1],A[2]+N),o(W,g,13,v);for(let ce=0;ce<5;ce++){let J=ce*.6283;E([A[0]-Math.cos(J)*1.72,A[1]-Math.sin(J)*1.72,A[2]+N],[A[0]+Math.cos(J)*1.72,A[1]+Math.sin(J)*1.72,A[2]+N],.035,g,13,4)}}let H=new Ze(1.25,1.25,.34,28);H.rotateX(Math.PI/2),H.translate(...A),o(H,"#17191b",9,v),C(A[0]-.3,A[0]+.3,3.9,5.8,d+.5,d+.75,g,13),E([A[0]-1.25,A[1],A[2]],[A[0]-1.25,.05,A[2]+.1],.04,"#17191b",9,6)}C(y-D+.66,y-D+1.3,3.9,5.7,b-.5,b+.4,"#8f8a7c",13);for(let A of[-1,1])for(let H of[6.5,17.5])C(y+A*(D-.7)-.25,y+A*(D-.7)+.25,12.15,12.6,H-.4,H+.4,I,13),C(y+A*(D-.7)-.2,y+A*(D-.7)+.2,12.1,12.16,H-.34,H+.34,"#f0dcae",15);for(let A of[-20,-5,26])for(let H of[-1,1])C(y+H*2.9-.3,y+H*2.9+.3,G-.45,G,A-.4,A+.4,I,13),C(y+H*2.9-.25,y+H*2.9+.25,G-.5,G-.44,A-.34,A+.34,"#f0dcae",15);for(let A of[-2.7,2.7]){let H=new zt(.22,12,8);H.translate(y+A,Q+.75,5.2),o(H,"#d0200f",15,v)}for(let A of[y-D,y+D])for(let H of[d,b])C(A-.67,A+.67,3.9,5.3,H-.77,H+.77,"#000000",16)}function V(A){return A}let $=13.4,X=[];{let A=(...ie)=>c(...ie,X);A(y-3.3,y+3.3,G-.55,G-.1,0-2.6,0+2.6,F,13);for(let ie of[-1,1])for(let ee of[-2,2])A(y+ie*2.9-.5,y+ie*2.9+.5,G-.1,G+0,0+ee-.3,0+ee+.3,I,5);let N=y-3.6,W=y-1.2,ce=0-5.4,J=0-2.9;A(N,W,G-3.4,G-.55,ce,J,m,13),A(N-.04,W+.04,G-3,G-1.35,ce-.03,J+.03,"#000000",14);for(let ie of[N,W])for(let ee of[ce,J])A(ie-.06,ie+.06,G-3.4,G-.55,ee-.06,ee+.06,m,13);A(N-.15,W+.15,G-.6,G-.45,ce-.15,J+.15,"#1c4a5c",13),A(y-3.3,y-1,G-.5,G-.2,ce,-2,F,13)}let Y=await zd({X:y,YH:G,mat:i,cube:e,pile:n,met:o,bo:c,tige:a,M:l,chariot:X});T.add(Y),T.userData.man=Y,C(22.2,170,-.02,.012,b-.16,b+.16,"#1d1b19",9),C(22.2,170,0,.045,b-.035,b+.035,"#8b8a86",5);for(let A of[d,b])C(22.3,22.75,0,1.25,A-.45,A+.45,"#000000",16),E([22.75,1,A],[23,1,A],.16,I,9,12),C(21.5,22.4,0,.5,A-.35,A+.35,M,17);let re=21;for(let A=1;A<33;A+=2.06){if(A>10.1&&A<16.2)continue;let H=s.length;x(A,A+1.98,re),v.push(...s.splice(H))}{C(re-.22,re+.22,0,1.05,10-.22,10+.18,"#a8690f",13),C(re-.25,re+.25,1.05,1.12,10-.25,10+.21,I,13);for(let H=0;H<13;H++)C(re-.04,re+.04,.9,1.02,10+.25+H*.48,10+.25+(H+1)*.48,H%2?"#9d978a":"#8a1c10",13);E([re,0,10+6.5],[re,.9,10+6.5],.035,"#2b3134",5)}for(let A of[3.3,5.3,26.6,28.9])E([re+.02,0,A],[re+.02,3.3,A],.045,"#7b8080",5,8);{let A=[];for(let H=0;H<2;H++)for(let N=0;N<2;N++)for(let W=0;W<[[4,3],[3,4]][H][N];W++)A.push([88+H*2.62,W*2.602,12+N*12.8,-Math.PI/2]);T.add(n(A))}se(118,!0,!1,"#5f6c72","#525e63");{let A=(H,N,W,ce,J="#9a8433")=>C(H,N,.004,.011,W,ce,J,5);for(let H of[11.55,15.25])for(let N=22;N<84;N+=4.2)A(N,N+2.6,H-.07,H+.07);for(let H of[26.5,64]){A(H,H+2.2,$-.09,$+.09,"#a8a294");for(let N of[-1,1])for(let W=0;W<7;W++)A(H-.62+W*.12,H-.48+W*.12,$+N*(.06+W*.07)-.05,$+N*(.06+W*.07)+.05,"#a8a294")}for(let H of[b-2.3,b+1.9])A(y-D-3.6,y+D+3.6,H-.06,H+.06);for(let H=y-D-3.4;H<y+D+3;H+=1.5)for(let N of[b-2.1,b+1.05])for(let W=0;W<5;W++)A(H+W*.16,H+.3+W*.16,N+W*.16,N+.17+W*.16)}{let A=(N,W,ce)=>{C(N-.62,N+.62,.14,.2,W-.42,W+.42,ce,13);for(let J of[-1,1])C(N+J*.6-.03,N+J*.6+.03,.14,.86,W-.42,W+.42,ce,13),C(N-.62,N+.62,.14,.86,W+J*.4-.03,W+J*.4+.03,ce,13),C(N+J*.45-.08,N+J*.45+.08,0,.14,W-.42,W+.42,I,13);for(let J=0;J<16;J++){let ie=J*37%16/16-.5,ee=J*53%16/16-.5;C(N+ie*1-.07,N+ie*1+.07,.68+J%3*.05,.8+J%3*.05,W+ee*.62-.05,W+ee*.62+.05,J%4?"#8a6a2a":"#5c5f5e",5)}};A(23.1,26.2,"#2c5a78"),A(24.6,26.25,"#8a1c10"),A(y-8,17.6,"#2c5a78"),A(y+8,17.6,"#2c5a78");let H=(N,W,ce=0)=>{for(let J of[-.5,0,.5])C(N-.6,N+.6,ce+.02,ce+.1,W+J-.05,W+J+.05,"#6a4c2c",9);for(let J=0;J<6;J++)C(N-.6+J*.21,N-.45+J*.21,ce+.1,ce+.13,W-.5,W+.5,"#8a6a42",9)};H(23.2,29.2),H(23.2,29.2,.13),H(23.25,29.15,.26),H(25.1,29.3);for(let[N,W,ce,J]of[[-.55,0,-.45,.45],[.04,.56,-.45,.02],[.04,.56,.06,.46]])C(25.1+N,25.1+W,.13,.13+(N<0?.78:ce<0?.55:.62),29.3+ce,29.3+J,N<0?"#7d6038":"#8f7045",9);for(let N of[.35,.72])C(24.54,25.11,0+N,N+.05,28.84,29.76,"#4a3a22",9);for(let N=0;N<4;N++){let W=new Bi(.38,.15,8,20);W.rotateX(Math.PI/2),W.translate(27+N%2*.05,.15+N*.28,29.1+N%3*.04),o(W,"#17191b",9,v)}C(28.6,31,.16,.24,27.9,29.5,F,13),C(28.8,29,0,.16,27.9,29.5,I,13),C(30.6,30.8,0,.16,27.9,29.5,I,13);for(let[N,W,ce,J]of[[28.6,27.9,31,27.9],[28.6,29.5,31,29.5],[28.6,27.9,28.6,29.5],[31,27.9,31,29.5]])z([N,.24,W],[ce,.24,J],"#b8860f");for(let[N,W]of[[28.6,27.9],[31,27.9],[28.6,29.5],[31,29.5]])E([N,.2,W],[29.8,2.5,28.7],.03,I,5,6);for(let N=0;N<6;N++)E([28.9+N*.12,.27,28.9],[30.9,.27+N*.02,28.3+N*.1],.02,"#7d8282",5,5);for(let[N,W]of[[23.4,16.3],[26.2,16.5],[30.9,16.5],[24.6,10.5],[28.2,10.4]])C(N-.19,N+.19,0,.04,W-.19,W+.19,I,9),E([N,.04,W],[N,.66,W],.14,"#b5401a",9,12,.03),E([N,.3,W],[N,.43,W],.098,"#c9c2b0",9,12,.073);{let W=24.099999999999998;C(25.2-1.15,25.2+1.15,0,.15,W-1.05,W+1.05,M,17),C(25.2-1.05,25.2+1.05,.15,2.55,W-.95,W+.95,"#8f8a7c",13),C(25.2-1.07,25.2+.4,1.15,2.1,W-.97,W+.97,"#000000",14);for(let[ce,J]of[[-.8,-.29],[-.25,.26],[.3,.8]])C(25.2-1.076,25.2-1.068,1.25,2,W+ce,W+J,"#8a5a24",15);for(let ce=0;ce<5;ce++)C(25.2-1.084,25.2-1.077,1.8+ce*.04,1.825+ce*.04,W-.8,W-.29,"#8a8272",13);C(25.2-1.084,25.2-1.077,1.25,1.34,W-.8,W+.8,"#1a1511",9),C(25.2-1.084,25.2-1.077,1.34,1.44,W+.42,W+.5,"#1a1511",9),C(25.2-1.084,25.2-1.077,1.34,1.6,W-.16,W+.1,"#1a1511",9),C(25.2-1.084,25.2-1.077,1.34,1.52,W+.6,W+.72,"#8a1c10",13),C(25.2-1.12,25.2-1.05,1.1,1.15,W-.97,W+.97,"#6d7274",13),C(25.2-1.25,25.2+1.25,2.55,2.67,W-1.15,W+1.15,"#1c4a5c",13),C(25.2+.55,25.2+1,.2,2.2,W-.975,W-.955,"#1c4a5c",13),E([25.2+.2,2.67,W+.5],[25.2+.2,4,W+.5],.009,I,5,5),C(25.2-.9,25.2-.4,2.67,3,W-.3,W+.2,"#8a8f90",13)}}{let A=[];for(let N of[-1,1])for(let W of[6.5,17.5])A.push([y+N*(D-.7),12,W,1,.72,.38]);for(let N of[-20,-5,26])for(let W of[-1,1])A.push([y+W*2.9,G-.6,N,1,.72,.38]);for(let[N,W]of[[-36.7,33],[-59.5,14.5]])for(let ce of[-1.1,-.4,.4,1.1])A.push([N+ce,14.9,W-.2,1,.72,.38]);let H=(N,W,ce)=>{let J=new st;J.setAttribute("position",new $e(new Float32Array(N.flatMap(_=>_.slice(0,3))),3)),J.setAttribute("color",new $e(new Float32Array(N.flatMap(_=>_.slice(3))),3));let ie=document.createElement("canvas");ie.width=ie.height=64;let ee=ie.getContext("2d"),j=ee.createRadialGradient(32,32,0,32,32,32);j.addColorStop(0,"rgba(255,255,255,1)"),j.addColorStop(.12,"rgba(255,255,255,.55)"),j.addColorStop(.4,"rgba(255,255,255,.13)"),j.addColorStop(1,"rgba(255,255,255,0)"),ee.fillStyle=j,ee.fillRect(0,0,64,64);let ue=new qr({size:W,vertexColors:!0,map:new qt(ie),transparent:!0,depthWrite:!1,blending:yi,opacity:ce,fog:!1}),de=new Us(J,ue);return de.renderOrder=18,T.add(de),de};H(A,2.6,.55),T.userData.rouge=H([[y-2.7,Q+.8,5.2,1,.1,.05],[y+2.7,Q+.8,5.2,1,.1,.05],[118-2.7,Q+.8,5.2,1,.1,.05],[118+2.7,Q+.8,5.2,1,.1,.05]],4.2,1)}{let A=[],H=[],N=(ue,de,_,O)=>{for(let L of[ue,de,_])A.push(...L),H.push(O,O,O*.97)};N([-.07,0,-.02],[.07,0,-.02],[0,.05,.34],.62),N([-.07,0,-.02],[0,-.06,.05],[.07,0,-.02],.42),N([-.07,0,-.02],[.07,0,-.02],[0,.02,-.34],.6),N([-.1,0,-.32],[.1,0,-.32],[0,.02,-.12],.62);for(let ue of[-1,1])N([ue*.05,.02,.14],[ue*.05,.02,-.08],[ue*.36,.07,.12],.55),N([ue*.05,.02,-.08],[ue*.36,.07,-.05],[ue*.36,.07,.12],.55),N([ue*.36,.07,.12],[ue*.36,.07,-.05],[ue*.66,.03,-.06],.36),N([ue*.66,.03,-.06],[ue*.6,.04,.02],[ue*.36,.07,.12],.2);let W=new st;W.setAttribute("position",new $e(new Float32Array(A),3)),W.setAttribute("color",new $e(new Float32Array(H),3));let ce=9,J=new Ot({vertexColors:!0,side:Xt}),ie=new on(W,J,ce),ee=new je;[[30,17,-14,13,.21],[34,20,-10,17,-.17],[24,14,-22,10,.26],[6,24,-26,20,.14],[-34,13,-12,12,-.22],[-44,19,2,18,.15],[46,38,2,15,.19],[14,11.5,-30,9,.28],[60,27,12,22,-.13]].forEach(([ue,de,_,O,L],he)=>{ee.set(ue,O,L,0,de,he*1.7,0,0,_,0,0,0,0,0,0,1),ie.setMatrixAt(he,ee)}),J.onBeforeCompile=ue=>{ue.uniforms.tps=t,ue.vertexShader=ue.vertexShader.replace("#include <common>",`#include <common>
uniform float tps;`).replace("#include <begin_vertex>",`vec3 C=instanceMatrix[0].xyz;float R=instanceMatrix[1].x,W=instanceMatrix[2].x,F=instanceMatrix[1].y,a=F+tps*W,sg=sign(W);
vec3 transformed=position*1.35;float ba=smoothstep(.1,.5,sin(tps*.55+F*2.3))*sin(tps*9.+F)*.45+.10;transformed.y+=abs(position.x)*ba*1.35;transformed.x*=1.-.12*abs(ba);
float ro=-.35*sg;transformed.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*transformed.xy;vec2 av=vec2(-sin(a),cos(a))*sg,co=vec2(av.y,-av.x);transformed=vec3(C.x,C.y+sin(tps*.3+F)*1.2,C.z)+vec3(cos(a)*R+co.x*transformed.x+av.x*transformed.z,transformed.y,sin(a)*R+co.y*transformed.x+av.y*transformed.z);`).replace("#include <project_vertex>","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;")},ie.frustumCulled=!1,T.add(ie)}let B=[0,1].map(A=>{let H=new Oe(pt(v.filter(N=>{let W=N.attributes.peint.array[3];return(W<4.5||W>16.5)==!!A})),A?u:l);return H.castShadow=H.receiveShadow=!0,T.add(H),H}),K=(A,H,N,W,ce,J,ie)=>{let ee=document.createElement("canvas");ee.width=1024,ee.height=Math.round(1024*H/A);let j=ee.getContext("2d");ie(j,ee.width,ee.height,(O,L,he,R,fe)=>{j.fillStyle=fe,j.font=`700 ${R}px Oswald`,j.letterSpacing="4px",j.textAlign="center",j.textBaseline="middle",j.fillText(O,L,he)});let ue=new qt(ee);ue.colorSpace=_t,ue.anisotropy=4;let de=new Lt({map:ue,color:"#c4c4c4",alphaTest:.5});de.onBeforeCompile=O=>i(O,e);let _=new Oe(new vt(A,H),de);_.position.set(N,W,ce),_.rotation.y=J,_.receiveShadow=!0,T.add(_)},te="#b7962e",le="#1b1d1f",k="#e6dfcc";return K(2.5,1.02,re-.05,2.2,4.3,-Math.PI/2,(A,H,N,W)=>{A.fillStyle=te,A.fillRect(0,0,H,N),A.strokeStyle=le,A.lineWidth=14,A.strokeRect(18,18,H-36,N-36),W("ZONE DE LEVAGE",H/2,N*.36,122,le),W("ON NE PASSE PAS SOUS LA CHARGE",H/2,N*.72,56,le)}),K(9,1.1,y-D-.56,13.35,(d+b)/2,-Math.PI/2,(A,H,N,W)=>{A.fillStyle=P,A.clearRect(0,0,H,N),W("PORTIQUE 3",H*.36,N*.53,96,"#1b1d1f"),W("45 T",H*.8,N*.53,96,"#1b1d1f")}),K(2.7,1.9,re-.05,2.25,27.75,-Math.PI/2,(A,H,N,W)=>{A.fillStyle="#d8d2c0",A.fillRect(0,0,H,N),A.fillStyle="#1f5a45",A.fillRect(0,0,H,N*.24),A.strokeStyle="#1f5a45",A.lineWidth=14,A.strokeRect(7,7,H-14,N-14),W("S\xC9CURIT\xC9",H/2,N*.13,118,k),W("JOURS SANS ACCIDENT",H*.36,N*.39,62,le),W("RECORD \xC0 BATTRE",H*.36,N*.62,62,le),W("JOURS SANS PASTIS",H*.36,N*.84,62,le),[["3",.39],["4",.62],["0",.84]].forEach(([ce,J])=>{A.fillStyle="#1b1d1f",A.fillRect(H*.74,N*(J-.095),H*.17,N*.19),W(ce,H*.825,N*J,110,"#e8c23a")})}),T.userData.allege=()=>B.forEach(A=>cs(A)),T.userData.vit=A=>{T.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(A*2.1),3),Y.userData.vit(T.userData.fige??A)},T}var Xi=[[-96,-1],[-97,-44],[-62,-70]],kd={value:1};async function Vd({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new ft,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new Xe,f=_=>new Promise((O,L)=>new Vt().load("quai/"+_+".webp?v=1",he=>{he.colorSpace=Ft,he.wrapS=he.wrapT=$t,he.anisotropy=4,O(he)},0,L)),h=await f("mur"),p=(_,O,L)=>{let he=new Lt({map:n});return he.onBeforeCompile=R=>{R.uniforms.mur={value:h},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(_?x:T)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),_&&(R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(R,O||e),L&&(R.fragmentShader=R.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")),t(R,9e4,40)},he.customProgramCacheKey=()=>"terminal"+_+(L||0),he},x=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,T=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);if(ty>13.2){vec3 h=texture2D(mur,vec2(q.x/17.+.21,wP.y/13.+.1)).rgb;float e=texture2D(map,q*.37).r;c*=.80+.4*e;c=mix(c,vec3(.13,.05,.02)*(.6+.8*A),clamp(smoothstep(.22,.80,h.r)*.8+smoothstep(.475,.53,B*.55+e*.45)*.75,0.,.85));c=mix(c,c*vec3(.5,.45,.42),smoothstep(6.,1.5,wP.y+(B-.5)*3.)*.6);}c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,v=p(0),d=p(1),b=[],P=(_,O,L,he=b)=>{_.index&&(_=_.toNonIndexed()),_.deleteAttribute("uv");let R=_.attributes.position.count,fe=new Float32Array(R*4);u.set(O);for(let ye=0;ye<R;ye++)fe.set([u.r,u.g,u.b,L],ye*4);return _.setAttribute("peint",new $e(fe,4)),he.push(_),_},g=(_,O,L,he,R,fe,ye,Me,xe)=>{let De=new Mt(O-_,he-L,fe-R);De.translate((_+O)/2,(L+he)/2,(R+fe)/2),P(De,ye,Me,xe)},F=(_,O,L,he,R,fe,ye=.03,Me)=>{let xe=new Zs(new Yr(_.map(De=>new Pe(...De))),{depth:L-O-2*ye,bevelEnabled:ye>0,bevelSize:ye,bevelThickness:ye,bevelOffset:-ye,bevelSegments:1,curveSegments:1});xe.rotateY(-Math.PI/2),xe.translate(L-ye,0,he),P(xe,R,fe,Me)},I=new wt,m=new oe(0,1,0),M=(_,O,L,he,R,fe=8,ye,Me=L)=>{let xe=new oe(..._),De=new oe(...O).sub(xe),ge=De.length(),Ce=new Ze(Me,L,ge,fe,1);Ce.applyQuaternion(I.setFromUnitVectors(m,De.normalize())),Ce.translate((_[0]+O[0])/2,(_[1]+O[1])/2,(_[2]+O[2])/2),P(Ce,he,R,ye)},C=(_,O,L,he,R=24)=>P(new vi(new Ln(_.map(fe=>new oe(...fe))),R,O,6),L,4,he);for(let _ of[13,15.6])M([-20.95,0,_],[-20.95,3.2,_],.05,"#6f7678",5);let E="#6d675c",z=-20.9,Z=(_,O,L)=>{let he=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],R=[];for(let ye=0;ye<7;ye++){let[Me,xe]=he[ye],[De,ge]=he[ye+1];R.push(Me,xe,_,Me,xe,O,De,ge,O,Me,xe,_,De,ge,O,De,ge,_)}for(let[ye,Me]of[[_,1],[O,-1]])for(let xe=1;xe<7;xe++){let De=[...he[0],ye],ge=[...he[xe],ye],Ce=[...he[xe+1],ye];Me>0?R.push(...De,...ge,...Ce):R.push(...De,...Ce,...ge)}let fe=new st;fe.setAttribute("position",new $e(new Float32Array(R),3)),fe.computeVertexNormals(),fe.translate(L,0,0),P(fe,E,17)};for(let _=1;_<33;_+=2.06)if(!(_>6.4&&_<12.4)&&(Z(_,_+1.98,z+l()*.05),a()<.45)){let O=_+1;g(z-.055,z+.055,.82,.845,O-.1,O+.1,"#3a3f42",5),g(z-.045,z+.045,.845,.915,O-.075,O+.075,"#a8890f",13),M([z,.915,O],[z,.935,O],.048,"#1d2023",5,14);let L=new zt(.046,14,7,0,6.2832,0,1.5708);L.scale(1,1.25,1),L.translate(z,.935,O),P(L,"#b8640f",15)}{g(z-.22,z+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),g(z-.25,z+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let O=0;O<13;O++)g(z-.04,z+.04,.9,1.02,6.1+.25+O*.48,6.1+.25+(O+1)*.48,O%2?"#9d978a":"#8a1c10",13);M([z,0,6.1+6.5],[z,.9,6.1+6.5],.035,"#2b3134",5)}let Q=[],se=(_,O,L,he,R)=>Q.push([_,O,L,he,R,_]),y=()=>{let _=[],O=(L,he,R,fe)=>{let ye=new qn(L.map(Me=>new Pe(...Me)),fe);ye.rotateZ(-Math.PI/2),P(ye,he,R,_)};O([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),O([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let L of[1])for(let he=0;he<8;he++){let R=he/8*6.283,fe=new Ze(.035,.035,.06,6);fe.rotateZ(Math.PI/2),fe.translate(L*.32,Math.cos(R)*.27,Math.sin(R)*.27),P(fe,"#43474a",5,_)}return pt(_)},D=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],G=null,U=[],V=(_,O,L,he=1,R=0)=>{U.push([_,O,R]);let fe=13.6,ye=O+fe,Me=1.26,xe=1.18,De=3.96;g(_-Me,_+Me,xe+.02,De-.06,O+.05,ye-.05,L,12),g(_-Me-.02,_+Me+.02,De-.1,De,O,ye,"#8c8a82",13),g(_-Me-.02,_+Me+.02,xe-.1,xe+.06,O,ye,"#4a4f52",13),g(_-Me,_+Me,xe,De-.05,O-.03,O+.06,"#9b978c",13);for(let ge of[-1,1])g(_+ge*Me-.05,_+ge*Me+.05,xe,De,O-.02,O+.08,"#8c8a82",13);g(_-Me,_+Me,xe,De-.05,ye-.06,ye+.03,"#99958a",13),g(_-.012,_+.012,xe+.05,De-.1,ye+.03,ye+.035,"#17191b",5);for(let ge of[-.85,-.35,.35,.85])M([_+ge,xe+.05,ye+.05],[_+ge,De-.1,ye+.05],.018,"#6d7274",5,6);for(let ge of[-.45,.45])g(_+ge-.06,_+ge+.06,.78,1.08,O+.3,ye-.2,"#2b3033",13);for(let ge of[0,1,2])for(let Ce of[-1,1])se(_+Ce*.98,.5,ye-1.7-ge*1.32,.5,.4);if(he)for(let ge of[-.8,.8])g(_+ge-.06,_+ge+.06,.05,1.08,O+3.3,O+3.42,"#6b7073",5),g(_+ge-.16,_+ge+.16,0,.06,O+3.2,O+3.52,"#4a4f52",5);for(let ge of[-1,1])g(_+ge*1.2-.02,_+ge*1.2+.02,.48,.6,O+4.4,ye-5.2,"#8d918f",5),g(_+ge*1.2-.02,_+ge*1.2+.02,.76,.88,O+4.4,ye-5.2,"#8d918f",5);g(_-1.2,_+1.2,.45,.6,ye-.12,ye-.02,"#3a3f42",13);for(let ge of[-1,1]){g(_+ge*1-.2,_+ge*1+.2,.64,.82,ye-.03,ye+.015,"#22262a",13),g(_+ge*1.08-.09,_+ge*1.08+.09,.67,.79,ye+.01,ye+.03,"#9c1a12",15),g(_+ge*.9-.06,_+ge*.9+.06,.67,.79,ye+.01,ye+.03,"#a8590f",15),g(_+ge*.95-.3,_+ge*.95+.3,.12,.62,ye-.52,ye-.5,"#15171a",9);for(let Ce of[0,1,2]){let w=ye-1.7-Ce*1.32;g(_+ge*.98-.24,_+ge*.98+.24,1.03,1.06,w-.56,w+.56,"#1d2023",9),g(_+ge*.98-.24,_+ge*.98+.24,.86,1.06,w+.55,w+.57,"#1d2023",9)}for(let Ce=0;Ce<7;Ce++)g(_+ge*1.285-.004,_+ge*1.285+.004,1.12,1.17,O+.5+Ce*1.9,O+1.5+Ce*1.9,"#9a8a3a",5);g(_+ge*1.285-.006,_+ge*1.285+.006,1,1.07,O+6,O+6.14,"#b8640f",15)}g(_-.27,_+.27,.68,.79,ye+.01,ye+.03,"#b3ac98",5);for(let ge of[-1,1])for(let Ce=0;Ce<3;Ce++)g(_+ge*(.72+Ce*.14)-.055,_+ge*(.72+Ce*.14)+.055,1.22,1.72,ye+.032,ye+.036,Ce%2?"#a39d8f":"#8a1c10",13);for(let ge of[-.85,-.35,.35,.85]){g(_+ge-.05,_+ge+.11,1.75,1.8,ye+.05,ye+.09,"#8a8f90",5);for(let Ce of[1.3,2.5,3.7])g(_+ge-.045,_+ge+.045,Ce-.04,Ce+.04,ye+.03,ye+.07,"#5d6264",5)}if(he)for(let ge of[-1,1])F([[0,0],[.34,0],[.1,.24],[0,.24]],_+ge*.98-.12,_+ge*.98+.12,ye-1.14,"#a8690f",13,0)},$=(_,O,L,he)=>F(_,O,L,he,"#000000",14,0),X=(_,O,L,he)=>{{let R=new Ze(.48,.52,.1,20);R.translate(_,1.06,O),P(R,"#202427",5)}if(he){let R=O-4;g(_-.5,_+.5,.52,.92,O-4.5,O+1.15,"#2b3033",13),F([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],_-1.22,_+.12,R,L,13,.035),$([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],_-1.12,_+.02,R),$([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],_-1.1,_+0,R);for(let fe of[_-1.228,_+.113])$([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],fe,fe+.015,R),$([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],fe,fe+.015,R);g(_-1.28,_+.18,2.86,2.93,R-.06,R+1.76,"#b9b3a4",13),F([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],_+.2,_+1.2,R-.35,L,13,.04);for(let fe=0;fe<6;fe++)g(_+.34,_+1.06,1+fe*.085,1.04+fe*.085,R-.375,R-.34,"#191c1e",9);g(_-1.24,_+1.24,.5,.92,R-.62,R-.3,"#000000",16);for(let fe of[-.95,.95]){let ye=new Ze(.11,.11,.06,14);ye.rotateX(Math.PI/2),ye.translate(_+fe,1.06,R-.33),P(ye,"#e8d9b0",15)}{let fe=new Ze(.08,.09,.17,12);fe.translate(_-.5,3.02,R+.5),P(fe,"#d8761a",15)}M([_+1,1.55,R+1.85],[_+1,3.2,R+1.85],.065,"#777b7b",5,12),M([_+1,3.2,R+1.85],[_+1,3.32,R+2],.065,"#3a3d3e",5,12);for(let fe of[0,1,2])g(_-1.34,_-1.06,.4+fe*.26,.43+fe*.26,R+.95,R+1.5,"#3a4043",5);M([_-1.3,1.05,R+1.6],[_-1.3,2.5,R+1.55],.018,"#a8790f",13,6);for(let fe of[-1,1])g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,O-.62,O+.62,"#1d2023",9),se(_+fe*1,.52,O-3.35,.52,.34),se(_+fe*.93,.52,O,.52,.56)}else{let R=O-4.35;F([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],_-1.24,_+1.24,R,L,13,.045),F([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],_-1.12,_+1.12,R,L,13,.04),$([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],_-1.12,_+1.12,R),F([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],_-1.16,_+1.16,R,"#1b1f22",13,0);for(let fe of[_-1.248,_+1.233])$([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],fe,fe+.015,R);for(let fe of[_-1.246,_+1.238]){for(let ye of[.3,1.4])g(fe,fe+.008,1.3,2.92,R+ye,R+ye+.018,"#120f0e",9);g(fe-.012,fe+.02,1.78,1.83,R+1.12,R+1.32,"#1b1f22",5)}g(_-.98,_+.98,1.02,1.72,R-.02,R+.02,"#15181a",9);for(let fe=0;fe<6;fe++)g(_-.94,_+.94,1.06+fe*.11,1.11+fe*.11,R-.05,R+0,"#7b7f7d",5);g(_-1.25,_+1.25,.36,.96,R-.1,R+.24,"#24292c",13),g(_-.3,_+.3,.5,.62,R-.12,R-.09,"#b3ac98",5);for(let fe of[-1,1]){g(_+fe*.93-.24,_+fe*.93+.24,.66,.88,R-.13,R-.09,"#ece0bd",15),g(_+fe*1.18-.05,_+fe*1.18+.05,.68,.86,R-.125,R-.085,"#b8641a",15),M([_+fe*1.24,2.85,R+.28],[_+fe*1.46,2.8,R+.1],.016,"#1b1f22",5,6),M([_+fe*1.24,2.1,R+.25],[_+fe*1.46,2.15,R+.1],.016,"#1b1f22",5,6),F([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],_+fe*1.46-.12,_+fe*1.46+.12,R+.02,"#1b1f22",13,.03),g(_+fe*1.1-.16,_+fe*1.1+.16,.42,.46,R+1.45,R+1.95,"#555b5d",5),g(_+fe*1.1-.16,_+fe*1.1+.16,.72,.76,R+1.45,R+1.95,"#555b5d",5);{let ye=new Ze(.33,.33,1.15,18);ye.rotateX(Math.PI/2),ye.translate(_+fe*.86,.72,O-1.45),P(ye,"#90938f",5)}g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,O-.62,O+.62,"#1d2023",9),se(_+fe*1.02,.52,O-3.45,.52,.34),se(_+fe*.94,.52,O,.52,.58)}g(_-.45,_+.45,.55,.98,O-4,O+1.2,"#2b3033",13),M([_-.9,1,O-2],[_-.9,3.7,O-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([_,O],L)=>V(_+l()*.12,17.2+l()*.5,D[O],1,[0,2,3,5,6,7,1,4][L])),V(-38.6,15.4,D[2],0,4),X(-38.6,16.6,"#a8690f",1),V(-44.4,1.9+3.2,D[0],0,1),X(-44.4,6.3,"#8f2a1c",0),X(-54.2,11.5,"#a8690f",1);let Y=(_,O,L,he,R="#8d8778")=>{let fe=new vt(O-_,he-L);fe.rotateX(-Math.PI/2),fe.translate((_+O)/2,.014,(L+he)/2),P(fe,R,1)};for(let _=0;_<11;_++)Y(-25.35-_*3.8,-25.23-_*3.8,16.6,31.4);for(let _ of[-49.1,-39.7])for(let O=1.4;O<15;O+=2.6)Y(_,_+.14,O,O+1.5,"#93680f");Y(-50,-38.8,1,1.28,"#93680f");let re=-44.4,B=5.2,K=-.1,te=-25,le=.95,k=_=>le*(K-_)/(K-te),A=(_,O,L,he,R,fe,ye,Me)=>{let xe=new Mt(1,1,1),De=xe.attributes.position;for(let Ce=0;Ce<De.count;Ce++){let w=De.getZ(Ce)>0?he:L;De.setXYZ(Ce,De.getX(Ce)>0?O:_,k(w)+(De.getY(Ce)>0?fe:R),w)}let ge=xe.toNonIndexed();ge.computeVertexNormals(),P(ge,ye,Me)},H="#41606a";g(re-B-1.6,re+B+1.6,-3.2,.02,-2.4,0,E,17),A(re-B,re+B,te,K-.3,-.16,.02,"#4a4d4c",13);for(let _=-1.2;_>te;_-=1.05)A(re-B+.25,re+B-.25,_-.05,_+.05,.02,.045,"#5d605e",5);for(let _ of[-1,1]){A(re+_*B-.28,re+_*B+.28,te,K-.5,-1,.62,H,13),A(re+_*B-.4,re+_*B+.4,te,K-.5,.58,.7,H,13),A(re+_*B-.4,re+_*B+.4,te,K-.5,-1.08,-.96,H,13);for(let O=-2;O>te;O-=2.1)A(re+_*B-.38,re+_*B+.38,O-.03,O+.03,-.96,.58,H,13);for(let O of[1.15,1.65])A(re+_*B-.025,re+_*B+.025,te,K-.5,O,O+.05,"#a8790f",13);for(let O=-.8;O>te;O-=2.1)A(re+_*B-.03,re+_*B+.03,O-.03,O+.03,.7,1.68,"#a8790f",13)}for(let _ of[-2.6,0,2.6])A(re+_-.15,re+_+.15,te,K-.5,-.8,-.16,"#2e474f",13);for(let _=0;_<9;_++){let O=re-B+.5+_*(B*2-1)/9;A(O+.03,O+(B*2-1)/9-.03,te-3.1,te-.05,-.1,0,"#000000",16)}{for(let he of[-1,1]){let R=re+he*(B+1.5);g(R-1.25,R+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,E,17);for(let fe of[-1.1,1.1])g(R-.32,R+.32,1,10.2,-21.5+fe-.28,-21.5+fe+.28,H,13),g(R-.5,R+.5,.98,1.12,-21.5+fe-.45,-21.5+fe+.45,"#33393c",13);for(let fe=0;fe<4;fe++){let ye=1.3+fe*2.2;M([R,ye,-21.5-1.1],[R,ye+2.1,-21.5+1.1],.07,H,13,8),g(R-.12,R+.12,ye+2.05,ye+2.22,-21.5-1.1,-21.5+1.1,H,13)}M([R-he*.75,k(-21.5)+.6,-21.5],[R-he*.75,5.6,-21.5],.11,"#9aa0a1",5,12),M([R-he*.75,5.4,-21.5],[R-he*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let fe=new Ze(.13,.15,.26,12);fe.translate(R,10.2+1.03,-21.5),P(fe,"#c23015",15)}for(let fe of[-1.1,1.1]){g(R-.335,R+.335,1.12,2.5,-21.5+fe-.295,-21.5+fe+.295,"#000000",16);for(let ye of[3.2,5.4,7.6])for(let Me of[-.33,.325])g(R+Me,R+Me+.01,ye-.25,ye+.25,-21.5+fe-.2,-21.5+fe+.2,"#35535d",13);g(R-.55,R-.35,10.2-.5,10.2-.1,-21.5+fe-.3,-21.5+fe+.3,"#22272a",13),g(R-.54,R-.36,10.2-.53,10.2-.49,-21.5+fe-.26,-21.5+fe+.26,"#f0dcae",15)}for(let fe=0;fe<22;fe++)g(R+he*.36,R+he*.4,1.2+fe*.4,1.24+fe*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}g(re-B-2.1,re+B+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,H,13),g(re-B-2.1,re+B+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,H,13),g(re-B-2.1,re+B+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let he of[-1.35,1.35])for(let R of[.5,1])g(re-B-2.1,re+B+2.1,10.2+.9+R,10.2+.94+R,-21.5+he-.02,-21.5+he+.02,"#a8790f",13);for(let he=0;he<=9;he++)for(let R of[-1.35,1.35])g(re-B-2.1+he*1.6-.02,re-B-2.1+he*1.6+.02,10.2+.9,10.2+1.92,-21.5+R-.02,-21.5+R+.02,"#a8790f",13);let L=re+B+.3;g(L,L+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),g(L-.03,L+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let he of[L,L+1.1,L+2.24])for(let R of[-1.12,1.06])g(he-.03,he+.09,10.2+.9,10.2+3.3,-21.5+R,-21.5+R+.07,"#9a9586",13);g(L-.15,L+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let _ of[-9,-20,-31]){let O=re+B+9.5;for(let[he,R]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])M([O+he,-3.4,_+R],[O+he*.8,.4,_+R*.8],.34,"#33302c",5,14);g(O-1.6,O+1.6,.3,1.35,_-1.6,_+1.6,E,17);for(let he of[-.8,.8]){let R=new Ze(.42,.6,.7,16);R.rotateZ(Math.PI/2),R.translate(O-1.95,.2,_+he),P(R,"#15161a",9)}g(O-2.45,O-2.3,-1,1.5,_-1.4,_+1.4,"#1b1d20",9);let L=new qn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(he=>new Pe(...he)),16);L.translate(O,1.35,_),P(L,"#a8790f",13),M([O+1.3,1.35,_+1.3],[O+1.3,3.1,_+1.3],.05,"#8a8f90",5),g(O+1.2,O+1.4,3.05,3.25,_+1.2,_+1.4,"#2f7d52",15)}for(let[_,O]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let L=re+B+9.9;g(L-.45,L+.45,1.22,1.34,O,_,"#4a4f52",5);for(let he of[-.45,.45]){for(let fe of[.5,1])g(L+he-.018,L+he+.018,1.34+fe,1.37+fe,O,_,"#a8790f",13);let R=Math.ceil((_-O)/1.3);for(let fe=0;fe<=R;fe++){let ye=O+(_-O)*fe/R;g(L+he-.022,L+he+.022,1.3,2.37,ye-.022,ye+.022,"#a8790f",13)}g(L+he-.012,L+he+.012,1.34,1.46,O,_,"#a8790f",13)}for(let he=O+.3;he<_;he+=.42)g(L-.44,L+.44,1.34,1.352,he,he+.05,"#6b7073",5);g(L-.36,L-.24,.98,1.22,O,_,"#3b4246",13),g(L+.24,L+.36,.98,1.22,O,_,"#3b4246",13)}g(re+B+9.4,re+B+10.4,0,1.3,-.6,.3,E,17);let N=(_,O)=>{g(_-.19,_+.19,0,.03,O-.19,O+.19,"#1b1d20",9);let L=new Ze(.035,.14,.62,14);L.translate(_,.34,O),P(L,"#b03d12",13);let he=new Ze(.078,.103,.14,14);he.translate(_,.4,O),P(he,"#b8b2a4",13)};for(let[_,O]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])N(_,O);let W=(_,O)=>{let L=new st;L.setAttribute("position",new $e(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),L.computeVertexNormals(),L.translate(_,.016,O),P(L,"#9a9484",1)};W(-47.2,15.4),W(-41.6,15.4),Y(-49,-39.8,15.9,16.15,"#9a9484"),g(-330,-92,-3.2,0,-.05,70,E,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([_,O],L)=>{let he=(R,fe,ye,Me,xe=1.1)=>M([_+R,ye,fe],[_+R,Me,fe],xe*.6,O,13,4);for(let R of[-9,9])he(R,4,0,40),he(R,26,0,36),M([_+R,36,4],[_+R,36,26],.55,O,13,4),M([_+R,14,4],[_+R,14,26],.6,O,13,4),M([_+R,14,26],[_+R,36,4],.35,O,13,4),M([_+R*.35,58,8],[_+R,40,4],.5,O,13,4),M([_+R*.35,58,8],[_+R,36,26],.45,O,13,4);for(let R of[14,40])M([_-9,R,4],[_+9,R,4],.6,O,13,4);M([_-9,36,26],[_+9,36,26],.55,O,13,4);for(let R of[-2.6,2.6]){M([_+R,38,2],[_+R,39,46],.75,O,13,4);let fe=L===1?.12:1.28,ye=42;M([_+R,38,2],[_+R,38+Math.sin(fe)*ye,2-Math.cos(fe)*ye],.7,O,13,4);for(let Me=1;Me<7;Me++){let xe=Me/7*ye;R>0&&M([_-2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],[_+2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],.3,O,13,4)}M([_+R,58,8],[_+R,38+Math.sin(fe)*ye*.72,2-Math.cos(fe)*ye*.72],.16,O,13,4)}g(_-3.5,_+3.5,39.5,44,32,42,"#a39d8d",13);{let R=new Ze(.5,.5,.8,8);R.translate(_,58.8,8),P(R,"#d03018",15)}});for(let[_,O]of[[-36.7,33],[-59.5,14.5]]){M([_,0,O],[_,15.5,O],.2,"#6f7678",5,10,void 0,.09),g(_-1.3,_+1.3,15.3,15.45,O-.06,O+.06,"#4a4f52",5);for(let L of[-1.1,-.4,.4,1.1])g(_+L-.24,_+L+.24,15,15.3,O-.3,O-.06,"#2b3033",13),g(_+L-.2,_+L+.2,14.97,15.03,O-.28,O-.08,"#f0dcae",15)}{g(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,E,17),g(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),g(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let L of[-1.1,1])for(let he of[-1.1,1])g(-36.5+L-.03,-36.5+L+.13,.2,2.7,4.2+he-.03,4.2+he+.13,"#8f8a7c",13);g(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let _=[];for(let O=0;O<2;O++)for(let L=0;L<3;L++){let he=6.9+L*12.7,R=[[3,2,3],[3,3,3]][O][L];for(let fe=0;fe<R;fe++)_.push([-68.5-O*2.62+l()*.04,fe*2.602,he+l()*.05,Math.PI/2])}for(let O=0;O<2;O++)for(let L=0;L<2+O;L++)_.push([-71.2-O*.02,L*2.602,0+O*0,Math.PI/2]);o.add(s(_.filter(O=>O[2]>1)))}let ce=_=>{let[O,L,he]=Xi,R=Math.hypot(L[0]-O[0],L[1]-O[1]),fe=Math.hypot(he[0]-L[0],he[1]-L[1]),ye=_*(R+fe);return ye<R?[O[0]+(L[0]-O[0])*ye/R,O[1]+(L[1]-O[1])*ye/R,Math.atan2(L[0]-O[0],L[1]-O[1])]:[L[0]+(he[0]-L[0])*(ye-R)/fe,L[1]+(he[1]-L[1])*(ye-R)/fe,Math.atan2(he[0]-L[0],he[1]-L[1])]},J=43+43.6;for(let _=0;_<22;_++){let[O,L,he]=ce((_+.5)/22),R=J/22+.5,fe=(ye,Me,xe,De,ge,Ce)=>{let w=new Mt(Me-ye,De-xe,R);w.translate((ye+Me)/2,(xe+De)/2,0),w.rotateY(he),w.translate(O,l()*.012,L),P(w,ge,Ce)};fe(-1.5,1.5,-3,.92,"#7d7362",1),fe(.95,1.55,.92,1.75,"#8b806d",2),fe(.88,1.62,1.75,1.9,"#968a74",1)}{let _=[0,1].map(L=>{let he=new Wn(1,1),R=he.attributes.position;for(let fe=0;fe<R.count;fe++){let ye=R.getX(fe),Me=R.getY(fe),xe=R.getZ(fe),De=Math.max(Math.abs(ye),Math.abs(Me),Math.abs(xe)),ge=.55,Ce=.86+.24*Math.abs(Math.sin(Math.round(ye*50)*.37+Math.round(Me*50)*.71+Math.round(xe*50)*.53+L*2));R.setXYZ(fe,ye*(1-ge+ge/De)*Ce,Me*(1-ge+ge/De)*Ce,xe*(1-ge+ge/De)*Ce)}return he.computeVertexNormals(),he}),O=[[],[]];for(let L=0;L<300;L++){let he=a(),[R,fe,ye]=ce(he),Me=a()<.5?1:-1,xe=a(),De=Me*(1.9+xe*3.1),ge=.85+a()*.8,Ce=.55-xe*2.1+l()*.18;O[L%2].push([R+Math.cos(ye)*De,Ce,fe-Math.sin(ye)*De,ge])}for(let L=0;L<46;L++){let he=L/46*6.283*1,R=4.3+a()*2.2;O[L%2].push([Xi[2][0]+Math.cos(he)*R,.35-(R-4.3)*.75,Xi[2][1]+Math.sin(he)*R,.8+a()*.6])}_.forEach((L,he)=>{let R=L;R.deleteAttribute("uv");let fe=R.attributes.position.count,ye=new Float32Array(fe*4);u.set("#9a8f7c");for(let De=0;De<fe;De++)ye.set([u.r,u.g,u.b,0],De*4);R.setAttribute("peint",new $e(ye,4));let Me=new on(R,d,O[he].length),xe=new je;O[he].forEach(([De,ge,Ce,w],S)=>{xe.compose(new oe(De,ge,Ce),new wt().setFromEuler(new In(a()*6,a()*6,a()*6)),new oe(w*(1+.3*l()),w*(.75+.25*a()),w*(1+.3*l()))),Me.setMatrixAt(S,xe)}),Me.computeBoundingSphere(),o.add(Me)})}{let[_,O]=Xi[2];{let L=new Ze(3.4,3.9,4.3,24);L.translate(_,-.95,O),P(L,E,17)}for(let L of[-.55,.55])for(let he of[-.55,.55])M([_+L*1.35,1.2,O+he*1.35],[_+L*.6,8.2,O+he*.6],.055,"#2c6b4a",13,8);for(let L=0;L<6;L++){let he=1.3+L*1.16,R=.72-L*.066,fe=R-.066;for(let[ye,Me,xe,De]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])M([_+ye*R,he,O+Me*R],[_+xe*fe,he+1.16,O+De*fe],.028,"#2c6b4a",13,5),M([_+ye*R,he,O+Me*R],[_+xe*R,he,O+De*R],.028,"#2c6b4a",13,5)}g(_-.9,_+.9,8.15,8.25,O-.9,O+.9,"#2b3134",13);for(let L of[.5,1])for(let he of[-.88,.88])g(_-.9,_+.9,8.25+L,8.29+L,O+he-.02,O+he+.02,"#2c6b4a",13),g(_+he-.02,_+he+.02,8.25+L,8.29+L,O-.9,O+.9,"#2c6b4a",13);{let L=new Ze(.24,.24,.55,14);L.translate(_,8.75,O),P(L,"#3fd084",15)}{let L=new Ze(.05,.32,.22,14);L.translate(_,9.15,O),P(L,"#2b3134",13)}}{let _=y(),O=new on(_,v,Q.length),L=new je;Q.forEach(([he,R,fe,ye,Me],xe)=>{L.compose(new oe(he,R,fe),new wt().setFromAxisAngle(new oe(1,0,0),a()*6),new oe(Me,ye,ye)),O.setMatrixAt(xe,L)}),O.computeBoundingSphere(),O.castShadow=O.receiveShadow=!0,o.add(O)}let ie=[0,1].map(_=>{let O=new Oe(pt(b.filter(L=>{let he=L.attributes.peint.array[3];return(he<4.5||he>16.5)==!!_})),_?d:v);return O.castShadow=O.receiveShadow=!0,o.add(O),O});try{await document.fonts.load("700 40px Oswald")}catch{}{let _=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],O=document.createElement("canvas");O.width=2048,O.height=1536;let L=O.getContext("2d");L.textBaseline="middle";let he=(ge,Ce,w,S,ne,_e)=>{L.save(),L.translate(Ce,w),L.scale(S/50,S/50),L.fillStyle=L.strokeStyle=ne,L.lineWidth=9,L.lineCap=L.lineJoin="round";let pe=we=>{L.beginPath(),we.forEach((ve,be)=>be?L.lineTo(...ve):L.moveTo(...ve))},Re=(we,ve,be,Ne=0,ze=7)=>{L.beginPath(),L.arc(we,ve,be,Ne,ze)};if(ge==="rame")for(let we of[-1,1])pe([[we*40,-44],[-we*22,24]]),L.stroke(),L.save(),L.translate(-we*30,34),L.rotate(we*.74),L.beginPath(),L.ellipse(0,0,11,21,0,0,7),L.fill(),L.restore();else if(ge==="soleil"){Re(0,0,23),L.fill();for(let we=0;we<10;we++){let ve=we*.6283;pe([[Math.cos(ve)*33,Math.sin(ve)*33],[Math.cos(ve)*46,Math.sin(ve)*46]]),L.stroke()}}else if(ge==="goutte")for(let[we,ve,be]of[[-14,4,1],[26,-18,.55]])L.beginPath(),L.moveTo(we,ve-44*be),L.bezierCurveTo(we+10*be,ve-14*be,we+28*be,ve,we+28*be,ve+14*be),L.arc(we,ve+14*be,28*be,0,Math.PI),L.bezierCurveTo(we-28*be,ve,we-10*be,ve-14*be,we,ve-44*be),L.fill();else ge==="lune"?(L.beginPath(),L.arc(-6,4,40,.5,5.2),L.quadraticCurveTo(-22,8,29,23),L.fill(),L.font="700 34px Oswald",L.textAlign="center",L.fillText("z",20,-4),L.font="700 24px Oswald",L.fillText("z",40,-28)):ge==="coeur"?(L.beginPath(),L.moveTo(0,42),L.bezierCurveTo(-70,-4,-34,-58,0,-22),L.bezierCurveTo(34,-58,70,-4,0,42),L.fill()):ge==="horloge"?(Re(0,0,40),L.stroke(),pe([[0,-24],[0,0],[18,12]]),L.stroke()):ge==="carton"?(L.lineWidth=8,pe([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),L.stroke(),pe([[0,0],[0,42]]),L.stroke()):(pe([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),L.stroke(),pe([[22,18],[40,34],[22,48]]),L.stroke());L.restore()},R=(ge,Ce,w,S,ne,_e,pe="left")=>{L.fillStyle=_e,L.letterSpacing=S>60?"5px":"2px",L.font=`700 ${S}px Oswald`;let Re=L.measureText(ge).width;Re>ne&&(L.font=`700 ${Math.floor(S*ne/Re)}px Oswald`),L.textAlign=pe,L.fillText(ge,Ce,w)};_.forEach(([ge,Ce,w,S,ne],_e)=>{let pe=_e%2*1024,Re=(_e>>1)*256;he(ne,pe+118,Re+122,84,S),R(ge,pe+236,Re+98,148,760,w),L.fillStyle=S,L.fillRect(pe+238,Re+181,70,8),R(Ce,pe+326,Re+187,46,670,w);let we=_e%4*512,ve=1024+(_e>>2)*256;he(ne,we+256,ve+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][_e]),R(ge,we+256,ve+184,96,470,"#1d2f3d","center")}),L.globalCompositeOperation="destination-out";for(let ge=0;ge<1500;ge++)L.globalAlpha=a()*.42,L.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);L.globalAlpha=.22;for(let ge=0;ge<2048;ge+=69)L.fillRect(ge,0,5,1024);let fe=new qt(O);fe.colorSpace=_t,fe.anisotropy=4;let ye=[],Me=(ge,Ce,w,S,ne,_e,pe,Re)=>{let we=new vt(ne,_e),ve=we.attributes.uv,[be,Ne,ze,ae]=Re?[ge%4*.25,1-(1024+(ge>>2)*256+256)/1536,.25,1/6]:[ge%2*.5,1-((ge>>1)*256+256)/1536,.5,1/6];for(let Te=0;Te<4;Te++)ve.setXY(Te,be+ve.getX(Te)*ze,Ne+ve.getY(Te)*ae);we.rotateY(pe),we.translate(Ce,w,S),ye.push(we)};for(let[ge,Ce,w]of U)Me(w,ge+1.286,2.62,Ce+6.8,9.2,2.3,Math.PI/2),Me(w,ge,2.55,Ce-.045,2.3,1.15,Math.PI,1);let xe=new Lt({map:fe,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});xe.onBeforeCompile=ge=>i(ge,e);let De=new Oe(pt(ye),xe);De.receiveShadow=!0,De.renderOrder=3,o.add(De),G=ge=>{let Ce=ye.length;Me(ge,1.286,2.62,6.8,9.2,2.3,Math.PI/2),Me(ge,-1.286,2.62,6.8,9.2,2.3,-Math.PI/2),Me(ge,0,2.55,-.045,2.3,1.15,Math.PI,1);let w=new Oe(pt(ye.splice(Ce)),xe);return w.renderOrder=3,w}}let ee=(_,O,L,he,R,fe,ye)=>{let Me=document.createElement("canvas");Me.width=1024,Me.height=Math.round(1024*O/_);let xe=Me.getContext("2d");xe.scale(1.6,1.6),ye(xe,640,Me.height/1.6);let De=new qt(Me);De.colorSpace=_t,De.anisotropy=4;let ge=new Lt({map:De,color:"#c4c4c4",alphaTest:.5});ge.onBeforeCompile=w=>i(w,e);let Ce=new Oe(new vt(_,O),ge);Ce.position.set(L,he,R),Ce.rotation.y=fe,Ce.receiveShadow=!0,o.add(Ce)},j=(_,O,L,he,R,fe,ye="center")=>{_.fillStyle=fe,_.font=`700 ${R}px Oswald`,_.letterSpacing="3px",_.textAlign=ye,_.textBaseline="middle",_.fillText(O,L,he)};ee(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(_,O,L)=>{_.fillStyle="#2b6285",_.fillRect(0,0,O,L),_.strokeStyle="#d8d2c0",_.lineWidth=7,_.strokeRect(12,12,O-24,L-24),j(_,"TERMINAL RO-RO",O/2,L*.37,78,"#e6dfcc"),j(_,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",O/2,L*.72,33,"#e6dfcc")}),ee(3,.9,re,10.43,-20.1,0,(_,O,L)=>{_.fillStyle="#b7a13a",_.fillRect(0,0,O,L),_.strokeStyle="#1b1d1f",_.lineWidth=12,_.strokeRect(10,10,O-20,L-20),j(_,"RAMPE 2",O/2,L*.54,128,"#1b1d1f")}),ee(.62,.62,-20.84,1.28,9.4,Math.PI/2,(_,O,L)=>{_.fillStyle="#d8d2c0",_.beginPath(),_.arc(O/2,L/2,O*.49,0,7),_.fill(),_.fillStyle="#8a1c10",_.beginPath(),_.arc(O/2,L/2,O*.46,0,7),_.fill(),_.fillStyle="#d8d2c0",_.fillRect(O*.18,L*.42,O*.64,L*.16)});let ue=new Ot({color:new Xe(.25,1,.55),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1,fog:!1});ue.onBeforeCompile=_=>{_.uniforms.lu=kd,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let de=new Oe(new vt(6,6),ue);return de.position.set(Xi[2][0],8.75,Xi[2][1]),de.renderOrder=17,o.add(de),o.userData.allege=()=>ie.forEach(_=>cs(_)),o.userData.outils={L:b,met:P,bo:g,tige:M,M:v,MP:d,tracteur:X,ROUES:Q,formeRoue:y,profil:Z,remorque:V,marque:G,fab:p,RA:re},o.userData.vit=(_,O)=>{de.quaternion.copy(O.quaternion);let L=_%4/4;kd.value=.22+1.1*Math.exp(-Math.pow((L-.5)*9,2))},o}var Ri=new URLSearchParams(location.search),Pi=i=>document.getElementById(i),ds=Pi("vue"),Pt=new Cc({canvas:ds,antialias:!0,powerPreference:"high-performance"});Pt.toneMapping=Qs;Pt.toneMappingExposure=1.42;var Yt=new mi,Mn=new gn(62,1,.05,900),gr=new oe(-.4,.15,-.9).normalize(),pn=new Js("#ffb878",4.4);pn.position.copy(gr).multiplyScalar(50);Yt.add(pn,pn.target);Yt.environmentIntensity=.8;Yt.fog=new Is("#caa081",.0052);Yt.fog.color.setRGB(.66,.55,.435);var Uv=new Vt,fs=(i,e,t)=>new Promise((n,r)=>Uv.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?_t:Ft,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Pt.capabilities.getMaxAnisotropy()),n(s)},0,r)),Xd={value:new oe(.5,.5,.5)},Bt=null,Un=null;async function Fv(){Bt=await gd(Pt,gr,"quai/nuages.webp?v=1"),Yt.add(Bt.voute);let i=performance.now(),e=0;for(;!Bt.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Zd(),Un=await vd("quai/vagues.webp?v=1",gr,Bt,Ru[Ri.get("mer")]?Ri.get("mer"):"clapot"),Yt.add(Un.mer),await Bv()}var _n=null,Yd={value:0};async function Bv(){let i=[0,1,2,3,4,5].map(()=>new oe),e=new Uint16Array(2560*4),t=16;for(let d=0;d<t;d++){let b=(d+.5)/t,P=b*b*Math.PI/2,g=Math.cos(P)*b*Math.PI/t*2*Math.PI/160;Pt.readRenderTargetPixels(Bt.cible,0,Math.floor(b*896),2560,1,e);for(let F=0;F<2560;F+=16){let I=(F/2560-.5)*2*Math.PI,m=[Math.sin(I)*Math.cos(P),0,Math.sin(P),0,-Math.cos(I)*Math.cos(P),0],M=[0,1,2].map(C=>ki.fromHalfFloat(e[F*4+C])*g);m[1]=-m[0],m[5]=-m[4];for(let C=0;C<6;C++)m[C]>0&&(i[C].x+=M[0]*m[C],i[C].y+=M[1]*m[C],i[C].z+=M[2]*m[C])}}let n=new oe(.17,.135,.105);for(let d of[0,1,4,5])i[d].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let d of i)d.multiplyScalar(1.02);_n=await Sd(Pt,gr,{coque:Ri.get("coque"),cube:i}),Pt.shadowMap.enabled=!0,Pt.shadowMap.type=sr,Pt.shadowMap.autoUpdate=!1,Pt.shadowMap.needsUpdate=!0;let r=new oe(24,3,0);pn.target.position.copy(r),pn.position.copy(r).addScaledVector(gr,140),pn.updateMatrixWorld(),pn.target.updateMatrixWorld();let s=new je().lookAt(pn.position,r,new oe(0,1,0)).setPosition(pn.position).invert(),o=new oe(1e9,1e9,1e9),c=o.clone().negate(),a=new oe;for(let d of[[-13,75,-1.5,22,-18,1],[mr?-64:-24,46,0,5,0,35]])for(let b=0;b<8;b++)a.set(d[b&1],d[2+(b>>1&1)],d[4+(b>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=pn.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),pn.shadow.mapSize.set(2048,1024),pn.shadow.bias=-6e-4,pn.shadow.normalBias=.05,pn.shadow.radius=2.2,pn.castShadow=!0,Yt.traverse(d=>{d.isMesh&&d.material.isMeshStandardMaterial&&(d.receiveShadow=!0)});let u=new mi,f=new rn({side:Kt,depthWrite:!1,vertexShader:Bt.dome.vertexShader,fragmentShader:Bt.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Bt.carte},b:{value:Bt.carte},f:{value:1},s:{value:gr}}}),h=new Oe(Bt.voute.geometry,f);u.add(h);let p=new Oe(new vt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Ot({color:new Xe().setRGB(.17,.135,.105)}));u.add(p);let x=Pt.toneMapping;Pt.toneMapping=0;let T=new ur(Pt),v=T.fromScene(u,0,.1,900,{size:128}).texture;_n.vitres.material.envMap=v,_n.vitres.material.envMapIntensity=1.25,Yt.add(_n.G),Yd.value=1,Un&&(Un.m.uniforms.bat.value=1),Pt.toneMapping=x,T.dispose();{let d=await fs("grain_b",0,nn),b=Ri.get("fond")||"g";b>"f"?Ti.add(await Ld({mat:wi,cube:i,brume:Ei,grain:d})):Ti.add(await wd(b==="b"?"b":"a",{leger:Si,cube:i,pieces:_n.pieces.material,brume:Ei,grain:d,sansCloture:b>"b",sansRoute:b>"c",sansPins:b>"d",sansVille:b>"e"})),b>"e"&&Ti.add(await Id({mat:wi,cube:i,brume:Ei,grain:d})),b>"d"&&Ti.add(await Cd({mat:wi,leger:Si,cube:i,brume:Ei,grain:d,temps:Ci})),b>"c"&&Ti.add(await Rd({leger:Si,cube:i,brume:Ei,usure:_n.cq,grain:d})),b>"b"&&Ti.add(await Ad({leger:Si,cube:i,usure:_n.cq,grain:d})),Yt.add(Ti),Ti.add(await Dd({mat:wi,cube:i,brume:Ei,grain:d})),mr&&(ai=await Vd({mat:wi,cube:i,brume:Ei,grain:d,temps:Ci,pile:_n.pile}),Yt.add(ai),Ri.has("sans")||(Yn=await Gd({mat:wi,cube:i,temps:Ci,pile:_n.pile,outils:ai.userData.outils}),Yt.add(Yn),Yc=Od({D:Yn.userData.man.userData.D,mat:wi,cube:i,J:mt,cam:Mn}),Yt.add(Yc.G)),Ri.has("roro")&&Yt.add(await Fd(Ri.get("roro"),{mat:wi,cube:i,outils:ai.userData.outils})),Un&&(Un.m.uniforms.gau.value=1,Un.m.uniforms.dig.value.forEach((P,g)=>P.set(...Xi[g])))),Pt.shadowMap.needsUpdate=!0}}function Zd(){let i=new mi,e=new rn({side:Kt,depthWrite:!1,vertexShader:Bt.dome.vertexShader,fragmentShader:Bt.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:gr}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Bt.carte;let t=new Oe(Bt.voute.geometry,e);i.add(t);let n=Pt.toneMapping;Pt.toneMapping=0;let r=new ur(Pt),s=r.fromScene(i,0,.1,900,{size:512});Pt.toneMapping=n,Yt.environment=s.texture,r.dispose();let o=new oe,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Pt.readRenderTargetPixels(Bt.cible,0,Math.floor(u*896),2560,1,c);for(let p=0;p<2560;p+=16)o.x+=ki.fromHalfFloat(c[p*4])*h,o.y+=ki.fromHalfFloat(c[p*4+1])*h,o.z+=ki.fromHalfFloat(c[p*4+2])*h}Xd.value.copy(o).multiplyScalar(Yt.environmentIntensity),window.__irr=o}var Ov={get value(){return Bt?Bt.dome.uniforms.a.value:null}},zv={get value(){return Bt?Bt.dome.uniforms.b.value:null}},Gv={get value(){return Bt?Bt.dome.uniforms.f.value:0}},Ei=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:Ov,cb:zv,cf:Gv}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},mr=!Ri.has("sans"),ai=null,Yn=null,Yc=null,Gu=(Ri.get("fond")||"g")>"c"?33.76:1500;async function kv(){let[i,e,t,n,r]=await Promise.all([fs("sol",1,$t),fs("relief",0,$t),fs("masque",0,$t),fs("grain_b",0,nn),fs("grain_c",0,nn)]),s=mr?new vt(1592,Gu):new vt(3e3,Gu);s.rotateX(-Math.PI/2),s.translate(mr?704:0,0,Gu/2);let o=s.attributes.uv,c=s.attributes.position;for(let v=0;v<c.count;v++)o.setXY(v,(c.getX(v)+20)/40,1-c.getZ(v)/33);let a=new Et({map:i,roughness:.9,metalness:0});a.onBeforeCompile=v=>{Object.assign(v.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Ci,uIrr:Xd,uBat:Yd}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Ei(v)};{let v=new Oe(s,a);v.renderOrder=7,Yt.add(v)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let v=0;v<=1;v++)for(let[d,b]of h)l.push(v?1500:mr?-92:-1500,b,d),f.push(((v?1500:mr?-92:-1500)+20)/40,1-Math.min(1.1,.02-b*.5)/33);let p=h.length;for(let v=0;v<p-1;v++)u.push(v,v+1,p+v,p+v,v+1,p+v+1);let x=new st;x.setAttribute("position",new $e(new Float32Array(l),3)),x.setAttribute("uv",new $e(new Float32Array(f),2)),x.setIndex(u),x.computeVertexNormals();let T=new Et({map:i,roughness:.85,side:2});T.onBeforeCompile=v=>Ei(v),Yt.add(new Oe(x,T))}var Ci={value:0},mt={x:0,z:28,a:-.1,b:-.13,vx:0,vz:0},ps={},Hd=0,Wc=Pi("manche"),$d=Pi("bout");function Vv(i,e){ps[i.pointerId]=e}ds.addEventListener("pointerdown",i=>{ds.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(ps).some(t=>t.g);Vv(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(Wc.style.left=i.clientX-58+"px",Wc.style.top=i.clientY-58+"px",Wc.classList.add("on")),Pi("mot").classList.remove("on")});ds.addEventListener("pointermove",i=>{let e=ps[i.pointerId];if(e&&(e.g||(mt.a-=(i.clientX-e.x)*.0052,mt.b=Math.max(-1.35,Math.min(.55,mt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));$d.style.transform=`translate(${t*s}px,${n*s}px)`}});var Kd=i=>{let e=ps[i.pointerId];e&&e.g&&(Wc.classList.remove("on"),$d.style.transform=""),delete ps[i.pointerId]};ds.addEventListener("pointerup",Kd);ds.addEventListener("pointercancel",Kd);var En=Math.min(2,devicePixelRatio||1);function So(){Pt.setPixelRatio(En),Pt.setSize(innerWidth,innerHeight,!1),Mn.aspect=innerWidth/innerHeight,Mn.fov=innerHeight>innerWidth?66:52,Mn.updateProjectionMatrix()}addEventListener("resize",So);So();var Ti=new ft;function Hv(){let i=Mn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*Mn.aspect),t=Math.abs(mt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(mt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;Ti.visible=o,_n&&(_n.G.visible=c||mt.z<4),Un&&(Un.mer.visible=c)}function Wu(i){let e=0,t=0;for(let u of Object.values(ps))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,p=Math.hypot(f,h);if(p>6){let x=Math.min(1,(p-6)/40)/p;e=f*x,t=h*x}}let n=Math.cos(mt.a),r=Math.sin(mt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s;if(mt.va){let u=mt.va.x-mt.x,f=mt.va.z-mt.z,h=Math.hypot(u,f)||1,p=Math.min(6.2,h*3);o=u/h*p,c=f/h*p}let a=1-Math.exp(-i*9);if(mt.vx+=(o-mt.vx)*a,mt.vz+=(c-mt.vz)*a,mt.x=Math.max(mr?-19.9:-19.5,Math.min(19.5,mt.x+mt.vx*i)),mt.z=Math.max(.45,Math.min(32.5,mt.z+mt.vz*i)),_n)for(let u of _n.BO){let f=mt.x-u,h=mt.z-.78,p=Math.hypot(f,h)||.001;p<.72&&(mt.x=u+f/p*.72,mt.z=Math.max(.45,.78+h/p*.72))}let l=Math.hypot(mt.vx,mt.vz);Hd+=l*i*4.3,Mn.position.set(mt.x,1.66+Math.sin(Hd*2)*.012*Math.min(1,l),mt.z),Mn.rotation.set(mt.b,mt.a,0,"YXZ"),window.__pret&&Hv()}var Wd=0,yo=0,Mo=0,qc=0,bo=0,Zc=!1,Xc=5,_o=0,Vu=3,qd=En,ku=Math.min(1.15,En);function Jd(i){if(Vu>0){Vu--;return}_o>0&&_o--,i<53?(bo=0,++qc>1&&(qc=0,_o>0?(Xc=Math.min(600,Xc*4),_o=0,En=Math.max(ku,En-.1),So()):Zc?En>ku&&(En=Math.max(ku,En-.2),So()):Zc=!0)):(qc=0,i>=57&&En<qd-.01?++bo>=Xc&&(bo=0,_o=5,En=Math.min(qd,En+.1),So()):bo=0)}document.addEventListener("visibilitychange",()=>{Vu=2,qc=bo=yo=Mo=0});function qu(i){let e=(i-Wd)/1e3||0,t=Math.min(.05,e);if(Wd=i,Ci.value+=t,Wu(t),ai&&ai.userData.vit(Ci.value,Mn),Yn&&Yn.userData.vit(Ci.value),Yc&&Yc.vit(Ci.value,t),Un&&(Un.m.uniforms.t.value=Ci.value),Bt&&(Bt.avance(t),(!Zc||yo&1)&&Bt.carreau()),Pt.render(Yt,Mn),e<1&&(yo++,Mo+=e),Mo>1){let n=yo/Mo;Pi("ips").textContent=Math.round(n)+" images/s \xB7 "+En.toFixed(1),Jd(n),yo=Mo=0}Hu||requestAnimationFrame(qu)}var Hu=0;Promise.all([kv(),Fv()]).then(()=>{Wu(0),Pt.render(Yt,Mn),ai&&(ai.userData.allege(),Yn&&Yn.userData.allege(),cs(_n.pieces)),Pi("mot").classList.add("on"),setTimeout(()=>Pi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(qu)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();Pi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",Pi("mot").classList.add("on")});var Wv=Ud(mt);window.__q={son:Wv,man:()=>Yn.userData.man,instant(i){Yn&&(Yn.userData.fige=i,Yn.userData.vit(2.5))},bat:()=>_n,regle(i){return Jd(i),[+En.toFixed(2),Zc,Xc]},mer:()=>Un,J:mt,cam:Mn,ciel:()=>Bt,sc:Yt,so:pn,gl:Pt,ambiance:Zd,voir(i,e,t,n){Hu=1,Object.assign(mt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),Wu(0),ai&&ai.userData.vit(2.5,Mn),Pt.render(Yt,Mn)},info:Pt.info,reprend(){Hu=0,requestAnimationFrame(qu)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
