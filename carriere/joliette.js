var im=0,pd=1,sm=2;var Lr=1,rm=2,Ba=3,is=0,Un=1,Bt=2,Dr=0,za=1,hc=2,md=3,gd=4,am=5;var Nr=100,om=101,cm=102,lm=103,um=104,hm=200,dm=201,fm=202,pm=203,bd=204,xd=205,mm=206,gm=207,bm=208,xm=209,vm=210,_m=211,ym=212,Mm=213,Sm=214,Pl=0,Il=1,Ll=2,da=3,Dl=4,Nl=5,Fl=6,Ul=7,vd=0,wm=1,Tm=2,Ei=0,_d=1,yd=2,Md=3,Sd=4,wd=5,Td=6,Ad=7,td="attached",Am="detached",Ed=300,Ns=301,Qs=302,Fr=303,dc=304,$n=1e3,wi=1001,fa=1002,jt=1003,ka=1004;var fc=1005;var wn=1006,iu=1007;var ss=1008;var oi=1009,Rd=1010,Cd=1011,Ga=1012,su=1013,Wi=1014,ei=1015,On=1016,ru=1017,au=1018,Ur=1020,Pd=35902,Id=35899,Ld=1021,Dd=1022,Ri=1023,Qi=1026,rs=1027,ou=1028,cu=1029,er=1030,lu=1031;var uu=1033,pc=33776,mc=33777,gc=33778,bc=33779,hu=35840,du=35841,fu=35842,pu=35843,mu=36196,gu=37492,bu=37496,xu=37488,vu=37489,xc=37490,_u=37491,yu=37808,Mu=37809,Su=37810,wu=37811,Tu=37812,Au=37813,Eu=37814,Ru=37815,Cu=37816,Pu=37817,Iu=37818,Lu=37819,Du=37820,Nu=37821,Fu=36492,Uu=36494,Ou=36495,Bu=36283,zu=36284,vc=36285,ku=36286,Em=2200,Rm=2201,Cm=2202,vr=2300,_r=2301,Rl=2302,nd=2303,br=2400,xr=2401,Do=2402,Gu=2500,Pm=2501,Nd=0,_c=1,Va=2,Im=3200,Fd=3201;var Vu=0,Lm=1,Ci="",Yt="srgb",Dn="srgb-linear",No="linear",Ut="srgb";var Cl=7680;var Dm=519,Nm=512,Fm=513,Um=514,Ud=515,Om=516,Bm=517,Od=518,Bd=519,zd=35044;var kd="300 es",Ti=2e3,pa=2001;function W0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var q0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(q0.Float16Array=Float16Array);function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zm(){let i=ma("canvas");return i.style.display="block",i}var ap={},ga=null;function Fo(...i){let e="THREE."+i.shift();ga?ga("log",e,...i):console.log(e,...i)}function km(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=km(i);let e="THREE."+i.shift();if(ga)ga("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function je(...i){i=km(i);let e="THREE."+i.shift();if(ga)ga("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ai(...i){let e=i.join(" ");e in ap||(ap[e]=!0,ke(...i))}function Gm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vm={[Pl]:Pl,[Ll]:Fl,[Dl]:Dl,[da]:Nl,[Il]:Il,[Fl]:Ll,[Ul]:Ul,[Nl]:da},Gi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],op=1234567,Co=Math.PI/180,yr=180/Math.PI;function qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wn[i&255]+Wn[i>>8&255]+Wn[i>>16&255]+Wn[i>>24&255]+"-"+Wn[e&255]+Wn[e>>8&255]+"-"+Wn[e>>16&15|64]+Wn[e>>24&255]+"-"+Wn[t&63|128]+Wn[t>>8&255]+"-"+Wn[t>>16&255]+Wn[t>>24&255]+Wn[n&255]+Wn[n>>8&255]+Wn[n>>16&255]+Wn[n>>24&255]).toLowerCase()}function ct(i,e,t){return Math.max(e,Math.min(t,i))}function Gd(i,e){return(i%e+e)%e}function j0(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function K0(i,e,t){return i!==e?(t-i)/(e-i):0}function Po(i,e,t){return(1-t)*i+t*e}function Y0(i,e,t,n){return Po(i,e,1-Math.exp(-t*n))}function J0(i,e=1){return e-Math.abs(Gd(i,e*2)-e)}function $0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Z0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Q0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function eb(i,e){return i+Math.random()*(e-i)}function tb(i){return i*(.5-Math.random())}function nb(i){i!==void 0&&(op=i);let e=op+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ib(i){return i*Co}function sb(i){return i*yr}function rb(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function ab(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function yc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ob(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*h,c*d,o*l);break;case"YZY":i.set(c*d,o*u,c*h,o*l);break;case"ZXZ":i.set(c*h,c*d,o*u,o*l);break;case"XZX":i.set(o*u,c*p,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*p,o*l);break;case"ZYZ":i.set(c*p,c*f,o*u,o*l);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Hd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Wu={DEG2RAD:Co,RAD2DEG:yr,generateUUID:qi,clamp:ct,euclideanModulo:Gd,mapLinear:j0,inverseLerp:K0,lerp:Po,damp:Y0,pingpong:J0,smoothstep:$0,smootherstep:Z0,randInt:Q0,randFloat:eb,randFloatSpread:tb,seededRandom:nb,degToRad:ib,radToDeg:sb,isPowerOfTwo:rb,ceilPowerOfTwo:ab,floorPowerOfTwo:yc,setQuaternionFromProperEuler:ob,normalize:Hd,denormalize:Vd},Me=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],b=r[a+3];if(h!==b||c!==d||l!==f||u!==p){let m=c*d+l*f+u*p+h*b;m<0&&(d=-d,f=-f,p=-p,b=-b,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);g=Math.sin(g*v)/_,o=Math.sin(o*v)/_,c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+b*o}else{c=c*g+d*o,l=l*g+f*o,u=u*g+p*o,h=h*g+b*o;let v=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=v,l*=v,u*=v,h*=v}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+u*h+c*f-l*d,e[t+1]=c*p+u*d+l*h-o*f,e[t+2]=l*p+u*f+o*d-c*h,e[t+3]=u*p-o*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),h=o(r/2),d=c(n/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"YXZ":this._x=d*u*h+l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"ZXY":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h-d*f*p;break;case"ZYX":this._x=d*u*h-l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h+d*f*p;break;case"YZX":this._x=d*u*h+l*f*p,this._y=l*f*h+d*u*p,this._z=l*u*p-d*f*h,this._w=l*u*h-d*f*p;break;case"XZY":this._x=d*u*h-l*f*p,this._y=l*f*h-d*u*p,this._z=l*u*p+d*f*h,this._w=l*u*h+d*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+o+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>h){let f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>h){let f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Th.copy(this).projectOnVector(e),this.sub(Th)}reflect(e){return this.sub(Th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Th=new I,cp=new kt,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],p=n[8],b=s[0],m=s[3],g=s[6],v=s[1],_=s[4],M=s[7],T=s[2],S=s[5],x=s[8];return r[0]=a*b+o*v+c*T,r[3]=a*m+o*_+c*S,r[6]=a*g+o*M+c*x,r[1]=l*b+u*v+h*T,r[4]=l*m+u*_+h*S,r[7]=l*g+u*M+h*x,r[2]=d*b+f*v+p*T,r[5]=d*m+f*_+p*S,r[8]=d*g+f*M+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,p=t*h+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/p;return e[0]=h*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=d*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return Ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return Ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ah=new et,lp=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),up=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cb(){let i={enabled:!0,workingColorSpace:Dn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=ua(s.r),s.g=ua(s.g),s.b=ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Dn]:{primaries:e,whitePoint:n,transfer:No,toXYZ:lp,fromXYZ:up,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:lp,fromXYZ:up,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),i}var ut=cb();function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Xr,Ol=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Xr===void 0&&(Xr=ma("canvas")),Xr.width=e.width,Xr.height=e.height;let s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Xr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ma("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ws(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ws(t[n]/255)*255):t[n]=ws(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lb=0,ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lb++}),this.uuid=qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Eh(s[a].image)):r.push(Eh(s[a]))}else r=Eh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}var ub=0,Rh=new I,Tn=class i extends Gi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=wi,s=wi,r=wn,a=ss,o=Ri,c=oi,l=i.DEFAULT_ANISOTROPY,u=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ub++}),this.uuid=qi(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ed)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $n:e.x=e.x-Math.floor(e.x);break;case wi:e.x=e.x<0?0:1;break;case fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $n:e.y=e.y-Math.floor(e.y);break;case wi:e.y=e.y<0?0:1;break;case fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=Ed;Tn.DEFAULT_ANISOTROPY=1;var pt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],p=c[9],b=c[2],m=c[6],g=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-b)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+b)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(f+1)/2,T=(g+1)/2,S=(u+d)/4,x=(h+b)/4,w=(p+m)/4;return _>M&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=x/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=w/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=w/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-b)*(h-b)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-b)/v,this.z=(d-u)/v,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Gi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Uo=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends Tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=jt,this.minFilter=jt,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ye=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,h,d,f,p,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,b,m)}set(e,t,n,s,r,a,o,c,l,u,h,d,f,p,b,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=p,g[11]=b,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),r=1/jr.setFromMatrixColumn(e,1).length(),a=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+p*l,t[5]=d-b*l,t[9]=-o*c,t[2]=b-d*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d+b*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-p,t[6]=b+d*o,t[10]=a*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,p=l*u,b=l*h;t[0]=d-b*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*u,t[9]=b-d*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let d=a*u,f=a*h,p=o*u,b=o*h;t[0]=c*u,t[4]=p*l-f,t[8]=d*l+b,t[1]=c*h,t[5]=b*l+d,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=b-d*h,t[8]=p*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*h+p,t[10]=d-b*h}else if(e.order==="XZY"){let d=a*c,f=a*l,p=o*c,b=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+b,t[5]=a*u,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*u,t[10]=b*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hb,e,db)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Hs.crossVectors(n,di),Hs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Hs.crossVectors(n,di)),Hs.normalize(),jc.crossVectors(di,Hs),s[0]=Hs.x,s[4]=jc.x,s[8]=di.x,s[1]=Hs.y,s[5]=jc.y,s[9]=di.y,s[2]=Hs.z,s[6]=jc.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],p=n[2],b=n[6],m=n[10],g=n[14],v=n[3],_=n[7],M=n[11],T=n[15],S=s[0],x=s[4],w=s[8],L=s[12],R=s[1],F=s[5],B=s[9],U=s[13],H=s[2],J=s[6],O=s[10],C=s[14],G=s[3],j=s[7],q=s[11],Z=s[15];return r[0]=a*S+o*R+c*H+l*G,r[4]=a*x+o*F+c*J+l*j,r[8]=a*w+o*B+c*O+l*q,r[12]=a*L+o*U+c*C+l*Z,r[1]=u*S+h*R+d*H+f*G,r[5]=u*x+h*F+d*J+f*j,r[9]=u*w+h*B+d*O+f*q,r[13]=u*L+h*U+d*C+f*Z,r[2]=p*S+b*R+m*H+g*G,r[6]=p*x+b*F+m*J+g*j,r[10]=p*w+b*B+m*O+g*q,r[14]=p*L+b*U+m*C+g*Z,r[3]=v*S+_*R+M*H+T*G,r[7]=v*x+_*F+M*J+T*j,r[11]=v*w+_*B+M*O+T*q,r[15]=v*L+_*U+M*C+T*Z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],p=e[3],b=e[7],m=e[11],g=e[15],v=c*f-l*d,_=o*f-l*h,M=o*d-c*h,T=a*f-l*u,S=a*d-c*u,x=a*h-o*u;return t*(b*v-m*_+g*M)-n*(p*v-m*T+g*S)+s*(p*_-b*T+g*x)-r*(p*M-b*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],p=e[12],b=e[13],m=e[14],g=e[15],v=t*o-n*a,_=t*c-s*a,M=t*l-r*a,T=n*c-s*o,S=n*l-r*o,x=s*l-r*c,w=u*b-h*p,L=u*m-d*p,R=u*g-f*p,F=h*m-d*b,B=h*g-f*b,U=d*g-f*m,H=v*U-_*B+M*F+T*R-S*L+x*w;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/H;return e[0]=(o*U-c*B+l*F)*J,e[1]=(s*B-n*U-r*F)*J,e[2]=(b*x-m*S+g*T)*J,e[3]=(d*S-h*x-f*T)*J,e[4]=(c*R-a*U-l*L)*J,e[5]=(t*U-s*R+r*L)*J,e[6]=(m*M-p*x-g*_)*J,e[7]=(u*x-d*M+f*_)*J,e[8]=(a*B-o*R+l*w)*J,e[9]=(n*R-t*B-r*w)*J,e[10]=(p*S-b*M+g*v)*J,e[11]=(h*M-u*S-f*v)*J,e[12]=(o*L-a*F-c*w)*J,e[13]=(t*F-n*L+s*w)*J,e[14]=(b*_-p*T-m*v)*J,e[15]=(u*T-h*_+d*v)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,p=r*h,b=a*u,m=a*h,g=o*h,v=c*l,_=c*u,M=c*h,T=n.x,S=n.y,x=n.z;return s[0]=(1-(b+g))*T,s[1]=(f+M)*T,s[2]=(p-_)*T,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+g))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(p+_)*x,s[9]=(m-v)*x,s[10]=(1-(d+b))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=jr.set(s[0],s[1],s[2]).length(),o=jr.set(s[4],s[5],s[6]).length(),c=jr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Oi.copy(this);let l=1/a,u=1/o,h=1/c;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=u,Oi.elements[5]*=u,Oi.elements[6]*=u,Oi.elements[8]*=h,Oi.elements[9]*=h,Oi.elements[10]*=h,t.setFromRotationMatrix(Oi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Ti,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,b;if(c)p=r/(a-r),b=a*r/(a-r);else if(o===Ti)p=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===pa)p=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Ti,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,b;if(c)p=1/(a-r),b=a/(a-r);else if(o===Ti)p=-2/(a-r),b=-(a+r)/(a-r);else if(o===pa)p=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},jr=new I,Oi=new Ye,hb=new I(0,0,0),db=new I(1,1,1),Hs=new I,jc=new I,di=new I,hp=new Ye,dp=new kt,Ts=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hp,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dp.setFromEuler(this),this.setFromQuaternion(dp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fb=0,fp=new I,Kr=new kt,xs=new Ye,Kc=new I,mo=new I,pb=new I,mb=new kt,pp=new I(1,0,0),mp=new I(0,1,0),gp=new I(0,0,1),bp={type:"added"},gb={type:"removed"},Yr={type:"childadded",child:null},Ch={type:"childremoved",child:null},Ph=!0,Ih=!0,un=class i extends Gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fb++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Ts,n=new kt,s=new I(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new et}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,t){return Kr.setFromAxisAngle(e,t),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(pp,e)}rotateY(e){return this.rotateOnAxis(mp,e)}rotateZ(e){return this.rotateOnAxis(gp,e)}translateOnAxis(e,t){return fp.copy(e).applyQuaternion(this.quaternion),this.position.add(fp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pp,e)}translateY(e){return this.translateOnAxis(mp,e)}translateZ(e){return this.translateOnAxis(gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Kc.copy(e):Kc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(mo,Kc,this.up):xs.lookAt(Kc,mo,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(xs),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gb),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,e,pb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mo,mb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=e}};un.DEFAULT_UP=new I(0,1,0);var ot=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},bb={type:"move"},xa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let m=t.getJointPose(b,n),g=this._getHandJoint(l,b);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bb)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ot;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Lh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=Gd(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Lh(a,r,e+1/3),this.g=Lh(a,r,e),this.b=Lh(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Yt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){let n=Hm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}copyLinearToSRGB(e){return this.r=ua(e.r),this.g=ua(e.g),this.b=ua(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return ut.workingToColorSpace(qn.copy(this),e),Math.round(ct(qn.r*255,0,255))*65536+Math.round(ct(qn.g*255,0,255))*256+Math.round(ct(qn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(qn.copy(this),t);let n=qn.r,s=qn.g,r=qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(qn.copy(this),t),e.r=qn.r,e.g=qn.g,e.b=qn.b,e}getStyle(e=Yt){ut.workingToColorSpace(qn.copy(this),e);let t=qn.r,n=qn.g,s=qn.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(dr),Bi.s===0&&(Bi.h=dr.h),dr.s===0&&(dr.h=Bi.h);let n=Po(Bi.h,dr.h,t),s=Po(Bi.s,dr.s,t),r=Po(Bi.l,dr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qn=new Ce;Ce.NAMES=Hm;var Bo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var va=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new I,vs=new I,Dh=new I,_s=new I,Jr=new I,$r=new I,xp=new I,Nh=new I,Fh=new I,Uh=new I,Oh=new pt,Bh=new pt,zh=new pt,_a=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zi.subVectors(e,t),s.cross(zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zi.subVectors(s,t),vs.subVectors(n,t),Dh.subVectors(e,t);let a=zi.dot(zi),o=zi.dot(vs),c=zi.dot(Dh),l=vs.dot(vs),u=vs.dot(Dh),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-o*u)*d,p=(a*u-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,_s)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,_s.x),c.addScaledVector(a,_s.y),c.addScaledVector(o,_s.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Oh.setScalar(0),Bh.setScalar(0),zh.setScalar(0),Oh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,n),zh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(Bh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(e,t,n,s){return zi.subVectors(n,t),vs.subVectors(e,t),zi.cross(vs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),zi.cross(vs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Jr.subVectors(s,n),$r.subVectors(r,n),Nh.subVectors(e,n);let c=Jr.dot(Nh),l=$r.dot(Nh);if(c<=0&&l<=0)return t.copy(n);Fh.subVectors(e,s);let u=Jr.dot(Fh),h=$r.dot(Fh);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Jr,a);Uh.subVectors(e,r);let f=Jr.dot(Uh),p=$r.dot(Uh);if(p>=0&&f<=p)return t.copy(r);let b=f*l-c*p;if(b<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector($r,o);let m=u*p-f*h;if(m<=0&&h-u>=0&&f-p>=0)return xp.subVectors(r,s),o=(h-u)/(h-u+(f-p)),t.copy(s).addScaledVector(xp,o);let g=1/(m+b+d);return a=b*g,o=d*g,t.copy(n).addScaledVector(Jr,a).addScaledVector($r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ki):ki.fromBufferAttribute(r,a),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Yc.copy(n.boundingBox)),Yc.applyMatrix4(e.matrixWorld),this.union(Yc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(go),Jc.subVectors(this.max,go),Zr.subVectors(e.a,go),Qr.subVectors(e.b,go),ea.subVectors(e.c,go),!kh(xb,Zr,Qr,ea,Jc)))return!1;Ws.subVectors(Qr,Zr),qs.subVectors(ea,Qr),fr.subVectors(Zr,ea);let t=[0,-Ws.z,Ws.y,0,-qs.z,qs.y,0,-fr.z,fr.y,Ws.z,0,-Ws.x,qs.z,0,-qs.x,fr.z,0,-fr.x,-Ws.y,Ws.x,0,-qs.y,qs.x,0,-fr.y,fr.x,0];return kh(t,Zr,Qr,ea,Jc)?($c.crossVectors(Ws,qs),t=[$c.x,$c.y,$c.z],kh(t,Zr,Qr,ea,Jc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ys),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ys=[new I,new I,new I,new I,new I,new I,new I,new I],ki=new I,Yc=new mi,Zr=new I,Qr=new I,ea=new I,Ws=new I,qs=new I,fr=new I,go=new I,Jc=new I,$c=new I,pr=new I,xb=[1,0,0,0,1,0,0,0,1];function kh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pr.fromArray(i,r);let o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),c=e.dot(pr),l=t.dot(pr),u=n.dot(pr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var pn=new I,Zc=new Me,vb=0,At=class extends Gi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zd,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix3(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.array)}};var ya=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},_b=new mi,bo=new I,Gh=new I,ii=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_b.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bo.subVectors(e,this.center);let t=bo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(bo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bo.copy(e.center).add(Gh)),this.expandByPoint(bo.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yb=0,Si=new Ye,Vh=new un,ta=new I,fi=new mi,xo=new mi,Ji=new I,Qc=new I,el=new I,St=class i extends Gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yb++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W0(e)?Ma:ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,t,n){return Si.makeTranslation(e,t,n),this.applyMatrix4(Si),this}scale(e,t,n){return Si.makeScale(e,t,n),this.applyMatrix4(Si),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ta).negate(),this.translate(ta.x,ta.y,ta.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Qc.addVectors(this.boundingBox.min,fi.min),el.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Qc),this.boundingBox.expandByPoint(el)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ii);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];xo.setFromBufferAttribute(o),this.morphTargetsRelative?(Qc.addVectors(fi.min,xo.min),el.addVectors(fi.max,xo.max),fi.expandByPoint(Qc),fi.expandByPoint(el)):(fi.expandByPoint(xo.min),fi.expandByPoint(xo.max))}fi.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ji.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ji));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ji.fromBufferAttribute(o,l),c&&(ta.fromBufferAttribute(e,l),Ji.add(ta)),s=Math.max(s,n.distanceToSquared(Ji))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,c[L]=new I;let u=new I,h=new I,d=new I,f=new Me,p=new Me,b=new Me,m=new I,g=new I;function v(L,R,F){l[L]=l[R]=l[F]=1,u.fromBufferAttribute(n,L),h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,F),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),b.fromBufferAttribute(r,F),h.sub(u),d.sub(u),p.sub(f),b.sub(f);let B=1/(p.x*b.y-b.x*p.y);isFinite(B)&&(m.copy(h).multiplyScalar(b.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-b.x).multiplyScalar(B),o[L].add(m),o[R].add(m),o[F].add(m),c[L].add(g),c[R].add(g),c[F].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,R=_.length;L<R;++L){let F=_[L],B=F.start,U=F.count;for(let H=B,J=Math.min(e.count,B+U);H<J;H+=3)v(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let M=new I,T=new I,S=new I,x=new I;function w(L){S.fromBufferAttribute(s,L),x.copy(S);let R=o[L];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),T.crossVectors(x,R);let B=T.dot(c[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,B)}for(let L=0,R=n.count;L<R;++L)l[L]&&w(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,c=new I,l=new I,u=new I,h=new I;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),b=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,m),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,p),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,m),o.add(u),c.add(u),l.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ji.fromBufferAttribute(e,t),Ji.normalize(),e.setXYZ(t,Ji.x,Ji.y,Ji.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u),f=0,p=0;for(let b=0,m=c.length;b<m;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*u;for(let g=0;g<u;g++)d[p++]=l[f++]}return new At(d,u,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},As=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zd,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vp(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new I,es=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Hu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Fo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Fo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Hd(e,this.data.array)}},Hh=new I,Mb=new I,Sb=new et,pi=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hh.subVectors(n,t).cross(Mb.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sb.getNormalMatrix(e),s=this.coplanarPoint(Hh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wb=0,Zn=class extends Gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wb++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=za,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bd,this.blendDst=xd,this.blendEquation=Nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cl,this.stencilZFail=Cl,this.stencilZPass=Cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Me().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Me().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Sa=class extends Zn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na,vo=new I,ia=new I,sa=new I,ra=new Me,_o=new Me,Wm=new Ye,tl=new I,yo=new I,nl=new I,_p=new Me,Wh=new Me,yp=new Me,zo=class extends un{constructor(e=new Sa){if(super(),this.isSprite=!0,this.type="Sprite",na===void 0){na=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new As(t,5);na.setIndex([0,1,2,0,2,3]),na.setAttribute("position",new es(n,3,0,!1)),na.setAttribute("uv",new es(n,2,3,!1))}this.geometry=na,this.material=e,this.center=new Me(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ia.setFromMatrixScale(this.matrixWorld),Wm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ia.multiplyScalar(-sa.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;il(tl.set(-.5,-.5,0),sa,a,ia,s,r),il(yo.set(.5,-.5,0),sa,a,ia,s,r),il(nl.set(.5,.5,0),sa,a,ia,s,r),_p.set(0,0),Wh.set(1,0),yp.set(1,1);let o=e.ray.intersectTriangle(tl,yo,nl,!1,vo);if(o===null&&(il(yo.set(-.5,.5,0),sa,a,ia,s,r),Wh.set(0,1),o=e.ray.intersectTriangle(tl,nl,yo,!1,vo),o===null))return;let c=e.ray.origin.distanceTo(vo);c<e.near||c>e.far||t.push({distance:c,point:vo.clone(),uv:_a.getInterpolation(vo,tl,yo,nl,_p,Wh,yp,new Me),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function il(i,e,t,n,s,r){ra.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_o.x=r*ra.x-s*ra.y,_o.y=s*ra.x+r*ra.y):_o.copy(ra),i.copy(e),i.x+=_o.x,i.y+=_o.y,i.applyMatrix4(Wm)}var Ms=new I,qh=new I,sl=new I,rl=new I,Mr=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qh.copy(e).add(t).multiplyScalar(.5),sl.copy(t).sub(e).normalize(),rl.copy(this.origin).sub(qh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sl),o=rl.dot(this.direction),c=-rl.dot(sl),l=rl.lengthSq(),u=Math.abs(1-a*a),h,d,f,p;if(u>0)if(h=a*c-o,d=a*o-c,p=r*u,h>=0)if(d>=-p)if(d<=p){let b=1/u;h*=b,d*=b,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-p?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=p?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(qh).addScaledVector(sl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(o=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,b=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,_=n.z-a.z,M=Math.abs(c),T=Math.abs(l),S=Math.abs(u),x,w,L,R,F,B,U,H,J,O,C,G;if(M>=T&&M>=S?(L=c,B=h,J=p,G=g,c>=0?(x=l,w=u,R=d,F=f,U=b,H=m,O=v,C=_):(x=u,w=l,R=f,F=d,U=m,H=b,O=_,C=v)):T>=S?(L=l,B=d,J=b,G=v,l>=0?(x=u,w=c,R=f,F=h,U=m,H=p,O=_,C=g):(x=c,w=u,R=h,F=f,U=p,H=m,O=g,C=_)):(L=u,B=f,J=m,G=_,u>=0?(x=c,w=l,R=h,F=d,U=p,H=b,O=g,C=v):(x=l,w=c,R=d,F=h,U=b,H=p,O=v,C=g)),L===0)return null;let j=x/L,q=w/L,Z=1/L,fe=R-j*B,Fe=F-q*B,ee=U-j*J,pe=H-q*J,ae=O-j*G,de=C-q*G,ue=ae*pe-de*ee,Re=fe*de-Fe*ae,we=ee*Fe-pe*fe;if(s){if(ue<0||Re<0||we<0)return null}else if((ue<0||Re<0||we<0)&&(ue>0||Re>0||we>0))return null;let ye=ue+Re+we;if(ye===0)return null;let De=Z*(ue*B+Re*J+we*G);return(ye>0?De<0:De>0)?null:this.at(De/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},si=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mp=new Ye,mr=new Mr,al=new ii,Sp=new I,ol=new I,cl=new I,ll=new I,wp=new I,Tp=new I,Ap=new I,ul=new Me,hl=new Me,dl=new Me,Xh=new pt,fl=new pt,Ep=new I,pl=new I,Ge=class extends un{constructor(e=new St,t=new si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){fl.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(Xh.fromBufferAttribute(a[l],t),o?fl.addScaledVector(Xh,h):fl.addScaledVector(Xh.sub(n),h))}n.add(fl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),mr.copy(e.ray).recast(e.near),!(al.containsPoint(mr.origin)===!1&&(mr.intersectSphere(al,Sp)===null||mr.origin.distanceToSquared(Sp)>(e.far-e.near)**2))&&(Mp.copy(r).invert(),mr.copy(e.ray).applyMatrix4(Mp),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=_;M<T;M+=3){let S=o.getX(M),x=o.getX(M+1),w=o.getX(M+2);s=ml(this,g,e,n,l,u,h,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=o.getX(m),_=o.getX(m+1),M=o.getX(m+2);s=ml(this,a,e,n,l,u,h,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,b=d.length;p<b;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),_=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=v,T=_;M<T;M+=3){let S=M,x=M+1,w=M+2;s=ml(this,g,e,n,l,u,h,S,x,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let m=p,g=b;m<g;m+=3){let v=m,_=m+1,M=m+2;s=ml(this,a,e,n,l,u,h,v,_,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Tb(i,e,t,n,s,r,a,o){let c;if(e.side===Un?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===is,o),c===null)return null;pl.copy(o),pl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pl);return l<t.near||l>t.far?null:{distance:l,point:pl.clone(),object:i}}function ml(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,ol),i.getVertexAttribute("position",c,cl),i.getVertexAttribute("position",l,ll);let u=Tb(i,e,t,n,ol,cl,ll,Ep);if(u){let h=new I;_a.getBarycoord(Ep,ol,cl,ll,h),s&&(i.getVertexAttribute("uv",o,ul),i.getVertexAttribute("uv",c,hl),i.getVertexAttribute("uv",l,dl),u.uv=new Me().addScaledVector(ul,h.x).addScaledVector(hl,h.y).addScaledVector(dl,h.z)),r&&(i.getVertexAttribute("uv1",o,ul),i.getVertexAttribute("uv1",c,hl),i.getVertexAttribute("uv1",l,dl),u.uv1=new Me().addScaledVector(ul,h.x).addScaledVector(hl,h.y).addScaledVector(dl,h.z)),a&&(i.getVertexAttribute("normal",o,wp),i.getVertexAttribute("normal",c,Tp),i.getVertexAttribute("normal",l,Ap),u.normal=new I().addScaledVector(wp,h.x).addScaledVector(Tp,h.y).addScaledVector(Ap,h.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new I,materialIndex:0};_a.getNormal(ol,cl,ll,d.normal),u.face=d,u.barycoord=h}return u}var Mo=new pt,Rp=new pt,Cp=new pt,Pp=new pt,So=new pt,gl=new I,jh=new ii,Ip=new Ye,Kh=new Mr,ko=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=td,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new mi),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gl),this.boundingBox.expandByPoint(gl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ii),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,gl),this.boundingSphere.expandByPoint(gl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jh.copy(this.boundingSphere),jh.applyMatrix4(s),e.ray.intersectsSphere(jh)!==!1&&(Ip.copy(s).invert(),Kh.copy(e.ray).applyMatrix4(Ip),!(this.boundingBox!==null&&Kh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Kh)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(So.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,So),n.x=So.x,n.y=So.y,n.z=So.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===td?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Am?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Rp.fromBufferAttribute(s.attributes.skinIndex,e),Cp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Mo.copy(t),t.set(0,0,0,0)):(Mo.set(t.x,t.y,t.z,1),t.set(0,0,0)),Mo.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Cp.getComponent(r);if(a!==0){let o=Rp.getComponent(r);Pp.copy(Mo).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Pp,a)}}return t.isVector4&&(t.w=Mo.w),t.applyMatrix4(this.bindMatrixInverse)}},wa=class extends un{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ta=class extends Tn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=jt,u=jt,h,d){super(null,a,o,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Lp=new Ye,Ab=new Ye,Go=class i{constructor(e=[],t=[]){this.uuid=qi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Ab;Lp.multiplyMatrices(o,t[r]),Lp.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ta(t,e,e,Ri,ei);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new wa),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},Vi=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},aa=new Ye,Dp=new Ye,bl=[],Np=new mi,Eb=new Ye,wo=new Ge,To=new ii,Sr=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Eb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),Np.copy(e.boundingBox).applyMatrix4(aa),this.boundingBox.union(Np)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ii),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,aa),To.copy(e.boundingSphere).applyMatrix4(aa),this.boundingSphere.union(To)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wo.geometry=this.geometry,wo.material=this.material,wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(n),e.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,aa),Dp.multiplyMatrices(n,aa),wo.matrixWorld=Dp,wo.raycast(e,bl);for(let a=0,o=bl.length;a<o;a++){let c=bl[a];c.instanceId=r,c.object=this,t.push(c)}bl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,ou,ei));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gr=new ii,Rb=new Me(.5,.5),xl=new I,Ks=class{constructor(e=new pi,t=new pi,n=new pi,s=new pi,r=new pi,a=new pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],p=r[8],b=r[9],m=r[10],g=r[11],v=r[12],_=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,f-u,g-p,T-v).normalize(),s[1].setComponents(l+a,f+u,g+p,T+v).normalize(),s[2].setComponents(l+o,f+h,g+b,T+_).normalize(),s[3].setComponents(l-o,f-h,g-b,T-_).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(l-c,f-d,g-m,T-M).normalize();else if(s[4].setComponents(l-c,f-d,g-m,T-M).normalize(),t===Ti)s[5].setComponents(l+c,f+d,g+m,T+M).normalize();else if(t===pa)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){gr.center.set(0,0,0);let t=Rb.distanceTo(e.center);return gr.radius=.7071067811865476+t,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(xl.x=s.normal.x>0?e.max.x:e.min.x,xl.y=s.normal.y>0?e.max.y:e.min.y,xl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fp=new Ye,kl=class i{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ks),n[s].setFromProjectionMatrix(Fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ks),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Aa=class extends Zn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Gl=new I,Vl=new I,Up=new Ye,Ao=new Mr,vl=new ii,Yh=new I,Op=new I,wr=class extends un{constructor(e=new St,t=new Aa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Gl.fromBufferAttribute(t,s-1),Vl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Gl.distanceTo(Vl);e.setAttribute("lineDistance",new Qe(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vl.copy(n.boundingSphere),vl.applyMatrix4(s),vl.radius+=r,e.ray.intersectsSphere(vl)===!1)return;Up.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(Up);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=u.getX(b),v=u.getX(b+1),_=_l(this,e,Ao,c,g,v,b);_&&t.push(_)}if(this.isLineLoop){let b=u.getX(p-1),m=u.getX(f),g=_l(this,e,Ao,c,b,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let b=f,m=p-1;b<m;b+=l){let g=_l(this,e,Ao,c,b,b+1,b);g&&t.push(g)}if(this.isLineLoop){let b=_l(this,e,Ao,c,p-1,f,p-1);b&&t.push(b)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _l(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Gl.fromBufferAttribute(o,s),Vl.fromBufferAttribute(o,r),t.distanceSqToSegment(Gl,Vl,Yh,Op)>n)return;Yh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Yh);if(!(l<e.near||l>e.far))return{distance:l,point:Op.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Bp=new I,zp=new I,Vo=class extends wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bp.fromBufferAttribute(t,s),zp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bp.distanceTo(zp);e.setAttribute("lineDistance",new Qe(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ho=class extends wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Ea=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kp=new Ye,id=new Mr,yl=new ii,Ml=new I,Tr=class extends un{constructor(e=new St,t=new Ea){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(s),yl.radius+=r,e.ray.intersectsSphere(yl)===!1)return;kp.copy(s).invert(),id.copy(e.ray).applyMatrix4(kp);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,b=f;p<b;p++){let m=l.getX(p);Ml.fromBufferAttribute(h,m),Gp(Ml,m,c,s,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=d,b=f;p<b;p++)Ml.fromBufferAttribute(h,p),Gp(Ml,p,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Gp(i,e,t,n,s,r,a){let o=id.distanceSqToPoint(i);if(o<t){let c=new I;id.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wo=class extends Tn{constructor(e=[],t=Ns,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ys=class extends Tn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Es=class extends Tn{constructor(e,t,n=Wi,s,r,a,o=jt,c=jt,l,u=Qi,h=1){if(u!==Qi&&u!==rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},qo=class extends Es{constructor(e,t=Wi,n=Ns,s,r,a=jt,o=jt,c,l=Qi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Tn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function p(b,m,g,v,_,M,T,S,x,w,L){let R=M/x,F=T/w,B=M/2,U=T/2,H=S/2,J=x+1,O=w+1,C=0,G=0,j=new I;for(let q=0;q<O;q++){let Z=q*F-U;for(let fe=0;fe<J;fe++){let Fe=fe*R-B;j[b]=Fe*v,j[m]=Z*_,j[g]=H,l.push(j.x,j.y,j.z),j[b]=0,j[m]=0,j[g]=S>0?1:-1,u.push(j.x,j.y,j.z),h.push(fe/x),h.push(1-q/w),C+=1}}for(let q=0;q<w;q++)for(let Z=0;Z<x;Z++){let fe=d+Z+J*q,Fe=d+Z+J*(q+1),ee=d+(Z+1)+J*(q+1),pe=d+(Z+1)+J*q;c.push(fe,Fe,pe),c.push(Fe,ee,pe),G+=6}o.addGroup(f,G,L),f+=G,d+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ri=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],p=0,b=[],m=n/2,g=0;v(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function v(){let M=new I,T=new I,S=0,x=(t-e)/n;for(let w=0;w<=r;w++){let L=[],R=w/r,F=R*(t-e)+e;for(let B=0;B<=s;B++){let U=B/s,H=U*c+o,J=Math.sin(H),O=Math.cos(H);T.x=F*J,T.y=-R*n+m,T.z=F*O,h.push(T.x,T.y,T.z),M.set(J,x,O).normalize(),d.push(M.x,M.y,M.z),f.push(U,1-R),L.push(p++)}b.push(L)}for(let w=0;w<s;w++)for(let L=0;L<r;L++){let R=b[L][w],F=b[L+1][w],B=b[L+1][w+1],U=b[L][w+1];(e>0||L!==0)&&(u.push(R,F,U),S+=3),(t>0||L!==r-1)&&(u.push(F,B,U),S+=3)}l.addGroup(g,S,0),g+=S}function _(M){let T=p,S=new Me,x=new I,w=0,L=M===!0?e:t,R=M===!0?1:-1;for(let B=1;B<=s;B++)h.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let F=p;for(let B=0;B<=s;B++){let H=B/s*c+o,J=Math.cos(H),O=Math.sin(H);x.x=L*O,x.y=m*R,x.z=L*J,h.push(x.x,x.y,x.z),d.push(0,R,0),S.x=J*.5+.5,S.y=O*.5*R+.5,f.push(S.x,S.y),p++}for(let B=0;B<s;B++){let U=T+B,H=F+B;M===!0?u.push(H,H+1,U):u.push(H+1,H,U),w+=3}l.addGroup(g,w,M===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jo=class i extends ri{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],d=n[s+1]-u,f=(a-u)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Me:new I);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new I,s=[],r=[],a=[],o=new I,c=new Ye;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ra=class extends gi{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Me){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*u-f*h+this.aX,l=d*h+f*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hl=class extends Ra{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Wd(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Vp=new I,Hp=new I,Jh=new Wd,$h=new Wd,Zh=new Wd,Js=class extends gi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new I){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(Hp.subVectors(s[0],s[1]).add(s[0]),l=Hp);let h=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Vp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Vp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),f),b=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);b<1e-4&&(b=1),p<1e-4&&(p=b),m<1e-4&&(m=b),Jh.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,p,b,m),$h.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,p,b,m),Zh.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,p,b,m)}else this.curveType==="catmullrom"&&(Jh.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),$h.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Zh.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Jh.calc(c),$h.calc(c),Zh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new I().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wp(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Cb(i,e){let t=1-i;return t*t*e}function Pb(i,e){return 2*(1-i)*i*e}function Ib(i,e){return i*i*e}function Io(i,e,t,n){return Cb(i,e)+Pb(i,t)+Ib(i,n)}function Lb(i,e){let t=1-i;return t*t*t*e}function Db(i,e){let t=1-i;return 3*t*t*i*e}function Nb(i,e){return 3*(1-i)*i*i*e}function Fb(i,e){return i*i*i*e}function Lo(i,e,t,n,s){return Lb(i,e)+Db(i,t)+Nb(i,n)+Fb(i,s)}var Ko=class extends gi{constructor(e=new Me,t=new Me,n=new Me,s=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(e,s.x,r.x,a.x,o.x),Lo(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wl=class extends gi{constructor(e=new I,t=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Lo(e,s.x,r.x,a.x,o.x),Lo(e,s.y,r.y,a.y,o.y),Lo(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends gi{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ql=class extends gi{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jo=class extends gi{constructor(e=new Me,t=new Me,n=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Me){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Io(e,s.x,r.x,a.x),Io(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$o=class extends gi{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Io(e,s.x,r.x,a.x),Io(e,s.y,r.y,a.y),Io(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return n.set(Wp(o,c.x,l.x,u.x,h.x),Wp(o,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Me().fromArray(s))}return this}},sd=Object.freeze({__proto__:null,ArcCurve:Hl,CatmullRomCurve3:Js,CubicBezierCurve:Ko,CubicBezierCurve3:Wl,EllipseCurve:Ra,LineCurve:Yo,LineCurve3:ql,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:$o,SplineCurve:Zo}),Xl=class extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new sd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new sd[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Qo=class extends Xl{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yo(this.currentPoint.clone(),new Me(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jo(this.currentPoint.clone(),new Me(e,t),new Me(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ko(this.currentPoint.clone(),new Me(e,t),new Me(n,s),new Me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new Ra(e,t,n,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ca=class extends Qo{constructor(e){super(e),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Qo().fromJSON(s))}return this}};function Ub(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=qm(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Gb(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let u=o,h=c;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<c&&(c=p),f>u&&(u=f),p>h&&(h=p)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return ec(r,a,t,o,c,l,0),a}function qm(i,e,t,n,s){let r;if(s===Zb(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=qp(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=qp(a/n|0,i[a],i[a+1],r);return r&&Pa(r,r.next)&&(nc(r),r=r.next),r}function Ar(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Pa(t,t.next)||sn(t.prev,t,t.next)===0)){if(nc(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ec(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Xb(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Bb(i,n,s,r):Ob(i)){e.push(c.i,i.i,l.i),nc(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=zb(Ar(i),e),ec(i,e,t,n,s,r,2)):a===2&&kb(i,e,t,n,s,r):ec(Ar(i),e,t,n,s,r,1);break}}}function Ob(i){let e=i.prev,t=i,n=i.next;if(sn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,u=Math.min(s,r,a),h=Math.min(o,c,l),d=Math.max(s,r,a),f=Math.max(o,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=h&&p.y<=f&&Eo(s,o,r,c,a,l,p.x,p.y)&&sn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Bb(i,e,t,n){let s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,d=a.y,f=Math.min(o,c,l),p=Math.min(u,h,d),b=Math.max(o,c,l),m=Math.max(u,h,d),g=rd(f,p,e,t,n),v=rd(b,m,e,t,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=g&&M&&M.z<=v;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Eo(o,u,c,h,l,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Eo(o,u,c,h,l,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=b&&_.y>=p&&_.y<=m&&_!==s&&_!==a&&Eo(o,u,c,h,l,d,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=v;){if(M.x>=f&&M.x<=b&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&Eo(o,u,c,h,l,d,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Pa(n,s)&&jm(n,t,t.next,s)&&tc(n,s)&&tc(s,n)&&(e.push(n.i,t.i,s.i),nc(t),nc(t.next),t=i=s),t=t.next}while(t!==i);return Ar(t)}function kb(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Yb(a,o)){let c=Km(a,o);a=Ar(a,a.next),c=Ar(c,c.next),ec(a,e,t,n,s,r,0),ec(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gb(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=qm(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Kb(l))}s.sort(Vb);for(let r=0;r<s.length;r++)t=Hb(s[r],t);return t}function Vb(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Hb(i,e){let t=Wb(i,e);if(!t)return e;let n=Km(t,i);return Ar(n,n.next),Ar(t,t.next)}function Wb(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Pa(i,t))return t;do{if(Pa(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&Xm(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);tc(t,i)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&qb(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function qb(i,e){return sn(i.prev,i,e.prev)<0&&sn(e.next,i,i.next)<0}function Xb(i,e,t,n){let s=i;do s.z===0&&(s.z=rd(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jb(s)}function jb(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function rd(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Kb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Xm(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Eo(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Xm(i,e,t,n,s,r,a,o)}function Yb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Jb(i,e)&&(tc(i,e)&&tc(e,i)&&$b(i,e)&&(sn(i.prev,i,e.prev)||sn(i,e.prev,e))||Pa(i,e)&&sn(i.prev,i,i.next)>0&&sn(e.prev,e,e.next)>0)}function sn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Pa(i,e){return i.x===e.x&&i.y===e.y}function jm(i,e,t,n){let s=wl(sn(i,e,t)),r=wl(sn(i,e,n)),a=wl(sn(t,n,i)),o=wl(sn(t,n,e));return!!(s!==r&&a!==o||s===0&&Sl(i,t,e)||r===0&&Sl(i,n,e)||a===0&&Sl(t,i,n)||o===0&&Sl(t,e,n))}function Sl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wl(i){return i>0?1:i<0?-1:0}function Jb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jm(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function tc(i,e){return sn(i.prev,i,i.next)<0?sn(i,e,i.next)>=0&&sn(i,i.prev,e)>=0:sn(i,e,i.prev)<0||sn(i,i.next,e)<0}function $b(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Km(i,e){let t=ad(i.i,i.x,i.y),n=ad(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qp(i,e,t,n){let s=ad(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function nc(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ad(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zb(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var od=class{static triangulate(e,t,n=2){return Ub(e,t,n)}},ha=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Xp(e),jp(n,e);let a=e.length;t.forEach(Xp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,jp(n,t[c]);let o=od.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Xp(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function jp(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ic=class i extends St{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ct(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,h=new I,d=new Me,f=new I,p=new I,b=new I,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(p)}for(let v=0;v<=t;v++){let _=n+v*u*s,M=Math.sin(_),T=Math.cos(_);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*M,h.y=e[S].y,h.z=e[S].x*T,a.push(h.x,h.y,h.z),d.x=v/t,d.y=S/(e.length-1),o.push(d.x,d.y);let x=c[3*S+0]*M,w=c[3*S+1],L=c[3*S+0]*T;l.push(x,w,L)}}for(let v=0;v<t;v++)for(let _=0;_<e.length-1;_++){let M=_+v*e.length,T=M,S=M+e.length,x=M+e.length+1,w=M+1;r.push(T,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new Qe(a,3)),this.setAttribute("uv",new Qe(o,2)),this.setAttribute("normal",new Qe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Fn=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,h=e/o,d=t/c,f=[],p=[],b=[],m=[];for(let g=0;g<u;g++){let v=g*d-a;for(let _=0;_<l;_++){let M=_*h-r;p.push(M,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<o;v++){let _=v+l*g,M=v+l*(g+1),T=v+1+l*(g+1),S=v+1+l*g;f.push(_,M,S),f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var sc=class i extends St{constructor(e=new Ca([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(a,2));function l(u){let h=s.length/3,d=u.extractPoints(t),f=d.shape,p=d.holes;ha.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];ha.isClockWise(v)===!0&&(p[m]=v.reverse())}let b=ha.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];f=f.concat(v)}for(let m=0,g=f.length;m<g;m++){let v=f[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,g=b.length;m<g;m++){let v=b[m],_=v[0]+h,M=v[1]+h,T=v[2]+h;n.push(_,M,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Qb(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function Qb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Hi=class i extends St{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new I,d=new I,f=[],p=[],b=[],m=[];for(let g=0;g<=n;g++){let v=[],_=g/n,M=a+_*o,T=e*Math.cos(M),S=Math.sqrt(e*e-T*T),x=0;g===0&&a===0?x=.5/t:g===n&&c===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let L=w/t,R=s+L*r;h.x=-S*Math.cos(R),h.y=T,h.z=S*Math.sin(R),p.push(h.x,h.y,h.z),d.copy(h).normalize(),b.push(d.x,d.y,d.z),m.push(L+x,1-_),v.push(l++)}u.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let _=u[g][v+1],M=u[g][v],T=u[g+1][v],S=u[g+1][v+1];(g!==0||a>0)&&f.push(_,M,S),(g!==n-1||c<Math.PI)&&f.push(M,T,S)}this.setIndex(f),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(b,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Er=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],d=new I,f=new I,p=new I;for(let b=0;b<=n;b++){let m=a+b/n*o;for(let g=0;g<=s;g++){let v=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),u.push(p.x,p.y,p.z),h.push(g/s),h.push(b/n)}}for(let b=1;b<=n;b++)for(let m=1;m<=s;m++){let g=(s+1)*b+m-1,v=(s+1)*(b-1)+m-1,_=(s+1)*(b-1)+m,M=(s+1)*b+m;c.push(g,v,M),c.push(v,_,M)}this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var rc=class i extends St{constructor(e=new $o(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,c=new I,l=new Me,u=new I,h=[],d=[],f=[],p=[];b(),this.setIndex(p),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function b(){for(let _=0;_<t;_++)m(_);m(r===!1?t:0),v(),g()}function m(_){u=e.getPointAt(_/t,u);let M=a.normals[_],T=a.binormals[_];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,w=Math.sin(x),L=-Math.cos(x);c.x=L*M.x+w*T.x,c.y=L*M.y+w*T.y,c.z=L*M.z+w*T.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,h.push(o.x,o.y,o.z)}}function g(){for(let _=1;_<=t;_++)for(let M=1;M<=s;M++){let T=(s+1)*(_-1)+(M-1),S=(s+1)*_+(M-1),x=(s+1)*_+M,w=(s+1)*(_-1)+M;p.push(T,S,w),p.push(S,x,w)}}function v(){for(let _=0;_<=t;_++)for(let M=0;M<=s;M++)l.x=_/t,l.y=M/s,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new sd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Kp(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Kp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xn(i){let e={};for(let t=0;t<i.length;t++){let n=Or(i[t]);for(let s in n)e[s]=n[s]}return e}function Kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ex(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var qu={clone:Or,merge:Xn},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=nx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Or(e.uniforms),this.uniformsGroups=ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Me().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},jl=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ot=class extends Zn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vu,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qn=class extends Ot{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Me(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ai('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Ia=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ro(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function ix(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Yp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function sx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var ts=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends ts{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:br,endingEnd:br}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xr:r=e,o=2*t-n;break;case Do:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case xr:a=e,c=2*n-t;break;case Do:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),b=p*p,m=b*p,g=-d*m+2*d*b-d*p,v=(1+d)*m+(-1.5-2*d)*b+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*b+.5*p,M=f*m-f*b;for(let T=0;T!==o;++T)r[T]=g*a[u+T]+v*a[l+T]+_*a[c+T]+M*a[h+T];return r}},ac=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}},Jl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends ts{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),b=1-p;for(let m=0;m!==o;++m)r[m]=a[l+m]*b+a[c+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let b=a[l+p],m=a[c+p],g=f*d+p*2,v=h[g],_=h[g+1],M=e*d+p*2,T=u[M],S=u[M+1],x=ax(n,t,v,T,s);r[p]=Ym(x,b,_,S,m)}return r}};function Ym(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function rx(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function ax(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ym(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=rx(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ai=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ro(e.settings)&&(n.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case Rl:t=this.InterpolantFactoryMethodSmooth;break;case nd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return Rl;case this.InterpolantFactoryMethodBezier:return nd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ro(this.settings)&&(Jp(this.settings.inTangents,e),Jp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ro(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){je("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&X0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*n,d=h-n,f=h+n;for(let p=0;p!==n;++p){let b=t[h+p];if(b!==t[d+p]||b!==t[f+p]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ro(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Jp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function $p(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=_r;var Rs=class extends ai{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=vr;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};oc.prototype.ValueTypeName="color";var Cs=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};Cs.prototype.ValueTypeName="number";var Zl=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)kt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ps=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}};Ps.prototype.ValueTypeName="quaternion";Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ai{constructor(e,t,n){super(e,t,n)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=vr;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var $s=class extends ai{constructor(e,t,n,s){super(e,t,n,s)}};$s.prototype.ValueTypeName="vector";var Rr=class{constructor(e="",t=-1,n=[],s=Gu){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=qi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(cx(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=ix(c);c=Yp(c,1,u),l=Yp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Cs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ox(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Cs;case"vector":case"vector2":case"vector3":case"vector4":return $s;case"color":return oc;case"quaternion":return Ps;case"bool":case"boolean":return Rs;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function cx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=ox(i.type);if(i.times===void 0){let n=[],s=[];sx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ro(i.settings)&&(t.settings={inTangents:js(i.settings.inTangents,Float32Array),outTangents:js(i.settings.outTangents,Float32Array)}),t}var Zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Zp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Zp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Zp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var La=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],p=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xu=new La,ns=class{constructor(e){this.manager=e!==void 0?e:Xu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ns.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss={},cd=class extends Error{constructor(e,t){super(e),this.response=t}},Da=class extends ns{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Zi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Ss[e]!==void 0){Ss[e].push({onLoad:t,onProgress:n,onError:s});return}Ss[e]=[],Ss[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=Ss[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,b=0,m=new ReadableStream({start(g){v();function v(){h.read().then(({done:_,value:M})=>{if(_)g.close();else{b+=M.byteLength;let T=new ProgressEvent("progress",{lengthComputable:p,loaded:b,total:f});for(let S=0,x=u.length;S<x;S++){let w=u[S];w.onProgress&&w.onProgress(T)}g.enqueue(M),v()}},_=>{g.error(_)})}}});return new Response(m)}else throw new cd(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(p=>f.decode(p))}}}).then(l=>{Zi.add(`file:${e}`,l);let u=Ss[e];delete Ss[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=Ss[e];if(u===void 0)throw this.manager.itemError(e),l;delete Ss[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var oa=new WeakMap,Ql=class extends ns{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=oa.get(a);h===void 0&&(h=[],oa.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=ma("img");function c(){u(),t&&t(this);let h=oa.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}oa.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Zi.remove(`image:${e}`);let d=oa.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(h)}oa.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Zi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Cr=class extends ns{constructor(e){super(e)}load(e,t,n,s){let r=new Tn,a=new Ql(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Na=class extends un{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Qh=new Ye,Qp=new I,em=new I,Fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qp),em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(em),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===pa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tl=new I,Al=new kt,$i=new I,cc=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tl,Al,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,$i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tl,Al,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tl,Al,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Xs=new I,tm=new Me,nm=new Me,Sn=class extends cc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Co*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yr*2*Math.atan(Math.tan(Co*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z),Xs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xs.x,Xs.y).multiplyScalar(-e/Xs.z)}getViewSize(e,t){return this.getViewBounds(e,tm,nm),t.subVectors(nm,tm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Co*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ld=class extends Fa{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Pr=class extends Na{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ld}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ud=class extends Fa{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},Ir=class extends Na{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ls=class extends cc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},hd=class extends Fa{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zs=class extends Na{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new hd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ds=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},lc=class extends St{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ed=new WeakMap,uc=class extends ns{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Zi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{ed.has(a)===!0?(s&&s(ed.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Zi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),ed.set(c,l),Zi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Zi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ca=-90,la=1,Ua=class extends un{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Sn(ca,la,e,t);s.layers=this.layers,this.add(s);let r=new Sn(ca,la,e,t);r.layers=this.layers,this.add(r);let a=new Sn(ca,la,e,t);a.layers=this.layers,this.add(a);let o=new Sn(ca,la,e,t);o.layers=this.layers,this.add(o);let c=new Sn(ca,la,e,t);c.layers=this.layers,this.add(c);let l=new Sn(ca,la,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},eu=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tu=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(n,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){o.setValue(n,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){kt.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){let a=this._workIndex*r;kt.multiplyQuaternionsFlat(e,a,e,t,e,n),kt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[n+a]*s}}},Xd="\\[\\]\\.:\\/",lx=new RegExp("["+Xd+"]","g"),jd="[^"+Xd+"]",ux="[^"+Xd.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",jd),dx=/(WCOD+)?/.source.replace("WCOD",ux),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jd),px=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jd),mx=new RegExp("^"+hx+dx+fx+px+"$"),gx=["material","materials","bones","map"],El=["__proto__","constructor","prototype"],dd=class{constructor(e,t,n){let s=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lx,"")}static parseTrackName(e){let t=mx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(El.includes(n)||El.includes(t.objectIndex)||El.includes(s)||El.includes(r)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=dd;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nu=class{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:br,endingEnd:br};for(let l=0;l!==a;++l){let u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Rm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Pm:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Gu:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,s=this.time+e,r=this._loopCount,a=n===Cm;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===Em){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){let s=this._interpolantSettings,r=s.endingStart,a=s.endingEnd;if(n?(s.endingStart=xr,s.endingEnd=xr):(e?s.endingStart=this.zeroSlopeAtStart?xr:br:s.endingStart=Do,t?s.endingEnd=this.zeroSlopeAtEnd?xr:br:s.endingEnd=Do),s.endingStart!==r||s.endingEnd!==a){let o=this._interpolants;for(let c=0,l=o.length;c!==l;++c)o[c]._cachedIndex=0}}_scheduleFading(e,t,n){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=n,this}},bx=new Float32Array(1),Oa=class extends Gi{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,u=l.get(c);u===void 0&&(u=new Map,l.set(c,u));for(let h=0;h!==r;++h){let d=s[h],f=d.name,p=u.get(f);if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,c,f));continue}let b=t&&t._propertyBindings[h].binding.parsedPath;p=new tu(Vt.create(n,f,b),d.ValueTypeName,d.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,c,f),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip.get(s);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let s=this._actions,r=this._actionsByClip,a=r.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,r.set(t,a);else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a.get(r),c=o.knownActions,l=c[c.length-1],u=e._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),e._byClipCacheIndex=null;let h=o.actionByRoot,d=(e._localRoot||this._root).uuid;h.delete(d),c.length===0&&a.delete(r),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){let r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){let s=this._bindingsByRootAndName,r=this._bindings,a=s.get(t);a===void 0&&(a=new Map,s.set(t,a)),a.set(n,e),e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a.get(s),c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),o.delete(r),o.size===0&&a.delete(s)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ac(new Float32Array(2),new Float32Array(2),1,bx),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){let s=t||this._root,r=s.uuid,a=typeof e=="string"?Rr.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip.get(o),l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Gu),c!==void 0){let h=c.actionByRoot.get(r);if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let u=new nu(this,a,t,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(e,t){let n=t||this._root,s=n.uuid,r=typeof e=="string"?Rr.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip.get(a);return o!==void 0&&o.actionByRoot.get(s)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0,this._actions[t]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,s=this._actionsByClip,r=s.get(n);if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let u=l._cacheIndex,h=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,t[u]=h,t.pop(),this._removeInactiveBindingsForAction(l)}s.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let a of n.values()){let o=a.actionByRoot.get(t);o!==void 0&&(this._deactivateAction(o),this._removeInactiveAction(o))}let s=this._bindingsByRootAndName,r=s.get(t);if(r!==void 0)for(let a of r.values())a.restoreOriginalState(),this._removeInactiveBinding(a)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var fd=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Kd(i,e,t,n){let s=xx(n);switch(t){case Ld:return i*e;case ou:return i*e/s.components*s.byteLength;case cu:return i*e/s.components*s.byteLength;case er:return i*e*2/s.components*s.byteLength;case lu:return i*e*2/s.components*s.byteLength;case Dd:return i*e*3/s.components*s.byteLength;case Ri:return i*e*4/s.components*s.byteLength;case uu:return i*e*4/s.components*s.byteLength;case pc:case mc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case gc:case bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case du:case pu:return Math.max(i,16)*Math.max(e,8)/4;case hu:case fu:return Math.max(i,8)*Math.max(e,8)/2;case mu:case gu:case xu:case vu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bu:case xc:case _u:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Mu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Su:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Tu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Au:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Eu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Cu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Du:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Fu:case Uu:case Ou:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bu:case zu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case vc:case ku:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xx(i){switch(i){case oi:case Rd:return{byteLength:1,components:1};case Ga:case Cd:case On:return{byteLength:2,components:1};case ru:case au:return{byteLength:2,components:4};case Wi:case su:case ei:return{byteLength:4,components:1};case Pd:case Id:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function bg(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _x(i){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,d=u.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,u,h),c.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,l,u){let h=l.array,d=l.updateRanges;if(i.bindBuffer(u,c),d.length===0)i.bufferSubData(u,0,h);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let b=d[f],m=d[p];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,b=d.length;p<b;p++){let m=d[p];i.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mx=`#ifdef USE_ALPHAHASH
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
#endif`,Sx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ax=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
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
#endif`,Rx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cx=`#ifdef USE_BATCHING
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
#endif`,Px=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nx=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wx=`#define PI 3.141592653589793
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
} // validated`,qx=`vec3 transformedNormal = objectNormal;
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
#endif`,Xx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jx="gl_FragColor = linearToOutputTexel( gl_FragColor );",$x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ov=`#ifdef USE_GRADIENTMAP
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
}`,cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dv=`#ifdef USE_ANISOTROPY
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
#endif`,fv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bv=`PhysicalMaterial material;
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
#endif`,xv=`uniform sampler2D dfgLUT;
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
}`,vv=`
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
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
#endif`,yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Av=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hv=`#ifdef USE_NORMALMAP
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
#endif`,Wv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r_=`float getShadowMask() {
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
}`,a_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o_=`#ifdef USE_SKINNING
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
#endif`,c_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,u_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,f_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,__=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform float backgroundBlurriness;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,R_=`#define DISTANCE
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
}`,C_=`#define DISTANCE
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
}`,P_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`uniform float scale;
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
}`,D_=`uniform vec3 diffuse;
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
}`,N_=`#include <common>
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
}`,F_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define MATCAP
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
}`,z_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,G_=`#define NORMAL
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
}`,V_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,W_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,X_=`#define TOON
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
}`,j_=`#define TOON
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
}`,K_=`uniform float size;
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
}`,Y_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,Z_=`uniform float rotation;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:yx,alphahash_pars_fragment:Mx,alphamap_fragment:Sx,alphamap_pars_fragment:wx,alphatest_fragment:Tx,alphatest_pars_fragment:Ax,aomap_fragment:Ex,aomap_pars_fragment:Rx,batching_pars_vertex:Cx,batching_vertex:Px,begin_vertex:Ix,beginnormal_vertex:Lx,bsdfs:Dx,iridescence_fragment:Nx,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Ox,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:zx,color_fragment:kx,color_pars_fragment:Gx,color_pars_vertex:Vx,color_vertex:Hx,common:Wx,defaultnormal_vertex:qx,displacementmap_pars_vertex:Xx,displacementmap_vertex:jx,emissivemap_fragment:Kx,emissivemap_pars_fragment:Yx,colorspace_fragment:Jx,colorspace_pars_fragment:$x,envmap_fragment:Zx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:dv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:sv,fog_fragment:rv,fog_pars_fragment:av,gradientmap_pars_fragment:ov,lightmap_pars_fragment:cv,lights_lambert_fragment:lv,lights_lambert_pars_fragment:uv,lights_pars_begin:hv,lights_toon_fragment:fv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:bv,lights_physical_pars_fragment:xv,lights_fragment_begin:vv,lights_fragment_maps:_v,lights_fragment_end:yv,lightprobes_pars_fragment:Mv,logdepthbuf_fragment:Sv,logdepthbuf_pars_fragment:wv,logdepthbuf_pars_vertex:Tv,logdepthbuf_vertex:Av,map_fragment:Ev,map_pars_fragment:Rv,map_particle_fragment:Cv,map_particle_pars_fragment:Pv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Lv,morphinstance_vertex:Dv,morphcolor_vertex:Nv,morphnormal_vertex:Fv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Ov,normal_fragment_begin:Bv,normal_fragment_maps:zv,normal_pars_fragment:kv,normal_pars_vertex:Gv,normal_vertex:Vv,normalmap_pars_fragment:Hv,clearcoat_normal_fragment_begin:Wv,clearcoat_normal_fragment_maps:qv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:jv,opaque_fragment:Kv,packing:Yv,premultiplied_alpha_fragment:Jv,project_vertex:$v,dithering_fragment:Zv,dithering_pars_fragment:Qv,roughnessmap_fragment:e_,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:i_,shadowmap_vertex:s_,shadowmask_pars_fragment:r_,skinbase_vertex:a_,skinning_pars_vertex:o_,skinning_vertex:c_,skinnormal_vertex:l_,specularmap_fragment:u_,specularmap_pars_fragment:h_,tonemapping_fragment:d_,tonemapping_pars_fragment:f_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:g_,uv_pars_vertex:b_,uv_vertex:x_,worldpos_vertex:v_,background_vert:__,background_frag:y_,backgroundCube_vert:M_,backgroundCube_frag:S_,cube_vert:w_,cube_frag:T_,depth_vert:A_,depth_frag:E_,distance_vert:R_,distance_frag:C_,equirect_vert:P_,equirect_frag:I_,linedashed_vert:L_,linedashed_frag:D_,meshbasic_vert:N_,meshbasic_frag:F_,meshlambert_vert:U_,meshlambert_frag:O_,meshmatcap_vert:B_,meshmatcap_frag:z_,meshnormal_vert:k_,meshnormal_frag:G_,meshphong_vert:V_,meshphong_frag:H_,meshphysical_vert:W_,meshphysical_frag:q_,meshtoon_vert:X_,meshtoon_frag:j_,points_vert:K_,points_frag:Y_,shadow_vert:J_,shadow_frag:$_,sprite_vert:Z_,sprite_frag:Q_},wc=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nn(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:Or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:Dr});r.uniforms.tEquirect.value=t;let a=new Ge(s,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=wn),new Ua(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Yu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ua(1,10,null),this._boxMesh=new Ge(new Nn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ns||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=$m(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$m(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ju(i,e,t){return new wc(i,{minFilter:ss,generateMipmaps:e,type:On,colorSpace:Dn,depthBuffer:t})}function qa(i,e,t){return new Jt({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Un,blending:Dr,depthTest:!1,depthWrite:!1})}function Jm(i){return qa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $m(i){return qa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ey=256,Zm=256,ty=512,$d=class{constructor(e){this._cubeMapGenerator=new Yu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(yc(6/r),16),ey),o=Math.min(2*a,Zm),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ju(a,!1,!1),n.texture.minFilter=wn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ny());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ns||e.mapping===Qs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(yc(s),Zm),ty);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ju(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ny(){return qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ie={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},os={basic:{uniforms:Xn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:Xn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:Xn([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:Xn([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:Xn([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new Ce(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:Xn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:Xn([Ie.points,Ie.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:Xn([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:Xn([Ie.common,Ie.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:Xn([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:Xn([Ie.sprite,Ie.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:Xn([Ie.common,Ie.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:Xn([Ie.lights,Ie.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};os.physical={uniforms:Xn([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var ju={r:0,b:0,g:0},iy=new Ye,xg=new et;xg.set(-1,0,0,0,1,0,0,0,1);function sy(i,e,t,n,s,r){let a=new Ce(0),o=s===!0?0:1,c,l,u=null,h=0,d=null,f=new WeakMap,p=null;function b(T){let S=T.isScene===!0?T.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Ns||x===Qs||x===Fr||x===dc)&&T.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(T):S=e.get(S)}return S}function m(T){let S=T.background,x=f.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(T,x));let w=T.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let L=S.image;if(!(L&&(S.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new $d(i)),x.renderTarget=p.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(T){let S=!1,x=b(T);x===null?_(a,o):x&&x.isColor&&(_(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(T,S){let x=b(S);x&&x.isCubeTexture?(l===void 0&&(l=new Ge(new Nn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:Or(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(iy.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xg),l.material.toneMapped=ut.getTransfer(x.colorSpace)!==Ut,(u!==x||h!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ge(new Fn(2,2),new Jt({name:"BackgroundMaterial",uniforms:Or(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ut.getTransfer(x.colorSpace)!==Ut,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function _(T,S){T.getRGB(ju,qd(i)),t.buffers.color.setClear(ju.r,ju.g,ju.b,S,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,_(a,o)},render:g,addToRenderList:v,dispose:M}}function ry(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(F,B,U,H,J){let O=!1,C=h(F,H,U,B);r!==C&&(r=C,l(r.object)),O=f(F,H,U,J),O&&p(F,H,U,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(F,B,U,H),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function c(){return i.createVertexArray()}function l(F){return i.bindVertexArray(F)}function u(F){return i.deleteVertexArray(F)}function h(F,B,U,H){let J=H.wireframe===!0,O=n[B.id];O===void 0&&(O={},n[B.id]=O);let C=F.isInstancedMesh===!0?F.id:0,G=O[C];G===void 0&&(G={},O[C]=G);let j=G[U.id];j===void 0&&(j={},G[U.id]=j);let q=j[J];return q===void 0&&(q=d(c()),j[J]=q),q}function d(F){let B=[],U=[],H=[];for(let J=0;J<t;J++)B[J]=0,U[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:H,object:F,attributes:{},index:null}}function f(F,B,U,H){let J=r.attributes,O=B.attributes,C=0,G=U.getAttributes();for(let j in G)if(G[j].location>=0){let Z=J[j],fe=O[j];if(fe===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),Z===void 0||Z.attribute!==fe||fe&&Z.data!==fe.data)return!0;C++}return r.attributesNum!==C||r.index!==H}function p(F,B,U,H){let J={},O=B.attributes,C=0,G=U.getAttributes();for(let j in G)if(G[j].location>=0){let Z=O[j];Z===void 0&&(j==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),j==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor));let fe={};fe.attribute=Z,Z&&Z.data&&(fe.data=Z.data),J[j]=fe,C++}r.attributes=J,r.attributesNum=C,r.index=H}function b(){let F=r.newAttributes;for(let B=0,U=F.length;B<U;B++)F[B]=0}function m(F){g(F,0)}function g(F,B){let U=r.newAttributes,H=r.enabledAttributes,J=r.attributeDivisors;U[F]=1,H[F]===0&&(i.enableVertexAttribArray(F),H[F]=1),J[F]!==B&&(i.vertexAttribDivisor(F,B),J[F]=B)}function v(){let F=r.newAttributes,B=r.enabledAttributes;for(let U=0,H=B.length;U<H;U++)B[U]!==F[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function _(F,B,U,H,J,O,C){C===!0?i.vertexAttribIPointer(F,B,U,J,O):i.vertexAttribPointer(F,B,U,H,J,O)}function M(F,B,U,H){b();let J=H.attributes,O=U.getAttributes(),C=B.defaultAttributeValues;for(let G in O){let j=O[G];if(j.location>=0){let q=J[G];if(q===void 0&&(G==="instanceMatrix"&&F.instanceMatrix&&(q=F.instanceMatrix),G==="instanceColor"&&F.instanceColor&&(q=F.instanceColor)),q!==void 0){let Z=q.normalized,fe=q.itemSize,Fe=e.get(q);if(Fe===void 0)continue;let ee=Fe.buffer,pe=Fe.type,ae=Fe.bytesPerElement,de=pe===i.INT||pe===i.UNSIGNED_INT||q.gpuType===su;if(q.isInterleavedBufferAttribute){let ue=q.data,Re=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,we=q.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let ye=0;ye<j.locationSize;ye++)g(j.location+ye,ue.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ye=0;ye<j.locationSize;ye++)m(j.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ye=0;ye<j.locationSize;ye++)_(j.location+ye,fe/j.locationSize,pe,Z,Re*ae,(we+fe/j.locationSize*ye)*ae,de)}else{if(q.isInstancedBufferAttribute){for(let ue=0;ue<j.locationSize;ue++)g(j.location+ue,q.meshPerAttribute);F.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<j.locationSize;ue++)m(j.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ue=0;ue<j.locationSize;ue++)_(j.location+ue,fe/j.locationSize,pe,Z,fe*ae,fe/j.locationSize*ue*ae,de)}}else if(C!==void 0){let Z=C[G];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(j.location,Z);break;case 3:i.vertexAttrib3fv(j.location,Z);break;case 4:i.vertexAttrib4fv(j.location,Z);break;default:i.vertexAttrib1fv(j.location,Z)}}}}v()}function T(){L();for(let F in n){let B=n[F];for(let U in B){let H=B[U];for(let J in H){let O=H[J];for(let C in O)u(O[C].object),delete O[C];delete H[J]}}delete n[F]}}function S(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let U in B){let H=B[U];for(let J in H){let O=H[J];for(let C in O)u(O[C].object),delete O[C];delete H[J]}}delete n[F.id]}function x(F){for(let B in n){let U=n[B];for(let H in U){let J=U[H];if(J[F.id]===void 0)continue;let O=J[F.id];for(let C in O)u(O[C].object),delete O[C];delete J[F.id]}}}function w(F){for(let B in n){let U=n[B],H=F.isInstancedMesh===!0?F.id:0,J=U[H];if(J!==void 0){for(let O in J){let C=J[O];for(let G in C)u(C[G].object),delete C[G];delete J[O]}delete U[H],Object.keys(U).length===0&&delete n[B]}}}function L(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function ay(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let d=0;for(let f=0;f<u;f++)d+=l[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function oy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===On&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==oi&&x!==ei&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(ke("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:b,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:M,maxSamples:T,samples:S}}function cy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new pi,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let p=h.clippingPlanes,b=h.clipIntersection,m=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let v=r?0:n,_=v*4,M=g.clippingState||null;c.value=M,M=u(p,d,_,f);for(let T=0;T!==_;++T)M[T]=t[T];g.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,p){let b=h!==null?h.length:0,m=null;if(b!==0){if(m=c.value,p!==!0||m===null){let g=f+b*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,M=f;_!==b;++_,M+=4)a.copy(h[_]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,m}}var Qm=256,ly=3,uy=20,vg=256,_g=16,hy=3,dy=new I,fy=new Ce,Wa=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Yu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=dy}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(fy));let m=new Ua(n,s,u);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qm,yc(e))}_fromTexture(e,t){e.mapping===Ns||e.mapping===Qs?this._setSize(e.image.length===0?Qm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ju(e,!1,!1),n=Math.log2(e)-ly;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ju(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=py(),this._integrationMaterial=my());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_g);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-hy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(vg*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function py(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vg}u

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
	`)}function my(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_g}},`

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
	`)}function gy(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uy}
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
	`)}function by(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Fr||f===dc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let b=new wc(p.height);return b.fromEquirectangularTexture(i,d),e.set(d,b),d.addEventListener("dispose",l),o(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Fr||f===dc,b=f===Ns||f===Qs;if(p||b){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Wa(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||b&&v&&c(v)?(n===null&&(n=new Wa(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,f){return f===Fr?d.mapping=Ns:f===dc&&(d.mapping=Qs),d}function c(d){let f=0,p=6;for(let b=0;b<p;b++)d[b]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(d){let f=d.target;f.removeEventListener("dispose",u);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function xy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Ai("WebGLRenderer: "+n+" extension not supported."),s}}}function vy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let b=r.get(p);b&&(e.remove(b),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(p){let b=p.attributes;for(let m in b)e.update(b[m],i.ARRAY_BUFFER)}function h(p){let b=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,_=m.count>=65535?Ma:ya,M=new _(Math.ceil(v/3)*6,1),T=M.array;if(b!==null){let x=b.array;g=b.version;for(let w=0,L=0;w<v;w+=3){let R=x[w+0],F=x[w+1],B=x[w+2];T[L++]=R,T[L++]=F,T[L++]=F,T[L++]=B,T[L++]=B,T[L++]=R}}else{g=m.version;for(let x=0,w=0;x<v;x+=3){let L=x+0,R=x+1,F=x+2;T[w++]=L,T[w++]=R,T[w++]=R,T[w++]=F,T[w++]=F,T[w++]=L}}M.version=g;let S=r.get(p);S&&e.remove(S),r.set(p,M)}function d(p){let b=r.get(p);if(b){let m=p.index;m!==null&&b.version<m.version&&h(p)}else h(p);return r.get(p)}function f(){for(let p in s){let b=s[p].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:d,dispose:f}}function _y(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,d){i.drawElements(n,d,r,h*a),t.update(d,n,1)}function l(h,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,h*a,f),t.update(d,n,f))}function u(h,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,f);let b=0;for(let m=0;m<f;m++)b+=d[m];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function yy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function My(i,e,t){let n=new WeakMap,s=new pt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(o);if(d===void 0||d.count!==h){let L=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),b===!0&&(_=3);let M=o.attributes.position.count*_,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*T*4*h),x=new Uo(S,M,T,h);x.type=ei,x.needsUpdate=!0;let w=_*4;for(let R=0;R<h;R++){let F=m[R],B=g[R],U=v[R],H=M*T*4*R;for(let J=0;J<F.count;J++){let O=J*w;f===!0&&(s.fromBufferAttribute(F,J),S[H+O+0]=s.x,S[H+O+1]=s.y,S[H+O+2]=s.z,S[H+O+3]=0),p===!0&&(s.fromBufferAttribute(B,J),S[H+O+4]=s.x,S[H+O+5]=s.y,S[H+O+6]=s.z,S[H+O+7]=0),b===!0&&(s.fromBufferAttribute(U,J),S[H+O+8]=s.x,S[H+O+9]=s.y,S[H+O+10]=s.z,S[H+O+11]=U.itemSize===4?s.w:1)}}d={count:h,texture:x,size:new Me(M,T)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sy(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,d=e.get(l,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return d}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var wy={[_d]:"LINEAR_TONE_MAPPING",[yd]:"REINHARD_TONE_MAPPING",[Md]:"CINEON_TONE_MAPPING",[Sd]:"ACES_FILMIC_TONE_MAPPING",[Td]:"AGX_TONE_MAPPING",[Ad]:"NEUTRAL_TONE_MAPPING",[wd]:"CUSTOM_TONE_MAPPING"};function Ty(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new St;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let h=new jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ge(u,h),f=new Ls(-1,1,1,-1,0,1),p=null,b=null,m=!1,g,v=null,_=[],M=!1,T=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),c!==null&&c.setSize(S,x);for(let w=0;w<_.length;w++){let L=_[w];L.setSize&&L.setSize(S,x)}},this.setEffects=function(S){_=S,M=_.length>0&&_[0].isRenderPass===!0;let x=a.width,w=a.height;_.length>0&&o===null&&(o=new mn(x,w,{type:On,depthBuffer:!1,stencilBuffer:!1}),c=new mn(x,w,{type:On,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&_.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Es(x,w),r===!0&&(l.format=rs,l.type=Ur)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<_.length;R++){let F=_[R];F.setSize&&F.setSize(x,w),L&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(l)}},this.begin=function(S,x){if(m||S.toneMapping===Ei&&_.length===0)return!1;if(v=x,x!==null){let w=x.width,L=x.height;(a.width!==w||a.height!==L)&&this.setSize(w,L)}return M===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=Ei,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=g,m=!0;let x=performance.now(),w=(x-T)/1e3;T=x;let L=a,R=o;for(let F=0;F<_.length;F++){let B=_[F];B.enabled!==!1&&(B.render(S,R,L,w),B.needsSwap!==!1&&(L=R,R=R===o?c:o))}if(p!==S.outputColorSpace||b!==S.toneMapping){p=S.outputColorSpace,b=S.toneMapping,h.defines={},ut.getTransfer(p)===Ut&&(h.defines.SRGB_TRANSFER="");let F=wy[b];F&&(h.defines[F]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=L.texture,S.setRenderTarget(v),S.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}var yg=new Tn,Mg=new Es(1,1),Sg=new qo(1),wg=new Uo,Tg=new zl,Ag=new Wo,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),sg=new Float32Array(4);function Xa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=eg[s];if(r===void 0&&(r=new Float32Array(s),eg[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function An(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function En(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Zu(i,e){let t=tg[e];t===void 0&&(t=new Int32Array(e),tg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ay(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2fv(this.addr,e),En(t,e)}}function Ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(An(t,e))return;i.uniform3fv(this.addr,e),En(t,e)}}function Cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4fv(this.addr,e),En(t,e)}}function Py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;sg.set(n),i.uniformMatrix2fv(this.addr,!1,sg),En(t,n)}}function Iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;ig.set(n),i.uniformMatrix3fv(this.addr,!1,ig),En(t,n)}}function Ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(An(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),En(t,e)}else{if(An(t,n))return;ng.set(n),i.uniformMatrix4fv(this.addr,!1,ng),En(t,n)}}function Dy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2iv(this.addr,e),En(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3iv(this.addr,e),En(t,e)}}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4iv(this.addr,e),En(t,e)}}function Oy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function By(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(An(t,e))return;i.uniform2uiv(this.addr,e),En(t,e)}}function zy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(An(t,e))return;i.uniform3uiv(this.addr,e),En(t,e)}}function ky(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(An(t,e))return;i.uniform4uiv(this.addr,e),En(t,e)}}function Qu(i){return i.version===0&&(i.compareFunction=Bd,i.needsUpdate=!0),i}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qu(Mg):r=yg,t.setTexture2D(e||r,s)}function Vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tg,s)}function Hy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qu(Sg):r=Ag,t.setTextureCube(e||r,s)}function Wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wg,s)}function qy(i){switch(i){case 5126:return Ay;case 35664:return Ey;case 35665:return Ry;case 35666:return Cy;case 35674:return Py;case 35675:return Iy;case 35676:return Ly;case 5124:case 35670:return Dy;case 35667:case 35671:return Ny;case 35668:case 35672:return Fy;case 35669:case 35673:return Uy;case 5125:return Oy;case 36294:return By;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}function Xy(i,e){i.uniform1fv(this.addr,e)}function jy(i,e){let t=Xa(e,this.size,2);i.uniform2fv(this.addr,t)}function Ky(i,e){let t=Xa(e,this.size,3);i.uniform3fv(this.addr,t)}function Yy(i,e){let t=Xa(e,this.size,4);i.uniform4fv(this.addr,t)}function Jy(i,e){let t=Xa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function $y(i,e){let t=Xa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zy(i,e){let t=Xa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Qy(i,e){i.uniform1iv(this.addr,e)}function eM(i,e){i.uniform2iv(this.addr,e)}function tM(i,e){i.uniform3iv(this.addr,e)}function nM(i,e){i.uniform4iv(this.addr,e)}function iM(i,e){i.uniform1uiv(this.addr,e)}function sM(i,e){i.uniform2uiv(this.addr,e)}function rM(i,e){i.uniform3uiv(this.addr,e)}function aM(i,e){i.uniform4uiv(this.addr,e)}function oM(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qu(Mg):a=yg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function cM(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tg,r[a])}function lM(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qu(Sg):a=Ag;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function uM(i,e,t){let n=this.cache,s=e.length,r=Zu(t,s);An(n,r)||(i.uniform1iv(this.addr,r),En(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||wg,r[a])}function hM(i){switch(i){case 5126:return Xy;case 35664:return jy;case 35665:return Ky;case 35666:return Yy;case 35674:return Jy;case 35675:return $y;case 35676:return Zy;case 5124:case 35670:return Qy;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return sM;case 36295:return rM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return cM;case 35680:case 36300:case 36308:case 36293:return lM;case 36289:case 36303:case 36311:case 36292:return uM}}var Zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qy(t.type)}},Qd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hM(t.type)}},ef=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Yd=/(\w+)(\])?(\[|\.)?/g;function rg(i,e){i.seq.push(e),i.map[e.id]=e}function dM(i,e,t){let n=i.name,s=n.length;for(Yd.lastIndex=0;;){let r=Yd.exec(n),a=Yd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rg(t,l===void 0?new Zd(o,i,e):new Qd(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new ef(o),rg(t,h)),t=h}}}var Ha=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);dM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ag(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fM=37297,pM=0;function mM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var og=new et;function gM(i){ut._getMatrix(og,ut.workingColorSpace,i);let e=`mat3( ${og.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case No:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+mM(i.getShaderSource(e),o)}else return r}function bM(i,e){let t=gM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xM={[_d]:"Linear",[yd]:"Reinhard",[Md]:"Cineon",[Sd]:"ACESFilmic",[Td]:"AgX",[Ad]:"Neutral",[wd]:"Custom"};function vM(i,e){let t=xM[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ku=new I;function _M(){ut.getLuminanceCoefficients(Ku);let i=Ku.x.toFixed(4),e=Ku.y.toFixed(4),t=Ku.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sc).join(`
`)}function MM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function SM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sc(i){return i!==""}function lg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ug(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function tf(i){return i.replace(wM,TM)}function TM(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return tf(t)}var AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(i){return i.replace(AM,EM)}function EM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function dg(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var RM={[Lr]:"SHADOWMAP_TYPE_PCF",[Ba]:"SHADOWMAP_TYPE_VSM"};function CM(i){return RM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[Qs]:"ENVMAP_MODE_REFRACTION"};function IM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[vd]:"ENVMAP_BLENDING_MULTIPLY",[wm]:"ENVMAP_BLENDING_MIX",[Tm]:"ENVMAP_BLENDING_ADD"};function DM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LM[i.combine]||"ENVMAP_BLENDING_NONE"}function NM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=CM(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=IM(t),h=DM(t),d=yM(t),f=MM(r),p=s.createProgram(),b,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sc).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Sc).join(`
`),m.length>0&&(m+=`
`)):(b=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sc).join(`
`),m=[dg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ei?"#define TONE_MAPPING":"",t.toneMapping!==Ei?lt.tonemapping_pars_fragment:"",t.toneMapping!==Ei?vM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,bM("linearToOutputTexel",t.outputColorSpace),_M(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sc).join(`
`)),a=tf(a),a=lg(a,t),a=ug(a,t),o=tf(o),o=lg(o,t),o=ug(o,t),a=hg(a),o=hg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",t.glslVersion===kd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+b+a,_=g+m+o,M=ag(s,s.VERTEX_SHADER,v),T=ag(s,s.FRAGMENT_SHADER,_);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(R){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",U=s.getShaderInfoLog(T)||"",H=F.trim(),J=B.trim(),O=U.trim(),C=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let j=cg(s,M,"vertex"),q=cg(s,T,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+H+`
`+j+`
`+q)}else H!==""?ke("WebGLProgram: Program Info Log:",H):(J===""||O==="")&&(G=!1);G&&(R.diagnostics={runnable:C,programLog:H,vertexShader:{log:J,prefix:b},fragmentShader:{log:O,prefix:m}})}s.deleteShader(M),s.deleteShader(T),x=new Ha(s,p),w=SM(s,p)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,fM)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var FM=0,nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new sf(e),t.set(e,n)),n}},sf=class{constructor(e){this.id=FM++,this.code=e,this.usedTimes=0}};function UM(i){return i===er||i===xc||i===vc}function OM(i,e,t,n,s,r){let a=new Oo,o=new nf,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,L,R,F,B){let U=R.fog,H=F.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,C=e.get(x.envMap||J,O),G=d[x.type],j=n.precision;x.precision!==null&&(j=n.getMaxPrecision(x.precision),j!==x.precision&&ke("WebGLProgram.getParameters:",x.precision,"not supported, using",j,"instead."));let q=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Z=q!==void 0?q.length:0,fe=0;H.morphAttributes.position!==void 0&&(fe=1),H.morphAttributes.normal!==void 0&&(fe=2),H.morphAttributes.color!==void 0&&(fe=3);let Fe,ee,pe,ae;if(G){let be=os[G];Fe=be.vertexShader,ee=be.fragmentShader}else{Fe=x.vertexShader,ee=x.fragmentShader;let be=o.getVertexShaderStage(x),Ne=o.getFragmentShaderStage(x);o.update(x,be,Ne),pe=be.id,ae=Ne.id}let de=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Re=F.isInstancedMesh===!0,we=F.isBatchedMesh===!0,ye=!!x.map,De=!!x.matcap,We=!!C,Xe=We&&C.isPMREMTexture===!0,Dt=!!x.aoMap,Gt=!!x.lightMap,Wt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,dn=!!x.displacementMap,It=!!x.emissiveMap,fn=!!x.metalnessMap,cn=!!x.roughnessMap,Nt=x.anisotropy>0,k=x.clearcoat>0,_n=x.diffuseRoughness>0,Tt=x.dispersion>0,tt=x.retroreflectivity>0,xe=x.iridescence>0,zt=x.sheen>0,D=x.transmission>0,re=Nt&&!!x.anisotropyMap,A=k&&!!x.clearcoatMap,y=k&&!!x.clearcoatNormalMap,N=k&&!!x.clearcoatRoughnessMap,X=_n&&!!x.diffuseRoughnessMap,W=xe&&!!x.iridescenceMap,K=xe&&!!x.iridescenceThicknessMap,ne=zt&&!!x.sheenColorMap,V=zt&&!!x.sheenRoughnessMap,$=!!x.specularMap,oe=!!x.specularColorMap,ve=!!x.specularIntensityMap,P=D&&!!x.transmissionMap,se=D&&!!x.thicknessMap,ce=!!x.gradientMap,he=!!x.alphaMap,ge=x.alphaTest>0,_e=!!x.alphaHash,Pe=!!x.extensions,me=Ei;x.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(me=i.toneMapping);let Ve=Xe?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,Te={shaderID:G,shaderType:x.type,shaderName:x.name,vertexShader:Fe,fragmentShader:ee,defines:x.defines,customVertexShaderID:pe,customFragmentShaderID:ae,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:j,batching:we,batchingColor:we&&F._colorsTexture!==null,instancing:Re,instancingColor:Re&&F.instanceColor!==null,instancingMorph:Re&&F.morphTexture!==null,outputColorSpace:de===null?i.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ye,matcap:De,envMap:We,envMapMode:We&&C.mapping,envMapPMREM:Xe,envMapMaxLod:Xe?Ve.length-1:null,envMapSize:Xe?Ve[0].width:null,aoMap:Dt,lightMap:Gt,bumpMap:Wt,normalMap:vt,displacementMap:dn,emissiveMap:It,normalMapObjectSpace:vt&&x.normalMapType===Lm,normalMapTangentSpace:vt&&x.normalMapType===Vu,packedNormalMap:vt&&x.normalMapType===Vu&&UM(x.normalMap.format),metalnessMap:fn,roughnessMap:cn,anisotropy:Nt,anisotropyMap:re,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:N,diffuseRoughness:_n,diffuseRoughnessMap:X,dispersion:Tt,retroreflection:tt,iridescence:xe,iridescenceMap:W,iridescenceThicknessMap:K,sheen:zt,sheenColorMap:ne,sheenRoughnessMap:V,specularMap:$,specularColorMap:oe,specularIntensityMap:ve,transmission:D,transmissionMap:P,thicknessMap:se,gradientMap:ce,opaque:x.transparent===!1&&x.blending===za&&x.alphaToCoverage===!1,alphaMap:he,alphaTest:ge,alphaHash:_e,combine:x.combine,mapUv:ye&&f(x.map.channel),aoMapUv:Dt&&f(x.aoMap.channel),lightMapUv:Gt&&f(x.lightMap.channel),bumpMapUv:Wt&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:dn&&f(x.displacementMap.channel),emissiveMapUv:It&&f(x.emissiveMap.channel),metalnessMapUv:fn&&f(x.metalnessMap.channel),roughnessMapUv:cn&&f(x.roughnessMap.channel),anisotropyMapUv:re&&f(x.anisotropyMap.channel),clearcoatMapUv:A&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:X&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:V&&f(x.sheenRoughnessMap.channel),specularMapUv:$&&f(x.specularMap.channel),specularColorMapUv:oe&&f(x.specularColorMap.channel),specularIntensityMapUv:ve&&f(x.specularIntensityMap.channel),transmissionMapUv:P&&f(x.transmissionMap.channel),thicknessMapUv:se&&f(x.thicknessMap.channel),alphaMapUv:he&&f(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(vt||Nt),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!H.attributes.uv&&(ye||he),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ue,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:fe,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:ye&&x.map.isVideoTexture===!0&&ut.getTransfer(x.map.colorSpace)===Ut,decodeVideoTextureEmissive:It&&x.emissiveMap.isVideoTexture===!0&&ut.getTransfer(x.emissiveMap.colorSpace)===Ut,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Bt,flipSided:x.side===Un,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Pe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&x.extensions.multiDraw===!0||we)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function b(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let L in x.defines)w.push(L),w.push(x.defines[L]);return x.isRawShaderMaterial===!1&&(m(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let w=d[x.type],L;if(w){let R=os[w];L=qu.clone(R.uniforms)}else L=x.uniforms;return L}function _(x,w){let L=u.get(w);return L!==void 0?++L.usedTimes:(L=new NM(i,w,x,s),l.push(L),u.set(w,L)),L}function M(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:S}}function BM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function pg(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,b,m,g){let v=i[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:m,group:g},i[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=b,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function c(d,f,p,b,m,g,v){v.reversedDepth===!0&&(m=-m);let _=o(d,f,p,b,m,g);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function l(d,f,p,b,m,g){let v=o(d,f,p,b,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?s.unshift(v):t.unshift(v)}function u(d,f){t.length>1&&t.sort(d||zM),n.length>1&&n.sort(f||fg),s.length>1&&s.sort(f||fg)}function h(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function kM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new pg,i.set(n,[a])):s>=r.length?(a=new pg,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function GM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new I,color:new Ce};break;case"SpotLight":t={position:new I,direction:new I,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function VM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var HM=0;function WM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qM(i){let e=new GM,t=VM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Ye,a=new Ye;function o(l){let u=0,h=0,d=0,f=0,p=0,b=0,m=0,g=0,v=0,_=0,M=0,T=0,S=0,x=0,w=0,L=0;l.sort(WM);for(let F=0,B=l.length;F<B;F++){let U=l[F],H=U.color,J=U.intensity,O=U.distance,C=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===er?C=U.shadow.map.texture:C=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=H.r*J,h+=H.g*J,d+=H.b*J;else if(U.isSunLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,q=t.get(U);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=C;let Z=j.getViewportCount();for(let fe=0;fe<Z;fe++)n.sunShadowMatrix[b+fe]=j.getMatrix(fe),n.sunShadowCascade[b+fe]=j._cascadeData[fe];b+=Z,p++}n.sun[f]=G,f++}else if(U.isDirectionalLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let j=U.shadow,q=t.get(U);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=C,n.directionalShadowMatrix[m]=U.shadow.matrix,T++}n.directional[m]=G,m++}else if(U.isSpotLight){let G=e.get(U);G.position.setFromMatrixPosition(U.matrixWorld),G.color.copy(H).multiplyScalar(J),G.distance=O,G.coneCos=Math.cos(U.angle),G.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),G.decay=U.decay,n.spot[v]=G;let j=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,j.updateMatrices(U),U.castShadow&&L++),n.spotLightMatrix[v]=j.matrix,U.castShadow){let q=t.get(U);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,n.spotShadow[v]=q,n.spotShadowMap[v]=C,x++}v++}else if(U.isRectAreaLight){let G=e.get(U);G.color.copy(H).multiplyScalar(J),G.halfWidth.set(U.width*.5,0,0),G.halfHeight.set(0,U.height*.5,0),n.rectArea[_]=G,_++}else if(U.isPointLight){let G=e.get(U);if(G.color.copy(U.color).multiplyScalar(U.intensity),G.distance=U.distance,G.decay=U.decay,U.castShadow){let j=U.shadow,q=t.get(U);q.shadowIntensity=j.intensity,q.shadowBias=j.bias,q.shadowNormalBias=j.normalBias,q.shadowRadius=j.radius,q.shadowMapSize=j.mapSize,q.shadowCameraNear=j.camera.near,q.shadowCameraFar=j.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=C,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=G,g++}else if(U.isHemisphereLight){let G=e.get(U);G.skyColor.copy(U.color).multiplyScalar(J),G.groundColor.copy(U.groundColor).multiplyScalar(J),n.hemi[M]=G,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let R=n.hash;(R.sunLength!==f||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==_||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==T||R.numPointShadows!==S||R.numSpotShadows!==x||R.numSpotMaps!==w)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=_,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-L,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=m,R.pointLength=g,R.spotLength=v,R.rectAreaLength=_,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=T,R.numPointShadows=S,R.numSpotShadows=x,R.numSpotMaps=w,n.version=HM++)}function c(l,u){let h=0,d=0,f=0,p=0,b=0,m=0,g=u.matrixWorldInverse;for(let v=0,_=l.length;v<_;v++){let M=l[v];if(M.isSunLight){let T=n.sun[h];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),h++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let T=n.rectArea[b];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let T=n.point[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:n}}function mg(i){let e=new qM(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function c(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function XM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mg(i),e.set(s,[o])):r>=a.length?(o=new mg(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var jM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`,YM=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],JM=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],gg=new Ye,Mc=new I,Jd=new I;function $M(i,e,t){let n=new Ks,s=new Me,r=new Me,a=new pt,o=new Ia,c=new Kl,l={},u=t.maxTextureSize,h={[is]:Un,[Un]:is,[Bt]:Bt},d=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:jM,fragmentShader:KM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new St;p.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ge(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lr;let g=this.type;this.render=function(S,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===rm&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Lr);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Dr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(J=>J.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,J=S.length;H<J;H++){let O=S[H],C=O.shadow;if(C===void 0){ke("WebGLShadowMap:",O,"has no shadow.");continue}if(C.autoUpdate===!1&&C.needsUpdate===!1)continue;s.copy(C.mapSize);let G=C.getFrameExtents();s.multiply(G),r.copy(C.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/G.x),s.x=r.x*G.x,C.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/G.y),s.y=r.y*G.y,C.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(C.camera._reversedDepth=j,C.map===null||U===!0){if(C.map!==null&&(C.map.depthTexture!==null&&(C.map.depthTexture.dispose(),C.map.depthTexture=null),C.map.dispose()),this.type===Ba){if(O.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}C.map=new mn(s.x,s.y,{format:er,type:On,minFilter:wn,magFilter:wn,generateMipmaps:!1}),C.map.texture.name=O.name+".shadowMap",C.map.depthTexture=new Es(s.x,s.y,ei),C.map.depthTexture.name=O.name+".shadowMapDepth",C.map.depthTexture.format=Qi,C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=jt,C.map.depthTexture.magFilter=jt}else O.isPointLight?(C.map=new wc(s.x),C.map.depthTexture=new qo(s.x,Wi)):(C.map=new mn(s.x,s.y),C.map.depthTexture=new Es(s.x,s.y,Wi)),C.map.depthTexture.name=O.name+".shadowMap",C.map.depthTexture.format=Qi,this.type===Lr?(C.map.depthTexture.compareFunction=j?Od:Ud,C.map.depthTexture.minFilter=wn,C.map.depthTexture.magFilter=wn):(C.map.depthTexture.compareFunction=null,C.map.depthTexture.minFilter=jt,C.map.depthTexture.magFilter=jt);C.camera.updateProjectionMatrix()}C.map.isWebGLCubeRenderTarget!==!0&&(C.map.width!==s.x||C.map.height!==s.y)&&C.map.setSize(s.x,s.y);let q=C.map.isWebGLCubeRenderTarget?6:C.getViewportCount();O.isPointLight!==!0&&C.updateMatrices(O,w);let Z=(C.camera.layers.mask&4294967294)!==0?C.camera.layers:w.layers;for(let fe=0;fe<q;fe++){let Fe=C.getCamera(fe);if(O.isPointLight){let ee=C.camera,pe=C.matrix,ae=O.distance||ee.far;ae!==ee.far&&(ee.far=ae,ee.updateProjectionMatrix()),Mc.setFromMatrixPosition(O.matrixWorld),ee.position.copy(Mc),Jd.copy(ee.position),Jd.add(YM[fe]),ee.up.copy(JM[fe]),ee.lookAt(Jd),ee.updateMatrixWorld(),pe.makeTranslation(-Mc.x,-Mc.y,-Mc.z),gg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),C._frustum.setFromProjectionMatrix(gg,ee.coordinateSystem,ee.reversedDepth)}if(C.map.isWebGLCubeRenderTarget)i.setRenderTarget(C.map,fe),i.clear();else{fe===0&&(i.setRenderTarget(C.map),i.clear());let ee=C.getViewport(fe);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),B.viewport(a)}n=C.getFrustum(fe),M(x,w,Fe,O,Z,this.type)}C.isPointLightShadow!==!0&&this.type===Ba&&v(C,w),C.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,R,F)};function v(S,x){let w=e.update(b);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new mn(s.x,s.y,{format:er,type:On}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,f,b,null)}function _(S,x,w,L){let R=null,F=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(F!==void 0)R=F;else if(R=w.isPointLight===!0?c:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=R.uuid,U=x.uuid,H=l[B];H===void 0&&(H={},l[B]=H);let J=H[U];J===void 0&&(J=R.clone(),H[U]=J,x.addEventListener("dispose",T)),R=J}if(R.visible=x.visible,R.wireframe=x.wireframe,L===Ba?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:h[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let B=i.properties.get(R);B.light=w}return R}function M(S,x,w,L,R,F){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&F===Ba)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let H=e.update(S),J=S.material;if(Array.isArray(J)){let O=H.groups;for(let C=0,G=O.length;C<G;C++){let j=O[C],q=J[j.materialIndex];if(q&&q.visible){let Z=_(S,q,L,F);S.onBeforeShadow(i,S,x,w,H,Z,j),i.renderBufferDirect(w,null,H,Z,S,j),S.onAfterShadow(i,S,x,w,H,Z,j)}}}else if(J.visible){let O=_(S,J,L,F);S.onBeforeShadow(i,S,x,w,H,O,null),i.renderBufferDirect(w,null,H,O,S,null),S.onAfterShadow(i,S,x,w,H,O,null)}}let U=S.children;for(let H=0,J=U.length;H<J;H++)M(U[H],x,w,L,R,F)}function T(S){S.target.removeEventListener("dispose",T);for(let w in l){let L=l[w],R=S.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function ZM(i,e){function t(){let P=!1,se=new pt,ce=null,he=new pt(0,0,0,0);return{setMask:function(ge){ce!==ge&&!P&&(i.colorMask(ge,ge,ge,ge),ce=ge)},setLocked:function(ge){P=ge},setClear:function(ge,_e,Pe,me,Ve){Ve===!0&&(ge*=me,_e*=me,Pe*=me),se.set(ge,_e,Pe,me),he.equals(se)===!1&&(i.clearColor(ge,_e,Pe,me),he.copy(se))},reset:function(){P=!1,ce=null,he.set(-1,0,0,0)}}}function n(){let P=!1,se=!1,ce=null,he=null,ge=null;return{setReversed:function(_e){if(se!==_e){let Pe=e.get("EXT_clip_control");_e?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),se=_e;let me=ge;ge=null,this.setClear(me)}},getReversed:function(){return se},setTest:function(_e){_e?ue(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(_e){ce!==_e&&!P&&(i.depthMask(_e),ce=_e)},setFunc:function(_e){if(se&&(_e=Vm[_e]),he!==_e){switch(_e){case Pl:i.depthFunc(i.NEVER);break;case Il:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case da:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Nl:i.depthFunc(i.GEQUAL);break;case Fl:i.depthFunc(i.GREATER);break;case Ul:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=_e}},setLocked:function(_e){P=_e},setClear:function(_e){ge!==_e&&(ge=_e,se&&(_e=1-_e),i.clearDepth(_e))},reset:function(){P=!1,ce=null,he=null,ge=null,se=!1}}}function s(){let P=!1,se=null,ce=null,he=null,ge=null,_e=null,Pe=null,me=null,Ve=null;return{setTest:function(Te){P||(Te?ue(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Te){se!==Te&&!P&&(i.stencilMask(Te),se=Te)},setFunc:function(Te,be,Ne){(ce!==Te||he!==be||ge!==Ne)&&(i.stencilFunc(Te,be,Ne),ce=Te,he=be,ge=Ne)},setOp:function(Te,be,Ne){(_e!==Te||Pe!==be||me!==Ne)&&(i.stencilOp(Te,be,Ne),_e=Te,Pe=be,me=Ne)},setLocked:function(Te){P=Te},setClear:function(Te){Ve!==Te&&(i.clearStencil(Te),Ve=Te)},reset:function(){P=!1,se=null,ce=null,he=null,ge=null,_e=null,Pe=null,me=null,Ve=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},h={},d={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,M=null,T=null,S=null,x=null,w=new Ce(0,0,0),L=0,R=!1,F=null,B=null,U=null,H=null,J=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),C=!1,G=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(j)[1]),C=G>=1):j.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),C=G>=2);let q=null,Z={},fe=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),ee=new pt().fromArray(fe),pe=new pt().fromArray(Fe);function ae(P,se,ce,he){let ge=new Uint8Array(4),_e=i.createTexture();i.bindTexture(P,_e),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<ce;Pe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(se+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return _e}let de={};de[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(i.DEPTH_TEST),a.setFunc(da),vt(!1),dn(pd),ue(i.CULL_FACE),Gt(Dr);function ue(P){u[P]!==!0&&(i.enable(P),u[P]=!0)}function Re(P){u[P]!==!1&&(i.disable(P),u[P]=!1)}function we(P,se){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===se&&d[i.READ_FRAMEBUFFER]===se?!1:(i.bindFramebuffer(i.FRAMEBUFFER,se),d[i.DRAW_FRAMEBUFFER]=se,d[i.READ_FRAMEBUFFER]=se,!0):d[P]===se?!1:(i.bindFramebuffer(P,se),d[P]=se,!0)}function ye(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function De(P,se){let ce=p,he=!1;if(P){ce=f.get(se),ce===void 0&&(ce=[],f.set(se,ce));let ge=P.textures;if(ce.length!==ge.length||ce[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Pe=ge.length;_e<Pe;_e++)ce[_e]=i.COLOR_ATTACHMENT0+_e;ce.length=ge.length,he=!0}}else ce[0]!==i.BACK&&(ce[0]=i.BACK,he=!0);he&&i.drawBuffers(ce)}function We(P){return b!==P?(i.useProgram(P),b=P,!0):!1}let Xe={[Nr]:i.FUNC_ADD,[om]:i.FUNC_SUBTRACT,[cm]:i.FUNC_REVERSE_SUBTRACT};Xe[lm]=i.MIN,Xe[um]=i.MAX;let Dt={[hm]:i.ZERO,[dm]:i.ONE,[fm]:i.SRC_COLOR,[bd]:i.SRC_ALPHA,[vm]:i.SRC_ALPHA_SATURATE,[bm]:i.DST_COLOR,[mm]:i.DST_ALPHA,[pm]:i.ONE_MINUS_SRC_COLOR,[xd]:i.ONE_MINUS_SRC_ALPHA,[xm]:i.ONE_MINUS_DST_COLOR,[gm]:i.ONE_MINUS_DST_ALPHA,[_m]:i.CONSTANT_COLOR,[ym]:i.ONE_MINUS_CONSTANT_COLOR,[Mm]:i.CONSTANT_ALPHA,[Sm]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(P,se,ce,he,ge,_e,Pe,me,Ve,Te){if(P===Dr){m===!0&&(Re(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),P!==am){if(P!==g||Te!==R){if((v!==Nr||T!==Nr)&&(i.blendEquation(i.FUNC_ADD),v=Nr,T=Nr),Te)switch(P){case za:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFunc(i.ONE,i.ONE);break;case md:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",P);break}else switch(P){case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case md:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gd:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",P);break}_=null,M=null,S=null,x=null,w.set(0,0,0),L=0,g=P,R=Te}return}ge=ge||se,_e=_e||ce,Pe=Pe||he,(se!==v||ge!==T)&&(i.blendEquationSeparate(Xe[se],Xe[ge]),v=se,T=ge),(ce!==_||he!==M||_e!==S||Pe!==x)&&(i.blendFuncSeparate(Dt[ce],Dt[he],Dt[_e],Dt[Pe]),_=ce,M=he,S=_e,x=Pe),(me.equals(w)===!1||Ve!==L)&&(i.blendColor(me.r,me.g,me.b,Ve),w.copy(me),L=Ve),g=P,R=!1}function Wt(P,se){P.side===Bt?Re(i.CULL_FACE):ue(i.CULL_FACE);let ce=P.side===Un;se&&(ce=!ce),vt(ce),P.blending===za&&P.transparent===!1?Gt(Dr):Gt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let he=P.stencilWrite;o.setTest(he),he&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),fn(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){F!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),F=P)}function dn(P){P!==im?(ue(i.CULL_FACE),P!==B&&(P===pd?i.cullFace(i.BACK):P===sm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),B=P}function It(P){P!==U&&(C&&i.lineWidth(P),U=P)}function fn(P,se,ce){P?(ue(i.POLYGON_OFFSET_FILL),(H!==se||J!==ce)&&(H=se,J=ce,a.getReversed()&&(se=-se,ce=-ce),i.polygonOffset(se,ce))):Re(i.POLYGON_OFFSET_FILL)}function cn(P){P?ue(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function Nt(P){P===void 0&&(P=i.TEXTURE0+O-1),q!==P&&(i.activeTexture(P),q=P)}function k(P,se,ce){ce===void 0&&(q===null?ce=i.TEXTURE0+O-1:ce=q);let he=Z[ce];he===void 0&&(he={type:void 0,texture:void 0},Z[ce]=he),(he.type!==P||he.texture!==se)&&(q!==ce&&(i.activeTexture(ce),q=ce),i.bindTexture(P,se||de[P]),he.type=P,he.texture=se)}function _n(){let P=Z[q];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Tt(){try{i.compressedTexImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function xe(){try{i.texSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function zt(){try{i.texSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function D(){try{i.compressedTexSubImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function A(){try{i.texStorage2D(...arguments)}catch(P){je("WebGLState:",P)}}function y(){try{i.texStorage3D(...arguments)}catch(P){je("WebGLState:",P)}}function N(){try{i.texImage2D(...arguments)}catch(P){je("WebGLState:",P)}}function X(){try{i.texImage3D(...arguments)}catch(P){je("WebGLState:",P)}}function W(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function K(P,se){h[P]!==se&&(i.pixelStorei(P,se),h[P]=se)}function ne(P){ee.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),ee.copy(P))}function V(P){pe.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),pe.copy(P))}function $(P,se){let ce=l.get(se);ce===void 0&&(ce=new WeakMap,l.set(se,ce));let he=ce.get(P);he===void 0&&(he=i.getUniformBlockIndex(se,P.name),i.uniformBlockBinding(se,he,he),ce.set(P,he))}function oe(P,se,ce){let ge=l.get(se).get(P);c[ge]!==ce&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,ce),c[ge]=ce)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},q=null,Z={},d={},c={},f=new WeakMap,p=[],b=null,m=!1,g=null,v=null,_=null,M=null,T=null,S=null,x=null,w=new Ce(0,0,0),L=0,R=!1,F=null,B=null,U=null,H=null,J=null,ee.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ue,disable:Re,bindFramebuffer:we,getBoundFramebuffer:ye,drawBuffers:De,useProgram:We,setBlending:Gt,setMaterial:Wt,setFlipSided:vt,setCullFace:dn,setLineWidth:It,setPolygonOffset:fn,setScissorTest:cn,activeTexture:Nt,bindTexture:k,unbindTexture:_n,compressedTexImage2D:Tt,compressedTexImage3D:tt,texImage2D:N,texImage3D:X,pixelStorei:K,getParameter:W,updateUBOMapping:$,uniformBlockBinding:oe,texStorage2D:A,texStorage3D:y,texSubImage2D:xe,texSubImage3D:zt,compressedTexSubImage2D:D,compressedTexSubImage3D:re,scissor:ne,viewport:V,reset:ve}}function QM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,u=new WeakMap,h=new Set,d,f=new WeakMap,p=new Set,b=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return m?new OffscreenCanvas(A,y):ma("canvas")}function v(A,y,N){let X=1,W=re(A);if((W.width>N||W.height>N)&&(X=N/Math.max(W.width,W.height)),X<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let K=Math.floor(X*W.width),ne=Math.floor(X*W.height);d===void 0&&(d=g(K,ne));let V=y?g(K,ne):d;return V.width=K,V.height=ne,V.getContext("2d").drawImage(A,0,0,K,ne),ke("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+K+"x"+ne+")."),V}else return"data"in A&&ke("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),A;return A}function _(A){return A.type===ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function M(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(A,y,N,X,W,K=!1){if(A!==null){if(i[A]!==void 0)return i[A];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ne;X&&(ne=e.get("EXT_texture_norm16"),ne||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=y;if(y===i.RED&&(N===i.FLOAT&&(V=i.R32F),N===i.HALF_FLOAT&&(V=i.R16F),N===i.UNSIGNED_BYTE&&(V=i.R8),N===i.UNSIGNED_SHORT&&ne&&(V=ne.R16_EXT),N===i.SHORT&&ne&&(V=ne.R16_SNORM_EXT)),y===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.R8UI),N===i.UNSIGNED_SHORT&&(V=i.R16UI),N===i.UNSIGNED_INT&&(V=i.R32UI),N===i.BYTE&&(V=i.R8I),N===i.SHORT&&(V=i.R16I),N===i.INT&&(V=i.R32I)),y===i.RG&&(N===i.FLOAT&&(V=i.RG32F),N===i.HALF_FLOAT&&(V=i.RG16F),N===i.UNSIGNED_BYTE&&(V=i.RG8),N===i.UNSIGNED_SHORT&&ne&&(V=ne.RG16_EXT),N===i.SHORT&&ne&&(V=ne.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.RG8UI),N===i.UNSIGNED_SHORT&&(V=i.RG16UI),N===i.UNSIGNED_INT&&(V=i.RG32UI),N===i.BYTE&&(V=i.RG8I),N===i.SHORT&&(V=i.RG16I),N===i.INT&&(V=i.RG32I)),y===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.RGB8UI),N===i.UNSIGNED_SHORT&&(V=i.RGB16UI),N===i.UNSIGNED_INT&&(V=i.RGB32UI),N===i.BYTE&&(V=i.RGB8I),N===i.SHORT&&(V=i.RGB16I),N===i.INT&&(V=i.RGB32I)),y===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(V=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(V=i.RGBA16UI),N===i.UNSIGNED_INT&&(V=i.RGBA32UI),N===i.BYTE&&(V=i.RGBA8I),N===i.SHORT&&(V=i.RGBA16I),N===i.INT&&(V=i.RGBA32I)),y===i.RGB&&(N===i.UNSIGNED_SHORT&&ne&&(V=ne.RGB16_EXT),N===i.SHORT&&ne&&(V=ne.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(V=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(V=i.R11F_G11F_B10F)),y===i.RGBA){let $=K?No:ut.getTransfer(W);N===i.FLOAT&&(V=i.RGBA32F),N===i.HALF_FLOAT&&(V=i.RGBA16F),N===i.UNSIGNED_BYTE&&(V=$===Ut?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&ne&&(V=ne.RGBA16_EXT),N===i.SHORT&&ne&&(V=ne.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(V=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(V=i.RGB5_A1)}return(V===i.R16F||V===i.R32F||V===i.RG16F||V===i.RG32F||V===i.RGBA16F||V===i.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function x(A,y){let N;return A?y===null||y===Wi||y===Ur?N=i.DEPTH24_STENCIL8:y===ei?N=i.DEPTH32F_STENCIL8:y===Ga&&(N=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wi||y===Ur?N=i.DEPTH_COMPONENT24:y===ei?N=i.DEPTH_COMPONENT32F:y===Ga&&(N=i.DEPTH_COMPONENT16),N}function w(A,y){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==jt&&A.minFilter!==wn?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function L(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),b.register(A,y,y)}function R(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),b.unregister(y))}function F(A){U(A.target)}function B(A){H(A.target)}function U(A){A.removeEventListener("dispose",F),R(A),O(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&h.delete(A)}function H(A){A.removeEventListener("dispose",B),R(A),G(A)}function J(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?H(y):U(y))}p.clear(),h.clear()}function O(A){let y=n.get(A);if(y.__webglInit===void 0)return;let N=A.source,X=f.get(N);if(X){let W=X[y.__cacheKey];W.usedTimes--,W.usedTimes===0&&C(A),Object.keys(X).length===0&&f.delete(N)}n.remove(A)}function C(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let N=A.source,X=f.get(N);delete X[y.__cacheKey],a.memory.textures--}function G(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let N=A.depthTexture;if(N&&N.renderTarget===A&&U(N),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(y.__webglFramebuffer[W]))for(let K=0;K<y.__webglFramebuffer[W].length;K++)i.deleteFramebuffer(y.__webglFramebuffer[W][K]);else i.deleteFramebuffer(y.__webglFramebuffer[W]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[W])}else{if(Array.isArray(y.__webglFramebuffer))for(let W=0;W<y.__webglFramebuffer.length;W++)i.deleteFramebuffer(y.__webglFramebuffer[W]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let W=0;W<y.__webglColorRenderbuffer.length;W++)y.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[W]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let X=A.textures;for(let W=0,K=X.length;W<K;W++){let ne=n.get(X[W]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),a.memory.textures--),n.remove(X[W])}n.remove(A)}let j=0;function q(){j=0}function Z(){return j}function fe(A){j=A}function Fe(){let A=j;return A>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,A}function ee(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function pe(A,y){let N=n.get(A);if(A.isVideoTexture&&zt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&N.__version!==A.version){let X=A.image;if(X===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{Gt(N,A,y);return}}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+y)}function ae(A,y){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){Gt(N,A,y);return}else A.isExternalTexture&&(N.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+y)}function de(A,y){let N=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&N.__version!==A.version){Gt(N,A,y);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+y)}function ue(A,y){let N=n.get(A);if(A.version>0&&N.__version!==A.version){Wt(N,A,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+y)}let Re={[$n]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[fa]:i.MIRRORED_REPEAT},we={[jt]:i.NEAREST,[ka]:i.NEAREST_MIPMAP_NEAREST,[fc]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[iu]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},ye={[Nm]:i.NEVER,[Bd]:i.ALWAYS,[Fm]:i.LESS,[Ud]:i.LEQUAL,[Um]:i.EQUAL,[Od]:i.GEQUAL,[Om]:i.GREATER,[Bm]:i.NOTEQUAL};function De(A,y){let N=y.magFilter,X=y.minFilter;if(y.type===ei&&y.format!==Qi&&y.format!==rs&&e.has("OES_texture_float_linear")===!1&&((N!==jt||X!==jt&&X!==ka)&&Ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=jt,X=X!==jt&&X!==wn&&y.mipmaps.length>0?ka:jt),i.texParameteri(A,i.TEXTURE_WRAP_S,Re[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Re[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Re[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,we[N]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,we[X]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ye[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===jt||y.minFilter!==fc&&y.minFilter!==ss||y.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function We(A,y){let N=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",F),L(y));let X=y.source,W=f.get(X);W===void 0&&(W={},f.set(X,W));let K=ee(y);if(K!==A.__cacheKey){W[K]===void 0&&(W[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),W[K].usedTimes++;let ne=W[A.__cacheKey];ne!==void 0&&(W[A.__cacheKey].usedTimes--,ne.usedTimes===0&&C(y)),A.__cacheKey=K,A.__webglTexture=W[K].texture}return N}function Xe(A,y,N){return Math.floor(Math.floor(A/N)/y)}function Dt(A,y,N,X){let K=A.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,N,X,y.data);else{K.sort((ve,P)=>ve.start-P.start);let ne=0;for(let ve=1;ve<K.length;ve++){let P=K[ne],se=K[ve],ce=P.start+P.count,he=Xe(se.start,y.width,4),ge=Xe(P.start,y.width,4);se.start<=ce+1&&he===ge&&Xe(se.start+se.count-1,y.width,4)===he?P.count=Math.max(P.count,se.start+se.count-P.start):(++ne,K[ne]=se)}K.length=ne+1;let V=t.getParameter(i.UNPACK_ROW_LENGTH),$=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let ve=0,P=K.length;ve<P;ve++){let se=K[ve],ce=Math.floor(se.start/4),he=Math.ceil(se.count/4),ge=ce%y.width,_e=Math.floor(ce/y.width),Pe=he,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,ge,_e,Pe,me,N,X,y.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,V),t.pixelStorei(i.UNPACK_SKIP_PIXELS,$),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function Gt(A,y,N){let X=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(X=i.TEXTURE_3D);let W=We(A,y),K=y.source;t.bindTexture(X,A.__webglTexture,i.TEXTURE0+N);let ne=n.get(K);if(K.version!==ne.__version||W===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let me=ut.getPrimaries(ut.workingColorSpace),Ve=y.colorSpace===Ci?null:ut.getPrimaries(y.colorSpace),Te=y.colorSpace===Ci||me===Ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let $=v(y.image,!1,s.maxTextureSize);$=D(y,$);let oe=r.convert(y.format,y.colorSpace),ve=r.convert(y.type),P=S(y.internalFormat,oe,ve,y.normalized,y.colorSpace,y.isVideoTexture);De(X,y);let se,ce=y.mipmaps,he=y.isVideoTexture!==!0,ge=ne.__version===void 0||W===!0,_e=K.dataReady,Pe=w(y,$);if(y.isDepthTexture)P=x(y.format===rs,y.type),ge&&(he?t.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,oe,ve,null));else if(y.isDataTexture)if(ce.length>0){he&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,P,ce[0].width,ce[0].height);for(let me=0,Ve=ce.length;me<Ve;me++)se=ce[me],he?_e&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,oe,ve,se.data):t.texImage2D(i.TEXTURE_2D,me,P,se.width,se.height,0,oe,ve,se.data);y.generateMipmaps=!1}else he?(ge&&t.texStorage2D(i.TEXTURE_2D,Pe,P,$.width,$.height),_e&&Dt(y,$,oe,ve)):t.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,oe,ve,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){he&&ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,ce[0].width,ce[0].height,$.depth);for(let me=0,Ve=ce.length;me<Ve;me++)if(se=ce[me],y.format!==Ri)if(oe!==null)if(he){if(_e)if(y.layerUpdates.size>0){let Te=Kd(se.width,se.height,y.format,y.type);for(let be of y.layerUpdates){let Ne=se.data.subarray(be*Te/se.data.BYTES_PER_ELEMENT,(be+1)*Te/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,be,se.width,se.height,1,oe,Ne)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,$.depth,oe,se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,P,se.width,se.height,$.depth,0,se.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,se.width,se.height,$.depth,oe,ve,se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,P,se.width,se.height,$.depth,0,oe,ve,se.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{he&&ge&&t.texStorage2D(i.TEXTURE_2D,Pe,P,ce[0].width,ce[0].height);for(let me=0,Ve=ce.length;me<Ve;me++)se=ce[me],y.format!==Ri?oe!==null?he?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,oe,se.data):t.compressedTexImage2D(i.TEXTURE_2D,me,P,se.width,se.height,0,se.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?_e&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,se.width,se.height,oe,ve,se.data):t.texImage2D(i.TEXTURE_2D,me,P,se.width,se.height,0,oe,ve,se.data)}else if(y.isDataArrayTexture)if(he){if(ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Pe,P,$.width,$.height,$.depth),_e)if(y.layerUpdates.size>0){let me=Kd($.width,$.height,y.format,y.type);for(let Ve of y.layerUpdates){let Te=$.data.subarray(Ve*me/$.data.BYTES_PER_ELEMENT,(Ve+1)*me/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ve,$.width,$.height,1,oe,ve,Te)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,oe,ve,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,oe,ve,$.data);else if(y.isData3DTexture)he?(ge&&t.texStorage3D(i.TEXTURE_3D,Pe,P,$.width,$.height,$.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,oe,ve,$.data)):t.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,oe,ve,$.data);else if(y.isFramebufferTexture){if(ge)if(he)t.texStorage2D(i.TEXTURE_2D,Pe,P,$.width,$.height);else{let me=$.width,Ve=$.height;for(let Te=0;Te<Pe;Te++)t.texImage2D(i.TEXTURE_2D,Te,P,me,Ve,0,oe,ve,null),me>>=1,Ve>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==me){me.appendChild($),h.add(y),me.onpaint=Ne=>{let Ct=Ne.changedElements;for(let Ft of h)Ct.includes(Ft.image)&&(Ft.needsUpdate=!0)},me.requestPaint();return}let Ve;try{Ve=me.getElementImageDefaultSize($)}catch(Ne){if(Ne.name!=="InvalidStateError")throw Ne;me.requestPaint();return}let Te=Math.ceil(Ve.width),be=Math.ceil(Ve.height);if(Te===0||be===0)return;(ge||A.__width!==Te||A.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Te,be,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Te,A.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Te,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(he&&ge){let me=re(ce[0]);t.texStorage2D(i.TEXTURE_2D,Pe,P,me.width,me.height)}for(let me=0,Ve=ce.length;me<Ve;me++)se=ce[me],he?_e&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,oe,ve,se):t.texImage2D(i.TEXTURE_2D,me,P,oe,ve,se);y.generateMipmaps=!1}else if(he){if(ge){let me=re($);t.texStorage2D(i.TEXTURE_2D,Pe,P,me.width,me.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,ve,$)}else t.texImage2D(i.TEXTURE_2D,0,P,oe,ve,$);_(y)&&y.mipmapsAutoUpdate===!0&&M(X),ne.__version=K.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function Wt(A,y,N){if(y.image.length!==6)return;let X=We(A,y),W=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+N);let K=n.get(W);if(W.version!==K.__version||X===!0){t.activeTexture(i.TEXTURE0+N);let ne=ut.getPrimaries(ut.workingColorSpace),V=y.colorSpace===Ci?null:ut.getPrimaries(y.colorSpace),$=y.colorSpace===Ci||ne===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let oe=y.isCompressedTexture||y.image[0].isCompressedTexture,ve=y.image[0]&&y.image[0].isDataTexture,P=[];for(let be=0;be<6;be++)!oe&&!ve?P[be]=v(y.image[be],!0,s.maxCubemapSize):P[be]=ve?y.image[be].image:y.image[be],P[be]=D(y,P[be]);let se=P[0],ce=r.convert(y.format,y.colorSpace),he=r.convert(y.type),ge=S(y.internalFormat,ce,he,y.normalized,y.colorSpace),_e=y.isVideoTexture!==!0,Pe=K.__version===void 0||X===!0,me=W.dataReady,Ve=w(y,se);De(i.TEXTURE_CUBE_MAP,y);let Te;if(y.isDepthTexture){if(ge=x(y.format===rs,y.type),Pe)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ge,se.width,se.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,se.width,se.height,0,ce,he,null)}else if(oe){_e&&Pe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,ge,se.width,se.height);for(let be=0;be<6;be++){Te=P[be].mipmaps;for(let Ne=0;Ne<Te.length;Ne++){let Ct=Te[Ne];y.format!==Ri?ce!==null?_e?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,0,0,Ct.width,Ct.height,ce,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,ge,Ct.width,Ct.height,0,Ct.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,0,0,Ct.width,Ct.height,ce,he,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne,ge,Ct.width,Ct.height,0,ce,he,Ct.data)}}}else{if(Te=y.mipmaps,_e&&Pe){Te.length>0&&Ve++;let be=re(P[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ve,ge,be.width,be.height)}for(let be=0;be<6;be++)if(ve){_e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,P[be].width,P[be].height,ce,he,P[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,P[be].width,P[be].height,0,ce,he,P[be].data);for(let Ne=0;Ne<Te.length;Ne++){let Ft=Te[Ne].image[be].image;_e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,0,0,Ft.width,Ft.height,ce,he,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,ge,Ft.width,Ft.height,0,ce,he,Ft.data)}}else{_e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ce,he,P[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ge,ce,he,P[be]);for(let Ne=0;Ne<Te.length;Ne++){let Ct=Te[Ne];_e?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,0,0,ce,he,Ct.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ne+1,ge,ce,he,Ct.image[be])}}}_(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),K.__version=W.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function vt(A,y,N,X,W,K){let ne=r.convert(N.format,N.colorSpace),V=r.convert(N.type),$=S(N.internalFormat,ne,V,N.normalized,N.colorSpace),oe=n.get(y),ve=n.get(N);if(ve.__renderTarget=y,!oe.__hasExternalTextures){let P=Math.max(1,y.width>>K),se=Math.max(1,y.height>>K);W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?t.texImage3D(W,K,$,P,se,y.depth,0,ne,V,null):t.texImage2D(W,K,$,P,se,0,ne,V,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,W,ve.__webglTexture,0,tt(y)):(W===i.TEXTURE_2D||W>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,W,ve.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function dn(A,y,N){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let X=y.depthTexture,W=X&&X.isDepthTexture?X.type:null,K=x(y.stencilBuffer,W),ne=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(y),K,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(y),K,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,K,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,A)}else{let X=y.textures;for(let W=0;W<X.length;W++){let K=X[W],ne=r.convert(K.format,K.colorSpace),V=r.convert(K.type),$=S(K.internalFormat,ne,V,K.normalized,K.colorSpace);xe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt(y),$,y.width,y.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt(y),$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(A,y,N){let X=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(y.depthTexture);W.__renderTarget=y;let K=X?y.depthTexture.image[0]:y.depthTexture.image;(!W.__webglTexture||K.width!==y.width||K.height!==y.height)&&(K.width=y.width,K.height=y.height,y.depthTexture.needsUpdate=!0),X?ue(y.depthTexture,0):pe(y.depthTexture,0);let ne=W.__webglTexture,V=tt(y),$=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,oe=y.depthTexture.format===rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Qi)xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,$,ne,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,oe,$,ne,0);else if(y.depthTexture.format===rs)xe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,$,ne,0,V):i.framebufferTexture2D(i.FRAMEBUFFER,oe,$,ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fn(A){let y=n.get(A),N=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let X=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),X){let W=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,X.removeEventListener("dispose",W)};X.addEventListener("dispose",W),y.__depthDisposeCallback=W}y.__boundDepthTexture=X}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(N)for(let X=0;X<6;X++)It(y.__webglFramebuffer[X],A,X);else A.texture.mipmaps.length>0?It(y.__webglFramebuffer[0],A,0):It(y.__webglFramebuffer,A,0);else if(N){y.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[X]),y.__webglDepthbuffer[X]===void 0)y.__webglDepthbuffer[X]=i.createRenderbuffer(),dn(y.__webglDepthbuffer[X],A,!1);else{let W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,K)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),dn(y.__webglDepthbuffer,A,!1);else{let W=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(A,y,N){let X=n.get(A);y!==void 0&&vt(X.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&fn(A)}function Nt(A){let y=A.texture,N=n.get(A),X=n.get(y);A.addEventListener("dispose",B),L(A);let W=A.textures,K=A.isWebGLCubeRenderTarget===!0,ne=W.length>1;if(ne||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=y.version,a.memory.textures++),K){N.__webglFramebuffer=[];for(let V=0;V<6;V++)if(y.mipmaps.length>0){N.__webglFramebuffer[V]=[];for(let $=0;$<y.mipmaps.length;$++)N.__webglFramebuffer[V][$]=i.createFramebuffer()}else N.__webglFramebuffer[V]=i.createFramebuffer()}else{if(y.mipmaps.length>0){N.__webglFramebuffer=[];for(let V=0;V<y.mipmaps.length;V++)N.__webglFramebuffer[V]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(ne)for(let V=0,$=W.length;V<$;V++){let oe=n.get(W[V]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&xe(A)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let V=0;V<W.length;V++){let $=W[V];N.__webglColorRenderbuffer[V]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[V]);let oe=r.convert($.format,$.colorSpace),ve=r.convert($.type),P=S($.internalFormat,oe,ve,$.normalized,$.colorSpace,A.isXRRenderTarget===!0),se=tt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,se,P,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+V,i.RENDERBUFFER,N.__webglColorRenderbuffer[V])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),dn(N.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),De(i.TEXTURE_CUBE_MAP,y);for(let V=0;V<6;V++)if(y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)vt(N.__webglFramebuffer[V][$],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,$);else vt(N.__webglFramebuffer[V],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);_(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let V=0,$=W.length;V<$;V++){let oe=W[V],ve=n.get(oe),P=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(P,ve.__webglTexture),De(P,oe),vt(N.__webglFramebuffer,A,oe,i.COLOR_ATTACHMENT0+V,P,0),_(oe)&&M(P)}t.unbindTexture()}else{let V=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(V=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,X.__webglTexture),De(V,y),y.mipmaps.length>0)for(let $=0;$<y.mipmaps.length;$++)vt(N.__webglFramebuffer[$],A,y,i.COLOR_ATTACHMENT0,V,$);else vt(N.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,V,0);_(y)?M(V):y.mipmaps.length>0&&i.texParameteri(V,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&fn(A)}function k(A){let y=A.textures;for(let N=0,X=y.length;N<X;N++){let W=y[N];if(_(W)&&W.mipmapsAutoUpdate===!0){let K=T(A),ne=n.get(W).__webglTexture;t.bindTexture(K,ne),M(K),t.unbindTexture()}}}let _n=[];function Tt(A){if(A.samples>0){if(xe(A)===!1){let y=A.textures,N=A.width,X=A.height,W=i.COLOR_BUFFER_BIT,K=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(A),V=y.length>1;if(V)for(let oe=0;oe<y.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let oe=0;oe<y.length;oe++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(W|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(W|=i.STENCIL_BUFFER_BIT)),V){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[oe]);let ve=n.get(y[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,W,i.NEAREST),c===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+oe),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&_n.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),V)for(let oe=0;oe<y.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ne.__webglColorRenderbuffer[oe]);let ve=n.get(y[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function tt(A){return Math.min(s.maxSamples,A.samples)}function xe(A){let y=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function zt(A){let y=a.render.frame;u.get(A)!==y&&(u.set(A,y),A.update())}function D(A,y){let N=A.colorSpace,X=A.format,W=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||N!==Dn&&N!==Ci&&(ut.getTransfer(N)===Ut?(X!==Ri||W!==oi)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",N)),y}function re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Fe,this.resetTextureUnits=q,this.getTextureUnits=Z,this.setTextureUnits=fe,this.setTexture2D=pe,this.setTexture2DArray=ae,this.setTexture3D=de,this.setTextureCube=ue,this.rebindTextures=cn,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=fn,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=xe,this.dispose=J}function e1(i,e){function t(n,s=Ci){let r,a=ut.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===ru)return i.UNSIGNED_SHORT_4_4_4_4;if(n===au)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Id)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rd)return i.BYTE;if(n===Cd)return i.SHORT;if(n===Ga)return i.UNSIGNED_SHORT;if(n===su)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===On)return i.HALF_FLOAT;if(n===Ld)return i.ALPHA;if(n===Dd)return i.RGB;if(n===Ri)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===rs)return i.DEPTH_STENCIL;if(n===ou)return i.RED;if(n===cu)return i.RED_INTEGER;if(n===er)return i.RG;if(n===lu)return i.RG_INTEGER;if(n===uu)return i.RGBA_INTEGER;if(n===pc||n===mc||n===gc||n===bc)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hu||n===du||n===fu||n===pu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===du)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mu||n===gu||n===bu||n===xu||n===vu||n===xc||n===_u)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mu||n===gu)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===xu)return r.COMPRESSED_R11_EAC;if(n===vu)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xc)return r.COMPRESSED_RG11_EAC;if(n===_u)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===yu||n===Mu||n===Su||n===wu||n===Tu||n===Au||n===Eu||n===Ru||n===Cu||n===Pu||n===Iu||n===Lu||n===Du||n===Nu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Su)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Au)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ru)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Cu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Pu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Iu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Du)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nu)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fu||n===Uu||n===Ou)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Fu)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ou)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bu||n===zu||n===vc||n===ku)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ku)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ur?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var t1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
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

}`,rf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:t1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new Fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Gi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,p=null,b=typeof XRWebGLBinding<"u",m=new rf,g={},v=t.getContextAttributes(),_=null,M=null,T=[],S=[],x=new Me,w=null,L=null,R=new Sn;R.viewport=new pt;let F=new Sn;F.viewport=new pt;let B=[R,F],U=new eu,H=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=T[ee];return pe===void 0&&(pe=new xa,T[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=T[ee];return pe===void 0&&(pe=new xa,T[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=T[ee];return pe===void 0&&(pe=new xa,T[ee]=pe),pe.getHandSpace()};function O(ee){let pe=S.indexOf(ee.inputSource);if(pe===-1)return;let ae=T[pe];ae!==void 0&&(ae.update(ee.inputSource,ee.frame,l||a),ae.dispatchEvent({type:ee.type,data:ee.inputSource}))}function C(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",C),s.removeEventListener("inputsourceschange",G);for(let ee=0;ee<T.length;ee++){let pe=S[ee];pe!==null&&(S[ee]=null,T[ee].disconnect(pe))}H=null,J=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(_),f=null,d=null,h=null,s=null,M=null,Fe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(x.width,x.height,!1),L!==null){let ee=L.camera;ee.fov=L.fov,ee.zoom=L.zoom,ee.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&b&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",C),s.addEventListener("inputsourceschange",G),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,de=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?rs:Qi,de=v.stencil?Ur:Wi);let Re={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new mn(d.textureWidth,d.textureHeight,{format:Ri,type:oi,depthTexture:new Es(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ae),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new mn(f.framebufferWidth,f.framebufferHeight,{format:Ri,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(ee){for(let pe=0;pe<ee.removed.length;pe++){let ae=ee.removed[pe],de=S.indexOf(ae);de>=0&&(S[de]=null,T[de].disconnect(ae))}for(let pe=0;pe<ee.added.length;pe++){let ae=ee.added[pe],de=S.indexOf(ae);if(de===-1){for(let Re=0;Re<T.length;Re++)if(Re>=S.length){S.push(ae),de=Re;break}else if(S[Re]===null){S[Re]=ae,de=Re;break}if(de===-1)break}let ue=T[de];ue&&ue.connect(ae)}}function j(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let pe=ee.near,ae=ee.far;m.texture!==null&&(m.depthNear>0&&(pe=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),U.near=F.near=R.near=pe,U.far=F.far=R.far=ae,(H!==U.near||J!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,J=U.far),U.layers.mask=ee.layers.mask|6,R.layers.mask=U.layers.mask&-5,F.layers.mask=U.layers.mask&-3;let de=ee.parent,ue=U.cameras;j(U,de);for(let Re=0;Re<ue.length;Re++)j(ue[Re],de);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&ee.isPerspectiveCamera&&(L={camera:ee,fov:ee.fov,zoom:ee.zoom}),q(ee,U,de)};function q(ee,pe,ae){ae===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(ae.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=yr*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(ee){c=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(ee){return g[ee]};let Z=null;function fe(ee,pe){if(u=pe.getViewerPose(l||a),p=pe,u!==null){let ae=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let de=!1;ae.length!==U.cameras.length&&(U.cameras.length=0,de=!0);for(let ye=0;ye<ae.length;ye++){let De=ae[ye],We=null;if(f!==null)We=f.getViewport(De);else{let Dt=h.getViewSubImage(d,De);We=Dt.viewport,ye===0&&(e.setRenderTargetTextures(M,Dt.colorTexture,Dt.depthStencilTexture),e.setRenderTarget(M))}let Xe=B[ye];Xe===void 0&&(Xe=new Sn,Xe.layers.enable(ye),Xe.viewport=new pt,B[ye]=Xe),Xe.matrix.fromArray(De.transform.matrix),Xe.matrix.decompose(Xe.position,Xe.quaternion,Xe.scale),Xe.projectionMatrix.fromArray(De.projectionMatrix),Xe.projectionMatrixInverse.copy(Xe.projectionMatrix).invert(),Xe.viewport.set(We.x,We.y,We.width,We.height),ye===0&&(U.matrix.copy(Xe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),de===!0&&U.cameras.push(Xe)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){h=n.getBinding();let ye=h.getDepthInformation(ae[0]);ye&&ye.isValid&&ye.texture&&m.init(ye,s.renderState)}if(ue&&ue.includes("camera-access")&&b){e.state.unbindTexture(),h=n.getBinding();for(let ye=0;ye<ae.length;ye++){let De=ae[ye].camera;if(De){let We=g[De];We||(We=new Xo,g[De]=We);let Xe=h.getCameraImage(De);We.sourceTexture=Xe}}}}for(let ae=0;ae<T.length;ae++){let de=S[ae],ue=T[ae];de!==null&&ue!==void 0&&ue.update(de,pe,l||a)}Z&&Z(ee,pe),pe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pe}),p=null}let Fe=new bg;Fe.setAnimationLoop(fe),this.setAnimationLoop=function(ee){Z=ee},this.dispose=function(){}}},i1=new Ye,Eg=new et;Eg.set(-1,0,0,0,1,0,0,0,1);function s1(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,qd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,v,_,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),h(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),b(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,v,_):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Un&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Un&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),_=v.envMap,M=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Eg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,v,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=_*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Un&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function b(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,e,t,n){let s={},r={};function a(v,_){let M=_.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,_){let M=s[v.id];M===void 0&&(p(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",m));let T=_.program;n.updateUBOMapping(v,T);let S=e.render.frame;r[v.id]!==S&&(l(v),r[v.id]=S)}function c(v){let _=i.createBuffer(),M=v.__size,T=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(v){let _=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,x=M.length;S<x;S++){let w=M[S];if(Array.isArray(w))for(let L=0,R=w.length;L<R;L++)u(w[L],S,L,T);else u(w,S,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(v,_,M,T){if(d(v,_,M,T)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let w=0;for(let L=0;L<x.length;L++){let R=x[L],F=b(R,!0);h(R,v.__data,w),w+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function h(v,_,M){typeof v=="number"||typeof v=="boolean"?_[M]=v:v.isMatrix3?(_[M]=v.elements[0],_[M+1]=v.elements[1],_[M+2]=v.elements[2],_[M+3]=0,_[M+4]=v.elements[3],_[M+5]=v.elements[4],_[M+6]=v.elements[5],_[M+7]=0,_[M+8]=v.elements[6],_[M+9]=v.elements[7],_[M+10]=v.elements[8],_[M+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-M),M):v.toArray(_,M)}function d(v,_,M,T){let S=v.value,x=_+"_"+M;if(Array.isArray(S)){T[x]===void 0&&(T[x]=[]);let w=T[x],L=!1;for(let R=0;R<S.length;R++)f(S[R],w,R)===!0&&(L=!0);return L}return f(S,T,x)}function f(v,_,M){if(_[M]===void 0)return typeof v=="number"||typeof v=="boolean"?_[M]=v:ArrayBuffer.isView(v)?_[M]=v.slice():_[M]=v.clone(),!0;{let T=_[M];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return _[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let _=v.uniforms,M=0,T=16;for(let x=0,w=_.length;x<w;x++){let L=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,F=L.length;R<F;R++){let B=L[R],U=Array.isArray(B.value)?B.value:[B.value],H=Array.isArray(_[x])||Array.isArray(B.value),J=M;for(let C=0,G=U.length;C<G;C++){let j=U[C],q=b(j,H),Z=M%T,fe=Z%q.boundary,Fe=Z+fe;M+=fe,Fe!==0&&T-Fe<q.storage&&(M+=T-Fe),C===0&&(J=M),M+=q.storage}let O=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new O((M-J)/Float32Array.BYTES_PER_ELEMENT),B.__offset=J}}let S=M%T;return S>0&&(M+=T-S),v.__size=M,v.__cache={},this}function b(v,_){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let _=v.target;_.removeEventListener("dispose",m),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function g(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:g}}var a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),as=null;function o1(){return as===null&&(as=new Ta(a1,16,16,er,On),as.name="DFG_LUT",as.minFilter=wn,as.magFilter=wn,as.wrapS=wi,as.wrapT=wi,as.generateMipmaps=!1,as.needsUpdate=!0),as}var $u=class{constructor(e={}){let{canvas:t=zm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let b=f,m=new Set([uu,lu,cu]),g=new Set([oi,Wi,Ga,Ur,ru,au]),v=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,S=null,x=[],w=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ei,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,F=!1,B=null,U=null,H=null,J=null;this._outputColorSpace=Yt;let O=0,C=0,G=null,j=-1,q=null,Z=new pt,fe=new pt,Fe=null,ee=new Ce(0),pe=0,ae=t.width,de=t.height,ue=1,Re=null,we=null,ye=new pt(0,0,ae,de),De=new pt(0,0,ae,de),We=!1,Xe=new Ks,Dt=new kl,Gt=!1,Wt=!1,vt=new Ye,dn=new I,It=new pt,fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function Nt(){return G===null?ue:1}let k=n;function _n(E,z){return t.getContext(E,z)}let Tt,tt,xe,zt,D,re,A,y,N,X,W,K,ne,V,$,oe,ve,P,se,ce,he,ge,_e;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",be,!1),k===null){let z="webgl2";if(k=_n(z,E),k===null)throw _n(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pe()}catch(E){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",be,!1),je("WebGLRenderer: "+E.message),E}function Pe(){Tt=new xy(k),Tt.init(),he=new e1(k,Tt),tt=new oy(k,Tt,e,he),xe=new ZM(k,Tt),tt.reversedDepthBuffer&&d&&xe.buffers.depth.setReversed(!0),U=k.createFramebuffer(),H=k.createFramebuffer(),J=k.createFramebuffer(),zt=new yy(k),D=new BM,re=new QM(k,Tt,xe,D,tt,he,zt),A=new by(R),y=new _x(k),ge=new ry(k,y),N=new vy(k,y,zt,ge),X=new Sy(k,N,y,ge,zt),P=new My(k,tt,re),$=new cy(D),W=new OM(R,A,Tt,tt,ge,$),K=new s1(R,D),ne=new kM,V=new XM(Tt),ve=new sy(R,A,xe,X,p,c),oe=new $M(R,X,tt),_e=new r1(k,zt,tt,xe),se=new ay(k,Tt,zt),ce=new _y(k,Tt,zt),zt.programs=W.programs,R.capabilities=tt,R.extensions=Tt,R.properties=D,R.renderLists=ne,R.shadowMap=oe,R.state=xe,R.info=zt}b!==oi&&(L=new Ty(b,t.width,t.height,o,s,r));let me=new af(R,k);this.xr=me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=Tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(E){E===void 0||E===ue||(ue=E,this.setSize(ae,de,!1))},this.getSize=function(E){return E.set(ae,de)},this.setSize=function(E,z,ie=!0){if(me.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=E,de=z,t.width=Math.floor(E*ue),t.height=Math.floor(z*ue),ie===!0&&(t.style.width=E+"px",t.style.height=z+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(ae*ue,de*ue).floor()},this.setDrawingBufferSize=function(E,z,ie){ae=E,de=z,ue=ie,t.width=Math.floor(E*ie),t.height=Math.floor(z*ie),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(b===oi){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Z)},this.getViewport=function(E){return E.copy(ye)},this.setViewport=function(E,z,ie,Y){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,z,ie,Y),xe.viewport(Z.copy(ye).multiplyScalar(Nt()).round())},this.getScissor=function(E){return E.copy(De)},this.setScissor=function(E,z,ie,Y){E.isVector4?De.set(E.x,E.y,E.z,E.w):De.set(E,z,ie,Y),xe.scissor(fe.copy(De).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(E){xe.setScissorTest(We=E)},this.setOpaqueSort=function(E){Re=E},this.setTransparentSort=function(E){we=E},this.getClearColor=function(E){return E.copy(ve.getClearColor())},this.setClearColor=function(){ve.setClearColor(...arguments)},this.getClearAlpha=function(){return ve.getClearAlpha()},this.setClearAlpha=function(){ve.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,ie=!0){let Y=0;if(E){let Q=!1;if(G!==null){let Ae=G.texture.format;Q=m.has(Ae)}if(Q){let Ae=G.texture.type,Ue=g.has(Ae),Ee=ve.getClearColor(),Le=ve.getClearAlpha(),He=Ee.r,$e=Ee.g,_t=Ee.b;Ue?(v[0]=He,v[1]=$e,v[2]=_t,v[3]=Le,k.clearBufferuiv(k.COLOR,0,v)):(_[0]=He,_[1]=$e,_[2]=_t,_[3]=Le,k.clearBufferiv(k.COLOR,0,_))}else Y|=k.COLOR_BUFFER_BIT}z&&(Y|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(Y|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&k.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L!==null&&L.dispose(),ve.dispose(),ne.dispose(),V.dispose(),re.dispose(),D.dispose(),A.dispose(),X.dispose(),N.dispose(),ge.dispose(),_e.dispose(),W.dispose(),me.dispose(),me.removeEventListener("sessionstart",Gs),me.removeEventListener("sessionend",qe),at.stop()};function Ve(E){E.preventDefault(),Fo("WebGLRenderer: Context Lost."),F=!0}function Te(){Fo("WebGLRenderer: Context Restored."),F=!1;let E=zt.autoReset,z=oe.enabled,ie=oe.autoUpdate,Y=oe.needsUpdate,Q=oe.type;Pe(),zt.autoReset=E,oe.enabled=z,oe.autoUpdate=ie,oe.needsUpdate=Y,oe.type=Q}function be(E){je("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ne(E){let z=E.target;z.removeEventListener("dispose",Ne),Ct(z)}function Ct(E){Ft(E),D.remove(E)}function Ft(E){let z=D.get(E).programs;z!==void 0&&(z.forEach(function(ie){W.releaseProgram(ie)}),(E.isShaderMaterial||E.isNodeMaterial)&&W.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,ie,Y,Q,Ae){z===null&&(z=fn);let Ue=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ee=Mh(E,z,ie,Y,Q);xe.setMaterial(Y,Ue);let Le=ie.index,He=1;if(Y.wireframe===!0){if(Le=N.getWireframeAttribute(ie),Le===void 0)return;He=2}let $e=ie.drawRange,_t=ie.attributes.position,Be=$e.start*He,ft=($e.start+$e.count)*He;Ae!==null&&(Be=Math.max(Be,Ae.start*He),ft=Math.min(ft,(Ae.start+Ae.count)*He)),Le!==null?(Be=Math.max(Be,0),ft=Math.min(ft,Le.count)):_t!=null&&(Be=Math.max(Be,0),ft=Math.min(ft,_t.count));let ln=ft-Be;if(ln<0||ln===1/0)return;ge.setup(Q,Y,Ee,ie,Le);let Xt,Ht=se;if(Le!==null&&(Xt=y.get(Le),Ht=ce,Ht.setIndex(Xt)),Q.isMesh)Y.wireframe===!0?(xe.setLineWidth(Y.wireframeLinewidth*Nt()),Ht.setMode(k.LINES)):Ht.setMode(k.TRIANGLES);else if(Q.isLine){let Vn=Y.linewidth;Vn===void 0&&(Vn=1),xe.setLineWidth(Vn*Nt()),Q.isLineSegments?Ht.setMode(k.LINES):Q.isLineLoop?Ht.setMode(k.LINE_LOOP):Ht.setMode(k.LINE_STRIP)}else Q.isPoints?Ht.setMode(k.POINTS):Q.isSprite&&Ht.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let Vn=Q._multiDrawStarts,Oe=Q._multiDrawCounts,Yn=Q._multiDrawCount,Lt=Le?y.get(Le).bytesPerElement:1,ur=D.get(Y).currentProgram.getUniforms();for(let Hn=0;Hn<Yn;Hn++)ur.setValue(k,"_gl_DrawID",Hn),Ht.render(Vn[Hn]/Lt,Oe[Hn])}else if(Q.isInstancedMesh)Ht.renderInstances(Be,ln,Q.count);else if(ie.isInstancedBufferGeometry){let Vn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Oe=Math.min(ie.instanceCount,Vn);Ht.renderInstances(Be,ln,Oe)}else Ht.render(Be,ln)};function yi(E,z,ie,Y){B!==null&&E.isNodeMaterial&&B.setObject(Y,E),Gt===!0&&$.setState(E,ie,!1),E.transparent===!0&&E.side===Bt&&E.forceSinglePass===!1?(E.side=Un,E.needsUpdate=!0,Ln(E,z,Y),E.side=is,E.needsUpdate=!0,Ln(E,z,Y),E.side=Bt):Ln(E,z,Y)}this.compile=function(E,z,ie=null){ie===null&&(ie=E),B!==null&&B.renderStart(E,z,ie),S=V.get(ie),S.init(z),w.push(S),ie.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),E!==ie&&E.traverseVisible(function(Q){Q.isLight&&Q.layers.test(z.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),Wt=this.localClippingEnabled,Gt=$.init(this.clippingPlanes,Wt),Gt===!0&&$.setGlobalState(this.clippingPlanes,z),B!==null&&oe.render(S.state.shadowsArray,ie,z);let Y=new Set;return E.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ae=Q.material;if(Ae)if(Array.isArray(Ae))for(let Ue=0;Ue<Ae.length;Ue++){let Ee=Ae[Ue];yi(Ee,ie,z,Q),Y.add(Ee)}else yi(Ae,ie,z,Q),Y.add(Ae)}),S=w.pop(),B!==null&&B.renderEnd(),Y},this.compileAsync=function(E,z,ie=null){let Y=this.compile(E,z,ie);return new Promise(Q=>{function Ae(){if(Y.forEach(function(Ue){let Le=D.get(Ue).currentProgram;(Le===void 0||Le.isReady())&&Y.delete(Ue)}),Y.size===0){Q(E);return}setTimeout(Ae,10)}Tt.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Ki=null;function bs(E){Ki&&Ki(E)}function Gs(){at.stop()}function qe(){at.start()}let at=new bg;at.setAnimationLoop(bs),typeof self<"u"&&at.setContext(self),this.setAnimationLoop=function(E){Ki=E,me.setAnimationLoop(E),E===null?at.stop():at.start()},me.addEventListener("sessionstart",Gs),me.addEventListener("sessionend",qe),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(E,z);let ie=me.enabled===!0&&me.isPresenting===!0,Y=L!==null&&(G===null||ie)&&L.begin(R,G);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(z),z=me.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,z,G),S=V.get(E,w.length),S.init(z),S.state.textureUnits=re.getTextureUnits(),w.push(S),vt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Dt.setFromArrayCamera(z):Xe.setFromProjectionMatrix(vt,Ti,z.reversedDepth),Wt=this.localClippingEnabled,Gt=$.init(this.clippingPlanes,Wt),T=ne.get(E,x.length),T.init(),x.push(T),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ue=R.xr.getDepthSensingMesh();Ue!==null&&Ze(Ue,z,-1/0,R.sortObjects)}Ze(E,z,0,R.sortObjects),T.finish(),B!==null&&B.updateLights(S.state.lightsArray),R.sortObjects===!0&&T.sort(Re,we),cn=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,cn&&ve.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Gt===!0&&$.beginShadows();let Q=S.state.shadowsArray;if(oe.render(Q,E,z),Gt===!0&&$.endShadows(),(Y&&L.hasRenderPass())===!1){let Ue=T.opaque,Ee=T.transmissive;if(S.setupLights(),z.isArrayCamera){let Le=z.cameras;if(Ee.length>0)for(let He=0,$e=Le.length;He<$e;He++){let _t=Le[He];nn(Ue,Ee,E,_t)}cn&&ve.render(E);for(let He=0,$e=Le.length;He<$e;He++){let _t=Le[He];qt(T,E,_t,_t.viewport)}}else Ee.length>0&&nn(Ue,Ee,E,z),cn&&ve.render(E),qt(T,E,z)}G!==null&&C===0&&(re.updateMultisampleRenderTarget(G),re.updateRenderTargetMipmap(G)),Y&&L.end(R),E.isScene===!0&&E.onAfterRender(R,E,z),ge.resetDefaultState(),j=-1,q=null,w.pop(),w.length>0?(S=w[w.length-1],re.setTextureUnits(S.state.textureUnits),Gt===!0&&$.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,B!==null&&B.renderEnd()};function Ze(E,z,ie,Y){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)ie=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ue=z.isArrayCamera?Dt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Ue)){Y&&It.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let Ee=X.update(E),Le=E.material;Le.visible&&T.push(E,Ee,Le,ie,It.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let Ue=z.isArrayCamera?Dt:Xe;if(!E.frustumCulled||E.intersectsFrustum(Ue)){let Ee=X.update(E),Le=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),It.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),It.copy(Ee.boundingSphere.center)),It.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(Le)){let He=Ee.groups;for(let $e=0,_t=He.length;$e<_t;$e++){let Be=He[$e],ft=Le[Be.materialIndex];ft&&ft.visible&&T.push(E,Ee,ft,ie,It.z,Be,z)}}else Le.visible&&T.push(E,Ee,Le,ie,It.z,null,z)}}}let Ae=E.children;for(let Ue=0,Ee=Ae.length;Ue<Ee;Ue++)Ze(Ae[Ue],z,ie,Y)}function qt(E,z,ie,Y){let{opaque:Q,transmissive:Ae,transparent:Ue}=E;S.setupLightsView(ie),Gt===!0&&$.setGlobalState(R.clippingPlanes,ie),Y&&xe.viewport(Z.copy(Y)),Q.length>0&&$t(Q,z,ie),Ae.length>0&&$t(Ae,z,ie),Ue.length>0&&$t(Ue,z,ie),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function nn(E,z,ie,Y){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Y.id]===void 0){let Be=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Y.id]=new mn(1,1,{generateMipmaps:!0,type:Be?On:oi,minFilter:ss,samples:Math.max(4,tt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ae=S.state.transmissionRenderTarget[Y.id],Ue=Y.viewport||Z;Ae.setSize(Ue.z*R.transmissionResolutionScale,Ue.w*R.transmissionResolutionScale);let Ee=R.getRenderTarget(),Le=R.getActiveCubeFace(),He=R.getActiveMipmapLevel();R.setRenderTarget(Ae),R.getClearColor(ee),pe=R.getClearAlpha(),pe<1&&R.setClearColor(16777215,.5),R.clear(),cn&&ve.render(ie);let $e=R.toneMapping;R.toneMapping=Ei;let _t=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),S.setupLightsView(Y),Gt===!0&&$.setGlobalState(R.clippingPlanes,Y),$t(E,ie,Y),re.updateMultisampleRenderTarget(Ae),re.updateRenderTargetMipmap(Ae),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let ft=0,ln=z.length;ft<ln;ft++){let Xt=z[ft],{object:Ht,geometry:Vn,material:Oe,group:Yn}=Xt;if(Oe.side===Bt&&Ht.layers.test(Y.layers)){let Lt=Oe.side;Oe.side=Un,Oe.needsUpdate=!0,ni(Ht,ie,Y,Vn,Oe,Yn),Oe.side=Lt,Oe.needsUpdate=!0,Be=!0}}Be===!0&&(re.updateMultisampleRenderTarget(Ae),re.updateRenderTargetMipmap(Ae))}R.setRenderTarget(Ee,Le,He),R.setClearColor(ee,pe),_t!==void 0&&(Y.viewport=_t),R.toneMapping=$e}function $t(E,z,ie){let Y=z.isScene===!0?z.overrideMaterial:null;for(let Q=0,Ae=E.length;Q<Ae;Q++){let Ue=E[Q],{object:Ee,geometry:Le,group:He}=Ue,$e=Ue.material;$e.allowOverride===!0&&Y!==null&&($e=Y),Ee.layers.test(ie.layers)&&ni(Ee,z,ie,Le,$e,He)}}function ni(E,z,ie,Y,Q,Ae){B!==null&&Q.isNodeMaterial&&B.setObject(E,Q),E.onBeforeRender(R,z,ie,Y,Q,Ae),E.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Q.onBeforeRender(R,z,ie,Y,E,Ae),Q.transparent===!0&&Q.side===Bt&&Q.forceSinglePass===!1?(Q.side=Un,Q.needsUpdate=!0,R.renderBufferDirect(ie,z,Y,Q,E,Ae),Q.side=is,Q.needsUpdate=!0,R.renderBufferDirect(ie,z,Y,Q,E,Ae),Q.side=Bt):R.renderBufferDirect(ie,z,Y,Q,E,Ae),E.onAfterRender(R,z,ie,Y,Q,Ae)}function yn(E){let z=0;for(let ie of E)ie.texture!==null&&z++;return z}function Ln(E,z,ie){z.isScene!==!0&&(z=fn);let Y=D.get(E),Q=S.state.lights,Ae=S.state.shadowsArray,Ue=Q.state.version,Ee=W.getParameters(E,Q.state,Ae,z,ie,S.state.lightProbeGridArray),Le=W.getProgramCacheKey(Ee),He=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Y.fog=z.fog;let $e=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=A.get(E.envMap||Y.environment,$e),Y.envMapRotation=Y.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,He===void 0&&(E.addEventListener("dispose",Ne),He=new Map,Y.programs=He,Y.programVariants=new Map);let _t=He.get(Le);if(_t!==void 0){if(Y.currentProgram===_t&&Y.lightsStateVersion===Ue)return hn(E,Ee),_t}else Ee.uniforms=W.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,ie,Ee),E.onBeforeCompile(Ee,R),_t=W.acquireProgram(Ee,Le),He.set(Le,_t),Y.uniforms=Ee.uniforms;let Be=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Be.clippingPlanes=$.uniform),hn(E,Ee),Y.needsLights=wh(E),Y.lightsStateVersion=Ue,Y.needsLights&&(Be.ambientLightColor.value=Q.state.ambient,Be.sunLights.value=Q.state.sun,Be.sunLightShadows.value=Q.state.sunShadow,Be.directionalLights.value=Q.state.directional,Be.directionalLightShadows.value=Q.state.directionalShadow,Be.spotLights.value=Q.state.spot,Be.spotLightShadows.value=Q.state.spotShadow,Be.rectAreaLights.value=Q.state.rectArea,Be.ltc_1.value=Q.state.rectAreaLTC1,Be.ltc_2.value=Q.state.rectAreaLTC2,Be.pointLights.value=Q.state.point,Be.pointLightShadows.value=Q.state.pointShadow,Be.hemisphereLights.value=Q.state.hemi,Be.sunShadowMatrix.value=Q.state.sunShadowMatrix,Be.sunShadowCascade.value=Q.state.sunShadowCascade,Be.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Be.spotLightMatrix.value=Q.state.spotLightMatrix,Be.spotLightMap.value=Q.state.spotLightMap,Be.pointShadowMatrix.value=Q.state.pointShadowMatrix),Y.numLightProbeGrids=yn(S.state.lightProbeGridArray),Y.currentProgram=_t,Y.uniformsList=null,_t}function Mi(E,z,ie,Y,Q){let Ae=D.get(E),Ue=Ae.currentProgram.id+","+Y+","+Q,Ee=Ae.programVariants.get(Ue);return Ee===void 0?(Ee=Ln(E,z,ie),Ae.programVariants.set(Ue,Ee)):(Ae.currentProgram=Ee,Ae.uniformsList=null,Ae.outputColorSpace=Y,Ae.toneMapping=Q),Ee}function hi(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Ha.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function hn(E,z){let ie=D.get(E);ie.outputColorSpace=z.outputColorSpace,ie.batching=z.batching,ie.batchingColor=z.batchingColor,ie.instancing=z.instancing,ie.instancingColor=z.instancingColor,ie.instancingMorph=z.instancingMorph,ie.skinning=z.skinning,ie.morphTargets=z.morphTargets,ie.morphNormals=z.morphNormals,ie.morphColors=z.morphColors,ie.morphTargetsCount=z.morphTargetsCount,ie.numClippingPlanes=z.numClippingPlanes,ie.numIntersection=z.numClipIntersection,ie.vertexAlphas=z.vertexAlphas,ie.vertexTangents=z.vertexTangents,ie.toneMapping=z.toneMapping}function Mh(E,z,ie,Y,Q){z.isScene!==!0&&(z=fn),re.resetTextureUnits();let Ae=z.fog,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?z.environment:null,Ee=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ut.workingColorSpace,Le=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,He=A.get(Y.envMap||Ue,Le),$e=Y.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,_t=!!ie.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Be=!!ie.morphAttributes.position,ft=!!ie.morphAttributes.normal,ln=!!ie.morphAttributes.color,Xt=Ei;Y.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Xt=R.toneMapping);let Ht=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Vn=Ht!==void 0?Ht.length:0,Oe=D.get(Y),Yn=S.state.lights;if(Gt===!0&&(Wt===!0||E!==q)){let Kt=E===q&&Y.id===j;$.setState(Y,E,Kt)}let Lt=!1,ur=!1;Y.version===Oe.__version?Oe.needsLights&&Oe.lightsStateVersion!==Yn.state.version||Q.isBatchedMesh&&Oe.batching===!1||!Q.isBatchedMesh&&Oe.batching===!0||Q.isBatchedMesh&&Oe.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Oe.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Oe.instancing===!1||!Q.isInstancedMesh&&Oe.instancing===!0||Q.isSkinnedMesh&&Oe.skinning===!1||!Q.isSkinnedMesh&&Oe.skinning===!0||Q.isInstancedMesh&&Oe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Oe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Oe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Oe.instancingMorph===!1&&Q.morphTexture!==null||Oe.envMap!==He||Y.fog===!0&&Oe.fog!==Ae||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==$.numPlanes||Oe.numIntersection!==$.numIntersection)||Oe.vertexAlphas!==$e||Oe.vertexTangents!==_t||Oe.morphTargets!==Be||Oe.morphNormals!==ft||Oe.morphColors!==ln||Oe.morphTargetsCount!==Vn||Oe.numLightProbeGrids!==yn(S.state.lightProbeGridArray)?Lt=!0:(Oe.outputColorSpace!==Ee||Oe.toneMapping!==Xt)&&(ur=!0):(Lt=!0,Oe.__version=Y.version);let Hn=Oe.currentProgram;(Lt===!0||ur===!0)&&(Hn=ur===!0?Mi(Y,z,Q,Ee,Xt):Ln(Y,z,Q),B&&Y.isNodeMaterial&&B.onUpdateProgram(Y,Hn,Oe));let Xc=!1,Vs=!1,hr=!1,Rt=Hn.getUniforms(),Cn=Oe.uniforms;if(xe.useProgram(Hn.program)&&(Xc=!0,Vs=!0,hr=!0),Y.id!==j&&(j=Y.id,Vs=!0),Xc||q!==E){xe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Rt.setValue(k,"projectionMatrix",E.projectionMatrix),Rt.setValue(k,"viewMatrix",E.matrixWorldInverse);let Mn=Rt.map.cameraPosition;Mn!==void 0&&Mn.setValue(k,dn.setFromMatrixPosition(E.matrixWorld)),tt.logarithmicDepthBuffer&&Rt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Rt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Vs=!0,hr=!0)}if(Oe.needsLights&&(Yn.state.sunShadowMap.length>0&&Rt.setValue(k,"sunShadowMap",Yn.state.sunShadowMap,re),Yn.state.directionalShadowMap.length>0&&Rt.setValue(k,"directionalShadowMap",Yn.state.directionalShadowMap,re),Yn.state.spotShadowMap.length>0&&Rt.setValue(k,"spotShadowMap",Yn.state.spotShadowMap,re),Yn.state.pointShadowMap.length>0&&Rt.setValue(k,"pointShadowMap",Yn.state.pointShadowMap,re)),Q.isSkinnedMesh){Rt.setOptional(k,Q,"bindMatrix"),Rt.setOptional(k,Q,"bindMatrixInverse");let Kt=Q.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Rt.setValue(k,"boneTexture",Kt.boneTexture,re))}Q.isBatchedMesh&&(Rt.setOptional(k,Q,"batchingTexture"),Rt.setValue(k,"batchingTexture",Q._matricesTexture,re),Rt.setOptional(k,Q,"batchingIdTexture"),Rt.setValue(k,"batchingIdTexture",Q._indirectTexture,re),Rt.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Rt.setValue(k,"batchingColorTexture",Q._colorsTexture,re));let Ui=ie.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0)&&P.update(Q,ie,Hn),(Vs||Oe.receiveShadow!==Q.receiveShadow)&&(Oe.receiveShadow=Q.receiveShadow,Rt.setValue(k,"receiveShadow",Q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&z.environment!==null&&(Cn.envMapIntensity.value=z.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=o1()),Vs){if(Rt.setValue(k,"toneMappingExposure",R.toneMappingExposure),Oe.needsLights&&Sh(Cn,hr),Ae&&Y.fog===!0&&K.refreshFogUniforms(Cn,Ae),K.refreshMaterialUniforms(Cn,Y,ue,de,S.state.transmissionRenderTarget[E.id]),Oe.needsLights&&Oe.numLightProbeGrids>0){let Kt=M,Mn=0;for(let Yi of S.state.lightProbeGridArray)Yi.texture!==null&&(Kt.textures[Mn]=Yi.texture,Kt.min[Mn]=Yi.boundingBox.min,Kt.max[Mn]=Yi.boundingBox.max,Kt.resolution[Mn]=Yi.resolution,Kt.intensity[Mn]=Yi.intensity,Mn++);for(let Yi in Kt)Kt[Yi].length=Mn;Cn.probesSH.value=Kt.textures,Cn.probesMin.value=Kt.min,Cn.probesMax.value=Kt.max,Cn.probesResolution.value=Kt.resolution,Cn.probesIntensity.value=Kt.intensity}Ha.upload(k,hi(Oe),Cn,re)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ha.upload(k,hi(Oe),Cn,re),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Rt.setValue(k,"center",Q.center),Rt.setValue(k,"modelViewMatrix",Q.modelViewMatrix),Rt.setValue(k,"normalMatrix",Q.normalMatrix),Rt.setValue(k,"modelMatrix",Q.matrixWorld),Y.uniformsGroups!==void 0){let Kt=Y.uniformsGroups;for(let Mn=0,Yi=Kt.length;Mn<Yi;Mn++){let rp=Kt[Mn];_e.update(rp,Hn),_e.bind(rp,Hn)}}return Hn}function Sh(E,z){E.ambientLightColor.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function wh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(E,z,ie){let Y=D.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),D.get(E.texture).__webglTexture=z,D.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ie,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let ie=D.get(E);ie.__webglFramebuffer=z,ie.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,ie=0){G=E,O=z,C=ie;let Y=null,Q=!1,Ae=!1;if(E){let Ee=D.get(E);if(Ee.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(k.FRAMEBUFFER,Ee.__webglFramebuffer),Z.copy(E.viewport),fe.copy(E.scissor),Fe=E.scissorTest,xe.viewport(Z),xe.scissor(fe),xe.setScissorTest(Fe),j=-1;return}else if(Ee.__webglFramebuffer===void 0)re.setupRenderTarget(E);else if(Ee.__hasExternalTextures)re.rebindTextures(E,D.get(E.texture).__webglTexture,D.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $e=E.depthTexture;if(Ee.__boundDepthTexture!==$e){if($e!==null&&D.has($e)&&(E.width!==$e.image.width||E.height!==$e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(E)}}let Le=E.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ae=!0);let He=D.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[z])?Y=He[z][ie]:Y=He[z],Q=!0):E.samples>0&&re.useMultisampledRTT(E)===!1?Y=D.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[ie]:Y=He,Z.copy(E.viewport),fe.copy(E.scissor),Fe=E.scissorTest}else Z.copy(ye).multiplyScalar(ue).round(),fe.copy(De).multiplyScalar(ue).round(),Fe=We;if(ie!==0&&(Y=U),xe.bindFramebuffer(k.FRAMEBUFFER,Y)&&xe.drawBuffers(E,Y),xe.viewport(Z),xe.scissor(fe),xe.setScissorTest(Fe),Q){let Ee=D.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,ie)}else if(Ae){let Ee=z;for(let Le=0;Le<E.textures.length;Le++){let He=D.get(E.textures[Le]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Le,He.__webglTexture,ie,Ee)}}else if(E!==null&&ie!==0){let Ee=D.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ee.__webglTexture,ie)}j=-1};function lr(E){let z=D.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=tt.textureFormatReadable(E.format),z.__typeReadable=tt.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,ie,Y,Q,Ae,Ue,Ee=0){if(!(E&&E.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=D.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le){let He=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Le);try{let $e=E.textures[Ee],_t=$e.format,Be=$e.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);let ft=lr($e);if(ft.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Y&&ie>=0&&ie<=E.height-Q&&k.readPixels(z,ie,Y,Q,he.convert(_t),he.convert(Be),Ae)}finally{xe.bindFramebuffer(k.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(E,z,ie,Y,Q,Ae,Ue,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=D.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ue!==void 0&&(Le=Le[Ue]),Array.isArray(Le)&&(Le=Le[0]),Le)if(z>=0&&z<=E.width-Y&&ie>=0&&ie<=E.height-Q){let He=xe.getBoundFramebuffer(k.READ_FRAMEBUFFER);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Le);let $e=E.textures[Ee],_t=$e.format,Be=$e.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ee);let ft=lr($e);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ln=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.bufferData(k.PIXEL_PACK_BUFFER,Ae.byteLength,k.STREAM_READ),k.readPixels(z,ie,Y,Q,he.convert(_t),he.convert(Be),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(k.READ_FRAMEBUFFER,He);let Xt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Gm(k,Xt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ln),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ae),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ln),k.deleteSync(Xt),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,ie=0){let Y=Math.pow(2,-ie),Q=Math.floor(E.image.width*Y),Ae=Math.floor(E.image.height*Y),Ue=z!==null?z.x:0,Ee=z!==null?z.y:0;re.setTexture2D(E,0),xe.activeTexture(k.TEXTURE0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,Ue,Ee,Q,Ae),xe.unbindTexture()},this.copyTextureToTexture=function(E,z,ie=null,Y=null,Q=0,Ae=0){let Ue,Ee,Le,He,$e,_t,Be,ft,ln,Xt=E.isCompressedTexture?E.mipmaps[Ae]:E.image;if(ie!==null)Ue=ie.max.x-ie.min.x,Ee=ie.max.y-ie.min.y,Le=ie.isBox3?ie.max.z-ie.min.z:1,He=ie.min.x,$e=ie.min.y,_t=ie.isBox3?ie.min.z:0;else{let Rt=Math.pow(2,-Q);Ue=Math.floor(E.width*Rt),Ee=Math.floor(E.height*Rt),E.isDataArrayTexture?Le=Xt.depth:E.isData3DTexture?Le=Math.floor(Xt.depth*Rt):Le=1,He=0,$e=0,_t=0}Y!==null?(Be=Y.x,ft=Y.y,ln=Y.z):(Be=0,ft=0,ln=0);let Ht=he.convert(z.format),Vn=he.convert(z.type),Oe;z.isData3DTexture?(re.setTexture3D(z,0),Oe=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(re.setTexture2DArray(z,0),Oe=k.TEXTURE_2D_ARRAY):(re.setTexture2D(z,0),Oe=k.TEXTURE_2D),xe.activeTexture(k.TEXTURE0),xe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Yn=xe.getParameter(k.UNPACK_ROW_LENGTH),Lt=xe.getParameter(k.UNPACK_IMAGE_HEIGHT),ur=xe.getParameter(k.UNPACK_SKIP_PIXELS),Hn=xe.getParameter(k.UNPACK_SKIP_ROWS),Xc=xe.getParameter(k.UNPACK_SKIP_IMAGES);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Xt.width),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Xt.height),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,He),xe.pixelStorei(k.UNPACK_SKIP_ROWS,$e),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,_t);let Vs=E.isDataArrayTexture||E.isData3DTexture,hr=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Rt=D.get(E),Cn=D.get(z),Ui=D.get(Rt.__renderTarget),Kt=D.get(Cn.__renderTarget);xe.bindFramebuffer(k.READ_FRAMEBUFFER,Ui.__webglFramebuffer),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let Mn=0;Mn<Le;Mn++)Vs&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,D.get(E).__webglTexture,Q,_t+Mn),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,D.get(z).__webglTexture,Ae,ln+Mn)),k.blitFramebuffer(He,$e,He+Ue,$e+Ee,Be,ft,Be+Ue,ft+Ee,k.DEPTH_BUFFER_BIT,k.NEAREST);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Q!==0||E.isRenderTargetTexture||D.has(E)){let Rt=D.get(E),Cn=D.get(z);xe.bindFramebuffer(k.READ_FRAMEBUFFER,H),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,J);for(let Ui=0;Ui<Le;Ui++)Vs?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rt.__webglTexture,Q,_t+Ui):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rt.__webglTexture,Q),hr?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Cn.__webglTexture,Ae,ln+Ui):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Cn.__webglTexture,Ae),Q!==0?k.blitFramebuffer(He,$e,He+Ue,$e+Ee,Be,ft,Be+Ue,ft+Ee,k.COLOR_BUFFER_BIT,k.NEAREST):hr?k.copyTexSubImage3D(Oe,Ae,Be,ft,ln+Ui,He,$e,Ue,Ee):k.copyTexSubImage2D(Oe,Ae,Be,ft,He,$e,Ue,Ee);xe.bindFramebuffer(k.READ_FRAMEBUFFER,null),xe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else hr?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Oe,Ae,Be,ft,ln,Ue,Ee,Le,Ht,Vn,Xt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Oe,Ae,Be,ft,ln,Xt.width,Xt.height,Le,Ht,Xt.data):k.texSubImage3D(Oe,Ae,Be,ft,ln,Ue,Ee,Le,Ht,Vn,Xt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ae,Be,ft,Ue,Ee,Ht,Vn,Xt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ae,Be,ft,Xt.width,Xt.height,Ht,Xt.data):k.texSubImage2D(k.TEXTURE_2D,Ae,Be,ft,Ue,Ee,Ht,Vn,Xt);xe.pixelStorei(k.UNPACK_ROW_LENGTH,Yn),xe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),xe.pixelStorei(k.UNPACK_SKIP_PIXELS,ur),xe.pixelStorei(k.UNPACK_SKIP_ROWS,Hn),xe.pixelStorei(k.UNPACK_SKIP_IMAGES,Xc),Ae===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Oe),xe.unbindTexture()},this.initRenderTarget=function(E){D.get(E).__webglFramebuffer===void 0&&re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?re.setTextureCube(E,0):E.isData3DTexture?re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?re.setTexture2DArray(E,0):re.setTexture2D(E,0),xe.unbindTexture()},this.resetState=function(){O=0,C=0,G=null,xe.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var c1=new Float64Array(1),vA=new Int32Array(c1.buffer);function cf(i,e){if(e===Nd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Va||e===_c){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Va)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function eh(i){let e=new Map,t=new Map,n=i.clone();return Rg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Rg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Rg(i.children[n],e.children[n],t)}var th=class extends ns{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new bf(t)}),this.register(function(t){return new Af(t)}),this.register(function(t){return new Ef(t)}),this.register(function(t){return new Rf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new Sf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new Tf(t)}),this.register(function(t){return new wf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new nh(t,ht.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new nh(t,ht.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Cf(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ds.extractUrlBase(e);a=Ds.resolveURL(l,this.path)}else a=Ds.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Da(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Dg){try{a[ht.KHR_BINARY_GLTF]=new Pf(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Of(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ht.KHR_MATERIALS_UNLIT:a[h]=new ff;break;case ht.KHR_DRACO_MESH_COMPRESSION:a[h]=new If(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:a[h]=new Lf;break;case ht.KHR_MESH_QUANTIZATION:a[h]=new Df;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function l1(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},df=class{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new Ce(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Dn);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Zs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ir(u),l.distance=h;break;case"spot":l=new Pr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),cs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},ff=class{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return si}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Dn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Yt))}return Promise.all(s)}},pf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},mf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Me(r,r)}return Promise.all(s)}},gf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},bf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},xf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},vf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Dn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},_f=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},yf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],Dn),Promise.all(s)}},Mf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Sf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],Dn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Yt)),Promise.all(s)}},wf=class{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},Tf=class{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Qn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Af=class{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Ef=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Rf=class{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},nh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Cf=class{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Pi.TRIANGLES&&l.mode!==Pi.TRIANGLE_STRIP&&l.mode!==Pi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let p of h){let b=new Ye,m=new I,g=new kt,v=new I(1,1,1),_=new Sr(p.geometry,p.material,d);for(let T=0;T<d;T++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,T),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,T),c.SCALE&&v.fromBufferAttribute(c.SCALE,T),_.setMatrixAt(T,b.compose(m,g,v));let M=null;for(let T in c)if(T==="_COLOR_0"){let S=c[T];_.instanceColor=new Vi(S.array,S.itemSize,S.normalized)}else if(T!=="TRANSLATION"&&T!=="ROTATION"&&T!=="SCALE"){if(M===null){let x=_.geometry;M=new St,M.name=x.name;for(let w in x.attributes)M.setAttribute(w,x.attributes[w]);for(let w in x.morphAttributes)M.morphAttributes[w]=x.morphAttributes[w];x.index!==null&&M.setIndex(x.index),M.morphTargetsRelative=x.morphTargetsRelative;for(let w of x.groups)M.addGroup(w.start,w.count,w.materialIndex);x.boundingBox!==null&&(M.boundingBox=x.boundingBox.clone()),x.boundingSphere!==null&&(M.boundingSphere=x.boundingSphere.clone()),M.drawRange.start=x.drawRange.start,M.drawRange.count=x.drawRange.count,M.userData=Object.assign({},x.userData),_.geometry=M}let S=c[T];M.setAttribute(T,new Vi(S.array,S.itemSize,S.normalized))}un.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Dg="glTF",Tc=12,Cg={JSON:1313821514,BIN:5130562},Pf=class{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Tc),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Dg)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Tc,r=new DataView(e,Tc),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Cg.JSON){let l=new Uint8Array(e,Tc+a,o);this.content=n.decode(l)}else if(c===Cg.BIN){let l=Tc+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},If=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let h=Ff[u]||u.toLowerCase();o[h]=a[u]}for(let u in e.attributes){let h=Ff[u]||u.toLowerCase();if(a[u]!==void 0){let d=n.accessors[e.attributes[u]],f=ja[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let p in f.attributes){let b=f.attributes[p],m=c[p];m!==void 0&&(b.normalized=m)}h(f)},o,l,Dn,d)})})}},Lf=class{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Df=class{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}},ih=class extends ts{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,p=e*l,b=p-l,m=-2*f+3*d,g=f-d,v=1-m,_=g-d+h;for(let M=0;M!==o;M++){let T=a[b+M+o],S=a[b+M+c]*u,x=a[p+M+o],w=a[p+M]*u;r[M]=v*T+_*S+m*x+g*w}return r}},u1=new kt,Nf=class extends ih{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return u1.fromArray(r).normalize().toArray(r),r}},Pi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ja={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Pg={9728:jt,9729:wn,9984:ka,9985:iu,9986:fc,9987:ss},Ig={33071:wi,33648:fa,10497:$n},lf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ff={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},tr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},h1={CUBICSPLINE:void 0,LINEAR:_r,STEP:vr},uf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function d1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:is})),i.DefaultMaterial}function Br(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function cs(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function f1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function p1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function m1(i){let e,t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hf(t.attributes):e=i.indices+":"+hf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+hf(i.targets[n]);return e}function hf(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Uf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function g1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var b1=new Ye,Of=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new l1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Cr(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new uc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Da(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Br(r,o,s),cs(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(Ds.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=lf[s.type],o=ja[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new At(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=lf[s.type],l=ja[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0,b,m;if(f&&f!==h){let g=Math.floor(d/f),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,_=t.cache.get(v);_||(b=new l(o,g*f,s.count*f/u),_=new As(b,f/u),t.cache.add(v,_)),m=new es(_,c,d%f/u,p)}else o===null?b=new l(s.count*c):b=new l(o,d,s.count*c),m=new At(b,c,p);if(s.sparse!==void 0){let g=lf.SCALAR,v=ja[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,T=new v(a[1],_,s.sparse.count*g),S=new l(a[2],M,s.sparse.count*c);o!==null&&(m=new At(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let x=0,w=T.length;x<w;x++){let L=T[x];if(m.setX(L,S[x*c]),c>=2&&m.setY(L,S[x*c+1]),c>=3&&m.setZ(L,S[x*c+2]),c>=4&&m.setW(L,S[x*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Pg[d.magFilter]||wn,u.minFilter=Pg[d.minFilter]||ss,u.wrapS=Ig[d.wrapS]||$n,u.wrapT=Ig[d.wrapT]||$n,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==jt&&u.minFilter!==wn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(d){l=!0;let f=new Blob([d],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(d){return new Promise(function(f,p){let b=f;t.isImageBitmapLoader===!0&&(b=function(m){let g=new Tn(m);g.needsUpdate=!0,f(g)}),t.load(Ds.resolveURL(d,r.path),b,void 0,p)})})}let h=u.then(function(d){return l===!0&&o.revokeObjectURL(c),cs(d,a),d.userData.mimeType=a.mimeType||g1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),d});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Ea,Zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Aa,Zn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ot}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){let h=s[ht.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,t))}else{let h=r.pbrMetallicRoughness||{};if(o.color=new Ce(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Dn),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",h.baseColorTexture,Yt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Bt);let u=r.alphaMode||uf.OPAQUE;if(u===uf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===uf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==si&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Me(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==si&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==si){let h=r.emissiveFactor;o.emissive=new Ce().setRGB(h[0],h[1],h[2],Dn)}return r.emissiveTexture!==void 0&&a!==si&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Yt)),Promise.all(l).then(function(){let h=new a(o);return r.name&&(h.name=r.name),cs(h,r),t.associations.set(h,{materials:e}),r.extensions&&Br(s,h,r),h})}createUniqueName(e){let t=Vt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Lg(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=m1(l),h=s[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Lg(new St,l,t),l.mode===Pi.TRIANGLE_STRIP?d=d.then(f=>cf(f,_c)):l.mode===Pi.TRIANGLE_FAN&&(d=d.then(f=>cf(f,Va))),s[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?d1(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,p=u.length;f<p;f++){let b=u[f],m=a[f],g,v=l[f];if(m.mode===Pi.TRIANGLES||m.mode===Pi.TRIANGLE_STRIP||m.mode===Pi.TRIANGLE_FAN||m.mode===void 0){let _=r.isSkinnedMesh===!0,M=b.hasAttribute("skinIndex")&&b.hasAttribute("skinWeight");_&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=_&&M?new ko(b,v):new Ge(b,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Pi.LINES)g=new Vo(b,v);else if(m.mode===Pi.LINE_STRIP)g=new wr(b,v);else if(m.mode===Pi.LINE_LOOP)g=new Ho(b,v);else if(m.mode===Pi.POINTS)g=new Tr(b,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&p1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),cs(g,r),m.extensions&&Br(s,g,m),t.assignFinalMaterial(g),h.push(g)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Br(s,h[0],r),h[0];let d=new ot;r.extensions&&Br(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Sn(Wu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ls(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),cs(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let h=a[l];if(h){o.push(h);let d=new Ye;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Go(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],p=s.samplers[f.sampler],b=f.target,m=b.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,v=s.parameters!==void 0?s.parameters[p.output]:p.output;b.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",v)),l.push(p),u.push(b))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],p=h[2],b=h[3],m=h[4],g=[];for(let _=0,M=d.length;_<M;_++){let T=d[_],S=f[_],x=p[_],w=b[_],L=m[_];if(T===void 0)continue;T.updateMatrix&&T.updateMatrix();let R=n._createAnimationTracks(T,S,x,w,L);if(R)for(let F=0;F<R.length;F++)g.push(R[F])}let v=new Rr(r,void 0,g);return cs(v,s),v})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,b1)});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);if(u.userData.pivot!==void 0&&h.length>0){let f=u.userData.pivot,p=h[0];u.pivot=new I().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],p.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new wa:l.length>1?u=new ot:l.length===1?u=l[0]:u=new un,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),cs(u,r),r.extensions&&Br(n,u,r),r.matrix!==void 0){let h=new Ye;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new ot;n.name&&(r.name=s.createUniqueName(n.name)),cs(r,n),n.extensions&&Br(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++){let d=c[u];d.parent!==null?r.add(eh(d)):r.add(d)}let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof Zn||d instanceof Tn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}tr[r.path]===tr.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch(tr[r.path]){case tr.weights:u=Cs;break;case tr.rotation:u=Ps;break;case tr.translation:case tr.scale:u=$s;break;default:n.itemSize===1?u=Cs:u=$s;break}let h=s.interpolation!==void 0?h1[s.interpolation]:_r,d=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let b=new u(c[f]+"."+tr[r.path],t.array,d,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),a.push(b)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Uf(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ps?Nf:ih;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function x1(i,e,t){let n=e.attributes,s=new mi;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),o.normalized){let u=Uf(ja[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new I,c=new I;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let b=Uf(ja[d.componentType]);c.multiplyScalar(b)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ii;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Lg(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Ff[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ut.workingColorSpace!==Dn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),cs(i,e),x1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?f1(i,e.targets,t):i})}var Ng=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(g){r=g.instance,r.exports.__wasm_call_ctors()});function o(g){for(var v=new Uint8Array(g.length),_=0;_<g.length;++_){var M=g.charCodeAt(_);v[_]=M>96?M-97:M>64?M-39:M+4}for(var T=0,_=0;_<g.length;++_)v[T++]=v[_]<60?n[v[_]]:(v[_]-60)*64+v[++_];return v.buffer.slice(0,T)}function c(g,v,_,M,T,S,x){var w=g.exports.sbrk,L=M+3&-4,R=w(L*T),F=w(S.length),B=new Uint8Array(g.exports.memory.buffer);B.set(S,F);var U=v(R,M,T,F,S.length);if(U==0&&x&&x(R,L,T),_.set(B.subarray(R,R+M*T)),w(R-w(0)),U!=0)throw new Error("Malformed buffer data: "+U)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},u={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],d=0;function f(g){var v={object:new Worker(g),pending:0,requests:{}};return v.object.onmessage=function(_){var M=_.data;v.pending-=M.count,v.requests[M.id][M.action](M.value),delete v.requests[M.id]},v}function p(g){for(var v="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+m.name+";"+c.toString()+m.toString(),_=new Blob([v],{type:"text/javascript"}),M=URL.createObjectURL(_),T=h.length;T<g;++T)h[T]=f(M);for(var T=g;T<h.length;++T)h[T].object.postMessage({});h.length=g,URL.revokeObjectURL(M)}function b(g,v,_,M,T){for(var S=h[0],x=1;x<h.length;++x)h[x].pending<S.pending&&(S=h[x]);return new Promise(function(w,L){var R=new Uint8Array(_),F=++d;S.pending+=g,S.requests[F]={resolve:w,reject:L},S.object.postMessage({id:F,count:g,size:v,source:R,mode:M,filter:T},[R.buffer])})}function m(g){var v=g.data;self.ready.then(function(_){if(!v.id)return self.close();try{var M=new Uint8Array(v.count*v.size);c(_,_.exports[v.mode],M,v.count,v.size,v.source,_.exports[v.filter]),self.postMessage({id:v.id,count:v.count,action:"resolve",value:M},[M.buffer])}catch(T){self.postMessage({id:v.id,count:v.count,action:"reject",value:T})}})}return{ready:a,supported:!0,useWorkers:function(g){p(g)},decodeVertexBuffer:function(g,v,_,M,T){c(r,r.exports.meshopt_decodeVertexBuffer,g,v,_,M,r.exports[l[T]])},decodeIndexBuffer:function(g,v,_,M){c(r,r.exports.meshopt_decodeIndexBuffer,g,v,_,M)},decodeIndexSequence:function(g,v,_,M){c(r,r.exports.meshopt_decodeIndexSequence,g,v,_,M)},decodeGltfBuffer:function(g,v,_,M,T,S){c(r,r.exports[u[T]],g,v,_,M,r.exports[l[S]])},decodeGltfBufferAsync:function(g,v,_,M,T){return h.length>0?b(g,v,_,u[M],l[T]):a.then(function(){var S=new Uint8Array(g*v);return c(r,r.exports[u[M]],S,g,v,_,r.exports[l[T]]),S})}}})();var Ac=class i extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new Ce(t.color):new Ce(8355711),r=t.textureWidth||512,a=t.textureHeight||512,o=t.clipBias||0,c=t.shader||i.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new pi,h=new I,d=new I,f=new I,p=new Ye,b=new I(0,0,-1),m=new pt,g=new I,v=new I,_=new pt,M=new Ye,T=new mn(r,a,{samples:l,type:On}),S=new Jt({name:c.name!==void 0?c.name:"unspecified",uniforms:qu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=T.texture,S.uniforms.color.value=s,S.uniforms.textureMatrix.value=M,this.material=S,this.onBeforeRender=function(x,w,L){let R=this.getReflectionCamera(L);if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(L.matrixWorld),p.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(p),g.subVectors(d,f),g.dot(h)>0===!0&&this.forceUpdate===!1)return;g.reflect(h).negate(),g.add(d),p.extractRotation(L.matrixWorld),b.set(0,0,-1),b.applyMatrix4(p),b.add(f),v.subVectors(d,b),v.reflect(h).negate(),v.add(d),R.position.copy(g),R.up.set(0,1,0),R.up.applyMatrix4(p),R.up.reflect(h),R.lookAt(v),R.far=L.far,R.updateMatrixWorld(),R.projectionMatrix.copy(L.projectionMatrix),R.projectionMatrix.elements[8]*=-1,R.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(R.projectionMatrix),M.multiply(R.matrixWorldInverse),M.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(R.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let B=R.projectionMatrix;R.isOrthographicCamera?(_.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],_.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],_.z=-L.far,_.w=1):(_.x=(Math.sign(m.x)+B.elements[8])/B.elements[0],_.y=(Math.sign(m.y)+B.elements[9])/B.elements[5],_.z=-1,_.w=(1+B.elements[10])/B.elements[14]),m.multiplyScalar(2/m.dot(_)),B.elements[2]=m.x,B.elements[6]=m.y,R.isOrthographicCamera?(B.elements[10]=m.z-o,B.elements[14]=m.w-1):(B.elements[10]=m.z+1-o,B.elements[14]=m.w),n.visible=!1;let U=x.getRenderTarget(),H=x.xr.enabled,J=x.shadowMap.autoUpdate;x.xr.enabled=!1,x.shadowMap.autoUpdate=!1,x.setRenderTarget(T),x.state.buffers.depth.setMask(!0),x.autoClear===!1&&x.clear(),x.render(w,R),x.xr.enabled=H,x.shadowMap.autoUpdate=J,x.setRenderTarget(U);let O=L.viewport;O!==void 0&&x.state.viewport(O),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=()=>{super.dispose(),T.dispose(),n.material.dispose()},this.getReflectionCamera=function(x){let w=this._reflectionCameras.get(x);return w===void 0&&(w=x.clone(),this._reflectionCameras.set(x,w)),w}}};Ac.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var rh=["#d4936b","#e0a078","#c98560","#9a5c40","#6e3f2c"],v1=["#3f7a7c","#4a86b0","#6a4424","#5a7a34","#6a7a88"],kg=["#eae4d8","#c0582a","#3a2430","#7a4a32","#d8a850","#9a96a0"],_1=[["#efe2c4","#c9685c","#5c8c7c","#2e4066"],["#b84a38","#4a6a9a","#6a8a4a","#c89a3a"],["#e9ae24","#b8362c","#2c6a58","#34588c"],["#2c6466","#7a2c3a","#d8caa8","#2c4066"]],y1=["#263f6a","#a83a30","#1f5a4a","#2e4066"],Gg=["#3f5b69","#34465e","#6e5a46","#d0662a","#34383e"],M1=["#35544a","#a63a34","#2e3a52","#2a3038","#d8a22a"],Vg=["#cc5138","#23365c","#efb83c","#347a64","#3a404a"],Fg={pe:5,ye:5,ch:5,po:6,ba:4,so:2,cv:5,cc:5,ha:4,hc:4,att:3,pa:5,bt:5,pi:2,ta:2},S1={pe:0,ye:0,ch:2,po:3,ba:3,so:1,cv:1,cc:0,ha:0,hc:0,att:2,pa:0,bt:0,pi:0,ta:1},Ug=i=>{try{return JSON.parse(localStorage.getItem(i))}catch{return null}};function Hg(){let i=Ug("bd_avatar");if(!i||!i.v2)try{for(let n of Object.keys(localStorage))if(/^sb-.*-auth-token$/.test(n)){let s=Ug(n),r=s&&(s.user||s.currentSession&&s.currentSession.user);r&&r.user_metadata&&r.user_metadata.avatar&&(i=r.user_metadata.avatar)}}catch{}let e=i&&i.v2,t={...S1};if(e)for(let n in Fg)Number.isInteger(e[n])&&e[n]>=0&&e[n]<Fg[n]&&(t[n]=e[n]);return t}var _i=(i,e)=>{let t=document.createElement("canvas");return t.width=i,t.height=e||i,t},xi=i=>[1,3,5].map(e=>parseInt(i.substr(e,2),16)),vi=i=>"rgb("+i.map(e=>Math.max(0,Math.min(255,Math.round(e)))).join()+")";function Bf(i,e,t,n){let s=_i(e),r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,e,e),r.globalCompositeOperation="destination-in",r.drawImage(t,0,0,e,e),i.globalCompositeOperation="multiply",i.drawImage(s,0,0),i.globalCompositeOperation="source-over"}function sh(i,e,t){let n=_i(t),s=n.getContext("2d");return s.drawImage(i,0,0,t,t),s.globalCompositeOperation="multiply",s.fillStyle=e,s.fillRect(0,0,t,t),s.globalCompositeOperation="destination-in",s.drawImage(i,0,0,t,t),n}var w1=i=>()=>(i=i*16807%2147483647,i/2147483647);function T1(i,e,t){let n=_i(t),s=n.getContext("2d"),r=t/2048,a=_1[i.ha][i.hc],o=(c,l,u,h)=>s.fillRect(c*t,l*t,u*t,h*t);if(i.t)s.fillStyle=vi(xi(i.t.fond).map(c=>c*1.1+6)),s.fillRect(0,0,t,t),i.t.f(s,t);else if(i.ha===0){s.fillStyle="#ece2cc",s.fillRect(0,0,t,t),s.fillStyle=y1[i.hc];for(let c=0;c<2048;c+=50)s.fillRect(0,(c+31)*r,t,19*r)}else if(i.ha===1)s.fillStyle=vi(xi(a).map(c=>c*1.12+18)),s.fillRect(0,0,t,t);else if(i.ha===2)s.fillStyle=vi(xi(a).map(c=>c*1.1)),s.fillRect(0,0,t,t);else{s.fillStyle=vi(xi(a).map(u=>u*1.25+14)),s.fillRect(0,0,t,t);let c=_i(24,16),l=c.getContext("2d");l.strokeStyle="rgba(0,0,0,.30)",l.lineWidth=2.4,l.beginPath(),l.moveTo(0,3),l.lineTo(6,13),l.lineTo(12,3),l.lineTo(18,13),l.lineTo(24,3),l.stroke(),l.strokeStyle="rgba(255,255,255,.13)",l.beginPath(),l.moveTo(0,0),l.lineTo(6,10),l.lineTo(12,0),l.lineTo(18,10),l.lineTo(24,0),l.stroke(),s.fillStyle=s.createPattern(c,"repeat"),s.save(),s.scale(r*1.1,r*1.1),s.fillRect(0,0,t/r,t/r),s.restore(),s.fillStyle="rgba(0,0,0,.20)";for(let u of[.4,.47,.53,.6])o(u-.003,0,.006,.82);s.strokeStyle="rgba(0,0,0,.28)",s.lineWidth=7*r;for(let u of[.435,.565]){s.beginPath();for(let h=0;h<.82;h+=.002){let d=(u+.017*Math.sin(h*150))*t;h?s.lineTo(d,h*t):s.moveTo(d,0)}s.stroke(),s.beginPath();for(let h=0;h<.82;h+=.002){let d=(u-.017*Math.sin(h*150))*t;h?s.lineTo(d,h*t):s.moveTo(d,0)}s.stroke()}}if(s.globalCompositeOperation="multiply",s.drawImage(i.ha===1&&!i.t?e.h_carreaux:e.h_ombre,0,0,t,t),s.globalCompositeOperation="source-over",i.ha===2&&!i.t){s.fillStyle="rgba(236,238,232,.92)",o(.32,.7,.36,.022),o(.32,.075,.36,.022),o(0,.7,.31,.022),o(.69,.7,.31,.022),s.fillStyle="rgba(0,0,0,.16)",o(.488,.4,.003,.41),o(.51,.4,.003,.41),s.fillStyle="#efe9d6";for(let c=.46;c<.78;c+=.075)s.beginPath(),s.arc(.499*t,c*t,9*r,0,7),s.fill()}if(i.att===1&&!i.t){let c=_i(t),l=c.getContext("2d"),u=(...d)=>{l.beginPath(),d.forEach(([f,p],b)=>b?l.lineTo(f*t,p*t):l.moveTo(f*t,p*t)),l.closePath(),l.fill()};l.fillStyle=vi(xi(Gg[i.pa]).map(d=>d*1.1+8)),l.fillRect(.32*t,.665*t,.36*t,.16*t),l.fillRect(.32*t,0,.36*t,.1*t),u([.425,.53],[.575,.53],[.6,.68],[.4,.68]),u([.42,.09],[.58,.09],[.535,.2],[.465,.2]),u([.428,.545],[.452,.545],[.442,.33],[.418,.33]),u([.548,.545],[.572,.545],[.582,.33],[.558,.33]),u([.47,.19],[.5,.19],[.445,.34],[.418,.34]),u([.5,.19],[.53,.19],[.582,.34],[.555,.34]),l.strokeStyle="rgba(255,236,190,.45)",l.lineWidth=3*r,l.setLineDash([10*r,7*r]),l.strokeRect(.462*t,.572*t,.076*t,.06*t),l.beginPath(),l.moveTo(.43*t,.537*t),l.lineTo(.57*t,.537*t),l.stroke(),l.setLineDash([]),l.fillStyle="#d9b25a";for(let d of[.44,.56])l.beginPath(),l.arc(d*t,.549*t,12*r,0,7),l.fill();let h=_i(t);h.getContext("2d").drawImage(c,0,0),l.globalCompositeOperation="multiply",l.drawImage(e.h_ombre,0,0,t,t),l.globalCompositeOperation="destination-in",l.drawImage(h,0,0),s.drawImage(c,0,0)}return s.globalCompositeOperation="destination-in",s.drawImage(e.m_haut,0,0,t,t),n}function A1(i,e,[t,n,s]){let r=_i(e),a=r.getContext("2d"),o=(c,l)=>{a.fillStyle=l;for(let u of[.085,.185,.605,.705])a.fillRect(.3*e,(u-c)*e,.4*e,2*c*e);for(let u of[.415,.585])a.fillRect((u-c)*e,.2*e,2*c*e,.4*e)};return a.fillStyle=t,a.fillRect(0,0,e,e),o(.02,n),o(.0125,s),a.globalCompositeOperation="multiply",a.drawImage(i.h_ombre,0,0,e,e),a.globalCompositeOperation="destination-in",a.drawImage(i.h_gilet,0,0,e,e),r}function Og(i,e,t){let s=_i(2048),r=s.getContext("2d"),a=xi(rh[i.pe]),o=xi(rh[0]);r.drawImage(e.h_corps,0,0,2048,2048),Bf(r,2048,e.m_mains,vi(a.map((l,u)=>255*Math.min(1,l/o[u]*.97))));{let l=_i(2048),u=l.getContext("2d");u.fillStyle=vi([44,38,28].map(h=>h*(i.pe>2?.45:1))),u.fillRect(0,0,2048,2048),u.globalCompositeOperation="destination-in",u.drawImage(e.m_mains,0,0,2048,2048),r.globalCompositeOperation="screen",r.drawImage(l,0,0),r.globalCompositeOperation="source-over"}if(Bf(r,2048,e.m_bas,vi(xi(i.t?i.t.pa:Gg[i.pa]).map(l=>l*1.08+8))),Bf(r,2048,e.m_bottes,vi(xi(i.t?i.t.bt:M1[i.bt]).map(l=>l*1.05))),i.ta){r.save(),r.globalAlpha=.62,r.strokeStyle="#1d2c44",r.lineWidth=7;for(let l of[.1,.9])r.setTransform(1,0,0,1,l*2048,.9*2048),r.beginPath(),r.arc(0,-26*1.25,26*.26,0,7),r.moveTo(0,-26),r.lineTo(0,26),r.moveTo(-26*.5,-26*.55),r.lineTo(26*.5,-26*.55),r.moveTo(-26*.85,26*.2),r.quadraticCurveTo(-26*.6,26,0,26),r.quadraticCurveTo(26*.6,26,26*.85,26*.2),r.stroke();r.restore()}let c=T1(i,e,2048);return r.drawImage(c,0,0),c.width=0,t&&r.drawImage(A1(e,2048,t),0,0),s}function E1(i,e){let n=_i(1024),s=n.getContext("2d"),r=xi(rh[i.pe]),a=xi(rh[0]);s.drawImage(e.h_tete,0,0,1024,1024),s.globalCompositeOperation="multiply",s.fillStyle=vi(r.map((d,f)=>255*Math.min(1,d/a[f]))),s.fillRect(0,0,1024,.72*1024),s.globalCompositeOperation="screen",s.fillStyle=vi([50,42,30].map(d=>d*(i.pe>2?.45:1))),s.fillRect(0,0,1024,.72*1024),s.globalCompositeOperation="source-over";let o=.262*1024,c=.932*1024;s.save(),s.beginPath(),s.arc(o,c,.0185*1024,0,7),s.clip(),s.globalCompositeOperation="color",s.fillStyle=v1[i.ye],s.fillRect(o-30,c-30,60,60),s.restore();let l=kg[i.po],u=vi(xi(l).map(d=>d*1.25+10)),h=sh(e.h_sourcils,u,1024);if(s.globalAlpha=i.so?1:.55,s.drawImage(h,0,0),i.so&&s.drawImage(h,0,-2),s.globalAlpha=1,s.globalAlpha=i.ba===0||i.ba===2?.13:0,s.globalAlpha&&s.drawImage(sh(e.h_barbe,"#8a8a92",1024),0,0),s.globalAlpha=1,i.ba){let d=sh(e.h_barbe,u,1024);if(i.ba===2){let f=d.getContext("2d"),p=_i(1024),b=p.getContext("2d");b.filter="blur(5px)",b.fillStyle="#fff",b.beginPath(),b.moveTo(.415*1024,.41*1024),b.quadraticCurveTo(.45*1024,.352*1024,.487*1024,.35*1024),b.quadraticCurveTo(.53*1024,.352*1024,.565*1024,.41*1024),b.quadraticCurveTo(.53*1024,.392*1024,.487*1024,.391*1024),b.quadraticCurveTo(.445*1024,.392*1024,.415*1024,.41*1024),b.fill(),f.globalCompositeOperation="destination-in",f.drawImage(p,0,0)}s.globalAlpha=i.ba===1?.62:1,s.drawImage(d,0,0),s.globalAlpha=1}return i.cv===1&&s.drawImage(sh(e.h_bonnet,vi(xi(Vg[i.cc]).map(d=>d*1.5)),1024),0,0),n}var nt={y:.004,z:.868,rx:.0835,ry:.108,rz:.106};function Rc(i,e,t=0){let n=e-nt.z,s,r=1,a=nt.y;if(n>=0)s=Math.sqrt(Math.max(0,1-(n/(nt.rz+t))**2));else{let l=Math.min(1,-n/.11);s=1-.34*l*l,r=(1-.14*l*l)/s}let o=Math.sin(i)*(nt.rx+t)*s*r,c=-Math.cos(i)*(nt.ry+t+.006*Math.max(0,Math.cos(i)))*s;return[o,a+c,e]}function R1(i,e){let t=_i(256),n=t.getContext("2d",{willReadFrequently:!0});for(let d=0;d<8;d++)n.drawImage(e,Math.cos(d*.785)*2,Math.sin(d*.785)*2,256,256);let s=n.getImageData(0,0,256,256).data,r=i.attributes.position,a=i.attributes.uv,o=i.attributes.normal,c=new Float32Array(r.count*3),l=new Float32Array(r.count*3),u=0;for(let d=0;d<r.count;d++){let f=r.getX(d),p=r.getY(d),b=r.getZ(d),m=o.getX(d),g=o.getY(d),v=o.getZ(d),_=a.getX(d),M=1-a.getY(d);if(b>.765&&s[(Math.min(255,Math.max(0,M*256|0))*256+Math.min(255,Math.max(0,_*256|0)))*4+3]>20){let T=Math.atan2(f/nt.rx,-(p-nt.y)/nt.ry),S=b;if(b>nt.z){let F=Math.hypot(f/nt.rx,(p-nt.y)/nt.ry,(b-nt.z)/nt.rz);S=nt.z+(b-nt.z)/F}let x=Rc(T,S),w=Math.hypot(f,p-nt.y);(Math.hypot(x[0],x[1]-nt.y)<w||b>nt.z)&&([f,p,b]=x),m=f/nt.rx**2,g=(p-nt.y)/nt.ry**2,v=Math.max(0,b-nt.z)/nt.rz**2;let R=Math.hypot(m,g,v)||1;m/=R,g/=R,v/=R,u++}c.set([f,p,b],d*3),l.set([m,g,v],d*3)}let h=i.clone();return h.setAttribute("position",new At(c,3)),h.setAttribute("normal",new At(l,3)),h}var bi=Math.PI,Ec=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t));function C1(i){let e=Math.abs(i)*180/bi,t=[[0,.941],[28,.939],[46,.928],[56,.912],[63,.868],[70,.836],[80,.834],[86,.868],[104,.872],[117,.842],[130,.814],[150,.794],[180,.788]],n=1;for(;t[n][0]<e;)n++;let s=(e-t[n-1][0])/(t[n][0]-t[n-1][0]);return t[n-1][1]+(t[n][1]-t[n-1][1])*s}var P1=[null,{l:.007,d:1,n:8,tonsure:1},{l:.012,haut:.02,n:14,peigne:[0,-.35]},{l:.034,n:20,boucle:1},{l:.011,haut:.007,n:12,peigne:[0,1.5],long:1}];function I1(i,e){let t=P1[i.ch];if(!t)return null;let n=i.cv,s=56,r=26,a=[],o=[],c=[],l=[],u=[],h=(v,_)=>{let M=(v/s*2-1)*bi,T=C1(M)-(t.long&&Math.abs(M)>1.9?.05:0)+(t.tonsure,0),S=_/r,x=nt.z+nt.rz-4e-4,w=T+(x-T)*Math.sin(S*bi/2);return{az:M,z:w,z0:T,t:S,p:Rc(M,w,.001)}};for(let v=0;v<t.n;v++){let _=(v+1)/t.n,M=a.length/3;for(let T=0;T<=r;T++)for(let S=0;S<=s;S++){let x=h(S,T),[w,L,R]=x.p,F=w/nt.rx**2,B=(L-nt.y)/nt.ry**2,U=Math.max(-.2,R-nt.z)/nt.rz**2,H=Math.hypot(F,B,U);F/=H,B/=H,U/=H;let J=Ec(.915,.965,R),O=Ec(.03,-.07,L),C=t.l+(t.haut||0)*J*(i.ch===2?.55+.45*O:1);C*=Ec(-.02,.22,x.t),t.boucle&&(C*=.55+.45*Ec(.82,.93,R)),n>1&&(C*=Ec(.918,.898,R)*.8);let G=t.peigne||[0,0],j=_*_;a.push(w+F*C*_,L+B*C*_+G[1]*C*j*(J*.8+.2),R+U*C*_-(t.boucle?0:C*j*.55*(1-U))),o.push(F,B,U),c.push(x.az*nt.ry,(1-Math.sin(x.t*bi/2))*.17+(R<nt.z,0)),l.push(_,C<.0012?1:0)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let x=M+T*(s+1)+S;a[x*3+2]>9||u.push(x,x+1,x+s+1,x+1,x+s+2,x+s+1)}}let d=new St;d.setAttribute("position",new Qe(a,3)),d.setAttribute("normal",new Qe(o,3)),d.setAttribute("uv",new Qe(c,2)),d.setAttribute("meche",new Qe(l,2)),d.setIndex(u);let f=new Ce(kg[i.po]),p=e({color:f,roughness:.85,envMapIntensity:.55,side:Bt}),b=p.onBeforeCompile;p.onBeforeCompile=(v,_)=>{b&&b(v,_),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 meche;varying vec2 vM;varying vec2 vR;varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=meche;vR=uv;vO=position;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vM;varying vec2 vR;varying vec3 vO;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}`).replace("#include <color_fragment>",`#include <color_fragment>
{float h=vM.x;if(vM.y>.5)discard;
${t.boucle?"vec3 q=vO*150.;float b=.5+.5*sin(q.x+3.*n1(q.yz*.5))*sin(q.y+3.*n1(q.zx*.5))*sin(q.z+3.*n1(q.xy*.5));float r=b*.75+.45*n1(vR*520.);if(r<h*.95)discard;diffuseColor.rgb*=mix(.30,1.0,h)*(.70+.5*b);":`vec2 c=vR*vec2(620.,${t.long?"46.":"95."});c.x+=1.6*n1(vR*70.);float touffe=n1(vR*vec2(105.,22.)),r=n1(c)*.62+touffe*.52+.10;if(h>.13&&r<h*.92)discard;diffuseColor.rgb*=mix(.34,.98,h)*(.66+.42*n1(c*1.7+3.)+.18*touffe);`}
${t.tonsure?"float chauve=length(vec2(vO.x*1.05,(vO.y-.010)))-.066;if(vO.z>.915&&chauve+.014*n1(vR*160.)<.012+h*.012)discard;if(vO.y<-.055)discard;":""}}`)};let m=p.customProgramCacheKey;p.customProgramCacheKey=()=>"poil"+i.ch+(m?m.call(p):"");let g=new Ge(d,p);return g.castShadow=!0,g}function Bg(i,e,t={}){let r=[],a=[],o=[];for(let u=0;u<=14;u++)for(let h=0;h<=48;h++){let d=(h/48*2-1)*bi,f=i(d),p=nt.z+nt.rz+e,b=Math.sin(u/14*bi/2),m=f+(p-2e-4-f)*b,g=Rc(d,m,e+(t.gonfle?t.gonfle(d,b):0));r.push(...g),a.push(h/48,b)}for(let u=0;u<14;u++)for(let h=0;h<48;h++){let d=u*49+h;o.push(d,d+1,d+48+1,d+1,d+48+2,d+48+1)}let c=new St;c.setAttribute("position",new Qe(r,3)),c.setAttribute("uv",new Qe(a,2)),c.setIndex(o),c.computeVertexNormals();let l=c.attributes.normal;for(let u=0;u<=14;u++){let h=u*49,d=h+48,f=l.getX(h)+l.getX(d),p=l.getY(h)+l.getY(d),b=l.getZ(h)+l.getZ(d),m=Math.hypot(f,p,b)||1;for(let g of[h,d])l.setXYZ(g,f/m,p/m,b/m)}return c}function zg(i,e,t,n,s){let o=[],c=[],l=[];for(let f of[0,1])for(let p=0;p<=6;p++)for(let b=0;b<=24;b++){let m=b/24*2-1,g=m*s,v=Rc(g,i(g),e),_=p/6,M=t*Math.sqrt(Math.max(0,1-m*m))*_;o.push(v[0]*(1+.1*_*(1-Math.abs(m))),v[1]-M,v[2]-n*_*_-.01*m*m*_*4*0-.018*m*m*Math.min(1,M/.02)-f*.0028),l.push(b/24,_)}let u=25,h=u*7;for(let f=0;f<2;f++)for(let p=0;p<6;p++)for(let b=0;b<24;b++){let m=f*h+p*u+b;f?c.push(m,m+u,m+1,m+1,m+u,m+u+1):c.push(m,m+1,m+u,m+1,m+u+1,m+u)}for(let f=0;f<24;f++){let p=6*u+f;c.push(p,p+1,p+h,p+1,p+h+1,p+h)}let d=new St;return d.setAttribute("position",new Qe(o,3)),d.setAttribute("uv",new Qe(l,2)),d.setIndex(c),d.computeVertexNormals(),d}var zf=(i,e,t)=>{let n=_i(i,e);t(n.getContext("2d"),i,e);let s=new Ys(n);return s.colorSpace=Yt,s.anisotropy=8,s.wrapS=$n,s},kf=(i,e,t,n=.07)=>{let s=w1(7);for(let r=0;r<e*t/7;r++)i.fillStyle=s()<.5?`rgba(0,0,0,${n})`:`rgba(255,255,255,${n})`,i.fillRect(s()*e,s()*t,1.6,1.6)};function L1(i,e){let t=new ot,n=Vg[i.cc],s=(r,a)=>{let o=new Ge(r,e({roughness:.85,side:Bt,...a}));return o.castShadow=!0,t.add(o),o};if(i.cv===3){let r=c=>.918-.012*(1-Math.cos(c))/2*1.6;s(Bg(r,.011,{gonfle:(c,l)=>.004*Math.sin(l*bi)}),{map:zf(1024,256,(c,l,u)=>{c.fillStyle=n,c.fillRect(0,0,l,u),kf(c,l,u);for(let h=0;h<6;h++){let d=(h+.5)/6*l;c.fillStyle="rgba(0,0,0,.38)",c.fillRect(d-1.5,0,3,u),c.strokeStyle="rgba(255,255,255,.28)",c.setLineDash([5,4]),c.lineWidth=1.6;for(let f of[-7,7])c.beginPath(),c.moveTo(d+f,0),c.lineTo(d+f,u),c.stroke()}c.fillStyle="rgba(0,0,0,.22)",c.fillRect(0,u-22,l,3),c.setLineDash([]),c.strokeStyle="#fff3dc",c.lineWidth=7,c.lineCap="round",c.save(),c.translate(l/2,u*.62),c.scale(.62,1),c.beginPath(),c.arc(0,-44,9,0,7),c.moveTo(0,-34),c.lineTo(0,34),c.moveTo(-18,-20),c.lineTo(18,-20),c.moveTo(-32,8),c.quadraticCurveTo(-22,34,0,34),c.quadraticCurveTo(22,34,32,8),c.stroke(),c.restore()})}),s(zg(r,.011-.001,.072,.012,1.02),{color:new Ce(n).multiplyScalar(.86)});let o=s(new Hi(.007,12,8),{color:n});o.position.set(0,nt.y,nt.z+nt.rz+.011+.001),o.scale.z=.6}else if(i.cv===2){let r=g=>.922-.01*(1-Math.cos(g))/2,c=[],l=[],u=[],h=[[0,0],[6e-4,.034],[.02,.046],[.026,.055],[.02,.063],[-.02,.066],[-.1,.067]];h.forEach(([g,v],_)=>{for(let M=0;M<=48;M++){let T=(M/48*2-1)*bi,S=Rc(T,r(T),.011),x=Math.hypot(S[0],S[1]-nt.y),w=Math.max(0,(x+g)/x);c.push(S[0]*w,nt.y+(S[1]-nt.y)*w,r(T)+v+(_>1?.01*(1+Math.cos(T))/2:0)),l.push(M/48,_/(h.length-1))}});for(let g=0;g<h.length-1;g++)for(let v=0;v<48;v++){let _=g*49+v;u.push(_,_+1,_+48+1,_+1,_+48+2,_+48+1)}let d=new St;d.setAttribute("position",new Qe(c,3)),d.setAttribute("uv",new Qe(l,2)),d.setIndex(u),d.computeVertexNormals(),s(d,{map:zf(1024,192,(g,v,_)=>{g.fillStyle=n,g.fillRect(0,0,v,_),kf(g,v,_),g.fillStyle="#182238",g.fillRect(0,_*5/6,v,_/6),g.fillStyle="#d9a93e",g.fillRect(0,_*5/6-3,v,5),g.fillRect(0,_-6,v,6)})}),s(zg(r,.011-.001,.05,.016,.98),{color:"#15161a",roughness:.22});let f={color:"#d9a441",roughness:.32,metalness:.8},p=s(new ri(.0125,.0125,.004,20),f);p.position.set(0,-(nt.ry+.011)-.006+nt.y+.003,.947);let b=s(new Er(.0055,.0013,6,16,bi),{color:"#182238"});b.position.set(0,p.position.y-.0026,.947),b.rotation.set(bi/2,0,0),b.rotation.x=-bi/2,s(new Nn(.0018,.002,.014),{color:"#182238"}).position.set(0,p.position.y-.0026,.947)}else if(i.cv===4){let r=d=>.925-.04*(1-Math.cos(d))/2,o=d=>zf(1024,256,(f,p,b)=>{f.fillStyle=n,f.fillRect(0,0,p,b),kf(f,p,b,.05),f.fillStyle="#fff4e2";for(let m=0;m<7;m++)for(let g=0;g<22;g++)f.beginPath(),f.ellipse((g+m%2/2)*p/22,(m+.5)*b/7,6.5,7.15,0,0,7),f.fill();f.fillStyle="rgba(0,0,0,.18)",f.fillRect(0,b-14,p,3)}),c=o();s(Bg(r,.0125,{gonfle:(d,f)=>.0018*Math.sin(d*7+f*5)*(1-f)}),{map:c});let l=s(new Hi(.012,14,10),{map:c}),u=nt.y+nt.ry+.0125+.004,h=r(bi)+.01;l.position.set(0,u,h),l.scale.set(1.3,.9,.9);for(let d of[-1,1]){let f=new Fn(.026,.085,4,8),p=f.attributes.position;for(let b=0;b<p.count;b++){let m=.5-p.getY(b)/.085,g=p.getX(b)*(.35+.9*m);p.setXYZ(b,g*.8+d*(.004+.028*m)+0,u+.006+.02*Math.sin(m*2.4)+.003*Math.sin(m*9+g*80),h-.08*m)}f.computeVertexNormals(),s(f,{map:c})}}return t.children.length?t:null}function D1(i){let e=new ot,t=(r,a)=>{let o=new Ge(r,i(a));return o.castShadow=!0,e.add(o),o},n=new Js([[.014,-.128,.779],[.022,-.15,.777],[.029,-.17,.768],[.032,-.182,.762]].map(r=>new I(...r)));t(new rc(n,12,.0032,8),{color:"#1b1310",roughness:.3});let s=t(new ic([[0,-.012],[.008,-.011],[.0115,-.004],[.0118,.008],[.0108,.018],[.0082,.018],[.0078,.004],[0,.002]].map(r=>new Me(...r)),20),{color:"#5a2f1a",roughness:.35,side:Bt});return s.rotation.x=bi/2,s.position.set(.033,-.188,.77),e}var N1=i=>["h_corps","h_ombre","h_carreaux","m_haut","m_bas","m_bottes","m_mains","h_tete","h_barbe","h_sourcils","h_bonnet",...i?["h_gilet"]:[]],Wg=(i,e)=>e?{...i,t:e,...e.cv===void 0?{}:{cv:e.cv},...e.cc===void 0?{}:{cc:e.cc}}:i;async function qg(i,e,{gilet:t=null,url:n=r=>r,mat:s=r=>new Ot(r)}={}){let r={};await Promise.all(N1(t).map(h=>new Promise((d,f)=>{let p=new Image;p.onload=()=>{r[h]=p,d()},p.onerror=()=>f(new Error("calque "+h)),p.src=n("perso/"+h+".webp")})));let a=h=>{let d=new Ys(h);return d.flipY=!0,d.colorSpace=Yt,d.anisotropy=8,d.wrapS=d.wrapT=$n,d.onUpdate=()=>{d.onUpdate=null,setTimeout(()=>{h.width=h.height=1},0)},d},o=null,c=null,l=null;i.corps.traverse(h=>{if(!h.isSkinnedMesh)return;let d=h.skeleton.bones.findIndex(f=>/Head$/.test(f.name));/head/i.test(h.userData.zone||"")&&(o=h),d>=0&&!c&&(c=h.skeleton.bones[d],l=h.skeleton.boneInverses[d])}),i.mats.body.map=a(Og(e,r,t)),i.mats.head.map=a(E1(e,r)),i.mats.body.needsUpdate=i.mats.head.needsUpdate=!0,e.cv!==1&&o&&(o.geometry=R1(o.geometry,r.h_bonnet));let u=new ot;u.matrixAutoUpdate=!1,u.matrix.copy(l),c&&c.add(u);for(let h of[e.cv===1&&e.ch!==4?null:I1(e,s),L1(e,s),e.pi?D1(s):null])h&&(u.add(h),h.traverse(d=>{d.isMesh&&(d.frustumCulled=!1,d.receiveShadow=!0)}));return{otes:()=>{u.removeFromParent(),u.traverse(h=>{h.isMesh&&h.geometry.dispose()});for(let h of[i.mats.body,i.mats.head])h.map&&h.map.dispose()},gilet:h=>{let d=i.mats.body.map;i.mats.body.map=a(Og(e,r,h)),d.dispose()}}}var F1=[{id:"gants",nom:"Gants",ou:"Twistlocks",niv:[["Gants de manutention","Zone verte plus large de 12 %",250,.12],["Gants cousus main","Zone verte plus large de 24 %",1400,.24]]},{id:"chaussures",nom:"Chaussures",ou:"Twistlocks",niv:[["Chaussures de s\xE9curit\xE9","Tu cours 15 % plus vite",300,.15],["Semelles de docker","Tu cours 30 % plus vite",1600,.3]]},{id:"cle",nom:"Cl\xE9 \xE0 ridoir",ou:"Saisissage",niv:[["Cl\xE9 graiss\xE9e","Zone verte plus large de 15 %",350,.15],["Cl\xE9 du chef","Zone verte plus large de 30 %",1800,.3]]},{id:"retros",nom:"R\xE9troviseurs",ou:"Ro-ro",niv:[["R\xE9tros grand angle","La premi\xE8re rayure ne compte pas",600,1],["Pare-chocs mousse","Les deux premi\xE8res rayures ne comptent pas",2200,2]]},{id:"manette",nom:"Manettes",ou:"Portique",niv:[["Manettes huil\xE9es","La charge se calme 25 % plus vite",700,.25],["Cabine sur mesure","La charge se calme 50 % plus vite",2600,.5]]}],an=(i,e,t,n,s,r)=>i.fillRect(t*e,n*e,s*e,r*e),Cc=(i,e,t,n=.5,s=.46,r=.78,a=.075,o=.0045)=>{i.fillStyle=t;for(let c=s;c<r;c+=a)i.beginPath(),i.arc(n*e,c*e,o*e,0,7),i.fill()},Xg=(i,e,t,n)=>{let s=(r,a)=>{i.fillStyle=a,i.beginPath(),r.forEach(([o,c],l)=>l?i.lineTo(o*e,c*e):i.moveTo(o*e,c*e)),i.closePath(),i.fill()};s([[.462,.412],[.538,.412],[.502,.6],[.498,.6]],n),s([[.44,.412],[.466,.412],[.499,.6],[.47,.52]],t),s([[.56,.412],[.534,.412],[.501,.6],[.53,.52]],t)},U1=[{id:"chauffe",nom:"Bleu de chauffe",txt:"Le vrai, celui qui se lave tout seul au bout de dix ans.",prix:300,pa:"#2f5b9a",bt:"#2a3038",fond:"#2f5b9a",f(i,e){i.fillStyle="rgba(12,26,54,.55)",an(i,e,.497,.4,.004,.4),an(i,e,.41,.5,.055,.004),an(i,e,.535,.5,.055,.004),an(i,e,.41,.5,.004,.07),an(i,e,.586,.5,.004,.07),Cc(i,e,"#e8dfc8")}},{id:"virage",nom:"Virage nord",txt:"Pour les soirs de match, et les lendemains.",prix:450,pa:"#e9e9ea",bt:"#f0f0f0",fond:"#f3f5f7",f(i,e){i.fillStyle="#5fb7e6";for(let t=0;t<30;t+=2)an(i,e,t/30,0,1/30,1);i.fillStyle="#d9b25a",an(i,e,0,.795,1,.006)}},{id:"boule",nom:"Dimanche au boulodrome",txt:"Polo saumon, pantalon cr\xE8me, mauvaise foi incluse.",prix:600,pa:"#dccfae",bt:"#8a5a38",fond:"#e5907c",cv:0,f(i,e){i.fillStyle="#fff3e2",an(i,e,0,.375,1,.012),an(i,e,0,.8,1,.012),Cc(i,e,"#fff3e2",.5,.42,.53,.045,.004)}},{id:"mistral",nom:"Coupe-vent Mistral",txt:"Il claque au vent, mais il ne l\xE2che rien.",prix:900,pa:"#26303c",bt:"#e8622a",fond:"#1f9d8a",f(i,e){i.fillStyle="#ffd23c",an(i,e,0,.36,1,.1),i.fillStyle="#143a44",an(i,e,0,.455,1,.012),an(i,e,.497,.36,.006,.45),i.fillStyle="rgba(240,244,240,.95)",an(i,e,0,.62,1,.016)}},{id:"cuir",nom:"Blouson de Karim",txt:"Il jure que c\u2019est du cuir. On ne lui dit rien.",prix:1500,etoiles:20,pa:"#23262c",bt:"#1b1b1e",fond:"#4a2c1e",f(i,e){i.fillStyle="#2b170e",an(i,e,.494,.38,.012,.44),an(i,e,0,.78,1,.05),i.fillStyle="#d8dde0",an(i,e,.498,.4,.004,.4),i.fillStyle="#e9e2d2",i.beginPath(),i.moveTo(.468*e,.412*e),i.lineTo(.532*e,.412*e),i.lineTo(.5*e,.47*e),i.fill()}},{id:"capitaine",nom:"Capitaine au long cours",txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non.",prix:2800,etoiles:34,pa:"#eeece4",bt:"#17181c",fond:"#1c2a4a",cv:2,cc:1,f(i,e){Xg(i,e,"#121c34","#f4f1e8"),Cc(i,e,"#e0b04a",.465,.6,.79,.06,.0055),Cc(i,e,"#e0b04a",.535,.6,.79,.06,.0055),i.fillStyle="#e0b04a";for(let t of[.775,.79,.805])an(i,e,0,t,.31,.006),an(i,e,.69,t,.31,.006)}},{id:"costume",nom:"Costume de l\u2019Estaque",txt:"Pour signer des papiers sans les lire.",prix:5e3,etoiles:52,pa:"#cbb892",bt:"#5a3320",fond:"#cbb892",cv:0,f(i,e){Xg(i,e,"#b09c74","#1d1a1c"),i.fillStyle="#b5452f",i.beginPath(),i.moveTo(.418*e,.5*e),i.lineTo(.445*e,.5*e),i.lineTo(.432*e,.478*e),i.fill(),Cc(i,e,"#6e5a3c",.5,.62,.74,.06,.005)}},{id:"legende",nom:"La L\xE9gende",txt:"Noir et or. On t\u2019entend arriver sans que tu parles.",prix:15e3,etoiles:108,pa:"#1b1b20",bt:"#d2a03c",fond:"#1b1b20",cv:3,cc:2,f(i,e){i.fillStyle="#e0b04a",an(i,e,0,.55,1,.01),an(i,e,0,.575,1,.004),an(i,e,.497,.38,.006,.44),an(i,e,0,.375,1,.012);for(let t of[.06,.25,.75,.94])an(i,e,t-.004,.4,.008,.42)}}],O1=[{id:"scooter",nom:"Le scooter de Tonton",txt:"Il d\xE9marre une fois sur une. C\u2019est d\xE9j\xE0 \xE7a.",prix:1200,v:14.5},{id:"citadine",nom:"Citadine d\u2019occasion",txt:"Trois propri\xE9taires, deux avec le permis.",prix:4500,v:19,t:0,col:"#c9862e"},{id:"fourgon",nom:"Fourgon blanc",txt:"Tout le monde va te demander un d\xE9m\xE9nagement.",prix:7500,v:17,t:4,col:"#f1f0ea"},{id:"suv",nom:"SUV",txt:"Pour monter les trottoirs du Prado.",prix:14e3,v:22.5,t:1,col:"#2d5f86",etoiles:34},{id:"sportive",nom:"La sportive",txt:"Pay\xE9e en billets de dix.",prix:35e3,v:31,t:3,col:"#8c1f22",etoiles:76}],Ka=(i,e)=>{let t=(i.outils||{})[e]||0,n=F1.find(s=>s.id===e);return t?n.niv[t-1][3]:0},jg=i=>{let e=i&&i.tenue;return e&&U1.find(t=>t.id===e)||null},Kg=i=>O1.find(e=>e.id===(i||{}).vehicule)||null;var Ja=Math.PI/180,Yg=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),Jg=(i=new Date)=>{let e={};for(let t of new Intl.DateTimeFormat("fr-FR",{timeZone:"Europe/Paris",hourCycle:"h23",year:"numeric",month:"numeric",day:"numeric",hour:"numeric",minute:"numeric"}).formatToParts(i))e[t.type]=+t.value;return e};function B1(i){let e=(Date.UTC(i.getUTCFullYear(),i.getUTCMonth(),i.getUTCDate())-Date.UTC(i.getUTCFullYear(),0,0))/864e5,t=(e-81)*360/365*Ja,n=(9.87*Math.sin(2*t)-7.53*Math.cos(t)-1.5*Math.sin(t))/60,s=23.45*Math.sin(t)*Ja,r=(i.getUTCHours()+i.getUTCMinutes()/60+5.37/15+n-12)*15*Ja,a=43.3*Ja;return{alt:Math.asin(Math.sin(a)*Math.sin(s)+Math.cos(a)*Math.cos(s)*Math.cos(r))/Ja,h:r}}var z1=i=>{let e=(i.year*372+i.month*31+i.day)*7919%2147483647,t=()=>(e=e*16807%2147483647)/2147483647;t(),t();let n=t()<.27;return{vent:n?38+t()*40:6+t()*18,dir:n?330:t()*360,nuages:n?10:t()*70,reel:!1}};function k1(i){try{let e=JSON.parse(localStorage.getItem("bd_meteo"));if(e&&Date.now()-e.t<3*36e5&&isFinite(e.vent))return{vent:e.vent,dir:e.dir,nuages:e.nuages,reel:!0}}catch{}return z1(i)}var Ya=[{a:-13,z:[.006,.015,.05],m:[.016,.034,.092],b:[.06,.082,.155],mie:[.1,.13,.22],km:.5,lum:[.2,.27,.46],kl:.35,n1:[.04,.05,.085],n2:[.1,.13,.2],b1:[.03,.036,.06],b2:[.07,.09,.14],br:[.036,.052,.098],s:[.56,.68,1],si:1.15,env:1.55,exp:2.3,eau:.16,et:1,nuit:1},{a:-5,z:[.02,.045,.165],m:[.095,.125,.32],b:[.5,.3,.34],mie:[.55,.24,.22],km:.45,lum:[.4,.25,.35],kl:.3,n1:[.24,.19,.32],n2:[.62,.33,.34],b1:[.16,.12,.22],b2:[.55,.28,.28],br:[.23,.19,.28],s:[.58,.6,.95],si:1.1,env:1.2,exp:2.25,eau:.36,et:.35,nuit:.85},{a:1,z:[.06,.125,.35],m:[.34,.31,.53],b:[1.28,.54,.29],mie:[1.55,.55,.24],km:.52,lum:[1.6,.7,.3],kl:.7,n1:[.92,.54,.5],n2:[1.9,.76,.36],b1:[.52,.32,.36],b2:[1.6,.66,.34],br:[.74,.46,.38],s:[1,.55,.29],si:3.9,env:.95,exp:2.1,eau:.72,et:0,nuit:.35},{a:11,z:[.07,.21,.52],m:[.3,.47,.72],b:[1.12,.74,.46],mie:[1.35,.72,.36],km:.55,lum:[1.5,.85,.42],kl:.55,n1:[1.25,.92,.78],n2:[1.7,1.02,.56],b1:[.62,.44,.44],b2:[1.5,.84,.46],br:[.86,.67,.52],s:[1,.74,.47],si:5.2,env:.95,exp:1.95,eau:1,et:0,nuit:0},{a:24,z:[.045,.185,.56],m:[.235,.47,.83],b:[.74,.86,.98],mie:[1.05,.94,.76],km:.32,lum:[1.3,1.15,.92],kl:.42,n1:[1.28,1.26,1.24],n2:[1.55,1.46,1.32],b1:[.86,.9,.97],b2:[1.25,1.2,1.1],br:[.7,.79,.89],s:[1,.9,.76],si:5.7,env:1.02,exp:1.72,eau:1.12,et:0,nuit:0}],G1=(i,e,t)=>{let n={};for(let s in i)n[s]=Array.isArray(i[s])?i[s].map((r,a)=>r+(e[s][a]-r)*t):i[s]+(e[s]-i[s])*t;return n};function $g(i,e,t){let n=new Date,s=e.get("h");if(s!==null&&s!==""){let[p,b]=s.split(".").map(Number),m=Jg(n);n=new Date(n.getTime()+((p-m.hour)*60+((b||0)-m.minute))*6e4)}let r=Jg(n),a=B1(n),o=k1(r);e.get("v")&&(o.vent=+e.get("v"),o.dir=330),e.get("n")&&(o.nuages=+e.get("n"));let c=0;for(;c<Ya.length-2&&a.alt>Ya[c+1].a;)c++;let l=G1(Ya[c],Ya[c+1],Yg(Ya[c].a,Ya[c+1].a,a.alt)),u=a.alt<-4,h=Math.atan2(i.x,i.z)+Math.max(-.6,Math.min(.6,a.h*.35))*(u?0:1),d=(u?34:Math.max(13,Math.min(60,a.alt*1.12+6)))*Ja;l.sol=new I(Math.sin(h)*Math.cos(d),Math.sin(d),Math.cos(h)*Math.cos(d)),l.lune=u?1:0;let f=o.dir>=280||o.dir<=25;if(l.vent=o.vent,l.mistral=f&&o.vent>=33,l.force=Yg(12,70,o.vent),l.nuages=o.nuages/100*.8,l.reel=o.reel,l.si*=1-.42*l.nuages**2,l.heure=r.hour,l.min=r.minute,l.deNuit=r.hour>=21||r.hour<6,l.nom=r.hour+" h "+String(r.minute).padStart(2,"0")+(l.mistral?" \xB7 mistral "+Math.round(o.vent)+" km/h":""),t&&l.nuit>.5){let p=(l.nuit-.5)*2;l.s=l.s.map((b,m)=>b+([1,.84,.62][m]-b)*p),l.si+=(2.3-l.si)*p,l.env+=(1.45-l.env)*p,l.exp-=.2*p}return l}var Fs=i=>"vec3("+i.map(e=>e.toFixed(4)).join()+")",Zg=(i,e)=>`uniform vec3 sol;${e}
vec3 ciel(vec3 d,float disque){
  float h=max(d.y,0.),mu=max(dot(d,sol),0.);
  vec3 z=${Fs(i.z)},m=${Fs(i.m)},b=${Fs(i.b)};
  vec3 c=mix(mix(b,m,smoothstep(0.,.20,h)),z,smoothstep(.12,.85,h));
  c=mix(c,${Fs(i.mie)},pow(mu,6.)*${i.km.toFixed(3)}*(1.-smoothstep(.0,.7,h)));
  c+=${Fs(i.lum)}*pow(mu,48.)*${i.kl.toFixed(3)}+${i.lune?"vec3(.5,.6,.8)*pow(mu,900.)*.5":"vec3(2.,1.35,.8)*pow(mu,600.)*1.2"};
  ${i.et>.02?`{vec3 q=d*170.;vec3 i=floor(q);vec3 r=fract(sin(vec3(dot(i,vec3(12.98,78.23,37.7)),dot(i,vec3(39.3,11.1,83.1)),dot(i,vec3(73.1,52.2,9.1))))*43758.5);float e=step(.982,r.x)*smoothstep(.34,.0,length(fract(q)-.5-(r-.5)*.3));c+=mix(vec3(.75,.85,1.2),vec3(1.2,1.,.75),r.y)*e*(.35+1.6*r.z*r.z)*smoothstep(.03,.25,h)*${i.et.toFixed(2)};}`:""}
  vec2 p=d.xz/(h+.16);
  float w=fbm(p*.55+vec2(2.,7.)),q=fbm(vec2(p.x*.55+p.y*.5,p.y*1.7-p.x*1.1)*1.05+w*1.6);
  float n=smoothstep(${(.56-.3*i.nuages).toFixed(3)},${(.84-.22*i.nuages).toFixed(3)},q+.12*w)*smoothstep(.015,.16,h);
  vec3 lum=mix(${Fs(i.n1)},${Fs(i.n2)},pow(mu,3.))*(.72+.5*q);
  c=mix(c,lum,n*.80);
  float b2=smoothstep(.46,.70,fbm(vec2(atan(d.x,d.z)*5.,h*26.)))*smoothstep(.015,.05,h)*smoothstep(.17,.07,h);
  c=mix(c,mix(${Fs(i.b1)},${Fs(i.b2)},pow(mu,3.)),b2*.62);
  return c+disque*0.;}`,Qg=i=>i.lune?"(vec3(2.6,2.8,3.2)*smoothstep(.99958,.99972,dot(n,sol))*(.78+.22*vn(n.xy*260.)))":"vec3(26.,17.,9.)*smoothstep(.99955,.9998,dot(n,sol))";function e0(i,e,t,n){if(e.nuit<.3)return()=>{};let s=e.nuit,r=document.createElement("canvas");r.width=r.height=128;let a=r.getContext("2d"),o=a.createRadialGradient(64,64,0,64,64,64);o.addColorStop(0,"rgba(255,255,255,1)"),o.addColorStop(.18,"rgba(255,255,255,.42)"),o.addColorStop(.5,"rgba(255,255,255,.10)"),o.addColorStop(1,"rgba(255,255,255,0)"),a.fillStyle=o,a.fillRect(0,0,128,128);let c=new Ys(r);for(let u of t){let h=new zo(new Sa({map:c,color:new Ce(1,.66,.32).multiplyScalar(n?1.5:1.05),blending:hc,transparent:!0,depthWrite:!1,opacity:s*.75}));h.position.set(...u),h.scale.setScalar(n?11:2.1),i.add(h)}let l=[0,1,2].map(()=>{let u=new Ir(new Ce(1,.68,.38),0,n?75:15,n?1.15:1.7);return u.position.set(0,-50,0),i.add(u),{p:u,i:-1,k:0}});return(u,h,d)=>{let f=t.map((p,b)=>[(p[0]-u)**2+(p[2]-h)**2,b]).sort((p,b)=>p[0]-b[0]).slice(0,3).map(p=>p[1]);for(let p of l){let b=f.includes(p.i);if(p.k+=((b?1:0)-p.k)*Math.min(1,d*5),!b&&p.k<.03){let m=f.find(g=>!l.some(v=>v.i===g));if(m!==void 0){p.i=m;let g=t[m];p.p.position.set(g[0],g[1]-.3,g[2])}}p.p.intensity=p.k*s*(n?210:26)}}}function t0(i,e,t){if(!e.mistral)return()=>{};let n=70,s=new lc().copy(new Fn(.09,.06)),r=new Float32Array(n*4);for(let o=0;o<n*4;o++)r[o]=Math.random();s.instanceCount=n,s.setAttribute("q",new Vi(r,4));let a=new Ge(s,new Jt({side:Bt,uniforms:{t,o:{value:new I},l:{value:new Ce(...e.s).multiplyScalar(.1+.9*(1-e.nuit))}},vertexShader:"attribute vec4 q;uniform float t;uniform vec3 o;varying float c;void main(){c=q.w;float v="+(5+e.force*7).toFixed(1)+"*(.7+.6*q.x);vec3 b=vec3((q.x-.5)*30.,q.y*q.y*5.5+.12,(q.z-.5)*30.);b.z+=t*v;b.x+=t*v*.28+sin(t*2.+q.w*20.)*.8;b.y+=sin(t*3.1+q.x*30.)*.35*q.y;b.xz=mod(b.xz-o.xz+15.,30.)-15.+o.xz;b.y+=o.y;float a=t*(6.+q.y*8.)+q.z*20.;vec3 p=position;p.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.yz;p.xz=mat2(cos(a*.7),-sin(a*.7),sin(a*.7),cos(a*.7))*p.xz;gl_Position=projectionMatrix*viewMatrix*vec4(b+p,1.);}",fragmentShader:"uniform vec3 l;varying float c;void main(){vec3 k=c<.7?mix(vec3(.42,.22,.06),vec3(.55,.42,.12),c):vec3(.8,.78,.7);gl_FragColor=vec4(k*l,1.);}"}));return a.frustumCulled=!1,i.add(a),(o,c,l)=>a.material.uniforms.o.value.set(o,c,l)}function n0(i){if(i.force<.08)return;let e=0,t=()=>{if(!e){e=1;try{let n=new(window.AudioContext||window.webkitAudioContext),s=n.createBuffer(1,n.sampleRate*4,n.sampleRate),r=s.getChannelData(0),a=0;for(let p=0;p<r.length;p++)a=(a+.03*(Math.random()*2-1))/1.03,r[p]=a*3.2;for(let p=0;p<4e3;p++){let b=p/4e3;r[p]=r[p]*b+r[r.length-4e3+p]*(1-b)}let o=n.createBufferSource(),c=n.createBiquadFilter(),l=n.createGain(),u=n.createOscillator(),h=n.createGain(),d=n.createOscillator(),f=n.createGain();o.buffer=s,o.loop=!0,o.loopEnd=4-4e3/n.sampleRate,c.type="bandpass",c.frequency.value=330+i.force*260,c.Q.value=.8,l.gain.value=0,l.gain.linearRampToValueAtTime(.05+i.force*.2,n.currentTime+2),u.frequency.value=.13,h.gain.value=170*i.force,u.connect(h).connect(c.frequency),d.frequency.value=.07,f.gain.value=.07*i.force,d.connect(f).connect(l.gain),o.connect(c).connect(l).connect(n.destination),o.start(),u.start(),d.start(),document.addEventListener("visibilitychange",()=>document.hidden?n.suspend():n.resume())}catch{}}};addEventListener("pointerdown",t,{once:!0})}var le=i=>document.getElementById(i),kn=new URLSearchParams(location.search),jn=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),us=(i,e,t)=>i+(e-i)*t,Ke=2,ao=le("vue"),zn=new $u({canvas:ao,antialias:!1,powerPreference:"high-performance",stencil:!1});zn.outputColorSpace=Dn;zn.toneMapping=Ei;zn.shadowMap.enabled=!0;zn.shadowMap.type=Lr;var ze=new va,yt=new Sn(55,1,.2,900);yt.layers.enable(1);var Et=$g(new I(-.5,.5,.46),kn,!0),Wc=Et.sol,d0=new Ce(...Et.br),$f=`float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*vn(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}`,V1=Zg(Et,$f),Zf=new Ge(new Fn(2,2)),H1=new Ls(-1,1,1,-1,0,1),f0=new va;f0.add(Zf);Zf.frustumCulled=!1;var oh=(i,e)=>{Zf.material=i,zn.setRenderTarget(e),zn.render(f0,H1)},p0="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",po=new mn(2048,1024,{type:On,generateMipmaps:!1,depthBuffer:!1});po.texture.mapping=Fr;po.texture.wrapS=$n;oh(new Jt({uniforms:{sol:{value:Wc}},vertexShader:p0,fragmentShader:`varying vec2 v;${V1}void main(){float a=(v.x-.5)*6.2831853,b=(v.y-.5)*3.1415927;vec3 d=vec3(cos(b)*cos(a),sin(b),cos(b)*sin(a));vec3 c=ciel(d,0.);if(d.y<0.)c=mix(c*.55,vec3(.30,.25,.20)*${(Et.eau*Math.min(1,Et.eau)).toFixed(3)},smoothstep(0.,-.3,d.y));gl_FragColor=vec4(c,1.);}`}),po);zn.setRenderTarget(null);var W1=new Wa(zn);ze.environment=W1.fromEquirectangular(po.texture).texture;ze.environmentIntensity=Et.env;{let i=new Hi(600,40,24),e=new Jt({side:Un,depthWrite:!1,uniforms:{t:{value:po.texture},sol:{value:Wc}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D t;uniform vec3 sol;varying vec3 d;"+$f+"void main(){vec3 n=normalize(d);vec2 u=vec2(atan(n.z,n.x)/6.2831853+.5,asin(clamp(max(n.y,.002),-1.,1.))/3.1415927+.5);vec3 c=textureLod(t,u,0.).rgb+"+Qg(Et)+";gl_FragColor=vec4(c,1.);}"}),t=new Ge(i,e);t.renderOrder=-10,t.frustumCulled=!1,ze.add(t),ze.userData.ciel=t}ze.fog=new Bo(d0,.0021);var Gn=new Zs(new Ce(...Et.s),Et.si);Gn.castShadow=!0;Gn.shadow.mapSize.set(2048,2048);Gn.shadow.bias=-4e-4;Gn.shadow.normalBias=.035;Gn.shadow.radius=2.2;{let i=Gn.shadow.camera;i.left=i.bottom=-34,i.right=i.top=34,i.near=1,i.far=170}ze.add(Gn,Gn.target);var lh=new Zs(new Ce(1,.95,.86),0);lh.position.set(.15,1,.25);ze.add(lh);var Qf=new La,q1=new Promise(i=>{Qf.onLoad=i}),Os=window.__charge||{lire:i=>fetch(i),url:i=>i,etape:async()=>{},dernier:async()=>{},fini(){le("voile").style.opacity=0},panne(){le("panne").hidden=!1}};Qf.setURLModifier(Os.url);Xu.setURLModifier(Os.url);var m0=new Cr(Qf),Oc=(i,e=!0,t)=>{let n=m0.load("tex/"+i);return e&&(n.wrapS=n.wrapT=$n),n.colorSpace=t?Yt:Ci,n.anisotropy=8,n},Kn={value:0};function qf(i,e={}){return i.onBeforeCompile=t=>{t.uniforms.temps=Kn,e.vent&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float temps;`).replace("#include <begin_vertex>","vec3 transformed=position;{vec4 wp=modelMatrix*vec4(position,1.);float k="+e.vent+"*"+(.7+Et.force*3.2).toFixed(2)+";transformed.x+=k*(sin(temps*1.3+wp.x*.7+wp.z*.4)+.5*sin(temps*3.1+wp.z*1.9+wp.y*2.));transformed.y+=k*.5*sin(temps*1.9+wp.x*1.3);}")),e.flaque&&(t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vM=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vM;float fMouil;float hf(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float nf(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hf(i),hf(i+vec2(1,0)),f.x),mix(hf(i+vec2(0,1)),hf(i+vec2(1,1)),f.x),f.y);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{float a=nf(vM.xz*.13+3.7)*.62+nf(vM.xz*.41)*.28+nf(vM.xz*1.7)*.10;float lo=1.-smoothstep(24.,58.,distance(vM,cameraPosition));fMouil=smoothstep(.665,.70,a)*step(vM.y,2.2)*lo;float bord=smoothstep(.58,.68,a)*step(vM.y,2.2);roughnessFactor=mix(mix(roughnessFactor,.6,bord*.7),.10,fMouil);diffuseColor.rgb*=1.-.30*bord-.38*fMouil;diffuseColor.rgb*=.90+.20*nf(vM.xz*.045+9.);}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=normalize(mix(normal,nonPerturbedNormal,fMouil*.94));`)),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb*=pow(clamp(vColor.rgb,0.,1.),vec3(2.2));"+(e.feuille,"")).replace("#include <aomap_fragment>","{float ao=.20+.80*clamp(vColor.a,0.,1.);"+(e.vitre?"ao=max(ao,.75);totalEmissiveRadiance+=vec3(1.5,.78,.28)*smoothstep(.25,.6,vColor.r-vColor.b)*"+Et.nuit.toFixed(2)+";":"")+"vec3 tao=mix(vec3(.09,.045,.03),vec3(1.),ao);reflectedLight.indirectDiffuse*=tao;reflectedLight.indirectSpecular*=ao;"+(e.feuille?"vec3 L=directionalLights[0].direction;float tr=pow(max(dot(-geometryViewDir,L),0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*("+e.feuille+");":"")+"}")},i.customProgramCacheKey=()=>JSON.stringify(e),i}var Bn=(i,e,t)=>{let n={vertexColors:!0,envMapIntensity:1,...e};return i&&(n.map=Oc(i+".jpg",!0,!0),n.normalMap=Oc(i+"_n.jpg")),qf(new Ot(n),t)},nr=i=>new Me(i,i),Rn={bitume:Bn("bitume",{roughness:.86,normalScale:nr(.8)},{flaque:1}),tole:Bn("tole",{roughness:.52,metalness:.12,normalScale:nr(1)}),feu:Bn(null,{roughness:.4,emissive:new Ce(1,.05,.03),emissiveIntensity:.05}),phare:Bn(null,{roughness:.1,envMapIntensity:1.6,emissive:new Ce(1,.93,.78),emissiveIntensity:.5}),laque:Bn(null,{roughness:.2,metalness:.1,envMapIntensity:1.5}),dore:Bn(null,{roughness:.3,metalness:.9}),peint:Bn(null,{roughness:.8,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),marques:qf(new Ot({vertexColors:!0,map:Oc("marques.webp",!1,!0),transparent:!0,depthWrite:!1,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{m:1}),enduit:Bn("enduit",{roughness:.93,normalScale:nr(.8)}),pave:Bn("pave",{roughness:.72,normalScale:nr(1)}),mur:Bn("mur",{roughness:.9,normalScale:nr(1.1)}),tuiles:Bn("tuiles",{roughness:.85,normalScale:nr(1.2)}),roche:Bn("roche",{roughness:.95,normalScale:nr(1.3)}),bois:Bn("bois",{roughness:.62,normalScale:nr(.7)}),filet:Bn("filet",{roughness:.95}),lisse:Bn(null,{roughness:.55,metalness:.05}),toile:Bn(null,{roughness:.9,side:Bt},{vent:".012",feuille:".02+.05*tr"}),verre:Bn(null,{roughness:.08,metalness:0,envMapIntensity:1.8},{vitre:1}),lampe:new si({color:new Ce(4.2,2.5,1.1).multiplyScalar(.28+.72*Math.max(Et.nuit*1.25,Et.a<14?.75:0))}),feuilles:qf(new Ot({vertexColors:!0,map:Oc("feuilles.webp",!1,!0),alphaTest:.42,side:Bt,roughness:.8,envMapIntensity:.8}),{vent:".03",feuille:".10+.32*tr"})};Rn.feuilles.shadowSide=Bt;Rn.toile.shadowSide=Bt;var X1=async()=>{let[i,e]=await Promise.all([Os.lire("joliette.json?v=9").then(n=>n.json()),Os.lire("joliette.bin.gz?v=9").then(async n=>{let s=await n.arrayBuffer(),r=new Uint8Array(s);return r[0]!==31||r[1]!==139?s:new Response(new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()})]),t={};for(let n of i.tete){let s=new St,r=new Uint16Array(e,n.p,n.n*4),a=new Float32Array(n.n*3);for(let u=0;u<n.n;u++)for(let h=0;h<3;h++)a[u*3+h]=n.mn[h]+r[u*4+h]/65535*n.et[h];s.setAttribute("position",new At(a,3));let o=new As(new Int8Array(e,n.no,n.n*4),4);s.setAttribute("normal",new es(o,3,0,!0));let c=new Int16Array(e,n.u,n.n*2),l=new Float32Array(n.n*2);for(let u=0;u<l.length;u++)l[u]=c[u]/2048;s.setAttribute("uv",new At(l,2)),s.setAttribute("color",new At(new Uint8Array(e,n.c,n.n*4),4,!0)),s.setIndex(new At(new Uint32Array(e,n.i,n.ni),1)),t[n.nom]=s}return[i,t]};function j1(i,e,t=26){let n=i.index.array,s=i.attributes.position.array,r=new Map;for(let o=0;o<n.length;o+=3){let c=n[o]*3,l=Math.floor((s[c]+200)/t)*1e3+Math.floor((s[c+2]+200)/t),u=r.get(l);u||r.set(l,u=[]),u.push(n[o],n[o+1],n[o+2])}let a=new ot;for(let o of r.values()){let c=new St,l=new Map,u=new Uint32Array(o.length),h=[];o.forEach((f,p)=>{let b=l.get(f);b===void 0&&(b=h.length,l.set(f,b),h.push(f)),u[p]=b});for(let f of["position","normal","uv","color"]){let p=i.attributes[f],b=p.itemSize,m=f==="position"||f==="uv"?Float32Array:f==="color"?Uint8Array:Int8Array,g=new m(h.length*b),v=p.isInterleavedBufferAttribute?p.data.array:p.array,_=p.isInterleavedBufferAttribute?4:b;h.forEach((M,T)=>{for(let S=0;S<b;S++)g[T*b+S]=v[M*_+S]}),c.setAttribute(f,new At(g,b,f!=="position"&&f!=="uv"))}c.setIndex(new At(u,1)),c.computeBoundingSphere();let d=new Ge(c,e);d.matrixAutoUpdate=!1,a.add(d)}return a}var Di;function K1(i,e){let t=new Fn(900,900);Di=new Ac(t,{textureWidth:i,textureHeight:e,clipBias:.002,multisample:0,shader:{name:"eau",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},n1:{value:Oc("eau_n.jpg")},t:Kn,sol:{value:Wc},cSol:{value:Gn.color.clone().multiplyScalar(Et.si)},brume:{value:d0},cielT:{value:po.texture}},vertexShader:"uniform mat4 textureMatrix;varying vec4 u;varying vec3 w;void main(){u=textureMatrix*vec4(position,1.);vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform sampler2D tDiffuse,n1,cielT;uniform vec3 color,sol,cSol,brume;uniform float t;varying vec4 u;varying vec3 w;${$f}
  float bord(vec2 p){return min(max(p.x,0.),max(56.-p.y,0.));}
  void main(){
    vec3 V=cameraPosition-w;float D=length(V);V/=D;float large=.30+.7*smoothstep(-120.,-260.,w.z);
    vec2 p=w.xz;float am=mix(.62,1.5,large)*${(1+Et.force*1.1).toFixed(2)};
    vec3 a=texture2D(n1,p*.085+vec2(t*.012,t*.018)).xzy*2.-1.,b=texture2D(n1,p*.21+vec2(-t*.022,t*.015)).xzy*2.-1.,c=texture2D(n1,p*.021+vec2(t*.004,-t*.006)).xzy*2.-1.;
    vec3 N=a*.55+b*.45+c*.8*large;float att=1./(1.+D*.012);N=normalize(vec3(N.x*am*.34*att,1.,N.z*am*.34*att));
    float F=.02+.98*pow(1.-max(dot(N,V),0.),5.);
    vec3 r=texture2D(tDiffuse,clamp(u.xy/u.w+N.xz*vec2(.16,.30)*(.25+.75*min(1.,8./D+.2)),.002,.998)).rgb;r=min(r,vec3(1.25));
    float bo=bord(p),pr=smoothstep(-6.,7.,bo);
    vec3 fond=mix(vec3(.105,.30,.27),vec3(.012,.085,.105),pr);fond=mix(fond,vec3(.010,.060,.095),large);
    float ca=texture2D(n1,p*.16+N.xz*.4+t*.01).r*texture2D(n1,p*.13-t*.013).g;fond*=(.75+1.6*ca*(1.-pr*.6))*${Et.eau.toFixed(3)};
    vec3 H=normalize(V+sol);float sp=pow(max(dot(N,H),0.),420.)*7.+pow(max(dot(N,H),0.),60.)*.05;
    vec3 col=mix(fond,r,clamp(F*1.02+.05,0.,1.));
    float vis=mix(.55,1.,large);col+=cSol*min(sp,2.)*vis*.26;
    float e=fbm(p*3.+vec2(t*.15,-t*.1));float ec=smoothstep(.30,.0,bo+ (e-.5)*.55)*step(0.,bo)*(1.-large)*.6;col=mix(col,vec3(.85,.78,.68)*${Math.min(1,Et.eau).toFixed(3)},ec*.35*e);
    float f=1.-exp(-pow(D*.0021,2.));col=mix(col,brume,f*.9);gl_FragColor=vec4(col,1.);}`}}),Di.rotation.x=-Math.PI/2,Di.position.set(0,0,0);{let n=Di.onBeforeRender;Di.onBeforeRender=(...s)=>{Di.userData.saute||n.apply(Di,s)}}ze.add(Di)}var ep=new th;ep.setMeshoptDecoder(Ng);var Ni=(i,e={})=>{let t=m0.load("perso/"+i+".webp");return t.colorSpace=e.n?Ci:Yt,t.anisotropy=8,t.wrapS=t.wrapT=$n,t},Y1=i=>(i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`{float fr=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),3.);vec3 L=directionalLights[0].direction;outgoingLight+=diffuseColor.rgb*directionalLights[0].color*fr*.10*(.4+.6*max(dot(normal,L)+.4,0.));}
#include <opaque_fragment>`)},i);async function g0(i,e){let t=await ep.loadAsync("perso/"+i+".glb"),n=t.scene;n.scale.setScalar(.01),n.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=!0,o.frustumCulled=!1;let c=o.material.name.replace(/^[mf]\d+_/,"");o.userData.zone=c,o.material=e[c]||e.body}});let s=new Oa(n),r={};for(let o of t.animations)r[o.name]=s.clipAction(o);let a=new ot;return a.add(n),ze.add(a),{o:a,corps:n,mx:s,act:r,mats:e}}var ji=i=>Y1(new Ot(i));async function J1(i){let e=Wg(Hg(),jg(window.COMPTE&&window.COMPTE.jeu)),t=await g0("docker",{body:ji({normalMap:Ni("corps_n",{n:1}),roughness:.82}),head:ji({normalMap:Ni(e.cv===1?"tete_n":"h_tete_n",{n:1}),roughness:.68})});try{t.habit=await qg(t,e,{gilet:i,url:Os.url,mat:ji})}catch(n){console.warn("tenue",n),t.mats.body.map=Ni(i?"corps_gilet":"corps"),t.mats.head.map=Ni("tete")}return t}var Nc,Gr,uh,Qa,eo,to,Bc={value:null},zc={value:new Me},xh=(i,e)=>new Jt({uniforms:e,vertexShader:p0,fragmentShader:"varying vec2 v;"+i,depthTest:!1,depthWrite:!1}),$1=xh("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(float(i&1),float(i>>1))*2.-1.;c+=clamp(texture2D(a,v+o*px).rgb,0.,12.);}c*=.25;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.95,2.4,l),1.);}",{a:Bc,px:zc}),$a=xh("uniform sampler2D a;uniform vec2 px;void main(){vec3 c=texture2D(a,v).rgb*.196;vec2 o=px*1.41;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.297;o=px*3.29;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.0945;o=px*5.2;c+=(texture2D(a,v+o).rgb+texture2D(a,v-o).rgb)*.0104;gl_FragColor=vec4(c,1.);}",{a:Bc,px:zc}),Z1=xh(`uniform sampler2D a;uniform vec2 px;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec3 m=texture2D(a,v).rgb;float M=L(m),n=L(texture2D(a,v+vec2(0.,px.y)).rgb),s=L(texture2D(a,v-vec2(0.,px.y)).rgb),e=L(texture2D(a,v+vec2(px.x,0.)).rgb),w=L(texture2D(a,v-vec2(px.x,0.)).rgb);float hi=max(M,max(max(n,s),max(e,w))),lo=min(M,min(min(n,s),min(e,w))),r=hi-lo;
 if(r<max(.035,hi*.09)){gl_FragColor=vec4(m,1.);return;}
 float nw=L(texture2D(a,v+vec2(-px.x,px.y)).rgb),ne=L(texture2D(a,v+px).rgb),sw=L(texture2D(a,v-px).rgb),se=L(texture2D(a,v+vec2(px.x,-px.y)).rgb);
 float eh=abs(nw+sw-2.*w)+2.*abs(n+s-2.*M)+abs(ne+se-2.*e),ev=abs(nw+ne-2.*n)+2.*abs(w+e-2.*M)+abs(sw+se-2.*s);bool hz=eh>=ev;float l1=hz?s:w,l2=hz?n:e,g1=abs(l1-M),g2=abs(l2-M);bool c1=g1>=g2;float pas=hz?px.y:px.x,g=.25*max(g1,g2),lm=.5*((c1?l1:l2)+M);if(c1)pas=-pas;
 vec2 u=v;if(hz)u.y+=pas*.5;else u.x+=pas*.5;vec2 d=hz?vec2(px.x,0.):vec2(0.,px.y);vec2 p1=u-d,p2=u+d;float a1=0.,a2=0.;bool f1=false,f2=false;
 for(int i=0;i<9;i++){float q=i<3?1.:i<6?1.6:3.;if(!f1){a1=L(texture2D(a,p1).rgb)-lm;f1=abs(a1)>=g;if(!f1)p1-=d*q;}if(!f2){a2=L(texture2D(a,p2).rgb)-lm;f2=abs(a2)>=g;if(!f2)p2+=d*q;}if(f1&&f2)break;}
 float d1=hz?v.x-p1.x:v.y-p1.y,d2=hz?p2.x-v.x:p2.y-v.y,dm=min(d1,d2),fi=-dm/(d1+d2)+.5;bool pr=d1<d2;float o=((pr?a1:a2)<0.)!=(M-lm<0.)?fi:0.;
 float av=(2.*(n+s+e+w)+nw+ne+sw+se)/12.,sp=smoothstep(0.,1.,clamp(abs(av-M)/r,0.,1.));o=max(o,sp*sp*.55);vec2 q=v;if(hz)q.y+=o*pas;else q.x+=o*pas;gl_FragColor=vec4(texture2D(a,q).rgb,1.);}`,{a:Bc,px:zc}),ah=xh(`uniform sampler2D a,b,c;uniform float t,exp_;
vec3 agx(vec3 x){const mat3 m=mat3(.842479,.0423282,.0423756,.0784336,.878469,.0784336,.0792237,.0791661,.879142);x=m*x;x=clamp((log2(max(x,1e-6))+12.47393)/16.5,0.,1.);vec3 x2=x*x,x4=x2*x2;return 15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;}
vec3 agxFin(vec3 x){const mat3 m=mat3(1.19688,-.0528969,-.0529716,-.0980209,1.1519,-.0980434,-.0990297,-.0989612,1.15107);return m*x;}
void main(){vec3 x=texture2D(a,v).rgb+texture2D(b,v).rgb*.55+texture2D(c,v).rgb*.75;x*=exp_;
 x=agx(x);float l=dot(x,vec3(.2126,.7152,.0722));x=pow(max(x,0.),vec3(1.33));x=mix(vec3(dot(x,vec3(.2126,.7152,.0722))),x,1.34);x=agxFin(x);
 x=mix(x,x*vec3(.95,1.0,1.07),.55*(1.-smoothstep(0.,.42,l)));x*=mix(vec3(1.),vec3(1.035,1.0,.955),smoothstep(.35,.9,l));
 vec2 q=v-.5;x*=1.-.42*dot(q,q)*1.3;float n=fract(sin(dot(gl_FragCoord.xy+fract(t)*61.,vec2(12.9898,78.233)))*43758.5453);x+=(n-.5)*.018;gl_FragColor=vec4(clamp(x,0.,1.),1.);}`,{a:{value:null},b:{value:null},c:{value:null},t:Kn,exp_:{value:+(kn.get("e")||Et.exp)}}),ds=Math.min(devicePixelRatio||1,+(kn.get("dpr")||1.6));function hh(){let i=innerWidth,e=innerHeight;zn.setPixelRatio(1);let t=Math.round(i*ds),n=Math.round(e*ds);zn.setSize(t,n,!1),yt.aspect=i/e,yt.fov=i<e?60:46,yt.updateProjectionMatrix();for(let a of[Nc,Gr,uh,Qa,eo,to])a&&a.dispose();to=new mn(t,n,{depthBuffer:!1}),tS();let s={type:On,depthBuffer:!1};Nc=new mn(t,n,{type:On,samples:4});let r=a=>new mn(Math.max(8,t>>a),Math.max(8,n>>a),s);Gr=r(2),uh=r(2),Qa=r(4),eo=r(4),Di&&Di.getRenderTarget().setSize(t>>1,n>>1)}var Q1={n:0,t:0,w:0,bas:0,rem:0,max:0};function eS(i){if(kn.has("dpr"))return;let e=Q1;if(e.max||(e.max=ds),++e.w<100||i>=.05&&e.n<3||(e.t+=i,++e.n<60))return;let t=e.t/e.n;e.n=e.t=0,t>.024&&!dh?dh=1:t>.031&&ds>1.05?(ds=Math.max(1.05,ds*.88),e.bas=e.w,hh()):t<.0178&&ds<e.max-.01&&e.w-e.bas>900&&e.rem<2&&(e.rem++,e.bas=e.w,ds=Math.min(e.max,ds/.88),hh())}var tS=()=>{typeof vueHub=="function"&&(vueHub.k=0)},dh=0,Gf=0;zn.shadowMap.autoUpdate=!1;function tp(){Gf^=1,(!dh||Gf)&&(zn.shadowMap.needsUpdate=!0),Di&&(Di.userData.saute=dh&&!Gf),zn.setRenderTarget(Nc),zn.render(ze,yt),window.__tri=[zn.info.render.triangles,zn.info.render.calls];let i=(e,t,n,s,r)=>{Bc.value=t.texture,zc.value.set(s/t.width,r/t.height),oh(e,n)};i($1,Nc,Gr,1,1),i($a,Gr,uh,1,0),i($a,uh,Gr,0,1),i($a,Gr,Qa,2,0),i($a,Qa,eo,0,1),i($a,eo,Qa,1.8,0),i($a,Qa,eo,0,1.8),ah.uniforms.a.value=Nc.texture,ah.uniforms.b.value=Gr.texture,ah.uniforms.c.value=eo.texture,oh(ah,to),Bc.value=to.texture,zc.value.set(1/to.width,1/to.height),oh(Z1,null)}var b0=[];function nS(){let i=(e,t)=>{let n=new St;return n.setAttribute("position",new Qe(e.flat(),3)),n.computeVertexNormals(),new Ge(n,new Ot({color:t,side:Bt,roughness:.8}))};for(let e=0;e<9;e++){let t=new ot,n=new Ge(new Hi(.12,10,8).scale(.8,.75,2.3),new Ot({color:"#f3efe6",roughness:.8})),s=new Ge(new Hi(.075,8,6).translate(0,.05,.27),n.material),r=new Ge(new jo(.022,.1,5).rotateX(1.57).translate(0,.04,.37),new Ot({color:"#e0a030"})),a=i([[-.05,0,-.2],[.05,0,-.2],[.1,0,-.44],[-.05,0,-.2],[.1,0,-.44],[-.1,0,-.44]],"#f3efe6");t.add(n,s,r,a);let o=[-1,1].map(c=>{let l=new ot,u=new ot;return l.add(i([[0,0,.13],[0,0,-.12],[c*.34,0,.15],[0,0,-.12],[c*.34,0,-.07],[c*.34,0,.15]],"#c9ced2")),u.position.x=c*.34,u.add(i([[0,0,.15],[0,0,-.07],[c*.34,0,-0],[0,0,-.07],[c*.32,0,-.06],[c*.34,0,0]],"#aeb5ba"),i([[c*.32,.001,-0],[c*.3,.001,-.07],[c*.47,.001,-.12]],"#26282b")),l.add(u),t.add(l),[l,u,c]});t.scale.setScalar(1.25),ze.add(t),b0.push({o:t,ailes:o,r:8+e*3.1,h:9+e*37%11,f:e*2.1,v:(.16+.03*(e%4))*(e%2?1:-1),cx:e*53%40-30,cz:20+e*29%44})}}function iS(i){for(let e of b0){let t=e.f+i*e.v,n=Math.sign(e.v);e.o.position.set(e.cx+Math.cos(t)*e.r,e.h+Math.sin(i*.4+e.f)*1.2,e.cz+Math.sin(t)*e.r),e.o.rotation.set(0,-t+(n>0?0:Math.PI),0),e.o.rotateZ(-n*.32);let s=Math.max(0,Math.sin(i*.55+e.f*3)),r=Math.sin(i*8.5+e.f)*.42*s+.12;for(let[a,o,c]of e.ailes)a.rotation.z=c*r,o.rotation.z=c*(-.18-r*.35)}}var on=(i,e)=>Math.atan2(Math.sin(e-i),Math.cos(e-i)),st=(i,e,t)=>Math.min(t,Math.max(e,i)),ui=(i,e)=>i+Math.random()*(e-i),Vr=i=>i[Math.floor(Math.random()*i.length)],dt=i=>{try{navigator.vibrate&&navigator.vibrate(i)}catch{}},mt=null,vh=!1,ar=()=>{try{mt=mt||new(window.AudioContext||window.webkitAudioContext),mt.state==="suspended"&&mt.resume()}catch{}},Pt=(i,e=.08,t=.12,n="triangle",s)=>{if(!mt||vh)return;let r=mt.currentTime,a=mt.createOscillator(),o=mt.createGain();a.type=n,a.frequency.setValueAtTime(i,r),s&&a.frequency.exponentialRampToValueAtTime(s,r+e),o.gain.setValueAtTime(t,r),o.gain.exponentialRampToValueAtTime(8e-4,r+e),a.connect(o).connect(mt.destination),a.start(r),a.stop(r+e+.02)},no=null,Fi=(i=.1,e=.2,t=1800,n=1)=>{if(!mt||vh)return;if(!no){no=mt.createBuffer(1,mt.sampleRate,mt.sampleRate);let c=no.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1}let s=mt.currentTime,r=mt.createBufferSource(),a=mt.createBiquadFilter(),o=mt.createGain();r.buffer=no,a.type="bandpass",a.frequency.value=t,a.Q.value=n,o.gain.setValueAtTime(e,s),o.gain.exponentialRampToValueAtTime(8e-4,s+i),r.connect(a).connect(o).connect(mt.destination),r.start(s,Math.random()*.6),r.stop(s+i+.02)},rt={clac:()=>{Fi(.07,.5,2600,2),Pt(190,.12,.22,"square",90),Pt(1250,.18,.06)},parfait:()=>{rt.clac(),Pt(880,.14,.1),setTimeout(()=>Pt(1320,.2,.1),70)},rate:()=>{Pt(150,.22,.2,"sawtooth",70)},cran:()=>{Fi(.03,.28,3400,4),Pt(420,.03,.05,"square")},casse:()=>{Fi(.35,.6,900,.7),Pt(300,.4,.25,"sawtooth",45)},sirene:()=>{for(let i=0;i<3;i++)setTimeout(()=>Pt(620,.24,.16,"square",930),i*250)},choc:()=>{Fi(.2,.55,500,.8),Pt(90,.2,.3,"sine",45)},ok:()=>{[523,659,784].forEach((i,e)=>setTimeout(()=>Pt(i,.18,.11),e*80))},paie:()=>{[659,784,988,1319].forEach((i,e)=>setTimeout(()=>Pt(i,.24,.1),e*95))}},ls=null;function kc(i){if(!mt||vh)return;if(i===null){if(O0(),ls){ls.g.gain.setTargetAtTime(0,mt.currentTime,.1);let t=ls;setTimeout(()=>{try{t.o.stop(),t.o2.stop()}catch{}},500),ls=null}return}if(!ls){let t=mt.createOscillator(),n=mt.createOscillator(),s=mt.createGain(),r=mt.createBiquadFilter();t.type="sawtooth",n.type="square",r.type="lowpass",r.frequency.value=260,s.gain.value=0,t.connect(r),n.connect(r),r.connect(s).connect(mt.destination),t.start(),n.start(),ls={o:t,o2:n,g:s,b:r}}let e=mt.currentTime;ls.o.frequency.setTargetAtTime(38+i*17,e,.08),ls.o2.frequency.setTargetAtTime(19+i*8.5,e,.08),ls.b.frequency.setTargetAtTime(200+i*90,e,.08),ls.g.gain.setTargetAtTime(.05+Math.min(.05,i*.012),e,.08)}var vn=window.COMPTE||{jeu:{sous:0},payer(){return Promise.resolve()},pret:Promise.resolve()},ps=i=>Math.round(i).toLocaleString("fr-FR")+" \u20AC",Pc="#e2e828",ir="#dee2e2",oo=[[0,"Docker occasionnel",1,["#ff6216",Pc,ir],"Twistlocks"],[4,"Nouveau docker",1.1,["#ff6216",Pc,ir],"Saisissage"],[10,"Docker",1.2,["#ff6216",Pc,ir],"Ro-ro"],[20,"Chauffeur",1.3,["#e6e21e","#ff6216",ir],"Portique"],[34,"Pointeur",1.4,["#3f9a4e",Pc,ir]],[52,"Docker mensuel",1.55,["#2f6fc0",Pc,ir]],[76,"Contrema\xEEtre",1.7,["#eceae2","#2f6fc0","#aeb6ba"]],[108,"Chef de service",1.9,["#c22a2a","#f4f0e6",ir]],[150,"Directeur du port",2.2,["#1c2c52","#d9a93e",ir]],[210,"L\xE9gende du port",2.6,["#17171b","#d9a93e","#f0c860"]]],x0=["orange","orange","orange","jaune","vert","bleu","blanc","rouge","bleu nuit et or","noir et or"],Bs=()=>{let i=vn.jeu.docker||{};return{etoiles:i.etoiles||0,shifts:i.shifts||0,records:i.records||{},niveaux:i.niveaux||{}}},ch=(i,e)=>i.records[e.id]||i.etoiles>=e.des,ms=i=>oo.filter(e=>i>=e[0]).pop(),v0=i=>oo.find(e=>e[0]>i),so=()=>{le("sous").textContent=ps(vn.jeu.sous||0)},sS=t0(ze,Et,Kn),_0=()=>{};n0(Et);le("lieu").lastElementChild.textContent="Marseille, "+Et.nom;var fh=[...Et.deNuit?[["Prime de nuit",1.25]]:[],...Et.mistral?[["Prime de mistral",1.15]]:[]],rS=fh.reduce((i,e)=>i*e[1],1),rr=[],Gc=[],Mt,Vc=[],y0=[],aS=[[-60.8,-.9,-100,79],[-60,70,57.2,79]],io=(i,e)=>aS.some(([t,n,s,r])=>i>t&&i<n&&e>s&&e<r)&&!Gc.some(([t,n,s,r])=>i>t-.38&&i<n+.38&&e>s-.38&&e<r+.38)&&!(e<59&&e>50&&i>38.5&&i<57.5);function oS(i){for(let[e,t,n]of Se.o&&!Se.au?[...rr,...Se.obs]:rr){let s=i.x-e,r=i.z-t,a=Math.hypot(s,r),o=n+.28;a<o&&a>1e-4&&(i.x=e+s/a*o,i.z=t+r/a*o)}}var M0=(i,e,t)=>e>Ke+.25&&t<94&&i>-61.2&&!Gc.some(([n,s,r,a])=>i>n-.25&&i<s+.25&&t>r-.25&&t<a+.25)&&!(t<55.6&&i>2.4&&e<14),te={p:new I(-14.5,Ke,60),v:0,va:0,cap:2.9,vise:2.9},it={cap:2.9,inc:.13,dr:4.9,libre:0};kn.get("x")&&(te.p.x=+kn.get("x"),te.p.z=+kn.get("z"),te.cap=te.vise=it.cap=+(kn.get("c")||0));kn.get("vc")&&(it.cap=+kn.get("vc"));var or=[{id:"verrous",des:0,mission:"Twistlocks",court:"Sous le portique",chef:"dede",nom:"D\xE9d\xE9, chef de quai",x:-7.2,z:-19.4,cap:.5,base:9,mot:"Le portique, il t\u2019attend pas. Quatre verrous, tu te sors de l\xE0, et on recommence.",regles:["Touche un coin du conteneur pour y courir.","Touche l\u2019\xE9cran quand l\u2019aiguille passe dans le vert.","Quatre verrous pos\xE9s : d\xE9gage, le grutier remonte."],sec:80},{id:"saisie",des:4,mission:"Saisissage",court:"\xC0 bord, face \xE0 la pile",chef:"idriss",nom:"Idriss, saisisseur",x:-3.6,z:33.4,cap:-.6,base:14,mot:"L\xE0-haut, c\u2019est le bras et la t\xEAte. Trop mou, \xE7a part \xE0 la mer. Trop dur, \xE7a te p\xE8te au nez.",regles:["Glisse le doigt pour amener le crochet dans l\u2019\u0153illet.","Fais des ronds avec le doigt pour serrer le ridoir.","L\xE2che dans le vert. Dans le rouge, la vis casse."],sec:95},{id:"roro",des:10,mission:"Ro-ro",court:"Dans la cale du ferry",chef:"nadia",nom:"Nadia, chef de pont",x:35.2,z:61.6,cap:-.5,base:16,mot:"C\u2019est neuf, c\u2019est pas \xE0 toi, et le bateau part \xE0 l\u2019heure. \xC9coute le placeur et rends-moi les r\xE9tros.",regles:["Tourne le volant du pouce gauche.","P\xE9dales \xE0 droite : plus ton doigt est haut, plus \xE7a appuie. Le frein sert aussi \xE0 reculer.","Suis le placeur et arr\xEAte-toi dans le rectangle, nez du c\xF4t\xE9 de la fl\xE8che.","Roue sangl\xE9e : trois coups de doigt vers le bas."],sec:150},{id:"portique",des:20,mission:"Portique",court:"Dans la cabine, \xE0 35 m\xE8tres",chef:"grutier",nom:"Karim, grutier",x:-21.6,z:-1.6,cap:.9,base:20,mot:"D\u2019en haut, tout a l\u2019air petit. C\u2019est pour \xE7a qu\u2019on pose doucement. Trente tonnes, \xE7a n\u2019a pas de sens de l\u2019humour.",regles:["Pouce gauche : le chariot avance et recule.","Pouce droit : le c\xE2ble monte et descend.","La charge se balance. L\xE2che tout, elle se calme.","Pose dans le cadre, bien dans l\u2019axe."],sec:170}],xt="libre",Je=null;var co=null,Hc=new Map,xn={id:null,x:0,y:0,dx:0,dy:0};ao.addEventListener("pointerdown",i=>{ar();try{ao.setPointerCapture(i.pointerId)}catch{}if(xt==="mission"){Je&&Je.bas&&Je.bas(i.clientX,i.clientY,i.pointerId);return}if(xt==="libre"){if(le("aide").style.opacity=0,Se.au){IS(i.clientX,i.clientY,i.pointerId)||Hc.set(i.pointerId,[i.clientX,i.clientY]);return}if(xn.id===null&&i.clientX<innerWidth*.55){xn.id=i.pointerId,xn.x=i.clientX,xn.y=i.clientY,xn.dx=xn.dy=0;let e=le("manche");e.style.left=i.clientX+"px",e.style.top=i.clientY+"px",e.firstElementChild.style.transform="",e.classList.add("on")}else Hc.set(i.pointerId,[i.clientX,i.clientY])}});ao.addEventListener("pointermove",i=>{if(xt==="mission"){Je&&Je.bouge&&Je.bouge(i.clientX,i.clientY,i.pointerId);return}if(!(Se.au&&LS(i.clientX,i.clientY,i.pointerId)))if(i.pointerId===xn.id){let e=i.clientX-xn.x,t=i.clientY-xn.y,n=Math.hypot(e,t),s=52;n>s&&(e*=s/n,t*=s/n),xn.dx=e/s,xn.dy=t/s,le("manche").firstElementChild.style.transform=`translate(${e}px,${t}px)`}else{let e=Hc.get(i.pointerId);if(!e)return;let t=i.clientX-e[0],n=i.clientY-e[1];e[0]=i.clientX,e[1]=i.clientY,it.cap-=t*.0062,it.inc=st(it.inc+n*.0042,-.16,.95),it.libre=2.2}});var ph=()=>{xn.id=null,xn.dx=xn.dy=0,le("manche").classList.remove("on"),Hc.clear()},S0=i=>{if(xt==="mission"){Je&&Je.haut&&Je.haut(i.pointerId);return}Se.au&&DS(i.pointerId)||(i.pointerId===xn.id&&(xn.id=null,xn.dx=xn.dy=0,le("manche").classList.remove("on")),Hc.delete(i.pointerId))};ao.addEventListener("pointerup",S0);ao.addEventListener("pointercancel",S0);addEventListener("contextmenu",i=>i.preventDefault());function w0(i,e,t){let n=Mt.act,s=Mt.t=(Mt.t||0)+((t?1:0)-(Mt.t||0))*Math.min(1,i*9),r=jn(1.6,2.6,e)*(1-s),a=jn(.05,.9,e)*(1-jn(1.6,2.6,e))*(1-s);n.travail.setEffectiveWeight(s),n.travail.timeScale=1.5,n.course.setEffectiveWeight(r),n.marche.setEffectiveWeight(a),n.repos.setEffectiveWeight(Math.max(0,1-s-r-a)),n.marche.timeScale=st(e/1.01,.6,1.7),n.course.timeScale=Math.max(.75,e/2.88),a>.02&&r<.02&&(n.course.time=n.marche.time/n.marche.getClip().duration%1*n.course.getClip().duration),Mt.mx.update(i),Mt.o.position.copy(te.p),Mt.o.rotation.y=te.cap}function cS(i){let e=Mt.fete=Math.min(1,(Mt.fete||0)+i*1.4),t=Mt.act;t.repos.setEffectiveWeight(1-e),t.marche.setEffectiveWeight(0),t.course.setEffectiveWeight(0),t.travail.setEffectiveWeight(0),t.joie.setEffectiveWeight(e),Mt.mx.update(i),Mt.o.position.copy(te.p),Mt.o.rotation.y=te.cap;let n=innerWidth>innerHeight,s=te.cap+.38-e*.2,r=n?3.4:4.4,a=n?1.25:.62;yt.position.set(te.p.x+Math.sin(s)*r,Ke+(n?1.5:1.35),te.p.z+Math.cos(s)*r),yt.lookAt(te.p.x+(n?Math.cos(s)*.95:0),Ke+a-(n?.35:0),te.p.z-(n?Math.sin(s)*.95:0)),gs(te.p.x,te.p.z)}var en=new I,wt=new I,Hr=new I,Wr=new I;function gs(i,e,t=2){Gn.target.position.set(Math.round(i/t)*t,2,Math.round(e/t)*t),Gn.position.copy(Gn.target.position).addScaledVector(Wc,95)}Gn.shadow.bias=-9e-4;Gn.shadow.normalBias=.06;function lS(i){let e=xn.dx,t=xn.dy,n=Math.min(1,Math.hypot(e,t)),s=n<.12?0:n<.72?1.5:4.1;if(s&&(te.vise=it.cap+Math.atan2(-e,-t)),te.v+=(s-te.v)*Math.min(1,i*(s>te.v?6:9)),te.v<.02&&(te.v=0),s&&(te.cap+=on(te.cap,te.vise)*Math.min(1,i*10)),te.v){let f=Math.sin(te.cap)*te.v*i,p=Math.cos(te.cap)*te.v*i,b=te.p,m=b.x,g=b.z;io(b.x+f,b.z+p)?(b.x+=f,b.z+=p):io(b.x+f,b.z)?b.x+=f:io(b.x,b.z+p)&&(b.z+=p),oS(b),io(b.x,b.z)||(b.x=m,b.z=g),te.va+=(Math.hypot(b.x-m,b.z-g)/i-te.va)*Math.min(1,i*10)}else te.va=0;te.p.y=Ke,w0(i,Math.min(te.v,te.va*1.05),!1);let r=null,a=2.6;for(let f of Vc){let p=Math.hypot(f.x-te.p.x,f.z-te.p.z);p<a&&(a=p,r=f)}if(co=r,it.libre=Math.max(0,it.libre-i),te.v>.3&&!it.libre&&!kn.has("vc")){let f=on(it.cap,te.cap);Math.abs(f)<2.4&&(it.cap+=f*Math.min(1,i*(te.v>2?1.5:.9))*Math.min(1,Math.abs(Math.sin(f))+.25))}let o=+(kn.get("vd")||4.9),c=Math.cos(it.cap),l=Math.sin(it.cap),u=Math.cos(it.inc),h=Math.sin(it.inc);wt.set(te.p.x-c*.36,te.p.y+1.52,te.p.z+l*.36);let d=o;for(let f=.5;f<=o;f+=.15)if(!M0(wt.x-l*u*f,wt.y+h*f,wt.z-c*u*f)){d=Math.max(.8,f-.25);break}it.dr+=(d-it.dr)*Math.min(1,i*(d<it.dr?14:3)),yt.position.set(wt.x-l*u*it.dr,wt.y+h*it.dr,wt.z-c*u*it.dr),yt.lookAt(wt.x+l*3,wt.y+.12-h*2.2,wt.z+c*3),gs(te.p.x+l*13,te.p.z+c*13)}var lo=(i,e,t)=>(en.set(i,e,t).project(yt),[(en.x*.5+.5)*innerWidth,(-en.y*.5+.5)*innerHeight,en.z<1&&en.z>-1]);function uS(){for(let n of or){let s=n.el,r=Math.hypot(n.x-te.p.x,n.z-te.p.z),[a,o,c]=lo(n.x,Ke+2.35,n.z),l=xt==="libre"&&r>3.2&&!Se.au&&c&&a>-20&&a<innerWidth+20;if(s.hidden=!l,!l)continue;let u=innerWidth,h=innerHeight;a=st(a,52,u-52),o=st(o,110,h*.62),s.style.transform=`translate(${a}px,${o}px) translate(-50%,-100%)`,s.lastElementChild.textContent=Math.round(r)+" m"}let i=Se.o&&!Se.au&&Math.hypot(Se.x-te.p.x,Se.z-te.p.z)<2.7;Se.pres=i&&!co;let e=xt==="libre"&&(co||i||Se.au),t=Se.au?"Se garer":Se.pres?"Conduire":"Travailler";le("agir").textContent!==t&&(le("agir").textContent=t),le("agir").hidden===!!e&&(le("agir").hidden=!e)}var ks=(i,e)=>{let t=le("feuille");t.innerHTML=i,t.className=e||"",t.hidden=!1,le("fond").hidden=!1},zs=()=>{le("feuille").hidden=!0,le("fond").hidden=!0},mh=i=>'<span class="et">'+[1,2,3].map(e=>`<i class="${e<=i?"on":""}"></i>`).join("")+"</span>";function cr(){ph(),xt="menu";let i=Bs(),e=ms(i.etoiles),t=v0(i.etoiles);ks(`<h2>L\u2019embauche</h2>${hS(i)}${fh.length?`<p class="prime">${fh.map(n=>n[0]+" : paie \xD7 "+String(n[1]).replace(".",",")).join("<br>")}</p>`:""}`+or.map((n,s)=>`<button class="poste${ch(i,n)?"":" ferme"}" data-i="${s}"><i style="background-image:url(poste-${n.id}.webp)"></i><b>${n.mission}</b><span>${ch(i,n)?n.court:"D\xE8s "+ms(n.des)[1].toLowerCase()}</span>${ch(i,n)?i.records[n.id]?mh(i.records[n.id].e):"<em>nouveau</em>":'<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg>'}</button>`).join("")+'<div class="duo"><button data-a="grades">Les grades</button><button data-a="classe">Classement</button><button data-a="nine">Boutique</button></div><div class="bas"><button data-a="vallon">Bus vers le Vallon</button><button data-a="fermer">Rester sur le quai</button></div>'),le("feuille").onclick=n=>{let s=n.target.closest("button");s&&(s.dataset.i?_h(or[+s.dataset.i]):s.dataset.a==="grades"?A0():s.dataset.a==="classe"?gh("total"):s.dataset.a==="nine"?location.href="magasin.html?de=port&o=outils":s.dataset.a==="vallon"?location.href="jeu.html":(zs(),xt="libre"))}}var T0=i=>`<i class="gil" style="--f:${i[3][0]};--b:${i[3][1]};--r:${i[3][2]}"></i>`;function hS(i){let e=ms(i.etoiles),t=v0(i.etoiles),n=t?t[0]-i.etoiles:0;return`<div class="carte">${T0(e)}<div><b>${e[1]}</b><div class="jau"><i style="width:${t?Math.max(3,(i.etoiles-e[0])/(t[0]-e[0])*100):100}%"></i></div><span>${t?`Encore ${n} \xE9toile${n>1?"s":""} : ${t[1].toLowerCase()}`:"Personne au-dessus de toi"}</span></div></div>`}function A0(){let i=Bs(),e=ms(i.etoiles);ks(`<h2>Les grades</h2><ul class="echelle">${oo.map((n,s)=>`<li class="${n===e?"ici":n[0]<=i.etoiles?"eu":""}">${T0(n)}<div><b>${n[1]}</b><span>${n[2]>1?"Paie \xD7 "+String(n[2]).replace(".",",")+(n[4]?" \xB7 "+n[4]:s>2?" \xB7 gilet "+x0[s]:""):n[4]}</span></div><em>${n[0]} <u></u></em></li>`).join("")}</ul><div class="bas"><button data-a="r">Retour</button></div>`);let t=le("feuille").querySelector(".ici");t&&(le("feuille").scrollTop=t.offsetTop-120),le("feuille").onclick=n=>{n.target.closest("button")&&cr()}}var dS=i=>String(i).replace(/[&<>"']/g,e=>"&#"+e.charCodeAt(0)+";"),i0="total",Ic=!1,Vf=0;async function gh(i){i0=i;let e=++Vf,t=[["total","Paie"],["verrous","Twistlocks"],["saisie","Saisissage"],["roro","Ro-ro"],["portique","Portique"]],n=`<h2>Classement</h2><div class="ong">${t.map(([u,h])=>`<button data-o="${u}" class="${u===i?"on":""}">${h}</button>`).join("")}</div><div class="per"><button data-t="0" class="${Ic?"":"on"}">Cette semaine</button><button data-t="1" class="${Ic?"on":""}">Depuis toujours</button></div>`,s='<div class="bas"><button data-a="r">Retour</button></div>';le("feuille").onclick=u=>{let h=u.target.closest("button");h&&(h.dataset.o?gh(h.dataset.o):h.dataset.t?(Ic=h.dataset.t==="1",gh(i0)):(Vf++,cr()))},ks(n+'<div class="cl"><p class="rec">On rel\xE8ve les feuilles de paie\u2026</p></div>'+s,"large");let r=vn.classement?await vn.classement(i,Ic):null;if(e!==Vf||xt!=="menu")return;let a=le("feuille").querySelector(".cl");if(!a)return;if(!r||r.erreur){a.innerHTML='<p class="rec">Le classement ne r\xE9pond pas. R\xE9essaie dans un instant.</p>';return}let o=(u,h)=>`<li class="${h?"moi":""} ${u.rg<4?"p"+u.rg:""}"><strong>${u.rg}</strong><div><b>${dS(u.nom)}</b><span>${ms(u.et||0)[1]}</span></div><em>${ps(u.pts)}</em></li>`,c=Math.floor(r.fin/86400),l=Math.floor(r.fin/3600);a.innerHTML=(r.haut.length?`<ol class="tab">${r.haut.map(u=>o(u,u.moi)).join("")}${r.moi&&!r.haut.some(u=>u.moi)?'<li class="pts">\u2026</li>'+o(r.moi,!0):""}</ol>`:'<p class="vide">Personne n\u2019a encore point\xE9 cette semaine.<br>La premi\xE8re place est libre.</p>')+`<p class="rec">${i==="total"?"Toute la paie gagn\xE9e":"Ta meilleure vacation"}, sans la prime de grade.${Ic?"":` Remise \xE0 z\xE9ro dans ${c>0?c+" jour"+(c>1?"s":""):l>0?l+" h":"moins d\u2019une heure"}.`}</p>`}function fS(){xt="menu";let i=or[0];ks(`<h2>Premier jour ?</h2><p class="mot">\xAB Toi, t\u2019es le petit-fils. Mets ton gilet, on va sous le portique. Je te montre, et apr\xE8s tu te d\xE9brouilles. \xBB<br><small>${i.nom}</small></p><button class="grand" data-a="o">Je te suis</button><div class="bas"><button data-a="n">Je connais d\xE9j\xE0</button></div>`),le("feuille").onclick=e=>{let t=e.target.closest("button");t&&(ar(),zs(),t.dataset.a==="o"?(In.verrous=0,uo(i,{tuto:1})):xt="libre")}}function E0(i,e){Fc(i),te.cap=te.vise=i.cap,xt="fete",Mt.fete=0;let t=Mt.act.joie;t.reset().play(),Mt.habit&&Mt.habit.gilet(e[3]);let n=oo.indexOf(e);rt.parfait(),setTimeout(rt.paie,260),dt([40,60,40,60,120]),document.body.classList.add("gloire"),setTimeout(()=>xt==="fete"&&gS([...e[3],"#ffd36b","#b5452f"]),180),ks(`<h2 class="sacre">${e[1]}</h2><p class="mot">${n===oo.length-1?"Il n\u2019y a plus de grade au-dessus. On parlera de toi au comptoir.":"C\u2019est sign\xE9. Tu montes en grade."}</p><ul class="gains"><li>Paie \xD7 ${String(e[2]).replace(".",",")}</li>${e[4]?`<li>Nouveau poste : ${e[4]}</li>`:`<li>Gilet ${x0[n]}</li>`}</ul><button class="grand" data-a="ok">Au travail</button>`,"cote"),le("fond").hidden=!0,le("feuille").onclick=s=>{s.target.closest("button")&&(document.body.classList.remove("gloire"),t.fadeOut(.3),Mt.act.repos.setEffectiveWeight(1),zs(),Fc(i),xt="libre",cr())}}function _h(i){if(!ch(Bs(),i)){ph(),xt="menu",ks(`<h2>${i.mission}</h2><p class="mot">\xAB Reviens quand tu seras ${ms(i.des)[1].toLowerCase()}. Il te manque ${i.des-Bs().etoiles} \xE9toile${i.des-Bs().etoiles>1?"s":""}. \xBB<br><small>${i.nom}</small></p><button class="grand" data-a="es">Faire un essai, sans paie</button><div class="bas"><button data-a="e">Voir l\u2019embauche</button></div><div class="bas"><button data-a="non">Rester sur le quai</button></div>`),le("feuille").onclick=n=>{let s=n.target.closest("button");if(s){if(s.dataset.a==="es"){ar(),zs(),In[i.id]=0,uo(i),Je.libre=!0;return}s.dataset.a==="e"?cr():(zs(),xt="libre")}};return}ph(),xt="menu";let e=Bs(),t=e.records[i.id];ks(`<div class="ban" style="background-image:url(poste-${i.id}.webp)"><h2>${i.mission}</h2></div><p class="mot">\xAB ${i.mot} \xBB<br><small>${i.nom}</small></p><ol>${i.regles.map(n=>`<li>${n}</li>`).join("")}</ol>${np(i.id)?bS(e,i.id):t?`<p class="rec">Ton record : ${ps(t.p)}</p>`:""}<button class="grand" data-a="go">Au boulot</button><div class="bas"><button data-a="non">Pas maintenant</button></div>`),le("feuille").onclick=n=>{let s=n.target.closest("button");if(s){if(s.dataset.n){if(s.disabled)return;In[i.id]=+s.dataset.n,_h(i);return}ar(),zs(),s.dataset.a==="go"?uo(i):xt="libre"}}}le("agir").onclick=()=>{Se.au?yh():Se.pres?k0():co&&_h(co.poste)};le("emb").onclick=cr;le("hub").onclick=()=>{if(xt==="mission"){if(Je.fini)return;Je.abandon=!0,qr();return}location.href="../hub.html"};var bt=(i,e="")=>{let t=le("mot");t.textContent=i,t.className="",t.offsetWidth,t.className="on "+e};function uo(i,e){Se.au&&yh(!0),xt="mission",document.body.classList.add("mission"),Je=qc[i.id](),Object.assign(Je,e||{},{poste:i,reste:Je.duree||i.sec,sec:Je.duree||i.sec,points:0,compte:{},fini:!1,suite:0}),Je.debut(),le("tab").hidden=!1,le("hubt").textContent="Arr\xEAter",R0(!0)}var s0="";function R0(i){if(!Je)return;let e=Math.max(0,Math.ceil(Je.reste)),t=Je.etat()+"|"+e;t===s0&&!i||(s0=t,le("tab-n").textContent=Je.etat(),le("tab-t").textContent=Math.floor(e/60)+":"+String(e%60).padStart(2,"0"),le("tab").classList.toggle("presse",e<=10))}function qr(){if(Je.fini)return;Je.fini=!0,kc(null);let i=Je,e=i.poste;i.ranger();let t=i.bilan();t.lignes=t.lignes.filter(b=>b[1]);let n=Bs(),s=ms(n.etoiles),r=Math.max(0,t.lignes.reduce((b,m)=>b+m[1],0)),a=Math.round(r*s[2]*rS/5)*5,o=i.abandon&&!t.vrai?0:t.etoiles,c=i.libre;if(Je=null,le("rappel").hidden=!0,le("tab").hidden=!0,le("outils").innerHTML="",document.body.classList.remove("mission","sombre","depart"),le("hubt").textContent="Hub",xt="menu",i.abandon&&a<=0){xt="libre",Fc(e);return}if(c){rt.ok(),ks(`<h2>Bel essai</h2>${mh(o)}<table>${t.lignes.map(b=>`<tr><td>${b[0]}</td><td></td></tr>`).join("")}</table><p class="rec">Un essai ne rapporte rien. Deviens ${ms(e.des)[1].toLowerCase()} pour en faire ton m\xE9tier.</p><button class="grand" data-a="r">Encore un essai</button><div class="bas"><button data-a="a">Voir l\u2019embauche</button><button data-a="f">Retour au quai</button></div>`),le("feuille").onclick=b=>{let m=b.target.closest("button");m&&(Fc(e),zs(),m.dataset.a==="r"?(uo(e),Je.libre=!0):m.dataset.a==="a"?cr():xt="libre")};return}let l=n.etoiles+o,u=ms(l),h=!n.records[e.id]||a>n.records[e.id].p,d={...n.records};h||!d[e.id]?d[e.id]={p:Math.max(a,d[e.id]?d[e.id].p:0),e:Math.max(o,d[e.id]?d[e.id].e:0)}:d[e.id]={p:d[e.id].p,e:Math.max(o,d[e.id].e)};let f={...n.niveaux};if(i.niveau!==void 0&&!i.tuto){let b=(f[e.id]||[]).slice();for(;b.length<i.niveau;)b.push(0);b[i.niveau]=Math.max(o,b[i.niveau]||0),f[e.id]=b,In[e.id]=i.niveau;let m=np(e.id);o>0&&i.niveau<m.length-1&&!n.niveaux[e.id]?.[i.niveau]&&(t.mot="Niveau \xAB "+m[i.niveau+1].nom+" \xBB d\xE9bloqu\xE9 !")}let p=r>0&&!i.tuto&&vn.classer?vn.classer(e.id,r,Math.max(0,Math.round(i.reste))):null;vn.payer(a,{etoiles:l,shifts:n.shifts+1,records:d,niveaux:f}),rt.ok(),dt(20),ks(`<h2>${["Fin de vacation","Vacation honn\xEAte","Beau travail","Du travail de l\xE9gende"][o]}</h2>${mh(o)}<table>${t.lignes.map(b=>`<tr><td>${b[0]}</td><td>${b[1]<0?"\u2212 "+ps(-b[1]):ps(b[1])}</td></tr>`).join("")}${s[2]>1?`<tr><td>${s[1]}</td><td>\xD7 ${String(s[2]).replace(".",",")}</td></tr>`:""}${fh.map(b=>`<tr><td>${b[0]}</td><td>\xD7 ${String(b[1]).replace(".",",")}</td></tr>`).join("")}</table><p class="paie">${ps(a)}</p><p class="rec">${u!==s?`Tu passes ${u[1].toLowerCase()} !`:h&&n.records[e.id]?"Nouveau record !":t.mot}</p><p class="rang7" hidden></p>${u!==s?'<button class="grand" data-a="promo">Recevoir ton grade</button>':'<button class="grand" data-a="encore">Encore une</button><div class="bas"><button data-a="autre">Autre poste</button><button data-a="fin">Retour au quai</button></div>'}`),pS(a),p&&p.then(b=>{let m=le("feuille").querySelector(".rang7");m&&b&&b.ok&&(m.hidden=!1,m.innerHTML=`<b>${b.rang}${b.rang===1?"er":"e"}</b> au classement ${e.mission} de la semaine`)}),le("feuille").onclick=b=>{let m=b.target.closest("button");if(m){if(m.dataset.a==="promo"){E0(e,u);return}Fc(e),zs(),m.dataset.a==="encore"?uo(e):m.dataset.a==="autre"?cr():xt="libre"}}}var r0=0;function pS(i){let e=++r0,t=le("feuille"),n=[...t.querySelectorAll("tr")],s=t.querySelector(".paie"),r=vn.jeu.sous||0,a=r-i;if(!s)return;s.textContent=ps(0),n.forEach(u=>u.classList.add("att")),le("sous").textContent=ps(a);let o=()=>e===r0&&s.isConnected;n.forEach((u,h)=>setTimeout(()=>{o()&&(u.classList.remove("att"),rt.cran(),dt(6))},260+h*170));let c=350+n.length*170,l=Math.min(1500,500+i*2.2);setTimeout(()=>{if(!o())return so();let u=performance.now(),h=0,d=()=>{if(!o())return so();let f=Math.min(1,(performance.now()-u)/l),p=1-(1-f)**3,b=Math.round(i*p/5)*5;s.textContent=ps(f<1?b:i),b!==h&&performance.now()-(d.s||0)>58&&(d.s=performance.now(),Pt(900+500*f+Math.random()*60,.05,.05,"triangle"),h=b),f<1?requestAnimationFrame(d):(rt.paie(),dt([30,50,30]),s.classList.add("fin"),i>0?mS(s,i,a,r):so())};d()},c)}function mS(i,e,t,n){let s=i.getBoundingClientRect(),r=le("sous"),a=r.getBoundingClientRect(),o=Math.min(9,3+Math.floor(e/40));le("sous").parentNode.classList.add("devant");for(let c=0;c<o;c++){let l=document.createElement("i");l.className="piece",l.textContent="\u20AC",document.body.appendChild(l);let u=s.left+40+Math.random()*90,h=s.top+s.height*.5,d=a.width?a.left+a.width*.6:innerWidth-50,f=a.height?a.top+a.height/2:34,p=l.animate?l.animate([{transform:`translate(${u}px,${h}px) scale(.4)`,opacity:0},{transform:`translate(${u+(Math.random()-.5)*110}px,${h-50-Math.random()*60}px) scale(1.1)`,opacity:1,offset:.3},{transform:`translate(${d}px,${f}px) scale(.55)`,opacity:.9}],{duration:760,delay:c*70,easing:"cubic-bezier(.5,.1,.6,1)",fill:"both"}):null,b=()=>{l.remove(),le("sous").textContent=ps(t+(n-t)*(c+1)/o),Pt(1200+c*70,.07,.05),c===o-1&&(so(),setTimeout(()=>le("sous").parentNode.classList.remove("devant"),900))};p?p.onfinish=b:b()}}function gS(i){let e=document.createElement("canvas");e.className="conf",document.body.appendChild(e);let t=Math.min(2,devicePixelRatio||1),n=innerWidth,s=innerHeight,r=e.getContext("2d");e.width=n*t,e.height=s*t,r.scale(t,t);let a=Array.from({length:130},(l,u)=>{let h=u%2?1:-1;return{x:h>0?-10:n+10,y:s*.62,vx:h*(120+Math.random()*330),vy:-(380+Math.random()*520),a:Math.random()*6,w:(Math.random()-.5)*14,s:6+Math.random()*7,c:i[u%i.length],t:-Math.random()*.35}}),o=performance.now(),c=0;(function l(u){let h=Math.min(.05,(u-o)/1e3||0);o=u,c+=h,r.clearRect(0,0,n,s);for(let d of a)d.t+=h,!(d.t<0)&&(d.vy+=760*h,d.vx*=1-1.1*h,d.vy=Math.min(d.vy,190),d.x+=d.vx*h+Math.sin(d.t*5+d.a)*.8,d.y+=d.vy*h,d.a+=d.w*h,r.save(),r.translate(d.x,d.y),r.rotate(d.a),r.scale(1,Math.cos(d.t*7+d.a)),r.fillStyle=d.c,r.fillRect(-d.s/2,-d.s/4,d.s,d.s*.6),r.restore());c<4.6&&xt==="fete"?requestAnimationFrame(l):e.remove()})(o)}function Fc(i){Se.au&&yh(!0),Mt.o.visible=!0;let e=i.cap;te.p.set(i.x+Math.sin(e)*1.7,Ke,i.z+Math.cos(e)*1.7),te.v=te.va=0,te.cap=te.vise=e+Math.PI,it.cap=te.cap,it.dr=3,yt.fov=innerWidth<innerHeight?60:46,yt.updateProjectionMatrix()}var Uc=null,ho={},tn=(i,e,t)=>{let n=new ot;for(let s in ho[i]){let r=Rn[s];(s==="tole"||s==="laque")&&(e||t)&&(r=Rn[s].clone(),r.onBeforeCompile=Rn[s].onBeforeCompile,r.customProgramCacheKey=Rn[s].customProgramCacheKey,r.color.set(e||t));let a=new Ge(ho[i][s],r);a.castShadow=s!=="marques"&&s!=="peint",a.receiveShadow=!0,n.add(a)}return n},ro=(i,e,t,n=5)=>{let s=1-Math.exp(-t*n);Hr.lerp(i,s),Wr.lerp(e,s),yt.position.copy(Hr),yt.lookAt(Wr)},qc={},In={verrous:0,saisie:0,roro:0,portique:0},np=i=>({verrous:typeof Xf>"u"?null:Xf,saisie:typeof jf>"u"?null:jf,roro:I0,portique:D0})[i],Hf=(i,e,t)=>t===0||((i.niveaux[e]||[])[t-1]||0)>0;function bS(i,e){let t=np(e);for(;In[e]>0&&!Hf(i,e,In[e]);)In[e]--;let n=In[e],s=t[n];return'<div class="nivs">'+t.map((r,a)=>`<button data-n="${a}" ${Hf(i,e,a)?"":"disabled"} class="${a===n?"on":""}" aria-label="${r.nom}"><b>${a+1}</b>${Hf(i,e,a)?mh((i.niveaux[e]||[])[a]||0):'<svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0 1 10 0v3M5 11h14v9H5z"/></svg>'}</button>`).join("")+`</div><p class="niv"><b>${s.nom}</b> ${s.txt} Paie \xD7 ${String(s.gain).replace(".",",")}.</p>`}var Xf=[{nom:"Premi\xE8re pose",txt:"Le grutier prend son temps. Trois \xE9toiles \xE0 5 conteneurs.",sec:90,gain:1,but:5,pm:15,l:.66,w:3.6,al:0},{nom:"La cadence",txt:"\xC7a s\u2019acc\xE9l\xE8re, et parfois \xE7a balance. Il en faut 6.",sec:85,gain:1.2,but:6,pm:12.5,l:.56,w:4.2,al:.45},{nom:"La charge danse",txt:"Le conteneur bouge sous tes doigts. Il en faut 6.",sec:90,gain:1.45,but:6,pm:12,l:.54,w:4.3,al:.7,danse:1},{nom:"Verrous gripp\xE9s",txt:"Chaque verrou se tourne en deux fois. Il en faut 5.",sec:100,gain:1.75,but:5,pm:17,l:.56,w:4.3,al:.4,deux:4},{nom:"Cadence infernale",txt:"L\u2019aiguille change de sens, deux verrous sont gripp\xE9s. Il en faut 7.",sec:115,gain:2.1,but:7,pm:13.5,l:.5,w:4.6,al:.5,deux:2,demi:1}];qc.verrous=()=>{let i=Xf[In.verrous],e=[-14,-10],t=1.14,n=2.95,s=["#9c3b2a","#2b5f86","#c77a2b","#3f7361","#d9d3c4","#7b2f3b","#b8a23a"],r=tn("pal"),a=new ot,o={niveau:In.verrous,duree:i.sec},c=0,l=[],u=null,h=[],d=[],f=null,p=[],b="",m=0,g=0,v=0,_=null,M=0,T=0,S=0,x=0,w=0,L=null,R=[],F=!1;for(let O of[-1,1])for(let C of[-1,1]){let G=new Ge(new ri(.03,.03,1,5),Rn.lisse.clone());G.material=new Ot({color:"#23262a"}),G.position.set(O*.85,0,C*.42),a.add(G)}let B=O=>[O&1?1:-1,O&2?1:-1],U=()=>{u&&ze.remove(u),h.forEach(O=>ze.remove(O)),h=[],u=tn("ct",Vr(s)),ze.add(u),d=[0,0,0,0],b="descend",m=0,l=[0,1,2,3].sort(()=>Math.random()-.5).slice(0,i.deux||0),v=Math.max(6.5,i.pm-S*.5),g=v,_=null,T=!o.tuto&&S>1&&Math.random()<(i.al?i.al+(Et.mistral?.2:0):0)?ui(2,v*.6):1e9,F=!1,R.forEach(O=>O.className="coin")},H=(O,C)=>{let G=te.p,j=[],q=G.x>e[0],Z=O>e[0];if(q!==Z&&Math.abs(G.z-e[1])<4.2){let fe=e[1]+(C>e[1]?1:-1)*4.5;j.push([e[0]+(q?1:-1)*2,fe],[e[0]+(Z?1:-1)*2,fe])}j.push([O,C]),p=j},J=()=>{F||(F=!0,f=null,_=null,H(-8.9,te.p.z>e[1]?-7:-13),le("degage").hidden=!0)};return o.voir=()=>({cad:_,etat:b,ou:f,faits:d,alerte:M,sortie:F,route:p.length,nb:S}),Object.assign(o,{debut(){ze.add(r,a),te.p.set(-9.2,Ke,-8),te.cap=-1.6,le("outils").innerHTML='<div id="cad" hidden><i></i><b></b></div><button id="degage" class="gros" hidden>D\xE9gage !</button><div id="patience"><i></i></div>'+(o.tuto?'<div id="consigne" class="tuto"></div>':""),o.tuto&&(le("patience").hidden=!0);for(let O=0;O<4;O++){let C=document.createElement("button");C.className="coin",C.innerHTML="<i></i>",C.onclick=()=>o.coin(O),le("outils").appendChild(C),R.push(C)}le("degage").onclick=()=>{J(),M>0&&(M=0,o.compte.reflexe=(o.compte.reflexe||0)+1,bt("Bon r\xE9flexe !","bien"),rt.ok())},Hr.set(-6,Ke+9,6),Wr.set(-14,Ke+2,-10),U()},coin(O){if(_){o.bas();return}if(b!=="travail"||d[O]||M>0)return;f=O,_=null,L=null;let[C,G]=B(O);H(e[0]+C*1.78,e[1]+G*n)},bas(){if(_&&!_.fin){let O=Math.abs(on(_.a,_.v));if(O<_.l){let C=O<_.l*.4;if(l.includes(f)){l.splice(l.indexOf(f),1),_.fin=.2,_.ok=2,bt("Il r\xE9siste, encore !","bien"),rt.cran(),dt(20);return}d[f]=1,_.fin=.2,_.ok=1;let[G,j]=B(f),q=tn("verrou");q.userData=[G,j],ze.add(q),h.push(q),o.compte.verrous=(o.compte.verrous||0)+1,C?(o.compte.parfaits=(o.compte.parfaits||0)+1,o.suite++,bt(o.suite>1?"Parfait \xD7"+o.suite:"Parfait","top"),rt.parfait(),dt(35),g=Math.min(v,g+.5)):(o.suite=0,bt("Clac !","bien"),rt.clac(),dt(20)),R[f].className="coin fait",d.every(Boolean)&&(b="degage",le("degage").hidden=!1)}else _.fin=.35,_.ok=0,o.suite=0,bt("Mal engag\xE9","mal"),rt.rate(),dt(60)}},pas(O){m+=O,x+=O;let C=Ke+1.32,G=C;if(b==="descend"){let de=Math.min(1,m/1.15);G=C+13*Math.pow(1-de,2.2),de>=1&&(b="travail",m=0,Fi(.12,.3,400))}else b==="remonte"&&(w+=O*(4+w*3.4),G=C+w,w>15&&(w=0,U()));(b==="travail"||b==="degage")&&(M<=0&&b==="travail"&&!o.tuto&&(g-=O),b==="travail"&&m>T&&M<=0&&(T=1e9,M=1.5,_=null,f=null,rt.sirene(),dt([80,40,80]),bt("La charge balance !","mal"),le("degage").hidden=!1,document.body.classList.add("alerte"))),M>0?(M-=O,M<=0&&(o.compte.accident=(o.compte.accident||0)+1,o.reste-=8,bt("Trop pr\xE8s ! \u22128 s","mal"),rt.choc(),dt(200),J())):document.body.classList.remove("alerte");let j=Math.abs(te.p.x-e[0])>3.6;F&&j&&(b==="travail"||b==="degage")&&(b==="degage"?(S++,o.compte.conteneurs=S,o.compte.vite=(o.compte.vite||0)+Math.max(0,g/v),b="remonte",w=0,rt.ok(),bt(S+(S>1?" conteneurs":" conteneur"),"bien"),o.tuto&&S>=2&&setTimeout(()=>Je===o&&qr(),900)):F=!1),g<=0&&(b==="travail"||b==="degage")&&(b="remonte",w=0,o.suite=0,o.compte.rates=(o.compte.rates||0)+1,bt("Trop lent, il remonte","mal"),rt.rate(),le("degage").hidden=!0,J());let q=M>0?.3:.018+(i.danse?.085:0)+(Et.mistral?.03+.05*Et.force:0),Z=Math.sin(x*(M>0?4.2:1.1))*q,fe=Math.cos(x*.8)*q*.6;u.position.set(e[0]+Z,G,e[1]+fe),u.rotation.y=Z*.12,r.position.set(e[0]+Z,G+2.62,e[1]+fe),r.rotation.y=u.rotation.y;let Fe=Ke+33.2-(G+4.2);a.position.set(e[0]+Z*.5,G+4.2+Fe/2,e[1]+fe*.5),a.children.forEach(de=>de.scale.y=Fe);for(let de of h){let[ue,Re]=de.userData;de.position.set(u.position.x+ue*(t-0),G-.05,u.position.z+Re*(n-.03))}let ee=0;if(p.length){let[de,ue]=p[0],Re=de-te.p.x,we=ue-te.p.z,ye=Math.hypot(Re,we);ee=6.4*(1+Ka(vn.jeu,"chaussures")),ye<.14||ye<ee*O?(te.p.x=de,te.p.z=ue,p.shift()):(te.p.x+=Re/ye*ee*O,te.p.z+=we/ye*ee*O,te.cap+=on(te.cap,Math.atan2(Re,we))*Math.min(1,O*13))}else if(f!==null){let[de]=B(f);if(te.cap+=on(te.cap,de>0?-Math.PI/2:Math.PI/2)*Math.min(1,O*13),!_&&b==="travail"&&!d[f]){let ue=ui(0,6.28),Re=(o.tuto?.72:1)*Math.min(6.6,i.w+S*.22)*(Math.random()<.5?-1:1);_={a:ue,v:ue+Math.sign(Re)*ui(1.7,3.4),l:Math.max(.32,(o.tuto?.8:i.l)-S*.022)*(1+Ka(vn.jeu,"gants")),w:Re,fin:0}}}else(F||b!=="travail")&&(te.cap+=on(te.cap,-Math.PI/2)*Math.min(1,O*6));te.p.y=Ke,w0(O,ee,f!==null&&!p.length),_&&(_.fin?(_.fin-=O,_.fin<=0&&(_.ok===1?(_=null,f=null):_={..._,fin:0,v:_.a+Math.sign(_.w)*ui(1.7,3.2)})):(_.a+=_.w*O,i.demi&&!o.tuto&&(_.d=(_.d||ui(.9,2))-O,_.d<=0&&(_.d=ui(.9,2),_.w*=-1))));let pe=le("cad");if(pe.hidden!==!_&&(pe.hidden=!_),_&&(pe.style.setProperty("--a",_.a+"rad"),pe.style.setProperty("--v",_.v-_.l+"rad"),pe.style.setProperty("--l",_.l*2*57.2958+"deg"),pe.style.setProperty("--p",_.l*.8*57.2958+"deg"),pe.style.setProperty("--o",_.l*.6*57.2958+"deg"),pe.className=_.fin?_.ok?"bon":"faux":""),o.tuto){let de=d.filter(Boolean).length,ue=le("consigne"),Re=S>1?"Bien jou\xE9, minot":b==="descend"||b==="remonte"?"Le grutier descend la charge. Reste en dehors":b==="degage"?F?"Voil\xE0, on sort de sous la charge":"Quatre verrous : touche \xAB D\xE9gage ! \xBB":_?"Touche l\u2019\xE9cran quand l\u2019aiguille est dans le vert":f!==null?"Tu y cours\u2026":de?"Encore "+(4-de)+" : touche un autre coin":"Touche un coin du conteneur";ue.dataset.x!==Re&&(ue.dataset.x=Re,ue.innerHTML="<small>D\xE9d\xE9</small>"+Re)}le("patience").firstElementChild.style.transform=`scaleX(${Math.max(0,g/v)})`,le("patience").className=g/v<.3?"bas":"",R.forEach((de,ue)=>{let[Re,we]=B(ue),[ye,De]=lo(u.position.x+Re*t,G+.05,u.position.z+we*n);de.hidden=b!=="travail"||!!_,de.style.transform=`translate(${ye}px,${De}px)`});let ae=innerWidth>innerHeight;wt.set(-13.4,Ke+1.5,-9.6),en.set(ae?-6.2:-4.9,Ke+(ae?4.4:5.6),ae?-2.6:.6),ro(en.clone(),wt,O,3),gs(-14,-10)},etat:()=>S+(S>1?" conteneurs":" conteneur"),ranger(){ze.remove(r,a),u&&ze.remove(u),h.forEach(O=>ze.remove(O)),document.body.classList.remove("alerte")},bilan(){let O=o.compte,C=i.gain,G=[[S+" conteneur"+(S>1?"s":""),Math.round(S*13*C)],[(O.parfaits||0)+" verrou"+((O.parfaits||0)>1?"x":"")+" parfait"+((O.parfaits||0)>1?"s":""),Math.round((O.parfaits||0)*2*C)]];return o.tuto&&G.push(["Prime de premier jour",50]),O.reflexe&&G.push(["S\xE9curit\xE9",Math.round(O.reflexe*8*C)]),O.rates&&G.push(["Repartis sans verrous",-O.rates*6]),{vrai:S>0,lignes:G,etoiles:o.tuto?S>1?3:1:S>=i.but?3:S>=Math.ceil(i.but*.6)?2:S>=2?1:0,mot:o.tuto?"\xAB Tu apprends vite. Reviens demain, et ram\xE8ne tes gants. \xBB":S>=i.but?"Le grutier demande ton nom.":"Trois \xE9toiles \xE0 partir de "+i.but+" conteneurs."}}}),o};var jf=[{nom:"Mer d\u2019huile",txt:"Six saisines, et de la marge dans le vert.",sec:105,gain:1,n:6,l:20,min:11,h:.6,dur:1},{nom:"Huit d\u2019affil\xE9e",txt:"Le compte normal, au rythme normal.",sec:95,gain:1.25,n:8,l:17,min:9,h:1,dur:1},{nom:"Vis rouill\xE9es",txt:"Elles tournent mal : il faut insister.",sec:125,gain:1.55,n:8,l:15,min:9,h:1,dur:.6},{nom:"La houle",txt:"Le navire roule, le crochet se sauve.",sec:120,gain:1.8,n:8,l:14,min:8.5,h:3.2,dur:1},{nom:"Avant la temp\xEAte",txt:"Dix saisines, de la houle, et des vis qui r\xE2lent.",sec:150,gain:2.2,n:10,l:12.5,min:8,h:2.8,dur:.8}];qc.saisie=()=>{let i=jf[In.saisie],e={niveau:In.saisie,duree:i.sec},t=15.5,n=8,s=16.48,r=[],a=0,o="",c=0,l=0,u=new Me,h=new Me,d=new Me,f=new Me,p=0,b,m,g,v,_=0,M=[0,0],T=0,S=0,x=null,w=null,L=0,R=[],F=0,B=0,U=[];for(let C=0;C<i.n/2;C++)for(let G of[1,-1])U.push([C,G]);let H=()=>{let[C,G]=U[a],j=t+(C-3.5)*2.52;return[j-G*.98,n+.16,s+.62,j+G*1.07,n+.5+2.62+.07,s+.02]},J=()=>{b=tn("barre"),m=tn("ridoir"),g=tn("vis"),v=tn("vis"),ze.add(b,m,g,v),o="accroche",c=0,p=0,_=0,T=0,S=0,B=0;let C=H();d.set(C[3],C[4]),u.set((C[0]+C[3])/2-(C[3]-C[0])*.12+ui(-.25,.25),C[4]-ui(.35,.7)),f.copy(u),h.set(0,0);let G=Math.max(i.min,i.l-a*.9)*(1+Ka(vn.jeu,"cle")),j=ui(66,82);M=[j-G/2,j+G/2]},O=()=>{let C=H(),G=en.set(C[0],C[1],C[2]).clone(),j=new I(u.x,u.y,o==="accroche"?s+.16:C[5]),q=j.clone().sub(G),Z=q.length();q.normalize();let fe=new kt().setFromUnitVectors(new I(0,1,0),q),Fe=new kt().setFromAxisAngle(q,T*.5),ee=.16*_/100;b.quaternion.copy(fe),b.position.copy(j).addScaledVector(q,-2.7);let pe=Z-2.7+.12;m.quaternion.copy(Fe).multiply(fe),m.position.copy(G).addScaledVector(q,Math.max(.12,pe-1.02)),g.quaternion.copy(fe),g.position.copy(G).addScaledVector(q,.6+Math.max(0,pe-1.02)-ee*0).addScaledVector(q,-0),g.quaternion.copy(new kt().setFromUnitVectors(new I(0,1,0),q.clone().negate())),g.position.copy(G).addScaledVector(q,.62+Math.max(0,pe-1.02)-ee),v.quaternion.copy(fe),v.position.copy(G).addScaledVector(q,pe-.62+Math.max(0,0)+ee*0);let ae=o!=="accroche";m.visible=g.visible=v.visible=ae};return e.voir=()=>({phase:o,but:d.toArray(),tip:u.toArray(),vis:f.toArray(),tension:_,zone:M,i:a,cassee:B}),Object.assign(e,{debut(){Mt.o.visible=!1,le("outils").innerHTML='<div id="oeil"><i></i></div><div id="jauge" hidden><div class="arc"></div><i></i><b></b><span></span></div><div id="geste"></div>',Hr.set(t-9,n+4,24),Wr.set(t-8,n+3,16),J()},bas(C,G,j){x===null&&(x=j,w=[C,G],e.g=null)},bouge(C,G,j){if(!(j!==x||B>0)){if(o==="accroche"){let q=3.1/innerHeight*1.25;f.x=st(f.x+(C-w[0])*q,d.x-1.9,d.x+1.9),f.y=st(f.y-(G-w[1])*q,d.y-1.6,d.y+.7),w=[C,G]}else if(o==="serre"){e.g=e.g||{x:innerWidth/2,y:innerHeight*.62,h:[]};let q=e.g;q.h.push([C,G]),q.h.length>26&&q.h.shift();let Z=0,fe=0;for(let de of q.h)Z+=de[0],fe+=de[1];let Fe=q.h.length,ee=Math.min(1,Fe/26);Z=Z/Fe*ee+q.x*(1-ee),fe=fe/Fe*ee+q.y*(1-ee);let pe=on(Math.atan2(w[1]-fe,w[0]-Z),Math.atan2(G-fe,C-Z));if(Math.hypot(C-Z,G-fe)>14&&Math.abs(pe)<1.2){let de=Math.max(0,Math.abs(pe));T+=de,_+=de*i.dur*(_<45?3.3:_<65?2.2:1.35),L=0;let ue=Math.floor(T/.7);ue!==S&&(S=ue,rt.cran(),dt(6))}w=[C,G],_>=100&&e.casse()}}},haut(C){C===x&&(x=null,o==="serre"&&_>=M[0]&&_<=M[1]?e.valide():o==="serre"&&_>M[1]&&e.valide(!0))},casse(){B=1.1,_=100,e.reste-=5,e.compte.cassees=(e.compte.cassees||0)+1,e.suite=0,rt.casse(),dt(220),bt("La vis a cass\xE9 ! \u22125 s","mal")},valide(C){let G=(M[0]+M[1])/2,j=Math.abs(_-G)/(M[1]-M[0])*2,q=!C&&j<.42;R.push(C?.45:q?1:.8),e.compte.faites=R.length,q?(e.suite++,e.compte.parfaits=(e.compte.parfaits||0)+1,bt(e.suite>1?"Au cran pr\xE8s \xD7"+e.suite:"Au cran pr\xE8s","top"),rt.parfait()):(e.suite=0,bt(C?"Trop serr\xE9, \xE7a passe":"Bien serr\xE9",C?"":"bien"),rt.clac()),dt(40),o="ok",c=0,r.push(b,m,g,v),le("jauge").hidden=!0},pas(C){c+=C,F+=C;let G=H();if(o==="accroche"){let Z=(.05+.012*Math.min(a,7))*i.h*(i.h>2?.62:1)*(1+(Et.mistral?.4:0));en.set(f.x+Math.sin(F*1.15)*Z+Math.sin(F*2.7)*Z*.35,f.y+Math.cos(F*.9)*Z*.6,0),h.x+=((en.x-u.x)*46-h.x*6.4)*C,h.y+=((en.y-u.y)*46-h.y*6.4)*C,u.x+=h.x*C,u.y+=h.y*C;let fe=u.distanceTo(d);fe<.16?(p+=C*(fe<.09?1.5:.9),f.lerp(d,Math.min(1,C*3.2))):p=Math.max(0,p-C*1.5);let[Fe,ee]=lo(d.x,d.y,G[5]+.03),pe=le("oeil");if(pe.hidden=!1,pe.style.transform=`translate(${Fe}px,${ee}px)`,pe.style.setProperty("--k",st(p/.45,0,1)),pe.className=fe<.16?"pres":"",p>.45){u.copy(d),o="serre",c=0,_=6,L=0,e.g=null,pe.hidden=!0,le("jauge").hidden=!1;let ae=le("jauge");ae.style.setProperty("--a",M[0]),ae.style.setProperty("--b",M[1]),rt.clac(),dt(30),bt("Accroch\xE9 !","bien")}}else if(o==="serre"){B>0?(B-=C,B<=0&&(_=6,T=0,e.g=null)):(L+=C,x!==null&&L>.55&&_>=M[0]&&_<=M[1]&&e.valide());let Z=le("jauge");Z.style.setProperty("--t",_),Z.className=_>M[1]?"rouge":_>=M[0]?"vert":"",Z.lastElementChild.textContent=B>0?"Cass\xE9":_>M[1]?"Trop !":_>=M[0]?"L\xE2che !":"Serre"}else if(o==="ok"&&c>.55){if(++a>=U.length){e.compte.tout=1,qr();return}J()}O(),le("geste").className=o+(x===null&&c>.7?" on":"");let j=(G[0]+G[3])/2,q=innerWidth>innerHeight;if(o==="accroche")wt.set(j+(G[3]-j)*.12,n+(q?2.2:1.75),s),en.set(j-(G[3]-j)*.35,n+1.9,s+(q?3.6:5.3));else{let Z=G[3]-G[0];wt.set(G[0]+Z*.22,n+(q?1.05:.62),s+.4),en.set(G[0]-Z*.12,n+1.6,s+(q?2.1:2.5))}en.y+=Math.sin(F*.9)*.03,ro(en.clone(),wt,C,5),yt.up.set(Math.sin(F*.7)*.022*Math.min(2.6,i.h),1,0),gs(t-5,18)},etat:()=>R.length+" / "+i.n+" saisines",ranger(){yt.up.set(0,1,0);for(let C of[...r,b,m,g,v])ze.remove(C);Mt.o.visible=!0},bilan(){let C=e.compte,G=R.length,j=i.gain,q=[[G+" saisine"+(G>1?"s":"")+" tendue"+(G>1?"s":""),Math.round(R.reduce((fe,Fe)=>fe+Fe,0)*12*j)],[(C.parfaits||0)+" au cran pr\xE8s",Math.round((C.parfaits||0)*5*j)]];C.tout&&q.push(["Trav\xE9e finie, "+Math.floor(e.reste)+" s d\u2019avance",Math.round((15+Math.floor(e.reste*.4))*j)]),C.cassees&&q.push([C.cassees+" vis cass\xE9e"+(C.cassees>1?"s":""),-C.cassees*8]);let Z=R.filter(fe=>fe>=.8).length;return{vrai:G>0,lignes:q,etoiles:C.tout&&(C.parfaits||0)>=i.n/2?3:G>=i.n*.7?2:G>=3?1:0,mot:G?`Cette nuit au large : ${Z} saisine${Z>1?"s":""} sur ${i.n} ${Z>1?"ont":"a"} tenu.`:"La pile est partie sans toi."}}}),e};var li=[{n:"Citadine",L:4.1,W:1.82,E:2.52,D:0,r:.325,k:0,v:5,a:2.9,b:.64},{n:"SUV",L:4.7,W:1.94,E:2.72,D:0,r:.36,k:0,v:4.8,a:2.6,b:.62},{n:"Berline",L:4.85,W:1.9,E:2.85,D:0,r:.325,k:0,v:5,a:2.8,b:.62},{n:"Sportive",L:4.55,W:2,E:2.62,D:0,r:.345,k:1,v:6.6,a:5.6,b:.6},{n:"Fourgon",L:5.5,W:2.08,E:3.45,D:.1,r:.345,k:2,v:4.4,a:2.1,b:.68,aveugle:1},{n:"Camping-car",L:7,W:2.34,E:4.05,D:.18,r:.345,k:2,v:4,a:1.8,b:.72}],gt=Math.PI,hs=(i,e,t,n)=>({x:i,z:e,c:gt,t,xa:i,...n}),zr=(i,e,t)=>({x:41.05,z:i,c:-gt*.75,t:e,xa:48,...t}),Ii=(i,e,t)=>({x:54.95,z:i,c:gt*.75,t:e,xa:48,...t}),ci=(i,e,t)=>({x:38.62+li[e].L/2,z:i,c:gt/2,t:e,ar:1,xa:46.4,...t});var Wf=(i,e,t)=>({x:39.86,z:i,c:gt,t:e,ar:1,cre:1,xa:42.2,...t}),Lc=(i,e,t)=>({x:56.14,z:i,c:gt,t:e,ar:1,cre:1,xa:53.8,...t}),C0=[41.5,44.1,46.7,49.3,51.9,54.5],P0=[2.3,7.65,13],a0=i=>i.map(([e,t,n])=>hs(C0[t],P0[e],n)),I0=[{nom:"Tout droit",txt:"Des files, des voitures courtes. On apprend.",sec:150,gain:1,traits:"files",plein:a0([[0,0,1],[0,1,0],[0,3,2],[0,5,1],[1,0,0],[1,3,1],[1,5,0],[2,0,2],[2,5,0]]),places:[...a0([[0,2,0],[0,4,2],[1,1,1],[1,4,0]]),hs(C0[2],P0[1],3,{luxe:1})]},{nom:"En \xE9pi",txt:"Les places sont en biais, des deux c\xF4t\xE9s.",sec:170,gain:1.2,traits:"epi",plein:[zr(4,0),zr(7.9,1),zr(15.7,2),zr(23.5,0),Ii(4,2),Ii(11.8,0),Ii(15.7,1),Ii(23.5,2)],places:[zr(11.8,0),Ii(7.9,2),zr(19.6,1),Ii(19.6,3,{luxe:1}),zr(27.4,2)]},{nom:"Marche arri\xE8re",txt:"Cr\xE9neaux et bataille, au milieu des piliers.",sec:230,gain:1.45,traits:"arriere",piliers:[[50.3,9],[50.3,20],[50.3,31]],plein:[ci(3.2,0),ci(6,2),ci(11.6,1),ci(17.2,0),Lc(3.4,2),Lc(17.5,1),Lc(31.7,0)],places:[ci(8.8,0),Lc(10.8,0),ci(14.4,2),Lc(25,3,{luxe:1}),ci(20,1)]},{nom:"Gros gabarits",txt:"Fourgon, camping-car et remorque. Le fourgon n\u2019a pas de radar.",sec:250,gain:1.7,traits:"large",plein:[hs(43.2,3,2),hs(49,3,1),ci(16.9,0),ci(23.3,2)],places:[hs(46.1,3.4,4),hs(52,4.3,5),hs(55.2,3,1,{rem:1}),ci(20.1,4),hs(52,13.4,3,{luxe:1})]},{nom:"Cale pleine",txt:"Tout \xE0 la fois, et le ferry n\u2019attend personne.",sec:290,gain:2.1,traits:"mixte",plein:[ci(3.2,1),ci(6,0),ci(11.6,2),Wf(17.4,0),Wf(30.4,1),Ii(4,0),Ii(11.8,2),Ii(15.7,0),Ii(23.5,1)],places:[ci(8.8,2),Ii(7.9,1),Wf(23.7,0),Ii(19.6,3,{luxe:1}),hs(46.6,3.1,1,{rem:1}),hs(49.9,4.4,5)]}],L0=`<div id="ecart" hidden></div>
<div id="volant"><svg id="jante" viewBox="0 0 200 200"><defs>
 <linearGradient id="cuir" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3a30"/><stop offset=".45" stop-color="#2a201b"/><stop offset="1" stop-color="#17110e"/></linearGradient>
 <linearGradient id="alu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ede0"/><stop offset=".5" stop-color="#b8afa0"/><stop offset="1" stop-color="#7d7467"/></linearGradient></defs>
 <path d="M30 84Q62 82 78 92L78 112Q58 116 33 122Z M170 84Q138 82 122 92L122 112Q142 116 167 122Z M88 122L112 122Q112 150 118 176L82 176Q88 150 88 122Z" fill="url(#alu)" stroke="#3a2f27" stroke-width="1.5"/>
 <circle cx="100" cy="100" r="82" fill="none" stroke="#0f0b09" stroke-width="27"/><circle cx="100" cy="100" r="82" fill="none" stroke="url(#cuir)" stroke-width="23"/>
 <path d="M20 118A82 82 0 0 1 20 82 M180 82A82 82 0 0 1 180 118" fill="none" stroke="#5b4636" stroke-width="23"/><circle cx="100" cy="100" r="73" fill="none" stroke="#d9b98c" stroke-width="1.6" stroke-dasharray="5 4"/>
 <path d="M42.5 34A88 88 0 0 1 157.5 34" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3" stroke-linecap="round"/><path d="M93 7.5h14v21h-14z" fill="#d9421f"/></svg>
 <div id="compteur"><b>0</b><small>km/h</small><i>D</i></div></div>
<button id="ar" class="pedale" aria-label="Freiner, puis reculer"><span><i></i></span><em>Frein<br>Recul</em></button>
<button id="av" class="pedale" aria-label="Acc\xE9l\xE9rer"><span><i></i></span><em>Gaz</em></button>`,o0={av:["Avance","M12 19V5M6 11l6-6 6 6"],ar:["Recule","M12 5v14M6 13l6 6 6-6"],ga:["Braque \xE0 gauche","M19 19v-6a5 5 0 0 0-5-5H5M10 3L5 8l5 5"],dr:["Braque \xE0 droite","M5 19v-6a5 5 0 0 1 5-5h9M14 3l5 5-5 5"],do:["Doucement","M5 12h14M8 8h8M8 16h8"],st:["Stop","M6 6l12 12M18 6L6 18"]};function xS(i){let e={};i.m.o.traverse(u=>{u.isBone&&(e[u.name.replace(/[ _]/g,"")]=u)});let t=new I,n=new I,s=new kt,r=new kt,a=new kt,o=(u,h,d,f)=>{let p=e[u],b=e[h];!p||!b||(p.updateWorldMatrix(!0,!1),b.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(b.matrixWorld).sub(t).normalize(),s.setFromUnitVectors(n,d),p.getWorldQuaternion(r),r.premultiply(s),p.parent.getWorldQuaternion(a).invert(),r.premultiply(a),p.quaternion.slerp(r,f))},c=(u,h,d,f)=>new I(Math.cos(u)*h+Math.sin(u)*f,d,-Math.sin(u)*h+Math.cos(u)*f).normalize(),l=0;return(u,h,d)=>{if(l+=((h?1:0)-l)*Math.min(1,u*8),!h||l<.02)return;let f=Kn.value,p=Math.sin(f*7),b=(m,g,v)=>{let _=m>0?"L":"R";o("Bip01"+_+"UpperArm","Bip01"+_+"Forearm",c(d,m*g[0],g[1],g[2]),l),o("Bip01"+_+"Forearm","Bip01"+_+"Hand",c(d,m*v[0],v[1],v[2]),l)};if(h==="av")for(let m of[-1,1])b(m,[.55,-.25,.75],[.15,.75+.35*p,.25-.55*p]);else if(h==="ar")for(let m of[-1,1])b(m,[.5,-.1,.7],[.1,.25+.35*p,.9+.2*p]);else if(h==="ga"||h==="dr"){let m=h==="dr"?1:-1;b(m,[1,.08,.12],[1,.1,.12]),b(-m,[.5,-.1,.75],[-.25-.45*p,.55,.55])}else if(h==="do")for(let m of[-1,1])b(m,[.75,-.55,.45],[.55,-.05+.28*p,.75]);else for(let m of[-1,1])b(m,[.45,.75,.35],[-.75,.75,.25])}}qc.roro=()=>{let i=I0[In.roro],e=2.45,t={niveau:In.roro,duree:i.sec},n=["#b9c0c6","#1d2a3a","#f1f0ea","#8c1f22","#2d5f86","#3c4a43","#c9862e","#5c5f63"],s=["#c21a16","#e2a90e","#16181c"],r=[],a=[],o=null,c=0,l=0,u=0,h=0,d=0,f=null,p=0,b=0,m=0,g=0,v=null,_,M=0,T=0,S=0,x=0,w=0,L=1,R=[],F=0,B=0,U=0,H=0,J=0,O=null,C=null,G=null,j=0,q="roule",Z=null,fe=null,Fe=0,ee=0,pe=[0,0],ae=null,de="l1",ue=0,Re=0,we=[],ye=null,De=D=>D<49.9?e:D>58.6?Ke:e+(Ke-e)*(D-49.9)/8.7,We=(D,re)=>re?Vr(s):D>=4?Vr(["#f3efe6","#dfe3e4","#e9e2d2"]):Vr(n),Xe=(D,re)=>{let A=li[D.t],y=tn("auto"+D.t,null,re);return y.position.set(D.x,e,D.z),y.rotation.y=D.c,ze.add(y),{o:y,t:D.t,x:D.x,z:D.z,c:D.c,l:A.L/2,w:A.W/2}},Dt=D=>{let re=Math.sin(D.c),A=Math.cos(D.c);return[[1,1],[1,-1],[-1,-1],[-1,1]].map(([y,N])=>[D.x+re*y*D.l+A*N*D.w,D.z+A*y*D.l-re*N*D.w])},Gt=(D,re)=>{let A=-1e9;for(let[y,N]of[[D,re],[re,D]])for(let X=0;X<2;X++){let W=y[X],K=y[X+1],ne=K[1]-W[1],V=W[0]-K[0],$=Math.hypot(ne,V);ne/=$,V/=$;let oe=1e9,ve=-1e9,P=1e9,se=-1e9;for(let ce of y){let he=ce[0]*ne+ce[1]*V;oe=Math.min(oe,he),ve=Math.max(ve,he)}for(let ce of N){let he=ce[0]*ne+ce[1]*V;P=Math.min(P,he),se=Math.max(se,he)}A=Math.max(A,P-ve,oe-se)}return A},Wt=(D,re)=>re<50?D<38.35||D>57.65||re<-1.9:D<39.5||D>56.5||re>81,vt=()=>({x:o.R.x,z:o.R.z,c:o.R.c,l:2.12,w:.98}),dn=()=>{let D=[o];o.R&&D.push(vt());for(let re of D){let A=Dt(re);if(A.some(([y,N])=>Wt(y,N)))return!0;for(let y of r)if(y!==o&&Math.hypot(y.x-re.x,y.z-re.z)<y.l+re.l+2.6&&Gt(A,Dt(y))<0)return!0}return!1},It=()=>{let D=Math.sin(o.c),re=Math.cos(o.c),A=o.x-D*(o.l+.12),y=o.z-re*(o.l+.12);o.R.bx=A,o.R.bz=y,o.R.x=A-Math.sin(o.R.c)*2.72,o.R.z=y-Math.cos(o.R.c)*2.72},fn=(D,re)=>{let A=li[D],y=new ot,N=tn("nue"+D,null,re),X=Rn.feu.clone();X.onBeforeCompile=Rn.feu.onBeforeCompile,X.customProgramCacheKey=Rn.feu.customProgramCacheKey,N.children.forEach(K=>{K.material===Rn.feu&&(K.material=X)}),y.add(N),y.userData={caisse:N,f:X},R=[];let W=A.r/[.325,.345,.345][A.k];for(let K of[-1,1])for(let ne of[-1,1]){let V=new ot,$=tn("roue"+A.k),oe=new ot;$.scale.setScalar(W),oe.add($),K<0&&(oe.rotation.y=gt),V.add(oe),V.position.set(K*([1.78,1.9,1.86,1.96,2.04,2.1][D]/2-.115),A.r,ne*A.E/2+A.D),y.add(V),R.push({p:V,q:$,av:ne>0,s:K})}return y},cn=()=>{let D=li[o.t],re=D.E/2-D.D;return[o.x-Math.sin(o.c)*re,o.z-Math.cos(o.c)*re]},Nt=(D,re,A,y,N)=>{let[X,W]=cn(),K=Math.sin(A),ne=Math.cos(A),V=(X-D)*K+(W-re)*ne,$=D+K*(V+N*y),oe=re+ne*(V+N*y),ve=Math.cos(o.c),P=-Math.sin(o.c),se=($-X)*ve+(oe-W)*P,ce=($-X)**2+(oe-W)**2;return{a:V,w:st(-Math.atan(2*se/ce*li[o.t].E)/li[o.t].b,-1,1)}},k=()=>{let D=li[o.t],re=D.E/2-D.D,A=Math.sin(v.c),y=Math.cos(v.c),N=v.x-A*re,X=v.z-y*re,[W,K]=cn(),ne=D.E/Math.tan(D.b*.9),V=on(o.c,v.c);if(o.fuite){let ce=o.fuite,he=Math.hypot(o.x-ce.x,o.z-ce.z),ge=v.ar?1.9:2.8;if(he>ge)o.fuite=null,v.ar&&(de=v.cre?"l4":"l3");else return{g:-ce.s,w:ce.s>0?Nt(Math.abs(v.c-gt)<.01&&!v.ar?v.x:v.xa,0,gt,-1,3.4).w*.8:0,reste:Math.max(.6,ge-he)}}if(!v.ar){if(Math.abs(v.c-gt)<.01){let ge=Nt(N,X,gt,1,st((K-X)*.45,3,6.5)),_e=-ge.a;return{g:_e>.06?1:_e<-.3?-1:0,w:ge.w,reste:_e}}if(de==="l1"){let ge=(v.xa-N)/A,_e=X+y*ge,Pe=ne*Math.tan(Math.abs(on(gt,v.c))/2);return K-_e<Pe+.35&&(de="l2"),{g:1,w:Nt(v.xa,0,gt,1,4.5).w,reste:9,freine:K-_e-Pe<3.2}}let ce=Nt(N,X,v.c,1,2.9),he=-ce.a;return de==="l3"?(he>5.2&&Math.abs(V)<.2&&(de="l2"),{g:-1,w:Nt(N,X,v.c,-1,3.4).w,reste:9}):(he<.9&&(Math.abs(V)>.16||Math.hypot(W-N,K-X)>1.35)&&(de="l3"),{g:he>.06?1:he<-.3?-1:0,w:ce.w,reste:he,freine:Math.abs(V)>.25})}let $=Math.sign(v.x-v.xa);if(v.cre){let ce=Math.abs(v.xa-v.x),he=D.E/Math.tan(D.b*.92),ge=2*Math.sqrt(Math.max(.1,he*ce-ce*ce/4))+.25;if(de==="l1")return K<=X-ge&&(de="l2"),{g:1,w:Nt(v.xa,0,gt,1,3.6).w,reste:K-(X-ge)+.4,freine:K-(X-ge)<1.6};if(de==="l4")return K<=X-ge*.8&&(de="l2"),{g:1,w:Nt(v.xa,0,gt,1,3).w,reste:3};let _e=Math.abs(W-N),Pe=X-K;if(de==="l2"&&_e<=ce/2&&(de="l3"),de==="l2")return{g:-1,w:$*.92,reste:Math.max(Pe,1)};let me=on(gt,o.c)*-$;return Math.abs(on(o.c,gt))>.05?{g:Pe>-.2?-1:0,w:-$*.92,reste:Math.max(.5,Math.abs(Pe))}:(_e>.34&&Pe<.35&&(de="l4"),{g:Pe>.08?-1:Pe<-.08?1:0,w:st(-(W-N)*(Pe>0?1:-1)*.4,-.5,.5),reste:Math.abs(Pe)})}let oe=ne+.35;if(de==="l1")return K<=X-oe&&(de="l2"),{g:1,w:Nt(v.xa,0,gt,1,3.6).w,reste:K-(X-oe)+.4,freine:K-(X-oe)<1.6};let ve=Nt(N,X,v.c,-1,3),P=ve.a,se=Math.abs((W-N)*Math.cos(v.c)-(K-X)*Math.sin(v.c));if(de==="l3"){let ce=Nt(N,X,v.c,1,2.6);return(P>3.4||se<.08&&Math.abs(V)<.05)&&(de="l2"),{g:1,w:ce.w,reste:3}}return P<1.1&&P>.3&&(se>.42||Math.abs(V)>.22)&&(de="l3"),{g:P>.06?-1:P<-.3?1:0,w:ve.w,reste:P}},_n=()=>{if(!ae)return;let D=null,re=Math.sin(v.c),A=Math.cos(v.c);for(let y=2.6;y<7;y+=.55)for(let N=0;N<20;N++){let X=N/20*6.283,W=v.x+Math.sin(X)*y,K=v.z+Math.cos(X)*y;if(W<39||W>57||K<-1.2||K>46||[...r,{x:v.x,z:v.z,c:v.c,l:li[v.t].L/2+.3,w:li[v.t].W/2+.35}].some(oe=>{if(oe===o)return!1;let ve=Math.sin(oe.c),P=Math.cos(oe.c);return Math.abs((W-oe.x)*ve+(K-oe.z)*P)<oe.l+.55&&Math.abs((W-oe.x)*P-(K-oe.z)*ve)<oe.w+.5}))continue;let ne=(W-v.x)*re+(K-v.z)*A,V=Math.abs((W-v.x)*A-(K-v.z)*re),$=Math.abs(y-4)*.5+Math.max(0,K-v.z)*.55;(Math.abs(v.c-gt)>.01||v.ar)&&ne<0==!v.ar&&V<1.9&&($+=7),Math.abs(W-v.xa)<1.7&&K>v.z-(v.ar?7:0)&&($+=5),(!D||$<D[0])&&(D=[$,W,K])}ae.x=D?D[1]:v.x+3,ae.z=D?D[2]:v.z-3,ae.fuite=0},Tt=()=>{if(o){let X={t:o.t,x:o.x,z:o.z,c:o.c},W=Xe(X,o.col);ze.remove(o.o),o.R&&(o.R.o.position.y=e,r.push({...vt(),o:o.R.o})),r[r.indexOf(o)]=W,o=null}if(c>=i.places.length){t.compte.tout=1,t.depart();return}v=i.places[c++];let D=v.t,re=li[D],A=We(D,v.luxe),y=fn(D,A);ze.add(y),o={o:y,t:D,col:A,rpm:.12,x:48,z:v.rem?66:61+re.L/2-2,c:gt,l:re.L/2,w:re.W/2,rayee:0},v.rem&&(o.R={o:tn("rem"),c:gt},ze.add(o.R.o),It()),r.push(o),d=l=u=x=F=B=b=0,L=1,q="roule",de="l1",fe=null,le("reprise").hidden=!0,pe=[0,0],_.scale.set(re.W+.26,1,re.L+.34),_.position.set(v.x,e+.03,v.z),_.rotation.y=v.c,_.material.uniforms.lx.value=v.luxe?1:0,_n();let N=D===5||v.rem?11:D===4?9.5:7.4;Hr.set(48,e+4.6,o.z+N),Wr.set(48,e,o.z-6),le("radar-x").hidden=!re.aveugle,v.luxe?(bt("Voiture de luxe : pay\xE9e triple","top"),rt.parfait()):v.rem?bt("Avec remorque !","top"):(D>=4||c===1&&In.roro===0)&&bt(re.n,"top")},tt=(D,re)=>{for(let[A,y,N,X]of D){let W=new Fn(re||.1,Math.hypot(N-A,X-y));W.rotateX(-gt/2),W.rotateY(Math.atan2(N-A,X-y)),W.translate((A+N)/2,0,(y+X)/2);let K=new Uint8Array(16);for(let V=0;V<4;V++)K.set([232,226,210,230],V*4);W.setAttribute("color",new At(K,4,!0));let ne=new Ge(W,Rn.peint);ne.position.y=e+.013,ne.receiveShadow=!0,ne.renderOrder=1,ze.add(ne),a.push(ne)}},xe=D=>{let re=li[D.t],A=Math.max(re.L/2+.35,D.cre?3.35:0),y=D.c===gt?1.3:D.t===4?1.55:1.38,N=Math.sin(D.c),X=Math.cos(D.c),W=(oe,ve)=>[D.x+N*oe*A+X*ve*y,D.z+X*oe*A-N*ve*y],K=W(1,1),ne=W(1,-1),V=W(-1,-1),$=W(-1,1);return D.cre?[[...K,...$],[...K,...ne],[...$,...V]]:[[...K,...$],[...ne,...V]]};t.essai=(D,re,A)=>{f=-1,l=D,h=re,x=A},t.voir=()=>({x:o&&o.x,z:o&&o.z,c:o&&o.c,v:d,garees:m,phase:q,plan:de,g:o&&q==="roule"?k():null,place:v,sg:Z&&Z.n,rc:o&&o.R&&o.R.c,ray:t.compte.rayures||0,ordre:fe,pl:ae&&[ae.x,ae.z]}),Object.assign(t,{debut(){Mt.o.visible=!1,document.body.classList.add("sombre"),lh.intensity=2.3;let D=new Fn(1,1);D.rotateX(-gt/2),_=new Ge(D,new Jt({transparent:!0,depthWrite:!1,uniforms:{t:Kn,ok:{value:0},lx:{value:0}},vertexShader:"varying vec2 u;void main(){u=vec2(uv.x,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t,ok,lx;void main(){vec2 d=min(u,1.-u)*vec2(1.9,4.4);float b=1.-smoothstep(.05,.075,min(d.x,d.y));float f=.16+.07*sin(t*4.);float y=fract(u.y*3.-t*.7),x=abs(u.x-.5);float c=smoothstep(.03,.0,abs(y-.62+x*1.1)-.09)*step(x,.3)*.42;vec3 v=mix(mix(vec3(.22,1.25,.50),vec3(1.7,1.15,.25),lx),vec3(.5,2.,.7),ok);gl_FragColor=vec4(v,max(b*.95,f+c));}"})),ze.add(_);for(let K of i.plein)r.push(Xe({...K,x:K.x+ui(-.05,.05),z:K.z+ui(-.05,.05),c:K.c+ui(-.015,.015)},We(K.t)));i.traits==="files"?tt([40.2,42.8,45.4,48,50.6,53.2,55.8].map(K=>[K,-1,K,48])):tt([...i.plein,...i.places].flatMap(xe));for(let[K,ne]of i.piliers||[]){let V=new ot,$=new Ge(new ri(.24,.24,5,28),new Ot({color:"#e4e0d4",roughness:.6}));$.position.y=2.5,V.add($);for(let oe=0;oe<6;oe++){let ve=new Ge(new ri(.247,.247,.2,28,1,!0),new Ot({color:oe%2?"#1b1c1e":"#e0b02c",roughness:.6}));ve.position.y=.1+oe*.2,V.add(ve)}V.position.set(K,e,ne),ze.add(V),a.push(V),r.push({o:V,x:K,z:ne,c:0,l:.23,w:.23})}for(let K of[-1,1]){let ne=new Ge(new Hi(.16,14,10),new si({color:"#3a2008"}));ne.position.set(48+K*10.4,e+4.6,50.4),ze.add(ne),we.push(ne),a.push(ne)}let re=Vc.find(K=>K.poste.id==="verrous")||Vc[0];re&&(ae={g:re,bras:re.bras=re.bras||xS(re),x:0,z:0,ox:re.m.o.position.clone(),cap:0,fuite:0}),le("outils").innerHTML=L0+'<div id="ordre" hidden><svg viewBox="0 0 24 24"><path/></svg><b></b></div><div id="radar-x" hidden>Sans radar</div><button id="reprise" hidden>Reprendre la man\u0153uvre <small>\u22128 s</small></button><div id="sangle" hidden><b>Sangle la roue</b><span><i></i><i></i><i></i></span></div>',le("reprise").onclick=()=>{if(!o||q!=="roule")return;ar();let K=o.R?17:13;o.x=v.xa,o.c=gt;for(let ne=st(v.z+K,14,47);ne<=49&&(o.z=ne,o.R&&(o.R.c=gt,It()),!!dn());ne+=.5);d=l=u=h=0,f=null,de="l1",o.fuite=null,o.rx=void 0,b=0,t.reste=Math.max(1,t.reste-8),le("reprise").hidden=!0,rt.ok(),dt(15)};for(let[K,ne]of[["av",1],["ar",-1]]){let V=le(K),$=oe=>{let ve=V.getBoundingClientRect();x=st(1.12-(oe.clientY-ve.top)/(ve.height*.8),.3,1),V.style.setProperty("--f",x)};V.onpointerdown=oe=>{oe.preventDefault(),ar();try{V.setPointerCapture(oe.pointerId)}catch{}h=ne,V.classList.add("on"),$(oe),dt(8)},V.onpointermove=oe=>{h===ne&&$(oe)},V.onpointerup=V.onpointercancel=V.onlostpointercapture=()=>{h===ne&&(h=0),V.classList.remove("on"),V.style.setProperty("--f",0)}}let A=22,y=new St;y.setAttribute("position",new At(new Float32Array(A*4*3),3));let N=new Float32Array(A*4),X=[];for(let K=0;K<2;K++)for(let ne=0;ne<A;ne++){let V=(K*A+ne)*2;N[V]=N[V+1]=ne/(A-1),ne<A-1&&X.push(V,V+1,V+2,V+1,V+3,V+2)}y.setAttribute("f",new At(N,1)),y.setIndex(X),O=new Ge(y,new Jt({transparent:!0,depthWrite:!1,side:Bt,uniforms:{c:{value:new Ce(1.5,1.1,.35)},k:{value:0}},vertexShader:"attribute float f;varying float v;void main(){v=f;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float v;uniform vec3 c;uniform float k;void main(){gl_FragColor=vec4(c,k*(1.-v)*.85);}"})),O.frustumCulled=!1,O.renderOrder=3,ze.add(O);let W=new Fn(1,1);W.rotateX(-gt/2),C=new Ge(W,new Jt({transparent:!0,depthWrite:!1,uniforms:{d:{value:new pt(9,9,9,9)},b:{value:new Me(1,2)},e:{value:new Me(1,1)}},vertexShader:"varying vec2 p;uniform vec2 e;void main(){p=vec2(position.x,position.z)*e;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform vec4 d;uniform vec2 b;void main(){vec2 q=abs(p)-b+.35;float s=length(max(q,0.))+min(max(q.x,q.y),0.)-.35;float av=abs(p.y)-b.y,la=abs(p.x)-b.x;float D=av>la?(p.y>0.?d.x:d.y):(p.x>0.?d.z:d.w);
          float bord=av>la?1.-smoothstep(b.x*.70,b.x*.98,abs(p.x)):1.-smoothstep(b.y*.74,b.y*.96,abs(p.y));float n=0.;for(int i=0;i<3;i++){float r=.13+float(i)*.17;float vis=smoothstep(r+.55,r+.30,D);n=max(n,(1.-smoothstep(.035,.055,abs(s-r)))*vis*(1.-float(i)*.22));}
          vec3 c=D<.18?vec3(2.2,.22,.10):D<.45?vec3(1.9,1.05,.18):vec3(.35,1.35,.55);gl_FragColor=vec4(c,n*bord);}`})),C.renderOrder=3,ze.add(C),Tt()},bas(D,re,A){if(q==="sangle"){Z&&!Z.id&&(Z.id=A,Z.y=re,Z.f=0);return}if(q!=="roule"||f!==null||D>innerWidth*.62)return;f=A;let y=le("volant").getBoundingClientRect(),N=y.x+y.width/2,X=y.y+y.height/2,W=Math.hypot(D-N,re-X);G={cx:N,cy:X,x:D,y:re,t:performance.now(),moyeu:W<y.width*.17,tour:W>=y.width*.17&&W<y.width*.72},p=D-bh(l)*82,le("volant").classList.add("on"),dt(6)},bouge(D,re,A){if(q==="sangle"){if(Z&&A===Z.id&&Z.n<3){let X=re-Z.y;X<0&&(Z.y=re);let W=st(X/90,0,1);if(Math.floor(W*4)>Math.floor(Z.f*4)&&(rt.cran(),dt(6)),Z.f=W,W>=1&&(Z.n++,Z.y=re,Z.f=0,le("sangle").lastElementChild.children[Z.n-1].className="on",rt.clac(),dt(25),Z.n===3)){let K=Z.t<2.6;t.compte.sangles=(t.compte.sangles||0)+1,K&&(t.compte.vites=(t.compte.vites||0)+1),bt(K?"Sangl\xE9e d\u2019un trait !":"Sangl\xE9e",K?"top":"bien"),Z.fin=.5}}return}if(A!==f)return;let y=G;y.tour?l=st(l+on(Math.atan2(y.y-y.cy,y.x-y.cx),Math.atan2(re-y.cy,D-y.cx))/1.75,-1,1):(!y.moyeu||Math.hypot(D-y.x,re-y.y)>12)&&(y.moyeu&&(y.moyeu=!1,p=D-bh(l)*82),l=z0(st((D-p)/82,-1,1))),(y.tour||!y.moyeu)&&(y.x=D,y.y=re);let N=Math.round(l*7);N!==y.c&&(y.c!==void 0&&dt(N===0?14:4),y.c=N)},haut(D){if(q==="sangle"){Z&&D===Z.id&&(Z.id=null,Z.f=0);return}D===f&&(f=null,le("volant").classList.remove("on"),G.moyeu&&performance.now()-G.t<350&&(Pt(392,.34,.16,"sawtooth"),Pt(494,.34,.13,"sawtooth"),dt(30),++j%4===3&&bt(Vr(["Nadia : \xAB On t\u2019a entendu ! \xBB","Nadia : \xAB Tu te crois sur le Prado ? \xBB","Nadia : \xAB Encore un, et tu rentres \xE0 pied. \xBB"]))))},depart(){q!=="depart"&&(q="depart",Re=0,h=0,f=null,kc(null),t.reste=Math.max(t.reste,.5),t.gele=t.reste,le("outils").classList.add("cache"),bt(t.compte.tout?"Cale pleine !":"Trop tard, le ferry part","top"),rt.sirene(),Pt(110,1.6,.3,"sawtooth"),Pt(82,1.6,.3,"sawtooth"))},sangler(){q="sangle",kc(null);let D=Math.sin(o.c),re=Math.cos(o.c),A=Te=>{let be=0;for(;be<4;be+=.2){let Ne=o.x+re*Te*(o.w+.3+be)+D*o.l*.55,Ct=o.z-D*Te*(o.w+.3+be)+re*o.l*.55;if(Wt(Ne,Ct)||r.some(Ft=>Ft!==o&&Math.abs((Ne-Ft.x)*Math.sin(Ft.c)+(Ct-Ft.z)*Math.cos(Ft.c))<Ft.l+.1&&Math.abs((Ne-Ft.x)*Math.cos(Ft.c)-(Ct-Ft.z)*Math.sin(Ft.c))<Ft.w+.1))break}return be},y=A(1)>=A(-1)?1:-1,N=li[o.t],X=R.find(Te=>Te.av&&Te.s===y),W=new ot,K=new Ot({color:"#e0701c",roughness:.75,side:Bt}),ne=[],V=N.r+.012,$=.055,oe=[],ve=.62,P=.02;oe.push([-ve,P]);for(let Te=0;Te<=14;Te++){let be=gt-.55-(gt-1.1)*Te/14;oe.push([Math.cos(be)*V,N.r+Math.sin(be)*V])}oe.push([ve,P]);let se=[],ce=[];oe.forEach(([Te,be],Ne)=>{se.push(-$,be,Te,$,be,Te),Ne&&ce.push(Ne*2-2,Ne*2-1,Ne*2,Ne*2-1,Ne*2+1,Ne*2)});let he=new St;he.setAttribute("position",new Qe(se,3)),he.setIndex(ce),he.computeVertexNormals();let ge=new Ge(he,K);ge.castShadow=!0,W.add(ge);let _e=(Te,be,Ne,Ct,Ft)=>{let yi=new Ge(Te,new Ot({color:be,roughness:.35,metalness:.5}));return yi.position.set(Ne,Ct,Ft),yi.castShadow=!0,yi};for(let Te of[-ve,ve])W.add(_e(new Er(.05,.012,8,20),"#c9ccce",0,.03,Te));let Pe=new ot;Pe.position.set(0,.24,.485),Pe.rotation.x=.42,Pe.add(_e(new Nn(.13,.05,.16),"#8d9194",0,0,0));let me=new ot;me.add(_e(new Nn(.12,.022,.24),"#c9ccce",0,.02,.12),_e(new ri(.018,.018,.13,10).rotateZ(gt/2),"#1a1b1d",0,.02,.24)),Pe.add(me),W.add(Pe);let Ve=y*([1.78,1.9,1.86,1.96,2.04,2.1][o.t]/2-.115);W.position.set(Ve,0,N.E/2+N.D),o.o.add(W),X.p.rotation.y=0,Z={n:0,f:0,t:0,cote:y,lev:me,mm:ge,x:o.x+re*Ve+D*N.E/2,z:o.z-D*Ve+re*N.E/2,id:null,fin:0,caches:[]};{let Te=Z.x+re*y*1.75+D*1,be=Z.z-D*y*1.75+re*1;for(let Ne of r)if(!(Ne===o||!Ne.o))for(let Ct=0;Ct<=10;Ct++){let Ft=.25+Ct*.085,yi=us(Z.x,Te,Ft),Ki=us(Z.z,be,Ft);if(Math.abs((yi-Ne.x)*Math.sin(Ne.c)+(Ki-Ne.z)*Math.cos(Ne.c))<Ne.l+.45&&Math.abs((yi-Ne.x)*Math.cos(Ne.c)-(Ki-Ne.z)*Math.sin(Ne.c))<Ne.w+.45){Ne.o.visible=!1,Z.caches.push(Ne);break}}}le("sangle").hidden=!1,[...le("sangle").lastElementChild.children].forEach(Te=>Te.className=""),le("outils").classList.add("attache")},pas(D){for(let[qe,at]of we.entries()){let Ze=(t.reste<30||q==="depart")&&Math.sin(Kn.value*9+qe*3.1)>0;at.material.color.setRGB(Ze?6:.12,Ze?2.4:.06,Ze?.3:.02)}t.reste<30&&!ue&&q!=="depart"&&(ue=1,bt("D\xE9part dans 30 secondes !","mal"),rt.sirene(),Pt(110,1.1,.25,"sawtooth"),document.body.classList.add("depart")),t.reste<10&&ue===1&&(ue=2,rt.sirene());let re=innerWidth>innerHeight;if(q==="depart"){t.reste=t.gele,Re+=D,Uc.rotation.x=-jn(.3,3,Re)*1.42,wt.set(47,e+2.2,48),en.set(re?37:39,Ke+4.2,re?72:78),Re<D*1.5&&(Hr.set(41,Ke+3.4,74),Wr.copy(wt)),ro(en.clone(),wt,D,2),gs(48,62),le("ecart").hidden=!0,Re>3.4&&qr();return}if(q==="sangle"){Z.t+=D,Z.lev.rotation.x=-1.1+Z.f*1.25,Z.mm.scale.set(1,1,1-.012*Z.n);let qe=Math.sin(o.c),at=Math.cos(o.c),Ze=Z.cote;wt.set(Z.x,e+.22,Z.z),en.set(Z.x+at*Ze*1.75+qe*1,e+1.25,Z.z-qe*Ze*1.75+at*1),re&&(en.y-=.2),ro(en.clone(),wt,D,6),gs(48,o.z+8),o.o.userData.caisse.rotation.set(0,0,0),Z.fin&&(Z.fin-=D,Z.fin<=0&&(le("sangle").hidden=!0,le("outils").classList.remove("attache"),Z.caches.forEach(qt=>qt.o.visible=!0),Z=null,Tt())),zt(D);return}let A=li[o.t];f===null&&(l*=Math.exp(-D*(Math.abs(d)>.2?7:2.5))),u+=(l-u)*Math.min(1,D*9);let y=A.v*(o.R?.78:1),N=h>0?(o.z>50?y*1.12:y)*x:h<0?d>.08?0:-2.8*x:0,X=h<0&&d>.08?3+7*x:h===0?5.5:Math.sign(h)!==Math.sign(d)&&Math.abs(d)>.1?8:A.a;d+=st(N-d,-X*D,X*D);let W={x:o.x,z:o.z,c:o.c};if(Math.abs(d)>.001){let qe=-d/A.E*Math.tan(u*A.b/(1+(o.t===3?d*d*.014:0))),at=A.E/2-A.D,Ze=o.x-Math.sin(o.c)*at,qt=o.z-Math.cos(o.c)*at,nn=o.R&&o.R.c;o.c+=qe*D;let $t=Ze+Math.sin(o.c)*d*D,ni=qt+Math.cos(o.c)*d*D;if(o.x=$t+Math.sin(o.c)*at,o.z=ni+Math.cos(o.c)*at,o.R){let yn=o.R.bx,Ln=o.R.bz;It();let Mi=o.R.bx-yn,hi=o.R.bz-Ln;o.R.c+=(Mi*Math.cos(o.R.c)-hi*Math.sin(o.R.c))/2.75;let hn=on(o.R.c,o.c);Math.abs(hn)>1.05&&(o.R.c=o.c-Math.sign(hn)*1.05),It()}if(dn()){Object.assign(o,W),o.R&&(o.R.c=nn,It()),g<=0&&Math.abs(d)>.3&&!(o.rx!==void 0&&Math.hypot(o.x-o.rx,o.z-o.rz)<.8)&&(o.rx=o.x,o.rz=o.z,(t.mousse=t.mousse||0)<Ka(vn.jeu,"retros")?(t.mousse++,bt("La mousse a tout pris","bien"),rt.choc(),dt(40),g=.8):(t.compte.rayures=(t.compte.rayures||0)+1,o.rayee++,t.suite=0,bt(v.luxe&&o.rayee===1?"Ray\xE9e ! Adieu la prime":Vr(["A\xEFe, la peinture !","\xC7a, c\u2019est une rayure","Doucement !"]),"mal"),rt.choc(),dt(120),g=.8));let yn=Math.sign(d);o.z<49&&(le("reprise").hidden=!1),yn&&(!o.fuite||o.fuite.s!==yn)&&(o.fuite={s:yn,x:o.x,z:o.z}),d*=-.35}}g-=D,j=Math.max(0,j-D*.25);{let qe=[1.05,.86,.95,1.22,.72,.66][o.t];B0(o,d,2,A.v*1.05,D,h>0?x:0),U0(o.rpm,h>0?x*.8:0,g>.5?.5:0,Math.abs(d),qe)}o.o.position.set(o.x,De(o.z),o.z),o.o.rotation.set(0,o.c,0);{let qe=A.E/2,at=De(o.z+Math.cos(o.c)*qe),Ze=De(o.z-Math.cos(o.c)*qe);if(o.o.position.y=(at+Ze)/2,o.o.rotateX(-Math.atan2(at-Ze,qe*2)),o.R){let qt=De(o.R.bz),nn=De(o.R.bz-Math.cos(o.R.c)*2.75);o.R.o.position.set(o.R.bx,qt,o.R.bz),o.R.o.rotation.set(0,o.R.c,0),o.R.o.rotateX(-Math.atan2(qt-nn,2.75))}}{let qe=(d-U)/Math.max(D,.001);U=d;let at=o.t>3?1.5:o.t===3?.6:1;F+=(st(-qe*.0064*at,-.05,.055)-F)*Math.min(1,D*7),B+=(st(u*d*d*.0032*at,-.055,.055)-B)*Math.min(1,D*6);let Ze=o.o.userData;Ze.caisse.rotation.set(F,0,B),Ze.caisse.position.y=Math.abs(F)*.3+Math.sin(Kn.value*38)*.0012;let qt=h<0&&d>.05||h===0&&d>.3;w+=((qt?1:0)-w)*Math.min(1,D*16),Ze.f.emissiveIntensity=.05+w*2.1;for(let nn of R)nn.p.rotation.y=nn.av?-u*A.b:0,nn.q.rotation.x+=nn.s*d*D/A.r}h<0&&d<=.08?L=-1:h>0&&d>=-.05&&(L=1),d<-.15?(J-=D,J<=0&&(J=.62,Pt(1050,.16,.035,"square"))):J=0;{let qe=A.E,at=O.geometry.attributes.position,Ze=Math.tan(u*A.b)/qe,qt=22,nn=qe/2-A.D,$t=o.x-Math.sin(o.c)*nn,ni=o.z-Math.cos(o.c)*nn,yn=o.c,Ln=L>0?qe+o.l*.5+3.4:o.l+2.2,Mi=Ln/(qt-1)*L;for(let hn=0;hn<qt;hn++){let Mh=Math.cos(yn),Sh=-Math.sin(yn),wh=De(ni)+.035;for(let lr=0;lr<2;lr++){let E=lr?1:-1,z=o.w*.94;for(let ie=0;ie<2;ie++){let Y=E*z+(ie-.5)*.075;at.setXYZ((lr*qt+hn)*2+ie,$t+Mh*Y,wh,ni+Sh*Y)}}$t+=Math.sin(yn)*Mi,ni+=Math.cos(yn)*Mi,yn-=Ze*Mi}at.needsUpdate=!0;let hi=O.material.uniforms;hi.k.value+=((Math.abs(u)>.03||Math.abs(d)<2.5||M>.3?1:.35)-hi.k.value)*Math.min(1,D*6),hi.c.value.setRGB(...L>0?[1.5,1.15,.4]:[1.7,.55,.22])}let K=Math.sin(o.c),ne=Math.cos(o.c),V=o.x-v.x,$=o.z-v.z,oe=Math.abs(V*Math.sin(v.c)+$*Math.cos(v.c)),ve=Math.abs(V*Math.cos(v.c)-$*Math.sin(v.c)),P=Math.abs(on(o.c,v.c)),se=v.cre?.75:v.rem?.6:.46,ce=.36,he=ve<ce&&oe<se&&P<.13&&(!o.R||Math.abs(on(o.R.c,o.c))<.2);if(_.material.uniforms.ok.value=he?1:0,he&&Math.abs(d)<.08&&h===0){if(b+=D,b>.35){let qe=ve/ce+oe/se+P/.13<1;m++,t.compte.garees=m,qe?(t.suite++,t.compte.parfaits=(t.compte.parfaits||0)+1,bt(t.suite>1?"Au millim\xE8tre \xD7"+t.suite:"Au millim\xE8tre","top"),rt.parfait()):(t.suite=0,bt("Gar\xE9e !","bien"),rt.ok()),v.luxe&&(o.rayee?t.compte.luxeRatee=1:t.compte.luxe=1),pe[1]>3&&pe[0]/pe[1]>.62&&(t.compte.suivis=(t.compte.suivis||0)+1),dt(40),f=null,l=0,d=0,le("volant").classList.remove("on"),le("ordre").hidden=le("reprise").hidden=!0,le("ecart").hidden=!0,C.visible=O.visible=_.visible=!1,t.sangler();return}}else b=0;C.visible=!A.aveugle,O.visible=_.visible=!0;let ge=[9,9,9,9],_e=[[K,ne,o.l],[-K,-ne,o.l],[ne,-K,o.w],[-ne,K,o.w]];_e.forEach(([qe,at,Ze],qt)=>{let nn=qt<2?o.w*.8:o.l*.85,$t=qt<2?ne:K,ni=qt<2?-K:ne;for(let yn of[-1,0,1])for(let Ln=0;Ln<1.3;Ln+=.05){let Mi=o.x+qe*(Ze+Ln)+$t*yn*nn,hi=o.z+at*(Ze+Ln)+ni*yn*nn;if(hi<50&&(Mi<38.35||Mi>57.65||hi<-1.9)||r.some(hn=>hn!==o&&Math.abs((Mi-hn.x)*Math.sin(hn.c)+(hi-hn.z)*Math.cos(hn.c))<hn.l&&Math.abs((Mi-hn.x)*Math.cos(hn.c)-(hi-hn.z)*Math.sin(hn.c))<hn.w)){ge[qt]=Math.min(ge[qt],Ln);break}}}),o.R&&(ge[1]=9);{let qe=C.material.uniforms,at=qe.d.value;at.set(...[at.x,at.y,at.z,at.w].map((Ze,qt)=>Ze+(Math.min(ge[qt],1.6)-Ze)*Math.min(1,D*12))),qe.b.value.set(o.w,o.l),qe.e.value.set(o.w*2+1.4,o.l*2+1.4),C.scale.set(o.w*2+1.4,1,o.l*2+1.4),C.position.set(o.x,o.o.position.y+.045,o.z),C.rotation.y=o.c}let Pe=A.aveugle?9:Math.min(...ge),me=ge.indexOf(Pe),Ve=le("ecart");if(Ve.hidden=Pe>.5||o.z>51,Pe<=.5){let[qe,at,Ze]=_e[me],[qt,nn]=lo(o.x+qe*(Ze+.3),e+.35,o.z+at*(Ze+.3));Ve.style.transform=`translate(${st(qt,34,innerWidth-34)}px,${nn}px) translate(-50%,-50%)`;let $t=Math.round(Pe*100);Ve.dataset.n!=$t&&(Ve.dataset.n=$t,Ve.textContent=$t+" cm",Ve.className=$t<18?"r":"")}H-=D,Pe<.8&&o.z<50&&Math.abs(d)>.1&&H<=0&&(H=.09+Pe*.7,Pt(Pe<.18?1750:1450,.05,.045,"square"));{let qe=k(),at=qe.w-u,Ze=he||qe.g===0?"st":Math.abs(at)>.3&&Math.abs(qe.w)>.22?qe.w>0?"dr":"ga":qe.reste<1.3||qe.freine?"do":qe.g>0?"av":"ar";if(qe.g!==0&&Math.sign(qe.g)!==L&&Ze!=="st"&&(Ze=qe.g>0?"av":"ar"),Fe+=D,Ze!==fe&&(Fe>.55||Ze==="st")){fe=Ze,Fe=0,o.z<52&&(Ze==="st"?(Pt(2350,.5,.09,"square",2280),Fi(.45,.1,3200,3)):(Pt(2250,.09,.07,"square"),setTimeout(()=>Pt(2250,.09,.07,"square"),140)));let $t=le("ordre");$t.className=Ze==="st"?"st":Ze==="do"?"do":"",$t.firstElementChild.firstElementChild.setAttribute("d",o0[Ze][1]),$t.lastElementChild.textContent=o0[Ze][0]}o.z<46&&Math.abs(d)>.15&&(pe[1]+=D,Math.abs(at)<.42&&(qe.g===0||Math.sign(d)===qe.g)&&(pe[0]+=D));let nn=le("ordre");if(nn.hidden=!ae||o.z>50,!nn.hidden){let[$t,ni,yn]=lo(ae.x,e+2.3,ae.z),Ln=yn&&$t>-40&&$t<innerWidth+40&&ni>40&&ni<innerHeight*.62;nn.style.transform=Ln?`translate(${st($t,92,innerWidth-92)}px,${st(ni,112,Math.max(112,re?innerHeight*.42:innerHeight*.6))}px) translate(-50%,-100%)`:`translate(${innerWidth/2}px,112px) translate(-50%,-50%)`}}zt(D),le("jante").style.transform=`rotate(${u*100}deg)`;{let qe=Math.round(Math.abs(d)*3.6),at=L>0?"D":"R",Ze=le("compteur");Ze.dataset.v!==qe+at&&(Ze.dataset.v=qe+at,Ze.firstElementChild.textContent=qe,Ze.lastElementChild.textContent=at,Ze.className=L>0?"":"ar")}let Te=jn(9,3,Math.hypot(o.x-v.x,o.z-v.z));M+=(Math.max(Te,L<0?.8:0)-M)*Math.min(1,D*2.5);let be=o.R?4.6:Math.max(0,A.L-4.7)*.95,Ne=us(re?6.2:7.4,re?5.4:6.2,M)+be,Ct=us(3.4,4.4,M)+(o.t>3?.6:0),Ft=re?0:us(-1.5,-1.1,M);T+=((L<0?1:0)-T)*Math.min(1,D*2.2),S+=((o.t>3?(o.x>48.5?-1:1)*1.5*(1-T):0)-S)*Math.min(1,D*2);let yi=us(us(3,1-be*.35,M),-2-be*.3,T);wt.set(o.x+K*yi+S*.35,e+.6+Ft*(1-T*.2),o.z+ne*yi);let Ki=Ne+T*1.7,bs=o.x-K*Ki+S,Gs=o.z-ne*Ki;if(Gs<50.6){let qe=bs<38.9?(o.x-38.9)/Math.max(.01,o.x-bs):bs>57.1?(57.1-o.x)/Math.max(.01,bs-o.x):1;qe<1&&(bs=us(o.x,bs,qe),Gs=us(o.z,Gs,qe)+(1-qe)*Ki*.75)}en.set(bs,Math.min(e+Ct,Gs<50.6?e+4.3:99),Math.max(Gs,-1.4)),ro(en.clone(),wt,D,4.5),gs(48,o.z+8)},etat:()=>m+" / "+i.places.length,ranger(){for(let D of r)ze.remove(D.o);o&&o.R&&ze.remove(o.R.o);for(let D of a)ze.remove(D);ze.remove(_,O,C),lh.intensity=0,Uc.rotation.x=0,Mt.o.visible=!0,le("outils").className="",ae&&ae.g.m.o.position.copy(ae.ox)},bilan(){let D=t.compte,re=i.gain,A=[[m+" v\xE9hicule"+(m>1?"s":"")+" gar\xE9"+(m>1?"s":""),Math.round(m*13*re)],[(D.parfaits||0)+" au millim\xE8tre",Math.round((D.parfaits||0)*5*re)],["Voiture de luxe intacte",D.luxe?Math.round(39*re):0],["Placeur bien suivi",(D.suivis||0)*4],[(D.sangles||0)+" roue"+((D.sangles||0)>1?"s":"")+" sangl\xE9e"+((D.sangles||0)>1?"s":""),(D.sangles||0)*3+(D.vites||0)*2]];return D.tout&&A.push(["Cale pleine, "+Math.floor(t.reste)+" s d\u2019avance",Math.round((12+Math.floor(t.reste*.18))*re)]),D.rayures&&A.push([D.rayures+" rayure"+(D.rayures>1?"s":""),-Math.min(D.rayures*7,Math.round(A.reduce((y,N)=>y+N[1],0)*.5))]),{vrai:m>0,lignes:A,etoiles:D.tout&&!(D.rayures>1)&&!D.luxeRatee?3:m>=i.places.length-1?2:m>=2?1:0,mot:D.luxeRatee?"La voiture de luxe est ray\xE9e : pas de prime.":D.tout?D.rayures?"Le client regardera la porti\xE8re gauche.":"Pas une trace. Nadia v\xE9rifie quand m\xEAme.":"Le ferry est parti sans le reste."}}});function zt(D){if(!ae||!o)return;let re=ae.g.m.o,A=Math.hypot(o.x-ae.x,o.z-ae.z);ae.cap+=on(ae.cap,Math.atan2(o.x-ae.x,o.z-ae.z))*Math.min(1,D*5);let y=Dt(o);if(Math.min(...y.map(([X,W])=>Math.hypot(X-ae.x,W-ae.z)))<1.15){let X=Math.atan2(ae.x-o.x,ae.z-o.z),W=ae.x+Math.sin(X)*D*2.6,K=ae.z+Math.cos(X)*D*2.6;!Wt(W-.4,K)&&!Wt(W+.4,K-.4)&&!r.some(ne=>ne!==o&&Math.abs((W-ne.x)*Math.sin(ne.c)+(K-ne.z)*Math.cos(ne.c))<ne.l+.35&&Math.abs((W-ne.x)*Math.cos(ne.c)-(K-ne.z)*Math.sin(ne.c))<ne.w+.35)&&(ae.x=W,ae.z=K)}re.position.set(ae.x,e,ae.z),re.rotation.y=ae.cap,ae.g.m.mx.update(D),re.updateMatrixWorld(!0),ae.bras(D,q==="roule"&&o.z<56?fe:null,ae.cap)}return t};var D0=[{nom:"Premier levage",txt:"Pas de vent, de la place. On apprend \xE0 calmer la charge.",sec:170,gain:1,n:4,tol:.62,vent:0,piles:[1,2,1,0,1,2,1,2],cibles:[3,0,6,4]},{nom:"Au cordeau",txt:"La place se resserre : quelques centim\xE8tres, pas plus.",sec:180,gain:1.25,n:5,tol:.4,vent:0,piles:[2,1,2,1,0,2,1,2],cibles:[4,1,6,3,4]},{nom:"Le puits",txt:"Descends entre deux piles sans les toucher.",sec:200,gain:1.55,n:5,tol:.34,vent:.1,piles:[3,1,3,0,3,1,3,2],cibles:[3,1,5,3,7]},{nom:"Coup de vent",txt:"La rafale pousse la charge. Attends, puis pose.",sec:215,gain:1.85,n:6,tol:.36,vent:.62,piles:[2,1,3,1,0,2,1,2],cibles:[4,1,6,3,4,0]},{nom:"Le g\xE9ant",txt:"Tout \xE0 la fois. Le navire part \xE0 l\u2019heure.",sec:235,gain:2.25,n:7,tol:.3,vent:.55,piles:[3,0,3,1,3,0,2,3],cibles:[1,5,3,1,5,6,3]}],Pn=i=>15.5+(i-3.5)*2.52,gn=-10,fo=2.62,Kf=8.5+fo,Yf=["#9c3b2a","#2b5f86","#c77a2b","#3f7361","#d9d3c4","#7b2f3b","#b8a23a","#33576f"],Jf=null;function vS(){let i=new ot,e=44,t=[];for(let a in ho.ct){let o=new Sr(ho.ct[a],Rn[a],e);o.castShadow=a!=="marques",o.receiveShadow=!0,o.frustumCulled=!1,(a==="marques"||a==="peint")&&(o.renderOrder=2),o.userData.t=a==="tole",i.add(o)}let n=new Ye,s=new Ce,r=new Ce(1,1,1);return ze.add(i),Jf={poser(a){t.length=0,t.push(...a);for(let o of i.children)t.forEach(([c,l,u],h)=>{o.setMatrixAt(h,n.makeTranslation(c,l,gn)),o.setColorAt(h,o.userData.t?s.set(u):r)}),o.count=t.length,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)},calme(){let a=[];[2,3,1,2,3,2,2,1].forEach((o,c)=>{for(let l=0;l<o;l++)a.push([Pn(c),Kf+l*fo,Yf[(c*3+l*5)%8]])}),this.poser(a)}}}qc.portique=()=>{let i=D0[In.portique],e={niveau:In.portique,duree:i.sec},t=Math.max(i.vent,Et.mistral?.25+.3*Et.force:0),n=[...i.piles],s=[],r=-14,a=Ke+1.33,o=Ke+31,c=0,l="",u=0,h=r,d=0,f=a,p=0,b=0,m=0,g=0,v=0,_=0,M=0,T=0,S=null,x="",w=0,L=0,R=null,F=null,B=[0,0],U=0,H=null,J=0,O=r,C=new ot,G=new Ot({color:"#23262a",roughness:.6}),j=tn("camion");for(let we of[-1,1])for(let ye of[-1,1]){let De=new Ge(new ri(.035,.035,1,5),G);De.userData=[we*.85,ye*.42],C.add(De)}let q=new ot;{let we=new Ge(new Nn(4,1,4.4),new Ot({color:"#d9a42c",roughness:.6})),ye=new Ge(new Nn(2,2,1.8),new Ot({color:"#e9e4d6",roughness:.5}));ye.position.set(2.4,-1.4,-2.6),q.add(we,ye)}let Z=tn("pal"),fe=new Ge(new Fn(1,1).rotateX(-Math.PI/2),new Jt({transparent:!0,depthWrite:!1,uniforms:{c:{value:new Ce},t:Kn},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 v;uniform vec3 c;uniform float t;void main(){vec2 p=(v-.5)*vec2(2.44,6.06),q=vec2(1.22,3.03)-abs(p);float b=min(q.x,q.y),a=smoothstep(.13,.09,b)+.20+.10*sin(t*4.);gl_FragColor=vec4(c,clamp(a,0.,1.)*.95);}"})),Fe=fe.clone();Fe.material=fe.material.clone(),Fe.material.uniforms.t={value:0},fe.scale.set(2.44,1,6.06),Fe.scale.set(2.44,1,6.06),fe.renderOrder=Fe.renderOrder=3;let ee=we=>Kf+n[we]*fo,pe=we=>{let ye=we<0?Math.abs(we-r)<2.3?a:Ke+.02:8.5,De=-1;for(let We=0;We<8;We++)Math.abs(we-Pn(We))<2.36&&ee(We)>ye&&(ye=ee(We),De=We);return{h:ye,c:De}},ae=()=>Jf.poser([...n.flatMap((we,ye)=>Array.from({length:we},(De,We)=>{let Xe=s.find(Dt=>Dt[0]===ye&&Dt[1]===We);return[Pn(ye)+(Xe?Xe[2]:0),Kf+We*fo,Xe?Xe[3]:Yf[(ye*3+We*5)%8]]}))]),de=()=>{x=Yf[(c*3+e.niveau)%8],S&&ze.remove(S),S=tn("ct",x),ze.add(S),T=i.cibles[c],l="tient",u=0,f=a,p=0,b=m=0,h=O=r,d=0,L=0,_=0,w=0,H=c===0&&e.niveau===0?0:null,rt.clac(),dt(25),c&&bt("Conteneur "+(c+1)+" sur "+i.n,"bien")};e.voir=()=>({phase:l,cx:h,x:O,y:f,vy:p,th:b,om:m,cible:T,xc:Pn(T),hc:ee(T),raf:_,k:c,heurts:w,fx:g,fy:v,vx:d}),e.essai=(we,ye)=>{g=we,v=ye,R=F=-1};let ue=()=>{le("mx").style.setProperty("--p",g),le("my").style.setProperty("--p",-v)};Object.assign(e,{debut(){Mt.o.visible=!1,j.position.set(r,Ke,gn),ze.add(C,Z,fe,Fe,q,j),ae(),de(),le("outils").innerHTML='<div id="pilote"><div class="man h" id="mx"><i></i><em>Chariot</em></div><div class="man v" id="my"><i></i><em>C\xE2ble</em></div></div><div id="vise" hidden><b></b></div><div id="raf" hidden><svg viewBox="0 0 24 24"><path d="M3 9h11a3 3 0 1 0-3-3M3 14h15a3 3 0 1 1-3 3"/></svg><span>Rafale</span></div><div id="consigne" hidden></div>',Hr.set(-6,24,24),Wr.set(r,Ke+4,gn)},bas(we,ye,De){l==="tient"&&(we<innerWidth*.56?R===null&&(R=De,B[0]=we,g=0):F===null&&(F=De,B[1]=ye,v=0),ue())},bouge(we,ye,De){De===R?g=st((we-B[0])/62,-1,1):De===F&&(v=st((B[1]-ye)/62,-1,1)),ue()},haut(we){we===R?(R=null,g=0):we===F&&(F=null,v=0),ue()},pas(we){u+=we,L=Math.max(0,L-we);let ye=innerWidth>innerHeight,De=st((o-f)*.27,2.6,8);if(l==="tient"){let tt=(Math.abs(g)<.08?0:g*(.35+.65*Math.abs(g)))*7.2,xe=st(tt-d,-6.2*we,6.2*we);d+=xe,h=st(h+d*we,-26,31.5),(h<=-26||h>=31.5)&&(d=0),t&&(M-=we,M<=0&&(M=_>0?ui(3.5,6):ui(1.6,2.6),_=_>0?0:t*(Math.random()<.5?-1:1),_&&(Fi(1.6,.16,520,.8),dt(12))));let zt=_*1.05*Math.sin(Math.min(1,Math.max(0,M))*1.57);m+=(-9.8/De*Math.sin(b)-xe/we/De*Math.cos(b)+zt/De)*we,m*=Math.exp(-we*(.28+(Math.abs(g)<.08?.62:0))*(1+Ka(vn.jeu,"manette"))),b=st(b+m*we,-.6,.6);let D=h+Math.sin(b)*De,re=(Math.abs(v)<.08?0:v*(.3+.7*Math.abs(v)))*6.4;p+=st(re-p,-9*we,9*we);let A=Math.min(o-6,f+p*we),y=D;for(let X=0;X<8;X++){let W=y-Pn(X);if(A<ee(X)-.06&&Math.abs(W)<2.44){if(f>=ee(X)-.06)continue;let K=Math.sign(W)||1;Math.abs(m*De+d)>.7&&L<=0&&(w++,e.compte.chocs=(e.compte.chocs||0)+1,L=.9,bt("\xC7a touche !","mal"),rt.choc(),dt(110)),y=Pn(X)+K*2.45,b=st(Math.asin(st((y-h)/De,-.6,.6)),-.6,.6),m*=-.25,d*K<0&&(d*=.2)}}y>0&&y<4.2&&A<9.6&&f<9.6&&(y=O,h=O-Math.sin(b)*De,d=0);let N=pe(y);if(A<=N.h){A=N.h;let X=-p;if(p<0){let W=Math.abs(y-Pn(T));N.h>a+1&&Math.abs(N.h-ee(T))<.02&&W<i.tol+.12?W<=i.tol&&X<3.4?Re(y,W,X):L<=0&&(L=.8,bt(X>=3.4?"Trop vite !":"Pas encore dans l\u2019axe","mal"),rt.rate(),dt(60),X>=3.4&&(e.compte.chocs=(e.compte.chocs||0)+1,A+=.35)):y>4&&L<=0&&(L=1.1,bt("Pas ici","mal"),rt.rate()),X>2.6&&y<0&&L<=0&&(L=.8,rt.choc())}l==="tient"&&(p=Math.max(0,p)*.2)}O=y,l==="tient"&&(f=A),kc((Math.abs(d)+Math.abs(p))*.35)}else if(l==="pose"){if(u>.35){let tt=jn(.35,2.1,u);f=J+Math.sin(Math.min(1,tt*1.15)*1.57)*(o-10-J)}if(u>1.5){let tt=jn(1.5,3.1,u);h=O=Pn(T)+(r-Pn(T))*tt,f=(o-10)*(1-tt)+a*tt,c<i.n&&!e.camion&&(e.camion=1)}if(u>3.15){if(e.camion=0,c>=i.n){e.compte.tout=1,qr();return}de()}}let We=l==="tient",Xe=(We||u>1.5,f+2.62);S&&(S.visible=We,S.position.set(O,f,gn),S.rotation.z=We?-b*.35:0,S.rotation.y=Math.sin(u*.7)*.012),Z.position.set(O,Xe,gn),Z.rotation.z=We?-b*.35:0,q.position.set(h,Ke+33.6,gn);let Dt=Ke+33.1,Gt=Xe+1.65;for(let tt of C.children){let[xe,zt]=tt.userData,D=new I(h+xe,Dt,gn+zt),re=new I(O+xe,Gt,gn+zt),A=D.clone().sub(re);tt.scale.y=A.length(),tt.position.copy(D).add(re).multiplyScalar(.5),tt.quaternion.setFromUnitVectors(new I(0,1,0),A.normalize())}let Wt=O-Pn(T),vt=Math.abs(Wt)<i.tol,dn=pe(O);fe.visible=We,fe.position.set(Pn(T),ee(T)+.05,gn),fe.material.uniforms.c.value.set(vt?"#7ed465":"#ffb02e"),Fe.visible=We&&f-dn.h>.4,Fe.position.set(O,dn.h+.07,gn),Fe.material.uniforms.c.value.set(vt?"#7ed465":"#fff6e6");let It=le("vise");if(It.hidden=!(We&&Math.abs(Wt)<3.2&&O>3),!It.hidden){let[tt,xe]=lo(O,f-.25,gn+3);It.style.transform=`translate(${st(tt,60,innerWidth-60)}px,${st(xe+26,120,innerHeight*.7)}px) translate(-50%,0)`,It.className=vt?"ok":"",It.firstElementChild.textContent=vt?"Dans l\u2019axe":(Wt>0?"\u2039 ":"")+Math.round(Math.abs(Wt)*100)+" cm"+(Wt<0?" \u203A":"")}le("raf").hidden=!(_&&We),_&&le("raf").classList.toggle("g",_<0);let fn=["L\xE8ve le c\xE2ble avec le pouce droit","Glisse le pouce gauche vers la droite","L\xE2che tout : la charge se calme","Descends doucement sur la place"],cn=le("consigne");H!==null&&(H===0&&f>19?H=1:H===1&&O>Pn(T)-4?H=2:H===2&&Math.abs(b)<.05&&Math.abs(m)<.08&&Math.abs(Wt)<1.2&&(H=3)),cn.hidden=H===null||!We,!cn.hidden&&cn.textContent!==fn[H]&&(cn.textContent=fn[H]);let Nt=jn(12,2,Math.abs(O-Pn(T))),k=O>1?Math.max(pe(O).h,ee(T)*Nt):Ke+1,_n=f*.62+k*.38+1.2,Tt=(ye?1.02:1)*us(23,17.5,Nt*jn(11,3,f-ee(T)));wt.set(O+(Pn(T)-O)*.22*Nt+(O<2?1.2:0),_n,gn),en.set(wt.x-3.4,_n+Tt*.6,gn+Tt*.98),ro(en.clone(),wt,we,l==="pose"&&u>1.4?2.6:4),gs(O,gn),Gn.target.position.y=Math.max(2,k-2),Gn.position.copy(Gn.target.position).addScaledVector(Wc,95)},etat:()=>c+" / "+i.n,ranger(){Mt.o.visible=!0,ze.remove(C,Z,fe,Fe,q,j),S&&ze.remove(S),Jf.calme()},bilan(){let we=e.compte,ye=i.gain,De=[[c+" conteneur"+(c>1?"s":"")+" \xE0 bord",Math.round(c*20*ye)],[(we.parfaits||0)+" pos\xE9"+((we.parfaits||0)>1?"s":"")+" au millim\xE8tre",Math.round((we.parfaits||0)*8*ye)],["Charge pos\xE9e en douceur",Math.round((we.doux||0)*3*ye)]];return we.tout&&De.push(["Trav\xE9e pleine, "+Math.floor(e.reste)+" s d\u2019avance",Math.round((14+Math.floor(e.reste*.25))*ye)]),we.chocs&&De.push([we.chocs+" choc"+(we.chocs>1?"s":""),-Math.min(we.chocs*6,Math.round(c*10*ye))]),{vrai:c>0,lignes:De,etoiles:we.tout&&(we.chocs||0)<=1?3:c>=i.n-1?2:c>=2?1:0,mot:we.tout?we.chocs?"Le capitaine a entendu. Il n\u2019a rien dit.":"En bas, personne n\u2019a lev\xE9 la t\xEAte. C\u2019est un compliment.":"Le navire part avec un trou dans la pile."}}});function Re(we,ye,De){c++,l="pose",u=0,J=ee(T);let We=ye<.13;s.push([T,n[T],we-Pn(T),x]),n[T]++,ae(),S.visible=!1,kc(null),R=F=null,g=v=0,ue(),De<1.5&&(e.compte.doux=(e.compte.doux||0)+1),We?(e.compte.parfaits=(e.compte.parfaits||0)+1,e.suite++,bt(e.suite>1?"Au millim\xE8tre \xD7"+e.suite:"Au millim\xE8tre","top"),rt.parfait(),dt([20,30,40])):(e.suite=0,bt("Pos\xE9 !","bien"),rt.clac(),dt(40))}return e};var _S={scooter:{L:1.9,W:.78,E:1.25,vm:14.5,a:4.6,f:8,adh:9,bra:.62,roul:0,rp:1,gr:1.9,prop:0},citadine:{L:4,W:1.78,E:2.52,vm:19,a:4.4,f:9,adh:8.6,bra:.62,roul:1.15,rp:4,gr:1.05,prop:0},fourgon:{L:5.4,W:2.04,E:3.45,vm:17,a:3.3,f:7.5,adh:7.4,bra:.66,roul:1.7,rp:5,gr:.72,prop:0},suv:{L:4.6,W:1.9,E:2.72,vm:22.5,a:5.6,f:9.5,adh:9,bra:.62,roul:1.35,rp:5,gr:.86,prop:.12},sportive:{L:4.45,W:1.96,E:2.62,vm:31,a:9.6,f:12.5,adh:11.4,bra:.6,roul:.55,rp:6,gr:1.22,prop:.34}},Se={o:null,au:!1,x:-17.2,z:61.5,c:Math.PI,v:0,u:0,vl:0,r:0,pres:!1,obs:[],roues:[],w:1,l:2,vol:0,volV:0,gaz:0,frein:0,main:!1,rap:1,rpm:.1,tang:0,vt:0,pen:0,vp:0,glisse:0,coup:0},N0=()=>{let i=Math.sin(Se.c),e=Math.cos(Se.c),t=Se.w;Se.obs=[];for(let n=-Se.l+t;n<=Se.l-t+.01;n+=Math.max(.4,t*.8))Se.obs.push([Se.x+i*n,Se.z+e*n,t*1.05])},c0=(i,e)=>{let t=Rn[e].clone();t.onBeforeCompile=Rn[e].onBeforeCompile,t.customProgramCacheKey=Rn[e].customProgramCacheKey;let n=0;return i.children.forEach(s=>{s.material===Rn[e]&&(s.material=t,n++)}),n?t:null};function F0(){let i=Kg(vn.jeu);if(!i)return;let e=new ot,t=_S[i.id];if(Se.d=i,Se.F=t,i.id==="scooter")Se.caisse=tn("scooter",null,"#b5452f"),e.add(Se.caisse);else{let n=i.t,s=li[n];Se.caisse=tn("nue"+n,null,i.col),e.add(Se.caisse);for(let r of[-1,1])for(let a of[-1,1]){let o=new ot,c=tn("roue"+s.k),l=new ot;c.scale.setScalar(s.r/[.325,.345,.345][s.k]),l.add(c),r<0&&(l.rotation.y=Math.PI),o.add(l),o.position.set(r*([1.78,1.9,1.86,1.96,2.04,2.1][n]/2-.115),s.r,a*s.E/2+s.D),e.add(o),Se.roues.push({p:o,q:c,av:a>0,s:r,r:s.r})}}if(Se.w=t.W/2,Se.l=t.L/2,Se.feu=c0(Se.caisse,"feu"),Se.feu&&(Se.feu.emissive=new Ce("#ff1a10"),Se.feu.emissiveIntensity=.05),Et.nuit>.2){let n=Se.phare=new Pr("#ffe6bd",0,42,.6,.8,1.1);n.position.set(0,.95,Se.l-.3),n.target.position.set(0,-.1,Se.l+7),e.add(n,n.target),Se.ph=c0(Se.caisse,"phare"),Se.ph&&(Se.ph.emissive=new Ce("#fff0d0"),Se.ph.emissiveIntensity=0)}e.position.set(Se.x,Ke,Se.z),e.rotation.y=Se.c,ze.add(e),Se.o=e,N0(),yS(),SS(),AS(),RS()}var Zt={n:420,i:0,der:[null,null]};function yS(){let i=Zt.n,e=new St;Zt.p=new Float32Array(i*12),Zt.a=new Float32Array(i*4);let t=[];for(let s=0;s<i;s++)t.push(s*4,s*4+1,s*4+2,s*4+1,s*4+3,s*4+2);e.setAttribute("position",new At(Zt.p,3)),e.setAttribute("k",new At(Zt.a,1)),e.setIndex(t);let n=Zt.m=new Ge(e,new Jt({transparent:!0,depthWrite:!1,side:Bt,polygonOffset:!0,polygonOffsetFactor:-2,vertexShader:"attribute float k;varying float a;void main(){a=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(.012,.011,.012,a);}"}));n.frustumCulled=!1,n.renderOrder=2,n.visible=!1,ze.add(n)}function MS(i,e,t,n){let s=Zt.der[i];if(n<.05){Zt.der[i]=null;return}if(!s){Zt.der[i]=[e,t,n];return}let r=e-s[0],a=t-s[1],o=Math.hypot(r,a);if(o<.22)return;if(o>2){Zt.der[i]=[e,t,n];return}let c=a/o*.095,l=-r/o*.095,u=Zt.i++%Zt.n,h=Zt.p,d=Ke+.022;h.set([s[0]+c,d,s[1]+l,s[0]-c,d,s[1]-l,e+c,d,t+l,e-c,d,t-l],u*12),Zt.a[u*4]=Zt.a[u*4+1]=s[2]*.62,Zt.a[u*4+2]=Zt.a[u*4+3]=n*.62;for(let f=1;f<26;f++){let p=(u+f)%Zt.n*4;for(let b=0;b<4;b++)Zt.a[p+b]*=.9}Zt.m.geometry.attributes.position.needsUpdate=Zt.m.geometry.attributes.k.needsUpdate=!0,Zt.m.visible=!0,Zt.der[i]=[e,t,n]}var Qt={n:54,i:0,l:[]};function SS(){let i=Qt.n,e=new St;Qt.p=new Float32Array(i*3).fill(-99),Qt.k=new Float32Array(i*2),e.setAttribute("position",new At(Qt.p,3)),e.setAttribute("k",new At(Qt.k,2)),Qt.m=new Tr(e,new Jt({transparent:!0,depthWrite:!1,uniforms:{h:{value:600},c:{value:new Ce(.62,.6,.57).multiplyScalar(.35+.65*(1-Et.nuit))}},vertexShader:"attribute vec2 k;uniform float h;varying float a;void main(){a=k.x;vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(260.,k.y*h/-m.z);}",fragmentShader:"varying float a;uniform vec3 c;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(c,a*pow(max(0.,1.-d),1.6));}"})),Qt.m.frustumCulled=!1,Qt.m.renderOrder=4,Qt.m.visible=!1,ze.add(Qt.m);for(let t=0;t<i;t++)Qt.l.push({t:9,d:1})}var wS=(i,e,t,n,s=1)=>{let r=Qt.i++%Qt.n;Object.assign(Qt.l[r],{t:0,d:.7+Math.random()*.6,x:i,y:Ke+.12,z:e,vx:t*.25+(Math.random()-.5)*.9,vz:n*.25+(Math.random()-.5)*.9,f:s})};function TS(i){if(!Qt.m)return;let e=!1;Qt.l.forEach((t,n)=>{if(t.t<t.d){e=!0,t.t+=i,t.x+=t.vx*i,t.z+=t.vz*i,t.y+=i*(.55+t.t);let s=Math.min(1,t.t/t.d);Qt.p.set([t.x,t.y,t.z],n*3),Qt.k[n*2]=.42*t.f*Math.min(1,s*7)*(1-s),Qt.k[n*2+1]=.5+s*1.9}else Qt.k[n*2]=0}),Qt.m.visible=e,e&&(Qt.m.geometry.attributes.position.needsUpdate=Qt.m.geometry.attributes.k.needsUpdate=!0,Qt.m.material.uniforms.h.value=innerHeight*ds*.9)}var ip=[];function AS(){let i="#ff5a1c",e="#f4f0e6",t=o=>new Ot({color:o,roughness:.55}),n=t(i),s=t(e),r=t("#1c1c1e"),a=(o,c,l,u,h)=>{let d=new Ge(new ri(u,l,c-o,18),h);return d.position.y=(o+c)/2,d};for(let[o,c]of[...[24,30,36,42,48,54].map(l=>[-46,l]),[-37,24],[-34.6,28.5],[-55,34],[-55,46]]){let l=new ot,u=new Ge(new Nn(.42,.05,.42),r);u.position.y=.025,l.add(u,a(.05,.27,.155,.112,n),a(.27,.42,.112,.083,s),a(.42,.54,.083,.06,n),a(.54,.63,.06,.043,s),a(.63,.74,.043,.024,n)),l.traverse(h=>{h.isMesh&&(h.castShadow=h.receiveShadow=!0)}),l.position.set(o,Ke,c),ze.add(l),ip.push({e:l,x:o,z:c,x0:o,z0:c,y:0,vx:0,vy:0,vz:0,ax:0,az:0,wx:0,wz:0,t:0,debout:!0})}}function ES(i){let e=Se,t=Math.sin(e.c),n=Math.cos(e.c);for(let s of ip){if(e.au){let a=s.x-te.p.x,o=s.z-te.p.z,c=a*t+o*n,l=a*n-o*t;if(Math.abs(c)<e.l+.16&&Math.abs(l)<e.w+.16&&s.y<.7){let u=t*e.u+n*e.vl,h=n*e.u-t*e.vl,d=Math.hypot(u,h);s.debout&&d>.4&&(rt.plot(d),dt(12),fs.i>=0&&(fs.plots++,bt("Plot ! + 1 s","mal"))),s.debout=!1,s.t=0;let f=Math.sign(l)||1;s.vx=u*1.12+n*f*(.8+d*.18),s.vz=h*1.12-t*f*(.8+d*.18),s.vy=Math.max(s.vy,1.2+d*.2),s.wx=s.vz*2.1,s.wz=-s.vx*2.1;let p=(e.l+.2)*(Math.sign(c)||1);if(Math.abs(l)<e.w*.8)s.x=te.p.x+t*p+n*l,s.z=te.p.z+n*p-t*l;else{let b=(e.w+.2)*f;s.x=te.p.x+t*c+n*b,s.z=te.p.z+n*c-t*b}}}if(s.debout)continue;if(s.t+=i,s.vy-=11*i,s.y+=s.vy*i,s.x+=s.vx*i,s.z+=s.vz*i,s.ax+=s.wx*i,s.az+=s.wz*i,s.y<0){s.y=0,s.vy=s.vy<-1.4?-s.vy*.38:0;let a=Math.exp(-i*5);s.vx*=a,s.vz*=a,s.wx=s.vz*3,s.wz=-s.vx*3,!s.vy&&Math.hypot(s.vx,s.vz)<.3&&(s.vx=s.vz=s.wx=s.wz=0)}io(s.x,s.z)||(s.vx*=-.4,s.vz*=-.4,s.x+=s.vx*i*2,s.z+=s.vz*i*2);let r=Math.min(1,Math.hypot(s.ax,s.az)/1.2);s.e.position.set(s.x,Ke+s.y+.14*r,s.z),s.e.rotation.set(s.ax,0,s.az),s.t>14&&Math.hypot(s.x0-te.p.x,s.z0-te.p.z)>13&&(Object.assign(s,{debout:!0,x:s.x0,z:s.z0,y:0,vx:0,vy:0,vz:0,ax:0,az:0,wx:0,wz:0}),s.e.position.set(s.x,Ke,s.z),s.e.rotation.set(0,0,0))}}rt.plot=i=>{Fi(.09,.25+Math.min(.3,i*.03),620,1.4),Pt(170,.09,.16,"triangle",90)};var fs={i:-1,t:0,plots:0,P:[[-9.5,55.5,gt],[-6.2,36,gt],[-10.6,2,gt],[-11,-48,gt],[-17,-91,-gt/2],[-27.1,-56,0],[-27.1,4,0],[-39,30,-.5],[-50,62.5,.6],[-24,63.2,gt/2]],m:[]};function RS(){let i=new Fn(5.6,2.6).translate(0,1.3,0),e=s=>new Ge(i,new Jt({transparent:!0,depthWrite:!1,side:Bt,uniforms:{t:Kn,k:{value:s}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float t,k;void main(){float b=max(1.-smoothstep(.012,.022,min(u.x,1.-u.x)),1.-smoothstep(.02,.035,1.-u.y));float c=fract(u.y*2.4-abs(u.x-.5)*2.2-t*1.1);float v=smoothstep(.0,.12,c)*(1.-smoothstep(.34,.46,c))*(1.-u.y)*.5;gl_FragColor=vec4(vec3(2.4,1.35,.28),k*max(b*.95,v+.05));}"}));for(let s of[1,.32]){let r=e(s);r.visible=!1,r.renderOrder=5,ze.add(r),fs.m.push(r)}let t=new Ca;[[0,.62],[.42,.02],[.16,.02],[.16,-.42],[-.16,-.42],[-.16,.02],[-.42,.02]].forEach(([s,r],a)=>a?t.lineTo(s,r):t.moveTo(s,r));let n=new Ge(new sc(t).rotateX(gt/2),new si({color:new Ce(2.2,1.25,.3),side:Bt,transparent:!0,opacity:.9,depthTest:!1}));n.visible=!1,n.renderOrder=6,ze.add(n),fs.fl=n}var Za=i=>{let e=Math.floor(i/60);return(e?e+" min ":"")+(i%60).toFixed(1).replace(".",",")+" s"};function CS(i){let e=fs,t=Se;if(!t.au){e.i=-1;for(let f of e.m)f.visible=!1;e.fl.visible=!1;return}let n=e.P.length,s=e.i<0?0:e.i%n;e.m.forEach((f,p)=>{let b=e.P[(s+p)%n];f.visible=e.i>=0||p===0,f.position.set(b[0],Ke,b[1]),f.rotation.y=b[2]}),e.i>=0&&(e.t+=i);let r=e.P[s],a=te.p.x-r[0],o=te.p.z-r[1],c=a*Math.sin(r[2])+o*Math.cos(r[2]),l=a*Math.cos(r[2])-o*Math.sin(r[2]),u=e.av;if(e.av=[s,c],u&&u[0]===s&&u[1]<=0&&c>0&&Math.abs(l)<3.2)if(e.i<0)e.i=1,e.t=0,e.plots=0,bt("C\u2019est parti !","bien"),Pt(880,.25,.14);else if(e.i===n){let f=e.t+e.plots,p=t.d.id,b=(vn.jeu.tours||{})[p],m=!b||f<b;e.i=-1,m&&vn.changer&&vn.changer(g=>{(g.tours||{})[p]||(g.sous=(g.sous||0)+80),g.tours={...g.tours||{},[p]:Math.round(f*10)/10}}),bt(Za(f),m?"top":"bien"),le("chrono").firstElementChild.textContent=Za(f),le("chrono").lastElementChild.textContent=b?m?"Record battu de "+Za(b-f):"Ton record : "+Za(b):"Premier tour : + 80 \u20AC",e.fin=5,rt.paie(),dt([30,40,60]),so()}else e.i++,Pt(660+e.i*36,.12,.12),dt(10);let h=le("chrono");if(e.fin>0)e.fin-=i,h.hidden=!1;else if(e.i>=0)h.hidden=!1,h.firstElementChild.textContent=Za(e.t+e.plots),h.lastElementChild.textContent="Porte "+e.i+" sur "+n,e.t>150&&(e.i=-1,bt("Tour abandonn\xE9","mal"));else{let f=Math.hypot(a,o);h.hidden=f>26,h.firstElementChild.textContent="Tour du port";let p=(vn.jeu.tours||{})[t.d.id];h.lastElementChild.textContent=p?"Ton record : "+Za(p):"Passe sous la porte"}let d=e.fl;if(d.visible=e.i>=0,d.visible){let f=e.P[e.i%n];d.position.set(te.p.x,Ke+(t.d.id==="scooter"?2.55:t.d.id==="fourgon"?3.1:2.35)+Math.sin(Kn.value*4)*.05,te.p.z),d.rotation.y=Math.atan2(f[0]-te.p.x,f[1]-te.p.z)}}var Xi=null;function U0(i,e,t=0,n=0,s=1){if(!mt||vh)return;let r=mt.currentTime;if(!Xi){no||Fi(.01,9e-4);let o=mt.createGain(),c=mt.createBiquadFilter(),l=[["sawtooth",1],["square",.5],["sawtooth",1.503]].map(([h,d])=>{let f=mt.createOscillator(),p=mt.createGain();return f.type=h,p.gain.value=h==="square"?.7:d>1?.22:.5,f.connect(p).connect(c),f.start(),{o:f,k:d}});c.type="lowpass",c.Q.value=1.1,o.gain.value=0,c.connect(o).connect(mt.destination);let u=(h,d,f)=>{let p=mt.createBufferSource(),b=mt.createBiquadFilter(),m=mt.createGain();return p.buffer=no,p.loop=!0,b.type=f,b.frequency.value=h,b.Q.value=d,m.gain.value=0,p.connect(b).connect(m).connect(mt.destination),p.start(),{s:p,e:b,h:m}};Xi={g:o,b:c,o:l,cri:u(1250,7,"bandpass"),vent:u(480,.6,"bandpass")}}let a=(26+i*118)*s;for(let o of Xi.o)o.o.frequency.setTargetAtTime(a*o.k,r,.045);Xi.b.frequency.setTargetAtTime(170+i*620+e*900,r,.06),Xi.g.gain.setTargetAtTime(.03+i*.026+e*.03,r,.06),Xi.cri.h.gain.setTargetAtTime(t*.16,r,.05),Xi.cri.e.frequency.setTargetAtTime(980+t*520,r,.08),Xi.vent.h.gain.setTargetAtTime(Math.min(.09,n*n*13e-5),r,.12)}function O0(){if(!Xi)return;let i=Xi,e=mt.currentTime;Xi=null;for(let t of[i.g,i.cri.h,i.vent.h])t.gain.setTargetAtTime(0,e,.09);setTimeout(()=>{try{i.o.forEach(t=>t.o.stop()),i.cri.s.stop(),i.vent.s.stop()}catch{}},700)}var B0=(i,e,t,n,s,r)=>{if(t===1)return i.rpm+=(.12+.8*Math.pow(Math.abs(e)/n,.55)*(r>.05?1:.8)+(r>.05&&Math.abs(e)<2?.2:0)-i.rpm)*Math.min(1,s*7),1;let a=l=>n*Math.pow(l/t,1.18);i.rap=i.rap||1,i.cp=Math.max(0,(i.cp||0)-s);let o=Math.abs(e);e<0?i.rap=1:i.cp||(i.rap<t&&o>a(i.rap)*.93?(i.rap++,i.cp=.24):i.rap>1&&o<a(i.rap-1)*.66&&(i.rap--,i.cp=.16));let c=st(o/a(i.rap),0,1.05);return i.rpm+=(.12+.86*c+(r>.05&&o<1.5?.22*r:0)-i.rpm)*Math.min(1,s*(i.cp?16:10)),i.cp>.08&&r>0?.25:1},kr=null;function PS(){if(!kr){let t={};Mt.corps.traverse(c=>{c.isBone&&(t[c.name.replace(/[_ ]/g,"")]=c)});let n=new kt,s=new kt,r=new kt,a=new I,o=new I;kr=(c,l,u)=>{let h=t[c],d=t[l];!h||!d||(h.updateWorldMatrix(!0,!1),d.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(h.matrixWorld),o.setFromMatrixPosition(d.matrixWorld).sub(a).normalize(),n.setFromUnitVectors(o,u),h.getWorldQuaternion(s),s.premultiply(n),h.parent.getWorldQuaternion(r).invert(),h.quaternion.copy(s.premultiply(r)))}}let i=Se.c,e=(t,n,s)=>new I(Math.cos(i)*t+Math.sin(i)*s,n,-Math.sin(i)*t+Math.cos(i)*s).normalize();Mt.o.updateMatrixWorld(!0);for(let t of[1,-1]){let n=t>0?"L":"R";kr("Bip01"+n+"Thigh","Bip01"+n+"Calf",e(t*.2,-.3,.95)),kr("Bip01"+n+"Calf","Bip01"+n+"Foot",e(-t*.05,-.97,-.1)),kr("Bip01"+n+"Foot","Bip01"+n+"Toe0",e(t*.1,-.12,1)),kr("Bip01"+n+"UpperArm","Bip01"+n+"Forearm",e(t*.3,-.72,.62)),kr("Bip01"+n+"Forearm","Bip01"+n+"Hand",e(t*.02,-.06,1))}}var ti={dv:null,pris:null,vx0:0},z0=i=>Math.sign(i)*Math.pow(Math.min(1,Math.abs(i)),1.35),bh=i=>Math.sign(i)*Math.pow(Math.abs(i),1/1.35);function IS(i,e,t){if(ti.dv!==null||i>innerWidth*.6)return!1;ti.dv=t;let n=le("volant").getBoundingClientRect(),s=n.x+n.width/2,r=n.y+n.height/2,a=Math.hypot(i-s,e-r);return ti.pris={cx:s,cy:r,x:i,y:e,t:performance.now(),moyeu:a<n.width*.17,tour:a>=n.width*.17&&a<n.width*.6},ti.vx0=i-bh(Se.vol)*82,le("volant").classList.add("on"),!0}function LS(i,e,t){if(t!==ti.dv)return!1;let n=ti.pris;n.tour?Se.vol=st(Se.vol+on(Math.atan2(n.y-n.cy,n.x-n.cx),Math.atan2(e-n.cy,i-n.cx))/1.5,-1,1):(!n.moyeu||Math.hypot(i-n.x,e-n.y)>12)&&(n.moyeu&&(n.moyeu=!1,ti.vx0=i-bh(Se.vol)*82),Se.vol=z0(st((i-ti.vx0)/82,-1,1))),(n.tour||!n.moyeu)&&(n.x=i,n.y=e);let s=Math.round(Se.vol*5);return s!==n.c&&(n.c!==void 0&&dt(s===0?12:3),n.c=s),!0}function DS(i){return i!==ti.dv?!1:(ti.dv=null,le("volant").classList.remove("on"),ti.pris.moyeu&&performance.now()-ti.pris.t<350&&NS(),!0)}function NS(){let i={scooter:[720,0],citadine:[415,523],fourgon:[311,392],suv:[370,466],sportive:[440,554]}[Se.d.id];Pt(i[0],.34,.15,"sawtooth"),i[1]&&Pt(i[1],.34,.12,"sawtooth"),dt(24)}function FS(){for(let[e,t]of[["av","gaz"],["ar","frein"]]){let n=le(e),s=a=>{let o=n.getBoundingClientRect(),c=st(1.5-(a.clientY-o.top)/(o.height*.8),.35,1);Se[t]=c,n.style.setProperty("--f",c)},r=null;n.onpointerdown=a=>{a.preventDefault(),ar(),r=a.pointerId;try{n.setPointerCapture(r)}catch{}n.classList.add("on"),s(a),dt(7)},n.onpointermove=a=>{a.pointerId===r&&s(a)},n.onpointerup=n.onpointercancel=n.onlostpointercapture=a=>{a.pointerId===r&&(r=null,Se[t]=0,n.classList.remove("on"),n.style.setProperty("--f",0))}}let i=le("fam");i&&(i.onpointerdown=e=>{e.preventDefault(),Se.main=!0,i.classList.add("on"),dt(14),Fi(.05,.2,2400,3);try{i.setPointerCapture(e.pointerId)}catch{}},i.onpointerup=i.onpointercancel=i.onlostpointercapture=()=>{Se.main=!1,i.classList.remove("on")})}var sr={};for(let i of["keydown","keyup"])addEventListener(i,e=>{if(!Se.au)return;let t={ArrowUp:"h",ArrowDown:"b",ArrowLeft:"g",ArrowRight:"d"," ":"m",z:"h",s:"b",q:"g",d:"d"}[e.key];t&&(e.preventDefault(),sr[t]=i==="keydown",Se.gaz=sr.h?1:0,Se.frein=sr.b?1:0,Se.main=!!sr.m)});function k0(){let i=Se;ph(),Object.assign(i,{au:!0,v:0,u:0,vl:0,r:0,vol:0,volV:0,gaz:0,frein:0,main:!1,pres:!1,rap:1,rpm:.12,cp:0,tang:0,vt:0,pen:0,vp:0,glisse:0,rec:0}),te.p.x=i.x,te.p.z=i.z,it.dr=3,te.cap=te.vise=i.c,te.v=te.va=0,it.libre=0,it.cap+=0;let e=i.d.id==="scooter";Mt.o.visible=e,document.body.classList.add("volant"),le("outils").innerHTML=L0+(e?"":'<button id="fam" aria-label="Frein \xE0 main"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.5"/><path d="M12 8.6v4.2M12 15.4v.1M4.6 6a9.6 9.6 0 000 12M19.4 6a9.6 9.6 0 010 12"/></svg></button>')+'<div id="chrono" hidden><b></b><span></span></div>',FS(),Zt.der=[null,null],ti.dv=null,i.phare&&(i.phare.intensity=150*Et.nuit,i.ph&&(i.ph.emissiveIntensity=3)),rt.clac(),ar(),setTimeout(()=>{Se.au&&(Fi(.3,.16,900,1),Pt(62,.32,.2,"sawtooth",96))},120),dt(20)}function yh(i){let e=Se;e.au=!1,e.c=te.cap,e.x=te.p.x,e.z=te.p.z,e.v=e.u=e.vl=e.r=0,O0(),Mt.o.visible=!0,document.body.classList.remove("volant"),le("outils").innerHTML="",ti.dv=null;for(let t of fs.m)t.visible=!1;if(fs.fl.visible=!1,fs.i=-1,fs.av=null,e.phare&&(e.phare.intensity=0,e.ph&&(e.ph.emissiveIntensity=0)),e.feu&&(e.feu.emissiveIntensity=.05),yt.fov=innerWidth<innerHeight?60:46,yt.updateProjectionMatrix(),N0(),!i){for(let t of[1,-1,2,-2]){let n=e.w+.55+(Math.abs(t)>1?.8:0),s=te.p.x+Math.cos(te.cap)*n*Math.sign(t),r=te.p.z-Math.sin(te.cap)*n*Math.sign(t);if(io(s,r)){te.p.x=s,te.p.z=r;break}}te.v=te.va=0,rt.clac()}}var US=[[38.5,57.5,50,59]];function OS(i){let e=Math.sin(i.c),t=Math.cos(i.c),n=0,s=(r,a,o,c,l,u)=>{te.p.x+=r*o,te.p.z+=a*o;let h=e*i.u+t*i.vl+l*i.r,d=t*i.u-e*i.vl-c*i.r,f=h*r+d*a;if(f>=0)return;let p=l*r-c*a,b=i.F.E*i.F.E*.42,m=-(1+u)*f/(1+p*p/b),g=e*i.u+t*i.vl+r*m,v=t*i.u-e*i.vl+a*m,_=-a,M=r,T=g*_+v*M;g-=_*T*.06,v-=M*T*.06,i.r+=p*m/b*.55,i.u=g*e+v*t,i.vl=g*t-v*e,n=Math.max(n,-f)};for(let[r,a]of[[1,1],[1,-1],[-1,1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[.5,1],[.5,-1],[-.5,1],[-.5,-1]]){let o=e*i.l*r+t*i.w*a,c=t*i.l*r-e*i.w*a,l=()=>te.p.x+o,u=()=>te.p.z+c;for(let h of[Gc,US])for(let[d,f,p,b]of h){let m=l(),g=u();if(m<=d||m>=f||g<=p||g>=b)continue;let v=[m-d,f-m,g-p,b-g],_=v.indexOf(Math.min(...v));s(_===0?-1:_===1?1:0,_===2?-1:_===3?1:0,v[_]+.002,o,c,.22)}{let h=l(),d=u();if(h<-60.6&&s(1,0,-60.6-h,o,c,.2),h>69.6&&s(-1,0,h-69.6,o,c,.2),d>78.6&&s(0,-1,d-78.6,o,c,.2),d<-99.6&&s(0,1,-99.6-d,o,c,.2),h>-1.1&&d<57.4){let f=h+1.1,p=57.4-d;f<p?s(-1,0,f,o,c,.12):s(0,1,p,o,c,.12)}}}for(let r of rr){let a=te.p.x-r[0],o=te.p.z-r[1];if(a*a+o*o>25)continue;let c=st(-(a*e+o*t),-i.l,i.l),l=st(-(a*t-o*e),-i.w,i.w),u=te.p.x+e*c+t*l,h=te.p.z+t*c-e*l,d=u-r[0],f=h-r[1],p=Math.hypot(d,f);p>=r[2]||p<1e-4||(s(d/p,f/p,r[2]-p,u-te.p.x,h-te.p.z,.18),r[2]<.34&&n>1&&(i.gens=1))}return n}function BS(i){let e=Se,t=e.F,n=e.d.id==="scooter",s=i>0,r=0;sr.g||sr.d?e.vol+=((sr.d?1:0)-(sr.g?1:0)-e.vol)*Math.min(1,i*6):ti.dv===null&&(e.vol*=Math.exp(-i*(3+Math.abs(e.u)*.5))),e.volV+=(e.vol-e.volV)*Math.min(1,i*(n?12:10));let a=s?e.gaz:0,o=s?e.frein:0,c=0,l=B0(e,e.u,t.rp,t.vm,i||.001,a);o&&e.u<.25?e.rec=(e.rec||0)+i:o||(e.rec=0);let u=o&&(e.rec>.12||e.u<-.3);a?c=e.u<-.2?t.f*.8:t.a*a*l*Math.max(0,1-Math.pow(Math.max(0,e.u)/(t.vm*(.35+.65*a)),2.2)):!u&&!o&&(c=-Math.sign(e.u)*Math.min(Math.abs(e.u)/Math.max(i,.001),.9+Math.abs(e.u)*.1)),o&&!u&&(c=-Math.min(t.f*o,Math.max(0,e.u)/Math.max(i,.001))),u&&(c=e.u>-(n?2.2:5)*o?-3.2*o:0),e.main&&!a&&(c-=Math.sign(e.u)*Math.min(4.2,Math.abs(e.u)/Math.max(i,.001)));let h=2,d=i/h,f=0;if(s)for(let ae=0;ae<h;ae++){let de=e.u,ue=Math.abs(de),Re=t.E/2,we=Math.min(t.bra,Math.atan(t.adh*1.25*t.E/(de*de+.01))+(e.main?.16:0)),ye=-e.volV*we,De=jn(2.2,5.5,ue),We=Math.atan2(e.vl+Re*e.r,Math.max(1,ue)),Xe=Math.atan2(e.vl-Re*e.r,Math.max(1,ue)),Dt=de<0?-1:1,Gt=t.adh*(1+(c<0?.12:-.05)),Wt=t.adh*(e.main?.2:1-t.prop*a*jn(2,7,ue)*(1-jn(19,28,ue)*.7))*(c<-3?.9:1.04),vt=Gt/2*Math.tanh((ye*Dt-We)*9.5*(9/t.adh)),dn=Wt/2*Math.tanh(-Xe*(e.main?6:11.5)*(9/t.adh)),It=Re*Re*1.15,fn=(Re*vt*Math.cos(ye)-Re*dn)/It-e.r*(e.main?.25:1.5),cn=vt*Math.cos(ye)+dn,Nt=de+(c+e.vl*e.r*De-Math.abs(vt*Math.sin(ye))*.5*Dt*De)*d;e.vl+=(cn-de*e.r)*d,e.r+=fn*d,e.u=Math.abs(Nt)<.02&&!a&&!u?0:Nt;let k=e.u/t.E*Math.tan(ye),_n=k*Re*0;e.r+=(k-e.r)*(1-De)*Math.min(1,d*26),e.vl+=(_n-e.vl)*(1-De)*Math.min(1,d*26);let Tt=Math.atan2(e.vl,Math.max(2,ue));Math.abs(Tt)>.55&&(e.r-=Math.sign(-Tt)*-1*0),e.r=st(e.r,-2.6,2.6),Math.abs(Tt)>.75&&(e.vl*=1-d*2.4),e.c+=e.r*d;let tt=Math.sin(e.c),xe=Math.cos(e.c);te.p.x+=(tt*e.u+xe*e.vl)*d,te.p.z+=(xe*e.u-tt*e.vl)*d,f=Math.max(f,OS(e));let zt=De*Math.max(Math.abs(Xe)-.07,(Math.abs(We-ye*Dt)-.13)*.8,e.main&&ue>2?.22:0,c<-t.f*.86&&ue>4?.12:0,a>.9&&t.a>8&&ue<5&&ue>.6?.2:0);r=Math.max(r,st(zt*4.5,0,1))}te.cap=te.vise=e.c,e.v=e.u,e.glisse+=(r-e.glisse)*Math.min(1,i*12),e.coup-=i,f>1.1&&e.coup<=0&&(e.coup=.35,rt.choc(),f>5&&Fi(.35,.35,2600,.7),dt(Math.min(140,20+f*14)),e.sec=Math.min(1,f*.09),e.gens&&bt(Vr(["Oh ! Tu m\u2019as vu ?","Le permis, c\u2019est o\xF9 ?","Doucement, minot !"]),"mal")),e.gens=0,e.sec=Math.max(0,(e.sec||0)-i*2.6);let p=Math.sin(e.c),b=Math.cos(e.c),m=p*e.u+b*e.vl,g=b*e.u-p*e.vl;for(let ae of[0,1]){let de=(ae?1:-1)*(e.w-.13)*(n?0:1),ue=te.p.x-p*t.E/2+b*de,Re=te.p.z-b*t.E/2-p*de;n&&ae||(MS(ae,ue,Re,r>.22?r:0),r>.42&&Math.random()<i*26*r&&wS(ue,Re,m,g,r))}r>.35&&Math.hypot(e.u,e.vl)>5?(e.dt=(e.dt||0)+i,e.dr=0):e.dt&&(e.dr=(e.dr||0)+i,e.dr>.45&&(e.dt>1.3&&bt("D\xE9rapage "+e.dt.toFixed(1).replace(".",",")+" s",e.dt>2.6?"top":"bien"),e.dt=0));let v=s?(e.u-(e.ua||0))/i:0;e.ua=e.u;let _=e.u*e.r,M=st(-v*.0062,-.05,.06)*(n?.6:1)*(t.roul||1),T=n?st(-e.r*e.u*.075,-.62,.62):st(_*.0068*t.roul,-.085,.085);e.vt+=((M-e.tang)*95-e.vt*9.5)*i,e.tang+=e.vt*i,e.vp+=((T-e.pen)*(n?60:85)-e.vp*(n?14:9))*i,e.pen+=e.vp*i;let S=e.o;S.position.set(te.p.x,Ke,te.p.z),S.rotation.y=e.c;let x=Math.sin(Kn.value*(40+e.rpm*60))*.0011*(1.2-Math.min(1,Math.abs(e.u)*.1)),w=Math.abs(e.u)*22e-5*Math.sin(Kn.value*31+te.p.x*3);e.caisse.rotation.set(e.tang+w,0,e.pen),e.caisse.position.y=(n?0:Math.abs(e.tang)*.35)+x+w*2;let L=-e.volV*Math.min(t.bra,.62);for(let ae of e.roues)ae.q.rotation.x+=(e.main&&!ae.av?0:e.u)*i/ae.r*ae.s,ae.av&&(ae.p.rotation.y=L);if(e.feu&&(e.feu.emissiveIntensity=o&&!u||e.main?2.4:Et.nuit>.2?.7:.05),u&&e.u<-.3&&!n&&(e.bp=(e.bp||0)-i,e.bp<=0&&(e.bp=.62,Pt(1050,.16,.03,"square"))),n){let ae=Mt.act;ae.travail.setEffectiveWeight(0),ae.course.setEffectiveWeight(0),ae.marche.setEffectiveWeight(0),ae.repos.setEffectiveWeight(1),Mt.mx.update(i*.3),Mt.o.position.set(te.p.x-p*.4,Ke-.13,te.p.z-b*.4),Mt.o.rotation.set(0,e.c,0),Mt.o.rotateZ(e.pen),PS()}e.x=te.p.x,e.z=te.p.z,te.p.y=Ke,co=null,s&&U0(e.rpm,a,r,Math.abs(e.u),t.gr),CS(i),le("jante").style.transform=`rotate(${e.volV*(n?46:118)}deg)`;let R=Math.round(Math.abs(e.u)*3.6),F=le("compteur");e.km!==R&&(e.km=R,F.firstElementChild.textContent=R);let B=u||e.u<-.3?"R":t.rp===1?"D":e.rap;e.aff!==B&&(e.aff=B,F.lastElementChild.textContent=B,F.className=B==="R"?"ar":""),it.libre=Math.max(0,it.libre-i);let U=Math.hypot(e.u,e.vl),H=U>3&&e.u>0?Math.atan2(e.vl,e.u)*.62:0;it.libre||(it.cap+=on(it.cap,e.c+H-e.volV*.1*Math.min(1,U/6))*Math.min(1,i*(U>.6?2.6+U*.09:1.2))),it.inc+=((n?.06:.1)-it.inc)*(it.libre?0:Math.min(1,i*1.5));let J=innerWidth<innerHeight,O=(n?4.6:e.d.id==="fourgon"?8.4:6.7)+(J?.9:0)+Math.min(1.6,U*.06)-st(v*.02,-.25,.25),C=Math.cos(it.cap),G=Math.sin(it.cap),j=Math.max(it.inc,-.02)+.19,q=Math.cos(j),Z=Math.sin(j);wt.set(te.p.x,Ke+(n?1.25:e.d.id==="fourgon"?1.75:1.12),te.p.z);let fe=O;for(let ae=.8;ae<=O;ae+=.2)if(!M0(wt.x-G*q*ae,wt.y+Z*ae,wt.z-C*q*ae)){fe=Math.max(1.6,ae-.3);break}it.dr+=(fe-it.dr)*Math.min(1,i*(fe<it.dr-.5?12:4));let Fe=e.sec*.1+Math.max(0,U-14)*9e-4+r*.006,ee=Kn.value;yt.position.set(wt.x-G*q*it.dr+Math.sin(ee*47)*Fe,Math.max(Ke+.4,wt.y+Z*it.dr+Math.sin(ee*39+1)*Fe),wt.z-C*q*it.dr+Math.sin(ee*43+2)*Fe),yt.lookAt(wt.x+G*3.2,wt.y+(J?-.55:.1),wt.z+C*3.2);let pe=(J?60:46)+Math.min(13,U*.52);Math.abs(yt.fov-pe)>.05&&(yt.fov+=(pe-yt.fov)*Math.min(1,i*3),yt.updateProjectionMatrix()),gs(te.p.x+G*11,te.p.z+C*11)}var bn={gens:[],pret:!1,t:0},l0=(i,e=!0)=>{let t=new Js(i.map(([n,s])=>new I(n,0,s)),e,"catmullrom",.12);return{c:t,L:t.getLength(),pt(n,s){return t.getPointAt((n/this.L%1+1)%1,s)}}};async function zS(){let i={};for(let s of["dede","idriss","grutier"]){let r={body:ji({map:Ni(s+"_body"),roughness:.85}),head:ji({map:Ni(s+"_head"),roughness:.7}),helmet:ji({map:Ni(s+"_helmet"),roughness:.4})};s==="idriss"&&(r.tools=ji({map:Ni("idriss_tools"),roughness:.8}));let a=await ep.loadAsync("perso/"+s+"-l.glb");i[s]={g:a,m:r}}let e=s=>Mt.act[s].getClip(),t=["#f2f0ea","#e2a420","#2f6fc0","#e8622a"],n=(s,r,a,o,c,l={})=>{let{g:u,m:h}=i[s],d=eh(u.scene);d.scale.setScalar(.01);let f=h.helmet.clone();f.onBeforeCompile=h.helmet.onBeforeCompile,f.color.set(t[(l.cas||0)%4]),d.traverse(v=>{if(v.isMesh){v.castShadow=!0,v.receiveShadow=!0,v.frustumCulled=!1;let _=v.material.name.replace(/^[mf]\d+_/,"");v.material=_==="helmet"?f:h[_]||h.body}});let p=new ot;p.add(d),p.position.set(r,Ke,a),p.rotation.y=o,ze.add(p);let b=new Oa(d),m={};for(let v of[].concat(c)){let _=v==="parle"?u.animations.find(M=>M.name==="parle"):e(v);m[v]=b.clipAction(_),m[v].play(),m[v].setEffectiveWeight(0)}m[[].concat(c)[0]].setEffectiveWeight(1),b.update(.1+Math.random()*3);let g={e:p,s:d,mx:b,a:m,x:r,z:a,cap:o,o:{...l},obs:[r,a,.32]};return l.libre||rr.push(g.obs),bn.gens.push(g),g};n("idriss",-19.75,-8,-Math.PI/2,"travail",{cas:1}),n("dede",-19.6,-11.5,-1.2,["regarde"],{cas:0}),n("grutier",-3.2,19,0,"travail",{cas:2}),n("dede",-14.6,41.6,.9,"parle",{cas:3}),n("idriss",-13.6,42.6,.9+Math.PI,"parle",{cas:0});{let s=n("grutier",-6,-20,0,["marche","regarde"],{cas:1,libre:1});s.ronde={z0:-44,z1:30,s:1,p:0},bn.ronde=s}{let s=new ot,r=tn("elevateur",null,"#e2a420");s.add(r),ze.add(s);let a=n("idriss",0,0,0,"repos",{cas:2,libre:1});bn.gens.pop(),ze.remove(a.e),a.e.position.set(0,.2,-.36),a.e.rotation.y=0,s.add(a.e),a.mx.update(.5);let o=new ot;for(let c of[-.27,.27])for(let l of[-.29,.29]){let u=new Ge(new Nn(.51,.44,.55),new Ot({color:"#c49a66",roughness:.9}));u.position.set(c,.38,1.62+l),u.castShadow=u.receiveShadow=!0,o.add(u)}{let c=new Ge(new Nn(1.12,.14,1.2),new Ot({color:"#a57b4e",roughness:.9}));c.position.set(0,.085,1.62),c.castShadow=!0,o.add(c)}s.add(o),bn.fen={g:s,w:a,ca:o,ch:l0([[-15.5,24],[-15.6,30],[-15.6,38],[-13.2,45.6],[-9,46],[-8.3,40],[-8.4,30],[-9,20],[-12.4,18.6]]),s:0,v:0,obs:[[0,0,.8],[0,0,.75]]},rr.push(...bn.fen.obs),kS(s,a)}{let s=new ot,r=tn("camion"),a=tn("ct","#2b5f86");a.position.set(0,1.31,-3.2),r.position.z=0,s.add(r,a),ze.add(s),bn.cam={g:s,ch:l0([[-30.2,-90],[-30.2,-60],[-30.2,-30],[-30.2,0],[-30.8,12],[-37,17.5],[-44.5,13],[-45.6,2],[-45.6,-30],[-45.6,-60],[-45.6,-90],[-44,-99],[-37,-101],[-31.6,-99]]),s:30,v:0,obs:[[0,0,1.4],[0,0,1.4],[0,0,1.4],[0,0,1.4]],n:0},rr.push(...bn.cam.obs)}{let s=tn("pal"),r=tn("ct","#c77a2b"),a=new Ot({color:"#23262a",roughness:.6}),o=new ot;for(let l of[-1,1])for(let u of[-1,1]){let h=new Ge(new ri(.035,.035,1,5),a);h.userData=[l*.85,u*.42],o.add(h)}let c=new Ge(new Nn(4,1,4.4),new Ot({color:"#d9a42c",roughness:.6}));ze.add(s,r,o,c),bn.grue={pal:s,ct:r,fils:o,ch:c,all:[s,r,o,c]}}bn.pret=!0}function kS(i,e){i.updateMatrixWorld(!0);let t={};e.s.traverse(l=>{l.isBone&&(t[l.name.replace(/[_ ]/g,"")]=l)});let n=new kt,s=new kt,r=new kt,a=new I,o=new I,c=(l,u,h,d,f)=>{let p=t[l],b=t[u];!p||!b||(p.updateWorldMatrix(!0,!1),b.updateWorldMatrix(!0,!1),a.setFromMatrixPosition(p.matrixWorld),o.setFromMatrixPosition(b.matrixWorld).sub(a).normalize(),n.setFromUnitVectors(o,new I(h,d,f).normalize()),p.getWorldQuaternion(s),s.premultiply(n),p.parent.getWorldQuaternion(r).invert(),p.quaternion.copy(s.premultiply(r)))};for(let l of[1,-1]){let u=l>0?"L":"R";c("Bip01"+u+"Thigh","Bip01"+u+"Calf",l*.12,-.18,1),c("Bip01"+u+"Calf","Bip01"+u+"Foot",0,-1,.12),c("Bip01"+u+"Foot","Bip01"+u+"Toe0",0,-.15,1),c("Bip01"+u+"UpperArm","Bip01"+u+"Forearm",l*.25,-.8,.42),c("Bip01"+u+"Forearm","Bip01"+u+"Hand",-l*.25,.12,.9)}e.mx.stopAllAction}var Li=new I,Us=new I;function u0(i,e,t,n,s,r){let a=i.ch;a.pt(i.s+n,Li),a.pt(i.s+n+r,Us);let o=te.p.x,c=te.p.z,l=Se.au?2.2:0,u=!1;for(let d of[Li,Us])Math.hypot(d.x-o,d.z-c)<r*.55+1.2+l&&(u=!0);if(Se.o&&!Se.au)for(let d of[Li,Us])Math.hypot(d.x-Se.x,d.z-Se.z)<3&&(u=!0);i.v+=st((u?0:t)-i.v,-6*e,1.4*e),u?(i.n=(i.n||0)+e,i.n>2.2&&i.n<9&&(i.n=20,xt==="libre"&&(Pt(330,.35,.1,"sawtooth"),Pt(415,.35,.08,"sawtooth")))):i.n=0,i.s+=i.v*e,a.pt(i.s+n,Li),a.pt(i.s-s,Us);let h=Math.atan2(Li.x-Us.x,Li.z-Us.z);return a.pt(i.s,Li),i.g.position.set(Li.x,Ke,Li.z),i.g.rotation.y=h,h}function GS(i){if(!bn.pret)return;bn.t+=i;let e=bn.t,t=xt==="mission",n=document.body.classList.contains("sombre"),s=t?yt.position.x:te.p.x,r=t?yt.position.z:te.p.z;for(let a of bn.gens){let o=Math.hypot(a.e.position.x-s,a.e.position.z-r);a.e.visible=!n&&o<(t?45:72)&&!(t&&o<7);let c=o<26;a.om!==c&&(a.om=c,a.s.traverse(l=>{l.isMesh&&(l.castShadow=c)})),a.e.visible&&o<46&&(o>24?(a.acc=(a.acc||0)+i,a.acc>.066&&(a.mx.update(a.acc),a.acc=0)):a.mx.update(i)),!a.ronde&&!a.a.travail&&o<3.2&&!t?a.e.rotation.y+=on(a.e.rotation.y,Math.atan2(s-a.x,r-a.z))*Math.min(1,i*3):!a.ronde&&!a.a.travail&&(a.e.rotation.y+=on(a.e.rotation.y,a.cap)*Math.min(1,i*2))}{let a=bn.ronde,o=a.ronde;if(o.p>0){o.p-=i;let c=jn(0,.5,Math.min(o.p,4-o.p));a.a.regarde.setEffectiveWeight(c),a.a.marche.setEffectiveWeight(1-c),o.p<=0&&(o.s*=-1),a.e.rotation.y+=on(a.e.rotation.y,o.s>0?0:Math.PI)*Math.min(1,i*.01)}else{let c=Math.hypot(a.e.position.x-te.p.x,a.e.position.z+o.s*1.1-te.p.z)<1.1&&!t;a.a.marche.setEffectiveWeight(1),a.a.regarde.setEffectiveWeight(0),a.a.marche.timeScale=c?0:1.05,a.e.rotation.y+=on(a.e.rotation.y,o.s>0?0:Math.PI)*Math.min(1,i*5),c||(a.e.position.z+=o.s*1.12*i,(o.s>0&&a.e.position.z>o.z1||o.s<0&&a.e.position.z<o.z0)&&(o.p=4))}}if(bn.fen.g.visible=bn.cam.g.visible=!n,!t||!n){let a=bn.fen,o=u0(a,t?0:i,2.6,.62,.8,2.6),c=Math.sin(o),l=Math.cos(o),u=a.g.position.x,h=a.g.position.z;a.obs[0][0]=u+c*1.1,a.obs[0][1]=h+l*1.1,a.obs[1][0]=u-c*.5,a.obs[1][1]=h-l*.5,a.ca.position.y=.1+.02*Math.sin(e*9)*Math.min(1,a.v),a.ca.visible=Math.floor(a.s/a.ch.L)%2===0;let d=bn.cam,f=u0(d,t?0:i,5.6,1.8,7,6),p=Math.sin(f),b=Math.cos(f);for(let m=0;m<4;m++)d.obs[m][0]=d.g.position.x+p*(3.4-m*3.4),d.obs[m][1]=d.g.position.z+b*(3.4-m*3.4)}{let a=bn.grue,o=!t;for(let c of a.all)c.visible=o;if(o){let l=e%32,u=(T,S)=>jn(T,S,l),h=Ke+24,d=Ke+.02,f=8.5+fo+2*fo,p=-14,b,m=l>5&&l<17.6;l<9?b=l<4.6?h+(d-h)*u(.4,4.4):d+(h-d)*u(5.4,9):l<20?(p=-14+(Pn(3)+14)*u(8.6,13.6),b=l<17.4?h+(f-h)*u(13.8,17):f+(h-f)*u(17.8,20)):(p=Pn(3)+(-14-Pn(3))*u(20,26),b=h);let g=Math.floor(e/32);a.nb!==g&&(a.nb=g,a.ct.children.forEach(T=>{T.material.color&&T.material.map})),a.ct.visible=l<17.6;let v=Math.sin(e*1.5)*.1*jn(9,10,l)*(1-jn(15.5,17,l));a.ct.position.set(m?p+v:-14,m?b:d,gn),a.pal.position.set(p+v,b+2.62,gn),a.ch.position.set(p,Ke+33.6,gn);let _=Ke+33.1,M=b+4.27;for(let T of a.fils.children){let[S,x]=T.userData;Li.set(p+S,_,gn+x),Us.set(p+v+S,M,gn+x);let w=Li.clone().sub(Us);T.scale.y=w.length(),T.position.copy(Li).add(Us).multiplyScalar(.5),T.quaternion.setFromUnitVectors(new I(0,1,0),w.normalize())}a.dessous=Math.hypot(te.p.x+14,(te.p.z-gn)*.45)<2.2&&b<Ke+6}}}function sp(i){Kn.value+=i;let e=Kn.value;for(let t of Vc){let n=Math.hypot(t.x-te.p.x,t.z-te.p.z);xt!=="mission"&&n<22&&t.m.mx.update(i);let s=n<3?Math.atan2(te.p.x-t.x,te.p.z-t.z):t.cap;t.m.o.rotation.y+=on(t.m.o.rotation.y,s)*Math.min(1,i*3)}if(Je?Je.fini||(Je.tuto||(Je.reste-=i),Je.pas(i),Je&&!Je.fini&&(R0(),Je.reste<=0&&(Je.depart?Je.depart():(bt("C\u2019est l\u2019heure !"),qr())))):xt==="fete"?cS(i):Se.au?BS(xt==="libre"?i:0):lS(xt==="libre"?i:Math.min(i,.02)),Se.o&&(ES(i),TS(i)),GS(i),iS(e),_0(te.p.x,te.p.z,i),sS(Je?yt.position.x:te.p.x,Ke-(Je&&document.body.classList.contains("sombre")?90:0),Je?yt.position.z:te.p.z),kn.get("cam")&&!Je){let t=kn.get("cam").split(",").map(Number);yt.position.set(t[0],t[1],t[2]),yt.lookAt(t[3],t[4],t[5]),t[6]&&(yt.fov=t[6],yt.updateProjectionMatrix()),gs(+(kn.get("ox")||0),+(kn.get("oz")||0))}for(let t of y0){let n=t.geometry.boundingSphere,s=Math.hypot(n.center.x-yt.position.x,n.center.z-yt.position.z)-n.radius;t.visible=s<150,t.castShadow=s<45}ze.userData.ciel.position.copy(yt.position),Je||uS()}var G0=0,VS=0,HS=()=>{G0=performance.now(),document.body.classList.remove("calme");let i=le("rappel");i&&(i.hidden=!0)};for(let i of["pointerdown","pointermove"])addEventListener(i,HS,{passive:!0,capture:!0});function Dc(i){let e=(i-Math.max(G0,Dc.m||0))/1e3;if(Dc.q!==xt){Dc.q=xt,Dc.m=i;return}if(document.body.classList.toggle("calme",xt==="libre"&&!Se.au&&e>6&&e<20),xt==="libre"&&!Se.au&&e>20&&e<20.1&&(le("aide").textContent="Glisse \xE0 gauche pour marcher, touche \xAB Embauche \xBB pour travailler",le("aide").style.opacity=1),xt==="mission"&&Je&&!Je.tuto&&e>7&&le("rappel").hidden){let t=le("consigne");if(t&&!t.hidden)return;let n=Je.poste.regles,s=Je.voir&&Je.voir().phase||"";le("rappel").textContent=s==="serre"?n[1]:s==="accroche"?n[0]:s==="sangle"?n[3]:n[VS++%Math.min(n.length,Je.poste.id==="verrous"?1:2)],le("rappel").hidden=!1}}var h0=0;var V0=!1;function H0(i){if(requestAnimationFrame(H0),V0)return;let e=Math.min(.05,(i-h0)/1e3||.016);h0=i,sp(e),tp(),Dc(i),eS(e)}window.__jeu={TOUR:fs,PLOTS:ip,EQ:bn,ROULE:Se,monter:k0,descendre:yh,garer:F0,embauche:cr,classement:gh,grades:A0,promo:(i,e)=>E0(or[i],oo[e]),niv:(i,e="roro")=>{In[e]=i},J:te,V:it,cam:yt,S:ze,R:zn,pas:sp,rendre:tp,stop:i=>{V0=i},get mode(){return xt},get M(){return Je},lancer:i=>{zs(),uo(or[i])},finir:()=>qr(),B:vn};(async()=>{let[i,e]=await Promise.all([X1(),(async()=>(await Promise.race([vn.pret,new Promise(r=>setTimeout(r,4e3))]),J1(ms(Bs().etoiles)[3])))()]),[t,n]=i;rr=t.obst,_0=e0(ze,Et,t.lampes,!0),Gc=t.murs;for(let r in n){if(r.startsWith("o:")){let[,c,l]=r.split(":");(ho[c]=ho[c]||{})[l]=n[r];continue}let a=r==="peint"||r==="marques",o=j1(n[r],Rn[r.replace("2","")],r.endsWith("2")||r==="dore"?2e3:30);o.traverse(c=>{c.isMesh&&(c.receiveShadow=r!=="lampe",c.castShadow=r!=="lampe"&&r!=="verre"&&!a,a&&(c.renderOrder=r==="marques"?2:1),(r==="lisse"||r==="verre"||r==="bois")&&y0.push(c),(r==="peint"||r==="verre")&&c.layers.set(1),r==="feuilles"&&(c.customDepthMaterial=new Ia({depthPacking:Fd,map:Rn.feuilles.map,alphaTest:.42,side:Bt})))}),ze.add(o)}Mt=e,e.act.joie.setEffectiveWeight(0);for(let r of["repos","marche","course","travail"])e.act[r].play(),e.act[r].setEffectiveWeight(r==="repos"?1:0);vS().calme(),F0(),Uc=tn("rampe"),Uc.position.set(48,2.45,49.9),ze.add(Uc);let s=["#b9c0c6","#1d2a3a","#f1f0ea","#8c1f22","#2d5f86","#3c4a43","#c9862e"];[0,2,1,3,0,2,4,1,0,2,4,1,2,0].forEach((r,a)=>{let o=tn("auto"+r,null,r===4?"#f1f0ea":s[a*5%7]);o.position.set(-18.7+a*2.6+(a>9?26.3:0),Ke,r===4?67.4:67.8),o.rotation.y=Math.PI,ze.add(o),Gc.push([o.position.x-.95,o.position.x+.95,65.2,70.4])});for(let r of or){let a=document.createElement("button");a.className="repere",a.innerHTML=`<b>${r.mission}</b><span></span>`,a.onclick=()=>_h(r),le("reperes").appendChild(a),r.el=a}K1(256,256),nS(),hh(),addEventListener("resize",hh),so(),await Os.etape("D\xE9d\xE9 enfile son gilet",.95),await Promise.race([q1,new Promise(r=>setTimeout(r,15e3))]),await Os.dernier("On l\xE2che les amarres"),sp(.001),tp(),Os.fini(),le("voile").style.opacity=0,le("panne").hidden=!0,requestAnimationFrame(H0),!Bs().shifts&&!kn.has("x")&&fS(),setTimeout(()=>le("lieu").classList.add("on"),400),setTimeout(()=>le("lieu").classList.remove("on"),3800),setTimeout(()=>le("aide").style.opacity=0,9e3);for(let r of or)try{let a={body:ji({map:Ni(r.chef+"_body"),roughness:.85}),head:ji({map:Ni(r.chef+"_head"),roughness:.7}),helmet:ji({map:Ni(r.chef+"_helmet"),roughness:.4})};r.chef==="idriss"&&(a.tools=ji({map:Ni("idriss_tools"),roughness:.8}));let o=await g0(r.chef,a);o.act.parle.play(),o.act.parle.time=2,o.mx.update(0),o.o.position.set(r.x,Ke,r.z),o.o.rotation.y=r.cap,Vc.push({x:r.x,z:r.z,cap:r.cap,m:o,poste:r}),rr.push([r.x,r.z,.3])}catch(a){console.warn(r.chef,a)}window.__pret=1,setTimeout(()=>zS().catch(r=>console.warn("\xE9quipe",r)),400)})().catch(i=>{console.error(i),Os.panne()});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
