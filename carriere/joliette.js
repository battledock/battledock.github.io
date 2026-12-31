var Ep=0,Nh=1,Rp=2;var _r=1,Cp=2,Ma=3,Ji=0,Cn=1,Wt=2,yr=0,Sa=1,ko=2,Fh=3,Uh=4,Pp=5;var Mr=100,Ip=101,Lp=102,Dp=103,Np=104,Fp=200,Up=201,Op=202,Bp=203,Oh=204,Bh=205,kp=206,zp=207,Gp=208,Vp=209,Hp=210,Wp=211,qp=212,Xp=213,jp=214,Qc=0,el=1,tl=2,ea=3,nl=4,il=5,sl=6,rl=7,kh=0,Kp=1,Yp=2,Mi=0,zh=1,Gh=2,Vh=3,Hh=4,Wh=5,qh=6,Xh=7,Th="attached",Jp="detached",jh=300,As=301,Xs=302,Sr=303,zo=304,qn=1e3,xi=1001,ta=1002,Ht=1003,wa=1004;var Go=1005;var gn=1006,Pl=1007;var $i=1008;var Zn=1009,Kh=1010,Yh=1011,Ta=1012,Il=1013,Bi=1014,Kn=1015,Pn=1016,Ll=1017,Dl=1018,wr=1020,Jh=35902,$h=35899,Zh=1021,Qh=1022,Si=1023,Xi=1026,Zi=1027,Nl=1028,Fl=1029,js=1030,Ul=1031;var Ol=1033,Vo=33776,Ho=33777,Wo=33778,qo=33779,Bl=35840,kl=35841,zl=35842,Gl=35843,Vl=36196,Hl=37492,Wl=37496,ql=37488,Xl=37489,Xo=37490,jl=37491,Kl=37808,Yl=37809,Jl=37810,$l=37811,Zl=37812,Ql=37813,eu=37814,tu=37815,nu=37816,iu=37817,su=37818,ru=37819,au=37820,ou=37821,cu=36492,lu=36494,uu=36495,hu=36283,du=36284,jo=36285,fu=36286,$p=2200,Zp=2201,Qp=2202,ur=2300,hr=2301,$c=2302,Ah=2303,cr=2400,lr=2401,fo=2402,pu=2500,em=2501,ed=0,Ko=1,Aa=2,tm=3200;var mu=0,nm=1,wi="",jt="srgb",Rn="srgb-linear",po="linear",Et="srgb";var Zc=7680;var im=519,sm=512,rm=513,am=514,td=515,om=516,cm=517,nd=518,id=519,sd=35044;var rd="300 es",vi=2e3,na=2001;function s0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var r0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(r0.Float16Array=Float16Array);function a0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lm(){let i=ia("canvas");return i.style.display="block",i}var Df={},sa=null;function mo(...i){let e="THREE."+i.shift();sa?sa("log",e,...i):console.log(e,...i)}function um(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=um(i);let e="THREE."+i.shift();if(sa)sa("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function qe(...i){i=um(i);let e="THREE."+i.shift();if(sa)sa("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in Df||(Df[e]=!0,ke(...i))}function hm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var dm={[Qc]:Qc,[tl]:sl,[nl]:nl,[ea]:il,[el]:el,[sl]:tl,[rl]:rl,[il]:ea},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nf=1234567,co=Math.PI/180,dr=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function at(i,e,t){return Math.max(e,Math.min(t,i))}function ad(i,e){return(i%e+e)%e}function o0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function c0(i,e,t){return i!==e?(t-i)/(e-i):0}function lo(i,e,t){return(1-t)*i+t*e}function l0(i,e,t,n){return lo(i,e,1-Math.exp(-t*n))}function u0(i,e=1){return e-Math.abs(ad(i,e*2)-e)}function h0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function d0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function f0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function p0(i,e){return i+Math.random()*(e-i)}function m0(i){return i*(.5-Math.random())}function g0(i){i!==void 0&&(Nf=i);let e=Nf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function b0(i){return i*co}function x0(i){return i*dr}function v0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function _0(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Yo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function y0(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*u,o*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function od(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function cd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=gu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var bu={DEG2RAD:co,RAD2DEG:dr,generateUUID:Qi,clamp:at,euclideanModulo:ad,mapLinear:o0,inverseLerp:c0,lerp:lo,damp:l0,pingpong:u0,smoothstep:h0,smootherstep:d0,randInt:f0,randFloat:p0,randFloatSpread:m0,seededRandom:g0,degToRad:b0,radToDeg:x0,isPowerOfTwo:v0,ceilPowerOfTwo:_0,floorPowerOfTwo:Yo,setQuaternionFromProperEuler:y0,normalize:cd,denormalize:od},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(d!==b||c!==h||l!==f||u!==p){let m=c*h+l*f+u*p+d*b;m<0&&(h=-h,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),y=Math.sin(v);g=Math.sin(g*v)/y,o=Math.sin(o*v)/y,c=c*g+h*o,l=l*g+f*o,u=u*g+p*o,d=d*g+b*o}else{c=c*g+h*o,l=l*g+f*o,u=u*g+p*o,d=d*g+b*o;let v=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=v,l*=v,u*=v,d*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*d+c*f-l*h,e[t+1]=c*p+u*h+l*d-o*f,e[t+2]=l*p+u*f+o*h-c*d,e[t+3]=u*p-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"YXZ":this._x=h*u*d+l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"ZXY":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d-h*f*p;break;case"ZYX":this._x=h*u*d-l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d+h*f*p;break;case"YZX":this._x=h*u*d+l*f*p,this._y=l*f*d+h*u*p,this._z=l*u*p-h*f*d,this._w=l*u*d-h*f*p;break;case"XZY":this._x=h*u*d-l*f*p,this._y=l*f*d-h*u*p,this._z=l*u*p+h*f*d,this._w=l*u*d+h*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Yu.copy(this).projectOnVector(e),this.sub(Yu)}reflect(e){return this.sub(Yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(at(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new L,Ff=new Dt,Ze=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],p=n[8],b=s[0],m=s[3],g=s[6],v=s[1],y=s[4],M=s[7],T=s[2],S=s[5],x=s[8];return r[0]=a*b+o*v+c*T,r[3]=a*m+o*y+c*S,r[6]=a*g+o*M+c*x,r[1]=l*b+u*v+d*T,r[4]=l*m+u*y+d*S,r[7]=l*g+u*M+d*x,r[2]=h*b+f*v+p*T,r[5]=h*m+f*y+p*S,r[8]=h*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,p=t*d+n*h+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=d*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=h*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ju.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ju.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ju.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ju=new Ze,Uf=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Of=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M0(){let i={enabled:!0,workingColorSpace:Rn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===wi?po:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rn]:{primaries:e,whitePoint:n,transfer:po,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Uf,fromXYZ:Of,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),i}var lt=M0();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fr,al=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fr===void 0&&(Fr=ia("canvas")),Fr.width=e.width,Fr.height=e.height;let s=Fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=gs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(gs(t[n]/255)*255):t[n]=gs(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},S0=0,ra=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push($u(s[a].image)):r.push($u(s[a]))}else r=$u(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var w0=0,Zu=new L,bn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xi,s=xi,r=gn,a=$i,o=Si,c=Zn,l=i.DEFAULT_ANISOTROPY,u=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=Qi(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qn:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qn:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=jh;bn.DEFAULT_ANISOTROPY=1;var ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],p=c[9],b=c[2],m=c[6],g=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(f+1)/2,T=(g+1)/2,S=(u+h)/4,x=(d+b)/4,w=(p+m)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-b)/v,this.z=(h-u)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(at(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ol=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new bn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ra(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ol{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},go=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,p,b,m)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=d,g[14]=h,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ur.setFromMatrixColumn(e,0).length(),r=1/Ur.setFromMatrixColumn(e,1).length(),a=1/Ur.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,p=o*u,b=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,p=l*u,b=l*d;t[0]=h+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,p=l*u,b=l*d;t[0]=h-b*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,p=o*u,b=o*d;t[0]=c*u,t[4]=p*l-f,t[8]=h*l+b,t[1]=c*d,t[5]=b*l+h,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=b-h*d,t[8]=p*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+p,t[10]=h-b*d}else if(e.order==="XZY"){let h=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+b,t[5]=a*u,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T0,e,A0)}lookAt(e,t,n){let s=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Us.crossVectors(n,si),Us.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Us.crossVectors(n,si)),Us.normalize(),xc.crossVectors(si,Us),s[0]=Us.x,s[4]=xc.x,s[8]=si.x,s[1]=Us.y,s[5]=xc.y,s[9]=si.y,s[2]=Us.z,s[6]=xc.z,s[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],p=n[2],b=n[6],m=n[10],g=n[14],v=n[3],y=n[7],M=n[11],T=n[15],S=s[0],x=s[4],w=s[8],I=s[12],R=s[1],F=s[5],B=s[9],U=s[13],V=s[2],$=s[6],O=s[10],P=s[14],W=s[3],K=s[7],j=s[11],Q=s[15];return r[0]=a*S+o*R+c*V+l*W,r[4]=a*x+o*F+c*$+l*K,r[8]=a*w+o*B+c*O+l*j,r[12]=a*I+o*U+c*P+l*Q,r[1]=u*S+d*R+h*V+f*W,r[5]=u*x+d*F+h*$+f*K,r[9]=u*w+d*B+h*O+f*j,r[13]=u*I+d*U+h*P+f*Q,r[2]=p*S+b*R+m*V+g*W,r[6]=p*x+b*F+m*$+g*K,r[10]=p*w+b*B+m*O+g*j,r[14]=p*I+b*U+m*P+g*Q,r[3]=v*S+y*R+M*V+T*W,r[7]=v*x+y*F+M*$+T*K,r[11]=v*w+y*B+M*O+T*j,r[15]=v*I+y*U+M*P+T*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],v=c*f-l*h,y=o*f-l*d,M=o*h-c*d,T=a*f-l*u,S=a*h-c*u,x=a*d-o*u;return t*(b*v-m*y+g*M)-n*(p*v-m*T+g*S)+s*(p*y-b*T+g*x)-r*(p*M-b*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],v=t*o-n*a,y=t*c-s*a,M=t*l-r*a,T=n*c-s*o,S=n*l-r*o,x=s*l-r*c,w=u*b-d*p,I=u*m-h*p,R=u*g-f*p,F=d*m-h*b,B=d*g-f*b,U=h*g-f*m,V=v*U-y*B+M*F+T*R-S*I+x*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/V;return e[0]=(o*U-c*B+l*F)*$,e[1]=(s*B-n*U-r*F)*$,e[2]=(b*x-m*S+g*T)*$,e[3]=(h*S-d*x-f*T)*$,e[4]=(c*R-a*U-l*I)*$,e[5]=(t*U-s*R+r*I)*$,e[6]=(m*M-p*x-g*y)*$,e[7]=(u*x-h*M+f*y)*$,e[8]=(a*B-o*R+l*w)*$,e[9]=(n*R-t*B-r*w)*$,e[10]=(p*S-b*M+g*v)*$,e[11]=(d*M-u*S-f*v)*$,e[12]=(o*I-a*F-c*w)*$,e[13]=(t*F-n*I+s*w)*$,e[14]=(b*y-p*T-m*v)*$,e[15]=(u*T-d*y+h*v)*$,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,p=r*d,b=a*u,m=a*d,g=o*d,v=c*l,y=c*u,M=c*d,T=n.x,S=n.y,x=n.z;return s[0]=(1-(b+g))*T,s[1]=(f+M)*T,s[2]=(p-y)*T,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(h+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+y)*x,s[9]=(m-v)*x,s[10]=(1-(h+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ur.set(s[0],s[1],s[2]).length(),o=Ur.set(s[4],s[5],s[6]).length(),c=Ur.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ii.copy(this);let l=1/a,u=1/o,d=1/c;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=u,Ii.elements[5]*=u,Ii.elements[6]*=u,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,t.setFromRotationMatrix(Ii),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=vi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===vi)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===na)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=vi,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===vi)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===na)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ur=new L,Ii=new je,T0=new L(0,0,0),A0=new L(1,1,1),Us=new L,xc=new L,si=new L,Bf=new je,kf=new Dt,bs=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-at(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Bf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kf.setFromEuler(this),this.setFromQuaternion(kf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bs.DEFAULT_ORDER="XYZ";var bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},E0=0,zf=new L,Or=new Dt,us=new je,vc=new L,Ya=new L,R0=new L,C0=new Dt,Gf=new L(1,0,0),Vf=new L(0,1,0),Hf=new L(0,0,1),Wf={type:"added"},P0={type:"removed"},Br={type:"childadded",child:null},Qu={type:"childremoved",child:null},eh=!0,th=!0,an=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:E0++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new bs,n=new Dt,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new Ze}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=eh,this.matrixWorldAutoUpdate=th,this.matrixWorldNeedsUpdate=!1,this.layers=new bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.multiply(Or),this}rotateOnWorldAxis(e,t){return Or.setFromAxisAngle(e,t),this.quaternion.premultiply(Or),this}rotateX(e){return this.rotateOnAxis(Gf,e)}rotateY(e){return this.rotateOnAxis(Vf,e)}rotateZ(e){return this.rotateOnAxis(Hf,e)}translateOnAxis(e,t){return zf.copy(e).applyQuaternion(this.quaternion),this.position.add(zf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gf,e)}translateY(e){return this.translateOnAxis(Vf,e)}translateZ(e){return this.translateOnAxis(Hf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vc.copy(e):vc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Ya,vc,this.up):us.lookAt(vc,Ya,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(us),this.quaternion.premultiply(Or.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wf),Br.child=e,this.dispatchEvent(Br),Br.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P0),Qu.child=e,this.dispatchEvent(Qu),Qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wf),Br.child=e,this.dispatchEvent(Br),Br.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,e,R0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ya,C0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),eh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),th=e}};an.DEFAULT_UP=new L(0,1,0);var ot=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},I0={type:"move"},aa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&h>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(I0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ir={h:0,s:0,l:0};function nh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Pe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=lt.workingColorSpace){if(e=ad(e,1),t=at(t,0,1),n=at(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=nh(a,r,e+1/3),this.g=nh(a,r,e),this.b=nh(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let n=fm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return lt.workingToColorSpace(Bn.copy(this),e),Math.round(at(Bn.r*255,0,255))*65536+Math.round(at(Bn.g*255,0,255))*256+Math.round(at(Bn.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Bn.copy(this),t);let n=Bn.r,s=Bn.g,r=Bn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=jt){lt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,n=Bn.g,s=Bn.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ir),Li.s===0&&(Li.h=ir.h),ir.s===0&&(ir.h=Li.h);let n=lo(Li.h,ir.h,t),s=lo(Li.s,ir.s,t),r=lo(Li.l,ir.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Pe;Pe.NAMES=fm;var xo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oa=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bs,this.environmentIntensity=1,this.environmentRotation=new bs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new L,hs=new L,ih=new L,ds=new L,kr=new L,zr=new L,qf=new L,sh=new L,rh=new L,ah=new L,oh=new ft,ch=new ft,lh=new ft,ca=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Di.subVectors(s,t),hs.subVectors(n,t),ih.subVectors(e,t);let a=Di.dot(Di),o=Di.dot(hs),c=Di.dot(ih),l=hs.dot(hs),u=hs.dot(ih),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,p=(a*u-o*c)*h;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(a,ds.y),c.addScaledVector(o,ds.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return oh.setScalar(0),ch.setScalar(0),lh.setScalar(0),oh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,n),lh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(oh,r.x),a.addScaledVector(ch,r.y),a.addScaledVector(lh,r.z),a}static isFrontFacing(e,t,n,s){return Di.subVectors(n,t),hs.subVectors(e,t),Di.cross(hs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),hs.subVectors(this.a,this.b),Di.cross(hs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;kr.subVectors(s,n),zr.subVectors(r,n),sh.subVectors(e,n);let c=kr.dot(sh),l=zr.dot(sh);if(c<=0&&l<=0)return t.copy(n);rh.subVectors(e,s);let u=kr.dot(rh),d=zr.dot(rh);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(kr,a);ah.subVectors(e,r);let f=kr.dot(ah),p=zr.dot(ah);if(p>=0&&f<=p)return t.copy(r);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(zr,o);let m=u*p-f*d;if(m<=0&&d-u>=0&&f-p>=0)return qf.subVectors(r,s),o=(d-u)/(d-u+(f-p)),t.copy(s).addScaledVector(qf,o);let g=1/(m+b+h);return a=b*g,o=h*g,t.copy(n).addScaledVector(kr,a).addScaledVector(zr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oi=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ni.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ni.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ni.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ni):Ni.fromBufferAttribute(r,a),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_c.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_c.copy(n.boundingBox)),_c.applyMatrix4(e.matrixWorld),this.union(_c)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ja),yc.subVectors(this.max,Ja),Gr.subVectors(e.a,Ja),Vr.subVectors(e.b,Ja),Hr.subVectors(e.c,Ja),!uh(L0,Gr,Vr,Hr,yc)))return!1;Os.subVectors(Vr,Gr),Bs.subVectors(Hr,Vr),sr.subVectors(Gr,Hr);let t=[0,-Os.z,Os.y,0,-Bs.z,Bs.y,0,-sr.z,sr.y,Os.z,0,-Os.x,Bs.z,0,-Bs.x,sr.z,0,-sr.x,-Os.y,Os.x,0,-Bs.y,Bs.x,0,-sr.y,sr.x,0];return uh(t,Gr,Vr,Hr,yc)?(Mc.crossVectors(Os,Bs),t=[Mc.x,Mc.y,Mc.z],uh(t,Gr,Vr,Hr,yc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fs=[new L,new L,new L,new L,new L,new L,new L,new L],Ni=new L,_c=new oi,Gr=new L,Vr=new L,Hr=new L,Os=new L,Bs=new L,sr=new L,Ja=new L,yc=new L,Mc=new L,rr=new L,L0=[1,0,0,0,1,0,0,0,1];function uh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rr.fromArray(i,r);let o=s.x*Math.abs(rr.x)+s.y*Math.abs(rr.y)+s.z*Math.abs(rr.z),c=e.dot(rr),l=t.dot(rr),u=n.dot(rr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var un=new L,Sc=new Me,D0=0,Rt=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:D0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=e!==void 0?gu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sc.fromBufferAttribute(this,t),Sc.applyMatrix3(e),this.setXY(t,Sc.x,Sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.array)}};var la=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ua=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},N0=new oi,$a=new L,hh=new L,Jn=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):N0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$a.subVectors(e,this.center);let t=$a.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector($a,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($a.copy(e.center).add(hh)),this.expandByPoint($a.copy(e.center).sub(hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},F0=0,bi=new je,dh=new an,Wr=new L,ri=new oi,Za=new oi,Hi=new L,wc=new L,Tc=new L,yt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:F0++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(s0(e)?ua:la)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,n){return bi.makeTranslation(e,t,n),this.applyMatrix4(bi),this}scale(e,t,n){return bi.makeScale(e,t,n),this.applyMatrix4(bi),this}lookAt(e){return dh.lookAt(e),dh.updateMatrix(),this.applyMatrix4(dh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wr).negate(),this.translate(Wr.x,Wr.y,Wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(wc.addVectors(this.boundingBox.min,ri.min),Tc.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(wc),this.boundingBox.expandByPoint(Tc)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Za.setFromBufferAttribute(o),this.morphTargetsRelative?(wc.addVectors(ri.min,Za.min),Tc.addVectors(ri.max,Za.max),ri.expandByPoint(wc),ri.expandByPoint(Tc)):(ri.expandByPoint(Za.min),ri.expandByPoint(Za.max))}ri.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Hi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Hi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Hi.fromBufferAttribute(o,l),c&&(Wr.fromBufferAttribute(e,l),Hi.add(Wr)),s=Math.max(s,n.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new L,c[I]=new L;let u=new L,d=new L,h=new L,f=new Me,p=new Me,b=new Me,m=new L,g=new L;function v(I,R,F){l[I]=l[R]=l[F]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,F),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),b.fromBufferAttribute(r,F),d.sub(u),h.sub(u),p.sub(f),b.sub(f);let B=1/(p.x*b.y-b.x*p.y);isFinite(B)&&(m.copy(d).multiplyScalar(b.y).addScaledVector(h,-p.y).multiplyScalar(B),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-b.x).multiplyScalar(B),o[I].add(m),o[R].add(m),o[F].add(m),c[I].add(g),c[R].add(g),c[F].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,R=y.length;I<R;++I){let F=y[I],B=F.start,U=F.count;for(let V=B,$=Math.min(e.count,B+U);V<$;V+=3)v(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new L,T=new L,S=new L,x=new L;function w(I){S.fromBufferAttribute(s,I),x.copy(S);let R=o[I];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,R);let B=T.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,B)}for(let I=0,R=n.count;I<R;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,d=new L;if(e)for(let h=0,f=e.count;h<f;h+=3){let p=e.getX(h+0),b=e.getX(h+1),m=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Hi.fromBufferAttribute(e,t),Hi.normalize(),e.setXYZ(t,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let g=0;g<u;g++)h[p++]=l[f++]}return new Rt(h,u,d)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},xs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sd,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Xf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Wn=new L,ji=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?gu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){mo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Rt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){mo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):od(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):cd(e,this.data.array)}},fh=new L,U0=new L,O0=new Ze,ai=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fh.subVectors(n,t).cross(U0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||O0.getNormalMatrix(e),s=this.coplanarPoint(fh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},B0=0,Xn=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Sa,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oh,this.blendDst=Bh,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zc,this.stencilZFail=Zc,this.stencilZPass=Zc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ha=class extends Xn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qr,Qa=new L,Xr=new L,jr=new L,Kr=new Me,eo=new Me,pm=new je,Ac=new L,to=new L,Ec=new L,jf=new Me,ph=new Me,Kf=new Me,vo=class extends an{constructor(e=new ha){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new yt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new xs(t,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new ji(n,3,0,!1)),qr.setAttribute("uv",new ji(n,2,3,!1))}this.geometry=qr,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&qe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xr.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),jr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xr.multiplyScalar(-jr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Rc(Ac.set(-.5,-.5,0),jr,a,Xr,s,r),Rc(to.set(.5,-.5,0),jr,a,Xr,s,r),Rc(Ec.set(.5,.5,0),jr,a,Xr,s,r),jf.set(0,0),ph.set(1,0),Kf.set(1,1);let o=e.ray.intersectTriangle(Ac,to,Ec,!1,Qa);if(o===null&&(Rc(to.set(-.5,.5,0),jr,a,Xr,s,r),ph.set(0,1),o=e.ray.intersectTriangle(Ac,Ec,to,!1,Qa),o===null))return;let c=e.ray.origin.distanceTo(Qa);c<e.near||c>e.far||t.push({distance:c,point:Qa.clone(),uv:ca.getInterpolation(Qa,Ac,to,Ec,jf,ph,Kf,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Rc(i,e,t,n,s,r){Kr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*Kr.x-s*Kr.y,eo.y=s*Kr.x+r*Kr.y):eo.copy(Kr),i.copy(e),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(pm)}var ps=new L,mh=new L,Cc=new L,Pc=new L,fr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ps.copy(this.origin).addScaledVector(this.direction,t),ps.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mh.copy(e).add(t).multiplyScalar(.5),Cc.copy(t).sub(e).normalize(),Pc.copy(this.origin).sub(mh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Cc),o=Pc.dot(this.direction),c=-Pc.dot(Cc),l=Pc.lengthSq(),u=Math.abs(1-a*a),d,h,f,p;if(u>0)if(d=a*c-o,h=a*o-c,p=r*u,d>=0)if(h>=-p)if(h<=p){let b=1/u;d*=b,h*=b,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=p?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(mh).addScaledVector(Cc,h),f}intersectSphere(e,t){if(e.radius<0)return null;ps.subVectors(e.center,this.origin);let n=ps.dot(this.direction),s=ps.dot(ps)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ps)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,y=n.z-a.z,M=Math.abs(c),T=Math.abs(l),S=Math.abs(u),x,w,I,R,F,B,U,V,$,O,P,W;if(M>=T&&M>=S?(I=c,B=d,$=p,W=g,c>=0?(x=l,w=u,R=h,F=f,U=b,V=m,O=v,P=y):(x=u,w=l,R=f,F=h,U=m,V=b,O=y,P=v)):T>=S?(I=l,B=h,$=b,W=v,l>=0?(x=u,w=c,R=f,F=d,U=m,V=p,O=y,P=g):(x=c,w=u,R=d,F=f,U=p,V=m,O=g,P=y)):(I=u,B=f,$=m,W=y,u>=0?(x=c,w=l,R=d,F=h,U=p,V=b,O=g,P=v):(x=l,w=c,R=h,F=d,U=b,V=p,O=v,P=g)),I===0)return null;let K=x/I,j=w/I,Q=1/I,fe=R-K*B,Ne=F-j*B,ee=U-K*$,de=V-j*$,ue=O-K*W,me=P-j*W,ge=ue*de-me*ee,Le=fe*me-Ne*ue,Se=ee*Ne-de*fe;if(s){if(ge<0||Le<0||Se<0)return null}else if((ge<0||Le<0||Se<0)&&(ge>0||Le>0||Se>0))return null;let ye=ge+Le+Se;if(ye===0)return null;let De=Q*(ge*B+Le*$+Se*W);return(ye>0?De<0:De>0)?null:this.at(De/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends Xn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yf=new je,ar=new fr,Ic=new Jn,Jf=new L,Lc=new L,Dc=new L,Nc=new L,$f=new L,Zf=new L,Qf=new L,Fc=new Me,Uc=new Me,Oc=new Me,gh=new ft,Bc=new ft,ep=new L,kc=new L,Xe=class extends an{constructor(e=new yt,t=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Bc.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=c[l];d!==0&&(gh.fromBufferAttribute(a[l],t),o?Bc.addScaledVector(gh,d):Bc.addScaledVector(gh.sub(n),d))}n.add(Bc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ic.copy(n.boundingSphere),Ic.applyMatrix4(r),ar.copy(e.ray).recast(e.near),!(Ic.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Ic,Jf)===null||ar.origin.distanceToSquared(Jf)>(e.far-e.near)**2))&&(Yf.copy(r).invert(),ar.copy(e.ray).applyMatrix4(Yf),!(n.boundingBox!==null&&ar.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ar)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){let S=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=zc(this,g,e,n,l,u,d,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=o.getX(m),y=o.getX(m+1),M=o.getX(m+2);s=zc(this,a,e,n,l,u,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=h.length;p<b;p++){let m=h[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=y;M<T;M+=3){let S=M,x=M+1,w=M+2;s=zc(this,g,e,n,l,u,d,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=m,y=m+1,M=m+2;s=zc(this,a,e,n,l,u,d,v,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function k0(i,e,t,n,s,r,a,o){let c;if(e.side===Cn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ji,o),c===null)return null;kc.copy(o),kc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(kc);return l<t.near||l>t.far?null:{distance:l,point:kc.clone(),object:i}}function zc(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Lc),i.getVertexAttribute("position",c,Dc),i.getVertexAttribute("position",l,Nc);let u=k0(i,e,t,n,Lc,Dc,Nc,ep);if(u){let d=new L;ca.getBarycoord(ep,Lc,Dc,Nc,d),s&&(i.getVertexAttribute("uv",o,Fc),i.getVertexAttribute("uv",c,Uc),i.getVertexAttribute("uv",l,Oc),u.uv=new Me().addScaledVector(Fc,d.x).addScaledVector(Uc,d.y).addScaledVector(Oc,d.z)),r&&(i.getVertexAttribute("uv1",o,Fc),i.getVertexAttribute("uv1",c,Uc),i.getVertexAttribute("uv1",l,Oc),u.uv1=new Me().addScaledVector(Fc,d.x).addScaledVector(Uc,d.y).addScaledVector(Oc,d.z)),a&&(i.getVertexAttribute("normal",o,$f),i.getVertexAttribute("normal",c,Zf),i.getVertexAttribute("normal",l,Qf),u.normal=new L().addScaledVector($f,d.x).addScaledVector(Zf,d.y).addScaledVector(Qf,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new L,materialIndex:0};ca.getNormal(Lc,Dc,Nc,h.normal),u.face=h,u.barycoord=d}return u}var no=new ft,tp=new ft,np=new ft,ip=new ft,io=new ft,Gc=new L,bh=new Jn,sp=new je,xh=new fr,_o=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Th,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new oi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingBox.expandByPoint(Gc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Jn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Gc),this.boundingSphere.expandByPoint(Gc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(s),e.ray.intersectsSphere(bh)!==!1&&(sp.copy(s).invert(),xh.copy(e.ray).applyMatrix4(sp),!(this.boundingBox!==null&&xh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(io.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,io),n.x=io.x,n.y=io.y,n.z=io.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Jp?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;tp.fromBufferAttribute(s.attributes.skinIndex,e),np.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(no.copy(t),t.set(0,0,0,0)):(no.set(t.x,t.y,t.z,1),t.set(0,0,0)),no.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=np.getComponent(r);if(a!==0){let o=tp.getComponent(r);ip.copy(no).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(ip,a)}}return t.isVector4&&(t.w=no.w),t.applyMatrix4(this.bindMatrixInverse)}},da=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},fa=class extends bn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Ht,u=Ht,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rp=new je,z0=new je,yo=class i{constructor(e=[],t=[]){this.uuid=Qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:z0;rp.multiplyMatrices(o,t[r]),rp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new fa(t,e,e,Si,Kn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new da),this.bones.push(a),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Ui=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Yr=new je,ap=new je,Vc=[],op=new oi,G0=new je,so=new Xe,ro=new Jn,pr=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,G0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),op.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(op)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Yr),ro.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(so.geometry=this.geometry,so.material=this.material,so.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(n),e.ray.intersectsSphere(ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yr),ap.multiplyMatrices(n,Yr),so.matrixWorld=ap,so.raycast(e,Vc);for(let a=0,o=Vc.length;a<o;a++){let c=Vc[a];c.instanceId=r,c.object=this,t.push(c)}Vc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,Nl,Kn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},or=new Jn,V0=new Me(.5,.5),Hc=new L,Gs=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],v=r[12],y=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,g-p,T-v).normalize(),s[1].setComponents(l+a,f+u,g+p,T+v).normalize(),s[2].setComponents(l+o,f+d,g+b,T+y).normalize(),s[3].setComponents(l-o,f-d,g-b,T-y).normalize(),n)s[4].setComponents(c,h,m,M).normalize(),s[5].setComponents(l-c,f-h,g-m,T-M).normalize();else if(s[4].setComponents(l-c,f-h,g-m,T-M).normalize(),t===vi)s[5].setComponents(l+c,f+h,g+m,T+M).normalize();else if(t===na)s[5].setComponents(c,h,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),or.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),or.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(or)}intersectsSprite(e){or.center.set(0,0,0);let t=V0.distanceTo(e.center);return or.radius=.7071067811865476+t,or.applyMatrix4(e.matrixWorld),this.intersectsSphere(or)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Hc.x=s.normal.x>0?e.max.x:e.min.x,Hc.y=s.normal.y>0?e.max.y:e.min.y,Hc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Hc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new je,ll=class i{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Gs),n[s].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Gs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var pa=class extends Xn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new L,hl=new L,lp=new je,ao=new fr,Wc=new Jn,vh=new L,up=new L,mr=class extends an{constructor(e=new yt,t=new pa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ul.fromBufferAttribute(t,s-1),hl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ul.distanceTo(hl);e.setAttribute("lineDistance",new et(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(s),Wc.radius+=r,e.ray.intersectsSphere(Wc)===!1)return;lp.copy(s).invert(),ao.copy(e.ray).applyMatrix4(lp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=u.getX(b),v=u.getX(b+1),y=qc(this,e,ao,c,g,v,b);y&&t.push(y)}if(this.isLineLoop){let b=u.getX(p-1),m=u.getX(f),g=qc(this,e,ao,c,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=qc(this,e,ao,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=qc(this,e,ao,c,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qc(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ul.fromBufferAttribute(o,s),hl.fromBufferAttribute(o,r),t.distanceSqToSegment(ul,hl,vh,up)>n)return;vh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(vh);if(!(l<e.near||l>e.far))return{distance:l,point:up.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var hp=new L,dp=new L,Mo=class extends mr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hp.fromBufferAttribute(t,s),dp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hp.distanceTo(dp);e.setAttribute("lineDistance",new et(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},So=class extends mr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},ma=class extends Xn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},fp=new je,Eh=new fr,Xc=new Jn,jc=new L,wo=class extends an{constructor(e=new yt,t=new ma){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(s),Xc.radius+=r,e.ray.intersectsSphere(Xc)===!1)return;fp.copy(s).invert(),Eh.copy(e.ray).applyMatrix4(fp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=h,b=f;p<b;p++){let m=l.getX(p);jc.fromBufferAttribute(d,m),pp(jc,m,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let p=h,b=f;p<b;p++)jc.fromBufferAttribute(d,p),pp(jc,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function pp(i,e,t,n,s,r,a){let o=Eh.distanceSqToPoint(i);if(o<t){let c=new L;Eh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var To=class extends bn{constructor(e=[],t=As,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vs=class extends bn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends bn{constructor(e,t,n=Bi,s,r,a,o=Ht,c=Ht,l,u=Xi,d=1){if(u!==Xi&&u!==Zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ra(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends vs{constructor(e,t=Bi,n=As,s,r,a=Ht,o=Ht,c,l=Xi){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kn=class i extends yt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2));function p(b,m,g,v,y,M,T,S,x,w,I){let R=M/x,F=T/w,B=M/2,U=T/2,V=S/2,$=x+1,O=w+1,P=0,W=0,K=new L;for(let j=0;j<O;j++){let Q=j*F-U;for(let fe=0;fe<$;fe++){let Ne=fe*R-B;K[b]=Ne*v,K[m]=Q*y,K[g]=V,l.push(K.x,K.y,K.z),K[b]=0,K[m]=0,K[g]=S>0?1:-1,u.push(K.x,K.y,K.z),d.push(fe/x),d.push(1-j/w),P+=1}}for(let j=0;j<w;j++)for(let Q=0;Q<x;Q++){let fe=h+Q+$*j,Ne=h+Q+$*(j+1),ee=h+(Q+1)+$*(j+1),de=h+(Q+1)+$*j;c.push(fe,Ne,de),c.push(Ne,ee,de),W+=6}o.addGroup(f,W,I),f+=W,h+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var li=class i extends yt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],p=0,b=[],m=n/2,g=0;v(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function v(){let M=new L,T=new L,S=0,x=(t-e)/n;for(let w=0;w<=r;w++){let I=[],R=w/r,F=R*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,V=U*c+o,$=Math.sin(V),O=Math.cos(V);T.x=F*$,T.y=-R*n+m,T.z=F*O,d.push(T.x,T.y,T.z),M.set($,x,O).normalize(),h.push(M.x,M.y,M.z),f.push(U,1-R),I.push(p++)}b.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let R=b[I][w],F=b[I+1][w],B=b[I+1][w+1],U=b[I][w+1];(e>0||I!==0)&&(u.push(R,F,U),S+=3),(t>0||I!==r-1)&&(u.push(F,B,U),S+=3)}l.addGroup(g,S,0),g+=S}function y(M){let T=p,S=new Me,x=new L,w=0,I=M===!0?e:t,R=M===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,m*R,0),h.push(0,R,0),f.push(.5,.5),p++;let F=p;for(let B=0;B<=s;B++){let V=B/s*c+o,$=Math.cos(V),O=Math.sin(V);x.x=I*O,x.y=m*R,x.z=I*$,d.push(x.x,x.y,x.z),h.push(0,R,0),S.x=$*.5+.5,S.y=O*.5*R+.5,f.push(S.x,S.y),p++}for(let B=0;B<s;B++){let U=T+B,V=F+B;M===!0?u.push(V,V+1,U):u.push(V+1,V,U),w+=3}l.addGroup(g,w,M===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ro=class i extends li{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,f=(a-u)/h;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,s=[],r=[],a=[],o=new L,c=new je;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(at(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(at(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Co=class extends yi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*u-f*d+this.aX,l=h*d+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dl=class extends Co{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,f*=u,s(a,o,h,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var mp=new L,gp=new L,_h=new ld,yh=new ld,Mh=new ld,Hs=class extends yi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new L){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(gp.subVectors(s[0],s[1]).add(s[0]),l=gp);let d=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(mp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=mp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(d),f),b=Math.pow(d.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(u),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),_h.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,p,b,m),yh.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,p,b,m),Mh.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(_h.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),yh.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Mh.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(_h.calc(c),yh.calc(c),Mh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function H0(i,e){let t=1-i;return t*t*e}function W0(i,e){return 2*(1-i)*i*e}function q0(i,e){return i*i*e}function uo(i,e,t,n){return H0(i,e)+W0(i,t)+q0(i,n)}function X0(i,e){let t=1-i;return t*t*t*e}function j0(i,e){let t=1-i;return 3*t*t*i*e}function K0(i,e){return 3*(1-i)*i*i*e}function Y0(i,e){return i*i*i*e}function ho(i,e,t,n,s){return X0(i,e)+j0(i,t)+K0(i,n)+Y0(i,s)}var fl=class extends yi{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pl=class extends yi{constructor(e=new L,t=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ho(e,s.x,r.x,a.x,o.x),ho(e,s.y,r.y,a.y,o.y),ho(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ml=class extends yi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gl=class extends yi{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends yi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends yi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y),uo(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xl=class extends yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(bp(o,c.x,l.x,u.x,d.x),bp(o,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},J0=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:Hs,CubicBezierCurve:fl,CubicBezierCurve3:pl,EllipseCurve:Co,LineCurve:ml,LineCurve3:gl,QuadraticBezierCurve:bl,QuadraticBezierCurve3:Po,SplineCurve:xl});var Io=class i extends yt{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=at(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,d=new L,h=new Me,f=new L,p=new L,b=new L,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(p)}for(let v=0;v<=t;v++){let y=n+v*u*s,M=Math.sin(y),T=Math.cos(y);for(let S=0;S<=e.length-1;S++){d.x=e[S].x*M,d.y=e[S].y,d.z=e[S].x*T,a.push(d.x,d.y,d.z),h.x=v/t,h.y=S/(e.length-1),o.push(h.x,h.y);let x=c[3*S+0]*M,w=c[3*S+1],I=c[3*S+0]*T;l.push(x,w,I)}}for(let v=0;v<t;v++)for(let y=0;y<e.length-1;y++){let M=y+v*e.length,T=M,S=M+e.length,x=M+e.length+1,w=M+1;r.push(T,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new et(a,3)),this.setAttribute("uv",new et(o,2)),this.setAttribute("normal",new et(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var zn=class i extends yt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],p=[],b=[],m=[];for(let g=0;g<u;g++){let v=g*h-a;for(let y=0;y<l;y++){let M=y*d-r;p.push(M,-v,0),b.push(0,0,1),m.push(y/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let y=v+l*g,M=v+l*(g+1),T=v+1+l*(g+1),S=v+1+l*g;f.push(y,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(b,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Oi=class i extends yt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new L,h=new L,f=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let v=[],y=g/n,M=a+y*o,T=e*Math.cos(M),S=Math.sqrt(e*e-T*T),x=0;g===0&&a===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let I=w/t,R=s+I*r;d.x=-S*Math.cos(R),d.y=T,d.z=S*Math.sin(R),p.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),m.push(I+x,1-y),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let y=u[g][v+1],M=u[g][v],T=u[g+1][v],S=u[g+1][v+1];(g!==0||a>0)&&f.push(y,M,S),(g!==n-1||c<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new et(p,3)),this.setAttribute("normal",new et(b,3)),this.setAttribute("uv",new et(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var gr=class i extends yt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],d=[],h=new L,f=new L,p=new L;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),u.push(p.x,p.y,p.z),d.push(g/s),d.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,v=(s+1)*(b-1)+m-1,y=(s+1)*(b-1)+m,M=(s+1)*b+m;c.push(g,v,M),c.push(v,y,M)}this.setIndex(c),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Lo=class i extends yt{constructor(e=new Po(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,c=new L,l=new Me,u=new L,d=[],h=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new et(d,3)),this.setAttribute("normal",new et(h,3)),this.setAttribute("uv",new et(f,2));function b(){for(let y=0;y<t;y++)m(y);m(r===!1?t:0),v(),g()}function m(y){u=e.getPointAt(y/t,u);let M=a.normals[y],T=a.binormals[y];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,w=Math.sin(x),I=-Math.cos(x);c.x=I*M.x+w*T.x,c.y=I*M.y+w*T.y,c.z=I*M.z+w*T.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,d.push(o.x,o.y,o.z)}}function g(){for(let y=1;y<=t;y++)for(let M=1;M<=s;M++){let T=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),x=(s+1)*y+M,w=(s+1)*(y-1)+M;p.push(T,S,w),p.push(S,x,w)}}function v(){for(let y=0;y<=t;y++)for(let M=0;M<=s;M++)l.x=y/t,l.y=M/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new J0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(xp(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(xp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Gn(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function xp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ud(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var xu={clone:Tr,merge:Gn},Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Xn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=Q0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=$0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Pe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},vl=class extends on{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nt=class extends Xn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jn=class extends Nt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _l=class extends Xn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yl=class extends Xn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function zs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function eb(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function vp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function tb(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ml=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cr,endingEnd:cr}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case lr:r=e,o=2*t-n;break;case fo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case lr:a=e,c=2*n-t;break;case fo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-h*m+2*h*b-h*p,v=(1+h)*m+(-1.5-2*h)*b+(-.5+h)*p+1,y=(-1-f)*m+(1.5+f)*b+.5*p,M=f*m-f*b;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+v*a[l+T]+y*a[c+T]+M*a[d+T];return r}},Do=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Sl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},wl=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*p;return r}let h=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],m=a[c+p],g=f*h+p*2,v=d[g],y=d[g+1],M=e*h+p*2,T=u[M],S=u[M+1],x=ib(n,t,v,T,s);r[p]=mm(x,b,y,S,m)}return r}};function mm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function nb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ib(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=mm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=nb(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var $n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zs(t,this.TimeBufferType),this.values=zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:zs(e.times,Array),values:zs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oo(e.settings)&&(n.settings={inTangents:zs(e.settings.inTangents,Array),outTangents:zs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new wl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ur:t=this.InterpolantFactoryMethodDiscrete;break;case hr:t=this.InterpolantFactoryMethodLinear;break;case $c:t=this.InterpolantFactoryMethodSmooth;break;case Ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return hr;case this.InterpolantFactoryMethodSmooth:return $c;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oo(this.settings)&&(_p(this.settings.inTangents,e),_p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oo(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(qe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){qe("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){qe("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&a0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){qe("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$c,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let p=0;p!==n;++p){let b=t[d+p];if(b!==t[h+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function _p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=hr;var _s=class extends $n{constructor(e,t,n){super(e,t,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=ur;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};No.prototype.ValueTypeName="color";var ys=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};ys.prototype.ValueTypeName="number";var Tl=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Dt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ms=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}};Ms.prototype.ValueTypeName="quaternion";Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends $n{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=ur;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ws=class extends $n{constructor(e,t,n,s){super(e,t,n,s)}};Ws.prototype.ValueTypeName="vector";var br=class{constructor(e="",t=-1,n=[],s=pu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Qi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(rb(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push($n.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=eb(c);c=vp(c,1,u),l=vp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ys(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function sb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ys;case"vector":case"vector2":case"vector3":case"vector4":return Ws;case"color":return No;case"quaternion":return Ms;case"bool":case"boolean":return _s;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=sb(i.type);if(i.times===void 0){let n=[],s=[];tb(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),oo(i.settings)&&(t.settings={inTangents:zs(i.settings.inTangents,Float32Array),outTangents:zs(i.settings.outTangents,Float32Array)}),t}var qi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ga=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],p=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vu=new ga,Yi=class{constructor(e){this.manager=e!==void 0?e:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yi.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms={},Rh=class extends Error{constructor(e,t){super(e),this.response=t}},ba=class extends Yi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=qi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ms[e]!==void 0){ms[e].push({onLoad:t,onProgress:n,onError:s});return}ms[e]=[],ms[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ms[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,p=f!==0,b=0,m=new ReadableStream({start(g){v();function v(){d.read().then(({done:y,value:M})=>{if(y)g.close();else{b+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let S=0,x=u.length;S<x;S++){let w=u[S];w.onProgress&&w.onProgress(T)}g.enqueue(M),v()}},y=>{g.error(y)})}}});return new Response(m)}else throw new Rh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{qi.add(`file:${e}`,l);let u=ms[e];delete ms[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ms[e];if(u===void 0)throw this.manager.itemError(e),l;delete ms[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Jr=new WeakMap,Al=class extends Yi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Jr.get(a);d===void 0&&(d=[],Jr.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=ia("img");function c(){u(),t&&t(this);let d=Jr.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}Jr.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),qi.remove(`image:${e}`);let h=Jr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onError&&p.onError(d)}Jr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),qi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var xr=class extends Yi{constructor(e){super(e)}load(e,t,n,s){let r=new bn,a=new Al(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},xa=class extends an{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Sh=new je,Sp=new L,wp=new L,va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),wp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===na||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Sh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kc=new L,Yc=new Dt,Wi=new L,Fo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kc,Yc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Yc,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Kc,Yc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kc,Yc,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new L,Tp=new Me,Ap=new Me,mn=class extends Fo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ks.x,ks.y).multiplyScalar(-e/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-e/ks.z)}getViewSize(e,t){return this.getViewBounds(e,Tp,Ap),t.subVectors(Ap,Tp)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ch=class extends va{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=dr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Uo=class extends xa{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Ch}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Ph=class extends va{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},vr=class extends xa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ph}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ws=class extends Fo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ih=class extends va{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qs=class extends xa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Ih}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ts=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Oo=class extends yt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var wh=new WeakMap,Bo=class extends Yi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=qi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{wh.has(a)===!0?(s&&s(wh.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return qi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),wh.set(c,l),qi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});qi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var $r=-90,Zr=1,_a=class extends an{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn($r,Zr,e,t);s.layers=this.layers,this.add(s);let r=new mn($r,Zr,e,t);r.layers=this.layers,this.add(r);let a=new mn($r,Zr,e,t);a.layers=this.layers,this.add(a);let o=new mn($r,Zr,e,t);o.layers=this.layers,this.add(o);let c=new mn($r,Zr,e,t);c.layers=this.layers,this.add(c);let l=new mn($r,Zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},El=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Rl=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){Dt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;Dt.multiplyQuaternionsFlat(e,a,e,t,e,n),Dt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},hd="\\[\\]\\.:\\/",ab=new RegExp("["+hd+"]","g"),dd="[^"+hd+"]",ob="[^"+hd.replace("\\.","")+"]",cb=/((?:WC+[\/:])*)/.source.replace("WC",dd),lb=/(WCOD+)?/.source.replace("WCOD",ob),ub=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dd),hb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dd),db=new RegExp("^"+cb+lb+ub+hb+"$"),fb=["material","materials","bones","map"],Jc=["__proto__","constructor","prototype"],Lh=class{constructor(e,t,n){let s=n||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ft=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ab,"")}static parseTrackName(e){let t=db.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jc.includes(n)||Jc.includes(t.objectIndex)||Jc.includes(s)||Jc.includes(r)){qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;qe("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Lh;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Cl=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:cr,endingEnd:cr};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Zp,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case em:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case pu:default:for(let u=0,d=c.length;u!==d;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Qp;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===$p){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=lr,s.endingEnd=lr):(e?s.endingStart=this.zeroSlopeAtStart?lr:cr:s.endingStart=fo,t?s.endingEnd=this.zeroSlopeAtEnd?lr:cr:s.endingEnd=fo),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},pb=new Float32Array(1),ya=class extends Fi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l.get(c);u===void 0&&(u=new Map,l.set(c,u));for(let d=0;d!==r;++d){let h=s[d],f=h.name,p=u.get(f);if(p!==void 0)++p.referenceCount,a[d]=p;else{if(p=a[d],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}let b=t&&t._propertyBindings[d].binding.parsedPath;p=new Rl(Ft.create(n,f,b),h.ValueTypeName,h.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),a[d]=p}o[d].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let d=o.actionByRoot,h=(e._localRoot||this._root).uuid;d.delete(h),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Do(new Float32Array(2),new Float32Array(2),1,pb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?br.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=pu),c!==void 0){let d=c.actionByRoot.get(r);if(d!==void 0&&d.blendMode===n)return d;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new Cl(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?br.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,d=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,d._cacheIndex=u,t[u]=d,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var Dh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function fd(i,e,t,n){let s=mb(n);switch(t){case Zh:return i*e;case Nl:return i*e/s.components*s.byteLength;case Fl:return i*e/s.components*s.byteLength;case js:return i*e*2/s.components*s.byteLength;case Ul:return i*e*2/s.components*s.byteLength;case Qh:return i*e*3/s.components*s.byteLength;case Si:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case zl:return Math.max(i,8)*Math.max(e,8)/2;case Vl:case Hl:case ql:case Xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Xo:case jl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case cu:case lu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case hu:case du:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jo:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function mb(i){switch(i){case Zn:case Kh:return{byteLength:1,components:1};case Ta:case Yh:case Pn:return{byteLength:2,components:1};case Ll:case Dl:return{byteLength:2,components:4};case Bi:case Il:case Kn:return{byteLength:4,components:1};case Jh:case $h:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Om(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function bb(i){let e=new WeakMap;function t(c,l){let u=c.array,d=c.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,d),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let p=1;p<h.length;p++){let b=h[f],m=h[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,h[f]=m)}h.length=f+1;for(let p=0,b=h.length;p<b;p++){let m=h[p];i.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vb=`#ifdef USE_ALPHAHASH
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
#endif`,_b=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wb=`#ifdef USE_AOMAP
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
#endif`,Tb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ab=`#ifdef USE_BATCHING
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
#endif`,Eb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,Lb=`#ifdef USE_BUMPMAP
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
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Gb=`#define PI 3.141592653589793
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
} // validated`,Vb=`vec3 transformedNormal = objectNormal;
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
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,qb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yb=`#ifdef USE_ENVMAP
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
#endif`,Jb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qb=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ix=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sx=`#ifdef USE_GRADIENTMAP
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
}`,rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lx=`#ifdef USE_ANISOTROPY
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
#endif`,ux=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,px=`PhysicalMaterial material;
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
#endif`,mx=`uniform sampler2D dfgLUT;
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
}`,gx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,xx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,_x=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Tx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ex=`#if defined( USE_POINTS_UV )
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
#endif`,Rx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Px=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ix=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dx=`#ifdef USE_MORPHTARGETS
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
#endif`,Nx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ux=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zx=`#ifdef USE_NORMALMAP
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
#endif`,Gx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$x=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nv=`float getShadowMask() {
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
}`,iv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sv=`#ifdef USE_SKINNING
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
#endif`,rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,av=`#ifdef USE_SKINNING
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
#endif`,ov=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,uv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hv=`#ifdef USE_TRANSMISSION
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
#endif`,dv=`#ifdef USE_TRANSMISSION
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
#endif`,fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xv=`uniform sampler2D t2D;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform float backgroundBlurriness;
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sv=`#include <common>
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
}`,wv=`#if DEPTH_PACKING == 3200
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
}`,Tv=`#define DISTANCE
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
}`,Av=`#define DISTANCE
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`uniform float scale;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Lv=`uniform vec3 diffuse;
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
}`,Dv=`#define LAMBERT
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
}`,Nv=`#define LAMBERT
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
}`,Fv=`#define MATCAP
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
}`,Uv=`#define MATCAP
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
}`,Ov=`#define NORMAL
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
}`,Bv=`#define NORMAL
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
}`,kv=`#define PHONG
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
}`,zv=`#define PHONG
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
}`,Gv=`#define STANDARD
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
}`,Vv=`#define STANDARD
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
}`,Hv=`#define TOON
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
}`,Wv=`#define TOON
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
}`,qv=`uniform float size;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,jv=`#include <common>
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
}`,Kv=`uniform vec3 color;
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
}`,Yv=`uniform float rotation;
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
}`,Jv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:xb,alphahash_pars_fragment:vb,alphamap_fragment:_b,alphamap_pars_fragment:yb,alphatest_fragment:Mb,alphatest_pars_fragment:Sb,aomap_fragment:wb,aomap_pars_fragment:Tb,batching_pars_vertex:Ab,batching_vertex:Eb,begin_vertex:Rb,beginnormal_vertex:Cb,bsdfs:Pb,iridescence_fragment:Ib,bumpmap_pars_fragment:Lb,clipping_planes_fragment:Db,clipping_planes_pars_fragment:Nb,clipping_planes_pars_vertex:Fb,clipping_planes_vertex:Ub,color_fragment:Ob,color_pars_fragment:Bb,color_pars_vertex:kb,color_vertex:zb,common:Gb,defaultnormal_vertex:Vb,displacementmap_pars_vertex:Hb,displacementmap_vertex:Wb,emissivemap_fragment:qb,emissivemap_pars_fragment:Xb,colorspace_fragment:jb,colorspace_pars_fragment:Kb,envmap_fragment:Yb,envmap_common_pars_fragment:Jb,envmap_pars_fragment:$b,envmap_pars_vertex:Zb,envmap_physical_pars_fragment:lx,envmap_vertex:Qb,fog_vertex:ex,fog_pars_vertex:tx,fog_fragment:nx,fog_pars_fragment:ix,gradientmap_pars_fragment:sx,lightmap_pars_fragment:rx,lights_lambert_fragment:ax,lights_lambert_pars_fragment:ox,lights_pars_begin:cx,lights_toon_fragment:ux,lights_toon_pars_fragment:hx,lights_phong_fragment:dx,lights_phong_pars_fragment:fx,lights_physical_fragment:px,lights_physical_pars_fragment:mx,lights_fragment_begin:gx,lights_fragment_maps:bx,lights_fragment_end:xx,lightprobes_pars_fragment:vx,logdepthbuf_fragment:_x,logdepthbuf_pars_fragment:yx,logdepthbuf_pars_vertex:Mx,logdepthbuf_vertex:Sx,map_fragment:wx,map_pars_fragment:Tx,map_particle_fragment:Ax,map_particle_pars_fragment:Ex,metalnessmap_fragment:Rx,metalnessmap_pars_fragment:Cx,morphinstance_vertex:Px,morphcolor_vertex:Ix,morphnormal_vertex:Lx,morphtarget_pars_vertex:Dx,morphtarget_vertex:Nx,normal_fragment_begin:Fx,normal_fragment_maps:Ux,normal_pars_fragment:Ox,normal_pars_vertex:Bx,normal_vertex:kx,normalmap_pars_fragment:zx,clearcoat_normal_fragment_begin:Gx,clearcoat_normal_fragment_maps:Vx,clearcoat_pars_fragment:Hx,iridescence_pars_fragment:Wx,opaque_fragment:qx,packing:Xx,premultiplied_alpha_fragment:jx,project_vertex:Kx,dithering_fragment:Yx,dithering_pars_fragment:Jx,roughnessmap_fragment:$x,roughnessmap_pars_fragment:Zx,shadowmap_pars_fragment:Qx,shadowmap_pars_vertex:ev,shadowmap_vertex:tv,shadowmask_pars_fragment:nv,skinbase_vertex:iv,skinning_pars_vertex:sv,skinning_vertex:rv,skinnormal_vertex:av,specularmap_fragment:ov,specularmap_pars_fragment:cv,tonemapping_fragment:lv,tonemapping_pars_fragment:uv,transmission_fragment:hv,transmission_pars_fragment:dv,uv_pars_fragment:fv,uv_pars_vertex:pv,uv_vertex:mv,worldpos_vertex:gv,background_vert:bv,background_frag:xv,backgroundCube_vert:vv,backgroundCube_frag:_v,cube_vert:yv,cube_frag:Mv,depth_vert:Sv,depth_frag:wv,distance_vert:Tv,distance_frag:Av,equirect_vert:Ev,equirect_frag:Rv,linedashed_vert:Cv,linedashed_frag:Pv,meshbasic_vert:Iv,meshbasic_frag:Lv,meshlambert_vert:Dv,meshlambert_frag:Nv,meshmatcap_vert:Fv,meshmatcap_frag:Uv,meshnormal_vert:Ov,meshnormal_frag:Bv,meshphong_vert:kv,meshphong_frag:zv,meshphysical_vert:Gv,meshphysical_frag:Vv,meshtoon_vert:Hv,meshtoon_frag:Wv,points_vert:qv,points_frag:Xv,shadow_vert:jv,shadow_frag:Kv,sprite_vert:Yv,sprite_frag:Jv},Zo=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new To(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Cn,blending:yr});r.uniforms.tEquirect.value=t;let a=new Xe(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=gn),new _a(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Mu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _a(1,10,null),this._boxMesh=new Xe(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===As||e.mapping===Xs?(this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Su(i,e,t){return new Zo(i,{minFilter:$i,generateMipmaps:e,type:Pn,colorSpace:Rn,depthBuffer:t})}function Ca(i,e,t){return new on({name:i,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:Cn,blending:yr,depthTest:!1,depthWrite:!1})}function gm(i){return Ca(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bm(i){return Ca(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $v=256,xm=256,Zv=512,gd=class{constructor(e){this._cubeMapGenerator=new Mu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Yo(6/r),16),$v),o=Math.min(2*a,xm),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Su(a,!1,!1),n.texture.minFilter=gn);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qv());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===As||e.mapping===Xs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Yo(s),xm),Zv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Su(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qv(){return Ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},ts={basic:{uniforms:Gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Gn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Gn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Gn([Re.points,Re.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Gn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Gn([Re.common,Re.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Gn([Re.sprite,Re.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:Gn([Re.common,Re.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:Gn([Re.lights,Re.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};ts.physical={uniforms:Gn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var _u={r:0,b:0,g:0},e_=new je,Bm=new Ze;Bm.set(-1,0,0,0,1,0,0,0,1);function t_(i,e,t,n,s,r){let a=new Pe(0),o=s===!0?0:1,c,l,u=null,d=0,h=null,f=new WeakMap,p=null;function b(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===As||x===Xs||x===Sr||x===zo)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let w=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new gd(i)),x.renderTarget=p.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(T){let S=!1,x=b(T);x===null?y(a,o):x&&x.isColor&&(y(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,S){let x=b(S);x&&x.isCubeTexture?(l===void 0&&(l=new Xe(new kn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Tr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e_.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Bm),l.material.toneMapped=lt.getTransfer(x.colorSpace)!==Et,(u!==x||d!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Xe(new zn(2,2),new on({name:"BackgroundMaterial",uniforms:Tr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=lt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,h=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function y(T,S){T.getRGB(_u,ud(i)),t.buffers.color.setClear(_u.r,_u.g,_u.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,y(a,o)},render:g,addToRenderList:v,dispose:M}}function n_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(F,B,U,V,$){let O=!1,P=d(F,V,U,B);r!==P&&(r=P,l(r.object)),O=f(F,V,U,$),O&&p(F,V,U,$),$!==null&&e.update($,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(F,B,U,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function d(F,B,U,V){let $=V.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let P=F.isInstancedMesh===!0?F.id:0,W=O[P];W===void 0&&(W={},O[P]=W);let K=W[U.id];K===void 0&&(K={},W[U.id]=K);let j=K[$];return j===void 0&&(j=h(c()),K[$]=j),j}function h(F){let B=[],U=[],V=[];for(let $=0;$<t;$++)B[$]=0,U[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:V,object:F,attributes:{},index:null}}function f(F,B,U,V){let $=r.attributes,O=B.attributes,P=0,W=U.getAttributes();for(let K in W)if(W[K].location>=0){let Q=$[K],fe=O[K];if(fe===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),Q===void 0||Q.attribute!==fe||fe&&Q.data!==fe.data)return!0;P++}return r.attributesNum!==P||r.index!==V}function p(F,B,U,V){let $={},O=B.attributes,P=0,W=U.getAttributes();for(let K in W)if(W[K].location>=0){let Q=O[K];Q===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(Q=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(Q=F.instanceColor));let fe={};fe.attribute=Q,Q&&Q.data&&(fe.data=Q.data),$[K]=fe,P++}r.attributes=$,r.attributesNum=P,r.index=V}function b(){let F=r.newAttributes;for(let B=0,U=F.length;B<U;B++)F[B]=0}function m(F){g(F,0)}function g(F,B){let U=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;U[F]=1,V[F]===0&&(i.enableVertexAttribArray(F),V[F]=1),$[F]!==B&&(i.vertexAttribDivisor(F,B),$[F]=B)}function v(){let F=r.newAttributes,B=r.enabledAttributes;for(let U=0,V=B.length;U<V;U++)B[U]!==F[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function y(F,B,U,V,$,O,P){P===!0?i.vertexAttribIPointer(F,B,U,$,O):i.vertexAttribPointer(F,B,U,V,$,O)}function M(F,B,U,V){b();let $=V.attributes,O=U.getAttributes(),P=B.defaultAttributeValues;for(let W in O){let K=O[W];if(K.location>=0){let j=$[W];if(j===void 0&&(W==="instanceMatrix"&&F.instanceMatrix&&(j=F.instanceMatrix),W==="instanceColor"&&F.instanceColor&&(j=F.instanceColor)),j!==void 0){let Q=j.normalized,fe=j.itemSize,Ne=e.get(j);if(Ne===void 0)continue;let ee=Ne.buffer,de=Ne.type,ue=Ne.bytesPerElement,me=de===i.INT||de===i.UNSIGNED_INT||j.gpuType===Il;if(j.isInterleavedBufferAttribute){let ge=j.data,Le=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Se=j.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let ye=0;ye<K.locationSize;ye++)g(K.location+ye,ge.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let ye=0;ye<K.locationSize;ye++)m(K.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ye=0;ye<K.locationSize;ye++)y(K.location+ye,fe/K.locationSize,de,Q,Le*ue,(Se+fe/K.locationSize*ye)*ue,me)}else{if(j.isInstancedBufferAttribute){for(let ge=0;ge<K.locationSize;ge++)g(K.location+ge,j.meshPerAttribute);F.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ge=0;ge<K.locationSize;ge++)m(K.location+ge);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ge=0;ge<K.locationSize;ge++)y(K.location+ge,fe/K.locationSize,de,Q,fe*ue,fe/K.locationSize*ge*ue,me)}}else if(P!==void 0){let Q=P[W];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(K.location,Q);break;case 3:i.vertexAttrib3fv(K.location,Q);break;case 4:i.vertexAttrib4fv(K.location,Q);break;default:i.vertexAttrib1fv(K.location,Q)}}}}v()}function T(){I();for(let F in n){let B=n[F];for(let U in B){let V=B[U];for(let $ in V){let O=V[$];for(let P in O)u(O[P].object),delete O[P];delete V[$]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let U in B){let V=B[U];for(let $ in V){let O=V[$];for(let P in O)u(O[P].object),delete O[P];delete V[$]}}delete n[F.id]}function x(F){for(let B in n){let U=n[B];for(let V in U){let $=U[V];if($[F.id]===void 0)continue;let O=$[F.id];for(let P in O)u(O[P].object),delete O[P];delete $[F.id]}}}function w(F){for(let B in n){let U=n[B],V=F.isInstancedMesh===!0?F.id:0,$=U[V];if($!==void 0){for(let O in $){let P=$[O];for(let W in P)u(P[W].object),delete P[W];delete $[O]}delete U[V],Object.keys(U).length===0&&delete n[B]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function i_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Si&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Zn&&x!==Kn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,maxSamples:T,samples:S}}function r_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let p=d.clippingPlanes,b=d.clipIntersection,m=d.clipShadows,g=i.get(d);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,y=v*4,M=g.clippingState||null;c.value=M,M=u(p,h,y,f);for(let T=0;T!==y;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,p){let b=d!==null?d.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let g=f+b*4,v=h.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let y=0,M=f;y!==b;++y,M+=4)a.copy(d[y]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var vm=256,a_=3,o_=20,km=256,zm=16,c_=3,l_=new L,u_=new Pe,Ra=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=l_}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(u_));let m=new _a(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(vm,Yo(e))}_fromTexture(e,t){e.mapping===As||e.mapping===Xs?this._setSize(e.image.length===0?vm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Su(e,!1,!1),n=Math.log2(e)-a_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Su(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=h_(),this._integrationMaterial=d_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/zm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-c_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(km*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function h_(){return Ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${km}u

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
	`)}function d_(){return Ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zm}},`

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
	`)}function f_(){return Ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o_}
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
	`)}function p_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Sr||f===zo)if(e.has(h)){let p=e.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let b=new Zo(p.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,p=f===Sr||f===zo,b=f===As||f===Xs;if(p||b){let m=t.get(h),g=m!==void 0?m.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return n===null&&(n=new Ra(i)),m=p?n.fromEquirectangular(h,m):n.fromCubemap(h,m),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),m.texture;if(m!==void 0)return m.texture;{let v=h.image;return p&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new Ra(i)),m=p?n.fromEquirectangular(h):n.fromCubemap(h),m.texture.pmremVersion=h.pmremVersion,t.set(h,m),h.addEventListener("dispose",u),m.texture):null}}}return h}function o(h,f){return f===Sr?h.mapping=As:f===zo&&(h.mapping=Xs),h}function c(h){let f=0,p=6;for(let b=0;b<p;b++)h[b]!==void 0&&f++;return f===p}function l(h){let f=h.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function m_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function g_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function d(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,y=m.count>=65535?ua:la,M=new y(Math.ceil(v/3)*6,1),T=M.array;if(b!==null){let x=b.array;g=b.version;for(let w=0,I=0;w<v;w+=3){let R=x[w+0],F=x[w+1],B=x[w+2];T[I++]=R,T[I++]=F,T[I++]=F,T[I++]=B,T[I++]=B,T[I++]=R}}else{g=m.version;for(let x=0,w=0;x<v;x+=3){let I=x+0,R=x+1,F=x+2;T[w++]=I,T[w++]=R,T[w++]=R,T[w++]=F,T[w++]=F,T[w++]=I}}M.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function h(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function b_(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let b=0;for(let m=0;m<f;m++)b+=h[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function x_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:qe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function v_(i,e,t){let n=new WeakMap,s=new ft;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),b===!0&&(y=3);let M=o.attributes.position.count*y,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*d),x=new go(S,M,T,d);x.type=Kn,x.needsUpdate=!0;let w=y*4;for(let R=0;R<d;R++){let F=m[R],B=g[R],U=v[R],V=M*T*4*R;for(let $=0;$<F.count;$++){let O=$*w;f===!0&&(s.fromBufferAttribute(F,$),S[V+O+0]=s.x,S[V+O+1]=s.y,S[V+O+2]=s.z,S[V+O+3]=0),p===!0&&(s.fromBufferAttribute(B,$),S[V+O+4]=s.x,S[V+O+5]=s.y,S[V+O+6]=s.z,S[V+O+7]=0),b===!0&&(s.fromBufferAttribute(U,$),S[V+O+8]=s.x,S[V+O+9]=s.y,S[V+O+10]=s.z,S[V+O+11]=U.itemSize===4?s.w:1)}}h={count:d,texture:x,size:new Me(M,T)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function __(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var y_={[zh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Hh]:"ACES_FILMIC_TONE_MAPPING",[qh]:"AGX_TONE_MAPPING",[Xh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function M_(i,e,t,n,s,r){let a=new xn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new yt;u.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new et([0,2,0,0,2,0],2));let d=new vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Xe(u,d),f=new ws(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,v=null,y=[],M=!1,T=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),c!==null&&c.setSize(S,x);for(let w=0;w<y.length;w++){let I=y[w];I.setSize&&I.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,w=a.height;y.length>0&&o===null&&(o=new xn(x,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),c=new xn(x,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&y.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new vs(x,w),r===!0&&(l.format=Zi,l.type=wr)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<y.length;R++){let F=y[R];F.setSize&&F.setSize(x,w),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(S,x){if(m||S.toneMapping===Mi&&y.length===0)return!1;if(v=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Mi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),w=(x-T)/1e3;T=x;let I=a,R=o;for(let F=0;F<y.length;F++){let B=y[F];B.enabled!==!1&&(B.render(S,R,I,w),B.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,d.defines={},lt.getTransfer(p)===Et&&(d.defines.SRGB_TRANSFER="");let F=y_[b];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(v),S.render(h,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Gm=new bn,Vm=new vs(1,1),Hm=new Ao(1),Wm=new go,qm=new cl,Xm=new To,_m=[],ym=[],Mm=new Float32Array(16),Sm=new Float32Array(9),wm=new Float32Array(4);function Pa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function _n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tu(i,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function S_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),_n(t,e)}}function T_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),_n(t,e)}}function A_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),_n(t,e)}}function E_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;wm.set(n),i.uniformMatrix2fv(this.addr,!1,wm),_n(t,n)}}function R_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;Sm.set(n),i.uniformMatrix3fv(this.addr,!1,Sm),_n(t,n)}}function C_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,n))return;Mm.set(n),i.uniformMatrix4fv(this.addr,!1,Mm),_n(t,n)}}function P_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function I_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),_n(t,e)}}function L_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),_n(t,e)}}function D_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),_n(t,e)}}function N_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function F_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),_n(t,e)}}function U_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),_n(t,e)}}function O_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),_n(t,e)}}function Au(i){return i.version===0&&(i.compareFunction=id,i.needsUpdate=!0),i}function B_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Au(Vm):r=Gm,t.setTexture2D(e||r,s)}function k_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||qm,s)}function z_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Au(Hm):r=Xm,t.setTextureCube(e||r,s)}function G_(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wm,s)}function V_(i){switch(i){case 5126:return S_;case 35664:return w_;case 35665:return T_;case 35666:return A_;case 35674:return E_;case 35675:return R_;case 35676:return C_;case 5124:case 35670:return P_;case 35667:case 35671:return I_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return F_;case 36295:return U_;case 36296:return O_;case 35678:case 36198:case 36298:case 36306:case 35682:return B_;case 35679:case 36299:case 36307:return k_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return G_}}function H_(i,e){i.uniform1fv(this.addr,e)}function W_(i,e){let t=Pa(e,this.size,2);i.uniform2fv(this.addr,t)}function q_(i,e){let t=Pa(e,this.size,3);i.uniform3fv(this.addr,t)}function X_(i,e){let t=Pa(e,this.size,4);i.uniform4fv(this.addr,t)}function j_(i,e){let t=Pa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function K_(i,e){let t=Pa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y_(i,e){let t=Pa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J_(i,e){i.uniform1iv(this.addr,e)}function $_(i,e){i.uniform2iv(this.addr,e)}function Z_(i,e){i.uniform3iv(this.addr,e)}function Q_(i,e){i.uniform4iv(this.addr,e)}function ey(i,e){i.uniform1uiv(this.addr,e)}function ty(i,e){i.uniform2uiv(this.addr,e)}function ny(i,e){i.uniform3uiv(this.addr,e)}function iy(i,e){i.uniform4uiv(this.addr,e)}function sy(i,e,t){let n=this.cache,s=e.length,r=Tu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Au(Vm):a=Gm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ry(i,e,t){let n=this.cache,s=e.length,r=Tu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||qm,r[a])}function ay(i,e,t){let n=this.cache,s=e.length,r=Tu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Au(Hm):a=Xm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function oy(i,e,t){let n=this.cache,s=e.length,r=Tu(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),_n(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Wm,r[a])}function cy(i){switch(i){case 5126:return H_;case 35664:return W_;case 35665:return q_;case 35666:return X_;case 35674:return j_;case 35675:return K_;case 35676:return Y_;case 5124:case 35670:return J_;case 35667:case 35671:return $_;case 35668:case 35672:return Z_;case 35669:case 35673:return Q_;case 5125:return ey;case 36294:return ty;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}var bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V_(t.type)}},xd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cy(t.type)}},vd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},pd=/(\w+)(\])?(\[|\.)?/g;function Tm(i,e){i.seq.push(e),i.map[e.id]=e}function ly(i,e,t){let n=i.name,s=n.length;for(pd.lastIndex=0;;){let r=pd.exec(n),a=pd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Tm(t,l===void 0?new bd(o,i,e):new xd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new vd(o),Tm(t,d)),t=d}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);ly(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Am(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var uy=37297,hy=0;function dy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Em=new Ze;function fy(i){lt._getMatrix(Em,lt.workingColorSpace,i);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(i)){case po:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dy(i.getShaderSource(e),o)}else return r}function py(i,e){let t=fy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var my={[zh]:"Linear",[Gh]:"Reinhard",[Vh]:"Cineon",[Hh]:"ACESFilmic",[qh]:"AgX",[Xh]:"Neutral",[Wh]:"Custom"};function gy(i,e){let t=my[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var yu=new L;function by(){lt.getLuminanceCoefficients(yu);let i=yu.x.toFixed(4),e=yu.y.toFixed(4),t=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function vy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _y(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $o(i){return i!==""}function Cm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pm(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(i){return i.replace(yy,My)}function My(i,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _d(t)}var Sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Im(i){return i.replace(Sy,wy)}function wy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Lm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ty={[_r]:"SHADOWMAP_TYPE_PCF",[Ma]:"SHADOWMAP_TYPE_VSM"};function Ay(i){return Ty[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ey={[Xs]:"ENVMAP_MODE_REFRACTION"};function Ry(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ey[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cy={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Kp]:"ENVMAP_BLENDING_MIX",[Yp]:"ENVMAP_BLENDING_ADD"};function Py(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cy[i.combine]||"ENVMAP_BLENDING_NONE"}function Iy(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Ay(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ry(t),d=Py(t),h=xy(t),f=vy(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter($o).join(`
`),m.length>0&&(m+=`
`)):(b=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),m=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Mi?gy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,py("linearToOutputTexel",t.outputColorSpace),by(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),a=_d(a),a=Cm(a,t),a=Pm(a,t),o=_d(o),o=Cm(o,t),o=Pm(o,t),a=Im(a),o=Im(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+b+a,y=g+m+o,M=Am(s,s.VERTEX_SHADER,v),T=Am(s,s.FRAGMENT_SHADER,y);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(T)||"",V=F.trim(),$=B.trim(),O=U.trim(),P=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let K=Rm(s,M,"vertex"),j=Rm(s,T,"fragment");qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+K+`
`+j)}else V!==""?ke("WebGLProgram: Program Info Log:",V):($===""||O==="")&&(W=!1);W&&(R.diagnostics={runnable:P,programLog:V,vertexShader:{log:$,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new Ea(s,p),w=_y(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,uy)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var Ly=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Md(e),t.set(e,n)),n}},Md=class{constructor(e){this.id=Ly++,this.code=e,this.usedTimes=0}};function Dy(i){return i===js||i===Xo||i===jo}function Ny(i,e,t,n,s,r){let a=new bo,o=new yd,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,I,R,F,B){let U=R.fog,V=F.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||$,O),W=h[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let j=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Q=j!==void 0?j.length:0,fe=0;V.morphAttributes.position!==void 0&&(fe=1),V.morphAttributes.normal!==void 0&&(fe=2),V.morphAttributes.color!==void 0&&(fe=3);let Ne,ee,de,ue;if(W){let be=ts[W];Ne=be.vertexShader,ee=be.fragmentShader}else{Ne=x.vertexShader,ee=x.fragmentShader;let be=o.getVertexShaderStage(x),Ie=o.getFragmentShaderStage(x);o.update(x,be,Ie),de=be.id,ue=Ie.id}let me=i.getRenderTarget(),ge=i.state.buffers.depth.getReversed(),Le=F.isInstancedMesh===!0,Se=F.isBatchedMesh===!0,ye=!!x.map,De=!!x.matcap,We=!!P,Je=We&&P.isPMREMTexture===!0,kt=!!x.aoMap,zt=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,Tn=!!x.displacementMap,Lt=!!x.emissiveMap,yn=!!x.metalnessMap,ln=!!x.roughnessMap,Ut=x.anisotropy>0,z=x.clearcoat>0,An=x.diffuseRoughness>0,Tt=x.dispersion>0,nt=x.retroreflectivity>0,_e=x.iridescence>0,Ot=x.sheen>0,D=x.transmission>0,re=Ut&&!!x.anisotropyMap,A=z&&!!x.clearcoatMap,_=z&&!!x.clearcoatNormalMap,N=z&&!!x.clearcoatRoughnessMap,q=An&&!!x.diffuseRoughnessMap,H=_e&&!!x.iridescenceMap,X=_e&&!!x.iridescenceThicknessMap,te=Ot&&!!x.sheenColorMap,G=Ot&&!!x.sheenRoughnessMap,J=!!x.specularMap,ae=!!x.specularColorMap,xe=!!x.specularIntensityMap,C=D&&!!x.transmissionMap,se=D&&!!x.thicknessMap,oe=!!x.gradientMap,le=!!x.alphaMap,pe=x.alphaTest>0,ve=!!x.alphaHash,Ee=!!x.extensions,he=Mi;x.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(he=i.toneMapping);let ze=Je?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,we={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:Ne,fragmentShader:ee,defines:x.defines,customVertexShaderID:de,customFragmentShaderID:ue,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:Se,batchingColor:Se&&F._colorsTexture!==null,instancing:Le,instancingColor:Le&&F.instanceColor!==null,instancingMorph:Le&&F.morphTexture!==null,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:De,envMap:We,envMapMode:We&&P.mapping,envMapPMREM:Je,envMapMaxLod:Je?ze.length-1:null,envMapSize:Je?ze[0].width:null,aoMap:kt,lightMap:zt,bumpMap:Yt,normalMap:vt,displacementMap:Tn,emissiveMap:Lt,normalMapObjectSpace:vt&&x.normalMapType===nm,normalMapTangentSpace:vt&&x.normalMapType===mu,packedNormalMap:vt&&x.normalMapType===mu&&Dy(x.normalMap.format),metalnessMap:yn,roughnessMap:ln,anisotropy:Ut,anisotropyMap:re,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:N,diffuseRoughness:An,diffuseRoughnessMap:q,dispersion:Tt,retroreflection:nt,iridescence:_e,iridescenceMap:H,iridescenceThicknessMap:X,sheen:Ot,sheenColorMap:te,sheenRoughnessMap:G,specularMap:J,specularColorMap:ae,specularIntensityMap:xe,transmission:D,transmissionMap:C,thicknessMap:se,gradientMap:oe,opaque:x.transparent===!1&&x.blending===Sa&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:pe,alphaHash:ve,combine:x.combine,mapUv:ye&&f(x.map.channel),aoMapUv:kt&&f(x.aoMap.channel),lightMapUv:zt&&f(x.lightMap.channel),bumpMapUv:Yt&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:Tn&&f(x.displacementMap.channel),emissiveMapUv:Lt&&f(x.emissiveMap.channel),metalnessMapUv:yn&&f(x.metalnessMap.channel),roughnessMapUv:ln&&f(x.roughnessMap.channel),anisotropyMapUv:re&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:q&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:H&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:X&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:te&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:G&&f(x.sheenRoughnessMap.channel),specularMapUv:J&&f(x.specularMap.channel),specularColorMapUv:ae&&f(x.specularColorMap.channel),specularIntensityMapUv:xe&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:se&&f(x.thicknessMap.channel),alphaMapUv:le&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(vt||Ut),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(ye||le),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ge,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&lt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:Lt&&x.emissiveMap.isVideoTexture===!0&&lt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Wt,flipSided:x.side===Cn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ee&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&x.extensions.multiDraw===!0||Se)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=c.has(1),we.vertexUv2s=c.has(2),we.vertexUv3s=c.has(3),c.clear(),we}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=h[x.type],I;if(w){let R=ts[w];I=xu.clone(R.uniforms)}else I=x.uniforms;return I}function y(x,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new Iy(i,w,x,s),l.push(I),u.set(w,I)),I}function M(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:y,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:S}}function Fy(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Uy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Dm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,p,b,m,g){let v=i[e];return v===void 0?(v={id:h.id,object:h,geometry:f,material:p,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:m,group:g},i[e]=v):(v.id=h.id,v.object=h,v.geometry=f,v.material=p,v.materialVariant=a(h),v.groupOrder=b,v.renderOrder=h.renderOrder,v.z=m,v.group=g),e++,v}function c(h,f,p,b,m,g,v){v.reversedDepth===!0&&(m=-m);let y=o(h,f,p,b,m,g);p.transmission>0?n.push(y):p.transparent===!0?s.push(y):t.push(y)}function l(h,f,p,b,m,g){let v=o(h,f,p,b,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(h,f){t.length>1&&t.sort(h||Uy),n.length>1&&n.sort(f||Dm),s.length>1&&s.sort(f||Dm)}function d(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function Oy(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Nm,i.set(n,[a])):s>=r.length?(a=new Nm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function By(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Pe};break;case"SpotLight":t={position:new L,direction:new L,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function ky(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zy=0;function Gy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vy(i){let e=new By,t=ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new je,a=new je;function o(l){let u=0,d=0,h=0,f=0,p=0,b=0,m=0,g=0,v=0,y=0,M=0,T=0,S=0,x=0,w=0,I=0;l.sort(Gy);for(let F=0,B=l.length;F<B;F++){let U=l[F],V=U.color,$=U.intensity,O=U.distance,P=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===js?P=U.shadow.map.texture:P=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=V.r*$,d+=V.g*$,h+=V.b*$;else if(U.isSunLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,j=t.get(U);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=P;let Q=K.getViewportCount();for(let fe=0;fe<Q;fe++)n.sunShadowMatrix[b+fe]=K.getMatrix(fe),n.sunShadowCascade[b+fe]=K._cascadeData[fe];b+=Q,p++}n.sun[f]=W,f++}else if(U.isDirectionalLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,j=t.get(U);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=P,n.directionalShadowMatrix[m]=U.shadow.matrix,T++}n.directional[m]=W,m++}else if(U.isSpotLight){let W=e.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(V).multiplyScalar($),W.distance=O,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[v]=W;let K=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,K.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[v]=K.matrix,U.castShadow){let j=t.get(U);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,n.spotShadow[v]=j,n.spotShadowMap[v]=P,x++}v++}else if(U.isRectAreaLight){let W=e.get(U);W.color.copy(V).multiplyScalar($),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[y]=W,y++}else if(U.isPointLight){let W=e.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let K=U.shadow,j=t.get(U);j.shadowIntensity=K.intensity,j.shadowBias=K.bias,j.shadowNormalBias=K.normalBias,j.shadowRadius=K.radius,j.shadowMapSize=K.mapSize,j.shadowCameraNear=K.camera.near,j.shadowCameraFar=K.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=P,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=W,g++}else if(U.isHemisphereLight){let W=e.get(U);W.skyColor.copy(U.color).multiplyScalar($),W.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[M]=W,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-I,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=w,n.version=zy++)}function c(l,u){let d=0,h=0,f=0,p=0,b=0,m=0,g=u.matrixWorldInverse;for(let v=0,y=l.length;v<y;v++){let M=l[v];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),h++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function Fm(i){let e=new Vy(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Hy(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Fm(i),e.set(s,[o])):r>=a.length?(o=new Fm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`,Xy=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],jy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Um=new je,Jo=new L,md=new L;function Ky(i,e,t){let n=new Gs,s=new Me,r=new Me,a=new ft,o=new _l,c=new yl,l={},u=t.maxTextureSize,d={[Ji]:Cn,[Cn]:Ji,[Wt]:Wt},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:Wy,fragmentShader:qy}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let p=new yt;p.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Xe(p,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_r;let g=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Cp&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_r);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(yr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach($=>$.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,$=S.length;V<$;V++){let O=S[V],P=O.shadow;if(P===void 0){ke("WebGLShadowMap:",O,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;s.copy(P.mapSize);let W=P.getFrameExtents();s.multiply(W),r.copy(P.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,P.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,P.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(P.camera._reversedDepth=K,P.map===null||U===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Ma){if(O.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new xn(s.x,s.y,{format:js,type:Pn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),P.map.texture.name=O.name+".shadowMap",P.map.depthTexture=new vs(s.x,s.y,Kn),P.map.depthTexture.name=O.name+".shadowMapDepth",P.map.depthTexture.format=Xi,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ht,P.map.depthTexture.magFilter=Ht}else O.isPointLight?(P.map=new Zo(s.x),P.map.depthTexture=new Ao(s.x,Bi)):(P.map=new xn(s.x,s.y),P.map.depthTexture=new vs(s.x,s.y,Bi)),P.map.depthTexture.name=O.name+".shadowMap",P.map.depthTexture.format=Xi,this.type===_r?(P.map.depthTexture.compareFunction=K?nd:td,P.map.depthTexture.minFilter=gn,P.map.depthTexture.magFilter=gn):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=Ht,P.map.depthTexture.magFilter=Ht);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==s.x||P.map.height!==s.y)&&P.map.setSize(s.x,s.y);let j=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();O.isPointLight!==!0&&P.updateMatrices(O,w);let Q=(P.camera.layers.mask&4294967294)!==0?P.camera.layers:w.layers;for(let fe=0;fe<j;fe++){let Ne=P.getCamera(fe);if(O.isPointLight){let ee=P.camera,de=P.matrix,ue=O.distance||ee.far;ue!==ee.far&&(ee.far=ue,ee.updateProjectionMatrix()),Jo.setFromMatrixPosition(O.matrixWorld),ee.position.copy(Jo),md.copy(ee.position),md.add(Xy[fe]),ee.up.copy(jy[fe]),ee.lookAt(md),ee.updateMatrixWorld(),de.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Um.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Um,ee.coordinateSystem,ee.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)i.setRenderTarget(P.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(P.map),i.clear());let ee=P.getViewport(fe);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),B.viewport(a)}n=P.getFrustum(fe),M(x,w,Ne,O,Q,this.type)}P.isPointLightShadow!==!0&&this.type===Ma&&v(P,w),P.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,F)};function v(S,x){let w=e.update(b);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new xn(s.x,s.y,{format:js,type:Pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,h,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,f,b,null)}function y(S,x,w,I){let R=null,F=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=w.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,U=x.uuid,V=l[B];V===void 0&&(V={},l[B]=V);let $=V[U];$===void 0&&($=R.clone(),V[U]=$,x.addEventListener("dispose",T)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Ma?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:d[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=w}return R}function M(S,x,w,I,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Ma)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let V=e.update(S),$=S.material;if(Array.isArray($)){let O=V.groups;for(let P=0,W=O.length;P<W;P++){let K=O[P],j=$[K.materialIndex];if(j&&j.visible){let Q=y(S,j,I,F);S.onBeforeShadow(i,S,x,w,V,Q,K),i.renderBufferDirect(w,null,V,Q,S,K),S.onAfterShadow(i,S,x,w,V,Q,K)}}}else if($.visible){let O=y(S,$,I,F);S.onBeforeShadow(i,S,x,w,V,O,null),i.renderBufferDirect(w,null,V,O,S,null),S.onAfterShadow(i,S,x,w,V,O,null)}}let U=S.children;for(let V=0,$=U.length;V<$;V++)M(U[V],x,w,I,R,F)}function T(S){S.target.removeEventListener("dispose",T);for(let w in l){let I=l[w],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Yy(i,e){function t(){let C=!1,se=new ft,oe=null,le=new ft(0,0,0,0);return{setMask:function(pe){oe!==pe&&!C&&(i.colorMask(pe,pe,pe,pe),oe=pe)},setLocked:function(pe){C=pe},setClear:function(pe,ve,Ee,he,ze){ze===!0&&(pe*=he,ve*=he,Ee*=he),se.set(pe,ve,Ee,he),le.equals(se)===!1&&(i.clearColor(pe,ve,Ee,he),le.copy(se))},reset:function(){C=!1,oe=null,le.set(-1,0,0,0)}}}function n(){let C=!1,se=!1,oe=null,le=null,pe=null;return{setReversed:function(ve){if(se!==ve){let Ee=e.get("EXT_clip_control");ve?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),se=ve;let he=pe;pe=null,this.setClear(he)}},getReversed:function(){return se},setTest:function(ve){ve?ge(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(ve){oe!==ve&&!C&&(i.depthMask(ve),oe=ve)},setFunc:function(ve){if(se&&(ve=dm[ve]),le!==ve){switch(ve){case Qc:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case tl:i.depthFunc(i.LESS);break;case ea:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=ve}},setLocked:function(ve){C=ve},setClear:function(ve){pe!==ve&&(pe=ve,se&&(ve=1-ve),i.clearDepth(ve))},reset:function(){C=!1,oe=null,le=null,pe=null,se=!1}}}function s(){let C=!1,se=null,oe=null,le=null,pe=null,ve=null,Ee=null,he=null,ze=null;return{setTest:function(we){C||(we?ge(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(we){se!==we&&!C&&(i.stencilMask(we),se=we)},setFunc:function(we,be,Ie){(oe!==we||le!==be||pe!==Ie)&&(i.stencilFunc(we,be,Ie),oe=we,le=be,pe=Ie)},setOp:function(we,be,Ie){(ve!==we||Ee!==be||he!==Ie)&&(i.stencilOp(we,be,Ie),ve=we,Ee=be,he=Ie)},setLocked:function(we){C=we},setClear:function(we){ze!==we&&(i.clearStencil(we),ze=we)},reset:function(){C=!1,se=null,oe=null,le=null,pe=null,ve=null,Ee=null,he=null,ze=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,y=null,M=null,T=null,S=null,x=null,w=new Pe(0,0,0),I=0,R=!1,F=null,B=null,U=null,V=null,$=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,W=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(K)[1]),P=W>=1):K.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),P=W>=2);let j=null,Q={},fe=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),ee=new ft().fromArray(fe),de=new ft().fromArray(Ne);function ue(C,se,oe,le){let pe=new Uint8Array(4),ve=i.createTexture();i.bindTexture(C,ve),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<oe;Ee++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(se+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ve}let me={};me[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),me[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),me[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ge(i.DEPTH_TEST),a.setFunc(ea),vt(!1),Tn(Nh),ge(i.CULL_FACE),zt(yr);function ge(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function Le(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function Se(C,se){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===se&&h[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),h[i.DRAW_FRAMEBUFFER]=se,h[i.READ_FRAMEBUFFER]=se,!0):h[C]===se?!1:(i.bindFramebuffer(C,se),h[C]=se,!0)}function ye(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function De(C,se){let oe=p,le=!1;if(C){oe=f.get(se),oe===void 0&&(oe=[],f.set(se,oe));let pe=C.textures;if(oe.length!==pe.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Ee=pe.length;ve<Ee;ve++)oe[ve]=i.COLOR_ATTACHMENT0+ve;oe.length=pe.length,le=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,le=!0);le&&i.drawBuffers(oe)}function We(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let Je={[Mr]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Lp]:i.FUNC_REVERSE_SUBTRACT};Je[Dp]=i.MIN,Je[Np]=i.MAX;let kt={[Fp]:i.ZERO,[Up]:i.ONE,[Op]:i.SRC_COLOR,[Oh]:i.SRC_ALPHA,[Hp]:i.SRC_ALPHA_SATURATE,[Gp]:i.DST_COLOR,[kp]:i.DST_ALPHA,[Bp]:i.ONE_MINUS_SRC_COLOR,[Bh]:i.ONE_MINUS_SRC_ALPHA,[Vp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Wp]:i.CONSTANT_COLOR,[qp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[jp]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(C,se,oe,le,pe,ve,Ee,he,ze,we){if(C===yr){m===!0&&(Le(i.BLEND),m=!1);return}if(m===!1&&(ge(i.BLEND),m=!0),C!==Pp){if(C!==g||we!==R){if((v!==Mr||T!==Mr)&&(i.blendEquation(i.FUNC_ADD),v=Mr,T=Mr),we)switch(C){case Sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFunc(i.ONE,i.ONE);break;case Fh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:qe("WebGLState: Invalid blending: ",C);break}else switch(C){case Sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ko:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fh:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",C);break}y=null,M=null,S=null,x=null,w.set(0,0,0),I=0,g=C,R=we}return}pe=pe||se,ve=ve||oe,Ee=Ee||le,(se!==v||pe!==T)&&(i.blendEquationSeparate(Je[se],Je[pe]),v=se,T=pe),(oe!==y||le!==M||ve!==S||Ee!==x)&&(i.blendFuncSeparate(kt[oe],kt[le],kt[ve],kt[Ee]),y=oe,M=le,S=ve,x=Ee),(he.equals(w)===!1||ze!==I)&&(i.blendColor(he.r,he.g,he.b,ze),w.copy(he),I=ze),g=C,R=!1}function Yt(C,se){C.side===Wt?Le(i.CULL_FACE):ge(i.CULL_FACE);let oe=C.side===Cn;se&&(oe=!oe),vt(oe),C.blending===Sa&&C.transparent===!1?zt(yr):zt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let le=C.stencilWrite;o.setTest(le),le&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),yn(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ge(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(C){F!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),F=C)}function Tn(C){C!==Ep?(ge(i.CULL_FACE),C!==B&&(C===Nh?i.cullFace(i.BACK):C===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),B=C}function Lt(C){C!==U&&(P&&i.lineWidth(C),U=C)}function yn(C,se,oe){C?(ge(i.POLYGON_OFFSET_FILL),(V!==se||$!==oe)&&(V=se,$=oe,a.getReversed()&&(se=-se,oe=-oe),i.polygonOffset(se,oe))):Le(i.POLYGON_OFFSET_FILL)}function ln(C){C?ge(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function Ut(C){C===void 0&&(C=i.TEXTURE0+O-1),j!==C&&(i.activeTexture(C),j=C)}function z(C,se,oe){oe===void 0&&(j===null?oe=i.TEXTURE0+O-1:oe=j);let le=Q[oe];le===void 0&&(le={type:void 0,texture:void 0},Q[oe]=le),(le.type!==C||le.texture!==se)&&(j!==oe&&(i.activeTexture(oe),j=oe),i.bindTexture(C,se||me[C]),le.type=C,le.texture=se)}function An(){let C=Q[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function _e(){try{i.texSubImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function _(){try{i.texStorage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function N(){try{i.texImage2D(...arguments)}catch(C){qe("WebGLState:",C)}}function q(){try{i.texImage3D(...arguments)}catch(C){qe("WebGLState:",C)}}function H(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function X(C,se){d[C]!==se&&(i.pixelStorei(C,se),d[C]=se)}function te(C){ee.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),ee.copy(C))}function G(C){de.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),de.copy(C))}function J(C,se){let oe=l.get(se);oe===void 0&&(oe=new WeakMap,l.set(se,oe));let le=oe.get(C);le===void 0&&(le=i.getUniformBlockIndex(se,C.name),i.uniformBlockBinding(se,le,le),oe.set(C,le))}function ae(C,se,oe){let pe=l.get(se).get(C);c[pe]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,pe,oe),c[pe]=oe)}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,Q={},h={},c={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,y=null,M=null,T=null,S=null,x=null,w=new Pe(0,0,0),I=0,R=!1,F=null,B=null,U=null,V=null,$=null,ee.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ge,disable:Le,bindFramebuffer:Se,getBoundFramebuffer:ye,drawBuffers:De,useProgram:We,setBlending:zt,setMaterial:Yt,setFlipSided:vt,setCullFace:Tn,setLineWidth:Lt,setPolygonOffset:yn,setScissorTest:ln,activeTexture:Ut,bindTexture:z,unbindTexture:An,compressedTexImage2D:Tt,compressedTexImage3D:nt,texImage2D:N,texImage3D:q,pixelStorei:X,getParameter:H,updateUBOMapping:J,uniformBlockBinding:ae,texStorage2D:A,texStorage3D:_,texSubImage2D:_e,texSubImage3D:Ot,compressedTexSubImage2D:D,compressedTexSubImage3D:re,scissor:te,viewport:G,reset:xe}}function Jy(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,d=new Set,h,f=new WeakMap,p=new Set,b=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return m?new OffscreenCanvas(A,_):ia("canvas")}function v(A,_,N){let q=1,H=re(A);if((H.width>N||H.height>N)&&(q=N/Math.max(H.width,H.height)),q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let X=Math.floor(q*H.width),te=Math.floor(q*H.height);h===void 0&&(h=g(X,te));let G=_?g(X,te):h;return G.width=X,G.height=te,G.getContext("2d").drawImage(A,0,0,X,te),ke("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+X+"x"+te+")."),G}else return"data"in A&&ke("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),A;return A}function y(A){return A.type===Kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,_,N,q,H,X=!1){if(A!==null){if(i[A]!==void 0)return i[A];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let te;q&&(te=e.get("EXT_texture_norm16"),te||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=_;if(_===i.RED&&(N===i.FLOAT&&(G=i.R32F),N===i.HALF_FLOAT&&(G=i.R16F),N===i.UNSIGNED_BYTE&&(G=i.R8),N===i.UNSIGNED_SHORT&&te&&(G=te.R16_EXT),N===i.SHORT&&te&&(G=te.R16_SNORM_EXT)),_===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.R8UI),N===i.UNSIGNED_SHORT&&(G=i.R16UI),N===i.UNSIGNED_INT&&(G=i.R32UI),N===i.BYTE&&(G=i.R8I),N===i.SHORT&&(G=i.R16I),N===i.INT&&(G=i.R32I)),_===i.RG&&(N===i.FLOAT&&(G=i.RG32F),N===i.HALF_FLOAT&&(G=i.RG16F),N===i.UNSIGNED_BYTE&&(G=i.RG8),N===i.UNSIGNED_SHORT&&te&&(G=te.RG16_EXT),N===i.SHORT&&te&&(G=te.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RG8UI),N===i.UNSIGNED_SHORT&&(G=i.RG16UI),N===i.UNSIGNED_INT&&(G=i.RG32UI),N===i.BYTE&&(G=i.RG8I),N===i.SHORT&&(G=i.RG16I),N===i.INT&&(G=i.RG32I)),_===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGB8UI),N===i.UNSIGNED_SHORT&&(G=i.RGB16UI),N===i.UNSIGNED_INT&&(G=i.RGB32UI),N===i.BYTE&&(G=i.RGB8I),N===i.SHORT&&(G=i.RGB16I),N===i.INT&&(G=i.RGB32I)),_===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),N===i.UNSIGNED_INT&&(G=i.RGBA32UI),N===i.BYTE&&(G=i.RGBA8I),N===i.SHORT&&(G=i.RGBA16I),N===i.INT&&(G=i.RGBA32I)),_===i.RGB&&(N===i.UNSIGNED_SHORT&&te&&(G=te.RGB16_EXT),N===i.SHORT&&te&&(G=te.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),_===i.RGBA){let J=X?po:lt.getTransfer(H);N===i.FLOAT&&(G=i.RGBA32F),N===i.HALF_FLOAT&&(G=i.RGBA16F),N===i.UNSIGNED_BYTE&&(G=J===Et?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&te&&(G=te.RGBA16_EXT),N===i.SHORT&&te&&(G=te.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(A,_){let N;return A?_===null||_===Bi||_===wr?N=i.DEPTH24_STENCIL8:_===Kn?N=i.DEPTH32F_STENCIL8:_===Ta&&(N=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Bi||_===wr?N=i.DEPTH_COMPONENT24:_===Kn?N=i.DEPTH_COMPONENT32F:_===Ta&&(N=i.DEPTH_COMPONENT16),N}function w(A,_){return y(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ht&&A.minFilter!==gn?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function I(A){let _=new WeakRef(A);n.get(A).__ref=_,p.add(_),b.register(A,_,_)}function R(A){let _=n.get(A).__ref;_!==void 0&&(p.delete(_),b.unregister(_))}function F(A){U(A.target)}function B(A){V(A.target)}function U(A){A.removeEventListener("dispose",F),R(A),O(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function V(A){A.removeEventListener("dispose",B),R(A),W(A)}function $(){for(let A of p){let _=A.deref();_!==void 0&&(_.isRenderTarget===!0?V(_):U(_))}p.clear(),d.clear()}function O(A){let _=n.get(A);if(_.__webglInit===void 0)return;let N=A.source,q=f.get(N);if(q){let H=q[_.__cacheKey];H.usedTimes--,H.usedTimes===0&&P(A),Object.keys(q).length===0&&f.delete(N)}n.remove(A)}function P(A){let _=n.get(A);i.deleteTexture(_.__webglTexture);let N=A.source,q=f.get(N);delete q[_.__cacheKey],a.memory.textures--}function W(A){let _=n.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();let N=A.depthTexture;if(N&&N.renderTarget===A&&U(N),A.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(_.__webglFramebuffer[H]))for(let X=0;X<_.__webglFramebuffer[H].length;X++)i.deleteFramebuffer(_.__webglFramebuffer[H][X]);else i.deleteFramebuffer(_.__webglFramebuffer[H]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[H])}else{if(Array.isArray(_.__webglFramebuffer))for(let H=0;H<_.__webglFramebuffer.length;H++)i.deleteFramebuffer(_.__webglFramebuffer[H]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let H=0;H<_.__webglColorRenderbuffer.length;H++)_.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[H]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let q=A.textures;for(let H=0,X=q.length;H<X;H++){let te=n.get(q[H]);te.__webglTexture&&(i.deleteTexture(te.__webglTexture),a.memory.textures--),n.remove(q[H])}n.remove(A)}let K=0;function j(){K=0}function Q(){return K}function fe(A){K=A}function Ne(){let A=K;return A>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,A}function ee(A){let _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function de(A,_){let N=n.get(A);if(A.isVideoTexture&&Ot(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let q=A.image;if(q===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(N,A,_);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+_)}function ue(A,_){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){zt(N,A,_);return}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+_)}function me(A,_){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){zt(N,A,_);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+_)}function ge(A,_){let N=n.get(A);if(A.version>0&&N.__version!==A.version){Yt(N,A,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+_)}let Le={[qn]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[ta]:i.MIRRORED_REPEAT},Se={[Ht]:i.NEAREST,[wa]:i.NEAREST_MIPMAP_NEAREST,[Go]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},ye={[sm]:i.NEVER,[id]:i.ALWAYS,[rm]:i.LESS,[td]:i.LEQUAL,[am]:i.EQUAL,[nd]:i.GEQUAL,[om]:i.GREATER,[cm]:i.NOTEQUAL};function De(A,_){let N=_.magFilter,q=_.minFilter;if(_.type===Kn&&_.format!==Xi&&_.format!==Zi&&e.has("OES_texture_float_linear")===!1&&((N!==Ht||q!==Ht&&q!==wa)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Ht,q=q!==Ht&&q!==gn&&_.mipmaps.length>0?wa:Ht),i.texParameteri(A,i.TEXTURE_WRAP_S,Le[_.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Le[_.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Le[_.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Se[N]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Se[q]),_.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ye[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Ht||_.minFilter!==Go&&_.minFilter!==$i||_.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function We(A,_){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",F),I(_));let q=_.source,H=f.get(q);H===void 0&&(H={},f.set(q,H));let X=ee(_);if(X!==A.__cacheKey){H[X]===void 0&&(H[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),H[X].usedTimes++;let te=H[A.__cacheKey];te!==void 0&&(H[A.__cacheKey].usedTimes--,te.usedTimes===0&&P(_)),A.__cacheKey=X,A.__webglTexture=H[X].texture}return N}function Je(A,_,N){return Math.floor(Math.floor(A/N)/_)}function kt(A,_,N,q){let X=A.updateRanges;if(X.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,N,q,_.data);else{X.sort((xe,C)=>xe.start-C.start);let te=0;for(let xe=1;xe<X.length;xe++){let C=X[te],se=X[xe],oe=C.start+C.count,le=Je(se.start,_.width,4),pe=Je(C.start,_.width,4);se.start<=oe+1&&le===pe&&Je(se.start+se.count-1,_.width,4)===le?C.count=Math.max(C.count,se.start+se.count-C.start):(++te,X[te]=se)}X.length=te+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let xe=0,C=X.length;xe<C;xe++){let se=X[xe],oe=Math.floor(se.start/4),le=Math.ceil(se.count/4),pe=oe%_.width,ve=Math.floor(oe/_.width),Ee=le,he=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(i.TEXTURE_2D,0,pe,ve,Ee,he,N,q,_.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function zt(A,_,N){let q=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(q=i.TEXTURE_3D);let H=We(A,_),X=_.source;t.bindTexture(q,A.__webglTexture,i.TEXTURE0+N);let te=n.get(X);if(X.version!==te.__version||H===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let he=lt.getPrimaries(lt.workingColorSpace),ze=_.colorSpace===wi?null:lt.getPrimaries(_.colorSpace),we=_.colorSpace===wi||he===ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let J=v(_.image,!1,s.maxTextureSize);J=D(_,J);let ae=r.convert(_.format,_.colorSpace),xe=r.convert(_.type),C=S(_.internalFormat,ae,xe,_.normalized,_.colorSpace,_.isVideoTexture);De(q,_);let se,oe=_.mipmaps,le=_.isVideoTexture!==!0,pe=te.__version===void 0||H===!0,ve=X.dataReady,Ee=w(_,J);if(_.isDepthTexture)C=x(_.format===Zi,_.type),pe&&(le?t.texStorage2D(i.TEXTURE_2D,1,C,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ae,xe,null));else if(_.isDataTexture)if(oe.length>0){le&&pe&&t.texStorage2D(i.TEXTURE_2D,Ee,C,oe[0].width,oe[0].height);for(let he=0,ze=oe.length;he<ze;he++)se=oe[he],le?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,ae,xe,se.data):t.texImage2D(i.TEXTURE_2D,he,C,se.width,se.height,0,ae,xe,se.data);_.generateMipmaps=!1}else le?(pe&&t.texStorage2D(i.TEXTURE_2D,Ee,C,J.width,J.height),ve&&kt(_,J,ae,xe)):t.texImage2D(i.TEXTURE_2D,0,C,J.width,J.height,0,ae,xe,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){le&&pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,C,oe[0].width,oe[0].height,J.depth);for(let he=0,ze=oe.length;he<ze;he++)if(se=oe[he],_.format!==Si)if(ae!==null)if(le){if(ve)if(_.layerUpdates.size>0){let we=fd(se.width,se.height,_.format,_.type);for(let be of _.layerUpdates){let Ie=se.data.subarray(be*we/se.data.BYTES_PER_ELEMENT,(be+1)*we/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,be,se.width,se.height,1,ae,Ie)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,J.depth,ae,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,he,C,se.width,se.height,J.depth,0,se.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?ve&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,he,0,0,0,se.width,se.height,J.depth,ae,xe,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,he,C,se.width,se.height,J.depth,0,ae,xe,se.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{le&&pe&&t.texStorage2D(i.TEXTURE_2D,Ee,C,oe[0].width,oe[0].height);for(let he=0,ze=oe.length;he<ze;he++)se=oe[he],_.format!==Si?ae!==null?le?ve&&t.compressedTexSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,ae,se.data):t.compressedTexImage2D(i.TEXTURE_2D,he,C,se.width,se.height,0,se.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,se.width,se.height,ae,xe,se.data):t.texImage2D(i.TEXTURE_2D,he,C,se.width,se.height,0,ae,xe,se.data)}else if(_.isDataArrayTexture)if(le){if(pe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,C,J.width,J.height,J.depth),ve)if(_.layerUpdates.size>0){let he=fd(J.width,J.height,_.format,_.type);for(let ze of _.layerUpdates){let we=J.data.subarray(ze*he/J.data.BYTES_PER_ELEMENT,(ze+1)*he/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ze,J.width,J.height,1,ae,xe,we)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,xe,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ae,xe,J.data);else if(_.isData3DTexture)le?(pe&&t.texStorage3D(i.TEXTURE_3D,Ee,C,J.width,J.height,J.depth),ve&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,xe,J.data)):t.texImage3D(i.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ae,xe,J.data);else if(_.isFramebufferTexture){if(pe)if(le)t.texStorage2D(i.TEXTURE_2D,Ee,C,J.width,J.height);else{let he=J.width,ze=J.height;for(let we=0;we<Ee;we++)t.texImage2D(i.TEXTURE_2D,we,C,he,ze,0,ae,xe,null),he>>=1,ze>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let he=i.canvas;if(he.getAttribute("content")!=="drawable"&&he.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==he){he.appendChild(J),d.add(_),he.onpaint=Ie=>{let _t=Ie.changedElements;for(let At of d)_t.includes(At.image)&&(At.needsUpdate=!0)},he.requestPaint();return}let ze;try{ze=he.getElementImageDefaultSize(J)}catch(Ie){if(Ie.name!=="InvalidStateError")throw Ie;he.requestPaint();return}let we=Math.ceil(ze.width),be=Math.ceil(ze.height);if(we===0||be===0)return;(pe||A.__width!==we||A.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,we,be,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=we,A.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:we,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(le&&pe){let he=re(oe[0]);t.texStorage2D(i.TEXTURE_2D,Ee,C,he.width,he.height)}for(let he=0,ze=oe.length;he<ze;he++)se=oe[he],le?ve&&t.texSubImage2D(i.TEXTURE_2D,he,0,0,ae,xe,se):t.texImage2D(i.TEXTURE_2D,he,C,ae,xe,se);_.generateMipmaps=!1}else if(le){if(pe){let he=re(J);t.texStorage2D(i.TEXTURE_2D,Ee,C,he.width,he.height)}ve&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,xe,J)}else t.texImage2D(i.TEXTURE_2D,0,C,ae,xe,J);y(_)&&_.mipmapsAutoUpdate===!0&&M(q),te.__version=X.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function Yt(A,_,N){if(_.image.length!==6)return;let q=We(A,_),H=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let X=n.get(H);if(H.version!==X.__version||q===!0){t.activeTexture(i.TEXTURE0+N);let te=lt.getPrimaries(lt.workingColorSpace),G=_.colorSpace===wi?null:lt.getPrimaries(_.colorSpace),J=_.colorSpace===wi||te===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=_.isCompressedTexture||_.image[0].isCompressedTexture,xe=_.image[0]&&_.image[0].isDataTexture,C=[];for(let be=0;be<6;be++)!ae&&!xe?C[be]=v(_.image[be],!0,s.maxCubemapSize):C[be]=xe?_.image[be].image:_.image[be],C[be]=D(_,C[be]);let se=C[0],oe=r.convert(_.format,_.colorSpace),le=r.convert(_.type),pe=S(_.internalFormat,oe,le,_.normalized,_.colorSpace),ve=_.isVideoTexture!==!0,Ee=X.__version===void 0||q===!0,he=H.dataReady,ze=w(_,se);De(i.TEXTURE_CUBE_MAP,_);let we;if(_.isDepthTexture){if(pe=x(_.format===Zi,_.type),Ee)if(ve)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,pe,se.width,se.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,se.width,se.height,0,oe,le,null)}else if(ae){ve&&Ee&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pe,se.width,se.height);for(let be=0;be<6;be++){we=C[be].mipmaps;for(let Ie=0;Ie<we.length;Ie++){let _t=we[Ie];_.format!==Si?oe!==null?ve?he&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,0,0,_t.width,_t.height,oe,_t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,pe,_t.width,_t.height,0,_t.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,0,0,_t.width,_t.height,oe,le,_t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie,pe,_t.width,_t.height,0,oe,le,_t.data)}}}else{if(we=_.mipmaps,ve&&Ee){we.length>0&&ze++;let be=re(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ze,pe,be.width,be.height)}for(let be=0;be<6;be++)if(xe){ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,C[be].width,C[be].height,oe,le,C[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,C[be].width,C[be].height,0,oe,le,C[be].data);for(let Ie=0;Ie<we.length;Ie++){let At=we[Ie].image[be].image;ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,0,0,At.width,At.height,oe,le,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,pe,At.width,At.height,0,oe,le,At.data)}}else{ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,oe,le,C[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,pe,oe,le,C[be]);for(let Ie=0;Ie<we.length;Ie++){let _t=we[Ie];ve?he&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,0,0,oe,le,_t.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ie+1,pe,oe,le,_t.image[be])}}}y(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),X.__version=H.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function vt(A,_,N,q,H,X){let te=r.convert(N.format,N.colorSpace),G=r.convert(N.type),J=S(N.internalFormat,te,G,N.normalized,N.colorSpace),ae=n.get(_),xe=n.get(N);if(xe.__renderTarget=_,!ae.__hasExternalTextures){let C=Math.max(1,_.width>>X),se=Math.max(1,_.height>>X);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,X,J,C,se,_.depth,0,te,G,null):t.texImage2D(H,X,J,C,se,0,te,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,H,xe.__webglTexture,0,nt(_)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,H,xe.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Tn(A,_,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),_.depthBuffer){let q=_.depthTexture,H=q&&q.isDepthTexture?q.type:null,X=x(_.stencilBuffer,H),te=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(_),X,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(_),X,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,X,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,A)}else{let q=_.textures;for(let H=0;H<q.length;H++){let X=q[H],te=r.convert(X.format,X.colorSpace),G=r.convert(X.type),J=S(X.internalFormat,te,G,X.normalized,X.colorSpace);_e(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(_),J,_.width,_.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(_),J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(A,_,N){let q=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(_.depthTexture);H.__renderTarget=_;let X=q?_.depthTexture.image[0]:_.depthTexture.image;(!H.__webglTexture||X.width!==_.width||X.height!==_.height)&&(X.width=_.width,X.height=_.height,_.depthTexture.needsUpdate=!0),q?ge(_.depthTexture,0):de(_.depthTexture,0);let te=H.__webglTexture,G=nt(_),J=q?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ae=_.depthTexture.format===Zi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Xi)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,te,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,te,0);else if(_.depthTexture.format===Zi)_e(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,te,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yn(A){let _=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){let q=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),q){let H=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,q.removeEventListener("dispose",H)};q.addEventListener("dispose",H),_.__depthDisposeCallback=H}_.__boundDepthTexture=q}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(N)for(let q=0;q<6;q++)Lt(_.__webglFramebuffer[q],A,q);else A.texture.mipmaps.length>0?Lt(_.__webglFramebuffer[0],A,0):Lt(_.__webglFramebuffer,A,0);else if(N){_.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[q]),_.__webglDepthbuffer[q]===void 0)_.__webglDepthbuffer[q]=i.createRenderbuffer(),Tn(_.__webglDepthbuffer[q],A,!1);else{let H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,X)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Tn(_.__webglDepthbuffer,A,!1);else{let H=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(A,_,N){let q=n.get(A);_!==void 0&&vt(q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&yn(A)}function Ut(A){let _=A.texture,N=n.get(A),q=n.get(_);A.addEventListener("dispose",B),I(A);let H=A.textures,X=A.isWebGLCubeRenderTarget===!0,te=H.length>1;if(te||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=_.version,a.memory.textures++),X){N.__webglFramebuffer=[];for(let G=0;G<6;G++)if(_.mipmaps.length>0){N.__webglFramebuffer[G]=[];for(let J=0;J<_.mipmaps.length;J++)N.__webglFramebuffer[G][J]=i.createFramebuffer()}else N.__webglFramebuffer[G]=i.createFramebuffer()}else{if(_.mipmaps.length>0){N.__webglFramebuffer=[];for(let G=0;G<_.mipmaps.length;G++)N.__webglFramebuffer[G]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(te)for(let G=0,J=H.length;G<J;G++){let ae=n.get(H[G]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&_e(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let G=0;G<H.length;G++){let J=H[G];N.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[G]);let ae=r.convert(J.format,J.colorSpace),xe=r.convert(J.type),C=S(J.internalFormat,ae,xe,J.normalized,J.colorSpace,A.isXRRenderTarget===!0),se=nt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,N.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Tn(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),De(i.TEXTURE_CUBE_MAP,_);for(let G=0;G<6;G++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)vt(N.__webglFramebuffer[G][J],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,J);else vt(N.__webglFramebuffer[G],A,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);y(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(te){for(let G=0,J=H.length;G<J;G++){let ae=H[G],xe=n.get(ae),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,xe.__webglTexture),De(C,ae),vt(N.__webglFramebuffer,A,ae,i.COLOR_ATTACHMENT0+G,C,0),y(ae)&&M(C)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(G=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,q.__webglTexture),De(G,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)vt(N.__webglFramebuffer[J],A,_,i.COLOR_ATTACHMENT0,G,J);else vt(N.__webglFramebuffer,A,_,i.COLOR_ATTACHMENT0,G,0);y(_)?M(G):_.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&yn(A)}function z(A){let _=A.textures;for(let N=0,q=_.length;N<q;N++){let H=_[N];if(y(H)&&H.mipmapsAutoUpdate===!0){let X=T(A),te=n.get(H).__webglTexture;t.bindTexture(X,te),M(X),t.unbindTexture()}}}let An=[];function Tt(A){if(A.samples>0){if(_e(A)===!1){let _=A.textures,N=A.width,q=A.height,H=i.COLOR_BUFFER_BIT,X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,te=n.get(A),G=_.length>1;if(G)for(let ae=0;ae<_.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,te.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglFramebuffer);for(let ae=0;ae<_.length;ae++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,te.__webglColorRenderbuffer[ae]);let xe=n.get(_[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xe,0)}i.blitFramebuffer(0,0,N,q,0,0,N,q,H,i.NEAREST),c===!0&&(An.length=0,An.push(i.COLOR_ATTACHMENT0+ae),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&An.push(X),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,An))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let ae=0;ae<_.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,te.__webglColorRenderbuffer[ae]);let xe=n.get(_[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,te.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let _=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function nt(A){return Math.min(s.maxSamples,A.samples)}function _e(A){let _=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Ot(A){let _=a.render.frame;u.get(A)!==_&&(u.set(A,_),A.update())}function D(A,_){let N=A.colorSpace,q=A.format,H=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Rn&&N!==wi&&(lt.getTransfer(N)===Et?(q!==Si||H!==Zn)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",N)),_}function re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ne,this.resetTextureUnits=j,this.getTextureUnits=Q,this.setTextureUnits=fe,this.setTexture2D=de,this.setTexture2DArray=ue,this.setTexture3D=me,this.setTextureCube=ge,this.rebindTextures=ln,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=yn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=_e,this.dispose=$}function $y(i,e){function t(n,s=wi){let r,a=lt.getTransfer(s);if(n===Zn)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$h)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kh)return i.BYTE;if(n===Yh)return i.SHORT;if(n===Ta)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Qh)return i.RGB;if(n===Si)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Ul)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Vo||n===Ho||n===Wo||n===qo)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===kl||n===zl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Hl||n===Wl||n===ql||n===Xl||n===Xo||n===jl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Hl)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ql)return r.COMPRESSED_R11_EAC;if(n===Xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Xo)return r.COMPRESSED_RG11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kl||n===Yl||n===Jl||n===$l||n===Zl||n===Ql||n===eu||n===tu||n===nu||n===iu||n===su||n===ru||n===au||n===ou)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ql)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iu)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===su)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===au)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cu||n===lu||n===uu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===cu)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hu||n===du||n===jo||n===fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===hu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Zy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qy=`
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

}`,Sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new on({vertexShader:Zy,fragmentShader:Qy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xe(new zn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wd=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new Sd,g={},v=t.getContextAttributes(),y=null,M=null,T=[],S=[],x=new Me,w=null,I=null,R=new mn;R.viewport=new ft;let F=new mn;F.viewport=new ft;let B=[R,F],U=new El,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let de=T[ee];return de===void 0&&(de=new aa,T[ee]=de),de.getTargetRaySpace()},this.getControllerGrip=function(ee){let de=T[ee];return de===void 0&&(de=new aa,T[ee]=de),de.getGripSpace()},this.getHand=function(ee){let de=T[ee];return de===void 0&&(de=new aa,T[ee]=de),de.getHandSpace()};function O(ee){let de=S.indexOf(ee.inputSource);if(de===-1)return;let ue=T[de];ue!==void 0&&(ue.update(ee.inputSource,ee.frame,l||a),ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function P(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",W);for(let ee=0;ee<T.length;ee++){let de=S[ee];de!==null&&(S[ee]=null,T[ee].disconnect(de))}V=null,$=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(y),f=null,h=null,d=null,s=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",P),s.addEventListener("inputsourceschange",W),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,me=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=v.stencil?Zi:Xi,me=v.stencil?wr:Bi);let Le={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Le),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new xn(h.textureWidth,h.textureHeight,{format:Si,type:Zn,depthTexture:new vs(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new xn(f.framebufferWidth,f.framebufferHeight,{format:Si,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W(ee){for(let de=0;de<ee.removed.length;de++){let ue=ee.removed[de],me=S.indexOf(ue);me>=0&&(S[me]=null,T[me].disconnect(ue))}for(let de=0;de<ee.added.length;de++){let ue=ee.added[de],me=S.indexOf(ue);if(me===-1){for(let Le=0;Le<T.length;Le++)if(Le>=S.length){S.push(ue),me=Le;break}else if(S[Le]===null){S[Le]=ue,me=Le;break}if(me===-1)break}let ge=T[me];ge&&ge.connect(ue)}}function K(ee,de){de===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(de.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let de=ee.near,ue=ee.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),U.near=F.near=R.near=de,U.far=F.far=R.far=ue,(V!==U.near||$!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,$=U.far),U.layers.mask=ee.layers.mask|6,R.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let me=ee.parent,ge=U.cameras;K(U,me);for(let Le=0;Le<ge.length;Le++)K(ge[Le],me);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),j(ee,U,me)};function j(ee,de,ue){ue===null?ee.matrix.copy(de.matrixWorld):(ee.matrix.copy(ue.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(de.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(de.projectionMatrix),ee.projectionMatrixInverse.copy(de.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=dr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(ee){c=ee,h!==null&&(h.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ee){return g[ee]};let Q=null;function fe(ee,de){if(u=de.getViewerPose(l||a),p=de,u!==null){let ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let me=!1;ue.length!==U.cameras.length&&(U.cameras.length=0,me=!0);for(let ye=0;ye<ue.length;ye++){let De=ue[ye],We=null;if(f!==null)We=f.getViewport(De);else{let kt=d.getViewSubImage(h,De);We=kt.viewport,ye===0&&(e.setRenderTargetTextures(M,kt.colorTexture,kt.depthStencilTexture),e.setRenderTarget(M))}let Je=B[ye];Je===void 0&&(Je=new mn,Je.layers.enable(ye),Je.viewport=new ft,B[ye]=Je),Je.matrix.fromArray(De.transform.matrix),Je.matrix.decompose(Je.position,Je.quaternion,Je.scale),Je.projectionMatrix.fromArray(De.projectionMatrix),Je.projectionMatrixInverse.copy(Je.projectionMatrix).invert(),Je.viewport.set(We.x,We.y,We.width,We.height),ye===0&&(U.matrix.copy(Je.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),me===!0&&U.cameras.push(Je)}let ge=s.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let ye=d.getDepthInformation(ue[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(ge&&ge.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let ye=0;ye<ue.length;ye++){let De=ue[ye].camera;if(De){let We=g[De];We||(We=new Eo,g[De]=We);let Je=d.getCameraImage(De);We.sourceTexture=Je}}}}for(let ue=0;ue<T.length;ue++){let me=S[ue],ge=T[ue];me!==null&&ge!==void 0&&ge.update(me,de,l||a)}Q&&Q(ee,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}let Ne=new Om;Ne.setAnimationLoop(fe),this.setAnimationLoop=function(ee){Q=ee},this.dispose=function(){}}},eM=new je,jm=new Ze;jm.set(-1,0,0,0,1,0,0,0,1);function tM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,ud(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),h(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,y):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Cn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Cn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),y=v.envMap,M=v.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,y){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=y*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function h(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Cn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nM(i,e,t,n){let s={},r={};function a(v,y){let M=y.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,y){let M=s[v.id];M===void 0&&(p(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(v,T);let S=e.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let y=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function l(v){let y=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,x=M.length;S<x;S++){let w=M[S];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)u(w[I],S,I,T);else u(w,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,y,M,T){if(h(v,y,M,T)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let R=x[I],F=b(R,!0);d(R,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function d(v,y,M){typeof v=="number"||typeof v=="boolean"?y[M]=v:v.isMatrix3?(y[M]=v.elements[0],y[M+1]=v.elements[1],y[M+2]=v.elements[2],y[M+3]=0,y[M+4]=v.elements[3],y[M+5]=v.elements[4],y[M+6]=v.elements[5],y[M+7]=0,y[M+8]=v.elements[6],y[M+9]=v.elements[7],y[M+10]=v.elements[8],y[M+11]=0):ArrayBuffer.isView(v)?y.set(v.subarray(0,y.length-M),M):v.toArray(y,M)}function h(v,y,M,T){let S=v.value,x=y+"_"+M;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let w=T[x],I=!1;for(let R=0;R<S.length;R++)f(S[R],w,R)===!0&&(I=!0);return I}return f(S,T,x)}function f(v,y,M){if(y[M]===void 0)return typeof v=="number"||typeof v=="boolean"?y[M]=v:ArrayBuffer.isView(v)?y[M]=v.slice():y[M]=v.clone(),!0;{let T=y[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let y=v.uniforms,M=0,T=16;for(let x=0,w=y.length;x<w;x++){let I=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,F=I.length;R<F;R++){let B=I[R],U=Array.isArray(B.value)?B.value:[B.value],V=Array.isArray(y[x])||Array.isArray(B.value),$=M;for(let P=0,W=U.length;P<W;P++){let K=U[P],j=b(K,V),Q=M%T,fe=Q%j.boundary,Ne=Q+fe;M+=fe,Ne!==0&&T-Ne<j.storage&&(M+=T-Ne),P===0&&($=M),M+=j.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((M-$)/Float32Array.BYTES_PER_ELEMENT),B.__offset=$}}let S=M%T;return S>0&&(M+=T-S),v.__size=M,v.__cache={},this}function b(v,y){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let y=v.target;y.removeEventListener("dispose",m),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var iM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),es=null;function sM(){return es===null&&(es=new fa(iM,16,16,js,Pn),es.name="DFG_LUT",es.minFilter=gn,es.magFilter=gn,es.wrapS=xi,es.wrapT=xi,es.generateMipmaps=!1,es.needsUpdate=!0),es}var wu=class{constructor(e={}){let{canvas:t=lm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Zn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,m=new Set([Ol,Ul,Fl]),g=new Set([Zn,Bi,Ta,wr,Ll,Dl]),v=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],w=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,B=null,U=null,V=null,$=null;this._outputColorSpace=jt;let O=0,P=0,W=null,K=-1,j=null,Q=new ft,fe=new ft,Ne=null,ee=new Pe(0),de=0,ue=t.width,me=t.height,ge=1,Le=null,Se=null,ye=new ft(0,0,ue,me),De=new ft(0,0,ue,me),We=!1,Je=new Gs,kt=new ll,zt=!1,Yt=!1,vt=new je,Tn=new L,Lt=new ft,yn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ln=!1;function Ut(){return W===null?ge:1}let z=n;function An(E,k){return t.getContext(E,k)}let Tt,nt,_e,Ot,D,re,A,_,N,q,H,X,te,G,J,ae,xe,C,se,oe,le,pe,ve;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ze,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",be,!1),z===null){let k="webgl2";if(z=An(k,E),z===null)throw An(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(E){throw t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",be,!1),qe("WebGLRenderer: "+E.message),E}function Ee(){Tt=new m_(z),Tt.init(),le=new $y(z,Tt),nt=new s_(z,Tt,e,le),_e=new Yy(z,Tt),nt.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),U=z.createFramebuffer(),V=z.createFramebuffer(),$=z.createFramebuffer(),Ot=new x_(z),D=new Fy,re=new Jy(z,Tt,_e,D,nt,le,Ot),A=new p_(R),_=new bb(z),pe=new n_(z,_),N=new g_(z,_,Ot,pe),q=new __(z,N,_,pe,Ot),C=new v_(z,nt,re),J=new r_(D),H=new Ny(R,A,Tt,nt,pe,J),X=new tM(R,D),te=new Oy,G=new Hy(Tt),xe=new t_(R,A,_e,q,p,c),ae=new Ky(R,q,nt),ve=new nM(z,Ot,nt,_e),se=new i_(z,Tt,Ot),oe=new b_(z,Tt,Ot),Ot.programs=H.programs,R.capabilities=nt,R.extensions=Tt,R.properties=D,R.renderLists=te,R.shadowMap=ae,R.state=_e,R.info=Ot}b!==Zn&&(I=new M_(b,t.width,t.height,o,s,r));let he=new wd(R,z);this.xr=he,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(E){E===void 0||E===ge||(ge=E,this.setSize(ue,me,!1))},this.getSize=function(E){return E.set(ue,me)},this.setSize=function(E,k,ne=!0){if(he.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=E,me=k,t.width=Math.floor(E*ge),t.height=Math.floor(k*ge),ne===!0&&(t.style.width=E+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(ue*ge,me*ge).floor()},this.setDrawingBufferSize=function(E,k,ne){ue=E,me=k,ge=ne,t.width=Math.floor(E*ne),t.height=Math.floor(k*ne),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(b===Zn){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Q)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,k,ne,Y){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,k,ne,Y),_e.viewport(Q.copy(ye).multiplyScalar(Ut()).round())},this.getScissor=function(E){return E.copy(De)},this.setScissor=function(E,k,ne,Y){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,k,ne,Y),_e.scissor(fe.copy(De).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){_e.setScissorTest(We=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){Se=E},this.getClearColor=function(E){return E.copy(xe.getClearColor())},this.setClearColor=function(){xe.setClearColor(...arguments)},this.getClearAlpha=function(){return xe.getClearAlpha()},this.setClearAlpha=function(){xe.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,ne=!0){let Y=0;if(E){let Z=!1;if(W!==null){let Te=W.texture.format;Z=m.has(Te)}if(Z){let Te=W.texture.type,Fe=g.has(Te),Ae=xe.getClearColor(),Ce=xe.getClearAlpha(),Ge=Ae.r,Ye=Ae.g,mt=Ae.b;Fe?(v[0]=Ge,v[1]=Ye,v[2]=mt,v[3]=Ce,z.clearBufferuiv(z.COLOR,0,v)):(y[0]=Ge,y[1]=Ye,y[2]=mt,y[3]=Ce,z.clearBufferiv(z.COLOR,0,y))}else Y|=z.COLOR_BUFFER_BIT}k&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ze,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",be,!1),I!==null&&I.dispose(),xe.dispose(),te.dispose(),G.dispose(),re.dispose(),D.dispose(),A.dispose(),q.dispose(),N.dispose(),pe.dispose(),ve.dispose(),H.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ns),he.removeEventListener("sessionend",He),tt.stop()};function ze(E){E.preventDefault(),mo("WebGLRenderer: Context Lost."),F=!0}function we(){mo("WebGLRenderer: Context Restored."),F=!1;let E=Ot.autoReset,k=ae.enabled,ne=ae.autoUpdate,Y=ae.needsUpdate,Z=ae.type;Ee(),Ot.autoReset=E,ae.enabled=k,ae.autoUpdate=ne,ae.needsUpdate=Y,ae.type=Z}function be(E){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ie(E){let k=E.target;k.removeEventListener("dispose",Ie),_t(k)}function _t(E){At(E),D.remove(E)}function At(E){let k=D.get(E).programs;k!==void 0&&(k.forEach(function(ne){H.releaseProgram(ne)}),(E.isShaderMaterial||E.isNodeMaterial)&&H.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,ne,Y,Z,Te){k===null&&(k=yn);let Fe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ae=Xu(E,k,ne,Y,Z);_e.setMaterial(Y,Fe);let Ce=ne.index,Ge=1;if(Y.wireframe===!0){if(Ce=N.getWireframeAttribute(ne),Ce===void 0)return;Ge=2}let Ye=ne.drawRange,mt=ne.attributes.position,Oe=Ye.start*Ge,dt=(Ye.start+Ye.count)*Ge;Te!==null&&(Oe=Math.max(Oe,Te.start*Ge),dt=Math.min(dt,(Te.start+Te.count)*Ge)),Ce!==null?(Oe=Math.max(Oe,0),dt=Math.min(dt,Ce.count)):mt!=null&&(Oe=Math.max(Oe,0),dt=Math.min(dt,mt.count));let rn=dt-Oe;if(rn<0||rn===1/0)return;pe.setup(Z,Y,Ae,ne,Ce);let Vt,Bt=se;if(Ce!==null&&(Vt=_.get(Ce),Bt=oe,Bt.setIndex(Vt)),Z.isMesh)Y.wireframe===!0?(_e.setLineWidth(Y.wireframeLinewidth*Ut()),Bt.setMode(z.LINES)):Bt.setMode(z.TRIANGLES);else if(Z.isLine){let Fn=Y.linewidth;Fn===void 0&&(Fn=1),_e.setLineWidth(Fn*Ut()),Z.isLineSegments?Bt.setMode(z.LINES):Z.isLineLoop?Bt.setMode(z.LINE_LOOP):Bt.setMode(z.LINE_STRIP)}else Z.isPoints?Bt.setMode(z.POINTS):Z.isSprite&&Bt.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Bt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Fn=Z._multiDrawStarts,Ue=Z._multiDrawCounts,Hn=Z._multiDrawCount,St=Ce?_.get(Ce).bytesPerElement:1,tr=D.get(Y).currentProgram.getUniforms();for(let Un=0;Un<Hn;Un++)tr.setValue(z,"_gl_DrawID",Un),Bt.render(Fn[Un]/St,Ue[Un])}else if(Z.isInstancedMesh)Bt.renderInstances(Oe,rn,Z.count);else if(ne.isInstancedBufferGeometry){let Fn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Ue=Math.min(ne.instanceCount,Fn);Bt.renderInstances(Oe,rn,Ue)}else Bt.render(Oe,rn)};function mi(E,k,ne,Y){B!==null&&E.isNodeMaterial&&B.setObject(Y,E),zt===!0&&J.setState(E,ne,!1),E.transparent===!0&&E.side===Wt&&E.forceSinglePass===!1?(E.side=Cn,E.needsUpdate=!0,En(E,k,Y),E.side=Ji,E.needsUpdate=!0,En(E,k,Y),E.side=Wt):En(E,k,Y)}this.compile=function(E,k,ne=null){ne===null&&(ne=E),B!==null&&B.renderStart(E,k,ne),S=G.get(ne),S.init(k),w.push(S),ne.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),E!==ne&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Yt=this.localClippingEnabled,zt=J.init(this.clippingPlanes,Yt),zt===!0&&J.setGlobalState(this.clippingPlanes,k),B!==null&&ae.render(S.state.shadowsArray,ne,k);let Y=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Te=Z.material;if(Te)if(Array.isArray(Te))for(let Fe=0;Fe<Te.length;Fe++){let Ae=Te[Fe];mi(Ae,ne,k,Z),Y.add(Ae)}else mi(Te,ne,k,Z),Y.add(Te)}),S=w.pop(),B!==null&&B.renderEnd(),Y},this.compileAsync=function(E,k,ne=null){let Y=this.compile(E,k,ne);return new Promise(Z=>{function Te(){if(Y.forEach(function(Fe){let Ce=D.get(Fe).currentProgram;(Ce===void 0||Ce.isReady())&&Y.delete(Fe)}),Y.size===0){Z(E);return}setTimeout(Te,10)}Tt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Gi=null;function ls(E){Gi&&Gi(E)}function Ns(){tt.stop()}function He(){tt.start()}let tt=new Om;tt.setAnimationLoop(ls),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(E){Gi=E,he.setAnimationLoop(E),E===null?tt.stop():tt.start()},he.addEventListener("sessionstart",Ns),he.addEventListener("sessionend",He),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(E,k);let ne=he.enabled===!0&&he.isPresenting===!0,Y=I!==null&&(W===null||ne)&&I.begin(R,W);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(he.cameraAutoUpdate===!0&&he.updateCamera(k),k=he.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,W),S=G.get(E,w.length),S.init(k),S.state.textureUnits=re.getTextureUnits(),w.push(S),vt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?kt.setFromArrayCamera(k):Je.setFromProjectionMatrix(vt,vi,k.reversedDepth),Yt=this.localClippingEnabled,zt=J.init(this.clippingPlanes,Yt),T=te.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,he.enabled===!0&&he.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&$e(Fe,k,-1/0,R.sortObjects)}$e(E,k,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Le,Se),ln=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,ln&&xe.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),zt===!0&&J.beginShadows();let Z=S.state.shadowsArray;if(ae.render(Z,E,k),zt===!0&&J.endShadows(),(Y&&I.hasRenderPass())===!1){let Fe=T.opaque,Ae=T.transmissive;if(S.setupLights(),k.isArrayCamera){let Ce=k.cameras;if(Ae.length>0)for(let Ge=0,Ye=Ce.length;Ge<Ye;Ge++){let mt=Ce[Ge];en(Fe,Ae,E,mt)}ln&&xe.render(E);for(let Ge=0,Ye=Ce.length;Ge<Ye;Ge++){let mt=Ce[Ge];Gt(T,E,mt,mt.viewport)}}else Ae.length>0&&en(Fe,Ae,E,k),ln&&xe.render(E),Gt(T,E,k)}W!==null&&P===0&&(re.updateMultisampleRenderTarget(W),re.updateRenderTargetMipmap(W)),Y&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),pe.resetDefaultState(),K=-1,j=null,w.pop(),w.length>0?(S=w[w.length-1],re.setTextureUnits(S.state.textureUnits),zt===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function $e(E,k,ne,Y){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)ne=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Fe=k.isArrayCamera?kt:Je;if(!E.frustumCulled||E.intersectsFrustum(Fe)){Y&&Lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let Ae=q.update(E),Ce=E.material;Ce.visible&&T.push(E,Ae,Ce,ne,Lt.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Fe=k.isArrayCamera?kt:Je;if(!E.frustumCulled||E.intersectsFrustum(Fe)){let Ae=q.update(E),Ce=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Lt.copy(E.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),Lt.copy(Ae.boundingSphere.center)),Lt.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(Ce)){let Ge=Ae.groups;for(let Ye=0,mt=Ge.length;Ye<mt;Ye++){let Oe=Ge[Ye],dt=Ce[Oe.materialIndex];dt&&dt.visible&&T.push(E,Ae,dt,ne,Lt.z,Oe,k)}}else Ce.visible&&T.push(E,Ae,Ce,ne,Lt.z,null,k)}}}let Te=E.children;for(let Fe=0,Ae=Te.length;Fe<Ae;Fe++)$e(Te[Fe],k,ne,Y)}function Gt(E,k,ne,Y){let{opaque:Z,transmissive:Te,transparent:Fe}=E;S.setupLightsView(ne),zt===!0&&J.setGlobalState(R.clippingPlanes,ne),Y&&_e.viewport(Q.copy(Y)),Z.length>0&&Jt(Z,k,ne),Te.length>0&&Jt(Te,k,ne),Fe.length>0&&Jt(Fe,k,ne),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function en(E,k,ne,Y){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Oe=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new xn(1,1,{generateMipmaps:!0,type:Oe?Pn:Zn,minFilter:$i,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Te=S.state.transmissionRenderTarget[Y.id],Fe=Y.viewport||Q;Te.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Ae=R.getRenderTarget(),Ce=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(Te),R.getClearColor(ee),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),ln&&xe.render(ne);let Ye=R.toneMapping;R.toneMapping=Mi;let mt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),zt===!0&&J.setGlobalState(R.clippingPlanes,Y),Jt(E,ne,Y),re.updateMultisampleRenderTarget(Te),re.updateRenderTargetMipmap(Te),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let dt=0,rn=k.length;dt<rn;dt++){let Vt=k[dt],{object:Bt,geometry:Fn,material:Ue,group:Hn}=Vt;if(Ue.side===Wt&&Bt.layers.test(Y.layers)){let St=Ue.side;Ue.side=Cn,Ue.needsUpdate=!0,Yn(Bt,ne,Y,Fn,Ue,Hn),Ue.side=St,Ue.needsUpdate=!0,Oe=!0}}Oe===!0&&(re.updateMultisampleRenderTarget(Te),re.updateRenderTargetMipmap(Te))}R.setRenderTarget(Ae,Ce,Ge),R.setClearColor(ee,de),mt!==void 0&&(Y.viewport=mt),R.toneMapping=Ye}function Jt(E,k,ne){let Y=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Te=E.length;Z<Te;Z++){let Fe=E[Z],{object:Ae,geometry:Ce,group:Ge}=Fe,Ye=Fe.material;Ye.allowOverride===!0&&Y!==null&&(Ye=Y),Ae.layers.test(ne.layers)&&Yn(Ae,k,ne,Ce,Ye,Ge)}}function Yn(E,k,ne,Y,Z,Te){B!==null&&Z.isNodeMaterial&&B.setObject(E,Z),E.onBeforeRender(R,k,ne,Y,Z,Te),E.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(R,k,ne,Y,E,Te),Z.transparent===!0&&Z.side===Wt&&Z.forceSinglePass===!1?(Z.side=Cn,Z.needsUpdate=!0,R.renderBufferDirect(ne,k,Y,Z,E,Te),Z.side=Ji,Z.needsUpdate=!0,R.renderBufferDirect(ne,k,Y,Z,E,Te),Z.side=Wt):R.renderBufferDirect(ne,k,Y,Z,E,Te),E.onAfterRender(R,k,ne,Y,Z,Te)}function fn(E){let k=0;for(let ne of E)ne.texture!==null&&k++;return k}function En(E,k,ne){k.isScene!==!0&&(k=yn);let Y=D.get(E),Z=S.state.lights,Te=S.state.shadowsArray,Fe=Z.state.version,Ae=H.getParameters(E,Z.state,Te,k,ne,S.state.lightProbeGridArray),Ce=H.getProgramCacheKey(Ae),Ge=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let Ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=A.get(E.envMap||Y.environment,Ye),Y.envMapRotation=Y.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ge===void 0&&(E.addEventListener("dispose",Ie),Ge=new Map,Y.programs=Ge,Y.programVariants=new Map);let mt=Ge.get(Ce);if(mt!==void 0){if(Y.currentProgram===mt&&Y.lightsStateVersion===Fe)return cn(E,Ae),mt}else Ae.uniforms=H.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,ne,Ae),E.onBeforeCompile(Ae,R),mt=H.acquireProgram(Ae,Ce),Ge.set(Ce,mt),Y.uniforms=Ae.uniforms;let Oe=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=J.uniform),cn(E,Ae),Y.needsLights=Ku(E),Y.lightsStateVersion=Fe,Y.needsLights&&(Oe.ambientLightColor.value=Z.state.ambient,Oe.sunLights.value=Z.state.sun,Oe.sunLightShadows.value=Z.state.sunShadow,Oe.directionalLights.value=Z.state.directional,Oe.directionalLightShadows.value=Z.state.directionalShadow,Oe.spotLights.value=Z.state.spot,Oe.spotLightShadows.value=Z.state.spotShadow,Oe.rectAreaLights.value=Z.state.rectArea,Oe.ltc_1.value=Z.state.rectAreaLTC1,Oe.ltc_2.value=Z.state.rectAreaLTC2,Oe.pointLights.value=Z.state.point,Oe.pointLightShadows.value=Z.state.pointShadow,Oe.hemisphereLights.value=Z.state.hemi,Oe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Oe.sunShadowCascade.value=Z.state.sunShadowCascade,Oe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Oe.spotLightMatrix.value=Z.state.spotLightMatrix,Oe.spotLightMap.value=Z.state.spotLightMap,Oe.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=fn(S.state.lightProbeGridArray),Y.currentProgram=mt,Y.uniformsList=null,mt}function gi(E,k,ne,Y,Z){let Te=D.get(E),Fe=Te.currentProgram.id+","+Y+","+Z,Ae=Te.programVariants.get(Fe);return Ae===void 0?(Ae=En(E,k,ne),Te.programVariants.set(Fe,Ae)):(Te.currentProgram=Ae,Te.uniformsList=null,Te.outputColorSpace=Y,Te.toneMapping=Z),Ae}function ii(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Ea.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function cn(E,k){let ne=D.get(E);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function Xu(E,k,ne,Y,Z){k.isScene!==!0&&(k=yn),re.resetTextureUnits();let Te=k.fog,Fe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Ae=W===null?R.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:lt.workingColorSpace,Ce=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Ge=A.get(Y.envMap||Fe,Ce),Ye=Y.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,mt=!!ne.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Oe=!!ne.morphAttributes.position,dt=!!ne.morphAttributes.normal,rn=!!ne.morphAttributes.color,Vt=Mi;Y.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Vt=R.toneMapping);let Bt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,Fn=Bt!==void 0?Bt.length:0,Ue=D.get(Y),Hn=S.state.lights;if(zt===!0&&(Yt===!0||E!==j)){let Xt=E===j&&Y.id===K;J.setState(Y,E,Xt)}let St=!1,tr=!1;Y.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Hn.state.version||Z.isBatchedMesh&&Ue.batching===!1||!Z.isBatchedMesh&&Ue.batching===!0||Z.isBatchedMesh&&Ue.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ue.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ue.instancing===!1||!Z.isInstancedMesh&&Ue.instancing===!0||Z.isSkinnedMesh&&Ue.skinning===!1||!Z.isSkinnedMesh&&Ue.skinning===!0||Z.isInstancedMesh&&Ue.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ue.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ue.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ue.instancingMorph===!1&&Z.morphTexture!==null||Ue.envMap!==Ge||Y.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==J.numPlanes||Ue.numIntersection!==J.numIntersection)||Ue.vertexAlphas!==Ye||Ue.vertexTangents!==mt||Ue.morphTargets!==Oe||Ue.morphNormals!==dt||Ue.morphColors!==rn||Ue.morphTargetsCount!==Fn||Ue.numLightProbeGrids!==fn(S.state.lightProbeGridArray)?St=!0:(Ue.outputColorSpace!==Ae||Ue.toneMapping!==Vt)&&(tr=!0):(St=!0,Ue.__version=Y.version);let Un=Ue.currentProgram;(St===!0||tr===!0)&&(Un=tr===!0?gi(Y,k,Z,Ae,Vt):En(Y,k,Z),B&&Y.isNodeMaterial&&B.onUpdateProgram(Y,Un,Ue));let bc=!1,Fs=!1,nr=!1,xt=Un.getUniforms(),Mn=Ue.uniforms;if(_e.useProgram(Un.program)&&(bc=!0,Fs=!0,nr=!0),Y.id!==K&&(K=Y.id,Fs=!0),bc||j!==E){_e.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),xt.setValue(z,"projectionMatrix",E.projectionMatrix),xt.setValue(z,"viewMatrix",E.matrixWorldInverse);let pn=xt.map.cameraPosition;pn!==void 0&&pn.setValue(z,Tn.setFromMatrixPosition(E.matrixWorld)),nt.logarithmicDepthBuffer&&xt.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&xt.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),j!==E&&(j=E,Fs=!0,nr=!0)}if(Ue.needsLights&&(Hn.state.sunShadowMap.length>0&&xt.setValue(z,"sunShadowMap",Hn.state.sunShadowMap,re),Hn.state.directionalShadowMap.length>0&&xt.setValue(z,"directionalShadowMap",Hn.state.directionalShadowMap,re),Hn.state.spotShadowMap.length>0&&xt.setValue(z,"spotShadowMap",Hn.state.spotShadowMap,re),Hn.state.pointShadowMap.length>0&&xt.setValue(z,"pointShadowMap",Hn.state.pointShadowMap,re)),Z.isSkinnedMesh){xt.setOptional(z,Z,"bindMatrix"),xt.setOptional(z,Z,"bindMatrixInverse");let Xt=Z.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),xt.setValue(z,"boneTexture",Xt.boneTexture,re))}Z.isBatchedMesh&&(xt.setOptional(z,Z,"batchingTexture"),xt.setValue(z,"batchingTexture",Z._matricesTexture,re),xt.setOptional(z,Z,"batchingIdTexture"),xt.setValue(z,"batchingIdTexture",Z._indirectTexture,re),xt.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(z,"batchingColorTexture",Z._colorsTexture,re));let Pi=ne.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&C.update(Z,ne,Un),(Fs||Ue.receiveShadow!==Z.receiveShadow)&&(Ue.receiveShadow=Z.receiveShadow,xt.setValue(z,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=sM()),Fs){if(xt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Ue.needsLights&&ju(Mn,nr),Te&&Y.fog===!0&&X.refreshFogUniforms(Mn,Te),X.refreshMaterialUniforms(Mn,Y,ge,me,S.state.transmissionRenderTarget[E.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){let Xt=M,pn=0;for(let Vi of S.state.lightProbeGridArray)Vi.texture!==null&&(Xt.textures[pn]=Vi.texture,Xt.min[pn]=Vi.boundingBox.min,Xt.max[pn]=Vi.boundingBox.max,Xt.resolution[pn]=Vi.resolution,Xt.intensity[pn]=Vi.intensity,pn++);for(let Vi in Xt)Xt[Vi].length=pn;Mn.probesSH.value=Xt.textures,Mn.probesMin.value=Xt.min,Mn.probesMax.value=Xt.max,Mn.probesResolution.value=Xt.resolution,Mn.probesIntensity.value=Xt.intensity}Ea.upload(z,ii(Ue),Mn,re)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ea.upload(z,ii(Ue),Mn,re),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&xt.setValue(z,"center",Z.center),xt.setValue(z,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(z,"normalMatrix",Z.normalMatrix),xt.setValue(z,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let Xt=Y.uniformsGroups;for(let pn=0,Vi=Xt.length;pn<Vi;pn++){let Lf=Xt[pn];ve.update(Lf,Un),ve.bind(Lf,Un)}}return Un}function ju(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ku(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(E,k,ne){let Y=D.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),D.get(E.texture).__webglTexture=k,D.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ne,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let ne=D.get(E);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,ne=0){W=E,O=k,P=ne;let Y=null,Z=!1,Te=!1;if(E){let Ae=D.get(E);if(Ae.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,Ae.__webglFramebuffer),Q.copy(E.viewport),fe.copy(E.scissor),Ne=E.scissorTest,_e.viewport(Q),_e.scissor(fe),_e.setScissorTest(Ne),K=-1;return}else if(Ae.__webglFramebuffer===void 0)re.setupRenderTarget(E);else if(Ae.__hasExternalTextures)re.rebindTextures(E,D.get(E.texture).__webglTexture,D.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ye=E.depthTexture;if(Ae.__boundDepthTexture!==Ye){if(Ye!==null&&D.has(Ye)&&(E.width!==Ye.image.width||E.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(E)}}let Ce=E.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let Ge=D.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ge[k])?Y=Ge[k][ne]:Y=Ge[k],Z=!0):E.samples>0&&re.useMultisampledRTT(E)===!1?Y=D.get(E).__webglMultisampledFramebuffer:Array.isArray(Ge)?Y=Ge[ne]:Y=Ge,Q.copy(E.viewport),fe.copy(E.scissor),Ne=E.scissorTest}else Q.copy(ye).multiplyScalar(ge).round(),fe.copy(De).multiplyScalar(ge).round(),Ne=We;if(ne!==0&&(Y=U),_e.bindFramebuffer(z.FRAMEBUFFER,Y)&&_e.drawBuffers(E,Y),_e.viewport(Q),_e.scissor(fe),_e.setScissorTest(Ne),Z){let Ae=D.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ae.__webglTexture,ne)}else if(Te){let Ae=k;for(let Ce=0;Ce<E.textures.length;Ce++){let Ge=D.get(E.textures[Ce]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ce,Ge.__webglTexture,ne,Ae)}}else if(E!==null&&ne!==0){let Ae=D.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ae.__webglTexture,ne)}K=-1};function er(E){let k=D.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=nt.textureFormatReadable(E.format),k.__typeReadable=nt.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,ne,Y,Z,Te,Fe,Ae=0){if(!(E&&E.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=D.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let Ge=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);try{let Ye=E.textures[Ae],mt=Ye.format,Oe=Ye.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ae);let dt=er(Ye);if(dt.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Y&&ne>=0&&ne<=E.height-Z&&z.readPixels(k,ne,Y,Z,le.convert(mt),le.convert(Oe),Te)}finally{_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(E,k,ne,Y,Z,Te,Fe,Ae=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=D.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ce=Ce[Fe]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(k>=0&&k<=E.width-Y&&ne>=0&&ne<=E.height-Z){let Ge=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ce);let Ye=E.textures[Ae],mt=Ye.format,Oe=Ye.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ae);let dt=er(Ye);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,rn),z.bufferData(z.PIXEL_PACK_BUFFER,Te.byteLength,z.STREAM_READ),z.readPixels(k,ne,Y,Z,le.convert(mt),le.convert(Oe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(z.READ_FRAMEBUFFER,Ge);let Vt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await hm(z,Vt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,rn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Te),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(rn),z.deleteSync(Vt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,ne=0){let Y=Math.pow(2,-ne),Z=Math.floor(E.image.width*Y),Te=Math.floor(E.image.height*Y),Fe=k!==null?k.x:0,Ae=k!==null?k.y:0;re.setTexture2D(E,0),_e.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,Fe,Ae,Z,Te),_e.unbindTexture()},this.copyTextureToTexture=function(E,k,ne=null,Y=null,Z=0,Te=0){let Fe,Ae,Ce,Ge,Ye,mt,Oe,dt,rn,Vt=E.isCompressedTexture?E.mipmaps[Te]:E.image;if(ne!==null)Fe=ne.max.x-ne.min.x,Ae=ne.max.y-ne.min.y,Ce=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,Ye=ne.min.y,mt=ne.isBox3?ne.min.z:0;else{let xt=Math.pow(2,-Z);Fe=Math.floor(E.width*xt),Ae=Math.floor(E.height*xt),E.isDataArrayTexture?Ce=Vt.depth:E.isData3DTexture?Ce=Math.floor(Vt.depth*xt):Ce=1,Ge=0,Ye=0,mt=0}Y!==null?(Oe=Y.x,dt=Y.y,rn=Y.z):(Oe=0,dt=0,rn=0);let Bt=le.convert(k.format),Fn=le.convert(k.type),Ue;k.isData3DTexture?(re.setTexture3D(k,0),Ue=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(re.setTexture2DArray(k,0),Ue=z.TEXTURE_2D_ARRAY):(re.setTexture2D(k,0),Ue=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let Hn=_e.getParameter(z.UNPACK_ROW_LENGTH),St=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),tr=_e.getParameter(z.UNPACK_SKIP_PIXELS),Un=_e.getParameter(z.UNPACK_SKIP_ROWS),bc=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Vt.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Vt.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Ge),_e.pixelStorei(z.UNPACK_SKIP_ROWS,Ye),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,mt);let Fs=E.isDataArrayTexture||E.isData3DTexture,nr=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let xt=D.get(E),Mn=D.get(k),Pi=D.get(xt.__renderTarget),Xt=D.get(Mn.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,Pi.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let pn=0;pn<Ce;pn++)Fs&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,D.get(E).__webglTexture,Z,mt+pn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,D.get(k).__webglTexture,Te,rn+pn)),z.blitFramebuffer(Ge,Ye,Ge+Fe,Ye+Ae,Oe,dt,Oe+Fe,dt+Ae,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||D.has(E)){let xt=D.get(E),Mn=D.get(k);_e.bindFramebuffer(z.READ_FRAMEBUFFER,V),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,$);for(let Pi=0;Pi<Ce;Pi++)Fs?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,xt.__webglTexture,Z,mt+Pi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,xt.__webglTexture,Z),nr?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mn.__webglTexture,Te,rn+Pi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mn.__webglTexture,Te),Z!==0?z.blitFramebuffer(Ge,Ye,Ge+Fe,Ye+Ae,Oe,dt,Oe+Fe,dt+Ae,z.COLOR_BUFFER_BIT,z.NEAREST):nr?z.copyTexSubImage3D(Ue,Te,Oe,dt,rn+Pi,Ge,Ye,Fe,Ae):z.copyTexSubImage2D(Ue,Te,Oe,dt,Ge,Ye,Fe,Ae);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else nr?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ue,Te,Oe,dt,rn,Fe,Ae,Ce,Bt,Fn,Vt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(Ue,Te,Oe,dt,rn,Vt.width,Vt.height,Ce,Bt,Vt.data):z.texSubImage3D(Ue,Te,Oe,dt,rn,Fe,Ae,Ce,Bt,Fn,Vt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Te,Oe,dt,Fe,Ae,Bt,Fn,Vt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Te,Oe,dt,Vt.width,Vt.height,Bt,Vt.data):z.texSubImage2D(z.TEXTURE_2D,Te,Oe,dt,Fe,Ae,Bt,Fn,Vt);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Hn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,St),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,tr),_e.pixelStorei(z.UNPACK_SKIP_ROWS,Un),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,bc),Te===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(Ue),_e.unbindTexture()},this.initRenderTarget=function(E){D.get(E).__webglFramebuffer===void 0&&re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?re.setTextureCube(E,0):E.isData3DTexture?re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?re.setTexture2DArray(E,0):re.setTexture2D(E,0),_e.unbindTexture()},this.resetState=function(){O=0,P=0,W=null,_e.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var rM=new Float64Array(1),nT=new Int32Array(rM.buffer);function Ad(i,e){if(e===ed)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Aa||e===Ko){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Aa)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Eu(i){let e=new Map,t=new Map,n=i.clone();return Km(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Km(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Km(i.children[n],e.children[n],t)}var Ru=class extends Yi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Wd(t)}),this.register(function(t){return new qd(t)}),this.register(function(t){return new Xd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Gd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Cu(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cu(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new jd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ts.extractUrlBase(e);a=Ts.resolveURL(l,this.path)}else a=Ts.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ba(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Qm){try{a[ut.KHR_BINARY_GLTF]=new Kd(e)}catch(d){s&&s(d);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new tf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case ut.KHR_MATERIALS_UNLIT:a[d]=new Id;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[d]=new Yd(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[d]=new Jd;break;case ut.KHR_MESH_QUANTIZATION:a[d]=new $d;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function aM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function tn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Pd=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Pe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Rn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new qs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new vr(u),l.distance=d;break;case"spot":l=new Uo(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ns(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Id=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return ci}extendParams(e,t,n){let s=[];e.color=new Pe(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Rn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,jt))}return Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Dd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ud=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Od=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Rn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,jt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(r[0],r[1],r[2],Rn),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Gd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(r[0],r[1],r[2],Rn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,jt)),Promise.all(s)}},Vd=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Hd=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return tn(this.parser,e,this.name)!==null?jn:null}extendMaterialParams(e,t){let n=tn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Wd=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},qd=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Xd=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Cu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},jd=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Ti.TRIANGLES&&l.mode!==Ti.TRIANGLE_STRIP&&l.mode!==Ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let p of d){let b=new je,m=new L,g=new Dt,v=new L(1,1,1),y=new pr(p.geometry,p.material,h);for(let T=0;T<h;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,T),c.SCALE&&v.fromBufferAttribute(c.SCALE,T),y.setMatrixAt(T,b.compose(m,g,v));let M=null;for(let T in c)if(T==="_COLOR_0"){let S=c[T];y.instanceColor=new Ui(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let x=y.geometry;M=new yt,M.name=x.name;for(let w in x.attributes)M.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)M.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)M.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),y.geometry=M}let S=c[T];M.setAttribute(T,new Ui(S.array,S.itemSize,S.normalized))}an.prototype.copy.call(y,p),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Qm="glTF",Qo=12,Ym={JSON:1313821514,BIN:5130562},Kd=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Qo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Qm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Qo,r=new DataView(e,Qo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Ym.JSON){let l=new Uint8Array(e,Qo+a,o);this.content=n.decode(l)}else if(c===Ym.BIN){let l=Qo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Yd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Qd[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Qd[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Ia[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let b=f.attributes[p],m=c[p];m!==void 0&&(b.normalized=m)}d(f)},o,l,Rn,h)})})}},Jd=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},$d=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Pu=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,p=e*l,b=p-l,m=-2*f+3*h,g=f-h,v=1-m,y=g-h+d;for(let M=0;M!==o;M++){let T=a[b+M+o],S=a[b+M+c]*u,x=a[p+M+o],w=a[p+M]*u;r[M]=v*T+y*S+m*x+g*w}return r}},oM=new Dt,Zd=class extends Pu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return oM.fromArray(r).normalize().toArray(r),r}},Ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ia={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Jm={9728:Ht,9729:gn,9984:wa,9985:Pl,9986:Go,9987:$i},$m={33071:xi,33648:ta,10497:qn},Ed={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Qd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ks={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cM={CUBICSPLINE:void 0,LINEAR:hr,STEP:ur},Rd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Nt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ji})),i.DefaultMaterial}function Ar(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ns(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uM(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function hM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dM(i){let e,t=i.extensions&&i.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Cd(t.attributes):e=i.indices+":"+Cd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Cd(i.targets[n]);return e}function Cd(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function ef(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pM=new je,tf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new aM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new xr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Bo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ba(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ar(r,o,s),ns(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ts.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ed[s.type],o=Ia[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Rt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Ed[s.type],l=Ia[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(f&&f!==d){let g=Math.floor(h/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,y=t.cache.get(v);y||(b=new l(o,g*f,s.count*f/u),y=new xs(b,f/u),t.cache.add(v,y)),m=new ji(y,c,h%f/u,p)}else o===null?b=new l(s.count*c):b=new l(o,h,s.count*c),m=new Rt(b,c,p);if(s.sparse!==void 0){let g=Ed.SCALAR,v=Ia[s.sparse.indices.componentType],y=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new v(a[1],y,s.sparse.count*g),S=new l(a[2],M,s.sparse.count*c);o!==null&&(m=new Rt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=T.length;x<w;x++){let I=T[x];if(m.setX(I,S[x*c]),c>=2&&m.setY(I,S[x*c+1]),c>=3&&m.setZ(I,S[x*c+2]),c>=4&&m.setW(I,S[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Jm[h.magFilter]||gn,u.minFilter=Jm[h.minFilter]||$i,u.wrapS=$m[h.wrapS]||qn,u.wrapT=$m[h.wrapT]||qn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ht&&u.minFilter!==gn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,p){t.parse(h,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let g=new bn(m);g.needsUpdate=!0,f(g)}),t.load(Ts.resolveURL(h,r.path),b,void 0,p)})})}let d=u.then(function(h){return l===!0&&o.revokeObjectURL(c),ns(h,a),h.userData.mimeType=a.mimeType||fM(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new ma,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new pa,Xn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Nt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ut.KHR_MATERIALS_UNLIT]){let d=s[ut.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new Pe(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Rn),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,jt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Wt);let u=r.alphaMode||Rd.OPAQUE;if(u===Rd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Rd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ci&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==ci&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ci){let d=r.emissiveFactor;o.emissive=new Pe().setRGB(d[0],d[1],d[2],Rn)}return r.emissiveTexture!==void 0&&a!==ci&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,jt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),ns(d,r),t.associations.set(d,{materials:e}),r.extensions&&Ar(s,d,r),d})}createUniqueName(e){let t=Ft.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Zm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=dM(l),d=s[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Zm(new yt,l,t),l.mode===Ti.TRIANGLE_STRIP?h=h.then(f=>Ad(f,Ko)):l.mode===Ti.TRIANGLE_FAN&&(h=h.then(f=>Ad(f,Aa))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?lM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,p=u.length;f<p;f++){let b=u[f],m=a[f],g,v=l[f];if(m.mode===Ti.TRIANGLES||m.mode===Ti.TRIANGLE_STRIP||m.mode===Ti.TRIANGLE_FAN||m.mode===void 0){let y=r.isSkinnedMesh===!0,M=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");y&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=y&&M?new _o(b,v):new Xe(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Ti.LINES)g=new Mo(b,v);else if(m.mode===Ti.LINE_STRIP)g=new mr(b,v);else if(m.mode===Ti.LINE_LOOP)g=new So(b,v);else if(m.mode===Ti.POINTS)g=new wo(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&hM(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ns(g,r),m.extensions&&Ar(s,g,m),t.assignFinalMaterial(g),d.push(g)}for(let f=0,p=d.length;f<p;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Ar(s,d[0],r),d[0];let h=new ot;r.extensions&&Ar(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,p=d.length;f<p;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mn(bu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ws(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ns(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let h=new je;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new yo(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],p=s.samplers[f.sampler],b=f.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],p=d[2],b=d[3],m=d[4],g=[];for(let y=0,M=h.length;y<M;y++){let T=h[y],S=f[y],x=p[y],w=b[y],I=m[y];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,S,x,w,I);if(R)for(let F=0;F<R.length;F++)g.push(R[F])}let v=new br(r,void 0,g);return ns(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,pM)});for(let f=0,p=d.length;f<p;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,p=d[0];u.pivot=new L().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new da:l.length>1?u=new ot:l.length===1?u=l[0]:u=new an,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),ns(u,r),r.extensions&&Ar(n,u,r),r.matrix!==void 0){let d=new je;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ot;n.name&&(r.name=s.createUniqueName(n.name)),ns(r,n),n.extensions&&Ar(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?r.add(Eu(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof Xn||h instanceof bn)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Ks[r.path]===Ks.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(Ks[r.path]){case Ks.weights:u=ys;break;case Ks.rotation:u=Ms;break;case Ks.translation:case Ks.scale:u=Ws;break;default:n.itemSize===1?u=ys:u=Ws;break}let d=s.interpolation!==void 0?cM[s.interpolation]:hr,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let b=new u(c[f]+"."+Ks[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=ef(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ms?Zd:Pu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mM(i,e,t){let n=e.attributes,s=new oi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){let u=ef(Ia[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,p=h.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),h.normalized){let b=ef(Ia[h.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new Jn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Zm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Qd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return lt.workingColorSpace!==Rn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),ns(i,e),mM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?uM(i,e.targets,t):i})}var eg=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),y=0;y<g.length;++y){var M=g.charCodeAt(y);v[y]=M>96?M-97:M>64?M-39:M+4}for(var T=0,y=0;y<g.length;++y)v[T++]=v[y]<60?n[v[y]]:(v[y]-60)*64+v[++y];return v.buffer.slice(0,T)}function c(g,v,y,M,T,S,x){var w=g.exports.sbrk,I=M+3&-4,R=w(I*T),F=w(S.length),B=new Uint8Array(g.exports.memory.buffer);B.set(S,F);var U=v(R,M,T,F,S.length);if(U==0&&x&&x(R,I,T),y.set(B.subarray(R,R+M*T)),w(R-w(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},d=[],h=0;function f(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(y){var M=y.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),y=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(y),T=d.length;T<g;++T)d[T]=f(M);for(var T=g;T<d.length;++T)d[T].object.postMessage({});d.length=g,URL.revokeObjectURL(M)}function b(g,v,y,M,T){for(var S=d[0],x=1;x<d.length;++x)d[x].pending<S.pending&&(S=d[x]);return new Promise(function(w,I){var R=new Uint8Array(y),F=++h;S.pending+=g,S.requests[F]={resolve:w,reject:I},S.object.postMessage({id:F,count:g,size:v,source:R,mode:M,filter:T},[R.buffer])})}function m(g){var v=g.data;self.ready.then(function(y){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);c(y,y.exports[v.mode],M,v.count,v.size,v.source,y.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(T){self.postMessage({id:v.id,count:v.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,y,M,T){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,y,M,r.exports[l[T]])},decodeIndexBuffer:function(g,v,y,M){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,y,M)},decodeIndexSequence:function(g,v,y,M){c(r,r.exports.meshopt_decodeIndexSequence,g,v,y,M)},decodeGltfBuffer:function(g,v,y,M,T,S){c(r,r.exports[u[T]],g,v,y,M,r.exports[l[S]])},decodeGltfBufferAsync:function(g,v,y,M,T){return d.length>0?b(g,v,y,u[M],l[T]):a.then(function(){var S=new Uint8Array(g*v);return c(r,r.exports[u[M]],S,g,v,y,r.exports[l[T]]),S})}}})();var ec=class i extends Xe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Pe(t.color):new Pe(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new ai,d=new L,h=new L,f=new L,p=new je,b=new L(0,0,-1),m=new ft,g=new L,v=new L,y=new ft,M=new je,T=new xn(r,a,{samples:l,type:Pn}),S=new on({name:c.name!==void 0?c.name:"unspecified",uniforms:xu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(x,w,I){let R=this.getReflectionCamera(I);if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(I.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),g.subVectors(h,f),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(h),p.extractRotation(I.matrixWorld),b.set(0,0,-1),b.applyMatrix4(p),b.add(f),v.subVectors(h,b),v.reflect(d).negate(),v.add(h),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(d),R.lookAt(v),R.far=I.far,R.updateMatrixWorld(),R.projectionMatrix.copy(I.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,h),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let B=R.projectionMatrix;R.isOrthographicCamera?(y.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],y.z=-I.far,y.w=1):(y.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],y.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],y.z=-1,y.w=(1+B.elements[10])/B.elements[14]),m.multiplyScalar(2/m.dot(y)),B.elements[2]=m.x,B.elements[6]=m.y,R.isOrthographicCamera?(B.elements[10]=m.z-o,B.elements[14]=m.w-1):(B.elements[10]=m.z+1-o,B.elements[14]=m.w),n.visible=!1;let U=x.getRenderTarget(),V=x.xr.enabled,$=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(T),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(w,R),x.xr.enabled=V,x.shadowMap.autoUpdate=$,x.setRenderTarget(U);let O=I.viewport;O!==void 0&&x.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let w=this._reflectionCameras.get(x);return w===void 0&&(w=x.clone(),this._reflectionCameras.set(x,w)),w}}};ec.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Lu=["#d4936b","#e0a078","#c98560","#9a5c40","#6e3f2c"],gM=["#3f7a7c","#4a86b0","#6a4424","#5a7a34","#6a7a88"],ag=["#eae4d8","#c0582a","#3a2430","#7a4a32","#d8a850","#9a96a0"],bM=[["#efe2c4","#c9685c","#5c8c7c","#2e4066"],["#b84a38","#4a6a9a","#6a8a4a","#c89a3a"],["#e9ae24","#b8362c","#2c6a58","#34588c"],["#2c6466","#7a2c3a","#d8caa8","#2c4066"]],xM=["#263f6a","#a83a30","#1f5a4a","#2e4066"],og=["#3f5b69","#34465e","#6e5a46","#d0662a","#34383e"],vM=["#35544a","#a63a34","#2e3a52","#2a3038","#d8a22a"],cg=["#cc5138","#23365c","#efb83c","#347a64","#3a404a"],tg={pe:5,ye:5,ch:5,po:6,ba:4,so:2,cv:5,cc:5,ha:4,hc:4,att:3,pa:5,bt:5,pi:2,ta:2},_M={pe:0,ye:0,ch:2,po:3,ba:3,so:1,cv:1,cc:0,ha:0,hc:0,att:2,pa:0,bt:0,pi:0,ta:1},ng=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}};function lg(){let i=ng("bd_avatar");if(!i||!i.v2)try{for(let n of Object.keys(localStorage))if(/^sb-.*-auth-token$/.test(n)){let s=ng(n),r=s&&(s.user||s.currentSession&&s.currentSession.user);r&&r.user_metadata&&r.user_metadata.avatar&&(i=r.user_metadata.avatar)}}catch{}let e=i&&i.v2,t={..._M};if(e)for(let n in tg)Number.isInteger(e[n])&&e[n]>=0&&e[n]<tg[n]&&(t[n]=e[n]);return t}var fi=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e||i,t},hi=i=>[1,3,5].map(e=>parseInt(i.substr(e,2),16)),di=i=>"rgb("+i.map(e=>Math.max(0,Math.min(255,Math.round(e)))).join()+")";function nf(i,e,t,n){let s=fi(e),r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,e,e),r.globalCompositeOperation="destination-in",r.drawImage(t,0,0,e,e),i.globalCompositeOperation="multiply",i.drawImage(s,0,0),i.globalCompositeOperation="source-over"}function Iu(i,e,t){let n=fi(t),s=n.getContext("2d");return s.drawImage(i,0,0,t,t),s.globalCompositeOperation="multiply",s.fillStyle=e,s.fillRect(0,0,t,t),s.globalCompositeOperation="destination-in",s.drawImage(i,0,0,t,t),n}var yM=i=>()=>(i=i*16807%2147483647,i/2147483647);function MM(i,e,t){let n=fi(t),s=n.getContext("2d"),r=t/2048,a=bM[i.ha][i.hc],o=(c,l,u,d)=>s.fillRect(c*t,l*t,u*t,d*t);if(i.t)s.fillStyle=di(hi(i.t.fond).map(c=>c*1.1+6)),s.fillRect(0,0,t,t),i.t.f(s,t);else if(i.ha===0){s.fillStyle="#ece2cc",s.fillRect(0,0,t,t),s.fillStyle=xM[i.hc];for(let c=0;c<2048;c+=50)s.fillRect(0,(c+31)*r,t,19*r)}else if(i.ha===1)s.fillStyle=di(hi(a).map(c=>c*1.12+18)),s.fillRect(0,0,t,t);else if(i.ha===2)s.fillStyle=di(hi(a).map(c=>c*1.1)),s.fillRect(0,0,t,t);else{s.fillStyle=di(hi(a).map(u=>u*1.25+14)),s.fillRect(0,0,t,t);let c=fi(24,16),l=c.getContext("2d");l.strokeStyle="rgba(0,0,0,.30)",l.lineWidth=2.4,l.beginPath(),l.moveTo(0,3),l.lineTo(6,13),l.lineTo(12,3),l.lineTo(18,13),l.lineTo(24,3),l.stroke(),l.strokeStyle="rgba(255,255,255,.13)",l.beginPath(),l.moveTo(0,0),l.lineTo(6,10),l.lineTo(12,0),l.lineTo(18,10),l.lineTo(24,0),l.stroke(),s.fillStyle=s.createPattern(c,"repeat"),s.save(),s.scale(r*1.1,r*1.1),s.fillRect(0,0,t/r,t/r),s.restore(),s.fillStyle="rgba(0,0,0,.20)";for(let u of[.4,.47,.53,.6])o(u-.003,0,.006,.82);s.strokeStyle="rgba(0,0,0,.28)",s.lineWidth=7*r;for(let u of[.435,.565]){s.beginPath();for(let d=0;d<.82;d+=.002){let h=(u+.017*Math.sin(d*150))*t;d?s.lineTo(h,d*t):s.moveTo(h,0)}s.stroke(),s.beginPath();for(let d=0;d<.82;d+=.002){let h=(u-.017*Math.sin(d*150))*t;d?s.lineTo(h,d*t):s.moveTo(h,0)}s.stroke()}}if(s.globalCompositeOperation="multiply",s.drawImage(i.ha===1&&!i.t?e.h_carreaux:e.h_ombre,0,0,t,t),s.globalCompositeOperation="source-over",i.ha===2&&!i.t){s.fillStyle="rgba(236,238,232,.92)",o(.32,.7,.36,.022),o(.32,.075,.36,.022),o(0,.7,.31,.022),o(.69,.7,.31,.022),s.fillStyle="rgba(0,0,0,.16)",o(.488,.4,.003,.41),o(.51,.4,.003,.41),s.fillStyle="#efe9d6";for(let c=.46;c<.78;c+=.075)s.beginPath(),s.arc(.499*t,c*t,9*r,0,7),s.fill()}if(i.att===1&&!i.t){let c=fi(t),l=c.getContext("2d"),u=(...h)=>{l.beginPath(),h.forEach(([f,p],b)=>b?l.lineTo(f*t,p*t):l.moveTo(f*t,p*t)),l.closePath(),l.fill()};l.fillStyle=di(hi(og[i.pa]).map(h=>h*1.1+8)),l.fillRect(.32*t,.665*t,.36*t,.16*t),l.fillRect(.32*t,0,.36*t,.1*t),u([.425,.53],[.575,.53],[.6,.68],[.4,.68]),u([.42,.09],[.58,.09],[.535,.2],[.465,.2]),u([.428,.545],[.452,.545],[.442,.33],[.418,.33]),u([.548,.545],[.572,.545],[.582,.33],[.558,.33]),u([.47,.19],[.5,.19],[.445,.34],[.418,.34]),u([.5,.19],[.53,.19],[.582,.34],[.555,.34]),l.strokeStyle="rgba(255,236,190,.45)",l.lineWidth=3*r,l.setLineDash([10*r,7*r]),l.strokeRect(.462*t,.572*t,.076*t,.06*t),l.beginPath(),l.moveTo(.43*t,.537*t),l.lineTo(.57*t,.537*t),l.stroke(),l.setLineDash([]),l.fillStyle="#d9b25a";for(let h of[.44,.56])l.beginPath(),l.arc(h*t,.549*t,12*r,0,7),l.fill();let d=fi(t);d.getContext("2d").drawImage(c,0,0),l.globalCompositeOperation="multiply",l.drawImage(e.h_ombre,0,0,t,t),l.globalCompositeOperation="destination-in",l.drawImage(d,0,0),s.drawImage(c,0,0)}return s.globalCompositeOperation="destination-in",s.drawImage(e.m_haut,0,0,t,t),n}function SM(i,e,[t,n,s]){let r=fi(e),a=r.getContext("2d"),o=(c,l)=>{a.fillStyle=l;for(let u of[.085,.185,.605,.705])a.fillRect(.3*e,(u-c)*e,.4*e,2*c*e);for(let u of[.415,.585])a.fillRect((u-c)*e,.2*e,2*c*e,.4*e)};return a.fillStyle=t,a.fillRect(0,0,e,e),o(.02,n),o(.0125,s),a.globalCompositeOperation="multiply",a.drawImage(i.h_ombre,0,0,e,e),a.globalCompositeOperation="destination-in",a.drawImage(i.h_gilet,0,0,e,e),r}function ig(i,e,t){let s=fi(2048),r=s.getContext("2d"),a=hi(Lu[i.pe]),o=hi(Lu[0]);r.drawImage(e.h_corps,0,0,2048,2048),nf(r,2048,e.m_mains,di(a.map((l,u)=>255*Math.min(1,l/o[u]*.97))));{let l=fi(2048),u=l.getContext("2d");u.fillStyle=di([44,38,28].map(d=>d*(i.pe>2?.45:1))),u.fillRect(0,0,2048,2048),u.globalCompositeOperation="destination-in",u.drawImage(e.m_mains,0,0,2048,2048),r.globalCompositeOperation="screen",r.drawImage(l,0,0),r.globalCompositeOperation="source-over"}if(nf(r,2048,e.m_bas,di(hi(i.t?i.t.pa:og[i.pa]).map(l=>l*1.08+8))),nf(r,2048,e.m_bottes,di(hi(i.t?i.t.bt:vM[i.bt]).map(l=>l*1.05))),i.ta){r.save(),r.globalAlpha=.62,r.strokeStyle="#1d2c44",r.lineWidth=7;for(let l of[.1,.9])r.setTransform(1,0,0,1,l*2048,.9*2048),r.beginPath(),r.arc(0,-26*1.25,26*.26,0,7),r.moveTo(0,-26),r.lineTo(0,26),r.moveTo(-26*.5,-26*.55),r.lineTo(26*.5,-26*.55),r.moveTo(-26*.85,26*.2),r.quadraticCurveTo(-26*.6,26,0,26),r.quadraticCurveTo(26*.6,26,26*.85,26*.2),r.stroke();r.restore()}let c=MM(i,e,2048);return r.drawImage(c,0,0),c.width=0,t&&r.drawImage(SM(e,2048,t),0,0),s}function wM(i,e){let n=fi(1024),s=n.getContext("2d"),r=hi(Lu[i.pe]),a=hi(Lu[0]);s.drawImage(e.h_tete,0,0,1024,1024),s.globalCompositeOperation="multiply",s.fillStyle=di(r.map((h,f)=>255*Math.min(1,h/a[f]))),s.fillRect(0,0,1024,.72*1024),s.globalCompositeOperation="screen",s.fillStyle=di([50,42,30].map(h=>h*(i.pe>2?.45:1))),s.fillRect(0,0,1024,.72*1024),s.globalCompositeOperation="source-over";let o=.262*1024,c=.932*1024;s.save(),s.beginPath(),s.arc(o,c,.0185*1024,0,7),s.clip(),s.globalCompositeOperation="color",s.fillStyle=gM[i.ye],s.fillRect(o-30,c-30,60,60),s.restore();let l=ag[i.po],u=di(hi(l).map(h=>h*1.25+10)),d=Iu(e.h_sourcils,u,1024);if(s.globalAlpha=i.so?1:.55,s.drawImage(d,0,0),i.so&&s.drawImage(d,0,-2),s.globalAlpha=1,s.globalAlpha=i.ba===0||i.ba===2?.13:0,s.globalAlpha&&s.drawImage(Iu(e.h_barbe,"#8a8a92",1024),0,0),s.globalAlpha=1,i.ba){let h=Iu(e.h_barbe,u,1024);if(i.ba===2){let f=h.getContext("2d"),p=fi(1024),b=p.getContext("2d");b.filter="blur(5px)",b.fillStyle="#fff",b.beginPath(),b.moveTo(.415*1024,.41*1024),b.quadraticCurveTo(.45*1024,.352*1024,.487*1024,.35*1024),b.quadraticCurveTo(.53*1024,.352*1024,.565*1024,.41*1024),b.quadraticCurveTo(.53*1024,.392*1024,.487*1024,.391*1024),b.quadraticCurveTo(.445*1024,.392*1024,.415*1024,.41*1024),b.fill(),f.globalCompositeOperation="destination-in",f.drawImage(p,0,0)}s.globalAlpha=i.ba===1?.62:1,s.drawImage(h,0,0),s.globalAlpha=1}return i.cv===1&&s.drawImage(Iu(e.h_bonnet,di(hi(cg[i.cc]).map(h=>h*1.5)),1024),0,0),n}var Qe={y:.004,z:.868,rx:.0835,ry:.108,rz:.106};function nc(i,e,t=0){let n=e-Qe.z,s,r=1,a=Qe.y;if(n>=0)s=Math.sqrt(Math.max(0,1-(n/(Qe.rz+t))**2));else{let l=Math.min(1,-n/.11);s=1-.34*l*l,r=(1-.14*l*l)/s}let o=Math.sin(i)*(Qe.rx+t)*s*r,c=-Math.cos(i)*(Qe.ry+t+.006*Math.max(0,Math.cos(i)))*s;return[o,a+c,e]}function TM(i,e){let t=fi(256),n=t.getContext("2d",{willReadFrequently:!0});for(let h=0;h<8;h++)n.drawImage(e,Math.cos(h*.785)*2,Math.sin(h*.785)*2,256,256);let s=n.getImageData(0,0,256,256).data,r=i.attributes.position,a=i.attributes.uv,o=i.attributes.normal,c=new Float32Array(r.count*3),l=new Float32Array(r.count*3),u=0;for(let h=0;h<r.count;h++){let f=r.getX(h),p=r.getY(h),b=r.getZ(h),m=o.getX(h),g=o.getY(h),v=o.getZ(h),y=a.getX(h),M=1-a.getY(h);if(b>.765&&s[(Math.min(255,Math.max(0,M*256|0))*256+Math.min(255,Math.max(0,y*256|0)))*4+3]>20){let T=Math.atan2(f/Qe.rx,-(p-Qe.y)/Qe.ry),S=b;if(b>Qe.z){let F=Math.hypot(f/Qe.rx,(p-Qe.y)/Qe.ry,(b-Qe.z)/Qe.rz);S=Qe.z+(b-Qe.z)/F}let x=nc(T,S),w=Math.hypot(f,p-Qe.y);(Math.hypot(x[0],x[1]-Qe.y)<w||b>Qe.z)&&([f,p,b]=x),m=f/Qe.rx**2,g=(p-Qe.y)/Qe.ry**2,v=Math.max(0,b-Qe.z)/Qe.rz**2;let R=Math.hypot(m,g,v)||1;m/=R,g/=R,v/=R,u++}c.set([f,p,b],h*3),l.set([m,g,v],h*3)}let d=i.clone();return d.setAttribute("position",new Rt(c,3)),d.setAttribute("normal",new Rt(l,3)),d}var ui=Math.PI,tc=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function AM(i){let e=Math.abs(i)*180/ui,t=[[0,.941],[28,.939],[46,.928],[56,.912],[63,.868],[70,.836],[80,.834],[86,.868],[104,.872],[117,.842],[130,.814],[150,.794],[180,.788]],n=1;for(;t[n][0]<e;)n++;let s=(e-t[n-1][0])/(t[n][0]-t[n-1][0]);return t[n-1][1]+(t[n][1]-t[n-1][1])*s}var EM=[null,{l:.007,d:1,n:8,tonsure:1},{l:.012,haut:.02,n:14,peigne:[0,-.35]},{l:.034,n:20,boucle:1},{l:.011,haut:.007,n:12,peigne:[0,1.5],long:1}];function RM(i,e){let t=EM[i.ch];if(!t)return null;let n=i.cv,s=56,r=26,a=[],o=[],c=[],l=[],u=[],d=(v,y)=>{let M=(v/s*2-1)*ui,T=AM(M)-(t.long&&Math.abs(M)>1.9?.05:0)+(t.tonsure,0),S=y/r,x=Qe.z+Qe.rz-4e-4,w=T+(x-T)*Math.sin(S*ui/2);return{az:M,z:w,z0:T,t:S,p:nc(M,w,.001)}};for(let v=0;v<t.n;v++){let y=(v+1)/t.n,M=a.length/3;for(let T=0;T<=r;T++)for(let S=0;S<=s;S++){let x=d(S,T),[w,I,R]=x.p,F=w/Qe.rx**2,B=(I-Qe.y)/Qe.ry**2,U=Math.max(-.2,R-Qe.z)/Qe.rz**2,V=Math.hypot(F,B,U);F/=V,B/=V,U/=V;let $=tc(.915,.965,R),O=tc(.03,-.07,I),P=t.l+(t.haut||0)*$*(i.ch===2?.55+.45*O:1);P*=tc(-.02,.22,x.t),t.boucle&&(P*=.55+.45*tc(.82,.93,R)),n>1&&(P*=tc(.918,.898,R)*.8);let W=t.peigne||[0,0],K=y*y;a.push(w+F*P*y,I+B*P*y+W[1]*P*K*($*.8+.2),R+U*P*y-(t.boucle?0:P*K*.55*(1-U))),o.push(F,B,U),c.push(x.az*Qe.ry,(1-Math.sin(x.t*ui/2))*.17+(R<Qe.z,0)),l.push(y,P<.0012?1:0)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let x=M+T*(s+1)+S;a[x*3+2]>9||u.push(x,x+1,x+s+1,x+1,x+s+2,x+s+1)}}let h=new yt;h.setAttribute("position",new et(a,3)),h.setAttribute("normal",new et(o,3)),h.setAttribute("uv",new et(c,2)),h.setAttribute("meche",new et(l,2)),h.setIndex(u);let f=new Pe(ag[i.po]),p=e({color:f,roughness:.85,envMapIntensity:.55,side:Wt}),b=p.onBeforeCompile;p.onBeforeCompile=(v,y)=>{b&&b(v,y),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 meche;varying vec2 vM;varying vec2 vR;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=meche;vR=uv;vO=position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vM;varying vec2 vR;varying vec3 vO;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
{float h=vM.x;if(vM.y>.5)discard;
${t.boucle?"vec3 q=vO*150.;float b=.5+.5*sin(q.x+3.*n1(q.yz*.5))*sin(q.y+3.*n1(q.zx*.5))*sin(q.z+3.*n1(q.xy*.5));float r=b*.75+.45*n1(vR*520.);if(r<h*.95)discard;diffuseColor.rgb*=mix(.30,1.0,h)*(.70+.5*b);":`vec2 c=vR*vec2(620.,${t.long?"46.":"95."});c.x+=1.6*n1(vR*70.);float touffe=n1(vR*vec2(105.,22.)),r=n1(c)*.62+touffe*.52+.10;if(h>.13&&r<h*.92)discard;diffuseColor.rgb*=mix(.34,.98,h)*(.66+.42*n1(c*1.7+3.)+.18*touffe);`}
${t.tonsure?"float chauve=length(vec2(vO.x*1.05,(vO.y-.010)))-.066;if(vO.z>.915&&chauve+.014*n1(vR*160.)<.012+h*.012)discard;if(vO.y<-.055)discard;":""}}`)};let m=p.customProgramCacheKey;p.customProgramCacheKey=()=>"poil"+i.ch+(m?m.call(p):"");let g=new Xe(h,p);return g.castShadow=!0,g}function sg(i,e,t={}){let r=[],a=[],o=[];for(let u=0;u<=14;u++)for(let d=0;d<=48;d++){let h=(d/48*2-1)*ui,f=i(h),p=Qe.z+Qe.rz+e,b=Math.sin(u/14*ui/2),m=f+(p-2e-4-f)*b,g=nc(h,m,e+(t.gonfle?t.gonfle(h,b):0));r.push(...g),a.push(d/48,b)}for(let u=0;u<14;u++)for(let d=0;d<48;d++){let h=u*49+d;o.push(h,h+1,h+48+1,h+1,h+48+2,h+48+1)}let c=new yt;c.setAttribute("position",new et(r,3)),c.setAttribute("uv",new et(a,2)),c.setIndex(o),c.computeVertexNormals();let l=c.attributes.normal;for(let u=0;u<=14;u++){let d=u*49,h=d+48,f=l.getX(d)+l.getX(h),p=l.getY(d)+l.getY(h),b=l.getZ(d)+l.getZ(h),m=Math.hypot(f,p,b)||1;for(let g of[d,h])l.setXYZ(g,f/m,p/m,b/m)}return c}function rg(i,e,t,n,s){let o=[],c=[],l=[];for(let f of[0,1])for(let p=0;p<=6;p++)for(let b=0;b<=24;b++){let m=b/24*2-1,g=m*s,v=nc(g,i(g),e),y=p/6,M=t*Math.sqrt(Math.max(0,1-m*m))*y;o.push(v[0]*(1+.1*y*(1-Math.abs(m))),v[1]-M,v[2]-n*y*y-.01*m*m*y*4*0-.018*m*m*Math.min(1,M/.02)-f*.0028),l.push(b/24,y)}let u=25,d=u*7;for(let f=0;f<2;f++)for(let p=0;p<6;p++)for(let b=0;b<24;b++){let m=f*d+p*u+b;f?c.push(m,m+u,m+1,m+1,m+u,m+u+1):c.push(m,m+1,m+u,m+1,m+u+1,m+u)}for(let f=0;f<24;f++){let p=6*u+f;c.push(p,p+1,p+d,p+1,p+d+1,p+d)}let h=new yt;return h.setAttribute("position",new et(o,3)),h.setAttribute("uv",new et(l,2)),h.setIndex(c),h.computeVertexNormals(),h}var sf=(i,e,t)=>{let n=fi(i,e);t(n.getContext("2d"),i,e);let s=new Vs(n);return s.colorSpace=jt,s.anisotropy=8,s.wrapS=qn,s},rf=(i,e,t,n=.07)=>{let s=yM(7);for(let r=0;r<e*t/7;r++)i.fillStyle=s()<.5?`rgba(0,0,0,${n})`:`rgba(255,255,255,${n})`,i.fillRect(s()*e,s()*t,1.6,1.6)};function CM(i,e){let t=new ot,n=cg[i.cc],s=(r,a)=>{let o=new Xe(r,e({roughness:.85,side:Wt,...a}));return o.castShadow=!0,t.add(o),o};if(i.cv===3){let r=c=>.918-.012*(1-Math.cos(c))/2*1.6;s(sg(r,.011,{gonfle:(c,l)=>.004*Math.sin(l*ui)}),{map:sf(1024,256,(c,l,u)=>{c.fillStyle=n,c.fillRect(0,0,l,u),rf(c,l,u);for(let d=0;d<6;d++){let h=(d+.5)/6*l;c.fillStyle="rgba(0,0,0,.38)",c.fillRect(h-1.5,0,3,u),c.strokeStyle="rgba(255,255,255,.28)",c.setLineDash([5,4]),c.lineWidth=1.6;for(let f of[-7,7])c.beginPath(),c.moveTo(h+f,0),c.lineTo(h+f,u),c.stroke()}c.fillStyle="rgba(0,0,0,.22)",c.fillRect(0,u-22,l,3),c.setLineDash([]),c.strokeStyle="#fff3dc",c.lineWidth=7,c.lineCap="round",c.save(),c.translate(l/2,u*.62),c.scale(.62,1),c.beginPath(),c.arc(0,-44,9,0,7),c.moveTo(0,-34),c.lineTo(0,34),c.moveTo(-18,-20),c.lineTo(18,-20),c.moveTo(-32,8),c.quadraticCurveTo(-22,34,0,34),c.quadraticCurveTo(22,34,32,8),c.stroke(),c.restore()})}),s(rg(r,.011-.001,.072,.012,1.02),{color:new Pe(n).multiplyScalar(.86)});let o=s(new Oi(.007,12,8),{color:n});o.position.set(0,Qe.y,Qe.z+Qe.rz+.011+.001),o.scale.z=.6}else if(i.cv===2){let r=g=>.922-.01*(1-Math.cos(g))/2,c=[],l=[],u=[],d=[[0,0],[6e-4,.034],[.02,.046],[.026,.055],[.02,.063],[-.02,.066],[-.1,.067]];d.forEach(([g,v],y)=>{for(let M=0;M<=48;M++){let T=(M/48*2-1)*ui,S=nc(T,r(T),.011),x=Math.hypot(S[0],S[1]-Qe.y),w=Math.max(0,(x+g)/x);c.push(S[0]*w,Qe.y+(S[1]-Qe.y)*w,r(T)+v+(y>1?.01*(1+Math.cos(T))/2:0)),l.push(M/48,y/(d.length-1))}});for(let g=0;g<d.length-1;g++)for(let v=0;v<48;v++){let y=g*49+v;u.push(y,y+1,y+48+1,y+1,y+48+2,y+48+1)}let h=new yt;h.setAttribute("position",new et(c,3)),h.setAttribute("uv",new et(l,2)),h.setIndex(u),h.computeVertexNormals(),s(h,{map:sf(1024,192,(g,v,y)=>{g.fillStyle=n,g.fillRect(0,0,v,y),rf(g,v,y),g.fillStyle="#182238",g.fillRect(0,y*5/6,v,y/6),g.fillStyle="#d9a93e",g.fillRect(0,y*5/6-3,v,5),g.fillRect(0,y-6,v,6)})}),s(rg(r,.011-.001,.05,.016,.98),{color:"#15161a",roughness:.22});let f={color:"#d9a441",roughness:.32,metalness:.8},p=s(new li(.0125,.0125,.004,20),f);p.position.set(0,-(Qe.ry+.011)-.006+Qe.y+.003,.947);let b=s(new gr(.0055,.0013,6,16,ui),{color:"#182238"});b.position.set(0,p.position.y-.0026,.947),b.rotation.set(ui/2,0,0),b.rotation.x=-ui/2,s(new kn(.0018,.002,.014),{color:"#182238"}).position.set(0,p.position.y-.0026,.947)}else if(i.cv===4){let r=h=>.925-.04*(1-Math.cos(h))/2,o=h=>sf(1024,256,(f,p,b)=>{f.fillStyle=n,f.fillRect(0,0,p,b),rf(f,p,b,.05),f.fillStyle="#fff4e2";for(let m=0;m<7;m++)for(let g=0;g<22;g++)f.beginPath(),f.ellipse((g+m%2/2)*p/22,(m+.5)*b/7,6.5,7.15,0,0,7),f.fill();f.fillStyle="rgba(0,0,0,.18)",f.fillRect(0,b-14,p,3)}),c=o();s(sg(r,.0125,{gonfle:(h,f)=>.0018*Math.sin(h*7+f*5)*(1-f)}),{map:c});let l=s(new Oi(.012,14,10),{map:c}),u=Qe.y+Qe.ry+.0125+.004,d=r(ui)+.01;l.position.set(0,u,d),l.scale.set(1.3,.9,.9);for(let h of[-1,1]){let f=new zn(.026,.085,4,8),p=f.attributes.position;for(let b=0;b<p.count;b++){let m=.5-p.getY(b)/.085,g=p.getX(b)*(.35+.9*m);p.setXYZ(b,g*.8+h*(.004+.028*m)+0,u+.006+.02*Math.sin(m*2.4)+.003*Math.sin(m*9+g*80),d-.08*m)}f.computeVertexNormals(),s(f,{map:c})}}return t.children.length?t:null}function PM(i){let e=new ot,t=(r,a)=>{let o=new Xe(r,i(a));return o.castShadow=!0,e.add(o),o},n=new Hs([[.014,-.128,.779],[.022,-.15,.777],[.029,-.17,.768],[.032,-.182,.762]].map(r=>new L(...r)));t(new Lo(n,12,.0032,8),{color:"#1b1310",roughness:.3});let s=t(new Io([[0,-.012],[.008,-.011],[.0115,-.004],[.0118,.008],[.0108,.018],[.0082,.018],[.0078,.004],[0,.002]].map(r=>new Me(...r)),20),{color:"#5a2f1a",roughness:.35,side:Wt});return s.rotation.x=ui/2,s.position.set(.033,-.188,.77),e}var IM=i=>["h_corps","h_ombre","h_carreaux","m_haut","m_bas","m_bottes","m_mains","h_tete","h_barbe","h_sourcils","h_bonnet",...i?["h_gilet"]:[]],ug=(i,e)=>e?{...i,t:e,...e.cv===void 0?{}:{cv:e.cv},...e.cc===void 0?{}:{cc:e.cc}}:i;async function hg(i,e,{gilet:t=null,url:n=r=>r,mat:s=r=>new Nt(r)}={}){let r={};await Promise.all(IM(t).map(d=>new Promise((h,f)=>{let p=new Image;p.onload=()=>{r[d]=p,h()},p.onerror=()=>f(new Error("calque "+d)),p.src=n("perso/"+d+".webp")})));let a=d=>{let h=new Vs(d);return h.flipY=!0,h.colorSpace=jt,h.anisotropy=8,h.wrapS=h.wrapT=qn,h.onUpdate=()=>{h.onUpdate=null,setTimeout(()=>{d.width=d.height=1},0)},h},o=null,c=null,l=null;i.corps.traverse(d=>{if(!d.isSkinnedMesh)return;let h=d.skeleton.bones.findIndex(f=>/Head$/.test(f.name));/head/i.test(d.userData.zone||"")&&(o=d),h>=0&&!c&&(c=d.skeleton.bones[h],l=d.skeleton.boneInverses[h])}),i.mats.body.map=a(ig(e,r,t)),i.mats.head.map=a(wM(e,r)),i.mats.body.needsUpdate=i.mats.head.needsUpdate=!0,e.cv!==1&&o&&(o.geometry=TM(o.geometry,r.h_bonnet));let u=new ot;u.matrixAutoUpdate=!1,u.matrix.copy(l),c&&c.add(u);for(let d of[e.cv===1&&e.ch!==4?null:RM(e,s),CM(e,s),e.pi?PM(s):null])d&&(u.add(d),d.traverse(h=>{h.isMesh&&(h.frustumCulled=!1,h.receiveShadow=!0)}));return{otes:()=>{u.removeFromParent(),u.traverse(d=>{d.isMesh&&d.geometry.dispose()});for(let d of[i.mats.body,i.mats.head])d.map&&d.map.dispose()},gilet:d=>{let h=i.mats.body.map;i.mats.body.map=a(ig(e,r,d)),h.dispose()}}}var LM=[{id:"gants",nom:"Gants",ou:"Twistlocks",niv:[["Gants de manutention","Zone verte plus large de 12 %",250,.12],["Gants cousus main","Zone verte plus large de 24 %",1400,.24]]},{id:"chaussures",nom:"Chaussures",ou:"Twistlocks",niv:[["Chaussures de s\xE9curit\xE9","Tu cours 15 % plus vite",300,.15],["Semelles de docker","Tu cours 30 % plus vite",1600,.3]]},{id:"cle",nom:"Cl\xE9 \xE0 ridoir",ou:"Saisissage",niv:[["Cl\xE9 graiss\xE9e","Zone verte plus large de 15 %",350,.15],["Cl\xE9 du chef","Zone verte plus large de 30 %",1800,.3]]},{id:"retros",nom:"R\xE9troviseurs",ou:"Ro-ro",niv:[["R\xE9tros grand angle","La premi\xE8re rayure ne compte pas",600,1],["Pare-chocs mousse","Les deux premi\xE8res rayures ne comptent pas",2200,2]]},{id:"manette",nom:"Manettes",ou:"Portique",niv:[["Manettes huil\xE9es","La charge se calme 25 % plus vite",700,.25],["Cabine sur mesure","La charge se calme 50 % plus vite",2600,.5]]}],nn=(i,e,t,n,s,r)=>i.fillRect(t*e,n*e,s*e,r*e),ic=(i,e,t,n=.5,s=.46,r=.78,a=.075,o=.0045)=>{i.fillStyle=t;for(let c=s;c<r;c+=a)i.beginPath(),i.arc(n*e,c*e,o*e,0,7),i.fill()},dg=(i,e,t,n)=>{let s=(r,a)=>{i.fillStyle=a,i.beginPath(),r.forEach(([o,c],l)=>l?i.lineTo(o*e,c*e):i.moveTo(o*e,c*e)),i.closePath(),i.fill()};s([[.462,.412],[.538,.412],[.502,.6],[.498,.6]],n),s([[.44,.412],[.466,.412],[.499,.6],[.47,.52]],t),s([[.56,.412],[.534,.412],[.501,.6],[.53,.52]],t)},DM=[{id:"chauffe",nom:"Bleu de chauffe",txt:"Le vrai, celui qui se lave tout seul au bout de dix ans.",prix:300,pa:"#2f5b9a",bt:"#2a3038",fond:"#2f5b9a",f(i,e){i.fillStyle="rgba(12,26,54,.55)",nn(i,e,.497,.4,.004,.4),nn(i,e,.41,.5,.055,.004),nn(i,e,.535,.5,.055,.004),nn(i,e,.41,.5,.004,.07),nn(i,e,.586,.5,.004,.07),ic(i,e,"#e8dfc8")}},{id:"virage",nom:"Virage nord",txt:"Pour les soirs de match, et les lendemains.",prix:450,pa:"#e9e9ea",bt:"#f0f0f0",fond:"#f3f5f7",f(i,e){i.fillStyle="#5fb7e6";for(let t=0;t<30;t+=2)nn(i,e,t/30,0,1/30,1);i.fillStyle="#d9b25a",nn(i,e,0,.795,1,.006)}},{id:"boule",nom:"Dimanche au boulodrome",txt:"Polo saumon, pantalon cr\xE8me, mauvaise foi incluse.",prix:600,pa:"#dccfae",bt:"#8a5a38",fond:"#e5907c",cv:0,f(i,e){i.fillStyle="#fff3e2",nn(i,e,0,.375,1,.012),nn(i,e,0,.8,1,.012),ic(i,e,"#fff3e2",.5,.42,.53,.045,.004)}},{id:"mistral",nom:"Coupe-vent Mistral",txt:"Il claque au vent, mais il ne l\xE2che rien.",prix:900,pa:"#26303c",bt:"#e8622a",fond:"#1f9d8a",f(i,e){i.fillStyle="#ffd23c",nn(i,e,0,.36,1,.1),i.fillStyle="#143a44",nn(i,e,0,.455,1,.012),nn(i,e,.497,.36,.006,.45),i.fillStyle="rgba(240,244,240,.95)",nn(i,e,0,.62,1,.016)}},{id:"cuir",nom:"Blouson de Karim",txt:"Il jure que c\u2019est du cuir. On ne lui dit rien.",prix:1500,etoiles:20,pa:"#23262c",bt:"#1b1b1e",fond:"#4a2c1e",f(i,e){i.fillStyle="#2b170e",nn(i,e,.494,.38,.012,.44),nn(i,e,0,.78,1,.05),i.fillStyle="#d8dde0",nn(i,e,.498,.4,.004,.4),i.fillStyle="#e9e2d2",i.beginPath(),i.moveTo(.468*e,.412*e),i.lineTo(.532*e,.412*e),i.lineTo(.5*e,.47*e),i.fill()}},{id:"capitaine",nom:"Capitaine au long cours",txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non.",prix:2800,etoiles:34,pa:"#eeece4",bt:"#17181c",fond:"#1c2a4a",cv:2,cc:1,f(i,e){dg(i,e,"#121c34","#f4f1e8"),ic(i,e,"#e0b04a",.465,.6,.79,.06,.0055),ic(i,e,"#e0b04a",.535,.6,.79,.06,.0055),i.fillStyle="#e0b04a";for(let t of[.775,.79,.805])nn(i,e,0,t,.31,.006),nn(i,e,.69,t,.31,.006)}},{id:"costume",nom:"Costume de l\u2019Estaque",txt:"Pour signer des papiers sans les lire.",prix:5e3,etoiles:52,pa:"#cbb892",bt:"#5a3320",fond:"#cbb892",cv:0,f(i,e){dg(i,e,"#b09c74","#1d1a1c"),i.fillStyle="#b5452f",i.beginPath(),i.moveTo(.418*e,.5*e),i.lineTo(.445*e,.5*e),i.lineTo(.432*e,.478*e),i.fill(),ic(i,e,"#6e5a3c",.5,.62,.74,.06,.005)}},{id:"legende",nom:"La L\xE9gende",txt:"Noir et or. On t\u2019entend arriver sans que tu parles.",prix:15e3,etoiles:108,pa:"#1b1b20",bt:"#d2a03c",fond:"#1b1b20",cv:3,cc:2,f(i,e){i.fillStyle="#e0b04a",nn(i,e,0,.55,1,.01),nn(i,e,0,.575,1,.004),nn(i,e,.497,.38,.006,.44),nn(i,e,0,.375,1,.012);for(let t of[.06,.25,.75,.94])nn(i,e,t-.004,.4,.008,.42)}}],NM=[{id:"scooter",nom:"Le scooter de Tonton",txt:"Il d\xE9marre une fois sur une. C\u2019est d\xE9j\xE0 \xE7a.",prix:1200,v:8.5},{id:"citadine",nom:"Citadine d\u2019occasion",txt:"Trois propri\xE9taires, deux avec le permis.",prix:4500,v:9.5,t:0,col:"#c9862e"},{id:"fourgon",nom:"Fourgon blanc",txt:"Tout le monde va te demander un d\xE9m\xE9nagement.",prix:7500,v:9,t:4,col:"#f1f0ea"},{id:"suv",nom:"SUV",txt:"Pour monter les trottoirs du Prado.",prix:14e3,v:10.5,t:1,col:"#2d5f86",etoiles:34},{id:"sportive",nom:"La sportive",txt:"Pay\xE9e en billets de dix.",prix:35e3,v:14,t:3,col:"#8c1f22",etoiles:76}],La=(i,e)=>{let t=(i.outils||{})[e]||0,n=LM.find(s=>s.id===e);return t?n.niv[t-1][3]:0},fg=i=>{let e=i&&i.tenue;return e&&DM.find(t=>t.id===e)||null},pg=i=>NM.find(e=>e.id===(i||{}).vehicule)||null;var Na=Math.PI/180,mg=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),gg=(i=new Date)=>{let e={};for(let t of new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(i))e[t.type]=+t.value;return e};function FM(i){let e=(Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())-Date.UTC(i.getUTCFullYear(),0,0))/864e5,t=(e-81)*360/365*Na,n=(9.87*Math.sin(2*t)-7.53*Math.cos(t)-1.5*Math.sin(t))/60,s=23.45*Math.sin(t)*Na,r=(i.getUTCHours()+i.getUTCMinutes()/60+5.37/15+n-12)*15*Na,a=43.3*Na;return{alt:Math.asin(Math.sin(a)*Math.sin(s)+Math.cos(a)*Math.cos(s)*Math.cos(r))/Na,h:r}}var UM=i=>{let e=(i.year*372+i.month*31+i.day)*7919%2147483647,t=()=>(e=e*16807%2147483647)/2147483647;t(),t();let n=t()<.27;return{vent:n?38+t()*40:6+t()*18,dir:n?330:t()*360,nuages:n?10:t()*70,reel:!1}};function OM(i){try{let e=JSON.parse(localStorage.getItem("bd_meteo"));if(e&&Date.now()-e.t<3*36e5&&isFinite(e.vent))return{vent:e.vent,dir:e.dir,nuages:e.nuages,reel:!0}}catch{}return UM(i)}var Da=[{a:-13,z:[.006,.015,.05],m:[.016,.034,.092],b:[.06,.082,.155],mie:[.1,.13,.22],km:.5,lum:[.2,.27,.46],kl:.35,n1:[.04,.05,.085],n2:[.1,.13,.2],b1:[.03,.036,.06],b2:[.07,.09,.14],br:[.036,.052,.098],s:[.56,.68,1],si:1.15,env:1.55,exp:2.3,eau:.16,et:1,nuit:1},{a:-5,z:[.02,.045,.165],m:[.095,.125,.32],b:[.5,.3,.34],mie:[.55,.24,.22],km:.45,lum:[.4,.25,.35],kl:.3,n1:[.24,.19,.32],n2:[.62,.33,.34],b1:[.16,.12,.22],b2:[.55,.28,.28],br:[.23,.19,.28],s:[.58,.6,.95],si:1.1,env:1.2,exp:2.25,eau:.36,et:.35,nuit:.85},{a:1,z:[.06,.125,.35],m:[.34,.31,.53],b:[1.28,.54,.29],mie:[1.55,.55,.24],km:.52,lum:[1.6,.7,.3],kl:.7,n1:[.92,.54,.5],n2:[1.9,.76,.36],b1:[.52,.32,.36],b2:[1.6,.66,.34],br:[.74,.46,.38],s:[1,.55,.29],si:3.9,env:.95,exp:2.1,eau:.72,et:0,nuit:.35},{a:11,z:[.07,.21,.52],m:[.3,.47,.72],b:[1.12,.74,.46],mie:[1.35,.72,.36],km:.55,lum:[1.5,.85,.42],kl:.55,n1:[1.25,.92,.78],n2:[1.7,1.02,.56],b1:[.62,.44,.44],b2:[1.5,.84,.46],br:[.86,.67,.52],s:[1,.74,.47],si:5.2,env:.95,exp:1.95,eau:1,et:0,nuit:0},{a:24,z:[.045,.185,.56],m:[.235,.47,.83],b:[.74,.86,.98],mie:[1.05,.94,.76],km:.32,lum:[1.3,1.15,.92],kl:.42,n1:[1.28,1.26,1.24],n2:[1.55,1.46,1.32],b1:[.86,.9,.97],b2:[1.25,1.2,1.1],br:[.7,.79,.89],s:[1,.9,.76],si:5.7,env:1.02,exp:1.72,eau:1.12,et:0,nuit:0}],BM=(i,e,t)=>{let n={};for(let s in i)n[s]=Array.isArray(i[s])?i[s].map((r,a)=>r+(e[s][a]-r)*t):i[s]+(e[s]-i[s])*t;return n};function bg(i,e,t){let n=new Date,s=e.get("h");if(s!==null&&s!==""){let[p,b]=s.split(".").map(Number),m=gg(n);n=new Date(n.getTime()+((p-m.hour)*60+((b||0)-m.minute))*6e4)}let r=gg(n),a=FM(n),o=OM(r);e.get("v")&&(o.vent=+e.get("v"),o.dir=330),e.get("n")&&(o.nuages=+e.get("n"));let c=0;for(;c<Da.length-2&&a.alt>Da[c+1].a;)c++;let l=BM(Da[c],Da[c+1],mg(Da[c].a,Da[c+1].a,a.alt)),u=a.alt<-4,d=Math.atan2(i.x,i.z)+Math.max(-.6,Math.min(.6,a.h*.35))*(u?0:1),h=(u?34:Math.max(13,Math.min(60,a.alt*1.12+6)))*Na;l.sol=new L(Math.sin(d)*Math.cos(h),Math.sin(h),Math.cos(d)*Math.cos(h)),l.lune=u?1:0;let f=o.dir>=280||o.dir<=25;if(l.vent=o.vent,l.mistral=f&&o.vent>=33,l.force=mg(12,70,o.vent),l.nuages=o.nuages/100*.8,l.reel=o.reel,l.si*=1-.42*l.nuages**2,l.heure=r.hour,l.min=r.minute,l.deNuit=r.hour>=21||r.hour<6,l.nom=r.hour+" h "+String(r.minute).padStart(2,"0")+(l.mistral?" \xB7 mistral "+Math.round(o.vent)+" km/h":""),t&&l.nuit>.5){let p=(l.nuit-.5)*2;l.s=l.s.map((b,m)=>b+([1,.84,.62][m]-b)*p),l.si+=(2.3-l.si)*p,l.env+=(1.45-l.env)*p,l.exp-=.2*p}return l}var Es=i=>"vec3("+i.map(e=>e.toFixed(4)).join()+")",xg=(i,e)=>`uniform vec3 sol;${e}
vec3 ciel(vec3 d,float disque){
  float h=max(d.y,0.),mu=max(dot(d,sol),0.);
  vec3 z=${Es(i.z)},m=${Es(i.m)},b=${Es(i.b)};
  vec3 c=mix(mix(b,m,smoothstep(0.,.20,h)),z,smoothstep(.12,.85,h));
  c=mix(c,${Es(i.mie)},pow(mu,6.)*${i.km.toFixed(3)}*(1.-smoothstep(.0,.7,h)));
  c+=${Es(i.lum)}*pow(mu,48.)*${i.kl.toFixed(3)}+${i.lune?"vec3(.5,.6,.8)*pow(mu,900.)*.5":"vec3(2.,1.35,.8)*pow(mu,600.)*1.2"};
  ${i.et>.02?`{vec3 q=d*170.;vec3 i=floor(q);vec3 r=fract(sin(vec3(dot(i,vec3(12.98,78.23,37.7)),dot(i,vec3(39.3,11.1,83.1)),dot(i,vec3(73.1,52.2,9.1))))*43758.5);float e=step(.982,r.x)*smoothstep(.34,.0,length(fract(q)-.5-(r-.5)*.3));c+=mix(vec3(.75,.85,1.2),vec3(1.2,1.,.75),r.y)*e*(.35+1.6*r.z*r.z)*smoothstep(.03,.25,h)*${i.et.toFixed(2)};}`:""}
  vec2 p=d.xz/(h+.16);
  float w=fbm(p*.55+vec2(2.,7.)),q=fbm(vec2(p.x*.55+p.y*.5,p.y*1.7-p.x*1.1)*1.05+w*1.6);
  float n=smoothstep(${(.56-.3*i.nuages).toFixed(3)},${(.84-.22*i.nuages).toFixed(3)},q+.12*w)*smoothstep(.015,.16,h);
  vec3 lum=mix(${Es(i.n1)},${Es(i.n2)},pow(mu,3.))*(.72+.5*q);
  c=mix(c,lum,n*.80);
  float b2=smoothstep(.46,.70,fbm(vec2(atan(d.x,d.z)*5.,h*26.)))*smoothstep(.015,.05,h)*smoothstep(.17,.07,h);
  c=mix(c,mix(${Es(i.b1)},${Es(i.b2)},pow(mu,3.)),b2*.62);
  return c+disque*0.;}`,vg=i=>i.lune?"(vec3(2.6,2.8,3.2)*smoothstep(.99958,.99972,dot(n,sol))*(.78+.22*vn(n.xy*260.)))":"vec3(26.,17.,9.)*smoothstep(.99955,.9998,dot(n,sol))";function _g(i,e,t,n){if(e.nuit<.3)return()=>{};let s=e.nuit,r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d"),o=a.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.18,"rgba(255,255,255,.42)"),o.addColorStop(.5,"rgba(255,255,255,.10)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,128,128);let c=new Vs(r);for(let u of t){let d=new vo(new ha({map:c,color:new Pe(1,.66,.32).multiplyScalar(n?1.5:1.05),blending:ko,transparent:!0,depthWrite:!1,opacity:s*.75}));d.position.set(...u),d.scale.setScalar(n?11:2.1),i.add(d)}let l=[0,1,2].map(()=>{let u=new vr(new Pe(1,.68,.38),0,n?75:15,n?1.15:1.7);return u.position.set(0,-50,0),i.add(u),{p:u,i:-1,k:0}});return(u,d,h)=>{let f=t.map((p,b)=>[(p[0]-u)**2+(p[2]-d)**2,b]).sort((p,b)=>p[0]-b[0]).slice(0,3).map(p=>p[1]);for(let p of l){let b=f.includes(p.i);if(p.k+=((b?1:0)-p.k)*Math.min(1,h*5),!b&&p.k<.03){let m=f.find(g=>!l.some(v=>v.i===g));if(m!==void 0){p.i=m;let g=t[m];p.p.position.set(g[0],g[1]-.3,g[2])}}p.p.intensity=p.k*s*(n?210:26)}}}function yg(i,e,t){if(!e.mistral)return()=>{};let n=70,s=new Oo().copy(new zn(.09,.06)),r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=Math.random();s.instanceCount=n,s.setAttribute("q",new Ui(r,4));let a=new Xe(s,new on({side:Wt,uniforms:{t,o:{value:new L},l:{value:new Pe(...e.s).multiplyScalar(.1+.9*(1-e.nuit))}},vertexShader:"attribute vec4 q;uniform float t;uniform vec3 o;varying float c;void main(){c=q.w;float v="+(5+e.force*7).toFixed(1)+"*(.7+.6*q.x);vec3 b=vec3((q.x-.5)*30.,q.y*q.y*5.5+.12,(q.z-.5)*30.);b.z+=t*v;b.x+=t*v*.28+sin(t*2.+q.w*20.)*.8;b.y+=sin(t*3.1+q.x*30.)*.35*q.y;b.xz=mod(b.xz-o.xz+15.,30.)-15.+o.xz;b.y+=o.y;float a=t*(6.+q.y*8.)+q.z*20.;vec3 p=position;p.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.yz;p.xz=mat2(cos(a*.7),-sin(a*.7),sin(a*.7),cos(a*.7))*p.xz;gl_Position=projectionMatrix*viewMatrix*vec4(b+p,1.);}",fragmentShader:"uniform vec3 l;varying float c;void main(){vec3 k=c<.7?mix(vec3(.42,.22,.06),vec3(.55,.42,.12),c):vec3(.8,.78,.7);gl_FragColor=vec4(k*l,1.);}"}));return a.frustumCulled=!1,i.add(a),(o,c,l)=>a.material.uniforms.o.value.set(o,c,l)}function Mg(i){if(i.force<.08)return;let e=0,t=()=>{if(!e){e=1;try{let n=new(window.AudioContext||window.webkitAudioContext),s=n.createBuffer(1,n.sampleRate*4,n.sampleRate),r=s.getChannelData(0),a=0;for(let p=0;p<r.length;p++)a=(a+.03*(Math.random()*2-1))/1.03,r[p]=a*3.2;for(let p=0;p<4e3;p++){let b=p/4e3;r[p]=r[p]*b+r[r.length-4e3+p]*(1-b)}let o=n.createBufferSource(),c=n.createBiquadFilter(),l=n.createGain(),u=n.createOscillator(),d=n.createGain(),h=n.createOscillator(),f=n.createGain();o.buffer=s,o.loop=!0,o.loopEnd=4-4e3/n.sampleRate,c.type="bandpass",c.frequency.value=330+i.force*260,c.Q.value=.8,l.gain.value=0,l.gain.linearRampToValueAtTime(.05+i.force*.2,n.currentTime+2),u.frequency.value=.13,d.gain.value=170*i.force,u.connect(d).connect(c.frequency),h.frequency.value=.07,f.gain.value=.07*i.force,h.connect(f).connect(l.gain),o.connect(c).connect(l).connect(n.destination),o.start(),u.start(),h.start(),document.addEventListener("visibilitychange",()=>document.hidden?n.suspend():n.resume())}catch{}}};addEventListener("pointerdown",t,{once:!0})}var ce=i=>document.getElementById(i),Dn=new URLSearchParams(location.search),pi=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),ss=(i,e,t)=>i+(e-i)*t,rt=2,Ga=ce("vue"),Ln=new wu({canvas:Ga,antialias:!1,powerPreference:"high-performance",stencil:!1});Ln.outputColorSpace=Rn;Ln.toneMapping=Mi;Ln.shadowMap.enabled=!0;Ln.shadowMap.type=_r;var Ve=new oa,Pt=new mn(55,1,.1,900);Pt.layers.enable(1);var It=bg(new L(-.5,.5,.46),Dn,!0),mc=It.sol,Ig=new Pe(...It.br),yf=`float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`,kM=xg(It,yf),Mf=new Xe(new zn(2,2)),zM=new ws(-1,1,1,-1,0,1),Lg=new oa;Lg.add(Mf);Mf.frustumCulled=!1;var df=(i,e)=>{Mf.material=i,Ln.setRenderTarget(e),Ln.render(Lg,zM)},Dg="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Ka=new xn(2048,1024,{type:Pn,generateMipmaps:!1,depthBuffer:!1});Ka.texture.mapping=Sr;Ka.texture.wrapS=qn;df(new on({uniforms:{sol:{value:mc}},vertexShader:Dg,fragmentShader:`varying vec2 v;${kM}void main(){float a=(v.x-.5)*6.2831853,b=(v.y-.5)*3.1415927;vec3 d=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a));vec3 c=ciel(d,0.);if(d.y<0.)c=mix(c*.55,vec3(.30,.25,.20)*${(It.eau*Math.min(1,It.eau)).toFixed(3)},smoothstep(0.,-.3,d.y));gl_FragColor=vec4(c,1.);}`}),Ka);Ln.setRenderTarget(null);var GM=new Ra(Ln);Ve.environment=GM.fromEquirectangular(Ka.texture).texture;Ve.environmentIntensity=It.env;{let i=new Oi(600,40,24),e=new on({side:Cn,depthWrite:!1,uniforms:{t:{value:Ka.texture},sol:{value:mc}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;uniform vec3 sol;varying vec3 d;"+yf+"void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(max(n.y,.002),-1.,1.))/3.1415927+.5);vec3 c=textureLod(t,u,0.).rgb+"+vg(It)+";gl_FragColor=vec4(c,1.);}"}),t=new Xe(i,e);t.renderOrder=-10,t.frustumCulled=!1,Ve.add(t),Ve.userData.ciel=t}Ve.fog=new xo(Ig,.0021);var Nn=new qs(new Pe(...It.s),It.si);Nn.castShadow=!0;Nn.shadow.mapSize.set(2048,2048);Nn.shadow.bias=-4e-4;Nn.shadow.normalBias=.035;Nn.shadow.radius=2.2;{let i=Nn.shadow.camera;i.left=i.bottom=-34,i.right=i.top=34,i.near=1,i.far=170}Ve.add(Nn,Nn.target);var Uu=new qs(new Pe(1,.95,.86),0);Uu.position.set(.15,1,.25);Ve.add(Uu);var Sf=new ga,VM=new Promise(i=>{Sf.onLoad=i}),Cs=window.__charge||{lire:i=>fetch(i),url:i=>i,etape:async()=>{},dernier:async()=>{},fini(){ce("voile").style.opacity=0},panne(){ce("panne").hidden=!1}};Sf.setURLModifier(Cs.url);vu.setURLModifier(Cs.url);var Ng=new xr(Sf),fc=(i,e=!0,t)=>{let n=Ng.load("tex/"+i);return e&&(n.wrapS=n.wrapT=qn),n.colorSpace=t?jt:wi,n.anisotropy=8,n},zi={value:0};function ff(i,e={}){return i.onBeforeCompile=t=>{t.uniforms.temps=zi,e.vent&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float temps;`).replace("#include <begin_vertex>","vec3 transformed=position;{vec4 wp=modelMatrix*vec4(position,1.);float k="+e.vent+"*"+(.7+It.force*3.2).toFixed(2)+";transformed.x+=k*(sin(temps*1.3+wp.x*.7+wp.z*.4)+.5*sin(temps*3.1+wp.z*1.9+wp.y*2.));transformed.y+=k*.5*sin(temps*1.9+wp.x*1.3);}")),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb*=pow(clamp(vColor.rgb,0.,1.),vec3(2.2));"+(e.feuille,"")).replace("#include <aomap_fragment>","{float ao=.20+.80*clamp(vColor.a,0.,1.);"+(e.vitre?"ao=max(ao,.75);totalEmissiveRadiance+=vec3(1.5,.78,.28)*smoothstep(.25,.6,vColor.r-vColor.b)*"+It.nuit.toFixed(2)+";":"")+"vec3 tao=mix(vec3(.09,.045,.03),vec3(1.),ao);reflectedLight.indirectDiffuse*=tao;reflectedLight.indirectSpecular*=ao;"+(e.feuille?"vec3 L=directionalLights[0].direction;float tr=pow(max(dot(-geometryViewDir,L),0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*("+e.feuille+");":"")+"}")},i.customProgramCacheKey=()=>JSON.stringify(e),i}var In=(i,e,t)=>{let n={vertexColors:!0,envMapIntensity:1,...e};return i&&(n.map=fc(i+".jpg",!0,!0),n.normalMap=fc(i+"_n.jpg")),ff(new Nt(n),t)},Ys=i=>new Me(i,i),ni={bitume:In("bitume",{roughness:.86,normalScale:Ys(.8)}),tole:In("tole",{roughness:.52,metalness:.12,normalScale:Ys(1)}),feu:In(null,{roughness:.4,emissive:new Pe(1,.05,.03),emissiveIntensity:.05}),phare:In(null,{roughness:.1,envMapIntensity:1.6,emissive:new Pe(1,.93,.78),emissiveIntensity:.5}),laque:In(null,{roughness:.2,metalness:.1,envMapIntensity:1.5}),dore:In(null,{roughness:.3,metalness:.9}),peint:In(null,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),marques:ff(new Nt({vertexColors:!0,map:fc("marques.webp",!1,!0),transparent:!0,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{m:1}),enduit:In("enduit",{roughness:.93,normalScale:Ys(.8)}),pave:In("pave",{roughness:.72,normalScale:Ys(1)}),mur:In("mur",{roughness:.9,normalScale:Ys(1.1)}),tuiles:In("tuiles",{roughness:.85,normalScale:Ys(1.2)}),roche:In("roche",{roughness:.95,normalScale:Ys(1.3)}),bois:In("bois",{roughness:.62,normalScale:Ys(.7)}),filet:In("filet",{roughness:.95}),lisse:In(null,{roughness:.55,metalness:.05}),toile:In(null,{roughness:.9,side:Wt},{vent:".012",feuille:".02+.05*tr"}),verre:In(null,{roughness:.08,metalness:0,envMapIntensity:1.8},{vitre:1}),lampe:new ci({color:new Pe(4.2,2.5,1.1).multiplyScalar(.28+.72*Math.max(It.nuit*1.25,It.a<14?.75:0))}),feuilles:ff(new Nt({vertexColors:!0,map:fc("feuilles.webp",!1,!0),alphaTest:.42,side:Wt,roughness:.8,envMapIntensity:.8}),{vent:".03",feuille:".10+.32*tr"})};ni.feuilles.shadowSide=Wt;ni.toile.shadowSide=Wt;var HM=async()=>{let[i,e]=await Promise.all([Cs.lire("joliette.json?v=7").then(n=>n.json()),Cs.lire("joliette.bin.gz?v=7").then(async n=>{let s=await n.arrayBuffer(),r=new Uint8Array(s);return r[0]!==31||r[1]!==139?s:new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})]),t={};for(let n of i.tete){let s=new yt,r=new Uint16Array(e,n.p,n.n*4),a=new Float32Array(n.n*3);for(let u=0;u<n.n;u++)for(let d=0;d<3;d++)a[u*3+d]=n.mn[d]+r[u*4+d]/65535*n.et[d];s.setAttribute("position",new Rt(a,3));let o=new xs(new Int8Array(e,n.no,n.n*4),4);s.setAttribute("normal",new ji(o,3,0,!0));let c=new Int16Array(e,n.u,n.n*2),l=new Float32Array(n.n*2);for(let u=0;u<l.length;u++)l[u]=c[u]/2048;s.setAttribute("uv",new Rt(l,2)),s.setAttribute("color",new Rt(new Uint8Array(e,n.c,n.n*4),4,!0)),s.setIndex(new Rt(new Uint32Array(e,n.i,n.ni),1)),t[n.nom]=s}return[i,t]};function WM(i,e,t=26){let n=i.index.array,s=i.attributes.position.array,r=new Map;for(let o=0;o<n.length;o+=3){let c=n[o]*3,l=Math.floor((s[c]+200)/t)*1e3+Math.floor((s[c+2]+200)/t),u=r.get(l);u||r.set(l,u=[]),u.push(n[o],n[o+1],n[o+2])}let a=new ot;for(let o of r.values()){let c=new yt,l=new Map,u=new Uint32Array(o.length),d=[];o.forEach((f,p)=>{let b=l.get(f);b===void 0&&(b=d.length,l.set(f,b),d.push(f)),u[p]=b});for(let f of["position","normal","uv","color"]){let p=i.attributes[f],b=p.itemSize,m=f==="position"||f==="uv"?Float32Array:f==="color"?Uint8Array:Int8Array,g=new m(d.length*b),v=p.isInterleavedBufferAttribute?p.data.array:p.array,y=p.isInterleavedBufferAttribute?4:b;d.forEach((M,T)=>{for(let S=0;S<b;S++)g[T*b+S]=v[M*y+S]}),c.setAttribute(f,new Rt(g,b,f!=="position"&&f!=="uv"))}c.setIndex(new Rt(u,1)),c.computeBoundingSphere();let h=new Xe(c,e);h.matrixAutoUpdate=!1,a.add(h)}return a}var Ri;function qM(i,e){let t=new zn(900,900);Ri=new ec(t,{textureWidth:i,textureHeight:e,clipBias:.002,multisample:0,shader:{name:"eau",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},n1:{value:fc("eau_n.jpg")},t:zi,sol:{value:mc},cSol:{value:Nn.color.clone().multiplyScalar(It.si)},brume:{value:Ig},cielT:{value:Ka.texture}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D tDiffuse,n1,cielT;uniform vec3 color,sol,cSol,brume;uniform float t;varying vec4 u;varying vec3 w;${yf}
  float bord(vec2 p){return min(max(p.x,0.),max(56.-p.y,0.));}
  void main(){
    vec3 V=cameraPosition-w;float D=length(V);V/=D;float large=.30+.7*smoothstep(-120.,-260.,w.z);
    vec2 p=w.xz;float am=mix(.62,1.5,large)*${(1+It.force*1.1).toFixed(2)};
    vec3 a=texture2D(n1,p*.085+vec2(t*.012,t*.018)).xzy*2.-1.,b=texture2D(n1,p*.21+vec2(-t*.022,t*.015)).xzy*2.-1.,c=texture2D(n1,p*.021+vec2(t*.004,-t*.006)).xzy*2.-1.;
    vec3 N=a*.55+b*.45+c*.8*large;float att=1./(1.+D*.012);N=normalize(vec3(N.x*am*.34*att,1.,N.z*am*.34*att));
    float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);
    vec3 r=texture2D(tDiffuse,clamp(u.xy/u.w+N.xz*vec2(.16,.30)*(.25+.75*min(1.,8./D+.2)),.002,.998)).rgb;r=min(r,vec3(1.25));
    float bo=bord(p),pr=smoothstep(-6.,7.,bo);
    vec3 fond=mix(vec3(.105,.30,.27),vec3(.012,.085,.105),pr);fond=mix(fond,vec3(.010,.060,.095),large);
    float ca=texture2D(n1,p*.16+N.xz*.4+t*.01).r*texture2D(n1,p*.13-t*.013).g;fond*=(.75+1.6*ca*(1.-pr*.6))*${It.eau.toFixed(3)};
    vec3 H=normalize(V+sol);float sp=pow(max(dot(N,H),0.),420.)*7.+pow(max(dot(N,H),0.),60.)*.05;
    vec3 col=mix(fond,r,clamp(F*1.02+.05,0.,1.));
    float vis=mix(.55,1.,large);col+=cSol*min(sp,2.)*vis*.26;
    float e=fbm(p*3.+vec2(t*.15,-t*.1));float ec=smoothstep(.30,.0,bo+ (e-.5)*.55)*step(0.,bo)*(1.-large)*.6;col=mix(col,vec3(.85,.78,.68)*${Math.min(1,It.eau).toFixed(3)},ec*.35*e);
    float f=1.-exp(-pow(D*.0021,2.));col=mix(col,brume,f*.9);gl_FragColor=vec4(col,1.);}`}}),Ri.rotation.x=-Math.PI/2,Ri.position.set(0,0,0);{let n=Ri.onBeforeRender;Ri.onBeforeRender=(...s)=>{Ri.userData.saute||n.apply(Ri,s)}}Ve.add(Ri)}var wf=new Ru;wf.setMeshoptDecoder(eg);var Ci=(i,e={})=>{let t=Ng.load("perso/"+i+".webp");return t.colorSpace=e.n?wi:jt,t.anisotropy=8,t.wrapS=t.wrapT=qn,t},XM=i=>(i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`{float fr=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);vec3 L=directionalLights[0].direction;outgoingLight+=diffuseColor.rgb*directionalLights[0].color*fr*.10*(.4+.6*max(dot(normal,L)+.4,0.));}
#include <opaque_fragment>`)},i);async function Fg(i,e){let t=await wf.loadAsync("perso/"+i+".glb"),n=t.scene;n.scale.setScalar(.01),n.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1;let c=o.material.name.replace(/^[mf]\d+_/,"");o.userData.zone=c,o.material=e[c]||e.body}});let s=new ya(n),r={};for(let o of t.animations)r[o.name]=s.clipAction(o);let a=new ot;return a.add(n),Ve.add(a),{o:a,corps:n,mx:s,act:r,mats:e}}var ki=i=>XM(new Nt(i));async function jM(i){let e=ug(lg(),fg(window.COMPTE&&window.COMPTE.jeu)),t=await Fg("docker",{body:ki({normalMap:Ci("corps_n",{n:1}),roughness:.82}),head:ki({normalMap:Ci(e.cv===1?"tete_n":"h_tete_n",{n:1}),roughness:.68})});try{t.habit=await hg(t,e,{gilet:i,url:Cs.url,mat:ki})}catch(n){console.warn("tenue",n),t.mats.body.map=Ci(i?"corps_gilet":"corps"),t.mats.head.map=Ci("tete")}return t}var cc,Cr,Ou,Oa,Ba,Tf={value:null},Af={value:new Me},Ef=(i,e)=>new on({uniforms:e,vertexShader:Dg,fragmentShader:"varying vec2 v;"+i,depthTest:!1,depthWrite:!1}),KM=Ef("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1))*2.-1.;c+=clamp(texture2D(a,v+o*px).rgb,0.,12.);}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.4,l),1.);}",{a:Tf,px:Af}),Fa=Ef("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture2D(a,v).rgb*.196;vec2 o=px*1.41;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.297;o=px*3.29;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.0945;o=px*5.2;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.0104;gl_FragColor=vec4(c,1.);}",{a:Tf,px:Af}),Du=Ef(`uniform sampler2D a,b,c;uniform float t,exp_;
vec3 agx(vec3 x){const mat3 m=mat3(.842479,.0423282,.0423756,.0784336,.878469,.0784336,.0792237,.0791661,.879142);x=m*x;x=clamp((log2(max(x,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
vec3 agxFin(vec3 x){const mat3 m=mat3(1.19688,-.0528969,-.0529716,-.0980209,1.1519,-.0980434,-.0990297,-.0989612,1.15107);return m*x;}
void main(){vec3 x=texture2D(a,v).rgb+texture2D(b,v).rgb*.55+texture2D(c,v).rgb*.75;x*=exp_;
 x=agx(x);float l=dot(x,vec3(.2126,.7152,.0722));x=pow(max(x,0.),vec3(1.33));x=mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,1.34);x=agxFin(x);
 x=mix(x,x*vec3(.95,1.0,1.07),.55*(1.-smoothstep(0.,.42,l)));x*=mix(vec3(1.),vec3(1.035,1.0,.955),smoothstep(.35,.9,l));
 vec2 q=v-.5;x*=1.-.42*dot(q,q)*1.3;float n=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);x+=(n-.5)*.018;gl_FragColor=vec4(clamp(x,0.,1.),1.);}`,{a:{value:null},b:{value:null},c:{value:null},t:zi,exp_:{value:+(Dn.get("e")||It.exp)}}),lc=Math.min(devicePixelRatio||1,+(Dn.get("dpr")||1.6));function pf(){let i=innerWidth,e=innerHeight;Ln.setPixelRatio(1);let t=Math.round(i*lc),n=Math.round(e*lc);Ln.setSize(t,n,!1),Pt.aspect=i/e,Pt.fov=i<e?60:46,Pt.updateProjectionMatrix();for(let a of[cc,Cr,Ou,Oa,Ba])a&&a.dispose();let s={type:Pn,depthBuffer:!1};cc=new xn(t,n,{type:Pn,samples:4});let r=a=>new xn(Math.max(8,t>>a),Math.max(8,n>>a),s);Cr=r(2),Ou=r(2),Oa=r(4),Ba=r(4),Ri&&Ri.getRenderTarget().setSize(t>>1,n>>1)}var Bu=0,af=0;Ln.shadowMap.autoUpdate=!1;function Rf(){af^=1,(!Bu||af)&&(Ln.shadowMap.needsUpdate=!0),Ri&&(Ri.userData.saute=Bu&&!af),Ln.setRenderTarget(cc),Ln.render(Ve,Pt),window.__tri=[Ln.info.render.triangles,Ln.info.render.calls];let i=(e,t,n,s,r)=>{Tf.value=t.texture,Af.value.set(s/t.width,r/t.height),df(e,n)};i(KM,cc,Cr,1,1),i(Fa,Cr,Ou,1,0),i(Fa,Ou,Cr,0,1),i(Fa,Cr,Oa,2,0),i(Fa,Oa,Ba,0,1),i(Fa,Ba,Oa,1.8,0),i(Fa,Oa,Ba,0,1.8),Du.uniforms.a.value=cc.texture,Du.uniforms.b.value=Cr.texture,Du.uniforms.c.value=Ba.texture,df(Du,null)}var Ug=[];function YM(){let i=(e,t)=>{let n=new yt;return n.setAttribute("position",new et(e.flat(),3)),n.computeVertexNormals(),new Xe(n,new Nt({color:t,side:Wt,roughness:.8}))};for(let e=0;e<9;e++){let t=new ot,n=new Xe(new Oi(.12,10,8).scale(.8,.75,2.3),new Nt({color:"#f3efe6",roughness:.8})),s=new Xe(new Oi(.075,8,6).translate(0,.05,.27),n.material),r=new Xe(new Ro(.022,.1,5).rotateX(1.57).translate(0,.04,.37),new Nt({color:"#e0a030"})),a=i([[-.05,0,-.2],[.05,0,-.2],[.1,0,-.44],[-.05,0,-.2],[.1,0,-.44],[-.1,0,-.44]],"#f3efe6");t.add(n,s,r,a);let o=[-1,1].map(c=>{let l=new ot,u=new ot;return l.add(i([[0,0,.13],[0,0,-.12],[c*.34,0,.15],[0,0,-.12],[c*.34,0,-.07],[c*.34,0,.15]],"#c9ced2")),u.position.x=c*.34,u.add(i([[0,0,.15],[0,0,-.07],[c*.34,0,-0],[0,0,-.07],[c*.32,0,-.06],[c*.34,0,0]],"#aeb5ba"),i([[c*.32,.001,-0],[c*.3,.001,-.07],[c*.47,.001,-.12]],"#26282b")),l.add(u),t.add(l),[l,u,c]});t.scale.setScalar(1.25),Ve.add(t),Ug.push({o:t,ailes:o,r:8+e*3.1,h:9+e*37%11,f:e*2.1,v:(.16+.03*(e%4))*(e%2?1:-1),cx:e*53%40-30,cz:20+e*29%44})}}function JM(i){for(let e of Ug){let t=e.f+i*e.v,n=Math.sign(e.v);e.o.position.set(e.cx+Math.cos(t)*e.r,e.h+Math.sin(i*.4+e.f)*1.2,e.cz+Math.sin(t)*e.r),e.o.rotation.set(0,-t+(n>0?0:Math.PI),0),e.o.rotateZ(-n*.32);let s=Math.max(0,Math.sin(i*.55+e.f*3)),r=Math.sin(i*8.5+e.f)*.42*s+.12;for(let[a,o,c]of e.ailes)a.rotation.z=c*r,o.rotation.z=c*(-.18-r*.35)}}var sn=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),ht=(i,e,t)=>Math.min(t,Math.max(e,i)),ti=(i,e)=>i+Math.random()*(e-i),Ua=i=>i[Math.floor(Math.random()*i.length)],Mt=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},qt=null,Cf=!1,Ir=()=>{try{qt=qt||new(window.AudioContext||window.webkitAudioContext),qt.state==="suspended"&&qt.resume()}catch{}},Kt=(i,e=.08,t=.12,n="triangle",s)=>{if(!qt||Cf)return;let r=qt.currentTime,a=qt.createOscillator(),o=qt.createGain();a.type=n,a.frequency.setValueAtTime(i,r),s&&a.frequency.exponentialRampToValueAtTime(s,r+e),o.gain.setValueAtTime(t,r),o.gain.exponentialRampToValueAtTime(8e-4,r+e),a.connect(o).connect(qt.destination),a.start(r),a.stop(r+e+.02)},Nu=null,Pr=(i=.1,e=.2,t=1800,n=1)=>{if(!qt||Cf)return;if(!Nu){Nu=qt.createBuffer(1,qt.sampleRate,qt.sampleRate);let c=Nu.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1}let s=qt.currentTime,r=qt.createBufferSource(),a=qt.createBiquadFilter(),o=qt.createGain();r.buffer=Nu,a.type="bandpass",a.frequency.value=t,a.Q.value=n,o.gain.setValueAtTime(e,s),o.gain.exponentialRampToValueAtTime(8e-4,s+i),r.connect(a).connect(o).connect(qt.destination),r.start(s,Math.random()*.6),r.stop(s+i+.02)},st={clac:()=>{Pr(.07,.5,2600,2),Kt(190,.12,.22,"square",90),Kt(1250,.18,.06)},parfait:()=>{st.clac(),Kt(880,.14,.1),setTimeout(()=>Kt(1320,.2,.1),70)},rate:()=>{Kt(150,.22,.2,"sawtooth",70)},cran:()=>{Pr(.03,.28,3400,4),Kt(420,.03,.05,"square")},casse:()=>{Pr(.35,.6,900,.7),Kt(300,.4,.25,"sawtooth",45)},sirene:()=>{for(let i=0;i<3;i++)setTimeout(()=>Kt(620,.24,.16,"square",930),i*250)},choc:()=>{Pr(.2,.55,500,.8),Kt(90,.2,.3,"sine",45)},ok:()=>{[523,659,784].forEach((i,e)=>setTimeout(()=>Kt(i,.18,.11),e*80))},paie:()=>{[659,784,988,1319].forEach((i,e)=>setTimeout(()=>Kt(i,.24,.1),e*95))}},is=null;function Is(i){if(!qt||Cf)return;if(i===null){if(is){is.g.gain.setTargetAtTime(0,qt.currentTime,.1);let t=is;setTimeout(()=>{try{t.o.stop(),t.o2.stop()}catch{}},500),is=null}return}if(!is){let t=qt.createOscillator(),n=qt.createOscillator(),s=qt.createGain(),r=qt.createBiquadFilter();t.type="sawtooth",n.type="square",r.type="lowpass",r.frequency.value=260,s.gain.value=0,t.connect(r),n.connect(r),r.connect(s).connect(qt.destination),t.start(),n.start(),is={o:t,o2:n,g:s,b:r}}let e=qt.currentTime;is.o.frequency.setTargetAtTime(38+i*17,e,.08),is.o2.frequency.setTargetAtTime(19+i*8.5,e,.08),is.b.frequency.setTargetAtTime(200+i*90,e,.08),is.g.gain.setTargetAtTime(.05+Math.min(.05,i*.012),e,.08)}var Vn=window.COMPTE||{jeu:{sous:0},payer(){return Promise.resolve()},pret:Promise.resolve()},as=i=>Math.round(i).toLocaleString("fr-FR")+" \u20AC",sc="#e2e828",Js="#dee2e2",Va=[[0,"Docker occasionnel",1,["#ff6216",sc,Js],"Twistlocks"],[4,"Nouveau docker",1.1,["#ff6216",sc,Js],"Saisissage"],[10,"Docker",1.2,["#ff6216",sc,Js],"Ro-ro"],[20,"Chauffeur",1.3,["#e6e21e","#ff6216",Js],"Portique"],[34,"Pointeur",1.4,["#3f9a4e",sc,Js]],[52,"Docker mensuel",1.55,["#2f6fc0",sc,Js]],[76,"Contrema\xEEtre",1.7,["#eceae2","#2f6fc0","#aeb6ba"]],[108,"Chef de service",1.9,["#c22a2a","#f4f0e6",Js]],[150,"Directeur du port",2.2,["#1c2c52","#d9a93e",Js]],[210,"L\xE9gende du port",2.6,["#17171b","#d9a93e","#f0c860"]]],Og=["orange","orange","orange","jaune","vert","bleu","blanc","rouge","bleu nuit et or","noir et or"],Ps=()=>{let i=Vn.jeu.docker||{};return{etoiles:i.etoiles||0,shifts:i.shifts||0,records:i.records||{},niveaux:i.niveaux||{}}},Fu=(i,e)=>i.records[e.id]||i.etoiles>=e.des,os=i=>Va.filter(e=>i>=e[0]).pop(),Bg=i=>Va.find(e=>e[0]>i),uc=()=>{ce("sous").textContent=as(Vn.jeu.sous||0)},$M=yg(Ve,It,zi),kg=()=>{};Mg(It);ce("lieu").lastElementChild.textContent="Marseille, "+It.nom;var ku=[...It.deNuit?[["Prime de nuit",1.25]]:[],...It.mistral?[["Prime de mistral",1.15]]:[]],ZM=ku.reduce((i,e)=>i*e[1],1),$s=[],zu=[],gt,pc=[],zg=[],QM=[[-60.8,-.9,-100,79],[-60,70,57.2,79]],ka=(i,e)=>QM.some(([t,n,s,r])=>i>t&&i<n&&e>s&&e<r)&&!zu.some(([t,n,s,r])=>i>t-.38&&i<n+.38&&e>s-.38&&e<r+.38)&&!(e<59&&e>50&&i>38.5&&i<57.5);function e1(i){for(let[e,t,n]of Be.o&&!Be.au?[...$s,...Be.obs]:$s){let s=i.x-e,r=i.z-t,a=Math.hypot(s,r),o=n+.28;a<o&&a>1e-4&&(i.x=e+s/a*o,i.z=t+r/a*o)}}var Gg=(i,e,t)=>e>rt+.25&&t<94&&i>-61.2&&!zu.some(([n,s,r,a])=>i>n-.25&&i<s+.25&&t>r-.25&&t<a+.25)&&!(t<55.6&&i>2.4&&e<14),ie={p:new L(-14.5,rt,60),v:0,va:0,cap:2.9,vise:2.9},it={cap:2.9,inc:.13,dr:4.9,libre:0};Dn.get("x")&&(ie.p.x=+Dn.get("x"),ie.p.z=+Dn.get("z"),ie.cap=ie.vise=it.cap=+(Dn.get("c")||0));Dn.get("vc")&&(it.cap=+Dn.get("vc"));var Zs=[{id:"verrous",des:0,mission:"Twistlocks",court:"Sous le portique",chef:"dede",nom:"D\xE9d\xE9, chef de quai",x:-7.2,z:-19.4,cap:.5,base:9,mot:"Le portique, il t\u2019attend pas. Quatre verrous, tu te sors de l\xE0, et on recommence.",regles:["Touche un coin du conteneur pour y courir.","Touche l\u2019\xE9cran quand l\u2019aiguille passe dans le vert.","Quatre verrous pos\xE9s : d\xE9gage, le grutier remonte."],sec:80},{id:"saisie",des:4,mission:"Saisissage",court:"\xC0 bord, face \xE0 la pile",chef:"idriss",nom:"Idriss, saisisseur",x:-3.6,z:33.4,cap:-.6,base:14,mot:"L\xE0-haut, c\u2019est le bras et la t\xEAte. Trop mou, \xE7a part \xE0 la mer. Trop dur, \xE7a te p\xE8te au nez.",regles:["Glisse le doigt pour amener le crochet dans l\u2019\u0153illet.","Fais des ronds avec le doigt pour serrer le ridoir.","L\xE2che dans le vert. Dans le rouge, la vis casse."],sec:95},{id:"roro",des:10,mission:"Ro-ro",court:"Dans la cale du ferry",chef:"nadia",nom:"Nadia, chef de pont",x:35.2,z:61.6,cap:-.5,base:16,mot:"C\u2019est neuf, c\u2019est pas \xE0 toi, et le bateau part \xE0 l\u2019heure. \xC9coute le placeur et rends-moi les r\xE9tros.",regles:["Tourne le volant du pouce gauche.","P\xE9dales \xE0 droite : plus ton doigt est haut, plus \xE7a appuie. Le frein sert aussi \xE0 reculer.","Suis le placeur et arr\xEAte-toi dans le rectangle, nez du c\xF4t\xE9 de la fl\xE8che.","Roue sangl\xE9e : trois coups de doigt vers le bas."],sec:150},{id:"portique",des:20,mission:"Portique",court:"Dans la cabine, \xE0 35 m\xE8tres",chef:"grutier",nom:"Karim, grutier",x:-21.6,z:-1.6,cap:.9,base:20,mot:"D\u2019en haut, tout a l\u2019air petit. C\u2019est pour \xE7a qu\u2019on pose doucement. Trente tonnes, \xE7a n\u2019a pas de sens de l\u2019humour.",regles:["Pouce gauche : le chariot avance et recule.","Pouce droit : le c\xE2ble monte et descend.","La charge se balance. L\xE2che tout, elle se calme.","Pose dans le cadre, bien dans l\u2019axe."],sec:170}],pt="libre",Ke=null;var Ha=null,Hu=new Map,Zt={id:null,x:0,y:0,dx:0,dy:0};Ga.addEventListener("pointerdown",i=>{Ir();try{Ga.setPointerCapture(i.pointerId)}catch{}if(pt==="mission"){Ke&&Ke.bas&&Ke.bas(i.clientX,i.clientY,i.pointerId);return}if(pt==="libre")if(ce("aide").style.opacity=0,Zt.id===null&&i.clientX<innerWidth*.55){Zt.id=i.pointerId,Zt.x=i.clientX,Zt.y=i.clientY,Zt.dx=Zt.dy=0;let e=ce("manche");e.style.left=i.clientX+"px",e.style.top=i.clientY+"px",e.firstElementChild.style.transform="",e.classList.add("on")}else Hu.set(i.pointerId,[i.clientX,i.clientY])});Ga.addEventListener("pointermove",i=>{if(pt==="mission"){Ke&&Ke.bouge&&Ke.bouge(i.clientX,i.clientY,i.pointerId);return}if(i.pointerId===Zt.id){let e=i.clientX-Zt.x,t=i.clientY-Zt.y,n=Math.hypot(e,t),s=52;n>s&&(e*=s/n,t*=s/n),Zt.dx=e/s,Zt.dy=t/s,ce("manche").firstElementChild.style.transform=`translate(${e}px,${t}px)`}else{let e=Hu.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1];e[0]=i.clientX,e[1]=i.clientY,it.cap-=t*.0062,it.inc=ht(it.inc+n*.0042,-.16,.95),it.libre=2.2}});var mf=()=>{Zt.id=null,Zt.dx=Zt.dy=0,ce("manche").classList.remove("on"),Hu.clear()},Vg=i=>{if(pt==="mission"){Ke&&Ke.haut&&Ke.haut(i.pointerId);return}i.pointerId===Zt.id&&(Zt.id=null,Zt.dx=Zt.dy=0,ce("manche").classList.remove("on")),Hu.delete(i.pointerId)};Ga.addEventListener("pointerup",Vg);Ga.addEventListener("pointercancel",Vg);addEventListener("contextmenu",i=>i.preventDefault());function Hg(i,e,t){let n=gt.act,s=gt.t=(gt.t||0)+((t?1:0)-(gt.t||0))*Math.min(1,i*9),r=pi(1.6,2.6,e)*(1-s),a=pi(.05,.9,e)*(1-pi(1.6,2.6,e))*(1-s);n.travail.setEffectiveWeight(s),n.travail.timeScale=1.5,n.course.setEffectiveWeight(r),n.marche.setEffectiveWeight(a),n.repos.setEffectiveWeight(Math.max(0,1-s-r-a)),n.marche.timeScale=ht(e/1.01,.6,1.7),n.course.timeScale=Math.max(.75,e/2.88),a>.02&&r<.02&&(n.course.time=n.marche.time/n.marche.getClip().duration%1*n.course.getClip().duration),gt.mx.update(i),gt.o.position.copy(ie.p),gt.o.rotation.y=ie.cap}function t1(i){let e=gt.fete=Math.min(1,(gt.fete||0)+i*1.4),t=gt.act;t.repos.setEffectiveWeight(1-e),t.marche.setEffectiveWeight(0),t.course.setEffectiveWeight(0),t.travail.setEffectiveWeight(0),t.joie.setEffectiveWeight(e),gt.mx.update(i),gt.o.position.copy(ie.p),gt.o.rotation.y=ie.cap;let n=innerWidth>innerHeight,s=ie.cap+.38-e*.2,r=n?3.4:4.4,a=n?1.25:.62;Pt.position.set(ie.p.x+Math.sin(s)*r,rt+(n?1.5:1.35),ie.p.z+Math.cos(s)*r),Pt.lookAt(ie.p.x+(n?Math.cos(s)*.95:0),rt+a-(n?.35:0),ie.p.z-(n?Math.sin(s)*.95:0)),cs(ie.p.x,ie.p.z)}var $t=new L,bt=new L,Lr=new L,Dr=new L;function cs(i,e,t=2){Nn.target.position.set(Math.round(i/t)*t,2,Math.round(e/t)*t),Nn.position.copy(Nn.target.position).addScaledVector(mc,95)}Nn.shadow.bias=-9e-4;Nn.shadow.normalBias=.06;function n1(i){let e=Zt.dx,t=Zt.dy,n=Math.min(1,Math.hypot(e,t)),s=n<.12?0:n<.72?1.5:4.1;if(s&&(ie.vise=it.cap+Math.atan2(-e,-t)),ie.v+=(s-ie.v)*Math.min(1,i*(s>ie.v?6:9)),ie.v<.02&&(ie.v=0),s&&(ie.cap+=sn(ie.cap,ie.vise)*Math.min(1,i*10)),ie.v){let f=Math.sin(ie.cap)*ie.v*i,p=Math.cos(ie.cap)*ie.v*i,b=ie.p,m=b.x,g=b.z;ka(b.x+f,b.z+p)?(b.x+=f,b.z+=p):ka(b.x+f,b.z)?b.x+=f:ka(b.x,b.z+p)&&(b.z+=p),e1(b),ka(b.x,b.z)||(b.x=m,b.z=g),ie.va+=(Math.hypot(b.x-m,b.z-g)/i-ie.va)*Math.min(1,i*10)}else ie.va=0;ie.p.y=rt,Hg(i,Math.min(ie.v,ie.va*1.05),!1);let r=null,a=2.6;for(let f of pc){let p=Math.hypot(f.x-ie.p.x,f.z-ie.p.z);p<a&&(a=p,r=f)}if(Ha=r,it.libre=Math.max(0,it.libre-i),ie.v>.3&&!it.libre&&!Dn.has("vc")){let f=sn(it.cap,ie.cap);Math.abs(f)<2.4&&(it.cap+=f*Math.min(1,i*(ie.v>2?1.5:.9))*Math.min(1,Math.abs(Math.sin(f))+.25))}let o=+(Dn.get("vd")||4.9),c=Math.cos(it.cap),l=Math.sin(it.cap),u=Math.cos(it.inc),d=Math.sin(it.inc);bt.set(ie.p.x-c*.36,ie.p.y+1.52,ie.p.z+l*.36);let h=o;for(let f=.5;f<=o;f+=.15)if(!Gg(bt.x-l*u*f,bt.y+d*f,bt.z-c*u*f)){h=Math.max(.8,f-.25);break}it.dr+=(h-it.dr)*Math.min(1,i*(h<it.dr?14:3)),Pt.position.set(bt.x-l*u*it.dr,bt.y+d*it.dr,bt.z-c*u*it.dr),Pt.lookAt(bt.x+l*3,bt.y+.12-d*2.2,bt.z+c*3),cs(ie.p.x+l*13,ie.p.z+c*13)}var Wa=(i,e,t)=>($t.set(i,e,t).project(Pt),[($t.x*.5+.5)*innerWidth,(-$t.y*.5+.5)*innerHeight,$t.z<1&&$t.z>-1]);function i1(){for(let n of Zs){let s=n.el,r=Math.hypot(n.x-ie.p.x,n.z-ie.p.z),[a,o,c]=Wa(n.x,rt+2.35,n.z),l=pt==="libre"&&r>3.2&&c&&a>-20&&a<innerWidth+20;if(s.hidden=!l,!l)continue;let u=innerWidth,d=innerHeight;a=ht(a,52,u-52),o=ht(o,110,d*.62),s.style.transform=`translate(${a}px,${o}px) translate(-50%,-100%)`,s.lastElementChild.textContent=Math.round(r)+" m"}let i=Be.o&&!Be.au&&Math.hypot(Be.x-ie.p.x,Be.z-ie.p.z)<2.7;Be.pres=i&&!Ha;let e=pt==="libre"&&(Ha||i||Be.au),t=Be.au?"Se garer":Be.pres?"Conduire":"Travailler";ce("agir").textContent!==t&&(ce("agir").textContent=t),ce("agir").hidden===!!e&&(ce("agir").hidden=!e)}var Ds=(i,e)=>{let t=ce("feuille");t.innerHTML=i,t.className=e||"",t.hidden=!1,ce("fond").hidden=!1},Ls=()=>{ce("feuille").hidden=!0,ce("fond").hidden=!0},Gu=i=>'<span class="et">'+[1,2,3].map(e=>`<i class="${e<=i?"on":""}"></i>`).join("")+"</span>";function Qs(){mf(),pt="menu";let i=Ps(),e=os(i.etoiles),t=Bg(i.etoiles);Ds(`<h2>L\u2019embauche</h2>${s1(i)}${ku.length?`<p class="prime">${ku.map(n=>n[0]+" : paie \xD7 "+String(n[1]).replace(".",",")).join("<br>")}</p>`:""}`+Zs.map((n,s)=>`<button class="poste${Fu(i,n)?"":" ferme"}" data-i="${s}"><i style="background-image:url(poste-${n.id}.webp)"></i><b>${n.mission}</b><span>${Fu(i,n)?n.court:"D\xE8s "+os(n.des)[1].toLowerCase()}</span>${Fu(i,n)?i.records[n.id]?Gu(i.records[n.id].e):"<em>nouveau</em>":'<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg>'}</button>`).join("")+'<div class="duo"><button data-a="grades">Les grades</button><button data-a="classe">Classement</button><button data-a="nine">Boutique</button></div><div class="bas"><button data-a="vallon">Bus vers le Vallon</button><button data-a="fermer">Rester sur le quai</button></div>'),ce("feuille").onclick=n=>{let s=n.target.closest("button");s&&(s.dataset.i?Wu(Zs[+s.dataset.i]):s.dataset.a==="grades"?qg():s.dataset.a==="classe"?Vu("total"):s.dataset.a==="nine"?location.href="magasin.html?de=port&o=outils":s.dataset.a==="vallon"?location.href="jeu.html":(Ls(),pt="libre"))}}var Wg=i=>`<i class="gil" style="--f:${i[3][0]};--b:${i[3][1]};--r:${i[3][2]}"></i>`;function s1(i){let e=os(i.etoiles),t=Bg(i.etoiles),n=t?t[0]-i.etoiles:0;return`<div class="carte">${Wg(e)}<div><b>${e[1]}</b><div class="jau"><i style="width:${t?Math.max(3,(i.etoiles-e[0])/(t[0]-e[0])*100):100}%"></i></div><span>${t?`Encore ${n} \xE9toile${n>1?"s":""} : ${t[1].toLowerCase()}`:"Personne au-dessus de toi"}</span></div></div>`}function qg(){let i=Ps(),e=os(i.etoiles);Ds(`<h2>Les grades</h2><ul class="echelle">${Va.map((n,s)=>`<li class="${n===e?"ici":n[0]<=i.etoiles?"eu":""}">${Wg(n)}<div><b>${n[1]}</b><span>${n[2]>1?"Paie \xD7 "+String(n[2]).replace(".",",")+(n[4]?" \xB7 "+n[4]:s>2?" \xB7 gilet "+Og[s]:""):n[4]}</span></div><em>${n[0]} <u></u></em></li>`).join("")}</ul><div class="bas"><button data-a="r">Retour</button></div>`);let t=ce("feuille").querySelector(".ici");t&&(ce("feuille").scrollTop=t.offsetTop-120),ce("feuille").onclick=n=>{n.target.closest("button")&&Qs()}}var r1=i=>String(i).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),Sg="total",rc=!1,of=0;async function Vu(i){Sg=i;let e=++of,t=[["total","Paie"],["verrous","Twistlocks"],["saisie","Saisissage"],["roro","Ro-ro"],["portique","Portique"]],n=`<h2>Classement</h2><div class="ong">${t.map(([u,d])=>`<button data-o="${u}" class="${u===i?"on":""}">${d}</button>`).join("")}</div><div class="per"><button data-t="0" class="${rc?"":"on"}">Cette semaine</button><button data-t="1" class="${rc?"on":""}">Depuis toujours</button></div>`,s='<div class="bas"><button data-a="r">Retour</button></div>';ce("feuille").onclick=u=>{let d=u.target.closest("button");d&&(d.dataset.o?Vu(d.dataset.o):d.dataset.t?(rc=d.dataset.t==="1",Vu(Sg)):(of++,Qs()))},Ds(n+'<div class="cl"><p class="rec">On rel\xE8ve les feuilles de paie\u2026</p></div>'+s,"large");let r=Vn.classement?await Vn.classement(i,rc):null;if(e!==of||pt!=="menu")return;let a=ce("feuille").querySelector(".cl");if(!a)return;if(!r||r.erreur){a.innerHTML='<p class="rec">Le classement ne r\xE9pond pas. R\xE9essaie dans un instant.</p>';return}let o=(u,d)=>`<li class="${d?"moi":""} ${u.rg<4?"p"+u.rg:""}"><strong>${u.rg}</strong><div><b>${r1(u.nom)}</b><span>${os(u.et||0)[1]}</span></div><em>${as(u.pts)}</em></li>`,c=Math.floor(r.fin/86400),l=Math.floor(r.fin/3600);a.innerHTML=(r.haut.length?`<ol class="tab">${r.haut.map(u=>o(u,u.moi)).join("")}${r.moi&&!r.haut.some(u=>u.moi)?'<li class="pts">\u2026</li>'+o(r.moi,!0):""}</ol>`:'<p class="vide">Personne n\u2019a encore point\xE9 cette semaine.<br>La premi\xE8re place est libre.</p>')+`<p class="rec">${i==="total"?"Toute la paie gagn\xE9e":"Ta meilleure vacation"}, sans la prime de grade.${rc?"":` Remise \xE0 z\xE9ro dans ${c>0?c+" jour"+(c>1?"s":""):l>0?l+" h":"moins d\u2019une heure"}.`}</p>`}function a1(){pt="menu";let i=Zs[0];Ds(`<h2>Premier jour ?</h2><p class="mot">\xAB Toi, t\u2019es le petit-fils. Mets ton gilet, on va sous le portique. Je te montre, et apr\xE8s tu te d\xE9brouilles. \xBB<br><small>${i.nom}</small></p><button class="grand" data-a="o">Je te suis</button><div class="bas"><button data-a="n">Je connais d\xE9j\xE0</button></div>`),ce("feuille").onclick=e=>{let t=e.target.closest("button");t&&(Ir(),Ls(),t.dataset.a==="o"?(wn.verrous=0,qa(i,{tuto:1})):pt="libre")}}function Xg(i,e){hc(i),ie.cap=ie.vise=i.cap,pt="fete",gt.fete=0;let t=gt.act.joie;t.reset().play(),gt.habit&&gt.habit.gilet(e[3]);let n=Va.indexOf(e);st.parfait(),setTimeout(st.paie,260),Mt([40,60,40,60,120]),document.body.classList.add("gloire"),setTimeout(()=>pt==="fete"&&l1([...e[3],"#ffd36b","#b5452f"]),180),Ds(`<h2 class="sacre">${e[1]}</h2><p class="mot">${n===Va.length-1?"Il n\u2019y a plus de grade au-dessus. On parlera de toi au comptoir.":"C\u2019est sign\xE9. Tu montes en grade."}</p><ul class="gains"><li>Paie \xD7 ${String(e[2]).replace(".",",")}</li>${e[4]?`<li>Nouveau poste : ${e[4]}</li>`:`<li>Gilet ${Og[n]}</li>`}</ul><button class="grand" data-a="ok">Au travail</button>`,"cote"),ce("fond").hidden=!0,ce("feuille").onclick=s=>{s.target.closest("button")&&(document.body.classList.remove("gloire"),t.fadeOut(.3),gt.act.repos.setEffectiveWeight(1),Ls(),hc(i),pt="libre",Qs())}}function Wu(i){if(!Fu(Ps(),i)){mf(),pt="menu",Ds(`<h2>${i.mission}</h2><p class="mot">\xAB Reviens quand tu seras ${os(i.des)[1].toLowerCase()}. Il te manque ${i.des-Ps().etoiles} \xE9toile${i.des-Ps().etoiles>1?"s":""}. \xBB<br><small>${i.nom}</small></p><button class="grand" data-a="es">Faire un essai, sans paie</button><div class="bas"><button data-a="e">Voir l\u2019embauche</button></div><div class="bas"><button data-a="non">Rester sur le quai</button></div>`),ce("feuille").onclick=n=>{let s=n.target.closest("button");if(s){if(s.dataset.a==="es"){Ir(),Ls(),wn[i.id]=0,qa(i),Ke.libre=!0;return}s.dataset.a==="e"?Qs():(Ls(),pt="libre")}};return}mf(),pt="menu";let e=Ps(),t=e.records[i.id];Ds(`<div class="ban" style="background-image:url(poste-${i.id}.webp)"><h2>${i.mission}</h2></div><p class="mot">\xAB ${i.mot} \xBB<br><small>${i.nom}</small></p><ol>${i.regles.map(n=>`<li>${n}</li>`).join("")}</ol>${Pf(i.id)?u1(e,i.id):t?`<p class="rec">Ton record : ${as(t.p)}</p>`:""}<button class="grand" data-a="go">Au boulot</button><div class="bas"><button data-a="non">Pas maintenant</button></div>`),ce("feuille").onclick=n=>{let s=n.target.closest("button");if(s){if(s.dataset.n){if(s.disabled)return;wn[i.id]=+s.dataset.n,Wu(i);return}Ir(),Ls(),s.dataset.a==="go"?qa(i):pt="libre"}}}ce("agir").onclick=()=>{Be.au?qu():Be.pres?e0():Ha&&Wu(Ha.poste)};ce("emb").onclick=Qs;ce("hub").onclick=()=>{if(pt==="mission"){if(Ke.fini)return;Ke.abandon=!0,Nr();return}location.href="../hub.html"};var wt=(i,e="")=>{let t=ce("mot");t.textContent=i,t.className="",t.offsetWidth,t.className="on "+e};function qa(i,e){Be.au&&qu(!0),pt="mission",document.body.classList.add("mission"),Ke=gc[i.id](),Object.assign(Ke,e||{},{poste:i,reste:Ke.duree||i.sec,sec:Ke.duree||i.sec,points:0,compte:{},fini:!1,suite:0}),Ke.debut(),ce("tab").hidden=!1,ce("hubt").textContent="Arr\xEAter",jg(!0)}var wg="";function jg(i){if(!Ke)return;let e=Math.max(0,Math.ceil(Ke.reste)),t=Ke.etat()+"|"+e;t===wg&&!i||(wg=t,ce("tab-n").textContent=Ke.etat(),ce("tab-t").textContent=Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),ce("tab").classList.toggle("presse",e<=10))}function Nr(){if(Ke.fini)return;Ke.fini=!0,Is(null);let i=Ke,e=i.poste;i.ranger();let t=i.bilan();t.lignes=t.lignes.filter(b=>b[1]);let n=Ps(),s=os(n.etoiles),r=Math.max(0,t.lignes.reduce((b,m)=>b+m[1],0)),a=Math.round(r*s[2]*ZM/5)*5,o=i.abandon&&!t.vrai?0:t.etoiles,c=i.libre;if(Ke=null,ce("rappel").hidden=!0,ce("tab").hidden=!0,ce("outils").innerHTML="",document.body.classList.remove("mission","sombre","depart"),ce("hubt").textContent="Hub",pt="menu",i.abandon&&a<=0){pt="libre",hc(e);return}if(c){st.ok(),Ds(`<h2>Bel essai</h2>${Gu(o)}<table>${t.lignes.map(b=>`<tr><td>${b[0]}</td><td></td></tr>`).join("")}</table><p class="rec">Un essai ne rapporte rien. Deviens ${os(e.des)[1].toLowerCase()} pour en faire ton m\xE9tier.</p><button class="grand" data-a="r">Encore un essai</button><div class="bas"><button data-a="a">Voir l\u2019embauche</button><button data-a="f">Retour au quai</button></div>`),ce("feuille").onclick=b=>{let m=b.target.closest("button");m&&(hc(e),Ls(),m.dataset.a==="r"?(qa(e),Ke.libre=!0):m.dataset.a==="a"?Qs():pt="libre")};return}let l=n.etoiles+o,u=os(l),d=!n.records[e.id]||a>n.records[e.id].p,h={...n.records};d||!h[e.id]?h[e.id]={p:Math.max(a,h[e.id]?h[e.id].p:0),e:Math.max(o,h[e.id]?h[e.id].e:0)}:h[e.id]={p:h[e.id].p,e:Math.max(o,h[e.id].e)};let f={...n.niveaux};if(i.niveau!==void 0&&!i.tuto){let b=(f[e.id]||[]).slice();for(;b.length<i.niveau;)b.push(0);b[i.niveau]=Math.max(o,b[i.niveau]||0),f[e.id]=b,wn[e.id]=i.niveau;let m=Pf(e.id);o>0&&i.niveau<m.length-1&&!n.niveaux[e.id]?.[i.niveau]&&(t.mot="Niveau \xAB "+m[i.niveau+1].nom+" \xBB d\xE9bloqu\xE9 !")}let p=r>0&&!i.tuto&&Vn.classer?Vn.classer(e.id,r,Math.max(0,Math.round(i.reste))):null;Vn.payer(a,{etoiles:l,shifts:n.shifts+1,records:h,niveaux:f}),st.ok(),Mt(20),Ds(`<h2>${["Fin de vacation","Vacation honn\xEAte","Beau travail","Du travail de l\xE9gende"][o]}</h2>${Gu(o)}<table>${t.lignes.map(b=>`<tr><td>${b[0]}</td><td>${b[1]<0?"\u2212 "+as(-b[1]):as(b[1])}</td></tr>`).join("")}${s[2]>1?`<tr><td>${s[1]}</td><td>\xD7 ${String(s[2]).replace(".",",")}</td></tr>`:""}${ku.map(b=>`<tr><td>${b[0]}</td><td>\xD7 ${String(b[1]).replace(".",",")}</td></tr>`).join("")}</table><p class="paie">${as(a)}</p><p class="rec">${u!==s?`Tu passes ${u[1].toLowerCase()} !`:d&&n.records[e.id]?"Nouveau record !":t.mot}</p><p class="rang7" hidden></p>${u!==s?'<button class="grand" data-a="promo">Recevoir ton grade</button>':'<button class="grand" data-a="encore">Encore une</button><div class="bas"><button data-a="autre">Autre poste</button><button data-a="fin">Retour au quai</button></div>'}`),o1(a),p&&p.then(b=>{let m=ce("feuille").querySelector(".rang7");m&&b&&b.ok&&(m.hidden=!1,m.innerHTML=`<b>${b.rang}${b.rang===1?"er":"e"}</b> au classement ${e.mission} de la semaine`)}),ce("feuille").onclick=b=>{let m=b.target.closest("button");if(m){if(m.dataset.a==="promo"){Xg(e,u);return}hc(e),Ls(),m.dataset.a==="encore"?qa(e):m.dataset.a==="autre"?Qs():pt="libre"}}}var Tg=0;function o1(i){let e=++Tg,t=ce("feuille"),n=[...t.querySelectorAll("tr")],s=t.querySelector(".paie"),r=Vn.jeu.sous||0,a=r-i;if(!s)return;s.textContent=as(0),n.forEach(u=>u.classList.add("att")),ce("sous").textContent=as(a);let o=()=>e===Tg&&s.isConnected;n.forEach((u,d)=>setTimeout(()=>{o()&&(u.classList.remove("att"),st.cran(),Mt(6))},260+d*170));let c=350+n.length*170,l=Math.min(1500,500+i*2.2);setTimeout(()=>{if(!o())return uc();let u=performance.now(),d=0,h=()=>{if(!o())return uc();let f=Math.min(1,(performance.now()-u)/l),p=1-(1-f)**3,b=Math.round(i*p/5)*5;s.textContent=as(f<1?b:i),b!==d&&performance.now()-(h.s||0)>58&&(h.s=performance.now(),Kt(900+500*f+Math.random()*60,.05,.05,"triangle"),d=b),f<1?requestAnimationFrame(h):(st.paie(),Mt([30,50,30]),s.classList.add("fin"),i>0?c1(s,i,a,r):uc())};h()},c)}function c1(i,e,t,n){let s=i.getBoundingClientRect(),r=ce("sous"),a=r.getBoundingClientRect(),o=Math.min(9,3+Math.floor(e/40));ce("sous").parentNode.classList.add("devant");for(let c=0;c<o;c++){let l=document.createElement("i");l.className="piece",l.textContent="\u20AC",document.body.appendChild(l);let u=s.left+40+Math.random()*90,d=s.top+s.height*.5,h=a.width?a.left+a.width*.6:innerWidth-50,f=a.height?a.top+a.height/2:34,p=l.animate?l.animate([{transform:`translate(${u}px,${d}px) scale(.4)`,opacity:0},{transform:`translate(${u+(Math.random()-.5)*110}px,${d-50-Math.random()*60}px) scale(1.1)`,opacity:1,offset:.3},{transform:`translate(${h}px,${f}px) scale(.55)`,opacity:.9}],{duration:760,delay:c*70,easing:"cubic-bezier(.5,.1,.6,1)",fill:"both"}):null,b=()=>{l.remove(),ce("sous").textContent=as(t+(n-t)*(c+1)/o),Kt(1200+c*70,.07,.05),c===o-1&&(uc(),setTimeout(()=>ce("sous").parentNode.classList.remove("devant"),900))};p?p.onfinish=b:b()}}function l1(i){let e=document.createElement("canvas");e.className="conf",document.body.appendChild(e);let t=Math.min(2,devicePixelRatio||1),n=innerWidth,s=innerHeight,r=e.getContext("2d");e.width=n*t,e.height=s*t,r.scale(t,t);let a=Array.from({length:130},(l,u)=>{let d=u%2?1:-1;return{x:d>0?-10:n+10,y:s*.62,vx:d*(120+Math.random()*330),vy:-(380+Math.random()*520),a:Math.random()*6,w:(Math.random()-.5)*14,s:6+Math.random()*7,c:i[u%i.length],t:-Math.random()*.35}}),o=performance.now(),c=0;(function l(u){let d=Math.min(.05,(u-o)/1e3||0);o=u,c+=d,r.clearRect(0,0,n,s);for(let h of a)h.t+=d,!(h.t<0)&&(h.vy+=760*d,h.vx*=1-1.1*d,h.vy=Math.min(h.vy,190),h.x+=h.vx*d+Math.sin(h.t*5+h.a)*.8,h.y+=h.vy*d,h.a+=h.w*d,r.save(),r.translate(h.x,h.y),r.rotate(h.a),r.scale(1,Math.cos(h.t*7+h.a)),r.fillStyle=h.c,r.fillRect(-h.s/2,-h.s/4,h.s,h.s*.6),r.restore());c<4.6&&pt==="fete"?requestAnimationFrame(l):e.remove()})(o)}function hc(i){Be.au&&qu(!0),gt.o.visible=!0;let e=i.cap;ie.p.set(i.x+Math.sin(e)*1.7,rt,i.z+Math.cos(e)*1.7),ie.v=ie.va=0,ie.cap=ie.vise=e+Math.PI,it.cap=ie.cap,it.dr=3,Pt.fov=innerWidth<innerHeight?60:46,Pt.updateProjectionMatrix()}var dc=null,Xa={},Qt=(i,e,t)=>{let n=new ot;for(let s in Xa[i]){let r=ni[s];(s==="tole"||s==="laque")&&(e||t)&&(r=ni[s].clone(),r.onBeforeCompile=ni[s].onBeforeCompile,r.customProgramCacheKey=ni[s].customProgramCacheKey,r.color.set(e||t));let a=new Xe(Xa[i][s],r);a.castShadow=s!=="marques"&&s!=="peint",a.receiveShadow=!0,n.add(a)}return n},za=(i,e,t,n=5)=>{let s=1-Math.exp(-t*n);Lr.lerp(i,s),Dr.lerp(e,s),Pt.position.copy(Lr),Pt.lookAt(Dr)},gc={},wn={verrous:0,saisie:0,roro:0,portique:0},Pf=i=>({verrous:typeof gf>"u"?null:gf,saisie:typeof bf>"u"?null:bf,roro:Jg,portique:$g})[i],cf=(i,e,t)=>t===0||((i.niveaux[e]||[])[t-1]||0)>0;function u1(i,e){let t=Pf(e);for(;wn[e]>0&&!cf(i,e,wn[e]);)wn[e]--;let n=wn[e],s=t[n];return'<div class="nivs">'+t.map((r,a)=>`<button data-n="${a}" ${cf(i,e,a)?"":"disabled"} class="${a===n?"on":""}" aria-label="${r.nom}"><b>${a+1}</b>${cf(i,e,a)?Gu((i.niveaux[e]||[])[a]||0):'<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg>'}</button>`).join("")+`</div><p class="niv"><b>${s.nom}</b> ${s.txt} Paie \xD7 ${String(s.gain).replace(".",",")}.</p>`}var gf=[{nom:"Premi\xE8re pose",txt:"Le grutier prend son temps. Trois \xE9toiles \xE0 5 conteneurs.",sec:90,gain:1,but:5,pm:15,l:.66,w:3.6,al:0},{nom:"La cadence",txt:"\xC7a s\u2019acc\xE9l\xE8re, et parfois \xE7a balance. Il en faut 6.",sec:85,gain:1.2,but:6,pm:12.5,l:.56,w:4.2,al:.45},{nom:"La charge danse",txt:"Le conteneur bouge sous tes doigts. Il en faut 6.",sec:90,gain:1.45,but:6,pm:12,l:.54,w:4.3,al:.7,danse:1},{nom:"Verrous gripp\xE9s",txt:"Chaque verrou se tourne en deux fois. Il en faut 5.",sec:100,gain:1.75,but:5,pm:17,l:.56,w:4.3,al:.4,deux:4},{nom:"Cadence infernale",txt:"L\u2019aiguille change de sens, deux verrous sont gripp\xE9s. Il en faut 7.",sec:115,gain:2.1,but:7,pm:13.5,l:.5,w:4.6,al:.5,deux:2,demi:1}];gc.verrous=()=>{let i=gf[wn.verrous],e=[-14,-10],t=1.14,n=2.95,s=["#9c3b2a","#2b5f86","#c77a2b","#3f7361","#d9d3c4","#7b2f3b","#b8a23a"],r=Qt("pal"),a=new ot,o={niveau:wn.verrous,duree:i.sec},c=0,l=[],u=null,d=[],h=[],f=null,p=[],b="",m=0,g=0,v=0,y=null,M=0,T=0,S=0,x=0,w=0,I=null,R=[],F=!1;for(let O of[-1,1])for(let P of[-1,1]){let W=new Xe(new li(.03,.03,1,5),ni.lisse.clone());W.material=new Nt({color:"#23262a"}),W.position.set(O*.85,0,P*.42),a.add(W)}let B=O=>[O&1?1:-1,O&2?1:-1],U=()=>{u&&Ve.remove(u),d.forEach(O=>Ve.remove(O)),d=[],u=Qt("ct",Ua(s)),Ve.add(u),h=[0,0,0,0],b="descend",m=0,l=[0,1,2,3].sort(()=>Math.random()-.5).slice(0,i.deux||0),v=Math.max(6.5,i.pm-S*.5),g=v,y=null,T=!o.tuto&&S>1&&Math.random()<(i.al?i.al+(It.mistral?.2:0):0)?ti(2,v*.6):1e9,F=!1,R.forEach(O=>O.className="coin")},V=(O,P)=>{let W=ie.p,K=[],j=W.x>e[0],Q=O>e[0];if(j!==Q&&Math.abs(W.z-e[1])<4.2){let fe=e[1]+(P>e[1]?1:-1)*4.5;K.push([e[0]+(j?1:-1)*2,fe],[e[0]+(Q?1:-1)*2,fe])}K.push([O,P]),p=K},$=()=>{F||(F=!0,f=null,y=null,V(-8.9,ie.p.z>e[1]?-7:-13),ce("degage").hidden=!0)};return o.voir=()=>({cad:y,etat:b,ou:f,faits:h,alerte:M,sortie:F,route:p.length,nb:S}),Object.assign(o,{debut(){Ve.add(r,a),ie.p.set(-9.2,rt,-8),ie.cap=-1.6,ce("outils").innerHTML='<div id="cad" hidden><i></i><b></b></div><button id="degage" class="gros" hidden>D\xE9gage !</button><div id="patience"><i></i></div>'+(o.tuto?'<div id="consigne" class="tuto"></div>':""),o.tuto&&(ce("patience").hidden=!0);for(let O=0;O<4;O++){let P=document.createElement("button");P.className="coin",P.innerHTML="<i></i>",P.onclick=()=>o.coin(O),ce("outils").appendChild(P),R.push(P)}ce("degage").onclick=()=>{$(),M>0&&(M=0,o.compte.reflexe=(o.compte.reflexe||0)+1,wt("Bon r\xE9flexe !","bien"),st.ok())},Lr.set(-6,rt+9,6),Dr.set(-14,rt+2,-10),U()},coin(O){if(y){o.bas();return}if(b!=="travail"||h[O]||M>0)return;f=O,y=null,I=null;let[P,W]=B(O);V(e[0]+P*1.78,e[1]+W*n)},bas(){if(y&&!y.fin){let O=Math.abs(sn(y.a,y.v));if(O<y.l){let P=O<y.l*.4;if(l.includes(f)){l.splice(l.indexOf(f),1),y.fin=.2,y.ok=2,wt("Il r\xE9siste, encore !","bien"),st.cran(),Mt(20);return}h[f]=1,y.fin=.2,y.ok=1;let[W,K]=B(f),j=Qt("verrou");j.userData=[W,K],Ve.add(j),d.push(j),o.compte.verrous=(o.compte.verrous||0)+1,P?(o.compte.parfaits=(o.compte.parfaits||0)+1,o.suite++,wt(o.suite>1?"Parfait \xD7"+o.suite:"Parfait","top"),st.parfait(),Mt(35),g=Math.min(v,g+.5)):(o.suite=0,wt("Clac !","bien"),st.clac(),Mt(20)),R[f].className="coin fait",h.every(Boolean)&&(b="degage",ce("degage").hidden=!1)}else y.fin=.35,y.ok=0,o.suite=0,wt("Mal engag\xE9","mal"),st.rate(),Mt(60)}},pas(O){m+=O,x+=O;let P=rt+1.32,W=P;if(b==="descend"){let me=Math.min(1,m/1.15);W=P+13*Math.pow(1-me,2.2),me>=1&&(b="travail",m=0,Pr(.12,.3,400))}else b==="remonte"&&(w+=O*(4+w*3.4),W=P+w,w>15&&(w=0,U()));(b==="travail"||b==="degage")&&(M<=0&&b==="travail"&&!o.tuto&&(g-=O),b==="travail"&&m>T&&M<=0&&(T=1e9,M=1.5,y=null,f=null,st.sirene(),Mt([80,40,80]),wt("La charge balance !","mal"),ce("degage").hidden=!1,document.body.classList.add("alerte"))),M>0?(M-=O,M<=0&&(o.compte.accident=(o.compte.accident||0)+1,o.reste-=8,wt("Trop pr\xE8s ! \u22128 s","mal"),st.choc(),Mt(200),$())):document.body.classList.remove("alerte");let K=Math.abs(ie.p.x-e[0])>3.6;F&&K&&(b==="travail"||b==="degage")&&(b==="degage"?(S++,o.compte.conteneurs=S,o.compte.vite=(o.compte.vite||0)+Math.max(0,g/v),b="remonte",w=0,st.ok(),wt(S+(S>1?" conteneurs":" conteneur"),"bien"),o.tuto&&S>=2&&setTimeout(()=>Ke===o&&Nr(),900)):F=!1),g<=0&&(b==="travail"||b==="degage")&&(b="remonte",w=0,o.suite=0,o.compte.rates=(o.compte.rates||0)+1,wt("Trop lent, il remonte","mal"),st.rate(),ce("degage").hidden=!0,$());let j=M>0?.3:.018+(i.danse?.085:0)+(It.mistral?.03+.05*It.force:0),Q=Math.sin(x*(M>0?4.2:1.1))*j,fe=Math.cos(x*.8)*j*.6;u.position.set(e[0]+Q,W,e[1]+fe),u.rotation.y=Q*.12,r.position.set(e[0]+Q,W+2.62,e[1]+fe),r.rotation.y=u.rotation.y;let Ne=rt+33.2-(W+4.2);a.position.set(e[0]+Q*.5,W+4.2+Ne/2,e[1]+fe*.5),a.children.forEach(me=>me.scale.y=Ne);for(let me of d){let[ge,Le]=me.userData;me.position.set(u.position.x+ge*(t-0),W-.05,u.position.z+Le*(n-.03))}let ee=0;if(p.length){let[me,ge]=p[0],Le=me-ie.p.x,Se=ge-ie.p.z,ye=Math.hypot(Le,Se);ee=6.4*(1+La(Vn.jeu,"chaussures")),ye<.14||ye<ee*O?(ie.p.x=me,ie.p.z=ge,p.shift()):(ie.p.x+=Le/ye*ee*O,ie.p.z+=Se/ye*ee*O,ie.cap+=sn(ie.cap,Math.atan2(Le,Se))*Math.min(1,O*13))}else if(f!==null){let[me]=B(f);if(ie.cap+=sn(ie.cap,me>0?-Math.PI/2:Math.PI/2)*Math.min(1,O*13),!y&&b==="travail"&&!h[f]){let ge=ti(0,6.28),Le=(o.tuto?.72:1)*Math.min(6.6,i.w+S*.22)*(Math.random()<.5?-1:1);y={a:ge,v:ge+Math.sign(Le)*ti(1.7,3.4),l:Math.max(.32,(o.tuto?.8:i.l)-S*.022)*(1+La(Vn.jeu,"gants")),w:Le,fin:0}}}else(F||b!=="travail")&&(ie.cap+=sn(ie.cap,-Math.PI/2)*Math.min(1,O*6));ie.p.y=rt,Hg(O,ee,f!==null&&!p.length),y&&(y.fin?(y.fin-=O,y.fin<=0&&(y.ok===1?(y=null,f=null):y={...y,fin:0,v:y.a+Math.sign(y.w)*ti(1.7,3.2)})):(y.a+=y.w*O,i.demi&&!o.tuto&&(y.d=(y.d||ti(.9,2))-O,y.d<=0&&(y.d=ti(.9,2),y.w*=-1))));let de=ce("cad");if(de.hidden!==!y&&(de.hidden=!y),y&&(de.style.setProperty("--a",y.a+"rad"),de.style.setProperty("--v",y.v-y.l+"rad"),de.style.setProperty("--l",y.l*2*57.2958+"deg"),de.style.setProperty("--p",y.l*.8*57.2958+"deg"),de.style.setProperty("--o",y.l*.6*57.2958+"deg"),de.className=y.fin?y.ok?"bon":"faux":""),o.tuto){let me=h.filter(Boolean).length,ge=ce("consigne"),Le=S>1?"Bien jou\xE9, minot":b==="descend"||b==="remonte"?"Le grutier descend la charge. Reste en dehors":b==="degage"?F?"Voil\xE0, on sort de sous la charge":"Quatre verrous : touche \xAB D\xE9gage ! \xBB":y?"Touche l\u2019\xE9cran quand l\u2019aiguille est dans le vert":f!==null?"Tu y cours\u2026":me?"Encore "+(4-me)+" : touche un autre coin":"Touche un coin du conteneur";ge.dataset.x!==Le&&(ge.dataset.x=Le,ge.innerHTML="<small>D\xE9d\xE9</small>"+Le)}ce("patience").firstElementChild.style.transform=`scaleX(${Math.max(0,g/v)})`,ce("patience").className=g/v<.3?"bas":"",R.forEach((me,ge)=>{let[Le,Se]=B(ge),[ye,De]=Wa(u.position.x+Le*t,W+.05,u.position.z+Se*n);me.hidden=b!=="travail"||!!y,me.style.transform=`translate(${ye}px,${De}px)`});let ue=innerWidth>innerHeight;bt.set(-13.4,rt+1.5,-9.6),$t.set(ue?-6.2:-4.9,rt+(ue?4.4:5.6),ue?-2.6:.6),za($t.clone(),bt,O,3),cs(-14,-10)},etat:()=>S+(S>1?" conteneurs":" conteneur"),ranger(){Ve.remove(r,a),u&&Ve.remove(u),d.forEach(O=>Ve.remove(O)),document.body.classList.remove("alerte")},bilan(){let O=o.compte,P=i.gain,W=[[S+" conteneur"+(S>1?"s":""),Math.round(S*13*P)],[(O.parfaits||0)+" verrou"+((O.parfaits||0)>1?"x":"")+" parfait"+((O.parfaits||0)>1?"s":""),Math.round((O.parfaits||0)*2*P)]];return o.tuto&&W.push(["Prime de premier jour",50]),O.reflexe&&W.push(["S\xE9curit\xE9",Math.round(O.reflexe*8*P)]),O.rates&&W.push(["Repartis sans verrous",-O.rates*6]),{vrai:S>0,lignes:W,etoiles:o.tuto?S>1?3:1:S>=i.but?3:S>=Math.ceil(i.but*.6)?2:S>=2?1:0,mot:o.tuto?"\xAB Tu apprends vite. Reviens demain, et ram\xE8ne tes gants. \xBB":S>=i.but?"Le grutier demande ton nom.":"Trois \xE9toiles \xE0 partir de "+i.but+" conteneurs."}}}),o};var bf=[{nom:"Mer d\u2019huile",txt:"Six saisines, et de la marge dans le vert.",sec:105,gain:1,n:6,l:20,min:11,h:.6,dur:1},{nom:"Huit d\u2019affil\xE9e",txt:"Le compte normal, au rythme normal.",sec:95,gain:1.25,n:8,l:17,min:9,h:1,dur:1},{nom:"Vis rouill\xE9es",txt:"Elles tournent mal : il faut insister.",sec:125,gain:1.55,n:8,l:15,min:9,h:1,dur:.6},{nom:"La houle",txt:"Le navire roule, le crochet se sauve.",sec:120,gain:1.8,n:8,l:14,min:8.5,h:3.2,dur:1},{nom:"Avant la temp\xEAte",txt:"Dix saisines, de la houle, et des vis qui r\xE2lent.",sec:150,gain:2.2,n:10,l:12.5,min:8,h:2.8,dur:.8}];gc.saisie=()=>{let i=bf[wn.saisie],e={niveau:wn.saisie,duree:i.sec},t=15.5,n=8,s=16.48,r=[],a=0,o="",c=0,l=0,u=new Me,d=new Me,h=new Me,f=new Me,p=0,b,m,g,v,y=0,M=[0,0],T=0,S=0,x=null,w=null,I=0,R=[],F=0,B=0,U=[];for(let P=0;P<i.n/2;P++)for(let W of[1,-1])U.push([P,W]);let V=()=>{let[P,W]=U[a],K=t+(P-3.5)*2.52;return[K-W*.98,n+.16,s+.62,K+W*1.07,n+.5+2.62+.07,s+.02]},$=()=>{b=Qt("barre"),m=Qt("ridoir"),g=Qt("vis"),v=Qt("vis"),Ve.add(b,m,g,v),o="accroche",c=0,p=0,y=0,T=0,S=0,B=0;let P=V();h.set(P[3],P[4]),u.set((P[0]+P[3])/2-(P[3]-P[0])*.12+ti(-.25,.25),P[4]-ti(.35,.7)),f.copy(u),d.set(0,0);let W=Math.max(i.min,i.l-a*.9)*(1+La(Vn.jeu,"cle")),K=ti(66,82);M=[K-W/2,K+W/2]},O=()=>{let P=V(),W=$t.set(P[0],P[1],P[2]).clone(),K=new L(u.x,u.y,o==="accroche"?s+.16:P[5]),j=K.clone().sub(W),Q=j.length();j.normalize();let fe=new Dt().setFromUnitVectors(new L(0,1,0),j),Ne=new Dt().setFromAxisAngle(j,T*.5),ee=.16*y/100;b.quaternion.copy(fe),b.position.copy(K).addScaledVector(j,-2.7);let de=Q-2.7+.12;m.quaternion.copy(Ne).multiply(fe),m.position.copy(W).addScaledVector(j,Math.max(.12,de-1.02)),g.quaternion.copy(fe),g.position.copy(W).addScaledVector(j,.6+Math.max(0,de-1.02)-ee*0).addScaledVector(j,-0),g.quaternion.copy(new Dt().setFromUnitVectors(new L(0,1,0),j.clone().negate())),g.position.copy(W).addScaledVector(j,.62+Math.max(0,de-1.02)-ee),v.quaternion.copy(fe),v.position.copy(W).addScaledVector(j,de-.62+Math.max(0,0)+ee*0);let ue=o!=="accroche";m.visible=g.visible=v.visible=ue};return e.voir=()=>({phase:o,but:h.toArray(),tip:u.toArray(),vis:f.toArray(),tension:y,zone:M,i:a,cassee:B}),Object.assign(e,{debut(){gt.o.visible=!1,ce("outils").innerHTML='<div id="oeil"><i></i></div><div id="jauge" hidden><div class="arc"></div><i></i><b></b><span></span></div><div id="geste"></div>',Lr.set(t-9,n+4,24),Dr.set(t-8,n+3,16),$()},bas(P,W,K){x===null&&(x=K,w=[P,W],e.g=null)},bouge(P,W,K){if(!(K!==x||B>0)){if(o==="accroche"){let j=3.1/innerHeight*1.25;f.x=ht(f.x+(P-w[0])*j,h.x-1.9,h.x+1.9),f.y=ht(f.y-(W-w[1])*j,h.y-1.6,h.y+.7),w=[P,W]}else if(o==="serre"){e.g=e.g||{x:innerWidth/2,y:innerHeight*.62,h:[]};let j=e.g;j.h.push([P,W]),j.h.length>26&&j.h.shift();let Q=0,fe=0;for(let me of j.h)Q+=me[0],fe+=me[1];let Ne=j.h.length,ee=Math.min(1,Ne/26);Q=Q/Ne*ee+j.x*(1-ee),fe=fe/Ne*ee+j.y*(1-ee);let de=sn(Math.atan2(w[1]-fe,w[0]-Q),Math.atan2(W-fe,P-Q));if(Math.hypot(P-Q,W-fe)>14&&Math.abs(de)<1.2){let me=Math.max(0,Math.abs(de));T+=me,y+=me*i.dur*(y<45?3.3:y<65?2.2:1.35),I=0;let ge=Math.floor(T/.7);ge!==S&&(S=ge,st.cran(),Mt(6))}w=[P,W],y>=100&&e.casse()}}},haut(P){P===x&&(x=null,o==="serre"&&y>=M[0]&&y<=M[1]?e.valide():o==="serre"&&y>M[1]&&e.valide(!0))},casse(){B=1.1,y=100,e.reste-=5,e.compte.cassees=(e.compte.cassees||0)+1,e.suite=0,st.casse(),Mt(220),wt("La vis a cass\xE9 ! \u22125 s","mal")},valide(P){let W=(M[0]+M[1])/2,K=Math.abs(y-W)/(M[1]-M[0])*2,j=!P&&K<.42;R.push(P?.45:j?1:.8),e.compte.faites=R.length,j?(e.suite++,e.compte.parfaits=(e.compte.parfaits||0)+1,wt(e.suite>1?"Au cran pr\xE8s \xD7"+e.suite:"Au cran pr\xE8s","top"),st.parfait()):(e.suite=0,wt(P?"Trop serr\xE9, \xE7a passe":"Bien serr\xE9",P?"":"bien"),st.clac()),Mt(40),o="ok",c=0,r.push(b,m,g,v),ce("jauge").hidden=!0},pas(P){c+=P,F+=P;let W=V();if(o==="accroche"){let Q=(.05+.012*Math.min(a,7))*i.h*(i.h>2?.62:1)*(1+(It.mistral?.4:0));$t.set(f.x+Math.sin(F*1.15)*Q+Math.sin(F*2.7)*Q*.35,f.y+Math.cos(F*.9)*Q*.6,0),d.x+=(($t.x-u.x)*46-d.x*6.4)*P,d.y+=(($t.y-u.y)*46-d.y*6.4)*P,u.x+=d.x*P,u.y+=d.y*P;let fe=u.distanceTo(h);fe<.16?(p+=P*(fe<.09?1.5:.9),f.lerp(h,Math.min(1,P*3.2))):p=Math.max(0,p-P*1.5);let[Ne,ee]=Wa(h.x,h.y,W[5]+.03),de=ce("oeil");if(de.hidden=!1,de.style.transform=`translate(${Ne}px,${ee}px)`,de.style.setProperty("--k",ht(p/.45,0,1)),de.className=fe<.16?"pres":"",p>.45){u.copy(h),o="serre",c=0,y=6,I=0,e.g=null,de.hidden=!0,ce("jauge").hidden=!1;let ue=ce("jauge");ue.style.setProperty("--a",M[0]),ue.style.setProperty("--b",M[1]),st.clac(),Mt(30),wt("Accroch\xE9 !","bien")}}else if(o==="serre"){B>0?(B-=P,B<=0&&(y=6,T=0,e.g=null)):(I+=P,x!==null&&I>.55&&y>=M[0]&&y<=M[1]&&e.valide());let Q=ce("jauge");Q.style.setProperty("--t",y),Q.className=y>M[1]?"rouge":y>=M[0]?"vert":"",Q.lastElementChild.textContent=B>0?"Cass\xE9":y>M[1]?"Trop !":y>=M[0]?"L\xE2che !":"Serre"}else if(o==="ok"&&c>.55){if(++a>=U.length){e.compte.tout=1,Nr();return}$()}O(),ce("geste").className=o+(x===null&&c>.7?" on":"");let K=(W[0]+W[3])/2,j=innerWidth>innerHeight;if(o==="accroche")bt.set(K+(W[3]-K)*.12,n+(j?2.2:1.75),s),$t.set(K-(W[3]-K)*.35,n+1.9,s+(j?3.6:5.3));else{let Q=W[3]-W[0];bt.set(W[0]+Q*.22,n+(j?1.05:.62),s+.4),$t.set(W[0]-Q*.12,n+1.6,s+(j?2.1:2.5))}$t.y+=Math.sin(F*.9)*.03,za($t.clone(),bt,P,5),Pt.up.set(Math.sin(F*.7)*.022*Math.min(2.6,i.h),1,0),cs(t-5,18)},etat:()=>R.length+" / "+i.n+" saisines",ranger(){Pt.up.set(0,1,0);for(let P of[...r,b,m,g,v])Ve.remove(P);gt.o.visible=!0},bilan(){let P=e.compte,W=R.length,K=i.gain,j=[[W+" saisine"+(W>1?"s":"")+" tendue"+(W>1?"s":""),Math.round(R.reduce((fe,Ne)=>fe+Ne,0)*12*K)],[(P.parfaits||0)+" au cran pr\xE8s",Math.round((P.parfaits||0)*5*K)]];P.tout&&j.push(["Trav\xE9e finie, "+Math.floor(e.reste)+" s d\u2019avance",Math.round((15+Math.floor(e.reste*.4))*K)]),P.cassees&&j.push([P.cassees+" vis cass\xE9e"+(P.cassees>1?"s":""),-P.cassees*8]);let Q=R.filter(fe=>fe>=.8).length;return{vrai:W>0,lignes:j,etoiles:P.tout&&(P.parfaits||0)>=i.n/2?3:W>=i.n*.7?2:W>=3?1:0,mot:W?`Cette nuit au large : ${Q} saisine${Q>1?"s":""} sur ${i.n} ${Q>1?"ont":"a"} tenu.`:"La pile est partie sans toi."}}}),e};var ei=[{n:"Citadine",L:4.1,W:1.82,E:2.52,D:0,r:.325,k:0,v:5,a:2.9,b:.64},{n:"SUV",L:4.7,W:1.94,E:2.72,D:0,r:.36,k:0,v:4.8,a:2.6,b:.62},{n:"Berline",L:4.85,W:1.9,E:2.85,D:0,r:.325,k:0,v:5,a:2.8,b:.62},{n:"Sportive",L:4.55,W:2,E:2.62,D:0,r:.345,k:1,v:6.6,a:5.6,b:.6},{n:"Fourgon",L:5.5,W:2.08,E:3.45,D:.1,r:.345,k:2,v:4.4,a:2.1,b:.68,aveugle:1},{n:"Camping-car",L:7,W:2.34,E:4.05,D:.18,r:.345,k:2,v:4,a:1.8,b:.72}],Ct=Math.PI,rs=(i,e,t,n)=>({x:i,z:e,c:Ct,t,xa:i,...n}),Er=(i,e,t)=>({x:41.05,z:i,c:-Ct*.75,t:e,xa:48,...t}),Ai=(i,e,t)=>({x:54.95,z:i,c:Ct*.75,t:e,xa:48,...t}),Qn=(i,e,t)=>({x:38.62+ei[e].L/2,z:i,c:Ct/2,t:e,ar:1,xa:46.4,...t});var lf=(i,e,t)=>({x:39.86,z:i,c:Ct,t:e,ar:1,cre:1,xa:42.2,...t}),ac=(i,e,t)=>({x:56.14,z:i,c:Ct,t:e,ar:1,cre:1,xa:53.8,...t}),Kg=[41.5,44.1,46.7,49.3,51.9,54.5],Yg=[2.3,7.65,13],Ag=i=>i.map(([e,t,n])=>rs(Kg[t],Yg[e],n)),Jg=[{nom:"Tout droit",txt:"Des files, des voitures courtes. On apprend.",sec:150,gain:1,traits:"files",plein:Ag([[0,0,1],[0,1,0],[0,3,2],[0,5,1],[1,0,0],[1,3,1],[1,5,0],[2,0,2],[2,5,0]]),places:[...Ag([[0,2,0],[0,4,2],[1,1,1],[1,4,0]]),rs(Kg[2],Yg[1],3,{luxe:1})]},{nom:"En \xE9pi",txt:"Les places sont en biais, des deux c\xF4t\xE9s.",sec:170,gain:1.2,traits:"epi",plein:[Er(4,0),Er(7.9,1),Er(15.7,2),Er(23.5,0),Ai(4,2),Ai(11.8,0),Ai(15.7,1),Ai(23.5,2)],places:[Er(11.8,0),Ai(7.9,2),Er(19.6,1),Ai(19.6,3,{luxe:1}),Er(27.4,2)]},{nom:"Marche arri\xE8re",txt:"Cr\xE9neaux et bataille, au milieu des piliers.",sec:230,gain:1.45,traits:"arriere",piliers:[[50.3,9],[50.3,20],[50.3,31]],plein:[Qn(3.2,0),Qn(6,2),Qn(11.6,1),Qn(17.2,0),ac(3.4,2),ac(17.5,1),ac(31.7,0)],places:[Qn(8.8,0),ac(10.8,0),Qn(14.4,2),ac(25,3,{luxe:1}),Qn(20,1)]},{nom:"Gros gabarits",txt:"Fourgon, camping-car et remorque. Le fourgon n\u2019a pas de radar.",sec:250,gain:1.7,traits:"large",plein:[rs(43.2,3,2),rs(49,3,1),Qn(16.9,0),Qn(23.3,2)],places:[rs(46.1,3.4,4),rs(52,4.3,5),rs(55.2,3,1,{rem:1}),Qn(20.1,4),rs(52,13.4,3,{luxe:1})]},{nom:"Cale pleine",txt:"Tout \xE0 la fois, et le ferry n\u2019attend personne.",sec:290,gain:2.1,traits:"mixte",plein:[Qn(3.2,1),Qn(6,0),Qn(11.6,2),lf(17.4,0),lf(30.4,1),Ai(4,0),Ai(11.8,2),Ai(15.7,0),Ai(23.5,1)],places:[Qn(8.8,2),Ai(7.9,1),lf(23.7,0),Ai(19.6,3,{luxe:1}),rs(46.6,3.1,1,{rem:1}),rs(49.9,4.4,5)]}],h1=`<div id="ecart" hidden></div>
<div id="volant"><svg id="jante" viewBox="0 0 200 200"><defs>
 <linearGradient id="cuir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a30"/><stop offset=".45" stop-color="#2a201b"/><stop offset="1" stop-color="#17110e"/></linearGradient>
 <linearGradient id="alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ede0"/><stop offset=".5" stop-color="#b8afa0"/><stop offset="1" stop-color="#7d7467"/></linearGradient></defs>
 <path d="M30 84Q62 82 78 92L78 112Q58 116 33 122Z M170 84Q138 82 122 92L122 112Q142 116 167 122Z M88 122L112 122Q112 150 118 176L82 176Q88 150 88 122Z" fill="url(#alu)" stroke="#3a2f27" stroke-width="1.5"/>
 <circle cx="100" cy="100" r="82" fill="none" stroke="#0f0b09" stroke-width="27"/><circle cx="100" cy="100" r="82" fill="none" stroke="url(#cuir)" stroke-width="23"/>
 <path d="M20 118A82 82 0 0 1 20 82 M180 82A82 82 0 0 1 180 118" fill="none" stroke="#5b4636" stroke-width="23"/><circle cx="100" cy="100" r="73" fill="none" stroke="#d9b98c" stroke-width="1.6" stroke-dasharray="5 4"/>
 <path d="M42.5 34A88 88 0 0 1 157.5 34" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/><path d="M93 7.5h14v21h-14z" fill="#d9421f"/></svg>
 <div id="compteur"><b>0</b><small>km/h</small><i>D</i></div></div>
<button id="ar" class="pedale" aria-label="Freiner, puis reculer"><span><i></i></span><em>Frein<br>Recul</em></button>
<button id="av" class="pedale" aria-label="Acc\xE9l\xE9rer"><span><i></i></span><em>Gaz</em></button>`,Eg={av:["Avance","M12 19V5M6 11l6-6 6 6"],ar:["Recule","M12 5v14M6 13l6 6 6-6"],ga:["Braque \xE0 gauche","M19 19v-6a5 5 0 0 0-5-5H5M10 3L5 8l5 5"],dr:["Braque \xE0 droite","M5 19v-6a5 5 0 0 1 5-5h9M14 3l5 5-5 5"],do:["Doucement","M5 12h14M8 8h8M8 16h8"],st:["Stop","M6 6l12 12M18 6L6 18"]};function d1(i){let e={};i.m.o.traverse(u=>{u.isBone&&(e[u.name.replace(/[ _]/g,"")]=u)});let t=new L,n=new L,s=new Dt,r=new Dt,a=new Dt,o=(u,d,h,f)=>{let p=e[u],b=e[d];!p||!b||(p.updateWorldMatrix(!0,!1),b.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(b.matrixWorld).sub(t).normalize(),s.setFromUnitVectors(n,h),p.getWorldQuaternion(r),r.premultiply(s),p.parent.getWorldQuaternion(a).invert(),r.premultiply(a),p.quaternion.slerp(r,f))},c=(u,d,h,f)=>new L(Math.cos(u)*d+Math.sin(u)*f,h,-Math.sin(u)*d+Math.cos(u)*f).normalize(),l=0;return(u,d,h)=>{if(l+=((d?1:0)-l)*Math.min(1,u*8),!d||l<.02)return;let f=zi.value,p=Math.sin(f*7),b=(m,g,v)=>{let y=m>0?"L":"R";o("Bip01"+y+"UpperArm","Bip01"+y+"Forearm",c(h,m*g[0],g[1],g[2]),l),o("Bip01"+y+"Forearm","Bip01"+y+"Hand",c(h,m*v[0],v[1],v[2]),l)};if(d==="av")for(let m of[-1,1])b(m,[.55,-.25,.75],[.15,.75+.35*p,.25-.55*p]);else if(d==="ar")for(let m of[-1,1])b(m,[.5,-.1,.7],[.1,.25+.35*p,.9+.2*p]);else if(d==="ga"||d==="dr"){let m=d==="dr"?1:-1;b(m,[1,.08,.12],[1,.1,.12]),b(-m,[.5,-.1,.75],[-.25-.45*p,.55,.55])}else if(d==="do")for(let m of[-1,1])b(m,[.75,-.55,.45],[.55,-.05+.28*p,.75]);else for(let m of[-1,1])b(m,[.45,.75,.35],[-.75,.75,.25])}}gc.roro=()=>{let i=Jg[wn.roro],e=2.45,t={niveau:wn.roro,duree:i.sec},n=["#b9c0c6","#1d2a3a","#f1f0ea","#8c1f22","#2d5f86","#3c4a43","#c9862e","#5c5f63"],s=["#c21a16","#e2a90e","#16181c"],r=[],a=[],o=null,c=0,l=0,u=0,d=0,h=0,f=null,p=0,b=0,m=0,g=0,v=null,y,M=0,T=0,S=0,x=0,w=0,I=1,R=[],F=0,B=0,U=0,V=0,$=0,O=null,P=null,W=null,K=0,j="roule",Q=null,fe=null,Ne=0,ee=0,de=[0,0],ue=null,me="l1",ge=0,Le=0,Se=[],ye=null,De=D=>D<49.9?e:D>58.6?rt:e+(rt-e)*(D-49.9)/8.7,We=(D,re)=>re?Ua(s):D>=4?Ua(["#f3efe6","#dfe3e4","#e9e2d2"]):Ua(n),Je=(D,re)=>{let A=ei[D.t],_=Qt("auto"+D.t,null,re);return _.position.set(D.x,e,D.z),_.rotation.y=D.c,Ve.add(_),{o:_,t:D.t,x:D.x,z:D.z,c:D.c,l:A.L/2,w:A.W/2}},kt=D=>{let re=Math.sin(D.c),A=Math.cos(D.c);return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([_,N])=>[D.x+re*_*D.l+A*N*D.w,D.z+A*_*D.l-re*N*D.w])},zt=(D,re)=>{let A=-1e9;for(let[_,N]of[[D,re],[re,D]])for(let q=0;q<2;q++){let H=_[q],X=_[q+1],te=X[1]-H[1],G=H[0]-X[0],J=Math.hypot(te,G);te/=J,G/=J;let ae=1e9,xe=-1e9,C=1e9,se=-1e9;for(let oe of _){let le=oe[0]*te+oe[1]*G;ae=Math.min(ae,le),xe=Math.max(xe,le)}for(let oe of N){let le=oe[0]*te+oe[1]*G;C=Math.min(C,le),se=Math.max(se,le)}A=Math.max(A,C-xe,ae-se)}return A},Yt=(D,re)=>re<50?D<38.35||D>57.65||re<-1.9:D<39.5||D>56.5||re>81,vt=()=>({x:o.R.x,z:o.R.z,c:o.R.c,l:2.12,w:.98}),Tn=()=>{let D=[o];o.R&&D.push(vt());for(let re of D){let A=kt(re);if(A.some(([_,N])=>Yt(_,N)))return!0;for(let _ of r)if(_!==o&&Math.hypot(_.x-re.x,_.z-re.z)<_.l+re.l+2.6&&zt(A,kt(_))<0)return!0}return!1},Lt=()=>{let D=Math.sin(o.c),re=Math.cos(o.c),A=o.x-D*(o.l+.12),_=o.z-re*(o.l+.12);o.R.bx=A,o.R.bz=_,o.R.x=A-Math.sin(o.R.c)*2.72,o.R.z=_-Math.cos(o.R.c)*2.72},yn=(D,re)=>{let A=ei[D],_=new ot,N=Qt("nue"+D,null,re),q=ni.feu.clone();q.onBeforeCompile=ni.feu.onBeforeCompile,q.customProgramCacheKey=ni.feu.customProgramCacheKey,N.children.forEach(X=>{X.material===ni.feu&&(X.material=q)}),_.add(N),_.userData={caisse:N,f:q},R=[];let H=A.r/[.325,.345,.345][A.k];for(let X of[-1,1])for(let te of[-1,1]){let G=new ot,J=Qt("roue"+A.k),ae=new ot;J.scale.setScalar(H),ae.add(J),X<0&&(ae.rotation.y=Ct),G.add(ae),G.position.set(X*([1.78,1.9,1.86,1.96,2.04,2.1][D]/2-.115),A.r,te*A.E/2+A.D),_.add(G),R.push({p:G,q:J,av:te>0,s:X})}return _},ln=()=>{let D=ei[o.t],re=D.E/2-D.D;return[o.x-Math.sin(o.c)*re,o.z-Math.cos(o.c)*re]},Ut=(D,re,A,_,N)=>{let[q,H]=ln(),X=Math.sin(A),te=Math.cos(A),G=(q-D)*X+(H-re)*te,J=D+X*(G+N*_),ae=re+te*(G+N*_),xe=Math.cos(o.c),C=-Math.sin(o.c),se=(J-q)*xe+(ae-H)*C,oe=(J-q)**2+(ae-H)**2;return{a:G,w:ht(-Math.atan(2*se/oe*ei[o.t].E)/ei[o.t].b,-1,1)}},z=()=>{let D=ei[o.t],re=D.E/2-D.D,A=Math.sin(v.c),_=Math.cos(v.c),N=v.x-A*re,q=v.z-_*re,[H,X]=ln(),te=D.E/Math.tan(D.b*.9),G=sn(o.c,v.c);if(o.fuite){let oe=o.fuite,le=Math.hypot(o.x-oe.x,o.z-oe.z),pe=v.ar?1.9:2.8;if(le>pe)o.fuite=null,v.ar&&(me=v.cre?"l4":"l3");else return{g:-oe.s,w:oe.s>0?Ut(Math.abs(v.c-Ct)<.01&&!v.ar?v.x:v.xa,0,Ct,-1,3.4).w*.8:0,reste:Math.max(.6,pe-le)}}if(!v.ar){if(Math.abs(v.c-Ct)<.01){let pe=Ut(N,q,Ct,1,ht((X-q)*.45,3,6.5)),ve=-pe.a;return{g:ve>.06?1:ve<-.3?-1:0,w:pe.w,reste:ve}}if(me==="l1"){let pe=(v.xa-N)/A,ve=q+_*pe,Ee=te*Math.tan(Math.abs(sn(Ct,v.c))/2);return X-ve<Ee+.35&&(me="l2"),{g:1,w:Ut(v.xa,0,Ct,1,4.5).w,reste:9,freine:X-ve-Ee<3.2}}let oe=Ut(N,q,v.c,1,2.9),le=-oe.a;return me==="l3"?(le>5.2&&Math.abs(G)<.2&&(me="l2"),{g:-1,w:Ut(N,q,v.c,-1,3.4).w,reste:9}):(le<.9&&(Math.abs(G)>.16||Math.hypot(H-N,X-q)>1.35)&&(me="l3"),{g:le>.06?1:le<-.3?-1:0,w:oe.w,reste:le,freine:Math.abs(G)>.25})}let J=Math.sign(v.x-v.xa);if(v.cre){let oe=Math.abs(v.xa-v.x),le=D.E/Math.tan(D.b*.92),pe=2*Math.sqrt(Math.max(.1,le*oe-oe*oe/4))+.25;if(me==="l1")return X<=q-pe&&(me="l2"),{g:1,w:Ut(v.xa,0,Ct,1,3.6).w,reste:X-(q-pe)+.4,freine:X-(q-pe)<1.6};if(me==="l4")return X<=q-pe*.8&&(me="l2"),{g:1,w:Ut(v.xa,0,Ct,1,3).w,reste:3};let ve=Math.abs(H-N),Ee=q-X;if(me==="l2"&&ve<=oe/2&&(me="l3"),me==="l2")return{g:-1,w:J*.92,reste:Math.max(Ee,1)};let he=sn(Ct,o.c)*-J;return Math.abs(sn(o.c,Ct))>.05?{g:Ee>-.2?-1:0,w:-J*.92,reste:Math.max(.5,Math.abs(Ee))}:(ve>.34&&Ee<.35&&(me="l4"),{g:Ee>.08?-1:Ee<-.08?1:0,w:ht(-(H-N)*(Ee>0?1:-1)*.4,-.5,.5),reste:Math.abs(Ee)})}let ae=te+.35;if(me==="l1")return X<=q-ae&&(me="l2"),{g:1,w:Ut(v.xa,0,Ct,1,3.6).w,reste:X-(q-ae)+.4,freine:X-(q-ae)<1.6};let xe=Ut(N,q,v.c,-1,3),C=xe.a,se=Math.abs((H-N)*Math.cos(v.c)-(X-q)*Math.sin(v.c));if(me==="l3"){let oe=Ut(N,q,v.c,1,2.6);return(C>3.4||se<.08&&Math.abs(G)<.05)&&(me="l2"),{g:1,w:oe.w,reste:3}}return C<1.1&&C>.3&&(se>.42||Math.abs(G)>.22)&&(me="l3"),{g:C>.06?-1:C<-.3?1:0,w:xe.w,reste:C}},An=()=>{if(!ue)return;let D=null,re=Math.sin(v.c),A=Math.cos(v.c);for(let _=2.6;_<7;_+=.55)for(let N=0;N<20;N++){let q=N/20*6.283,H=v.x+Math.sin(q)*_,X=v.z+Math.cos(q)*_;if(H<39||H>57||X<-1.2||X>46||[...r,{x:v.x,z:v.z,c:v.c,l:ei[v.t].L/2+.3,w:ei[v.t].W/2+.35}].some(ae=>{if(ae===o)return!1;let xe=Math.sin(ae.c),C=Math.cos(ae.c);return Math.abs((H-ae.x)*xe+(X-ae.z)*C)<ae.l+.55&&Math.abs((H-ae.x)*C-(X-ae.z)*xe)<ae.w+.5}))continue;let te=(H-v.x)*re+(X-v.z)*A,G=Math.abs((H-v.x)*A-(X-v.z)*re),J=Math.abs(_-4)*.5+Math.max(0,X-v.z)*.55;(Math.abs(v.c-Ct)>.01||v.ar)&&te<0==!v.ar&&G<1.9&&(J+=7),Math.abs(H-v.xa)<1.7&&X>v.z-(v.ar?7:0)&&(J+=5),(!D||J<D[0])&&(D=[J,H,X])}ue.x=D?D[1]:v.x+3,ue.z=D?D[2]:v.z-3,ue.fuite=0},Tt=()=>{if(o){let q={t:o.t,x:o.x,z:o.z,c:o.c},H=Je(q,o.col);Ve.remove(o.o),o.R&&(o.R.o.position.y=e,r.push({...vt(),o:o.R.o})),r[r.indexOf(o)]=H,o=null}if(c>=i.places.length){t.compte.tout=1,t.depart();return}v=i.places[c++];let D=v.t,re=ei[D],A=We(D,v.luxe),_=yn(D,A);Ve.add(_),o={o:_,t:D,col:A,x:48,z:v.rem?66:61+re.L/2-2,c:Ct,l:re.L/2,w:re.W/2,rayee:0},v.rem&&(o.R={o:Qt("rem"),c:Ct},Ve.add(o.R.o),Lt()),r.push(o),h=l=u=x=F=B=b=0,I=1,j="roule",me="l1",fe=null,ce("reprise").hidden=!0,de=[0,0],y.scale.set(re.W+.26,1,re.L+.34),y.position.set(v.x,e+.03,v.z),y.rotation.y=v.c,y.material.uniforms.lx.value=v.luxe?1:0,An();let N=D===5||v.rem?11:D===4?9.5:7.4;Lr.set(48,e+4.6,o.z+N),Dr.set(48,e,o.z-6),ce("radar-x").hidden=!re.aveugle,v.luxe?(wt("Voiture de luxe : pay\xE9e triple","top"),st.parfait()):v.rem?wt("Avec remorque !","top"):(D>=4||c===1&&wn.roro===0)&&wt(re.n,"top")},nt=(D,re)=>{for(let[A,_,N,q]of D){let H=new zn(re||.1,Math.hypot(N-A,q-_));H.rotateX(-Ct/2),H.rotateY(Math.atan2(N-A,q-_)),H.translate((A+N)/2,0,(_+q)/2);let X=new Uint8Array(16);for(let G=0;G<4;G++)X.set([232,226,210,230],G*4);H.setAttribute("color",new Rt(X,4,!0));let te=new Xe(H,ni.peint);te.position.y=e+.013,te.receiveShadow=!0,te.renderOrder=1,Ve.add(te),a.push(te)}},_e=D=>{let re=ei[D.t],A=Math.max(re.L/2+.35,D.cre?3.35:0),_=D.c===Ct?1.3:D.t===4?1.55:1.38,N=Math.sin(D.c),q=Math.cos(D.c),H=(ae,xe)=>[D.x+N*ae*A+q*xe*_,D.z+q*ae*A-N*xe*_],X=H(1,1),te=H(1,-1),G=H(-1,-1),J=H(-1,1);return D.cre?[[...X,...J],[...X,...te],[...J,...G]]:[[...X,...J],[...te,...G]]};t.essai=(D,re,A)=>{f=-1,l=D,d=re,x=A},t.voir=()=>({x:o&&o.x,z:o&&o.z,c:o&&o.c,v:h,garees:m,phase:j,plan:me,g:o&&j==="roule"?z():null,place:v,sg:Q&&Q.n,rc:o&&o.R&&o.R.c,ray:t.compte.rayures||0,ordre:fe,pl:ue&&[ue.x,ue.z]}),Object.assign(t,{debut(){gt.o.visible=!1,document.body.classList.add("sombre"),Uu.intensity=2.3;let D=new zn(1,1);D.rotateX(-Ct/2),y=new Xe(D,new on({transparent:!0,depthWrite:!1,uniforms:{t:zi,ok:{value:0},lx:{value:0}},vertexShader:"varying vec2 u;void main(){u=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t,ok,lx;void main(){vec2 d=min(u,1.-u)*vec2(1.9,4.4);float b=1.-smoothstep(.05,.075,min(d.x,d.y));float f=.16+.07*sin(t*4.);float y=fract(u.y*3.-t*.7),x=abs(u.x-.5);float c=smoothstep(.03,.0,abs(y-.62+x*1.1)-.09)*step(x,.3)*.42;vec3 v=mix(mix(vec3(.22,1.25,.50),vec3(1.7,1.15,.25),lx),vec3(.5,2.,.7),ok);gl_FragColor=vec4(v,max(b*.95,f+c));}"})),Ve.add(y);for(let X of i.plein)r.push(Je({...X,x:X.x+ti(-.05,.05),z:X.z+ti(-.05,.05),c:X.c+ti(-.015,.015)},We(X.t)));i.traits==="files"?nt([40.2,42.8,45.4,48,50.6,53.2,55.8].map(X=>[X,-1,X,48])):nt([...i.plein,...i.places].flatMap(_e));for(let[X,te]of i.piliers||[]){let G=new ot,J=new Xe(new li(.24,.24,5,28),new Nt({color:"#e4e0d4",roughness:.6}));J.position.y=2.5,G.add(J);for(let ae=0;ae<6;ae++){let xe=new Xe(new li(.247,.247,.2,28,1,!0),new Nt({color:ae%2?"#1b1c1e":"#e0b02c",roughness:.6}));xe.position.y=.1+ae*.2,G.add(xe)}G.position.set(X,e,te),Ve.add(G),a.push(G),r.push({o:G,x:X,z:te,c:0,l:.23,w:.23})}for(let X of[-1,1]){let te=new Xe(new Oi(.16,14,10),new ci({color:"#3a2008"}));te.position.set(48+X*10.4,e+4.6,50.4),Ve.add(te),Se.push(te),a.push(te)}let re=pc.find(X=>X.poste.id==="verrous")||pc[0];re&&(ue={g:re,bras:re.bras=re.bras||d1(re),x:0,z:0,ox:re.m.o.position.clone(),cap:0,fuite:0}),ce("outils").innerHTML=h1+'<div id="ordre" hidden><svg viewBox="0 0 24 24"><path/></svg><b></b></div><div id="radar-x" hidden>Sans radar</div><button id="reprise" hidden>Reprendre la man\u0153uvre <small>\u22128 s</small></button><div id="sangle" hidden><b>Sangle la roue</b><span><i></i><i></i><i></i></span></div>',ce("reprise").onclick=()=>{if(!o||j!=="roule")return;Ir();let X=o.R?17:13;o.x=v.xa,o.c=Ct;for(let te=ht(v.z+X,14,47);te<=49&&(o.z=te,o.R&&(o.R.c=Ct,Lt()),!!Tn());te+=.5);h=l=u=d=0,f=null,me="l1",o.fuite=null,o.rx=void 0,b=0,t.reste=Math.max(1,t.reste-8),ce("reprise").hidden=!0,st.ok(),Mt(15)};for(let[X,te]of[["av",1],["ar",-1]]){let G=ce(X),J=ae=>{let xe=G.getBoundingClientRect();x=ht(1-(ae.clientY-xe.top-xe.height*.12)/(xe.height*.76),.3,1),G.style.setProperty("--f",x)};G.onpointerdown=ae=>{ae.preventDefault(),Ir();try{G.setPointerCapture(ae.pointerId)}catch{}d=te,G.classList.add("on"),J(ae),Mt(8)},G.onpointermove=ae=>{d===te&&J(ae)},G.onpointerup=G.onpointercancel=G.onlostpointercapture=()=>{d===te&&(d=0),G.classList.remove("on"),G.style.setProperty("--f",0)}}let A=22,_=new yt;_.setAttribute("position",new Rt(new Float32Array(A*4*3),3));let N=new Float32Array(A*4),q=[];for(let X=0;X<2;X++)for(let te=0;te<A;te++){let G=(X*A+te)*2;N[G]=N[G+1]=te/(A-1),te<A-1&&q.push(G,G+1,G+2,G+1,G+3,G+2)}_.setAttribute("f",new Rt(N,1)),_.setIndex(q),O=new Xe(_,new on({transparent:!0,depthWrite:!1,side:Wt,uniforms:{c:{value:new Pe(1.5,1.1,.35)},k:{value:0}},vertexShader:"attribute float f;varying float v;void main(){v=f;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c,k*(1.-v)*.85);}"})),O.frustumCulled=!1,O.renderOrder=3,Ve.add(O);let H=new zn(1,1);H.rotateX(-Ct/2),P=new Xe(H,new on({transparent:!0,depthWrite:!1,uniforms:{d:{value:new ft(9,9,9,9)},b:{value:new Me(1,2)},e:{value:new Me(1,1)}},vertexShader:"varying vec2 p;uniform vec2 e;void main(){p=vec2(position.x,position.z)*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec4 d;uniform vec2 b;void main(){vec2 q=abs(p)-b+.35;float s=length(max(q,0.))+min(max(q.x,q.y),0.)-.35;float av=abs(p.y)-b.y,la=abs(p.x)-b.x;float D=av>la?(p.y>0.?d.x:d.y):(p.x>0.?d.z:d.w);
          float bord=av>la?1.-smoothstep(b.x*.70,b.x*.98,abs(p.x)):1.-smoothstep(b.y*.74,b.y*.96,abs(p.y));float n=0.;for(int i=0;i<3;i++){float r=.13+float(i)*.17;float vis=smoothstep(r+.55,r+.30,D);n=max(n,(1.-smoothstep(.035,.055,abs(s-r)))*vis*(1.-float(i)*.22));}
          vec3 c=D<.18?vec3(2.2,.22,.10):D<.45?vec3(1.9,1.05,.18):vec3(.35,1.35,.55);gl_FragColor=vec4(c,n*bord);}`})),P.renderOrder=3,Ve.add(P),Tt()},bas(D,re,A){if(j==="sangle"){Q&&!Q.id&&(Q.id=A,Q.y=re,Q.f=0);return}if(j!=="roule"||f!==null||D>innerWidth*.62)return;f=A;let _=ce("volant").getBoundingClientRect(),N=_.x+_.width/2,q=_.y+_.height/2,H=Math.hypot(D-N,re-q);W={cx:N,cy:q,x:D,y:re,t:performance.now(),moyeu:H<_.width*.17,tour:H>=_.width*.17&&H<_.width*.72},p=D-l*78,ce("volant").classList.add("on"),Mt(6)},bouge(D,re,A){if(j==="sangle"){if(Q&&A===Q.id&&Q.n<3){let q=re-Q.y;q<0&&(Q.y=re);let H=ht(q/90,0,1);if(Math.floor(H*4)>Math.floor(Q.f*4)&&(st.cran(),Mt(6)),Q.f=H,H>=1&&(Q.n++,Q.y=re,Q.f=0,ce("sangle").lastElementChild.children[Q.n-1].className="on",st.clac(),Mt(25),Q.n===3)){let X=Q.t<2.6;t.compte.sangles=(t.compte.sangles||0)+1,X&&(t.compte.vites=(t.compte.vites||0)+1),wt(X?"Sangl\xE9e d\u2019un trait !":"Sangl\xE9e",X?"top":"bien"),Q.fin=.5}}return}if(A!==f)return;let _=W;_.tour?l=ht(l+sn(Math.atan2(_.y-_.cy,_.x-_.cx),Math.atan2(re-_.cy,D-_.cx))/1.75,-1,1):(!_.moyeu||Math.hypot(D-_.x,re-_.y)>12)&&(_.moyeu&&(_.moyeu=!1,p=D-l*78),l=ht((D-p)/78,-1,1)),(_.tour||!_.moyeu)&&(_.x=D,_.y=re);let N=Math.round(l*7);N!==_.c&&(_.c!==void 0&&Mt(N===0?14:4),_.c=N)},haut(D){if(j==="sangle"){Q&&D===Q.id&&(Q.id=null,Q.f=0);return}D===f&&(f=null,ce("volant").classList.remove("on"),W.moyeu&&performance.now()-W.t<350&&(Kt(392,.34,.16,"sawtooth"),Kt(494,.34,.13,"sawtooth"),Mt(30),++K%4===3&&wt(Ua(["Nadia : \xAB On t\u2019a entendu ! \xBB","Nadia : \xAB Tu te crois sur le Prado ? \xBB","Nadia : \xAB Encore un, et tu rentres \xE0 pied. \xBB"]))))},depart(){j!=="depart"&&(j="depart",Le=0,d=0,f=null,Is(null),t.reste=Math.max(t.reste,.5),t.gele=t.reste,ce("outils").classList.add("cache"),wt(t.compte.tout?"Cale pleine !":"Trop tard, le ferry part","top"),st.sirene(),Kt(110,1.6,.3,"sawtooth"),Kt(82,1.6,.3,"sawtooth"))},sangler(){j="sangle",Is(null);let D=Math.sin(o.c),re=Math.cos(o.c),A=we=>{let be=0;for(;be<4;be+=.2){let Ie=o.x+re*we*(o.w+.3+be)+D*o.l*.55,_t=o.z-D*we*(o.w+.3+be)+re*o.l*.55;if(Yt(Ie,_t)||r.some(At=>At!==o&&Math.abs((Ie-At.x)*Math.sin(At.c)+(_t-At.z)*Math.cos(At.c))<At.l+.1&&Math.abs((Ie-At.x)*Math.cos(At.c)-(_t-At.z)*Math.sin(At.c))<At.w+.1))break}return be},_=A(1)>=A(-1)?1:-1,N=ei[o.t],q=R.find(we=>we.av&&we.s===_),H=new ot,X=new Nt({color:"#e0701c",roughness:.75,side:Wt}),te=[],G=N.r+.012,J=.055,ae=[],xe=.62,C=.02;ae.push([-xe,C]);for(let we=0;we<=14;we++){let be=Ct-.55-(Ct-1.1)*we/14;ae.push([Math.cos(be)*G,N.r+Math.sin(be)*G])}ae.push([xe,C]);let se=[],oe=[];ae.forEach(([we,be],Ie)=>{se.push(-J,be,we,J,be,we),Ie&&oe.push(Ie*2-2,Ie*2-1,Ie*2,Ie*2-1,Ie*2+1,Ie*2)});let le=new yt;le.setAttribute("position",new et(se,3)),le.setIndex(oe),le.computeVertexNormals();let pe=new Xe(le,X);pe.castShadow=!0,H.add(pe);let ve=(we,be,Ie,_t,At)=>{let mi=new Xe(we,new Nt({color:be,roughness:.35,metalness:.5}));return mi.position.set(Ie,_t,At),mi.castShadow=!0,mi};for(let we of[-xe,xe])H.add(ve(new gr(.05,.012,8,20),"#c9ccce",0,.03,we));let Ee=new ot;Ee.position.set(0,.24,.485),Ee.rotation.x=.42,Ee.add(ve(new kn(.13,.05,.16),"#8d9194",0,0,0));let he=new ot;he.add(ve(new kn(.12,.022,.24),"#c9ccce",0,.02,.12),ve(new li(.018,.018,.13,10).rotateZ(Ct/2),"#1a1b1d",0,.02,.24)),Ee.add(he),H.add(Ee);let ze=_*([1.78,1.9,1.86,1.96,2.04,2.1][o.t]/2-.115);H.position.set(ze,0,N.E/2+N.D),o.o.add(H),q.p.rotation.y=0,Q={n:0,f:0,t:0,cote:_,lev:he,mm:pe,x:o.x+re*ze+D*N.E/2,z:o.z-D*ze+re*N.E/2,id:null,fin:0,caches:[]};{let we=Q.x+re*_*1.75+D*1,be=Q.z-D*_*1.75+re*1;for(let Ie of r)if(!(Ie===o||!Ie.o))for(let _t=0;_t<=10;_t++){let At=.25+_t*.085,mi=ss(Q.x,we,At),Gi=ss(Q.z,be,At);if(Math.abs((mi-Ie.x)*Math.sin(Ie.c)+(Gi-Ie.z)*Math.cos(Ie.c))<Ie.l+.45&&Math.abs((mi-Ie.x)*Math.cos(Ie.c)-(Gi-Ie.z)*Math.sin(Ie.c))<Ie.w+.45){Ie.o.visible=!1,Q.caches.push(Ie);break}}}ce("sangle").hidden=!1,[...ce("sangle").lastElementChild.children].forEach(we=>we.className=""),ce("outils").classList.add("attache")},pas(D){for(let[He,tt]of Se.entries()){let $e=(t.reste<30||j==="depart")&&Math.sin(zi.value*9+He*3.1)>0;tt.material.color.setRGB($e?6:.12,$e?2.4:.06,$e?.3:.02)}t.reste<30&&!ge&&j!=="depart"&&(ge=1,wt("D\xE9part dans 30 secondes !","mal"),st.sirene(),Kt(110,1.1,.25,"sawtooth"),document.body.classList.add("depart")),t.reste<10&&ge===1&&(ge=2,st.sirene());let re=innerWidth>innerHeight;if(j==="depart"){t.reste=t.gele,Le+=D,dc.rotation.x=-pi(.3,3,Le)*1.42,bt.set(47,e+2.2,48),$t.set(re?37:39,rt+4.2,re?72:78),Le<D*1.5&&(Lr.set(41,rt+3.4,74),Dr.copy(bt)),za($t.clone(),bt,D,2),cs(48,62),ce("ecart").hidden=!0,Le>3.4&&Nr();return}if(j==="sangle"){Q.t+=D,Q.lev.rotation.x=-1.1+Q.f*1.25,Q.mm.scale.set(1,1,1-.012*Q.n);let He=Math.sin(o.c),tt=Math.cos(o.c),$e=Q.cote;bt.set(Q.x,e+.22,Q.z),$t.set(Q.x+tt*$e*1.75+He*1,e+1.25,Q.z-He*$e*1.75+tt*1),re&&($t.y-=.2),za($t.clone(),bt,D,6),cs(48,o.z+8),o.o.userData.caisse.rotation.set(0,0,0),Q.fin&&(Q.fin-=D,Q.fin<=0&&(ce("sangle").hidden=!0,ce("outils").classList.remove("attache"),Q.caches.forEach(Gt=>Gt.o.visible=!0),Q=null,Tt())),Ot(D);return}let A=ei[o.t];f===null&&(l*=Math.exp(-D*(Math.abs(h)>.2?7:2.5))),u+=(l-u)*Math.min(1,D*9);let _=A.v*(o.R?.78:1),N=d>0?(o.z>50?_*1.12:_)*x:d<0?h>.08?0:-2.8*x:0,q=d<0&&h>.08?3+7*x:d===0?5.5:Math.sign(d)!==Math.sign(h)&&Math.abs(h)>.1?8:A.a;h+=ht(N-h,-q*D,q*D);let H={x:o.x,z:o.z,c:o.c};if(Math.abs(h)>.001){let He=-h/A.E*Math.tan(u*A.b/(1+(o.t===3?h*h*.014:0))),tt=A.E/2-A.D,$e=o.x-Math.sin(o.c)*tt,Gt=o.z-Math.cos(o.c)*tt,en=o.R&&o.R.c;o.c+=He*D;let Jt=$e+Math.sin(o.c)*h*D,Yn=Gt+Math.cos(o.c)*h*D;if(o.x=Jt+Math.sin(o.c)*tt,o.z=Yn+Math.cos(o.c)*tt,o.R){let fn=o.R.bx,En=o.R.bz;Lt();let gi=o.R.bx-fn,ii=o.R.bz-En;o.R.c+=(gi*Math.cos(o.R.c)-ii*Math.sin(o.R.c))/2.75;let cn=sn(o.R.c,o.c);Math.abs(cn)>1.05&&(o.R.c=o.c-Math.sign(cn)*1.05),Lt()}if(Tn()){Object.assign(o,H),o.R&&(o.R.c=en,Lt()),g<=0&&Math.abs(h)>.3&&!(o.rx!==void 0&&Math.hypot(o.x-o.rx,o.z-o.rz)<.8)&&(o.rx=o.x,o.rz=o.z,(t.mousse=t.mousse||0)<La(Vn.jeu,"retros")?(t.mousse++,wt("La mousse a tout pris","bien"),st.choc(),Mt(40),g=.8):(t.compte.rayures=(t.compte.rayures||0)+1,o.rayee++,t.suite=0,wt(v.luxe&&o.rayee===1?"Ray\xE9e ! Adieu la prime":Ua(["A\xEFe, la peinture !","\xC7a, c\u2019est une rayure","Doucement !"]),"mal"),st.choc(),Mt(120),g=.8));let fn=Math.sign(h);o.z<49&&(ce("reprise").hidden=!1),fn&&(!o.fuite||o.fuite.s!==fn)&&(o.fuite={s:fn,x:o.x,z:o.z}),h*=-.35}}g-=D,K=Math.max(0,K-D*.25),Is(Math.abs(h)*(o.t===3?1.5:o.t>3?.75:1)+(d>0?x*.7:0)),o.o.position.set(o.x,De(o.z),o.z),o.o.rotation.set(0,o.c,0);{let He=A.E/2,tt=De(o.z+Math.cos(o.c)*He),$e=De(o.z-Math.cos(o.c)*He);if(o.o.position.y=(tt+$e)/2,o.o.rotateX(-Math.atan2(tt-$e,He*2)),o.R){let Gt=De(o.R.bz),en=De(o.R.bz-Math.cos(o.R.c)*2.75);o.R.o.position.set(o.R.bx,Gt,o.R.bz),o.R.o.rotation.set(0,o.R.c,0),o.R.o.rotateX(-Math.atan2(Gt-en,2.75))}}{let He=(h-U)/Math.max(D,.001);U=h;let tt=o.t>3?1.5:o.t===3?.6:1;F+=(ht(-He*.0042*tt,-.035,.04)-F)*Math.min(1,D*7),B+=(ht(u*h*h*.0022*tt,-.04,.04)-B)*Math.min(1,D*6);let $e=o.o.userData;$e.caisse.rotation.set(F,0,B),$e.caisse.position.y=Math.abs(F)*.3+Math.sin(zi.value*38)*.0012;let Gt=d<0&&h>.05||d===0&&h>.3;w+=((Gt?1:0)-w)*Math.min(1,D*16),$e.f.emissiveIntensity=.05+w*2.1;for(let en of R)en.p.rotation.y=en.av?-u*A.b:0,en.q.rotation.x+=en.s*h*D/A.r}d<0&&h<=.08?I=-1:d>0&&h>=-.05&&(I=1),h<-.15?($-=D,$<=0&&($=.62,Kt(1050,.16,.035,"square"))):$=0;{let He=A.E,tt=O.geometry.attributes.position,$e=Math.tan(u*A.b)/He,Gt=22,en=He/2-A.D,Jt=o.x-Math.sin(o.c)*en,Yn=o.z-Math.cos(o.c)*en,fn=o.c,En=I>0?He+o.l*.5+3.4:o.l+2.2,gi=En/(Gt-1)*I;for(let cn=0;cn<Gt;cn++){let Xu=Math.cos(fn),ju=-Math.sin(fn),Ku=De(Yn)+.035;for(let er=0;er<2;er++){let E=er?1:-1,k=o.w*.94;for(let ne=0;ne<2;ne++){let Y=E*k+(ne-.5)*.075;tt.setXYZ((er*Gt+cn)*2+ne,Jt+Xu*Y,Ku,Yn+ju*Y)}}Jt+=Math.sin(fn)*gi,Yn+=Math.cos(fn)*gi,fn-=$e*gi}tt.needsUpdate=!0;let ii=O.material.uniforms;ii.k.value+=((Math.abs(u)>.03||Math.abs(h)<2.5||M>.3?1:.35)-ii.k.value)*Math.min(1,D*6),ii.c.value.setRGB(...I>0?[1.5,1.15,.4]:[1.7,.55,.22])}let X=Math.sin(o.c),te=Math.cos(o.c),G=o.x-v.x,J=o.z-v.z,ae=Math.abs(G*Math.sin(v.c)+J*Math.cos(v.c)),xe=Math.abs(G*Math.cos(v.c)-J*Math.sin(v.c)),C=Math.abs(sn(o.c,v.c)),se=v.cre?.75:v.rem?.6:.46,oe=.36,le=xe<oe&&ae<se&&C<.13&&(!o.R||Math.abs(sn(o.R.c,o.c))<.2);if(y.material.uniforms.ok.value=le?1:0,le&&Math.abs(h)<.08&&d===0){if(b+=D,b>.35){let He=xe/oe+ae/se+C/.13<1;m++,t.compte.garees=m,He?(t.suite++,t.compte.parfaits=(t.compte.parfaits||0)+1,wt(t.suite>1?"Au millim\xE8tre \xD7"+t.suite:"Au millim\xE8tre","top"),st.parfait()):(t.suite=0,wt("Gar\xE9e !","bien"),st.ok()),v.luxe&&(o.rayee?t.compte.luxeRatee=1:t.compte.luxe=1),de[1]>3&&de[0]/de[1]>.62&&(t.compte.suivis=(t.compte.suivis||0)+1),Mt(40),f=null,l=0,h=0,ce("volant").classList.remove("on"),ce("ordre").hidden=ce("reprise").hidden=!0,ce("ecart").hidden=!0,P.visible=O.visible=y.visible=!1,t.sangler();return}}else b=0;P.visible=!A.aveugle,O.visible=y.visible=!0;let pe=[9,9,9,9],ve=[[X,te,o.l],[-X,-te,o.l],[te,-X,o.w],[-te,X,o.w]];ve.forEach(([He,tt,$e],Gt)=>{let en=Gt<2?o.w*.8:o.l*.85,Jt=Gt<2?te:X,Yn=Gt<2?-X:te;for(let fn of[-1,0,1])for(let En=0;En<1.3;En+=.05){let gi=o.x+He*($e+En)+Jt*fn*en,ii=o.z+tt*($e+En)+Yn*fn*en;if(ii<50&&(gi<38.35||gi>57.65||ii<-1.9)||r.some(cn=>cn!==o&&Math.abs((gi-cn.x)*Math.sin(cn.c)+(ii-cn.z)*Math.cos(cn.c))<cn.l&&Math.abs((gi-cn.x)*Math.cos(cn.c)-(ii-cn.z)*Math.sin(cn.c))<cn.w)){pe[Gt]=Math.min(pe[Gt],En);break}}}),o.R&&(pe[1]=9);{let He=P.material.uniforms,tt=He.d.value;tt.set(...[tt.x,tt.y,tt.z,tt.w].map(($e,Gt)=>$e+(Math.min(pe[Gt],1.6)-$e)*Math.min(1,D*12))),He.b.value.set(o.w,o.l),He.e.value.set(o.w*2+1.4,o.l*2+1.4),P.scale.set(o.w*2+1.4,1,o.l*2+1.4),P.position.set(o.x,o.o.position.y+.045,o.z),P.rotation.y=o.c}let Ee=A.aveugle?9:Math.min(...pe),he=pe.indexOf(Ee),ze=ce("ecart");if(ze.hidden=Ee>.5||o.z>51,Ee<=.5){let[He,tt,$e]=ve[he],[Gt,en]=Wa(o.x+He*($e+.3),e+.35,o.z+tt*($e+.3));ze.style.transform=`translate(${ht(Gt,34,innerWidth-34)}px,${en}px) translate(-50%,-50%)`;let Jt=Math.round(Ee*100);ze.dataset.n!=Jt&&(ze.dataset.n=Jt,ze.textContent=Jt+" cm",ze.className=Jt<18?"r":"")}V-=D,Ee<.8&&o.z<50&&Math.abs(h)>.1&&V<=0&&(V=.09+Ee*.7,Kt(Ee<.18?1750:1450,.05,.045,"square"));{let He=z(),tt=He.w-u,$e=le||He.g===0?"st":Math.abs(tt)>.3&&Math.abs(He.w)>.22?He.w>0?"dr":"ga":He.reste<1.3||He.freine?"do":He.g>0?"av":"ar";if(He.g!==0&&Math.sign(He.g)!==I&&$e!=="st"&&($e=He.g>0?"av":"ar"),Ne+=D,$e!==fe&&(Ne>.55||$e==="st")){fe=$e,Ne=0,o.z<52&&($e==="st"?(Kt(2350,.5,.09,"square",2280),Pr(.45,.1,3200,3)):(Kt(2250,.09,.07,"square"),setTimeout(()=>Kt(2250,.09,.07,"square"),140)));let Jt=ce("ordre");Jt.className=$e==="st"?"st":$e==="do"?"do":"",Jt.firstElementChild.firstElementChild.setAttribute("d",Eg[$e][1]),Jt.lastElementChild.textContent=Eg[$e][0]}o.z<46&&Math.abs(h)>.15&&(de[1]+=D,Math.abs(tt)<.42&&(He.g===0||Math.sign(h)===He.g)&&(de[0]+=D));let en=ce("ordre");if(en.hidden=!ue||o.z>50,!en.hidden){let[Jt,Yn,fn]=Wa(ue.x,e+2.3,ue.z),En=fn&&Jt>-40&&Jt<innerWidth+40&&Yn>40&&Yn<innerHeight*.62;en.style.transform=En?`translate(${ht(Jt,92,innerWidth-92)}px,${ht(Yn,112,Math.max(112,re?innerHeight*.42:innerHeight*.6))}px) translate(-50%,-100%)`:`translate(${innerWidth/2}px,112px) translate(-50%,-50%)`}}Ot(D),ce("jante").style.transform=`rotate(${u*100}deg)`;{let He=Math.round(Math.abs(h)*3.6),tt=I>0?"D":"R",$e=ce("compteur");$e.dataset.v!==He+tt&&($e.dataset.v=He+tt,$e.firstElementChild.textContent=He,$e.lastElementChild.textContent=tt,$e.className=I>0?"":"ar")}let we=pi(9,3,Math.hypot(o.x-v.x,o.z-v.z));M+=(Math.max(we,I<0?.8:0)-M)*Math.min(1,D*2.5);let be=o.R?4.6:Math.max(0,A.L-4.7)*.95,Ie=ss(re?6.2:7.4,re?5.4:6.2,M)+be,_t=ss(3.4,4.4,M)+(o.t>3?.6:0),At=re?0:ss(-1.5,-1.1,M);T+=((I<0?1:0)-T)*Math.min(1,D*2.2),S+=((o.t>3?(o.x>48.5?-1:1)*1.5*(1-T):0)-S)*Math.min(1,D*2);let mi=ss(ss(3,1-be*.35,M),-2-be*.3,T);bt.set(o.x+X*mi+S*.35,e+.6+At*(1-T*.2),o.z+te*mi);let Gi=Ie+T*1.7,ls=o.x-X*Gi+S,Ns=o.z-te*Gi;if(Ns<50.6){let He=ls<38.9?(o.x-38.9)/Math.max(.01,o.x-ls):ls>57.1?(57.1-o.x)/Math.max(.01,ls-o.x):1;He<1&&(ls=ss(o.x,ls,He),Ns=ss(o.z,Ns,He)+(1-He)*Gi*.75)}$t.set(ls,Math.min(e+_t,Ns<50.6?e+4.3:99),Math.max(Ns,-1.4)),za($t.clone(),bt,D,4.5),cs(48,o.z+8)},etat:()=>m+" / "+i.places.length,ranger(){for(let D of r)Ve.remove(D.o);o&&o.R&&Ve.remove(o.R.o);for(let D of a)Ve.remove(D);Ve.remove(y,O,P),Uu.intensity=0,dc.rotation.x=0,gt.o.visible=!0,ce("outils").className="",ue&&ue.g.m.o.position.copy(ue.ox)},bilan(){let D=t.compte,re=i.gain,A=[[m+" v\xE9hicule"+(m>1?"s":"")+" gar\xE9"+(m>1?"s":""),Math.round(m*13*re)],[(D.parfaits||0)+" au millim\xE8tre",Math.round((D.parfaits||0)*5*re)],["Voiture de luxe intacte",D.luxe?Math.round(39*re):0],["Placeur bien suivi",(D.suivis||0)*4],[(D.sangles||0)+" roue"+((D.sangles||0)>1?"s":"")+" sangl\xE9e"+((D.sangles||0)>1?"s":""),(D.sangles||0)*3+(D.vites||0)*2]];return D.tout&&A.push(["Cale pleine, "+Math.floor(t.reste)+" s d\u2019avance",Math.round((12+Math.floor(t.reste*.18))*re)]),D.rayures&&A.push([D.rayures+" rayure"+(D.rayures>1?"s":""),-Math.min(D.rayures*7,Math.round(A.reduce((_,N)=>_+N[1],0)*.5))]),{vrai:m>0,lignes:A,etoiles:D.tout&&!(D.rayures>1)&&!D.luxeRatee?3:m>=i.places.length-1?2:m>=2?1:0,mot:D.luxeRatee?"La voiture de luxe est ray\xE9e : pas de prime.":D.tout?D.rayures?"Le client regardera la porti\xE8re gauche.":"Pas une trace. Nadia v\xE9rifie quand m\xEAme.":"Le ferry est parti sans le reste."}}});function Ot(D){if(!ue||!o)return;let re=ue.g.m.o,A=Math.hypot(o.x-ue.x,o.z-ue.z);ue.cap+=sn(ue.cap,Math.atan2(o.x-ue.x,o.z-ue.z))*Math.min(1,D*5);let _=kt(o);if(Math.min(..._.map(([q,H])=>Math.hypot(q-ue.x,H-ue.z)))<1.15){let q=Math.atan2(ue.x-o.x,ue.z-o.z),H=ue.x+Math.sin(q)*D*2.6,X=ue.z+Math.cos(q)*D*2.6;!Yt(H-.4,X)&&!Yt(H+.4,X-.4)&&!r.some(te=>te!==o&&Math.abs((H-te.x)*Math.sin(te.c)+(X-te.z)*Math.cos(te.c))<te.l+.35&&Math.abs((H-te.x)*Math.cos(te.c)-(X-te.z)*Math.sin(te.c))<te.w+.35)&&(ue.x=H,ue.z=X)}re.position.set(ue.x,e,ue.z),re.rotation.y=ue.cap,ue.g.m.mx.update(D),re.updateMatrixWorld(!0),ue.bras(D,j==="roule"&&o.z<56?fe:null,ue.cap)}return t};var $g=[{nom:"Premier levage",txt:"Pas de vent, de la place. On apprend \xE0 calmer la charge.",sec:170,gain:1,n:4,tol:.62,vent:0,piles:[1,2,1,0,1,2,1,2],cibles:[3,0,6,4]},{nom:"Au cordeau",txt:"La place se resserre : quelques centim\xE8tres, pas plus.",sec:180,gain:1.25,n:5,tol:.4,vent:0,piles:[2,1,2,1,0,2,1,2],cibles:[4,1,6,3,4]},{nom:"Le puits",txt:"Descends entre deux piles sans les toucher.",sec:200,gain:1.55,n:5,tol:.34,vent:.1,piles:[3,1,3,0,3,1,3,2],cibles:[3,1,5,3,7]},{nom:"Coup de vent",txt:"La rafale pousse la charge. Attends, puis pose.",sec:215,gain:1.85,n:6,tol:.36,vent:.62,piles:[2,1,3,1,0,2,1,2],cibles:[4,1,6,3,4,0]},{nom:"Le g\xE9ant",txt:"Tout \xE0 la fois. Le navire part \xE0 l\u2019heure.",sec:235,gain:2.25,n:7,tol:.3,vent:.55,piles:[3,0,3,1,3,0,2,3],cibles:[1,5,3,1,5,6,3]}],Sn=i=>15.5+(i-3.5)*2.52,hn=-10,ja=2.62,xf=8.5+ja,vf=["#9c3b2a","#2b5f86","#c77a2b","#3f7361","#d9d3c4","#7b2f3b","#b8a23a","#33576f"],_f=null;function f1(){let i=new ot,e=44,t=[];for(let a in Xa.ct){let o=new pr(Xa.ct[a],ni[a],e);o.castShadow=a!=="marques",o.receiveShadow=!0,o.frustumCulled=!1,(a==="marques"||a==="peint")&&(o.renderOrder=2),o.userData.t=a==="tole",i.add(o)}let n=new je,s=new Pe,r=new Pe(1,1,1);return Ve.add(i),_f={poser(a){t.length=0,t.push(...a);for(let o of i.children)t.forEach(([c,l,u],d)=>{o.setMatrixAt(d,n.makeTranslation(c,l,hn)),o.setColorAt(d,o.userData.t?s.set(u):r)}),o.count=t.length,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)},calme(){let a=[];[2,3,1,2,3,2,2,1].forEach((o,c)=>{for(let l=0;l<o;l++)a.push([Sn(c),xf+l*ja,vf[(c*3+l*5)%8]])}),this.poser(a)}}}gc.portique=()=>{let i=$g[wn.portique],e={niveau:wn.portique,duree:i.sec},t=Math.max(i.vent,It.mistral?.25+.3*It.force:0),n=[...i.piles],s=[],r=-14,a=rt+1.33,o=rt+31,c=0,l="",u=0,d=r,h=0,f=a,p=0,b=0,m=0,g=0,v=0,y=0,M=0,T=0,S=null,x="",w=0,I=0,R=null,F=null,B=[0,0],U=0,V=null,$=0,O=r,P=new ot,W=new Nt({color:"#23262a",roughness:.6}),K=Qt("camion");for(let Se of[-1,1])for(let ye of[-1,1]){let De=new Xe(new li(.035,.035,1,5),W);De.userData=[Se*.85,ye*.42],P.add(De)}let j=new ot;{let Se=new Xe(new kn(4,1,4.4),new Nt({color:"#d9a42c",roughness:.6})),ye=new Xe(new kn(2,2,1.8),new Nt({color:"#e9e4d6",roughness:.5}));ye.position.set(2.4,-1.4,-2.6),j.add(Se,ye)}let Q=Qt("pal"),fe=new Xe(new zn(1,1).rotateX(-Math.PI/2),new on({transparent:!0,depthWrite:!1,uniforms:{c:{value:new Pe},t:zi},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;uniform float t;void main(){vec2 p=(v-.5)*vec2(2.44,6.06),q=vec2(1.22,3.03)-abs(p);float b=min(q.x,q.y),a=smoothstep(.13,.09,b)+.20+.10*sin(t*4.);gl_FragColor=vec4(c,clamp(a,0.,1.)*.95);}"})),Ne=fe.clone();Ne.material=fe.material.clone(),Ne.material.uniforms.t={value:0},fe.scale.set(2.44,1,6.06),Ne.scale.set(2.44,1,6.06),fe.renderOrder=Ne.renderOrder=3;let ee=Se=>xf+n[Se]*ja,de=Se=>{let ye=Se<0?Math.abs(Se-r)<2.3?a:rt+.02:8.5,De=-1;for(let We=0;We<8;We++)Math.abs(Se-Sn(We))<2.36&&ee(We)>ye&&(ye=ee(We),De=We);return{h:ye,c:De}},ue=()=>_f.poser([...n.flatMap((Se,ye)=>Array.from({length:Se},(De,We)=>{let Je=s.find(kt=>kt[0]===ye&&kt[1]===We);return[Sn(ye)+(Je?Je[2]:0),xf+We*ja,Je?Je[3]:vf[(ye*3+We*5)%8]]}))]),me=()=>{x=vf[(c*3+e.niveau)%8],S&&Ve.remove(S),S=Qt("ct",x),Ve.add(S),T=i.cibles[c],l="tient",u=0,f=a,p=0,b=m=0,d=O=r,h=0,I=0,y=0,w=0,V=c===0&&e.niveau===0?0:null,st.clac(),Mt(25),c&&wt("Conteneur "+(c+1)+" sur "+i.n,"bien")};e.voir=()=>({phase:l,cx:d,x:O,y:f,vy:p,th:b,om:m,cible:T,xc:Sn(T),hc:ee(T),raf:y,k:c,heurts:w,fx:g,fy:v,vx:h}),e.essai=(Se,ye)=>{g=Se,v=ye,R=F=-1};let ge=()=>{ce("mx").style.setProperty("--p",g),ce("my").style.setProperty("--p",-v)};Object.assign(e,{debut(){gt.o.visible=!1,K.position.set(r,rt,hn),Ve.add(P,Q,fe,Ne,j,K),ue(),me(),ce("outils").innerHTML='<div id="pilote"><div class="man h" id="mx"><i></i><em>Chariot</em></div><div class="man v" id="my"><i></i><em>C\xE2ble</em></div></div><div id="vise" hidden><b></b></div><div id="raf" hidden><svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/></svg><span>Rafale</span></div><div id="consigne" hidden></div>',Lr.set(-6,24,24),Dr.set(r,rt+4,hn)},bas(Se,ye,De){l==="tient"&&(Se<innerWidth*.56?R===null&&(R=De,B[0]=Se,g=0):F===null&&(F=De,B[1]=ye,v=0),ge())},bouge(Se,ye,De){De===R?g=ht((Se-B[0])/62,-1,1):De===F&&(v=ht((B[1]-ye)/62,-1,1)),ge()},haut(Se){Se===R?(R=null,g=0):Se===F&&(F=null,v=0),ge()},pas(Se){u+=Se,I=Math.max(0,I-Se);let ye=innerWidth>innerHeight,De=ht((o-f)*.27,2.6,8);if(l==="tient"){let nt=(Math.abs(g)<.08?0:g*(.35+.65*Math.abs(g)))*7.2,_e=ht(nt-h,-6.2*Se,6.2*Se);h+=_e,d=ht(d+h*Se,-26,31.5),(d<=-26||d>=31.5)&&(h=0),t&&(M-=Se,M<=0&&(M=y>0?ti(3.5,6):ti(1.6,2.6),y=y>0?0:t*(Math.random()<.5?-1:1),y&&(Pr(1.6,.16,520,.8),Mt(12))));let Ot=y*1.05*Math.sin(Math.min(1,Math.max(0,M))*1.57);m+=(-9.8/De*Math.sin(b)-_e/Se/De*Math.cos(b)+Ot/De)*Se,m*=Math.exp(-Se*(.28+(Math.abs(g)<.08?.62:0))*(1+La(Vn.jeu,"manette"))),b=ht(b+m*Se,-.6,.6);let D=d+Math.sin(b)*De,re=(Math.abs(v)<.08?0:v*(.3+.7*Math.abs(v)))*6.4;p+=ht(re-p,-9*Se,9*Se);let A=Math.min(o-6,f+p*Se),_=D;for(let q=0;q<8;q++){let H=_-Sn(q);if(A<ee(q)-.06&&Math.abs(H)<2.44){if(f>=ee(q)-.06)continue;let X=Math.sign(H)||1;Math.abs(m*De+h)>.7&&I<=0&&(w++,e.compte.chocs=(e.compte.chocs||0)+1,I=.9,wt("\xC7a touche !","mal"),st.choc(),Mt(110)),_=Sn(q)+X*2.45,b=ht(Math.asin(ht((_-d)/De,-.6,.6)),-.6,.6),m*=-.25,h*X<0&&(h*=.2)}}_>0&&_<4.2&&A<9.6&&f<9.6&&(_=O,d=O-Math.sin(b)*De,h=0);let N=de(_);if(A<=N.h){A=N.h;let q=-p;if(p<0){let H=Math.abs(_-Sn(T));N.h>a+1&&Math.abs(N.h-ee(T))<.02&&H<i.tol+.12?H<=i.tol&&q<3.4?Le(_,H,q):I<=0&&(I=.8,wt(q>=3.4?"Trop vite !":"Pas encore dans l\u2019axe","mal"),st.rate(),Mt(60),q>=3.4&&(e.compte.chocs=(e.compte.chocs||0)+1,A+=.35)):_>4&&I<=0&&(I=1.1,wt("Pas ici","mal"),st.rate()),q>2.6&&_<0&&I<=0&&(I=.8,st.choc())}l==="tient"&&(p=Math.max(0,p)*.2)}O=_,l==="tient"&&(f=A),Is((Math.abs(h)+Math.abs(p))*.35)}else if(l==="pose"){if(u>.35){let nt=pi(.35,2.1,u);f=$+Math.sin(Math.min(1,nt*1.15)*1.57)*(o-10-$)}if(u>1.5){let nt=pi(1.5,3.1,u);d=O=Sn(T)+(r-Sn(T))*nt,f=(o-10)*(1-nt)+a*nt,c<i.n&&!e.camion&&(e.camion=1)}if(u>3.15){if(e.camion=0,c>=i.n){e.compte.tout=1,Nr();return}me()}}let We=l==="tient",Je=(We||u>1.5,f+2.62);S&&(S.visible=We,S.position.set(O,f,hn),S.rotation.z=We?-b*.35:0,S.rotation.y=Math.sin(u*.7)*.012),Q.position.set(O,Je,hn),Q.rotation.z=We?-b*.35:0,j.position.set(d,rt+33.6,hn);let kt=rt+33.1,zt=Je+1.65;for(let nt of P.children){let[_e,Ot]=nt.userData,D=new L(d+_e,kt,hn+Ot),re=new L(O+_e,zt,hn+Ot),A=D.clone().sub(re);nt.scale.y=A.length(),nt.position.copy(D).add(re).multiplyScalar(.5),nt.quaternion.setFromUnitVectors(new L(0,1,0),A.normalize())}let Yt=O-Sn(T),vt=Math.abs(Yt)<i.tol,Tn=de(O);fe.visible=We,fe.position.set(Sn(T),ee(T)+.05,hn),fe.material.uniforms.c.value.set(vt?"#7ed465":"#ffb02e"),Ne.visible=We&&f-Tn.h>.4,Ne.position.set(O,Tn.h+.07,hn),Ne.material.uniforms.c.value.set(vt?"#7ed465":"#fff6e6");let Lt=ce("vise");if(Lt.hidden=!(We&&Math.abs(Yt)<3.2&&O>3),!Lt.hidden){let[nt,_e]=Wa(O,f-.25,hn+3);Lt.style.transform=`translate(${ht(nt,60,innerWidth-60)}px,${ht(_e+26,120,innerHeight*.7)}px) translate(-50%,0)`,Lt.className=vt?"ok":"",Lt.firstElementChild.textContent=vt?"Dans l\u2019axe":(Yt>0?"\u2039 ":"")+Math.round(Math.abs(Yt)*100)+" cm"+(Yt<0?" \u203A":"")}ce("raf").hidden=!(y&&We),y&&ce("raf").classList.toggle("g",y<0);let yn=["L\xE8ve le c\xE2ble avec le pouce droit","Glisse le pouce gauche vers la droite","L\xE2che tout : la charge se calme","Descends doucement sur la place"],ln=ce("consigne");V!==null&&(V===0&&f>19?V=1:V===1&&O>Sn(T)-4?V=2:V===2&&Math.abs(b)<.05&&Math.abs(m)<.08&&Math.abs(Yt)<1.2&&(V=3)),ln.hidden=V===null||!We,!ln.hidden&&ln.textContent!==yn[V]&&(ln.textContent=yn[V]);let Ut=pi(12,2,Math.abs(O-Sn(T))),z=O>1?Math.max(de(O).h,ee(T)*Ut):rt+1,An=f*.62+z*.38+1.2,Tt=(ye?1.02:1)*ss(23,17.5,Ut*pi(11,3,f-ee(T)));bt.set(O+(Sn(T)-O)*.22*Ut+(O<2?1.2:0),An,hn),$t.set(bt.x-3.4,An+Tt*.6,hn+Tt*.98),za($t.clone(),bt,Se,l==="pose"&&u>1.4?2.6:4),cs(O,hn),Nn.target.position.y=Math.max(2,z-2),Nn.position.copy(Nn.target.position).addScaledVector(mc,95)},etat:()=>c+" / "+i.n,ranger(){gt.o.visible=!0,Ve.remove(P,Q,fe,Ne,j,K),S&&Ve.remove(S),_f.calme()},bilan(){let Se=e.compte,ye=i.gain,De=[[c+" conteneur"+(c>1?"s":"")+" \xE0 bord",Math.round(c*20*ye)],[(Se.parfaits||0)+" pos\xE9"+((Se.parfaits||0)>1?"s":"")+" au millim\xE8tre",Math.round((Se.parfaits||0)*8*ye)],["Charge pos\xE9e en douceur",Math.round((Se.doux||0)*3*ye)]];return Se.tout&&De.push(["Trav\xE9e pleine, "+Math.floor(e.reste)+" s d\u2019avance",Math.round((14+Math.floor(e.reste*.25))*ye)]),Se.chocs&&De.push([Se.chocs+" choc"+(Se.chocs>1?"s":""),-Math.min(Se.chocs*6,Math.round(c*10*ye))]),{vrai:c>0,lignes:De,etoiles:Se.tout&&(Se.chocs||0)<=1?3:c>=i.n-1?2:c>=2?1:0,mot:Se.tout?Se.chocs?"Le capitaine a entendu. Il n\u2019a rien dit.":"En bas, personne n\u2019a lev\xE9 la t\xEAte. C\u2019est un compliment.":"Le navire part avec un trou dans la pile."}}});function Le(Se,ye,De){c++,l="pose",u=0,$=ee(T);let We=ye<.13;s.push([T,n[T],Se-Sn(T),x]),n[T]++,ue(),S.visible=!1,Is(null),R=F=null,g=v=0,ge(),De<1.5&&(e.compte.doux=(e.compte.doux||0)+1),We?(e.compte.parfaits=(e.compte.parfaits||0)+1,e.suite++,wt(e.suite>1?"Au millim\xE8tre \xD7"+e.suite:"Au millim\xE8tre","top"),st.parfait(),Mt([20,30,40])):(e.suite=0,wt("Pos\xE9 !","bien"),st.clac(),Mt(40))}return e};var Be={o:null,au:!1,x:-17.2,z:61.5,c:Math.PI,v:0,pres:!1,obs:[],roues:[],vir:0,w:1,l:2},Zg=()=>{let i=Math.sin(Be.c),e=Math.cos(Be.c),t=Be.w;Be.obs=[];for(let n=-Be.l+t;n<=Be.l-t+.01;n+=Math.max(.4,t*.8))Be.obs.push([Be.x+i*n,Be.z+e*n,t*1.05])};function Qg(){let i=pg(Vn.jeu);if(!i)return;let e=new ot;if(Be.d=i,i.id==="scooter")Be.caisse=Qt("scooter",null,"#b5452f"),e.add(Be.caisse),Be.w=.42,Be.l=.95;else{let t=i.t,n=ei[t];Be.caisse=Qt("nue"+t,null,i.col),e.add(Be.caisse);for(let s of[-1,1])for(let r of[-1,1]){let a=new ot,o=Qt("roue"+n.k),c=new ot;o.scale.setScalar(n.r/[.325,.345,.345][n.k]),c.add(o),s<0&&(c.rotation.y=Math.PI),a.add(c),a.position.set(s*([1.78,1.9,1.86,1.96,2.04,2.1][t]/2-.115),n.r,r*n.E/2+n.D),e.add(a),Be.roues.push({p:a,q:o,av:r>0,s,r:n.r})}Be.w=n.W/2,Be.l=n.L/2}e.position.set(Be.x,rt,Be.z),e.rotation.y=Be.c,Ve.add(e),Be.o=e,Zg()}var Rr=null;function p1(){if(!Rr){let t={};gt.corps.traverse(c=>{c.isBone&&(t[c.name.replace(/[_ ]/g,"")]=c)});let n=new Dt,s=new Dt,r=new Dt,a=new L,o=new L;Rr=(c,l,u)=>{let d=t[c],h=t[l];!d||!h||(d.updateWorldMatrix(!0,!1),h.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(d.matrixWorld),o.setFromMatrixPosition(h.matrixWorld).sub(a).normalize(),n.setFromUnitVectors(o,u),d.getWorldQuaternion(s),s.premultiply(n),d.parent.getWorldQuaternion(r).invert(),d.quaternion.copy(s.premultiply(r)))}}let i=ie.cap,e=(t,n,s)=>new L(Math.cos(i)*t+Math.sin(i)*s,n,-Math.sin(i)*t+Math.cos(i)*s).normalize();gt.o.updateMatrixWorld(!0);for(let t of[1,-1]){let n=t>0?"L":"R";Rr("Bip01"+n+"Thigh","Bip01"+n+"Calf",e(t*.2,-.3,.95)),Rr("Bip01"+n+"Calf","Bip01"+n+"Foot",e(-t*.05,-.97,-.1)),Rr("Bip01"+n+"Foot","Bip01"+n+"Toe0",e(t*.1,-.12,1)),Rr("Bip01"+n+"UpperArm","Bip01"+n+"Forearm",e(t*.3,-.72,.62)),Rr("Bip01"+n+"Forearm","Bip01"+n+"Hand",e(t*.02,-.06,1))}}function e0(){Be.au=!0,Be.v=0,Be.pres=!1,ie.p.x=Be.x,ie.p.z=Be.z,it.dr=3,ie.cap=ie.vise=Be.c,ie.v=ie.va=0,it.libre=0,gt.o.visible=Be.d.id==="scooter",st.clac(),Ir(),Is(0),Mt(20)}function qu(i){if(Be.au=!1,Be.c=ie.cap,Be.x=ie.p.x,Be.z=ie.p.z,Be.v=0,Is(null),gt.o.visible=!0,Zg(),!i){for(let e of[1,-1,2,-2]){let t=Be.w+.55+(Math.abs(e)>1?.8:0),n=ie.p.x+Math.cos(ie.cap)*t*Math.sign(e),s=ie.p.z-Math.sin(ie.cap)*t*Math.sign(e);if(ka(n,s)){ie.p.x=n,ie.p.z=s;break}}ie.v=ie.va=0,st.clac()}}function m1(i){let e=Be,t=e.d.id==="scooter",n=Math.min(1,Math.hypot(Zt.dx,Zt.dy)),s=n<.12?0:n*e.d.v;n>=.12&&(ie.vise=it.cap+Math.atan2(-Zt.dx,-Zt.dy));let r=sn(ie.cap,ie.vise),a=Math.abs(r)>1.9?.35:1-.45*Math.min(1,Math.abs(r)/1.6);e.v+=ht(s*a-e.v,-(s?7:9)*i,(e.d.v>12?7:4.6)*i),e.v<.03&&(e.v=0);let o=n<.12?0:ht(r*2.6,-1,1)*Math.min(t?2.5:1.9,.35+e.v*(t?.62:.42));if(ie.cap+=o*i*Math.min(1,e.v*1.4),e.vir+=((n<.12?0:ht(r*1.4,-.5,.5))-e.vir)*Math.min(1,i*7),e.v){let g=Math.sin(ie.cap),v=Math.cos(ie.cap),y=ie.p.x+g*e.v*i,M=ie.p.z+v*e.v*i,T=(S,x)=>{for(let w of[e.l*.92,0,-e.l*.92])for(let I of[-e.w,e.w]){let R=S+g*w+v*I,F=x+v*w-g*I;if(!ka(R,F))return!1;for(let[B,U,V]of $s)if(Math.hypot(R-B,F-U)<V+.12)return!1}return!0};if(T(y,M))ie.p.x=y,ie.p.z=M;else if(T(y,ie.p.z))ie.p.x=y,e.v*=.94;else if(T(ie.p.x,M))ie.p.z=M,e.v*=.94;else{e.v>2.5&&(st.choc(),Mt(50)),e.v=0;let S=ie.p.x-g*.12,x=ie.p.z-v*.12;T(S,x)&&(ie.p.x=S,ie.p.z=x),ie.cap+=ht(r,-1,1)*i*1.4}}let c=e.o;c.position.set(ie.p.x,rt,ie.p.z),c.rotation.y=ie.cap;let l=t?-ht(o*e.v*.045,-.42,.42):ht(o*e.v*.006,-.05,.05);e.pen=(e.pen||0)+(l-(e.pen||0))*Math.min(1,i*6),e.caisse.rotation.z=e.pen;for(let g of e.roues)g.q.rotation.x+=e.v*i/g.r*g.s,g.av&&(g.p.rotation.y=e.vir);if(t){let g=gt.act;g.travail.setEffectiveWeight(0),g.course.setEffectiveWeight(0),g.marche.setEffectiveWeight(0),g.repos.setEffectiveWeight(1),gt.mx.update(i*.3),gt.o.position.set(ie.p.x-Math.sin(ie.cap)*.4,rt-.13,ie.p.z-Math.cos(ie.cap)*.4),gt.o.rotation.set(0,ie.cap,0),gt.o.rotateZ(e.pen),p1()}e.x=ie.p.x,e.z=ie.p.z,e.c=ie.cap,ie.p.y=rt,Is(e.v*.7+.4),Ha=null,it.libre=Math.max(0,it.libre-i),it.libre||(it.cap+=sn(it.cap,ie.cap)*Math.min(1,i*(e.v>.5?1.7:.4)));let u=(t?5.6:7.6)+e.v*.12,d=Math.cos(it.cap),h=Math.sin(it.cap),f=Math.max(it.inc,.1)+.1,p=Math.cos(f),b=Math.sin(f);bt.set(ie.p.x,rt+(t?1.25:1.15),ie.p.z);let m=u;for(let g=.8;g<=u;g+=.2)if(!Gg(bt.x-h*p*g,bt.y+b*g,bt.z-d*p*g)){m=Math.max(1.6,g-.3);break}it.dr+=(m-it.dr)*Math.min(1,i*(m<it.dr?12:3)),Pt.position.set(bt.x-h*p*it.dr,bt.y+b*it.dr,bt.z-d*p*it.dr),Pt.lookAt(bt.x+h*2.4,bt.y-.2,bt.z+d*2.4),cs(ie.p.x+h*10,ie.p.z+d*10)}var dn={gens:[],pret:!1,t:0},Rg=(i,e=!0)=>{let t=new Hs(i.map(([n,s])=>new L(n,0,s)),e,"catmullrom",.12);return{c:t,L:t.getLength(),pt(n,s){return t.getPointAt((n/this.L%1+1)%1,s)}}};async function g1(){let i={};for(let s of["dede","idriss","grutier"]){let r={body:ki({map:Ci(s+"_body"),roughness:.85}),head:ki({map:Ci(s+"_head"),roughness:.7}),helmet:ki({map:Ci(s+"_helmet"),roughness:.4})};s==="idriss"&&(r.tools=ki({map:Ci("idriss_tools"),roughness:.8}));let a=await wf.loadAsync("perso/"+s+"-l.glb");i[s]={g:a,m:r}}let e=s=>gt.act[s].getClip(),t=["#f2f0ea","#e2a420","#2f6fc0","#e8622a"],n=(s,r,a,o,c,l={})=>{let{g:u,m:d}=i[s],h=Eu(u.scene);h.scale.setScalar(.01);let f=d.helmet.clone();f.onBeforeCompile=d.helmet.onBeforeCompile,f.color.set(t[(l.cas||0)%4]),h.traverse(v=>{if(v.isMesh){v.castShadow=!0,v.receiveShadow=!0,v.frustumCulled=!1;let y=v.material.name.replace(/^[mf]\d+_/,"");v.material=y==="helmet"?f:d[y]||d.body}});let p=new ot;p.add(h),p.position.set(r,rt,a),p.rotation.y=o,Ve.add(p);let b=new ya(h),m={};for(let v of[].concat(c)){let y=v==="parle"?u.animations.find(M=>M.name==="parle"):e(v);m[v]=b.clipAction(y),m[v].play(),m[v].setEffectiveWeight(0)}m[[].concat(c)[0]].setEffectiveWeight(1),b.update(.1+Math.random()*3);let g={e:p,s:h,mx:b,a:m,x:r,z:a,cap:o,o:{...l},obs:[r,a,.32]};return l.libre||$s.push(g.obs),dn.gens.push(g),g};n("idriss",-19.75,-8,-Math.PI/2,"travail",{cas:1}),n("dede",-19.6,-11.5,-1.2,["regarde"],{cas:0}),n("grutier",-3.2,19,0,"travail",{cas:2}),n("dede",-14.6,41.6,.9,"parle",{cas:3}),n("idriss",-13.6,42.6,.9+Math.PI,"parle",{cas:0});{let s=n("grutier",-6,-20,0,["marche","regarde"],{cas:1,libre:1});s.ronde={z0:-44,z1:30,s:1,p:0},dn.ronde=s}{let s=new ot,r=Qt("elevateur",null,"#e2a420");s.add(r),Ve.add(s);let a=n("idriss",0,0,0,"repos",{cas:2,libre:1});dn.gens.pop(),Ve.remove(a.e),a.e.position.set(0,.2,-.36),a.e.rotation.y=0,s.add(a.e),a.mx.update(.5);let o=new ot;for(let c of[-.27,.27])for(let l of[-.29,.29]){let u=new Xe(new kn(.51,.44,.55),new Nt({color:"#c49a66",roughness:.9}));u.position.set(c,.38,1.62+l),u.castShadow=u.receiveShadow=!0,o.add(u)}{let c=new Xe(new kn(1.12,.14,1.2),new Nt({color:"#a57b4e",roughness:.9}));c.position.set(0,.085,1.62),c.castShadow=!0,o.add(c)}s.add(o),dn.fen={g:s,w:a,ca:o,ch:Rg([[-15.5,24],[-15.6,30],[-15.6,38],[-13.2,45.6],[-9,46],[-8.3,40],[-8.4,30],[-9,20],[-12.4,18.6]]),s:0,v:0,obs:[[0,0,.8],[0,0,.75]]},$s.push(...dn.fen.obs),b1(s,a)}{let s=new ot,r=Qt("camion"),a=Qt("ct","#2b5f86");a.position.set(0,1.31,-3.2),r.position.z=0,s.add(r,a),Ve.add(s),dn.cam={g:s,ch:Rg([[-30.2,-90],[-30.2,-60],[-30.2,-30],[-30.2,0],[-30.8,12],[-37,17.5],[-44.5,13],[-45.6,2],[-45.6,-30],[-45.6,-60],[-45.6,-90],[-44,-99],[-37,-101],[-31.6,-99]]),s:30,v:0,obs:[[0,0,1.4],[0,0,1.4],[0,0,1.4],[0,0,1.4]],n:0},$s.push(...dn.cam.obs)}{let s=Qt("pal"),r=Qt("ct","#c77a2b"),a=new Nt({color:"#23262a",roughness:.6}),o=new ot;for(let l of[-1,1])for(let u of[-1,1]){let d=new Xe(new li(.035,.035,1,5),a);d.userData=[l*.85,u*.42],o.add(d)}let c=new Xe(new kn(4,1,4.4),new Nt({color:"#d9a42c",roughness:.6}));Ve.add(s,r,o,c),dn.grue={pal:s,ct:r,fils:o,ch:c,all:[s,r,o,c]}}dn.pret=!0}function b1(i,e){i.updateMatrixWorld(!0);let t={};e.s.traverse(l=>{l.isBone&&(t[l.name.replace(/[_ ]/g,"")]=l)});let n=new Dt,s=new Dt,r=new Dt,a=new L,o=new L,c=(l,u,d,h,f)=>{let p=t[l],b=t[u];!p||!b||(p.updateWorldMatrix(!0,!1),b.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(p.matrixWorld),o.setFromMatrixPosition(b.matrixWorld).sub(a).normalize(),n.setFromUnitVectors(o,new L(d,h,f).normalize()),p.getWorldQuaternion(s),s.premultiply(n),p.parent.getWorldQuaternion(r).invert(),p.quaternion.copy(s.premultiply(r)))};for(let l of[1,-1]){let u=l>0?"L":"R";c("Bip01"+u+"Thigh","Bip01"+u+"Calf",l*.12,-.18,1),c("Bip01"+u+"Calf","Bip01"+u+"Foot",0,-1,.12),c("Bip01"+u+"Foot","Bip01"+u+"Toe0",0,-.15,1),c("Bip01"+u+"UpperArm","Bip01"+u+"Forearm",l*.25,-.8,.42),c("Bip01"+u+"Forearm","Bip01"+u+"Hand",-l*.25,.12,.9)}e.mx.stopAllAction}var Ei=new L,Rs=new L;function Cg(i,e,t,n,s,r){let a=i.ch;a.pt(i.s+n,Ei),a.pt(i.s+n+r,Rs);let o=ie.p.x,c=ie.p.z,l=Be.au?2.2:0,u=!1;for(let h of[Ei,Rs])Math.hypot(h.x-o,h.z-c)<r*.55+1.2+l&&(u=!0);if(Be.o&&!Be.au)for(let h of[Ei,Rs])Math.hypot(h.x-Be.x,h.z-Be.z)<3&&(u=!0);i.v+=ht((u?0:t)-i.v,-6*e,1.4*e),u?(i.n=(i.n||0)+e,i.n>2.2&&i.n<9&&(i.n=20,pt==="libre"&&(Kt(330,.35,.1,"sawtooth"),Kt(415,.35,.08,"sawtooth")))):i.n=0,i.s+=i.v*e,a.pt(i.s+n,Ei),a.pt(i.s-s,Rs);let d=Math.atan2(Ei.x-Rs.x,Ei.z-Rs.z);return a.pt(i.s,Ei),i.g.position.set(Ei.x,rt,Ei.z),i.g.rotation.y=d,d}function x1(i){if(!dn.pret)return;dn.t+=i;let e=dn.t,t=pt==="mission",n=document.body.classList.contains("sombre"),s=t?Pt.position.x:ie.p.x,r=t?Pt.position.z:ie.p.z;for(let a of dn.gens){let o=Math.hypot(a.e.position.x-s,a.e.position.z-r);a.e.visible=!n&&o<(t?45:72)&&!(t&&o<7);let c=o<26;a.om!==c&&(a.om=c,a.s.traverse(l=>{l.isMesh&&(l.castShadow=c)})),a.e.visible&&o<46&&(o>24?(a.acc=(a.acc||0)+i,a.acc>.066&&(a.mx.update(a.acc),a.acc=0)):a.mx.update(i)),!a.ronde&&!a.a.travail&&o<3.2&&!t?a.e.rotation.y+=sn(a.e.rotation.y,Math.atan2(s-a.x,r-a.z))*Math.min(1,i*3):!a.ronde&&!a.a.travail&&(a.e.rotation.y+=sn(a.e.rotation.y,a.cap)*Math.min(1,i*2))}{let a=dn.ronde,o=a.ronde;if(o.p>0){o.p-=i;let c=pi(0,.5,Math.min(o.p,4-o.p));a.a.regarde.setEffectiveWeight(c),a.a.marche.setEffectiveWeight(1-c),o.p<=0&&(o.s*=-1),a.e.rotation.y+=sn(a.e.rotation.y,o.s>0?0:Math.PI)*Math.min(1,i*.01)}else{let c=Math.hypot(a.e.position.x-ie.p.x,a.e.position.z+o.s*1.1-ie.p.z)<1.1&&!t;a.a.marche.setEffectiveWeight(1),a.a.regarde.setEffectiveWeight(0),a.a.marche.timeScale=c?0:1.05,a.e.rotation.y+=sn(a.e.rotation.y,o.s>0?0:Math.PI)*Math.min(1,i*5),c||(a.e.position.z+=o.s*1.12*i,(o.s>0&&a.e.position.z>o.z1||o.s<0&&a.e.position.z<o.z0)&&(o.p=4))}}if(dn.fen.g.visible=dn.cam.g.visible=!n,!t||!n){let a=dn.fen,o=Cg(a,t?0:i,2.6,.62,.8,2.6),c=Math.sin(o),l=Math.cos(o),u=a.g.position.x,d=a.g.position.z;a.obs[0][0]=u+c*1.1,a.obs[0][1]=d+l*1.1,a.obs[1][0]=u-c*.5,a.obs[1][1]=d-l*.5,a.ca.position.y=.1+.02*Math.sin(e*9)*Math.min(1,a.v),a.ca.visible=Math.floor(a.s/a.ch.L)%2===0;let h=dn.cam,f=Cg(h,t?0:i,5.6,1.8,7,6),p=Math.sin(f),b=Math.cos(f);for(let m=0;m<4;m++)h.obs[m][0]=h.g.position.x+p*(3.4-m*3.4),h.obs[m][1]=h.g.position.z+b*(3.4-m*3.4)}{let a=dn.grue,o=!t;for(let c of a.all)c.visible=o;if(o){let l=e%32,u=(T,S)=>pi(T,S,l),d=rt+24,h=rt+.02,f=8.5+ja+2*ja,p=-14,b,m=l>5&&l<17.6;l<9?b=l<4.6?d+(h-d)*u(.4,4.4):h+(d-h)*u(5.4,9):l<20?(p=-14+(Sn(3)+14)*u(8.6,13.6),b=l<17.4?d+(f-d)*u(13.8,17):f+(d-f)*u(17.8,20)):(p=Sn(3)+(-14-Sn(3))*u(20,26),b=d);let g=Math.floor(e/32);a.nb!==g&&(a.nb=g,a.ct.children.forEach(T=>{T.material.color&&T.material.map})),a.ct.visible=l<17.6;let v=Math.sin(e*1.5)*.1*pi(9,10,l)*(1-pi(15.5,17,l));a.ct.position.set(m?p+v:-14,m?b:h,hn),a.pal.position.set(p+v,b+2.62,hn),a.ch.position.set(p,rt+33.6,hn);let y=rt+33.1,M=b+4.27;for(let T of a.fils.children){let[S,x]=T.userData;Ei.set(p+S,y,hn+x),Rs.set(p+v+S,M,hn+x);let w=Ei.clone().sub(Rs);T.scale.y=w.length(),T.position.copy(Ei).add(Rs).multiplyScalar(.5),T.quaternion.setFromUnitVectors(new L(0,1,0),w.normalize())}a.dessous=Math.hypot(ie.p.x+14,(ie.p.z-hn)*.45)<2.2&&b<rt+6}}}function If(i){zi.value+=i;let e=zi.value;for(let t of pc){let n=Math.hypot(t.x-ie.p.x,t.z-ie.p.z);pt!=="mission"&&n<22&&t.m.mx.update(i);let s=n<3?Math.atan2(ie.p.x-t.x,ie.p.z-t.z):t.cap;t.m.o.rotation.y+=sn(t.m.o.rotation.y,s)*Math.min(1,i*3)}if(Ke?Ke.fini||(Ke.tuto||(Ke.reste-=i),Ke.pas(i),Ke&&!Ke.fini&&(jg(),Ke.reste<=0&&(Ke.depart?Ke.depart():(wt("C\u2019est l\u2019heure !"),Nr())))):pt==="fete"?t1(i):Be.au?m1(pt==="libre"?i:0):n1(pt==="libre"?i:Math.min(i,.02)),x1(i),JM(e),kg(ie.p.x,ie.p.z,i),$M(Ke?Pt.position.x:ie.p.x,rt-(Ke&&document.body.classList.contains("sombre")?90:0),Ke?Pt.position.z:ie.p.z),Dn.get("cam")&&!Ke){let t=Dn.get("cam").split(",").map(Number);Pt.position.set(t[0],t[1],t[2]),Pt.lookAt(t[3],t[4],t[5]),t[6]&&(Pt.fov=t[6],Pt.updateProjectionMatrix()),cs(+(Dn.get("ox")||0),+(Dn.get("oz")||0))}for(let t of zg){let n=t.geometry.boundingSphere,s=Math.hypot(n.center.x-Pt.position.x,n.center.z-Pt.position.z)-n.radius;t.visible=s<150,t.castShadow=s<45}Ve.userData.ciel.position.copy(Pt.position),Ke||i1()}var t0=0,v1=0,_1=()=>{t0=performance.now(),document.body.classList.remove("calme");let i=ce("rappel");i&&(i.hidden=!0)};for(let i of["pointerdown","pointermove"])addEventListener(i,_1,{passive:!0,capture:!0});function oc(i){let e=(i-Math.max(t0,oc.m||0))/1e3;if(oc.q!==pt){oc.q=pt,oc.m=i;return}if(document.body.classList.toggle("calme",pt==="libre"&&e>6&&e<20),pt==="libre"&&e>20&&e<20.1&&(ce("aide").textContent="Glisse \xE0 gauche pour marcher, touche \xAB Embauche \xBB pour travailler",ce("aide").style.opacity=1),pt==="mission"&&Ke&&!Ke.tuto&&e>7&&ce("rappel").hidden){let t=ce("consigne");if(t&&!t.hidden)return;let n=Ke.poste.regles,s=Ke.voir&&Ke.voir().phase||"";ce("rappel").textContent=s==="serre"?n[1]:s==="accroche"?n[0]:s==="sangle"?n[3]:n[v1++%Math.min(n.length,Ke.poste.id==="verrous"?1:2)],ce("rappel").hidden=!1}}var Pg=0,uf=0,hf=0,n0=!1;function i0(i){if(requestAnimationFrame(i0),n0)return;let e=Math.min(.05,(i-Pg)/1e3||.016);if(Pg=i,If(e),Rf(),oc(i),!Dn.has("dpr")&&(uf+=e,++hf===50)){let t=uf/hf;t>.024&&!Bu?Bu=1:t>.03&&lc>.85&&(lc=Math.max(.85,lc*.84),pf()),uf=hf=0}}window.__jeu={EQ:dn,ROULE:Be,monter:e0,descendre:qu,garer:Qg,embauche:Qs,classement:Vu,grades:qg,promo:(i,e)=>Xg(Zs[i],Va[e]),niv:(i,e="roro")=>{wn[e]=i},J:ie,V:it,cam:Pt,S:Ve,R:Ln,pas:If,rendre:Rf,stop:i=>{n0=i},get mode(){return pt},get M(){return Ke},lancer:i=>{Ls(),qa(Zs[i])},finir:()=>Nr(),B:Vn};(async()=>{let[i,e]=await Promise.all([HM(),(async()=>(await Promise.race([Vn.pret,new Promise(r=>setTimeout(r,4e3))]),jM(os(Ps().etoiles)[3])))()]),[t,n]=i;$s=t.obst,kg=_g(Ve,It,t.lampes,!0),zu=t.murs;for(let r in n){if(r.startsWith("o:")){let[,c,l]=r.split(":");(Xa[c]=Xa[c]||{})[l]=n[r];continue}let a=r==="peint"||r==="marques",o=WM(n[r],ni[r.replace("2","")],r.endsWith("2")||r==="dore"?2e3:30);o.traverse(c=>{c.isMesh&&(c.receiveShadow=r!=="lampe",c.castShadow=r!=="lampe"&&r!=="verre"&&!a,a&&(c.renderOrder=r==="marques"?2:1),(r==="lisse"||r==="verre"||r==="bois")&&zg.push(c),(r==="peint"||r==="verre")&&c.layers.set(1))}),Ve.add(o)}gt=e,e.act.joie.setEffectiveWeight(0);for(let r of["repos","marche","course","travail"])e.act[r].play(),e.act[r].setEffectiveWeight(r==="repos"?1:0);f1().calme(),Qg(),dc=Qt("rampe"),dc.position.set(48,2.45,49.9),Ve.add(dc);let s=["#b9c0c6","#1d2a3a","#f1f0ea","#8c1f22","#2d5f86","#3c4a43","#c9862e"];[0,2,1,3,0,2,4,1,0,2,4,1,2,0].forEach((r,a)=>{let o=Qt("auto"+r,null,r===4?"#f1f0ea":s[a*5%7]);o.position.set(-18.7+a*2.6+(a>9?26.3:0),rt,r===4?67.4:67.8),o.rotation.y=Math.PI,Ve.add(o),zu.push([o.position.x-.95,o.position.x+.95,65.2,70.4])});for(let r of Zs){let a=document.createElement("button");a.className="repere",a.innerHTML=`<b>${r.mission}</b><span></span>`,a.onclick=()=>Wu(r),ce("reperes").appendChild(a),r.el=a}qM(256,256),YM(),pf(),addEventListener("resize",pf),uc(),await Cs.etape("D\xE9d\xE9 enfile son gilet",.95),await Promise.race([VM,new Promise(r=>setTimeout(r,15e3))]),await Cs.dernier("On l\xE2che les amarres"),If(.001),Rf(),Cs.fini(),ce("voile").style.opacity=0,ce("panne").hidden=!0,requestAnimationFrame(i0),!Ps().shifts&&!Dn.has("x")&&a1(),setTimeout(()=>ce("lieu").classList.add("on"),400),setTimeout(()=>ce("lieu").classList.remove("on"),3800),setTimeout(()=>ce("aide").style.opacity=0,9e3);for(let r of Zs)try{let a={body:ki({map:Ci(r.chef+"_body"),roughness:.85}),head:ki({map:Ci(r.chef+"_head"),roughness:.7}),helmet:ki({map:Ci(r.chef+"_helmet"),roughness:.4})};r.chef==="idriss"&&(a.tools=ki({map:Ci("idriss_tools"),roughness:.8}));let o=await Fg(r.chef,a);o.act.parle.play(),o.act.parle.time=2,o.mx.update(0),o.o.position.set(r.x,rt,r.z),o.o.rotation.y=r.cap,pc.push({x:r.x,z:r.z,cap:r.cap,m:o,poste:r}),$s.push([r.x,r.z,.3])}catch(a){console.warn(r.chef,a)}window.__pret=1,setTimeout(()=>g1().catch(r=>console.warn("\xE9quipe",r)),400)})().catch(i=>{console.error(i),Cs.panne()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
