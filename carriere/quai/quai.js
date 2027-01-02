var kh=0,Bl=1,Vh=2;var rr=1,Hh=2,Jr=3,zi=0,Zt=1,qt=2,_i=0,Kr=1,yi=2,Ol=3,zl=4,Wh=5;var sr=100,qh=101,Xh=102,Yh=103,Zh=104,$h=200,Jh=201,Kh=202,Qh=203,Gl=204,kl=205,jh=206,ef=207,tf=208,nf=209,rf=210,sf=211,of=212,af=213,cf=214,ra=0,sa=1,oa=2,Ir=3,aa=4,ca=5,la=6,ua=7,Oa=0,lf=1,uf=2,ei=0,Vl=1,Hl=2,Wl=3,ql=4,Xl=5,Js=6,Yl=7,Al="attached",hf="detached",Zl=300,Mi=301,Gi=302,Ks=303,Qs=304,nn=1e3,Cn=1001,Yt=1002,Gt=1003,za=1004;var $l=1005;var Wt=1006,ff=1007;var bi=1008;var sn=1009,Jl=1010,Kl=1011,Qr=1012,Ga=1013,Xn=1014,fn=1015,An=1016,ka=1017,Va=1018,or=1020,Ql=35902,jl=35899,eu=1021,tu=1022,yn=1023,Kn=1026,ti=1027,jr=1028,Ha=1029,ki=1030,Wa=1031;var qa=1033,js=33776,eo=33777,to=33778,no=33779,Xa=35840,Ya=35841,Za=35842,$a=35843,Ja=36196,Ka=37492,Qa=37496,ja=37488,ec=37489,io=37490,tc=37491,nc=37808,ic=37809,rc=37810,sc=37811,oc=37812,ac=37813,cc=37814,lc=37815,uc=37816,hc=37817,fc=37818,dc=37819,pc=37820,mc=37821,gc=36492,xc=36494,vc=36495,_c=36283,yc=36284,ro=36285,Mc=36286;var As=2300,ha=2301,ta=2302,Tl=2303,El=2400,Rl=2401,Cl=2402;var df=3200;var so=0,pf=1,Ut="",yt="srgb",Ts="srgb-linear",Es="linear",Et="srgb";var na=7680;var mf=519,gf=512,xf=513,vf=514,nu=515,_f=516,yf=517,iu=518,ru=519,Mf=35044;var su="300 es",Pn=2e3,Lr=2001;function tp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var np={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(np.Float16Array=Float16Array);function ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=Dr("canvas");return i.style.display="block",i}var ju={},Nr=null;function ou(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function Sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Sf(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Sf(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in ju||(ju[e]=!0,nt(...i))}function wf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Af={[ra]:ra,[oa]:la,[aa]:aa,[Ir]:ca,[sa]:sa,[la]:oa,[ua]:ua,[ca]:Ir},Qn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jc=Math.PI/180,fa=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function rp(i,e){return(i%e+e)%e}function Kc(i,e,t){return(1-t)*i+t*e}function bc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function op(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],d=s[o+1],v=s[o+2],T=s[o+3];if(f!==T||a!==h||l!==d||u!==v){let x=a*h+l*d+u*v+f*T;x<0&&(h=-h,d=-d,v=-v,T=-T,x=-x);let m=1-c;if(x<.9995){let b=Math.acos(x),I=Math.sin(b);m=Math.sin(m*b)/I,c=Math.sin(c*b)/I,a=a*m+h*c,l=l*m+d*c,u=u*m+v*c,f=f*m+T*c}else{a=a*m+h*c,l=l*m+d*c,u=u*m+v*c,f=f*m+T*c;let b=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=b,l*=b,u*=b,f*=b}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],d=s[o+2],v=s[o+3];return e[t]=c*v+u*f+a*d-l*h,e[t+1]=a*v+u*h+l*f-c*d,e[t+2]=l*v+u*d+c*h-a*f,e[t+3]=u*v-c*f-a*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),d=a(r/2),v=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"YXZ":this._x=h*u*f+l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"ZXY":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f-h*d*v;break;case"ZYX":this._x=h*u*f-l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f+h*d*v;break;case"YZX":this._x=h*u*f+l*d*v,this._y=l*d*f+h*u*v,this._z=l*u*v-h*d*f,this._w=l*u*f-h*d*v;break;case"XZY":this._x=h*u*f-l*d*v,this._y=l*d*f-h*u*v,this._z=l*u*v+h*d*f,this._w=l*u*f+h*d*v;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-a)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>c&&n>f){let d=2*Math.sqrt(1+n-c-f);this._w=(u-a)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(c>f){let d=2*Math.sqrt(1+c-n-f);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(a+u)/d}else{let d=2*Math.sqrt(1+f-n-c);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(a+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new oe,eh=new bt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],d=n[5],v=n[8],T=r[0],x=r[3],m=r[6],b=r[1],I=r[4],g=r[7],N=r[2],P=r[5],p=r[8];return s[0]=o*T+c*b+a*N,s[3]=o*x+c*I+a*P,s[6]=o*m+c*g+a*p,s[1]=l*T+u*b+f*N,s[4]=l*x+u*I+f*P,s[7]=l*m+u*g+f*p,s[2]=h*T+d*b+v*N,s[5]=h*x+d*I+v*P,s[8]=h*m+d*g+v*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,d=l*s-o*a,v=t*f+n*h+r*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/v;return e[0]=f*T,e[1]=(r*l-u*n)*T,e[2]=(c*n-r*o)*T,e[3]=h*T,e[4]=(u*t-r*a)*T,e[5]=(r*s-c*t)*T,e[6]=d*T,e[7]=(n*a-l*t)*T,e[8]=(o*t-n*s)*T,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new at,th=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=Pr(r.r),r.g=Pr(r.g),r.b=Pr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ut?Es:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:e,whitePoint:n,transfer:Es,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var mt=ap();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Pr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,da=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Dr("canvas")),mr.width=e.width,mr.height=e.height;let r=mr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cp=0,Ur=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(el(r[o].image)):s.push(el(r[o]))}else s=el(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?da.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var lp=0,tl=new oe,hn=class i extends Qn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=Wt,o=bi,c=yn,a=sn,l=i.DEFAULT_ANISOTROPY,u=Ut){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=ar(),this.name="",this.source=new Ur(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case Yt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case Yt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Zl;hn.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],d=a[5],v=a[9],T=a[2],x=a[6],m=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-T)<.01&&Math.abs(v-x)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+T)<.1&&Math.abs(v+x)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(l+1)/2,g=(d+1)/2,N=(m+1)/2,P=(u+h)/4,p=(f+T)/4,y=(v+x)/4;return I>g&&I>N?I<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(I),r=P/n,s=p/n):g>N?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=P/r,s=y/r):N<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(N),n=p/s,r=y/s),this.set(n,r,s,t),this}let b=Math.sqrt((x-v)*(x-v)+(f-T)*(f-T)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(x-v)/b,this.y=(f-T)/b,this.z=(h-u)/b,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pa=class extends Qn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new hn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ur(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tr=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fr=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,d,v,T,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,d,v,T,x)}set(e,t,n,r,s,o,c,a,l,u,f,h,d,v,T,x){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=r,m[1]=s,m[5]=o,m[9]=c,m[13]=a,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=v,m[11]=T,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/gr.setFromMatrixColumn(e,0).length(),s=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*f,v=c*u,T=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=d+v*l,t[5]=h-T*l,t[9]=-c*a,t[2]=T-h*l,t[6]=v+d*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,d=a*f,v=l*u,T=l*f;t[0]=h+T*c,t[4]=v*c-d,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=d*c-v,t[6]=T+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,d=a*f,v=l*u,T=l*f;t[0]=h-T*c,t[4]=-o*f,t[8]=v+d*c,t[1]=d+v*c,t[5]=o*u,t[9]=T-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,d=o*f,v=c*u,T=c*f;t[0]=a*u,t[4]=v*l-d,t[8]=h*l+T,t[1]=a*f,t[5]=T*l+h,t[9]=d*l-v,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,d=o*l,v=c*a,T=c*l;t[0]=a*u,t[4]=T-h*f,t[8]=v*f+d,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=d*f+v,t[10]=h-T*f}else if(e.order==="XZY"){let h=o*a,d=o*l,v=c*a,T=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+T,t[5]=o*u,t[9]=d*f-v,t[2]=v*f-d,t[6]=c*u,t[10]=T*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,hp)}lookAt(e,t,n){let r=this.elements;return Mn.subVectors(e,t),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Pi.crossVectors(n,Mn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Pi.crossVectors(n,Mn)),Pi.normalize(),wo.crossVectors(Mn,Pi),r[0]=Pi.x,r[4]=wo.x,r[8]=Mn.x,r[1]=Pi.y,r[5]=wo.y,r[9]=Mn.y,r[2]=Pi.z,r[6]=wo.z,r[10]=Mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],d=n[13],v=n[2],T=n[6],x=n[10],m=n[14],b=n[3],I=n[7],g=n[11],N=n[15],P=r[0],p=r[4],y=r[8],R=r[12],A=r[1],B=r[5],W=r[9],Z=r[13],se=r[2],C=r[6],H=r[10],K=r[14],k=r[3],J=r[7],j=r[11],X=r[15];return s[0]=o*P+c*A+a*se+l*k,s[4]=o*p+c*B+a*C+l*J,s[8]=o*y+c*W+a*H+l*j,s[12]=o*R+c*Z+a*K+l*X,s[1]=u*P+f*A+h*se+d*k,s[5]=u*p+f*B+h*C+d*J,s[9]=u*y+f*W+h*H+d*j,s[13]=u*R+f*Z+h*K+d*X,s[2]=v*P+T*A+x*se+m*k,s[6]=v*p+T*B+x*C+m*J,s[10]=v*y+T*W+x*H+m*j,s[14]=v*R+T*Z+x*K+m*X,s[3]=b*P+I*A+g*se+N*k,s[7]=b*p+I*B+g*C+N*J,s[11]=b*y+I*W+g*H+N*j,s[15]=b*R+I*Z+g*K+N*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],d=e[14],v=e[3],T=e[7],x=e[11],m=e[15],b=a*d-l*h,I=c*d-l*f,g=c*h-a*f,N=o*d-l*u,P=o*h-a*u,p=o*f-c*u;return t*(T*b-x*I+m*g)-n*(v*b-x*N+m*P)+r*(v*I-T*N+m*p)-s*(v*g-T*P+x*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],d=e[11],v=e[12],T=e[13],x=e[14],m=e[15],b=t*c-n*o,I=t*a-r*o,g=t*l-s*o,N=n*a-r*c,P=n*l-s*c,p=r*l-s*a,y=u*T-f*v,R=u*x-h*v,A=u*m-d*v,B=f*x-h*T,W=f*m-d*T,Z=h*m-d*x,se=b*Z-I*W+g*B+N*A-P*R+p*y;if(se===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/se;return e[0]=(c*Z-a*W+l*B)*C,e[1]=(r*W-n*Z-s*B)*C,e[2]=(T*p-x*P+m*N)*C,e[3]=(h*P-f*p-d*N)*C,e[4]=(a*A-o*Z-l*R)*C,e[5]=(t*Z-r*A+s*R)*C,e[6]=(x*g-v*p-m*I)*C,e[7]=(u*p-h*g+d*I)*C,e[8]=(o*W-c*A+l*y)*C,e[9]=(n*A-t*W-s*y)*C,e[10]=(v*P-T*g+m*b)*C,e[11]=(f*g-u*P-d*b)*C,e[12]=(c*R-o*B-a*y)*C,e[13]=(t*B-n*R+r*y)*C,e[14]=(T*I-v*N-x*b)*C,e[15]=(u*N-f*I+h*b)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,d=s*u,v=s*f,T=o*u,x=o*f,m=c*f,b=a*l,I=a*u,g=a*f,N=n.x,P=n.y,p=n.z;return r[0]=(1-(T+m))*N,r[1]=(d+g)*N,r[2]=(v-I)*N,r[3]=0,r[4]=(d-g)*P,r[5]=(1-(h+m))*P,r[6]=(x+b)*P,r[7]=0,r[8]=(v+I)*p,r[9]=(x-b)*p,r[10]=(1-(h+T))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(r[0],r[1],r[2]).length(),c=gr.set(r[4],r[5],r[6]).length(),a=gr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bn.copy(this);let l=1/o,u=1/c,f=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),d=(n+r)/(n-r),v,T;if(a)v=s/(o-s),T=o*s/(o-s);else if(c===Pn)v=-(o+s)/(o-s),T=-2*o*s/(o-s);else if(c===Lr)v=-o/(o-s),T=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),d=-(n+r)/(n-r),v,T;if(a)v=1/(o-s),T=o/(o-s);else if(c===Pn)v=-2/(o-s),T=-(o+s)/(o-s);else if(c===Lr)v=-1/(o-s),T=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=v,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new oe,Bn=new je,up=new oe(0,0,0),hp=new oe(1,1,1),Pi=new oe,wo=new oe,Mn=new oe,ih=new je,rh=new bt,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,d),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,d));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fp=0,sh=new oe,xr=new bt,ci=new je,Ao=new oe,ps=new oe,dp=new oe,pp=new bt,oh=new oe(1,0,0),ah=new oe(0,1,0),ch=new oe(0,0,1),lh={type:"added"},mp={type:"removed"},vr={type:"childadded",child:null},nl={type:"childremoved",child:null},il=!0,rl=!0,vn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new In,n=new bt,r=new oe(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new at}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=il,this.matrixWorldAutoUpdate=rl,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(ah,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(ah,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ps,Ao,this.up):ci.lookAt(Ao,ps,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),xr.setFromRotationMatrix(ci),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),vr.child=e,this.dispatchEvent(vr),vr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,e,dp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ps,pp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),d=o(e.animations),v=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl=e}};vn.DEFAULT_UP=new oe(0,1,0);var gt=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},gp={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let T of e.hand.values()){let x=t.getJointPose(T,n),m=this._getHandJoint(l,T);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,v=.005;l.inputState.pinching&&h>d+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(gp)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new gt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},$i={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mt.workingColorSpace){if(e=rp(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=sl(o,s,e+1/3),this.g=sl(o,s,e),this.b=sl(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Pr(e.r),this.g=Pr(e.g),this.b=Pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return mt.workingToColorSpace(un.copy(this),e),Math.round(ht(un.r*255,0,255))*65536+Math.round(ht(un.g*255,0,255))*256+Math.round(ht(un.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(un.copy(this),t);let n=un.r,r=un.g,s=un.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=yt){mt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL($i),On.s===0&&(On.h=$i.h),$i.s===0&&($i.h=On.h);let n=Kc(On.h,$i.h,t),r=Kc(On.s,$i.s,t),s=Kc(On.l,$i.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Xe;Xe.NAMES=Tf;var Cs=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new oe,li=new oe,ol=new oe,ui=new oe,_r=new oe,yr=new oe,uh=new oe,al=new oe,cl=new oe,ll=new oe,ul=new vt,hl=new vt,fl=new vt,Ps=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),li.subVectors(n,t),ol.subVectors(e,t);let o=zn.dot(zn),c=zn.dot(li),a=zn.dot(ol),l=li.dot(li),u=li.dot(ol),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,d=(l*a-c*u)*h,v=(o*u-c*a)*h;return s.set(1-d-v,v,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,ui)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ui.x),a.addScaledVector(o,ui.y),a.addScaledVector(c,ui.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return ul.setScalar(0),hl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ul,s.x),o.addScaledVector(hl,s.y),o.addScaledVector(fl,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),li.subVectors(e,t),zn.cross(li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;_r.subVectors(r,n),yr.subVectors(s,n),al.subVectors(e,n);let a=_r.dot(al),l=yr.dot(al);if(a<=0&&l<=0)return t.copy(n);cl.subVectors(e,r);let u=_r.dot(cl),f=yr.dot(cl);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(_r,o);ll.subVectors(e,s);let d=_r.dot(ll),v=yr.dot(ll);if(v>=0&&d<=v)return t.copy(s);let T=d*l-a*v;if(T<=0&&l>=0&&v<=0)return c=l/(l-v),t.copy(n).addScaledVector(yr,c);let x=u*v-d*f;if(x<=0&&f-u>=0&&d-v>=0)return uh.subVectors(s,r),c=(f-u)/(f-u+(d-v)),t.copy(r).addScaledVector(uh,c);let m=1/(x+T+h);return o=T*m,c=h*m,t.copy(n).addScaledVector(_r,o).addScaledVector(yr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),To.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),To.copy(n.boundingBox)),To.applyMatrix4(e.matrixWorld),this.union(To)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ms),Eo.subVectors(this.max,ms),Mr.subVectors(e.a,ms),br.subVectors(e.b,ms),Sr.subVectors(e.c,ms),!dl(xp,Mr,br,Sr,Eo)))return!1;Ii.subVectors(br,Mr),Li.subVectors(Sr,br),Ji.subVectors(Mr,Sr);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Ji.z,Ji.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Ji.z,0,-Ji.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Ji.y,Ji.x,0];return dl(t,Mr,br,Sr,Eo)?(Ro.crossVectors(Ii,Li),t=[Ro.x,Ro.y,Ro.z],dl(t,Mr,br,Sr,Eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Gn=new oe,To=new Vn,Mr=new oe,br=new oe,Sr=new oe,Ii=new oe,Li=new oe,Ji=new oe,ms=new oe,Eo=new oe,Ro=new oe,Ki=new oe,xp=[1,0,0,0,1,0,0,0,1];function dl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ki.fromArray(i,s);let c=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),a=e.dot(Ki),l=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Xt=new oe,Co=new Pe,vp=0,Ze=class extends Qn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):op(e,this.array)}};var Or=class extends Ze{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends Ze{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends Ze{constructor(e,t,n){super(new Float32Array(e),t,n)}},_p=new Vn,gs=new oe,pl=new oe,Hn=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_p.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gs.subVectors(e,this.center);let t=gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(gs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gs.copy(e.center).add(pl)),this.expandByPoint(gs.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yp=0,Rn=new je,ml=new vn,wr=new oe,bn=new Vn,xs=new Vn,Zn=new oe,Po=new oe,Io=new oe,st=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?zr:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];bn.setFromBufferAttribute(s),this.morphTargetsRelative?(Po.addVectors(this.boundingBox.min,bn.min),Io.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Po),this.boundingBox.expandByPoint(Io)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(bn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];xs.setFromBufferAttribute(c),this.morphTargetsRelative?(Po.addVectors(bn.min,xs.min),Io.addVectors(bn.max,xs.max),bn.expandByPoint(Po),bn.expandByPoint(Io)):(bn.expandByPoint(xs.min),bn.expandByPoint(xs.max))}bn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Zn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Zn));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Zn.fromBufferAttribute(c,l),a&&(wr.fromBufferAttribute(e,l),Zn.add(wr)),r=Math.max(r,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)c[R]=new oe,a[R]=new oe;let u=new oe,f=new oe,h=new oe,d=new Pe,v=new Pe,T=new Pe,x=new oe,m=new oe;function b(R,A,B){l[R]=l[A]=l[B]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,A),h.fromBufferAttribute(n,B),d.fromBufferAttribute(s,R),v.fromBufferAttribute(s,A),T.fromBufferAttribute(s,B),f.sub(u),h.sub(u),v.sub(d),T.sub(d);let W=1/(v.x*T.y-T.x*v.y);isFinite(W)&&(x.copy(f).multiplyScalar(T.y).addScaledVector(h,-v.y).multiplyScalar(W),m.copy(h).multiplyScalar(v.x).addScaledVector(f,-T.x).multiplyScalar(W),c[R].add(x),c[A].add(x),c[B].add(x),a[R].add(m),a[A].add(m),a[B].add(m))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let R=0,A=I.length;R<A;++R){let B=I[R],W=B.start,Z=B.count;for(let se=W,C=Math.min(e.count,W+Z);se<C;se+=3)b(e.getX(se+0),e.getX(se+1),e.getX(se+2))}let g=new oe,N=new oe,P=new oe,p=new oe;function y(R){P.fromBufferAttribute(r,R),p.copy(P);let A=c[R];g.copy(A),g.sub(P.multiplyScalar(P.dot(A))).normalize(),g.lengthSq()===0&&(Math.abs(p.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(p,g).normalize()),N.crossVectors(p,A);let W=N.dot(a[R])<0?-1:1;o.setXYZW(R,g.x,g.y,g.z,W)}for(let R=0,A=n.count;R<A;++R)l[R]&&y(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ze(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let r=new oe,s=new oe,o=new oe,c=new oe,a=new oe,l=new oe,u=new oe,f=new oe;if(e)for(let h=0,d=e.count;h<d;h+=3){let v=e.getX(h+0),T=e.getX(h+1),x=e.getX(h+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,T),o.fromBufferAttribute(t,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,v),a.fromBufferAttribute(n,T),l.fromBufferAttribute(n,x),c.add(u),a.add(u),l.add(u),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(T,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),d=0,v=0;for(let T=0,x=a.length;T<x;T++){c.isInterleavedBufferAttribute?d=a[T]*c.data.stride+c.offset:d=a[T]*u;for(let m=0;m<u;m++)h[v++]=l[d++]}return new Ze(h,u,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],d=e(h,n);a.push(d)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let d=l[f];u.push(d.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new oe,Mp=new oe,bp=new at,kn=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gl.subVectors(n,t).cross(Mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bp.getNormalMatrix(e),r=this.coplanarPoint(gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sp=0,jn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Kr,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=kl,this.blendEquation=sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new oe,xl=new oe,Lo=new oe,Do=new oe,Gr=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Do.copy(this.origin).sub(xl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),c=Do.dot(this.direction),a=-Do.dot(Lo),l=Do.lengthSq(),u=Math.abs(1-o*o),f,h,d,v;if(u>0)if(f=o*a-c,h=o*c-a,v=s*u,f>=0)if(h>=-v)if(h<=v){let T=1/u;f*=T,h*=T,d=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;else h<=-v?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),d=-f*f+h*(h+2*a)+l):h<=v?(f=0,h=Math.min(Math.max(-s,-a),s),d=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),d=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),d=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(xl).addScaledVector(Lo,h),d}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),r=fi.dot(fi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,d=e.z-o.z,v=t.x-o.x,T=t.y-o.y,x=t.z-o.z,m=n.x-o.x,b=n.y-o.y,I=n.z-o.z,g=Math.abs(a),N=Math.abs(l),P=Math.abs(u),p,y,R,A,B,W,Z,se,C,H,K,k;if(g>=N&&g>=P?(R=a,W=f,C=v,k=m,a>=0?(p=l,y=u,A=h,B=d,Z=T,se=x,H=b,K=I):(p=u,y=l,A=d,B=h,Z=x,se=T,H=I,K=b)):N>=P?(R=l,W=h,C=T,k=b,l>=0?(p=u,y=a,A=d,B=f,Z=x,se=v,H=I,K=m):(p=a,y=u,A=f,B=d,Z=v,se=x,H=m,K=I)):(R=u,W=d,C=x,k=I,u>=0?(p=a,y=l,A=f,B=h,Z=v,se=T,H=m,K=b):(p=l,y=a,A=h,B=f,Z=T,se=v,H=b,K=m)),R===0)return null;let J=p/R,j=y/R,X=1/R,$=A-J*W,re=B-j*W,F=Z-J*C,Y=se-j*C,te=H-J*k,he=K-j*k,O=te*Y-he*F,w=$*he-re*te,z=F*re-Y*$;if(r){if(O<0||w<0||z<0)return null}else if((O<0||w<0||z<0)&&(O>0||w>0||z>0))return null;let D=O+w+z;if(D===0)return null;let G=X*(O*W+w*C+z*k);return(D>0?G<0:G>0)?null:this.at(G/D,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends jn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Oa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hh=new je,Qi=new Gr,No=new Hn,fh=new oe,Uo=new oe,Fo=new oe,Bo=new oe,dh=new oe,ph=new oe,mh=new oe,Oo=new Pe,zo=new Pe,Go=new Pe,vl=new vt,ko=new vt,gh=new oe,Vo=new oe,Ve=class extends vn{constructor(e=new st,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){ko.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(vl.fromBufferAttribute(o[l],t),c?ko.addScaledVector(vl,f):ko.addScaledVector(vl.sub(n),f))}n.add(ko)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),Qi.copy(e.ray).recast(e.near),!(No.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(No,fh)===null||Qi.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(hh.copy(s).invert(),Qi.copy(e.ray).applyMatrix4(hh),!(n.boundingBox!==null&&Qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,d=s.drawRange;if(c!==null)if(Array.isArray(o))for(let v=0,T=h.length;v<T;v++){let x=h[v],m=o[x.materialIndex],b=Math.max(x.start,d.start),I=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let g=b,N=I;g<N;g+=3){let P=c.getX(g),p=c.getX(g+1),y=c.getX(g+2);r=Ho(this,m,e,n,l,u,f,P,p,y),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),T=Math.min(c.count,d.start+d.count);for(let x=v,m=T;x<m;x+=3){let b=c.getX(x),I=c.getX(x+1),g=c.getX(x+2);r=Ho(this,o,e,n,l,u,f,b,I,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,T=h.length;v<T;v++){let x=h[v],m=o[x.materialIndex],b=Math.max(x.start,d.start),I=Math.min(a.count,Math.min(x.start+x.count,d.start+d.count));for(let g=b,N=I;g<N;g+=3){let P=g,p=g+1,y=g+2;r=Ho(this,m,e,n,l,u,f,P,p,y),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let v=Math.max(0,d.start),T=Math.min(a.count,d.start+d.count);for(let x=v,m=T;x<m;x+=3){let b=x,I=x+1,g=x+2;r=Ho(this,o,e,n,l,u,f,b,I,g),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}};function wp(i,e,t,n,r,s,o,c){let a;if(e.side===Zt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===zi,c),a===null)return null;Vo.copy(c),Vo.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Vo);return l<t.near||l>t.far?null:{distance:l,point:Vo.clone(),object:i}}function Ho(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,Uo),i.getVertexAttribute("position",a,Fo),i.getVertexAttribute("position",l,Bo);let u=wp(i,e,t,n,Uo,Fo,Bo,gh);if(u){let f=new oe;Ps.getBarycoord(gh,Uo,Fo,Bo,f),r&&(i.getVertexAttribute("uv",c,Oo),i.getVertexAttribute("uv",a,zo),i.getVertexAttribute("uv",l,Go),u.uv=new Pe().addScaledVector(Oo,f.x).addScaledVector(zo,f.y).addScaledVector(Go,f.z)),s&&(i.getVertexAttribute("uv1",c,Oo),i.getVertexAttribute("uv1",a,zo),i.getVertexAttribute("uv1",l,Go),u.uv1=new Pe().addScaledVector(Oo,f.x).addScaledVector(zo,f.y).addScaledVector(Go,f.z)),o&&(i.getVertexAttribute("normal",c,dh),i.getVertexAttribute("normal",a,ph),i.getVertexAttribute("normal",l,mh),u.normal=new oe().addScaledVector(dh,f.x).addScaledVector(ph,f.y).addScaledVector(mh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new oe,materialIndex:0};Ps.getNormal(Uo,Fo,Bo,h.normal),u.face=h,u.barycoord=f}return u}var vs=new vt,xh=new vt,vh=new vt,_h=new vt,_s=new vt,Wo=new oe,_l=new Hn,yh=new je,yl=new Gr,Is=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Al,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingBox.expandByPoint(Wo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Wo),this.boundingSphere.expandByPoint(Wo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(r),e.ray.intersectsSphere(_l)!==!1&&(yh.copy(r).invert(),yl.copy(e.ray).applyMatrix4(yh),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(_s.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_s),n.x=_s.x,n.y=_s.y,n.z=_s.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xh.fromBufferAttribute(r.attributes.skinIndex,e),vh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(vs.copy(t),t.set(0,0,0,0)):(vs.set(t.x,t.y,t.z,1),t.set(0,0,0)),vs.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=vh.getComponent(s);if(o!==0){let c=xh.getComponent(s);_h.copy(vs).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(_h,o)}}return t.isVector4&&(t.w=vs.w),t.applyMatrix4(this.bindMatrixInverse)}},kr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vr=class extends hn{constructor(e=null,t=1,n=1,r,s,o,c,a,l=Gt,u=Gt,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mh=new je,Ap=new je,Ls=class i{constructor(e=[],t=[]){this.uuid=ar(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let c=e[s]?e[s].matrixWorld:Ap;Mh.multiplyMatrices(c,t[s]),Mh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vr(t,e,e,yn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(nt("Skeleton: No bone found with UUID:",s),o=new kr),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let c=n[r];e.boneInverses.push(c.toArray())}return e}},gi=class extends Ze{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ar=new je,bh=new je,qo=[],Sh=new Vn,Tp=new je,ys=new Ve,Ms=new Hn,on=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Tp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Sh.copy(e.boundingBox).applyMatrix4(Ar),this.boundingBox.union(Sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ar),Ms.copy(e.boundingSphere).applyMatrix4(Ar),this.boundingSphere.union(Ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ms.copy(this.boundingSphere),Ms.applyMatrix4(n),e.ray.intersectsSphere(Ms)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ar),bh.multiplyMatrices(n,Ar),ys.matrixWorld=bh,ys.raycast(e,qo);for(let o=0,c=qo.length;o<c;o++){let a=qo[o];a.instanceId=s,a.object=this,t.push(a)}qo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vr(new Float32Array(r*this.count),r,this.count,jr,fn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ji=new Hn,Ep=new Pe(.5,.5),Xo=new oe,Ni=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],d=s[7],v=s[8],T=s[9],x=s[10],m=s[11],b=s[12],I=s[13],g=s[14],N=s[15];if(r[0].setComponents(l-o,d-u,m-v,N-b).normalize(),r[1].setComponents(l+o,d+u,m+v,N+b).normalize(),r[2].setComponents(l+c,d+f,m+T,N+I).normalize(),r[3].setComponents(l-c,d-f,m-T,N-I).normalize(),n)r[4].setComponents(a,h,x,g).normalize(),r[5].setComponents(l-a,d-h,m-x,N-g).normalize();else if(r[4].setComponents(l-a,d-h,m-x,N-g).normalize(),t===Pn)r[5].setComponents(l+a,d+h,m+x,N+g).normalize();else if(t===Lr)r[5].setComponents(a,h,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){ji.center.set(0,0,0);let t=Ep.distanceTo(e.center);return ji.radius=.7071067811865476+t,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Xo.x=r.normal.x>0?e.max.x:e.min.x,Xo.y=r.normal.y>0?e.max.y:e.min.y,Xo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new je,ma=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];wh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Ni),n[r].setFromProjectionMatrix(wh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ni),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Hr=class extends jn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ah=new je,Pl=new Gr,Yo=new Hn,Zo=new oe,Ds=class extends vn{constructor(e=new st,t=new Hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yo.copy(n.boundingSphere),Yo.applyMatrix4(r),Yo.radius+=s,e.ray.intersectsSphere(Yo)===!1)return;Ah.copy(r).invert(),Pl.copy(e.ray).applyMatrix4(Ah);let c=s/r.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let v=h,T=d;v<T;v++){let x=l.getX(v);Zo.fromBufferAttribute(f,x),Th(Zo,x,a,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let v=h,T=d;v<T;v++)Zo.fromBufferAttribute(f,v),Th(Zo,v,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function Th(i,e,t,n,r,s,o){let c=Pl.distanceSqToPoint(i);if(c<t){let a=new oe;Pl.closestPointToPoint(i,a),a.applyMatrix4(n);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Ns=class extends hn{constructor(e=[],t=Mi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qt=class extends hn{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends hn{constructor(e,t,n=Xn,r,s,o,c=Gt,a=Gt,l,u=Kn,f=1){if(u!==Kn&&u!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ur(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Us=class extends xi{constructor(e,t=Xn,n=Mi,r,s,o=Gt,c=Gt,a,l=Kn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fs=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Rt=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,d=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,r,o,2),v("x","z","y",1,-1,e,n,-t,r,o,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function v(T,x,m,b,I,g,N,P,p,y,R){let A=g/p,B=N/y,W=g/2,Z=N/2,se=P/2,C=p+1,H=y+1,K=0,k=0,J=new oe;for(let j=0;j<H;j++){let X=j*B-Z;for(let $=0;$<C;$++){let re=$*A-W;J[T]=re*b,J[x]=X*I,J[m]=se,l.push(J.x,J.y,J.z),J[T]=0,J[x]=0,J[m]=P>0?1:-1,u.push(J.x,J.y,J.z),f.push($/p),f.push(1-j/y),K+=1}}for(let j=0;j<y;j++)for(let X=0;X<p;X++){let $=h+X+C*j,re=h+X+C*(j+1),F=h+(X+1)+C*(j+1),Y=h+(X+1)+C*j;a.push($,re,Y),a.push(re,F,Y),k+=6}c.addGroup(d,k,R),d+=k,h+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ke=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],d=[],v=0,T=[],x=n/2,m=0;b(),o===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function b(){let g=new oe,N=new oe,P=0,p=(t-e)/n;for(let y=0;y<=s;y++){let R=[],A=y/s,B=A*(t-e)+e;for(let W=0;W<=r;W++){let Z=W/r,se=Z*a+c,C=Math.sin(se),H=Math.cos(se);N.x=B*C,N.y=-A*n+x,N.z=B*H,f.push(N.x,N.y,N.z),g.set(C,p,H).normalize(),h.push(g.x,g.y,g.z),d.push(Z,1-A),R.push(v++)}T.push(R)}for(let y=0;y<r;y++)for(let R=0;R<s;R++){let A=T[R][y],B=T[R+1][y],W=T[R+1][y+1],Z=T[R][y+1];(e>0||R!==0)&&(u.push(A,B,Z),P+=3),(t>0||R!==s-1)&&(u.push(B,W,Z),P+=3)}l.addGroup(m,P,0),m+=P}function I(g){let N=v,P=new Pe,p=new oe,y=0,R=g===!0?e:t,A=g===!0?1:-1;for(let W=1;W<=r;W++)f.push(0,x*A,0),h.push(0,A,0),d.push(.5,.5),v++;let B=v;for(let W=0;W<=r;W++){let se=W/r*a+c,C=Math.cos(se),H=Math.sin(se);p.x=R*H,p.y=x*A,p.z=R*C,f.push(p.x,p.y,p.z),h.push(0,A,0),P.x=C*.5+.5,P.y=H*.5*A+.5,d.push(P.x,P.y),v++}for(let W=0;W<r;W++){let Z=N+W,se=B+W;g===!0?u.push(se,se+1,Z):u.push(se+1,se,Z),y+=3}l.addGroup(m,y,g===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ga=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(s.slice(),3)),this.setAttribute("uv",new Mt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let I=new oe,g=new oe,N=new oe;for(let P=0;P<t.length;P+=3)d(t[P+0],I),d(t[P+1],g),d(t[P+2],N),a(I,g,N,b)}function a(b,I,g,N){let P=N+1,p=[];for(let y=0;y<=P;y++){p[y]=[];let R=b.clone().lerp(g,y/P),A=I.clone().lerp(g,y/P),B=P-y;for(let W=0;W<=B;W++)W===0&&y===P?p[y][W]=R:p[y][W]=R.clone().lerp(A,W/B)}for(let y=0;y<P;y++)for(let R=0;R<2*(P-y)-1;R++){let A=Math.floor(R/2);R%2===0?(h(p[y][A+1]),h(p[y+1][A]),h(p[y][A])):(h(p[y][A+1]),h(p[y+1][A+1]),h(p[y+1][A]))}}function l(b){let I=new oe;for(let g=0;g<s.length;g+=3)I.x=s[g+0],I.y=s[g+1],I.z=s[g+2],I.normalize().multiplyScalar(b),s[g+0]=I.x,s[g+1]=I.y,s[g+2]=I.z}function u(){let b=new oe;for(let I=0;I<s.length;I+=3){b.x=s[I+0],b.y=s[I+1],b.z=s[I+2];let g=x(b)/2/Math.PI+.5,N=m(b)/Math.PI+.5;o.push(g,1-N)}v(),f()}function f(){for(let b=0;b<o.length;b+=6){let I=o[b+0],g=o[b+2],N=o[b+4],P=Math.max(I,g,N),p=Math.min(I,g,N);P>.9&&p<.1&&(I<.2&&(o[b+0]+=1),g<.2&&(o[b+2]+=1),N<.2&&(o[b+4]+=1))}}function h(b){s.push(b.x,b.y,b.z)}function d(b,I){let g=b*3;I.x=e[g+0],I.y=e[g+1],I.z=e[g+2]}function v(){let b=new oe,I=new oe,g=new oe,N=new oe,P=new Pe,p=new Pe,y=new Pe;for(let R=0,A=0;R<s.length;R+=9,A+=6){b.set(s[R+0],s[R+1],s[R+2]),I.set(s[R+3],s[R+4],s[R+5]),g.set(s[R+6],s[R+7],s[R+8]),P.set(o[A+0],o[A+1]),p.set(o[A+2],o[A+3]),y.set(o[A+4],o[A+5]),N.copy(b).add(I).add(g).divideScalar(3);let B=x(N);T(P,A+0,b,B),T(p,A+2,I,B),T(y,A+4,g,B)}}function T(b,I,g,N){N<0&&b.x===1&&(o[I]=b.x-1),g.x===0&&g.z===0&&(o[I]=N/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function m(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new oe);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new oe,r=[],s=[],o=[],c=new oe,a=new je;for(let d=0;d<=e;d++){let v=d/e;r[d]=this.getTangentAt(v,new oe)}s[0]=new oe,o[0]=new oe;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),c.crossVectors(r[d-1],r[d]),c.length()>Number.EPSILON){c.normalize();let v=Math.acos(ht(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(a.makeRotationAxis(c,v))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ht(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(d=-d);for(let v=1;v<=e;v++)s[v].applyMatrix4(a.makeRotationAxis(r[v],d*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends Sn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,d=l-this.aY;a=h*u-d*f+this.aX,l=h*f+d*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xa=class extends Wr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,d=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,d*=u,r(o,c,h,d)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Eh=new oe,Rh=new oe,Ml=new cu,bl=new cu,Sl=new cu,Ln=class extends Sn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new oe){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Rh.subVectors(r[0],r[1]).add(r[0]),l=Rh);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Eh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),d),T=Math.pow(f.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(u),d);T<1e-4&&(T=1),v<1e-4&&(v=T),x<1e-4&&(x=T),Ml.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,v,T,x),bl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,v,T,x),Sl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,v,T,x)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),bl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Sl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Ml.calc(a),bl.calc(a),Sl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ch(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function Rp(i,e){let t=1-i;return t*t*e}function Cp(i,e){return 2*(1-i)*i*e}function Pp(i,e){return i*i*e}function Ss(i,e,t,n){return Rp(i,e)+Cp(i,t)+Pp(i,n)}function Ip(i,e){let t=1-i;return t*t*t*e}function Lp(i,e){let t=1-i;return 3*t*t*i*e}function Dp(i,e){return 3*(1-i)*i*i*e}function Np(i,e){return i*i*i*e}function ws(i,e,t,n,r){return Ip(i,e)+Lp(i,t)+Dp(i,n)+Np(i,r)}var Bs=class extends Sn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(ws(e,r.x,s.x,o.x,c.x),ws(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Sn{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(ws(e,r.x,s.x,o.x,c.x),ws(e,r.y,s.y,o.y,c.y),ws(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Os=class extends Sn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Sn{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zs=class extends Sn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ss(e,r.x,s.x,o.x),Ss(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends Sn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ss(e,r.x,s.x,o.x),Ss(e,r.y,s.y,o.y),Ss(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Ch(c,a.x,l.x,u.x,f.x),Ch(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},ya=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:Ln,CubicBezierCurve:Bs,CubicBezierCurve3:va,EllipseCurve:Wr,LineCurve:Os,LineCurve3:_a,QuadraticBezierCurve:zs,QuadraticBezierCurve3:Gs,SplineCurve:ks}),Ma=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ya[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Vs=class extends Ma{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Os(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new zs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new Bs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ks(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new Wr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qr=class extends Vs{constructor(e){super(e),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Vs().fromJSON(r))}return this}};function Up(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Ef(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=Gp(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let d=i[h],v=i[h+1];d<c&&(c=d),v<a&&(a=v),d>u&&(u=d),v>f&&(f=v)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return Hs(s,o,t,c,a,l,0),o}function Ef(i,e,t,n,r){let s;if(r===Kp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ph(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ph(o/n|0,i[o],i[o+1],s);return s&&Xr(s,s.next)&&(qs(s),s=s.next),s}function nr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||zt(t.prev,t,t.next)===0)){if(qs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hs(i,e,t,n,r,s,o){if(!i)return;!o&&s&&qp(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Bp(i,n,r,s):Fp(i)){e.push(a.i,i.i,l.i),qs(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=Op(nr(i),e),Hs(i,e,t,n,r,s,2)):o===2&&zp(i,e,t,n,r,s):Hs(nr(i),e,t,n,r,s,1);break}}}function Fp(i){let e=i.prev,t=i,n=i.next;if(zt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),d=Math.max(c,a,l),v=n.next;for(;v!==e;){if(v.x>=u&&v.x<=h&&v.y>=f&&v.y<=d&&bs(r,c,s,a,o,l,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Bp(i,e,t,n){let r=i.prev,s=i,o=i.next;if(zt(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,d=Math.min(c,a,l),v=Math.min(u,f,h),T=Math.max(c,a,l),x=Math.max(u,f,h),m=Il(d,v,e,t,n),b=Il(T,x,e,t,n),I=i.prevZ,g=i.nextZ;for(;I&&I.z>=m&&g&&g.z<=b;){if(I.x>=d&&I.x<=T&&I.y>=v&&I.y<=x&&I!==r&&I!==o&&bs(c,u,a,f,l,h,I.x,I.y)&&zt(I.prev,I,I.next)>=0||(I=I.prevZ,g.x>=d&&g.x<=T&&g.y>=v&&g.y<=x&&g!==r&&g!==o&&bs(c,u,a,f,l,h,g.x,g.y)&&zt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;I&&I.z>=m;){if(I.x>=d&&I.x<=T&&I.y>=v&&I.y<=x&&I!==r&&I!==o&&bs(c,u,a,f,l,h,I.x,I.y)&&zt(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;g&&g.z<=b;){if(g.x>=d&&g.x<=T&&g.y>=v&&g.y<=x&&g!==r&&g!==o&&bs(c,u,a,f,l,h,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function Op(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Xr(n,r)&&Cf(n,t,t.next,r)&&Ws(n,r)&&Ws(r,n)&&(e.push(n.i,t.i,r.i),qs(t),qs(t.next),t=i=r),t=t.next}while(t!==i);return nr(t)}function zp(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Zp(o,c)){let a=Pf(o,c);o=nr(o,o.next),a=nr(a,a.next),Hs(o,e,t,n,r,s,0),Hs(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function Gp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Ef(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(Yp(l))}r.sort(kp);for(let s=0;s<r.length;s++)t=Vp(r[s],t);return t}function kp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Vp(i,e){let t=Hp(i,e);if(!t)return e;let n=Pf(t,i);return nr(n,n.next),nr(t,t.next)}function Hp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Xr(i,t))return t;do{if(Xr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Rf(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);Ws(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&Wp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function Wp(i,e){return zt(i.prev,i,e.prev)<0&&zt(e.next,i,i.next)<0}function qp(i,e,t,n){let r=i;do r.z===0&&(r.z=Il(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Xp(r)}function Xp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Il(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Yp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rf(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function bs(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Rf(i,e,t,n,r,s,o,c)}function Zp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$p(i,e)&&(Ws(i,e)&&Ws(e,i)&&Jp(i,e)&&(zt(i.prev,i,e.prev)||zt(i,e.prev,e))||Xr(i,e)&&zt(i.prev,i,i.next)>0&&zt(e.prev,e,e.next)>0)}function zt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Xr(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let r=Jo(zt(i,e,t)),s=Jo(zt(i,e,n)),o=Jo(zt(t,n,i)),c=Jo(zt(t,n,e));return!!(r!==s&&o!==c||r===0&&$o(i,t,e)||s===0&&$o(i,n,e)||o===0&&$o(t,i,n)||c===0&&$o(t,e,n))}function $o(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function $p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ws(i,e){return zt(i.prev,i,i.next)<0?zt(i,e,i.next)>=0&&zt(i,i.prev,e)>=0:zt(i,e,i.prev)<0||zt(i,i.next,e)<0}function Jp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=Ll(i.i,i.x,i.y),n=Ll(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ph(i,e,t,n){let r=Ll(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function qs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Kp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Dl=class{static triangulate(e,t,n=2){return Up(e,t,n)}},er=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Ih(e),Lh(n,e);let o=e.length;t.forEach(Ih);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Lh(n,t[a]);let c=Dl.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Ih(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xs=class i extends st{constructor(e=new qr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new Mt(r,3)),this.setAttribute("uv",new Mt(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:d-.1,T=t.bevelOffset!==void 0?t.bevelOffset:0,x=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Qp,I,g=!1,N,P,p,y;if(m){I=m.getSpacedPoints(u),g=!0,h=!1;let q=m.isCatmullRomCurve3?m.closed:!1;N=m.computeFrenetFrames(u,q),P=new oe,p=new oe,y=new oe}h||(x=0,d=0,v=0,T=0);let R=c.extractPoints(l),A=R.shape,B=R.holes;!er.isClockWise(A)&&(A=A.reverse());for(let q=0,ie=B.length;q<ie;q++){let ee=B[q];er.isClockWise(ee)&&(B[q]=ee.reverse())}function Z(q){let ee=10000000000000001e-36,Q=q[0];for(let le=1;le<=q.length;le++){let de=le%q.length,_=q[de],U=_.x-Q.x,L=_.y-Q.y,ue=U*U+L*L,E=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(Q.x),Math.abs(Q.y)),fe=ee*E*E;if(ue<=fe){q.splice(de,1),le--;continue}Q=_}}Z(A),B.forEach(Z);let se=B.length,C=A;for(let q=0;q<se;q++){let ie=B[q];A=A.concat(ie)}function H(q,ie,ee){return ie||rt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(ie,ee)}let K=A.length;function k(q,ie,ee){let Q,le,de,_=q.x-ie.x,U=q.y-ie.y,L=ee.x-q.x,ue=ee.y-q.y,E=_*_+U*U,fe=_*ue-U*L;if(Math.abs(fe)>Number.EPSILON){let ye=Math.sqrt(E),Me=Math.sqrt(L*L+ue*ue),xe=ie.x-U/ye,De=ie.y+_/ye,ge=ee.x-ue/Me,Ce=ee.y+L/Me,S=((ge-xe)*ue-(Ce-De)*L)/(_*ue-U*L);Q=xe+_*S-q.x,le=De+U*S-q.y;let M=Q*Q+le*le;if(M<=2)return new Pe(Q,le);de=Math.sqrt(M/2)}else{let ye=!1;_>Number.EPSILON?L>Number.EPSILON&&(ye=!0):_<-Number.EPSILON?L<-Number.EPSILON&&(ye=!0):Math.sign(U)===Math.sign(ue)&&(ye=!0),ye?(Q=-U,le=_,de=Math.sqrt(E)):(Q=_,le=U,de=Math.sqrt(E/2))}return new Pe(Q/de,le/de)}let J=[];for(let q=0,ie=C.length,ee=ie-1,Q=q+1;q<ie;q++,ee++,Q++)ee===ie&&(ee=0),Q===ie&&(Q=0),J[q]=k(C[q],C[ee],C[Q]);let j=[],X,$=J.concat();for(let q=0,ie=se;q<ie;q++){let ee=B[q];X=[];for(let Q=0,le=ee.length,de=le-1,_=Q+1;Q<le;Q++,de++,_++)de===le&&(de=0),_===le&&(_=0),X[Q]=k(ee[Q],ee[de],ee[_]);j.push(X),$=$.concat(X)}let re;if(x===0)re=er.triangulateShape(C,B);else{let q=[],ie=[];for(let ee=0;ee<x;ee++){let Q=ee/x,le=d*Math.cos(Q*Math.PI/2),de=v*Math.sin(Q*Math.PI/2)+T;for(let _=0,U=C.length;_<U;_++){let L=H(C[_],J[_],de);w(L.x,L.y,-le),Q===0&&q.push(L)}for(let _=0,U=se;_<U;_++){let L=B[_];X=j[_];let ue=[];for(let E=0,fe=L.length;E<fe;E++){let ye=H(L[E],X[E],de);w(ye.x,ye.y,-le),Q===0&&ue.push(ye)}Q===0&&ie.push(ue)}}re=er.triangulateShape(q,ie)}let F=re.length,Y=v+T;for(let q=0;q<K;q++){let ie=h?H(A[q],$[q],Y):A[q];g?(p.copy(N.normals[0]).multiplyScalar(ie.x),P.copy(N.binormals[0]).multiplyScalar(ie.y),y.copy(I[0]).add(p).add(P),w(y.x,y.y,y.z)):w(ie.x,ie.y,0)}for(let q=1;q<=u;q++)for(let ie=0;ie<K;ie++){let ee=h?H(A[ie],$[ie],Y):A[ie];g?(p.copy(N.normals[q]).multiplyScalar(ee.x),P.copy(N.binormals[q]).multiplyScalar(ee.y),y.copy(I[q]).add(p).add(P),w(y.x,y.y,y.z)):w(ee.x,ee.y,f/u*q)}for(let q=x-1;q>=0;q--){let ie=q/x,ee=d*Math.cos(ie*Math.PI/2),Q=v*Math.sin(ie*Math.PI/2)+T;for(let le=0,de=C.length;le<de;le++){let _=H(C[le],J[le],Q);w(_.x,_.y,f+ee)}for(let le=0,de=B.length;le<de;le++){let _=B[le];X=j[le];for(let U=0,L=_.length;U<L;U++){let ue=H(_[U],X[U],Q);g?w(ue.x,ue.y+I[u-1].y,I[u-1].x+ee):w(ue.x,ue.y,f+ee)}}}te(),he();function te(){let q=r.length/3;if(h){let ie=0,ee=K*ie;for(let Q=0;Q<F;Q++){let le=re[Q];z(le[2]+ee,le[1]+ee,le[0]+ee)}ie=u+x*2,ee=K*ie;for(let Q=0;Q<F;Q++){let le=re[Q];z(le[0]+ee,le[1]+ee,le[2]+ee)}}else{for(let ie=0;ie<F;ie++){let ee=re[ie];z(ee[2],ee[1],ee[0])}for(let ie=0;ie<F;ie++){let ee=re[ie];z(ee[0]+K*u,ee[1]+K*u,ee[2]+K*u)}}n.addGroup(q,r.length/3-q,0)}function he(){let q=r.length/3,ie=0;O(C,ie),ie+=C.length;for(let ee=0,Q=B.length;ee<Q;ee++){let le=B[ee];O(le,ie),ie+=le.length}n.addGroup(q,r.length/3-q,1)}function O(q,ie){let ee=q.length;for(;--ee>=0;){let Q=ee,le=ee-1;le<0&&(le=q.length-1);for(let de=0,_=u+x*2;de<_;de++){let U=K*de,L=K*(de+1),ue=ie+Q+U,E=ie+le+U,fe=ie+le+L,ye=ie+Q+L;D(ue,E,fe,ye)}}}function w(q,ie,ee){a.push(q),a.push(ie),a.push(ee)}function z(q,ie,ee){G(q),G(ie),G(ee);let Q=r.length/3,le=b.generateTopUV(n,r,Q-3,Q-2,Q-1);ce(le[0]),ce(le[1]),ce(le[2])}function D(q,ie,ee,Q){G(q),G(ie),G(Q),G(ie),G(ee),G(Q);let le=r.length/3,de=b.generateSideWallUV(n,r,le-6,le-3,le-2,le-1);ce(de[0]),ce(de[1]),ce(de[3]),ce(de[1]),ce(de[2]),ce(de[3])}function G(q){r.push(a[q*3+0]),r.push(a[q*3+1]),r.push(a[q*3+2])}function ce(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return jp(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ya[r.type]().fromJSON(r)),new i(n,e.options)}},Qp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],d=e[r*3+1],v=e[r*3+2],T=e[s*3],x=e[s*3+1],m=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-v),new Pe(T,1-m)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(d,1-v),new Pe(x,1-m)]}};function jp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wn=class i extends ga{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qn=class i extends st{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new oe,h=new Pe,d=new oe,v=new oe,T=new oe,x=0,m=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-x,d.z=m*0,T.copy(d),d.normalize(),a.push(d.x,d.y,d.z);break;case e.length-1:T.normalize(),a.push(T.x,T.y,T.z);break;default:x=e[b+1].x-e[b].x,m=e[b+1].y-e[b].y,d.x=m*1,d.y=-x,d.z=m*0,v.copy(d),d.x+=T.x,d.y+=T.y,d.z+=T.z,d.normalize(),a.push(d.x,d.y,d.z),T.copy(v)}for(let b=0;b<=t;b++){let I=n+b*u*r,g=Math.sin(I),N=Math.cos(I);for(let P=0;P<=e.length-1;P++){f.x=e[P].x*g,f.y=e[P].y,f.z=e[P].x*N,o.push(f.x,f.y,f.z),h.x=b/t,h.y=P/(e.length-1),c.push(h.x,h.y);let p=a[3*P+0]*g,y=a[3*P+1],R=a[3*P+0]*N;l.push(p,y,R)}}for(let b=0;b<t;b++)for(let I=0;I<e.length-1;I++){let g=I+b*e.length,N=g,P=g+e.length,p=g+e.length+1,y=g+1;s.push(N,P,y),s.push(p,y,P)}this.setIndex(s),this.setAttribute("position",new Mt(o,3)),this.setAttribute("uv",new Mt(c,2)),this.setAttribute("normal",new Mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var xt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,d=[],v=[],T=[],x=[];for(let m=0;m<u;m++){let b=m*h-o;for(let I=0;I<l;I++){let g=I*f-s;v.push(g,-b,0),T.push(0,0,1),x.push(I/c),x.push(1-m/a)}}for(let m=0;m<a;m++)for(let b=0;b<c;b++){let I=b+l*m,g=b+l*(m+1),N=b+1+l*(m+1),P=b+1+l*m;d.push(I,g,P),d.push(g,N,P)}this.setIndex(d),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(T,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bt=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new oe,h=new oe,d=[],v=[],T=[],x=[];for(let m=0;m<=n;m++){let b=[],I=m/n,g=o+I*c,N=e*Math.cos(g),P=Math.sqrt(e*e-N*N),p=0;m===0&&o===0?p=.5/t:m===n&&a===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let R=y/t,A=r+R*s;f.x=-P*Math.cos(A),f.y=N,f.z=P*Math.sin(A),v.push(f.x,f.y,f.z),h.copy(f).normalize(),T.push(h.x,h.y,h.z),x.push(R+p,1-I),b.push(l++)}u.push(b)}for(let m=0;m<n;m++)for(let b=0;b<t;b++){let I=u[m][b+1],g=u[m][b],N=u[m+1][b],P=u[m+1][b+1];(m!==0||o>0)&&d.push(I,g,P),(m!==n-1||a<Math.PI)&&d.push(g,N,P)}this.setIndex(d),this.setAttribute("position",new Mt(v,3)),this.setAttribute("normal",new Mt(T,3)),this.setAttribute("uv",new Mt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Yr=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],u=[],f=[],h=new oe,d=new oe,v=new oe;for(let T=0;T<=n;T++){let x=o+T/n*c;for(let m=0;m<=r;m++){let b=m/r*s;d.x=(e+t*Math.cos(x))*Math.cos(b),d.y=(e+t*Math.cos(x))*Math.sin(b),d.z=t*Math.sin(x),l.push(d.x,d.y,d.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),v.subVectors(d,h).normalize(),u.push(v.x,v.y,v.z),f.push(m/r),f.push(T/n)}}for(let T=1;T<=n;T++)for(let x=1;x<=r;x++){let m=(r+1)*T+x-1,b=(r+1)*(T-1)+x-1,I=(r+1)*(T-1)+x,g=(r+1)*T+x;a.push(m,b,g),a.push(b,I,g)}this.setIndex(a),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vi=class i extends st{constructor(e=new Gs(new oe(-1,-1,0),new oe(-1,1,0),new oe(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new oe,a=new oe,l=new Pe,u=new oe,f=[],h=[],d=[],v=[];T(),this.setIndex(v),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(d,2));function T(){for(let I=0;I<t;I++)x(I);x(s===!1?t:0),b(),m()}function x(I){u=e.getPointAt(I/t,u);let g=o.normals[I],N=o.binormals[I];for(let P=0;P<=r;P++){let p=P/r*Math.PI*2,y=Math.sin(p),R=-Math.cos(p);a.x=R*g.x+y*N.x,a.y=R*g.y+y*N.y,a.z=R*g.z+y*N.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function m(){for(let I=1;I<=t;I++)for(let g=1;g<=r;g++){let N=(r+1)*(I-1)+(g-1),P=(r+1)*I+(g-1),p=(r+1)*I+g,y=(r+1)*(I-1)+g;v.push(N,P,y),v.push(P,p,y)}}function b(){for(let I=0;I<=t;I++)for(let g=0;g<=r;g++)l.x=I/t,l.y=g/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ya[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Dh(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Dh(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let r in n)e[r]=n[r]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function em(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var If={clone:cr,merge:dn},tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends jn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=em(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new oe().fromArray(r.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ba=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},At=class extends jn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ot=class extends jn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Oa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sa=class extends jn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wa=class extends jn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Tr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ko(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ui=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends Ui{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Rl:s=e,c=2*t-n;break;case Cl:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Rl:o=e,a=2*n-t;break;case Cl:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(n-t)/(r-t),T=v*v,x=T*v,m=-h*x+2*h*T-h*v,b=(1+h)*x+(-1.5-2*h)*T+(-.5+h)*v+1,I=(-1-d)*x+(1.5+d)*T+.5*v,g=d*x-d*T;for(let N=0;N!==c;++N)s[N]=m*o[u+N]+b*o[l+N]+I*o[a+N]+g*o[f+N];return s}},Ta=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},Ea=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ra=class extends Ui{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let v=(n-t)/(r-t),T=1-v;for(let x=0;x!==c;++x)s[x]=o[l+x]*T+o[a+x]*v;return s}let h=c*2,d=e-1;for(let v=0;v!==c;++v){let T=o[l+v],x=o[a+v],m=d*h+v*2,b=f[m],I=f[m+1],g=e*h+v*2,N=u[g],P=u[g+1],p=rm(n,t,b,N,r);s[v]=Lf(p,T,I,P,x)}return s}};function Lf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function im(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function rm(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Lf(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=im(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var wn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Tr(t,this.TimeBufferType),this.values=Tr(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Tr(e.times,Array),values:Tr(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Ko(e.settings)&&(n.settings={inTangents:Tr(e.settings.inTangents,Array),outTangents:Tr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ra(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case As:t=this.InterpolantFactoryMethodDiscrete;break;case ha:t=this.InterpolantFactoryMethodLinear;break;case ta:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return As;case this.InterpolantFactoryMethodLinear:return ha;case this.InterpolantFactoryMethodSmooth:return ta;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ko(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ko(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){rt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){rt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&ip(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ta,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,d=f+n;for(let v=0;v!==n;++v){let T=t[f+v];if(T!==t[h+v]||T!==t[d+v]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let d=0;d!==n;++d)t[h+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Ko(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=ha;var Fi=class extends wn{constructor(e,t,n){super(e,t,n)}};Fi.prototype.ValueTypeName="bool";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=As;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ca=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};Ca.prototype.ValueTypeName="color";var Pa=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="number";var Ia=class extends Ui{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)bt.slerpFlat(s,0,o,l-c,o,l,a);return s}},Ys=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Ia(this.times,this.values,this.getValueSize(),e)}};Ys.prototype.ValueTypeName="quaternion";Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends wn{constructor(e,t,n){super(e,t,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=As;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends wn{constructor(e,t,n,r){super(e,t,n,r)}};La.prototype.ValueTypeName="vector";var ia={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Da=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let d=l[f],v=l[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Da,Zr=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Er=new WeakMap,Na=class extends Zr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ia.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Er.get(o);f===void 0&&(f=[],Er.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Dr("img");function a(){u(),t&&t(this);let f=Er.get(this)||[];for(let h=0;h<f.length;h++){let d=f[h];d.onLoad&&d.onLoad(this)}Er.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),ia.remove(`image:${e}`);let h=Er.get(this)||[];for(let d=0;d<h.length;d++){let v=h[d];v.onError&&v.onError(f)}Er.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ia.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var kt=class extends Zr{constructor(e){super(e)}load(e,t,n,r){let s=new hn,o=new Na(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Ua=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var wl=new je,Bh=new oe,Oh=new oe,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ni,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Lr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qo=new oe,jo=new bt,$n=new oe,Zs=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qo,jo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,$n.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Qo,jo,$n),$n.x===1&&$n.y===1&&$n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qo,jo,$n.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Di=new oe,zh=new Pe,Gh=new Pe,gn=class extends Zs{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,zh,Gh),t.subVectors(Gh,zh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ir=class extends Zs{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nl=class extends Fa{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Ua{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Nl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rr=-90,Cr=1,$r=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(Rr,Cr,e,t);r.layers=this.layers,this.add(r);let s=new gn(Rr,Cr,e,t);s.layers=this.layers,this.add(s);let o=new gn(Rr,Cr,e,t);o.layers=this.layers,this.add(o);let c=new gn(Rr,Cr,e,t);c.layers=this.layers,this.add(c);let a=new gn(Rr,Cr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Rr,Cr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=T,e.setRenderTarget(n,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,d),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ba=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",sm=new RegExp("["+uu+"]","g"),hu="[^"+uu+"]",om="[^"+uu.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",hu),cm=/(WCOD+)?/.source.replace("WCOD",om),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),hm=new RegExp("^"+am+cm+lm+um+"$"),fm=["material","materials","bones","map"],ea=["__proto__","constructor","prototype"],Ul=class{constructor(e,t,n){let r=n||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Nt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(e){let t=hm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);fm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ea.includes(n)||ea.includes(t.objectIndex)||ea.includes(r)||ea.includes(s)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Ul;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var Fl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var di=dm();function dm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function pm(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),di.floatView[0]=i;let e=di.uint32View[0],t=e>>23&511;return di.baseTable[t]+((e&8388607)>>di.shiftTable[t])}function mm(i){let e=i>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[e]+(i&1023)]+di.exponentTable[e],di.floatView[0]}var Oi=class{static toHalfFloat(e){return pm(e)}static fromHalfFloat(e){return mm(e)}};function fu(i,e,t,n){let r=gm(n);switch(t){case eu:return i*e;case jr:return i*e/r.components*r.byteLength;case Ha:return i*e/r.components*r.byteLength;case ki:return i*e*2/r.components*r.byteLength;case Wa:return i*e*2/r.components*r.byteLength;case tu:return i*e*3/r.components*r.byteLength;case yn:return i*e*4/r.components*r.byteLength;case qa:return i*e*4/r.components*r.byteLength;case js:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ya:case $a:return Math.max(i,16)*Math.max(e,8)/4;case Xa:case Za:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case Ka:case ja:case ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qa:case io:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case pc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case gc:case xc:case vc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _c:case yc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ro:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function gm(i){switch(i){case sn:case Jl:return{byteLength:1,components:1};case Qr:case Kl:case An:return{byteLength:2,components:1};case ka:case Va:return{byteLength:2,components:4};case Xn:case Ga:case fn:return{byteLength:4,components:1};case Ql:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function td(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function wm(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,u,f),a.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let d=0;for(let v=1;v<h.length;v++){let T=h[d],x=h[v];x.start<=T.start+T.count+1?T.count=Math.max(T.count,x.start+x.count-T.start):(++d,h[d]=x)}h.length=d+1;for(let v=0,T=h.length;v<T;v++){let x=h[v];i.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,Em=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dm=`#ifdef USE_BATCHING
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
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zm=`#define PI 3.141592653589793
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
} // validated`,$m=`vec3 transformedNormal = objectNormal;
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
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,e0="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,u0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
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
}`,f0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,g0=`#ifdef USE_ANISOTROPY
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
#endif`,x0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,b0=`uniform sampler2D dfgLUT;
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
}`,S0=`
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
#endif`,w0=`#if defined( RE_IndirectDiffuse )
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,P0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,L0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,D0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,N0=`#if defined( USE_POINTS_UV )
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
#endif`,U0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,F0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,B0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`#ifdef USE_MORPHTARGETS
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
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,q0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Y0=`#ifdef USE_NORMALMAP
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
#endif`,Z0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$0=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,eg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ng=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ig=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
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
#endif`,fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform float backgroundBlurriness;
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`#include <common>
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
}`,Ig=`#if DEPTH_PACKING == 3200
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
}`,Lg=`#define DISTANCE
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
}`,Dg=`#define DISTANCE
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`uniform float scale;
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
}`,Bg=`uniform vec3 diffuse;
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
}`,Og=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Gg=`#define LAMBERT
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
}`,kg=`#define LAMBERT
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
}`,Vg=`#define MATCAP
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
}`,Hg=`#define MATCAP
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
}`,Wg=`#define NORMAL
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
}`,qg=`#define NORMAL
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
}`,Xg=`#define PHONG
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
}`,Yg=`#define PHONG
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
}`,Zg=`#define STANDARD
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
}`,$g=`#define STANDARD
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
}`,Kg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,t1=`uniform vec3 color;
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
}`,n1=`uniform float rotation;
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
}`,i1=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:Am,alphahash_pars_fragment:Tm,alphamap_fragment:Em,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:Pm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Dm,batching_vertex:Nm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Bm,iridescence_fragment:Om,bumpmap_pars_fragment:zm,clipping_planes_fragment:Gm,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Vm,clipping_planes_vertex:Hm,color_fragment:Wm,color_pars_fragment:qm,color_pars_vertex:Xm,color_vertex:Ym,common:Zm,defaultnormal_vertex:$m,displacementmap_pars_vertex:Jm,displacementmap_vertex:Km,emissivemap_fragment:Qm,emissivemap_pars_fragment:jm,colorspace_fragment:e0,colorspace_pars_fragment:t0,envmap_fragment:n0,envmap_common_pars_fragment:i0,envmap_pars_fragment:r0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:g0,envmap_vertex:o0,fog_vertex:a0,fog_pars_vertex:c0,fog_fragment:l0,fog_pars_fragment:u0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:f0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:p0,lights_pars_begin:m0,lights_toon_fragment:x0,lights_toon_pars_fragment:v0,lights_phong_fragment:_0,lights_phong_pars_fragment:y0,lights_physical_fragment:M0,lights_physical_pars_fragment:b0,lights_fragment_begin:S0,lights_fragment_maps:w0,lights_fragment_end:A0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:E0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:C0,logdepthbuf_vertex:P0,map_fragment:I0,map_pars_fragment:L0,map_particle_fragment:D0,map_particle_pars_fragment:N0,metalnessmap_fragment:U0,metalnessmap_pars_fragment:F0,morphinstance_vertex:B0,morphcolor_vertex:O0,morphnormal_vertex:z0,morphtarget_pars_vertex:G0,morphtarget_vertex:k0,normal_fragment_begin:V0,normal_fragment_maps:H0,normal_pars_fragment:W0,normal_pars_vertex:q0,normal_vertex:X0,normalmap_pars_fragment:Y0,clearcoat_normal_fragment_begin:Z0,clearcoat_normal_fragment_maps:$0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:K0,opaque_fragment:Q0,packing:j0,premultiplied_alpha_fragment:eg,project_vertex:tg,dithering_fragment:ng,dithering_pars_fragment:ig,roughnessmap_fragment:rg,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:og,shadowmap_pars_vertex:ag,shadowmap_vertex:cg,shadowmask_pars_fragment:lg,skinbase_vertex:ug,skinning_pars_vertex:hg,skinning_vertex:fg,skinnormal_vertex:dg,specularmap_fragment:pg,specularmap_pars_fragment:mg,tonemapping_fragment:gg,tonemapping_pars_fragment:xg,transmission_fragment:vg,transmission_pars_fragment:_g,uv_pars_fragment:yg,uv_pars_vertex:Mg,uv_vertex:bg,worldpos_vertex:Sg,background_vert:wg,background_frag:Ag,backgroundCube_vert:Tg,backgroundCube_frag:Eg,cube_vert:Rg,cube_frag:Cg,depth_vert:Pg,depth_frag:Ig,distance_vert:Lg,distance_frag:Dg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Fg,linedashed_frag:Bg,meshbasic_vert:Og,meshbasic_frag:zg,meshlambert_vert:Gg,meshlambert_frag:kg,meshmatcap_vert:Vg,meshmatcap_frag:Hg,meshnormal_vert:Wg,meshnormal_frag:qg,meshphong_vert:Xg,meshphong_frag:Yg,meshphysical_vert:Zg,meshphysical_frag:$g,meshtoon_vert:Jg,meshtoon_frag:Kg,points_vert:Qg,points_frag:jg,shadow_vert:e1,shadow_frag:t1,sprite_vert:n1,sprite_frag:i1},co=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ns(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Rt(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:_i});s.uniforms.tEquirect.value=t;let o=new Ve(r,s),c=t.minFilter;return t.minFilter===bi&&(t.minFilter=Wt),new $r(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ac=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Ve(new Rt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Gi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Tc(i,e,t){return new co(i,{minFilter:bi,generateMipmaps:e,type:An,colorSpace:Ts,depthBuffer:t})}function ts(i,e,t){return new rn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Zt,blending:_i,depthTest:!1,depthWrite:!1})}function Nf(i){return ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(i){return ts(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var r1=256,Ff=256,s1=512,mu=class{constructor(e){this._cubeMapGenerator=new Ac(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(bc(6/s),16),r1),c=Math.min(2*o,Ff),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Tc(o,!1,!1),n.texture.minFilter=Wt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=o1());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Mi||e.mapping===Gi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(bc(r),Ff),s1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Tc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function o1(){return ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ii={basic:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:dn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:dn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:dn([qe.points,qe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:dn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:dn([qe.common,qe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:dn([qe.sprite,qe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:dn([qe.common,qe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:dn([qe.lights,qe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ii.physical={uniforms:dn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Sc={r:0,b:0,g:0},a1=new je,nd=new at;nd.set(-1,0,0,0,1,0,0,0,1);function c1(i,e,t,n,r,s){let o=new Xe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,d=new WeakMap,v=null;function T(N){let P=N.isScene===!0?N.background:null;if(P&&P.isTexture){let p=P.mapping;(p===Mi||p===Gi||p===Ks||p===Qs)&&N.backgroundBlurriness>0&&P.isPMREMTexture===!1?P=x(N):P=e.get(P)}return P}function x(N){let P=N.background,p=d.get(N);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(N,p));let y=N.backgroundBlurriness;if(p.texture!==P||p.version!==P.pmremVersion||p.blurriness!==y){let R=P.image;if(!(R&&(P.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new mu(i)),p.renderTarget=v.fromTexture(P,y,p.renderTarget),p.texture!==P&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),P.addEventListener("dispose",p.onTextureDispose),p.texture=P),p.version=P.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function m(N){let P=!1,p=T(N);p===null?I(o,c):p&&p.isColor&&(I(p,1),P=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(N,P){let p=T(P);p&&p.isCubeTexture?(l===void 0&&(l=new Ve(new Rt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:cr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(a1.makeRotationFromEuler(P.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nd),l.material.toneMapped=mt.getTransfer(p.colorSpace)!==Et,(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),N.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Ve(new xt(2,2),new rn({name:"BackgroundMaterial",uniforms:cr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,a.material.toneMapped=mt.getTransfer(p.colorSpace)!==Et,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),a.layers.enableAll(),N.unshift(a,a.geometry,a.material,0,0,null))}function I(N,P){N.getRGB(Sc,lu(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,P,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return o},setClearColor:function(N,P=1){o.set(N),c=P,I(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(N){c=N,I(o,c)},render:m,addToRenderList:b,dispose:g}}function l1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(B,W,Z,se,C){let H=!1,K=f(B,se,Z,W);s!==K&&(s=K,l(s.object)),H=d(B,se,Z,C),H&&v(B,se,Z,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,g(B,W,Z,se),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function a(){return i.createVertexArray()}function l(B){return i.bindVertexArray(B)}function u(B){return i.deleteVertexArray(B)}function f(B,W,Z,se){let C=se.wireframe===!0,H=n[W.id];H===void 0&&(H={},n[W.id]=H);let K=B.isInstancedMesh===!0?B.id:0,k=H[K];k===void 0&&(k={},H[K]=k);let J=k[Z.id];J===void 0&&(J={},k[Z.id]=J);let j=J[C];return j===void 0&&(j=h(a()),J[C]=j),j}function h(B){let W=[],Z=[],se=[];for(let C=0;C<t;C++)W[C]=0,Z[C]=0,se[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:Z,attributeDivisors:se,object:B,attributes:{},index:null}}function d(B,W,Z,se){let C=s.attributes,H=W.attributes,K=0,k=Z.getAttributes();for(let J in k)if(k[J].location>=0){let X=C[J],$=H[J];if($===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&($=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&($=B.instanceColor)),X===void 0||X.attribute!==$||$&&X.data!==$.data)return!0;K++}return s.attributesNum!==K||s.index!==se}function v(B,W,Z,se){let C={},H=W.attributes,K=0,k=Z.getAttributes();for(let J in k)if(k[J].location>=0){let X=H[J];X===void 0&&(J==="instanceMatrix"&&B.instanceMatrix&&(X=B.instanceMatrix),J==="instanceColor"&&B.instanceColor&&(X=B.instanceColor));let $={};$.attribute=X,X&&X.data&&($.data=X.data),C[J]=$,K++}s.attributes=C,s.attributesNum=K,s.index=se}function T(){let B=s.newAttributes;for(let W=0,Z=B.length;W<Z;W++)B[W]=0}function x(B){m(B,0)}function m(B,W){let Z=s.newAttributes,se=s.enabledAttributes,C=s.attributeDivisors;Z[B]=1,se[B]===0&&(i.enableVertexAttribArray(B),se[B]=1),C[B]!==W&&(i.vertexAttribDivisor(B,W),C[B]=W)}function b(){let B=s.newAttributes,W=s.enabledAttributes;for(let Z=0,se=W.length;Z<se;Z++)W[Z]!==B[Z]&&(i.disableVertexAttribArray(Z),W[Z]=0)}function I(B,W,Z,se,C,H,K){K===!0?i.vertexAttribIPointer(B,W,Z,C,H):i.vertexAttribPointer(B,W,Z,se,C,H)}function g(B,W,Z,se){T();let C=se.attributes,H=Z.getAttributes(),K=W.defaultAttributeValues;for(let k in H){let J=H[k];if(J.location>=0){let j=C[k];if(j===void 0&&(k==="instanceMatrix"&&B.instanceMatrix&&(j=B.instanceMatrix),k==="instanceColor"&&B.instanceColor&&(j=B.instanceColor)),j!==void 0){let X=j.normalized,$=j.itemSize,re=e.get(j);if(re===void 0)continue;let F=re.buffer,Y=re.type,te=re.bytesPerElement,he=Y===i.INT||Y===i.UNSIGNED_INT||j.gpuType===Ga;if(j.isInterleavedBufferAttribute){let O=j.data,w=O.isInterleavedBuffer===!0?O.stride:O.itemSize,z=j.offset;if(O.isInstancedInterleavedBuffer||O.isInstancedBufferAttribute){for(let D=0;D<J.locationSize;D++)m(J.location+D,O.meshPerAttribute);B.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let D=0;D<J.locationSize;D++)x(J.location+D);i.bindBuffer(i.ARRAY_BUFFER,F);for(let D=0;D<J.locationSize;D++)I(J.location+D,$/J.locationSize,Y,X,w*te,(z+$/J.locationSize*D)*te,he)}else{if(j.isInstancedBufferAttribute){for(let O=0;O<J.locationSize;O++)m(J.location+O,j.meshPerAttribute);B.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let O=0;O<J.locationSize;O++)x(J.location+O);i.bindBuffer(i.ARRAY_BUFFER,F);for(let O=0;O<J.locationSize;O++)I(J.location+O,$/J.locationSize,Y,X,$*te,$/J.locationSize*O*te,he)}}else if(K!==void 0){let X=K[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(J.location,X);break;case 3:i.vertexAttrib3fv(J.location,X);break;case 4:i.vertexAttrib4fv(J.location,X);break;default:i.vertexAttrib1fv(J.location,X)}}}}b()}function N(){R();for(let B in n){let W=n[B];for(let Z in W){let se=W[Z];for(let C in se){let H=se[C];for(let K in H)u(H[K].object),delete H[K];delete se[C]}}delete n[B]}}function P(B){if(n[B.id]===void 0)return;let W=n[B.id];for(let Z in W){let se=W[Z];for(let C in se){let H=se[C];for(let K in H)u(H[K].object),delete H[K];delete se[C]}}delete n[B.id]}function p(B){for(let W in n){let Z=n[W];for(let se in Z){let C=Z[se];if(C[B.id]===void 0)continue;let H=C[B.id];for(let K in H)u(H[K].object),delete H[K];delete C[B.id]}}}function y(B){for(let W in n){let Z=n[W],se=B.isInstancedMesh===!0?B.id:0,C=Z[se];if(C!==void 0){for(let H in C){let K=C[H];for(let k in K)u(K[k].object),delete K[k];delete C[H]}delete Z[se],Object.keys(Z).length===0&&delete n[W]}}}function R(){A(),o=!0,s!==r&&(s=r,l(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:R,resetDefaultState:A,dispose:N,releaseStatesOfGeometry:P,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:T,enableAttribute:x,disableUnusedAttributes:b}}function u1(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function h1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==yn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let y=p===An&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==sn&&p!==fn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(nt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:T,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:g,maxSamples:N,samples:P}}function f1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new kn,c=new at,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||r;return r=h,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,d){let v=f.clippingPlanes,T=f.clipIntersection,x=f.clipShadows,m=i.get(f);if(!r||v===null||v.length===0||s&&!x)s?u(null):l();else{let b=s?0:n,I=b*4,g=m.clippingState||null;a.value=g,g=u(v,h,I,d);for(let N=0;N!==I;++N)g[N]=t[N];m.clippingState=g,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=b}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,d,v){let T=f!==null?f.length:0,x=null;if(T!==0){if(x=a.value,v!==!0||x===null){let m=d+T*4,b=h.matrixWorldInverse;c.getNormalMatrix(b),(x===null||x.length<m)&&(x=new Float32Array(m));for(let I=0,g=d;I!==T;++I,g+=4)o.copy(f[I]).applyMatrix4(b,c),o.normal.toArray(x,g),x[g+3]=o.constant}a.value=x,a.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,x}}var Bf=256,d1=3,p1=20,id=256,rd=16,m1=3,g1=new oe,x1=new Xe,lr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ac(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=g1}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,d=a.autoClearDepth,v=a.autoClearStencil,T=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,T===null&&(e.background=a.getClearColor(x1));let x=new $r(n,r,u);return x.position.copy(c),x.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=d,a.autoClearStencil=v,e.background=T,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,bc(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Gi?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tc(e,!1,!1),n=Math.log2(e)-d1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=v1(),this._integrationMaterial=_1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rd);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-m1)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(id*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=y1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function v1(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${id}u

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
	`)}function _1(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function y1(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${p1}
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
	`)}function M1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===Ks||d===Qs)if(e.has(h)){let v=e.get(h).texture;return c(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let T=new co(v.height);return T.fromEquirectangularTexture(i,h),e.set(h,T),h.addEventListener("dispose",l),c(T.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===Ks||d===Qs,T=d===Mi||d===Gi;if(v||T){let x=t.get(h),m=x!==void 0?x.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new lr(i)),x=v?n.fromEquirectangular(h,x):n.fromCubemap(h,x),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),x.texture;if(x!==void 0)return x.texture;{let b=h.image;return v&&b&&b.height>0||T&&b&&a(b)?(n===null&&(n=new lr(i)),x=v?n.fromEquirectangular(h):n.fromCubemap(h),x.texture.pmremVersion=h.pmremVersion,t.set(h,x),h.addEventListener("dispose",u),x.texture):null}}}return h}function c(h,d){return d===Ks?h.mapping=Mi:d===Qs&&(h.mapping=Gi),h}function a(h){let d=0,v=6;for(let T=0;T<v;T++)h[T]!==void 0&&d++;return d===v}function l(h){let d=h.target;d.removeEventListener("dispose",l);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function b1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Jn("WebGLRenderer: "+n+" extension not supported."),r}}}function S1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(v=>delete r[v]);function c(v){a(v.target)}function a(v){v.index!==null&&e.remove(v.index);for(let x in v.attributes)e.remove(v.attributes[x]);v.removeEventListener("dispose",c),delete r[v.id],o.unregister(v);let T=s.get(v);T&&(e.remove(T),s.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,T){return r[T.id]!==void 0||(T.addEventListener("dispose",c),r[T.id]=new WeakRef(T),o.register(T,T.id,T),t.memory.geometries++),T}function u(v){let T=v.attributes;for(let x in T)e.update(T[x],i.ARRAY_BUFFER)}function f(v){let T=v.index,x=v.attributes.position,m=0;if(x===void 0)return;let b=T!==null?T.count:x.count-1,I=x.count>=65535?zr:Or,g=new I(Math.ceil(b/3)*6,1),N=g.array;if(T!==null){let p=T.array;m=T.version;for(let y=0,R=0;y<b;y+=3){let A=p[y+0],B=p[y+1],W=p[y+2];N[R++]=A,N[R++]=B,N[R++]=B,N[R++]=W,N[R++]=W,N[R++]=A}}else{m=x.version;for(let p=0,y=0;p<b;p+=3){let R=p+0,A=p+1,B=p+2;N[y++]=R,N[y++]=A,N[y++]=A,N[y++]=B,N[y++]=B,N[y++]=R}}g.version=m;let P=s.get(v);P&&e.remove(P),s.set(v,g)}function h(v){let T=s.get(v);if(T){let x=v.index;x!==null&&T.version<x.version&&f(v)}else f(v);return s.get(v)}function d(){for(let v in r){let T=r[v].deref();T!==void 0&&a(T)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function w1(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,f*o,d),t.update(h,n,d))}function u(f,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,d);let T=0;for(let x=0;x<d;x++)T+=h[x];t.update(T,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function A1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function T1(i,e,t){let n=new WeakMap,r=new vt;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let R=function(){p.dispose(),n.delete(c),c.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=c.morphAttributes.position!==void 0,v=c.morphAttributes.normal!==void 0,T=c.morphAttributes.color!==void 0,x=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],I=0;d===!0&&(I=1),v===!0&&(I=2),T===!0&&(I=3);let g=c.attributes.position.count*I,N=1;g>e.maxTextureSize&&(N=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let P=new Float32Array(g*N*4*f),p=new tr(P,g,N,f);p.type=fn,p.needsUpdate=!0;let y=I*4;for(let A=0;A<f;A++){let B=x[A],W=m[A],Z=b[A],se=g*N*4*A;for(let C=0;C<B.count;C++){let H=C*y;d===!0&&(r.fromBufferAttribute(B,C),P[se+H+0]=r.x,P[se+H+1]=r.y,P[se+H+2]=r.z,P[se+H+3]=0),v===!0&&(r.fromBufferAttribute(W,C),P[se+H+4]=r.x,P[se+H+5]=r.y,P[se+H+6]=r.z,P[se+H+7]=0),T===!0&&(r.fromBufferAttribute(Z,C),P[se+H+8]=r.x,P[se+H+9]=r.y,P[se+H+10]=r.z,P[se+H+11]=Z.itemSize===4?r.w:1)}}h={count:f,texture:p,size:new Pe(g,N)},n.set(c,h),c.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let T=0;T<l.length;T++)d+=l[T];let v=c.morphTargetsRelative?1:1-d;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function E1(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var R1={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Js]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function C1(i,e,t,n,r,s){let o=new xn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new st;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ve(u,f),d=new ir(-1,1,1,-1,0,1),v=null,T=null,x=!1,m,b=null,I=[],g=!1,N=performance.now();this.setSize=function(P,p){o.setSize(P,p),c!==null&&c.setSize(P,p),a!==null&&a.setSize(P,p);for(let y=0;y<I.length;y++){let R=I[y];R.setSize&&R.setSize(P,p)}},this.setEffects=function(P){I=P,g=I.length>0&&I[0].isRenderPass===!0;let p=o.width,y=o.height;I.length>0&&c===null&&(c=new xn(p,y,{type:An,depthBuffer:!1,stencilBuffer:!1}),a=new xn(p,y,{type:An,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&I.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&l===null&&(l=new xi(p,y),s===!0&&(l.format=ti,l.type=or)),o.dispose(),o.depthTexture=R?l:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<I.length;A++){let B=I[A];B.setSize&&B.setSize(p,y),R&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(l)}},this.begin=function(P,p){if(x||P.toneMapping===ei&&I.length===0)return!1;if(b=p,p!==null){let y=p.width,R=p.height;(o.width!==y||o.height!==R)&&this.setSize(y,R)}return g===!1&&P.setRenderTarget(o),m=P.toneMapping,P.toneMapping=ei,!0},this.hasRenderPass=function(){return g},this.end=function(P){P.toneMapping=m,x=!0;let p=performance.now(),y=(p-N)/1e3;N=p;let R=o,A=c;for(let B=0;B<I.length;B++){let W=I[B];W.enabled!==!1&&(W.render(P,A,R,y),W.needsSwap!==!1&&(R=A,A=A===c?a:c))}if(v!==P.outputColorSpace||T!==P.toneMapping){v=P.outputColorSpace,T=P.toneMapping,f.defines={},mt.getTransfer(v)===Et&&(f.defines.SRGB_TRANSFER="");let B=R1[T];B&&(f.defines[B]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,P.setRenderTarget(b),P.render(h,d),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var sd=new hn,od=new xi(1,1),ad=new Us(1),cd=new tr,ld=new Fr,ud=new Ns,Of=[],zf=[],Gf=new Float32Array(16),kf=new Float32Array(9),Vf=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Of[r];if(s===void 0&&(s=new Float32Array(r),Of[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rc(i,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function P1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),en(t,n)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),en(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),en(t,n)}}function B1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function k1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Cc(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function q1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Cc(od):s=sd,t.setTexture2D(e||s,r)}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ld,r)}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Cc(ad):s=ud,t.setTextureCube(e||s,r)}function Z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||cd,r)}function $1(i){switch(i){case 5126:return P1;case 35664:return I1;case 35665:return L1;case 35666:return D1;case 35674:return N1;case 35675:return U1;case 35676:return F1;case 5124:case 35670:return B1;case 35667:case 35671:return O1;case 35668:case 35672:return z1;case 35669:case 35673:return G1;case 5125:return k1;case 36294:return V1;case 36295:return H1;case 36296:return W1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return Z1}}function J1(i,e){i.uniform1fv(this.addr,e)}function K1(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function Q1(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function j1(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function ex(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tx(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nx(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ix(i,e){i.uniform1iv(this.addr,e)}function rx(i,e){i.uniform2iv(this.addr,e)}function sx(i,e){i.uniform3iv(this.addr,e)}function ox(i,e){i.uniform4iv(this.addr,e)}function ax(i,e){i.uniform1uiv(this.addr,e)}function cx(i,e){i.uniform2uiv(this.addr,e)}function lx(i,e){i.uniform3uiv(this.addr,e)}function ux(i,e){i.uniform4uiv(this.addr,e)}function hx(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Cc(od):o=sd;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function fx(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ld,s[o])}function dx(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Cc(ad):o=ud;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function px(i,e,t){let n=this.cache,r=e.length,s=Rc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cd,s[o])}function mx(i){switch(i){case 5126:return J1;case 35664:return K1;case 35665:return Q1;case 35666:return j1;case 35674:return ex;case 35675:return tx;case 35676:return nx;case 5124:case 35670:return ix;case 35667:case 35671:return rx;case 35668:case 35672:return sx;case 35669:case 35673:return ox;case 5125:return ax;case 36294:return cx;case 36295:return lx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return px}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mx(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function gx(i,e,t){let n=i.name,r=n.length;for(du.lastIndex=0;;){let s=du.exec(n),o=du.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Hf(t,l===void 0?new gu(c,i,e):new xu(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new vu(c),Hf(t,f)),t=f}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);gx(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xx=37297,vx=0;function _x(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var qf=new at;function yx(i){mt._getMatrix(qf,mt.workingColorSpace,i);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Es:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+_x(i.getShaderSource(e),c)}else return s}function Mx(i,e){let t=yx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var bx={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[ql]:"ACESFilmic",[Js]:"AgX",[Yl]:"Neutral",[Xl]:"Custom"};function Sx(i,e){let t=bx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new oe;function wx(){mt.getLuminanceCoefficients(wc);let i=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function Tx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ex(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function ao(i){return i!==""}function Yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(Rx,Cx)}function Cx(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Px,Ix)}function Ix(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Jf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Lx={[rr]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function Dx(i){return Lx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Nx={[Gi]:"ENVMAP_MODE_REFRACTION"};function Ux(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Fx={[Oa]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function Bx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ox(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=Dx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ux(t),f=Bx(t),h=Ax(t),d=Tx(s),v=r.createProgram(),T,x,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(T=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ao).join(`
`),T.length>0&&(T+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ao).join(`
`),x.length>0&&(x+=`
`)):(T=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),x=[Jf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ei?"#define TONE_MAPPING":"",t.toneMapping!==ei?lt.tonemapping_pars_fragment:"",t.toneMapping!==ei?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Mx("linearToOutputTexel",t.outputColorSpace),wx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ao).join(`
`)),o=_u(o),o=Yf(o,t),o=Zf(o,t),c=_u(c),c=Yf(c,t),c=Zf(c,t),o=$f(o),c=$f(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,T=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,x=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=m+T+o,I=m+x+c,g=Wf(r,r.VERTEX_SHADER,b),N=Wf(r,r.FRAGMENT_SHADER,I);r.attachShader(v,g),r.attachShader(v,N),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function P(A){if(i.debug.checkShaderErrors){let B=r.getProgramInfoLog(v)||"",W=r.getShaderInfoLog(g)||"",Z=r.getShaderInfoLog(N)||"",se=B.trim(),C=W.trim(),H=Z.trim(),K=!0,k=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,g,N);else{let J=Xf(r,g,"vertex"),j=Xf(r,N,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+se+`
`+J+`
`+j)}else se!==""?nt("WebGLProgram: Program Info Log:",se):(C===""||H==="")&&(k=!1);k&&(A.diagnostics={runnable:K,programLog:se,vertexShader:{log:C,prefix:T},fragmentShader:{log:H,prefix:x}})}r.deleteShader(g),r.deleteShader(N),p=new es(r,v),y=Ex(r,v)}let p;this.getUniforms=function(){return p===void 0&&P(this),p};let y;this.getAttributes=function(){return y===void 0&&P(this),y};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(v,xx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=g,this.fragmentShader=N,this}var zx=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=zx++,this.code=e,this.usedTimes=0}};function Gx(i){return i===ki||i===io||i===ro}function kx(i,e,t,n,r,s){let o=new Rs,c=new yu,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return a.add(p),p===0?"uv":`uv${p}`}function v(p,y,R,A,B,W){let Z=A.fog,se=B.geometry,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?A.environment:null,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,K=e.get(p.envMap||C,H),k=h[p.type],J=n.precision;p.precision!==null&&(J=n.getMaxPrecision(p.precision),J!==p.precision&&nt("WebGLProgram.getParameters:",p.precision,"not supported, using",J,"instead."));let j=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,X=j!==void 0?j.length:0,$=0;se.morphAttributes.position!==void 0&&($=1),se.morphAttributes.normal!==void 0&&($=2),se.morphAttributes.color!==void 0&&($=3);let re,F,Y,te;if(k){let Be=ii[k];re=Be.vertexShader,F=Be.fragmentShader}else{re=p.vertexShader,F=p.fragmentShader;let Be=c.getVertexShaderStage(p),it=c.getFragmentShaderStage(p);c.update(p,Be,it),Y=Be.id,te=it.id}let he=i.getRenderTarget(),O=i.state.buffers.depth.getReversed(),w=B.isInstancedMesh===!0,z=B.isBatchedMesh===!0,D=!!p.map,G=!!p.matcap,ce=!!K,q=ce&&K.isPMREMTexture===!0,ie=!!p.aoMap,ee=!!p.lightMap,Q=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,de=!!p.displacementMap,_=!!p.emissiveMap,U=!!p.metalnessMap,L=!!p.roughnessMap,ue=p.anisotropy>0,E=p.clearcoat>0,fe=p.diffuseRoughness>0,ye=p.dispersion>0,Me=p.retroreflectivity>0,xe=p.iridescence>0,De=p.sheen>0,ge=p.transmission>0,Ce=ue&&!!p.anisotropyMap,S=E&&!!p.clearcoatMap,M=E&&!!p.clearcoatNormalMap,ne=E&&!!p.clearcoatRoughnessMap,_e=fe&&!!p.diffuseRoughnessMap,pe=xe&&!!p.iridescenceMap,Re=xe&&!!p.iridescenceThicknessMap,we=De&&!!p.sheenColorMap,ve=De&&!!p.sheenRoughnessMap,be=!!p.specularMap,Ne=!!p.specularColorMap,Oe=!!p.specularIntensityMap,ae=ge&&!!p.transmissionMap,Te=ge&&!!p.thicknessMap,Ie=!!p.gradientMap,Fe=!!p.alphaMap,ze=p.alphaTest>0,We=!!p.alphaHash,et=!!p.extensions,Le=ei;p.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ct=q?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,He={shaderID:k,shaderType:p.type,shaderName:p.name,vertexShader:re,fragmentShader:F,defines:p.defines,customVertexShaderID:Y,customFragmentShaderID:te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:J,batching:z,batchingColor:z&&B._colorsTexture!==null,instancing:w,instancingColor:w&&B.instanceColor!==null,instancingMorph:w&&B.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:D,matcap:G,envMap:ce,envMapMode:ce&&K.mapping,envMapPMREM:q,envMapMaxLod:q?ct.length-1:null,envMapSize:q?ct[0].width:null,aoMap:ie,lightMap:ee,bumpMap:Q,normalMap:le,displacementMap:de,emissiveMap:_,normalMapObjectSpace:le&&p.normalMapType===pf,normalMapTangentSpace:le&&p.normalMapType===so,packedNormalMap:le&&p.normalMapType===so&&Gx(p.normalMap.format),metalnessMap:U,roughnessMap:L,anisotropy:ue,anisotropyMap:Ce,clearcoat:E,clearcoatMap:S,clearcoatNormalMap:M,clearcoatRoughnessMap:ne,diffuseRoughness:fe,diffuseRoughnessMap:_e,dispersion:ye,retroreflection:Me,iridescence:xe,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:De,sheenColorMap:we,sheenRoughnessMap:ve,specularMap:be,specularColorMap:Ne,specularIntensityMap:Oe,transmission:ge,transmissionMap:ae,thicknessMap:Te,gradientMap:Ie,opaque:p.transparent===!1&&p.blending===Kr&&p.alphaToCoverage===!1,alphaMap:Fe,alphaTest:ze,alphaHash:We,combine:p.combine,mapUv:D&&d(p.map.channel),aoMapUv:ie&&d(p.aoMap.channel),lightMapUv:ee&&d(p.lightMap.channel),bumpMapUv:Q&&d(p.bumpMap.channel),normalMapUv:le&&d(p.normalMap.channel),displacementMapUv:de&&d(p.displacementMap.channel),emissiveMapUv:_&&d(p.emissiveMap.channel),metalnessMapUv:U&&d(p.metalnessMap.channel),roughnessMapUv:L&&d(p.roughnessMap.channel),anisotropyMapUv:Ce&&d(p.anisotropyMap.channel),clearcoatMapUv:S&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:ve&&d(p.sheenRoughnessMap.channel),specularMapUv:be&&d(p.specularMap.channel),specularColorMapUv:Ne&&d(p.specularColorMap.channel),specularIntensityMapUv:Oe&&d(p.specularIntensityMap.channel),transmissionMapUv:ae&&d(p.transmissionMap.channel),thicknessMapUv:Te&&d(p.thicknessMap.channel),alphaMapUv:Fe&&d(p.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(le||ue),vertexNormals:!!se.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!se.attributes.uv&&(D||Fe),fog:!!Z,useFog:p.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||se.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:O,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:se.attributes.position!==void 0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:$,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:D&&p.map.isVideoTexture===!0&&mt.getTransfer(p.map.colorSpace)===Et,decodeVideoTextureEmissive:_&&p.emissiveMap.isVideoTexture===!0&&mt.getTransfer(p.emissiveMap.colorSpace)===Et,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===qt,flipSided:p.side===Zt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:et&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&p.extensions.multiDraw===!0||z)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return He.vertexUv1s=a.has(1),He.vertexUv2s=a.has(2),He.vertexUv3s=a.has(3),a.clear(),He}function T(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let R in p.defines)y.push(R),y.push(p.defines[R]);return p.isRawShaderMaterial===!1&&(x(y,p),m(y,p)),y.push(p.customProgramCacheKey),y.join()}function x(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function m(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function b(p){let y=h[p.type],R;if(y){let A=ii[y];R=If.clone(A.uniforms)}else R=p.uniforms;return R}function I(p,y){let R=u.get(y);return R!==void 0?++R.usedTimes:(R=new Ox(i,y,p,r),l.push(R),u.set(y,R)),R}function g(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function N(p){c.remove(p)}function P(){c.dispose()}return{getParameters:v,getProgramCacheKey:T,getUniforms:b,acquireProgram:I,releaseProgram:g,releaseShaderCache:N,programs:l,dispose:P}}function Vx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Hx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Kf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function c(h,d,v,T,x,m){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:d,material:v,materialVariant:o(h),groupOrder:T,renderOrder:h.renderOrder,z:x,group:m},i[e]=b):(b.id=h.id,b.object=h,b.geometry=d,b.material=v,b.materialVariant=o(h),b.groupOrder=T,b.renderOrder=h.renderOrder,b.z=x,b.group=m),e++,b}function a(h,d,v,T,x,m,b){b.reversedDepth===!0&&(x=-x);let I=c(h,d,v,T,x,m);v.transmission>0?n.push(I):v.transparent===!0?r.push(I):t.push(I)}function l(h,d,v,T,x,m){let b=c(h,d,v,T,x,m);v.transmission>0?n.unshift(b):v.transparent===!0?r.unshift(b):t.unshift(b)}function u(h,d){t.length>1&&t.sort(h||Hx),n.length>1&&n.sort(d||Kf),r.length>1&&r.sort(d||Kf)}function f(){for(let h=e,d=i.length;h<d;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function Wx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Qf,i.set(n,[o])):r>=s.length?(o=new Qf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new Xe};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function Xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Yx=0;function Zx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function $x(i){let e=new qx,t=Xx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new oe,s=new je,o=new je;function c(l){let u=0,f=0,h=0,d=0,v=0,T=0,x=0,m=0,b=0,I=0,g=0,N=0,P=0,p=0,y=0,R=0;l.sort(Zx);for(let B=0,W=l.length;B<W;B++){let Z=l[B],se=Z.color,C=Z.intensity,H=Z.distance,K=null;if(Z.shadow&&Z.shadow.map&&(Z.shadow.map.texture.format===ki?K=Z.shadow.map.texture:K=Z.shadow.map.depthTexture||Z.shadow.map.texture),Z.isAmbientLight)u+=se.r*C,f+=se.g*C,h+=se.b*C;else if(Z.isSunLight){let k=e.get(Z);if(k.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let J=Z.shadow,j=t.get(Z);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[v]=j,n.sunShadowMap[v]=K;let X=J.getViewportCount();for(let $=0;$<X;$++)n.sunShadowMatrix[T+$]=J.getMatrix($),n.sunShadowCascade[T+$]=J._cascadeData[$];T+=X,v++}n.sun[d]=k,d++}else if(Z.isDirectionalLight){let k=e.get(Z);if(k.color.copy(Z.color).multiplyScalar(Z.intensity),Z.castShadow){let J=Z.shadow,j=t.get(Z);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.directionalShadow[x]=j,n.directionalShadowMap[x]=K,n.directionalShadowMatrix[x]=Z.shadow.matrix,N++}n.directional[x]=k,x++}else if(Z.isSpotLight){let k=e.get(Z);k.position.setFromMatrixPosition(Z.matrixWorld),k.color.copy(se).multiplyScalar(C),k.distance=H,k.coneCos=Math.cos(Z.angle),k.penumbraCos=Math.cos(Z.angle*(1-Z.penumbra)),k.decay=Z.decay,n.spot[b]=k;let J=Z.shadow;if(Z.map&&(n.spotLightMap[y]=Z.map,y++,J.updateMatrices(Z),Z.castShadow&&R++),n.spotLightMatrix[b]=J.matrix,Z.castShadow){let j=t.get(Z);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.spotShadow[b]=j,n.spotShadowMap[b]=K,p++}b++}else if(Z.isRectAreaLight){let k=e.get(Z);k.color.copy(se).multiplyScalar(C),k.halfWidth.set(Z.width*.5,0,0),k.halfHeight.set(0,Z.height*.5,0),n.rectArea[I]=k,I++}else if(Z.isPointLight){let k=e.get(Z);if(k.color.copy(Z.color).multiplyScalar(Z.intensity),k.distance=Z.distance,k.decay=Z.decay,Z.castShadow){let J=Z.shadow,j=t.get(Z);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=K,n.pointShadowMatrix[m]=Z.shadow.matrix,P++}n.point[m]=k,m++}else if(Z.isHemisphereLight){let k=e.get(Z);k.skyColor.copy(Z.color).multiplyScalar(C),k.groundColor.copy(Z.groundColor).multiplyScalar(C),n.hemi[g]=k,g++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let A=n.hash;(A.sunLength!==d||A.directionalLength!==x||A.pointLength!==m||A.spotLength!==b||A.rectAreaLength!==I||A.hemiLength!==g||A.numSunShadows!==v||A.numDirectionalShadows!==N||A.numPointShadows!==P||A.numSpotShadows!==p||A.numSpotMaps!==y)&&(n.sun.length=d,n.directional.length=x,n.spot.length=b,n.rectArea.length=I,n.point.length=m,n.hemi.length=g,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=N,n.directionalShadowMap.length=N,n.directionalShadowMatrix.length=N,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-R,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=x,A.pointLength=m,A.spotLength=b,A.rectAreaLength=I,A.hemiLength=g,A.numSunShadows=v,A.numDirectionalShadows=N,A.numPointShadows=P,A.numSpotShadows=p,A.numSpotMaps=y,n.version=Yx++)}function a(l,u){let f=0,h=0,d=0,v=0,T=0,x=0,m=u.matrixWorldInverse;for(let b=0,I=l.length;b<I;b++){let g=l[b];if(g.isSunLight){let N=n.sun[f];N.direction.setFromMatrixPosition(g.matrixWorld),N.direction.transformDirection(m),f++}else if(g.isDirectionalLight){let N=n.directional[h];N.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),h++}else if(g.isSpotLight){let N=n.spot[v];N.position.setFromMatrixPosition(g.matrixWorld),N.position.applyMatrix4(m),N.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),N.direction.sub(r),N.direction.transformDirection(m),v++}else if(g.isRectAreaLight){let N=n.rectArea[T];N.position.setFromMatrixPosition(g.matrixWorld),N.position.applyMatrix4(m),o.identity(),s.copy(g.matrixWorld),s.premultiply(m),o.extractRotation(s),N.halfWidth.set(g.width*.5,0,0),N.halfHeight.set(0,g.height*.5,0),N.halfWidth.applyMatrix4(o),N.halfHeight.applyMatrix4(o),T++}else if(g.isPointLight){let N=n.point[d];N.position.setFromMatrixPosition(g.matrixWorld),N.position.applyMatrix4(m),d++}else if(g.isHemisphereLight){let N=n.hemi[x];N.direction.setFromMatrixPosition(g.matrixWorld),N.direction.transformDirection(m),x++}}}return{setup:c,setupView:a,state:n}}function jf(i){let e=new $x(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function Jx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new jf(i),e.set(r,[c])):s>=o.length?(c=new jf(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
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
}`,jx=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],ev=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],ed=new je,oo=new oe,pu=new oe;function tv(i,e,t){let n=new Ni,r=new Pe,s=new Pe,o=new vt,c=new Sa,a=new wa,l={},u=t.maxTextureSize,f={[zi]:Zt,[Zt]:zi,[qt]:qt},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Kx,fragmentShader:Qx}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new st;v.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Ve(v,h),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rr;let m=this.type;this.render=function(P,p,y){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||P.length===0)return;this.type===Hh&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=rr);let R=i.getRenderTarget(),A=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),W=i.state;W.setBlending(_i),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let Z=m!==this.type;Z&&p.traverse(function(se){se.material&&(Array.isArray(se.material)?se.material.forEach(C=>C.needsUpdate=!0):se.material.needsUpdate=!0)});for(let se=0,C=P.length;se<C;se++){let H=P[se],K=H.shadow;if(K===void 0){nt("WebGLShadowMap:",H,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;r.copy(K.mapSize);let k=K.getFrameExtents();r.multiply(k),s.copy(K.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,K.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,K.mapSize.y=s.y));let J=i.state.buffers.depth.getReversed();if(K.camera._reversedDepth=J,K.map===null||Z===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Jr){if(H.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new xn(r.x,r.y,{format:ki,type:An,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),K.map.texture.name=H.name+".shadowMap",K.map.depthTexture=new xi(r.x,r.y,fn),K.map.depthTexture.name=H.name+".shadowMapDepth",K.map.depthTexture.format=Kn,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Gt,K.map.depthTexture.magFilter=Gt}else H.isPointLight?(K.map=new co(r.x),K.map.depthTexture=new Us(r.x,Xn)):(K.map=new xn(r.x,r.y),K.map.depthTexture=new xi(r.x,r.y,Xn)),K.map.depthTexture.name=H.name+".shadowMap",K.map.depthTexture.format=Kn,this.type===rr?(K.map.depthTexture.compareFunction=J?iu:nu,K.map.depthTexture.minFilter=Wt,K.map.depthTexture.magFilter=Wt):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=Gt,K.map.depthTexture.magFilter=Gt);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==r.x||K.map.height!==r.y)&&K.map.setSize(r.x,r.y);let j=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();H.isPointLight!==!0&&K.updateMatrices(H,y);let X=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:y.layers;for(let $=0;$<j;$++){let re=K.getCamera($);if(H.isPointLight){let F=K.camera,Y=K.matrix,te=H.distance||F.far;te!==F.far&&(F.far=te,F.updateProjectionMatrix()),oo.setFromMatrixPosition(H.matrixWorld),F.position.copy(oo),pu.copy(F.position),pu.add(jx[$]),F.up.copy(ev[$]),F.lookAt(pu),F.updateMatrixWorld(),Y.makeTranslation(-oo.x,-oo.y,-oo.z),ed.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K._frustum.setFromProjectionMatrix(ed,F.coordinateSystem,F.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)i.setRenderTarget(K.map,$),i.clear();else{$===0&&(i.setRenderTarget(K.map),i.clear());let F=K.getViewport($);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),W.viewport(o)}n=K.getFrustum($),g(p,y,re,H,X,this.type)}K.isPointLightShadow!==!0&&this.type===Jr&&b(K,y),K.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(R,A,B)};function b(P,p){let y=e.update(T);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,d.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),P.mapPass===null?P.mapPass=new xn(r.x,r.y,{format:ki,type:An}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),h.uniforms.shadow_pass.value=P.map.depthTexture,h.uniforms.resolution.value.set(P.map.width,P.map.height),h.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(p,null,y,h,T,null),d.uniforms.shadow_pass.value=P.mapPass.texture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(p,null,y,d,T,null)}function I(P,p,y,R){let A=null,B=y.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(B!==void 0)A=B;else if(A=y.isPointLight===!0?a:c,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let W=A.uuid,Z=p.uuid,se=l[W];se===void 0&&(se={},l[W]=se);let C=se[Z];C===void 0&&(C=A.clone(),se[Z]=C,p.addEventListener("dispose",N)),A=C}if(A.visible=p.visible,A.wireframe=p.wireframe,R===Jr?A.side=p.shadowSide!==null?p.shadowSide:p.side:A.side=p.shadowSide!==null?p.shadowSide:f[p.side],A.alphaMap=p.alphaMap,A.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,A.map=p.map,A.clipShadows=p.clipShadows,A.clippingPlanes=p.clippingPlanes,A.clipIntersection=p.clipIntersection,A.displacementMap=p.displacementMap,A.displacementScale=p.displacementScale,A.displacementBias=p.displacementBias,A.wireframeLinewidth=p.wireframeLinewidth,A.linewidth=p.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let W=i.properties.get(A);W.light=y}return A}function g(P,p,y,R,A,B){if(P.visible===!1)return;if(P.layers.test(A)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&B===Jr)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,P.matrixWorld);let se=e.update(P),C=P.material;if(Array.isArray(C)){let H=se.groups;for(let K=0,k=H.length;K<k;K++){let J=H[K],j=C[J.materialIndex];if(j&&j.visible){let X=I(P,j,R,B);P.onBeforeShadow(i,P,p,y,se,X,J),i.renderBufferDirect(y,null,se,X,P,J),P.onAfterShadow(i,P,p,y,se,X,J)}}}else if(C.visible){let H=I(P,C,R,B);P.onBeforeShadow(i,P,p,y,se,H,null),i.renderBufferDirect(y,null,se,H,P,null),P.onAfterShadow(i,P,p,y,se,H,null)}}let Z=P.children;for(let se=0,C=Z.length;se<C;se++)g(Z[se],p,y,R,A,B)}function N(P){P.target.removeEventListener("dispose",N);for(let y in l){let R=l[y],A=P.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function nv(i,e){function t(){let ae=!1,Te=new vt,Ie=null,Fe=new vt(0,0,0,0);return{setMask:function(ze){Ie!==ze&&!ae&&(i.colorMask(ze,ze,ze,ze),Ie=ze)},setLocked:function(ze){ae=ze},setClear:function(ze,We,et,Le,ct){ct===!0&&(ze*=Le,We*=Le,et*=Le),Te.set(ze,We,et,Le),Fe.equals(Te)===!1&&(i.clearColor(ze,We,et,Le),Fe.copy(Te))},reset:function(){ae=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let ae=!1,Te=!1,Ie=null,Fe=null,ze=null;return{setReversed:function(We){if(Te!==We){let et=e.get("EXT_clip_control");We?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Te=We;let Le=ze;ze=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(We){We?O(i.DEPTH_TEST):w(i.DEPTH_TEST)},setMask:function(We){Ie!==We&&!ae&&(i.depthMask(We),Ie=We)},setFunc:function(We){if(Te&&(We=Af[We]),Fe!==We){switch(We){case ra:i.depthFunc(i.NEVER);break;case sa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Ir:i.depthFunc(i.LEQUAL);break;case aa:i.depthFunc(i.EQUAL);break;case ca:i.depthFunc(i.GEQUAL);break;case la:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=We}},setLocked:function(We){ae=We},setClear:function(We){ze!==We&&(ze=We,Te&&(We=1-We),i.clearDepth(We))},reset:function(){ae=!1,Ie=null,Fe=null,ze=null,Te=!1}}}function r(){let ae=!1,Te=null,Ie=null,Fe=null,ze=null,We=null,et=null,Le=null,ct=null;return{setTest:function(He){ae||(He?O(i.STENCIL_TEST):w(i.STENCIL_TEST))},setMask:function(He){Te!==He&&!ae&&(i.stencilMask(He),Te=He)},setFunc:function(He,Be,it){(Ie!==He||Fe!==Be||ze!==it)&&(i.stencilFunc(He,Be,it),Ie=He,Fe=Be,ze=it)},setOp:function(He,Be,it){(We!==He||et!==Be||Le!==it)&&(i.stencilOp(He,Be,it),We=He,et=Be,Le=it)},setLocked:function(He){ae=He},setClear:function(He){ct!==He&&(i.clearStencil(He),ct=He)},reset:function(){ae=!1,Te=null,Ie=null,Fe=null,ze=null,We=null,et=null,Le=null,ct=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},d=new WeakMap,v=[],T=null,x=!1,m=null,b=null,I=null,g=null,N=null,P=null,p=null,y=new Xe(0,0,0),R=0,A=!1,B=null,W=null,Z=null,se=null,C=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,k=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=k>=1):J.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=k>=2);let j=null,X={},$=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),F=new vt().fromArray($),Y=new vt().fromArray(re);function te(ae,Te,Ie,Fe){let ze=new Uint8Array(4),We=i.createTexture();i.bindTexture(ae,We),i.texParameteri(ae,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ae,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Ie;et++)ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(Te+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return We}let he={};he[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),O(i.DEPTH_TEST),o.setFunc(Ir),le(!1),de(Bl),O(i.CULL_FACE),ee(_i);function O(ae){u[ae]!==!0&&(i.enable(ae),u[ae]=!0)}function w(ae){u[ae]!==!1&&(i.disable(ae),u[ae]=!1)}function z(ae,Te){return ae===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[ae]===Te?!1:(i.bindFramebuffer(ae,Te),h[ae]=Te,!0)}function D(ae){return ae===i.FRAMEBUFFER&&(ae=i.DRAW_FRAMEBUFFER),h[ae]||null}function G(ae,Te){let Ie=v,Fe=!1;if(ae){Ie=d.get(Te),Ie===void 0&&(Ie=[],d.set(Te,Ie));let ze=ae.textures;if(Ie.length!==ze.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let We=0,et=ze.length;We<et;We++)Ie[We]=i.COLOR_ATTACHMENT0+We;Ie.length=ze.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function ce(ae){return T!==ae?(i.useProgram(ae),T=ae,!0):!1}let q={[sr]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};q[Yh]=i.MIN,q[Zh]=i.MAX;let ie={[$h]:i.ZERO,[Jh]:i.ONE,[Kh]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(ae,Te,Ie,Fe,ze,We,et,Le,ct,He){if(ae===_i){x===!0&&(w(i.BLEND),x=!1);return}if(x===!1&&(O(i.BLEND),x=!0),ae!==Wh){if(ae!==m||He!==A){if((b!==sr||N!==sr)&&(i.blendEquation(i.FUNC_ADD),b=sr,N=sr),He)switch(ae){case Kr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",ae);break}else switch(ae){case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",ae);break}I=null,g=null,P=null,p=null,y.set(0,0,0),R=0,m=ae,A=He}return}ze=ze||Te,We=We||Ie,et=et||Fe,(Te!==b||ze!==N)&&(i.blendEquationSeparate(q[Te],q[ze]),b=Te,N=ze),(Ie!==I||Fe!==g||We!==P||et!==p)&&(i.blendFuncSeparate(ie[Ie],ie[Fe],ie[We],ie[et]),I=Ie,g=Fe,P=We,p=et),(Le.equals(y)===!1||ct!==R)&&(i.blendColor(Le.r,Le.g,Le.b,ct),y.copy(Le),R=ct),m=ae,A=!1}function Q(ae,Te){ae.side===qt?w(i.CULL_FACE):O(i.CULL_FACE);let Ie=ae.side===Zt;Te&&(Ie=!Ie),le(Ie),ae.blending===Kr&&ae.transparent===!1?ee(_i):ee(ae.blending,ae.blendEquation,ae.blendSrc,ae.blendDst,ae.blendEquationAlpha,ae.blendSrcAlpha,ae.blendDstAlpha,ae.blendColor,ae.blendAlpha,ae.premultipliedAlpha),o.setFunc(ae.depthFunc),o.setTest(ae.depthTest),o.setMask(ae.depthWrite),s.setMask(ae.colorWrite);let Fe=ae.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(ae.stencilWriteMask),c.setFunc(ae.stencilFunc,ae.stencilRef,ae.stencilFuncMask),c.setOp(ae.stencilFail,ae.stencilZFail,ae.stencilZPass)),U(ae.polygonOffset,ae.polygonOffsetFactor,ae.polygonOffsetUnits),ae.alphaToCoverage===!0?O(i.SAMPLE_ALPHA_TO_COVERAGE):w(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(ae){B!==ae&&(ae?i.frontFace(i.CW):i.frontFace(i.CCW),B=ae)}function de(ae){ae!==kh?(O(i.CULL_FACE),ae!==W&&(ae===Bl?i.cullFace(i.BACK):ae===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):w(i.CULL_FACE),W=ae}function _(ae){ae!==Z&&(K&&i.lineWidth(ae),Z=ae)}function U(ae,Te,Ie){ae?(O(i.POLYGON_OFFSET_FILL),(se!==Te||C!==Ie)&&(se=Te,C=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):w(i.POLYGON_OFFSET_FILL)}function L(ae){ae?O(i.SCISSOR_TEST):w(i.SCISSOR_TEST)}function ue(ae){ae===void 0&&(ae=i.TEXTURE0+H-1),j!==ae&&(i.activeTexture(ae),j=ae)}function E(ae,Te,Ie){Ie===void 0&&(j===null?Ie=i.TEXTURE0+H-1:Ie=j);let Fe=X[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},X[Ie]=Fe),(Fe.type!==ae||Fe.texture!==Te)&&(j!==Ie&&(i.activeTexture(Ie),j=Ie),i.bindTexture(ae,Te||he[ae]),Fe.type=ae,Fe.texture=Te)}function fe(){let ae=X[j];ae!==void 0&&ae.type!==void 0&&(i.bindTexture(ae.type,null),ae.type=void 0,ae.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function xe(){try{i.texSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function De(){try{i.texSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function S(){try{i.texStorage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function M(){try{i.texStorage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function ne(){try{i.texImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function _e(){try{i.texImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function pe(ae){return f[ae]!==void 0?f[ae]:i.getParameter(ae)}function Re(ae,Te){f[ae]!==Te&&(i.pixelStorei(ae,Te),f[ae]=Te)}function we(ae){F.equals(ae)===!1&&(i.scissor(ae.x,ae.y,ae.z,ae.w),F.copy(ae))}function ve(ae){Y.equals(ae)===!1&&(i.viewport(ae.x,ae.y,ae.z,ae.w),Y.copy(ae))}function be(ae,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get(ae);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,ae.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set(ae,Fe))}function Ne(ae,Te,Ie){let ze=l.get(Te).get(ae);a[ze]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,ze,Ie),a[ze]=Ie)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},j=null,X={},h={},a={},d=new WeakMap,v=[],T=null,x=!1,m=null,b=null,I=null,g=null,N=null,P=null,p=null,y=new Xe(0,0,0),R=0,A=!1,B=null,W=null,Z=null,se=null,C=null,F.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:O,disable:w,bindFramebuffer:z,getBoundFramebuffer:D,drawBuffers:G,useProgram:ce,setBlending:ee,setMaterial:Q,setFlipSided:le,setCullFace:de,setLineWidth:_,setPolygonOffset:U,setScissorTest:L,activeTexture:ue,bindTexture:E,unbindTexture:fe,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:ne,texImage3D:_e,pixelStorei:Re,getParameter:pe,updateUBOMapping:be,uniformBlockBinding:Ne,texStorage2D:S,texStorage3D:M,texSubImage2D:xe,texSubImage3D:De,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ce,scissor:we,viewport:ve,reset:Oe}}function iv(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,d=new WeakMap,v=new Set,T=new FinalizationRegistry(S=>v.delete(S)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,M){return x?new OffscreenCanvas(S,M):Dr("canvas")}function b(S,M,ne){let _e=1,pe=Ce(S);if((pe.width>ne||pe.height>ne)&&(_e=ne/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let Re=Math.floor(_e*pe.width),we=Math.floor(_e*pe.height);h===void 0&&(h=m(Re,we));let ve=M?m(Re,we):h;return ve.width=Re,ve.height=we,ve.getContext("2d").drawImage(S,0,0,Re,we),nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+we+")."),ve}else return"data"in S&&nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),S;return S}function I(S){return S.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:S.generateMipmaps}function g(S){i.generateMipmap(S)}function N(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(S,M,ne,_e,pe,Re=!1){if(S!==null){if(i[S]!==void 0)return i[S];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let we;_e&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=M;if(M===i.RED&&(ne===i.FLOAT&&(ve=i.R32F),ne===i.HALF_FLOAT&&(ve=i.R16F),ne===i.UNSIGNED_BYTE&&(ve=i.R8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.R16_EXT),ne===i.SHORT&&we&&(ve=we.R16_SNORM_EXT)),M===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.R8UI),ne===i.UNSIGNED_SHORT&&(ve=i.R16UI),ne===i.UNSIGNED_INT&&(ve=i.R32UI),ne===i.BYTE&&(ve=i.R8I),ne===i.SHORT&&(ve=i.R16I),ne===i.INT&&(ve=i.R32I)),M===i.RG&&(ne===i.FLOAT&&(ve=i.RG32F),ne===i.HALF_FLOAT&&(ve=i.RG16F),ne===i.UNSIGNED_BYTE&&(ve=i.RG8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.RG16_EXT),ne===i.SHORT&&we&&(ve=we.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ne===i.UNSIGNED_INT&&(ve=i.RG32UI),ne===i.BYTE&&(ve=i.RG8I),ne===i.SHORT&&(ve=i.RG16I),ne===i.INT&&(ve=i.RG32I)),M===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ne===i.UNSIGNED_INT&&(ve=i.RGB32UI),ne===i.BYTE&&(ve=i.RGB8I),ne===i.SHORT&&(ve=i.RGB16I),ne===i.INT&&(ve=i.RGB32I)),M===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ne===i.BYTE&&(ve=i.RGBA8I),ne===i.SHORT&&(ve=i.RGBA16I),ne===i.INT&&(ve=i.RGBA32I)),M===i.RGB&&(ne===i.UNSIGNED_SHORT&&we&&(ve=we.RGB16_EXT),ne===i.SHORT&&we&&(ve=we.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),M===i.RGBA){let be=Re?Es:mt.getTransfer(pe);ne===i.FLOAT&&(ve=i.RGBA32F),ne===i.HALF_FLOAT&&(ve=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ve=be===Et?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.RGBA16_EXT),ne===i.SHORT&&we&&(ve=we.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function p(S,M){let ne;return S?M===null||M===Xn||M===or?ne=i.DEPTH24_STENCIL8:M===fn?ne=i.DEPTH32F_STENCIL8:M===Qr&&(ne=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Xn||M===or?ne=i.DEPTH_COMPONENT24:M===fn?ne=i.DEPTH_COMPONENT32F:M===Qr&&(ne=i.DEPTH_COMPONENT16),ne}function y(S,M){return I(S)===!0||S.isFramebufferTexture&&S.minFilter!==Gt&&S.minFilter!==Wt?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function R(S){let M=new WeakRef(S);n.get(S).__ref=M,v.add(M),T.register(S,M,M)}function A(S){let M=n.get(S).__ref;M!==void 0&&(v.delete(M),T.unregister(M))}function B(S){Z(S.target)}function W(S){se(S.target)}function Z(S){S.removeEventListener("dispose",B),A(S),H(S),S.isVideoTexture&&u.delete(S),S.isHTMLTexture&&f.delete(S)}function se(S){S.removeEventListener("dispose",W),A(S),k(S)}function C(){for(let S of v){let M=S.deref();M!==void 0&&(M.isRenderTarget===!0?se(M):Z(M))}v.clear(),f.clear()}function H(S){let M=n.get(S);if(M.__webglInit===void 0)return;let ne=S.source,_e=d.get(ne);if(_e){let pe=_e[M.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&K(S),Object.keys(_e).length===0&&d.delete(ne)}n.remove(S)}function K(S){let M=n.get(S);i.deleteTexture(M.__webglTexture);let ne=S.source,_e=d.get(ne);delete _e[M.__cacheKey],o.memory.textures--}function k(S){let M=n.get(S);M.__depthDisposeCallback&&M.__depthDisposeCallback();let ne=S.depthTexture;if(ne&&ne.renderTarget===S&&Z(ne),S.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(M.__webglFramebuffer[pe]))for(let Re=0;Re<M.__webglFramebuffer[pe].length;Re++)i.deleteFramebuffer(M.__webglFramebuffer[pe][Re]);else i.deleteFramebuffer(M.__webglFramebuffer[pe]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[pe])}else{if(Array.isArray(M.__webglFramebuffer))for(let pe=0;pe<M.__webglFramebuffer.length;pe++)i.deleteFramebuffer(M.__webglFramebuffer[pe]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let pe=0;pe<M.__webglColorRenderbuffer.length;pe++)M.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[pe]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let _e=S.textures;for(let pe=0,Re=_e.length;pe<Re;pe++){let we=n.get(_e[pe]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(_e[pe])}n.remove(S)}let J=0;function j(){J=0}function X(){return J}function $(S){J=S}function re(){let S=J;return S>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(S+1)+" texture units while this GPU supports only "+r.maxTextures),J+=1,S}function F(S){let M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.mipmapsAutoUpdate),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function Y(S,M){let ne=n.get(S);if(S.isVideoTexture&&De(S),S.isRenderTargetTexture===!1&&S.isExternalTexture!==!0&&S.version>0&&ne.__version!==S.version){let _e=S.image;if(_e===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(ne,S,M);return}}else S.isExternalTexture&&(ne.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+M)}function te(S,M){let ne=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&ne.__version!==S.version){ee(ne,S,M);return}else S.isExternalTexture&&(ne.__webglTexture=S.sourceTexture?S.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+M)}function he(S,M){let ne=n.get(S);if(S.isRenderTargetTexture===!1&&S.version>0&&ne.__version!==S.version){ee(ne,S,M);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+M)}function O(S,M){let ne=n.get(S);if(S.version>0&&ne.__version!==S.version){Q(ne,S,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+M)}let w={[nn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Yt]:i.MIRRORED_REPEAT},z={[Gt]:i.NEAREST,[za]:i.NEAREST_MIPMAP_NEAREST,[$l]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[ff]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},D={[gf]:i.NEVER,[ru]:i.ALWAYS,[xf]:i.LESS,[nu]:i.LEQUAL,[vf]:i.EQUAL,[iu]:i.GEQUAL,[_f]:i.GREATER,[yf]:i.NOTEQUAL};function G(S,M){let ne=M.magFilter,_e=M.minFilter;if(M.type===fn&&M.format!==Kn&&M.format!==ti&&e.has("OES_texture_float_linear")===!1&&((ne!==Gt||_e!==Gt&&_e!==za)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=Gt,_e=_e!==Gt&&_e!==Wt&&M.mipmaps.length>0?za:Gt),i.texParameteri(S,i.TEXTURE_WRAP_S,w[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,w[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,w[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,z[ne]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,z[_e]),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,D[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Gt||M.minFilter!==$l&&M.minFilter!==bi||M.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ce(S,M){let ne=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",B),R(M));let _e=M.source,pe=d.get(_e);pe===void 0&&(pe={},d.set(_e,pe));let Re=F(M);if(Re!==S.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),pe[Re].usedTimes++;let we=pe[S.__cacheKey];we!==void 0&&(pe[S.__cacheKey].usedTimes--,we.usedTimes===0&&K(M)),S.__cacheKey=Re,S.__webglTexture=pe[Re].texture}return ne}function q(S,M,ne){return Math.floor(Math.floor(S/ne)/M)}function ie(S,M,ne,_e){let Re=S.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,ne,_e,M.data);else{Re.sort((Oe,ae)=>Oe.start-ae.start);let we=0;for(let Oe=1;Oe<Re.length;Oe++){let ae=Re[we],Te=Re[Oe],Ie=ae.start+ae.count,Fe=q(Te.start,M.width,4),ze=q(ae.start,M.width,4);Te.start<=Ie+1&&Fe===ze&&q(Te.start+Te.count-1,M.width,4)===Fe?ae.count=Math.max(ae.count,Te.start+Te.count-ae.start):(++we,Re[we]=Te)}Re.length=we+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),be=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let Oe=0,ae=Re.length;Oe<ae;Oe++){let Te=Re[Oe],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),ze=Ie%M.width,We=Math.floor(Ie/M.width),et=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,ze,We,et,Le,ne,_e,M.data)}S.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ee(S,M,ne){let _e=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=ce(S,M),Re=M.source;t.bindTexture(_e,S.__webglTexture,i.TEXTURE0+ne);let we=n.get(Re);if(Re.version!==we.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let Le=mt.getPrimaries(mt.workingColorSpace),ct=M.colorSpace===Ut?null:mt.getPrimaries(M.colorSpace),He=M.colorSpace===Ut||Le===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let be=b(M.image,!1,r.maxTextureSize);be=ge(M,be);let Ne=s.convert(M.format,M.colorSpace),Oe=s.convert(M.type),ae=P(M.internalFormat,Ne,Oe,M.normalized,M.colorSpace,M.isVideoTexture);G(_e,M);let Te,Ie=M.mipmaps,Fe=M.isVideoTexture!==!0,ze=we.__version===void 0||pe===!0,We=Re.dataReady,et=y(M,be);if(M.isDepthTexture)ae=p(M.format===ti,M.type),ze&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,ae,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,Oe,null));else if(M.isDataTexture)if(Ie.length>0){Fe&&ze&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Oe,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,Oe,Te.data);M.generateMipmaps=!1}else Fe?(ze&&t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height),We&&ie(M,be,Ne,Oe)):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,Oe,be.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Fe&&ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,Ie[0].width,Ie[0].height,be.depth);for(let Le=0,ct=Ie.length;Le<ct;Le++)if(Te=Ie[Le],M.format!==yn)if(Ne!==null)if(Fe){if(We)if(M.layerUpdates.size>0){let He=fu(Te.width,Te.height,M.format,M.type);for(let Be of M.layerUpdates){let it=Te.data.subarray(Be*He/Te.data.BYTES_PER_ELEMENT,(Be+1)*He/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Te.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,Oe,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Ne,Oe,Te.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Fe&&ze&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],M.format!==yn?Ne!==null?Fe?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Te.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Oe,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,Oe,Te.data)}else if(M.isDataArrayTexture)if(Fe){if(ze&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,be.width,be.height,be.depth),We)if(M.layerUpdates.size>0){let Le=fu(be.width,be.height,M.format,M.type);for(let ct of M.layerUpdates){let He=be.data.subarray(ct*Le/be.data.BYTES_PER_ELEMENT,(ct+1)*Le/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,be.width,be.height,1,Ne,Oe,He)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ne,Oe,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,be.width,be.height,be.depth,0,Ne,Oe,be.data);else if(M.isData3DTexture)Fe?(ze&&t.texStorage3D(i.TEXTURE_3D,et,ae,be.width,be.height,be.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ne,Oe,be.data)):t.texImage3D(i.TEXTURE_3D,0,ae,be.width,be.height,be.depth,0,Ne,Oe,be.data);else if(M.isFramebufferTexture){if(ze)if(Fe)t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height);else{let Le=be.width,ct=be.height;for(let He=0;He<et;He++)t.texImage2D(i.TEXTURE_2D,He,ae,Le,ct,0,Ne,Oe,null),Le>>=1,ct>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),be.hasAttribute("drawable")||be.setAttribute("drawable",""),be.parentNode!==Le){Le.appendChild(be),f.add(M),Le.onpaint=it=>{let Lt=it.changedElements;for(let Jt of f)Lt.includes(Jt.image)&&(Jt.needsUpdate=!0)},Le.requestPaint();return}let ct;try{ct=Le.getElementImageDefaultSize(be)}catch(it){if(it.name!=="InvalidStateError")throw it;Le.requestPaint();return}let He=Math.ceil(ct.width),Be=Math.ceil(ct.height);if(He===0||Be===0)return;(ze||S.__width!==He||S.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),S.__width=He,S.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,be,{width:He,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&ze){let Le=Ce(Ie[0]);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,Oe,Te):t.texImage2D(i.TEXTURE_2D,Le,ae,Ne,Oe,Te);M.generateMipmaps=!1}else if(Fe){if(ze){let Le=Ce(be);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Oe,be)}else t.texImage2D(i.TEXTURE_2D,0,ae,Ne,Oe,be);I(M)&&M.mipmapsAutoUpdate===!0&&g(_e),we.__version=Re.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function Q(S,M,ne){if(M.image.length!==6)return;let _e=ce(S,M),pe=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+ne);let Re=n.get(pe);if(pe.version!==Re.__version||_e===!0){t.activeTexture(i.TEXTURE0+ne);let we=mt.getPrimaries(mt.workingColorSpace),ve=M.colorSpace===Ut?null:mt.getPrimaries(M.colorSpace),be=M.colorSpace===Ut||we===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ne=M.isCompressedTexture||M.image[0].isCompressedTexture,Oe=M.image[0]&&M.image[0].isDataTexture,ae=[];for(let Be=0;Be<6;Be++)!Ne&&!Oe?ae[Be]=b(M.image[Be],!0,r.maxCubemapSize):ae[Be]=Oe?M.image[Be].image:M.image[Be],ae[Be]=ge(M,ae[Be]);let Te=ae[0],Ie=s.convert(M.format,M.colorSpace),Fe=s.convert(M.type),ze=P(M.internalFormat,Ie,Fe,M.normalized,M.colorSpace),We=M.isVideoTexture!==!0,et=Re.__version===void 0||_e===!0,Le=pe.dataReady,ct=y(M,Te);G(i.TEXTURE_CUBE_MAP,M);let He;if(M.isDepthTexture){if(ze=p(M.format===ti,M.type),et)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ze,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ze,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){We&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ze,Te.width,Te.height);for(let Be=0;Be<6;Be++){He=ae[Be].mipmaps;for(let it=0;it<He.length;it++){let Lt=He[it];M.format!==yn?Ie!==null?We?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Lt.width,Lt.height,Ie,Lt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,ze,Lt.width,Lt.height,0,Lt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Lt.width,Lt.height,Ie,Fe,Lt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,ze,Lt.width,Lt.height,0,Ie,Fe,Lt.data)}}}else{if(He=M.mipmaps,We&&et){He.length>0&&ct++;let Be=Ce(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,ze,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Oe){We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ae[Be].width,ae[Be].height,Ie,Fe,ae[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ze,ae[Be].width,ae[Be].height,0,Ie,Fe,ae[Be].data);for(let it=0;it<He.length;it++){let Jt=He[it].image[Be].image;We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Jt.width,Jt.height,Ie,Fe,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,ze,Jt.width,Jt.height,0,Ie,Fe,Jt.data)}}else{We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,ae[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,ze,Ie,Fe,ae[Be]);for(let it=0;it<He.length;it++){let Lt=He[it];We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Ie,Fe,Lt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,ze,Ie,Fe,Lt.image[Be])}}}I(M)&&M.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Re.__version=pe.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function le(S,M,ne,_e,pe,Re){let we=s.convert(ne.format,ne.colorSpace),ve=s.convert(ne.type),be=P(ne.internalFormat,we,ve,ne.normalized,ne.colorSpace),Ne=n.get(M),Oe=n.get(ne);if(Oe.__renderTarget=M,!Ne.__hasExternalTextures){let ae=Math.max(1,M.width>>Re),Te=Math.max(1,M.height>>Re);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,be,ae,Te,M.depth,0,we,ve,null):t.texImage2D(pe,Re,be,ae,Te,0,we,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),xe(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,Oe.__webglTexture,0,Me(M)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,Oe.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(S,M,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer){let _e=M.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,Re=p(M.stencilBuffer,pe),we=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),Re,M.width,M.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),Re,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Re,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,S)}else{let _e=M.textures;for(let pe=0;pe<_e.length;pe++){let Re=_e[pe],we=s.convert(Re.format,Re.colorSpace),ve=s.convert(Re.type),be=P(Re.internalFormat,we,ve,Re.normalized,Re.colorSpace);xe(M)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(M),be,M.width,M.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(M),be,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,be,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _(S,M,ne){let _e=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(M.depthTexture);pe.__renderTarget=M;let Re=_e?M.depthTexture.image[0]:M.depthTexture.image;(!pe.__webglTexture||Re.width!==M.width||Re.height!==M.height)&&(Re.width=M.width,Re.height=M.height,M.depthTexture.needsUpdate=!0),_e?O(M.depthTexture,0):Y(M.depthTexture,0);let we=pe.__webglTexture,ve=Me(M),be=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ne=M.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Kn)xe(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else if(M.depthTexture.format===ti)xe(M)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function U(S){let M=n.get(S),ne=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){let _e=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),_e){let pe=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),M.__depthDisposeCallback=pe}M.__boundDepthTexture=_e}if(S.depthTexture&&!M.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)_(M.__webglFramebuffer[_e],S,_e);else S.texture.mipmaps.length>0?_(M.__webglFramebuffer[0],S,0):_(M.__webglFramebuffer,S,0);else if(ne){M.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[_e]),M.__webglDepthbuffer[_e]===void 0)M.__webglDepthbuffer[_e]=i.createRenderbuffer(),de(M.__webglDepthbuffer[_e],S,!1);else{let pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=M.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}}else if(S.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),de(M.__webglDepthbuffer,S,!1);else{let pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function L(S,M,ne){let _e=n.get(S);M!==void 0&&le(_e.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&U(S)}function ue(S){let M=S.texture,ne=n.get(S),_e=n.get(M);S.addEventListener("dispose",W),R(S);let pe=S.textures,Re=S.isWebGLCubeRenderTarget===!0,we=pe.length>1;if(we||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=M.version,o.memory.textures++),Re){ne.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(M.mipmaps.length>0){ne.__webglFramebuffer[ve]=[];for(let be=0;be<M.mipmaps.length;be++)ne.__webglFramebuffer[ve][be]=i.createFramebuffer()}else ne.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(M.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ve=0;ve<M.mipmaps.length;ve++)ne.__webglFramebuffer[ve]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(we)for(let ve=0,be=pe.length;ve<be;ve++){let Ne=n.get(pe[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&xe(S)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ve=0;ve<pe.length;ve++){let be=pe[ve];ne.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ve]);let Ne=s.convert(be.format,be.colorSpace),Oe=s.convert(be.type),ae=P(be.internalFormat,Ne,Oe,be.normalized,be.colorSpace,S.isXRRenderTarget===!0),Te=Me(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ae,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),de(ne.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),G(i.TEXTURE_CUBE_MAP,M);for(let ve=0;ve<6;ve++)if(M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)le(ne.__webglFramebuffer[ve][be],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else le(ne.__webglFramebuffer[ve],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);I(M)?g(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ve=0,be=pe.length;ve<be;ve++){let Ne=pe[ve],Oe=n.get(Ne),ae=i.TEXTURE_2D;(S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ae=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,Oe.__webglTexture),G(ae,Ne),le(ne.__webglFramebuffer,S,Ne,i.COLOR_ATTACHMENT0+ve,ae,0),I(Ne)&&g(ae)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ve=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,_e.__webglTexture),G(ve,M),M.mipmaps.length>0)for(let be=0;be<M.mipmaps.length;be++)le(ne.__webglFramebuffer[be],S,M,i.COLOR_ATTACHMENT0,ve,be);else le(ne.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,ve,0);I(M)?g(ve):M.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}S.depthBuffer&&U(S)}function E(S){let M=S.textures;for(let ne=0,_e=M.length;ne<_e;ne++){let pe=M[ne];if(I(pe)&&pe.mipmapsAutoUpdate===!0){let Re=N(S),we=n.get(pe).__webglTexture;t.bindTexture(Re,we),g(Re),t.unbindTexture()}}}let fe=[];function ye(S){if(S.samples>0){if(xe(S)===!1){let M=S.textures,ne=S.width,_e=S.height,pe=i.COLOR_BUFFER_BIT,Re=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(S),ve=M.length>1;if(ve)for(let Ne=0;Ne<M.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),S.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ne=0;Ne<M.length;Ne++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let Oe=n.get(M[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,pe,i.NEAREST),a===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Ne),S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&fe.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<M.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let Oe=n.get(M[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.storeMultisampledDepthBuffer===!1&&a){let M=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Me(S){return Math.min(r.maxSamples,S.samples)}function xe(S){let M=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function De(S){let M=o.render.frame;u.get(S)!==M&&(u.set(S,M),S.update())}function ge(S,M){let ne=S.colorSpace,_e=S.format,pe=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||ne!==Ts&&ne!==Ut&&(mt.getTransfer(ne)===Et?(_e!==yn||pe!==sn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ne)),M}function Ce(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=re,this.resetTextureUnits=j,this.getTextureUnits=X,this.setTextureUnits=$,this.setTexture2D=Y,this.setTexture2DArray=te,this.setTexture3D=he,this.setTextureCube=O,this.rebindTextures=L,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=E,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=U,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xe,this.dispose=C}function rv(i,e){function t(n,r=Ut){let s,o=mt.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Va)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Kl)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===Ga)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===An)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===tu)return i.RGB;if(n===yn)return i.RGBA;if(n===Kn)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===jr)return i.RED;if(n===Ha)return i.RED_INTEGER;if(n===ki)return i.RG;if(n===Wa)return i.RG_INTEGER;if(n===qa)return i.RGBA_INTEGER;if(n===js||n===eo||n===to||n===no)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===js)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===js)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===Ya||n===Za||n===$a)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Xa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ya)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Ka||n===Qa||n===ja||n===ec||n===io||n===tc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===Ka)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qa)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return s.COMPRESSED_R11_EAC;if(n===ec)return s.COMPRESSED_SIGNED_R11_EAC;if(n===io)return s.COMPRESSED_RG11_EAC;if(n===tc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===nc||n===ic||n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===nc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ic)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ac)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===pc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===mc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===gc||n===xc||n===vc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===gc)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===xc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_c||n===yc||n===ro||n===Mc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===_c)return s.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ov=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:sv,fragmentShader:ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new xt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends Qn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,d=null,v=null,T=typeof XRWebGLBinding<"u",x=new bu,m={},b=t.getContextAttributes(),I=null,g=null,N=[],P=[],p=new Pe,y=null,R=null,A=new gn;A.viewport=new vt;let B=new gn;B.viewport=new vt;let W=[A,B],Z=new Ba,se=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let Y=N[F];return Y===void 0&&(Y=new Br,N[F]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(F){let Y=N[F];return Y===void 0&&(Y=new Br,N[F]=Y),Y.getGripSpace()},this.getHand=function(F){let Y=N[F];return Y===void 0&&(Y=new Br,N[F]=Y),Y.getHandSpace()};function H(F){let Y=P.indexOf(F.inputSource);if(Y===-1)return;let te=N[Y];te!==void 0&&(te.update(F.inputSource,F.frame,l||o),te.dispatchEvent({type:F.type,data:F.inputSource}))}function K(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",K),r.removeEventListener("inputsourceschange",k);for(let F=0;F<N.length;F++){let Y=P[F];Y!==null&&(P[F]=null,N[F].disconnect(Y))}se=null,C=null,x.reset();for(let F in m)delete m[F];if(e.setRenderTarget(I),d=null,h=null,f=null,r=null,g=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),R!==null){let F=R.camera;F.fov=R.fov,F.zoom=R.zoom,F.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){c=F,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&T&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(I=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",K),r.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,he=null,O=null;b.depth&&(O=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?ti:Kn,he=b.stencil?or:Xn);let w={colorFormat:t.RGBA8,depthFormat:O,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(w),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new xn(h.textureWidth,h.textureHeight,{format:yn,type:sn,depthTexture:new xi(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new xn(d.framebufferWidth,d.framebufferHeight,{format:yn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(F){for(let Y=0;Y<F.removed.length;Y++){let te=F.removed[Y],he=P.indexOf(te);he>=0&&(P[he]=null,N[he].disconnect(te))}for(let Y=0;Y<F.added.length;Y++){let te=F.added[Y],he=P.indexOf(te);if(he===-1){for(let w=0;w<N.length;w++)if(w>=P.length){P.push(te),he=w;break}else if(P[w]===null){P[w]=te,he=w;break}if(he===-1)break}let O=N[he];O&&O.connect(te)}}function J(F,Y){Y===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(Y.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let Y=F.near,te=F.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(te=x.depthFar)),Z.near=B.near=A.near=Y,Z.far=B.far=A.far=te,(se!==Z.near||C!==Z.far)&&(r.updateRenderState({depthNear:Z.near,depthFar:Z.far}),se=Z.near,C=Z.far),Z.layers.mask=F.layers.mask|6,A.layers.mask=Z.layers.mask&-5,B.layers.mask=Z.layers.mask&-3;let he=F.parent,O=Z.cameras;J(Z,he);for(let w=0;w<O.length;w++)J(O[w],he);Z.projectionMatrix.copy(A.projectionMatrix),Z.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&F.isPerspectiveCamera&&(R={camera:F,fov:F.fov,zoom:F.zoom}),j(F,Z,he)};function j(F,Y,te){te===null?F.matrix.copy(Y.matrixWorld):(F.matrix.copy(te.matrixWorld),F.matrix.invert(),F.matrix.multiply(Y.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(Y.projectionMatrix),F.projectionMatrixInverse.copy(Y.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=fa*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(h===null&&d===null))return a},this.setFoveation=function(F){a=F,h!==null&&(h.fixedFoveation=F),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=F)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(Z)},this.getCameraTexture=function(F){return m[F]};let X=null;function $(F,Y){if(u=Y.getViewerPose(l||o),v=Y,u!==null){let te=u.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let he=!1;te.length!==Z.cameras.length&&(Z.cameras.length=0,he=!0);for(let D=0;D<te.length;D++){let G=te[D],ce=null;if(d!==null)ce=d.getViewport(G);else{let ie=f.getViewSubImage(h,G);ce=ie.viewport,D===0&&(e.setRenderTargetTextures(g,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(g))}let q=W[D];q===void 0&&(q=new gn,q.layers.enable(D),q.viewport=new vt,W[D]=q),q.matrix.fromArray(G.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(G.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(ce.x,ce.y,ce.width,ce.height),D===0&&(Z.matrix.copy(q.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),he===!0&&Z.cameras.push(q)}let O=r.enabledFeatures;if(O&&O.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){f=n.getBinding();let D=f.getDepthInformation(te[0]);D&&D.isValid&&D.texture&&x.init(D,r.renderState)}if(O&&O.includes("camera-access")&&T){e.state.unbindTexture(),f=n.getBinding();for(let D=0;D<te.length;D++){let G=te[D].camera;if(G){let ce=m[G];ce||(ce=new Fs,m[G]=ce);let q=f.getCameraImage(G);ce.sourceTexture=q}}}}for(let te=0;te<N.length;te++){let he=P[te],O=N[te];he!==null&&O!==void 0&&O.update(he,Y,l||o)}X&&X(F,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),v=null}let re=new td;re.setAnimationLoop($),this.setAnimationLoop=function(F){X=F},this.dispose=function(){}}},av=new je,hd=new at;hd.set(-1,0,0,0,1,0,0,0,1);function cv(i,e){function t(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,lu(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function r(x,m,b,I,g){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(x,m):m.isMeshLambertMaterial?(s(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(x,m),f(x,m)):m.isMeshPhongMaterial?(s(x,m),u(x,m),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(x,m),h(x,m),m.isMeshPhysicalMaterial&&d(x,m,g)):m.isMeshMatcapMaterial?(s(x,m),v(x,m)):m.isMeshDepthMaterial?s(x,m):m.isMeshDistanceMaterial?(s(x,m),T(x,m)):m.isMeshNormalMaterial?s(x,m):m.isLineBasicMaterial?(o(x,m),m.isLineDashedMaterial&&c(x,m)):m.isPointsMaterial?a(x,m,b,I):m.isSpriteMaterial?l(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,t(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Zt&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,t(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Zt&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,t(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,t(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let b=e.get(m),I=b.envMap,g=b.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(g)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(hd),x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,x.aoMapTransform))}function o(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform))}function c(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function a(x,m,b,I){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*b,x.scale.value=I*.5,m.map&&(x.map.value=m.map,t(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function l(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,t(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,t(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function u(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function f(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function h(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,b){x.ior.value=m.ior,m.diffuseRoughness>0&&(x.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zt&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.retroreflectivity>0&&(x.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,x.specularIntensityMapTransform))}function v(x,m){m.matcap&&(x.matcap.value=m.matcap)}function T(x,m){let b=e.get(m).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function lv(i,e,t,n){let r={},s={};function o(b,I){let g=I.program;n.uniformBlockBinding(b,g,r[b.id])}function c(b,I){let g=r[b.id];g===void 0&&(v(b),g=a(b),r[b.id]=g,b.addEventListener("dispose",x));let N=I.program;n.updateUBOMapping(b,N);let P=e.render.frame;s[b.id]!==P&&(l(b),s[b.id]=P)}function a(b){let I=i.createBuffer(),g=b.__size,N=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,g,N),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function l(b){let I=r[b.id],g=b.uniforms,N=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let P=0,p=g.length;P<p;P++){let y=g[P];if(Array.isArray(y))for(let R=0,A=y.length;R<A;R++)u(y[R],P,R,N);else u(y,P,0,N)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,I,g,N){if(h(b,I,g,N)===!0){let P=b.__offset,p=b.value;if(Array.isArray(p)){let y=0;for(let R=0;R<p.length;R++){let A=p[R],B=T(A,!0);f(A,b.__data,y),y+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,b.__data)}}function f(b,I,g){typeof b=="number"||typeof b=="boolean"?I[g]=b:b.isMatrix3?(I[g]=b.elements[0],I[g+1]=b.elements[1],I[g+2]=b.elements[2],I[g+3]=0,I[g+4]=b.elements[3],I[g+5]=b.elements[4],I[g+6]=b.elements[5],I[g+7]=0,I[g+8]=b.elements[6],I[g+9]=b.elements[7],I[g+10]=b.elements[8],I[g+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-g),g):b.toArray(I,g)}function h(b,I,g,N){let P=b.value,p=I+"_"+g;if(Array.isArray(P)){N[p]===void 0&&(N[p]=[]);let y=N[p],R=!1;for(let A=0;A<P.length;A++)d(P[A],y,A)===!0&&(R=!0);return R}return d(P,N,p)}function d(b,I,g){if(I[g]===void 0)return typeof b=="number"||typeof b=="boolean"?I[g]=b:ArrayBuffer.isView(b)?I[g]=b.slice():I[g]=b.clone(),!0;{let N=I[g];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return I[g]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function v(b){let I=b.uniforms,g=0,N=16;for(let p=0,y=I.length;p<y;p++){let R=Array.isArray(I[p])?I[p]:[I[p]];for(let A=0,B=R.length;A<B;A++){let W=R[A],Z=Array.isArray(W.value)?W.value:[W.value],se=Array.isArray(I[p])||Array.isArray(W.value),C=g;for(let K=0,k=Z.length;K<k;K++){let J=Z[K],j=T(J,se),X=g%N,$=X%j.boundary,re=X+$;g+=$,re!==0&&N-re<j.storage&&(g+=N-re),K===0&&(C=g),g+=j.storage}let H=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new H((g-C)/Float32Array.BYTES_PER_ELEMENT),W.__offset=C}}let P=g%N;return P>0&&(g+=N-P),b.__size=g,b.__cache={},this}function T(b,I){let g={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=16,g.storage=48):b.isMatrix4?(g.boundary=16,g.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(g.boundary=16,g.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function x(b){let I=b.target;I.removeEventListener("dispose",x),i.deleteBuffer(r[I.id]),delete r[I.id],delete s[I.id]}function m(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:c,dispose:m}}var uv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ni=null;function hv(){return ni===null&&(ni=new Vr(uv,16,16,ki,An),ni.name="DFG_LUT",ni.minFilter=Wt,ni.magFilter=Wt,ni.wrapS=Cn,ni.wrapT=Cn,ni.generateMipmaps=!1,ni.needsUpdate=!0),ni}var Ec=class{constructor(e={}){let{canvas:t=bf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=sn}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=o;let T=d,x=new Set([qa,Wa,Ha]),m=new Set([sn,Xn,Qr,or,ka,Va]),b=new Uint32Array(4),I=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},N=null,P=null,p=[],y=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,B=!1,W=null,Z=null,se=null,C=null;this._outputColorSpace=yt;let H=0,K=0,k=null,J=-1,j=null,X=new vt,$=new vt,re=null,F=new Xe(0),Y=0,te=t.width,he=t.height,O=1,w=null,z=null,D=new vt(0,0,te,he),G=new vt(0,0,te,he),ce=!1,q=new Ni,ie=new ma,ee=!1,Q=!1,le=new je,de=new oe,_=new vt,U={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},L=!1;function ue(){return k===null?O:1}let E=n;function fe(V,me){return t.getContext(V,me)}let ye,Me,xe,De,ge,Ce,S,M,ne,_e,pe,Re,we,ve,be,Ne,Oe,ae,Te,Ie,Fe,ze,We;try{let V={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Be,!1),E===null){let me="webgl2";if(E=fe(me,V),E===null)throw fe(me)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(V){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),rt("WebGLRenderer: "+V.message),V}function et(){ye=new b1(E),ye.init(),Fe=new rv(E,ye),Me=new h1(E,ye,e,Fe),xe=new nv(E,ye),Me.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),Z=E.createFramebuffer(),se=E.createFramebuffer(),C=E.createFramebuffer(),De=new A1(E),ge=new Vx,Ce=new iv(E,ye,xe,ge,Me,Fe,De),S=new M1(A),M=new wm(E),ze=new l1(E,M),ne=new S1(E,M,De,ze),_e=new E1(E,ne,M,ze,De),ae=new T1(E,Me,Ce),be=new f1(ge),pe=new kx(A,S,ye,Me,ze,be),Re=new cv(A,ge),we=new Wx,ve=new Jx(ye),Oe=new c1(A,S,xe,_e,v,a),Ne=new tv(A,_e,Me),We=new lv(E,De,Me,xe),Te=new u1(E,ye,De),Ie=new w1(E,ye,De),De.programs=pe.programs,A.capabilities=Me,A.extensions=ye,A.properties=ge,A.renderLists=we,A.shadowMap=Ne,A.state=xe,A.info=De}T!==sn&&(R=new C1(T,t.width,t.height,c,r,s));let Le=new Su(A,E);this.xr=Le,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let V=ye.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=ye.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(V){V===void 0||V===O||(O=V,this.setSize(te,he,!1))},this.getSize=function(V){return V.set(te,he)},this.setSize=function(V,me,Ee=!0){if(Le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}te=V,he=me,t.width=Math.floor(V*O),t.height=Math.floor(me*O),Ee===!0&&(t.style.width=V+"px",t.style.height=me+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,V,me)},this.getDrawingBufferSize=function(V){return V.set(te*O,he*O).floor()},this.setDrawingBufferSize=function(V,me,Ee){te=V,he=me,O=Ee,t.width=Math.floor(V*Ee),t.height=Math.floor(me*Ee),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,V,me)},this.setEffects=function(V){if(T===sn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let me=0;me<V.length;me++)if(V[me].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(X)},this.getViewport=function(V){return V.copy(D)},this.setViewport=function(V,me,Ee,Se){V.isVector4?D.set(V.x,V.y,V.z,V.w):D.set(V,me,Ee,Se),xe.viewport(X.copy(D).multiplyScalar(ue()).round())},this.getScissor=function(V){return V.copy(G)},this.setScissor=function(V,me,Ee,Se){V.isVector4?G.set(V.x,V.y,V.z,V.w):G.set(V,me,Ee,Se),xe.scissor($.copy(G).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(V){xe.setScissorTest(ce=V)},this.setOpaqueSort=function(V){w=V},this.setTransparentSort=function(V){z=V},this.getClearColor=function(V){return V.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(V=!0,me=!0,Ee=!0){let Se=0;if(V){let Ae=!1;if(k!==null){let Ge=k.texture.format;Ae=x.has(Ge)}if(Ae){let Ge=k.texture.type,$e=m.has(Ge),ke=Oe.getClearColor(),Ye=Oe.getClearAlpha(),tt=ke.r,ot=ke.g,pt=ke.b;$e?(b[0]=tt,b[1]=ot,b[2]=pt,b[3]=Ye,E.clearBufferuiv(E.COLOR,0,b)):(I[0]=tt,I[1]=ot,I[2]=pt,I[3]=Ye,E.clearBufferiv(E.COLOR,0,I))}else Se|=E.COLOR_BUFFER_BIT}me&&(Se|=E.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ee&&(Se|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Se!==0&&E.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),W=V},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),R!==null&&R.dispose(),Oe.dispose(),we.dispose(),ve.dispose(),Ce.dispose(),ge.dispose(),S.dispose(),_e.dispose(),ne.dispose(),ze.dispose(),We.dispose(),pe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Hu),Le.removeEventListener("sessionend",Wu),Xi.stop()};function ct(V){V.preventDefault(),ou("WebGLRenderer: Context Lost."),B=!0}function He(){ou("WebGLRenderer: Context Restored."),B=!1;let V=De.autoReset,me=Ne.enabled,Ee=Ne.autoUpdate,Se=Ne.needsUpdate,Ae=Ne.type;et(),De.autoReset=V,Ne.enabled=me,Ne.autoUpdate=Ee,Ne.needsUpdate=Se,Ne.type=Ae}function Be(V){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function it(V){let me=V.target;me.removeEventListener("dispose",it),Lt(me)}function Lt(V){Jt(V),ge.remove(V)}function Jt(V){let me=ge.get(V).programs;me!==void 0&&(me.forEach(function(Ee){pe.releaseProgram(Ee)}),(V.isShaderMaterial||V.isNodeMaterial)&&pe.releaseShaderCache(V))}this.renderBufferDirect=function(V,me,Ee,Se,Ae,Ge){me===null&&(me=U);let $e=Ae.isMesh&&Ae.matrixWorld.determinantAffine()<0,ke=Qd(V,me,Ee,Se,Ae);xe.setMaterial(Se,$e);let Ye=Ee.index,tt=1;if(Se.wireframe===!0){if(Ye=ne.getWireframeAttribute(Ee),Ye===void 0)return;tt=2}let ot=Ee.drawRange,pt=Ee.attributes.position,Qe=ot.start*tt,ft=(ot.start+ot.count)*tt;Ge!==null&&(Qe=Math.max(Qe,Ge.start*tt),ft=Math.min(ft,(Ge.start+Ge.count)*tt)),Ye!==null?(Qe=Math.max(Qe,0),ft=Math.min(ft,Ye.count)):pt!=null&&(Qe=Math.max(Qe,0),ft=Math.min(ft,pt.count));let Vt=ft-Qe;if(Vt<0||Vt===1/0)return;ze.setup(Ae,Se,ke,Ee,Ye);let It,Ct=Te;if(Ye!==null&&(It=M.get(Ye),Ct=Ie,Ct.setIndex(It)),Ae.isMesh)Se.wireframe===!0?(xe.setLineWidth(Se.wireframeLinewidth*ue()),Ct.setMode(E.LINES)):Ct.setMode(E.TRIANGLES);else if(Ae.isLine){let an=Se.linewidth;an===void 0&&(an=1),xe.setLineWidth(an*ue()),Ae.isLineSegments?Ct.setMode(E.LINES):Ae.isLineLoop?Ct.setMode(E.LINE_LOOP):Ct.setMode(E.LINE_STRIP)}else Ae.isPoints?Ct.setMode(E.POINTS):Ae.isSprite&&Ct.setMode(E.TRIANGLES);if(Ae.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{let an=Ae._multiDrawStarts,Je=Ae._multiDrawCounts,mn=Ae._multiDrawCount,wt=Ye?M.get(Ye).bytesPerElement:1,Yi=ge.get(Se).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)Yi.setValue(E,"_gl_DrawID",cn),Ct.render(an[cn]/wt,Je[cn])}else if(Ae.isInstancedMesh)Ct.renderInstances(Qe,Vt,Ae.count);else if(Ee.isInstancedBufferGeometry){let an=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,Je=Math.min(Ee.instanceCount,an);Ct.renderInstances(Qe,Vt,Je)}else Ct.render(Qe,Vt)};function Vu(V,me,Ee,Se){W!==null&&V.isNodeMaterial&&W.setObject(Se,V),ee===!0&&be.setState(V,Ee,!1),V.transparent===!0&&V.side===qt&&V.forceSinglePass===!1?(V.side=Zt,V.needsUpdate=!0,ds(V,me,Se),V.side=zi,V.needsUpdate=!0,ds(V,me,Se),V.side=qt):ds(V,me,Se)}this.compile=function(V,me,Ee=null){Ee===null&&(Ee=V),W!==null&&W.renderStart(V,me,Ee),P=ve.get(Ee),P.init(me),y.push(P),Ee.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(P.pushLight(Ae),Ae.castShadow&&P.pushShadow(Ae))}),V!==Ee&&V.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(P.pushLight(Ae),Ae.castShadow&&P.pushShadow(Ae))}),P.setupLights(),W!==null&&W.updateLights(P.state.lightsArray),Q=this.localClippingEnabled,ee=be.init(this.clippingPlanes,Q),ee===!0&&be.setGlobalState(this.clippingPlanes,me),W!==null&&Ne.render(P.state.shadowsArray,Ee,me);let Se=new Set;return V.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;let Ge=Ae.material;if(Ge)if(Array.isArray(Ge))for(let $e=0;$e<Ge.length;$e++){let ke=Ge[$e];Vu(ke,Ee,me,Ae),Se.add(ke)}else Vu(Ge,Ee,me,Ae),Se.add(Ge)}),P=y.pop(),W!==null&&W.renderEnd(),Se},this.compileAsync=function(V,me,Ee=null){let Se=this.compile(V,me,Ee);return new Promise(Ae=>{function Ge(){if(Se.forEach(function($e){let Ye=ge.get($e).currentProgram;(Ye===void 0||Ye.isReady())&&Se.delete($e)}),Se.size===0){Ae(V);return}setTimeout(Ge,10)}ye.get("KHR_parallel_shader_compile")!==null?Ge():setTimeout(Ge,10)})};let Zc=null;function Jd(V){Zc&&Zc(V)}function Hu(){Xi.stop()}function Wu(){Xi.start()}let Xi=new td;Xi.setAnimationLoop(Jd),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(V){Zc=V,Le.setAnimationLoop(V),V===null?Xi.stop():Xi.start()},Le.addEventListener("sessionstart",Hu),Le.addEventListener("sessionend",Wu),this.render=function(V,me){if(me!==void 0&&me.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;W!==null&&W.renderStart(V,me);let Ee=Le.enabled===!0&&Le.isPresenting===!0,Se=R!==null&&(k===null||Ee)&&R.begin(A,k);if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(me),me=Le.getCamera()),V.isScene===!0&&V.onBeforeRender(A,V,me,k),P=ve.get(V,y.length),P.init(me),P.state.textureUnits=Ce.getTextureUnits(),y.push(P),le.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),me.isArrayCamera?ie.setFromArrayCamera(me):q.setFromProjectionMatrix(le,Pn,me.reversedDepth),Q=this.localClippingEnabled,ee=be.init(this.clippingPlanes,Q),N=we.get(V,p.length),N.init(),p.push(N),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let $e=A.xr.getDepthSensingMesh();$e!==null&&$c($e,me,-1/0,A.sortObjects)}$c(V,me,0,A.sortObjects),N.finish(),W!==null&&W.updateLights(P.state.lightsArray),A.sortObjects===!0&&N.sort(w,z),L=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,L&&Oe.addToRenderList(N,V),this.info.autoReset===!0&&this.info.reset(),ee===!0&&be.beginShadows();let Ae=P.state.shadowsArray;if(Ne.render(Ae,V,me),ee===!0&&be.endShadows(),(Se&&R.hasRenderPass())===!1){let $e=N.opaque,ke=N.transmissive;if(P.setupLights(),me.isArrayCamera){let Ye=me.cameras;if(ke.length>0)for(let tt=0,ot=Ye.length;tt<ot;tt++){let pt=Ye[tt];Xu($e,ke,V,pt)}L&&Oe.render(V);for(let tt=0,ot=Ye.length;tt<ot;tt++){let pt=Ye[tt];qu(N,V,pt,pt.viewport)}}else ke.length>0&&Xu($e,ke,V,me),L&&Oe.render(V),qu(N,V,me)}k!==null&&K===0&&(Ce.updateMultisampleRenderTarget(k),Ce.updateRenderTargetMipmap(k)),Se&&R.end(A),V.isScene===!0&&V.onAfterRender(A,V,me),ze.resetDefaultState(),J=-1,j=null,y.pop(),y.length>0?(P=y[y.length-1],Ce.setTextureUnits(P.state.textureUnits),ee===!0&&be.setGlobalState(A.clippingPlanes,P.state.camera)):P=null,p.pop(),p.length>0?N=p[p.length-1]:N=null,W!==null&&W.renderEnd()};function $c(V,me,Ee,Se){if(V.visible===!1)return;if(V.layers.test(me.layers)){if(V.isGroup)Ee=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(me);else if(V.isLight)P.pushLight(V),V.castShadow&&P.pushShadow(V);else if(V.isSprite){let $e=me.isArrayCamera?ie:q;if(!V.frustumCulled||V.intersectsFrustum($e)){Se&&_.setFromMatrixPosition(V.matrixWorld).applyMatrix4(le);let ke=_e.update(V),Ye=V.material;Ye.visible&&N.push(V,ke,Ye,Ee,_.z,null,me)}}else if(V.isMesh||V.isLine||V.isPoints){let $e=me.isArrayCamera?ie:q;if(!V.frustumCulled||V.intersectsFrustum($e)){let ke=_e.update(V),Ye=V.material;if(Se&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),_.copy(V.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),_.copy(ke.boundingSphere.center)),_.applyMatrix4(V.matrixWorld).applyMatrix4(le)),Array.isArray(Ye)){let tt=ke.groups;for(let ot=0,pt=tt.length;ot<pt;ot++){let Qe=tt[ot],ft=Ye[Qe.materialIndex];ft&&ft.visible&&N.push(V,ke,ft,Ee,_.z,Qe,me)}}else Ye.visible&&N.push(V,ke,Ye,Ee,_.z,null,me)}}}let Ge=V.children;for(let $e=0,ke=Ge.length;$e<ke;$e++)$c(Ge[$e],me,Ee,Se)}function qu(V,me,Ee,Se){let{opaque:Ae,transmissive:Ge,transparent:$e}=V;P.setupLightsView(Ee),ee===!0&&be.setGlobalState(A.clippingPlanes,Ee),Se&&xe.viewport(X.copy(Se)),Ae.length>0&&bo(Ae,me,Ee),Ge.length>0&&bo(Ge,me,Ee),$e.length>0&&bo($e,me,Ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Xu(V,me,Ee,Se){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[Se.id]===void 0){let Qe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[Se.id]=new xn(1,1,{generateMipmaps:!0,type:Qe?An:sn,minFilter:bi,samples:Math.max(4,Me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let Ge=P.state.transmissionRenderTarget[Se.id],$e=Se.viewport||X;Ge.setSize($e.z*A.transmissionResolutionScale,$e.w*A.transmissionResolutionScale);let ke=A.getRenderTarget(),Ye=A.getActiveCubeFace(),tt=A.getActiveMipmapLevel();A.setRenderTarget(Ge),A.getClearColor(F),Y=A.getClearAlpha(),Y<1&&A.setClearColor(16777215,.5),A.clear(),L&&Oe.render(Ee);let ot=A.toneMapping;A.toneMapping=ei;let pt=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),P.setupLightsView(Se),ee===!0&&be.setGlobalState(A.clippingPlanes,Se),bo(V,Ee,Se),Ce.updateMultisampleRenderTarget(Ge),Ce.updateRenderTargetMipmap(Ge),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ft=0,Vt=me.length;ft<Vt;ft++){let It=me[ft],{object:Ct,geometry:an,material:Je,group:mn}=It;if(Je.side===qt&&Ct.layers.test(Se.layers)){let wt=Je.side;Je.side=Zt,Je.needsUpdate=!0,Yu(Ct,Ee,Se,an,Je,mn),Je.side=wt,Je.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ce.updateMultisampleRenderTarget(Ge),Ce.updateRenderTargetMipmap(Ge))}A.setRenderTarget(ke,Ye,tt),A.setClearColor(F,Y),pt!==void 0&&(Se.viewport=pt),A.toneMapping=ot}function bo(V,me,Ee){let Se=me.isScene===!0?me.overrideMaterial:null;for(let Ae=0,Ge=V.length;Ae<Ge;Ae++){let $e=V[Ae],{object:ke,geometry:Ye,group:tt}=$e,ot=$e.material;ot.allowOverride===!0&&Se!==null&&(ot=Se),ke.layers.test(Ee.layers)&&Yu(ke,me,Ee,Ye,ot,tt)}}function Yu(V,me,Ee,Se,Ae,Ge){W!==null&&Ae.isNodeMaterial&&W.setObject(V,Ae),V.onBeforeRender(A,me,Ee,Se,Ae,Ge),V.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),Ae.onBeforeRender(A,me,Ee,Se,V,Ge),Ae.transparent===!0&&Ae.side===qt&&Ae.forceSinglePass===!1?(Ae.side=Zt,Ae.needsUpdate=!0,A.renderBufferDirect(Ee,me,Se,Ae,V,Ge),Ae.side=zi,Ae.needsUpdate=!0,A.renderBufferDirect(Ee,me,Se,Ae,V,Ge),Ae.side=qt):A.renderBufferDirect(Ee,me,Se,Ae,V,Ge),V.onAfterRender(A,me,Ee,Se,Ae,Ge)}function Zu(V){let me=0;for(let Ee of V)Ee.texture!==null&&me++;return me}function ds(V,me,Ee){me.isScene!==!0&&(me=U);let Se=ge.get(V),Ae=P.state.lights,Ge=P.state.shadowsArray,$e=Ae.state.version,ke=pe.getParameters(V,Ae.state,Ge,me,Ee,P.state.lightProbeGridArray),Ye=pe.getProgramCacheKey(ke),tt=Se.programs;Se.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?me.environment:null,Se.fog=me.fog;let ot=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;Se.envMap=S.get(V.envMap||Se.environment,ot),Se.envMapRotation=Se.environment!==null&&V.envMap===null?me.environmentRotation:V.envMapRotation,tt===void 0&&(V.addEventListener("dispose",it),tt=new Map,Se.programs=tt,Se.programVariants=new Map);let pt=tt.get(Ye);if(pt!==void 0){if(Se.currentProgram===pt&&Se.lightsStateVersion===$e)return Ju(V,ke),pt}else ke.uniforms=pe.getUniforms(V),W!==null&&V.isNodeMaterial&&W.build(V,Ee,ke),V.onBeforeCompile(ke,A),pt=pe.acquireProgram(ke,Ye),tt.set(Ye,pt),Se.uniforms=ke.uniforms;let Qe=Se.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&(Qe.clippingPlanes=be.uniform),Ju(V,ke),Se.needsLights=ep(V),Se.lightsStateVersion=$e,Se.needsLights&&(Qe.ambientLightColor.value=Ae.state.ambient,Qe.sunLights.value=Ae.state.sun,Qe.sunLightShadows.value=Ae.state.sunShadow,Qe.directionalLights.value=Ae.state.directional,Qe.directionalLightShadows.value=Ae.state.directionalShadow,Qe.spotLights.value=Ae.state.spot,Qe.spotLightShadows.value=Ae.state.spotShadow,Qe.rectAreaLights.value=Ae.state.rectArea,Qe.ltc_1.value=Ae.state.rectAreaLTC1,Qe.ltc_2.value=Ae.state.rectAreaLTC2,Qe.pointLights.value=Ae.state.point,Qe.pointLightShadows.value=Ae.state.pointShadow,Qe.hemisphereLights.value=Ae.state.hemi,Qe.sunShadowMatrix.value=Ae.state.sunShadowMatrix,Qe.sunShadowCascade.value=Ae.state.sunShadowCascade,Qe.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,Qe.spotLightMatrix.value=Ae.state.spotLightMatrix,Qe.spotLightMap.value=Ae.state.spotLightMap,Qe.pointShadowMatrix.value=Ae.state.pointShadowMatrix),Se.numLightProbeGrids=Zu(P.state.lightProbeGridArray),Se.currentProgram=pt,Se.uniformsList=null,pt}function Kd(V,me,Ee,Se,Ae){let Ge=ge.get(V),$e=Ge.currentProgram.id+","+Se+","+Ae,ke=Ge.programVariants.get($e);return ke===void 0?(ke=ds(V,me,Ee),Ge.programVariants.set($e,ke)):(Ge.currentProgram=ke,Ge.uniformsList=null,Ge.outputColorSpace=Se,Ge.toneMapping=Ae),ke}function $u(V){if(V.uniformsList===null){let me=V.currentProgram.getUniforms();V.uniformsList=es.seqWithValue(me.seq,V.uniforms)}return V.uniformsList}function Ju(V,me){let Ee=ge.get(V);Ee.outputColorSpace=me.outputColorSpace,Ee.batching=me.batching,Ee.batchingColor=me.batchingColor,Ee.instancing=me.instancing,Ee.instancingColor=me.instancingColor,Ee.instancingMorph=me.instancingMorph,Ee.skinning=me.skinning,Ee.morphTargets=me.morphTargets,Ee.morphNormals=me.morphNormals,Ee.morphColors=me.morphColors,Ee.morphTargetsCount=me.morphTargetsCount,Ee.numClippingPlanes=me.numClippingPlanes,Ee.numIntersection=me.numClipIntersection,Ee.vertexAlphas=me.vertexAlphas,Ee.vertexTangents=me.vertexTangents,Ee.toneMapping=me.toneMapping}function Qd(V,me,Ee,Se,Ae){me.isScene!==!0&&(me=U),Ce.resetTextureUnits();let Ge=me.fog,$e=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial?me.environment:null,ke=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:mt.workingColorSpace,Ye=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial&&!Se.envMap||Se.isMeshPhongMaterial&&!Se.envMap,tt=S.get(Se.envMap||$e,Ye),ot=Se.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,pt=!!Ee.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),Qe=!!Ee.morphAttributes.position,ft=!!Ee.morphAttributes.normal,Vt=!!Ee.morphAttributes.color,It=ei;Se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(It=A.toneMapping);let Ct=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,an=Ct!==void 0?Ct.length:0,Je=ge.get(Se),mn=P.state.lights;if(ee===!0&&(Q===!0||V!==j)){let Dt=V===j&&Se.id===J;be.setState(Se,V,Dt)}let wt=!1,Yi=!1;Se.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==mn.state.version||Ae.isBatchedMesh&&Je.batching===!1||!Ae.isBatchedMesh&&Je.batching===!0||Ae.isBatchedMesh&&Je.batchingColor===!0&&Ae._colorsTexture===null||Ae.isBatchedMesh&&Je.batchingColor===!1&&Ae._colorsTexture!==null||Ae.isInstancedMesh&&Je.instancing===!1||!Ae.isInstancedMesh&&Je.instancing===!0||Ae.isSkinnedMesh&&Je.skinning===!1||!Ae.isSkinnedMesh&&Je.skinning===!0||Ae.isInstancedMesh&&Je.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&Je.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&Je.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&Je.instancingMorph===!1&&Ae.morphTexture!==null||Je.envMap!==tt||Se.fog===!0&&Je.fog!==Ge||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==be.numPlanes||Je.numIntersection!==be.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==pt||Je.morphTargets!==Qe||Je.morphNormals!==ft||Je.morphColors!==Vt||Je.morphTargetsCount!==an||Je.numLightProbeGrids!==Zu(P.state.lightProbeGridArray)?wt=!0:(Je.outputColorSpace!==ke||Je.toneMapping!==It)&&(Yi=!0):(wt=!0,Je.__version=Se.version);let cn=Je.currentProgram;(wt===!0||Yi===!0)&&(cn=Yi===!0?Kd(Se,me,Ae,ke,It):ds(Se,me,Ae),W&&Se.isNodeMaterial&&W.onUpdateProgram(Se,cn,Je));let So=!1,Ci=!1,Zi=!1,_t=cn.getUniforms(),tn=Je.uniforms;if(xe.useProgram(cn.program)&&(So=!0,Ci=!0,Zi=!0),Se.id!==J&&(J=Se.id,Ci=!0),So||j!==V){xe.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),_t.setValue(E,"projectionMatrix",V.projectionMatrix),_t.setValue(E,"viewMatrix",V.matrixWorldInverse);let Kt=_t.map.cameraPosition;Kt!==void 0&&Kt.setValue(E,de.setFromMatrixPosition(V.matrixWorld)),Me.logarithmicDepthBuffer&&_t.setValue(E,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&_t.setValue(E,"isOrthographic",V.isOrthographicCamera===!0),j!==V&&(j=V,Ci=!0,Zi=!0)}if(Je.needsLights&&(mn.state.sunShadowMap.length>0&&_t.setValue(E,"sunShadowMap",mn.state.sunShadowMap,Ce),mn.state.directionalShadowMap.length>0&&_t.setValue(E,"directionalShadowMap",mn.state.directionalShadowMap,Ce),mn.state.spotShadowMap.length>0&&_t.setValue(E,"spotShadowMap",mn.state.spotShadowMap,Ce),mn.state.pointShadowMap.length>0&&_t.setValue(E,"pointShadowMap",mn.state.pointShadowMap,Ce)),Ae.isSkinnedMesh){_t.setOptional(E,Ae,"bindMatrix"),_t.setOptional(E,Ae,"bindMatrixInverse");let Dt=Ae.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),_t.setValue(E,"boneTexture",Dt.boneTexture,Ce))}Ae.isBatchedMesh&&(_t.setOptional(E,Ae,"batchingTexture"),_t.setValue(E,"batchingTexture",Ae._matricesTexture,Ce),_t.setOptional(E,Ae,"batchingIdTexture"),_t.setValue(E,"batchingIdTexture",Ae._indirectTexture,Ce),_t.setOptional(E,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&_t.setValue(E,"batchingColorTexture",Ae._colorsTexture,Ce));let Fn=Ee.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ae.update(Ae,Ee,cn),(Ci||Je.receiveShadow!==Ae.receiveShadow)&&(Je.receiveShadow=Ae.receiveShadow,_t.setValue(E,"receiveShadow",Ae.receiveShadow)),(Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial)&&Se.envMap===null&&me.environment!==null&&(tn.envMapIntensity.value=me.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=hv()),Ci){if(_t.setValue(E,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&jd(tn,Zi),Ge&&Se.fog===!0&&Re.refreshFogUniforms(tn,Ge),Re.refreshMaterialUniforms(tn,Se,O,he,P.state.transmissionRenderTarget[V.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Dt=g,Kt=0;for(let Yn of P.state.lightProbeGridArray)Yn.texture!==null&&(Dt.textures[Kt]=Yn.texture,Dt.min[Kt]=Yn.boundingBox.min,Dt.max[Kt]=Yn.boundingBox.max,Dt.resolution[Kt]=Yn.resolution,Dt.intensity[Kt]=Yn.intensity,Kt++);for(let Yn in Dt)Dt[Yn].length=Kt;tn.probesSH.value=Dt.textures,tn.probesMin.value=Dt.min,tn.probesMax.value=Dt.max,tn.probesResolution.value=Dt.resolution,tn.probesIntensity.value=Dt.intensity}es.upload(E,$u(Je),tn,Ce)}if(Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(es.upload(E,$u(Je),tn,Ce),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&_t.setValue(E,"center",Ae.center),_t.setValue(E,"modelViewMatrix",Ae.modelViewMatrix),_t.setValue(E,"normalMatrix",Ae.normalMatrix),_t.setValue(E,"modelMatrix",Ae.matrixWorld),Se.uniformsGroups!==void 0){let Dt=Se.uniformsGroups;for(let Kt=0,Yn=Dt.length;Kt<Yn;Kt++){let Qu=Dt[Kt];We.update(Qu,cn),We.bind(Qu,cn)}}return cn}function jd(V,me){V.ambientLightColor.needsUpdate=me,V.sunLights.needsUpdate=me,V.sunLightShadows.needsUpdate=me,V.directionalLights.needsUpdate=me,V.directionalLightShadows.needsUpdate=me,V.pointLights.needsUpdate=me,V.pointLightShadows.needsUpdate=me,V.spotLights.needsUpdate=me,V.spotLightShadows.needsUpdate=me,V.rectAreaLights.needsUpdate=me,V.hemisphereLights.needsUpdate=me}function ep(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(V,me,Ee){let Se=ge.get(V);Se.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),ge.get(V.texture).__webglTexture=me,ge.get(V.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:Ee,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,me){let Ee=ge.get(V);Ee.__webglFramebuffer=me,Ee.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(V,me=0,Ee=0){k=V,H=me,K=Ee;let Se=null,Ae=!1,Ge=!1;if(V){let ke=ge.get(V);if(ke.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(E.FRAMEBUFFER,ke.__webglFramebuffer),X.copy(V.viewport),$.copy(V.scissor),re=V.scissorTest,xe.viewport(X),xe.scissor($),xe.setScissorTest(re),J=-1;return}else if(ke.__webglFramebuffer===void 0)Ce.setupRenderTarget(V);else if(ke.__hasExternalTextures)Ce.rebindTextures(V,ge.get(V.texture).__webglTexture,ge.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let ot=V.depthTexture;if(ke.__boundDepthTexture!==ot){if(ot!==null&&ge.has(ot)&&(V.width!==ot.image.width||V.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(V)}}let Ye=V.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(Ge=!0);let tt=ge.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(tt[me])?Se=tt[me][Ee]:Se=tt[me],Ae=!0):V.samples>0&&Ce.useMultisampledRTT(V)===!1?Se=ge.get(V).__webglMultisampledFramebuffer:Array.isArray(tt)?Se=tt[Ee]:Se=tt,X.copy(V.viewport),$.copy(V.scissor),re=V.scissorTest}else X.copy(D).multiplyScalar(O).round(),$.copy(G).multiplyScalar(O).round(),re=ce;if(Ee!==0&&(Se=Z),xe.bindFramebuffer(E.FRAMEBUFFER,Se)&&xe.drawBuffers(V,Se),xe.viewport(X),xe.scissor($),xe.setScissorTest(re),Ae){let ke=ge.get(V.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+me,ke.__webglTexture,Ee)}else if(Ge){let ke=me;for(let Ye=0;Ye<V.textures.length;Ye++){let tt=ge.get(V.textures[Ye]);E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0+Ye,tt.__webglTexture,Ee,ke)}}else if(V!==null&&Ee!==0){let ke=ge.get(V.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,ke.__webglTexture,Ee)}J=-1};function Ku(V){let me=ge.get(V);return(me.__readFormat!==V.format||me.__readType!==V.type)&&(me.__readFormat=V.format,me.__readType=V.type,me.__formatReadable=Me.textureFormatReadable(V.format),me.__typeReadable=Me.textureTypeReadable(V.type)),me}this.readRenderTargetPixels=function(V,me,Ee,Se,Ae,Ge,$e,ke=0){if(!(V&&V.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ge.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&$e!==void 0&&(Ye=Ye[$e]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let tt=xe.getBoundFramebuffer(E.READ_FRAMEBUFFER);xe.bindFramebuffer(E.READ_FRAMEBUFFER,Ye);try{let ot=V.textures[ke],pt=ot.format,Qe=ot.type;V.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ke);let ft=Ku(ot);if(ft.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}me>=0&&me<=V.width-Se&&Ee>=0&&Ee<=V.height-Ae&&E.readPixels(me,Ee,Se,Ae,Fe.convert(pt),Fe.convert(Qe),Ge)}finally{xe.bindFramebuffer(E.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(V,me,Ee,Se,Ae,Ge,$e,ke=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ge.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&$e!==void 0&&(Ye=Ye[$e]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(me>=0&&me<=V.width-Se&&Ee>=0&&Ee<=V.height-Ae){let tt=xe.getBoundFramebuffer(E.READ_FRAMEBUFFER);xe.bindFramebuffer(E.READ_FRAMEBUFFER,Ye);let ot=V.textures[ke],pt=ot.format,Qe=ot.type;V.textures.length>1&&E.readBuffer(E.COLOR_ATTACHMENT0+ke);let ft=Ku(ot);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Vt),E.bufferData(E.PIXEL_PACK_BUFFER,Ge.byteLength,E.STREAM_READ),E.readPixels(me,Ee,Se,Ae,Fe.convert(pt),Fe.convert(Qe),0),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(E.READ_FRAMEBUFFER,tt);let It=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await wf(E,It,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Vt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,Ge),E.bindBuffer(E.PIXEL_PACK_BUFFER,null),E.deleteBuffer(Vt),E.deleteSync(It),Ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,me=null,Ee=0){let Se=Math.pow(2,-Ee),Ae=Math.floor(V.image.width*Se),Ge=Math.floor(V.image.height*Se),$e=me!==null?me.x:0,ke=me!==null?me.y:0;Ce.setTexture2D(V,0),xe.activeTexture(E.TEXTURE0),E.copyTexSubImage2D(E.TEXTURE_2D,Ee,0,0,$e,ke,Ae,Ge),xe.unbindTexture()},this.copyTextureToTexture=function(V,me,Ee=null,Se=null,Ae=0,Ge=0){let $e,ke,Ye,tt,ot,pt,Qe,ft,Vt,It=V.isCompressedTexture?V.mipmaps[Ge]:V.image;if(Ee!==null)$e=Ee.max.x-Ee.min.x,ke=Ee.max.y-Ee.min.y,Ye=Ee.isBox3?Ee.max.z-Ee.min.z:1,tt=Ee.min.x,ot=Ee.min.y,pt=Ee.isBox3?Ee.min.z:0;else{let _t=Math.pow(2,-Ae);$e=Math.floor(V.width*_t),ke=Math.floor(V.height*_t),V.isDataArrayTexture?Ye=It.depth:V.isData3DTexture?Ye=Math.floor(It.depth*_t):Ye=1,tt=0,ot=0,pt=0}Se!==null?(Qe=Se.x,ft=Se.y,Vt=Se.z):(Qe=0,ft=0,Vt=0);let Ct=Fe.convert(me.format),an=Fe.convert(me.type),Je;me.isData3DTexture?(Ce.setTexture3D(me,0),Je=E.TEXTURE_3D):me.isDataArrayTexture||me.isCompressedArrayTexture?(Ce.setTexture2DArray(me,0),Je=E.TEXTURE_2D_ARRAY):(Ce.setTexture2D(me,0),Je=E.TEXTURE_2D),xe.activeTexture(E.TEXTURE0),xe.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,me.flipY),xe.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),xe.pixelStorei(E.UNPACK_ALIGNMENT,me.unpackAlignment);let mn=xe.getParameter(E.UNPACK_ROW_LENGTH),wt=xe.getParameter(E.UNPACK_IMAGE_HEIGHT),Yi=xe.getParameter(E.UNPACK_SKIP_PIXELS),cn=xe.getParameter(E.UNPACK_SKIP_ROWS),So=xe.getParameter(E.UNPACK_SKIP_IMAGES);xe.pixelStorei(E.UNPACK_ROW_LENGTH,It.width),xe.pixelStorei(E.UNPACK_IMAGE_HEIGHT,It.height),xe.pixelStorei(E.UNPACK_SKIP_PIXELS,tt),xe.pixelStorei(E.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(E.UNPACK_SKIP_IMAGES,pt);let Ci=V.isDataArrayTexture||V.isData3DTexture,Zi=me.isDataArrayTexture||me.isData3DTexture;if(V.isDepthTexture){let _t=ge.get(V),tn=ge.get(me),Fn=ge.get(_t.__renderTarget),Dt=ge.get(tn.__renderTarget);xe.bindFramebuffer(E.READ_FRAMEBUFFER,Fn.__webglFramebuffer),xe.bindFramebuffer(E.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Kt=0;Kt<Ye;Kt++)Ci&&(E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ge.get(V).__webglTexture,Ae,pt+Kt),E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,ge.get(me).__webglTexture,Ge,Vt+Kt)),E.blitFramebuffer(tt,ot,tt+$e,ot+ke,Qe,ft,Qe+$e,ft+ke,E.DEPTH_BUFFER_BIT,E.NEAREST);xe.bindFramebuffer(E.READ_FRAMEBUFFER,null),xe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||V.isRenderTargetTexture||ge.has(V)){let _t=ge.get(V),tn=ge.get(me);xe.bindFramebuffer(E.READ_FRAMEBUFFER,se),xe.bindFramebuffer(E.DRAW_FRAMEBUFFER,C);for(let Fn=0;Fn<Ye;Fn++)Ci?E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,_t.__webglTexture,Ae,pt+Fn):E.framebufferTexture2D(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,_t.__webglTexture,Ae),Zi?E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,tn.__webglTexture,Ge,Vt+Fn):E.framebufferTexture2D(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_2D,tn.__webglTexture,Ge),Ae!==0?E.blitFramebuffer(tt,ot,tt+$e,ot+ke,Qe,ft,Qe+$e,ft+ke,E.COLOR_BUFFER_BIT,E.NEAREST):Zi?E.copyTexSubImage3D(Je,Ge,Qe,ft,Vt+Fn,tt,ot,$e,ke):E.copyTexSubImage2D(Je,Ge,Qe,ft,tt,ot,$e,ke);xe.bindFramebuffer(E.READ_FRAMEBUFFER,null),xe.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Zi?V.isDataTexture||V.isData3DTexture?E.texSubImage3D(Je,Ge,Qe,ft,Vt,$e,ke,Ye,Ct,an,It.data):me.isCompressedArrayTexture?E.compressedTexSubImage3D(Je,Ge,Qe,ft,Vt,It.width,It.height,Ye,Ct,It.data):E.texSubImage3D(Je,Ge,Qe,ft,Vt,$e,ke,Ye,Ct,an,It):V.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,Ge,Qe,ft,$e,ke,Ct,an,It.data):V.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,Ge,Qe,ft,It.width,It.height,Ct,It.data):E.texSubImage2D(E.TEXTURE_2D,Ge,Qe,ft,$e,ke,Ct,an,It);xe.pixelStorei(E.UNPACK_ROW_LENGTH,mn),xe.pixelStorei(E.UNPACK_IMAGE_HEIGHT,wt),xe.pixelStorei(E.UNPACK_SKIP_PIXELS,Yi),xe.pixelStorei(E.UNPACK_SKIP_ROWS,cn),xe.pixelStorei(E.UNPACK_SKIP_IMAGES,So),Ge===0&&me.generateMipmaps===!0&&me.mipmapsAutoUpdate===!0&&E.generateMipmap(Je),xe.unbindTexture()},this.initRenderTarget=function(V){ge.get(V).__webglFramebuffer===void 0&&Ce.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?Ce.setTextureCube(V,0):V.isData3DTexture?Ce.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?Ce.setTexture2DArray(V,0):Ce.setTexture2D(V,0),xe.unbindTexture()},this.resetState=function(){H=0,K=0,k=null,xe.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var wu=2560,Au=896,is=32,Pc=8,fv=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,dv=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${fv}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function fd(i,e,t){let n=await new Promise((A,B)=>{let W=new Image;W.onload=()=>A(W),W.onerror=B,W.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let A=0;A<r;A++){let B=A%12*r,W=(A/12|0)*r;for(let Z=0;Z<r;Z++)for(let se=0;se<r;se++)a[A*r*r+Z*r+se]=c[((W+Z)*s.width+B+se)*4]}let l=new Fr(a,r,r,r);l.format=jr,l.type=sn,l.minFilter=l.magFilter=Wt,l.wrapS=l.wrapT=l.wrapR=nn,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let A=new xn(wu,Au,{type:An,minFilter:Wt,magFilter:Wt,depthBuffer:!1,generateMipmaps:!1});return A.texture.wrapS=nn,A.texture.wrapT=Cn,A},f=u(),h=u(),d=u(),v=0,T=0,x=0,m=0,b=new rn({depthTest:!1,depthWrite:!1,blending:_i,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:dv}),I=new mi,g=new ir(-1,1,1,-1,0,1),N=new Ve(new xt(2,2),b);N.frustumCulled=!1,I.add(N);let P=new rn({side:Zt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:d.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),p=new Ve(new Bt(500,64,32),P);p.frustumCulled=!1,p.renderOrder=10;function y(){let A=v%is,B=v/is|0,W=wu/is,Z=Au/Pc,se=i.getRenderTarget(),C=i.autoClear;if(i.autoClear=!1,d.scissorTest=!0,d.scissor.set(A*W,B*Z,W,Z),d.viewport.set(0,0,wu,Au),b.uniforms.av.value=h.texture,b.uniforms.t.value=m,b.uniforms.gr.value=T%8,b.uniforms.mel.value=T?.34:1,i.setRenderTarget(d),i.render(I,g),i.setRenderTarget(se),i.autoClear=C,++v===is*Pc){v=0,T++;let H=f;return f=T>1?h:d,h=d,d=H,T===1&&(f=u()),m=x,P.uniforms.b.value=h.texture,P.uniforms.a.value=T>1?f.texture:h.texture,P.uniforms.f.value=0,!0}return P.uniforms.f.value=v/(is*Pc),!1}let R=null;return{voute:p,dome:P,m:b,carreau:y,get carte(){return h.texture},get cible(){return h},get cycles(){return T},avance(A){x+=A},temps(A){x=m=A},total:is*Pc}}var Tu=4.627578119180662,pv=-1.25,Eu={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},dd=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${Tu.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function pd(i,e,t,n="clapot"){let r=await new Promise((b,I)=>{let g=new Image;g.onload=()=>b(g),g.onerror=I,g.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let b=0;b<24;b++)a.set(c.getImageData(b%6*s,(b/6|0)*s,s,s).data,b*s*s*4);let l=new tr(a,s,s,24);l.format=yn,l.type=sn,l.magFilter=Wt,l.minFilter=bi,l.generateMipmaps=!0,l.wrapS=l.wrapT=nn,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],d=[];for(let b=0;b<=f;b++)for(let I=0;I<=u;I++){let g=I/u*2-1,N=b/f;h.push(Math.sign(g)*(Math.abs(g)*34+Math.pow(Math.abs(g),5)*2400),0,-.02-N*42-Math.pow(N,5)*2600)}for(let b=0;b<f;b++)for(let I=0;I<u;I++){let g=b*(u+1)+I,N=g+u+1;d.push(g,g+1,N,N,g+1,N+1)}let v=new st;v.setAttribute("position",new Ze(new Float32Array(h),3)),v.setIndex(d);let T=new rn({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new oe},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Xe},clair:{value:new Xe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${dd}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${pv.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${dd}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(Tu*Tu).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),x=b=>{let I=Eu[b],g=T.uniforms;g.am.value.set(...I.a),g.prof.value.setRGB(...I.prof),g.clair.value.setRGB(...I.clair);for(let N of["ecume","voir","bord","vit"])g[N].value=I[N]};x(n);let m=new Ve(v,T);return m.frustumCulled=!1,m.renderOrder=1,{mer:m,m:T,choix:x}}function dt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new st;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in f.attributes){if(!n.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;s[v]===void 0&&(s[v]=[]),s[v].push(f.attributes[v]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in f.morphAttributes){if(!r.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[v].length!==i[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;o[v]===void 0&&(o[v]=[]),o[v].push(f.morphAttributes[v]),d++}if(d!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let v;if(t)v=f.index.count;else if(f.attributes.position!==void 0)v=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,v,u),l+=v}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let d=i[h].index;for(let v=0;v<d.count;++v)f.push(d.getX(v)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=md(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let d=[];for(let T=0;T<o[u].length;++T)d.push(o[u][T][h]);let v=md(d);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(v)}}}return a}function md(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?fn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new Ze(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,d=u.count;h<d;h++)for(let v=0;v<t;v++){let T=u.getComponent(h,v);c.setComponent(h+f,v,T)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var mv=new Float64Array(1),Vy=new Int32Array(mv.buffer);var gd={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},rs=-1.15,Ru=8.1,Ue=rs-Ru,xd=-1.25,Dn=5.2,Cu=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),gv=i=>Dn+2.9*(1-Cu(-2.2,1.2,i))+.5*(1-Cu(-12,-3,i)),lo=i=>{let e=Math.max(0,(i-xd)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function ur(i,e){let t=Math.min(1,Math.max(0,(e-xd)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-lo(e))/n)),s=1.55+1.25*t,o=Ru*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=Cu(60,74,i);return Math.min(Ru,o)*(1-c*(.34-.26*t))}var vd=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),Si=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",vd).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},Vi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",vd).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function _d(i,e,t={}){let n=new kt,r=S=>new Promise((M,ne)=>n.load("quai/"+S+".webp?v=1",_e=>{_e.colorSpace=Ut,_e.anisotropy=Math.min(S.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),M(_e)},0,ne)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new gt,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new Xe},c2:{value:new Xe},c3:{value:new Xe}},d=S=>{let M=gd[S]||gd.rouge;h.c1.value.set(M[0]),h.c2.value.set(M[1]),h.c3.value.set(M[2])};d(t.coque||"rouge");let v=96,T=16,x=[],m=[],b=[],I=S=>{let M=x.length/3;for(let ne=0;ne<=v;ne++){let _e=ne/v,pe=_e<.55?.24*_e/.55:.24+.76*(_e-.55)/.45;for(let Re=0;Re<=T;Re++){let we=Re/T,ve=-2.4+(Dn+2.4)*we,be;be=lo(ve)+(74-lo(ve))*pe,ve=-2.4+(gv(be)+2.4)*we,be=lo(ve)+(74+.07*(ve-2)-lo(ve))*pe,x.push(be,ve,Ue+S*ur(be,ve)),m.push((be+12)/86,(ve+2.5)/11.5)}}for(let ne=0;ne<v;ne++)for(let _e=0;_e<T;_e++){let pe=M+ne*(T+1)+_e,Re=pe+T+1;S>0?b.push(pe,Re,pe+1,pe+1,Re,Re+1):b.push(pe,pe+1,Re,pe+1,Re+1,Re)}};I(1),I(-1);{let S=x.length/3;for(let M=0;M<=T;M++){let ne=-2.4+(Dn+2.4)*M/T,_e=74+.07*(ne-2),pe=ur(74,ne);for(let Re of[1,-1])x.push(_e,ne,Ue+Re*pe),m.push((60+Re*pe)/86,(ne+2.5)/11.5)}for(let M=0;M<T;M++){let ne=S+M*2;b.push(ne,ne+1,ne+2,ne+2,ne+1,ne+3)}}let g=new st;g.setAttribute("position",new Ze(new Float32Array(x),3)),g.setAttribute("uv",new Ze(new Float32Array(m),2)),g.setIndex(b),g.computeVertexNormals();let N=new At({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:qt});N.onBeforeCompile=S=>{Object.assign(S.uniforms,h),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(S,f)};let P=new Ve(g,N);l.add(P);let p=[],y=[],R=new Xe,A=(S,M)=>{let ne=S.attributes.position.count,_e=new Float32Array(ne*3);R.set(M);for(let pe=0;pe<ne;pe++)_e.set([R.r,R.g,R.b],pe*3);return S.setAttribute("color",new Ze(_e,3)),S.deleteAttribute("uv"),S.index?S.toNonIndexed():S},B=(S,M,ne,_e,pe,Re,we,ve=p)=>{let be=new Rt(M-S,_e-ne,Re-pe);be.translate((S+M)/2,(ne+_e)/2,(pe+Re)/2),ve.push(A(be,we))},W=new bt,Z=new oe(0,1,0),se=(S,M,ne,_e,pe=6)=>{let Re=new oe(...S),we=new oe(...M).sub(Re),ve=we.length(),be=new Ke(ne,ne,ve,pe,1);be.applyQuaternion(W.setFromUnitVectors(Z,we.normalize())),be.translate((S[0]+M[0])/2,(S[1]+M[1])/2,(S[2]+M[2])/2),p.push(A(be,_e))},C="#d9d4c6",H="#5c6266",K="#5a2c22",k="#17191b",J="#c08a1e",j=(S,M,ne=C,_e=1.5,pe=1.05)=>{for(let Re=0;Re<S.length-1;Re++){let[we,ve]=S[Re],[be,Ne]=S[Re+1],Oe=Math.hypot(be-we,Ne-ve),ae=Math.max(1,Math.round(Oe/_e));for(let Te=0;Te<=ae;Te++){let Ie=we+(be-we)*Te/ae,Fe=ve+(Ne-ve)*Te/ae;se([Ie,M,Fe],[Ie,M+pe,Fe],.022,ne,4)}for(let Te of[.38,.72,1.05])se([we,M+Te*pe,ve],[be,M+Te*pe,Ne],Te>1?.026:.016,ne,4)}};{let S=[],M=[],ne=(pe,Re,we,ve,be)=>{let Ne=S.length/3;for(let Oe=0;Oe<=ve;Oe++){let ae=pe+(Re-pe)*Oe/ve,Te=ur(ae,we)-.05;S.push(ae,we,Ue+Te,ae,we,Ue-Te)}for(let Oe=0;Oe<ve;Oe++){let ae=Ne+Oe*2;M.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3)}};ne(-11.1,-2.3,7,26),ne(-2.6,74,Dn,44);let _e=new st;_e.setAttribute("position",new Ze(new Float32Array(S),3)),_e.setIndex(M),_e.computeVertexNormals(),p.push(A(_e.toNonIndexed(),K))}B(-2.4,-2.25,Dn,7.02,Ue-ur(-2.45,5.2)+.12,Ue+ur(-2.45,5.2)-.12,C),B(2.4,55.2,Dn,6.5,Ue-6.4,Ue+6.4,"#3c4246");let X=[2.9,16,29.1,42.2],$=12.19,re=2.59;for(let S of X){for(let M of[S+.15,S+$-.15])for(let ne of[1,-1])B(M-.16,M+.16,Dn,6.6,Ue+ne*7.35-.16,Ue+ne*7.35+.16,H),se([M,Dn,Ue+ne*6.5],[M,6.5,Ue+ne*7.3],.05,H,4);B(S,S+$,6.48,6.6,Ue-7.5,Ue+7.5,H)}for(let S of[15.1,28.2,41.3]){for(let M=0;M<=6;M++)B(S+.38,S+.52,Dn,11.6,Ue-7.5+M*2.5-.07,Ue-7.5+M*2.5+.07,H);for(let M of[6.6,9.1,11.6])B(S+.12,S+.78,M-.08,M,Ue-7.6,Ue+7.6,H);j([[S+.45,Ue+7.6],[S+.45,Ue-7.6]],11.6,J,2.5)}j([[1.3,rs-.12],[43.4,rs-.12]],Dn,C,1.55),j([[47.2,rs-.12],[62,rs-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],Dn,C,1.55);for(let S of[1,-1]){let M=new Ke(.55,.55,1.2,18);M.rotateX(Math.PI/2),M.translate(-4.4,7.75,Ue+S*1.5),p.push(A(M,"#3c5a4a")),B(-5.1,-3.7,7,7.35,Ue+S*1.5-.75,Ue+S*1.5+.75,H);for(let ne of[0,.55])se([-7.6+ne,7,Ue+S*2.2],[-7.6+ne,7.55,Ue+S*2.2],.14,k,10)}se([-6.3,7,Ue],[-6.3,15.5,Ue],.16,C,10),se([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,C),B(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,k),se([-6.3,13.5,Ue],[-2.5,7,Ue],.05,C);{let ne=Ue+ur(-5.6,5.55),_e=new Ke(.55,.6,.3,18);_e.rotateX(Math.PI/2),_e.rotateX(.42),_e.rotateY(-.52),_e.translate(-5.6,5.55,ne-.02),p.push(A(_e,"#2a2d30")),se([-5.6,5.55+.25,ne+.16],[-5.6-.05,5.55-.9,ne-.16],.13,k,8),se([-5.6-.75,5.55-.72,ne-.24],[-5.6+.62,5.55-.85,ne+.18],.17,k,8),se([-5.6-.75,5.55-.72,ne-.24],[-5.6-.85,5.55-.05,ne-.08],.1,k,6),se([-5.6+.62,5.55-.85,ne+.18],[-5.6+.72,5.55-.15,ne+.3],.1,k,6)}let F=56.2,Y=65.4,te=7.1;[[5.2,te],[7.9,te],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([S,M],ne)=>{B(F+(ne>1?.5:0),Y-ne*.25,S,S+2.7,Ue-M,Ue+M,C),B(F-.35+(ne>1?.5:0),Y+.7-ne*.25,S+2.6,S+2.74,Ue-M-.75,Ue+M+.75,"#b9b5a8"),ne<4&&j([[Y+.6-ne*.25,Ue+M+.7],[F-.3+(ne>1?.5:0),Ue+M+.7]],S+2.74,C,1.6);for(let _e=0;_e<4;_e++){let pe=F+1.35+(ne>1?.4:0)+_e*1.95;B(pe,pe+.62,S+1.15,S+1.95,Ue+M-.02,Ue+M+.035,"#0d1216",y),B(pe-.07,pe+.69,S+1.08,S+2.02,Ue+M-.02,Ue+M+.022,"#9f9b8f")}for(let _e=0;_e<6;_e++){let pe=Ue-M+1+_e*2.25;B(F+(ne>1?.5:0)-.035,F+(ne>1?.5:0)+.02,S+1.15,S+1.95,pe,pe+.7,"#0d1216",y)}}),B(F+.2,Y-2.6,18.7,21.5,Ue-5.6,Ue+5.6,C),B(F+.1,Y-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",y);for(let S=0;S<=10;S++)B(F+.05,F+.14,19.7,20.8,Ue-5.66+S*1.13-.05,Ue-5.66+S*1.13+.05,C);for(let S=0;S<=5;S++)B(F+.15+S*1.32,F+.25+S*1.32,19.7,20.8,Ue+5.6,Ue+5.69,C);B(F-.1,Y-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),B(F+.3,F+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let S of[1,-1])B(F+.35,F+.42,18.7,19.8,Ue+S*5.6+(S>0?0:-3.1),Ue+S*5.6+(S>0?3.1:0),C),B(F+.35,F+2.55,18.7,19.8,Ue+S*8.66-.03,Ue+S*8.66+.03,C),se([F+1.4,16,Ue+S*6.6],[F+1.4,18.56,Ue+S*8.3],.09,C);j([[Y-2.3,Ue+5.8],[F,Ue+5.8],[F,Ue-5.8]],21.66),se([F+3.2,21.6,Ue],[F+3.2,28.5,Ue],.2,C,10);for(let[S,M]of[[24.2,1.7],[26.4,1.2]])se([F+3.2,S,Ue-M],[F+3.2,S,Ue+M],.06,C),B(F+2.3,F+2.55,S+.25,S+.47,Ue-M,Ue+M,"#e9e4d8"),se([F+2.42,S,Ue],[F+2.42,S+.25,Ue],.1,H);for(let S of[1,-1])se([F+3.2,27,Ue],[F+5.2,21.6,Ue+S*1.6],.05,C);for(let[S,M,ne]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])se([F+S,21.6,Ue+M],[F+S,21.6+ne,Ue+M],.025,C,4);B(66.6,70.2,Dn,14.2,Ue-2.4,Ue+2.4,C),B(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),B(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let S of[-.8,0,.8])se([68.3,19,Ue+S],[68.5,20,Ue+S],.22,k,10);{let S=new Ke(.95,.95,4.4,16);S.scale(1,1,1),S.rotateZ(Math.PI/2),S.translate(61,9.4,Ue+8.55);let M=A(S,"#c4561c");B(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),p.push(M);for(let ne of[59.3,62.7])se([ne,7.9,Ue+7.1],[ne,11.6,Ue+8.5],.11,C),se([ne,11.6,Ue+8.5],[ne,10.2,Ue+8.55],.03,k,4);for(let ne of[-1,1]){let _e=new Ke(.25,.95,1,16);_e.rotateZ(-ne*Math.PI/2),_e.translate(61+ne*2.7,9.4,Ue+8.55),p.push(A(_e,"#c4561c"))}}{let S=[45.6,5.1,-.55],M=[35.4,.28,.55];for(let ne of[0,.8]){se([S[0],S[1],S[2]+ne],[M[0],M[1],M[2]+ne],.07,"#a9adb0"),se([S[0],S[1]+1,S[2]+ne],[M[0],M[1]+1,M[2]+ne],.03,"#a9adb0");for(let _e=0;_e<=8;_e++){let pe=_e/8,Re=S[0]+(M[0]-S[0])*pe,we=S[1]+(M[1]-S[1])*pe,ve=S[2]+(M[2]-S[2])*pe+ne;se([Re,we,ve],[Re,we+1,ve],.022,"#a9adb0",4)}}for(let ne=0;ne<30;ne++){let _e=(ne+.5)/30,pe=S[0]+(M[0]-S[0])*_e,Re=S[1]+(M[1]-S[1])*_e,we=S[2]+(M[2]-S[2])*_e;B(pe-.13,pe+.13,Re-.02,Re+.02,we,we+.8,"#777c80")}B(45.3,47.2,5.1,5.2,rs-.3,.3,H)}for(let S=-15;S<70;S+=8.5)if(S>-4){let M=new Ke(.5,.5,2.1,16);M.rotateZ(Math.PI/2),M.translate(S,-.55,-.58),p.push(A(M,"#131313"))}let O=[-16.5,-5.5,12.5,27.5];for(let S of O){let M=new qn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(ne=>new Pe(...ne)),40);M.translate(S,0,.78),p.push(A(M,"#4a4f52"));{let ne=new Ke(.308,.3,.05,40);ne.translate(S,.7,.78),p.push(A(ne,"#c9921f"))}B(S-.42,S+.42,0,.035,.36,1.2,"#33302c")}let w=new At({vertexColors:!0,roughness:.62,side:qt});w.onBeforeCompile=S=>{S.uniforms.cq={value:s},S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(S,f)};let z=new Ve(dt(p),w);l.add(z);let D=new At({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});D.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let G=new Ve(dt(y),D);l.add(G);let ce=.036,q=[],ie=(S,M,ne,_e,pe=1)=>{let we=.2+ce,ve=S[0]-M,be=S[2]-.78,Ne=Math.hypot(ve,be),Oe=Math.atan2(be,ve)+pe*Math.acos(we/Ne),ae=[M+Math.cos(Oe)*we,ne,.78+Math.sin(Oe)*we],Te=[];for(let He=0;He<=18;He++){let Be=1-Math.pow(1-He/18,1.6);Te.push(new oe(S[0]+(ae[0]-S[0])*Be,S[1]+(ae[1]-S[1])*Be-_e*4*Be*(1-Be),S[2]+(ae[2]-S[2])*Be))}let Ie=46,Fe=2.85;for(let He=1;He<=Ie;He++){let Be=He/Ie,it=Oe+pe*Be*Fe*6.2832,Lt=ne-Be*Fe*ce*2.02;Te.push(new oe(M+Math.cos(it)*we,Lt,.78+Math.sin(it)*we))}let ze=Oe+pe*Fe*6.2832,We=ne-Fe*ce*2.02;for(let[He,Be,it]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new oe(M+Math.cos(ze+pe*He)*(we+it),Math.max(ce+.02,We+Be),.78+Math.sin(ze+pe*He)*(we+it)));let et=new vi(new Ln(Te,!1,"centripetal"),230,ce,8),Le=et.attributes.uv,ct=new Float32Array(Le.count*3);for(let He=0;He<Le.count;He++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(He)*12.566));ct.set([.5*Be,.4*Be,.25*Be],He*3)}et.setAttribute("color",new Ze(ct,3)),et.userData.l=1,q.push(et.toNonIndexed());{let He=Te[Te.length-1],Be=new Bt(ce*1.12,10,8);Be.translate(He.x,He.y,He.z);let it=Be.attributes.uv;for(let Jt=0;Jt<it.count;Jt++)it.setXY(Jt,0,0);let Lt=new Float32Array(it.count*3);for(let Jt=0;Jt<it.count;Jt++)Lt.set([.1,.085,.06],Jt*3);Be.setAttribute("color",new Ze(Lt,3)),q.push(Be.toNonIndexed())}},ee=S=>Ue+ur(S,7.3)+.05;ie([-9.2,7.25,ee(-9.2)],-16.5,.55,.55),ie([-8.6,7.25,ee(-8.6)],-16.5,.325,.8),ie([-3.4,7.25,ee(-3.4)],-5.5,.5,.12),ie([-2.2,7.2,ee(-2.2)],12.5,.5,.6,-1);let Q=new Ve(dt(q),(()=>{let S=new At({vertexColors:!0,roughness:.95});return S.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),Si(M,f)},S})());l.add(Q);let le=new Rt($,re,2.44),de=le.attributes.uv,_={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},U=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((S,M)=>{let[ne,_e,pe,Re]=_[S];for(let we=0;we<4;we++){let ve=M*4+we,be=de.getX(ve),Ne=de.getY(ve);de.setXY(ve,(ne+1+be*(pe-2))/2048,1-(_e+1+(1-Ne)*(Re-2))/1024),M<2?U[ve*2]=256/2048:M>3&&(U[ve*2+1]=-256/1024)}}),le.setAttribute("saut",new Ze(U,2));let L=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],ue=7,E=()=>(ue=ue*16807%2147483647)/2147483647,fe=[],ye=[3,4,5,5];X.forEach((S,M)=>{for(let ne=0;ne<6;ne++){let _e=ye[M]-(E()<.3?1:0);ne===0&&(_e=[2,4,3,5][M]);for(let pe=0;pe<_e;pe++)fe.push([S,6.6+pe*(re+.012),Ue+7.5-1.25-ne*2.5])}});let Me=new At({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});Me.onBeforeCompile=S=>{S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(S,f)};let xe=new on(le,Me,fe.length),De=new Float32Array(fe.length*4),ge=new je;return fe.forEach(([S,M,ne],_e)=>{let pe=E()*4|0,Re=pe===0?[1,8,0][E()*3|0]:pe===1?[2,6,7][E()*3|0]:E()*L.length|0;R.set(L[Re]).multiplyScalar(.8+.4*E()),De.set([R.r,R.g,R.b,pe],_e*4),ge.makeTranslation(S+$/2+(E()-.5)*.03,M+re/2,ne+(E()-.5)*.03),xe.setMatrixAt(_e,ge)}),le.setAttribute("teinte",new gi(De,4)),xe.frustumCulled=!1,l.add(xe),l.traverse(S=>{S.isMesh&&(S.castShadow=S.receiveShadow=!0,S.renderOrder=-1)}),G.castShadow=!1,{pile:S=>{let M=le.clone(),ne=new on(M,Me,S.length),_e=new Float32Array(S.length*4);return S.forEach(([pe,Re,we,ve],be)=>{let Ne=E()*4|0;R.set(L[E()*L.length|0]).multiplyScalar(.8+.4*E()),_e.set([R.r,R.g,R.b,Ne],be*4),ge.makeRotationY(ve||0).setPosition(pe,Re+re/2,we),ne.setMatrixAt(be,ge)}),M.setAttribute("teinte",new gi(_e,4)),ne.computeBoundingSphere(),ne.castShadow=ne.receiveShadow=!0,ne},G:l,BO:O,vitres:G,pieces:z,cq:s,couleur:d,n:fe.length,tri:()=>l.children.reduce((S,M)=>S+(M.geometry.index?M.geometry.index.count:M.geometry.attributes.position.count)/3*(M.count||1),0)}}async function yd(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new gt,f=[],h=[],d=new Xe,v=11,T=()=>(v=v*16807%2147483647)/2147483647,x=(Y,te)=>{let he=Y.attributes.position.count,O=new Float32Array(he*3);d.set(te);for(let w=0;w<he;w++)O.set([d.r,d.g,d.b],w*3);return Y.setAttribute("color",new Ze(O,3)),Y.deleteAttribute("uv"),Y.index?Y.toNonIndexed():Y},m=(Y,te,he,O,w,z,D,G=f)=>{let ce=new Rt(te-Y,O-he,z-w);ce.translate((Y+te)/2,(he+O)/2,(w+z)/2),G.push(x(ce,D))},b=new bt,I=new oe(0,1,0),g=(Y,te,he,O,w=6,z=he)=>{let D=new oe(...Y),G=new oe(...te).sub(D),ce=G.length(),q=new Ke(z,he,ce,w,1);q.applyQuaternion(b.setFromUnitVectors(I,G.normalize())),q.translate((Y[0]+te[0])/2,(Y[1]+te[1])/2,(Y[2]+te[2])/2),f.push(x(q,O))},N=(Y,te,he,O,w,z,D=Math.PI)=>{let G=document.createElement("canvas");G.width=512,G.height=Math.round(512*te/Y);let ce=G.getContext("2d");he(ce,G.width,G.height);let q=new Qt(G);q.colorSpace=yt,q.anisotropy=4;let ie=new At({map:q,roughness:.6});ie.onBeforeCompile=Q=>e(Q,t);let ee=new Ve(new xt(Y,te),ie);ee.rotation.y=D,ee.position.set(O,w,z),u.add(ee)},P=(Y,te,he,O,w,z)=>{Y.fillStyle=z,Y.font=`700 ${w}px Oswald`,Y.textAlign="center",Y.textBaseline="middle",Y.fillText(te,he,O)};try{await document.fonts.load("700 40px Oswald")}catch{}let p=[],y=(Y,te,he)=>p.push([Y,te,he]),R="#6f777b",A=33.6,B=[],W=[],Z=[],se=[],C=[],H=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],K=(Y,te,he,O,w,z,D,G)=>{let ce=new oe(...Y),q=new oe(...te).sub(ce).cross(new oe(...he).sub(ce)).normalize();for(let[ie,ee]of[[Y,O],[te,w],[he,z]])B.push(...ie),W.push(...ee),Z.push(D.r,D.g,D.b),se.push(G),C.push(q.x,q.y,q.z)},k=(Y,te,he,O,w,z,D,G)=>{K(Y,te,he,[0,0],[w,0],[w,z],D,G),K(Y,he,O,[0,0],[w,z],[0,z],D,G)},J=(Y,te,he,O,w,z=0)=>{let D=new Xe(H[T()*H.length|0]).lerp(new Xe("#a39c92"),.35).multiplyScalar(.4+.2*T()),G=1+Math.floor(T()*90),ce=new Xe("#a65a3c").lerp(new Xe("#8a7566"),.35).multiplyScalar(.42+.25*T()),q=Y+he,ie=te+O,ee=z+w;k([q,z,te],[Y,z,te],[Y,ee,te],[q,ee,te],he,w,D,G),k([Y,z,te],[Y,z,ie],[Y,ee,ie],[Y,ee,te],O,w,D,G),k([q,z,ie],[q,z,te],[q,ee,te],[q,ee,ie],O,w,D,G);let Q=.5,le=1.1+O*.1,de=te+O/2;if(k([q+Q,ee-.1,te-Q],[Y-Q,ee-.1,te-Q],[Y-Q,ee+le,de],[q+Q,ee+le,de],he,1,ce,-G),k([Y-Q,ee-.1,ie+Q],[q+Q,ee-.1,ie+Q],[q+Q,ee+le,de],[Y-Q,ee+le,de],he,1,ce,-G),K([Y,ee,te],[Y,ee,ie],[Y,ee+le,de],[0,0],[0,0],[0,0],D,-.5),K([q,ee,ie],[q,ee,te],[q,ee+le,de],[0,0],[0,0],[0,0],D,-.5),T()<.7){let _=new Xe("#b98d6e"),U=Y+he*(.2+.6*T());k([U+1.1,ee,de-.3],[U,ee,de-.3],[U,ee+le+1.1,de-.3],[U+1.1,ee+le+1.1,de-.3],1,1,_,-.5)}};for(let[Y,te,he,O]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let w=-Y*1.55;for(;w<Y*1.55;){let z=(8+T()*9)*O;T()>.06&&J(w,Y+T()*3,z-.05,12,he*(.72+.5*T()),te),w+=z}}let j=new st;for(let[Y,te,he]of[["position",B,3],["uv",W,2],["color",Z,3],["graine",se,1],["normal",C,3]])j.setAttribute(Y,new Ze(new Float32Array(te),he));let X=new At({vertexColors:!0,roughness:.9});X.onBeforeCompile=Y=>{Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(Y,t),r(Y,46e3)};let $=new Ve(j,X);l||u.add($);{let Y=[],te=[],O=Q=>62*Math.exp(-Math.pow((Q+70)/85,2))+36*Math.exp(-Math.pow((Q-190)/120,2))+30*Math.exp(-Math.pow((Q+330)/130,2))+5*Math.sin(Q*.045)+2.6*Math.sin(Q*.13+1)+14;for(let Q=0;Q<=120;Q++){let le=-520+1040*Q/120;Y.push(le,-2,232,le,O(le)*.55,262,le,O(le),310)}for(let Q=0;Q<120;Q++)for(let le=0;le<2;le++){let de=Q*3+le;te.push(de,de+1,de+3,de+3,de+1,de+4)}let w=new st;w.setAttribute("position",new Ze(new Float32Array(Y),3)),w.setIndex(te),w.computeVertexNormals();let z=[];z.push(x(w,"#5d6147"));let D=(Q,le,de,_,U,L,ue)=>m(Q,le,de,_,U,L,ue,z),G=-70,ce=78;D(G-16,G+16,ce-8,ce+1,300,318,"#7d7263"),D(G-5,G+12,ce,ce+11,303,313,"#8f8474"),D(G-11,G-5,ce,ce+27,304,312,"#948977");let q=new Ke(.6,3.1,5,10);q.translate(G-8,ce+29.5,308),z.push(x(q,"#c9b48c")),D(G-8.7,G-7.3,ce+32,ce+38,307.3,308.7,"#d9a441");let ie=new Wn(5.2,2);ie.scale(1,1.1,1),ie.translate(G+7,ce+11,308),z.push(x(ie,"#a9a79c"));let ee=new At({vertexColors:!0,roughness:1,side:qt});ee.onBeforeCompile=Q=>{e(Q,t),r(Q,12e4)},u.add(new Ve(dt(z),ee))}if(i==="a"){if(!c){let te=new xt(420,32);te.rotateX(-Math.PI/2),te.translate(0,.012,50.2);let he=new At({map:s,roughness:.9});he.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(D,t),r(D,6e4)};let O=new Ve(te,he);if(u.add(O),m(-210,210,0,.14,38.8,39.05,"#8d8479"),m(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let D=[-11.2,-3.6];for(let[q,ie]of[[-80,D[0]-.3],[D[1]+.3,80]]){m(q,ie,0,.42,A-.14,A+.14,"#67625a");let ee=Math.round((ie-q)/2.6);for(let L=0;L<=ee;L++){let ue=q+(ie-q)*L/ee;g([ue,.3,A],[ue,2.9,A],.036,R,8),g([ue,2.9,A],[ue,3.25,A+.3],.024,R,5)}for(let L of[.5,1.7,2.86])g([q,L,A],[ie,L,A],.018,R,5);for(let L of[.25,.6,.95])g([q,2.9+.35*L,A+.3*L],[ie,2.9+.35*L,A+.3*L],.008,"#8d9397",4);let Q=ie-q,le=new xt(Q,2.4),de=le.attributes.uv;for(let L=0;L<de.count;L++)de.setXY(L,de.getX(L)*Q,de.getY(L)*2.4);le.translate(0,1.68,0),le.translate((q+ie)/2,0,A);let _=new At({color:"#8f989c",roughness:.5,transparent:!0,side:qt,depthWrite:!1});_.onBeforeCompile=L=>{L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(L,t)};let U=new Ve(le,_);U.renderOrder=20,u.add(U)}for(let q of D)m(q-.3,q+.3,0,3.1,A-.3,A+.3,"#6f675c"),m(q-.37,q+.37,3.1,3.24,A-.37,A+.37,"#7d7467");let G=D[0]+.35,ce=D[1]-.35;for(let q of[.18,1.2,2.55])m(G,ce,q-.05,q+.05,A-.04,A+.04,"#2f4d5e");for(let q of[G,(G+ce)/2,ce])m(q-.05,q+.05,.13,2.6,A-.04,A+.04,"#2f4d5e");for(let q=G+.16;q<ce;q+=.16)g([q,.2,A],[q,2.55,A],.014,"#37596c",5);N(1.5,.9,(q,ie,ee)=>{q.fillStyle="#e7e2d4",q.fillRect(0,0,ie,ee),q.fillStyle="#8a2a1e",q.fillRect(0,0,ie,ee*.34),P(q,"QUAI 3",ie/2,ee*.18,80,"#f2ecdd"),P(q,"ACC\xC8S R\xC9SERV\xC9",ie/2,ee*.55,64,"#23282c"),P(q,"AUX DOCKERS",ie/2,ee*.82,64,"#23282c")},(G+ce)/2+1.9,1.75,A-.06)}let w=-1.6,z=36.2;m(w,w+2.8,0,.16,z,z+2.6,"#67625a"),m(w+.08,w+2.72,.16,1.05,z+.08,z+2.52,"#9c9686"),m(w+.08,w+2.72,2.25,2.55,z+.08,z+2.52,"#9c9686"),m(w-.2,w+3,2.55,2.68,z-.25,z+2.85,"#8a2a1e");for(let D of[w+.08,w+1.36,w+2.62])m(D,D+.1,1.05,2.25,z+.08,z+.18,"#9c9686");m(w+.14,w+2.66,1.05,2.25,z+.12,z+2.48,"#1a1d1f",h),g([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let D=0;D<9;D++)g([-3.2-D*.75,1,37],[-3.95-D*.75,1,37],.045,D%2?"#a52a1c":"#e9e4d8",8);g([-9.9,0,37],[-9.9,.95,37],.05,R);for(let[D,G]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let ce=G<45?1:-1;g([D,0,G],[D,7.2,G],.085,"#3c4448",8,.05),g([D,7.1,G],[D,7.5,G+ce*1.5],.04,"#3c4448",6),m(D-.14,D+.14,7.42,7.54,G+ce*1.35,G+ce*2,"#3c4448"),y(D,7.38,G+ce*1.7)}}let Y=(te,he,O)=>{g([te,0,he],[te+.5,O*.72,he],.2,"#4b3a2c",7,.13);for(let w=0;w<4;w++){let z=w*1.57+T();g([te+.5,O*.68,he],[te+.5+Math.cos(z)*1.7,O*.9,he+Math.sin(z)*1.5],.07,"#4b3a2c",5,.04)}for(let w=0;w<34;w++){let z=.45+T()*.65,D=new Wn(z,1),G=D.attributes.position,ce=D.attributes.normal;for(let ee=0;ee<G.count;ee++){let Q=Math.round(G.getX(ee)/z*9),le=Math.round(G.getY(ee)/z*9),de=Math.round(G.getZ(ee)/z*9),_=.72+.5*Math.abs(Math.sin(Q*1.7+le*3.1+de*2.3+w)),U=Math.hypot(Q,le,de)||1;G.setXYZ(ee,G.getX(ee)*_,G.getY(ee)*_*.55,G.getZ(ee)*_),ce.setXYZ(ee,Q/U,le/U+.25,de/U)}let q=T()*6.28,ie=Math.sqrt(T())*2.9;D.translate(te+.5+Math.cos(q)*ie,O*.95+T()*.75-ie*.13,he+Math.sin(q)*ie),f.push(x(D,["#2b361f","#38442a","#434c2c","#323c22"][T()*4|0]))}};a||(Y(-29,58.6,9),Y(-17.5,59,10.5),Y(8.5,58.7,9.6),Y(13.5,60,8.4),Y(29,58.8,10.2),Y(-44,59,9),Y(44,59,9.6))}else{let Y=ee=>new Promise((Q,le)=>new kt().load("quai/"+ee+".webp?v=1",de=>{de.colorSpace=Ut,de.wrapS=Yt,de.anisotropy=4,Q(de)},0,le)),[te,he]=await Promise.all([Y("mur"),Y("mur_r")]),O=160,w=4.6,z=[-11.4,-4.2],D=[];for(let[ee,Q,le]of[[-80,z[0],0],[z[1],80,0],[z[0],z[1],3.55]]){let de=new xt(Q-ee,w-le);de.rotateY(Math.PI);let _=de.attributes.uv;de.translate((ee+Q)/2,(w+le)/2,A);for(let U=0;U<_.count;U++)_.setXY(U,(-de.attributes.position.getX(U)+80)/18,de.attributes.position.getY(U)/w);D.push(de)}let G=(ee,Q,le,de)=>{let _=new Rt(Q-ee,le,.3+A-de);_.translate((ee+Q)/2,le/2,(de+A+.3)/2);let U=_.attributes.uv,L=_.attributes.position;for(let ue=0;ue<U.count;ue++)U.setXY(ue,(L.getX(ue)+L.getZ(ue)*.6+ee*2.7)/18,Math.min(.935,L.getY(ue)/w));D.push(_)};for(let ee=-77;ee<80;ee+=7.6){let Q=ee+.6;Q>z[0]-.9&&Q<z[1]+.9||G(Q-.32,Q+.32,4.6,A-.22)}for(let ee of z)G(ee-.32,ee+.32,4.95,A-.26);let ce=new At({map:te,normalMap:he,normalScale:new Pe(1,1),roughness:.92});ce.onBeforeCompile=ee=>{ee.uniforms.gra={value:s},ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(ee,t)};let q=new Ve(dt(D),ce);u.add(q),m(-80,80,4.6,4.74,A-.12,A+.5,"#6e6658");for(let ee=0;ee<18;ee++){let Q=z[0]+.32+ee*(z[1]-z[0]-.64)/18,le=Q+(z[1]-z[0]-.64)/18;m(Q+.012,le-.012,.08,3.5,A+(ee%2?.1:.13),A+.2,"#2c5a63")}for(let ee of[.35,1.8,3.3])m(z[0]+.32,z[1]-.32,ee-.07,ee+.07,A+.03,A+.14,"#264d55");m((z[0]+z[1])/2-.04,(z[0]+z[1])/2+.04,.08,3.5,A,A+.14,"#1e3d44"),g([(z[0]+z[1])/2-.5,1.3,A-.02],[(z[0]+z[1])/2+.5,1.3,A-.02],.03,"#1b1d1f"),N(2.5,.8,(ee,Q,le)=>{ee.fillStyle="#8a2a1e",ee.fillRect(0,0,Q,le),P(ee,"QUAI 3",Q/2,le*.53,120,"#f0e8d6")},(z[0]+z[1])/2,4.08,A-.03);for(let ee of[-16.5,-1.2,6.4,14,21.6]){g([ee,3.75,A],[ee,3.95,A-.55],.025,"#24282a");let Q=new Ke(.06,.24,.2,14);Q.translate(ee,3.86,A-.6),f.push(x(Q,"#24404a")),y(ee,3.76,A-.6)}g([10.9,0,A-.09],[10.9,4.5,A-.09],.06,"#5d4a3a",8),g([-19,0,A-.09],[-19,4.5,A-.09],.06,"#5d4a3a",8);let ie=(ee,Q,le)=>{for(let de=0;de<le;de++){let _=de*.15,U=(T()-.5)*.08;for(let L=0;L<6;L++)m(ee+U+L*.205,ee+U+L*.205+.15,_+.12,_+.145,Q,Q+.8,"#8a6a45");for(let L of[0,.36,.7])m(ee+U,ee+U+1.18,_+.02,_+.12,Q+L,Q+L+.09,"#6f5435")}};ie(2.2,32.55,7),ie(3.6,32.5,4)}let re=n.clone();re.onBeforeCompile=n.onBeforeCompile;let F=new Ve(dt(f.length?f:[x(new Rt(.01,.01,.01),"#000")]),re);if(F.castShadow=F.receiveShadow=!0,u.add(F),h.length){let Y=new At({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});Y.onBeforeCompile=te=>e(te,t),u.add(new Ve(dt(h),Y))}if(p.length){let Y=p.map(([te,he,O])=>{let w=new Wn(i==="a"?.16:.1,1);return w.scale(1,.45,1),w.translate(te,he,O),x((w.index,w),"#ffffff")});u.add(new Ve(dt(Y),new Ht({color:new Xe(6,3.6,1.5)})))}return u.children.forEach(Y=>{Y.material.isMeshStandardMaterial&&Y!==$&&(Y.receiveShadow=!0)}),$.renderOrder=2,u}var ut=33.6,Nn=[-11.2,-3.6];async function Md({leger:i,cube:e,usure:t,grain:n}){let r=new gt,s=[],o=[],c=new Xe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(k,J,j=0)=>{let X=k.attributes.position.count,$=new Float32Array(X*4);c.set(J);for(let re=0;re<X;re++)$.set([c.r,c.g,c.b,j],re*4);return k.setAttribute("peint",new Ze($,4)),k.deleteAttribute("uv"),k.index?k.toNonIndexed():k},f=(k,J,j,X,$,re,F,Y=0)=>{let te=new Rt(J-k,X-j,re-$);te.translate((k+J)/2,(j+X)/2,($+re)/2),s.push(u(te,F,Y))},h=new bt,d=new oe(0,1,0),v=(k,J,j,X,$=6,re=0)=>{let F=new oe(...k),Y=new oe(...J).sub(F),te=Y.length(),he=new Ke(j,j,te,$,1);he.applyQuaternion(h.setFromUnitVectors(d,Y.normalize())),he.translate((k[0]+J[0])/2,(k[1]+J[1])/2,(k[2]+J[2])/2),s.push(u(he,X,re))},T=k=>new Promise((J,j)=>new kt().load("quai/"+k+".webp?v=1",X=>{X.colorSpace=Ut,X.wrapS=Yt,X.anisotropy=4,J(X)},0,j)),[x,m]=await Promise.all([T("mur"),T("mur_r")]),b=(k,J,j,X,$,re,F,Y=0,te=.018)=>{let he=J-k,O=X-j,w=re-$,z=[],D=[],G=[],ce=(le,de,_,U,L,ue,E)=>{let fe=z.length/3;for(let[ye,Me]of[[0,0],[1,0],[1,1],[0,1]])z.push(le[0]+de[0]*U*ye+_[0]*L*Me,le[1]+de[1]*U*ye+_[1]*L*Me,le[2]+de[2]*U*ye+_[2]*L*Me),D.push(ue+U*ye/18,E+L*Me/4.6);G.push(fe,fe+1,fe+2,fe,fe+2,fe+3)},q=Y*.42/4.6+5e-4,ie=te;ce([J-ie,j,$],[-1,0,0],[0,1,0],he-2*ie,O-ie,F,q),ce([k+ie,j,re],[1,0,0],[0,1,0],he-2*ie,O-ie,F+.21,q),ce([k,j,$+ie],[0,0,1],[0,1,0],w-2*ie,O-ie,F+.37,q),ce([J,j,re-ie],[0,0,-1],[0,1,0],w-2*ie,O-ie,F+.55,q),ce([J-ie,X,$+ie],[-1,0,0],[0,0,1],he-2*ie,w-2*ie,F+.1,q+.006);let ee=(le,de,_,U)=>{let L=z.length/3;for(let ue of[le,de,_,U])z.push(...ue),D.push(F+(ue[0]+ue[2])/18,q+Math.min(.08,(ue[1]-j)/4.6));G.push(L,L+1,L+2,L,L+2,L+3)};ee([J-ie,X-ie,$],[k+ie,X-ie,$],[k+ie,X,$+ie],[J-ie,X,$+ie]),ee([k+ie,j,$],[k,j,$+ie],[k,X-ie,$+ie],[k+ie,X-ie,$]),ee([J,j,$+ie],[J-ie,j,$],[J-ie,X-ie,$],[J,X-ie,$+ie]),ee([k,X-ie,re-ie],[k,X-ie,$+ie],[k+ie,X,$+ie],[k+ie,X,re-ie]),ee([J,X-ie,$+ie],[J,X-ie,re-ie],[J-ie,X,re-ie],[J-ie,X,$+ie]);let Q=new st;Q.setAttribute("position",new Ze(new Float32Array(z),3)),Q.setAttribute("uv",new Ze(new Float32Array(D),2)),Q.setIndex(G),Q.computeVertexNormals(),o.push(Q)},I=new At({map:x,normalMap:m,normalScale:new Pe(1.2,1.2),side:qt,roughness:.94});I.onBeforeCompile=k=>{k.uniforms.gra={value:n},k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(k,e)};let g=[[Nn[0]-.62,Nn[0]],[Nn[1],Nn[1]+.62]];g.forEach(([k,J],j)=>{f(k+.02,J-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),b(k-.06,J+.06,0,.34,ut-.38,ut+.38,.11+j*.3,0,.03);{let X=j?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],$=.34;X.forEach((re,F)=>{let Y=()=>l()*.018;b(k+Y(),J-Y(),$,$+re-.004-l()*.006,ut-.31+Y(),ut+.31-Y(),.07+F*.173+j*.41,F%3,.012+l()*.022),$+=re})}b(k-.09,J+.09,3.14,3.27,ut-.41,ut+.41,.5+j*.2,1,.03),b(k+.03,J-.03,3.27,3.36,ut-.28,ut+.28,.8+j*.1,2,.04)});let N=[[-46,g[0][0]],[g[1][1],46]];for(let[k,J]of N){f(k,J,.02,.45,ut-.13,ut+.13,"#2e2a24");let j=Math.round((J-k)/1.5);for(let $=0;$<j;$++){let re=k+(J-k)*$/j;b(re+.003,re+(J-k)/j-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let X=Math.round((J-k)/1.1);for(let $=0;$<X;$++){let re=k+(J-k)*$/X;b(re+.003,re+(J-k)/X-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let P=new Ve(dt(o),I);r.add(P);let p="#59626a",y="#043650",R="#14181a",A=(k,J)=>{let j=new xt(J-k,2.42,Math.ceil((J-k)/.65),4),X=j.attributes.position,$=j.attributes.uv,re=J-k;for(let F=0;F<X.count;F++){let Y=X.getX(F)+(k+J)/2,te=X.getY(F)+1.7,he=Y*1.31%1,O=Math.sin(Math.PI*(te-.49)/2.42)*(.035+.03*Math.sin(Y*.83)+.02*Math.sin(Y*2.1));$.setXY(F,Y,te+.012*Math.sin(Y*1.3)),X.setXYZ(F,Y,te,ut+O)}return j.computeVertexNormals(),j},B=[];for(let[k,J]of N){let j=Math.round((J-k)/2.6),X=(J-k-.1)/j;for(let $=0;$<=j;$++){let re=k+.05+X*$,F=(l()-.5)*.02;v([re,.44,ut-.02],[re+F,2.93,ut-.02],.032,p,10),v([re+F,2.92,ut-.02],[re+F,3.28,ut-.3],.02,p,8);let Y=new Bt(.034,10,6);Y.translate(re+F,2.935,ut-.02),s.push(u(Y,p)),f(re-.07,re+.07,.47,.485,ut-.1,ut+.08,p);for(let te of[.62,1.15,1.7,2.25,2.8])f(re-.037,re+.037,te-.012,te+.012,ut-.057,ut+.02,"#747d84");$%4===2&&v([re,2.5,ut],[re+1.05,.5,ut+.02],.02,p,8)}for(let $ of[.56,1.7,2.86])v([k,$,ut+.012],[J,$,ut+.012],.0065,"#7c858b",5);for(let $ of[.18,.58,.98]){let re=2.92+.36*$,F=ut-.02-.28*$;for(let Y=0;Y<j;Y++){let te=k+.05+X*Y;for(let he=0;he<4;he++){let O=w=>-.2*w*(1-w);v([te+X*he/4,re+O(he/4),F],[te+X*(he+1)/4,re+O((he+1)/4),F],.0045,"#6a7076",4)}if(Math.abs(te)<24)for(let he=0;he<12;he++){let O=(he+.5)/12,w=te+X*O,z=re-.05*4*O*(1-O);v([w-.018,z-.022,F],[w+.018,z+.022,F],.0028,"#6a7076",3),v([w+.016,z-.018,F-.014],[w-.016,z+.018,F+.014],.0028,"#6a7076",3)}}}B.push(A(k+.02,J-.02))}let W=new At({color:"#656e75",roughness:.5,transparent:!0,side:qt,depthWrite:!1});W.onBeforeCompile=k=>{k.uniforms.usu={value:t},k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(k,e)};let Z=new Ve(dt(B),W);Z.renderOrder=20,r.add(Z);{let k=Nn[0]+.06,J=Nn[1]-.06,j=ut-.02,X=.16,$=2.72;f(k-7,J,0,.022,j-.03,j+.03,"#3a3330"),f(k,J,X,X+.14,j-.05,j+.05,y,1),f(k,J,$-.08,$,j-.04,j+.04,y,1),f(k,J,1.18,1.24,j-.03,j+.03,y,1);for(let F of[k,k+(J-k)/3,k+(J-k)*2/3,J-.08])f(F,F+.08,X+.14,$-.08,j-.04,j+.04,y,1);let re=Math.round((J-k)/.125);for(let F=1;F<re;F++){let Y=k+.04+(J-k-.08)*F/re;f(Y-.011,Y+.011,X+.14,$+.17,j-.011,j+.011,y,1);let te=new Ke(.001,.0165,.08,4);te.rotateY(Math.PI/4),te.translate(Y,$+.21,j),s.push(u(te,y,1))}for(let F=0;F<3;F++){let Y=k+(J-k)*F/3+.08,te=k+(J-k)*(F+1)/3;v([Y,X+.14,j+.035],[te,1.18,j+.035],.014,y,6,1)}for(let F of[k+.9,J-.9]){let Y=new Ke(.085,.085,.05,20);Y.rotateX(Math.PI/2),Y.translate(F,.105,j),s.push(u(Y,R)),f(F-.13,F+.13,.13,.2,j-.045,j+.045,y,1)}f(J-.3,J-.06,1.02,1.4,j-.07,j+.07,"#20282c",1),v([J-.2,1.28,j-.07],[J-.2,1.28,j-.13],.011,"#8a8f92",8),v([J-.2,1.28,j-.125],[J-.33,1.28,j-.125],.011,"#8a8f92",8);for(let F of[2.45])f(Nn[1]-.02,Nn[1]+0,F-.2,F+.2,j-.1,j+.1,p);for(let[F,Y]of g){let te=(F+Y)/2;v([te,2.62,ut-.31],[te,2.62,ut-.47],.016,R,8),f(te-.03,te+.03,2.54,2.7,ut-.325,ut-.305,R);let he=new Ke(.03,.15,.11,18);he.translate(te,2.66,ut-.5),s.push(u(he,R))}}let se=new At({roughness:.5});se.onBeforeCompile=k=>{k.uniforms.usu={value:t},k.uniforms.gra={value:n},k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(k,e)};let C=new Ve(dt(s),se);r.add(C);try{await document.fonts.load("700 40px Oswald")}catch{}let H=(k,J,j,X,$,re)=>{let F=document.createElement("canvas");F.width=640,F.height=Math.round(640*J/k);let Y=F.getContext("2d"),te=F.width,he=F.height;re(Y,te,he);let O=3,w=()=>(O=O*16807%2147483647)/2147483647;for(let ce=0;ce<46;ce++){let q=w()*te,ie=20+w()*he*.5,ee=Y.createLinearGradient(0,0,0,ie);ee.addColorStop(0,`rgba(60,38,22,${.05+.14*w()})`),ee.addColorStop(1,"rgba(60,38,22,0)"),Y.save(),Y.translate(q,w()<.6?0:w()*he*.6),Y.fillStyle=ee,Y.fillRect(0,0,1+w()*5,ie),Y.restore()}for(let[ce,q]of[[22,22],[te-22,22],[22,he-22],[te-22,he-22]]){let ie=Y.createRadialGradient(ce,q+4,3,ce,q+6,26);ie.addColorStop(0,"rgba(74,30,12,.95)"),ie.addColorStop(1,"rgba(74,30,12,0)"),Y.fillStyle=ie,Y.fillRect(ce-28,q-22,56,60),Y.fillStyle="#4a4f52",Y.beginPath(),Y.arc(ce,q,8,0,7),Y.fill()}for(let ce=0;ce<9;ce++){let q=w()<.5?w()*14:te-w()*14,ie=w()*he;Y.fillStyle="#3b2115",Y.beginPath(),Y.ellipse(q,ie,3+w()*9,2+w()*7,w()*3,0,7),Y.fill()}let z=new Qt(F);z.colorSpace=yt,z.anisotropy=8;let D=new At({map:z,color:"#8c8c8c",roughness:.8});D.onBeforeCompile=ce=>i(ce,e);let G=new Ve(new xt(k,J),D);G.rotation.y=Math.PI,G.position.set(j,X,$),G.receiveShadow=!0,r.add(G)},K=(k,J,j,X,$,re,F=2)=>{k.fillStyle=re,k.font=`700 ${$}px Oswald`,k.letterSpacing=F+"px",k.textAlign="center",k.textBaseline="middle",k.fillText(J,j+F/2,X)};H(1.35,.9,(Nn[0]+Nn[1])/2,1.82,ut-.075,(k,J,j)=>{k.fillStyle="#d9d3c2",k.fillRect(0,0,J,j),k.fillStyle="#7c2018",k.fillRect(0,0,J,j*.4),k.strokeStyle="#22282c",k.lineWidth=7,k.strokeRect(9,9,J-18,j-18),K(k,"QUAI 3",J/2,j*.22,128,"#ece5d3",6),K(k,"ACC\xC8S R\xC9SERV\xC9",J/2,j*.56,70,"#22282c",3),K(k,"AUX DOCKERS",J/2,j*.79,70,"#22282c",3)}),H(.46,.46,g[1][0]+.31,1.72,ut-.322,(k,J,j)=>{k.fillStyle="#b7862a",k.fillRect(0,0,J,j),k.strokeStyle="#1c1e1f",k.lineWidth=18,k.strokeRect(20,20,J-40,j-40),K(k,"DANGER",J/2,j*.27,128,"#1c1e1f",4),K(k,"ENGINS EN",J/2,j*.55,92,"#1c1e1f",3),K(k,"MAN\u0152UVRE",J/2,j*.76,92,"#1c1e1f",3)});{let k=g.map(([J,j])=>{let X=new Bt(.052,12,8);return X.translate((J+j)/2,2.575,ut-.5),X});r.add(new Ve(dt(k),new Ht({color:new Xe(7,4.2,1.8)})))}{let k=new xt(92,.9);k.rotateX(-Math.PI/2),k.translate(0,.012,ut-.42);let J=new Ht({color:"#0c0906",transparent:!0,depthWrite:!1});J.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Nn[0].toFixed(2)},wP.x)*step(wP.x,${Nn[1].toFixed(2)}));`)};let j=new Ve(k,J);j.renderOrder=12,r.add(j)}return P.castShadow=P.receiveShadow=C.castShadow=C.receiveShadow=Z.receiveShadow=!0,r}var Ic=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],Lc=33.75,xv=38.9,ri=39.2,ss=55.4,Dc=6.9,bd=i=>i>0?38.35:56.15,Sd=1.75;async function wd({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new gt,o=[],c=[],a=new Xe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(C,H,K=0)=>{let k=C.attributes.position.count,J=new Float32Array(k*4);a.set(H);for(let j=0;j<k;j++)J.set([a.r,a.g,a.b,K],j*4);return C.setAttribute("peint",new Ze(J,4)),C.deleteAttribute("uv"),C.index?C.toNonIndexed():C},h=(C,H,K,k,J,j,X,$=0,re=o)=>{let F=new Rt(H-C,k-K,j-J);F.translate((C+H)/2,(K+k)/2,(J+j)/2),re.push(f(F,X,$))},d=new bt,v=new oe(0,1,0),T=(C,H,K,k,J=8,j=0,X=K)=>{let $=new oe(...C),re=new oe(...H).sub($),F=re.length(),Y=new Ke(X,K,F,J,1);Y.applyQuaternion(d.setFromUnitVectors(v,re.normalize())),Y.translate((C[0]+H[0])/2,(C[1]+H[1])/2,(C[2]+H[2])/2),o.push(f(Y,k,j))},x=await new Promise((C,H)=>new kt().load("quai/route.webp?v=1",K=>{K.colorSpace=Ut,K.wrapS=K.wrapT=Yt,K.anisotropy=4,C(K)},0,H)),m=new xt(900,110);m.rotateX(-Math.PI/2),m.translate(0,0,Lc+55);let b=new At({map:r,roughness:.9});b.onBeforeCompile=C=>{C.uniforms.rou={value:x},C.uniforms.lam={value:Ic.map(([H,K])=>new Pe(H,bd(K)+K*Sd))},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${Ic.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${ri.toFixed(2)},${ri.toFixed(2)}+w.y,z)*smoothstep(${ss.toFixed(2)}+w.y,${ss.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${ri.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((ri+ss)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${ri.toFixed(2)})*3.2)+exp(-max(0.,${ss.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${Lc.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(Lc+.35).toFixed(2)})*1.9)*step(${(Lc+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${Ic.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(Dc*Dc).toFixed(1)}/(r2+${(Dc*Dc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(C,e),t(C,6e4)};let I=new Ve(m,b);s.add(I);let g="#4f4a42",N=(C,H)=>{for(let K=-90;K<90;K+=1){let k=C<45&&K>-12&&K<-3,J=k?.035:.15;if(Math.abs(K)>46&&K%2)continue;let j=Math.abs(K)>46?2:1;h(K+.004,K+j-.004,-.02,J+(u()-.5)*.008,C+(u()-.5)*.012,H,a.set(g).multiplyScalar(.8+.4*u()).getStyle())}};N(xv,ri),N(ss,ss+.3);let P=(C,H,K)=>{let k=new Ke(K,K,.012,28);k.translate(C,.004,H),o.push(f(k,"#1b1c1d"));let J=new Ke(K*.82,K*.82,.004,28);J.translate(C,.012,H),o.push(f(J,"#2c2e2f"));for(let j=-3;j<4;j++)h(C-K*.72,C+K*.72,.012,.018,H+j*K*.2-.012,H+j*K*.2+.012,"#1a1b1c")};P(-1.4,43.2,.36),P(12.2,50.8,.36),P(-17,45,.36);for(let C of[-2.2,15.5,-20.5]){h(C,C+.75,0,.01,ri+.02,ri+.4,"#151617");for(let H=0;H<9;H++)h(C+.04+H*.08,C+.065+H*.08,.008,.02,ri+.05,ri+.37,"#2e3031")}let p="#1d3a36",y=[],R=[];Ic.forEach(([C,H])=>{let K=bd(H),k=0;T([C,k,K],[C,k+.14,K],.17,p,14,1,.15),T([C,.14,K],[C,1.1,K],.105,p,14,1,.098),T([C,1.1,K],[C,1.16,K],.115,p,14,1,.1),T([C,1.16,K],[C,6.2,K],.078,p,12,1,.05);for(let Y of[2.9,6.1])T([C,Y,K],[C,Y+.05,K],.082,p,12,1);h(C-.055,C+.055,.42,.78,K-.108*H-.012,K-.108*H+.012,"#16302c",1);let J=new Ln([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([Y,te])=>new oe(C,te,K+H*Y))),j=new vi(J,18,.036,8);o.push(f(j,p,1)),T([C,6.45,K+H*.03],[C,7.24,K+H*.62],.014,p,6,1);let X=K+H*Sd,$=new Ke(.07,.23,.2,18);$.scale(.9,1,1.35),$.translate(C,7.24,X),o.push(f($,p,1));let re=new Ke(.24,.24,.03,18);re.scale(.9,1,1.35),re.translate(C,7.13,X),o.push(f(re,"#12211f",1));let F=new Bt(.17,16,8);F.scale(.9,.42,1.35),F.translate(C,7.11,X),R.push(F),y.push([C,7.08,X])});{let J="#625c4d",j="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,J,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,j,1);for(let $ of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let re of[35,37.3-.07])h($,$+.07,1.06,2.3,re,re+.07,J,1);for(let $ of[-1.9,.9-.07])h($,$+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,J,1);h(-1.9,.9,2.22,2.42,35,37.3,J,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,j,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let $=0;$<14;$++)h(-1.9-.25+$*.245,-1.9-.2+$*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");T([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[$,re,F,Y]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h($,re,1.06,2.22,F,Y,"#ffffff",0,c);for(let $ of[-1.9+.03,.9-.036])h($,$+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let X=new Bt(.07,10,6);X.scale(1.6,.5,1),X.translate((-1.9+.9)/2,2.18,(35+37.3)/2),R.push(X)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let k=0;k<16;k++)h(-2.75-.1-(k+1)*.5,-2.75-.1-k*.5,.87,.97,37.9-.2,37.9-.16,k%2?"#a39f92":"#7d160d",1);let K=-2.75-8.2;T([K,0,37.9-.18],[K,.84,37.9-.18],.03,"#2b2e30");for(let k of[1,-1])T([K,.84,37.9-.18],[K,1,37.9-.18+k*.07],.014,"#2b2e30")}for(let C=-26;C<27;C+=1.9){if(C>-13&&C<-2.2||Math.abs(C-2.5)<.8||Math.abs(C+13.5)<.8||Math.abs(C-18.5)<.8)continue;T([C,0,38.62],[C,.86,38.62],.04,"#14191b",10,1),T([C,.86,38.62],[C,.9,38.62],.052,"#14191b",10,1);let H=new Bt(.05,10,6);H.translate(C,.92,38.62),o.push(f(H,"#14191b",1)),T([C,.7,38.62],[C,.745,38.62],.042,"#8f8b80",10)}let A=new At({roughness:.5});A.onBeforeCompile=C=>{C.uniforms.usu={value:n},C.uniforms.gra={value:r},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(C,e),t(C,6e4)};let B=new Ve(dt(o),A);s.add(B);let W=new At({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});W.onBeforeCompile=C=>i(C,e);let Z=new Ve(dt(c),W);Z.renderOrder=15,s.add(Z);let se=C=>dt(C.map(H=>(H=H.index?H.toNonIndexed():H,H.deleteAttribute("uv"),H)));s.add(new Ve(se(R),new Ht({color:new Xe(7,4.1,1.7)})));{let C=y.map(([k,J,j])=>{let X=new xt(2.6,2.6);return X.rotateY(Math.PI),X.translate(k,J,j-.25),X}),H=new Ht({color:new Xe(1,.5,.18),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1});H.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let K=new Ve(dt(C),H);K.renderOrder=16,s.add(K)}return I.receiveShadow=B.receiveShadow=B.castShadow=!0,s}var os=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Ad({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new gt,c=(g,N)=>new Promise((P,p)=>new kt().load("quai/"+g+".webp?v=2",y=>{y.colorSpace=yt,N&&(y.wrapS=y.wrapT=nn),y.anisotropy=N?2:1,P(y)},0,p)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new Ot({map:l});u.onBeforeCompile=g=>{i(g,t),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(g,6e4)};let f=new Ot({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=g=>{i(g,t),g.uniforms.tps=s,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(g,6e4)};let h=29,d=()=>(h=h*16807%2147483647)/2147483647,v=()=>d()*2-1,T=(g,N,P,p,y=1,R=.7)=>{let A=new Ln(g.map(X=>new oe(...X))),B=Math.max(4,g.length*3),W=N>.12?11:6,Z=[],se=[],C=[],H=[],K=[],k=A.computeFrenetFrames(B,!1),J=A.getLength();for(let X=0;X<=B;X++){let $=X/B,re=A.getPointAt($),F=(N+(P-N)*Math.pow($,.8))*(1+(N>.2?.75*Math.exp(-$*16):0));for(let Y=0;Y<=W;Y++){let te=Y/W*6.2832,he=k.normals[X].clone().multiplyScalar(Math.cos(te)).addScaledVector(k.binormals[X],Math.sin(te)),O=N>.15?1+.05*Math.sin(te*3+$*9)+.04*Math.sin(te*5-$*13):1;Z.push(re.x+he.x*F*O,re.y+he.y*F*O,re.z+he.z*F*O),C.push(he.x,he.y,he.z),se.push(Y/W*Math.max(1,Math.round(N*6)),$*J*.42),H.push(y+(R-y)*$)}}for(let X=0;X<B;X++)for(let $=0;$<W;$++){let re=X*(W+1)+$,F=re+W+1;K.push(re,re+1,F,F,re+1,F+1)}let j=new st;j.setAttribute("position",new Ze(new Float32Array(Z),3)),j.setAttribute("normal",new Ze(new Float32Array(C),3)),j.setAttribute("uv",new Ze(new Float32Array(se),2)),j.setAttribute("om",new Ze(new Float32Array(H),1)),j.setIndex(K),p.push(j)},x=g=>{let N=[],P=[],p=[],y=[],R=[],A=[],B=[11.2,10,12.1][g],W=[.9,-1.3,.5][g],Z=B*.64,se=[5.2,4.7,5.7][g],H=[W*1.15*.86,Z,W*.18];T([[0,-.1,0],[W*.1,Z*.25,.05],[W*.46,Z*.55,-.08],[W*.8,Z*.82,.1],H],.3,.19,N,.75,.95);let K=[],k=[5,4,6][g];for(let Y=0;Y<k;Y++){let te=Y/k*6.283+d()*.6,he=se*(.38+.14*d()),O=[H[0]+Math.cos(te)*he,B*.865+d()*.3,H[2]+Math.sin(te)*he];T([[H[0]+v()*.03,Z-.35,H[2]],[H[0]+Math.cos(te)*he*.3,Z+(O[1]-Z)*.42,H[2]+Math.sin(te)*he*.3],[H[0]+Math.cos(te)*he*.68,Z+(O[1]-Z)*.8,H[2]+Math.sin(te)*he*.68],O],.125,.055,N,.85,.5);for(let w=0;w<4;w++){let z=te+(w-1.5)*.42+v()*.15,D=se*(.66+.24*d()),G=[H[0]+Math.cos(z)*D,B*.895+v()*.16-D/se*.25,H[2]+Math.sin(z)*D];T([[H[0]+Math.cos(te)*he*.62,Z+(O[1]-Z)*.74,H[2]+Math.sin(te)*he*.62],[(O[0]+G[0])/2,(O[1]+G[1])/2-.12,(O[2]+G[2])/2],G],.05,.018,N,.55,.35),K.push(G)}K.push(O)}let J=[];for(let Y of K)J.push([Y[0],Y[1]+.28,Y[2],.85+d()*.35]);for(let Y=0;Y<30;Y++){let te=Y*2.39996,he=Math.sqrt((Y+.5)/30)*se*.86;J.push([H[0]+Math.cos(te)*he+v()*.25,B-.25-he/se*(he/se)*.55+d()*.22,H[2]+Math.sin(te)*he+v()*.25,.8+d()*.42])}let j=new oe,X=new oe,$=new oe,re=new oe;for(let[Y,te,he,O]of J){let w=Math.round(17*O);for(let z=0;z<w;z++){let D=1-1.62*(z+.5)/w,G=Math.sqrt(Math.max(0,1-D*D)),ce=z*2.39996+Y*3;re.set(Math.cos(ce)*G,D,Math.sin(ce)*G);let q=Y+re.x*O*.72,ie=te+re.y*O*.4,ee=he+re.z*O*.72;$.copy(re),$.x+=v()*.5,$.y+=.25+v()*.4,$.z+=v()*.5,$.normalize(),j.set(v(),v()*.5,v()).cross($).normalize(),X.copy($).cross(j);let Q=O*(.46+.2*d()),le=d()*4|0,de=le%2*.5+.004,_=(le>>1)*.5+.004,U=P.length/3,L=(q-H[0])/se,ue=(ee-H[2])/se,E=Math.min(1,Math.hypot(L,ue)),fe=Math.min(1,Math.max(.05,.3+.52*re.y+.25*E+(ie-B*.93)*.22));for(let[ye,Me]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(q+(j.x*ye+X.x*Me)*Q,ie+(j.y*ye+X.y*Me)*Q,ee+(j.z*ye+X.z*Me)*Q);let xe=new oe(re.x*.8+L*.5+(j.x*ye+X.x*Me)*.35,re.y*.75+.35+(j.y*ye+X.y*Me)*.35,re.z*.8+ue*.5+(j.z*ye+X.z*Me)*.35).normalize();p.push(xe.x,xe.y,xe.z),y.push(de+(ye+1)/2*.492,_+(Me+1)/2*.492),R.push(Math.min(1,Math.max(.03,fe+Me*.04)))}A.push(U,U+1,U+2,U,U+2,U+3)}}let F=new st;return F.setAttribute("position",new Ze(new Float32Array(P),3)),F.setAttribute("normal",new Ze(new Float32Array(p),3)),F.setAttribute("uv",new Ze(new Float32Array(y),2)),F.setAttribute("om",new Ze(new Float32Array(R),1)),F.setIndex(A),[dt(N),F]},m=new je,b=new bt,I=new oe(0,1,0);for(let g=0;g<3;g++){let N=os.filter(y=>y[2]===g),[P,p]=x(g);for(let[y,R]of[[P,u],[p,f]]){let A=new on(y,R,N.length);N.forEach(([B,W,,Z,se],C)=>{m.compose(new oe(B,0,W),b.setFromAxisAngle(I,se),new oe(Z,Z,Z)),A.setMatrixAt(C,m)}),A.frustumCulled=!1,A.renderOrder=R===f?3:2,o.add(A)}}{let g=[];for(let[R,A]of os){let B=(W,Z,se,C,H)=>{let K=new Rt(Z-W,H,C-se);K.translate((W+Z)/2,H/2,(se+C)/2),g.push(K)};for(let W of[-1,1]){B(R-.85,R+.85,A+W*.85-.05,A+W*.85+.05,.03),B(R+W*.85-.05,R+W*.85+.05,A-.85,A+.85,.03);for(let Z=0;Z<5;Z++)B(R+W*(.38+Z*.1)-.018,R+W*(.38+Z*.1)+.018,A-.8,A+.8,.022)}}let N=new At({color:"#1c2022",roughness:.7});N.onBeforeCompile=R=>{e(R,t),n(R,6e4)},o.add(new Ve(dt(g),N));let P=os.map(([R,A,,B])=>{let W=new xt(11*B,7);return W.rotateX(-Math.PI/2),W.translate(R+.8,.016,A+1.1),W}),p=new Ht({color:"#0a0805",transparent:!0,depthWrite:!1});p.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let y=new Ve(dt(P),p);y.renderOrder=11,o.add(y)}return o}var vv=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function Nc(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],d=i[u*3+1]-i[l*3+1],v=i[u*3+2]-i[l*3+2],T=i[f*3]-i[l*3],x=i[f*3+1]-i[l*3+1],m=i[f*3+2]-i[l*3+2],b=d*m-v*x,I=v*T-h*m,g=h*x-d*T,N=(i[l*3]+i[u*3]+i[f*3])/3,P=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,p=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!vv.some(([A,B])=>b*(A-N)+I*(1.7-P)+g*(B-p)>0))continue;let y=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),R=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);y>n&&(R-1.7)/y<=.14||r.push([l,u,f,p])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let d=0;d<f;d++)o[h].push(u[l*f+d])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function as(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],d=t[l+6]-t[l],v=t[l+7]-t[l+1],T=t[l+8]-t[l+2],x=f*T-h*v,m=h*d-u*T,b=u*v-f*d,I=!1;for(let[g,N]of s)for(let P of[.3,1.72])if(x*(g-t[l])+m*(P-t[l+1])+b*(N-t[l+2])>0){I=!0;break}if(I){let g=(t[l]+t[l+3]+t[l+6])/3,N=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-g,g-19.6),Math.max(0,-N,N-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],d)=>f.set(l.array.subarray(h*u,h*u+u),d*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Td=66;async function Ed({mat:i,cube:e,brume:t,grain:n}){let r=new gt,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=O=>O[o()*O.length|0],l=new Xe,u=(O,w=nn,z)=>new Promise((D,G)=>new kt().load(O,ce=>{ce.colorSpace=z?yt:Ut,ce.wrapS=ce.wrapT=w,ce.anisotropy=2,D(ce)},0,G)),[f,h]=await Promise.all([u("tex/tuiles.jpg",nn,1),u("quai/mur.webp?v=1",Yt)]),d=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let v=document.createElement("canvas");v.width=1024,v.height=512;{let O=v.getContext("2d");O.fillStyle="#777",O.fillRect(0,0,1024,512),d.forEach(([w,z,D],G)=>{let ce=G%2*512,q=(G>>1)*128;O.fillStyle=z,O.fillRect(ce,q,512,128),O.strokeStyle=D,O.globalAlpha=.5,O.lineWidth=4,O.strokeRect(ce+12,q+12,488,104),O.globalAlpha=1,O.fillStyle=D,O.font="700 74px Oswald",O.letterSpacing="5px",O.textAlign="center",O.textBaseline="middle",O.fillText(w,ce+258,q+69,452);for(let ie=0;ie<26;ie++)O.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,O.fillRect(ce+o()*512,q+o()*60,1+o()*4,30+o()*70)})}let T=new Qt(v);T.colorSpace=yt,T.anisotropy=4;let x=[],m=[],b=[],I=[],g=[],N=[],P=(O,w,z,D,G,ce,q,ie,ee=0)=>{let Q=x.length/3;l.set(q),[O,w,z,D].forEach((le,de)=>{x.push(...le),m.push(...G),b.push(...ce[de]),I.push(l.r,l.g,l.b),g.push(ie,ee)}),N.push(Q,Q+1,Q+2,Q,Q+2,Q+3)},p=(O,w,z=0,D=0)=>[[z,D],[z+O,D],[z+O,D+w],[z,D+w]],y=(O,w,z,D,G,ce,q,ie,ee)=>P([w,z,G],[O,z,G],[O,D,G],[w,D,G],[0,0,-1],ee||p(w-O,D-z,-w,z),ce,q,ie),R=(O,w,z,D,G,ce,q,ie,ee=0,Q)=>{y(O,w,z,D,G,q,ie,ee,Q);let le=ce-G,de=D-z;P([O,z,G],[O,z,ce],[O,D,ce],[O,D,G],[-1,0,0],p(le,de),q,ie,ee),P([w,z,ce],[w,z,G],[w,D,G],[w,D,ce],[1,0,0],p(le,de),q,ie,ee),P([w,D,G],[O,D,G],[O,D,ce],[w,D,ce],[0,1,0],p(w-O,le),q,ie,ee),P([O,z,G],[w,z,G],[w,z,ce],[O,z,ce],[0,-1,0],p(w-O,le),q,ie,ee)},A=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],B=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],W="#756b5a",Z="#14171a",se="#4a5054",C=(O,w,z,D,G,ce,q,ie)=>{let ee=1+(o()*997|0),Q=o();y(O-z/2,O+z/2,w,w+D,G-.012,"#ffffff",2,ee,p(1,1));let le=.13,de=G-.055;R(O-z/2-le,O-z/2,w-.02,w+D+le,de,G,q,1),R(O+z/2,O+z/2+le,w-.02,w+D+le,de,G,q,1),R(O-z/2,O+z/2,w+D,w+D+le,de,G,q,1),R(O-z/2-le-.06,O+z/2+le+.06,w-.11,w-.02,G-.16,G,q,1),ie>1&&Q>.5&&R(O-.14,O+.14,w+D+.01,w+D+le+.07,G-.1,G,q,1);let _=o(),U=z/2;if(_<.52)for(let L of[-1,1]){let ue=O+L*(z/2+.05),E=O+L*(z/2+.05+U),fe=o()<.25?.16:.03;P([Math.max(ue,E),w,G-.07-(E>ue?fe:0)],[Math.min(ue,E),w,G-.07-(E>ue?0:fe)],[Math.min(ue,E),w+D,G-.07-(E>ue?0:fe)],[Math.max(ue,E),w+D,G-.07-(E>ue?fe:0)],[L*.1*(fe>.1?2:0),0,-1],p(U,D),ce,3,ee),P([Math.max(ue,E),w,G-.06],[Math.max(ue,E),w,G-.06],[Math.max(ue,E),w+D,G-.06],[Math.max(ue,E),w+D,G-.06],[1,0,0],p(.04,D),ce,3,ee)}else if(_<.8)for(let L of[0,1])y(O-z/2+L*U+.012,O-z/2+(L+1)*U-.012,w+.01,w+D-.01,G-.045,ce,3,ee,p(U,D));else for(let L of[-1,1]){let ue=O+L*z/2,E=U*.55,fe=U*.84,ye=[[ue,G-.03],[ue-L*E*.35,G-.03-fe]],Me=ye[0][0]>ye[1][0]?ye:[ye[1],ye[0]];P([Me[0][0],w,Me[0][1]],[Me[1][0],w,Me[1][1]],[Me[1][0],w+D,Me[1][1]],[Me[0][0],w+D,Me[0][1]],[-L*.9,0,-.43],p(U,D),ce,3,ee)}},H=(O,w,z,D,G)=>{for(let ie of[0,.1,.95])R(O,w,z+ie,z+ie+(ie===.95?.045:.025),D-G-.025,D-G,Z,4);let q=Math.round((w-O)/.125);for(let ie=0;ie<=q;ie++){let ee=O+(w-O)*ie/q;y(ee-.009,ee+.009,z,z+.95,D-G-.012,Z,4)}for(let ie of[O,w])for(let ee of[.1,.95])R(ie-.012,ie+.012,z+ee,z+ee+.03,D-G,D,Z,4)},K=(O,w,z,D,G,ce)=>{let ie=z-.62;P([w,ie,D-1.25],[O,ie,D-1.25],[O,z,D-.03],[w,z,D-.03],[0,.9,-.45],p(w-O,1.3),G,10,ce),y(O,w,ie-.24,ie,D-1.25,G,10,ce,p(w-O,.24,0,1.3));for(let ee of[O,w])P([ee,ie,D-1.25],[ee,z,D],[ee,z,D],[ee,ie,D-.02],[ee===O?-1:1,0,0],p(.1,.1),G,10,ce)},k=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],J=0,j=[],X=(O,w,z)=>{let D=O+w,G=Math.max(2,Math.round(w/2.38)),ce=w/G,q=A[(z*4+2)%9],ie=B[(z*3+1)%7],ee=o()<.35?"#8a7f6c":W,Q=Td+(o()<.3?.12:0),le=[4.05,3.45,3.15,2.75],de=o()<.28?2:o()<.75?3:4,_=1+(o()*97|0),U=le[0],L=le.slice(1,1+Math.min(3,de)).reduce((Me,xe)=>Me+xe,le[0])+(de>3?2.5:0)+.35;if(y(O,D,0,L,Q,q,0,_),P([O,0,Q],[O,0,Q+12],[O,L,Q+12],[O,L,Q],[-1,0,0],p(12,L),q,0,_),P([D,0,Q+12],[D,0,Q],[D,L,Q],[D,L,Q+12],[1,0,0],p(12,L),q,0,_),j.push([O,D,L]),R(O,D,0,.55,Q-.05,Q,"#4c463b",1),R(O,D,le[0]-.16,le[0],Q-.1,Q,ee,1),o()<.45)for(let Me of[O+.02,D-.34])for(let xe=0;xe<(L-.7)/.42;xe++)R(Me+(xe%2?.06:0),Me+.32-(xe%2?0:.06),.56+xe*.42,.94+xe*.42,Q-.035,Q,ee,1);for(let Me=1;Me<=de;Me++){let xe=Me>3?2.5:le[Me],De=Me===1?2.28:Me===2?1.95:Me===3?1.55:1.05,ge=Me>3?.82:1.04,Ce=U+(Me===1?.42:Me===2?.72:Me===3?.66:.78),S=Me===1&&G>=3&&o()<.42;for(let M=0;M<G;M++){let ne=O+ce*(M+.5);if(C(ne,Ce,ge,De,Q,ie,ee,Me),(Me===1&&!S&&o()<.6||Me===2&&o()<.35)&&H(ne-.62,ne+.62,Ce-.02,Q,.2),Me>1&&o()<.1){let _e=a(["#8d8b84","#9a968c"]);R(ne+.72,ne+1.42,Ce-.15,Ce+.32,Q-.32,Q,_e,4)}if(Me>1&&Me<4&&o()<.11){let _e=Ce-.28;R(ne-.95,ne+.95,_e,_e+.012,Q-.52,Q-.505,"#55595c",4);for(let pe=-.85;pe<.7;){let Re=.28+o()*.4,we=.4+o()*.5;y(ne+pe,ne+pe+Re,_e-we,_e,Q-.51,a(k),11,o()*50,p(Re,we)),pe+=Re+.05+o()*.12}}}if(S){R(O+ce*.28,D-ce*.28,Ce-.2,Ce-.06,Q-.78,Q,ee,1);for(let M=0;M<G;M++){let ne=O+ce*(M+.5);for(let _e of[-.42,.42])R(ne+_e-.07,ne+_e+.07,Ce-.52,Ce-.2,Q-.52,Q,ee,1)}if(H(O+ce*.3,D-ce*.3,Ce-.06,Q,.74),o()<.8)for(let M=O+ce*.5;M<D-ce*.5;M+=.5+o()*1.4)R(M,M+.34,Ce-.06,Ce+.16,Q-.66,Q-.44,"#6a3722",1),R(M-.05,M+.39,Ce+.16,Ce+.42+o()*.22,Q-.7,Q-.4,"#2b3a1d",12)}U+=xe,Me<de&&o()<.6&&R(O,D,U-.06,U+.05,Q-.06,Q,ee,1)}R(O,D,L-.38,L-.2,Q-.2,Q,"#8a5a42",6),R(O,D,L-.2,L,Q-.4,Q,"#8a5a42",6);let ue=2.5,E=Q-.55;P([D+.04,L+.02,E],[O-.04,L+.02,E],[O-.04,L+ue,Q+6],[D+.04,L+ue,Q+6],[0,.93,-.36],p(w,6.9),"#ffffff",5,_),y(O-.04,D+.04,L-.02,L+.09,E,"#7a4330",6);for(let Me of[O,D])P(Me===O?[Me,L,Q]:[Me,L,Q+12],Me===O?[Me,L,Q+12]:[Me,L,Q],[Me,L+ue,Q+6],[Me,L+ue,Q+6],[Me===O?-1:1,0,0],p(3,1),q,0,_);if(R(O,D,L+.03,L+.12,E-.1,E-.01,se,4),R(O+.1,O+.2,.5,L-.1,Q-.17,Q-.07,se,4),o()<.85){let Me=O+w*(.2+.6*o()),xe=L+ue*.62,De=1.3+o()*.7;R(Me,Me+.95,xe,xe+De,Q+4,Q+4.6,"#7b5a48",0,_),R(Me-.06,Me+1.01,xe+De,xe+De+.1,Q+3.94,Q+4.66,W,1);for(let ge=0;ge<3;ge++)R(Me+.1+ge*.28,Me+.28+ge*.28,xe+De+.1,xe+De+.42,Q+4.2,Q+4.38,"#8a4a33",1)}if(o()<.7){let Me=O+w*(.15+.7*o()),xe=L+ue*.75,De=2.1+o();y(Me-.02,Me+.02,xe,xe+De,Q+5,Z,4),y(Me-.62,Me+.62,xe+De-.1,xe+De-.07,Q+5,Z,4);for(let ge=0;ge<6;ge++)y(Me-.56+ge*.22,Me-.545+ge*.22,xe+De-.3+ge*.012,xe+De+.12-ge*.012,Q+5,Z,4)}let fe=o()<.55&&J<d.length,ye=le[0]-.16;if(fe){let Me=J++,xe=d[Me][1],De=o()<.5?0:1,ge=O+.28,Ce=D-.28;R(ge,Ce,.12,ye-.1,Q-.14,Q,xe,13,_);let S=De?ge+.16:Ce-1.16;y(S,S+1,.16,2.72,Q-.155,"#ffffff",9,_,p(1,1));let M=De?S+1.14:ge+.16,ne=De?Ce-.16:S-.14,_e=Math.max(1,Math.round((ne-M)/1.9));for(let we=0;we<_e;we++){let ve=M+(ne-M)*we/_e+.04,be=M+(ne-M)*(we+1)/_e-.04;y(ve,be,.72,2.72,Q-.155,"#ffffff",7,_+we,p(be-ve,2))}let pe=Math.min(4.2,Ce-ge-.5),Re=(ge+Ce)/2;y(Re-pe/2,Re+pe/2,2.86,2.86+pe*.18,Q-.16,"#ffffff",8,0,(()=>{let we=Me%2*.5,ve=1-((Me>>1)+1)*.25;return[[we,ve],[we+.5,ve],[we+.5,ve+.25],[we,ve+.25]]})()),o()<.72&&K(M-.1,ne+.1,2.86,Q-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),_)}else for(let Me=0;Me<G;Me++){let xe=O+ce*(Me+.5),De=o();if(Me===0||De<.18)R(xe-.66,xe+.66,.1,2.95,Q-.06,Q,ee,1),y(xe-.52,xe+.52,.12,2.25,Q-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,_),y(xe-.52,xe+.52,2.3,2.82,Q-.07,"#ffffff",2,1+(o()*997|0),p(1,.5));else if(De<.72){let ge=Math.min(1,ce/2-.14);R(xe-ge-.1,xe+ge+.1,.1,3.1,Q-.05,Q,ee,1),y(xe-ge,xe+ge,.1,2.98,Q-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),p(ge*2,2.9))}else{C(xe,1.25,.95,1.5,Q,ie,ee,1);for(let ge=0;ge<7;ge++)y(xe-.42+ge*.14-.01,xe-.42+ge*.14+.01,1.27,2.73,Q-.09,Z,4)}}};{let O=-63,w=0;for(;O<63;){let z=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;X(O,z,w++),O+=z+.02}}let $=0,re=(O,w,z,D,G,ce)=>{let q=l.set(A[($++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),ie=1+(o()*97|0),ee=O+z,Q=ce+G;y(O,ee,ce,Q,w,q,20,ie,p(z,G)),P([O,ce,w],[O,ce,w+D],[O,Q,w+D],[O,Q,w],[-1,0,0],p(D,G),q,20,ie+7),P([ee,ce,w+D],[ee,ce,w],[ee,Q,w],[ee,Q,w+D],[1,0,0],p(D,G),q,20,ie+3);let le=1.2+D*.11,de=w+D/2;if(o()<.8){P([ee+.2,Q-.1,w-.5],[O-.2,Q-.1,w-.5],[O-.2,Q+le,de],[ee+.2,Q+le,de],[0,.95,-.31],p(z,D*.55),"#ffffff",5,ie),y(O-.2,ee+.2,Q-.3,Q-.08,w-.45,"#7a4330",6);for(let _ of[O,ee])P(_===O?[_,Q,w]:[_,Q,w+D],_===O?[_,Q,w+D]:[_,Q,w],[_,Q+le,de],[_,Q+le,de],[_===O?-1:1,0,0],p(1,1),q,0,ie)}else R(O,ee,Q,Q+.9,w,w+.25,q,0,ie),o()<.6&&R(O+z*.3,O+z*.55,Q,Q+2.5,w+3,w+6,q,0,ie);if(o()<.8){let _=O+z*(.15+.6*o()),U=1.2+o();R(_,_+1,Q+le*.5,Q+le+U*.6,de-.8,de-.2,"#7b5a48",0,ie)}if(o()<.5){let _=O+z*o();y(_-.03,_+.03,Q+le*.7,Q+le+2,de,Z,4),y(_-.6,_+.6,Q+le+1.8,Q+le+1.86,de,Z,4)}};for(let[O,w,z,D,G]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let ce=D;for(;ce<G;){let q=7+o()*5;re(ce,O,Math.min(q,G-ce)-.03,12,z*(.8+.35*o()),w),ce+=q}}for(let[O,w,z,D]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let G=-118;for(;G<118;){let ce=(7+o()*8)*D;o()>.05&&re(G,O+o()*4,ce-.05,11,z*(.72+.5*o()),w),G+=ce}}Nc(x,N,[[x,3],[m,3],[b,2],[I,3],[g,2]],80);let F=new st;for(let[O,w,z]of[["position",x,3],["normal",m,3],["uv",b,2],["teinte",I,3],["genre",g,2]])F.setAttribute(O,new Ze(new Float32Array(w),z));F.setIndex(N);let Y=os.map(([O,w,z,D])=>{let G=[11.2,10,12.1][z]*D,ce=(Td-w)/.9;return new vt(O+ce*.4+[.9,-1.3,.5][z]*.9*D,G*.915-ce*.15,[5.2,4.7,5.7][z]*D*.93,O+ce*.4)}),te=new Ot({map:f});te.onBeforeCompile=O=>{Object.assign(O.uniforms,{mur:{value:h},gra:{value:n},ens:{value:T},omb:{value:Y}}),O.vertexShader=O.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(O,e),O.fragmentShader=O.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(O,34e3,50)};let he=new Ve(F,te);return he.renderOrder=5,r.add(he),r.userData={tri:N.length/3},r}async function Rd({mat:i,cube:e,brume:t,grain:n}){let r=new gt,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new Xe,l=-62,u=312,f=(H,K)=>Math.sin(H*.041+K*.02)*3.1+Math.sin(H*.093-K*.07+1.3)*1.9+Math.sin(H*.21+K*.16)*.9+Math.sin(H*.47-K*.39)*.45,h=(H,K)=>{let k=(H-l)/74,J=(K-u)/66,j=(H-165)/120,X=(H+300)/130,$=(K-330)/80,re=Math.max(0,(K-195)/60);return(84*Math.exp(-(k*k+J*J)*.95)+46*Math.exp(-(j*j+$*$))+52*Math.exp(-(X*X+$*$))+f(H,K)*Math.min(1,re)+12)*Math.min(1,.25+re)},d=[],v=[],T=[],x=[],m=[],b=[],I=(H,K,k,J,j)=>{J&&H.applyMatrix4(J);let X=d.length/3,$=H.attributes.position,re=H.attributes.normal,F=H.attributes.uv;a.set(k);for(let Y=0;Y<$.count;Y++){d.push($.getX(Y),$.getY(Y),$.getZ(Y)),v.push(re.getX(Y),re.getY(Y),re.getZ(Y));let te=F?F.getX(Y):0,he=F?F.getY(Y):0;T.push(...j?j(te,he,Y):[te,he]),x.push(a.r,a.g,a.b),m.push(K)}if(H.index)for(let Y of H.index.array)b.push(X+Y);else for(let Y=0;Y<$.count;Y++)b.push(X+Y)};{let k=[],J=[];for(let X=0;X<=24;X++)for(let $=0;$<=110;$++){let re=$/110*2-1,F=l+40+Math.sign(re)*(Math.abs(re)*150+Math.pow(Math.abs(re),3)*330),Y=196+Math.pow(X/24,1.1)*150;k.push(F,h(F,Y),Y)}for(let X=0;X<24;X++)for(let $=0;$<110;$++){let re=X*111+$,F=re+110+1;J.push(re,F,re+1,re+1,F,F+1)}let j=new st;j.setAttribute("position",new Ze(new Float32Array(k),3)),j.setIndex(J),j.computeVertexNormals(),I(j,0,"#8d8674")}{let K=[],k=[],J=X=>{let $=Math.abs(X);return 142+56*Math.exp(-Math.pow((X-210)/150,2))+66*Math.exp(-Math.pow((X+330)/170,2))-62*Math.exp(-Math.pow((X+70)/130,2))+15*Math.abs(Math.sin(X*.021+.4))+9*Math.abs(Math.sin(X*.057))+3*Math.sin(X*.16)+1.6*Math.sin(X*.41)-$*.02};for(let X=0;X<=170;X++){let $=-880+1760*X/170,re=J($);for(let F=0;F<=5;F++){let Y=F/5;K.push($+(Y<1?Math.sin($*.09+F*2.1)*9:0),re*Math.pow(Y,.8)+(Y>0&&Y<1?Math.sin($*.13+F*1.7)*5:0),520+Y*85+Math.sin($*.07+F)*9+Math.abs(Math.sin($*.045+F*.5))*34*(1-Y*.6))}}for(let X=0;X<170;X++)for(let $=0;$<5;$++){let re=X*6+$;k.push(re,re+1,re+6,re+6,re+1,re+7)}let j=new st;j.setAttribute("position",new Ze(new Float32Array(K),3)),j.setIndex(k),j.computeVertexNormals(),I(j.toNonIndexed(),1,"#a39c8c")}let g=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],N=new je;for(let H=0;H<620;H++){let K=205+Math.pow(o(),.8)*92,k=l+40+c()*(K*.95),J=h(k,K),j=Math.hypot((k-l)/46,(K-u)/58);if(J<16||j<.72||o()<Math.max(0,(J-38)/46))continue;let X=6+o()*6,$=5.5+o()*6,re=7+o()*3;if((J+$+2-1.7)/K<.165)continue;let F=c()*.35,Y=g[o()*7|0];N.makeRotationY(F).setPosition(k,J-1.5,K);let te=new Rt(X,$+1.5,re);te.translate(0,($+1.5)/2,0);let he=[re,re,X,X,X,X];I(te,2,Y,N.clone(),(w,z,D)=>[w*he[D>>2]/2.6,z*($+1.5)/3+(D>>2===2||D>>2===3?-9:0)]);let O=new Ke(.01,1,1,4,1,!0);O.rotateY(Math.PI/4),O.scale(X*.76,1.8,re*.76),O.translate(0,$+2.3,0),I(O.toNonIndexed(),3,"#7a4634",N.clone())}for(let H=0;H<520;H++){let K=o()*6.283,k=Math.sqrt(o()),J=l+Math.cos(K)*k*96,j=u-18+Math.sin(K)*k*72,X=h(J,j);if(j<206||Math.hypot((J-l)/30,(j-u)/20)<1||j>u+22)continue;let $=(o()<.35?2.6:1.3)*(.7+.6*o());if((X+$*2-1.7)/j<.165)continue;let re=new Wn($,$>2?1:0),F=re.attributes.position,Y=re.attributes.normal;for(let te=0;te<F.count;te++){let he=F.getX(te),O=F.getY(te),w=F.getZ(te),z=Math.hypot(he,O,w),D=.78+.4*Math.abs(Math.sin(Math.round(he*7/$)*1.7+Math.round(O*7/$)*3.1+Math.round(w*7/$)*2.3+H));F.setXYZ(te,he*D,O*D*.72,w*D),Y.setXYZ(te,he/z,O/z+.2,w/z)}re.translate(J,X+$*.45,j),I(re,4,o()<.5?"#2c3a20":"#3a4526")}let P=.86,p=h(l,u)-3,y=new je().makeRotationY(.42).scale(new oe(P,P,P)).setPosition(l,p,u),R=new je,A=(H,K,k,J,j=0)=>(R.makeRotationY(j).setPosition(K,k,J),H.applyMatrix4(R),H),B=(H,K,k,J,j,X,$,re="#ffffff",F=0,Y=0)=>{let te=new Rt(K-H,J-k,X-j);te.translate((H+K)/2,(k+J)/2,(j+X)/2),I(te,$,re,y,(he,O,w)=>{let z=w>>2;return z<2?[he*(Y||F),O]:z<4?[0,-9]:[he*F,O]})},W=(H,K,k,J,j,X,$)=>{let re=new Rt(1,1,1),F=re.attributes.position;for(let te=0;te<F.count;te++){let he=F.getX(te)>0,O=F.getY(te)>0,w=F.getZ(te)>0,z=O?0:$;F.setXYZ(te,he?K+z:H-z,O?X:j,w?J+z:k-z)}let Y=re.toNonIndexed();Y.computeVertexNormals(),I(Y,7,"#ffffff",y)};W(-31,27,-19,17,-10,7.5,3.2),W(-38,-20,-13,12,-10,4.5,3),W(16,35,-14,13,-10,5,3),W(-12,10,-25,-15,-10,3.5,2.6),B(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),B(-31.5,27.5,7.5,8.6,16.9,17.5,10),B(-38.4,-31,4.5,5.5,-13.4,-12.9,10),B(27,35.4,5,6,-14.4,-13.9,10);for(let H=0;H<7;H++)W(-27+H*8.4,-25.4+H*8.4,-20.6,-18,-10,5.6,1.4);B(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),B(-20.6,20.6,14.5,15.3,-11.1,11.1,10),B(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),B(-16.5,9,25,25.9,-9.1,9.1,10),B(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),B(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let H=new Ke(6,6,25.4,4,1,!1,Math.PI/4);H.scale(.42,1,1),H.rotateZ(Math.PI/2),A(H,-3.5,30.1,0),I(H,8,"#ffffff",y)}B(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),B(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let H=new Ke(6.2,6.2,10.5,20,1,!0);I(A(H,18.4,20.2,0),6,"#ffffff",y,(k,J)=>[k*9,J]);let K=new Bt(6.2,18,8,0,6.2832,0,1.5708);K.scale(1,.62,1),I(A(K,18.4,25.5,0),8,"#ffffff",y)}{let H=new Ke(6.1,6.1,2.2,8);I(A(H,13,29.4,0,.39),5,"#ffffff",y,()=>[0,0]);let K=new Ke(5.5,5.5,6.2,24,1,!0);I(A(K,13,33.4,0),6,"#ffffff",y,(re,F)=>[re*12,F]);let k=new Ke(6,5.9,.7,24);I(A(k,13,36.8,0),10,"#ffffff",y);let J=new Bt(5.5,32,14,0,6.2832,0,1.5708);J.scale(1,1.12,1);let j=J.attributes.position;for(let re=0;re<j.count;re++){let F=Math.atan2(j.getZ(re),j.getX(re)),Y=1+.035*Math.pow(Math.abs(Math.cos(F*6)),10);j.setX(re,j.getX(re)*Y),j.setZ(re,j.getZ(re)*Y)}J.computeVertexNormals(),I(A(J,13,37,0),8,"#ffffff",y,(re,F)=>[re*12,F]);let X=new Ke(.75,.95,2,10);I(A(X,13,43.9,0),10,"#ffffff",y);let $=new Bt(.55,10,8);I(A($,13,45.3,0),9,"#ffffff",y),B(12.9,13.1,45.6,47.9,-.1,.1,9),B(12.9,13.1,46.9,47.1,-.7,.7,9)}{B(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),B(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),B(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),B(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),B(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),B(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),B(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),B(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let $ of[-1,1])for(let re of[-1,1]){let F=new qn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(Y=>new Pe(...Y)),8);I(A(F,-20.5+$*(5.2-.3),43.1,re*(5.2-.3)),10,"#ffffff",y)}for(let[$,re,F,Y,te,he]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let O=new Ke(Y,F,re-$,16,1);I(A(O,-20.5,($+re)/2,0),te,"#ffffff",y,(w,z,D)=>he&&D<34?[w*he,z]:[0,-9])}let k=new qn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map($=>new Pe(...$)),18),J=k.attributes.position;for(let $=0;$<J.count;$++){let re=Math.atan2(J.getZ($),J.getX($)),F=J.getY($),Y=F<5.8?1+.07*Math.sin(re*9+F*.8):1;J.setX($,J.getX($)*Y*(F>5&&F<7.5?1.15:1)),J.setZ($,J.getZ($)*Y*.86)}k.computeVertexNormals(),I(A(k,-20.5,54.4,0),9,"#ffffff",y);let j=new Bt(.62,10,8);j.scale(.8,1.5,.8),I(A(j,-20.5+1.15,61.1,-.75),9,"#ffffff",y);let X=new Bt(.36,10,8);I(A(X,-20.5+1.15,62.2,-.8),9,"#ffffff",y)}for(let H=0;H<9;H++)B(-9+H*.5,-3-H*.1,-9+H*1.4,-8+H*1.4,-31+H*1.5,-24,10);Nc(d,b,[[d,3],[v,3],[T,2],[x,3],[m,1]],0);let Z=new st;for(let[H,K,k]of[["position",d,3],["normal",v,3],["uv",T,2],["teinte",x,3],["genre",m,1]])Z.setAttribute(H,new Ze(new Float32Array(K),k));Z.setIndex(b);let se=new Ot({map:n});se.onBeforeCompile=H=>{H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),H.fragmentShader=H.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${p.toFixed(2)})/${P.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(H,e),t(H,3e5,60)};let C=new Ve(Z,se);return C.renderOrder=6,r.add(C),r}async function Cd({mat:i,cube:e,brume:t,grain:n}){let r=new gt,s=[],o=[],c=[],a=[],l=[],u=new Xe,f=await new Promise((m,b)=>new kt().load("quai/mur.webp?v=1",I=>{I.colorSpace=Ut,I.wrapS=I.wrapT=Yt,m(I)},0,b)),h=(m,b,I)=>{let g=s.length/3,N=m.attributes.position,P=m.attributes.normal;u.set(b);for(let p=0;p<N.count;p++)s.push(N.getX(p),N.getY(p),N.getZ(p)),o.push(P.getX(p),P.getY(p),P.getZ(p)),c.push(u.r,u.g,u.b),a.push(I);for(let p of m.index.array)l.push(g+p)},d=(m,b,I,g,N,P,p,y)=>{let R=new Rt(Math.abs(b-m),g-I,P-N);R.translate((m+b)/2,(I+g)/2,(N+P)/2),h(R,p,y)};for(let m of[-1,1]){let b=g=>m*g;d(b(112),b(140),0,21,30,118,"#7f6a4c",1),d(b(111.5),b(112),20.4,21.4,29.6,118,"#8a7c64",0),d(b(111.6),b(112),4.9,5.3,30,118,"#8a7c64",0);for(let g=30;g<=118;g+=11)d(b(111.5),b(112),0,21,g-.5,g+.5,"#8a7c64",0);d(b(111.8),b(116),21.4,24.6,58,80,"#7f6a4c",1),d(b(111.4),b(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),d(b(93.5),b(110),0,8.2,57.5,84,"#6d6a5f",2),d(b(93.1),b(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let I=86;for(let g=36.5;g<130;g+=18.5){for(let N of[-3.1,3.1]){let P=new Ke(.75,.85,8.4,14);P.translate(b(I+N),4.2,g),h(P,"#77705f",0)}d(b(I-5),b(I+5),8.3,9.5,g-.9,g+.9,"#77705f",0)}d(b(I-6),b(I+6),9.5,11,27,135,"#7d7665",0),d(b(I-6.3),b(I-5.9),11,11.9,27,135,"#8a8372",0),d(b(I+5.9),b(I+6.3),11,11.9,27,135,"#8a8372",0);for(let g=30;g<135;g+=21){let N=new Ke(.07,.12,8,6);N.translate(b(I-6.1),15.5,g),h(N,"#3e4648",0),d(b(I-6.1),b(I-3.9),19.3,19.45,g-.06,g+.06,"#3e4648",0),d(b(I-4.4),b(I-3.7),19.2,19.32,g-.14,g+.14,"#ffffff",3)}}let v=new st;for(let[m,b,I]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])v.setAttribute(m,new Ze(new Float32Array(b),I));v.setIndex(l);let T=new Ot({map:n});T.onBeforeCompile=m=>{m.uniforms.mur={value:f},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(m,e),t(m,46e3,45)};let x=new Ve(v,T);return x.renderOrder=4,r.add(x),r}var Hi=Math.random,St=(i,e)=>i+Hi()*(e-i),Pd=(i,e,t)=>{let n=i.sampleRate,r=e*n|0,s=n*1.5|0,o=i.createBuffer(2,r,n);for(let c=0;c<2;c++){let a=new Float32Array(r+s),l=0,u=0,f=0,h=0;for(let v=0;v<r+s;v++){let T=Hi()*2-1;t?(l=(l+.02*T)/1.02,a[v]=l*3.5):(u=.99765*u+T*.099,f=.963*f+T*.2965,h=.57*h+T*1.0527,a[v]=(u+f+h+T*.1848)*.16)}let d=o.getChannelData(c);for(let v=0;v<r;v++)if(v<s){let T=v/s;d[v]=a[v]*Math.sqrt(T)+a[r+v]*Math.sqrt(1-T)}else d[v]=a[v]}return o};function _v(i,e){let t=(y,R)=>{let A=i.createGain();return A.gain.value=y,A.connect(R),A},n=(y,R,A,B)=>{let W=i.createBiquadFilter();return W.type=y,W.frequency.value=R,W.Q.value=A,W.connect(B),W},r=(y,R)=>{if(!i.createStereoPanner)return R;let A=i.createStereoPanner();return A.pan.value=y,A.connect(R),A},s=i.createDynamicsCompressor();s.threshold.value=-20,s.ratio.value=3,s.attack.value=.02,s.release.value=.4,s.connect(e);let o=n("highpass",115,.3,n("lowpass",5e3,.3,t(1.5,s))),c=i.createConvolver();{let y=i.sampleRate,R=y*2.8|0,A=i.createBuffer(2,R,y);for(let B=0;B<2;B++){let W=A.getChannelData(B),Z=0;for(let se=0;se<R;se++){let C=se/R,H=.1+.5*Math.pow(1-C,2);Z+=H*(Hi()*2-1-Z),W[se]=Z*Math.pow(1-C,2.6)*Math.min(1,se/(y*.02))}}c.buffer=A}c.connect(t(.9,o));let a=(y,R,A=1)=>{let B=i.createBufferSource();return B.buffer=y,B.loop=!0,B.playbackRate.value=A,B.connect(R),B.start(0,Hi()*y.duration),B},l=Pd(i,11,!0),u=Pd(i,13,!1),f=t(.16,o);a(l,n("lowpass",520,.2,f));let h=t(.018,o),d=n("bandpass",420,.5,h);a(u,d,.8);let v=r(0,o),T=t(.8,v),x=t(.035,T);a(u,n("bandpass",620,.45,n("lowpass",1500,.3,x)),.9);let m=[0,1].map(y=>{let R=r(y?.35:-.35,T),A=t(0,R),B=n("bandpass",560,.5,n("lowpass",2200,.3,A));return a(u,B,y?1:.86),{g:A,f:B,t:St(0,2)}}),b=(y,R,A)=>{let B=i.createOscillator(),W=t(0,r(R,T)),Z=St(260,620),se=St(.05,.11);B.frequency.setValueAtTime(Z,y),B.frequency.exponentialRampToValueAtTime(Z*St(1.25,1.7),y+se),W.gain.setValueAtTime(0,y),W.gain.linearRampToValueAtTime(A,y+.012),W.gain.exponentialRampToValueAtTime(1e-4,y+se+.05),B.connect(W),W.connect(c),B.start(y),B.stop(y+se+.08)},I=(y,R,A,B)=>{let W=St(.34,.55),Z=i.createOscillator(),se=i.createOscillator(),C=r(R,o),H=i.createGain(),K=n("lowpass",2100,.4,H),k=n("bandpass",1250,.7,K);Z.type="triangle",se.type="sawtooth";let J=t(1,k),j=t(.16,k);Z.connect(J),se.connect(j);for(let X of[Z,se])X.frequency.setValueAtTime(B*.8,y),X.frequency.linearRampToValueAtTime(B*1.16,y+W*.28),X.frequency.linearRampToValueAtTime(B*1.04,y+W*.6),X.frequency.exponentialRampToValueAtTime(B*.68,y+W),X.start(y),X.stop(y+W+.1);H.gain.setValueAtTime(0,y),H.gain.linearRampToValueAtTime(A,y+W*.25),H.gain.linearRampToValueAtTime(A*.7,y+W*.6),H.gain.linearRampToValueAtTime(0,y+W+.05),H.connect(t(.22,C)),H.connect(t(.8,c))},g=y=>{let R=St(2.4,3.4),A=t(0,n("lowpass",520,.3,t(.35,c)));A.gain.setValueAtTime(0,y),A.gain.linearRampToValueAtTime(.21,y+.9),A.gain.setValueAtTime(.21,y+R-.6),A.gain.linearRampToValueAtTime(0,y+R+1.2);for(let[B,W]of[[116.5,1],[174.6,.7],[233,.45],[349,.16]]){let Z=i.createOscillator();Z.type="triangle",Z.frequency.setValueAtTime(B*.985,y),Z.frequency.linearRampToValueAtTime(B,y+.8),Z.connect(t(W,A)),Z.start(y),Z.stop(y+R+1.4)}},N=(y,R)=>{let A=St(.9,1.12),B=r(R,c);for(let[W,Z,se]of[[523,1,2.2],[1046*1.003,.35,1.4],[1410,.18,.8]]){let C=i.createOscillator(),H=t(0,B);C.frequency.value=W*A,H.gain.setValueAtTime(0,y),H.gain.linearRampToValueAtTime(.075*Z,y+.012),H.gain.exponentialRampToValueAtTime(5e-5,y+se),C.connect(H),C.start(y),C.stop(y+se+.1)}},P=i.currentTime,p={v:P,c:P+St(5,9),h:P+St(28,45),m:P+St(11,18),l:P};return{avance(y=1.2){let R=i.currentTime+y;for(let A of m)for(;A.t+P<R;){let B=Math.max(i.currentTime,A.t+P),W=St(.7,1.9),Z=St(1.4,3.6),se=St(.07,.34);A.g.gain.cancelScheduledValues(B),A.g.gain.setTargetAtTime(se,B,W*.4),A.g.gain.setTargetAtTime(.008,B+W,Z*.38),A.f.frequency.setTargetAtTime(St(620,900),B,W*.5),A.f.frequency.setTargetAtTime(St(330,460),B+W,Z*.4);let C=Hi()*5|0;for(let H=0;H<C;H++)b(B+W+St(0,Z*.7),St(-.5,.5),St(.014,.045));A.t+=W+Z+St(0,3.2)*Hi()}for(;p.l<R;)f.gain.setTargetAtTime(St(.09,.21),p.l,3),h.gain.setTargetAtTime(St(.006,.034),p.l,2.6),d.frequency.setTargetAtTime(St(330,560),p.l,3),p.l+=St(5,9);for(;p.c<R;){let A=2+(Hi()*3|0),B=St(-.8,.8),W=St(.11,.21),Z=St(820,1020),se=p.c;for(let C=0;C<A;C++)I(se,B+C*.06*(B>0?-1:1),W*(1-C*.15),Z*(1-C*.025)),se+=St(.5,.8);p.c+=St(16,38)}for(;p.m<R;){let A=St(-.6,.6);N(p.m,A),Hi()<.6&&N(p.m+St(.6,1.3),A),p.m+=St(14,32)}for(;p.h<R;)g(p.h),p.h+=St(95,170)},place(y,R,A){let B=i.currentTime;T.gain.setTargetAtTime(.3+.75*Math.exp(-Math.max(0,R)/9),B,.35),v.pan&&v.pan.setTargetAtTime(Math.sin(A)*.55,B,.25)}}}function Id(i){let e=null,t=null,n=null,r=!0;try{r=localStorage.getItem("bd_son")!=="0"}catch{}let s=document.createElement("button");s.id="son",s.type="button",s.style.cssText="width:44px;justify-content:center;margin-left:auto;background:none;border:0;padding:0;pointer-events:auto;cursor:pointer;touch-action:manipulation";let o=()=>{s.setAttribute("aria-label",r?"Couper le son":"Mettre le son"),s.setAttribute("aria-pressed",r),s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(r?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+"</svg>"};o();let c=document.querySelector(".haut");c.insertBefore(s,c.children[1]||null);let a=()=>{if(!(!r||document.hidden))try{if(!e){let f=window.AudioContext||window.webkitAudioContext;if(!f)return;e=new f,n=e.createGain(),n.gain.value=0,n.connect(e.destination),t=_v(e,n),t.place(i.x,i.z,i.a),t.avance()}e.state!=="running"&&e.resume().catch(()=>{}),n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(.9,e.currentTime,1.1)}catch(f){console.warn("son",f)}},l=()=>{e&&(n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>{(!r||document.hidden)&&e.state==="running"&&e.suspend().catch(()=>{})},600))};for(let f of["pointerdown","pointerup","pointercancel","touchstart","touchend"])s.addEventListener(f,h=>h.stopPropagation());s.addEventListener("click",f=>{f.stopPropagation(),r=!r;try{localStorage.setItem("bd_son",r?"1":"0")}catch{}o(),r?a():l()});let u=f=>{s.contains(f.target)||(!e||e.state!=="running")&&a()};for(let f of["touchend","pointerup","click"])addEventListener(f,u,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>document.hidden?l():e&&a()),addEventListener("pagehide",()=>{e&&e.suspend().catch(()=>{})}),setInterval(()=>{e&&e.state==="running"&&r&&!document.hidden&&(t.place(i.x,i.z,i.a),t.avance())},400),{etat:()=>e?e.state+" "+n.gain.value.toFixed(2):"attente"}}var wi={os:[["racine",null,[0,89.518,-0],[-.5,-.5,-.5,.5]],["Pelvis","racine",[0,0,0],[-.5,-.5,-.5,.5]],["Spine","Pelvis",[12.026,-.163,0],[-0,-0,-.0223,.9998]],["L_Thigh","Spine",[-12.021,-.372,8.837],[.0019,.9901,.138,-.0265]],["L_Calf","L_Thigh",[39.904,0,0],[-0,-0,-.0617,.9981]],["L_Foot","L_Calf",[39.669,0,-0],[.0149,-.0197,.0439,.9987]],["L_Toe0","L_Foot",[10.162,13.63,-0],[-0,0,.7071,.7071]],["R_Thigh","Spine",[-12.021,-.372,-8.837],[.0019,.9901,-.138,.0265]],["R_Calf","R_Thigh",[39.904,0,0],[-0,0,-.0617,.9981]],["R_Foot","R_Calf",[39.669,0,-0],[-.0149,.0197,.0439,.9987]],["R_Toe0","R_Foot",[10.162,13.63,0],[-0,0,.7071,.7071]],["Spine1","Spine",[15.317,-.012,-0],[0,0,-.0137,.9999]],["Spine2","Spine1",[15.318,-.012,-0],[-0,-0,.0156,.9999]],["Neck","Spine2",[19.914,1.563,0],[0,-0,.1685,.9857]],["Head","Neck",[6.927,0,-0],[-0,0,-.0729,.9973]],["R_Clavicle","Neck",[-6.207,.709,-7.282],[-.6135,.114,.7713,.1251]],["R_UpperArm","R_Clavicle",[14.108,-0,0],[-.09,-.267,-.0297,.959]],["R_Forearm","R_UpperArm",[28.58,0,0],[0,0,-.1794,.9838]],["R_Hand","R_Forearm",[27.092,0,-0],[.7148,-.0124,.036,.6983]],["L_Clavicle","Neck",[-6.207,.709,7.282],[.6135,-.114,.7713,.1251]],["L_UpperArm","L_Clavicle",[14.108,-0,-0],[.09,.267,-.0297,.959]],["L_Forearm","L_UpperArm",[28.58,-0,-0],[0,-0,-.1794,.9838]],["L_Hand","L_Forearm",[27.092,-0,0],[-.7148,.0124,.036,.6983]]],C:{repos:[2.7333333492279053,41,0],marche:[1.2000000476837158,18,3936],travail:[11.633333206176758,174,5664]},m:[[3418,14316,0,103828],[3146,14124,103828,97460]],g:201288};var si=new bt,cs=new bt,Pu=new bt,Iu=new oe,Mv=new oe,Fc=wi.os.length,Uc=Fc*4+4,uo=Object.fromEntries(wi.os.map((i,e)=>[i[0],e])),Bc=async()=>{let[i,e,t]=await Promise.all([fetch("quai/dockers.bin?v=1").then(n=>{if(!n.ok)throw Error("dockers");return n.arrayBuffer()}),...[1,2].map(n=>new kt().loadAsync("quai/docker"+n+".webp?v=1"))]);for(let n of[e,t])n.colorSpace=yt,n.anisotropy=2;return{b:i,t:[e,t],g:new Int16Array(i.slice(wi.g))}},Lu=null,Du=(i,e,t)=>{if(!Lu){let r=document.createElement("canvas");r.width=r.height=64;let s=r.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.45,"rgba(0,0,0,.62)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,64,64),Lu=new Qt(r)}let n=new Ve(new xt(i,e).rotateX(-Math.PI/2),new Ht({map:Lu,color:0,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return n.renderOrder=12,n};function Oc(i,e,{mat:t,cube:n}){let[r,s,o]=wi.m[e],c=new Int16Array(i.b.slice(o,o+r*6)),a=new Uint16Array(i.b.slice(o+r*6,o+r*10)),l=new Uint16Array(i.b.slice(o+r*10,o+r*10+s*2)),u=o+r*10+s*2,f=new st,h=new Float32Array(r*3);for(let g=0;g<r*3;g++)h[g]=c[g]/150;f.setAttribute("position",new Ze(h,3)),f.setAttribute("uv",new Ze(a,2,!0)),f.setAttribute("normal",new Ze(new Int8Array(i.b.slice(u,u+r*4)),4,!0)),f.setAttribute("skinIndex",new Ze(new Uint8Array(i.b.slice(u+r*4,u+r*8)),4)),f.setAttribute("skinWeight",new Ze(new Uint8Array(i.b.slice(u+r*8,u+r*12)),4,!0)),f.setIndex(new Ze(l,1));let d=wi.os.map(([g,,N,P])=>{let p=new kr;return p.name=g,p.position.fromArray(N),p.quaternion.fromArray(P),p});wi.os.forEach(([,g],N)=>{g&&d[uo[g]].add(d[N])});let v=new Ot({map:i.t[e]});v.onBeforeCompile=g=>t(g,n);let T=new Is(f,v);T.add(d[0]),T.updateMatrixWorld(!0),T.bind(new Ls(d)),T.frustumCulled=!1,T.receiveShadow=!0;let x=new gt;T.scale.setScalar(.01),x.add(T);let m=Du(1.15,1.15,.55);m.position.y=.022,x.add(m);let b=(g,N,P,p)=>{let[y,R,A]=wi.C[g],B=(N/y%1+1)%1*R,W=B|0,Z=A+W*Uc,se=A+(W+1)%R*Uc,C=P*4,H=i.g;return p.set(H[Z+C],H[Z+C+1],H[Z+C+2],H[Z+C+3]).normalize(),Pu.set(H[se+C],H[se+C+1],H[se+C+2],H[se+C+3]).normalize(),p.slerp(Pu,B-W)},I=(g,N,P)=>{let[p,y,R]=wi.C[g],A=(N/p%1+1)%1*y,B=A|0,W=i.g;return(W[R+B*Uc+Fc*4+P]*(1-A+B)+W[R+(B+1)%y*Uc+Fc*4+P]*(A-B))/100};return{G:x,os:uo,mesh:T,bone:g=>d[uo[g]],pose(g,N,P,p,y){for(let R=0;R<Fc;R++)b(P,p,R,si),y<1&&(b(g,N,R,cs),si.copy(cs.slerp(si,y))),d[R].quaternion.copy(si);for(let R=0;R<3;R++){let A=I(P,p,R),B=y<1?I(g,N,R)*(1-y)+A*y:A;d[0].position.setComponent(R,B)}},plie(g,N){d[uo[g]].quaternion.multiply(si.setFromAxisAngle(Iu.set(0,0,1),N))},vise(g,N,P,p,y=1){if(y<=0)return;let R=d[uo[g]];x.updateMatrixWorld(!0),R.getWorldQuaternion(si),Iu.set(1,0,0).applyQuaternion(si),cs.setFromUnitVectors(Iu,Mv.set(N,P,p).normalize()),cs.slerp(Pu.identity(),1-y),cs.multiply(si),R.parent.getWorldQuaternion(si),R.quaternion.copy(si.invert().multiply(cs))}}}async function Ld(i,{mat:e,cube:t,outils:n}){let{L:r,met:s,bo:o,tige:c,M:a,tracteur:l,ROUES:u,formeRoue:f,remorque:h,marque:d,fab:v,RA:T}=n,x=new gt,m="#cfc8b6",b="#1d4f6e",I="#3d4447",g="#15181a",N=[[.62,.54,.42],[.62,.54,.42],[1.5,1.28,.96],[.46,.39,.29],[.95,.98,1],[.5,.43,.33]].map(X=>new oe(...X)),P=v(0,N,1),p=[],y=[],R=(...X)=>o(...X,p),A=(...X)=>o(...X,y),B=(X,$,re,F,Y=13,te=8)=>c(X,$,re,F,Y,te,p),W=-27.6,Z=.95,se=-92,C=T;R(C-11.5,C-5.9,-1.6,8.2,W-.5,W,b,13),R(C+5.9,C+11.5,-1.6,8.2,W-.5,W,b,13),R(C-5.9,C+5.9,-1.6,Z-.02,W-.5,W,b,13),R(C-5.9,C+5.9,7,8.2,W-.5,W,b,13);for(let X of[-1,1])R(C+X*11.5-.2,C+X*11.5+.2,-1.6,8.2,-140,W,b,13);R(C-11.7,C+11.7,8.2,8.5,-140,W+.3,"#8a1c10",13),R(C-11.3,C+11.3,8.5,11.2,-138,W-.3,m,13),R(C-11.6,C+11.6,11.2,11.4,-138,W+.2,"#9b978c",13),R(C-10.6,C+10.6,11.4,14.1,-134,W-4.5,m,13),R(C-11,C+11,14.1,14.3,-134,W-3.6,"#9b978c",13),R(C-9.4,C+9.4,14.3,17,-128,W-11,m,13),R(C-9.8,C+9.8,17,17.2,-128,W-10.2,"#9b978c",13);for(let[X,$,re]of[[9.3,W-.28,9.8],[12.1,W-4.48,9],[15,W-10.98,8]])for(let F=-re;F<=re-1;F+=1.95)(X>10||Math.abs(F+.6)>4.4)&&R(C+F,C+F+1.15,X,X+1.05,$,$+.02,"#c98a3a",15);let H=(X,$,re)=>{for(let F of[.5,1])B([C-re,X+F,$],[C+re,X+F,$],.025,"#d8d2c0",13,4);for(let F=-re;F<=re;F+=1.6)B([C+F,X,$],[C+F,X+1,$],.025,"#d8d2c0",13,4)};H(11.4,W+.1,11.4),H(14.3,W-3.7,10.8),H(17.2,W-10.3,9.6),R(C-2.6,C+2.6,17.2,23.5,-62,-54,b,13),R(C-2.7,C+2.7,20,21.6,-62.1,-53.9,"#e0a52c",13),R(C-2.75,C+2.75,23.5,24,-62.2,-53.8,g,13),B([C,17.2,-44],[C,25,-44],.16,"#d8d2c0"),B([C-2,23,-44],[C+2,23,-44],.06,"#d8d2c0"),R(C-6.15,C-5.75,Z,7.1,W-.6,W+.12,"#000000",16),R(C+5.75,C+6.15,Z,7.1,W-.6,W+.12,"#000000",16),R(C-6.15,C+6.15,6.95,7.35,W-.6,W+.12,"#a8690f",13),R(C-5.4,C+5.4,Z-.18,Z+.03,W-.3,-24.2,"#565b5c",5);for(let X of[-1,1])B([C+X*5.5,Z,-25],[C+X*5.95,6.8,W],.05,g,5),R(C+X*6.9-.25,C+X*6.9+.25,5.6,6,W,W+.25,g,13),R(C+X*6.9-.2,C+X*6.9+.2,5.64,5.96,W+.25,W+.27,"#f0dcae",15),B([C+X*9.3,1.2,W],[C+X*15,.5,-1.2],.045,"#9a8a68",9,6);R(C-3.7,C+3.7,8.72,11,W-.3,W-.18,b,13);for(let X=se;X<W-.5;X+=3.2)A(C-10.9,C+10.9,Z-.2,Z,X,X+3.2,"#4d5250",5);for(let X of[-1,1]){A(C+X*11-.1,C+X*11+.1,Z,7,se,W-.5,m,13);for(let $=se+1;$<W-1;$+=3.2)A(C+X*10.7-.2,C+X*10.7+.2,Z,6.9,$-.1,$+.1,"#b0aa9a",13);for(let $ of[2,2.25])A(C+X*10.5-.05,C+X*10.5+.05,$,$+.08,se,W-.6,"#8a1c10",13)}A(C-11,C+11,6.9,7.1,se,W-.5,"#b0aa9a",13);for(let X=se+1;X<W-1;X+=3.2)A(C-11,C+11,6.45,6.9,X-.1,X+.1,"#9a9486",13);for(let X of[-7,-2.2,2.2,7])for(let $=se+2.4;$<W-1.5;$+=6.4)A(C+X-.12,C+X+.12,6.32,6.42,$-.9,$+.9,g,13),A(C+X-.09,C+X+.09,6.28,6.33,$-.85,$+.85,"#fff0cf",15);A(C-11,C+11,Z,7,se-.2,se,m,13);for(let X of[-8.9,-5.3,-1.8,1.8,5.3,8.9])A(C+X-.06,C+X+.06,Z,Z+.006,se+2,W-1.5,"#b8922c",5);for(let X of[-10.6,-7.1,-3.55,0,3.55,7.1,10.6])for(let $=se+4;$<W-2;$+=4.8)A(C+X-.12,C+X+.12,Z,Z+.012,$-.12,$+.12,g,5);let K=(X,$,re,F=a)=>{let Y=r.length,te=u.length;X();let he=dt(r.splice(Y)),O=u.splice(te),w=new gt;w.add(new Ve(he,F));let z=new on(f(),F,O.length),D=new je;return O.forEach(([G,ce,q,ie,ee],Q)=>z.setMatrixAt(Q,D.compose(new oe(G,ce,q),new bt,new oe(ee,ie,ie)))),z.frustumCulled=!1,w.add(z),re!=null&&w.add(d(re)),w.applyMatrix4($),w.traverse(G=>{G.receiveShadow=!0}),x.add(w),w},k=(X,$,re,F=0,Y=0)=>new je().makeTranslation(X,$,re).multiply(new je().makeRotationY(F)).multiply(new je().makeRotationX(Y)),J=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f"];[[-8.9,-79,1,0],[-8.9,-56.5,3,4],[8.9,-78,2,3],[8.9,-57.5,0,7],[-5.3,-74,4,2]].forEach(([X,$,re,F])=>K(()=>h(0,0,J[re],1,F),k(C+X*.98,Z,$),F,P));let j=Math.atan(Z/24.9);if(i==="a")K(()=>{h(0,0,J[0],0,0),l(0,1.2,"#a8690f",1)},k(C,.36,-14.6,0,j),0);else{K(()=>{h(0,0,J[1],0,1),l(0,1.2,"#a8690f",1)},k(C+.25,Z,-40.6,Math.PI+.045),1,P);for(let re of[-69.5,-55.2])A(C-1.7,C+1.7,Z+.007,Z+.014,re-.08,re+.08,"#e0c04a",5);let X=await Bc(),$=Oc(X,1,{mat:e,cube:N});$.mesh.material.onBeforeCompile=re=>{e(re,N),re.fragmentShader=re.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")},$.pose("repos",.4,"repos",.4,1),$.G.position.set(C+1.25,Z,-60.4),$.G.rotation.y=-.12,x.add($.G),$.vise("L_UpperArm",1,.1,.12),$.vise("L_Forearm",1,.1,.1),$.vise("L_Hand",1,.1,.1),$.vise("R_UpperArm",-.5,-.8,.25),$.vise("R_Forearm",-.1,.35,.9)}for(let[X,$]of[[p,a],[y,P]]){let re=new Ve(dt(X),$);re.receiveShadow=!0,x.add(re)}{let X=document.createElement("canvas");X.width=1024,X.height=300;let $=X.getContext("2d");$.textAlign="center",$.textBaseline="middle",$.fillStyle="#efe8d6",$.font="700 150px Oswald",$.letterSpacing="18px",$.fillText("LA SARDINE",520,100),$.font="700 74px Oswald",$.letterSpacing="14px",$.fillText("MARSEILLE",520,232);let re=new Qt(X);re.colorSpace=yt,re.anisotropy=4;let F=(Y,te,he,O)=>{let w=new Ot({map:re,transparent:!0,depthWrite:!1});w.onBeforeCompile=D=>e(D,t);let z=new Ve(new xt(Y,Y*.293),w);z.position.set(te,he,O),z.renderOrder=3,x.add(z)};F(4.9,C+8.75,3.4,W+.02),F(6.4,C,9.86,W-.16)}return x}var bv=[{cle:"sifflet",nom:"Sifflet \xE0 bille",pour:"Placeur ro-ro",r:0,prix:160,v:[.3,.5,.7],dit:i=>`Le chauffeur r\xE9agit ${Math.round(i*100)} % plus vite`,txt:"M\xEAme les sourds se retournent."},{cle:"batons",nom:"B\xE2tons lumineux",pour:"Placeur ro-ro",r:0,prix:220,v:[.25,.4,.55],dit:i=>`Une rayure te co\xFBte ${Math.round(i*100)} % de moins`,txt:"Vol\xE9s \xE0 l\u2019a\xE9roport de Marignane, para\xEEt-il."},{cle:"visseuse",nom:"Visseuse neuve",pour:"Saisissage",r:1,prix:480,v:[.1,.2,.3],dit:i=>`Batterie jamais \xE0 plat, serre ${Math.round(i*100)} % plus vite`,txt:"Charg\xE9e. Oui, vraiment charg\xE9e."},{cle:"barre",nom:"Barre rallong\xE9e",pour:"Saisissage",r:0,prix:190,v:[.12,.22,.32],dit:i=>`Les cha\xEEnes demandent ${Math.round(i*100)} % de force en moins`,txt:"Un bout de tuyau, mais bien choisi."},{cle:"gants",nom:"Gants qui collent",pour:"Les twists",r:0,prix:200,v:[.08,.16,.24],dit:i=>`Le bac \xE0 twists pardonne ${Math.round(i*100)} cm de plus`,txt:"On les enl\xE8ve le soir, avec de la patience."},{cle:"talkie",nom:"Talkie-walkie",pour:"Les twists",r:1,prix:420,v:[.6,1.2,1.8],dit:i=>`${String(i).replace(".",",")} s de plus pour crier au portiqueur`,txt:"Canal 7. Le 8, c\u2019est la pizzeria."},{cle:"spanner",nom:"Spanner long",pour:"Les barres",r:0,prix:240,v:[.12,.22,.32],dit:i=>`Les ridoirs se serrent ${Math.round(i*100)} % plus vite`,txt:"Il ne rentre pas dans le vestiaire."},{cle:"siege",nom:"Si\xE8ge suspendu",pour:"Portiqueur",r:1,prix:650,v:[.14,.26,.38],dit:i=>`Le conteneur balance ${Math.round(i*100)} % de moins`,txt:"Ton dos te dit merci. Le conteneur aussi."},{cle:"camera",nom:"Cam\xE9ra de spreader",pour:"Portiqueur",r:1,prix:560,v:[4,8,12],dit:i=>`${i} s de plus avant de perdre des points`,txt:"On voit enfin ce qu\u2019on fait."},{cle:"thermos",nom:"Thermos de M\xE9m\xE9",pour:"Tous les postes",r:2,prix:1400,v:[.05,.08,.12],dit:i=>`Toutes tes paies, + ${Math.round(i*100)} %`,txt:"Personne ne sait ce qu\u2019il y a dedans."}],Sv=[{cle:"pan",nom:"Pan bagnat",pour:"Une fois, au prochain poste",r:0,dit:()=>"Ta prochaine paie, + 30 %",txt:"L\u2019huile coule jusqu\u2019au coude."},{cle:"cafe",nom:"Caf\xE9 du foyer",pour:"Une fois, au prochain poste",r:0,dit:()=>"Tes \xE9toiles comptent double",txt:"La cuill\xE8re tient debout toute seule."}],wv=[{cle:"petrole",nom:"Gilet p\xE9trole",r:0,prix:180,c:["#12586b","#f2e3b8","#e9eef0"]},{cle:"rascasse",nom:"Gilet rascasse",r:0,prix:180,c:["#a32a1c","#ffb04a","#ece4d6"]},{cle:"minuit",nom:"Gilet minuit",r:1,prix:520,c:["#1a2140","#5fd0e6","#dff6ff"]},{cle:"calanque",nom:"Gilet calanque",r:1,prix:520,c:["#1f9d8a","#fff2d2","#f4f7f4"]},{cle:"rose",nom:"Gilet flamant",r:1,prix:620,c:["#e0558a","#ffe27a","#fff4f4"]},{cle:"or",nom:"Gilet noir et or",r:2,prix:3200,c:["#15151a","#d9a93e","#ffe39a"]}],Av=[{cle:"chauffe",nom:"Bleu de chauffe",r:0,prix:300,txt:"Il se lave tout seul au bout de dix ans."},{cle:"virage",nom:"Virage nord",r:0,prix:450,txt:"Pour les soirs de match, et les lendemains."},{cle:"boule",nom:"Dimanche au boulodrome",r:0,prix:600,txt:"Mauvaise foi incluse."},{cle:"mistral",nom:"Coupe-vent Mistral",r:1,prix:900,txt:"Il claque au vent, mais ne l\xE2che rien."},{cle:"cuir",nom:"Blouson de Karim",r:1,prix:1500,et:20,txt:"Il jure que c\u2019est du cuir."},{cle:"capitaine",nom:"Capitaine au long cours",r:2,prix:2800,et:34,txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non."},{cle:"costume",nom:"Costume de l\u2019Estaque",r:2,prix:5e3,et:52,txt:"Pour signer des papiers sans les lire.",hors:1},{cle:"legende",nom:"La L\xE9gende",r:2,prix:15e3,et:108,txt:"On t\u2019entend arriver sans que tu parles.",hors:1},{cle:"pyjama",nom:"Pyjama de garde",r:1,prix:0,seul:1,txt:"Embauche \xE0 six heures, r\xE9veil \xE0 moins cinq."},{cle:"touriste",nom:"Touriste perdu",r:1,prix:0,seul:1,txt:"Il cherche la plage depuis mardi."},{cle:"pasteque",nom:"Past\xE8que de juillet",r:1,prix:0,seul:1,txt:"Ne reste pas trop longtemps au soleil."},{cle:"sardine",nom:"Sardine fra\xEEche",r:1,prix:0,seul:1,txt:"Celle qui a bouch\xE9 le port, c\u2019est toi."},{cle:"homard",nom:"Homard de la rade",r:2,prix:0,seul:1,txt:"On \xE9vite de te parler de cuisson."},{cle:"disco",nom:"Fi\xE8vre du samedi",r:2,prix:0,seul:1,txt:"On te voit depuis le Frioul."},{cle:"scaphandre",nom:"Scaphandrier",r:2,prix:0,seul:1,txt:"Pour chercher le t\xE9l\xE9phone tomb\xE9 \xE0 l\u2019eau."},{cle:"roi",nom:"Roi du port",r:2,prix:0,seul:1,txt:"\xC9lu par lui-m\xEAme, \xE0 l\u2019unanimit\xE9."}],Tv=[{cle:"glaciere",nom:"Glaci\xE8re",r:0,prix:150,txt:"Trois gla\xE7ons, et beaucoup d\u2019optimisme."},{cle:"chaise",nom:"Chaise de camping",r:0,prix:220,txt:"Interdite sur le quai. Donc confortable."},{cle:"poste",nom:"Poste radio",r:1,prix:700,txt:"Il ne capte que les matchs perdus."},{cle:"gabian",nom:"Gaston le gabian",r:2,prix:2600,txt:"Il ne t\u2019aime pas. Il aime ton sandwich."}],ho=(i,e)=>i.map(t=>({...t,genre:e})),UM=[...ho(bv,"matos"),...ho(Sv,"coups"),...ho(wv,"gilets"),...ho(Av,"tenues"),...ho(Tv,"decos")];var Dd=[[0,"Docker occasionnel",1],[4,"Nouveau docker",1.1],[10,"Docker",1.2],[20,"Chauffeur",1.3],[34,"Pointeur",1.4],[52,"Docker mensuel",1.55],[76,"Contrema\xEEtre",1.7],[108,"Chef de service",1.9],[150,"Directeur du port",2.2],[210,"L\xE9gende du port",2.6]],Ev=12,Nd=[{cle:"placeur",nom:"Placeur ro-ro",le:"Le placeur",et:0,x:2,paie:64,page:"placeur.html?v=7",mot:"Cinq remorques \xE0 ranger dans la cale"},{cle:"saisie",nom:"Saisissage",le:"Le saisissage des remorques",et:4,x:2,paie:87,page:"saisie.html?v=4",mot:"Quatre remorques \xE0 encha\xEEner dans la cale"},{cle:"twists",nom:"Les twists",le:"Le poste des twists",et:10,x:3,paie:104,page:"twist.html?v=4",mot:"Six bo\xEEtes sous le portique"},{cle:"barres",nom:"Les barres",le:"Le saisissage des conteneurs",et:10,x:3,paie:101,page:"barres.html?v=3",mot:"Quatre croix \xE0 serrer au spanner, \xE0 bord"},{cle:"grue",nom:"Portiqueur",le:"Le portique",et:20,x:4,paie:118,page:"grue.html?v=4",mot:"Cinq conteneurs, trente m\xE8tres plus bas"}],zc=i=>((i||{}).etoiles||0)+((i||{}).xp||0)/Ev,fo=i=>Dd.filter(e=>i>=e[0]).pop(),Nu=i=>Dd.find(e=>i<e[0]),Ud=(i,e)=>zc(i)>=e.et||!!((i||{}).records||{})[e.cle],Gc=i=>{let e=Nu(i);if(!e)return 1;let t=fo(i);return(i-t[0])/(e[0]-t[0])};var Rv={placeur:"Dans la cale",saisie:"Aux cha\xEEnes",twists:"Sous le portique",barres:"\xC0 bord, au spanner",grue:"Tout l\xE0-haut"};function Fd(){let i=document.createElement("style");i.textContent=`@font-face{font-family:Marcellus;src:url(/assets/fonts/marcellus-latin-400-normal.woff2) format('woff2');font-display:swap}@font-face{font-family:Jost;src:url(/assets/fonts/jost-latin-400-normal.woff2) format('woff2');font-display:swap}
.haut{z-index:3}.haut>*{font-family:Jost,sans-serif;font-weight:400;letter-spacing:0}.haut #sous{font:400 21px Marcellus,serif;color:#f3d48e}#mot{font-family:Jost,sans-serif!important}
#emb{all:unset;pointer-events:auto;box-sizing:border-box;height:44px;padding:0 20px;border-radius:22px;background:#fff;color:#2b2420;font:400 18px/44px Marcellus,serif;text-align:center;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 12px rgba(20,12,8,.28)}#emb:active{filter:brightness(.93)}@media(min-width:375px){#emb{position:absolute;left:50%;transform:translateX(-50%)}}
#fond{position:fixed;inset:0;z-index:6;background:rgba(18,14,16,.5);opacity:0;visibility:hidden;transition:opacity .22s,visibility .22s}#fond.on{opacity:1;visibility:visible}
#feuille{position:fixed;z-index:7;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 12px);margin:0 auto;width:min(440px,calc(100% - 24px));max-height:calc(100% - env(safe-area-inset-top) - env(safe-area-inset-bottom) - 24px);overflow:auto;overscroll-behavior:contain;padding:20px 16px 8px;border-radius:24px;background:#fff;color:#2b2420;font:400 16px/1.3 Jost,sans-serif;opacity:0;visibility:hidden;transform:translateY(24px);transition:opacity .22s,transform .22s,visibility .22s}#feuille.on{opacity:1;visibility:visible;transform:none}
#feuille h2{font:400 30px/1.05 Marcellus,serif;padding:0 4px}#rang{margin:9px 4px 15px;color:#75675b;font-size:16px}#rang div{display:flex;justify-content:space-between;gap:12px;white-space:nowrap}#rang i{display:block;height:5px;margin-top:7px;border-radius:3px;background:#eee7de;overflow:hidden}#rang s{display:block;height:100%;border-radius:3px;background:#c8472c}
.metier{position:relative;display:flex;align-items:center;gap:14px;height:76px;margin-bottom:8px;padding-right:14px;border-radius:16px;overflow:hidden;background:#f7f2ea;color:#2b2420;text-decoration:none;touch-action:manipulation}a.metier:active{background:#efe6d9}.metier img{flex:none;width:92px;height:76px;object-fit:cover}.metier div{flex:1;min-width:0}.metier b{display:block;font:400 20px/1.15 Marcellus,serif;white-space:nowrap}.metier span{display:block;margin-top:2px;font-size:15.5px;line-height:1.2;color:#75675b;white-space:nowrap}.metier em{flex:none;font-style:normal;text-align:right;font:400 18px/1.2 Marcellus,serif;white-space:nowrap}.metier em svg{width:15px;height:15px;fill:#e4dbcf;margin-left:1px}.metier em svg.on{fill:#dd9a2b}.metier em small{display:block;height:17px}.metier.ferme{background:#faf7f2;color:#9a8d80}.metier.ferme span{color:#8a7d70}.metier.ferme img{filter:grayscale(1);opacity:.45}.metier.ferme em svg{width:22px;height:22px;fill:none;stroke:#a89b8d;stroke-width:1.8;stroke-linejoin:round}
#rester{all:unset;display:block;width:100%;text-align:center;font:400 17px/48px Jost,sans-serif;color:#75675b;cursor:pointer;touch-action:manipulation}
@media (max-height:600px) and (orientation:portrait){.metier{height:62px;margin-bottom:6px}.metier img{width:76px;height:62px}#feuille{padding-top:15px}#feuille h2{font-size:26px}#rang{margin:6px 4px 11px}}@media (max-width:345px){#rang{font-size:14px}#rang div{gap:6px}.metier em{font-size:16.5px}.metier b{font-size:18px}.metier span{font-size:14.5px}.metier{gap:10px;padding-right:10px}#emb{padding:0 13px;font-size:16.5px}}
@media (orientation:landscape) and (max-height:500px){#feuille{width:min(720px,calc(100% - 24px - env(safe-area-inset-left) - env(safe-area-inset-right)));padding:14px 16px 4px;bottom:calc(env(safe-area-inset-bottom) + 8px);max-height:calc(100% - 16px)}#feuille h2{font-size:25px}#metiers{display:grid;grid-template-columns:1fr 1fr;gap:8px}.metier{height:66px;margin:0}.metier img{width:80px;height:66px}#rang{margin:5px 4px 10px}#rester{position:absolute;right:16px;top:8px;width:auto;line-height:44px}}`,document.head.append(i);let e=()=>((window.COMPTE||{}).jeu||{}).docker||{},t=document.createElement("div"),n=document.createElement("section"),r=document.createElement("button");t.id="fond",n.id="feuille",n.setAttribute("aria-label","L\u2019embauche"),r.id="emb",r.type="button",r.textContent="Embauche",document.body.append(t,n);{let a=document.querySelector(".haut");a&&a.insertBefore(r,a.children[1]||null)}let s='<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2l-5.6 3.1 1.2-6.3L3 9.6l6.3-.8z"/>';function o(){let a=e(),l=zc(a),u=fo(l),f=Nu(l),h=a.records||{};n.innerHTML=`<h2>L\u2019embauche</h2><div id="rang"><div><span>${u[1]}</span>${f?`<span>${f[1]} ${Math.floor(Gc(l)*100)} %</span>`:""}</div><i><s style="width:${Math.max(2,Gc(l)*100)}%"></s></i></div><div id="metiers">`+Nd.map(d=>{let v=Ud(a,d),T=(h[d.cle]||{}).e||0,x=`<img src="quai/metier-${d.cle}.webp?v=1" alt="">`;return v?`<a class="metier" href="${d.page}">${x}<div><b>${d.nom}</b><span>${Rv[d.cle]}</span></div><em>${T?"<small>"+[1,2,3].map(m=>`<svg viewBox="0 0 24 24" class="${m<=T?"on":""}">${s}</svg>`).join("")+"</small>":""}${Math.round(d.paie*u[2])} \u20AC</em></a>`:`<div class="metier ferme">${x}<div><b>${d.nom}</b><span>D\xE8s ${fo(d.et)[1].toLowerCase()}</span></div><em><svg viewBox="0 0 24 24" aria-label="ferm\xE9"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg></em></div>`}).join("")+'</div><button id="rester" type="button">Rester sur le quai</button>',n.scrollTop=0,n.classList.add("on"),t.classList.add("on"),n.querySelector("#rester").onclick=c}let c=()=>{n.classList.remove("on"),t.classList.remove("on")};r.onclick=o,t.onclick=c,addEventListener("pageshow",a=>{a.persisted&&c()}),window.__tab=a=>{n.style.transition="none",o();let l=n.querySelectorAll(".metier")[a].getBoundingClientRect();return[l.left+l.width/2,l.top+l.height/2]},window.__tab.etat=()=>{let a=zc(e());return[fo(a)[1],Math.floor(Gc(a)*100)]}}var kc=160,mo=-3,ls=14.406,fr=13.4,hr=17.6,Vc=1.45,Uu=2.59,go=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),po=(i,e)=>{for(let t=1;t<i.length;t++)if(e<i[t][0]){let[n,r]=i[t-1],[s,o]=i[t];return r+(o-r)*go((e-n)/(s-n))}return i[i.length-1][1]},Cv=[[0,hr],[4,hr],[9,ls],[11,ls],[17,hr],[25,hr],[40,Vc],[65,Vc],[69,0],[71,0],[79,8],[87,8],[94,0],[96,0],[100,Vc],[125,Vc],[139,hr],[148,hr],[154,ls],[156,ls],[160,hr]],Hc=[[0,mo],[17,mo],[29,fr],[135,fr],[147,mo],[160,mo]],Pv=i=>i>10&&i<70||i>95&&i<155;async function Bd({X:i,YH:e,mat:t,cube:n,pile:r,met:s,bo:o,tige:c,M:a,chariot:l}){let u=new gt,f="#4a5054",h="#22272a",d=new Ve(dt(l),a);d.receiveShadow=!0,u.add(d);let v=[],T=(...te)=>o(...te,v);T(-5.9,5.9,.1,.42,-.35,.35,"#b0591a",13);for(let te of[-1,1]){T(te*5.95-.16,te*5.95+.16,.02,.4,-1.22,1.22,"#b0591a",13);for(let he of[-1.16,1.16])T(te*6.02-.12,te*6.02+.12,-.2,.25,he-.1,he+.1,h,13)}T(-1.9,1.9,.42,.95,-1,1,"#a8690f",13),T(-1.5,1.5,.95,1.25,-.8,.8,f,13);for(let te of[-1.36,1.36])for(let he of[-.85,.85]){let O=new Ke(.34,.34,.14,16);O.rotateX(Math.PI/2),O.translate(te,1.35,he),s(O,h,5,v)}let x=new Ve(dt(v),a);x.receiveShadow=!0;let m=r([[0,0,0,0]]);m.castShadow=!1,m.frustumCulled=!1,u.add(x,m);let b=new on(new Ke(.022,.022,1,4,1,!0),new Ot({color:"#15181a"}),8);b.frustumCulled=!1,u.add(b);let I=new je,g=new bt,N=new oe(0,1,0),P=new oe,p=new oe,y=new oe,R=new oe(1,1,1),A=[];(te=>{o(-.055,.055,-.045,.045,-.075,.075,"#8a8f8c",5,te);for(let he of[-1,1]){let O=new Ke(he>0?.022:.05,he>0?.05:.022,.07,8);O.translate(0,he*.08,0),s(O,"#b0761f",13,te)}c([.05,0,0],[.2,-.02,.03],.011,"#b0761f",13,5,te)})(A);let W=dt(A),Z=[[-1,1],[-1,-1],[1,1],[1,-1]].map(([te,he])=>{let O=new Ve(W,a);return O.userData.c=[te*6.02,he*1.13],u.add(O),O}),se=Du(14.5,4.6,.5);se.position.set(i,.02,fr),u.add(se);let C=await Bc(),H=[-1,1].map((te,he)=>({s:te,d:Oc(C,he,{mat:t,cube:n}),main:[0,1].map(()=>{let O=new Ve(W,a);return u.add(O),O})}));for(let te of H)u.add(te.d.G);let K=1.18,k=1.42,J=(te,he)=>{let O=[],w=[i+te*7.1,17],z=[i+te*8,16.72],D=[i+te*6.72,fr+1.13],G=[i+te*6.72,fr-1.13],ce=Math.atan2(-te,0),q=0,ie=w,ee=Math.atan2(-te*.8,-1),Q=L=>{L>q&&O.push([q,L,"repos",...ie,...ie,ee]),q=Math.max(q,L)},le=(L,ue)=>{let E=Math.hypot(L[0]-ie[0],L[1]-ie[1]),fe=Math.atan2(L[0]-ie[0],L[1]-ie[1]);O.push([q,q+E/K+.25,"marche",...ie,...L,fe]),q+=E/K+.25,ie=L,ee=ue},de=(L,ue)=>(O.push([q,q+ue,L,...ie,...ie,ee]),q+=ue,q),_={};Q(41.8+he),le(D,ce),_.r1=de("travail",4.4)-.5,le(G,ce),_.r2=de("travail",4.4)-.5;let U=[i+te*7.7,fr+1.9];return le(U,0),le(z,0),_.b=de("bac",1.9)-.7,le(w,Math.atan2(-te*.8,-1)),te<0&&(Q(62.6),de("signe",2.3)),Q(101.6+he),le(z,0),_.p=de("bac",1.9)-.8,le(U,0),le(G,ce),_.m2=de("travail",4.4)-.9,le(D,ce),_.m1=de("travail",4.4)-.9,le(w,Math.atan2(-te*.8,-1)),te<0&&(Q(122.4),de("signe",2.3)),_.fin=q,Q(kc),{S:O,e:_}};for(let te of H)Object.assign(te,J(te.s,te.s<0?0:.7));let j=(te,he,O)=>{let w=O-he[0];return he[2]==="marche"?["marche",X(he,O)/k*1.2+te.s*.2]:he[2]==="travail"?["travail",1.9+w]:he[2]==="bac"?["travail",7.5+w*.5]:["repos",O+te.s]},X=(te,he)=>Math.hypot(te[5]-te[3],te[6]-te[4])*$(te,he),$=(te,he)=>{let O=Math.min(1,Math.max(0,(he-te[0])/(te[1]-te[0])));return O+.35*Math.sin(O*2*Math.PI)/(2*Math.PI)*-1},re=(te,he,O)=>{let w=(he-te)%(2*Math.PI);return w>Math.PI&&(w-=2*Math.PI),w<-Math.PI&&(w+=2*Math.PI),te+w*O},F=(te,he,O)=>{let w=te.S,z=w.findIndex(Me=>he<Me[1]);z<0&&(z=w.length-1);let D=w[z],G=w[z?z-1:0],ce=he-D[0],q=go(ce/.38),[ie,ee]=j(te,G,Math.min(he,G[1])),[Q,le]=j(te,D,he),de=te.d;de.pose(ie,ee,Q,le,z?q:1);let _=$(D,he);de.G.position.set(D[3]+(D[5]-D[3])*_,0,D[4]+(D[6]-D[4])*_),de.G.rotation.y=re(G[7],D[7],go(ce/.55));let U=Me=>(D[2]===Me?q:0)+(G[2]===Me&&z?1-q:0),L=U("bac");L>0&&(de.plie("Spine",.34*L),de.plie("Spine1",.2*L));let ue=D[2]==="signe"?go(ce/.5)*(1-go((ce-1.8)/.5)):0;ue>0&&(de.vise("R_UpperArm",-.25*Math.cos(de.G.rotation.y),1,.25*Math.sin(de.G.rotation.y),ue),de.vise("R_Forearm",.05,1,0,ue));let E=U("repos");E>0&&O>3&&de.plie("Neck",-.34*E*Math.min(1,(O-3)/8)),de.G.updateMatrixWorld(!0);let fe=te.e,ye=[he>fe.r1&&he<fe.b||he>fe.p&&he<fe.m2,he>fe.r2&&he<fe.b||he>fe.p&&he<fe.m1];te.main.forEach((Me,xe)=>{Me.visible=ye[xe],ye[xe]&&(de.bone(xe?"L_Hand":"R_Hand").matrixWorld.decompose(Me.position,Me.quaternion,P),Me.position.add(P.set(8,-2,0).multiplyScalar(.01).applyQuaternion(Me.quaternion)))})},Y=te=>(po(Hc,te+.35)-2*po(Hc,te)+po(Hc,te-.35))/.1225;return u.userData.vit=te=>{let he=(te%kc+kc)%kc,O=po(Cv,he),w=po(Hc,he),z=Math.max(4,e-O-Uu-1.6),D=-Y(he)*z/9.81*.62;for(let le of[29,147])he>le&&(D+=.16*Math.exp(-(he-le)/2.6)*Math.sin(1.05*(he-le))*Math.min(1,he-le));(O<.3||O<ls+.5&&w<0)&&(D*=.1);let G=w+D,ce=i+.02*Math.sin(he*.5)*Math.min(1,O);d.position.z=w,x.position.set(ce,O+Uu,G);let q=Pv(he),ie=he<=10||he>=155;m.position.set(q?ce:i,q?O:ie?ls:0,q?G:ie?mo:fr);let ee=m.position.y,Q=0;for(let le of[-1.36,1.36])for(let de of[-.85,.85])for(let _ of[-.3,.3]){P.set(i+le*1.9+_,e-.4,w+de*2.1),p.set(ce+le+_,O+Uu+1.35,G+de),y.copy(P).sub(p);let U=y.length();g.setFromUnitVectors(N,y.multiplyScalar(1/U)),R.set(1,U,1),I.compose(P.add(p).multiplyScalar(.5),g,R),b.setMatrixAt(Q++,I)}b.instanceMatrix.needsUpdate=!0,se.material.opacity=ee<12?.72*Math.exp(-ee/2.1):0,se.visible=ee<12;for(let le of H)F(le,he,ee);Z.forEach((le,de)=>{let _=H[de>>1].e,U=de&1;le.visible=he<(U?_.r2:_.r1)||he>(U?_.m2:_.m1),le.position.set(m.position.x+le.userData.c[0],ee-.05,m.position.z+le.userData.c[1])})},u.userData.hommes=H,u.userData.D=C,u.userData.vit(0),u}async function Od({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:c,tige:a,M:l,MP:u,tracteur:f,ROUES:h,formeRoue:d,profil:v}=r,T=new gt,x=[],m=3,b=21.3,I="#a8721a",g="#8f6118",N="#4a5054",P="#22272a",p="#b9b3a4",y="#6d675c",R=(...w)=>c(...w,x),A=(w,z,D,G,ce=13,q=8,ie)=>a(w,z,D,G,ce,q,x,ie),B=(w,z,D="#a8790f")=>{let G=Math.hypot(z[0]-w[0],z[1]-w[1],z[2]-w[2]),ce=Math.max(1,Math.round(G/2));for(let q of[.55,1.05])A([w[0],w[1]+q,w[2]],[z[0],z[1]+q,z[2]],.022,D,13,4);for(let q=0;q<=ce;q++){let ie=q/ce,ee=w[0]+(z[0]-w[0])*ie,Q=w[1]+(z[1]-w[1])*ie,le=w[2]+(z[2]-w[2])*ie;A([ee,Q,le],[ee,Q+1.05,le],.022,D,13,4)}},W=29,Z=46,se=(w,z,D,G=I,ce=g)=>{let ie=[w-8.4,w+8.4];for(let de of ie)for(let _ of[m,b]){R(de-.65,de+.65,2.3,W+1.6,_-.75,_+.75,G,13.4),R(de-.95,de+.95,2.1,3.1,_-.9,_+.9,ce,13.4);for(let U of[9,15.5,22.5])R(de-.7,de+.7,U,U+.18,_-.8,_+.8,ce,13.4)}for(let de of[m,b]){R(w-8.4,w+8.4,2.5,3.9,de-.55,de+.55,G,13.4),R(w-8.4,w+8.4,W-.2,W+1.5,de-.6,de+.6,G,13.4);for(let _ of ie){R(_-2.9,_+2.9,1.45,2.15,de-.42,de+.42,ce,13.4);for(let U of[-1,1]){R(_+U*1.5-1.15,_+U*1.5+1.15,.62,1.5,de-.36,de+.36,"#000000",16);for(let L of D?[-.62,.62]:[0]){let ue=new Ke(.4,.4,.2,D?18:8);if(ue.rotateX(Math.PI/2),ue.translate(_+U*1.5+L,.41,de),o(ue,"#6a6c6a",5,x),D){let E=new Ke(.47,.47,.05,18);E.rotateX(Math.PI/2),E.translate(_+U*1.5+L,.41,de+.11),o(E,N,5,x);let fe=new Ke(.15,.15,.52,10);fe.rotateX(Math.PI/2),fe.translate(_+U*1.5+L,.41,de),o(fe,P,5,x)}}}}if(D)for(let _ of[-1,1])A([w+_*(8.4+2.9),.95,de],[w+_*(8.4+3.5),.95,de],.13,P,9,12),R(w+_*(8.4+2.75)-.1,w+_*(8.4+2.75)+.1,.5,1.45,de-.4,de+.4,"#8a1c10",13)}for(let de of ie)R(de-.55,de+.55,12.6,14.1,m,b,G,13.4),R(de-.5,de+.5,W-.2,W+1.3,m,b,G,13.4),A([de,14,m+.5],[de,W-.2,(m+b)/2],.34,G,13.4,12),A([de,14,b-.5],[de,W-.2,(m+b)/2],.34,G,13.4,12);let ee=W+1.5,Q=ee+1.9;for(let de of[-1,1]){let _=w+de*2.9;R(_-.45,_+.45,ee,Q,0,34,G,13.4),z?A([_,Q-.9,0],[_,Q+24.6,-5.2],.62,G,13.4,8):R(_-.45,_+.45,ee,Q-.1,-25,-.25,G,13.4)}if(!z)for(let de of[-25,-17,-8,-1.5])R(w-2.9,w+2.9,ee+.3,Q-.3,de,de+.6,ce,13.4);for(let de of[9,26,33.3])R(w-2.9,w+2.9,ee+.3,Q-.3,de,de+.6,ce,13.4);let le=5.2;for(let de of[-1,1]){let _=w+de*2.7;A([w+de*8.4,W+1.4,m],[_,Z,le],.42,G,13.4,12,.34),A([_,Z,le],[w+de*8.4,W+1.4,b],.24,G,13.4,10),A([_,Z,le],[w+de*2.9,Q,32],.1,ce,13.4,6),z?A([_,Z,le],[w+de*2.9,Q+20,-4.3],.1,ce,13.4,6):(A([_,Z,le],[w+de*2.9,Q,-11],.1,ce,13.4,6),A([_,Z,le],[w+de*2.9,Q,-23],.1,ce,13.4,6))}R(w-3.2,w+3.2,Z-.35,Z+.45,le-.5,le+.5,G,13.4),R(w-4.9,w+4.9,38.6,39.2,m+.9,m+1.5,ce,13.4),R(w-3.5,w+3.5,Q,Q+.25,15,29,N,13),R(w-3.2,w+3.2,Q+.25,Q+4.4,16,28,p,13),R(w-3.4,w+3.4,Q+4.4,Q+4.65,15.8,28.2,"#1c4a5c",13)},C=35.2,H=8.4,K=W+1.5,k=K+1.9;se(C,!1,!0);{for(let w of[-1,1])B([C+w*3.75,k,-24.5],[C+w*3.75,k,14.6]),R(C+w*3.35,C+w*3.35+.9*(w>0?1:0)+(w<0?-0:0)+.02,k-.08,k,-24.6,15,N,13);B([C-3.9,k+.25,15],[C-3.9,k+.25,29]);for(let w=17.5;w<27;w+=2.2)R(C-3.23,C-3.19,k+2,k+3.1,w,w+1.3,"#000000",14);for(let w=0;w<7;w++)R(C-3.24,C-3.19,k+.7+w*.13,k+.77+w*.13,20,24,P,13);B([C-H-.55,14.1,m+.9],[C-H-.55,14.1,b-.9]),B([C+H+.55,14.1,m+.9],[C+H+.55,14.1,b-.9]);{let w=C-H-1.55,z=b-5.6,D=b-1.1,G=3.1,ce=1,q=6,ie=(W-3.1+.6)/q;R(w-.5,w+.9,G-.08,G,D-.1,D+1.1,N,13);for(let ee=0;ee<q;ee++){let Q=ce>0?D:z,le=ce>0?z:D,de=w+(ee%2?.42:-.42);for(let U of[-.34,.34])A([de+U,G,Q],[de+U,G+ie,le],.07,g,13,5);for(let U=1;U<15;U++){let L=U/15,ue=Q+(le-Q)*L;R(de-.34,de+.34,G+ie*L-.02,G+ie*L+.02,ue-.13,ue+.13,N,13)}B([de+(ee%2?.36:-.36),G,Q],[de+(ee%2?.36:-.36),G+ie,le]),G+=ie;let _=ce>0?z-1.1:D;R(w-.85,w+.85,G-.08,G,_,_+1.1,N,13),B([w-.85,G,_],[w-.85,G,_+1.1]),A([w+.85,G-.06,_+.5],[C-H,G-.06,_+.5],.06,g,13,5),ce=-ce}}{let w=[C-H+4.4,5.9,m+.95];for(let D of[-.22,.22]){let G=new Yr(1.75,.06,6,36);G.translate(w[0],w[1],w[2]+D),o(G,g,13,x);for(let ce=0;ce<5;ce++){let q=ce*.6283;A([w[0]-Math.cos(q)*1.72,w[1]-Math.sin(q)*1.72,w[2]+D],[w[0]+Math.cos(q)*1.72,w[1]+Math.sin(q)*1.72,w[2]+D],.035,g,13,4)}}let z=new Ke(1.25,1.25,.34,28);z.rotateX(Math.PI/2),z.translate(...w),o(z,"#17191b",9,x),R(w[0]-.3,w[0]+.3,3.9,5.8,m+.5,m+.75,g,13),A([w[0]-1.25,w[1],w[2]],[w[0]-1.25,.05,w[2]+.1],.04,"#17191b",9,6)}R(C-H+.66,C-H+1.3,3.9,5.7,b-.5,b+.4,"#8f8a7c",13);for(let w of[-1,1])for(let z of[6.5,17.5])R(C+w*(H-.7)-.25,C+w*(H-.7)+.25,12.15,12.6,z-.4,z+.4,P,13),R(C+w*(H-.7)-.2,C+w*(H-.7)+.2,12.1,12.16,z-.34,z+.34,"#f0dcae",15);for(let w of[-20,-5,26])for(let z of[-1,1])R(C+z*2.9-.3,C+z*2.9+.3,K-.45,K,w-.4,w+.4,P,13),R(C+z*2.9-.25,C+z*2.9+.25,K-.5,K-.44,w-.34,w+.34,"#f0dcae",15);for(let w of[-2.7,2.7]){let z=new Bt(.22,12,8);z.translate(C+w,Z+.75,5.2),o(z,"#d0200f",15,x)}for(let w of[C-H,C+H])for(let z of[m,b])R(w-.67,w+.67,3.9,5.3,z-.77,z+.77,"#000000",16)}function J(w){return w}let j=13.4,X=[];{let w=(...ie)=>c(...ie,X);w(C-3.3,C+3.3,K-.55,K-.1,0-2.6,0+2.6,N,13);for(let ie of[-1,1])for(let ee of[-2,2])w(C+ie*2.9-.5,C+ie*2.9+.5,K-.1,K+0,0+ee-.3,0+ee+.3,P,5);let D=C-3.6,G=C-1.2,ce=0-5.4,q=0-2.9;w(D,G,K-3.4,K-.55,ce,q,p,13),w(D-.04,G+.04,K-3,K-1.35,ce-.03,q+.03,"#000000",14);for(let ie of[D,G])for(let ee of[ce,q])w(ie-.06,ie+.06,K-3.4,K-.55,ee-.06,ee+.06,p,13);w(D-.15,G+.15,K-.6,K-.45,ce-.15,q+.15,"#1c4a5c",13),w(C-3.3,C-1,K-.5,K-.2,ce,-2,N,13)}let $=await Bd({X:C,YH:K,mat:i,cube:e,pile:n,met:o,bo:c,tige:a,M:l,chariot:X});T.add($),T.userData.man=$,R(22.2,170,-.02,.012,b-.16,b+.16,"#1d1b19",9),R(22.2,170,0,.045,b-.035,b+.035,"#8b8a86",5);for(let w of[m,b])R(22.3,22.75,0,1.25,w-.45,w+.45,"#000000",16),A([22.75,1,w],[23,1,w],.16,P,9,12),R(21.5,22.4,0,.5,w-.35,w+.35,y,17);let re=21;for(let w=1;w<33;w+=2.06){if(w>10.1&&w<16.2)continue;let z=s.length;v(w,w+1.98,re),x.push(...s.splice(z))}{R(re-.22,re+.22,0,1.05,10-.22,10+.18,"#a8690f",13),R(re-.25,re+.25,1.05,1.12,10-.25,10+.21,P,13);for(let z=0;z<13;z++)R(re-.04,re+.04,.9,1.02,10+.25+z*.48,10+.25+(z+1)*.48,z%2?"#9d978a":"#8a1c10",13);A([re,0,10+6.5],[re,.9,10+6.5],.035,"#2b3134",5)}for(let w of[3.3,5.3,26.6,28.9])A([re+.02,0,w],[re+.02,3.3,w],.045,"#7b8080",5,8);{let w=[];for(let z=0;z<2;z++)for(let D=0;D<2;D++)for(let G=0;G<[[4,3],[3,4]][z][D];G++)w.push([88+z*2.62,G*2.602,12+D*12.8,-Math.PI/2]);T.add(n(w))}se(118,!0,!1,"#5f6c72","#525e63");{let w=(z,D,G,ce,q="#9a8433")=>R(z,D,.004,.011,G,ce,q,5);for(let z of[11.55,15.25])for(let D=22;D<84;D+=4.2)w(D,D+2.6,z-.07,z+.07);for(let z of[26.5,64]){w(z,z+2.2,j-.09,j+.09,"#a8a294");for(let D of[-1,1])for(let G=0;G<7;G++)w(z-.62+G*.12,z-.48+G*.12,j+D*(.06+G*.07)-.05,j+D*(.06+G*.07)+.05,"#a8a294")}for(let z of[b-2.3,b+1.9])w(C-H-3.6,C+H+3.6,z-.06,z+.06);for(let z=C-H-3.4;z<C+H+3;z+=1.5)for(let D of[b-2.1,b+1.05])for(let G=0;G<5;G++)w(z+G*.16,z+.3+G*.16,D+G*.16,D+.17+G*.16)}{let w=(D,G,ce)=>{R(D-.62,D+.62,.14,.2,G-.42,G+.42,ce,13);for(let q of[-1,1])R(D+q*.6-.03,D+q*.6+.03,.14,.86,G-.42,G+.42,ce,13),R(D-.62,D+.62,.14,.86,G+q*.4-.03,G+q*.4+.03,ce,13),R(D+q*.45-.08,D+q*.45+.08,0,.14,G-.42,G+.42,P,13);for(let q=0;q<16;q++){let ie=q*37%16/16-.5,ee=q*53%16/16-.5;R(D+ie*1-.07,D+ie*1+.07,.68+q%3*.05,.8+q%3*.05,G+ee*.62-.05,G+ee*.62+.05,q%4?"#8a6a2a":"#5c5f5e",5)}};w(23.1,26.2,"#2c5a78"),w(24.6,26.25,"#8a1c10"),w(C-8,17.6,"#2c5a78"),w(C+8,17.6,"#2c5a78");let z=(D,G,ce=0)=>{for(let q of[-.5,0,.5])R(D-.6,D+.6,ce+.02,ce+.1,G+q-.05,G+q+.05,"#6a4c2c",9);for(let q=0;q<6;q++)R(D-.6+q*.21,D-.45+q*.21,ce+.1,ce+.13,G-.5,G+.5,"#8a6a42",9)};z(23.2,29.2),z(23.2,29.2,.13),z(23.25,29.15,.26),z(25.1,29.3);for(let[D,G,ce,q]of[[-.55,0,-.45,.45],[.04,.56,-.45,.02],[.04,.56,.06,.46]])R(25.1+D,25.1+G,.13,.13+(D<0?.78:ce<0?.55:.62),29.3+ce,29.3+q,D<0?"#7d6038":"#8f7045",9);for(let D of[.35,.72])R(24.54,25.11,0+D,D+.05,28.84,29.76,"#4a3a22",9);for(let D=0;D<4;D++){let G=new Yr(.38,.15,8,20);G.rotateX(Math.PI/2),G.translate(27+D%2*.05,.15+D*.28,29.1+D%3*.04),o(G,"#17191b",9,x)}R(28.6,31,.16,.24,27.9,29.5,N,13),R(28.8,29,0,.16,27.9,29.5,P,13),R(30.6,30.8,0,.16,27.9,29.5,P,13);for(let[D,G,ce,q]of[[28.6,27.9,31,27.9],[28.6,29.5,31,29.5],[28.6,27.9,28.6,29.5],[31,27.9,31,29.5]])B([D,.24,G],[ce,.24,q],"#b8860f");for(let[D,G]of[[28.6,27.9],[31,27.9],[28.6,29.5],[31,29.5]])A([D,.2,G],[29.8,2.5,28.7],.03,P,5,6);for(let D=0;D<6;D++)A([28.9+D*.12,.27,28.9],[30.9,.27+D*.02,28.3+D*.1],.02,"#7d8282",5,5);for(let[D,G]of[[23.4,16.3],[26.2,16.5],[30.9,16.5],[24.6,10.5],[28.2,10.4]])R(D-.19,D+.19,0,.04,G-.19,G+.19,P,9),A([D,.04,G],[D,.66,G],.14,"#b5401a",9,12,.03),A([D,.3,G],[D,.43,G],.098,"#c9c2b0",9,12,.073);{let G=24.099999999999998;R(25.2-1.15,25.2+1.15,0,.15,G-1.05,G+1.05,y,17),R(25.2-1.05,25.2+1.05,.15,2.55,G-.95,G+.95,"#8f8a7c",13),R(25.2-1.07,25.2+.4,1.15,2.1,G-.97,G+.97,"#000000",14);for(let[ce,q]of[[-.8,-.29],[-.25,.26],[.3,.8]])R(25.2-1.076,25.2-1.068,1.25,2,G+ce,G+q,"#8a5a24",15);for(let ce=0;ce<5;ce++)R(25.2-1.084,25.2-1.077,1.8+ce*.04,1.825+ce*.04,G-.8,G-.29,"#8a8272",13);R(25.2-1.084,25.2-1.077,1.25,1.34,G-.8,G+.8,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.44,G+.42,G+.5,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.6,G-.16,G+.1,"#1a1511",9),R(25.2-1.084,25.2-1.077,1.34,1.52,G+.6,G+.72,"#8a1c10",13),R(25.2-1.12,25.2-1.05,1.1,1.15,G-.97,G+.97,"#6d7274",13),R(25.2-1.25,25.2+1.25,2.55,2.67,G-1.15,G+1.15,"#1c4a5c",13),R(25.2+.55,25.2+1,.2,2.2,G-.975,G-.955,"#1c4a5c",13),A([25.2+.2,2.67,G+.5],[25.2+.2,4,G+.5],.009,P,5,5),R(25.2-.9,25.2-.4,2.67,3,G-.3,G+.2,"#8a8f90",13)}}{let w=[];for(let D of[-1,1])for(let G of[6.5,17.5])w.push([C+D*(H-.7),12,G,1,.72,.38]);for(let D of[-20,-5,26])for(let G of[-1,1])w.push([C+G*2.9,K-.6,D,1,.72,.38]);for(let[D,G]of[[-36.7,33],[-59.5,14.5]])for(let ce of[-1.1,-.4,.4,1.1])w.push([D+ce,14.9,G-.2,1,.72,.38]);let z=(D,G,ce)=>{let q=new st;q.setAttribute("position",new Ze(new Float32Array(D.flatMap(_=>_.slice(0,3))),3)),q.setAttribute("color",new Ze(new Float32Array(D.flatMap(_=>_.slice(3))),3));let ie=document.createElement("canvas");ie.width=ie.height=64;let ee=ie.getContext("2d"),Q=ee.createRadialGradient(32,32,0,32,32,32);Q.addColorStop(0,"rgba(255,255,255,1)"),Q.addColorStop(.12,"rgba(255,255,255,.55)"),Q.addColorStop(.4,"rgba(255,255,255,.13)"),Q.addColorStop(1,"rgba(255,255,255,0)"),ee.fillStyle=Q,ee.fillRect(0,0,64,64);let le=new Hr({size:G,vertexColors:!0,map:new Qt(ie),transparent:!0,depthWrite:!1,blending:yi,opacity:ce,fog:!1}),de=new Ds(q,le);return de.renderOrder=18,T.add(de),de};z(w,2.6,.55),T.userData.rouge=z([[C-2.7,Z+.8,5.2,1,.1,.05],[C+2.7,Z+.8,5.2,1,.1,.05],[118-2.7,Z+.8,5.2,1,.1,.05],[118+2.7,Z+.8,5.2,1,.1,.05]],4.2,1)}{let w=[],z=[],D=(le,de,_,U)=>{for(let L of[le,de,_])w.push(...L),z.push(U,U,U*.97)};D([-.07,0,-.02],[.07,0,-.02],[0,.05,.34],.62),D([-.07,0,-.02],[0,-.06,.05],[.07,0,-.02],.42),D([-.07,0,-.02],[.07,0,-.02],[0,.02,-.34],.6),D([-.1,0,-.32],[.1,0,-.32],[0,.02,-.12],.62);for(let le of[-1,1])D([le*.05,.02,.14],[le*.05,.02,-.08],[le*.36,.07,.12],.55),D([le*.05,.02,-.08],[le*.36,.07,-.05],[le*.36,.07,.12],.55),D([le*.36,.07,.12],[le*.36,.07,-.05],[le*.66,.03,-.06],.36),D([le*.66,.03,-.06],[le*.6,.04,.02],[le*.36,.07,.12],.2);let G=new st;G.setAttribute("position",new Ze(new Float32Array(w),3)),G.setAttribute("color",new Ze(new Float32Array(z),3));let ce=9,q=new Ht({vertexColors:!0,side:qt}),ie=new on(G,q,ce),ee=new je;[[30,17,-14,13,.21],[34,20,-10,17,-.17],[24,14,-22,10,.26],[6,24,-26,20,.14],[-34,13,-12,12,-.22],[-44,19,2,18,.15],[46,38,2,15,.19],[14,11.5,-30,9,.28],[60,27,12,22,-.13]].forEach(([le,de,_,U,L],ue)=>{ee.set(le,U,L,0,de,ue*1.7,0,0,_,0,0,0,0,0,0,1),ie.setMatrixAt(ue,ee)}),q.onBeforeCompile=le=>{le.uniforms.tps=t,le.vertexShader=le.vertexShader.replace("#include <common>",`#include <common>
uniform float tps;`).replace("#include <begin_vertex>",`vec3 C=instanceMatrix[0].xyz;float R=instanceMatrix[1].x,W=instanceMatrix[2].x,F=instanceMatrix[1].y,a=F+tps*W,sg=sign(W);
vec3 transformed=position*1.35;float ba=smoothstep(.1,.5,sin(tps*.55+F*2.3))*sin(tps*9.+F)*.45+.10;transformed.y+=abs(position.x)*ba*1.35;transformed.x*=1.-.12*abs(ba);
float ro=-.35*sg;transformed.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*transformed.xy;vec2 av=vec2(-sin(a),cos(a))*sg,co=vec2(av.y,-av.x);transformed=vec3(C.x,C.y+sin(tps*.3+F)*1.2,C.z)+vec3(cos(a)*R+co.x*transformed.x+av.x*transformed.z,transformed.y,sin(a)*R+co.y*transformed.x+av.y*transformed.z);`).replace("#include <project_vertex>","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;")},ie.frustumCulled=!1,T.add(ie)}let F=[0,1].map(w=>{let z=new Ve(dt(x.filter(D=>{let G=D.attributes.peint.array[3];return(G<4.5||G>16.5)==!!w})),w?u:l);return z.castShadow=z.receiveShadow=!0,T.add(z),z}),Y=(w,z,D,G,ce,q,ie)=>{let ee=document.createElement("canvas");ee.width=1024,ee.height=Math.round(1024*z/w);let Q=ee.getContext("2d");ie(Q,ee.width,ee.height,(U,L,ue,E,fe)=>{Q.fillStyle=fe,Q.font=`700 ${E}px Oswald`,Q.letterSpacing="4px",Q.textAlign="center",Q.textBaseline="middle",Q.fillText(U,L,ue)});let le=new Qt(ee);le.colorSpace=yt,le.anisotropy=4;let de=new Ot({map:le,color:"#c4c4c4",alphaTest:.5});de.onBeforeCompile=U=>i(U,e);let _=new Ve(new xt(w,z),de);_.position.set(D,G,ce),_.rotation.y=q,_.receiveShadow=!0,T.add(_)},te="#b7962e",he="#1b1d1f",O="#e6dfcc";return Y(2.5,1.02,re-.05,2.2,4.3,-Math.PI/2,(w,z,D,G)=>{w.fillStyle=te,w.fillRect(0,0,z,D),w.strokeStyle=he,w.lineWidth=14,w.strokeRect(18,18,z-36,D-36),G("ZONE DE LEVAGE",z/2,D*.36,122,he),G("ON NE PASSE PAS SOUS LA CHARGE",z/2,D*.72,56,he)}),Y(9,1.1,C-H-.56,13.35,(m+b)/2,-Math.PI/2,(w,z,D,G)=>{w.fillStyle=I,w.clearRect(0,0,z,D),G("PORTIQUE 3",z*.36,D*.53,96,"#1b1d1f"),G("45 T",z*.8,D*.53,96,"#1b1d1f")}),Y(2.7,1.9,re-.05,2.25,27.75,-Math.PI/2,(w,z,D,G)=>{w.fillStyle="#d8d2c0",w.fillRect(0,0,z,D),w.fillStyle="#1f5a45",w.fillRect(0,0,z,D*.24),w.strokeStyle="#1f5a45",w.lineWidth=14,w.strokeRect(7,7,z-14,D-14),G("S\xC9CURIT\xC9",z/2,D*.13,118,O),G("JOURS SANS ACCIDENT",z*.36,D*.39,62,he),G("RECORD \xC0 BATTRE",z*.36,D*.62,62,he),G("JOURS SANS PASTIS",z*.36,D*.84,62,he),[["3",.39],["4",.62],["0",.84]].forEach(([ce,q])=>{w.fillStyle="#1b1d1f",w.fillRect(z*.74,D*(q-.095),z*.17,D*.19),G(ce,z*.825,D*q,110,"#e8c23a")})}),T.userData.allege=()=>F.forEach(w=>as(w)),T.userData.vit=w=>{T.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(w*2.1),3),$.userData.vit(T.userData.fige??w)},T}var Wi=[[-96,-1],[-97,-44],[-62,-70]],zd={value:1};async function Gd({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new gt,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new Xe,f=_=>new Promise((U,L)=>new kt().load("quai/"+_+".webp?v=1",ue=>{ue.colorSpace=Ut,ue.wrapS=ue.wrapT=Yt,ue.anisotropy=4,U(ue)},0,L)),h=await f("mur"),d=(_,U,L)=>{let ue=new Ot({map:n});return ue.onBeforeCompile=E=>{E.uniforms.mur={value:h},E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(_?v:T)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),_&&(E.fragmentShader=E.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(E,U||e),L&&(E.fragmentShader=E.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")),t(E,9e4,40)},ue.customProgramCacheKey=()=>"terminal"+_+(L||0),ue},v=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,T=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);if(ty>13.2){vec3 h=texture2D(mur,vec2(q.x/17.+.21,wP.y/13.+.1)).rgb;float e=texture2D(map,q*.37).r;c*=.80+.4*e;c=mix(c,vec3(.13,.05,.02)*(.6+.8*A),clamp(smoothstep(.22,.80,h.r)*.8+smoothstep(.475,.53,B*.55+e*.45)*.75,0.,.85));c=mix(c,c*vec3(.5,.45,.42),smoothstep(6.,1.5,wP.y+(B-.5)*3.)*.6);}c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,x=d(0),m=d(1),b=[],I=(_,U,L,ue=b)=>{_.index&&(_=_.toNonIndexed()),_.deleteAttribute("uv");let E=_.attributes.position.count,fe=new Float32Array(E*4);u.set(U);for(let ye=0;ye<E;ye++)fe.set([u.r,u.g,u.b,L],ye*4);return _.setAttribute("peint",new Ze(fe,4)),ue.push(_),_},g=(_,U,L,ue,E,fe,ye,Me,xe)=>{let De=new Rt(U-_,ue-L,fe-E);De.translate((_+U)/2,(L+ue)/2,(E+fe)/2),I(De,ye,Me,xe)},N=(_,U,L,ue,E,fe,ye=.03,Me)=>{let xe=new Xs(new qr(_.map(De=>new Pe(...De))),{depth:L-U-2*ye,bevelEnabled:ye>0,bevelSize:ye,bevelThickness:ye,bevelOffset:-ye,bevelSegments:1,curveSegments:1});xe.rotateY(-Math.PI/2),xe.translate(L-ye,0,ue),I(xe,E,fe,Me)},P=new bt,p=new oe(0,1,0),y=(_,U,L,ue,E,fe=8,ye,Me=L)=>{let xe=new oe(..._),De=new oe(...U).sub(xe),ge=De.length(),Ce=new Ke(Me,L,ge,fe,1);Ce.applyQuaternion(P.setFromUnitVectors(p,De.normalize())),Ce.translate((_[0]+U[0])/2,(_[1]+U[1])/2,(_[2]+U[2])/2),I(Ce,ue,E,ye)},R=(_,U,L,ue,E=24)=>I(new vi(new Ln(_.map(fe=>new oe(...fe))),E,U,6),L,4,ue);for(let _ of[13,15.6])y([-20.95,0,_],[-20.95,3.2,_],.05,"#6f7678",5);let A="#6d675c",B=-20.9,W=(_,U,L)=>{let ue=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],E=[];for(let ye=0;ye<7;ye++){let[Me,xe]=ue[ye],[De,ge]=ue[ye+1];E.push(Me,xe,_,Me,xe,U,De,ge,U,Me,xe,_,De,ge,U,De,ge,_)}for(let[ye,Me]of[[_,1],[U,-1]])for(let xe=1;xe<7;xe++){let De=[...ue[0],ye],ge=[...ue[xe],ye],Ce=[...ue[xe+1],ye];Me>0?E.push(...De,...ge,...Ce):E.push(...De,...Ce,...ge)}let fe=new st;fe.setAttribute("position",new Ze(new Float32Array(E),3)),fe.computeVertexNormals(),fe.translate(L,0,0),I(fe,A,17)};for(let _=1;_<33;_+=2.06)if(!(_>6.4&&_<12.4)&&(W(_,_+1.98,B+l()*.05),a()<.45)){let U=_+1;g(B-.055,B+.055,.82,.845,U-.1,U+.1,"#3a3f42",5),g(B-.045,B+.045,.845,.915,U-.075,U+.075,"#a8890f",13),y([B,.915,U],[B,.935,U],.048,"#1d2023",5,14);let L=new Bt(.046,14,7,0,6.2832,0,1.5708);L.scale(1,1.25,1),L.translate(B,.935,U),I(L,"#b8640f",15)}{g(B-.22,B+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),g(B-.25,B+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let U=0;U<13;U++)g(B-.04,B+.04,.9,1.02,6.1+.25+U*.48,6.1+.25+(U+1)*.48,U%2?"#9d978a":"#8a1c10",13);y([B,0,6.1+6.5],[B,.9,6.1+6.5],.035,"#2b3134",5)}let Z=[],se=(_,U,L,ue,E)=>Z.push([_,U,L,ue,E,_]),C=()=>{let _=[],U=(L,ue,E,fe)=>{let ye=new qn(L.map(Me=>new Pe(...Me)),fe);ye.rotateZ(-Math.PI/2),I(ye,ue,E,_)};U([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),U([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let L of[1])for(let ue=0;ue<8;ue++){let E=ue/8*6.283,fe=new Ke(.035,.035,.06,6);fe.rotateZ(Math.PI/2),fe.translate(L*.32,Math.cos(E)*.27,Math.sin(E)*.27),I(fe,"#43474a",5,_)}return dt(_)},H=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],K=null,k=[],J=(_,U,L,ue=1,E=0)=>{k.push([_,U,E]);let fe=13.6,ye=U+fe,Me=1.26,xe=1.18,De=3.96;g(_-Me,_+Me,xe+.02,De-.06,U+.05,ye-.05,L,12),g(_-Me-.02,_+Me+.02,De-.1,De,U,ye,"#8c8a82",13),g(_-Me-.02,_+Me+.02,xe-.1,xe+.06,U,ye,"#4a4f52",13),g(_-Me,_+Me,xe,De-.05,U-.03,U+.06,"#9b978c",13);for(let ge of[-1,1])g(_+ge*Me-.05,_+ge*Me+.05,xe,De,U-.02,U+.08,"#8c8a82",13);g(_-Me,_+Me,xe,De-.05,ye-.06,ye+.03,"#99958a",13),g(_-.012,_+.012,xe+.05,De-.1,ye+.03,ye+.035,"#17191b",5);for(let ge of[-.85,-.35,.35,.85])y([_+ge,xe+.05,ye+.05],[_+ge,De-.1,ye+.05],.018,"#6d7274",5,6);for(let ge of[-.45,.45])g(_+ge-.06,_+ge+.06,.78,1.08,U+.3,ye-.2,"#2b3033",13);for(let ge of[0,1,2])for(let Ce of[-1,1])se(_+Ce*.98,.5,ye-1.7-ge*1.32,.5,.4);if(ue)for(let ge of[-.8,.8])g(_+ge-.06,_+ge+.06,.05,1.08,U+3.3,U+3.42,"#6b7073",5),g(_+ge-.16,_+ge+.16,0,.06,U+3.2,U+3.52,"#4a4f52",5);for(let ge of[-1,1])g(_+ge*1.2-.02,_+ge*1.2+.02,.48,.6,U+4.4,ye-5.2,"#8d918f",5),g(_+ge*1.2-.02,_+ge*1.2+.02,.76,.88,U+4.4,ye-5.2,"#8d918f",5);g(_-1.2,_+1.2,.45,.6,ye-.12,ye-.02,"#3a3f42",13);for(let ge of[-1,1]){g(_+ge*1-.2,_+ge*1+.2,.64,.82,ye-.03,ye+.015,"#22262a",13),g(_+ge*1.08-.09,_+ge*1.08+.09,.67,.79,ye+.01,ye+.03,"#9c1a12",15),g(_+ge*.9-.06,_+ge*.9+.06,.67,.79,ye+.01,ye+.03,"#a8590f",15),g(_+ge*.95-.3,_+ge*.95+.3,.12,.62,ye-.52,ye-.5,"#15171a",9);for(let Ce of[0,1,2]){let S=ye-1.7-Ce*1.32;g(_+ge*.98-.24,_+ge*.98+.24,1.03,1.06,S-.56,S+.56,"#1d2023",9),g(_+ge*.98-.24,_+ge*.98+.24,.86,1.06,S+.55,S+.57,"#1d2023",9)}for(let Ce=0;Ce<7;Ce++)g(_+ge*1.285-.004,_+ge*1.285+.004,1.12,1.17,U+.5+Ce*1.9,U+1.5+Ce*1.9,"#9a8a3a",5);g(_+ge*1.285-.006,_+ge*1.285+.006,1,1.07,U+6,U+6.14,"#b8640f",15)}g(_-.27,_+.27,.68,.79,ye+.01,ye+.03,"#b3ac98",5);for(let ge of[-1,1])for(let Ce=0;Ce<3;Ce++)g(_+ge*(.72+Ce*.14)-.055,_+ge*(.72+Ce*.14)+.055,1.22,1.72,ye+.032,ye+.036,Ce%2?"#a39d8f":"#8a1c10",13);for(let ge of[-.85,-.35,.35,.85]){g(_+ge-.05,_+ge+.11,1.75,1.8,ye+.05,ye+.09,"#8a8f90",5);for(let Ce of[1.3,2.5,3.7])g(_+ge-.045,_+ge+.045,Ce-.04,Ce+.04,ye+.03,ye+.07,"#5d6264",5)}if(ue)for(let ge of[-1,1])N([[0,0],[.34,0],[.1,.24],[0,.24]],_+ge*.98-.12,_+ge*.98+.12,ye-1.14,"#a8690f",13,0)},j=(_,U,L,ue)=>N(_,U,L,ue,"#000000",14,0),X=(_,U,L,ue)=>{{let E=new Ke(.48,.52,.1,20);E.translate(_,1.06,U),I(E,"#202427",5)}if(ue){let E=U-4;g(_-.5,_+.5,.52,.92,U-4.5,U+1.15,"#2b3033",13),N([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],_-1.22,_+.12,E,L,13,.035),j([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],_-1.12,_+.02,E),j([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],_-1.1,_+0,E);for(let fe of[_-1.228,_+.113])j([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],fe,fe+.015,E),j([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],fe,fe+.015,E);g(_-1.28,_+.18,2.86,2.93,E-.06,E+1.76,"#b9b3a4",13),N([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],_+.2,_+1.2,E-.35,L,13,.04);for(let fe=0;fe<6;fe++)g(_+.34,_+1.06,1+fe*.085,1.04+fe*.085,E-.375,E-.34,"#191c1e",9);g(_-1.24,_+1.24,.5,.92,E-.62,E-.3,"#000000",16);for(let fe of[-.95,.95]){let ye=new Ke(.11,.11,.06,14);ye.rotateX(Math.PI/2),ye.translate(_+fe,1.06,E-.33),I(ye,"#e8d9b0",15)}{let fe=new Ke(.08,.09,.17,12);fe.translate(_-.5,3.02,E+.5),I(fe,"#d8761a",15)}y([_+1,1.55,E+1.85],[_+1,3.2,E+1.85],.065,"#777b7b",5,12),y([_+1,3.2,E+1.85],[_+1,3.32,E+2],.065,"#3a3d3e",5,12);for(let fe of[0,1,2])g(_-1.34,_-1.06,.4+fe*.26,.43+fe*.26,E+.95,E+1.5,"#3a4043",5);y([_-1.3,1.05,E+1.6],[_-1.3,2.5,E+1.55],.018,"#a8790f",13,6);for(let fe of[-1,1])g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,U-.62,U+.62,"#1d2023",9),se(_+fe*1,.52,U-3.35,.52,.34),se(_+fe*.93,.52,U,.52,.56)}else{let E=U-4.35;N([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],_-1.24,_+1.24,E,L,13,.045),N([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],_-1.12,_+1.12,E,L,13,.04),j([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],_-1.12,_+1.12,E),N([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],_-1.16,_+1.16,E,"#1b1f22",13,0);for(let fe of[_-1.248,_+1.233])j([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],fe,fe+.015,E);for(let fe of[_-1.246,_+1.238]){for(let ye of[.3,1.4])g(fe,fe+.008,1.3,2.92,E+ye,E+ye+.018,"#120f0e",9);g(fe-.012,fe+.02,1.78,1.83,E+1.12,E+1.32,"#1b1f22",5)}g(_-.98,_+.98,1.02,1.72,E-.02,E+.02,"#15181a",9);for(let fe=0;fe<6;fe++)g(_-.94,_+.94,1.06+fe*.11,1.11+fe*.11,E-.05,E+0,"#7b7f7d",5);g(_-1.25,_+1.25,.36,.96,E-.1,E+.24,"#24292c",13),g(_-.3,_+.3,.5,.62,E-.12,E-.09,"#b3ac98",5);for(let fe of[-1,1]){g(_+fe*.93-.24,_+fe*.93+.24,.66,.88,E-.13,E-.09,"#ece0bd",15),g(_+fe*1.18-.05,_+fe*1.18+.05,.68,.86,E-.125,E-.085,"#b8641a",15),y([_+fe*1.24,2.85,E+.28],[_+fe*1.46,2.8,E+.1],.016,"#1b1f22",5,6),y([_+fe*1.24,2.1,E+.25],[_+fe*1.46,2.15,E+.1],.016,"#1b1f22",5,6),N([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],_+fe*1.46-.12,_+fe*1.46+.12,E+.02,"#1b1f22",13,.03),g(_+fe*1.1-.16,_+fe*1.1+.16,.42,.46,E+1.45,E+1.95,"#555b5d",5),g(_+fe*1.1-.16,_+fe*1.1+.16,.72,.76,E+1.45,E+1.95,"#555b5d",5);{let ye=new Ke(.33,.33,1.15,18);ye.rotateX(Math.PI/2),ye.translate(_+fe*.86,.72,U-1.45),I(ye,"#90938f",5)}g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,U-.62,U+.62,"#1d2023",9),se(_+fe*1.02,.52,U-3.45,.52,.34),se(_+fe*.94,.52,U,.52,.58)}g(_-.45,_+.45,.55,.98,U-4,U+1.2,"#2b3033",13),y([_-.9,1,U-2],[_-.9,3.7,U-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([_,U],L)=>J(_+l()*.12,17.2+l()*.5,H[U],1,[0,2,3,5,6,7,1,4][L])),J(-38.6,15.4,H[2],0,4),X(-38.6,16.6,"#a8690f",1),J(-44.4,1.9+3.2,H[0],0,1),X(-44.4,6.3,"#8f2a1c",0),X(-54.2,11.5,"#a8690f",1);let $=(_,U,L,ue,E="#8d8778")=>{let fe=new xt(U-_,ue-L);fe.rotateX(-Math.PI/2),fe.translate((_+U)/2,.014,(L+ue)/2),I(fe,E,1)};for(let _=0;_<11;_++)$(-25.35-_*3.8,-25.23-_*3.8,16.6,31.4);for(let _ of[-49.1,-39.7])for(let U=1.4;U<15;U+=2.6)$(_,_+.14,U,U+1.5,"#93680f");$(-50,-38.8,1,1.28,"#93680f");let re=-44.4,F=5.2,Y=-.1,te=-25,he=.95,O=_=>he*(Y-_)/(Y-te),w=(_,U,L,ue,E,fe,ye,Me)=>{let xe=new Rt(1,1,1),De=xe.attributes.position;for(let Ce=0;Ce<De.count;Ce++){let S=De.getZ(Ce)>0?ue:L;De.setXYZ(Ce,De.getX(Ce)>0?U:_,O(S)+(De.getY(Ce)>0?fe:E),S)}let ge=xe.toNonIndexed();ge.computeVertexNormals(),I(ge,ye,Me)},z="#41606a";g(re-F-1.6,re+F+1.6,-3.2,.02,-2.4,0,A,17),w(re-F,re+F,te,Y-.3,-.16,.02,"#4a4d4c",13);for(let _=-1.2;_>te;_-=1.05)w(re-F+.25,re+F-.25,_-.05,_+.05,.02,.045,"#5d605e",5);for(let _ of[-1,1]){w(re+_*F-.28,re+_*F+.28,te,Y-.5,-1,.62,z,13),w(re+_*F-.4,re+_*F+.4,te,Y-.5,.58,.7,z,13),w(re+_*F-.4,re+_*F+.4,te,Y-.5,-1.08,-.96,z,13);for(let U=-2;U>te;U-=2.1)w(re+_*F-.38,re+_*F+.38,U-.03,U+.03,-.96,.58,z,13);for(let U of[1.15,1.65])w(re+_*F-.025,re+_*F+.025,te,Y-.5,U,U+.05,"#a8790f",13);for(let U=-.8;U>te;U-=2.1)w(re+_*F-.03,re+_*F+.03,U-.03,U+.03,.7,1.68,"#a8790f",13)}for(let _ of[-2.6,0,2.6])w(re+_-.15,re+_+.15,te,Y-.5,-.8,-.16,"#2e474f",13);for(let _=0;_<9;_++){let U=re-F+.5+_*(F*2-1)/9;w(U+.03,U+(F*2-1)/9-.03,te-3.1,te-.05,-.1,0,"#000000",16)}{for(let ue of[-1,1]){let E=re+ue*(F+1.5);g(E-1.25,E+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,A,17);for(let fe of[-1.1,1.1])g(E-.32,E+.32,1,10.2,-21.5+fe-.28,-21.5+fe+.28,z,13),g(E-.5,E+.5,.98,1.12,-21.5+fe-.45,-21.5+fe+.45,"#33393c",13);for(let fe=0;fe<4;fe++){let ye=1.3+fe*2.2;y([E,ye,-21.5-1.1],[E,ye+2.1,-21.5+1.1],.07,z,13,8),g(E-.12,E+.12,ye+2.05,ye+2.22,-21.5-1.1,-21.5+1.1,z,13)}y([E-ue*.75,O(-21.5)+.6,-21.5],[E-ue*.75,5.6,-21.5],.11,"#9aa0a1",5,12),y([E-ue*.75,5.4,-21.5],[E-ue*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let fe=new Ke(.13,.15,.26,12);fe.translate(E,10.2+1.03,-21.5),I(fe,"#c23015",15)}for(let fe of[-1.1,1.1]){g(E-.335,E+.335,1.12,2.5,-21.5+fe-.295,-21.5+fe+.295,"#000000",16);for(let ye of[3.2,5.4,7.6])for(let Me of[-.33,.325])g(E+Me,E+Me+.01,ye-.25,ye+.25,-21.5+fe-.2,-21.5+fe+.2,"#35535d",13);g(E-.55,E-.35,10.2-.5,10.2-.1,-21.5+fe-.3,-21.5+fe+.3,"#22272a",13),g(E-.54,E-.36,10.2-.53,10.2-.49,-21.5+fe-.26,-21.5+fe+.26,"#f0dcae",15)}for(let fe=0;fe<22;fe++)g(E+ue*.36,E+ue*.4,1.2+fe*.4,1.24+fe*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}g(re-F-2.1,re+F+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,z,13),g(re-F-2.1,re+F+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,z,13),g(re-F-2.1,re+F+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let ue of[-1.35,1.35])for(let E of[.5,1])g(re-F-2.1,re+F+2.1,10.2+.9+E,10.2+.94+E,-21.5+ue-.02,-21.5+ue+.02,"#a8790f",13);for(let ue=0;ue<=9;ue++)for(let E of[-1.35,1.35])g(re-F-2.1+ue*1.6-.02,re-F-2.1+ue*1.6+.02,10.2+.9,10.2+1.92,-21.5+E-.02,-21.5+E+.02,"#a8790f",13);let L=re+F+.3;g(L,L+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),g(L-.03,L+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let ue of[L,L+1.1,L+2.24])for(let E of[-1.12,1.06])g(ue-.03,ue+.09,10.2+.9,10.2+3.3,-21.5+E,-21.5+E+.07,"#9a9586",13);g(L-.15,L+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let _ of[-9,-20,-31]){let U=re+F+9.5;for(let[ue,E]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])y([U+ue,-3.4,_+E],[U+ue*.8,.4,_+E*.8],.34,"#33302c",5,14);g(U-1.6,U+1.6,.3,1.35,_-1.6,_+1.6,A,17);for(let ue of[-.8,.8]){let E=new Ke(.42,.6,.7,16);E.rotateZ(Math.PI/2),E.translate(U-1.95,.2,_+ue),I(E,"#15161a",9)}g(U-2.45,U-2.3,-1,1.5,_-1.4,_+1.4,"#1b1d20",9);let L=new qn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(ue=>new Pe(...ue)),16);L.translate(U,1.35,_),I(L,"#a8790f",13),y([U+1.3,1.35,_+1.3],[U+1.3,3.1,_+1.3],.05,"#8a8f90",5),g(U+1.2,U+1.4,3.05,3.25,_+1.2,_+1.4,"#2f7d52",15)}for(let[_,U]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let L=re+F+9.9;g(L-.45,L+.45,1.22,1.34,U,_,"#4a4f52",5);for(let ue of[-.45,.45]){for(let fe of[.5,1])g(L+ue-.018,L+ue+.018,1.34+fe,1.37+fe,U,_,"#a8790f",13);let E=Math.ceil((_-U)/1.3);for(let fe=0;fe<=E;fe++){let ye=U+(_-U)*fe/E;g(L+ue-.022,L+ue+.022,1.3,2.37,ye-.022,ye+.022,"#a8790f",13)}g(L+ue-.012,L+ue+.012,1.34,1.46,U,_,"#a8790f",13)}for(let ue=U+.3;ue<_;ue+=.42)g(L-.44,L+.44,1.34,1.352,ue,ue+.05,"#6b7073",5);g(L-.36,L-.24,.98,1.22,U,_,"#3b4246",13),g(L+.24,L+.36,.98,1.22,U,_,"#3b4246",13)}g(re+F+9.4,re+F+10.4,0,1.3,-.6,.3,A,17);let D=(_,U)=>{g(_-.19,_+.19,0,.03,U-.19,U+.19,"#1b1d20",9);let L=new Ke(.035,.14,.62,14);L.translate(_,.34,U),I(L,"#b03d12",13);let ue=new Ke(.078,.103,.14,14);ue.translate(_,.4,U),I(ue,"#b8b2a4",13)};for(let[_,U]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])D(_,U);let G=(_,U)=>{let L=new st;L.setAttribute("position",new Ze(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),L.computeVertexNormals(),L.translate(_,.016,U),I(L,"#9a9484",1)};G(-47.2,15.4),G(-41.6,15.4),$(-49,-39.8,15.9,16.15,"#9a9484"),g(-330,-92,-3.2,0,-.05,70,A,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([_,U],L)=>{let ue=(E,fe,ye,Me,xe=1.1)=>y([_+E,ye,fe],[_+E,Me,fe],xe*.6,U,13,4);for(let E of[-9,9])ue(E,4,0,40),ue(E,26,0,36),y([_+E,36,4],[_+E,36,26],.55,U,13,4),y([_+E,14,4],[_+E,14,26],.6,U,13,4),y([_+E,14,26],[_+E,36,4],.35,U,13,4),y([_+E*.35,58,8],[_+E,40,4],.5,U,13,4),y([_+E*.35,58,8],[_+E,36,26],.45,U,13,4);for(let E of[14,40])y([_-9,E,4],[_+9,E,4],.6,U,13,4);y([_-9,36,26],[_+9,36,26],.55,U,13,4);for(let E of[-2.6,2.6]){y([_+E,38,2],[_+E,39,46],.75,U,13,4);let fe=L===1?.12:1.28,ye=42;y([_+E,38,2],[_+E,38+Math.sin(fe)*ye,2-Math.cos(fe)*ye],.7,U,13,4);for(let Me=1;Me<7;Me++){let xe=Me/7*ye;E>0&&y([_-2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],[_+2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],.3,U,13,4)}y([_+E,58,8],[_+E,38+Math.sin(fe)*ye*.72,2-Math.cos(fe)*ye*.72],.16,U,13,4)}g(_-3.5,_+3.5,39.5,44,32,42,"#a39d8d",13);{let E=new Ke(.5,.5,.8,8);E.translate(_,58.8,8),I(E,"#d03018",15)}});for(let[_,U]of[[-36.7,33],[-59.5,14.5]]){y([_,0,U],[_,15.5,U],.2,"#6f7678",5,10,void 0,.09),g(_-1.3,_+1.3,15.3,15.45,U-.06,U+.06,"#4a4f52",5);for(let L of[-1.1,-.4,.4,1.1])g(_+L-.24,_+L+.24,15,15.3,U-.3,U-.06,"#2b3033",13),g(_+L-.2,_+L+.2,14.97,15.03,U-.28,U-.08,"#f0dcae",15)}{g(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,A,17),g(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),g(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let L of[-1.1,1])for(let ue of[-1.1,1])g(-36.5+L-.03,-36.5+L+.13,.2,2.7,4.2+ue-.03,4.2+ue+.13,"#8f8a7c",13);g(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let _=[];for(let U=0;U<2;U++)for(let L=0;L<3;L++){let ue=6.9+L*12.7,E=[[3,2,3],[3,3,3]][U][L];for(let fe=0;fe<E;fe++)_.push([-68.5-U*2.62+l()*.04,fe*2.602,ue+l()*.05,Math.PI/2])}for(let U=0;U<2;U++)for(let L=0;L<2+U;L++)_.push([-71.2-U*.02,L*2.602,0+U*0,Math.PI/2]);o.add(s(_.filter(U=>U[2]>1)))}let ce=_=>{let[U,L,ue]=Wi,E=Math.hypot(L[0]-U[0],L[1]-U[1]),fe=Math.hypot(ue[0]-L[0],ue[1]-L[1]),ye=_*(E+fe);return ye<E?[U[0]+(L[0]-U[0])*ye/E,U[1]+(L[1]-U[1])*ye/E,Math.atan2(L[0]-U[0],L[1]-U[1])]:[L[0]+(ue[0]-L[0])*(ye-E)/fe,L[1]+(ue[1]-L[1])*(ye-E)/fe,Math.atan2(ue[0]-L[0],ue[1]-L[1])]},q=43+43.6;for(let _=0;_<22;_++){let[U,L,ue]=ce((_+.5)/22),E=q/22+.5,fe=(ye,Me,xe,De,ge,Ce)=>{let S=new Rt(Me-ye,De-xe,E);S.translate((ye+Me)/2,(xe+De)/2,0),S.rotateY(ue),S.translate(U,l()*.012,L),I(S,ge,Ce)};fe(-1.5,1.5,-3,.92,"#7d7362",1),fe(.95,1.55,.92,1.75,"#8b806d",2),fe(.88,1.62,1.75,1.9,"#968a74",1)}{let _=[0,1].map(L=>{let ue=new Wn(1,1),E=ue.attributes.position;for(let fe=0;fe<E.count;fe++){let ye=E.getX(fe),Me=E.getY(fe),xe=E.getZ(fe),De=Math.max(Math.abs(ye),Math.abs(Me),Math.abs(xe)),ge=.55,Ce=.86+.24*Math.abs(Math.sin(Math.round(ye*50)*.37+Math.round(Me*50)*.71+Math.round(xe*50)*.53+L*2));E.setXYZ(fe,ye*(1-ge+ge/De)*Ce,Me*(1-ge+ge/De)*Ce,xe*(1-ge+ge/De)*Ce)}return ue.computeVertexNormals(),ue}),U=[[],[]];for(let L=0;L<300;L++){let ue=a(),[E,fe,ye]=ce(ue),Me=a()<.5?1:-1,xe=a(),De=Me*(1.9+xe*3.1),ge=.85+a()*.8,Ce=.55-xe*2.1+l()*.18;U[L%2].push([E+Math.cos(ye)*De,Ce,fe-Math.sin(ye)*De,ge])}for(let L=0;L<46;L++){let ue=L/46*6.283*1,E=4.3+a()*2.2;U[L%2].push([Wi[2][0]+Math.cos(ue)*E,.35-(E-4.3)*.75,Wi[2][1]+Math.sin(ue)*E,.8+a()*.6])}_.forEach((L,ue)=>{let E=L;E.deleteAttribute("uv");let fe=E.attributes.position.count,ye=new Float32Array(fe*4);u.set("#9a8f7c");for(let De=0;De<fe;De++)ye.set([u.r,u.g,u.b,0],De*4);E.setAttribute("peint",new Ze(ye,4));let Me=new on(E,m,U[ue].length),xe=new je;U[ue].forEach(([De,ge,Ce,S],M)=>{xe.compose(new oe(De,ge,Ce),new bt().setFromEuler(new In(a()*6,a()*6,a()*6)),new oe(S*(1+.3*l()),S*(.75+.25*a()),S*(1+.3*l()))),Me.setMatrixAt(M,xe)}),Me.computeBoundingSphere(),o.add(Me)})}{let[_,U]=Wi[2];{let L=new Ke(3.4,3.9,4.3,24);L.translate(_,-.95,U),I(L,A,17)}for(let L of[-.55,.55])for(let ue of[-.55,.55])y([_+L*1.35,1.2,U+ue*1.35],[_+L*.6,8.2,U+ue*.6],.055,"#2c6b4a",13,8);for(let L=0;L<6;L++){let ue=1.3+L*1.16,E=.72-L*.066,fe=E-.066;for(let[ye,Me,xe,De]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])y([_+ye*E,ue,U+Me*E],[_+xe*fe,ue+1.16,U+De*fe],.028,"#2c6b4a",13,5),y([_+ye*E,ue,U+Me*E],[_+xe*E,ue,U+De*E],.028,"#2c6b4a",13,5)}g(_-.9,_+.9,8.15,8.25,U-.9,U+.9,"#2b3134",13);for(let L of[.5,1])for(let ue of[-.88,.88])g(_-.9,_+.9,8.25+L,8.29+L,U+ue-.02,U+ue+.02,"#2c6b4a",13),g(_+ue-.02,_+ue+.02,8.25+L,8.29+L,U-.9,U+.9,"#2c6b4a",13);{let L=new Ke(.24,.24,.55,14);L.translate(_,8.75,U),I(L,"#3fd084",15)}{let L=new Ke(.05,.32,.22,14);L.translate(_,9.15,U),I(L,"#2b3134",13)}}{let _=C(),U=new on(_,x,Z.length),L=new je;Z.forEach(([ue,E,fe,ye,Me],xe)=>{L.compose(new oe(ue,E,fe),new bt().setFromAxisAngle(new oe(1,0,0),a()*6),new oe(Me,ye,ye)),U.setMatrixAt(xe,L)}),U.computeBoundingSphere(),U.castShadow=U.receiveShadow=!0,o.add(U)}let ie=[0,1].map(_=>{let U=new Ve(dt(b.filter(L=>{let ue=L.attributes.peint.array[3];return(ue<4.5||ue>16.5)==!!_})),_?m:x);return U.castShadow=U.receiveShadow=!0,o.add(U),U});try{await document.fonts.load("700 40px Oswald")}catch{}{let _=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],U=document.createElement("canvas");U.width=2048,U.height=1536;let L=U.getContext("2d");L.textBaseline="middle";let ue=(ge,Ce,S,M,ne,_e)=>{L.save(),L.translate(Ce,S),L.scale(M/50,M/50),L.fillStyle=L.strokeStyle=ne,L.lineWidth=9,L.lineCap=L.lineJoin="round";let pe=we=>{L.beginPath(),we.forEach((ve,be)=>be?L.lineTo(...ve):L.moveTo(...ve))},Re=(we,ve,be,Ne=0,Oe=7)=>{L.beginPath(),L.arc(we,ve,be,Ne,Oe)};if(ge==="rame")for(let we of[-1,1])pe([[we*40,-44],[-we*22,24]]),L.stroke(),L.save(),L.translate(-we*30,34),L.rotate(we*.74),L.beginPath(),L.ellipse(0,0,11,21,0,0,7),L.fill(),L.restore();else if(ge==="soleil"){Re(0,0,23),L.fill();for(let we=0;we<10;we++){let ve=we*.6283;pe([[Math.cos(ve)*33,Math.sin(ve)*33],[Math.cos(ve)*46,Math.sin(ve)*46]]),L.stroke()}}else if(ge==="goutte")for(let[we,ve,be]of[[-14,4,1],[26,-18,.55]])L.beginPath(),L.moveTo(we,ve-44*be),L.bezierCurveTo(we+10*be,ve-14*be,we+28*be,ve,we+28*be,ve+14*be),L.arc(we,ve+14*be,28*be,0,Math.PI),L.bezierCurveTo(we-28*be,ve,we-10*be,ve-14*be,we,ve-44*be),L.fill();else ge==="lune"?(L.beginPath(),L.arc(-6,4,40,.5,5.2),L.quadraticCurveTo(-22,8,29,23),L.fill(),L.font="700 34px Oswald",L.textAlign="center",L.fillText("z",20,-4),L.font="700 24px Oswald",L.fillText("z",40,-28)):ge==="coeur"?(L.beginPath(),L.moveTo(0,42),L.bezierCurveTo(-70,-4,-34,-58,0,-22),L.bezierCurveTo(34,-58,70,-4,0,42),L.fill()):ge==="horloge"?(Re(0,0,40),L.stroke(),pe([[0,-24],[0,0],[18,12]]),L.stroke()):ge==="carton"?(L.lineWidth=8,pe([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),L.stroke(),pe([[0,0],[0,42]]),L.stroke()):(pe([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),L.stroke(),pe([[22,18],[40,34],[22,48]]),L.stroke());L.restore()},E=(ge,Ce,S,M,ne,_e,pe="left")=>{L.fillStyle=_e,L.letterSpacing=M>60?"5px":"2px",L.font=`700 ${M}px Oswald`;let Re=L.measureText(ge).width;Re>ne&&(L.font=`700 ${Math.floor(M*ne/Re)}px Oswald`),L.textAlign=pe,L.fillText(ge,Ce,S)};_.forEach(([ge,Ce,S,M,ne],_e)=>{let pe=_e%2*1024,Re=(_e>>1)*256;ue(ne,pe+118,Re+122,84,M),E(ge,pe+236,Re+98,148,760,S),L.fillStyle=M,L.fillRect(pe+238,Re+181,70,8),E(Ce,pe+326,Re+187,46,670,S);let we=_e%4*512,ve=1024+(_e>>2)*256;ue(ne,we+256,ve+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][_e]),E(ge,we+256,ve+184,96,470,"#1d2f3d","center")}),L.globalCompositeOperation="destination-out";for(let ge=0;ge<1500;ge++)L.globalAlpha=a()*.42,L.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);L.globalAlpha=.22;for(let ge=0;ge<2048;ge+=69)L.fillRect(ge,0,5,1024);let fe=new Qt(U);fe.colorSpace=yt,fe.anisotropy=4;let ye=[],Me=(ge,Ce,S,M,ne,_e,pe,Re)=>{let we=new xt(ne,_e),ve=we.attributes.uv,[be,Ne,Oe,ae]=Re?[ge%4*.25,1-(1024+(ge>>2)*256+256)/1536,.25,1/6]:[ge%2*.5,1-((ge>>1)*256+256)/1536,.5,1/6];for(let Te=0;Te<4;Te++)ve.setXY(Te,be+ve.getX(Te)*Oe,Ne+ve.getY(Te)*ae);we.rotateY(pe),we.translate(Ce,S,M),ye.push(we)};for(let[ge,Ce,S]of k)Me(S,ge+1.286,2.62,Ce+6.8,9.2,2.3,Math.PI/2),Me(S,ge,2.55,Ce-.045,2.3,1.15,Math.PI,1);let xe=new Ot({map:fe,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});xe.onBeforeCompile=ge=>i(ge,e);let De=new Ve(dt(ye),xe);De.receiveShadow=!0,De.renderOrder=3,o.add(De),K=ge=>{let Ce=ye.length;Me(ge,1.286,2.62,6.8,9.2,2.3,Math.PI/2),Me(ge,-1.286,2.62,6.8,9.2,2.3,-Math.PI/2),Me(ge,0,2.55,-.045,2.3,1.15,Math.PI,1);let S=new Ve(dt(ye.splice(Ce)),xe);return S.renderOrder=3,S}}let ee=(_,U,L,ue,E,fe,ye)=>{let Me=document.createElement("canvas");Me.width=1024,Me.height=Math.round(1024*U/_);let xe=Me.getContext("2d");xe.scale(1.6,1.6),ye(xe,640,Me.height/1.6);let De=new Qt(Me);De.colorSpace=yt,De.anisotropy=4;let ge=new Ot({map:De,color:"#c4c4c4",alphaTest:.5});ge.onBeforeCompile=S=>i(S,e);let Ce=new Ve(new xt(_,U),ge);Ce.position.set(L,ue,E),Ce.rotation.y=fe,Ce.receiveShadow=!0,o.add(Ce)},Q=(_,U,L,ue,E,fe,ye="center")=>{_.fillStyle=fe,_.font=`700 ${E}px Oswald`,_.letterSpacing="3px",_.textAlign=ye,_.textBaseline="middle",_.fillText(U,L,ue)};ee(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(_,U,L)=>{_.fillStyle="#2b6285",_.fillRect(0,0,U,L),_.strokeStyle="#d8d2c0",_.lineWidth=7,_.strokeRect(12,12,U-24,L-24),Q(_,"TERMINAL RO-RO",U/2,L*.37,78,"#e6dfcc"),Q(_,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",U/2,L*.72,33,"#e6dfcc")}),ee(3,.9,re,10.43,-20.1,0,(_,U,L)=>{_.fillStyle="#b7a13a",_.fillRect(0,0,U,L),_.strokeStyle="#1b1d1f",_.lineWidth=12,_.strokeRect(10,10,U-20,L-20),Q(_,"RAMPE 2",U/2,L*.54,128,"#1b1d1f")}),ee(.62,.62,-20.84,1.28,9.4,Math.PI/2,(_,U,L)=>{_.fillStyle="#d8d2c0",_.beginPath(),_.arc(U/2,L/2,U*.49,0,7),_.fill(),_.fillStyle="#8a1c10",_.beginPath(),_.arc(U/2,L/2,U*.46,0,7),_.fill(),_.fillStyle="#d8d2c0",_.fillRect(U*.18,L*.42,U*.64,L*.16)});let le=new Ht({color:new Xe(.25,1,.55),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1,fog:!1});le.onBeforeCompile=_=>{_.uniforms.lu=zd,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let de=new Ve(new xt(6,6),le);return de.position.set(Wi[2][0],8.75,Wi[2][1]),de.renderOrder=17,o.add(de),o.userData.allege=()=>ie.forEach(_=>as(_)),o.userData.outils={L:b,met:I,bo:g,tige:y,M:x,MP:m,tracteur:X,ROUES:Z,formeRoue:C,profil:W,remorque:J,marque:K,fab:d,RA:re},o.userData.vit=(_,U)=>{de.quaternion.copy(U.quaternion);let L=_%4/4;zd.value=.22+1.1*Math.exp(-Math.pow((L-.5)*9,2))},o}var Ei=new URLSearchParams(location.search),Ri=i=>document.getElementById(i),hs=Ri("vue"),Pt=new Ec({canvas:hs,antialias:!0,powerPreference:"high-performance"});Pt.toneMapping=Js;Pt.toneMappingExposure=1.42;var $t=new mi,En=new gn(62,1,.05,900),pr=new oe(-.4,.15,-.9).normalize(),pn=new $s("#ffb878",4.4);pn.position.copy(pr).multiplyScalar(50);$t.add(pn,pn.target);$t.environmentIntensity=.8;$t.fog=new Cs("#caa081",.0052);$t.fog.color.setRGB(.66,.55,.435);var Iv=new kt,us=(i,e,t)=>new Promise((n,r)=>Iv.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?yt:Ut,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Pt.capabilities.getMaxAnisotropy()),n(s)},0,r)),Wd={value:new oe(.5,.5,.5)},Ft=null,Un=null;async function Lv(){Ft=await fd(Pt,pr,"quai/nuages.webp?v=1"),$t.add(Ft.voute);let i=performance.now(),e=0;for(;!Ft.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Xd(),Un=await pd("quai/vagues.webp?v=1",pr,Ft,Eu[Ei.get("mer")]?Ei.get("mer"):"clapot"),$t.add(Un.mer),await Dv()}var _n=null,qd={value:0};async function Dv(){let i=[0,1,2,3,4,5].map(()=>new oe),e=new Uint16Array(2560*4),t=16;for(let m=0;m<t;m++){let b=(m+.5)/t,I=b*b*Math.PI/2,g=Math.cos(I)*b*Math.PI/t*2*Math.PI/160;Pt.readRenderTargetPixels(Ft.cible,0,Math.floor(b*896),2560,1,e);for(let N=0;N<2560;N+=16){let P=(N/2560-.5)*2*Math.PI,p=[Math.sin(P)*Math.cos(I),0,Math.sin(I),0,-Math.cos(P)*Math.cos(I),0],y=[0,1,2].map(R=>Oi.fromHalfFloat(e[N*4+R])*g);p[1]=-p[0],p[5]=-p[4];for(let R=0;R<6;R++)p[R]>0&&(i[R].x+=y[0]*p[R],i[R].y+=y[1]*p[R],i[R].z+=y[2]*p[R])}}let n=new oe(.17,.135,.105);for(let m of[0,1,4,5])i[m].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let m of i)m.multiplyScalar(1.02);_n=await _d(Pt,pr,{coque:Ei.get("coque"),cube:i}),Pt.shadowMap.enabled=!0,Pt.shadowMap.type=rr,Pt.shadowMap.autoUpdate=!1,Pt.shadowMap.needsUpdate=!0;let r=new oe(24,3,0);pn.target.position.copy(r),pn.position.copy(r).addScaledVector(pr,140),pn.updateMatrixWorld(),pn.target.updateMatrixWorld();let s=new je().lookAt(pn.position,r,new oe(0,1,0)).setPosition(pn.position).invert(),o=new oe(1e9,1e9,1e9),c=o.clone().negate(),a=new oe;for(let m of[[-13,75,-1.5,22,-18,1],[dr?-64:-24,46,0,5,0,35]])for(let b=0;b<8;b++)a.set(m[b&1],m[2+(b>>1&1)],m[4+(b>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=pn.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),pn.shadow.mapSize.set(2048,1024),pn.shadow.bias=-6e-4,pn.shadow.normalBias=.05,pn.shadow.radius=2.2,pn.castShadow=!0,$t.traverse(m=>{m.isMesh&&m.material.isMeshStandardMaterial&&(m.receiveShadow=!0)});let u=new mi,f=new rn({side:Zt,depthWrite:!1,vertexShader:Ft.dome.vertexShader,fragmentShader:Ft.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Ft.carte},b:{value:Ft.carte},f:{value:1},s:{value:pr}}}),h=new Ve(Ft.voute.geometry,f);u.add(h);let d=new Ve(new xt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Ht({color:new Xe().setRGB(.17,.135,.105)}));u.add(d);let v=Pt.toneMapping;Pt.toneMapping=0;let T=new lr(Pt),x=T.fromScene(u,0,.1,900,{size:128}).texture;_n.vitres.material.envMap=x,_n.vitres.material.envMapIntensity=1.25,$t.add(_n.G),qd.value=1,Un&&(Un.m.uniforms.bat.value=1),Pt.toneMapping=v,T.dispose();{let m=await us("grain_b",0,nn),b=Ei.get("fond")||"g";b>"f"?Ai.add(await Rd({mat:Vi,cube:i,brume:Ti,grain:m})):Ai.add(await yd(b==="b"?"b":"a",{leger:Si,cube:i,pieces:_n.pieces.material,brume:Ti,grain:m,sansCloture:b>"b",sansRoute:b>"c",sansPins:b>"d",sansVille:b>"e"})),b>"e"&&Ai.add(await Ed({mat:Vi,cube:i,brume:Ti,grain:m})),b>"d"&&Ai.add(await Ad({mat:Vi,leger:Si,cube:i,brume:Ti,grain:m,temps:qi})),b>"c"&&Ai.add(await wd({leger:Si,cube:i,brume:Ti,usure:_n.cq,grain:m})),b>"b"&&Ai.add(await Md({leger:Si,cube:i,usure:_n.cq,grain:m})),$t.add(Ai),Ai.add(await Cd({mat:Vi,cube:i,brume:Ti,grain:m})),dr&&(oi=await Gd({mat:Vi,cube:i,brume:Ti,grain:m,temps:qi,pile:_n.pile}),$t.add(oi),Ei.has("sans")||(ai=await Od({mat:Vi,cube:i,temps:qi,pile:_n.pile,outils:oi.userData.outils}),$t.add(ai),Fd()),Ei.has("roro")&&$t.add(await Ld(Ei.get("roro"),{mat:Vi,cube:i,outils:oi.userData.outils})),Un&&(Un.m.uniforms.gau.value=1,Un.m.uniforms.dig.value.forEach((I,g)=>I.set(...Wi[g])))),Pt.shadowMap.needsUpdate=!0}}function Xd(){let i=new mi,e=new rn({side:Zt,depthWrite:!1,vertexShader:Ft.dome.vertexShader,fragmentShader:Ft.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:pr}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Ft.carte;let t=new Ve(Ft.voute.geometry,e);i.add(t);let n=Pt.toneMapping;Pt.toneMapping=0;let r=new lr(Pt),s=r.fromScene(i,0,.1,900,{size:512});Pt.toneMapping=n,$t.environment=s.texture,r.dispose();let o=new oe,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Pt.readRenderTargetPixels(Ft.cible,0,Math.floor(u*896),2560,1,c);for(let d=0;d<2560;d+=16)o.x+=Oi.fromHalfFloat(c[d*4])*h,o.y+=Oi.fromHalfFloat(c[d*4+1])*h,o.z+=Oi.fromHalfFloat(c[d*4+2])*h}Wd.value.copy(o).multiplyScalar($t.environmentIntensity),window.__irr=o}var Nv={get value(){return Ft?Ft.dome.uniforms.a.value:null}},Uv={get value(){return Ft?Ft.dome.uniforms.b.value:null}},Fv={get value(){return Ft?Ft.dome.uniforms.f.value:0}},Ti=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:Nv,cb:Uv,cf:Fv}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},dr=!Ei.has("sans"),oi=null,ai=null,Fu=(Ei.get("fond")||"g")>"c"?33.76:1500;async function Bv(){let[i,e,t,n,r]=await Promise.all([us("sol",1,Yt),us("relief",0,Yt),us("masque",0,Yt),us("grain_b",0,nn),us("grain_c",0,nn)]),s=dr?new xt(1592,Fu):new xt(3e3,Fu);s.rotateX(-Math.PI/2),s.translate(dr?704:0,0,Fu/2);let o=s.attributes.uv,c=s.attributes.position;for(let x=0;x<c.count;x++)o.setXY(x,(c.getX(x)+20)/40,1-c.getZ(x)/33);let a=new At({map:i,roughness:.9,metalness:0});a.onBeforeCompile=x=>{Object.assign(x.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:qi,uIrr:Wd,uBat:qd}),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Ti(x)};{let x=new Ve(s,a);x.renderOrder=7,$t.add(x)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let x=0;x<=1;x++)for(let[m,b]of h)l.push(x?1500:dr?-92:-1500,b,m),f.push(((x?1500:dr?-92:-1500)+20)/40,1-Math.min(1.1,.02-b*.5)/33);let d=h.length;for(let x=0;x<d-1;x++)u.push(x,x+1,d+x,d+x,x+1,d+x+1);let v=new st;v.setAttribute("position",new Ze(new Float32Array(l),3)),v.setAttribute("uv",new Ze(new Float32Array(f),2)),v.setIndex(u),v.computeVertexNormals();let T=new At({map:i,roughness:.85,side:2});T.onBeforeCompile=x=>Ti(x),$t.add(new Ve(v,T))}var qi={value:0},Tt={x:0,z:28,a:-.1,b:-.13,vx:0,vz:0},fs={},kd=0,Wc=Ri("manche"),Yd=Ri("bout");function Ov(i,e){fs[i.pointerId]=e}hs.addEventListener("pointerdown",i=>{hs.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(fs).some(t=>t.g);Ov(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(Wc.style.left=i.clientX-58+"px",Wc.style.top=i.clientY-58+"px",Wc.classList.add("on")),Ri("mot").classList.remove("on")});hs.addEventListener("pointermove",i=>{let e=fs[i.pointerId];if(e&&(e.g||(Tt.a-=(i.clientX-e.x)*.0052,Tt.b=Math.max(-1.35,Math.min(.55,Tt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));Yd.style.transform=`translate(${t*s}px,${n*s}px)`}});var Zd=i=>{let e=fs[i.pointerId];e&&e.g&&(Wc.classList.remove("on"),Yd.style.transform=""),delete fs[i.pointerId]};hs.addEventListener("pointerup",Zd);hs.addEventListener("pointercancel",Zd);var Tn=Math.min(2,devicePixelRatio||1);function Mo(){Pt.setPixelRatio(Tn),Pt.setSize(innerWidth,innerHeight,!1),En.aspect=innerWidth/innerHeight,En.fov=innerHeight>innerWidth?66:52,En.updateProjectionMatrix()}addEventListener("resize",Mo);Mo();var Ai=new gt;function zv(){let i=En.fov*Math.PI/360,e=Math.atan(Math.tan(i)*En.aspect),t=Math.abs(Tt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(Tt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;Ai.visible=o,_n&&(_n.G.visible=c||Tt.z<4),Un&&(Un.mer.visible=c)}function Gu(i){let e=0,t=0;for(let u of Object.values(fs))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,d=Math.hypot(f,h);if(d>6){let v=Math.min(1,(d-6)/40)/d;e=f*v,t=h*v}}let n=Math.cos(Tt.a),r=Math.sin(Tt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s,a=1-Math.exp(-i*9);if(Tt.vx+=(o-Tt.vx)*a,Tt.vz+=(c-Tt.vz)*a,Tt.x=Math.max(dr?-19.9:-19.5,Math.min(19.5,Tt.x+Tt.vx*i)),Tt.z=Math.max(.45,Math.min(32.5,Tt.z+Tt.vz*i)),_n)for(let u of _n.BO){let f=Tt.x-u,h=Tt.z-.78,d=Math.hypot(f,h)||.001;d<.72&&(Tt.x=u+f/d*.72,Tt.z=Math.max(.45,.78+h/d*.72))}let l=Math.hypot(Tt.vx,Tt.vz);kd+=l*i*4.3,En.position.set(Tt.x,1.66+Math.sin(kd*2)*.012*Math.min(1,l),Tt.z),En.rotation.set(Tt.b,Tt.a,0,"YXZ"),window.__pret&&zv()}var Vd=0,vo=0,_o=0,qc=0,yo=0,Yc=!1,Xc=5,xo=0,Ou=3,Hd=Tn,Bu=Math.min(1.15,Tn);function $d(i){if(Ou>0){Ou--;return}xo>0&&xo--,i<53?(yo=0,++qc>1&&(qc=0,xo>0?(Xc=Math.min(600,Xc*4),xo=0,Tn=Math.max(Bu,Tn-.1),Mo()):Yc?Tn>Bu&&(Tn=Math.max(Bu,Tn-.2),Mo()):Yc=!0)):(qc=0,i>=57&&Tn<Hd-.01?++yo>=Xc&&(yo=0,xo=5,Tn=Math.min(Hd,Tn+.1),Mo()):yo=0)}document.addEventListener("visibilitychange",()=>{Ou=2,qc=yo=vo=_o=0});function ku(i){let e=(i-Vd)/1e3||0,t=Math.min(.05,e);if(Vd=i,qi.value+=t,Gu(t),oi&&oi.userData.vit(qi.value,En),ai&&ai.userData.vit(qi.value),Un&&(Un.m.uniforms.t.value=qi.value),Ft&&(Ft.avance(t),(!Yc||vo&1)&&Ft.carreau()),Pt.render($t,En),e<1&&(vo++,_o+=e),_o>1){let n=vo/_o;Ri("ips").textContent=Math.round(n)+" images/s \xB7 "+Tn.toFixed(1),$d(n),vo=_o=0}zu||requestAnimationFrame(ku)}var zu=0;Promise.all([Bv(),Lv()]).then(()=>{Gu(0),Pt.render($t,En),oi&&(oi.userData.allege(),ai&&ai.userData.allege(),as(_n.pieces)),Ri("mot").classList.add("on"),setTimeout(()=>Ri("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(ku)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();Ri("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",Ri("mot").classList.add("on")});var Gv=Id(Tt);window.__q={son:Gv,man:()=>ai.userData.man,instant(i){ai&&(ai.userData.fige=i,ai.userData.vit(2.5))},bat:()=>_n,regle(i){return $d(i),[+Tn.toFixed(2),Yc,Xc]},mer:()=>Un,J:Tt,cam:En,ciel:()=>Ft,sc:$t,so:pn,gl:Pt,ambiance:Xd,voir(i,e,t,n){zu=1,Object.assign(Tt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),Gu(0),oi&&oi.userData.vit(2.5,En),Pt.render($t,En)},info:Pt.info,reprend(){zu=0,requestAnimationFrame(ku)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
