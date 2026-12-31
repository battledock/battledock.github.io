var gm=0,Rd=1,bm=2;var Or=1,xm=2,ja=3,os=0,Gn=1,Ft=2,Br=0,Ka=1,_c=2,Cd=3,Pd=4,vm=5;var zr=100,_m=101,ym=102,Mm=103,Sm=104,wm=200,Tm=201,Am=202,Em=203,Id=204,Ld=205,Rm=206,Cm=207,Pm=208,Im=209,Lm=210,Dm=211,Nm=212,Fm=213,Um=214,Vl=0,Hl=1,Wl=2,ya=3,ql=4,Xl=5,jl=6,Kl=7,Dd=0,Om=1,Bm=2,Li=0,Nd=1,Fd=2,Ud=3,Od=4,Bd=5,zd=6,kd=7,md="attached",zm="detached",Gd=300,Os=301,ir=302,kr=303,yc=304,ei=1e3,Ri=1001,Ma=1002,Kt=1003,Ya=1004;var Mc=1005;var Tn=1006,mu=1007;var cs=1008;var ui=1009,Vd=1010,Hd=1011,Ja=1012,gu=1013,Mi=1014,ii=1015,Kn=1016,bu=1017,xu=1018,Gr=1020,Wd=35902,qd=35899,Xd=1021,jd=1022,Di=1023,Ii=1026,ls=1027,vu=1028,_u=1029,sr=1030,yu=1031;var Mu=1033,Sc=33776,wc=33777,Tc=33778,Ac=33779,Su=35840,wu=35841,Tu=35842,Au=35843,Eu=36196,Ru=37492,Cu=37496,Pu=37488,Iu=37489,Ec=37490,Lu=37491,Du=37808,Nu=37809,Fu=37810,Uu=37811,Ou=37812,Bu=37813,zu=37814,ku=37815,Gu=37816,Vu=37817,Hu=37818,Wu=37819,qu=37820,Xu=37821,ju=36492,Ku=36494,Yu=36495,Ju=36283,$u=36284,Rc=36285,Zu=36286,km=2200,Gm=2201,Vm=2202,wr=2300,Tr=2301,kl=2302,gd=2303,Mr=2400,Sr=2401,Vo=2402,Qu=2500,Hm=2501,Kd=0,Cc=1,$a=2,Wm=3200;var eh=0,qm=1,Ni="",Jt="srgb",Bn="srgb-linear",Ho="linear",zt="srgb";var Gl=7680;var Xm=519,jm=512,Km=513,Ym=514,Yd=515,Jm=516,$m=517,Jd=518,$d=519,Zd=35044;var Qd="300 es",Ci=2e3,Sa=2001;function hb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var db={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(db.Float16Array=Float16Array);function fb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function wa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zm(){let i=wa("canvas");return i.style.display="block",i}var vp={},Ta=null;function Wo(...i){let e="THREE."+i.shift();Ta?Ta("log",e,...i):console.log(e,...i)}function Qm(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=Qm(i);let e="THREE."+i.shift();if(Ta)Ta("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ye(...i){i=Qm(i);let e="THREE."+i.shift();if(Ta)Ta("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Pi(...i){let e=i.join(" ");e in vp||(vp[e]=!0,Ge(...i))}function eg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var tg={[Vl]:Vl,[Wl]:jl,[ql]:ql,[ya]:Xl,[Hl]:Hl,[jl]:Wl,[Kl]:Kl,[Xl]:ya},Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,Bo=Math.PI/180,Ar=180/Math.PI;function Ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]).toLowerCase()}function ut(i,e,t){return Math.max(e,Math.min(t,i))}function ef(i,e){return(i%e+e)%e}function pb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function mb(i,e,t){return i!==e?(t-i)/(e-i):0}function zo(i,e,t){return(1-t)*i+t*e}function gb(i,e,t,n){return zo(i,e,1-Math.exp(-t*n))}function bb(i,e=1){return e-Math.abs(ef(i,e*2)-e)}function xb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function _b(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yb(i,e){return i+Math.random()*(e-i)}function Mb(i){return i*(.5-Math.random())}function Sb(i){i!==void 0&&(_p=i);let e=_p+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wb(i){return i*Bo}function Tb(i){return i*Ar}function Ab(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Eb(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Pc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Rb(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*u,o*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function nf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var nh={DEG2RAD:Bo,RAD2DEG:Ar,generateUUID:Ji,clamp:ut,euclideanModulo:ef,mapLinear:pb,inverseLerp:mb,lerp:zo,damp:gb,pingpong:bb,smoothstep:xb,smootherstep:vb,randInt:_b,randFloat:yb,randFloatSpread:Mb,seededRandom:Sb,degToRad:wb,radToDeg:Tb,isPowerOfTwo:Ab,ceilPowerOfTwo:Eb,floorPowerOfTwo:Pc,setQuaternionFromProperEuler:Rb,normalize:nf,denormalize:tf},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(h!==b||c!==d||l!==f||u!==p){let m=c*d+l*f+u*p+h*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);g=Math.sin(g*x)/_,o=Math.sin(o*x)/_,c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+b*o}else{c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+b*o;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new L,yp=new Nt,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],b=s[0],m=s[3],g=s[6],x=s[1],_=s[4],y=s[7],T=s[2],S=s[5],v=s[8];return r[0]=a*b+o*x+c*T,r[3]=a*m+o*_+c*S,r[6]=a*g+o*y+c*v,r[1]=l*b+u*x+h*T,r[4]=l*m+u*_+h*S,r[7]=l*g+u*y+h*v,r[2]=d*b+f*x+p*T,r[5]=d*m+f*_+p*S,r[8]=d*g+f*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return Pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return Pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new nt,Mp=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cb(){let i={enabled:!0,workingColorSpace:Bn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===zt&&(s.r=Rs(s.r),s.g=Rs(s.g),s.b=Rs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===zt&&(s.r=va(s.r),s.g=va(s.g),s.b=va(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Bn]:{primaries:e,whitePoint:n,transfer:Ho,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:n,transfer:zt,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),i}var dt=Cb();function Rs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ta,Yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ta===void 0&&(ta=wa("canvas")),ta.width=e.width,ta.height=e.height;let s=ta.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=ta}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Rs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Rs(t[n]/255)*255):t[n]=Rs(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Pb=0,Aa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Gh(s[a].image)):r.push(Gh(s[a]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Ib=0,Vh=new L,An=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=Tn,a=cs,o=Di,c=ui,l=i.DEFAULT_ANISOTROPY,u=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ib++}),this.uuid=Ji(),this.name="",this.source=new Aa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case Ri:e.x=e.x<0?0:1;break;case Ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case Ri:e.y=e.y<0?0:1;break;case Ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Gd;An.DEFAULT_ANISOTROPY=1;var bt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ut(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],b=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,y=(f+1)/2,T=(g+1)/2,S=(u+d)/4,v=(h+b)/4,w=(p+m)/4;return _>y&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=v/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=w/r),this.set(n,s,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(h-b)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ut(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new An({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Aa(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qo=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends An{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,b,m)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/na.setFromMatrixColumn(e,0).length(),r=1/na.setFromMatrixColumn(e,1).length(),a=1/na.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Lb,e,Db)}lookAt(e,t,n){let s=this.elements;return bi.subVectors(e,t),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),js.crossVectors(n,bi),js.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),js.crossVectors(n,bi)),js.normalize(),rl.crossVectors(bi,js),s[0]=js.x,s[4]=rl.x,s[8]=bi.x,s[1]=js.y,s[5]=rl.y,s[9]=bi.y,s[2]=js.z,s[6]=rl.z,s[10]=bi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],b=n[6],m=n[10],g=n[14],x=n[3],_=n[7],y=n[11],T=n[15],S=s[0],v=s[4],w=s[8],C=s[12],R=s[1],N=s[5],G=s[9],D=s[13],V=s[2],Y=s[6],O=s[10],P=s[14],B=s[3],X=s[7],W=s[11],J=s[15];return r[0]=a*S+o*R+c*V+l*B,r[4]=a*v+o*N+c*Y+l*X,r[8]=a*w+o*G+c*O+l*W,r[12]=a*C+o*D+c*P+l*J,r[1]=u*S+h*R+d*V+f*B,r[5]=u*v+h*N+d*Y+f*X,r[9]=u*w+h*G+d*O+f*W,r[13]=u*C+h*D+d*P+f*J,r[2]=p*S+b*R+m*V+g*B,r[6]=p*v+b*N+m*Y+g*X,r[10]=p*w+b*G+m*O+g*W,r[14]=p*C+b*D+m*P+g*J,r[3]=x*S+_*R+y*V+T*B,r[7]=x*v+_*N+y*Y+T*X,r[11]=x*w+_*G+y*O+T*W,r[15]=x*C+_*D+y*P+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],x=c*f-l*d,_=o*f-l*h,y=o*d-c*h,T=a*f-l*u,S=a*d-c*u,v=a*h-o*u;return t*(b*x-m*_+g*y)-n*(p*x-m*T+g*S)+s*(p*_-b*T+g*v)-r*(p*y-b*S+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],x=t*o-n*a,_=t*c-s*a,y=t*l-r*a,T=n*c-s*o,S=n*l-r*o,v=s*l-r*c,w=u*b-h*p,C=u*m-d*p,R=u*g-f*p,N=h*m-d*b,G=h*g-f*b,D=d*g-f*m,V=x*D-_*G+y*N+T*R-S*C+v*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/V;return e[0]=(o*D-c*G+l*N)*Y,e[1]=(s*G-n*D-r*N)*Y,e[2]=(b*v-m*S+g*T)*Y,e[3]=(d*S-h*v-f*T)*Y,e[4]=(c*R-a*D-l*C)*Y,e[5]=(t*D-s*R+r*C)*Y,e[6]=(m*y-p*v-g*_)*Y,e[7]=(u*v-d*y+f*_)*Y,e[8]=(a*G-o*R+l*w)*Y,e[9]=(n*R-t*G-r*w)*Y,e[10]=(p*S-b*y+g*x)*Y,e[11]=(h*y-u*S-f*x)*Y,e[12]=(o*C-a*N-c*w)*Y,e[13]=(t*N-n*C+s*w)*Y,e[14]=(b*_-p*T-m*x)*Y,e[15]=(u*T-h*_+d*x)*Y,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,p=r*h,b=a*u,m=a*h,g=o*h,x=c*l,_=c*u,y=c*h,T=n.x,S=n.y,v=n.z;return s[0]=(1-(b+g))*T,s[1]=(f+y)*T,s[2]=(p-_)*T,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+g))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(p+_)*v,s[9]=(m-x)*v,s[10]=(1-(d+b))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=na.set(s[0],s[1],s[2]).length(),o=na.set(s[4],s[5],s[6]).length(),c=na.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vi.copy(this);let l=1/a,u=1/o,h=1/c;return Vi.elements[0]*=l,Vi.elements[1]*=l,Vi.elements[2]*=l,Vi.elements[4]*=u,Vi.elements[5]*=u,Vi.elements[6]*=u,Vi.elements[8]*=h,Vi.elements[9]*=h,Vi.elements[10]*=h,t.setFromRotationMatrix(Vi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Ci,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===Ci)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Sa)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ci,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===Ci)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===Sa)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},na=new L,Vi=new Je,Lb=new L(0,0,0),Db=new L(1,1,1),js=new L,rl=new L,bi=new L,wp=new Je,Tp=new Nt,Cs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Nb=0,Ap=new L,ia=new Nt,Ms=new Je,al=new L,wo=new L,Fb=new L,Ub=new Nt,Ep=new L(1,0,0),Rp=new L(0,1,0),Cp=new L(0,0,1),Pp={type:"added"},Ob={type:"removed"},sa={type:"childadded",child:null},Hh={type:"childremoved",child:null},Wh=!0,qh=!0,hn=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nb++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new Cs,n=new Nt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new nt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Wh,this.matrixWorldAutoUpdate=qh,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(Ep,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Cp,e)}translateOnAxis(e,t){return Ap.copy(e).applyQuaternion(this.quaternion),this.position.add(Ap.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ep,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?al.copy(e):al.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(wo,al,this.up):Ms.lookAt(al,wo,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),ia.setFromRotationMatrix(Ms),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ye("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),sa.child=e,this.dispatchEvent(sa),sa.child=null):Ye("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ob),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ms.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ms),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),sa.child=e,this.dispatchEvent(sa),sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,Fb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,Ub,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),qh=e}};hn.DEFAULT_UP=new L(0,1,0);var at=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bb={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new at,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new at,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new at,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new at;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ng={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},br={h:0,s:0,l:0};function Xh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ie=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=ef(e,1),t=ut(t,0,1),n=ut(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Xh(a,r,e+1/3),this.g=Xh(a,r,e),this.b=Xh(a,r,e-1/3)}return dt.colorSpaceToWorking(this,s),this}setStyle(e,t=Jt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let n=ng[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rs(e.r),this.g=Rs(e.g),this.b=Rs(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return dt.workingToColorSpace(Xn.copy(this),e),Math.round(ut(Xn.r*255,0,255))*65536+Math.round(ut(Xn.g*255,0,255))*256+Math.round(ut(Xn.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Xn.copy(this),t);let n=Xn.r,s=Xn.g,r=Xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Xn.copy(this),t),e.r=Xn.r,e.g=Xn.g,e.b=Xn.b,e}getStyle(e=Jt){dt.workingToColorSpace(Xn.copy(this),e);let t=Xn.r,n=Xn.g,s=Xn.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hi),this.setHSL(Hi.h+e,Hi.s+t,Hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hi),e.getHSL(br),Hi.s===0&&(Hi.h=br.h),br.s===0&&(br.h=Hi.h);let n=zo(Hi.h,br.h,t),s=zo(Hi.s,br.s,t),r=zo(Hi.l,br.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xn=new Ie;Ie.NAMES=ng;var jo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ie(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ra=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wi=new L,Ss=new L,jh=new L,ws=new L,ra=new L,aa=new L,Ip=new L,Kh=new L,Yh=new L,Jh=new L,$h=new bt,Zh=new bt,Qh=new bt,Ca=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wi.subVectors(e,t),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Wi.subVectors(s,t),Ss.subVectors(n,t),jh.subVectors(e,t);let a=Wi.dot(Wi),o=Wi.dot(Ss),c=Wi.dot(jh),l=Ss.dot(Ss),u=Ss.dot(jh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,p=(a*u-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ws)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ws.x),c.addScaledVector(a,ws.y),c.addScaledVector(o,ws.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return $h.setScalar(0),Zh.setScalar(0),Qh.setScalar(0),$h.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,n),Qh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($h,r.x),a.addScaledVector(Zh,r.y),a.addScaledVector(Qh,r.z),a}static isFrontFacing(e,t,n,s){return Wi.subVectors(n,t),Ss.subVectors(e,t),Wi.cross(Ss).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Ss.subVectors(this.a,this.b),Wi.cross(Ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ra.subVectors(s,n),aa.subVectors(r,n),Kh.subVectors(e,n);let c=ra.dot(Kh),l=aa.dot(Kh);if(c<=0&&l<=0)return t.copy(n);Yh.subVectors(e,s);let u=ra.dot(Yh),h=aa.dot(Yh);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ra,a);Jh.subVectors(e,r);let f=ra.dot(Jh),p=aa.dot(Jh);if(p>=0&&f<=p)return t.copy(r);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(aa,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return Ip.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(Ip,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(aa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_i=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ol.copy(n.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(To),cl.subVectors(this.max,To),oa.subVectors(e.a,To),ca.subVectors(e.b,To),la.subVectors(e.c,To),!ed(zb,oa,ca,la,cl)))return!1;Ks.subVectors(ca,oa),Ys.subVectors(la,ca),xr.subVectors(oa,la);let t=[0,-Ks.z,Ks.y,0,-Ys.z,Ys.y,0,-xr.z,xr.y,Ks.z,0,-Ks.x,Ys.z,0,-Ys.x,xr.z,0,-xr.x,-Ks.y,Ks.x,0,-Ys.y,Ys.x,0,-xr.y,xr.x,0];return ed(t,oa,ca,la,cl)?(ll.crossVectors(Ks,Ys),t=[ll.x,ll.y,ll.z],ed(t,oa,ca,la,cl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ts[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ts[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ts[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ts[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ts[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ts[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ts[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ts[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ts),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ts=[new L,new L,new L,new L,new L,new L,new L,new L],qi=new L,ol=new _i,oa=new L,ca=new L,la=new L,Ks=new L,Ys=new L,xr=new L,To=new L,cl=new L,ll=new L,vr=new L,zb=[1,0,0,0,1,0,0,0,1];function ed(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){vr.fromArray(i,r);let o=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),c=e.dot(vr),l=t.dot(vr),u=n.dot(vr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var gn=new L,ul=new Me,kb=0,Pt=class extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zd,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix3(e),this.setXY(t,ul.x,ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix3(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyMatrix4(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.applyNormalMatrix(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gn.fromBufferAttribute(this,t),gn.transformDirection(e),this.setXYZ(t,gn.x,gn.y,gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.array)}};var Pa=class extends Pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ia=class extends Pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var tt=class extends Pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Gb=new _i,Ao=new L,td=new L,jn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Gb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ao.subVectors(e,this.center);let t=Ao.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ao,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ao.copy(e.center).add(td)),this.expandByPoint(Ao.copy(e.center).sub(td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Vb=0,Ei=new Je,nd=new hn,ua=new L,xi=new _i,Eo=new _i,ts=new L,hl=new L,dl=new L,St=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hb(e)?Ia:Pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return nd.lookAt(e),nd.updateMatrix(),this.applyMatrix4(nd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(hl.addVectors(this.boundingBox.min,xi.min),dl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(hl),this.boundingBox.expandByPoint(dl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Eo.setFromBufferAttribute(o),this.morphTargetsRelative?(hl.addVectors(xi.min,Eo.min),dl.addVectors(xi.max,Eo.max),xi.expandByPoint(hl),xi.expandByPoint(dl)):(xi.expandByPoint(Eo.min),xi.expandByPoint(Eo.max))}xi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ts.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ts));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)ts.fromBufferAttribute(o,l),c&&(ua.fromBufferAttribute(e,l),ts.add(ua)),s=Math.max(s,n.distanceToSquared(ts))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,c[C]=new L;let u=new L,h=new L,d=new L,f=new Me,p=new Me,b=new Me,m=new L,g=new L;function x(C,R,N){l[C]=l[R]=l[N]=1,u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,R),b.fromBufferAttribute(r,N),h.sub(u),d.sub(u),p.sub(f),b.sub(f);let G=1/(p.x*b.y-b.x*p.y);isFinite(G)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(G),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(G),o[C].add(m),o[R].add(m),o[N].add(m),c[C].add(g),c[R].add(g),c[N].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,R=_.length;C<R;++C){let N=_[C],G=N.start,D=N.count;for(let V=G,Y=Math.min(e.count,G+D);V<Y;V+=3)x(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let y=new L,T=new L,S=new L,v=new L;function w(C){S.fromBufferAttribute(s,C),v.copy(S);let R=o[C];y.copy(R),y.sub(S.multiplyScalar(S.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(v.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(v,y).normalize()),T.crossVectors(v,R);let G=T.dot(c[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,G)}for(let C=0,R=n.count;C<R;++C)l[C]&&w(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ts.fromBufferAttribute(e,t),ts.normalize(),e.setXYZ(t,ts.x,ts.y,ts.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let g=0;g<u;g++)d[p++]=l[f++]}return new Pt(d,u,h)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ps=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zd,this.updateRanges=[],this.version=0,this.uuid=Ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qn=new L,ss=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?th(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):tf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):nf(e,this.data.array)}},id=new L,Hb=new L,Wb=new nt,vi=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=id.subVectors(n,t).cross(Hb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(id),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Wb.getNormalMatrix(e),s=this.coplanarPoint(id).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},qb=0,ti=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qb++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=Ka,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Id,this.blendDst=Ld,this.blendEquation=zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gl,this.stencilZFail=Gl,this.stencilZPass=Gl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},La=class extends ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ha,Ro=new L,da=new L,fa=new L,pa=new Me,Co=new Me,ig=new Je,fl=new L,Po=new L,pl=new L,Dp=new Me,sd=new Me,Np=new Me,Ko=class extends hn{constructor(e=new La){if(super(),this.isSprite=!0,this.type="Sprite",ha===void 0){ha=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ps(t,5);ha.setIndex([0,1,2,0,2,3]),ha.setAttribute("position",new ss(n,3,0,!1)),ha.setAttribute("uv",new ss(n,2,3,!1))}this.geometry=ha,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),da.setFromMatrixScale(this.matrixWorld),ig.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&da.multiplyScalar(-fa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ml(fl.set(-.5,-.5,0),fa,a,da,s,r),ml(Po.set(.5,-.5,0),fa,a,da,s,r),ml(pl.set(.5,.5,0),fa,a,da,s,r),Dp.set(0,0),sd.set(1,0),Np.set(1,1);let o=e.ray.intersectTriangle(fl,Po,pl,!1,Ro);if(o===null&&(ml(Po.set(-.5,.5,0),fa,a,da,s,r),sd.set(0,1),o=e.ray.intersectTriangle(fl,pl,Po,!1,Ro),o===null))return;let c=e.ray.origin.distanceTo(Ro);c<e.near||c>e.far||t.push({distance:c,point:Ro.clone(),uv:Ca.getInterpolation(Ro,fl,Po,pl,Dp,sd,Np,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ml(i,e,t,n,s,r){pa.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Co.x=r*pa.x-s*pa.y,Co.y=s*pa.x+r*pa.y):Co.copy(pa),i.copy(e),i.x+=Co.x,i.y+=Co.y,i.applyMatrix4(ig)}var As=new L,rd=new L,gl=new L,bl=new L,Er=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,As)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=As.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(As.copy(this.origin).addScaledVector(this.direction,t),As.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){rd.copy(e).add(t).multiplyScalar(.5),gl.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(rd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(gl),o=bl.dot(this.direction),c=-bl.dot(gl),l=bl.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*c-o,d=a*o-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(rd).addScaledVector(gl,d),f}intersectSphere(e,t){if(e.radius<0)return null;As.subVectors(e.center,this.origin);let n=As.dot(this.direction),s=As.dot(As)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,As)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,x=n.y-a.y,_=n.z-a.z,y=Math.abs(c),T=Math.abs(l),S=Math.abs(u),v,w,C,R,N,G,D,V,Y,O,P,B;if(y>=T&&y>=S?(C=c,G=h,Y=p,B=g,c>=0?(v=l,w=u,R=d,N=f,D=b,V=m,O=x,P=_):(v=u,w=l,R=f,N=d,D=m,V=b,O=_,P=x)):T>=S?(C=l,G=d,Y=b,B=x,l>=0?(v=u,w=c,R=f,N=h,D=m,V=p,O=_,P=g):(v=c,w=u,R=h,N=f,D=p,V=m,O=g,P=_)):(C=u,G=f,Y=m,B=_,u>=0?(v=c,w=l,R=h,N=d,D=p,V=b,O=g,P=x):(v=l,w=c,R=d,N=h,D=b,V=p,O=x,P=g)),C===0)return null;let X=v/C,W=w/C,J=1/C,ue=R-X*G,be=N-W*G,$=D-X*Y,de=V-W*Y,se=O-X*B,he=P-W*B,fe=se*de-he*$,Ce=ue*he-be*se,Te=$*be-de*ue;if(s){if(fe<0||Ce<0||Te<0)return null}else if((fe<0||Ce<0||Te<0)&&(fe>0||Ce>0||Te>0))return null;let Se=fe+Ce+Te;if(Se===0)return null;let Ne=J*(fe*G+Ce*Y+Te*B);return(Se>0?Ne<0:Ne>0)?null:this.at(Ne/Se,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=Dd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fp=new Je,_r=new Er,xl=new jn,Up=new L,vl=new L,_l=new L,yl=new L,Op=new L,Bp=new L,zp=new L,Ml=new Me,Sl=new Me,wl=new Me,ad=new bt,Tl=new bt,kp=new L,Al=new L,Ve=class extends hn{constructor(e=new St,t=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Tl.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(ad.fromBufferAttribute(a[l],t),o?Tl.addScaledVector(ad,h):Tl.addScaledVector(ad.sub(n),h))}n.add(Tl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xl.copy(n.boundingSphere),xl.applyMatrix4(r),_r.copy(e.ray).recast(e.near),!(xl.containsPoint(_r.origin)===!1&&(_r.intersectSphere(xl,Up)===null||_r.origin.distanceToSquared(Up)>(e.far-e.near)**2))&&(Fp.copy(r).invert(),_r.copy(e.ray).applyMatrix4(Fp),!(n.boundingBox!==null&&_r.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,T=_;y<T;y+=3){let S=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);s=El(this,g,e,n,l,u,h,S,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=El(this,a,e,n,l,u,h,x,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,T=_;y<T;y+=3){let S=y,v=y+1,w=y+2;s=El(this,g,e,n,l,u,h,S,v,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let x=m,_=m+1,y=m+2;s=El(this,a,e,n,l,u,h,x,_,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Xb(i,e,t,n,s,r,a,o){let c;if(e.side===Gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===os,o),c===null)return null;Al.copy(o),Al.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Al);return l<t.near||l>t.far?null:{distance:l,point:Al.clone(),object:i}}function El(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,vl),i.getVertexAttribute("position",c,_l),i.getVertexAttribute("position",l,yl);let u=Xb(i,e,t,n,vl,_l,yl,kp);if(u){let h=new L;Ca.getBarycoord(kp,vl,_l,yl,h),s&&(i.getVertexAttribute("uv",o,Ml),i.getVertexAttribute("uv",c,Sl),i.getVertexAttribute("uv",l,wl),u.uv=new Me().addScaledVector(Ml,h.x).addScaledVector(Sl,h.y).addScaledVector(wl,h.z)),r&&(i.getVertexAttribute("uv1",o,Ml),i.getVertexAttribute("uv1",c,Sl),i.getVertexAttribute("uv1",l,wl),u.uv1=new Me().addScaledVector(Ml,h.x).addScaledVector(Sl,h.y).addScaledVector(wl,h.z)),a&&(i.getVertexAttribute("normal",o,Op),i.getVertexAttribute("normal",c,Bp),i.getVertexAttribute("normal",l,zp),u.normal=new L().addScaledVector(Op,h.x).addScaledVector(Bp,h.y).addScaledVector(zp,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};Ca.getNormal(vl,_l,yl,d.normal),u.face=d,u.barycoord=h}return u}var Io=new bt,Gp=new bt,Vp=new bt,Hp=new bt,Lo=new bt,Rl=new L,od=new jn,Wp=new Je,cd=new Er,Yo=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=md,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _i),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingBox.expandByPoint(Rl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Rl),this.boundingSphere.expandByPoint(Rl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),od.copy(this.boundingSphere),od.applyMatrix4(s),e.ray.intersectsSphere(od)!==!1&&(Wp.copy(s).invert(),cd.copy(e.ray).applyMatrix4(Wp),!(this.boundingBox!==null&&cd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,cd)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Lo.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Lo),n.x=Lo.x,n.y=Lo.y,n.z=Lo.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===md?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zm?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Gp.fromBufferAttribute(s.attributes.skinIndex,e),Vp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Io.copy(t),t.set(0,0,0,0)):(Io.set(t.x,t.y,t.z,1),t.set(0,0,0)),Io.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Vp.getComponent(r);if(a!==0){let o=Gp.getComponent(r);Hp.copy(Io).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Hp,a)}}return t.isVector4&&(t.w=Io.w),t.applyMatrix4(this.bindMatrixInverse)}},Da=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends An{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Kt,u=Kt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},qp=new Je,jb=new Je,Jo=class i{constructor(e=[],t=[]){this.uuid=Ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:jb;qp.multiplyMatrices(o,t[r]),qp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Na(t,e,e,Di,ii);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ge("Skeleton: No bone found with UUID:",r),a=new Da),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ji=class extends Pt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ma=new Je,Xp=new Je,Cl=[],jp=new _i,Kb=new Je,Do=new Ve,No=new jn,Rr=class extends Ve{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ji(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Kb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),jp.copy(e.boundingBox).applyMatrix4(ma),this.boundingBox.union(jp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ma),No.copy(e.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(No)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Do.geometry=this.geometry,Do.material=this.material,Do.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),e.ray.intersectsSphere(No)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ma),Xp.multiplyMatrices(n,ma),Do.matrixWorld=Xp,Do.raycast(e,Cl);for(let a=0,o=Cl.length;a<o;a++){let c=Cl[a];c.instanceId=r,c.object=this,t.push(c)}Cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ji(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(s*this.count),s,this.count,vu,ii));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},yr=new jn,Yb=new Me(.5,.5),Pl=new L,Zs=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],x=r[12],_=r[13],y=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,g-p,T-x).normalize(),s[1].setComponents(l+a,f+u,g+p,T+x).normalize(),s[2].setComponents(l+o,f+h,g+b,T+_).normalize(),s[3].setComponents(l-o,f-h,g-b,T-_).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,g-m,T-y).normalize();else if(s[4].setComponents(l-c,f-d,g-m,T-y).normalize(),t===Ci)s[5].setComponents(l+c,f+d,g+m,T+y).normalize();else if(t===Sa)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yr)}intersectsSprite(e){yr.center.set(0,0,0);let t=Yb.distanceTo(e.center);return yr.radius=.7071067811865476+t,yr.applyMatrix4(e.matrixWorld),this.intersectsSphere(yr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Pl.x=s.normal.x>0?e.max.x:e.min.x,Pl.y=s.normal.y>0?e.max.y:e.min.y,Pl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kp=new Je,Zl=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Kp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zs),n[s].setFromProjectionMatrix(Kp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Fa=class extends ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ql=new L,eu=new L,Yp=new Je,Fo=new Er,Il=new jn,ld=new L,Jp=new L,Cr=class extends hn{constructor(e=new St,t=new Fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ql.fromBufferAttribute(t,s-1),eu.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ql.distanceTo(eu);e.setAttribute("lineDistance",new tt(n,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(s),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;Yp.copy(s).invert(),Fo.copy(e.ray).applyMatrix4(Yp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=u.getX(b),x=u.getX(b+1),_=Ll(this,e,Fo,c,g,x,b);_&&t.push(_)}if(this.isLineLoop){let b=u.getX(p-1),m=u.getX(f),g=Ll(this,e,Fo,c,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=Ll(this,e,Fo,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=Ll(this,e,Fo,c,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ll(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Ql.fromBufferAttribute(o,s),eu.fromBufferAttribute(o,r),t.distanceSqToSegment(Ql,eu,ld,Jp)>n)return;ld.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ld);if(!(l<e.near||l>e.far))return{distance:l,point:Jp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var $p=new L,Zp=new L,$o=class extends Cr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$p.fromBufferAttribute(t,s),Zp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$p.distanceTo(Zp);e.setAttribute("lineDistance",new tt(n,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zo=class extends Cr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ua=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qp=new Je,bd=new Er,Dl=new jn,Nl=new L,Pr=class extends hn{constructor(e=new St,t=new Ua){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(s),Dl.radius+=r,e.ray.intersectsSphere(Dl)===!1)return;Qp.copy(s).invert(),bd.copy(e.ray).applyMatrix4(Qp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let m=l.getX(p);Nl.fromBufferAttribute(h,m),em(Nl,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Nl.fromBufferAttribute(h,p),em(Nl,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function em(i,e,t,n,s,r,a){let o=bd.distanceSqToPoint(i);if(o<t){let c=new L;bd.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qo=class extends An{constructor(e=[],t=Os,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qs=class extends An{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ki=class extends An{constructor(e,t,n=Mi,s,r,a,o=Kt,c=Kt,l,u=Ii,h=1){if(u!==Ii&&u!==ls)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Aa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ec=class extends Ki{constructor(e,t=Mi,n=Os,s,r,a=Kt,o=Kt,c,l=Ii){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tc=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function p(b,m,g,x,_,y,T,S,v,w,C){let R=y/v,N=T/w,G=y/2,D=T/2,V=S/2,Y=v+1,O=w+1,P=0,B=0,X=new L;for(let W=0;W<O;W++){let J=W*N-D;for(let ue=0;ue<Y;ue++){let be=ue*R-G;X[b]=be*x,X[m]=J*_,X[g]=V,l.push(X.x,X.y,X.z),X[b]=0,X[m]=0,X[g]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(ue/v),h.push(1-W/w),P+=1}}for(let W=0;W<w;W++)for(let J=0;J<v;J++){let ue=d+J+Y*W,be=d+J+Y*(W+1),$=d+(J+1)+Y*(W+1),de=d+(J+1)+Y*W;c.push(ue,be,de),c.push(be,$,de),B+=6}o.addGroup(f,B,C),f+=B,d+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ci=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,b=[],m=n/2,g=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function x(){let y=new L,T=new L,S=0,v=(t-e)/n;for(let w=0;w<=r;w++){let C=[],R=w/r,N=R*(t-e)+e;for(let G=0;G<=s;G++){let D=G/s,V=D*c+o,Y=Math.sin(V),O=Math.cos(V);T.x=N*Y,T.y=-R*n+m,T.z=N*O,h.push(T.x,T.y,T.z),y.set(Y,v,O).normalize(),d.push(y.x,y.y,y.z),f.push(D,1-R),C.push(p++)}b.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let R=b[C][w],N=b[C+1][w],G=b[C+1][w+1],D=b[C][w+1];(e>0||C!==0)&&(u.push(R,N,D),S+=3),(t>0||C!==r-1)&&(u.push(N,G,D),S+=3)}l.addGroup(g,S,0),g+=S}function _(y){let T=p,S=new Me,v=new L,w=0,C=y===!0?e:t,R=y===!0?1:-1;for(let G=1;G<=s;G++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let N=p;for(let G=0;G<=s;G++){let V=G/s*c+o,Y=Math.cos(V),O=Math.sin(V);v.x=C*O,v.y=m*R,v.z=C*Y,h.push(v.x,v.y,v.z),d.push(0,R,0),S.x=Y*.5+.5,S.y=O*.5*R+.5,f.push(S.x,S.y),p++}for(let G=0;G<s;G++){let D=T+G,V=N+G;y===!0?u.push(V,V+1,D):u.push(V+1,V,D),w+=3}l.addGroup(g,w,y===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},nc=class i extends ci{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new Je;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Oa=class extends yi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},tu=class extends Oa{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sf(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var tm=new L,nm=new L,ud=new sf,hd=new sf,dd=new sf,er=class extends yi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(nm.subVectors(s[0],s[1]).add(s[0]),l=nm);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(tm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=tm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),ud.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,b,m),hd.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,b,m),dd.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),hd.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),dd.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(ud.calc(c),hd.calc(c),dd.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function im(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Jb(i,e){let t=1-i;return t*t*e}function $b(i,e){return 2*(1-i)*i*e}function Zb(i,e){return i*i*e}function ko(i,e,t,n){return Jb(i,e)+$b(i,t)+Zb(i,n)}function Qb(i,e){let t=1-i;return t*t*t*e}function ex(i,e){let t=1-i;return 3*t*t*i*e}function tx(i,e){return 3*(1-i)*i*i*e}function nx(i,e){return i*i*i*e}function Go(i,e,t,n,s){return Qb(i,e)+ex(i,t)+tx(i,n)+nx(i,s)}var ic=class extends yi{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,s.x,r.x,a.x,o.x),Go(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nu=class extends yi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Go(e,s.x,r.x,a.x,o.x),Go(e,s.y,r.y,a.y,o.y),Go(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sc=class extends yi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends yi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rc=class extends yi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(e,s.x,r.x,a.x),ko(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends yi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ko(e,s.x,r.x,a.x),ko(e,s.y,r.y,a.y),ko(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(im(o,c.x,l.x,u.x,h.x),im(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},xd=Object.freeze({__proto__:null,ArcCurve:tu,CatmullRomCurve3:er,CubicBezierCurve:ic,CubicBezierCurve3:nu,EllipseCurve:Oa,LineCurve:sc,LineCurve3:iu,QuadraticBezierCurve:rc,QuadraticBezierCurve3:ac,SplineCurve:oc}),su=class extends yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new xd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cc=class extends su{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new sc(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new rc(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new ic(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new oc(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Oa(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ba=class extends cc{constructor(e){super(e),this.uuid=Ji(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new cc().fromJSON(s))}return this}};function ix(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=sg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=cx(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return lc(r,a,t,o,c,l,0),a}function sg(i,e,t,n,s){let r;if(s===vx(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=sm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=sm(a/n|0,i[a],i[a+1],r);return r&&za(r,r.next)&&(hc(r),r=r.next),r}function Ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(za(t,t.next)||rn(t.prev,t,t.next)===0)){if(hc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lc(i,e,t,n,s,r,a){if(!i)return;!a&&r&&fx(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?rx(i,n,s,r):sx(i)){e.push(c.i,i.i,l.i),hc(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=ax(Ir(i),e),lc(i,e,t,n,s,r,2)):a===2&&ox(i,e,t,n,s,r):lc(Ir(i),e,t,n,s,r,1);break}}}function sx(i){let e=i.prev,t=i,n=i.next;if(rn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Uo(s,o,r,c,a,l,p.x,p.y)&&rn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function rx(i,e,t,n){let s=i.prev,r=i,a=i.next;if(rn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(u,h,d),b=Math.max(o,c,l),m=Math.max(u,h,d),g=vd(f,p,e,t,n),x=vd(b,m,e,t,n),_=i.prevZ,y=i.nextZ;for(;_&&_.z>=g&&y&&y.z<=x;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Uo(o,u,c,h,l,d,_.x,_.y)&&rn(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Uo(o,u,c,h,l,d,y.x,y.y)&&rn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Uo(o,u,c,h,l,d,_.x,_.y)&&rn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=b&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&Uo(o,u,c,h,l,d,y.x,y.y)&&rn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ax(i,e){let t=i;do{let n=t.prev,s=t.next.next;!za(n,s)&&ag(n,t,t.next,s)&&uc(n,s)&&uc(s,n)&&(e.push(n.i,t.i,s.i),hc(t),hc(t.next),t=i=s),t=t.next}while(t!==i);return Ir(t)}function ox(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gx(a,o)){let c=og(a,o);a=Ir(a,a.next),c=Ir(c,c.next),lc(a,e,t,n,s,r,0),lc(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cx(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=sg(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(mx(l))}s.sort(lx);for(let r=0;r<s.length;r++)t=ux(s[r],t);return t}function lx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function ux(i,e){let t=hx(i,e);if(!t)return e;let n=og(t,i);return Ir(n,n.next),Ir(t,t.next)}function hx(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(za(i,t))return t;do{if(za(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&rg(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);uc(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&dx(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function dx(i,e){return rn(i.prev,i,e.prev)<0&&rn(e.next,i,i.next)<0}function fx(i,e,t,n){let s=i;do s.z===0&&(s.z=vd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,px(s)}function px(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function vd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function mx(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function rg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Uo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&rg(i,e,t,n,s,r,a,o)}function gx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!bx(i,e)&&(uc(i,e)&&uc(e,i)&&xx(i,e)&&(rn(i.prev,i,e.prev)||rn(i,e.prev,e))||za(i,e)&&rn(i.prev,i,i.next)>0&&rn(e.prev,e,e.next)>0)}function rn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function za(i,e){return i.x===e.x&&i.y===e.y}function ag(i,e,t,n){let s=Ul(rn(i,e,t)),r=Ul(rn(i,e,n)),a=Ul(rn(t,n,i)),o=Ul(rn(t,n,e));return!!(s!==r&&a!==o||s===0&&Fl(i,t,e)||r===0&&Fl(i,n,e)||a===0&&Fl(t,i,n)||o===0&&Fl(t,e,n))}function Fl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ul(i){return i>0?1:i<0?-1:0}function bx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ag(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function uc(i,e){return rn(i.prev,i,i.next)<0?rn(i,e,i.next)>=0&&rn(i,i.prev,e)>=0:rn(i,e,i.prev)<0||rn(i,i.next,e)<0}function xx(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function og(i,e){let t=_d(i.i,i.x,i.y),n=_d(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sm(i,e,t,n){let s=_d(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function hc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _d(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vx(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yd=class{static triangulate(e,t,n=2){return ix(e,t,n)}},_a=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];rm(e),am(n,e);let a=e.length;t.forEach(rm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,am(n,t[c]);let o=yd.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function rm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function am(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var dc=class i extends St{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ut(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new L,d=new Me,f=new L,p=new L,b=new L,m=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:m=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(p)}for(let x=0;x<=t;x++){let _=n+x*u*s,y=Math.sin(_),T=Math.cos(_);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*y,h.y=e[S].y,h.z=e[S].x*T,a.push(h.x,h.y,h.z),d.x=x/t,d.y=S/(e.length-1),o.push(d.x,d.y);let v=c[3*S+0]*y,w=c[3*S+1],C=c[3*S+0]*T;l.push(v,w,C)}}for(let x=0;x<t;x++)for(let _=0;_<e.length-1;_++){let y=_+x*e.length,T=y,S=y+e.length,v=y+e.length+1,w=y+1;r.push(T,S,w),r.push(v,w,S)}this.setIndex(r),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var kn=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],p=[],b=[],m=[];for(let g=0;g<u;g++){let x=g*d-a;for(let _=0;_<l;_++){let y=_*h-r;p.push(y,-x,0),b.push(0,0,1),m.push(_/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let _=x+l*g,y=x+l*(g+1),T=x+1+l*(g+1),S=x+1+l*g;f.push(_,y,S),f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var fc=class i extends St{constructor(e=new Ba([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(r,3)),this.setAttribute("uv",new tt(a,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;_a.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let x=p[m];_a.isClockWise(x)===!0&&(p[m]=x.reverse())}let b=_a.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let x=p[m];f=f.concat(x)}for(let m=0,g=f.length;m<g;m++){let x=f[m];s.push(x.x,x.y,0),r.push(0,0,1),a.push(x.x,x.y)}for(let m=0,g=b.length;m<g;m++){let x=b[m],_=x[0]+h,y=x[1]+h,T=x[2]+h;n.push(_,y,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return _x(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function _x(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Yi=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,d=new L,f=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let x=[],_=g/n,y=a+_*o,T=e*Math.cos(y),S=Math.sqrt(e*e-T*T),v=0;g===0&&a===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){let C=w/t,R=s+C*r;h.x=-S*Math.cos(R),h.y=T,h.z=S*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(C+v,1-_),x.push(l++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let _=u[g][x+1],y=u[g][x],T=u[g+1][x],S=u[g+1][x+1];(g!==0||a>0)&&f.push(_,y,S),(g!==n-1||c<Math.PI)&&f.push(y,T,S)}this.setIndex(f),this.setAttribute("position",new tt(p,3)),this.setAttribute("normal",new tt(b,3)),this.setAttribute("uv",new tt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Lr=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new L,f=new L,p=new L;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=s;g++){let x=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,x=(s+1)*(b-1)+m-1,_=(s+1)*(b-1)+m,y=(s+1)*b+m;c.push(g,x,y),c.push(x,_,y)}this.setIndex(c),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var pc=class i extends St{constructor(e=new ac(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new Me,u=new L,h=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(d,3)),this.setAttribute("uv",new tt(f,2));function b(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),x(),g()}function m(_){u=e.getPointAt(_/t,u);let y=a.normals[_],T=a.binormals[_];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,w=Math.sin(v),C=-Math.cos(v);c.x=C*y.x+w*T.x,c.y=C*y.y+w*T.y,c.z=C*y.z+w*T.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let y=1;y<=s;y++){let T=(s+1)*(_-1)+(y-1),S=(s+1)*_+(y-1),v=(s+1)*_+y,w=(s+1)*(_-1)+y;p.push(T,S,w),p.push(S,v,w)}}function x(){for(let _=0;_<=t;_++)for(let y=0;y<=s;y++)l.x=_/t,l.y=y/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(om(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(om(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){let e={};for(let t=0;t<i.length;t++){let n=Vr(i[t]);for(let s in n)e[s]=n[s]}return e}function om(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function yx(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var cg={clone:Vr,merge:Yn},Mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mx,this.fragmentShader=Sx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vr(e.uniforms),this.uniformsGroups=yx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new bt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ru=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},kt=class extends ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ut(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Pi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},au=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function wx(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function cm(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Tx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var rs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ou=class extends rs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mr,endingEnd:Mr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sr:r=e,o=2*t-n;break;case Vo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Sr:a=e,c=2*n-t;break;case Vo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,x=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*b+.5*p,y=f*m-f*b;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+x*a[l+T]+_*a[c+T]+y*a[h+T];return r}},mc=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},cu=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},lu=class extends rs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],m=a[c+p],g=f*d+p*2,x=h[g],_=h[g+1],y=e*d+p*2,T=u[y],S=u[y+1],v=Ex(n,t,x,T,s);r[p]=lg(v,b,_,S,m)}return r}};function lg(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Ax(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ex(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=lg(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Ax(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var li=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oo(e.settings)&&(n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wr:t=this.InterpolantFactoryMethodDiscrete;break;case Tr:t=this.InterpolantFactoryMethodLinear;break;case kl:t=this.InterpolantFactoryMethodSmooth;break;case gd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Tr;case this.InterpolantFactoryMethodSmooth:return kl;case this.InterpolantFactoryMethodBezier:return gd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oo(this.settings)&&(lm(this.settings.inTangents,e),lm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oo(this.settings)&&(um(this.settings.inTangents,e),um(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ye("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ye("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ye("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ye("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&fb(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ye("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===kl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let b=t[h+p];if(b!==t[d+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function um(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Tr;var Is=class extends li{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="bool";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=wr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};gc.prototype.ValueTypeName="color";var Ls=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};Ls.prototype.ValueTypeName="number";var uu=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Nt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ds=class extends li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new uu(this.times,this.values,this.getValueSize(),e)}};Ds.prototype.ValueTypeName="quaternion";Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends li{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=wr;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends li{constructor(e,t,n,s){super(e,t,n,s)}};tr.prototype.ValueTypeName="vector";var Dr=class{constructor(e="",t=-1,n=[],s=Qu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Cx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(li.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=wx(c);c=cm(c,1,u),l=cm(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Ls(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Rx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ls;case"vector":case"vector2":case"vector3":case"vector4":return tr;case"color":return gc;case"quaternion":return Ds;case"bool":case"boolean":return Is;case"string":return Ns}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Rx(i.type);if(i.times===void 0){let n=[],s=[];Tx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Oo(i.settings)&&(t.settings={inTangents:$s(i.settings.inTangents,Float32Array),outTangents:$s(i.settings.outTangents,Float32Array)}),t}var is={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hm(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hm(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hm(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Ga=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ih=new Ga,as=class{constructor(e){this.manager=e!==void 0?e:ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};as.DEFAULT_MATERIAL_NAME="__DEFAULT";var Es={},Md=class extends Error{constructor(e,t){super(e),this.response=t}},Va=class extends as{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=is.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Es[e]!==void 0){Es[e].push({onLoad:t,onProgress:n,onError:s});return}Es[e]=[],Es[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Es[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,m=new ReadableStream({start(g){x();function x(){h.read().then(({done:_,value:y})=>{if(_)g.close();else{b+=y.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let S=0,v=u.length;S<v;S++){let w=u[S];w.onProgress&&w.onProgress(T)}g.enqueue(y),x()}},_=>{g.error(_)})}}});return new Response(m)}else throw new Md(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{is.add(`file:${e}`,l);let u=Es[e];delete Es[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Es[e];if(u===void 0)throw this.manager.itemError(e),l;delete Es[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ga=new WeakMap,hu=class extends as{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=is.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=ga.get(a);h===void 0&&(h=[],ga.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=wa("img");function c(){u(),t&&t(this);let h=ga.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}ga.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),is.remove(`image:${e}`);let d=ga.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}ga.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),is.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Nr=class extends as{constructor(e){super(e)}load(e,t,n,s){let r=new An,a=new hu(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ha=class extends hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var fd=new Je,dm=new L,fm=new L,Wa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(dm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(fd,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Sa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(fd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ol=new L,Bl=new Nt,ns=new L,bc=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ol,Bl,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,ns.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ol,Bl,ns),ns.x===1&&ns.y===1&&ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ol,Bl,ns.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Js=new L,pm=new Me,mm=new Me,bn=class extends bc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ar*2*Math.atan(Math.tan(Bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,pm,mm),t.subVectors(mm,pm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Bo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sd=class extends Wa{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Ar*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Fr=class extends Ha{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wd=class extends Wa{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},Ur=class extends Ha{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fs=class extends bc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Td=class extends Wa{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends Ha{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new Td}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Us=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},xc=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var pd=new WeakMap,vc=class extends as{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=is.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{pd.has(a)===!0?(s&&s(pd.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return is.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),pd.set(c,l),is.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});is.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ba=-90,xa=1,qa=class extends hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(ba,xa,e,t);s.layers=this.layers,this.add(s);let r=new bn(ba,xa,e,t);r.layers=this.layers,this.add(r);let a=new bn(ba,xa,e,t);a.layers=this.layers,this.add(a);let o=new bn(ba,xa,e,t);o.layers=this.layers,this.add(o);let c=new bn(ba,xa,e,t);c.layers=this.layers,this.add(c);let l=new bn(ba,xa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},du=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Nt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Nt.multiplyQuaternionsFlat(e,a,e,t,e,n),Nt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},af="\\[\\]\\.:\\/",Px=new RegExp("["+af+"]","g"),of="[^"+af+"]",Ix="[^"+af.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",of),Dx=/(WCOD+)?/.source.replace("WCOD",Ix),Nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",of),Fx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",of),Ux=new RegExp("^"+Lx+Dx+Nx+Fx+"$"),Ox=["material","materials","bones","map"],zl=["__proto__","constructor","prototype"],Ad=class{constructor(e,t,n){let s=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(e){let t=Ux.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ox.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(zl.includes(n)||zl.includes(t.objectIndex)||zl.includes(s)||zl.includes(r)){Ye("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ye("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ye("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=Ad;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var pu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Mr,endingEnd:Mr};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Gm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Hm:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Qu:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Vm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===km){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=Sr,s.endingEnd=Sr):(e?s.endingStart=this.zeroSlopeAtStart?Sr:Mr:s.endingStart=Vo,t?s.endingEnd=this.zeroSlopeAtEnd?Sr:Mr:s.endingEnd=Vo),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},Bx=new Float32Array(1),Xa=class extends Xi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l.get(c);u===void 0&&(u=new Map,l.set(c,u));for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u.get(f);if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;p=new fu(Ht.create(n,f,b),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new mc(new Float32Array(2),new Float32Array(2),1,Bx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Dr.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Qu),c!==void 0){let h=c.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new pu(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Dr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Ed=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function cf(i,e,t,n){let s=zx(n);switch(t){case Xd:return i*e;case vu:return i*e/s.components*s.byteLength;case _u:return i*e/s.components*s.byteLength;case sr:return i*e*2/s.components*s.byteLength;case yu:return i*e*2/s.components*s.byteLength;case jd:return i*e*3/s.components*s.byteLength;case Di:return i*e*4/s.components*s.byteLength;case Mu:return i*e*4/s.components*s.byteLength;case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tc:case Ac:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case wu:case Au:return Math.max(i,16)*Math.max(e,8)/4;case Su:case Tu:return Math.max(i,8)*Math.max(e,8)/2;case Eu:case Ru:case Pu:case Iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cu:case Ec:case Lu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Fu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Uu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ku:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Gu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Hu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case qu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Xu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ju:case Ku:case Yu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ju:case $u:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Rc:case Zu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zx(i){switch(i){case ui:case Vd:return{byteLength:1,components:1};case Ja:case Hd:case Kn:return{byteLength:2,components:1};case bu:case xu:return{byteLength:2,components:4};case Mi:case gu:case ii:return{byteLength:4,components:1};case Wd:case qd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ig(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Gx(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let b=d[f],m=d[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let m=d[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var Vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hx=`#ifdef USE_ALPHAHASH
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
#endif`,Wx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kx=`#ifdef USE_AOMAP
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
#endif`,Yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jx=`#ifdef USE_BATCHING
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
#endif`,$x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tv=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,av=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,dv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Av=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ev=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dv=`#ifdef USE_ANISOTROPY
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
#endif`,Nv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bv=`PhysicalMaterial material;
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
#endif`,zv=`uniform sampler2D dfgLUT;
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
}`,kv=`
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
#endif`,Gv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$v=`#if defined( USE_POINTS_UV )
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
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t_=`#if defined( USE_MORPHCOLORS )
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
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,__=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A_=`float getShadowMask() {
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
}`,E_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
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
}`,H_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform float backgroundBlurriness;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
}`,Y_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,ny=`uniform vec3 diffuse;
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,ry=`#define MATCAP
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
}`,ay=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,cy=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,uy=`#define PHONG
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
}`,hy=`#define STANDARD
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
}`,dy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,py=`#define TOON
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
}`,my=`uniform float size;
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
}`,gy=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,vy=`uniform float rotation;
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
}`,_y=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Vx,alphahash_pars_fragment:Hx,alphamap_fragment:Wx,alphamap_pars_fragment:qx,alphatest_fragment:Xx,alphatest_pars_fragment:jx,aomap_fragment:Kx,aomap_pars_fragment:Yx,batching_pars_vertex:Jx,batching_vertex:$x,begin_vertex:Zx,beginnormal_vertex:Qx,bsdfs:ev,iridescence_fragment:tv,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:sv,clipping_planes_pars_vertex:rv,clipping_planes_vertex:av,color_fragment:ov,color_pars_fragment:cv,color_pars_vertex:lv,color_vertex:uv,common:hv,defaultnormal_vertex:dv,displacementmap_pars_vertex:fv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:bv,colorspace_pars_fragment:xv,envmap_fragment:vv,envmap_common_pars_fragment:_v,envmap_pars_fragment:yv,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Dv,envmap_vertex:Sv,fog_vertex:wv,fog_pars_vertex:Tv,fog_fragment:Av,fog_pars_fragment:Ev,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Cv,lights_lambert_fragment:Pv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Lv,lights_toon_fragment:Nv,lights_toon_pars_fragment:Fv,lights_phong_fragment:Uv,lights_phong_pars_fragment:Ov,lights_physical_fragment:Bv,lights_physical_pars_fragment:zv,lights_fragment_begin:kv,lights_fragment_maps:Gv,lights_fragment_end:Vv,lightprobes_pars_fragment:Hv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:qv,logdepthbuf_pars_vertex:Xv,logdepthbuf_vertex:jv,map_fragment:Kv,map_pars_fragment:Yv,map_particle_fragment:Jv,map_particle_pars_fragment:$v,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:Qv,morphinstance_vertex:e_,morphcolor_vertex:t_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:r_,normal_fragment_maps:a_,normal_pars_fragment:o_,normal_pars_vertex:c_,normal_vertex:l_,normalmap_pars_fragment:u_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:d_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:b_,project_vertex:x_,dithering_fragment:v_,dithering_pars_fragment:__,roughnessmap_fragment:y_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:w_,shadowmap_vertex:T_,shadowmask_pars_fragment:A_,skinbase_vertex:E_,skinning_pars_vertex:R_,skinning_vertex:C_,skinnormal_vertex:P_,specularmap_fragment:I_,specularmap_pars_fragment:L_,tonemapping_fragment:D_,tonemapping_pars_fragment:N_,transmission_fragment:F_,transmission_pars_fragment:U_,uv_pars_fragment:O_,uv_pars_vertex:B_,uv_vertex:z_,worldpos_vertex:k_,background_vert:G_,background_frag:V_,backgroundCube_vert:H_,backgroundCube_frag:W_,cube_vert:q_,cube_frag:X_,depth_vert:j_,depth_frag:K_,distance_vert:Y_,distance_frag:J_,equirect_vert:$_,equirect_frag:Z_,linedashed_vert:Q_,linedashed_frag:ey,meshbasic_vert:ty,meshbasic_frag:ny,meshlambert_vert:iy,meshlambert_frag:sy,meshmatcap_vert:ry,meshmatcap_frag:ay,meshnormal_vert:oy,meshnormal_frag:cy,meshphong_vert:ly,meshphong_frag:uy,meshphysical_vert:hy,meshphysical_frag:dy,meshtoon_vert:fy,meshtoon_frag:py,points_vert:my,points_frag:gy,shadow_vert:by,shadow_frag:xy,sprite_vert:vy,sprite_frag:_y},Dc=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:Vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Br});r.uniforms.tEquirect.value=t;let a=new Ve(s,r),o=t.minFilter;return t.minFilter===cs&&(t.minFilter=Tn),new qa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ah=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qa(1,10,null),this._boxMesh=new Ve(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Os||e.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ug(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oh(i,e,t){return new Dc(i,{minFilter:cs,generateMipmaps:e,type:Kn,colorSpace:Bn,depthBuffer:t})}function eo(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:Gn,blending:Br,depthTest:!1,depthWrite:!1})}function ug(i){return eo(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function hg(i){return eo(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var yy=256,dg=256,My=512,hf=class{constructor(e){this._cubeMapGenerator=new ah(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pc(6/r),16),yy),o=Math.min(2*a,dg),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oh(a,!1,!1),n.texture.minFilter=Tn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Sy());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Os||e.mapping===ir?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Pc(s),dg),My);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Sy(){return eo("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Le={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},hs={basic:{uniforms:Yn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Yn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Yn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Yn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Yn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Ie(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Yn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Yn([Le.points,Le.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Yn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Yn([Le.common,Le.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Yn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Yn([Le.sprite,Le.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Yn([Le.common,Le.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Yn([Le.lights,Le.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};hs.physical={uniforms:Yn([hs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var sh={r:0,b:0,g:0},wy=new Je,Lg=new nt;Lg.set(-1,0,0,0,1,0,0,0,1);function Ty(i,e,t,n,s,r){let a=new Ie(0),o=s===!0?0:1,c,l,u=null,h=0,d=null,f=new WeakMap,p=null;function b(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Os||v===ir||v===kr||v===yc)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,v=f.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(T,v));let w=T.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==w){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new hf(i)),v.renderTarget=p.fromTexture(S,w,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=w}return v.renderTarget.texture}function g(T){let S=!1,v=b(T);v===null?_(a,o):v&&v.isColor&&(_(v,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,S){let v=b(S);v&&v.isCubeTexture?(l===void 0&&(l=new Ve(new zn(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Vr(hs.backgroundCube.uniforms),vertexShader:hs.backgroundCube.vertexShader,fragmentShader:hs.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wy.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Lg),l.material.toneMapped=dt.getTransfer(v.colorSpace)!==zt,(u!==v||h!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ve(new kn(2,2),new Zt({name:"BackgroundMaterial",uniforms:Vr(hs.background.uniforms),vertexShader:hs.background.vertexShader,fragmentShader:hs.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=dt.getTransfer(v.colorSpace)!==zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function _(T,S){T.getRGB(sh,rf(i)),t.buffers.color.setClear(sh.r,sh.g,sh.b,S,r)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,_(a,o)},render:g,addToRenderList:x,dispose:y}}function Ay(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,G,D,V,Y){let O=!1,P=h(N,V,D,G);r!==P&&(r=P,l(r.object)),O=f(N,V,D,Y),O&&p(N,V,D,Y),Y!==null&&e.update(Y,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,y(N,G,D,V),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function c(){return i.createVertexArray()}function l(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function h(N,G,D,V){let Y=V.wireframe===!0,O=n[G.id];O===void 0&&(O={},n[G.id]=O);let P=N.isInstancedMesh===!0?N.id:0,B=O[P];B===void 0&&(B={},O[P]=B);let X=B[D.id];X===void 0&&(X={},B[D.id]=X);let W=X[Y];return W===void 0&&(W=d(c()),X[Y]=W),W}function d(N){let G=[],D=[],V=[];for(let Y=0;Y<t;Y++)G[Y]=0,D[Y]=0,V[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:V,object:N,attributes:{},index:null}}function f(N,G,D,V){let Y=r.attributes,O=G.attributes,P=0,B=D.getAttributes();for(let X in B)if(B[X].location>=0){let J=Y[X],ue=O[X];if(ue===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ue=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ue=N.instanceColor)),J===void 0||J.attribute!==ue||ue&&J.data!==ue.data)return!0;P++}return r.attributesNum!==P||r.index!==V}function p(N,G,D,V){let Y={},O=G.attributes,P=0,B=D.getAttributes();for(let X in B)if(B[X].location>=0){let J=O[X];J===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));let ue={};ue.attribute=J,J&&J.data&&(ue.data=J.data),Y[X]=ue,P++}r.attributes=Y,r.attributesNum=P,r.index=V}function b(){let N=r.newAttributes;for(let G=0,D=N.length;G<D;G++)N[G]=0}function m(N){g(N,0)}function g(N,G){let D=r.newAttributes,V=r.enabledAttributes,Y=r.attributeDivisors;D[N]=1,V[N]===0&&(i.enableVertexAttribArray(N),V[N]=1),Y[N]!==G&&(i.vertexAttribDivisor(N,G),Y[N]=G)}function x(){let N=r.newAttributes,G=r.enabledAttributes;for(let D=0,V=G.length;D<V;D++)G[D]!==N[D]&&(i.disableVertexAttribArray(D),G[D]=0)}function _(N,G,D,V,Y,O,P){P===!0?i.vertexAttribIPointer(N,G,D,Y,O):i.vertexAttribPointer(N,G,D,V,Y,O)}function y(N,G,D,V){b();let Y=V.attributes,O=D.getAttributes(),P=G.defaultAttributeValues;for(let B in O){let X=O[B];if(X.location>=0){let W=Y[B];if(W===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(W=N.instanceColor)),W!==void 0){let J=W.normalized,ue=W.itemSize,be=e.get(W);if(be===void 0)continue;let $=be.buffer,de=be.type,se=be.bytesPerElement,he=de===i.INT||de===i.UNSIGNED_INT||W.gpuType===gu;if(W.isInterleavedBufferAttribute){let fe=W.data,Ce=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Te=W.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Se=0;Se<X.locationSize;Se++)g(X.location+Se,fe.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Se=0;Se<X.locationSize;Se++)m(X.location+Se);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Se=0;Se<X.locationSize;Se++)_(X.location+Se,ue/X.locationSize,de,J,Ce*se,(Te+ue/X.locationSize*Se)*se,he)}else{if(W.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)g(X.location+fe,W.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<X.locationSize;fe++)m(X.location+fe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let fe=0;fe<X.locationSize;fe++)_(X.location+fe,ue/X.locationSize,de,J,ue*se,ue/X.locationSize*fe*se,he)}}else if(P!==void 0){let J=P[B];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(X.location,J);break;case 3:i.vertexAttrib3fv(X.location,J);break;case 4:i.vertexAttrib4fv(X.location,J);break;default:i.vertexAttrib1fv(X.location,J)}}}}x()}function T(){C();for(let N in n){let G=n[N];for(let D in G){let V=G[D];for(let Y in V){let O=V[Y];for(let P in O)u(O[P].object),delete O[P];delete V[Y]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let G=n[N.id];for(let D in G){let V=G[D];for(let Y in V){let O=V[Y];for(let P in O)u(O[P].object),delete O[P];delete V[Y]}}delete n[N.id]}function v(N){for(let G in n){let D=n[G];for(let V in D){let Y=D[V];if(Y[N.id]===void 0)continue;let O=Y[N.id];for(let P in O)u(O[P].object),delete O[P];delete Y[N.id]}}}function w(N){for(let G in n){let D=n[G],V=N.isInstancedMesh===!0?N.id:0,Y=D[V];if(Y!==void 0){for(let O in Y){let P=Y[O];for(let B in P)u(P[B].object),delete P[B];delete Y[O]}delete D[V],Object.keys(D).length===0&&delete n[G]}}}function C(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:b,enableAttribute:m,disableUnusedAttributes:x}}function Ey(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Ry(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Di&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let w=v===Kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ui&&v!==ii&&!w&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ge("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,maxSamples:T,samples:S}}function Cy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vi,o=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let x=r?0:n,_=x*4,y=g.clippingState||null;c.value=y,y=u(p,d,_,f);for(let T=0;T!==_;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let g=f+b*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,y=f;_!==b;++_,y+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var fg=256,Py=3,Iy=20,Dg=256,Ng=16,Ly=3,Dy=new L,Ny=new Ie,Qa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ah(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(Ny));let m=new qa(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fg,Pc(e))}_fromTexture(e,t){e.mapping===Os||e.mapping===ir?this._setSize(e.image.length===0?fg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oh(e,!1,!1),n=Math.log2(e)-Py;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Fy(),this._integrationMaterial=Uy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Ng);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ly)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Dg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Oy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Fy(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dg}u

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
	`)}function Uy(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ng}},`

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
	`)}function Oy(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Iy}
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
	`)}function By(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===kr||f===yc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new Dc(p.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===kr||f===yc,b=f===Os||f===ir;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Qa(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return p&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new Qa(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===kr?d.mapping=Os:f===yc&&(d.mapping=ir),d}function c(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function zy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pi("WebGLRenderer: "+n+" extension not supported."),s}}}function ky(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function h(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=b!==null?b.count:m.count-1,_=m.count>=65535?Ia:Pa,y=new _(Math.ceil(x/3)*6,1),T=y.array;if(b!==null){let v=b.array;g=b.version;for(let w=0,C=0;w<x;w+=3){let R=v[w+0],N=v[w+1],G=v[w+2];T[C++]=R,T[C++]=N,T[C++]=N,T[C++]=G,T[C++]=G,T[C++]=R}}else{g=m.version;for(let v=0,w=0;v<x;v+=3){let C=v+0,R=v+1,N=v+2;T[w++]=C,T[w++]=R,T[w++]=R,T[w++]=N,T[w++]=N,T[w++]=C}}y.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,y)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function Gy(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Vy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Hy(i,e,t){let n=new WeakMap,s=new bt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let C=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*T*4*h),v=new qo(S,y,T,h);v.type=ii,v.needsUpdate=!0;let w=_*4;for(let R=0;R<h;R++){let N=m[R],G=g[R],D=x[R],V=y*T*4*R;for(let Y=0;Y<N.count;Y++){let O=Y*w;f===!0&&(s.fromBufferAttribute(N,Y),S[V+O+0]=s.x,S[V+O+1]=s.y,S[V+O+2]=s.z,S[V+O+3]=0),p===!0&&(s.fromBufferAttribute(G,Y),S[V+O+4]=s.x,S[V+O+5]=s.y,S[V+O+6]=s.z,S[V+O+7]=0),b===!0&&(s.fromBufferAttribute(D,Y),S[V+O+8]=s.x,S[V+O+9]=s.y,S[V+O+10]=s.z,S[V+O+11]=D.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new Me(y,T)},n.set(o,d),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Wy(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var qy={[Nd]:"LINEAR_TONE_MAPPING",[Fd]:"REINHARD_TONE_MAPPING",[Ud]:"CINEON_TONE_MAPPING",[Od]:"ACES_FILMIC_TONE_MAPPING",[zd]:"AGX_TONE_MAPPING",[kd]:"NEUTRAL_TONE_MAPPING",[Bd]:"CUSTOM_TONE_MAPPING"};function Xy(i,e,t,n,s,r){let a=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new St;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));let h=new ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ve(u,h),f=new Fs(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,x=null,_=[],y=!1,T=performance.now();this.setSize=function(S,v){a.setSize(S,v),o!==null&&o.setSize(S,v),c!==null&&c.setSize(S,v);for(let w=0;w<_.length;w++){let C=_[w];C.setSize&&C.setSize(S,v)}},this.setEffects=function(S){_=S,y=_.length>0&&_[0].isRenderPass===!0;let v=a.width,w=a.height;_.length>0&&o===null&&(o=new xn(v,w,{type:Kn,depthBuffer:!1,stencilBuffer:!1}),c=new xn(v,w,{type:Kn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&_.some(R=>R.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&l===null&&(l=new Ki(v,w),r===!0&&(l.format=ls,l.type=Gr)),a.dispose(),a.depthTexture=C?l:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let R=0;R<_.length;R++){let N=_[R];N.setSize&&N.setSize(v,w),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(S,v){if(m||S.toneMapping===Li&&_.length===0)return!1;if(x=v,v!==null){let w=v.width,C=v.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Li,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,m=!0;let v=performance.now(),w=(v-T)/1e3;T=v;let C=a,R=o;for(let N=0;N<_.length;N++){let G=_[N];G.enabled!==!1&&(G.render(S,R,C,w),G.needsSwap!==!1&&(C=R,R=R===o?c:o))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,h.defines={},dt.getTransfer(p)===zt&&(h.defines.SRGB_TRANSFER="");let N=qy[b];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(x),S.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var Fg=new An,Ug=new Ki(1,1),Og=new ec(1),Bg=new qo,zg=new $l,kg=new Qo,pg=[],mg=[],gg=new Float32Array(16),bg=new Float32Array(9),xg=new Float32Array(4);function to(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pg[s];if(r===void 0&&(r=new Float32Array(s),pg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lh(i,e){let t=mg[e];t===void 0&&(t=new Int32Array(e),mg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function jy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Rn(t,e)}}function Yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Rn(t,e)}}function Jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Rn(t,e)}}function $y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(En(t,n))return;xg.set(n),i.uniformMatrix2fv(this.addr,!1,xg),Rn(t,n)}}function Zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(En(t,n))return;bg.set(n),i.uniformMatrix3fv(this.addr,!1,bg),Rn(t,n)}}function Qy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(En(t,n))return;gg.set(n),i.uniformMatrix4fv(this.addr,!1,gg),Rn(t,n)}}function e1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function t1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Rn(t,e)}}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Rn(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Rn(t,e)}}function s1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function r1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Rn(t,e)}}function a1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Rn(t,e)}}function o1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Rn(t,e)}}function uh(i){return i.version===0&&(i.compareFunction=$d,i.needsUpdate=!0),i}function c1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uh(Ug):r=Fg,t.setTexture2D(e||r,s)}function l1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||zg,s)}function u1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uh(Og):r=kg,t.setTextureCube(e||r,s)}function h1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Bg,s)}function d1(i){switch(i){case 5126:return jy;case 35664:return Ky;case 35665:return Yy;case 35666:return Jy;case 35674:return $y;case 35675:return Zy;case 35676:return Qy;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return i1;case 5125:return s1;case 36294:return r1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return h1}}function f1(i,e){i.uniform1fv(this.addr,e)}function p1(i,e){let t=to(e,this.size,2);i.uniform2fv(this.addr,t)}function m1(i,e){let t=to(e,this.size,3);i.uniform3fv(this.addr,t)}function g1(i,e){let t=to(e,this.size,4);i.uniform4fv(this.addr,t)}function b1(i,e){let t=to(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function x1(i,e){let t=to(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function v1(i,e){let t=to(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _1(i,e){i.uniform1iv(this.addr,e)}function y1(i,e){i.uniform2iv(this.addr,e)}function M1(i,e){i.uniform3iv(this.addr,e)}function S1(i,e){i.uniform4iv(this.addr,e)}function w1(i,e){i.uniform1uiv(this.addr,e)}function T1(i,e){i.uniform2uiv(this.addr,e)}function A1(i,e){i.uniform3uiv(this.addr,e)}function E1(i,e){i.uniform4uiv(this.addr,e)}function R1(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uh(Ug):a=Fg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function C1(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||zg,r[a])}function P1(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uh(Og):a=kg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function I1(i,e,t){let n=this.cache,s=e.length,r=lh(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Rn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Bg,r[a])}function L1(i){switch(i){case 5126:return f1;case 35664:return p1;case 35665:return m1;case 35666:return g1;case 35674:return b1;case 35675:return x1;case 35676:return v1;case 5124:case 35670:return _1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return w1;case 36294:return T1;case 36295:return A1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return R1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return I1}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=d1(t.type)}},ff=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}},pf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},lf=/(\w+)(\])?(\[|\.)?/g;function vg(i,e){i.seq.push(e),i.map[e.id]=e}function D1(i,e,t){let n=i.name,s=n.length;for(lf.lastIndex=0;;){let r=lf.exec(n),a=lf.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){vg(t,l===void 0?new df(o,i,e):new ff(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new pf(o),vg(t,h)),t=h}}}var Za=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);D1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function _g(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var N1=37297,F1=0;function U1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yg=new nt;function O1(i){dt._getMatrix(yg,dt.workingColorSpace,i);let e=`mat3( ${yg.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case Ho:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Mg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U1(i.getShaderSource(e),o)}else return r}function B1(i,e){let t=O1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z1={[Nd]:"Linear",[Fd]:"Reinhard",[Ud]:"Cineon",[Od]:"ACESFilmic",[zd]:"AgX",[kd]:"Neutral",[Bd]:"Custom"};function k1(i,e){let t=z1[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var rh=new L;function G1(){dt.getLuminanceCoefficients(rh);let i=rh.x.toFixed(4),e=rh.y.toFixed(4),t=rh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lc).join(`
`)}function H1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function W1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Lc(i){return i!==""}function Sg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var q1=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(q1,X1)}function X1(i,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(t)}var j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tg(i){return i.replace(j1,K1)}function K1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ag(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Y1={[Or]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function J1(i){return Y1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $1={[ir]:"ENVMAP_MODE_REFRACTION"};function Z1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Q1={[Dd]:"ENVMAP_BLENDING_MULTIPLY",[Om]:"ENVMAP_BLENDING_MIX",[Bm]:"ENVMAP_BLENDING_ADD"};function eM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Q1[i.combine]||"ENVMAP_BLENDING_NONE"}function tM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=J1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Z1(t),h=eM(t),d=V1(t),f=H1(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lc).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Lc).join(`
`),m.length>0&&(m+=`
`)):(b=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lc).join(`
`),m=[Ag(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?ht.tonemapping_pars_fragment:"",t.toneMapping!==Li?k1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,B1("linearToOutputTexel",t.outputColorSpace),G1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lc).join(`
`)),a=mf(a),a=Sg(a,t),a=wg(a,t),o=mf(o),o=Sg(o,t),o=wg(o,t),a=Tg(a),o=Tg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+b+a,_=g+m+o,y=_g(s,s.VERTEX_SHADER,x),T=_g(s,s.FRAGMENT_SHADER,_);s.attachShader(p,y),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",G=s.getShaderInfoLog(y)||"",D=s.getShaderInfoLog(T)||"",V=N.trim(),Y=G.trim(),O=D.trim(),P=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,T);else{let X=Mg(s,y,"vertex"),W=Mg(s,T,"fragment");Ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+X+`
`+W)}else V!==""?Ge("WebGLProgram: Program Info Log:",V):(Y===""||O==="")&&(B=!1);B&&(R.diagnostics={runnable:P,programLog:V,vertexShader:{log:Y,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(y),s.deleteShader(T),v=new Za(s,p),w=W1(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,N1)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=F1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var nM=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bf(e),t.set(e,n)),n}},bf=class{constructor(e){this.id=nM++,this.code=e,this.usedTimes=0}};function iM(i){return i===sr||i===Ec||i===Rc}function sM(i,e,t,n,s,r){let a=new Xo,o=new gf,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,w,C,R,N,G){let D=R.fog,V=N.geometry,Y=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,P=e.get(v.envMap||Y,O),B=d[v.type],X=n.precision;v.precision!==null&&(X=n.getMaxPrecision(v.precision),X!==v.precision&&Ge("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));let W=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=W!==void 0?W.length:0,ue=0;V.morphAttributes.position!==void 0&&(ue=1),V.morphAttributes.normal!==void 0&&(ue=2),V.morphAttributes.color!==void 0&&(ue=3);let be,$,de,se;if(B){let xe=hs[B];be=xe.vertexShader,$=xe.fragmentShader}else{be=v.vertexShader,$=v.fragmentShader;let xe=o.getVertexShaderStage(v),Fe=o.getFragmentShaderStage(v);o.update(v,xe,Fe),de=xe.id,se=Fe.id}let he=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),Ce=N.isInstancedMesh===!0,Te=N.isBatchedMesh===!0,Se=!!v.map,Ne=!!v.matcap,Xe=!!P,Ke=Xe&&P.isPMREMTexture===!0,Ut=!!v.aoMap,Vt=!!v.lightMap,qt=!!v.bumpMap&&v.wireframe===!1,yt=!!v.normalMap,pn=!!v.displacementMap,Lt=!!v.emissiveMap,mn=!!v.metalnessMap,ln=!!v.roughnessMap,Ot=v.anisotropy>0,k=v.clearcoat>0,Mn=v.diffuseRoughness>0,Tt=v.dispersion>0,it=v.retroreflectivity>0,ve=v.iridescence>0,Gt=v.sheen>0,F=v.transmission>0,ae=Ot&&!!v.anisotropyMap,A=k&&!!v.clearcoatMap,M=k&&!!v.clearcoatNormalMap,U=k&&!!v.clearcoatRoughnessMap,j=Mn&&!!v.diffuseRoughnessMap,q=ve&&!!v.iridescenceMap,K=ve&&!!v.iridescenceThicknessMap,ne=Gt&&!!v.sheenColorMap,H=Gt&&!!v.sheenRoughnessMap,Q=!!v.specularMap,oe=!!v.specularColorMap,_e=!!v.specularIntensityMap,I=F&&!!v.transmissionMap,re=F&&!!v.thicknessMap,ce=!!v.gradientMap,pe=!!v.alphaMap,ge=v.alphaTest>0,ye=!!v.alphaHash,Pe=!!v.extensions,me=Li;v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(me=i.toneMapping);let We=Ke?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ae={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:be,fragmentShader:$,defines:v.defines,customVertexShaderID:de,customFragmentShaderID:se,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:Te,batchingColor:Te&&N._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&N.instanceColor!==null,instancingMorph:Ce&&N.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Se,matcap:Ne,envMap:Xe,envMapMode:Xe&&P.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?We.length-1:null,envMapSize:Ke?We[0].width:null,aoMap:Ut,lightMap:Vt,bumpMap:qt,normalMap:yt,displacementMap:pn,emissiveMap:Lt,normalMapObjectSpace:yt&&v.normalMapType===qm,normalMapTangentSpace:yt&&v.normalMapType===eh,packedNormalMap:yt&&v.normalMapType===eh&&iM(v.normalMap.format),metalnessMap:mn,roughnessMap:ln,anisotropy:Ot,anisotropyMap:ae,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:M,clearcoatRoughnessMap:U,diffuseRoughness:Mn,diffuseRoughnessMap:j,dispersion:Tt,retroreflection:it,iridescence:ve,iridescenceMap:q,iridescenceThicknessMap:K,sheen:Gt,sheenColorMap:ne,sheenRoughnessMap:H,specularMap:Q,specularColorMap:oe,specularIntensityMap:_e,transmission:F,transmissionMap:I,thicknessMap:re,gradientMap:ce,opaque:v.transparent===!1&&v.blending===Ka&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:ge,alphaHash:ye,combine:v.combine,mapUv:Se&&f(v.map.channel),aoMapUv:Ut&&f(v.aoMap.channel),lightMapUv:Vt&&f(v.lightMap.channel),bumpMapUv:qt&&f(v.bumpMap.channel),normalMapUv:yt&&f(v.normalMap.channel),displacementMapUv:pn&&f(v.displacementMap.channel),emissiveMapUv:Lt&&f(v.emissiveMap.channel),metalnessMapUv:mn&&f(v.metalnessMap.channel),roughnessMapUv:ln&&f(v.roughnessMap.channel),anisotropyMapUv:ae&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:q&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:K&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:H&&f(v.sheenRoughnessMap.channel),specularMapUv:Q&&f(v.specularMap.channel),specularColorMapUv:oe&&f(v.specularColorMap.channel),specularIntensityMapUv:_e&&f(v.specularIntensityMap.channel),transmissionMapUv:I&&f(v.transmissionMap.channel),thicknessMapUv:re&&f(v.thicknessMap.channel),alphaMapUv:pe&&f(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(yt||Ot),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Se||pe),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&yt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(xe=>xe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Se&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===zt,decodeVideoTextureEmissive:Lt&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ft,flipSided:v.side===Gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&v.extensions.multiDraw===!0||Te)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ae.vertexUv1s=c.has(1),Ae.vertexUv2s=c.has(2),Ae.vertexUv3s=c.has(3),c.clear(),Ae}function b(v){let w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)w.push(C),w.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(m(w,v),g(w,v)),w.push(v.customProgramCacheKey),w.join()}function m(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function g(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let w=d[v.type],C;if(w){let R=hs[w];C=cg.clone(R.uniforms)}else C=v.uniforms;return C}function _(v,w){let C=u.get(w);return C!==void 0?++C.usedTimes:(C=new tM(i,w,v,s),l.push(C),u.set(w,C)),C}function y(v){if(--v.usedTimes===0){let w=l.indexOf(v);l[w]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:x,acquireProgram:_,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:S}}function rM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function aM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Eg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Rg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=b,x.renderOrder=d.renderOrder,x.z=m,x.group=g),e++,x}function c(d,f,p,b,m,g,x){x.reversedDepth===!0&&(m=-m);let _=o(d,f,p,b,m,g);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function l(d,f,p,b,m,g){let x=o(d,f,p,b,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function u(d,f){t.length>1&&t.sort(d||aM),n.length>1&&n.sort(f||Eg),s.length>1&&s.sort(f||Eg)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function oM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Rg,i.set(n,[a])):s>=r.length?(a=new Rg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Ie};break;case"SpotLight":t={position:new L,direction:new L,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function lM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var uM=0;function hM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function dM(i){let e=new cM,t=lM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new Je,a=new Je;function o(l){let u=0,h=0,d=0,f=0,p=0,b=0,m=0,g=0,x=0,_=0,y=0,T=0,S=0,v=0,w=0,C=0;l.sort(hM);for(let N=0,G=l.length;N<G;N++){let D=l[N],V=D.color,Y=D.intensity,O=D.distance,P=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===sr?P=D.shadow.map.texture:P=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=V.r*Y,h+=V.g*Y,d+=V.b*Y;else if(D.isSunLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,W=t.get(D);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=P;let J=X.getViewportCount();for(let ue=0;ue<J;ue++)n.sunShadowMatrix[b+ue]=X.getMatrix(ue),n.sunShadowCascade[b+ue]=X._cascadeData[ue];b+=J,p++}n.sun[f]=B,f++}else if(D.isDirectionalLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let X=D.shadow,W=t.get(D);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=B,m++}else if(D.isSpotLight){let B=e.get(D);B.position.setFromMatrixPosition(D.matrixWorld),B.color.copy(V).multiplyScalar(Y),B.distance=O,B.coneCos=Math.cos(D.angle),B.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),B.decay=D.decay,n.spot[x]=B;let X=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,X.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[x]=X.matrix,D.castShadow){let W=t.get(D);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=P,v++}x++}else if(D.isRectAreaLight){let B=e.get(D);B.color.copy(V).multiplyScalar(Y),B.halfWidth.set(D.width*.5,0,0),B.halfHeight.set(0,D.height*.5,0),n.rectArea[_]=B,_++}else if(D.isPointLight){let B=e.get(D);if(B.color.copy(D.color).multiplyScalar(D.intensity),B.distance=D.distance,B.decay=D.decay,D.castShadow){let X=D.shadow,W=t.get(D);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=B,g++}else if(D.isHemisphereLight){let B=e.get(D);B.skyColor.copy(D.color).multiplyScalar(Y),B.groundColor.copy(D.groundColor).multiplyScalar(Y),n.hemi[y]=B,y++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==_||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=x,n.rectArea.length=_,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=x,R.rectAreaLength=_,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=w,n.version=uM++)}function c(l,u){let h=0,d=0,f=0,p=0,b=0,m=0,g=u.matrixWorldInverse;for(let x=0,_=l.length;x<_;x++){let y=l[x];if(y.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),h++}else if(y.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Cg(i){let e=new dM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function fM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Cg(i),e.set(s,[o])):r>=a.length?(o=new Cg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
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
}`,gM=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],bM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Pg=new Je,Ic=new L,uf=new L;function xM(i,e,t){let n=new Zs,s=new Me,r=new Me,a=new bt,o=new ka,c=new au,l={},u=t.maxTextureSize,h={[os]:Gn,[Gn]:os,[Ft]:Ft},d=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new Pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ve(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Or;let g=this.type;this.render=function(S,v,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===xm&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Or);let C=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Br),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=g!==this.type;D&&v.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Y=>Y.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Y=S.length;V<Y;V++){let O=S[V],P=O.shadow;if(P===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let B=P.getFrameExtents();s.multiply(B),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/B.x),s.x=r.x*B.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/B.y),s.y=r.y*B.y,P.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=X,P.map===null||D===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===ja){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new xn(s.x,s.y,{format:sr,type:Kn,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),P.map.texture.name=O.name+".shadowMap",P.map.depthTexture=new Ki(s.x,s.y,ii),P.map.depthTexture.name=O.name+".shadowMapDepth",P.map.depthTexture.format=Ii,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Kt,P.map.depthTexture.magFilter=Kt}else O.isPointLight?(P.map=new Dc(s.x),P.map.depthTexture=new ec(s.x,Mi)):(P.map=new xn(s.x,s.y),P.map.depthTexture=new Ki(s.x,s.y,Mi)),P.map.depthTexture.name=O.name+".shadowMap",P.map.depthTexture.format=Ii,this.type===Or?(P.map.depthTexture.compareFunction=X?Jd:Yd,P.map.depthTexture.minFilter=Tn,P.map.depthTexture.magFilter=Tn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Kt,P.map.depthTexture.magFilter=Kt);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let W=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();O.isPointLight!==!0&&P.updateMatrices(O,w);let J=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let ue=0;ue<W;ue++){let be=P.getCamera(ue);if(O.isPointLight){let $=P.camera,de=P.matrix,se=O.distance||$.far;se!==$.far&&($.far=se,$.updateProjectionMatrix()),Ic.setFromMatrixPosition(O.matrixWorld),$.position.copy(Ic),uf.copy($.position),uf.add(gM[ue]),$.up.copy(bM[ue]),$.lookAt(uf),$.updateMatrixWorld(),de.makeTranslation(-Ic.x,-Ic.y,-Ic.z),Pg.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Pg,$.coordinateSystem,$.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(P.map),i.clear());let $=P.getViewport(ue);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),G.viewport(a)}n=P.getFrustum(ue),y(v,w,be,O,J,this.type)}P.isPointLightShadow!==!0&&this.type===ja&&x(P,w),P.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,R,N)};function x(S,v){let w=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(s.x,s.y,{format:sr,type:Kn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,w,d,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,w,f,b,null)}function _(S,v,w,C){let R=null,N=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=w.isPointLight===!0?c:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=R.uuid,D=v.uuid,V=l[G];V===void 0&&(V={},l[G]=V);let Y=V[D];Y===void 0&&(Y=R.clone(),V[D]=Y,v.addEventListener("dispose",T)),R=Y}if(R.visible=v.visible,R.wireframe=v.wireframe,C===ja?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:h[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=w}return R}function y(S,v,w,C,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===ja)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let V=e.update(S),Y=S.material;if(Array.isArray(Y)){let O=V.groups;for(let P=0,B=O.length;P<B;P++){let X=O[P],W=Y[X.materialIndex];if(W&&W.visible){let J=_(S,W,C,N);S.onBeforeShadow(i,S,v,w,V,J,X),i.renderBufferDirect(w,null,V,J,S,X),S.onAfterShadow(i,S,v,w,V,J,X)}}}else if(Y.visible){let O=_(S,Y,C,N);S.onBeforeShadow(i,S,v,w,V,O,null),i.renderBufferDirect(w,null,V,O,S,null),S.onAfterShadow(i,S,v,w,V,O,null)}}let D=S.children;for(let V=0,Y=D.length;V<Y;V++)y(D[V],v,w,C,R,N)}function T(S){S.target.removeEventListener("dispose",T);for(let w in l){let C=l[w],R=S.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function vM(i,e){function t(){let I=!1,re=new bt,ce=null,pe=new bt(0,0,0,0);return{setMask:function(ge){ce!==ge&&!I&&(i.colorMask(ge,ge,ge,ge),ce=ge)},setLocked:function(ge){I=ge},setClear:function(ge,ye,Pe,me,We){We===!0&&(ge*=me,ye*=me,Pe*=me),re.set(ge,ye,Pe,me),pe.equals(re)===!1&&(i.clearColor(ge,ye,Pe,me),pe.copy(re))},reset:function(){I=!1,ce=null,pe.set(-1,0,0,0)}}}function n(){let I=!1,re=!1,ce=null,pe=null,ge=null;return{setReversed:function(ye){if(re!==ye){let Pe=e.get("EXT_clip_control");ye?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),re=ye;let me=ge;ge=null,this.setClear(me)}},getReversed:function(){return re},setTest:function(ye){ye?fe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(ye){ce!==ye&&!I&&(i.depthMask(ye),ce=ye)},setFunc:function(ye){if(re&&(ye=tg[ye]),pe!==ye){switch(ye){case Vl:i.depthFunc(i.NEVER);break;case Hl:i.depthFunc(i.ALWAYS);break;case Wl:i.depthFunc(i.LESS);break;case ya:i.depthFunc(i.LEQUAL);break;case ql:i.depthFunc(i.EQUAL);break;case Xl:i.depthFunc(i.GEQUAL);break;case jl:i.depthFunc(i.GREATER);break;case Kl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=ye}},setLocked:function(ye){I=ye},setClear:function(ye){ge!==ye&&(ge=ye,re&&(ye=1-ye),i.clearDepth(ye))},reset:function(){I=!1,ce=null,pe=null,ge=null,re=!1}}}function s(){let I=!1,re=null,ce=null,pe=null,ge=null,ye=null,Pe=null,me=null,We=null;return{setTest:function(Ae){I||(Ae?fe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(Ae){re!==Ae&&!I&&(i.stencilMask(Ae),re=Ae)},setFunc:function(Ae,xe,Fe){(ce!==Ae||pe!==xe||ge!==Fe)&&(i.stencilFunc(Ae,xe,Fe),ce=Ae,pe=xe,ge=Fe)},setOp:function(Ae,xe,Fe){(ye!==Ae||Pe!==xe||me!==Fe)&&(i.stencilOp(Ae,xe,Fe),ye=Ae,Pe=xe,me=Fe)},setLocked:function(Ae){I=Ae},setClear:function(Ae){We!==Ae&&(i.clearStencil(Ae),We=Ae)},reset:function(){I=!1,re=null,ce=null,pe=null,ge=null,ye=null,Pe=null,me=null,We=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,x=null,_=null,y=null,T=null,S=null,v=null,w=new Ie(0,0,0),C=0,R=!1,N=null,G=null,D=null,V=null,Y=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(X)[1]),P=B>=1):X.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),P=B>=2);let W=null,J={},ue=i.getParameter(i.SCISSOR_BOX),be=i.getParameter(i.VIEWPORT),$=new bt().fromArray(ue),de=new bt().fromArray(be);function se(I,re,ce,pe){let ge=new Uint8Array(4),ye=i.createTexture();i.bindTexture(I,ye),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ce;Pe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(re+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return ye}let he={};he[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),a.setFunc(ya),yt(!1),pn(Rd),fe(i.CULL_FACE),Vt(Br);function fe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function Ce(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Te(I,re){return I===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===re&&d[i.READ_FRAMEBUFFER]===re?!1:(i.bindFramebuffer(i.FRAMEBUFFER,re),d[i.DRAW_FRAMEBUFFER]=re,d[i.READ_FRAMEBUFFER]=re,!0):d[I]===re?!1:(i.bindFramebuffer(I,re),d[I]=re,!0)}function Se(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),d[I]||null}function Ne(I,re){let ce=p,pe=!1;if(I){ce=f.get(re),ce===void 0&&(ce=[],f.set(re,ce));let ge=I.textures;if(ce.length!==ge.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Pe=ge.length;ye<Pe;ye++)ce[ye]=i.COLOR_ATTACHMENT0+ye;ce.length=ge.length,pe=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,pe=!0);pe&&i.drawBuffers(ce)}function Xe(I){return b!==I?(i.useProgram(I),b=I,!0):!1}let Ke={[zr]:i.FUNC_ADD,[_m]:i.FUNC_SUBTRACT,[ym]:i.FUNC_REVERSE_SUBTRACT};Ke[Mm]=i.MIN,Ke[Sm]=i.MAX;let Ut={[wm]:i.ZERO,[Tm]:i.ONE,[Am]:i.SRC_COLOR,[Id]:i.SRC_ALPHA,[Lm]:i.SRC_ALPHA_SATURATE,[Pm]:i.DST_COLOR,[Rm]:i.DST_ALPHA,[Em]:i.ONE_MINUS_SRC_COLOR,[Ld]:i.ONE_MINUS_SRC_ALPHA,[Im]:i.ONE_MINUS_DST_COLOR,[Cm]:i.ONE_MINUS_DST_ALPHA,[Dm]:i.CONSTANT_COLOR,[Nm]:i.ONE_MINUS_CONSTANT_COLOR,[Fm]:i.CONSTANT_ALPHA,[Um]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(I,re,ce,pe,ge,ye,Pe,me,We,Ae){if(I===Br){m===!0&&(Ce(i.BLEND),m=!1);return}if(m===!1&&(fe(i.BLEND),m=!0),I!==vm){if(I!==g||Ae!==R){if((x!==zr||T!==zr)&&(i.blendEquation(i.FUNC_ADD),x=zr,T=zr),Ae)switch(I){case Ka:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFunc(i.ONE,i.ONE);break;case Cd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ye("WebGLState: Invalid blending: ",I);break}else switch(I){case Ka:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _c:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cd:Ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:Ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ye("WebGLState: Invalid blending: ",I);break}_=null,y=null,S=null,v=null,w.set(0,0,0),C=0,g=I,R=Ae}return}ge=ge||re,ye=ye||ce,Pe=Pe||pe,(re!==x||ge!==T)&&(i.blendEquationSeparate(Ke[re],Ke[ge]),x=re,T=ge),(ce!==_||pe!==y||ye!==S||Pe!==v)&&(i.blendFuncSeparate(Ut[ce],Ut[pe],Ut[ye],Ut[Pe]),_=ce,y=pe,S=ye,v=Pe),(me.equals(w)===!1||We!==C)&&(i.blendColor(me.r,me.g,me.b,We),w.copy(me),C=We),g=I,R=!1}function qt(I,re){I.side===Ft?Ce(i.CULL_FACE):fe(i.CULL_FACE);let ce=I.side===Gn;re&&(ce=!ce),yt(ce),I.blending===Ka&&I.transparent===!1?Vt(Br):Vt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),mn(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(I){N!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),N=I)}function pn(I){I!==gm?(fe(i.CULL_FACE),I!==G&&(I===Rd?i.cullFace(i.BACK):I===bm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),G=I}function Lt(I){I!==D&&(P&&i.lineWidth(I),D=I)}function mn(I,re,ce){I?(fe(i.POLYGON_OFFSET_FILL),(V!==re||Y!==ce)&&(V=re,Y=ce,a.getReversed()&&(re=-re,ce=-ce),i.polygonOffset(re,ce))):Ce(i.POLYGON_OFFSET_FILL)}function ln(I){I?fe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function Ot(I){I===void 0&&(I=i.TEXTURE0+O-1),W!==I&&(i.activeTexture(I),W=I)}function k(I,re,ce){ce===void 0&&(W===null?ce=i.TEXTURE0+O-1:ce=W);let pe=J[ce];pe===void 0&&(pe={type:void 0,texture:void 0},J[ce]=pe),(pe.type!==I||pe.texture!==re)&&(W!==ce&&(i.activeTexture(ce),W=ce),i.bindTexture(I,re||he[I]),pe.type=I,pe.texture=re)}function Mn(){let I=J[W];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function ve(){try{i.texSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function F(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function ae(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function A(){try{i.texStorage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function M(){try{i.texStorage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function U(){try{i.texImage2D(...arguments)}catch(I){Ye("WebGLState:",I)}}function j(){try{i.texImage3D(...arguments)}catch(I){Ye("WebGLState:",I)}}function q(I){return h[I]!==void 0?h[I]:i.getParameter(I)}function K(I,re){h[I]!==re&&(i.pixelStorei(I,re),h[I]=re)}function ne(I){$.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),$.copy(I))}function H(I){de.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),de.copy(I))}function Q(I,re){let ce=l.get(re);ce===void 0&&(ce=new WeakMap,l.set(re,ce));let pe=ce.get(I);pe===void 0&&(pe=i.getUniformBlockIndex(re,I.name),i.uniformBlockBinding(re,pe,pe),ce.set(I,pe))}function oe(I,re,ce){let ge=l.get(re).get(I);c[ge]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ce),c[ge]=ce)}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,J={},d={},c={},f=new WeakMap,p=[],b=null,m=!1,g=null,x=null,_=null,y=null,T=null,S=null,v=null,w=new Ie(0,0,0),C=0,R=!1,N=null,G=null,D=null,V=null,Y=null,$.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Ce,bindFramebuffer:Te,getBoundFramebuffer:Se,drawBuffers:Ne,useProgram:Xe,setBlending:Vt,setMaterial:qt,setFlipSided:yt,setCullFace:pn,setLineWidth:Lt,setPolygonOffset:mn,setScissorTest:ln,activeTexture:Ot,bindTexture:k,unbindTexture:Mn,compressedTexImage2D:Tt,compressedTexImage3D:it,texImage2D:U,texImage3D:j,pixelStorei:K,getParameter:q,updateUBOMapping:Q,uniformBlockBinding:oe,texStorage2D:A,texStorage3D:M,texSubImage2D:ve,texSubImage3D:Gt,compressedTexSubImage2D:F,compressedTexSubImage3D:ae,scissor:ne,viewport:H,reset:_e}}function _M(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):wa("canvas")}function x(A,M,U){let j=1,q=ae(A);if((q.width>U||q.height>U)&&(j=U/Math.max(q.width,q.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(j*q.width),ne=Math.floor(j*q.height);d===void 0&&(d=g(K,ne));let H=M?g(K,ne):d;return H.width=K,H.height=ne,H.getContext("2d").drawImage(A,0,0,K,ne),Ge("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+K+"x"+ne+")."),H}else return"data"in A&&Ge("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),A;return A}function _(A){return A.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,M,U,j,q,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ne;j&&(ne=e.get("EXT_texture_norm16"),ne||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=M;if(M===i.RED&&(U===i.FLOAT&&(H=i.R32F),U===i.HALF_FLOAT&&(H=i.R16F),U===i.UNSIGNED_BYTE&&(H=i.R8),U===i.UNSIGNED_SHORT&&ne&&(H=ne.R16_EXT),U===i.SHORT&&ne&&(H=ne.R16_SNORM_EXT)),M===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.R8UI),U===i.UNSIGNED_SHORT&&(H=i.R16UI),U===i.UNSIGNED_INT&&(H=i.R32UI),U===i.BYTE&&(H=i.R8I),U===i.SHORT&&(H=i.R16I),U===i.INT&&(H=i.R32I)),M===i.RG&&(U===i.FLOAT&&(H=i.RG32F),U===i.HALF_FLOAT&&(H=i.RG16F),U===i.UNSIGNED_BYTE&&(H=i.RG8),U===i.UNSIGNED_SHORT&&ne&&(H=ne.RG16_EXT),U===i.SHORT&&ne&&(H=ne.RG16_SNORM_EXT)),M===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RG8UI),U===i.UNSIGNED_SHORT&&(H=i.RG16UI),U===i.UNSIGNED_INT&&(H=i.RG32UI),U===i.BYTE&&(H=i.RG8I),U===i.SHORT&&(H=i.RG16I),U===i.INT&&(H=i.RG32I)),M===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RGB8UI),U===i.UNSIGNED_SHORT&&(H=i.RGB16UI),U===i.UNSIGNED_INT&&(H=i.RGB32UI),U===i.BYTE&&(H=i.RGB8I),U===i.SHORT&&(H=i.RGB16I),U===i.INT&&(H=i.RGB32I)),M===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),U===i.UNSIGNED_INT&&(H=i.RGBA32UI),U===i.BYTE&&(H=i.RGBA8I),U===i.SHORT&&(H=i.RGBA16I),U===i.INT&&(H=i.RGBA32I)),M===i.RGB&&(U===i.UNSIGNED_SHORT&&ne&&(H=ne.RGB16_EXT),U===i.SHORT&&ne&&(H=ne.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),M===i.RGBA){let Q=K?Ho:dt.getTransfer(q);U===i.FLOAT&&(H=i.RGBA32F),U===i.HALF_FLOAT&&(H=i.RGBA16F),U===i.UNSIGNED_BYTE&&(H=Q===zt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ne&&(H=ne.RGBA16_EXT),U===i.SHORT&&ne&&(H=ne.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function v(A,M){let U;return A?M===null||M===Mi||M===Gr?U=i.DEPTH24_STENCIL8:M===ii?U=i.DEPTH32F_STENCIL8:M===Ja&&(U=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Mi||M===Gr?U=i.DEPTH_COMPONENT24:M===ii?U=i.DEPTH_COMPONENT32F:M===Ja&&(U=i.DEPTH_COMPONENT16),U}function w(A,M){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Kt&&A.minFilter!==Tn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function C(A){let M=new WeakRef(A);n.get(A).__ref=M,p.add(M),b.register(A,M,M)}function R(A){let M=n.get(A).__ref;M!==void 0&&(p.delete(M),b.unregister(M))}function N(A){D(A.target)}function G(A){V(A.target)}function D(A){A.removeEventListener("dispose",N),R(A),O(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function V(A){A.removeEventListener("dispose",G),R(A),B(A)}function Y(){for(let A of p){let M=A.deref();M!==void 0&&(M.isRenderTarget===!0?V(M):D(M))}p.clear(),h.clear()}function O(A){let M=n.get(A);if(M.__webglInit===void 0)return;let U=A.source,j=f.get(U);if(j){let q=j[M.__cacheKey];q.usedTimes--,q.usedTimes===0&&P(A),Object.keys(j).length===0&&f.delete(U)}n.remove(A)}function P(A){let M=n.get(A);i.deleteTexture(M.__webglTexture);let U=A.source,j=f.get(U);delete j[M.__cacheKey],a.memory.textures--}function B(A){let M=n.get(A);M.__depthDisposeCallback&&M.__depthDisposeCallback();let U=A.depthTexture;if(U&&U.renderTarget===A&&D(U),A.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(M.__webglFramebuffer[q]))for(let K=0;K<M.__webglFramebuffer[q].length;K++)i.deleteFramebuffer(M.__webglFramebuffer[q][K]);else i.deleteFramebuffer(M.__webglFramebuffer[q]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[q])}else{if(Array.isArray(M.__webglFramebuffer))for(let q=0;q<M.__webglFramebuffer.length;q++)i.deleteFramebuffer(M.__webglFramebuffer[q]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let q=0;q<M.__webglColorRenderbuffer.length;q++)M.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[q]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let j=A.textures;for(let q=0,K=j.length;q<K;q++){let ne=n.get(j[q]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(j[q])}n.remove(A)}let X=0;function W(){X=0}function J(){return X}function ue(A){X=A}function be(){let A=X;return A>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,A}function $(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.mipmapsAutoUpdate),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function de(A,M){let U=n.get(A);if(A.isVideoTexture&&Gt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){let j=A.image;if(j===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Vt(U,A,M);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+M)}function se(A,M){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Vt(U,A,M);return}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+M)}function he(A,M){let U=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){Vt(U,A,M);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+M)}function fe(A,M){let U=n.get(A);if(A.version>0&&U.__version!==A.version){qt(U,A,M);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+M)}let Ce={[ei]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Ma]:i.MIRRORED_REPEAT},Te={[Kt]:i.NEAREST,[Ya]:i.NEAREST_MIPMAP_NEAREST,[Mc]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[mu]:i.LINEAR_MIPMAP_NEAREST,[cs]:i.LINEAR_MIPMAP_LINEAR},Se={[jm]:i.NEVER,[$d]:i.ALWAYS,[Km]:i.LESS,[Yd]:i.LEQUAL,[Ym]:i.EQUAL,[Jd]:i.GEQUAL,[Jm]:i.GREATER,[$m]:i.NOTEQUAL};function Ne(A,M){let U=M.magFilter,j=M.minFilter;if(M.type===ii&&M.format!==Ii&&M.format!==ls&&e.has("OES_texture_float_linear")===!1&&((U!==Kt||j!==Kt&&j!==Ya)&&Pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=Kt,j=j!==Kt&&j!==Tn&&M.mipmaps.length>0?Ya:Kt),i.texParameteri(A,i.TEXTURE_WRAP_S,Ce[M.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ce[M.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ce[M.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Te[U]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Te[j]),M.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,Se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Kt||M.minFilter!==Mc&&M.minFilter!==cs||M.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Xe(A,M){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",N),C(M));let j=M.source,q=f.get(j);q===void 0&&(q={},f.set(j,q));let K=$(M);if(K!==A.__cacheKey){q[K]===void 0&&(q[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),q[K].usedTimes++;let ne=q[A.__cacheKey];ne!==void 0&&(q[A.__cacheKey].usedTimes--,ne.usedTimes===0&&P(M)),A.__cacheKey=K,A.__webglTexture=q[K].texture}return U}function Ke(A,M,U){return Math.floor(Math.floor(A/U)/M)}function Ut(A,M,U,j){let K=A.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,U,j,M.data);else{K.sort((_e,I)=>_e.start-I.start);let ne=0;for(let _e=1;_e<K.length;_e++){let I=K[ne],re=K[_e],ce=I.start+I.count,pe=Ke(re.start,M.width,4),ge=Ke(I.start,M.width,4);re.start<=ce+1&&pe===ge&&Ke(re.start+re.count-1,M.width,4)===pe?I.count=Math.max(I.count,re.start+re.count-I.start):(++ne,K[ne]=re)}K.length=ne+1;let H=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let _e=0,I=K.length;_e<I;_e++){let re=K[_e],ce=Math.floor(re.start/4),pe=Math.ceil(re.count/4),ge=ce%M.width,ye=Math.floor(ce/M.width),Pe=pe,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye),t.texSubImage2D(i.TEXTURE_2D,0,ge,ye,Pe,me,U,j,M.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,H),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Vt(A,M,U){let j=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(j=i.TEXTURE_3D);let q=Xe(A,M),K=M.source;t.bindTexture(j,A.__webglTexture,i.TEXTURE0+U);let ne=n.get(K);if(K.version!==ne.__version||q===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let me=dt.getPrimaries(dt.workingColorSpace),We=M.colorSpace===Ni?null:dt.getPrimaries(M.colorSpace),Ae=M.colorSpace===Ni||me===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment);let Q=x(M.image,!1,s.maxTextureSize);Q=F(M,Q);let oe=r.convert(M.format,M.colorSpace),_e=r.convert(M.type),I=S(M.internalFormat,oe,_e,M.normalized,M.colorSpace,M.isVideoTexture);Ne(j,M);let re,ce=M.mipmaps,pe=M.isVideoTexture!==!0,ge=ne.__version===void 0||q===!0,ye=K.dataReady,Pe=w(M,Q);if(M.isDepthTexture)I=v(M.format===ls,M.type),ge&&(pe?t.texStorage2D(i.TEXTURE_2D,1,I,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,oe,_e,null));else if(M.isDataTexture)if(ce.length>0){pe&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,I,ce[0].width,ce[0].height);for(let me=0,We=ce.length;me<We;me++)re=ce[me],pe?ye&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,re.width,re.height,oe,_e,re.data):t.texImage2D(i.TEXTURE_2D,me,I,re.width,re.height,0,oe,_e,re.data);M.generateMipmaps=!1}else pe?(ge&&t.texStorage2D(i.TEXTURE_2D,Pe,I,Q.width,Q.height),ye&&Ut(M,Q,oe,_e)):t.texImage2D(i.TEXTURE_2D,0,I,Q.width,Q.height,0,oe,_e,Q.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,I,ce[0].width,ce[0].height,Q.depth);for(let me=0,We=ce.length;me<We;me++)if(re=ce[me],M.format!==Di)if(oe!==null)if(pe){if(ye)if(M.layerUpdates.size>0){let Ae=cf(re.width,re.height,M.format,M.type);for(let xe of M.layerUpdates){let Fe=re.data.subarray(xe*Ae/re.data.BYTES_PER_ELEMENT,(xe+1)*Ae/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,xe,re.width,re.height,1,oe,Fe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,re.width,re.height,Q.depth,oe,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,I,re.width,re.height,Q.depth,0,re.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?ye&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,re.width,re.height,Q.depth,oe,_e,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,I,re.width,re.height,Q.depth,0,oe,_e,re.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pe&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,I,ce[0].width,ce[0].height);for(let me=0,We=ce.length;me<We;me++)re=ce[me],M.format!==Di?oe!==null?pe?ye&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,re.width,re.height,oe,re.data):t.compressedTexImage2D(i.TEXTURE_2D,me,I,re.width,re.height,0,re.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?ye&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,re.width,re.height,oe,_e,re.data):t.texImage2D(i.TEXTURE_2D,me,I,re.width,re.height,0,oe,_e,re.data)}else if(M.isDataArrayTexture)if(pe){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,I,Q.width,Q.height,Q.depth),ye)if(M.layerUpdates.size>0){let me=cf(Q.width,Q.height,M.format,M.type);for(let We of M.layerUpdates){let Ae=Q.data.subarray(We*me/Q.data.BYTES_PER_ELEMENT,(We+1)*me/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,Q.width,Q.height,1,oe,_e,Ae)}M.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,oe,_e,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,Q.width,Q.height,Q.depth,0,oe,_e,Q.data);else if(M.isData3DTexture)pe?(ge&&t.texStorage3D(i.TEXTURE_3D,Pe,I,Q.width,Q.height,Q.depth),ye&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,oe,_e,Q.data)):t.texImage3D(i.TEXTURE_3D,0,I,Q.width,Q.height,Q.depth,0,oe,_e,Q.data);else if(M.isFramebufferTexture){if(ge)if(pe)t.texStorage2D(i.TEXTURE_2D,Pe,I,Q.width,Q.height);else{let me=Q.width,We=Q.height;for(let Ae=0;Ae<Pe;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,I,me,We,0,oe,_e,null),me>>=1,We>>=1}}else if(M.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==me){me.appendChild(Q),h.add(M),me.onpaint=Fe=>{let Ct=Fe.changedElements;for(let Bt of h)Ct.includes(Bt.image)&&(Bt.needsUpdate=!0)},me.requestPaint();return}let We;try{We=me.getElementImageDefaultSize(Q)}catch(Fe){if(Fe.name!=="InvalidStateError")throw Fe;me.requestPaint();return}let Ae=Math.ceil(We.width),xe=Math.ceil(We.height);if(Ae===0||xe===0)return;(ge||A.__width!==Ae||A.__height!==xe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ae,xe,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ae,A.__height=xe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ae,height:xe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(pe&&ge){let me=ae(ce[0]);t.texStorage2D(i.TEXTURE_2D,Pe,I,me.width,me.height)}for(let me=0,We=ce.length;me<We;me++)re=ce[me],pe?ye&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,oe,_e,re):t.texImage2D(i.TEXTURE_2D,me,I,oe,_e,re);M.generateMipmaps=!1}else if(pe){if(ge){let me=ae(Q);t.texStorage2D(i.TEXTURE_2D,Pe,I,me.width,me.height)}ye&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,_e,Q)}else t.texImage2D(i.TEXTURE_2D,0,I,oe,_e,Q);_(M)&&M.mipmapsAutoUpdate===!0&&y(j),ne.__version=K.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function qt(A,M,U){if(M.image.length!==6)return;let j=Xe(A,M),q=M.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+U);let K=n.get(q);if(q.version!==K.__version||j===!0){t.activeTexture(i.TEXTURE0+U);let ne=dt.getPrimaries(dt.workingColorSpace),H=M.colorSpace===Ni?null:dt.getPrimaries(M.colorSpace),Q=M.colorSpace===Ni||ne===H?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let oe=M.isCompressedTexture||M.image[0].isCompressedTexture,_e=M.image[0]&&M.image[0].isDataTexture,I=[];for(let xe=0;xe<6;xe++)!oe&&!_e?I[xe]=x(M.image[xe],!0,s.maxCubemapSize):I[xe]=_e?M.image[xe].image:M.image[xe],I[xe]=F(M,I[xe]);let re=I[0],ce=r.convert(M.format,M.colorSpace),pe=r.convert(M.type),ge=S(M.internalFormat,ce,pe,M.normalized,M.colorSpace),ye=M.isVideoTexture!==!0,Pe=K.__version===void 0||j===!0,me=q.dataReady,We=w(M,re);Ne(i.TEXTURE_CUBE_MAP,M);let Ae;if(M.isDepthTexture){if(ge=v(M.format===ls,M.type),Pe)if(ye)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,re.width,re.height);else for(let xe=0;xe<6;xe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,re.width,re.height,0,ce,pe,null)}else if(oe){ye&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ge,re.width,re.height);for(let xe=0;xe<6;xe++){Ae=I[xe].mipmaps;for(let Fe=0;Fe<Ae.length;Fe++){let Ct=Ae[Fe];M.format!==Di?ce!==null?ye?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe,0,0,Ct.width,Ct.height,ce,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe,ge,Ct.width,Ct.height,0,Ct.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe,0,0,Ct.width,Ct.height,ce,pe,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe,ge,Ct.width,Ct.height,0,ce,pe,Ct.data)}}}else{if(Ae=M.mipmaps,ye&&Pe){Ae.length>0&&We++;let xe=ae(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,ge,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(_e){ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,I[xe].width,I[xe].height,ce,pe,I[xe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,I[xe].width,I[xe].height,0,ce,pe,I[xe].data);for(let Fe=0;Fe<Ae.length;Fe++){let Bt=Ae[Fe].image[xe].image;ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe+1,0,0,Bt.width,Bt.height,ce,pe,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe+1,ge,Bt.width,Bt.height,0,ce,pe,Bt.data)}}else{ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,ce,pe,I[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ge,ce,pe,I[xe]);for(let Fe=0;Fe<Ae.length;Fe++){let Ct=Ae[Fe];ye?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe+1,0,0,ce,pe,Ct.image[xe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Fe+1,ge,ce,pe,Ct.image[xe])}}}_(M)&&M.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),K.__version=q.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function yt(A,M,U,j,q,K){let ne=r.convert(U.format,U.colorSpace),H=r.convert(U.type),Q=S(U.internalFormat,ne,H,U.normalized,U.colorSpace),oe=n.get(M),_e=n.get(U);if(_e.__renderTarget=M,!oe.__hasExternalTextures){let I=Math.max(1,M.width>>K),re=Math.max(1,M.height>>K);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,K,Q,I,re,M.depth,0,ne,H,null):t.texImage2D(q,K,Q,I,re,0,ne,H,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,q,_e.__webglTexture,0,it(M)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,q,_e.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pn(A,M,U){if(i.bindRenderbuffer(i.RENDERBUFFER,A),M.depthBuffer){let j=M.depthTexture,q=j&&j.isDepthTexture?j.type:null,K=v(M.stencilBuffer,q),ne=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(M),K,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(M),K,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,K,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,A)}else{let j=M.textures;for(let q=0;q<j.length;q++){let K=j[q],ne=r.convert(K.format,K.colorSpace),H=r.convert(K.type),Q=S(K.internalFormat,ne,H,K.normalized,K.colorSpace);ve(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it(M),Q,M.width,M.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,it(M),Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(A,M,U){let j=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(M.depthTexture);q.__renderTarget=M;let K=j?M.depthTexture.image[0]:M.depthTexture.image;(!q.__webglTexture||K.width!==M.width||K.height!==M.height)&&(K.width=M.width,K.height=M.height,M.depthTexture.needsUpdate=!0),j?fe(M.depthTexture,0):de(M.depthTexture,0);let ne=q.__webglTexture,H=it(M),Q=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,oe=M.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(M.depthTexture.format===Ii)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Q,ne,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Q,ne,0);else if(M.depthTexture.format===ls)ve(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,Q,ne,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,oe,Q,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mn(A){let M=n.get(A),U=A.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),j){let q=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,j.removeEventListener("dispose",q)};j.addEventListener("dispose",q),M.__depthDisposeCallback=q}M.__boundDepthTexture=j}if(A.depthTexture&&!M.__autoAllocateDepthBuffer)if(U)for(let j=0;j<6;j++)Lt(M.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?Lt(M.__webglFramebuffer[0],A,0):Lt(M.__webglFramebuffer,A,0);else if(U){M.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[j]),M.__webglDepthbuffer[j]===void 0)M.__webglDepthbuffer[j]=i.createRenderbuffer(),pn(M.__webglDepthbuffer[j],A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),pn(M.__webglDepthbuffer,A,!1);else{let q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(A,M,U){let j=n.get(A);M!==void 0&&yt(j.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&mn(A)}function Ot(A){let M=A.texture,U=n.get(A),j=n.get(M);A.addEventListener("dispose",G),C(A);let q=A.textures,K=A.isWebGLCubeRenderTarget===!0,ne=q.length>1;if(ne||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=M.version,a.memory.textures++),K){U.__webglFramebuffer=[];for(let H=0;H<6;H++)if(M.mipmaps.length>0){U.__webglFramebuffer[H]=[];for(let Q=0;Q<M.mipmaps.length;Q++)U.__webglFramebuffer[H][Q]=i.createFramebuffer()}else U.__webglFramebuffer[H]=i.createFramebuffer()}else{if(M.mipmaps.length>0){U.__webglFramebuffer=[];for(let H=0;H<M.mipmaps.length;H++)U.__webglFramebuffer[H]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ne)for(let H=0,Q=q.length;H<Q;H++){let oe=n.get(q[H]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let H=0;H<q.length;H++){let Q=q[H];U.__webglColorRenderbuffer[H]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[H]);let oe=r.convert(Q.format,Q.colorSpace),_e=r.convert(Q.type),I=S(Q.internalFormat,oe,_e,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),re=it(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,I,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+H,i.RENDERBUFFER,U.__webglColorRenderbuffer[H])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),pn(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,M);for(let H=0;H<6;H++)if(M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)yt(U.__webglFramebuffer[H][Q],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,Q);else yt(U.__webglFramebuffer[H],A,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);_(M)?y(i.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let H=0,Q=q.length;H<Q;H++){let oe=q[H],_e=n.get(oe),I=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,_e.__webglTexture),Ne(I,oe),yt(U.__webglFramebuffer,A,oe,i.COLOR_ATTACHMENT0+H,I,0),_(oe)&&y(I)}t.unbindTexture()}else{let H=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(H=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(H,j.__webglTexture),Ne(H,M),M.mipmaps.length>0)for(let Q=0;Q<M.mipmaps.length;Q++)yt(U.__webglFramebuffer[Q],A,M,i.COLOR_ATTACHMENT0,H,Q);else yt(U.__webglFramebuffer,A,M,i.COLOR_ATTACHMENT0,H,0);_(M)?y(H):M.mipmaps.length>0&&i.texParameteri(H,i.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&mn(A)}function k(A){let M=A.textures;for(let U=0,j=M.length;U<j;U++){let q=M[U];if(_(q)&&q.mipmapsAutoUpdate===!0){let K=T(A),ne=n.get(q).__webglTexture;t.bindTexture(K,ne),y(K),t.unbindTexture()}}}let Mn=[];function Tt(A){if(A.samples>0){if(ve(A)===!1){let M=A.textures,U=A.width,j=A.height,q=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(A),H=M.length>1;if(H)for(let oe=0;oe<M.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let oe=0;oe<M.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),H){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[oe]);let _e=n.get(M[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,_e,0)}i.blitFramebuffer(0,0,U,j,0,0,U,j,q,i.NEAREST),c===!0&&(Mn.length=0,Mn.push(i.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Mn.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),H)for(let oe=0;oe<M.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ne.__webglColorRenderbuffer[oe]);let _e=n.get(M[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,_e,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let M=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function it(A){return Math.min(s.maxSamples,A.samples)}function ve(A){let M=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(A){let M=a.render.frame;u.get(A)!==M&&(u.set(A,M),A.update())}function F(A,M){let U=A.colorSpace,j=A.format,q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==Bn&&U!==Ni&&(dt.getTransfer(U)===zt?(j!==Di||q!==ui)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ye("WebGLTextures: Unsupported texture color space:",U)),M}function ae(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=be,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=ue,this.setTexture2D=de,this.setTexture2DArray=se,this.setTexture3D=he,this.setTextureCube=fe,this.rebindTextures=ln,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=mn,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=ve,this.dispose=Y}function yM(i,e){function t(n,s=Ni){let r,a=dt.getTransfer(s);if(n===ui)return i.UNSIGNED_BYTE;if(n===bu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qd)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vd)return i.BYTE;if(n===Hd)return i.SHORT;if(n===Ja)return i.UNSIGNED_SHORT;if(n===gu)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===ii)return i.FLOAT;if(n===Kn)return i.HALF_FLOAT;if(n===Xd)return i.ALPHA;if(n===jd)return i.RGB;if(n===Di)return i.RGBA;if(n===Ii)return i.DEPTH_COMPONENT;if(n===ls)return i.DEPTH_STENCIL;if(n===vu)return i.RED;if(n===_u)return i.RED_INTEGER;if(n===sr)return i.RG;if(n===yu)return i.RG_INTEGER;if(n===Mu)return i.RGBA_INTEGER;if(n===Sc||n===wc||n===Tc||n===Ac)if(a===zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ac)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Su||n===wu||n===Tu||n===Au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Su)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Eu||n===Ru||n===Cu||n===Pu||n===Iu||n===Ec||n===Lu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Eu||n===Ru)return a===zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pu)return r.COMPRESSED_R11_EAC;if(n===Iu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ec)return r.COMPRESSED_RG11_EAC;if(n===Lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Du||n===Nu||n===Fu||n===Uu||n===Ou||n===Bu||n===zu||n===ku||n===Gu||n===Vu||n===Hu||n===Wu||n===qu||n===Xu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Du)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Uu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ou)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ku)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Gu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Hu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===qu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xu)return a===zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ju||n===Ku||n===Yu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ju)return a===zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ku)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ju||n===$u||n===Rc||n===Zu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ju)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$u)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var MM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SM=`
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

}`,xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:MM,fragmentShader:SM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vf=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new xf,g={},x=t.getContextAttributes(),_=null,y=null,T=[],S=[],v=new Me,w=null,C=null,R=new bn;R.viewport=new bt;let N=new bn;N.viewport=new bt;let G=[R,N],D=new du,V=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let de=T[$];return de===void 0&&(de=new Ea,T[$]=de),de.getTargetRaySpace()},this.getControllerGrip=function($){let de=T[$];return de===void 0&&(de=new Ea,T[$]=de),de.getGripSpace()},this.getHand=function($){let de=T[$];return de===void 0&&(de=new Ea,T[$]=de),de.getHandSpace()};function O($){let de=S.indexOf($.inputSource);if(de===-1)return;let se=T[de];se!==void 0&&(se.update($.inputSource,$.frame,l||a),se.dispatchEvent({type:$.type,data:$.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",B);for(let $=0;$<T.length;$++){let de=S[$];de!==null&&(S[$]=null,T[$].disconnect(de))}V=null,Y=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(_),f=null,d=null,h=null,s=null,y=null,be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,he=null,fe=null;x.depth&&(fe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=x.stencil?ls:Ii,he=x.stencil?Gr:Mi);let Ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Ce),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xn(d.textureWidth,d.textureHeight,{format:Di,type:ui,depthTexture:new Ki(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xn(f.framebufferWidth,f.framebufferHeight,{format:Di,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),be.setContext(s),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function B($){for(let de=0;de<$.removed.length;de++){let se=$.removed[de],he=S.indexOf(se);he>=0&&(S[he]=null,T[he].disconnect(se))}for(let de=0;de<$.added.length;de++){let se=$.added[de],he=S.indexOf(se);if(he===-1){for(let Ce=0;Ce<T.length;Ce++)if(Ce>=S.length){S.push(se),he=Ce;break}else if(S[Ce]===null){S[Ce]=se,he=Ce;break}if(he===-1)break}let fe=T[he];fe&&fe.connect(se)}}function X($,de){de===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(de.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let de=$.near,se=$.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(se=m.depthFar)),D.near=N.near=R.near=de,D.far=N.far=R.far=se,(V!==D.near||Y!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,Y=D.far),D.layers.mask=$.layers.mask|6,R.layers.mask=D.layers.mask&-5,N.layers.mask=D.layers.mask&-3;let he=$.parent,fe=D.cameras;X(D,he);for(let Ce=0;Ce<fe.length;Ce++)X(fe[Ce],he);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),W($,D,he)};function W($,de,se){se===null?$.matrix.copy(de.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(de.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(de.projectionMatrix),$.projectionMatrixInverse.copy(de.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ar*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return g[$]};let J=null;function ue($,de){if(u=de.getViewerPose(l||a),p=de,u!==null){let se=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let he=!1;se.length!==D.cameras.length&&(D.cameras.length=0,he=!0);for(let Se=0;Se<se.length;Se++){let Ne=se[Se],Xe=null;if(f!==null)Xe=f.getViewport(Ne);else{let Ut=h.getViewSubImage(d,Ne);Xe=Ut.viewport,Se===0&&(e.setRenderTargetTextures(y,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(y))}let Ke=G[Se];Ke===void 0&&(Ke=new bn,Ke.layers.enable(Se),Ke.viewport=new bt,G[Se]=Ke),Ke.matrix.fromArray(Ne.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ne.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),Se===0&&(D.matrix.copy(Ke.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),he===!0&&D.cameras.push(Ke)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let Se=h.getDepthInformation(se[0]);Se&&Se.isValid&&Se.texture&&m.init(Se,s.renderState)}if(fe&&fe.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let Se=0;Se<se.length;Se++){let Ne=se[Se].camera;if(Ne){let Xe=g[Ne];Xe||(Xe=new tc,g[Ne]=Xe);let Ke=h.getCameraImage(Ne);Xe.sourceTexture=Ke}}}}for(let se=0;se<T.length;se++){let he=S[se],fe=T[se];he!==null&&fe!==void 0&&fe.update(he,de,l||a)}J&&J($,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}let be=new Ig;be.setAnimationLoop(ue),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},wM=new Je,Gg=new nt;Gg.set(-1,0,0,0,1,0,0,0,1);function TM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,rf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,x,_,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,x,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Gn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Gn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(wM.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Gg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function AM(i,e,t,n){let s={},r={};function a(x,_){let y=_.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,_){let y=s[x.id];y===void 0&&(p(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(x,T);let S=e.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let _=i.createBuffer(),y=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(x){let _=s[x.id],y=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,v=y.length;S<v;S++){let w=y[S];if(Array.isArray(w))for(let C=0,R=w.length;C<R;C++)u(w[C],S,C,T);else u(w,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,_,y,T){if(d(x,_,y,T)===!0){let S=x.__offset,v=x.value;if(Array.isArray(v)){let w=0;for(let C=0;C<v.length;C++){let R=v[C],N=b(R,!0);h(R,x.__data,w),w+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function h(x,_,y){typeof x=="number"||typeof x=="boolean"?_[y]=x:x.isMatrix3?(_[y]=x.elements[0],_[y+1]=x.elements[1],_[y+2]=x.elements[2],_[y+3]=0,_[y+4]=x.elements[3],_[y+5]=x.elements[4],_[y+6]=x.elements[5],_[y+7]=0,_[y+8]=x.elements[6],_[y+9]=x.elements[7],_[y+10]=x.elements[8],_[y+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-y),y):x.toArray(_,y)}function d(x,_,y,T){let S=x.value,v=_+"_"+y;if(Array.isArray(S)){T[v]===void 0&&(T[v]=[]);let w=T[v],C=!1;for(let R=0;R<S.length;R++)f(S[R],w,R)===!0&&(C=!0);return C}return f(S,T,v)}function f(x,_,y){if(_[y]===void 0)return typeof x=="number"||typeof x=="boolean"?_[y]=x:ArrayBuffer.isView(x)?_[y]=x.slice():_[y]=x.clone(),!0;{let T=_[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return _[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let _=x.uniforms,y=0,T=16;for(let v=0,w=_.length;v<w;v++){let C=Array.isArray(_[v])?_[v]:[_[v]];for(let R=0,N=C.length;R<N;R++){let G=C[R],D=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(_[v])||Array.isArray(G.value),Y=y;for(let P=0,B=D.length;P<B;P++){let X=D[P],W=b(X,V),J=y%T,ue=J%W.boundary,be=J+ue;y+=ue,be!==0&&T-be<W.storage&&(y+=T-be),P===0&&(Y=y),y+=W.storage}let O=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new O((y-Y)/Float32Array.BYTES_PER_ELEMENT),G.__offset=Y}}let S=y%T;return S>0&&(y+=T-S),x.__size=y,x.__cache={},this}function b(x,_){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let _=x.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}var EM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),us=null;function RM(){return us===null&&(us=new Na(EM,16,16,sr,Kn),us.name="DFG_LUT",us.minFilter=Tn,us.magFilter=Tn,us.wrapS=Ri,us.wrapT=Ri,us.generateMipmaps=!1,us.needsUpdate=!0),us}var ch=class{constructor(e={}){let{canvas:t=Zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ui}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,m=new Set([Mu,yu,_u]),g=new Set([ui,Mi,Ja,Gr,bu,xu]),x=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,v=[],w=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,D=null,V=null,Y=null;this._outputColorSpace=Jt;let O=0,P=0,B=null,X=-1,W=null,J=new bt,ue=new bt,be=null,$=new Ie(0),de=0,se=t.width,he=t.height,fe=1,Ce=null,Te=null,Se=new bt(0,0,se,he),Ne=new bt(0,0,se,he),Xe=!1,Ke=new Zs,Ut=new Zl,Vt=!1,qt=!1,yt=new Je,pn=new L,Lt=new bt,mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function Ot(){return B===null?fe:1}let k=n;function Mn(E,z){return t.getContext(E,z)}let Tt,it,ve,Gt,F,ae,A,M,U,j,q,K,ne,H,Q,oe,_e,I,re,ce,pe,ge,ye;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",We,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",xe,!1),k===null){let z="webgl2";if(k=Mn(z,E),k===null)throw Mn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(E){throw t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Ye("WebGLRenderer: "+E.message),E}function Pe(){Tt=new zy(k),Tt.init(),pe=new yM(k,Tt),it=new Ry(k,Tt,e,pe),ve=new vM(k,Tt),it.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),D=k.createFramebuffer(),V=k.createFramebuffer(),Y=k.createFramebuffer(),Gt=new Vy(k),F=new rM,ae=new _M(k,Tt,ve,F,it,pe,Gt),A=new By(R),M=new Gx(k),ge=new Ay(k,M),U=new ky(k,M,Gt,ge),j=new Wy(k,U,M,ge,Gt),I=new Hy(k,it,ae),Q=new Cy(F),q=new sM(R,A,Tt,it,ge,Q),K=new TM(R,F),ne=new oM,H=new fM(Tt),_e=new Ty(R,A,ve,j,p,c),oe=new xM(R,j,it),ye=new AM(k,Gt,it,ve),re=new Ey(k,Tt,Gt),ce=new Gy(k,Tt,Gt),Gt.programs=q.programs,R.capabilities=it,R.extensions=Tt,R.properties=F,R.renderLists=ne,R.shadowMap=oe,R.state=ve,R.info=Gt}b!==ui&&(C=new Xy(b,t.width,t.height,o,s,r));let me=new vf(R,k);this.xr=me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E===void 0||E===fe||(fe=E,this.setSize(se,he,!1))},this.getSize=function(E){return E.set(se,he)},this.setSize=function(E,z,ie=!0){if(me.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}se=E,he=z,t.width=Math.floor(E*fe),t.height=Math.floor(z*fe),ie===!0&&(t.style.width=E+"px",t.style.height=z+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(se*fe,he*fe).floor()},this.setDrawingBufferSize=function(E,z,ie){se=E,he=z,fe=ie,t.width=Math.floor(E*ie),t.height=Math.floor(z*ie),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(b===ui){Ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(J)},this.getViewport=function(E){return E.copy(Se)},this.setViewport=function(E,z,ie,Z){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,z,ie,Z),ve.viewport(J.copy(Se).multiplyScalar(Ot()).round())},this.getScissor=function(E){return E.copy(Ne)},this.setScissor=function(E,z,ie,Z){E.isVector4?Ne.set(E.x,E.y,E.z,E.w):Ne.set(E,z,ie,Z),ve.scissor(ue.copy(Ne).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(E){ve.setScissorTest(Xe=E)},this.setOpaqueSort=function(E){Ce=E},this.setTransparentSort=function(E){Te=E},this.getClearColor=function(E){return E.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,ie=!0){let Z=0;if(E){let ee=!1;if(B!==null){let Ee=B.texture.format;ee=m.has(Ee)}if(ee){let Ee=B.texture.type,Ue=g.has(Ee),Re=_e.getClearColor(),De=_e.getClearAlpha(),qe=Re.r,Qe=Re.g,Mt=Re.b;Ue?(x[0]=qe,x[1]=Qe,x[2]=Mt,x[3]=De,k.clearBufferuiv(k.COLOR,0,x)):(_[0]=qe,_[1]=Qe,_[2]=Mt,_[3]=De,k.clearBufferiv(k.COLOR,0,_))}else Z|=k.COLOR_BUFFER_BIT}z&&(Z|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Z|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&k.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),G=E},this.dispose=function(){t.removeEventListener("webglcontextlost",We,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),C!==null&&C.dispose(),_e.dispose(),ne.dispose(),H.dispose(),ae.dispose(),F.dispose(),A.dispose(),j.dispose(),U.dispose(),ge.dispose(),ye.dispose(),q.dispose(),me.dispose(),me.removeEventListener("sessionstart",qs),me.removeEventListener("sessionend",je),lt.stop()};function We(E){E.preventDefault(),Wo("WebGLRenderer: Context Lost."),N=!0}function Ae(){Wo("WebGLRenderer: Context Restored."),N=!1;let E=Gt.autoReset,z=oe.enabled,ie=oe.autoUpdate,Z=oe.needsUpdate,ee=oe.type;Pe(),Gt.autoReset=E,oe.enabled=z,oe.autoUpdate=ie,oe.needsUpdate=Z,oe.type=ee}function xe(E){Ye("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Fe(E){let z=E.target;z.removeEventListener("dispose",Fe),Ct(z)}function Ct(E){Bt(E),F.remove(E)}function Bt(E){let z=F.get(E).programs;z!==void 0&&(z.forEach(function(ie){q.releaseProgram(ie)}),(E.isShaderMaterial||E.isNodeMaterial)&&q.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,ie,Z,ee,Ee){z===null&&(z=mn);let Ue=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Re=Uh(E,z,ie,Z,ee);ve.setMaterial(Z,Ue);let De=ie.index,qe=1;if(Z.wireframe===!0){if(De=U.getWireframeAttribute(ie),De===void 0)return;qe=2}let Qe=ie.drawRange,Mt=ie.attributes.position,ze=Qe.start*qe,mt=(Qe.start+Qe.count)*qe;Ee!==null&&(ze=Math.max(ze,Ee.start*qe),mt=Math.min(mt,(Ee.start+Ee.count)*qe)),De!==null?(ze=Math.max(ze,0),mt=Math.min(mt,De.count)):Mt!=null&&(ze=Math.max(ze,0),mt=Math.min(mt,Mt.count));let un=mt-ze;if(un<0||un===1/0)return;ge.setup(ee,Z,Re,ie,De);let jt,Wt=re;if(De!==null&&(jt=M.get(De),Wt=ce,Wt.setIndex(jt)),ee.isMesh)Z.wireframe===!0?(ve.setLineWidth(Z.wireframeLinewidth*Ot()),Wt.setMode(k.LINES)):Wt.setMode(k.TRIANGLES);else if(ee.isLine){let Hn=Z.linewidth;Hn===void 0&&(Hn=1),ve.setLineWidth(Hn*Ot()),ee.isLineSegments?Wt.setMode(k.LINES):ee.isLineLoop?Wt.setMode(k.LINE_LOOP):Wt.setMode(k.LINE_STRIP)}else ee.isPoints?Wt.setMode(k.POINTS):ee.isSprite&&Wt.setMode(k.TRIANGLES);if(ee.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Wt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Hn=ee._multiDrawStarts,Oe=ee._multiDrawCounts,Zn=ee._multiDrawCount,Dt=De?M.get(De).bytesPerElement:1,mr=F.get(Z).currentProgram.getUniforms();for(let Wn=0;Wn<Zn;Wn++)mr.setValue(k,"_gl_DrawID",Wn),Wt.render(Hn[Wn]/Dt,Oe[Wn])}else if(ee.isInstancedMesh)Wt.renderInstances(ze,un,ee.count);else if(ie.isInstancedBufferGeometry){let Hn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Oe=Math.min(ie.instanceCount,Hn);Wt.renderInstances(ze,un,Oe)}else Wt.render(ze,un)};function Ti(E,z,ie,Z){G!==null&&E.isNodeMaterial&&G.setObject(Z,E),Vt===!0&&Q.setState(E,ie,!1),E.transparent===!0&&E.side===Ft&&E.forceSinglePass===!1?(E.side=Gn,E.needsUpdate=!0,On(E,z,Z),E.side=os,E.needsUpdate=!0,On(E,z,Z),E.side=Ft):On(E,z,Z)}this.compile=function(E,z,ie=null){ie===null&&(ie=E),G!==null&&G.renderStart(E,z,ie),S=H.get(ie),S.init(z),w.push(S),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),E!==ie&&E.traverseVisible(function(ee){ee.isLight&&ee.layers.test(z.layers)&&(S.pushLight(ee),ee.castShadow&&S.pushShadow(ee))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),qt=this.localClippingEnabled,Vt=Q.init(this.clippingPlanes,qt),Vt===!0&&Q.setGlobalState(this.clippingPlanes,z),G!==null&&oe.render(S.state.shadowsArray,ie,z);let Z=new Set;return E.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ee=ee.material;if(Ee)if(Array.isArray(Ee))for(let Ue=0;Ue<Ee.length;Ue++){let Re=Ee[Ue];Ti(Re,ie,z,ee),Z.add(Re)}else Ti(Ee,ie,z,ee),Z.add(Ee)}),S=w.pop(),G!==null&&G.renderEnd(),Z},this.compileAsync=function(E,z,ie=null){let Z=this.compile(E,z,ie);return new Promise(ee=>{function Ee(){if(Z.forEach(function(Ue){let De=F.get(Ue).currentProgram;(De===void 0||De.isReady())&&Z.delete(Ue)}),Z.size===0){ee(E);return}setTimeout(Ee,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Qi=null;function ys(E){Qi&&Qi(E)}function qs(){lt.stop()}function je(){lt.start()}let lt=new Ig;lt.setAnimationLoop(ys),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(E){Qi=E,me.setAnimationLoop(E),E===null?lt.stop():lt.start()},me.addEventListener("sessionstart",qs),me.addEventListener("sessionend",je),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(E,z);let ie=me.enabled===!0&&me.isPresenting===!0,Z=C!==null&&(B===null||ie)&&C.begin(R,B);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,B),S=H.get(E,w.length),S.init(z),S.state.textureUnits=ae.getTextureUnits(),w.push(S),yt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ut.setFromArrayCamera(z):Ke.setFromProjectionMatrix(yt,Ci,z.reversedDepth),qt=this.localClippingEnabled,Vt=Q.init(this.clippingPlanes,qt),T=ne.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();Ue!==null&&et(Ue,z,-1/0,R.sortObjects)}et(E,z,0,R.sortObjects),T.finish(),G!==null&&G.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Ce,Te),ln=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,ln&&_e.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Vt===!0&&Q.beginShadows();let ee=S.state.shadowsArray;if(oe.render(ee,E,z),Vt===!0&&Q.endShadows(),(Z&&C.hasRenderPass())===!1){let Ue=T.opaque,Re=T.transmissive;if(S.setupLights(),z.isArrayCamera){let De=z.cameras;if(Re.length>0)for(let qe=0,Qe=De.length;qe<Qe;qe++){let Mt=De[qe];sn(Ue,Re,E,Mt)}ln&&_e.render(E);for(let qe=0,Qe=De.length;qe<Qe;qe++){let Mt=De[qe];Xt(T,E,Mt,Mt.viewport)}}else Re.length>0&&sn(Ue,Re,E,z),ln&&_e.render(E),Xt(T,E,z)}B!==null&&P===0&&(ae.updateMultisampleRenderTarget(B),ae.updateRenderTargetMipmap(B)),Z&&C.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),ge.resetDefaultState(),X=-1,W=null,w.pop(),w.length>0?(S=w[w.length-1],ae.setTextureUnits(S.state.textureUnits),Vt===!0&&Q.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,G!==null&&G.renderEnd()};function et(E,z,ie,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)ie=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ue=z.isArrayCamera?Ut:Ke;if(!E.frustumCulled||E.intersectsFrustum(Ue)){Z&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(yt);let Re=j.update(E),De=E.material;De.visible&&T.push(E,Re,De,ie,Lt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ue=z.isArrayCamera?Ut:Ke;if(!E.frustumCulled||E.intersectsFrustum(Ue)){let Re=j.update(E),De=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Lt.copy(Re.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(yt)),Array.isArray(De)){let qe=Re.groups;for(let Qe=0,Mt=qe.length;Qe<Mt;Qe++){let ze=qe[Qe],mt=De[ze.materialIndex];mt&&mt.visible&&T.push(E,Re,mt,ie,Lt.z,ze,z)}}else De.visible&&T.push(E,Re,De,ie,Lt.z,null,z)}}}let Ee=E.children;for(let Ue=0,Re=Ee.length;Ue<Re;Ue++)et(Ee[Ue],z,ie,Z)}function Xt(E,z,ie,Z){let{opaque:ee,transmissive:Ee,transparent:Ue}=E;S.setupLightsView(ie),Vt===!0&&Q.setGlobalState(R.clippingPlanes,ie),Z&&ve.viewport(J.copy(Z)),ee.length>0&&$t(ee,z,ie),Ee.length>0&&$t(Ee,z,ie),Ue.length>0&&$t(Ue,z,ie),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function sn(E,z,ie,Z){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let ze=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new xn(1,1,{generateMipmaps:!0,type:ze?Kn:ui,minFilter:cs,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ee=S.state.transmissionRenderTarget[Z.id],Ue=Z.viewport||J;Ee.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),De=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(Ee),R.getClearColor($),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),ln&&_e.render(ie);let Qe=R.toneMapping;R.toneMapping=Li;let Mt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),Vt===!0&&Q.setGlobalState(R.clippingPlanes,Z),$t(E,ie,Z),ae.updateMultisampleRenderTarget(Ee),ae.updateRenderTargetMipmap(Ee),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let mt=0,un=z.length;mt<un;mt++){let jt=z[mt],{object:Wt,geometry:Hn,material:Oe,group:Zn}=jt;if(Oe.side===Ft&&Wt.layers.test(Z.layers)){let Dt=Oe.side;Oe.side=Gn,Oe.needsUpdate=!0,ai(Wt,ie,Z,Hn,Oe,Zn),Oe.side=Dt,Oe.needsUpdate=!0,ze=!0}}ze===!0&&(ae.updateMultisampleRenderTarget(Ee),ae.updateRenderTargetMipmap(Ee))}R.setRenderTarget(Re,De,qe),R.setClearColor($,de),Mt!==void 0&&(Z.viewport=Mt),R.toneMapping=Qe}function $t(E,z,ie){let Z=z.isScene===!0?z.overrideMaterial:null;for(let ee=0,Ee=E.length;ee<Ee;ee++){let Ue=E[ee],{object:Re,geometry:De,group:qe}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),Re.layers.test(ie.layers)&&ai(Re,z,ie,De,Qe,qe)}}function ai(E,z,ie,Z,ee,Ee){G!==null&&ee.isNodeMaterial&&G.setObject(E,ee),E.onBeforeRender(R,z,ie,Z,ee,Ee),E.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),ee.onBeforeRender(R,z,ie,Z,E,Ee),ee.transparent===!0&&ee.side===Ft&&ee.forceSinglePass===!1?(ee.side=Gn,ee.needsUpdate=!0,R.renderBufferDirect(ie,z,Z,ee,E,Ee),ee.side=os,ee.needsUpdate=!0,R.renderBufferDirect(ie,z,Z,ee,E,Ee),ee.side=Ft):R.renderBufferDirect(ie,z,Z,ee,E,Ee),E.onAfterRender(R,z,ie,Z,ee,Ee)}function Sn(E){let z=0;for(let ie of E)ie.texture!==null&&z++;return z}function On(E,z,ie){z.isScene!==!0&&(z=mn);let Z=F.get(E),ee=S.state.lights,Ee=S.state.shadowsArray,Ue=ee.state.version,Re=q.getParameters(E,ee.state,Ee,z,ie,S.state.lightProbeGridArray),De=q.getProgramCacheKey(Re),qe=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let Qe=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=A.get(E.envMap||Z.environment,Qe),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",Fe),qe=new Map,Z.programs=qe,Z.programVariants=new Map);let Mt=qe.get(De);if(Mt!==void 0){if(Z.currentProgram===Mt&&Z.lightsStateVersion===Ue)return dn(E,Re),Mt}else Re.uniforms=q.getUniforms(E),G!==null&&E.isNodeMaterial&&G.build(E,ie,Re),E.onBeforeCompile(Re,R),Mt=q.acquireProgram(Re,De),qe.set(De,Mt),Z.uniforms=Re.uniforms;let ze=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ze.clippingPlanes=Q.uniform),dn(E,Re),Z.needsLights=Bh(E),Z.lightsStateVersion=Ue,Z.needsLights&&(ze.ambientLightColor.value=ee.state.ambient,ze.sunLights.value=ee.state.sun,ze.sunLightShadows.value=ee.state.sunShadow,ze.directionalLights.value=ee.state.directional,ze.directionalLightShadows.value=ee.state.directionalShadow,ze.spotLights.value=ee.state.spot,ze.spotLightShadows.value=ee.state.spotShadow,ze.rectAreaLights.value=ee.state.rectArea,ze.ltc_1.value=ee.state.rectAreaLTC1,ze.ltc_2.value=ee.state.rectAreaLTC2,ze.pointLights.value=ee.state.point,ze.pointLightShadows.value=ee.state.pointShadow,ze.hemisphereLights.value=ee.state.hemi,ze.sunShadowMatrix.value=ee.state.sunShadowMatrix,ze.sunShadowCascade.value=ee.state.sunShadowCascade,ze.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ze.spotLightMatrix.value=ee.state.spotLightMatrix,ze.spotLightMap.value=ee.state.spotLightMap,ze.pointShadowMatrix.value=ee.state.pointShadowMatrix),Z.numLightProbeGrids=Sn(S.state.lightProbeGridArray),Z.currentProgram=Mt,Z.uniformsList=null,Mt}function Ai(E,z,ie,Z,ee){let Ee=F.get(E),Ue=Ee.currentProgram.id+","+Z+","+ee,Re=Ee.programVariants.get(Ue);return Re===void 0?(Re=On(E,z,ie),Ee.programVariants.set(Ue,Re)):(Ee.currentProgram=Re,Ee.uniformsList=null,Ee.outputColorSpace=Z,Ee.toneMapping=ee),Re}function gi(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Za.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function dn(E,z){let ie=F.get(E);ie.outputColorSpace=z.outputColorSpace,ie.batching=z.batching,ie.batchingColor=z.batchingColor,ie.instancing=z.instancing,ie.instancingColor=z.instancingColor,ie.instancingMorph=z.instancingMorph,ie.skinning=z.skinning,ie.morphTargets=z.morphTargets,ie.morphNormals=z.morphNormals,ie.morphColors=z.morphColors,ie.morphTargetsCount=z.morphTargetsCount,ie.numClippingPlanes=z.numClippingPlanes,ie.numIntersection=z.numClipIntersection,ie.vertexAlphas=z.vertexAlphas,ie.vertexTangents=z.vertexTangents,ie.toneMapping=z.toneMapping}function Uh(E,z,ie,Z,ee){z.isScene!==!0&&(z=mn),ae.resetTextureUnits();let Ee=z.fog,Ue=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Re=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:dt.workingColorSpace,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qe=A.get(Z.envMap||Ue,De),Qe=Z.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Mt=!!ie.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ze=!!ie.morphAttributes.position,mt=!!ie.morphAttributes.normal,un=!!ie.morphAttributes.color,jt=Li;Z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(jt=R.toneMapping);let Wt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Hn=Wt!==void 0?Wt.length:0,Oe=F.get(Z),Zn=S.state.lights;if(Vt===!0&&(qt===!0||E!==W)){let Yt=E===W&&Z.id===X;Q.setState(Z,E,Yt)}let Dt=!1,mr=!1;Z.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Zn.state.version||ee.isBatchedMesh&&Oe.batching===!1||!ee.isBatchedMesh&&Oe.batching===!0||ee.isBatchedMesh&&Oe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Oe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Oe.instancing===!1||!ee.isInstancedMesh&&Oe.instancing===!0||ee.isSkinnedMesh&&Oe.skinning===!1||!ee.isSkinnedMesh&&Oe.skinning===!0||ee.isInstancedMesh&&Oe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Oe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Oe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Oe.instancingMorph===!1&&ee.morphTexture!==null||Oe.envMap!==qe||Z.fog===!0&&Oe.fog!==Ee||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Q.numPlanes||Oe.numIntersection!==Q.numIntersection)||Oe.vertexAlphas!==Qe||Oe.vertexTangents!==Mt||Oe.morphTargets!==ze||Oe.morphNormals!==mt||Oe.morphColors!==un||Oe.morphTargetsCount!==Hn||Oe.numLightProbeGrids!==Sn(S.state.lightProbeGridArray)?Dt=!0:(Oe.outputColorSpace!==Re||Oe.toneMapping!==jt)&&(mr=!0):(Dt=!0,Oe.__version=Z.version);let Wn=Oe.currentProgram;(Dt===!0||mr===!0)&&(Wn=mr===!0?Ai(Z,z,ee,Re,jt):On(Z,z,ee),G&&Z.isNodeMaterial&&G.onUpdateProgram(Z,Wn,Oe));let sl=!1,Xs=!1,gr=!1,Et=Wn.getUniforms(),Ln=Oe.uniforms;if(ve.useProgram(Wn.program)&&(sl=!0,Xs=!0,gr=!0),Z.id!==X&&(X=Z.id,Xs=!0),sl||W!==E){ve.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Et.setValue(k,"projectionMatrix",E.projectionMatrix),Et.setValue(k,"viewMatrix",E.matrixWorldInverse);let wn=Et.map.cameraPosition;wn!==void 0&&wn.setValue(k,pn.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&Et.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Et.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,Xs=!0,gr=!0)}if(Oe.needsLights&&(Zn.state.sunShadowMap.length>0&&Et.setValue(k,"sunShadowMap",Zn.state.sunShadowMap,ae),Zn.state.directionalShadowMap.length>0&&Et.setValue(k,"directionalShadowMap",Zn.state.directionalShadowMap,ae),Zn.state.spotShadowMap.length>0&&Et.setValue(k,"spotShadowMap",Zn.state.spotShadowMap,ae),Zn.state.pointShadowMap.length>0&&Et.setValue(k,"pointShadowMap",Zn.state.pointShadowMap,ae)),ee.isSkinnedMesh){Et.setOptional(k,ee,"bindMatrix"),Et.setOptional(k,ee,"bindMatrixInverse");let Yt=ee.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Et.setValue(k,"boneTexture",Yt.boneTexture,ae))}ee.isBatchedMesh&&(Et.setOptional(k,ee,"batchingTexture"),Et.setValue(k,"batchingTexture",ee._matricesTexture,ae),Et.setOptional(k,ee,"batchingIdTexture"),Et.setValue(k,"batchingIdTexture",ee._indirectTexture,ae),Et.setOptional(k,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Et.setValue(k,"batchingColorTexture",ee._colorsTexture,ae));let Gi=ie.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&I.update(ee,ie,Wn),(Xs||Oe.receiveShadow!==ee.receiveShadow)&&(Oe.receiveShadow=ee.receiveShadow,Et.setValue(k,"receiveShadow",ee.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Ln.envMapIntensity.value=z.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=RM()),Xs){if(Et.setValue(k,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&Oh(Ln,gr),Ee&&Z.fog===!0&&K.refreshFogUniforms(Ln,Ee),K.refreshMaterialUniforms(Ln,Z,fe,he,S.state.transmissionRenderTarget[E.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Yt=y,wn=0;for(let es of S.state.lightProbeGridArray)es.texture!==null&&(Yt.textures[wn]=es.texture,Yt.min[wn]=es.boundingBox.min,Yt.max[wn]=es.boundingBox.max,Yt.resolution[wn]=es.resolution,Yt.intensity[wn]=es.intensity,wn++);for(let es in Yt)Yt[es].length=wn;Ln.probesSH.value=Yt.textures,Ln.probesMin.value=Yt.min,Ln.probesMax.value=Yt.max,Ln.probesResolution.value=Yt.resolution,Ln.probesIntensity.value=Yt.intensity}Za.upload(k,gi(Oe),Ln,ae)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Za.upload(k,gi(Oe),Ln,ae),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Et.setValue(k,"center",ee.center),Et.setValue(k,"modelViewMatrix",ee.modelViewMatrix),Et.setValue(k,"normalMatrix",ee.normalMatrix),Et.setValue(k,"modelMatrix",ee.matrixWorld),Z.uniformsGroups!==void 0){let Yt=Z.uniformsGroups;for(let wn=0,es=Yt.length;wn<es;wn++){let xp=Yt[wn];ye.update(xp,Wn),ye.bind(xp,Wn)}}return Wn}function Oh(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Bh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,z,ie){let Z=F.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),F.get(E.texture).__webglTexture=z,F.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ie,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let ie=F.get(E);ie.__webglFramebuffer=z,ie.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,ie=0){B=E,O=z,P=ie;let Z=null,ee=!1,Ee=!1;if(E){let Re=F.get(E);if(Re.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(k.FRAMEBUFFER,Re.__webglFramebuffer),J.copy(E.viewport),ue.copy(E.scissor),be=E.scissorTest,ve.viewport(J),ve.scissor(ue),ve.setScissorTest(be),X=-1;return}else if(Re.__webglFramebuffer===void 0)ae.setupRenderTarget(E);else if(Re.__hasExternalTextures)ae.rebindTextures(E,F.get(E.texture).__webglTexture,F.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qe=E.depthTexture;if(Re.__boundDepthTexture!==Qe){if(Qe!==null&&F.has(Qe)&&(E.width!==Qe.image.width||E.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(E)}}let De=E.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(Ee=!0);let qe=F.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qe[z])?Z=qe[z][ie]:Z=qe[z],ee=!0):E.samples>0&&ae.useMultisampledRTT(E)===!1?Z=F.get(E).__webglMultisampledFramebuffer:Array.isArray(qe)?Z=qe[ie]:Z=qe,J.copy(E.viewport),ue.copy(E.scissor),be=E.scissorTest}else J.copy(Se).multiplyScalar(fe).round(),ue.copy(Ne).multiplyScalar(fe).round(),be=Xe;if(ie!==0&&(Z=D),ve.bindFramebuffer(k.FRAMEBUFFER,Z)&&ve.drawBuffers(E,Z),ve.viewport(J),ve.scissor(ue),ve.setScissorTest(be),ee){let Re=F.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Re.__webglTexture,ie)}else if(Ee){let Re=z;for(let De=0;De<E.textures.length;De++){let qe=F.get(E.textures[De]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+De,qe.__webglTexture,ie,Re)}}else if(E!==null&&ie!==0){let Re=F.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Re.__webglTexture,ie)}X=-1};function pr(E){let z=F.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=it.textureFormatReadable(E.format),z.__typeReadable=it.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,ie,Z,ee,Ee,Ue,Re=0){if(!(E&&E.isWebGLRenderTarget)){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=F.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue]),Array.isArray(De)&&(De=De[0]),De){let qe=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,De);try{let Qe=E.textures[Re],Mt=Qe.format,ze=Qe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Re);let mt=pr(Qe);if(mt.__formatReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&ie>=0&&ie<=E.height-ee&&k.readPixels(z,ie,Z,ee,pe.convert(Mt),pe.convert(ze),Ee)}finally{ve.bindFramebuffer(k.READ_FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(E,z,ie,Z,ee,Ee,Ue,Re=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=F.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(De=De[Ue]),Array.isArray(De)&&(De=De[0]),De)if(z>=0&&z<=E.width-Z&&ie>=0&&ie<=E.height-ee){let qe=ve.getBoundFramebuffer(k.READ_FRAMEBUFFER);ve.bindFramebuffer(k.READ_FRAMEBUFFER,De);let Qe=E.textures[Re],Mt=Qe.format,ze=Qe.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Re);let mt=pr(Qe);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,un),k.bufferData(k.PIXEL_PACK_BUFFER,Ee.byteLength,k.STREAM_READ),k.readPixels(z,ie,Z,ee,pe.convert(Mt),pe.convert(ze),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(k.READ_FRAMEBUFFER,qe);let jt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await eg(k,jt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,un),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ee),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(un),k.deleteSync(jt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,ie=0){let Z=Math.pow(2,-ie),ee=Math.floor(E.image.width*Z),Ee=Math.floor(E.image.height*Z),Ue=z!==null?z.x:0,Re=z!==null?z.y:0;ae.setTexture2D(E,0),ve.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,Ue,Re,ee,Ee),ve.unbindTexture()},this.copyTextureToTexture=function(E,z,ie=null,Z=null,ee=0,Ee=0){let Ue,Re,De,qe,Qe,Mt,ze,mt,un,jt=E.isCompressedTexture?E.mipmaps[Ee]:E.image;if(ie!==null)Ue=ie.max.x-ie.min.x,Re=ie.max.y-ie.min.y,De=ie.isBox3?ie.max.z-ie.min.z:1,qe=ie.min.x,Qe=ie.min.y,Mt=ie.isBox3?ie.min.z:0;else{let Et=Math.pow(2,-ee);Ue=Math.floor(E.width*Et),Re=Math.floor(E.height*Et),E.isDataArrayTexture?De=jt.depth:E.isData3DTexture?De=Math.floor(jt.depth*Et):De=1,qe=0,Qe=0,Mt=0}Z!==null?(ze=Z.x,mt=Z.y,un=Z.z):(ze=0,mt=0,un=0);let Wt=pe.convert(z.format),Hn=pe.convert(z.type),Oe;z.isData3DTexture?(ae.setTexture3D(z,0),Oe=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ae.setTexture2DArray(z,0),Oe=k.TEXTURE_2D_ARRAY):(ae.setTexture2D(z,0),Oe=k.TEXTURE_2D),ve.activeTexture(k.TEXTURE0),ve.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),ve.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ve.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Zn=ve.getParameter(k.UNPACK_ROW_LENGTH),Dt=ve.getParameter(k.UNPACK_IMAGE_HEIGHT),mr=ve.getParameter(k.UNPACK_SKIP_PIXELS),Wn=ve.getParameter(k.UNPACK_SKIP_ROWS),sl=ve.getParameter(k.UNPACK_SKIP_IMAGES);ve.pixelStorei(k.UNPACK_ROW_LENGTH,jt.width),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,jt.height),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,qe),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,Mt);let Xs=E.isDataArrayTexture||E.isData3DTexture,gr=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Et=F.get(E),Ln=F.get(z),Gi=F.get(Et.__renderTarget),Yt=F.get(Ln.__renderTarget);ve.bindFramebuffer(k.READ_FRAMEBUFFER,Gi.__webglFramebuffer),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let wn=0;wn<De;wn++)Xs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,F.get(E).__webglTexture,ee,Mt+wn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,F.get(z).__webglTexture,Ee,un+wn)),k.blitFramebuffer(qe,Qe,qe+Ue,Qe+Re,ze,mt,ze+Ue,mt+Re,k.DEPTH_BUFFER_BIT,k.NEAREST);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(ee!==0||E.isRenderTargetTexture||F.has(E)){let Et=F.get(E),Ln=F.get(z);ve.bindFramebuffer(k.READ_FRAMEBUFFER,V),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,Y);for(let Gi=0;Gi<De;Gi++)Xs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Et.__webglTexture,ee,Mt+Gi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Et.__webglTexture,ee),gr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ln.__webglTexture,Ee,un+Gi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ln.__webglTexture,Ee),ee!==0?k.blitFramebuffer(qe,Qe,qe+Ue,Qe+Re,ze,mt,ze+Ue,mt+Re,k.COLOR_BUFFER_BIT,k.NEAREST):gr?k.copyTexSubImage3D(Oe,Ee,ze,mt,un+Gi,qe,Qe,Ue,Re):k.copyTexSubImage2D(Oe,Ee,ze,mt,qe,Qe,Ue,Re);ve.bindFramebuffer(k.READ_FRAMEBUFFER,null),ve.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else gr?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Oe,Ee,ze,mt,un,Ue,Re,De,Wt,Hn,jt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Oe,Ee,ze,mt,un,jt.width,jt.height,De,Wt,jt.data):k.texSubImage3D(Oe,Ee,ze,mt,un,Ue,Re,De,Wt,Hn,jt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ee,ze,mt,Ue,Re,Wt,Hn,jt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ee,ze,mt,jt.width,jt.height,Wt,jt.data):k.texSubImage2D(k.TEXTURE_2D,Ee,ze,mt,Ue,Re,Wt,Hn,jt);ve.pixelStorei(k.UNPACK_ROW_LENGTH,Zn),ve.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Dt),ve.pixelStorei(k.UNPACK_SKIP_PIXELS,mr),ve.pixelStorei(k.UNPACK_SKIP_ROWS,Wn),ve.pixelStorei(k.UNPACK_SKIP_IMAGES,sl),Ee===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Oe),ve.unbindTexture()},this.initRenderTarget=function(E){F.get(E).__webglFramebuffer===void 0&&ae.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ae.setTextureCube(E,0):E.isData3DTexture?ae.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ae.setTexture2DArray(E,0):ae.setTexture2D(E,0),ve.unbindTexture()},this.resetState=function(){O=0,P=0,B=null,ve.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var CM=new Float64Array(1),q2=new Int32Array(CM.buffer);function yf(i,e){if(e===Kd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===$a||e===Cc){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===$a)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function hh(i){let e=new Map,t=new Map,n=i.clone();return Vg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Vg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Vg(i.children[n],e.children[n],t)}var dh=class extends as{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Rf(t)}),this.register(function(t){return new Cf(t)}),this.register(function(t){return new Pf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Lf(t)}),this.register(function(t){return new Df(t)}),this.register(function(t){return new Nf(t)}),this.register(function(t){return new Ff(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Uf(t)}),this.register(function(t){return new If(t)}),this.register(function(t){return new Bf(t)}),this.register(function(t){return new Of(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new fh(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new fh(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Vf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Us.extractUrlBase(e);a=Us.resolveURL(l,this.path)}else a=Us.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Va(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jg){try{a[ft.KHR_BINARY_GLTF]=new Hf(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Jf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:a[h]=new Af;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[h]=new Wf(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[h]=new qf;break;case ft.KHR_MESH_QUANTIZATION:a[h]=new Xf;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function PM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function an(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Tf=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Bn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new nr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ur(u),l.distance=h;break;case"spot":l=new Fr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ds(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Af=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return oi}extendParams(e,t,n){let s=[];e.color=new Ie(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Bn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Jt))}return Promise.all(s)}},Ef=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Rf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},Cf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Pf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},If=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Lf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Bn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Jt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Df=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Nf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],Bn),Promise.all(s)}},Ff=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Uf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],Bn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Jt)),Promise.all(s)}},Of=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Bf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return an(this.parser,e,this.name)!==null?ni:null}extendMaterialParams(e,t){let n=an(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},zf=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},kf=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Gf=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},fh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Vf=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Fi.TRIANGLES&&l.mode!==Fi.TRIANGLE_STRIP&&l.mode!==Fi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let p of h){let b=new Je,m=new L,g=new Nt,x=new L(1,1,1),_=new Rr(p.geometry,p.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,T),c.SCALE&&x.fromBufferAttribute(c.SCALE,T),_.setMatrixAt(T,b.compose(m,g,x));let y=null;for(let T in c)if(T==="_COLOR_0"){let S=c[T];_.instanceColor=new ji(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(y===null){let v=_.geometry;y=new St,y.name=v.name;for(let w in v.attributes)y.setAttribute(w,v.attributes[w]);for(let w in v.morphAttributes)y.morphAttributes[w]=v.morphAttributes[w];v.index!==null&&y.setIndex(v.index),y.morphTargetsRelative=v.morphTargetsRelative;for(let w of v.groups)y.addGroup(w.start,w.count,w.materialIndex);v.boundingBox!==null&&(y.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(y.boundingSphere=v.boundingSphere.clone()),y.drawRange.start=v.drawRange.start,y.drawRange.count=v.drawRange.count,y.userData=Object.assign({},v.userData),_.geometry=y}let S=c[T];y.setAttribute(T,new ji(S.array,S.itemSize,S.normalized))}hn.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},jg="glTF",Nc=12,Hg={JSON:1313821514,BIN:5130562},Hf=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Nc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Nc,r=new DataView(e,Nc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Hg.JSON){let l=new Uint8Array(e,Nc+a,o);this.content=n.decode(l)}else if(c===Hg.BIN){let l=Nc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=Kf[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Kf[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=no[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let b=f.attributes[p],m=c[p];m!==void 0&&(b.normalized=m)}h(f)},o,l,Bn,d)})})}},qf=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Xf=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},ph=class extends rs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*l,b=p-l,m=-2*f+3*d,g=f-d,x=1-m,_=g-d+h;for(let y=0;y!==o;y++){let T=a[b+y+o],S=a[b+y+c]*u,v=a[p+y+o],w=a[p+y]*u;r[y]=x*T+_*S+m*v+g*w}return r}},IM=new Nt,jf=class extends ph{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return IM.fromArray(r).normalize().toArray(r),r}},Fi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Wg={9728:Kt,9729:Tn,9984:Ya,9985:mu,9986:Mc,9987:cs},qg={33071:Ri,33648:Ma,10497:ei},Mf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},rr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},LM={CUBICSPLINE:void 0,LINEAR:Tr,STEP:wr},Sf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new kt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:os})),i.DefaultMaterial}function Hr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ds(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function NM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function FM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function UM(i){let e,t=i.extensions&&i.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+wf(t.attributes):e=i.indices+":"+wf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+wf(i.targets[n]);return e}function wf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Yf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function OM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var BM=new Je,Jf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new PM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Nr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new vc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Va(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Hr(r,o,s),ds(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Us.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Mf[s.type],o=no[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Pt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Mf[s.type],l=no[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(f&&f!==h){let g=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,_=t.cache.get(x);_||(b=new l(o,g*f,s.count*f/u),_=new Ps(b,f/u),t.cache.add(x,_)),m=new ss(_,c,d%f/u,p)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new Pt(b,c,p);if(s.sparse!==void 0){let g=Mf.SCALAR,x=no[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,T=new x(a[1],_,s.sparse.count*g),S=new l(a[2],y,s.sparse.count*c);o!==null&&(m=new Pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,w=T.length;v<w;v++){let C=T[v];if(m.setX(C,S[v*c]),c>=2&&m.setY(C,S[v*c+1]),c>=3&&m.setZ(C,S[v*c+2]),c>=4&&m.setW(C,S[v*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Wg[d.magFilter]||Tn,u.minFilter=Wg[d.minFilter]||cs,u.wrapS=qg[d.wrapS]||ei,u.wrapT=qg[d.wrapT]||ei,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Kt&&u.minFilter!==Tn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let g=new An(m);g.needsUpdate=!0,f(g)}),t.load(Us.resolveURL(d,r.path),b,void 0,p)})})}let h=u.then(function(d){return l===!0&&o.revokeObjectURL(c),ds(d,a),d.userData.mimeType=a.mimeType||OM(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ua,ti.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Fa,ti.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return kt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ft.KHR_MATERIALS_UNLIT]){let h=s[ft.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Bn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Jt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Ft);let u=r.alphaMode||Sf.OPAQUE;if(u===Sf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Sf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==oi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==oi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==oi){let h=r.emissiveFactor;o.emissive=new Ie().setRGB(h[0],h[1],h[2],Bn)}return r.emissiveTexture!==void 0&&a!==oi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Jt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),ds(h,r),t.associations.set(h,{materials:e}),r.extensions&&Hr(s,h,r),h})}createUniqueName(e){let t=Ht.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Xg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=UM(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Xg(new St,l,t),l.mode===Fi.TRIANGLE_STRIP?d=d.then(f=>yf(f,Cc)):l.mode===Fi.TRIANGLE_FAN&&(d=d.then(f=>yf(f,$a))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?DM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let b=u[f],m=a[f],g,x=l[f];if(m.mode===Fi.TRIANGLES||m.mode===Fi.TRIANGLE_STRIP||m.mode===Fi.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,y=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&y?new Yo(b,x):new Ve(b,x),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Fi.LINES)g=new $o(b,x);else if(m.mode===Fi.LINE_STRIP)g=new Cr(b,x);else if(m.mode===Fi.LINE_LOOP)g=new Zo(b,x);else if(m.mode===Fi.POINTS)g=new Pr(b,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&FM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ds(g,r),m.extensions&&Hr(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Hr(s,h[0],r),h[0];let d=new at;r.extensions&&Hr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new bn(nh.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Fs(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ds(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Je;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Jo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],b=f.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",x)),l.push(p),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],b=h[3],m=h[4],g=[];for(let _=0,y=d.length;_<y;_++){let T=d[_],S=f[_],v=p[_],w=b[_],C=m[_];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,S,v,w,C);if(R)for(let N=0;N<R.length;N++)g.push(R[N])}let x=new Dr(r,void 0,g);return ds(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,BM)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new Da:l.length>1?u=new at:l.length===1?u=l[0]:u=new hn,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ds(u,r),r.extensions&&Hr(n,u,r),r.matrix!==void 0){let h=new Je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new at;n.name&&(r.name=s.createUniqueName(n.name)),ds(r,n),n.extensions&&Hr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(hh(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ti||d instanceof An)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}rr[r.path]===rr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(rr[r.path]){case rr.weights:u=Ls;break;case rr.rotation:u=Ds;break;case rr.translation:case rr.scale:u=tr;break;default:n.itemSize===1?u=Ls:u=tr;break}let h=s.interpolation!==void 0?LM[s.interpolation]:Tr,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let b=new u(c[f]+"."+rr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Yf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ds?jf:ph;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function zM(i,e,t){let n=e.attributes,s=new _i;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=Yf(no[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=Yf(no[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Xg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Kf[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return dt.workingColorSpace!==Bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),ds(i,e),zM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?NM(i,e.targets,t):i})}var Kg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var x=new Uint8Array(g.length),_=0;_<g.length;++_){var y=g.charCodeAt(_);x[_]=y>96?y-97:y>64?y-39:y+4}for(var T=0,_=0;_<g.length;++_)x[T++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,T)}function c(g,x,_,y,T,S,v){var w=g.exports.sbrk,C=y+3&-4,R=w(C*T),N=w(S.length),G=new Uint8Array(g.exports.memory.buffer);G.set(S,N);var D=x(R,y,T,N,S.length);if(D==0&&v&&v(R,C,T),_.set(G.subarray(R,R+y*T)),w(R-w(0)),D!=0)throw new Error("Malformed buffer data: "+D)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(g){var x={object:new Worker(g),pending:0,requests:{}};return x.object.onmessage=function(_){var y=_.data;x.pending-=y.count,x.requests[y.id][y.action](y.value),delete x.requests[y.id]},x}function p(g){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([x],{type:"text/javascript"}),y=URL.createObjectURL(_),T=h.length;T<g;++T)h[T]=f(y);for(var T=g;T<h.length;++T)h[T].object.postMessage({});h.length=g,URL.revokeObjectURL(y)}function b(g,x,_,y,T){for(var S=h[0],v=1;v<h.length;++v)h[v].pending<S.pending&&(S=h[v]);return new Promise(function(w,C){var R=new Uint8Array(_),N=++d;S.pending+=g,S.requests[N]={resolve:w,reject:C},S.object.postMessage({id:N,count:g,size:x,source:R,mode:y,filter:T},[R.buffer])})}function m(g){var x=g.data;self.ready.then(function(_){if(!x.id)return self.close();try{var y=new Uint8Array(x.count*x.size);c(_,_.exports[x.mode],y,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:y},[y.buffer])}catch(T){self.postMessage({id:x.id,count:x.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,x,_,y,T){c(r,r.exports.meshopt_decodeVertexBuffer,g,x,_,y,r.exports[l[T]])},decodeIndexBuffer:function(g,x,_,y){c(r,r.exports.meshopt_decodeIndexBuffer,g,x,_,y)},decodeIndexSequence:function(g,x,_,y){c(r,r.exports.meshopt_decodeIndexSequence,g,x,_,y)},decodeGltfBuffer:function(g,x,_,y,T,S){c(r,r.exports[u[T]],g,x,_,y,r.exports[l[S]])},decodeGltfBufferAsync:function(g,x,_,y,T){return h.length>0?b(g,x,_,u[y],l[T]):a.then(function(){var S=new Uint8Array(g*x);return c(r,r.exports[u[y]],S,g,x,_,r.exports[l[T]]),S})}}})();var bh=["#d4936b","#e0a078","#c98560","#9a5c40","#6e3f2c"];var kM=[["#efe2c4","#c9685c","#5c8c7c","#2e4066"],["#b84a38","#4a6a9a","#6a8a4a","#c89a3a"],["#e9ae24","#b8362c","#2c6a58","#34588c"],["#2c6466","#7a2c3a","#d8caa8","#2c4066"]],GM=["#263f6a","#a83a30","#1f5a4a","#2e4066"],i0=["#3f5b69","#34465e","#6e5a46","#d0662a","#34383e"],VM=["#35544a","#a63a34","#2e3a52","#2a3038","#d8a22a"],s0=["#cc5138","#23365c","#efb83c","#347a64","#3a404a"],Yg={pe:5,ye:5,ch:5,po:6,ba:4,so:2,cv:5,cc:5,ha:4,hc:4,att:3,pa:5,bt:5,pi:2,ta:2},HM={pe:0,ye:0,ch:2,po:3,ba:3,so:1,cv:1,cc:0,ha:0,hc:0,att:2,pa:0,bt:0,pi:0,ta:1},Jg=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}};function r0(){let i=Jg("bd_avatar");if(!i||!i.v2)try{for(let n of Object.keys(localStorage))if(/^sb-.*-auth-token$/.test(n)){let s=Jg(n),r=s&&(s.user||s.currentSession&&s.currentSession.user);r&&r.user_metadata&&r.user_metadata.avatar&&(i=r.user_metadata.avatar)}}catch{}let e=i&&i.v2,t={...HM};if(e)for(let n in Yg)Number.isInteger(e[n])&&e[n]>=0&&e[n]<Yg[n]&&(t[n]=e[n]);return t}var Jn=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e||i,t},si=i=>[1,3,5].map(e=>parseInt(i.substr(e,2),16)),Cn=i=>"rgb("+i.map(e=>Math.max(0,Math.min(255,Math.round(e)))).join()+")";function $f(i,e,t,n){let s=Jn(e),r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,e,e),r.globalCompositeOperation="destination-in",r.drawImage(t,0,0,e,e),i.globalCompositeOperation="multiply",i.drawImage(s,0,0),i.globalCompositeOperation="source-over"}function mh(i,e,t){let n=Jn(t),s=n.getContext("2d");return s.drawImage(i,0,0,t,t),s.globalCompositeOperation="multiply",s.fillStyle=e,s.fillRect(0,0,t,t),s.globalCompositeOperation="destination-in",s.drawImage(i,0,0,t,t),n}var _h=i=>()=>(i=i*16807%2147483647,i/2147483647);function WM(i,e,t){let n=Jn(t),s=n.getContext("2d"),r=t/2048,a=kM[i.ha][i.hc],o=(c,l,u,h)=>s.fillRect(c*t,l*t,u*t,h*t);if(i.t)s.fillStyle=Cn(si(i.t.fond).map(c=>c*1.1+6)),s.fillRect(0,0,t,t),i.t.f(s,t);else if(i.ha===0){s.fillStyle="#ece2cc",s.fillRect(0,0,t,t),s.fillStyle=GM[i.hc];for(let c=0;c<2048;c+=50)s.fillRect(0,(c+31)*r,t,19*r)}else if(i.ha===1)s.fillStyle=Cn(si(a).map(c=>c*1.12+18)),s.fillRect(0,0,t,t);else if(i.ha===2)s.fillStyle=Cn(si(a).map(c=>c*1.1)),s.fillRect(0,0,t,t);else{s.fillStyle=Cn(si(a).map(u=>u*1.25+14)),s.fillRect(0,0,t,t);let c=Jn(24,16),l=c.getContext("2d");l.strokeStyle="rgba(0,0,0,.30)",l.lineWidth=2.4,l.beginPath(),l.moveTo(0,3),l.lineTo(6,13),l.lineTo(12,3),l.lineTo(18,13),l.lineTo(24,3),l.stroke(),l.strokeStyle="rgba(255,255,255,.13)",l.beginPath(),l.moveTo(0,0),l.lineTo(6,10),l.lineTo(12,0),l.lineTo(18,10),l.lineTo(24,0),l.stroke(),s.fillStyle=s.createPattern(c,"repeat"),s.save(),s.scale(r*1.1,r*1.1),s.fillRect(0,0,t/r,t/r),s.restore(),s.fillStyle="rgba(0,0,0,.20)";for(let u of[.4,.47,.53,.6])o(u-.003,0,.006,.82);s.strokeStyle="rgba(0,0,0,.28)",s.lineWidth=7*r;for(let u of[.435,.565]){s.beginPath();for(let h=0;h<.82;h+=.002){let d=(u+.017*Math.sin(h*150))*t;h?s.lineTo(d,h*t):s.moveTo(d,0)}s.stroke(),s.beginPath();for(let h=0;h<.82;h+=.002){let d=(u-.017*Math.sin(h*150))*t;h?s.lineTo(d,h*t):s.moveTo(d,0)}s.stroke()}}if(s.globalCompositeOperation="multiply",s.drawImage(i.ha===1&&!i.t?e.h_carreaux:e.h_ombre,0,0,t,t),s.globalCompositeOperation="source-over",i.ha===2&&!i.t){s.fillStyle="rgba(236,238,232,.92)",o(.32,.7,.36,.022),o(.32,.075,.36,.022),o(0,.7,.31,.022),o(.69,.7,.31,.022),s.fillStyle="rgba(0,0,0,.16)",o(.488,.4,.003,.41),o(.51,.4,.003,.41),s.fillStyle="#efe9d6";for(let c=.46;c<.78;c+=.075)s.beginPath(),s.arc(.499*t,c*t,9*r,0,7),s.fill()}if(i.att===1&&!i.t){let c=Jn(t),l=c.getContext("2d"),u=(...d)=>{l.beginPath(),d.forEach(([f,p],b)=>b?l.lineTo(f*t,p*t):l.moveTo(f*t,p*t)),l.closePath(),l.fill()};l.fillStyle=Cn(si(i0[i.pa]).map(d=>d*1.1+8)),l.fillRect(.32*t,.665*t,.36*t,.16*t),l.fillRect(.32*t,0,.36*t,.1*t),u([.425,.53],[.575,.53],[.6,.68],[.4,.68]),u([.42,.09],[.58,.09],[.535,.2],[.465,.2]),u([.428,.545],[.452,.545],[.442,.33],[.418,.33]),u([.548,.545],[.572,.545],[.582,.33],[.558,.33]),u([.47,.19],[.5,.19],[.445,.34],[.418,.34]),u([.5,.19],[.53,.19],[.582,.34],[.555,.34]),l.strokeStyle="rgba(255,236,190,.45)",l.lineWidth=3*r,l.setLineDash([10*r,7*r]),l.strokeRect(.462*t,.572*t,.076*t,.06*t),l.beginPath(),l.moveTo(.43*t,.537*t),l.lineTo(.57*t,.537*t),l.stroke(),l.setLineDash([]),l.fillStyle="#d9b25a";for(let d of[.44,.56])l.beginPath(),l.arc(d*t,.549*t,12*r,0,7),l.fill();let h=Jn(t);h.getContext("2d").drawImage(c,0,0),l.globalCompositeOperation="multiply",l.drawImage(e.h_ombre,0,0,t,t),l.globalCompositeOperation="destination-in",l.drawImage(h,0,0),s.drawImage(c,0,0)}return s.globalCompositeOperation="destination-in",s.drawImage(e.m_haut,0,0,t,t),n}function qM(i,e,[t,n,s]){let r=Jn(e),a=r.getContext("2d"),o=(c,l)=>{a.fillStyle=l;for(let u of[.085,.185,.605,.705])a.fillRect(.3*e,(u-c)*e,.4*e,2*c*e);for(let u of[.415,.585])a.fillRect((u-c)*e,.2*e,2*c*e,.4*e)};return a.fillStyle=t,a.fillRect(0,0,e,e),o(.02,n),o(.0125,s),a.globalCompositeOperation="multiply",a.drawImage(i.h_ombre,0,0,e,e),a.globalCompositeOperation="destination-in",a.drawImage(i.h_gilet,0,0,e,e),r}function $g(i,e,t){let s=Jn(2048),r=s.getContext("2d"),a=si(bh[i.pe]),o=si(bh[0]);r.drawImage(e.h_corps,0,0,2048,2048),$f(r,2048,e.m_mains,Cn(a.map((l,u)=>255*Math.min(1,l/o[u]*.97))));{let l=Jn(2048),u=l.getContext("2d");u.fillStyle=Cn([44,38,28].map(h=>h*(i.pe>2?.45:1))),u.fillRect(0,0,2048,2048),u.globalCompositeOperation="destination-in",u.drawImage(e.m_mains,0,0,2048,2048),r.globalCompositeOperation="screen",r.drawImage(l,0,0),r.globalCompositeOperation="source-over"}if($f(r,2048,e.m_bas,Cn(si(i.t?i.t.pa:i0[i.pa]).map(l=>l*1.08+8))),$f(r,2048,e.m_bottes,Cn(si(i.t?i.t.bt:VM[i.bt]).map(l=>l*1.05))),i.ta){r.save(),r.globalAlpha=.62,r.strokeStyle="#1d2c44",r.lineWidth=7;for(let l of[.1,.9])r.setTransform(1,0,0,1,l*2048,.9*2048),r.beginPath(),r.arc(0,-26*1.25,26*.26,0,7),r.moveTo(0,-26),r.lineTo(0,26),r.moveTo(-26*.5,-26*.55),r.lineTo(26*.5,-26*.55),r.moveTo(-26*.85,26*.2),r.quadraticCurveTo(-26*.6,26,0,26),r.quadraticCurveTo(26*.6,26,26*.85,26*.2),r.stroke();r.restore()}let c=WM(i,e,2048);return r.drawImage(c,0,0),c.width=0,t&&r.drawImage(qM(e,2048,t),0,0),s}function XM(i,e){let t=Jn(e),n=t.getContext("2d"),s=.4985;n.save(),n.beginPath(),n.rect(0,0,s*e,e),n.clip(),n.drawImage(i.h_barbe,0,0,e,e),n.restore(),n.save(),n.beginPath(),n.rect(s*e,0,e,e),n.clip(),n.translate(2*s*e,0),n.scale(-1,1),n.drawImage(i.h_barbe,0,0,e,e),n.restore(),n.globalCompositeOperation="destination-in";let r=n.createLinearGradient(0,.325*e,0,.375*e);return r.addColorStop(0,"rgba(0,0,0,.0)"),r.addColorStop(1,"#000"),n.fillStyle=r,n.fillRect(0,0,e,e),n.globalCompositeOperation="source-atop",n.fillStyle="rgba(165,165,165,.72)",n.fillRect(0,0,e,e),t}function jM(i,e){let n=Jn(1024),s=n.getContext("2d"),r=si(bh[i.pe]),a=si(bh[0]),o=i.pe>2;s.drawImage(e.h_tete,0,0,1024,1024),s.globalCompositeOperation="multiply",s.fillStyle=Cn(r.map((b,m)=>255*Math.min(1,b/a[m]))),s.fillRect(0,0,1024,.72*1024),s.globalCompositeOperation="screen",s.fillStyle=Cn([40,31,22].map(b=>b*(o?.45:1))),s.fillRect(0,0,1024,.72*1024);let c=(b,m,g,x,_,y,T)=>{s.save(),s.globalCompositeOperation=b,s.translate(m*1024,g*1024),s.scale(x*1024,_*1024);let S=s.createRadialGradient(0,0,0,0,0,1);S.addColorStop(0,`rgba(${y},${T})`),S.addColorStop(.55,`rgba(${y},${T*.55})`),S.addColorStop(1,`rgba(${y},0)`),s.fillStyle=S,s.fillRect(-1,-1,2,2),s.restore()},l=o?.6:1;for(let b of[-1,1])c("multiply",.4985+b*.088,.345,.06,.045,"232,140,116",.3*l),c("multiply",.4985+b*.252,.365,.034,.06,"224,130,108",.34*l),c("multiply",.4985+b*.063,.262,.05,.02,"120,74,58",.42),c("multiply",.4985+b*.063,.298,.044,.016,"150,96,84",.4),c("multiply",.4985+b*.12,.375,.04,.05,"168,120,96",.28);c("multiply",.4985,.34,.03,.032,"230,138,114",.28*l),c("multiply",.4985,.44,.045,.01,"120,70,54",.38),c("screen",.4985,.225,.1,.045,"70,54,40",.35),c("screen",.4985,.31,.012,.045,"80,64,50",.4),c("multiply",.4985,.4175,.05,.0125,o?"150,84,78":"196,92,84",.8),c("multiply",.4985,.4165,.047,.003,"70,30,28",.75);let u=_h(5+i.pe);s.globalCompositeOperation="source-over";for(let b=0;b<9e3;b++){let m=(.24+.52*u())*1024,g=(.14+.36*u())*1024;s.fillStyle=u()<.6?"rgba(70,30,20,.055)":"rgba(255,225,200,.050)",s.fillRect(m,g,1.4,1.4)}for(let b=0;b<(i.po===1?260:46);b++){let m=u()<.5?-1:1,g=(.4985+m*u()*.13)*1024,x=(.3+.075*u())*1024;s.fillStyle="rgba(120,58,30,.16)",s.beginPath(),s.arc(g,x,.7+u()*1.1,0,7),s.fill()}{let x=si(["#436360","#4a6a84","#50331e","#54633a","#5d686f"][i.ye]);c("multiply",.262,.932,.07,.07,"214,200,190",1),c("multiply",.262,.905,.075,.03,"120,84,72",.65),s.fillStyle=Cn(x.map(y=>y*.4)),s.beginPath(),s.arc(268.288,954.368,18.5+1.2,0,7),s.fill();let _=s.createRadialGradient(268.288,954.368,5,268.288,954.368,18.5);_.addColorStop(0,Cn(x.map((y,T)=>y*.62+[34,20,4][T]))),_.addColorStop(.45,Cn(x.map(y=>y*1.06))),_.addColorStop(.8,Cn(x.map(y=>y*.82))),_.addColorStop(1,Cn(x.map(y=>y*.36))),s.fillStyle=_,s.beginPath(),s.arc(268.288,954.368,18.5,0,7),s.fill();for(let y=0;y<70;y++){let T=y/70*6.283+u()*.06,S=8+u()*3,v=18.5-2-u()*4;s.strokeStyle=u()<.5?"rgba(255,245,220,.16)":"rgba(0,0,0,.20)",s.lineWidth=.8,s.beginPath(),s.moveTo(268.288+Math.cos(T)*S,954.368+Math.sin(T)*S),s.lineTo(268.288+Math.cos(T)*v,954.368+Math.sin(T)*v),s.stroke()}s.fillStyle="#070504",s.beginPath(),s.arc(268.288,954.368,7.4,0,7),s.fill()}let h=Cn(si(Uc[i.po]).map(b=>b*(i.po===2||i.po===3?1.05:1.3)+4)),d=(()=>{let b=Jn(1024),m=b.getContext("2d");return m.drawImage(e.h_sourcils,0,0,1024,1024),m.globalCompositeOperation="source-atop",m.fillStyle="rgba(140,140,140,.75)",m.fillRect(0,0,1024,1024),b})(),f=mh(d,Cn(si(Uc[i.po]).map(b=>b*(i.po===0||i.po===4?.8:1.5)+10)),1024);s.globalAlpha=i.so?.92:.6,s.drawImage(f,0,0),i.so&&(s.globalAlpha=.35,s.drawImage(f,0,-2)),s.globalAlpha=1;let p=XM(e,1024);if(s.globalAlpha=i.ba===0||i.ba===2?i.po===2||i.po===3?.1:.05:0,s.globalAlpha&&s.drawImage(mh(p,"#5c4a42",1024),0,0),s.globalAlpha=1,i.ba){let b=mh(p,h,1024);if(i.ba===2){let m=b.getContext("2d"),g=Jn(1024),x=g.getContext("2d");x.filter="blur(5px)",x.fillStyle="#fff",x.beginPath(),x.moveTo(.415*1024,.41*1024),x.quadraticCurveTo(.45*1024,.352*1024,.487*1024,.35*1024),x.quadraticCurveTo(.53*1024,.352*1024,.565*1024,.41*1024),x.quadraticCurveTo(.53*1024,.392*1024,.487*1024,.391*1024),x.quadraticCurveTo(.445*1024,.392*1024,.415*1024,.41*1024),x.fill(),m.globalCompositeOperation="destination-in",m.drawImage(g,0,0)}if(s.globalAlpha=i.ba===1?.62:.92,s.drawImage(b,0,0),s.globalAlpha=1,i.ba>1){let m=Jn(256);m.getContext("2d").drawImage(b,0,0,256,256),n.barbe=m}}return i.cv===1&&s.drawImage(mh(e.h_bonnet,Cn(si(s0[i.cc]).map(b=>b*1.5)),1024),0,0),n}function KM(i){if(i.userData.chair)return;i.userData.chair=1;let e=i.onBeforeCompile;i.onBeforeCompile=(t,n)=>{e&&e.call(i,t,n),t.fragmentShader=t.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
float oeil=1.-smoothstep(.055,.065,distance(vMapUv,vec2(.262,.068)));{float nez=1.-smoothstep(.012,.045,length((vMapUv-vec2(.4985,.668))*vec2(1.,.6))),lev=1.-smoothstep(.6,1.,length((vMapUv-vec2(.4985,.5825))/vec2(.05,.012)));roughnessFactor=mix(mix(mix(roughnessFactor,.50,nez),.42,lev),.10,oeil);}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
{float nl=dot(normal,directionalLights[0].direction),w=smoothstep(-.30,.08,nl)*(1.-smoothstep(.08,.55,nl));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.95,.22,.10)*directionalLights[0].color*w*.055*(1.-oeil);}`)},i.customProgramCacheKey=()=>"chair",i.needsUpdate=!0}var Be={y:.004,z:.868,rx:.0835,ry:.108,rz:.106};function Xr(i,e,t=0){let n=e-Be.z,s,r=1,a=Be.y;if(n>=0)s=Math.sqrt(Math.max(0,1-(n/(Be.rz+t))**2));else{let l=Math.min(1,-n/.11);s=1-.34*l*l,r=(1-.14*l*l)/s}let o=Math.sin(i)*(Be.rx+t)*s*r,c=-Math.cos(i)*(Be.ry+t+.006*Math.max(0,Math.cos(i)))*s;return[o,a+c,e]}function YM(i,e){let t=Jn(256),n=t.getContext("2d",{willReadFrequently:!0});for(let d=0;d<8;d++)n.drawImage(e,Math.cos(d*.785)*2,Math.sin(d*.785)*2,256,256);let s=n.getImageData(0,0,256,256).data,r=i.attributes.position,a=i.attributes.uv,o=i.attributes.normal,c=new Float32Array(r.count*3),l=new Float32Array(r.count*3),u=0;for(let d=0;d<r.count;d++){let f=r.getX(d),p=r.getY(d),b=r.getZ(d),m=o.getX(d),g=o.getY(d),x=o.getZ(d),_=a.getX(d),y=1-a.getY(d);if(b>.765&&s[(Math.min(255,Math.max(0,y*256|0))*256+Math.min(255,Math.max(0,_*256|0)))*4+3]>20){let T=Math.atan2(f/Be.rx,-(p-Be.y)/Be.ry),S=b;if(b>Be.z){let N=Math.hypot(f/Be.rx,(p-Be.y)/Be.ry,(b-Be.z)/Be.rz);S=Be.z+(b-Be.z)/N}let v=Xr(T,S),w=Math.hypot(f,p-Be.y);(Math.hypot(v[0],v[1]-Be.y)<w||b>Be.z)&&([f,p,b]=v),m=f/Be.rx**2,g=(p-Be.y)/Be.ry**2,x=Math.max(0,b-Be.z)/Be.rz**2;let R=Math.hypot(m,g,x)||1;m/=R,g/=R,x/=R,u++}c.set([f,p,b],d*3),l.set([m,g,x],d*3)}let h=i.clone();return h.setAttribute("position",new Pt(c,3)),h.setAttribute("normal",new Pt(l,3)),h}var hi=Math.PI,Bs=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function Fc(i){let e=Math.abs(i)*180/hi;e>180&&(e=360-e);let t=[[0,.941],[28,.939],[46,.928],[56,.912],[63,.868],[70,.836],[80,.834],[86,.857],[104,.858],[117,.832],[130,.814],[150,.794],[180,.788]],n=1;for(;t[n][0]<e;)n++;let s=(e-t[n-1][0])/(t[n][0]-t[n-1][0]);return t[n-1][1]+(t[n][1]-t[n-1][1])*s}var Uc=["#cfcac0","#8a4422","#1b1512","#46301f","#b08d58","#77767a"],Zg=(i,e)=>{let t=1,n=0;for(;i>0;)t/=e,n+=t*(i%e),i=Math.floor(i/e);return n};function a0(i,e){let t=9;for(let n=-14;n<=14;n++){let s=i+n*.05,r=Math.hypot(n*.05*.095,Math.max(0,e-Fc(s))*(e>Fc(s)?1:0));r<t&&(t=r)}return e<Fc(i)?0:t}var o0=(i,e)=>Math.hypot(i*1.05,e-.01)-.07;function Qg(i,e){if(i[2]>Be.z){let t=Math.hypot(i[0]/(Be.rx+e),(i[1]-Be.y)/(Be.ry+e+.004),(i[2]-Be.z)/(Be.rz+e));t<1&&(i[0]/=t,i[1]=Be.y+(i[1]-Be.y)/t,i[2]=Be.z+(i[2]-Be.z)/t)}else if(i[2]>.76){let t=Xr(Math.atan2(i[0]/Be.rx,-(i[1]-Be.y)/Be.ry),i[2],e),n=Math.hypot(t[0],t[1]-Be.y),s=Math.hypot(i[0],i[1]-Be.y);if(s<n){let r=n/(s||1e-6);i[0]*=r,i[1]=Be.y+(i[1]-Be.y)*r}}return i}var di={n:i=>{let e=Math.hypot(...i)||1;return i.map(t=>t/e)},x:(i,e)=>[i[1]*e[2]-i[2]*e[1],i[2]*e[0]-i[0]*e[2],i[0]*e[1]-i[1]*e[0]]},xh=i=>di.n([i[0]/Be.rx**2,(i[1]-Be.y)/Be.ry**2,Math.max(-.02,i[2]-Be.z)/Be.rz**2]),vh=class{constructor(){this.V=[],this.N=[],this.H=[],this.G=[],this.I=[]}pose(e,t,n,s,r=0){let a=e.length-1,o=this.V.length/3;for(let c=0;c<=a;c++){let l=e[Math.max(0,c-1)],u=e[Math.min(a,c+1)],h=di.n([u[0]-l[0],u[1]-l[1],u[2]-l[2]]),d=s||xh(e[c]),f=di.n(di.x(h,d)),p=c/a,b=t*(p<.25?.65+1.4*p:1-.82*((p-.25)/.75)**1.7)*.5;for(let m of[-1,1])this.V.push(e[c][0]+f[0]*b*m-d[0]*b*.3,e[c][1]+f[1]*b*m-d[1]*b*.3,e[c][2]+f[2]*b*m-d[2]*b*.3),this.N.push(...di.n([d[0]+f[0]*m*.32,d[1]+f[1]*m*.32,d[2]+f[2]*m*.32])),this.H.push((m+1)/2,p,n,r),this.G.push(...h);if(c<a){let m=o+c*2;this.I.push(m,m+1,m+2,m+1,m+3,m+2)}}}geo(){let e=new St,t=(n,s,r)=>e.setAttribute(n,new tt(s,r));return t("position",this.V,3),t("normal",this.N,3),t("meche",this.H,4),t("fil",this.G,3),e.setIndex(this.I),e}},c0=`float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
`;function l0(i,e,t={}){let n=i({color:new Ie(e),roughness:.95,envMapIntensity:.22,side:Ft}),s=n.onBeforeCompile;n.onBeforeCompile=(a,o)=>{s&&s.call(n,a,o),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 meche;attribute vec3 fil;varying vec4 vM;varying vec3 vT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=meche;vT=normalMatrix*fil;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vM;varying vec3 vT;
`+c0).replace("#include <color_fragment>",`#include <color_fragment>
{float N=${(t.brins||9).toFixed(1)},c=vM.x*N,w=fwidth(c),net=1.-smoothstep(.35,1.1,w);float id=floor(c),r=h1(vec2(id,vM.z*91.));if(net>.05&&vM.y>.52+.48*r+.25*(1.-net))discard;
float fil_=mix(.82,.60+.55*r,net)*mix(1.,.72+.28*sin(fract(c)*3.1416),net);diffuseColor.rgb*=fil_*mix(${(t.racine||.42).toFixed(2)},1.06,smoothstep(0.,.75,vM.y))*(.86+.28*vM.z)*(1.-vM.w);}`).replace("#include <normal_fragment_begin>","float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`{vec3 T_=normalize(vT),L_=directionalLights[0].direction,V_=normalize(vViewPosition),H_=normalize(L_+V_);float d=(vM.z-.5)*.22,a=dot(T_,H_);
float s1=pow(max(0.,1.-(a+.06+d)*(a+.06+d)),90.),s2=pow(max(0.,1.-(a-.10+d)*(a-.10+d)),26.);float jour=smoothstep(.02,.5,dot(reflectedLight.directDiffuse,vec3(1.))/max(.02,dot(diffuseColor.rgb*directionalLights[0].color,vec3(1.)))*3.1416);
vec3 bc=normalize(diffuse+.02);outgoingLight+=directionalLights[0].color*jour*(s1*.016+s2*.10*bc*min(1.,.25+3.*dot(diffuse,vec3(.33))))*(1.-vM.w)*smoothstep(0.,.35,vM.y);}
#include <opaque_fragment>`)};let r="meche"+(t.brins||9)+(t.racine||"");return n.customProgramCacheKey=()=>r,n}function JM(i,e,t){let r=[],a=[],o=[],c=[];for(let f=0;f<=22;f++)for(let p=0;p<=80;p++){let b=(p/80*2-1)*hi,m=Fc(b),g=m+(Be.z+Be.rz-4e-4-m)*Math.sin(f/22*hi/2),x=Xr(b,g,9e-4);r.push(...x),a.push(...xh(x));let _=a0(b,g);i.ch===1&&(_=Math.min(_,Math.max(0,o0(x[0],x[1]))*.8,x[1]<-.05?0:9)),t>1&&(_*=Bs(.93,.905,g)),o.push(_)}for(let f=0;f<22;f++)for(let p=0;p<80;p++){let b=f*81+p;c.push(b,b+1,b+80+1,b+1,b+80+2,b+80+1)}let l=new St;l.setAttribute("position",new tt(r,3)),l.setAttribute("normal",new tt(a,3)),l.setAttribute("bord",new tt(o,1)),l.setIndex(c);let u=e({color:new Ie(Uc[i.po]).multiplyScalar(.5),roughness:.95,envMapIntensity:.3,side:Ft,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),h=u.onBeforeCompile;u.onBeforeCompile=(f,p)=>{h&&h.call(u,f,p),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float bord;varying float vB;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vB=bord;vO=position;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vB;varying vec3 vO;
`+c0).replace("#include <color_fragment>",`#include <color_fragment>
{float b=n1(vec2(atan(vO.x,-vO.y)*190.,vO.z*330.));diffuseColor.a=smoothstep(.0005,${i.ch===1||i.ch===2?".017":".009"},vB+(b-.5)*.007);diffuseColor.rgb*=.8+.4*b;}`)},u.customProgramCacheKey=()=>"racines"+i.ch;let d=new Ve(l,u);return d.renderOrder=1,d}function $M(i,e){if(!i.ch)return null;let t=new vh,n=_h(31+i.ch),s=i.cv,r=new at,a=i.cv===1,o=[0,1700,2900,1250,1e3][i.ch];for(let l=1;l<=o;l++){let u=(Zg(l,2)*2-1)*hi,h=Fc(u)+(n()-.5)*.004,d=Be.z+Be.rz-.001,f=h+(d-h)*Zg(l,3),p=Xr(u,f,5e-4),b=a0(u,f),m=xh(p),g=n();if(s>1&&f>.915||a&&(f>.85||Math.abs(u)<1.75)||f<h+5e-4)continue;let x=Bs(.905,.95,f),_=Bs(.03,-.08,p[1]),y=Bs(0,.014,b),T=[p],S,v,w,C,R,N=0;if(i.ch===1){if(o0(p[0],p[1])<.004*n()||p[1]<-.05)continue;C=.013+.006*n(),S=2,v=.004,R=.38,w=[0,.55,-1]}else if(i.ch===2){C=(.013+.006*n())*(1-x)+x*(.026+.02*_+.01*n()),C*=.45+.55*y,S=x>.3?4:2,v=.0036+.0034*x,R=.3+x*(.42+.55*_);let O=[0,.5,-1],P=[.55+.25*(n()-.5),.75,.1];w=O.map((B,X)=>B*(1-x)+P[X]*x)}else i.ch===4&&(C=(.075+.105*x)*(.8+.35*n())*(.35+.65*y),Math.abs(u)<1.55&&x<.5&&(C*=.62),S=9,v=.0105,R=.1+.22*_*x,w=[Math.sign(p[0])*.1*x,1.3,-.55*(1-x)]);if(i.ch===3){let O=(.03+.014*n())*(.35+.65*y)*(.55+.45*Bs(.82,.93,f)),P=.0062+.0032*n(),B=n()*6.28,X=(1.5+.8*n())*hi,W=di.n(di.x(m,[.3,.2,1])),J=di.x(m,W),ue=di.n([m[0]+(n()-.5)*.9,m[1]+(n()-.5)*.9,m[2]+(n()-.5)*.9]);T=[];for(let be=0;be<=9;be++){let $=be/9,de=B+X*$,se=P*Math.min(1,$*4);T.push(Qg([0,1,2].map(he=>p[he]+ue[he]*O*$*.72+(W[he]*Math.cos(de)+J[he]*Math.sin(de))*se),.001))}t.pose(T,.0066,g,null,0);continue}let G=.0012+.0045*g*(i.ch===4?1.7:1),D=p.slice(),V=(n()-.5)*.3,Y=(n()-.5)*.3;for(let O=1;O<=S;O++){let P=O/S,B=xh(D),X=w[0]*B[0]+w[1]*B[1]+w[2]*B[2],W=R*(1-P*(i.ch===4?1:.72)),J=i.ch===4?1.25*Bs(.02,.1,D[1])+P*.3:.3*P*(1-x*.5),ue=[w[0]-B[0]*X+V,w[1]-B[1]*X+Y,w[2]-B[2]*X-J];ue=di.n(ue),ue=di.n([ue[0]+B[0]*W*1.6,ue[1]+B[1]*W*1.6,ue[2]+B[2]*W*1.6]),D=Qg([0,1,2].map(be=>D[be]+ue[be]*C/S),G*Math.min(1,P*2)),s>1&&D[2]>.905&&(D[2]=.905),T.push(D)}t.pose(T,v*(.75+.5*n())*(.55+.45*y),g,null,.12*(1-y))}let c=new Ve(t.geo(),l0(e,Uc[i.po],{brins:i.ch===3?5:9,racine:i.ch===3?.3:.42}));return c.castShadow=!0,r.add(c),a||r.add(JM(i,e,s)),r}function ZM(i,e,t,n){if(!e||!t||i.ba<2)return null;let s=256,r=t.getContext("2d",{willReadFrequently:!0}).getImageData(0,0,s,s).data,a=(g,x)=>r[(Math.min(s-1,Math.max(0,(1-x)*s|0))*s+Math.min(s-1,Math.max(0,g*s|0)))*4+3]/255,o=e.attributes.position,c=e.attributes.normal,l=e.attributes.uv,u=e.index,h=_h(77),d=new vh,f=[],p=0;for(let g=0;g<u.count;g+=3){let x=[u.getX(g),u.getX(g+1),u.getX(g+2)],_=x.map(C=>a(l.getX(C),l.getY(C))),y=x.reduce((C,R)=>C+l.getX(R),0)/3,T=x.reduce((C,R)=>C+l.getY(R),0)/3;if(Math.max(..._,a(y,T))<.15||T<.3)continue;let S=x.map(C=>[o.getX(C),o.getY(C),o.getZ(C)]),v=di.x(S[1].map((C,R)=>C-S[0][R]),S[2].map((C,R)=>C-S[0][R])),w=Math.hypot(...v)/2;p+=w,f.push([p,x,S])}if(!p)return null;let b=i.ba===3?3400:800;for(let g=0;g<b;g++){let x=h()*p,_=0,y=f.length-1;for(;_<y;){let be=_+y>>1;f[be][0]<x?_=be+1:y=be}let[,T,S]=f[_],v=h(),w=h();v+w>1&&(v=1-v,w=1-w);let C=[1-v-w,v,w],R=be=>T.reduce(($,de,se)=>$+be(de)*C[se],0),N=a(R(be=>l.getX(be)),R(be=>l.getY(be)));if(N<.18+.3*h())continue;let G=1-(1-Bs(.722,.745,R(be=>o.getZ(be))))*.75,D=[0,1,2].map(be=>S.reduce(($,de,se)=>$+de[be]*C[se],0)),V=di.n([R(be=>c.getX(be)),R(be=>c.getY(be)),R(be=>c.getZ(be))]),Y=D[2]>.768&&Math.abs(D[0])<.036&&D[1]<-.075,O=Bs(.785,.755,D[2]),P=(Y?.0062:(.0058+.0062*O)*G)*(.75+.5*h())*(.6+.4*N)*(Y?Bs(.774,.787,D[2]):1),B=Y?[Math.sign(D[0])*(.7+Math.abs(D[0])*30),-.1,-.55]:[D[0]*2.2,.2-.55*O,-1],X=B[0]*V[0]+B[1]*V[1]+B[2]*V[2],W=(h()-.5)*.5;if(Y&&D[2]<.778)continue;let J=[D.map((be,$)=>be-V[$]*6e-4)],ue=J[0];for(let be=1;be<=2;be++){let $=(Y?.22:.5)*(1-be*.3),de=di.n([B[0]-V[0]*X+W,B[1]-V[1]*X,B[2]-V[2]*X]);ue=ue.map((se,he)=>se+(de[he]+V[he]*$)*P/2),J.push(ue)}d.pose(J,(Y?.002:.0026)*(.7+.6*h()),h(),V)}let m=new Ve(d.geo(),l0(n,Uc[i.po],{brins:6,racine:.55}));return m.castShadow=!0,m}function e0(i,e,t={}){let r=[],a=[],o=[];for(let u=0;u<=14;u++)for(let h=0;h<=48;h++){let d=(h/48*2-1)*hi,f=i(d),p=Be.z+Be.rz+e,b=Math.sin(u/14*hi/2),m=f+(p-2e-4-f)*b,g=Xr(d,m,e+(t.gonfle?t.gonfle(d,b):0));r.push(...g),a.push(h/48,b)}for(let u=0;u<14;u++)for(let h=0;h<48;h++){let d=u*49+h;o.push(d,d+1,d+48+1,d+1,d+48+2,d+48+1)}let c=new St;c.setAttribute("position",new tt(r,3)),c.setAttribute("uv",new tt(a,2)),c.setIndex(o),c.computeVertexNormals();let l=c.attributes.normal;for(let u=0;u<=14;u++){let h=u*49,d=h+48,f=l.getX(h)+l.getX(d),p=l.getY(h)+l.getY(d),b=l.getZ(h)+l.getZ(d),m=Math.hypot(f,p,b)||1;for(let g of[h,d])l.setXYZ(g,f/m,p/m,b/m)}return c}function t0(i,e,t,n,s){let o=[],c=[],l=[];for(let f of[0,1])for(let p=0;p<=6;p++)for(let b=0;b<=24;b++){let m=b/24*2-1,g=m*s,x=Xr(g,i(g),e),_=p/6,y=t*Math.sqrt(Math.max(0,1-m*m))*_;o.push(x[0]*(1+.1*_*(1-Math.abs(m))),x[1]-y,x[2]-n*_*_-.01*m*m*_*4*0-.018*m*m*Math.min(1,y/.02)-f*.0028),l.push(b/24,_)}let u=25,h=u*7;for(let f=0;f<2;f++)for(let p=0;p<6;p++)for(let b=0;b<24;b++){let m=f*h+p*u+b;f?c.push(m,m+u,m+1,m+1,m+u,m+u+1):c.push(m,m+1,m+u,m+1,m+u+1,m+u)}for(let f=0;f<24;f++){let p=6*u+f;c.push(p,p+1,p+h,p+1,p+h+1,p+h)}let d=new St;return d.setAttribute("position",new tt(o,3)),d.setAttribute("uv",new tt(l,2)),d.setIndex(c),d.computeVertexNormals(),d}var Zf=(i,e,t)=>{let n=Jn(i,e);t(n.getContext("2d"),i,e);let s=new Qs(n);return s.colorSpace=Jt,s.anisotropy=8,s.wrapS=ei,s},Qf=(i,e,t,n=.07)=>{let s=_h(7);for(let r=0;r<e*t/7;r++)i.fillStyle=s()<.5?`rgba(0,0,0,${n})`:`rgba(255,255,255,${n})`,i.fillRect(s()*e,s()*t,1.6,1.6)};function QM(i,e){let t=new at,n=s0[i.cc],s=(r,a)=>{let o=new Ve(r,e({roughness:.85,side:Ft,...a}));return o.castShadow=!0,t.add(o),o};if(i.cv===3){let r=c=>.918-.012*(1-Math.cos(c))/2*1.6;s(e0(r,.011,{gonfle:(c,l)=>.004*Math.sin(l*hi)}),{map:Zf(1024,256,(c,l,u)=>{c.fillStyle=n,c.fillRect(0,0,l,u),Qf(c,l,u);for(let h=0;h<6;h++){let d=(h+.5)/6*l;c.fillStyle="rgba(0,0,0,.38)",c.fillRect(d-1.5,0,3,u),c.strokeStyle="rgba(255,255,255,.28)",c.setLineDash([5,4]),c.lineWidth=1.6;for(let f of[-7,7])c.beginPath(),c.moveTo(d+f,0),c.lineTo(d+f,u),c.stroke()}c.fillStyle="rgba(0,0,0,.22)",c.fillRect(0,u-22,l,3),c.setLineDash([]),c.strokeStyle="#fff3dc",c.lineWidth=7,c.lineCap="round",c.save(),c.translate(l/2,u*.62),c.scale(.62,1),c.beginPath(),c.arc(0,-44,9,0,7),c.moveTo(0,-34),c.lineTo(0,34),c.moveTo(-18,-20),c.lineTo(18,-20),c.moveTo(-32,8),c.quadraticCurveTo(-22,34,0,34),c.quadraticCurveTo(22,34,32,8),c.stroke(),c.restore()})}),s(t0(r,.011-.001,.072,.012,1.02),{color:new Ie(n).multiplyScalar(.86)});let o=s(new Yi(.007,12,8),{color:n});o.position.set(0,Be.y,Be.z+Be.rz+.011+.001),o.scale.z=.6}else if(i.cv===2){let r=g=>.922-.01*(1-Math.cos(g))/2,c=[],l=[],u=[],h=[[0,0],[6e-4,.034],[.02,.046],[.026,.055],[.02,.063],[-.02,.066],[-.1,.067]];h.forEach(([g,x],_)=>{for(let y=0;y<=48;y++){let T=(y/48*2-1)*hi,S=Xr(T,r(T),.011),v=Math.hypot(S[0],S[1]-Be.y),w=Math.max(0,(v+g)/v);c.push(S[0]*w,Be.y+(S[1]-Be.y)*w,r(T)+x+(_>1?.01*(1+Math.cos(T))/2:0)),l.push(y/48,_/(h.length-1))}});for(let g=0;g<h.length-1;g++)for(let x=0;x<48;x++){let _=g*49+x;u.push(_,_+1,_+48+1,_+1,_+48+2,_+48+1)}let d=new St;d.setAttribute("position",new tt(c,3)),d.setAttribute("uv",new tt(l,2)),d.setIndex(u),d.computeVertexNormals(),s(d,{map:Zf(1024,192,(g,x,_)=>{g.fillStyle=n,g.fillRect(0,0,x,_),Qf(g,x,_),g.fillStyle="#182238",g.fillRect(0,_*5/6,x,_/6),g.fillStyle="#d9a93e",g.fillRect(0,_*5/6-3,x,5),g.fillRect(0,_-6,x,6)})}),s(t0(r,.011-.001,.05,.016,.98),{color:"#15161a",roughness:.22});let f={color:"#d9a441",roughness:.32,metalness:.8},p=s(new ci(.0125,.0125,.004,20),f);p.position.set(0,-(Be.ry+.011)-.006+Be.y+.003,.947);let b=s(new Lr(.0055,.0013,6,16,hi),{color:"#182238"});b.position.set(0,p.position.y-.0026,.947),b.rotation.set(hi/2,0,0),b.rotation.x=-hi/2,s(new zn(.0018,.002,.014),{color:"#182238"}).position.set(0,p.position.y-.0026,.947)}else if(i.cv===4){let r=d=>.925-.04*(1-Math.cos(d))/2,o=d=>Zf(1024,256,(f,p,b)=>{f.fillStyle=n,f.fillRect(0,0,p,b),Qf(f,p,b,.05),f.fillStyle="#fff4e2";for(let m=0;m<7;m++)for(let g=0;g<22;g++)f.beginPath(),f.ellipse((g+m%2/2)*p/22,(m+.5)*b/7,6.5,7.15,0,0,7),f.fill();f.fillStyle="rgba(0,0,0,.18)",f.fillRect(0,b-14,p,3)}),c=o();s(e0(r,.0125,{gonfle:(d,f)=>.0018*Math.sin(d*7+f*5)*(1-f)}),{map:c});let l=s(new Yi(.012,14,10),{map:c}),u=Be.y+Be.ry+.0125+.004,h=r(hi)+.01;l.position.set(0,u,h),l.scale.set(1.3,.9,.9);for(let d of[-1,1]){let f=new kn(.026,.085,4,8),p=f.attributes.position;for(let b=0;b<p.count;b++){let m=.5-p.getY(b)/.085,g=p.getX(b)*(.35+.9*m);p.setXYZ(b,g*.8+d*(.004+.028*m)+0,u+.006+.02*Math.sin(m*2.4)+.003*Math.sin(m*9+g*80),h-.08*m)}f.computeVertexNormals(),s(f,{map:c})}}return t.children.length?t:null}function eS(i){let e=new at,t=(r,a)=>{let o=new Ve(r,i(a));return o.castShadow=!0,e.add(o),o},n=new er([[.014,-.128,.779],[.022,-.15,.777],[.029,-.17,.768],[.032,-.182,.762]].map(r=>new L(...r)));t(new pc(n,12,.0032,8),{color:"#1b1310",roughness:.3});let s=t(new dc([[0,-.012],[.008,-.011],[.0115,-.004],[.0118,.008],[.0108,.018],[.0082,.018],[.0078,.004],[0,.002]].map(r=>new Me(...r)),20),{color:"#5a2f1a",roughness:.35,side:Ft});return s.rotation.x=hi/2,s.position.set(.033,-.188,.77),e}var tS=i=>["h_corps","h_ombre","h_carreaux","m_haut","m_bas","m_bottes","m_mains","h_tete","h_barbe","h_sourcils","h_bonnet",...i?["h_gilet"]:[]],u0=(i,e)=>e?{...i,t:e,...e.cv===void 0?{}:{cv:e.cv},...e.cc===void 0?{}:{cc:e.cc}}:i;async function h0(i,e,{gilet:t=null,url:n=r=>r,mat:s=r=>new kt(r)}={}){let r={};await Promise.all(tS(t).map(f=>new Promise((p,b)=>{let m=new Image;m.onload=()=>{r[f]=m,p()},m.onerror=()=>b(new Error("calque "+f)),m.src=n("perso/"+f+".webp")})));let a=f=>{let p=new Qs(f);return p.flipY=!0,p.colorSpace=Jt,p.anisotropy=8,p.wrapS=p.wrapT=ei,p.onUpdate=()=>{p.onUpdate=null,setTimeout(()=>{f.width=f.height=1},0)},p},o=null,c=null,l=null;i.corps.traverse(f=>{if(!f.isSkinnedMesh)return;let p=f.skeleton.bones.findIndex(b=>/Head$/.test(b.name));/head/i.test(f.userData.zone||"")&&(o=f),p>=0&&!c&&(c=f.skeleton.bones[p],l=f.skeleton.boneInverses[p])}),i.mats.body.map=a($g(e,r,t));let u=jM(e,r),h=u.barbe;i.mats.head.map=a(u),KM(i.mats.head),i.mats.body.needsUpdate=i.mats.head.needsUpdate=!0,e.cv!==1&&o&&(o.geometry=YM(o.geometry,r.h_bonnet));let d=new at;d.matrixAutoUpdate=!1,d.matrix.copy(l),c&&c.add(d);for(let f of[e.cv===1&&e.ch!==4?null:$M(e,s),h&&o?ZM(e,o.geometry,h,s):null,QM(e,s),e.pi?eS(s):null])f&&(d.add(f),f.traverse(p=>{p.isMesh&&(p.frustumCulled=!1,p.receiveShadow=!0)}));return{otes:()=>{d.removeFromParent(),d.traverse(f=>{f.isMesh&&f.geometry.dispose()});for(let f of[i.mats.body,i.mats.head])f.map&&f.map.dispose()},gilet:f=>{let p=i.mats.body.map;i.mats.body.map=a($g(e,r,f)),p.dispose()}}}var n0=[["flane",.57,.9,.69],["marche",1,1.2,.65],["trot",2.4,1.85,.73],["course",3.2,2.34,.77]],qr=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function d0(i,e,t,n=0){let s=i.act,r=[0,0,0,0];i.t=(i.t||0)+((n?1:0)-(i.t||0))*Math.min(1,e*9);let a=qr(.04,.4,t)*(1-i.t),o=qr(.65,1.05,t),c=qr(1.45,2.35,t),l=qr(2.6,3.5,t);r[0]=1-o,r[1]=o*(1-c),r[2]=c*(1-l),r[3]=l;let u=0;n0.forEach(([p,,b],m)=>u+=r[m]*b),i.ph=((i.ph||0)+Math.max(0,t)/u*e)%1,t<.04&&i.ph0!==0&&(i.ph0=0),n0.forEach(([p,,,b],m)=>{let g=s[p];g&&(g.isRunning()||g.play(),g.timeScale=0,g.time=(i.ph+b)%1*g.getClip().duration,g.setEffectiveWeight(r[m]*a))}),s.travail&&(s.travail.setEffectiveWeight(i.t),s.travail.setEffectiveTimeScale(1.5)),i.oisif=t<.05&&!n?(i.oisif||0)+e:0;let h=(i.oisif+4)%19,d=s.regarde?qr(12,13,h)*(1-qr(16.4,17.4,h)):0,f=Math.max(0,1-a-i.t);s.regarde&&(s.regarde.isRunning()||s.regarde.play(),s.regarde.setEffectiveWeight(f*d)),s.repos.setEffectiveWeight(f*(1-d)),i.vit=t}var nS=["Head","Neck","Spine","Spine1","Spine2","Pelvis","L_Clavicle","R_Clavicle","LEye","REye","MJaw"],iS=["LEyeBlinkTop","REyeBlinkTop","LEyeBlinkBottom","REyeBlinkBottom","MMiddleEyebrow","LInnerEyebrow","RInnerEyebrow","LOuterEyebrow","ROuterEyebrow","LMouthCorner","RMouthCorner"],ep=new L(1,0,0),Wr=new L(0,1,0),ar=new L(0,0,1),gh=new Nt;function Oc(i,e,t={}){let n=i.vie;n||(n=i.vie={t:Math.random()*20,os:{},q:{},p:{},cl:1+Math.random()*2,f:0,rx:0,ry:0,gx:0,gy:0,ox:0,oy:0,vers:1,cap:null,tr:0,acc:0,v:0},i.corps.traverse(R=>{if(R.isBone){let N=R.name.replace(/^Bip01_?/,"");nS.includes(N)&&!n.os[N]?(n.os[N]=R,n.q[N]=R.quaternion.clone()):iS.includes(N)&&!n.os[N]&&(n.os[N]=R,n.p[N]=R.position.clone())}}));for(let R in n.q)n.os[R].quaternion.copy(n.q[R]);i.mx.update(e);for(let R in n.q)n.q[R].copy(n.os[R].quaternion);if(!n.os.Head||e<=0)return;n.t+=e;let s=n.t,r=t.v===void 0?i.vit||0:t.v,a=R=>Math.min(1,e*R),o=(R,N,G)=>{let D=n.os[R];D&&D.quaternion.multiply(gh.setFromAxisAngle(N,G))},c=(R,N,G=0)=>{let D=n.os[R];D&&D.position.set(n.p[R].x+N,n.p[R].y+G,n.p[R].z)},l=i.o.rotation.y,u=n.cap===null?0:l-n.cap;n.cap=l,u=Math.atan2(Math.sin(u),Math.cos(u))/Math.max(e,.004),n.tr+=(Math.max(-3.5,Math.min(3.5,u))-n.tr)*a(7),n.acc+=(Math.max(-9,Math.min(9,(r-n.v)/Math.max(e,.004)))-n.acc)*a(6),n.v=r;let h=Math.min(1,r/3.4),d=qr(.1,.8,r);n.f+=(h-n.f)*a(h>n.f?.35:.12),n.ps=(n.ps||0)+e*(1.45+n.f*3.4);let f=Math.sin(n.ps),p=.01+.02*n.f;o("Spine1",ar,-f*p*.6),o("Spine2",ar,-f*p),o("Neck",ar,f*p*1.1),o("L_Clavicle",Wr,f*p*.9),o("R_Clavicle",Wr,-f*p*.9);let b=(Math.sin(s*.41)+.5*Math.sin(s*.23+1))*.014*(1-d);o("Spine",Wr,b),o("Spine2",Wr,-b*.7);let m=-n.tr*.04*(.25+.75*h)*d,g=Math.max(-.11,Math.min(.16,n.acc*.016))+h*.02;if(o("Spine",Wr,m),o("Spine1",Wr,m*.6),o("Head",Wr,-m*.9),o("Spine",ar,g),o("Neck",ar,-g*.7),(n.vers-=e)<0){n.vers=t.regard?.8+Math.random()*1.4:1.6+Math.random()*3.6;let R=1-d*.65;n.gx=(Math.random()-.5)*.85*R,n.gy=(Math.random()-.55)*.22*R,Math.random()<.35&&(n.gx=n.gy=0)}let x=n.gx+Math.max(-.55,Math.min(.55,n.tr*.17)),_=n.gy;t.regard&&(x=Math.max(-1,Math.min(1,t.regard[0]))+n.gx*.12,_=Math.max(-.4,Math.min(.4,t.regard[1]))+n.gy*.15),n.rx+=(x*.68-n.rx)*a(4.2),n.ry+=(_*.6-n.ry)*a(4.2),n.ox+=(Math.max(-.42,Math.min(.42,x-n.rx))-n.ox)*a(26),n.oy+=(Math.max(-.2,Math.min(.2,_-n.ry))-n.oy)*a(26);let y=t.tete===void 0?1:t.tete;o("Neck",ep,n.rx*.35*y),o("Head",ep,n.rx*.65*y),o("Head",ar,n.ry*y);for(let R of["LEye","REye"]){let N=n.os[R];N&&N.quaternion.premultiply(gh.setFromAxisAngle(ep,n.ox)).premultiply(gh.setFromAxisAngle(ar,n.oy))}n.cl-=e,n.cl<-.17&&(n.cl=Math.random()<.16?.12:1.8+Math.random()*3.8);let T=n.cl<0?Math.sin(Math.min(1,-n.cl/.17)*Math.PI):0,S=Math.min(1.05,.24+T*.95+n.oy*.9);c("LEyeBlinkTop",-S,S*.18),c("REyeBlinkTop",-S,S*.18),c("LEyeBlinkBottom",T*.16),c("REyeBlinkBottom",T*.16),n.joie=(n.joie||0)+((t.joie||0)-(n.joie||0))*a(5);let v=.1*Math.sin(s*.7)+.1*Math.sin(s*.31+2)+n.joie*.35-n.f*.18;for(let R of["LOuterEyebrow","ROuterEyebrow"])c(R,v);for(let R of["LInnerEyebrow","RInnerEyebrow","MMiddleEyebrow"])c(R,v*.8);let w=.07+n.joie*.42;c("LMouthCorner",w,-w*.2),c("RMouthCorner",w,-w*.2);let C=t.parle?Math.max(0,Math.sin(s*13)*.5+Math.sin(s*7.3)*.5)*.1:0;{let R=n.os.MJaw;R&&R.quaternion.premultiply(gh.setFromAxisAngle(ar,n.f*(.05+.02*f)+C))}}var sS=[{id:"gants",nom:"Gants",ou:"Twistlocks",niv:[["Gants de manutention","Zone verte plus large de 12 %",250,.12],["Gants cousus main","Zone verte plus large de 24 %",1400,.24]]},{id:"chaussures",nom:"Chaussures",ou:"Twistlocks",niv:[["Chaussures de s\xE9curit\xE9","Tu cours 15 % plus vite",300,.15],["Semelles de docker","Tu cours 30 % plus vite",1600,.3]]},{id:"cle",nom:"Cl\xE9 \xE0 ridoir",ou:"Saisissage",niv:[["Cl\xE9 graiss\xE9e","Zone verte plus large de 15 %",350,.15],["Cl\xE9 du chef","Zone verte plus large de 30 %",1800,.3]]},{id:"retros",nom:"R\xE9troviseurs",ou:"Ro-ro",niv:[["R\xE9tros grand angle","La premi\xE8re rayure ne compte pas",600,1],["Pare-chocs mousse","Les deux premi\xE8res rayures ne comptent pas",2200,2]]},{id:"manette",nom:"Manettes",ou:"Portique",niv:[["Manettes huil\xE9es","La charge se calme 25 % plus vite",700,.25],["Cabine sur mesure","La charge se calme 50 % plus vite",2600,.5]]}],on=(i,e,t,n,s,r)=>i.fillRect(t*e,n*e,s*e,r*e),Bc=(i,e,t,n=.5,s=.46,r=.78,a=.075,o=.0045)=>{i.fillStyle=t;for(let c=s;c<r;c+=a)i.beginPath(),i.arc(n*e,c*e,o*e,0,7),i.fill()},f0=(i,e,t,n)=>{let s=(r,a)=>{i.fillStyle=a,i.beginPath(),r.forEach(([o,c],l)=>l?i.lineTo(o*e,c*e):i.moveTo(o*e,c*e)),i.closePath(),i.fill()};s([[.462,.412],[.538,.412],[.502,.6],[.498,.6]],n),s([[.44,.412],[.466,.412],[.499,.6],[.47,.52]],t),s([[.56,.412],[.534,.412],[.501,.6],[.53,.52]],t)},rS=[{id:"chauffe",nom:"Bleu de chauffe",txt:"Le vrai, celui qui se lave tout seul au bout de dix ans.",prix:300,pa:"#2f5b9a",bt:"#2a3038",fond:"#2f5b9a",f(i,e){i.fillStyle="rgba(12,26,54,.55)",on(i,e,.497,.4,.004,.4),on(i,e,.41,.5,.055,.004),on(i,e,.535,.5,.055,.004),on(i,e,.41,.5,.004,.07),on(i,e,.586,.5,.004,.07),Bc(i,e,"#e8dfc8")}},{id:"virage",nom:"Virage nord",txt:"Pour les soirs de match, et les lendemains.",prix:450,pa:"#e9e9ea",bt:"#f0f0f0",fond:"#f3f5f7",f(i,e){i.fillStyle="#5fb7e6";for(let t=0;t<30;t+=2)on(i,e,t/30,0,1/30,1);i.fillStyle="#d9b25a",on(i,e,0,.795,1,.006)}},{id:"boule",nom:"Dimanche au boulodrome",txt:"Polo saumon, pantalon cr\xE8me, mauvaise foi incluse.",prix:600,pa:"#dccfae",bt:"#8a5a38",fond:"#e5907c",cv:0,f(i,e){i.fillStyle="#fff3e2",on(i,e,0,.375,1,.012),on(i,e,0,.8,1,.012),Bc(i,e,"#fff3e2",.5,.42,.53,.045,.004)}},{id:"mistral",nom:"Coupe-vent Mistral",txt:"Il claque au vent, mais il ne l\xE2che rien.",prix:900,pa:"#26303c",bt:"#e8622a",fond:"#1f9d8a",f(i,e){i.fillStyle="#ffd23c",on(i,e,0,.36,1,.1),i.fillStyle="#143a44",on(i,e,0,.455,1,.012),on(i,e,.497,.36,.006,.45),i.fillStyle="rgba(240,244,240,.95)",on(i,e,0,.62,1,.016)}},{id:"cuir",nom:"Blouson de Karim",txt:"Il jure que c\u2019est du cuir. On ne lui dit rien.",prix:1500,etoiles:20,pa:"#23262c",bt:"#1b1b1e",fond:"#4a2c1e",f(i,e){i.fillStyle="#2b170e",on(i,e,.494,.38,.012,.44),on(i,e,0,.78,1,.05),i.fillStyle="#d8dde0",on(i,e,.498,.4,.004,.4),i.fillStyle="#e9e2d2",i.beginPath(),i.moveTo(.468*e,.412*e),i.lineTo(.532*e,.412*e),i.lineTo(.5*e,.47*e),i.fill()}},{id:"capitaine",nom:"Capitaine au long cours",txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non.",prix:2800,etoiles:34,pa:"#eeece4",bt:"#17181c",fond:"#1c2a4a",cv:2,cc:1,f(i,e){f0(i,e,"#121c34","#f4f1e8"),Bc(i,e,"#e0b04a",.465,.6,.79,.06,.0055),Bc(i,e,"#e0b04a",.535,.6,.79,.06,.0055),i.fillStyle="#e0b04a";for(let t of[.775,.79,.805])on(i,e,0,t,.31,.006),on(i,e,.69,t,.31,.006)}},{id:"costume",nom:"Costume de l\u2019Estaque",txt:"Pour signer des papiers sans les lire.",prix:5e3,etoiles:52,pa:"#cbb892",bt:"#5a3320",fond:"#cbb892",cv:0,f(i,e){f0(i,e,"#b09c74","#1d1a1c"),i.fillStyle="#b5452f",i.beginPath(),i.moveTo(.418*e,.5*e),i.lineTo(.445*e,.5*e),i.lineTo(.432*e,.478*e),i.fill(),Bc(i,e,"#6e5a3c",.5,.62,.74,.06,.005)}},{id:"legende",nom:"La L\xE9gende",txt:"Noir et or. On t\u2019entend arriver sans que tu parles.",prix:15e3,etoiles:108,pa:"#1b1b20",bt:"#d2a03c",fond:"#1b1b20",cv:3,cc:2,f(i,e){i.fillStyle="#e0b04a",on(i,e,0,.55,1,.01),on(i,e,0,.575,1,.004),on(i,e,.497,.38,.006,.44),on(i,e,0,.375,1,.012);for(let t of[.06,.25,.75,.94])on(i,e,t-.004,.4,.008,.42)}}],aS=[{id:"scooter",nom:"Le scooter de Tonton",txt:"Il d\xE9marre une fois sur une. C\u2019est d\xE9j\xE0 \xE7a.",prix:1200,v:14.5},{id:"citadine",nom:"Citadine d\u2019occasion",txt:"Trois propri\xE9taires, deux avec le permis.",prix:4500,v:19,t:0,col:"#c9862e"},{id:"fourgon",nom:"Fourgon blanc",txt:"Tout le monde va te demander un d\xE9m\xE9nagement.",prix:7500,v:17,t:4,col:"#f1f0ea"},{id:"suv",nom:"SUV",txt:"Pour monter les trottoirs du Prado.",prix:14e3,v:22.5,t:1,col:"#2d5f86",etoiles:34},{id:"sportive",nom:"La sportive",txt:"Pay\xE9e en billets de dix.",prix:35e3,v:31,t:3,col:"#8c1f22",etoiles:76}],io=(i,e)=>{let t=(i.outils||{})[e]||0,n=sS.find(s=>s.id===e);return t?n.niv[t-1][3]:0},p0=i=>{let e=i&&i.tenue;return e&&rS.find(t=>t.id===e)||null},m0=i=>aS.find(e=>e.id===(i||{}).vehicule)||null;var ro=Math.PI/180,g0=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),b0=(i=new Date)=>{let e={};for(let t of new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(i))e[t.type]=+t.value;return e};function oS(i){let e=(Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())-Date.UTC(i.getUTCFullYear(),0,0))/864e5,t=(e-81)*360/365*ro,n=(9.87*Math.sin(2*t)-7.53*Math.cos(t)-1.5*Math.sin(t))/60,s=23.45*Math.sin(t)*ro,r=(i.getUTCHours()+i.getUTCMinutes()/60+5.37/15+n-12)*15*ro,a=43.3*ro;return{alt:Math.asin(Math.sin(a)*Math.sin(s)+Math.cos(a)*Math.cos(s)*Math.cos(r))/ro,h:r}}var cS=i=>{let e=(i.year*372+i.month*31+i.day)*7919%2147483647,t=()=>(e=e*16807%2147483647)/2147483647;t(),t();let n=t()<.27;return{vent:n?38+t()*40:6+t()*18,dir:n?330:t()*360,nuages:n?10:t()*70,reel:!1}};function lS(i){try{let e=JSON.parse(localStorage.getItem("bd_meteo"));if(e&&Date.now()-e.t<3*36e5&&isFinite(e.vent))return{vent:e.vent,dir:e.dir,nuages:e.nuages,reel:!0}}catch{}return cS(i)}var so=[{a:-13,z:[.006,.015,.05],m:[.016,.034,.092],b:[.06,.082,.155],mie:[.1,.13,.22],km:.5,lum:[.2,.27,.46],kl:.35,n1:[.04,.05,.085],n2:[.1,.13,.2],b1:[.03,.036,.06],b2:[.07,.09,.14],br:[.036,.052,.098],s:[.56,.68,1],si:1.15,env:1.55,exp:2.3,eau:.16,et:1,nuit:1},{a:-5,z:[.02,.045,.165],m:[.095,.125,.32],b:[.5,.3,.34],mie:[.55,.24,.22],km:.45,lum:[.4,.25,.35],kl:.3,n1:[.24,.19,.32],n2:[.62,.33,.34],b1:[.16,.12,.22],b2:[.55,.28,.28],br:[.23,.19,.28],s:[.58,.6,.95],si:1.1,env:1.2,exp:2.25,eau:.36,et:.35,nuit:.85},{a:1,z:[.06,.125,.35],m:[.34,.31,.53],b:[1.28,.54,.29],mie:[1.55,.55,.24],km:.52,lum:[1.6,.7,.3],kl:.7,n1:[.92,.54,.5],n2:[1.9,.76,.36],b1:[.52,.32,.36],b2:[1.6,.66,.34],br:[.74,.46,.38],s:[1,.55,.29],si:3.9,env:.95,exp:2.1,eau:.72,et:0,nuit:.35},{a:11,z:[.07,.21,.52],m:[.3,.47,.72],b:[1.12,.74,.46],mie:[1.35,.72,.36],km:.55,lum:[1.5,.85,.42],kl:.55,n1:[1.25,.92,.78],n2:[1.7,1.02,.56],b1:[.62,.44,.44],b2:[1.5,.84,.46],br:[.86,.67,.52],s:[1,.74,.47],si:5.2,env:.95,exp:1.95,eau:1,et:0,nuit:0},{a:24,z:[.045,.185,.56],m:[.235,.47,.83],b:[.74,.86,.98],mie:[1.05,.94,.76],km:.32,lum:[1.3,1.15,.92],kl:.42,n1:[1.28,1.26,1.24],n2:[1.55,1.46,1.32],b1:[.86,.9,.97],b2:[1.25,1.2,1.1],br:[.7,.79,.89],s:[1,.9,.76],si:5.7,env:1.02,exp:1.72,eau:1.12,et:0,nuit:0}],uS=(i,e,t)=>{let n={};for(let s in i)n[s]=Array.isArray(i[s])?i[s].map((r,a)=>r+(e[s][a]-r)*t):i[s]+(e[s]-i[s])*t;return n};function x0(i,e,t){let n=new Date,s=e.get("h");if(s!==null&&s!==""){let[p,b]=s.split(".").map(Number),m=b0(n);n=new Date(n.getTime()+((p-m.hour)*60+((b||0)-m.minute))*6e4)}let r=b0(n),a=oS(n),o=lS(r);e.get("v")&&(o.vent=+e.get("v"),o.dir=330),e.get("n")&&(o.nuages=+e.get("n"));let c=0;for(;c<so.length-2&&a.alt>so[c+1].a;)c++;let l=uS(so[c],so[c+1],g0(so[c].a,so[c+1].a,a.alt)),u=a.alt<-4,h=Math.atan2(i.x,i.z)+Math.max(-.6,Math.min(.6,a.h*.35))*(u?0:1),d=(u?34:Math.max(13,Math.min(60,a.alt*1.12+6)))*ro;l.sol=new L(Math.sin(h)*Math.cos(d),Math.sin(d),Math.cos(h)*Math.cos(d)),l.lune=u?1:0;let f=o.dir>=280||o.dir<=25;if(l.vent=o.vent,l.mistral=f&&o.vent>=33,l.force=g0(12,70,o.vent),l.nuages=o.nuages/100*.8,l.reel=o.reel,l.si*=1-.42*l.nuages**2,l.heure=r.hour,l.min=r.minute,l.deNuit=r.hour>=21||r.hour<6,l.nom=r.hour+" h "+String(r.minute).padStart(2,"0")+(l.mistral?" \xB7 mistral "+Math.round(o.vent)+" km/h":""),t&&l.nuit>.5){let p=(l.nuit-.5)*2;l.s=l.s.map((b,m)=>b+([1,.84,.62][m]-b)*p),l.si+=(2.3-l.si)*p,l.env+=(1.45-l.env)*p,l.exp-=.2*p}return l}var zs=i=>"vec3("+i.map(e=>e.toFixed(4)).join()+")",v0=(i,e)=>`uniform vec3 sol;${e}
vec3 ciel(vec3 d,float disque){
  float h=max(d.y,0.),mu=max(dot(d,sol),0.);
  vec3 z=${zs(i.z)},m=${zs(i.m)},b=${zs(i.b)};
  vec3 c=mix(mix(b,m,smoothstep(0.,.20,h)),z,smoothstep(.12,.85,h));
  c=mix(c,${zs(i.mie)},pow(mu,6.)*${i.km.toFixed(3)}*(1.-smoothstep(.0,.7,h)));
  c+=${zs(i.lum)}*pow(mu,48.)*${i.kl.toFixed(3)}+${i.lune?"vec3(.5,.6,.8)*pow(mu,900.)*.5":"vec3(2.,1.35,.8)*pow(mu,600.)*1.2"};
  ${i.et>.02?`{vec3 q=d*170.;vec3 i=floor(q);vec3 r=fract(sin(vec3(dot(i,vec3(12.98,78.23,37.7)),dot(i,vec3(39.3,11.1,83.1)),dot(i,vec3(73.1,52.2,9.1))))*43758.5);float e=step(.982,r.x)*smoothstep(.34,.0,length(fract(q)-.5-(r-.5)*.3));c+=mix(vec3(.75,.85,1.2),vec3(1.2,1.,.75),r.y)*e*(.35+1.6*r.z*r.z)*smoothstep(.03,.25,h)*${i.et.toFixed(2)};}`:""}
  vec2 p=d.xz/(h+.16);
  float w=fbm(p*.55+vec2(2.,7.)),q=fbm(vec2(p.x*.55+p.y*.5,p.y*1.7-p.x*1.1)*1.05+w*1.6);
  float n=smoothstep(${(.56-.3*i.nuages).toFixed(3)},${(.84-.22*i.nuages).toFixed(3)},q+.12*w)*smoothstep(.015,.16,h);
  vec3 lum=mix(${zs(i.n1)},${zs(i.n2)},pow(mu,3.))*(.72+.5*q);
  c=mix(c,lum,n*.80);
  float b2=smoothstep(.46,.70,fbm(vec2(atan(d.x,d.z)*5.,h*26.)))*smoothstep(.015,.05,h)*smoothstep(.17,.07,h);
  c=mix(c,mix(${zs(i.b1)},${zs(i.b2)},pow(mu,3.)),b2*.62);
  return c+disque*0.;}`,_0=i=>i.lune?"(vec3(2.6,2.8,3.2)*smoothstep(.99958,.99972,dot(n,sol))*(.78+.22*vn(n.xy*260.)))":"vec3(26.,17.,9.)*smoothstep(.99955,.9998,dot(n,sol))";function y0(i,e,t,n){if(e.nuit<.3)return()=>{};let s=e.nuit,r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d"),o=a.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.18,"rgba(255,255,255,.42)"),o.addColorStop(.5,"rgba(255,255,255,.10)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,128,128);let c=new Qs(r);for(let u of t){let h=new Ko(new La({map:c,color:new Ie(1,.66,.32).multiplyScalar(n?1.5:1.05),blending:_c,transparent:!0,depthWrite:!1,opacity:s*.75}));h.position.set(...u),h.scale.setScalar(n?11:2.1),i.add(h)}let l=[0,1,2].map(()=>{let u=new Ur(new Ie(1,.68,.38),0,n?75:15,n?1.15:1.7);return u.position.set(0,-50,0),i.add(u),{p:u,i:-1,k:0}});return(u,h,d)=>{let f=t.map((p,b)=>[(p[0]-u)**2+(p[2]-h)**2,b]).sort((p,b)=>p[0]-b[0]).slice(0,3).map(p=>p[1]);for(let p of l){let b=f.includes(p.i);if(p.k+=((b?1:0)-p.k)*Math.min(1,d*5),!b&&p.k<.03){let m=f.find(g=>!l.some(x=>x.i===g));if(m!==void 0){p.i=m;let g=t[m];p.p.position.set(g[0],g[1]-.3,g[2])}}p.p.intensity=p.k*s*(n?210:26)}}}function M0(i,e,t){if(!e.mistral)return()=>{};let n=70,s=new xc().copy(new kn(.09,.06)),r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=Math.random();s.instanceCount=n,s.setAttribute("q",new ji(r,4));let a=new Ve(s,new Zt({side:Ft,uniforms:{t,o:{value:new L},l:{value:new Ie(...e.s).multiplyScalar(.1+.9*(1-e.nuit))}},vertexShader:"attribute vec4 q;uniform float t;uniform vec3 o;varying float c;void main(){c=q.w;float v="+(5+e.force*7).toFixed(1)+"*(.7+.6*q.x);vec3 b=vec3((q.x-.5)*30.,q.y*q.y*5.5+.12,(q.z-.5)*30.);b.z+=t*v;b.x+=t*v*.28+sin(t*2.+q.w*20.)*.8;b.y+=sin(t*3.1+q.x*30.)*.35*q.y;b.xz=mod(b.xz-o.xz+15.,30.)-15.+o.xz;b.y+=o.y;float a=t*(6.+q.y*8.)+q.z*20.;vec3 p=position;p.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.yz;p.xz=mat2(cos(a*.7),-sin(a*.7),sin(a*.7),cos(a*.7))*p.xz;gl_Position=projectionMatrix*viewMatrix*vec4(b+p,1.);}",fragmentShader:"uniform vec3 l;varying float c;void main(){vec3 k=c<.7?mix(vec3(.42,.22,.06),vec3(.55,.42,.12),c):vec3(.8,.78,.7);gl_FragColor=vec4(k*l,1.);}"}));return a.frustumCulled=!1,i.add(a),(o,c,l)=>a.material.uniforms.o.value.set(o,c,l)}function S0(i){if(i.force<.08)return;let e=0,t=()=>{if(!e){e=1;try{let n=new(window.AudioContext||window.webkitAudioContext),s=n.createBuffer(1,n.sampleRate*4,n.sampleRate),r=s.getChannelData(0),a=0;for(let p=0;p<r.length;p++)a=(a+.03*(Math.random()*2-1))/1.03,r[p]=a*3.2;for(let p=0;p<4e3;p++){let b=p/4e3;r[p]=r[p]*b+r[r.length-4e3+p]*(1-b)}let o=n.createBufferSource(),c=n.createBiquadFilter(),l=n.createGain(),u=n.createOscillator(),h=n.createGain(),d=n.createOscillator(),f=n.createGain();o.buffer=s,o.loop=!0,o.loopEnd=4-4e3/n.sampleRate,c.type="bandpass",c.frequency.value=330+i.force*260,c.Q.value=.8,l.gain.value=0,l.gain.linearRampToValueAtTime(.05+i.force*.2,n.currentTime+2),u.frequency.value=.13,h.gain.value=170*i.force,u.connect(h).connect(c.frequency),d.frequency.value=.07,f.gain.value=.07*i.force,d.connect(f).connect(l.gain),o.connect(c).connect(l).connect(n.destination),o.start(),u.start(),d.start(),document.addEventListener("visibilitychange",()=>document.hidden?n.suspend():n.resume())}catch{}}};addEventListener("pointerdown",t,{once:!0})}var le=i=>document.getElementById(i),Fn=new URLSearchParams(location.search),Si=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),ps=(i,e,t)=>i+(e-i)*t,He=2,go=le("vue"),ot=new ch({canvas:go,antialias:!1,powerPreference:"high-performance",stencil:!1});ot.outputColorSpace=Bn;ot.toneMapping=Li;ot.shadowMap.enabled=!0;ot.shadowMap.type=Or;var ke=new Ra,Ze=new bn(55,1,.2,900);Ze.layers.enable(1);var At=x0(new L(-.5,.5,.46),Fn,!0),nl=At.sol,N0=new Ie(...At.br),up=`float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`,hS=v0(At,up),hp=new Ve(new kn(2,2)),dS=new Fs(-1,1,1,-1,0,1),F0=new Ra;F0.add(hp);hp.frustumCulled=!1;var Mh=(i,e)=>{hp.material=i,ot.setRenderTarget(e),ot.render(F0,dS)},U0="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",So=new xn(2048,1024,{type:Kn,generateMipmaps:!1,depthBuffer:!1});So.texture.mapping=kr;So.texture.wrapS=ei;Mh(new Zt({uniforms:{sol:{value:nl}},vertexShader:U0,fragmentShader:`varying vec2 v;${hS}void main(){float a=(v.x-.5)*6.2831853,b=(v.y-.5)*3.1415927;vec3 d=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a));vec3 c=ciel(d,0.);if(d.y<0.)c=mix(c*.55,vec3(.30,.25,.20)*${(At.eau*Math.min(1,At.eau)).toFixed(3)},smoothstep(0.,-.3,d.y));gl_FragColor=vec4(c,1.);}`}),So);ot.setRenderTarget(null);var fS=new Qa(ot);ke.environment=fS.fromEquirectangular(So.texture).texture;ke.environmentIntensity=At.env;{let i=new Yi(600,40,24),e=new Zt({side:Gn,depthWrite:!1,uniforms:{t:{value:So.texture},sol:{value:nl}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;uniform vec3 sol;varying vec3 d;"+up+"void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(max(n.y,.002),-1.,1.))/3.1415927+.5);vec3 c=textureLod(t,u,0.).rgb+"+_0(At)+";gl_FragColor=vec4(c,1.);}"}),t=new Ve(i,e);t.renderOrder=-10,t.frustumCulled=!1,ke.add(t),ke.userData.ciel=t}ke.fog=new jo(N0,.0021);var In=new nr(new Ie(...At.s),At.si);In.castShadow=!0;In.shadow.mapSize.set(2048,2048);In.shadow.bias=-4e-4;In.shadow.normalBias=.035;In.shadow.radius=2.2;{let i=In.shadow.camera;i.left=i.bottom=-34,i.right=i.top=34,i.near=1,i.far=170}ke.add(In,In.target);var wh=new nr(new Ie(1,.95,.86),0);wh.position.set(.15,1,.25);ke.add(wh);var dp=new Ga,pS=new Promise(i=>{dp.onLoad=i}),Gs=window.__charge||{lire:i=>fetch(i),url:i=>i,etape:async()=>{},dernier:async()=>{},fini(){le("voile").style.opacity=0},panne(){le("panne").hidden=!1}};dp.setURLModifier(Gs.url);ih.setURLModifier(Gs.url);var O0=new Nr(dp),jc=(i,e=!0,t)=>{let n=O0.load("tex/"+i);return e&&(n.wrapS=n.wrapT=ei),n.colorSpace=t?Jt:Ni,n.anisotropy=8,n},$n={value:0};function rp(i,e={}){return i.onBeforeCompile=t=>{t.uniforms.temps=$n,e.flaque&&(t.uniforms.tMir=Nn.t,t.uniforms.mMir=Nn.m,t.uniforms.oMir=Nn.on,t.uniforms.pMir=Nn.px),e.vent&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float temps;`).replace("#include <begin_vertex>","vec3 transformed=position;{vec4 wp=modelMatrix*vec4(position,1.);float k="+e.vent+"*"+(.7+At.force*3.2).toFixed(2)+";transformed.x+=k*(sin(temps*1.3+wp.x*.7+wp.z*.4)+.5*sin(temps*3.1+wp.z*1.9+wp.y*2.));transformed.y+=k*.5*sin(temps*1.9+wp.x*1.3);}")),e.flaque&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vM;float fMouil;float hf(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nf(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hf(i),hf(i+vec2(1,0)),f.x),mix(hf(i+vec2(0,1)),hf(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{float a=nf(vM.xz*.13+3.7)*.62+nf(vM.xz*.41)*.28+nf(vM.xz*1.7)*.10;float lo=1.-smoothstep(24.,58.,distance(vM,cameraPosition));fMouil=smoothstep(.665,.70,a)*step(vM.y,2.2)*lo;float bord=smoothstep(.58,.68,a)*step(vM.y,2.2);roughnessFactor=mix(mix(roughnessFactor,.6,bord*.7),.10,fMouil);diffuseColor.rgb*=1.-.30*bord-.38*fMouil;diffuseColor.rgb*=.90+.20*nf(vM.xz*.045+9.);}`).replace("#include <common>",`#include <common>
uniform sampler2D tMir;uniform mat4 mMir;uniform float oMir;uniform vec2 pMir;uniform float temps;`).replace("#include <opaque_fragment>","if(oMir>.5&&fMouil>.002){vec4 r=mMir*vec4(vM.x,"+He.toFixed(3)+`,vM.z,1.);vec2 o=vec2(nf(vM.xz*3.1+temps*.55),nf(vM.xz*3.1-temps*.45+7.))-.5;vec2 q=r.xy/r.w+o*.010,e=pMir*1.1;vec3 c=(texture2D(tMir,clamp(q,.002,.998)).rgb*2.+texture2D(tMir,clamp(q+vec2(e.x,e.y*.6),.002,.998)).rgb+texture2D(tMir,clamp(q-vec2(e.x,e.y*.6),.002,.998)).rgb+texture2D(tMir,clamp(q+vec2(-e.x,e.y*1.6),.002,.998)).rgb+texture2D(tMir,clamp(q-vec2(-e.x,e.y*1.6),.002,.998)).rgb)/6.;float F=.045+.955*pow(1.-max(dot(normalize(cameraPosition-vM),vec3(0.,1.,0.)),0.),4.2);outgoingLight=mix(outgoingLight,outgoingLight*(1.-F)*.72+min(c,vec3(3.))*F,fMouil);}
#include <opaque_fragment>`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,fMouil*.94));`)),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb*=pow(clamp(vColor.rgb,0.,1.),vec3(2.2));"+(e.feuille,"")).replace("#include <aomap_fragment>","{float ao=.20+.80*clamp(vColor.a,0.,1.);"+(e.vitre?"ao=max(ao,.75);totalEmissiveRadiance+=vec3(1.5,.78,.28)*smoothstep(.25,.6,vColor.r-vColor.b)*"+At.nuit.toFixed(2)+";":"")+"vec3 tao=mix(vec3(.09,.045,.03),vec3(1.),ao);reflectedLight.indirectDiffuse*=tao;reflectedLight.indirectSpecular*=ao;"+(e.feuille?"vec3 L=directionalLights[0].direction;float tr=pow(max(dot(-geometryViewDir,L),0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*("+e.feuille+");":"")+"}")},i.customProgramCacheKey=()=>JSON.stringify(e),i}var Vn=(i,e,t)=>{let n={vertexColors:!0,envMapIntensity:1,...e};return i&&(n.map=jc(i+".jpg",!0,!0),n.normalMap=jc(i+"_n.jpg")),rp(new kt(n),t)},or=i=>new Me(i,i),Pn={bitume:Vn("bitume",{roughness:.86,normalScale:or(.8)},{flaque:1}),tole:Vn("tole",{roughness:.52,metalness:.12,normalScale:or(1)}),feu:Vn(null,{roughness:.4,emissive:new Ie(1,.05,.03),emissiveIntensity:.05}),phare:Vn(null,{roughness:.1,envMapIntensity:1.6,emissive:new Ie(1,.93,.78),emissiveIntensity:.5}),laque:Vn(null,{roughness:.2,metalness:.1,envMapIntensity:1.5}),dore:Vn(null,{roughness:.3,metalness:.9}),peint:Vn(null,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),marques:rp(new kt({vertexColors:!0,map:jc("marques.webp",!1,!0),transparent:!0,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{m:1}),enduit:Vn("enduit",{roughness:.93,normalScale:or(.8)}),pave:Vn("pave",{roughness:.72,normalScale:or(1)}),mur:Vn("mur",{roughness:.9,normalScale:or(1.1)}),tuiles:Vn("tuiles",{roughness:.85,normalScale:or(1.2)}),roche:Vn("roche",{roughness:.95,normalScale:or(1.3)}),bois:Vn("bois",{roughness:.62,normalScale:or(.7)}),filet:Vn("filet",{roughness:.95}),lisse:Vn(null,{roughness:.55,metalness:.05}),toile:Vn(null,{roughness:.9,side:Ft},{vent:".012",feuille:".02+.05*tr"}),verre:Vn(null,{roughness:.08,metalness:0,envMapIntensity:1.8},{vitre:1}),lampe:new oi({color:new Ie(4.2,2.5,1.1).multiplyScalar(.28+.72*Math.max(At.nuit*1.25,At.a<14?.75:0))}),feuilles:rp(new kt({vertexColors:!0,map:jc("feuilles.webp",!1,!0),alphaTest:.42,side:Ft,roughness:.8,envMapIntensity:.8}),{vent:".03",feuille:".10+.32*tr"})};Pn.feuilles.shadowSide=Ft;Pn.toile.shadowSide=Ft;var mS=async()=>{let[i,e]=await Promise.all([Gs.lire("joliette.json?v=10").then(n=>n.json()),Gs.lire("joliette.bin.gz?v=10").then(async n=>{let s=await n.arrayBuffer(),r=new Uint8Array(s);return r[0]!==31||r[1]!==139?s:new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})]),t={};for(let n of i.tete){let s=new St,r=new Uint16Array(e,n.p,n.n*4),a=new Float32Array(n.n*3);for(let u=0;u<n.n;u++)for(let h=0;h<3;h++)a[u*3+h]=n.mn[h]+r[u*4+h]/65535*n.et[h];s.setAttribute("position",new Pt(a,3));let o=new Ps(new Int8Array(e,n.no,n.n*4),4);s.setAttribute("normal",new ss(o,3,0,!0));let c=new Int16Array(e,n.u,n.n*2),l=new Float32Array(n.n*2);for(let u=0;u<l.length;u++)l[u]=c[u]/2048;s.setAttribute("uv",new Pt(l,2)),s.setAttribute("color",new Pt(new Uint8Array(e,n.c,n.n*4),4,!0)),s.setIndex(new Pt(new Uint32Array(e,n.i,n.ni),1)),t[n.nom]=s}return[i,t]};Ze.layers.enable(2);var wi={t:[],mots:null,pv:null,cle:"",vu:null,n:0};function gS(i,e,t,{ombre:n=!0,reflet:s=!0,recoit:r=!0,ordre:a=0,prof:o=null}={}){let c=new at;for(let[l,u,h,d,f,p,b,m,g]of i.d){let x=new St;for(let y in e.attributes)x.setAttribute(y,e.attributes[y]);x.setIndex(e.index),x.setDrawRange(l,u),x.boundingSphere=new jn(new L(h,d,f),p);let _=new Ve(x,t);_.matrixAutoUpdate=!1,_.receiveShadow=r,_.castShadow=n,_.renderOrder=a,o&&(_.customDepthMaterial=o),b===4?_.layers.set(5):(_.layers.set(2),s&&!b&&_.layers.enable(4),n&&_.layers.enable(5)),c.add(_),wi.t.push({e:_,x:h,y:d,z:f,r:p,t:b,g:x,s:l,c:u,s2:g?m:l,c2:g||u,loin:!1,mi:s&&!b})}return c.matrixAutoUpdate=!1,ke.add(c),c}var bS=[1e9,220,110,55,-1e9],Kc=(i,e)=>{i.g.drawRange.start=e?i.s2:i.s,i.g.drawRange.count=e?i.c2:i.c};function Th(){Th.plus&&Th.plus();let i=wi,e=Ze.position.x,t=Ze.position.y,n=Ze.position.z,s=i.pv,r=null;if(s&&t<He+7.2&&!Fn.has("sanspv")){let o=Math.floor(e/s.pas)+"_"+Math.floor(n/s.pas);if(i.cle!==o){i.cle=o;let c=s.c[o];if(typeof c=="string"){let l=atob(c),u=new Uint8Array(l.length);for(let h=0;h<u.length;h++)u[h]=l.charCodeAt(h);s.c[o]=new Uint32Array(u.buffer)}i.vu=s.c[o]||null}r=i.vu}i.eau=!r||(r[s.n>>5]>>>(s.n&31)&1)===1;let a=$r?.72:1;for(let o=0;o<i.t.length;o++){let c=i.t[o],l=Math.hypot(c.x-e,c.z-n)-c.r,u=l>(c.loin?50:56)*a;u!==c.loin&&(c.loin=u,Kc(c,u)),c.e.visible=l<bS[c.t]*a&&(!r||l<9||(r[o>>5]>>>(o&31)&1)===1)}}{let i=ot.shadowMap.render,e="",t=null,n=ot.getContext();wi.sale=()=>{e=""},ot.shadowMap.render=function(s,r,a){if(!this.needsUpdate)return;let o=In.shadow,c=In.target.position.toArray().map(h=>h.toFixed(1)).join();t||(t=new xn(o.mapSize.x,o.mapSize.y),t.depthTexture=new Ki(o.mapSize.x,o.mapSize.y,Mi),t.depthTexture.format=Ii);let l=(h,d)=>{let f=ot.getRenderTarget();ot.setRenderTarget(d);let p=ot.properties.get(h).__webglFramebuffer,b=ot.properties.get(d).__webglFramebuffer;ot.state.bindFramebuffer(n.READ_FRAMEBUFFER,p),ot.state.bindFramebuffer(n.DRAW_FRAMEBUFFER,b),n.blitFramebuffer(0,0,o.mapSize.x,o.mapSize.y,0,0,o.mapSize.x,o.mapSize.y,n.DEPTH_BUFFER_BIT,n.NEAREST),ot.state.bindFramebuffer(n.READ_FRAMEBUFFER,null),ot.setRenderTarget(null),ot.setRenderTarget(f)};if(e!==c||!o.map){e=c;let h=wi.t.map(f=>f.e.visible);for(let f of wi.t)f.e.visible=f.t!==3,Kc(f,!0);o.camera.layers.set(5),i.call(this,s,r,a),wi.t.forEach((f,p)=>{f.e.visible=h[p],Kc(f,f.loin)});let d=ot.getRenderTarget();ot.setRenderTarget(t),l(o.map,t),ot.setRenderTarget(null),ot.setRenderTarget(d),this.needsUpdate=!0}o.camera.layers.set(0),o.camera.layers.enable(7);let u=ot.clear;ot.clear=()=>{ot.state.bindFramebuffer(n.READ_FRAMEBUFFER,ot.properties.get(t).__webglFramebuffer),n.blitFramebuffer(0,0,o.mapSize.x,o.mapSize.y,0,0,o.mapSize.x,o.mapSize.y,n.DEPTH_BUFFER_BIT,n.NEAREST),ot.state.bindFramebuffer(n.READ_FRAMEBUFFER,null)};try{i.call(this,s,r,a)}finally{ot.clear=u}}}var Nn={rt:null,m:{value:new Je},t:{value:null},on:{value:0},h:{value:0},px:{value:new Me},cam:new bn,n:0};Nn.cam.layers.set(0);Nn.cam.layers.enable(4);function xS(i,e){let t=Nn;if(t.on.value=e?1:0,!e)return;t.h.value=i;let n=t.cam,s=Ze.position;Ze.updateMatrixWorld();let r=new L(0,0,-1).applyMatrix4(new Je().extractRotation(Ze.matrixWorld)),a=new L(0,1,0).applyMatrix4(new Je().extractRotation(Ze.matrixWorld));n.position.set(s.x,2*i-s.y,s.z),n.up.set(a.x,-a.y,a.z),n.lookAt(s.x+r.x,2*i-s.y-r.y,s.z+r.z),n.near=Ze.near,n.far=Ze.far,n.updateMatrixWorld(),n.projectionMatrix.copy(Ze.projectionMatrix),n.projectionMatrix.elements[8]*=-1,t.m.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(n.matrixWorldInverse);let o=new vi(new L(0,1,0),-(i-.01)).applyMatrix4(n.matrixWorldInverse),c=new bt(o.normal.x,o.normal.y,o.normal.z,o.constant),l=n.projectionMatrix.elements,u=new bt((Math.sign(c.x)+l[8])/l[0],(Math.sign(c.y)+l[9])/l[5],-1,(1+l[10])/l[14]);c.multiplyScalar(2/c.dot(u)),l[2]=c.x,l[6]=c.y,l[10]=c.z+1,l[14]=c.w,n.projectionMatrixInverse.copy(n.projectionMatrix).invert();let h=Bi&&Bi.visible;Bi&&(Bi.visible=!1);let d=ot.shadowMap.needsUpdate;ot.shadowMap.needsUpdate=!1;for(let f of wi.t)f.mi&&!f.loin&&Kc(f,!0);ot.setRenderTarget(t.rt),ot.render(ke,n);for(let f of wi.t)f.mi&&!f.loin&&Kc(f,!1);Bi&&(Bi.visible=h),ot.shadowMap.needsUpdate=d}var Bi;function vS(i,e){let t=new kn(900,900);Bi=new Ve(t,new Zt({name:"eau",uniforms:{color:{value:new Ie("#8f9a98")},tDiffuse:Nn.t,textureMatrix:Nn.m,yMir:Nn.h,n1:{value:jc("eau_n.jpg")},t:$n,sol:{value:nl},cSol:{value:In.color.clone().multiplyScalar(At.si)},brume:{value:N0},cielT:{value:So.texture}},vertexShader:"uniform mat4 textureMatrix;uniform float yMir;varying vec4 u;varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);u=textureMatrix*vec4(p.x,p.y+2.*(yMir-p.y),p.z,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D tDiffuse,n1,cielT;uniform vec3 color,sol,cSol,brume;uniform float t;varying vec4 u;varying vec3 w;${up}
  float bord(vec2 p){return min(max(p.x,0.),max(56.-p.y,0.));}
  void main(){
    vec3 V=cameraPosition-w;float D=length(V);V/=D;float large=.30+.7*smoothstep(-120.,-260.,w.z);
    vec2 p=w.xz;float am=mix(.62,1.5,large)*${(1+At.force*1.1).toFixed(2)};
    vec3 a=texture2D(n1,p*.085+vec2(t*.012,t*.018)).xzy*2.-1.,b=texture2D(n1,p*.21+vec2(-t*.022,t*.015)).xzy*2.-1.,c=texture2D(n1,p*.021+vec2(t*.004,-t*.006)).xzy*2.-1.;
    vec3 N=a*.55+b*.45+c*.8*large;float att=1./(1.+D*.012);N=normalize(vec3(N.x*am*.34*att,1.,N.z*am*.34*att));
    float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);
    vec3 r=texture2D(tDiffuse,clamp(u.xy/u.w+N.xz*vec2(.16,.30)*(.25+.75*min(1.,8./D+.2)),.002,.998)).rgb;r=min(r,vec3(1.25));
    float bo=bord(p),pr=smoothstep(-6.,7.,bo);
    vec3 fond=mix(vec3(.105,.30,.27),vec3(.012,.085,.105),pr);fond=mix(fond,vec3(.010,.060,.095),large);
    float ca=texture2D(n1,p*.16+N.xz*.4+t*.01).r*texture2D(n1,p*.13-t*.013).g;fond*=(.75+1.6*ca*(1.-pr*.6))*${At.eau.toFixed(3)};
    vec3 H=normalize(V+sol);float sp=pow(max(dot(N,H),0.),420.)*7.+pow(max(dot(N,H),0.),60.)*.05;
    vec3 col=mix(fond,r,clamp(F*1.02+.05,0.,1.));
    float vis=mix(.55,1.,large);col+=cSol*min(sp,2.)*vis*.26;
    float e=fbm(p*3.+vec2(t*.15,-t*.1));float ec=smoothstep(.30,.0,bo+ (e-.5)*.55)*step(0.,bo)*(1.-large)*.6;col=mix(col,vec3(.85,.78,.68)*${Math.min(1,At.eau).toFixed(3)},ec*.35*e);
    float f=1.-exp(-pow(D*.0021,2.));col=mix(col,brume,f*.9);gl_FragColor=vec4(col,1.);}`})),Bi.rotation.x=-Math.PI/2,Bi.position.set(0,0,0),ke.add(Bi)}var fp=new dh;fp.setMeshoptDecoder(Kg);var zi=(i,e={})=>{let t=O0.load("perso/"+i+".webp");return t.colorSpace=e.n?Ni:Jt,t.anisotropy=8,t.wrapS=t.wrapT=ei,t},_S=i=>(i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`{float fr=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);vec3 L=directionalLights[0].direction;outgoingLight+=diffuseColor.rgb*directionalLights[0].color*fr*.10*(.4+.6*max(dot(normal,L)+.4,0.));}
#include <opaque_fragment>`)},i);async function B0(i,e){let t=await fp.loadAsync("perso/"+i+".glb"),n=t.scene;n.scale.setScalar(.01),n.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1;let c=o.material.name.replace(/^[mf]\d+_/,"");o.userData.zone=c,o.material=e[c]||e.body}});let s=new Xa(n),r={};for(let o of t.animations)r[o.name]=s.clipAction(o);let a=new at;return a.add(n),ke.add(a),{o:a,corps:n,mx:s,act:r,mats:e}}var Zi=i=>_S(new kt(i));async function yS(i){let e=u0(r0(),p0(window.COMPTE&&window.COMPTE.jeu)),t=await B0("docker",{body:Zi({normalMap:zi("corps_n",{n:1}),roughness:.82}),head:Zi({normalMap:zi(e.cv===1?"tete_n":"h_tete_n",{n:1}),roughness:.68})});try{t.habit=await h0(t,e,{gilet:i,url:Gs.url,mat:Zi})}catch(n){console.warn("tenue",n),t.mats.body.map=zi(i?"corps_gilet":"corps"),t.mats.head.map=zi("tete")}return t}var Hc,Yr,Ah,co,lo,uo,Yc={value:null},Jc={value:new Me},Lh=(i,e)=>new Zt({uniforms:e,vertexShader:U0,fragmentShader:"varying vec2 v;"+i,depthTest:!1,depthWrite:!1}),MS=Lh("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1))*2.-1.;c+=clamp(texture2D(a,v+o*px).rgb,0.,12.);}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.4,l),1.);}",{a:Yc,px:Jc}),ao=Lh("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture2D(a,v).rgb*.196;vec2 o=px*1.41;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.297;o=px*3.29;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.0945;o=px*5.2;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.0104;gl_FragColor=vec4(c,1.);}",{a:Yc,px:Jc}),SS=Lh(`uniform sampler2D a;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec3 m=texture2D(a,v).rgb;float M=L(m),n=L(texture2D(a,v+vec2(0.,px.y)).rgb),s=L(texture2D(a,v-vec2(0.,px.y)).rgb),e=L(texture2D(a,v+vec2(px.x,0.)).rgb),w=L(texture2D(a,v-vec2(px.x,0.)).rgb);float hi=max(M,max(max(n,s),max(e,w))),lo=min(M,min(min(n,s),min(e,w))),r=hi-lo;
 if(r<max(.035,hi*.09)){gl_FragColor=vec4(m,1.);return;}
 float nw=L(texture2D(a,v+vec2(-px.x,px.y)).rgb),ne=L(texture2D(a,v+px).rgb),sw=L(texture2D(a,v-px).rgb),se=L(texture2D(a,v+vec2(px.x,-px.y)).rgb);
 float eh=abs(nw+sw-2.*w)+2.*abs(n+s-2.*M)+abs(ne+se-2.*e),ev=abs(nw+ne-2.*n)+2.*abs(w+e-2.*M)+abs(sw+se-2.*s);bool hz=eh>=ev;float l1=hz?s:w,l2=hz?n:e,g1=abs(l1-M),g2=abs(l2-M);bool c1=g1>=g2;float pas=hz?px.y:px.x,g=.25*max(g1,g2),lm=.5*((c1?l1:l2)+M);if(c1)pas=-pas;
 vec2 u=v;if(hz)u.y+=pas*.5;else u.x+=pas*.5;vec2 d=hz?vec2(px.x,0.):vec2(0.,px.y);vec2 p1=u-d,p2=u+d;float a1=0.,a2=0.;bool f1=false,f2=false;
 for(int i=0;i<9;i++){float q=i<3?1.:i<6?1.6:3.;if(!f1){a1=L(texture2D(a,p1).rgb)-lm;f1=abs(a1)>=g;if(!f1)p1-=d*q;}if(!f2){a2=L(texture2D(a,p2).rgb)-lm;f2=abs(a2)>=g;if(!f2)p2+=d*q;}if(f1&&f2)break;}
 float d1=hz?v.x-p1.x:v.y-p1.y,d2=hz?p2.x-v.x:p2.y-v.y,dm=min(d1,d2),fi=-dm/(d1+d2)+.5;bool pr=d1<d2;float o=((pr?a1:a2)<0.)!=(M-lm<0.)?fi:0.;
 float av=(2.*(n+s+e+w)+nw+ne+sw+se)/12.,sp=smoothstep(0.,1.,clamp(abs(av-M)/r,0.,1.));o=max(o,sp*sp*.55);vec2 q=v;if(hz)q.y+=o*pas;else q.x+=o*pas;gl_FragColor=vec4(texture2D(a,q).rgb,1.);}`,{a:Yc,px:Jc}),yh=Lh(`uniform sampler2D a,b,c;uniform float t,exp_;
vec3 agx(vec3 x){const mat3 m=mat3(.842479,.0423282,.0423756,.0784336,.878469,.0784336,.0792237,.0791661,.879142);x=m*x;x=clamp((log2(max(x,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
vec3 agxFin(vec3 x){const mat3 m=mat3(1.19688,-.0528969,-.0529716,-.0980209,1.1519,-.0980434,-.0990297,-.0989612,1.15107);return m*x;}
void main(){vec3 x=texture2D(a,v).rgb+texture2D(b,v).rgb*.55+texture2D(c,v).rgb*.75;x*=exp_;
 x=agx(x);float l=dot(x,vec3(.2126,.7152,.0722));x=pow(max(x,0.),vec3(1.33));x=mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,1.34);x=agxFin(x);
 x=mix(x,x*vec3(.95,1.0,1.07),.55*(1.-smoothstep(0.,.42,l)));x*=mix(vec3(1.),vec3(1.035,1.0,.955),smoothstep(.35,.9,l));
 vec2 q=v-.5;x*=1.-.42*dot(q,q)*1.3;float n=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);x+=(n-.5)*.018;gl_FragColor=vec4(clamp(x,0.,1.),1.);}`,{a:{value:null},b:{value:null},c:{value:null},t:$n,exp_:{value:+(Fn.get("e")||At.exp)}}),gs=Math.min(devicePixelRatio||1,+(Fn.get("dpr")||1.6));function Wc(){let i=innerWidth,e=innerHeight;ot.setPixelRatio(1);let t=Math.round(i*gs),n=Math.round(e*gs);ot.setSize(t,n,!1),Ze.aspect=i/e,Ze.fov=i<e?60:46,Ze.updateProjectionMatrix();for(let a of[Hc,Yr,Ah,co,lo,uo])a&&a.dispose();uo=new xn(t,n,{depthBuffer:!1}),AS();let s={type:Kn,depthBuffer:!1};Hc=new xn(t,n,{type:Kn,samples:$r?2:4});let r=a=>new xn(Math.max(8,t>>a),Math.max(8,n>>a),s);Yr=r(2),Ah=r(2),co=r(4),lo=r(4),Nn.rt&&Nn.rt.dispose(),Nn.rt=new xn(Math.max(8,t*.45|0),Math.max(8,n*.45|0),{type:Kn,samples:$r?0:2}),Nn.t.value=Nn.rt.texture,Nn.px.value.set(1/Nn.rt.width,1/Nn.rt.height)}var wS={n:0,t:0,w:0,bas:0,rem:0,max:0};function TS(i){if(Fn.has("dpr"))return;let e=wS;if(e.max||(e.max=gs),++e.w<100||i>=.05&&e.n<3||(e.t+=i,++e.n<60))return;let t=e.t/e.n;e.n=e.t=0,t>.024&&!$r?($r=1,Wc()):t>.031&&gs>1.05?(gs=Math.max(1.05,gs*.88),e.bas=e.w,Wc()):t<.0178&&gs<e.max-.01&&e.w-e.bas>900&&e.rem<2&&(e.rem++,e.bas=e.w,gs=Math.min(e.max,gs/.88),Wc())}var AS=()=>{typeof vueHub=="function"&&(vueHub.k=0)},$r=0,tp=0;ot.shadowMap.autoUpdate=!1;function pp(){tp^=1,(!$r||tp)&&(ot.shadowMap.needsUpdate=!0),Th(),Bi&&(Bi.visible=wi.eau);let i=typeof w0=="function"?w0():wi.eau?0:null;(!$r||tp||i===null)&&xS(i||0,i!==null),ot.setRenderTarget(Hc),ot.render(ke,Ze),window.__tri=[ot.info.render.triangles,ot.info.render.calls];let e=(t,n,s,r,a)=>{Yc.value=n.texture,Jc.value.set(r/n.width,a/n.height),Mh(t,s)};e(MS,Hc,Yr,1,1),e(ao,Yr,Ah,1,0),e(ao,Ah,Yr,0,1),e(ao,Yr,co,2,0),e(ao,co,lo,0,1),e(ao,lo,co,1.8,0),e(ao,co,lo,0,1.8),yh.uniforms.a.value=Hc.texture,yh.uniforms.b.value=Yr.texture,yh.uniforms.c.value=lo.texture,Mh(yh,uo),Yc.value=uo.texture,Jc.value.set(1/uo.width,1/uo.height),Mh(SS,null)}var z0=[];function ES(){let i=(e,t)=>{let n=new St;return n.setAttribute("position",new tt(e.flat(),3)),n.computeVertexNormals(),new Ve(n,new kt({color:t,side:Ft,roughness:.8}))};for(let e=0;e<9;e++){let t=new at,n=new Ve(new Yi(.12,10,8).scale(.8,.75,2.3),new kt({color:"#f3efe6",roughness:.8})),s=new Ve(new Yi(.075,8,6).translate(0,.05,.27),n.material),r=new Ve(new nc(.022,.1,5).rotateX(1.57).translate(0,.04,.37),new kt({color:"#e0a030"})),a=i([[-.05,0,-.2],[.05,0,-.2],[.1,0,-.44],[-.05,0,-.2],[.1,0,-.44],[-.1,0,-.44]],"#f3efe6");t.add(n,s,r,a);let o=[-1,1].map(c=>{let l=new at,u=new at;return l.add(i([[0,0,.13],[0,0,-.12],[c*.34,0,.15],[0,0,-.12],[c*.34,0,-.07],[c*.34,0,.15]],"#c9ced2")),u.position.x=c*.34,u.add(i([[0,0,.15],[0,0,-.07],[c*.34,0,-0],[0,0,-.07],[c*.32,0,-.06],[c*.34,0,0]],"#aeb5ba"),i([[c*.32,.001,-0],[c*.3,.001,-.07],[c*.47,.001,-.12]],"#26282b")),l.add(u),t.add(l),[l,u,c]});t.scale.setScalar(1.25),ke.add(t),z0.push({o:t,ailes:o,r:8+e*3.1,h:9+e*37%11,f:e*2.1,v:(.16+.03*(e%4))*(e%2?1:-1),cx:e*53%40-30,cz:20+e*29%44})}}function RS(i){for(let e of z0){let t=e.f+i*e.v,n=Math.sign(e.v);e.o.position.set(e.cx+Math.cos(t)*e.r,e.h+Math.sin(i*.4+e.f)*1.2,e.cz+Math.sin(t)*e.r),e.o.rotation.set(0,-t+(n>0?0:Math.PI),0),e.o.rotateZ(-n*.32);let s=Math.max(0,Math.sin(i*.55+e.f*3)),r=Math.sin(i*8.5+e.f)*.42*s+.12;for(let[a,o,c]of e.ailes)a.rotation.z=c*r,o.rotation.z=c*(-.18-r*.35)}}var cn=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),ct=(i,e,t)=>Math.min(t,Math.max(e,i)),mi=(i,e)=>i+Math.random()*(e-i),Jr=i=>i[Math.floor(Math.random()*i.length)],pt=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},gt=null,Dh=!1,hr=()=>{try{gt=gt||new(window.AudioContext||window.webkitAudioContext),gt.state==="suspended"&&gt.resume()}catch{}},It=(i,e=.08,t=.12,n="triangle",s)=>{if(!gt||Dh)return;let r=gt.currentTime,a=gt.createOscillator(),o=gt.createGain();a.type=n,a.frequency.setValueAtTime(i,r),s&&a.frequency.exponentialRampToValueAtTime(s,r+e),o.gain.setValueAtTime(t,r),o.gain.exponentialRampToValueAtTime(8e-4,r+e),a.connect(o).connect(gt.destination),a.start(r),a.stop(r+e+.02)},ho=null,ki=(i=.1,e=.2,t=1800,n=1)=>{if(!gt||Dh)return;if(!ho){ho=gt.createBuffer(1,gt.sampleRate,gt.sampleRate);let c=ho.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1}let s=gt.currentTime,r=gt.createBufferSource(),a=gt.createBiquadFilter(),o=gt.createGain();r.buffer=ho,a.type="bandpass",a.frequency.value=t,a.Q.value=n,o.gain.setValueAtTime(e,s),o.gain.exponentialRampToValueAtTime(8e-4,s+i),r.connect(a).connect(o).connect(gt.destination),r.start(s,Math.random()*.6),r.stop(s+i+.02)},rt={clac:()=>{ki(.07,.5,2600,2),It(190,.12,.22,"square",90),It(1250,.18,.06)},parfait:()=>{rt.clac(),It(880,.14,.1),setTimeout(()=>It(1320,.2,.1),70)},rate:()=>{It(150,.22,.2,"sawtooth",70)},cran:()=>{ki(.03,.28,3400,4),It(420,.03,.05,"square")},casse:()=>{ki(.35,.6,900,.7),It(300,.4,.25,"sawtooth",45)},sirene:()=>{for(let i=0;i<3;i++)setTimeout(()=>It(620,.24,.16,"square",930),i*250)},choc:()=>{ki(.2,.55,500,.8),It(90,.2,.3,"sine",45)},ok:()=>{[523,659,784].forEach((i,e)=>setTimeout(()=>It(i,.18,.11),e*80))},paie:()=>{[659,784,988,1319].forEach((i,e)=>setTimeout(()=>It(i,.24,.1),e*95))}},fs=null;function $c(i){if(!gt||Dh)return;if(i===null){if(sb(),fs){fs.g.gain.setTargetAtTime(0,gt.currentTime,.1);let t=fs;setTimeout(()=>{try{t.o.stop(),t.o2.stop()}catch{}},500),fs=null}return}if(!fs){let t=gt.createOscillator(),n=gt.createOscillator(),s=gt.createGain(),r=gt.createBiquadFilter();t.type="sawtooth",n.type="square",r.type="lowpass",r.frequency.value=260,s.gain.value=0,t.connect(r),n.connect(r),r.connect(s).connect(gt.destination),t.start(),n.start(),fs={o:t,o2:n,g:s,b:r}}let e=gt.currentTime;fs.o.frequency.setTargetAtTime(38+i*17,e,.08),fs.o2.frequency.setTargetAtTime(19+i*8.5,e,.08),fs.b.frequency.setTargetAtTime(200+i*90,e,.08),fs.g.gain.setTargetAtTime(.05+Math.min(.05,i*.012),e,.08)}var yn=window.COMPTE||{jeu:{sous:0},payer(){return Promise.resolve()},pret:Promise.resolve()},xs=i=>Math.round(i).toLocaleString("fr-FR")+" \u20AC",zc="#e2e828",cr="#dee2e2",bo=[[0,"Docker occasionnel",1,["#ff6216",zc,cr],"Twistlocks"],[4,"Nouveau docker",1.1,["#ff6216",zc,cr],"Saisissage"],[10,"Docker",1.2,["#ff6216",zc,cr],"Ro-ro"],[20,"Chauffeur",1.3,["#e6e21e","#ff6216",cr],"Portique"],[34,"Pointeur",1.4,["#3f9a4e",zc,cr]],[52,"Docker mensuel",1.55,["#2f6fc0",zc,cr]],[76,"Contrema\xEEtre",1.7,["#eceae2","#2f6fc0","#aeb6ba"]],[108,"Chef de service",1.9,["#c22a2a","#f4f0e6",cr]],[150,"Directeur du port",2.2,["#1c2c52","#d9a93e",cr]],[210,"L\xE9gende du port",2.6,["#17171b","#d9a93e","#f0c860"]]],k0=["orange","orange","orange","jaune","vert","bleu","blanc","rouge","bleu nuit et or","noir et or"],Vs=()=>{let i=yn.jeu.docker||{};return{etoiles:i.etoiles||0,shifts:i.shifts||0,records:i.records||{},niveaux:i.niveaux||{}}},Sh=(i,e)=>i.records[e.id]||i.etoiles>=e.des,vs=i=>bo.filter(e=>i>=e[0]).pop(),G0=i=>bo.find(e=>e[0]>i),po=()=>{le("sous").textContent=xs(yn.jeu.sous||0)},CS=M0(ke,At,$n),V0=()=>{};S0(At);le("lieu").lastElementChild.textContent="Marseille, "+At.nom;var Eh=[...At.deNuit?[["Prime de nuit",1.25]]:[],...At.mistral?[["Prime de mistral",1.15]]:[]],PS=Eh.reduce((i,e)=>i*e[1],1),ur=[],Zc=[],Rt,Qc=[],w0=()=>document.body.classList.contains("sombre")||Ze.position.y<He+.05?null:Ze.position.y>He+9?wi.eau?.2:null:He,IS=[[-60.8,-.9,-100,79],[-60,70,57.2,79]],fo=(i,e)=>IS.some(([t,n,s,r])=>i>t&&i<n&&e>s&&e<r)&&!Zc.some(([t,n,s,r])=>i>t-.38&&i<n+.38&&e>s-.38&&e<r+.38)&&!(e<59&&e>50&&i>38.5&&i<57.5);function LS(i){for(let[e,t,n]of we.o&&!we.au?[...ur,...we.obs]:ur){let s=i.x-e,r=i.z-t,a=Math.hypot(s,r),o=n+.28;a<o&&a>1e-4&&(i.x=e+s/a*o,i.z=t+r/a*o)}}var H0=(i,e,t)=>e>He+.25&&t<94&&i>-61.2&&!Zc.some(([n,s,r,a])=>i>n-.25&&i<s+.25&&t>r-.25&&t<a+.25)&&!(t<55.6&&i>2.4&&e<14),te={p:new L(-14.5,He,60),v:0,va:0,cap:2.9,vise:2.9},st={cap:2.9,inc:.13,dr:4.9,libre:0};Fn.get("x")&&(te.p.x=+Fn.get("x"),te.p.z=+Fn.get("z"),te.cap=te.vise=st.cap=+(Fn.get("c")||0));Fn.get("vc")&&(st.cap=+Fn.get("vc"));var dr=[{id:"verrous",des:0,mission:"Twistlocks",court:"Sous le portique",chef:"dede",nom:"D\xE9d\xE9, chef de quai",x:-7.2,z:-19.4,cap:.5,base:9,mot:"Le portique, il t\u2019attend pas. Quatre verrous, tu te sors de l\xE0, et on recommence.",regles:["Touche un coin du conteneur pour y courir.","Touche l\u2019\xE9cran quand l\u2019aiguille passe dans le vert.","Quatre verrous pos\xE9s : d\xE9gage, le grutier remonte."],sec:80},{id:"saisie",des:4,mission:"Saisissage",court:"\xC0 bord, face \xE0 la pile",chef:"idriss",nom:"Idriss, saisisseur",x:-3.6,z:33.4,cap:-.6,base:14,mot:"L\xE0-haut, c\u2019est le bras et la t\xEAte. Trop mou, \xE7a part \xE0 la mer. Trop dur, \xE7a te p\xE8te au nez.",regles:["Glisse le doigt pour amener le crochet dans l\u2019\u0153illet.","Fais des ronds avec le doigt pour serrer le ridoir.","L\xE2che dans le vert. Dans le rouge, la vis casse."],sec:95},{id:"roro",des:10,mission:"Ro-ro",court:"Dans la cale du ferry",chef:"nadia",nom:"Nadia, chef de pont",x:35.2,z:61.6,cap:-.5,base:16,mot:"C\u2019est neuf, c\u2019est pas \xE0 toi, et le bateau part \xE0 l\u2019heure. \xC9coute le placeur et rends-moi les r\xE9tros.",regles:["Tourne le volant du pouce gauche.","P\xE9dales \xE0 droite : plus ton doigt est haut, plus \xE7a appuie. Le frein sert aussi \xE0 reculer.","Suis le placeur et arr\xEAte-toi dans le rectangle, nez du c\xF4t\xE9 de la fl\xE8che.","Roue sangl\xE9e : trois coups de doigt vers le bas."],sec:150},{id:"portique",des:20,mission:"Portique",court:"Dans la cabine, \xE0 35 m\xE8tres",chef:"grutier",nom:"Karim, grutier",x:-21.6,z:-1.6,cap:.9,base:20,mot:"D\u2019en haut, tout a l\u2019air petit. C\u2019est pour \xE7a qu\u2019on pose doucement. Trente tonnes, \xE7a n\u2019a pas de sens de l\u2019humour.",regles:["Pouce gauche : le chariot avance et recule.","Pouce droit : le c\xE2ble monte et descend.","La charge se balance. L\xE2che tout, elle se calme.","Pose dans le cadre, bien dans l\u2019axe."],sec:170}],_t="libre",$e=null;var xo=null,el=new Map,_n={id:null,x:0,y:0,dx:0,dy:0};go.addEventListener("pointerdown",i=>{hr();try{go.setPointerCapture(i.pointerId)}catch{}if(_t==="mission"){$e&&$e.bas&&$e.bas(i.clientX,i.clientY,i.pointerId);return}if(_t==="libre"){if(le("aide").style.opacity=0,we.au){nw(i.clientX,i.clientY,i.pointerId)||el.set(i.pointerId,[i.clientX,i.clientY]);return}if(_n.id===null&&i.clientX<innerWidth*.55){_n.id=i.pointerId,_n.x=i.clientX,_n.y=i.clientY,_n.dx=_n.dy=0;let e=le("manche");e.style.left=i.clientX+"px",e.style.top=i.clientY+"px",e.firstElementChild.style.transform="",e.classList.add("on")}else el.set(i.pointerId,[i.clientX,i.clientY])}});go.addEventListener("pointermove",i=>{if(_t==="mission"){$e&&$e.bouge&&$e.bouge(i.clientX,i.clientY,i.pointerId);return}if(!(we.au&&iw(i.clientX,i.clientY,i.pointerId)))if(i.pointerId===_n.id){let e=i.clientX-_n.x,t=i.clientY-_n.y,n=Math.hypot(e,t),s=52;n>s&&(e*=s/n,t*=s/n),_n.dx=e/s,_n.dy=t/s,le("manche").firstElementChild.style.transform=`translate(${e}px,${t}px)`}else{let e=el.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1];e[0]=i.clientX,e[1]=i.clientY,st.cap-=t*.0062,st.inc=ct(st.inc+n*.0042,-.16,.95),st.libre=2.2}});var Rh=()=>{_n.id=null,_n.dx=_n.dy=0,le("manche").classList.remove("on"),el.clear()},W0=i=>{if(_t==="mission"){$e&&$e.haut&&$e.haut(i.pointerId);return}we.au&&sw(i.pointerId)||(i.pointerId===_n.id&&(_n.id=null,_n.dx=_n.dy=0,le("manche").classList.remove("on")),el.delete(i.pointerId))};go.addEventListener("pointerup",W0);go.addEventListener("pointercancel",W0);addEventListener("contextmenu",i=>i.preventDefault());function q0(i,e,t){d0(Rt,i,e,t),Oc(Rt,i),Rt.o.position.copy(te.p),Rt.o.rotation.y=te.cap}function DS(i){let e=Rt.fete=Math.min(1,(Rt.fete||0)+i*1.4),t=Rt.act;t.repos.setEffectiveWeight(1-e),t.marche.setEffectiveWeight(0),t.course.setEffectiveWeight(0),t.travail.setEffectiveWeight(0),t.joie.setEffectiveWeight(e);for(let o of["flane","trot","regarde"])t[o].setEffectiveWeight(0);Oc(Rt,i,{v:0,joie:1,tete:.4}),Rt.o.position.copy(te.p),Rt.o.rotation.y=te.cap;let n=innerWidth>innerHeight,s=te.cap+.38-e*.2,r=n?3.4:4.4,a=n?1.25:.62;Ze.position.set(te.p.x+Math.sin(s)*r,He+(n?1.5:1.35),te.p.z+Math.cos(s)*r),Ze.lookAt(te.p.x+(n?Math.cos(s)*.95:0),He+a-(n?.35:0),te.p.z-(n?Math.sin(s)*.95:0)),_s(te.p.x,te.p.z)}var tn=new L,wt=new L,Zr=new L,Qr=new L;function _s(i,e,t=4){In.target.position.set(Math.round(i/t)*t,2,Math.round(e/t)*t),In.position.copy(In.target.position).addScaledVector(nl,95)}In.shadow.bias=-9e-4;In.shadow.normalBias=.06;function NS(i){let e=_n.dx,t=_n.dy,n=Math.min(1,Math.hypot(e,t)),s=n<.12?0:n<.72?1.5:4.1;if(s&&(te.vise=st.cap+Math.atan2(-e,-t)),te.v+=(s-te.v)*Math.min(1,i*(s>te.v?6:9)),te.v<.02&&(te.v=0),s&&(te.cap+=cn(te.cap,te.vise)*Math.min(1,i*10)),te.v){let f=Math.sin(te.cap)*te.v*i,p=Math.cos(te.cap)*te.v*i,b=te.p,m=b.x,g=b.z;fo(b.x+f,b.z+p)?(b.x+=f,b.z+=p):fo(b.x+f,b.z)?b.x+=f:fo(b.x,b.z+p)&&(b.z+=p),LS(b),fo(b.x,b.z)||(b.x=m,b.z=g),te.va+=(Math.hypot(b.x-m,b.z-g)/i-te.va)*Math.min(1,i*10)}else te.va=0;te.p.y=He,q0(i,Math.min(te.v,te.va*1.05),!1);let r=null,a=2.6;for(let f of Qc){let p=Math.hypot(f.x-te.p.x,f.z-te.p.z);p<a&&(a=p,r=f)}if(xo=r,st.libre=Math.max(0,st.libre-i),te.v>.3&&!st.libre&&!Fn.has("vc")){let f=cn(st.cap,te.cap);Math.abs(f)<2.4&&(st.cap+=f*Math.min(1,i*(te.v>2?1.5:.9))*Math.min(1,Math.abs(Math.sin(f))+.25))}let o=+(Fn.get("vd")||4.9),c=Math.cos(st.cap),l=Math.sin(st.cap),u=Math.cos(st.inc),h=Math.sin(st.inc);wt.set(te.p.x-c*.36,te.p.y+1.52,te.p.z+l*.36);let d=o;for(let f=.5;f<=o;f+=.15)if(!H0(wt.x-l*u*f,wt.y+h*f,wt.z-c*u*f)){d=Math.max(.8,f-.25);break}st.dr+=(d-st.dr)*Math.min(1,i*(d<st.dr?14:3)),Ze.position.set(wt.x-l*u*st.dr,wt.y+h*st.dr,wt.z-c*u*st.dr),Ze.lookAt(wt.x+l*3,wt.y+.12-h*2.2,wt.z+c*3),_s(te.p.x+l*13,te.p.z+c*13)}var vo=(i,e,t)=>(tn.set(i,e,t).project(Ze),[(tn.x*.5+.5)*innerWidth,(-tn.y*.5+.5)*innerHeight,tn.z<1&&tn.z>-1]);function FS(){for(let n of dr){let s=n.el,r=Math.hypot(n.x-te.p.x,n.z-te.p.z),[a,o,c]=vo(n.x,He+2.35,n.z),l=_t==="libre"&&r>3.2&&!we.au&&c&&a>-20&&a<innerWidth+20;if(s.hidden=!l,!l)continue;let u=innerWidth,h=innerHeight;a=ct(a,52,u-52),o=ct(o,110,h*.62),s.style.transform=`translate(${a}px,${o}px) translate(-50%,-100%)`,s.lastElementChild.textContent=Math.round(r)+" m"}let i=we.o&&!we.au&&Math.hypot(we.x-te.p.x,we.z-te.p.z)<2.7;we.pres=i&&!xo;let e=_t==="libre"&&(xo||i||we.au),t=we.au?"Se garer":we.pres?"Conduire":"Travailler";le("agir").textContent!==t&&(le("agir").textContent=t),le("agir").hidden===!!e&&(le("agir").hidden=!e)}var Ws=(i,e)=>{let t=le("feuille");t.innerHTML=i,t.className=e||"",t.hidden=!1,le("fond").hidden=!1},Hs=()=>{le("feuille").hidden=!0,le("fond").hidden=!0},Ch=i=>'<span class="et">'+[1,2,3].map(e=>`<i class="${e<=i?"on":""}"></i>`).join("")+"</span>";function fr(){Rh(),_t="menu";let i=Vs(),e=vs(i.etoiles),t=G0(i.etoiles);Ws(`<h2>L\u2019embauche</h2>${US(i)}${Eh.length?`<p class="prime">${Eh.map(n=>n[0]+" : paie \xD7 "+String(n[1]).replace(".",",")).join("<br>")}</p>`:""}`+dr.map((n,s)=>`<button class="poste${Sh(i,n)?"":" ferme"}" data-i="${s}"><i style="background-image:url(poste-${n.id}.webp)"></i><b>${n.mission}</b><span>${Sh(i,n)?n.court:"D\xE8s "+vs(n.des)[1].toLowerCase()}</span>${Sh(i,n)?i.records[n.id]?Ch(i.records[n.id].e):"<em>nouveau</em>":'<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg>'}</button>`).join("")+'<div class="duo"><button data-a="grades">Les grades</button><button data-a="classe">Classement</button><button data-a="nine">Boutique</button></div><div class="bas"><button data-a="vallon">Bus vers le Vallon</button><button data-a="fermer">Rester sur le quai</button></div>'),le("feuille").onclick=n=>{let s=n.target.closest("button");s&&(s.dataset.i?Nh(dr[+s.dataset.i]):s.dataset.a==="grades"?j0():s.dataset.a==="classe"?Ph("total"):s.dataset.a==="nine"?location.href="magasin.html?de=port&o=outils":s.dataset.a==="vallon"?location.href="jeu.html":(Hs(),_t="libre"))}}var X0=i=>`<i class="gil" style="--f:${i[3][0]};--b:${i[3][1]};--r:${i[3][2]}"></i>`;function US(i){let e=vs(i.etoiles),t=G0(i.etoiles),n=t?t[0]-i.etoiles:0;return`<div class="carte">${X0(e)}<div><b>${e[1]}</b><div class="jau"><i style="width:${t?Math.max(3,(i.etoiles-e[0])/(t[0]-e[0])*100):100}%"></i></div><span>${t?`Encore ${n} \xE9toile${n>1?"s":""} : ${t[1].toLowerCase()}`:"Personne au-dessus de toi"}</span></div></div>`}function j0(){let i=Vs(),e=vs(i.etoiles);Ws(`<h2>Les grades</h2><ul class="echelle">${bo.map((n,s)=>`<li class="${n===e?"ici":n[0]<=i.etoiles?"eu":""}">${X0(n)}<div><b>${n[1]}</b><span>${n[2]>1?"Paie \xD7 "+String(n[2]).replace(".",",")+(n[4]?" \xB7 "+n[4]:s>2?" \xB7 gilet "+k0[s]:""):n[4]}</span></div><em>${n[0]} <u></u></em></li>`).join("")}</ul><div class="bas"><button data-a="r">Retour</button></div>`);let t=le("feuille").querySelector(".ici");t&&(le("feuille").scrollTop=t.offsetTop-120),le("feuille").onclick=n=>{n.target.closest("button")&&fr()}}var OS=i=>String(i).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),T0="total",kc=!1,np=0;async function Ph(i){T0=i;let e=++np,t=[["total","Paie"],["verrous","Twistlocks"],["saisie","Saisissage"],["roro","Ro-ro"],["portique","Portique"]],n=`<h2>Classement</h2><div class="ong">${t.map(([u,h])=>`<button data-o="${u}" class="${u===i?"on":""}">${h}</button>`).join("")}</div><div class="per"><button data-t="0" class="${kc?"":"on"}">Cette semaine</button><button data-t="1" class="${kc?"on":""}">Depuis toujours</button></div>`,s='<div class="bas"><button data-a="r">Retour</button></div>';le("feuille").onclick=u=>{let h=u.target.closest("button");h&&(h.dataset.o?Ph(h.dataset.o):h.dataset.t?(kc=h.dataset.t==="1",Ph(T0)):(np++,fr()))},Ws(n+'<div class="cl"><p class="rec">On rel\xE8ve les feuilles de paie\u2026</p></div>'+s,"large");let r=yn.classement?await yn.classement(i,kc):null;if(e!==np||_t!=="menu")return;let a=le("feuille").querySelector(".cl");if(!a)return;if(!r||r.erreur){a.innerHTML='<p class="rec">Le classement ne r\xE9pond pas. R\xE9essaie dans un instant.</p>';return}let o=(u,h)=>`<li class="${h?"moi":""} ${u.rg<4?"p"+u.rg:""}"><strong>${u.rg}</strong><div><b>${OS(u.nom)}</b><span>${vs(u.et||0)[1]}</span></div><em>${xs(u.pts)}</em></li>`,c=Math.floor(r.fin/86400),l=Math.floor(r.fin/3600);a.innerHTML=(r.haut.length?`<ol class="tab">${r.haut.map(u=>o(u,u.moi)).join("")}${r.moi&&!r.haut.some(u=>u.moi)?'<li class="pts">\u2026</li>'+o(r.moi,!0):""}</ol>`:'<p class="vide">Personne n\u2019a encore point\xE9 cette semaine.<br>La premi\xE8re place est libre.</p>')+`<p class="rec">${i==="total"?"Toute la paie gagn\xE9e":"Ta meilleure vacation"}, sans la prime de grade.${kc?"":` Remise \xE0 z\xE9ro dans ${c>0?c+" jour"+(c>1?"s":""):l>0?l+" h":"moins d\u2019une heure"}.`}</p>`}function BS(){_t="menu";let i=dr[0];Ws(`<h2>Premier jour ?</h2><p class="mot">\xAB Toi, t\u2019es le petit-fils. Mets ton gilet, on va sous le portique. Je te montre, et apr\xE8s tu te d\xE9brouilles. \xBB<br><small>${i.nom}</small></p><button class="grand" data-a="o">Je te suis</button><div class="bas"><button data-a="n">Je connais d\xE9j\xE0</button></div>`),le("feuille").onclick=e=>{let t=e.target.closest("button");t&&(hr(),Hs(),t.dataset.a==="o"?(Un.verrous=0,_o(i,{tuto:1})):_t="libre")}}function K0(i,e){qc(i),te.cap=te.vise=i.cap,_t="fete",Rt.fete=0;let t=Rt.act.joie;t.reset().play(),Rt.habit&&Rt.habit.gilet(e[3]);let n=bo.indexOf(e);rt.parfait(),setTimeout(rt.paie,260),pt([40,60,40,60,120]),document.body.classList.add("gloire"),setTimeout(()=>_t==="fete"&&GS([...e[3],"#ffd36b","#b5452f"]),180),Ws(`<h2 class="sacre">${e[1]}</h2><p class="mot">${n===bo.length-1?"Il n\u2019y a plus de grade au-dessus. On parlera de toi au comptoir.":"C\u2019est sign\xE9. Tu montes en grade."}</p><ul class="gains"><li>Paie \xD7 ${String(e[2]).replace(".",",")}</li>${e[4]?`<li>Nouveau poste : ${e[4]}</li>`:`<li>Gilet ${k0[n]}</li>`}</ul><button class="grand" data-a="ok">Au travail</button>`,"cote"),le("fond").hidden=!0,le("feuille").onclick=s=>{s.target.closest("button")&&(document.body.classList.remove("gloire"),t.fadeOut(.3),Rt.act.repos.setEffectiveWeight(1),Hs(),qc(i),_t="libre",fr())}}function Nh(i){if(!Sh(Vs(),i)){Rh(),_t="menu",Ws(`<h2>${i.mission}</h2><p class="mot">\xAB Reviens quand tu seras ${vs(i.des)[1].toLowerCase()}. Il te manque ${i.des-Vs().etoiles} \xE9toile${i.des-Vs().etoiles>1?"s":""}. \xBB<br><small>${i.nom}</small></p><button class="grand" data-a="es">Faire un essai, sans paie</button><div class="bas"><button data-a="e">Voir l\u2019embauche</button></div><div class="bas"><button data-a="non">Rester sur le quai</button></div>`),le("feuille").onclick=n=>{let s=n.target.closest("button");if(s){if(s.dataset.a==="es"){hr(),Hs(),Un[i.id]=0,_o(i),$e.libre=!0;return}s.dataset.a==="e"?fr():(Hs(),_t="libre")}};return}Rh(),_t="menu";let e=Vs(),t=e.records[i.id];Ws(`<div class="ban" style="background-image:url(poste-${i.id}.webp)"><h2>${i.mission}</h2></div><p class="mot">\xAB ${i.mot} \xBB<br><small>${i.nom}</small></p><ol>${i.regles.map(n=>`<li>${n}</li>`).join("")}</ol>${mp(i.id)?VS(e,i.id):t?`<p class="rec">Ton record : ${xs(t.p)}</p>`:""}<button class="grand" data-a="go">Au boulot</button><div class="bas"><button data-a="non">Pas maintenant</button></div>`),le("feuille").onclick=n=>{let s=n.target.closest("button");if(s){if(s.dataset.n){if(s.disabled)return;Un[i.id]=+s.dataset.n,Nh(i);return}hr(),Hs(),s.dataset.a==="go"?_o(i):_t="libre"}}}le("agir").onclick=()=>{we.au?Fh():we.pres?ob():xo&&Nh(xo.poste)};le("emb").onclick=fr;le("hub").onclick=()=>{if(_t==="mission"){if($e.fini)return;$e.abandon=!0,ea();return}location.href="../hub.html"};var vt=(i,e="")=>{let t=le("mot");t.textContent=i,t.className="",t.offsetWidth,t.className="on "+e};function _o(i,e){we.au&&Fh(!0),_t="mission",document.body.classList.add("mission"),$e=il[i.id](),Object.assign($e,e||{},{poste:i,reste:$e.duree||i.sec,sec:$e.duree||i.sec,points:0,compte:{},fini:!1,suite:0}),$e.debut(),le("tab").hidden=!1,le("hubt").textContent="Arr\xEAter",Y0(!0)}var A0="";function Y0(i){if(!$e)return;let e=Math.max(0,Math.ceil($e.reste)),t=$e.etat()+"|"+e;t===A0&&!i||(A0=t,le("tab-n").textContent=$e.etat(),le("tab-t").textContent=Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),le("tab").classList.toggle("presse",e<=10))}function ea(){if($e.fini)return;$e.fini=!0,$c(null);let i=$e,e=i.poste;i.ranger();let t=i.bilan();t.lignes=t.lignes.filter(b=>b[1]);let n=Vs(),s=vs(n.etoiles),r=Math.max(0,t.lignes.reduce((b,m)=>b+m[1],0)),a=Math.round(r*s[2]*PS/5)*5,o=i.abandon&&!t.vrai?0:t.etoiles,c=i.libre;if($e=null,le("rappel").hidden=!0,le("tab").hidden=!0,le("outils").innerHTML="",document.body.classList.remove("mission","sombre","depart"),le("hubt").textContent="Hub",_t="menu",i.abandon&&a<=0){_t="libre",qc(e);return}if(c){rt.ok(),Ws(`<h2>Bel essai</h2>${Ch(o)}<table>${t.lignes.map(b=>`<tr><td>${b[0]}</td><td></td></tr>`).join("")}</table><p class="rec">Un essai ne rapporte rien. Deviens ${vs(e.des)[1].toLowerCase()} pour en faire ton m\xE9tier.</p><button class="grand" data-a="r">Encore un essai</button><div class="bas"><button data-a="a">Voir l\u2019embauche</button><button data-a="f">Retour au quai</button></div>`),le("feuille").onclick=b=>{let m=b.target.closest("button");m&&(qc(e),Hs(),m.dataset.a==="r"?(_o(e),$e.libre=!0):m.dataset.a==="a"?fr():_t="libre")};return}let l=n.etoiles+o,u=vs(l),h=!n.records[e.id]||a>n.records[e.id].p,d={...n.records};h||!d[e.id]?d[e.id]={p:Math.max(a,d[e.id]?d[e.id].p:0),e:Math.max(o,d[e.id]?d[e.id].e:0)}:d[e.id]={p:d[e.id].p,e:Math.max(o,d[e.id].e)};let f={...n.niveaux};if(i.niveau!==void 0&&!i.tuto){let b=(f[e.id]||[]).slice();for(;b.length<i.niveau;)b.push(0);b[i.niveau]=Math.max(o,b[i.niveau]||0),f[e.id]=b,Un[e.id]=i.niveau;let m=mp(e.id);o>0&&i.niveau<m.length-1&&!n.niveaux[e.id]?.[i.niveau]&&(t.mot="Niveau \xAB "+m[i.niveau+1].nom+" \xBB d\xE9bloqu\xE9 !")}let p=r>0&&!i.tuto&&yn.classer?yn.classer(e.id,r,Math.max(0,Math.round(i.reste))):null;yn.payer(a,{etoiles:l,shifts:n.shifts+1,records:d,niveaux:f}),rt.ok(),pt(20),Ws(`<h2>${["Fin de vacation","Vacation honn\xEAte","Beau travail","Du travail de l\xE9gende"][o]}</h2>${Ch(o)}<table>${t.lignes.map(b=>`<tr><td>${b[0]}</td><td>${b[1]<0?"\u2212 "+xs(-b[1]):xs(b[1])}</td></tr>`).join("")}${s[2]>1?`<tr><td>${s[1]}</td><td>\xD7 ${String(s[2]).replace(".",",")}</td></tr>`:""}${Eh.map(b=>`<tr><td>${b[0]}</td><td>\xD7 ${String(b[1]).replace(".",",")}</td></tr>`).join("")}</table><p class="paie">${xs(a)}</p><p class="rec">${u!==s?`Tu passes ${u[1].toLowerCase()} !`:h&&n.records[e.id]?"Nouveau record !":t.mot}</p><p class="rang7" hidden></p>${u!==s?'<button class="grand" data-a="promo">Recevoir ton grade</button>':'<button class="grand" data-a="encore">Encore une</button><div class="bas"><button data-a="autre">Autre poste</button><button data-a="fin">Retour au quai</button></div>'}`),zS(a),p&&p.then(b=>{let m=le("feuille").querySelector(".rang7");m&&b&&b.ok&&(m.hidden=!1,m.innerHTML=`<b>${b.rang}${b.rang===1?"er":"e"}</b> au classement ${e.mission} de la semaine`)}),le("feuille").onclick=b=>{let m=b.target.closest("button");if(m){if(m.dataset.a==="promo"){K0(e,u);return}qc(e),Hs(),m.dataset.a==="encore"?_o(e):m.dataset.a==="autre"?fr():_t="libre"}}}var E0=0;function zS(i){let e=++E0,t=le("feuille"),n=[...t.querySelectorAll("tr")],s=t.querySelector(".paie"),r=yn.jeu.sous||0,a=r-i;if(!s)return;s.textContent=xs(0),n.forEach(u=>u.classList.add("att")),le("sous").textContent=xs(a);let o=()=>e===E0&&s.isConnected;n.forEach((u,h)=>setTimeout(()=>{o()&&(u.classList.remove("att"),rt.cran(),pt(6))},260+h*170));let c=350+n.length*170,l=Math.min(1500,500+i*2.2);setTimeout(()=>{if(!o())return po();let u=performance.now(),h=0,d=()=>{if(!o())return po();let f=Math.min(1,(performance.now()-u)/l),p=1-(1-f)**3,b=Math.round(i*p/5)*5;s.textContent=xs(f<1?b:i),b!==h&&performance.now()-(d.s||0)>58&&(d.s=performance.now(),It(900+500*f+Math.random()*60,.05,.05,"triangle"),h=b),f<1?requestAnimationFrame(d):(rt.paie(),pt([30,50,30]),s.classList.add("fin"),i>0?kS(s,i,a,r):po())};d()},c)}function kS(i,e,t,n){let s=i.getBoundingClientRect(),r=le("sous"),a=r.getBoundingClientRect(),o=Math.min(9,3+Math.floor(e/40));le("sous").parentNode.classList.add("devant");for(let c=0;c<o;c++){let l=document.createElement("i");l.className="piece",l.textContent="\u20AC",document.body.appendChild(l);let u=s.left+40+Math.random()*90,h=s.top+s.height*.5,d=a.width?a.left+a.width*.6:innerWidth-50,f=a.height?a.top+a.height/2:34,p=l.animate?l.animate([{transform:`translate(${u}px,${h}px) scale(.4)`,opacity:0},{transform:`translate(${u+(Math.random()-.5)*110}px,${h-50-Math.random()*60}px) scale(1.1)`,opacity:1,offset:.3},{transform:`translate(${d}px,${f}px) scale(.55)`,opacity:.9}],{duration:760,delay:c*70,easing:"cubic-bezier(.5,.1,.6,1)",fill:"both"}):null,b=()=>{l.remove(),le("sous").textContent=xs(t+(n-t)*(c+1)/o),It(1200+c*70,.07,.05),c===o-1&&(po(),setTimeout(()=>le("sous").parentNode.classList.remove("devant"),900))};p?p.onfinish=b:b()}}function GS(i){let e=document.createElement("canvas");e.className="conf",document.body.appendChild(e);let t=Math.min(2,devicePixelRatio||1),n=innerWidth,s=innerHeight,r=e.getContext("2d");e.width=n*t,e.height=s*t,r.scale(t,t);let a=Array.from({length:130},(l,u)=>{let h=u%2?1:-1;return{x:h>0?-10:n+10,y:s*.62,vx:h*(120+Math.random()*330),vy:-(380+Math.random()*520),a:Math.random()*6,w:(Math.random()-.5)*14,s:6+Math.random()*7,c:i[u%i.length],t:-Math.random()*.35}}),o=performance.now(),c=0;(function l(u){let h=Math.min(.05,(u-o)/1e3||0);o=u,c+=h,r.clearRect(0,0,n,s);for(let d of a)d.t+=h,!(d.t<0)&&(d.vy+=760*h,d.vx*=1-1.1*h,d.vy=Math.min(d.vy,190),d.x+=d.vx*h+Math.sin(d.t*5+d.a)*.8,d.y+=d.vy*h,d.a+=d.w*h,r.save(),r.translate(d.x,d.y),r.rotate(d.a),r.scale(1,Math.cos(d.t*7+d.a)),r.fillStyle=d.c,r.fillRect(-d.s/2,-d.s/4,d.s,d.s*.6),r.restore());c<4.6&&_t==="fete"?requestAnimationFrame(l):e.remove()})(o)}function qc(i){we.au&&Fh(!0),Rt.o.visible=!0;let e=i.cap;te.p.set(i.x+Math.sin(e)*1.7,He,i.z+Math.cos(e)*1.7),te.v=te.va=0,te.cap=te.vise=e+Math.PI,st.cap=te.cap,st.dr=3,Ze.fov=innerWidth<innerHeight?60:46,Ze.updateProjectionMatrix()}var Xc=null,yo={},nn=(i,e,t)=>{let n=new at;for(let s in yo[i]){let r=Pn[s];(s==="tole"||s==="laque")&&(e||t)&&(r=Pn[s].clone(),r.onBeforeCompile=Pn[s].onBeforeCompile,r.customProgramCacheKey=Pn[s].customProgramCacheKey,r.color.set(e||t));let a=new Ve(yo[i][s],r);a.castShadow=s!=="marques"&&s!=="peint",a.receiveShadow=!0,n.add(a)}return n},mo=(i,e,t,n=5)=>{let s=1-Math.exp(-t*n);Zr.lerp(i,s),Qr.lerp(e,s),Ze.position.copy(Zr),Ze.lookAt(Qr)},il={},Un={verrous:0,saisie:0,roro:0,portique:0},mp=i=>({verrous:typeof ap>"u"?null:ap,saisie:typeof op>"u"?null:op,roro:Z0,portique:eb})[i],ip=(i,e,t)=>t===0||((i.niveaux[e]||[])[t-1]||0)>0;function VS(i,e){let t=mp(e);for(;Un[e]>0&&!ip(i,e,Un[e]);)Un[e]--;let n=Un[e],s=t[n];return'<div class="nivs">'+t.map((r,a)=>`<button data-n="${a}" ${ip(i,e,a)?"":"disabled"} class="${a===n?"on":""}" aria-label="${r.nom}"><b>${a+1}</b>${ip(i,e,a)?Ch((i.niveaux[e]||[])[a]||0):'<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg>'}</button>`).join("")+`</div><p class="niv"><b>${s.nom}</b> ${s.txt} Paie \xD7 ${String(s.gain).replace(".",",")}.</p>`}var ap=[{nom:"Premi\xE8re pose",txt:"Le grutier prend son temps. Trois \xE9toiles \xE0 5 conteneurs.",sec:90,gain:1,but:5,pm:15,l:.66,w:3.6,al:0},{nom:"La cadence",txt:"\xC7a s\u2019acc\xE9l\xE8re, et parfois \xE7a balance. Il en faut 6.",sec:85,gain:1.2,but:6,pm:12.5,l:.56,w:4.2,al:.45},{nom:"La charge danse",txt:"Le conteneur bouge sous tes doigts. Il en faut 6.",sec:90,gain:1.45,but:6,pm:12,l:.54,w:4.3,al:.7,danse:1},{nom:"Verrous gripp\xE9s",txt:"Chaque verrou se tourne en deux fois. Il en faut 5.",sec:100,gain:1.75,but:5,pm:17,l:.56,w:4.3,al:.4,deux:4},{nom:"Cadence infernale",txt:"L\u2019aiguille change de sens, deux verrous sont gripp\xE9s. Il en faut 7.",sec:115,gain:2.1,but:7,pm:13.5,l:.5,w:4.6,al:.5,deux:2,demi:1}];il.verrous=()=>{let i=ap[Un.verrous],e=[-14,-10],t=1.14,n=2.95,s=["#9c3b2a","#2b5f86","#c77a2b","#3f7361","#d9d3c4","#7b2f3b","#b8a23a"],r=nn("pal"),a=new at,o={niveau:Un.verrous,duree:i.sec},c=0,l=[],u=null,h=[],d=[],f=null,p=[],b="",m=0,g=0,x=0,_=null,y=0,T=0,S=0,v=0,w=0,C=null,R=[],N=!1;for(let O of[-1,1])for(let P of[-1,1]){let B=new Ve(new ci(.03,.03,1,5),Pn.lisse.clone());B.material=new kt({color:"#23262a"}),B.position.set(O*.85,0,P*.42),a.add(B)}let G=O=>[O&1?1:-1,O&2?1:-1],D=()=>{u&&ke.remove(u),h.forEach(O=>ke.remove(O)),h=[],u=nn("ct",Jr(s)),ke.add(u),d=[0,0,0,0],b="descend",m=0,l=[0,1,2,3].sort(()=>Math.random()-.5).slice(0,i.deux||0),x=Math.max(6.5,i.pm-S*.5),g=x,_=null,T=!o.tuto&&S>1&&Math.random()<(i.al?i.al+(At.mistral?.2:0):0)?mi(2,x*.6):1e9,N=!1,R.forEach(O=>O.className="coin")},V=(O,P)=>{let B=te.p,X=[],W=B.x>e[0],J=O>e[0];if(W!==J&&Math.abs(B.z-e[1])<4.2){let ue=e[1]+(P>e[1]?1:-1)*4.5;X.push([e[0]+(W?1:-1)*2,ue],[e[0]+(J?1:-1)*2,ue])}X.push([O,P]),p=X},Y=()=>{N||(N=!0,f=null,_=null,V(-8.9,te.p.z>e[1]?-7:-13),le("degage").hidden=!0)};return o.voir=()=>({cad:_,etat:b,ou:f,faits:d,alerte:y,sortie:N,route:p.length,nb:S}),Object.assign(o,{debut(){ke.add(r,a),te.p.set(-9.2,He,-8),te.cap=-1.6,le("outils").innerHTML='<div id="cad" hidden><i></i><b></b></div><button id="degage" class="gros" hidden>D\xE9gage !</button><div id="patience"><i></i></div>'+(o.tuto?'<div id="consigne" class="tuto"></div>':""),o.tuto&&(le("patience").hidden=!0);for(let O=0;O<4;O++){let P=document.createElement("button");P.className="coin",P.innerHTML="<i></i>",P.onclick=()=>o.coin(O),le("outils").appendChild(P),R.push(P)}le("degage").onclick=()=>{Y(),y>0&&(y=0,o.compte.reflexe=(o.compte.reflexe||0)+1,vt("Bon r\xE9flexe !","bien"),rt.ok())},Zr.set(-6,He+9,6),Qr.set(-14,He+2,-10),D()},coin(O){if(_){o.bas();return}if(b!=="travail"||d[O]||y>0)return;f=O,_=null,C=null;let[P,B]=G(O);V(e[0]+P*1.78,e[1]+B*n)},bas(){if(_&&!_.fin){let O=Math.abs(cn(_.a,_.v));if(O<_.l){let P=O<_.l*.4;if(l.includes(f)){l.splice(l.indexOf(f),1),_.fin=.2,_.ok=2,vt("Il r\xE9siste, encore !","bien"),rt.cran(),pt(20);return}d[f]=1,_.fin=.2,_.ok=1;let[B,X]=G(f),W=nn("verrou");W.userData=[B,X],ke.add(W),h.push(W),o.compte.verrous=(o.compte.verrous||0)+1,P?(o.compte.parfaits=(o.compte.parfaits||0)+1,o.suite++,vt(o.suite>1?"Parfait \xD7"+o.suite:"Parfait","top"),rt.parfait(),pt(35),g=Math.min(x,g+.5)):(o.suite=0,vt("Clac !","bien"),rt.clac(),pt(20)),R[f].className="coin fait",d.every(Boolean)&&(b="degage",le("degage").hidden=!1)}else _.fin=.35,_.ok=0,o.suite=0,vt("Mal engag\xE9","mal"),rt.rate(),pt(60)}},pas(O){m+=O,v+=O;let P=He+1.32,B=P;if(b==="descend"){let he=Math.min(1,m/1.15);B=P+13*Math.pow(1-he,2.2),he>=1&&(b="travail",m=0,ki(.12,.3,400))}else b==="remonte"&&(w+=O*(4+w*3.4),B=P+w,w>15&&(w=0,D()));(b==="travail"||b==="degage")&&(y<=0&&b==="travail"&&!o.tuto&&(g-=O),b==="travail"&&m>T&&y<=0&&(T=1e9,y=1.5,_=null,f=null,rt.sirene(),pt([80,40,80]),vt("La charge balance !","mal"),le("degage").hidden=!1,document.body.classList.add("alerte"))),y>0?(y-=O,y<=0&&(o.compte.accident=(o.compte.accident||0)+1,o.reste-=8,vt("Trop pr\xE8s ! \u22128 s","mal"),rt.choc(),pt(200),Y())):document.body.classList.remove("alerte");let X=Math.abs(te.p.x-e[0])>3.6;N&&X&&(b==="travail"||b==="degage")&&(b==="degage"?(S++,o.compte.conteneurs=S,o.compte.vite=(o.compte.vite||0)+Math.max(0,g/x),b="remonte",w=0,rt.ok(),vt(S+(S>1?" conteneurs":" conteneur"),"bien"),o.tuto&&S>=2&&setTimeout(()=>$e===o&&ea(),900)):N=!1),g<=0&&(b==="travail"||b==="degage")&&(b="remonte",w=0,o.suite=0,o.compte.rates=(o.compte.rates||0)+1,vt("Trop lent, il remonte","mal"),rt.rate(),le("degage").hidden=!0,Y());let W=y>0?.3:.018+(i.danse?.085:0)+(At.mistral?.03+.05*At.force:0),J=Math.sin(v*(y>0?4.2:1.1))*W,ue=Math.cos(v*.8)*W*.6;u.position.set(e[0]+J,B,e[1]+ue),u.rotation.y=J*.12,r.position.set(e[0]+J,B+2.62,e[1]+ue),r.rotation.y=u.rotation.y;let be=He+33.2-(B+4.2);a.position.set(e[0]+J*.5,B+4.2+be/2,e[1]+ue*.5),a.children.forEach(he=>he.scale.y=be);for(let he of h){let[fe,Ce]=he.userData;he.position.set(u.position.x+fe*(t-0),B-.05,u.position.z+Ce*(n-.03))}let $=0;if(p.length){let[he,fe]=p[0],Ce=he-te.p.x,Te=fe-te.p.z,Se=Math.hypot(Ce,Te);$=6.4*(1+io(yn.jeu,"chaussures")),Se<.14||Se<$*O?(te.p.x=he,te.p.z=fe,p.shift()):(te.p.x+=Ce/Se*$*O,te.p.z+=Te/Se*$*O,te.cap+=cn(te.cap,Math.atan2(Ce,Te))*Math.min(1,O*13))}else if(f!==null){let[he]=G(f);if(te.cap+=cn(te.cap,he>0?-Math.PI/2:Math.PI/2)*Math.min(1,O*13),!_&&b==="travail"&&!d[f]){let fe=mi(0,6.28),Ce=(o.tuto?.72:1)*Math.min(6.6,i.w+S*.22)*(Math.random()<.5?-1:1);_={a:fe,v:fe+Math.sign(Ce)*mi(1.7,3.4),l:Math.max(.32,(o.tuto?.8:i.l)-S*.022)*(1+io(yn.jeu,"gants")),w:Ce,fin:0}}}else(N||b!=="travail")&&(te.cap+=cn(te.cap,-Math.PI/2)*Math.min(1,O*6));te.p.y=He,q0(O,$,f!==null&&!p.length),_&&(_.fin?(_.fin-=O,_.fin<=0&&(_.ok===1?(_=null,f=null):_={..._,fin:0,v:_.a+Math.sign(_.w)*mi(1.7,3.2)})):(_.a+=_.w*O,i.demi&&!o.tuto&&(_.d=(_.d||mi(.9,2))-O,_.d<=0&&(_.d=mi(.9,2),_.w*=-1))));let de=le("cad");if(de.hidden!==!_&&(de.hidden=!_),_&&(de.style.setProperty("--a",_.a+"rad"),de.style.setProperty("--v",_.v-_.l+"rad"),de.style.setProperty("--l",_.l*2*57.2958+"deg"),de.style.setProperty("--p",_.l*.8*57.2958+"deg"),de.style.setProperty("--o",_.l*.6*57.2958+"deg"),de.className=_.fin?_.ok?"bon":"faux":""),o.tuto){let he=d.filter(Boolean).length,fe=le("consigne"),Ce=S>1?"Bien jou\xE9, minot":b==="descend"||b==="remonte"?"Le grutier descend la charge. Reste en dehors":b==="degage"?N?"Voil\xE0, on sort de sous la charge":"Quatre verrous : touche \xAB D\xE9gage ! \xBB":_?"Touche l\u2019\xE9cran quand l\u2019aiguille est dans le vert":f!==null?"Tu y cours\u2026":he?"Encore "+(4-he)+" : touche un autre coin":"Touche un coin du conteneur";fe.dataset.x!==Ce&&(fe.dataset.x=Ce,fe.innerHTML="<small>D\xE9d\xE9</small>"+Ce)}le("patience").firstElementChild.style.transform=`scaleX(${Math.max(0,g/x)})`,le("patience").className=g/x<.3?"bas":"",R.forEach((he,fe)=>{let[Ce,Te]=G(fe),[Se,Ne]=vo(u.position.x+Ce*t,B+.05,u.position.z+Te*n);he.hidden=b!=="travail"||!!_,he.style.transform=`translate(${Se}px,${Ne}px)`});let se=innerWidth>innerHeight;wt.set(-13.4,He+1.5,-9.6),tn.set(se?-6.2:-4.9,He+(se?4.4:5.6),se?-2.6:.6),mo(tn.clone(),wt,O,3),_s(-14,-10)},etat:()=>S+(S>1?" conteneurs":" conteneur"),ranger(){ke.remove(r,a),u&&ke.remove(u),h.forEach(O=>ke.remove(O)),document.body.classList.remove("alerte")},bilan(){let O=o.compte,P=i.gain,B=[[S+" conteneur"+(S>1?"s":""),Math.round(S*13*P)],[(O.parfaits||0)+" verrou"+((O.parfaits||0)>1?"x":"")+" parfait"+((O.parfaits||0)>1?"s":""),Math.round((O.parfaits||0)*2*P)]];return o.tuto&&B.push(["Prime de premier jour",50]),O.reflexe&&B.push(["S\xE9curit\xE9",Math.round(O.reflexe*8*P)]),O.rates&&B.push(["Repartis sans verrous",-O.rates*6]),{vrai:S>0,lignes:B,etoiles:o.tuto?S>1?3:1:S>=i.but?3:S>=Math.ceil(i.but*.6)?2:S>=2?1:0,mot:o.tuto?"\xAB Tu apprends vite. Reviens demain, et ram\xE8ne tes gants. \xBB":S>=i.but?"Le grutier demande ton nom.":"Trois \xE9toiles \xE0 partir de "+i.but+" conteneurs."}}}),o};var op=[{nom:"Mer d\u2019huile",txt:"Six saisines, et de la marge dans le vert.",sec:105,gain:1,n:6,l:20,min:11,h:.6,dur:1},{nom:"Huit d\u2019affil\xE9e",txt:"Le compte normal, au rythme normal.",sec:95,gain:1.25,n:8,l:17,min:9,h:1,dur:1},{nom:"Vis rouill\xE9es",txt:"Elles tournent mal : il faut insister.",sec:125,gain:1.55,n:8,l:15,min:9,h:1,dur:.6},{nom:"La houle",txt:"Le navire roule, le crochet se sauve.",sec:120,gain:1.8,n:8,l:14,min:8.5,h:3.2,dur:1},{nom:"Avant la temp\xEAte",txt:"Dix saisines, de la houle, et des vis qui r\xE2lent.",sec:150,gain:2.2,n:10,l:12.5,min:8,h:2.8,dur:.8}];il.saisie=()=>{let i=op[Un.saisie],e={niveau:Un.saisie,duree:i.sec},t=15.5,n=8,s=16.48,r=[],a=0,o="",c=0,l=0,u=new Me,h=new Me,d=new Me,f=new Me,p=0,b,m,g,x,_=0,y=[0,0],T=0,S=0,v=null,w=null,C=0,R=[],N=0,G=0,D=[];for(let P=0;P<i.n/2;P++)for(let B of[1,-1])D.push([P,B]);let V=()=>{let[P,B]=D[a],X=t+(P-3.5)*2.52;return[X-B*.98,n+.16,s+.62,X+B*1.07,n+.5+2.62+.07,s+.02]},Y=()=>{b=nn("barre"),m=nn("ridoir"),g=nn("vis"),x=nn("vis"),ke.add(b,m,g,x),o="accroche",c=0,p=0,_=0,T=0,S=0,G=0;let P=V();d.set(P[3],P[4]),u.set((P[0]+P[3])/2-(P[3]-P[0])*.12+mi(-.25,.25),P[4]-mi(.35,.7)),f.copy(u),h.set(0,0);let B=Math.max(i.min,i.l-a*.9)*(1+io(yn.jeu,"cle")),X=mi(66,82);y=[X-B/2,X+B/2]},O=()=>{let P=V(),B=tn.set(P[0],P[1],P[2]).clone(),X=new L(u.x,u.y,o==="accroche"?s+.16:P[5]),W=X.clone().sub(B),J=W.length();W.normalize();let ue=new Nt().setFromUnitVectors(new L(0,1,0),W),be=new Nt().setFromAxisAngle(W,T*.5),$=.16*_/100;b.quaternion.copy(ue),b.position.copy(X).addScaledVector(W,-2.7);let de=J-2.7+.12;m.quaternion.copy(be).multiply(ue),m.position.copy(B).addScaledVector(W,Math.max(.12,de-1.02)),g.quaternion.copy(ue),g.position.copy(B).addScaledVector(W,.6+Math.max(0,de-1.02)-$*0).addScaledVector(W,-0),g.quaternion.copy(new Nt().setFromUnitVectors(new L(0,1,0),W.clone().negate())),g.position.copy(B).addScaledVector(W,.62+Math.max(0,de-1.02)-$),x.quaternion.copy(ue),x.position.copy(B).addScaledVector(W,de-.62+Math.max(0,0)+$*0);let se=o!=="accroche";m.visible=g.visible=x.visible=se};return e.voir=()=>({phase:o,but:d.toArray(),tip:u.toArray(),vis:f.toArray(),tension:_,zone:y,i:a,cassee:G}),Object.assign(e,{debut(){Rt.o.visible=!1,le("outils").innerHTML='<div id="oeil"><i></i></div><div id="jauge" hidden><div class="arc"></div><i></i><b></b><span></span></div><div id="geste"></div>',Zr.set(t-9,n+4,24),Qr.set(t-8,n+3,16),Y()},bas(P,B,X){v===null&&(v=X,w=[P,B],e.g=null)},bouge(P,B,X){if(!(X!==v||G>0)){if(o==="accroche"){let W=3.1/innerHeight*1.25;f.x=ct(f.x+(P-w[0])*W,d.x-1.9,d.x+1.9),f.y=ct(f.y-(B-w[1])*W,d.y-1.6,d.y+.7),w=[P,B]}else if(o==="serre"){e.g=e.g||{x:innerWidth/2,y:innerHeight*.62,h:[]};let W=e.g;W.h.push([P,B]),W.h.length>26&&W.h.shift();let J=0,ue=0;for(let he of W.h)J+=he[0],ue+=he[1];let be=W.h.length,$=Math.min(1,be/26);J=J/be*$+W.x*(1-$),ue=ue/be*$+W.y*(1-$);let de=cn(Math.atan2(w[1]-ue,w[0]-J),Math.atan2(B-ue,P-J));if(Math.hypot(P-J,B-ue)>14&&Math.abs(de)<1.2){let he=Math.max(0,Math.abs(de));T+=he,_+=he*i.dur*(_<45?3.3:_<65?2.2:1.35),C=0;let fe=Math.floor(T/.7);fe!==S&&(S=fe,rt.cran(),pt(6))}w=[P,B],_>=100&&e.casse()}}},haut(P){P===v&&(v=null,o==="serre"&&_>=y[0]&&_<=y[1]?e.valide():o==="serre"&&_>y[1]&&e.valide(!0))},casse(){G=1.1,_=100,e.reste-=5,e.compte.cassees=(e.compte.cassees||0)+1,e.suite=0,rt.casse(),pt(220),vt("La vis a cass\xE9 ! \u22125 s","mal")},valide(P){let B=(y[0]+y[1])/2,X=Math.abs(_-B)/(y[1]-y[0])*2,W=!P&&X<.42;R.push(P?.45:W?1:.8),e.compte.faites=R.length,W?(e.suite++,e.compte.parfaits=(e.compte.parfaits||0)+1,vt(e.suite>1?"Au cran pr\xE8s \xD7"+e.suite:"Au cran pr\xE8s","top"),rt.parfait()):(e.suite=0,vt(P?"Trop serr\xE9, \xE7a passe":"Bien serr\xE9",P?"":"bien"),rt.clac()),pt(40),o="ok",c=0,r.push(b,m,g,x),le("jauge").hidden=!0},pas(P){c+=P,N+=P;let B=V();if(o==="accroche"){let J=(.05+.012*Math.min(a,7))*i.h*(i.h>2?.62:1)*(1+(At.mistral?.4:0));tn.set(f.x+Math.sin(N*1.15)*J+Math.sin(N*2.7)*J*.35,f.y+Math.cos(N*.9)*J*.6,0),h.x+=((tn.x-u.x)*46-h.x*6.4)*P,h.y+=((tn.y-u.y)*46-h.y*6.4)*P,u.x+=h.x*P,u.y+=h.y*P;let ue=u.distanceTo(d);ue<.16?(p+=P*(ue<.09?1.5:.9),f.lerp(d,Math.min(1,P*3.2))):p=Math.max(0,p-P*1.5);let[be,$]=vo(d.x,d.y,B[5]+.03),de=le("oeil");if(de.hidden=!1,de.style.transform=`translate(${be}px,${$}px)`,de.style.setProperty("--k",ct(p/.45,0,1)),de.className=ue<.16?"pres":"",p>.45){u.copy(d),o="serre",c=0,_=6,C=0,e.g=null,de.hidden=!0,le("jauge").hidden=!1;let se=le("jauge");se.style.setProperty("--a",y[0]),se.style.setProperty("--b",y[1]),rt.clac(),pt(30),vt("Accroch\xE9 !","bien")}}else if(o==="serre"){G>0?(G-=P,G<=0&&(_=6,T=0,e.g=null)):(C+=P,v!==null&&C>.55&&_>=y[0]&&_<=y[1]&&e.valide());let J=le("jauge");J.style.setProperty("--t",_),J.className=_>y[1]?"rouge":_>=y[0]?"vert":"",J.lastElementChild.textContent=G>0?"Cass\xE9":_>y[1]?"Trop !":_>=y[0]?"L\xE2che !":"Serre"}else if(o==="ok"&&c>.55){if(++a>=D.length){e.compte.tout=1,ea();return}Y()}O(),le("geste").className=o+(v===null&&c>.7?" on":"");let X=(B[0]+B[3])/2,W=innerWidth>innerHeight;if(o==="accroche")wt.set(X+(B[3]-X)*.12,n+(W?2.2:1.75),s),tn.set(X-(B[3]-X)*.35,n+1.9,s+(W?3.6:5.3));else{let J=B[3]-B[0];wt.set(B[0]+J*.22,n+(W?1.05:.62),s+.4),tn.set(B[0]-J*.12,n+1.6,s+(W?2.1:2.5))}tn.y+=Math.sin(N*.9)*.03,mo(tn.clone(),wt,P,5),Ze.up.set(Math.sin(N*.7)*.022*Math.min(2.6,i.h),1,0),_s(t-5,18)},etat:()=>R.length+" / "+i.n+" saisines",ranger(){Ze.up.set(0,1,0);for(let P of[...r,b,m,g,x])ke.remove(P);Rt.o.visible=!0},bilan(){let P=e.compte,B=R.length,X=i.gain,W=[[B+" saisine"+(B>1?"s":"")+" tendue"+(B>1?"s":""),Math.round(R.reduce((ue,be)=>ue+be,0)*12*X)],[(P.parfaits||0)+" au cran pr\xE8s",Math.round((P.parfaits||0)*5*X)]];P.tout&&W.push(["Trav\xE9e finie, "+Math.floor(e.reste)+" s d\u2019avance",Math.round((15+Math.floor(e.reste*.4))*X)]),P.cassees&&W.push([P.cassees+" vis cass\xE9e"+(P.cassees>1?"s":""),-P.cassees*8]);let J=R.filter(ue=>ue>=.8).length;return{vrai:B>0,lignes:W,etoiles:P.tout&&(P.parfaits||0)>=i.n/2?3:B>=i.n*.7?2:B>=3?1:0,mot:B?`Cette nuit au large : ${J} saisine${J>1?"s":""} sur ${i.n} ${J>1?"ont":"a"} tenu.`:"La pile est partie sans toi."}}}),e};var pi=[{n:"Citadine",L:4.1,W:1.82,E:2.52,D:0,r:.325,k:0,v:5,a:2.9,b:.64},{n:"SUV",L:4.7,W:1.94,E:2.72,D:0,r:.36,k:0,v:4.8,a:2.6,b:.62},{n:"Berline",L:4.85,W:1.9,E:2.85,D:0,r:.325,k:0,v:5,a:2.8,b:.62},{n:"Sportive",L:4.55,W:2,E:2.62,D:0,r:.345,k:1,v:6.6,a:5.6,b:.6},{n:"Fourgon",L:5.5,W:2.08,E:3.45,D:.1,r:.345,k:2,v:4.4,a:2.1,b:.68,aveugle:1},{n:"Camping-car",L:7,W:2.34,E:4.05,D:.18,r:.345,k:2,v:4,a:1.8,b:.72}],xt=Math.PI,ms=(i,e,t,n)=>({x:i,z:e,c:xt,t,xa:i,...n}),jr=(i,e,t)=>({x:41.05,z:i,c:-xt*.75,t:e,xa:48,...t}),Ui=(i,e,t)=>({x:54.95,z:i,c:xt*.75,t:e,xa:48,...t}),fi=(i,e,t)=>({x:38.62+pi[e].L/2,z:i,c:xt/2,t:e,ar:1,xa:46.4,...t});var sp=(i,e,t)=>({x:39.86,z:i,c:xt,t:e,ar:1,cre:1,xa:42.2,...t}),Gc=(i,e,t)=>({x:56.14,z:i,c:xt,t:e,ar:1,cre:1,xa:53.8,...t}),J0=[41.5,44.1,46.7,49.3,51.9,54.5],$0=[2.3,7.65,13],R0=i=>i.map(([e,t,n])=>ms(J0[t],$0[e],n)),Z0=[{nom:"Tout droit",txt:"Des files, des voitures courtes. On apprend.",sec:150,gain:1,traits:"files",plein:R0([[0,0,1],[0,1,0],[0,3,2],[0,5,1],[1,0,0],[1,3,1],[1,5,0],[2,0,2],[2,5,0]]),places:[...R0([[0,2,0],[0,4,2],[1,1,1],[1,4,0]]),ms(J0[2],$0[1],3,{luxe:1})]},{nom:"En \xE9pi",txt:"Les places sont en biais, des deux c\xF4t\xE9s.",sec:170,gain:1.2,traits:"epi",plein:[jr(4,0),jr(7.9,1),jr(15.7,2),jr(23.5,0),Ui(4,2),Ui(11.8,0),Ui(15.7,1),Ui(23.5,2)],places:[jr(11.8,0),Ui(7.9,2),jr(19.6,1),Ui(19.6,3,{luxe:1}),jr(27.4,2)]},{nom:"Marche arri\xE8re",txt:"Cr\xE9neaux et bataille, au milieu des piliers.",sec:230,gain:1.45,traits:"arriere",piliers:[[50.3,9],[50.3,20],[50.3,31]],plein:[fi(3.2,0),fi(6,2),fi(11.6,1),fi(17.2,0),Gc(3.4,2),Gc(17.5,1),Gc(31.7,0)],places:[fi(8.8,0),Gc(10.8,0),fi(14.4,2),Gc(25,3,{luxe:1}),fi(20,1)]},{nom:"Gros gabarits",txt:"Fourgon, camping-car et remorque. Le fourgon n\u2019a pas de radar.",sec:250,gain:1.7,traits:"large",plein:[ms(43.2,3,2),ms(49,3,1),fi(16.9,0),fi(23.3,2)],places:[ms(46.1,3.4,4),ms(52,4.3,5),ms(55.2,3,1,{rem:1}),fi(20.1,4),ms(52,13.4,3,{luxe:1})]},{nom:"Cale pleine",txt:"Tout \xE0 la fois, et le ferry n\u2019attend personne.",sec:290,gain:2.1,traits:"mixte",plein:[fi(3.2,1),fi(6,0),fi(11.6,2),sp(17.4,0),sp(30.4,1),Ui(4,0),Ui(11.8,2),Ui(15.7,0),Ui(23.5,1)],places:[fi(8.8,2),Ui(7.9,1),sp(23.7,0),Ui(19.6,3,{luxe:1}),ms(46.6,3.1,1,{rem:1}),ms(49.9,4.4,5)]}],Q0=`<div id="ecart" hidden></div>
<div id="volant"><svg id="jante" viewBox="0 0 200 200"><defs>
 <linearGradient id="cuir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a30"/><stop offset=".45" stop-color="#2a201b"/><stop offset="1" stop-color="#17110e"/></linearGradient>
 <linearGradient id="alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ede0"/><stop offset=".5" stop-color="#b8afa0"/><stop offset="1" stop-color="#7d7467"/></linearGradient></defs>
 <path d="M30 84Q62 82 78 92L78 112Q58 116 33 122Z M170 84Q138 82 122 92L122 112Q142 116 167 122Z M88 122L112 122Q112 150 118 176L82 176Q88 150 88 122Z" fill="url(#alu)" stroke="#3a2f27" stroke-width="1.5"/>
 <circle cx="100" cy="100" r="82" fill="none" stroke="#0f0b09" stroke-width="27"/><circle cx="100" cy="100" r="82" fill="none" stroke="url(#cuir)" stroke-width="23"/>
 <path d="M20 118A82 82 0 0 1 20 82 M180 82A82 82 0 0 1 180 118" fill="none" stroke="#5b4636" stroke-width="23"/><circle cx="100" cy="100" r="73" fill="none" stroke="#d9b98c" stroke-width="1.6" stroke-dasharray="5 4"/>
 <path d="M42.5 34A88 88 0 0 1 157.5 34" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/><path d="M93 7.5h14v21h-14z" fill="#d9421f"/></svg>
 <div id="compteur"><b>0</b><small>km/h</small><i>D</i></div></div>
<button id="ar" class="pedale" aria-label="Freiner, puis reculer"><span><i></i></span><em>Frein<br>Recul</em></button>
<button id="av" class="pedale" aria-label="Acc\xE9l\xE9rer"><span><i></i></span><em>Gaz</em></button>`,C0={av:["Avance","M12 19V5M6 11l6-6 6 6"],ar:["Recule","M12 5v14M6 13l6 6 6-6"],ga:["Braque \xE0 gauche","M19 19v-6a5 5 0 0 0-5-5H5M10 3L5 8l5 5"],dr:["Braque \xE0 droite","M5 19v-6a5 5 0 0 1 5-5h9M14 3l5 5-5 5"],do:["Doucement","M5 12h14M8 8h8M8 16h8"],st:["Stop","M6 6l12 12M18 6L6 18"]};function HS(i){let e={};i.m.o.traverse(u=>{u.isBone&&(e[u.name.replace(/[ _]/g,"")]=u)});let t=new L,n=new L,s=new Nt,r=new Nt,a=new Nt,o=(u,h,d,f)=>{let p=e[u],b=e[h];!p||!b||(p.updateWorldMatrix(!0,!1),b.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(b.matrixWorld).sub(t).normalize(),s.setFromUnitVectors(n,d),p.getWorldQuaternion(r),r.premultiply(s),p.parent.getWorldQuaternion(a).invert(),r.premultiply(a),p.quaternion.slerp(r,f))},c=(u,h,d,f)=>new L(Math.cos(u)*h+Math.sin(u)*f,d,-Math.sin(u)*h+Math.cos(u)*f).normalize(),l=0;return(u,h,d)=>{if(l+=((h?1:0)-l)*Math.min(1,u*8),!h||l<.02)return;let f=$n.value,p=Math.sin(f*7),b=(m,g,x)=>{let _=m>0?"L":"R";o("Bip01"+_+"UpperArm","Bip01"+_+"Forearm",c(d,m*g[0],g[1],g[2]),l),o("Bip01"+_+"Forearm","Bip01"+_+"Hand",c(d,m*x[0],x[1],x[2]),l)};if(h==="av")for(let m of[-1,1])b(m,[.55,-.25,.75],[.15,.75+.35*p,.25-.55*p]);else if(h==="ar")for(let m of[-1,1])b(m,[.5,-.1,.7],[.1,.25+.35*p,.9+.2*p]);else if(h==="ga"||h==="dr"){let m=h==="dr"?1:-1;b(m,[1,.08,.12],[1,.1,.12]),b(-m,[.5,-.1,.75],[-.25-.45*p,.55,.55])}else if(h==="do")for(let m of[-1,1])b(m,[.75,-.55,.45],[.55,-.05+.28*p,.75]);else for(let m of[-1,1])b(m,[.45,.75,.35],[-.75,.75,.25])}}il.roro=()=>{let i=Z0[Un.roro],e=2.45,t={niveau:Un.roro,duree:i.sec},n=["#b9c0c6","#1d2a3a","#f1f0ea","#8c1f22","#2d5f86","#3c4a43","#c9862e","#5c5f63"],s=["#c21a16","#e2a90e","#16181c"],r=[],a=[],o=null,c=0,l=0,u=0,h=0,d=0,f=null,p=0,b=0,m=0,g=0,x=null,_,y=0,T=0,S=0,v=0,w=0,C=1,R=[],N=0,G=0,D=0,V=0,Y=0,O=null,P=null,B=null,X=0,W="roule",J=null,ue=null,be=0,$=0,de=[0,0],se=null,he="l1",fe=0,Ce=0,Te=[],Se=null,Ne=F=>F<49.9?e:F>58.6?He:e+(He-e)*(F-49.9)/8.7,Xe=(F,ae)=>ae?Jr(s):F>=4?Jr(["#f3efe6","#dfe3e4","#e9e2d2"]):Jr(n),Ke=(F,ae)=>{let A=pi[F.t],M=nn("auto"+F.t,null,ae);return M.position.set(F.x,e,F.z),M.rotation.y=F.c,ke.add(M),{o:M,t:F.t,x:F.x,z:F.z,c:F.c,l:A.L/2,w:A.W/2}},Ut=F=>{let ae=Math.sin(F.c),A=Math.cos(F.c);return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([M,U])=>[F.x+ae*M*F.l+A*U*F.w,F.z+A*M*F.l-ae*U*F.w])},Vt=(F,ae)=>{let A=-1e9;for(let[M,U]of[[F,ae],[ae,F]])for(let j=0;j<2;j++){let q=M[j],K=M[j+1],ne=K[1]-q[1],H=q[0]-K[0],Q=Math.hypot(ne,H);ne/=Q,H/=Q;let oe=1e9,_e=-1e9,I=1e9,re=-1e9;for(let ce of M){let pe=ce[0]*ne+ce[1]*H;oe=Math.min(oe,pe),_e=Math.max(_e,pe)}for(let ce of U){let pe=ce[0]*ne+ce[1]*H;I=Math.min(I,pe),re=Math.max(re,pe)}A=Math.max(A,I-_e,oe-re)}return A},qt=(F,ae)=>ae<50?F<38.35||F>57.65||ae<-1.9:F<39.5||F>56.5||ae>81,yt=()=>({x:o.R.x,z:o.R.z,c:o.R.c,l:2.12,w:.98}),pn=()=>{let F=[o];o.R&&F.push(yt());for(let ae of F){let A=Ut(ae);if(A.some(([M,U])=>qt(M,U)))return!0;for(let M of r)if(M!==o&&Math.hypot(M.x-ae.x,M.z-ae.z)<M.l+ae.l+2.6&&Vt(A,Ut(M))<0)return!0}return!1},Lt=()=>{let F=Math.sin(o.c),ae=Math.cos(o.c),A=o.x-F*(o.l+.12),M=o.z-ae*(o.l+.12);o.R.bx=A,o.R.bz=M,o.R.x=A-Math.sin(o.R.c)*2.72,o.R.z=M-Math.cos(o.R.c)*2.72},mn=(F,ae)=>{let A=pi[F],M=new at,U=nn("nue"+F,null,ae),j=Pn.feu.clone();j.onBeforeCompile=Pn.feu.onBeforeCompile,j.customProgramCacheKey=Pn.feu.customProgramCacheKey,U.children.forEach(K=>{K.material===Pn.feu&&(K.material=j)}),M.add(U),M.userData={caisse:U,f:j},R=[];let q=A.r/[.325,.345,.345][A.k];for(let K of[-1,1])for(let ne of[-1,1]){let H=new at,Q=nn("roue"+A.k),oe=new at;Q.scale.setScalar(q),oe.add(Q),K<0&&(oe.rotation.y=xt),H.add(oe),H.position.set(K*([1.78,1.9,1.86,1.96,2.04,2.1][F]/2-.115),A.r,ne*A.E/2+A.D),M.add(H),R.push({p:H,q:Q,av:ne>0,s:K})}return M},ln=()=>{let F=pi[o.t],ae=F.E/2-F.D;return[o.x-Math.sin(o.c)*ae,o.z-Math.cos(o.c)*ae]},Ot=(F,ae,A,M,U)=>{let[j,q]=ln(),K=Math.sin(A),ne=Math.cos(A),H=(j-F)*K+(q-ae)*ne,Q=F+K*(H+U*M),oe=ae+ne*(H+U*M),_e=Math.cos(o.c),I=-Math.sin(o.c),re=(Q-j)*_e+(oe-q)*I,ce=(Q-j)**2+(oe-q)**2;return{a:H,w:ct(-Math.atan(2*re/ce*pi[o.t].E)/pi[o.t].b,-1,1)}},k=()=>{let F=pi[o.t],ae=F.E/2-F.D,A=Math.sin(x.c),M=Math.cos(x.c),U=x.x-A*ae,j=x.z-M*ae,[q,K]=ln(),ne=F.E/Math.tan(F.b*.9),H=cn(o.c,x.c);if(o.fuite){let ce=o.fuite,pe=Math.hypot(o.x-ce.x,o.z-ce.z),ge=x.ar?1.9:2.8;if(pe>ge)o.fuite=null,x.ar&&(he=x.cre?"l4":"l3");else return{g:-ce.s,w:ce.s>0?Ot(Math.abs(x.c-xt)<.01&&!x.ar?x.x:x.xa,0,xt,-1,3.4).w*.8:0,reste:Math.max(.6,ge-pe)}}if(!x.ar){if(Math.abs(x.c-xt)<.01){let ge=Ot(U,j,xt,1,ct((K-j)*.45,3,6.5)),ye=-ge.a;return{g:ye>.06?1:ye<-.3?-1:0,w:ge.w,reste:ye}}if(he==="l1"){let ge=(x.xa-U)/A,ye=j+M*ge,Pe=ne*Math.tan(Math.abs(cn(xt,x.c))/2);return K-ye<Pe+.35&&(he="l2"),{g:1,w:Ot(x.xa,0,xt,1,4.5).w,reste:9,freine:K-ye-Pe<3.2}}let ce=Ot(U,j,x.c,1,2.9),pe=-ce.a;return he==="l3"?(pe>5.2&&Math.abs(H)<.2&&(he="l2"),{g:-1,w:Ot(U,j,x.c,-1,3.4).w,reste:9}):(pe<.9&&(Math.abs(H)>.16||Math.hypot(q-U,K-j)>1.35)&&(he="l3"),{g:pe>.06?1:pe<-.3?-1:0,w:ce.w,reste:pe,freine:Math.abs(H)>.25})}let Q=Math.sign(x.x-x.xa);if(x.cre){let ce=Math.abs(x.xa-x.x),pe=F.E/Math.tan(F.b*.92),ge=2*Math.sqrt(Math.max(.1,pe*ce-ce*ce/4))+.25;if(he==="l1")return K<=j-ge&&(he="l2"),{g:1,w:Ot(x.xa,0,xt,1,3.6).w,reste:K-(j-ge)+.4,freine:K-(j-ge)<1.6};if(he==="l4")return K<=j-ge*.8&&(he="l2"),{g:1,w:Ot(x.xa,0,xt,1,3).w,reste:3};let ye=Math.abs(q-U),Pe=j-K;if(he==="l2"&&ye<=ce/2&&(he="l3"),he==="l2")return{g:-1,w:Q*.92,reste:Math.max(Pe,1)};let me=cn(xt,o.c)*-Q;return Math.abs(cn(o.c,xt))>.05?{g:Pe>-.2?-1:0,w:-Q*.92,reste:Math.max(.5,Math.abs(Pe))}:(ye>.34&&Pe<.35&&(he="l4"),{g:Pe>.08?-1:Pe<-.08?1:0,w:ct(-(q-U)*(Pe>0?1:-1)*.4,-.5,.5),reste:Math.abs(Pe)})}let oe=ne+.35;if(he==="l1")return K<=j-oe&&(he="l2"),{g:1,w:Ot(x.xa,0,xt,1,3.6).w,reste:K-(j-oe)+.4,freine:K-(j-oe)<1.6};let _e=Ot(U,j,x.c,-1,3),I=_e.a,re=Math.abs((q-U)*Math.cos(x.c)-(K-j)*Math.sin(x.c));if(he==="l3"){let ce=Ot(U,j,x.c,1,2.6);return(I>3.4||re<.08&&Math.abs(H)<.05)&&(he="l2"),{g:1,w:ce.w,reste:3}}return I<1.1&&I>.3&&(re>.42||Math.abs(H)>.22)&&(he="l3"),{g:I>.06?-1:I<-.3?1:0,w:_e.w,reste:I}},Mn=()=>{if(!se)return;let F=null,ae=Math.sin(x.c),A=Math.cos(x.c);for(let M=2.6;M<7;M+=.55)for(let U=0;U<20;U++){let j=U/20*6.283,q=x.x+Math.sin(j)*M,K=x.z+Math.cos(j)*M;if(q<39||q>57||K<-1.2||K>46||[...r,{x:x.x,z:x.z,c:x.c,l:pi[x.t].L/2+.3,w:pi[x.t].W/2+.35}].some(oe=>{if(oe===o)return!1;let _e=Math.sin(oe.c),I=Math.cos(oe.c);return Math.abs((q-oe.x)*_e+(K-oe.z)*I)<oe.l+.55&&Math.abs((q-oe.x)*I-(K-oe.z)*_e)<oe.w+.5}))continue;let ne=(q-x.x)*ae+(K-x.z)*A,H=Math.abs((q-x.x)*A-(K-x.z)*ae),Q=Math.abs(M-4)*.5+Math.max(0,K-x.z)*.55;(Math.abs(x.c-xt)>.01||x.ar)&&ne<0==!x.ar&&H<1.9&&(Q+=7),Math.abs(q-x.xa)<1.7&&K>x.z-(x.ar?7:0)&&(Q+=5),(!F||Q<F[0])&&(F=[Q,q,K])}se.x=F?F[1]:x.x+3,se.z=F?F[2]:x.z-3,se.fuite=0},Tt=()=>{if(o){let j={t:o.t,x:o.x,z:o.z,c:o.c},q=Ke(j,o.col);ke.remove(o.o),o.R&&(o.R.o.position.y=e,r.push({...yt(),o:o.R.o})),r[r.indexOf(o)]=q,o=null}if(c>=i.places.length){t.compte.tout=1,t.depart();return}x=i.places[c++];let F=x.t,ae=pi[F],A=Xe(F,x.luxe),M=mn(F,A);ke.add(M),o={o:M,t:F,col:A,rpm:.12,x:48,z:x.rem?66:61+ae.L/2-2,c:xt,l:ae.L/2,w:ae.W/2,rayee:0},x.rem&&(o.R={o:nn("rem"),c:xt},ke.add(o.R.o),Lt()),r.push(o),d=l=u=v=N=G=b=0,C=1,W="roule",he="l1",ue=null,le("reprise").hidden=!0,de=[0,0],_.scale.set(ae.W+.26,1,ae.L+.34),_.position.set(x.x,e+.03,x.z),_.rotation.y=x.c,_.material.uniforms.lx.value=x.luxe?1:0,Mn();let U=F===5||x.rem?11:F===4?9.5:7.4;Zr.set(48,e+4.6,o.z+U),Qr.set(48,e,o.z-6),le("radar-x").hidden=!ae.aveugle,x.luxe?(vt("Voiture de luxe : pay\xE9e triple","top"),rt.parfait()):x.rem?vt("Avec remorque !","top"):(F>=4||c===1&&Un.roro===0)&&vt(ae.n,"top")},it=(F,ae)=>{for(let[A,M,U,j]of F){let q=new kn(ae||.1,Math.hypot(U-A,j-M));q.rotateX(-xt/2),q.rotateY(Math.atan2(U-A,j-M)),q.translate((A+U)/2,0,(M+j)/2);let K=new Uint8Array(16);for(let H=0;H<4;H++)K.set([232,226,210,230],H*4);q.setAttribute("color",new Pt(K,4,!0));let ne=new Ve(q,Pn.peint);ne.position.y=e+.013,ne.receiveShadow=!0,ne.renderOrder=1,ke.add(ne),a.push(ne)}},ve=F=>{let ae=pi[F.t],A=Math.max(ae.L/2+.35,F.cre?3.35:0),M=F.c===xt?1.3:F.t===4?1.55:1.38,U=Math.sin(F.c),j=Math.cos(F.c),q=(oe,_e)=>[F.x+U*oe*A+j*_e*M,F.z+j*oe*A-U*_e*M],K=q(1,1),ne=q(1,-1),H=q(-1,-1),Q=q(-1,1);return F.cre?[[...K,...Q],[...K,...ne],[...Q,...H]]:[[...K,...Q],[...ne,...H]]};t.essai=(F,ae,A)=>{f=-1,l=F,h=ae,v=A},t.voir=()=>({x:o&&o.x,z:o&&o.z,c:o&&o.c,v:d,garees:m,phase:W,plan:he,g:o&&W==="roule"?k():null,place:x,sg:J&&J.n,rc:o&&o.R&&o.R.c,ray:t.compte.rayures||0,ordre:ue,pl:se&&[se.x,se.z]}),Object.assign(t,{debut(){Rt.o.visible=!1,document.body.classList.add("sombre"),wh.intensity=2.3;let F=new kn(1,1);F.rotateX(-xt/2),_=new Ve(F,new Zt({transparent:!0,depthWrite:!1,uniforms:{t:$n,ok:{value:0},lx:{value:0}},vertexShader:"varying vec2 u;void main(){u=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t,ok,lx;void main(){vec2 d=min(u,1.-u)*vec2(1.9,4.4);float b=1.-smoothstep(.05,.075,min(d.x,d.y));float f=.16+.07*sin(t*4.);float y=fract(u.y*3.-t*.7),x=abs(u.x-.5);float c=smoothstep(.03,.0,abs(y-.62+x*1.1)-.09)*step(x,.3)*.42;vec3 v=mix(mix(vec3(.22,1.25,.50),vec3(1.7,1.15,.25),lx),vec3(.5,2.,.7),ok);gl_FragColor=vec4(v,max(b*.95,f+c));}"})),ke.add(_);for(let K of i.plein)r.push(Ke({...K,x:K.x+mi(-.05,.05),z:K.z+mi(-.05,.05),c:K.c+mi(-.015,.015)},Xe(K.t)));i.traits==="files"?it([40.2,42.8,45.4,48,50.6,53.2,55.8].map(K=>[K,-1,K,48])):it([...i.plein,...i.places].flatMap(ve));for(let[K,ne]of i.piliers||[]){let H=new at,Q=new Ve(new ci(.24,.24,5,28),new kt({color:"#e4e0d4",roughness:.6}));Q.position.y=2.5,H.add(Q);for(let oe=0;oe<6;oe++){let _e=new Ve(new ci(.247,.247,.2,28,1,!0),new kt({color:oe%2?"#1b1c1e":"#e0b02c",roughness:.6}));_e.position.y=.1+oe*.2,H.add(_e)}H.position.set(K,e,ne),ke.add(H),a.push(H),r.push({o:H,x:K,z:ne,c:0,l:.23,w:.23})}for(let K of[-1,1]){let ne=new Ve(new Yi(.16,14,10),new oi({color:"#3a2008"}));ne.position.set(48+K*10.4,e+4.6,50.4),ke.add(ne),Te.push(ne),a.push(ne)}let ae=Qc.find(K=>K.poste.id==="verrous")||Qc[0];ae&&(se={g:ae,bras:ae.bras=ae.bras||HS(ae),x:0,z:0,ox:ae.m.o.position.clone(),cap:0,fuite:0}),le("outils").innerHTML=Q0+'<div id="ordre" hidden><svg viewBox="0 0 24 24"><path/></svg><b></b></div><div id="radar-x" hidden>Sans radar</div><button id="reprise" hidden>Reprendre la man\u0153uvre <small>\u22128 s</small></button><div id="sangle" hidden><b>Sangle la roue</b><span><i></i><i></i><i></i></span></div>',le("reprise").onclick=()=>{if(!o||W!=="roule")return;hr();let K=o.R?17:13;o.x=x.xa,o.c=xt;for(let ne=ct(x.z+K,14,47);ne<=49&&(o.z=ne,o.R&&(o.R.c=xt,Lt()),!!pn());ne+=.5);d=l=u=h=0,f=null,he="l1",o.fuite=null,o.rx=void 0,b=0,t.reste=Math.max(1,t.reste-8),le("reprise").hidden=!0,rt.ok(),pt(15)};for(let[K,ne]of[["av",1],["ar",-1]]){let H=le(K),Q=oe=>{let _e=H.getBoundingClientRect();v=ct(1.12-(oe.clientY-_e.top)/(_e.height*.8),.3,1),H.style.setProperty("--f",v)};H.onpointerdown=oe=>{oe.preventDefault(),hr();try{H.setPointerCapture(oe.pointerId)}catch{}h=ne,H.classList.add("on"),Q(oe),pt(8)},H.onpointermove=oe=>{h===ne&&Q(oe)},H.onpointerup=H.onpointercancel=H.onlostpointercapture=()=>{h===ne&&(h=0),H.classList.remove("on"),H.style.setProperty("--f",0)}}let A=22,M=new St;M.setAttribute("position",new Pt(new Float32Array(A*4*3),3));let U=new Float32Array(A*4),j=[];for(let K=0;K<2;K++)for(let ne=0;ne<A;ne++){let H=(K*A+ne)*2;U[H]=U[H+1]=ne/(A-1),ne<A-1&&j.push(H,H+1,H+2,H+1,H+3,H+2)}M.setAttribute("f",new Pt(U,1)),M.setIndex(j),O=new Ve(M,new Zt({transparent:!0,depthWrite:!1,side:Ft,uniforms:{c:{value:new Ie(1.5,1.1,.35)},k:{value:0}},vertexShader:"attribute float f;varying float v;void main(){v=f;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c,k*(1.-v)*.85);}"})),O.frustumCulled=!1,O.renderOrder=3,ke.add(O);let q=new kn(1,1);q.rotateX(-xt/2),P=new Ve(q,new Zt({transparent:!0,depthWrite:!1,uniforms:{d:{value:new bt(9,9,9,9)},b:{value:new Me(1,2)},e:{value:new Me(1,1)}},vertexShader:"varying vec2 p;uniform vec2 e;void main(){p=vec2(position.x,position.z)*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec4 d;uniform vec2 b;void main(){vec2 q=abs(p)-b+.35;float s=length(max(q,0.))+min(max(q.x,q.y),0.)-.35;float av=abs(p.y)-b.y,la=abs(p.x)-b.x;float D=av>la?(p.y>0.?d.x:d.y):(p.x>0.?d.z:d.w);
          float bord=av>la?1.-smoothstep(b.x*.70,b.x*.98,abs(p.x)):1.-smoothstep(b.y*.74,b.y*.96,abs(p.y));float n=0.;for(int i=0;i<3;i++){float r=.13+float(i)*.17;float vis=smoothstep(r+.55,r+.30,D);n=max(n,(1.-smoothstep(.035,.055,abs(s-r)))*vis*(1.-float(i)*.22));}
          vec3 c=D<.18?vec3(2.2,.22,.10):D<.45?vec3(1.9,1.05,.18):vec3(.35,1.35,.55);gl_FragColor=vec4(c,n*bord);}`})),P.renderOrder=3,ke.add(P),Tt()},bas(F,ae,A){if(W==="sangle"){J&&!J.id&&(J.id=A,J.y=ae,J.f=0);return}if(W!=="roule"||f!==null||F>innerWidth*.62)return;f=A;let M=le("volant").getBoundingClientRect(),U=M.x+M.width/2,j=M.y+M.height/2,q=Math.hypot(F-U,ae-j);B={cx:U,cy:j,x:F,y:ae,t:performance.now(),moyeu:q<M.width*.17,tour:q>=M.width*.17&&q<M.width*.72},p=F-Ih(l)*82,le("volant").classList.add("on"),pt(6)},bouge(F,ae,A){if(W==="sangle"){if(J&&A===J.id&&J.n<3){let j=ae-J.y;j<0&&(J.y=ae);let q=ct(j/90,0,1);if(Math.floor(q*4)>Math.floor(J.f*4)&&(rt.cran(),pt(6)),J.f=q,q>=1&&(J.n++,J.y=ae,J.f=0,le("sangle").lastElementChild.children[J.n-1].className="on",rt.clac(),pt(25),J.n===3)){let K=J.t<2.6;t.compte.sangles=(t.compte.sangles||0)+1,K&&(t.compte.vites=(t.compte.vites||0)+1),vt(K?"Sangl\xE9e d\u2019un trait !":"Sangl\xE9e",K?"top":"bien"),J.fin=.5}}return}if(A!==f)return;let M=B;M.tour?l=ct(l+cn(Math.atan2(M.y-M.cy,M.x-M.cx),Math.atan2(ae-M.cy,F-M.cx))/1.75,-1,1):(!M.moyeu||Math.hypot(F-M.x,ae-M.y)>12)&&(M.moyeu&&(M.moyeu=!1,p=F-Ih(l)*82),l=ab(ct((F-p)/82,-1,1))),(M.tour||!M.moyeu)&&(M.x=F,M.y=ae);let U=Math.round(l*7);U!==M.c&&(M.c!==void 0&&pt(U===0?14:4),M.c=U)},haut(F){if(W==="sangle"){J&&F===J.id&&(J.id=null,J.f=0);return}F===f&&(f=null,le("volant").classList.remove("on"),B.moyeu&&performance.now()-B.t<350&&(It(392,.34,.16,"sawtooth"),It(494,.34,.13,"sawtooth"),pt(30),++X%4===3&&vt(Jr(["Nadia : \xAB On t\u2019a entendu ! \xBB","Nadia : \xAB Tu te crois sur le Prado ? \xBB","Nadia : \xAB Encore un, et tu rentres \xE0 pied. \xBB"]))))},depart(){W!=="depart"&&(W="depart",Ce=0,h=0,f=null,$c(null),t.reste=Math.max(t.reste,.5),t.gele=t.reste,le("outils").classList.add("cache"),vt(t.compte.tout?"Cale pleine !":"Trop tard, le ferry part","top"),rt.sirene(),It(110,1.6,.3,"sawtooth"),It(82,1.6,.3,"sawtooth"))},sangler(){W="sangle",$c(null);let F=Math.sin(o.c),ae=Math.cos(o.c),A=Ae=>{let xe=0;for(;xe<4;xe+=.2){let Fe=o.x+ae*Ae*(o.w+.3+xe)+F*o.l*.55,Ct=o.z-F*Ae*(o.w+.3+xe)+ae*o.l*.55;if(qt(Fe,Ct)||r.some(Bt=>Bt!==o&&Math.abs((Fe-Bt.x)*Math.sin(Bt.c)+(Ct-Bt.z)*Math.cos(Bt.c))<Bt.l+.1&&Math.abs((Fe-Bt.x)*Math.cos(Bt.c)-(Ct-Bt.z)*Math.sin(Bt.c))<Bt.w+.1))break}return xe},M=A(1)>=A(-1)?1:-1,U=pi[o.t],j=R.find(Ae=>Ae.av&&Ae.s===M),q=new at,K=new kt({color:"#e0701c",roughness:.75,side:Ft}),ne=[],H=U.r+.012,Q=.055,oe=[],_e=.62,I=.02;oe.push([-_e,I]);for(let Ae=0;Ae<=14;Ae++){let xe=xt-.55-(xt-1.1)*Ae/14;oe.push([Math.cos(xe)*H,U.r+Math.sin(xe)*H])}oe.push([_e,I]);let re=[],ce=[];oe.forEach(([Ae,xe],Fe)=>{re.push(-Q,xe,Ae,Q,xe,Ae),Fe&&ce.push(Fe*2-2,Fe*2-1,Fe*2,Fe*2-1,Fe*2+1,Fe*2)});let pe=new St;pe.setAttribute("position",new tt(re,3)),pe.setIndex(ce),pe.computeVertexNormals();let ge=new Ve(pe,K);ge.castShadow=!0,q.add(ge);let ye=(Ae,xe,Fe,Ct,Bt)=>{let Ti=new Ve(Ae,new kt({color:xe,roughness:.35,metalness:.5}));return Ti.position.set(Fe,Ct,Bt),Ti.castShadow=!0,Ti};for(let Ae of[-_e,_e])q.add(ye(new Lr(.05,.012,8,20),"#c9ccce",0,.03,Ae));let Pe=new at;Pe.position.set(0,.24,.485),Pe.rotation.x=.42,Pe.add(ye(new zn(.13,.05,.16),"#8d9194",0,0,0));let me=new at;me.add(ye(new zn(.12,.022,.24),"#c9ccce",0,.02,.12),ye(new ci(.018,.018,.13,10).rotateZ(xt/2),"#1a1b1d",0,.02,.24)),Pe.add(me),q.add(Pe);let We=M*([1.78,1.9,1.86,1.96,2.04,2.1][o.t]/2-.115);q.position.set(We,0,U.E/2+U.D),o.o.add(q),j.p.rotation.y=0,J={n:0,f:0,t:0,cote:M,lev:me,mm:ge,x:o.x+ae*We+F*U.E/2,z:o.z-F*We+ae*U.E/2,id:null,fin:0,caches:[]};{let Ae=J.x+ae*M*1.75+F*1,xe=J.z-F*M*1.75+ae*1;for(let Fe of r)if(!(Fe===o||!Fe.o))for(let Ct=0;Ct<=10;Ct++){let Bt=.25+Ct*.085,Ti=ps(J.x,Ae,Bt),Qi=ps(J.z,xe,Bt);if(Math.abs((Ti-Fe.x)*Math.sin(Fe.c)+(Qi-Fe.z)*Math.cos(Fe.c))<Fe.l+.45&&Math.abs((Ti-Fe.x)*Math.cos(Fe.c)-(Qi-Fe.z)*Math.sin(Fe.c))<Fe.w+.45){Fe.o.visible=!1,J.caches.push(Fe);break}}}le("sangle").hidden=!1,[...le("sangle").lastElementChild.children].forEach(Ae=>Ae.className=""),le("outils").classList.add("attache")},pas(F){for(let[je,lt]of Te.entries()){let et=(t.reste<30||W==="depart")&&Math.sin($n.value*9+je*3.1)>0;lt.material.color.setRGB(et?6:.12,et?2.4:.06,et?.3:.02)}t.reste<30&&!fe&&W!=="depart"&&(fe=1,vt("D\xE9part dans 30 secondes !","mal"),rt.sirene(),It(110,1.1,.25,"sawtooth"),document.body.classList.add("depart")),t.reste<10&&fe===1&&(fe=2,rt.sirene());let ae=innerWidth>innerHeight;if(W==="depart"){t.reste=t.gele,Ce+=F,Xc.rotation.x=-Si(.3,3,Ce)*1.42,wt.set(47,e+2.2,48),tn.set(ae?37:39,He+4.2,ae?72:78),Ce<F*1.5&&(Zr.set(41,He+3.4,74),Qr.copy(wt)),mo(tn.clone(),wt,F,2),_s(48,62),le("ecart").hidden=!0,Ce>3.4&&ea();return}if(W==="sangle"){J.t+=F,J.lev.rotation.x=-1.1+J.f*1.25,J.mm.scale.set(1,1,1-.012*J.n);let je=Math.sin(o.c),lt=Math.cos(o.c),et=J.cote;wt.set(J.x,e+.22,J.z),tn.set(J.x+lt*et*1.75+je*1,e+1.25,J.z-je*et*1.75+lt*1),ae&&(tn.y-=.2),mo(tn.clone(),wt,F,6),_s(48,o.z+8),o.o.userData.caisse.rotation.set(0,0,0),J.fin&&(J.fin-=F,J.fin<=0&&(le("sangle").hidden=!0,le("outils").classList.remove("attache"),J.caches.forEach(Xt=>Xt.o.visible=!0),J=null,Tt())),Gt(F);return}let A=pi[o.t];f===null&&(l*=Math.exp(-F*(Math.abs(d)>.2?7:2.5))),u+=(l-u)*Math.min(1,F*9);let M=A.v*(o.R?.78:1),U=h>0?(o.z>50?M*1.12:M)*v:h<0?d>.08?0:-2.8*v:0,j=h<0&&d>.08?3+7*v:h===0?5.5:Math.sign(h)!==Math.sign(d)&&Math.abs(d)>.1?8:A.a;d+=ct(U-d,-j*F,j*F);let q={x:o.x,z:o.z,c:o.c};if(Math.abs(d)>.001){let je=-d/A.E*Math.tan(u*A.b/(1+(o.t===3?d*d*.014:0))),lt=A.E/2-A.D,et=o.x-Math.sin(o.c)*lt,Xt=o.z-Math.cos(o.c)*lt,sn=o.R&&o.R.c;o.c+=je*F;let $t=et+Math.sin(o.c)*d*F,ai=Xt+Math.cos(o.c)*d*F;if(o.x=$t+Math.sin(o.c)*lt,o.z=ai+Math.cos(o.c)*lt,o.R){let Sn=o.R.bx,On=o.R.bz;Lt();let Ai=o.R.bx-Sn,gi=o.R.bz-On;o.R.c+=(Ai*Math.cos(o.R.c)-gi*Math.sin(o.R.c))/2.75;let dn=cn(o.R.c,o.c);Math.abs(dn)>1.05&&(o.R.c=o.c-Math.sign(dn)*1.05),Lt()}if(pn()){Object.assign(o,q),o.R&&(o.R.c=sn,Lt()),g<=0&&Math.abs(d)>.3&&!(o.rx!==void 0&&Math.hypot(o.x-o.rx,o.z-o.rz)<.8)&&(o.rx=o.x,o.rz=o.z,(t.mousse=t.mousse||0)<io(yn.jeu,"retros")?(t.mousse++,vt("La mousse a tout pris","bien"),rt.choc(),pt(40),g=.8):(t.compte.rayures=(t.compte.rayures||0)+1,o.rayee++,t.suite=0,vt(x.luxe&&o.rayee===1?"Ray\xE9e ! Adieu la prime":Jr(["A\xEFe, la peinture !","\xC7a, c\u2019est une rayure","Doucement !"]),"mal"),rt.choc(),pt(120),g=.8));let Sn=Math.sign(d);o.z<49&&(le("reprise").hidden=!1),Sn&&(!o.fuite||o.fuite.s!==Sn)&&(o.fuite={s:Sn,x:o.x,z:o.z}),d*=-.35}}g-=F,X=Math.max(0,X-F*.25);{let je=[1.05,.86,.95,1.22,.72,.66][o.t];rb(o,d,2,A.v*1.05,F,h>0?v:0),ib(o.rpm,h>0?v*.8:0,g>.5?.5:0,Math.abs(d),je)}o.o.position.set(o.x,Ne(o.z),o.z),o.o.rotation.set(0,o.c,0);{let je=A.E/2,lt=Ne(o.z+Math.cos(o.c)*je),et=Ne(o.z-Math.cos(o.c)*je);if(o.o.position.y=(lt+et)/2,o.o.rotateX(-Math.atan2(lt-et,je*2)),o.R){let Xt=Ne(o.R.bz),sn=Ne(o.R.bz-Math.cos(o.R.c)*2.75);o.R.o.position.set(o.R.bx,Xt,o.R.bz),o.R.o.rotation.set(0,o.R.c,0),o.R.o.rotateX(-Math.atan2(Xt-sn,2.75))}}{let je=(d-D)/Math.max(F,.001);D=d;let lt=o.t>3?1.5:o.t===3?.6:1;N+=(ct(-je*.0064*lt,-.05,.055)-N)*Math.min(1,F*7),G+=(ct(u*d*d*.0032*lt,-.055,.055)-G)*Math.min(1,F*6);let et=o.o.userData;et.caisse.rotation.set(N,0,G),et.caisse.position.y=Math.abs(N)*.3+Math.sin($n.value*38)*.0012;let Xt=h<0&&d>.05||h===0&&d>.3;w+=((Xt?1:0)-w)*Math.min(1,F*16),et.f.emissiveIntensity=.05+w*2.1;for(let sn of R)sn.p.rotation.y=sn.av?-u*A.b:0,sn.q.rotation.x+=sn.s*d*F/A.r}h<0&&d<=.08?C=-1:h>0&&d>=-.05&&(C=1),d<-.15?(Y-=F,Y<=0&&(Y=.62,It(1050,.16,.035,"square"))):Y=0;{let je=A.E,lt=O.geometry.attributes.position,et=Math.tan(u*A.b)/je,Xt=22,sn=je/2-A.D,$t=o.x-Math.sin(o.c)*sn,ai=o.z-Math.cos(o.c)*sn,Sn=o.c,On=C>0?je+o.l*.5+3.4:o.l+2.2,Ai=On/(Xt-1)*C;for(let dn=0;dn<Xt;dn++){let Uh=Math.cos(Sn),Oh=-Math.sin(Sn),Bh=Ne(ai)+.035;for(let pr=0;pr<2;pr++){let E=pr?1:-1,z=o.w*.94;for(let ie=0;ie<2;ie++){let Z=E*z+(ie-.5)*.075;lt.setXYZ((pr*Xt+dn)*2+ie,$t+Uh*Z,Bh,ai+Oh*Z)}}$t+=Math.sin(Sn)*Ai,ai+=Math.cos(Sn)*Ai,Sn-=et*Ai}lt.needsUpdate=!0;let gi=O.material.uniforms;gi.k.value+=((Math.abs(u)>.03||Math.abs(d)<2.5||y>.3?1:.35)-gi.k.value)*Math.min(1,F*6),gi.c.value.setRGB(...C>0?[1.5,1.15,.4]:[1.7,.55,.22])}let K=Math.sin(o.c),ne=Math.cos(o.c),H=o.x-x.x,Q=o.z-x.z,oe=Math.abs(H*Math.sin(x.c)+Q*Math.cos(x.c)),_e=Math.abs(H*Math.cos(x.c)-Q*Math.sin(x.c)),I=Math.abs(cn(o.c,x.c)),re=x.cre?.75:x.rem?.6:.46,ce=.36,pe=_e<ce&&oe<re&&I<.13&&(!o.R||Math.abs(cn(o.R.c,o.c))<.2);if(_.material.uniforms.ok.value=pe?1:0,pe&&Math.abs(d)<.08&&h===0){if(b+=F,b>.35){let je=_e/ce+oe/re+I/.13<1;m++,t.compte.garees=m,je?(t.suite++,t.compte.parfaits=(t.compte.parfaits||0)+1,vt(t.suite>1?"Au millim\xE8tre \xD7"+t.suite:"Au millim\xE8tre","top"),rt.parfait()):(t.suite=0,vt("Gar\xE9e !","bien"),rt.ok()),x.luxe&&(o.rayee?t.compte.luxeRatee=1:t.compte.luxe=1),de[1]>3&&de[0]/de[1]>.62&&(t.compte.suivis=(t.compte.suivis||0)+1),pt(40),f=null,l=0,d=0,le("volant").classList.remove("on"),le("ordre").hidden=le("reprise").hidden=!0,le("ecart").hidden=!0,P.visible=O.visible=_.visible=!1,t.sangler();return}}else b=0;P.visible=!A.aveugle,O.visible=_.visible=!0;let ge=[9,9,9,9],ye=[[K,ne,o.l],[-K,-ne,o.l],[ne,-K,o.w],[-ne,K,o.w]];ye.forEach(([je,lt,et],Xt)=>{let sn=Xt<2?o.w*.8:o.l*.85,$t=Xt<2?ne:K,ai=Xt<2?-K:ne;for(let Sn of[-1,0,1])for(let On=0;On<1.3;On+=.05){let Ai=o.x+je*(et+On)+$t*Sn*sn,gi=o.z+lt*(et+On)+ai*Sn*sn;if(gi<50&&(Ai<38.35||Ai>57.65||gi<-1.9)||r.some(dn=>dn!==o&&Math.abs((Ai-dn.x)*Math.sin(dn.c)+(gi-dn.z)*Math.cos(dn.c))<dn.l&&Math.abs((Ai-dn.x)*Math.cos(dn.c)-(gi-dn.z)*Math.sin(dn.c))<dn.w)){ge[Xt]=Math.min(ge[Xt],On);break}}}),o.R&&(ge[1]=9);{let je=P.material.uniforms,lt=je.d.value;lt.set(...[lt.x,lt.y,lt.z,lt.w].map((et,Xt)=>et+(Math.min(ge[Xt],1.6)-et)*Math.min(1,F*12))),je.b.value.set(o.w,o.l),je.e.value.set(o.w*2+1.4,o.l*2+1.4),P.scale.set(o.w*2+1.4,1,o.l*2+1.4),P.position.set(o.x,o.o.position.y+.045,o.z),P.rotation.y=o.c}let Pe=A.aveugle?9:Math.min(...ge),me=ge.indexOf(Pe),We=le("ecart");if(We.hidden=Pe>.5||o.z>51,Pe<=.5){let[je,lt,et]=ye[me],[Xt,sn]=vo(o.x+je*(et+.3),e+.35,o.z+lt*(et+.3));We.style.transform=`translate(${ct(Xt,34,innerWidth-34)}px,${sn}px) translate(-50%,-50%)`;let $t=Math.round(Pe*100);We.dataset.n!=$t&&(We.dataset.n=$t,We.textContent=$t+" cm",We.className=$t<18?"r":"")}V-=F,Pe<.8&&o.z<50&&Math.abs(d)>.1&&V<=0&&(V=.09+Pe*.7,It(Pe<.18?1750:1450,.05,.045,"square"));{let je=k(),lt=je.w-u,et=pe||je.g===0?"st":Math.abs(lt)>.3&&Math.abs(je.w)>.22?je.w>0?"dr":"ga":je.reste<1.3||je.freine?"do":je.g>0?"av":"ar";if(je.g!==0&&Math.sign(je.g)!==C&&et!=="st"&&(et=je.g>0?"av":"ar"),be+=F,et!==ue&&(be>.55||et==="st")){ue=et,be=0,o.z<52&&(et==="st"?(It(2350,.5,.09,"square",2280),ki(.45,.1,3200,3)):(It(2250,.09,.07,"square"),setTimeout(()=>It(2250,.09,.07,"square"),140)));let $t=le("ordre");$t.className=et==="st"?"st":et==="do"?"do":"",$t.firstElementChild.firstElementChild.setAttribute("d",C0[et][1]),$t.lastElementChild.textContent=C0[et][0]}o.z<46&&Math.abs(d)>.15&&(de[1]+=F,Math.abs(lt)<.42&&(je.g===0||Math.sign(d)===je.g)&&(de[0]+=F));let sn=le("ordre");if(sn.hidden=!se||o.z>50,!sn.hidden){let[$t,ai,Sn]=vo(se.x,e+2.3,se.z),On=Sn&&$t>-40&&$t<innerWidth+40&&ai>40&&ai<innerHeight*.62;sn.style.transform=On?`translate(${ct($t,92,innerWidth-92)}px,${ct(ai,112,Math.max(112,ae?innerHeight*.42:innerHeight*.6))}px) translate(-50%,-100%)`:`translate(${innerWidth/2}px,112px) translate(-50%,-50%)`}}Gt(F),le("jante").style.transform=`rotate(${u*100}deg)`;{let je=Math.round(Math.abs(d)*3.6),lt=C>0?"D":"R",et=le("compteur");et.dataset.v!==je+lt&&(et.dataset.v=je+lt,et.firstElementChild.textContent=je,et.lastElementChild.textContent=lt,et.className=C>0?"":"ar")}let Ae=Si(9,3,Math.hypot(o.x-x.x,o.z-x.z));y+=(Math.max(Ae,C<0?.8:0)-y)*Math.min(1,F*2.5);let xe=o.R?4.6:Math.max(0,A.L-4.7)*.95,Fe=ps(ae?6.2:7.4,ae?5.4:6.2,y)+xe,Ct=ps(3.4,4.4,y)+(o.t>3?.6:0),Bt=ae?0:ps(-1.5,-1.1,y);T+=((C<0?1:0)-T)*Math.min(1,F*2.2),S+=((o.t>3?(o.x>48.5?-1:1)*1.5*(1-T):0)-S)*Math.min(1,F*2);let Ti=ps(ps(3,1-xe*.35,y),-2-xe*.3,T);wt.set(o.x+K*Ti+S*.35,e+.6+Bt*(1-T*.2),o.z+ne*Ti);let Qi=Fe+T*1.7,ys=o.x-K*Qi+S,qs=o.z-ne*Qi;if(qs<50.6){let je=ys<38.9?(o.x-38.9)/Math.max(.01,o.x-ys):ys>57.1?(57.1-o.x)/Math.max(.01,ys-o.x):1;je<1&&(ys=ps(o.x,ys,je),qs=ps(o.z,qs,je)+(1-je)*Qi*.75)}tn.set(ys,Math.min(e+Ct,qs<50.6?e+4.3:99),Math.max(qs,-1.4)),mo(tn.clone(),wt,F,4.5),_s(48,o.z+8)},etat:()=>m+" / "+i.places.length,ranger(){for(let F of r)ke.remove(F.o);o&&o.R&&ke.remove(o.R.o);for(let F of a)ke.remove(F);ke.remove(_,O,P),wh.intensity=0,Xc.rotation.x=0,Rt.o.visible=!0,le("outils").className="",se&&se.g.m.o.position.copy(se.ox)},bilan(){let F=t.compte,ae=i.gain,A=[[m+" v\xE9hicule"+(m>1?"s":"")+" gar\xE9"+(m>1?"s":""),Math.round(m*13*ae)],[(F.parfaits||0)+" au millim\xE8tre",Math.round((F.parfaits||0)*5*ae)],["Voiture de luxe intacte",F.luxe?Math.round(39*ae):0],["Placeur bien suivi",(F.suivis||0)*4],[(F.sangles||0)+" roue"+((F.sangles||0)>1?"s":"")+" sangl\xE9e"+((F.sangles||0)>1?"s":""),(F.sangles||0)*3+(F.vites||0)*2]];return F.tout&&A.push(["Cale pleine, "+Math.floor(t.reste)+" s d\u2019avance",Math.round((12+Math.floor(t.reste*.18))*ae)]),F.rayures&&A.push([F.rayures+" rayure"+(F.rayures>1?"s":""),-Math.min(F.rayures*7,Math.round(A.reduce((M,U)=>M+U[1],0)*.5))]),{vrai:m>0,lignes:A,etoiles:F.tout&&!(F.rayures>1)&&!F.luxeRatee?3:m>=i.places.length-1?2:m>=2?1:0,mot:F.luxeRatee?"La voiture de luxe est ray\xE9e : pas de prime.":F.tout?F.rayures?"Le client regardera la porti\xE8re gauche.":"Pas une trace. Nadia v\xE9rifie quand m\xEAme.":"Le ferry est parti sans le reste."}}});function Gt(F){if(!se||!o)return;let ae=se.g.m.o,A=Math.hypot(o.x-se.x,o.z-se.z);se.cap+=cn(se.cap,Math.atan2(o.x-se.x,o.z-se.z))*Math.min(1,F*5);let M=Ut(o);if(Math.min(...M.map(([j,q])=>Math.hypot(j-se.x,q-se.z)))<1.15){let j=Math.atan2(se.x-o.x,se.z-o.z),q=se.x+Math.sin(j)*F*2.6,K=se.z+Math.cos(j)*F*2.6;!qt(q-.4,K)&&!qt(q+.4,K-.4)&&!r.some(ne=>ne!==o&&Math.abs((q-ne.x)*Math.sin(ne.c)+(K-ne.z)*Math.cos(ne.c))<ne.l+.35&&Math.abs((q-ne.x)*Math.cos(ne.c)-(K-ne.z)*Math.sin(ne.c))<ne.w+.35)&&(se.x=q,se.z=K)}ae.position.set(se.x,e,se.z),ae.rotation.y=se.cap,se.g.m.mx.update(F),ae.updateMatrixWorld(!0),se.bras(F,W==="roule"&&o.z<56?ue:null,se.cap)}return t};var eb=[{nom:"Premier levage",txt:"Pas de vent, de la place. On apprend \xE0 calmer la charge.",sec:170,gain:1,n:4,tol:.62,vent:0,piles:[1,2,1,0,1,2,1,2],cibles:[3,0,6,4]},{nom:"Au cordeau",txt:"La place se resserre : quelques centim\xE8tres, pas plus.",sec:180,gain:1.25,n:5,tol:.4,vent:0,piles:[2,1,2,1,0,2,1,2],cibles:[4,1,6,3,4]},{nom:"Le puits",txt:"Descends entre deux piles sans les toucher.",sec:200,gain:1.55,n:5,tol:.34,vent:.1,piles:[3,1,3,0,3,1,3,2],cibles:[3,1,5,3,7]},{nom:"Coup de vent",txt:"La rafale pousse la charge. Attends, puis pose.",sec:215,gain:1.85,n:6,tol:.36,vent:.62,piles:[2,1,3,1,0,2,1,2],cibles:[4,1,6,3,4,0]},{nom:"Le g\xE9ant",txt:"Tout \xE0 la fois. Le navire part \xE0 l\u2019heure.",sec:235,gain:2.25,n:7,tol:.3,vent:.55,piles:[3,0,3,1,3,0,2,3],cibles:[1,5,3,1,5,6,3]}],Dn=i=>15.5+(i-3.5)*2.52,fn=-10,Mo=2.62,cp=8.5+Mo,lp=["#9c3b2a","#2b5f86","#c77a2b","#3f7361","#d9d3c4","#7b2f3b","#b8a23a","#33576f"],tl=null;function WS(){let i=new at,e=44,t=[];for(let a in yo.ct){let o=new Rr(yo.ct[a],Pn[a],e);o.castShadow=a!=="marques",o.receiveShadow=!0,o.layers.set(2),o.layers.enable(4),a!=="marques"&&o.layers.enable(5),(a==="marques"||a==="peint")&&(o.renderOrder=2),o.userData.t=a==="tole",i.add(o)}let n=new Je,s=new Ie,r=new Ie(1,1,1);return ke.add(i),tl={poser(a){t.length=0,t.push(...a);for(let o of i.children)t.forEach(([c,l,u],h)=>{o.setMatrixAt(h,n.makeTranslation(c,l,fn)),o.setColorAt(h,o.userData.t?s.set(u):r)}),o.count=t.length,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0),o.computeBoundingSphere();wi.sale()},voir(a){i.visible=Math.abs(a-fn)<120},calme(){let a=[];[2,3,1,2,3,2,2,1].forEach((o,c)=>{for(let l=0;l<o;l++)a.push([Dn(c),cp+l*Mo,lp[(c*3+l*5)%8]])}),this.poser(a)}}}il.portique=()=>{let i=eb[Un.portique],e={niveau:Un.portique,duree:i.sec},t=Math.max(i.vent,At.mistral?.25+.3*At.force:0),n=[...i.piles],s=[],r=-14,a=He+1.33,o=He+31,c=0,l="",u=0,h=r,d=0,f=a,p=0,b=0,m=0,g=0,x=0,_=0,y=0,T=0,S=null,v="",w=0,C=0,R=null,N=null,G=[0,0],D=0,V=null,Y=0,O=r,P=new at,B=new kt({color:"#23262a",roughness:.6}),X=nn("camion");for(let Te of[-1,1])for(let Se of[-1,1]){let Ne=new Ve(new ci(.035,.035,1,5),B);Ne.userData=[Te*.85,Se*.42],P.add(Ne)}let W=new at;{let Te=new Ve(new zn(4,1,4.4),new kt({color:"#d9a42c",roughness:.6})),Se=new Ve(new zn(2,2,1.8),new kt({color:"#e9e4d6",roughness:.5}));Se.position.set(2.4,-1.4,-2.6),W.add(Te,Se)}let J=nn("pal"),ue=new Ve(new kn(1,1).rotateX(-Math.PI/2),new Zt({transparent:!0,depthWrite:!1,uniforms:{c:{value:new Ie},t:$n},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;uniform float t;void main(){vec2 p=(v-.5)*vec2(2.44,6.06),q=vec2(1.22,3.03)-abs(p);float b=min(q.x,q.y),a=smoothstep(.13,.09,b)+.20+.10*sin(t*4.);gl_FragColor=vec4(c,clamp(a,0.,1.)*.95);}"})),be=ue.clone();be.material=ue.material.clone(),be.material.uniforms.t={value:0},ue.scale.set(2.44,1,6.06),be.scale.set(2.44,1,6.06),ue.renderOrder=be.renderOrder=3;let $=Te=>cp+n[Te]*Mo,de=Te=>{let Se=Te<0?Math.abs(Te-r)<2.3?a:He+.02:8.5,Ne=-1;for(let Xe=0;Xe<8;Xe++)Math.abs(Te-Dn(Xe))<2.36&&$(Xe)>Se&&(Se=$(Xe),Ne=Xe);return{h:Se,c:Ne}},se=()=>tl.poser([...n.flatMap((Te,Se)=>Array.from({length:Te},(Ne,Xe)=>{let Ke=s.find(Ut=>Ut[0]===Se&&Ut[1]===Xe);return[Dn(Se)+(Ke?Ke[2]:0),cp+Xe*Mo,Ke?Ke[3]:lp[(Se*3+Xe*5)%8]]}))]),he=()=>{v=lp[(c*3+e.niveau)%8],S&&ke.remove(S),S=nn("ct",v),ke.add(S),T=i.cibles[c],l="tient",u=0,f=a,p=0,b=m=0,h=O=r,d=0,C=0,_=0,w=0,V=c===0&&e.niveau===0?0:null,rt.clac(),pt(25),c&&vt("Conteneur "+(c+1)+" sur "+i.n,"bien")};e.voir=()=>({phase:l,cx:h,x:O,y:f,vy:p,th:b,om:m,cible:T,xc:Dn(T),hc:$(T),raf:_,k:c,heurts:w,fx:g,fy:x,vx:d}),e.essai=(Te,Se)=>{g=Te,x=Se,R=N=-1};let fe=()=>{le("mx").style.setProperty("--p",g),le("my").style.setProperty("--p",-x)};Object.assign(e,{debut(){Rt.o.visible=!1,X.position.set(r,He,fn),ke.add(P,J,ue,be,W,X),se(),he(),le("outils").innerHTML='<div id="pilote"><div class="man h" id="mx"><i></i><em>Chariot</em></div><div class="man v" id="my"><i></i><em>C\xE2ble</em></div></div><div id="vise" hidden><b></b></div><div id="raf" hidden><svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/></svg><span>Rafale</span></div><div id="consigne" hidden></div>',Zr.set(-6,24,24),Qr.set(r,He+4,fn)},bas(Te,Se,Ne){l==="tient"&&(Te<innerWidth*.56?R===null&&(R=Ne,G[0]=Te,g=0):N===null&&(N=Ne,G[1]=Se,x=0),fe())},bouge(Te,Se,Ne){Ne===R?g=ct((Te-G[0])/62,-1,1):Ne===N&&(x=ct((G[1]-Se)/62,-1,1)),fe()},haut(Te){Te===R?(R=null,g=0):Te===N&&(N=null,x=0),fe()},pas(Te){u+=Te,C=Math.max(0,C-Te);let Se=innerWidth>innerHeight,Ne=ct((o-f)*.27,2.6,8);if(l==="tient"){let it=(Math.abs(g)<.08?0:g*(.35+.65*Math.abs(g)))*7.2,ve=ct(it-d,-6.2*Te,6.2*Te);d+=ve,h=ct(h+d*Te,-26,31.5),(h<=-26||h>=31.5)&&(d=0),t&&(y-=Te,y<=0&&(y=_>0?mi(3.5,6):mi(1.6,2.6),_=_>0?0:t*(Math.random()<.5?-1:1),_&&(ki(1.6,.16,520,.8),pt(12))));let Gt=_*1.05*Math.sin(Math.min(1,Math.max(0,y))*1.57);m+=(-9.8/Ne*Math.sin(b)-ve/Te/Ne*Math.cos(b)+Gt/Ne)*Te,m*=Math.exp(-Te*(.28+(Math.abs(g)<.08?.62:0))*(1+io(yn.jeu,"manette"))),b=ct(b+m*Te,-.6,.6);let F=h+Math.sin(b)*Ne,ae=(Math.abs(x)<.08?0:x*(.3+.7*Math.abs(x)))*6.4;p+=ct(ae-p,-9*Te,9*Te);let A=Math.min(o-6,f+p*Te),M=F;for(let j=0;j<8;j++){let q=M-Dn(j);if(A<$(j)-.06&&Math.abs(q)<2.44){if(f>=$(j)-.06)continue;let K=Math.sign(q)||1;Math.abs(m*Ne+d)>.7&&C<=0&&(w++,e.compte.chocs=(e.compte.chocs||0)+1,C=.9,vt("\xC7a touche !","mal"),rt.choc(),pt(110)),M=Dn(j)+K*2.45,b=ct(Math.asin(ct((M-h)/Ne,-.6,.6)),-.6,.6),m*=-.25,d*K<0&&(d*=.2)}}M>0&&M<4.2&&A<9.6&&f<9.6&&(M=O,h=O-Math.sin(b)*Ne,d=0);let U=de(M);if(A<=U.h){A=U.h;let j=-p;if(p<0){let q=Math.abs(M-Dn(T));U.h>a+1&&Math.abs(U.h-$(T))<.02&&q<i.tol+.12?q<=i.tol&&j<3.4?Ce(M,q,j):C<=0&&(C=.8,vt(j>=3.4?"Trop vite !":"Pas encore dans l\u2019axe","mal"),rt.rate(),pt(60),j>=3.4&&(e.compte.chocs=(e.compte.chocs||0)+1,A+=.35)):M>4&&C<=0&&(C=1.1,vt("Pas ici","mal"),rt.rate()),j>2.6&&M<0&&C<=0&&(C=.8,rt.choc())}l==="tient"&&(p=Math.max(0,p)*.2)}O=M,l==="tient"&&(f=A),$c((Math.abs(d)+Math.abs(p))*.35)}else if(l==="pose"){if(u>.35){let it=Si(.35,2.1,u);f=Y+Math.sin(Math.min(1,it*1.15)*1.57)*(o-10-Y)}if(u>1.5){let it=Si(1.5,3.1,u);h=O=Dn(T)+(r-Dn(T))*it,f=(o-10)*(1-it)+a*it,c<i.n&&!e.camion&&(e.camion=1)}if(u>3.15){if(e.camion=0,c>=i.n){e.compte.tout=1,ea();return}he()}}let Xe=l==="tient",Ke=(Xe||u>1.5,f+2.62);S&&(S.visible=Xe,S.position.set(O,f,fn),S.rotation.z=Xe?-b*.35:0,S.rotation.y=Math.sin(u*.7)*.012),J.position.set(O,Ke,fn),J.rotation.z=Xe?-b*.35:0,W.position.set(h,He+33.6,fn);let Ut=He+33.1,Vt=Ke+1.65;for(let it of P.children){let[ve,Gt]=it.userData,F=new L(h+ve,Ut,fn+Gt),ae=new L(O+ve,Vt,fn+Gt),A=F.clone().sub(ae);it.scale.y=A.length(),it.position.copy(F).add(ae).multiplyScalar(.5),it.quaternion.setFromUnitVectors(new L(0,1,0),A.normalize())}let qt=O-Dn(T),yt=Math.abs(qt)<i.tol,pn=de(O);ue.visible=Xe,ue.position.set(Dn(T),$(T)+.05,fn),ue.material.uniforms.c.value.set(yt?"#7ed465":"#ffb02e"),be.visible=Xe&&f-pn.h>.4,be.position.set(O,pn.h+.07,fn),be.material.uniforms.c.value.set(yt?"#7ed465":"#fff6e6");let Lt=le("vise");if(Lt.hidden=!(Xe&&Math.abs(qt)<3.2&&O>3),!Lt.hidden){let[it,ve]=vo(O,f-.25,fn+3);Lt.style.transform=`translate(${ct(it,60,innerWidth-60)}px,${ct(ve+26,120,innerHeight*.7)}px) translate(-50%,0)`,Lt.className=yt?"ok":"",Lt.firstElementChild.textContent=yt?"Dans l\u2019axe":(qt>0?"\u2039 ":"")+Math.round(Math.abs(qt)*100)+" cm"+(qt<0?" \u203A":"")}le("raf").hidden=!(_&&Xe),_&&le("raf").classList.toggle("g",_<0);let mn=["L\xE8ve le c\xE2ble avec le pouce droit","Glisse le pouce gauche vers la droite","L\xE2che tout : la charge se calme","Descends doucement sur la place"],ln=le("consigne");V!==null&&(V===0&&f>19?V=1:V===1&&O>Dn(T)-4?V=2:V===2&&Math.abs(b)<.05&&Math.abs(m)<.08&&Math.abs(qt)<1.2&&(V=3)),ln.hidden=V===null||!Xe,!ln.hidden&&ln.textContent!==mn[V]&&(ln.textContent=mn[V]);let Ot=Si(12,2,Math.abs(O-Dn(T))),k=O>1?Math.max(de(O).h,$(T)*Ot):He+1,Mn=f*.62+k*.38+1.2,Tt=(Se?1.02:1)*ps(23,17.5,Ot*Si(11,3,f-$(T)));wt.set(O+(Dn(T)-O)*.22*Ot+(O<2?1.2:0),Mn,fn),tn.set(wt.x-3.4,Mn+Tt*.6,fn+Tt*.98),mo(tn.clone(),wt,Te,l==="pose"&&u>1.4?2.6:4),_s(O,fn),In.target.position.y=Math.max(2,k-2),In.position.copy(In.target.position).addScaledVector(nl,95)},etat:()=>c+" / "+i.n,ranger(){Rt.o.visible=!0,ke.remove(P,J,ue,be,W,X),S&&ke.remove(S),tl.calme()},bilan(){let Te=e.compte,Se=i.gain,Ne=[[c+" conteneur"+(c>1?"s":"")+" \xE0 bord",Math.round(c*20*Se)],[(Te.parfaits||0)+" pos\xE9"+((Te.parfaits||0)>1?"s":"")+" au millim\xE8tre",Math.round((Te.parfaits||0)*8*Se)],["Charge pos\xE9e en douceur",Math.round((Te.doux||0)*3*Se)]];return Te.tout&&Ne.push(["Trav\xE9e pleine, "+Math.floor(e.reste)+" s d\u2019avance",Math.round((14+Math.floor(e.reste*.25))*Se)]),Te.chocs&&Ne.push([Te.chocs+" choc"+(Te.chocs>1?"s":""),-Math.min(Te.chocs*6,Math.round(c*10*Se))]),{vrai:c>0,lignes:Ne,etoiles:Te.tout&&(Te.chocs||0)<=1?3:c>=i.n-1?2:c>=2?1:0,mot:Te.tout?Te.chocs?"Le capitaine a entendu. Il n\u2019a rien dit.":"En bas, personne n\u2019a lev\xE9 la t\xEAte. C\u2019est un compliment.":"Le navire part avec un trou dans la pile."}}});function Ce(Te,Se,Ne){c++,l="pose",u=0,Y=$(T);let Xe=Se<.13;s.push([T,n[T],Te-Dn(T),v]),n[T]++,se(),S.visible=!1,$c(null),R=N=null,g=x=0,fe(),Ne<1.5&&(e.compte.doux=(e.compte.doux||0)+1),Xe?(e.compte.parfaits=(e.compte.parfaits||0)+1,e.suite++,vt(e.suite>1?"Au millim\xE8tre \xD7"+e.suite:"Au millim\xE8tre","top"),rt.parfait(),pt([20,30,40])):(e.suite=0,vt("Pos\xE9 !","bien"),rt.clac(),pt(40))}return e};var qS={scooter:{L:1.9,W:.78,E:1.25,vm:14.5,a:4.6,f:8,adh:9,bra:.62,roul:0,rp:1,gr:1.9,prop:0},citadine:{L:4,W:1.78,E:2.52,vm:19,a:4.4,f:9,adh:8.6,bra:.62,roul:1.15,rp:4,gr:1.05,prop:0},fourgon:{L:5.4,W:2.04,E:3.45,vm:17,a:3.3,f:7.5,adh:7.4,bra:.66,roul:1.7,rp:5,gr:.72,prop:0},suv:{L:4.6,W:1.9,E:2.72,vm:22.5,a:5.6,f:9.5,adh:9,bra:.62,roul:1.35,rp:5,gr:.86,prop:.12},sportive:{L:4.45,W:1.96,E:2.62,vm:31,a:9.6,f:12.5,adh:11.4,bra:.6,roul:.55,rp:6,gr:1.22,prop:.34}},we={o:null,au:!1,x:-17.2,z:61.5,c:Math.PI,v:0,u:0,vl:0,r:0,pres:!1,obs:[],roues:[],w:1,l:2,vol:0,volV:0,gaz:0,frein:0,main:!1,rap:1,rpm:.1,tang:0,vt:0,pen:0,vp:0,glisse:0,coup:0},tb=()=>{let i=Math.sin(we.c),e=Math.cos(we.c),t=we.w;we.obs=[];for(let n=-we.l+t;n<=we.l-t+.01;n+=Math.max(.4,t*.8))we.obs.push([we.x+i*n,we.z+e*n,t*1.05])},P0=(i,e)=>{let t=Pn[e].clone();t.onBeforeCompile=Pn[e].onBeforeCompile,t.customProgramCacheKey=Pn[e].customProgramCacheKey;let n=0;return i.children.forEach(s=>{s.material===Pn[e]&&(s.material=t,n++)}),n?t:null};function nb(){let i=m0(yn.jeu);if(!i)return;let e=new at,t=qS[i.id];if(we.d=i,we.F=t,i.id==="scooter")we.caisse=nn("scooter",null,"#b5452f"),e.add(we.caisse);else{let n=i.t,s=pi[n];we.caisse=nn("nue"+n,null,i.col),e.add(we.caisse);for(let r of[-1,1])for(let a of[-1,1]){let o=new at,c=nn("roue"+s.k),l=new at;c.scale.setScalar(s.r/[.325,.345,.345][s.k]),l.add(c),r<0&&(l.rotation.y=Math.PI),o.add(l),o.position.set(r*([1.78,1.9,1.86,1.96,2.04,2.1][n]/2-.115),s.r,a*s.E/2+s.D),e.add(o),we.roues.push({p:o,q:c,av:a>0,s:r,r:s.r})}}if(we.w=t.W/2,we.l=t.L/2,we.feu=P0(we.caisse,"feu"),we.feu&&(we.feu.emissive=new Ie("#ff1a10"),we.feu.emissiveIntensity=.05),At.nuit>.2){let n=we.phare=new Fr("#ffe6bd",0,42,.6,.8,1.1);n.position.set(0,.95,we.l-.3),n.target.position.set(0,-.1,we.l+7),e.add(n,n.target),we.ph=P0(we.caisse,"phare"),we.ph&&(we.ph.emissive=new Ie("#fff0d0"),we.ph.emissiveIntensity=0)}e.position.set(we.x,He,we.z),e.rotation.y=we.c,ke.add(e),we.o=e,tb(),XS(),KS(),$S(),QS()}var Qt={n:420,i:0,der:[null,null]};function XS(){let i=Qt.n,e=new St;Qt.p=new Float32Array(i*12),Qt.a=new Float32Array(i*4);let t=[];for(let s=0;s<i;s++)t.push(s*4,s*4+1,s*4+2,s*4+1,s*4+3,s*4+2);e.setAttribute("position",new Pt(Qt.p,3)),e.setAttribute("k",new Pt(Qt.a,1)),e.setIndex(t);let n=Qt.m=new Ve(e,new Zt({transparent:!0,depthWrite:!1,side:Ft,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:"attribute float k;varying float a;void main(){a=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.011,.012,a);}"}));n.frustumCulled=!1,n.renderOrder=2,n.visible=!1,ke.add(n)}function jS(i,e,t,n){let s=Qt.der[i];if(n<.05){Qt.der[i]=null;return}if(!s){Qt.der[i]=[e,t,n];return}let r=e-s[0],a=t-s[1],o=Math.hypot(r,a);if(o<.22)return;if(o>2){Qt.der[i]=[e,t,n];return}let c=a/o*.095,l=-r/o*.095,u=Qt.i++%Qt.n,h=Qt.p,d=He+.022;h.set([s[0]+c,d,s[1]+l,s[0]-c,d,s[1]-l,e+c,d,t+l,e-c,d,t-l],u*12),Qt.a[u*4]=Qt.a[u*4+1]=s[2]*.62,Qt.a[u*4+2]=Qt.a[u*4+3]=n*.62;for(let f=1;f<26;f++){let p=(u+f)%Qt.n*4;for(let b=0;b<4;b++)Qt.a[p+b]*=.9}Qt.m.geometry.attributes.position.needsUpdate=Qt.m.geometry.attributes.k.needsUpdate=!0,Qt.m.visible=!0,Qt.der[i]=[e,t,n]}var en={n:54,i:0,l:[]};function KS(){let i=en.n,e=new St;en.p=new Float32Array(i*3).fill(-99),en.k=new Float32Array(i*2),e.setAttribute("position",new Pt(en.p,3)),e.setAttribute("k",new Pt(en.k,2)),en.m=new Pr(e,new Zt({transparent:!0,depthWrite:!1,uniforms:{h:{value:600},c:{value:new Ie(.62,.6,.57).multiplyScalar(.35+.65*(1-At.nuit))}},vertexShader:"attribute vec2 k;uniform float h;varying float a;void main(){a=k.x;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(260.,k.y*h/-m.z);}",fragmentShader:"varying float a;uniform vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,a*pow(max(0.,1.-d),1.6));}"})),en.m.frustumCulled=!1,en.m.renderOrder=4,en.m.visible=!1,ke.add(en.m);for(let t=0;t<i;t++)en.l.push({t:9,d:1})}var YS=(i,e,t,n,s=1)=>{let r=en.i++%en.n;Object.assign(en.l[r],{t:0,d:.7+Math.random()*.6,x:i,y:He+.12,z:e,vx:t*.25+(Math.random()-.5)*.9,vz:n*.25+(Math.random()-.5)*.9,f:s})};function JS(i){if(!en.m)return;let e=!1;en.l.forEach((t,n)=>{if(t.t<t.d){e=!0,t.t+=i,t.x+=t.vx*i,t.z+=t.vz*i,t.y+=i*(.55+t.t);let s=Math.min(1,t.t/t.d);en.p.set([t.x,t.y,t.z],n*3),en.k[n*2]=.42*t.f*Math.min(1,s*7)*(1-s),en.k[n*2+1]=.5+s*1.9}else en.k[n*2]=0}),en.m.visible=e,e&&(en.m.geometry.attributes.position.needsUpdate=en.m.geometry.attributes.k.needsUpdate=!0,en.m.material.uniforms.h.value=innerHeight*gs*.9)}var gp=[];function $S(){let i="#ff5a1c",e="#f4f0e6",t=o=>new kt({color:o,roughness:.55}),n=t(i),s=t(e),r=t("#1c1c1e"),a=(o,c,l,u,h)=>{let d=new Ve(new ci(u,l,c-o,18),h);return d.position.y=(o+c)/2,d};for(let[o,c]of[...[24,30,36,42,48,54].map(l=>[-46,l]),[-37,24],[-34.6,28.5],[-55,34],[-55,46]]){let l=new at,u=new Ve(new zn(.42,.05,.42),r);u.position.y=.025,l.add(u,a(.05,.27,.155,.112,n),a(.27,.42,.112,.083,s),a(.42,.54,.083,.06,n),a(.54,.63,.06,.043,s),a(.63,.74,.043,.024,n)),l.traverse(h=>{h.isMesh&&(h.castShadow=h.receiveShadow=!0)}),l.position.set(o,He,c),ke.add(l),gp.push({e:l,x:o,z:c,x0:o,z0:c,y:0,vx:0,vy:0,vz:0,ax:0,az:0,wx:0,wz:0,t:0,debout:!0})}}function ZS(i){let e=we,t=Math.sin(e.c),n=Math.cos(e.c);for(let s of gp){if(e.au){let a=s.x-te.p.x,o=s.z-te.p.z,c=a*t+o*n,l=a*n-o*t;if(Math.abs(c)<e.l+.16&&Math.abs(l)<e.w+.16&&s.y<.7){let u=t*e.u+n*e.vl,h=n*e.u-t*e.vl,d=Math.hypot(u,h);s.debout&&d>.4&&(rt.plot(d),pt(12),bs.i>=0&&(bs.plots++,vt("Plot ! + 1 s","mal"))),s.debout=!1,s.t=0;let f=Math.sign(l)||1;s.vx=u*1.12+n*f*(.8+d*.18),s.vz=h*1.12-t*f*(.8+d*.18),s.vy=Math.max(s.vy,1.2+d*.2),s.wx=s.vz*2.1,s.wz=-s.vx*2.1;let p=(e.l+.2)*(Math.sign(c)||1);if(Math.abs(l)<e.w*.8)s.x=te.p.x+t*p+n*l,s.z=te.p.z+n*p-t*l;else{let b=(e.w+.2)*f;s.x=te.p.x+t*c+n*b,s.z=te.p.z+n*c-t*b}}}if(s.debout)continue;if(s.t+=i,s.vy-=11*i,s.y+=s.vy*i,s.x+=s.vx*i,s.z+=s.vz*i,s.ax+=s.wx*i,s.az+=s.wz*i,s.y<0){s.y=0,s.vy=s.vy<-1.4?-s.vy*.38:0;let a=Math.exp(-i*5);s.vx*=a,s.vz*=a,s.wx=s.vz*3,s.wz=-s.vx*3,!s.vy&&Math.hypot(s.vx,s.vz)<.3&&(s.vx=s.vz=s.wx=s.wz=0)}fo(s.x,s.z)||(s.vx*=-.4,s.vz*=-.4,s.x+=s.vx*i*2,s.z+=s.vz*i*2);let r=Math.min(1,Math.hypot(s.ax,s.az)/1.2);s.e.position.set(s.x,He+s.y+.14*r,s.z),s.e.rotation.set(s.ax,0,s.az),s.t>14&&Math.hypot(s.x0-te.p.x,s.z0-te.p.z)>13&&(Object.assign(s,{debout:!0,x:s.x0,z:s.z0,y:0,vx:0,vy:0,vz:0,ax:0,az:0,wx:0,wz:0}),s.e.position.set(s.x,He,s.z),s.e.rotation.set(0,0,0))}}rt.plot=i=>{ki(.09,.25+Math.min(.3,i*.03),620,1.4),It(170,.09,.16,"triangle",90)};var bs={i:-1,t:0,plots:0,P:[[-9.5,55.5,xt],[-6.2,36,xt],[-10.6,2,xt],[-11,-48,xt],[-17,-91,-xt/2],[-27.1,-56,0],[-27.1,4,0],[-39,30,-.5],[-50,62.5,.6],[-24,63.2,xt/2]],m:[]};function QS(){let i=new kn(5.6,2.6).translate(0,1.3,0),e=s=>new Ve(i,new Zt({transparent:!0,depthWrite:!1,side:Ft,uniforms:{t:$n,k:{value:s}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t,k;void main(){float b=max(1.-smoothstep(.012,.022,min(u.x,1.-u.x)),1.-smoothstep(.02,.035,1.-u.y));float c=fract(u.y*2.4-abs(u.x-.5)*2.2-t*1.1);float v=smoothstep(.0,.12,c)*(1.-smoothstep(.34,.46,c))*(1.-u.y)*.5;gl_FragColor=vec4(vec3(2.4,1.35,.28),k*max(b*.95,v+.05));}"}));for(let s of[1,.32]){let r=e(s);r.visible=!1,r.renderOrder=5,ke.add(r),bs.m.push(r)}let t=new Ba;[[0,.62],[.42,.02],[.16,.02],[.16,-.42],[-.16,-.42],[-.16,.02],[-.42,.02]].forEach(([s,r],a)=>a?t.lineTo(s,r):t.moveTo(s,r));let n=new Ve(new fc(t).rotateX(xt/2),new oi({color:new Ie(2.2,1.25,.3),side:Ft,transparent:!0,opacity:.9,depthTest:!1}));n.visible=!1,n.renderOrder=6,ke.add(n),bs.fl=n}var oo=i=>{let e=Math.floor(i/60);return(e?e+" min ":"")+(i%60).toFixed(1).replace(".",",")+" s"};function ew(i){let e=bs,t=we;if(!t.au){e.i=-1;for(let f of e.m)f.visible=!1;e.fl.visible=!1;return}let n=e.P.length,s=e.i<0?0:e.i%n;e.m.forEach((f,p)=>{let b=e.P[(s+p)%n];f.visible=e.i>=0||p===0,f.position.set(b[0],He,b[1]),f.rotation.y=b[2]}),e.i>=0&&(e.t+=i);let r=e.P[s],a=te.p.x-r[0],o=te.p.z-r[1],c=a*Math.sin(r[2])+o*Math.cos(r[2]),l=a*Math.cos(r[2])-o*Math.sin(r[2]),u=e.av;if(e.av=[s,c],u&&u[0]===s&&u[1]<=0&&c>0&&Math.abs(l)<3.2)if(e.i<0)e.i=1,e.t=0,e.plots=0,vt("C\u2019est parti !","bien"),It(880,.25,.14);else if(e.i===n){let f=e.t+e.plots,p=t.d.id,b=(yn.jeu.tours||{})[p],m=!b||f<b;e.i=-1,m&&yn.changer&&yn.changer(g=>{(g.tours||{})[p]||(g.sous=(g.sous||0)+80),g.tours={...g.tours||{},[p]:Math.round(f*10)/10}}),vt(oo(f),m?"top":"bien"),le("chrono").firstElementChild.textContent=oo(f),le("chrono").lastElementChild.textContent=b?m?"Record battu de "+oo(b-f):"Ton record : "+oo(b):"Premier tour : + 80 \u20AC",e.fin=5,rt.paie(),pt([30,40,60]),po()}else e.i++,It(660+e.i*36,.12,.12),pt(10);let h=le("chrono");if(e.fin>0)e.fin-=i,h.hidden=!1;else if(e.i>=0)h.hidden=!1,h.firstElementChild.textContent=oo(e.t+e.plots),h.lastElementChild.textContent="Porte "+e.i+" sur "+n,e.t>150&&(e.i=-1,vt("Tour abandonn\xE9","mal"));else{let f=Math.hypot(a,o);h.hidden=f>26,h.firstElementChild.textContent="Tour du port";let p=(yn.jeu.tours||{})[t.d.id];h.lastElementChild.textContent=p?"Ton record : "+oo(p):"Passe sous la porte"}let d=e.fl;if(d.visible=e.i>=0,d.visible){let f=e.P[e.i%n];d.position.set(te.p.x,He+(t.d.id==="scooter"?2.55:t.d.id==="fourgon"?3.1:2.35)+Math.sin($n.value*4)*.05,te.p.z),d.rotation.y=Math.atan2(f[0]-te.p.x,f[1]-te.p.z)}}var $i=null;function ib(i,e,t=0,n=0,s=1){if(!gt||Dh)return;let r=gt.currentTime;if(!$i){ho||ki(.01,9e-4);let o=gt.createGain(),c=gt.createBiquadFilter(),l=[["sawtooth",1],["square",.5],["sawtooth",1.503]].map(([h,d])=>{let f=gt.createOscillator(),p=gt.createGain();return f.type=h,p.gain.value=h==="square"?.7:d>1?.22:.5,f.connect(p).connect(c),f.start(),{o:f,k:d}});c.type="lowpass",c.Q.value=1.1,o.gain.value=0,c.connect(o).connect(gt.destination);let u=(h,d,f)=>{let p=gt.createBufferSource(),b=gt.createBiquadFilter(),m=gt.createGain();return p.buffer=ho,p.loop=!0,b.type=f,b.frequency.value=h,b.Q.value=d,m.gain.value=0,p.connect(b).connect(m).connect(gt.destination),p.start(),{s:p,e:b,h:m}};$i={g:o,b:c,o:l,cri:u(1250,7,"bandpass"),vent:u(480,.6,"bandpass")}}let a=(26+i*118)*s;for(let o of $i.o)o.o.frequency.setTargetAtTime(a*o.k,r,.045);$i.b.frequency.setTargetAtTime(170+i*620+e*900,r,.06),$i.g.gain.setTargetAtTime(.03+i*.026+e*.03,r,.06),$i.cri.h.gain.setTargetAtTime(t*.16,r,.05),$i.cri.e.frequency.setTargetAtTime(980+t*520,r,.08),$i.vent.h.gain.setTargetAtTime(Math.min(.09,n*n*13e-5),r,.12)}function sb(){if(!$i)return;let i=$i,e=gt.currentTime;$i=null;for(let t of[i.g,i.cri.h,i.vent.h])t.gain.setTargetAtTime(0,e,.09);setTimeout(()=>{try{i.o.forEach(t=>t.o.stop()),i.cri.s.stop(),i.vent.s.stop()}catch{}},700)}var rb=(i,e,t,n,s,r)=>{if(t===1)return i.rpm+=(.12+.8*Math.pow(Math.abs(e)/n,.55)*(r>.05?1:.8)+(r>.05&&Math.abs(e)<2?.2:0)-i.rpm)*Math.min(1,s*7),1;let a=l=>n*Math.pow(l/t,1.18);i.rap=i.rap||1,i.cp=Math.max(0,(i.cp||0)-s);let o=Math.abs(e);e<0?i.rap=1:i.cp||(i.rap<t&&o>a(i.rap)*.93?(i.rap++,i.cp=.24):i.rap>1&&o<a(i.rap-1)*.66&&(i.rap--,i.cp=.16));let c=ct(o/a(i.rap),0,1.05);return i.rpm+=(.12+.86*c+(r>.05&&o<1.5?.22*r:0)-i.rpm)*Math.min(1,s*(i.cp?16:10)),i.cp>.08&&r>0?.25:1},Kr=null;function tw(){if(!Kr){let t={};Rt.corps.traverse(c=>{c.isBone&&(t[c.name.replace(/[_ ]/g,"")]=c)});let n=new Nt,s=new Nt,r=new Nt,a=new L,o=new L;Kr=(c,l,u)=>{let h=t[c],d=t[l];!h||!d||(h.updateWorldMatrix(!0,!1),d.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(h.matrixWorld),o.setFromMatrixPosition(d.matrixWorld).sub(a).normalize(),n.setFromUnitVectors(o,u),h.getWorldQuaternion(s),s.premultiply(n),h.parent.getWorldQuaternion(r).invert(),h.quaternion.copy(s.premultiply(r)))}}let i=we.c,e=(t,n,s)=>new L(Math.cos(i)*t+Math.sin(i)*s,n,-Math.sin(i)*t+Math.cos(i)*s).normalize();Rt.o.updateMatrixWorld(!0);for(let t of[1,-1]){let n=t>0?"L":"R";Kr("Bip01"+n+"Thigh","Bip01"+n+"Calf",e(t*.2,-.3,.95)),Kr("Bip01"+n+"Calf","Bip01"+n+"Foot",e(-t*.05,-.97,-.1)),Kr("Bip01"+n+"Foot","Bip01"+n+"Toe0",e(t*.1,-.12,1)),Kr("Bip01"+n+"UpperArm","Bip01"+n+"Forearm",e(t*.3,-.72,.62)),Kr("Bip01"+n+"Forearm","Bip01"+n+"Hand",e(t*.02,-.06,1))}}var ri={dv:null,pris:null,vx0:0},ab=i=>Math.sign(i)*Math.pow(Math.min(1,Math.abs(i)),1.35),Ih=i=>Math.sign(i)*Math.pow(Math.abs(i),1/1.35);function nw(i,e,t){if(ri.dv!==null||i>innerWidth*.6)return!1;ri.dv=t;let n=le("volant").getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=Math.hypot(i-s,e-r);return ri.pris={cx:s,cy:r,x:i,y:e,t:performance.now(),moyeu:a<n.width*.17,tour:a>=n.width*.17&&a<n.width*.6},ri.vx0=i-Ih(we.vol)*82,le("volant").classList.add("on"),!0}function iw(i,e,t){if(t!==ri.dv)return!1;let n=ri.pris;n.tour?we.vol=ct(we.vol+cn(Math.atan2(n.y-n.cy,n.x-n.cx),Math.atan2(e-n.cy,i-n.cx))/1.5,-1,1):(!n.moyeu||Math.hypot(i-n.x,e-n.y)>12)&&(n.moyeu&&(n.moyeu=!1,ri.vx0=i-Ih(we.vol)*82),we.vol=ab(ct((i-ri.vx0)/82,-1,1))),(n.tour||!n.moyeu)&&(n.x=i,n.y=e);let s=Math.round(we.vol*5);return s!==n.c&&(n.c!==void 0&&pt(s===0?12:3),n.c=s),!0}function sw(i){return i!==ri.dv?!1:(ri.dv=null,le("volant").classList.remove("on"),ri.pris.moyeu&&performance.now()-ri.pris.t<350&&rw(),!0)}function rw(){let i={scooter:[720,0],citadine:[415,523],fourgon:[311,392],suv:[370,466],sportive:[440,554]}[we.d.id];It(i[0],.34,.15,"sawtooth"),i[1]&&It(i[1],.34,.12,"sawtooth"),pt(24)}function aw(){for(let[e,t]of[["av","gaz"],["ar","frein"]]){let n=le(e),s=a=>{let o=n.getBoundingClientRect(),c=ct(1.5-(a.clientY-o.top)/(o.height*.8),.35,1);we[t]=c,n.style.setProperty("--f",c)},r=null;n.onpointerdown=a=>{a.preventDefault(),hr(),r=a.pointerId;try{n.setPointerCapture(r)}catch{}n.classList.add("on"),s(a),pt(7)},n.onpointermove=a=>{a.pointerId===r&&s(a)},n.onpointerup=n.onpointercancel=n.onlostpointercapture=a=>{a.pointerId===r&&(r=null,we[t]=0,n.classList.remove("on"),n.style.setProperty("--f",0))}}let i=le("fam");i&&(i.onpointerdown=e=>{e.preventDefault(),we.main=!0,i.classList.add("on"),pt(14),ki(.05,.2,2400,3);try{i.setPointerCapture(e.pointerId)}catch{}},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>{we.main=!1,i.classList.remove("on")})}var lr={};for(let i of["keydown","keyup"])addEventListener(i,e=>{if(!we.au)return;let t={ArrowUp:"h",ArrowDown:"b",ArrowLeft:"g",ArrowRight:"d"," ":"m",z:"h",s:"b",q:"g",d:"d"}[e.key];t&&(e.preventDefault(),lr[t]=i==="keydown",we.gaz=lr.h?1:0,we.frein=lr.b?1:0,we.main=!!lr.m)});function ob(){let i=we;Rh(),Object.assign(i,{au:!0,v:0,u:0,vl:0,r:0,vol:0,volV:0,gaz:0,frein:0,main:!1,pres:!1,rap:1,rpm:.12,cp:0,tang:0,vt:0,pen:0,vp:0,glisse:0,rec:0}),te.p.x=i.x,te.p.z=i.z,st.dr=3,te.cap=te.vise=i.c,te.v=te.va=0,st.libre=0,st.cap+=0;let e=i.d.id==="scooter";Rt.o.visible=e,document.body.classList.add("volant"),le("outils").innerHTML=Q0+(e?"":'<button id="fam" aria-label="Frein \xE0 main"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5"/><path d="M12 8.6v4.2M12 15.4v.1M4.6 6a9.6 9.6 0 000 12M19.4 6a9.6 9.6 0 010 12"/></svg></button>')+'<div id="chrono" hidden><b></b><span></span></div>',aw(),Qt.der=[null,null],ri.dv=null,i.phare&&(i.phare.intensity=150*At.nuit,i.ph&&(i.ph.emissiveIntensity=3)),rt.clac(),hr(),setTimeout(()=>{we.au&&(ki(.3,.16,900,1),It(62,.32,.2,"sawtooth",96))},120),pt(20)}function Fh(i){let e=we;e.au=!1,e.c=te.cap,e.x=te.p.x,e.z=te.p.z,e.v=e.u=e.vl=e.r=0,sb(),Rt.o.visible=!0,document.body.classList.remove("volant"),le("outils").innerHTML="",ri.dv=null;for(let t of bs.m)t.visible=!1;if(bs.fl.visible=!1,bs.i=-1,bs.av=null,e.phare&&(e.phare.intensity=0,e.ph&&(e.ph.emissiveIntensity=0)),e.feu&&(e.feu.emissiveIntensity=.05),Ze.fov=innerWidth<innerHeight?60:46,Ze.updateProjectionMatrix(),tb(),!i){for(let t of[1,-1,2,-2]){let n=e.w+.55+(Math.abs(t)>1?.8:0),s=te.p.x+Math.cos(te.cap)*n*Math.sign(t),r=te.p.z-Math.sin(te.cap)*n*Math.sign(t);if(fo(s,r)){te.p.x=s,te.p.z=r;break}}te.v=te.va=0,rt.clac()}}var ow=[[38.5,57.5,50,59]];function cw(i){let e=Math.sin(i.c),t=Math.cos(i.c),n=0,s=(r,a,o,c,l,u)=>{te.p.x+=r*o,te.p.z+=a*o;let h=e*i.u+t*i.vl+l*i.r,d=t*i.u-e*i.vl-c*i.r,f=h*r+d*a;if(f>=0)return;let p=l*r-c*a,b=i.F.E*i.F.E*.42,m=-(1+u)*f/(1+p*p/b),g=e*i.u+t*i.vl+r*m,x=t*i.u-e*i.vl+a*m,_=-a,y=r,T=g*_+x*y;g-=_*T*.06,x-=y*T*.06,i.r+=p*m/b*.55,i.u=g*e+x*t,i.vl=g*t-x*e,n=Math.max(n,-f)};for(let[r,a]of[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[.5,1],[.5,-1],[-.5,1],[-.5,-1]]){let o=e*i.l*r+t*i.w*a,c=t*i.l*r-e*i.w*a,l=()=>te.p.x+o,u=()=>te.p.z+c;for(let h of[Zc,ow])for(let[d,f,p,b]of h){let m=l(),g=u();if(m<=d||m>=f||g<=p||g>=b)continue;let x=[m-d,f-m,g-p,b-g],_=x.indexOf(Math.min(...x));s(_===0?-1:_===1?1:0,_===2?-1:_===3?1:0,x[_]+.002,o,c,.22)}{let h=l(),d=u();if(h<-60.6&&s(1,0,-60.6-h,o,c,.2),h>69.6&&s(-1,0,h-69.6,o,c,.2),d>78.6&&s(0,-1,d-78.6,o,c,.2),d<-99.6&&s(0,1,-99.6-d,o,c,.2),h>-1.1&&d<57.4){let f=h+1.1,p=57.4-d;f<p?s(-1,0,f,o,c,.12):s(0,1,p,o,c,.12)}}}for(let r of ur){let a=te.p.x-r[0],o=te.p.z-r[1];if(a*a+o*o>25)continue;let c=ct(-(a*e+o*t),-i.l,i.l),l=ct(-(a*t-o*e),-i.w,i.w),u=te.p.x+e*c+t*l,h=te.p.z+t*c-e*l,d=u-r[0],f=h-r[1],p=Math.hypot(d,f);p>=r[2]||p<1e-4||(s(d/p,f/p,r[2]-p,u-te.p.x,h-te.p.z,.18),r[2]<.34&&n>1&&(i.gens=1))}return n}function lw(i){let e=we,t=e.F,n=e.d.id==="scooter",s=i>0,r=0;lr.g||lr.d?e.vol+=((lr.d?1:0)-(lr.g?1:0)-e.vol)*Math.min(1,i*6):ri.dv===null&&(e.vol*=Math.exp(-i*(3+Math.abs(e.u)*.5))),e.volV+=(e.vol-e.volV)*Math.min(1,i*(n?12:10));let a=s?e.gaz:0,o=s?e.frein:0,c=0,l=rb(e,e.u,t.rp,t.vm,i||.001,a);o&&e.u<.25?e.rec=(e.rec||0)+i:o||(e.rec=0);let u=o&&(e.rec>.12||e.u<-.3);a?c=e.u<-.2?t.f*.8:t.a*a*l*Math.max(0,1-Math.pow(Math.max(0,e.u)/(t.vm*(.35+.65*a)),2.2)):!u&&!o&&(c=-Math.sign(e.u)*Math.min(Math.abs(e.u)/Math.max(i,.001),.9+Math.abs(e.u)*.1)),o&&!u&&(c=-Math.min(t.f*o,Math.max(0,e.u)/Math.max(i,.001))),u&&(c=e.u>-(n?2.2:5)*o?-3.2*o:0),e.main&&!a&&(c-=Math.sign(e.u)*Math.min(4.2,Math.abs(e.u)/Math.max(i,.001)));let h=2,d=i/h,f=0;if(s)for(let se=0;se<h;se++){let he=e.u,fe=Math.abs(he),Ce=t.E/2,Te=Math.min(t.bra,Math.atan(t.adh*1.25*t.E/(he*he+.01))+(e.main?.16:0)),Se=-e.volV*Te,Ne=Si(2.2,5.5,fe),Xe=Math.atan2(e.vl+Ce*e.r,Math.max(1,fe)),Ke=Math.atan2(e.vl-Ce*e.r,Math.max(1,fe)),Ut=he<0?-1:1,Vt=t.adh*(1+(c<0?.12:-.05)),qt=t.adh*(e.main?.2:1-t.prop*a*Si(2,7,fe)*(1-Si(19,28,fe)*.7))*(c<-3?.9:1.04),yt=Vt/2*Math.tanh((Se*Ut-Xe)*9.5*(9/t.adh)),pn=qt/2*Math.tanh(-Ke*(e.main?6:11.5)*(9/t.adh)),Lt=Ce*Ce*1.15,mn=(Ce*yt*Math.cos(Se)-Ce*pn)/Lt-e.r*(e.main?.25:1.5),ln=yt*Math.cos(Se)+pn,Ot=he+(c+e.vl*e.r*Ne-Math.abs(yt*Math.sin(Se))*.5*Ut*Ne)*d;e.vl+=(ln-he*e.r)*d,e.r+=mn*d,e.u=Math.abs(Ot)<.02&&!a&&!u?0:Ot;let k=e.u/t.E*Math.tan(Se),Mn=k*Ce*0;e.r+=(k-e.r)*(1-Ne)*Math.min(1,d*26),e.vl+=(Mn-e.vl)*(1-Ne)*Math.min(1,d*26);let Tt=Math.atan2(e.vl,Math.max(2,fe));Math.abs(Tt)>.55&&(e.r-=Math.sign(-Tt)*-1*0),e.r=ct(e.r,-2.6,2.6),Math.abs(Tt)>.75&&(e.vl*=1-d*2.4),e.c+=e.r*d;let it=Math.sin(e.c),ve=Math.cos(e.c);te.p.x+=(it*e.u+ve*e.vl)*d,te.p.z+=(ve*e.u-it*e.vl)*d,f=Math.max(f,cw(e));let Gt=Ne*Math.max(Math.abs(Ke)-.07,(Math.abs(Xe-Se*Ut)-.13)*.8,e.main&&fe>2?.22:0,c<-t.f*.86&&fe>4?.12:0,a>.9&&t.a>8&&fe<5&&fe>.6?.2:0);r=Math.max(r,ct(Gt*4.5,0,1))}te.cap=te.vise=e.c,e.v=e.u,e.glisse+=(r-e.glisse)*Math.min(1,i*12),e.coup-=i,f>1.1&&e.coup<=0&&(e.coup=.35,rt.choc(),f>5&&ki(.35,.35,2600,.7),pt(Math.min(140,20+f*14)),e.sec=Math.min(1,f*.09),e.gens&&vt(Jr(["Oh ! Tu m\u2019as vu ?","Le permis, c\u2019est o\xF9 ?","Doucement, minot !"]),"mal")),e.gens=0,e.sec=Math.max(0,(e.sec||0)-i*2.6);let p=Math.sin(e.c),b=Math.cos(e.c),m=p*e.u+b*e.vl,g=b*e.u-p*e.vl;for(let se of[0,1]){let he=(se?1:-1)*(e.w-.13)*(n?0:1),fe=te.p.x-p*t.E/2+b*he,Ce=te.p.z-b*t.E/2-p*he;n&&se||(jS(se,fe,Ce,r>.22?r:0),r>.42&&Math.random()<i*26*r&&YS(fe,Ce,m,g,r))}r>.35&&Math.hypot(e.u,e.vl)>5?(e.dt=(e.dt||0)+i,e.dr=0):e.dt&&(e.dr=(e.dr||0)+i,e.dr>.45&&(e.dt>1.3&&vt("D\xE9rapage "+e.dt.toFixed(1).replace(".",",")+" s",e.dt>2.6?"top":"bien"),e.dt=0));let x=s?(e.u-(e.ua||0))/i:0;e.ua=e.u;let _=e.u*e.r,y=ct(-x*.0062,-.05,.06)*(n?.6:1)*(t.roul||1),T=n?ct(-e.r*e.u*.075,-.62,.62):ct(_*.0068*t.roul,-.085,.085);e.vt+=((y-e.tang)*95-e.vt*9.5)*i,e.tang+=e.vt*i,e.vp+=((T-e.pen)*(n?60:85)-e.vp*(n?14:9))*i,e.pen+=e.vp*i;let S=e.o;S.position.set(te.p.x,He,te.p.z),S.rotation.y=e.c;let v=Math.sin($n.value*(40+e.rpm*60))*.0011*(1.2-Math.min(1,Math.abs(e.u)*.1)),w=Math.abs(e.u)*22e-5*Math.sin($n.value*31+te.p.x*3);e.caisse.rotation.set(e.tang+w,0,e.pen),e.caisse.position.y=(n?0:Math.abs(e.tang)*.35)+v+w*2;let C=-e.volV*Math.min(t.bra,.62);for(let se of e.roues)se.q.rotation.x+=(e.main&&!se.av?0:e.u)*i/se.r*se.s,se.av&&(se.p.rotation.y=C);if(e.feu&&(e.feu.emissiveIntensity=o&&!u||e.main?2.4:At.nuit>.2?.7:.05),u&&e.u<-.3&&!n&&(e.bp=(e.bp||0)-i,e.bp<=0&&(e.bp=.62,It(1050,.16,.03,"square"))),n){let se=Rt.act;se.travail.setEffectiveWeight(0),se.course.setEffectiveWeight(0),se.marche.setEffectiveWeight(0),se.repos.setEffectiveWeight(1);for(let he of["flane","trot","regarde"])se[he].setEffectiveWeight(0);Oc(Rt,i,{v:0}),Rt.o.position.set(te.p.x-p*.4,He-.13,te.p.z-b*.4),Rt.o.rotation.set(0,e.c,0),Rt.o.rotateZ(e.pen),tw()}e.x=te.p.x,e.z=te.p.z,te.p.y=He,xo=null,s&&ib(e.rpm,a,r,Math.abs(e.u),t.gr),ew(i),le("jante").style.transform=`rotate(${e.volV*(n?46:118)}deg)`;let R=Math.round(Math.abs(e.u)*3.6),N=le("compteur");e.km!==R&&(e.km=R,N.firstElementChild.textContent=R);let G=u||e.u<-.3?"R":t.rp===1?"D":e.rap;e.aff!==G&&(e.aff=G,N.lastElementChild.textContent=G,N.className=G==="R"?"ar":""),st.libre=Math.max(0,st.libre-i);let D=Math.hypot(e.u,e.vl),V=D>3&&e.u>0?Math.atan2(e.vl,e.u)*.62:0;st.libre||(st.cap+=cn(st.cap,e.c+V-e.volV*.1*Math.min(1,D/6))*Math.min(1,i*(D>.6?2.6+D*.09:1.2))),st.inc+=((n?.06:.1)-st.inc)*(st.libre?0:Math.min(1,i*1.5));let Y=innerWidth<innerHeight,O=(n?4.6:e.d.id==="fourgon"?8.4:6.7)+(Y?.9:0)+Math.min(1.6,D*.06)-ct(x*.02,-.25,.25),P=Math.cos(st.cap),B=Math.sin(st.cap),X=Math.max(st.inc,-.02)+.19,W=Math.cos(X),J=Math.sin(X);wt.set(te.p.x,He+(n?1.25:e.d.id==="fourgon"?1.75:1.12),te.p.z);let ue=O;for(let se=.8;se<=O;se+=.2)if(!H0(wt.x-B*W*se,wt.y+J*se,wt.z-P*W*se)){ue=Math.max(1.6,se-.3);break}st.dr+=(ue-st.dr)*Math.min(1,i*(ue<st.dr-.5?12:4));let be=e.sec*.1+Math.max(0,D-14)*9e-4+r*.006,$=$n.value;Ze.position.set(wt.x-B*W*st.dr+Math.sin($*47)*be,Math.max(He+.4,wt.y+J*st.dr+Math.sin($*39+1)*be),wt.z-P*W*st.dr+Math.sin($*43+2)*be),Ze.lookAt(wt.x+B*3.2,wt.y+(Y?-.55:.1),wt.z+P*3.2);let de=(Y?60:46)+Math.min(13,D*.52);Math.abs(Ze.fov-de)>.05&&(Ze.fov+=(de-Ze.fov)*Math.min(1,i*3),Ze.updateProjectionMatrix()),_s(te.p.x+B*11,te.p.z+P*11)}var vn={gens:[],pret:!1,t:0},I0=(i,e=!0)=>{let t=new er(i.map(([n,s])=>new L(n,0,s)),e,"catmullrom",.12);return{c:t,L:t.getLength(),pt(n,s){return t.getPointAt((n/this.L%1+1)%1,s)}}};async function uw(){let i={};for(let s of["dede","idriss","grutier"]){let r={body:Zi({map:zi(s+"_body"),roughness:.85}),head:Zi({map:zi(s+"_head"),roughness:.7}),helmet:Zi({map:zi(s+"_helmet"),roughness:.4})};s==="idriss"&&(r.tools=Zi({map:zi("idriss_tools"),roughness:.8}));let a=await fp.loadAsync("perso/"+s+"-l.glb");i[s]={g:a,m:r}}let e=s=>Rt.act[s].getClip(),t=["#f2f0ea","#e2a420","#2f6fc0","#e8622a"],n=(s,r,a,o,c,l={})=>{let{g:u,m:h}=i[s],d=hh(u.scene);d.scale.setScalar(.01);let f=h.helmet.clone();f.onBeforeCompile=h.helmet.onBeforeCompile,f.color.set(t[(l.cas||0)%4]),d.traverse(x=>{if(x.isMesh){x.castShadow=!0,x.receiveShadow=!0,x.frustumCulled=!1;let _=x.material.name.replace(/^[mf]\d+_/,"");x.material=_==="helmet"?f:h[_]||h.body}});let p=new at;p.add(d),p.position.set(r,He,a),p.rotation.y=o,ke.add(p);let b=new Xa(d),m={};for(let x of[].concat(c)){let _=x==="parle"?u.animations.find(y=>y.name==="parle"):e(x);m[x]=b.clipAction(_),m[x].play(),m[x].setEffectiveWeight(0)}m[[].concat(c)[0]].setEffectiveWeight(1),b.update(.1+Math.random()*3);let g={e:p,s:d,mx:b,a:m,x:r,z:a,cap:o,o:{...l},obs:[r,a,.32]};return l.libre||ur.push(g.obs),vn.gens.push(g),g};n("idriss",-19.75,-8,-Math.PI/2,"travail",{cas:1}),n("dede",-19.6,-11.5,-1.2,["regarde"],{cas:0}),n("grutier",-3.2,19,0,"travail",{cas:2}),n("dede",-14.6,41.6,.9,"parle",{cas:3}),n("idriss",-13.6,42.6,.9+Math.PI,"parle",{cas:0});{let s=n("grutier",-6,-20,0,["marche","regarde"],{cas:1,libre:1});s.ronde={z0:-44,z1:30,s:1,p:0},vn.ronde=s}{let s=new at,r=nn("elevateur",null,"#e2a420");s.add(r),ke.add(s);let a=n("idriss",0,0,0,"repos",{cas:2,libre:1});vn.gens.pop(),ke.remove(a.e),a.e.position.set(0,.2,-.36),a.e.rotation.y=0,s.add(a.e),a.mx.update(.5);let o=new at;for(let c of[-.27,.27])for(let l of[-.29,.29]){let u=new Ve(new zn(.51,.44,.55),new kt({color:"#c49a66",roughness:.9}));u.position.set(c,.38,1.62+l),u.castShadow=u.receiveShadow=!0,o.add(u)}{let c=new Ve(new zn(1.12,.14,1.2),new kt({color:"#a57b4e",roughness:.9}));c.position.set(0,.085,1.62),c.castShadow=!0,o.add(c)}s.add(o),vn.fen={g:s,w:a,ca:o,ch:I0([[-15.5,24],[-15.6,30],[-15.6,38],[-13.2,45.6],[-9,46],[-8.3,40],[-8.4,30],[-9,20],[-12.4,18.6]]),s:0,v:0,obs:[[0,0,.8],[0,0,.75]]},ur.push(...vn.fen.obs),hw(s,a)}{let s=new at,r=nn("camion"),a=nn("ct","#2b5f86");a.position.set(0,1.31,-3.2),r.position.z=0,s.add(r,a),ke.add(s),vn.cam={g:s,ch:I0([[-30.2,-90],[-30.2,-60],[-30.2,-30],[-30.2,0],[-30.8,12],[-37,17.5],[-44.5,13],[-45.6,2],[-45.6,-30],[-45.6,-60],[-45.6,-90],[-44,-99],[-37,-101],[-31.6,-99]]),s:30,v:0,obs:[[0,0,1.4],[0,0,1.4],[0,0,1.4],[0,0,1.4]],n:0},ur.push(...vn.cam.obs)}{let s=nn("pal"),r=nn("ct","#c77a2b"),a=new kt({color:"#23262a",roughness:.6}),o=new at;for(let l of[-1,1])for(let u of[-1,1]){let h=new Ve(new ci(.035,.035,1,5),a);h.userData=[l*.85,u*.42],o.add(h)}let c=new Ve(new zn(4,1,4.4),new kt({color:"#d9a42c",roughness:.6}));ke.add(s,r,o,c),vn.grue={pal:s,ct:r,fils:o,ch:c,all:[s,r,o,c]}}vn.pret=!0}function hw(i,e){i.updateMatrixWorld(!0);let t={};e.s.traverse(l=>{l.isBone&&(t[l.name.replace(/[_ ]/g,"")]=l)});let n=new Nt,s=new Nt,r=new Nt,a=new L,o=new L,c=(l,u,h,d,f)=>{let p=t[l],b=t[u];!p||!b||(p.updateWorldMatrix(!0,!1),b.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(p.matrixWorld),o.setFromMatrixPosition(b.matrixWorld).sub(a).normalize(),n.setFromUnitVectors(o,new L(h,d,f).normalize()),p.getWorldQuaternion(s),s.premultiply(n),p.parent.getWorldQuaternion(r).invert(),p.quaternion.copy(s.premultiply(r)))};for(let l of[1,-1]){let u=l>0?"L":"R";c("Bip01"+u+"Thigh","Bip01"+u+"Calf",l*.12,-.18,1),c("Bip01"+u+"Calf","Bip01"+u+"Foot",0,-1,.12),c("Bip01"+u+"Foot","Bip01"+u+"Toe0",0,-.15,1),c("Bip01"+u+"UpperArm","Bip01"+u+"Forearm",l*.25,-.8,.42),c("Bip01"+u+"Forearm","Bip01"+u+"Hand",-l*.25,.12,.9)}e.mx.stopAllAction}var Oi=new L,ks=new L;function L0(i,e,t,n,s,r){let a=i.ch;a.pt(i.s+n,Oi),a.pt(i.s+n+r,ks);let o=te.p.x,c=te.p.z,l=we.au?2.2:0,u=!1;for(let d of[Oi,ks])Math.hypot(d.x-o,d.z-c)<r*.55+1.2+l&&(u=!0);if(we.o&&!we.au)for(let d of[Oi,ks])Math.hypot(d.x-we.x,d.z-we.z)<3&&(u=!0);i.v+=ct((u?0:t)-i.v,-6*e,1.4*e),u?(i.n=(i.n||0)+e,i.n>2.2&&i.n<9&&(i.n=20,_t==="libre"&&(It(330,.35,.1,"sawtooth"),It(415,.35,.08,"sawtooth")))):i.n=0,i.s+=i.v*e,a.pt(i.s+n,Oi),a.pt(i.s-s,ks);let h=Math.atan2(Oi.x-ks.x,Oi.z-ks.z);return a.pt(i.s,Oi),i.g.position.set(Oi.x,He,Oi.z),i.g.rotation.y=h,h}function dw(i){if(!vn.pret)return;vn.t+=i;let e=vn.t,t=_t==="mission",n=document.body.classList.contains("sombre"),s=t?Ze.position.x:te.p.x,r=t?Ze.position.z:te.p.z;for(let a of vn.gens){let o=Math.hypot(a.e.position.x-s,a.e.position.z-r);a.e.visible=!n&&o<(t?45:72)&&!(t&&o<7);let c=o<26;a.om!==c&&(a.om=c,a.s.traverse(l=>{l.isMesh&&(l.castShadow=c)})),a.e.visible&&o<46&&(o>24?(a.acc=(a.acc||0)+i,a.acc>.066&&(a.mx.update(a.acc),a.acc=0)):a.mx.update(i)),!a.ronde&&!a.a.travail&&o<3.2&&!t?a.e.rotation.y+=cn(a.e.rotation.y,Math.atan2(s-a.x,r-a.z))*Math.min(1,i*3):!a.ronde&&!a.a.travail&&(a.e.rotation.y+=cn(a.e.rotation.y,a.cap)*Math.min(1,i*2))}{let a=vn.ronde,o=a.ronde;if(o.p>0){o.p-=i;let c=Si(0,.5,Math.min(o.p,4-o.p));a.a.regarde.setEffectiveWeight(c),a.a.marche.setEffectiveWeight(1-c),o.p<=0&&(o.s*=-1),a.e.rotation.y+=cn(a.e.rotation.y,o.s>0?0:Math.PI)*Math.min(1,i*.01)}else{let c=Math.hypot(a.e.position.x-te.p.x,a.e.position.z+o.s*1.1-te.p.z)<1.1&&!t;a.a.marche.setEffectiveWeight(1),a.a.regarde.setEffectiveWeight(0),a.a.marche.timeScale=c?0:1.05,a.e.rotation.y+=cn(a.e.rotation.y,o.s>0?0:Math.PI)*Math.min(1,i*5),c||(a.e.position.z+=o.s*1.12*i,(o.s>0&&a.e.position.z>o.z1||o.s<0&&a.e.position.z<o.z0)&&(o.p=4))}}if(vn.fen.g.visible=vn.cam.g.visible=!n,!t||!n){let a=vn.fen,o=L0(a,t?0:i,2.6,.62,.8,2.6),c=Math.sin(o),l=Math.cos(o),u=a.g.position.x,h=a.g.position.z;a.obs[0][0]=u+c*1.1,a.obs[0][1]=h+l*1.1,a.obs[1][0]=u-c*.5,a.obs[1][1]=h-l*.5,a.ca.position.y=.1+.02*Math.sin(e*9)*Math.min(1,a.v),a.ca.visible=Math.floor(a.s/a.ch.L)%2===0;let d=vn.cam,f=L0(d,t?0:i,5.6,1.8,7,6),p=Math.sin(f),b=Math.cos(f);for(let m=0;m<4;m++)d.obs[m][0]=d.g.position.x+p*(3.4-m*3.4),d.obs[m][1]=d.g.position.z+b*(3.4-m*3.4)}{let a=vn.grue,o=!t;for(let c of a.all)c.visible=o;if(o){let l=e%32,u=(T,S)=>Si(T,S,l),h=He+24,d=He+.02,f=8.5+Mo+2*Mo,p=-14,b,m=l>5&&l<17.6;l<9?b=l<4.6?h+(d-h)*u(.4,4.4):d+(h-d)*u(5.4,9):l<20?(p=-14+(Dn(3)+14)*u(8.6,13.6),b=l<17.4?h+(f-h)*u(13.8,17):f+(h-f)*u(17.8,20)):(p=Dn(3)+(-14-Dn(3))*u(20,26),b=h);let g=Math.floor(e/32);a.nb!==g&&(a.nb=g,a.ct.children.forEach(T=>{T.material.color&&T.material.map})),a.ct.visible=l<17.6;let x=Math.sin(e*1.5)*.1*Si(9,10,l)*(1-Si(15.5,17,l));a.ct.position.set(m?p+x:-14,m?b:d,fn),a.pal.position.set(p+x,b+2.62,fn),a.ch.position.set(p,He+33.6,fn);let _=He+33.1,y=b+4.27;for(let T of a.fils.children){let[S,v]=T.userData;Oi.set(p+S,_,fn+v),ks.set(p+x+S,y,fn+v);let w=Oi.clone().sub(ks);T.scale.y=w.length(),T.position.copy(Oi).add(ks).multiplyScalar(.5),T.quaternion.setFromUnitVectors(new L(0,1,0),w.normalize())}a.dessous=Math.hypot(te.p.x+14,(te.p.z-fn)*.45)<2.2&&b<He+6}}}function bp(i){$n.value+=i;let e=$n.value;for(let t of Qc){let n=Math.hypot(t.x-te.p.x,t.z-te.p.z);_t!=="mission"&&n<22&&(n<7?Oc(t.m,i,{v:0,tete:n<3?.8:.4,parle:n<3}):t.m.mx.update(i));let s=n<3?Math.atan2(te.p.x-t.x,te.p.z-t.z):t.cap;t.m.o.rotation.y+=cn(t.m.o.rotation.y,s)*Math.min(1,i*3)}if($e?$e.fini||($e.tuto||($e.reste-=i),$e.pas(i),$e&&!$e.fini&&(Y0(),$e.reste<=0&&($e.depart?$e.depart():(vt("C\u2019est l\u2019heure !"),ea())))):_t==="fete"?DS(i):we.au?lw(_t==="libre"?i:0):NS(_t==="libre"?i:Math.min(i,.02)),we.o&&(ZS(i),JS(i)),dw(i),RS(e),V0(te.p.x,te.p.z,i),CS($e?Ze.position.x:te.p.x,He-($e&&document.body.classList.contains("sombre")?90:0),$e?Ze.position.z:te.p.z),Fn.get("cam")&&!$e){let t=Fn.get("cam").split(",").map(Number);Ze.position.set(t[0],t[1],t[2]),Ze.lookAt(t[3],t[4],t[5]),t[6]&&(Ze.fov=t[6],Ze.updateProjectionMatrix()),_s(+(Fn.get("ox")||0),+(Fn.get("oz")||0))}ke.userData.ciel.position.copy(Ze.position),$e||FS()}var cb=0,fw=0,pw=()=>{cb=performance.now(),document.body.classList.remove("calme");let i=le("rappel");i&&(i.hidden=!0)};for(let i of["pointerdown","pointermove"])addEventListener(i,pw,{passive:!0,capture:!0});function Vc(i){let e=(i-Math.max(cb,Vc.m||0))/1e3;if(Vc.q!==_t){Vc.q=_t,Vc.m=i;return}if(document.body.classList.toggle("calme",_t==="libre"&&!we.au&&e>6&&e<20),_t==="libre"&&!we.au&&e>20&&e<20.1&&(le("aide").textContent="Glisse \xE0 gauche pour marcher, touche \xAB Embauche \xBB pour travailler",le("aide").style.opacity=1),_t==="mission"&&$e&&!$e.tuto&&e>7&&le("rappel").hidden){let t=le("consigne");if(t&&!t.hidden)return;let n=$e.poste.regles,s=$e.voir&&$e.voir().phase||"";le("rappel").textContent=s==="serre"?n[1]:s==="accroche"?n[0]:s==="sangle"?n[3]:n[fw++%Math.min(n.length,$e.poste.id==="verrous"?1:2)],le("rappel").hidden=!1}}var D0=0;var lb=!1;function ub(i){if(requestAnimationFrame(ub),lb)return;let e=Math.min(.05,(i-D0)/1e3||.016);D0=i,bp(e),pp(),Vc(i),TS(e)}window.__jeu={TOUR:bs,PLOTS:gp,EQ:vn,ROULE:we,monter:ob,descendre:Fh,garer:nb,embauche:fr,classement:Ph,grades:j0,promo:(i,e)=>K0(dr[i],bo[e]),niv:(i,e="roro")=>{Un[e]=i},J:te,V:st,cam:Ze,S:ke,R:ot,pas:bp,rendre:pp,stop:i=>{lb=i},get mode(){return _t},get M(){return $e},lancer:i=>{Hs(),_o(dr[i])},finir:()=>ea(),B:yn};(async()=>{let[i,e]=await Promise.all([mS(),(async()=>(await Promise.race([yn.pret,new Promise(a=>setTimeout(a,4e3))]),yS(vs(Vs().etoiles)[3])))()]),[t,n]=i;ur=t.obst,V0=y0(ke,At,t.lampes,!0),Zc=t.murs;for(let a in n)if(a.startsWith("o:")){let[,o,c]=a.split(":");(yo[o]=yo[o]||{})[c]=n[a]}wi.pv=t.pv;for(let a of t.tete){if(!a.d)continue;let o=a.nom,c=o==="peint"||o==="marques";gS(a,n[o],Pn[o.replace("2","")],{ombre:o!=="lampe"&&o!=="verre"&&!c,reflet:!(o==="peint"||o==="verre"||o==="bitume"),recoit:o!=="lampe",ordre:o==="marques"?2:c?1:0,prof:o==="feuilles"?new ka({map:Pn.feuilles.map,alphaTest:.42,side:Ft}):null})}Rt=e,e.act.joie.setEffectiveWeight(0);for(let a of["repos","marche","course","travail"])e.act[a].play(),e.act[a].setEffectiveWeight(a==="repos"?1:0);WS().calme(),nb(),Xc=nn("rampe"),Xc.position.set(48,2.45,49.9),ke.add(Xc);let s=["#b9c0c6","#1d2a3a","#f1f0ea","#8c1f22","#2d5f86","#3c4a43","#c9862e"],r=[];[0,2,1,3,0,2,4,1,0,2,4,1,2,0].forEach((a,o)=>{let c=new at,l=["auto","loin"].map(u=>{let h=nn(u+a,null,a===4?"#f1f0ea":s[o*5%7]);return c.add(h),h});l[0].visible=!1,r.push([c,...l]),c.position.set(-18.7+o*2.6+(o>9?26.3:0),He,a===4?67.4:67.8),c.rotation.y=Math.PI,ke.add(c),c.traverse(u=>{u.isMesh&&(u.layers.set(2),u.layers.enable(4),u.layers.enable(5))}),Zc.push([c.position.x-.95,c.position.x+.95,65.2,70.4])}),Th.plus=()=>{let a=Ze.position.x,o=Ze.position.z;for(let[c,l,u]of r){let h=Math.hypot(c.position.x-a,c.position.z-o),d=h<(l.visible?20:17);l.visible=d,u.visible=!d,c.visible=h<150}tl&&tl.voir(o)};for(let a of dr){let o=document.createElement("button");o.className="repere",o.innerHTML=`<b>${a.mission}</b><span></span>`,o.onclick=()=>Nh(a),le("reperes").appendChild(o),a.el=o}vS(256,256),ES(),Wc(),addEventListener("resize",Wc),po(),await Gs.etape("D\xE9d\xE9 enfile son gilet",.95),await Promise.race([pS,new Promise(a=>setTimeout(a,15e3))]),await Gs.dernier("On l\xE2che les amarres"),bp(.001),pp(),Gs.fini(),le("voile").style.opacity=0,le("panne").hidden=!0,requestAnimationFrame(ub),!Vs().shifts&&!Fn.has("x")&&BS(),setTimeout(()=>le("lieu").classList.add("on"),400),setTimeout(()=>le("lieu").classList.remove("on"),3800),setTimeout(()=>le("aide").style.opacity=0,9e3);for(let a of dr)try{let o={body:Zi({map:zi(a.chef+"_body"),roughness:.85}),head:Zi({map:zi(a.chef+"_head"),roughness:.7}),helmet:Zi({map:zi(a.chef+"_helmet"),roughness:.4})};a.chef==="idriss"&&(o.tools=Zi({map:zi("idriss_tools"),roughness:.8}));let c=await B0(a.chef,o);c.act.parle.play(),c.act.parle.time=2,c.mx.update(0),c.o.position.set(a.x,He,a.z),c.o.rotation.y=a.cap,Qc.push({x:a.x,z:a.z,cap:a.cap,m:c,poste:a}),ur.push([a.x,a.z,.3])}catch(o){console.warn(a.chef,o)}window.__pret=1,setTimeout(()=>uw().catch(a=>console.warn("\xE9quipe",a)),400)})().catch(i=>{console.error(i),Gs.panne()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
