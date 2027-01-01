var gu=0,Rc=1,xu=2;var ki=1,_u=2,Ss=3,Ai=0,zt=1,Vt=2,ai=0,bs=1,cr=2,Cc=3,Ic=4,vu=5;var Vi=100,yu=101,Mu=102,Su=103,bu=104,wu=200,Au=201,Tu=202,Eu=203,Pc=204,Lc=205,Ru=206,Cu=207,Iu=208,Pu=209,Lu=210,Du=211,Nu=212,Uu=213,Fu=214,oa=0,ca=1,la=2,hs=3,ua=4,ha=5,da=6,fa=7,Wa=0,Ou=1,Bu=2,Wn=0,Dc=1,Nc=2,Uc=3,Fc=4,Oc=5,lr=6,Bc=7;var zc=300,oi=301,Ti=302,ur=303,hr=304,qt=1e3,yn=1001,tn=1002,Lt=1003,Xa=1004;var Gc=1005;var Ut=1006,zu=1007;var ci=1008;var Zt=1009,kc=1010,Vc=1011,ws=1012,qa=1013,Dn=1014,un=1015,gn=1016,Ya=1017,Za=1018,Hi=1020,Hc=35902,Wc=35899,Xc=1021,qc=1022,xn=1023,zn=1026,Xn=1027,As=1028,Ka=1029,Ei=1030,Ja=1031;var $a=1033,dr=33776,fr=33777,pr=33778,mr=33779,Qa=35840,ja=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,gr=37490,oo=37491,co=37808,lo=37809,uo=37810,ho=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,_o=37817,vo=37818,yo=37819,Mo=37820,So=37821,bo=36492,wo=36494,Ao=36495,To=36283,Eo=36284,xr=36285,Ro=36286;var qs=2300,pa=2301,sa=2302,Mc=2303,Sc=2400,bc=2401,wc=2402;var Gu=3200;var _r=0,ku=1,Ft="",Ct="srgb",Ys="srgb-linear",Zs="linear",xt="srgb";var ra=7680;var Vu=519,Hu=512,Wu=513,Xu=514,Yc=515,qu=516,Yu=517,Zc=518,Kc=519,Zu=35044;var Jc="300 es",Mn=2e3,ds=2001;function dd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fd.Float16Array=Float16Array);function pd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ku(){let i=fs("canvas");return i.style.display="block",i}var Bl={},ps=null;function $c(...i){let e="THREE."+i.shift();ps?ps("log",e,...i):console.log(e,...i)}function Ju(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=Ju(i);let e="THREE."+i.shift();if(ps)ps("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function et(...i){i=Ju(i);let e="THREE."+i.shift();if(ps)ps("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Bn(...i){let e=i.join(" ");e in Bl||(Bl[e]=!0,je(...i))}function $u(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Qu={[oa]:oa,[la]:da,[ua]:ua,[hs]:ha,[ca]:ca,[da]:la,[fa]:fa,[ha]:hs},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zo=Math.PI/180,ma=180/Math.PI;function vr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[i&255]+jt[i>>8&255]+jt[i>>16&255]+jt[i>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function md(i,e){return(i%e+e)%e}function Ko(i,e,t){return(1-t)*i+t*e}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function xd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Qc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],b=r[a+3];if(f!==b||c!==h||l!==p||u!==x){let g=c*h+l*p+u*x+f*b;g<0&&(h=-h,p=-p,x=-x,b=-b,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),R=Math.sin(y);m=Math.sin(m*y)/R,o=Math.sin(o*y)/R,c=c*m+h*o,l=l*m+p*o,u=u*m+x*o,f=f*m+b*o}else{c=c*m+h*o,l=l*m+p*o,u=u*m+x*o,f=f*m+b*o;let y=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=y,l*=y,u*=y,f*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],f=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=o*x+u*f+c*p-l*h,e[t+1]=c*x+u*h+l*f-o*p,e[t+2]=l*x+u*p+o*h-c*f,e[t+3]=u*x-o*f-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),f=o(r/2),h=c(n/2),p=c(s/2),x=c(r/2);switch(a){case"XYZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"YXZ":this._x=h*u*f+l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"ZXY":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f-h*p*x;break;case"ZYX":this._x=h*u*f-l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f+h*p*x;break;case"YZX":this._x=h*u*f+l*p*x,this._y=l*p*f+h*u*x,this._z=l*u*x-h*p*f,this._w=l*u*f-h*p*x;break;case"XZY":this._x=h*u*f-l*p*x,this._y=l*p*f-h*u*x,this._z=l*u*x+h*p*f,this._w=l*u*f+h*p*x;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],f=t[10],h=n+o+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>f){let p=2*Math.sqrt(1+n-o-f);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>f){let p=2*Math.sqrt(1+o-n-f);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+f-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*u,this.y=n+c*u+o*l-r*f,this.z=s+c*f+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jo.copy(this).projectOnVector(e),this.sub(Jo)}reflect(e){return this.sub(Jo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jo=new H,zl=new Bt,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],f=n[7],h=n[2],p=n[5],x=n[8],b=s[0],g=s[3],m=s[6],y=s[1],R=s[4],M=s[7],E=s[2],w=s[5],d=s[8];return r[0]=a*b+o*y+c*E,r[3]=a*g+o*R+c*w,r[6]=a*m+o*M+c*d,r[1]=l*b+u*y+f*E,r[4]=l*g+u*R+f*w,r[7]=l*m+u*M+f*d,r[2]=h*b+p*y+x*E,r[5]=h*g+p*R+x*w,r[8]=h*m+p*M+x*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=u*a-o*l,h=o*c-u*r,p=l*r-a*c,x=t*f+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=f*b,e[1]=(s*l-u*n)*b,e[2]=(o*n-s*a)*b,e[3]=h*b,e[4]=(u*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=p*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Bn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($o.makeScale(e,t)),this}rotate(e){return Bn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($o.makeRotation(-e)),this}translate(e,t){return Bn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($o.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},$o=new it,Gl=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kl=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _d(){let i={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===xt&&(s.r=ti(s.r),s.g=ti(s.g),s.b=ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=us(s.r),s.g=us(s.g),s.b=us(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ft?Zs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ys]:{primaries:e,whitePoint:n,transfer:Zs,toXYZ:Gl,fromXYZ:kl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Gl,fromXYZ:kl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var ut=_d();function ti(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function us(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ki,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ki===void 0&&(Ki=fs("canvas")),Ki.width=e.width,Ki.height=e.height;let s=Ki.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ki}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ti(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ti(t[n]/255)*255):t[n]=ti(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},vd=0,ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var yd=0,jo=new H,nn=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=Ut,a=ci,o=xn,c=Zt,l=i.DEFAULT_ANISOTROPY,u=Ft){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=vr(),this.name="",this.source=new ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qt:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case tn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qt:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case tn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=zc;nn.DEFAULT_ANISOTROPY=1;var vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],f=c[8],h=c[1],p=c[5],x=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+b)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,M=(p+1)/2,E=(m+1)/2,w=(u+h)/4,d=(f+b)/4,S=(x+g)/4;return R>M&&R>E?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=d/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-x)*(g-x)+(f-b)*(f-b)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-x)/y,this.y=(f-b)/y,this.z=(h-u)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ms(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ln=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fi=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gs=class extends nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,f,h,p,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,f,h,p,x,b,g)}set(e,t,n,s,r,a,o,c,l,u,f,h,p,x,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=f,m[14]=h,m[3]=p,m[7]=x,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),a=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*f,x=o*u,b=o*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=p+x*l,t[5]=h-b*l,t[9]=-o*c,t[2]=b-h*l,t[6]=x+p*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,p=c*f,x=l*u,b=l*f;t[0]=h+b*o,t[4]=x*o-p,t[8]=a*l,t[1]=a*f,t[5]=a*u,t[9]=-o,t[2]=p*o-x,t[6]=b+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,p=c*f,x=l*u,b=l*f;t[0]=h-b*o,t[4]=-a*f,t[8]=x+p*o,t[1]=p+x*o,t[5]=a*u,t[9]=b-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,p=a*f,x=o*u,b=o*f;t[0]=c*u,t[4]=x*l-p,t[8]=h*l+b,t[1]=c*f,t[5]=b*l+h,t[9]=p*l-x,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,p=a*l,x=o*c,b=o*l;t[0]=c*u,t[4]=b-h*f,t[8]=x*f+p,t[1]=f,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*f+x,t[10]=h-b*f}else if(e.order==="XZY"){let h=a*c,p=a*l,x=o*c,b=o*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=h*f+b,t[5]=a*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=o*u,t[10]=b*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Md,e,Sd)}lookAt(e,t,n){let s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),fi.crossVectors(n,dn),fi.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),fi.crossVectors(n,dn)),fi.normalize(),Lr.crossVectors(dn,fi),s[0]=fi.x,s[4]=Lr.x,s[8]=dn.x,s[1]=fi.y,s[5]=Lr.y,s[9]=dn.y,s[2]=fi.z,s[6]=Lr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],f=n[5],h=n[9],p=n[13],x=n[2],b=n[6],g=n[10],m=n[14],y=n[3],R=n[7],M=n[11],E=n[15],w=s[0],d=s[4],S=s[8],I=s[12],T=s[1],k=s[5],Z=s[9],B=s[13],K=s[2],L=s[6],J=s[10],X=s[14],P=s[3],N=s[7],z=s[11],te=s[15];return r[0]=a*w+o*T+c*K+l*P,r[4]=a*d+o*k+c*L+l*N,r[8]=a*S+o*Z+c*J+l*z,r[12]=a*I+o*B+c*X+l*te,r[1]=u*w+f*T+h*K+p*P,r[5]=u*d+f*k+h*L+p*N,r[9]=u*S+f*Z+h*J+p*z,r[13]=u*I+f*B+h*X+p*te,r[2]=x*w+b*T+g*K+m*P,r[6]=x*d+b*k+g*L+m*N,r[10]=x*S+b*Z+g*J+m*z,r[14]=x*I+b*B+g*X+m*te,r[3]=y*w+R*T+M*K+E*P,r[7]=y*d+R*k+M*L+E*N,r[11]=y*S+R*Z+M*J+E*z,r[15]=y*I+R*B+M*X+E*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],f=e[6],h=e[10],p=e[14],x=e[3],b=e[7],g=e[11],m=e[15],y=c*p-l*h,R=o*p-l*f,M=o*h-c*f,E=a*p-l*u,w=a*h-c*u,d=a*f-o*u;return t*(b*y-g*R+m*M)-n*(x*y-g*E+m*w)+s*(x*R-b*E+m*d)-r*(x*M-b*w+g*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],f=e[9],h=e[10],p=e[11],x=e[12],b=e[13],g=e[14],m=e[15],y=t*o-n*a,R=t*c-s*a,M=t*l-r*a,E=n*c-s*o,w=n*l-r*o,d=s*l-r*c,S=u*b-f*x,I=u*g-h*x,T=u*m-p*x,k=f*g-h*b,Z=f*m-p*b,B=h*m-p*g,K=y*B-R*Z+M*k+E*T-w*I+d*S;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/K;return e[0]=(o*B-c*Z+l*k)*L,e[1]=(s*Z-n*B-r*k)*L,e[2]=(b*d-g*w+m*E)*L,e[3]=(h*w-f*d-p*E)*L,e[4]=(c*T-a*B-l*I)*L,e[5]=(t*B-s*T+r*I)*L,e[6]=(g*M-x*d-m*R)*L,e[7]=(u*d-h*M+p*R)*L,e[8]=(a*Z-o*T+l*S)*L,e[9]=(n*T-t*Z-r*S)*L,e[10]=(x*w-b*M+m*y)*L,e[11]=(f*M-u*w-p*y)*L,e[12]=(o*I-a*k-c*S)*L,e[13]=(t*k-n*I+s*S)*L,e[14]=(b*R-x*E-g*y)*L,e[15]=(u*E-f*R+h*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,f=o+o,h=r*l,p=r*u,x=r*f,b=a*u,g=a*f,m=o*f,y=c*l,R=c*u,M=c*f,E=n.x,w=n.y,d=n.z;return s[0]=(1-(b+m))*E,s[1]=(p+M)*E,s[2]=(x-R)*E,s[3]=0,s[4]=(p-M)*w,s[5]=(1-(h+m))*w,s[6]=(g+y)*w,s[7]=0,s[8]=(x+R)*d,s[9]=(g-y)*d,s[10]=(1-(h+b))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ji.set(s[0],s[1],s[2]).length(),o=Ji.set(s[4],s[5],s[6]).length(),c=Ji.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let l=1/a,u=1/o,f=1/c;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,t.setFromRotationMatrix(Rn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Mn,c=!1){let l=this.elements,u=2*r/(t-e),f=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),x,b;if(c)x=r/(a-r),b=a*r/(a-r);else if(o===Mn)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ds)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mn,c=!1){let l=this.elements,u=2/(t-e),f=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),x,b;if(c)x=1/(a-r),b=a/(a-r);else if(o===Mn)x=-2/(a-r),b=-(a+r)/(a-r);else if(o===ds)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ji=new H,Rn=new dt,Md=new H(0,0,0),Sd=new H(1,1,1),fi=new H,Lr=new H,dn=new H,Vl=new dt,Hl=new Bt,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],f=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Vl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Vl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},bd=0,Wl=new H,$i=new Bt,Kn=new dt,Dr=new H,Bs=new H,wd=new H,Ad=new Bt,Xl=new H(1,0,0),ql=new H(0,1,0),Yl=new H(0,0,1),Zl={type:"added"},Td={type:"removed"},Qi={type:"childadded",child:null},ec={type:"childremoved",child:null},tc=!0,nc=!0,pn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new kn,n=new Bt,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dt},normalMatrix:{value:new it}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=tc,this.matrixWorldAutoUpdate=nc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.multiply($i),this}rotateOnWorldAxis(e,t){return $i.setFromAxisAngle(e,t),this.quaternion.premultiply($i),this}rotateX(e){return this.rotateOnAxis(Xl,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(Yl,e)}translateOnAxis(e,t){return Wl.copy(e).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xl,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(Yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(Bs,Dr,this.up):Kn.lookAt(Dr,Bs,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),$i.setFromRotationMatrix(Kn),this.quaternion.premultiply($i.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zl),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null):et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Td),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zl),Qi.child=e,this.dispatchEvent(Qi),Qi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,wd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Ad,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Bn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nc=e}};pn.DEFAULT_UP=new H(0,1,0);var Nt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ed={type:"move"},xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ed)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Pi={h:0,s:0,l:0};function ic(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ut.workingColorSpace){if(e=md(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ic(a,r,e+1/3),this.g=ic(a,r,e),this.b=ic(a,r,e-1/3)}return ut.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=ju[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ut.workingToColorSpace(en.copy(this),e),Math.round(ot(en.r*255,0,255))*65536+Math.round(ot(en.g*255,0,255))*256+Math.round(ot(en.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.workingToColorSpace(en.copy(this),t);let n=en.r,s=en.g,r=en.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=u<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.workingToColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=Ct){ut.workingToColorSpace(en.copy(this),e);let t=en.r,n=en.g,s=en.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Pi),Cn.s===0&&(Cn.h=Pi.h),Pi.s===0&&(Pi.h=Cn.h);let n=Ko(Cn.h,Pi.h,t),s=Ko(Cn.s,Pi.s,t),r=Ko(Cn.l,Pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},en=new He;He.NAMES=ju;var Js=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ni=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new H,Jn=new H,sc=new H,$n=new H,ji=new H,es=new H,Kl=new H,rc=new H,ac=new H,oc=new H,cc=new vt,lc=new vt,uc=new vt,$s=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),Jn.subVectors(n,t),sc.subVectors(e,t);let a=In.dot(In),o=In.dot(Jn),c=In.dot(sc),l=Jn.dot(Jn),u=Jn.dot(sc),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,p=(l*c-o*u)*h,x=(a*u-o*c)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(a,$n.y),c.addScaledVector(o,$n.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return cc.setScalar(0),lc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(e,t),lc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cc,r.x),a.addScaledVector(lc,r.y),a.addScaledVector(uc,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),Jn.subVectors(e,t),In.cross(Jn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),In.cross(Jn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ji.subVectors(s,n),es.subVectors(r,n),rc.subVectors(e,n);let c=ji.dot(rc),l=es.dot(rc);if(c<=0&&l<=0)return t.copy(n);ac.subVectors(e,s);let u=ji.dot(ac),f=es.dot(ac);if(u>=0&&f<=u)return t.copy(s);let h=c*f-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(ji,a);oc.subVectors(e,r);let p=ji.dot(oc),x=es.dot(oc);if(x>=0&&p<=x)return t.copy(r);let b=p*l-c*x;if(b<=0&&l>=0&&x<=0)return o=l/(l-x),t.copy(n).addScaledVector(es,o);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return Kl.subVectors(r,s),o=(f-u)/(f-u+(p-x)),t.copy(s).addScaledVector(Kl,o);let m=1/(g+b+h);return a=b*m,o=h*m,t.copy(n).addScaledVector(ji,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(zs),Ur.subVectors(this.max,zs),ts.subVectors(e.a,zs),ns.subVectors(e.b,zs),is.subVectors(e.c,zs),!hc(Rd,ts,ns,is,Ur)))return!1;pi.subVectors(ns,ts),mi.subVectors(is,ns),Li.subVectors(ts,is);let t=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Li.z,Li.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Li.z,0,-Li.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Li.y,Li.x,0];return hc(t,ts,ns,is,Ur)?(Fr.crossVectors(pi,mi),t=[Fr.x,Fr.y,Fr.z],hc(t,ts,ns,is,Ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qn=[new H,new H,new H,new H,new H,new H,new H,new H],Pn=new H,Nr=new Vn,ts=new H,ns=new H,is=new H,pi=new H,mi=new H,Li=new H,zs=new H,Ur=new H,Fr=new H,Di=new H,Rd=[1,0,0,0,1,0,0,0,1];function hc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Di.fromArray(i,r);let o=s.x*Math.abs(Di.x)+s.y*Math.abs(Di.y)+s.z*Math.abs(Di.z),c=e.dot(Di),l=t.dot(Di),u=n.dot(Di);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Ot=new H,Or=new Be,Cd=0,nt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=e!==void 0?Qc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Or.fromBufferAttribute(this,t),Or.applyMatrix3(e),this.setXY(t,Or.x,Or.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):gd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):xd(e,this.array)}};var _s=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var vs=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Mt=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Id=new Vn,Gs=new H,dc=new H,xi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gs.subVectors(e,this.center);let t=Gs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(dc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gs.copy(e.center).add(dc)),this.expandByPoint(Gs.copy(e.center).sub(dc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Pd=0,vn=new dt,fc=new pn,ss=new H,fn=new Vn,ks=new Vn,Fn=new H,Br=new H,zr=new H,pt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?vs:_s)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vn.makeRotationFromQuaternion(e),this.applyMatrix4(vn),this}rotateX(e){return vn.makeRotationX(e),this.applyMatrix4(vn),this}rotateY(e){return vn.makeRotationY(e),this.applyMatrix4(vn),this}rotateZ(e){return vn.makeRotationZ(e),this.applyMatrix4(vn),this}translate(e,t,n){return vn.makeTranslation(e,t,n),this.applyMatrix4(vn),this}scale(e,t,n){return vn.makeScale(e,t,n),this.applyMatrix4(vn),this}lookAt(e){return fc.lookAt(e),fc.updateMatrix(),this.applyMatrix4(fc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Mt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,fn.min),zr.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Br.addVectors(fn.min,ks.min),zr.addVectors(fn.max,ks.max),fn.expandByPoint(Br),fn.expandByPoint(zr)):(fn.expandByPoint(ks.min),fn.expandByPoint(ks.max))}fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Fn.fromBufferAttribute(o,l),c&&(ss.fromBufferAttribute(e,l),Fn.add(ss)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new H,c[I]=new H;let u=new H,f=new H,h=new H,p=new Be,x=new Be,b=new Be,g=new H,m=new H;function y(I,T,k){l[I]=l[T]=l[k]=1,u.fromBufferAttribute(n,I),f.fromBufferAttribute(n,T),h.fromBufferAttribute(n,k),p.fromBufferAttribute(r,I),x.fromBufferAttribute(r,T),b.fromBufferAttribute(r,k),f.sub(u),h.sub(u),x.sub(p),b.sub(p);let Z=1/(x.x*b.y-b.x*x.y);isFinite(Z)&&(g.copy(f).multiplyScalar(b.y).addScaledVector(h,-x.y).multiplyScalar(Z),m.copy(h).multiplyScalar(x.x).addScaledVector(f,-b.x).multiplyScalar(Z),o[I].add(g),o[T].add(g),o[k].add(g),c[I].add(m),c[T].add(m),c[k].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let I=0,T=R.length;I<T;++I){let k=R[I],Z=k.start,B=k.count;for(let K=Z,L=Math.min(e.count,Z+B);K<L;K+=3)y(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let M=new H,E=new H,w=new H,d=new H;function S(I){w.fromBufferAttribute(s,I),d.copy(w);let T=o[I];M.copy(T),M.sub(w.multiplyScalar(w.dot(T))).normalize(),M.lengthSq()===0&&(Math.abs(d.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(d,M).normalize()),E.crossVectors(d,T);let Z=E.dot(c[I])<0?-1:1;a.setXYZW(I,M.x,M.y,M.z,Z)}for(let I=0,T=n.count;I<T;++I)l[I]&&S(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new H,r=new H,a=new H,o=new H,c=new H,l=new H,u=new H,f=new H;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,f=o.normalized,h=new l.constructor(c.length*u),p=0,x=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?p=c[b]*o.data.stride+o.offset:p=c[b]*u;for(let m=0;m<u;m++)h[x++]=l[p++]}return new nt(h,u,f)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,f=l.length;u<f;u++){let h=l[u],p=e(h,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,h=l.length;f<h;f++){let p=l[f];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],f=r[l];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var pc=new H,Ld=new H,Dd=new it,Ln=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=pc.subVectors(n,t).cross(Ld.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(pc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Dd.getNormalMatrix(e),s=this.coplanarPoint(pc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Nd=0,ii=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=bs,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pc,this.blendDst=Lc,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var jn=new H,mc=new H,Gr=new H,kr=new H,_a=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mc.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),o=kr.dot(this.direction),c=-kr.dot(Gr),l=kr.lengthSq(),u=Math.abs(1-a*a),f,h,p,x;if(u>0)if(f=a*c-o,h=a*o-c,x=r*u,f>=0)if(h>=-x)if(h<=x){let b=1/u;f*=b,h*=b,p=f*(f+a*h+2*o)+h*(a*f+h+2*c)+l}else h=r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;else h<=-x?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l):h<=x?(f=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+h*(h+2*c)+l);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),p=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mc).addScaledVector(Gr,h),p}intersectSphere(e,t){if(e.radius<0)return null;jn.subVectors(e.center,this.origin);let n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(o=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,f=e.x-a.x,h=e.y-a.y,p=e.z-a.z,x=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,y=n.y-a.y,R=n.z-a.z,M=Math.abs(c),E=Math.abs(l),w=Math.abs(u),d,S,I,T,k,Z,B,K,L,J,X,P;if(M>=E&&M>=w?(I=c,Z=f,L=x,P=m,c>=0?(d=l,S=u,T=h,k=p,B=b,K=g,J=y,X=R):(d=u,S=l,T=p,k=h,B=g,K=b,J=R,X=y)):E>=w?(I=l,Z=h,L=b,P=y,l>=0?(d=u,S=c,T=p,k=f,B=g,K=x,J=R,X=m):(d=c,S=u,T=f,k=p,B=x,K=g,J=m,X=R)):(I=u,Z=p,L=g,P=R,u>=0?(d=c,S=l,T=f,k=h,B=x,K=b,J=m,X=y):(d=l,S=c,T=h,k=f,B=b,K=x,J=y,X=m)),I===0)return null;let N=d/I,z=S/I,te=1/I,ne=T-N*Z,ge=k-z*Z,F=B-N*L,U=K-z*L,ee=J-N*P,C=X-z*P,D=ee*U-C*F,q=ne*C-ge*ee,Y=F*ge-U*ne;if(s){if(D<0||q<0||Y<0)return null}else if((D<0||q<0||Y<0)&&(D>0||q>0||Y>0))return null;let j=D+q+Y;if(j===0)return null;let ie=te*(D*Z+q*L+Y*P);return(j>0?ie<0:ie>0)?null:this.at(ie/j,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Jl=new dt,Ni=new _a,Vr=new xi,$l=new H,Hr=new H,Wr=new H,Xr=new H,Ql=new H,jl=new H,eu=new H,qr=new Be,Yr=new Be,Zr=new Be,gc=new vt,Kr=new vt,tu=new H,Jr=new H,Ke=class extends pn{constructor(e=new pt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Kr.setScalar(0);for(let l=0,u=a.length;l<u;l++){let f=c[l];f!==0&&(gc.fromBufferAttribute(a[l],t),o?Kr.addScaledVector(gc,f):Kr.addScaledVector(gc.sub(n),f))}n.add(Kr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!(Vr.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Vr,$l)===null||Ni.origin.distanceToSquared($l)>(e.far-e.near)**2))&&(Jl.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],m=a[g.materialIndex],y=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,E=R;M<E;M+=3){let w=o.getX(M),d=o.getX(M+1),S=o.getX(M+2);s=$r(this,m,e,n,l,u,f,w,d,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=x,m=b;g<m;g+=3){let y=o.getX(g),R=o.getX(g+1),M=o.getX(g+2);s=$r(this,a,e,n,l,u,f,y,R,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],m=a[g.materialIndex],y=Math.max(g.start,p.start),R=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=y,E=R;M<E;M+=3){let w=M,d=M+1,S=M+2;s=$r(this,m,e,n,l,u,f,w,d,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let g=x,m=b;g<m;g+=3){let y=g,R=g+1,M=g+2;s=$r(this,a,e,n,l,u,f,y,R,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Ud(i,e,t,n,s,r,a,o){let c;if(e.side===zt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ai,o),c===null)return null;Jr.copy(o),Jr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function $r(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,Hr),i.getVertexAttribute("position",c,Wr),i.getVertexAttribute("position",l,Xr);let u=Ud(i,e,t,n,Hr,Wr,Xr,tu);if(u){let f=new H;$s.getBarycoord(tu,Hr,Wr,Xr,f),s&&(i.getVertexAttribute("uv",o,qr),i.getVertexAttribute("uv",c,Yr),i.getVertexAttribute("uv",l,Zr),u.uv=new Be().addScaledVector(qr,f.x).addScaledVector(Yr,f.y).addScaledVector(Zr,f.z)),r&&(i.getVertexAttribute("uv1",o,qr),i.getVertexAttribute("uv1",c,Yr),i.getVertexAttribute("uv1",l,Zr),u.uv1=new Be().addScaledVector(qr,f.x).addScaledVector(Yr,f.y).addScaledVector(Zr,f.z)),a&&(i.getVertexAttribute("normal",o,Ql),i.getVertexAttribute("normal",c,jl),i.getVertexAttribute("normal",l,eu),u.normal=new H().addScaledVector(Ql,f.x).addScaledVector(jl,f.y).addScaledVector(eu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new H,materialIndex:0};$s.getNormal(Hr,Wr,Xr,h.normal),u.face=h,u.barycoord=f}return u}var Qs=class extends nn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=Lt,u=Lt,f,h){super(null,a,o,c,l,u,s,r,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _i=class extends nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},rs=new dt,nu=new dt,Qr=[],iu=new Vn,Fd=new dt,Vs=new Ke,Hs=new xi,Oi=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _i(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),iu.copy(e.boundingBox).applyMatrix4(rs),this.boundingBox.union(iu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,rs),Hs.copy(e.boundingSphere).applyMatrix4(rs),this.boundingSphere.union(Hs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),e.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,rs),nu.multiplyMatrices(n,rs),Vs.matrixWorld=nu,Vs.raycast(e,Qr);for(let a=0,o=Qr.length;a<o;a++){let c=Qr[a];c.instanceId=r,c.object=this,t.push(c)}Qr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _i(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,As,un));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ui=new xi,Od=new Be(.5,.5),jr=new H,vi=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],f=r[5],h=r[6],p=r[7],x=r[8],b=r[9],g=r[10],m=r[11],y=r[12],R=r[13],M=r[14],E=r[15];if(s[0].setComponents(l-a,p-u,m-x,E-y).normalize(),s[1].setComponents(l+a,p+u,m+x,E+y).normalize(),s[2].setComponents(l+o,p+f,m+b,E+R).normalize(),s[3].setComponents(l-o,p-f,m-b,E-R).normalize(),n)s[4].setComponents(c,h,g,M).normalize(),s[5].setComponents(l-c,p-h,m-g,E-M).normalize();else if(s[4].setComponents(l-c,p-h,m-g,E-M).normalize(),t===Mn)s[5].setComponents(l+c,p+h,m+g,E+M).normalize();else if(t===ds)s[5].setComponents(c,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(e){Ui.center.set(0,0,0);let t=Od.distanceTo(e.center);return Ui.radius=.7071067811865476+t,Ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},su=new dt,va=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vi),n[s].setFromProjectionMatrix(su,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var js=class extends nn{constructor(e=[],t=oi,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends nn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ri=class extends nn{constructor(e,t,n=Dn,s,r,a,o=Lt,c=Lt,l,u=zn,f=1){if(u!==zn&&u!==Xn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},er=class extends ri{constructor(e,t=Dn,n=oi,s,r,a=Lt,o=Lt,c,l=zn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tr=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kt=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],f=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Mt(l,3)),this.setAttribute("normal",new Mt(u,3)),this.setAttribute("uv",new Mt(f,2));function x(b,g,m,y,R,M,E,w,d,S,I){let T=M/d,k=E/S,Z=M/2,B=E/2,K=w/2,L=d+1,J=S+1,X=0,P=0,N=new H;for(let z=0;z<J;z++){let te=z*k-B;for(let ne=0;ne<L;ne++){let ge=ne*T-Z;N[b]=ge*y,N[g]=te*R,N[m]=K,l.push(N.x,N.y,N.z),N[b]=0,N[g]=0,N[m]=w>0?1:-1,u.push(N.x,N.y,N.z),f.push(ne/d),f.push(1-z/S),X+=1}}for(let z=0;z<S;z++)for(let te=0;te<d;te++){let ne=h+te+L*z,ge=h+te+L*(z+1),F=h+(te+1)+L*(z+1),U=h+(te+1)+L*z;c.push(ne,ge,U),c.push(ge,F,U),P+=6}o.addGroup(p,P,I),p+=P,h+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var At=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],p=[],x=0,b=[],g=n/2,m=0;y(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function y(){let M=new H,E=new H,w=0,d=(t-e)/n;for(let S=0;S<=r;S++){let I=[],T=S/r,k=T*(t-e)+e;for(let Z=0;Z<=s;Z++){let B=Z/s,K=B*c+o,L=Math.sin(K),J=Math.cos(K);E.x=k*L,E.y=-T*n+g,E.z=k*J,f.push(E.x,E.y,E.z),M.set(L,d,J).normalize(),h.push(M.x,M.y,M.z),p.push(B,1-T),I.push(x++)}b.push(I)}for(let S=0;S<s;S++)for(let I=0;I<r;I++){let T=b[I][S],k=b[I+1][S],Z=b[I+1][S+1],B=b[I][S+1];(e>0||I!==0)&&(u.push(T,k,B),w+=3),(t>0||I!==r-1)&&(u.push(k,Z,B),w+=3)}l.addGroup(m,w,0),m+=w}function R(M){let E=x,w=new Be,d=new H,S=0,I=M===!0?e:t,T=M===!0?1:-1;for(let Z=1;Z<=s;Z++)f.push(0,g*T,0),h.push(0,T,0),p.push(.5,.5),x++;let k=x;for(let Z=0;Z<=s;Z++){let K=Z/s*c+o,L=Math.cos(K),J=Math.sin(K);d.x=I*J,d.y=g*T,d.z=I*L,f.push(d.x,d.y,d.z),h.push(0,T,0),w.x=L*.5+.5,w.y=J*.5*T+.5,p.push(w.x,w.y),x++}for(let Z=0;Z<s;Z++){let B=E+Z,K=k+Z;M===!0?u.push(K,K+1,B):u.push(K+1,K,B),S+=3}l.addGroup(m,S,M===!0?1:2),m+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ya=class i extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Mt(r,3)),this.setAttribute("normal",new Mt(r.slice(),3)),this.setAttribute("uv",new Mt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let R=new H,M=new H,E=new H;for(let w=0;w<t.length;w+=3)p(t[w+0],R),p(t[w+1],M),p(t[w+2],E),c(R,M,E,y)}function c(y,R,M,E){let w=E+1,d=[];for(let S=0;S<=w;S++){d[S]=[];let I=y.clone().lerp(M,S/w),T=R.clone().lerp(M,S/w),k=w-S;for(let Z=0;Z<=k;Z++)Z===0&&S===w?d[S][Z]=I:d[S][Z]=I.clone().lerp(T,Z/k)}for(let S=0;S<w;S++)for(let I=0;I<2*(w-S)-1;I++){let T=Math.floor(I/2);I%2===0?(h(d[S][T+1]),h(d[S+1][T]),h(d[S][T])):(h(d[S][T+1]),h(d[S+1][T+1]),h(d[S+1][T]))}}function l(y){let R=new H;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(y),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function u(){let y=new H;for(let R=0;R<r.length;R+=3){y.x=r[R+0],y.y=r[R+1],y.z=r[R+2];let M=g(y)/2/Math.PI+.5,E=m(y)/Math.PI+.5;a.push(M,1-E)}x(),f()}function f(){for(let y=0;y<a.length;y+=6){let R=a[y+0],M=a[y+2],E=a[y+4],w=Math.max(R,M,E),d=Math.min(R,M,E);w>.9&&d<.1&&(R<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function p(y,R){let M=y*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function x(){let y=new H,R=new H,M=new H,E=new H,w=new Be,d=new Be,S=new Be;for(let I=0,T=0;I<r.length;I+=9,T+=6){y.set(r[I+0],r[I+1],r[I+2]),R.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),w.set(a[T+0],a[T+1]),d.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),E.copy(y).add(R).add(M).divideScalar(3);let k=g(E);b(w,T+0,y,k),b(d,T+2,R,k),b(S,T+4,M,k)}}function b(y,R,M,E){E<0&&y.x===1&&(a[R]=y.x-1),M.x===0&&M.z===0&&(a[R]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Be:new H);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,c=new dt;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new H)}r[0]=new H,a[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*f+this.aX,l=h*f+p*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ma=class extends nr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,f){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+f)+(c-o)/f;h*=u,p*=u,s(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var ru=new H,au=new H,xc=new jc,_c=new jc,vc=new jc,Hn=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(au.subVectors(s[0],s[1]).add(s[0]),l=au);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(ru.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ru),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),p),b=Math.pow(f.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);b<1e-4&&(b=1),x<1e-4&&(x=b),g<1e-4&&(g=b),xc.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,b,g),_c.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,b,g),vc.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,b,g)}else this.curveType==="catmullrom"&&(xc.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),_c.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),vc.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(xc.calc(c),_c.calc(c),vc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ou(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function Bd(i,e){let t=1-i;return t*t*e}function zd(i,e){return 2*(1-i)*i*e}function Gd(i,e){return i*i*e}function Ws(i,e,t,n){return Bd(i,e)+zd(i,t)+Gd(i,n)}function kd(i,e){let t=1-i;return t*t*t*e}function Vd(i,e){let t=1-i;return 3*t*t*i*e}function Hd(i,e){return 3*(1-i)*i*i*e}function Wd(i,e){return i*i*i*e}function Xs(i,e,t,n,s){return kd(i,e)+Vd(i,t)+Hd(i,n)+Wd(i,s)}var Sa=class extends Sn{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Sn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y),Xs(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends Sn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Sn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Sn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ir=class extends Sn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Ws(e,s.x,r.x,a.x),Ws(e,s.y,r.y,a.y),Ws(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(ou(o,c.x,l.x,u.x,f.x),ou(o,c.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},Xd=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Hn,CubicBezierCurve:Sa,CubicBezierCurve3:ba,EllipseCurve:nr,LineCurve:wa,LineCurve3:Aa,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:ir,SplineCurve:Ea});var Bi=class i extends ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},sr=class i extends pt{constructor(e=[new Be(0,-.5),new Be(.5,0),new Be(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],u=1/t,f=new H,h=new Be,p=new H,x=new H,b=new H,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,b.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),c.push(p.x,p.y,p.z),b.copy(x)}for(let y=0;y<=t;y++){let R=n+y*u*s,M=Math.sin(R),E=Math.cos(R);for(let w=0;w<=e.length-1;w++){f.x=e[w].x*M,f.y=e[w].y,f.z=e[w].x*E,a.push(f.x,f.y,f.z),h.x=y/t,h.y=w/(e.length-1),o.push(h.x,h.y);let d=c[3*w+0]*M,S=c[3*w+1],I=c[3*w+0]*E;l.push(d,S,I)}}for(let y=0;y<t;y++)for(let R=0;R<e.length-1;R++){let M=R+y*e.length,E=M,w=M+e.length,d=M+e.length+1,S=M+1;r.push(E,w,S),r.push(d,S,w)}this.setIndex(r),this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var It=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,f=e/o,h=t/c,p=[],x=[],b=[],g=[];for(let m=0;m<u;m++){let y=m*h-a;for(let R=0;R<l;R++){let M=R*f-r;x.push(M,-y,0),b.push(0,0,1),g.push(R/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<o;y++){let R=y+l*m,M=y+l*(m+1),E=y+1+l*(m+1),w=y+1+l*m;p.push(R,M,w),p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(b,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var hn=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],f=new H,h=new H,p=[],x=[],b=[],g=[];for(let m=0;m<=n;m++){let y=[],R=m/n,M=a+R*o,E=e*Math.cos(M),w=Math.sqrt(e*e-E*E),d=0;m===0&&a===0?d=.5/t:m===n&&c===Math.PI&&(d=-.5/t);for(let S=0;S<=t;S++){let I=S/t,T=s+I*r;f.x=-w*Math.cos(T),f.y=E,f.z=w*Math.sin(T),x.push(f.x,f.y,f.z),h.copy(f).normalize(),b.push(h.x,h.y,h.z),g.push(I+d,1-R),y.push(l++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let R=u[m][y+1],M=u[m][y],E=u[m+1][y],w=u[m+1][y+1];(m!==0||a>0)&&p.push(R,M,w),(m!==n-1||c<Math.PI)&&p.push(M,E,w)}this.setIndex(p),this.setAttribute("position",new Mt(x,3)),this.setAttribute("normal",new Mt(b,3)),this.setAttribute("uv",new Mt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var zi=class i extends pt{constructor(e=new ir(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,c=new H,l=new Be,u=new H,f=[],h=[],p=[],x=[];b(),this.setIndex(x),this.setAttribute("position",new Mt(f,3)),this.setAttribute("normal",new Mt(h,3)),this.setAttribute("uv",new Mt(p,2));function b(){for(let R=0;R<t;R++)g(R);g(r===!1?t:0),y(),m()}function g(R){u=e.getPointAt(R/t,u);let M=a.normals[R],E=a.binormals[R];for(let w=0;w<=s;w++){let d=w/s*Math.PI*2,S=Math.sin(d),I=-Math.cos(d);c.x=I*M.x+S*E.x,c.y=I*M.y+S*E.y,c.z=I*M.z+S*E.z,c.normalize(),h.push(c.x,c.y,c.z),o.x=u.x+n*c.x,o.y=u.y+n*c.y,o.z=u.z+n*c.z,f.push(o.x,o.y,o.z)}}function m(){for(let R=1;R<=t;R++)for(let M=1;M<=s;M++){let E=(s+1)*(R-1)+(M-1),w=(s+1)*R+(M-1),d=(s+1)*R+M,S=(s+1)*(R-1)+M;x.push(E,w,S),x.push(w,d,S)}}function y(){for(let R=0;R<=t;R++)for(let M=0;M<=s;M++)l.x=R/t,l.y=M/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Xd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Wi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(cu(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(cu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function rn(i){let e={};for(let t=0;t<i.length;t++){let n=Wi(i[t]);for(let s in n)e[s]=n[s]}return e}function cu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function el(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}var eh={clone:Wi,merge:rn},Yd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yd,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wi(e.uniforms),this.uniformsGroups=qd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new He().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gt=class extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var yi=class extends ii{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_r,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ca=class extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function as(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Mi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends Mi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case bc:r=e,o=2*t-n;break;case wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bc:a=e,c=2*n-t;break;case wc:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),b=x*x,g=b*x,m=-h*g+2*h*b-h*x,y=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*x+1,R=(-1-p)*g+(1.5+p)*b+.5*x,M=p*g-p*b;for(let E=0;E!==o;++E)r[E]=m*a[u+E]+y*a[l+E]+R*a[c+E]+M*a[f+E];return r}},La=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),f=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*f+a[c+h]*u;return r}},Da=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends Mi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(s-t),b=1-x;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*x;return r}let h=o*2,p=e-1;for(let x=0;x!==o;++x){let b=a[l+x],g=a[c+x],m=p*h+x*2,y=f[m],R=f[m+1],M=e*h+x*2,E=u[M],w=u[M+1],d=Jd(n,t,y,E,s);r[x]=th(d,b,R,w,g)}return r}};function th(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Kd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=th(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Kd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case qs:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case Mc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qs;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return Mc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(lu(this.settings.inTangents,e),lu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(et("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){et("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){et("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&pd(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){et("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,h=f-n,p=f+n;for(let x=0;x!==n;++x){let b=t[f+x];if(b!==t[h+x]||b!==t[p+x]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[f+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=pa;var Si=class extends mn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=qs;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Fa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="number";var Oa=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)Bt.slerpFlat(r,0,a,l-o,a,l,c);return r}},rr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oa(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var bi=class extends mn{constructor(e,t,n){super(e,t,n)}};bi.prototype.ValueTypeName="string";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=qs;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Ba.prototype.ValueTypeName="vector";var aa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var za=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let p=l[f],x=l[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nh=new za,ys=class{constructor(e){this.manager=e!==void 0?e:nh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ys.DEFAULT_MATERIAL_NAME="__DEFAULT";var os=new WeakMap,Ga=class extends ys{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=aa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let f=os.get(a);f===void 0&&(f=[],os.set(a,f)),f.push({onLoad:t,onError:s})}return a}let o=fs("img");function c(){u(),t&&t(this);let f=os.get(this)||[];for(let h=0;h<f.length;h++){let p=f[h];p.onLoad&&p.onLoad(this)}os.delete(this),r.manager.itemEnd(e)}function l(f){u(),s&&s(f),aa.remove(`image:${e}`);let h=os.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(f)}os.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),aa.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Kt=class extends ys{constructor(e){super(e)}load(e,t,n,s){let r=new nn,a=new Ga(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ka=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var yc=new dt,du=new H,fu=new H,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Zt,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vi,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),fu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){yc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(yc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ds||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(yc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new H,na=new Bt,On=new H,ar=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,On.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ta,na,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},gi=new H,pu=new Be,mu=new Be,cn=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gi.x,gi.y).multiplyScalar(-e/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-e/gi.z)}getViewSize(e,t){return this.getViewBounds(e,pu,mu),t.subVectors(mu,pu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Gi=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ac=class extends Va{constructor(){super(new Gi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Ac}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var cs=-90,ls=1,Ms=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new cn(cs,ls,e,t);s.layers=this.layers,this.add(s);let r=new cn(cs,ls,e,t);r.layers=this.layers,this.add(r);let a=new cn(cs,ls,e,t);a.layers=this.layers,this.add(a);let o=new cn(cs,ls,e,t);o.layers=this.layers,this.add(o);let c=new cn(cs,ls,e,t);c.layers=this.layers,this.add(c);let l=new cn(cs,ls,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ha=class extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var tl="\\[\\]\\.:\\/",$d=new RegExp("["+tl+"]","g"),nl="[^"+tl+"]",Qd="[^"+tl.replace("\\.","")+"]",jd=/((?:WC+[\/:])*)/.source.replace("WC",nl),ef=/(WCOD+)?/.source.replace("WCOD",Qd),tf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl),nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl),sf=new RegExp("^"+jd+ef+tf+nf+"$"),rf=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"],Tc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($d,"")}static parseTrackName(e){let t=sf.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(n)||ia.includes(t.objectIndex)||ia.includes(s)||ia.includes(r)){et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;et("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Tc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yx=new Float32Array(1);var Ec=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ei=af();function af(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function of(i){Math.abs(i)>65504&&je("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),ei.floatView[0]=i;let e=ei.uint32View[0],t=e>>23&511;return ei.baseTable[t]+((e&8388607)>>ei.shiftTable[t])}function cf(i){let e=i>>10;return ei.uint32View[0]=ei.mantissaTable[ei.offsetTable[e]+(i&1023)]+ei.exponentTable[e],ei.floatView[0]}var wi=class{static toHalfFloat(e){return of(e)}static fromHalfFloat(e){return cf(e)}};function il(i,e,t,n){let s=lf(n);switch(t){case Xc:return i*e;case As:return i*e/s.components*s.byteLength;case Ka:return i*e/s.components*s.byteLength;case Ei:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case qc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case dr:case fr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case to:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case eo:return Math.max(i,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case gr:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bo:case wo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case To:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xr:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lf(i){switch(i){case Zt:case kc:return{byteLength:1,components:1};case ws:case Vc:case gn:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case Dn:case qa:case un:return{byteLength:4,components:1};case Hc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xf(i){let e=new WeakMap;function t(c,l){let u=c.array,f=c.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,f),c.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function n(c,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,c),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let p=0;for(let x=1;x<h.length;x++){let b=h[p],g=h[x];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++p,h[p]=g)}h.length=p+1;for(let x=0,b=h.length;x<b;x++){let g=h[x];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}var _f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vf=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tf=`#ifdef USE_BATCHING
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
#endif`,Ef=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Cf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,If=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,Lf=`#ifdef USE_BUMPMAP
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ff=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Of=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Hf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jf=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sp=`#ifdef USE_GRADIENTMAP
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
}`,rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lp=`#ifdef USE_ANISOTROPY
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
#endif`,up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pp=`PhysicalMaterial material;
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
#endif`,mp=`uniform sampler2D dfgLUT;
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
}`,gp=`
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
#endif`,xp=`#if defined( RE_IndirectDiffuse )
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ep=`#if defined( USE_POINTS_UV )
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
#endif`,Rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ip=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Lp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dp=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Fp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$p=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,nm=`float getShadowMask() {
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
}`,im=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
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
#endif`,rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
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
#endif`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ym=`uniform float backgroundBlurriness;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Tm=`#define DISTANCE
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cm=`uniform float scale;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Pm=`#include <common>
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,Um=`#define MATCAP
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
}`,Fm=`#define MATCAP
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
}`,Om=`#define NORMAL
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
}`,Bm=`#define NORMAL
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
}`,zm=`#define PHONG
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
}`,Gm=`#define PHONG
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
}`,km=`#define STANDARD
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
}`,Vm=`#define STANDARD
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
}`,Hm=`#define TOON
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
}`,Wm=`#define TOON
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
}`,Xm=`uniform float size;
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
}`,qm=`uniform vec3 diffuse;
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
}`,Ym=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:_f,alphahash_pars_fragment:vf,alphamap_fragment:yf,alphamap_pars_fragment:Mf,alphatest_fragment:Sf,alphatest_pars_fragment:bf,aomap_fragment:wf,aomap_pars_fragment:Af,batching_pars_vertex:Tf,batching_vertex:Ef,begin_vertex:Rf,beginnormal_vertex:Cf,bsdfs:If,iridescence_fragment:Pf,bumpmap_pars_fragment:Lf,clipping_planes_fragment:Df,clipping_planes_pars_fragment:Nf,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Ff,color_fragment:Of,color_pars_fragment:Bf,color_pars_vertex:zf,color_vertex:Gf,common:kf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Hf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:qf,colorspace_fragment:Yf,colorspace_pars_fragment:Zf,envmap_fragment:Kf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:$f,envmap_pars_vertex:Qf,envmap_physical_pars_fragment:lp,envmap_vertex:jf,fog_vertex:ep,fog_pars_vertex:tp,fog_fragment:np,fog_pars_fragment:ip,gradientmap_pars_fragment:sp,lightmap_pars_fragment:rp,lights_lambert_fragment:ap,lights_lambert_pars_fragment:op,lights_pars_begin:cp,lights_toon_fragment:up,lights_toon_pars_fragment:hp,lights_phong_fragment:dp,lights_phong_pars_fragment:fp,lights_physical_fragment:pp,lights_physical_pars_fragment:mp,lights_fragment_begin:gp,lights_fragment_maps:xp,lights_fragment_end:_p,lightprobes_pars_fragment:vp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:Mp,logdepthbuf_pars_vertex:Sp,logdepthbuf_vertex:bp,map_fragment:wp,map_pars_fragment:Ap,map_particle_fragment:Tp,map_particle_pars_fragment:Ep,metalnessmap_fragment:Rp,metalnessmap_pars_fragment:Cp,morphinstance_vertex:Ip,morphcolor_vertex:Pp,morphnormal_vertex:Lp,morphtarget_pars_vertex:Dp,morphtarget_vertex:Np,normal_fragment_begin:Up,normal_fragment_maps:Fp,normal_pars_fragment:Op,normal_pars_vertex:Bp,normal_vertex:zp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:kp,clearcoat_normal_fragment_maps:Vp,clearcoat_pars_fragment:Hp,iridescence_pars_fragment:Wp,opaque_fragment:Xp,packing:qp,premultiplied_alpha_fragment:Yp,project_vertex:Zp,dithering_fragment:Kp,dithering_pars_fragment:Jp,roughnessmap_fragment:$p,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:jp,shadowmap_pars_vertex:em,shadowmap_vertex:tm,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:am,specularmap_fragment:om,specularmap_pars_fragment:cm,tonemapping_fragment:lm,tonemapping_pars_fragment:um,transmission_fragment:hm,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:xm,background_frag:_m,backgroundCube_vert:vm,backgroundCube_frag:ym,cube_vert:Mm,cube_frag:Sm,depth_vert:bm,depth_frag:wm,distance_vert:Am,distance_frag:Tm,equirect_vert:Em,equirect_frag:Rm,linedashed_vert:Cm,linedashed_frag:Im,meshbasic_vert:Pm,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Nm,meshmatcap_vert:Um,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:zm,meshphong_frag:Gm,meshphysical_vert:km,meshphysical_frag:Vm,meshtoon_vert:Hm,meshtoon_frag:Wm,points_vert:Xm,points_frag:qm,shadow_vert:Ym,shadow_frag:Zm,sprite_vert:Km,sprite_frag:Jm},Sr=class extends ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new js(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kt(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:ai});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),o=t.minFilter;return t.minFilter===ci&&(t.minFilter=Ut),new Ms(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ms(1,10,null),this._boxMesh=new Ke(new kt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===oi||e.mapping===Ti?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Do(i,e,t){return new Sr(i,{minFilter:ci,generateMipmaps:e,type:gn,colorSpace:Ys,depthBuffer:t})}function Es(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:zt,blending:ai,depthTest:!1,depthWrite:!1})}function ih(i){return Es(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sh(i){return Es(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $m=256,rh=256,Qm=512,al=class{constructor(e){this._cubeMapGenerator=new Lo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),$m),o=Math.min(2*a,rh),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Do(a,!1,!1),n.texture.minFilter=Ut);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=jm());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===oi||e.mapping===Ti?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Co(s),rh),Qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Do(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function jm(){return Es("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Yn={basic:{uniforms:rn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:rn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:rn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:rn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:rn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new He(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:rn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:rn([ze.points,ze.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:rn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:rn([ze.common,ze.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:rn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:rn([ze.sprite,ze.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:rn([ze.common,ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:rn([ze.lights,ze.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Yn.physical={uniforms:rn([Yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Io={r:0,b:0,g:0},e0=new dt,Ah=new it;Ah.set(-1,0,0,0,1,0,0,0,1);function t0(i,e,t,n,s,r){let a=new He(0),o=s===!0?0:1,c,l,u=null,f=0,h=null,p=new WeakMap,x=null;function b(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let d=w.mapping;(d===oi||d===Ti||d===ur||d===hr)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=e.get(w)}return w}function g(E){let w=E.background,d=p.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},p.set(E,d));let S=E.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==S){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;x===null&&(x=new al(i)),d.renderTarget=x.fromTexture(w,S,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function m(E){let w=!1,d=b(E);d===null?R(a,o):d&&d.isColor&&(R(d,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,w){let d=b(w);d&&d.isCubeTexture?(l===void 0&&(l=new Ke(new kt(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:Wi(Yn.backgroundCube.uniforms),vertexShader:Yn.backgroundCube.vertexShader,fragmentShader:Yn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,I,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(e0.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ah),l.material.toneMapped=ut.getTransfer(d.colorSpace)!==xt,(u!==d||f!==d.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new Ke(new It(2,2),new Yt({name:"BackgroundMaterial",uniforms:Wi(Yn.background.uniforms),vertexShader:Yn.background.vertexShader,fragmentShader:Yn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=ut.getTransfer(d.colorSpace)!==xt,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||f!==d.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=d,f=d.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function R(E,w){E.getRGB(Io,el(i)),t.buffers.color.setClear(Io.r,Io.g,Io.b,w,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,R(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,R(a,o)},render:m,addToRenderList:y,dispose:M}}function n0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(k,Z,B,K,L){let J=!1,X=f(k,K,B,Z);r!==X&&(r=X,l(r.object)),J=p(k,K,B,L),J&&x(k,K,B,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,M(k,Z,B,K),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return i.createVertexArray()}function l(k){return i.bindVertexArray(k)}function u(k){return i.deleteVertexArray(k)}function f(k,Z,B,K){let L=K.wireframe===!0,J=n[Z.id];J===void 0&&(J={},n[Z.id]=J);let X=k.isInstancedMesh===!0?k.id:0,P=J[X];P===void 0&&(P={},J[X]=P);let N=P[B.id];N===void 0&&(N={},P[B.id]=N);let z=N[L];return z===void 0&&(z=h(c()),N[L]=z),z}function h(k){let Z=[],B=[],K=[];for(let L=0;L<t;L++)Z[L]=0,B[L]=0,K[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:B,attributeDivisors:K,object:k,attributes:{},index:null}}function p(k,Z,B,K){let L=r.attributes,J=Z.attributes,X=0,P=B.getAttributes();for(let N in P)if(P[N].location>=0){let te=L[N],ne=J[N];if(ne===void 0&&(N==="instanceMatrix"&&k.instanceMatrix&&(ne=k.instanceMatrix),N==="instanceColor"&&k.instanceColor&&(ne=k.instanceColor)),te===void 0||te.attribute!==ne||ne&&te.data!==ne.data)return!0;X++}return r.attributesNum!==X||r.index!==K}function x(k,Z,B,K){let L={},J=Z.attributes,X=0,P=B.getAttributes();for(let N in P)if(P[N].location>=0){let te=J[N];te===void 0&&(N==="instanceMatrix"&&k.instanceMatrix&&(te=k.instanceMatrix),N==="instanceColor"&&k.instanceColor&&(te=k.instanceColor));let ne={};ne.attribute=te,te&&te.data&&(ne.data=te.data),L[N]=ne,X++}r.attributes=L,r.attributesNum=X,r.index=K}function b(){let k=r.newAttributes;for(let Z=0,B=k.length;Z<B;Z++)k[Z]=0}function g(k){m(k,0)}function m(k,Z){let B=r.newAttributes,K=r.enabledAttributes,L=r.attributeDivisors;B[k]=1,K[k]===0&&(i.enableVertexAttribArray(k),K[k]=1),L[k]!==Z&&(i.vertexAttribDivisor(k,Z),L[k]=Z)}function y(){let k=r.newAttributes,Z=r.enabledAttributes;for(let B=0,K=Z.length;B<K;B++)Z[B]!==k[B]&&(i.disableVertexAttribArray(B),Z[B]=0)}function R(k,Z,B,K,L,J,X){X===!0?i.vertexAttribIPointer(k,Z,B,L,J):i.vertexAttribPointer(k,Z,B,K,L,J)}function M(k,Z,B,K){b();let L=K.attributes,J=B.getAttributes(),X=Z.defaultAttributeValues;for(let P in J){let N=J[P];if(N.location>=0){let z=L[P];if(z===void 0&&(P==="instanceMatrix"&&k.instanceMatrix&&(z=k.instanceMatrix),P==="instanceColor"&&k.instanceColor&&(z=k.instanceColor)),z!==void 0){let te=z.normalized,ne=z.itemSize,ge=e.get(z);if(ge===void 0)continue;let F=ge.buffer,U=ge.type,ee=ge.bytesPerElement,C=U===i.INT||U===i.UNSIGNED_INT||z.gpuType===qa;if(z.isInterleavedBufferAttribute){let D=z.data,q=D.isInterleavedBuffer===!0?D.stride:D.itemSize,Y=z.offset;if(D.isInstancedInterleavedBuffer||D.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)m(N.location+j,D.meshPerAttribute);k.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let j=0;j<N.locationSize;j++)g(N.location+j);i.bindBuffer(i.ARRAY_BUFFER,F);for(let j=0;j<N.locationSize;j++)R(N.location+j,ne/N.locationSize,U,te,q*ee,(Y+ne/N.locationSize*j)*ee,C)}else{if(z.isInstancedBufferAttribute){for(let D=0;D<N.locationSize;D++)m(N.location+D,z.meshPerAttribute);k.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let D=0;D<N.locationSize;D++)g(N.location+D);i.bindBuffer(i.ARRAY_BUFFER,F);for(let D=0;D<N.locationSize;D++)R(N.location+D,ne/N.locationSize,U,te,ne*ee,ne/N.locationSize*D*ee,C)}}else if(X!==void 0){let te=X[P];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(N.location,te);break;case 3:i.vertexAttrib3fv(N.location,te);break;case 4:i.vertexAttrib4fv(N.location,te);break;default:i.vertexAttrib1fv(N.location,te)}}}}y()}function E(){I();for(let k in n){let Z=n[k];for(let B in Z){let K=Z[B];for(let L in K){let J=K[L];for(let X in J)u(J[X].object),delete J[X];delete K[L]}}delete n[k]}}function w(k){if(n[k.id]===void 0)return;let Z=n[k.id];for(let B in Z){let K=Z[B];for(let L in K){let J=K[L];for(let X in J)u(J[X].object),delete J[X];delete K[L]}}delete n[k.id]}function d(k){for(let Z in n){let B=n[Z];for(let K in B){let L=B[K];if(L[k.id]===void 0)continue;let J=L[k.id];for(let X in J)u(J[X].object),delete J[X];delete L[k.id]}}}function S(k){for(let Z in n){let B=n[Z],K=k.isInstancedMesh===!0?k.id:0,L=B[K];if(L!==void 0){for(let J in L){let X=L[J];for(let P in X)u(X[P].object),delete X[P];delete L[J]}delete B[K],Object.keys(B).length===0&&delete n[Z]}}}function I(){T(),a=!0,r!==s&&(r=s,l(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:g,disableUnusedAttributes:y}}function i0(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function s0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==xn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let S=d===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Zt&&d!==un&&!S&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(je("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:R,maxFragmentUniforms:M,maxSamples:E,samples:w}}function r0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,o=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||n!==0||s;return s=h,n=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let x=f.clippingPlanes,b=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):l();else{let y=r?0:n,R=y*4,M=m.clippingState||null;c.value=M,M=u(x,h,R,p);for(let E=0;E!==R;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,p,x){let b=f!==null?f.length:0,g=null;if(b!==0){if(g=c.value,x!==!0||g===null){let m=p+b*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,M=p;R!==b;++R,M+=4)a.copy(f[R]).applyMatrix4(y,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var ah=256,a0=3,o0=20,Th=256,Eh=16,c0=3,l0=new H,u0=new He,Xi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=l0}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,h=c.autoClearColor,p=c.autoClearDepth,x=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(u0));let g=new Ms(n,s,u);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=h,c.autoClearDepth=p,c.autoClearStencil=x,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ah,Co(e))}_fromTexture(e,t){e.mapping===oi||e.mapping===Ti?this._setSize(e.image.length===0?ah:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Do(e,!1,!1),n=Math.log2(e)-a0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Do(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=h0(),this._integrationMaterial=d0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Eh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-c0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Th*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=f0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function h0(){return Es("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Th}u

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
	`)}function d0(){return Es("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Eh}},`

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
	`)}function f0(){return Es("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${o0}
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
	`)}function p0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===ur||p===hr)if(e.has(h)){let x=e.get(h).texture;return o(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let b=new Sr(x.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",l),o(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,x=p===ur||p===hr,b=p===oi||p===Ti;if(x||b){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Xi(i)),g=x?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return x&&y&&y.height>0||b&&y&&c(y)?(n===null&&(n=new Xi(i)),g=x?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,p){return p===ur?h.mapping=oi:p===hr&&(h.mapping=Ti),h}function c(h){let p=0,x=6;for(let b=0;b<x;b++)h[b]!==void 0&&p++;return p===x}function l(h){let p=h.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function m0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Bn("WebGLRenderer: "+n+" extension not supported."),s}}}function g0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){c(x.target)}function c(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(x){let b=x.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function f(x){let b=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let y=b!==null?b.count:g.count-1,R=g.count>=65535?vs:_s,M=new R(Math.ceil(y/3)*6,1),E=M.array;if(b!==null){let d=b.array;m=b.version;for(let S=0,I=0;S<y;S+=3){let T=d[S+0],k=d[S+1],Z=d[S+2];E[I++]=T,E[I++]=k,E[I++]=k,E[I++]=Z,E[I++]=Z,E[I++]=T}}else{m=g.version;for(let d=0,S=0;d<y;d+=3){let I=d+0,T=d+1,k=d+2;E[S++]=I,E[S++]=T,E[S++]=T,E[S++]=k,E[S++]=k,E[S++]=I}}M.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,M)}function h(x){let b=r.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&f(x)}else f(x);return r.get(x)}function p(){for(let x in s){let b=s[x].deref();b!==void 0&&c(b)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function x0(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*a),t.update(h,n,1)}function l(f,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,f*a,p),t.update(h,n,p))}function u(f,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,p);let b=0;for(let g=0;g<p;g++)b+=h[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function _0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function v0(i,e,t){let n=new WeakMap,s=new vt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let I=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let M=o.attributes.position.count*R,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let w=new Float32Array(M*E*4*f),d=new Fi(w,M,E,f);d.type=un,d.needsUpdate=!0;let S=R*4;for(let T=0;T<f;T++){let k=g[T],Z=m[T],B=y[T],K=M*E*4*T;for(let L=0;L<k.count;L++){let J=L*S;p===!0&&(s.fromBufferAttribute(k,L),w[K+J+0]=s.x,w[K+J+1]=s.y,w[K+J+2]=s.z,w[K+J+3]=0),x===!0&&(s.fromBufferAttribute(Z,L),w[K+J+4]=s.x,w[K+J+5]=s.y,w[K+J+6]=s.z,w[K+J+7]=0),b===!0&&(s.fromBufferAttribute(B,L),w[K+J+8]=s.x,w[K+J+9]=s.y,w[K+J+10]=s.z,w[K+J+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:d,size:new Be(M,E)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let x=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function y0(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,f=l.geometry,h=e.get(l,f);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var M0={[Dc]:"LINEAR_TONE_MAPPING",[Nc]:"REINHARD_TONE_MAPPING",[Uc]:"CINEON_TONE_MAPPING",[Fc]:"ACES_FILMIC_TONE_MAPPING",[lr]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Oc]:"CUSTOM_TONE_MAPPING"};function S0(i,e,t,n,s,r){let a=new ln(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new pt;u.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let f=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ke(u,f),p=new Gi(-1,1,1,-1,0,1),x=null,b=null,g=!1,m,y=null,R=[],M=!1,E=performance.now();this.setSize=function(w,d){a.setSize(w,d),o!==null&&o.setSize(w,d),c!==null&&c.setSize(w,d);for(let S=0;S<R.length;S++){let I=R[S];I.setSize&&I.setSize(w,d)}},this.setEffects=function(w){R=w,M=R.length>0&&R[0].isRenderPass===!0;let d=a.width,S=a.height;R.length>0&&o===null&&(o=new ln(d,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}),c=new ln(d,S,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&R.some(T=>T.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new ri(d,S),r===!0&&(l.format=Xn,l.type=Hi)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let T=0;T<R.length;T++){let k=R[T];k.setSize&&k.setSize(d,S),I&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(l)}},this.begin=function(w,d){if(g||w.toneMapping===Wn&&R.length===0)return!1;if(y=d,d!==null){let S=d.width,I=d.height;(a.width!==S||a.height!==I)&&this.setSize(S,I)}return M===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Wn,!0},this.hasRenderPass=function(){return M},this.end=function(w){w.toneMapping=m,g=!0;let d=performance.now(),S=(d-E)/1e3;E=d;let I=a,T=o;for(let k=0;k<R.length;k++){let Z=R[k];Z.enabled!==!1&&(Z.render(w,T,I,S),Z.needsSwap!==!1&&(I=T,T=T===o?c:o))}if(x!==w.outputColorSpace||b!==w.toneMapping){x=w.outputColorSpace,b=w.toneMapping,f.defines={},ut.getTransfer(x)===xt&&(f.defines.SRGB_TRANSFER="");let k=M0[b];k&&(f.defines[k]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(y),w.render(h,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var Rh=new nn,Ch=new ri(1,1),Ih=new er(1),Ph=new Fi,Lh=new gs,Dh=new js,oh=[],ch=[],lh=new Float32Array(16),uh=new Float32Array(9),hh=new Float32Array(4);function Rs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=oh[s];if(r===void 0&&(r=new Float32Array(s),oh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=ch[e];t===void 0&&(t=new Int32Array(e),ch[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function b0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function A0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function E0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),Wt(t,n)}}function R0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),Wt(t,n)}}function C0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Ht(t,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),Wt(t,n)}}function I0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function P0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function L0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function N0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function F0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function Fo(i){return i.version===0&&(i.compareFunction=Kc,i.needsUpdate=!0),i}function B0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fo(Ch):r=Rh,t.setTexture2D(e||r,s)}function z0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lh,s)}function G0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fo(Ih):r=Dh,t.setTextureCube(e||r,s)}function k0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ph,s)}function V0(i){switch(i){case 5126:return b0;case 35664:return w0;case 35665:return A0;case 35666:return T0;case 35674:return E0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return I0;case 35667:case 35671:return P0;case 35668:case 35672:return L0;case 35669:case 35673:return D0;case 5125:return N0;case 36294:return U0;case 36295:return F0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return z0;case 35680:case 36300:case 36308:case 36293:return G0;case 36289:case 36303:case 36311:case 36292:return k0}}function H0(i,e){i.uniform1fv(this.addr,e)}function W0(i,e){let t=Rs(e,this.size,2);i.uniform2fv(this.addr,t)}function X0(i,e){let t=Rs(e,this.size,3);i.uniform3fv(this.addr,t)}function q0(i,e){let t=Rs(e,this.size,4);i.uniform4fv(this.addr,t)}function Y0(i,e){let t=Rs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Z0(i,e){let t=Rs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function K0(i,e){let t=Rs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function J0(i,e){i.uniform1iv(this.addr,e)}function $0(i,e){i.uniform2iv(this.addr,e)}function Q0(i,e){i.uniform3iv(this.addr,e)}function j0(i,e){i.uniform4iv(this.addr,e)}function eg(i,e){i.uniform1uiv(this.addr,e)}function tg(i,e){i.uniform2uiv(this.addr,e)}function ng(i,e){i.uniform3uiv(this.addr,e)}function ig(i,e){i.uniform4uiv(this.addr,e)}function sg(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fo(Ch):a=Rh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function rg(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Lh,r[a])}function ag(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fo(Ih):a=Dh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function og(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ph,r[a])}function cg(i){switch(i){case 5126:return H0;case 35664:return W0;case 35665:return X0;case 35666:return q0;case 35674:return Y0;case 35675:return Z0;case 35676:return K0;case 5124:case 35670:return J0;case 35667:case 35671:return $0;case 35668:case 35672:return Q0;case 35669:case 35673:return j0;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var ol=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V0(t.type)}},cl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cg(t.type)}},ll=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},sl=/(\w+)(\])?(\[|\.)?/g;function dh(i,e){i.seq.push(e),i.map[e.id]=e}function lg(i,e,t){let n=i.name,s=n.length;for(sl.lastIndex=0;;){let r=sl.exec(n),a=sl.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){dh(t,l===void 0?new ol(o,i,e):new cl(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new ll(o),dh(t,f)),t=f}}}var Ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);lg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function fh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ug=37297,hg=0;function dg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ph=new it;function fg(i){ut._getMatrix(ph,ut.workingColorSpace,i);let e=`mat3( ${ph.elements.map(t=>t.toFixed(4))} )`;switch(ut.getTransfer(i)){case Zs:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function mh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+dg(i.getShaderSource(e),o)}else return r}function pg(i,e){let t=fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mg={[Dc]:"Linear",[Nc]:"Reinhard",[Uc]:"Cineon",[Fc]:"ACESFilmic",[lr]:"AgX",[Bc]:"Neutral",[Oc]:"Custom"};function gg(i,e){let t=mg[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Po=new H;function xg(){ut.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _g(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function yg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Mr(i){return i!==""}function gh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(i){return i.replace(Mg,Sg)}function Sg(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ul(t)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(bg,wg)}function wg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ag={[ki]:"SHADOWMAP_TYPE_PCF",[Ss]:"SHADOWMAP_TYPE_VSM"};function Tg(i){return Ag[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Eg={[Ti]:"ENVMAP_MODE_REFRACTION"};function Rg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Eg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cg={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[Bu]:"ENVMAP_BLENDING_ADD"};function Ig(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cg[i.combine]||"ENVMAP_BLENDING_NONE"}function Pg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Tg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Rg(t),f=Ig(t),h=_g(t),p=vg(r),x=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),g.length>0&&(g+=`
`)):(b=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),g=[vh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wn?"#define TONE_MAPPING":"",t.toneMapping!==Wn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Wn?gg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,pg("linearToOutputTexel",t.outputColorSpace),xg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=ul(a),a=gh(a,t),a=xh(a,t),o=ul(o),o=gh(o,t),o=xh(o,t),a=_h(a),o=_h(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+b+a,R=m+g+o,M=fh(s,s.VERTEX_SHADER,y),E=fh(s,s.FRAGMENT_SHADER,R);s.attachShader(x,M),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(T){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(x)||"",Z=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(E)||"",K=k.trim(),L=Z.trim(),J=B.trim(),X=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,E);else{let N=mh(s,M,"vertex"),z=mh(s,E,"fragment");et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+K+`
`+N+`
`+z)}else K!==""?je("WebGLProgram: Program Info Log:",K):(L===""||J==="")&&(P=!1);P&&(T.diagnostics={runnable:X,programLog:K,vertexShader:{log:L,prefix:b},fragmentShader:{log:J,prefix:g}})}s.deleteShader(M),s.deleteShader(E),d=new Ts(s,x),S=yg(s,x)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(x,ug)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=hg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var Lg=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new dl(e),t.set(e,n)),n}},dl=class{constructor(e){this.id=Lg++,this.code=e,this.usedTimes=0}};function Dg(i){return i===Ei||i===gr||i===xr}function Ng(i,e,t,n,s,r){let a=new Ks,o=new hl,c=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return c.add(d),d===0?"uv":`uv${d}`}function x(d,S,I,T,k,Z){let B=T.fog,K=k.geometry,L=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?T.environment:null,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,X=e.get(d.envMap||L,J),P=h[d.type],N=n.precision;d.precision!==null&&(N=n.getMaxPrecision(d.precision),N!==d.precision&&je("WebGLProgram.getParameters:",d.precision,"not supported, using",N,"instead."));let z=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,te=z!==void 0?z.length:0,ne=0;K.morphAttributes.position!==void 0&&(ne=1),K.morphAttributes.normal!==void 0&&(ne=2),K.morphAttributes.color!==void 0&&(ne=3);let ge,F,U,ee;if(P){let Ie=Yn[P];ge=Ie.vertexShader,F=Ie.fragmentShader}else{ge=d.vertexShader,F=d.fragmentShader;let Ie=o.getVertexShaderStage(d),st=o.getFragmentShaderStage(d);o.update(d,Ie,st),U=Ie.id,ee=st.id}let C=i.getRenderTarget(),D=i.state.buffers.depth.getReversed(),q=k.isInstancedMesh===!0,Y=k.isBatchedMesh===!0,j=!!d.map,ie=!!d.matcap,pe=!!X,ae=pe&&X.isPMREMTexture===!0,se=!!d.aoMap,G=!!d.lightMap,xe=!!d.bumpMap&&d.wireframe===!1,Me=!!d.normalMap,we=!!d.displacementMap,Ve=!!d.emissiveMap,Ae=!!d.metalnessMap,Ce=!!d.roughnessMap,Ye=d.anisotropy>0,$=d.clearcoat>0,ht=d.diffuseRoughness>0,be=d.dispersion>0,Le=d.retroreflectivity>0,ve=d.iridescence>0,$e=d.sheen>0,Ge=d.transmission>0,W=Ye&&!!d.anisotropyMap,v=$&&!!d.clearcoatMap,_=$&&!!d.clearcoatNormalMap,V=$&&!!d.clearcoatRoughnessMap,re=ht&&!!d.diffuseRoughnessMap,oe=ve&&!!d.iridescenceMap,me=ve&&!!d.iridescenceThicknessMap,_e=$e&&!!d.sheenColorMap,ue=$e&&!!d.sheenRoughnessMap,de=!!d.specularMap,Te=!!d.specularColorMap,Pe=!!d.specularIntensityMap,O=Ge&&!!d.transmissionMap,fe=Ge&&!!d.thicknessMap,ye=!!d.gradientMap,Re=!!d.alphaMap,De=d.alphaTest>0,Ne=!!d.alphaHash,Qe=!!d.extensions,Se=Wn;d.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Se=i.toneMapping);let qe=ae?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Oe={shaderID:P,shaderType:d.type,shaderName:d.name,vertexShader:ge,fragmentShader:F,defines:d.defines,customVertexShaderID:U,customFragmentShaderID:ee,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:N,batching:Y,batchingColor:Y&&k._colorsTexture!==null,instancing:q,instancingColor:q&&k.instanceColor!==null,instancingMorph:q&&k.morphTexture!==null,outputColorSpace:C===null?i.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:j,matcap:ie,envMap:pe,envMapMode:pe&&X.mapping,envMapPMREM:ae,envMapMaxLod:ae?qe.length-1:null,envMapSize:ae?qe[0].width:null,aoMap:se,lightMap:G,bumpMap:xe,normalMap:Me,displacementMap:we,emissiveMap:Ve,normalMapObjectSpace:Me&&d.normalMapType===ku,normalMapTangentSpace:Me&&d.normalMapType===_r,packedNormalMap:Me&&d.normalMapType===_r&&Dg(d.normalMap.format),metalnessMap:Ae,roughnessMap:Ce,anisotropy:Ye,anisotropyMap:W,clearcoat:$,clearcoatMap:v,clearcoatNormalMap:_,clearcoatRoughnessMap:V,diffuseRoughness:ht,diffuseRoughnessMap:re,dispersion:be,retroreflection:Le,iridescence:ve,iridescenceMap:oe,iridescenceThicknessMap:me,sheen:$e,sheenColorMap:_e,sheenRoughnessMap:ue,specularMap:de,specularColorMap:Te,specularIntensityMap:Pe,transmission:Ge,transmissionMap:O,thicknessMap:fe,gradientMap:ye,opaque:d.transparent===!1&&d.blending===bs&&d.alphaToCoverage===!1,alphaMap:Re,alphaTest:De,alphaHash:Ne,combine:d.combine,mapUv:j&&p(d.map.channel),aoMapUv:se&&p(d.aoMap.channel),lightMapUv:G&&p(d.lightMap.channel),bumpMapUv:xe&&p(d.bumpMap.channel),normalMapUv:Me&&p(d.normalMap.channel),displacementMapUv:we&&p(d.displacementMap.channel),emissiveMapUv:Ve&&p(d.emissiveMap.channel),metalnessMapUv:Ae&&p(d.metalnessMap.channel),roughnessMapUv:Ce&&p(d.roughnessMap.channel),anisotropyMapUv:W&&p(d.anisotropyMap.channel),clearcoatMapUv:v&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:_&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:me&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ue&&p(d.sheenRoughnessMap.channel),specularMapUv:de&&p(d.specularMap.channel),specularColorMapUv:Te&&p(d.specularColorMap.channel),specularIntensityMapUv:Pe&&p(d.specularIntensityMap.channel),transmissionMapUv:O&&p(d.transmissionMap.channel),thicknessMapUv:fe&&p(d.thicknessMap.channel),alphaMapUv:Re&&p(d.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Me||Ye),vertexNormals:!!K.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!K.attributes.uv&&(j||Re),fog:!!B,useFog:d.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||K.attributes.normal===void 0&&Me===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:D,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ne,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:j&&d.map.isVideoTexture===!0&&ut.getTransfer(d.map.colorSpace)===xt,decodeVideoTextureEmissive:Ve&&d.emissiveMap.isVideoTexture===!0&&ut.getTransfer(d.emissiveMap.colorSpace)===xt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Vt,flipSided:d.side===zt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Qe&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&d.extensions.multiDraw===!0||Y)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Oe.vertexUv1s=c.has(1),Oe.vertexUv2s=c.has(2),Oe.vertexUv3s=c.has(3),c.clear(),Oe}function b(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let I in d.defines)S.push(I),S.push(d.defines[I]);return d.isRawShaderMaterial===!1&&(g(S,d),m(S,d)),S.push(d.customProgramCacheKey),S.join()}function g(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function m(d,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function y(d){let S=h[d.type],I;if(S){let T=Yn[S];I=eh.clone(T.uniforms)}else I=d.uniforms;return I}function R(d,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new Pg(i,S,d,s),l.push(I),u.set(S,I)),I}function M(d){if(--d.usedTimes===0){let S=l.indexOf(d);l[S]=l[l.length-1],l.pop(),u.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function w(){o.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:y,acquireProgram:R,releaseProgram:M,releaseShaderCache:E,programs:l,dispose:w}}function Ug(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function yh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Mh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,x,b,g,m){let y=i[e];return y===void 0?(y={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:m},i[e]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=x,y.materialVariant=a(h),y.groupOrder=b,y.renderOrder=h.renderOrder,y.z=g,y.group=m),e++,y}function c(h,p,x,b,g,m,y){y.reversedDepth===!0&&(g=-g);let R=o(h,p,x,b,g,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function l(h,p,x,b,g,m){let y=o(h,p,x,b,g,m);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function u(h,p){t.length>1&&t.sort(h||Fg),n.length>1&&n.sort(p||yh),s.length>1&&s.sort(p||yh)}function f(){for(let h=e,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:u}}function Og(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Mh,i.set(n,[a])):s>=r.length?(a=new Mh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new He};break;case"SpotLight":t={position:new H,direction:new H,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function zg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Gg=0;function kg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vg(i){let e=new Bg,t=zg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new dt,a=new dt;function o(l){let u=0,f=0,h=0,p=0,x=0,b=0,g=0,m=0,y=0,R=0,M=0,E=0,w=0,d=0,S=0,I=0;l.sort(kg);for(let k=0,Z=l.length;k<Z;k++){let B=l[k],K=B.color,L=B.intensity,J=B.distance,X=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ei?X=B.shadow.map.texture:X=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)u+=K.r*L,f+=K.g*L,h+=K.b*L;else if(B.isSunLight){let P=e.get(B);if(P.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let N=B.shadow,z=t.get(B);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[x]=z,n.sunShadowMap[x]=X;let te=N.getViewportCount();for(let ne=0;ne<te;ne++)n.sunShadowMatrix[b+ne]=N.getMatrix(ne),n.sunShadowCascade[b+ne]=N._cascadeData[ne];b+=te,x++}n.sun[p]=P,p++}else if(B.isDirectionalLight){let P=e.get(B);if(P.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let N=B.shadow,z=t.get(B);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.directionalShadow[g]=z,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=B.shadow.matrix,E++}n.directional[g]=P,g++}else if(B.isSpotLight){let P=e.get(B);P.position.setFromMatrixPosition(B.matrixWorld),P.color.copy(K).multiplyScalar(L),P.distance=J,P.coneCos=Math.cos(B.angle),P.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),P.decay=B.decay,n.spot[y]=P;let N=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,N.updateMatrices(B),B.castShadow&&I++),n.spotLightMatrix[y]=N.matrix,B.castShadow){let z=t.get(B);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,n.spotShadow[y]=z,n.spotShadowMap[y]=X,d++}y++}else if(B.isRectAreaLight){let P=e.get(B);P.color.copy(K).multiplyScalar(L),P.halfWidth.set(B.width*.5,0,0),P.halfHeight.set(0,B.height*.5,0),n.rectArea[R]=P,R++}else if(B.isPointLight){let P=e.get(B);if(P.color.copy(B.color).multiplyScalar(B.intensity),P.distance=B.distance,P.decay=B.decay,B.castShadow){let N=B.shadow,z=t.get(B);z.shadowIntensity=N.intensity,z.shadowBias=N.bias,z.shadowNormalBias=N.normalBias,z.shadowRadius=N.radius,z.shadowMapSize=N.mapSize,z.shadowCameraNear=N.camera.near,z.shadowCameraFar=N.camera.far,n.pointShadow[m]=z,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=B.shadow.matrix,w++}n.point[m]=P,m++}else if(B.isHemisphereLight){let P=e.get(B);P.skyColor.copy(B.color).multiplyScalar(L),P.groundColor.copy(B.groundColor).multiplyScalar(L),n.hemi[M]=P,M++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let T=n.hash;(T.sunLength!==p||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==R||T.hemiLength!==M||T.numSunShadows!==x||T.numDirectionalShadows!==E||T.numPointShadows!==w||T.numSpotShadows!==d||T.numSpotMaps!==S)&&(n.sun.length=p,n.directional.length=g,n.spot.length=y,n.rectArea.length=R,n.point.length=m,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+S-I,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=I,T.sunLength=p,T.directionalLength=g,T.pointLength=m,T.spotLength=y,T.rectAreaLength=R,T.hemiLength=M,T.numSunShadows=x,T.numDirectionalShadows=E,T.numPointShadows=w,T.numSpotShadows=d,T.numSpotMaps=S,n.version=Gg++)}function c(l,u){let f=0,h=0,p=0,x=0,b=0,g=0,m=u.matrixWorldInverse;for(let y=0,R=l.length;y<R;y++){let M=l[y];if(M.isSunLight){let E=n.sun[f];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(M.isSpotLight){let E=n.spot[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let E=n.point[p];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Sh(i){let e=new Vg(i),t=[],n=[],s=[];function r(f){u.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Hg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Sh(i),e.set(s,[o])):r>=a.length?(o=new Sh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`,qg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Yg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],bh=new dt,yr=new H,rl=new H;function Zg(i,e,t){let n=new vi,s=new Be,r=new Be,a=new vt,o=new Ca,c=new Ia,l={},u=t.maxTextureSize,f={[Ai]:zt,[zt]:Ai,[Vt]:Vt},h=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new pt;x.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ki;let m=this.type;this.render=function(w,d,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===_u&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ki);let I=i.getRenderTarget(),T=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(ai),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let B=m!==this.type;B&&d.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(L=>L.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,L=w.length;K<L;K++){let J=w[K],X=J.shadow;if(X===void 0){je("WebGLShadowMap:",J,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let P=X.getFrameExtents();s.multiply(P),r.copy(X.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/P.x),s.x=r.x*P.x,X.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/P.y),s.y=r.y*P.y,X.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=N,X.map===null||B===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ss){if(J.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new ln(s.x,s.y,{format:Ei,type:gn,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),X.map.texture.name=J.name+".shadowMap",X.map.depthTexture=new ri(s.x,s.y,un),X.map.depthTexture.name=J.name+".shadowMapDepth",X.map.depthTexture.format=zn,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Lt,X.map.depthTexture.magFilter=Lt}else J.isPointLight?(X.map=new Sr(s.x),X.map.depthTexture=new er(s.x,Dn)):(X.map=new ln(s.x,s.y),X.map.depthTexture=new ri(s.x,s.y,Dn)),X.map.depthTexture.name=J.name+".shadowMap",X.map.depthTexture.format=zn,this.type===ki?(X.map.depthTexture.compareFunction=N?Zc:Yc,X.map.depthTexture.minFilter=Ut,X.map.depthTexture.magFilter=Ut):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Lt,X.map.depthTexture.magFilter=Lt);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let z=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();J.isPointLight!==!0&&X.updateMatrices(J,S);let te=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:S.layers;for(let ne=0;ne<z;ne++){let ge=X.getCamera(ne);if(J.isPointLight){let F=X.camera,U=X.matrix,ee=J.distance||F.far;ee!==F.far&&(F.far=ee,F.updateProjectionMatrix()),yr.setFromMatrixPosition(J.matrixWorld),F.position.copy(yr),rl.copy(F.position),rl.add(qg[ne]),F.up.copy(Yg[ne]),F.lookAt(rl),F.updateMatrixWorld(),U.makeTranslation(-yr.x,-yr.y,-yr.z),bh.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X._frustum.setFromProjectionMatrix(bh,F.coordinateSystem,F.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,ne),i.clear();else{ne===0&&(i.setRenderTarget(X.map),i.clear());let F=X.getViewport(ne);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),Z.viewport(a)}n=X.getFrustum(ne),M(d,S,ge,J,te,this.type)}X.isPointLightShadow!==!0&&this.type===Ss&&y(X,S),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,T,k)};function y(w,d){let S=e.update(b);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new ln(s.x,s.y,{format:Ei,type:gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,S,h,b,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,S,p,b,null)}function R(w,d,S,I){let T=null,k=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)T=k;else if(T=S.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let Z=T.uuid,B=d.uuid,K=l[Z];K===void 0&&(K={},l[Z]=K);let L=K[B];L===void 0&&(L=T.clone(),K[B]=L,d.addEventListener("dispose",E)),T=L}if(T.visible=d.visible,T.wireframe=d.wireframe,I===Ss?T.side=d.shadowSide!==null?d.shadowSide:d.side:T.side=d.shadowSide!==null?d.shadowSide:f[d.side],T.alphaMap=d.alphaMap,T.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,T.map=d.map,T.clipShadows=d.clipShadows,T.clippingPlanes=d.clippingPlanes,T.clipIntersection=d.clipIntersection,T.displacementMap=d.displacementMap,T.displacementScale=d.displacementScale,T.displacementBias=d.displacementBias,T.wireframeLinewidth=d.wireframeLinewidth,T.linewidth=d.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let Z=i.properties.get(T);Z.light=S}return T}function M(w,d,S,I,T,k){if(w.visible===!1)return;if(w.layers.test(T)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===Ss)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let K=e.update(w),L=w.material;if(Array.isArray(L)){let J=K.groups;for(let X=0,P=J.length;X<P;X++){let N=J[X],z=L[N.materialIndex];if(z&&z.visible){let te=R(w,z,I,k);w.onBeforeShadow(i,w,d,S,K,te,N),i.renderBufferDirect(S,null,K,te,w,N),w.onAfterShadow(i,w,d,S,K,te,N)}}}else if(L.visible){let J=R(w,L,I,k);w.onBeforeShadow(i,w,d,S,K,J,null),i.renderBufferDirect(S,null,K,J,w,null),w.onAfterShadow(i,w,d,S,K,J,null)}}let B=w.children;for(let K=0,L=B.length;K<L;K++)M(B[K],d,S,I,T,k)}function E(w){w.target.removeEventListener("dispose",E);for(let S in l){let I=l[S],T=w.target.uuid;T in I&&(I[T].dispose(),delete I[T])}}}function Kg(i,e){function t(){let O=!1,fe=new vt,ye=null,Re=new vt(0,0,0,0);return{setMask:function(De){ye!==De&&!O&&(i.colorMask(De,De,De,De),ye=De)},setLocked:function(De){O=De},setClear:function(De,Ne,Qe,Se,qe){qe===!0&&(De*=Se,Ne*=Se,Qe*=Se),fe.set(De,Ne,Qe,Se),Re.equals(fe)===!1&&(i.clearColor(De,Ne,Qe,Se),Re.copy(fe))},reset:function(){O=!1,ye=null,Re.set(-1,0,0,0)}}}function n(){let O=!1,fe=!1,ye=null,Re=null,De=null;return{setReversed:function(Ne){if(fe!==Ne){let Qe=e.get("EXT_clip_control");Ne?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),fe=Ne;let Se=De;De=null,this.setClear(Se)}},getReversed:function(){return fe},setTest:function(Ne){Ne?D(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(Ne){ye!==Ne&&!O&&(i.depthMask(Ne),ye=Ne)},setFunc:function(Ne){if(fe&&(Ne=Qu[Ne]),Re!==Ne){switch(Ne){case oa:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case da:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ne}},setLocked:function(Ne){O=Ne},setClear:function(Ne){De!==Ne&&(De=Ne,fe&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){O=!1,ye=null,Re=null,De=null,fe=!1}}}function s(){let O=!1,fe=null,ye=null,Re=null,De=null,Ne=null,Qe=null,Se=null,qe=null;return{setTest:function(Oe){O||(Oe?D(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(Oe){fe!==Oe&&!O&&(i.stencilMask(Oe),fe=Oe)},setFunc:function(Oe,Ie,st){(ye!==Oe||Re!==Ie||De!==st)&&(i.stencilFunc(Oe,Ie,st),ye=Oe,Re=Ie,De=st)},setOp:function(Oe,Ie,st){(Ne!==Oe||Qe!==Ie||Se!==st)&&(i.stencilOp(Oe,Ie,st),Ne=Oe,Qe=Ie,Se=st)},setLocked:function(Oe){O=Oe},setClear:function(Oe){qe!==Oe&&(i.clearStencil(Oe),qe=Oe)},reset:function(){O=!1,fe=null,ye=null,Re=null,De=null,Ne=null,Qe=null,Se=null,qe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},f={},h={},p=new WeakMap,x=[],b=null,g=!1,m=null,y=null,R=null,M=null,E=null,w=null,d=null,S=new He(0,0,0),I=0,T=!1,k=null,Z=null,B=null,K=null,L=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,P=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(N)[1]),X=P>=1):N.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),X=P>=2);let z=null,te={},ne=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),F=new vt().fromArray(ne),U=new vt().fromArray(ge);function ee(O,fe,ye,Re){let De=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(O,Ne),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ye;Qe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(fe+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ne}let C={};C[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),C[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),C[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),C[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),D(i.DEPTH_TEST),a.setFunc(hs),Me(!1),we(Rc),D(i.CULL_FACE),G(ai);function D(O){u[O]!==!0&&(i.enable(O),u[O]=!0)}function q(O){u[O]!==!1&&(i.disable(O),u[O]=!1)}function Y(O,fe){return O===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===fe&&h[i.READ_FRAMEBUFFER]===fe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,fe),h[i.DRAW_FRAMEBUFFER]=fe,h[i.READ_FRAMEBUFFER]=fe,!0):h[O]===fe?!1:(i.bindFramebuffer(O,fe),h[O]=fe,!0)}function j(O){return O===i.FRAMEBUFFER&&(O=i.DRAW_FRAMEBUFFER),h[O]||null}function ie(O,fe){let ye=x,Re=!1;if(O){ye=p.get(fe),ye===void 0&&(ye=[],p.set(fe,ye));let De=O.textures;if(ye.length!==De.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,Qe=De.length;Ne<Qe;Ne++)ye[Ne]=i.COLOR_ATTACHMENT0+Ne;ye.length=De.length,Re=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ye)}function pe(O){return b!==O?(i.useProgram(O),b=O,!0):!1}let ae={[Vi]:i.FUNC_ADD,[yu]:i.FUNC_SUBTRACT,[Mu]:i.FUNC_REVERSE_SUBTRACT};ae[Su]=i.MIN,ae[bu]=i.MAX;let se={[wu]:i.ZERO,[Au]:i.ONE,[Tu]:i.SRC_COLOR,[Pc]:i.SRC_ALPHA,[Lu]:i.SRC_ALPHA_SATURATE,[Iu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[Lc]:i.ONE_MINUS_SRC_ALPHA,[Pu]:i.ONE_MINUS_DST_COLOR,[Cu]:i.ONE_MINUS_DST_ALPHA,[Du]:i.CONSTANT_COLOR,[Nu]:i.ONE_MINUS_CONSTANT_COLOR,[Uu]:i.CONSTANT_ALPHA,[Fu]:i.ONE_MINUS_CONSTANT_ALPHA};function G(O,fe,ye,Re,De,Ne,Qe,Se,qe,Oe){if(O===ai){g===!0&&(q(i.BLEND),g=!1);return}if(g===!1&&(D(i.BLEND),g=!0),O!==vu){if(O!==m||Oe!==T){if((y!==Vi||E!==Vi)&&(i.blendEquation(i.FUNC_ADD),y=Vi,E=Vi),Oe)switch(O){case bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ic:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:et("WebGLState: Invalid blending: ",O);break}else switch(O){case bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ic:et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:et("WebGLState: Invalid blending: ",O);break}R=null,M=null,w=null,d=null,S.set(0,0,0),I=0,m=O,T=Oe}return}De=De||fe,Ne=Ne||ye,Qe=Qe||Re,(fe!==y||De!==E)&&(i.blendEquationSeparate(ae[fe],ae[De]),y=fe,E=De),(ye!==R||Re!==M||Ne!==w||Qe!==d)&&(i.blendFuncSeparate(se[ye],se[Re],se[Ne],se[Qe]),R=ye,M=Re,w=Ne,d=Qe),(Se.equals(S)===!1||qe!==I)&&(i.blendColor(Se.r,Se.g,Se.b,qe),S.copy(Se),I=qe),m=O,T=!1}function xe(O,fe){O.side===Vt?q(i.CULL_FACE):D(i.CULL_FACE);let ye=O.side===zt;fe&&(ye=!ye),Me(ye),O.blending===bs&&O.transparent===!1?G(ai):G(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Re=O.stencilWrite;o.setTest(Re),Re&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ae(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(O){k!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),k=O)}function we(O){O!==gu?(D(i.CULL_FACE),O!==Z&&(O===Rc?i.cullFace(i.BACK):O===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),Z=O}function Ve(O){O!==B&&(X&&i.lineWidth(O),B=O)}function Ae(O,fe,ye){O?(D(i.POLYGON_OFFSET_FILL),(K!==fe||L!==ye)&&(K=fe,L=ye,a.getReversed()&&(fe=-fe,ye=-ye),i.polygonOffset(fe,ye))):q(i.POLYGON_OFFSET_FILL)}function Ce(O){O?D(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function Ye(O){O===void 0&&(O=i.TEXTURE0+J-1),z!==O&&(i.activeTexture(O),z=O)}function $(O,fe,ye){ye===void 0&&(z===null?ye=i.TEXTURE0+J-1:ye=z);let Re=te[ye];Re===void 0&&(Re={type:void 0,texture:void 0},te[ye]=Re),(Re.type!==O||Re.texture!==fe)&&(z!==ye&&(i.activeTexture(ye),z=ye),i.bindTexture(O,fe||C[O]),Re.type=O,Re.texture=fe)}function ht(){let O=te[z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function ve(){try{i.texSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function $e(){try{i.texSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function v(){try{i.texStorage2D(...arguments)}catch(O){et("WebGLState:",O)}}function _(){try{i.texStorage3D(...arguments)}catch(O){et("WebGLState:",O)}}function V(){try{i.texImage2D(...arguments)}catch(O){et("WebGLState:",O)}}function re(){try{i.texImage3D(...arguments)}catch(O){et("WebGLState:",O)}}function oe(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function me(O,fe){f[O]!==fe&&(i.pixelStorei(O,fe),f[O]=fe)}function _e(O){F.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),F.copy(O))}function ue(O){U.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),U.copy(O))}function de(O,fe){let ye=l.get(fe);ye===void 0&&(ye=new WeakMap,l.set(fe,ye));let Re=ye.get(O);Re===void 0&&(Re=i.getUniformBlockIndex(fe,O.name),i.uniformBlockBinding(fe,Re,Re),ye.set(O,Re))}function Te(O,fe,ye){let De=l.get(fe).get(O);c[De]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ye),c[De]=ye)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},z=null,te={},h={},c={},p=new WeakMap,x=[],b=null,g=!1,m=null,y=null,R=null,M=null,E=null,w=null,d=null,S=new He(0,0,0),I=0,T=!1,k=null,Z=null,B=null,K=null,L=null,F.set(0,0,i.canvas.width,i.canvas.height),U.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:D,disable:q,bindFramebuffer:Y,getBoundFramebuffer:j,drawBuffers:ie,useProgram:pe,setBlending:G,setMaterial:xe,setFlipSided:Me,setCullFace:we,setLineWidth:Ve,setPolygonOffset:Ae,setScissorTest:Ce,activeTexture:Ye,bindTexture:$,unbindTexture:ht,compressedTexImage2D:be,compressedTexImage3D:Le,texImage2D:V,texImage3D:re,pixelStorei:me,getParameter:oe,updateUBOMapping:de,uniformBlockBinding:Te,texStorage2D:v,texStorage3D:_,texSubImage2D:ve,texSubImage3D:$e,compressedTexSubImage2D:Ge,compressedTexSubImage3D:W,scissor:_e,viewport:ue,reset:Pe}}function Jg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap,f=new Set,h,p=new WeakMap,x=new Set,b=new FinalizationRegistry(v=>x.delete(v)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(v,_){return g?new OffscreenCanvas(v,_):fs("canvas")}function y(v,_,V){let re=1,oe=W(v);if((oe.width>V||oe.height>V)&&(re=V/Math.max(oe.width,oe.height)),re<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){let me=Math.floor(re*oe.width),_e=Math.floor(re*oe.height);h===void 0&&(h=m(me,_e));let ue=_?m(me,_e):h;return ue.width=me,ue.height=_e,ue.getContext("2d").drawImage(v,0,0,me,_e),je("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+me+"x"+_e+")."),ue}else return"data"in v&&je("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),v;return v}function R(v){return v.type===un&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:v.generateMipmaps}function M(v){i.generateMipmap(v)}function E(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(v,_,V,re,oe,me=!1){if(v!==null){if(i[v]!==void 0)return i[v];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let _e;re&&(_e=e.get("EXT_texture_norm16"),_e||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=_;if(_===i.RED&&(V===i.FLOAT&&(ue=i.R32F),V===i.HALF_FLOAT&&(ue=i.R16F),V===i.UNSIGNED_BYTE&&(ue=i.R8),V===i.UNSIGNED_SHORT&&_e&&(ue=_e.R16_EXT),V===i.SHORT&&_e&&(ue=_e.R16_SNORM_EXT)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.R8UI),V===i.UNSIGNED_SHORT&&(ue=i.R16UI),V===i.UNSIGNED_INT&&(ue=i.R32UI),V===i.BYTE&&(ue=i.R8I),V===i.SHORT&&(ue=i.R16I),V===i.INT&&(ue=i.R32I)),_===i.RG&&(V===i.FLOAT&&(ue=i.RG32F),V===i.HALF_FLOAT&&(ue=i.RG16F),V===i.UNSIGNED_BYTE&&(ue=i.RG8),V===i.UNSIGNED_SHORT&&_e&&(ue=_e.RG16_EXT),V===i.SHORT&&_e&&(ue=_e.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.RG8UI),V===i.UNSIGNED_SHORT&&(ue=i.RG16UI),V===i.UNSIGNED_INT&&(ue=i.RG32UI),V===i.BYTE&&(ue=i.RG8I),V===i.SHORT&&(ue=i.RG16I),V===i.INT&&(ue=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ue=i.RGB16UI),V===i.UNSIGNED_INT&&(ue=i.RGB32UI),V===i.BYTE&&(ue=i.RGB8I),V===i.SHORT&&(ue=i.RGB16I),V===i.INT&&(ue=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ue=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ue=i.RGBA16UI),V===i.UNSIGNED_INT&&(ue=i.RGBA32UI),V===i.BYTE&&(ue=i.RGBA8I),V===i.SHORT&&(ue=i.RGBA16I),V===i.INT&&(ue=i.RGBA32I)),_===i.RGB&&(V===i.UNSIGNED_SHORT&&_e&&(ue=_e.RGB16_EXT),V===i.SHORT&&_e&&(ue=_e.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ue=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ue=i.R11F_G11F_B10F)),_===i.RGBA){let de=me?Zs:ut.getTransfer(oe);V===i.FLOAT&&(ue=i.RGBA32F),V===i.HALF_FLOAT&&(ue=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ue=de===xt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&_e&&(ue=_e.RGBA16_EXT),V===i.SHORT&&_e&&(ue=_e.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ue=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ue=i.RGB5_A1)}return(ue===i.R16F||ue===i.R32F||ue===i.RG16F||ue===i.RG32F||ue===i.RGBA16F||ue===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function d(v,_){let V;return v?_===null||_===Dn||_===Hi?V=i.DEPTH24_STENCIL8:_===un?V=i.DEPTH32F_STENCIL8:_===ws&&(V=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Dn||_===Hi?V=i.DEPTH_COMPONENT24:_===un?V=i.DEPTH_COMPONENT32F:_===ws&&(V=i.DEPTH_COMPONENT16),V}function S(v,_){return R(v)===!0||v.isFramebufferTexture&&v.minFilter!==Lt&&v.minFilter!==Ut?Math.log2(Math.max(_.width,_.height))+1:v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?_.mipmaps.length:1}function I(v){let _=new WeakRef(v);n.get(v).__ref=_,x.add(_),b.register(v,_,_)}function T(v){let _=n.get(v).__ref;_!==void 0&&(x.delete(_),b.unregister(_))}function k(v){B(v.target)}function Z(v){K(v.target)}function B(v){v.removeEventListener("dispose",k),T(v),J(v),v.isVideoTexture&&u.delete(v),v.isHTMLTexture&&f.delete(v)}function K(v){v.removeEventListener("dispose",Z),T(v),P(v)}function L(){for(let v of x){let _=v.deref();_!==void 0&&(_.isRenderTarget===!0?K(_):B(_))}x.clear(),f.clear()}function J(v){let _=n.get(v);if(_.__webglInit===void 0)return;let V=v.source,re=p.get(V);if(re){let oe=re[_.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&X(v),Object.keys(re).length===0&&p.delete(V)}n.remove(v)}function X(v){let _=n.get(v);i.deleteTexture(_.__webglTexture);let V=v.source,re=p.get(V);delete re[_.__cacheKey],a.memory.textures--}function P(v){let _=n.get(v);_.__depthDisposeCallback&&_.__depthDisposeCallback();let V=v.depthTexture;if(V&&V.renderTarget===v&&B(V),v.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(_.__webglFramebuffer[oe]))for(let me=0;me<_.__webglFramebuffer[oe].length;me++)i.deleteFramebuffer(_.__webglFramebuffer[oe][me]);else i.deleteFramebuffer(_.__webglFramebuffer[oe]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[oe])}else{if(Array.isArray(_.__webglFramebuffer))for(let oe=0;oe<_.__webglFramebuffer.length;oe++)i.deleteFramebuffer(_.__webglFramebuffer[oe]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let oe=0;oe<_.__webglColorRenderbuffer.length;oe++)_.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[oe]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let re=v.textures;for(let oe=0,me=re.length;oe<me;oe++){let _e=n.get(re[oe]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(re[oe])}n.remove(v)}let N=0;function z(){N=0}function te(){return N}function ne(v){N=v}function ge(){let v=N;return v>=s.maxTextures&&je("WebGLTextures: Trying to use "+(v+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,v}function F(v){let _=[];return _.push(v.wrapS),_.push(v.wrapT),_.push(v.wrapR||0),_.push(v.magFilter),_.push(v.minFilter),_.push(v.anisotropy),_.push(v.internalFormat),_.push(v.format),_.push(v.type),_.push(v.generateMipmaps),_.push(v.mipmapsAutoUpdate),_.push(v.premultiplyAlpha),_.push(v.flipY),_.push(v.unpackAlignment),_.push(v.colorSpace),_.join()}function U(v,_){let V=n.get(v);if(v.isVideoTexture&&$e(v),v.isRenderTargetTexture===!1&&v.isExternalTexture!==!0&&v.version>0&&V.__version!==v.version){let re=v.image;if(re===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{G(V,v,_);return}}else v.isExternalTexture&&(V.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function ee(v,_){let V=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&V.__version!==v.version){G(V,v,_);return}else v.isExternalTexture&&(V.__webglTexture=v.sourceTexture?v.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function C(v,_){let V=n.get(v);if(v.isRenderTargetTexture===!1&&v.version>0&&V.__version!==v.version){G(V,v,_);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function D(v,_){let V=n.get(v);if(v.version>0&&V.__version!==v.version){xe(V,v,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let q={[qt]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[tn]:i.MIRRORED_REPEAT},Y={[Lt]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[Gc]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[zu]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},j={[Hu]:i.NEVER,[Kc]:i.ALWAYS,[Wu]:i.LESS,[Yc]:i.LEQUAL,[Xu]:i.EQUAL,[Zc]:i.GEQUAL,[qu]:i.GREATER,[Yu]:i.NOTEQUAL};function ie(v,_){let V=_.magFilter,re=_.minFilter;if(_.type===un&&_.format!==zn&&_.format!==Xn&&e.has("OES_texture_float_linear")===!1&&((V!==Lt||re!==Lt&&re!==Xa)&&Bn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Lt,re=re!==Lt&&re!==Ut&&_.mipmaps.length>0?Xa:Lt),i.texParameteri(v,i.TEXTURE_WRAP_S,q[_.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,q[_.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,q[_.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,Y[V]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,Y[re]),_.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,j[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Lt||_.minFilter!==Gc&&_.minFilter!==ci||_.type===un&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let oe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,oe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function pe(v,_){let V=!1;v.__webglInit===void 0&&(v.__webglInit=!0,_.addEventListener("dispose",k),I(_));let re=_.source,oe=p.get(re);oe===void 0&&(oe={},p.set(re,oe));let me=F(_);if(me!==v.__cacheKey){oe[me]===void 0&&(oe[me]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),oe[me].usedTimes++;let _e=oe[v.__cacheKey];_e!==void 0&&(oe[v.__cacheKey].usedTimes--,_e.usedTimes===0&&X(_)),v.__cacheKey=me,v.__webglTexture=oe[me].texture}return V}function ae(v,_,V){return Math.floor(Math.floor(v/V)/_)}function se(v,_,V,re){let me=v.updateRanges;if(me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,V,re,_.data);else{me.sort((Pe,O)=>Pe.start-O.start);let _e=0;for(let Pe=1;Pe<me.length;Pe++){let O=me[_e],fe=me[Pe],ye=O.start+O.count,Re=ae(fe.start,_.width,4),De=ae(O.start,_.width,4);fe.start<=ye+1&&Re===De&&ae(fe.start+fe.count-1,_.width,4)===Re?O.count=Math.max(O.count,fe.start+fe.count-O.start):(++_e,me[_e]=fe)}me.length=_e+1;let ue=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Pe=0,O=me.length;Pe<O;Pe++){let fe=me[Pe],ye=Math.floor(fe.start/4),Re=Math.ceil(fe.count/4),De=ye%_.width,Ne=Math.floor(ye/_.width),Qe=Re,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,De,Ne,Qe,Se,V,re,_.data)}v.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ue),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function G(v,_,V){let re=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(re=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(re=i.TEXTURE_3D);let oe=pe(v,_),me=_.source;t.bindTexture(re,v.__webglTexture,i.TEXTURE0+V);let _e=n.get(me);if(me.version!==_e.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let Se=ut.getPrimaries(ut.workingColorSpace),qe=_.colorSpace===Ft?null:ut.getPrimaries(_.colorSpace),Oe=_.colorSpace===Ft||Se===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let de=y(_.image,!1,s.maxTextureSize);de=Ge(_,de);let Te=r.convert(_.format,_.colorSpace),Pe=r.convert(_.type),O=w(_.internalFormat,Te,Pe,_.normalized,_.colorSpace,_.isVideoTexture);ie(re,_);let fe,ye=_.mipmaps,Re=_.isVideoTexture!==!0,De=_e.__version===void 0||oe===!0,Ne=me.dataReady,Qe=S(_,de);if(_.isDepthTexture)O=d(_.format===Xn,_.type),De&&(Re?t.texStorage2D(i.TEXTURE_2D,1,O,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,O,de.width,de.height,0,Te,Pe,null));else if(_.isDataTexture)if(ye.length>0){Re&&De&&t.texStorage2D(i.TEXTURE_2D,Qe,O,ye[0].width,ye[0].height);for(let Se=0,qe=ye.length;Se<qe;Se++)fe=ye[Se],Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,fe.width,fe.height,Te,Pe,fe.data):t.texImage2D(i.TEXTURE_2D,Se,O,fe.width,fe.height,0,Te,Pe,fe.data);_.generateMipmaps=!1}else Re?(De&&t.texStorage2D(i.TEXTURE_2D,Qe,O,de.width,de.height),Ne&&se(_,de,Te,Pe)):t.texImage2D(i.TEXTURE_2D,0,O,de.width,de.height,0,Te,Pe,de.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Re&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,O,ye[0].width,ye[0].height,de.depth);for(let Se=0,qe=ye.length;Se<qe;Se++)if(fe=ye[Se],_.format!==xn)if(Te!==null)if(Re){if(Ne)if(_.layerUpdates.size>0){let Oe=il(fe.width,fe.height,_.format,_.type);for(let Ie of _.layerUpdates){let st=fe.data.subarray(Ie*Oe/fe.data.BYTES_PER_ELEMENT,(Ie+1)*Oe/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Ie,fe.width,fe.height,1,Te,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,fe.width,fe.height,de.depth,Te,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,O,fe.width,fe.height,de.depth,0,fe.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,fe.width,fe.height,de.depth,Te,Pe,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,O,fe.width,fe.height,de.depth,0,Te,Pe,fe.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Re&&De&&t.texStorage2D(i.TEXTURE_2D,Qe,O,ye[0].width,ye[0].height);for(let Se=0,qe=ye.length;Se<qe;Se++)fe=ye[Se],_.format!==xn?Te!==null?Re?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,fe.width,fe.height,Te,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,O,fe.width,fe.height,0,fe.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,fe.width,fe.height,Te,Pe,fe.data):t.texImage2D(i.TEXTURE_2D,Se,O,fe.width,fe.height,0,Te,Pe,fe.data)}else if(_.isDataArrayTexture)if(Re){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,O,de.width,de.height,de.depth),Ne)if(_.layerUpdates.size>0){let Se=il(de.width,de.height,_.format,_.type);for(let qe of _.layerUpdates){let Oe=de.data.subarray(qe*Se/de.data.BYTES_PER_ELEMENT,(qe+1)*Se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,de.width,de.height,1,Te,Pe,Oe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Pe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,O,de.width,de.height,de.depth,0,Te,Pe,de.data);else if(_.isData3DTexture)Re?(De&&t.texStorage3D(i.TEXTURE_3D,Qe,O,de.width,de.height,de.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Pe,de.data)):t.texImage3D(i.TEXTURE_3D,0,O,de.width,de.height,de.depth,0,Te,Pe,de.data);else if(_.isFramebufferTexture){if(De)if(Re)t.texStorage2D(i.TEXTURE_2D,Qe,O,de.width,de.height);else{let Se=de.width,qe=de.height;for(let Oe=0;Oe<Qe;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,O,Se,qe,0,Te,Pe,null),Se>>=1,qe>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Se=i.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==Se){Se.appendChild(de),f.add(_),Se.onpaint=st=>{let yt=st.changedElements;for(let Tn of f)yt.includes(Tn.image)&&(Tn.needsUpdate=!0)},Se.requestPaint();return}let qe;try{qe=Se.getElementImageDefaultSize(de)}catch(st){if(st.name!=="InvalidStateError")throw st;Se.requestPaint();return}let Oe=Math.ceil(qe.width),Ie=Math.ceil(qe.height);if(Oe===0||Ie===0)return;(De||v.__width!==Oe||v.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Oe,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),v.__width=Oe,v.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,de,{width:Oe,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Re&&De){let Se=W(ye[0]);t.texStorage2D(i.TEXTURE_2D,Qe,O,Se.width,Se.height)}for(let Se=0,qe=ye.length;Se<qe;Se++)fe=ye[Se],Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Te,Pe,fe):t.texImage2D(i.TEXTURE_2D,Se,O,Te,Pe,fe);_.generateMipmaps=!1}else if(Re){if(De){let Se=W(de);t.texStorage2D(i.TEXTURE_2D,Qe,O,Se.width,Se.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Pe,de)}else t.texImage2D(i.TEXTURE_2D,0,O,Te,Pe,de);R(_)&&_.mipmapsAutoUpdate===!0&&M(re),_e.__version=me.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function xe(v,_,V){if(_.image.length!==6)return;let re=pe(v,_),oe=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+V);let me=n.get(oe);if(oe.version!==me.__version||re===!0){t.activeTexture(i.TEXTURE0+V);let _e=ut.getPrimaries(ut.workingColorSpace),ue=_.colorSpace===Ft?null:ut.getPrimaries(_.colorSpace),de=_.colorSpace===Ft||_e===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Te=_.isCompressedTexture||_.image[0].isCompressedTexture,Pe=_.image[0]&&_.image[0].isDataTexture,O=[];for(let Ie=0;Ie<6;Ie++)!Te&&!Pe?O[Ie]=y(_.image[Ie],!0,s.maxCubemapSize):O[Ie]=Pe?_.image[Ie].image:_.image[Ie],O[Ie]=Ge(_,O[Ie]);let fe=O[0],ye=r.convert(_.format,_.colorSpace),Re=r.convert(_.type),De=w(_.internalFormat,ye,Re,_.normalized,_.colorSpace),Ne=_.isVideoTexture!==!0,Qe=me.__version===void 0||re===!0,Se=oe.dataReady,qe=S(_,fe);ie(i.TEXTURE_CUBE_MAP,_);let Oe;if(_.isDepthTexture){if(De=d(_.format===Xn,_.type),Qe)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,fe.width,fe.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,fe.width,fe.height,0,ye,Re,null)}else if(Te){Ne&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,De,fe.width,fe.height);for(let Ie=0;Ie<6;Ie++){Oe=O[Ie].mipmaps;for(let st=0;st<Oe.length;st++){let yt=Oe[st];_.format!==xn?ye!==null?Ne?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,0,0,yt.width,yt.height,ye,yt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,De,yt.width,yt.height,0,yt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,0,0,yt.width,yt.height,ye,Re,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,De,yt.width,yt.height,0,ye,Re,yt.data)}}}else{if(Oe=_.mipmaps,Ne&&Qe){Oe.length>0&&qe++;let Ie=W(O[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,De,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Pe){Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,O[Ie].width,O[Ie].height,ye,Re,O[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,O[Ie].width,O[Ie].height,0,ye,Re,O[Ie].data);for(let st=0;st<Oe.length;st++){let Tn=Oe[st].image[Ie].image;Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,0,0,Tn.width,Tn.height,ye,Re,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,De,Tn.width,Tn.height,0,ye,Re,Tn.data)}}else{Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ye,Re,O[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,ye,Re,O[Ie]);for(let st=0;st<Oe.length;st++){let yt=Oe[st];Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,0,0,ye,Re,yt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,De,ye,Re,yt.image[Ie])}}}R(_)&&_.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),me.__version=oe.version,_.onUpdate&&_.onUpdate(_)}v.__version=_.version}function Me(v,_,V,re,oe,me){let _e=r.convert(V.format,V.colorSpace),ue=r.convert(V.type),de=w(V.internalFormat,_e,ue,V.normalized,V.colorSpace),Te=n.get(_),Pe=n.get(V);if(Pe.__renderTarget=_,!Te.__hasExternalTextures){let O=Math.max(1,_.width>>me),fe=Math.max(1,_.height>>me);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,me,de,O,fe,_.depth,0,_e,ue,null):t.texImage2D(oe,me,de,O,fe,0,_e,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,re,oe,Pe.__webglTexture,0,Le(_)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,re,oe,Pe.__webglTexture,me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(v,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,v),_.depthBuffer){let re=_.depthTexture,oe=re&&re.isDepthTexture?re.type:null,me=d(_.stencilBuffer,oe),_e=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(_),me,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(_),me,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,me,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,v)}else{let re=_.textures;for(let oe=0;oe<re.length;oe++){let me=re[oe],_e=r.convert(me.format,me.colorSpace),ue=r.convert(me.type),de=w(me.internalFormat,_e,ue,me.normalized,me.colorSpace);ve(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(_),de,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(_),de,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,de,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ve(v,_,V){let re=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(_.depthTexture);oe.__renderTarget=_;let me=re?_.depthTexture.image[0]:_.depthTexture.image;(!oe.__webglTexture||me.width!==_.width||me.height!==_.height)&&(me.width=_.width,me.height=_.height,_.depthTexture.needsUpdate=!0),re?D(_.depthTexture,0):U(_.depthTexture,0);let _e=oe.__webglTexture,ue=Le(_),de=re?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Te=_.depthTexture.format===Xn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===zn)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,de,_e,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Te,de,_e,0);else if(_.depthTexture.format===Xn)ve(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,de,_e,0,ue):i.framebufferTexture2D(i.FRAMEBUFFER,Te,de,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(v){let _=n.get(v),V=v.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==v.depthTexture){let re=v.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),re){let oe=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,re.removeEventListener("dispose",oe)};re.addEventListener("dispose",oe),_.__depthDisposeCallback=oe}_.__boundDepthTexture=re}if(v.depthTexture&&!_.__autoAllocateDepthBuffer)if(V)for(let re=0;re<6;re++)Ve(_.__webglFramebuffer[re],v,re);else v.texture.mipmaps.length>0?Ve(_.__webglFramebuffer[0],v,0):Ve(_.__webglFramebuffer,v,0);else if(V){_.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[re]),_.__webglDepthbuffer[re]===void 0)_.__webglDepthbuffer[re]=i.createRenderbuffer(),we(_.__webglDepthbuffer[re],v,!1);else{let oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=_.__webglDepthbuffer[re];i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}}else if(v.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),we(_.__webglDepthbuffer,v,!1);else{let oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,me),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(v,_,V){let re=n.get(v);_!==void 0&&Me(re.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Ae(v)}function Ye(v){let _=v.texture,V=n.get(v),re=n.get(_);v.addEventListener("dispose",Z),I(v);let oe=v.textures,me=v.isWebGLCubeRenderTarget===!0,_e=oe.length>1;if(_e||(re.__webglTexture===void 0&&(re.__webglTexture=i.createTexture()),re.__version=_.version,a.memory.textures++),me){V.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(_.mipmaps.length>0){V.__webglFramebuffer[ue]=[];for(let de=0;de<_.mipmaps.length;de++)V.__webglFramebuffer[ue][de]=i.createFramebuffer()}else V.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(_.mipmaps.length>0){V.__webglFramebuffer=[];for(let ue=0;ue<_.mipmaps.length;ue++)V.__webglFramebuffer[ue]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ue=0,de=oe.length;ue<de;ue++){let Te=n.get(oe[ue]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(v.samples>0&&ve(v)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ue=0;ue<oe.length;ue++){let de=oe[ue];V.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ue]);let Te=r.convert(de.format,de.colorSpace),Pe=r.convert(de.type),O=w(de.internalFormat,Te,Pe,de.normalized,de.colorSpace,v.isXRRenderTarget===!0),fe=Le(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,O,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,V.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),we(V.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(me){t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture),ie(i.TEXTURE_CUBE_MAP,_);for(let ue=0;ue<6;ue++)if(_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)Me(V.__webglFramebuffer[ue][de],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,de);else Me(V.__webglFramebuffer[ue],v,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);R(_)?M(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ue=0,de=oe.length;ue<de;ue++){let Te=oe[ue],Pe=n.get(Te),O=i.TEXTURE_2D;(v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(O=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,Pe.__webglTexture),ie(O,Te),Me(V.__webglFramebuffer,v,Te,i.COLOR_ATTACHMENT0+ue,O,0),R(Te)&&M(O)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ue=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,re.__webglTexture),ie(ue,_),_.mipmaps.length>0)for(let de=0;de<_.mipmaps.length;de++)Me(V.__webglFramebuffer[de],v,_,i.COLOR_ATTACHMENT0,ue,de);else Me(V.__webglFramebuffer,v,_,i.COLOR_ATTACHMENT0,ue,0);R(_)?M(ue):_.mipmaps.length>0&&i.texParameteri(ue,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}v.depthBuffer&&Ae(v)}function $(v){let _=v.textures;for(let V=0,re=_.length;V<re;V++){let oe=_[V];if(R(oe)&&oe.mipmapsAutoUpdate===!0){let me=E(v),_e=n.get(oe).__webglTexture;t.bindTexture(me,_e),M(me),t.unbindTexture()}}}let ht=[];function be(v){if(v.samples>0){if(ve(v)===!1){let _=v.textures,V=v.width,re=v.height,oe=i.COLOR_BUFFER_BIT,me=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(v),ue=_.length>1;if(ue)for(let Te=0;Te<_.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),v.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Te=0;Te<_.length;Te++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Te]);let Pe=n.get(_[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,V,re,0,0,V,re,oe,i.NEAREST),c===!0&&(ht.length=0,ht.push(i.COLOR_ATTACHMENT0+Te),v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&ht.push(me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let Te=0;Te<_.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Te]);let Pe=n.get(_[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.storeMultisampledDepthBuffer===!1&&c){let _=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Le(v){return Math.min(s.maxSamples,v.samples)}function ve(v){let _=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function $e(v){let _=a.render.frame;u.get(v)!==_&&(u.set(v,_),v.update())}function Ge(v,_){let V=v.colorSpace,re=v.format,oe=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||V!==Ys&&V!==Ft&&(ut.getTransfer(V)===xt?(re!==xn||oe!==Zt)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):et("WebGLTextures: Unsupported texture color space:",V)),_}function W(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=z,this.getTextureUnits=te,this.setTextureUnits=ne,this.setTexture2D=U,this.setTexture2DArray=ee,this.setTexture3D=C,this.setTextureCube=D,this.rebindTextures=Ce,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ve,this.dispose=L}function $g(i,e){function t(n,s=Ft){let r,a=ut.getTransfer(s);if(n===Zt)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kc)return i.BYTE;if(n===Vc)return i.SHORT;if(n===ws)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===qc)return i.RGB;if(n===xn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===Xn)return i.DEPTH_STENCIL;if(n===As)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===dr||n===fr||n===pr||n===mr)if(a===xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ja||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===gr||n===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===lo||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===_o||n===vo||n===yo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===wo||n===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===To||n===Eo||n===xr||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,fl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:Qg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pl=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,f=null,h=null,p=null,x=null,b=typeof XRWebGLBinding<"u",g=new fl,m={},y=t.getContextAttributes(),R=null,M=null,E=[],w=[],d=new Be,S=null,I=null,T=new cn;T.viewport=new vt;let k=new cn;k.viewport=new vt;let Z=[T,k],B=new Ha,K=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let U=E[F];return U===void 0&&(U=new xs,E[F]=U),U.getTargetRaySpace()},this.getControllerGrip=function(F){let U=E[F];return U===void 0&&(U=new xs,E[F]=U),U.getGripSpace()},this.getHand=function(F){let U=E[F];return U===void 0&&(U=new xs,E[F]=U),U.getHandSpace()};function J(F){let U=w.indexOf(F.inputSource);if(U===-1)return;let ee=E[U];ee!==void 0&&(ee.update(F.inputSource,F.frame,l||a),ee.dispatchEvent({type:F.type,data:F.inputSource}))}function X(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",P);for(let F=0;F<E.length;F++){let U=w[F];U!==null&&(w[F]=null,E[F].disconnect(U))}K=null,L=null,g.reset();for(let F in m)delete m[F];if(e.setRenderTarget(R),p=null,h=null,f=null,s=null,M=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(d.width,d.height,!1),I!==null){let F=I.camera;F.fov=I.fov,F.zoom=I.zoom,F.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",X),s.addEventListener("inputsourceschange",P),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,C=null,D=null;y.depth&&(D=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=y.stencil?Xn:zn,C=y.stencil?Hi:Dn);let q={colorFormat:t.RGBA8,depthFormat:D,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(q),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new ln(h.textureWidth,h.textureHeight,{format:xn,type:Zt,depthTexture:new ri(h.textureWidth,h.textureHeight,C,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ln(p.framebufferWidth,p.framebufferHeight,{format:xn,type:Zt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(F){for(let U=0;U<F.removed.length;U++){let ee=F.removed[U],C=w.indexOf(ee);C>=0&&(w[C]=null,E[C].disconnect(ee))}for(let U=0;U<F.added.length;U++){let ee=F.added[U],C=w.indexOf(ee);if(C===-1){for(let q=0;q<E.length;q++)if(q>=w.length){w.push(ee),C=q;break}else if(w[q]===null){w[q]=ee,C=q;break}if(C===-1)break}let D=E[C];D&&D.connect(ee)}}function N(F,U){U===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(U.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;let U=F.near,ee=F.far;g.texture!==null&&(g.depthNear>0&&(U=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),B.near=k.near=T.near=U,B.far=k.far=T.far=ee,(K!==B.near||L!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),K=B.near,L=B.far),B.layers.mask=F.layers.mask|6,T.layers.mask=B.layers.mask&-5,k.layers.mask=B.layers.mask&-3;let C=F.parent,D=B.cameras;N(B,C);for(let q=0;q<D.length;q++)N(D[q],C);B.projectionMatrix.copy(T.projectionMatrix),B.projectionMatrixInverse.copy(T.projectionMatrixInverse),I===null&&F.isPerspectiveCamera&&(I={camera:F,fov:F.fov,zoom:F.zoom}),z(F,B,C)};function z(F,U,ee){ee===null?F.matrix.copy(U.matrixWorld):(F.matrix.copy(ee.matrixWorld),F.matrix.invert(),F.matrix.multiply(U.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(U.projectionMatrix),F.projectionMatrixInverse.copy(U.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=ma*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(F){c=F,h!==null&&(h.fixedFoveation=F),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=F)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(F){return m[F]};let te=null;function ne(F,U){if(u=U.getViewerPose(l||a),x=U,u!==null){let ee=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let C=!1;ee.length!==B.cameras.length&&(B.cameras.length=0,C=!0);for(let j=0;j<ee.length;j++){let ie=ee[j],pe=null;if(p!==null)pe=p.getViewport(ie);else{let se=f.getViewSubImage(h,ie);pe=se.viewport,j===0&&(e.setRenderTargetTextures(M,se.colorTexture,se.depthStencilTexture),e.setRenderTarget(M))}let ae=Z[j];ae===void 0&&(ae=new cn,ae.layers.enable(j),ae.viewport=new vt,Z[j]=ae),ae.matrix.fromArray(ie.transform.matrix),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.projectionMatrix.fromArray(ie.projectionMatrix),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert(),ae.viewport.set(pe.x,pe.y,pe.width,pe.height),j===0&&(B.matrix.copy(ae.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),C===!0&&B.cameras.push(ae)}let D=s.enabledFeatures;if(D&&D.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=n.getBinding();let j=f.getDepthInformation(ee[0]);j&&j.isValid&&j.texture&&g.init(j,s.renderState)}if(D&&D.includes("camera-access")&&b){e.state.unbindTexture(),f=n.getBinding();for(let j=0;j<ee.length;j++){let ie=ee[j].camera;if(ie){let pe=m[ie];pe||(pe=new tr,m[ie]=pe);let ae=f.getCameraImage(ie);pe.sourceTexture=ae}}}}for(let ee=0;ee<E.length;ee++){let C=w[ee],D=E[ee];C!==null&&D!==void 0&&D.update(C,U,l||a)}te&&te(F,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),x=null}let ge=new wh;ge.setAnimationLoop(ne),this.setAnimationLoop=function(F){te=F},this.dispose=function(){}}},ex=new dt,Nh=new it;Nh.set(-1,0,0,0,1,0,0,0,1);function tx(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,el(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,R,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,y,R):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===zt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===zt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=e.get(m),R=y.envMap,M=y.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(M)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Nh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,y,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let y=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nx(i,e,t,n){let s={},r={};function a(y,R){let M=R.program;n.uniformBlockBinding(y,M,s[y.id])}function o(y,R){let M=s[y.id];M===void 0&&(x(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",g));let E=R.program;n.updateUBOMapping(y,E);let w=e.render.frame;r[y.id]!==w&&(l(y),r[y.id]=w)}function c(y){let R=i.createBuffer(),M=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(y){let R=s[y.id],M=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,d=M.length;w<d;w++){let S=M[w];if(Array.isArray(S))for(let I=0,T=S.length;I<T;I++)u(S[I],w,I,E);else u(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,R,M,E){if(h(y,R,M,E)===!0){let w=y.__offset,d=y.value;if(Array.isArray(d)){let S=0;for(let I=0;I<d.length;I++){let T=d[I],k=b(T,!0);f(T,y.__data,S),S+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function f(y,R,M){typeof y=="number"||typeof y=="boolean"?R[M]=y:y.isMatrix3?(R[M]=y.elements[0],R[M+1]=y.elements[1],R[M+2]=y.elements[2],R[M+3]=0,R[M+4]=y.elements[3],R[M+5]=y.elements[4],R[M+6]=y.elements[5],R[M+7]=0,R[M+8]=y.elements[6],R[M+9]=y.elements[7],R[M+10]=y.elements[8],R[M+11]=0):ArrayBuffer.isView(y)?R.set(y.subarray(0,R.length-M),M):y.toArray(R,M)}function h(y,R,M,E){let w=y.value,d=R+"_"+M;if(Array.isArray(w)){E[d]===void 0&&(E[d]=[]);let S=E[d],I=!1;for(let T=0;T<w.length;T++)p(w[T],S,T)===!0&&(I=!0);return I}return p(w,E,d)}function p(y,R,M){if(R[M]===void 0)return typeof y=="number"||typeof y=="boolean"?R[M]=y:ArrayBuffer.isView(y)?R[M]=y.slice():R[M]=y.clone(),!0;{let E=R[M];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return R[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function x(y){let R=y.uniforms,M=0,E=16;for(let d=0,S=R.length;d<S;d++){let I=Array.isArray(R[d])?R[d]:[R[d]];for(let T=0,k=I.length;T<k;T++){let Z=I[T],B=Array.isArray(Z.value)?Z.value:[Z.value],K=Array.isArray(R[d])||Array.isArray(Z.value),L=M;for(let X=0,P=B.length;X<P;X++){let N=B[X],z=b(N,K),te=M%E,ne=te%z.boundary,ge=te+ne;M+=ne,ge!==0&&E-ge<z.storage&&(M+=E-ge),X===0&&(L=M),M+=z.storage}let J=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new J((M-L)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=L}}let w=M%E;return w>0&&(M+=E-w),y.__size=M,y.__cache={},this}function b(y,R){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):je("WebGLRenderer: Unsupported uniform value type.",y),R===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(y){let R=y.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var ix=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),qn=null;function sx(){return qn===null&&(qn=new Qs(ix,16,16,Ei,gn),qn.name="DFG_LUT",qn.minFilter=Ut,qn.magFilter=Ut,qn.wrapS=yn,qn.wrapT=yn,qn.generateMipmaps=!1,qn.needsUpdate=!0),qn}var No=class{constructor(e={}){let{canvas:t=Ku(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Zt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=p,g=new Set([$a,Ja,Ka]),m=new Set([Zt,Dn,ws,Hi,Ya,Za]),y=new Uint32Array(4),R=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,d=[],S=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,k=!1,Z=null,B=null,K=null,L=null;this._outputColorSpace=Ct;let J=0,X=0,P=null,N=-1,z=null,te=new vt,ne=new vt,ge=null,F=new He(0),U=0,ee=t.width,C=t.height,D=1,q=null,Y=null,j=new vt(0,0,ee,C),ie=new vt(0,0,ee,C),pe=!1,ae=new vi,se=new va,G=!1,xe=!1,Me=new dt,we=new H,Ve=new vt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ye(){return P===null?D:1}let $=n;function ht(A,Q){return t.getContext(A,Q)}let be,Le,ve,$e,Ge,W,v,_,V,re,oe,me,_e,ue,de,Te,Pe,O,fe,ye,Re,De,Ne;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),$===null){let Q="webgl2";if($=ht(Q,A),$===null)throw ht(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(A){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),et("WebGLRenderer: "+A.message),A}function Qe(){be=new m0($),be.init(),Re=new $g($,be),Le=new s0($,be,e,Re),ve=new Kg($,be),Le.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),B=$.createFramebuffer(),K=$.createFramebuffer(),L=$.createFramebuffer(),$e=new _0($),Ge=new Ug,W=new Jg($,be,ve,Ge,Le,Re,$e),v=new p0(T),_=new xf($),De=new n0($,_),V=new g0($,_,$e,De),re=new y0($,V,_,De,$e),O=new v0($,Le,W),de=new r0(Ge),oe=new Ng(T,v,be,Le,De,de),me=new tx(T,Ge),_e=new Og,ue=new Hg(be),Pe=new t0(T,v,ve,re,x,c),Te=new Zg(T,re,Le),Ne=new nx($,$e,Le,ve),fe=new i0($,be,$e),ye=new x0($,be,$e),$e.programs=oe.programs,T.capabilities=Le,T.extensions=be,T.properties=Ge,T.renderLists=_e,T.shadowMap=Te,T.state=ve,T.info=$e}b!==Zt&&(I=new S0(b,t.width,t.height,o,s,r));let Se=new pl(T,$);this.xr=Se,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){let A=be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(A){A===void 0||A===D||(D=A,this.setSize(ee,C,!1))},this.getSize=function(A){return A.set(ee,C)},this.setSize=function(A,Q,he=!0){if(Se.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=A,C=Q,t.width=Math.floor(A*D),t.height=Math.floor(Q*D),he===!0&&(t.style.width=A+"px",t.style.height=Q+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,Q)},this.getDrawingBufferSize=function(A){return A.set(ee*D,C*D).floor()},this.setDrawingBufferSize=function(A,Q,he){ee=A,C=Q,D=he,t.width=Math.floor(A*he),t.height=Math.floor(Q*he),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,A,Q)},this.setEffects=function(A){if(b===Zt){et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let Q=0;Q<A.length;Q++)if(A[Q].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(te)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,Q,he,ce){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,Q,he,ce),ve.viewport(te.copy(j).multiplyScalar(Ye()).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,Q,he,ce){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,Q,he,ce),ve.scissor(ne.copy(ie).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){ve.setScissorTest(pe=A)},this.setOpaqueSort=function(A){q=A},this.setTransparentSort=function(A){Y=A},this.getClearColor=function(A){return A.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(A=!0,Q=!0,he=!0){let ce=0;if(A){let le=!1;if(P!==null){let Ue=P.texture.format;le=g.has(Ue)}if(le){let Ue=P.texture.type,We=m.has(Ue),Fe=Pe.getClearColor(),ke=Pe.getClearAlpha(),Je=Fe.r,tt=Fe.g,lt=Fe.b;We?(y[0]=Je,y[1]=tt,y[2]=lt,y[3]=ke,$.clearBufferuiv($.COLOR,0,y)):(R[0]=Je,R[1]=tt,R[2]=lt,R[3]=ke,$.clearBufferiv($.COLOR,0,R))}else ce|=$.COLOR_BUFFER_BIT}Q&&(ce|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),he&&(ce|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ce!==0&&$.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),I!==null&&I.dispose(),Pe.dispose(),_e.dispose(),ue.dispose(),W.dispose(),Ge.dispose(),v.dispose(),re.dispose(),V.dispose(),De.dispose(),Ne.dispose(),oe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Rl),Se.removeEventListener("sessionend",Cl),Ri.stop()};function qe(A){A.preventDefault(),$c("WebGLRenderer: Context Lost."),k=!0}function Oe(){$c("WebGLRenderer: Context Restored."),k=!1;let A=$e.autoReset,Q=Te.enabled,he=Te.autoUpdate,ce=Te.needsUpdate,le=Te.type;Qe(),$e.autoReset=A,Te.enabled=Q,Te.autoUpdate=he,Te.needsUpdate=ce,Te.type=le}function Ie(A){et("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){let Q=A.target;Q.removeEventListener("dispose",st),yt(Q)}function yt(A){Tn(A),Ge.remove(A)}function Tn(A){let Q=Ge.get(A).programs;Q!==void 0&&(Q.forEach(function(he){oe.releaseProgram(he)}),(A.isShaderMaterial||A.isNodeMaterial)&&oe.releaseShaderCache(A))}this.renderBufferDirect=function(A,Q,he,ce,le,Ue){Q===null&&(Q=Ae);let We=le.isMesh&&le.matrixWorld.determinantAffine()<0,Fe=ld(A,Q,he,ce,le);ve.setMaterial(ce,We);let ke=he.index,Je=1;if(ce.wireframe===!0){if(ke=V.getWireframeAttribute(he),ke===void 0)return;Je=2}let tt=he.drawRange,lt=he.attributes.position,Ze=tt.start*Je,ct=(tt.start+tt.count)*Je;Ue!==null&&(Ze=Math.max(Ze,Ue.start*Je),ct=Math.min(ct,(Ue.start+Ue.count)*Je)),ke!==null?(Ze=Math.max(Ze,0),ct=Math.min(ct,ke.count)):lt!=null&&(Ze=Math.max(Ze,0),ct=Math.min(ct,lt.count));let Dt=ct-Ze;if(Dt<0||Dt===1/0)return;De.setup(le,ce,Fe,he,ke);let wt,St=fe;if(ke!==null&&(wt=_.get(ke),St=ye,St.setIndex(wt)),le.isMesh)ce.wireframe===!0?(ve.setLineWidth(ce.wireframeLinewidth*Ye()),St.setMode($.LINES)):St.setMode($.TRIANGLES);else if(le.isLine){let $t=ce.linewidth;$t===void 0&&($t=1),ve.setLineWidth($t*Ye()),le.isLineSegments?St.setMode($.LINES):le.isLineLoop?St.setMode($.LINE_LOOP):St.setMode($.LINE_STRIP)}else le.isPoints?St.setMode($.POINTS):le.isSprite&&St.setMode($.TRIANGLES);if(le.isBatchedMesh)if(be.get("WEBGL_multi_draw"))St.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let $t=le._multiDrawStarts,Xe=le._multiDrawCounts,on=le._multiDrawCount,mt=ke?_.get(ke).bytesPerElement:1,Ci=Ge.get(ce).currentProgram.getUniforms();for(let Qt=0;Qt<on;Qt++)Ci.setValue($,"_gl_DrawID",Qt),St.render($t[Qt]/mt,Xe[Qt])}else if(le.isInstancedMesh)St.renderInstances(Ze,Dt,le.count);else if(he.isInstancedBufferGeometry){let $t=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Xe=Math.min(he.instanceCount,$t);St.renderInstances(Ze,Dt,Xe)}else St.render(Ze,Dt)};function El(A,Q,he,ce){Z!==null&&A.isNodeMaterial&&Z.setObject(ce,A),G===!0&&de.setState(A,he,!1),A.transparent===!0&&A.side===Vt&&A.forceSinglePass===!1?(A.side=zt,A.needsUpdate=!0,Os(A,Q,ce),A.side=Ai,A.needsUpdate=!0,Os(A,Q,ce),A.side=Vt):Os(A,Q,ce)}this.compile=function(A,Q,he=null){he===null&&(he=A),Z!==null&&Z.renderStart(A,Q,he),w=ue.get(he),w.init(Q),S.push(w),he.traverseVisible(function(le){le.isLight&&le.layers.test(Q.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),A!==he&&A.traverseVisible(function(le){le.isLight&&le.layers.test(Q.layers)&&(w.pushLight(le),le.castShadow&&w.pushShadow(le))}),w.setupLights(),Z!==null&&Z.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,G=de.init(this.clippingPlanes,xe),G===!0&&de.setGlobalState(this.clippingPlanes,Q),Z!==null&&Te.render(w.state.shadowsArray,he,Q);let ce=new Set;return A.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ue=le.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let Fe=Ue[We];El(Fe,he,Q,le),ce.add(Fe)}else El(Ue,he,Q,le),ce.add(Ue)}),w=S.pop(),Z!==null&&Z.renderEnd(),ce},this.compileAsync=function(A,Q,he=null){let ce=this.compile(A,Q,he);return new Promise(le=>{function Ue(){if(ce.forEach(function(We){let ke=Ge.get(We).currentProgram;(ke===void 0||ke.isReady())&&ce.delete(We)}),ce.size===0){le(A);return}setTimeout(Ue,10)}be.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let qo=null;function od(A){qo&&qo(A)}function Rl(){Ri.stop()}function Cl(){Ri.start()}let Ri=new wh;Ri.setAnimationLoop(od),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(A){qo=A,Se.setAnimationLoop(A),A===null?Ri.stop():Ri.start()},Se.addEventListener("sessionstart",Rl),Se.addEventListener("sessionend",Cl),this.render=function(A,Q){if(Q!==void 0&&Q.isCamera!==!0){et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;Z!==null&&Z.renderStart(A,Q);let he=Se.enabled===!0&&Se.isPresenting===!0,ce=I!==null&&(P===null||he)&&I.begin(T,P);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Q),Q=Se.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,Q,P),w=ue.get(A,S.length),w.init(Q),w.state.textureUnits=W.getTextureUnits(),S.push(w),Me.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?se.setFromArrayCamera(Q):ae.setFromProjectionMatrix(Me,Mn,Q.reversedDepth),xe=this.localClippingEnabled,G=de.init(this.clippingPlanes,xe),E=_e.get(A,d.length),E.init(),d.push(E),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let We=T.xr.getDepthSensingMesh();We!==null&&Yo(We,Q,-1/0,T.sortObjects)}Yo(A,Q,0,T.sortObjects),E.finish(),Z!==null&&Z.updateLights(w.state.lightsArray),T.sortObjects===!0&&E.sort(q,Y),Ce=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ce&&Pe.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),G===!0&&de.beginShadows();let le=w.state.shadowsArray;if(Te.render(le,A,Q),G===!0&&de.endShadows(),(ce&&I.hasRenderPass())===!1){let We=E.opaque,Fe=E.transmissive;if(w.setupLights(),Q.isArrayCamera){let ke=Q.cameras;if(Fe.length>0)for(let Je=0,tt=ke.length;Je<tt;Je++){let lt=ke[Je];Pl(We,Fe,A,lt)}Ce&&Pe.render(A);for(let Je=0,tt=ke.length;Je<tt;Je++){let lt=ke[Je];Il(E,A,lt,lt.viewport)}}else Fe.length>0&&Pl(We,Fe,A,Q),Ce&&Pe.render(A),Il(E,A,Q)}P!==null&&X===0&&(W.updateMultisampleRenderTarget(P),W.updateRenderTargetMipmap(P)),ce&&I.end(T),A.isScene===!0&&A.onAfterRender(T,A,Q),De.resetDefaultState(),N=-1,z=null,S.pop(),S.length>0?(w=S[S.length-1],W.setTextureUnits(w.state.textureUnits),G===!0&&de.setGlobalState(T.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,Z!==null&&Z.renderEnd()};function Yo(A,Q,he,ce){if(A.visible===!1)return;if(A.layers.test(Q.layers)){if(A.isGroup)he=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(Q);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let We=Q.isArrayCamera?se:ae;if(!A.frustumCulled||A.intersectsFrustum(We)){ce&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Me);let Fe=re.update(A),ke=A.material;ke.visible&&E.push(A,Fe,ke,he,Ve.z,null,Q)}}else if(A.isMesh||A.isLine||A.isPoints){let We=Q.isArrayCamera?se:ae;if(!A.frustumCulled||A.intersectsFrustum(We)){let Fe=re.update(A),ke=A.material;if(ce&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Ve.copy(Fe.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(Me)),Array.isArray(ke)){let Je=Fe.groups;for(let tt=0,lt=Je.length;tt<lt;tt++){let Ze=Je[tt],ct=ke[Ze.materialIndex];ct&&ct.visible&&E.push(A,Fe,ct,he,Ve.z,Ze,Q)}}else ke.visible&&E.push(A,Fe,ke,he,Ve.z,null,Q)}}}let Ue=A.children;for(let We=0,Fe=Ue.length;We<Fe;We++)Yo(Ue[We],Q,he,ce)}function Il(A,Q,he,ce){let{opaque:le,transmissive:Ue,transparent:We}=A;w.setupLightsView(he),G===!0&&de.setGlobalState(T.clippingPlanes,he),ce&&ve.viewport(te.copy(ce)),le.length>0&&Ir(le,Q,he),Ue.length>0&&Ir(Ue,Q,he),We.length>0&&Ir(We,Q,he),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Pl(A,Q,he,ce){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ce.id]===void 0){let Ze=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ce.id]=new ln(1,1,{generateMipmaps:!0,type:Ze?gn:Zt,minFilter:ci,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}let Ue=w.state.transmissionRenderTarget[ce.id],We=ce.viewport||te;Ue.setSize(We.z*T.transmissionResolutionScale,We.w*T.transmissionResolutionScale);let Fe=T.getRenderTarget(),ke=T.getActiveCubeFace(),Je=T.getActiveMipmapLevel();T.setRenderTarget(Ue),T.getClearColor(F),U=T.getClearAlpha(),U<1&&T.setClearColor(16777215,.5),T.clear(),Ce&&Pe.render(he);let tt=T.toneMapping;T.toneMapping=Wn;let lt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),w.setupLightsView(ce),G===!0&&de.setGlobalState(T.clippingPlanes,ce),Ir(A,he,ce),W.updateMultisampleRenderTarget(Ue),W.updateRenderTargetMipmap(Ue),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ct=0,Dt=Q.length;ct<Dt;ct++){let wt=Q[ct],{object:St,geometry:$t,material:Xe,group:on}=wt;if(Xe.side===Vt&&St.layers.test(ce.layers)){let mt=Xe.side;Xe.side=zt,Xe.needsUpdate=!0,Ll(St,he,ce,$t,Xe,on),Xe.side=mt,Xe.needsUpdate=!0,Ze=!0}}Ze===!0&&(W.updateMultisampleRenderTarget(Ue),W.updateRenderTargetMipmap(Ue))}T.setRenderTarget(Fe,ke,Je),T.setClearColor(F,U),lt!==void 0&&(ce.viewport=lt),T.toneMapping=tt}function Ir(A,Q,he){let ce=Q.isScene===!0?Q.overrideMaterial:null;for(let le=0,Ue=A.length;le<Ue;le++){let We=A[le],{object:Fe,geometry:ke,group:Je}=We,tt=We.material;tt.allowOverride===!0&&ce!==null&&(tt=ce),Fe.layers.test(he.layers)&&Ll(Fe,Q,he,ke,tt,Je)}}function Ll(A,Q,he,ce,le,Ue){Z!==null&&le.isNodeMaterial&&Z.setObject(A,le),A.onBeforeRender(T,Q,he,ce,le,Ue),A.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),le.onBeforeRender(T,Q,he,ce,A,Ue),le.transparent===!0&&le.side===Vt&&le.forceSinglePass===!1?(le.side=zt,le.needsUpdate=!0,T.renderBufferDirect(he,Q,ce,le,A,Ue),le.side=Ai,le.needsUpdate=!0,T.renderBufferDirect(he,Q,ce,le,A,Ue),le.side=Vt):T.renderBufferDirect(he,Q,ce,le,A,Ue),A.onAfterRender(T,Q,he,ce,le,Ue)}function Dl(A){let Q=0;for(let he of A)he.texture!==null&&Q++;return Q}function Os(A,Q,he){Q.isScene!==!0&&(Q=Ae);let ce=Ge.get(A),le=w.state.lights,Ue=w.state.shadowsArray,We=le.state.version,Fe=oe.getParameters(A,le.state,Ue,Q,he,w.state.lightProbeGridArray),ke=oe.getProgramCacheKey(Fe),Je=ce.programs;ce.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?Q.environment:null,ce.fog=Q.fog;let tt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ce.envMap=v.get(A.envMap||ce.environment,tt),ce.envMapRotation=ce.environment!==null&&A.envMap===null?Q.environmentRotation:A.envMapRotation,Je===void 0&&(A.addEventListener("dispose",st),Je=new Map,ce.programs=Je,ce.programVariants=new Map);let lt=Je.get(ke);if(lt!==void 0){if(ce.currentProgram===lt&&ce.lightsStateVersion===We)return Ul(A,Fe),lt}else Fe.uniforms=oe.getUniforms(A),Z!==null&&A.isNodeMaterial&&Z.build(A,he,Fe),A.onBeforeCompile(Fe,T),lt=oe.acquireProgram(Fe,ke),Je.set(ke,lt),ce.uniforms=Fe.uniforms;let Ze=ce.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ze.clippingPlanes=de.uniform),Ul(A,Fe),ce.needsLights=hd(A),ce.lightsStateVersion=We,ce.needsLights&&(Ze.ambientLightColor.value=le.state.ambient,Ze.sunLights.value=le.state.sun,Ze.sunLightShadows.value=le.state.sunShadow,Ze.directionalLights.value=le.state.directional,Ze.directionalLightShadows.value=le.state.directionalShadow,Ze.spotLights.value=le.state.spot,Ze.spotLightShadows.value=le.state.spotShadow,Ze.rectAreaLights.value=le.state.rectArea,Ze.ltc_1.value=le.state.rectAreaLTC1,Ze.ltc_2.value=le.state.rectAreaLTC2,Ze.pointLights.value=le.state.point,Ze.pointLightShadows.value=le.state.pointShadow,Ze.hemisphereLights.value=le.state.hemi,Ze.sunShadowMatrix.value=le.state.sunShadowMatrix,Ze.sunShadowCascade.value=le.state.sunShadowCascade,Ze.directionalShadowMatrix.value=le.state.directionalShadowMatrix,Ze.spotLightMatrix.value=le.state.spotLightMatrix,Ze.spotLightMap.value=le.state.spotLightMap,Ze.pointShadowMatrix.value=le.state.pointShadowMatrix),ce.numLightProbeGrids=Dl(w.state.lightProbeGridArray),ce.currentProgram=lt,ce.uniformsList=null,lt}function cd(A,Q,he,ce,le){let Ue=Ge.get(A),We=Ue.currentProgram.id+","+ce+","+le,Fe=Ue.programVariants.get(We);return Fe===void 0?(Fe=Os(A,Q,he),Ue.programVariants.set(We,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=ce,Ue.toneMapping=le),Fe}function Nl(A){if(A.uniformsList===null){let Q=A.currentProgram.getUniforms();A.uniformsList=Ts.seqWithValue(Q.seq,A.uniforms)}return A.uniformsList}function Ul(A,Q){let he=Ge.get(A);he.outputColorSpace=Q.outputColorSpace,he.batching=Q.batching,he.batchingColor=Q.batchingColor,he.instancing=Q.instancing,he.instancingColor=Q.instancingColor,he.instancingMorph=Q.instancingMorph,he.skinning=Q.skinning,he.morphTargets=Q.morphTargets,he.morphNormals=Q.morphNormals,he.morphColors=Q.morphColors,he.morphTargetsCount=Q.morphTargetsCount,he.numClippingPlanes=Q.numClippingPlanes,he.numIntersection=Q.numClipIntersection,he.vertexAlphas=Q.vertexAlphas,he.vertexTangents=Q.vertexTangents,he.toneMapping=Q.toneMapping}function ld(A,Q,he,ce,le){Q.isScene!==!0&&(Q=Ae),W.resetTextureUnits();let Ue=Q.fog,We=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial?Q.environment:null,Fe=P===null?T.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ut.workingColorSpace,ke=ce.isMeshStandardMaterial||ce.isMeshLambertMaterial&&!ce.envMap||ce.isMeshPhongMaterial&&!ce.envMap,Je=v.get(ce.envMap||We,ke),tt=ce.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,lt=!!he.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),Ze=!!he.morphAttributes.position,ct=!!he.morphAttributes.normal,Dt=!!he.morphAttributes.color,wt=Wn;ce.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(wt=T.toneMapping);let St=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,$t=St!==void 0?St.length:0,Xe=Ge.get(ce),on=w.state.lights;if(G===!0&&(xe===!0||A!==z)){let Tt=A===z&&ce.id===N;de.setState(ce,A,Tt)}let mt=!1,Ci=!1;ce.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==on.state.version||le.isBatchedMesh&&Xe.batching===!1||!le.isBatchedMesh&&Xe.batching===!0||le.isBatchedMesh&&Xe.batchingColor===!0&&le._colorsTexture===null||le.isBatchedMesh&&Xe.batchingColor===!1&&le._colorsTexture!==null||le.isInstancedMesh&&Xe.instancing===!1||!le.isInstancedMesh&&Xe.instancing===!0||le.isSkinnedMesh&&Xe.skinning===!1||!le.isSkinnedMesh&&Xe.skinning===!0||le.isInstancedMesh&&Xe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Xe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Xe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Xe.instancingMorph===!1&&le.morphTexture!==null||Xe.envMap!==Je||ce.fog===!0&&Xe.fog!==Ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==de.numPlanes||Xe.numIntersection!==de.numIntersection)||Xe.vertexAlphas!==tt||Xe.vertexTangents!==lt||Xe.morphTargets!==Ze||Xe.morphNormals!==ct||Xe.morphColors!==Dt||Xe.morphTargetsCount!==$t||Xe.numLightProbeGrids!==Dl(w.state.lightProbeGridArray)?mt=!0:(Xe.outputColorSpace!==Fe||Xe.toneMapping!==wt)&&(Ci=!0):(mt=!0,Xe.__version=ce.version);let Qt=Xe.currentProgram;(mt===!0||Ci===!0)&&(Qt=Ci===!0?cd(ce,Q,le,Fe,wt):Os(ce,Q,le),Z&&ce.isNodeMaterial&&Z.onUpdateProgram(ce,Qt,Xe));let Pr=!1,di=!1,Ii=!1,ft=Qt.getUniforms(),Xt=Xe.uniforms;if(ve.useProgram(Qt.program)&&(Pr=!0,di=!0,Ii=!0),ce.id!==N&&(N=ce.id,di=!0),Pr||z!==A){ve.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue($,"projectionMatrix",A.projectionMatrix),ft.setValue($,"viewMatrix",A.matrixWorldInverse);let Gt=ft.map.cameraPosition;Gt!==void 0&&Gt.setValue($,we.setFromMatrixPosition(A.matrixWorld)),Le.logarithmicDepthBuffer&&ft.setValue($,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&ft.setValue($,"isOrthographic",A.isOrthographicCamera===!0),z!==A&&(z=A,di=!0,Ii=!0)}if(Xe.needsLights&&(on.state.sunShadowMap.length>0&&ft.setValue($,"sunShadowMap",on.state.sunShadowMap,W),on.state.directionalShadowMap.length>0&&ft.setValue($,"directionalShadowMap",on.state.directionalShadowMap,W),on.state.spotShadowMap.length>0&&ft.setValue($,"spotShadowMap",on.state.spotShadowMap,W),on.state.pointShadowMap.length>0&&ft.setValue($,"pointShadowMap",on.state.pointShadowMap,W)),le.isSkinnedMesh){ft.setOptional($,le,"bindMatrix"),ft.setOptional($,le,"bindMatrixInverse");let Tt=le.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),ft.setValue($,"boneTexture",Tt.boneTexture,W))}le.isBatchedMesh&&(ft.setOptional($,le,"batchingTexture"),ft.setValue($,"batchingTexture",le._matricesTexture,W),ft.setOptional($,le,"batchingIdTexture"),ft.setValue($,"batchingIdTexture",le._indirectTexture,W),ft.setOptional($,le,"batchingColorTexture"),le._colorsTexture!==null&&ft.setValue($,"batchingColorTexture",le._colorsTexture,W));let En=he.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&O.update(le,he,Qt),(di||Xe.receiveShadow!==le.receiveShadow)&&(Xe.receiveShadow=le.receiveShadow,ft.setValue($,"receiveShadow",le.receiveShadow)),(ce.isMeshStandardMaterial||ce.isMeshLambertMaterial||ce.isMeshPhongMaterial)&&ce.envMap===null&&Q.environment!==null&&(Xt.envMapIntensity.value=Q.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=sx()),di){if(ft.setValue($,"toneMappingExposure",T.toneMappingExposure),Xe.needsLights&&ud(Xt,Ii),Ue&&ce.fog===!0&&me.refreshFogUniforms(Xt,Ue),me.refreshMaterialUniforms(Xt,ce,D,C,w.state.transmissionRenderTarget[A.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Tt=M,Gt=0;for(let Un of w.state.lightProbeGridArray)Un.texture!==null&&(Tt.textures[Gt]=Un.texture,Tt.min[Gt]=Un.boundingBox.min,Tt.max[Gt]=Un.boundingBox.max,Tt.resolution[Gt]=Un.resolution,Tt.intensity[Gt]=Un.intensity,Gt++);for(let Un in Tt)Tt[Un].length=Gt;Xt.probesSH.value=Tt.textures,Xt.probesMin.value=Tt.min,Xt.probesMax.value=Tt.max,Xt.probesResolution.value=Tt.resolution,Xt.probesIntensity.value=Tt.intensity}Ts.upload($,Nl(Xe),Xt,W)}if(ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(Ts.upload($,Nl(Xe),Xt,W),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&ft.setValue($,"center",le.center),ft.setValue($,"modelViewMatrix",le.modelViewMatrix),ft.setValue($,"normalMatrix",le.normalMatrix),ft.setValue($,"modelMatrix",le.matrixWorld),ce.uniformsGroups!==void 0){let Tt=ce.uniformsGroups;for(let Gt=0,Un=Tt.length;Gt<Un;Gt++){let Ol=Tt[Gt];Ne.update(Ol,Qt),Ne.bind(Ol,Qt)}}return Qt}function ud(A,Q){A.ambientLightColor.needsUpdate=Q,A.sunLights.needsUpdate=Q,A.sunLightShadows.needsUpdate=Q,A.directionalLights.needsUpdate=Q,A.directionalLightShadows.needsUpdate=Q,A.pointLights.needsUpdate=Q,A.pointLightShadows.needsUpdate=Q,A.spotLights.needsUpdate=Q,A.spotLightShadows.needsUpdate=Q,A.rectAreaLights.needsUpdate=Q,A.hemisphereLights.needsUpdate=Q}function hd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,Q,he){let ce=Ge.get(A);ce.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ce.__autoAllocateDepthBuffer===!1&&(ce.__useRenderToTexture=!1),Ge.get(A.texture).__webglTexture=Q,Ge.get(A.depthTexture).__webglTexture=ce.__autoAllocateDepthBuffer?void 0:he,ce.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,Q){let he=Ge.get(A);he.__webglFramebuffer=Q,he.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(A,Q=0,he=0){P=A,J=Q,X=he;let ce=null,le=!1,Ue=!1;if(A){let Fe=Ge.get(A);if(Fe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer($.FRAMEBUFFER,Fe.__webglFramebuffer),te.copy(A.viewport),ne.copy(A.scissor),ge=A.scissorTest,ve.viewport(te),ve.scissor(ne),ve.setScissorTest(ge),N=-1;return}else if(Fe.__webglFramebuffer===void 0)W.setupRenderTarget(A);else if(Fe.__hasExternalTextures)W.rebindTextures(A,Ge.get(A.texture).__webglTexture,Ge.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let tt=A.depthTexture;if(Fe.__boundDepthTexture!==tt){if(tt!==null&&Ge.has(tt)&&(A.width!==tt.image.width||A.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");W.setupDepthRenderbuffer(A)}}let ke=A.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ue=!0);let Je=Ge.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Je[Q])?ce=Je[Q][he]:ce=Je[Q],le=!0):A.samples>0&&W.useMultisampledRTT(A)===!1?ce=Ge.get(A).__webglMultisampledFramebuffer:Array.isArray(Je)?ce=Je[he]:ce=Je,te.copy(A.viewport),ne.copy(A.scissor),ge=A.scissorTest}else te.copy(j).multiplyScalar(D).round(),ne.copy(ie).multiplyScalar(D).round(),ge=pe;if(he!==0&&(ce=B),ve.bindFramebuffer($.FRAMEBUFFER,ce)&&ve.drawBuffers(A,ce),ve.viewport(te),ve.scissor(ne),ve.setScissorTest(ge),le){let Fe=Ge.get(A.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Fe.__webglTexture,he)}else if(Ue){let Fe=Q;for(let ke=0;ke<A.textures.length;ke++){let Je=Ge.get(A.textures[ke]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+ke,Je.__webglTexture,he,Fe)}}else if(A!==null&&he!==0){let Fe=Ge.get(A.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Fe.__webglTexture,he)}N=-1};function Fl(A){let Q=Ge.get(A);return(Q.__readFormat!==A.format||Q.__readType!==A.type)&&(Q.__readFormat=A.format,Q.__readType=A.type,Q.__formatReadable=Le.textureFormatReadable(A.format),Q.__typeReadable=Le.textureTypeReadable(A.type)),Q}this.readRenderTargetPixels=function(A,Q,he,ce,le,Ue,We,Fe=0){if(!(A&&A.isWebGLRenderTarget)){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke){let Je=ve.getBoundFramebuffer($.READ_FRAMEBUFFER);ve.bindFramebuffer($.READ_FRAMEBUFFER,ke);try{let tt=A.textures[Fe],lt=tt.format,Ze=tt.type;A.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Fe);let ct=Fl(tt);if(ct.__formatReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=A.width-ce&&he>=0&&he<=A.height-le&&$.readPixels(Q,he,ce,le,Re.convert(lt),Re.convert(Ze),Ue)}finally{ve.bindFramebuffer($.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(A,Q,he,ce,le,Ue,We,Fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ge.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke)if(Q>=0&&Q<=A.width-ce&&he>=0&&he<=A.height-le){let Je=ve.getBoundFramebuffer($.READ_FRAMEBUFFER);ve.bindFramebuffer($.READ_FRAMEBUFFER,ke);let tt=A.textures[Fe],lt=tt.format,Ze=tt.type;A.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Fe);let ct=Fl(tt);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,Dt),$.bufferData($.PIXEL_PACK_BUFFER,Ue.byteLength,$.STREAM_READ),$.readPixels(Q,he,ce,le,Re.convert(lt),Re.convert(Ze),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer($.READ_FRAMEBUFFER,Je);let wt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await $u($,wt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,Dt),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ue),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(Dt),$.deleteSync(wt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,Q=null,he=0){let ce=Math.pow(2,-he),le=Math.floor(A.image.width*ce),Ue=Math.floor(A.image.height*ce),We=Q!==null?Q.x:0,Fe=Q!==null?Q.y:0;W.setTexture2D(A,0),ve.activeTexture($.TEXTURE0),$.copyTexSubImage2D($.TEXTURE_2D,he,0,0,We,Fe,le,Ue),ve.unbindTexture()},this.copyTextureToTexture=function(A,Q,he=null,ce=null,le=0,Ue=0){let We,Fe,ke,Je,tt,lt,Ze,ct,Dt,wt=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(he!==null)We=he.max.x-he.min.x,Fe=he.max.y-he.min.y,ke=he.isBox3?he.max.z-he.min.z:1,Je=he.min.x,tt=he.min.y,lt=he.isBox3?he.min.z:0;else{let ft=Math.pow(2,-le);We=Math.floor(A.width*ft),Fe=Math.floor(A.height*ft),A.isDataArrayTexture?ke=wt.depth:A.isData3DTexture?ke=Math.floor(wt.depth*ft):ke=1,Je=0,tt=0,lt=0}ce!==null?(Ze=ce.x,ct=ce.y,Dt=ce.z):(Ze=0,ct=0,Dt=0);let St=Re.convert(Q.format),$t=Re.convert(Q.type),Xe;Q.isData3DTexture?(W.setTexture3D(Q,0),Xe=$.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(W.setTexture2DArray(Q,0),Xe=$.TEXTURE_2D_ARRAY):(W.setTexture2D(Q,0),Xe=$.TEXTURE_2D),ve.activeTexture($.TEXTURE0),ve.pixelStorei($.UNPACK_FLIP_Y_WEBGL,Q.flipY),ve.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),ve.pixelStorei($.UNPACK_ALIGNMENT,Q.unpackAlignment);let on=ve.getParameter($.UNPACK_ROW_LENGTH),mt=ve.getParameter($.UNPACK_IMAGE_HEIGHT),Ci=ve.getParameter($.UNPACK_SKIP_PIXELS),Qt=ve.getParameter($.UNPACK_SKIP_ROWS),Pr=ve.getParameter($.UNPACK_SKIP_IMAGES);ve.pixelStorei($.UNPACK_ROW_LENGTH,wt.width),ve.pixelStorei($.UNPACK_IMAGE_HEIGHT,wt.height),ve.pixelStorei($.UNPACK_SKIP_PIXELS,Je),ve.pixelStorei($.UNPACK_SKIP_ROWS,tt),ve.pixelStorei($.UNPACK_SKIP_IMAGES,lt);let di=A.isDataArrayTexture||A.isData3DTexture,Ii=Q.isDataArrayTexture||Q.isData3DTexture;if(A.isDepthTexture){let ft=Ge.get(A),Xt=Ge.get(Q),En=Ge.get(ft.__renderTarget),Tt=Ge.get(Xt.__renderTarget);ve.bindFramebuffer($.READ_FRAMEBUFFER,En.__webglFramebuffer),ve.bindFramebuffer($.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Gt=0;Gt<ke;Gt++)di&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ge.get(A).__webglTexture,le,lt+Gt),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ge.get(Q).__webglTexture,Ue,Dt+Gt)),$.blitFramebuffer(Je,tt,Je+We,tt+Fe,Ze,ct,Ze+We,ct+Fe,$.DEPTH_BUFFER_BIT,$.NEAREST);ve.bindFramebuffer($.READ_FRAMEBUFFER,null),ve.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(le!==0||A.isRenderTargetTexture||Ge.has(A)){let ft=Ge.get(A),Xt=Ge.get(Q);ve.bindFramebuffer($.READ_FRAMEBUFFER,K),ve.bindFramebuffer($.DRAW_FRAMEBUFFER,L);for(let En=0;En<ke;En++)di?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ft.__webglTexture,le,lt+En):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ft.__webglTexture,le),Ii?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Xt.__webglTexture,Ue,Dt+En):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Xt.__webglTexture,Ue),le!==0?$.blitFramebuffer(Je,tt,Je+We,tt+Fe,Ze,ct,Ze+We,ct+Fe,$.COLOR_BUFFER_BIT,$.NEAREST):Ii?$.copyTexSubImage3D(Xe,Ue,Ze,ct,Dt+En,Je,tt,We,Fe):$.copyTexSubImage2D(Xe,Ue,Ze,ct,Je,tt,We,Fe);ve.bindFramebuffer($.READ_FRAMEBUFFER,null),ve.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else Ii?A.isDataTexture||A.isData3DTexture?$.texSubImage3D(Xe,Ue,Ze,ct,Dt,We,Fe,ke,St,$t,wt.data):Q.isCompressedArrayTexture?$.compressedTexSubImage3D(Xe,Ue,Ze,ct,Dt,wt.width,wt.height,ke,St,wt.data):$.texSubImage3D(Xe,Ue,Ze,ct,Dt,We,Fe,ke,St,$t,wt):A.isDataTexture?$.texSubImage2D($.TEXTURE_2D,Ue,Ze,ct,We,Fe,St,$t,wt.data):A.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,Ue,Ze,ct,wt.width,wt.height,St,wt.data):$.texSubImage2D($.TEXTURE_2D,Ue,Ze,ct,We,Fe,St,$t,wt);ve.pixelStorei($.UNPACK_ROW_LENGTH,on),ve.pixelStorei($.UNPACK_IMAGE_HEIGHT,mt),ve.pixelStorei($.UNPACK_SKIP_PIXELS,Ci),ve.pixelStorei($.UNPACK_SKIP_ROWS,Qt),ve.pixelStorei($.UNPACK_SKIP_IMAGES,Pr),Ue===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&$.generateMipmap(Xe),ve.unbindTexture()},this.initRenderTarget=function(A){Ge.get(A).__webglFramebuffer===void 0&&W.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?W.setTextureCube(A,0):A.isData3DTexture?W.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?W.setTexture2DArray(A,0):W.setTexture2D(A,0),ve.unbindTexture()},this.resetState=function(){J=0,X=0,P=null,ve.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=ut._getUnpackColorSpace()}};var ml=2560,gl=896,Cs=32,Oo=8,rx=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,ax=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${rx}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function Uh(i,e,t){let n=await new Promise((T,k)=>{let Z=new Image;Z.onload=()=>T(Z),Z.onerror=k,Z.src=t}),s=96,r=document.createElement("canvas");r.width=n.width,r.height=n.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0);let o=a.getImageData(0,0,r.width,r.height).data,c=new Uint8Array(s*s*s);for(let T=0;T<s;T++){let k=T%12*s,Z=(T/12|0)*s;for(let B=0;B<s;B++)for(let K=0;K<s;K++)c[T*s*s+B*s+K]=o[((Z+B)*r.width+k+K)*4]}let l=new gs(c,s,s,s);l.format=As,l.type=Zt,l.minFilter=l.magFilter=Ut,l.wrapS=l.wrapT=l.wrapR=qt,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let T=new ln(ml,gl,{type:gn,minFilter:Ut,magFilter:Ut,depthBuffer:!1,generateMipmaps:!1});return T.texture.wrapS=qt,T.texture.wrapT=yn,T},f=u(),h=u(),p=u(),x=0,b=0,g=0,m=0,y=new Yt({depthTest:!1,depthWrite:!1,blending:ai,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:ax}),R=new ni,M=new Gi(-1,1,1,-1,0,1),E=new Ke(new It(2,2),y);E.frustumCulled=!1,R.add(E);let w=new Yt({side:zt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:p.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),d=new Ke(new hn(500,64,32),w);d.frustumCulled=!1,d.renderOrder=10;function S(){let T=x%Cs,k=x/Cs|0,Z=ml/Cs,B=gl/Oo,K=i.getRenderTarget(),L=i.autoClear;if(i.autoClear=!1,p.scissorTest=!0,p.scissor.set(T*Z,k*B,Z,B),p.viewport.set(0,0,ml,gl),y.uniforms.av.value=h.texture,y.uniforms.t.value=m,y.uniforms.gr.value=b%8,y.uniforms.mel.value=b?.34:1,i.setRenderTarget(p),i.render(R,M),i.setRenderTarget(K),i.autoClear=L,++x===Cs*Oo){x=0,b++;let J=f;return f=b>1?h:p,h=p,p=J,b===1&&(f=u()),m=g,w.uniforms.b.value=h.texture,w.uniforms.a.value=b>1?f.texture:h.texture,w.uniforms.f.value=0,!0}return w.uniforms.f.value=x/(Cs*Oo),!1}let I=null;return{voute:d,dome:w,m:y,carreau:S,get carte(){return h.texture},get cible(){return h},get cycles(){return b},avance(T){g+=T},temps(T){g=m=T},total:Cs*Oo}}var xl=4.627578119180662,ox=-1.25,_l={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},Fh=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${xl.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function Oh(i,e,t,n="clapot"){let s=await new Promise((y,R)=>{let M=new Image;M.onload=()=>y(M),M.onerror=R,M.src=i}),r=256,a=document.createElement("canvas");a.width=s.width,a.height=s.height;let o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(s,0,0);let c=new Uint8Array(r*r*4*24);for(let y=0;y<24;y++)c.set(o.getImageData(y%6*r,(y/6|0)*r,r,r).data,y*r*r*4);let l=new Fi(c,r,r,24);l.format=xn,l.type=Zt,l.magFilter=Ut,l.minFilter=ci,l.generateMipmaps=!0,l.wrapS=l.wrapT=qt,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],p=[];for(let y=0;y<=f;y++)for(let R=0;R<=u;R++){let M=R/u*2-1,E=y/f;h.push(Math.sign(M)*(Math.abs(M)*34+Math.pow(Math.abs(M),5)*2400),0,-.02-E*42-Math.pow(E,5)*2600)}for(let y=0;y<f;y++)for(let R=0;R<u;R++){let M=y*(u+1)+R,E=M+u+1;p.push(M,M+1,E,E,M+1,E+1)}let x=new pt;x.setAttribute("position",new nt(new Float32Array(h),3)),x.setIndex(p);let b=new Yt({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new H},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new He},clair:{value:new He},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0}},vertexShader:`${Fh}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${ox.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${Fh}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat;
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(xl*xl).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
 vec3 N=normalize(vec3(-S.x,1.,-S.y));float nv=max(dot(N,V),.012);N=normalize(N+V*max(0.,.02-dot(N,V)));
 float F=.02+.98*pow(1.-nv,5.*exp(-2.2*al))/(1.+14.*pow(al,1.5));
 // reflet : deux lectures etalees, comme une surface qui tremble
 vec3 R=reflect(-V,N);R.y=abs(R.y)+al*.35;R=normalize(R);float e0=asin(clamp(R.y,0.,1.)),az=atan(R.x,-R.z)/6.2831853+.5;vec2 u1=vec2(az,max(.02,sqrt((e0+al*.18)/1.5707963))),u2=vec2(az+al*.03,max(.02,sqrt(min(1.5707963,e0+al*1.25)/1.5707963)));vec3 r=mix(texture2D(ca,u1),texture2D(cb,u1),cf).rgb*.58+mix(texture2D(ca,u2),texture2D(cb,u2),cf).rgb*.42;
 float omb=1.;if(bat>.5){vec3 rb=normalize(vec3(R.x,max(.02,R.y),R.z));vec4 nb=nav(w,rb);r=mix(r,nb.rgb,nb.a);vec2 o1=boi(w,sol,vec3(-9.,-2.,-15.),vec3(74.,6.5,-2.)),o2=boi(w,sol,vec3(2.9,5.,-16.8),vec3(54.4,16.,-1.6));omb=1.-max(smoothstep(0.,2.,o1.y-max(o1.x,0.)),smoothstep(0.,2.,o2.y-max(o2.x,0.)));}
 // soleil : la pente exacte de pres, la statistique des vagues au loin
 vec3 H=normalize(V+sol);float nh=max(dot(N,H),0.),a2=max(al*al,.0030),q=nh*nh*(a2-1.)+1.;float G=a2/(3.1416*q*q);float fh=.02+.98*pow(1.-max(dot(V,H),0.),5.);vec3 so=vec3(1.,.52,.20)*2.6*min(G*fh/(4.*nv+.16),5.)*omb;
 // corps de l'eau : sombre en profondeur, verte et lumineuse dans les cretes traversees par le soleil
 float h=a.z+b.z,cr=clamp(.5+h/(2.6*(am.x+am.y)),0.,1.),dos=pow(max(dot(-V,normalize(vec3(sol.x,.0,sol.z)))*.5+.5,0.),2.);vec3 co=mix(prof,clair,cr*cr*(.16+.5*dos)*smoothstep(.0,.10,max(.034,am.x+am.y*.4))+.05);float ba=smoothstep(-7.,-.2,w.z);
 if(voir>.01){float pr=mix(1.4,7.5,smoothstep(0.,-16.,w.z))+ .5*sin(p.x*.35)*cos(p.y*.5);vec3 rf=refract(-V,N,.75);vec2 f=p+rf.xz/max(.25,-rf.y)*pr;vec3 z=texture(W,vec3(f*.021,3.)).xyz,z2=texture(W,vec3(f*.085+.3,9.)).xyz;float ro=smoothstep(.44,.60,z.z+.35*(z2.z-.5));vec3 fo=mix(vec3(.40,.37,.27),vec3(.07,.085,.055),ro)*(.75+.6*z2.z);vec3 k1=texture(W,vec3(f*.16+t*.010,mod(floor(t*5.),24.))).xyz,k2=texture(W,vec3(f*.19-t*.012,mod(floor(t*5.)+7.,24.))).xyz;float cau=pow(1.-abs(k1.z-k2.z)*2.2,9.);fo*=.62+1.5*cau*exp(-pr*.16);vec3 ab=exp(-pr*(1.+1./max(.3,-rf.y))*vec3(.34,.060,.072));co=mix(co,fo*ab*.85+clair*.30*(1.-ab),voir);}
 // entre le quai et la coque : eau encaissee, verte et sombre, avec le mince filet de ciel qui danse dedans
 float fe=0.,dc=99.;if(bat>.5&&w.z>-18.){float cz=cot(w.x);dc=w.x<-7.2?length(vec2(w.x+7.2,w.z+9.25)):max(0.,w.z-cz);float dq=-w.z,lar=max(.1,-cz);fe=smoothstep(-11.,3.,w.x)*exp(-max(0.,lar-1.)*.12);co*=mix(1.,.16+.34*smoothstep(0.,2.2,min(dc,dq+.15)),fe);co*=1.+fe*clamp(dot(S,vec2(.5,.85))*4.,-.55,.9);F=mix(F,min(1.,F*2.4+.035),fe);r*=mix(1.,.45+.55*smoothstep(.0,.35,dc),step(.0,dc));}
 vec3 col=co*(1.-F)*1.15+r*F+so;
 // moutons et lisere d'ecume contre la pierre
 if(ecume>0.||w.z>-1.6){vec3 e1=texture(W,vec3(p*.11+t*.006,5.)).xyz,e2=texture(W,vec3(p*.43-t*.01,14.)).xyz;float mo=e1.z*.55+e2.z*.45;
 if(ecume>0.){float cs=(a.z/am.x*.55+b.z/am.y*.6)+ (e2.z-.5)*3.2+(e1.z-.5)*2.;float m=smoothstep(1.75,2.9,cs);float tr=smoothstep(.55,.72,mo)*smoothstep(.6,2.2,cs)*.35;col=mix(col,vec3(.86,.80,.74)*.95,clamp(m*.9+tr,0.,1.)*ecume*(1.-.5*per));}
 float lz=-w.z-.05-.16*bord*(.5+.5*sin(t*.5+p.x*.7+2.*sin(p.x*.23)))-h*1.2;float li=smoothstep(.42*bord,.0,lz+ (mo-.5)*1.5*bord);col=mix(col,vec3(.72,.68,.60),li*(.35+.5*step(.5,mo))*min(1.,bord));}if(bat>.5&&dc<1.2&&w.z>-10.){float e3=texture(W,vec3(p*.31+t*.004,8.)).z*.6+texture(W,vec3(p*1.1-t*.007,17.)).z*.4;float fi=smoothstep(.16,.0,dc+(e3-.5)*.5)*.38+smoothstep(.62,.74,e3)*.22*smoothstep(1.2,.2,dc)*fe;col=mix(col,vec3(.30,.31,.27),fi);}col*=mix(1.,.72,ba*.5);
 // fondu dans l'air de l'horizon : pas de ligne dure
 if(D>45.){float dd=D-45.;col=mix(col,ci(normalize(vec3(-V.x,.004,-V.z))),1.-exp(-dd*dd/(380.*380.)));}
 gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),g=y=>{let R=_l[y],M=b.uniforms;M.am.value.set(...R.a),M.prof.value.setRGB(...R.prof),M.clair.value.setRGB(...R.clair);for(let E of["ecume","voir","bord","vit"])M[E].value=R[E]};g(n);let m=new Ke(x,b);return m.frustumCulled=!1,m.renderOrder=1,{mer:m,m:b,choix:g}}function Pt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new pt;c.morphTargetsRelative=o;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(f.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(f.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,u),l+=x}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[h].attributes.position.count}c.setIndex(f)}for(let u in r){let f=Bh(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let h=0;h<f;++h){let p=[];for(let b=0;b<a[u].length;++b)p.push(a[u][b][h]);let x=Bh(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(x)}}}return c}function Bh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?un:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),o=new nt(a,t,n),c=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){let b=u.getComponent(h,x);o.setComponent(h+f,x,b)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(o.gpuType=s),o}var cx=new Float64Array(1),Uy=new Int32Array(cx.buffer);var zh={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},Is=-1.15,vl=8.1,Ee=Is-vl,Gh=-1.25,bn=5.2,yl=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),lx=i=>bn+2.9*(1-yl(-2.2,1.2,i))+.5*(1-yl(-12,-3,i)),br=i=>{let e=Math.max(0,(i-Gh)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function qi(i,e){let t=Math.min(1,Math.max(0,(e-Gh)/9)),n=21-9*t,s=Math.min(1,Math.max(0,(i-br(e))/n)),r=1.55+1.25*t,a=vl*(1-Math.pow(1-s,r));a=Math.sqrt(a*a+.02);let o=yl(60,74,i);return Math.min(vl,a)*(1-o*(.34-.26*t))}var kh=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(rt.lights_fragment_begin),li=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",kh).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},Ml=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",kh).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function Vh(i,e,t={}){let n=new Kt,s=W=>new Promise((v,_)=>n.load("quai/"+W+".webp?v=1",V=>{V.colorSpace=Ft,V.anisotropy=Math.min(W.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),v(V)},0,_)),[r,a,o,c]=await Promise.all(["coque","coque_r","boite","boite_r"].map(s)),l=new Nt,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new He},c2:{value:new He},c3:{value:new He}},p=W=>{let v=zh[W]||zh.rouge;h.c1.value.set(v[0]),h.c2.value.set(v[1]),h.c3.value.set(v[2])};p(t.coque||"rouge");let x=96,b=16,g=[],m=[],y=[],R=W=>{let v=g.length/3;for(let _=0;_<=x;_++){let V=_/x,re=V<.55?.24*V/.55:.24+.76*(V-.55)/.45;for(let oe=0;oe<=b;oe++){let me=oe/b,_e=-2.4+(bn+2.4)*me,ue;ue=br(_e)+(74-br(_e))*re,_e=-2.4+(lx(ue)+2.4)*me,ue=br(_e)+(74+.07*(_e-2)-br(_e))*re,g.push(ue,_e,Ee+W*qi(ue,_e)),m.push((ue+12)/86,(_e+2.5)/11.5)}}for(let _=0;_<x;_++)for(let V=0;V<b;V++){let re=v+_*(b+1)+V,oe=re+b+1;W>0?y.push(re,oe,re+1,re+1,oe,oe+1):y.push(re,re+1,oe,re+1,oe+1,oe)}};R(1),R(-1);{let W=g.length/3;for(let v=0;v<=b;v++){let _=-2.4+(bn+2.4)*v/b,V=74+.07*(_-2),re=qi(74,_);for(let oe of[1,-1])g.push(V,_,Ee+oe*re),m.push((60+oe*re)/86,(_+2.5)/11.5)}for(let v=0;v<b;v++){let _=W+v*2;y.push(_,_+1,_+2,_+2,_+1,_+3)}}let M=new pt;M.setAttribute("position",new nt(new Float32Array(g),3)),M.setAttribute("uv",new nt(new Float32Array(m),2)),M.setIndex(y),M.computeVertexNormals();let E=new gt({map:r,normalMap:a,normalScale:new Be(.3,.3),roughness:.5,side:Vt});E.onBeforeCompile=W=>{Object.assign(W.uniforms,h),W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),li(W,f)};let w=new Ke(M,E);l.add(w);let d=[],S=[],I=new He,T=(W,v)=>{let _=W.attributes.position.count,V=new Float32Array(_*3);I.set(v);for(let re=0;re<_;re++)V.set([I.r,I.g,I.b],re*3);return W.setAttribute("color",new nt(V,3)),W.deleteAttribute("uv"),W.index?W.toNonIndexed():W},k=(W,v,_,V,re,oe,me,_e=d)=>{let ue=new kt(v-W,V-_,oe-re);ue.translate((W+v)/2,(_+V)/2,(re+oe)/2),_e.push(T(ue,me))},Z=new Bt,B=new H(0,1,0),K=(W,v,_,V,re=6)=>{let oe=new H(...W),me=new H(...v).sub(oe),_e=me.length(),ue=new At(_,_,_e,re,1);ue.applyQuaternion(Z.setFromUnitVectors(B,me.normalize())),ue.translate((W[0]+v[0])/2,(W[1]+v[1])/2,(W[2]+v[2])/2),d.push(T(ue,V))},L="#d9d4c6",J="#5c6266",X="#5a2c22",P="#17191b",N="#c08a1e",z=(W,v,_=L,V=1.5,re=1.05)=>{for(let oe=0;oe<W.length-1;oe++){let[me,_e]=W[oe],[ue,de]=W[oe+1],Te=Math.hypot(ue-me,de-_e),Pe=Math.max(1,Math.round(Te/V));for(let O=0;O<=Pe;O++){let fe=me+(ue-me)*O/Pe,ye=_e+(de-_e)*O/Pe;K([fe,v,ye],[fe,v+re,ye],.022,_,4)}for(let O of[.38,.72,1.05])K([me,v+O*re,_e],[ue,v+O*re,de],O>1?.026:.016,_,4)}};{let W=[],v=[],_=(re,oe,me,_e,ue)=>{let de=W.length/3;for(let Te=0;Te<=_e;Te++){let Pe=re+(oe-re)*Te/_e,O=qi(Pe,me)-.05;W.push(Pe,me,Ee+O,Pe,me,Ee-O)}for(let Te=0;Te<_e;Te++){let Pe=de+Te*2;v.push(Pe,Pe+2,Pe+1,Pe+1,Pe+2,Pe+3)}};_(-11.1,-2.3,7,26),_(-2.6,74,bn,44);let V=new pt;V.setAttribute("position",new nt(new Float32Array(W),3)),V.setIndex(v),V.computeVertexNormals(),d.push(T(V.toNonIndexed(),X))}k(-2.4,-2.25,bn,7.02,Ee-qi(-2.45,5.2)+.12,Ee+qi(-2.45,5.2)-.12,L),k(2.4,55.2,bn,6.5,Ee-6.4,Ee+6.4,"#3c4246");let te=[2.9,16,29.1,42.2],ne=12.19,ge=2.59;for(let W of te){for(let v of[W+.15,W+ne-.15])for(let _ of[1,-1])k(v-.16,v+.16,bn,6.6,Ee+_*7.35-.16,Ee+_*7.35+.16,J),K([v,bn,Ee+_*6.5],[v,6.5,Ee+_*7.3],.05,J,4);k(W,W+ne,6.48,6.6,Ee-7.5,Ee+7.5,J)}for(let W of[15.1,28.2,41.3]){for(let v=0;v<=6;v++)k(W+.38,W+.52,bn,11.6,Ee-7.5+v*2.5-.07,Ee-7.5+v*2.5+.07,J);for(let v of[6.6,9.1,11.6])k(W+.12,W+.78,v-.08,v,Ee-7.6,Ee+7.6,J);z([[W+.45,Ee+7.6],[W+.45,Ee-7.6]],11.6,N,2.5)}z([[1.3,Is-.12],[43.4,Is-.12]],bn,L,1.55),z([[47.2,Is-.12],[62,Is-.14],[73.6,Ee+7.2],[73.9,Ee-7.2]],bn,L,1.55);for(let W of[1,-1]){let v=new At(.55,.55,1.2,18);v.rotateX(Math.PI/2),v.translate(-4.4,7.75,Ee+W*1.5),d.push(T(v,"#3c5a4a")),k(-5.1,-3.7,7,7.35,Ee+W*1.5-.75,Ee+W*1.5+.75,J);for(let _ of[0,.55])K([-7.6+_,7,Ee+W*2.2],[-7.6+_,7.55,Ee+W*2.2],.14,P,10)}K([-6.3,7,Ee],[-6.3,15.5,Ee],.16,L,10),K([-6.3,14.2,Ee-1],[-6.3,14.2,Ee+1],.05,L),k(-6.5,-6.1,15.4,15.75,Ee-.18,Ee+.18,P),K([-6.3,13.5,Ee],[-2.5,7,Ee],.05,L);{let _=Ee+qi(-5.6,5.55),V=new At(.55,.6,.3,18);V.rotateX(Math.PI/2),V.rotateX(.42),V.rotateY(-.52),V.translate(-5.6,5.55,_-.02),d.push(T(V,"#2a2d30")),K([-5.6,5.55+.25,_+.16],[-5.6-.05,5.55-.9,_-.16],.13,P,8),K([-5.6-.75,5.55-.72,_-.24],[-5.6+.62,5.55-.85,_+.18],.17,P,8),K([-5.6-.75,5.55-.72,_-.24],[-5.6-.85,5.55-.05,_-.08],.1,P,6),K([-5.6+.62,5.55-.85,_+.18],[-5.6+.72,5.55-.15,_+.3],.1,P,6)}let F=56.2,U=65.4,ee=7.1;[[5.2,ee],[7.9,ee],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([W,v],_)=>{k(F+(_>1?.5:0),U-_*.25,W,W+2.7,Ee-v,Ee+v,L),k(F-.35+(_>1?.5:0),U+.7-_*.25,W+2.6,W+2.74,Ee-v-.75,Ee+v+.75,"#b9b5a8"),_<4&&z([[U+.6-_*.25,Ee+v+.7],[F-.3+(_>1?.5:0),Ee+v+.7]],W+2.74,L,1.6);for(let V=0;V<4;V++){let re=F+1.35+(_>1?.4:0)+V*1.95;k(re,re+.62,W+1.15,W+1.95,Ee+v-.02,Ee+v+.035,"#0d1216",S),k(re-.07,re+.69,W+1.08,W+2.02,Ee+v-.02,Ee+v+.022,"#9f9b8f")}for(let V=0;V<6;V++){let re=Ee-v+1+V*2.25;k(F+(_>1?.5:0)-.035,F+(_>1?.5:0)+.02,W+1.15,W+1.95,re,re+.7,"#0d1216",S)}}),k(F+.2,U-2.6,18.7,21.5,Ee-5.6,Ee+5.6,L),k(F+.1,U-2.5,19.75,20.75,Ee-5.65,Ee+5.65,"#0a0f13",S);for(let W=0;W<=10;W++)k(F+.05,F+.14,19.7,20.8,Ee-5.66+W*1.13-.05,Ee-5.66+W*1.13+.05,L);for(let W=0;W<=5;W++)k(F+.15+W*1.32,F+.25+W*1.32,19.7,20.8,Ee+5.6,Ee+5.69,L);k(F-.1,U-2.2,21.5,21.66,Ee-5.9,Ee+5.9,"#b9b5a8"),k(F+.3,F+2.6,18.56,18.7,Ee-8.7,Ee+8.7,"#b9b5a8");for(let W of[1,-1])k(F+.35,F+.42,18.7,19.8,Ee+W*5.6+(W>0?0:-3.1),Ee+W*5.6+(W>0?3.1:0),L),k(F+.35,F+2.55,18.7,19.8,Ee+W*8.66-.03,Ee+W*8.66+.03,L),K([F+1.4,16,Ee+W*6.6],[F+1.4,18.56,Ee+W*8.3],.09,L);z([[U-2.3,Ee+5.8],[F,Ee+5.8],[F,Ee-5.8]],21.66),K([F+3.2,21.6,Ee],[F+3.2,28.5,Ee],.2,L,10);for(let[W,v]of[[24.2,1.7],[26.4,1.2]])K([F+3.2,W,Ee-v],[F+3.2,W,Ee+v],.06,L),k(F+2.3,F+2.55,W+.25,W+.47,Ee-v,Ee+v,"#e9e4d8"),K([F+2.42,W,Ee],[F+2.42,W+.25,Ee],.1,J);for(let W of[1,-1])K([F+3.2,27,Ee],[F+5.2,21.6,Ee+W*1.6],.05,L);for(let[W,v,_]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])K([F+W,21.6,Ee+v],[F+W,21.6+_,Ee+v],.025,L,4);k(66.6,70.2,bn,14.2,Ee-2.4,Ee+2.4,L),k(66.9,70,14.2,19,Ee-1.7,Ee+1.7,"#16263b"),k(66.88,70.02,15.9,17.2,Ee-1.72,Ee+1.72,"#c9782b");for(let W of[-.8,0,.8])K([68.3,19,Ee+W],[68.5,20,Ee+W],.22,P,10);{let W=new At(.95,.95,4.4,16);W.scale(1,1,1),W.rotateZ(Math.PI/2),W.translate(61,9.4,Ee+8.55);let v=T(W,"#c4561c");k(59.4,60.1,10.2,10.7,Ee+8.2,Ee+8.9,"#c4561c"),d.push(v);for(let _ of[59.3,62.7])K([_,7.9,Ee+7.1],[_,11.6,Ee+8.5],.11,L),K([_,11.6,Ee+8.5],[_,10.2,Ee+8.55],.03,P,4);for(let _ of[-1,1]){let V=new At(.25,.95,1,16);V.rotateZ(-_*Math.PI/2),V.translate(61+_*2.7,9.4,Ee+8.55),d.push(T(V,"#c4561c"))}}{let W=[45.6,5.1,-.55],v=[35.4,.28,.55];for(let _ of[0,.8]){K([W[0],W[1],W[2]+_],[v[0],v[1],v[2]+_],.07,"#a9adb0"),K([W[0],W[1]+1,W[2]+_],[v[0],v[1]+1,v[2]+_],.03,"#a9adb0");for(let V=0;V<=8;V++){let re=V/8,oe=W[0]+(v[0]-W[0])*re,me=W[1]+(v[1]-W[1])*re,_e=W[2]+(v[2]-W[2])*re+_;K([oe,me,_e],[oe,me+1,_e],.022,"#a9adb0",4)}}for(let _=0;_<30;_++){let V=(_+.5)/30,re=W[0]+(v[0]-W[0])*V,oe=W[1]+(v[1]-W[1])*V,me=W[2]+(v[2]-W[2])*V;k(re-.13,re+.13,oe-.02,oe+.02,me,me+.8,"#777c80")}k(45.3,47.2,5.1,5.2,Is-.3,.3,J)}for(let W=-15;W<70;W+=8.5)if(W>-4){let v=new At(.5,.5,2.1,16);v.rotateZ(Math.PI/2),v.translate(W,-.55,-.58),d.push(T(v,"#131313"))}let D=[-16.5,-5.5,12.5,27.5];for(let W of D){let v=new sr([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(_=>new Be(..._)),40);v.translate(W,0,.78),d.push(T(v,"#4a4f52"));{let _=new At(.308,.3,.05,40);_.translate(W,.7,.78),d.push(T(_,"#c9921f"))}k(W-.42,W+.42,0,.035,.36,1.2,"#33302c")}let q=new gt({vertexColors:!0,roughness:.62,side:Vt});q.onBeforeCompile=W=>{W.uniforms.cq={value:r},W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),li(W,f)};let Y=new Ke(Pt(d),q);l.add(Y);let j=new gt({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});j.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let ie=new Ke(Pt(S),j);l.add(ie);let pe=.036,ae=[],se=(W,v,_,V,re=1)=>{let me=.2+pe,_e=W[0]-v,ue=W[2]-.78,de=Math.hypot(_e,ue),Te=Math.atan2(ue,_e)+re*Math.acos(me/de),Pe=[v+Math.cos(Te)*me,_,.78+Math.sin(Te)*me],O=[];for(let qe=0;qe<=18;qe++){let Oe=1-Math.pow(1-qe/18,1.6);O.push(new H(W[0]+(Pe[0]-W[0])*Oe,W[1]+(Pe[1]-W[1])*Oe-V*4*Oe*(1-Oe),W[2]+(Pe[2]-W[2])*Oe))}let fe=46,ye=2.85;for(let qe=1;qe<=fe;qe++){let Oe=qe/fe,Ie=Te+re*Oe*ye*6.2832,st=_-Oe*ye*pe*2.02;O.push(new H(v+Math.cos(Ie)*me,st,.78+Math.sin(Ie)*me))}let Re=Te+re*ye*6.2832,De=_-ye*pe*2.02;for(let[qe,Oe,Ie]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])O.push(new H(v+Math.cos(Re+re*qe)*(me+Ie),Math.max(pe+.02,De+Oe),.78+Math.sin(Re+re*qe)*(me+Ie)));let Ne=new zi(new Hn(O,!1,"centripetal"),230,pe,8),Qe=Ne.attributes.uv,Se=new Float32Array(Qe.count*3);for(let qe=0;qe<Qe.count;qe++){let Oe=.72+.28*Math.abs(Math.sin(Qe.getY(qe)*12.566));Se.set([.5*Oe,.4*Oe,.25*Oe],qe*3)}Ne.setAttribute("color",new nt(Se,3)),Ne.userData.l=1,ae.push(Ne.toNonIndexed());{let qe=O[O.length-1],Oe=new hn(pe*1.12,10,8);Oe.translate(qe.x,qe.y,qe.z);let Ie=Oe.attributes.uv;for(let yt=0;yt<Ie.count;yt++)Ie.setXY(yt,0,0);let st=new Float32Array(Ie.count*3);for(let yt=0;yt<Ie.count;yt++)st.set([.1,.085,.06],yt*3);Oe.setAttribute("color",new nt(st,3)),ae.push(Oe.toNonIndexed())}},G=W=>Ee+qi(W,7.3)+.05;se([-9.2,7.25,G(-9.2)],-16.5,.55,.55),se([-8.6,7.25,G(-8.6)],-16.5,.325,.8),se([-3.4,7.25,G(-3.4)],-5.5,.5,.12),se([-2.2,7.2,G(-2.2)],12.5,.5,.6,-1);let xe=new Ke(Pt(ae),(()=>{let W=new gt({vertexColors:!0,roughness:.95});return W.onBeforeCompile=v=>{v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),v.fragmentShader=v.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),li(v,f)},W})());l.add(xe);let Me=new kt(ne,ge,2.44),we=Me.attributes.uv,Ve={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},Ae=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((W,v)=>{let[_,V,re,oe]=Ve[W];for(let me=0;me<4;me++){let _e=v*4+me,ue=we.getX(_e),de=we.getY(_e);we.setXY(_e,(_+1+ue*(re-2))/2048,1-(V+1+(1-de)*(oe-2))/1024),v<2?Ae[_e*2]=256/2048:v>3&&(Ae[_e*2+1]=-256/1024)}}),Me.setAttribute("saut",new nt(Ae,2));let Ce=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],Ye=7,$=()=>(Ye=Ye*16807%2147483647)/2147483647,ht=[],be=[3,4,5,5];te.forEach((W,v)=>{for(let _=0;_<6;_++){let V=be[v]-($()<.3?1:0);_===0&&(V=[2,4,3,5][v]);for(let re=0;re<V;re++)ht.push([W,6.6+re*(ge+.012),Ee+7.5-1.25-_*2.5])}});let Le=new gt({map:o,normalMap:c,normalScale:new Be(1,1),roughness:.6});Le.onBeforeCompile=W=>{W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),li(W,f)};let ve=new Oi(Me,Le,ht.length),$e=new Float32Array(ht.length*4),Ge=new dt;return ht.forEach(([W,v,_],V)=>{let re=$()*4|0,oe=re===0?[1,8,0][$()*3|0]:re===1?[2,6,7][$()*3|0]:$()*Ce.length|0;I.set(Ce[oe]).multiplyScalar(.8+.4*$()),$e.set([I.r,I.g,I.b,re],V*4),Ge.makeTranslation(W+ne/2+($()-.5)*.03,v+ge/2,_+($()-.5)*.03),ve.setMatrixAt(V,Ge)}),Me.setAttribute("teinte",new _i($e,4)),ve.frustumCulled=!1,l.add(ve),l.traverse(W=>{W.isMesh&&(W.castShadow=W.receiveShadow=!0,W.renderOrder=-1)}),ie.castShadow=!1,{G:l,BO:D,vitres:ie,pieces:Y,cq:r,couleur:p,n:ht.length,tri:()=>l.children.reduce((W,v)=>W+(v.geometry.index?v.geometry.index.count:v.geometry.attributes.position.count)/3*(v.count||1),0)}}async function Hh(i,{leger:e,cube:t,pieces:n,brume:s,grain:r,sansCloture:a,sansRoute:o,sansPins:c,sansVille:l}){let u=new Nt,f=[],h=[],p=new He,x=11,b=()=>(x=x*16807%2147483647)/2147483647,g=(U,ee)=>{let C=U.attributes.position.count,D=new Float32Array(C*3);p.set(ee);for(let q=0;q<C;q++)D.set([p.r,p.g,p.b],q*3);return U.setAttribute("color",new nt(D,3)),U.deleteAttribute("uv"),U.index?U.toNonIndexed():U},m=(U,ee,C,D,q,Y,j,ie=f)=>{let pe=new kt(ee-U,D-C,Y-q);pe.translate((U+ee)/2,(C+D)/2,(q+Y)/2),ie.push(g(pe,j))},y=new Bt,R=new H(0,1,0),M=(U,ee,C,D,q=6,Y=C)=>{let j=new H(...U),ie=new H(...ee).sub(j),pe=ie.length(),ae=new At(Y,C,pe,q,1);ae.applyQuaternion(y.setFromUnitVectors(R,ie.normalize())),ae.translate((U[0]+ee[0])/2,(U[1]+ee[1])/2,(U[2]+ee[2])/2),f.push(g(ae,D))},E=(U,ee,C,D,q,Y,j=Math.PI)=>{let ie=document.createElement("canvas");ie.width=512,ie.height=Math.round(512*ee/U);let pe=ie.getContext("2d");C(pe,ie.width,ie.height);let ae=new si(ie);ae.colorSpace=Ct,ae.anisotropy=4;let se=new gt({map:ae,roughness:.6});se.onBeforeCompile=xe=>e(xe,t);let G=new Ke(new It(U,ee),se);G.rotation.y=j,G.position.set(D,q,Y),u.add(G)},w=(U,ee,C,D,q,Y)=>{U.fillStyle=Y,U.font=`700 ${q}px Oswald`,U.textAlign="center",U.textBaseline="middle",U.fillText(ee,C,D)};try{await document.fonts.load("700 40px Oswald")}catch{}let d=[],S=(U,ee,C)=>d.push([U,ee,C]),I="#6f777b",T=33.6,k=[],Z=[],B=[],K=[],L=[],J=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],X=(U,ee,C,D,q,Y,j,ie)=>{let pe=new H(...U),ae=new H(...ee).sub(pe).cross(new H(...C).sub(pe)).normalize();for(let[se,G]of[[U,D],[ee,q],[C,Y]])k.push(...se),Z.push(...G),B.push(j.r,j.g,j.b),K.push(ie),L.push(ae.x,ae.y,ae.z)},P=(U,ee,C,D,q,Y,j,ie)=>{X(U,ee,C,[0,0],[q,0],[q,Y],j,ie),X(U,C,D,[0,0],[q,Y],[0,Y],j,ie)},N=(U,ee,C,D,q,Y=0)=>{let j=new He(J[b()*J.length|0]).lerp(new He("#a39c92"),.35).multiplyScalar(.4+.2*b()),ie=1+Math.floor(b()*90),pe=new He("#a65a3c").lerp(new He("#8a7566"),.35).multiplyScalar(.42+.25*b()),ae=U+C,se=ee+D,G=Y+q;P([ae,Y,ee],[U,Y,ee],[U,G,ee],[ae,G,ee],C,q,j,ie),P([U,Y,ee],[U,Y,se],[U,G,se],[U,G,ee],D,q,j,ie),P([ae,Y,se],[ae,Y,ee],[ae,G,ee],[ae,G,se],D,q,j,ie);let xe=.5,Me=1.1+D*.1,we=ee+D/2;if(P([ae+xe,G-.1,ee-xe],[U-xe,G-.1,ee-xe],[U-xe,G+Me,we],[ae+xe,G+Me,we],C,1,pe,-ie),P([U-xe,G-.1,se+xe],[ae+xe,G-.1,se+xe],[ae+xe,G+Me,we],[U-xe,G+Me,we],C,1,pe,-ie),X([U,G,ee],[U,G,se],[U,G+Me,we],[0,0],[0,0],[0,0],j,-.5),X([ae,G,se],[ae,G,ee],[ae,G+Me,we],[0,0],[0,0],[0,0],j,-.5),b()<.7){let Ve=new He("#b98d6e"),Ae=U+C*(.2+.6*b());P([Ae+1.1,G,we-.3],[Ae,G,we-.3],[Ae,G+Me+1.1,we-.3],[Ae+1.1,G+Me+1.1,we-.3],1,1,Ve,-.5)}};for(let[U,ee,C,D]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let q=-U*1.55;for(;q<U*1.55;){let Y=(8+b()*9)*D;b()>.06&&N(q,U+b()*3,Y-.05,12,C*(.72+.5*b()),ee),q+=Y}}let z=new pt;for(let[U,ee,C]of[["position",k,3],["uv",Z,2],["color",B,3],["graine",K,1],["normal",L,3]])z.setAttribute(U,new nt(new Float32Array(ee),C));let te=new gt({vertexColors:!0,roughness:.9});te.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(U,t),s(U,46e3)};let ne=new Ke(z,te);l||u.add(ne);{let U=[],ee=[],D=xe=>62*Math.exp(-Math.pow((xe+70)/85,2))+36*Math.exp(-Math.pow((xe-190)/120,2))+30*Math.exp(-Math.pow((xe+330)/130,2))+5*Math.sin(xe*.045)+2.6*Math.sin(xe*.13+1)+14;for(let xe=0;xe<=120;xe++){let Me=-520+1040*xe/120;U.push(Me,-2,232,Me,D(Me)*.55,262,Me,D(Me),310)}for(let xe=0;xe<120;xe++)for(let Me=0;Me<2;Me++){let we=xe*3+Me;ee.push(we,we+1,we+3,we+3,we+1,we+4)}let q=new pt;q.setAttribute("position",new nt(new Float32Array(U),3)),q.setIndex(ee),q.computeVertexNormals();let Y=[];Y.push(g(q,"#5d6147"));let j=(xe,Me,we,Ve,Ae,Ce,Ye)=>m(xe,Me,we,Ve,Ae,Ce,Ye,Y),ie=-70,pe=78;j(ie-16,ie+16,pe-8,pe+1,300,318,"#7d7263"),j(ie-5,ie+12,pe,pe+11,303,313,"#8f8474"),j(ie-11,ie-5,pe,pe+27,304,312,"#948977");let ae=new At(.6,3.1,5,10);ae.translate(ie-8,pe+29.5,308),Y.push(g(ae,"#c9b48c")),j(ie-8.7,ie-7.3,pe+32,pe+38,307.3,308.7,"#d9a441");let se=new Bi(5.2,2);se.scale(1,1.1,1),se.translate(ie+7,pe+11,308),Y.push(g(se,"#a9a79c"));let G=new gt({vertexColors:!0,roughness:1,side:Vt});G.onBeforeCompile=xe=>{e(xe,t),s(xe,12e4)},u.add(new Ke(Pt(Y),G))}if(i==="a"){if(!o){let ee=new It(420,32);ee.rotateX(-Math.PI/2),ee.translate(0,.012,50.2);let C=new gt({map:r,roughness:.9});C.onBeforeCompile=j=>{j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),j.fragmentShader=j.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(j,t),s(j,6e4)};let D=new Ke(ee,C);if(u.add(D),m(-210,210,0,.14,38.8,39.05,"#8d8479"),m(-210,210,0,.14,55.95,56.2,"#8d8479"),!a){let j=[-11.2,-3.6];for(let[ae,se]of[[-80,j[0]-.3],[j[1]+.3,80]]){m(ae,se,0,.42,T-.14,T+.14,"#67625a");let G=Math.round((se-ae)/2.6);for(let Ce=0;Ce<=G;Ce++){let Ye=ae+(se-ae)*Ce/G;M([Ye,.3,T],[Ye,2.9,T],.036,I,8),M([Ye,2.9,T],[Ye,3.25,T+.3],.024,I,5)}for(let Ce of[.5,1.7,2.86])M([ae,Ce,T],[se,Ce,T],.018,I,5);for(let Ce of[.25,.6,.95])M([ae,2.9+.35*Ce,T+.3*Ce],[se,2.9+.35*Ce,T+.3*Ce],.008,"#8d9397",4);let xe=se-ae,Me=new It(xe,2.4),we=Me.attributes.uv;for(let Ce=0;Ce<we.count;Ce++)we.setXY(Ce,we.getX(Ce)*xe,we.getY(Ce)*2.4);Me.translate(0,1.68,0),Me.translate((ae+se)/2,0,T);let Ve=new gt({color:"#8f989c",roughness:.5,transparent:!0,side:Vt,depthWrite:!1});Ve.onBeforeCompile=Ce=>{Ce.vertexShader=Ce.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),Ce.fragmentShader=Ce.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(Ce,t)};let Ae=new Ke(Me,Ve);Ae.renderOrder=20,u.add(Ae)}for(let ae of j)m(ae-.3,ae+.3,0,3.1,T-.3,T+.3,"#6f675c"),m(ae-.37,ae+.37,3.1,3.24,T-.37,T+.37,"#7d7467");let ie=j[0]+.35,pe=j[1]-.35;for(let ae of[.18,1.2,2.55])m(ie,pe,ae-.05,ae+.05,T-.04,T+.04,"#2f4d5e");for(let ae of[ie,(ie+pe)/2,pe])m(ae-.05,ae+.05,.13,2.6,T-.04,T+.04,"#2f4d5e");for(let ae=ie+.16;ae<pe;ae+=.16)M([ae,.2,T],[ae,2.55,T],.014,"#37596c",5);E(1.5,.9,(ae,se,G)=>{ae.fillStyle="#e7e2d4",ae.fillRect(0,0,se,G),ae.fillStyle="#8a2a1e",ae.fillRect(0,0,se,G*.34),w(ae,"QUAI 3",se/2,G*.18,80,"#f2ecdd"),w(ae,"ACC\xC8S R\xC9SERV\xC9",se/2,G*.55,64,"#23282c"),w(ae,"AUX DOCKERS",se/2,G*.82,64,"#23282c")},(ie+pe)/2+1.9,1.75,T-.06)}let q=-1.6,Y=36.2;m(q,q+2.8,0,.16,Y,Y+2.6,"#67625a"),m(q+.08,q+2.72,.16,1.05,Y+.08,Y+2.52,"#9c9686"),m(q+.08,q+2.72,2.25,2.55,Y+.08,Y+2.52,"#9c9686"),m(q-.2,q+3,2.55,2.68,Y-.25,Y+2.85,"#8a2a1e");for(let j of[q+.08,q+1.36,q+2.62])m(j,j+.1,1.05,2.25,Y+.08,Y+.18,"#9c9686");m(q+.14,q+2.66,1.05,2.25,Y+.12,Y+2.48,"#1a1d1f",h),M([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let j=0;j<9;j++)M([-3.2-j*.75,1,37],[-3.95-j*.75,1,37],.045,j%2?"#a52a1c":"#e9e4d8",8);M([-9.9,0,37],[-9.9,.95,37],.05,I);for(let[j,ie]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let pe=ie<45?1:-1;M([j,0,ie],[j,7.2,ie],.085,"#3c4448",8,.05),M([j,7.1,ie],[j,7.5,ie+pe*1.5],.04,"#3c4448",6),m(j-.14,j+.14,7.42,7.54,ie+pe*1.35,ie+pe*2,"#3c4448"),S(j,7.38,ie+pe*1.7)}}let U=(ee,C,D)=>{M([ee,0,C],[ee+.5,D*.72,C],.2,"#4b3a2c",7,.13);for(let q=0;q<4;q++){let Y=q*1.57+b();M([ee+.5,D*.68,C],[ee+.5+Math.cos(Y)*1.7,D*.9,C+Math.sin(Y)*1.5],.07,"#4b3a2c",5,.04)}for(let q=0;q<34;q++){let Y=.45+b()*.65,j=new Bi(Y,1),ie=j.attributes.position,pe=j.attributes.normal;for(let G=0;G<ie.count;G++){let xe=Math.round(ie.getX(G)/Y*9),Me=Math.round(ie.getY(G)/Y*9),we=Math.round(ie.getZ(G)/Y*9),Ve=.72+.5*Math.abs(Math.sin(xe*1.7+Me*3.1+we*2.3+q)),Ae=Math.hypot(xe,Me,we)||1;ie.setXYZ(G,ie.getX(G)*Ve,ie.getY(G)*Ve*.55,ie.getZ(G)*Ve),pe.setXYZ(G,xe/Ae,Me/Ae+.25,we/Ae)}let ae=b()*6.28,se=Math.sqrt(b())*2.9;j.translate(ee+.5+Math.cos(ae)*se,D*.95+b()*.75-se*.13,C+Math.sin(ae)*se),f.push(g(j,["#2b361f","#38442a","#434c2c","#323c22"][b()*4|0]))}};c||(U(-29,58.6,9),U(-17.5,59,10.5),U(8.5,58.7,9.6),U(13.5,60,8.4),U(29,58.8,10.2),U(-44,59,9),U(44,59,9.6))}else{let U=G=>new Promise((xe,Me)=>new Kt().load("quai/"+G+".webp?v=1",we=>{we.colorSpace=Ft,we.wrapS=tn,we.anisotropy=4,xe(we)},0,Me)),[ee,C]=await Promise.all([U("mur"),U("mur_r")]),D=160,q=4.6,Y=[-11.4,-4.2],j=[];for(let[G,xe,Me]of[[-80,Y[0],0],[Y[1],80,0],[Y[0],Y[1],3.55]]){let we=new It(xe-G,q-Me);we.rotateY(Math.PI);let Ve=we.attributes.uv;we.translate((G+xe)/2,(q+Me)/2,T);for(let Ae=0;Ae<Ve.count;Ae++)Ve.setXY(Ae,(-we.attributes.position.getX(Ae)+80)/18,we.attributes.position.getY(Ae)/q);j.push(we)}let ie=(G,xe,Me,we)=>{let Ve=new kt(xe-G,Me,.3+T-we);Ve.translate((G+xe)/2,Me/2,(we+T+.3)/2);let Ae=Ve.attributes.uv,Ce=Ve.attributes.position;for(let Ye=0;Ye<Ae.count;Ye++)Ae.setXY(Ye,(Ce.getX(Ye)+Ce.getZ(Ye)*.6+G*2.7)/18,Math.min(.935,Ce.getY(Ye)/q));j.push(Ve)};for(let G=-77;G<80;G+=7.6){let xe=G+.6;xe>Y[0]-.9&&xe<Y[1]+.9||ie(xe-.32,xe+.32,4.6,T-.22)}for(let G of Y)ie(G-.32,G+.32,4.95,T-.26);let pe=new gt({map:ee,normalMap:C,normalScale:new Be(1,1),roughness:.92});pe.onBeforeCompile=G=>{G.uniforms.gra={value:r},G.vertexShader=G.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),G.fragmentShader=G.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(G,t)};let ae=new Ke(Pt(j),pe);u.add(ae),m(-80,80,4.6,4.74,T-.12,T+.5,"#6e6658");for(let G=0;G<18;G++){let xe=Y[0]+.32+G*(Y[1]-Y[0]-.64)/18,Me=xe+(Y[1]-Y[0]-.64)/18;m(xe+.012,Me-.012,.08,3.5,T+(G%2?.1:.13),T+.2,"#2c5a63")}for(let G of[.35,1.8,3.3])m(Y[0]+.32,Y[1]-.32,G-.07,G+.07,T+.03,T+.14,"#264d55");m((Y[0]+Y[1])/2-.04,(Y[0]+Y[1])/2+.04,.08,3.5,T,T+.14,"#1e3d44"),M([(Y[0]+Y[1])/2-.5,1.3,T-.02],[(Y[0]+Y[1])/2+.5,1.3,T-.02],.03,"#1b1d1f"),E(2.5,.8,(G,xe,Me)=>{G.fillStyle="#8a2a1e",G.fillRect(0,0,xe,Me),w(G,"QUAI 3",xe/2,Me*.53,120,"#f0e8d6")},(Y[0]+Y[1])/2,4.08,T-.03);for(let G of[-16.5,-1.2,6.4,14,21.6]){M([G,3.75,T],[G,3.95,T-.55],.025,"#24282a");let xe=new At(.06,.24,.2,14);xe.translate(G,3.86,T-.6),f.push(g(xe,"#24404a")),S(G,3.76,T-.6)}M([10.9,0,T-.09],[10.9,4.5,T-.09],.06,"#5d4a3a",8),M([-19,0,T-.09],[-19,4.5,T-.09],.06,"#5d4a3a",8);let se=(G,xe,Me)=>{for(let we=0;we<Me;we++){let Ve=we*.15,Ae=(b()-.5)*.08;for(let Ce=0;Ce<6;Ce++)m(G+Ae+Ce*.205,G+Ae+Ce*.205+.15,Ve+.12,Ve+.145,xe,xe+.8,"#8a6a45");for(let Ce of[0,.36,.7])m(G+Ae,G+Ae+1.18,Ve+.02,Ve+.12,xe+Ce,xe+Ce+.09,"#6f5435")}};se(2.2,32.55,7),se(3.6,32.5,4)}let ge=n.clone();ge.onBeforeCompile=n.onBeforeCompile;let F=new Ke(Pt(f.length?f:[g(new kt(.01,.01,.01),"#000")]),ge);if(F.castShadow=F.receiveShadow=!0,u.add(F),h.length){let U=new gt({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});U.onBeforeCompile=ee=>e(ee,t),u.add(new Ke(Pt(h),U))}if(d.length){let U=d.map(([ee,C,D])=>{let q=new Bi(i==="a"?.16:.1,1);return q.scale(1,.45,1),q.translate(ee,C,D),g((q.index,q),"#ffffff")});u.add(new Ke(Pt(U),new sn({color:new He(6,3.6,1.5)})))}return u.children.forEach(U=>{U.material.isMeshStandardMaterial&&U!==ne&&(U.receiveShadow=!0)}),ne.renderOrder=2,u}var at=33.6,wn=[-11.2,-3.6];async function Wh({leger:i,cube:e,usure:t,grain:n}){let s=new Nt,r=[],a=[],o=new He,c=5,l=()=>(c=c*16807%2147483647)/2147483647,u=(P,N,z=0)=>{let te=P.attributes.position.count,ne=new Float32Array(te*4);o.set(N);for(let ge=0;ge<te;ge++)ne.set([o.r,o.g,o.b,z],ge*4);return P.setAttribute("peint",new nt(ne,4)),P.deleteAttribute("uv"),P.index?P.toNonIndexed():P},f=(P,N,z,te,ne,ge,F,U=0)=>{let ee=new kt(N-P,te-z,ge-ne);ee.translate((P+N)/2,(z+te)/2,(ne+ge)/2),r.push(u(ee,F,U))},h=new Bt,p=new H(0,1,0),x=(P,N,z,te,ne=6,ge=0)=>{let F=new H(...P),U=new H(...N).sub(F),ee=U.length(),C=new At(z,z,ee,ne,1);C.applyQuaternion(h.setFromUnitVectors(p,U.normalize())),C.translate((P[0]+N[0])/2,(P[1]+N[1])/2,(P[2]+N[2])/2),r.push(u(C,te,ge))},b=P=>new Promise((N,z)=>new Kt().load("quai/"+P+".webp?v=1",te=>{te.colorSpace=Ft,te.wrapS=tn,te.anisotropy=4,N(te)},0,z)),[g,m]=await Promise.all([b("mur"),b("mur_r")]),y=(P,N,z,te,ne,ge,F,U=0,ee=.018)=>{let C=N-P,D=te-z,q=ge-ne,Y=[],j=[],ie=[],pe=(Me,we,Ve,Ae,Ce,Ye,$)=>{let ht=Y.length/3;for(let[be,Le]of[[0,0],[1,0],[1,1],[0,1]])Y.push(Me[0]+we[0]*Ae*be+Ve[0]*Ce*Le,Me[1]+we[1]*Ae*be+Ve[1]*Ce*Le,Me[2]+we[2]*Ae*be+Ve[2]*Ce*Le),j.push(Ye+Ae*be/18,$+Ce*Le/4.6);ie.push(ht,ht+1,ht+2,ht,ht+2,ht+3)},ae=U*.42/4.6+5e-4,se=ee;pe([N-se,z,ne],[-1,0,0],[0,1,0],C-2*se,D-se,F,ae),pe([P+se,z,ge],[1,0,0],[0,1,0],C-2*se,D-se,F+.21,ae),pe([P,z,ne+se],[0,0,1],[0,1,0],q-2*se,D-se,F+.37,ae),pe([N,z,ge-se],[0,0,-1],[0,1,0],q-2*se,D-se,F+.55,ae),pe([N-se,te,ne+se],[-1,0,0],[0,0,1],C-2*se,q-2*se,F+.1,ae+.006);let G=(Me,we,Ve,Ae)=>{let Ce=Y.length/3;for(let Ye of[Me,we,Ve,Ae])Y.push(...Ye),j.push(F+(Ye[0]+Ye[2])/18,ae+Math.min(.08,(Ye[1]-z)/4.6));ie.push(Ce,Ce+1,Ce+2,Ce,Ce+2,Ce+3)};G([N-se,te-se,ne],[P+se,te-se,ne],[P+se,te,ne+se],[N-se,te,ne+se]),G([P+se,z,ne],[P,z,ne+se],[P,te-se,ne+se],[P+se,te-se,ne]),G([N,z,ne+se],[N-se,z,ne],[N-se,te-se,ne],[N,te-se,ne+se]),G([P,te-se,ge-se],[P,te-se,ne+se],[P+se,te,ne+se],[P+se,te,ge-se]),G([N,te-se,ne+se],[N,te-se,ge-se],[N-se,te,ge-se],[N-se,te,ne+se]);let xe=new pt;xe.setAttribute("position",new nt(new Float32Array(Y),3)),xe.setAttribute("uv",new nt(new Float32Array(j),2)),xe.setIndex(ie),xe.computeVertexNormals(),a.push(xe)},R=new gt({map:g,normalMap:m,normalScale:new Be(1.2,1.2),side:Vt,roughness:.94});R.onBeforeCompile=P=>{P.uniforms.gra={value:n},P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(P,e)};let M=[[wn[0]-.62,wn[0]],[wn[1],wn[1]+.62]];M.forEach(([P,N],z)=>{f(P+.02,N-.02,.3,3.2,at-.292,at+.292,"#2e2a24"),y(P-.06,N+.06,0,.34,at-.38,at+.38,.11+z*.3,0,.03);{let te=z?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],ne=.34;te.forEach((ge,F)=>{let U=()=>l()*.018;y(P+U(),N-U(),ne,ne+ge-.004-l()*.006,at-.31+U(),at+.31-U(),.07+F*.173+z*.41,F%3,.012+l()*.022),ne+=ge})}y(P-.09,N+.09,3.14,3.27,at-.41,at+.41,.5+z*.2,1,.03),y(P+.03,N-.03,3.27,3.36,at-.28,at+.28,.8+z*.1,2,.04)});let E=[[-46,M[0][0]],[M[1][1],46]];for(let[P,N]of E){f(P,N,.02,.45,at-.13,at+.13,"#2e2a24");let z=Math.round((N-P)/1.5);for(let ne=0;ne<z;ne++){let ge=P+(N-P)*ne/z;y(ge+.003,ge+(N-P)/z-.003,0,.36,at-.15+(l()-.5)*.008,at+.15,l()*4,l()*3|0,.014)}let te=Math.round((N-P)/1.1);for(let ne=0;ne<te;ne++){let ge=P+(N-P)*ne/te;y(ge+.003,ge+(N-P)/te-.003,.36,.47,at-.2+(l()-.5)*.008,at+.2,l()*4,l()*3|0,.022)}}let w=new Ke(Pt(a),R);s.add(w);let d="#59626a",S="#043650",I="#14181a",T=(P,N)=>{let z=new It(N-P,2.42,Math.ceil((N-P)/.65),4),te=z.attributes.position,ne=z.attributes.uv,ge=N-P;for(let F=0;F<te.count;F++){let U=te.getX(F)+(P+N)/2,ee=te.getY(F)+1.7,C=U*1.31%1,D=Math.sin(Math.PI*(ee-.49)/2.42)*(.035+.03*Math.sin(U*.83)+.02*Math.sin(U*2.1));ne.setXY(F,U,ee+.012*Math.sin(U*1.3)),te.setXYZ(F,U,ee,at+D)}return z.computeVertexNormals(),z},k=[];for(let[P,N]of E){let z=Math.round((N-P)/2.6),te=(N-P-.1)/z;for(let ne=0;ne<=z;ne++){let ge=P+.05+te*ne,F=(l()-.5)*.02;x([ge,.44,at-.02],[ge+F,2.93,at-.02],.032,d,10),x([ge+F,2.92,at-.02],[ge+F,3.28,at-.3],.02,d,8);let U=new hn(.034,10,6);U.translate(ge+F,2.935,at-.02),r.push(u(U,d)),f(ge-.07,ge+.07,.47,.485,at-.1,at+.08,d);for(let ee of[.62,1.15,1.7,2.25,2.8])f(ge-.037,ge+.037,ee-.012,ee+.012,at-.057,at+.02,"#747d84");ne%4===2&&x([ge,2.5,at],[ge+1.05,.5,at+.02],.02,d,8)}for(let ne of[.56,1.7,2.86])x([P,ne,at+.012],[N,ne,at+.012],.0065,"#7c858b",5);for(let ne of[.18,.58,.98]){let ge=2.92+.36*ne,F=at-.02-.28*ne;for(let U=0;U<z;U++){let ee=P+.05+te*U;for(let C=0;C<4;C++){let D=q=>-.2*q*(1-q);x([ee+te*C/4,ge+D(C/4),F],[ee+te*(C+1)/4,ge+D((C+1)/4),F],.0045,"#6a7076",4)}if(Math.abs(ee)<24)for(let C=0;C<12;C++){let D=(C+.5)/12,q=ee+te*D,Y=ge-.05*4*D*(1-D);x([q-.018,Y-.022,F],[q+.018,Y+.022,F],.0028,"#6a7076",3),x([q+.016,Y-.018,F-.014],[q-.016,Y+.018,F+.014],.0028,"#6a7076",3)}}}k.push(T(P+.02,N-.02))}let Z=new gt({color:"#656e75",roughness:.5,transparent:!0,side:Vt,depthWrite:!1});Z.onBeforeCompile=P=>{P.uniforms.usu={value:t},P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(P,e)};let B=new Ke(Pt(k),Z);B.renderOrder=20,s.add(B);{let P=wn[0]+.06,N=wn[1]-.06,z=at-.02,te=.16,ne=2.72;f(P-7,N,0,.022,z-.03,z+.03,"#3a3330"),f(P,N,te,te+.14,z-.05,z+.05,S,1),f(P,N,ne-.08,ne,z-.04,z+.04,S,1),f(P,N,1.18,1.24,z-.03,z+.03,S,1);for(let F of[P,P+(N-P)/3,P+(N-P)*2/3,N-.08])f(F,F+.08,te+.14,ne-.08,z-.04,z+.04,S,1);let ge=Math.round((N-P)/.125);for(let F=1;F<ge;F++){let U=P+.04+(N-P-.08)*F/ge;f(U-.011,U+.011,te+.14,ne+.17,z-.011,z+.011,S,1);let ee=new At(.001,.0165,.08,4);ee.rotateY(Math.PI/4),ee.translate(U,ne+.21,z),r.push(u(ee,S,1))}for(let F=0;F<3;F++){let U=P+(N-P)*F/3+.08,ee=P+(N-P)*(F+1)/3;x([U,te+.14,z+.035],[ee,1.18,z+.035],.014,S,6,1)}for(let F of[P+.9,N-.9]){let U=new At(.085,.085,.05,20);U.rotateX(Math.PI/2),U.translate(F,.105,z),r.push(u(U,I)),f(F-.13,F+.13,.13,.2,z-.045,z+.045,S,1)}f(N-.3,N-.06,1.02,1.4,z-.07,z+.07,"#20282c",1),x([N-.2,1.28,z-.07],[N-.2,1.28,z-.13],.011,"#8a8f92",8),x([N-.2,1.28,z-.125],[N-.33,1.28,z-.125],.011,"#8a8f92",8);for(let F of[2.45])f(wn[1]-.02,wn[1]+0,F-.2,F+.2,z-.1,z+.1,d);for(let[F,U]of M){let ee=(F+U)/2;x([ee,2.62,at-.31],[ee,2.62,at-.47],.016,I,8),f(ee-.03,ee+.03,2.54,2.7,at-.325,at-.305,I);let C=new At(.03,.15,.11,18);C.translate(ee,2.66,at-.5),r.push(u(C,I))}}let K=new gt({roughness:.5});K.onBeforeCompile=P=>{P.uniforms.usu={value:t},P.uniforms.gra={value:n},P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(P,e)};let L=new Ke(Pt(r),K);s.add(L);try{await document.fonts.load("700 40px Oswald")}catch{}let J=(P,N,z,te,ne,ge)=>{let F=document.createElement("canvas");F.width=640,F.height=Math.round(640*N/P);let U=F.getContext("2d"),ee=F.width,C=F.height;ge(U,ee,C);let D=3,q=()=>(D=D*16807%2147483647)/2147483647;for(let pe=0;pe<46;pe++){let ae=q()*ee,se=20+q()*C*.5,G=U.createLinearGradient(0,0,0,se);G.addColorStop(0,`rgba(60,38,22,${.05+.14*q()})`),G.addColorStop(1,"rgba(60,38,22,0)"),U.save(),U.translate(ae,q()<.6?0:q()*C*.6),U.fillStyle=G,U.fillRect(0,0,1+q()*5,se),U.restore()}for(let[pe,ae]of[[22,22],[ee-22,22],[22,C-22],[ee-22,C-22]]){let se=U.createRadialGradient(pe,ae+4,3,pe,ae+6,26);se.addColorStop(0,"rgba(74,30,12,.95)"),se.addColorStop(1,"rgba(74,30,12,0)"),U.fillStyle=se,U.fillRect(pe-28,ae-22,56,60),U.fillStyle="#4a4f52",U.beginPath(),U.arc(pe,ae,8,0,7),U.fill()}for(let pe=0;pe<9;pe++){let ae=q()<.5?q()*14:ee-q()*14,se=q()*C;U.fillStyle="#3b2115",U.beginPath(),U.ellipse(ae,se,3+q()*9,2+q()*7,q()*3,0,7),U.fill()}let Y=new si(F);Y.colorSpace=Ct,Y.anisotropy=8;let j=new gt({map:Y,color:"#8c8c8c",roughness:.8});j.onBeforeCompile=pe=>i(pe,e);let ie=new Ke(new It(P,N),j);ie.rotation.y=Math.PI,ie.position.set(z,te,ne),ie.receiveShadow=!0,s.add(ie)},X=(P,N,z,te,ne,ge,F=2)=>{P.fillStyle=ge,P.font=`700 ${ne}px Oswald`,P.letterSpacing=F+"px",P.textAlign="center",P.textBaseline="middle",P.fillText(N,z+F/2,te)};J(1.35,.9,(wn[0]+wn[1])/2,1.82,at-.075,(P,N,z)=>{P.fillStyle="#d9d3c2",P.fillRect(0,0,N,z),P.fillStyle="#7c2018",P.fillRect(0,0,N,z*.4),P.strokeStyle="#22282c",P.lineWidth=7,P.strokeRect(9,9,N-18,z-18),X(P,"QUAI 3",N/2,z*.22,128,"#ece5d3",6),X(P,"ACC\xC8S R\xC9SERV\xC9",N/2,z*.56,70,"#22282c",3),X(P,"AUX DOCKERS",N/2,z*.79,70,"#22282c",3)}),J(.46,.46,M[1][0]+.31,1.72,at-.322,(P,N,z)=>{P.fillStyle="#b7862a",P.fillRect(0,0,N,z),P.strokeStyle="#1c1e1f",P.lineWidth=18,P.strokeRect(20,20,N-40,z-40),X(P,"DANGER",N/2,z*.27,128,"#1c1e1f",4),X(P,"ENGINS EN",N/2,z*.55,92,"#1c1e1f",3),X(P,"MAN\u0152UVRE",N/2,z*.76,92,"#1c1e1f",3)});{let P=M.map(([N,z])=>{let te=new hn(.052,12,8);return te.translate((N+z)/2,2.575,at-.5),te});s.add(new Ke(Pt(P),new sn({color:new He(7,4.2,1.8)})))}{let P=new It(92,.9);P.rotateX(-Math.PI/2),P.translate(0,.012,at-.42);let N=new sn({color:"#0c0906",transparent:!0,depthWrite:!1});N.onBeforeCompile=te=>{te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),te.fragmentShader=te.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(at-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${wn[0].toFixed(2)},wP.x)*step(wP.x,${wn[1].toFixed(2)}));`)};let z=new Ke(P,N);z.renderOrder=12,s.add(z)}return w.castShadow=w.receiveShadow=L.castShadow=L.receiveShadow=B.receiveShadow=!0,s}var Bo=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],zo=33.75,ux=38.9,Zn=39.2,Ps=55.4,Go=6.9,Xh=i=>i>0?38.35:56.15,qh=1.75;async function Yh({leger:i,cube:e,brume:t,usure:n,grain:s}){let r=new Nt,a=[],o=[],c=new He,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(L,J,X=0)=>{let P=L.attributes.position.count,N=new Float32Array(P*4);c.set(J);for(let z=0;z<P;z++)N.set([c.r,c.g,c.b,X],z*4);return L.setAttribute("peint",new nt(N,4)),L.deleteAttribute("uv"),L.index?L.toNonIndexed():L},h=(L,J,X,P,N,z,te,ne=0,ge=a)=>{let F=new kt(J-L,P-X,z-N);F.translate((L+J)/2,(X+P)/2,(N+z)/2),ge.push(f(F,te,ne))},p=new Bt,x=new H(0,1,0),b=(L,J,X,P,N=8,z=0,te=X)=>{let ne=new H(...L),ge=new H(...J).sub(ne),F=ge.length(),U=new At(te,X,F,N,1);U.applyQuaternion(p.setFromUnitVectors(x,ge.normalize())),U.translate((L[0]+J[0])/2,(L[1]+J[1])/2,(L[2]+J[2])/2),a.push(f(U,P,z))},g=await new Promise((L,J)=>new Kt().load("quai/route.webp?v=1",X=>{X.colorSpace=Ft,X.wrapS=X.wrapT=tn,X.anisotropy=4,L(X)},0,J)),m=new It(900,110);m.rotateX(-Math.PI/2),m.translate(0,0,zo+55);let y=new gt({map:s,roughness:.9});y.onBeforeCompile=L=>{L.uniforms.rou={value:g},L.uniforms.lam={value:Bo.map(([J,X])=>new Be(J,Xh(X)+X*qh))},L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${Bo.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${Zn.toFixed(2)},${Zn.toFixed(2)}+w.y,z)*smoothstep(${Ps.toFixed(2)}+w.y,${Ps.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${Zn.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((Zn+Ps)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${Zn.toFixed(2)})*3.2)+exp(-max(0.,${Ps.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${zo.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(zo+.35).toFixed(2)})*1.9)*step(${(zo+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${Bo.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(Go*Go).toFixed(1)}/(r2+${(Go*Go).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(L,e),t(L,6e4)};let R=new Ke(m,y);r.add(R);let M="#4f4a42",E=(L,J)=>{for(let X=-90;X<90;X+=1){let P=L<45&&X>-12&&X<-3,N=P?.035:.15;if(Math.abs(X)>46&&X%2)continue;let z=Math.abs(X)>46?2:1;h(X+.004,X+z-.004,-.02,N+(u()-.5)*.008,L+(u()-.5)*.012,J,c.set(M).multiplyScalar(.8+.4*u()).getStyle())}};E(ux,Zn),E(Ps,Ps+.3);let w=(L,J,X)=>{let P=new At(X,X,.012,28);P.translate(L,.004,J),a.push(f(P,"#1b1c1d"));let N=new At(X*.82,X*.82,.004,28);N.translate(L,.012,J),a.push(f(N,"#2c2e2f"));for(let z=-3;z<4;z++)h(L-X*.72,L+X*.72,.012,.018,J+z*X*.2-.012,J+z*X*.2+.012,"#1a1b1c")};w(-1.4,43.2,.36),w(12.2,50.8,.36),w(-17,45,.36);for(let L of[-2.2,15.5,-20.5]){h(L,L+.75,0,.01,Zn+.02,Zn+.4,"#151617");for(let J=0;J<9;J++)h(L+.04+J*.08,L+.065+J*.08,.008,.02,Zn+.05,Zn+.37,"#2e3031")}let d="#1d3a36",S=[],I=[];Bo.forEach(([L,J])=>{let X=Xh(J),P=0;b([L,P,X],[L,P+.14,X],.17,d,14,1,.15),b([L,.14,X],[L,1.1,X],.105,d,14,1,.098),b([L,1.1,X],[L,1.16,X],.115,d,14,1,.1),b([L,1.16,X],[L,6.2,X],.078,d,12,1,.05);for(let U of[2.9,6.1])b([L,U,X],[L,U+.05,X],.082,d,12,1);h(L-.055,L+.055,.42,.78,X-.108*J-.012,X-.108*J+.012,"#16302c",1);let N=new Hn([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([U,ee])=>new H(L,ee,X+J*U))),z=new zi(N,18,.036,8);a.push(f(z,d,1)),b([L,6.45,X+J*.03],[L,7.24,X+J*.62],.014,d,6,1);let te=X+J*qh,ne=new At(.07,.23,.2,18);ne.scale(.9,1,1.35),ne.translate(L,7.24,te),a.push(f(ne,d,1));let ge=new At(.24,.24,.03,18);ge.scale(.9,1,1.35),ge.translate(L,7.13,te),a.push(f(ge,"#12211f",1));let F=new hn(.17,16,8);F.scale(.9,.42,1.35),F.translate(L,7.11,te),I.push(F),S.push([L,7.08,te])});{let N="#625c4d",z="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,N,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,z,1);for(let ne of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let ge of[35,37.3-.07])h(ne,ne+.07,1.06,2.3,ge,ge+.07,N,1);for(let ne of[-1.9,.9-.07])h(ne,ne+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,N,1);h(-1.9,.9,2.22,2.42,35,37.3,N,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,z,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let ne=0;ne<14;ne++)h(-1.9-.25+ne*.245,-1.9-.2+ne*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");b([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[ne,ge,F,U]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(ne,ge,1.06,2.22,F,U,"#ffffff",0,o);for(let ne of[-1.9+.03,.9-.036])h(ne,ne+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,o);let te=new hn(.07,10,6);te.scale(1.6,.5,1),te.translate((-1.9+.9)/2,2.18,(35+37.3)/2),I.push(te)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let P=0;P<16;P++)h(-2.75-.1-(P+1)*.5,-2.75-.1-P*.5,.87,.97,37.9-.2,37.9-.16,P%2?"#a39f92":"#7d160d",1);let X=-2.75-8.2;b([X,0,37.9-.18],[X,.84,37.9-.18],.03,"#2b2e30");for(let P of[1,-1])b([X,.84,37.9-.18],[X,1,37.9-.18+P*.07],.014,"#2b2e30")}for(let L=-26;L<27;L+=1.9){if(L>-13&&L<-2.2||Math.abs(L-2.5)<.8||Math.abs(L+13.5)<.8||Math.abs(L-18.5)<.8)continue;b([L,0,38.62],[L,.86,38.62],.04,"#14191b",10,1),b([L,.86,38.62],[L,.9,38.62],.052,"#14191b",10,1);let J=new hn(.05,10,6);J.translate(L,.92,38.62),a.push(f(J,"#14191b",1)),b([L,.7,38.62],[L,.745,38.62],.042,"#8f8b80",10)}let T=new gt({roughness:.5});T.onBeforeCompile=L=>{L.uniforms.usu={value:n},L.uniforms.gra={value:s},L.vertexShader=L.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),L.fragmentShader=L.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(L,e),t(L,6e4)};let k=new Ke(Pt(a),T);r.add(k);let Z=new gt({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});Z.onBeforeCompile=L=>i(L,e);let B=new Ke(Pt(o),Z);B.renderOrder=15,r.add(B);let K=L=>Pt(L.map(J=>(J=J.index?J.toNonIndexed():J,J.deleteAttribute("uv"),J)));r.add(new Ke(K(I),new sn({color:new He(7,4.1,1.7)})));{let L=S.map(([P,N,z])=>{let te=new It(2.6,2.6);return te.rotateY(Math.PI),te.translate(P,N,z-.25),te}),J=new sn({color:new He(1,.5,.18),transparent:!0,depthWrite:!1,blending:cr,toneMapped:!1});J.onBeforeCompile=P=>{P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let X=new Ke(Pt(L),J);X.renderOrder=16,r.add(X)}return R.receiveShadow=k.receiveShadow=k.castShadow=!0,r}var Ls=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Zh({mat:i,leger:e,cube:t,brume:n,grain:s,temps:r}){let a=new Nt,o=(M,E)=>new Promise((w,d)=>new Kt().load("quai/"+M+".webp?v=2",S=>{S.colorSpace=Ct,E&&(S.wrapS=S.wrapT=qt),S.anisotropy=E?2:1,w(S)},0,d)),[c,l]=await Promise.all([o("aiguilles"),o("ecorce",1)]),u=new yi({map:l});u.onBeforeCompile=M=>{i(M,t),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(M,6e4)};let f=new yi({map:c,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=M=>{i(M,t),M.uniforms.tps=r,M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(M,6e4)};let h=29,p=()=>(h=h*16807%2147483647)/2147483647,x=()=>p()*2-1,b=(M,E,w,d,S=1,I=.7)=>{let T=new Hn(M.map(te=>new H(...te))),k=Math.max(4,M.length*3),Z=E>.12?11:6,B=[],K=[],L=[],J=[],X=[],P=T.computeFrenetFrames(k,!1),N=T.getLength();for(let te=0;te<=k;te++){let ne=te/k,ge=T.getPointAt(ne),F=(E+(w-E)*Math.pow(ne,.8))*(1+(E>.2?.75*Math.exp(-ne*16):0));for(let U=0;U<=Z;U++){let ee=U/Z*6.2832,C=P.normals[te].clone().multiplyScalar(Math.cos(ee)).addScaledVector(P.binormals[te],Math.sin(ee)),D=E>.15?1+.05*Math.sin(ee*3+ne*9)+.04*Math.sin(ee*5-ne*13):1;B.push(ge.x+C.x*F*D,ge.y+C.y*F*D,ge.z+C.z*F*D),L.push(C.x,C.y,C.z),K.push(U/Z*Math.max(1,Math.round(E*6)),ne*N*.42),J.push(S+(I-S)*ne)}}for(let te=0;te<k;te++)for(let ne=0;ne<Z;ne++){let ge=te*(Z+1)+ne,F=ge+Z+1;X.push(ge,ge+1,F,F,ge+1,F+1)}let z=new pt;z.setAttribute("position",new nt(new Float32Array(B),3)),z.setAttribute("normal",new nt(new Float32Array(L),3)),z.setAttribute("uv",new nt(new Float32Array(K),2)),z.setAttribute("om",new nt(new Float32Array(J),1)),z.setIndex(X),d.push(z)},g=M=>{let E=[],w=[],d=[],S=[],I=[],T=[],k=[11.2,10,12.1][M],Z=[.9,-1.3,.5][M],B=k*.64,K=[5.2,4.7,5.7][M],J=[Z*1.15*.86,B,Z*.18];b([[0,-.1,0],[Z*.1,B*.25,.05],[Z*.46,B*.55,-.08],[Z*.8,B*.82,.1],J],.3,.19,E,.75,.95);let X=[],P=[5,4,6][M];for(let U=0;U<P;U++){let ee=U/P*6.283+p()*.6,C=K*(.38+.14*p()),D=[J[0]+Math.cos(ee)*C,k*.865+p()*.3,J[2]+Math.sin(ee)*C];b([[J[0]+x()*.03,B-.35,J[2]],[J[0]+Math.cos(ee)*C*.3,B+(D[1]-B)*.42,J[2]+Math.sin(ee)*C*.3],[J[0]+Math.cos(ee)*C*.68,B+(D[1]-B)*.8,J[2]+Math.sin(ee)*C*.68],D],.125,.055,E,.85,.5);for(let q=0;q<4;q++){let Y=ee+(q-1.5)*.42+x()*.15,j=K*(.66+.24*p()),ie=[J[0]+Math.cos(Y)*j,k*.895+x()*.16-j/K*.25,J[2]+Math.sin(Y)*j];b([[J[0]+Math.cos(ee)*C*.62,B+(D[1]-B)*.74,J[2]+Math.sin(ee)*C*.62],[(D[0]+ie[0])/2,(D[1]+ie[1])/2-.12,(D[2]+ie[2])/2],ie],.05,.018,E,.55,.35),X.push(ie)}X.push(D)}let N=[];for(let U of X)N.push([U[0],U[1]+.28,U[2],.85+p()*.35]);for(let U=0;U<30;U++){let ee=U*2.39996,C=Math.sqrt((U+.5)/30)*K*.86;N.push([J[0]+Math.cos(ee)*C+x()*.25,k-.25-C/K*(C/K)*.55+p()*.22,J[2]+Math.sin(ee)*C+x()*.25,.8+p()*.42])}let z=new H,te=new H,ne=new H,ge=new H;for(let[U,ee,C,D]of N){let q=Math.round(17*D);for(let Y=0;Y<q;Y++){let j=1-1.62*(Y+.5)/q,ie=Math.sqrt(Math.max(0,1-j*j)),pe=Y*2.39996+U*3;ge.set(Math.cos(pe)*ie,j,Math.sin(pe)*ie);let ae=U+ge.x*D*.72,se=ee+ge.y*D*.4,G=C+ge.z*D*.72;ne.copy(ge),ne.x+=x()*.5,ne.y+=.25+x()*.4,ne.z+=x()*.5,ne.normalize(),z.set(x(),x()*.5,x()).cross(ne).normalize(),te.copy(ne).cross(z);let xe=D*(.46+.2*p()),Me=p()*4|0,we=Me%2*.5+.004,Ve=(Me>>1)*.5+.004,Ae=w.length/3,Ce=(ae-J[0])/K,Ye=(G-J[2])/K,$=Math.min(1,Math.hypot(Ce,Ye)),ht=Math.min(1,Math.max(.05,.3+.52*ge.y+.25*$+(se-k*.93)*.22));for(let[be,Le]of[[-1,-1],[1,-1],[1,1],[-1,1]]){w.push(ae+(z.x*be+te.x*Le)*xe,se+(z.y*be+te.y*Le)*xe,G+(z.z*be+te.z*Le)*xe);let ve=new H(ge.x*.8+Ce*.5+(z.x*be+te.x*Le)*.35,ge.y*.75+.35+(z.y*be+te.y*Le)*.35,ge.z*.8+Ye*.5+(z.z*be+te.z*Le)*.35).normalize();d.push(ve.x,ve.y,ve.z),S.push(we+(be+1)/2*.492,Ve+(Le+1)/2*.492),I.push(Math.min(1,Math.max(.03,ht+Le*.04)))}T.push(Ae,Ae+1,Ae+2,Ae,Ae+2,Ae+3)}}let F=new pt;return F.setAttribute("position",new nt(new Float32Array(w),3)),F.setAttribute("normal",new nt(new Float32Array(d),3)),F.setAttribute("uv",new nt(new Float32Array(S),2)),F.setAttribute("om",new nt(new Float32Array(I),1)),F.setIndex(T),[Pt(E),F]},m=new dt,y=new Bt,R=new H(0,1,0);for(let M=0;M<3;M++){let E=Ls.filter(S=>S[2]===M),[w,d]=g(M);for(let[S,I]of[[w,u],[d,f]]){let T=new Oi(S,I,E.length);E.forEach(([k,Z,,B,K],L)=>{m.compose(new H(k,0,Z),y.setFromAxisAngle(R,K),new H(B,B,B)),T.setMatrixAt(L,m)}),T.frustumCulled=!1,T.renderOrder=I===f?3:2,a.add(T)}}{let M=[];for(let[I,T]of Ls){let k=(Z,B,K,L,J)=>{let X=new kt(B-Z,J,L-K);X.translate((Z+B)/2,J/2,(K+L)/2),M.push(X)};for(let Z of[-1,1]){k(I-.85,I+.85,T+Z*.85-.05,T+Z*.85+.05,.03),k(I+Z*.85-.05,I+Z*.85+.05,T-.85,T+.85,.03);for(let B=0;B<5;B++)k(I+Z*(.38+B*.1)-.018,I+Z*(.38+B*.1)+.018,T-.8,T+.8,.022)}}let E=new gt({color:"#1c2022",roughness:.7});E.onBeforeCompile=I=>{e(I,t),n(I,6e4)},a.add(new Ke(Pt(M),E));let w=Ls.map(([I,T,,k])=>{let Z=new It(11*k,7);return Z.rotateX(-Math.PI/2),Z.translate(I+.8,.016,T+1.1),Z}),d=new sn({color:"#0a0805",transparent:!0,depthWrite:!1});d.onBeforeCompile=I=>{I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let S=new Ke(Pt(w),d);S.renderOrder=11,a.add(S)}return a}var Kh=66;async function Jh({mat:i,cube:e,brume:t,grain:n}){let s=new Nt,r=97,a=()=>(r=r*16807%2147483647)/2147483647,o=()=>a()*2-1,c=C=>C[a()*C.length|0],l=new He,u=(C,D=qt,q)=>new Promise((Y,j)=>new Kt().load(C,ie=>{ie.colorSpace=q?Ct:Ft,ie.wrapS=ie.wrapT=D,ie.anisotropy=2,Y(ie)},0,j)),[f,h]=await Promise.all([u("tex/tuiles.jpg",qt,1),u("quai/mur.webp?v=1",tn)]),p=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let x=document.createElement("canvas");x.width=1024,x.height=512;{let C=x.getContext("2d");C.fillStyle="#777",C.fillRect(0,0,1024,512),p.forEach(([D,q,Y],j)=>{let ie=j%2*512,pe=(j>>1)*128;C.fillStyle=q,C.fillRect(ie,pe,512,128),C.strokeStyle=Y,C.globalAlpha=.5,C.lineWidth=4,C.strokeRect(ie+12,pe+12,488,104),C.globalAlpha=1,C.fillStyle=Y,C.font="700 74px Oswald",C.letterSpacing="5px",C.textAlign="center",C.textBaseline="middle",C.fillText(D,ie+258,pe+69,452);for(let ae=0;ae<26;ae++)C.fillStyle=`rgba(40,26,14,${.05+a()*.12})`,C.fillRect(ie+a()*512,pe+a()*60,1+a()*4,30+a()*70)})}let b=new si(x);b.colorSpace=Ct,b.anisotropy=4;let g=[],m=[],y=[],R=[],M=[],E=[],w=(C,D,q,Y,j,ie,pe,ae,se=0)=>{let G=g.length/3;l.set(pe),[C,D,q,Y].forEach((xe,Me)=>{g.push(...xe),m.push(...j),y.push(...ie[Me]),R.push(l.r,l.g,l.b),M.push(ae,se)}),E.push(G,G+1,G+2,G,G+2,G+3)},d=(C,D,q=0,Y=0)=>[[q,Y],[q+C,Y],[q+C,Y+D],[q,Y+D]],S=(C,D,q,Y,j,ie,pe,ae,se)=>w([D,q,j],[C,q,j],[C,Y,j],[D,Y,j],[0,0,-1],se||d(D-C,Y-q,-D,q),ie,pe,ae),I=(C,D,q,Y,j,ie,pe,ae,se=0,G)=>{S(C,D,q,Y,j,pe,ae,se,G);let xe=ie-j,Me=Y-q;w([C,q,j],[C,q,ie],[C,Y,ie],[C,Y,j],[-1,0,0],d(xe,Me),pe,ae,se),w([D,q,ie],[D,q,j],[D,Y,j],[D,Y,ie],[1,0,0],d(xe,Me),pe,ae,se),w([D,Y,j],[C,Y,j],[C,Y,ie],[D,Y,ie],[0,1,0],d(D-C,xe),pe,ae,se),w([C,q,j],[D,q,j],[D,q,ie],[C,q,ie],[0,-1,0],d(D-C,xe),pe,ae,se)},T=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],k=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],Z="#756b5a",B="#14171a",K="#4a5054",L=(C,D,q,Y,j,ie,pe,ae)=>{let se=1+(a()*997|0),G=a();S(C-q/2,C+q/2,D,D+Y,j-.012,"#ffffff",2,se,d(1,1));let xe=.13,Me=j-.055;I(C-q/2-xe,C-q/2,D-.02,D+Y+xe,Me,j,pe,1),I(C+q/2,C+q/2+xe,D-.02,D+Y+xe,Me,j,pe,1),I(C-q/2,C+q/2,D+Y,D+Y+xe,Me,j,pe,1),I(C-q/2-xe-.06,C+q/2+xe+.06,D-.11,D-.02,j-.16,j,pe,1),ae>1&&G>.5&&I(C-.14,C+.14,D+Y+.01,D+Y+xe+.07,j-.1,j,pe,1);let we=a(),Ve=q/2;if(we<.52)for(let Ae of[-1,1]){let Ce=C+Ae*(q/2+.05),Ye=C+Ae*(q/2+.05+Ve),$=a()<.25?.16:.03;w([Math.max(Ce,Ye),D,j-.07-(Ye>Ce?$:0)],[Math.min(Ce,Ye),D,j-.07-(Ye>Ce?0:$)],[Math.min(Ce,Ye),D+Y,j-.07-(Ye>Ce?0:$)],[Math.max(Ce,Ye),D+Y,j-.07-(Ye>Ce?$:0)],[Ae*.1*($>.1?2:0),0,-1],d(Ve,Y),ie,3,se),w([Math.max(Ce,Ye),D,j-.06],[Math.max(Ce,Ye),D,j-.06],[Math.max(Ce,Ye),D+Y,j-.06],[Math.max(Ce,Ye),D+Y,j-.06],[1,0,0],d(.04,Y),ie,3,se)}else if(we<.8)for(let Ae of[0,1])S(C-q/2+Ae*Ve+.012,C-q/2+(Ae+1)*Ve-.012,D+.01,D+Y-.01,j-.045,ie,3,se,d(Ve,Y));else for(let Ae of[-1,1]){let Ce=C+Ae*q/2,Ye=Ve*.55,$=Ve*.84,ht=[[Ce,j-.03],[Ce-Ae*Ye*.35,j-.03-$]],be=ht[0][0]>ht[1][0]?ht:[ht[1],ht[0]];w([be[0][0],D,be[0][1]],[be[1][0],D,be[1][1]],[be[1][0],D+Y,be[1][1]],[be[0][0],D+Y,be[0][1]],[-Ae*.9,0,-.43],d(Ve,Y),ie,3,se)}},J=(C,D,q,Y,j)=>{for(let ae of[0,.1,.95])I(C,D,q+ae,q+ae+(ae===.95?.045:.025),Y-j-.025,Y-j,B,4);let pe=Math.round((D-C)/.125);for(let ae=0;ae<=pe;ae++){let se=C+(D-C)*ae/pe;S(se-.009,se+.009,q,q+.95,Y-j-.012,B,4)}for(let ae of[C,D])for(let se of[.1,.95])I(ae-.012,ae+.012,q+se,q+se+.03,Y-j,Y,B,4)},X=(C,D,q,Y,j,ie)=>{let ae=q-.62;w([D,ae,Y-1.25],[C,ae,Y-1.25],[C,q,Y-.03],[D,q,Y-.03],[0,.9,-.45],d(D-C,1.3),j,10,ie),S(C,D,ae-.24,ae,Y-1.25,j,10,ie,d(D-C,.24,0,1.3));for(let se of[C,D])w([se,ae,Y-1.25],[se,q,Y],[se,q,Y],[se,ae,Y-.02],[se===C?-1:1,0,0],d(.1,.1),j,10,ie)},P=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],N=0,z=[],te=(C,D,q)=>{let Y=C+D,j=Math.max(2,Math.round(D/2.38)),ie=D/j,pe=T[(q*4+2)%9],ae=k[(q*3+1)%7],se=a()<.35?"#8a7f6c":Z,G=Kh+(a()<.3?.12:0),xe=[4.05,3.45,3.15,2.75],Me=a()<.28?2:a()<.75?3:4,we=1+(a()*97|0),Ve=xe[0],Ae=xe.slice(1,1+Math.min(3,Me)).reduce((be,Le)=>be+Le,xe[0])+(Me>3?2.5:0)+.35;if(S(C,Y,0,Ae,G,pe,0,we),w([C,0,G],[C,0,G+12],[C,Ae,G+12],[C,Ae,G],[-1,0,0],d(12,Ae),pe,0,we),w([Y,0,G+12],[Y,0,G],[Y,Ae,G],[Y,Ae,G+12],[1,0,0],d(12,Ae),pe,0,we),z.push([C,Y,Ae]),I(C,Y,0,.55,G-.05,G,"#4c463b",1),I(C,Y,xe[0]-.16,xe[0],G-.1,G,se,1),a()<.45)for(let be of[C+.02,Y-.34])for(let Le=0;Le<(Ae-.7)/.42;Le++)I(be+(Le%2?.06:0),be+.32-(Le%2?0:.06),.56+Le*.42,.94+Le*.42,G-.035,G,se,1);for(let be=1;be<=Me;be++){let Le=be>3?2.5:xe[be],ve=be===1?2.28:be===2?1.95:be===3?1.55:1.05,$e=be>3?.82:1.04,Ge=Ve+(be===1?.42:be===2?.72:be===3?.66:.78),W=be===1&&j>=3&&a()<.42;for(let v=0;v<j;v++){let _=C+ie*(v+.5);if(L(_,Ge,$e,ve,G,ae,se,be),(be===1&&!W&&a()<.6||be===2&&a()<.35)&&J(_-.62,_+.62,Ge-.02,G,.2),be>1&&a()<.1){let V=c(["#8d8b84","#9a968c"]);I(_+.72,_+1.42,Ge-.15,Ge+.32,G-.32,G,V,4)}if(be>1&&be<4&&a()<.11){let V=Ge-.28;I(_-.95,_+.95,V,V+.012,G-.52,G-.505,"#55595c",4);for(let re=-.85;re<.7;){let oe=.28+a()*.4,me=.4+a()*.5;S(_+re,_+re+oe,V-me,V,G-.51,c(P),11,a()*50,d(oe,me)),re+=oe+.05+a()*.12}}}if(W){I(C+ie*.28,Y-ie*.28,Ge-.2,Ge-.06,G-.78,G,se,1);for(let v=0;v<j;v++){let _=C+ie*(v+.5);for(let V of[-.42,.42])I(_+V-.07,_+V+.07,Ge-.52,Ge-.2,G-.52,G,se,1)}if(J(C+ie*.3,Y-ie*.3,Ge-.06,G,.74),a()<.8)for(let v=C+ie*.5;v<Y-ie*.5;v+=.5+a()*1.4)I(v,v+.34,Ge-.06,Ge+.16,G-.66,G-.44,"#6a3722",1),I(v-.05,v+.39,Ge+.16,Ge+.42+a()*.22,G-.7,G-.4,"#2b3a1d",12)}Ve+=Le,be<Me&&a()<.6&&I(C,Y,Ve-.06,Ve+.05,G-.06,G,se,1)}I(C,Y,Ae-.38,Ae-.2,G-.2,G,"#8a5a42",6),I(C,Y,Ae-.2,Ae,G-.4,G,"#8a5a42",6);let Ce=2.5,Ye=G-.55;w([Y+.04,Ae+.02,Ye],[C-.04,Ae+.02,Ye],[C-.04,Ae+Ce,G+6],[Y+.04,Ae+Ce,G+6],[0,.93,-.36],d(D,6.9),"#ffffff",5,we),S(C-.04,Y+.04,Ae-.02,Ae+.09,Ye,"#7a4330",6);for(let be of[C,Y])w([be,Ae,G],[be,Ae,G+12],[be,Ae+Ce,G+6],[be,Ae+Ce,G+6],[be===C?-1:1,0,0],d(3,1),pe,0,we);if(I(C,Y,Ae+.03,Ae+.12,Ye-.1,Ye-.01,K,4),I(C+.1,C+.2,.5,Ae-.1,G-.17,G-.07,K,4),a()<.85){let be=C+D*(.2+.6*a()),Le=Ae+Ce*.62,ve=1.3+a()*.7;I(be,be+.95,Le,Le+ve,G+4,G+4.6,"#7b5a48",0,we),I(be-.06,be+1.01,Le+ve,Le+ve+.1,G+3.94,G+4.66,Z,1);for(let $e=0;$e<3;$e++)I(be+.1+$e*.28,be+.28+$e*.28,Le+ve+.1,Le+ve+.42,G+4.2,G+4.38,"#8a4a33",1)}if(a()<.7){let be=C+D*(.15+.7*a()),Le=Ae+Ce*.75,ve=2.1+a();S(be-.02,be+.02,Le,Le+ve,G+5,B,4),S(be-.62,be+.62,Le+ve-.1,Le+ve-.07,G+5,B,4);for(let $e=0;$e<6;$e++)S(be-.56+$e*.22,be-.545+$e*.22,Le+ve-.3+$e*.012,Le+ve+.12-$e*.012,G+5,B,4)}let $=a()<.55&&N<p.length,ht=xe[0]-.16;if($){let be=N++,Le=p[be][1],ve=a()<.5?0:1,$e=C+.28,Ge=Y-.28;I($e,Ge,.12,ht-.1,G-.14,G,Le,13,we);let W=ve?$e+.16:Ge-1.16;S(W,W+1,.16,2.72,G-.155,"#ffffff",9,we,d(1,1));let v=ve?W+1.14:$e+.16,_=ve?Ge-.16:W-.14,V=Math.max(1,Math.round((_-v)/1.9));for(let me=0;me<V;me++){let _e=v+(_-v)*me/V+.04,ue=v+(_-v)*(me+1)/V-.04;S(_e,ue,.72,2.72,G-.155,"#ffffff",7,we+me,d(ue-_e,2))}let re=Math.min(4.2,Ge-$e-.5),oe=($e+Ge)/2;S(oe-re/2,oe+re/2,2.86,2.86+re*.18,G-.16,"#ffffff",8,0,(()=>{let me=be%2*.5,_e=1-((be>>1)+1)*.25;return[[me,_e],[me+.5,_e],[me+.5,_e+.25],[me,_e+.25]]})()),a()<.72&&X(v-.1,_+.1,2.86,G-.16,c(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),we)}else for(let be=0;be<j;be++){let Le=C+ie*(be+.5),ve=a();if(be===0||ve<.18)I(Le-.66,Le+.66,.1,2.95,G-.06,G,se,1),S(Le-.52,Le+.52,.12,2.25,G-.07,c(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,we),S(Le-.52,Le+.52,2.3,2.82,G-.07,"#ffffff",2,1+(a()*997|0),d(1,.5));else if(ve<.72){let $e=Math.min(1,ie/2-.14);I(Le-$e-.1,Le+$e+.1,.1,3.1,G-.05,G,se,1),S(Le-$e,Le+$e,.1,2.98,G-.06,c(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(a()*97|0),d($e*2,2.9))}else{L(Le,1.25,.95,1.5,G,ae,se,1);for(let $e=0;$e<7;$e++)S(Le-.42+$e*.14-.01,Le-.42+$e*.14+.01,1.27,2.73,G-.09,B,4)}}};{let C=-63,D=0;for(;C<63;){let q=a()<.68?6.9+a()*.9:a()<.6?9.3+a()*1.2:4.9+a()*.5;te(C,q,D++),C+=q+.02}}let ne=(C,D,q,Y,j,ie)=>{let pe=l.set(c(T)).multiplyScalar(.9+.25*a()).getStyle(),ae=1+(a()*97|0),se=C+q,G=ie+j;S(C,se,ie,G,D,pe,20,ae,d(q,j)),w([C,ie,D],[C,ie,D+Y],[C,G,D+Y],[C,G,D],[-1,0,0],d(Y,j),pe,20,ae+7),w([se,ie,D+Y],[se,ie,D],[se,G,D],[se,G,D+Y],[1,0,0],d(Y,j),pe,20,ae+3);let xe=1.2+Y*.11,Me=D+Y/2;if(a()<.8){w([se+.2,G-.1,D-.5],[C-.2,G-.1,D-.5],[C-.2,G+xe,Me],[se+.2,G+xe,Me],[0,.95,-.31],d(q,Y*.55),"#ffffff",5,ae),S(C-.2,se+.2,G-.3,G-.08,D-.45,"#7a4330",6);for(let we of[C,se])w([we,G,D],[we,G,D+Y],[we,G+xe,Me],[we,G+xe,Me],[we===C?-1:1,0,0],d(1,1),pe,0,ae)}else I(C,se,G,G+.9,D,D+.25,pe,0,ae),a()<.6&&I(C+q*.3,C+q*.55,G,G+2.5,D+3,D+6,pe,0,ae);if(a()<.8){let we=C+q*(.15+.6*a()),Ve=1.2+a();I(we,we+1,G+xe*.5,G+xe+Ve*.6,Me-.8,Me-.2,"#7b5a48",0,ae)}if(a()<.5){let we=C+q*a();S(we-.03,we+.03,G+xe*.7,G+xe+2,Me,B,4),S(we-.6,we+.6,G+xe+1.8,G+xe+1.86,Me,B,4)}};for(let[C,D,q,Y,j]of[[66,0,13,-175,-63],[66,0,13,63,175]]){let ie=Y;for(;ie<j;){let pe=7+a()*5;ne(ie,C,Math.min(pe,j-ie)-.03,12,q*(.8+.35*a()),D),ie+=pe}}for(let[C,D,q,Y]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let j=-C*1.5;for(;j<C*1.5;){let ie=(7+a()*8)*Y;a()>.05&&ne(j,C+a()*4,ie-.05,11,q*(.72+.5*a()),D),j+=ie}}let ge=new pt;for(let[C,D,q]of[["position",g,3],["normal",m,3],["uv",y,2],["teinte",R,3],["genre",M,2]])ge.setAttribute(C,new nt(new Float32Array(D),q));{let C=[];for(let D=0;D<E.length;D+=3)C.push([E[D],E[D+1],E[D+2],Math.min(g[E[D]*3+2],g[E[D+1]*3+2],g[E[D+2]*3+2])]);C.sort((D,q)=>D[3]-q[3]),E.length=0;for(let[D,q,Y]of C)E.push(D,q,Y)}ge.setIndex(E);let F=Ls.map(([C,D,q,Y])=>{let j=[11.2,10,12.1][q]*Y,ie=(Kh-D)/.9;return new vt(C+ie*.4+[.9,-1.3,.5][q]*.9*Y,j*.915-ie*.15,[5.2,4.7,5.7][q]*Y*.93,C+ie*.4)}),U=new yi({map:f});U.onBeforeCompile=C=>{Object.assign(C.uniforms,{mur:{value:h},gra:{value:n},ens:{value:b},omb:{value:F}}),C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${Ls.length}];float rgF;vec3 feu;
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(C,e),C.fragmentShader=C.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(C,34e3,50)};let ee=new Ke(ge,U);return ee.renderOrder=5,s.add(ee),s.userData={tri:E.length/3},s}var Cr=new URLSearchParams(location.search),ui=i=>document.getElementById(i),Us=ui("vue"),bt=new No({canvas:Us,antialias:!0,powerPreference:"high-performance"});bt.toneMapping=lr;bt.toneMappingExposure=1.42;var Jt=new ni,Nn=new cn(62,1,.05,900),Zi=new H(-.4,.15,-.9).normalize(),an=new or("#ffb878",4.4);an.position.copy(Zi).multiplyScalar(50);Jt.add(an,an.target);Jt.environmentIntensity=.8;Jt.fog=new Js("#caa081",.0052);Jt.fog.color.setRGB(.66,.55,.435);var hx=new Kt,Ds=(i,e,t)=>new Promise((n,s)=>hx.load("quai/"+i+".webp?v=3",r=>{r.colorSpace=e?Ct:Ft,r.wrapS=r.wrapT=t,r.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,bt.capabilities.getMaxAnisotropy()),n(r)},0,s)),td={value:new H(.5,.5,.5)},Rt=null,hi=null;async function dx(){Rt=await Uh(bt,Zi,"quai/nuages.webp?v=1"),Jt.add(Rt.voute);let i=performance.now(),e=0;for(;!Rt.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());id(),hi=await Oh("quai/vagues.webp?v=1",Zi,Rt,_l[Cr.get("mer")]?Cr.get("mer"):"clapot"),Jt.add(hi.mer),await fx()}var An=null,nd={value:0};async function fx(){let i=[0,1,2,3,4,5].map(()=>new H),e=new Uint16Array(2560*4),t=16;for(let m=0;m<t;m++){let y=(m+.5)/t,R=y*y*Math.PI/2,M=Math.cos(R)*y*Math.PI/t*2*Math.PI/160;bt.readRenderTargetPixels(Rt.cible,0,Math.floor(y*896),2560,1,e);for(let E=0;E<2560;E+=16){let w=(E/2560-.5)*2*Math.PI,d=[Math.sin(w)*Math.cos(R),0,Math.sin(R),0,-Math.cos(w)*Math.cos(R),0],S=[0,1,2].map(I=>wi.fromHalfFloat(e[E*4+I])*M);d[1]=-d[0],d[5]=-d[4];for(let I=0;I<6;I++)d[I]>0&&(i[I].x+=S[0]*d[I],i[I].y+=S[1]*d[I],i[I].z+=S[2]*d[I])}}let n=new H(.17,.135,.105);for(let m of[0,1,4,5])i[m].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let m of i)m.multiplyScalar(1.02);An=await Vh(bt,Zi,{coque:Cr.get("coque"),cube:i}),bt.shadowMap.enabled=!0,bt.shadowMap.type=ki,bt.shadowMap.autoUpdate=!1,bt.shadowMap.needsUpdate=!0;let s=new H(24,3,0);an.target.position.copy(s),an.position.copy(s).addScaledVector(Zi,140),an.updateMatrixWorld(),an.target.updateMatrixWorld();let r=new dt().lookAt(an.position,s,new H(0,1,0)).setPosition(an.position).invert(),a=new H(1e9,1e9,1e9),o=a.clone().negate(),c=new H;for(let m of[[-13,75,-1.5,22,-18,1],[-24,46,0,5,0,35]])for(let y=0;y<8;y++)c.set(m[y&1],m[2+(y>>1&1)],m[4+(y>>2)]).applyMatrix4(r),a.min(c),o.max(c);let l=an.shadow.camera;l.left=a.x,l.right=o.x,l.bottom=a.y,l.top=o.y,l.near=-o.z-5,l.far=-a.z+5,l.updateProjectionMatrix(),an.shadow.mapSize.set(2048,1024),an.shadow.bias=-6e-4,an.shadow.normalBias=.05,an.shadow.radius=2.2,an.castShadow=!0,Jt.traverse(m=>{m.isMesh&&m.material.isMeshStandardMaterial&&(m.receiveShadow=!0)});let u=new ni,f=new Yt({side:zt,depthWrite:!1,vertexShader:Rt.dome.vertexShader,fragmentShader:Rt.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Rt.carte},b:{value:Rt.carte},f:{value:1},s:{value:Zi}}}),h=new Ke(Rt.voute.geometry,f);u.add(h);let p=new Ke(new It(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new sn({color:new He().setRGB(.17,.135,.105)}));u.add(p);let x=bt.toneMapping;bt.toneMapping=0;let b=new Xi(bt),g=b.fromScene(u,0,.1,900,{size:128}).texture;An.vitres.material.envMap=g,An.vitres.material.envMapIntensity=1.25,Jt.add(An.G),nd.value=1,hi&&(hi.m.uniforms.bat.value=1),bt.toneMapping=x,b.dispose();{let m=await Ds("grain_b",0,qt),y=Cr.get("fond")||"f";Yi.add(await Hh(y==="b"?"b":"a",{leger:li,cube:i,pieces:An.pieces.material,brume:Ns,grain:m,sansCloture:y>"b",sansRoute:y>"c",sansPins:y>"d",sansVille:y==="f"})),y==="f"&&Yi.add(await Jh({mat:Ml,cube:i,brume:Ns,grain:m})),y>"d"&&Yi.add(await Zh({mat:Ml,leger:li,cube:i,brume:Ns,grain:m,temps:Wo})),y>"c"&&Yi.add(await Yh({leger:li,cube:i,brume:Ns,usure:An.cq,grain:m})),y>"b"&&Yi.add(await Wh({leger:li,cube:i,usure:An.cq,grain:m})),Jt.add(Yi),bt.shadowMap.needsUpdate=!0}}function id(){let i=new ni,e=new Yt({side:zt,depthWrite:!1,vertexShader:Rt.dome.vertexShader,fragmentShader:Rt.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:Zi}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Rt.carte;let t=new Ke(Rt.voute.geometry,e);i.add(t);let n=bt.toneMapping;bt.toneMapping=0;let s=new Xi(bt),r=s.fromScene(i,0,.1,900,{size:512});bt.toneMapping=n,Jt.environment=r.texture,s.dispose();let a=new H,o=new Uint16Array(2560*4),c=10;for(let l=0;l<c;l++){let u=(l+.5)/c,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/c*2*Math.PI/160;bt.readRenderTargetPixels(Rt.cible,0,Math.floor(u*896),2560,1,o);for(let p=0;p<2560;p+=16)a.x+=wi.fromHalfFloat(o[p*4])*h,a.y+=wi.fromHalfFloat(o[p*4+1])*h,a.z+=wi.fromHalfFloat(o[p*4+2])*h}td.value.copy(a).multiplyScalar(Jt.environmentIntensity),window.__irr=a}var px={get value(){return Rt?Rt.dome.uniforms.a.value:null}},mx={get value(){return Rt?Rt.dome.uniforms.b.value:null}},gx={get value(){return Rt?Rt.dome.uniforms.f.value:0}},Ns=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:px,cb:mx,cf:gx}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},$h=(Cr.get("fond")||"f")>"c"?33.76:1500;async function xx(){let[i,e,t,n,s]=await Promise.all([Ds("sol",1,tn),Ds("relief",0,tn),Ds("masque",0,tn),Ds("grain_b",0,qt),Ds("grain_c",0,qt)]),r=new It(3e3,$h);r.rotateX(-Math.PI/2),r.translate(0,0,$h/2);let a=r.attributes.uv,o=r.attributes.position;for(let g=0;g<o.count;g++)a.setXY(g,(o.getX(g)+20)/40,1-o.getZ(g)/33);let c=new gt({map:i,roughness:.9,metalness:0});c.onBeforeCompile=g=>{Object.assign(g.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:s},tps:Wo,uIrr:td,uBat:nd}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Ns(g)},Jt.add(new Ke(r,c));let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let g=0;g<=1;g++)for(let[m,y]of h)l.push(g?1500:-1500,y,m),f.push(((g?1500:-1500)+20)/40,1-Math.min(1.1,.02-y*.5)/33);let p=h.length;for(let g=0;g<p-1;g++)u.push(g,g+1,p+g,p+g,g+1,p+g+1);let x=new pt;x.setAttribute("position",new nt(new Float32Array(l),3)),x.setAttribute("uv",new nt(new Float32Array(f),2)),x.setIndex(u),x.computeVertexNormals();let b=new gt({map:i,roughness:.85,side:2});b.onBeforeCompile=g=>Ns(g),Jt.add(new Ke(x,b))}var Wo={value:0},_t={x:0,z:28,a:0,b:-.16,vx:0,vz:0},Fs={},Qh=0,ko=ui("manche"),sd=ui("bout");function _x(i,e){Fs[i.pointerId]=e}Us.addEventListener("pointerdown",i=>{Us.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(Fs).some(t=>t.g);_x(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(ko.style.left=i.clientX-58+"px",ko.style.top=i.clientY-58+"px",ko.classList.add("on")),ui("mot").classList.remove("on")});Us.addEventListener("pointermove",i=>{let e=Fs[i.pointerId];if(e&&(e.g||(_t.a-=(i.clientX-e.x)*.0052,_t.b=Math.max(-1.35,Math.min(.55,_t.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,s=Math.hypot(t,n),r=Math.min(1,46/(s||1));sd.style.transform=`translate(${t*r}px,${n*r}px)`}});var rd=i=>{let e=Fs[i.pointerId];e&&e.g&&(ko.classList.remove("on"),sd.style.transform=""),delete Fs[i.pointerId]};Us.addEventListener("pointerup",rd);Us.addEventListener("pointercancel",rd);var _n=Math.min(2,devicePixelRatio||1);function Rr(){bt.setPixelRatio(_n),bt.setSize(innerWidth,innerHeight,!1),Nn.aspect=innerWidth/innerHeight,Nn.fov=innerHeight>innerWidth?66:52,Nn.updateProjectionMatrix()}addEventListener("resize",Rr);Rr();var Yi=new Nt;function vx(){let i=Nn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*Nn.aspect),t=Math.abs(_t.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,s=1,r=-1;if(n>3)s=-1,r=1;else for(let c=0;c<=12;c++){let l=Math.cos(_t.a-n+n*c/6);l<s&&(s=l),l>r&&(r=l)}let a=s<.01,o=r>-.01;Yi.visible=a,An&&(An.G.visible=o||_t.z<4),hi&&(hi.mer.visible=o)}function Al(i){let e=0,t=0;for(let u of Object.values(Fs))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,p=Math.hypot(f,h);if(p>6){let x=Math.min(1,(p-6)/40)/p;e=f*x,t=h*x}}let n=Math.cos(_t.a),s=Math.sin(_t.a),r=3.1,a=(e*n+t*s)*r,o=(-e*s+t*n)*r,c=1-Math.exp(-i*9);if(_t.vx+=(a-_t.vx)*c,_t.vz+=(o-_t.vz)*c,_t.x=Math.max(-19.5,Math.min(19.5,_t.x+_t.vx*i)),_t.z=Math.max(.45,Math.min(32.5,_t.z+_t.vz*i)),An)for(let u of An.BO){let f=_t.x-u,h=_t.z-.78,p=Math.hypot(f,h)||.001;p<.72&&(_t.x=u+f/p*.72,_t.z=Math.max(.45,.78+h/p*.72))}let l=Math.hypot(_t.vx,_t.vz);Qh+=l*i*4.3,Nn.position.set(_t.x,1.66+Math.sin(Qh*2)*.012*Math.min(1,l),_t.z),Nn.rotation.set(_t.b,_t.a,0,"YXZ"),window.__pret&&vx()}var jh=0,Ar=0,Tr=0,Vo=0,Er=0,Xo=!1,Ho=5,wr=0,bl=3,ed=_n,Sl=Math.min(1.15,_n);function ad(i){if(bl>0){bl--;return}wr>0&&wr--,i<53?(Er=0,++Vo>1&&(Vo=0,wr>0?(Ho=Math.min(600,Ho*4),wr=0,_n=Math.max(Sl,_n-.1),Rr()):Xo?_n>Sl&&(_n=Math.max(Sl,_n-.2),Rr()):Xo=!0)):(Vo=0,i>=57&&_n<ed-.01?++Er>=Ho&&(Er=0,wr=5,_n=Math.min(ed,_n+.1),Rr()):Er=0)}document.addEventListener("visibilitychange",()=>{bl=2,Vo=Er=Ar=Tr=0});function Tl(i){let e=(i-jh)/1e3||0,t=Math.min(.05,e);if(jh=i,Wo.value+=t,Al(t),hi&&(hi.m.uniforms.t.value=Wo.value),Rt&&(Rt.avance(t),(!Xo||Ar&1)&&Rt.carreau()),bt.render(Jt,Nn),e<1&&(Ar++,Tr+=e),Tr>1){let n=Ar/Tr;ui("ips").textContent=Math.round(n)+" images/s \xB7 "+_n.toFixed(1),ad(n),Ar=Tr=0}wl||requestAnimationFrame(Tl)}var wl=0;Promise.all([xx(),dx()]).then(()=>{Al(0),bt.render(Jt,Nn),ui("mot").classList.add("on"),setTimeout(()=>ui("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(Tl)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();ui("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",ui("mot").classList.add("on")});window.__q={bat:()=>An,regle(i){return ad(i),[+_n.toFixed(2),Xo,Ho]},mer:()=>hi,J:_t,cam:Nn,ciel:()=>Rt,sc:Jt,so:an,gl:bt,ambiance:id,voir(i,e,t,n){wl=1,Object.assign(_t,{x:i,z:e,a:t,b:n,vx:0,vz:0}),Al(0),bt.render(Jt,Nn)},info:bt.info,reprend(){wl=0,requestAnimationFrame(Tl)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
