var Hu=0,Qc=1,Wu=2;var Ki=1,Xu=2,Nr=3,Li=0,Wt=1,Yt=2,pi=0,Ur=1,Ji=2,jc=3,el=4,qu=5;var $i=100,Yu=101,Zu=102,Ku=103,Ju=104,$u=200,Qu=201,ju=202,eh=203,tl=204,nl=205,th=206,nh=207,ih=208,rh=209,sh=210,oh=211,ah=212,ch=213,lh=214,Po=0,Io=1,Lo=2,yr=3,Do=4,No=5,Uo=6,Fo=7,ha=0,uh=1,hh=2,$n=0,il=1,rl=2,sl=3,ol=4,al=5,Is=6,cl=7;var ll=300,mi=301,Di=302,Ls=303,Ds=304,$t=1e3,Tn=1001,Ht=1002,Bt=1003,fa=1004;var ul=1005;var Gt=1006,fh=1007;var gi=1008;var en=1009,hl=1010,fl=1011,Fr=1012,da=1013,Hn=1014,pn=1015,Mn=1016,pa=1017,ma=1018,Qi=1020,dl=35902,pl=35899,ml=1021,gl=1022,Sn=1023,Zn=1026,Qn=1027,Br=1028,ga=1029,Ni=1030,xa=1031;var va=1033,Ns=33776,Us=33777,Fs=33778,Bs=33779,_a=35840,ya=35841,Ma=35842,Sa=35843,ba=36196,wa=37492,Aa=37496,Ta=37488,Ea=37489,Os=37490,Ra=37491,Ca=37808,Pa=37809,Ia=37810,La=37811,Da=37812,Na=37813,Ua=37814,Fa=37815,Ba=37816,Oa=37817,za=37818,Ga=37819,ka=37820,Va=37821,Ha=36492,Wa=36494,Xa=36495,qa=36283,Ya=36284,zs=36285,Za=36286;var cs=2300,Bo=2301,Eo=2302,Vc=2303,Hc=2400,Wc=2401,Xc=2402;var dh=3200;var Gs=0,ph=1,Dt="",Tt="srgb",ls="srgb-linear",us="linear",vt="srgb";var Ro=7680;var mh=519,gh=512,xh=513,vh=514,xl=515,_h=516,yh=517,vl=518,_l=519,Mh=35044;var yl="300 es",En=2e3,Mr=2001;function Yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Zf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zf.Float16Array=Float16Array);function Kf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Sr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=Sr("canvas");return i.style.display="block",i}var cu={},br=null;function Ml(...i){let e="THREE."+i.shift();br?br("log",e,...i):console.log(e,...i)}function bh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function it(...i){i=bh(i);let e="THREE."+i.shift();if(br)br("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function nt(...i){i=bh(i);let e="THREE."+i.shift();if(br)br("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Yn(...i){let e=i.join(" ");e in cu||(cu[e]=!0,it(...i))}function wh(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ah={[Po]:Po,[Lo]:Uo,[Do]:Do,[yr]:No,[Io]:Io,[Uo]:Lo,[Fo]:Fo,[No]:yr},Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var mc=Math.PI/180,Oo=180/Math.PI;function Or(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function Jf(i,e){return(i%e+e)%e}function gc(i,e,t){return(1-t)*i+t*e}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $f(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],p=n[r+3],f=s[o+0],g=s[o+1],v=s[o+2],T=s[o+3];if(p!==T||a!==f||l!==g||u!==v){let x=a*f+l*g+u*v+p*T;x<0&&(f=-f,g=-g,v=-v,T=-T,x=-x);let h=1-c;if(x<.9995){let b=Math.acos(x),R=Math.sin(b);h=Math.sin(h*b)/R,c=Math.sin(c*b)/R,a=a*h+f*c,l=l*h+g*c,u=u*h+v*c,p=p*h+T*c}else{a=a*h+f*c,l=l*h+g*c,u=u*h+v*c,p=p*h+T*c;let b=1/Math.sqrt(a*a+l*l+u*u+p*p);a*=b,l*=b,u*=b,p*=b}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],p=s[o],f=s[o+1],g=s[o+2],v=s[o+3];return e[t]=c*v+u*p+a*g-l*f,e[t+1]=a*v+u*f+l*p-c*g,e[t+2]=l*v+u*g+c*f-a*p,e[t+3]=u*v-c*p-a*f-l*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),p=c(s/2),f=a(n/2),g=a(r/2),v=a(s/2);switch(o){case"XYZ":this._x=f*u*p+l*g*v,this._y=l*g*p-f*u*v,this._z=l*u*v+f*g*p,this._w=l*u*p-f*g*v;break;case"YXZ":this._x=f*u*p+l*g*v,this._y=l*g*p-f*u*v,this._z=l*u*v-f*g*p,this._w=l*u*p+f*g*v;break;case"ZXY":this._x=f*u*p-l*g*v,this._y=l*g*p+f*u*v,this._z=l*u*v+f*g*p,this._w=l*u*p-f*g*v;break;case"ZYX":this._x=f*u*p-l*g*v,this._y=l*g*p+f*u*v,this._z=l*u*v-f*g*p,this._w=l*u*p+f*g*v;break;case"YZX":this._x=f*u*p+l*g*v,this._y=l*g*p+f*u*v,this._z=l*u*v-f*g*p,this._w=l*u*p-f*g*v;break;case"XZY":this._x=f*u*p-l*g*v,this._y=l*g*p-f*u*v,this._z=l*u*v+f*g*p,this._w=l*u*p+f*g*v;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],p=t[10],f=n+c+p;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-a)*g,this._y=(s-l)*g,this._z=(o-r)*g}else if(n>c&&n>p){let g=2*Math.sqrt(1+n-c-p);this._w=(u-a)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+l)/g}else if(c>p){let g=2*Math.sqrt(1+c-n-p);this._w=(s-l)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(a+u)/g}else{let g=2*Math.sqrt(1+p-n-c);this._w=(o-r)/g,this._x=(s+l)/g,this._y=(a+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),p=2*(s*n-o*t);return this.x=t+a*l+o*p-c*u,this.y=n+a*u+c*l-s*p,this.z=r+a*p+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return xc.copy(this).projectOnVector(e),this.sub(xc)}reflect(e){return this.sub(xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xc=new j,lu=new Ut,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],p=n[7],f=n[2],g=n[5],v=n[8],T=r[0],x=r[3],h=r[6],b=r[1],R=r[4],S=r[7],P=r[2],E=r[5],m=r[8];return s[0]=o*T+c*b+a*P,s[3]=o*x+c*R+a*E,s[6]=o*h+c*S+a*m,s[1]=l*T+u*b+p*P,s[4]=l*x+u*R+p*E,s[7]=l*h+u*S+p*m,s[2]=f*T+g*b+v*P,s[5]=f*x+g*R+v*E,s[8]=f*h+g*S+v*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],p=u*o-c*l,f=c*a-u*s,g=l*s-o*a,v=t*p+n*f+r*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=p*T,e[1]=(r*l-u*n)*T,e[2]=(c*n-r*o)*T,e[3]=f*T,e[4]=(u*t-r*a)*T,e[5]=(r*s-c*t)*T,e[6]=g*T,e[7]=(n*a-l*t)*T,e[8]=(o*t-n*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Yn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(e,t)),this}rotate(e){return Yn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-e)),this}translate(e,t){return Yn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vc=new st,uu=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hu=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jf(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=ci(r.r),r.g=ci(r.g),r.b=ci(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Dt?us:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:e,whitePoint:n,transfer:us,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:uu,fromXYZ:hu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),i}var pt=jf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function _r(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rr,zo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{rr===void 0&&(rr=Sr("canvas")),rr.width=e.width,rr.height=e.height;let r=rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=rr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Sr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ci(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ci(t[n]/255)*255):t[n]=ci(t[n]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ed=0,wr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=Or(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(_c(r[o].image)):s.push(_c(r[o]))}else s=_c(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function _c(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var td=0,yc=new j,an=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Tn,r=Tn,s=Gt,o=gi,c=Sn,a=en,l=i.DEFAULT_ANISOTROPY,u=Dt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=Or(),this.name="",this.source=new wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ll)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Tn:e.x=e.x<0?0:1;break;case Ht:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Tn:e.y=e.y<0?0:1;break;case Ht:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=ll;an.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],p=a[8],f=a[1],g=a[5],v=a[9],T=a[2],x=a[6],h=a[10];if(Math.abs(u-f)<.01&&Math.abs(p-T)<.01&&Math.abs(v-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(p+T)<.1&&Math.abs(v+x)<.1&&Math.abs(l+g+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,S=(g+1)/2,P=(h+1)/2,E=(u+f)/4,m=(p+T)/4,w=(v+x)/4;return R>S&&R>P?R<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(R),r=E/n,s=m/n):S>P?S<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),n=E/r,s=w/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=m/s,r=w/s),this.set(n,r,s,t),this}let b=Math.sqrt((x-v)*(x-v)+(p-T)*(p-T)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(x-v)/b,this.y=(p-T)/b,this.z=(f-u)/b,this.w=Math.acos((l+g+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new an({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new wr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},dn=class extends Go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qi=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ar=class extends an{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,p,f,g,v,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,p,f,g,v,T,x)}set(e,t,n,r,s,o,c,a,l,u,p,f,g,v,T,x){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=c,h[13]=a,h[2]=l,h[6]=u,h[10]=p,h[14]=f,h[3]=g,h[7]=v,h[11]=T,h[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/sr.setFromMatrixColumn(e,0).length(),s=1/sr.setFromMatrixColumn(e,1).length(),o=1/sr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let f=o*u,g=o*p,v=c*u,T=c*p;t[0]=a*u,t[4]=-a*p,t[8]=l,t[1]=g+v*l,t[5]=f-T*l,t[9]=-c*a,t[2]=T-f*l,t[6]=v+g*l,t[10]=o*a}else if(e.order==="YXZ"){let f=a*u,g=a*p,v=l*u,T=l*p;t[0]=f+T*c,t[4]=v*c-g,t[8]=o*l,t[1]=o*p,t[5]=o*u,t[9]=-c,t[2]=g*c-v,t[6]=T+f*c,t[10]=o*a}else if(e.order==="ZXY"){let f=a*u,g=a*p,v=l*u,T=l*p;t[0]=f-T*c,t[4]=-o*p,t[8]=v+g*c,t[1]=g+v*c,t[5]=o*u,t[9]=T-f*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let f=o*u,g=o*p,v=c*u,T=c*p;t[0]=a*u,t[4]=v*l-g,t[8]=f*l+T,t[1]=a*p,t[5]=T*l+f,t[9]=g*l-v,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let f=o*a,g=o*l,v=c*a,T=c*l;t[0]=a*u,t[4]=T-f*p,t[8]=v*p+g,t[1]=p,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=g*p+v,t[10]=f-T*p}else if(e.order==="XZY"){let f=o*a,g=o*l,v=c*a,T=c*l;t[0]=a*u,t[4]=-p,t[8]=l*u,t[1]=f*p+T,t[5]=o*u,t[9]=g*p-v,t[2]=v*p-g,t[6]=c*u,t[10]=T*p+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nd,e,id)}lookAt(e,t,n){let r=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Si.crossVectors(n,gn),Si.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Si.crossVectors(n,gn)),Si.normalize(),Qs.crossVectors(gn,Si),r[0]=Si.x,r[4]=Qs.x,r[8]=gn.x,r[1]=Si.y,r[5]=Qs.y,r[9]=gn.y,r[2]=Si.z,r[6]=Qs.z,r[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],p=n[5],f=n[9],g=n[13],v=n[2],T=n[6],x=n[10],h=n[14],b=n[3],R=n[7],S=n[11],P=n[15],E=r[0],m=r[4],w=r[8],O=r[12],C=r[1],W=r[5],se=r[9],$=r[13],oe=r[2],H=r[6],V=r[10],X=r[14],D=r[3],L=r[7],N=r[11],ee=r[15];return s[0]=o*E+c*C+a*oe+l*D,s[4]=o*m+c*W+a*H+l*L,s[8]=o*w+c*se+a*V+l*N,s[12]=o*O+c*$+a*X+l*ee,s[1]=u*E+p*C+f*oe+g*D,s[5]=u*m+p*W+f*H+g*L,s[9]=u*w+p*se+f*V+g*N,s[13]=u*O+p*$+f*X+g*ee,s[2]=v*E+T*C+x*oe+h*D,s[6]=v*m+T*W+x*H+h*L,s[10]=v*w+T*se+x*V+h*N,s[14]=v*O+T*$+x*X+h*ee,s[3]=b*E+R*C+S*oe+P*D,s[7]=b*m+R*W+S*H+P*L,s[11]=b*w+R*se+S*V+P*N,s[15]=b*O+R*$+S*X+P*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],p=e[6],f=e[10],g=e[14],v=e[3],T=e[7],x=e[11],h=e[15],b=a*g-l*f,R=c*g-l*p,S=c*f-a*p,P=o*g-l*u,E=o*f-a*u,m=o*p-c*u;return t*(T*b-x*R+h*S)-n*(v*b-x*P+h*E)+r*(v*R-T*P+h*m)-s*(v*S-T*E+x*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],p=e[9],f=e[10],g=e[11],v=e[12],T=e[13],x=e[14],h=e[15],b=t*c-n*o,R=t*a-r*o,S=t*l-s*o,P=n*a-r*c,E=n*l-s*c,m=r*l-s*a,w=u*T-p*v,O=u*x-f*v,C=u*h-g*v,W=p*x-f*T,se=p*h-g*T,$=f*h-g*x,oe=b*$-R*se+S*W+P*C-E*O+m*w;if(oe===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/oe;return e[0]=(c*$-a*se+l*W)*H,e[1]=(r*se-n*$-s*W)*H,e[2]=(T*m-x*E+h*P)*H,e[3]=(f*E-p*m-g*P)*H,e[4]=(a*C-o*$-l*O)*H,e[5]=(t*$-r*C+s*O)*H,e[6]=(x*S-v*m-h*R)*H,e[7]=(u*m-f*S+g*R)*H,e[8]=(o*se-c*C+l*w)*H,e[9]=(n*C-t*se-s*w)*H,e[10]=(v*E-T*S+h*b)*H,e[11]=(p*S-u*E-g*b)*H,e[12]=(c*O-o*W-a*w)*H,e[13]=(t*W-n*O+r*w)*H,e[14]=(T*R-v*P-x*b)*H,e[15]=(u*P-p*R+f*b)*H,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,p=c+c,f=s*l,g=s*u,v=s*p,T=o*u,x=o*p,h=c*p,b=a*l,R=a*u,S=a*p,P=n.x,E=n.y,m=n.z;return r[0]=(1-(T+h))*P,r[1]=(g+S)*P,r[2]=(v-R)*P,r[3]=0,r[4]=(g-S)*E,r[5]=(1-(f+h))*E,r[6]=(x+b)*E,r[7]=0,r[8]=(v+R)*m,r[9]=(x-b)*m,r[10]=(1-(f+T))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=sr.set(r[0],r[1],r[2]).length(),c=sr.set(r[4],r[5],r[6]).length(),a=sr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Un.copy(this);let l=1/o,u=1/c,p=1/a;return Un.elements[0]*=l,Un.elements[1]*=l,Un.elements[2]*=l,Un.elements[4]*=u,Un.elements[5]*=u,Un.elements[6]*=u,Un.elements[8]*=p,Un.elements[9]*=p,Un.elements[10]*=p,t.setFromRotationMatrix(Un),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=En,a=!1){let l=this.elements,u=2*s/(t-e),p=2*s/(n-r),f=(t+e)/(t-e),g=(n+r)/(n-r),v,T;if(a)v=s/(o-s),T=o*s/(o-s);else if(c===En)v=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(c===Mr)v=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=p,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=En,a=!1){let l=this.elements,u=2/(t-e),p=2/(n-r),f=-(t+e)/(t-e),g=-(n+r)/(n-r),v,T;if(a)v=1/(o-s),T=o/(o-s);else if(c===En)v=-2/(o-s),T=-(o+s)/(o-s);else if(c===Mr)v=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=p,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},sr=new j,Un=new ut,nd=new j(0,0,0),id=new j(1,1,1),Si=new j,Qs=new j,gn=new j,fu=new ut,du=new Ut,Rn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],p=r[2],f=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,g),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(c,g));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rd=0,pu=new j,or=new Ut,ni=new ut,js=new j,jr=new j,sd=new j,od=new Ut,mu=new j(1,0,0),gu=new j(0,1,0),xu=new j(0,0,1),vu={type:"added"},ad={type:"removed"},ar={type:"childadded",child:null},Mc={type:"childremoved",child:null},Sc=!0,bc=!0,vn=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=Or(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Rn,n=new Ut,r=new j(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ut},normalMatrix:{value:new st}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=Sc,this.matrixWorldAutoUpdate=bc,this.matrixWorldNeedsUpdate=!1,this.layers=new hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.multiply(or),this}rotateOnWorldAxis(e,t){return or.setFromAxisAngle(e,t),this.quaternion.premultiply(or),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?js.copy(e):js.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(jr,js,this.up):ni.lookAt(js,jr,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),or.setFromRotationMatrix(ni),this.quaternion.premultiply(or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vu),ar.child=e,this.dispatchEvent(ar),ar.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ad),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vu),ar.child=e,this.dispatchEvent(ar),ar.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,sd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,od,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let p=a[l];s(e.shapes,p)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),p=o(e.shapes),f=o(e.skeletons),g=o(e.animations),v=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Yn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bc=e}};vn.DEFAULT_UP=new j(0,1,0);var Et=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cd={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),h=this._getHandJoint(l,T);x!==null&&(h.matrix.fromArray(x.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=x.radius),h.visible=x!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],f=u.position.distanceTo(p.position),g=.02,v=.005;l.inputState.pinching&&f>g+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=g-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(cd)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=Jf(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=wc(o,s,e+1/3),this.g=wc(o,s,e),this.b=wc(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Tt){function n(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){let n=Th[e.toLowerCase()];return n!==void 0?this.setHex(n,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ci(e.r),this.g=ci(e.g),this.b=ci(e.b),this}copyLinearToSRGB(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return pt.workingToColorSpace(on.copy(this),e),Math.round(ht(on.r*255,0,255))*65536+Math.round(ht(on.g*255,0,255))*256+Math.round(ht(on.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(on.copy(this),t);let n=on.r,r=on.g,s=on.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let p=o-c;switch(l=u<=.5?p/(o+c):p/(2-o-c),o){case n:a=(r-s)/p+(r<s?6:0);break;case r:a=(s-n)/p+2;break;case s:a=(n-r)/p+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Tt){pt.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,r=on.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Fn),this.setHSL(Fn.h+e,Fn.s+t,Fn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fn),e.getHSL(Gi),Fn.s===0&&(Fn.h=Gi.h),Gi.s===0&&(Gi.h=Fn.h);let n=gc(Fn.h,Gi.h,t),r=gc(Fn.s,Gi.s,t),s=gc(Fn.l,Gi.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Xe;Xe.NAMES=Th;var fs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var li=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Bn=new j,ii=new j,Ac=new j,ri=new j,cr=new j,lr=new j,_u=new j,Tc=new j,Ec=new j,Rc=new j,Cc=new St,Pc=new St,Ic=new St,ds=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Bn.subVectors(e,t),r.cross(Bn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Bn.subVectors(r,t),ii.subVectors(n,t),Ac.subVectors(e,t);let o=Bn.dot(Bn),c=Bn.dot(ii),a=Bn.dot(Ac),l=ii.dot(ii),u=ii.dot(Ac),p=o*l-c*c;if(p===0)return s.set(0,0,0),null;let f=1/p,g=(l*a-c*u)*f,v=(o*u-c*a)*f;return s.set(1-g-v,v,g)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,ri)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ri.x),a.addScaledVector(o,ri.y),a.addScaledVector(c,ri.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return Cc.setScalar(0),Pc.setScalar(0),Ic.setScalar(0),Cc.fromBufferAttribute(e,t),Pc.fromBufferAttribute(e,n),Ic.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Cc,s.x),o.addScaledVector(Pc,s.y),o.addScaledVector(Ic,s.z),o}static isFrontFacing(e,t,n,r){return Bn.subVectors(n,t),ii.subVectors(e,t),Bn.cross(ii).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Bn.cross(ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;cr.subVectors(r,n),lr.subVectors(s,n),Tc.subVectors(e,n);let a=cr.dot(Tc),l=lr.dot(Tc);if(a<=0&&l<=0)return t.copy(n);Ec.subVectors(e,r);let u=cr.dot(Ec),p=lr.dot(Ec);if(u>=0&&p<=u)return t.copy(r);let f=a*p-u*l;if(f<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(cr,o);Rc.subVectors(e,s);let g=cr.dot(Rc),v=lr.dot(Rc);if(v>=0&&g<=v)return t.copy(s);let T=g*l-a*v;if(T<=0&&l>=0&&v<=0)return c=l/(l-v),t.copy(n).addScaledVector(lr,c);let x=u*v-g*p;if(x<=0&&p-u>=0&&g-v>=0)return _u.subVectors(s,r),c=(p-u)/(p-u+(g-v)),t.copy(r).addScaledVector(_u,c);let h=1/(x+T+f);return o=T*h,c=f*h,t.copy(n).addScaledVector(cr,o).addScaledVector(lr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,On):On.fromBufferAttribute(s,o),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(es),to.subVectors(this.max,es),ur.subVectors(e.a,es),hr.subVectors(e.b,es),fr.subVectors(e.c,es),!Lc(ld,ur,hr,fr,to)))return!1;bi.subVectors(hr,ur),wi.subVectors(fr,hr),ki.subVectors(ur,fr);let t=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-ki.z,ki.y,bi.z,0,-bi.x,wi.z,0,-wi.x,ki.z,0,-ki.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-ki.y,ki.x,0];return Lc(t,ur,hr,fr,to)?(no.crossVectors(bi,wi),t=[no.x,no.y,no.z],Lc(t,ur,hr,fr,to)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(On).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},si=[new j,new j,new j,new j,new j,new j,new j,new j],On=new j,eo=new Jn,ur=new j,hr=new j,fr=new j,bi=new j,wi=new j,ki=new j,es=new j,to=new j,no=new j,Vi=new j,ld=[1,0,0,0,1,0,0,0,1];function Lc(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Vi.fromArray(i,s);let c=r.x*Math.abs(Vi.x)+r.y*Math.abs(Vi.y)+r.z*Math.abs(Vi.z),a=e.dot(Vi),l=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Vt=new j,io=new Ee,ud=0,$e=class extends Kn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ud++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=pn,this.version=0,this._normalizationScale=e!==void 0?Sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix3(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$f(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qf(e,this.array)}};var Er=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Rr=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},hd=new Jn,ts=new j,Dc=new j,Ti=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hd.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ts.subVectors(e,this.center);let t=ts.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ts,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ts.copy(e.center).add(Dc)),this.expandByPoint(ts.copy(e.center).sub(Dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fd=0,An=new ut,Nc=new vn,dr=new j,xn=new Jn,ns=new Jn,Xn=new j,ro=new j,so=new j,at=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Or(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?Rr:Er)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];xn.setFromBufferAttribute(s),this.morphTargetsRelative?(ro.addVectors(this.boundingBox.min,xn.min),so.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ro),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];ns.setFromBufferAttribute(c),this.morphTargetsRelative?(ro.addVectors(xn.min,ns.min),so.addVectors(xn.max,ns.max),xn.expandByPoint(ro),xn.expandByPoint(so)):(xn.expandByPoint(ns.min),xn.expandByPoint(ns.max))}xn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Xn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Xn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Xn.fromBufferAttribute(c,l),a&&(dr.fromBufferAttribute(e,l),Xn.add(dr)),r=Math.max(r,n.distanceToSquared(Xn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let O=0;O<n.count;O++)c[O]=new j,a[O]=new j;let u=new j,p=new j,f=new j,g=new Ee,v=new Ee,T=new Ee,x=new j,h=new j;function b(O,C,W){l[O]=l[C]=l[W]=1,u.fromBufferAttribute(n,O),p.fromBufferAttribute(n,C),f.fromBufferAttribute(n,W),g.fromBufferAttribute(s,O),v.fromBufferAttribute(s,C),T.fromBufferAttribute(s,W),p.sub(u),f.sub(u),v.sub(g),T.sub(g);let se=1/(v.x*T.y-T.x*v.y);isFinite(se)&&(x.copy(p).multiplyScalar(T.y).addScaledVector(f,-v.y).multiplyScalar(se),h.copy(f).multiplyScalar(v.x).addScaledVector(p,-T.x).multiplyScalar(se),c[O].add(x),c[C].add(x),c[W].add(x),a[O].add(h),a[C].add(h),a[W].add(h))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let O=0,C=R.length;O<C;++O){let W=R[O],se=W.start,$=W.count;for(let oe=se,H=Math.min(e.count,se+$);oe<H;oe+=3)b(e.getX(oe+0),e.getX(oe+1),e.getX(oe+2))}let S=new j,P=new j,E=new j,m=new j;function w(O){E.fromBufferAttribute(r,O),m.copy(E);let C=c[O];S.copy(C),S.sub(E.multiplyScalar(E.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(m.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(m,S).normalize()),P.crossVectors(m,C);let se=P.dot(a[O])<0?-1:1;o.setXYZW(O,S.x,S.y,S.z,se)}for(let O=0,C=n.count;O<C;++O)l[O]&&w(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,g=n.count;f<g;f++)n.setXYZ(f,0,0,0);let r=new j,s=new j,o=new j,c=new j,a=new j,l=new j,u=new j,p=new j;if(e)for(let f=0,g=e.count;f<g;f+=3){let v=e.getX(f+0),T=e.getX(f+1),x=e.getX(f+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,x),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),c.fromBufferAttribute(n,v),a.fromBufferAttribute(n,T),l.fromBufferAttribute(n,x),c.add(u),a.add(u),l.add(u),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(T,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,g=t.count;f<g;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xn.fromBufferAttribute(e,t),Xn.normalize(),e.setXYZ(t,Xn.x,Xn.y,Xn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,p=c.normalized,f=new l.constructor(a.length*u),g=0,v=0;for(let T=0,x=a.length;T<x;T++){c.isInterleavedBufferAttribute?g=a[T]*c.data.stride+c.offset:g=a[T]*u;for(let h=0;h<u;h++)f[v++]=l[g++]}return new $e(f,u,p)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,p=l.length;u<p;u++){let f=l[u],g=e(f,n);a.push(g)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let p=0,f=l.length;p<f;p++){let g=l[p];u.push(g.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],p=s[l];for(let f=0,g=p.length;f<g;f++)u.push(p[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Uc=new j,dd=new j,pd=new st,zn=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Uc.subVectors(n,t).cross(dd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Uc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||pd.getNormalMatrix(e),r=this.coplanarPoint(Uc).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},md=0,ui=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Or(),this.name="",this.type="Material",this.blending=Ur,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=$i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ro,this.stencilZFail=Ro,this.stencilZPass=Ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var oi=new j,Fc=new j,oo=new j,ao=new j,ko=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(oi.copy(this.origin).addScaledVector(this.direction,t),oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Fc.copy(e).add(t).multiplyScalar(.5),oo.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(Fc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(oo),c=ao.dot(this.direction),a=-ao.dot(oo),l=ao.lengthSq(),u=Math.abs(1-o*o),p,f,g,v;if(u>0)if(p=o*a-c,f=o*c-a,v=s*u,p>=0)if(f>=-v)if(f<=v){let T=1/u;p*=T,f*=T,g=p*(p+o*f+2*c)+f*(o*p+f+2*a)+l}else f=s,p=Math.max(0,-(o*f+c)),g=-p*p+f*(f+2*a)+l;else f=-s,p=Math.max(0,-(o*f+c)),g=-p*p+f*(f+2*a)+l;else f<=-v?(p=Math.max(0,-(-o*s+c)),f=p>0?-s:Math.min(Math.max(-s,-a),s),g=-p*p+f*(f+2*a)+l):f<=v?(p=0,f=Math.min(Math.max(-s,-a),s),g=f*(f+2*a)+l):(p=Math.max(0,-(o*s+c)),f=p>0?s:Math.min(Math.max(-s,-a),s),g=-p*p+f*(f+2*a)+l);else f=o>0?-s:s,p=Math.max(0,-(o*f+c)),g=-p*p+f*(f+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Fc).addScaledVector(oo,f),g}intersectSphere(e,t){if(e.radius<0)return null;oi.subVectors(e.center,this.origin);let n=oi.dot(this.direction),r=oi.dot(oi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),p>=0?(c=(e.min.z-f.z)*p,a=(e.max.z-f.z)*p):(c=(e.max.z-f.z)*p,a=(e.min.z-f.z)*p),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,oi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,p=e.x-o.x,f=e.y-o.y,g=e.z-o.z,v=t.x-o.x,T=t.y-o.y,x=t.z-o.z,h=n.x-o.x,b=n.y-o.y,R=n.z-o.z,S=Math.abs(a),P=Math.abs(l),E=Math.abs(u),m,w,O,C,W,se,$,oe,H,V,X,D;if(S>=P&&S>=E?(O=a,se=p,H=v,D=h,a>=0?(m=l,w=u,C=f,W=g,$=T,oe=x,V=b,X=R):(m=u,w=l,C=g,W=f,$=x,oe=T,V=R,X=b)):P>=E?(O=l,se=f,H=T,D=b,l>=0?(m=u,w=a,C=g,W=p,$=x,oe=v,V=R,X=h):(m=a,w=u,C=p,W=g,$=v,oe=x,V=h,X=R)):(O=u,se=g,H=x,D=R,u>=0?(m=a,w=l,C=p,W=f,$=v,oe=T,V=h,X=b):(m=l,w=a,C=f,W=p,$=T,oe=v,V=b,X=h)),O===0)return null;let L=m/O,N=w/O,ee=1/O,Y=C-L*se,he=W-N*se,G=$-L*H,z=oe-N*H,ae=V-L*D,de=X-N*D,F=ae*z-de*G,q=Y*de-he*ae,re=G*he-z*Y;if(r){if(F<0||q<0||re<0)return null}else if((F<0||q<0||re<0)&&(F>0||q>0||re>0))return null;let te=F+q+re;if(te===0)return null;let fe=ee*(F*se+q*H+re*D);return(te>0?fe<0:fe>0)?null:this.at(fe/te,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new ut,Hi=new ko,co=new Ti,Mu=new j,lo=new j,uo=new j,ho=new j,Su=new j,bu=new j,wu=new j,fo=new Ee,po=new Ee,mo=new Ee,Bc=new St,go=new St,Au=new j,xo=new j,qe=class extends vn{constructor(e=new at,t=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){go.setScalar(0);for(let l=0,u=o.length;l<u;l++){let p=a[l];p!==0&&(Bc.fromBufferAttribute(o[l],t),c?go.addScaledVector(Bc,p):go.addScaledVector(Bc.sub(n),p))}n.add(go)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),Hi.copy(e.ray).recast(e.near),!(co.containsPoint(Hi.origin)===!1&&(Hi.intersectSphere(co,Mu)===null||Hi.origin.distanceToSquared(Mu)>(e.far-e.near)**2))&&(yu.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&Hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,f=s.groups,g=s.drawRange;if(c!==null)if(Array.isArray(o))for(let v=0,T=f.length;v<T;v++){let x=f[v],h=o[x.materialIndex],b=Math.max(x.start,g.start),R=Math.min(c.count,Math.min(x.start+x.count,g.start+g.count));for(let S=b,P=R;S<P;S+=3){let E=c.getX(S),m=c.getX(S+1),w=c.getX(S+2);r=vo(this,h,e,n,l,u,p,E,m,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,g.start),T=Math.min(c.count,g.start+g.count);for(let x=v,h=T;x<h;x+=3){let b=c.getX(x),R=c.getX(x+1),S=c.getX(x+2);r=vo(this,o,e,n,l,u,p,b,R,S),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,T=f.length;v<T;v++){let x=f[v],h=o[x.materialIndex],b=Math.max(x.start,g.start),R=Math.min(a.count,Math.min(x.start+x.count,g.start+g.count));for(let S=b,P=R;S<P;S+=3){let E=S,m=S+1,w=S+2;r=vo(this,h,e,n,l,u,p,E,m,w),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,g.start),T=Math.min(a.count,g.start+g.count);for(let x=v,h=T;x<h;x+=3){let b=x,R=x+1,S=x+2;r=vo(this,o,e,n,l,u,p,b,R,S),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function gd(i,e,t,n,r,s,o,c){let a;if(e.side===Wt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Li,c),a===null)return null;xo.copy(c),xo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xo);return l<t.near||l>t.far?null:{distance:l,point:xo.clone(),object:i}}function vo(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,lo),i.getVertexAttribute("position",a,uo),i.getVertexAttribute("position",l,ho);let u=gd(i,e,t,n,lo,uo,ho,Au);if(u){let p=new j;ds.getBarycoord(Au,lo,uo,ho,p),r&&(i.getVertexAttribute("uv",c,fo),i.getVertexAttribute("uv",a,po),i.getVertexAttribute("uv",l,mo),u.uv=new Ee().addScaledVector(fo,p.x).addScaledVector(po,p.y).addScaledVector(mo,p.z)),s&&(i.getVertexAttribute("uv1",c,fo),i.getVertexAttribute("uv1",a,po),i.getVertexAttribute("uv1",l,mo),u.uv1=new Ee().addScaledVector(fo,p.x).addScaledVector(po,p.y).addScaledVector(mo,p.z)),o&&(i.getVertexAttribute("normal",c,Su),i.getVertexAttribute("normal",a,bu),i.getVertexAttribute("normal",l,wu),u.normal=new j().addScaledVector(Su,p.x).addScaledVector(bu,p.y).addScaledVector(wu,p.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:c,b:a,c:l,normal:new j,materialIndex:0};ds.getNormal(lo,uo,ho,f.normal),u.face=f,u.barycoord=p}return u}var ps=class extends an{constructor(e=null,t=1,n=1,r,s,o,c,a,l=Bt,u=Bt,p,f){super(null,o,c,a,l,u,r,s,p,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hi=class extends $e{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pr=new ut,Tu=new ut,_o=[],Eu=new Jn,xd=new ut,is=new qe,rs=new Ti,Gn=class extends qe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,xd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),Eu.copy(e.boundingBox).applyMatrix4(pr),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pr),rs.copy(e.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),e.ray.intersectsSphere(rs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,pr),Tu.multiplyMatrices(n,pr),is.matrixWorld=Tu,is.raycast(e,_o);for(let o=0,c=_o.length;o<c;o++){let a=_o[o];a.instanceId=s,a.object=this,t.push(a)}_o.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ps(new Float32Array(r*this.count),r,this.count,Br,pn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Wi=new Ti,vd=new Ee(.5,.5),yo=new j,Ei=class{constructor(e=new zn,t=new zn,n=new zn,r=new zn,s=new zn,o=new zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=En,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],p=s[5],f=s[6],g=s[7],v=s[8],T=s[9],x=s[10],h=s[11],b=s[12],R=s[13],S=s[14],P=s[15];if(r[0].setComponents(l-o,g-u,h-v,P-b).normalize(),r[1].setComponents(l+o,g+u,h+v,P+b).normalize(),r[2].setComponents(l+c,g+p,h+T,P+R).normalize(),r[3].setComponents(l-c,g-p,h-T,P-R).normalize(),n)r[4].setComponents(a,f,x,S).normalize(),r[5].setComponents(l-a,g-f,h-x,P-S).normalize();else if(r[4].setComponents(l-a,g-f,h-x,P-S).normalize(),t===En)r[5].setComponents(l+a,g+f,h+x,P+S).normalize();else if(t===Mr)r[5].setComponents(a,f,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){Wi.center.set(0,0,0);let t=vd.distanceTo(e.center);return Wi.radius=.7071067811865476+t,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(yo.x=r.normal.x>0?e.max.x:e.min.x,yo.y=r.normal.y>0?e.max.y:e.min.y,yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new ut,Vo=class i{constructor(){this.coordinateSystem=En,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];Ru.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ei),n[r].setFromProjectionMatrix(Ru,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ei),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ms=class extends an{constructor(e=[],t=mi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Cn=class extends an{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fi=class extends an{constructor(e,t,n=Hn,r,s,o,c=Bt,a=Bt,l,u=Zn,p=1){if(u!==Zn&&u!==Qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:p};super(f,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gs=class extends fi{constructor(e,t=Hn,n=mi,r,s,o=Bt,c=Bt,a,l=Zn){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xs=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},bt=class i extends at{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],p=[],f=0,g=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,r,o,2),v("x","z","y",1,-1,e,n,-t,r,o,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(p,2));function v(T,x,h,b,R,S,P,E,m,w,O){let C=S/m,W=P/w,se=S/2,$=P/2,oe=E/2,H=m+1,V=w+1,X=0,D=0,L=new j;for(let N=0;N<V;N++){let ee=N*W-$;for(let Y=0;Y<H;Y++){let he=Y*C-se;L[T]=he*b,L[x]=ee*R,L[h]=oe,l.push(L.x,L.y,L.z),L[T]=0,L[x]=0,L[h]=E>0?1:-1,u.push(L.x,L.y,L.z),p.push(Y/m),p.push(1-N/w),X+=1}}for(let N=0;N<w;N++)for(let ee=0;ee<m;ee++){let Y=f+ee+H*N,he=f+ee+H*(N+1),G=f+(ee+1)+H*(N+1),z=f+(ee+1)+H*N;a.push(Y,he,z),a.push(he,G,z),D+=6}c.addGroup(g,D,O),g+=D,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var et=class i extends at{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],f=[],g=[],v=0,T=[],x=n/2,h=0;b(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(g,2));function b(){let S=new j,P=new j,E=0,m=(t-e)/n;for(let w=0;w<=s;w++){let O=[],C=w/s,W=C*(t-e)+e;for(let se=0;se<=r;se++){let $=se/r,oe=$*a+c,H=Math.sin(oe),V=Math.cos(oe);P.x=W*H,P.y=-C*n+x,P.z=W*V,p.push(P.x,P.y,P.z),S.set(H,m,V).normalize(),f.push(S.x,S.y,S.z),g.push($,1-C),O.push(v++)}T.push(O)}for(let w=0;w<r;w++)for(let O=0;O<s;O++){let C=T[O][w],W=T[O+1][w],se=T[O+1][w+1],$=T[O][w+1];(e>0||O!==0)&&(u.push(C,W,$),E+=3),(t>0||O!==s-1)&&(u.push(W,se,$),E+=3)}l.addGroup(h,E,0),h+=E}function R(S){let P=v,E=new Ee,m=new j,w=0,O=S===!0?e:t,C=S===!0?1:-1;for(let se=1;se<=r;se++)p.push(0,x*C,0),f.push(0,C,0),g.push(.5,.5),v++;let W=v;for(let se=0;se<=r;se++){let oe=se/r*a+c,H=Math.cos(oe),V=Math.sin(oe);m.x=O*V,m.y=x*C,m.z=O*H,p.push(m.x,m.y,m.z),f.push(0,C,0),E.x=H*.5+.5,E.y=V*.5*C+.5,g.push(E.x,E.y),v++}for(let se=0;se<r;se++){let $=P+se,oe=W+se;S===!0?u.push(oe,oe+1,$):u.push(oe+1,oe,$),w+=3}l.addGroup(h,w,S===!0?1:2),h+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ho=class i extends at{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(s.slice(),3)),this.setAttribute("uv",new _t(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let R=new j,S=new j,P=new j;for(let E=0;E<t.length;E+=3)g(t[E+0],R),g(t[E+1],S),g(t[E+2],P),a(R,S,P,b)}function a(b,R,S,P){let E=P+1,m=[];for(let w=0;w<=E;w++){m[w]=[];let O=b.clone().lerp(S,w/E),C=R.clone().lerp(S,w/E),W=E-w;for(let se=0;se<=W;se++)se===0&&w===E?m[w][se]=O:m[w][se]=O.clone().lerp(C,se/W)}for(let w=0;w<E;w++)for(let O=0;O<2*(E-w)-1;O++){let C=Math.floor(O/2);O%2===0?(f(m[w][C+1]),f(m[w+1][C]),f(m[w][C])):(f(m[w][C+1]),f(m[w+1][C+1]),f(m[w+1][C]))}}function l(b){let R=new j;for(let S=0;S<s.length;S+=3)R.x=s[S+0],R.y=s[S+1],R.z=s[S+2],R.normalize().multiplyScalar(b),s[S+0]=R.x,s[S+1]=R.y,s[S+2]=R.z}function u(){let b=new j;for(let R=0;R<s.length;R+=3){b.x=s[R+0],b.y=s[R+1],b.z=s[R+2];let S=x(b)/2/Math.PI+.5,P=h(b)/Math.PI+.5;o.push(S,1-P)}v(),p()}function p(){for(let b=0;b<o.length;b+=6){let R=o[b+0],S=o[b+2],P=o[b+4],E=Math.max(R,S,P),m=Math.min(R,S,P);E>.9&&m<.1&&(R<.2&&(o[b+0]+=1),S<.2&&(o[b+2]+=1),P<.2&&(o[b+4]+=1))}}function f(b){s.push(b.x,b.y,b.z)}function g(b,R){let S=b*3;R.x=e[S+0],R.y=e[S+1],R.z=e[S+2]}function v(){let b=new j,R=new j,S=new j,P=new j,E=new Ee,m=new Ee,w=new Ee;for(let O=0,C=0;O<s.length;O+=9,C+=6){b.set(s[O+0],s[O+1],s[O+2]),R.set(s[O+3],s[O+4],s[O+5]),S.set(s[O+6],s[O+7],s[O+8]),E.set(o[C+0],o[C+1]),m.set(o[C+2],o[C+3]),w.set(o[C+4],o[C+5]),P.copy(b).add(R).add(S).divideScalar(3);let W=x(P);T(E,C+0,b,W),T(m,C+2,R,W),T(w,C+4,S,W)}}function T(b,R,S,P){P<0&&b.x===1&&(o[R]=b.x-1),S.x===0&&S.z===0&&(o[R]=P/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function h(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var _n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],f=n[r+1]-u,g=(o-u)/f;return(r+g)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Ee:new j);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new j,r=[],s=[],o=[],c=new j,a=new ut;for(let g=0;g<=e;g++){let v=g/e;r[g]=this.getTangentAt(v,new j)}s[0]=new j,o[0]=new j;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),f<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),c.crossVectors(r[g-1],r[g]),c.length()>Number.EPSILON){c.normalize();let v=Math.acos(ht(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(a.makeRotationAxis(c,v))}o[g].crossVectors(r[g],s[g])}if(t===!0){let g=Math.acos(ht(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(g=-g);for(let v=1;v<=e;v++)s[v].applyMatrix4(a.makeRotationAxis(r[v],g*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Cr=class extends _n{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Ee){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=a-this.aX,g=l-this.aY;a=f*u-g*p+this.aX,l=f*p+g*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wo=class extends Cr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bl(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,p){let f=(o-s)/l-(c-s)/(l+u)+(c-o)/u,g=(c-o)/u-(a-o)/(u+p)+(a-c)/p;f*=u,g*=u,r(o,c,f,g)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Cu=new j,Pu=new j,Oc=new bl,zc=new bl,Gc=new bl,Pn=class extends _n{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new j){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Pu.subVectors(r[0],r[1]).add(r[0]),l=Pu);let p=r[c%s],f=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Cu.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(p),g),T=Math.pow(p.distanceToSquared(f),g),x=Math.pow(f.distanceToSquared(u),g);T<1e-4&&(T=1),v<1e-4&&(v=T),x<1e-4&&(x=T),Oc.initNonuniformCatmullRom(l.x,p.x,f.x,u.x,v,T,x),zc.initNonuniformCatmullRom(l.y,p.y,f.y,u.y,v,T,x),Gc.initNonuniformCatmullRom(l.z,p.z,f.z,u.z,v,T,x)}else this.curveType==="catmullrom"&&(Oc.initCatmullRom(l.x,p.x,f.x,u.x,this.tension),zc.initCatmullRom(l.y,p.y,f.y,u.y,this.tension),Gc.initCatmullRom(l.z,p.z,f.z,u.z,this.tension));return n.set(Oc.calc(a),zc.calc(a),Gc.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new j().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Iu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function _d(i,e){let t=1-i;return t*t*e}function yd(i,e){return 2*(1-i)*i*e}function Md(i,e){return i*i*e}function os(i,e,t,n){return _d(i,e)+yd(i,t)+Md(i,n)}function Sd(i,e){let t=1-i;return t*t*t*e}function bd(i,e){let t=1-i;return 3*t*t*i*e}function wd(i,e){return 3*(1-i)*i*i*e}function Ad(i,e){return i*i*i*e}function as(i,e,t,n,r){return Sd(i,e)+bd(i,t)+wd(i,n)+Ad(i,r)}var vs=class extends _n{constructor(e=new Ee,t=new Ee,n=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(as(e,r.x,s.x,o.x,c.x),as(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xo=class extends _n{constructor(e=new j,t=new j,n=new j,r=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new j){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(as(e,r.x,s.x,o.x,c.x),as(e,r.y,s.y,o.y,c.y),as(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_s=class extends _n{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends _n{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ys=class extends _n{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(os(e,r.x,s.x,o.x),os(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ms=class extends _n{constructor(e=new j,t=new j,n=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new j){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(os(e,r.x,s.x,o.x),os(e,r.y,s.y,o.y),os(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ss=class extends _n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],p=r[o>r.length-3?r.length-1:o+2];return n.set(Iu(c,a.x,l.x,u.x,p.x),Iu(c,a.y,l.y,u.y,p.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Wo,CatmullRomCurve3:Pn,CubicBezierCurve:vs,CubicBezierCurve3:Xo,EllipseCurve:Cr,LineCurve:_s,LineCurve3:qo,QuadraticBezierCurve:ys,QuadraticBezierCurve3:Ms,SplineCurve:Ss}),Zo=class extends _n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Yo[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},bs=class extends Zo{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _s(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new ys(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new vs(this.currentPoint.clone(),new Ee(e,t),new Ee(n,r),new Ee(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ss(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new Cr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let p=l.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Pr=class extends bs{constructor(e){super(e),this.uuid=Or(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new bs().fromJSON(r))}return this}};function Td(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Eh(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=Id(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,p=a;for(let f=t;f<r;f+=t){let g=i[f],v=i[f+1];g<c&&(c=g),v<a&&(a=v),g>u&&(u=g),v>p&&(p=v)}l=Math.max(u-c,p-a),l=l!==0?32767/l:0}return ws(s,o,t,c,a,l,0),o}function Eh(i,e,t,n,r){let s;if(r===Vd(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Lu(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Lu(o/n|0,i[o],i[o+1],s);return s&&Ir(s,s.next)&&(Ts(s),s=s.next),s}function Yi(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ir(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Ts(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ws(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Fd(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Rd(i,n,r,s):Ed(i)){e.push(a.i,i.i,l.i),Ts(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=Cd(Yi(i),e),ws(i,e,t,n,r,s,2)):o===2&&Pd(i,e,t,n,r,s):ws(Yi(i),e,t,n,r,s,1);break}}}function Ed(i){let e=i.prev,t=i,n=i.next;if(Ft(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),p=Math.min(c,a,l),f=Math.max(r,s,o),g=Math.max(c,a,l),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=f&&v.y>=p&&v.y<=g&&ss(r,c,s,a,o,l,v.x,v.y)&&Ft(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Rd(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ft(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,p=s.y,f=o.y,g=Math.min(c,a,l),v=Math.min(u,p,f),T=Math.max(c,a,l),x=Math.max(u,p,f),h=qc(g,v,e,t,n),b=qc(T,x,e,t,n),R=i.prevZ,S=i.nextZ;for(;R&&R.z>=h&&S&&S.z<=b;){if(R.x>=g&&R.x<=T&&R.y>=v&&R.y<=x&&R!==r&&R!==o&&ss(c,u,a,p,l,f,R.x,R.y)&&Ft(R.prev,R,R.next)>=0||(R=R.prevZ,S.x>=g&&S.x<=T&&S.y>=v&&S.y<=x&&S!==r&&S!==o&&ss(c,u,a,p,l,f,S.x,S.y)&&Ft(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;R&&R.z>=h;){if(R.x>=g&&R.x<=T&&R.y>=v&&R.y<=x&&R!==r&&R!==o&&ss(c,u,a,p,l,f,R.x,R.y)&&Ft(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;S&&S.z<=b;){if(S.x>=g&&S.x<=T&&S.y>=v&&S.y<=x&&S!==r&&S!==o&&ss(c,u,a,p,l,f,S.x,S.y)&&Ft(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Cd(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Ir(n,r)&&Ch(n,t,t.next,r)&&As(n,r)&&As(r,n)&&(e.push(n.i,t.i,r.i),Ts(t),Ts(t.next),t=i=r),t=t.next}while(t!==i);return Yi(t)}function Pd(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&zd(o,c)){let a=Ph(o,c);o=Yi(o,o.next),a=Yi(a,a.next),ws(o,e,t,n,r,s,0),ws(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function Id(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Eh(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(Od(l))}r.sort(Ld);for(let s=0;s<r.length;s++)t=Dd(r[s],t);return t}function Ld(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Dd(i,e){let t=Nd(i,e);if(!t)return e;let n=Ph(t,i);return Yi(n,n.next),Yi(t,t.next)}function Nd(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Ir(i,t))return t;do{if(Ir(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=n&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Rh(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let p=Math.abs(r-t.y)/(n-t.x);As(t,i)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&Ud(o,t)))&&(o=t,u=p)}t=t.next}while(t!==c);return o}function Ud(i,e){return Ft(i.prev,i,e.prev)<0&&Ft(e.next,i,i.next)<0}function Fd(i,e,t,n){let r=i;do r.z===0&&(r.z=qc(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Bd(r)}function Bd(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function qc(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Od(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rh(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function ss(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Rh(i,e,t,n,r,s,o,c)}function zd(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gd(i,e)&&(As(i,e)&&As(e,i)&&kd(i,e)&&(Ft(i.prev,i,e.prev)||Ft(i,e.prev,e))||Ir(i,e)&&Ft(i.prev,i,i.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ir(i,e){return i.x===e.x&&i.y===e.y}function Ch(i,e,t,n){let r=So(Ft(i,e,t)),s=So(Ft(i,e,n)),o=So(Ft(t,n,i)),c=So(Ft(t,n,e));return!!(r!==s&&o!==c||r===0&&Mo(i,t,e)||s===0&&Mo(i,n,e)||o===0&&Mo(t,i,n)||c===0&&Mo(t,e,n))}function Mo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function Gd(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ch(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function As(i,e){return Ft(i.prev,i,i.next)<0?Ft(i,e,i.next)>=0&&Ft(i,i.prev,e)>=0:Ft(i,e,i.prev)<0||Ft(i,i.next,e)<0}function kd(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ph(i,e){let t=Yc(i.i,i.x,i.y),n=Yc(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Lu(i,e,t,n){let r=Yc(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vd(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Zc=class{static triangulate(e,t,n=2){return Td(e,t,n)}},Xi=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Du(e),Nu(n,e);let o=e.length;t.forEach(Du);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Nu(n,t[a]);let c=Zc.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Du(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Es=class i extends at{constructor(e=new Pr([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new _t(r,3)),this.setAttribute("uv",new _t(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,p=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:g-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,h=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Hd,R,S=!1,P,E,m,w;if(h){R=h.getSpacedPoints(u),S=!0,f=!1;let ne=h.isCatmullRomCurve3?h.closed:!1;P=h.computeFrenetFrames(u,ne),E=new j,m=new j,w=new j}f||(x=0,g=0,v=0,T=0);let O=c.extractPoints(l),C=O.shape,W=O.holes;!Xi.isClockWise(C)&&(C=C.reverse());for(let ne=0,ie=W.length;ne<ie;ne++){let d=W[ne];Xi.isClockWise(d)&&(W[ne]=d.reverse())}function $(ne){let d=10000000000000001e-36,y=ne[0];for(let A=1;A<=ne.length;A++){let K=A%ne.length,U=ne[K],Z=U.x-y.x,J=U.y-y.y,be=Z*Z+J*J,k=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(y.x),Math.abs(y.y)),Pe=d*k*k;if(be<=Pe){ne.splice(K,1),A--;continue}y=U}}$(C),W.forEach($);let oe=W.length,H=C;for(let ne=0;ne<oe;ne++){let ie=W[ne];C=C.concat(ie)}function V(ne,ie,d){return ie||nt("ExtrudeGeometry: vec does not exist"),ne.clone().addScaledVector(ie,d)}let X=C.length;function D(ne,ie,d){let y,A,K,U=ne.x-ie.x,Z=ne.y-ie.y,J=d.x-ne.x,be=d.y-ne.y,k=U*U+Z*Z,Pe=U*be-Z*J;if(Math.abs(Pe)>Number.EPSILON){let xe=Math.sqrt(k),ge=Math.sqrt(J*J+be*be),ve=ie.x-Z/xe,Ke=ie.y+U/xe,Le=d.x-be/ge,ze=d.y+J/ge,M=((Le-ve)*be-(ze-Ke)*J)/(U*be-Z*J);y=ve+U*M-ne.x,A=Ke+Z*M-ne.y;let _=y*y+A*A;if(_<=2)return new Ee(y,A);K=Math.sqrt(_/2)}else{let xe=!1;U>Number.EPSILON?J>Number.EPSILON&&(xe=!0):U<-Number.EPSILON?J<-Number.EPSILON&&(xe=!0):Math.sign(Z)===Math.sign(be)&&(xe=!0),xe?(y=-Z,A=U,K=Math.sqrt(k)):(y=U,A=Z,K=Math.sqrt(k/2))}return new Ee(y/K,A/K)}let L=[];for(let ne=0,ie=H.length,d=ie-1,y=ne+1;ne<ie;ne++,d++,y++)d===ie&&(d=0),y===ie&&(y=0),L[ne]=D(H[ne],H[d],H[y]);let N=[],ee,Y=L.concat();for(let ne=0,ie=oe;ne<ie;ne++){let d=W[ne];ee=[];for(let y=0,A=d.length,K=A-1,U=y+1;y<A;y++,K++,U++)K===A&&(K=0),U===A&&(U=0),ee[y]=D(d[y],d[K],d[U]);N.push(ee),Y=Y.concat(ee)}let he;if(x===0)he=Xi.triangulateShape(H,W);else{let ne=[],ie=[];for(let d=0;d<x;d++){let y=d/x,A=g*Math.cos(y*Math.PI/2),K=v*Math.sin(y*Math.PI/2)+T;for(let U=0,Z=H.length;U<Z;U++){let J=V(H[U],L[U],K);q(J.x,J.y,-A),y===0&&ne.push(J)}for(let U=0,Z=oe;U<Z;U++){let J=W[U];ee=N[U];let be=[];for(let k=0,Pe=J.length;k<Pe;k++){let xe=V(J[k],ee[k],K);q(xe.x,xe.y,-A),y===0&&be.push(xe)}y===0&&ie.push(be)}}he=Xi.triangulateShape(ne,ie)}let G=he.length,z=v+T;for(let ne=0;ne<X;ne++){let ie=f?V(C[ne],Y[ne],z):C[ne];S?(m.copy(P.normals[0]).multiplyScalar(ie.x),E.copy(P.binormals[0]).multiplyScalar(ie.y),w.copy(R[0]).add(m).add(E),q(w.x,w.y,w.z)):q(ie.x,ie.y,0)}for(let ne=1;ne<=u;ne++)for(let ie=0;ie<X;ie++){let d=f?V(C[ie],Y[ie],z):C[ie];S?(m.copy(P.normals[ne]).multiplyScalar(d.x),E.copy(P.binormals[ne]).multiplyScalar(d.y),w.copy(R[ne]).add(m).add(E),q(w.x,w.y,w.z)):q(d.x,d.y,p/u*ne)}for(let ne=x-1;ne>=0;ne--){let ie=ne/x,d=g*Math.cos(ie*Math.PI/2),y=v*Math.sin(ie*Math.PI/2)+T;for(let A=0,K=H.length;A<K;A++){let U=V(H[A],L[A],y);q(U.x,U.y,p+d)}for(let A=0,K=W.length;A<K;A++){let U=W[A];ee=N[A];for(let Z=0,J=U.length;Z<J;Z++){let be=V(U[Z],ee[Z],y);S?q(be.x,be.y+R[u-1].y,R[u-1].x+d):q(be.x,be.y,p+d)}}}ae(),de();function ae(){let ne=r.length/3;if(f){let ie=0,d=X*ie;for(let y=0;y<G;y++){let A=he[y];re(A[2]+d,A[1]+d,A[0]+d)}ie=u+x*2,d=X*ie;for(let y=0;y<G;y++){let A=he[y];re(A[0]+d,A[1]+d,A[2]+d)}}else{for(let ie=0;ie<G;ie++){let d=he[ie];re(d[2],d[1],d[0])}for(let ie=0;ie<G;ie++){let d=he[ie];re(d[0]+X*u,d[1]+X*u,d[2]+X*u)}}n.addGroup(ne,r.length/3-ne,0)}function de(){let ne=r.length/3,ie=0;F(H,ie),ie+=H.length;for(let d=0,y=W.length;d<y;d++){let A=W[d];F(A,ie),ie+=A.length}n.addGroup(ne,r.length/3-ne,1)}function F(ne,ie){let d=ne.length;for(;--d>=0;){let y=d,A=d-1;A<0&&(A=ne.length-1);for(let K=0,U=u+x*2;K<U;K++){let Z=X*K,J=X*(K+1),be=ie+y+Z,k=ie+A+Z,Pe=ie+A+J,xe=ie+y+J;te(be,k,Pe,xe)}}}function q(ne,ie,d){a.push(ne),a.push(ie),a.push(d)}function re(ne,ie,d){fe(ne),fe(ie),fe(d);let y=r.length/3,A=b.generateTopUV(n,r,y-3,y-2,y-1);me(A[0]),me(A[1]),me(A[2])}function te(ne,ie,d,y){fe(ne),fe(ie),fe(y),fe(ie),fe(d),fe(y);let A=r.length/3,K=b.generateSideWallUV(n,r,A-6,A-3,A-2,A-1);me(K[0]),me(K[1]),me(K[3]),me(K[1]),me(K[2]),me(K[3])}function fe(ne){r.push(a[ne*3+0]),r.push(a[ne*3+1]),r.push(a[ne*3+2])}function me(ne){s.push(ne.x),s.push(ne.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Wd(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Yo[r.type]().fromJSON(r)),new i(n,e.options)}},Hd={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Ee(s,o),new Ee(c,a),new Ee(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],p=e[n*3+2],f=e[r*3],g=e[r*3+1],v=e[r*3+2],T=e[s*3],x=e[s*3+1],h=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Ee(o,1-a),new Ee(l,1-p),new Ee(f,1-v),new Ee(T,1-h)]:[new Ee(c,1-a),new Ee(u,1-p),new Ee(g,1-v),new Ee(x,1-h)]}};function Wd(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var kn=class i extends Ho{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Vn=class i extends at{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,p=new j,f=new Ee,g=new j,v=new j,T=new j,x=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,g.x=h*1,g.y=-x,g.z=h*0,T.copy(g),g.normalize(),a.push(g.x,g.y,g.z);break;case e.length-1:T.normalize(),a.push(T.x,T.y,T.z);break;default:x=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,g.x=h*1,g.y=-x,g.z=h*0,v.copy(g),g.x+=T.x,g.y+=T.y,g.z+=T.z,g.normalize(),a.push(g.x,g.y,g.z),T.copy(v)}for(let b=0;b<=t;b++){let R=n+b*u*r,S=Math.sin(R),P=Math.cos(R);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*S,p.y=e[E].y,p.z=e[E].x*P,o.push(p.x,p.y,p.z),f.x=b/t,f.y=E/(e.length-1),c.push(f.x,f.y);let m=a[3*E+0]*S,w=a[3*E+1],O=a[3*E+0]*P;l.push(m,w,O)}}for(let b=0;b<t;b++)for(let R=0;R<e.length-1;R++){let S=R+b*e.length,P=S,E=S+e.length,m=S+e.length+1,w=S+1;s.push(P,E,w),s.push(m,w,E)}this.setIndex(s),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(c,2)),this.setAttribute("normal",new _t(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var yt=class i extends at{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,p=e/c,f=t/a,g=[],v=[],T=[],x=[];for(let h=0;h<u;h++){let b=h*f-o;for(let R=0;R<l;R++){let S=R*p-s;v.push(S,-b,0),T.push(0,0,1),x.push(R/c),x.push(1-h/a)}}for(let h=0;h<a;h++)for(let b=0;b<c;b++){let R=b+l*h,S=b+l*(h+1),P=b+1+l*(h+1),E=b+1+l*h;g.push(R,S,E),g.push(S,P,E)}this.setIndex(g),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(T,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class i extends at{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],p=new j,f=new j,g=[],v=[],T=[],x=[];for(let h=0;h<=n;h++){let b=[],R=h/n,S=o+R*c,P=e*Math.cos(S),E=Math.sqrt(e*e-P*P),m=0;h===0&&o===0?m=.5/t:h===n&&a===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let O=w/t,C=r+O*s;p.x=-E*Math.cos(C),p.y=P,p.z=E*Math.sin(C),v.push(p.x,p.y,p.z),f.copy(p).normalize(),T.push(f.x,f.y,f.z),x.push(O+m,1-R),b.push(l++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let R=u[h][b+1],S=u[h][b],P=u[h+1][b],E=u[h+1][b+1];(h!==0||o>0)&&g.push(R,S,E),(h!==n-1||a<Math.PI)&&g.push(S,P,E)}this.setIndex(g),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(T,3)),this.setAttribute("uv",new _t(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var di=class i extends at{constructor(e=new Ms(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new j,a=new j,l=new Ee,u=new j,p=[],f=[],g=[],v=[];T(),this.setIndex(v),this.setAttribute("position",new _t(p,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(g,2));function T(){for(let R=0;R<t;R++)x(R);x(s===!1?t:0),b(),h()}function x(R){u=e.getPointAt(R/t,u);let S=o.normals[R],P=o.binormals[R];for(let E=0;E<=r;E++){let m=E/r*Math.PI*2,w=Math.sin(m),O=-Math.cos(m);a.x=O*S.x+w*P.x,a.y=O*S.y+w*P.y,a.z=O*S.z+w*P.z,a.normalize(),f.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,p.push(c.x,c.y,c.z)}}function h(){for(let R=1;R<=t;R++)for(let S=1;S<=r;S++){let P=(r+1)*(R-1)+(S-1),E=(r+1)*R+(S-1),m=(r+1)*R+S,w=(r+1)*(R-1)+S;v.push(P,E,w),v.push(E,m,w)}}function b(){for(let R=0;R<=t;R++)for(let S=0;S<=r;S++)l.x=R/t,l.y=S/r,g.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Yo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ji(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Uu(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Uu(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=ji(i[t]);for(let r in n)e[r]=n[r]}return e}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function wl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var Ih={clone:ji,merge:ln},qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qd,this.fragmentShader=Yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ji(e.uniforms),this.uniformsGroups=Xd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[n].value=new j().fromArray(r.value);break;case"v4":this.uniforms[n].value=new St().fromArray(r.value);break;case"m3":this.uniforms[n].value=new st().fromArray(r.value);break;case"m4":this.uniforms[n].value=new ut().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ko=class extends jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xt=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cn=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function mr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ri=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Qo=class extends Ri{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Wc:s=e,c=2*t-n;break;case Xc:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Wc:o=e,a=2*n-t;break;case Xc:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,g=this._weightNext,v=(n-t)/(r-t),T=v*v,x=T*v,h=-f*x+2*f*T-f*v,b=(1+f)*x+(-1.5-2*f)*T+(-.5+f)*v+1,R=(-1-g)*x+(1.5+g)*T+.5*v,S=g*x-g*T;for(let P=0;P!==c;++P)s[P]=h*o[u+P]+b*o[l+P]+R*o[a+P]+S*o[p+P];return s}},jo=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),p=1-u;for(let f=0;f!==c;++f)s[f]=o[l+f]*p+o[a+f]*u;return s}},ea=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ta=class extends Ri{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,p=this.outTangents;if(!u||!p){let v=(n-t)/(r-t),T=1-v;for(let x=0;x!==c;++x)s[x]=o[l+x]*T+o[a+x]*v;return s}let f=c*2,g=e-1;for(let v=0;v!==c;++v){let T=o[l+v],x=o[a+v],h=g*f+v*2,b=p[h],R=p[h+1],S=e*f+v*2,P=u[S],E=u[S+1],m=Kd(n,t,b,P,r);s[v]=Lh(m,T,R,E,x)}return s}};function Lh(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function Zd(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function Kd(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Lh(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=Zd(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var yn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=mr(t,this.TimeBufferType),this.values=mr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:mr(e.times,Array),values:mr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),bo(e.settings)&&(n.settings={inTangents:mr(e.settings.inTangents,Array),outTangents:mr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ta(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case cs:t=this.InterpolantFactoryMethodDiscrete;break;case Bo:t=this.InterpolantFactoryMethodLinear;break;case Eo:t=this.InterpolantFactoryMethodSmooth;break;case Vc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return it("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Eo;case this.InterpolantFactoryMethodBezier:return Vc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;bo(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;bo(this.settings)&&(Bu(this.settings.inTangents,e),Bu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){nt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){nt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&Kf(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Eo,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let p=c*n,f=p-n,g=p+n;for(let v=0;v!==n;++v){let T=t[p+v];if(T!==t[f+v]||T!==t[g+v]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let p=c*n,f=o*n;for(let g=0;g!==n;++g)t[f+g]=t[p+g]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,bo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Bu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=Bo;var Ci=class extends yn{constructor(e,t,n){super(e,t,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=cs;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};na.prototype.ValueTypeName="color";var ia=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};ia.prototype.ValueTypeName="number";var ra=class extends Ri{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)Ut.slerpFlat(s,0,o,l-c,o,l,a);return s}},Rs=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}};Rs.prototype.ValueTypeName="quaternion";Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends yn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=cs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var sa=class extends yn{constructor(e,t,n,r){super(e,t,n,r)}};sa.prototype.ValueTypeName="vector";var Co={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Ou(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Ou(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Ou(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var oa=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,f=l.length;p<f;p+=2){let g=l[p],v=l[p+1];if(g.global&&(g.lastIndex=0),g.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dh=new oa,Lr=class{constructor(e){this.manager=e!==void 0?e:Dh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=new WeakMap,aa=class extends Lr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Co.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let p=gr.get(o);p===void 0&&(p=[],gr.set(o,p)),p.push({onLoad:t,onError:r})}return o}let c=Sr("img");function a(){u(),t&&t(this);let p=gr.get(this)||[];for(let f=0;f<p.length;f++){let g=p[f];g.onLoad&&g.onLoad(this)}gr.delete(this),s.manager.itemEnd(e)}function l(p){u(),r&&r(p),Co.remove(`image:${e}`);let f=gr.get(this)||[];for(let g=0;g<f.length;g++){let v=f[g];v.onError&&v.onError(p)}gr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),Co.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var kt=class extends Lr{constructor(e){super(e)}load(e,t,n,r){let s=new an,o=new aa(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},ca=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var kc=new ut,zu=new j,Gu=new j,la=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=en,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;zu.setFromMatrixPosition(e.matrixWorld),t.position.copy(zu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){kc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(kc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(kc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wo=new j,Ao=new Ut,qn=new j,Cs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(wo,Ao,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,qn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(wo,Ao,qn),qn.x===1&&qn.y===1&&qn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,Ao,qn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ai=new j,ku=new Ee,Vu=new Ee,fn=class extends Cs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-e/Ai.z)}getViewSize(e,t){return this.getViewBounds(e,ku,Vu),t.subVectors(Vu,ku)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zi=class extends Cs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kc=class extends la{constructor(){super(new Zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends ca{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Kc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var xr=-90,vr=1,Dr=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new fn(xr,vr,e,t);r.layers=this.layers,this.add(r);let s=new fn(xr,vr,e,t);s.layers=this.layers,this.add(s);let o=new fn(xr,vr,e,t);o.layers=this.layers,this.add(o);let c=new fn(xr,vr,e,t);c.layers=this.layers,this.add(c);let a=new fn(xr,vr,e,t);a.layers=this.layers,this.add(a);let l=new fn(xr,vr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===En)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,f,g),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},ua=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Al="\\[\\]\\.:\\/",Jd=new RegExp("["+Al+"]","g"),Tl="[^"+Al+"]",$d="[^"+Al.replace("\\.","")+"]",Qd=/((?:WC+[\/:])*)/.source.replace("WC",Tl),jd=/(WCOD+)?/.source.replace("WCOD",$d),ep=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tl),tp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tl),np=new RegExp("^"+Qd+jd+ep+tp+"$"),ip=["material","materials","bones","map"],To=["__proto__","constructor","prototype"],Jc=class{constructor(e,t,n){let r=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Jd,"")}static parseTrackName(e){let t=np.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);ip.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(To.includes(n)||To.includes(t.objectIndex)||To.includes(r)||To.includes(s)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Jc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _x=new Float32Array(1);var $c=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var ai=rp();function rp(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function sp(i){Math.abs(i)>65504&&it("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),ai.floatView[0]=i;let e=ai.uint32View[0],t=e>>23&511;return ai.baseTable[t]+((e&8388607)>>ai.shiftTable[t])}function op(i){let e=i>>10;return ai.uint32View[0]=ai.mantissaTable[ai.offsetTable[e]+(i&1023)]+ai.exponentTable[e],ai.floatView[0]}var Ii=class{static toHalfFloat(e){return sp(e)}static fromHalfFloat(e){return op(e)}};function El(i,e,t,n){let r=ap(n);switch(t){case ml:return i*e;case Br:return i*e/r.components*r.byteLength;case ga:return i*e/r.components*r.byteLength;case Ni:return i*e*2/r.components*r.byteLength;case xa:return i*e*2/r.components*r.byteLength;case gl:return i*e*3/r.components*r.byteLength;case Sn:return i*e*4/r.components*r.byteLength;case va:return i*e*4/r.components*r.byteLength;case Ns:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fs:case Bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ya:case Sa:return Math.max(i,16)*Math.max(e,8)/4;case _a:case Ma:return Math.max(i,8)*Math.max(e,8)/2;case ba:case wa:case Ta:case Ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Os:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Na:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case za:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ha:case Wa:case Xa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(e/4)*8;case zs:case Za:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ap(i){switch(i){case en:case hl:return{byteLength:1,components:1};case Fr:case fl:case Mn:return{byteLength:2,components:1};case pa:case ma:return{byteLength:2,components:4};case Hn:case da:case pn:return{byteLength:4,components:1};case dl:case pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function tf(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function mp(i){let e=new WeakMap;function t(a,l){let u=a.array,p=a.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(l,g),i.bufferData(l,u,p),a.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,u){let p=l.array,f=l.updateRanges;if(i.bindBuffer(u,a),f.length===0)i.bufferSubData(u,0,p);else{f.sort(r);let g=0;for(let v=1;v<f.length;v++){let T=f[g],x=f[v];x.start<=T.start+T.count+1?T.count=Math.max(T.count,x.start+x.count-T.start):(++g,f[g]=x)}f.length=g+1;for(let v=0,T=f.length;v<T;v++){let x=f[v];i.bufferSubData(u,x.start*p.BYTES_PER_ELEMENT,p,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let p=e.get(a);(!p||p.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var gp=`#ifdef USE_ALPHAHASH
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
			`},r=new bt(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:pi});s.uniforms.tEquirect.value=t;let o=new qe(r,s),c=t.minFilter;return t.minFilter===gi&&(t.minFilter=Gt),new Dr(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Qa=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new qe(new bt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===mi||e.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ja(i,e,t){return new Hs(i,{minFilter:gi,generateMipmaps:e,type:Mn,colorSpace:ls,depthBuffer:t})}function Gr(i,e,t){return new jt({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Wt,blending:pi,depthTest:!1,depthWrite:!1})}function Nh(i){return Gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var K0=256,Fh=256,J0=512,Pl=class{constructor(e){this._cubeMapGenerator=new Qa(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ka(6/s),16),K0),c=Math.min(2*o,Fh),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=ja(o,!1,!1),n.texture.minFilter=Gt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=$0());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(p.width/c),f.sourceSize.value=c,f.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===mi||e.mapping===Di?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ka(r),Fh),J0);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ja(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function $0(){return Gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var He={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ei={basic:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:ln([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:ln([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:ln([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:ln([He.points,He.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:ln([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:ln([He.common,He.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:ln([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:ln([He.sprite,He.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:ln([He.common,He.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:ln([He.lights,He.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ei.physical={uniforms:ln([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Ja={r:0,b:0,g:0},Q0=new ut,nf=new st;nf.set(-1,0,0,0,1,0,0,0,1);function j0(i,e,t,n,r,s){let o=new Xe(0),c=r===!0?0:1,a,l,u=null,p=0,f=null,g=new WeakMap,v=null;function T(P){let E=P.isScene===!0?P.background:null;if(E&&E.isTexture){let m=E.mapping;(m===mi||m===Di||m===Ls||m===Ds)&&P.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=x(P):E=e.get(E)}return E}function x(P){let E=P.background,m=g.get(P);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(P,m));let w=P.backgroundBlurriness;if(m.texture!==E||m.version!==E.pmremVersion||m.blurriness!==w){let O=E.image;if(!(O&&(E.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;v===null&&(v=new Pl(i)),m.renderTarget=v.fromTexture(E,w,m.renderTarget),m.texture!==E&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),E.addEventListener("dispose",m.onTextureDispose),m.texture=E),m.version=E.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function h(P){let E=!1,m=T(P);m===null?R(o,c):m&&m.isColor&&(R(m,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(P,E){let m=T(E);m&&m.isCubeTexture?(l===void 0&&(l=new qe(new bt(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ji(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(E.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nf),l.material.toneMapped=pt.getTransfer(m.colorSpace)!==vt,(u!==m||p!==m.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=m,p=m.version,f=i.toneMapping),l.layers.enableAll(),P.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new qe(new yt(2,2),new jt({name:"BackgroundMaterial",uniforms:ji(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,a.material.toneMapped=pt.getTransfer(m.colorSpace)!==vt,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||p!==m.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,u=m,p=m.version,f=i.toneMapping),a.layers.enableAll(),P.unshift(a,a.geometry,a.material,0,0,null))}function R(P,E){P.getRGB(Ja,wl(i)),t.buffers.color.setClear(Ja.r,Ja.g,Ja.b,E,s)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(P,E=1){o.set(P),c=E,R(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,R(o,c)},render:h,addToRenderList:b,dispose:S}}function eg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function c(W,se,$,oe,H){let V=!1,X=p(W,oe,$,se);s!==X&&(s=X,l(s.object)),V=g(W,oe,$,H),V&&v(W,oe,$,H),H!==null&&e.update(H,i.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,S(W,se,$,oe),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function a(){return i.createVertexArray()}function l(W){return i.bindVertexArray(W)}function u(W){return i.deleteVertexArray(W)}function p(W,se,$,oe){let H=oe.wireframe===!0,V=n[se.id];V===void 0&&(V={},n[se.id]=V);let X=W.isInstancedMesh===!0?W.id:0,D=V[X];D===void 0&&(D={},V[X]=D);let L=D[$.id];L===void 0&&(L={},D[$.id]=L);let N=L[H];return N===void 0&&(N=f(a()),L[H]=N),N}function f(W){let se=[],$=[],oe=[];for(let H=0;H<t;H++)se[H]=0,$[H]=0,oe[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:se,enabledAttributes:$,attributeDivisors:oe,object:W,attributes:{},index:null}}function g(W,se,$,oe){let H=s.attributes,V=se.attributes,X=0,D=$.getAttributes();for(let L in D)if(D[L].location>=0){let ee=H[L],Y=V[L];if(Y===void 0&&(L==="instanceMatrix"&&W.instanceMatrix&&(Y=W.instanceMatrix),L==="instanceColor"&&W.instanceColor&&(Y=W.instanceColor)),ee===void 0||ee.attribute!==Y||Y&&ee.data!==Y.data)return!0;X++}return s.attributesNum!==X||s.index!==oe}function v(W,se,$,oe){let H={},V=se.attributes,X=0,D=$.getAttributes();for(let L in D)if(D[L].location>=0){let ee=V[L];ee===void 0&&(L==="instanceMatrix"&&W.instanceMatrix&&(ee=W.instanceMatrix),L==="instanceColor"&&W.instanceColor&&(ee=W.instanceColor));let Y={};Y.attribute=ee,ee&&ee.data&&(Y.data=ee.data),H[L]=Y,X++}s.attributes=H,s.attributesNum=X,s.index=oe}function T(){let W=s.newAttributes;for(let se=0,$=W.length;se<$;se++)W[se]=0}function x(W){h(W,0)}function h(W,se){let $=s.newAttributes,oe=s.enabledAttributes,H=s.attributeDivisors;$[W]=1,oe[W]===0&&(i.enableVertexAttribArray(W),oe[W]=1),H[W]!==se&&(i.vertexAttribDivisor(W,se),H[W]=se)}function b(){let W=s.newAttributes,se=s.enabledAttributes;for(let $=0,oe=se.length;$<oe;$++)se[$]!==W[$]&&(i.disableVertexAttribArray($),se[$]=0)}function R(W,se,$,oe,H,V,X){X===!0?i.vertexAttribIPointer(W,se,$,H,V):i.vertexAttribPointer(W,se,$,oe,H,V)}function S(W,se,$,oe){T();let H=oe.attributes,V=$.getAttributes(),X=se.defaultAttributeValues;for(let D in V){let L=V[D];if(L.location>=0){let N=H[D];if(N===void 0&&(D==="instanceMatrix"&&W.instanceMatrix&&(N=W.instanceMatrix),D==="instanceColor"&&W.instanceColor&&(N=W.instanceColor)),N!==void 0){let ee=N.normalized,Y=N.itemSize,he=e.get(N);if(he===void 0)continue;let G=he.buffer,z=he.type,ae=he.bytesPerElement,de=z===i.INT||z===i.UNSIGNED_INT||N.gpuType===da;if(N.isInterleavedBufferAttribute){let F=N.data,q=F.isInterleavedBuffer===!0?F.stride:F.itemSize,re=N.offset;if(F.isInstancedInterleavedBuffer||F.isInstancedBufferAttribute){for(let te=0;te<L.locationSize;te++)h(L.location+te,F.meshPerAttribute);W.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let te=0;te<L.locationSize;te++)x(L.location+te);i.bindBuffer(i.ARRAY_BUFFER,G);for(let te=0;te<L.locationSize;te++)R(L.location+te,Y/L.locationSize,z,ee,q*ae,(re+Y/L.locationSize*te)*ae,de)}else{if(N.isInstancedBufferAttribute){for(let F=0;F<L.locationSize;F++)h(L.location+F,N.meshPerAttribute);W.isInstancedMesh!==!0&&oe._maxInstanceCount===void 0&&(oe._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let F=0;F<L.locationSize;F++)x(L.location+F);i.bindBuffer(i.ARRAY_BUFFER,G);for(let F=0;F<L.locationSize;F++)R(L.location+F,Y/L.locationSize,z,ee,Y*ae,Y/L.locationSize*F*ae,de)}}else if(X!==void 0){let ee=X[D];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(L.location,ee);break;case 3:i.vertexAttrib3fv(L.location,ee);break;case 4:i.vertexAttrib4fv(L.location,ee);break;default:i.vertexAttrib1fv(L.location,ee)}}}}b()}function P(){O();for(let W in n){let se=n[W];for(let $ in se){let oe=se[$];for(let H in oe){let V=oe[H];for(let X in V)u(V[X].object),delete V[X];delete oe[H]}}delete n[W]}}function E(W){if(n[W.id]===void 0)return;let se=n[W.id];for(let $ in se){let oe=se[$];for(let H in oe){let V=oe[H];for(let X in V)u(V[X].object),delete V[X];delete oe[H]}}delete n[W.id]}function m(W){for(let se in n){let $=n[se];for(let oe in $){let H=$[oe];if(H[W.id]===void 0)continue;let V=H[W.id];for(let X in V)u(V[X].object),delete V[X];delete H[W.id]}}}function w(W){for(let se in n){let $=n[se],oe=W.isInstancedMesh===!0?W.id:0,H=$[oe];if(H!==void 0){for(let V in H){let X=H[V];for(let D in X)u(X[D].object),delete X[D];delete H[V]}delete $[oe],Object.keys($).length===0&&delete n[se]}}}function O(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:O,resetDefaultState:C,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:T,enableAttribute:x,disableUnusedAttributes:b}}function tg(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let f=0;for(let g=0;g<u;g++)f+=l[g];t.update(f,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function ng(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==Sn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let w=m===Mn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==en&&m!==pn&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(it("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:g,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:x,maxAttributes:h,maxVertexUniforms:b,maxVaryings:R,maxFragmentUniforms:S,maxSamples:P,samples:E}}function ig(i){let e=this,t=null,n=0,r=!1,s=!1,o=new zn,c=new st,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let g=p.length!==0||f||n!==0||r;return r=f,n=p.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){t=u(p,f,0)},this.setState=function(p,f,g){let v=p.clippingPlanes,T=p.clipIntersection,x=p.clipShadows,h=i.get(p);if(!r||v===null||v.length===0||s&&!x)s?u(null):l();else{let b=s?0:n,R=b*4,S=h.clippingState||null;a.value=S,S=u(v,f,R,g);for(let P=0;P!==R;++P)S[P]=t[P];h.clippingState=S,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(p,f,g,v){let T=p!==null?p.length:0,x=null;if(T!==0){if(x=a.value,v!==!0||x===null){let h=g+T*4,b=f.matrixWorldInverse;c.getNormalMatrix(b),(x===null||x.length<h)&&(x=new Float32Array(h));for(let R=0,S=g;R!==T;++R,S+=4)o.copy(p[R]).applyMatrix4(b,c),o.normal.toArray(x,S),x[S+3]=o.constant}a.value=x,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var Bh=256,rg=3,sg=20,rf=256,sf=16,og=3,ag=new j,cg=new Xe,er=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qa(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=ag}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=a.autoClear,f=a.autoClearColor,g=a.autoClearDepth,v=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(cg));let x=new Dr(n,r,u);return x.position.copy(c),x.update(a,e),a.autoClear=p,a.autoClearColor=f,a.autoClearDepth=g,a.autoClearStencil=v,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bh,Ka(e))}_fromTexture(e,t){e.mapping===mi||e.mapping===Di?this._setSize(e.image.length===0?Bh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ja(e,!1,!1),n=Math.log2(e)-rg;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ja(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=lg(),this._integrationMaterial=ug());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/sf);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-og)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(rf*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=hg());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function lg(){return Gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function fg(i){let e=new WeakMap,t=new WeakMap,n=null;function r(f,g=!1){return f==null?null:g?o(f):s(f)}function s(f){if(f&&f.isTexture){let g=f.mapping;if(g===Ls||g===Ds)if(e.has(f)){let v=e.get(f).texture;return c(v,f.mapping)}else{let v=f.image;if(v&&v.height>0){let T=new Hs(v.height);return T.fromEquirectangularTexture(i,f),e.set(f,T),f.addEventListener("dispose",l),c(T.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,v=g===Ls||g===Ds,T=g===mi||g===Di;if(v||T){let x=t.get(f),h=x!==void 0?x.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return n===null&&(n=new er(i)),x=v?n.fromEquirectangular(f,x):n.fromCubemap(f,x),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),x.texture;if(x!==void 0)return x.texture;{let b=f.image;return v&&b&&b.height>0||T&&b&&a(b)?(n===null&&(n=new er(i)),x=v?n.fromEquirectangular(f):n.fromCubemap(f),x.texture.pmremVersion=f.pmremVersion,t.set(f,x),f.addEventListener("dispose",u),x.texture):null}}}return f}function c(f,g){return g===Ls?f.mapping=mi:g===Ds&&(f.mapping=Di),f}function a(f){let g=0,v=6;for(let T=0;T<v;T++)f[T]!==void 0&&g++;return g===v}function l(f){let g=f.target;g.removeEventListener("dispose",l);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:p}}function dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Yn("WebGLRenderer: "+n+" extension not supported."),r}}}function pg(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function c(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",c),delete r[v.id],o.unregister(v);let T=s.get(v);T&&(e.remove(T),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,T){return r[T.id]!==void 0||(T.addEventListener("dispose",c),r[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function u(v){let T=v.attributes;for(let x in T)e.update(T[x],i.ARRAY_BUFFER)}function p(v){let T=v.index,x=v.attributes.position,h=0;if(x===void 0)return;let b=T!==null?T.count:x.count-1,R=x.count>=65535?Rr:Er,S=new R(Math.ceil(b/3)*6,1),P=S.array;if(T!==null){let m=T.array;h=T.version;for(let w=0,O=0;w<b;w+=3){let C=m[w+0],W=m[w+1],se=m[w+2];P[O++]=C,P[O++]=W,P[O++]=W,P[O++]=se,P[O++]=se,P[O++]=C}}else{h=x.version;for(let m=0,w=0;m<b;m+=3){let O=m+0,C=m+1,W=m+2;P[w++]=O,P[w++]=C,P[w++]=C,P[w++]=W,P[w++]=W,P[w++]=O}}S.version=h;let E=s.get(v);E&&e.remove(E),s.set(v,S)}function f(v){let T=s.get(v);if(T){let x=v.index;x!==null&&T.version<x.version&&p(v)}else p(v);return s.get(v)}function g(){for(let v in r){let T=r[v].deref();T!==void 0&&a(T)}}return{get:l,update:u,getWireframeAttribute:f,dispose:g}}function mg(i,e,t){let n;function r(p){n=p}let s,o;function c(p){s=p.type,o=p.bytesPerElement}function a(p,f){i.drawElements(n,f,s,p*o),t.update(f,n,1)}function l(p,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,p*o,g),t.update(f,n,g))}function u(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,p,0,g);let T=0;for(let x=0;x<g;x++)T+=f[x];t.update(T,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function gg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function xg(i,e,t){let n=new WeakMap,r=new St;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,p=u!==void 0?u.length:0,f=n.get(c);if(f===void 0||f.count!==p){let O=function(){m.dispose(),n.delete(c),c.removeEventListener("dispose",O)};f!==void 0&&f.texture.dispose();let g=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],h=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],R=0;g===!0&&(R=1),v===!0&&(R=2),T===!0&&(R=3);let S=c.attributes.position.count*R,P=1;S>e.maxTextureSize&&(P=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*P*4*p),m=new qi(E,S,P,p);m.type=pn,m.needsUpdate=!0;let w=R*4;for(let C=0;C<p;C++){let W=x[C],se=h[C],$=b[C],oe=S*P*4*C;for(let H=0;H<W.count;H++){let V=H*w;g===!0&&(r.fromBufferAttribute(W,H),E[oe+V+0]=r.x,E[oe+V+1]=r.y,E[oe+V+2]=r.z,E[oe+V+3]=0),v===!0&&(r.fromBufferAttribute(se,H),E[oe+V+4]=r.x,E[oe+V+5]=r.y,E[oe+V+6]=r.z,E[oe+V+7]=0),T===!0&&(r.fromBufferAttribute($,H),E[oe+V+8]=r.x,E[oe+V+9]=r.y,E[oe+V+10]=r.z,E[oe+V+11]=$.itemSize===4?r.w:1)}}f={count:p,texture:m,size:new Ee(S,P)},n.set(c,f),c.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let g=0;for(let T=0;T<l.length;T++)g+=l[T];let v=c.morphTargetsRelative?1:1-g;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function vg(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,p=l.geometry,f=e.get(l,p);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==u&&(g.update(),s.set(g,u))}return f}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var _g={[il]:"LINEAR_TONE_MAPPING",[rl]:"REINHARD_TONE_MAPPING",[sl]:"CINEON_TONE_MAPPING",[ol]:"ACES_FILMIC_TONE_MAPPING",[Is]:"AGX_TONE_MAPPING",[cl]:"NEUTRAL_TONE_MAPPING",[al]:"CUSTOM_TONE_MAPPING"};function yg(i,e,t,n,r,s){let o=new dn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new at;u.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new _t([0,2,0,0,2,0],2));let p=new Ko({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qe(u,p),g=new Zi(-1,1,1,-1,0,1),v=null,T=null,x=!1,h,b=null,R=[],S=!1,P=performance.now();this.setSize=function(E,m){o.setSize(E,m),c!==null&&c.setSize(E,m),a!==null&&a.setSize(E,m);for(let w=0;w<R.length;w++){let O=R[w];O.setSize&&O.setSize(E,m)}},this.setEffects=function(E){R=E,S=R.length>0&&R[0].isRenderPass===!0;let m=o.width,w=o.height;R.length>0&&c===null&&(c=new dn(m,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}),a=new dn(m,w,{type:Mn,depthBuffer:!1,stencilBuffer:!1}));let O=r===!0&&R.some(C=>C.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&l===null&&(l=new fi(m,w),s===!0&&(l.format=Qn,l.type=Qi)),o.dispose(),o.depthTexture=O?l:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let C=0;C<R.length;C++){let W=R[C];W.setSize&&W.setSize(m,w),O&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(l)}},this.begin=function(E,m){if(x||E.toneMapping===$n&&R.length===0)return!1;if(b=m,m!==null){let w=m.width,O=m.height;(o.width!==w||o.height!==O)&&this.setSize(w,O)}return S===!1&&E.setRenderTarget(o),h=E.toneMapping,E.toneMapping=$n,!0},this.hasRenderPass=function(){return S},this.end=function(E){E.toneMapping=h,x=!0;let m=performance.now(),w=(m-P)/1e3;P=m;let O=o,C=c;for(let W=0;W<R.length;W++){let se=R[W];se.enabled!==!1&&(se.render(E,C,O,w),se.needsSwap!==!1&&(O=C,C=C===c?a:c))}if(v!==E.outputColorSpace||T!==E.toneMapping){v=E.outputColorSpace,T=E.toneMapping,p.defines={},pt.getTransfer(v)===vt&&(p.defines.SRGB_TRANSFER="");let W=_g[T];W&&(p.defines[W]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=O.texture,E.setRenderTarget(b),E.render(f,g),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var of=new an,af=new fi(1,1),cf=new gs(1),lf=new qi,uf=new Ar,hf=new ms,Oh=[],zh=[],Gh=new Float32Array(16),kh=new Float32Array(9),Vh=new Float32Array(4);function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Oh[r];if(s===void 0&&(s=new Float32Array(r),Oh[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function Zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function tc(i,e){let t=zh[e];t===void 0&&(t=new Int32Array(e),zh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2fv(this.addr,e),Kt(t,e)}}function bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zt(t,e))return;i.uniform3fv(this.addr,e),Kt(t,e)}}function wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4fv(this.addr,e),Kt(t,e)}}function Ag(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Vh.set(n),i.uniformMatrix2fv(this.addr,!1,Vh),Kt(t,n)}}function Tg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;kh.set(n),i.uniformMatrix3fv(this.addr,!1,kh),Kt(t,n)}}function Eg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Kt(t,e)}else{if(Zt(t,n))return;Gh.set(n),i.uniformMatrix4fv(this.addr,!1,Gh),Kt(t,n)}}function Rg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Cg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2iv(this.addr,e),Kt(t,e)}}function Pg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3iv(this.addr,e),Kt(t,e)}}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4iv(this.addr,e),Kt(t,e)}}function Lg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zt(t,e))return;i.uniform2uiv(this.addr,e),Kt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zt(t,e))return;i.uniform3uiv(this.addr,e),Kt(t,e)}}function Ug(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zt(t,e))return;i.uniform4uiv(this.addr,e),Kt(t,e)}}function nc(i){return i.version===0&&(i.compareFunction=_l,i.needsUpdate=!0),i}function Fg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=nc(af):s=of,t.setTexture2D(e||s,r)}function Bg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||uf,r)}function Og(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=nc(cf):s=hf,t.setTextureCube(e||s,r)}function zg(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||lf,r)}function Gg(i){switch(i){case 5126:return Mg;case 35664:return Sg;case 35665:return bg;case 35666:return wg;case 35674:return Ag;case 35675:return Tg;case 35676:return Eg;case 5124:case 35670:return Rg;case 35667:case 35671:return Cg;case 35668:case 35672:return Pg;case 35669:case 35673:return Ig;case 5125:return Lg;case 36294:return Dg;case 36295:return Ng;case 36296:return Ug;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Og;case 36289:case 36303:case 36311:case 36292:return zg}}function kg(i,e){i.uniform1fv(this.addr,e)}function Vg(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hg(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Wg(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Xg(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function qg(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yg(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Zg(i,e){i.uniform1iv(this.addr,e)}function Kg(i,e){i.uniform2iv(this.addr,e)}function Jg(i,e){i.uniform3iv(this.addr,e)}function $g(i,e){i.uniform4iv(this.addr,e)}function Qg(i,e){i.uniform1uiv(this.addr,e)}function jg(i,e){i.uniform2uiv(this.addr,e)}function e1(i,e){i.uniform3uiv(this.addr,e)}function t1(i,e){i.uniform4uiv(this.addr,e)}function n1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=nc(af):o=of;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function i1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||uf,s[o])}function r1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=nc(cf):o=hf;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function s1(i,e,t){let n=this.cache,r=e.length,s=tc(t,r);Zt(n,s)||(i.uniform1iv(this.addr,s),Kt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||lf,s[o])}function o1(i){switch(i){case 5126:return kg;case 35664:return Vg;case 35665:return Hg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Kg;case 35668:case 35672:return Jg;case 35669:case 35673:return $g;case 5125:return Qg;case 36294:return jg;case 36295:return e1;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return n1;case 35679:case 36299:case 36307:return i1;case 35680:case 36300:case 36308:case 36293:return r1;case 36289:case 36303:case 36311:case 36292:return s1}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}},Ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o1(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},Rl=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function a1(i,e,t){let n=i.name,r=n.length;for(Rl.lastIndex=0;;){let s=Rl.exec(n),o=Rl.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Hh(t,l===void 0?new Il(c,i,e):new Ll(c,i,e));break}else{let p=t.map[c];p===void 0&&(p=new Dl(c),Hh(t,p)),t=p}}}var zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);a1(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Wh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var c1=37297,l1=0;function u1(i,e){let t=i.split(`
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
#define LOW_PRECISION`),e}var b1={[Ki]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function w1(i){return b1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var A1={[Di]:"ENVMAP_MODE_REFRACTION"};function T1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var E1={[ha]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function R1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":E1[i.combine]||"ENVMAP_BLENDING_NONE"}function C1(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=w1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=T1(t),p=R1(t),f=g1(t),g=x1(s),v=r.createProgram(),T,x,h=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Vs).join(`
`),x.length>0&&(x+=`
`)):(T=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Vs).join(`
`),x=[Jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ct.tonemapping_pars_fragment:"",t.toneMapping!==$n?p1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,f1("linearToOutputTexel",t.outputColorSpace),m1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Vs).join(`
`)),o=Nl(o),o=Yh(o,t),o=Zh(o,t),c=Nl(c),c=Yh(c,t),c=Zh(c,t),o=Kh(o),c=Kh(c),t.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===yl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===yl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=h+T+o,R=h+x+c,S=Wh(r,r.VERTEX_SHADER,b),P=Wh(r,r.FRAGMENT_SHADER,R);r.attachShader(v,S),r.attachShader(v,P),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){let W=r.getProgramInfoLog(v)||"",se=r.getShaderInfoLog(S)||"",$=r.getShaderInfoLog(P)||"",oe=W.trim(),H=se.trim(),V=$.trim(),X=!0,D=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,S,P);else{let L=qh(r,S,"vertex"),N=qh(r,P,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+oe+`
`+L+`
`+N)}else oe!==""?it("WebGLProgram: Program Info Log:",oe):(H===""||V==="")&&(D=!1);D&&(C.diagnostics={runnable:X,programLog:oe,vertexShader:{log:H,prefix:T},fragmentShader:{log:V,prefix:x}})}r.deleteShader(S),r.deleteShader(P),m=new zr(r,v),w=v1(r,v)}let m;this.getUniforms=function(){return m===void 0&&E(this),m};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=r.getProgramParameter(v,c1)),O},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=P,this}var P1=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fl(e),t.set(e,n)),n}},Fl=class{constructor(e){this.id=P1++,this.code=e,this.usedTimes=0}};function I1(i){return i===Ni||i===Os||i===zs}function L1(i,e,t,n,r,s){let o=new hs,c=new Ul,a=new Set,l=[],u=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return a.add(m),m===0?"uv":`uv${m}`}function v(m,w,O,C,W,se){let $=C.fog,oe=W.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,X=e.get(m.envMap||H,V),D=f[m.type],L=n.precision;m.precision!==null&&(L=n.getMaxPrecision(m.precision),L!==m.precision&&it("WebGLProgram.getParameters:",m.precision,"not supported, using",L,"instead."));let N=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ee=N!==void 0?N.length:0,Y=0;oe.morphAttributes.position!==void 0&&(Y=1),oe.morphAttributes.normal!==void 0&&(Y=2),oe.morphAttributes.color!==void 0&&(Y=3);let he,G,z,ae;if(D){let Ue=ei[D];he=Ue.vertexShader,G=Ue.fragmentShader}else{he=m.vertexShader,G=m.fragmentShader;let Ue=c.getVertexShaderStage(m),tt=c.getFragmentShaderStage(m);c.update(m,Ue,tt),z=Ue.id,ae=tt.id}let de=i.getRenderTarget(),F=i.state.buffers.depth.getReversed(),q=W.isInstancedMesh===!0,re=W.isBatchedMesh===!0,te=!!m.map,fe=!!m.matcap,me=!!X,ne=me&&X.isPMREMTexture===!0,ie=!!m.aoMap,d=!!m.lightMap,y=!!m.bumpMap&&m.wireframe===!1,A=!!m.normalMap,K=!!m.displacementMap,U=!!m.emissiveMap,Z=!!m.metalnessMap,J=!!m.roughnessMap,be=m.anisotropy>0,k=m.clearcoat>0,Pe=m.diffuseRoughness>0,xe=m.dispersion>0,ge=m.retroreflectivity>0,ve=m.iridescence>0,Ke=m.sheen>0,Le=m.transmission>0,ze=be&&!!m.anisotropyMap,M=k&&!!m.clearcoatMap,_=k&&!!m.clearcoatNormalMap,B=k&&!!m.clearcoatRoughnessMap,ce=Pe&&!!m.diffuseRoughnessMap,le=ve&&!!m.iridescenceMap,Te=ve&&!!m.iridescenceThicknessMap,Ae=Ke&&!!m.sheenColorMap,pe=Ke&&!!m.sheenRoughnessMap,ye=!!m.specularMap,Ne=!!m.specularColorMap,Ge=!!m.specularIntensityMap,Q=Le&&!!m.transmissionMap,Se=Le&&!!m.thicknessMap,Re=!!m.gradientMap,De=!!m.alphaMap,Fe=m.alphaTest>0,Ve=!!m.alphaHash,Qe=!!m.extensions,Ce=$n;m.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Ce=i.toneMapping);let ot=ne?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,ke={shaderID:D,shaderType:m.type,shaderName:m.name,vertexShader:he,fragmentShader:G,defines:m.defines,customVertexShaderID:z,customFragmentShaderID:ae,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:L,batching:re,batchingColor:re&&W._colorsTexture!==null,instancing:q,instancingColor:q&&W.instanceColor!==null,instancingMorph:q&&W.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:pt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:te,matcap:fe,envMap:me,envMapMode:me&&X.mapping,envMapPMREM:ne,envMapMaxLod:ne?ot.length-1:null,envMapSize:ne?ot[0].width:null,aoMap:ie,lightMap:d,bumpMap:y,normalMap:A,displacementMap:K,emissiveMap:U,normalMapObjectSpace:A&&m.normalMapType===ph,normalMapTangentSpace:A&&m.normalMapType===Gs,packedNormalMap:A&&m.normalMapType===Gs&&I1(m.normalMap.format),metalnessMap:Z,roughnessMap:J,anisotropy:be,anisotropyMap:ze,clearcoat:k,clearcoatMap:M,clearcoatNormalMap:_,clearcoatRoughnessMap:B,diffuseRoughness:Pe,diffuseRoughnessMap:ce,dispersion:xe,retroreflection:ge,iridescence:ve,iridescenceMap:le,iridescenceThicknessMap:Te,sheen:Ke,sheenColorMap:Ae,sheenRoughnessMap:pe,specularMap:ye,specularColorMap:Ne,specularIntensityMap:Ge,transmission:Le,transmissionMap:Q,thicknessMap:Se,gradientMap:Re,opaque:m.transparent===!1&&m.blending===Ur&&m.alphaToCoverage===!1,alphaMap:De,alphaTest:Fe,alphaHash:Ve,combine:m.combine,mapUv:te&&g(m.map.channel),aoMapUv:ie&&g(m.aoMap.channel),lightMapUv:d&&g(m.lightMap.channel),bumpMapUv:y&&g(m.bumpMap.channel),normalMapUv:A&&g(m.normalMap.channel),displacementMapUv:K&&g(m.displacementMap.channel),emissiveMapUv:U&&g(m.emissiveMap.channel),metalnessMapUv:Z&&g(m.metalnessMap.channel),roughnessMapUv:J&&g(m.roughnessMap.channel),anisotropyMapUv:ze&&g(m.anisotropyMap.channel),clearcoatMapUv:M&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:le&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(m.sheenRoughnessMap.channel),specularMapUv:ye&&g(m.specularMap.channel),specularColorMapUv:Ne&&g(m.specularColorMap.channel),specularIntensityMapUv:Ge&&g(m.specularIntensityMap.channel),transmissionMapUv:Q&&g(m.transmissionMap.channel),thicknessMapUv:Se&&g(m.thicknessMap.channel),alphaMapUv:De&&g(m.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(A||be),vertexNormals:!!oe.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!oe.attributes.uv&&(te||De),fog:!!$,useFog:m.fog===!0,fogExp2:!!$&&$.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||oe.attributes.normal===void 0&&A===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:F,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:oe.attributes.position!==void 0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:Y,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:se.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:te&&m.map.isVideoTexture===!0&&pt.getTransfer(m.map.colorSpace)===vt,decodeVideoTextureEmissive:U&&m.emissiveMap.isVideoTexture===!0&&pt.getTransfer(m.emissiveMap.colorSpace)===vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Yt,flipSided:m.side===Wt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Qe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&m.extensions.multiDraw===!0||re)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ke.vertexUv1s=a.has(1),ke.vertexUv2s=a.has(2),ke.vertexUv3s=a.has(3),a.clear(),ke}function T(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let O in m.defines)w.push(O),w.push(m.defines[O]);return m.isRawShaderMaterial===!1&&(x(w,m),h(w,m)),w.push(m.customProgramCacheKey),w.join()}function x(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function h(m,w){o.disableAll(),w.instancing&&o.enable(0),w.instancingColor&&o.enable(1),w.instancingMorph&&o.enable(2),w.matcap&&o.enable(3),w.envMap&&o.enable(4),w.normalMapObjectSpace&&o.enable(5),w.normalMapTangentSpace&&o.enable(6),w.clearcoat&&o.enable(7),w.iridescence&&o.enable(8),w.alphaTest&&o.enable(9),w.vertexColors&&o.enable(10),w.vertexAlphas&&o.enable(11),w.vertexUv1s&&o.enable(12),w.vertexUv2s&&o.enable(13),w.vertexUv3s&&o.enable(14),w.vertexTangents&&o.enable(15),w.anisotropy&&o.enable(16),w.alphaHash&&o.enable(17),w.batching&&o.enable(18),w.dispersion&&o.enable(19),w.retroreflection&&o.enable(24),w.diffuseRoughness&&o.enable(25),w.batchingColor&&o.enable(20),w.gradientMap&&o.enable(21),w.packedNormalMap&&o.enable(22),w.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),w.numLightProbeGrids>0&&o.enable(22),w.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function b(m){let w=f[m.type],O;if(w){let C=ei[w];O=Ih.clone(C.uniforms)}else O=m.uniforms;return O}function R(m,w){let O=u.get(w);return O!==void 0?++O.usedTimes:(O=new C1(i,w,m,r),l.push(O),u.set(w,O)),O}function S(m){if(--m.usedTimes===0){let w=l.indexOf(m);l[w]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function P(m){c.remove(m)}function E(){c.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:b,acquireProgram:R,releaseProgram:S,releaseShaderCache:P,programs:l,dispose:E}}function D1(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function N1(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qh(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function c(f,g,v,T,x,h){let b=i[e];return b===void 0?(b={id:f.id,object:f,geometry:g,material:v,materialVariant:o(f),groupOrder:T,renderOrder:f.renderOrder,z:x,group:h},i[e]=b):(b.id=f.id,b.object=f,b.geometry=g,b.material=v,b.materialVariant=o(f),b.groupOrder=T,b.renderOrder=f.renderOrder,b.z=x,b.group=h),e++,b}function a(f,g,v,T,x,h,b){b.reversedDepth===!0&&(x=-x);let R=c(f,g,v,T,x,h);v.transmission>0?n.push(R):v.transparent===!0?r.push(R):t.push(R)}function l(f,g,v,T,x,h){let b=c(f,g,v,T,x,h);v.transmission>0?n.unshift(b):v.transparent===!0?r.unshift(b):t.unshift(b)}function u(f,g){t.length>1&&t.sort(f||N1),n.length>1&&n.sort(g||$h),r.length>1&&r.sort(g||$h)}function p(){for(let f=e,g=i.length;f<g;f++){let v=i[f];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:p,sort:u}}function U1(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Qh,i.set(n,[o])):r>=s.length?(o=new Qh,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function F1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new Xe};break;case"SpotLight":t={position:new j,direction:new j,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function B1(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var O1=0;function z1(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function G1(i){let e=new F1,t=B1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new j,s=new ut,o=new ut;function c(l){let u=0,p=0,f=0,g=0,v=0,T=0,x=0,h=0,b=0,R=0,S=0,P=0,E=0,m=0,w=0,O=0;l.sort(z1);for(let W=0,se=l.length;W<se;W++){let $=l[W],oe=$.color,H=$.intensity,V=$.distance,X=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===Ni?X=$.shadow.map.texture:X=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)u+=oe.r*H,p+=oe.g*H,f+=oe.b*H;else if($.isSunLight){let D=e.get($);if(D.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let L=$.shadow,N=t.get($);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize.copy(L.mapSize).multiply(L.getFrameExtents()),n.sunShadow[v]=N,n.sunShadowMap[v]=X;let ee=L.getViewportCount();for(let Y=0;Y<ee;Y++)n.sunShadowMatrix[T+Y]=L.getMatrix(Y),n.sunShadowCascade[T+Y]=L._cascadeData[Y];T+=ee,v++}n.sun[g]=D,g++}else if($.isDirectionalLight){let D=e.get($);if(D.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let L=$.shadow,N=t.get($);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,n.directionalShadow[x]=N,n.directionalShadowMap[x]=X,n.directionalShadowMatrix[x]=$.shadow.matrix,P++}n.directional[x]=D,x++}else if($.isSpotLight){let D=e.get($);D.position.setFromMatrixPosition($.matrixWorld),D.color.copy(oe).multiplyScalar(H),D.distance=V,D.coneCos=Math.cos($.angle),D.penumbraCos=Math.cos($.angle*(1-$.penumbra)),D.decay=$.decay,n.spot[b]=D;let L=$.shadow;if($.map&&(n.spotLightMap[w]=$.map,w++,L.updateMatrices($),$.castShadow&&O++),n.spotLightMatrix[b]=L.matrix,$.castShadow){let N=t.get($);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,n.spotShadow[b]=N,n.spotShadowMap[b]=X,m++}b++}else if($.isRectAreaLight){let D=e.get($);D.color.copy(oe).multiplyScalar(H),D.halfWidth.set($.width*.5,0,0),D.halfHeight.set(0,$.height*.5,0),n.rectArea[R]=D,R++}else if($.isPointLight){let D=e.get($);if(D.color.copy($.color).multiplyScalar($.intensity),D.distance=$.distance,D.decay=$.decay,$.castShadow){let L=$.shadow,N=t.get($);N.shadowIntensity=L.intensity,N.shadowBias=L.bias,N.shadowNormalBias=L.normalBias,N.shadowRadius=L.radius,N.shadowMapSize=L.mapSize,N.shadowCameraNear=L.camera.near,N.shadowCameraFar=L.camera.far,n.pointShadow[h]=N,n.pointShadowMap[h]=X,n.pointShadowMatrix[h]=$.shadow.matrix,E++}n.point[h]=D,h++}else if($.isHemisphereLight){let D=e.get($);D.skyColor.copy($.color).multiplyScalar(H),D.groundColor.copy($.groundColor).multiplyScalar(H),n.hemi[S]=D,S++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=p,n.ambient[2]=f;let C=n.hash;(C.sunLength!==g||C.directionalLength!==x||C.pointLength!==h||C.spotLength!==b||C.rectAreaLength!==R||C.hemiLength!==S||C.numSunShadows!==v||C.numDirectionalShadows!==P||C.numPointShadows!==E||C.numSpotShadows!==m||C.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=x,n.spot.length=b,n.rectArea.length=R,n.point.length=h,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=P,n.directionalShadowMap.length=P,n.directionalShadowMatrix.length=P,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-O,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=O,C.sunLength=g,C.directionalLength=x,C.pointLength=h,C.spotLength=b,C.rectAreaLength=R,C.hemiLength=S,C.numSunShadows=v,C.numDirectionalShadows=P,C.numPointShadows=E,C.numSpotShadows=m,C.numSpotMaps=w,n.version=O1++)}function a(l,u){let p=0,f=0,g=0,v=0,T=0,x=0,h=u.matrixWorldInverse;for(let b=0,R=l.length;b<R;b++){let S=l[b];if(S.isSunLight){let P=n.sun[p];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(h),p++}else if(S.isDirectionalLight){let P=n.directional[f];P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(h),f++}else if(S.isSpotLight){let P=n.spot[v];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(h),P.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(h),v++}else if(S.isRectAreaLight){let P=n.rectArea[T];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(h),o.identity(),s.copy(S.matrixWorld),s.premultiply(h),o.extractRotation(s),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),T++}else if(S.isPointLight){let P=n.point[g];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(h),g++}else if(S.isHemisphereLight){let P=n.hemi[x];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(h),x++}}}return{setup:c,setupView:a,state:n}}function jh(i){let e=new G1(i),t=[],n=[],r=[];function s(p){u.camera=p,t.length=0,n.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function c(p){n.push(p)}function a(){e.setup(t),r.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function k1(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new jh(i),e.set(r,[c])):s>=o.length?(c=new jh(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var V1=`void main() {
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
}`,W1=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],X1=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],ef=new ut,ks=new j,Cl=new j;function q1(i,e,t){let n=new Ei,r=new Ee,s=new Ee,o=new St,c=new Jo,a=new $o,l={},u=t.maxTextureSize,p={[Li]:Wt,[Wt]:Li,[Yt]:Yt},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:V1,fragmentShader:H1}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let v=new at;v.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new qe(v,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ki;let h=this.type;this.render=function(E,m,w){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||E.length===0)return;this.type===Xu&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ki);let O=i.getRenderTarget(),C=i.getActiveCubeFace(),W=i.getActiveMipmapLevel(),se=i.state;se.setBlending(pi),se.buffers.depth.getReversed()===!0?se.buffers.color.setClear(0,0,0,0):se.buffers.color.setClear(1,1,1,1),se.buffers.depth.setTest(!0),se.setScissorTest(!1);let $=h!==this.type;$&&m.traverse(function(oe){oe.material&&(Array.isArray(oe.material)?oe.material.forEach(H=>H.needsUpdate=!0):oe.material.needsUpdate=!0)});for(let oe=0,H=E.length;oe<H;oe++){let V=E[oe],X=V.shadow;if(X===void 0){it("WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let D=X.getFrameExtents();r.multiply(D),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/D.x),r.x=s.x*D.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/D.y),r.y=s.y*D.y,X.mapSize.y=s.y));let L=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=L,X.map===null||$===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Nr){if(V.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new dn(r.x,r.y,{format:Ni,type:Mn,minFilter:Gt,magFilter:Gt,generateMipmaps:!1}),X.map.texture.name=V.name+".shadowMap",X.map.depthTexture=new fi(r.x,r.y,pn),X.map.depthTexture.name=V.name+".shadowMapDepth",X.map.depthTexture.format=Zn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Bt,X.map.depthTexture.magFilter=Bt}else V.isPointLight?(X.map=new Hs(r.x),X.map.depthTexture=new gs(r.x,Hn)):(X.map=new dn(r.x,r.y),X.map.depthTexture=new fi(r.x,r.y,Hn)),X.map.depthTexture.name=V.name+".shadowMap",X.map.depthTexture.format=Zn,this.type===Ki?(X.map.depthTexture.compareFunction=L?vl:xl,X.map.depthTexture.minFilter=Gt,X.map.depthTexture.magFilter=Gt):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Bt,X.map.depthTexture.magFilter=Bt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==r.x||X.map.height!==r.y)&&X.map.setSize(r.x,r.y);let N=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();V.isPointLight!==!0&&X.updateMatrices(V,w);let ee=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let Y=0;Y<N;Y++){let he=X.getCamera(Y);if(V.isPointLight){let G=X.camera,z=X.matrix,ae=V.distance||G.far;ae!==G.far&&(G.far=ae,G.updateProjectionMatrix()),ks.setFromMatrixPosition(V.matrixWorld),G.position.copy(ks),Cl.copy(G.position),Cl.add(W1[Y]),G.up.copy(X1[Y]),G.lookAt(Cl),G.updateMatrixWorld(),z.makeTranslation(-ks.x,-ks.y,-ks.z),ef.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),X._frustum.setFromProjectionMatrix(ef,G.coordinateSystem,G.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(X.map),i.clear());let G=X.getViewport(Y);o.set(s.x*G.x,s.y*G.y,s.x*G.z,s.y*G.w),se.viewport(o)}n=X.getFrustum(Y),S(m,w,he,V,ee,this.type)}X.isPointLightShadow!==!0&&this.type===Nr&&b(X,w),X.needsUpdate=!1}h=this.type,x.needsUpdate=!1,i.setRenderTarget(O,C,W)};function b(E,m){let w=e.update(T);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new dn(r.x,r.y,{format:Ni,type:Mn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(m,null,w,f,T,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(m,null,w,g,T,null)}function R(E,m,w,O){let C=null,W=w.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(W!==void 0)C=W;else if(C=w.isPointLight===!0?a:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let se=C.uuid,$=m.uuid,oe=l[se];oe===void 0&&(oe={},l[se]=oe);let H=oe[$];H===void 0&&(H=C.clone(),oe[$]=H,m.addEventListener("dispose",P)),C=H}if(C.visible=m.visible,C.wireframe=m.wireframe,O===Nr?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:p[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let se=i.properties.get(C);se.light=w}return C}function S(E,m,w,O,C,W){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&W===Nr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,E.matrixWorld);let oe=e.update(E),H=E.material;if(Array.isArray(H)){let V=oe.groups;for(let X=0,D=V.length;X<D;X++){let L=V[X],N=H[L.materialIndex];if(N&&N.visible){let ee=R(E,N,O,W);E.onBeforeShadow(i,E,m,w,oe,ee,L),i.renderBufferDirect(w,null,oe,ee,E,L),E.onAfterShadow(i,E,m,w,oe,ee,L)}}}else if(H.visible){let V=R(E,H,O,W);E.onBeforeShadow(i,E,m,w,oe,V,null),i.renderBufferDirect(w,null,oe,V,E,null),E.onAfterShadow(i,E,m,w,oe,V,null)}}let $=E.children;for(let oe=0,H=$.length;oe<H;oe++)S($[oe],m,w,O,C,W)}function P(E){E.target.removeEventListener("dispose",P);for(let w in l){let O=l[w],C=E.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function Y1(i,e){function t(){let Q=!1,Se=new St,Re=null,De=new St(0,0,0,0);return{setMask:function(Fe){Re!==Fe&&!Q&&(i.colorMask(Fe,Fe,Fe,Fe),Re=Fe)},setLocked:function(Fe){Q=Fe},setClear:function(Fe,Ve,Qe,Ce,ot){ot===!0&&(Fe*=Ce,Ve*=Ce,Qe*=Ce),Se.set(Fe,Ve,Qe,Ce),De.equals(Se)===!1&&(i.clearColor(Fe,Ve,Qe,Ce),De.copy(Se))},reset:function(){Q=!1,Re=null,De.set(-1,0,0,0)}}}function n(){let Q=!1,Se=!1,Re=null,De=null,Fe=null;return{setReversed:function(Ve){if(Se!==Ve){let Qe=e.get("EXT_clip_control");Ve?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),Se=Ve;let Ce=Fe;Fe=null,this.setClear(Ce)}},getReversed:function(){return Se},setTest:function(Ve){Ve?F(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Ve){Re!==Ve&&!Q&&(i.depthMask(Ve),Re=Ve)},setFunc:function(Ve){if(Se&&(Ve=Ah[Ve]),De!==Ve){switch(Ve){case Po:i.depthFunc(i.NEVER);break;case Io:i.depthFunc(i.ALWAYS);break;case Lo:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case Do:i.depthFunc(i.EQUAL);break;case No:i.depthFunc(i.GEQUAL);break;case Uo:i.depthFunc(i.GREATER);break;case Fo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}De=Ve}},setLocked:function(Ve){Q=Ve},setClear:function(Ve){Fe!==Ve&&(Fe=Ve,Se&&(Ve=1-Ve),i.clearDepth(Ve))},reset:function(){Q=!1,Re=null,De=null,Fe=null,Se=!1}}}function r(){let Q=!1,Se=null,Re=null,De=null,Fe=null,Ve=null,Qe=null,Ce=null,ot=null;return{setTest:function(ke){Q||(ke?F(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(ke){Se!==ke&&!Q&&(i.stencilMask(ke),Se=ke)},setFunc:function(ke,Ue,tt){(Re!==ke||De!==Ue||Fe!==tt)&&(i.stencilFunc(ke,Ue,tt),Re=ke,De=Ue,Fe=tt)},setOp:function(ke,Ue,tt){(Ve!==ke||Qe!==Ue||Ce!==tt)&&(i.stencilOp(ke,Ue,tt),Ve=ke,Qe=Ue,Ce=tt)},setLocked:function(ke){Q=ke},setClear:function(ke){ot!==ke&&(i.clearStencil(ke),ot=ke)},reset:function(){Q=!1,Se=null,Re=null,De=null,Fe=null,Ve=null,Qe=null,Ce=null,ot=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},p={},f={},g=new WeakMap,v=[],T=null,x=!1,h=null,b=null,R=null,S=null,P=null,E=null,m=null,w=new Xe(0,0,0),O=0,C=!1,W=null,se=null,$=null,oe=null,H=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,D=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(L)[1]),X=D>=1):L.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),X=D>=2);let N=null,ee={},Y=i.getParameter(i.SCISSOR_BOX),he=i.getParameter(i.VIEWPORT),G=new St().fromArray(Y),z=new St().fromArray(he);function ae(Q,Se,Re,De){let Fe=new Uint8Array(4),Ve=i.createTexture();i.bindTexture(Q,Ve),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<Re;Qe++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,De,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(Se+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Ve}let de={};de[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),F(i.DEPTH_TEST),o.setFunc(yr),A(!1),K(Qc),F(i.CULL_FACE),d(pi);function F(Q){u[Q]!==!0&&(i.enable(Q),u[Q]=!0)}function q(Q){u[Q]!==!1&&(i.disable(Q),u[Q]=!1)}function re(Q,Se){return Q===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===Se&&f[i.READ_FRAMEBUFFER]===Se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Se),f[i.DRAW_FRAMEBUFFER]=Se,f[i.READ_FRAMEBUFFER]=Se,!0):f[Q]===Se?!1:(i.bindFramebuffer(Q,Se),f[Q]=Se,!0)}function te(Q){return Q===i.FRAMEBUFFER&&(Q=i.DRAW_FRAMEBUFFER),f[Q]||null}function fe(Q,Se){let Re=v,De=!1;if(Q){Re=g.get(Se),Re===void 0&&(Re=[],g.set(Se,Re));let Fe=Q.textures;if(Re.length!==Fe.length||Re[0]!==i.COLOR_ATTACHMENT0){for(let Ve=0,Qe=Fe.length;Ve<Qe;Ve++)Re[Ve]=i.COLOR_ATTACHMENT0+Ve;Re.length=Fe.length,De=!0}}else Re[0]!==i.BACK&&(Re[0]=i.BACK,De=!0);De&&i.drawBuffers(Re)}function me(Q){return T!==Q?(i.useProgram(Q),T=Q,!0):!1}let ne={[$i]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};ne[Ku]=i.MIN,ne[Ju]=i.MAX;let ie={[$u]:i.ZERO,[Qu]:i.ONE,[ju]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[sh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[th]:i.DST_ALPHA,[eh]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[ah]:i.ONE_MINUS_CONSTANT_COLOR,[ch]:i.CONSTANT_ALPHA,[lh]:i.ONE_MINUS_CONSTANT_ALPHA};function d(Q,Se,Re,De,Fe,Ve,Qe,Ce,ot,ke){if(Q===pi){x===!0&&(q(i.BLEND),x=!1);return}if(x===!1&&(F(i.BLEND),x=!0),Q!==qu){if(Q!==h||ke!==C){if((b!==$i||P!==$i)&&(i.blendEquation(i.FUNC_ADD),b=$i,P=$i),ke)switch(Q){case Ur:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case el:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:nt("WebGLState: Invalid blending: ",Q);break}else switch(Q){case Ur:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case el:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",Q);break}R=null,S=null,E=null,m=null,w.set(0,0,0),O=0,h=Q,C=ke}return}Fe=Fe||Se,Ve=Ve||Re,Qe=Qe||De,(Se!==b||Fe!==P)&&(i.blendEquationSeparate(ne[Se],ne[Fe]),b=Se,P=Fe),(Re!==R||De!==S||Ve!==E||Qe!==m)&&(i.blendFuncSeparate(ie[Re],ie[De],ie[Ve],ie[Qe]),R=Re,S=De,E=Ve,m=Qe),(Ce.equals(w)===!1||ot!==O)&&(i.blendColor(Ce.r,Ce.g,Ce.b,ot),w.copy(Ce),O=ot),h=Q,C=!1}function y(Q,Se){Q.side===Yt?q(i.CULL_FACE):F(i.CULL_FACE);let Re=Q.side===Wt;Se&&(Re=!Re),A(Re),Q.blending===Ur&&Q.transparent===!1?d(pi):d(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let De=Q.stencilWrite;c.setTest(De),De&&(c.setMask(Q.stencilWriteMask),c.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),c.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Z(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?F(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function A(Q){W!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),W=Q)}function K(Q){Q!==Hu?(F(i.CULL_FACE),Q!==se&&(Q===Qc?i.cullFace(i.BACK):Q===Wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),se=Q}function U(Q){Q!==$&&(X&&i.lineWidth(Q),$=Q)}function Z(Q,Se,Re){Q?(F(i.POLYGON_OFFSET_FILL),(oe!==Se||H!==Re)&&(oe=Se,H=Re,o.getReversed()&&(Se=-Se,Re=-Re),i.polygonOffset(Se,Re))):q(i.POLYGON_OFFSET_FILL)}function J(Q){Q?F(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function be(Q){Q===void 0&&(Q=i.TEXTURE0+V-1),N!==Q&&(i.activeTexture(Q),N=Q)}function k(Q,Se,Re){Re===void 0&&(N===null?Re=i.TEXTURE0+V-1:Re=N);let De=ee[Re];De===void 0&&(De={type:void 0,texture:void 0},ee[Re]=De),(De.type!==Q||De.texture!==Se)&&(N!==Re&&(i.activeTexture(Re),N=Re),i.bindTexture(Q,Se||de[Q]),De.type=Q,De.texture=Se)}function Pe(){let Q=ee[N];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function xe(){try{i.compressedTexImage2D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function ve(){try{i.texSubImage2D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function Ke(){try{i.texSubImage3D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function ze(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function M(){try{i.texStorage2D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function _(){try{i.texStorage3D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function B(){try{i.texImage2D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function ce(){try{i.texImage3D(...arguments)}catch(Q){nt("WebGLState:",Q)}}function le(Q){return p[Q]!==void 0?p[Q]:i.getParameter(Q)}function Te(Q,Se){p[Q]!==Se&&(i.pixelStorei(Q,Se),p[Q]=Se)}function Ae(Q){G.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),G.copy(Q))}function pe(Q){z.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),z.copy(Q))}function ye(Q,Se){let Re=l.get(Se);Re===void 0&&(Re=new WeakMap,l.set(Se,Re));let De=Re.get(Q);De===void 0&&(De=i.getUniformBlockIndex(Se,Q.name),i.uniformBlockBinding(Se,De,De),Re.set(Q,De))}function Ne(Q,Se,Re){let Fe=l.get(Se).get(Q);a[Fe]!==Re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,Re),a[Fe]=Re)}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},p={},N=null,ee={},f={},a={},g=new WeakMap,v=[],T=null,x=!1,h=null,b=null,R=null,S=null,P=null,E=null,m=null,w=new Xe(0,0,0),O=0,C=!1,W=null,se=null,$=null,oe=null,H=null,G.set(0,0,i.canvas.width,i.canvas.height),z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:F,disable:q,bindFramebuffer:re,getBoundFramebuffer:te,drawBuffers:fe,useProgram:me,setBlending:d,setMaterial:y,setFlipSided:A,setCullFace:K,setLineWidth:U,setPolygonOffset:Z,setScissorTest:J,activeTexture:be,bindTexture:k,unbindTexture:Pe,compressedTexImage2D:xe,compressedTexImage3D:ge,texImage2D:B,texImage3D:ce,pixelStorei:Te,getParameter:le,updateUBOMapping:ye,uniformBlockBinding:Ne,texStorage2D:M,texStorage3D:_,texSubImage2D:ve,texSubImage3D:Ke,compressedTexSubImage2D:Le,compressedTexSubImage3D:ze,scissor:Ae,viewport:pe,reset:Ge}}function Z1(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,p=new Set,f,g=new WeakMap,v=new Set,T=new FinalizationRegistry(M=>v.delete(M)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(M,_){return x?new OffscreenCanvas(M,_):Sr("canvas")}function b(M,_,B){let ce=1,le=ze(M);if((le.width>B||le.height>B)&&(ce=B/Math.max(le.width,le.height)),ce<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){let Te=Math.floor(ce*le.width),Ae=Math.floor(ce*le.height);f===void 0&&(f=h(Te,Ae));let pe=_?h(Te,Ae):f;return pe.width=Te,pe.height=Ae,pe.getContext("2d").drawImage(M,0,0,Te,Ae),it("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Te+"x"+Ae+")."),pe}else return"data"in M&&it("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),M;return M}function R(M){return M.type===pn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:M.generateMipmaps}function S(M){i.generateMipmap(M)}function P(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(M,_,B,ce,le,Te=!1){if(M!==null){if(i[M]!==void 0)return i[M];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let Ae;ce&&(Ae=e.get("EXT_texture_norm16"),Ae||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=_;if(_===i.RED&&(B===i.FLOAT&&(pe=i.R32F),B===i.HALF_FLOAT&&(pe=i.R16F),B===i.UNSIGNED_BYTE&&(pe=i.R8),B===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.R16_EXT),B===i.SHORT&&Ae&&(pe=Ae.R16_SNORM_EXT)),_===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(pe=i.R8UI),B===i.UNSIGNED_SHORT&&(pe=i.R16UI),B===i.UNSIGNED_INT&&(pe=i.R32UI),B===i.BYTE&&(pe=i.R8I),B===i.SHORT&&(pe=i.R16I),B===i.INT&&(pe=i.R32I)),_===i.RG&&(B===i.FLOAT&&(pe=i.RG32F),B===i.HALF_FLOAT&&(pe=i.RG16F),B===i.UNSIGNED_BYTE&&(pe=i.RG8),B===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.RG16_EXT),B===i.SHORT&&Ae&&(pe=Ae.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(pe=i.RG8UI),B===i.UNSIGNED_SHORT&&(pe=i.RG16UI),B===i.UNSIGNED_INT&&(pe=i.RG32UI),B===i.BYTE&&(pe=i.RG8I),B===i.SHORT&&(pe=i.RG16I),B===i.INT&&(pe=i.RG32I)),_===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),B===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),B===i.UNSIGNED_INT&&(pe=i.RGB32UI),B===i.BYTE&&(pe=i.RGB8I),B===i.SHORT&&(pe=i.RGB16I),B===i.INT&&(pe=i.RGB32I)),_===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),B===i.UNSIGNED_INT&&(pe=i.RGBA32UI),B===i.BYTE&&(pe=i.RGBA8I),B===i.SHORT&&(pe=i.RGBA16I),B===i.INT&&(pe=i.RGBA32I)),_===i.RGB&&(B===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.RGB16_EXT),B===i.SHORT&&Ae&&(pe=Ae.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),_===i.RGBA){let ye=Te?us:pt.getTransfer(le);B===i.FLOAT&&(pe=i.RGBA32F),B===i.HALF_FLOAT&&(pe=i.RGBA16F),B===i.UNSIGNED_BYTE&&(pe=ye===vt?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&Ae&&(pe=Ae.RGBA16_EXT),B===i.SHORT&&Ae&&(pe=Ae.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function m(M,_){let B;return M?_===null||_===Hn||_===Qi?B=i.DEPTH24_STENCIL8:_===pn?B=i.DEPTH32F_STENCIL8:_===Fr&&(B=i.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Hn||_===Qi?B=i.DEPTH_COMPONENT24:_===pn?B=i.DEPTH_COMPONENT32F:_===Fr&&(B=i.DEPTH_COMPONENT16),B}function w(M,_){return R(M)===!0||M.isFramebufferTexture&&M.minFilter!==Bt&&M.minFilter!==Gt?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function O(M){let _=new WeakRef(M);n.get(M).__ref=_,v.add(_),T.register(M,_,_)}function C(M){let _=n.get(M).__ref;_!==void 0&&(v.delete(_),T.unregister(_))}function W(M){$(M.target)}function se(M){oe(M.target)}function $(M){M.removeEventListener("dispose",W),C(M),V(M),M.isVideoTexture&&u.delete(M),M.isHTMLTexture&&p.delete(M)}function oe(M){M.removeEventListener("dispose",se),C(M),D(M)}function H(){for(let M of v){let _=M.deref();_!==void 0&&(_.isRenderTarget===!0?oe(_):$(_))}v.clear(),p.clear()}function V(M){let _=n.get(M);if(_.__webglInit===void 0)return;let B=M.source,ce=g.get(B);if(ce){let le=ce[_.__cacheKey];le.usedTimes--,le.usedTimes===0&&X(M),Object.keys(ce).length===0&&g.delete(B)}n.remove(M)}function X(M){let _=n.get(M);i.deleteTexture(_.__webglTexture);let B=M.source,ce=g.get(B);delete ce[_.__cacheKey],o.memory.textures--}function D(M){let _=n.get(M);_.__depthDisposeCallback&&_.__depthDisposeCallback();let B=M.depthTexture;if(B&&B.renderTarget===M&&$(B),M.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(_.__webglFramebuffer[le]))for(let Te=0;Te<_.__webglFramebuffer[le].length;Te++)i.deleteFramebuffer(_.__webglFramebuffer[le][Te]);else i.deleteFramebuffer(_.__webglFramebuffer[le]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[le])}else{if(Array.isArray(_.__webglFramebuffer))for(let le=0;le<_.__webglFramebuffer.length;le++)i.deleteFramebuffer(_.__webglFramebuffer[le]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let le=0;le<_.__webglColorRenderbuffer.length;le++)_.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[le]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let ce=M.textures;for(let le=0,Te=ce.length;le<Te;le++){let Ae=n.get(ce[le]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(ce[le])}n.remove(M)}let L=0;function N(){L=0}function ee(){return L}function Y(M){L=M}function he(){let M=L;return M>=r.maxTextures&&it("WebGLTextures: Trying to use "+(M+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,M}function G(M){let _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.mipmapsAutoUpdate),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function z(M,_){let B=n.get(M);if(M.isVideoTexture&&Ke(M),M.isRenderTargetTexture===!1&&M.isExternalTexture!==!0&&M.version>0&&B.__version!==M.version){let ce=M.image;if(ce===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{d(B,M,_);return}}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+_)}function ae(M,_){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){d(B,M,_);return}else M.isExternalTexture&&(B.__webglTexture=M.sourceTexture?M.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+_)}function de(M,_){let B=n.get(M);if(M.isRenderTargetTexture===!1&&M.version>0&&B.__version!==M.version){d(B,M,_);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+_)}function F(M,_){let B=n.get(M);if(M.version>0&&B.__version!==M.version){y(B,M,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+_)}let q={[$t]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ht]:i.MIRRORED_REPEAT},re={[Bt]:i.NEAREST,[fa]:i.NEAREST_MIPMAP_NEAREST,[ul]:i.NEAREST_MIPMAP_LINEAR,[Gt]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},te={[gh]:i.NEVER,[_l]:i.ALWAYS,[xh]:i.LESS,[xl]:i.LEQUAL,[vh]:i.EQUAL,[vl]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function fe(M,_){let B=_.magFilter,ce=_.minFilter;if(_.type===pn&&_.format!==Zn&&_.format!==Qn&&e.has("OES_texture_float_linear")===!1&&((B!==Bt||ce!==Bt&&ce!==fa)&&Yn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Bt,ce=ce!==Bt&&ce!==Gt&&_.mipmaps.length>0?fa:Bt),i.texParameteri(M,i.TEXTURE_WRAP_S,q[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,q[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,q[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,re[B]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,re[ce]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,te[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Bt||_.minFilter!==ul&&_.minFilter!==gi||_.type===pn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(M,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,r.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function me(M,_){let B=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",W),O(_));let ce=_.source,le=g.get(ce);le===void 0&&(le={},g.set(ce,le));let Te=G(_);if(Te!==M.__cacheKey){le[Te]===void 0&&(le[Te]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,B=!0),le[Te].usedTimes++;let Ae=le[M.__cacheKey];Ae!==void 0&&(le[M.__cacheKey].usedTimes--,Ae.usedTimes===0&&X(_)),M.__cacheKey=Te,M.__webglTexture=le[Te].texture}return B}function ne(M,_,B){return Math.floor(Math.floor(M/B)/_)}function ie(M,_,B,ce){let Te=M.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,B,ce,_.data);else{Te.sort((Ge,Q)=>Ge.start-Q.start);let Ae=0;for(let Ge=1;Ge<Te.length;Ge++){let Q=Te[Ae],Se=Te[Ge],Re=Q.start+Q.count,De=ne(Se.start,_.width,4),Fe=ne(Q.start,_.width,4);Se.start<=Re+1&&De===Fe&&ne(Se.start+Se.count-1,_.width,4)===De?Q.count=Math.max(Q.count,Se.start+Se.count-Q.start):(++Ae,Te[Ae]=Se)}Te.length=Ae+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ye=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Ge=0,Q=Te.length;Ge<Q;Ge++){let Se=Te[Ge],Re=Math.floor(Se.start/4),De=Math.ceil(Se.count/4),Fe=Re%_.width,Ve=Math.floor(Re/_.width),Qe=De,Ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Ve,Qe,Ce,B,ce,_.data)}M.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function d(M,_,B){let ce=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ce=i.TEXTURE_3D);let le=me(M,_),Te=_.source;t.bindTexture(ce,M.__webglTexture,i.TEXTURE0+B);let Ae=n.get(Te);if(Te.version!==Ae.__version||le===!0){if(t.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Ce=pt.getPrimaries(pt.workingColorSpace),ot=_.colorSpace===Dt?null:pt.getPrimaries(_.colorSpace),ke=_.colorSpace===Dt||Ce===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let ye=b(_.image,!1,r.maxTextureSize);ye=Le(_,ye);let Ne=s.convert(_.format,_.colorSpace),Ge=s.convert(_.type),Q=E(_.internalFormat,Ne,Ge,_.normalized,_.colorSpace,_.isVideoTexture);fe(ce,_);let Se,Re=_.mipmaps,De=_.isVideoTexture!==!0,Fe=Ae.__version===void 0||le===!0,Ve=Te.dataReady,Qe=w(_,ye);if(_.isDepthTexture)Q=m(_.format===Qn,_.type),Fe&&(De?t.texStorage2D(i.TEXTURE_2D,1,Q,ye.width,ye.height):t.texImage2D(i.TEXTURE_2D,0,Q,ye.width,ye.height,0,Ne,Ge,null));else if(_.isDataTexture)if(Re.length>0){De&&Fe&&t.texStorage2D(i.TEXTURE_2D,Qe,Q,Re[0].width,Re[0].height);for(let Ce=0,ot=Re.length;Ce<ot;Ce++)Se=Re[Ce],De?Ve&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Se.width,Se.height,Ne,Ge,Se.data):t.texImage2D(i.TEXTURE_2D,Ce,Q,Se.width,Se.height,0,Ne,Ge,Se.data);_.generateMipmaps=!1}else De?(Fe&&t.texStorage2D(i.TEXTURE_2D,Qe,Q,ye.width,ye.height),Ve&&ie(_,ye,Ne,Ge)):t.texImage2D(i.TEXTURE_2D,0,Q,ye.width,ye.height,0,Ne,Ge,ye.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){De&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,Q,Re[0].width,Re[0].height,ye.depth);for(let Ce=0,ot=Re.length;Ce<ot;Ce++)if(Se=Re[Ce],_.format!==Sn)if(Ne!==null)if(De){if(Ve)if(_.layerUpdates.size>0){let ke=El(Se.width,Se.height,_.format,_.type);for(let Ue of _.layerUpdates){let tt=Se.data.subarray(Ue*ke/Se.data.BYTES_PER_ELEMENT,(Ue+1)*ke/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,Ue,Se.width,Se.height,1,Ne,tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Se.width,Se.height,ye.depth,Ne,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ce,Q,Se.width,Se.height,ye.depth,0,Se.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?Ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ce,0,0,0,Se.width,Se.height,ye.depth,Ne,Ge,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ce,Q,Se.width,Se.height,ye.depth,0,Ne,Ge,Se.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{De&&Fe&&t.texStorage2D(i.TEXTURE_2D,Qe,Q,Re[0].width,Re[0].height);for(let Ce=0,ot=Re.length;Ce<ot;Ce++)Se=Re[Ce],_.format!==Sn?Ne!==null?De?Ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ce,0,0,Se.width,Se.height,Ne,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,Ce,Q,Se.width,Se.height,0,Se.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?Ve&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Se.width,Se.height,Ne,Ge,Se.data):t.texImage2D(i.TEXTURE_2D,Ce,Q,Se.width,Se.height,0,Ne,Ge,Se.data)}else if(_.isDataArrayTexture)if(De){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,Q,ye.width,ye.height,ye.depth),Ve)if(_.layerUpdates.size>0){let Ce=El(ye.width,ye.height,_.format,_.type);for(let ot of _.layerUpdates){let ke=ye.data.subarray(ot*Ce/ye.data.BYTES_PER_ELEMENT,(ot+1)*Ce/ye.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ye.width,ye.height,1,Ne,Ge,ke)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Ne,Ge,ye.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Q,ye.width,ye.height,ye.depth,0,Ne,Ge,ye.data);else if(_.isData3DTexture)De?(Fe&&t.texStorage3D(i.TEXTURE_3D,Qe,Q,ye.width,ye.height,ye.depth),Ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Ne,Ge,ye.data)):t.texImage3D(i.TEXTURE_3D,0,Q,ye.width,ye.height,ye.depth,0,Ne,Ge,ye.data);else if(_.isFramebufferTexture){if(Fe)if(De)t.texStorage2D(i.TEXTURE_2D,Qe,Q,ye.width,ye.height);else{let Ce=ye.width,ot=ye.height;for(let ke=0;ke<Qe;ke++)t.texImage2D(i.TEXTURE_2D,ke,Q,Ce,ot,0,Ne,Ge,null),Ce>>=1,ot>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ce=i.canvas;if(Ce.getAttribute("content")!=="drawable"&&Ce.setAttribute("content","drawable"),ye.hasAttribute("drawable")||ye.setAttribute("drawable",""),ye.parentNode!==Ce){Ce.appendChild(ye),p.add(_),Ce.onpaint=tt=>{let Pt=tt.changedElements;for(let Xt of p)Pt.includes(Xt.image)&&(Xt.needsUpdate=!0)},Ce.requestPaint();return}let ot;try{ot=Ce.getElementImageDefaultSize(ye)}catch(tt){if(tt.name!=="InvalidStateError")throw tt;Ce.requestPaint();return}let ke=Math.ceil(ot.width),Ue=Math.ceil(ot.height);if(ke===0||Ue===0)return;(Fe||M.__width!==ke||M.__height!==Ue)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,ke,Ue,0,i.RGBA,i.UNSIGNED_BYTE,null),M.__width=ke,M.__height=Ue),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ye,{width:ke,height:Ue}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Re.length>0){if(De&&Fe){let Ce=ze(Re[0]);t.texStorage2D(i.TEXTURE_2D,Qe,Q,Ce.width,Ce.height)}for(let Ce=0,ot=Re.length;Ce<ot;Ce++)Se=Re[Ce],De?Ve&&t.texSubImage2D(i.TEXTURE_2D,Ce,0,0,Ne,Ge,Se):t.texImage2D(i.TEXTURE_2D,Ce,Q,Ne,Ge,Se);_.generateMipmaps=!1}else if(De){if(Fe){let Ce=ze(ye);t.texStorage2D(i.TEXTURE_2D,Qe,Q,Ce.width,Ce.height)}Ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Ge,ye)}else t.texImage2D(i.TEXTURE_2D,0,Q,Ne,Ge,ye);R(_)&&_.mipmapsAutoUpdate===!0&&S(ce),Ae.__version=Te.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function y(M,_,B){if(_.image.length!==6)return;let ce=me(M,_),le=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+B);let Te=n.get(le);if(le.version!==Te.__version||ce===!0){t.activeTexture(i.TEXTURE0+B);let Ae=pt.getPrimaries(pt.workingColorSpace),pe=_.colorSpace===Dt?null:pt.getPrimaries(_.colorSpace),ye=_.colorSpace===Dt||Ae===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let Ne=_.isCompressedTexture||_.image[0].isCompressedTexture,Ge=_.image[0]&&_.image[0].isDataTexture,Q=[];for(let Ue=0;Ue<6;Ue++)!Ne&&!Ge?Q[Ue]=b(_.image[Ue],!0,r.maxCubemapSize):Q[Ue]=Ge?_.image[Ue].image:_.image[Ue],Q[Ue]=Le(_,Q[Ue]);let Se=Q[0],Re=s.convert(_.format,_.colorSpace),De=s.convert(_.type),Fe=E(_.internalFormat,Re,De,_.normalized,_.colorSpace),Ve=_.isVideoTexture!==!0,Qe=Te.__version===void 0||ce===!0,Ce=le.dataReady,ot=w(_,Se);fe(i.TEXTURE_CUBE_MAP,_);let ke;if(_.isDepthTexture){if(Fe=m(_.format===Qn,_.type),Qe)if(Ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,Se.width,Se.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Fe,Se.width,Se.height,0,Re,De,null)}else if(Ne){Ve&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Fe,Se.width,Se.height);for(let Ue=0;Ue<6;Ue++){ke=Q[Ue].mipmaps;for(let tt=0;tt<ke.length;tt++){let Pt=ke[tt];_.format!==Sn?Re!==null?Ve?Ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,0,0,Pt.width,Pt.height,Re,Pt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,Fe,Pt.width,Pt.height,0,Pt.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,0,0,Pt.width,Pt.height,Re,De,Pt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt,Fe,Pt.width,Pt.height,0,Re,De,Pt.data)}}}else{if(ke=_.mipmaps,Ve&&Qe){ke.length>0&&ot++;let Ue=ze(Q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Fe,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(Ge){Ve?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Q[Ue].width,Q[Ue].height,Re,De,Q[Ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Fe,Q[Ue].width,Q[Ue].height,0,Re,De,Q[Ue].data);for(let tt=0;tt<ke.length;tt++){let Xt=ke[tt].image[Ue].image;Ve?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,0,0,Xt.width,Xt.height,Re,De,Xt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,Fe,Xt.width,Xt.height,0,Re,De,Xt.data)}}else{Ve?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,Re,De,Q[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,Fe,Re,De,Q[Ue]);for(let tt=0;tt<ke.length;tt++){let Pt=ke[tt];Ve?Ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,0,0,Re,De,Pt.image[Ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,tt+1,Fe,Re,De,Pt.image[Ue])}}}R(_)&&_.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Te.__version=le.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function A(M,_,B,ce,le,Te){let Ae=s.convert(B.format,B.colorSpace),pe=s.convert(B.type),ye=E(B.internalFormat,Ae,pe,B.normalized,B.colorSpace),Ne=n.get(_),Ge=n.get(B);if(Ge.__renderTarget=_,!Ne.__hasExternalTextures){let Q=Math.max(1,_.width>>Te),Se=Math.max(1,_.height>>Te);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,Te,ye,Q,Se,_.depth,0,Ae,pe,null):t.texImage2D(le,Te,ye,Q,Se,0,Ae,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,M),ve(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,le,Ge.__webglTexture,0,ge(_)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,le,Ge.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function K(M,_,B){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){let ce=_.depthTexture,le=ce&&ce.isDepthTexture?ce.type:null,Te=m(_.stencilBuffer,le),Ae=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(_),Te,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(_),Te,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Te,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,M)}else{let ce=_.textures;for(let le=0;le<ce.length;le++){let Te=ce[le],Ae=s.convert(Te.format,Te.colorSpace),pe=s.convert(Te.type),ye=E(Te.internalFormat,Ae,pe,Te.normalized,Te.colorSpace);ve(_)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ge(_),ye,_.width,_.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ge(_),ye,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ye,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(M,_,B){let ce=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(_.depthTexture);le.__renderTarget=_;let Te=ce?_.depthTexture.image[0]:_.depthTexture.image;(!le.__webglTexture||Te.width!==_.width||Te.height!==_.height)&&(Te.width=_.width,Te.height=_.height,_.depthTexture.needsUpdate=!0),ce?F(_.depthTexture,0):z(_.depthTexture,0);let Ae=le.__webglTexture,pe=ge(_),ye=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,Ne=_.depthTexture.format===Qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Zn)ve(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ye,Ae,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ye,Ae,0);else if(_.depthTexture.format===Qn)ve(_)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,ye,Ae,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,ye,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(M){let _=n.get(M),B=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){let ce=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ce){let le=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ce.removeEventListener("dispose",le)};ce.addEventListener("dispose",le),_.__depthDisposeCallback=le}_.__boundDepthTexture=ce}if(M.depthTexture&&!_.__autoAllocateDepthBuffer)if(B)for(let ce=0;ce<6;ce++)U(_.__webglFramebuffer[ce],M,ce);else M.texture.mipmaps.length>0?U(_.__webglFramebuffer[0],M,0):U(_.__webglFramebuffer,M,0);else if(B){_.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ce]),_.__webglDepthbuffer[ce]===void 0)_.__webglDepthbuffer[ce]=i.createRenderbuffer(),K(_.__webglDepthbuffer[ce],M,!1);else{let le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=_.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Te)}}else if(M.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),K(_.__webglDepthbuffer,M,!1);else{let le=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(M,_,B){let ce=n.get(M);_!==void 0&&A(ce.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Z(M)}function be(M){let _=M.texture,B=n.get(M),ce=n.get(_);M.addEventListener("dispose",se),O(M);let le=M.textures,Te=M.isWebGLCubeRenderTarget===!0,Ae=le.length>1;if(Ae||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=_.version,o.memory.textures++),Te){B.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(_.mipmaps.length>0){B.__webglFramebuffer[pe]=[];for(let ye=0;ye<_.mipmaps.length;ye++)B.__webglFramebuffer[pe][ye]=i.createFramebuffer()}else B.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(_.mipmaps.length>0){B.__webglFramebuffer=[];for(let pe=0;pe<_.mipmaps.length;pe++)B.__webglFramebuffer[pe]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let pe=0,ye=le.length;pe<ye;pe++){let Ne=n.get(le[pe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&ve(M)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let pe=0;pe<le.length;pe++){let ye=le[pe];B.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[pe]);let Ne=s.convert(ye.format,ye.colorSpace),Ge=s.convert(ye.type),Q=E(ye.internalFormat,Ne,Ge,ye.normalized,ye.colorSpace,M.isXRRenderTarget===!0),Se=ge(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,B.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),K(B.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),fe(i.TEXTURE_CUBE_MAP,_);for(let pe=0;pe<6;pe++)if(_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)A(B.__webglFramebuffer[pe][ye],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ye);else A(B.__webglFramebuffer[pe],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);R(_)?S(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let pe=0,ye=le.length;pe<ye;pe++){let Ne=le[pe],Ge=n.get(Ne),Q=i.TEXTURE_2D;(M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(Q=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,Ge.__webglTexture),fe(Q,Ne),A(B.__webglFramebuffer,M,Ne,i.COLOR_ATTACHMENT0+pe,Q,0),R(Ne)&&S(Q)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(pe=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ce.__webglTexture),fe(pe,_),_.mipmaps.length>0)for(let ye=0;ye<_.mipmaps.length;ye++)A(B.__webglFramebuffer[ye],M,_,i.COLOR_ATTACHMENT0,pe,ye);else A(B.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,pe,0);R(_)?S(pe):_.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}M.depthBuffer&&Z(M)}function k(M){let _=M.textures;for(let B=0,ce=_.length;B<ce;B++){let le=_[B];if(R(le)&&le.mipmapsAutoUpdate===!0){let Te=P(M),Ae=n.get(le).__webglTexture;t.bindTexture(Te,Ae),S(Te),t.unbindTexture()}}}let Pe=[];function xe(M){if(M.samples>0){if(ve(M)===!1){let _=M.textures,B=M.width,ce=M.height,le=i.COLOR_BUFFER_BIT,Te=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(M),pe=_.length>1;if(pe)for(let Ne=0;Ne<_.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),M.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Ne=0;Ne<_.length;Ne++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne]);let Ge=n.get(_[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,B,ce,0,0,B,ce,le,i.NEAREST),a===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+Ne),M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&Pe.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Ne=0;Ne<_.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Ne]);let Ge=n.get(_[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.storeMultisampledDepthBuffer===!1&&a){let _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function ge(M){return Math.min(r.maxSamples,M.samples)}function ve(M){let _=n.get(M);return M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ke(M){let _=o.render.frame;u.get(M)!==_&&(u.set(M,_),M.update())}function Le(M,_){let B=M.colorSpace,ce=M.format,le=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||B!==ls&&B!==Dt&&(pt.getTransfer(B)===vt?(ce!==Sn||le!==en)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",B)),_}function ze(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=he,this.resetTextureUnits=N,this.getTextureUnits=ee,this.setTextureUnits=Y,this.setTexture2D=z,this.setTexture2DArray=ae,this.setTexture3D=de,this.setTextureCube=F,this.rebindTextures=J,this.setupRenderTarget=be,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=A,this.useMultisampledRTT=ve,this.dispose=H}function K1(i,e){function t(n,r=Dt){let s,o=pt.getTransfer(r);if(n===en)return i.UNSIGNED_BYTE;if(n===pa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ma)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===hl)return i.BYTE;if(n===fl)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===da)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===pn)return i.FLOAT;if(n===Mn)return i.HALF_FLOAT;if(n===ml)return i.ALPHA;if(n===gl)return i.RGB;if(n===Sn)return i.RGBA;if(n===Zn)return i.DEPTH_COMPONENT;if(n===Qn)return i.DEPTH_STENCIL;if(n===Br)return i.RED;if(n===ga)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===xa)return i.RG_INTEGER;if(n===va)return i.RGBA_INTEGER;if(n===Ns||n===Us||n===Fs||n===Bs)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ns)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ns)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Bs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_a||n===ya||n===Ma||n===Sa)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ma)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sa)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===wa||n===Aa||n===Ta||n===Ea||n===Os||n===Ra)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ba||n===wa)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Aa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ta)return s.COMPRESSED_R11_EAC;if(n===Ea)return s.COMPRESSED_SIGNED_R11_EAC;if(n===Os)return s.COMPRESSED_RG11_EAC;if(n===Ra)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Ua||n===Fa||n===Ba||n===Oa||n===za||n===Ga||n===ka||n===Va)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Ca)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ia)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===La)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Da)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Na)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ua)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oa)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===za)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ga)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Va)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===Wa||n===Xa)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===Ha)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wa)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xa)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qa||n===Ya||n===zs||n===Za)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===qa)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Ya)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Za)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var J1=`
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

}`,Bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new jt({vertexShader:J1,fragmentShader:$1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qe(new yt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ol=class extends Kn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,p=null,f=null,g=null,v=null,T=typeof XRWebGLBinding<"u",x=new Bl,h={},b=t.getContextAttributes(),R=null,S=null,P=[],E=[],m=new Ee,w=null,O=null,C=new fn;C.viewport=new St;let W=new fn;W.viewport=new St;let se=[C,W],$=new ua,oe=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let z=P[G];return z===void 0&&(z=new Tr,P[G]=z),z.getTargetRaySpace()},this.getControllerGrip=function(G){let z=P[G];return z===void 0&&(z=new Tr,P[G]=z),z.getGripSpace()},this.getHand=function(G){let z=P[G];return z===void 0&&(z=new Tr,P[G]=z),z.getHandSpace()};function V(G){let z=E.indexOf(G.inputSource);if(z===-1)return;let ae=P[z];ae!==void 0&&(ae.update(G.inputSource,G.frame,l||o),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",D);for(let G=0;G<P.length;G++){let z=E[G];z!==null&&(E[G]=null,P[G].disconnect(z))}oe=null,H=null,x.reset();for(let G in h)delete h[G];if(e.setRenderTarget(R),g=null,f=null,p=null,r=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),O!==null){let G=O.camera;G.fov=O.fov,G.zoom=O.zoom,G.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,n.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){c=G,n.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(G){if(r=G,r!==null){if(R=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",X),r.addEventListener("inputsourceschange",D),b.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,de=null,F=null;b.depth&&(F=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=b.stencil?Qn:Zn,de=b.stencil?Qi:Hn);let q={colorFormat:t.RGBA8,depthFormat:F,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(q),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new dn(f.textureWidth,f.textureHeight,{format:Sn,type:en,depthTexture:new fi(f.textureWidth,f.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),S=new dn(g.framebufferWidth,g.framebufferHeight,{format:Sn,type:en,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),he.setContext(r),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function D(G){for(let z=0;z<G.removed.length;z++){let ae=G.removed[z],de=E.indexOf(ae);de>=0&&(E[de]=null,P[de].disconnect(ae))}for(let z=0;z<G.added.length;z++){let ae=G.added[z],de=E.indexOf(ae);if(de===-1){for(let q=0;q<P.length;q++)if(q>=E.length){E.push(ae),de=q;break}else if(E[q]===null){E[q]=ae,de=q;break}if(de===-1)break}let F=P[de];F&&F.connect(ae)}}function L(G,z){z===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(z.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(r===null)return;let z=G.near,ae=G.far;x.texture!==null&&(x.depthNear>0&&(z=x.depthNear),x.depthFar>0&&(ae=x.depthFar)),$.near=W.near=C.near=z,$.far=W.far=C.far=ae,(oe!==$.near||H!==$.far)&&(r.updateRenderState({depthNear:$.near,depthFar:$.far}),oe=$.near,H=$.far),$.layers.mask=G.layers.mask|6,C.layers.mask=$.layers.mask&-5,W.layers.mask=$.layers.mask&-3;let de=G.parent,F=$.cameras;L($,de);for(let q=0;q<F.length;q++)L(F[q],de);$.projectionMatrix.copy(C.projectionMatrix),$.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&G.isPerspectiveCamera&&(O={camera:G,fov:G.fov,zoom:G.zoom}),N(G,$,de)};function N(G,z,ae){ae===null?G.matrix.copy(z.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(z.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(z.projectionMatrix),G.projectionMatrixInverse.copy(z.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Oo*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(f===null&&g===null))return a},this.setFoveation=function(G){a=G,f!==null&&(f.fixedFoveation=G),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh($)},this.getCameraTexture=function(G){return h[G]};let ee=null;function Y(G,z){if(u=z.getViewerPose(l||o),v=z,u!==null){let ae=u.views;g!==null&&(e.setRenderTargetFramebuffer(S,g.framebuffer),e.setRenderTarget(S));let de=!1;ae.length!==$.cameras.length&&($.cameras.length=0,de=!0);for(let te=0;te<ae.length;te++){let fe=ae[te],me=null;if(g!==null)me=g.getViewport(fe);else{let ie=p.getViewSubImage(f,fe);me=ie.viewport,te===0&&(e.setRenderTargetTextures(S,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(S))}let ne=se[te];ne===void 0&&(ne=new fn,ne.layers.enable(te),ne.viewport=new St,se[te]=ne),ne.matrix.fromArray(fe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(fe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(me.x,me.y,me.width,me.height),te===0&&($.matrix.copy(ne.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),de===!0&&$.cameras.push(ne)}let F=r.enabledFeatures;if(F&&F.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let te=p.getDepthInformation(ae[0]);te&&te.isValid&&te.texture&&x.init(te,r.renderState)}if(F&&F.includes("camera-access")&&T){e.state.unbindTexture(),p=n.getBinding();for(let te=0;te<ae.length;te++){let fe=ae[te].camera;if(fe){let me=h[fe];me||(me=new xs,h[fe]=me);let ne=p.getCameraImage(fe);me.sourceTexture=ne}}}}for(let ae=0;ae<P.length;ae++){let de=E[ae],F=P[ae];de!==null&&F!==void 0&&F.update(de,z,l||o)}ee&&ee(G,z),z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:z}),v=null}let he=new tf;he.setAnimationLoop(Y),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}},Q1=new ut,ff=new st;ff.set(-1,0,0,0,1,0,0,0,1);function j1(i,e){function t(x,h){x.matrixAutoUpdate===!0&&x.updateMatrix(),h.value.copy(x.matrix)}function n(x,h){h.color.getRGB(x.fogColor.value,wl(i)),h.isFog?(x.fogNear.value=h.near,x.fogFar.value=h.far):h.isFogExp2&&(x.fogDensity.value=h.density)}function r(x,h,b,R,S){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(x,h):h.isMeshLambertMaterial?(s(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(x,h),p(x,h)):h.isMeshPhongMaterial?(s(x,h),u(x,h),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(x,h),f(x,h),h.isMeshPhysicalMaterial&&g(x,h,S)):h.isMeshMatcapMaterial?(s(x,h),v(x,h)):h.isMeshDepthMaterial?s(x,h):h.isMeshDistanceMaterial?(s(x,h),T(x,h)):h.isMeshNormalMaterial?s(x,h):h.isLineBasicMaterial?(o(x,h),h.isLineDashedMaterial&&c(x,h)):h.isPointsMaterial?a(x,h,b,R):h.isSpriteMaterial?l(x,h):h.isShadowMaterial?(x.color.value.copy(h.color),x.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(x,h){x.opacity.value=h.opacity,h.color&&x.diffuse.value.copy(h.color),h.emissive&&x.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.bumpMap&&(x.bumpMap.value=h.bumpMap,t(h.bumpMap,x.bumpMapTransform),x.bumpScale.value=h.bumpScale,h.side===Wt&&(x.bumpScale.value*=-1)),h.normalMap&&(x.normalMap.value=h.normalMap,t(h.normalMap,x.normalMapTransform),x.normalScale.value.copy(h.normalScale),h.side===Wt&&x.normalScale.value.negate()),h.displacementMap&&(x.displacementMap.value=h.displacementMap,t(h.displacementMap,x.displacementMapTransform),x.displacementScale.value=h.displacementScale,x.displacementBias.value=h.displacementBias),h.emissiveMap&&(x.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,x.emissiveMapTransform)),h.specularMap&&(x.specularMap.value=h.specularMap,t(h.specularMap,x.specularMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest);let b=e.get(h),R=b.envMap,S=b.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(Q1.makeRotationFromEuler(S)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ff),x.reflectivity.value=h.reflectivity,x.ior.value=h.ior,x.refractionRatio.value=h.refractionRatio),h.lightMap&&(x.lightMap.value=h.lightMap,x.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,x.lightMapTransform)),h.aoMap&&(x.aoMap.value=h.aoMap,x.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,x.aoMapTransform))}function o(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform))}function c(x,h){x.dashSize.value=h.dashSize,x.totalSize.value=h.dashSize+h.gapSize,x.scale.value=h.scale}function a(x,h,b,R){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.size.value=h.size*b,x.scale.value=R*.5,h.map&&(x.map.value=h.map,t(h.map,x.uvTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function l(x,h){x.diffuse.value.copy(h.color),x.opacity.value=h.opacity,x.rotation.value=h.rotation,h.map&&(x.map.value=h.map,t(h.map,x.mapTransform)),h.alphaMap&&(x.alphaMap.value=h.alphaMap,t(h.alphaMap,x.alphaMapTransform)),h.alphaTest>0&&(x.alphaTest.value=h.alphaTest)}function u(x,h){x.specular.value.copy(h.specular),x.shininess.value=Math.max(h.shininess,1e-4)}function p(x,h){h.gradientMap&&(x.gradientMap.value=h.gradientMap)}function f(x,h){x.metalness.value=h.metalness,h.metalnessMap&&(x.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,x.metalnessMapTransform)),x.roughness.value=h.roughness,h.roughnessMap&&(x.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,x.roughnessMapTransform)),h.envMap&&(x.envMapIntensity.value=h.envMapIntensity)}function g(x,h,b){x.ior.value=h.ior,h.diffuseRoughness>0&&(x.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),h.sheen>0&&(x.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),x.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(x.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,x.sheenColorMapTransform)),h.sheenRoughnessMap&&(x.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,x.sheenRoughnessMapTransform))),h.clearcoat>0&&(x.clearcoat.value=h.clearcoat,x.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(x.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,x.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(x.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wt&&x.clearcoatNormalScale.value.negate())),h.dispersion>0&&(x.dispersion.value=h.dispersion),h.retroreflectivity>0&&(x.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(x.iridescence.value=h.iridescence,x.iridescenceIOR.value=h.iridescenceIOR,x.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(x.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,x.iridescenceMapTransform)),h.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),h.transmission>0&&(x.transmission.value=h.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(x.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,x.transmissionMapTransform)),x.thickness.value=h.thickness,h.thicknessMap&&(x.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=h.attenuationDistance,x.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(x.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(x.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=h.specularIntensity,x.specularColor.value.copy(h.specularColor),h.specularColorMap&&(x.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,x.specularColorMapTransform)),h.specularIntensityMap&&(x.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,h){h.matcap&&(x.matcap.value=h.matcap)}function T(x,h){let b=e.get(h).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ex(i,e,t,n){let r={},s={};function o(b,R){let S=R.program;n.uniformBlockBinding(b,S,r[b.id])}function c(b,R){let S=r[b.id];S===void 0&&(v(b),S=a(b),r[b.id]=S,b.addEventListener("dispose",x));let P=R.program;n.updateUBOMapping(b,P);let E=e.render.frame;s[b.id]!==E&&(l(b),s[b.id]=E)}function a(b){let R=i.createBuffer(),S=b.__size,P=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,S,P),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(b){let R=r[b.id],S=b.uniforms,P=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,m=S.length;E<m;E++){let w=S[E];if(Array.isArray(w))for(let O=0,C=w.length;O<C;O++)u(w[O],E,O,P);else u(w,E,0,P)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,R,S,P){if(f(b,R,S,P)===!0){let E=b.__offset,m=b.value;if(Array.isArray(m)){let w=0;for(let O=0;O<m.length;O++){let C=m[O],W=T(C,!0);p(C,b.__data,w),w+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,b.__data)}}function p(b,R,S){typeof b=="number"||typeof b=="boolean"?R[S]=b:b.isMatrix3?(R[S]=b.elements[0],R[S+1]=b.elements[1],R[S+2]=b.elements[2],R[S+3]=0,R[S+4]=b.elements[3],R[S+5]=b.elements[4],R[S+6]=b.elements[5],R[S+7]=0,R[S+8]=b.elements[6],R[S+9]=b.elements[7],R[S+10]=b.elements[8],R[S+11]=0):ArrayBuffer.isView(b)?R.set(b.subarray(0,R.length-S),S):b.toArray(R,S)}function f(b,R,S,P){let E=b.value,m=R+"_"+S;if(Array.isArray(E)){P[m]===void 0&&(P[m]=[]);let w=P[m],O=!1;for(let C=0;C<E.length;C++)g(E[C],w,C)===!0&&(O=!0);return O}return g(E,P,m)}function g(b,R,S){if(R[S]===void 0)return typeof b=="number"||typeof b=="boolean"?R[S]=b:ArrayBuffer.isView(b)?R[S]=b.slice():R[S]=b.clone(),!0;{let P=R[S];if(typeof b=="number"||typeof b=="boolean"){if(P!==b)return R[S]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(P.equals(b)===!1)return P.copy(b),!0}}return!1}function v(b){let R=b.uniforms,S=0,P=16;for(let m=0,w=R.length;m<w;m++){let O=Array.isArray(R[m])?R[m]:[R[m]];for(let C=0,W=O.length;C<W;C++){let se=O[C],$=Array.isArray(se.value)?se.value:[se.value],oe=Array.isArray(R[m])||Array.isArray(se.value),H=S;for(let X=0,D=$.length;X<D;X++){let L=$[X],N=T(L,oe),ee=S%P,Y=ee%N.boundary,he=ee+Y;S+=Y,he!==0&&P-he<N.storage&&(S+=P-he),X===0&&(H=S),S+=N.storage}let V=se.type==="int"?Int32Array:se.type==="uint"?Uint32Array:Float32Array;se.__data=new V((S-H)/Float32Array.BYTES_PER_ELEMENT),se.__offset=H}}let E=S%P;return E>0&&(S+=P-E),b.__size=S,b.__cache={},this}function T(b,R){let S={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(S.boundary=4,S.storage=4):b.isVector2?(S.boundary=8,S.storage=8):b.isVector3||b.isColor?(S.boundary=16,S.storage=12):b.isVector4?(S.boundary=16,S.storage=16):b.isMatrix3?(S.boundary=16,S.storage=48):b.isMatrix4?(S.boundary=16,S.storage=64):b.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(S.boundary=16,S.storage=b.byteLength):it("WebGLRenderer: Unsupported uniform value type.",b),R===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function x(b){let R=b.target;R.removeEventListener("dispose",x),i.deleteBuffer(r[R.id]),delete r[R.id],delete s[R.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:c,dispose:h}}var tx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),jn=null;function nx(){return jn===null&&(jn=new ps(tx,16,16,Ni,Mn),jn.name="DFG_LUT",jn.minFilter=Gt,jn.magFilter=Gt,jn.wrapS=Tn,jn.wrapT=Tn,jn.generateMipmaps=!1,jn.needsUpdate=!0),jn}var ec=class{constructor(e={}){let{canvas:t=Sh(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:g=en}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let T=g,x=new Set([va,xa,ga]),h=new Set([en,Hn,Fr,Qi,pa,ma]),b=new Uint32Array(4),R=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,E=null,m=[],w=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,W=!1,se=null,$=null,oe=null,H=null;this._outputColorSpace=Tt;let V=0,X=0,D=null,L=-1,N=null,ee=new St,Y=new St,he=null,G=new Xe(0),z=0,ae=t.width,de=t.height,F=1,q=null,re=null,te=new St(0,0,ae,de),fe=new St(0,0,ae,de),me=!1,ne=new Ei,ie=new Vo,d=!1,y=!1,A=new ut,K=new j,U=new St,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},J=!1;function be(){return D===null?F:1}let k=n;function Pe(I,ue){return t.getContext(I,ue)}let xe,ge,ve,Ke,Le,ze,M,_,B,ce,le,Te,Ae,pe,ye,Ne,Ge,Q,Se,Re,De,Fe,Ve;try{let I={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),k===null){let ue="webgl2";if(k=Pe(ue,I),k===null)throw Pe(ue)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(I){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),nt("WebGLRenderer: "+I.message),I}function Qe(){xe=new dg(k),xe.init(),De=new K1(k,xe),ge=new ng(k,xe,e,De),ve=new Y1(k,xe),ge.reversedDepthBuffer&&f&&ve.buffers.depth.setReversed(!0),$=k.createFramebuffer(),oe=k.createFramebuffer(),H=k.createFramebuffer(),Ke=new gg(k),Le=new D1,ze=new Z1(k,xe,ve,Le,ge,De,Ke),M=new fg(C),_=new mp(k),Fe=new eg(k,_),B=new pg(k,_,Ke,Fe),ce=new vg(k,B,_,Fe,Ke),Q=new xg(k,ge,ze),ye=new ig(Le),le=new L1(C,M,xe,ge,Fe,ye),Te=new j1(C,Le),Ae=new U1,pe=new k1(xe),Ge=new j0(C,M,ve,ce,v,a),Ne=new q1(C,ce,ge),Ve=new ex(k,Ke,ge,ve),Se=new tg(k,xe,Ke),Re=new mg(k,xe,Ke),Ke.programs=le.programs,C.capabilities=ge,C.extensions=xe,C.properties=Le,C.renderLists=Ae,C.shadowMap=Ne,C.state=ve,C.info=Ke}T!==en&&(O=new yg(T,t.width,t.height,c,r,s));let Ce=new Ol(C,k);this.xr=Ce,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let I=xe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=xe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(I){I===void 0||I===F||(F=I,this.setSize(ae,de,!1))},this.getSize=function(I){return I.set(ae,de)},this.setSize=function(I,ue,we=!0){if(Ce.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=I,de=ue,t.width=Math.floor(I*F),t.height=Math.floor(ue*F),we===!0&&(t.style.width=I+"px",t.style.height=ue+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,I,ue)},this.getDrawingBufferSize=function(I){return I.set(ae*F,de*F).floor()},this.setDrawingBufferSize=function(I,ue,we){ae=I,de=ue,F=we,t.width=Math.floor(I*we),t.height=Math.floor(ue*we),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,I,ue)},this.setEffects=function(I){if(T===en){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let ue=0;ue<I.length;ue++)if(I[ue].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ee)},this.getViewport=function(I){return I.copy(te)},this.setViewport=function(I,ue,we,_e){I.isVector4?te.set(I.x,I.y,I.z,I.w):te.set(I,ue,we,_e),ve.viewport(ee.copy(te).multiplyScalar(be()).round())},this.getScissor=function(I){return I.copy(fe)},this.setScissor=function(I,ue,we,_e){I.isVector4?fe.set(I.x,I.y,I.z,I.w):fe.set(I,ue,we,_e),ve.scissor(Y.copy(fe).multiplyScalar(be()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(I){ve.setScissorTest(me=I)},this.setOpaqueSort=function(I){q=I},this.setTransparentSort=function(I){re=I},this.getClearColor=function(I){return I.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(I=!0,ue=!0,we=!0){let _e=0;if(I){let Me=!1;if(D!==null){let Be=D.texture.format;Me=x.has(Be)}if(Me){let Be=D.texture.type,Ye=h.has(Be),Oe=Ge.getClearColor(),We=Ge.getClearAlpha(),je=Oe.r,rt=Oe.g,dt=Oe.b;Ye?(b[0]=je,b[1]=rt,b[2]=dt,b[3]=We,k.clearBufferuiv(k.COLOR,0,b)):(R[0]=je,R[1]=rt,R[2]=dt,R[3]=We,k.clearBufferiv(k.COLOR,0,R))}else _e|=k.COLOR_BUFFER_BIT}ue&&(_e|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),we&&(_e|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),_e!==0&&k.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),se=I},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),O!==null&&O.dispose(),Ge.dispose(),Ae.dispose(),pe.dispose(),ze.dispose(),Le.dispose(),M.dispose(),ce.dispose(),B.dispose(),Fe.dispose(),Ve.dispose(),le.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Ql),Ce.removeEventListener("sessionend",jl),Bi.stop()};function ot(I){I.preventDefault(),Ml("WebGLRenderer: Context Lost."),W=!0}function ke(){Ml("WebGLRenderer: Context Restored."),W=!1;let I=Ke.autoReset,ue=Ne.enabled,we=Ne.autoUpdate,_e=Ne.needsUpdate,Me=Ne.type;Qe(),Ke.autoReset=I,Ne.enabled=ue,Ne.autoUpdate=we,Ne.needsUpdate=_e,Ne.type=Me}function Ue(I){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function tt(I){let ue=I.target;ue.removeEventListener("dispose",tt),Pt(ue)}function Pt(I){Xt(I),Le.remove(I)}function Xt(I){let ue=Le.get(I).programs;ue!==void 0&&(ue.forEach(function(we){le.releaseProgram(we)}),(I.isShaderMaterial||I.isNodeMaterial)&&le.releaseShaderCache(I))}this.renderBufferDirect=function(I,ue,we,_e,Me,Be){ue===null&&(ue=Z);let Ye=Me.isMesh&&Me.matrixWorld.determinantAffine()<0,Oe=Wf(I,ue,we,_e,Me);ve.setMaterial(_e,Ye);let We=we.index,je=1;if(_e.wireframe===!0){if(We=B.getWireframeAttribute(we),We===void 0)return;je=2}let rt=we.drawRange,dt=we.attributes.position,Je=rt.start*je,ft=(rt.start+rt.count)*je;Be!==null&&(Je=Math.max(Je,Be.start*je),ft=Math.min(ft,(Be.start+Be.count)*je)),We!==null?(Je=Math.max(Je,0),ft=Math.min(ft,We.count)):dt!=null&&(Je=Math.max(Je,0),ft=Math.min(ft,dt.count));let Ot=ft-Je;if(Ot<0||Ot===1/0)return;Fe.setup(Me,_e,Oe,we,We);let Ct,At=Se;if(We!==null&&(Ct=_.get(We),At=Re,At.setIndex(Ct)),Me.isMesh)_e.wireframe===!0?(ve.setLineWidth(_e.wireframeLinewidth*be()),At.setMode(k.LINES)):At.setMode(k.TRIANGLES);else if(Me.isLine){let nn=_e.linewidth;nn===void 0&&(nn=1),ve.setLineWidth(nn*be()),Me.isLineSegments?At.setMode(k.LINES):Me.isLineLoop?At.setMode(k.LINE_LOOP):At.setMode(k.LINE_STRIP)}else Me.isPoints?At.setMode(k.POINTS):Me.isSprite&&At.setMode(k.TRIANGLES);if(Me.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))At.renderMultiDraw(Me._multiDrawStarts,Me._multiDrawCounts,Me._multiDrawCount);else{let nn=Me._multiDrawStarts,Ze=Me._multiDrawCounts,hn=Me._multiDrawCount,gt=We?_.get(We).bytesPerElement:1,Oi=Le.get(_e).currentProgram.getUniforms();for(let rn=0;rn<hn;rn++)Oi.setValue(k,"_gl_DrawID",rn),At.render(nn[rn]/gt,Ze[rn])}else if(Me.isInstancedMesh)At.renderInstances(Je,Ot,Me.count);else if(we.isInstancedBufferGeometry){let nn=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,Ze=Math.min(we.instanceCount,nn);At.renderInstances(Je,Ot,Ze)}else At.render(Je,Ot)};function $l(I,ue,we,_e){se!==null&&I.isNodeMaterial&&se.setObject(_e,I),d===!0&&ye.setState(I,we,!1),I.transparent===!0&&I.side===Yt&&I.forceSinglePass===!1?(I.side=Wt,I.needsUpdate=!0,Qr(I,ue,_e),I.side=Li,I.needsUpdate=!0,Qr(I,ue,_e),I.side=Yt):Qr(I,ue,_e)}this.compile=function(I,ue,we=null){we===null&&(we=I),se!==null&&se.renderStart(I,ue,we),E=pe.get(we),E.init(ue),w.push(E),we.traverseVisible(function(Me){Me.isLight&&Me.layers.test(ue.layers)&&(E.pushLight(Me),Me.castShadow&&E.pushShadow(Me))}),I!==we&&I.traverseVisible(function(Me){Me.isLight&&Me.layers.test(ue.layers)&&(E.pushLight(Me),Me.castShadow&&E.pushShadow(Me))}),E.setupLights(),se!==null&&se.updateLights(E.state.lightsArray),y=this.localClippingEnabled,d=ye.init(this.clippingPlanes,y),d===!0&&ye.setGlobalState(this.clippingPlanes,ue),se!==null&&Ne.render(E.state.shadowsArray,we,ue);let _e=new Set;return I.traverse(function(Me){if(!(Me.isMesh||Me.isPoints||Me.isLine||Me.isSprite))return;let Be=Me.material;if(Be)if(Array.isArray(Be))for(let Ye=0;Ye<Be.length;Ye++){let Oe=Be[Ye];$l(Oe,we,ue,Me),_e.add(Oe)}else $l(Be,we,ue,Me),_e.add(Be)}),E=w.pop(),se!==null&&se.renderEnd(),_e},this.compileAsync=function(I,ue,we=null){let _e=this.compile(I,ue,we);return new Promise(Me=>{function Be(){if(_e.forEach(function(Ye){let We=Le.get(Ye).currentProgram;(We===void 0||We.isReady())&&_e.delete(Ye)}),_e.size===0){Me(I);return}setTimeout(Be,10)}xe.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let dc=null;function Vf(I){dc&&dc(I)}function Ql(){Bi.stop()}function jl(){Bi.start()}let Bi=new tf;Bi.setAnimationLoop(Vf),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(I){dc=I,Ce.setAnimationLoop(I),I===null?Bi.stop():Bi.start()},Ce.addEventListener("sessionstart",Ql),Ce.addEventListener("sessionend",jl),this.render=function(I,ue){if(ue!==void 0&&ue.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;se!==null&&se.renderStart(I,ue);let we=Ce.enabled===!0&&Ce.isPresenting===!0,_e=O!==null&&(D===null||we)&&O.begin(C,D);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(ue),ue=Ce.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,ue,D),E=pe.get(I,w.length),E.init(ue),E.state.textureUnits=ze.getTextureUnits(),w.push(E),A.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),ue.isArrayCamera?ie.setFromArrayCamera(ue):ne.setFromProjectionMatrix(A,En,ue.reversedDepth),y=this.localClippingEnabled,d=ye.init(this.clippingPlanes,y),P=Ae.get(I,m.length),P.init(),m.push(P),this.info.render.frame++,Ce.enabled===!0&&Ce.isPresenting===!0){let Ye=C.xr.getDepthSensingMesh();Ye!==null&&pc(Ye,ue,-1/0,C.sortObjects)}pc(I,ue,0,C.sortObjects),P.finish(),se!==null&&se.updateLights(E.state.lightsArray),C.sortObjects===!0&&P.sort(q,re),J=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,J&&Ge.addToRenderList(P,I),this.info.autoReset===!0&&this.info.reset(),d===!0&&ye.beginShadows();let Me=E.state.shadowsArray;if(Ne.render(Me,I,ue),d===!0&&ye.endShadows(),(_e&&O.hasRenderPass())===!1){let Ye=P.opaque,Oe=P.transmissive;if(E.setupLights(),ue.isArrayCamera){let We=ue.cameras;if(Oe.length>0)for(let je=0,rt=We.length;je<rt;je++){let dt=We[je];tu(Ye,Oe,I,dt)}J&&Ge.render(I);for(let je=0,rt=We.length;je<rt;je++){let dt=We[je];eu(P,I,dt,dt.viewport)}}else Oe.length>0&&tu(Ye,Oe,I,ue),J&&Ge.render(I),eu(P,I,ue)}D!==null&&X===0&&(ze.updateMultisampleRenderTarget(D),ze.updateRenderTargetMipmap(D)),_e&&O.end(C),I.isScene===!0&&I.onAfterRender(C,I,ue),Fe.resetDefaultState(),L=-1,N=null,w.pop(),w.length>0?(E=w[w.length-1],ze.setTextureUnits(E.state.textureUnits),d===!0&&ye.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,m.pop(),m.length>0?P=m[m.length-1]:P=null,se!==null&&se.renderEnd()};function pc(I,ue,we,_e){if(I.visible===!1)return;if(I.layers.test(ue.layers)){if(I.isGroup)we=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ue);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let Ye=ue.isArrayCamera?ie:ne;if(!I.frustumCulled||I.intersectsFrustum(Ye)){_e&&U.setFromMatrixPosition(I.matrixWorld).applyMatrix4(A);let Oe=ce.update(I),We=I.material;We.visible&&P.push(I,Oe,We,we,U.z,null,ue)}}else if(I.isMesh||I.isLine||I.isPoints){let Ye=ue.isArrayCamera?ie:ne;if(!I.frustumCulled||I.intersectsFrustum(Ye)){let Oe=ce.update(I),We=I.material;if(_e&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),U.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),U.copy(Oe.boundingSphere.center)),U.applyMatrix4(I.matrixWorld).applyMatrix4(A)),Array.isArray(We)){let je=Oe.groups;for(let rt=0,dt=je.length;rt<dt;rt++){let Je=je[rt],ft=We[Je.materialIndex];ft&&ft.visible&&P.push(I,Oe,ft,we,U.z,Je,ue)}}else We.visible&&P.push(I,Oe,We,we,U.z,null,ue)}}}let Be=I.children;for(let Ye=0,Oe=Be.length;Ye<Oe;Ye++)pc(Be[Ye],ue,we,_e)}function eu(I,ue,we,_e){let{opaque:Me,transmissive:Be,transparent:Ye}=I;E.setupLightsView(we),d===!0&&ye.setGlobalState(C.clippingPlanes,we),_e&&ve.viewport(ee.copy(_e)),Me.length>0&&Js(Me,ue,we),Be.length>0&&Js(Be,ue,we),Ye.length>0&&Js(Ye,ue,we),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function tu(I,ue,we,_e){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[_e.id]===void 0){let Je=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[_e.id]=new dn(1,1,{generateMipmaps:!0,type:Je?Mn:en,minFilter:gi,samples:Math.max(4,ge.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pt.workingColorSpace})}let Be=E.state.transmissionRenderTarget[_e.id],Ye=_e.viewport||ee;Be.setSize(Ye.z*C.transmissionResolutionScale,Ye.w*C.transmissionResolutionScale);let Oe=C.getRenderTarget(),We=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(Be),C.getClearColor(G),z=C.getClearAlpha(),z<1&&C.setClearColor(16777215,.5),C.clear(),J&&Ge.render(we);let rt=C.toneMapping;C.toneMapping=$n;let dt=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),E.setupLightsView(_e),d===!0&&ye.setGlobalState(C.clippingPlanes,_e),Js(I,we,_e),ze.updateMultisampleRenderTarget(Be),ze.updateRenderTargetMipmap(Be),xe.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let ft=0,Ot=ue.length;ft<Ot;ft++){let Ct=ue[ft],{object:At,geometry:nn,material:Ze,group:hn}=Ct;if(Ze.side===Yt&&At.layers.test(_e.layers)){let gt=Ze.side;Ze.side=Wt,Ze.needsUpdate=!0,nu(At,we,_e,nn,Ze,hn),Ze.side=gt,Ze.needsUpdate=!0,Je=!0}}Je===!0&&(ze.updateMultisampleRenderTarget(Be),ze.updateRenderTargetMipmap(Be))}C.setRenderTarget(Oe,We,je),C.setClearColor(G,z),dt!==void 0&&(_e.viewport=dt),C.toneMapping=rt}function Js(I,ue,we){let _e=ue.isScene===!0?ue.overrideMaterial:null;for(let Me=0,Be=I.length;Me<Be;Me++){let Ye=I[Me],{object:Oe,geometry:We,group:je}=Ye,rt=Ye.material;rt.allowOverride===!0&&_e!==null&&(rt=_e),Oe.layers.test(we.layers)&&nu(Oe,ue,we,We,rt,je)}}function nu(I,ue,we,_e,Me,Be){se!==null&&Me.isNodeMaterial&&se.setObject(I,Me),I.onBeforeRender(C,ue,we,_e,Me,Be),I.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Me.onBeforeRender(C,ue,we,_e,I,Be),Me.transparent===!0&&Me.side===Yt&&Me.forceSinglePass===!1?(Me.side=Wt,Me.needsUpdate=!0,C.renderBufferDirect(we,ue,_e,Me,I,Be),Me.side=Li,Me.needsUpdate=!0,C.renderBufferDirect(we,ue,_e,Me,I,Be),Me.side=Yt):C.renderBufferDirect(we,ue,_e,Me,I,Be),I.onAfterRender(C,ue,we,_e,Me,Be)}function iu(I){let ue=0;for(let we of I)we.texture!==null&&ue++;return ue}function Qr(I,ue,we){ue.isScene!==!0&&(ue=Z);let _e=Le.get(I),Me=E.state.lights,Be=E.state.shadowsArray,Ye=Me.state.version,Oe=le.getParameters(I,Me.state,Be,ue,we,E.state.lightProbeGridArray),We=le.getProgramCacheKey(Oe),je=_e.programs;_e.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?ue.environment:null,_e.fog=ue.fog;let rt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;_e.envMap=M.get(I.envMap||_e.environment,rt),_e.envMapRotation=_e.environment!==null&&I.envMap===null?ue.environmentRotation:I.envMapRotation,je===void 0&&(I.addEventListener("dispose",tt),je=new Map,_e.programs=je,_e.programVariants=new Map);let dt=je.get(We);if(dt!==void 0){if(_e.currentProgram===dt&&_e.lightsStateVersion===Ye)return su(I,Oe),dt}else Oe.uniforms=le.getUniforms(I),se!==null&&I.isNodeMaterial&&se.build(I,we,Oe),I.onBeforeCompile(Oe,C),dt=le.acquireProgram(Oe,We),je.set(We,dt),_e.uniforms=Oe.uniforms;let Je=_e.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Je.clippingPlanes=ye.uniform),su(I,Oe),_e.needsLights=qf(I),_e.lightsStateVersion=Ye,_e.needsLights&&(Je.ambientLightColor.value=Me.state.ambient,Je.sunLights.value=Me.state.sun,Je.sunLightShadows.value=Me.state.sunShadow,Je.directionalLights.value=Me.state.directional,Je.directionalLightShadows.value=Me.state.directionalShadow,Je.spotLights.value=Me.state.spot,Je.spotLightShadows.value=Me.state.spotShadow,Je.rectAreaLights.value=Me.state.rectArea,Je.ltc_1.value=Me.state.rectAreaLTC1,Je.ltc_2.value=Me.state.rectAreaLTC2,Je.pointLights.value=Me.state.point,Je.pointLightShadows.value=Me.state.pointShadow,Je.hemisphereLights.value=Me.state.hemi,Je.sunShadowMatrix.value=Me.state.sunShadowMatrix,Je.sunShadowCascade.value=Me.state.sunShadowCascade,Je.directionalShadowMatrix.value=Me.state.directionalShadowMatrix,Je.spotLightMatrix.value=Me.state.spotLightMatrix,Je.spotLightMap.value=Me.state.spotLightMap,Je.pointShadowMatrix.value=Me.state.pointShadowMatrix),_e.numLightProbeGrids=iu(E.state.lightProbeGridArray),_e.currentProgram=dt,_e.uniformsList=null,dt}function Hf(I,ue,we,_e,Me){let Be=Le.get(I),Ye=Be.currentProgram.id+","+_e+","+Me,Oe=Be.programVariants.get(Ye);return Oe===void 0?(Oe=Qr(I,ue,we),Be.programVariants.set(Ye,Oe)):(Be.currentProgram=Oe,Be.uniformsList=null,Be.outputColorSpace=_e,Be.toneMapping=Me),Oe}function ru(I){if(I.uniformsList===null){let ue=I.currentProgram.getUniforms();I.uniformsList=zr.seqWithValue(ue.seq,I.uniforms)}return I.uniformsList}function su(I,ue){let we=Le.get(I);we.outputColorSpace=ue.outputColorSpace,we.batching=ue.batching,we.batchingColor=ue.batchingColor,we.instancing=ue.instancing,we.instancingColor=ue.instancingColor,we.instancingMorph=ue.instancingMorph,we.skinning=ue.skinning,we.morphTargets=ue.morphTargets,we.morphNormals=ue.morphNormals,we.morphColors=ue.morphColors,we.morphTargetsCount=ue.morphTargetsCount,we.numClippingPlanes=ue.numClippingPlanes,we.numIntersection=ue.numClipIntersection,we.vertexAlphas=ue.vertexAlphas,we.vertexTangents=ue.vertexTangents,we.toneMapping=ue.toneMapping}function Wf(I,ue,we,_e,Me){ue.isScene!==!0&&(ue=Z),ze.resetTextureUnits();let Be=ue.fog,Ye=_e.isMeshStandardMaterial||_e.isMeshLambertMaterial||_e.isMeshPhongMaterial?ue.environment:null,Oe=D===null?C.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:pt.workingColorSpace,We=_e.isMeshStandardMaterial||_e.isMeshLambertMaterial&&!_e.envMap||_e.isMeshPhongMaterial&&!_e.envMap,je=M.get(_e.envMap||Ye,We),rt=_e.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,dt=!!we.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),Je=!!we.morphAttributes.position,ft=!!we.morphAttributes.normal,Ot=!!we.morphAttributes.color,Ct=$n;_e.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ct=C.toneMapping);let At=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,nn=At!==void 0?At.length:0,Ze=Le.get(_e),hn=E.state.lights;if(d===!0&&(y===!0||I!==N)){let It=I===N&&_e.id===L;ye.setState(_e,I,It)}let gt=!1,Oi=!1;_e.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==hn.state.version||Me.isBatchedMesh&&Ze.batching===!1||!Me.isBatchedMesh&&Ze.batching===!0||Me.isBatchedMesh&&Ze.batchingColor===!0&&Me._colorsTexture===null||Me.isBatchedMesh&&Ze.batchingColor===!1&&Me._colorsTexture!==null||Me.isInstancedMesh&&Ze.instancing===!1||!Me.isInstancedMesh&&Ze.instancing===!0||Me.isSkinnedMesh&&Ze.skinning===!1||!Me.isSkinnedMesh&&Ze.skinning===!0||Me.isInstancedMesh&&Ze.instancingColor===!0&&Me.instanceColor===null||Me.isInstancedMesh&&Ze.instancingColor===!1&&Me.instanceColor!==null||Me.isInstancedMesh&&Ze.instancingMorph===!0&&Me.morphTexture===null||Me.isInstancedMesh&&Ze.instancingMorph===!1&&Me.morphTexture!==null||Ze.envMap!==je||_e.fog===!0&&Ze.fog!==Be||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==ye.numPlanes||Ze.numIntersection!==ye.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==dt||Ze.morphTargets!==Je||Ze.morphNormals!==ft||Ze.morphColors!==Ot||Ze.morphTargetsCount!==nn||Ze.numLightProbeGrids!==iu(E.state.lightProbeGridArray)?gt=!0:(Ze.outputColorSpace!==Oe||Ze.toneMapping!==Ct)&&(Oi=!0):(gt=!0,Ze.__version=_e.version);let rn=Ze.currentProgram;(gt===!0||Oi===!0)&&(rn=Oi===!0?Hf(_e,ue,Me,Oe,Ct):Qr(_e,ue,Me),se&&_e.isNodeMaterial&&se.onUpdateProgram(_e,rn,Ze));let $s=!1,Mi=!1,zi=!1,mt=rn.getUniforms(),Jt=Ze.uniforms;if(ve.useProgram(rn.program)&&($s=!0,Mi=!0,zi=!0),_e.id!==L&&(L=_e.id,Mi=!0),$s||N!==I){ve.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),mt.setValue(k,"projectionMatrix",I.projectionMatrix),mt.setValue(k,"viewMatrix",I.matrixWorldInverse);let qt=mt.map.cameraPosition;qt!==void 0&&qt.setValue(k,K.setFromMatrixPosition(I.matrixWorld)),ge.logarithmicDepthBuffer&&mt.setValue(k,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&mt.setValue(k,"isOrthographic",I.isOrthographicCamera===!0),N!==I&&(N=I,Mi=!0,zi=!0)}if(Ze.needsLights&&(hn.state.sunShadowMap.length>0&&mt.setValue(k,"sunShadowMap",hn.state.sunShadowMap,ze),hn.state.directionalShadowMap.length>0&&mt.setValue(k,"directionalShadowMap",hn.state.directionalShadowMap,ze),hn.state.spotShadowMap.length>0&&mt.setValue(k,"spotShadowMap",hn.state.spotShadowMap,ze),hn.state.pointShadowMap.length>0&&mt.setValue(k,"pointShadowMap",hn.state.pointShadowMap,ze)),Me.isSkinnedMesh){mt.setOptional(k,Me,"bindMatrix"),mt.setOptional(k,Me,"bindMatrixInverse");let It=Me.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),mt.setValue(k,"boneTexture",It.boneTexture,ze))}Me.isBatchedMesh&&(mt.setOptional(k,Me,"batchingTexture"),mt.setValue(k,"batchingTexture",Me._matricesTexture,ze),mt.setOptional(k,Me,"batchingIdTexture"),mt.setValue(k,"batchingIdTexture",Me._indirectTexture,ze),mt.setOptional(k,Me,"batchingColorTexture"),Me._colorsTexture!==null&&mt.setValue(k,"batchingColorTexture",Me._colorsTexture,ze));let Nn=we.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Q.update(Me,we,rn),(Mi||Ze.receiveShadow!==Me.receiveShadow)&&(Ze.receiveShadow=Me.receiveShadow,mt.setValue(k,"receiveShadow",Me.receiveShadow)),(_e.isMeshStandardMaterial||_e.isMeshLambertMaterial||_e.isMeshPhongMaterial)&&_e.envMap===null&&ue.environment!==null&&(Jt.envMapIntensity.value=ue.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=nx()),Mi){if(mt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ze.needsLights&&Xf(Jt,zi),Be&&_e.fog===!0&&Te.refreshFogUniforms(Jt,Be),Te.refreshMaterialUniforms(Jt,_e,F,de,E.state.transmissionRenderTarget[I.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let It=S,qt=0;for(let Wn of E.state.lightProbeGridArray)Wn.texture!==null&&(It.textures[qt]=Wn.texture,It.min[qt]=Wn.boundingBox.min,It.max[qt]=Wn.boundingBox.max,It.resolution[qt]=Wn.resolution,It.intensity[qt]=Wn.intensity,qt++);for(let Wn in It)It[Wn].length=qt;Jt.probesSH.value=It.textures,Jt.probesMin.value=It.min,Jt.probesMax.value=It.max,Jt.probesResolution.value=It.resolution,Jt.probesIntensity.value=It.intensity}zr.upload(k,ru(Ze),Jt,ze)}if(_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(zr.upload(k,ru(Ze),Jt,ze),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&mt.setValue(k,"center",Me.center),mt.setValue(k,"modelViewMatrix",Me.modelViewMatrix),mt.setValue(k,"normalMatrix",Me.normalMatrix),mt.setValue(k,"modelMatrix",Me.matrixWorld),_e.uniformsGroups!==void 0){let It=_e.uniformsGroups;for(let qt=0,Wn=It.length;qt<Wn;qt++){let au=It[qt];Ve.update(au,rn),Ve.bind(au,rn)}}return rn}function Xf(I,ue){I.ambientLightColor.needsUpdate=ue,I.sunLights.needsUpdate=ue,I.sunLightShadows.needsUpdate=ue,I.directionalLights.needsUpdate=ue,I.directionalLightShadows.needsUpdate=ue,I.pointLights.needsUpdate=ue,I.pointLightShadows.needsUpdate=ue,I.spotLights.needsUpdate=ue,I.spotLightShadows.needsUpdate=ue,I.rectAreaLights.needsUpdate=ue,I.hemisphereLights.needsUpdate=ue}function qf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(I,ue,we){let _e=Le.get(I);_e.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),Le.get(I.texture).__webglTexture=ue,Le.get(I.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:we,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,ue){let we=Le.get(I);we.__webglFramebuffer=ue,we.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(I,ue=0,we=0){D=I,V=ue,X=we;let _e=null,Me=!1,Be=!1;if(I){let Oe=Le.get(I);if(Oe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,Oe.__webglFramebuffer),ee.copy(I.viewport),Y.copy(I.scissor),he=I.scissorTest,ve.viewport(ee),ve.scissor(Y),ve.setScissorTest(he),L=-1;return}else if(Oe.__webglFramebuffer===void 0)ze.setupRenderTarget(I);else if(Oe.__hasExternalTextures)ze.rebindTextures(I,Le.get(I.texture).__webglTexture,Le.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let rt=I.depthTexture;if(Oe.__boundDepthTexture!==rt){if(rt!==null&&Le.has(rt)&&(I.width!==rt.image.width||I.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(I)}}let We=I.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(Be=!0);let je=Le.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(je[ue])?_e=je[ue][we]:_e=je[ue],Me=!0):I.samples>0&&ze.useMultisampledRTT(I)===!1?_e=Le.get(I).__webglMultisampledFramebuffer:Array.isArray(je)?_e=je[we]:_e=je,ee.copy(I.viewport),Y.copy(I.scissor),he=I.scissorTest}else ee.copy(te).multiplyScalar(F).round(),Y.copy(fe).multiplyScalar(F).round(),he=me;if(we!==0&&(_e=$),ve.bindFramebuffer(k.FRAMEBUFFER,_e)&&ve.drawBuffers(I,_e),ve.viewport(ee),ve.scissor(Y),ve.setScissorTest(he),Me){let Oe=Le.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Oe.__webglTexture,we)}else if(Be){let Oe=ue;for(let We=0;We<I.textures.length;We++){let je=Le.get(I.textures[We]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+We,je.__webglTexture,we,Oe)}}else if(I!==null&&we!==0){let Oe=Le.get(I.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Oe.__webglTexture,we)}L=-1};function ou(I){let ue=Le.get(I);return(ue.__readFormat!==I.format||ue.__readType!==I.type)&&(ue.__readFormat=I.format,ue.__readType=I.type,ue.__formatReadable=ge.textureFormatReadable(I.format),ue.__typeReadable=ge.textureTypeReadable(I.type)),ue}this.readRenderTargetPixels=function(I,ue,we,_e,Me,Be,Ye,Oe=0){if(!(I&&I.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(We=We[Ye]),Array.isArray(We)&&(We=We[0]),We){let je=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,We);try{let rt=I.textures[Oe],dt=rt.format,Je=rt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Oe);let ft=ou(rt);if(ft.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ue>=0&&ue<=I.width-_e&&we>=0&&we<=I.height-Me&&k.readPixels(ue,we,_e,Me,De.convert(dt),De.convert(Je),Be)}finally{ve.bindFramebuffer(k.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(I,ue,we,_e,Me,Be,Ye,Oe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Le.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ye!==void 0&&(We=We[Ye]),Array.isArray(We)&&(We=We[0]),We)if(ue>=0&&ue<=I.width-_e&&we>=0&&we<=I.height-Me){let je=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,We);let rt=I.textures[Oe],dt=rt.format,Je=rt.type;I.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Oe);let ft=ou(rt);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ot=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.bufferData(k.PIXEL_PACK_BUFFER,Be.byteLength,k.STREAM_READ),k.readPixels(ue,we,_e,Me,De.convert(dt),De.convert(Je),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(k.READ_FRAMEBUFFER,je);let Ct=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await wh(k,Ct,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Ot),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Be),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(Ot),k.deleteSync(Ct),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,ue=null,we=0){let _e=Math.pow(2,-we),Me=Math.floor(I.image.width*_e),Be=Math.floor(I.image.height*_e),Ye=ue!==null?ue.x:0,Oe=ue!==null?ue.y:0;ze.setTexture2D(I,0),ve.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,we,0,0,Ye,Oe,Me,Be),ve.unbindTexture()},this.copyTextureToTexture=function(I,ue,we=null,_e=null,Me=0,Be=0){let Ye,Oe,We,je,rt,dt,Je,ft,Ot,Ct=I.isCompressedTexture?I.mipmaps[Be]:I.image;if(we!==null)Ye=we.max.x-we.min.x,Oe=we.max.y-we.min.y,We=we.isBox3?we.max.z-we.min.z:1,je=we.min.x,rt=we.min.y,dt=we.isBox3?we.min.z:0;else{let mt=Math.pow(2,-Me);Ye=Math.floor(I.width*mt),Oe=Math.floor(I.height*mt),I.isDataArrayTexture?We=Ct.depth:I.isData3DTexture?We=Math.floor(Ct.depth*mt):We=1,je=0,rt=0,dt=0}_e!==null?(Je=_e.x,ft=_e.y,Ot=_e.z):(Je=0,ft=0,Ot=0);let At=De.convert(ue.format),nn=De.convert(ue.type),Ze;ue.isData3DTexture?(ze.setTexture3D(ue,0),Ze=k.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(ze.setTexture2DArray(ue,0),Ze=k.TEXTURE_2D_ARRAY):(ze.setTexture2D(ue,0),Ze=k.TEXTURE_2D),ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,ue.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,ue.unpackAlignment);let hn=ve.getParameter(k.UNPACK_ROW_LENGTH),gt=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),Oi=ve.getParameter(k.UNPACK_SKIP_PIXELS),rn=ve.getParameter(k.UNPACK_SKIP_ROWS),$s=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,Ct.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ct.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,je),ve.pixelStorei(k.UNPACK_SKIP_ROWS,rt),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,dt);let Mi=I.isDataArrayTexture||I.isData3DTexture,zi=ue.isDataArrayTexture||ue.isData3DTexture;if(I.isDepthTexture){let mt=Le.get(I),Jt=Le.get(ue),Nn=Le.get(mt.__renderTarget),It=Le.get(Jt.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Nn.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let qt=0;qt<We;qt++)Mi&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(I).__webglTexture,Me,dt+qt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Le.get(ue).__webglTexture,Be,Ot+qt)),k.blitFramebuffer(je,rt,je+Ye,rt+Oe,Je,ft,Je+Ye,ft+Oe,k.DEPTH_BUFFER_BIT,k.NEAREST);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Me!==0||I.isRenderTargetTexture||Le.has(I)){let mt=Le.get(I),Jt=Le.get(ue);ve.bindFramebuffer(k.READ_FRAMEBUFFER,oe),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,H);for(let Nn=0;Nn<We;Nn++)Mi?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mt.__webglTexture,Me,dt+Nn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mt.__webglTexture,Me),zi?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Jt.__webglTexture,Be,Ot+Nn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Jt.__webglTexture,Be),Me!==0?k.blitFramebuffer(je,rt,je+Ye,rt+Oe,Je,ft,Je+Ye,ft+Oe,k.COLOR_BUFFER_BIT,k.NEAREST):zi?k.copyTexSubImage3D(Ze,Be,Je,ft,Ot+Nn,je,rt,Ye,Oe):k.copyTexSubImage2D(Ze,Be,Je,ft,je,rt,Ye,Oe);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else zi?I.isDataTexture||I.isData3DTexture?k.texSubImage3D(Ze,Be,Je,ft,Ot,Ye,Oe,We,At,nn,Ct.data):ue.isCompressedArrayTexture?k.compressedTexSubImage3D(Ze,Be,Je,ft,Ot,Ct.width,Ct.height,We,At,Ct.data):k.texSubImage3D(Ze,Be,Je,ft,Ot,Ye,Oe,We,At,nn,Ct):I.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Be,Je,ft,Ye,Oe,At,nn,Ct.data):I.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Be,Je,ft,Ct.width,Ct.height,At,Ct.data):k.texSubImage2D(k.TEXTURE_2D,Be,Je,ft,Ye,Oe,At,nn,Ct);ve.pixelStorei(k.UNPACK_ROW_LENGTH,hn),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,gt),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,Oi),ve.pixelStorei(k.UNPACK_SKIP_ROWS,rn),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,$s),Be===0&&ue.generateMipmaps===!0&&ue.mipmapsAutoUpdate===!0&&k.generateMipmap(Ze),ve.unbindTexture()},this.initRenderTarget=function(I){Le.get(I).__webglFramebuffer===void 0&&ze.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?ze.setTextureCube(I,0):I.isData3DTexture?ze.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?ze.setTexture2DArray(I,0):ze.setTexture2D(I,0),ve.unbindTexture()},this.resetState=function(){V=0,X=0,D=null,ve.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var zl=2560,Gl=896,Vr=32,ic=8,ix=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function df(i,e,t){let n=await new Promise((C,W)=>{let se=new Image;se.onload=()=>C(se),se.onerror=W,se.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let C=0;C<r;C++){let W=C%12*r,se=(C/12|0)*r;for(let $=0;$<r;$++)for(let oe=0;oe<r;oe++)a[C*r*r+$*r+oe]=c[((se+$)*s.width+W+oe)*4]}let l=new Ar(a,r,r,r);l.format=Br,l.type=en,l.minFilter=l.magFilter=Gt,l.wrapS=l.wrapT=l.wrapR=$t,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let C=new dn(zl,Gl,{type:Mn,minFilter:Gt,magFilter:Gt,depthBuffer:!1,generateMipmaps:!1});return C.texture.wrapS=$t,C.texture.wrapT=Tn,C},p=u(),f=u(),g=u(),v=0,T=0,x=0,h=0,b=new jt({depthTest:!1,depthWrite:!1,blending:pi,uniforms:{N:{value:l},av:{value:f.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:rx}),R=new li,S=new Zi(-1,1,1,-1,0,1),P=new qe(new yt(2,2),b);P.frustumCulled=!1,R.add(P);let E=new jt({side:Wt,depthWrite:!1,uniforms:{a:{value:f.texture},b:{value:g.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),m=new qe(new zt(500,64,32),E);m.frustumCulled=!1,m.renderOrder=10;function w(){let C=v%Vr,W=v/Vr|0,se=zl/Vr,$=Gl/ic,oe=i.getRenderTarget(),H=i.autoClear;if(i.autoClear=!1,g.scissorTest=!0,g.scissor.set(C*se,W*$,se,$),g.viewport.set(0,0,zl,Gl),b.uniforms.av.value=f.texture,b.uniforms.t.value=h,b.uniforms.gr.value=T%8,b.uniforms.mel.value=T?.34:1,i.setRenderTarget(g),i.render(R,S),i.setRenderTarget(oe),i.autoClear=H,++v===Vr*ic){v=0,T++;let V=p;return p=T>1?f:g,f=g,g=V,T===1&&(p=u()),h=x,E.uniforms.b.value=f.texture,E.uniforms.a.value=T>1?p.texture:f.texture,E.uniforms.f.value=0,!0}return E.uniforms.f.value=v/(Vr*ic),!1}let O=null;return{voute:m,dome:E,m:b,carreau:w,get carte(){return f.texture},get cible(){return f},get cycles(){return T},avance(C){x+=C},temps(C){x=h=C},total:Vr*ic}}var kl=4.627578119180662,sx=-1.25,Vl={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},pf=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${kl.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function mf(i,e,t,n="clapot"){let r=await new Promise((b,R)=>{let S=new Image;S.onload=()=>b(S),S.onerror=R,S.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let b=0;b<24;b++)a.set(c.getImageData(b%6*s,(b/6|0)*s,s,s).data,b*s*s*4);let l=new qi(a,s,s,24);l.format=Sn,l.type=en,l.magFilter=Gt,l.minFilter=gi,l.generateMipmaps=!0,l.wrapS=l.wrapT=$t,l.anisotropy=2,l.needsUpdate=!0;let u=150,p=130,f=[],g=[];for(let b=0;b<=p;b++)for(let R=0;R<=u;R++){let S=R/u*2-1,P=b/p;f.push(Math.sign(S)*(Math.abs(S)*34+Math.pow(Math.abs(S),5)*2400),0,-.02-P*42-Math.pow(P,5)*2600)}for(let b=0;b<p;b++)for(let R=0;R<u;R++){let S=b*(u+1)+R,P=S+u+1;g.push(S,S+1,P,P,S+1,P+1)}let v=new at;v.setAttribute("position",new $e(new Float32Array(f),3)),v.setIndex(g);let T=new jt({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new j},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Xe},clair:{value:new Xe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Ee,new Ee,new Ee]}},vertexShader:`${pf}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${sx.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${pf}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),x=b=>{let R=Vl[b],S=T.uniforms;S.am.value.set(...R.a),S.prof.value.setRGB(...R.prof),S.clair.value.setRGB(...R.clair);for(let P of["ecume","voir","bord","vit"])S[P].value=R[P]};x(n);let h=new qe(v,T);return h.frustumCulled=!1,h.renderOrder=1,{mer:h,m:T,choix:x}}function wt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new at;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let p=i[u],f=0,g=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in p.attributes){if(!n.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(p.attributes[v]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in p.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[v].length!==i[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(p.morphAttributes[v]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=p.index.count;else if(p.attributes.position!==void 0)v=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,v,u),l+=v}}if(t){let u=0,p=[];for(let f=0;f<i.length;++f){let g=i[f].index;for(let v=0;v<g.count;++v)p.push(g.getX(v)+u);u+=i[f].attributes.position.count}a.setIndex(p)}for(let u in s){let p=gf(s[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,p)}for(let u in o){let p=o[u][0].length;if(p!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let f=0;f<p;++f){let g=[];for(let T=0;T<o[u].length;++T)g.push(o[u][T][f]);let v=gf(g);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(v)}}}return a}function gf(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=u.isInterleavedBufferAttribute?pn:u.gpuType;if(r===-1&&(r=p),r!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new $e(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let p=a/t;for(let f=0,g=u.count;f<g;f++)for(let v=0;v<t;v++){let T=u.getComponent(f,v);c.setComponent(f+p,v,T)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var ox=new Float64Array(1),Ry=new Int32Array(ox.buffer);var xf={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},Hr=-1.15,Hl=8.1,Ie=Hr-Hl,vf=-1.25,In=5.2,Wl=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),ax=i=>In+2.9*(1-Wl(-2.2,1.2,i))+.5*(1-Wl(-12,-3,i)),Ws=i=>{let e=Math.max(0,(i-vf)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function tr(i,e){let t=Math.min(1,Math.max(0,(e-vf)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-Ws(e))/n)),s=1.55+1.25*t,o=Hl*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=Wl(60,74,i);return Math.min(Hl,o)*(1-c*(.34-.26*t))}var _f=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(ct.lights_fragment_begin),xi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",_f).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},Wr=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",_f).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function yf(i,e,t={}){let n=new kt,r=M=>new Promise((_,B)=>n.load("quai/"+M+".webp?v=1",ce=>{ce.colorSpace=Dt,ce.anisotropy=Math.min(M.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),_(ce)},0,B)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new Et,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",p=t.cube,f={c1:{value:new Xe},c2:{value:new Xe},c3:{value:new Xe}},g=M=>{let _=xf[M]||xf.rouge;f.c1.value.set(_[0]),f.c2.value.set(_[1]),f.c3.value.set(_[2])};g(t.coque||"rouge");let v=96,T=16,x=[],h=[],b=[],R=M=>{let _=x.length/3;for(let B=0;B<=v;B++){let ce=B/v,le=ce<.55?.24*ce/.55:.24+.76*(ce-.55)/.45;for(let Te=0;Te<=T;Te++){let Ae=Te/T,pe=-2.4+(In+2.4)*Ae,ye;ye=Ws(pe)+(74-Ws(pe))*le,pe=-2.4+(ax(ye)+2.4)*Ae,ye=Ws(pe)+(74+.07*(pe-2)-Ws(pe))*le,x.push(ye,pe,Ie+M*tr(ye,pe)),h.push((ye+12)/86,(pe+2.5)/11.5)}}for(let B=0;B<v;B++)for(let ce=0;ce<T;ce++){let le=_+B*(T+1)+ce,Te=le+T+1;M>0?b.push(le,Te,le+1,le+1,Te,Te+1):b.push(le,le+1,Te,le+1,Te+1,Te)}};R(1),R(-1);{let M=x.length/3;for(let _=0;_<=T;_++){let B=-2.4+(In+2.4)*_/T,ce=74+.07*(B-2),le=tr(74,B);for(let Te of[1,-1])x.push(ce,B,Ie+Te*le),h.push((60+Te*le)/86,(B+2.5)/11.5)}for(let _=0;_<T;_++){let B=M+_*2;b.push(B,B+1,B+2,B+2,B+1,B+3)}}let S=new at;S.setAttribute("position",new $e(new Float32Array(x),3)),S.setAttribute("uv",new $e(new Float32Array(h),2)),S.setIndex(b),S.computeVertexNormals();let P=new xt({map:s,normalMap:o,normalScale:new Ee(.3,.3),roughness:.5,side:Yt});P.onBeforeCompile=M=>{Object.assign(M.uniforms,f),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(M,p)};let E=new qe(S,P);l.add(E);let m=[],w=[],O=new Xe,C=(M,_)=>{let B=M.attributes.position.count,ce=new Float32Array(B*3);O.set(_);for(let le=0;le<B;le++)ce.set([O.r,O.g,O.b],le*3);return M.setAttribute("color",new $e(ce,3)),M.deleteAttribute("uv"),M.index?M.toNonIndexed():M},W=(M,_,B,ce,le,Te,Ae,pe=m)=>{let ye=new bt(_-M,ce-B,Te-le);ye.translate((M+_)/2,(B+ce)/2,(le+Te)/2),pe.push(C(ye,Ae))},se=new Ut,$=new j(0,1,0),oe=(M,_,B,ce,le=6)=>{let Te=new j(...M),Ae=new j(..._).sub(Te),pe=Ae.length(),ye=new et(B,B,pe,le,1);ye.applyQuaternion(se.setFromUnitVectors($,Ae.normalize())),ye.translate((M[0]+_[0])/2,(M[1]+_[1])/2,(M[2]+_[2])/2),m.push(C(ye,ce))},H="#d9d4c6",V="#5c6266",X="#5a2c22",D="#17191b",L="#c08a1e",N=(M,_,B=H,ce=1.5,le=1.05)=>{for(let Te=0;Te<M.length-1;Te++){let[Ae,pe]=M[Te],[ye,Ne]=M[Te+1],Ge=Math.hypot(ye-Ae,Ne-pe),Q=Math.max(1,Math.round(Ge/ce));for(let Se=0;Se<=Q;Se++){let Re=Ae+(ye-Ae)*Se/Q,De=pe+(Ne-pe)*Se/Q;oe([Re,_,De],[Re,_+le,De],.022,B,4)}for(let Se of[.38,.72,1.05])oe([Ae,_+Se*le,pe],[ye,_+Se*le,Ne],Se>1?.026:.016,B,4)}};{let M=[],_=[],B=(le,Te,Ae,pe,ye)=>{let Ne=M.length/3;for(let Ge=0;Ge<=pe;Ge++){let Q=le+(Te-le)*Ge/pe,Se=tr(Q,Ae)-.05;M.push(Q,Ae,Ie+Se,Q,Ae,Ie-Se)}for(let Ge=0;Ge<pe;Ge++){let Q=Ne+Ge*2;_.push(Q,Q+2,Q+1,Q+1,Q+2,Q+3)}};B(-11.1,-2.3,7,26),B(-2.6,74,In,44);let ce=new at;ce.setAttribute("position",new $e(new Float32Array(M),3)),ce.setIndex(_),ce.computeVertexNormals(),m.push(C(ce.toNonIndexed(),X))}W(-2.4,-2.25,In,7.02,Ie-tr(-2.45,5.2)+.12,Ie+tr(-2.45,5.2)-.12,H),W(2.4,55.2,In,6.5,Ie-6.4,Ie+6.4,"#3c4246");let ee=[2.9,16,29.1,42.2],Y=12.19,he=2.59;for(let M of ee){for(let _ of[M+.15,M+Y-.15])for(let B of[1,-1])W(_-.16,_+.16,In,6.6,Ie+B*7.35-.16,Ie+B*7.35+.16,V),oe([_,In,Ie+B*6.5],[_,6.5,Ie+B*7.3],.05,V,4);W(M,M+Y,6.48,6.6,Ie-7.5,Ie+7.5,V)}for(let M of[15.1,28.2,41.3]){for(let _=0;_<=6;_++)W(M+.38,M+.52,In,11.6,Ie-7.5+_*2.5-.07,Ie-7.5+_*2.5+.07,V);for(let _ of[6.6,9.1,11.6])W(M+.12,M+.78,_-.08,_,Ie-7.6,Ie+7.6,V);N([[M+.45,Ie+7.6],[M+.45,Ie-7.6]],11.6,L,2.5)}N([[1.3,Hr-.12],[43.4,Hr-.12]],In,H,1.55),N([[47.2,Hr-.12],[62,Hr-.14],[73.6,Ie+7.2],[73.9,Ie-7.2]],In,H,1.55);for(let M of[1,-1]){let _=new et(.55,.55,1.2,18);_.rotateX(Math.PI/2),_.translate(-4.4,7.75,Ie+M*1.5),m.push(C(_,"#3c5a4a")),W(-5.1,-3.7,7,7.35,Ie+M*1.5-.75,Ie+M*1.5+.75,V);for(let B of[0,.55])oe([-7.6+B,7,Ie+M*2.2],[-7.6+B,7.55,Ie+M*2.2],.14,D,10)}oe([-6.3,7,Ie],[-6.3,15.5,Ie],.16,H,10),oe([-6.3,14.2,Ie-1],[-6.3,14.2,Ie+1],.05,H),W(-6.5,-6.1,15.4,15.75,Ie-.18,Ie+.18,D),oe([-6.3,13.5,Ie],[-2.5,7,Ie],.05,H);{let B=Ie+tr(-5.6,5.55),ce=new et(.55,.6,.3,18);ce.rotateX(Math.PI/2),ce.rotateX(.42),ce.rotateY(-.52),ce.translate(-5.6,5.55,B-.02),m.push(C(ce,"#2a2d30")),oe([-5.6,5.55+.25,B+.16],[-5.6-.05,5.55-.9,B-.16],.13,D,8),oe([-5.6-.75,5.55-.72,B-.24],[-5.6+.62,5.55-.85,B+.18],.17,D,8),oe([-5.6-.75,5.55-.72,B-.24],[-5.6-.85,5.55-.05,B-.08],.1,D,6),oe([-5.6+.62,5.55-.85,B+.18],[-5.6+.72,5.55-.15,B+.3],.1,D,6)}let G=56.2,z=65.4,ae=7.1;[[5.2,ae],[7.9,ae],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([M,_],B)=>{W(G+(B>1?.5:0),z-B*.25,M,M+2.7,Ie-_,Ie+_,H),W(G-.35+(B>1?.5:0),z+.7-B*.25,M+2.6,M+2.74,Ie-_-.75,Ie+_+.75,"#b9b5a8"),B<4&&N([[z+.6-B*.25,Ie+_+.7],[G-.3+(B>1?.5:0),Ie+_+.7]],M+2.74,H,1.6);for(let ce=0;ce<4;ce++){let le=G+1.35+(B>1?.4:0)+ce*1.95;W(le,le+.62,M+1.15,M+1.95,Ie+_-.02,Ie+_+.035,"#0d1216",w),W(le-.07,le+.69,M+1.08,M+2.02,Ie+_-.02,Ie+_+.022,"#9f9b8f")}for(let ce=0;ce<6;ce++){let le=Ie-_+1+ce*2.25;W(G+(B>1?.5:0)-.035,G+(B>1?.5:0)+.02,M+1.15,M+1.95,le,le+.7,"#0d1216",w)}}),W(G+.2,z-2.6,18.7,21.5,Ie-5.6,Ie+5.6,H),W(G+.1,z-2.5,19.75,20.75,Ie-5.65,Ie+5.65,"#0a0f13",w);for(let M=0;M<=10;M++)W(G+.05,G+.14,19.7,20.8,Ie-5.66+M*1.13-.05,Ie-5.66+M*1.13+.05,H);for(let M=0;M<=5;M++)W(G+.15+M*1.32,G+.25+M*1.32,19.7,20.8,Ie+5.6,Ie+5.69,H);W(G-.1,z-2.2,21.5,21.66,Ie-5.9,Ie+5.9,"#b9b5a8"),W(G+.3,G+2.6,18.56,18.7,Ie-8.7,Ie+8.7,"#b9b5a8");for(let M of[1,-1])W(G+.35,G+.42,18.7,19.8,Ie+M*5.6+(M>0?0:-3.1),Ie+M*5.6+(M>0?3.1:0),H),W(G+.35,G+2.55,18.7,19.8,Ie+M*8.66-.03,Ie+M*8.66+.03,H),oe([G+1.4,16,Ie+M*6.6],[G+1.4,18.56,Ie+M*8.3],.09,H);N([[z-2.3,Ie+5.8],[G,Ie+5.8],[G,Ie-5.8]],21.66),oe([G+3.2,21.6,Ie],[G+3.2,28.5,Ie],.2,H,10);for(let[M,_]of[[24.2,1.7],[26.4,1.2]])oe([G+3.2,M,Ie-_],[G+3.2,M,Ie+_],.06,H),W(G+2.3,G+2.55,M+.25,M+.47,Ie-_,Ie+_,"#e9e4d8"),oe([G+2.42,M,Ie],[G+2.42,M+.25,Ie],.1,V);for(let M of[1,-1])oe([G+3.2,27,Ie],[G+5.2,21.6,Ie+M*1.6],.05,H);for(let[M,_,B]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])oe([G+M,21.6,Ie+_],[G+M,21.6+B,Ie+_],.025,H,4);W(66.6,70.2,In,14.2,Ie-2.4,Ie+2.4,H),W(66.9,70,14.2,19,Ie-1.7,Ie+1.7,"#16263b"),W(66.88,70.02,15.9,17.2,Ie-1.72,Ie+1.72,"#c9782b");for(let M of[-.8,0,.8])oe([68.3,19,Ie+M],[68.5,20,Ie+M],.22,D,10);{let M=new et(.95,.95,4.4,16);M.scale(1,1,1),M.rotateZ(Math.PI/2),M.translate(61,9.4,Ie+8.55);let _=C(M,"#c4561c");W(59.4,60.1,10.2,10.7,Ie+8.2,Ie+8.9,"#c4561c"),m.push(_);for(let B of[59.3,62.7])oe([B,7.9,Ie+7.1],[B,11.6,Ie+8.5],.11,H),oe([B,11.6,Ie+8.5],[B,10.2,Ie+8.55],.03,D,4);for(let B of[-1,1]){let ce=new et(.25,.95,1,16);ce.rotateZ(-B*Math.PI/2),ce.translate(61+B*2.7,9.4,Ie+8.55),m.push(C(ce,"#c4561c"))}}{let M=[45.6,5.1,-.55],_=[35.4,.28,.55];for(let B of[0,.8]){oe([M[0],M[1],M[2]+B],[_[0],_[1],_[2]+B],.07,"#a9adb0"),oe([M[0],M[1]+1,M[2]+B],[_[0],_[1]+1,_[2]+B],.03,"#a9adb0");for(let ce=0;ce<=8;ce++){let le=ce/8,Te=M[0]+(_[0]-M[0])*le,Ae=M[1]+(_[1]-M[1])*le,pe=M[2]+(_[2]-M[2])*le+B;oe([Te,Ae,pe],[Te,Ae+1,pe],.022,"#a9adb0",4)}}for(let B=0;B<30;B++){let ce=(B+.5)/30,le=M[0]+(_[0]-M[0])*ce,Te=M[1]+(_[1]-M[1])*ce,Ae=M[2]+(_[2]-M[2])*ce;W(le-.13,le+.13,Te-.02,Te+.02,Ae,Ae+.8,"#777c80")}W(45.3,47.2,5.1,5.2,Hr-.3,.3,V)}for(let M=-15;M<70;M+=8.5)if(M>-4){let _=new et(.5,.5,2.1,16);_.rotateZ(Math.PI/2),_.translate(M,-.55,-.58),m.push(C(_,"#131313"))}let F=[-16.5,-5.5,12.5,27.5];for(let M of F){let _=new Vn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(B=>new Ee(...B)),40);_.translate(M,0,.78),m.push(C(_,"#4a4f52"));{let B=new et(.308,.3,.05,40);B.translate(M,.7,.78),m.push(C(B,"#c9921f"))}W(M-.42,M+.42,0,.035,.36,1.2,"#33302c")}let q=new xt({vertexColors:!0,roughness:.62,side:Yt});q.onBeforeCompile=M=>{M.uniforms.cq={value:s},M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(M,p)};let re=new qe(wt(m),q);l.add(re);let te=new xt({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});te.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let fe=new qe(wt(w),te);l.add(fe);let me=.036,ne=[],ie=(M,_,B,ce,le=1)=>{let Ae=.2+me,pe=M[0]-_,ye=M[2]-.78,Ne=Math.hypot(pe,ye),Ge=Math.atan2(ye,pe)+le*Math.acos(Ae/Ne),Q=[_+Math.cos(Ge)*Ae,B,.78+Math.sin(Ge)*Ae],Se=[];for(let ke=0;ke<=18;ke++){let Ue=1-Math.pow(1-ke/18,1.6);Se.push(new j(M[0]+(Q[0]-M[0])*Ue,M[1]+(Q[1]-M[1])*Ue-ce*4*Ue*(1-Ue),M[2]+(Q[2]-M[2])*Ue))}let Re=46,De=2.85;for(let ke=1;ke<=Re;ke++){let Ue=ke/Re,tt=Ge+le*Ue*De*6.2832,Pt=B-Ue*De*me*2.02;Se.push(new j(_+Math.cos(tt)*Ae,Pt,.78+Math.sin(tt)*Ae))}let Fe=Ge+le*De*6.2832,Ve=B-De*me*2.02;for(let[ke,Ue,tt]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Se.push(new j(_+Math.cos(Fe+le*ke)*(Ae+tt),Math.max(me+.02,Ve+Ue),.78+Math.sin(Fe+le*ke)*(Ae+tt)));let Qe=new di(new Pn(Se,!1,"centripetal"),230,me,8),Ce=Qe.attributes.uv,ot=new Float32Array(Ce.count*3);for(let ke=0;ke<Ce.count;ke++){let Ue=.72+.28*Math.abs(Math.sin(Ce.getY(ke)*12.566));ot.set([.5*Ue,.4*Ue,.25*Ue],ke*3)}Qe.setAttribute("color",new $e(ot,3)),Qe.userData.l=1,ne.push(Qe.toNonIndexed());{let ke=Se[Se.length-1],Ue=new zt(me*1.12,10,8);Ue.translate(ke.x,ke.y,ke.z);let tt=Ue.attributes.uv;for(let Xt=0;Xt<tt.count;Xt++)tt.setXY(Xt,0,0);let Pt=new Float32Array(tt.count*3);for(let Xt=0;Xt<tt.count;Xt++)Pt.set([.1,.085,.06],Xt*3);Ue.setAttribute("color",new $e(Pt,3)),ne.push(Ue.toNonIndexed())}},d=M=>Ie+tr(M,7.3)+.05;ie([-9.2,7.25,d(-9.2)],-16.5,.55,.55),ie([-8.6,7.25,d(-8.6)],-16.5,.325,.8),ie([-3.4,7.25,d(-3.4)],-5.5,.5,.12),ie([-2.2,7.2,d(-2.2)],12.5,.5,.6,-1);let y=new qe(wt(ne),(()=>{let M=new xt({vertexColors:!0,roughness:.95});return M.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),xi(_,p)},M})());l.add(y);let A=new bt(Y,he,2.44),K=A.attributes.uv,U={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},Z=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((M,_)=>{let[B,ce,le,Te]=U[M];for(let Ae=0;Ae<4;Ae++){let pe=_*4+Ae,ye=K.getX(pe),Ne=K.getY(pe);K.setXY(pe,(B+1+ye*(le-2))/2048,1-(ce+1+(1-Ne)*(Te-2))/1024),_<2?Z[pe*2]=256/2048:_>3&&(Z[pe*2+1]=-256/1024)}}),A.setAttribute("saut",new $e(Z,2));let J=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],be=7,k=()=>(be=be*16807%2147483647)/2147483647,Pe=[],xe=[3,4,5,5];ee.forEach((M,_)=>{for(let B=0;B<6;B++){let ce=xe[_]-(k()<.3?1:0);B===0&&(ce=[2,4,3,5][_]);for(let le=0;le<ce;le++)Pe.push([M,6.6+le*(he+.012),Ie+7.5-1.25-B*2.5])}});let ge=new xt({map:c,normalMap:a,normalScale:new Ee(1,1),roughness:.6});ge.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),xi(M,p)};let ve=new Gn(A,ge,Pe.length),Ke=new Float32Array(Pe.length*4),Le=new ut;return Pe.forEach(([M,_,B],ce)=>{let le=k()*4|0,Te=le===0?[1,8,0][k()*3|0]:le===1?[2,6,7][k()*3|0]:k()*J.length|0;O.set(J[Te]).multiplyScalar(.8+.4*k()),Ke.set([O.r,O.g,O.b,le],ce*4),Le.makeTranslation(M+Y/2+(k()-.5)*.03,_+he/2,B+(k()-.5)*.03),ve.setMatrixAt(ce,Le)}),A.setAttribute("teinte",new hi(Ke,4)),ve.frustumCulled=!1,l.add(ve),l.traverse(M=>{M.isMesh&&(M.castShadow=M.receiveShadow=!0,M.renderOrder=-1)}),fe.castShadow=!1,{pile:M=>{let _=A.clone(),B=new Gn(_,ge,M.length),ce=new Float32Array(M.length*4);return M.forEach(([le,Te,Ae,pe],ye)=>{let Ne=k()*4|0;O.set(J[k()*J.length|0]).multiplyScalar(.8+.4*k()),ce.set([O.r,O.g,O.b,Ne],ye*4),Le.makeRotationY(pe||0).setPosition(le,Te+he/2,Ae),B.setMatrixAt(ye,Le)}),_.setAttribute("teinte",new hi(ce,4)),B.computeBoundingSphere(),B.castShadow=B.receiveShadow=!0,B},G:l,BO:F,vitres:fe,pieces:re,cq:s,couleur:g,n:Pe.length,tri:()=>l.children.reduce((M,_)=>M+(_.geometry.index?_.geometry.index.count:_.geometry.attributes.position.count)/3*(_.count||1),0)}}async function Mf(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new Et,p=[],f=[],g=new Xe,v=11,T=()=>(v=v*16807%2147483647)/2147483647,x=(z,ae)=>{let de=z.attributes.position.count,F=new Float32Array(de*3);g.set(ae);for(let q=0;q<de;q++)F.set([g.r,g.g,g.b],q*3);return z.setAttribute("color",new $e(F,3)),z.deleteAttribute("uv"),z.index?z.toNonIndexed():z},h=(z,ae,de,F,q,re,te,fe=p)=>{let me=new bt(ae-z,F-de,re-q);me.translate((z+ae)/2,(de+F)/2,(q+re)/2),fe.push(x(me,te))},b=new Ut,R=new j(0,1,0),S=(z,ae,de,F,q=6,re=de)=>{let te=new j(...z),fe=new j(...ae).sub(te),me=fe.length(),ne=new et(re,de,me,q,1);ne.applyQuaternion(b.setFromUnitVectors(R,fe.normalize())),ne.translate((z[0]+ae[0])/2,(z[1]+ae[1])/2,(z[2]+ae[2])/2),p.push(x(ne,F))},P=(z,ae,de,F,q,re,te=Math.PI)=>{let fe=document.createElement("canvas");fe.width=512,fe.height=Math.round(512*ae/z);let me=fe.getContext("2d");de(me,fe.width,fe.height);let ne=new Cn(fe);ne.colorSpace=Tt,ne.anisotropy=4;let ie=new xt({map:ne,roughness:.6});ie.onBeforeCompile=y=>e(y,t);let d=new qe(new yt(z,ae),ie);d.rotation.y=te,d.position.set(F,q,re),u.add(d)},E=(z,ae,de,F,q,re)=>{z.fillStyle=re,z.font=`700 ${q}px Oswald`,z.textAlign="center",z.textBaseline="middle",z.fillText(ae,de,F)};try{await document.fonts.load("700 40px Oswald")}catch{}let m=[],w=(z,ae,de)=>m.push([z,ae,de]),O="#6f777b",C=33.6,W=[],se=[],$=[],oe=[],H=[],V=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],X=(z,ae,de,F,q,re,te,fe)=>{let me=new j(...z),ne=new j(...ae).sub(me).cross(new j(...de).sub(me)).normalize();for(let[ie,d]of[[z,F],[ae,q],[de,re]])W.push(...ie),se.push(...d),$.push(te.r,te.g,te.b),oe.push(fe),H.push(ne.x,ne.y,ne.z)},D=(z,ae,de,F,q,re,te,fe)=>{X(z,ae,de,[0,0],[q,0],[q,re],te,fe),X(z,de,F,[0,0],[q,re],[0,re],te,fe)},L=(z,ae,de,F,q,re=0)=>{let te=new Xe(V[T()*V.length|0]).lerp(new Xe("#a39c92"),.35).multiplyScalar(.4+.2*T()),fe=1+Math.floor(T()*90),me=new Xe("#a65a3c").lerp(new Xe("#8a7566"),.35).multiplyScalar(.42+.25*T()),ne=z+de,ie=ae+F,d=re+q;D([ne,re,ae],[z,re,ae],[z,d,ae],[ne,d,ae],de,q,te,fe),D([z,re,ae],[z,re,ie],[z,d,ie],[z,d,ae],F,q,te,fe),D([ne,re,ie],[ne,re,ae],[ne,d,ae],[ne,d,ie],F,q,te,fe);let y=.5,A=1.1+F*.1,K=ae+F/2;if(D([ne+y,d-.1,ae-y],[z-y,d-.1,ae-y],[z-y,d+A,K],[ne+y,d+A,K],de,1,me,-fe),D([z-y,d-.1,ie+y],[ne+y,d-.1,ie+y],[ne+y,d+A,K],[z-y,d+A,K],de,1,me,-fe),X([z,d,ae],[z,d,ie],[z,d+A,K],[0,0],[0,0],[0,0],te,-.5),X([ne,d,ie],[ne,d,ae],[ne,d+A,K],[0,0],[0,0],[0,0],te,-.5),T()<.7){let U=new Xe("#b98d6e"),Z=z+de*(.2+.6*T());D([Z+1.1,d,K-.3],[Z,d,K-.3],[Z,d+A+1.1,K-.3],[Z+1.1,d+A+1.1,K-.3],1,1,U,-.5)}};for(let[z,ae,de,F]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let q=-z*1.55;for(;q<z*1.55;){let re=(8+T()*9)*F;T()>.06&&L(q,z+T()*3,re-.05,12,de*(.72+.5*T()),ae),q+=re}}let N=new at;for(let[z,ae,de]of[["position",W,3],["uv",se,2],["color",$,3],["graine",oe,1],["normal",H,3]])N.setAttribute(z,new $e(new Float32Array(ae),de));let ee=new xt({vertexColors:!0,roughness:.9});ee.onBeforeCompile=z=>{z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(z,t),r(z,46e3)};let Y=new qe(N,ee);l||u.add(Y);{let z=[],ae=[],F=y=>62*Math.exp(-Math.pow((y+70)/85,2))+36*Math.exp(-Math.pow((y-190)/120,2))+30*Math.exp(-Math.pow((y+330)/130,2))+5*Math.sin(y*.045)+2.6*Math.sin(y*.13+1)+14;for(let y=0;y<=120;y++){let A=-520+1040*y/120;z.push(A,-2,232,A,F(A)*.55,262,A,F(A),310)}for(let y=0;y<120;y++)for(let A=0;A<2;A++){let K=y*3+A;ae.push(K,K+1,K+3,K+3,K+1,K+4)}let q=new at;q.setAttribute("position",new $e(new Float32Array(z),3)),q.setIndex(ae),q.computeVertexNormals();let re=[];re.push(x(q,"#5d6147"));let te=(y,A,K,U,Z,J,be)=>h(y,A,K,U,Z,J,be,re),fe=-70,me=78;te(fe-16,fe+16,me-8,me+1,300,318,"#7d7263"),te(fe-5,fe+12,me,me+11,303,313,"#8f8474"),te(fe-11,fe-5,me,me+27,304,312,"#948977");let ne=new et(.6,3.1,5,10);ne.translate(fe-8,me+29.5,308),re.push(x(ne,"#c9b48c")),te(fe-8.7,fe-7.3,me+32,me+38,307.3,308.7,"#d9a441");let ie=new kn(5.2,2);ie.scale(1,1.1,1),ie.translate(fe+7,me+11,308),re.push(x(ie,"#a9a79c"));let d=new xt({vertexColors:!0,roughness:1,side:Yt});d.onBeforeCompile=y=>{e(y,t),r(y,12e4)},u.add(new qe(wt(re),d))}if(i==="a"){if(!c){let ae=new yt(420,32);ae.rotateX(-Math.PI/2),ae.translate(0,.012,50.2);let de=new xt({map:s,roughness:.9});de.onBeforeCompile=te=>{te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(te,t),r(te,6e4)};let F=new qe(ae,de);if(u.add(F),h(-210,210,0,.14,38.8,39.05,"#8d8479"),h(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let te=[-11.2,-3.6];for(let[ne,ie]of[[-80,te[0]-.3],[te[1]+.3,80]]){h(ne,ie,0,.42,C-.14,C+.14,"#67625a");let d=Math.round((ie-ne)/2.6);for(let J=0;J<=d;J++){let be=ne+(ie-ne)*J/d;S([be,.3,C],[be,2.9,C],.036,O,8),S([be,2.9,C],[be,3.25,C+.3],.024,O,5)}for(let J of[.5,1.7,2.86])S([ne,J,C],[ie,J,C],.018,O,5);for(let J of[.25,.6,.95])S([ne,2.9+.35*J,C+.3*J],[ie,2.9+.35*J,C+.3*J],.008,"#8d9397",4);let y=ie-ne,A=new yt(y,2.4),K=A.attributes.uv;for(let J=0;J<K.count;J++)K.setXY(J,K.getX(J)*y,K.getY(J)*2.4);A.translate(0,1.68,0),A.translate((ne+ie)/2,0,C);let U=new xt({color:"#8f989c",roughness:.5,transparent:!0,side:Yt,depthWrite:!1});U.onBeforeCompile=J=>{J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(J,t)};let Z=new qe(A,U);Z.renderOrder=20,u.add(Z)}for(let ne of te)h(ne-.3,ne+.3,0,3.1,C-.3,C+.3,"#6f675c"),h(ne-.37,ne+.37,3.1,3.24,C-.37,C+.37,"#7d7467");let fe=te[0]+.35,me=te[1]-.35;for(let ne of[.18,1.2,2.55])h(fe,me,ne-.05,ne+.05,C-.04,C+.04,"#2f4d5e");for(let ne of[fe,(fe+me)/2,me])h(ne-.05,ne+.05,.13,2.6,C-.04,C+.04,"#2f4d5e");for(let ne=fe+.16;ne<me;ne+=.16)S([ne,.2,C],[ne,2.55,C],.014,"#37596c",5);P(1.5,.9,(ne,ie,d)=>{ne.fillStyle="#e7e2d4",ne.fillRect(0,0,ie,d),ne.fillStyle="#8a2a1e",ne.fillRect(0,0,ie,d*.34),E(ne,"QUAI 3",ie/2,d*.18,80,"#f2ecdd"),E(ne,"ACC\xC8S R\xC9SERV\xC9",ie/2,d*.55,64,"#23282c"),E(ne,"AUX DOCKERS",ie/2,d*.82,64,"#23282c")},(fe+me)/2+1.9,1.75,C-.06)}let q=-1.6,re=36.2;h(q,q+2.8,0,.16,re,re+2.6,"#67625a"),h(q+.08,q+2.72,.16,1.05,re+.08,re+2.52,"#9c9686"),h(q+.08,q+2.72,2.25,2.55,re+.08,re+2.52,"#9c9686"),h(q-.2,q+3,2.55,2.68,re-.25,re+2.85,"#8a2a1e");for(let te of[q+.08,q+1.36,q+2.62])h(te,te+.1,1.05,2.25,re+.08,re+.18,"#9c9686");h(q+.14,q+2.66,1.05,2.25,re+.12,re+2.48,"#1a1d1f",f),S([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let te=0;te<9;te++)S([-3.2-te*.75,1,37],[-3.95-te*.75,1,37],.045,te%2?"#a52a1c":"#e9e4d8",8);S([-9.9,0,37],[-9.9,.95,37],.05,O);for(let[te,fe]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let me=fe<45?1:-1;S([te,0,fe],[te,7.2,fe],.085,"#3c4448",8,.05),S([te,7.1,fe],[te,7.5,fe+me*1.5],.04,"#3c4448",6),h(te-.14,te+.14,7.42,7.54,fe+me*1.35,fe+me*2,"#3c4448"),w(te,7.38,fe+me*1.7)}}let z=(ae,de,F)=>{S([ae,0,de],[ae+.5,F*.72,de],.2,"#4b3a2c",7,.13);for(let q=0;q<4;q++){let re=q*1.57+T();S([ae+.5,F*.68,de],[ae+.5+Math.cos(re)*1.7,F*.9,de+Math.sin(re)*1.5],.07,"#4b3a2c",5,.04)}for(let q=0;q<34;q++){let re=.45+T()*.65,te=new kn(re,1),fe=te.attributes.position,me=te.attributes.normal;for(let d=0;d<fe.count;d++){let y=Math.round(fe.getX(d)/re*9),A=Math.round(fe.getY(d)/re*9),K=Math.round(fe.getZ(d)/re*9),U=.72+.5*Math.abs(Math.sin(y*1.7+A*3.1+K*2.3+q)),Z=Math.hypot(y,A,K)||1;fe.setXYZ(d,fe.getX(d)*U,fe.getY(d)*U*.55,fe.getZ(d)*U),me.setXYZ(d,y/Z,A/Z+.25,K/Z)}let ne=T()*6.28,ie=Math.sqrt(T())*2.9;te.translate(ae+.5+Math.cos(ne)*ie,F*.95+T()*.75-ie*.13,de+Math.sin(ne)*ie),p.push(x(te,["#2b361f","#38442a","#434c2c","#323c22"][T()*4|0]))}};a||(z(-29,58.6,9),z(-17.5,59,10.5),z(8.5,58.7,9.6),z(13.5,60,8.4),z(29,58.8,10.2),z(-44,59,9),z(44,59,9.6))}else{let z=d=>new Promise((y,A)=>new kt().load("quai/"+d+".webp?v=1",K=>{K.colorSpace=Dt,K.wrapS=Ht,K.anisotropy=4,y(K)},0,A)),[ae,de]=await Promise.all([z("mur"),z("mur_r")]),F=160,q=4.6,re=[-11.4,-4.2],te=[];for(let[d,y,A]of[[-80,re[0],0],[re[1],80,0],[re[0],re[1],3.55]]){let K=new yt(y-d,q-A);K.rotateY(Math.PI);let U=K.attributes.uv;K.translate((d+y)/2,(q+A)/2,C);for(let Z=0;Z<U.count;Z++)U.setXY(Z,(-K.attributes.position.getX(Z)+80)/18,K.attributes.position.getY(Z)/q);te.push(K)}let fe=(d,y,A,K)=>{let U=new bt(y-d,A,.3+C-K);U.translate((d+y)/2,A/2,(K+C+.3)/2);let Z=U.attributes.uv,J=U.attributes.position;for(let be=0;be<Z.count;be++)Z.setXY(be,(J.getX(be)+J.getZ(be)*.6+d*2.7)/18,Math.min(.935,J.getY(be)/q));te.push(U)};for(let d=-77;d<80;d+=7.6){let y=d+.6;y>re[0]-.9&&y<re[1]+.9||fe(y-.32,y+.32,4.6,C-.22)}for(let d of re)fe(d-.32,d+.32,4.95,C-.26);let me=new xt({map:ae,normalMap:de,normalScale:new Ee(1,1),roughness:.92});me.onBeforeCompile=d=>{d.uniforms.gra={value:s},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(d,t)};let ne=new qe(wt(te),me);u.add(ne),h(-80,80,4.6,4.74,C-.12,C+.5,"#6e6658");for(let d=0;d<18;d++){let y=re[0]+.32+d*(re[1]-re[0]-.64)/18,A=y+(re[1]-re[0]-.64)/18;h(y+.012,A-.012,.08,3.5,C+(d%2?.1:.13),C+.2,"#2c5a63")}for(let d of[.35,1.8,3.3])h(re[0]+.32,re[1]-.32,d-.07,d+.07,C+.03,C+.14,"#264d55");h((re[0]+re[1])/2-.04,(re[0]+re[1])/2+.04,.08,3.5,C,C+.14,"#1e3d44"),S([(re[0]+re[1])/2-.5,1.3,C-.02],[(re[0]+re[1])/2+.5,1.3,C-.02],.03,"#1b1d1f"),P(2.5,.8,(d,y,A)=>{d.fillStyle="#8a2a1e",d.fillRect(0,0,y,A),E(d,"QUAI 3",y/2,A*.53,120,"#f0e8d6")},(re[0]+re[1])/2,4.08,C-.03);for(let d of[-16.5,-1.2,6.4,14,21.6]){S([d,3.75,C],[d,3.95,C-.55],.025,"#24282a");let y=new et(.06,.24,.2,14);y.translate(d,3.86,C-.6),p.push(x(y,"#24404a")),w(d,3.76,C-.6)}S([10.9,0,C-.09],[10.9,4.5,C-.09],.06,"#5d4a3a",8),S([-19,0,C-.09],[-19,4.5,C-.09],.06,"#5d4a3a",8);let ie=(d,y,A)=>{for(let K=0;K<A;K++){let U=K*.15,Z=(T()-.5)*.08;for(let J=0;J<6;J++)h(d+Z+J*.205,d+Z+J*.205+.15,U+.12,U+.145,y,y+.8,"#8a6a45");for(let J of[0,.36,.7])h(d+Z,d+Z+1.18,U+.02,U+.12,y+J,y+J+.09,"#6f5435")}};ie(2.2,32.55,7),ie(3.6,32.5,4)}let he=n.clone();he.onBeforeCompile=n.onBeforeCompile;let G=new qe(wt(p.length?p:[x(new bt(.01,.01,.01),"#000")]),he);if(G.castShadow=G.receiveShadow=!0,u.add(G),f.length){let z=new xt({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});z.onBeforeCompile=ae=>e(ae,t),u.add(new qe(wt(f),z))}if(m.length){let z=m.map(([ae,de,F])=>{let q=new kn(i==="a"?.16:.1,1);return q.scale(1,.45,1),q.translate(ae,de,F),x((q.index,q),"#ffffff")});u.add(new qe(wt(z),new Qt({color:new Xe(6,3.6,1.5)})))}return u.children.forEach(z=>{z.material.isMeshStandardMaterial&&z!==Y&&(z.receiveShadow=!0)}),Y.renderOrder=2,u}var lt=33.6,Ln=[-11.2,-3.6];async function Sf({leger:i,cube:e,usure:t,grain:n}){let r=new Et,s=[],o=[],c=new Xe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(D,L,N=0)=>{let ee=D.attributes.position.count,Y=new Float32Array(ee*4);c.set(L);for(let he=0;he<ee;he++)Y.set([c.r,c.g,c.b,N],he*4);return D.setAttribute("peint",new $e(Y,4)),D.deleteAttribute("uv"),D.index?D.toNonIndexed():D},p=(D,L,N,ee,Y,he,G,z=0)=>{let ae=new bt(L-D,ee-N,he-Y);ae.translate((D+L)/2,(N+ee)/2,(Y+he)/2),s.push(u(ae,G,z))},f=new Ut,g=new j(0,1,0),v=(D,L,N,ee,Y=6,he=0)=>{let G=new j(...D),z=new j(...L).sub(G),ae=z.length(),de=new et(N,N,ae,Y,1);de.applyQuaternion(f.setFromUnitVectors(g,z.normalize())),de.translate((D[0]+L[0])/2,(D[1]+L[1])/2,(D[2]+L[2])/2),s.push(u(de,ee,he))},T=D=>new Promise((L,N)=>new kt().load("quai/"+D+".webp?v=1",ee=>{ee.colorSpace=Dt,ee.wrapS=Ht,ee.anisotropy=4,L(ee)},0,N)),[x,h]=await Promise.all([T("mur"),T("mur_r")]),b=(D,L,N,ee,Y,he,G,z=0,ae=.018)=>{let de=L-D,F=ee-N,q=he-Y,re=[],te=[],fe=[],me=(A,K,U,Z,J,be,k)=>{let Pe=re.length/3;for(let[xe,ge]of[[0,0],[1,0],[1,1],[0,1]])re.push(A[0]+K[0]*Z*xe+U[0]*J*ge,A[1]+K[1]*Z*xe+U[1]*J*ge,A[2]+K[2]*Z*xe+U[2]*J*ge),te.push(be+Z*xe/18,k+J*ge/4.6);fe.push(Pe,Pe+1,Pe+2,Pe,Pe+2,Pe+3)},ne=z*.42/4.6+5e-4,ie=ae;me([L-ie,N,Y],[-1,0,0],[0,1,0],de-2*ie,F-ie,G,ne),me([D+ie,N,he],[1,0,0],[0,1,0],de-2*ie,F-ie,G+.21,ne),me([D,N,Y+ie],[0,0,1],[0,1,0],q-2*ie,F-ie,G+.37,ne),me([L,N,he-ie],[0,0,-1],[0,1,0],q-2*ie,F-ie,G+.55,ne),me([L-ie,ee,Y+ie],[-1,0,0],[0,0,1],de-2*ie,q-2*ie,G+.1,ne+.006);let d=(A,K,U,Z)=>{let J=re.length/3;for(let be of[A,K,U,Z])re.push(...be),te.push(G+(be[0]+be[2])/18,ne+Math.min(.08,(be[1]-N)/4.6));fe.push(J,J+1,J+2,J,J+2,J+3)};d([L-ie,ee-ie,Y],[D+ie,ee-ie,Y],[D+ie,ee,Y+ie],[L-ie,ee,Y+ie]),d([D+ie,N,Y],[D,N,Y+ie],[D,ee-ie,Y+ie],[D+ie,ee-ie,Y]),d([L,N,Y+ie],[L-ie,N,Y],[L-ie,ee-ie,Y],[L,ee-ie,Y+ie]),d([D,ee-ie,he-ie],[D,ee-ie,Y+ie],[D+ie,ee,Y+ie],[D+ie,ee,he-ie]),d([L,ee-ie,Y+ie],[L,ee-ie,he-ie],[L-ie,ee,he-ie],[L-ie,ee,Y+ie]);let y=new at;y.setAttribute("position",new $e(new Float32Array(re),3)),y.setAttribute("uv",new $e(new Float32Array(te),2)),y.setIndex(fe),y.computeVertexNormals(),o.push(y)},R=new xt({map:x,normalMap:h,normalScale:new Ee(1.2,1.2),side:Yt,roughness:.94});R.onBeforeCompile=D=>{D.uniforms.gra={value:n},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(D,e)};let S=[[Ln[0]-.62,Ln[0]],[Ln[1],Ln[1]+.62]];S.forEach(([D,L],N)=>{p(D+.02,L-.02,.3,3.2,lt-.292,lt+.292,"#2e2a24"),b(D-.06,L+.06,0,.34,lt-.38,lt+.38,.11+N*.3,0,.03);{let ee=N?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],Y=.34;ee.forEach((he,G)=>{let z=()=>l()*.018;b(D+z(),L-z(),Y,Y+he-.004-l()*.006,lt-.31+z(),lt+.31-z(),.07+G*.173+N*.41,G%3,.012+l()*.022),Y+=he})}b(D-.09,L+.09,3.14,3.27,lt-.41,lt+.41,.5+N*.2,1,.03),b(D+.03,L-.03,3.27,3.36,lt-.28,lt+.28,.8+N*.1,2,.04)});let P=[[-46,S[0][0]],[S[1][1],46]];for(let[D,L]of P){p(D,L,.02,.45,lt-.13,lt+.13,"#2e2a24");let N=Math.round((L-D)/1.5);for(let Y=0;Y<N;Y++){let he=D+(L-D)*Y/N;b(he+.003,he+(L-D)/N-.003,0,.36,lt-.15+(l()-.5)*.008,lt+.15,l()*4,l()*3|0,.014)}let ee=Math.round((L-D)/1.1);for(let Y=0;Y<ee;Y++){let he=D+(L-D)*Y/ee;b(he+.003,he+(L-D)/ee-.003,.36,.47,lt-.2+(l()-.5)*.008,lt+.2,l()*4,l()*3|0,.022)}}let E=new qe(wt(o),R);r.add(E);let m="#59626a",w="#043650",O="#14181a",C=(D,L)=>{let N=new yt(L-D,2.42,Math.ceil((L-D)/.65),4),ee=N.attributes.position,Y=N.attributes.uv,he=L-D;for(let G=0;G<ee.count;G++){let z=ee.getX(G)+(D+L)/2,ae=ee.getY(G)+1.7,de=z*1.31%1,F=Math.sin(Math.PI*(ae-.49)/2.42)*(.035+.03*Math.sin(z*.83)+.02*Math.sin(z*2.1));Y.setXY(G,z,ae+.012*Math.sin(z*1.3)),ee.setXYZ(G,z,ae,lt+F)}return N.computeVertexNormals(),N},W=[];for(let[D,L]of P){let N=Math.round((L-D)/2.6),ee=(L-D-.1)/N;for(let Y=0;Y<=N;Y++){let he=D+.05+ee*Y,G=(l()-.5)*.02;v([he,.44,lt-.02],[he+G,2.93,lt-.02],.032,m,10),v([he+G,2.92,lt-.02],[he+G,3.28,lt-.3],.02,m,8);let z=new zt(.034,10,6);z.translate(he+G,2.935,lt-.02),s.push(u(z,m)),p(he-.07,he+.07,.47,.485,lt-.1,lt+.08,m);for(let ae of[.62,1.15,1.7,2.25,2.8])p(he-.037,he+.037,ae-.012,ae+.012,lt-.057,lt+.02,"#747d84");Y%4===2&&v([he,2.5,lt],[he+1.05,.5,lt+.02],.02,m,8)}for(let Y of[.56,1.7,2.86])v([D,Y,lt+.012],[L,Y,lt+.012],.0065,"#7c858b",5);for(let Y of[.18,.58,.98]){let he=2.92+.36*Y,G=lt-.02-.28*Y;for(let z=0;z<N;z++){let ae=D+.05+ee*z;for(let de=0;de<4;de++){let F=q=>-.2*q*(1-q);v([ae+ee*de/4,he+F(de/4),G],[ae+ee*(de+1)/4,he+F((de+1)/4),G],.0045,"#6a7076",4)}if(Math.abs(ae)<24)for(let de=0;de<12;de++){let F=(de+.5)/12,q=ae+ee*F,re=he-.05*4*F*(1-F);v([q-.018,re-.022,G],[q+.018,re+.022,G],.0028,"#6a7076",3),v([q+.016,re-.018,G-.014],[q-.016,re+.018,G+.014],.0028,"#6a7076",3)}}}W.push(C(D+.02,L-.02))}let se=new xt({color:"#656e75",roughness:.5,transparent:!0,side:Yt,depthWrite:!1});se.onBeforeCompile=D=>{D.uniforms.usu={value:t},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(D,e)};let $=new qe(wt(W),se);$.renderOrder=20,r.add($);{let D=Ln[0]+.06,L=Ln[1]-.06,N=lt-.02,ee=.16,Y=2.72;p(D-7,L,0,.022,N-.03,N+.03,"#3a3330"),p(D,L,ee,ee+.14,N-.05,N+.05,w,1),p(D,L,Y-.08,Y,N-.04,N+.04,w,1),p(D,L,1.18,1.24,N-.03,N+.03,w,1);for(let G of[D,D+(L-D)/3,D+(L-D)*2/3,L-.08])p(G,G+.08,ee+.14,Y-.08,N-.04,N+.04,w,1);let he=Math.round((L-D)/.125);for(let G=1;G<he;G++){let z=D+.04+(L-D-.08)*G/he;p(z-.011,z+.011,ee+.14,Y+.17,N-.011,N+.011,w,1);let ae=new et(.001,.0165,.08,4);ae.rotateY(Math.PI/4),ae.translate(z,Y+.21,N),s.push(u(ae,w,1))}for(let G=0;G<3;G++){let z=D+(L-D)*G/3+.08,ae=D+(L-D)*(G+1)/3;v([z,ee+.14,N+.035],[ae,1.18,N+.035],.014,w,6,1)}for(let G of[D+.9,L-.9]){let z=new et(.085,.085,.05,20);z.rotateX(Math.PI/2),z.translate(G,.105,N),s.push(u(z,O)),p(G-.13,G+.13,.13,.2,N-.045,N+.045,w,1)}p(L-.3,L-.06,1.02,1.4,N-.07,N+.07,"#20282c",1),v([L-.2,1.28,N-.07],[L-.2,1.28,N-.13],.011,"#8a8f92",8),v([L-.2,1.28,N-.125],[L-.33,1.28,N-.125],.011,"#8a8f92",8);for(let G of[2.45])p(Ln[1]-.02,Ln[1]+0,G-.2,G+.2,N-.1,N+.1,m);for(let[G,z]of S){let ae=(G+z)/2;v([ae,2.62,lt-.31],[ae,2.62,lt-.47],.016,O,8),p(ae-.03,ae+.03,2.54,2.7,lt-.325,lt-.305,O);let de=new et(.03,.15,.11,18);de.translate(ae,2.66,lt-.5),s.push(u(de,O))}}let oe=new xt({roughness:.5});oe.onBeforeCompile=D=>{D.uniforms.usu={value:t},D.uniforms.gra={value:n},D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(D,e)};let H=new qe(wt(s),oe);r.add(H);try{await document.fonts.load("700 40px Oswald")}catch{}let V=(D,L,N,ee,Y,he)=>{let G=document.createElement("canvas");G.width=640,G.height=Math.round(640*L/D);let z=G.getContext("2d"),ae=G.width,de=G.height;he(z,ae,de);let F=3,q=()=>(F=F*16807%2147483647)/2147483647;for(let me=0;me<46;me++){let ne=q()*ae,ie=20+q()*de*.5,d=z.createLinearGradient(0,0,0,ie);d.addColorStop(0,`rgba(60,38,22,${.05+.14*q()})`),d.addColorStop(1,"rgba(60,38,22,0)"),z.save(),z.translate(ne,q()<.6?0:q()*de*.6),z.fillStyle=d,z.fillRect(0,0,1+q()*5,ie),z.restore()}for(let[me,ne]of[[22,22],[ae-22,22],[22,de-22],[ae-22,de-22]]){let ie=z.createRadialGradient(me,ne+4,3,me,ne+6,26);ie.addColorStop(0,"rgba(74,30,12,.95)"),ie.addColorStop(1,"rgba(74,30,12,0)"),z.fillStyle=ie,z.fillRect(me-28,ne-22,56,60),z.fillStyle="#4a4f52",z.beginPath(),z.arc(me,ne,8,0,7),z.fill()}for(let me=0;me<9;me++){let ne=q()<.5?q()*14:ae-q()*14,ie=q()*de;z.fillStyle="#3b2115",z.beginPath(),z.ellipse(ne,ie,3+q()*9,2+q()*7,q()*3,0,7),z.fill()}let re=new Cn(G);re.colorSpace=Tt,re.anisotropy=8;let te=new xt({map:re,color:"#8c8c8c",roughness:.8});te.onBeforeCompile=me=>i(me,e);let fe=new qe(new yt(D,L),te);fe.rotation.y=Math.PI,fe.position.set(N,ee,Y),fe.receiveShadow=!0,r.add(fe)},X=(D,L,N,ee,Y,he,G=2)=>{D.fillStyle=he,D.font=`700 ${Y}px Oswald`,D.letterSpacing=G+"px",D.textAlign="center",D.textBaseline="middle",D.fillText(L,N+G/2,ee)};V(1.35,.9,(Ln[0]+Ln[1])/2,1.82,lt-.075,(D,L,N)=>{D.fillStyle="#d9d3c2",D.fillRect(0,0,L,N),D.fillStyle="#7c2018",D.fillRect(0,0,L,N*.4),D.strokeStyle="#22282c",D.lineWidth=7,D.strokeRect(9,9,L-18,N-18),X(D,"QUAI 3",L/2,N*.22,128,"#ece5d3",6),X(D,"ACC\xC8S R\xC9SERV\xC9",L/2,N*.56,70,"#22282c",3),X(D,"AUX DOCKERS",L/2,N*.79,70,"#22282c",3)}),V(.46,.46,S[1][0]+.31,1.72,lt-.322,(D,L,N)=>{D.fillStyle="#b7862a",D.fillRect(0,0,L,N),D.strokeStyle="#1c1e1f",D.lineWidth=18,D.strokeRect(20,20,L-40,N-40),X(D,"DANGER",L/2,N*.27,128,"#1c1e1f",4),X(D,"ENGINS EN",L/2,N*.55,92,"#1c1e1f",3),X(D,"MAN\u0152UVRE",L/2,N*.76,92,"#1c1e1f",3)});{let D=S.map(([L,N])=>{let ee=new zt(.052,12,8);return ee.translate((L+N)/2,2.575,lt-.5),ee});r.add(new qe(wt(D),new Qt({color:new Xe(7,4.2,1.8)})))}{let D=new yt(92,.9);D.rotateX(-Math.PI/2),D.translate(0,.012,lt-.42);let L=new Qt({color:"#0c0906",transparent:!0,depthWrite:!1});L.onBeforeCompile=ee=>{ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(lt-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Ln[0].toFixed(2)},wP.x)*step(wP.x,${Ln[1].toFixed(2)}));`)};let N=new qe(D,L);N.renderOrder=12,r.add(N)}return E.castShadow=E.receiveShadow=H.castShadow=H.receiveShadow=$.receiveShadow=!0,r}var rc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],sc=33.75,cx=38.9,ti=39.2,Xr=55.4,oc=6.9,bf=i=>i>0?38.35:56.15,wf=1.75;async function Af({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new Et,o=[],c=[],a=new Xe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,p=(H,V,X=0)=>{let D=H.attributes.position.count,L=new Float32Array(D*4);a.set(V);for(let N=0;N<D;N++)L.set([a.r,a.g,a.b,X],N*4);return H.setAttribute("peint",new $e(L,4)),H.deleteAttribute("uv"),H.index?H.toNonIndexed():H},f=(H,V,X,D,L,N,ee,Y=0,he=o)=>{let G=new bt(V-H,D-X,N-L);G.translate((H+V)/2,(X+D)/2,(L+N)/2),he.push(p(G,ee,Y))},g=new Ut,v=new j(0,1,0),T=(H,V,X,D,L=8,N=0,ee=X)=>{let Y=new j(...H),he=new j(...V).sub(Y),G=he.length(),z=new et(ee,X,G,L,1);z.applyQuaternion(g.setFromUnitVectors(v,he.normalize())),z.translate((H[0]+V[0])/2,(H[1]+V[1])/2,(H[2]+V[2])/2),o.push(p(z,D,N))},x=await new Promise((H,V)=>new kt().load("quai/route.webp?v=1",X=>{X.colorSpace=Dt,X.wrapS=X.wrapT=Ht,X.anisotropy=4,H(X)},0,V)),h=new yt(900,110);h.rotateX(-Math.PI/2),h.translate(0,0,sc+55);let b=new xt({map:r,roughness:.9});b.onBeforeCompile=H=>{H.uniforms.rou={value:x},H.uniforms.lam={value:rc.map(([V,X])=>new Ee(V,bf(X)+X*wf))},H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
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
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${rc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(oc*oc).toFixed(1)}/(r2+${(oc*oc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(H,e),t(H,6e4)};let R=new qe(h,b);s.add(R);let S="#4f4a42",P=(H,V)=>{for(let X=-90;X<90;X+=1){let D=H<45&&X>-12&&X<-3,L=D?.035:.15;if(Math.abs(X)>46&&X%2)continue;let N=Math.abs(X)>46?2:1;f(X+.004,X+N-.004,-.02,L+(u()-.5)*.008,H+(u()-.5)*.012,V,a.set(S).multiplyScalar(.8+.4*u()).getStyle())}};P(cx,ti),P(Xr,Xr+.3);let E=(H,V,X)=>{let D=new et(X,X,.012,28);D.translate(H,.004,V),o.push(p(D,"#1b1c1d"));let L=new et(X*.82,X*.82,.004,28);L.translate(H,.012,V),o.push(p(L,"#2c2e2f"));for(let N=-3;N<4;N++)f(H-X*.72,H+X*.72,.012,.018,V+N*X*.2-.012,V+N*X*.2+.012,"#1a1b1c")};E(-1.4,43.2,.36),E(12.2,50.8,.36),E(-17,45,.36);for(let H of[-2.2,15.5,-20.5]){f(H,H+.75,0,.01,ti+.02,ti+.4,"#151617");for(let V=0;V<9;V++)f(H+.04+V*.08,H+.065+V*.08,.008,.02,ti+.05,ti+.37,"#2e3031")}let m="#1d3a36",w=[],O=[];rc.forEach(([H,V])=>{let X=bf(V),D=0;T([H,D,X],[H,D+.14,X],.17,m,14,1,.15),T([H,.14,X],[H,1.1,X],.105,m,14,1,.098),T([H,1.1,X],[H,1.16,X],.115,m,14,1,.1),T([H,1.16,X],[H,6.2,X],.078,m,12,1,.05);for(let z of[2.9,6.1])T([H,z,X],[H,z+.05,X],.082,m,12,1);f(H-.055,H+.055,.42,.78,X-.108*V-.012,X-.108*V+.012,"#16302c",1);let L=new Pn([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([z,ae])=>new j(H,ae,X+V*z))),N=new di(L,18,.036,8);o.push(p(N,m,1)),T([H,6.45,X+V*.03],[H,7.24,X+V*.62],.014,m,6,1);let ee=X+V*wf,Y=new et(.07,.23,.2,18);Y.scale(.9,1,1.35),Y.translate(H,7.24,ee),o.push(p(Y,m,1));let he=new et(.24,.24,.03,18);he.scale(.9,1,1.35),he.translate(H,7.13,ee),o.push(p(he,"#12211f",1));let G=new zt(.17,16,8);G.scale(.9,.42,1.35),G.translate(H,7.11,ee),O.push(G),w.push([H,7.08,ee])});{let L="#625c4d",N="#0a3a52";f(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),f(-1.9,.9,.13,1.02,35,37.3,L,1),f(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),f(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,N,1);for(let Y of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let he of[35,37.3-.07])f(Y,Y+.07,1.06,2.3,he,he+.07,L,1);for(let Y of[-1.9,.9-.07])f(Y,Y+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,L,1);f(-1.9,.9,2.22,2.42,35,37.3,L,1),f(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,N,1),f(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let Y=0;Y<14;Y++)f(-1.9-.25+Y*.245,-1.9-.2+Y*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");T([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),f(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),f(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),f(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),f(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),f(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),f(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),f(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[Y,he,G,z]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])f(Y,he,1.06,2.22,G,z,"#ffffff",0,c);for(let Y of[-1.9+.03,.9-.036])f(Y,Y+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let ee=new zt(.07,10,6);ee.scale(1.6,.5,1),ee.translate((-1.9+.9)/2,2.18,(35+37.3)/2),O.push(ee)}{f(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),f(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),f(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),f(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),f(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),f(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let D=0;D<16;D++)f(-2.75-.1-(D+1)*.5,-2.75-.1-D*.5,.87,.97,37.9-.2,37.9-.16,D%2?"#a39f92":"#7d160d",1);let X=-2.75-8.2;T([X,0,37.9-.18],[X,.84,37.9-.18],.03,"#2b2e30");for(let D of[1,-1])T([X,.84,37.9-.18],[X,1,37.9-.18+D*.07],.014,"#2b2e30")}for(let H=-26;H<27;H+=1.9){if(H>-13&&H<-2.2||Math.abs(H-2.5)<.8||Math.abs(H+13.5)<.8||Math.abs(H-18.5)<.8)continue;T([H,0,38.62],[H,.86,38.62],.04,"#14191b",10,1),T([H,.86,38.62],[H,.9,38.62],.052,"#14191b",10,1);let V=new zt(.05,10,6);V.translate(H,.92,38.62),o.push(p(V,"#14191b",1)),T([H,.7,38.62],[H,.745,38.62],.042,"#8f8b80",10)}let C=new xt({roughness:.5});C.onBeforeCompile=H=>{H.uniforms.usu={value:n},H.uniforms.gra={value:r},H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(H,e),t(H,6e4)};let W=new qe(wt(o),C);s.add(W);let se=new xt({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});se.onBeforeCompile=H=>i(H,e);let $=new qe(wt(c),se);$.renderOrder=15,s.add($);let oe=H=>wt(H.map(V=>(V=V.index?V.toNonIndexed():V,V.deleteAttribute("uv"),V)));s.add(new qe(oe(O),new Qt({color:new Xe(7,4.1,1.7)})));{let H=w.map(([D,L,N])=>{let ee=new yt(2.6,2.6);return ee.rotateY(Math.PI),ee.translate(D,L,N-.25),ee}),V=new Qt({color:new Xe(1,.5,.18),transparent:!0,depthWrite:!1,blending:Ji,toneMapped:!1});V.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let X=new qe(wt(H),V);X.renderOrder=16,s.add(X)}return R.receiveShadow=W.receiveShadow=W.castShadow=!0,s}var qr=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Tf({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new Et,c=(S,P)=>new Promise((E,m)=>new kt().load("quai/"+S+".webp?v=2",w=>{w.colorSpace=Tt,P&&(w.wrapS=w.wrapT=$t),w.anisotropy=P?2:1,E(w)},0,m)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new cn({map:l});u.onBeforeCompile=S=>{i(S,t),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(S,6e4)};let p=new cn({map:a,alphaTest:.36,side:2});p.alphaToCoverage=!0,p.onBeforeCompile=S=>{i(S,t),S.uniforms.tps=s,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(S,6e4)};let f=29,g=()=>(f=f*16807%2147483647)/2147483647,v=()=>g()*2-1,T=(S,P,E,m,w=1,O=.7)=>{let C=new Pn(S.map(ee=>new j(...ee))),W=Math.max(4,S.length*3),se=P>.12?11:6,$=[],oe=[],H=[],V=[],X=[],D=C.computeFrenetFrames(W,!1),L=C.getLength();for(let ee=0;ee<=W;ee++){let Y=ee/W,he=C.getPointAt(Y),G=(P+(E-P)*Math.pow(Y,.8))*(1+(P>.2?.75*Math.exp(-Y*16):0));for(let z=0;z<=se;z++){let ae=z/se*6.2832,de=D.normals[ee].clone().multiplyScalar(Math.cos(ae)).addScaledVector(D.binormals[ee],Math.sin(ae)),F=P>.15?1+.05*Math.sin(ae*3+Y*9)+.04*Math.sin(ae*5-Y*13):1;$.push(he.x+de.x*G*F,he.y+de.y*G*F,he.z+de.z*G*F),H.push(de.x,de.y,de.z),oe.push(z/se*Math.max(1,Math.round(P*6)),Y*L*.42),V.push(w+(O-w)*Y)}}for(let ee=0;ee<W;ee++)for(let Y=0;Y<se;Y++){let he=ee*(se+1)+Y,G=he+se+1;X.push(he,he+1,G,G,he+1,G+1)}let N=new at;N.setAttribute("position",new $e(new Float32Array($),3)),N.setAttribute("normal",new $e(new Float32Array(H),3)),N.setAttribute("uv",new $e(new Float32Array(oe),2)),N.setAttribute("om",new $e(new Float32Array(V),1)),N.setIndex(X),m.push(N)},x=S=>{let P=[],E=[],m=[],w=[],O=[],C=[],W=[11.2,10,12.1][S],se=[.9,-1.3,.5][S],$=W*.64,oe=[5.2,4.7,5.7][S],V=[se*1.15*.86,$,se*.18];T([[0,-.1,0],[se*.1,$*.25,.05],[se*.46,$*.55,-.08],[se*.8,$*.82,.1],V],.3,.19,P,.75,.95);let X=[],D=[5,4,6][S];for(let z=0;z<D;z++){let ae=z/D*6.283+g()*.6,de=oe*(.38+.14*g()),F=[V[0]+Math.cos(ae)*de,W*.865+g()*.3,V[2]+Math.sin(ae)*de];T([[V[0]+v()*.03,$-.35,V[2]],[V[0]+Math.cos(ae)*de*.3,$+(F[1]-$)*.42,V[2]+Math.sin(ae)*de*.3],[V[0]+Math.cos(ae)*de*.68,$+(F[1]-$)*.8,V[2]+Math.sin(ae)*de*.68],F],.125,.055,P,.85,.5);for(let q=0;q<4;q++){let re=ae+(q-1.5)*.42+v()*.15,te=oe*(.66+.24*g()),fe=[V[0]+Math.cos(re)*te,W*.895+v()*.16-te/oe*.25,V[2]+Math.sin(re)*te];T([[V[0]+Math.cos(ae)*de*.62,$+(F[1]-$)*.74,V[2]+Math.sin(ae)*de*.62],[(F[0]+fe[0])/2,(F[1]+fe[1])/2-.12,(F[2]+fe[2])/2],fe],.05,.018,P,.55,.35),X.push(fe)}X.push(F)}let L=[];for(let z of X)L.push([z[0],z[1]+.28,z[2],.85+g()*.35]);for(let z=0;z<30;z++){let ae=z*2.39996,de=Math.sqrt((z+.5)/30)*oe*.86;L.push([V[0]+Math.cos(ae)*de+v()*.25,W-.25-de/oe*(de/oe)*.55+g()*.22,V[2]+Math.sin(ae)*de+v()*.25,.8+g()*.42])}let N=new j,ee=new j,Y=new j,he=new j;for(let[z,ae,de,F]of L){let q=Math.round(17*F);for(let re=0;re<q;re++){let te=1-1.62*(re+.5)/q,fe=Math.sqrt(Math.max(0,1-te*te)),me=re*2.39996+z*3;he.set(Math.cos(me)*fe,te,Math.sin(me)*fe);let ne=z+he.x*F*.72,ie=ae+he.y*F*.4,d=de+he.z*F*.72;Y.copy(he),Y.x+=v()*.5,Y.y+=.25+v()*.4,Y.z+=v()*.5,Y.normalize(),N.set(v(),v()*.5,v()).cross(Y).normalize(),ee.copy(Y).cross(N);let y=F*(.46+.2*g()),A=g()*4|0,K=A%2*.5+.004,U=(A>>1)*.5+.004,Z=E.length/3,J=(ne-V[0])/oe,be=(d-V[2])/oe,k=Math.min(1,Math.hypot(J,be)),Pe=Math.min(1,Math.max(.05,.3+.52*he.y+.25*k+(ie-W*.93)*.22));for(let[xe,ge]of[[-1,-1],[1,-1],[1,1],[-1,1]]){E.push(ne+(N.x*xe+ee.x*ge)*y,ie+(N.y*xe+ee.y*ge)*y,d+(N.z*xe+ee.z*ge)*y);let ve=new j(he.x*.8+J*.5+(N.x*xe+ee.x*ge)*.35,he.y*.75+.35+(N.y*xe+ee.y*ge)*.35,he.z*.8+be*.5+(N.z*xe+ee.z*ge)*.35).normalize();m.push(ve.x,ve.y,ve.z),w.push(K+(xe+1)/2*.492,U+(ge+1)/2*.492),O.push(Math.min(1,Math.max(.03,Pe+ge*.04)))}C.push(Z,Z+1,Z+2,Z,Z+2,Z+3)}}let G=new at;return G.setAttribute("position",new $e(new Float32Array(E),3)),G.setAttribute("normal",new $e(new Float32Array(m),3)),G.setAttribute("uv",new $e(new Float32Array(w),2)),G.setAttribute("om",new $e(new Float32Array(O),1)),G.setIndex(C),[wt(P),G]},h=new ut,b=new Ut,R=new j(0,1,0);for(let S=0;S<3;S++){let P=qr.filter(w=>w[2]===S),[E,m]=x(S);for(let[w,O]of[[E,u],[m,p]]){let C=new Gn(w,O,P.length);P.forEach(([W,se,,$,oe],H)=>{h.compose(new j(W,0,se),b.setFromAxisAngle(R,oe),new j($,$,$)),C.setMatrixAt(H,h)}),C.frustumCulled=!1,C.renderOrder=O===p?3:2,o.add(C)}}{let S=[];for(let[O,C]of qr){let W=(se,$,oe,H,V)=>{let X=new bt($-se,V,H-oe);X.translate((se+$)/2,V/2,(oe+H)/2),S.push(X)};for(let se of[-1,1]){W(O-.85,O+.85,C+se*.85-.05,C+se*.85+.05,.03),W(O+se*.85-.05,O+se*.85+.05,C-.85,C+.85,.03);for(let $=0;$<5;$++)W(O+se*(.38+$*.1)-.018,O+se*(.38+$*.1)+.018,C-.8,C+.8,.022)}}let P=new xt({color:"#1c2022",roughness:.7});P.onBeforeCompile=O=>{e(O,t),n(O,6e4)},o.add(new qe(wt(S),P));let E=qr.map(([O,C,,W])=>{let se=new yt(11*W,7);return se.rotateX(-Math.PI/2),se.translate(O+.8,.016,C+1.1),se}),m=new Qt({color:"#0a0805",transparent:!0,depthWrite:!1});m.onBeforeCompile=O=>{O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let w=new qe(wt(E),m);w.renderOrder=11,o.add(w)}return o}var lx=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function ac(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],p=e[a+2],f=i[u*3]-i[l*3],g=i[u*3+1]-i[l*3+1],v=i[u*3+2]-i[l*3+2],T=i[p*3]-i[l*3],x=i[p*3+1]-i[l*3+1],h=i[p*3+2]-i[l*3+2],b=g*h-v*x,R=v*T-f*h,S=f*x-g*T,P=(i[l*3]+i[u*3]+i[p*3])/3,E=(i[l*3+1]+i[u*3+1]+i[p*3+1])/3,m=(i[l*3+2]+i[u*3+2]+i[p*3+2])/3;if(!lx.some(([C,W])=>b*(C-P)+R*(1.7-E)+S*(W-m)>0))continue;let w=Math.max(i[l*3+2],i[u*3+2],i[p*3+2]),O=Math.max(i[l*3+1],i[u*3+1],i[p*3+1]);w>n&&(O-1.7)/w<=.14||r.push([l,u,p,m])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,p],f)=>{for(let g=0;g<p;g++)o[f].push(u[l*p+g])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function cc(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],p=t[l+4]-t[l+1],f=t[l+5]-t[l+2],g=t[l+6]-t[l],v=t[l+7]-t[l+1],T=t[l+8]-t[l+2],x=p*T-f*v,h=f*g-u*T,b=u*v-p*g,R=!1;for(let[S,P]of s)for(let E of[.3,1.72])if(x*(S-t[l])+h*(E-t[l+1])+b*(P-t[l+2])>0){R=!0;break}if(R){let S=(t[l]+t[l+3]+t[l+6])/3,P=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-S,S-19.6),Math.max(0,-P,P-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,p=new l.array.constructor(r.length*u);r.forEach(([f],g)=>p.set(l.array.subarray(f*u,f*u+u),g*u)),o.setAttribute(a,new l.constructor(p,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Ef=66;async function Rf({mat:i,cube:e,brume:t,grain:n}){let r=new Et,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=F=>F[o()*F.length|0],l=new Xe,u=(F,q=$t,re)=>new Promise((te,fe)=>new kt().load(F,me=>{me.colorSpace=re?Tt:Dt,me.wrapS=me.wrapT=q,me.anisotropy=2,te(me)},0,fe)),[p,f]=await Promise.all([u("tex/tuiles.jpg",$t,1),u("quai/mur.webp?v=1",Ht)]),g=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let v=document.createElement("canvas");v.width=1024,v.height=512;{let F=v.getContext("2d");F.fillStyle="#777",F.fillRect(0,0,1024,512),g.forEach(([q,re,te],fe)=>{let me=fe%2*512,ne=(fe>>1)*128;F.fillStyle=re,F.fillRect(me,ne,512,128),F.strokeStyle=te,F.globalAlpha=.5,F.lineWidth=4,F.strokeRect(me+12,ne+12,488,104),F.globalAlpha=1,F.fillStyle=te,F.font="700 74px Oswald",F.letterSpacing="5px",F.textAlign="center",F.textBaseline="middle",F.fillText(q,me+258,ne+69,452);for(let ie=0;ie<26;ie++)F.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,F.fillRect(me+o()*512,ne+o()*60,1+o()*4,30+o()*70)})}let T=new Cn(v);T.colorSpace=Tt,T.anisotropy=4;let x=[],h=[],b=[],R=[],S=[],P=[],E=(F,q,re,te,fe,me,ne,ie,d=0)=>{let y=x.length/3;l.set(ne),[F,q,re,te].forEach((A,K)=>{x.push(...A),h.push(...fe),b.push(...me[K]),R.push(l.r,l.g,l.b),S.push(ie,d)}),P.push(y,y+1,y+2,y,y+2,y+3)},m=(F,q,re=0,te=0)=>[[re,te],[re+F,te],[re+F,te+q],[re,te+q]],w=(F,q,re,te,fe,me,ne,ie,d)=>E([q,re,fe],[F,re,fe],[F,te,fe],[q,te,fe],[0,0,-1],d||m(q-F,te-re,-q,re),me,ne,ie),O=(F,q,re,te,fe,me,ne,ie,d=0,y)=>{w(F,q,re,te,fe,ne,ie,d,y);let A=me-fe,K=te-re;E([F,re,fe],[F,re,me],[F,te,me],[F,te,fe],[-1,0,0],m(A,K),ne,ie,d),E([q,re,me],[q,re,fe],[q,te,fe],[q,te,me],[1,0,0],m(A,K),ne,ie,d),E([q,te,fe],[F,te,fe],[F,te,me],[q,te,me],[0,1,0],m(q-F,A),ne,ie,d),E([F,re,fe],[q,re,fe],[q,re,me],[F,re,me],[0,-1,0],m(q-F,A),ne,ie,d)},C=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],W=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],se="#756b5a",$="#14171a",oe="#4a5054",H=(F,q,re,te,fe,me,ne,ie)=>{let d=1+(o()*997|0),y=o();w(F-re/2,F+re/2,q,q+te,fe-.012,"#ffffff",2,d,m(1,1));let A=.13,K=fe-.055;O(F-re/2-A,F-re/2,q-.02,q+te+A,K,fe,ne,1),O(F+re/2,F+re/2+A,q-.02,q+te+A,K,fe,ne,1),O(F-re/2,F+re/2,q+te,q+te+A,K,fe,ne,1),O(F-re/2-A-.06,F+re/2+A+.06,q-.11,q-.02,fe-.16,fe,ne,1),ie>1&&y>.5&&O(F-.14,F+.14,q+te+.01,q+te+A+.07,fe-.1,fe,ne,1);let U=o(),Z=re/2;if(U<.52)for(let J of[-1,1]){let be=F+J*(re/2+.05),k=F+J*(re/2+.05+Z),Pe=o()<.25?.16:.03;E([Math.max(be,k),q,fe-.07-(k>be?Pe:0)],[Math.min(be,k),q,fe-.07-(k>be?0:Pe)],[Math.min(be,k),q+te,fe-.07-(k>be?0:Pe)],[Math.max(be,k),q+te,fe-.07-(k>be?Pe:0)],[J*.1*(Pe>.1?2:0),0,-1],m(Z,te),me,3,d),E([Math.max(be,k),q,fe-.06],[Math.max(be,k),q,fe-.06],[Math.max(be,k),q+te,fe-.06],[Math.max(be,k),q+te,fe-.06],[1,0,0],m(.04,te),me,3,d)}else if(U<.8)for(let J of[0,1])w(F-re/2+J*Z+.012,F-re/2+(J+1)*Z-.012,q+.01,q+te-.01,fe-.045,me,3,d,m(Z,te));else for(let J of[-1,1]){let be=F+J*re/2,k=Z*.55,Pe=Z*.84,xe=[[be,fe-.03],[be-J*k*.35,fe-.03-Pe]],ge=xe[0][0]>xe[1][0]?xe:[xe[1],xe[0]];E([ge[0][0],q,ge[0][1]],[ge[1][0],q,ge[1][1]],[ge[1][0],q+te,ge[1][1]],[ge[0][0],q+te,ge[0][1]],[-J*.9,0,-.43],m(Z,te),me,3,d)}},V=(F,q,re,te,fe)=>{for(let ie of[0,.1,.95])O(F,q,re+ie,re+ie+(ie===.95?.045:.025),te-fe-.025,te-fe,$,4);let ne=Math.round((q-F)/.125);for(let ie=0;ie<=ne;ie++){let d=F+(q-F)*ie/ne;w(d-.009,d+.009,re,re+.95,te-fe-.012,$,4)}for(let ie of[F,q])for(let d of[.1,.95])O(ie-.012,ie+.012,re+d,re+d+.03,te-fe,te,$,4)},X=(F,q,re,te,fe,me)=>{let ie=re-.62;E([q,ie,te-1.25],[F,ie,te-1.25],[F,re,te-.03],[q,re,te-.03],[0,.9,-.45],m(q-F,1.3),fe,10,me),w(F,q,ie-.24,ie,te-1.25,fe,10,me,m(q-F,.24,0,1.3));for(let d of[F,q])E([d,ie,te-1.25],[d,re,te],[d,re,te],[d,ie,te-.02],[d===F?-1:1,0,0],m(.1,.1),fe,10,me)},D=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],L=0,N=[],ee=(F,q,re)=>{let te=F+q,fe=Math.max(2,Math.round(q/2.38)),me=q/fe,ne=C[(re*4+2)%9],ie=W[(re*3+1)%7],d=o()<.35?"#8a7f6c":se,y=Ef+(o()<.3?.12:0),A=[4.05,3.45,3.15,2.75],K=o()<.28?2:o()<.75?3:4,U=1+(o()*97|0),Z=A[0],J=A.slice(1,1+Math.min(3,K)).reduce((ge,ve)=>ge+ve,A[0])+(K>3?2.5:0)+.35;if(w(F,te,0,J,y,ne,0,U),E([F,0,y],[F,0,y+12],[F,J,y+12],[F,J,y],[-1,0,0],m(12,J),ne,0,U),E([te,0,y+12],[te,0,y],[te,J,y],[te,J,y+12],[1,0,0],m(12,J),ne,0,U),N.push([F,te,J]),O(F,te,0,.55,y-.05,y,"#4c463b",1),O(F,te,A[0]-.16,A[0],y-.1,y,d,1),o()<.45)for(let ge of[F+.02,te-.34])for(let ve=0;ve<(J-.7)/.42;ve++)O(ge+(ve%2?.06:0),ge+.32-(ve%2?0:.06),.56+ve*.42,.94+ve*.42,y-.035,y,d,1);for(let ge=1;ge<=K;ge++){let ve=ge>3?2.5:A[ge],Ke=ge===1?2.28:ge===2?1.95:ge===3?1.55:1.05,Le=ge>3?.82:1.04,ze=Z+(ge===1?.42:ge===2?.72:ge===3?.66:.78),M=ge===1&&fe>=3&&o()<.42;for(let _=0;_<fe;_++){let B=F+me*(_+.5);if(H(B,ze,Le,Ke,y,ie,d,ge),(ge===1&&!M&&o()<.6||ge===2&&o()<.35)&&V(B-.62,B+.62,ze-.02,y,.2),ge>1&&o()<.1){let ce=a(["#8d8b84","#9a968c"]);O(B+.72,B+1.42,ze-.15,ze+.32,y-.32,y,ce,4)}if(ge>1&&ge<4&&o()<.11){let ce=ze-.28;O(B-.95,B+.95,ce,ce+.012,y-.52,y-.505,"#55595c",4);for(let le=-.85;le<.7;){let Te=.28+o()*.4,Ae=.4+o()*.5;w(B+le,B+le+Te,ce-Ae,ce,y-.51,a(D),11,o()*50,m(Te,Ae)),le+=Te+.05+o()*.12}}}if(M){O(F+me*.28,te-me*.28,ze-.2,ze-.06,y-.78,y,d,1);for(let _=0;_<fe;_++){let B=F+me*(_+.5);for(let ce of[-.42,.42])O(B+ce-.07,B+ce+.07,ze-.52,ze-.2,y-.52,y,d,1)}if(V(F+me*.3,te-me*.3,ze-.06,y,.74),o()<.8)for(let _=F+me*.5;_<te-me*.5;_+=.5+o()*1.4)O(_,_+.34,ze-.06,ze+.16,y-.66,y-.44,"#6a3722",1),O(_-.05,_+.39,ze+.16,ze+.42+o()*.22,y-.7,y-.4,"#2b3a1d",12)}Z+=ve,ge<K&&o()<.6&&O(F,te,Z-.06,Z+.05,y-.06,y,d,1)}O(F,te,J-.38,J-.2,y-.2,y,"#8a5a42",6),O(F,te,J-.2,J,y-.4,y,"#8a5a42",6);let be=2.5,k=y-.55;E([te+.04,J+.02,k],[F-.04,J+.02,k],[F-.04,J+be,y+6],[te+.04,J+be,y+6],[0,.93,-.36],m(q,6.9),"#ffffff",5,U),w(F-.04,te+.04,J-.02,J+.09,k,"#7a4330",6);for(let ge of[F,te])E(ge===F?[ge,J,y]:[ge,J,y+12],ge===F?[ge,J,y+12]:[ge,J,y],[ge,J+be,y+6],[ge,J+be,y+6],[ge===F?-1:1,0,0],m(3,1),ne,0,U);if(O(F,te,J+.03,J+.12,k-.1,k-.01,oe,4),O(F+.1,F+.2,.5,J-.1,y-.17,y-.07,oe,4),o()<.85){let ge=F+q*(.2+.6*o()),ve=J+be*.62,Ke=1.3+o()*.7;O(ge,ge+.95,ve,ve+Ke,y+4,y+4.6,"#7b5a48",0,U),O(ge-.06,ge+1.01,ve+Ke,ve+Ke+.1,y+3.94,y+4.66,se,1);for(let Le=0;Le<3;Le++)O(ge+.1+Le*.28,ge+.28+Le*.28,ve+Ke+.1,ve+Ke+.42,y+4.2,y+4.38,"#8a4a33",1)}if(o()<.7){let ge=F+q*(.15+.7*o()),ve=J+be*.75,Ke=2.1+o();w(ge-.02,ge+.02,ve,ve+Ke,y+5,$,4),w(ge-.62,ge+.62,ve+Ke-.1,ve+Ke-.07,y+5,$,4);for(let Le=0;Le<6;Le++)w(ge-.56+Le*.22,ge-.545+Le*.22,ve+Ke-.3+Le*.012,ve+Ke+.12-Le*.012,y+5,$,4)}let Pe=o()<.55&&L<g.length,xe=A[0]-.16;if(Pe){let ge=L++,ve=g[ge][1],Ke=o()<.5?0:1,Le=F+.28,ze=te-.28;O(Le,ze,.12,xe-.1,y-.14,y,ve,13,U);let M=Ke?Le+.16:ze-1.16;w(M,M+1,.16,2.72,y-.155,"#ffffff",9,U,m(1,1));let _=Ke?M+1.14:Le+.16,B=Ke?ze-.16:M-.14,ce=Math.max(1,Math.round((B-_)/1.9));for(let Ae=0;Ae<ce;Ae++){let pe=_+(B-_)*Ae/ce+.04,ye=_+(B-_)*(Ae+1)/ce-.04;w(pe,ye,.72,2.72,y-.155,"#ffffff",7,U+Ae,m(ye-pe,2))}let le=Math.min(4.2,ze-Le-.5),Te=(Le+ze)/2;w(Te-le/2,Te+le/2,2.86,2.86+le*.18,y-.16,"#ffffff",8,0,(()=>{let Ae=ge%2*.5,pe=1-((ge>>1)+1)*.25;return[[Ae,pe],[Ae+.5,pe],[Ae+.5,pe+.25],[Ae,pe+.25]]})()),o()<.72&&X(_-.1,B+.1,2.86,y-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),U)}else for(let ge=0;ge<fe;ge++){let ve=F+me*(ge+.5),Ke=o();if(ge===0||Ke<.18)O(ve-.66,ve+.66,.1,2.95,y-.06,y,d,1),w(ve-.52,ve+.52,.12,2.25,y-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,U),w(ve-.52,ve+.52,2.3,2.82,y-.07,"#ffffff",2,1+(o()*997|0),m(1,.5));else if(Ke<.72){let Le=Math.min(1,me/2-.14);O(ve-Le-.1,ve+Le+.1,.1,3.1,y-.05,y,d,1),w(ve-Le,ve+Le,.1,2.98,y-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),m(Le*2,2.9))}else{H(ve,1.25,.95,1.5,y,ie,d,1);for(let Le=0;Le<7;Le++)w(ve-.42+Le*.14-.01,ve-.42+Le*.14+.01,1.27,2.73,y-.09,$,4)}}};{let F=-63,q=0;for(;F<63;){let re=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;ee(F,re,q++),F+=re+.02}}let Y=0,he=(F,q,re,te,fe,me)=>{let ne=l.set(C[(Y++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),ie=1+(o()*97|0),d=F+re,y=me+fe;w(F,d,me,y,q,ne,20,ie,m(re,fe)),E([F,me,q],[F,me,q+te],[F,y,q+te],[F,y,q],[-1,0,0],m(te,fe),ne,20,ie+7),E([d,me,q+te],[d,me,q],[d,y,q],[d,y,q+te],[1,0,0],m(te,fe),ne,20,ie+3);let A=1.2+te*.11,K=q+te/2;if(o()<.8){E([d+.2,y-.1,q-.5],[F-.2,y-.1,q-.5],[F-.2,y+A,K],[d+.2,y+A,K],[0,.95,-.31],m(re,te*.55),"#ffffff",5,ie),w(F-.2,d+.2,y-.3,y-.08,q-.45,"#7a4330",6);for(let U of[F,d])E(U===F?[U,y,q]:[U,y,q+te],U===F?[U,y,q+te]:[U,y,q],[U,y+A,K],[U,y+A,K],[U===F?-1:1,0,0],m(1,1),ne,0,ie)}else O(F,d,y,y+.9,q,q+.25,ne,0,ie),o()<.6&&O(F+re*.3,F+re*.55,y,y+2.5,q+3,q+6,ne,0,ie);if(o()<.8){let U=F+re*(.15+.6*o()),Z=1.2+o();O(U,U+1,y+A*.5,y+A+Z*.6,K-.8,K-.2,"#7b5a48",0,ie)}if(o()<.5){let U=F+re*o();w(U-.03,U+.03,y+A*.7,y+A+2,K,$,4),w(U-.6,U+.6,y+A+1.8,y+A+1.86,K,$,4)}};for(let[F,q,re,te,fe]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let me=te;for(;me<fe;){let ne=7+o()*5;he(me,F,Math.min(ne,fe-me)-.03,12,re*(.8+.35*o()),q),me+=ne}}for(let[F,q,re,te]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let fe=-118;for(;fe<118;){let me=(7+o()*8)*te;o()>.05&&he(fe,F+o()*4,me-.05,11,re*(.72+.5*o()),q),fe+=me}}ac(x,P,[[x,3],[h,3],[b,2],[R,3],[S,2]],80);let G=new at;for(let[F,q,re]of[["position",x,3],["normal",h,3],["uv",b,2],["teinte",R,3],["genre",S,2]])G.setAttribute(F,new $e(new Float32Array(q),re));G.setIndex(P);let z=qr.map(([F,q,re,te])=>{let fe=[11.2,10,12.1][re]*te,me=(Ef-q)/.9;return new St(F+me*.4+[.9,-1.3,.5][re]*.9*te,fe*.915-me*.15,[5.2,4.7,5.7][re]*te*.93,F+me*.4)}),ae=new cn({map:p});ae.onBeforeCompile=F=>{Object.assign(F.uniforms,{mur:{value:f},gra:{value:n},ens:{value:T},omb:{value:z}}),F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(F,e),F.fragmentShader=F.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(F,34e3,50)};let de=new qe(G,ae);return de.renderOrder=5,r.add(de),r.userData={tri:P.length/3},r}async function Cf({mat:i,cube:e,brume:t,grain:n}){let r=new Et,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new Xe,l=-62,u=312,p=(V,X)=>Math.sin(V*.041+X*.02)*3.1+Math.sin(V*.093-X*.07+1.3)*1.9+Math.sin(V*.21+X*.16)*.9+Math.sin(V*.47-X*.39)*.45,f=(V,X)=>{let D=(V-l)/74,L=(X-u)/66,N=(V-165)/120,ee=(V+300)/130,Y=(X-330)/80,he=Math.max(0,(X-195)/60);return(84*Math.exp(-(D*D+L*L)*.95)+46*Math.exp(-(N*N+Y*Y))+52*Math.exp(-(ee*ee+Y*Y))+p(V,X)*Math.min(1,he)+12)*Math.min(1,.25+he)},g=[],v=[],T=[],x=[],h=[],b=[],R=(V,X,D,L,N)=>{L&&V.applyMatrix4(L);let ee=g.length/3,Y=V.attributes.position,he=V.attributes.normal,G=V.attributes.uv;a.set(D);for(let z=0;z<Y.count;z++){g.push(Y.getX(z),Y.getY(z),Y.getZ(z)),v.push(he.getX(z),he.getY(z),he.getZ(z));let ae=G?G.getX(z):0,de=G?G.getY(z):0;T.push(...N?N(ae,de,z):[ae,de]),x.push(a.r,a.g,a.b),h.push(X)}if(V.index)for(let z of V.index.array)b.push(ee+z);else for(let z=0;z<Y.count;z++)b.push(ee+z)};{let D=[],L=[];for(let ee=0;ee<=24;ee++)for(let Y=0;Y<=110;Y++){let he=Y/110*2-1,G=l+40+Math.sign(he)*(Math.abs(he)*150+Math.pow(Math.abs(he),3)*330),z=196+Math.pow(ee/24,1.1)*150;D.push(G,f(G,z),z)}for(let ee=0;ee<24;ee++)for(let Y=0;Y<110;Y++){let he=ee*111+Y,G=he+110+1;L.push(he,G,he+1,he+1,G,G+1)}let N=new at;N.setAttribute("position",new $e(new Float32Array(D),3)),N.setIndex(L),N.computeVertexNormals(),R(N,0,"#8d8674")}{let X=[],D=[],L=ee=>{let Y=Math.abs(ee);return 142+56*Math.exp(-Math.pow((ee-210)/150,2))+66*Math.exp(-Math.pow((ee+330)/170,2))-62*Math.exp(-Math.pow((ee+70)/130,2))+15*Math.abs(Math.sin(ee*.021+.4))+9*Math.abs(Math.sin(ee*.057))+3*Math.sin(ee*.16)+1.6*Math.sin(ee*.41)-Y*.02};for(let ee=0;ee<=170;ee++){let Y=-880+1760*ee/170,he=L(Y);for(let G=0;G<=5;G++){let z=G/5;X.push(Y+(z<1?Math.sin(Y*.09+G*2.1)*9:0),he*Math.pow(z,.8)+(z>0&&z<1?Math.sin(Y*.13+G*1.7)*5:0),520+z*85+Math.sin(Y*.07+G)*9+Math.abs(Math.sin(Y*.045+G*.5))*34*(1-z*.6))}}for(let ee=0;ee<170;ee++)for(let Y=0;Y<5;Y++){let he=ee*6+Y;D.push(he,he+1,he+6,he+6,he+1,he+7)}let N=new at;N.setAttribute("position",new $e(new Float32Array(X),3)),N.setIndex(D),N.computeVertexNormals(),R(N.toNonIndexed(),1,"#a39c8c")}let S=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],P=new ut;for(let V=0;V<620;V++){let X=205+Math.pow(o(),.8)*92,D=l+40+c()*(X*.95),L=f(D,X),N=Math.hypot((D-l)/46,(X-u)/58);if(L<16||N<.72||o()<Math.max(0,(L-38)/46))continue;let ee=6+o()*6,Y=5.5+o()*6,he=7+o()*3;if((L+Y+2-1.7)/X<.165)continue;let G=c()*.35,z=S[o()*7|0];P.makeRotationY(G).setPosition(D,L-1.5,X);let ae=new bt(ee,Y+1.5,he);ae.translate(0,(Y+1.5)/2,0);let de=[he,he,ee,ee,ee,ee];R(ae,2,z,P.clone(),(q,re,te)=>[q*de[te>>2]/2.6,re*(Y+1.5)/3+(te>>2===2||te>>2===3?-9:0)]);let F=new et(.01,1,1,4,1,!0);F.rotateY(Math.PI/4),F.scale(ee*.76,1.8,he*.76),F.translate(0,Y+2.3,0),R(F.toNonIndexed(),3,"#7a4634",P.clone())}for(let V=0;V<520;V++){let X=o()*6.283,D=Math.sqrt(o()),L=l+Math.cos(X)*D*96,N=u-18+Math.sin(X)*D*72,ee=f(L,N);if(N<206||Math.hypot((L-l)/30,(N-u)/20)<1||N>u+22)continue;let Y=(o()<.35?2.6:1.3)*(.7+.6*o());if((ee+Y*2-1.7)/N<.165)continue;let he=new kn(Y,Y>2?1:0),G=he.attributes.position,z=he.attributes.normal;for(let ae=0;ae<G.count;ae++){let de=G.getX(ae),F=G.getY(ae),q=G.getZ(ae),re=Math.hypot(de,F,q),te=.78+.4*Math.abs(Math.sin(Math.round(de*7/Y)*1.7+Math.round(F*7/Y)*3.1+Math.round(q*7/Y)*2.3+V));G.setXYZ(ae,de*te,F*te*.72,q*te),z.setXYZ(ae,de/re,F/re+.2,q/re)}he.translate(L,ee+Y*.45,N),R(he,4,o()<.5?"#2c3a20":"#3a4526")}let E=.86,m=f(l,u)-3,w=new ut().makeRotationY(.42).scale(new j(E,E,E)).setPosition(l,m,u),O=new ut,C=(V,X,D,L,N=0)=>(O.makeRotationY(N).setPosition(X,D,L),V.applyMatrix4(O),V),W=(V,X,D,L,N,ee,Y,he="#ffffff",G=0,z=0)=>{let ae=new bt(X-V,L-D,ee-N);ae.translate((V+X)/2,(D+L)/2,(N+ee)/2),R(ae,Y,he,w,(de,F,q)=>{let re=q>>2;return re<2?[de*(z||G),F]:re<4?[0,-9]:[de*G,F]})},se=(V,X,D,L,N,ee,Y)=>{let he=new bt(1,1,1),G=he.attributes.position;for(let ae=0;ae<G.count;ae++){let de=G.getX(ae)>0,F=G.getY(ae)>0,q=G.getZ(ae)>0,re=F?0:Y;G.setXYZ(ae,de?X+re:V-re,F?ee:N,q?L+re:D-re)}let z=he.toNonIndexed();z.computeVertexNormals(),R(z,7,"#ffffff",w)};se(-31,27,-19,17,-10,7.5,3.2),se(-38,-20,-13,12,-10,4.5,3),se(16,35,-14,13,-10,5,3),se(-12,10,-25,-15,-10,3.5,2.6),W(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),W(-31.5,27.5,7.5,8.6,16.9,17.5,10),W(-38.4,-31,4.5,5.5,-13.4,-12.9,10),W(27,35.4,5,6,-14.4,-13.9,10);for(let V=0;V<7;V++)se(-27+V*8.4,-25.4+V*8.4,-20.6,-18,-10,5.6,1.4);W(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),W(-20.6,20.6,14.5,15.3,-11.1,11.1,10),W(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),W(-16.5,9,25,25.9,-9.1,9.1,10),W(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),W(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let V=new et(6,6,25.4,4,1,!1,Math.PI/4);V.scale(.42,1,1),V.rotateZ(Math.PI/2),C(V,-3.5,30.1,0),R(V,8,"#ffffff",w)}W(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),W(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let V=new et(6.2,6.2,10.5,20,1,!0);R(C(V,18.4,20.2,0),6,"#ffffff",w,(D,L)=>[D*9,L]);let X=new zt(6.2,18,8,0,6.2832,0,1.5708);X.scale(1,.62,1),R(C(X,18.4,25.5,0),8,"#ffffff",w)}{let V=new et(6.1,6.1,2.2,8);R(C(V,13,29.4,0,.39),5,"#ffffff",w,()=>[0,0]);let X=new et(5.5,5.5,6.2,24,1,!0);R(C(X,13,33.4,0),6,"#ffffff",w,(he,G)=>[he*12,G]);let D=new et(6,5.9,.7,24);R(C(D,13,36.8,0),10,"#ffffff",w);let L=new zt(5.5,32,14,0,6.2832,0,1.5708);L.scale(1,1.12,1);let N=L.attributes.position;for(let he=0;he<N.count;he++){let G=Math.atan2(N.getZ(he),N.getX(he)),z=1+.035*Math.pow(Math.abs(Math.cos(G*6)),10);N.setX(he,N.getX(he)*z),N.setZ(he,N.getZ(he)*z)}L.computeVertexNormals(),R(C(L,13,37,0),8,"#ffffff",w,(he,G)=>[he*12,G]);let ee=new et(.75,.95,2,10);R(C(ee,13,43.9,0),10,"#ffffff",w);let Y=new zt(.55,10,8);R(C(Y,13,45.3,0),9,"#ffffff",w),W(12.9,13.1,45.6,47.9,-.1,.1,9),W(12.9,13.1,46.9,47.1,-.7,.7,9)}{W(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),W(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),W(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),W(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),W(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),W(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),W(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),W(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let Y of[-1,1])for(let he of[-1,1]){let G=new Vn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(z=>new Ee(...z)),8);R(C(G,-20.5+Y*(5.2-.3),43.1,he*(5.2-.3)),10,"#ffffff",w)}for(let[Y,he,G,z,ae,de]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let F=new et(z,G,he-Y,16,1);R(C(F,-20.5,(Y+he)/2,0),ae,"#ffffff",w,(q,re,te)=>de&&te<34?[q*de,re]:[0,-9])}let D=new Vn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(Y=>new Ee(...Y)),18),L=D.attributes.position;for(let Y=0;Y<L.count;Y++){let he=Math.atan2(L.getZ(Y),L.getX(Y)),G=L.getY(Y),z=G<5.8?1+.07*Math.sin(he*9+G*.8):1;L.setX(Y,L.getX(Y)*z*(G>5&&G<7.5?1.15:1)),L.setZ(Y,L.getZ(Y)*z*.86)}D.computeVertexNormals(),R(C(D,-20.5,54.4,0),9,"#ffffff",w);let N=new zt(.62,10,8);N.scale(.8,1.5,.8),R(C(N,-20.5+1.15,61.1,-.75),9,"#ffffff",w);let ee=new zt(.36,10,8);R(C(ee,-20.5+1.15,62.2,-.8),9,"#ffffff",w)}for(let V=0;V<9;V++)W(-9+V*.5,-3-V*.1,-9+V*1.4,-8+V*1.4,-31+V*1.5,-24,10);ac(g,b,[[g,3],[v,3],[T,2],[x,3],[h,1]],0);let $=new at;for(let[V,X,D]of[["position",g,3],["normal",v,3],["uv",T,2],["teinte",x,3],["genre",h,1]])$.setAttribute(V,new $e(new Float32Array(X),D));$.setIndex(b);let oe=new cn({map:n});oe.onBeforeCompile=V=>{V.vertexShader=V.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),V.fragmentShader=V.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${m.toFixed(2)})/${E.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(V,e),t(V,3e5,60)};let H=new qe($,oe);return H.renderOrder=6,r.add(H),r}async function Pf({mat:i,cube:e,brume:t,grain:n}){let r=new Et,s=[],o=[],c=[],a=[],l=[],u=new Xe,p=await new Promise((h,b)=>new kt().load("quai/mur.webp?v=1",R=>{R.colorSpace=Dt,R.wrapS=R.wrapT=Ht,h(R)},0,b)),f=(h,b,R)=>{let S=s.length/3,P=h.attributes.position,E=h.attributes.normal;u.set(b);for(let m=0;m<P.count;m++)s.push(P.getX(m),P.getY(m),P.getZ(m)),o.push(E.getX(m),E.getY(m),E.getZ(m)),c.push(u.r,u.g,u.b),a.push(R);for(let m of h.index.array)l.push(S+m)},g=(h,b,R,S,P,E,m,w)=>{let O=new bt(Math.abs(b-h),S-R,E-P);O.translate((h+b)/2,(R+S)/2,(P+E)/2),f(O,m,w)};for(let h of[-1,1]){let b=S=>h*S;g(b(112),b(140),0,21,30,118,"#7f6a4c",1),g(b(111.5),b(112),20.4,21.4,29.6,118,"#8a7c64",0),g(b(111.6),b(112),4.9,5.3,30,118,"#8a7c64",0);for(let S=30;S<=118;S+=11)g(b(111.5),b(112),0,21,S-.5,S+.5,"#8a7c64",0);g(b(111.8),b(116),21.4,24.6,58,80,"#7f6a4c",1),g(b(111.4),b(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),g(b(93.5),b(110),0,8.2,57.5,84,"#6d6a5f",2),g(b(93.1),b(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let R=86;for(let S=36.5;S<130;S+=18.5){for(let P of[-3.1,3.1]){let E=new et(.75,.85,8.4,14);E.translate(b(R+P),4.2,S),f(E,"#77705f",0)}g(b(R-5),b(R+5),8.3,9.5,S-.9,S+.9,"#77705f",0)}g(b(R-6),b(R+6),9.5,11,27,135,"#7d7665",0),g(b(R-6.3),b(R-5.9),11,11.9,27,135,"#8a8372",0),g(b(R+5.9),b(R+6.3),11,11.9,27,135,"#8a8372",0);for(let S=30;S<135;S+=21){let P=new et(.07,.12,8,6);P.translate(b(R-6.1),15.5,S),f(P,"#3e4648",0),g(b(R-6.1),b(R-3.9),19.3,19.45,S-.06,S+.06,"#3e4648",0),g(b(R-4.4),b(R-3.7),19.2,19.32,S-.14,S+.14,"#ffffff",3)}}let v=new at;for(let[h,b,R]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])v.setAttribute(h,new $e(new Float32Array(b),R));v.setIndex(l);let T=new cn({map:n});T.onBeforeCompile=h=>{h.uniforms.mur={value:p},h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(h,e),t(h,46e3,45)};let x=new qe(v,T);return x.renderOrder=4,r.add(x),r}var Ui=[[-96,-1],[-97,-44],[-62,-70]],If={value:1};async function Lf({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new Et,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new Xe,p=d=>new Promise((y,A)=>new kt().load("quai/"+d+".webp?v=1",K=>{K.colorSpace=Dt,K.wrapS=K.wrapT=Ht,K.anisotropy=4,y(K)},0,A)),f=await p("mur"),g=(d="")=>{let y=new cn({map:n});return y.onBeforeCompile=A=>{A.uniforms.mur={value:f},A.uniforms.tps=r,A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;uniform float tps;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
if(vC.a<2.5||abs(vC.a-7.5)<.9||vC.a>16.5){vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;float k=vC.a<.5?1.5:vC.a<2.5||abs(vC.a-7.)<.5?1.:abs(vC.a-8.)<.5?.6:vC.a>16.5?.9:.15;k*=exp(-length(vViewPosition)*.03);normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}`).replace("#include <map_fragment>",`float ty=vC.a,D=length(vViewPosition);vec3 c=vC.rgb,an=abs(normalize(wN));vec2 q=an.y>.6?wP.xz:an.x>an.z?wP.zy:wP.xy;float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);}
else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);}
else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);}
else if(ty<3.5){float ec=smoothstep(.62,.70,B*.5+A*.5);c*=.78+.4*A;c=mix(c,vec3(.13,.085,.05)*(.5+A),ec*.8);c=mix(c,vec3(.03,.04,.02),smoothstep(.14,.02,wP.y+1.25)*step(wP.x,-27.)*.8);}
else if(ty<4.5){c*=.5+.9*A;}
else if(ty<5.5){c=mix(c*(.7+.5*A),vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}
else if(ty<6.5){vec3 M=texture2D(mur,vec2(atan(wP.z+70.,wP.x+62.)*.35,wP.y*.05)).rgb;c*=(.72+.4*A)*(1.-.38*M.r);float as=abs(fract(wP.y/.62)-.5),w=fwidth(wP.y/.62);c*=1.-.22*smoothstep(.45,.49,as)*(1.-smoothstep(.1,.4,w));c=mix(c,c*vec3(.55,.48,.40),smoothstep(4.5,1.6,wP.y)*.5*B);}
else if(ty<7.5){vec2 v=vec2(wP.x/.34,wP.z/.50);v.x+=.5*mod(floor(v.y),2.);vec2 f=abs(fract(v)-.5),w=fwidth(v);float jo=max(smoothstep(.43-w.x,.49,f.x)*min(1.,.1/w.x),smoothstep(.45-w.y,.49,f.y)*min(1.,.08/w.y)),h=fract(sin(dot(floor(v),vec2(12.9,78.2)))*43758.5);c*=(.62+.6*h)*(.5+1.*A)*(1.-.62*jo);c=mix(c,c*vec3(.42,.43,.40),smoothstep(.75,.25,hE));c=mix(c,vec3(.035,.055,.016)*(.4+1.2*A),smoothstep(.42,.05,hE)*(.45+.55*smoothstep(.35,.6,B)));}
else if(ty<8.5){float f=texture2D(map,vec2(q.x*.35,q.y*3.)).r;c*=.45+.7*f+.4*A;}
else if(ty<9.5){c*=.7+.6*A;}
else if(ty<10.5){c*=(.75+.4*A);c=mix(c,vec3(.10,.04,.02),smoothstep(.60,.70,B*.6+A*.4)*.7);}
else if(ty<11.5){c=vec3(.03,.035,.04);fe=vec3(1.,.72,.34)*1.6;}
else if(ty<12.5){// bache : plis entre les sangles, salie par le bas
float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));}
else if(ty<13.5){// tole peinte d'engin ou d'ouvrage : coulures et eclats
float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));}
else if(ty<14.5){c=vec3(.03,.038,.045);}
else if(ty<15.5){fe=vC.rgb*mix(.10,.55,smoothstep(.25,.5,max(vC.g,vC.b)));c=vC.rgb*.8;}
else if(ty<16.5){// bandes jaunes et noires
float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}
else{// beton coule
vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}
if(ty>11.5&&ty<13.5)c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(A,e),t(A,9e4,40)},y},v=g(),T=[],x=(d,y,A,K=T)=>{d.index&&(d=d.toNonIndexed()),d.deleteAttribute("uv");let U=d.attributes.position.count,Z=new Float32Array(U*4);u.set(y);for(let J=0;J<U;J++)Z.set([u.r,u.g,u.b,A],J*4);return d.setAttribute("peint",new $e(Z,4)),K.push(d),d},h=(d,y,A,K,U,Z,J,be,k)=>{let Pe=new bt(y-d,K-A,Z-U);Pe.translate((d+y)/2,(A+K)/2,(U+Z)/2),x(Pe,J,be,k)},b=(d,y,A,K,U,Z,J=.03,be)=>{let k=new Es(new Pr(d.map(Pe=>new Ee(...Pe))),{depth:A-y-2*J,bevelEnabled:J>0,bevelSize:J,bevelThickness:J,bevelOffset:-J,bevelSegments:1,curveSegments:1});k.rotateY(-Math.PI/2),k.translate(A-J,0,K),x(k,U,Z,be)},R=new Ut,S=new j(0,1,0),P=(d,y,A,K,U,Z=8,J,be=A)=>{let k=new j(...d),Pe=new j(...y).sub(k),xe=Pe.length(),ge=new et(be,A,xe,Z,1);ge.applyQuaternion(R.setFromUnitVectors(S,Pe.normalize())),ge.translate((d[0]+y[0])/2,(d[1]+y[1])/2,(d[2]+y[2])/2),x(ge,K,U,J)},E=(d,y,A,K,U=24)=>x(new di(new Pn(d.map(Z=>new j(...Z))),U,y,6),A,4,K);for(let d of[13,15.6])P([-20.95,0,d],[-20.95,3.2,d],.05,"#6f7678",5);let m="#6d675c",w=-20.9,O=(d,y,A)=>{let K=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],U=[];for(let J=0;J<7;J++){let[be,k]=K[J],[Pe,xe]=K[J+1];U.push(be,k,d,be,k,y,Pe,xe,y,be,k,d,Pe,xe,y,Pe,xe,d)}for(let[J,be]of[[d,1],[y,-1]])for(let k=1;k<7;k++){let Pe=[...K[0],J],xe=[...K[k],J],ge=[...K[k+1],J];be>0?U.push(...Pe,...xe,...ge):U.push(...Pe,...ge,...xe)}let Z=new at;Z.setAttribute("position",new $e(new Float32Array(U),3)),Z.computeVertexNormals(),Z.translate(A,0,0),x(Z,m,17)};for(let d=1;d<33;d+=2.06)if(!(d>6.4&&d<12.4)&&(O(d,d+1.98,w+l()*.05),a()<.45)){let y=d+1;h(w-.055,w+.055,.82,.845,y-.1,y+.1,"#3a3f42",5),h(w-.045,w+.045,.845,.915,y-.075,y+.075,"#a8890f",13),P([w,.915,y],[w,.935,y],.048,"#1d2023",5,14);let A=new zt(.046,14,7,0,6.2832,0,1.5708);A.scale(1,1.25,1),A.translate(w,.935,y),x(A,"#b8640f",15)}{h(w-.22,w+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),h(w-.25,w+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let y=0;y<13;y++)h(w-.04,w+.04,.9,1.02,6.1+.25+y*.48,6.1+.25+(y+1)*.48,y%2?"#9d978a":"#8a1c10",13);P([w,0,6.1+6.5],[w,.9,6.1+6.5],.035,"#2b3134",5)}let C=[],W=(d,y,A,K,U)=>C.push([d,y,A,K,U,d]),se=()=>{let d=[],y=(A,K,U,Z)=>{let J=new Vn(A.map(be=>new Ee(...be)),Z);J.rotateZ(-Math.PI/2),x(J,K,U,d)};y([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),y([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let A of[1])for(let K=0;K<8;K++){let U=K/8*6.283,Z=new et(.035,.035,.06,6);Z.rotateZ(Math.PI/2),Z.translate(A*.32,Math.cos(U)*.27,Math.sin(U)*.27),x(Z,"#43474a",5,d)}return wt(d)},$=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],oe=[],H=(d,y,A,K=1,U=0)=>{oe.push([d,y,U]);let Z=13.6,J=y+Z,be=1.26,k=1.18,Pe=3.96;h(d-be,d+be,k+.02,Pe-.06,y+.05,J-.05,A,12),h(d-be-.02,d+be+.02,Pe-.1,Pe,y,J,"#8c8a82",13),h(d-be-.02,d+be+.02,k-.1,k+.06,y,J,"#4a4f52",13),h(d-be,d+be,k,Pe-.05,y-.03,y+.06,"#9b978c",13);for(let xe of[-1,1])h(d+xe*be-.05,d+xe*be+.05,k,Pe,y-.02,y+.08,"#8c8a82",13);h(d-be,d+be,k,Pe-.05,J-.06,J+.03,"#99958a",13),h(d-.012,d+.012,k+.05,Pe-.1,J+.03,J+.035,"#17191b",5);for(let xe of[-.85,-.35,.35,.85])P([d+xe,k+.05,J+.05],[d+xe,Pe-.1,J+.05],.018,"#6d7274",5,6);for(let xe of[-.45,.45])h(d+xe-.06,d+xe+.06,.78,1.08,y+.3,J-.2,"#2b3033",13);for(let xe of[0,1,2])for(let ge of[-1,1])W(d+ge*.98,.5,J-1.7-xe*1.32,.5,.4);if(K)for(let xe of[-.8,.8])h(d+xe-.06,d+xe+.06,.05,1.08,y+3.3,y+3.42,"#6b7073",5),h(d+xe-.16,d+xe+.16,0,.06,y+3.2,y+3.52,"#4a4f52",5);for(let xe of[-1,1])h(d+xe*1.2-.02,d+xe*1.2+.02,.48,.6,y+4.4,J-5.2,"#8d918f",5),h(d+xe*1.2-.02,d+xe*1.2+.02,.76,.88,y+4.4,J-5.2,"#8d918f",5);h(d-1.2,d+1.2,.45,.6,J-.12,J-.02,"#3a3f42",13);for(let xe of[-1,1]){h(d+xe*1-.2,d+xe*1+.2,.64,.82,J-.03,J+.015,"#22262a",13),h(d+xe*1.08-.09,d+xe*1.08+.09,.67,.79,J+.01,J+.03,"#9c1a12",15),h(d+xe*.9-.06,d+xe*.9+.06,.67,.79,J+.01,J+.03,"#a8590f",15),h(d+xe*.95-.3,d+xe*.95+.3,.12,.62,J-.52,J-.5,"#15171a",9);for(let ge of[0,1,2]){let ve=J-1.7-ge*1.32;h(d+xe*.98-.24,d+xe*.98+.24,1.03,1.06,ve-.56,ve+.56,"#1d2023",9),h(d+xe*.98-.24,d+xe*.98+.24,.86,1.06,ve+.55,ve+.57,"#1d2023",9)}for(let ge=0;ge<7;ge++)h(d+xe*1.285-.004,d+xe*1.285+.004,1.12,1.17,y+.5+ge*1.9,y+1.5+ge*1.9,"#9a8a3a",5);h(d+xe*1.285-.006,d+xe*1.285+.006,1,1.07,y+6,y+6.14,"#b8640f",15)}h(d-.27,d+.27,.68,.79,J+.01,J+.03,"#b3ac98",5);for(let xe of[-1,1])for(let ge=0;ge<3;ge++)h(d+xe*(.72+ge*.14)-.055,d+xe*(.72+ge*.14)+.055,1.22,1.72,J+.032,J+.036,ge%2?"#a39d8f":"#8a1c10",13);for(let xe of[-.85,-.35,.35,.85]){h(d+xe-.05,d+xe+.11,1.75,1.8,J+.05,J+.09,"#8a8f90",5);for(let ge of[1.3,2.5,3.7])h(d+xe-.045,d+xe+.045,ge-.04,ge+.04,J+.03,J+.07,"#5d6264",5)}if(K)for(let xe of[-1,1])b([[0,0],[.34,0],[.1,.24],[0,.24]],d+xe*.98-.12,d+xe*.98+.12,J-1.14,"#a8690f",13,0)},V=(d,y,A,K)=>b(d,y,A,K,"#000000",14,0),X=(d,y,A,K)=>{{let U=new et(.48,.52,.1,20);U.translate(d,1.06,y),x(U,"#202427",5)}if(K){let U=y-4;h(d-.5,d+.5,.52,.92,y-4.5,y+1.15,"#2b3033",13),b([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],d-1.22,d+.12,U,A,13,.035),V([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],d-1.12,d+.02,U),V([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],d-1.1,d+0,U);for(let Z of[d-1.228,d+.113])V([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],Z,Z+.015,U),V([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],Z,Z+.015,U);h(d-1.28,d+.18,2.86,2.93,U-.06,U+1.76,"#b9b3a4",13),b([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],d+.2,d+1.2,U-.35,A,13,.04);for(let Z=0;Z<6;Z++)h(d+.34,d+1.06,1+Z*.085,1.04+Z*.085,U-.375,U-.34,"#191c1e",9);h(d-1.24,d+1.24,.5,.92,U-.62,U-.3,"#000000",16);for(let Z of[-.95,.95]){let J=new et(.11,.11,.06,14);J.rotateX(Math.PI/2),J.translate(d+Z,1.06,U-.33),x(J,"#e8d9b0",15)}{let Z=new et(.08,.09,.17,12);Z.translate(d-.5,3.02,U+.5),x(Z,"#d8761a",15)}P([d+1,1.55,U+1.85],[d+1,3.2,U+1.85],.065,"#777b7b",5,12),P([d+1,3.2,U+1.85],[d+1,3.32,U+2],.065,"#3a3d3e",5,12);for(let Z of[0,1,2])h(d-1.34,d-1.06,.4+Z*.26,.43+Z*.26,U+.95,U+1.5,"#3a4043",5);P([d-1.3,1.05,U+1.6],[d-1.3,2.5,U+1.55],.018,"#a8790f",13,6);for(let Z of[-1,1])h(d+Z*.95-.32,d+Z*.95+.32,1.1,1.14,y-.62,y+.62,"#1d2023",9),W(d+Z*1,.52,y-3.35,.52,.34),W(d+Z*.93,.52,y,.52,.56)}else{let U=y-4.35;b([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],d-1.24,d+1.24,U,A,13,.045),b([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],d-1.12,d+1.12,U,A,13,.04),V([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],d-1.12,d+1.12,U),b([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],d-1.16,d+1.16,U,"#1b1f22",13,0);for(let Z of[d-1.248,d+1.233])V([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],Z,Z+.015,U);for(let Z of[d-1.246,d+1.238]){for(let J of[.3,1.4])h(Z,Z+.008,1.3,2.92,U+J,U+J+.018,"#120f0e",9);h(Z-.012,Z+.02,1.78,1.83,U+1.12,U+1.32,"#1b1f22",5)}h(d-.98,d+.98,1.02,1.72,U-.02,U+.02,"#15181a",9);for(let Z=0;Z<6;Z++)h(d-.94,d+.94,1.06+Z*.11,1.11+Z*.11,U-.05,U+0,"#7b7f7d",5);h(d-1.25,d+1.25,.36,.96,U-.1,U+.24,"#24292c",13),h(d-.3,d+.3,.5,.62,U-.12,U-.09,"#b3ac98",5);for(let Z of[-1,1]){h(d+Z*.93-.24,d+Z*.93+.24,.66,.88,U-.13,U-.09,"#ece0bd",15),h(d+Z*1.18-.05,d+Z*1.18+.05,.68,.86,U-.125,U-.085,"#b8641a",15),P([d+Z*1.24,2.85,U+.28],[d+Z*1.46,2.8,U+.1],.016,"#1b1f22",5,6),P([d+Z*1.24,2.1,U+.25],[d+Z*1.46,2.15,U+.1],.016,"#1b1f22",5,6),b([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],d+Z*1.46-.12,d+Z*1.46+.12,U+.02,"#1b1f22",13,.03),h(d+Z*1.1-.16,d+Z*1.1+.16,.42,.46,U+1.45,U+1.95,"#555b5d",5),h(d+Z*1.1-.16,d+Z*1.1+.16,.72,.76,U+1.45,U+1.95,"#555b5d",5);{let J=new et(.33,.33,1.15,18);J.rotateX(Math.PI/2),J.translate(d+Z*.86,.72,y-1.45),x(J,"#90938f",5)}h(d+Z*.95-.32,d+Z*.95+.32,1.1,1.14,y-.62,y+.62,"#1d2023",9),W(d+Z*1.02,.52,y-3.45,.52,.34),W(d+Z*.94,.52,y,.52,.58)}h(d-.45,d+.45,.55,.98,y-4,y+1.2,"#2b3033",13),P([d-.9,1,y-2],[d-.9,3.7,y-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([d,y],A)=>H(d+l()*.12,17.2+l()*.5,$[y],1,[0,2,3,5,6,7,1,4][A])),H(-38.6,15.4,$[2],0,4),X(-38.6,16.6,"#a8690f",1),H(-44.4,1.9+3.2,$[0],0,1),X(-44.4,6.3,"#8f2a1c",0),X(-54.2,11.5,"#a8690f",1);let D=(d,y,A,K,U="#8d8778")=>{let Z=new yt(y-d,K-A);Z.rotateX(-Math.PI/2),Z.translate((d+y)/2,.014,(A+K)/2),x(Z,U,1)};for(let d=0;d<11;d++)D(-25.35-d*3.8,-25.23-d*3.8,16.6,31.4);for(let d of[-49.1,-39.7])for(let y=1.4;y<15;y+=2.6)D(d,d+.14,y,y+1.5,"#93680f");D(-50,-38.8,1,1.28,"#93680f");let L=-44.4,N=5.2,ee=-.1,Y=-25,he=.95,G=d=>he*(ee-d)/(ee-Y),z=(d,y,A,K,U,Z,J,be)=>{let k=new bt(1,1,1),Pe=k.attributes.position;for(let ge=0;ge<Pe.count;ge++){let ve=Pe.getZ(ge)>0?K:A;Pe.setXYZ(ge,Pe.getX(ge)>0?y:d,G(ve)+(Pe.getY(ge)>0?Z:U),ve)}let xe=k.toNonIndexed();xe.computeVertexNormals(),x(xe,J,be)},ae="#41606a";h(L-N-1.6,L+N+1.6,-3.2,.02,-2.4,0,m,17),z(L-N,L+N,Y,ee-.3,-.16,.02,"#4a4d4c",13);for(let d=-1.2;d>Y;d-=1.05)z(L-N+.25,L+N-.25,d-.05,d+.05,.02,.045,"#5d605e",5);for(let d of[-1,1]){z(L+d*N-.28,L+d*N+.28,Y,ee-.5,-1,.62,ae,13),z(L+d*N-.4,L+d*N+.4,Y,ee-.5,.58,.7,ae,13),z(L+d*N-.4,L+d*N+.4,Y,ee-.5,-1.08,-.96,ae,13);for(let y=-2;y>Y;y-=2.1)z(L+d*N-.38,L+d*N+.38,y-.03,y+.03,-.96,.58,ae,13);for(let y of[1.15,1.65])z(L+d*N-.025,L+d*N+.025,Y,ee-.5,y,y+.05,"#a8790f",13);for(let y=-.8;y>Y;y-=2.1)z(L+d*N-.03,L+d*N+.03,y-.03,y+.03,.7,1.68,"#a8790f",13)}for(let d of[-2.6,0,2.6])z(L+d-.15,L+d+.15,Y,ee-.5,-.8,-.16,"#2e474f",13);for(let d=0;d<9;d++){let y=L-N+.5+d*(N*2-1)/9;z(y+.03,y+(N*2-1)/9-.03,Y-3.1,Y-.05,-.1,0,"#000000",16)}{for(let K of[-1,1]){let U=L+K*(N+1.5);h(U-1.25,U+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,m,17);for(let Z of[-1.1,1.1])h(U-.32,U+.32,1,10.2,-21.5+Z-.28,-21.5+Z+.28,ae,13),h(U-.5,U+.5,.98,1.12,-21.5+Z-.45,-21.5+Z+.45,"#33393c",13);for(let Z=0;Z<4;Z++){let J=1.3+Z*2.2;P([U,J,-21.5-1.1],[U,J+2.1,-21.5+1.1],.07,ae,13,8),h(U-.12,U+.12,J+2.05,J+2.22,-21.5-1.1,-21.5+1.1,ae,13)}P([U-K*.75,G(-21.5)+.6,-21.5],[U-K*.75,5.6,-21.5],.11,"#9aa0a1",5,12),P([U-K*.75,5.4,-21.5],[U-K*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let Z=new et(.13,.15,.26,12);Z.translate(U,10.2+1.03,-21.5),x(Z,"#c23015",15)}for(let Z of[-1.1,1.1]){h(U-.335,U+.335,1.12,2.5,-21.5+Z-.295,-21.5+Z+.295,"#000000",16);for(let J of[3.2,5.4,7.6])for(let be of[-.33,.325])h(U+be,U+be+.01,J-.25,J+.25,-21.5+Z-.2,-21.5+Z+.2,"#35535d",13);h(U-.55,U-.35,10.2-.5,10.2-.1,-21.5+Z-.3,-21.5+Z+.3,"#22272a",13),h(U-.54,U-.36,10.2-.53,10.2-.49,-21.5+Z-.26,-21.5+Z+.26,"#f0dcae",15)}for(let Z=0;Z<22;Z++)h(U+K*.36,U+K*.4,1.2+Z*.4,1.24+Z*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}h(L-N-2.1,L+N+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,ae,13),h(L-N-2.1,L+N+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,ae,13),h(L-N-2.1,L+N+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let K of[-1.35,1.35])for(let U of[.5,1])h(L-N-2.1,L+N+2.1,10.2+.9+U,10.2+.94+U,-21.5+K-.02,-21.5+K+.02,"#a8790f",13);for(let K=0;K<=9;K++)for(let U of[-1.35,1.35])h(L-N-2.1+K*1.6-.02,L-N-2.1+K*1.6+.02,10.2+.9,10.2+1.92,-21.5+U-.02,-21.5+U+.02,"#a8790f",13);let A=L+N+.3;h(A,A+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),h(A-.03,A+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let K of[A,A+1.1,A+2.24])for(let U of[-1.12,1.06])h(K-.03,K+.09,10.2+.9,10.2+3.3,-21.5+U,-21.5+U+.07,"#9a9586",13);h(A-.15,A+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let d of[-9,-20,-31]){let y=L+N+9.5;for(let[K,U]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])P([y+K,-3.4,d+U],[y+K*.8,.4,d+U*.8],.34,"#33302c",5,14);h(y-1.6,y+1.6,.3,1.35,d-1.6,d+1.6,m,17);for(let K of[-.8,.8]){let U=new et(.42,.6,.7,16);U.rotateZ(Math.PI/2),U.translate(y-1.95,.2,d+K),x(U,"#15161a",9)}h(y-2.45,y-2.3,-1,1.5,d-1.4,d+1.4,"#1b1d20",9);let A=new Vn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(K=>new Ee(...K)),16);A.translate(y,1.35,d),x(A,"#a8790f",13),P([y+1.3,1.35,d+1.3],[y+1.3,3.1,d+1.3],.05,"#8a8f90",5),h(y+1.2,y+1.4,3.05,3.25,d+1.2,d+1.4,"#2f7d52",15)}for(let[d,y]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let A=L+N+9.9;h(A-.45,A+.45,1.22,1.34,y,d,"#4a4f52",5);for(let K of[-.45,.45]){for(let Z of[.5,1])h(A+K-.018,A+K+.018,1.34+Z,1.37+Z,y,d,"#a8790f",13);let U=Math.ceil((d-y)/1.3);for(let Z=0;Z<=U;Z++){let J=y+(d-y)*Z/U;h(A+K-.022,A+K+.022,1.3,2.37,J-.022,J+.022,"#a8790f",13)}h(A+K-.012,A+K+.012,1.34,1.46,y,d,"#a8790f",13)}for(let K=y+.3;K<d;K+=.42)h(A-.44,A+.44,1.34,1.352,K,K+.05,"#6b7073",5);h(A-.36,A-.24,.98,1.22,y,d,"#3b4246",13),h(A+.24,A+.36,.98,1.22,y,d,"#3b4246",13)}h(L+N+9.4,L+N+10.4,0,1.3,-.6,.3,m,17);let de=(d,y)=>{h(d-.19,d+.19,0,.03,y-.19,y+.19,"#1b1d20",9);let A=new et(.035,.14,.62,14);A.translate(d,.34,y),x(A,"#b03d12",13);let K=new et(.078,.103,.14,14);K.translate(d,.4,y),x(K,"#b8b2a4",13)};for(let[d,y]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])de(d,y);let F=(d,y)=>{let A=new at;A.setAttribute("position",new $e(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),A.computeVertexNormals(),A.translate(d,.016,y),x(A,"#9a9484",1)};F(-47.2,15.4),F(-41.6,15.4),D(-49,-39.8,15.9,16.15,"#9a9484"),h(-330,-92,-3.2,0,-.05,70,m,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([d,y],A)=>{let K=(U,Z,J,be,k=1.1)=>P([d+U,J,Z],[d+U,be,Z],k*.6,y,13,4);for(let U of[-9,9])K(U,4,0,40),K(U,26,0,36),P([d+U,36,4],[d+U,36,26],.55,y,13,4),P([d+U,14,4],[d+U,14,26],.6,y,13,4),P([d+U,14,26],[d+U,36,4],.35,y,13,4),P([d+U*.35,58,8],[d+U,40,4],.5,y,13,4),P([d+U*.35,58,8],[d+U,36,26],.45,y,13,4);for(let U of[14,40])P([d-9,U,4],[d+9,U,4],.6,y,13,4);P([d-9,36,26],[d+9,36,26],.55,y,13,4);for(let U of[-2.6,2.6]){P([d+U,38,2],[d+U,39,46],.75,y,13,4);let Z=A===1?.12:1.28,J=42;P([d+U,38,2],[d+U,38+Math.sin(Z)*J,2-Math.cos(Z)*J],.7,y,13,4);for(let be=1;be<7;be++){let k=be/7*J;U>0&&P([d-2.6,38+Math.sin(Z)*k,2-Math.cos(Z)*k],[d+2.6,38+Math.sin(Z)*k,2-Math.cos(Z)*k],.3,y,13,4)}P([d+U,58,8],[d+U,38+Math.sin(Z)*J*.72,2-Math.cos(Z)*J*.72],.16,y,13,4)}h(d-3.5,d+3.5,39.5,44,32,42,"#a39d8d",13);{let U=new et(.5,.5,.8,8);U.translate(d,58.8,8),x(U,"#d03018",15)}});for(let[d,y]of[[-36.7,33],[-59.5,14.5]]){P([d,0,y],[d,15.5,y],.2,"#6f7678",5,10,void 0,.09),h(d-1.3,d+1.3,15.3,15.45,y-.06,y+.06,"#4a4f52",5);for(let A of[-1.1,-.4,.4,1.1])h(d+A-.24,d+A+.24,15,15.3,y-.3,y-.06,"#2b3033",13),h(d+A-.2,d+A+.2,14.97,15.03,y-.28,y-.08,"#f0dcae",15)}{h(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,m,17),h(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),h(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let A of[-1.1,1])for(let K of[-1.1,1])h(-36.5+A-.03,-36.5+A+.13,.2,2.7,4.2+K-.03,4.2+K+.13,"#8f8a7c",13);h(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let d=[];for(let y=0;y<2;y++)for(let A=0;A<3;A++){let K=6.9+A*12.7,U=[[3,2,3],[3,3,3]][y][A];for(let Z=0;Z<U;Z++)d.push([-68.5-y*2.62+l()*.04,Z*2.602,K+l()*.05,Math.PI/2])}for(let y=0;y<2;y++)for(let A=0;A<2+y;A++)d.push([-71.2-y*.02,A*2.602,0+y*0,Math.PI/2]);o.add(s(d.filter(y=>y[2]>1)))}let q=d=>{let[y,A,K]=Ui,U=Math.hypot(A[0]-y[0],A[1]-y[1]),Z=Math.hypot(K[0]-A[0],K[1]-A[1]),J=d*(U+Z);return J<U?[y[0]+(A[0]-y[0])*J/U,y[1]+(A[1]-y[1])*J/U,Math.atan2(A[0]-y[0],A[1]-y[1])]:[A[0]+(K[0]-A[0])*(J-U)/Z,A[1]+(K[1]-A[1])*(J-U)/Z,Math.atan2(K[0]-A[0],K[1]-A[1])]},re=43+43.6;for(let d=0;d<22;d++){let[y,A,K]=q((d+.5)/22),U=re/22+.5,Z=(J,be,k,Pe,xe,ge)=>{let ve=new bt(be-J,Pe-k,U);ve.translate((J+be)/2,(k+Pe)/2,0),ve.rotateY(K),ve.translate(y,l()*.012,A),x(ve,xe,ge)};Z(-1.5,1.5,-3,.92,"#7d7362",1),Z(.95,1.55,.92,1.75,"#8b806d",2),Z(.88,1.62,1.75,1.9,"#968a74",1)}{let d=[0,1].map(A=>{let K=new kn(1,1),U=K.attributes.position;for(let Z=0;Z<U.count;Z++){let J=U.getX(Z),be=U.getY(Z),k=U.getZ(Z),Pe=Math.max(Math.abs(J),Math.abs(be),Math.abs(k)),xe=.55,ge=.86+.24*Math.abs(Math.sin(Math.round(J*50)*.37+Math.round(be*50)*.71+Math.round(k*50)*.53+A*2));U.setXYZ(Z,J*(1-xe+xe/Pe)*ge,be*(1-xe+xe/Pe)*ge,k*(1-xe+xe/Pe)*ge)}return K.computeVertexNormals(),K}),y=[[],[]];for(let A=0;A<300;A++){let K=a(),[U,Z,J]=q(K),be=a()<.5?1:-1,k=a(),Pe=be*(1.9+k*3.1),xe=.85+a()*.8,ge=.55-k*2.1+l()*.18;y[A%2].push([U+Math.cos(J)*Pe,ge,Z-Math.sin(J)*Pe,xe])}for(let A=0;A<46;A++){let K=A/46*6.283*1,U=4.3+a()*2.2;y[A%2].push([Ui[2][0]+Math.cos(K)*U,.35-(U-4.3)*.75,Ui[2][1]+Math.sin(K)*U,.8+a()*.6])}d.forEach((A,K)=>{let U=A;U.deleteAttribute("uv");let Z=U.attributes.position.count,J=new Float32Array(Z*4);u.set("#9a8f7c");for(let Pe=0;Pe<Z;Pe++)J.set([u.r,u.g,u.b,0],Pe*4);U.setAttribute("peint",new $e(J,4));let be=new Gn(U,v,y[K].length),k=new ut;y[K].forEach(([Pe,xe,ge,ve],Ke)=>{k.compose(new j(Pe,xe,ge),new Ut().setFromEuler(new Rn(a()*6,a()*6,a()*6)),new j(ve*(1+.3*l()),ve*(.75+.25*a()),ve*(1+.3*l()))),be.setMatrixAt(Ke,k)}),be.computeBoundingSphere(),o.add(be)})}{let[d,y]=Ui[2];{let A=new et(3.4,3.9,4.3,24);A.translate(d,-.95,y),x(A,m,17)}for(let A of[-.55,.55])for(let K of[-.55,.55])P([d+A*1.35,1.2,y+K*1.35],[d+A*.6,8.2,y+K*.6],.055,"#2c6b4a",13,8);for(let A=0;A<6;A++){let K=1.3+A*1.16,U=.72-A*.066,Z=U-.066;for(let[J,be,k,Pe]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])P([d+J*U,K,y+be*U],[d+k*Z,K+1.16,y+Pe*Z],.028,"#2c6b4a",13,5),P([d+J*U,K,y+be*U],[d+k*U,K,y+Pe*U],.028,"#2c6b4a",13,5)}h(d-.9,d+.9,8.15,8.25,y-.9,y+.9,"#2b3134",13);for(let A of[.5,1])for(let K of[-.88,.88])h(d-.9,d+.9,8.25+A,8.29+A,y+K-.02,y+K+.02,"#2c6b4a",13),h(d+K-.02,d+K+.02,8.25+A,8.29+A,y-.9,y+.9,"#2c6b4a",13);{let A=new et(.24,.24,.55,14);A.translate(d,8.75,y),x(A,"#3fd084",15)}{let A=new et(.05,.32,.22,14);A.translate(d,9.15,y),x(A,"#2b3134",13)}}{let d=se(),y=new Gn(d,v,C.length),A=new ut;C.forEach(([K,U,Z,J,be],k)=>{A.compose(new j(K,U,Z),new Ut().setFromAxisAngle(new j(1,0,0),a()*6),new j(be,J,J)),y.setMatrixAt(k,A)}),y.computeBoundingSphere(),y.castShadow=y.receiveShadow=!0,o.add(y)}let te=new qe(wt(T),v);te.castShadow=te.receiveShadow=!0,o.add(te);try{await document.fonts.load("700 40px Oswald")}catch{}{let d=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],y=document.createElement("canvas");y.width=2048,y.height=1536;let A=y.getContext("2d");A.textBaseline="middle";let K=(xe,ge,ve,Ke,Le,ze)=>{A.save(),A.translate(ge,ve),A.scale(Ke/50,Ke/50),A.fillStyle=A.strokeStyle=Le,A.lineWidth=9,A.lineCap=A.lineJoin="round";let M=B=>{A.beginPath(),B.forEach((ce,le)=>le?A.lineTo(...ce):A.moveTo(...ce))},_=(B,ce,le,Te=0,Ae=7)=>{A.beginPath(),A.arc(B,ce,le,Te,Ae)};if(xe==="rame")for(let B of[-1,1])M([[B*40,-44],[-B*22,24]]),A.stroke(),A.save(),A.translate(-B*30,34),A.rotate(B*.74),A.beginPath(),A.ellipse(0,0,11,21,0,0,7),A.fill(),A.restore();else if(xe==="soleil"){_(0,0,23),A.fill();for(let B=0;B<10;B++){let ce=B*.6283;M([[Math.cos(ce)*33,Math.sin(ce)*33],[Math.cos(ce)*46,Math.sin(ce)*46]]),A.stroke()}}else if(xe==="goutte")for(let[B,ce,le]of[[-14,4,1],[26,-18,.55]])A.beginPath(),A.moveTo(B,ce-44*le),A.bezierCurveTo(B+10*le,ce-14*le,B+28*le,ce,B+28*le,ce+14*le),A.arc(B,ce+14*le,28*le,0,Math.PI),A.bezierCurveTo(B-28*le,ce,B-10*le,ce-14*le,B,ce-44*le),A.fill();else xe==="lune"?(A.beginPath(),A.arc(-6,4,40,.5,5.2),A.quadraticCurveTo(-22,8,29,23),A.fill(),A.font="700 34px Oswald",A.textAlign="center",A.fillText("z",20,-4),A.font="700 24px Oswald",A.fillText("z",40,-28)):xe==="coeur"?(A.beginPath(),A.moveTo(0,42),A.bezierCurveTo(-70,-4,-34,-58,0,-22),A.bezierCurveTo(34,-58,70,-4,0,42),A.fill()):xe==="horloge"?(_(0,0,40),A.stroke(),M([[0,-24],[0,0],[18,12]]),A.stroke()):xe==="carton"?(A.lineWidth=8,M([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),A.stroke(),M([[0,0],[0,42]]),A.stroke()):(M([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),A.stroke(),M([[22,18],[40,34],[22,48]]),A.stroke());A.restore()},U=(xe,ge,ve,Ke,Le,ze,M="left")=>{A.fillStyle=ze,A.letterSpacing=Ke>60?"5px":"2px",A.font=`700 ${Ke}px Oswald`;let _=A.measureText(xe).width;_>Le&&(A.font=`700 ${Math.floor(Ke*Le/_)}px Oswald`),A.textAlign=M,A.fillText(xe,ge,ve)};d.forEach(([xe,ge,ve,Ke,Le],ze)=>{let M=ze%2*1024,_=(ze>>1)*256;K(Le,M+118,_+122,84,Ke),U(xe,M+236,_+98,148,760,ve),A.fillStyle=Ke,A.fillRect(M+238,_+181,70,8),U(ge,M+326,_+187,46,670,ve);let B=ze%4*512,ce=1024+(ze>>2)*256;K(Le,B+256,ce+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][ze]),U(xe,B+256,ce+184,96,470,"#1d2f3d","center")}),A.globalCompositeOperation="destination-out";for(let xe=0;xe<1500;xe++)A.globalAlpha=a()*.42,A.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);A.globalAlpha=.22;for(let xe=0;xe<2048;xe+=69)A.fillRect(xe,0,5,1024);let Z=new Cn(y);Z.colorSpace=Tt,Z.anisotropy=4;let J=[],be=(xe,ge,ve,Ke,Le,ze,M,_)=>{let B=new yt(Le,ze),ce=B.attributes.uv,[le,Te,Ae,pe]=_?[xe%4*.25,1-(1024+(xe>>2)*256+256)/1536,.25,1/6]:[xe%2*.5,1-((xe>>1)*256+256)/1536,.5,1/6];for(let ye=0;ye<4;ye++)ce.setXY(ye,le+ce.getX(ye)*Ae,Te+ce.getY(ye)*pe);B.rotateY(M),B.translate(ge,ve,Ke),J.push(B)};for(let[xe,ge,ve]of oe)be(ve,xe+1.286,2.62,ge+6.8,9.2,2.3,Math.PI/2),be(ve,xe,2.55,ge-.045,2.3,1.15,Math.PI,1);let k=new cn({map:Z,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});k.onBeforeCompile=xe=>i(xe,e);let Pe=new qe(wt(J),k);Pe.receiveShadow=!0,Pe.renderOrder=3,o.add(Pe)}let fe=(d,y,A,K,U,Z,J)=>{let be=document.createElement("canvas");be.width=1024,be.height=Math.round(1024*y/d);let k=be.getContext("2d");k.scale(1.6,1.6),J(k,640,be.height/1.6);let Pe=new Cn(be);Pe.colorSpace=Tt,Pe.anisotropy=4;let xe=new cn({map:Pe,color:"#c4c4c4",alphaTest:.5});xe.onBeforeCompile=ve=>i(ve,e);let ge=new qe(new yt(d,y),xe);ge.position.set(A,K,U),ge.rotation.y=Z,ge.receiveShadow=!0,o.add(ge)},me=(d,y,A,K,U,Z,J="center")=>{d.fillStyle=Z,d.font=`700 ${U}px Oswald`,d.letterSpacing="3px",d.textAlign=J,d.textBaseline="middle",d.fillText(y,A,K)};fe(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(d,y,A)=>{d.fillStyle="#2b6285",d.fillRect(0,0,y,A),d.strokeStyle="#d8d2c0",d.lineWidth=7,d.strokeRect(12,12,y-24,A-24),me(d,"TERMINAL RO-RO",y/2,A*.37,78,"#e6dfcc"),me(d,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",y/2,A*.72,33,"#e6dfcc")}),fe(3,.9,L,10.43,-20.1,0,(d,y,A)=>{d.fillStyle="#b7a13a",d.fillRect(0,0,y,A),d.strokeStyle="#1b1d1f",d.lineWidth=12,d.strokeRect(10,10,y-20,A-20),me(d,"RAMPE 2",y/2,A*.54,128,"#1b1d1f")}),fe(.62,.62,-20.84,1.28,9.4,Math.PI/2,(d,y,A)=>{d.fillStyle="#d8d2c0",d.beginPath(),d.arc(y/2,A/2,y*.49,0,7),d.fill(),d.fillStyle="#8a1c10",d.beginPath(),d.arc(y/2,A/2,y*.46,0,7),d.fill(),d.fillStyle="#d8d2c0",d.fillRect(y*.18,A*.42,y*.64,A*.16)});let ne=new Qt({color:new Xe(.25,1,.55),transparent:!0,depthWrite:!1,blending:Ji,toneMapped:!1,fog:!1});ne.onBeforeCompile=d=>{d.uniforms.lu=If,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let ie=new qe(new yt(6,6),ne);return ie.position.set(Ui[2][0],8.75,Ui[2][1]),ie.renderOrder=17,o.add(ie),o.userData.allege=()=>cc(te),o.userData.vit=(d,y)=>{ie.quaternion.copy(y.quaternion);let A=d%4/4;If.value=.22+1.1*Math.exp(-Math.pow((A-.5)*9,2))},o}var Kr=new URLSearchParams(location.search),yi=i=>document.getElementById(i),Jr=yi("vue"),Rt=new ec({canvas:Jr,antialias:!0,powerPreference:"high-performance"});Rt.toneMapping=Is;Rt.toneMappingExposure=1.42;var tn=new li,wn=new fn(62,1,.05,900),ir=new j(-.4,.15,-.9).normalize(),un=new Ps("#ffb878",4.4);un.position.copy(ir).multiplyScalar(50);tn.add(un,un.target);tn.environmentIntensity=.8;tn.fog=new fs("#caa081",.0052);tn.fog.color.setRGB(.66,.55,.435);var ux=new kt,Yr=(i,e,t)=>new Promise((n,r)=>ux.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?Tt:Dt,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Rt.capabilities.getMaxAnisotropy()),n(s)},0,r)),Ff={value:new j(.5,.5,.5)},Nt=null,Dn=null;async function hx(){Nt=await df(Rt,ir,"quai/nuages.webp?v=1"),tn.add(Nt.voute);let i=performance.now(),e=0;for(;!Nt.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Of(),Dn=await mf("quai/vagues.webp?v=1",ir,Nt,Vl[Kr.get("mer")]?Kr.get("mer"):"clapot"),tn.add(Dn.mer),await fx()}var mn=null,Bf={value:0};async function fx(){let i=[0,1,2,3,4,5].map(()=>new j),e=new Uint16Array(2560*4),t=16;for(let h=0;h<t;h++){let b=(h+.5)/t,R=b*b*Math.PI/2,S=Math.cos(R)*b*Math.PI/t*2*Math.PI/160;Rt.readRenderTargetPixels(Nt.cible,0,Math.floor(b*896),2560,1,e);for(let P=0;P<2560;P+=16){let E=(P/2560-.5)*2*Math.PI,m=[Math.sin(E)*Math.cos(R),0,Math.sin(R),0,-Math.cos(E)*Math.cos(R),0],w=[0,1,2].map(O=>Ii.fromHalfFloat(e[P*4+O])*S);m[1]=-m[0],m[5]=-m[4];for(let O=0;O<6;O++)m[O]>0&&(i[O].x+=w[0]*m[O],i[O].y+=w[1]*m[O],i[O].z+=w[2]*m[O])}}let n=new j(.17,.135,.105);for(let h of[0,1,4,5])i[h].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let h of i)h.multiplyScalar(1.02);mn=await yf(Rt,ir,{coque:Kr.get("coque"),cube:i}),Rt.shadowMap.enabled=!0,Rt.shadowMap.type=Ki,Rt.shadowMap.autoUpdate=!1,Rt.shadowMap.needsUpdate=!0;let r=new j(24,3,0);un.target.position.copy(r),un.position.copy(r).addScaledVector(ir,140),un.updateMatrixWorld(),un.target.updateMatrixWorld();let s=new ut().lookAt(un.position,r,new j(0,1,0)).setPosition(un.position).invert(),o=new j(1e9,1e9,1e9),c=o.clone().negate(),a=new j;for(let h of[[-13,75,-1.5,22,-18,1],[nr?-64:-24,46,0,5,0,35]])for(let b=0;b<8;b++)a.set(h[b&1],h[2+(b>>1&1)],h[4+(b>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=un.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),un.shadow.mapSize.set(2048,1024),un.shadow.bias=-6e-4,un.shadow.normalBias=.05,un.shadow.radius=2.2,un.castShadow=!0,tn.traverse(h=>{h.isMesh&&h.material.isMeshStandardMaterial&&(h.receiveShadow=!0)});let u=new li,p=new jt({side:Wt,depthWrite:!1,vertexShader:Nt.dome.vertexShader,fragmentShader:Nt.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Nt.carte},b:{value:Nt.carte},f:{value:1},s:{value:ir}}}),f=new qe(Nt.voute.geometry,p);u.add(f);let g=new qe(new yt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Qt({color:new Xe().setRGB(.17,.135,.105)}));u.add(g);let v=Rt.toneMapping;Rt.toneMapping=0;let T=new er(Rt),x=T.fromScene(u,0,.1,900,{size:128}).texture;mn.vitres.material.envMap=x,mn.vitres.material.envMapIntensity=1.25,tn.add(mn.G),Bf.value=1,Dn&&(Dn.m.uniforms.bat.value=1),Rt.toneMapping=v,T.dispose();{let h=await Yr("grain_b",0,$t),b=Kr.get("fond")||"g";b>"f"?vi.add(await Cf({mat:Wr,cube:i,brume:_i,grain:h})):vi.add(await Mf(b==="b"?"b":"a",{leger:xi,cube:i,pieces:mn.pieces.material,brume:_i,grain:h,sansCloture:b>"b",sansRoute:b>"c",sansPins:b>"d",sansVille:b>"e"})),b>"e"&&vi.add(await Rf({mat:Wr,cube:i,brume:_i,grain:h})),b>"d"&&vi.add(await Tf({mat:Wr,leger:xi,cube:i,brume:_i,grain:h,temps:Zr})),b>"c"&&vi.add(await Af({leger:xi,cube:i,brume:_i,usure:mn.cq,grain:h})),b>"b"&&vi.add(await Sf({leger:xi,cube:i,usure:mn.cq,grain:h})),tn.add(vi),vi.add(await Pf({mat:Wr,cube:i,brume:_i,grain:h})),nr&&(Fi=await Lf({mat:Wr,cube:i,brume:_i,grain:h,temps:Zr,pile:mn.pile}),tn.add(Fi),Dn&&(Dn.m.uniforms.gau.value=1,Dn.m.uniforms.dig.value.forEach((R,S)=>R.set(...Ui[S])))),Rt.shadowMap.needsUpdate=!0}}function Of(){let i=new li,e=new jt({side:Wt,depthWrite:!1,vertexShader:Nt.dome.vertexShader,fragmentShader:Nt.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:ir}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Nt.carte;let t=new qe(Nt.voute.geometry,e);i.add(t);let n=Rt.toneMapping;Rt.toneMapping=0;let r=new er(Rt),s=r.fromScene(i,0,.1,900,{size:512});Rt.toneMapping=n,tn.environment=s.texture,r.dispose();let o=new j,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,p=u*u*Math.PI/2,f=Math.sin(p)*Math.cos(p)*u*Math.PI/a*2*Math.PI/160;Rt.readRenderTargetPixels(Nt.cible,0,Math.floor(u*896),2560,1,c);for(let g=0;g<2560;g+=16)o.x+=Ii.fromHalfFloat(c[g*4])*f,o.y+=Ii.fromHalfFloat(c[g*4+1])*f,o.z+=Ii.fromHalfFloat(c[g*4+2])*f}Ff.value.copy(o).multiplyScalar(tn.environmentIntensity),window.__irr=o}var dx={get value(){return Nt?Nt.dome.uniforms.a.value:null}},px={get value(){return Nt?Nt.dome.uniforms.b.value:null}},mx={get value(){return Nt?Nt.dome.uniforms.f.value:0}},_i=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:dx,cb:px,cf:mx}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},nr=!Kr.has("sans"),Fi=null,Xl=(Kr.get("fond")||"g")>"c"?33.76:1500;async function gx(){let[i,e,t,n,r]=await Promise.all([Yr("sol",1,Ht),Yr("relief",0,Ht),Yr("masque",0,Ht),Yr("grain_b",0,$t),Yr("grain_c",0,$t)]),s=nr?new yt(1592,Xl):new yt(3e3,Xl);s.rotateX(-Math.PI/2),s.translate(nr?704:0,0,Xl/2);let o=s.attributes.uv,c=s.attributes.position;for(let x=0;x<c.count;x++)o.setXY(x,(c.getX(x)+20)/40,1-c.getZ(x)/33);let a=new xt({map:i,roughness:.9,metalness:0});a.onBeforeCompile=x=>{Object.assign(x.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Zr,uIrr:Ff,uBat:Bf}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),_i(x)},tn.add(new qe(s,a));let l=[],u=[],p=[],f=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let x=0;x<=1;x++)for(let[h,b]of f)l.push(x?1500:nr?-92:-1500,b,h),p.push(((x?1500:nr?-92:-1500)+20)/40,1-Math.min(1.1,.02-b*.5)/33);let g=f.length;for(let x=0;x<g-1;x++)u.push(x,x+1,g+x,g+x,x+1,g+x+1);let v=new at;v.setAttribute("position",new $e(new Float32Array(l),3)),v.setAttribute("uv",new $e(new Float32Array(p),2)),v.setIndex(u),v.computeVertexNormals();let T=new xt({map:i,roughness:.85,side:2});T.onBeforeCompile=x=>_i(x),tn.add(new qe(v,T))}var Zr={value:0},Mt={x:0,z:28,a:0,b:-.16,vx:0,vz:0},$r={},Df=0,lc=yi("manche"),zf=yi("bout");function xx(i,e){$r[i.pointerId]=e}Jr.addEventListener("pointerdown",i=>{Jr.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values($r).some(t=>t.g);xx(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(lc.style.left=i.clientX-58+"px",lc.style.top=i.clientY-58+"px",lc.classList.add("on")),yi("mot").classList.remove("on")});Jr.addEventListener("pointermove",i=>{let e=$r[i.pointerId];if(e&&(e.g||(Mt.a-=(i.clientX-e.x)*.0052,Mt.b=Math.max(-1.35,Math.min(.55,Mt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));zf.style.transform=`translate(${t*s}px,${n*s}px)`}});var Gf=i=>{let e=$r[i.pointerId];e&&e.g&&(lc.classList.remove("on"),zf.style.transform=""),delete $r[i.pointerId]};Jr.addEventListener("pointerup",Gf);Jr.addEventListener("pointercancel",Gf);var bn=Math.min(2,devicePixelRatio||1);function Ks(){Rt.setPixelRatio(bn),Rt.setSize(innerWidth,innerHeight,!1),wn.aspect=innerWidth/innerHeight,wn.fov=innerHeight>innerWidth?66:52,wn.updateProjectionMatrix()}addEventListener("resize",Ks);Ks();var vi=new Et;function vx(){let i=wn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*wn.aspect),t=Math.abs(Mt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(Mt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;vi.visible=o,mn&&(mn.G.visible=c||Mt.z<4),Dn&&(Dn.mer.visible=c)}function Kl(i){let e=0,t=0;for(let u of Object.values($r))if(u.g){let p=u.x-u.x0,f=u.y-u.y0,g=Math.hypot(p,f);if(g>6){let v=Math.min(1,(g-6)/40)/g;e=p*v,t=f*v}}let n=Math.cos(Mt.a),r=Math.sin(Mt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s,a=1-Math.exp(-i*9);if(Mt.vx+=(o-Mt.vx)*a,Mt.vz+=(c-Mt.vz)*a,Mt.x=Math.max(nr?-19.9:-19.5,Math.min(19.5,Mt.x+Mt.vx*i)),Mt.z=Math.max(.45,Math.min(32.5,Mt.z+Mt.vz*i)),mn)for(let u of mn.BO){let p=Mt.x-u,f=Mt.z-.78,g=Math.hypot(p,f)||.001;g<.72&&(Mt.x=u+p/g*.72,Mt.z=Math.max(.45,.78+f/g*.72))}let l=Math.hypot(Mt.vx,Mt.vz);Df+=l*i*4.3,wn.position.set(Mt.x,1.66+Math.sin(Df*2)*.012*Math.min(1,l),Mt.z),wn.rotation.set(Mt.b,Mt.a,0,"YXZ"),window.__pret&&vx()}var Nf=0,qs=0,Ys=0,uc=0,Zs=0,fc=!1,hc=5,Xs=0,Yl=3,Uf=bn,ql=Math.min(1.15,bn);function kf(i){if(Yl>0){Yl--;return}Xs>0&&Xs--,i<53?(Zs=0,++uc>1&&(uc=0,Xs>0?(hc=Math.min(600,hc*4),Xs=0,bn=Math.max(ql,bn-.1),Ks()):fc?bn>ql&&(bn=Math.max(ql,bn-.2),Ks()):fc=!0)):(uc=0,i>=57&&bn<Uf-.01?++Zs>=hc&&(Zs=0,Xs=5,bn=Math.min(Uf,bn+.1),Ks()):Zs=0)}document.addEventListener("visibilitychange",()=>{Yl=2,uc=Zs=qs=Ys=0});function Jl(i){let e=(i-Nf)/1e3||0,t=Math.min(.05,e);if(Nf=i,Zr.value+=t,Kl(t),Fi&&Fi.userData.vit(Zr.value,wn),Dn&&(Dn.m.uniforms.t.value=Zr.value),Nt&&(Nt.avance(t),(!fc||qs&1)&&Nt.carreau()),Rt.render(tn,wn),e<1&&(qs++,Ys+=e),Ys>1){let n=qs/Ys;yi("ips").textContent=Math.round(n)+" images/s \xB7 "+bn.toFixed(1),kf(n),qs=Ys=0}Zl||requestAnimationFrame(Jl)}var Zl=0;Promise.all([gx(),hx()]).then(()=>{Kl(0),Rt.render(tn,wn),Fi&&(Fi.userData.allege(),cc(mn.pieces)),yi("mot").classList.add("on"),setTimeout(()=>yi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(Jl)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();yi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",yi("mot").classList.add("on")});window.__q={bat:()=>mn,regle(i){return kf(i),[+bn.toFixed(2),fc,hc]},mer:()=>Dn,J:Mt,cam:wn,ciel:()=>Nt,sc:tn,so:un,gl:Rt,ambiance:Of,voir(i,e,t,n){Zl=1,Object.assign(Mt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),Kl(0),Fi&&Fi.userData.vit(2.5,wn),Rt.render(tn,wn)},info:Rt.info,reprend(){Zl=0,requestAnimationFrame(Jl)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
