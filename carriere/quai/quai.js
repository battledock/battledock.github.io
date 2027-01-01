var Hu=0,Qc=1,Wu=2;var Ki=1,Xu=2,Nr=3,Li=0,Wt=1,Yt=2,pi=0,Ur=1,Ji=2,jc=3,el=4,qu=5;var $i=100,Yu=101,Zu=102,Ku=103,Ju=104,$u=200,Qu=201,ju=202,eh=203,tl=204,nl=205,th=206,nh=207,ih=208,rh=209,sh=210,oh=211,ah=212,ch=213,lh=214,Po=0,Io=1,Lo=2,yr=3,Do=4,No=5,Uo=6,Fo=7,ha=0,uh=1,hh=2,$n=0,il=1,rl=2,sl=3,ol=4,al=5,Is=6,cl=7;var ll=300,mi=301,Di=302,Ls=303,Ds=304,$t=1e3,Tn=1001,Ht=1002,Bt=1003,fa=1004;var ul=1005;var Gt=1006,fh=1007;var gi=1008;var en=1009,hl=1010,fl=1011,Fr=1012,da=1013,Hn=1014,pn=1015,Mn=1016,pa=1017,ma=1018,Qi=1020,dl=35902,pl=35899,ml=1021,gl=1022,Sn=1023,Zn=1026,Qn=1027,Br=1028,ga=1029,Ni=1030,xa=1031;var va=1033,Ns=33776,Us=33777,Fs=33778,Bs=33779,_a=35840,ya=35841,Ma=35842,Sa=35843,ba=36196,wa=37492,Aa=37496,Ta=37488,Ea=37489,Os=37490,Ra=37491,Ca=37808,Pa=37809,Ia=37810,La=37811,Da=37812,Na=37813,Ua=37814,Fa=37815,Ba=37816,Oa=37817,za=37818,Ga=37819,ka=37820,Va=37821,Ha=36492,Wa=36494,Xa=36495,qa=36283,Ya=36284,zs=36285,Za=36286;var cs=2300,Bo=2301,Eo=2302,Vc=2303,Hc=2400,Wc=2401,Xc=2402;var dh=3200;var Gs=0,ph=1,Dt="",Tt="srgb",ls="srgb-linear",us="linear",vt="srgb";var Ro=7680;var mh=519,gh=512,xh=513,vh=514,xl=515,_h=516,yh=517,vl=518,_l=519,Mh=35044;var yl="300 es",En=2e3,Mr=2001;function Yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zf.Float16Array=Float16Array);function Kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=Sr("canvas");return i.style.display="block",i}var cu={},br=null;function Ml(...i){let e="THREE."+i.shift();br?br("log",e,...i):console.log(e,...i)}function bh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=bh(i);let e="THREE."+i.shift();if(br)br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=bh(i);let e="THREE."+i.shift();if(br)br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in cu||(cu[e]=!0,it(...i))}function wh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ah={[Po]:Po,[Lo]:Uo,[Do]:Do,[yr]:No,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[No]:yr},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Oo=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Jf(i,e){return(i%e+e)%e}function gc(i,e,t){return(1-t)*i+t*e}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],p=s[o+1],x=s[o+2],T=s[o+3];if(f!==T||a!==h||l!==p||u!==x){let v=a*h+l*p+u*x+f*T;v<0&&(h=-h,p=-p,x=-x,T=-T,v=-v);let m=1-c;if(v<.9995){let S=Math.acos(v),w=Math.sin(S);m=Math.sin(m*S)/w,c=Math.sin(c*S)/w,a=a*m+h*c,l=l*m+p*c,u=u*m+x*c,f=f*m+T*c}else{a=a*m+h*c,l=l*m+p*c,u=u*m+x*c,f=f*m+T*c;let S=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=S,l*=S,u*=S,f*=S}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],p=s[o+2],x=s[o+3];return e[t]=c*x+u*f+a*p-l*h,e[t+1]=a*x+u*h+l*f-c*p,e[t+2]=l*x+u*p+c*h-a*f,e[t+3]=u*x-c*f-a*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),p=a(r/2),x=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"YZX":this._x=h*u*f+l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f-h*p*x;break;case"XZY":this._x=h*u*f-l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f+h*p*x;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-a)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(n>c&&n>f){let p=2*Math.sqrt(1+n-c-f);this._w=(u-a)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(c>f){let p=2*Math.sqrt(1+c-n-f);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(a+u)/p}else{let p=2*Math.sqrt(1+f-n-c);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(a+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new j,lu=new Ut,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],T=r[0],v=r[3],m=r[6],S=r[1],w=r[4],g=r[7],I=r[2],E=r[5],d=r[8];return s[0]=o*T+c*S+a*I,s[3]=o*v+c*w+a*E,s[6]=o*m+c*g+a*d,s[1]=l*T+u*S+f*I,s[4]=l*v+u*w+f*E,s[7]=l*m+u*g+f*d,s[2]=h*T+p*S+x*I,s[5]=h*v+p*w+x*E,s[8]=h*m+p*g+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,p=l*s-o*a,x=t*f+n*h+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return e[0]=f*T,e[1]=(r*l-u*n)*T,e[2]=(c*n-r*o)*T,e[3]=h*T,e[4]=(u*t-r*a)*T,e[5]=(r*s-c*t)*T,e[6]=p*T,e[7]=(n*a-l*t)*T,e[8]=(o*t-n*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new st,uu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dt?us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:e,whitePoint:n,transfer:us,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var pt=jf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Sr("canvas")),rr.width=e.width,rr.height=e.height;let r=rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ci(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(_c(r[o].image)):s.push(_c(r[o]))}else s=_c(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var td=0,yc=new j,an=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,r=Tn,s=Gt,o=gi,c=Sn,a=en,l=i.DEFAULT_ANISOTROPY,u=Dt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Or(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ht:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ht:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=ll;an.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],p=a[5],x=a[9],T=a[2],v=a[6],m=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-T)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+T)<.1&&Math.abs(x+v)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,g=(p+1)/2,I=(m+1)/2,E=(u+h)/4,d=(f+T)/4,b=(x+v)/4;return w>g&&w>I?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=E/n,s=d/n):g>I?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=E/r,s=b/r):I<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),n=d/s,r=b/s),this.set(n,r,s,t),this}let S=Math.sqrt((v-x)*(v-x)+(f-T)*(f-T)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(v-x)/S,this.y=(f-T)/S,this.z=(h-u)/S,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new an({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qi=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ar=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v)}set(e,t,n,r,s,o,c,a,l,u,f,h,p,x,T,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=c,m[13]=a,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=T,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),s=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,x=c*u,T=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=p+x*l,t[5]=h-T*l,t[9]=-c*a,t[2]=T-h*l,t[6]=x+p*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,p=a*f,x=l*u,T=l*f;t[0]=h+T*c,t[4]=x*c-p,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=p*c-x,t[6]=T+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,p=a*f,x=l*u,T=l*f;t[0]=h-T*c,t[4]=-o*f,t[8]=x+p*c,t[1]=p+x*c,t[5]=o*u,t[9]=T-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,p=o*f,x=c*u,T=c*f;t[0]=a*u,t[4]=x*l-p,t[8]=h*l+T,t[1]=a*f,t[5]=T*l+h,t[9]=p*l-x,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,p=o*l,x=c*a,T=c*l;t[0]=a*u,t[4]=T-h*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=p*f+x,t[10]=h-T*f}else if(e.order==="XZY"){let h=o*a,p=o*l,x=c*a,T=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+T,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=c*u,t[10]=T*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Si.crossVectors(n,gn),Si.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Si.crossVectors(n,gn)),Si.normalize(),Qs.crossVectors(gn,Si),r[0]=Si.x,r[4]=Qs.x,r[8]=gn.x,r[1]=Si.y,r[5]=Qs.y,r[9]=gn.y,r[2]=Si.z,r[6]=Qs.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],T=n[6],v=n[10],m=n[14],S=n[3],w=n[7],g=n[11],I=n[15],E=r[0],d=r[4],b=r[8],B=r[12],R=r[1],G=r[5],ae=r[9],J=r[13],se=r[2],H=r[6],W=r[10],q=r[14],D=r[3],O=r[7],k=r[11],te=r[15];return s[0]=o*E+c*R+a*se+l*D,s[4]=o*d+c*G+a*H+l*O,s[8]=o*b+c*ae+a*W+l*k,s[12]=o*B+c*J+a*q+l*te,s[1]=u*E+f*R+h*se+p*D,s[5]=u*d+f*G+h*H+p*O,s[9]=u*b+f*ae+h*W+p*k,s[13]=u*B+f*J+h*q+p*te,s[2]=x*E+T*R+v*se+m*D,s[6]=x*d+T*G+v*H+m*O,s[10]=x*b+T*ae+v*W+m*k,s[14]=x*B+T*J+v*q+m*te,s[3]=S*E+w*R+g*se+I*D,s[7]=S*d+w*G+g*H+I*O,s[11]=S*b+w*ae+g*W+I*k,s[15]=S*B+w*J+g*q+I*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],T=e[7],v=e[11],m=e[15],S=a*p-l*h,w=c*p-l*f,g=c*h-a*f,I=o*p-l*u,E=o*h-a*u,d=o*f-c*u;return t*(T*S-v*w+m*g)-n*(x*S-v*I+m*E)+r*(x*w-T*I+m*d)-s*(x*g-T*E+v*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],T=e[13],v=e[14],m=e[15],S=t*c-n*o,w=t*a-r*o,g=t*l-s*o,I=n*a-r*c,E=n*l-s*c,d=r*l-s*a,b=u*T-f*x,B=u*v-h*x,R=u*m-p*x,G=f*v-h*T,ae=f*m-p*T,J=h*m-p*v,se=S*J-w*ae+g*G+I*R-E*B+d*b;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/se;return e[0]=(c*J-a*ae+l*G)*H,e[1]=(r*ae-n*J-s*G)*H,e[2]=(T*d-v*E+m*I)*H,e[3]=(h*E-f*d-p*I)*H,e[4]=(a*R-o*J-l*B)*H,e[5]=(t*J-r*R+s*B)*H,e[6]=(v*g-x*d-m*w)*H,e[7]=(u*d-h*g+p*w)*H,e[8]=(o*ae-c*R+l*b)*H,e[9]=(n*R-t*ae-s*b)*H,e[10]=(x*E-T*g+m*S)*H,e[11]=(f*g-u*E-p*S)*H,e[12]=(c*B-o*G-a*b)*H,e[13]=(t*G-n*B+r*b)*H,e[14]=(T*w-x*I-v*S)*H,e[15]=(u*I-f*w+h*S)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,p=s*u,x=s*f,T=o*u,v=o*f,m=c*f,S=a*l,w=a*u,g=a*f,I=n.x,E=n.y,d=n.z;return r[0]=(1-(T+m))*I,r[1]=(p+g)*I,r[2]=(x-w)*I,r[3]=0,r[4]=(p-g)*E,r[5]=(1-(h+m))*E,r[6]=(v+S)*E,r[7]=0,r[8]=(x+w)*d,r[9]=(v-S)*d,r[10]=(1-(h+T))*d,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=sr.set(r[0],r[1],r[2]).length(),c=sr.set(r[4],r[5],r[6]).length(),a=sr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Un.copy(this);let l=1/o,u=1/c,f=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=f,Un.elements[9]*=f,Un.elements[10]*=f,t.setFromRotationMatrix(Un),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=En,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r),x,T;if(a)x=s/(o-s),T=o*s/(o-s);else if(c===En)x=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(c===Mr)x=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=En,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),p=-(n+r)/(n-r),x,T;if(a)x=1/(o-s),T=o/(o-s);else if(c===En)x=-2/(o-s),T=-(o+s)/(o-s);else if(c===Mr)x=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new j,Un=new ut,nd=new j(0,0,0),id=new j(1,1,1),Si=new j,Qs=new j,gn=new j,fu=new ut,du=new Ut,Rn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rd=0,pu=new j,or=new Ut,ni=new ut,js=new j,jr=new j,sd=new j,od=new Ut,mu=new j(1,0,0),gu=new j(0,1,0),xu=new j(0,0,1),vu={type:"added"},ad={type:"removed"},ar={type:"childadded",child:null},Mc={type:"childremoved",child:null},Sc=!0,bc=!0,vn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Rn,n=new Ut,r=new j(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new st}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?js.copy(e):js.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(jr,js,this.up):ni.lookAt(js,jr,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),or.setFromRotationMatrix(ni),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),ar.child=e,this.dispatchEvent(ar),ar.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),x=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=e}};vn.DEFAULT_UP=new j(0,1,0);var Et=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let T of e.hand.values()){let v=t.getJointPose(T,n),m=this._getHandJoint(l,T);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=Jf(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=wc(o,s,e+1/3),this.g=wc(o,s,e),this.b=wc(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return pt.workingToColorSpace(on.copy(this),e),Math.round(ht(on.r*255,0,255))*65536+Math.round(ht(on.g*255,0,255))*256+Math.round(ht(on.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Tt){pt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Gi),Fn.s===0&&(Fn.h=Gi.h),Gi.s===0&&(Gi.h=Fn.h);let n=gc(Fn.h,Gi.h,t),r=gc(Fn.s,Gi.s,t),s=gc(Fn.l,Gi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new qe;qe.NAMES=Th;var fs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var li=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new j,ii=new j,Ac=new j,ri=new j,cr=new j,lr=new j,_u=new j,Tc=new j,Ec=new j,Rc=new j,Cc=new St,Pc=new St,Ic=new St,ds=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Bn.subVectors(r,t),ii.subVectors(n,t),Ac.subVectors(e,t);let o=Bn.dot(Bn),c=Bn.dot(ii),a=Bn.dot(Ac),l=ii.dot(ii),u=ii.dot(Ac),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(l*a-c*u)*h,x=(o*u-c*a)*h;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,ri)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ri.x),a.addScaledVector(o,ri.y),a.addScaledVector(c,ri.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Ic.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cc,s.x),o.addScaledVector(Pc,s.y),o.addScaledVector(Ic,s.z),o}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),ii.subVectors(e,t),Bn.cross(ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Bn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;cr.subVectors(r,n),lr.subVectors(s,n),Tc.subVectors(e,n);let a=cr.dot(Tc),l=lr.dot(Tc);if(a<=0&&l<=0)return t.copy(n);Ec.subVectors(e,r);let u=cr.dot(Ec),f=lr.dot(Ec);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(cr,o);Rc.subVectors(e,s);let p=cr.dot(Rc),x=lr.dot(Rc);if(x>=0&&p<=x)return t.copy(s);let T=p*l-a*x;if(T<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(lr,c);let v=u*x-p*f;if(v<=0&&f-u>=0&&p-x>=0)return _u.subVectors(s,r),c=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(_u,c);let m=1/(v+T+h);return o=T*m,c=h*m,t.copy(n).addScaledVector(cr,o).addScaledVector(lr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(es),to.subVectors(this.max,es),ur.subVectors(e.a,es),hr.subVectors(e.b,es),fr.subVectors(e.c,es),!Lc(ld,ur,hr,fr,to)))return!1;bi.subVectors(hr,ur),wi.subVectors(fr,hr),ki.subVectors(ur,fr);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-ki.z,ki.y,bi.z,0,-bi.x,wi.z,0,-wi.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-ki.y,ki.x,0];return Lc(t,ur,hr,fr,to)?(no.crossVectors(bi,wi),t=[no.x,no.y,no.z],Lc(t,ur,hr,fr,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new j,new j,new j,new j,new j,new j,new j,new j],On=new j,eo=new Jn,ur=new j,hr=new j,fr=new j,bi=new j,wi=new j,ki=new j,es=new j,to=new j,no=new j,Vi=new j,ld=[1,0,0,0,1,0,0,0,1];function Lc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Vi.fromArray(i,s);let c=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),a=e.dot(Vi),l=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Vt=new j,io=new Pe,ud=0,$e=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$f(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.array)}};var Er=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},hd=new Jn,ts=new j,Dc=new j,Ti=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ts,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(Dc)),this.expandByPoint(ts.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fd=0,An=new ut,Nc=new vn,dr=new j,xn=new Jn,ns=new Jn,Xn=new j,ro=new j,so=new j,at=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?Rr:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,xn.min),so.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];ns.setFromBufferAttribute(c),this.morphTargetsRelative?(ro.addVectors(xn.min,ns.min),so.addVectors(xn.max,ns.max),xn.expandByPoint(ro),xn.expandByPoint(so)):(xn.expandByPoint(ns.min),xn.expandByPoint(ns.max))}xn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Xn.fromBufferAttribute(c,l),a&&(dr.fromBufferAttribute(e,l),Xn.add(dr)),r=Math.max(r,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let B=0;B<n.count;B++)c[B]=new j,a[B]=new j;let u=new j,f=new j,h=new j,p=new Pe,x=new Pe,T=new Pe,v=new j,m=new j;function S(B,R,G){l[B]=l[R]=l[G]=1,u.fromBufferAttribute(n,B),f.fromBufferAttribute(n,R),h.fromBufferAttribute(n,G),p.fromBufferAttribute(s,B),x.fromBufferAttribute(s,R),T.fromBufferAttribute(s,G),f.sub(u),h.sub(u),x.sub(p),T.sub(p);let ae=1/(x.x*T.y-T.x*x.y);isFinite(ae)&&(v.copy(f).multiplyScalar(T.y).addScaledVector(h,-x.y).multiplyScalar(ae),m.copy(h).multiplyScalar(x.x).addScaledVector(f,-T.x).multiplyScalar(ae),c[B].add(v),c[R].add(v),c[G].add(v),a[B].add(m),a[R].add(m),a[G].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let B=0,R=w.length;B<R;++B){let G=w[B],ae=G.start,J=G.count;for(let se=ae,H=Math.min(e.count,ae+J);se<H;se+=3)S(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let g=new j,I=new j,E=new j,d=new j;function b(B){E.fromBufferAttribute(r,B),d.copy(E);let R=c[B];g.copy(R),g.sub(E.multiplyScalar(E.dot(R))).normalize(),g.lengthSq()===0&&(Math.abs(d.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(d,g).normalize()),I.crossVectors(d,R);let ae=I.dot(a[B])<0?-1:1;o.setXYZW(B,g.x,g.y,g.z,ae)}for(let B=0,R=n.count;B<R;++B)l[B]&&b(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let r=new j,s=new j,o=new j,c=new j,a=new j,l=new j,u=new j,f=new j;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),T=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,v),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,x),a.fromBufferAttribute(n,T),l.fromBufferAttribute(n,v),c.add(u),a.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(T,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),p=0,x=0;for(let T=0,v=a.length;T<v;T++){c.isInterleavedBufferAttribute?p=a[T]*c.data.stride+c.offset:p=a[T]*u;for(let m=0;m<u;m++)h[x++]=l[p++]}return new $e(h,u,f)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);a.push(p)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new j,dd=new j,pd=new st,zn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Uc.subVectors(n,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Uc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pd.getNormalMatrix(e),r=this.coplanarPoint(Uc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},md=0,ui=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Ur,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new j,Fc=new j,oo=new j,ao=new j,ko=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(Fc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(oo),c=ao.dot(this.direction),a=-ao.dot(oo),l=ao.lengthSq(),u=Math.abs(1-o*o),f,h,p,x;if(u>0)if(f=o*a-c,h=o*c-a,x=s*u,f>=0)if(h>=-x)if(h<=x){let T=1/u;f*=T,h*=T,p=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;else h<=-x?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l):h<=x?(f=0,h=Math.min(Math.max(-s,-a),s),p=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),p=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),p=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Fc).addScaledVector(oo,h),p}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,p=e.z-o.z,x=t.x-o.x,T=t.y-o.y,v=t.z-o.z,m=n.x-o.x,S=n.y-o.y,w=n.z-o.z,g=Math.abs(a),I=Math.abs(l),E=Math.abs(u),d,b,B,R,G,ae,J,se,H,W,q,D;if(g>=I&&g>=E?(B=a,ae=f,H=x,D=m,a>=0?(d=l,b=u,R=h,G=p,J=T,se=v,W=S,q=w):(d=u,b=l,R=p,G=h,J=v,se=T,W=w,q=S)):I>=E?(B=l,ae=h,H=T,D=S,l>=0?(d=u,b=a,R=p,G=f,J=v,se=x,W=w,q=m):(d=a,b=u,R=f,G=p,J=x,se=v,W=m,q=w)):(B=u,ae=p,H=v,D=w,u>=0?(d=a,b=l,R=f,G=h,J=x,se=T,W=m,q=S):(d=l,b=a,R=h,G=f,J=T,se=x,W=S,q=m)),B===0)return null;let O=d/B,k=b/B,te=1/B,V=R-O*ae,re=G-k*ae,U=J-O*H,F=se-k*H,ce=W-O*D,ge=q-k*D,N=ce*F-ge*U,Y=V*ge-re*ce,oe=U*re-F*V;if(r){if(N<0||Y<0||oe<0)return null}else if((N<0||Y<0||oe<0)&&(N>0||Y>0||oe>0))return null;let ee=N+Y+oe;if(ee===0)return null;let fe=te*(N*ae+Y*H+oe*D);return(ee>0?fe<0:fe>0)?null:this.at(fe/ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new ut,Hi=new ko,co=new Ti,Mu=new j,lo=new j,uo=new j,ho=new j,Su=new j,bu=new j,wu=new j,fo=new Pe,po=new Pe,mo=new Pe,Bc=new St,go=new St,Au=new j,xo=new j,Ye=class extends vn{constructor(e=new at,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){go.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(Bc.fromBufferAttribute(o[l],t),c?go.addScaledVector(Bc,f):go.addScaledVector(Bc.sub(n),f))}n.add(go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(co.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(co,Mu)===null||Hi.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,T=h.length;x<T;x++){let v=h[x],m=o[v.materialIndex],S=Math.max(v.start,p.start),w=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let g=S,I=w;g<I;g+=3){let E=c.getX(g),d=c.getX(g+1),b=c.getX(g+2);r=vo(this,m,e,n,l,u,f,E,d,b),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),T=Math.min(c.count,p.start+p.count);for(let v=x,m=T;v<m;v+=3){let S=c.getX(v),w=c.getX(v+1),g=c.getX(v+2);r=vo(this,o,e,n,l,u,f,S,w,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,T=h.length;x<T;x++){let v=h[x],m=o[v.materialIndex],S=Math.max(v.start,p.start),w=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let g=S,I=w;g<I;g+=3){let E=g,d=g+1,b=g+2;r=vo(this,m,e,n,l,u,f,E,d,b),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),T=Math.min(a.count,p.start+p.count);for(let v=x,m=T;v<m;v+=3){let S=v,w=v+1,g=v+2;r=vo(this,o,e,n,l,u,f,S,w,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function gd(i,e,t,n,r,s,o,c){let a;if(e.side===Wt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Li,c),a===null)return null;xo.copy(c),xo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xo);return l<t.near||l>t.far?null:{distance:l,point:xo.clone(),object:i}}function vo(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,lo),i.getVertexAttribute("position",a,uo),i.getVertexAttribute("position",l,ho);let u=gd(i,e,t,n,lo,uo,ho,Au);if(u){let f=new j;ds.getBarycoord(Au,lo,uo,ho,f),r&&(i.getVertexAttribute("uv",c,fo),i.getVertexAttribute("uv",a,po),i.getVertexAttribute("uv",l,mo),u.uv=new Pe().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),s&&(i.getVertexAttribute("uv1",c,fo),i.getVertexAttribute("uv1",a,po),i.getVertexAttribute("uv1",l,mo),u.uv1=new Pe().addScaledVector(fo,f.x).addScaledVector(po,f.y).addScaledVector(mo,f.z)),o&&(i.getVertexAttribute("normal",c,Su),i.getVertexAttribute("normal",a,bu),i.getVertexAttribute("normal",l,wu),u.normal=new j().addScaledVector(Su,f.x).addScaledVector(bu,f.y).addScaledVector(wu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new j,materialIndex:0};ds.getNormal(lo,uo,ho,h.normal),u.face=h,u.barycoord=f}return u}var ps=class extends an{constructor(e=null,t=1,n=1,r,s,o,c,a,l=Bt,u=Bt,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class extends $e{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new ut,Tu=new ut,_o=[],Eu=new Jn,xd=new ut,is=new Ye,rs=new Ti,Gn=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,xd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Eu.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),rs.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),e.ray.intersectsSphere(rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,pr),Tu.multiplyMatrices(n,pr),is.matrixWorld=Tu,is.raycast(e,_o);for(let o=0,c=_o.length;o<c;o++){let a=_o[o];a.instanceId=s,a.object=this,t.push(a)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(r*this.count),r,this.count,Br,pn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new Ti,vd=new Pe(.5,.5),yo=new j,Ei=class{constructor(e=new zn,t=new zn,n=new zn,r=new zn,s=new zn,o=new zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],p=s[7],x=s[8],T=s[9],v=s[10],m=s[11],S=s[12],w=s[13],g=s[14],I=s[15];if(r[0].setComponents(l-o,p-u,m-x,I-S).normalize(),r[1].setComponents(l+o,p+u,m+x,I+S).normalize(),r[2].setComponents(l+c,p+f,m+T,I+w).normalize(),r[3].setComponents(l-c,p-f,m-T,I-w).normalize(),n)r[4].setComponents(a,h,v,g).normalize(),r[5].setComponents(l-a,p-h,m-v,I-g).normalize();else if(r[4].setComponents(l-a,p-h,m-v,I-g).normalize(),t===En)r[5].setComponents(l+a,p+h,m+v,I+g).normalize();else if(t===Mr)r[5].setComponents(a,h,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=vd.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yo.x=r.normal.x>0?e.max.x:e.min.x,yo.y=r.normal.y>0?e.max.y:e.min.y,yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new ut,Vo=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ru.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ei),n[r].setFromProjectionMatrix(Ru,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ei),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ms=class extends an{constructor(e=[],t=mi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cn=class extends an{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends an{constructor(e,t,n=Hn,r,s,o,c=Bt,a=Bt,l,u=Zn,f=1){if(u!==Zn&&u!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gs=class extends fi{constructor(e,t=Hn,n=mi,r,s,o=Bt,c=Bt,a,l=Zn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xs=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class i extends at{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(f,2));function x(T,v,m,S,w,g,I,E,d,b,B){let R=g/d,G=I/b,ae=g/2,J=I/2,se=E/2,H=d+1,W=b+1,q=0,D=0,O=new j;for(let k=0;k<W;k++){let te=k*G-J;for(let V=0;V<H;V++){let re=V*R-ae;O[T]=re*S,O[v]=te*w,O[m]=se,l.push(O.x,O.y,O.z),O[T]=0,O[v]=0,O[m]=E>0?1:-1,u.push(O.x,O.y,O.z),f.push(V/d),f.push(1-k/b),q+=1}}for(let k=0;k<b;k++)for(let te=0;te<d;te++){let V=h+te+H*k,re=h+te+H*(k+1),U=h+(te+1)+H*(k+1),F=h+(te+1)+H*k;a.push(V,re,F),a.push(re,U,F),D+=6}c.addGroup(p,D,B),p+=D,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var et=class i extends at{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],x=0,T=[],v=n/2,m=0;S(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function S(){let g=new j,I=new j,E=0,d=(t-e)/n;for(let b=0;b<=s;b++){let B=[],R=b/s,G=R*(t-e)+e;for(let ae=0;ae<=r;ae++){let J=ae/r,se=J*a+c,H=Math.sin(se),W=Math.cos(se);I.x=G*H,I.y=-R*n+v,I.z=G*W,f.push(I.x,I.y,I.z),g.set(H,d,W).normalize(),h.push(g.x,g.y,g.z),p.push(J,1-R),B.push(x++)}T.push(B)}for(let b=0;b<r;b++)for(let B=0;B<s;B++){let R=T[B][b],G=T[B+1][b],ae=T[B+1][b+1],J=T[B][b+1];(e>0||B!==0)&&(u.push(R,G,J),E+=3),(t>0||B!==s-1)&&(u.push(G,ae,J),E+=3)}l.addGroup(m,E,0),m+=E}function w(g){let I=x,E=new Pe,d=new j,b=0,B=g===!0?e:t,R=g===!0?1:-1;for(let ae=1;ae<=r;ae++)f.push(0,v*R,0),h.push(0,R,0),p.push(.5,.5),x++;let G=x;for(let ae=0;ae<=r;ae++){let se=ae/r*a+c,H=Math.cos(se),W=Math.sin(se);d.x=B*W,d.y=v*R,d.z=B*H,f.push(d.x,d.y,d.z),h.push(0,R,0),E.x=H*.5+.5,E.y=W*.5*R+.5,p.push(E.x,E.y),x++}for(let ae=0;ae<r;ae++){let J=I+ae,se=G+ae;g===!0?u.push(se,se+1,J):u.push(se+1,se,J),b+=3}l.addGroup(m,b,g===!0?1:2),m+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ho=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(s.slice(),3)),this.setAttribute("uv",new _t(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(S){let w=new j,g=new j,I=new j;for(let E=0;E<t.length;E+=3)p(t[E+0],w),p(t[E+1],g),p(t[E+2],I),a(w,g,I,S)}function a(S,w,g,I){let E=I+1,d=[];for(let b=0;b<=E;b++){d[b]=[];let B=S.clone().lerp(g,b/E),R=w.clone().lerp(g,b/E),G=E-b;for(let ae=0;ae<=G;ae++)ae===0&&b===E?d[b][ae]=B:d[b][ae]=B.clone().lerp(R,ae/G)}for(let b=0;b<E;b++)for(let B=0;B<2*(E-b)-1;B++){let R=Math.floor(B/2);B%2===0?(h(d[b][R+1]),h(d[b+1][R]),h(d[b][R])):(h(d[b][R+1]),h(d[b+1][R+1]),h(d[b+1][R]))}}function l(S){let w=new j;for(let g=0;g<s.length;g+=3)w.x=s[g+0],w.y=s[g+1],w.z=s[g+2],w.normalize().multiplyScalar(S),s[g+0]=w.x,s[g+1]=w.y,s[g+2]=w.z}function u(){let S=new j;for(let w=0;w<s.length;w+=3){S.x=s[w+0],S.y=s[w+1],S.z=s[w+2];let g=v(S)/2/Math.PI+.5,I=m(S)/Math.PI+.5;o.push(g,1-I)}x(),f()}function f(){for(let S=0;S<o.length;S+=6){let w=o[S+0],g=o[S+2],I=o[S+4],E=Math.max(w,g,I),d=Math.min(w,g,I);E>.9&&d<.1&&(w<.2&&(o[S+0]+=1),g<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function h(S){s.push(S.x,S.y,S.z)}function p(S,w){let g=S*3;w.x=e[g+0],w.y=e[g+1],w.z=e[g+2]}function x(){let S=new j,w=new j,g=new j,I=new j,E=new Pe,d=new Pe,b=new Pe;for(let B=0,R=0;B<s.length;B+=9,R+=6){S.set(s[B+0],s[B+1],s[B+2]),w.set(s[B+3],s[B+4],s[B+5]),g.set(s[B+6],s[B+7],s[B+8]),E.set(o[R+0],o[R+1]),d.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),I.copy(S).add(w).add(g).divideScalar(3);let G=v(I);T(E,R+0,S,G),T(d,R+2,w,G),T(b,R+4,g,G)}}function T(S,w,g,I){I<0&&S.x===1&&(o[w]=S.x-1),g.x===0&&g.z===0&&(o[w]=I/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function m(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,p=(o-u)/h;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new j);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,r=[],s=[],o=[],c=new j,a=new ut;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new j)}s[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),c.crossVectors(r[p-1],r[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ht(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(a.makeRotationAxis(c,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ht(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(a.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends _n{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,p=l-this.aY;a=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends Cr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bl(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,p=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,p*=u,r(o,c,h,p)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Cu=new j,Pu=new j,Oc=new bl,zc=new bl,Gc=new bl,Pn=class extends _n{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Pu.subVectors(r[0],r[1]).add(r[0]),l=Pu);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Cu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),T=Math.pow(f.distanceToSquared(h),p),v=Math.pow(h.distanceToSquared(u),p);T<1e-4&&(T=1),x<1e-4&&(x=T),v<1e-4&&(v=T),Oc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,T,v),zc.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,T,v),Gc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,T,v)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),zc.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Gc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Oc.calc(a),zc.calc(a),Gc.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function _d(i,e){let t=1-i;return t*t*e}function yd(i,e){return 2*(1-i)*i*e}function Md(i,e){return i*i*e}function os(i,e,t,n){return _d(i,e)+yd(i,t)+Md(i,n)}function Sd(i,e){let t=1-i;return t*t*t*e}function bd(i,e){let t=1-i;return 3*t*t*i*e}function wd(i,e){return 3*(1-i)*i*i*e}function Ad(i,e){return i*i*i*e}function as(i,e,t,n,r){return Sd(i,e)+bd(i,t)+wd(i,n)+Ad(i,r)}var vs=class extends _n{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(as(e,r.x,s.x,o.x,c.x),as(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends _n{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(as(e,r.x,s.x,o.x,c.x),as(e,r.y,s.y,o.y,c.y),as(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_s=class extends _n{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends _n{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ys=class extends _n{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(os(e,r.x,s.x,o.x),os(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends _n{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(os(e,r.x,s.x,o.x),os(e,r.y,s.y,o.y),os(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Iu(c,a.x,l.x,u.x,f.x),Iu(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Pn,CubicBezierCurve:vs,CubicBezierCurve3:Xo,EllipseCurve:Cr,LineCurve:_s,LineCurve3:qo,QuadraticBezierCurve:ys,QuadraticBezierCurve3:Ms,SplineCurve:Ss}),Zo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Yo[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},bs=class extends Zo{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _s(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ys(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new vs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ss(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new Cr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class extends bs{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new bs().fromJSON(r))}return this}};function Td(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Eh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=Id(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let p=i[h],x=i[h+1];p<c&&(c=p),x<a&&(a=x),p>u&&(u=p),x>f&&(f=x)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return ws(s,o,t,c,a,l,0),o}function Eh(i,e,t,n,r){let s;if(r===Vd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Lu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Lu(o/n|0,i[o],i[o+1],s);return s&&Ir(s,s.next)&&(Ts(s),s=s.next),s}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Ts(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ws(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Fd(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Rd(i,n,r,s):Ed(i)){e.push(a.i,i.i,l.i),Ts(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=Cd(Yi(i),e),ws(i,e,t,n,r,s,2)):o===2&&Pd(i,e,t,n,r,s):ws(Yi(i),e,t,n,r,s,1);break}}}function Ed(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),p=Math.max(c,a,l),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=p&&ss(r,c,s,a,o,l,x.x,x.y)&&Ft(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Rd(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ft(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(c,a,l),x=Math.min(u,f,h),T=Math.max(c,a,l),v=Math.max(u,f,h),m=qc(p,x,e,t,n),S=qc(T,v,e,t,n),w=i.prevZ,g=i.nextZ;for(;w&&w.z>=m&&g&&g.z<=S;){if(w.x>=p&&w.x<=T&&w.y>=x&&w.y<=v&&w!==r&&w!==o&&ss(c,u,a,f,l,h,w.x,w.y)&&Ft(w.prev,w,w.next)>=0||(w=w.prevZ,g.x>=p&&g.x<=T&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&ss(c,u,a,f,l,h,g.x,g.y)&&Ft(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;w&&w.z>=m;){if(w.x>=p&&w.x<=T&&w.y>=x&&w.y<=v&&w!==r&&w!==o&&ss(c,u,a,f,l,h,w.x,w.y)&&Ft(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;g&&g.z<=S;){if(g.x>=p&&g.x<=T&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&ss(c,u,a,f,l,h,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Cd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ir(n,r)&&Ch(n,t,t.next,r)&&As(n,r)&&As(r,n)&&(e.push(n.i,t.i,r.i),Ts(t),Ts(t.next),t=i=r),t=t.next}while(t!==i);return Yi(t)}function Pd(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&zd(o,c)){let a=Ph(o,c);o=Yi(o,o.next),a=Yi(a,a.next),ws(o,e,t,n,r,s,0),ws(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function Id(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Eh(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(Od(l))}r.sort(Ld);for(let s=0;s<r.length;s++)t=Dd(r[s],t);return t}function Ld(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Dd(i,e){let t=Nd(i,e);if(!t)return e;let n=Ph(t,i);return Yi(n,n.next),Yi(t,t.next)}function Nd(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Rh(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);As(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Ud(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function Ud(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Fd(i,e,t,n){let r=i;do r.z===0&&(r.z=qc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Bd(r)}function Bd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function qc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Od(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rh(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function ss(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Rh(i,e,t,n,r,s,o,c)}function zd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gd(i,e)&&(As(i,e)&&As(e,i)&&kd(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Ir(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function Ch(i,e,t,n){let r=So(Ft(i,e,t)),s=So(Ft(i,e,n)),o=So(Ft(t,n,i)),c=So(Ft(t,n,e));return!!(r!==s&&o!==c||r===0&&Mo(i,t,e)||s===0&&Mo(i,n,e)||o===0&&Mo(t,i,n)||c===0&&Mo(t,e,n))}function Mo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function Gd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ch(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function As(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function kd(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ph(i,e){let t=Yc(i.i,i.x,i.y),n=Yc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Lu(i,e,t,n){let r=Yc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Zc=class{static triangulate(e,t,n=2){return Td(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Du(e),Nu(n,e);let o=e.length;t.forEach(Du);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Nu(n,t[a]);let c=Zc.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Du(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Es=class i extends at{constructor(e=new Pr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:p-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:Hd,w,g=!1,I,E,d,b;if(m){w=m.getSpacedPoints(u),g=!0,h=!1;let ne=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(u,ne),E=new j,d=new j,b=new j}h||(v=0,p=0,x=0,T=0);let B=c.extractPoints(l),R=B.shape,G=B.holes;!Xi.isClockWise(R)&&(R=R.reverse());for(let ne=0,ie=G.length;ne<ie;ne++){let Q=G[ne];Xi.isClockWise(Q)&&(G[ne]=Q.reverse())}function J(ne){let Q=10000000000000001e-36,K=ne[0];for(let me=1;me<=ne.length;me++){let y=me%ne.length,C=ne[y],L=C.x-K.x,Z=C.y-K.y,X=L*L+Z*Z,A=Math.max(Math.abs(C.x),Math.abs(C.y),Math.abs(K.x),Math.abs(K.y)),_e=Q*A*A;if(X<=_e){ne.splice(y,1),me--;continue}K=C}}J(R),G.forEach(J);let se=G.length,H=R;for(let ne=0;ne<se;ne++){let ie=G[ne];R=R.concat(ie)}function W(ne,ie,Q){return ie||nt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ie,Q)}let q=R.length;function D(ne,ie,Q){let K,me,y,C=ne.x-ie.x,L=ne.y-ie.y,Z=Q.x-ne.x,X=Q.y-ne.y,A=C*C+L*L,_e=C*X-L*Z;if(Math.abs(_e)>Number.EPSILON){let Ce=Math.sqrt(A),xe=Math.sqrt(Z*Z+X*X),pe=ie.x-L/Ce,Ae=ie.y+C/Ce,Ee=Q.x-X/xe,De=Q.y+Z/xe,M=((Ee-pe)*X-(De-Ae)*Z)/(C*X-L*Z);K=pe+C*M-ne.x,me=Ae+L*M-ne.y;let _=K*K+me*me;if(_<=2)return new Pe(K,me);y=Math.sqrt(_/2)}else{let Ce=!1;C>Number.EPSILON?Z>Number.EPSILON&&(Ce=!0):C<-Number.EPSILON?Z<-Number.EPSILON&&(Ce=!0):Math.sign(L)===Math.sign(X)&&(Ce=!0),Ce?(K=-L,me=C,y=Math.sqrt(A)):(K=C,me=L,y=Math.sqrt(A/2))}return new Pe(K/y,me/y)}let O=[];for(let ne=0,ie=H.length,Q=ie-1,K=ne+1;ne<ie;ne++,Q++,K++)Q===ie&&(Q=0),K===ie&&(K=0),O[ne]=D(H[ne],H[Q],H[K]);let k=[],te,V=O.concat();for(let ne=0,ie=se;ne<ie;ne++){let Q=G[ne];te=[];for(let K=0,me=Q.length,y=me-1,C=K+1;K<me;K++,y++,C++)y===me&&(y=0),C===me&&(C=0),te[K]=D(Q[K],Q[y],Q[C]);k.push(te),V=V.concat(te)}let re;if(v===0)re=Xi.triangulateShape(H,G);else{let ne=[],ie=[];for(let Q=0;Q<v;Q++){let K=Q/v,me=p*Math.cos(K*Math.PI/2),y=x*Math.sin(K*Math.PI/2)+T;for(let C=0,L=H.length;C<L;C++){let Z=W(H[C],O[C],y);Y(Z.x,Z.y,-me),K===0&&ne.push(Z)}for(let C=0,L=se;C<L;C++){let Z=G[C];te=k[C];let X=[];for(let A=0,_e=Z.length;A<_e;A++){let Ce=W(Z[A],te[A],y);Y(Ce.x,Ce.y,-me),K===0&&X.push(Ce)}K===0&&ie.push(X)}}re=Xi.triangulateShape(ne,ie)}let U=re.length,F=x+T;for(let ne=0;ne<q;ne++){let ie=h?W(R[ne],V[ne],F):R[ne];g?(d.copy(I.normals[0]).multiplyScalar(ie.x),E.copy(I.binormals[0]).multiplyScalar(ie.y),b.copy(w[0]).add(d).add(E),Y(b.x,b.y,b.z)):Y(ie.x,ie.y,0)}for(let ne=1;ne<=u;ne++)for(let ie=0;ie<q;ie++){let Q=h?W(R[ie],V[ie],F):R[ie];g?(d.copy(I.normals[ne]).multiplyScalar(Q.x),E.copy(I.binormals[ne]).multiplyScalar(Q.y),b.copy(w[ne]).add(d).add(E),Y(b.x,b.y,b.z)):Y(Q.x,Q.y,f/u*ne)}for(let ne=v-1;ne>=0;ne--){let ie=ne/v,Q=p*Math.cos(ie*Math.PI/2),K=x*Math.sin(ie*Math.PI/2)+T;for(let me=0,y=H.length;me<y;me++){let C=W(H[me],O[me],K);Y(C.x,C.y,f+Q)}for(let me=0,y=G.length;me<y;me++){let C=G[me];te=k[me];for(let L=0,Z=C.length;L<Z;L++){let X=W(C[L],te[L],K);g?Y(X.x,X.y+w[u-1].y,w[u-1].x+Q):Y(X.x,X.y,f+Q)}}}ce(),ge();function ce(){let ne=r.length/3;if(h){let ie=0,Q=q*ie;for(let K=0;K<U;K++){let me=re[K];oe(me[2]+Q,me[1]+Q,me[0]+Q)}ie=u+v*2,Q=q*ie;for(let K=0;K<U;K++){let me=re[K];oe(me[0]+Q,me[1]+Q,me[2]+Q)}}else{for(let ie=0;ie<U;ie++){let Q=re[ie];oe(Q[2],Q[1],Q[0])}for(let ie=0;ie<U;ie++){let Q=re[ie];oe(Q[0]+q*u,Q[1]+q*u,Q[2]+q*u)}}n.addGroup(ne,r.length/3-ne,0)}function ge(){let ne=r.length/3,ie=0;N(H,ie),ie+=H.length;for(let Q=0,K=G.length;Q<K;Q++){let me=G[Q];N(me,ie),ie+=me.length}n.addGroup(ne,r.length/3-ne,1)}function N(ne,ie){let Q=ne.length;for(;--Q>=0;){let K=Q,me=Q-1;me<0&&(me=ne.length-1);for(let y=0,C=u+v*2;y<C;y++){let L=q*y,Z=q*(y+1),X=ie+K+L,A=ie+me+L,_e=ie+me+Z,Ce=ie+K+Z;ee(X,A,_e,Ce)}}}function Y(ne,ie,Q){a.push(ne),a.push(ie),a.push(Q)}function oe(ne,ie,Q){fe(ne),fe(ie),fe(Q);let K=r.length/3,me=S.generateTopUV(n,r,K-3,K-2,K-1);ve(me[0]),ve(me[1]),ve(me[2])}function ee(ne,ie,Q,K){fe(ne),fe(ie),fe(K),fe(ie),fe(Q),fe(K);let me=r.length/3,y=S.generateSideWallUV(n,r,me-6,me-3,me-2,me-1);ve(y[0]),ve(y[1]),ve(y[3]),ve(y[1]),ve(y[2]),ve(y[3])}function fe(ne){r.push(a[ne*3+0]),r.push(a[ne*3+1]),r.push(a[ne*3+2])}function ve(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wd(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Yo[r.type]().fromJSON(r)),new i(n,e.options)}},Hd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],p=e[r*3+1],x=e[r*3+2],T=e[s*3],v=e[s*3+1],m=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-x),new Pe(T,1-m)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(p,1-x),new Pe(v,1-m)]}};function Wd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kn=class i extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class i extends at{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new j,h=new Pe,p=new j,x=new j,T=new j,v=0,m=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:v=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-v,p.z=m*0,T.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case e.length-1:T.normalize(),a.push(T.x,T.y,T.z);break;default:v=e[S+1].x-e[S].x,m=e[S+1].y-e[S].y,p.x=m*1,p.y=-v,p.z=m*0,x.copy(p),p.x+=T.x,p.y+=T.y,p.z+=T.z,p.normalize(),a.push(p.x,p.y,p.z),T.copy(x)}for(let S=0;S<=t;S++){let w=n+S*u*r,g=Math.sin(w),I=Math.cos(w);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*g,f.y=e[E].y,f.z=e[E].x*I,o.push(f.x,f.y,f.z),h.x=S/t,h.y=E/(e.length-1),c.push(h.x,h.y);let d=a[3*E+0]*g,b=a[3*E+1],B=a[3*E+0]*I;l.push(d,b,B)}}for(let S=0;S<t;S++)for(let w=0;w<e.length-1;w++){let g=w+S*e.length,I=g,E=g+e.length,d=g+e.length+1,b=g+1;s.push(I,E,b),s.push(d,b,E)}this.setIndex(s),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(c,2)),this.setAttribute("normal",new _t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var yt=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,p=[],x=[],T=[],v=[];for(let m=0;m<u;m++){let S=m*h-o;for(let w=0;w<l;w++){let g=w*f-s;x.push(g,-S,0),T.push(0,0,1),v.push(w/c),v.push(1-m/a)}}for(let m=0;m<a;m++)for(let S=0;S<c;S++){let w=S+l*m,g=S+l*(m+1),I=S+1+l*(m+1),E=S+1+l*m;p.push(w,g,E),p.push(g,I,E)}this.setIndex(p),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(T,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class i extends at{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new j,h=new j,p=[],x=[],T=[],v=[];for(let m=0;m<=n;m++){let S=[],w=m/n,g=o+w*c,I=e*Math.cos(g),E=Math.sqrt(e*e-I*I),d=0;m===0&&o===0?d=.5/t:m===n&&a===Math.PI&&(d=-.5/t);for(let b=0;b<=t;b++){let B=b/t,R=r+B*s;f.x=-E*Math.cos(R),f.y=I,f.z=E*Math.sin(R),x.push(f.x,f.y,f.z),h.copy(f).normalize(),T.push(h.x,h.y,h.z),v.push(B+d,1-w),S.push(l++)}u.push(S)}for(let m=0;m<n;m++)for(let S=0;S<t;S++){let w=u[m][S+1],g=u[m][S],I=u[m+1][S],E=u[m+1][S+1];(m!==0||o>0)&&p.push(w,g,E),(m!==n-1||a<Math.PI)&&p.push(g,I,E)}this.setIndex(p),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(T,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class i extends at{constructor(e=new Ms(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new j,a=new j,l=new Pe,u=new j,f=[],h=[],p=[],x=[];T(),this.setIndex(x),this.setAttribute("position",new _t(f,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(p,2));function T(){for(let w=0;w<t;w++)v(w);v(s===!1?t:0),S(),m()}function v(w){u=e.getPointAt(w/t,u);let g=o.normals[w],I=o.binormals[w];for(let E=0;E<=r;E++){let d=E/r*Math.PI*2,b=Math.sin(d),B=-Math.cos(d);a.x=B*g.x+b*I.x,a.y=B*g.y+b*I.y,a.z=B*g.z+b*I.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function m(){for(let w=1;w<=t;w++)for(let g=1;g<=r;g++){let I=(r+1)*(w-1)+(g-1),E=(r+1)*w+(g-1),d=(r+1)*w+g,b=(r+1)*(w-1)+g;x.push(I,E,b),x.push(E,d,b)}}function S(){for(let w=0;w<=t;w++)for(let g=0;g<=r;g++)l.x=w/t,l.y=g/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Uu(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Uu(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let r in n)e[r]=n[r]}return e}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Ih={clone:ji,merge:ln},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new j().fromArray(r.value);break;case"v4":this.uniforms[n].value=new St().fromArray(r.value);break;case"m3":this.uniforms[n].value=new st().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ko=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cn=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends Ri{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Wc:s=e,c=2*t-n;break;case Xc:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,a=2*n-t;break;case Xc:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),T=x*x,v=T*x,m=-h*v+2*h*T-h*x,S=(1+h)*v+(-1.5-2*h)*T+(-.5+h)*x+1,w=(-1-p)*v+(1.5+p)*T+.5*x,g=p*v-p*T;for(let I=0;I!==c;++I)s[I]=m*o[u+I]+S*o[l+I]+w*o[a+I]+g*o[f+I];return s}},jo=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},ea=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ta=class extends Ri{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(r-t),T=1-x;for(let v=0;v!==c;++v)s[v]=o[l+v]*T+o[a+v]*x;return s}let h=c*2,p=e-1;for(let x=0;x!==c;++x){let T=o[l+x],v=o[a+x],m=p*h+x*2,S=f[m],w=f[m+1],g=e*h+x*2,I=u[g],E=u[g+1],d=Kd(n,t,S,I,r);s[x]=Lh(d,T,w,E,v)}return s}};function Lh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Zd(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Kd(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Lh(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=Zd(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),bo(e.settings)&&(n.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case Vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bo(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bo(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){nt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){nt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&Kf(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Eo,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let T=t[f+x];if(T!==t[h+x]||T!==t[p+x]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,bo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Bo;var Ci=class extends yn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=cs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};na.prototype.ValueTypeName="color";var ia=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};ia.prototype.ValueTypeName="number";var ra=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)Ut.slerpFlat(s,0,o,l-c,o,l,a);return s}},Rs=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends yn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=cs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};sa.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ou(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ou(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ou(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oa=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dh=new oa,Lr=class{constructor(e){this.manager=e!==void 0?e:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=new WeakMap,aa=class extends Lr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Co.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=gr.get(o);f===void 0&&(f=[],gr.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Sr("img");function a(){u(),t&&t(this);let f=gr.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}gr.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),Co.remove(`image:${e}`);let h=gr.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}gr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Co.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var kt=class extends Lr{constructor(e){super(e)}load(e,t,n,r){let s=new an,o=new aa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ca=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var kc=new ut,zu=new j,Gu=new j,la=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(zu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new j,Ao=new Ut,qn=new j,Cs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Ao,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wo,Ao,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,qn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ai=new j,ku=new Pe,Vu=new Pe,fn=class extends Cs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Vu),t.subVectors(Vu,ku)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zi=class extends Cs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends la{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xr=-90,vr=1,Dr=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(xr,vr,e,t);r.layers=this.layers,this.add(r);let s=new fn(xr,vr,e,t);s.layers=this.layers,this.add(s);let o=new fn(xr,vr,e,t);o.layers=this.layers,this.add(o);let c=new fn(xr,vr,e,t);c.layers=this.layers,this.add(c);let a=new fn(xr,vr,e,t);a.layers=this.layers,this.add(a);let l=new fn(xr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ua=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Al="\\[\\]\\.:\\/",Jd=new RegExp("["+Al+"]","g"),Tl="[^"+Al+"]",$d="[^"+Al.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Tl),jd=/(WCOD+)?/.source.replace("WCOD",$d),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),np=new RegExp("^"+Qd+jd+ep+tp+"$"),ip=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],Jc=class{constructor(e,t,n){let r=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(e){let t=np.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ip.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(t.objectIndex)||To.includes(r)||To.includes(s)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Jc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var $c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var ai=rp();function rp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function sp(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),ai.floatView[0]=i;let e=ai.uint32View[0],t=e>>23&511;return ai.baseTable[t]+((e&8388607)>>ai.shiftTable[t])}function op(i){let e=i>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[e]+(i&1023)]+ai.exponentTable[e],ai.floatView[0]}var Ii=class{static toHalfFloat(e){return sp(e)}static fromHalfFloat(e){return op(e)}};function El(i,e,t,n){let r=ap(n);switch(t){case ml:return i*e;case Br:return i*e/r.components*r.byteLength;case ga:return i*e/r.components*r.byteLength;case Ni:return i*e*2/r.components*r.byteLength;case xa:return i*e*2/r.components*r.byteLength;case gl:return i*e*3/r.components*r.byteLength;case Sn:return i*e*4/r.components*r.byteLength;case va:return i*e*4/r.components*r.byteLength;case Ns:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fs:case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:case Sa:return Math.max(i,16)*Math.max(e,8)/4;case _a:case Ma:return Math.max(i,8)*Math.max(e,8)/2;case ba:case wa:case Ta:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Os:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ha:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zs:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(i){switch(i){case en:case hl:return{byteLength:1,components:1};case Fr:case fl:case Mn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case Hn:case da:case pn:return{byteLength:4,components:1};case dl:case pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function mp(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),a.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let p=0;for(let x=1;x<h.length;x++){let T=h[p],v=h[x];v.start<=T.start+T.count+1?T.count=Math.max(T.count,v.start+v.count-T.start):(++p,h[p]=v)}h.length=p+1;for(let x=0,T=h.length;x<T;x++){let v=h[x];i.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var gp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xp=`#ifdef USE_ALPHAHASH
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
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_p=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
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
#endif`,Ap=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cp=`#ifdef USE_IRIDESCENCE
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
#endif`,Pp=`#ifdef USE_BUMPMAP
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zp=`#define PI 3.141592653589793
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
} // validated`,Gp=`vec3 transformedNormal = objectNormal;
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
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Kp=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,am=`#ifdef USE_ANISOTROPY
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
#endif`,cm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,um=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`uniform sampler2D dfgLUT;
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Am=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Em=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cm=`#if defined( USE_MORPHCOLORS )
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
#endif`,Pm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Im=`#ifdef USE_MORPHTARGETS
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
#endif`,Lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,zm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform float backgroundBlurriness;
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,R0=`uniform vec3 diffuse;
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
}`,C0=`#include <common>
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,N0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,B0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,z0=`#define STANDARD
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
}`,G0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,V0=`#define TOON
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
}`,H0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:gp,alphahash_pars_fragment:xp,alphamap_fragment:vp,alphamap_pars_fragment:_p,alphatest_fragment:yp,alphatest_pars_fragment:Mp,aomap_fragment:Sp,aomap_pars_fragment:bp,batching_pars_vertex:wp,batching_vertex:Ap,begin_vertex:Tp,beginnormal_vertex:Ep,bsdfs:Rp,iridescence_fragment:Cp,bumpmap_pars_fragment:Pp,clipping_planes_fragment:Ip,clipping_planes_pars_fragment:Lp,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Np,color_fragment:Up,color_pars_fragment:Fp,color_pars_vertex:Bp,color_vertex:Op,common:zp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:kp,displacementmap_vertex:Vp,emissivemap_fragment:Hp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:Kp,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:am,envmap_vertex:$p,fog_vertex:Qp,fog_pars_vertex:jp,fog_fragment:em,fog_pars_fragment:tm,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:rm,lights_lambert_pars_fragment:sm,lights_pars_begin:om,lights_toon_fragment:cm,lights_toon_pars_fragment:lm,lights_phong_fragment:um,lights_phong_pars_fragment:hm,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,lightprobes_pars_fragment:xm,logdepthbuf_fragment:vm,logdepthbuf_pars_fragment:_m,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:Mm,map_fragment:Sm,map_pars_fragment:bm,map_particle_fragment:wm,map_particle_pars_fragment:Am,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:Em,morphinstance_vertex:Rm,morphcolor_vertex:Cm,morphnormal_vertex:Pm,morphtarget_pars_vertex:Im,morphtarget_vertex:Lm,normal_fragment_begin:Dm,normal_fragment_maps:Nm,normal_pars_fragment:Um,normal_pars_vertex:Fm,normal_vertex:Bm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:zm,clearcoat_normal_fragment_maps:Gm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Vm,opaque_fragment:Hm,packing:Wm,premultiplied_alpha_fragment:Xm,project_vertex:qm,dithering_fragment:Ym,dithering_pars_fragment:Zm,roughnessmap_fragment:Km,roughnessmap_pars_fragment:Jm,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Qm,shadowmap_vertex:jm,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:r0,specularmap_fragment:s0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:c0,transmission_fragment:l0,transmission_pars_fragment:u0,uv_pars_fragment:h0,uv_pars_vertex:f0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:x0,backgroundCube_frag:v0,cube_vert:_0,cube_frag:y0,depth_vert:M0,depth_frag:S0,distance_vert:b0,distance_frag:w0,equirect_vert:A0,equirect_frag:T0,linedashed_vert:E0,linedashed_frag:R0,meshbasic_vert:C0,meshbasic_frag:P0,meshlambert_vert:I0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:N0,meshnormal_vert:U0,meshnormal_frag:F0,meshphong_vert:B0,meshphong_frag:O0,meshphysical_vert:z0,meshphysical_frag:G0,meshtoon_vert:k0,meshtoon_frag:V0,points_vert:H0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},Hs=class extends dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ms(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new bt(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:pi});s.uniforms.tEquirect.value=t;let o=new Ye(r,s),c=t.minFilter;return t.minFilter===gi&&(t.minFilter=Gt),new Dr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Qa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Ye(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===mi||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ja(i,e,t){return new Hs(i,{minFilter:gi,generateMipmaps:e,type:Mn,colorSpace:ls,depthBuffer:t})}function Gr(i,e,t){return new jt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Wt,blending:pi,depthTest:!1,depthWrite:!1})}function Nh(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uh(i){return Gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var K0=256,Fh=256,J0=512,Pl=class{constructor(e){this._cubeMapGenerator=new Qa(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ka(6/s),16),K0),c=Math.min(2*o,Fh),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ja(o,!1,!1),n.texture.minFilter=Gt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$0());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===mi||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ka(r),Fh),J0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ja(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $0(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var We={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ei={basic:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:ln([We.common,We.specularmap,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.fog,We.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:ln([We.common,We.envmap,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.roughnessmap,We.metalnessmap,We.fog,We.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:ln([We.common,We.aomap,We.lightmap,We.emissivemap,We.bumpmap,We.normalmap,We.displacementmap,We.gradientmap,We.fog,We.lights,{emissive:{value:new qe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,We.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:ln([We.points,We.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:ln([We.common,We.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:ln([We.common,We.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:ln([We.common,We.bumpmap,We.normalmap,We.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:ln([We.sprite,We.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:ln([We.common,We.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:ln([We.lights,We.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ei.physical={uniforms:ln([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Ja={r:0,b:0,g:0},Q0=new ut,nf=new st;nf.set(-1,0,0,0,1,0,0,0,1);function j0(i,e,t,n,r,s){let o=new qe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,p=new WeakMap,x=null;function T(I){let E=I.isScene===!0?I.background:null;if(E&&E.isTexture){let d=E.mapping;(d===mi||d===Di||d===Ls||d===Ds)&&I.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=v(I):E=e.get(E)}return E}function v(I){let E=I.background,d=p.get(I);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(I,d));let b=I.backgroundBlurriness;if(d.texture!==E||d.version!==E.pmremVersion||d.blurriness!==b){let B=E.image;if(!(B&&(E.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;x===null&&(x=new Pl(i)),d.renderTarget=x.fromTexture(E,b,d.renderTarget),d.texture!==E&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),E.addEventListener("dispose",d.onTextureDispose),d.texture=E),d.version=E.pmremVersion,d.blurriness=b}return d.renderTarget.texture}function m(I){let E=!1,d=T(I);d===null?w(o,c):d&&d.isColor&&(w(d,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(I,E){let d=T(E);d&&d.isCubeTexture?(l===void 0&&(l=new Ye(new bt(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ji(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,B,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(E.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nf),l.material.toneMapped=pt.getTransfer(d.colorSpace)!==vt,(u!==d||f!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(a===void 0&&(a=new Ye(new yt(2,2),new jt({name:"BackgroundMaterial",uniforms:ji(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=d,a.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,a.material.toneMapped=pt.getTransfer(d.colorSpace)!==vt,d.matrixAutoUpdate===!0&&d.updateMatrix(),a.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||f!==d.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),a.layers.enableAll(),I.unshift(a,a.geometry,a.material,0,0,null))}function w(I,E){I.getRGB(Ja,wl(i)),t.buffers.color.setClear(Ja.r,Ja.g,Ja.b,E,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(I,E=1){o.set(I),c=E,w(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(I){c=I,w(o,c)},render:m,addToRenderList:S,dispose:g}}function eg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(G,ae,J,se,H){let W=!1,q=f(G,se,J,ae);s!==q&&(s=q,l(s.object)),W=p(G,se,J,H),W&&x(G,se,J,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,g(G,ae,J,se),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function a(){return i.createVertexArray()}function l(G){return i.bindVertexArray(G)}function u(G){return i.deleteVertexArray(G)}function f(G,ae,J,se){let H=se.wireframe===!0,W=n[ae.id];W===void 0&&(W={},n[ae.id]=W);let q=G.isInstancedMesh===!0?G.id:0,D=W[q];D===void 0&&(D={},W[q]=D);let O=D[J.id];O===void 0&&(O={},D[J.id]=O);let k=O[H];return k===void 0&&(k=h(a()),O[H]=k),k}function h(G){let ae=[],J=[],se=[];for(let H=0;H<t;H++)ae[H]=0,J[H]=0,se[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ae,enabledAttributes:J,attributeDivisors:se,object:G,attributes:{},index:null}}function p(G,ae,J,se){let H=s.attributes,W=ae.attributes,q=0,D=J.getAttributes();for(let O in D)if(D[O].location>=0){let te=H[O],V=W[O];if(V===void 0&&(O==="instanceMatrix"&&G.instanceMatrix&&(V=G.instanceMatrix),O==="instanceColor"&&G.instanceColor&&(V=G.instanceColor)),te===void 0||te.attribute!==V||V&&te.data!==V.data)return!0;q++}return s.attributesNum!==q||s.index!==se}function x(G,ae,J,se){let H={},W=ae.attributes,q=0,D=J.getAttributes();for(let O in D)if(D[O].location>=0){let te=W[O];te===void 0&&(O==="instanceMatrix"&&G.instanceMatrix&&(te=G.instanceMatrix),O==="instanceColor"&&G.instanceColor&&(te=G.instanceColor));let V={};V.attribute=te,te&&te.data&&(V.data=te.data),H[O]=V,q++}s.attributes=H,s.attributesNum=q,s.index=se}function T(){let G=s.newAttributes;for(let ae=0,J=G.length;ae<J;ae++)G[ae]=0}function v(G){m(G,0)}function m(G,ae){let J=s.newAttributes,se=s.enabledAttributes,H=s.attributeDivisors;J[G]=1,se[G]===0&&(i.enableVertexAttribArray(G),se[G]=1),H[G]!==ae&&(i.vertexAttribDivisor(G,ae),H[G]=ae)}function S(){let G=s.newAttributes,ae=s.enabledAttributes;for(let J=0,se=ae.length;J<se;J++)ae[J]!==G[J]&&(i.disableVertexAttribArray(J),ae[J]=0)}function w(G,ae,J,se,H,W,q){q===!0?i.vertexAttribIPointer(G,ae,J,H,W):i.vertexAttribPointer(G,ae,J,se,H,W)}function g(G,ae,J,se){T();let H=se.attributes,W=J.getAttributes(),q=ae.defaultAttributeValues;for(let D in W){let O=W[D];if(O.location>=0){let k=H[D];if(k===void 0&&(D==="instanceMatrix"&&G.instanceMatrix&&(k=G.instanceMatrix),D==="instanceColor"&&G.instanceColor&&(k=G.instanceColor)),k!==void 0){let te=k.normalized,V=k.itemSize,re=e.get(k);if(re===void 0)continue;let U=re.buffer,F=re.type,ce=re.bytesPerElement,ge=F===i.INT||F===i.UNSIGNED_INT||k.gpuType===da;if(k.isInterleavedBufferAttribute){let N=k.data,Y=N.isInterleavedBuffer===!0?N.stride:N.itemSize,oe=k.offset;if(N.isInstancedInterleavedBuffer||N.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)m(O.location+ee,N.meshPerAttribute);G.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ee=0;ee<O.locationSize;ee++)v(O.location+ee);i.bindBuffer(i.ARRAY_BUFFER,U);for(let ee=0;ee<O.locationSize;ee++)w(O.location+ee,V/O.locationSize,F,te,Y*ce,(oe+V/O.locationSize*ee)*ce,ge)}else{if(k.isInstancedBufferAttribute){for(let N=0;N<O.locationSize;N++)m(O.location+N,k.meshPerAttribute);G.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let N=0;N<O.locationSize;N++)v(O.location+N);i.bindBuffer(i.ARRAY_BUFFER,U);for(let N=0;N<O.locationSize;N++)w(O.location+N,V/O.locationSize,F,te,V*ce,V/O.locationSize*N*ce,ge)}}else if(q!==void 0){let te=q[D];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(O.location,te);break;case 3:i.vertexAttrib3fv(O.location,te);break;case 4:i.vertexAttrib4fv(O.location,te);break;default:i.vertexAttrib1fv(O.location,te)}}}}S()}function I(){B();for(let G in n){let ae=n[G];for(let J in ae){let se=ae[J];for(let H in se){let W=se[H];for(let q in W)u(W[q].object),delete W[q];delete se[H]}}delete n[G]}}function E(G){if(n[G.id]===void 0)return;let ae=n[G.id];for(let J in ae){let se=ae[J];for(let H in se){let W=se[H];for(let q in W)u(W[q].object),delete W[q];delete se[H]}}delete n[G.id]}function d(G){for(let ae in n){let J=n[ae];for(let se in J){let H=J[se];if(H[G.id]===void 0)continue;let W=H[G.id];for(let q in W)u(W[q].object),delete W[q];delete H[G.id]}}}function b(G){for(let ae in n){let J=n[ae],se=G.isInstancedMesh===!0?G.id:0,H=J[se];if(H!==void 0){for(let W in H){let q=H[W];for(let D in q)u(q[D].object),delete q[D];delete H[W]}delete J[se],Object.keys(J).length===0&&delete n[ae]}}}function B(){R(),o=!0,s!==r&&(s=r,l(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:B,resetDefaultState:R,dispose:I,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:d,initAttributes:T,enableAttribute:v,disableUnusedAttributes:S}}function tg(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function ng(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(d){return!(d!==Sn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(d){let b=d===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==en&&d!==pn&&!b&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:g,maxSamples:I,samples:E}}function ig(i){let e=this,t=null,n=0,r=!1,s=!1,o=new zn,c=new st,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||r;return r=h,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,T=f.clipIntersection,v=f.clipShadows,m=i.get(f);if(!r||x===null||x.length===0||s&&!v)s?u(null):l();else{let S=s?0:n,w=S*4,g=m.clippingState||null;a.value=g,g=u(x,h,w,p);for(let I=0;I!==w;++I)g[I]=t[I];m.clippingState=g,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=S}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,x){let T=f!==null?f.length:0,v=null;if(T!==0){if(v=a.value,x!==!0||v===null){let m=p+T*4,S=h.matrixWorldInverse;c.getNormalMatrix(S),(v===null||v.length<m)&&(v=new Float32Array(m));for(let w=0,g=p;w!==T;++w,g+=4)o.copy(f[w]).applyMatrix4(S,c),o.normal.toArray(v,g),v[g+3]=o.constant}a.value=v,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,v}}var Bh=256,rg=3,sg=20,rf=256,sf=16,og=3,ag=new j,cg=new qe,er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qa(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=ag}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,p=a.autoClearDepth,x=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(cg));let v=new Dr(n,r,u);return v.position.copy(c),v.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=p,a.autoClearStencil=x,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bh,Ka(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Di?this._setSize(e.image.length===0?Bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ja(e,!1,!1),n=Math.log2(e)-rg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ja(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=ug());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/sf);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-og)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(rf*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function lg(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rf}u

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
	`)}function ug(){return Gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:sf}},`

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
	`)}function hg(){return Gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sg}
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
	`)}function fg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,p=!1){return h==null?null:p?o(h):s(h)}function s(h){if(h&&h.isTexture){let p=h.mapping;if(p===Ls||p===Ds)if(e.has(h)){let x=e.get(h).texture;return c(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let T=new Hs(x.height);return T.fromEquirectangularTexture(i,h),e.set(h,T),h.addEventListener("dispose",l),c(T.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,x=p===Ls||p===Ds,T=p===mi||p===Di;if(x||T){let v=t.get(h),m=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new er(i)),v=x?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let S=h.image;return x&&S&&S.height>0||T&&S&&a(S)?(n===null&&(n=new er(i)),v=x?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function c(h,p){return p===Ls?h.mapping=mi:p===Ds&&(h.mapping=Di),h}function a(h){let p=0,x=6;for(let T=0;T<x;T++)h[T]!==void 0&&p++;return p===x}function l(h){let p=h.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yn("WebGLRenderer: "+n+" extension not supported."),r}}}function pg(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function c(x){a(x.target)}function a(x){x.index!==null&&e.remove(x.index);for(let v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",c),delete r[x.id],o.unregister(x);let T=s.get(x);T&&(e.remove(T),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,T){return r[T.id]!==void 0||(T.addEventListener("dispose",c),r[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function u(x){let T=x.attributes;for(let v in T)e.update(T[v],i.ARRAY_BUFFER)}function f(x){let T=x.index,v=x.attributes.position,m=0;if(v===void 0)return;let S=T!==null?T.count:v.count-1,w=v.count>=65535?Rr:Er,g=new w(Math.ceil(S/3)*6,1),I=g.array;if(T!==null){let d=T.array;m=T.version;for(let b=0,B=0;b<S;b+=3){let R=d[b+0],G=d[b+1],ae=d[b+2];I[B++]=R,I[B++]=G,I[B++]=G,I[B++]=ae,I[B++]=ae,I[B++]=R}}else{m=v.version;for(let d=0,b=0;d<S;d+=3){let B=d+0,R=d+1,G=d+2;I[b++]=B,I[b++]=R,I[b++]=R,I[b++]=G,I[b++]=G,I[b++]=B}}g.version=m;let E=s.get(x);E&&e.remove(E),s.set(x,g)}function h(x){let T=s.get(x);if(T){let v=x.index;v!==null&&T.version<v.version&&f(x)}else f(x);return s.get(x)}function p(){for(let x in r){let T=r[x].deref();T!==void 0&&a(T)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function mg(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,s,f*o,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,p);let T=0;for(let v=0;v<p;v++)T+=h[v];t.update(T,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function xg(i,e,t){let n=new WeakMap,r=new St;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let B=function(){d.dispose(),n.delete(c),c.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],S=c.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),T===!0&&(w=3);let g=c.attributes.position.count*w,I=1;g>e.maxTextureSize&&(I=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let E=new Float32Array(g*I*4*f),d=new qi(E,g,I,f);d.type=pn,d.needsUpdate=!0;let b=w*4;for(let R=0;R<f;R++){let G=v[R],ae=m[R],J=S[R],se=g*I*4*R;for(let H=0;H<G.count;H++){let W=H*b;p===!0&&(r.fromBufferAttribute(G,H),E[se+W+0]=r.x,E[se+W+1]=r.y,E[se+W+2]=r.z,E[se+W+3]=0),x===!0&&(r.fromBufferAttribute(ae,H),E[se+W+4]=r.x,E[se+W+5]=r.y,E[se+W+6]=r.z,E[se+W+7]=0),T===!0&&(r.fromBufferAttribute(J,H),E[se+W+8]=r.x,E[se+W+9]=r.y,E[se+W+10]=r.z,E[se+W+11]=J.itemSize===4?r.w:1)}}h={count:f,texture:d,size:new Pe(g,I)},n.set(c,h),c.addEventListener("dispose",B)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let T=0;T<l.length;T++)p+=l[T];let x=c.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function vg(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var _g={[il]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[Is]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function yg(i,e,t,n,r,s){let o=new dn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new at;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let f=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(u,f),p=new Zi(-1,1,1,-1,0,1),x=null,T=null,v=!1,m,S=null,w=[],g=!1,I=performance.now();this.setSize=function(E,d){o.setSize(E,d),c!==null&&c.setSize(E,d),a!==null&&a.setSize(E,d);for(let b=0;b<w.length;b++){let B=w[b];B.setSize&&B.setSize(E,d)}},this.setEffects=function(E){w=E,g=w.length>0&&w[0].isRenderPass===!0;let d=o.width,b=o.height;w.length>0&&c===null&&(c=new dn(d,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),a=new dn(d,b,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let B=r===!0&&w.some(R=>R.needsDepthTexture===!0);B!==(o.depthTexture!==null)&&(B===!0&&l===null&&(l=new fi(d,b),s===!0&&(l.format=Qn,l.type=Qi)),o.dispose(),o.depthTexture=B?l:null,o.resolveDepthBuffer=B,o.storeMultisampledDepthBuffer=B);for(let R=0;R<w.length;R++){let G=w[R];G.setSize&&G.setSize(d,b),B&&G.needsDepthTexture===!0&&G.setDepthTexture&&G.setDepthTexture(l)}},this.begin=function(E,d){if(v||E.toneMapping===$n&&w.length===0)return!1;if(S=d,d!==null){let b=d.width,B=d.height;(o.width!==b||o.height!==B)&&this.setSize(b,B)}return g===!1&&E.setRenderTarget(o),m=E.toneMapping,E.toneMapping=$n,!0},this.hasRenderPass=function(){return g},this.end=function(E){E.toneMapping=m,v=!0;let d=performance.now(),b=(d-I)/1e3;I=d;let B=o,R=c;for(let G=0;G<w.length;G++){let ae=w[G];ae.enabled!==!1&&(ae.render(E,R,B,b),ae.needsSwap!==!1&&(B=R,R=R===c?a:c))}if(x!==E.outputColorSpace||T!==E.toneMapping){x=E.outputColorSpace,T=E.toneMapping,f.defines={},pt.getTransfer(x)===vt&&(f.defines.SRGB_TRANSFER="");let G=_g[T];G&&(f.defines[G]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=B.texture,E.setRenderTarget(S),E.render(h,p),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var of=new an,af=new fi(1,1),cf=new gs(1),lf=new qi,uf=new Ar,hf=new ms,Oh=[],zh=[],Gh=new Float32Array(16),kh=new Float32Array(9),Vh=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Oh[r];if(s===void 0&&(s=new Float32Array(r),Oh[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),Kt(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),Kt(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),Kt(t,n)}}function Rg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function nc(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function Fg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=nc(af):s=of,t.setTexture2D(e||s,r)}function Bg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||uf,r)}function Og(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=nc(cf):s=hf,t.setTextureCube(e||s,r)}function zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||lf,r)}function Gg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return wg;case 35674:return Ag;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return zg}}function kg(i,e){i.uniform1fv(this.addr,e)}function Vg(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hg(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xg(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qg(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yg(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zg(i,e){i.uniform1iv(this.addr,e)}function Kg(i,e){i.uniform2iv(this.addr,e)}function Jg(i,e){i.uniform3iv(this.addr,e)}function $g(i,e){i.uniform4iv(this.addr,e)}function Qg(i,e){i.uniform1uiv(this.addr,e)}function jg(i,e){i.uniform2uiv(this.addr,e)}function e1(i,e){i.uniform3uiv(this.addr,e)}function t1(i,e){i.uniform4uiv(this.addr,e)}function n1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(af):o=of;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function i1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||uf,s[o])}function r1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc(cf):o=hf;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function s1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||lf,s[o])}function o1(i){switch(i){case 5126:return kg;case 35664:return Vg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Qg;case 36294:return jg;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}},Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function a1(i,e,t){let n=i.name,r=n.length;for(Rl.lastIndex=0;;){let s=Rl.exec(n),o=Rl.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Hh(t,l===void 0?new Il(c,i,e):new Ll(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new Dl(c),Hh(t,f)),t=f}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);a1(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Wh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c1=37297,l1=0;function u1(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var Xh=new st;function h1(i){pt._getMatrix(Xh,pt.workingColorSpace,i);let e=`mat3( ${Xh.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case us:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function qh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+u1(i.getShaderSource(e),c)}else return s}function f1(i,e){let t=h1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var d1={[il]:"Linear",[rl]:"Reinhard",[sl]:"Cineon",[ol]:"ACESFilmic",[Is]:"AgX",[cl]:"Neutral",[al]:"Custom"};function p1(i,e){let t=d1[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var $a=new j;function m1(){pt.getLuminanceCoefficients($a);let i=$a.x.toFixed(4),e=$a.y.toFixed(4),t=$a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function g1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Vs).join(`
`)}function x1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function v1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function Vs(i){return i!==""}function Yh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nl(i){return i.replace(_1,y1)}function y1(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nl(t)}var M1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(i){return i.replace(M1,S1)}function S1(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var b1={[Ki]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function w1(i){return b1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A1={[Di]:"ENVMAP_MODE_REFRACTION"};function T1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E1={[ha]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function R1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E1[i.combine]||"ENVMAP_BLENDING_NONE"}function C1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=w1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=T1(t),f=R1(t),h=g1(t),p=x1(s),x=r.createProgram(),T,v,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Vs).join(`
`),T.length>0&&(T+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Vs).join(`
`),v.length>0&&(v+=`
`)):(T=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),v=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ct.tonemapping_pars_fragment:"",t.toneMapping!==$n?p1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,f1("linearToOutputTexel",t.outputColorSpace),m1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Nl(o),o=Yh(o,t),o=Zh(o,t),c=Nl(c),c=Yh(c,t),c=Zh(c,t),o=Kh(o),c=Kh(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,v=["#define varying in",t.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=m+T+o,w=m+v+c,g=Wh(r,r.VERTEX_SHADER,S),I=Wh(r,r.FRAGMENT_SHADER,w);r.attachShader(x,g),r.attachShader(x,I),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function E(R){if(i.debug.checkShaderErrors){let G=r.getProgramInfoLog(x)||"",ae=r.getShaderInfoLog(g)||"",J=r.getShaderInfoLog(I)||"",se=G.trim(),H=ae.trim(),W=J.trim(),q=!0,D=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,g,I);else{let O=qh(r,g,"vertex"),k=qh(r,I,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+se+`
`+O+`
`+k)}else se!==""?it("WebGLProgram: Program Info Log:",se):(H===""||W==="")&&(D=!1);D&&(R.diagnostics={runnable:q,programLog:se,vertexShader:{log:H,prefix:T},fragmentShader:{log:W,prefix:v}})}r.deleteShader(g),r.deleteShader(I),d=new zr(r,x),b=v1(r,x)}let d;this.getUniforms=function(){return d===void 0&&E(this),d};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=r.getProgramParameter(x,c1)),B},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l1++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=g,this.fragmentShader=I,this}var P1=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=P1++,this.code=e,this.usedTimes=0}};function I1(i){return i===Ni||i===Os||i===zs}function L1(i,e,t,n,r,s){let o=new hs,c=new Ul,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return a.add(d),d===0?"uv":`uv${d}`}function x(d,b,B,R,G,ae){let J=R.fog,se=G.geometry,H=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,q=e.get(d.envMap||H,W),D=h[d.type],O=n.precision;d.precision!==null&&(O=n.getMaxPrecision(d.precision),O!==d.precision&&it("WebGLProgram.getParameters:",d.precision,"not supported, using",O,"instead."));let k=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,te=k!==void 0?k.length:0,V=0;se.morphAttributes.position!==void 0&&(V=1),se.morphAttributes.normal!==void 0&&(V=2),se.morphAttributes.color!==void 0&&(V=3);let re,U,F,ce;if(D){let Be=ei[D];re=Be.vertexShader,U=Be.fragmentShader}else{re=d.vertexShader,U=d.fragmentShader;let Be=c.getVertexShaderStage(d),tt=c.getFragmentShaderStage(d);c.update(d,Be,tt),F=Be.id,ce=tt.id}let ge=i.getRenderTarget(),N=i.state.buffers.depth.getReversed(),Y=G.isInstancedMesh===!0,oe=G.isBatchedMesh===!0,ee=!!d.map,fe=!!d.matcap,ve=!!q,ne=ve&&q.isPMREMTexture===!0,ie=!!d.aoMap,Q=!!d.lightMap,K=!!d.bumpMap&&d.wireframe===!1,me=!!d.normalMap,y=!!d.displacementMap,C=!!d.emissiveMap,L=!!d.metalnessMap,Z=!!d.roughnessMap,X=d.anisotropy>0,A=d.clearcoat>0,_e=d.diffuseRoughness>0,Ce=d.dispersion>0,xe=d.retroreflectivity>0,pe=d.iridescence>0,Ae=d.sheen>0,Ee=d.transmission>0,De=X&&!!d.anisotropyMap,M=A&&!!d.clearcoatMap,_=A&&!!d.clearcoatNormalMap,z=A&&!!d.clearcoatRoughnessMap,he=_e&&!!d.diffuseRoughnessMap,ue=pe&&!!d.iridescenceMap,Me=pe&&!!d.iridescenceThicknessMap,be=Ae&&!!d.sheenColorMap,de=Ae&&!!d.sheenRoughnessMap,Se=!!d.specularMap,Ne=!!d.specularColorMap,ze=!!d.specularIntensityMap,$=Ee&&!!d.transmissionMap,Te=Ee&&!!d.thicknessMap,Ie=!!d.gradientMap,Fe=!!d.alphaMap,Oe=d.alphaTest>0,He=!!d.alphaHash,Qe=!!d.extensions,Le=$n;d.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ot=ne?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Ve={shaderID:D,shaderType:d.type,shaderName:d.name,vertexShader:re,fragmentShader:U,defines:d.defines,customVertexShaderID:F,customFragmentShaderID:ce,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:O,batching:oe,batchingColor:oe&&G._colorsTexture!==null,instancing:Y,instancingColor:Y&&G.instanceColor!==null,instancingMorph:Y&&G.morphTexture!==null,outputColorSpace:ge===null?i.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ee,matcap:fe,envMap:ve,envMapMode:ve&&q.mapping,envMapPMREM:ne,envMapMaxLod:ne?ot.length-1:null,envMapSize:ne?ot[0].width:null,aoMap:ie,lightMap:Q,bumpMap:K,normalMap:me,displacementMap:y,emissiveMap:C,normalMapObjectSpace:me&&d.normalMapType===ph,normalMapTangentSpace:me&&d.normalMapType===Gs,packedNormalMap:me&&d.normalMapType===Gs&&I1(d.normalMap.format),metalnessMap:L,roughnessMap:Z,anisotropy:X,anisotropyMap:De,clearcoat:A,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:z,diffuseRoughness:_e,diffuseRoughnessMap:he,dispersion:Ce,retroreflection:xe,iridescence:pe,iridescenceMap:ue,iridescenceThicknessMap:Me,sheen:Ae,sheenColorMap:be,sheenRoughnessMap:de,specularMap:Se,specularColorMap:Ne,specularIntensityMap:ze,transmission:Ee,transmissionMap:$,thicknessMap:Te,gradientMap:Ie,opaque:d.transparent===!1&&d.blending===Ur&&d.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Oe,alphaHash:He,combine:d.combine,mapUv:ee&&p(d.map.channel),aoMapUv:ie&&p(d.aoMap.channel),lightMapUv:Q&&p(d.lightMap.channel),bumpMapUv:K&&p(d.bumpMap.channel),normalMapUv:me&&p(d.normalMap.channel),displacementMapUv:y&&p(d.displacementMap.channel),emissiveMapUv:C&&p(d.emissiveMap.channel),metalnessMapUv:L&&p(d.metalnessMap.channel),roughnessMapUv:Z&&p(d.roughnessMap.channel),anisotropyMapUv:De&&p(d.anisotropyMap.channel),clearcoatMapUv:M&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:de&&p(d.sheenRoughnessMap.channel),specularMapUv:Se&&p(d.specularMap.channel),specularColorMapUv:Ne&&p(d.specularColorMap.channel),specularIntensityMapUv:ze&&p(d.specularIntensityMap.channel),transmissionMapUv:$&&p(d.transmissionMap.channel),thicknessMapUv:Te&&p(d.thicknessMap.channel),alphaMapUv:Fe&&p(d.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(me||X),vertexNormals:!!se.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!se.attributes.uv&&(ee||Fe),fog:!!J,useFog:d.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||se.attributes.normal===void 0&&me===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:N,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:se.attributes.position!==void 0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:V,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:ae.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:ee&&d.map.isVideoTexture===!0&&pt.getTransfer(d.map.colorSpace)===vt,decodeVideoTextureEmissive:C&&d.emissiveMap.isVideoTexture===!0&&pt.getTransfer(d.emissiveMap.colorSpace)===vt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Yt,flipSided:d.side===Wt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Qe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&d.extensions.multiDraw===!0||oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ve.vertexUv1s=a.has(1),Ve.vertexUv2s=a.has(2),Ve.vertexUv3s=a.has(3),a.clear(),Ve}function T(d){let b=[];if(d.shaderID?b.push(d.shaderID):(b.push(d.customVertexShaderID),b.push(d.customFragmentShaderID)),d.defines!==void 0)for(let B in d.defines)b.push(B),b.push(d.defines[B]);return d.isRawShaderMaterial===!1&&(v(b,d),m(b,d)),b.push(d.customProgramCacheKey),b.join()}function v(d,b){d.push(b.precision),d.push(b.outputColorSpace),d.push(b.envMapMode),d.push(b.envMapPMREM),d.push(b.envMapMaxLod),d.push(b.envMapSize),d.push(b.mapUv),d.push(b.alphaMapUv),d.push(b.lightMapUv),d.push(b.aoMapUv),d.push(b.bumpMapUv),d.push(b.normalMapUv),d.push(b.displacementMapUv),d.push(b.emissiveMapUv),d.push(b.metalnessMapUv),d.push(b.roughnessMapUv),d.push(b.anisotropyMapUv),d.push(b.clearcoatMapUv),d.push(b.clearcoatNormalMapUv),d.push(b.clearcoatRoughnessMapUv),d.push(b.diffuseRoughnessMapUv),d.push(b.iridescenceMapUv),d.push(b.iridescenceThicknessMapUv),d.push(b.sheenColorMapUv),d.push(b.sheenRoughnessMapUv),d.push(b.specularMapUv),d.push(b.specularColorMapUv),d.push(b.specularIntensityMapUv),d.push(b.transmissionMapUv),d.push(b.thicknessMapUv),d.push(b.combine),d.push(b.fogExp2),d.push(b.sizeAttenuation),d.push(b.morphTargetsCount),d.push(b.numSunLights),d.push(b.numDirLights),d.push(b.numPointLights),d.push(b.numSpotLights),d.push(b.numSpotLightMaps),d.push(b.numHemiLights),d.push(b.numRectAreaLights),d.push(b.numSunLightShadows),d.push(b.numDirLightShadows),d.push(b.numPointLightShadows),d.push(b.numSpotLightShadows),d.push(b.numSpotLightShadowsWithMaps),d.push(b.numLightProbeGrids),d.push(b.shadowMapType),d.push(b.toneMapping),d.push(b.numClippingPlanes),d.push(b.numClipIntersection),d.push(b.depthPacking)}function m(d,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function S(d){let b=h[d.type],B;if(b){let R=ei[b];B=Ih.clone(R.uniforms)}else B=d.uniforms;return B}function w(d,b){let B=u.get(b);return B!==void 0?++B.usedTimes:(B=new C1(i,b,d,r),l.push(B),u.set(b,B)),B}function g(d){if(--d.usedTimes===0){let b=l.indexOf(d);l[b]=l[l.length-1],l.pop(),u.delete(d.cacheKey),d.destroy()}}function I(d){c.remove(d)}function E(){c.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:S,acquireProgram:w,releaseProgram:g,releaseShaderCache:I,programs:l,dispose:E}}function D1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function N1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function c(h,p,x,T,v,m){let S=i[e];return S===void 0?(S={id:h.id,object:h,geometry:p,material:x,materialVariant:o(h),groupOrder:T,renderOrder:h.renderOrder,z:v,group:m},i[e]=S):(S.id=h.id,S.object=h,S.geometry=p,S.material=x,S.materialVariant=o(h),S.groupOrder=T,S.renderOrder=h.renderOrder,S.z=v,S.group=m),e++,S}function a(h,p,x,T,v,m,S){S.reversedDepth===!0&&(v=-v);let w=c(h,p,x,T,v,m);x.transmission>0?n.push(w):x.transparent===!0?r.push(w):t.push(w)}function l(h,p,x,T,v,m){let S=c(h,p,x,T,v,m);x.transmission>0?n.unshift(S):x.transparent===!0?r.unshift(S):t.unshift(S)}function u(h,p){t.length>1&&t.sort(h||N1),n.length>1&&n.sort(p||$h),r.length>1&&r.sort(p||$h)}function f(){for(let h=e,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function U1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Qh,i.set(n,[o])):r>=s.length?(o=new Qh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new qe};break;case"SpotLight":t={position:new j,direction:new j,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function B1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O1=0;function z1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G1(i){let e=new F1,t=B1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new j,s=new ut,o=new ut;function c(l){let u=0,f=0,h=0,p=0,x=0,T=0,v=0,m=0,S=0,w=0,g=0,I=0,E=0,d=0,b=0,B=0;l.sort(z1);for(let G=0,ae=l.length;G<ae;G++){let J=l[G],se=J.color,H=J.intensity,W=J.distance,q=null;if(J.shadow&&J.shadow.map&&(J.shadow.map.texture.format===Ni?q=J.shadow.map.texture:q=J.shadow.map.depthTexture||J.shadow.map.texture),J.isAmbientLight)u+=se.r*H,f+=se.g*H,h+=se.b*H;else if(J.isSunLight){let D=e.get(J);if(D.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let O=J.shadow,k=t.get(J);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[x]=k,n.sunShadowMap[x]=q;let te=O.getViewportCount();for(let V=0;V<te;V++)n.sunShadowMatrix[T+V]=O.getMatrix(V),n.sunShadowCascade[T+V]=O._cascadeData[V];T+=te,x++}n.sun[p]=D,p++}else if(J.isDirectionalLight){let D=e.get(J);if(D.color.copy(J.color).multiplyScalar(J.intensity),J.castShadow){let O=J.shadow,k=t.get(J);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.directionalShadow[v]=k,n.directionalShadowMap[v]=q,n.directionalShadowMatrix[v]=J.shadow.matrix,I++}n.directional[v]=D,v++}else if(J.isSpotLight){let D=e.get(J);D.position.setFromMatrixPosition(J.matrixWorld),D.color.copy(se).multiplyScalar(H),D.distance=W,D.coneCos=Math.cos(J.angle),D.penumbraCos=Math.cos(J.angle*(1-J.penumbra)),D.decay=J.decay,n.spot[S]=D;let O=J.shadow;if(J.map&&(n.spotLightMap[b]=J.map,b++,O.updateMatrices(J),J.castShadow&&B++),n.spotLightMatrix[S]=O.matrix,J.castShadow){let k=t.get(J);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,n.spotShadow[S]=k,n.spotShadowMap[S]=q,d++}S++}else if(J.isRectAreaLight){let D=e.get(J);D.color.copy(se).multiplyScalar(H),D.halfWidth.set(J.width*.5,0,0),D.halfHeight.set(0,J.height*.5,0),n.rectArea[w]=D,w++}else if(J.isPointLight){let D=e.get(J);if(D.color.copy(J.color).multiplyScalar(J.intensity),D.distance=J.distance,D.decay=J.decay,J.castShadow){let O=J.shadow,k=t.get(J);k.shadowIntensity=O.intensity,k.shadowBias=O.bias,k.shadowNormalBias=O.normalBias,k.shadowRadius=O.radius,k.shadowMapSize=O.mapSize,k.shadowCameraNear=O.camera.near,k.shadowCameraFar=O.camera.far,n.pointShadow[m]=k,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=J.shadow.matrix,E++}n.point[m]=D,m++}else if(J.isHemisphereLight){let D=e.get(J);D.skyColor.copy(J.color).multiplyScalar(H),D.groundColor.copy(J.groundColor).multiplyScalar(H),n.hemi[g]=D,g++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=We.LTC_FLOAT_1,n.rectAreaLTC2=We.LTC_FLOAT_2):(n.rectAreaLTC1=We.LTC_HALF_1,n.rectAreaLTC2=We.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let R=n.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==m||R.spotLength!==S||R.rectAreaLength!==w||R.hemiLength!==g||R.numSunShadows!==x||R.numDirectionalShadows!==I||R.numPointShadows!==E||R.numSpotShadows!==d||R.numSpotMaps!==b)&&(n.sun.length=p,n.directional.length=v,n.spot.length=S,n.rectArea.length=w,n.point.length=m,n.hemi.length=g,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+b-B,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=B,R.sunLength=p,R.directionalLength=v,R.pointLength=m,R.spotLength=S,R.rectAreaLength=w,R.hemiLength=g,R.numSunShadows=x,R.numDirectionalShadows=I,R.numPointShadows=E,R.numSpotShadows=d,R.numSpotMaps=b,n.version=O1++)}function a(l,u){let f=0,h=0,p=0,x=0,T=0,v=0,m=u.matrixWorldInverse;for(let S=0,w=l.length;S<w;S++){let g=l[S];if(g.isSunLight){let I=n.sun[f];I.direction.setFromMatrixPosition(g.matrixWorld),I.direction.transformDirection(m),f++}else if(g.isDirectionalLight){let I=n.directional[h];I.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),h++}else if(g.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(g.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(m),x++}else if(g.isRectAreaLight){let I=n.rectArea[T];I.position.setFromMatrixPosition(g.matrixWorld),I.position.applyMatrix4(m),o.identity(),s.copy(g.matrixWorld),s.premultiply(m),o.extractRotation(s),I.halfWidth.set(g.width*.5,0,0),I.halfHeight.set(0,g.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),T++}else if(g.isPointLight){let I=n.point[p];I.position.setFromMatrixPosition(g.matrixWorld),I.position.applyMatrix4(m),p++}else if(g.isHemisphereLight){let I=n.hemi[v];I.direction.setFromMatrixPosition(g.matrixWorld),I.direction.transformDirection(m),v++}}}return{setup:c,setupView:a,state:n}}function jh(i){let e=new G1(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function k1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new jh(i),e.set(r,[c])):s>=o.length?(c=new jh(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var V1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H1=`uniform sampler2D shadow_pass;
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
}`,W1=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],X1=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],ef=new ut,ks=new j,Cl=new j;function q1(i,e,t){let n=new Ei,r=new Pe,s=new Pe,o=new St,c=new Jo,a=new $o,l={},u=t.maxTextureSize,f={[Li]:Wt,[Wt]:Li,[Yt]:Yt},h=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:V1,fragmentShader:H1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new at;x.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Ye(x,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let m=this.type;this.render=function(E,d,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Xu&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki);let B=i.getRenderTarget(),R=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),ae=i.state;ae.setBlending(pi),ae.buffers.depth.getReversed()===!0?ae.buffers.color.setClear(0,0,0,0):ae.buffers.color.setClear(1,1,1,1),ae.buffers.depth.setTest(!0),ae.setScissorTest(!1);let J=m!==this.type;J&&d.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(H=>H.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,H=E.length;se<H;se++){let W=E[se],q=W.shadow;if(q===void 0){it("WebGLShadowMap:",W,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;r.copy(q.mapSize);let D=q.getFrameExtents();r.multiply(D),s.copy(q.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/D.x),r.x=s.x*D.x,q.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/D.y),r.y=s.y*D.y,q.mapSize.y=s.y));let O=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=O,q.map===null||J===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Nr){if(W.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new dn(r.x,r.y,{format:Ni,type:Mn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),q.map.texture.name=W.name+".shadowMap",q.map.depthTexture=new fi(r.x,r.y,pn),q.map.depthTexture.name=W.name+".shadowMapDepth",q.map.depthTexture.format=Zn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Bt,q.map.depthTexture.magFilter=Bt}else W.isPointLight?(q.map=new Hs(r.x),q.map.depthTexture=new gs(r.x,Hn)):(q.map=new dn(r.x,r.y),q.map.depthTexture=new fi(r.x,r.y,Hn)),q.map.depthTexture.name=W.name+".shadowMap",q.map.depthTexture.format=Zn,this.type===Ki?(q.map.depthTexture.compareFunction=O?vl:xl,q.map.depthTexture.minFilter=Gt,q.map.depthTexture.magFilter=Gt):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Bt,q.map.depthTexture.magFilter=Bt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==r.x||q.map.height!==r.y)&&q.map.setSize(r.x,r.y);let k=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();W.isPointLight!==!0&&q.updateMatrices(W,b);let te=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:b.layers;for(let V=0;V<k;V++){let re=q.getCamera(V);if(W.isPointLight){let U=q.camera,F=q.matrix,ce=W.distance||U.far;ce!==U.far&&(U.far=ce,U.updateProjectionMatrix()),ks.setFromMatrixPosition(W.matrixWorld),U.position.copy(ks),Cl.copy(U.position),Cl.add(W1[V]),U.up.copy(X1[V]),U.lookAt(Cl),U.updateMatrixWorld(),F.makeTranslation(-ks.x,-ks.y,-ks.z),ef.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ef,U.coordinateSystem,U.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,V),i.clear();else{V===0&&(i.setRenderTarget(q.map),i.clear());let U=q.getViewport(V);o.set(s.x*U.x,s.y*U.y,s.x*U.z,s.y*U.w),ae.viewport(o)}n=q.getFrustum(V),g(d,b,re,W,te,this.type)}q.isPointLightShadow!==!0&&this.type===Nr&&S(q,b),q.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(B,R,G)};function S(E,d){let b=e.update(T);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new dn(r.x,r.y,{format:Ni,type:Mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(d,null,b,h,T,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(d,null,b,p,T,null)}function w(E,d,b,B){let R=null,G=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(G!==void 0)R=G;else if(R=b.isPointLight===!0?a:c,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let ae=R.uuid,J=d.uuid,se=l[ae];se===void 0&&(se={},l[ae]=se);let H=se[J];H===void 0&&(H=R.clone(),se[J]=H,d.addEventListener("dispose",I)),R=H}if(R.visible=d.visible,R.wireframe=d.wireframe,B===Nr?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:f[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let ae=i.properties.get(R);ae.light=b}return R}function g(E,d,b,B,R,G){if(E.visible===!1)return;if(E.layers.test(R)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&G===Nr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let se=e.update(E),H=E.material;if(Array.isArray(H)){let W=se.groups;for(let q=0,D=W.length;q<D;q++){let O=W[q],k=H[O.materialIndex];if(k&&k.visible){let te=w(E,k,B,G);E.onBeforeShadow(i,E,d,b,se,te,O),i.renderBufferDirect(b,null,se,te,E,O),E.onAfterShadow(i,E,d,b,se,te,O)}}}else if(H.visible){let W=w(E,H,B,G);E.onBeforeShadow(i,E,d,b,se,W,null),i.renderBufferDirect(b,null,se,W,E,null),E.onAfterShadow(i,E,d,b,se,W,null)}}let J=E.children;for(let se=0,H=J.length;se<H;se++)g(J[se],d,b,B,R,G)}function I(E){E.target.removeEventListener("dispose",I);for(let b in l){let B=l[b],R=E.target.uuid;R in B&&(B[R].dispose(),delete B[R])}}}function Y1(i,e){function t(){let $=!1,Te=new St,Ie=null,Fe=new St(0,0,0,0);return{setMask:function(Oe){Ie!==Oe&&!$&&(i.colorMask(Oe,Oe,Oe,Oe),Ie=Oe)},setLocked:function(Oe){$=Oe},setClear:function(Oe,He,Qe,Le,ot){ot===!0&&(Oe*=Le,He*=Le,Qe*=Le),Te.set(Oe,He,Qe,Le),Fe.equals(Te)===!1&&(i.clearColor(Oe,He,Qe,Le),Fe.copy(Te))},reset:function(){$=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let $=!1,Te=!1,Ie=null,Fe=null,Oe=null;return{setReversed:function(He){if(Te!==He){let Qe=e.get("EXT_clip_control");He?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Te=He;let Le=Oe;Oe=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(He){He?N(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(He){Ie!==He&&!$&&(i.depthMask(He),Ie=He)},setFunc:function(He){if(Te&&(He=Ah[He]),Fe!==He){switch(He){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=He}},setLocked:function(He){$=He},setClear:function(He){Oe!==He&&(Oe=He,Te&&(He=1-He),i.clearDepth(He))},reset:function(){$=!1,Ie=null,Fe=null,Oe=null,Te=!1}}}function r(){let $=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,Qe=null,Le=null,ot=null;return{setTest:function(Ve){$||(Ve?N(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(Ve){Te!==Ve&&!$&&(i.stencilMask(Ve),Te=Ve)},setFunc:function(Ve,Be,tt){(Ie!==Ve||Fe!==Be||Oe!==tt)&&(i.stencilFunc(Ve,Be,tt),Ie=Ve,Fe=Be,Oe=tt)},setOp:function(Ve,Be,tt){(He!==Ve||Qe!==Be||Le!==tt)&&(i.stencilOp(Ve,Be,tt),He=Ve,Qe=Be,Le=tt)},setLocked:function(Ve){$=Ve},setClear:function(Ve){ot!==Ve&&(i.clearStencil(Ve),ot=Ve)},reset:function(){$=!1,Te=null,Ie=null,Fe=null,Oe=null,He=null,Qe=null,Le=null,ot=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],T=null,v=!1,m=null,S=null,w=null,g=null,I=null,E=null,d=null,b=new qe(0,0,0),B=0,R=!1,G=null,ae=null,J=null,se=null,H=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,D=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(O)[1]),q=D>=1):O.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),q=D>=2);let k=null,te={},V=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),U=new St().fromArray(V),F=new St().fromArray(re);function ce($,Te,Ie,Fe){let Oe=new Uint8Array(4),He=i.createTexture();i.bindTexture($,He),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<Ie;Qe++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Oe):i.texImage2D(Te+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Oe);return He}let ge={};ge[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),N(i.DEPTH_TEST),o.setFunc(yr),me(!1),y(Qc),N(i.CULL_FACE),Q(pi);function N($){u[$]!==!0&&(i.enable($),u[$]=!0)}function Y($){u[$]!==!1&&(i.disable($),u[$]=!1)}function oe($,Te){return $===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[$]===Te?!1:(i.bindFramebuffer($,Te),h[$]=Te,!0)}function ee($){return $===i.FRAMEBUFFER&&($=i.DRAW_FRAMEBUFFER),h[$]||null}function fe($,Te){let Ie=x,Fe=!1;if($){Ie=p.get(Te),Ie===void 0&&(Ie=[],p.set(Te,Ie));let Oe=$.textures;if(Ie.length!==Oe.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let He=0,Qe=Oe.length;He<Qe;He++)Ie[He]=i.COLOR_ATTACHMENT0+He;Ie.length=Oe.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function ve($){return T!==$?(i.useProgram($),T=$,!0):!1}let ne={[$i]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};ne[Ku]=i.MIN,ne[Ju]=i.MAX;let ie={[$u]:i.ZERO,[Qu]:i.ONE,[ju]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[sh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[th]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[ah]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function Q($,Te,Ie,Fe,Oe,He,Qe,Le,ot,Ve){if($===pi){v===!0&&(Y(i.BLEND),v=!1);return}if(v===!1&&(N(i.BLEND),v=!0),$!==qu){if($!==m||Ve!==R){if((S!==$i||I!==$i)&&(i.blendEquation(i.FUNC_ADD),S=$i,I=$i),Ve)switch($){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",$);break}else switch($){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",$);break}w=null,g=null,E=null,d=null,b.set(0,0,0),B=0,m=$,R=Ve}return}Oe=Oe||Te,He=He||Ie,Qe=Qe||Fe,(Te!==S||Oe!==I)&&(i.blendEquationSeparate(ne[Te],ne[Oe]),S=Te,I=Oe),(Ie!==w||Fe!==g||He!==E||Qe!==d)&&(i.blendFuncSeparate(ie[Ie],ie[Fe],ie[He],ie[Qe]),w=Ie,g=Fe,E=He,d=Qe),(Le.equals(b)===!1||ot!==B)&&(i.blendColor(Le.r,Le.g,Le.b,ot),b.copy(Le),B=ot),m=$,R=!1}function K($,Te){$.side===Yt?Y(i.CULL_FACE):N(i.CULL_FACE);let Ie=$.side===Wt;Te&&(Ie=!Ie),me(Ie),$.blending===Ur&&$.transparent===!1?Q(pi):Q($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let Fe=$.stencilWrite;c.setTest(Fe),Fe&&(c.setMask($.stencilWriteMask),c.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),c.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),L($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?N(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function me($){G!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),G=$)}function y($){$!==Hu?(N(i.CULL_FACE),$!==ae&&($===Qc?i.cullFace(i.BACK):$===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),ae=$}function C($){$!==J&&(q&&i.lineWidth($),J=$)}function L($,Te,Ie){$?(N(i.POLYGON_OFFSET_FILL),(se!==Te||H!==Ie)&&(se=Te,H=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):Y(i.POLYGON_OFFSET_FILL)}function Z($){$?N(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function X($){$===void 0&&($=i.TEXTURE0+W-1),k!==$&&(i.activeTexture($),k=$)}function A($,Te,Ie){Ie===void 0&&(k===null?Ie=i.TEXTURE0+W-1:Ie=k);let Fe=te[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},te[Ie]=Fe),(Fe.type!==$||Fe.texture!==Te)&&(k!==Ie&&(i.activeTexture(Ie),k=Ie),i.bindTexture($,Te||ge[$]),Fe.type=$,Fe.texture=Te)}function _e(){let $=te[k];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function Ce(){try{i.compressedTexImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function xe(){try{i.compressedTexImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function pe(){try{i.texSubImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function Ae(){try{i.texSubImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function Ee(){try{i.compressedTexSubImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function M(){try{i.texStorage2D(...arguments)}catch($){nt("WebGLState:",$)}}function _(){try{i.texStorage3D(...arguments)}catch($){nt("WebGLState:",$)}}function z(){try{i.texImage2D(...arguments)}catch($){nt("WebGLState:",$)}}function he(){try{i.texImage3D(...arguments)}catch($){nt("WebGLState:",$)}}function ue($){return f[$]!==void 0?f[$]:i.getParameter($)}function Me($,Te){f[$]!==Te&&(i.pixelStorei($,Te),f[$]=Te)}function be($){U.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),U.copy($))}function de($){F.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),F.copy($))}function Se($,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get($);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,$.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set($,Fe))}function Ne($,Te,Ie){let Oe=l.get(Te).get($);a[Oe]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Oe,Ie),a[Oe]=Ie)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},k=null,te={},h={},a={},p=new WeakMap,x=[],T=null,v=!1,m=null,S=null,w=null,g=null,I=null,E=null,d=null,b=new qe(0,0,0),B=0,R=!1,G=null,ae=null,J=null,se=null,H=null,U.set(0,0,i.canvas.width,i.canvas.height),F.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:N,disable:Y,bindFramebuffer:oe,getBoundFramebuffer:ee,drawBuffers:fe,useProgram:ve,setBlending:Q,setMaterial:K,setFlipSided:me,setCullFace:y,setLineWidth:C,setPolygonOffset:L,setScissorTest:Z,activeTexture:X,bindTexture:A,unbindTexture:_e,compressedTexImage2D:Ce,compressedTexImage3D:xe,texImage2D:z,texImage3D:he,pixelStorei:Me,getParameter:ue,updateUBOMapping:Se,uniformBlockBinding:Ne,texStorage2D:M,texStorage3D:_,texSubImage2D:pe,texSubImage3D:Ae,compressedTexSubImage2D:Ee,compressedTexSubImage3D:De,scissor:be,viewport:de,reset:ze}}function Z1(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,p=new WeakMap,x=new Set,T=new FinalizationRegistry(M=>x.delete(M)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,_){return v?new OffscreenCanvas(M,_):Sr("canvas")}function S(M,_,z){let he=1,ue=De(M);if((ue.width>z||ue.height>z)&&(he=z/Math.max(ue.width,ue.height)),he<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let Me=Math.floor(he*ue.width),be=Math.floor(he*ue.height);h===void 0&&(h=m(Me,be));let de=_?m(Me,be):h;return de.width=Me,de.height=be,de.getContext("2d").drawImage(M,0,0,Me,be),it("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Me+"x"+be+")."),de}else return"data"in M&&it("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),M;return M}function w(M){return M.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function g(M){i.generateMipmap(M)}function I(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(M,_,z,he,ue,Me=!1){if(M!==null){if(i[M]!==void 0)return i[M];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let be;he&&(be=e.get("EXT_texture_norm16"),be||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=_;if(_===i.RED&&(z===i.FLOAT&&(de=i.R32F),z===i.HALF_FLOAT&&(de=i.R16F),z===i.UNSIGNED_BYTE&&(de=i.R8),z===i.UNSIGNED_SHORT&&be&&(de=be.R16_EXT),z===i.SHORT&&be&&(de=be.R16_SNORM_EXT)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(de=i.R8UI),z===i.UNSIGNED_SHORT&&(de=i.R16UI),z===i.UNSIGNED_INT&&(de=i.R32UI),z===i.BYTE&&(de=i.R8I),z===i.SHORT&&(de=i.R16I),z===i.INT&&(de=i.R32I)),_===i.RG&&(z===i.FLOAT&&(de=i.RG32F),z===i.HALF_FLOAT&&(de=i.RG16F),z===i.UNSIGNED_BYTE&&(de=i.RG8),z===i.UNSIGNED_SHORT&&be&&(de=be.RG16_EXT),z===i.SHORT&&be&&(de=be.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(de=i.RG8UI),z===i.UNSIGNED_SHORT&&(de=i.RG16UI),z===i.UNSIGNED_INT&&(de=i.RG32UI),z===i.BYTE&&(de=i.RG8I),z===i.SHORT&&(de=i.RG16I),z===i.INT&&(de=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(de=i.RGB8UI),z===i.UNSIGNED_SHORT&&(de=i.RGB16UI),z===i.UNSIGNED_INT&&(de=i.RGB32UI),z===i.BYTE&&(de=i.RGB8I),z===i.SHORT&&(de=i.RGB16I),z===i.INT&&(de=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(de=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(de=i.RGBA16UI),z===i.UNSIGNED_INT&&(de=i.RGBA32UI),z===i.BYTE&&(de=i.RGBA8I),z===i.SHORT&&(de=i.RGBA16I),z===i.INT&&(de=i.RGBA32I)),_===i.RGB&&(z===i.UNSIGNED_SHORT&&be&&(de=be.RGB16_EXT),z===i.SHORT&&be&&(de=be.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(de=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(de=i.R11F_G11F_B10F)),_===i.RGBA){let Se=Me?us:pt.getTransfer(ue);z===i.FLOAT&&(de=i.RGBA32F),z===i.HALF_FLOAT&&(de=i.RGBA16F),z===i.UNSIGNED_BYTE&&(de=Se===vt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&be&&(de=be.RGBA16_EXT),z===i.SHORT&&be&&(de=be.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(de=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(de=i.RGB5_A1)}return(de===i.R16F||de===i.R32F||de===i.RG16F||de===i.RG32F||de===i.RGBA16F||de===i.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function d(M,_){let z;return M?_===null||_===Hn||_===Qi?z=i.DEPTH24_STENCIL8:_===pn?z=i.DEPTH32F_STENCIL8:_===Fr&&(z=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hn||_===Qi?z=i.DEPTH_COMPONENT24:_===pn?z=i.DEPTH_COMPONENT32F:_===Fr&&(z=i.DEPTH_COMPONENT16),z}function b(M,_){return w(M)===!0||M.isFramebufferTexture&&M.minFilter!==Bt&&M.minFilter!==Gt?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function B(M){let _=new WeakRef(M);n.get(M).__ref=_,x.add(_),T.register(M,_,_)}function R(M){let _=n.get(M).__ref;_!==void 0&&(x.delete(_),T.unregister(_))}function G(M){J(M.target)}function ae(M){se(M.target)}function J(M){M.removeEventListener("dispose",G),R(M),W(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&f.delete(M)}function se(M){M.removeEventListener("dispose",ae),R(M),D(M)}function H(){for(let M of x){let _=M.deref();_!==void 0&&(_.isRenderTarget===!0?se(_):J(_))}x.clear(),f.clear()}function W(M){let _=n.get(M);if(_.__webglInit===void 0)return;let z=M.source,he=p.get(z);if(he){let ue=he[_.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&q(M),Object.keys(he).length===0&&p.delete(z)}n.remove(M)}function q(M){let _=n.get(M);i.deleteTexture(_.__webglTexture);let z=M.source,he=p.get(z);delete he[_.__cacheKey],o.memory.textures--}function D(M){let _=n.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();let z=M.depthTexture;if(z&&z.renderTarget===M&&J(z),M.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(_.__webglFramebuffer[ue]))for(let Me=0;Me<_.__webglFramebuffer[ue].length;Me++)i.deleteFramebuffer(_.__webglFramebuffer[ue][Me]);else i.deleteFramebuffer(_.__webglFramebuffer[ue]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ue])}else{if(Array.isArray(_.__webglFramebuffer))for(let ue=0;ue<_.__webglFramebuffer.length;ue++)i.deleteFramebuffer(_.__webglFramebuffer[ue]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ue=0;ue<_.__webglColorRenderbuffer.length;ue++)_.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ue]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let he=M.textures;for(let ue=0,Me=he.length;ue<Me;ue++){let be=n.get(he[ue]);be.__webglTexture&&(i.deleteTexture(be.__webglTexture),o.memory.textures--),n.remove(he[ue])}n.remove(M)}let O=0;function k(){O=0}function te(){return O}function V(M){O=M}function re(){let M=O;return M>=r.maxTextures&&it("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,M}function U(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function F(M,_){let z=n.get(M);if(M.isVideoTexture&&Ae(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&z.__version!==M.version){let he=M.image;if(he===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{Q(z,M,_);return}}else M.isExternalTexture&&(z.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function ce(M,_){let z=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&z.__version!==M.version){Q(z,M,_);return}else M.isExternalTexture&&(z.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function ge(M,_){let z=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&z.__version!==M.version){Q(z,M,_);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function N(M,_){let z=n.get(M);if(M.version>0&&z.__version!==M.version){K(z,M,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}let Y={[$t]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ht]:i.MIRRORED_REPEAT},oe={[Bt]:i.NEAREST,[fa]:i.NEAREST_MIPMAP_NEAREST,[ul]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},ee={[gh]:i.NEVER,[_l]:i.ALWAYS,[xh]:i.LESS,[xl]:i.LEQUAL,[vh]:i.EQUAL,[vl]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function fe(M,_){let z=_.magFilter,he=_.minFilter;if(_.type===pn&&_.format!==Zn&&_.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((z!==Bt||he!==Bt&&he!==fa)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Bt,he=he!==Bt&&he!==Gt&&_.mipmaps.length>0?fa:Bt),i.texParameteri(M,i.TEXTURE_WRAP_S,Y[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,Y[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,Y[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,oe[z]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,oe[he]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,ee[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==ul&&_.minFilter!==gi||_.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ve(M,_){let z=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",G),B(_));let he=_.source,ue=p.get(he);ue===void 0&&(ue={},p.set(he,ue));let Me=U(_);if(Me!==M.__cacheKey){ue[Me]===void 0&&(ue[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ue[Me].usedTimes++;let be=ue[M.__cacheKey];be!==void 0&&(ue[M.__cacheKey].usedTimes--,be.usedTimes===0&&q(_)),M.__cacheKey=Me,M.__webglTexture=ue[Me].texture}return z}function ne(M,_,z){return Math.floor(Math.floor(M/z)/_)}function ie(M,_,z,he){let Me=M.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,z,he,_.data);else{Me.sort((ze,$)=>ze.start-$.start);let be=0;for(let ze=1;ze<Me.length;ze++){let $=Me[be],Te=Me[ze],Ie=$.start+$.count,Fe=ne(Te.start,_.width,4),Oe=ne($.start,_.width,4);Te.start<=Ie+1&&Fe===Oe&&ne(Te.start+Te.count-1,_.width,4)===Fe?$.count=Math.max($.count,Te.start+Te.count-$.start):(++be,Me[be]=Te)}Me.length=be+1;let de=t.getParameter(i.UNPACK_ROW_LENGTH),Se=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let ze=0,$=Me.length;ze<$;ze++){let Te=Me[ze],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),Oe=Ie%_.width,He=Math.floor(Ie/_.width),Qe=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,He),t.texSubImage2D(i.TEXTURE_2D,0,Oe,He,Qe,Le,z,he,_.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,de),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function Q(M,_,z){let he=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(he=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(he=i.TEXTURE_3D);let ue=ve(M,_),Me=_.source;t.bindTexture(he,M.__webglTexture,i.TEXTURE0+z);let be=n.get(Me);if(Me.version!==be.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Le=pt.getPrimaries(pt.workingColorSpace),ot=_.colorSpace===Dt?null:pt.getPrimaries(_.colorSpace),Ve=_.colorSpace===Dt||Le===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let Se=S(_.image,!1,r.maxTextureSize);Se=Ee(_,Se);let Ne=s.convert(_.format,_.colorSpace),ze=s.convert(_.type),$=E(_.internalFormat,Ne,ze,_.normalized,_.colorSpace,_.isVideoTexture);fe(he,_);let Te,Ie=_.mipmaps,Fe=_.isVideoTexture!==!0,Oe=be.__version===void 0||ue===!0,He=Me.dataReady,Qe=b(_,Se);if(_.isDepthTexture)$=d(_.format===Qn,_.type),Oe&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,$,Se.width,Se.height):t.texImage2D(i.TEXTURE_2D,0,$,Se.width,Se.height,0,Ne,ze,null));else if(_.isDataTexture)if(Ie.length>0){Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,Qe,$,Ie[0].width,Ie[0].height);for(let Le=0,ot=Ie.length;Le<ot;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,$,Te.width,Te.height,0,Ne,ze,Te.data);_.generateMipmaps=!1}else Fe?(Oe&&t.texStorage2D(i.TEXTURE_2D,Qe,$,Se.width,Se.height),He&&ie(_,Se,Ne,ze)):t.texImage2D(i.TEXTURE_2D,0,$,Se.width,Se.height,0,Ne,ze,Se.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Fe&&Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,$,Ie[0].width,Ie[0].height,Se.depth);for(let Le=0,ot=Ie.length;Le<ot;Le++)if(Te=Ie[Le],_.format!==Sn)if(Ne!==null)if(Fe){if(He)if(_.layerUpdates.size>0){let Ve=El(Te.width,Te.height,_.format,_.type);for(let Be of _.layerUpdates){let tt=Te.data.subarray(Be*Ve/Te.data.BYTES_PER_ELEMENT,(Be+1)*Ve/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,$,Te.width,Te.height,Se.depth,0,Te.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?He&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,Se.depth,Ne,ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,$,Te.width,Te.height,Se.depth,0,Ne,ze,Te.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Fe&&Oe&&t.texStorage2D(i.TEXTURE_2D,Qe,$,Ie[0].width,Ie[0].height);for(let Le=0,ot=Ie.length;Le<ot;Le++)Te=Ie[Le],_.format!==Sn?Ne!==null?Fe?He&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,$,Te.width,Te.height,0,Te.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,$,Te.width,Te.height,0,Ne,ze,Te.data)}else if(_.isDataArrayTexture)if(Fe){if(Oe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,$,Se.width,Se.height,Se.depth),He)if(_.layerUpdates.size>0){let Le=El(Se.width,Se.height,_.format,_.type);for(let ot of _.layerUpdates){let Ve=Se.data.subarray(ot*Le/Se.data.BYTES_PER_ELEMENT,(ot+1)*Le/Se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,Se.width,Se.height,1,Ne,ze,Ve)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(_.isData3DTexture)Fe?(Oe&&t.texStorage3D(i.TEXTURE_3D,Qe,$,Se.width,Se.height,Se.depth),He&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ne,ze,Se.data)):t.texImage3D(i.TEXTURE_3D,0,$,Se.width,Se.height,Se.depth,0,Ne,ze,Se.data);else if(_.isFramebufferTexture){if(Oe)if(Fe)t.texStorage2D(i.TEXTURE_2D,Qe,$,Se.width,Se.height);else{let Le=Se.width,ot=Se.height;for(let Ve=0;Ve<Qe;Ve++)t.texImage2D(i.TEXTURE_2D,Ve,$,Le,ot,0,Ne,ze,null),Le>>=1,ot>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),Se.hasAttribute("drawable")||Se.setAttribute("drawable",""),Se.parentNode!==Le){Le.appendChild(Se),f.add(_),Le.onpaint=tt=>{let Pt=tt.changedElements;for(let Xt of f)Pt.includes(Xt.image)&&(Xt.needsUpdate=!0)},Le.requestPaint();return}let ot;try{ot=Le.getElementImageDefaultSize(Se)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;Le.requestPaint();return}let Ve=Math.ceil(ot.width),Be=Math.ceil(ot.height);if(Ve===0||Be===0)return;(Oe||M.__width!==Ve||M.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ve,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=Ve,M.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Se,{width:Ve,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&Oe){let Le=De(Ie[0]);t.texStorage2D(i.TEXTURE_2D,Qe,$,Le.width,Le.height)}for(let Le=0,ot=Ie.length;Le<ot;Le++)Te=Ie[Le],Fe?He&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,ze,Te):t.texImage2D(i.TEXTURE_2D,Le,$,Ne,ze,Te);_.generateMipmaps=!1}else if(Fe){if(Oe){let Le=De(Se);t.texStorage2D(i.TEXTURE_2D,Qe,$,Le.width,Le.height)}He&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ze,Se)}else t.texImage2D(i.TEXTURE_2D,0,$,Ne,ze,Se);w(_)&&_.mipmapsAutoUpdate===!0&&g(he),be.__version=Me.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function K(M,_,z){if(_.image.length!==6)return;let he=ve(M,_),ue=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+z);let Me=n.get(ue);if(ue.version!==Me.__version||he===!0){t.activeTexture(i.TEXTURE0+z);let be=pt.getPrimaries(pt.workingColorSpace),de=_.colorSpace===Dt?null:pt.getPrimaries(_.colorSpace),Se=_.colorSpace===Dt||be===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ne=_.isCompressedTexture||_.image[0].isCompressedTexture,ze=_.image[0]&&_.image[0].isDataTexture,$=[];for(let Be=0;Be<6;Be++)!Ne&&!ze?$[Be]=S(_.image[Be],!0,r.maxCubemapSize):$[Be]=ze?_.image[Be].image:_.image[Be],$[Be]=Ee(_,$[Be]);let Te=$[0],Ie=s.convert(_.format,_.colorSpace),Fe=s.convert(_.type),Oe=E(_.internalFormat,Ie,Fe,_.normalized,_.colorSpace),He=_.isVideoTexture!==!0,Qe=Me.__version===void 0||he===!0,Le=ue.dataReady,ot=b(_,Te);fe(i.TEXTURE_CUBE_MAP,_);let Ve;if(_.isDepthTexture){if(Oe=d(_.format===Qn,_.type),Qe)if(He)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){He&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Oe,Te.width,Te.height);for(let Be=0;Be<6;Be++){Ve=$[Be].mipmaps;for(let tt=0;tt<Ve.length;tt++){let Pt=Ve[tt];_.format!==Sn?Ie!==null?He?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,Pt.width,Pt.height,Ie,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,Pt.width,Pt.height,0,Pt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,0,0,Pt.width,Pt.height,Ie,Fe,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt,Oe,Pt.width,Pt.height,0,Ie,Fe,Pt.data)}}}else{if(Ve=_.mipmaps,He&&Qe){Ve.length>0&&ot++;let Be=De($[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Oe,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(ze){He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,$[Be].width,$[Be].height,Ie,Fe,$[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,$[Be].width,$[Be].height,0,Ie,Fe,$[Be].data);for(let tt=0;tt<Ve.length;tt++){let Xt=Ve[tt].image[Be].image;He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,Xt.width,Xt.height,Ie,Fe,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,Xt.width,Xt.height,0,Ie,Fe,Xt.data)}}else{He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,$[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Oe,Ie,Fe,$[Be]);for(let tt=0;tt<Ve.length;tt++){let Pt=Ve[tt];He?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,0,0,Ie,Fe,Pt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,tt+1,Oe,Ie,Fe,Pt.image[Be])}}}w(_)&&_.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Me.__version=ue.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function me(M,_,z,he,ue,Me){let be=s.convert(z.format,z.colorSpace),de=s.convert(z.type),Se=E(z.internalFormat,be,de,z.normalized,z.colorSpace),Ne=n.get(_),ze=n.get(z);if(ze.__renderTarget=_,!Ne.__hasExternalTextures){let $=Math.max(1,_.width>>Me),Te=Math.max(1,_.height>>Me);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Me,Se,$,Te,_.depth,0,be,de,null):t.texImage2D(ue,Me,Se,$,Te,0,be,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),pe(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,ue,ze.__webglTexture,0,xe(_)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,he,ue,ze.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function y(M,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){let he=_.depthTexture,ue=he&&he.isDepthTexture?he.type:null,Me=d(_.stencilBuffer,ue),be=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(_),Me,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(_),Me,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Me,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,M)}else{let he=_.textures;for(let ue=0;ue<he.length;ue++){let Me=he[ue],be=s.convert(Me.format,Me.colorSpace),de=s.convert(Me.type),Se=E(Me.internalFormat,be,de,Me.normalized,Me.colorSpace);pe(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe(_),Se,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe(_),Se,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Se,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function C(M,_,z){let he=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(_.depthTexture);ue.__renderTarget=_;let Me=he?_.depthTexture.image[0]:_.depthTexture.image;(!ue.__webglTexture||Me.width!==_.width||Me.height!==_.height)&&(Me.width=_.width,Me.height=_.height,_.depthTexture.needsUpdate=!0),he?N(_.depthTexture,0):F(_.depthTexture,0);let be=ue.__webglTexture,de=xe(_),Se=he?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,Ne=_.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Zn)pe(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else if(_.depthTexture.format===Qn)pe(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,Se,be,0,de):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,Se,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function L(M){let _=n.get(M),z=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let he=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),he){let ue=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,he.removeEventListener("dispose",ue)};he.addEventListener("dispose",ue),_.__depthDisposeCallback=ue}_.__boundDepthTexture=he}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(z)for(let he=0;he<6;he++)C(_.__webglFramebuffer[he],M,he);else M.texture.mipmaps.length>0?C(_.__webglFramebuffer[0],M,0):C(_.__webglFramebuffer,M,0);else if(z){_.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[he]),_.__webglDepthbuffer[he]===void 0)_.__webglDepthbuffer[he]=i.createRenderbuffer(),y(_.__webglDepthbuffer[he],M,!1);else{let ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=_.__webglDepthbuffer[he];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Me)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),y(_.__webglDepthbuffer,M,!1);else{let ue=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(M,_,z){let he=n.get(M);_!==void 0&&me(he.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&L(M)}function X(M){let _=M.texture,z=n.get(M),he=n.get(_);M.addEventListener("dispose",ae),B(M);let ue=M.textures,Me=M.isWebGLCubeRenderTarget===!0,be=ue.length>1;if(be||(he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture()),he.__version=_.version,o.memory.textures++),Me){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(_.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let Se=0;Se<_.mipmaps.length;Se++)z.__webglFramebuffer[de][Se]=i.createFramebuffer()}else z.__webglFramebuffer[de]=i.createFramebuffer()}else{if(_.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<_.mipmaps.length;de++)z.__webglFramebuffer[de]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(be)for(let de=0,Se=ue.length;de<Se;de++){let Ne=n.get(ue[de]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&pe(M)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<ue.length;de++){let Se=ue[de];z.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[de]);let Ne=s.convert(Se.format,Se.colorSpace),ze=s.convert(Se.type),$=E(Se.internalFormat,Ne,ze,Se.normalized,Se.colorSpace,M.isXRRenderTarget===!0),Te=xe(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,z.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),y(z.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),fe(i.TEXTURE_CUBE_MAP,_);for(let de=0;de<6;de++)if(_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)me(z.__webglFramebuffer[de][Se],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se);else me(z.__webglFramebuffer[de],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);w(_)?g(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(be){for(let de=0,Se=ue.length;de<Se;de++){let Ne=ue[de],ze=n.get(Ne),$=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&($=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ze.__webglTexture),fe($,Ne),me(z.__webglFramebuffer,M,Ne,i.COLOR_ATTACHMENT0+de,$,0),w(Ne)&&g($)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(de=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,he.__webglTexture),fe(de,_),_.mipmaps.length>0)for(let Se=0;Se<_.mipmaps.length;Se++)me(z.__webglFramebuffer[Se],M,_,i.COLOR_ATTACHMENT0,de,Se);else me(z.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,de,0);w(_)?g(de):_.mipmaps.length>0&&i.texParameteri(de,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&L(M)}function A(M){let _=M.textures;for(let z=0,he=_.length;z<he;z++){let ue=_[z];if(w(ue)&&ue.mipmapsAutoUpdate===!0){let Me=I(M),be=n.get(ue).__webglTexture;t.bindTexture(Me,be),g(Me),t.unbindTexture()}}}let _e=[];function Ce(M){if(M.samples>0){if(pe(M)===!1){let _=M.textures,z=M.width,he=M.height,ue=i.COLOR_BUFFER_BIT,Me=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(M),de=_.length>1;if(de)for(let Ne=0;Ne<_.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let Ne=0;Ne<_.length;Ne++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(_[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,z,he,0,0,z,he,ue,i.NEAREST),a===!0&&(_e.length=0,_e.push(i.COLOR_ATTACHMENT0+Ne),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&_e.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_e))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let Ne=0;Ne<_.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,be.__webglColorRenderbuffer[Ne]);let ze=n.get(_[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&a){let _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function xe(M){return Math.min(r.maxSamples,M.samples)}function pe(M){let _=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ae(M){let _=o.render.frame;u.get(M)!==_&&(u.set(M,_),M.update())}function Ee(M,_){let z=M.colorSpace,he=M.format,ue=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||z!==ls&&z!==Dt&&(pt.getTransfer(z)===vt?(he!==Sn||ue!==en)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",z)),_}function De(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=k,this.getTextureUnits=te,this.setTextureUnits=V,this.setTexture2D=F,this.setTexture2DArray=ce,this.setTexture3D=ge,this.setTextureCube=N,this.rebindTextures=Z,this.setupRenderTarget=X,this.updateRenderTargetMipmap=A,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=me,this.useMultisampledRTT=pe,this.dispose=H}function K1(i,e){function t(n,r=Dt){let s,o=pt.getTransfer(r);if(n===en)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===fl)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===ml)return i.ALPHA;if(n===gl)return i.RGB;if(n===Sn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Br)return i.RED;if(n===ga)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===xa)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===Ns||n===Us||n===Fs||n===Bs)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ns)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ns)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===ya||n===Ma||n===Sa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===wa||n===Aa||n===Ta||n===Ea||n===Os||n===Ra)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ba||n===wa)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Aa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ta)return s.COMPRESSED_R11_EAC;if(n===Ea)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return s.COMPRESSED_RG11_EAC;if(n===Ra)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Ba||n===Oa||n===za||n===Ga||n===ka||n===Va)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ca)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===Wa||n===Xa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ha)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Ya||n===zs||n===Za)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$1=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:J1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Kn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,p=null,x=null,T=typeof XRWebGLBinding<"u",v=new Bl,m={},S=t.getContextAttributes(),w=null,g=null,I=[],E=[],d=new Pe,b=null,B=null,R=new fn;R.viewport=new St;let G=new fn;G.viewport=new St;let ae=[R,G],J=new ua,se=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let F=I[U];return F===void 0&&(F=new Tr,I[U]=F),F.getTargetRaySpace()},this.getControllerGrip=function(U){let F=I[U];return F===void 0&&(F=new Tr,I[U]=F),F.getGripSpace()},this.getHand=function(U){let F=I[U];return F===void 0&&(F=new Tr,I[U]=F),F.getHandSpace()};function W(U){let F=E.indexOf(U.inputSource);if(F===-1)return;let ce=I[F];ce!==void 0&&(ce.update(U.inputSource,U.frame,l||o),ce.dispatchEvent({type:U.type,data:U.inputSource}))}function q(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",D);for(let U=0;U<I.length;U++){let F=E[U];F!==null&&(E[U]=null,I[U].disconnect(F))}se=null,H=null,v.reset();for(let U in m)delete m[U];if(e.setRenderTarget(w),p=null,h=null,f=null,r=null,g=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(d.width,d.height,!1),B!==null){let U=B.camera;U.fov=B.fov,U.zoom=B.zoom,U.updateProjectionMatrix(),B=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){s=U,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){c=U,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(U){l=U},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&T&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(U){if(r=U,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",q),r.addEventListener("inputsourceschange",D),S.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(d),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ge=null,N=null;S.depth&&(N=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=S.stencil?Qn:Zn,ge=S.stencil?Qi:Hn);let Y={colorFormat:t.RGBA8,depthFormat:N,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(Y),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new dn(h.textureWidth,h.textureHeight,{format:Sn,type:en,depthTexture:new fi(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ce={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new dn(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function D(U){for(let F=0;F<U.removed.length;F++){let ce=U.removed[F],ge=E.indexOf(ce);ge>=0&&(E[ge]=null,I[ge].disconnect(ce))}for(let F=0;F<U.added.length;F++){let ce=U.added[F],ge=E.indexOf(ce);if(ge===-1){for(let Y=0;Y<I.length;Y++)if(Y>=E.length){E.push(ce),ge=Y;break}else if(E[Y]===null){E[Y]=ce,ge=Y;break}if(ge===-1)break}let N=I[ge];N&&N.connect(ce)}}function O(U,F){F===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(F.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(r===null)return;let F=U.near,ce=U.far;v.texture!==null&&(v.depthNear>0&&(F=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),J.near=G.near=R.near=F,J.far=G.far=R.far=ce,(se!==J.near||H!==J.far)&&(r.updateRenderState({depthNear:J.near,depthFar:J.far}),se=J.near,H=J.far),J.layers.mask=U.layers.mask|6,R.layers.mask=J.layers.mask&-5,G.layers.mask=J.layers.mask&-3;let ge=U.parent,N=J.cameras;O(J,ge);for(let Y=0;Y<N.length;Y++)O(N[Y],ge);J.projectionMatrix.copy(R.projectionMatrix),J.projectionMatrixInverse.copy(R.projectionMatrixInverse),B===null&&U.isPerspectiveCamera&&(B={camera:U,fov:U.fov,zoom:U.zoom}),k(U,J,ge)};function k(U,F,ce){ce===null?U.matrix.copy(F.matrixWorld):(U.matrix.copy(ce.matrixWorld),U.matrix.invert(),U.matrix.multiply(F.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(F.projectionMatrix),U.projectionMatrixInverse.copy(F.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=Oo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(h===null&&p===null))return a},this.setFoveation=function(U){a=U,h!==null&&(h.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(J)},this.getCameraTexture=function(U){return m[U]};let te=null;function V(U,F){if(u=F.getViewerPose(l||o),x=F,u!==null){let ce=u.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let ge=!1;ce.length!==J.cameras.length&&(J.cameras.length=0,ge=!0);for(let ee=0;ee<ce.length;ee++){let fe=ce[ee],ve=null;if(p!==null)ve=p.getViewport(fe);else{let ie=f.getViewSubImage(h,fe);ve=ie.viewport,ee===0&&(e.setRenderTargetTextures(g,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(g))}let ne=ae[ee];ne===void 0&&(ne=new fn,ne.layers.enable(ee),ne.viewport=new St,ae[ee]=ne),ne.matrix.fromArray(fe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(fe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ve.x,ve.y,ve.width,ve.height),ee===0&&(J.matrix.copy(ne.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),ge===!0&&J.cameras.push(ne)}let N=r.enabledFeatures;if(N&&N.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){f=n.getBinding();let ee=f.getDepthInformation(ce[0]);ee&&ee.isValid&&ee.texture&&v.init(ee,r.renderState)}if(N&&N.includes("camera-access")&&T){e.state.unbindTexture(),f=n.getBinding();for(let ee=0;ee<ce.length;ee++){let fe=ce[ee].camera;if(fe){let ve=m[fe];ve||(ve=new xs,m[fe]=ve);let ne=f.getCameraImage(fe);ve.sourceTexture=ne}}}}for(let ce=0;ce<I.length;ce++){let ge=E[ce],N=I[ce];ge!==null&&N!==void 0&&N.update(ge,F,l||o)}te&&te(U,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),x=null}let re=new tf;re.setAnimationLoop(V),this.setAnimationLoop=function(U){te=U},this.dispose=function(){}}},Q1=new ut,ff=new st;ff.set(-1,0,0,0,1,0,0,0,1);function j1(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,wl(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function r(v,m,S,w,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(v,m):m.isMeshLambertMaterial?(s(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(v,m),f(v,m)):m.isMeshPhongMaterial?(s(v,m),u(v,m),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(v,m),h(v,m),m.isMeshPhysicalMaterial&&p(v,m,g)):m.isMeshMatcapMaterial?(s(v,m),x(v,m)):m.isMeshDepthMaterial?s(v,m):m.isMeshDistanceMaterial?(s(v,m),T(v,m)):m.isMeshNormalMaterial?s(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&c(v,m)):m.isPointsMaterial?a(v,m,S,w):m.isSpriteMaterial?l(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Wt&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Wt&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let S=e.get(m),w=S.envMap,g=S.envMapRotation;w&&(v.envMap.value=w,v.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(g)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(ff),v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function c(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function a(v,m,S,w){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*S,v.scale.value=w*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function l(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function f(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function h(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,S){v.ior.value=m.ior,m.diffuseRoughness>0&&(v.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wt&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.retroreflectivity>0&&(v.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function T(v,m){let S=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ex(i,e,t,n){let r={},s={};function o(S,w){let g=w.program;n.uniformBlockBinding(S,g,r[S.id])}function c(S,w){let g=r[S.id];g===void 0&&(x(S),g=a(S),r[S.id]=g,S.addEventListener("dispose",v));let I=w.program;n.updateUBOMapping(S,I);let E=e.render.frame;s[S.id]!==E&&(l(S),s[S.id]=E)}function a(S){let w=i.createBuffer(),g=S.__size,I=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,g,I),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function l(S){let w=r[S.id],g=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,d=g.length;E<d;E++){let b=g[E];if(Array.isArray(b))for(let B=0,R=b.length;B<R;B++)u(b[B],E,B,I);else u(b,E,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,w,g,I){if(h(S,w,g,I)===!0){let E=S.__offset,d=S.value;if(Array.isArray(d)){let b=0;for(let B=0;B<d.length;B++){let R=d[B],G=T(R,!0);f(R,S.__data,b),b+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,S.__data)}}function f(S,w,g){typeof S=="number"||typeof S=="boolean"?w[g]=S:S.isMatrix3?(w[g]=S.elements[0],w[g+1]=S.elements[1],w[g+2]=S.elements[2],w[g+3]=0,w[g+4]=S.elements[3],w[g+5]=S.elements[4],w[g+6]=S.elements[5],w[g+7]=0,w[g+8]=S.elements[6],w[g+9]=S.elements[7],w[g+10]=S.elements[8],w[g+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-g),g):S.toArray(w,g)}function h(S,w,g,I){let E=S.value,d=w+"_"+g;if(Array.isArray(E)){I[d]===void 0&&(I[d]=[]);let b=I[d],B=!1;for(let R=0;R<E.length;R++)p(E[R],b,R)===!0&&(B=!0);return B}return p(E,I,d)}function p(S,w,g){if(w[g]===void 0)return typeof S=="number"||typeof S=="boolean"?w[g]=S:ArrayBuffer.isView(S)?w[g]=S.slice():w[g]=S.clone(),!0;{let I=w[g];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return w[g]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function x(S){let w=S.uniforms,g=0,I=16;for(let d=0,b=w.length;d<b;d++){let B=Array.isArray(w[d])?w[d]:[w[d]];for(let R=0,G=B.length;R<G;R++){let ae=B[R],J=Array.isArray(ae.value)?ae.value:[ae.value],se=Array.isArray(w[d])||Array.isArray(ae.value),H=g;for(let q=0,D=J.length;q<D;q++){let O=J[q],k=T(O,se),te=g%I,V=te%k.boundary,re=te+V;g+=V,re!==0&&I-re<k.storage&&(g+=I-re),q===0&&(H=g),g+=k.storage}let W=ae.type==="int"?Int32Array:ae.type==="uint"?Uint32Array:Float32Array;ae.__data=new W((g-H)/Float32Array.BYTES_PER_ELEMENT),ae.__offset=H}}let E=g%I;return E>0&&(g+=I-E),S.__size=g,S.__cache={},this}function T(S,w){let g={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(g.boundary=4,g.storage=4):S.isVector2?(g.boundary=8,g.storage=8):S.isVector3||S.isColor?(g.boundary=16,g.storage=12):S.isVector4?(g.boundary=16,g.storage=16):S.isMatrix3?(g.boundary=16,g.storage=48):S.isMatrix4?(g.boundary=16,g.storage=64):S.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(g.boundary=16,g.storage=S.byteLength):it("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(S){let w=S.target;w.removeEventListener("dispose",v),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function m(){for(let S in r)i.deleteBuffer(r[S]);r={},s={}}return{bind:o,update:c,dispose:m}}var tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function nx(){return jn===null&&(jn=new ps(tx,16,16,Ni,Mn),jn.name="DFG_LUT",jn.minFilter=Gt,jn.magFilter=Gt,jn.wrapS=Tn,jn.wrapT=Tn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ec=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=en}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let T=p,v=new Set([va,xa,ga]),m=new Set([en,Hn,Fr,Qi,pa,ma]),S=new Uint32Array(4),w=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,E=null,d=[],b=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,G=!1,ae=null,J=null,se=null,H=null;this._outputColorSpace=Tt;let W=0,q=0,D=null,O=-1,k=null,te=new St,V=new St,re=null,U=new qe(0),F=0,ce=t.width,ge=t.height,N=1,Y=null,oe=null,ee=new St(0,0,ce,ge),fe=new St(0,0,ce,ge),ve=!1,ne=new Ei,ie=new Vo,Q=!1,K=!1,me=new ut,y=new j,C=new St,L={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Z=!1;function X(){return D===null?N:1}let A=n;function _e(P,le){return t.getContext(P,le)}let Ce,xe,pe,Ae,Ee,De,M,_,z,he,ue,Me,be,de,Se,Ne,ze,$,Te,Ie,Fe,Oe,He;try{let P={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",Be,!1),A===null){let le="webgl2";if(A=_e(le,P),A===null)throw _e(le)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(P){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),nt("WebGLRenderer: "+P.message),P}function Qe(){Ce=new dg(A),Ce.init(),Fe=new K1(A,Ce),xe=new ng(A,Ce,e,Fe),pe=new Y1(A,Ce),xe.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),J=A.createFramebuffer(),se=A.createFramebuffer(),H=A.createFramebuffer(),Ae=new gg(A),Ee=new D1,De=new Z1(A,Ce,pe,Ee,xe,Fe,Ae),M=new fg(R),_=new mp(A),Oe=new eg(A,_),z=new pg(A,_,Ae,Oe),he=new vg(A,z,_,Oe,Ae),$=new xg(A,xe,De),Se=new ig(Ee),ue=new L1(R,M,Ce,xe,Oe,Se),Me=new j1(R,Ee),be=new U1,de=new k1(Ce),ze=new j0(R,M,pe,he,x,a),Ne=new q1(R,he,xe),He=new ex(A,Ae,xe,pe),Te=new tg(A,Ce,Ae),Ie=new mg(A,Ce,Ae),Ae.programs=ue.programs,R.capabilities=xe,R.extensions=Ce,R.properties=Ee,R.renderLists=be,R.shadowMap=Ne,R.state=pe,R.info=Ae}T!==en&&(B=new yg(T,t.width,t.height,c,r,s));let Le=new Ol(R,A);this.xr=Le,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let P=Ce.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ce.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(P){P===void 0||P===N||(N=P,this.setSize(ce,ge,!1))},this.getSize=function(P){return P.set(ce,ge)},this.setSize=function(P,le,Re=!0){if(Le.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=P,ge=le,t.width=Math.floor(P*N),t.height=Math.floor(le*N),Re===!0&&(t.style.width=P+"px",t.style.height=le+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,P,le)},this.getDrawingBufferSize=function(P){return P.set(ce*N,ge*N).floor()},this.setDrawingBufferSize=function(P,le,Re){ce=P,ge=le,N=Re,t.width=Math.floor(P*Re),t.height=Math.floor(le*Re),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,P,le)},this.setEffects=function(P){if(T===en){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let le=0;le<P.length;le++)if(P[le].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(te)},this.getViewport=function(P){return P.copy(ee)},this.setViewport=function(P,le,Re,ye){P.isVector4?ee.set(P.x,P.y,P.z,P.w):ee.set(P,le,Re,ye),pe.viewport(te.copy(ee).multiplyScalar(X()).round())},this.getScissor=function(P){return P.copy(fe)},this.setScissor=function(P,le,Re,ye){P.isVector4?fe.set(P.x,P.y,P.z,P.w):fe.set(P,le,Re,ye),pe.scissor(V.copy(fe).multiplyScalar(X()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(P){pe.setScissorTest(ve=P)},this.setOpaqueSort=function(P){Y=P},this.setTransparentSort=function(P){oe=P},this.getClearColor=function(P){return P.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(P=!0,le=!0,Re=!0){let ye=0;if(P){let we=!1;if(D!==null){let Ge=D.texture.format;we=v.has(Ge)}if(we){let Ge=D.texture.type,Ze=m.has(Ge),ke=ze.getClearColor(),Xe=ze.getClearAlpha(),je=ke.r,rt=ke.g,dt=ke.b;Ze?(S[0]=je,S[1]=rt,S[2]=dt,S[3]=Xe,A.clearBufferuiv(A.COLOR,0,S)):(w[0]=je,w[1]=rt,w[2]=dt,w[3]=Xe,A.clearBufferiv(A.COLOR,0,w))}else ye|=A.COLOR_BUFFER_BIT}le&&(ye|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Re&&(ye|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ye!==0&&A.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),ae=P},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),B!==null&&B.dispose(),ze.dispose(),be.dispose(),de.dispose(),De.dispose(),Ee.dispose(),M.dispose(),he.dispose(),z.dispose(),Oe.dispose(),He.dispose(),ue.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Ql),Le.removeEventListener("sessionend",jl),Bi.stop()};function ot(P){P.preventDefault(),Ml("WebGLRenderer: Context Lost."),G=!0}function Ve(){Ml("WebGLRenderer: Context Restored."),G=!1;let P=Ae.autoReset,le=Ne.enabled,Re=Ne.autoUpdate,ye=Ne.needsUpdate,we=Ne.type;Qe(),Ae.autoReset=P,Ne.enabled=le,Ne.autoUpdate=Re,Ne.needsUpdate=ye,Ne.type=we}function Be(P){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function tt(P){let le=P.target;le.removeEventListener("dispose",tt),Pt(le)}function Pt(P){Xt(P),Ee.remove(P)}function Xt(P){let le=Ee.get(P).programs;le!==void 0&&(le.forEach(function(Re){ue.releaseProgram(Re)}),(P.isShaderMaterial||P.isNodeMaterial)&&ue.releaseShaderCache(P))}this.renderBufferDirect=function(P,le,Re,ye,we,Ge){le===null&&(le=L);let Ze=we.isMesh&&we.matrixWorld.determinantAffine()<0,ke=Wf(P,le,Re,ye,we);pe.setMaterial(ye,Ze);let Xe=Re.index,je=1;if(ye.wireframe===!0){if(Xe=z.getWireframeAttribute(Re),Xe===void 0)return;je=2}let rt=Re.drawRange,dt=Re.attributes.position,Je=rt.start*je,ft=(rt.start+rt.count)*je;Ge!==null&&(Je=Math.max(Je,Ge.start*je),ft=Math.min(ft,(Ge.start+Ge.count)*je)),Xe!==null?(Je=Math.max(Je,0),ft=Math.min(ft,Xe.count)):dt!=null&&(Je=Math.max(Je,0),ft=Math.min(ft,dt.count));let Ot=ft-Je;if(Ot<0||Ot===1/0)return;Oe.setup(we,ye,ke,Re,Xe);let Ct,At=Te;if(Xe!==null&&(Ct=_.get(Xe),At=Ie,At.setIndex(Ct)),we.isMesh)ye.wireframe===!0?(pe.setLineWidth(ye.wireframeLinewidth*X()),At.setMode(A.LINES)):At.setMode(A.TRIANGLES);else if(we.isLine){let nn=ye.linewidth;nn===void 0&&(nn=1),pe.setLineWidth(nn*X()),we.isLineSegments?At.setMode(A.LINES):we.isLineLoop?At.setMode(A.LINE_LOOP):At.setMode(A.LINE_STRIP)}else we.isPoints?At.setMode(A.POINTS):we.isSprite&&At.setMode(A.TRIANGLES);if(we.isBatchedMesh)if(Ce.get("WEBGL_multi_draw"))At.renderMultiDraw(we._multiDrawStarts,we._multiDrawCounts,we._multiDrawCount);else{let nn=we._multiDrawStarts,Ke=we._multiDrawCounts,hn=we._multiDrawCount,gt=Xe?_.get(Xe).bytesPerElement:1,Oi=Ee.get(ye).currentProgram.getUniforms();for(let rn=0;rn<hn;rn++)Oi.setValue(A,"_gl_DrawID",rn),At.render(nn[rn]/gt,Ke[rn])}else if(we.isInstancedMesh)At.renderInstances(Je,Ot,we.count);else if(Re.isInstancedBufferGeometry){let nn=Re._maxInstanceCount!==void 0?Re._maxInstanceCount:1/0,Ke=Math.min(Re.instanceCount,nn);At.renderInstances(Je,Ot,Ke)}else At.render(Je,Ot)};function $l(P,le,Re,ye){ae!==null&&P.isNodeMaterial&&ae.setObject(ye,P),Q===!0&&Se.setState(P,Re,!1),P.transparent===!0&&P.side===Yt&&P.forceSinglePass===!1?(P.side=Wt,P.needsUpdate=!0,Qr(P,le,ye),P.side=Li,P.needsUpdate=!0,Qr(P,le,ye),P.side=Yt):Qr(P,le,ye)}this.compile=function(P,le,Re=null){Re===null&&(Re=P),ae!==null&&ae.renderStart(P,le,Re),E=de.get(Re),E.init(le),b.push(E),Re.traverseVisible(function(we){we.isLight&&we.layers.test(le.layers)&&(E.pushLight(we),we.castShadow&&E.pushShadow(we))}),P!==Re&&P.traverseVisible(function(we){we.isLight&&we.layers.test(le.layers)&&(E.pushLight(we),we.castShadow&&E.pushShadow(we))}),E.setupLights(),ae!==null&&ae.updateLights(E.state.lightsArray),K=this.localClippingEnabled,Q=Se.init(this.clippingPlanes,K),Q===!0&&Se.setGlobalState(this.clippingPlanes,le),ae!==null&&Ne.render(E.state.shadowsArray,Re,le);let ye=new Set;return P.traverse(function(we){if(!(we.isMesh||we.isPoints||we.isLine||we.isSprite))return;let Ge=we.material;if(Ge)if(Array.isArray(Ge))for(let Ze=0;Ze<Ge.length;Ze++){let ke=Ge[Ze];$l(ke,Re,le,we),ye.add(ke)}else $l(Ge,Re,le,we),ye.add(Ge)}),E=b.pop(),ae!==null&&ae.renderEnd(),ye},this.compileAsync=function(P,le,Re=null){let ye=this.compile(P,le,Re);return new Promise(we=>{function Ge(){if(ye.forEach(function(Ze){let Xe=Ee.get(Ze).currentProgram;(Xe===void 0||Xe.isReady())&&ye.delete(Ze)}),ye.size===0){we(P);return}setTimeout(Ge,10)}Ce.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let dc=null;function Vf(P){dc&&dc(P)}function Ql(){Bi.stop()}function jl(){Bi.start()}let Bi=new tf;Bi.setAnimationLoop(Vf),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(P){dc=P,Le.setAnimationLoop(P),P===null?Bi.stop():Bi.start()},Le.addEventListener("sessionstart",Ql),Le.addEventListener("sessionend",jl),this.render=function(P,le){if(le!==void 0&&le.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;ae!==null&&ae.renderStart(P,le);let Re=Le.enabled===!0&&Le.isPresenting===!0,ye=B!==null&&(D===null||Re)&&B.begin(R,D);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(le),le=Le.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,le,D),E=de.get(P,b.length),E.init(le),E.state.textureUnits=De.getTextureUnits(),b.push(E),me.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),le.isArrayCamera?ie.setFromArrayCamera(le):ne.setFromProjectionMatrix(me,En,le.reversedDepth),K=this.localClippingEnabled,Q=Se.init(this.clippingPlanes,K),I=be.get(P,d.length),I.init(),d.push(I),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ze=R.xr.getDepthSensingMesh();Ze!==null&&pc(Ze,le,-1/0,R.sortObjects)}pc(P,le,0,R.sortObjects),I.finish(),ae!==null&&ae.updateLights(E.state.lightsArray),R.sortObjects===!0&&I.sort(Y,oe),Z=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,Z&&ze.addToRenderList(I,P),this.info.autoReset===!0&&this.info.reset(),Q===!0&&Se.beginShadows();let we=E.state.shadowsArray;if(Ne.render(we,P,le),Q===!0&&Se.endShadows(),(ye&&B.hasRenderPass())===!1){let Ze=I.opaque,ke=I.transmissive;if(E.setupLights(),le.isArrayCamera){let Xe=le.cameras;if(ke.length>0)for(let je=0,rt=Xe.length;je<rt;je++){let dt=Xe[je];tu(Ze,ke,P,dt)}Z&&ze.render(P);for(let je=0,rt=Xe.length;je<rt;je++){let dt=Xe[je];eu(I,P,dt,dt.viewport)}}else ke.length>0&&tu(Ze,ke,P,le),Z&&ze.render(P),eu(I,P,le)}D!==null&&q===0&&(De.updateMultisampleRenderTarget(D),De.updateRenderTargetMipmap(D)),ye&&B.end(R),P.isScene===!0&&P.onAfterRender(R,P,le),Oe.resetDefaultState(),O=-1,k=null,b.pop(),b.length>0?(E=b[b.length-1],De.setTextureUnits(E.state.textureUnits),Q===!0&&Se.setGlobalState(R.clippingPlanes,E.state.camera)):E=null,d.pop(),d.length>0?I=d[d.length-1]:I=null,ae!==null&&ae.renderEnd()};function pc(P,le,Re,ye){if(P.visible===!1)return;if(P.layers.test(le.layers)){if(P.isGroup)Re=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(le);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let Ze=le.isArrayCamera?ie:ne;if(!P.frustumCulled||P.intersectsFrustum(Ze)){ye&&C.setFromMatrixPosition(P.matrixWorld).applyMatrix4(me);let ke=he.update(P),Xe=P.material;Xe.visible&&I.push(P,ke,Xe,Re,C.z,null,le)}}else if(P.isMesh||P.isLine||P.isPoints){let Ze=le.isArrayCamera?ie:ne;if(!P.frustumCulled||P.intersectsFrustum(Ze)){let ke=he.update(P),Xe=P.material;if(ye&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),C.copy(P.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),C.copy(ke.boundingSphere.center)),C.applyMatrix4(P.matrixWorld).applyMatrix4(me)),Array.isArray(Xe)){let je=ke.groups;for(let rt=0,dt=je.length;rt<dt;rt++){let Je=je[rt],ft=Xe[Je.materialIndex];ft&&ft.visible&&I.push(P,ke,ft,Re,C.z,Je,le)}}else Xe.visible&&I.push(P,ke,Xe,Re,C.z,null,le)}}}let Ge=P.children;for(let Ze=0,ke=Ge.length;Ze<ke;Ze++)pc(Ge[Ze],le,Re,ye)}function eu(P,le,Re,ye){let{opaque:we,transmissive:Ge,transparent:Ze}=P;E.setupLightsView(Re),Q===!0&&Se.setGlobalState(R.clippingPlanes,Re),ye&&pe.viewport(te.copy(ye)),we.length>0&&Js(we,le,Re),Ge.length>0&&Js(Ge,le,Re),Ze.length>0&&Js(Ze,le,Re),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function tu(P,le,Re,ye){if((Re.isScene===!0?Re.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ye.id]===void 0){let Je=Ce.has("EXT_color_buffer_half_float")||Ce.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ye.id]=new dn(1,1,{generateMipmaps:!0,type:Je?Mn:en,minFilter:gi,samples:Math.max(4,xe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Ge=E.state.transmissionRenderTarget[ye.id],Ze=ye.viewport||te;Ge.setSize(Ze.z*R.transmissionResolutionScale,Ze.w*R.transmissionResolutionScale);let ke=R.getRenderTarget(),Xe=R.getActiveCubeFace(),je=R.getActiveMipmapLevel();R.setRenderTarget(Ge),R.getClearColor(U),F=R.getClearAlpha(),F<1&&R.setClearColor(16777215,.5),R.clear(),Z&&ze.render(Re);let rt=R.toneMapping;R.toneMapping=$n;let dt=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),E.setupLightsView(ye),Q===!0&&Se.setGlobalState(R.clippingPlanes,ye),Js(P,Re,ye),De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge),Ce.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ft=0,Ot=le.length;ft<Ot;ft++){let Ct=le[ft],{object:At,geometry:nn,material:Ke,group:hn}=Ct;if(Ke.side===Yt&&At.layers.test(ye.layers)){let gt=Ke.side;Ke.side=Wt,Ke.needsUpdate=!0,nu(At,Re,ye,nn,Ke,hn),Ke.side=gt,Ke.needsUpdate=!0,Je=!0}}Je===!0&&(De.updateMultisampleRenderTarget(Ge),De.updateRenderTargetMipmap(Ge))}R.setRenderTarget(ke,Xe,je),R.setClearColor(U,F),dt!==void 0&&(ye.viewport=dt),R.toneMapping=rt}function Js(P,le,Re){let ye=le.isScene===!0?le.overrideMaterial:null;for(let we=0,Ge=P.length;we<Ge;we++){let Ze=P[we],{object:ke,geometry:Xe,group:je}=Ze,rt=Ze.material;rt.allowOverride===!0&&ye!==null&&(rt=ye),ke.layers.test(Re.layers)&&nu(ke,le,Re,Xe,rt,je)}}function nu(P,le,Re,ye,we,Ge){ae!==null&&we.isNodeMaterial&&ae.setObject(P,we),P.onBeforeRender(R,le,Re,ye,we,Ge),P.modelViewMatrix.multiplyMatrices(Re.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),we.onBeforeRender(R,le,Re,ye,P,Ge),we.transparent===!0&&we.side===Yt&&we.forceSinglePass===!1?(we.side=Wt,we.needsUpdate=!0,R.renderBufferDirect(Re,le,ye,we,P,Ge),we.side=Li,we.needsUpdate=!0,R.renderBufferDirect(Re,le,ye,we,P,Ge),we.side=Yt):R.renderBufferDirect(Re,le,ye,we,P,Ge),P.onAfterRender(R,le,Re,ye,we,Ge)}function iu(P){let le=0;for(let Re of P)Re.texture!==null&&le++;return le}function Qr(P,le,Re){le.isScene!==!0&&(le=L);let ye=Ee.get(P),we=E.state.lights,Ge=E.state.shadowsArray,Ze=we.state.version,ke=ue.getParameters(P,we.state,Ge,le,Re,E.state.lightProbeGridArray),Xe=ue.getProgramCacheKey(ke),je=ye.programs;ye.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?le.environment:null,ye.fog=le.fog;let rt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ye.envMap=M.get(P.envMap||ye.environment,rt),ye.envMapRotation=ye.environment!==null&&P.envMap===null?le.environmentRotation:P.envMapRotation,je===void 0&&(P.addEventListener("dispose",tt),je=new Map,ye.programs=je,ye.programVariants=new Map);let dt=je.get(Xe);if(dt!==void 0){if(ye.currentProgram===dt&&ye.lightsStateVersion===Ze)return su(P,ke),dt}else ke.uniforms=ue.getUniforms(P),ae!==null&&P.isNodeMaterial&&ae.build(P,Re,ke),P.onBeforeCompile(ke,R),dt=ue.acquireProgram(ke,Xe),je.set(Xe,dt),ye.uniforms=ke.uniforms;let Je=ye.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Je.clippingPlanes=Se.uniform),su(P,ke),ye.needsLights=qf(P),ye.lightsStateVersion=Ze,ye.needsLights&&(Je.ambientLightColor.value=we.state.ambient,Je.sunLights.value=we.state.sun,Je.sunLightShadows.value=we.state.sunShadow,Je.directionalLights.value=we.state.directional,Je.directionalLightShadows.value=we.state.directionalShadow,Je.spotLights.value=we.state.spot,Je.spotLightShadows.value=we.state.spotShadow,Je.rectAreaLights.value=we.state.rectArea,Je.ltc_1.value=we.state.rectAreaLTC1,Je.ltc_2.value=we.state.rectAreaLTC2,Je.pointLights.value=we.state.point,Je.pointLightShadows.value=we.state.pointShadow,Je.hemisphereLights.value=we.state.hemi,Je.sunShadowMatrix.value=we.state.sunShadowMatrix,Je.sunShadowCascade.value=we.state.sunShadowCascade,Je.directionalShadowMatrix.value=we.state.directionalShadowMatrix,Je.spotLightMatrix.value=we.state.spotLightMatrix,Je.spotLightMap.value=we.state.spotLightMap,Je.pointShadowMatrix.value=we.state.pointShadowMatrix),ye.numLightProbeGrids=iu(E.state.lightProbeGridArray),ye.currentProgram=dt,ye.uniformsList=null,dt}function Hf(P,le,Re,ye,we){let Ge=Ee.get(P),Ze=Ge.currentProgram.id+","+ye+","+we,ke=Ge.programVariants.get(Ze);return ke===void 0?(ke=Qr(P,le,Re),Ge.programVariants.set(Ze,ke)):(Ge.currentProgram=ke,Ge.uniformsList=null,Ge.outputColorSpace=ye,Ge.toneMapping=we),ke}function ru(P){if(P.uniformsList===null){let le=P.currentProgram.getUniforms();P.uniformsList=zr.seqWithValue(le.seq,P.uniforms)}return P.uniformsList}function su(P,le){let Re=Ee.get(P);Re.outputColorSpace=le.outputColorSpace,Re.batching=le.batching,Re.batchingColor=le.batchingColor,Re.instancing=le.instancing,Re.instancingColor=le.instancingColor,Re.instancingMorph=le.instancingMorph,Re.skinning=le.skinning,Re.morphTargets=le.morphTargets,Re.morphNormals=le.morphNormals,Re.morphColors=le.morphColors,Re.morphTargetsCount=le.morphTargetsCount,Re.numClippingPlanes=le.numClippingPlanes,Re.numIntersection=le.numClipIntersection,Re.vertexAlphas=le.vertexAlphas,Re.vertexTangents=le.vertexTangents,Re.toneMapping=le.toneMapping}function Wf(P,le,Re,ye,we){le.isScene!==!0&&(le=L),De.resetTextureUnits();let Ge=le.fog,Ze=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial?le.environment:null,ke=D===null?R.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:pt.workingColorSpace,Xe=ye.isMeshStandardMaterial||ye.isMeshLambertMaterial&&!ye.envMap||ye.isMeshPhongMaterial&&!ye.envMap,je=M.get(ye.envMap||Ze,Xe),rt=ye.vertexColors===!0&&!!Re.attributes.color&&Re.attributes.color.itemSize===4,dt=!!Re.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Je=!!Re.morphAttributes.position,ft=!!Re.morphAttributes.normal,Ot=!!Re.morphAttributes.color,Ct=$n;ye.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=R.toneMapping);let At=Re.morphAttributes.position||Re.morphAttributes.normal||Re.morphAttributes.color,nn=At!==void 0?At.length:0,Ke=Ee.get(ye),hn=E.state.lights;if(Q===!0&&(K===!0||P!==k)){let It=P===k&&ye.id===O;Se.setState(ye,P,It)}let gt=!1,Oi=!1;ye.version===Ke.__version?Ke.needsLights&&Ke.lightsStateVersion!==hn.state.version||we.isBatchedMesh&&Ke.batching===!1||!we.isBatchedMesh&&Ke.batching===!0||we.isBatchedMesh&&Ke.batchingColor===!0&&we._colorsTexture===null||we.isBatchedMesh&&Ke.batchingColor===!1&&we._colorsTexture!==null||we.isInstancedMesh&&Ke.instancing===!1||!we.isInstancedMesh&&Ke.instancing===!0||we.isSkinnedMesh&&Ke.skinning===!1||!we.isSkinnedMesh&&Ke.skinning===!0||we.isInstancedMesh&&Ke.instancingColor===!0&&we.instanceColor===null||we.isInstancedMesh&&Ke.instancingColor===!1&&we.instanceColor!==null||we.isInstancedMesh&&Ke.instancingMorph===!0&&we.morphTexture===null||we.isInstancedMesh&&Ke.instancingMorph===!1&&we.morphTexture!==null||Ke.envMap!==je||ye.fog===!0&&Ke.fog!==Ge||Ke.numClippingPlanes!==void 0&&(Ke.numClippingPlanes!==Se.numPlanes||Ke.numIntersection!==Se.numIntersection)||Ke.vertexAlphas!==rt||Ke.vertexTangents!==dt||Ke.morphTargets!==Je||Ke.morphNormals!==ft||Ke.morphColors!==Ot||Ke.morphTargetsCount!==nn||Ke.numLightProbeGrids!==iu(E.state.lightProbeGridArray)?gt=!0:(Ke.outputColorSpace!==ke||Ke.toneMapping!==Ct)&&(Oi=!0):(gt=!0,Ke.__version=ye.version);let rn=Ke.currentProgram;(gt===!0||Oi===!0)&&(rn=Oi===!0?Hf(ye,le,we,ke,Ct):Qr(ye,le,we),ae&&ye.isNodeMaterial&&ae.onUpdateProgram(ye,rn,Ke));let $s=!1,Mi=!1,zi=!1,mt=rn.getUniforms(),Jt=Ke.uniforms;if(pe.useProgram(rn.program)&&($s=!0,Mi=!0,zi=!0),ye.id!==O&&(O=ye.id,Mi=!0),$s||k!==P){pe.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),mt.setValue(A,"projectionMatrix",P.projectionMatrix),mt.setValue(A,"viewMatrix",P.matrixWorldInverse);let qt=mt.map.cameraPosition;qt!==void 0&&qt.setValue(A,y.setFromMatrixPosition(P.matrixWorld)),xe.logarithmicDepthBuffer&&mt.setValue(A,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&mt.setValue(A,"isOrthographic",P.isOrthographicCamera===!0),k!==P&&(k=P,Mi=!0,zi=!0)}if(Ke.needsLights&&(hn.state.sunShadowMap.length>0&&mt.setValue(A,"sunShadowMap",hn.state.sunShadowMap,De),hn.state.directionalShadowMap.length>0&&mt.setValue(A,"directionalShadowMap",hn.state.directionalShadowMap,De),hn.state.spotShadowMap.length>0&&mt.setValue(A,"spotShadowMap",hn.state.spotShadowMap,De),hn.state.pointShadowMap.length>0&&mt.setValue(A,"pointShadowMap",hn.state.pointShadowMap,De)),we.isSkinnedMesh){mt.setOptional(A,we,"bindMatrix"),mt.setOptional(A,we,"bindMatrixInverse");let It=we.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(A,"boneTexture",It.boneTexture,De))}we.isBatchedMesh&&(mt.setOptional(A,we,"batchingTexture"),mt.setValue(A,"batchingTexture",we._matricesTexture,De),mt.setOptional(A,we,"batchingIdTexture"),mt.setValue(A,"batchingIdTexture",we._indirectTexture,De),mt.setOptional(A,we,"batchingColorTexture"),we._colorsTexture!==null&&mt.setValue(A,"batchingColorTexture",we._colorsTexture,De));let Nn=Re.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&$.update(we,Re,rn),(Mi||Ke.receiveShadow!==we.receiveShadow)&&(Ke.receiveShadow=we.receiveShadow,mt.setValue(A,"receiveShadow",we.receiveShadow)),(ye.isMeshStandardMaterial||ye.isMeshLambertMaterial||ye.isMeshPhongMaterial)&&ye.envMap===null&&le.environment!==null&&(Jt.envMapIntensity.value=le.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=nx()),Mi){if(mt.setValue(A,"toneMappingExposure",R.toneMappingExposure),Ke.needsLights&&Xf(Jt,zi),Ge&&ye.fog===!0&&Me.refreshFogUniforms(Jt,Ge),Me.refreshMaterialUniforms(Jt,ye,N,ge,E.state.transmissionRenderTarget[P.id]),Ke.needsLights&&Ke.numLightProbeGrids>0){let It=g,qt=0;for(let Wn of E.state.lightProbeGridArray)Wn.texture!==null&&(It.textures[qt]=Wn.texture,It.min[qt]=Wn.boundingBox.min,It.max[qt]=Wn.boundingBox.max,It.resolution[qt]=Wn.resolution,It.intensity[qt]=Wn.intensity,qt++);for(let Wn in It)It[Wn].length=qt;Jt.probesSH.value=It.textures,Jt.probesMin.value=It.min,Jt.probesMax.value=It.max,Jt.probesResolution.value=It.resolution,Jt.probesIntensity.value=It.intensity}zr.upload(A,ru(Ke),Jt,De)}if(ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(zr.upload(A,ru(Ke),Jt,De),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&mt.setValue(A,"center",we.center),mt.setValue(A,"modelViewMatrix",we.modelViewMatrix),mt.setValue(A,"normalMatrix",we.normalMatrix),mt.setValue(A,"modelMatrix",we.matrixWorld),ye.uniformsGroups!==void 0){let It=ye.uniformsGroups;for(let qt=0,Wn=It.length;qt<Wn;qt++){let au=It[qt];He.update(au,rn),He.bind(au,rn)}}return rn}function Xf(P,le){P.ambientLightColor.needsUpdate=le,P.sunLights.needsUpdate=le,P.sunLightShadows.needsUpdate=le,P.directionalLights.needsUpdate=le,P.directionalLightShadows.needsUpdate=le,P.pointLights.needsUpdate=le,P.pointLightShadows.needsUpdate=le,P.spotLights.needsUpdate=le,P.spotLightShadows.needsUpdate=le,P.rectAreaLights.needsUpdate=le,P.hemisphereLights.needsUpdate=le}function qf(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(P,le,Re){let ye=Ee.get(P);ye.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),Ee.get(P.texture).__webglTexture=le,Ee.get(P.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:Re,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,le){let Re=Ee.get(P);Re.__webglFramebuffer=le,Re.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(P,le=0,Re=0){D=P,W=le,q=Re;let ye=null,we=!1,Ge=!1;if(P){let ke=Ee.get(P);if(ke.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(A.FRAMEBUFFER,ke.__webglFramebuffer),te.copy(P.viewport),V.copy(P.scissor),re=P.scissorTest,pe.viewport(te),pe.scissor(V),pe.setScissorTest(re),O=-1;return}else if(ke.__webglFramebuffer===void 0)De.setupRenderTarget(P);else if(ke.__hasExternalTextures)De.rebindTextures(P,Ee.get(P.texture).__webglTexture,Ee.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let rt=P.depthTexture;if(ke.__boundDepthTexture!==rt){if(rt!==null&&Ee.has(rt)&&(P.width!==rt.image.width||P.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(P)}}let Xe=P.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Ge=!0);let je=Ee.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(je[le])?ye=je[le][Re]:ye=je[le],we=!0):P.samples>0&&De.useMultisampledRTT(P)===!1?ye=Ee.get(P).__webglMultisampledFramebuffer:Array.isArray(je)?ye=je[Re]:ye=je,te.copy(P.viewport),V.copy(P.scissor),re=P.scissorTest}else te.copy(ee).multiplyScalar(N).round(),V.copy(fe).multiplyScalar(N).round(),re=ve;if(Re!==0&&(ye=J),pe.bindFramebuffer(A.FRAMEBUFFER,ye)&&pe.drawBuffers(P,ye),pe.viewport(te),pe.scissor(V),pe.setScissorTest(re),we){let ke=Ee.get(P.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+le,ke.__webglTexture,Re)}else if(Ge){let ke=le;for(let Xe=0;Xe<P.textures.length;Xe++){let je=Ee.get(P.textures[Xe]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Xe,je.__webglTexture,Re,ke)}}else if(P!==null&&Re!==0){let ke=Ee.get(P.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ke.__webglTexture,Re)}O=-1};function ou(P){let le=Ee.get(P);return(le.__readFormat!==P.format||le.__readType!==P.type)&&(le.__readFormat=P.format,le.__readType=P.type,le.__formatReadable=xe.textureFormatReadable(P.format),le.__typeReadable=xe.textureTypeReadable(P.type)),le}this.readRenderTargetPixels=function(P,le,Re,ye,we,Ge,Ze,ke=0){if(!(P&&P.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe){let je=pe.getBoundFramebuffer(A.READ_FRAMEBUFFER);pe.bindFramebuffer(A.READ_FRAMEBUFFER,Xe);try{let rt=P.textures[ke],dt=rt.format,Je=rt.type;P.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ke);let ft=ou(rt);if(ft.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=P.width-ye&&Re>=0&&Re<=P.height-we&&A.readPixels(le,Re,ye,we,Fe.convert(dt),Fe.convert(Je),Ge)}finally{pe.bindFramebuffer(A.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(P,le,Re,ye,we,Ge,Ze,ke=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ee.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ze!==void 0&&(Xe=Xe[Ze]),Array.isArray(Xe)&&(Xe=Xe[0]),Xe)if(le>=0&&le<=P.width-ye&&Re>=0&&Re<=P.height-we){let je=pe.getBoundFramebuffer(A.READ_FRAMEBUFFER);pe.bindFramebuffer(A.READ_FRAMEBUFFER,Xe);let rt=P.textures[ke],dt=rt.format,Je=rt.type;P.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+ke);let ft=ou(rt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ot),A.bufferData(A.PIXEL_PACK_BUFFER,Ge.byteLength,A.STREAM_READ),A.readPixels(le,Re,ye,we,Fe.convert(dt),Fe.convert(Je),0),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(A.READ_FRAMEBUFFER,je);let Ct=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await wh(A,Ct,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ot),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Ge),A.bindBuffer(A.PIXEL_PACK_BUFFER,null),A.deleteBuffer(Ot),A.deleteSync(Ct),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,le=null,Re=0){let ye=Math.pow(2,-Re),we=Math.floor(P.image.width*ye),Ge=Math.floor(P.image.height*ye),Ze=le!==null?le.x:0,ke=le!==null?le.y:0;De.setTexture2D(P,0),pe.activeTexture(A.TEXTURE0),A.copyTexSubImage2D(A.TEXTURE_2D,Re,0,0,Ze,ke,we,Ge),pe.unbindTexture()},this.copyTextureToTexture=function(P,le,Re=null,ye=null,we=0,Ge=0){let Ze,ke,Xe,je,rt,dt,Je,ft,Ot,Ct=P.isCompressedTexture?P.mipmaps[Ge]:P.image;if(Re!==null)Ze=Re.max.x-Re.min.x,ke=Re.max.y-Re.min.y,Xe=Re.isBox3?Re.max.z-Re.min.z:1,je=Re.min.x,rt=Re.min.y,dt=Re.isBox3?Re.min.z:0;else{let mt=Math.pow(2,-we);Ze=Math.floor(P.width*mt),ke=Math.floor(P.height*mt),P.isDataArrayTexture?Xe=Ct.depth:P.isData3DTexture?Xe=Math.floor(Ct.depth*mt):Xe=1,je=0,rt=0,dt=0}ye!==null?(Je=ye.x,ft=ye.y,Ot=ye.z):(Je=0,ft=0,Ot=0);let At=Fe.convert(le.format),nn=Fe.convert(le.type),Ke;le.isData3DTexture?(De.setTexture3D(le,0),Ke=A.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(De.setTexture2DArray(le,0),Ke=A.TEXTURE_2D_ARRAY):(De.setTexture2D(le,0),Ke=A.TEXTURE_2D),pe.activeTexture(A.TEXTURE0),pe.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,le.flipY),pe.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),pe.pixelStorei(A.UNPACK_ALIGNMENT,le.unpackAlignment);let hn=pe.getParameter(A.UNPACK_ROW_LENGTH),gt=pe.getParameter(A.UNPACK_IMAGE_HEIGHT),Oi=pe.getParameter(A.UNPACK_SKIP_PIXELS),rn=pe.getParameter(A.UNPACK_SKIP_ROWS),$s=pe.getParameter(A.UNPACK_SKIP_IMAGES);pe.pixelStorei(A.UNPACK_ROW_LENGTH,Ct.width),pe.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ct.height),pe.pixelStorei(A.UNPACK_SKIP_PIXELS,je),pe.pixelStorei(A.UNPACK_SKIP_ROWS,rt),pe.pixelStorei(A.UNPACK_SKIP_IMAGES,dt);let Mi=P.isDataArrayTexture||P.isData3DTexture,zi=le.isDataArrayTexture||le.isData3DTexture;if(P.isDepthTexture){let mt=Ee.get(P),Jt=Ee.get(le),Nn=Ee.get(mt.__renderTarget),It=Ee.get(Jt.__renderTarget);pe.bindFramebuffer(A.READ_FRAMEBUFFER,Nn.__webglFramebuffer),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let qt=0;qt<Xe;qt++)Mi&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ee.get(P).__webglTexture,we,dt+qt),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ee.get(le).__webglTexture,Ge,Ot+qt)),A.blitFramebuffer(je,rt,je+Ze,rt+ke,Je,ft,Je+Ze,ft+ke,A.DEPTH_BUFFER_BIT,A.NEAREST);pe.bindFramebuffer(A.READ_FRAMEBUFFER,null),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(we!==0||P.isRenderTargetTexture||Ee.has(P)){let mt=Ee.get(P),Jt=Ee.get(le);pe.bindFramebuffer(A.READ_FRAMEBUFFER,se),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,H);for(let Nn=0;Nn<Xe;Nn++)Mi?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,mt.__webglTexture,we,dt+Nn):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,mt.__webglTexture,we),zi?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Jt.__webglTexture,Ge,Ot+Nn):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Jt.__webglTexture,Ge),we!==0?A.blitFramebuffer(je,rt,je+Ze,rt+ke,Je,ft,Je+Ze,ft+ke,A.COLOR_BUFFER_BIT,A.NEAREST):zi?A.copyTexSubImage3D(Ke,Ge,Je,ft,Ot+Nn,je,rt,Ze,ke):A.copyTexSubImage2D(Ke,Ge,Je,ft,je,rt,Ze,ke);pe.bindFramebuffer(A.READ_FRAMEBUFFER,null),pe.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else zi?P.isDataTexture||P.isData3DTexture?A.texSubImage3D(Ke,Ge,Je,ft,Ot,Ze,ke,Xe,At,nn,Ct.data):le.isCompressedArrayTexture?A.compressedTexSubImage3D(Ke,Ge,Je,ft,Ot,Ct.width,Ct.height,Xe,At,Ct.data):A.texSubImage3D(Ke,Ge,Je,ft,Ot,Ze,ke,Xe,At,nn,Ct):P.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,Ge,Je,ft,Ze,ke,At,nn,Ct.data):P.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,Ge,Je,ft,Ct.width,Ct.height,At,Ct.data):A.texSubImage2D(A.TEXTURE_2D,Ge,Je,ft,Ze,ke,At,nn,Ct);pe.pixelStorei(A.UNPACK_ROW_LENGTH,hn),pe.pixelStorei(A.UNPACK_IMAGE_HEIGHT,gt),pe.pixelStorei(A.UNPACK_SKIP_PIXELS,Oi),pe.pixelStorei(A.UNPACK_SKIP_ROWS,rn),pe.pixelStorei(A.UNPACK_SKIP_IMAGES,$s),Ge===0&&le.generateMipmaps===!0&&le.mipmapsAutoUpdate===!0&&A.generateMipmap(Ke),pe.unbindTexture()},this.initRenderTarget=function(P){Ee.get(P).__webglFramebuffer===void 0&&De.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?De.setTextureCube(P,0):P.isData3DTexture?De.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?De.setTexture2DArray(P,0):De.setTexture2D(P,0),pe.unbindTexture()},this.resetState=function(){W=0,q=0,D=null,pe.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var zl=2560,Gl=896,Vr=32,ic=8,ix=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,rx=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${ix}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function df(i,e,t){let n=await new Promise((R,G)=>{let ae=new Image;ae.onload=()=>R(ae),ae.onerror=G,ae.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let R=0;R<r;R++){let G=R%12*r,ae=(R/12|0)*r;for(let J=0;J<r;J++)for(let se=0;se<r;se++)a[R*r*r+J*r+se]=c[((ae+J)*s.width+G+se)*4]}let l=new Ar(a,r,r,r);l.format=Br,l.type=en,l.minFilter=l.magFilter=Gt,l.wrapS=l.wrapT=l.wrapR=$t,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let R=new dn(zl,Gl,{type:Mn,minFilter:Gt,magFilter:Gt,depthBuffer:!1,generateMipmaps:!1});return R.texture.wrapS=$t,R.texture.wrapT=Tn,R},f=u(),h=u(),p=u(),x=0,T=0,v=0,m=0,S=new jt({depthTest:!1,depthWrite:!1,blending:pi,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:rx}),w=new li,g=new Zi(-1,1,1,-1,0,1),I=new Ye(new yt(2,2),S);I.frustumCulled=!1,w.add(I);let E=new jt({side:Wt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:p.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),d=new Ye(new zt(500,64,32),E);d.frustumCulled=!1,d.renderOrder=10;function b(){let R=x%Vr,G=x/Vr|0,ae=zl/Vr,J=Gl/ic,se=i.getRenderTarget(),H=i.autoClear;if(i.autoClear=!1,p.scissorTest=!0,p.scissor.set(R*ae,G*J,ae,J),p.viewport.set(0,0,zl,Gl),S.uniforms.av.value=h.texture,S.uniforms.t.value=m,S.uniforms.gr.value=T%8,S.uniforms.mel.value=T?.34:1,i.setRenderTarget(p),i.render(w,g),i.setRenderTarget(se),i.autoClear=H,++x===Vr*ic){x=0,T++;let W=f;return f=T>1?h:p,h=p,p=W,T===1&&(f=u()),m=v,E.uniforms.b.value=h.texture,E.uniforms.a.value=T>1?f.texture:h.texture,E.uniforms.f.value=0,!0}return E.uniforms.f.value=x/(Vr*ic),!1}let B=null;return{voute:d,dome:E,m:S,carreau:b,get carte(){return h.texture},get cible(){return h},get cycles(){return T},avance(R){v+=R},temps(R){v=m=R},total:Vr*ic}}var kl=4.627578119180662,sx=-1.25,Vl={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},pf=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${kl.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function mf(i,e,t,n="clapot"){let r=await new Promise((S,w)=>{let g=new Image;g.onload=()=>S(g),g.onerror=w,g.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let S=0;S<24;S++)a.set(c.getImageData(S%6*s,(S/6|0)*s,s,s).data,S*s*s*4);let l=new qi(a,s,s,24);l.format=Sn,l.type=en,l.magFilter=Gt,l.minFilter=gi,l.generateMipmaps=!0,l.wrapS=l.wrapT=$t,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],p=[];for(let S=0;S<=f;S++)for(let w=0;w<=u;w++){let g=w/u*2-1,I=S/f;h.push(Math.sign(g)*(Math.abs(g)*34+Math.pow(Math.abs(g),5)*2400),0,-.02-I*42-Math.pow(I,5)*2600)}for(let S=0;S<f;S++)for(let w=0;w<u;w++){let g=S*(u+1)+w,I=g+u+1;p.push(g,g+1,I,I,g+1,I+1)}let x=new at;x.setAttribute("position",new $e(new Float32Array(h),3)),x.setIndex(p);let T=new jt({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new j},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new qe},clair:{value:new qe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${pf}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${sx.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${pf}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(kl*kl).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),v=S=>{let w=Vl[S],g=T.uniforms;g.am.value.set(...w.a),g.prof.value.setRGB(...w.prof),g.clair.value.setRGB(...w.clair);for(let I of["ecume","voir","bord","vit"])g[I].value=w[I]};v(n);let m=new Ye(x,T);return m.frustumCulled=!1,m.renderOrder=1,{mer:m,m:T,choix:v}}function wt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new at;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(f.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),p++}if(p!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,x,u),l+=x}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=gf(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let T=0;T<o[u].length;++T)p.push(o[u][T][h]);let x=gf(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(x)}}}return a}function gf(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?pn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new $e(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){let T=u.getComponent(h,x);c.setComponent(h+f,x,T)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var ox=new Float64Array(1),Ry=new Int32Array(ox.buffer);var xf={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},Hr=-1.15,Hl=8.1,Ue=Hr-Hl,vf=-1.25,In=5.2,Wl=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),ax=i=>In+2.9*(1-Wl(-2.2,1.2,i))+.5*(1-Wl(-12,-3,i)),Ws=i=>{let e=Math.max(0,(i-vf)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function tr(i,e){let t=Math.min(1,Math.max(0,(e-vf)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-Ws(e))/n)),s=1.55+1.25*t,o=Hl*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=Wl(60,74,i);return Math.min(Hl,o)*(1-c*(.34-.26*t))}var _f=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(ct.lights_fragment_begin),xi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",_f).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},Wr=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",_f).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function yf(i,e,t={}){let n=new kt,r=M=>new Promise((_,z)=>n.load("quai/"+M+".webp?v=1",he=>{he.colorSpace=Dt,he.anisotropy=Math.min(M.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),_(he)},0,z)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new Et,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new qe},c2:{value:new qe},c3:{value:new qe}},p=M=>{let _=xf[M]||xf.rouge;h.c1.value.set(_[0]),h.c2.value.set(_[1]),h.c3.value.set(_[2])};p(t.coque||"rouge");let x=96,T=16,v=[],m=[],S=[],w=M=>{let _=v.length/3;for(let z=0;z<=x;z++){let he=z/x,ue=he<.55?.24*he/.55:.24+.76*(he-.55)/.45;for(let Me=0;Me<=T;Me++){let be=Me/T,de=-2.4+(In+2.4)*be,Se;Se=Ws(de)+(74-Ws(de))*ue,de=-2.4+(ax(Se)+2.4)*be,Se=Ws(de)+(74+.07*(de-2)-Ws(de))*ue,v.push(Se,de,Ue+M*tr(Se,de)),m.push((Se+12)/86,(de+2.5)/11.5)}}for(let z=0;z<x;z++)for(let he=0;he<T;he++){let ue=_+z*(T+1)+he,Me=ue+T+1;M>0?S.push(ue,Me,ue+1,ue+1,Me,Me+1):S.push(ue,ue+1,Me,ue+1,Me+1,Me)}};w(1),w(-1);{let M=v.length/3;for(let _=0;_<=T;_++){let z=-2.4+(In+2.4)*_/T,he=74+.07*(z-2),ue=tr(74,z);for(let Me of[1,-1])v.push(he,z,Ue+Me*ue),m.push((60+Me*ue)/86,(z+2.5)/11.5)}for(let _=0;_<T;_++){let z=M+_*2;S.push(z,z+1,z+2,z+2,z+1,z+3)}}let g=new at;g.setAttribute("position",new $e(new Float32Array(v),3)),g.setAttribute("uv",new $e(new Float32Array(m),2)),g.setIndex(S),g.computeVertexNormals();let I=new xt({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:Yt});I.onBeforeCompile=M=>{Object.assign(M.uniforms,h),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(M,f)};let E=new Ye(g,I);l.add(E);let d=[],b=[],B=new qe,R=(M,_)=>{let z=M.attributes.position.count,he=new Float32Array(z*3);B.set(_);for(let ue=0;ue<z;ue++)he.set([B.r,B.g,B.b],ue*3);return M.setAttribute("color",new $e(he,3)),M.deleteAttribute("uv"),M.index?M.toNonIndexed():M},G=(M,_,z,he,ue,Me,be,de=d)=>{let Se=new bt(_-M,he-z,Me-ue);Se.translate((M+_)/2,(z+he)/2,(ue+Me)/2),de.push(R(Se,be))},ae=new Ut,J=new j(0,1,0),se=(M,_,z,he,ue=6)=>{let Me=new j(...M),be=new j(..._).sub(Me),de=be.length(),Se=new et(z,z,de,ue,1);Se.applyQuaternion(ae.setFromUnitVectors(J,be.normalize())),Se.translate((M[0]+_[0])/2,(M[1]+_[1])/2,(M[2]+_[2])/2),d.push(R(Se,he))},H="#d9d4c6",W="#5c6266",q="#5a2c22",D="#17191b",O="#c08a1e",k=(M,_,z=H,he=1.5,ue=1.05)=>{for(let Me=0;Me<M.length-1;Me++){let[be,de]=M[Me],[Se,Ne]=M[Me+1],ze=Math.hypot(Se-be,Ne-de),$=Math.max(1,Math.round(ze/he));for(let Te=0;Te<=$;Te++){let Ie=be+(Se-be)*Te/$,Fe=de+(Ne-de)*Te/$;se([Ie,_,Fe],[Ie,_+ue,Fe],.022,z,4)}for(let Te of[.38,.72,1.05])se([be,_+Te*ue,de],[Se,_+Te*ue,Ne],Te>1?.026:.016,z,4)}};{let M=[],_=[],z=(ue,Me,be,de,Se)=>{let Ne=M.length/3;for(let ze=0;ze<=de;ze++){let $=ue+(Me-ue)*ze/de,Te=tr($,be)-.05;M.push($,be,Ue+Te,$,be,Ue-Te)}for(let ze=0;ze<de;ze++){let $=Ne+ze*2;_.push($,$+2,$+1,$+1,$+2,$+3)}};z(-11.1,-2.3,7,26),z(-2.6,74,In,44);let he=new at;he.setAttribute("position",new $e(new Float32Array(M),3)),he.setIndex(_),he.computeVertexNormals(),d.push(R(he.toNonIndexed(),q))}G(-2.4,-2.25,In,7.02,Ue-tr(-2.45,5.2)+.12,Ue+tr(-2.45,5.2)-.12,H),G(2.4,55.2,In,6.5,Ue-6.4,Ue+6.4,"#3c4246");let te=[2.9,16,29.1,42.2],V=12.19,re=2.59;for(let M of te){for(let _ of[M+.15,M+V-.15])for(let z of[1,-1])G(_-.16,_+.16,In,6.6,Ue+z*7.35-.16,Ue+z*7.35+.16,W),se([_,In,Ue+z*6.5],[_,6.5,Ue+z*7.3],.05,W,4);G(M,M+V,6.48,6.6,Ue-7.5,Ue+7.5,W)}for(let M of[15.1,28.2,41.3]){for(let _=0;_<=6;_++)G(M+.38,M+.52,In,11.6,Ue-7.5+_*2.5-.07,Ue-7.5+_*2.5+.07,W);for(let _ of[6.6,9.1,11.6])G(M+.12,M+.78,_-.08,_,Ue-7.6,Ue+7.6,W);k([[M+.45,Ue+7.6],[M+.45,Ue-7.6]],11.6,O,2.5)}k([[1.3,Hr-.12],[43.4,Hr-.12]],In,H,1.55),k([[47.2,Hr-.12],[62,Hr-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],In,H,1.55);for(let M of[1,-1]){let _=new et(.55,.55,1.2,18);_.rotateX(Math.PI/2),_.translate(-4.4,7.75,Ue+M*1.5),d.push(R(_,"#3c5a4a")),G(-5.1,-3.7,7,7.35,Ue+M*1.5-.75,Ue+M*1.5+.75,W);for(let z of[0,.55])se([-7.6+z,7,Ue+M*2.2],[-7.6+z,7.55,Ue+M*2.2],.14,D,10)}se([-6.3,7,Ue],[-6.3,15.5,Ue],.16,H,10),se([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,H),G(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,D),se([-6.3,13.5,Ue],[-2.5,7,Ue],.05,H);{let z=Ue+tr(-5.6,5.55),he=new et(.55,.6,.3,18);he.rotateX(Math.PI/2),he.rotateX(.42),he.rotateY(-.52),he.translate(-5.6,5.55,z-.02),d.push(R(he,"#2a2d30")),se([-5.6,5.55+.25,z+.16],[-5.6-.05,5.55-.9,z-.16],.13,D,8),se([-5.6-.75,5.55-.72,z-.24],[-5.6+.62,5.55-.85,z+.18],.17,D,8),se([-5.6-.75,5.55-.72,z-.24],[-5.6-.85,5.55-.05,z-.08],.1,D,6),se([-5.6+.62,5.55-.85,z+.18],[-5.6+.72,5.55-.15,z+.3],.1,D,6)}let U=56.2,F=65.4,ce=7.1;[[5.2,ce],[7.9,ce],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([M,_],z)=>{G(U+(z>1?.5:0),F-z*.25,M,M+2.7,Ue-_,Ue+_,H),G(U-.35+(z>1?.5:0),F+.7-z*.25,M+2.6,M+2.74,Ue-_-.75,Ue+_+.75,"#b9b5a8"),z<4&&k([[F+.6-z*.25,Ue+_+.7],[U-.3+(z>1?.5:0),Ue+_+.7]],M+2.74,H,1.6);for(let he=0;he<4;he++){let ue=U+1.35+(z>1?.4:0)+he*1.95;G(ue,ue+.62,M+1.15,M+1.95,Ue+_-.02,Ue+_+.035,"#0d1216",b),G(ue-.07,ue+.69,M+1.08,M+2.02,Ue+_-.02,Ue+_+.022,"#9f9b8f")}for(let he=0;he<6;he++){let ue=Ue-_+1+he*2.25;G(U+(z>1?.5:0)-.035,U+(z>1?.5:0)+.02,M+1.15,M+1.95,ue,ue+.7,"#0d1216",b)}}),G(U+.2,F-2.6,18.7,21.5,Ue-5.6,Ue+5.6,H),G(U+.1,F-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",b);for(let M=0;M<=10;M++)G(U+.05,U+.14,19.7,20.8,Ue-5.66+M*1.13-.05,Ue-5.66+M*1.13+.05,H);for(let M=0;M<=5;M++)G(U+.15+M*1.32,U+.25+M*1.32,19.7,20.8,Ue+5.6,Ue+5.69,H);G(U-.1,F-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),G(U+.3,U+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let M of[1,-1])G(U+.35,U+.42,18.7,19.8,Ue+M*5.6+(M>0?0:-3.1),Ue+M*5.6+(M>0?3.1:0),H),G(U+.35,U+2.55,18.7,19.8,Ue+M*8.66-.03,Ue+M*8.66+.03,H),se([U+1.4,16,Ue+M*6.6],[U+1.4,18.56,Ue+M*8.3],.09,H);k([[F-2.3,Ue+5.8],[U,Ue+5.8],[U,Ue-5.8]],21.66),se([U+3.2,21.6,Ue],[U+3.2,28.5,Ue],.2,H,10);for(let[M,_]of[[24.2,1.7],[26.4,1.2]])se([U+3.2,M,Ue-_],[U+3.2,M,Ue+_],.06,H),G(U+2.3,U+2.55,M+.25,M+.47,Ue-_,Ue+_,"#e9e4d8"),se([U+2.42,M,Ue],[U+2.42,M+.25,Ue],.1,W);for(let M of[1,-1])se([U+3.2,27,Ue],[U+5.2,21.6,Ue+M*1.6],.05,H);for(let[M,_,z]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])se([U+M,21.6,Ue+_],[U+M,21.6+z,Ue+_],.025,H,4);G(66.6,70.2,In,14.2,Ue-2.4,Ue+2.4,H),G(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),G(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let M of[-.8,0,.8])se([68.3,19,Ue+M],[68.5,20,Ue+M],.22,D,10);{let M=new et(.95,.95,4.4,16);M.scale(1,1,1),M.rotateZ(Math.PI/2),M.translate(61,9.4,Ue+8.55);let _=R(M,"#c4561c");G(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),d.push(_);for(let z of[59.3,62.7])se([z,7.9,Ue+7.1],[z,11.6,Ue+8.5],.11,H),se([z,11.6,Ue+8.5],[z,10.2,Ue+8.55],.03,D,4);for(let z of[-1,1]){let he=new et(.25,.95,1,16);he.rotateZ(-z*Math.PI/2),he.translate(61+z*2.7,9.4,Ue+8.55),d.push(R(he,"#c4561c"))}}{let M=[45.6,5.1,-.55],_=[35.4,.28,.55];for(let z of[0,.8]){se([M[0],M[1],M[2]+z],[_[0],_[1],_[2]+z],.07,"#a9adb0"),se([M[0],M[1]+1,M[2]+z],[_[0],_[1]+1,_[2]+z],.03,"#a9adb0");for(let he=0;he<=8;he++){let ue=he/8,Me=M[0]+(_[0]-M[0])*ue,be=M[1]+(_[1]-M[1])*ue,de=M[2]+(_[2]-M[2])*ue+z;se([Me,be,de],[Me,be+1,de],.022,"#a9adb0",4)}}for(let z=0;z<30;z++){let he=(z+.5)/30,ue=M[0]+(_[0]-M[0])*he,Me=M[1]+(_[1]-M[1])*he,be=M[2]+(_[2]-M[2])*he;G(ue-.13,ue+.13,Me-.02,Me+.02,be,be+.8,"#777c80")}G(45.3,47.2,5.1,5.2,Hr-.3,.3,W)}for(let M=-15;M<70;M+=8.5)if(M>-4){let _=new et(.5,.5,2.1,16);_.rotateZ(Math.PI/2),_.translate(M,-.55,-.58),d.push(R(_,"#131313"))}let N=[-16.5,-5.5,12.5,27.5];for(let M of N){let _=new Vn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(z=>new Pe(...z)),40);_.translate(M,0,.78),d.push(R(_,"#4a4f52"));{let z=new et(.308,.3,.05,40);z.translate(M,.7,.78),d.push(R(z,"#c9921f"))}G(M-.42,M+.42,0,.035,.36,1.2,"#33302c")}let Y=new xt({vertexColors:!0,roughness:.62,side:Yt});Y.onBeforeCompile=M=>{M.uniforms.cq={value:s},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(M,f)};let oe=new Ye(wt(d),Y);l.add(oe);let ee=new xt({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});ee.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let fe=new Ye(wt(b),ee);l.add(fe);let ve=.036,ne=[],ie=(M,_,z,he,ue=1)=>{let be=.2+ve,de=M[0]-_,Se=M[2]-.78,Ne=Math.hypot(de,Se),ze=Math.atan2(Se,de)+ue*Math.acos(be/Ne),$=[_+Math.cos(ze)*be,z,.78+Math.sin(ze)*be],Te=[];for(let Ve=0;Ve<=18;Ve++){let Be=1-Math.pow(1-Ve/18,1.6);Te.push(new j(M[0]+($[0]-M[0])*Be,M[1]+($[1]-M[1])*Be-he*4*Be*(1-Be),M[2]+($[2]-M[2])*Be))}let Ie=46,Fe=2.85;for(let Ve=1;Ve<=Ie;Ve++){let Be=Ve/Ie,tt=ze+ue*Be*Fe*6.2832,Pt=z-Be*Fe*ve*2.02;Te.push(new j(_+Math.cos(tt)*be,Pt,.78+Math.sin(tt)*be))}let Oe=ze+ue*Fe*6.2832,He=z-Fe*ve*2.02;for(let[Ve,Be,tt]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new j(_+Math.cos(Oe+ue*Ve)*(be+tt),Math.max(ve+.02,He+Be),.78+Math.sin(Oe+ue*Ve)*(be+tt)));let Qe=new di(new Pn(Te,!1,"centripetal"),230,ve,8),Le=Qe.attributes.uv,ot=new Float32Array(Le.count*3);for(let Ve=0;Ve<Le.count;Ve++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(Ve)*12.566));ot.set([.5*Be,.4*Be,.25*Be],Ve*3)}Qe.setAttribute("color",new $e(ot,3)),Qe.userData.l=1,ne.push(Qe.toNonIndexed());{let Ve=Te[Te.length-1],Be=new zt(ve*1.12,10,8);Be.translate(Ve.x,Ve.y,Ve.z);let tt=Be.attributes.uv;for(let Xt=0;Xt<tt.count;Xt++)tt.setXY(Xt,0,0);let Pt=new Float32Array(tt.count*3);for(let Xt=0;Xt<tt.count;Xt++)Pt.set([.1,.085,.06],Xt*3);Be.setAttribute("color",new $e(Pt,3)),ne.push(Be.toNonIndexed())}},Q=M=>Ue+tr(M,7.3)+.05;ie([-9.2,7.25,Q(-9.2)],-16.5,.55,.55),ie([-8.6,7.25,Q(-8.6)],-16.5,.325,.8),ie([-3.4,7.25,Q(-3.4)],-5.5,.5,.12),ie([-2.2,7.2,Q(-2.2)],12.5,.5,.6,-1);let K=new Ye(wt(ne),(()=>{let M=new xt({vertexColors:!0,roughness:.95});return M.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),xi(_,f)},M})());l.add(K);let me=new bt(V,re,2.44),y=me.attributes.uv,C={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},L=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((M,_)=>{let[z,he,ue,Me]=C[M];for(let be=0;be<4;be++){let de=_*4+be,Se=y.getX(de),Ne=y.getY(de);y.setXY(de,(z+1+Se*(ue-2))/2048,1-(he+1+(1-Ne)*(Me-2))/1024),_<2?L[de*2]=256/2048:_>3&&(L[de*2+1]=-256/1024)}}),me.setAttribute("saut",new $e(L,2));let Z=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],X=7,A=()=>(X=X*16807%2147483647)/2147483647,_e=[],Ce=[3,4,5,5];te.forEach((M,_)=>{for(let z=0;z<6;z++){let he=Ce[_]-(A()<.3?1:0);z===0&&(he=[2,4,3,5][_]);for(let ue=0;ue<he;ue++)_e.push([M,6.6+ue*(re+.012),Ue+7.5-1.25-z*2.5])}});let xe=new xt({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});xe.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(M,f)};let pe=new Gn(me,xe,_e.length),Ae=new Float32Array(_e.length*4),Ee=new ut;return _e.forEach(([M,_,z],he)=>{let ue=A()*4|0,Me=ue===0?[1,8,0][A()*3|0]:ue===1?[2,6,7][A()*3|0]:A()*Z.length|0;B.set(Z[Me]).multiplyScalar(.8+.4*A()),Ae.set([B.r,B.g,B.b,ue],he*4),Ee.makeTranslation(M+V/2+(A()-.5)*.03,_+re/2,z+(A()-.5)*.03),pe.setMatrixAt(he,Ee)}),me.setAttribute("teinte",new hi(Ae,4)),pe.frustumCulled=!1,l.add(pe),l.traverse(M=>{M.isMesh&&(M.castShadow=M.receiveShadow=!0,M.renderOrder=-1)}),fe.castShadow=!1,{pile:M=>{let _=me.clone(),z=new Gn(_,xe,M.length),he=new Float32Array(M.length*4);return M.forEach(([ue,Me,be,de],Se)=>{let Ne=A()*4|0;B.set(Z[A()*Z.length|0]).multiplyScalar(.8+.4*A()),he.set([B.r,B.g,B.b,Ne],Se*4),Ee.makeRotationY(de||0).setPosition(ue,Me+re/2,be),z.setMatrixAt(Se,Ee)}),_.setAttribute("teinte",new hi(he,4)),z.computeBoundingSphere(),z.castShadow=z.receiveShadow=!0,z},G:l,BO:N,vitres:fe,pieces:oe,cq:s,couleur:p,n:_e.length,tri:()=>l.children.reduce((M,_)=>M+(_.geometry.index?_.geometry.index.count:_.geometry.attributes.position.count)/3*(_.count||1),0)}}async function Mf(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new Et,f=[],h=[],p=new qe,x=11,T=()=>(x=x*16807%2147483647)/2147483647,v=(F,ce)=>{let ge=F.attributes.position.count,N=new Float32Array(ge*3);p.set(ce);for(let Y=0;Y<ge;Y++)N.set([p.r,p.g,p.b],Y*3);return F.setAttribute("color",new $e(N,3)),F.deleteAttribute("uv"),F.index?F.toNonIndexed():F},m=(F,ce,ge,N,Y,oe,ee,fe=f)=>{let ve=new bt(ce-F,N-ge,oe-Y);ve.translate((F+ce)/2,(ge+N)/2,(Y+oe)/2),fe.push(v(ve,ee))},S=new Ut,w=new j(0,1,0),g=(F,ce,ge,N,Y=6,oe=ge)=>{let ee=new j(...F),fe=new j(...ce).sub(ee),ve=fe.length(),ne=new et(oe,ge,ve,Y,1);ne.applyQuaternion(S.setFromUnitVectors(w,fe.normalize())),ne.translate((F[0]+ce[0])/2,(F[1]+ce[1])/2,(F[2]+ce[2])/2),f.push(v(ne,N))},I=(F,ce,ge,N,Y,oe,ee=Math.PI)=>{let fe=document.createElement("canvas");fe.width=512,fe.height=Math.round(512*ce/F);let ve=fe.getContext("2d");ge(ve,fe.width,fe.height);let ne=new Cn(fe);ne.colorSpace=Tt,ne.anisotropy=4;let ie=new xt({map:ne,roughness:.6});ie.onBeforeCompile=K=>e(K,t);let Q=new Ye(new yt(F,ce),ie);Q.rotation.y=ee,Q.position.set(N,Y,oe),u.add(Q)},E=(F,ce,ge,N,Y,oe)=>{F.fillStyle=oe,F.font=`700 ${Y}px Oswald`,F.textAlign="center",F.textBaseline="middle",F.fillText(ce,ge,N)};try{await document.fonts.load("700 40px Oswald")}catch{}let d=[],b=(F,ce,ge)=>d.push([F,ce,ge]),B="#6f777b",R=33.6,G=[],ae=[],J=[],se=[],H=[],W=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],q=(F,ce,ge,N,Y,oe,ee,fe)=>{let ve=new j(...F),ne=new j(...ce).sub(ve).cross(new j(...ge).sub(ve)).normalize();for(let[ie,Q]of[[F,N],[ce,Y],[ge,oe]])G.push(...ie),ae.push(...Q),J.push(ee.r,ee.g,ee.b),se.push(fe),H.push(ne.x,ne.y,ne.z)},D=(F,ce,ge,N,Y,oe,ee,fe)=>{q(F,ce,ge,[0,0],[Y,0],[Y,oe],ee,fe),q(F,ge,N,[0,0],[Y,oe],[0,oe],ee,fe)},O=(F,ce,ge,N,Y,oe=0)=>{let ee=new qe(W[T()*W.length|0]).lerp(new qe("#a39c92"),.35).multiplyScalar(.4+.2*T()),fe=1+Math.floor(T()*90),ve=new qe("#a65a3c").lerp(new qe("#8a7566"),.35).multiplyScalar(.42+.25*T()),ne=F+ge,ie=ce+N,Q=oe+Y;D([ne,oe,ce],[F,oe,ce],[F,Q,ce],[ne,Q,ce],ge,Y,ee,fe),D([F,oe,ce],[F,oe,ie],[F,Q,ie],[F,Q,ce],N,Y,ee,fe),D([ne,oe,ie],[ne,oe,ce],[ne,Q,ce],[ne,Q,ie],N,Y,ee,fe);let K=.5,me=1.1+N*.1,y=ce+N/2;if(D([ne+K,Q-.1,ce-K],[F-K,Q-.1,ce-K],[F-K,Q+me,y],[ne+K,Q+me,y],ge,1,ve,-fe),D([F-K,Q-.1,ie+K],[ne+K,Q-.1,ie+K],[ne+K,Q+me,y],[F-K,Q+me,y],ge,1,ve,-fe),q([F,Q,ce],[F,Q,ie],[F,Q+me,y],[0,0],[0,0],[0,0],ee,-.5),q([ne,Q,ie],[ne,Q,ce],[ne,Q+me,y],[0,0],[0,0],[0,0],ee,-.5),T()<.7){let C=new qe("#b98d6e"),L=F+ge*(.2+.6*T());D([L+1.1,Q,y-.3],[L,Q,y-.3],[L,Q+me+1.1,y-.3],[L+1.1,Q+me+1.1,y-.3],1,1,C,-.5)}};for(let[F,ce,ge,N]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let Y=-F*1.55;for(;Y<F*1.55;){let oe=(8+T()*9)*N;T()>.06&&O(Y,F+T()*3,oe-.05,12,ge*(.72+.5*T()),ce),Y+=oe}}let k=new at;for(let[F,ce,ge]of[["position",G,3],["uv",ae,2],["color",J,3],["graine",se,1],["normal",H,3]])k.setAttribute(F,new $e(new Float32Array(ce),ge));let te=new xt({vertexColors:!0,roughness:.9});te.onBeforeCompile=F=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(F,t),r(F,46e3)};let V=new Ye(k,te);l||u.add(V);{let F=[],ce=[],N=K=>62*Math.exp(-Math.pow((K+70)/85,2))+36*Math.exp(-Math.pow((K-190)/120,2))+30*Math.exp(-Math.pow((K+330)/130,2))+5*Math.sin(K*.045)+2.6*Math.sin(K*.13+1)+14;for(let K=0;K<=120;K++){let me=-520+1040*K/120;F.push(me,-2,232,me,N(me)*.55,262,me,N(me),310)}for(let K=0;K<120;K++)for(let me=0;me<2;me++){let y=K*3+me;ce.push(y,y+1,y+3,y+3,y+1,y+4)}let Y=new at;Y.setAttribute("position",new $e(new Float32Array(F),3)),Y.setIndex(ce),Y.computeVertexNormals();let oe=[];oe.push(v(Y,"#5d6147"));let ee=(K,me,y,C,L,Z,X)=>m(K,me,y,C,L,Z,X,oe),fe=-70,ve=78;ee(fe-16,fe+16,ve-8,ve+1,300,318,"#7d7263"),ee(fe-5,fe+12,ve,ve+11,303,313,"#8f8474"),ee(fe-11,fe-5,ve,ve+27,304,312,"#948977");let ne=new et(.6,3.1,5,10);ne.translate(fe-8,ve+29.5,308),oe.push(v(ne,"#c9b48c")),ee(fe-8.7,fe-7.3,ve+32,ve+38,307.3,308.7,"#d9a441");let ie=new kn(5.2,2);ie.scale(1,1.1,1),ie.translate(fe+7,ve+11,308),oe.push(v(ie,"#a9a79c"));let Q=new xt({vertexColors:!0,roughness:1,side:Yt});Q.onBeforeCompile=K=>{e(K,t),r(K,12e4)},u.add(new Ye(wt(oe),Q))}if(i==="a"){if(!c){let ce=new yt(420,32);ce.rotateX(-Math.PI/2),ce.translate(0,.012,50.2);let ge=new xt({map:s,roughness:.9});ge.onBeforeCompile=ee=>{ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(ee,t),r(ee,6e4)};let N=new Ye(ce,ge);if(u.add(N),m(-210,210,0,.14,38.8,39.05,"#8d8479"),m(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let ee=[-11.2,-3.6];for(let[ne,ie]of[[-80,ee[0]-.3],[ee[1]+.3,80]]){m(ne,ie,0,.42,R-.14,R+.14,"#67625a");let Q=Math.round((ie-ne)/2.6);for(let Z=0;Z<=Q;Z++){let X=ne+(ie-ne)*Z/Q;g([X,.3,R],[X,2.9,R],.036,B,8),g([X,2.9,R],[X,3.25,R+.3],.024,B,5)}for(let Z of[.5,1.7,2.86])g([ne,Z,R],[ie,Z,R],.018,B,5);for(let Z of[.25,.6,.95])g([ne,2.9+.35*Z,R+.3*Z],[ie,2.9+.35*Z,R+.3*Z],.008,"#8d9397",4);let K=ie-ne,me=new yt(K,2.4),y=me.attributes.uv;for(let Z=0;Z<y.count;Z++)y.setXY(Z,y.getX(Z)*K,y.getY(Z)*2.4);me.translate(0,1.68,0),me.translate((ne+ie)/2,0,R);let C=new xt({color:"#8f989c",roughness:.5,transparent:!0,side:Yt,depthWrite:!1});C.onBeforeCompile=Z=>{Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(Z,t)};let L=new Ye(me,C);L.renderOrder=20,u.add(L)}for(let ne of ee)m(ne-.3,ne+.3,0,3.1,R-.3,R+.3,"#6f675c"),m(ne-.37,ne+.37,3.1,3.24,R-.37,R+.37,"#7d7467");let fe=ee[0]+.35,ve=ee[1]-.35;for(let ne of[.18,1.2,2.55])m(fe,ve,ne-.05,ne+.05,R-.04,R+.04,"#2f4d5e");for(let ne of[fe,(fe+ve)/2,ve])m(ne-.05,ne+.05,.13,2.6,R-.04,R+.04,"#2f4d5e");for(let ne=fe+.16;ne<ve;ne+=.16)g([ne,.2,R],[ne,2.55,R],.014,"#37596c",5);I(1.5,.9,(ne,ie,Q)=>{ne.fillStyle="#e7e2d4",ne.fillRect(0,0,ie,Q),ne.fillStyle="#8a2a1e",ne.fillRect(0,0,ie,Q*.34),E(ne,"QUAI 3",ie/2,Q*.18,80,"#f2ecdd"),E(ne,"ACC\xC8S R\xC9SERV\xC9",ie/2,Q*.55,64,"#23282c"),E(ne,"AUX DOCKERS",ie/2,Q*.82,64,"#23282c")},(fe+ve)/2+1.9,1.75,R-.06)}let Y=-1.6,oe=36.2;m(Y,Y+2.8,0,.16,oe,oe+2.6,"#67625a"),m(Y+.08,Y+2.72,.16,1.05,oe+.08,oe+2.52,"#9c9686"),m(Y+.08,Y+2.72,2.25,2.55,oe+.08,oe+2.52,"#9c9686"),m(Y-.2,Y+3,2.55,2.68,oe-.25,oe+2.85,"#8a2a1e");for(let ee of[Y+.08,Y+1.36,Y+2.62])m(ee,ee+.1,1.05,2.25,oe+.08,oe+.18,"#9c9686");m(Y+.14,Y+2.66,1.05,2.25,oe+.12,oe+2.48,"#1a1d1f",h),g([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let ee=0;ee<9;ee++)g([-3.2-ee*.75,1,37],[-3.95-ee*.75,1,37],.045,ee%2?"#a52a1c":"#e9e4d8",8);g([-9.9,0,37],[-9.9,.95,37],.05,B);for(let[ee,fe]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let ve=fe<45?1:-1;g([ee,0,fe],[ee,7.2,fe],.085,"#3c4448",8,.05),g([ee,7.1,fe],[ee,7.5,fe+ve*1.5],.04,"#3c4448",6),m(ee-.14,ee+.14,7.42,7.54,fe+ve*1.35,fe+ve*2,"#3c4448"),b(ee,7.38,fe+ve*1.7)}}let F=(ce,ge,N)=>{g([ce,0,ge],[ce+.5,N*.72,ge],.2,"#4b3a2c",7,.13);for(let Y=0;Y<4;Y++){let oe=Y*1.57+T();g([ce+.5,N*.68,ge],[ce+.5+Math.cos(oe)*1.7,N*.9,ge+Math.sin(oe)*1.5],.07,"#4b3a2c",5,.04)}for(let Y=0;Y<34;Y++){let oe=.45+T()*.65,ee=new kn(oe,1),fe=ee.attributes.position,ve=ee.attributes.normal;for(let Q=0;Q<fe.count;Q++){let K=Math.round(fe.getX(Q)/oe*9),me=Math.round(fe.getY(Q)/oe*9),y=Math.round(fe.getZ(Q)/oe*9),C=.72+.5*Math.abs(Math.sin(K*1.7+me*3.1+y*2.3+Y)),L=Math.hypot(K,me,y)||1;fe.setXYZ(Q,fe.getX(Q)*C,fe.getY(Q)*C*.55,fe.getZ(Q)*C),ve.setXYZ(Q,K/L,me/L+.25,y/L)}let ne=T()*6.28,ie=Math.sqrt(T())*2.9;ee.translate(ce+.5+Math.cos(ne)*ie,N*.95+T()*.75-ie*.13,ge+Math.sin(ne)*ie),f.push(v(ee,["#2b361f","#38442a","#434c2c","#323c22"][T()*4|0]))}};a||(F(-29,58.6,9),F(-17.5,59,10.5),F(8.5,58.7,9.6),F(13.5,60,8.4),F(29,58.8,10.2),F(-44,59,9),F(44,59,9.6))}else{let F=Q=>new Promise((K,me)=>new kt().load("quai/"+Q+".webp?v=1",y=>{y.colorSpace=Dt,y.wrapS=Ht,y.anisotropy=4,K(y)},0,me)),[ce,ge]=await Promise.all([F("mur"),F("mur_r")]),N=160,Y=4.6,oe=[-11.4,-4.2],ee=[];for(let[Q,K,me]of[[-80,oe[0],0],[oe[1],80,0],[oe[0],oe[1],3.55]]){let y=new yt(K-Q,Y-me);y.rotateY(Math.PI);let C=y.attributes.uv;y.translate((Q+K)/2,(Y+me)/2,R);for(let L=0;L<C.count;L++)C.setXY(L,(-y.attributes.position.getX(L)+80)/18,y.attributes.position.getY(L)/Y);ee.push(y)}let fe=(Q,K,me,y)=>{let C=new bt(K-Q,me,.3+R-y);C.translate((Q+K)/2,me/2,(y+R+.3)/2);let L=C.attributes.uv,Z=C.attributes.position;for(let X=0;X<L.count;X++)L.setXY(X,(Z.getX(X)+Z.getZ(X)*.6+Q*2.7)/18,Math.min(.935,Z.getY(X)/Y));ee.push(C)};for(let Q=-77;Q<80;Q+=7.6){let K=Q+.6;K>oe[0]-.9&&K<oe[1]+.9||fe(K-.32,K+.32,4.6,R-.22)}for(let Q of oe)fe(Q-.32,Q+.32,4.95,R-.26);let ve=new xt({map:ce,normalMap:ge,normalScale:new Pe(1,1),roughness:.92});ve.onBeforeCompile=Q=>{Q.uniforms.gra={value:s},Q.vertexShader=Q.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),Q.fragmentShader=Q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(Q,t)};let ne=new Ye(wt(ee),ve);u.add(ne),m(-80,80,4.6,4.74,R-.12,R+.5,"#6e6658");for(let Q=0;Q<18;Q++){let K=oe[0]+.32+Q*(oe[1]-oe[0]-.64)/18,me=K+(oe[1]-oe[0]-.64)/18;m(K+.012,me-.012,.08,3.5,R+(Q%2?.1:.13),R+.2,"#2c5a63")}for(let Q of[.35,1.8,3.3])m(oe[0]+.32,oe[1]-.32,Q-.07,Q+.07,R+.03,R+.14,"#264d55");m((oe[0]+oe[1])/2-.04,(oe[0]+oe[1])/2+.04,.08,3.5,R,R+.14,"#1e3d44"),g([(oe[0]+oe[1])/2-.5,1.3,R-.02],[(oe[0]+oe[1])/2+.5,1.3,R-.02],.03,"#1b1d1f"),I(2.5,.8,(Q,K,me)=>{Q.fillStyle="#8a2a1e",Q.fillRect(0,0,K,me),E(Q,"QUAI 3",K/2,me*.53,120,"#f0e8d6")},(oe[0]+oe[1])/2,4.08,R-.03);for(let Q of[-16.5,-1.2,6.4,14,21.6]){g([Q,3.75,R],[Q,3.95,R-.55],.025,"#24282a");let K=new et(.06,.24,.2,14);K.translate(Q,3.86,R-.6),f.push(v(K,"#24404a")),b(Q,3.76,R-.6)}g([10.9,0,R-.09],[10.9,4.5,R-.09],.06,"#5d4a3a",8),g([-19,0,R-.09],[-19,4.5,R-.09],.06,"#5d4a3a",8);let ie=(Q,K,me)=>{for(let y=0;y<me;y++){let C=y*.15,L=(T()-.5)*.08;for(let Z=0;Z<6;Z++)m(Q+L+Z*.205,Q+L+Z*.205+.15,C+.12,C+.145,K,K+.8,"#8a6a45");for(let Z of[0,.36,.7])m(Q+L,Q+L+1.18,C+.02,C+.12,K+Z,K+Z+.09,"#6f5435")}};ie(2.2,32.55,7),ie(3.6,32.5,4)}let re=n.clone();re.onBeforeCompile=n.onBeforeCompile;let U=new Ye(wt(f.length?f:[v(new bt(.01,.01,.01),"#000")]),re);if(U.castShadow=U.receiveShadow=!0,u.add(U),h.length){let F=new xt({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});F.onBeforeCompile=ce=>e(ce,t),u.add(new Ye(wt(h),F))}if(d.length){let F=d.map(([ce,ge,N])=>{let Y=new kn(i==="a"?.16:.1,1);return Y.scale(1,.45,1),Y.translate(ce,ge,N),v((Y.index,Y),"#ffffff")});u.add(new Ye(wt(F),new Qt({color:new qe(6,3.6,1.5)})))}return u.children.forEach(F=>{F.material.isMeshStandardMaterial&&F!==V&&(F.receiveShadow=!0)}),V.renderOrder=2,u}var lt=33.6,Ln=[-11.2,-3.6];async function Sf({leger:i,cube:e,usure:t,grain:n}){let r=new Et,s=[],o=[],c=new qe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(D,O,k=0)=>{let te=D.attributes.position.count,V=new Float32Array(te*4);c.set(O);for(let re=0;re<te;re++)V.set([c.r,c.g,c.b,k],re*4);return D.setAttribute("peint",new $e(V,4)),D.deleteAttribute("uv"),D.index?D.toNonIndexed():D},f=(D,O,k,te,V,re,U,F=0)=>{let ce=new bt(O-D,te-k,re-V);ce.translate((D+O)/2,(k+te)/2,(V+re)/2),s.push(u(ce,U,F))},h=new Ut,p=new j(0,1,0),x=(D,O,k,te,V=6,re=0)=>{let U=new j(...D),F=new j(...O).sub(U),ce=F.length(),ge=new et(k,k,ce,V,1);ge.applyQuaternion(h.setFromUnitVectors(p,F.normalize())),ge.translate((D[0]+O[0])/2,(D[1]+O[1])/2,(D[2]+O[2])/2),s.push(u(ge,te,re))},T=D=>new Promise((O,k)=>new kt().load("quai/"+D+".webp?v=1",te=>{te.colorSpace=Dt,te.wrapS=Ht,te.anisotropy=4,O(te)},0,k)),[v,m]=await Promise.all([T("mur"),T("mur_r")]),S=(D,O,k,te,V,re,U,F=0,ce=.018)=>{let ge=O-D,N=te-k,Y=re-V,oe=[],ee=[],fe=[],ve=(me,y,C,L,Z,X,A)=>{let _e=oe.length/3;for(let[Ce,xe]of[[0,0],[1,0],[1,1],[0,1]])oe.push(me[0]+y[0]*L*Ce+C[0]*Z*xe,me[1]+y[1]*L*Ce+C[1]*Z*xe,me[2]+y[2]*L*Ce+C[2]*Z*xe),ee.push(X+L*Ce/18,A+Z*xe/4.6);fe.push(_e,_e+1,_e+2,_e,_e+2,_e+3)},ne=F*.42/4.6+5e-4,ie=ce;ve([O-ie,k,V],[-1,0,0],[0,1,0],ge-2*ie,N-ie,U,ne),ve([D+ie,k,re],[1,0,0],[0,1,0],ge-2*ie,N-ie,U+.21,ne),ve([D,k,V+ie],[0,0,1],[0,1,0],Y-2*ie,N-ie,U+.37,ne),ve([O,k,re-ie],[0,0,-1],[0,1,0],Y-2*ie,N-ie,U+.55,ne),ve([O-ie,te,V+ie],[-1,0,0],[0,0,1],ge-2*ie,Y-2*ie,U+.1,ne+.006);let Q=(me,y,C,L)=>{let Z=oe.length/3;for(let X of[me,y,C,L])oe.push(...X),ee.push(U+(X[0]+X[2])/18,ne+Math.min(.08,(X[1]-k)/4.6));fe.push(Z,Z+1,Z+2,Z,Z+2,Z+3)};Q([O-ie,te-ie,V],[D+ie,te-ie,V],[D+ie,te,V+ie],[O-ie,te,V+ie]),Q([D+ie,k,V],[D,k,V+ie],[D,te-ie,V+ie],[D+ie,te-ie,V]),Q([O,k,V+ie],[O-ie,k,V],[O-ie,te-ie,V],[O,te-ie,V+ie]),Q([D,te-ie,re-ie],[D,te-ie,V+ie],[D+ie,te,V+ie],[D+ie,te,re-ie]),Q([O,te-ie,V+ie],[O,te-ie,re-ie],[O-ie,te,re-ie],[O-ie,te,V+ie]);let K=new at;K.setAttribute("position",new $e(new Float32Array(oe),3)),K.setAttribute("uv",new $e(new Float32Array(ee),2)),K.setIndex(fe),K.computeVertexNormals(),o.push(K)},w=new xt({map:v,normalMap:m,normalScale:new Pe(1.2,1.2),side:Yt,roughness:.94});w.onBeforeCompile=D=>{D.uniforms.gra={value:n},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(D,e)};let g=[[Ln[0]-.62,Ln[0]],[Ln[1],Ln[1]+.62]];g.forEach(([D,O],k)=>{f(D+.02,O-.02,.3,3.2,lt-.292,lt+.292,"#2e2a24"),S(D-.06,O+.06,0,.34,lt-.38,lt+.38,.11+k*.3,0,.03);{let te=k?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],V=.34;te.forEach((re,U)=>{let F=()=>l()*.018;S(D+F(),O-F(),V,V+re-.004-l()*.006,lt-.31+F(),lt+.31-F(),.07+U*.173+k*.41,U%3,.012+l()*.022),V+=re})}S(D-.09,O+.09,3.14,3.27,lt-.41,lt+.41,.5+k*.2,1,.03),S(D+.03,O-.03,3.27,3.36,lt-.28,lt+.28,.8+k*.1,2,.04)});let I=[[-46,g[0][0]],[g[1][1],46]];for(let[D,O]of I){f(D,O,.02,.45,lt-.13,lt+.13,"#2e2a24");let k=Math.round((O-D)/1.5);for(let V=0;V<k;V++){let re=D+(O-D)*V/k;S(re+.003,re+(O-D)/k-.003,0,.36,lt-.15+(l()-.5)*.008,lt+.15,l()*4,l()*3|0,.014)}let te=Math.round((O-D)/1.1);for(let V=0;V<te;V++){let re=D+(O-D)*V/te;S(re+.003,re+(O-D)/te-.003,.36,.47,lt-.2+(l()-.5)*.008,lt+.2,l()*4,l()*3|0,.022)}}let E=new Ye(wt(o),w);r.add(E);let d="#59626a",b="#043650",B="#14181a",R=(D,O)=>{let k=new yt(O-D,2.42,Math.ceil((O-D)/.65),4),te=k.attributes.position,V=k.attributes.uv,re=O-D;for(let U=0;U<te.count;U++){let F=te.getX(U)+(D+O)/2,ce=te.getY(U)+1.7,ge=F*1.31%1,N=Math.sin(Math.PI*(ce-.49)/2.42)*(.035+.03*Math.sin(F*.83)+.02*Math.sin(F*2.1));V.setXY(U,F,ce+.012*Math.sin(F*1.3)),te.setXYZ(U,F,ce,lt+N)}return k.computeVertexNormals(),k},G=[];for(let[D,O]of I){let k=Math.round((O-D)/2.6),te=(O-D-.1)/k;for(let V=0;V<=k;V++){let re=D+.05+te*V,U=(l()-.5)*.02;x([re,.44,lt-.02],[re+U,2.93,lt-.02],.032,d,10),x([re+U,2.92,lt-.02],[re+U,3.28,lt-.3],.02,d,8);let F=new zt(.034,10,6);F.translate(re+U,2.935,lt-.02),s.push(u(F,d)),f(re-.07,re+.07,.47,.485,lt-.1,lt+.08,d);for(let ce of[.62,1.15,1.7,2.25,2.8])f(re-.037,re+.037,ce-.012,ce+.012,lt-.057,lt+.02,"#747d84");V%4===2&&x([re,2.5,lt],[re+1.05,.5,lt+.02],.02,d,8)}for(let V of[.56,1.7,2.86])x([D,V,lt+.012],[O,V,lt+.012],.0065,"#7c858b",5);for(let V of[.18,.58,.98]){let re=2.92+.36*V,U=lt-.02-.28*V;for(let F=0;F<k;F++){let ce=D+.05+te*F;for(let ge=0;ge<4;ge++){let N=Y=>-.2*Y*(1-Y);x([ce+te*ge/4,re+N(ge/4),U],[ce+te*(ge+1)/4,re+N((ge+1)/4),U],.0045,"#6a7076",4)}if(Math.abs(ce)<24)for(let ge=0;ge<12;ge++){let N=(ge+.5)/12,Y=ce+te*N,oe=re-.05*4*N*(1-N);x([Y-.018,oe-.022,U],[Y+.018,oe+.022,U],.0028,"#6a7076",3),x([Y+.016,oe-.018,U-.014],[Y-.016,oe+.018,U+.014],.0028,"#6a7076",3)}}}G.push(R(D+.02,O-.02))}let ae=new xt({color:"#656e75",roughness:.5,transparent:!0,side:Yt,depthWrite:!1});ae.onBeforeCompile=D=>{D.uniforms.usu={value:t},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(D,e)};let J=new Ye(wt(G),ae);J.renderOrder=20,r.add(J);{let D=Ln[0]+.06,O=Ln[1]-.06,k=lt-.02,te=.16,V=2.72;f(D-7,O,0,.022,k-.03,k+.03,"#3a3330"),f(D,O,te,te+.14,k-.05,k+.05,b,1),f(D,O,V-.08,V,k-.04,k+.04,b,1),f(D,O,1.18,1.24,k-.03,k+.03,b,1);for(let U of[D,D+(O-D)/3,D+(O-D)*2/3,O-.08])f(U,U+.08,te+.14,V-.08,k-.04,k+.04,b,1);let re=Math.round((O-D)/.125);for(let U=1;U<re;U++){let F=D+.04+(O-D-.08)*U/re;f(F-.011,F+.011,te+.14,V+.17,k-.011,k+.011,b,1);let ce=new et(.001,.0165,.08,4);ce.rotateY(Math.PI/4),ce.translate(F,V+.21,k),s.push(u(ce,b,1))}for(let U=0;U<3;U++){let F=D+(O-D)*U/3+.08,ce=D+(O-D)*(U+1)/3;x([F,te+.14,k+.035],[ce,1.18,k+.035],.014,b,6,1)}for(let U of[D+.9,O-.9]){let F=new et(.085,.085,.05,20);F.rotateX(Math.PI/2),F.translate(U,.105,k),s.push(u(F,B)),f(U-.13,U+.13,.13,.2,k-.045,k+.045,b,1)}f(O-.3,O-.06,1.02,1.4,k-.07,k+.07,"#20282c",1),x([O-.2,1.28,k-.07],[O-.2,1.28,k-.13],.011,"#8a8f92",8),x([O-.2,1.28,k-.125],[O-.33,1.28,k-.125],.011,"#8a8f92",8);for(let U of[2.45])f(Ln[1]-.02,Ln[1]+0,U-.2,U+.2,k-.1,k+.1,d);for(let[U,F]of g){let ce=(U+F)/2;x([ce,2.62,lt-.31],[ce,2.62,lt-.47],.016,B,8),f(ce-.03,ce+.03,2.54,2.7,lt-.325,lt-.305,B);let ge=new et(.03,.15,.11,18);ge.translate(ce,2.66,lt-.5),s.push(u(ge,B))}}let se=new xt({roughness:.5});se.onBeforeCompile=D=>{D.uniforms.usu={value:t},D.uniforms.gra={value:n},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(D,e)};let H=new Ye(wt(s),se);r.add(H);try{await document.fonts.load("700 40px Oswald")}catch{}let W=(D,O,k,te,V,re)=>{let U=document.createElement("canvas");U.width=640,U.height=Math.round(640*O/D);let F=U.getContext("2d"),ce=U.width,ge=U.height;re(F,ce,ge);let N=3,Y=()=>(N=N*16807%2147483647)/2147483647;for(let ve=0;ve<46;ve++){let ne=Y()*ce,ie=20+Y()*ge*.5,Q=F.createLinearGradient(0,0,0,ie);Q.addColorStop(0,`rgba(60,38,22,${.05+.14*Y()})`),Q.addColorStop(1,"rgba(60,38,22,0)"),F.save(),F.translate(ne,Y()<.6?0:Y()*ge*.6),F.fillStyle=Q,F.fillRect(0,0,1+Y()*5,ie),F.restore()}for(let[ve,ne]of[[22,22],[ce-22,22],[22,ge-22],[ce-22,ge-22]]){let ie=F.createRadialGradient(ve,ne+4,3,ve,ne+6,26);ie.addColorStop(0,"rgba(74,30,12,.95)"),ie.addColorStop(1,"rgba(74,30,12,0)"),F.fillStyle=ie,F.fillRect(ve-28,ne-22,56,60),F.fillStyle="#4a4f52",F.beginPath(),F.arc(ve,ne,8,0,7),F.fill()}for(let ve=0;ve<9;ve++){let ne=Y()<.5?Y()*14:ce-Y()*14,ie=Y()*ge;F.fillStyle="#3b2115",F.beginPath(),F.ellipse(ne,ie,3+Y()*9,2+Y()*7,Y()*3,0,7),F.fill()}let oe=new Cn(U);oe.colorSpace=Tt,oe.anisotropy=8;let ee=new xt({map:oe,color:"#8c8c8c",roughness:.8});ee.onBeforeCompile=ve=>i(ve,e);let fe=new Ye(new yt(D,O),ee);fe.rotation.y=Math.PI,fe.position.set(k,te,V),fe.receiveShadow=!0,r.add(fe)},q=(D,O,k,te,V,re,U=2)=>{D.fillStyle=re,D.font=`700 ${V}px Oswald`,D.letterSpacing=U+"px",D.textAlign="center",D.textBaseline="middle",D.fillText(O,k+U/2,te)};W(1.35,.9,(Ln[0]+Ln[1])/2,1.82,lt-.075,(D,O,k)=>{D.fillStyle="#d9d3c2",D.fillRect(0,0,O,k),D.fillStyle="#7c2018",D.fillRect(0,0,O,k*.4),D.strokeStyle="#22282c",D.lineWidth=7,D.strokeRect(9,9,O-18,k-18),q(D,"QUAI 3",O/2,k*.22,128,"#ece5d3",6),q(D,"ACC\xC8S R\xC9SERV\xC9",O/2,k*.56,70,"#22282c",3),q(D,"AUX DOCKERS",O/2,k*.79,70,"#22282c",3)}),W(.46,.46,g[1][0]+.31,1.72,lt-.322,(D,O,k)=>{D.fillStyle="#b7862a",D.fillRect(0,0,O,k),D.strokeStyle="#1c1e1f",D.lineWidth=18,D.strokeRect(20,20,O-40,k-40),q(D,"DANGER",O/2,k*.27,128,"#1c1e1f",4),q(D,"ENGINS EN",O/2,k*.55,92,"#1c1e1f",3),q(D,"MAN\u0152UVRE",O/2,k*.76,92,"#1c1e1f",3)});{let D=g.map(([O,k])=>{let te=new zt(.052,12,8);return te.translate((O+k)/2,2.575,lt-.5),te});r.add(new Ye(wt(D),new Qt({color:new qe(7,4.2,1.8)})))}{let D=new yt(92,.9);D.rotateX(-Math.PI/2),D.translate(0,.012,lt-.42);let O=new Qt({color:"#0c0906",transparent:!0,depthWrite:!1});O.onBeforeCompile=te=>{te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(lt-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Ln[0].toFixed(2)},wP.x)*step(wP.x,${Ln[1].toFixed(2)}));`)};let k=new Ye(D,O);k.renderOrder=12,r.add(k)}return E.castShadow=E.receiveShadow=H.castShadow=H.receiveShadow=J.receiveShadow=!0,r}var rc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],sc=33.75,cx=38.9,ti=39.2,Xr=55.4,oc=6.9,bf=i=>i>0?38.35:56.15,wf=1.75;async function Af({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new Et,o=[],c=[],a=new qe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(H,W,q=0)=>{let D=H.attributes.position.count,O=new Float32Array(D*4);a.set(W);for(let k=0;k<D;k++)O.set([a.r,a.g,a.b,q],k*4);return H.setAttribute("peint",new $e(O,4)),H.deleteAttribute("uv"),H.index?H.toNonIndexed():H},h=(H,W,q,D,O,k,te,V=0,re=o)=>{let U=new bt(W-H,D-q,k-O);U.translate((H+W)/2,(q+D)/2,(O+k)/2),re.push(f(U,te,V))},p=new Ut,x=new j(0,1,0),T=(H,W,q,D,O=8,k=0,te=q)=>{let V=new j(...H),re=new j(...W).sub(V),U=re.length(),F=new et(te,q,U,O,1);F.applyQuaternion(p.setFromUnitVectors(x,re.normalize())),F.translate((H[0]+W[0])/2,(H[1]+W[1])/2,(H[2]+W[2])/2),o.push(f(F,D,k))},v=await new Promise((H,W)=>new kt().load("quai/route.webp?v=1",q=>{q.colorSpace=Dt,q.wrapS=q.wrapT=Ht,q.anisotropy=4,H(q)},0,W)),m=new yt(900,110);m.rotateX(-Math.PI/2),m.translate(0,0,sc+55);let S=new xt({map:r,roughness:.9});S.onBeforeCompile=H=>{H.uniforms.rou={value:v},H.uniforms.lam={value:rc.map(([W,q])=>new Pe(W,bf(q)+q*wf))},H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${rc.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${ti.toFixed(2)},${ti.toFixed(2)}+w.y,z)*smoothstep(${Xr.toFixed(2)}+w.y,${Xr.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${ti.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((ti+Xr)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${ti.toFixed(2)})*3.2)+exp(-max(0.,${Xr.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${sc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(sc+.35).toFixed(2)})*1.9)*step(${(sc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${rc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(oc*oc).toFixed(1)}/(r2+${(oc*oc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(H,e),t(H,6e4)};let w=new Ye(m,S);s.add(w);let g="#4f4a42",I=(H,W)=>{for(let q=-90;q<90;q+=1){let D=H<45&&q>-12&&q<-3,O=D?.035:.15;if(Math.abs(q)>46&&q%2)continue;let k=Math.abs(q)>46?2:1;h(q+.004,q+k-.004,-.02,O+(u()-.5)*.008,H+(u()-.5)*.012,W,a.set(g).multiplyScalar(.8+.4*u()).getStyle())}};I(cx,ti),I(Xr,Xr+.3);let E=(H,W,q)=>{let D=new et(q,q,.012,28);D.translate(H,.004,W),o.push(f(D,"#1b1c1d"));let O=new et(q*.82,q*.82,.004,28);O.translate(H,.012,W),o.push(f(O,"#2c2e2f"));for(let k=-3;k<4;k++)h(H-q*.72,H+q*.72,.012,.018,W+k*q*.2-.012,W+k*q*.2+.012,"#1a1b1c")};E(-1.4,43.2,.36),E(12.2,50.8,.36),E(-17,45,.36);for(let H of[-2.2,15.5,-20.5]){h(H,H+.75,0,.01,ti+.02,ti+.4,"#151617");for(let W=0;W<9;W++)h(H+.04+W*.08,H+.065+W*.08,.008,.02,ti+.05,ti+.37,"#2e3031")}let d="#1d3a36",b=[],B=[];rc.forEach(([H,W])=>{let q=bf(W),D=0;T([H,D,q],[H,D+.14,q],.17,d,14,1,.15),T([H,.14,q],[H,1.1,q],.105,d,14,1,.098),T([H,1.1,q],[H,1.16,q],.115,d,14,1,.1),T([H,1.16,q],[H,6.2,q],.078,d,12,1,.05);for(let F of[2.9,6.1])T([H,F,q],[H,F+.05,q],.082,d,12,1);h(H-.055,H+.055,.42,.78,q-.108*W-.012,q-.108*W+.012,"#16302c",1);let O=new Pn([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([F,ce])=>new j(H,ce,q+W*F))),k=new di(O,18,.036,8);o.push(f(k,d,1)),T([H,6.45,q+W*.03],[H,7.24,q+W*.62],.014,d,6,1);let te=q+W*wf,V=new et(.07,.23,.2,18);V.scale(.9,1,1.35),V.translate(H,7.24,te),o.push(f(V,d,1));let re=new et(.24,.24,.03,18);re.scale(.9,1,1.35),re.translate(H,7.13,te),o.push(f(re,"#12211f",1));let U=new zt(.17,16,8);U.scale(.9,.42,1.35),U.translate(H,7.11,te),B.push(U),b.push([H,7.08,te])});{let O="#625c4d",k="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,O,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,k,1);for(let V of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let re of[35,37.3-.07])h(V,V+.07,1.06,2.3,re,re+.07,O,1);for(let V of[-1.9,.9-.07])h(V,V+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,O,1);h(-1.9,.9,2.22,2.42,35,37.3,O,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,k,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let V=0;V<14;V++)h(-1.9-.25+V*.245,-1.9-.2+V*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");T([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[V,re,U,F]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(V,re,1.06,2.22,U,F,"#ffffff",0,c);for(let V of[-1.9+.03,.9-.036])h(V,V+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let te=new zt(.07,10,6);te.scale(1.6,.5,1),te.translate((-1.9+.9)/2,2.18,(35+37.3)/2),B.push(te)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let D=0;D<16;D++)h(-2.75-.1-(D+1)*.5,-2.75-.1-D*.5,.87,.97,37.9-.2,37.9-.16,D%2?"#a39f92":"#7d160d",1);let q=-2.75-8.2;T([q,0,37.9-.18],[q,.84,37.9-.18],.03,"#2b2e30");for(let D of[1,-1])T([q,.84,37.9-.18],[q,1,37.9-.18+D*.07],.014,"#2b2e30")}for(let H=-26;H<27;H+=1.9){if(H>-13&&H<-2.2||Math.abs(H-2.5)<.8||Math.abs(H+13.5)<.8||Math.abs(H-18.5)<.8)continue;T([H,0,38.62],[H,.86,38.62],.04,"#14191b",10,1),T([H,.86,38.62],[H,.9,38.62],.052,"#14191b",10,1);let W=new zt(.05,10,6);W.translate(H,.92,38.62),o.push(f(W,"#14191b",1)),T([H,.7,38.62],[H,.745,38.62],.042,"#8f8b80",10)}let R=new xt({roughness:.5});R.onBeforeCompile=H=>{H.uniforms.usu={value:n},H.uniforms.gra={value:r},H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(H,e),t(H,6e4)};let G=new Ye(wt(o),R);s.add(G);let ae=new xt({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});ae.onBeforeCompile=H=>i(H,e);let J=new Ye(wt(c),ae);J.renderOrder=15,s.add(J);let se=H=>wt(H.map(W=>(W=W.index?W.toNonIndexed():W,W.deleteAttribute("uv"),W)));s.add(new Ye(se(B),new Qt({color:new qe(7,4.1,1.7)})));{let H=b.map(([D,O,k])=>{let te=new yt(2.6,2.6);return te.rotateY(Math.PI),te.translate(D,O,k-.25),te}),W=new Qt({color:new qe(1,.5,.18),transparent:!0,depthWrite:!1,blending:Ji,toneMapped:!1});W.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let q=new Ye(wt(H),W);q.renderOrder=16,s.add(q)}return w.receiveShadow=G.receiveShadow=G.castShadow=!0,s}var qr=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Tf({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new Et,c=(g,I)=>new Promise((E,d)=>new kt().load("quai/"+g+".webp?v=2",b=>{b.colorSpace=Tt,I&&(b.wrapS=b.wrapT=$t),b.anisotropy=I?2:1,E(b)},0,d)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new cn({map:l});u.onBeforeCompile=g=>{i(g,t),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(g,6e4)};let f=new cn({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=g=>{i(g,t),g.uniforms.tps=s,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(g,6e4)};let h=29,p=()=>(h=h*16807%2147483647)/2147483647,x=()=>p()*2-1,T=(g,I,E,d,b=1,B=.7)=>{let R=new Pn(g.map(te=>new j(...te))),G=Math.max(4,g.length*3),ae=I>.12?11:6,J=[],se=[],H=[],W=[],q=[],D=R.computeFrenetFrames(G,!1),O=R.getLength();for(let te=0;te<=G;te++){let V=te/G,re=R.getPointAt(V),U=(I+(E-I)*Math.pow(V,.8))*(1+(I>.2?.75*Math.exp(-V*16):0));for(let F=0;F<=ae;F++){let ce=F/ae*6.2832,ge=D.normals[te].clone().multiplyScalar(Math.cos(ce)).addScaledVector(D.binormals[te],Math.sin(ce)),N=I>.15?1+.05*Math.sin(ce*3+V*9)+.04*Math.sin(ce*5-V*13):1;J.push(re.x+ge.x*U*N,re.y+ge.y*U*N,re.z+ge.z*U*N),H.push(ge.x,ge.y,ge.z),se.push(F/ae*Math.max(1,Math.round(I*6)),V*O*.42),W.push(b+(B-b)*V)}}for(let te=0;te<G;te++)for(let V=0;V<ae;V++){let re=te*(ae+1)+V,U=re+ae+1;q.push(re,re+1,U,U,re+1,U+1)}let k=new at;k.setAttribute("position",new $e(new Float32Array(J),3)),k.setAttribute("normal",new $e(new Float32Array(H),3)),k.setAttribute("uv",new $e(new Float32Array(se),2)),k.setAttribute("om",new $e(new Float32Array(W),1)),k.setIndex(q),d.push(k)},v=g=>{let I=[],E=[],d=[],b=[],B=[],R=[],G=[11.2,10,12.1][g],ae=[.9,-1.3,.5][g],J=G*.64,se=[5.2,4.7,5.7][g],W=[ae*1.15*.86,J,ae*.18];T([[0,-.1,0],[ae*.1,J*.25,.05],[ae*.46,J*.55,-.08],[ae*.8,J*.82,.1],W],.3,.19,I,.75,.95);let q=[],D=[5,4,6][g];for(let F=0;F<D;F++){let ce=F/D*6.283+p()*.6,ge=se*(.38+.14*p()),N=[W[0]+Math.cos(ce)*ge,G*.865+p()*.3,W[2]+Math.sin(ce)*ge];T([[W[0]+x()*.03,J-.35,W[2]],[W[0]+Math.cos(ce)*ge*.3,J+(N[1]-J)*.42,W[2]+Math.sin(ce)*ge*.3],[W[0]+Math.cos(ce)*ge*.68,J+(N[1]-J)*.8,W[2]+Math.sin(ce)*ge*.68],N],.125,.055,I,.85,.5);for(let Y=0;Y<4;Y++){let oe=ce+(Y-1.5)*.42+x()*.15,ee=se*(.66+.24*p()),fe=[W[0]+Math.cos(oe)*ee,G*.895+x()*.16-ee/se*.25,W[2]+Math.sin(oe)*ee];T([[W[0]+Math.cos(ce)*ge*.62,J+(N[1]-J)*.74,W[2]+Math.sin(ce)*ge*.62],[(N[0]+fe[0])/2,(N[1]+fe[1])/2-.12,(N[2]+fe[2])/2],fe],.05,.018,I,.55,.35),q.push(fe)}q.push(N)}let O=[];for(let F of q)O.push([F[0],F[1]+.28,F[2],.85+p()*.35]);for(let F=0;F<30;F++){let ce=F*2.39996,ge=Math.sqrt((F+.5)/30)*se*.86;O.push([W[0]+Math.cos(ce)*ge+x()*.25,G-.25-ge/se*(ge/se)*.55+p()*.22,W[2]+Math.sin(ce)*ge+x()*.25,.8+p()*.42])}let k=new j,te=new j,V=new j,re=new j;for(let[F,ce,ge,N]of O){let Y=Math.round(17*N);for(let oe=0;oe<Y;oe++){let ee=1-1.62*(oe+.5)/Y,fe=Math.sqrt(Math.max(0,1-ee*ee)),ve=oe*2.39996+F*3;re.set(Math.cos(ve)*fe,ee,Math.sin(ve)*fe);let ne=F+re.x*N*.72,ie=ce+re.y*N*.4,Q=ge+re.z*N*.72;V.copy(re),V.x+=x()*.5,V.y+=.25+x()*.4,V.z+=x()*.5,V.normalize(),k.set(x(),x()*.5,x()).cross(V).normalize(),te.copy(V).cross(k);let K=N*(.46+.2*p()),me=p()*4|0,y=me%2*.5+.004,C=(me>>1)*.5+.004,L=E.length/3,Z=(ne-W[0])/se,X=(Q-W[2])/se,A=Math.min(1,Math.hypot(Z,X)),_e=Math.min(1,Math.max(.05,.3+.52*re.y+.25*A+(ie-G*.93)*.22));for(let[Ce,xe]of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.push(ne+(k.x*Ce+te.x*xe)*K,ie+(k.y*Ce+te.y*xe)*K,Q+(k.z*Ce+te.z*xe)*K);let pe=new j(re.x*.8+Z*.5+(k.x*Ce+te.x*xe)*.35,re.y*.75+.35+(k.y*Ce+te.y*xe)*.35,re.z*.8+X*.5+(k.z*Ce+te.z*xe)*.35).normalize();d.push(pe.x,pe.y,pe.z),b.push(y+(Ce+1)/2*.492,C+(xe+1)/2*.492),B.push(Math.min(1,Math.max(.03,_e+xe*.04)))}R.push(L,L+1,L+2,L,L+2,L+3)}}let U=new at;return U.setAttribute("position",new $e(new Float32Array(E),3)),U.setAttribute("normal",new $e(new Float32Array(d),3)),U.setAttribute("uv",new $e(new Float32Array(b),2)),U.setAttribute("om",new $e(new Float32Array(B),1)),U.setIndex(R),[wt(I),U]},m=new ut,S=new Ut,w=new j(0,1,0);for(let g=0;g<3;g++){let I=qr.filter(b=>b[2]===g),[E,d]=v(g);for(let[b,B]of[[E,u],[d,f]]){let R=new Gn(b,B,I.length);I.forEach(([G,ae,,J,se],H)=>{m.compose(new j(G,0,ae),S.setFromAxisAngle(w,se),new j(J,J,J)),R.setMatrixAt(H,m)}),R.frustumCulled=!1,R.renderOrder=B===f?3:2,o.add(R)}}{let g=[];for(let[B,R]of qr){let G=(ae,J,se,H,W)=>{let q=new bt(J-ae,W,H-se);q.translate((ae+J)/2,W/2,(se+H)/2),g.push(q)};for(let ae of[-1,1]){G(B-.85,B+.85,R+ae*.85-.05,R+ae*.85+.05,.03),G(B+ae*.85-.05,B+ae*.85+.05,R-.85,R+.85,.03);for(let J=0;J<5;J++)G(B+ae*(.38+J*.1)-.018,B+ae*(.38+J*.1)+.018,R-.8,R+.8,.022)}}let I=new xt({color:"#1c2022",roughness:.7});I.onBeforeCompile=B=>{e(B,t),n(B,6e4)},o.add(new Ye(wt(g),I));let E=qr.map(([B,R,,G])=>{let ae=new yt(11*G,7);return ae.rotateX(-Math.PI/2),ae.translate(B+.8,.016,R+1.1),ae}),d=new Qt({color:"#0a0805",transparent:!0,depthWrite:!1});d.onBeforeCompile=B=>{B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let b=new Ye(wt(E),d);b.renderOrder=11,o.add(b)}return o}var lx=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function ac(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],p=i[u*3+1]-i[l*3+1],x=i[u*3+2]-i[l*3+2],T=i[f*3]-i[l*3],v=i[f*3+1]-i[l*3+1],m=i[f*3+2]-i[l*3+2],S=p*m-x*v,w=x*T-h*m,g=h*v-p*T,I=(i[l*3]+i[u*3]+i[f*3])/3,E=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,d=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!lx.some(([R,G])=>S*(R-I)+w*(1.7-E)+g*(G-d)>0))continue;let b=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),B=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);b>n&&(B-1.7)/b<=.14||r.push([l,u,f,d])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let p=0;p<f;p++)o[h].push(u[l*f+p])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function cc(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],p=t[l+6]-t[l],x=t[l+7]-t[l+1],T=t[l+8]-t[l+2],v=f*T-h*x,m=h*p-u*T,S=u*x-f*p,w=!1;for(let[g,I]of s)for(let E of[.3,1.72])if(v*(g-t[l])+m*(E-t[l+1])+S*(I-t[l+2])>0){w=!0;break}if(w){let g=(t[l]+t[l+3]+t[l+6])/3,I=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-g,g-19.6),Math.max(0,-I,I-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],p)=>f.set(l.array.subarray(h*u,h*u+u),p*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Ef=66;async function Rf({mat:i,cube:e,brume:t,grain:n}){let r=new Et,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=N=>N[o()*N.length|0],l=new qe,u=(N,Y=$t,oe)=>new Promise((ee,fe)=>new kt().load(N,ve=>{ve.colorSpace=oe?Tt:Dt,ve.wrapS=ve.wrapT=Y,ve.anisotropy=2,ee(ve)},0,fe)),[f,h]=await Promise.all([u("tex/tuiles.jpg",$t,1),u("quai/mur.webp?v=1",Ht)]),p=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let x=document.createElement("canvas");x.width=1024,x.height=512;{let N=x.getContext("2d");N.fillStyle="#777",N.fillRect(0,0,1024,512),p.forEach(([Y,oe,ee],fe)=>{let ve=fe%2*512,ne=(fe>>1)*128;N.fillStyle=oe,N.fillRect(ve,ne,512,128),N.strokeStyle=ee,N.globalAlpha=.5,N.lineWidth=4,N.strokeRect(ve+12,ne+12,488,104),N.globalAlpha=1,N.fillStyle=ee,N.font="700 74px Oswald",N.letterSpacing="5px",N.textAlign="center",N.textBaseline="middle",N.fillText(Y,ve+258,ne+69,452);for(let ie=0;ie<26;ie++)N.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,N.fillRect(ve+o()*512,ne+o()*60,1+o()*4,30+o()*70)})}let T=new Cn(x);T.colorSpace=Tt,T.anisotropy=4;let v=[],m=[],S=[],w=[],g=[],I=[],E=(N,Y,oe,ee,fe,ve,ne,ie,Q=0)=>{let K=v.length/3;l.set(ne),[N,Y,oe,ee].forEach((me,y)=>{v.push(...me),m.push(...fe),S.push(...ve[y]),w.push(l.r,l.g,l.b),g.push(ie,Q)}),I.push(K,K+1,K+2,K,K+2,K+3)},d=(N,Y,oe=0,ee=0)=>[[oe,ee],[oe+N,ee],[oe+N,ee+Y],[oe,ee+Y]],b=(N,Y,oe,ee,fe,ve,ne,ie,Q)=>E([Y,oe,fe],[N,oe,fe],[N,ee,fe],[Y,ee,fe],[0,0,-1],Q||d(Y-N,ee-oe,-Y,oe),ve,ne,ie),B=(N,Y,oe,ee,fe,ve,ne,ie,Q=0,K)=>{b(N,Y,oe,ee,fe,ne,ie,Q,K);let me=ve-fe,y=ee-oe;E([N,oe,fe],[N,oe,ve],[N,ee,ve],[N,ee,fe],[-1,0,0],d(me,y),ne,ie,Q),E([Y,oe,ve],[Y,oe,fe],[Y,ee,fe],[Y,ee,ve],[1,0,0],d(me,y),ne,ie,Q),E([Y,ee,fe],[N,ee,fe],[N,ee,ve],[Y,ee,ve],[0,1,0],d(Y-N,me),ne,ie,Q),E([N,oe,fe],[Y,oe,fe],[Y,oe,ve],[N,oe,ve],[0,-1,0],d(Y-N,me),ne,ie,Q)},R=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],G=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],ae="#756b5a",J="#14171a",se="#4a5054",H=(N,Y,oe,ee,fe,ve,ne,ie)=>{let Q=1+(o()*997|0),K=o();b(N-oe/2,N+oe/2,Y,Y+ee,fe-.012,"#ffffff",2,Q,d(1,1));let me=.13,y=fe-.055;B(N-oe/2-me,N-oe/2,Y-.02,Y+ee+me,y,fe,ne,1),B(N+oe/2,N+oe/2+me,Y-.02,Y+ee+me,y,fe,ne,1),B(N-oe/2,N+oe/2,Y+ee,Y+ee+me,y,fe,ne,1),B(N-oe/2-me-.06,N+oe/2+me+.06,Y-.11,Y-.02,fe-.16,fe,ne,1),ie>1&&K>.5&&B(N-.14,N+.14,Y+ee+.01,Y+ee+me+.07,fe-.1,fe,ne,1);let C=o(),L=oe/2;if(C<.52)for(let Z of[-1,1]){let X=N+Z*(oe/2+.05),A=N+Z*(oe/2+.05+L),_e=o()<.25?.16:.03;E([Math.max(X,A),Y,fe-.07-(A>X?_e:0)],[Math.min(X,A),Y,fe-.07-(A>X?0:_e)],[Math.min(X,A),Y+ee,fe-.07-(A>X?0:_e)],[Math.max(X,A),Y+ee,fe-.07-(A>X?_e:0)],[Z*.1*(_e>.1?2:0),0,-1],d(L,ee),ve,3,Q),E([Math.max(X,A),Y,fe-.06],[Math.max(X,A),Y,fe-.06],[Math.max(X,A),Y+ee,fe-.06],[Math.max(X,A),Y+ee,fe-.06],[1,0,0],d(.04,ee),ve,3,Q)}else if(C<.8)for(let Z of[0,1])b(N-oe/2+Z*L+.012,N-oe/2+(Z+1)*L-.012,Y+.01,Y+ee-.01,fe-.045,ve,3,Q,d(L,ee));else for(let Z of[-1,1]){let X=N+Z*oe/2,A=L*.55,_e=L*.84,Ce=[[X,fe-.03],[X-Z*A*.35,fe-.03-_e]],xe=Ce[0][0]>Ce[1][0]?Ce:[Ce[1],Ce[0]];E([xe[0][0],Y,xe[0][1]],[xe[1][0],Y,xe[1][1]],[xe[1][0],Y+ee,xe[1][1]],[xe[0][0],Y+ee,xe[0][1]],[-Z*.9,0,-.43],d(L,ee),ve,3,Q)}},W=(N,Y,oe,ee,fe)=>{for(let ie of[0,.1,.95])B(N,Y,oe+ie,oe+ie+(ie===.95?.045:.025),ee-fe-.025,ee-fe,J,4);let ne=Math.round((Y-N)/.125);for(let ie=0;ie<=ne;ie++){let Q=N+(Y-N)*ie/ne;b(Q-.009,Q+.009,oe,oe+.95,ee-fe-.012,J,4)}for(let ie of[N,Y])for(let Q of[.1,.95])B(ie-.012,ie+.012,oe+Q,oe+Q+.03,ee-fe,ee,J,4)},q=(N,Y,oe,ee,fe,ve)=>{let ie=oe-.62;E([Y,ie,ee-1.25],[N,ie,ee-1.25],[N,oe,ee-.03],[Y,oe,ee-.03],[0,.9,-.45],d(Y-N,1.3),fe,10,ve),b(N,Y,ie-.24,ie,ee-1.25,fe,10,ve,d(Y-N,.24,0,1.3));for(let Q of[N,Y])E([Q,ie,ee-1.25],[Q,oe,ee],[Q,oe,ee],[Q,ie,ee-.02],[Q===N?-1:1,0,0],d(.1,.1),fe,10,ve)},D=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],O=0,k=[],te=(N,Y,oe)=>{let ee=N+Y,fe=Math.max(2,Math.round(Y/2.38)),ve=Y/fe,ne=R[(oe*4+2)%9],ie=G[(oe*3+1)%7],Q=o()<.35?"#8a7f6c":ae,K=Ef+(o()<.3?.12:0),me=[4.05,3.45,3.15,2.75],y=o()<.28?2:o()<.75?3:4,C=1+(o()*97|0),L=me[0],Z=me.slice(1,1+Math.min(3,y)).reduce((xe,pe)=>xe+pe,me[0])+(y>3?2.5:0)+.35;if(b(N,ee,0,Z,K,ne,0,C),E([N,0,K],[N,0,K+12],[N,Z,K+12],[N,Z,K],[-1,0,0],d(12,Z),ne,0,C),E([ee,0,K+12],[ee,0,K],[ee,Z,K],[ee,Z,K+12],[1,0,0],d(12,Z),ne,0,C),k.push([N,ee,Z]),B(N,ee,0,.55,K-.05,K,"#4c463b",1),B(N,ee,me[0]-.16,me[0],K-.1,K,Q,1),o()<.45)for(let xe of[N+.02,ee-.34])for(let pe=0;pe<(Z-.7)/.42;pe++)B(xe+(pe%2?.06:0),xe+.32-(pe%2?0:.06),.56+pe*.42,.94+pe*.42,K-.035,K,Q,1);for(let xe=1;xe<=y;xe++){let pe=xe>3?2.5:me[xe],Ae=xe===1?2.28:xe===2?1.95:xe===3?1.55:1.05,Ee=xe>3?.82:1.04,De=L+(xe===1?.42:xe===2?.72:xe===3?.66:.78),M=xe===1&&fe>=3&&o()<.42;for(let _=0;_<fe;_++){let z=N+ve*(_+.5);if(H(z,De,Ee,Ae,K,ie,Q,xe),(xe===1&&!M&&o()<.6||xe===2&&o()<.35)&&W(z-.62,z+.62,De-.02,K,.2),xe>1&&o()<.1){let he=a(["#8d8b84","#9a968c"]);B(z+.72,z+1.42,De-.15,De+.32,K-.32,K,he,4)}if(xe>1&&xe<4&&o()<.11){let he=De-.28;B(z-.95,z+.95,he,he+.012,K-.52,K-.505,"#55595c",4);for(let ue=-.85;ue<.7;){let Me=.28+o()*.4,be=.4+o()*.5;b(z+ue,z+ue+Me,he-be,he,K-.51,a(D),11,o()*50,d(Me,be)),ue+=Me+.05+o()*.12}}}if(M){B(N+ve*.28,ee-ve*.28,De-.2,De-.06,K-.78,K,Q,1);for(let _=0;_<fe;_++){let z=N+ve*(_+.5);for(let he of[-.42,.42])B(z+he-.07,z+he+.07,De-.52,De-.2,K-.52,K,Q,1)}if(W(N+ve*.3,ee-ve*.3,De-.06,K,.74),o()<.8)for(let _=N+ve*.5;_<ee-ve*.5;_+=.5+o()*1.4)B(_,_+.34,De-.06,De+.16,K-.66,K-.44,"#6a3722",1),B(_-.05,_+.39,De+.16,De+.42+o()*.22,K-.7,K-.4,"#2b3a1d",12)}L+=pe,xe<y&&o()<.6&&B(N,ee,L-.06,L+.05,K-.06,K,Q,1)}B(N,ee,Z-.38,Z-.2,K-.2,K,"#8a5a42",6),B(N,ee,Z-.2,Z,K-.4,K,"#8a5a42",6);let X=2.5,A=K-.55;E([ee+.04,Z+.02,A],[N-.04,Z+.02,A],[N-.04,Z+X,K+6],[ee+.04,Z+X,K+6],[0,.93,-.36],d(Y,6.9),"#ffffff",5,C),b(N-.04,ee+.04,Z-.02,Z+.09,A,"#7a4330",6);for(let xe of[N,ee])E(xe===N?[xe,Z,K]:[xe,Z,K+12],xe===N?[xe,Z,K+12]:[xe,Z,K],[xe,Z+X,K+6],[xe,Z+X,K+6],[xe===N?-1:1,0,0],d(3,1),ne,0,C);if(B(N,ee,Z+.03,Z+.12,A-.1,A-.01,se,4),B(N+.1,N+.2,.5,Z-.1,K-.17,K-.07,se,4),o()<.85){let xe=N+Y*(.2+.6*o()),pe=Z+X*.62,Ae=1.3+o()*.7;B(xe,xe+.95,pe,pe+Ae,K+4,K+4.6,"#7b5a48",0,C),B(xe-.06,xe+1.01,pe+Ae,pe+Ae+.1,K+3.94,K+4.66,ae,1);for(let Ee=0;Ee<3;Ee++)B(xe+.1+Ee*.28,xe+.28+Ee*.28,pe+Ae+.1,pe+Ae+.42,K+4.2,K+4.38,"#8a4a33",1)}if(o()<.7){let xe=N+Y*(.15+.7*o()),pe=Z+X*.75,Ae=2.1+o();b(xe-.02,xe+.02,pe,pe+Ae,K+5,J,4),b(xe-.62,xe+.62,pe+Ae-.1,pe+Ae-.07,K+5,J,4);for(let Ee=0;Ee<6;Ee++)b(xe-.56+Ee*.22,xe-.545+Ee*.22,pe+Ae-.3+Ee*.012,pe+Ae+.12-Ee*.012,K+5,J,4)}let _e=o()<.55&&O<p.length,Ce=me[0]-.16;if(_e){let xe=O++,pe=p[xe][1],Ae=o()<.5?0:1,Ee=N+.28,De=ee-.28;B(Ee,De,.12,Ce-.1,K-.14,K,pe,13,C);let M=Ae?Ee+.16:De-1.16;b(M,M+1,.16,2.72,K-.155,"#ffffff",9,C,d(1,1));let _=Ae?M+1.14:Ee+.16,z=Ae?De-.16:M-.14,he=Math.max(1,Math.round((z-_)/1.9));for(let be=0;be<he;be++){let de=_+(z-_)*be/he+.04,Se=_+(z-_)*(be+1)/he-.04;b(de,Se,.72,2.72,K-.155,"#ffffff",7,C+be,d(Se-de,2))}let ue=Math.min(4.2,De-Ee-.5),Me=(Ee+De)/2;b(Me-ue/2,Me+ue/2,2.86,2.86+ue*.18,K-.16,"#ffffff",8,0,(()=>{let be=xe%2*.5,de=1-((xe>>1)+1)*.25;return[[be,de],[be+.5,de],[be+.5,de+.25],[be,de+.25]]})()),o()<.72&&q(_-.1,z+.1,2.86,K-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),C)}else for(let xe=0;xe<fe;xe++){let pe=N+ve*(xe+.5),Ae=o();if(xe===0||Ae<.18)B(pe-.66,pe+.66,.1,2.95,K-.06,K,Q,1),b(pe-.52,pe+.52,.12,2.25,K-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,C),b(pe-.52,pe+.52,2.3,2.82,K-.07,"#ffffff",2,1+(o()*997|0),d(1,.5));else if(Ae<.72){let Ee=Math.min(1,ve/2-.14);B(pe-Ee-.1,pe+Ee+.1,.1,3.1,K-.05,K,Q,1),b(pe-Ee,pe+Ee,.1,2.98,K-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),d(Ee*2,2.9))}else{H(pe,1.25,.95,1.5,K,ie,Q,1);for(let Ee=0;Ee<7;Ee++)b(pe-.42+Ee*.14-.01,pe-.42+Ee*.14+.01,1.27,2.73,K-.09,J,4)}}};{let N=-63,Y=0;for(;N<63;){let oe=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;te(N,oe,Y++),N+=oe+.02}}let V=0,re=(N,Y,oe,ee,fe,ve)=>{let ne=l.set(R[(V++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),ie=1+(o()*97|0),Q=N+oe,K=ve+fe;b(N,Q,ve,K,Y,ne,20,ie,d(oe,fe)),E([N,ve,Y],[N,ve,Y+ee],[N,K,Y+ee],[N,K,Y],[-1,0,0],d(ee,fe),ne,20,ie+7),E([Q,ve,Y+ee],[Q,ve,Y],[Q,K,Y],[Q,K,Y+ee],[1,0,0],d(ee,fe),ne,20,ie+3);let me=1.2+ee*.11,y=Y+ee/2;if(o()<.8){E([Q+.2,K-.1,Y-.5],[N-.2,K-.1,Y-.5],[N-.2,K+me,y],[Q+.2,K+me,y],[0,.95,-.31],d(oe,ee*.55),"#ffffff",5,ie),b(N-.2,Q+.2,K-.3,K-.08,Y-.45,"#7a4330",6);for(let C of[N,Q])E(C===N?[C,K,Y]:[C,K,Y+ee],C===N?[C,K,Y+ee]:[C,K,Y],[C,K+me,y],[C,K+me,y],[C===N?-1:1,0,0],d(1,1),ne,0,ie)}else B(N,Q,K,K+.9,Y,Y+.25,ne,0,ie),o()<.6&&B(N+oe*.3,N+oe*.55,K,K+2.5,Y+3,Y+6,ne,0,ie);if(o()<.8){let C=N+oe*(.15+.6*o()),L=1.2+o();B(C,C+1,K+me*.5,K+me+L*.6,y-.8,y-.2,"#7b5a48",0,ie)}if(o()<.5){let C=N+oe*o();b(C-.03,C+.03,K+me*.7,K+me+2,y,J,4),b(C-.6,C+.6,K+me+1.8,K+me+1.86,y,J,4)}};for(let[N,Y,oe,ee,fe]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let ve=ee;for(;ve<fe;){let ne=7+o()*5;re(ve,N,Math.min(ne,fe-ve)-.03,12,oe*(.8+.35*o()),Y),ve+=ne}}for(let[N,Y,oe,ee]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let fe=-118;for(;fe<118;){let ve=(7+o()*8)*ee;o()>.05&&re(fe,N+o()*4,ve-.05,11,oe*(.72+.5*o()),Y),fe+=ve}}ac(v,I,[[v,3],[m,3],[S,2],[w,3],[g,2]],80);let U=new at;for(let[N,Y,oe]of[["position",v,3],["normal",m,3],["uv",S,2],["teinte",w,3],["genre",g,2]])U.setAttribute(N,new $e(new Float32Array(Y),oe));U.setIndex(I);let F=qr.map(([N,Y,oe,ee])=>{let fe=[11.2,10,12.1][oe]*ee,ve=(Ef-Y)/.9;return new St(N+ve*.4+[.9,-1.3,.5][oe]*.9*ee,fe*.915-ve*.15,[5.2,4.7,5.7][oe]*ee*.93,N+ve*.4)}),ce=new cn({map:f});ce.onBeforeCompile=N=>{Object.assign(N.uniforms,{mur:{value:h},gra:{value:n},ens:{value:T},omb:{value:F}}),N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${qr.length}];float rgF;vec3 feu;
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(N,e),N.fragmentShader=N.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(N,34e3,50)};let ge=new Ye(U,ce);return ge.renderOrder=5,r.add(ge),r.userData={tri:I.length/3},r}async function Cf({mat:i,cube:e,brume:t,grain:n}){let r=new Et,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new qe,l=-62,u=312,f=(W,q)=>Math.sin(W*.041+q*.02)*3.1+Math.sin(W*.093-q*.07+1.3)*1.9+Math.sin(W*.21+q*.16)*.9+Math.sin(W*.47-q*.39)*.45,h=(W,q)=>{let D=(W-l)/74,O=(q-u)/66,k=(W-165)/120,te=(W+300)/130,V=(q-330)/80,re=Math.max(0,(q-195)/60);return(84*Math.exp(-(D*D+O*O)*.95)+46*Math.exp(-(k*k+V*V))+52*Math.exp(-(te*te+V*V))+f(W,q)*Math.min(1,re)+12)*Math.min(1,.25+re)},p=[],x=[],T=[],v=[],m=[],S=[],w=(W,q,D,O,k)=>{O&&W.applyMatrix4(O);let te=p.length/3,V=W.attributes.position,re=W.attributes.normal,U=W.attributes.uv;a.set(D);for(let F=0;F<V.count;F++){p.push(V.getX(F),V.getY(F),V.getZ(F)),x.push(re.getX(F),re.getY(F),re.getZ(F));let ce=U?U.getX(F):0,ge=U?U.getY(F):0;T.push(...k?k(ce,ge,F):[ce,ge]),v.push(a.r,a.g,a.b),m.push(q)}if(W.index)for(let F of W.index.array)S.push(te+F);else for(let F=0;F<V.count;F++)S.push(te+F)};{let D=[],O=[];for(let te=0;te<=24;te++)for(let V=0;V<=110;V++){let re=V/110*2-1,U=l+40+Math.sign(re)*(Math.abs(re)*150+Math.pow(Math.abs(re),3)*330),F=196+Math.pow(te/24,1.1)*150;D.push(U,h(U,F),F)}for(let te=0;te<24;te++)for(let V=0;V<110;V++){let re=te*111+V,U=re+110+1;O.push(re,U,re+1,re+1,U,U+1)}let k=new at;k.setAttribute("position",new $e(new Float32Array(D),3)),k.setIndex(O),k.computeVertexNormals(),w(k,0,"#8d8674")}{let q=[],D=[],O=te=>{let V=Math.abs(te);return 142+56*Math.exp(-Math.pow((te-210)/150,2))+66*Math.exp(-Math.pow((te+330)/170,2))-62*Math.exp(-Math.pow((te+70)/130,2))+15*Math.abs(Math.sin(te*.021+.4))+9*Math.abs(Math.sin(te*.057))+3*Math.sin(te*.16)+1.6*Math.sin(te*.41)-V*.02};for(let te=0;te<=170;te++){let V=-880+1760*te/170,re=O(V);for(let U=0;U<=5;U++){let F=U/5;q.push(V+(F<1?Math.sin(V*.09+U*2.1)*9:0),re*Math.pow(F,.8)+(F>0&&F<1?Math.sin(V*.13+U*1.7)*5:0),520+F*85+Math.sin(V*.07+U)*9+Math.abs(Math.sin(V*.045+U*.5))*34*(1-F*.6))}}for(let te=0;te<170;te++)for(let V=0;V<5;V++){let re=te*6+V;D.push(re,re+1,re+6,re+6,re+1,re+7)}let k=new at;k.setAttribute("position",new $e(new Float32Array(q),3)),k.setIndex(D),k.computeVertexNormals(),w(k.toNonIndexed(),1,"#a39c8c")}let g=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],I=new ut;for(let W=0;W<620;W++){let q=205+Math.pow(o(),.8)*92,D=l+40+c()*(q*.95),O=h(D,q),k=Math.hypot((D-l)/46,(q-u)/58);if(O<16||k<.72||o()<Math.max(0,(O-38)/46))continue;let te=6+o()*6,V=5.5+o()*6,re=7+o()*3;if((O+V+2-1.7)/q<.165)continue;let U=c()*.35,F=g[o()*7|0];I.makeRotationY(U).setPosition(D,O-1.5,q);let ce=new bt(te,V+1.5,re);ce.translate(0,(V+1.5)/2,0);let ge=[re,re,te,te,te,te];w(ce,2,F,I.clone(),(Y,oe,ee)=>[Y*ge[ee>>2]/2.6,oe*(V+1.5)/3+(ee>>2===2||ee>>2===3?-9:0)]);let N=new et(.01,1,1,4,1,!0);N.rotateY(Math.PI/4),N.scale(te*.76,1.8,re*.76),N.translate(0,V+2.3,0),w(N.toNonIndexed(),3,"#7a4634",I.clone())}for(let W=0;W<520;W++){let q=o()*6.283,D=Math.sqrt(o()),O=l+Math.cos(q)*D*96,k=u-18+Math.sin(q)*D*72,te=h(O,k);if(k<206||Math.hypot((O-l)/30,(k-u)/20)<1||k>u+22)continue;let V=(o()<.35?2.6:1.3)*(.7+.6*o());if((te+V*2-1.7)/k<.165)continue;let re=new kn(V,V>2?1:0),U=re.attributes.position,F=re.attributes.normal;for(let ce=0;ce<U.count;ce++){let ge=U.getX(ce),N=U.getY(ce),Y=U.getZ(ce),oe=Math.hypot(ge,N,Y),ee=.78+.4*Math.abs(Math.sin(Math.round(ge*7/V)*1.7+Math.round(N*7/V)*3.1+Math.round(Y*7/V)*2.3+W));U.setXYZ(ce,ge*ee,N*ee*.72,Y*ee),F.setXYZ(ce,ge/oe,N/oe+.2,Y/oe)}re.translate(O,te+V*.45,k),w(re,4,o()<.5?"#2c3a20":"#3a4526")}let E=.86,d=h(l,u)-3,b=new ut().makeRotationY(.42).scale(new j(E,E,E)).setPosition(l,d,u),B=new ut,R=(W,q,D,O,k=0)=>(B.makeRotationY(k).setPosition(q,D,O),W.applyMatrix4(B),W),G=(W,q,D,O,k,te,V,re="#ffffff",U=0,F=0)=>{let ce=new bt(q-W,O-D,te-k);ce.translate((W+q)/2,(D+O)/2,(k+te)/2),w(ce,V,re,b,(ge,N,Y)=>{let oe=Y>>2;return oe<2?[ge*(F||U),N]:oe<4?[0,-9]:[ge*U,N]})},ae=(W,q,D,O,k,te,V)=>{let re=new bt(1,1,1),U=re.attributes.position;for(let ce=0;ce<U.count;ce++){let ge=U.getX(ce)>0,N=U.getY(ce)>0,Y=U.getZ(ce)>0,oe=N?0:V;U.setXYZ(ce,ge?q+oe:W-oe,N?te:k,Y?O+oe:D-oe)}let F=re.toNonIndexed();F.computeVertexNormals(),w(F,7,"#ffffff",b)};ae(-31,27,-19,17,-10,7.5,3.2),ae(-38,-20,-13,12,-10,4.5,3),ae(16,35,-14,13,-10,5,3),ae(-12,10,-25,-15,-10,3.5,2.6),G(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),G(-31.5,27.5,7.5,8.6,16.9,17.5,10),G(-38.4,-31,4.5,5.5,-13.4,-12.9,10),G(27,35.4,5,6,-14.4,-13.9,10);for(let W=0;W<7;W++)ae(-27+W*8.4,-25.4+W*8.4,-20.6,-18,-10,5.6,1.4);G(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),G(-20.6,20.6,14.5,15.3,-11.1,11.1,10),G(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),G(-16.5,9,25,25.9,-9.1,9.1,10),G(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),G(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let W=new et(6,6,25.4,4,1,!1,Math.PI/4);W.scale(.42,1,1),W.rotateZ(Math.PI/2),R(W,-3.5,30.1,0),w(W,8,"#ffffff",b)}G(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),G(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let W=new et(6.2,6.2,10.5,20,1,!0);w(R(W,18.4,20.2,0),6,"#ffffff",b,(D,O)=>[D*9,O]);let q=new zt(6.2,18,8,0,6.2832,0,1.5708);q.scale(1,.62,1),w(R(q,18.4,25.5,0),8,"#ffffff",b)}{let W=new et(6.1,6.1,2.2,8);w(R(W,13,29.4,0,.39),5,"#ffffff",b,()=>[0,0]);let q=new et(5.5,5.5,6.2,24,1,!0);w(R(q,13,33.4,0),6,"#ffffff",b,(re,U)=>[re*12,U]);let D=new et(6,5.9,.7,24);w(R(D,13,36.8,0),10,"#ffffff",b);let O=new zt(5.5,32,14,0,6.2832,0,1.5708);O.scale(1,1.12,1);let k=O.attributes.position;for(let re=0;re<k.count;re++){let U=Math.atan2(k.getZ(re),k.getX(re)),F=1+.035*Math.pow(Math.abs(Math.cos(U*6)),10);k.setX(re,k.getX(re)*F),k.setZ(re,k.getZ(re)*F)}O.computeVertexNormals(),w(R(O,13,37,0),8,"#ffffff",b,(re,U)=>[re*12,U]);let te=new et(.75,.95,2,10);w(R(te,13,43.9,0),10,"#ffffff",b);let V=new zt(.55,10,8);w(R(V,13,45.3,0),9,"#ffffff",b),G(12.9,13.1,45.6,47.9,-.1,.1,9),G(12.9,13.1,46.9,47.1,-.7,.7,9)}{G(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),G(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),G(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),G(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),G(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),G(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),G(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),G(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let V of[-1,1])for(let re of[-1,1]){let U=new Vn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(F=>new Pe(...F)),8);w(R(U,-20.5+V*(5.2-.3),43.1,re*(5.2-.3)),10,"#ffffff",b)}for(let[V,re,U,F,ce,ge]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let N=new et(F,U,re-V,16,1);w(R(N,-20.5,(V+re)/2,0),ce,"#ffffff",b,(Y,oe,ee)=>ge&&ee<34?[Y*ge,oe]:[0,-9])}let D=new Vn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(V=>new Pe(...V)),18),O=D.attributes.position;for(let V=0;V<O.count;V++){let re=Math.atan2(O.getZ(V),O.getX(V)),U=O.getY(V),F=U<5.8?1+.07*Math.sin(re*9+U*.8):1;O.setX(V,O.getX(V)*F*(U>5&&U<7.5?1.15:1)),O.setZ(V,O.getZ(V)*F*.86)}D.computeVertexNormals(),w(R(D,-20.5,54.4,0),9,"#ffffff",b);let k=new zt(.62,10,8);k.scale(.8,1.5,.8),w(R(k,-20.5+1.15,61.1,-.75),9,"#ffffff",b);let te=new zt(.36,10,8);w(R(te,-20.5+1.15,62.2,-.8),9,"#ffffff",b)}for(let W=0;W<9;W++)G(-9+W*.5,-3-W*.1,-9+W*1.4,-8+W*1.4,-31+W*1.5,-24,10);ac(p,S,[[p,3],[x,3],[T,2],[v,3],[m,1]],0);let J=new at;for(let[W,q,D]of[["position",p,3],["normal",x,3],["uv",T,2],["teinte",v,3],["genre",m,1]])J.setAttribute(W,new $e(new Float32Array(q),D));J.setIndex(S);let se=new cn({map:n});se.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${d.toFixed(2)})/${E.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(W,e),t(W,3e5,60)};let H=new Ye(J,se);return H.renderOrder=6,r.add(H),r}async function Pf({mat:i,cube:e,brume:t,grain:n}){let r=new Et,s=[],o=[],c=[],a=[],l=[],u=new qe,f=await new Promise((m,S)=>new kt().load("quai/mur.webp?v=1",w=>{w.colorSpace=Dt,w.wrapS=w.wrapT=Ht,m(w)},0,S)),h=(m,S,w)=>{let g=s.length/3,I=m.attributes.position,E=m.attributes.normal;u.set(S);for(let d=0;d<I.count;d++)s.push(I.getX(d),I.getY(d),I.getZ(d)),o.push(E.getX(d),E.getY(d),E.getZ(d)),c.push(u.r,u.g,u.b),a.push(w);for(let d of m.index.array)l.push(g+d)},p=(m,S,w,g,I,E,d,b)=>{let B=new bt(Math.abs(S-m),g-w,E-I);B.translate((m+S)/2,(w+g)/2,(I+E)/2),h(B,d,b)};for(let m of[-1,1]){let S=g=>m*g;p(S(112),S(140),0,21,30,118,"#7f6a4c",1),p(S(111.5),S(112),20.4,21.4,29.6,118,"#8a7c64",0),p(S(111.6),S(112),4.9,5.3,30,118,"#8a7c64",0);for(let g=30;g<=118;g+=11)p(S(111.5),S(112),0,21,g-.5,g+.5,"#8a7c64",0);p(S(111.8),S(116),21.4,24.6,58,80,"#7f6a4c",1),p(S(111.4),S(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),p(S(93.5),S(110),0,8.2,57.5,84,"#6d6a5f",2),p(S(93.1),S(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let w=86;for(let g=36.5;g<130;g+=18.5){for(let I of[-3.1,3.1]){let E=new et(.75,.85,8.4,14);E.translate(S(w+I),4.2,g),h(E,"#77705f",0)}p(S(w-5),S(w+5),8.3,9.5,g-.9,g+.9,"#77705f",0)}p(S(w-6),S(w+6),9.5,11,27,135,"#7d7665",0),p(S(w-6.3),S(w-5.9),11,11.9,27,135,"#8a8372",0),p(S(w+5.9),S(w+6.3),11,11.9,27,135,"#8a8372",0);for(let g=30;g<135;g+=21){let I=new et(.07,.12,8,6);I.translate(S(w-6.1),15.5,g),h(I,"#3e4648",0),p(S(w-6.1),S(w-3.9),19.3,19.45,g-.06,g+.06,"#3e4648",0),p(S(w-4.4),S(w-3.7),19.2,19.32,g-.14,g+.14,"#ffffff",3)}}let x=new at;for(let[m,S,w]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])x.setAttribute(m,new $e(new Float32Array(S),w));x.setIndex(l);let T=new cn({map:n});T.onBeforeCompile=m=>{m.uniforms.mur={value:f},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(m,e),t(m,46e3,45)};let v=new Ye(x,T);return v.renderOrder=4,r.add(v),r}var Ui=[[-96,-1],[-97,-44],[-62,-70]],If={value:1};async function Lf({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new Et,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new qe,f=y=>new Promise((C,L)=>new kt().load("quai/"+y+".webp?v=1",Z=>{Z.colorSpace=Dt,Z.wrapS=Z.wrapT=Ht,Z.anisotropy=4,C(Z)},0,L)),h=await f("mur"),p=y=>{let C=new cn({map:n});return C.onBeforeCompile=L=>{L.uniforms.mur={value:h},L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(y?x:T)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),y&&(L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(L,e),t(L,9e4,40)},C.customProgramCacheKey=()=>"terminal"+y,C},x=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,T=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,v=p(0),m=p(1),S=[],w=(y,C,L,Z=S)=>{y.index&&(y=y.toNonIndexed()),y.deleteAttribute("uv");let X=y.attributes.position.count,A=new Float32Array(X*4);u.set(C);for(let _e=0;_e<X;_e++)A.set([u.r,u.g,u.b,L],_e*4);return y.setAttribute("peint",new $e(A,4)),Z.push(y),y},g=(y,C,L,Z,X,A,_e,Ce,xe)=>{let pe=new bt(C-y,Z-L,A-X);pe.translate((y+C)/2,(L+Z)/2,(X+A)/2),w(pe,_e,Ce,xe)},I=(y,C,L,Z,X,A,_e=.03,Ce)=>{let xe=new Es(new Pr(y.map(pe=>new Pe(...pe))),{depth:L-C-2*_e,bevelEnabled:_e>0,bevelSize:_e,bevelThickness:_e,bevelOffset:-_e,bevelSegments:1,curveSegments:1});xe.rotateY(-Math.PI/2),xe.translate(L-_e,0,Z),w(xe,X,A,Ce)},E=new Ut,d=new j(0,1,0),b=(y,C,L,Z,X,A=8,_e,Ce=L)=>{let xe=new j(...y),pe=new j(...C).sub(xe),Ae=pe.length(),Ee=new et(Ce,L,Ae,A,1);Ee.applyQuaternion(E.setFromUnitVectors(d,pe.normalize())),Ee.translate((y[0]+C[0])/2,(y[1]+C[1])/2,(y[2]+C[2])/2),w(Ee,Z,X,_e)},B=(y,C,L,Z,X=24)=>w(new di(new Pn(y.map(A=>new j(...A))),X,C,6),L,4,Z);for(let y of[13,15.6])b([-20.95,0,y],[-20.95,3.2,y],.05,"#6f7678",5);let R="#6d675c",G=-20.9,ae=(y,C,L)=>{let Z=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],X=[];for(let _e=0;_e<7;_e++){let[Ce,xe]=Z[_e],[pe,Ae]=Z[_e+1];X.push(Ce,xe,y,Ce,xe,C,pe,Ae,C,Ce,xe,y,pe,Ae,C,pe,Ae,y)}for(let[_e,Ce]of[[y,1],[C,-1]])for(let xe=1;xe<7;xe++){let pe=[...Z[0],_e],Ae=[...Z[xe],_e],Ee=[...Z[xe+1],_e];Ce>0?X.push(...pe,...Ae,...Ee):X.push(...pe,...Ee,...Ae)}let A=new at;A.setAttribute("position",new $e(new Float32Array(X),3)),A.computeVertexNormals(),A.translate(L,0,0),w(A,R,17)};for(let y=1;y<33;y+=2.06)if(!(y>6.4&&y<12.4)&&(ae(y,y+1.98,G+l()*.05),a()<.45)){let C=y+1;g(G-.055,G+.055,.82,.845,C-.1,C+.1,"#3a3f42",5),g(G-.045,G+.045,.845,.915,C-.075,C+.075,"#a8890f",13),b([G,.915,C],[G,.935,C],.048,"#1d2023",5,14);let L=new zt(.046,14,7,0,6.2832,0,1.5708);L.scale(1,1.25,1),L.translate(G,.935,C),w(L,"#b8640f",15)}{g(G-.22,G+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),g(G-.25,G+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let C=0;C<13;C++)g(G-.04,G+.04,.9,1.02,6.1+.25+C*.48,6.1+.25+(C+1)*.48,C%2?"#9d978a":"#8a1c10",13);b([G,0,6.1+6.5],[G,.9,6.1+6.5],.035,"#2b3134",5)}let J=[],se=(y,C,L,Z,X)=>J.push([y,C,L,Z,X,y]),H=()=>{let y=[],C=(L,Z,X,A)=>{let _e=new Vn(L.map(Ce=>new Pe(...Ce)),A);_e.rotateZ(-Math.PI/2),w(_e,Z,X,y)};C([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),C([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let L of[1])for(let Z=0;Z<8;Z++){let X=Z/8*6.283,A=new et(.035,.035,.06,6);A.rotateZ(Math.PI/2),A.translate(L*.32,Math.cos(X)*.27,Math.sin(X)*.27),w(A,"#43474a",5,y)}return wt(y)},W=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],q=[],D=(y,C,L,Z=1,X=0)=>{q.push([y,C,X]);let A=13.6,_e=C+A,Ce=1.26,xe=1.18,pe=3.96;g(y-Ce,y+Ce,xe+.02,pe-.06,C+.05,_e-.05,L,12),g(y-Ce-.02,y+Ce+.02,pe-.1,pe,C,_e,"#8c8a82",13),g(y-Ce-.02,y+Ce+.02,xe-.1,xe+.06,C,_e,"#4a4f52",13),g(y-Ce,y+Ce,xe,pe-.05,C-.03,C+.06,"#9b978c",13);for(let Ae of[-1,1])g(y+Ae*Ce-.05,y+Ae*Ce+.05,xe,pe,C-.02,C+.08,"#8c8a82",13);g(y-Ce,y+Ce,xe,pe-.05,_e-.06,_e+.03,"#99958a",13),g(y-.012,y+.012,xe+.05,pe-.1,_e+.03,_e+.035,"#17191b",5);for(let Ae of[-.85,-.35,.35,.85])b([y+Ae,xe+.05,_e+.05],[y+Ae,pe-.1,_e+.05],.018,"#6d7274",5,6);for(let Ae of[-.45,.45])g(y+Ae-.06,y+Ae+.06,.78,1.08,C+.3,_e-.2,"#2b3033",13);for(let Ae of[0,1,2])for(let Ee of[-1,1])se(y+Ee*.98,.5,_e-1.7-Ae*1.32,.5,.4);if(Z)for(let Ae of[-.8,.8])g(y+Ae-.06,y+Ae+.06,.05,1.08,C+3.3,C+3.42,"#6b7073",5),g(y+Ae-.16,y+Ae+.16,0,.06,C+3.2,C+3.52,"#4a4f52",5);for(let Ae of[-1,1])g(y+Ae*1.2-.02,y+Ae*1.2+.02,.48,.6,C+4.4,_e-5.2,"#8d918f",5),g(y+Ae*1.2-.02,y+Ae*1.2+.02,.76,.88,C+4.4,_e-5.2,"#8d918f",5);g(y-1.2,y+1.2,.45,.6,_e-.12,_e-.02,"#3a3f42",13);for(let Ae of[-1,1]){g(y+Ae*1-.2,y+Ae*1+.2,.64,.82,_e-.03,_e+.015,"#22262a",13),g(y+Ae*1.08-.09,y+Ae*1.08+.09,.67,.79,_e+.01,_e+.03,"#9c1a12",15),g(y+Ae*.9-.06,y+Ae*.9+.06,.67,.79,_e+.01,_e+.03,"#a8590f",15),g(y+Ae*.95-.3,y+Ae*.95+.3,.12,.62,_e-.52,_e-.5,"#15171a",9);for(let Ee of[0,1,2]){let De=_e-1.7-Ee*1.32;g(y+Ae*.98-.24,y+Ae*.98+.24,1.03,1.06,De-.56,De+.56,"#1d2023",9),g(y+Ae*.98-.24,y+Ae*.98+.24,.86,1.06,De+.55,De+.57,"#1d2023",9)}for(let Ee=0;Ee<7;Ee++)g(y+Ae*1.285-.004,y+Ae*1.285+.004,1.12,1.17,C+.5+Ee*1.9,C+1.5+Ee*1.9,"#9a8a3a",5);g(y+Ae*1.285-.006,y+Ae*1.285+.006,1,1.07,C+6,C+6.14,"#b8640f",15)}g(y-.27,y+.27,.68,.79,_e+.01,_e+.03,"#b3ac98",5);for(let Ae of[-1,1])for(let Ee=0;Ee<3;Ee++)g(y+Ae*(.72+Ee*.14)-.055,y+Ae*(.72+Ee*.14)+.055,1.22,1.72,_e+.032,_e+.036,Ee%2?"#a39d8f":"#8a1c10",13);for(let Ae of[-.85,-.35,.35,.85]){g(y+Ae-.05,y+Ae+.11,1.75,1.8,_e+.05,_e+.09,"#8a8f90",5);for(let Ee of[1.3,2.5,3.7])g(y+Ae-.045,y+Ae+.045,Ee-.04,Ee+.04,_e+.03,_e+.07,"#5d6264",5)}if(Z)for(let Ae of[-1,1])I([[0,0],[.34,0],[.1,.24],[0,.24]],y+Ae*.98-.12,y+Ae*.98+.12,_e-1.14,"#a8690f",13,0)},O=(y,C,L,Z)=>I(y,C,L,Z,"#000000",14,0),k=(y,C,L,Z)=>{{let X=new et(.48,.52,.1,20);X.translate(y,1.06,C),w(X,"#202427",5)}if(Z){let X=C-4;g(y-.5,y+.5,.52,.92,C-4.5,C+1.15,"#2b3033",13),I([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],y-1.22,y+.12,X,L,13,.035),O([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],y-1.12,y+.02,X),O([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],y-1.1,y+0,X);for(let A of[y-1.228,y+.113])O([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],A,A+.015,X),O([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],A,A+.015,X);g(y-1.28,y+.18,2.86,2.93,X-.06,X+1.76,"#b9b3a4",13),I([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],y+.2,y+1.2,X-.35,L,13,.04);for(let A=0;A<6;A++)g(y+.34,y+1.06,1+A*.085,1.04+A*.085,X-.375,X-.34,"#191c1e",9);g(y-1.24,y+1.24,.5,.92,X-.62,X-.3,"#000000",16);for(let A of[-.95,.95]){let _e=new et(.11,.11,.06,14);_e.rotateX(Math.PI/2),_e.translate(y+A,1.06,X-.33),w(_e,"#e8d9b0",15)}{let A=new et(.08,.09,.17,12);A.translate(y-.5,3.02,X+.5),w(A,"#d8761a",15)}b([y+1,1.55,X+1.85],[y+1,3.2,X+1.85],.065,"#777b7b",5,12),b([y+1,3.2,X+1.85],[y+1,3.32,X+2],.065,"#3a3d3e",5,12);for(let A of[0,1,2])g(y-1.34,y-1.06,.4+A*.26,.43+A*.26,X+.95,X+1.5,"#3a4043",5);b([y-1.3,1.05,X+1.6],[y-1.3,2.5,X+1.55],.018,"#a8790f",13,6);for(let A of[-1,1])g(y+A*.95-.32,y+A*.95+.32,1.1,1.14,C-.62,C+.62,"#1d2023",9),se(y+A*1,.52,C-3.35,.52,.34),se(y+A*.93,.52,C,.52,.56)}else{let X=C-4.35;I([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],y-1.24,y+1.24,X,L,13,.045),I([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],y-1.12,y+1.12,X,L,13,.04),O([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],y-1.12,y+1.12,X),I([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],y-1.16,y+1.16,X,"#1b1f22",13,0);for(let A of[y-1.248,y+1.233])O([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],A,A+.015,X);for(let A of[y-1.246,y+1.238]){for(let _e of[.3,1.4])g(A,A+.008,1.3,2.92,X+_e,X+_e+.018,"#120f0e",9);g(A-.012,A+.02,1.78,1.83,X+1.12,X+1.32,"#1b1f22",5)}g(y-.98,y+.98,1.02,1.72,X-.02,X+.02,"#15181a",9);for(let A=0;A<6;A++)g(y-.94,y+.94,1.06+A*.11,1.11+A*.11,X-.05,X+0,"#7b7f7d",5);g(y-1.25,y+1.25,.36,.96,X-.1,X+.24,"#24292c",13),g(y-.3,y+.3,.5,.62,X-.12,X-.09,"#b3ac98",5);for(let A of[-1,1]){g(y+A*.93-.24,y+A*.93+.24,.66,.88,X-.13,X-.09,"#ece0bd",15),g(y+A*1.18-.05,y+A*1.18+.05,.68,.86,X-.125,X-.085,"#b8641a",15),b([y+A*1.24,2.85,X+.28],[y+A*1.46,2.8,X+.1],.016,"#1b1f22",5,6),b([y+A*1.24,2.1,X+.25],[y+A*1.46,2.15,X+.1],.016,"#1b1f22",5,6),I([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],y+A*1.46-.12,y+A*1.46+.12,X+.02,"#1b1f22",13,.03),g(y+A*1.1-.16,y+A*1.1+.16,.42,.46,X+1.45,X+1.95,"#555b5d",5),g(y+A*1.1-.16,y+A*1.1+.16,.72,.76,X+1.45,X+1.95,"#555b5d",5);{let _e=new et(.33,.33,1.15,18);_e.rotateX(Math.PI/2),_e.translate(y+A*.86,.72,C-1.45),w(_e,"#90938f",5)}g(y+A*.95-.32,y+A*.95+.32,1.1,1.14,C-.62,C+.62,"#1d2023",9),se(y+A*1.02,.52,C-3.45,.52,.34),se(y+A*.94,.52,C,.52,.58)}g(y-.45,y+.45,.55,.98,C-4,C+1.2,"#2b3033",13),b([y-.9,1,C-2],[y-.9,3.7,C-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([y,C],L)=>D(y+l()*.12,17.2+l()*.5,W[C],1,[0,2,3,5,6,7,1,4][L])),D(-38.6,15.4,W[2],0,4),k(-38.6,16.6,"#a8690f",1),D(-44.4,1.9+3.2,W[0],0,1),k(-44.4,6.3,"#8f2a1c",0),k(-54.2,11.5,"#a8690f",1);let te=(y,C,L,Z,X="#8d8778")=>{let A=new yt(C-y,Z-L);A.rotateX(-Math.PI/2),A.translate((y+C)/2,.014,(L+Z)/2),w(A,X,1)};for(let y=0;y<11;y++)te(-25.35-y*3.8,-25.23-y*3.8,16.6,31.4);for(let y of[-49.1,-39.7])for(let C=1.4;C<15;C+=2.6)te(y,y+.14,C,C+1.5,"#93680f");te(-50,-38.8,1,1.28,"#93680f");let V=-44.4,re=5.2,U=-.1,F=-25,ce=.95,ge=y=>ce*(U-y)/(U-F),N=(y,C,L,Z,X,A,_e,Ce)=>{let xe=new bt(1,1,1),pe=xe.attributes.position;for(let Ee=0;Ee<pe.count;Ee++){let De=pe.getZ(Ee)>0?Z:L;pe.setXYZ(Ee,pe.getX(Ee)>0?C:y,ge(De)+(pe.getY(Ee)>0?A:X),De)}let Ae=xe.toNonIndexed();Ae.computeVertexNormals(),w(Ae,_e,Ce)},Y="#41606a";g(V-re-1.6,V+re+1.6,-3.2,.02,-2.4,0,R,17),N(V-re,V+re,F,U-.3,-.16,.02,"#4a4d4c",13);for(let y=-1.2;y>F;y-=1.05)N(V-re+.25,V+re-.25,y-.05,y+.05,.02,.045,"#5d605e",5);for(let y of[-1,1]){N(V+y*re-.28,V+y*re+.28,F,U-.5,-1,.62,Y,13),N(V+y*re-.4,V+y*re+.4,F,U-.5,.58,.7,Y,13),N(V+y*re-.4,V+y*re+.4,F,U-.5,-1.08,-.96,Y,13);for(let C=-2;C>F;C-=2.1)N(V+y*re-.38,V+y*re+.38,C-.03,C+.03,-.96,.58,Y,13);for(let C of[1.15,1.65])N(V+y*re-.025,V+y*re+.025,F,U-.5,C,C+.05,"#a8790f",13);for(let C=-.8;C>F;C-=2.1)N(V+y*re-.03,V+y*re+.03,C-.03,C+.03,.7,1.68,"#a8790f",13)}for(let y of[-2.6,0,2.6])N(V+y-.15,V+y+.15,F,U-.5,-.8,-.16,"#2e474f",13);for(let y=0;y<9;y++){let C=V-re+.5+y*(re*2-1)/9;N(C+.03,C+(re*2-1)/9-.03,F-3.1,F-.05,-.1,0,"#000000",16)}{for(let Z of[-1,1]){let X=V+Z*(re+1.5);g(X-1.25,X+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,R,17);for(let A of[-1.1,1.1])g(X-.32,X+.32,1,10.2,-21.5+A-.28,-21.5+A+.28,Y,13),g(X-.5,X+.5,.98,1.12,-21.5+A-.45,-21.5+A+.45,"#33393c",13);for(let A=0;A<4;A++){let _e=1.3+A*2.2;b([X,_e,-21.5-1.1],[X,_e+2.1,-21.5+1.1],.07,Y,13,8),g(X-.12,X+.12,_e+2.05,_e+2.22,-21.5-1.1,-21.5+1.1,Y,13)}b([X-Z*.75,ge(-21.5)+.6,-21.5],[X-Z*.75,5.6,-21.5],.11,"#9aa0a1",5,12),b([X-Z*.75,5.4,-21.5],[X-Z*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let A=new et(.13,.15,.26,12);A.translate(X,10.2+1.03,-21.5),w(A,"#c23015",15)}for(let A of[-1.1,1.1]){g(X-.335,X+.335,1.12,2.5,-21.5+A-.295,-21.5+A+.295,"#000000",16);for(let _e of[3.2,5.4,7.6])for(let Ce of[-.33,.325])g(X+Ce,X+Ce+.01,_e-.25,_e+.25,-21.5+A-.2,-21.5+A+.2,"#35535d",13);g(X-.55,X-.35,10.2-.5,10.2-.1,-21.5+A-.3,-21.5+A+.3,"#22272a",13),g(X-.54,X-.36,10.2-.53,10.2-.49,-21.5+A-.26,-21.5+A+.26,"#f0dcae",15)}for(let A=0;A<22;A++)g(X+Z*.36,X+Z*.4,1.2+A*.4,1.24+A*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}g(V-re-2.1,V+re+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,Y,13),g(V-re-2.1,V+re+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,Y,13),g(V-re-2.1,V+re+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let Z of[-1.35,1.35])for(let X of[.5,1])g(V-re-2.1,V+re+2.1,10.2+.9+X,10.2+.94+X,-21.5+Z-.02,-21.5+Z+.02,"#a8790f",13);for(let Z=0;Z<=9;Z++)for(let X of[-1.35,1.35])g(V-re-2.1+Z*1.6-.02,V-re-2.1+Z*1.6+.02,10.2+.9,10.2+1.92,-21.5+X-.02,-21.5+X+.02,"#a8790f",13);let L=V+re+.3;g(L,L+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),g(L-.03,L+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let Z of[L,L+1.1,L+2.24])for(let X of[-1.12,1.06])g(Z-.03,Z+.09,10.2+.9,10.2+3.3,-21.5+X,-21.5+X+.07,"#9a9586",13);g(L-.15,L+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let y of[-9,-20,-31]){let C=V+re+9.5;for(let[Z,X]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])b([C+Z,-3.4,y+X],[C+Z*.8,.4,y+X*.8],.34,"#33302c",5,14);g(C-1.6,C+1.6,.3,1.35,y-1.6,y+1.6,R,17);for(let Z of[-.8,.8]){let X=new et(.42,.6,.7,16);X.rotateZ(Math.PI/2),X.translate(C-1.95,.2,y+Z),w(X,"#15161a",9)}g(C-2.45,C-2.3,-1,1.5,y-1.4,y+1.4,"#1b1d20",9);let L=new Vn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(Z=>new Pe(...Z)),16);L.translate(C,1.35,y),w(L,"#a8790f",13),b([C+1.3,1.35,y+1.3],[C+1.3,3.1,y+1.3],.05,"#8a8f90",5),g(C+1.2,C+1.4,3.05,3.25,y+1.2,y+1.4,"#2f7d52",15)}for(let[y,C]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let L=V+re+9.9;g(L-.45,L+.45,1.22,1.34,C,y,"#4a4f52",5);for(let Z of[-.45,.45]){for(let A of[.5,1])g(L+Z-.018,L+Z+.018,1.34+A,1.37+A,C,y,"#a8790f",13);let X=Math.ceil((y-C)/1.3);for(let A=0;A<=X;A++){let _e=C+(y-C)*A/X;g(L+Z-.022,L+Z+.022,1.3,2.37,_e-.022,_e+.022,"#a8790f",13)}g(L+Z-.012,L+Z+.012,1.34,1.46,C,y,"#a8790f",13)}for(let Z=C+.3;Z<y;Z+=.42)g(L-.44,L+.44,1.34,1.352,Z,Z+.05,"#6b7073",5);g(L-.36,L-.24,.98,1.22,C,y,"#3b4246",13),g(L+.24,L+.36,.98,1.22,C,y,"#3b4246",13)}g(V+re+9.4,V+re+10.4,0,1.3,-.6,.3,R,17);let oe=(y,C)=>{g(y-.19,y+.19,0,.03,C-.19,C+.19,"#1b1d20",9);let L=new et(.035,.14,.62,14);L.translate(y,.34,C),w(L,"#b03d12",13);let Z=new et(.078,.103,.14,14);Z.translate(y,.4,C),w(Z,"#b8b2a4",13)};for(let[y,C]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])oe(y,C);let ee=(y,C)=>{let L=new at;L.setAttribute("position",new $e(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),L.computeVertexNormals(),L.translate(y,.016,C),w(L,"#9a9484",1)};ee(-47.2,15.4),ee(-41.6,15.4),te(-49,-39.8,15.9,16.15,"#9a9484"),g(-330,-92,-3.2,0,-.05,70,R,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([y,C],L)=>{let Z=(X,A,_e,Ce,xe=1.1)=>b([y+X,_e,A],[y+X,Ce,A],xe*.6,C,13,4);for(let X of[-9,9])Z(X,4,0,40),Z(X,26,0,36),b([y+X,36,4],[y+X,36,26],.55,C,13,4),b([y+X,14,4],[y+X,14,26],.6,C,13,4),b([y+X,14,26],[y+X,36,4],.35,C,13,4),b([y+X*.35,58,8],[y+X,40,4],.5,C,13,4),b([y+X*.35,58,8],[y+X,36,26],.45,C,13,4);for(let X of[14,40])b([y-9,X,4],[y+9,X,4],.6,C,13,4);b([y-9,36,26],[y+9,36,26],.55,C,13,4);for(let X of[-2.6,2.6]){b([y+X,38,2],[y+X,39,46],.75,C,13,4);let A=L===1?.12:1.28,_e=42;b([y+X,38,2],[y+X,38+Math.sin(A)*_e,2-Math.cos(A)*_e],.7,C,13,4);for(let Ce=1;Ce<7;Ce++){let xe=Ce/7*_e;X>0&&b([y-2.6,38+Math.sin(A)*xe,2-Math.cos(A)*xe],[y+2.6,38+Math.sin(A)*xe,2-Math.cos(A)*xe],.3,C,13,4)}b([y+X,58,8],[y+X,38+Math.sin(A)*_e*.72,2-Math.cos(A)*_e*.72],.16,C,13,4)}g(y-3.5,y+3.5,39.5,44,32,42,"#a39d8d",13);{let X=new et(.5,.5,.8,8);X.translate(y,58.8,8),w(X,"#d03018",15)}});for(let[y,C]of[[-36.7,33],[-59.5,14.5]]){b([y,0,C],[y,15.5,C],.2,"#6f7678",5,10,void 0,.09),g(y-1.3,y+1.3,15.3,15.45,C-.06,C+.06,"#4a4f52",5);for(let L of[-1.1,-.4,.4,1.1])g(y+L-.24,y+L+.24,15,15.3,C-.3,C-.06,"#2b3033",13),g(y+L-.2,y+L+.2,14.97,15.03,C-.28,C-.08,"#f0dcae",15)}{g(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,R,17),g(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),g(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let L of[-1.1,1])for(let Z of[-1.1,1])g(-36.5+L-.03,-36.5+L+.13,.2,2.7,4.2+Z-.03,4.2+Z+.13,"#8f8a7c",13);g(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let y=[];for(let C=0;C<2;C++)for(let L=0;L<3;L++){let Z=6.9+L*12.7,X=[[3,2,3],[3,3,3]][C][L];for(let A=0;A<X;A++)y.push([-68.5-C*2.62+l()*.04,A*2.602,Z+l()*.05,Math.PI/2])}for(let C=0;C<2;C++)for(let L=0;L<2+C;L++)y.push([-71.2-C*.02,L*2.602,0+C*0,Math.PI/2]);o.add(s(y.filter(C=>C[2]>1)))}let fe=y=>{let[C,L,Z]=Ui,X=Math.hypot(L[0]-C[0],L[1]-C[1]),A=Math.hypot(Z[0]-L[0],Z[1]-L[1]),_e=y*(X+A);return _e<X?[C[0]+(L[0]-C[0])*_e/X,C[1]+(L[1]-C[1])*_e/X,Math.atan2(L[0]-C[0],L[1]-C[1])]:[L[0]+(Z[0]-L[0])*(_e-X)/A,L[1]+(Z[1]-L[1])*(_e-X)/A,Math.atan2(Z[0]-L[0],Z[1]-L[1])]},ve=43+43.6;for(let y=0;y<22;y++){let[C,L,Z]=fe((y+.5)/22),X=ve/22+.5,A=(_e,Ce,xe,pe,Ae,Ee)=>{let De=new bt(Ce-_e,pe-xe,X);De.translate((_e+Ce)/2,(xe+pe)/2,0),De.rotateY(Z),De.translate(C,l()*.012,L),w(De,Ae,Ee)};A(-1.5,1.5,-3,.92,"#7d7362",1),A(.95,1.55,.92,1.75,"#8b806d",2),A(.88,1.62,1.75,1.9,"#968a74",1)}{let y=[0,1].map(L=>{let Z=new kn(1,1),X=Z.attributes.position;for(let A=0;A<X.count;A++){let _e=X.getX(A),Ce=X.getY(A),xe=X.getZ(A),pe=Math.max(Math.abs(_e),Math.abs(Ce),Math.abs(xe)),Ae=.55,Ee=.86+.24*Math.abs(Math.sin(Math.round(_e*50)*.37+Math.round(Ce*50)*.71+Math.round(xe*50)*.53+L*2));X.setXYZ(A,_e*(1-Ae+Ae/pe)*Ee,Ce*(1-Ae+Ae/pe)*Ee,xe*(1-Ae+Ae/pe)*Ee)}return Z.computeVertexNormals(),Z}),C=[[],[]];for(let L=0;L<300;L++){let Z=a(),[X,A,_e]=fe(Z),Ce=a()<.5?1:-1,xe=a(),pe=Ce*(1.9+xe*3.1),Ae=.85+a()*.8,Ee=.55-xe*2.1+l()*.18;C[L%2].push([X+Math.cos(_e)*pe,Ee,A-Math.sin(_e)*pe,Ae])}for(let L=0;L<46;L++){let Z=L/46*6.283*1,X=4.3+a()*2.2;C[L%2].push([Ui[2][0]+Math.cos(Z)*X,.35-(X-4.3)*.75,Ui[2][1]+Math.sin(Z)*X,.8+a()*.6])}y.forEach((L,Z)=>{let X=L;X.deleteAttribute("uv");let A=X.attributes.position.count,_e=new Float32Array(A*4);u.set("#9a8f7c");for(let pe=0;pe<A;pe++)_e.set([u.r,u.g,u.b,0],pe*4);X.setAttribute("peint",new $e(_e,4));let Ce=new Gn(X,m,C[Z].length),xe=new ut;C[Z].forEach(([pe,Ae,Ee,De],M)=>{xe.compose(new j(pe,Ae,Ee),new Ut().setFromEuler(new Rn(a()*6,a()*6,a()*6)),new j(De*(1+.3*l()),De*(.75+.25*a()),De*(1+.3*l()))),Ce.setMatrixAt(M,xe)}),Ce.computeBoundingSphere(),o.add(Ce)})}{let[y,C]=Ui[2];{let L=new et(3.4,3.9,4.3,24);L.translate(y,-.95,C),w(L,R,17)}for(let L of[-.55,.55])for(let Z of[-.55,.55])b([y+L*1.35,1.2,C+Z*1.35],[y+L*.6,8.2,C+Z*.6],.055,"#2c6b4a",13,8);for(let L=0;L<6;L++){let Z=1.3+L*1.16,X=.72-L*.066,A=X-.066;for(let[_e,Ce,xe,pe]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])b([y+_e*X,Z,C+Ce*X],[y+xe*A,Z+1.16,C+pe*A],.028,"#2c6b4a",13,5),b([y+_e*X,Z,C+Ce*X],[y+xe*X,Z,C+pe*X],.028,"#2c6b4a",13,5)}g(y-.9,y+.9,8.15,8.25,C-.9,C+.9,"#2b3134",13);for(let L of[.5,1])for(let Z of[-.88,.88])g(y-.9,y+.9,8.25+L,8.29+L,C+Z-.02,C+Z+.02,"#2c6b4a",13),g(y+Z-.02,y+Z+.02,8.25+L,8.29+L,C-.9,C+.9,"#2c6b4a",13);{let L=new et(.24,.24,.55,14);L.translate(y,8.75,C),w(L,"#3fd084",15)}{let L=new et(.05,.32,.22,14);L.translate(y,9.15,C),w(L,"#2b3134",13)}}{let y=H(),C=new Gn(y,v,J.length),L=new ut;J.forEach(([Z,X,A,_e,Ce],xe)=>{L.compose(new j(Z,X,A),new Ut().setFromAxisAngle(new j(1,0,0),a()*6),new j(Ce,_e,_e)),C.setMatrixAt(xe,L)}),C.computeBoundingSphere(),C.castShadow=C.receiveShadow=!0,o.add(C)}let ne=[0,1].map(y=>{let C=new Ye(wt(S.filter(L=>{let Z=L.attributes.peint.array[3];return(Z<4.5||Z>16.5)==!!y})),y?m:v);return C.castShadow=C.receiveShadow=!0,o.add(C),C});try{await document.fonts.load("700 40px Oswald")}catch{}{let y=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],C=document.createElement("canvas");C.width=2048,C.height=1536;let L=C.getContext("2d");L.textBaseline="middle";let Z=(Ae,Ee,De,M,_,z)=>{L.save(),L.translate(Ee,De),L.scale(M/50,M/50),L.fillStyle=L.strokeStyle=_,L.lineWidth=9,L.lineCap=L.lineJoin="round";let he=Me=>{L.beginPath(),Me.forEach((be,de)=>de?L.lineTo(...be):L.moveTo(...be))},ue=(Me,be,de,Se=0,Ne=7)=>{L.beginPath(),L.arc(Me,be,de,Se,Ne)};if(Ae==="rame")for(let Me of[-1,1])he([[Me*40,-44],[-Me*22,24]]),L.stroke(),L.save(),L.translate(-Me*30,34),L.rotate(Me*.74),L.beginPath(),L.ellipse(0,0,11,21,0,0,7),L.fill(),L.restore();else if(Ae==="soleil"){ue(0,0,23),L.fill();for(let Me=0;Me<10;Me++){let be=Me*.6283;he([[Math.cos(be)*33,Math.sin(be)*33],[Math.cos(be)*46,Math.sin(be)*46]]),L.stroke()}}else if(Ae==="goutte")for(let[Me,be,de]of[[-14,4,1],[26,-18,.55]])L.beginPath(),L.moveTo(Me,be-44*de),L.bezierCurveTo(Me+10*de,be-14*de,Me+28*de,be,Me+28*de,be+14*de),L.arc(Me,be+14*de,28*de,0,Math.PI),L.bezierCurveTo(Me-28*de,be,Me-10*de,be-14*de,Me,be-44*de),L.fill();else Ae==="lune"?(L.beginPath(),L.arc(-6,4,40,.5,5.2),L.quadraticCurveTo(-22,8,29,23),L.fill(),L.font="700 34px Oswald",L.textAlign="center",L.fillText("z",20,-4),L.font="700 24px Oswald",L.fillText("z",40,-28)):Ae==="coeur"?(L.beginPath(),L.moveTo(0,42),L.bezierCurveTo(-70,-4,-34,-58,0,-22),L.bezierCurveTo(34,-58,70,-4,0,42),L.fill()):Ae==="horloge"?(ue(0,0,40),L.stroke(),he([[0,-24],[0,0],[18,12]]),L.stroke()):Ae==="carton"?(L.lineWidth=8,he([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),L.stroke(),he([[0,0],[0,42]]),L.stroke()):(he([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),L.stroke(),he([[22,18],[40,34],[22,48]]),L.stroke());L.restore()},X=(Ae,Ee,De,M,_,z,he="left")=>{L.fillStyle=z,L.letterSpacing=M>60?"5px":"2px",L.font=`700 ${M}px Oswald`;let ue=L.measureText(Ae).width;ue>_&&(L.font=`700 ${Math.floor(M*_/ue)}px Oswald`),L.textAlign=he,L.fillText(Ae,Ee,De)};y.forEach(([Ae,Ee,De,M,_],z)=>{let he=z%2*1024,ue=(z>>1)*256;Z(_,he+118,ue+122,84,M),X(Ae,he+236,ue+98,148,760,De),L.fillStyle=M,L.fillRect(he+238,ue+181,70,8),X(Ee,he+326,ue+187,46,670,De);let Me=z%4*512,be=1024+(z>>2)*256;Z(_,Me+256,be+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][z]),X(Ae,Me+256,be+184,96,470,"#1d2f3d","center")}),L.globalCompositeOperation="destination-out";for(let Ae=0;Ae<1500;Ae++)L.globalAlpha=a()*.42,L.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);L.globalAlpha=.22;for(let Ae=0;Ae<2048;Ae+=69)L.fillRect(Ae,0,5,1024);let A=new Cn(C);A.colorSpace=Tt,A.anisotropy=4;let _e=[],Ce=(Ae,Ee,De,M,_,z,he,ue)=>{let Me=new yt(_,z),be=Me.attributes.uv,[de,Se,Ne,ze]=ue?[Ae%4*.25,1-(1024+(Ae>>2)*256+256)/1536,.25,1/6]:[Ae%2*.5,1-((Ae>>1)*256+256)/1536,.5,1/6];for(let $=0;$<4;$++)be.setXY($,de+be.getX($)*Ne,Se+be.getY($)*ze);Me.rotateY(he),Me.translate(Ee,De,M),_e.push(Me)};for(let[Ae,Ee,De]of q)Ce(De,Ae+1.286,2.62,Ee+6.8,9.2,2.3,Math.PI/2),Ce(De,Ae,2.55,Ee-.045,2.3,1.15,Math.PI,1);let xe=new cn({map:A,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});xe.onBeforeCompile=Ae=>i(Ae,e);let pe=new Ye(wt(_e),xe);pe.receiveShadow=!0,pe.renderOrder=3,o.add(pe)}let ie=(y,C,L,Z,X,A,_e)=>{let Ce=document.createElement("canvas");Ce.width=1024,Ce.height=Math.round(1024*C/y);let xe=Ce.getContext("2d");xe.scale(1.6,1.6),_e(xe,640,Ce.height/1.6);let pe=new Cn(Ce);pe.colorSpace=Tt,pe.anisotropy=4;let Ae=new cn({map:pe,color:"#c4c4c4",alphaTest:.5});Ae.onBeforeCompile=De=>i(De,e);let Ee=new Ye(new yt(y,C),Ae);Ee.position.set(L,Z,X),Ee.rotation.y=A,Ee.receiveShadow=!0,o.add(Ee)},Q=(y,C,L,Z,X,A,_e="center")=>{y.fillStyle=A,y.font=`700 ${X}px Oswald`,y.letterSpacing="3px",y.textAlign=_e,y.textBaseline="middle",y.fillText(C,L,Z)};ie(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(y,C,L)=>{y.fillStyle="#2b6285",y.fillRect(0,0,C,L),y.strokeStyle="#d8d2c0",y.lineWidth=7,y.strokeRect(12,12,C-24,L-24),Q(y,"TERMINAL RO-RO",C/2,L*.37,78,"#e6dfcc"),Q(y,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",C/2,L*.72,33,"#e6dfcc")}),ie(3,.9,V,10.43,-20.1,0,(y,C,L)=>{y.fillStyle="#b7a13a",y.fillRect(0,0,C,L),y.strokeStyle="#1b1d1f",y.lineWidth=12,y.strokeRect(10,10,C-20,L-20),Q(y,"RAMPE 2",C/2,L*.54,128,"#1b1d1f")}),ie(.62,.62,-20.84,1.28,9.4,Math.PI/2,(y,C,L)=>{y.fillStyle="#d8d2c0",y.beginPath(),y.arc(C/2,L/2,C*.49,0,7),y.fill(),y.fillStyle="#8a1c10",y.beginPath(),y.arc(C/2,L/2,C*.46,0,7),y.fill(),y.fillStyle="#d8d2c0",y.fillRect(C*.18,L*.42,C*.64,L*.16)});let K=new Qt({color:new qe(.25,1,.55),transparent:!0,depthWrite:!1,blending:Ji,toneMapped:!1,fog:!1});K.onBeforeCompile=y=>{y.uniforms.lu=If,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let me=new Ye(new yt(6,6),K);return me.position.set(Ui[2][0],8.75,Ui[2][1]),me.renderOrder=17,o.add(me),o.userData.allege=()=>ne.forEach(y=>cc(y)),o.userData.vit=(y,C)=>{me.quaternion.copy(C.quaternion);let L=y%4/4;If.value=.22+1.1*Math.exp(-Math.pow((L-.5)*9,2))},o}var Kr=new URLSearchParams(location.search),yi=i=>document.getElementById(i),Jr=yi("vue"),Rt=new ec({canvas:Jr,antialias:!0,powerPreference:"high-performance"});Rt.toneMapping=Is;Rt.toneMappingExposure=1.42;var tn=new li,wn=new fn(62,1,.05,900),ir=new j(-.4,.15,-.9).normalize(),un=new Ps("#ffb878",4.4);un.position.copy(ir).multiplyScalar(50);tn.add(un,un.target);tn.environmentIntensity=.8;tn.fog=new fs("#caa081",.0052);tn.fog.color.setRGB(.66,.55,.435);var ux=new kt,Yr=(i,e,t)=>new Promise((n,r)=>ux.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?Tt:Dt,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Rt.capabilities.getMaxAnisotropy()),n(s)},0,r)),Ff={value:new j(.5,.5,.5)},Nt=null,Dn=null;async function hx(){Nt=await df(Rt,ir,"quai/nuages.webp?v=1"),tn.add(Nt.voute);let i=performance.now(),e=0;for(;!Nt.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Of(),Dn=await mf("quai/vagues.webp?v=1",ir,Nt,Vl[Kr.get("mer")]?Kr.get("mer"):"clapot"),tn.add(Dn.mer),await fx()}var mn=null,Bf={value:0};async function fx(){let i=[0,1,2,3,4,5].map(()=>new j),e=new Uint16Array(2560*4),t=16;for(let m=0;m<t;m++){let S=(m+.5)/t,w=S*S*Math.PI/2,g=Math.cos(w)*S*Math.PI/t*2*Math.PI/160;Rt.readRenderTargetPixels(Nt.cible,0,Math.floor(S*896),2560,1,e);for(let I=0;I<2560;I+=16){let E=(I/2560-.5)*2*Math.PI,d=[Math.sin(E)*Math.cos(w),0,Math.sin(w),0,-Math.cos(E)*Math.cos(w),0],b=[0,1,2].map(B=>Ii.fromHalfFloat(e[I*4+B])*g);d[1]=-d[0],d[5]=-d[4];for(let B=0;B<6;B++)d[B]>0&&(i[B].x+=b[0]*d[B],i[B].y+=b[1]*d[B],i[B].z+=b[2]*d[B])}}let n=new j(.17,.135,.105);for(let m of[0,1,4,5])i[m].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let m of i)m.multiplyScalar(1.02);mn=await yf(Rt,ir,{coque:Kr.get("coque"),cube:i}),Rt.shadowMap.enabled=!0,Rt.shadowMap.type=Ki,Rt.shadowMap.autoUpdate=!1,Rt.shadowMap.needsUpdate=!0;let r=new j(24,3,0);un.target.position.copy(r),un.position.copy(r).addScaledVector(ir,140),un.updateMatrixWorld(),un.target.updateMatrixWorld();let s=new ut().lookAt(un.position,r,new j(0,1,0)).setPosition(un.position).invert(),o=new j(1e9,1e9,1e9),c=o.clone().negate(),a=new j;for(let m of[[-13,75,-1.5,22,-18,1],[nr?-64:-24,46,0,5,0,35]])for(let S=0;S<8;S++)a.set(m[S&1],m[2+(S>>1&1)],m[4+(S>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=un.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),un.shadow.mapSize.set(2048,1024),un.shadow.bias=-6e-4,un.shadow.normalBias=.05,un.shadow.radius=2.2,un.castShadow=!0,tn.traverse(m=>{m.isMesh&&m.material.isMeshStandardMaterial&&(m.receiveShadow=!0)});let u=new li,f=new jt({side:Wt,depthWrite:!1,vertexShader:Nt.dome.vertexShader,fragmentShader:Nt.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Nt.carte},b:{value:Nt.carte},f:{value:1},s:{value:ir}}}),h=new Ye(Nt.voute.geometry,f);u.add(h);let p=new Ye(new yt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Qt({color:new qe().setRGB(.17,.135,.105)}));u.add(p);let x=Rt.toneMapping;Rt.toneMapping=0;let T=new er(Rt),v=T.fromScene(u,0,.1,900,{size:128}).texture;mn.vitres.material.envMap=v,mn.vitres.material.envMapIntensity=1.25,tn.add(mn.G),Bf.value=1,Dn&&(Dn.m.uniforms.bat.value=1),Rt.toneMapping=x,T.dispose();{let m=await Yr("grain_b",0,$t),S=Kr.get("fond")||"g";S>"f"?vi.add(await Cf({mat:Wr,cube:i,brume:_i,grain:m})):vi.add(await Mf(S==="b"?"b":"a",{leger:xi,cube:i,pieces:mn.pieces.material,brume:_i,grain:m,sansCloture:S>"b",sansRoute:S>"c",sansPins:S>"d",sansVille:S>"e"})),S>"e"&&vi.add(await Rf({mat:Wr,cube:i,brume:_i,grain:m})),S>"d"&&vi.add(await Tf({mat:Wr,leger:xi,cube:i,brume:_i,grain:m,temps:Zr})),S>"c"&&vi.add(await Af({leger:xi,cube:i,brume:_i,usure:mn.cq,grain:m})),S>"b"&&vi.add(await Sf({leger:xi,cube:i,usure:mn.cq,grain:m})),tn.add(vi),vi.add(await Pf({mat:Wr,cube:i,brume:_i,grain:m})),nr&&(Fi=await Lf({mat:Wr,cube:i,brume:_i,grain:m,temps:Zr,pile:mn.pile}),tn.add(Fi),Dn&&(Dn.m.uniforms.gau.value=1,Dn.m.uniforms.dig.value.forEach((w,g)=>w.set(...Ui[g])))),Rt.shadowMap.needsUpdate=!0}}function Of(){let i=new li,e=new jt({side:Wt,depthWrite:!1,vertexShader:Nt.dome.vertexShader,fragmentShader:Nt.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:ir}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Nt.carte;let t=new Ye(Nt.voute.geometry,e);i.add(t);let n=Rt.toneMapping;Rt.toneMapping=0;let r=new er(Rt),s=r.fromScene(i,0,.1,900,{size:512});Rt.toneMapping=n,tn.environment=s.texture,r.dispose();let o=new j,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Rt.readRenderTargetPixels(Nt.cible,0,Math.floor(u*896),2560,1,c);for(let p=0;p<2560;p+=16)o.x+=Ii.fromHalfFloat(c[p*4])*h,o.y+=Ii.fromHalfFloat(c[p*4+1])*h,o.z+=Ii.fromHalfFloat(c[p*4+2])*h}Ff.value.copy(o).multiplyScalar(tn.environmentIntensity),window.__irr=o}var dx={get value(){return Nt?Nt.dome.uniforms.a.value:null}},px={get value(){return Nt?Nt.dome.uniforms.b.value:null}},mx={get value(){return Nt?Nt.dome.uniforms.f.value:0}},_i=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:dx,cb:px,cf:mx}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},nr=!Kr.has("sans"),Fi=null,Xl=(Kr.get("fond")||"g")>"c"?33.76:1500;async function gx(){let[i,e,t,n,r]=await Promise.all([Yr("sol",1,Ht),Yr("relief",0,Ht),Yr("masque",0,Ht),Yr("grain_b",0,$t),Yr("grain_c",0,$t)]),s=nr?new yt(1592,Xl):new yt(3e3,Xl);s.rotateX(-Math.PI/2),s.translate(nr?704:0,0,Xl/2);let o=s.attributes.uv,c=s.attributes.position;for(let v=0;v<c.count;v++)o.setXY(v,(c.getX(v)+20)/40,1-c.getZ(v)/33);let a=new xt({map:i,roughness:.9,metalness:0});a.onBeforeCompile=v=>{Object.assign(v.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Zr,uIrr:Ff,uBat:Bf}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),_i(v)};{let v=new Ye(s,a);v.renderOrder=7,tn.add(v)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let v=0;v<=1;v++)for(let[m,S]of h)l.push(v?1500:nr?-92:-1500,S,m),f.push(((v?1500:nr?-92:-1500)+20)/40,1-Math.min(1.1,.02-S*.5)/33);let p=h.length;for(let v=0;v<p-1;v++)u.push(v,v+1,p+v,p+v,v+1,p+v+1);let x=new at;x.setAttribute("position",new $e(new Float32Array(l),3)),x.setAttribute("uv",new $e(new Float32Array(f),2)),x.setIndex(u),x.computeVertexNormals();let T=new xt({map:i,roughness:.85,side:2});T.onBeforeCompile=v=>_i(v),tn.add(new Ye(x,T))}var Zr={value:0},Mt={x:0,z:28,a:0,b:-.16,vx:0,vz:0},$r={},Df=0,lc=yi("manche"),zf=yi("bout");function xx(i,e){$r[i.pointerId]=e}Jr.addEventListener("pointerdown",i=>{Jr.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values($r).some(t=>t.g);xx(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(lc.style.left=i.clientX-58+"px",lc.style.top=i.clientY-58+"px",lc.classList.add("on")),yi("mot").classList.remove("on")});Jr.addEventListener("pointermove",i=>{let e=$r[i.pointerId];if(e&&(e.g||(Mt.a-=(i.clientX-e.x)*.0052,Mt.b=Math.max(-1.35,Math.min(.55,Mt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));zf.style.transform=`translate(${t*s}px,${n*s}px)`}});var Gf=i=>{let e=$r[i.pointerId];e&&e.g&&(lc.classList.remove("on"),zf.style.transform=""),delete $r[i.pointerId]};Jr.addEventListener("pointerup",Gf);Jr.addEventListener("pointercancel",Gf);var bn=Math.min(2,devicePixelRatio||1);function Ks(){Rt.setPixelRatio(bn),Rt.setSize(innerWidth,innerHeight,!1),wn.aspect=innerWidth/innerHeight,wn.fov=innerHeight>innerWidth?66:52,wn.updateProjectionMatrix()}addEventListener("resize",Ks);Ks();var vi=new Et;function vx(){let i=wn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*wn.aspect),t=Math.abs(Mt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(Mt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;vi.visible=o,mn&&(mn.G.visible=c||Mt.z<4),Dn&&(Dn.mer.visible=c)}function Kl(i){let e=0,t=0;for(let u of Object.values($r))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,p=Math.hypot(f,h);if(p>6){let x=Math.min(1,(p-6)/40)/p;e=f*x,t=h*x}}let n=Math.cos(Mt.a),r=Math.sin(Mt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s,a=1-Math.exp(-i*9);if(Mt.vx+=(o-Mt.vx)*a,Mt.vz+=(c-Mt.vz)*a,Mt.x=Math.max(nr?-19.9:-19.5,Math.min(19.5,Mt.x+Mt.vx*i)),Mt.z=Math.max(.45,Math.min(32.5,Mt.z+Mt.vz*i)),mn)for(let u of mn.BO){let f=Mt.x-u,h=Mt.z-.78,p=Math.hypot(f,h)||.001;p<.72&&(Mt.x=u+f/p*.72,Mt.z=Math.max(.45,.78+h/p*.72))}let l=Math.hypot(Mt.vx,Mt.vz);Df+=l*i*4.3,wn.position.set(Mt.x,1.66+Math.sin(Df*2)*.012*Math.min(1,l),Mt.z),wn.rotation.set(Mt.b,Mt.a,0,"YXZ"),window.__pret&&vx()}var Nf=0,qs=0,Ys=0,uc=0,Zs=0,fc=!1,hc=5,Xs=0,Yl=3,Uf=bn,ql=Math.min(1.15,bn);function kf(i){if(Yl>0){Yl--;return}Xs>0&&Xs--,i<53?(Zs=0,++uc>1&&(uc=0,Xs>0?(hc=Math.min(600,hc*4),Xs=0,bn=Math.max(ql,bn-.1),Ks()):fc?bn>ql&&(bn=Math.max(ql,bn-.2),Ks()):fc=!0)):(uc=0,i>=57&&bn<Uf-.01?++Zs>=hc&&(Zs=0,Xs=5,bn=Math.min(Uf,bn+.1),Ks()):Zs=0)}document.addEventListener("visibilitychange",()=>{Yl=2,uc=Zs=qs=Ys=0});function Jl(i){let e=(i-Nf)/1e3||0,t=Math.min(.05,e);if(Nf=i,Zr.value+=t,Kl(t),Fi&&Fi.userData.vit(Zr.value,wn),Dn&&(Dn.m.uniforms.t.value=Zr.value),Nt&&(Nt.avance(t),(!fc||qs&1)&&Nt.carreau()),Rt.render(tn,wn),e<1&&(qs++,Ys+=e),Ys>1){let n=qs/Ys;yi("ips").textContent=Math.round(n)+" images/s \xB7 "+bn.toFixed(1),kf(n),qs=Ys=0}Zl||requestAnimationFrame(Jl)}var Zl=0;Promise.all([gx(),hx()]).then(()=>{Kl(0),Rt.render(tn,wn),Fi&&(Fi.userData.allege(),cc(mn.pieces)),yi("mot").classList.add("on"),setTimeout(()=>yi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(Jl)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();yi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",yi("mot").classList.add("on")});window.__q={bat:()=>mn,regle(i){return kf(i),[+bn.toFixed(2),fc,hc]},mer:()=>Dn,J:Mt,cam:wn,ciel:()=>Nt,sc:tn,so:un,gl:Rt,ambiance:Of,voir(i,e,t,n){Zl=1,Object.assign(Mt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),Kl(0),Fi&&Fi.userData.vit(2.5,wn),Rt.render(tn,wn)},info:Rt.info,reprend(){Zl=0,requestAnimationFrame(Jl)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
