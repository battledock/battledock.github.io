var xu=0,Ic=1,vu=2;var Hi=1,_u=2,ws=3,Ei=0,kt=1,Ht=2,ci=0,As=1,cr=2,Pc=3,Lc=4,yu=5;var Wi=100,Mu=101,Su=102,bu=103,wu=104,Au=200,Tu=201,Eu=202,Ru=203,Dc=204,Nc=205,Cu=206,Iu=207,Pu=208,Lu=209,Du=210,Nu=211,Uu=212,Fu=213,Bu=214,oa=0,ca=1,la=2,ds=3,ua=4,ha=5,fa=6,da=7,Wa=0,Ou=1,zu=2,Xn=0,Uc=1,Fc=2,Bc=3,Oc=4,zc=5,lr=6,Gc=7;var kc=300,li=301,Ri=302,ur=303,hr=304,Yt=1e3,yn=1001,nn=1002,Dt=1003,Xa=1004;var Vc=1005;var Ft=1006,Gu=1007;var ui=1008;var Kt=1009,Hc=1010,Wc=1011,Ts=1012,qa=1013,Dn=1014,hn=1015,gn=1016,Ya=1017,Za=1018,Xi=1020,Xc=35902,qc=35899,Yc=1021,Zc=1022,xn=1023,zn=1026,qn=1027,Es=1028,Ka=1029,Ci=1030,Ja=1031;var $a=1033,fr=33776,dr=33777,pr=33778,mr=33779,Qa=35840,ja=35841,eo=35842,to=35843,no=36196,io=37492,so=37496,ro=37488,ao=37489,gr=37490,oo=37491,co=37808,lo=37809,uo=37810,ho=37811,fo=37812,po=37813,mo=37814,go=37815,xo=37816,vo=37817,_o=37818,yo=37819,Mo=37820,So=37821,bo=36492,wo=36494,Ao=36495,To=36283,Eo=36284,xr=36285,Ro=36286;var Ys=2300,pa=2301,sa=2302,bc=2303,wc=2400,Ac=2401,Tc=2402;var ku=3200;var vr=0,Vu=1,Bt="",Ct="srgb",Zs="srgb-linear",Ks="linear",vt="srgb";var ra=7680;var Hu=519,Wu=512,Xu=513,qu=514,Kc=515,Yu=516,Zu=517,Jc=518,$c=519,Ku=35044;var Qc="300 es",Mn=2e3,ps=2001;function mf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var gf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gf.Float16Array=Float16Array);function xf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ju(){let i=ms("canvas");return i.style.display="block",i}var zl={},gs=null;function jc(...i){let e="THREE."+i.shift();gs?gs("log",e,...i):console.log(e,...i)}function $u(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=$u(i);let e="THREE."+i.shift();if(gs)gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=$u(i);let e="THREE."+i.shift();if(gs)gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){let e=i.join(" ");e in zl||(zl[e]=!0,et(...i))}function Qu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var ju={[oa]:oa,[la]:fa,[ua]:ua,[ds]:ha,[ca]:ca,[fa]:la,[da]:da,[ha]:ds},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jo=Math.PI/180,ma=180/Math.PI;function _r(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function vf(i,e){return(i%e+e)%e}function $o(i,e,t){return(1-t)*i+t*e}function Co(i){return Math.pow(2,Math.floor(Math.log2(i)))}function el(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function yf(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=el(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,c){let o=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],p=r[a+1],x=r[a+2],b=r[a+3];if(d!==b||o!==h||l!==p||u!==x){let g=o*h+l*p+u*x+d*b;g<0&&(h=-h,p=-p,x=-x,b=-b,g=-g);let m=1-c;if(g<.9995){let M=Math.acos(g),R=Math.sin(M);m=Math.sin(m*M)/R,c=Math.sin(c*M)/R,o=o*m+h*c,l=l*m+p*c,u=u*m+x*c,d=d*m+b*c}else{o=o*m+h*c,l=l*m+p*c,u=u*m+x*c,d=d*m+b*c;let M=1/Math.sqrt(o*o+l*l+u*u+d*d);o*=M,l*=M,u*=M,d*=M}}e[t]=o,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let c=n[s],o=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],p=r[a+2],x=r[a+3];return e[t]=c*x+u*d+o*p-l*h,e[t+1]=o*x+u*h+l*d-c*p,e[t+2]=l*x+u*p+c*h-o*d,e[t+3]=u*x-c*d-o*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,c=Math.cos,o=Math.sin,l=c(n/2),u=c(s/2),d=c(r/2),h=o(n/2),p=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=h*u*d+l*p*x,this._y=l*p*d-h*u*x,this._z=l*u*x+h*p*d,this._w=l*u*d-h*p*x;break;case"YXZ":this._x=h*u*d+l*p*x,this._y=l*p*d-h*u*x,this._z=l*u*x-h*p*d,this._w=l*u*d+h*p*x;break;case"ZXY":this._x=h*u*d-l*p*x,this._y=l*p*d+h*u*x,this._z=l*u*x+h*p*d,this._w=l*u*d-h*p*x;break;case"ZYX":this._x=h*u*d-l*p*x,this._y=l*p*d+h*u*x,this._z=l*u*x-h*p*d,this._w=l*u*d+h*p*x;break;case"YZX":this._x=h*u*d+l*p*x,this._y=l*p*d+h*u*x,this._z=l*u*x-h*p*d,this._w=l*u*d-h*p*x;break;case"XZY":this._x=h*u*d-l*p*x,this._y=l*p*d-h*u*x,this._z=l*u*x+h*p*d,this._w=l*u*d+h*p*x;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],c=t[5],o=t[9],l=t[2],u=t[6],d=t[10],h=n+c+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-o)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>c&&n>d){let p=2*Math.sqrt(1+n-c-d);this._w=(u-o)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(c>d){let p=2*Math.sqrt(1+c-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(o+u)/p}else{let p=2*Math.sqrt(1+d-n-c);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(o+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=t._x,o=t._y,l=t._z,u=t._w;return this._x=n*u+a*c+s*l-r*o,this._y=s*u+a*o+r*c-n*l,this._z=r*u+a*l+n*o-s*c,this._w=a*u-n*c-s*o-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,c=this.dot(e);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let o=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);o=Math.sin(o*l)/u,t=Math.sin(t*l)/u,this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+n*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,c=e.z,o=e.w,l=2*(a*s-c*n),u=2*(c*t-r*s),d=2*(r*n-a*t);return this.x=t+o*l+a*d-c*u,this.y=n+o*u+c*l-r*d,this.z=s+o*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,c=t.y,o=t.z;return this.x=s*o-r*c,this.y=r*a-n*o,this.z=n*c-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qo.copy(this).projectOnVector(e),this.sub(Qo)}reflect(e){return this.sub(Qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qo=new Y,Gl=new zt,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,c,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l)}set(e,t,n,s,r,a,c,o,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=c,u[3]=t,u[4]=r,u[5]=o,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[3],o=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],x=n[8],b=s[0],g=s[3],m=s[6],M=s[1],R=s[4],S=s[7],C=s[2],w=s[5],f=s[8];return r[0]=a*b+c*M+o*C,r[3]=a*g+c*R+o*w,r[6]=a*m+c*S+o*f,r[1]=l*b+u*M+d*C,r[4]=l*g+u*R+d*w,r[7]=l*m+u*S+d*f,r[2]=h*b+p*M+x*C,r[5]=h*g+p*R+x*w,r[8]=h*m+p*S+x*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8];return t*a*u-t*c*l-n*r*u+n*c*o+s*r*l-s*a*o}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=u*a-c*l,h=c*o-u*r,p=l*r-a*o,x=t*d+n*h+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/x;return e[0]=d*b,e[1]=(s*l-u*n)*b,e[2]=(c*n-s*a)*b,e[3]=h*b,e[4]=(u*t-s*o)*b,e[5]=(s*r-c*t)*b,e[6]=p*b,e[7]=(n*o-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,c){let o=Math.cos(r),l=Math.sin(r);return this.set(n*o,n*l,-n*(o*a+l*c)+a+e,-s*l,s*o,-s*(-l*a+o*c)+c+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jo=new it,kl=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mf(){let i={enabled:!0,workingColorSpace:Zs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===vt&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===vt&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bt?Ks:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zs]:{primaries:e,whitePoint:n,transfer:Ks,toXYZ:kl,fromXYZ:Vl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:vt,toXYZ:kl,fromXYZ:Vl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}var ht=Mf();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var $i,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$i===void 0&&($i=ms("canvas")),$i.width=e.width,$i.height=e.height;let s=$i.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=$i}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ms("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sf=0,xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=_r(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(ec(s[a].image)):r.push(ec(s[a]))}else r=ec(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ec(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var bf=0,tc=new Y,sn=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yn,s=yn,r=Ft,a=ui,c=xn,o=Kt,l=i.DEFAULT_ANISOTROPY,u=Bt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=_r(),this.name="",this.source=new xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=o,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tc).x}get height(){return this.source.getSize(tc).y}get depth(){return this.source.getSize(tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yt:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yt:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=kc;sn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ot(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,o=e.elements,l=o[0],u=o[4],d=o[8],h=o[1],p=o[5],x=o[9],b=o[2],g=o[6],m=o[10];if(Math.abs(u-h)<.01&&Math.abs(d-b)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+b)<.1&&Math.abs(x+g)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(l+1)/2,S=(p+1)/2,C=(m+1)/2,w=(u+h)/4,f=(d+b)/4,y=(x+g)/4;return R>S&&R>C?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=w/n,r=f/n):S>C?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=w/s,r=y/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=f/r,s=y/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-x)*(g-x)+(d-b)*(d-b)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(d-b)/M,this.z=(h-u)/M,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new sn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let c=this.textures[r],o=c.images?c.images[0]:c.image;o.width=e,o.height=t,o.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zi=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vs=class extends sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,c,o,l,u,d,h,p,x,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,c,o,l,u,d,h,p,x,b,g)}set(e,t,n,s,r,a,c,o,l,u,d,h,p,x,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=c,m[13]=o,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=p,m[7]=x,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Qi.setFromMatrixColumn(e,0).length(),r=1/Qi.setFromMatrixColumn(e,1).length(),a=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),c=Math.sin(n),o=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,p=a*d,x=c*u,b=c*d;t[0]=o*u,t[4]=-o*d,t[8]=l,t[1]=p+x*l,t[5]=h-b*l,t[9]=-c*o,t[2]=b-h*l,t[6]=x+p*l,t[10]=a*o}else if(e.order==="YXZ"){let h=o*u,p=o*d,x=l*u,b=l*d;t[0]=h+b*c,t[4]=x*c-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-c,t[2]=p*c-x,t[6]=b+h*c,t[10]=a*o}else if(e.order==="ZXY"){let h=o*u,p=o*d,x=l*u,b=l*d;t[0]=h-b*c,t[4]=-a*d,t[8]=x+p*c,t[1]=p+x*c,t[5]=a*u,t[9]=b-h*c,t[2]=-a*l,t[6]=c,t[10]=a*o}else if(e.order==="ZYX"){let h=a*u,p=a*d,x=c*u,b=c*d;t[0]=o*u,t[4]=x*l-p,t[8]=h*l+b,t[1]=o*d,t[5]=b*l+h,t[9]=p*l-x,t[2]=-l,t[6]=c*o,t[10]=a*o}else if(e.order==="YZX"){let h=a*o,p=a*l,x=c*o,b=c*l;t[0]=o*u,t[4]=b-h*d,t[8]=x*d+p,t[1]=d,t[5]=a*u,t[9]=-c*u,t[2]=-l*u,t[6]=p*d+x,t[10]=h-b*d}else if(e.order==="XZY"){let h=a*o,p=a*l,x=c*o,b=c*l;t[0]=o*u,t[4]=-d,t[8]=l*u,t[1]=h*d+b,t[5]=a*u,t[9]=p*d-x,t[2]=x*d-p,t[6]=c*u,t[10]=b*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(wf,e,Af)}lookAt(e,t,n){let s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),mi.crossVectors(n,fn),mi.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),mi.crossVectors(n,fn)),mi.normalize(),Lr.crossVectors(fn,mi),s[0]=mi.x,s[4]=Lr.x,s[8]=fn.x,s[1]=mi.y,s[5]=Lr.y,s[9]=fn.y,s[2]=mi.z,s[6]=Lr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],c=n[4],o=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],x=n[2],b=n[6],g=n[10],m=n[14],M=n[3],R=n[7],S=n[11],C=n[15],w=s[0],f=s[4],y=s[8],P=s[12],A=s[1],z=s[5],$=s[9],H=s[13],Q=s[2],B=s[6],F=s[10],O=s[14],E=s[3],N=s[7],U=s[11],J=s[15];return r[0]=a*w+c*A+o*Q+l*E,r[4]=a*f+c*z+o*B+l*N,r[8]=a*y+c*$+o*F+l*U,r[12]=a*P+c*H+o*O+l*J,r[1]=u*w+d*A+h*Q+p*E,r[5]=u*f+d*z+h*B+p*N,r[9]=u*y+d*$+h*F+p*U,r[13]=u*P+d*H+h*O+p*J,r[2]=x*w+b*A+g*Q+m*E,r[6]=x*f+b*z+g*B+m*N,r[10]=x*y+b*$+g*F+m*U,r[14]=x*P+b*H+g*O+m*J,r[3]=M*w+R*A+S*Q+C*E,r[7]=M*f+R*z+S*B+C*N,r[11]=M*y+R*$+S*F+C*U,r[15]=M*P+R*H+S*O+C*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],c=e[5],o=e[9],l=e[13],u=e[2],d=e[6],h=e[10],p=e[14],x=e[3],b=e[7],g=e[11],m=e[15],M=o*p-l*h,R=c*p-l*d,S=c*h-o*d,C=a*p-l*u,w=a*h-o*u,f=a*d-c*u;return t*(b*M-g*R+m*S)-n*(x*M-g*C+m*w)+s*(x*R-b*C+m*f)-r*(x*S-b*w+g*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],c=e[9],o=e[2],l=e[6],u=e[10];return t*(a*u-c*l)-n*(r*u-c*o)+s*(r*l-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],c=e[5],o=e[6],l=e[7],u=e[8],d=e[9],h=e[10],p=e[11],x=e[12],b=e[13],g=e[14],m=e[15],M=t*c-n*a,R=t*o-s*a,S=t*l-r*a,C=n*o-s*c,w=n*l-r*c,f=s*l-r*o,y=u*b-d*x,P=u*g-h*x,A=u*m-p*x,z=d*g-h*b,$=d*m-p*b,H=h*m-p*g,Q=M*H-R*$+S*z+C*A-w*P+f*y;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/Q;return e[0]=(c*H-o*$+l*z)*B,e[1]=(s*$-n*H-r*z)*B,e[2]=(b*f-g*w+m*C)*B,e[3]=(h*w-d*f-p*C)*B,e[4]=(o*A-a*H-l*P)*B,e[5]=(t*H-s*A+r*P)*B,e[6]=(g*S-x*f-m*R)*B,e[7]=(u*f-h*S+p*R)*B,e[8]=(a*$-c*A+l*y)*B,e[9]=(n*A-t*$-r*y)*B,e[10]=(x*w-b*S+m*M)*B,e[11]=(d*S-u*w-p*M)*B,e[12]=(c*P-a*z-o*y)*B,e[13]=(t*z-n*P+s*y)*B,e[14]=(b*R-x*C-g*M)*B,e[15]=(u*C-d*R+h*M)*B,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,c=e.y,o=e.z,l=r*a,u=r*c;return this.set(l*a+n,l*c-s*o,l*o+s*c,0,l*c+s*o,u*c+n,u*o-s*a,0,l*o-s*c,u*o+s*a,r*o*o+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,c=t._z,o=t._w,l=r+r,u=a+a,d=c+c,h=r*l,p=r*u,x=r*d,b=a*u,g=a*d,m=c*d,M=o*l,R=o*u,S=o*d,C=n.x,w=n.y,f=n.z;return s[0]=(1-(b+m))*C,s[1]=(p+S)*C,s[2]=(x-R)*C,s[3]=0,s[4]=(p-S)*w,s[5]=(1-(h+m))*w,s[6]=(g+M)*w,s[7]=0,s[8]=(x+R)*f,s[9]=(g-M)*f,s[10]=(1-(h+b))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Qi.set(s[0],s[1],s[2]).length(),c=Qi.set(s[4],s[5],s[6]).length(),o=Qi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Rn.copy(this);let l=1/a,u=1/c,d=1/o;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=d,Rn.elements[9]*=d,Rn.elements[10]*=d,t.setFromRotationMatrix(Rn),n.x=a,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,a,c=Mn,o=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),p=(n+s)/(n-s),x,b;if(o)x=r/(a-r),b=a*r/(a-r);else if(c===Mn)x=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(c===ps)x=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,c=Mn,o=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),p=-(n+s)/(n-s),x,b;if(o)x=1/(a-r),b=a/(a-r);else if(c===Mn)x=-2/(a-r),b=-(a+r)/(a-r);else if(c===ps)x=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=x,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Qi=new Y,Rn=new lt,wf=new Y(0,0,0),Af=new Y(1,1,1),mi=new Y,Lr=new Y,fn=new Y,Hl=new lt,Wl=new zt,kn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],c=s[8],o=s[1],l=s[5],u=s[9],d=s[2],h=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,p),this._z=Math.atan2(o,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(c,p));break;case"XZY":this._z=Math.asin(-ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kn.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tf=0,Xl=new Y,ji=new zt,Jn=new lt,Dr=new Y,zs=new Y,Ef=new Y,Rf=new zt,ql=new Y(1,0,0),Yl=new Y(0,1,0),Zl=new Y(0,0,1),Kl={type:"added"},Cf={type:"removed"},es={type:"childadded",child:null},nc={type:"childremoved",child:null},ic=!0,sc=!0,pn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new kn,n=new zt,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new lt},normalMatrix:{value:new it}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=ic,this.matrixWorldAutoUpdate=sc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(Yl,e)}rotateZ(e){return this.rotateOnAxis(Zl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(Yl,e)}translateZ(e){return this.translateOnAxis(Zl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(zs,Dr,this.up):Jn.lookAt(Dr,zs,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Jn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),es.child=e,this.dispatchEvent(es),es.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),nc.child=e,this.dispatchEvent(nc),nc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),es.child=e,this.dispatchEvent(es),es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,e,Ef),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,o){return c[o.uuid]===void 0&&(c[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let o=c.shapes;if(Array.isArray(o))for(let l=0,u=o.length;l<u;l++){let d=o[l];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let o=0,l=this.material.length;o<l;o++)c.push(r(e.materials,this.material[o]));s.material=c}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let o=this.animations[c];s.animations.push(r(e.animations,o))}}if(t){let c=a(e.geometries),o=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),p=a(e.animations),x=a(e.nodes);c.length>0&&(n.geometries=c),o.length>0&&(n.materials=o),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(c){let o=[];for(let l in c){let u=c[l];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),sc=e}};pn.DEFAULT_UP=new Y(0,1,0);var Lt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},If={type:"move"},_s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,c=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,x=.005;l.inputState.pinching&&h>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(If)))}return c!==null&&(c.visible=s!==null),o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},Ni={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ht.workingColorSpace){if(e=vf(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=rc(a,r,e+1/3),this.g=rc(a,r,e),this.b=rc(a,r,e-1/3)}return ht.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return ht.workingToColorSpace(tn.copy(this),e),Math.round(ot(tn.r*255,0,255))*65536+Math.round(ot(tn.g*255,0,255))*256+Math.round(ot(tn.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(tn.copy(this),t);let n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),c=Math.min(n,s,r),o,l,u=(c+a)/2;if(c===a)o=0,l=0;else{let d=a-c;switch(l=u<=.5?d/(a+c):d/(2-a-c),a){case n:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-n)/d+2;break;case r:o=(n-s)/d+4;break}o/=6}return e.h=o,e.s=l,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Ct){ht.workingToColorSpace(tn.copy(this),e);let t=tn.r,n=tn.g,s=tn.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(Ni),Cn.s===0&&(Cn.h=Ni.h),Ni.s===0&&(Ni.h=Cn.h);let n=$o(Cn.h,Ni.h,t),s=$o(Cn.s,Ni.s,t),r=$o(Cn.l,Ni.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Ve;Ve.NAMES=eh;var $s=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ii=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kn,this.environmentIntensity=1,this.environmentRotation=new kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},In=new Y,$n=new Y,ac=new Y,Qn=new Y,ts=new Y,ns=new Y,Jl=new Y,oc=new Y,cc=new Y,lc=new Y,uc=new yt,hc=new yt,fc=new yt,Qs=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),In.subVectors(e,t),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){In.subVectors(s,t),$n.subVectors(n,t),ac.subVectors(e,t);let a=In.dot(In),c=In.dot($n),o=In.dot(ac),l=$n.dot($n),u=$n.dot(ac),d=a*l-c*c;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(l*o-c*u)*h,x=(a*u-c*o)*h;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,n,s,r,a,c,o){return this.getBarycoord(e,t,n,s,Qn)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Qn.x),o.addScaledVector(a,Qn.y),o.addScaledVector(c,Qn.z),o)}static getInterpolatedAttribute(e,t,n,s,r,a){return uc.setScalar(0),hc.setScalar(0),fc.setScalar(0),uc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),fc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uc,r.x),a.addScaledVector(hc,r.y),a.addScaledVector(fc,r.z),a}static isFrontFacing(e,t,n,s){return In.subVectors(n,t),$n.subVectors(e,t),In.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return In.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),In.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,c;ts.subVectors(s,n),ns.subVectors(r,n),oc.subVectors(e,n);let o=ts.dot(oc),l=ns.dot(oc);if(o<=0&&l<=0)return t.copy(n);cc.subVectors(e,s);let u=ts.dot(cc),d=ns.dot(cc);if(u>=0&&d<=u)return t.copy(s);let h=o*d-u*l;if(h<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(n).addScaledVector(ts,a);lc.subVectors(e,r);let p=ts.dot(lc),x=ns.dot(lc);if(x>=0&&p<=x)return t.copy(r);let b=p*l-o*x;if(b<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(ns,c);let g=u*x-p*d;if(g<=0&&d-u>=0&&p-x>=0)return Jl.subVectors(r,s),c=(d-u)/(d-u+(p-x)),t.copy(s).addScaledVector(Jl,c);let m=1/(g+b+h);return a=b*m,c=h*m,t.copy(n).addScaledVector(ts,a).addScaledVector(ns,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(e.matrixWorld),this.union(Nr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Gs),Ur.subVectors(this.max,Gs),is.subVectors(e.a,Gs),ss.subVectors(e.b,Gs),rs.subVectors(e.c,Gs),!dc(Pf,is,ss,rs,Ur)))return!1;gi.subVectors(ss,is),xi.subVectors(rs,ss),Ui.subVectors(is,rs);let t=[0,-gi.z,gi.y,0,-xi.z,xi.y,0,-Ui.z,Ui.y,gi.z,0,-gi.x,xi.z,0,-xi.x,Ui.z,0,-Ui.x,-gi.y,gi.x,0,-xi.y,xi.x,0,-Ui.y,Ui.x,0];return dc(t,is,ss,rs,Ur)?(Fr.crossVectors(gi,xi),t=[Fr.x,Fr.y,Fr.z],dc(t,is,ss,rs,Ur)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},jn=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Pn=new Y,Nr=new Vn,is=new Y,ss=new Y,rs=new Y,gi=new Y,xi=new Y,Ui=new Y,Gs=new Y,Ur=new Y,Fr=new Y,Fi=new Y,Pf=[1,0,0,0,1,0,0,0,1];function dc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fi.fromArray(i,r);let c=s.x*Math.abs(Fi.x)+s.y*Math.abs(Fi.y)+s.z*Math.abs(Fi.z),o=e.dot(Fi),l=t.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(o,l,u),Math.min(o,l,u))>c)return!1}return!0}var Ot=new Y,Br=new Oe,Lf=0,je=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=e!==void 0?el(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Br.fromBufferAttribute(this,t),Br.applyMatrix3(e),this.setXY(t,Br.x,Br.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_f(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yf(e,this.array)}};var ys=class extends je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ms=class extends je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends je{constructor(e,t,n){super(new Float32Array(e),t,n)}},Df=new Vn,ks=new Y,pc=new Y,_i=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(pc)),this.expandByPoint(ks.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nf=0,_n=new lt,mc=new pn,as=new Y,dn=new Vn,Vs=new Vn,Fn=new Y,Or=new Y,zr=new Y,ft=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mf(e)?Ms:ys)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new it().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,n){return _n.makeTranslation(e,t,n),this.applyMatrix4(_n),this}scale(e,t,n){return _n.makeScale(e,t,n),this.applyMatrix4(_n),this}lookAt(e){return mc.lookAt(e),mc.updateMatrix(),this.applyMatrix4(mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Or.addVectors(this.boundingBox.min,dn.min),zr.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Or),this.boundingBox.expandByPoint(zr)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let c=t[r];Vs.setFromBufferAttribute(c),this.morphTargetsRelative?(Or.addVectors(dn.min,Vs.min),zr.addVectors(dn.max,Vs.max),dn.expandByPoint(Or),dn.expandByPoint(zr)):(dn.expandByPoint(Vs.min),dn.expandByPoint(Vs.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,a=t.length;r<a;r++){let c=t[r],o=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)Fn.fromBufferAttribute(c,l),o&&(as.fromBufferAttribute(e,l),Fn.add(as)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],o=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)c[P]=new Y,o[P]=new Y;let u=new Y,d=new Y,h=new Y,p=new Oe,x=new Oe,b=new Oe,g=new Y,m=new Y;function M(P,A,z){l[P]=l[A]=l[z]=1,u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,A),h.fromBufferAttribute(n,z),p.fromBufferAttribute(r,P),x.fromBufferAttribute(r,A),b.fromBufferAttribute(r,z),d.sub(u),h.sub(u),x.sub(p),b.sub(p);let $=1/(x.x*b.y-b.x*x.y);isFinite($)&&(g.copy(d).multiplyScalar(b.y).addScaledVector(h,-x.y).multiplyScalar($),m.copy(h).multiplyScalar(x.x).addScaledVector(d,-b.x).multiplyScalar($),c[P].add(g),c[A].add(g),c[z].add(g),o[P].add(m),o[A].add(m),o[z].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let P=0,A=R.length;P<A;++P){let z=R[P],$=z.start,H=z.count;for(let Q=$,B=Math.min(e.count,$+H);Q<B;Q+=3)M(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let S=new Y,C=new Y,w=new Y,f=new Y;function y(P){w.fromBufferAttribute(s,P),f.copy(w);let A=c[P];S.copy(A),S.sub(w.multiplyScalar(w.dot(A))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),C.crossVectors(f,A);let $=C.dot(o[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,$)}for(let P=0,A=n.count;P<A;++P)l[P]&&y(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let s=new Y,r=new Y,a=new Y,c=new Y,o=new Y,l=new Y,u=new Y,d=new Y;if(e)for(let h=0,p=e.count;h<p;h+=3){let x=e.getX(h+0),b=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),c.fromBufferAttribute(n,x),o.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),c.add(u),o.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(b,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(c,o){let l=c.array,u=c.itemSize,d=c.normalized,h=new l.constructor(o.length*u),p=0,x=0;for(let b=0,g=o.length;b<g;b++){c.isInterleavedBufferAttribute?p=o[b]*c.data.stride+c.offset:p=o[b]*u;for(let m=0;m<u;m++)h[x++]=l[p++]}return new je(h,u,d)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let c in s){let o=s[c],l=e(o,n);t.setAttribute(c,l)}let r=this.morphAttributes;for(let c in r){let o=[],l=r[c];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=e(h,n);o.push(p)}t.morphAttributes[c]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,o=a.length;c<o;c++){let l=a[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let l in o)o[l]!==void 0&&(e[l]=o[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let o in n){let l=n[o];e.data.attributes[o]=l.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let l=this.morphAttributes[o],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gc=new Y,Uf=new Y,Ff=new it,Ln=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gc.subVectors(n,t).cross(Uf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ff.getNormalMatrix(e),s=this.coplanarPoint(gc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bf=0,si=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=_r(),this.name="",this.type="Material",this.blending=As,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dc,this.blendDst=Nc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let o=r[c];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ei=new Y,xc=new Y,Gr=new Y,kr=new Y,va=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ei.copy(this.origin).addScaledVector(this.direction,t),ei.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){xc.copy(e).add(t).multiplyScalar(.5),Gr.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(xc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Gr),c=kr.dot(this.direction),o=-kr.dot(Gr),l=kr.lengthSq(),u=Math.abs(1-a*a),d,h,p,x;if(u>0)if(d=a*o-c,h=a*c-o,x=r*u,d>=0)if(h>=-x)if(h<=x){let b=1/u;d*=b,h*=b,p=d*(d+a*h+2*c)+h*(a*d+h+2*o)+l}else h=r,d=Math.max(0,-(a*h+c)),p=-d*d+h*(h+2*o)+l;else h=-r,d=Math.max(0,-(a*h+c)),p=-d*d+h*(h+2*o)+l;else h<=-x?(d=Math.max(0,-(-a*r+c)),h=d>0?-r:Math.min(Math.max(-r,-o),r),p=-d*d+h*(h+2*o)+l):h<=x?(d=0,h=Math.min(Math.max(-r,-o),r),p=h*(h+2*o)+l):(d=Math.max(0,-(a*r+c)),h=d>0?r:Math.min(Math.max(-r,-o),r),p=-d*d+h*(h+2*o)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+c)),p=-d*d+h*(h+2*o)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(xc).addScaledVector(Gr,h),p}intersectSphere(e,t){if(e.radius<0)return null;ei.subVectors(e.center,this.origin);let n=ei.dot(this.direction),s=ei.dot(ei)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,o=n+a;return o<0?null:c<0?this.at(o,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,c,o,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(c=(e.min.z-h.z)*d,o=(e.max.z-h.z)*d):(c=(e.max.z-h.z)*d,o=(e.min.z-h.z)*d),n>o||c>s)||((c>n||n!==n)&&(n=c),(o<s||s!==s)&&(s=o),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ei)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,c=this.direction,o=c.x,l=c.y,u=c.z,d=e.x-a.x,h=e.y-a.y,p=e.z-a.z,x=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,M=n.y-a.y,R=n.z-a.z,S=Math.abs(o),C=Math.abs(l),w=Math.abs(u),f,y,P,A,z,$,H,Q,B,F,O,E;if(S>=C&&S>=w?(P=o,$=d,B=x,E=m,o>=0?(f=l,y=u,A=h,z=p,H=b,Q=g,F=M,O=R):(f=u,y=l,A=p,z=h,H=g,Q=b,F=R,O=M)):C>=w?(P=l,$=h,B=b,E=M,l>=0?(f=u,y=o,A=p,z=d,H=g,Q=x,F=R,O=m):(f=o,y=u,A=d,z=p,H=x,Q=g,F=m,O=R)):(P=u,$=p,B=g,E=R,u>=0?(f=o,y=l,A=d,z=h,H=x,Q=b,F=m,O=M):(f=l,y=o,A=h,z=d,H=b,Q=x,F=M,O=m)),P===0)return null;let N=f/P,U=y/P,J=1/P,k=A-N*$,ie=z-U*$,L=H-N*B,D=Q-U*B,j=F-N*E,I=O-U*E,G=j*D-I*L,Z=k*I-ie*j,X=L*ie-D*k;if(s){if(G<0||Z<0||X<0)return null}else if((G<0||Z<0||X<0)&&(G>0||Z>0||X>0))return null;let ee=G+Z+X;if(ee===0)return null;let se=J*(G*$+Z*B+X*E);return(ee>0?se<0:se>0)?null:this.at(se/ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Wa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},$l=new lt,Bi=new va,Vr=new _i,Ql=new Y,Hr=new Y,Wr=new Y,Xr=new Y,jl=new Y,eu=new Y,tu=new Y,qr=new Oe,Yr=new Oe,Zr=new Oe,vc=new yt,Kr=new yt,nu=new Y,Jr=new Y,Ke=class extends pn{constructor(e=new ft,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],c=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){Kr.setScalar(0);for(let l=0,u=a.length;l<u;l++){let d=o[l];d!==0&&(vc.fromBufferAttribute(a[l],t),c?Kr.addScaledVector(vc,d):Kr.addScaledVector(vc.sub(n),d))}n.add(Kr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vr.copy(n.boundingSphere),Vr.applyMatrix4(r),Bi.copy(e.ray).recast(e.near),!(Vr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(Vr,Ql)===null||Bi.origin.distanceToSquared(Ql)>(e.far-e.near)**2))&&($l.copy(r).invert(),Bi.copy(e.ray).applyMatrix4($l),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,c=r.index,o=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(c!==null)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),R=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let S=M,C=R;S<C;S+=3){let w=c.getX(S),f=c.getX(S+1),y=c.getX(S+2);s=$r(this,m,e,n,l,u,d,w,f,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(c.count,p.start+p.count);for(let g=x,m=b;g<m;g+=3){let M=c.getX(g),R=c.getX(g+1),S=c.getX(g+2);s=$r(this,a,e,n,l,u,d,M,R,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,b=h.length;x<b;x++){let g=h[x],m=a[g.materialIndex],M=Math.max(g.start,p.start),R=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=M,C=R;S<C;S+=3){let w=S,f=S+1,y=S+2;s=$r(this,m,e,n,l,u,d,w,f,y),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),b=Math.min(o.count,p.start+p.count);for(let g=x,m=b;g<m;g+=3){let M=g,R=g+1,S=g+2;s=$r(this,a,e,n,l,u,d,M,R,S),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Of(i,e,t,n,s,r,a,c){let o;if(e.side===kt?o=n.intersectTriangle(a,r,s,!0,c):o=n.intersectTriangle(s,r,a,e.side===Ei,c),o===null)return null;Jr.copy(c),Jr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Jr);return l<t.near||l>t.far?null:{distance:l,point:Jr.clone(),object:i}}function $r(i,e,t,n,s,r,a,c,o,l){i.getVertexAttribute("position",c,Hr),i.getVertexAttribute("position",o,Wr),i.getVertexAttribute("position",l,Xr);let u=Of(i,e,t,n,Hr,Wr,Xr,nu);if(u){let d=new Y;Qs.getBarycoord(nu,Hr,Wr,Xr,d),s&&(i.getVertexAttribute("uv",c,qr),i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",l,Zr),u.uv=new Oe().addScaledVector(qr,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z)),r&&(i.getVertexAttribute("uv1",c,qr),i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",l,Zr),u.uv1=new Oe().addScaledVector(qr,d.x).addScaledVector(Yr,d.y).addScaledVector(Zr,d.z)),a&&(i.getVertexAttribute("normal",c,jl),i.getVertexAttribute("normal",o,eu),i.getVertexAttribute("normal",l,tu),u.normal=new Y().addScaledVector(jl,d.x).addScaledVector(eu,d.y).addScaledVector(tu,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:o,c:l,normal:new Y,materialIndex:0};Qs.getNormal(Hr,Wr,Xr,h.normal),u.face=h,u.barycoord=d}return u}var js=class extends sn{constructor(e=null,t=1,n=1,s,r,a,c,o,l=Dt,u=Dt,d,h){super(null,a,c,o,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yi=class extends je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},os=new lt,iu=new lt,Qr=[],su=new Vn,zf=new lt,Hs=new Ke,Ws=new _i,Gi=class extends Ke{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,zf)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),su.copy(e.boundingBox).applyMatrix4(os),this.boundingBox.union(su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,os),Ws.copy(e.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,os),iu.multiplyMatrices(n,os),Hs.matrixWorld=iu,Hs.raycast(e,Qr);for(let a=0,c=Qr.length;a<c;a++){let o=Qr[a];o.instanceId=r,o.object=this,t.push(o)}Qr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new js(new Float32Array(s*this.count),s,this.count,Es,hn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let c=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=c,r.set(n,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Oi=new _i,Gf=new Oe(.5,.5),jr=new Y,Mi=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,a=new Ln){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mn,n=!1){let s=this.planes,r=e.elements,a=r[0],c=r[1],o=r[2],l=r[3],u=r[4],d=r[5],h=r[6],p=r[7],x=r[8],b=r[9],g=r[10],m=r[11],M=r[12],R=r[13],S=r[14],C=r[15];if(s[0].setComponents(l-a,p-u,m-x,C-M).normalize(),s[1].setComponents(l+a,p+u,m+x,C+M).normalize(),s[2].setComponents(l+c,p+d,m+b,C+R).normalize(),s[3].setComponents(l-c,p-d,m-b,C-R).normalize(),n)s[4].setComponents(o,h,g,S).normalize(),s[5].setComponents(l-o,p-h,m-g,C-S).normalize();else if(s[4].setComponents(l-o,p-h,m-g,C-S).normalize(),t===Mn)s[5].setComponents(l+o,p+h,m+g,C+S).normalize();else if(t===ps)s[5].setComponents(o,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){Oi.center.set(0,0,0);let t=Gf.distanceTo(e.center);return Oi.radius=.7071067811865476+t,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(jr.x=s.normal.x>0?e.max.x:e.min.x,jr.y=s.normal.y>0?e.max.y:e.min.y,jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ru=new lt,_a=class i{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Mi),n[s].setFromProjectionMatrix(ru,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Mi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var er=class extends sn{constructor(e=[],t=li,n,s,r,a,c,o,l,u){super(e,t,n,s,r,a,c,o,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ri=class extends sn{constructor(e,t,n,s,r,a,c,o,l){super(e,t,n,s,r,a,c,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ai=class extends sn{constructor(e,t,n=Dn,s,r,a,c=Dt,o=Dt,l,u=zn,d=1){if(u!==zn&&u!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,c,o,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tr=class extends ai{constructor(e,t=Dn,n=li,s,r,a=Dt,c=Dt,o,l=zn){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,c,o,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nr=class extends sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Nt=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],l=[],u=[],d=[],h=0,p=0;x("z","y","x",-1,-1,n,t,e,a,r,0),x("z","y","x",1,-1,n,t,-e,a,r,1),x("x","z","y",1,1,e,n,t,s,a,2),x("x","z","y",1,-1,e,n,-t,s,a,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(o),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(d,2));function x(b,g,m,M,R,S,C,w,f,y,P){let A=S/f,z=C/y,$=S/2,H=C/2,Q=w/2,B=f+1,F=y+1,O=0,E=0,N=new Y;for(let U=0;U<F;U++){let J=U*z-H;for(let k=0;k<B;k++){let ie=k*A-$;N[b]=ie*M,N[g]=J*R,N[m]=Q,l.push(N.x,N.y,N.z),N[b]=0,N[g]=0,N[m]=w>0?1:-1,u.push(N.x,N.y,N.z),d.push(k/f),d.push(1-U/y),O+=1}}for(let U=0;U<y;U++)for(let J=0;J<f;J++){let k=h+J+B*U,ie=h+J+B*(U+1),L=h+(J+1)+B*(U+1),D=h+(J+1)+B*U;o.push(k,ie,D),o.push(ie,L,D),E+=6}c.addGroup(p,E,P),p+=E,h+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pt=class i extends ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,c=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:o};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],p=[],x=0,b=[],g=n/2,m=0;M(),a===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function M(){let S=new Y,C=new Y,w=0,f=(t-e)/n;for(let y=0;y<=r;y++){let P=[],A=y/r,z=A*(t-e)+e;for(let $=0;$<=s;$++){let H=$/s,Q=H*o+c,B=Math.sin(Q),F=Math.cos(Q);C.x=z*B,C.y=-A*n+g,C.z=z*F,d.push(C.x,C.y,C.z),S.set(B,f,F).normalize(),h.push(S.x,S.y,S.z),p.push(H,1-A),P.push(x++)}b.push(P)}for(let y=0;y<s;y++)for(let P=0;P<r;P++){let A=b[P][y],z=b[P+1][y],$=b[P+1][y+1],H=b[P][y+1];(e>0||P!==0)&&(u.push(A,z,H),w+=3),(t>0||P!==r-1)&&(u.push(z,$,H),w+=3)}l.addGroup(m,w,0),m+=w}function R(S){let C=x,w=new Oe,f=new Y,y=0,P=S===!0?e:t,A=S===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,g*A,0),h.push(0,A,0),p.push(.5,.5),x++;let z=x;for(let $=0;$<=s;$++){let Q=$/s*o+c,B=Math.cos(Q),F=Math.sin(Q);f.x=P*F,f.y=g*A,f.z=P*B,d.push(f.x,f.y,f.z),h.push(0,A,0),w.x=B*.5+.5,w.y=F*.5*A+.5,p.push(w.x,w.y),x++}for(let $=0;$<s;$++){let H=C+$,Q=z+$;S===!0?u.push(Q,Q+1,H):u.push(Q+1,Q,H),y+=3}l.addGroup(m,y,S===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ya=class i extends ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];c(s),l(n),u(),this.setAttribute("position",new St(r,3)),this.setAttribute("normal",new St(r.slice(),3)),this.setAttribute("uv",new St(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(M){let R=new Y,S=new Y,C=new Y;for(let w=0;w<t.length;w+=3)p(t[w+0],R),p(t[w+1],S),p(t[w+2],C),o(R,S,C,M)}function o(M,R,S,C){let w=C+1,f=[];for(let y=0;y<=w;y++){f[y]=[];let P=M.clone().lerp(S,y/w),A=R.clone().lerp(S,y/w),z=w-y;for(let $=0;$<=z;$++)$===0&&y===w?f[y][$]=P:f[y][$]=P.clone().lerp(A,$/z)}for(let y=0;y<w;y++)for(let P=0;P<2*(w-y)-1;P++){let A=Math.floor(P/2);P%2===0?(h(f[y][A+1]),h(f[y+1][A]),h(f[y][A])):(h(f[y][A+1]),h(f[y+1][A+1]),h(f[y+1][A]))}}function l(M){let R=new Y;for(let S=0;S<r.length;S+=3)R.x=r[S+0],R.y=r[S+1],R.z=r[S+2],R.normalize().multiplyScalar(M),r[S+0]=R.x,r[S+1]=R.y,r[S+2]=R.z}function u(){let M=new Y;for(let R=0;R<r.length;R+=3){M.x=r[R+0],M.y=r[R+1],M.z=r[R+2];let S=g(M)/2/Math.PI+.5,C=m(M)/Math.PI+.5;a.push(S,1-C)}x(),d()}function d(){for(let M=0;M<a.length;M+=6){let R=a[M+0],S=a[M+2],C=a[M+4],w=Math.max(R,S,C),f=Math.min(R,S,C);w>.9&&f<.1&&(R<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function p(M,R){let S=M*3;R.x=e[S+0],R.y=e[S+1],R.z=e[S+2]}function x(){let M=new Y,R=new Y,S=new Y,C=new Y,w=new Oe,f=new Oe,y=new Oe;for(let P=0,A=0;P<r.length;P+=9,A+=6){M.set(r[P+0],r[P+1],r[P+2]),R.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),w.set(a[A+0],a[A+1]),f.set(a[A+2],a[A+3]),y.set(a[A+4],a[A+5]),C.copy(M).add(R).add(S).divideScalar(3);let z=g(C);b(w,A+0,M,z),b(f,A+2,R,z),b(y,A+4,S,z)}}function b(M,R,S,C){C<0&&M.x===1&&(a[R]=M.x-1),S.x===0&&S.z===0&&(a[R]=C/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let c=0,o=r-1,l;for(;c<=o;)if(s=Math.floor(c+(o-c)/2),l=n[s]-a,l<0)c=s+1;else if(l>0)o=s-1;else{o=s;break}if(s=o,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,p=(a-u)/h;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),c=this.getPoint(r),o=t||(a.isVector2?new Oe:new Y);return o.copy(c).sub(a).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,s=[],r=[],a=[],c=new Y,o=new lt;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new Y)}r[0]=new Y,a[0]=new Y;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),c.crossVectors(s[p-1],s[p]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ot(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(o.makeRotationAxis(c,x))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(ot(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(c.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(o.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ir=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=o}getPoint(e,t=new Oe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=o-this.aX,p=l-this.aY;o=h*u-p*d+this.aX,l=h*d+p*u+this.aY}return n.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ma=class extends ir{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tl(){let i=0,e=0,t=0,n=0;function s(r,a,c,o){i=r,e=c,t=-3*r+3*a-2*c-o,n=2*r-2*a+c+o}return{initCatmullRom:function(r,a,c,o,l){s(a,c,l*(c-r),l*(o-a))},initNonuniformCatmullRom:function(r,a,c,o,l,u,d){let h=(a-r)/l-(c-r)/(l+u)+(c-a)/u,p=(c-a)/u-(o-a)/(u+d)+(o-c)/d;h*=u,p*=u,s(a,c,h,p)},calc:function(r){let a=r*r,c=a*r;return i+e*r+t*a+n*c}}}var au=new Y,ou=new Y,_c=new tl,yc=new tl,Mc=new tl,Hn=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new Y){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,c=Math.floor(a),o=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:o===0&&c===r-1&&(c=r-2,o=1);let l,u;this.closed||c>0?l=s[(c-1)%r]:(ou.subVectors(s[0],s[1]).add(s[0]),l=ou);let d=s[c%r],h=s[(c+1)%r];if(this.closed||c+2<r?u=s[(c+2)%r]:(au.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=au),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),p),b=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);b<1e-4&&(b=1),x<1e-4&&(x=b),g<1e-4&&(g=b),_c.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,x,b,g),yc.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,x,b,g),Mc.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,x,b,g)}else this.curveType==="catmullrom"&&(_c.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),yc.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Mc.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(_c.calc(o),yc.calc(o),Mc.calc(o)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function cu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,c=i*i,o=i*c;return(2*t-2*n+r+a)*o+(-3*t+3*n-2*r-a)*c+r*i+t}function kf(i,e){let t=1-i;return t*t*e}function Vf(i,e){return 2*(1-i)*i*e}function Hf(i,e){return i*i*e}function Xs(i,e,t,n){return kf(i,e)+Vf(i,t)+Hf(i,n)}function Wf(i,e){let t=1-i;return t*t*t*e}function Xf(i,e){let t=1-i;return 3*t*t*i*e}function qf(i,e){return 3*(1-i)*i*i*e}function Yf(i,e){return i*i*i*e}function qs(i,e,t,n,s){return Wf(i,e)+Xf(i,t)+qf(i,n)+Yf(i,s)}var Sa=class extends Sn{constructor(e=new Oe,t=new Oe,n=new Oe,s=new Oe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(qs(e,s.x,r.x,a.x,c.x),qs(e,s.y,r.y,a.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends Sn{constructor(e=new Y,t=new Y,n=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(qs(e,s.x,r.x,a.x,c.x),qs(e,s.y,r.y,a.y,c.y),qs(e,s.z,r.z,a.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends Sn{constructor(e=new Oe,t=new Oe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Sn{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends Sn{constructor(e=new Oe,t=new Oe,n=new Oe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Oe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends Sn{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Xs(e,s.x,r.x,a.x),Xs(e,s.y,r.y,a.y),Xs(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Oe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),c=r-a,o=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(cu(c,o.x,l.x,u.x,d.x),cu(c,o.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Oe().fromArray(s))}return this}},Zf=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:Hn,CubicBezierCurve:Sa,CubicBezierCurve3:ba,EllipseCurve:ir,LineCurve:wa,LineCurve3:Aa,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:sr,SplineCurve:Ea});var oi=class i extends ya{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Si=class i extends ft{constructor(e=[new Oe(0,-.5),new Oe(.5,0),new Oe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],a=[],c=[],o=[],l=[],u=1/t,d=new Y,h=new Oe,p=new Y,x=new Y,b=new Y,g=0,m=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-g,p.z=m*0,b.copy(p),p.normalize(),o.push(p.x,p.y,p.z);break;case e.length-1:b.normalize(),o.push(b.x,b.y,b.z);break;default:g=e[M+1].x-e[M].x,m=e[M+1].y-e[M].y,p.x=m*1,p.y=-g,p.z=m*0,x.copy(p),p.x+=b.x,p.y+=b.y,p.z+=b.z,p.normalize(),o.push(p.x,p.y,p.z),b.copy(x)}for(let M=0;M<=t;M++){let R=n+M*u*s,S=Math.sin(R),C=Math.cos(R);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*S,d.y=e[w].y,d.z=e[w].x*C,a.push(d.x,d.y,d.z),h.x=M/t,h.y=w/(e.length-1),c.push(h.x,h.y);let f=o[3*w+0]*S,y=o[3*w+1],P=o[3*w+0]*C;l.push(f,y,P)}}for(let M=0;M<t;M++)for(let R=0;R<e.length-1;R++){let S=R+M*e.length,C=S,w=S+e.length,f=S+e.length+1,y=S+1;r.push(C,w,y),r.push(f,y,w)}this.setIndex(r),this.setAttribute("position",new St(a,3)),this.setAttribute("uv",new St(c,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var It=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,c=Math.floor(n),o=Math.floor(s),l=c+1,u=o+1,d=e/c,h=t/o,p=[],x=[],b=[],g=[];for(let m=0;m<u;m++){let M=m*h-a;for(let R=0;R<l;R++){let S=R*d-r;x.push(S,-M,0),b.push(0,0,1),g.push(R/c),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let M=0;M<c;M++){let R=M+l*m,S=M+l*(m+1),C=M+1+l*(m+1),w=M+1+l*m;p.push(R,S,w),p.push(S,C,w)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(b,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Gt=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let o=Math.min(a+c,Math.PI),l=0,u=[],d=new Y,h=new Y,p=[],x=[],b=[],g=[];for(let m=0;m<=n;m++){let M=[],R=m/n,S=a+R*c,C=e*Math.cos(S),w=Math.sqrt(e*e-C*C),f=0;m===0&&a===0?f=.5/t:m===n&&o===Math.PI&&(f=-.5/t);for(let y=0;y<=t;y++){let P=y/t,A=s+P*r;d.x=-w*Math.cos(A),d.y=C,d.z=w*Math.sin(A),x.push(d.x,d.y,d.z),h.copy(d).normalize(),b.push(h.x,h.y,h.z),g.push(P+f,1-R),M.push(l++)}u.push(M)}for(let m=0;m<n;m++)for(let M=0;M<t;M++){let R=u[m][M+1],S=u[m][M],C=u[m+1][M],w=u[m+1][M+1];(m!==0||a>0)&&p.push(R,S,w),(m!==n-1||o<Math.PI)&&p.push(S,C,w)}this.setIndex(p),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(b,3)),this.setAttribute("uv",new St(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ki=class i extends ft{constructor(e=new sr(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let c=new Y,o=new Y,l=new Oe,u=new Y,d=[],h=[],p=[],x=[];b(),this.setIndex(x),this.setAttribute("position",new St(d,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(p,2));function b(){for(let R=0;R<t;R++)g(R);g(r===!1?t:0),M(),m()}function g(R){u=e.getPointAt(R/t,u);let S=a.normals[R],C=a.binormals[R];for(let w=0;w<=s;w++){let f=w/s*Math.PI*2,y=Math.sin(f),P=-Math.cos(f);o.x=P*S.x+y*C.x,o.y=P*S.y+y*C.y,o.z=P*S.z+y*C.z,o.normalize(),h.push(o.x,o.y,o.z),c.x=u.x+n*o.x,c.y=u.y+n*o.y,c.z=u.z+n*o.z,d.push(c.x,c.y,c.z)}}function m(){for(let R=1;R<=t;R++)for(let S=1;S<=s;S++){let C=(s+1)*(R-1)+(S-1),w=(s+1)*R+(S-1),f=(s+1)*R+S,y=(s+1)*(R-1)+S;x.push(C,w,y),x.push(w,f,y)}}function M(){for(let R=0;R<=t;R++)for(let S=0;S<=s;S++)l.x=R/t,l.y=S/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Zf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function qi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(lu(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(lu(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=qi(i[t]);for(let s in n)e[s]=n[s]}return e}function lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nl(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var th={clone:qi,merge:an},Jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$f=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zt=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jf,this.fragmentShader=$f,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qi(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends Zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xt=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Wn=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vr,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kn,this.combine=Wa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ca=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ku,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let c=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let c=t[1];e<c&&(n=2,r=c);for(let o=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===o)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let c=n+a>>>1;e<t[c]?a=c:n=c+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pa=class extends bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,c=s[r],o=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case Ac:r=e,c=2*t-n;break;case Tc:r=s.length-2,c=t+s[r]-s[r+1];break;default:r=e,c=n}if(o===void 0)switch(this.getSettings_().endingEnd){case Ac:a=e,o=2*n-t;break;case Tc:a=1,o=n+s[1]-s[0];break;default:a=e-1,o=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(o-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),b=x*x,g=b*x,m=-h*g+2*h*b-h*x,M=(1+h)*g+(-1.5-2*h)*b+(-.5+h)*x+1,R=(-1-p)*g+(1.5+p)*b+.5*x,S=p*g-p*b;for(let C=0;C!==c;++C)r[C]=m*a[u+C]+M*a[l+C]+R*a[o+C]+S*a[d+C];return r}},La=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==c;++h)r[h]=a[l+h]*d+a[o+h]*u;return r}},Da=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Na=class extends bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=e*c,l=o-c,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(n-t)/(s-t),b=1-x;for(let g=0;g!==c;++g)r[g]=a[l+g]*b+a[o+g]*x;return r}let h=c*2,p=e-1;for(let x=0;x!==c;++x){let b=a[l+x],g=a[o+x],m=p*h+x*2,M=d[m],R=d[m+1],S=e*h+x*2,C=u[S],w=u[S+1],f=jf(n,t,M,C,s);r[x]=nh(f,b,R,w,g)}return r}};function nh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Qf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let c=nh(r,e,t,n,s)-i;if(Math.abs(c)<1e-10)break;let o=Qf(r,e,t,n,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-c/o))}return r}var mn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cs(t,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:cs(e.times,Array),values:cs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:cs(e.settings.inTangents,Array),outTangents:cs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Na(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ys:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case bc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(uu(this.settings.inTangents,e),uu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(hu(this.settings.inTangents,e),hu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let c=0;c!==r;c++){let o=n[c];if(typeof o=="number"&&isNaN(o)){tt("KeyframeTrack: Time is not a valid number.",this,c,o),e=!1;break}if(a!==null&&a>o){tt("KeyframeTrack: Out of order keys.",this,c,o,a),e=!1;break}a=o}if(s!==void 0&&xf(s))for(let c=0,o=s.length;c!==o;++c){let l=s[c];if(isNaN(l)){tt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=e.length-1,a=1;for(let c=1;c<r;++c){let o=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(s)o=!0;else{let d=c*n,h=d-n,p=d+n;for(let x=0;x!==n;++x){let b=t[d+x];if(b!==t[h+x]||b!==t[p+x]){o=!0;break}}}if(o){if(c!==a){e[a]=e[c];let d=c*n,h=a*n;for(let p=0;p!==n;++p)t[h+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let c=r*n,o=a*n,l=0;l!==n;++l)t[o+l]=t[c+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function hu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mn.prototype.ValueTypeName="";mn.prototype.TimeBufferType=Float32Array;mn.prototype.ValueBufferType=Float32Array;mn.prototype.DefaultInterpolation=pa;var wi=class extends mn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="bool";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=Ys;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Ua.prototype.ValueTypeName="color";var Fa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="number";var Ba=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,o=(n-t)/(s-t),l=e*c;for(let u=l+c;l!==u;l+=4)zt.slerpFlat(r,0,a,l-c,a,l,o);return r}},rr=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends mn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Ys;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Oa=class extends mn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="vector";var aa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(fu(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!fu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function fu(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var za=class{constructor(e,t,n){let s=this,r=!1,a=0,c=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,c),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],x=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ih=new za,Ss=class{constructor(e){this.manager=e!==void 0?e:ih,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=new WeakMap,Ga=class extends Ss{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=aa.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ls.get(a);d===void 0&&(d=[],ls.set(a,d)),d.push({onLoad:t,onError:s})}return a}let c=ms("img");function o(){u(),t&&t(this);let d=ls.get(this)||[];for(let h=0;h<d.length;h++){let p=d[h];p.onLoad&&p.onLoad(this)}ls.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),aa.remove(`image:${e}`);let h=ls.get(this)||[];for(let p=0;p<h.length;p++){let x=h[p];x.onError&&x.onError(d)}ls.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){c.removeEventListener("load",o,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",o,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),aa.add(`image:${e}`,c),r.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Jt=class extends Ss{constructor(e){super(e)}load(e,t,n,s){let r=new sn,a=new Ga(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(c){r.image=c,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ka=class extends pn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var Sc=new lt,du=new Y,pu=new Y,Va=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=Kt,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mi,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;du.setFromMatrixPosition(e.matrixWorld),t.position.copy(du),pu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Sc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Sc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,o=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===ps||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(Sc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new Y,na=new zt,Bn=new Y,ar=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ta,na,Bn),Bn.x===1&&Bn.y===1&&Bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,Bn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},vi=new Y,mu=new Oe,gu=new Oe,ln=class extends ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(Jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,mu,gu),t.subVectors(gu,mu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*n/l,s*=a.width/o,n*=a.height/l}let c=this.filmOffset;c!==0&&(r+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Vi=class extends ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,c=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,c-=u*this.view.offsetY,o=c-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends Va{constructor(){super(new Vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},or=class extends ka{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var us=-90,hs=1,bs=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ln(us,hs,e,t);s.layers=this.layers,this.add(s);let r=new ln(us,hs,e,t);r.layers=this.layers,this.add(r);let a=new ln(us,hs,e,t);a.layers=this.layers,this.add(a);let c=new ln(us,hs,e,t);c.layers=this.layers,this.add(c);let o=new ln(us,hs,e,t);o.layers=this.layers,this.add(o);let l=new ln(us,hs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,c,o]=t;for(let l of t)this.remove(l);if(e===Mn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ps)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,o,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ha=class extends ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var il="\\[\\]\\.:\\/",ed=new RegExp("["+il+"]","g"),sl="[^"+il+"]",td="[^"+il.replace("\\.","")+"]",nd=/((?:WC+[\/:])*)/.source.replace("WC",sl),id=/(WCOD+)?/.source.replace("WCOD",td),sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sl),rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sl),ad=new RegExp("^"+nd+id+sd+rd+"$"),od=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"],Rc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ed,"")}static parseTrackName(e){let t=ad.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);od.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===t||c.uuid===t)return c;let o=n(c.children);if(o)return o}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(n)||ia.includes(t.objectIndex)||ia.includes(s)||ia.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=Rc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bx=new Float32Array(1);var Cc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ti=cd();function cd(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let l=o-127;l<-27?(n[o]=0,n[o|256]=32768,s[o]=24,s[o|256]=24):l<-14?(n[o]=1024>>-l-14,n[o|256]=1024>>-l-14|32768,s[o]=-l-1,s[o|256]=-l-1):l<=15?(n[o]=l+15<<10,n[o|256]=l+15<<10|32768,s[o]=13,s[o|256]=13):l<128?(n[o]=31744,n[o|256]=64512,s[o]=24,s[o|256]=24):(n[o]=31744,n[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),c=new Uint32Array(64);for(let o=1;o<1024;++o){let l=o<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[o]=l|u}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(c[o]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:c}}function ld(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=ot(i,-65504,65504),ti.floatView[0]=i;let e=ti.uint32View[0],t=e>>23&511;return ti.baseTable[t]+((e&8388607)>>ti.shiftTable[t])}function ud(i){let e=i>>10;return ti.uint32View[0]=ti.mantissaTable[ti.offsetTable[e]+(i&1023)]+ti.exponentTable[e],ti.floatView[0]}var Ti=class{static toHalfFloat(e){return ld(e)}static fromHalfFloat(e){return ud(e)}};function rl(i,e,t,n){let s=hd(n);switch(t){case Yc:return i*e;case Es:return i*e/s.components*s.byteLength;case Ka:return i*e/s.components*s.byteLength;case Ci:return i*e*2/s.components*s.byteLength;case Ja:return i*e*2/s.components*s.byteLength;case Zc:return i*e*3/s.components*s.byteLength;case xn:return i*e*4/s.components*s.byteLength;case $a:return i*e*4/s.components*s.byteLength;case fr:case dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ja:case to:return Math.max(i,16)*Math.max(e,8)/4;case Qa:case eo:return Math.max(i,8)*Math.max(e,8)/2;case no:case io:case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case gr:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case po:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case go:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _o:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case So:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bo:case wo:case Ao:return Math.ceil(i/4)*Math.ceil(e/4)*16;case To:case Eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case xr:case Ro:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hd(i){switch(i){case Kt:case Hc:return{byteLength:1,components:1};case Ts:case Wc:case gn:return{byteLength:2,components:1};case Ya:case Za:return{byteLength:2,components:4};case Dn:case qa:case hn:return{byteLength:4,components:1};case Xc:case qc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ah(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function _d(i){let e=new WeakMap;function t(o,l){let u=o.array,d=o.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,u,d),o.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let d=l.array,h=l.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let p=0;for(let x=1;x<h.length;x++){let b=h[p],g=h[x];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++p,h[p]=g)}h.length=p+1;for(let x=0,b=h.length;x<b;x++){let g=h[x];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o,l){return o.start-l.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:r,remove:a,update:c}}var yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Md=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Td=`#ifdef USE_AOMAP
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
#endif`,Ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rd=`#ifdef USE_BATCHING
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
#endif`,Cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ld=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$d=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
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
#endif`,ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ap=`#ifdef USE_GRADIENTMAP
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
}`,op=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,up=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,hp=`#ifdef USE_ANISOTROPY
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
#endif`,fp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,xp=`uniform sampler2D dfgLUT;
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
}`,vp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Fp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Op=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vp=`#ifdef USE_NORMALMAP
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
#endif`,Hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,em=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sm=`float getShadowMask() {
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
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cm=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,um=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#ifdef USE_TRANSMISSION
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ym=`uniform sampler2D t2D;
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sm=`uniform float backgroundBlurriness;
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
}`,bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Em=`#define DISTANCE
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
}`,Rm=`#define DISTANCE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#define LAMBERT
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
}`,Fm=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,Om=`#define MATCAP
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
}`,zm=`#define NORMAL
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
}`,Gm=`#define NORMAL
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
}`,km=`#define PHONG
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
}`,Vm=`#define PHONG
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
}`,Hm=`#define STANDARD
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
}`,Wm=`#define STANDARD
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
}`,Xm=`#define TOON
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
}`,qm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,Zm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,Jm=`uniform vec3 color;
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
}`,$m=`uniform float rotation;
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
}`,Qm=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:yd,alphahash_pars_fragment:Md,alphamap_fragment:Sd,alphamap_pars_fragment:bd,alphatest_fragment:wd,alphatest_pars_fragment:Ad,aomap_fragment:Td,aomap_pars_fragment:Ed,batching_pars_vertex:Rd,batching_vertex:Cd,begin_vertex:Id,beginnormal_vertex:Pd,bsdfs:Ld,iridescence_fragment:Dd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Ud,clipping_planes_pars_fragment:Fd,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:Od,color_fragment:zd,color_pars_fragment:Gd,color_pars_vertex:kd,color_vertex:Vd,common:Hd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Zd,colorspace_fragment:Kd,colorspace_pars_fragment:Jd,envmap_fragment:$d,envmap_common_pars_fragment:Qd,envmap_pars_fragment:jd,envmap_pars_vertex:ep,envmap_physical_pars_fragment:hp,envmap_vertex:tp,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:ap,lightmap_pars_fragment:op,lights_lambert_fragment:cp,lights_lambert_pars_fragment:lp,lights_pars_begin:up,lights_toon_fragment:fp,lights_toon_pars_fragment:dp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:xp,lights_fragment_begin:vp,lights_fragment_maps:_p,lights_fragment_end:yp,lightprobes_pars_fragment:Mp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:bp,logdepthbuf_pars_vertex:wp,logdepthbuf_vertex:Ap,map_fragment:Tp,map_pars_fragment:Ep,map_particle_fragment:Rp,map_particle_pars_fragment:Cp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Np,morphtarget_pars_vertex:Up,morphtarget_vertex:Fp,normal_fragment_begin:Bp,normal_fragment_maps:Op,normal_pars_fragment:zp,normal_pars_vertex:Gp,normal_vertex:kp,normalmap_pars_fragment:Vp,clearcoat_normal_fragment_begin:Hp,clearcoat_normal_fragment_maps:Wp,clearcoat_pars_fragment:Xp,iridescence_pars_fragment:qp,opaque_fragment:Yp,packing:Zp,premultiplied_alpha_fragment:Kp,project_vertex:Jp,dithering_fragment:$p,dithering_pars_fragment:Qp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:em,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:nm,shadowmap_vertex:im,shadowmask_pars_fragment:sm,skinbase_vertex:rm,skinning_pars_vertex:am,skinning_vertex:om,skinnormal_vertex:cm,specularmap_fragment:lm,specularmap_pars_fragment:um,tonemapping_fragment:hm,tonemapping_pars_fragment:fm,transmission_fragment:dm,transmission_pars_fragment:pm,uv_pars_fragment:mm,uv_pars_vertex:gm,uv_vertex:xm,worldpos_vertex:vm,background_vert:_m,background_frag:ym,backgroundCube_vert:Mm,backgroundCube_frag:Sm,cube_vert:bm,cube_frag:wm,depth_vert:Am,depth_frag:Tm,distance_vert:Em,distance_frag:Rm,equirect_vert:Cm,equirect_frag:Im,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Nm,meshlambert_vert:Um,meshlambert_frag:Fm,meshmatcap_vert:Bm,meshmatcap_frag:Om,meshnormal_vert:zm,meshnormal_frag:Gm,meshphong_vert:km,meshphong_frag:Vm,meshphysical_vert:Hm,meshphysical_frag:Wm,meshtoon_vert:Xm,meshtoon_frag:qm,points_vert:Ym,points_frag:Zm,shadow_vert:Km,shadow_frag:Jm,sprite_vert:$m,sprite_frag:Qm},Sr=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Nt(5,5,5),r=new Zt({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:ci});r.uniforms.tEquirect.value=t;let a=new Ke(s,r),c=t.minFilter;return t.minFilter===ui&&(t.minFilter=Ft),new bs(1,10,this).update(e,a),t.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Lo=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new bs(1,10,null),this._boxMesh=new Ke(new Nt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===li||e.mapping===Ri?(this._cubemapMaterial===null&&(this._cubemapMaterial=rh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=sh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=rh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=sh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Do(i,e,t){return new Sr(i,{minFilter:ui,generateMipmaps:e,type:gn,colorSpace:Zs,depthBuffer:t})}function Cs(i,e,t){return new Zt({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:kt,blending:ci,depthTest:!1,depthWrite:!1})}function sh(i){return Cs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function rh(i){return Cs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var jm=256,ah=256,e0=512,cl=class{constructor(e){this._cubeMapGenerator=new Lo(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Co(6/r),16),jm),c=Math.min(2*a,ah),o=2/c,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-o*o/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Do(a,!1,!1),n.texture.minFilter=Ft);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=t0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/c),h.sourceSize.value=c,h.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===li||e.mapping===Ri?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Co(s),ah),e0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Do(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function t0(){return Cs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Zn={basic:{uniforms:an([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:an([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:an([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:an([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:an([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ve(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:an([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:an([ze.points,ze.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:an([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:an([ze.common,ze.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:an([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:an([ze.sprite,ze.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:an([ze.common,ze.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:an([ze.lights,ze.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Zn.physical={uniforms:an([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Io={r:0,b:0,g:0},n0=new lt,Th=new it;Th.set(-1,0,0,0,1,0,0,0,1);function i0(i,e,t,n,s,r){let a=new Ve(0),c=s===!0?0:1,o,l,u=null,d=0,h=null,p=new WeakMap,x=null;function b(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let f=w.mapping;(f===li||f===Ri||f===ur||f===hr)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(C):w=e.get(w)}return w}function g(C){let w=C.background,f=p.get(C);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},p.set(C,f));let y=C.backgroundBlurriness;if(f.texture!==w||f.version!==w.pmremVersion||f.blurriness!==y){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;x===null&&(x=new cl(i)),f.renderTarget=x.fromTexture(w,y,f.renderTarget),f.texture!==w&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),w.addEventListener("dispose",f.onTextureDispose),f.texture=w),f.version=w.pmremVersion,f.blurriness=y}return f.renderTarget.texture}function m(C){let w=!1,f=b(C);f===null?R(a,c):f&&f.isColor&&(R(f,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(C,w){let f=b(w);f&&f.isCubeTexture?(l===void 0&&(l=new Ke(new Nt(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:qi(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,P,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=f,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(w.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=ht.getTransfer(f.colorSpace)!==vt,(u!==f||d!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null)):f&&f.isTexture&&(o===void 0&&(o=new Ke(new It(2,2),new Zt({name:"BackgroundMaterial",uniforms:qi(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=f,o.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,o.material.toneMapped=ht.getTransfer(f.colorSpace)!==vt,f.matrixAutoUpdate===!0&&f.updateMatrix(),o.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||d!==f.version||h!==i.toneMapping)&&(o.material.needsUpdate=!0,u=f,d=f.version,h=i.toneMapping),o.layers.enableAll(),C.unshift(o,o.geometry,o.material,0,0,null))}function R(C,w){C.getRGB(Io,nl(i)),t.buffers.color.setClear(Io.r,Io.g,Io.b,w,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),p=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(C,w=1){a.set(C),c=w,R(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,R(a,c)},render:m,addToRenderList:M,dispose:S}}function s0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function c(z,$,H,Q,B){let F=!1,O=d(z,Q,H,$);r!==O&&(r=O,l(r.object)),F=p(z,Q,H,B),F&&x(z,Q,H,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,S(z,$,H,Q),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function o(){return i.createVertexArray()}function l(z){return i.bindVertexArray(z)}function u(z){return i.deleteVertexArray(z)}function d(z,$,H,Q){let B=Q.wireframe===!0,F=n[$.id];F===void 0&&(F={},n[$.id]=F);let O=z.isInstancedMesh===!0?z.id:0,E=F[O];E===void 0&&(E={},F[O]=E);let N=E[H.id];N===void 0&&(N={},E[H.id]=N);let U=N[B];return U===void 0&&(U=h(o()),N[B]=U),U}function h(z){let $=[],H=[],Q=[];for(let B=0;B<t;B++)$[B]=0,H[B]=0,Q[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:H,attributeDivisors:Q,object:z,attributes:{},index:null}}function p(z,$,H,Q){let B=r.attributes,F=$.attributes,O=0,E=H.getAttributes();for(let N in E)if(E[N].location>=0){let J=B[N],k=F[N];if(k===void 0&&(N==="instanceMatrix"&&z.instanceMatrix&&(k=z.instanceMatrix),N==="instanceColor"&&z.instanceColor&&(k=z.instanceColor)),J===void 0||J.attribute!==k||k&&J.data!==k.data)return!0;O++}return r.attributesNum!==O||r.index!==Q}function x(z,$,H,Q){let B={},F=$.attributes,O=0,E=H.getAttributes();for(let N in E)if(E[N].location>=0){let J=F[N];J===void 0&&(N==="instanceMatrix"&&z.instanceMatrix&&(J=z.instanceMatrix),N==="instanceColor"&&z.instanceColor&&(J=z.instanceColor));let k={};k.attribute=J,J&&J.data&&(k.data=J.data),B[N]=k,O++}r.attributes=B,r.attributesNum=O,r.index=Q}function b(){let z=r.newAttributes;for(let $=0,H=z.length;$<H;$++)z[$]=0}function g(z){m(z,0)}function m(z,$){let H=r.newAttributes,Q=r.enabledAttributes,B=r.attributeDivisors;H[z]=1,Q[z]===0&&(i.enableVertexAttribArray(z),Q[z]=1),B[z]!==$&&(i.vertexAttribDivisor(z,$),B[z]=$)}function M(){let z=r.newAttributes,$=r.enabledAttributes;for(let H=0,Q=$.length;H<Q;H++)$[H]!==z[H]&&(i.disableVertexAttribArray(H),$[H]=0)}function R(z,$,H,Q,B,F,O){O===!0?i.vertexAttribIPointer(z,$,H,B,F):i.vertexAttribPointer(z,$,H,Q,B,F)}function S(z,$,H,Q){b();let B=Q.attributes,F=H.getAttributes(),O=$.defaultAttributeValues;for(let E in F){let N=F[E];if(N.location>=0){let U=B[E];if(U===void 0&&(E==="instanceMatrix"&&z.instanceMatrix&&(U=z.instanceMatrix),E==="instanceColor"&&z.instanceColor&&(U=z.instanceColor)),U!==void 0){let J=U.normalized,k=U.itemSize,ie=e.get(U);if(ie===void 0)continue;let L=ie.buffer,D=ie.type,j=ie.bytesPerElement,I=D===i.INT||D===i.UNSIGNED_INT||U.gpuType===qa;if(U.isInterleavedBufferAttribute){let G=U.data,Z=G.isInterleavedBuffer===!0?G.stride:G.itemSize,X=U.offset;if(G.isInstancedInterleavedBuffer||G.isInstancedBufferAttribute){for(let ee=0;ee<N.locationSize;ee++)m(N.location+ee,G.meshPerAttribute);z.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ee=0;ee<N.locationSize;ee++)g(N.location+ee);i.bindBuffer(i.ARRAY_BUFFER,L);for(let ee=0;ee<N.locationSize;ee++)R(N.location+ee,k/N.locationSize,D,J,Z*j,(X+k/N.locationSize*ee)*j,I)}else{if(U.isInstancedBufferAttribute){for(let G=0;G<N.locationSize;G++)m(N.location+G,U.meshPerAttribute);z.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let G=0;G<N.locationSize;G++)g(N.location+G);i.bindBuffer(i.ARRAY_BUFFER,L);for(let G=0;G<N.locationSize;G++)R(N.location+G,k/N.locationSize,D,J,k*j,k/N.locationSize*G*j,I)}}else if(O!==void 0){let J=O[E];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(N.location,J);break;case 3:i.vertexAttrib3fv(N.location,J);break;case 4:i.vertexAttrib4fv(N.location,J);break;default:i.vertexAttrib1fv(N.location,J)}}}}M()}function C(){P();for(let z in n){let $=n[z];for(let H in $){let Q=$[H];for(let B in Q){let F=Q[B];for(let O in F)u(F[O].object),delete F[O];delete Q[B]}}delete n[z]}}function w(z){if(n[z.id]===void 0)return;let $=n[z.id];for(let H in $){let Q=$[H];for(let B in Q){let F=Q[B];for(let O in F)u(F[O].object),delete F[O];delete Q[B]}}delete n[z.id]}function f(z){for(let $ in n){let H=n[$];for(let Q in H){let B=H[Q];if(B[z.id]===void 0)continue;let F=B[z.id];for(let O in F)u(F[O].object),delete F[O];delete B[z.id]}}}function y(z){for(let $ in n){let H=n[$],Q=z.isInstancedMesh===!0?z.id:0,B=H[Q];if(B!==void 0){for(let F in B){let O=B[F];for(let E in O)u(O[E].object),delete O[E];delete B[F]}delete H[Q],Object.keys(H).length===0&&delete n[$]}}}function P(){A(),a=!0,r!==s&&(r=s,l(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:P,resetDefaultState:A,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:f,initAttributes:b,enableAttribute:g,disableUnusedAttributes:M}}function r0(i,e,t){let n;function s(o){n=o}function r(o,l){i.drawArrays(n,o,l),t.update(l,n,1)}function a(o,l,u){u!==0&&(i.drawArraysInstanced(n,o,l,u),t.update(l,n,u))}function c(o,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,o,0,l,0,u);let h=0;for(let p=0;p<u;p++)h+=l[p];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function a0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==xn&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(f){let y=f===gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Kt&&f!==hn&&!y&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function o(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=o(l);u!==l&&(et("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:S,maxSamples:C,samples:w}}function o0(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ln,c=new it,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||s;return s=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,p){let x=d.clippingPlanes,b=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,R=M*4,S=m.clippingState||null;o.value=S,S=u(x,h,R,p);for(let C=0;C!==R;++C)S[C]=t[C];m.clippingState=S,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=M}};function l(){o.value!==t&&(o.value=t,o.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,p,x){let b=d!==null?d.length:0,g=null;if(b!==0){if(g=o.value,x!==!0||g===null){let m=p+b*4,M=h.matrixWorldInverse;c.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let R=0,S=p;R!==b;++R,S+=4)a.copy(d[R]).applyMatrix4(M,c),a.normal.toArray(g,S),g[S+3]=a.constant}o.value=g,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var oh=256,c0=3,l0=20,Eh=256,Rh=16,u0=3,h0=new Y,f0=new Ve,Yi=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Lo(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:c=h0}=r,o=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,h=o.autoClearColor,p=o.autoClearDepth,x=o.autoClearStencil,b=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(e.background=o.getClearColor(f0));let g=new bs(n,s,u);return g.position.copy(c),g.update(o,e),o.autoClear=d,o.autoClearColor=h,o.autoClearDepth=p,o.autoClearStencil=x,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(oh,Co(e))}_fromTexture(e,t){e.mapping===li||e.mapping===Ri?this._setSize(e.image.length===0?oh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Do(e,!1,!1),n=Math.log2(e)-c0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Do(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=d0(),this._integrationMaterial=p0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rh);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-u0)r.roughness.value=c,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=c>0?Math.log2(t)+.5*Math.log2(6/(Eh*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=m0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function d0(){return Cs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eh}u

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
	`)}function p0(){return Cs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rh}},`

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
	`)}function m0(){return Cs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${l0}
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
	`)}function g0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===ur||p===hr)if(e.has(h)){let x=e.get(h).texture;return c(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let b=new Sr(x.height);return b.fromEquirectangularTexture(i,h),e.set(h,b),h.addEventListener("dispose",l),c(b.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,x=p===ur||p===hr,b=p===li||p===Ri;if(x||b){let g=t.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Yi(i)),g=x?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let M=h.image;return x&&M&&M.height>0||b&&M&&o(M)?(n===null&&(n=new Yi(i)),g=x?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function c(h,p){return p===ur?h.mapping=li:p===hr&&(h.mapping=Ri),h}function o(h){let p=0,x=6;for(let b=0;b<x;b++)h[b]!==void 0&&p++;return p===x}function l(h){let p=h.target;p.removeEventListener("dispose",l);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function u(h){let p=h.target;p.removeEventListener("dispose",u);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function x0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function v0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function c(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let g in x.attributes)e.remove(x.attributes[g]);x.removeEventListener("dispose",c),delete s[x.id],a.unregister(x);let b=r.get(x);b&&(e.remove(b),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,b){return s[b.id]!==void 0||(b.addEventListener("dispose",c),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(x){let b=x.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function d(x){let b=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let M=b!==null?b.count:g.count-1,R=g.count>=65535?Ms:ys,S=new R(Math.ceil(M/3)*6,1),C=S.array;if(b!==null){let f=b.array;m=b.version;for(let y=0,P=0;y<M;y+=3){let A=f[y+0],z=f[y+1],$=f[y+2];C[P++]=A,C[P++]=z,C[P++]=z,C[P++]=$,C[P++]=$,C[P++]=A}}else{m=g.version;for(let f=0,y=0;f<M;f+=3){let P=f+0,A=f+1,z=f+2;C[y++]=P,C[y++]=A,C[y++]=A,C[y++]=z,C[y++]=z,C[y++]=P}}S.version=m;let w=r.get(x);w&&e.remove(w),r.set(x,S)}function h(x){let b=r.get(x);if(b){let g=x.index;g!==null&&b.version<g.version&&d(x)}else d(x);return r.get(x)}function p(){for(let x in s){let b=s[x].deref();b!==void 0&&o(b)}}return{get:l,update:u,getWireframeAttribute:h,dispose:p}}function _0(i,e,t){let n;function s(d){n=d}let r,a;function c(d){r=d.type,a=d.bytesPerElement}function o(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,p){p!==0&&(i.drawElementsInstanced(n,h,r,d*a,p),t.update(h,n,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,p);let b=0;for(let g=0;g<p;g++)b+=h[g];t.update(b,n,1)}this.setMode=s,this.setIndex=c,this.render=o,this.renderInstances=l,this.renderMultiDraw=u}function y0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=c*(r/3);break;case i.LINES:t.lines+=c*(r/2);break;case i.LINE_STRIP:t.lines+=c*(r-1);break;case i.LINE_LOOP:t.lines+=c*r;break;case i.POINTS:t.points+=c*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function M0(i,e,t){let n=new WeakMap,s=new yt;function r(a,c,o){let l=a.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==d){let P=function(){f.dispose(),n.delete(c),c.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let p=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,g=c.morphAttributes.position||[],m=c.morphAttributes.normal||[],M=c.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),b===!0&&(R=3);let S=c.attributes.position.count*R,C=1;S>e.maxTextureSize&&(C=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let w=new Float32Array(S*C*4*d),f=new zi(w,S,C,d);f.type=hn,f.needsUpdate=!0;let y=R*4;for(let A=0;A<d;A++){let z=g[A],$=m[A],H=M[A],Q=S*C*4*A;for(let B=0;B<z.count;B++){let F=B*y;p===!0&&(s.fromBufferAttribute(z,B),w[Q+F+0]=s.x,w[Q+F+1]=s.y,w[Q+F+2]=s.z,w[Q+F+3]=0),x===!0&&(s.fromBufferAttribute($,B),w[Q+F+4]=s.x,w[Q+F+5]=s.y,w[Q+F+6]=s.z,w[Q+F+7]=0),b===!0&&(s.fromBufferAttribute(H,B),w[Q+F+8]=s.x,w[Q+F+9]=s.y,w[Q+F+10]=s.z,w[Q+F+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:f,size:new Oe(S,C)},n.set(c,h),c.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let b=0;b<l.length;b++)p+=l[b];let x=c.morphTargetsRelative?1:1-p;o.getUniforms().setValue(i,"morphTargetBaseInfluence",x),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function S0(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function c(){r=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:c}}var b0={[Uc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[Oc]:"ACES_FILMIC_TONE_MAPPING",[lr]:"AGX_TONE_MAPPING",[Gc]:"NEUTRAL_TONE_MAPPING",[zc]:"CUSTOM_TONE_MAPPING"};function w0(i,e,t,n,s,r){let a=new un(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,o=null,l=null,u=new ft;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let d=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ke(u,d),p=new Vi(-1,1,1,-1,0,1),x=null,b=null,g=!1,m,M=null,R=[],S=!1,C=performance.now();this.setSize=function(w,f){a.setSize(w,f),c!==null&&c.setSize(w,f),o!==null&&o.setSize(w,f);for(let y=0;y<R.length;y++){let P=R[y];P.setSize&&P.setSize(w,f)}},this.setEffects=function(w){R=w,S=R.length>0&&R[0].isRenderPass===!0;let f=a.width,y=a.height;R.length>0&&c===null&&(c=new un(f,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}),o=new un(f,y,{type:gn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&R.some(A=>A.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new ai(f,y),r===!0&&(l.format=qn,l.type=Xi)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let A=0;A<R.length;A++){let z=R[A];z.setSize&&z.setSize(f,y),P&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(l)}},this.begin=function(w,f){if(g||w.toneMapping===Xn&&R.length===0)return!1;if(M=f,f!==null){let y=f.width,P=f.height;(a.width!==y||a.height!==P)&&this.setSize(y,P)}return S===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Xn,!0},this.hasRenderPass=function(){return S},this.end=function(w){w.toneMapping=m,g=!0;let f=performance.now(),y=(f-C)/1e3;C=f;let P=a,A=c;for(let z=0;z<R.length;z++){let $=R[z];$.enabled!==!1&&($.render(w,A,P,y),$.needsSwap!==!1&&(P=A,A=A===c?o:c))}if(x!==w.outputColorSpace||b!==w.toneMapping){x=w.outputColorSpace,b=w.toneMapping,d.defines={},ht.getTransfer(x)===vt&&(d.defines.SRGB_TRANSFER="");let z=b0[b];z&&(d.defines[z]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(M),w.render(h,p),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ch=new sn,Ih=new ai(1,1),Ph=new tr(1),Lh=new zi,Dh=new vs,Nh=new er,ch=[],lh=[],uh=new Float32Array(16),hh=new Float32Array(9),fh=new Float32Array(4);function Is(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ch[s];if(r===void 0&&(r=new Float32Array(s),ch[s]=r),e!==0){n.toArray(r,0);for(let a=1,c=0;a!==e;++a)c+=t,i[a].toArray(r,c)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Uo(i,e){let t=lh[e];t===void 0&&(t=new Int32Array(e),lh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function A0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function E0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function R0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function C0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;fh.set(n),i.uniformMatrix2fv(this.addr,!1,fh),Xt(t,n)}}function I0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;hh.set(n),i.uniformMatrix3fv(this.addr,!1,hh),Xt(t,n)}}function P0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;uh.set(n),i.uniformMatrix4fv(this.addr,!1,uh),Xt(t,n)}}function L0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function D0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function U0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function F0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function B0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function Fo(i){return i.version===0&&(i.compareFunction=$c,i.needsUpdate=!0),i}function G0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fo(Ih):r=Ch,t.setTexture2D(e||r,s)}function k0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dh,s)}function V0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fo(Ph):r=Nh,t.setTextureCube(e||r,s)}function H0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Lh,s)}function W0(i){switch(i){case 5126:return A0;case 35664:return T0;case 35665:return E0;case 35666:return R0;case 35674:return C0;case 35675:return I0;case 35676:return P0;case 5124:case 35670:return L0;case 35667:case 35671:return D0;case 35668:case 35672:return N0;case 35669:case 35673:return U0;case 5125:return F0;case 36294:return B0;case 36295:return O0;case 36296:return z0;case 35678:case 36198:case 36298:case 36306:case 35682:return G0;case 35679:case 36299:case 36307:return k0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return H0}}function X0(i,e){i.uniform1fv(this.addr,e)}function q0(i,e){let t=Is(e,this.size,2);i.uniform2fv(this.addr,t)}function Y0(i,e){let t=Is(e,this.size,3);i.uniform3fv(this.addr,t)}function Z0(i,e){let t=Is(e,this.size,4);i.uniform4fv(this.addr,t)}function K0(i,e){let t=Is(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function J0(i,e){let t=Is(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $0(i,e){let t=Is(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Q0(i,e){i.uniform1iv(this.addr,e)}function j0(i,e){i.uniform2iv(this.addr,e)}function eg(i,e){i.uniform3iv(this.addr,e)}function tg(i,e){i.uniform4iv(this.addr,e)}function ng(i,e){i.uniform1uiv(this.addr,e)}function ig(i,e){i.uniform2uiv(this.addr,e)}function sg(i,e){i.uniform3uiv(this.addr,e)}function rg(i,e){i.uniform4uiv(this.addr,e)}function ag(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fo(Ih):a=Ch;for(let c=0;c!==s;++c)t.setTexture2D(e[c]||a,r[c])}function og(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dh,r[a])}function cg(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fo(Ph):a=Nh;for(let c=0;c!==s;++c)t.setTextureCube(e[c]||a,r[c])}function lg(i,e,t){let n=this.cache,s=e.length,r=Uo(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Lh,r[a])}function ug(i){switch(i){case 5126:return X0;case 35664:return q0;case 35665:return Y0;case 35666:return Z0;case 35674:return K0;case 35675:return J0;case 35676:return $0;case 5124:case 35670:return Q0;case 35667:case 35671:return j0;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}var ll=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=W0(t.type)}},ul=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ug(t.type)}},hl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(e,t[c.id],n)}}},al=/(\w+)(\])?(\[|\.)?/g;function dh(i,e){i.seq.push(e),i.map[e.id]=e}function hg(i,e,t){let n=i.name,s=n.length;for(al.lastIndex=0;;){let r=al.exec(n),a=al.lastIndex,c=r[1],o=r[2]==="]",l=r[3];if(o&&(c=c|0),l===void 0||l==="["&&a+2===s){dh(t,l===void 0?new ll(c,i,e):new ul(c,i,e));break}else{let d=t.map[c];d===void 0&&(d=new hl(c),dh(t,d)),t=d}}}var Rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=e.getActiveUniform(t,a),o=e.getUniformLocation(t,c.name);hg(c,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let c=t[r],o=n[c.id];o.needsUpdate!==!1&&c.setValue(e,o.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function ph(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fg=37297,dg=0;function pg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===e?">":" "} ${c}: ${t[a]}`)}return n.join(`
`)}var mh=new it;function mg(i){ht._getMatrix(mh,ht.workingColorSpace,i);let e=`mat3( ${mh.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case Ks:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+pg(i.getShaderSource(e),c)}else return r}function gg(i,e){let t=mg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xg={[Uc]:"Linear",[Fc]:"Reinhard",[Bc]:"Cineon",[Oc]:"ACESFilmic",[lr]:"AgX",[Gc]:"Neutral",[zc]:"Custom"};function vg(i,e){let t=xg[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Po=new Y;function _g(){ht.getLuminanceCoefficients(Po);let i=Po.x.toFixed(4),e=Po.y.toFixed(4),t=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function Mg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Sg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:c}}return t}function Mr(i){return i!==""}function xh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(i){return i.replace(bg,wg)}function wg(i,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fl(t)}var Ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _h(i){return i.replace(Ag,Tg)}function Tg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Eg={[Hi]:"SHADOWMAP_TYPE_PCF",[ws]:"SHADOWMAP_TYPE_VSM"};function Rg(i){return Eg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cg={[Ri]:"ENVMAP_MODE_REFRACTION"};function Ig(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Cg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Pg={[Wa]:"ENVMAP_BLENDING_MULTIPLY",[Ou]:"ENVMAP_BLENDING_MIX",[zu]:"ENVMAP_BLENDING_ADD"};function Lg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Pg[i.combine]||"ENVMAP_BLENDING_NONE"}function Dg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,c=t.fragmentShader,o=Rg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Ig(t),d=Lg(t),h=yg(t),p=Mg(r),x=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),g.length>0&&(g+=`
`)):(b=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),g=[yh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?rt.tonemapping_pars_fragment:"",t.toneMapping!==Xn?vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,gg("linearToOutputTexel",t.outputColorSpace),_g(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),a=fl(a),a=xh(a,t),a=vh(a,t),c=fl(c),c=xh(c,t),c=vh(c,t),a=_h(a),c=_h(c),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=m+b+a,R=m+g+c,S=ph(s,s.VERTEX_SHADER,M),C=ph(s,s.FRAGMENT_SHADER,R);s.attachShader(x,S),s.attachShader(x,C),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(A){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(S)||"",H=s.getShaderInfoLog(C)||"",Q=z.trim(),B=$.trim(),F=H.trim(),O=!0,E=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,C);else{let N=gh(s,S,"vertex"),U=gh(s,C,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+Q+`
`+N+`
`+U)}else Q!==""?et("WebGLProgram: Program Info Log:",Q):(B===""||F==="")&&(E=!1);E&&(A.diagnostics={runnable:O,programLog:Q,vertexShader:{log:B,prefix:b},fragmentShader:{log:F,prefix:g}})}s.deleteShader(S),s.deleteShader(C),f=new Rs(s,x),y=Sg(s,x)}let f;this.getUniforms=function(){return f===void 0&&w(this),f};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(x,fg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=C,this}var Ng=0,dl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pl(e),t.set(e,n)),n}},pl=class{constructor(e){this.id=Ng++,this.code=e,this.usedTimes=0}};function Ug(i){return i===Ci||i===gr||i===xr}function Fg(i,e,t,n,s,r){let a=new Js,c=new dl,o=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(f){return o.add(f),f===0?"uv":`uv${f}`}function x(f,y,P,A,z,$){let H=A.fog,Q=z.geometry,B=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?A.environment:null,F=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,O=e.get(f.envMap||B,F),E=h[f.type],N=n.precision;f.precision!==null&&(N=n.getMaxPrecision(f.precision),N!==f.precision&&et("WebGLProgram.getParameters:",f.precision,"not supported, using",N,"instead."));let U=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,J=U!==void 0?U.length:0,k=0;Q.morphAttributes.position!==void 0&&(k=1),Q.morphAttributes.normal!==void 0&&(k=2),Q.morphAttributes.color!==void 0&&(k=3);let ie,L,D,j;if(E){let Ie=Zn[E];ie=Ie.vertexShader,L=Ie.fragmentShader}else{ie=f.vertexShader,L=f.fragmentShader;let Ie=c.getVertexShaderStage(f),st=c.getFragmentShaderStage(f);c.update(f,Ie,st),D=Ie.id,j=st.id}let I=i.getRenderTarget(),G=i.state.buffers.depth.getReversed(),Z=z.isInstancedMesh===!0,X=z.isBatchedMesh===!0,ee=!!f.map,se=!!f.matcap,me=!!O,oe=me&&O.isPMREMTexture===!0,re=!!f.aoMap,W=!!f.lightMap,xe=!!f.bumpMap&&f.wireframe===!1,Me=!!f.normalMap,we=!!f.displacementMap,He=!!f.emissiveMap,Ae=!!f.metalnessMap,Ce=!!f.roughnessMap,Ye=f.anisotropy>0,te=f.clearcoat>0,dt=f.diffuseRoughness>0,be=f.dispersion>0,Le=f.retroreflectivity>0,_e=f.iridescence>0,$e=f.sheen>0,Ge=f.transmission>0,K=Ye&&!!f.anisotropyMap,_=te&&!!f.clearcoatMap,v=te&&!!f.clearcoatNormalMap,q=te&&!!f.clearcoatRoughnessMap,ae=dt&&!!f.diffuseRoughnessMap,ce=_e&&!!f.iridescenceMap,ge=_e&&!!f.iridescenceThicknessMap,ve=$e&&!!f.sheenColorMap,he=$e&&!!f.sheenRoughnessMap,de=!!f.specularMap,Te=!!f.specularColorMap,Pe=!!f.specularIntensityMap,V=Ge&&!!f.transmissionMap,pe=Ge&&!!f.thicknessMap,ye=!!f.gradientMap,Re=!!f.alphaMap,De=f.alphaTest>0,Ne=!!f.alphaHash,Qe=!!f.extensions,Se=Xn;f.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Se=i.toneMapping);let qe=oe?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Be={shaderID:E,shaderType:f.type,shaderName:f.name,vertexShader:ie,fragmentShader:L,defines:f.defines,customVertexShaderID:D,customFragmentShaderID:j,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:N,batching:X,batchingColor:X&&z._colorsTexture!==null,instancing:Z,instancingColor:Z&&z.instanceColor!==null,instancingMorph:Z&&z.morphTexture!==null,outputColorSpace:I===null?i.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ee,matcap:se,envMap:me,envMapMode:me&&O.mapping,envMapPMREM:oe,envMapMaxLod:oe?qe.length-1:null,envMapSize:oe?qe[0].width:null,aoMap:re,lightMap:W,bumpMap:xe,normalMap:Me,displacementMap:we,emissiveMap:He,normalMapObjectSpace:Me&&f.normalMapType===Vu,normalMapTangentSpace:Me&&f.normalMapType===vr,packedNormalMap:Me&&f.normalMapType===vr&&Ug(f.normalMap.format),metalnessMap:Ae,roughnessMap:Ce,anisotropy:Ye,anisotropyMap:K,clearcoat:te,clearcoatMap:_,clearcoatNormalMap:v,clearcoatRoughnessMap:q,diffuseRoughness:dt,diffuseRoughnessMap:ae,dispersion:be,retroreflection:Le,iridescence:_e,iridescenceMap:ce,iridescenceThicknessMap:ge,sheen:$e,sheenColorMap:ve,sheenRoughnessMap:he,specularMap:de,specularColorMap:Te,specularIntensityMap:Pe,transmission:Ge,transmissionMap:V,thicknessMap:pe,gradientMap:ye,opaque:f.transparent===!1&&f.blending===As&&f.alphaToCoverage===!1,alphaMap:Re,alphaTest:De,alphaHash:Ne,combine:f.combine,mapUv:ee&&p(f.map.channel),aoMapUv:re&&p(f.aoMap.channel),lightMapUv:W&&p(f.lightMap.channel),bumpMapUv:xe&&p(f.bumpMap.channel),normalMapUv:Me&&p(f.normalMap.channel),displacementMapUv:we&&p(f.displacementMap.channel),emissiveMapUv:He&&p(f.emissiveMap.channel),metalnessMapUv:Ae&&p(f.metalnessMap.channel),roughnessMapUv:Ce&&p(f.roughnessMap.channel),anisotropyMapUv:K&&p(f.anisotropyMap.channel),clearcoatMapUv:_&&p(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&p(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&p(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&p(f.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&p(f.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&p(f.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&p(f.sheenColorMap.channel),sheenRoughnessMapUv:he&&p(f.sheenRoughnessMap.channel),specularMapUv:de&&p(f.specularMap.channel),specularColorMapUv:Te&&p(f.specularColorMap.channel),specularIntensityMapUv:Pe&&p(f.specularIntensityMap.channel),transmissionMapUv:V&&p(f.transmissionMap.channel),thicknessMapUv:pe&&p(f.thicknessMap.channel),alphaMapUv:Re&&p(f.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Me||Ye),vertexNormals:!!Q.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Q.attributes.uv&&(ee||Re),fog:!!H,useFog:f.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||Q.attributes.normal===void 0&&Me===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:G,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:k,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:$.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:ee&&f.map.isVideoTexture===!0&&ht.getTransfer(f.map.colorSpace)===vt,decodeVideoTextureEmissive:He&&f.emissiveMap.isVideoTexture===!0&&ht.getTransfer(f.emissiveMap.colorSpace)===vt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Ht,flipSided:f.side===kt,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Qe&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&f.extensions.multiDraw===!0||X)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Be.vertexUv1s=o.has(1),Be.vertexUv2s=o.has(2),Be.vertexUv3s=o.has(3),o.clear(),Be}function b(f){let y=[];if(f.shaderID?y.push(f.shaderID):(y.push(f.customVertexShaderID),y.push(f.customFragmentShaderID)),f.defines!==void 0)for(let P in f.defines)y.push(P),y.push(f.defines[P]);return f.isRawShaderMaterial===!1&&(g(y,f),m(y,f)),y.push(f.customProgramCacheKey),y.join()}function g(f,y){f.push(y.precision),f.push(y.outputColorSpace),f.push(y.envMapMode),f.push(y.envMapPMREM),f.push(y.envMapMaxLod),f.push(y.envMapSize),f.push(y.mapUv),f.push(y.alphaMapUv),f.push(y.lightMapUv),f.push(y.aoMapUv),f.push(y.bumpMapUv),f.push(y.normalMapUv),f.push(y.displacementMapUv),f.push(y.emissiveMapUv),f.push(y.metalnessMapUv),f.push(y.roughnessMapUv),f.push(y.anisotropyMapUv),f.push(y.clearcoatMapUv),f.push(y.clearcoatNormalMapUv),f.push(y.clearcoatRoughnessMapUv),f.push(y.diffuseRoughnessMapUv),f.push(y.iridescenceMapUv),f.push(y.iridescenceThicknessMapUv),f.push(y.sheenColorMapUv),f.push(y.sheenRoughnessMapUv),f.push(y.specularMapUv),f.push(y.specularColorMapUv),f.push(y.specularIntensityMapUv),f.push(y.transmissionMapUv),f.push(y.thicknessMapUv),f.push(y.combine),f.push(y.fogExp2),f.push(y.sizeAttenuation),f.push(y.morphTargetsCount),f.push(y.numSunLights),f.push(y.numDirLights),f.push(y.numPointLights),f.push(y.numSpotLights),f.push(y.numSpotLightMaps),f.push(y.numHemiLights),f.push(y.numRectAreaLights),f.push(y.numSunLightShadows),f.push(y.numDirLightShadows),f.push(y.numPointLightShadows),f.push(y.numSpotLightShadows),f.push(y.numSpotLightShadowsWithMaps),f.push(y.numLightProbeGrids),f.push(y.shadowMapType),f.push(y.toneMapping),f.push(y.numClippingPlanes),f.push(y.numClipIntersection),f.push(y.depthPacking)}function m(f,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function M(f){let y=h[f.type],P;if(y){let A=Zn[y];P=th.clone(A.uniforms)}else P=f.uniforms;return P}function R(f,y){let P=u.get(y);return P!==void 0?++P.usedTimes:(P=new Dg(i,y,f,s),l.push(P),u.set(y,P)),P}function S(f){if(--f.usedTimes===0){let y=l.indexOf(f);l[y]=l[l.length-1],l.pop(),u.delete(f.cacheKey),f.destroy()}}function C(f){c.remove(f)}function w(){c.dispose()}return{getParameters:x,getProgramCacheKey:b,getUniforms:M,acquireProgram:R,releaseProgram:S,releaseShaderCache:C,programs:l,dispose:w}}function Bg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,o){i.get(a)[c]=o}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Og(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function c(h,p,x,b,g,m){let M=i[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:x,materialVariant:a(h),groupOrder:b,renderOrder:h.renderOrder,z:g,group:m},i[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=x,M.materialVariant=a(h),M.groupOrder=b,M.renderOrder=h.renderOrder,M.z=g,M.group=m),e++,M}function o(h,p,x,b,g,m,M){M.reversedDepth===!0&&(g=-g);let R=c(h,p,x,b,g,m);x.transmission>0?n.push(R):x.transparent===!0?s.push(R):t.push(R)}function l(h,p,x,b,g,m){let M=c(h,p,x,b,g,m);x.transmission>0?n.unshift(M):x.transparent===!0?s.unshift(M):t.unshift(M)}function u(h,p){t.length>1&&t.sort(h||Og),n.length>1&&n.sort(p||Mh),s.length>1&&s.sort(p||Mh)}function d(){for(let h=e,p=i.length;h<p;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:d,sort:u}}function zg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Sh,i.set(n,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new Ve};break;case"SpotLight":t={position:new Y,direction:new Y,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Vg=0;function Hg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Wg(i){let e=new Gg,t=kg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new lt,a=new lt;function c(l){let u=0,d=0,h=0,p=0,x=0,b=0,g=0,m=0,M=0,R=0,S=0,C=0,w=0,f=0,y=0,P=0;l.sort(Hg);for(let z=0,$=l.length;z<$;z++){let H=l[z],Q=H.color,B=H.intensity,F=H.distance,O=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===Ci?O=H.shadow.map.texture:O=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)u+=Q.r*B,d+=Q.g*B,h+=Q.b*B;else if(H.isSunLight){let E=e.get(H);if(E.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let N=H.shadow,U=t.get(H);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[x]=U,n.sunShadowMap[x]=O;let J=N.getViewportCount();for(let k=0;k<J;k++)n.sunShadowMatrix[b+k]=N.getMatrix(k),n.sunShadowCascade[b+k]=N._cascadeData[k];b+=J,x++}n.sun[p]=E,p++}else if(H.isDirectionalLight){let E=e.get(H);if(E.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){let N=H.shadow,U=t.get(H);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.directionalShadow[g]=U,n.directionalShadowMap[g]=O,n.directionalShadowMatrix[g]=H.shadow.matrix,C++}n.directional[g]=E,g++}else if(H.isSpotLight){let E=e.get(H);E.position.setFromMatrixPosition(H.matrixWorld),E.color.copy(Q).multiplyScalar(B),E.distance=F,E.coneCos=Math.cos(H.angle),E.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),E.decay=H.decay,n.spot[M]=E;let N=H.shadow;if(H.map&&(n.spotLightMap[y]=H.map,y++,N.updateMatrices(H),H.castShadow&&P++),n.spotLightMatrix[M]=N.matrix,H.castShadow){let U=t.get(H);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,n.spotShadow[M]=U,n.spotShadowMap[M]=O,f++}M++}else if(H.isRectAreaLight){let E=e.get(H);E.color.copy(Q).multiplyScalar(B),E.halfWidth.set(H.width*.5,0,0),E.halfHeight.set(0,H.height*.5,0),n.rectArea[R]=E,R++}else if(H.isPointLight){let E=e.get(H);if(E.color.copy(H.color).multiplyScalar(H.intensity),E.distance=H.distance,E.decay=H.decay,H.castShadow){let N=H.shadow,U=t.get(H);U.shadowIntensity=N.intensity,U.shadowBias=N.bias,U.shadowNormalBias=N.normalBias,U.shadowRadius=N.radius,U.shadowMapSize=N.mapSize,U.shadowCameraNear=N.camera.near,U.shadowCameraFar=N.camera.far,n.pointShadow[m]=U,n.pointShadowMap[m]=O,n.pointShadowMatrix[m]=H.shadow.matrix,w++}n.point[m]=E,m++}else if(H.isHemisphereLight){let E=e.get(H);E.skyColor.copy(H.color).multiplyScalar(B),E.groundColor.copy(H.groundColor).multiplyScalar(B),n.hemi[S]=E,S++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let A=n.hash;(A.sunLength!==p||A.directionalLength!==g||A.pointLength!==m||A.spotLength!==M||A.rectAreaLength!==R||A.hemiLength!==S||A.numSunShadows!==x||A.numDirectionalShadows!==C||A.numPointShadows!==w||A.numSpotShadows!==f||A.numSpotMaps!==y)&&(n.sun.length=p,n.directional.length=g,n.spot.length=M,n.rectArea.length=R,n.point.length=m,n.hemi.length=S,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+y-P,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=P,A.sunLength=p,A.directionalLength=g,A.pointLength=m,A.spotLength=M,A.rectAreaLength=R,A.hemiLength=S,A.numSunShadows=x,A.numDirectionalShadows=C,A.numPointShadows=w,A.numSpotShadows=f,A.numSpotMaps=y,n.version=Vg++)}function o(l,u){let d=0,h=0,p=0,x=0,b=0,g=0,m=u.matrixWorldInverse;for(let M=0,R=l.length;M<R;M++){let S=l[M];if(S.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),d++}else if(S.isDirectionalLight){let C=n.directional[h];C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),h++}else if(S.isSpotLight){let C=n.spot[x];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),x++}else if(S.isRectAreaLight){let C=n.rectArea[b];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(S.width*.5,0,0),C.halfHeight.set(0,S.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),b++}else if(S.isPointLight){let C=n.point[p];C.position.setFromMatrixPosition(S.matrixWorld),C.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){let C=n.hemi[g];C.direction.setFromMatrixPosition(S.matrixWorld),C.direction.transformDirection(m),g++}}}return{setup:c,setupView:o,state:n}}function bh(i){let e=new Wg(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function c(d){n.push(d)}function o(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:c}}function Xg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),c;return a===void 0?(c=new bh(i),e.set(s,[c])):r>=a.length?(c=new bh(i),a.push(c)):c=a[r],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yg=`uniform sampler2D shadow_pass;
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
}`,Zg=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Kg=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],wh=new lt,yr=new Y,ol=new Y;function Jg(i,e,t){let n=new Mi,s=new Oe,r=new Oe,a=new yt,c=new Ca,o=new Ia,l={},u=t.maxTextureSize,d={[Ei]:kt,[kt]:Ei,[Ht]:Ht},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:qg,fragmentShader:Yg}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let x=new ft;x.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Ke(x,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hi;let m=this.type;this.render=function(w,f,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===_u&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Hi);let P=i.getRenderTarget(),A=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),$=i.state;$.setBlending(ci),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let H=m!==this.type;H&&f.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(B=>B.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,B=w.length;Q<B;Q++){let F=w[Q],O=F.shadow;if(O===void 0){et("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let E=O.getFrameExtents();s.multiply(E),r.copy(O.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/E.x),s.x=r.x*E.x,O.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/E.y),s.y=r.y*E.y,O.mapSize.y=r.y));let N=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=N,O.map===null||H===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ws){if(F.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new un(s.x,s.y,{format:Ci,type:gn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new ai(s.x,s.y,hn),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=zn,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Dt,O.map.depthTexture.magFilter=Dt}else F.isPointLight?(O.map=new Sr(s.x),O.map.depthTexture=new tr(s.x,Dn)):(O.map=new un(s.x,s.y),O.map.depthTexture=new ai(s.x,s.y,Dn)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=zn,this.type===Hi?(O.map.depthTexture.compareFunction=N?Jc:Kc,O.map.depthTexture.minFilter=Ft,O.map.depthTexture.magFilter=Ft):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Dt,O.map.depthTexture.magFilter=Dt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let U=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,y);let J=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:y.layers;for(let k=0;k<U;k++){let ie=O.getCamera(k);if(F.isPointLight){let L=O.camera,D=O.matrix,j=F.distance||L.far;j!==L.far&&(L.far=j,L.updateProjectionMatrix()),yr.setFromMatrixPosition(F.matrixWorld),L.position.copy(yr),ol.copy(L.position),ol.add(Zg[k]),L.up.copy(Kg[k]),L.lookAt(ol),L.updateMatrixWorld(),D.makeTranslation(-yr.x,-yr.y,-yr.z),wh.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),O._frustum.setFromProjectionMatrix(wh,L.coordinateSystem,L.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,k),i.clear();else{k===0&&(i.setRenderTarget(O.map),i.clear());let L=O.getViewport(k);a.set(r.x*L.x,r.y*L.y,r.x*L.z,r.y*L.w),$.viewport(a)}n=O.getFrustum(k),S(f,y,ie,F,J,this.type)}O.isPointLightShadow!==!0&&this.type===ws&&M(O,y),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,A,z)};function M(w,f){let y=e.update(b);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new un(s.x,s.y,{format:Ci,type:gn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(f,null,y,h,b,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(f,null,y,p,b,null)}function R(w,f,y,P){let A=null,z=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(z!==void 0)A=z;else if(A=y.isPointLight===!0?o:c,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let $=A.uuid,H=f.uuid,Q=l[$];Q===void 0&&(Q={},l[$]=Q);let B=Q[H];B===void 0&&(B=A.clone(),Q[H]=B,f.addEventListener("dispose",C)),A=B}if(A.visible=f.visible,A.wireframe=f.wireframe,P===ws?A.side=f.shadowSide!==null?f.shadowSide:f.side:A.side=f.shadowSide!==null?f.shadowSide:d[f.side],A.alphaMap=f.alphaMap,A.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,A.map=f.map,A.clipShadows=f.clipShadows,A.clippingPlanes=f.clippingPlanes,A.clipIntersection=f.clipIntersection,A.displacementMap=f.displacementMap,A.displacementScale=f.displacementScale,A.displacementBias=f.displacementBias,A.wireframeLinewidth=f.wireframeLinewidth,A.linewidth=f.linewidth,y.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let $=i.properties.get(A);$.light=y}return A}function S(w,f,y,P,A,z){if(w.visible===!1)return;if(w.layers.test(A)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&z===ws)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let Q=e.update(w),B=w.material;if(Array.isArray(B)){let F=Q.groups;for(let O=0,E=F.length;O<E;O++){let N=F[O],U=B[N.materialIndex];if(U&&U.visible){let J=R(w,U,P,z);w.onBeforeShadow(i,w,f,y,Q,J,N),i.renderBufferDirect(y,null,Q,J,w,N),w.onAfterShadow(i,w,f,y,Q,J,N)}}}else if(B.visible){let F=R(w,B,P,z);w.onBeforeShadow(i,w,f,y,Q,F,null),i.renderBufferDirect(y,null,Q,F,w,null),w.onAfterShadow(i,w,f,y,Q,F,null)}}let H=w.children;for(let Q=0,B=H.length;Q<B;Q++)S(H[Q],f,y,P,A,z)}function C(w){w.target.removeEventListener("dispose",C);for(let y in l){let P=l[y],A=w.target.uuid;A in P&&(P[A].dispose(),delete P[A])}}}function $g(i,e){function t(){let V=!1,pe=new yt,ye=null,Re=new yt(0,0,0,0);return{setMask:function(De){ye!==De&&!V&&(i.colorMask(De,De,De,De),ye=De)},setLocked:function(De){V=De},setClear:function(De,Ne,Qe,Se,qe){qe===!0&&(De*=Se,Ne*=Se,Qe*=Se),pe.set(De,Ne,Qe,Se),Re.equals(pe)===!1&&(i.clearColor(De,Ne,Qe,Se),Re.copy(pe))},reset:function(){V=!1,ye=null,Re.set(-1,0,0,0)}}}function n(){let V=!1,pe=!1,ye=null,Re=null,De=null;return{setReversed:function(Ne){if(pe!==Ne){let Qe=e.get("EXT_clip_control");Ne?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT),pe=Ne;let Se=De;De=null,this.setClear(Se)}},getReversed:function(){return pe},setTest:function(Ne){Ne?G(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(Ne){ye!==Ne&&!V&&(i.depthMask(Ne),ye=Ne)},setFunc:function(Ne){if(pe&&(Ne=ju[Ne]),Re!==Ne){switch(Ne){case oa:i.depthFunc(i.NEVER);break;case ca:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ua:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Ne}},setLocked:function(Ne){V=Ne},setClear:function(Ne){De!==Ne&&(De=Ne,pe&&(Ne=1-Ne),i.clearDepth(Ne))},reset:function(){V=!1,ye=null,Re=null,De=null,pe=!1}}}function s(){let V=!1,pe=null,ye=null,Re=null,De=null,Ne=null,Qe=null,Se=null,qe=null;return{setTest:function(Be){V||(Be?G(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Be){pe!==Be&&!V&&(i.stencilMask(Be),pe=Be)},setFunc:function(Be,Ie,st){(ye!==Be||Re!==Ie||De!==st)&&(i.stencilFunc(Be,Ie,st),ye=Be,Re=Ie,De=st)},setOp:function(Be,Ie,st){(Ne!==Be||Qe!==Ie||Se!==st)&&(i.stencilOp(Be,Ie,st),Ne=Be,Qe=Ie,Se=st)},setLocked:function(Be){V=Be},setClear:function(Be){qe!==Be&&(i.clearStencil(Be),qe=Be)},reset:function(){V=!1,pe=null,ye=null,Re=null,De=null,Ne=null,Qe=null,Se=null,qe=null}}}let r=new t,a=new n,c=new s,o={},l=new WeakMap,u={},d={},h={},p=new WeakMap,x=[],b=null,g=!1,m=null,M=null,R=null,S=null,C=null,w=null,f=null,y=new Ve(0,0,0),P=0,A=!1,z=null,$=null,H=null,Q=null,B=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,E=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(E=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=E>=1):N.indexOf("OpenGL ES")!==-1&&(E=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=E>=2);let U=null,J={},k=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),L=new yt().fromArray(k),D=new yt().fromArray(ie);function j(V,pe,ye,Re){let De=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(V,Ne),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ye;Qe++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(pe,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,De):i.texImage2D(pe+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,De);return Ne}let I={};I[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),I[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),I[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),G(i.DEPTH_TEST),a.setFunc(ds),Me(!1),we(Ic),G(i.CULL_FACE),W(ci);function G(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function Z(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function X(V,pe){return V===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===pe&&h[i.READ_FRAMEBUFFER]===pe?!1:(i.bindFramebuffer(i.FRAMEBUFFER,pe),h[i.DRAW_FRAMEBUFFER]=pe,h[i.READ_FRAMEBUFFER]=pe,!0):h[V]===pe?!1:(i.bindFramebuffer(V,pe),h[V]=pe,!0)}function ee(V){return V===i.FRAMEBUFFER&&(V=i.DRAW_FRAMEBUFFER),h[V]||null}function se(V,pe){let ye=x,Re=!1;if(V){ye=p.get(pe),ye===void 0&&(ye=[],p.set(pe,ye));let De=V.textures;if(ye.length!==De.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,Qe=De.length;Ne<Qe;Ne++)ye[Ne]=i.COLOR_ATTACHMENT0+Ne;ye.length=De.length,Re=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Re=!0);Re&&i.drawBuffers(ye)}function me(V){return b!==V?(i.useProgram(V),b=V,!0):!1}let oe={[Wi]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Su]:i.FUNC_REVERSE_SUBTRACT};oe[bu]=i.MIN,oe[wu]=i.MAX;let re={[Au]:i.ZERO,[Tu]:i.ONE,[Eu]:i.SRC_COLOR,[Dc]:i.SRC_ALPHA,[Du]:i.SRC_ALPHA_SATURATE,[Pu]:i.DST_COLOR,[Cu]:i.DST_ALPHA,[Ru]:i.ONE_MINUS_SRC_COLOR,[Nc]:i.ONE_MINUS_SRC_ALPHA,[Lu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Nu]:i.CONSTANT_COLOR,[Uu]:i.ONE_MINUS_CONSTANT_COLOR,[Fu]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function W(V,pe,ye,Re,De,Ne,Qe,Se,qe,Be){if(V===ci){g===!0&&(Z(i.BLEND),g=!1);return}if(g===!1&&(G(i.BLEND),g=!0),V!==yu){if(V!==m||Be!==A){if((M!==Wi||C!==Wi)&&(i.blendEquation(i.FUNC_ADD),M=Wi,C=Wi),Be)switch(V){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",V);break}else switch(V){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Pc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",V);break}R=null,S=null,w=null,f=null,y.set(0,0,0),P=0,m=V,A=Be}return}De=De||pe,Ne=Ne||ye,Qe=Qe||Re,(pe!==M||De!==C)&&(i.blendEquationSeparate(oe[pe],oe[De]),M=pe,C=De),(ye!==R||Re!==S||Ne!==w||Qe!==f)&&(i.blendFuncSeparate(re[ye],re[Re],re[Ne],re[Qe]),R=ye,S=Re,w=Ne,f=Qe),(Se.equals(y)===!1||qe!==P)&&(i.blendColor(Se.r,Se.g,Se.b,qe),y.copy(Se),P=qe),m=V,A=!1}function xe(V,pe){V.side===Ht?Z(i.CULL_FACE):G(i.CULL_FACE);let ye=V.side===kt;pe&&(ye=!ye),Me(ye),V.blending===As&&V.transparent===!1?W(ci):W(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Re=V.stencilWrite;c.setTest(Re),Re&&(c.setMask(V.stencilWriteMask),c.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),c.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ae(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function Me(V){z!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),z=V)}function we(V){V!==xu?(G(i.CULL_FACE),V!==$&&(V===Ic?i.cullFace(i.BACK):V===vu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),$=V}function He(V){V!==H&&(O&&i.lineWidth(V),H=V)}function Ae(V,pe,ye){V?(G(i.POLYGON_OFFSET_FILL),(Q!==pe||B!==ye)&&(Q=pe,B=ye,a.getReversed()&&(pe=-pe,ye=-ye),i.polygonOffset(pe,ye))):Z(i.POLYGON_OFFSET_FILL)}function Ce(V){V?G(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Ye(V){V===void 0&&(V=i.TEXTURE0+F-1),U!==V&&(i.activeTexture(V),U=V)}function te(V,pe,ye){ye===void 0&&(U===null?ye=i.TEXTURE0+F-1:ye=U);let Re=J[ye];Re===void 0&&(Re={type:void 0,texture:void 0},J[ye]=Re),(Re.type!==V||Re.texture!==pe)&&(U!==ye&&(i.activeTexture(ye),U=ye),i.bindTexture(V,pe||I[V]),Re.type=V,Re.texture=pe)}function dt(){let V=J[U];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function be(){try{i.compressedTexImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function _e(){try{i.texSubImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function $e(){try{i.texSubImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function Ge(){try{i.compressedTexSubImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function _(){try{i.texStorage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function v(){try{i.texStorage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function q(){try{i.texImage2D(...arguments)}catch(V){tt("WebGLState:",V)}}function ae(){try{i.texImage3D(...arguments)}catch(V){tt("WebGLState:",V)}}function ce(V){return d[V]!==void 0?d[V]:i.getParameter(V)}function ge(V,pe){d[V]!==pe&&(i.pixelStorei(V,pe),d[V]=pe)}function ve(V){L.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),L.copy(V))}function he(V){D.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),D.copy(V))}function de(V,pe){let ye=l.get(pe);ye===void 0&&(ye=new WeakMap,l.set(pe,ye));let Re=ye.get(V);Re===void 0&&(Re=i.getUniformBlockIndex(pe,V.name),i.uniformBlockBinding(pe,Re,Re),ye.set(V,Re))}function Te(V,pe,ye){let De=l.get(pe).get(V);o[De]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,De,ye),o[De]=ye)}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},U=null,J={},h={},o={},p=new WeakMap,x=[],b=null,g=!1,m=null,M=null,R=null,S=null,C=null,w=null,f=null,y=new Ve(0,0,0),P=0,A=!1,z=null,$=null,H=null,Q=null,B=null,L.set(0,0,i.canvas.width,i.canvas.height),D.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:G,disable:Z,bindFramebuffer:X,getBoundFramebuffer:ee,drawBuffers:se,useProgram:me,setBlending:W,setMaterial:xe,setFlipSided:Me,setCullFace:we,setLineWidth:He,setPolygonOffset:Ae,setScissorTest:Ce,activeTexture:Ye,bindTexture:te,unbindTexture:dt,compressedTexImage2D:be,compressedTexImage3D:Le,texImage2D:q,texImage3D:ae,pixelStorei:ge,getParameter:ce,updateUBOMapping:de,uniformBlockBinding:Te,texStorage2D:_,texStorage3D:v,texSubImage2D:_e,texSubImage3D:$e,compressedTexSubImage2D:Ge,compressedTexSubImage3D:K,scissor:ve,viewport:he,reset:Pe}}function Qg(i,e,t,n,s,r,a){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,d=new Set,h,p=new WeakMap,x=new Set,b=new FinalizationRegistry(_=>x.delete(_)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(_,v){return g?new OffscreenCanvas(_,v):ms("canvas")}function M(_,v,q){let ae=1,ce=K(_);if((ce.width>q||ce.height>q)&&(ae=q/Math.max(ce.width,ce.height)),ae<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let ge=Math.floor(ae*ce.width),ve=Math.floor(ae*ce.height);h===void 0&&(h=m(ge,ve));let he=v?m(ge,ve):h;return he.width=ge,he.height=ve,he.getContext("2d").drawImage(_,0,0,ge,ve),et("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ge+"x"+ve+")."),he}else return"data"in _&&et("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),_;return _}function R(_){return _.type===hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:_.generateMipmaps}function S(_){i.generateMipmap(_)}function C(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(_,v,q,ae,ce,ge=!1){if(_!==null){if(i[_]!==void 0)return i[_];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let ve;ae&&(ve=e.get("EXT_texture_norm16"),ve||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=v;if(v===i.RED&&(q===i.FLOAT&&(he=i.R32F),q===i.HALF_FLOAT&&(he=i.R16F),q===i.UNSIGNED_BYTE&&(he=i.R8),q===i.UNSIGNED_SHORT&&ve&&(he=ve.R16_EXT),q===i.SHORT&&ve&&(he=ve.R16_SNORM_EXT)),v===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(he=i.R8UI),q===i.UNSIGNED_SHORT&&(he=i.R16UI),q===i.UNSIGNED_INT&&(he=i.R32UI),q===i.BYTE&&(he=i.R8I),q===i.SHORT&&(he=i.R16I),q===i.INT&&(he=i.R32I)),v===i.RG&&(q===i.FLOAT&&(he=i.RG32F),q===i.HALF_FLOAT&&(he=i.RG16F),q===i.UNSIGNED_BYTE&&(he=i.RG8),q===i.UNSIGNED_SHORT&&ve&&(he=ve.RG16_EXT),q===i.SHORT&&ve&&(he=ve.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(he=i.RG8UI),q===i.UNSIGNED_SHORT&&(he=i.RG16UI),q===i.UNSIGNED_INT&&(he=i.RG32UI),q===i.BYTE&&(he=i.RG8I),q===i.SHORT&&(he=i.RG16I),q===i.INT&&(he=i.RG32I)),v===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(he=i.RGB8UI),q===i.UNSIGNED_SHORT&&(he=i.RGB16UI),q===i.UNSIGNED_INT&&(he=i.RGB32UI),q===i.BYTE&&(he=i.RGB8I),q===i.SHORT&&(he=i.RGB16I),q===i.INT&&(he=i.RGB32I)),v===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(he=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(he=i.RGBA16UI),q===i.UNSIGNED_INT&&(he=i.RGBA32UI),q===i.BYTE&&(he=i.RGBA8I),q===i.SHORT&&(he=i.RGBA16I),q===i.INT&&(he=i.RGBA32I)),v===i.RGB&&(q===i.UNSIGNED_SHORT&&ve&&(he=ve.RGB16_EXT),q===i.SHORT&&ve&&(he=ve.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(he=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(he=i.R11F_G11F_B10F)),v===i.RGBA){let de=ge?Ks:ht.getTransfer(ce);q===i.FLOAT&&(he=i.RGBA32F),q===i.HALF_FLOAT&&(he=i.RGBA16F),q===i.UNSIGNED_BYTE&&(he=de===vt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&ve&&(he=ve.RGBA16_EXT),q===i.SHORT&&ve&&(he=ve.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(he=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(he=i.RGB5_A1)}return(he===i.R16F||he===i.R32F||he===i.RG16F||he===i.RG32F||he===i.RGBA16F||he===i.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function f(_,v){let q;return _?v===null||v===Dn||v===Xi?q=i.DEPTH24_STENCIL8:v===hn?q=i.DEPTH32F_STENCIL8:v===Ts&&(q=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Dn||v===Xi?q=i.DEPTH_COMPONENT24:v===hn?q=i.DEPTH_COMPONENT32F:v===Ts&&(q=i.DEPTH_COMPONENT16),q}function y(_,v){return R(_)===!0||_.isFramebufferTexture&&_.minFilter!==Dt&&_.minFilter!==Ft?Math.log2(Math.max(v.width,v.height))+1:_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?v.mipmaps.length:1}function P(_){let v=new WeakRef(_);n.get(_).__ref=v,x.add(v),b.register(_,v,v)}function A(_){let v=n.get(_).__ref;v!==void 0&&(x.delete(v),b.unregister(v))}function z(_){H(_.target)}function $(_){Q(_.target)}function H(_){_.removeEventListener("dispose",z),A(_),F(_),_.isVideoTexture&&u.delete(_),_.isHTMLTexture&&d.delete(_)}function Q(_){_.removeEventListener("dispose",$),A(_),E(_)}function B(){for(let _ of x){let v=_.deref();v!==void 0&&(v.isRenderTarget===!0?Q(v):H(v))}x.clear(),d.clear()}function F(_){let v=n.get(_);if(v.__webglInit===void 0)return;let q=_.source,ae=p.get(q);if(ae){let ce=ae[v.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&O(_),Object.keys(ae).length===0&&p.delete(q)}n.remove(_)}function O(_){let v=n.get(_);i.deleteTexture(v.__webglTexture);let q=_.source,ae=p.get(q);delete ae[v.__cacheKey],a.memory.textures--}function E(_){let v=n.get(_);v.__depthDisposeCallback&&v.__depthDisposeCallback();let q=_.depthTexture;if(q&&q.renderTarget===_&&H(q),_.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(v.__webglFramebuffer[ce]))for(let ge=0;ge<v.__webglFramebuffer[ce].length;ge++)i.deleteFramebuffer(v.__webglFramebuffer[ce][ge]);else i.deleteFramebuffer(v.__webglFramebuffer[ce]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ce])}else{if(Array.isArray(v.__webglFramebuffer))for(let ce=0;ce<v.__webglFramebuffer.length;ce++)i.deleteFramebuffer(v.__webglFramebuffer[ce]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ce=0;ce<v.__webglColorRenderbuffer.length;ce++)v.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ce]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ae=_.textures;for(let ce=0,ge=ae.length;ce<ge;ce++){let ve=n.get(ae[ce]);ve.__webglTexture&&(i.deleteTexture(ve.__webglTexture),a.memory.textures--),n.remove(ae[ce])}n.remove(_)}let N=0;function U(){N=0}function J(){return N}function k(_){N=_}function ie(){let _=N;return _>=s.maxTextures&&et("WebGLTextures: Trying to use "+(_+1)+" texture units while this GPU supports only "+s.maxTextures),N+=1,_}function L(_){let v=[];return v.push(_.wrapS),v.push(_.wrapT),v.push(_.wrapR||0),v.push(_.magFilter),v.push(_.minFilter),v.push(_.anisotropy),v.push(_.internalFormat),v.push(_.format),v.push(_.type),v.push(_.generateMipmaps),v.push(_.mipmapsAutoUpdate),v.push(_.premultiplyAlpha),v.push(_.flipY),v.push(_.unpackAlignment),v.push(_.colorSpace),v.join()}function D(_,v){let q=n.get(_);if(_.isVideoTexture&&$e(_),_.isRenderTargetTexture===!1&&_.isExternalTexture!==!0&&_.version>0&&q.__version!==_.version){let ae=_.image;if(ae===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,_,v);return}}else _.isExternalTexture&&(q.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+v)}function j(_,v){let q=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&q.__version!==_.version){W(q,_,v);return}else _.isExternalTexture&&(q.__webglTexture=_.sourceTexture?_.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+v)}function I(_,v){let q=n.get(_);if(_.isRenderTargetTexture===!1&&_.version>0&&q.__version!==_.version){W(q,_,v);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+v)}function G(_,v){let q=n.get(_);if(_.version>0&&q.__version!==_.version){xe(q,_,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+v)}let Z={[Yt]:i.REPEAT,[yn]:i.CLAMP_TO_EDGE,[nn]:i.MIRRORED_REPEAT},X={[Dt]:i.NEAREST,[Xa]:i.NEAREST_MIPMAP_NEAREST,[Vc]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[Gu]:i.LINEAR_MIPMAP_NEAREST,[ui]:i.LINEAR_MIPMAP_LINEAR},ee={[Wu]:i.NEVER,[$c]:i.ALWAYS,[Xu]:i.LESS,[Kc]:i.LEQUAL,[qu]:i.EQUAL,[Jc]:i.GEQUAL,[Yu]:i.GREATER,[Zu]:i.NOTEQUAL};function se(_,v){let q=v.magFilter,ae=v.minFilter;if(v.type===hn&&v.format!==zn&&v.format!==qn&&e.has("OES_texture_float_linear")===!1&&((q!==Dt||ae!==Dt&&ae!==Xa)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Dt,ae=ae!==Dt&&ae!==Ft&&v.mipmaps.length>0?Xa:Dt),i.texParameteri(_,i.TEXTURE_WRAP_S,Z[v.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,Z[v.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,Z[v.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,X[q]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,X[ae]),v.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Dt||v.minFilter!==Vc&&v.minFilter!==ui||v.type===hn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function me(_,v){let q=!1;_.__webglInit===void 0&&(_.__webglInit=!0,v.addEventListener("dispose",z),P(v));let ae=v.source,ce=p.get(ae);ce===void 0&&(ce={},p.set(ae,ce));let ge=L(v);if(ge!==_.__cacheKey){ce[ge]===void 0&&(ce[ge]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ce[ge].usedTimes++;let ve=ce[_.__cacheKey];ve!==void 0&&(ce[_.__cacheKey].usedTimes--,ve.usedTimes===0&&O(v)),_.__cacheKey=ge,_.__webglTexture=ce[ge].texture}return q}function oe(_,v,q){return Math.floor(Math.floor(_/q)/v)}function re(_,v,q,ae){let ge=_.updateRanges;if(ge.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,q,ae,v.data);else{ge.sort((Pe,V)=>Pe.start-V.start);let ve=0;for(let Pe=1;Pe<ge.length;Pe++){let V=ge[ve],pe=ge[Pe],ye=V.start+V.count,Re=oe(pe.start,v.width,4),De=oe(V.start,v.width,4);pe.start<=ye+1&&Re===De&&oe(pe.start+pe.count-1,v.width,4)===Re?V.count=Math.max(V.count,pe.start+pe.count-V.start):(++ve,ge[ve]=pe)}ge.length=ve+1;let he=t.getParameter(i.UNPACK_ROW_LENGTH),de=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Pe=0,V=ge.length;Pe<V;Pe++){let pe=ge[Pe],ye=Math.floor(pe.start/4),Re=Math.ceil(pe.count/4),De=ye%v.width,Ne=Math.floor(ye/v.width),Qe=Re,Se=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,De),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(i.TEXTURE_2D,0,De,Ne,Qe,Se,q,ae,v.data)}_.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,he),t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function W(_,v,q){let ae=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ae=i.TEXTURE_3D);let ce=me(_,v),ge=v.source;t.bindTexture(ae,_.__webglTexture,i.TEXTURE0+q);let ve=n.get(ge);if(ge.version!==ve.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let Se=ht.getPrimaries(ht.workingColorSpace),qe=v.colorSpace===Bt?null:ht.getPrimaries(v.colorSpace),Be=v.colorSpace===Bt||Se===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let de=M(v.image,!1,s.maxTextureSize);de=Ge(v,de);let Te=r.convert(v.format,v.colorSpace),Pe=r.convert(v.type),V=w(v.internalFormat,Te,Pe,v.normalized,v.colorSpace,v.isVideoTexture);se(ae,v);let pe,ye=v.mipmaps,Re=v.isVideoTexture!==!0,De=ve.__version===void 0||ce===!0,Ne=ge.dataReady,Qe=y(v,de);if(v.isDepthTexture)V=f(v.format===qn,v.type),De&&(Re?t.texStorage2D(i.TEXTURE_2D,1,V,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,V,de.width,de.height,0,Te,Pe,null));else if(v.isDataTexture)if(ye.length>0){Re&&De&&t.texStorage2D(i.TEXTURE_2D,Qe,V,ye[0].width,ye[0].height);for(let Se=0,qe=ye.length;Se<qe;Se++)pe=ye[Se],Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,pe.width,pe.height,Te,Pe,pe.data):t.texImage2D(i.TEXTURE_2D,Se,V,pe.width,pe.height,0,Te,Pe,pe.data);v.generateMipmaps=!1}else Re?(De&&t.texStorage2D(i.TEXTURE_2D,Qe,V,de.width,de.height),Ne&&re(v,de,Te,Pe)):t.texImage2D(i.TEXTURE_2D,0,V,de.width,de.height,0,Te,Pe,de.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Re&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,V,ye[0].width,ye[0].height,de.depth);for(let Se=0,qe=ye.length;Se<qe;Se++)if(pe=ye[Se],v.format!==xn)if(Te!==null)if(Re){if(Ne)if(v.layerUpdates.size>0){let Be=rl(pe.width,pe.height,v.format,v.type);for(let Ie of v.layerUpdates){let st=pe.data.subarray(Ie*Be/pe.data.BYTES_PER_ELEMENT,(Ie+1)*Be/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Ie,pe.width,pe.height,1,Te,st)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,de.depth,Te,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,V,pe.width,pe.height,de.depth,0,pe.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Ne&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,pe.width,pe.height,de.depth,Te,Pe,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,V,pe.width,pe.height,de.depth,0,Te,Pe,pe.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{Re&&De&&t.texStorage2D(i.TEXTURE_2D,Qe,V,ye[0].width,ye[0].height);for(let Se=0,qe=ye.length;Se<qe;Se++)pe=ye[Se],v.format!==xn?Te!==null?Re?Ne&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,pe.width,pe.height,Te,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,V,pe.width,pe.height,0,pe.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,pe.width,pe.height,Te,Pe,pe.data):t.texImage2D(i.TEXTURE_2D,Se,V,pe.width,pe.height,0,Te,Pe,pe.data)}else if(v.isDataArrayTexture)if(Re){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Qe,V,de.width,de.height,de.depth),Ne)if(v.layerUpdates.size>0){let Se=rl(de.width,de.height,v.format,v.type);for(let qe of v.layerUpdates){let Be=de.data.subarray(qe*Se/de.data.BYTES_PER_ELEMENT,(qe+1)*Se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,qe,de.width,de.height,1,Te,Pe,Be)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Te,Pe,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,V,de.width,de.height,de.depth,0,Te,Pe,de.data);else if(v.isData3DTexture)Re?(De&&t.texStorage3D(i.TEXTURE_3D,Qe,V,de.width,de.height,de.depth),Ne&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Te,Pe,de.data)):t.texImage3D(i.TEXTURE_3D,0,V,de.width,de.height,de.depth,0,Te,Pe,de.data);else if(v.isFramebufferTexture){if(De)if(Re)t.texStorage2D(i.TEXTURE_2D,Qe,V,de.width,de.height);else{let Se=de.width,qe=de.height;for(let Be=0;Be<Qe;Be++)t.texImage2D(i.TEXTURE_2D,Be,V,Se,qe,0,Te,Pe,null),Se>>=1,qe>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Se=i.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),de.hasAttribute("drawable")||de.setAttribute("drawable",""),de.parentNode!==Se){Se.appendChild(de),d.add(v),Se.onpaint=st=>{let Mt=st.changedElements;for(let Tn of d)Mt.includes(Tn.image)&&(Tn.needsUpdate=!0)},Se.requestPaint();return}let qe;try{qe=Se.getElementImageDefaultSize(de)}catch(st){if(st.name!=="InvalidStateError")throw st;Se.requestPaint();return}let Be=Math.ceil(qe.width),Ie=Math.ceil(qe.height);if(Be===0||Ie===0)return;(De||_.__width!==Be||_.__height!==Ie)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Be,Ie,0,i.RGBA,i.UNSIGNED_BYTE,null),_.__width=Be,_.__height=Ie),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,de,{width:Be,height:Ie}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Re&&De){let Se=K(ye[0]);t.texStorage2D(i.TEXTURE_2D,Qe,V,Se.width,Se.height)}for(let Se=0,qe=ye.length;Se<qe;Se++)pe=ye[Se],Re?Ne&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Te,Pe,pe):t.texImage2D(i.TEXTURE_2D,Se,V,Te,Pe,pe);v.generateMipmaps=!1}else if(Re){if(De){let Se=K(de);t.texStorage2D(i.TEXTURE_2D,Qe,V,Se.width,Se.height)}Ne&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,Pe,de)}else t.texImage2D(i.TEXTURE_2D,0,V,Te,Pe,de);R(v)&&v.mipmapsAutoUpdate===!0&&S(ae),ve.__version=ge.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function xe(_,v,q){if(v.image.length!==6)return;let ae=me(_,v),ce=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+q);let ge=n.get(ce);if(ce.version!==ge.__version||ae===!0){t.activeTexture(i.TEXTURE0+q);let ve=ht.getPrimaries(ht.workingColorSpace),he=v.colorSpace===Bt?null:ht.getPrimaries(v.colorSpace),de=v.colorSpace===Bt||ve===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Te=v.isCompressedTexture||v.image[0].isCompressedTexture,Pe=v.image[0]&&v.image[0].isDataTexture,V=[];for(let Ie=0;Ie<6;Ie++)!Te&&!Pe?V[Ie]=M(v.image[Ie],!0,s.maxCubemapSize):V[Ie]=Pe?v.image[Ie].image:v.image[Ie],V[Ie]=Ge(v,V[Ie]);let pe=V[0],ye=r.convert(v.format,v.colorSpace),Re=r.convert(v.type),De=w(v.internalFormat,ye,Re,v.normalized,v.colorSpace),Ne=v.isVideoTexture!==!0,Qe=ge.__version===void 0||ae===!0,Se=ce.dataReady,qe=y(v,pe);se(i.TEXTURE_CUBE_MAP,v);let Be;if(v.isDepthTexture){if(De=f(v.format===qn,v.type),Qe)if(Ne)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,pe.width,pe.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,pe.width,pe.height,0,ye,Re,null)}else if(Te){Ne&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,De,pe.width,pe.height);for(let Ie=0;Ie<6;Ie++){Be=V[Ie].mipmaps;for(let st=0;st<Be.length;st++){let Mt=Be[st];v.format!==xn?ye!==null?Ne?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,0,0,Mt.width,Mt.height,ye,Mt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,De,Mt.width,Mt.height,0,Mt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,0,0,Mt.width,Mt.height,ye,Re,Mt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st,De,Mt.width,Mt.height,0,ye,Re,Mt.data)}}}else{if(Be=v.mipmaps,Ne&&Qe){Be.length>0&&qe++;let Ie=K(V[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,qe,De,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(Pe){Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,V[Ie].width,V[Ie].height,ye,Re,V[Ie].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,V[Ie].width,V[Ie].height,0,ye,Re,V[Ie].data);for(let st=0;st<Be.length;st++){let Tn=Be[st].image[Ie].image;Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,0,0,Tn.width,Tn.height,ye,Re,Tn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,De,Tn.width,Tn.height,0,ye,Re,Tn.data)}}else{Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,ye,Re,V[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,De,ye,Re,V[Ie]);for(let st=0;st<Be.length;st++){let Mt=Be[st];Ne?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,0,0,ye,Re,Mt.image[Ie]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,st+1,De,ye,Re,Mt.image[Ie])}}}R(v)&&v.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ge.__version=ce.version,v.onUpdate&&v.onUpdate(v)}_.__version=v.version}function Me(_,v,q,ae,ce,ge){let ve=r.convert(q.format,q.colorSpace),he=r.convert(q.type),de=w(q.internalFormat,ve,he,q.normalized,q.colorSpace),Te=n.get(v),Pe=n.get(q);if(Pe.__renderTarget=v,!Te.__hasExternalTextures){let V=Math.max(1,v.width>>ge),pe=Math.max(1,v.height>>ge);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,ge,de,V,pe,v.depth,0,ve,he,null):t.texImage2D(ce,ge,de,V,pe,0,ve,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),_e(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ce,Pe.__webglTexture,0,Le(v)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ce,Pe.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function we(_,v,q){if(i.bindRenderbuffer(i.RENDERBUFFER,_),v.depthBuffer){let ae=v.depthTexture,ce=ae&&ae.isDepthTexture?ae.type:null,ge=f(v.stencilBuffer,ce),ve=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;_e(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(v),ge,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(v),ge,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ge,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,_)}else{let ae=v.textures;for(let ce=0;ce<ae.length;ce++){let ge=ae[ce],ve=r.convert(ge.format,ge.colorSpace),he=r.convert(ge.type),de=w(ge.internalFormat,ve,he,ge.normalized,ge.colorSpace);_e(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Le(v),de,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Le(v),de,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,de,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(_,v,q){let ae=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(v.depthTexture);ce.__renderTarget=v;let ge=ae?v.depthTexture.image[0]:v.depthTexture.image;(!ce.__webglTexture||ge.width!==v.width||ge.height!==v.height)&&(ge.width=v.width,ge.height=v.height,v.depthTexture.needsUpdate=!0),ae?G(v.depthTexture,0):D(v.depthTexture,0);let ve=ce.__webglTexture,he=Le(v),de=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Te=v.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===zn)_e(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,de,ve,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Te,de,ve,0);else if(v.depthTexture.format===qn)_e(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,de,ve,0,he):i.framebufferTexture2D(i.FRAMEBUFFER,Te,de,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(_){let v=n.get(_),q=_.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==_.depthTexture){let ae=_.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ae){let ce=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ae.removeEventListener("dispose",ce)};ae.addEventListener("dispose",ce),v.__depthDisposeCallback=ce}v.__boundDepthTexture=ae}if(_.depthTexture&&!v.__autoAllocateDepthBuffer)if(q)for(let ae=0;ae<6;ae++)He(v.__webglFramebuffer[ae],_,ae);else _.texture.mipmaps.length>0?He(v.__webglFramebuffer[0],_,0):He(v.__webglFramebuffer,_,0);else if(q){v.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ae]),v.__webglDepthbuffer[ae]===void 0)v.__webglDepthbuffer[ae]=i.createRenderbuffer(),we(v.__webglDepthbuffer[ae],_,!1);else{let ce=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ge)}}else if(_.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),we(v.__webglDepthbuffer,_,!1);else{let ce=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ge)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(_,v,q){let ae=n.get(_);v!==void 0&&Me(ae.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Ae(_)}function Ye(_){let v=_.texture,q=n.get(_),ae=n.get(v);_.addEventListener("dispose",$),P(_);let ce=_.textures,ge=_.isWebGLCubeRenderTarget===!0,ve=ce.length>1;if(ve||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=v.version,a.memory.textures++),ge){q.__webglFramebuffer=[];for(let he=0;he<6;he++)if(v.mipmaps.length>0){q.__webglFramebuffer[he]=[];for(let de=0;de<v.mipmaps.length;de++)q.__webglFramebuffer[he][de]=i.createFramebuffer()}else q.__webglFramebuffer[he]=i.createFramebuffer()}else{if(v.mipmaps.length>0){q.__webglFramebuffer=[];for(let he=0;he<v.mipmaps.length;he++)q.__webglFramebuffer[he]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(ve)for(let he=0,de=ce.length;he<de;he++){let Te=n.get(ce[he]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),a.memory.textures++)}if(_.samples>0&&_e(_)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let he=0;he<ce.length;he++){let de=ce[he];q.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[he]);let Te=r.convert(de.format,de.colorSpace),Pe=r.convert(de.type),V=w(de.internalFormat,Te,Pe,de.normalized,de.colorSpace,_.isXRRenderTarget===!0),pe=Le(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,V,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,q.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),we(q.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),se(i.TEXTURE_CUBE_MAP,v);for(let he=0;he<6;he++)if(v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)Me(q.__webglFramebuffer[he][de],_,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,de);else Me(q.__webglFramebuffer[he],_,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);R(v)?S(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let he=0,de=ce.length;he<de;he++){let Te=ce[he],Pe=n.get(Te),V=i.TEXTURE_2D;(_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(V=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(V,Pe.__webglTexture),se(V,Te),Me(q.__webglFramebuffer,_,Te,i.COLOR_ATTACHMENT0+he,V,0),R(Te)&&S(V)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(he=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,ae.__webglTexture),se(he,v),v.mipmaps.length>0)for(let de=0;de<v.mipmaps.length;de++)Me(q.__webglFramebuffer[de],_,v,i.COLOR_ATTACHMENT0,he,de);else Me(q.__webglFramebuffer,_,v,i.COLOR_ATTACHMENT0,he,0);R(v)?S(he):v.mipmaps.length>0&&i.texParameteri(he,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}_.depthBuffer&&Ae(_)}function te(_){let v=_.textures;for(let q=0,ae=v.length;q<ae;q++){let ce=v[q];if(R(ce)&&ce.mipmapsAutoUpdate===!0){let ge=C(_),ve=n.get(ce).__webglTexture;t.bindTexture(ge,ve),S(ge),t.unbindTexture()}}}let dt=[];function be(_){if(_.samples>0){if(_e(_)===!1){let v=_.textures,q=_.width,ae=_.height,ce=i.COLOR_BUFFER_BIT,ge=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=n.get(_),he=v.length>1;if(he)for(let Te=0;Te<v.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),_.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Te=0;Te<v.length;Te++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Te]);let Pe=n.get(v[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pe,0)}i.blitFramebuffer(0,0,q,ae,0,0,q,ae,ce,i.NEAREST),o===!0&&(dt.length=0,dt.push(i.COLOR_ATTACHMENT0+Te),_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&dt.push(ge),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Te=0;Te<v.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,ve.__webglColorRenderbuffer[Te]);let Pe=n.get(v[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,Pe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.storeMultisampledDepthBuffer===!1&&o){let v=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function Le(_){return Math.min(s.maxSamples,_.samples)}function _e(_){let v=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function $e(_){let v=a.render.frame;u.get(_)!==v&&(u.set(_,v),_.update())}function Ge(_,v){let q=_.colorSpace,ae=_.format,ce=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||q!==Zs&&q!==Bt&&(ht.getTransfer(q)===vt?(ae!==xn||ce!==Kt)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",q)),v}function K(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=U,this.getTextureUnits=J,this.setTextureUnits=k,this.setTexture2D=D,this.setTexture2DArray=j,this.setTexture3D=I,this.setTextureCube=G,this.rebindTextures=Ce,this.setupRenderTarget=Ye,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=_e,this.dispose=B}function jg(i,e){function t(n,s=Bt){let r,a=ht.getTransfer(s);if(n===Kt)return i.UNSIGNED_BYTE;if(n===Ya)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hc)return i.BYTE;if(n===Wc)return i.SHORT;if(n===Ts)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===gn)return i.HALF_FLOAT;if(n===Yc)return i.ALPHA;if(n===Zc)return i.RGB;if(n===xn)return i.RGBA;if(n===zn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===Es)return i.RED;if(n===Ka)return i.RED_INTEGER;if(n===Ci)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===fr||n===dr||n===pr||n===mr)if(a===vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qa||n===ja||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===gr||n===oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===no||n===io)return a===vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===so)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ro)return r.COMPRESSED_R11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_R11_EAC;if(n===gr)return r.COMPRESSED_RG11_EAC;if(n===oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===co||n===lo||n===uo||n===ho||n===fo||n===po||n===mo||n===go||n===xo||n===vo||n===_o||n===yo||n===Mo||n===So)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===co)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===po)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===go)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_o)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===yo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mo)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===So)return a===vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bo||n===wo||n===Ao)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bo)return a===vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===To||n===Eo||n===xr||n===Ro)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ro)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Xi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ex=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tx=`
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

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Zt({vertexShader:ex,fragmentShader:tx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ke(new It(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,c="local-floor",o=1,l=null,u=null,d=null,h=null,p=null,x=null,b=typeof XRWebGLBinding<"u",g=new ml,m={},M=t.getContextAttributes(),R=null,S=null,C=[],w=[],f=new Oe,y=null,P=null,A=new ln;A.viewport=new yt;let z=new ln;z.viewport=new yt;let $=[A,z],H=new Ha,Q=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(L){let D=C[L];return D===void 0&&(D=new _s,C[L]=D),D.getTargetRaySpace()},this.getControllerGrip=function(L){let D=C[L];return D===void 0&&(D=new _s,C[L]=D),D.getGripSpace()},this.getHand=function(L){let D=C[L];return D===void 0&&(D=new _s,C[L]=D),D.getHandSpace()};function F(L){let D=w.indexOf(L.inputSource);if(D===-1)return;let j=C[D];j!==void 0&&(j.update(L.inputSource,L.frame,l||a),j.dispatchEvent({type:L.type,data:L.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",E);for(let L=0;L<C.length;L++){let D=w[L];D!==null&&(w[L]=null,C[L].disconnect(D))}Q=null,B=null,g.reset();for(let L in m)delete m[L];if(e.setRenderTarget(R),p=null,h=null,d=null,s=null,S=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(f.width,f.height,!1),P!==null){let L=P.camera;L.fov=P.fov,L.zoom=P.zoom,L.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(L){r=L,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(L){c=L,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(L){l=L},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&b&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(L){if(s=L,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",E),M.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(f),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let j=null,I=null,G=null;M.depth&&(G=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=M.stencil?qn:zn,I=M.stencil?Xi:Dn);let Z={colorFormat:t.RGBA8,depthFormat:G,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Z),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new un(h.textureWidth,h.textureHeight,{format:xn,type:Kt,depthTexture:new ai(h.textureWidth,h.textureHeight,I,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let j={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,j),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new un(p.framebufferWidth,p.framebufferHeight,{format:xn,type:Kt,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await s.requestReferenceSpace(c),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function E(L){for(let D=0;D<L.removed.length;D++){let j=L.removed[D],I=w.indexOf(j);I>=0&&(w[I]=null,C[I].disconnect(j))}for(let D=0;D<L.added.length;D++){let j=L.added[D],I=w.indexOf(j);if(I===-1){for(let Z=0;Z<C.length;Z++)if(Z>=w.length){w.push(j),I=Z;break}else if(w[Z]===null){w[Z]=j,I=Z;break}if(I===-1)break}let G=C[I];G&&G.connect(j)}}function N(L,D){D===null?L.matrixWorld.copy(L.matrix):L.matrixWorld.multiplyMatrices(D.matrixWorld,L.matrix),L.matrixWorldInverse.copy(L.matrixWorld).invert()}this.updateCamera=function(L){if(s===null)return;let D=L.near,j=L.far;g.texture!==null&&(g.depthNear>0&&(D=g.depthNear),g.depthFar>0&&(j=g.depthFar)),H.near=z.near=A.near=D,H.far=z.far=A.far=j,(Q!==H.near||B!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),Q=H.near,B=H.far),H.layers.mask=L.layers.mask|6,A.layers.mask=H.layers.mask&-5,z.layers.mask=H.layers.mask&-3;let I=L.parent,G=H.cameras;N(H,I);for(let Z=0;Z<G.length;Z++)N(G[Z],I);H.projectionMatrix.copy(A.projectionMatrix),H.projectionMatrixInverse.copy(A.projectionMatrixInverse),P===null&&L.isPerspectiveCamera&&(P={camera:L,fov:L.fov,zoom:L.zoom}),U(L,H,I)};function U(L,D,j){j===null?L.matrix.copy(D.matrixWorld):(L.matrix.copy(j.matrixWorld),L.matrix.invert(),L.matrix.multiply(D.matrixWorld)),L.matrix.decompose(L.position,L.quaternion,L.scale),L.updateMatrixWorld(!0),L.projectionMatrix.copy(D.projectionMatrix),L.projectionMatrixInverse.copy(D.projectionMatrixInverse),L.isPerspectiveCamera&&(L.fov=ma*2*Math.atan(1/L.projectionMatrix.elements[5]),L.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return o},this.setFoveation=function(L){o=L,h!==null&&(h.fixedFoveation=L),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=L)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(L){return m[L]};let J=null;function k(L,D){if(u=D.getViewerPose(l||a),x=D,u!==null){let j=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let I=!1;j.length!==H.cameras.length&&(H.cameras.length=0,I=!0);for(let ee=0;ee<j.length;ee++){let se=j[ee],me=null;if(p!==null)me=p.getViewport(se);else{let re=d.getViewSubImage(h,se);me=re.viewport,ee===0&&(e.setRenderTargetTextures(S,re.colorTexture,re.depthStencilTexture),e.setRenderTarget(S))}let oe=$[ee];oe===void 0&&(oe=new ln,oe.layers.enable(ee),oe.viewport=new yt,$[ee]=oe),oe.matrix.fromArray(se.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(se.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(me.x,me.y,me.width,me.height),ee===0&&(H.matrix.copy(oe.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),I===!0&&H.cameras.push(oe)}let G=s.enabledFeatures;if(G&&G.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){d=n.getBinding();let ee=d.getDepthInformation(j[0]);ee&&ee.isValid&&ee.texture&&g.init(ee,s.renderState)}if(G&&G.includes("camera-access")&&b){e.state.unbindTexture(),d=n.getBinding();for(let ee=0;ee<j.length;ee++){let se=j[ee].camera;if(se){let me=m[se];me||(me=new nr,m[se]=me);let oe=d.getCameraImage(se);me.sourceTexture=oe}}}}for(let j=0;j<C.length;j++){let I=w[j],G=C[j];I!==null&&G!==void 0&&G.update(I,D,l||a)}J&&J(L,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),x=null}let ie=new Ah;ie.setAnimationLoop(k),this.setAnimationLoop=function(L){J=L},this.dispose=function(){}}},nx=new lt,Uh=new it;Uh.set(-1,0,0,0,1,0,0,0,1);function ix(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,nl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,R,S){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&p(g,m,S)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&c(g,m)):m.isPointsMaterial?o(g,m,M,R):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===kt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===kt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=e.get(m),R=M.envMap,S=M.envMapRotation;R&&(g.envMap.value=R,g.envMapRotation.value.setFromMatrix4(nx.makeRotationFromEuler(S)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uh),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function c(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,M,R){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=R*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,M){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let M=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sx(i,e,t,n){let s={},r={};function a(M,R){let S=R.program;n.uniformBlockBinding(M,S,s[M.id])}function c(M,R){let S=s[M.id];S===void 0&&(x(M),S=o(M),s[M.id]=S,M.addEventListener("dispose",g));let C=R.program;n.updateUBOMapping(M,C);let w=e.render.frame;r[M.id]!==w&&(l(M),r[M.id]=w)}function o(M){let R=i.createBuffer(),S=M.__size,C=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,S,C),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function l(M){let R=s[M.id],S=M.uniforms,C=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let w=0,f=S.length;w<f;w++){let y=S[w];if(Array.isArray(y))for(let P=0,A=y.length;P<A;P++)u(y[P],w,P,C);else u(y,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,R,S,C){if(h(M,R,S,C)===!0){let w=M.__offset,f=M.value;if(Array.isArray(f)){let y=0;for(let P=0;P<f.length;P++){let A=f[P],z=b(A,!0);d(A,M.__data,y),y+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else d(f,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,M.__data)}}function d(M,R,S){typeof M=="number"||typeof M=="boolean"?R[S]=M:M.isMatrix3?(R[S]=M.elements[0],R[S+1]=M.elements[1],R[S+2]=M.elements[2],R[S+3]=0,R[S+4]=M.elements[3],R[S+5]=M.elements[4],R[S+6]=M.elements[5],R[S+7]=0,R[S+8]=M.elements[6],R[S+9]=M.elements[7],R[S+10]=M.elements[8],R[S+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-S),S):M.toArray(R,S)}function h(M,R,S,C){let w=M.value,f=R+"_"+S;if(Array.isArray(w)){C[f]===void 0&&(C[f]=[]);let y=C[f],P=!1;for(let A=0;A<w.length;A++)p(w[A],y,A)===!0&&(P=!0);return P}return p(w,C,f)}function p(M,R,S){if(R[S]===void 0)return typeof M=="number"||typeof M=="boolean"?R[S]=M:ArrayBuffer.isView(M)?R[S]=M.slice():R[S]=M.clone(),!0;{let C=R[S];if(typeof M=="number"||typeof M=="boolean"){if(C!==M)return R[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(C.equals(M)===!1)return C.copy(M),!0}}return!1}function x(M){let R=M.uniforms,S=0,C=16;for(let f=0,y=R.length;f<y;f++){let P=Array.isArray(R[f])?R[f]:[R[f]];for(let A=0,z=P.length;A<z;A++){let $=P[A],H=Array.isArray($.value)?$.value:[$.value],Q=Array.isArray(R[f])||Array.isArray($.value),B=S;for(let O=0,E=H.length;O<E;O++){let N=H[O],U=b(N,Q),J=S%C,k=J%U.boundary,ie=J+k;S+=k,ie!==0&&C-ie<U.storage&&(S+=C-ie),O===0&&(B=S),S+=U.storage}let F=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new F((S-B)/Float32Array.BYTES_PER_ELEMENT),$.__offset=B}}let w=S%C;return w>0&&(S+=C-w),M.__size=S,M.__cache={},this}function b(M,R){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):et("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(M){let R=M.target;R.removeEventListener("dispose",g),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:c,dispose:m}}var rx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function ax(){return Yn===null&&(Yn=new js(rx,16,16,Ci,gn),Yn.name="DFG_LUT",Yn.minFilter=Ft,Yn.magFilter=Ft,Yn.wrapS=yn,Yn.wrapT=yn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var No=class{constructor(e={}){let{canvas:t=Ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Kt}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let b=p,g=new Set([$a,Ja,Ka]),m=new Set([Kt,Dn,Ts,Xi,Ya,Za]),M=new Uint32Array(4),R=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,f=[],y=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,z=!1,$=null,H=null,Q=null,B=null;this._outputColorSpace=Ct;let F=0,O=0,E=null,N=-1,U=null,J=new yt,k=new yt,ie=null,L=new Ve(0),D=0,j=t.width,I=t.height,G=1,Z=null,X=null,ee=new yt(0,0,j,I),se=new yt(0,0,j,I),me=!1,oe=new Mi,re=new _a,W=!1,xe=!1,Me=new lt,we=new Y,He=new yt,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ye(){return E===null?G:1}let te=n;function dt(T,ne){return t.getContext(T,ne)}let be,Le,_e,$e,Ge,K,_,v,q,ae,ce,ge,ve,he,de,Te,Pe,V,pe,ye,Re,De,Ne;try{let T={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",qe,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),te===null){let ne="webgl2";if(te=dt(ne,T),te===null)throw dt(ne)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(T){throw t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),tt("WebGLRenderer: "+T.message),T}function Qe(){be=new x0(te),be.init(),Re=new jg(te,be),Le=new a0(te,be,e,Re),_e=new $g(te,be),Le.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),H=te.createFramebuffer(),Q=te.createFramebuffer(),B=te.createFramebuffer(),$e=new y0(te),Ge=new Bg,K=new Qg(te,be,_e,Ge,Le,Re,$e),_=new g0(A),v=new _d(te),De=new s0(te,v),q=new v0(te,v,$e,De),ae=new S0(te,q,v,De,$e),V=new M0(te,Le,K),de=new o0(Ge),ce=new Fg(A,_,be,Le,De,de),ge=new ix(A,Ge),ve=new zg,he=new Xg(be),Pe=new i0(A,_,_e,ae,x,o),Te=new Jg(A,ae,Le),Ne=new sx(te,$e,Le,_e),pe=new r0(te,be,$e),ye=new _0(te,be,$e),$e.programs=ce.programs,A.capabilities=Le,A.extensions=be,A.properties=Ge,A.renderLists=ve,A.shadowMap=Te,A.state=_e,A.info=$e}b!==Kt&&(P=new w0(b,t.width,t.height,c,s,r));let Se=new gl(A,te);this.xr=Se,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let T=be.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=be.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T===void 0||T===G||(G=T,this.setSize(j,I,!1))},this.getSize=function(T){return T.set(j,I)},this.setSize=function(T,ne,fe=!0){if(Se.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}j=T,I=ne,t.width=Math.floor(T*G),t.height=Math.floor(ne*G),fe===!0&&(t.style.width=T+"px",t.style.height=ne+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,ne)},this.getDrawingBufferSize=function(T){return T.set(j*G,I*G).floor()},this.setDrawingBufferSize=function(T,ne,fe){j=T,I=ne,G=fe,t.width=Math.floor(T*fe),t.height=Math.floor(ne*fe),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,ne)},this.setEffects=function(T){if(b===Kt){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let ne=0;ne<T.length;ne++)if(T[ne].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(ee)},this.setViewport=function(T,ne,fe,le){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,ne,fe,le),_e.viewport(J.copy(ee).multiplyScalar(Ye()).round())},this.getScissor=function(T){return T.copy(se)},this.setScissor=function(T,ne,fe,le){T.isVector4?se.set(T.x,T.y,T.z,T.w):se.set(T,ne,fe,le),_e.scissor(k.copy(se).multiplyScalar(Ye()).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(T){_e.setScissorTest(me=T)},this.setOpaqueSort=function(T){Z=T},this.setTransparentSort=function(T){X=T},this.getClearColor=function(T){return T.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor(...arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha(...arguments)},this.clear=function(T=!0,ne=!0,fe=!0){let le=0;if(T){let ue=!1;if(E!==null){let Ue=E.texture.format;ue=g.has(Ue)}if(ue){let Ue=E.texture.type,We=m.has(Ue),Fe=Pe.getClearColor(),ke=Pe.getClearAlpha(),Je=Fe.r,nt=Fe.g,ut=Fe.b;We?(M[0]=Je,M[1]=nt,M[2]=ut,M[3]=ke,te.clearBufferuiv(te.COLOR,0,M)):(R[0]=Je,R[1]=nt,R[2]=ut,R[3]=ke,te.clearBufferiv(te.COLOR,0,R))}else le|=te.COLOR_BUFFER_BIT}ne&&(le|=te.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),fe&&(le|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&te.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),$=T},this.dispose=function(){t.removeEventListener("webglcontextlost",qe,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),P!==null&&P.dispose(),Pe.dispose(),ve.dispose(),he.dispose(),K.dispose(),Ge.dispose(),_.dispose(),ae.dispose(),q.dispose(),De.dispose(),Ne.dispose(),ce.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Cl),Se.removeEventListener("sessionend",Il),Pi.stop()};function qe(T){T.preventDefault(),jc("WebGLRenderer: Context Lost."),z=!0}function Be(){jc("WebGLRenderer: Context Restored."),z=!1;let T=$e.autoReset,ne=Te.enabled,fe=Te.autoUpdate,le=Te.needsUpdate,ue=Te.type;Qe(),$e.autoReset=T,Te.enabled=ne,Te.autoUpdate=fe,Te.needsUpdate=le,Te.type=ue}function Ie(T){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function st(T){let ne=T.target;ne.removeEventListener("dispose",st),Mt(ne)}function Mt(T){Tn(T),Ge.remove(T)}function Tn(T){let ne=Ge.get(T).programs;ne!==void 0&&(ne.forEach(function(fe){ce.releaseProgram(fe)}),(T.isShaderMaterial||T.isNodeMaterial)&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,ne,fe,le,ue,Ue){ne===null&&(ne=Ae);let We=ue.isMesh&&ue.matrixWorld.determinantAffine()<0,Fe=ff(T,ne,fe,le,ue);_e.setMaterial(le,We);let ke=fe.index,Je=1;if(le.wireframe===!0){if(ke=q.getWireframeAttribute(fe),ke===void 0)return;Je=2}let nt=fe.drawRange,ut=fe.attributes.position,Ze=nt.start*Je,ct=(nt.start+nt.count)*Je;Ue!==null&&(Ze=Math.max(Ze,Ue.start*Je),ct=Math.min(ct,(Ue.start+Ue.count)*Je)),ke!==null?(Ze=Math.max(Ze,0),ct=Math.min(ct,ke.count)):ut!=null&&(Ze=Math.max(Ze,0),ct=Math.min(ct,ut.count));let Ut=ct-Ze;if(Ut<0||Ut===1/0)return;De.setup(ue,le,Fe,fe,ke);let At,bt=pe;if(ke!==null&&(At=v.get(ke),bt=ye,bt.setIndex(At)),ue.isMesh)le.wireframe===!0?(_e.setLineWidth(le.wireframeLinewidth*Ye()),bt.setMode(te.LINES)):bt.setMode(te.TRIANGLES);else if(ue.isLine){let Qt=le.linewidth;Qt===void 0&&(Qt=1),_e.setLineWidth(Qt*Ye()),ue.isLineSegments?bt.setMode(te.LINES):ue.isLineLoop?bt.setMode(te.LINE_LOOP):bt.setMode(te.LINE_STRIP)}else ue.isPoints?bt.setMode(te.POINTS):ue.isSprite&&bt.setMode(te.TRIANGLES);if(ue.isBatchedMesh)if(be.get("WEBGL_multi_draw"))bt.renderMultiDraw(ue._multiDrawStarts,ue._multiDrawCounts,ue._multiDrawCount);else{let Qt=ue._multiDrawStarts,Xe=ue._multiDrawCounts,cn=ue._multiDrawCount,gt=ke?v.get(ke).bytesPerElement:1,Li=Ge.get(le).currentProgram.getUniforms();for(let jt=0;jt<cn;jt++)Li.setValue(te,"_gl_DrawID",jt),bt.render(Qt[jt]/gt,Xe[jt])}else if(ue.isInstancedMesh)bt.renderInstances(Ze,Ut,ue.count);else if(fe.isInstancedBufferGeometry){let Qt=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,Xe=Math.min(fe.instanceCount,Qt);bt.renderInstances(Ze,Ut,Xe)}else bt.render(Ze,Ut)};function Rl(T,ne,fe,le){$!==null&&T.isNodeMaterial&&$.setObject(le,T),W===!0&&de.setState(T,fe,!1),T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=kt,T.needsUpdate=!0,Os(T,ne,le),T.side=Ei,T.needsUpdate=!0,Os(T,ne,le),T.side=Ht):Os(T,ne,le)}this.compile=function(T,ne,fe=null){fe===null&&(fe=T),$!==null&&$.renderStart(T,ne,fe),w=he.get(fe),w.init(ne),y.push(w),fe.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ne.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),T!==fe&&T.traverseVisible(function(ue){ue.isLight&&ue.layers.test(ne.layers)&&(w.pushLight(ue),ue.castShadow&&w.pushShadow(ue))}),w.setupLights(),$!==null&&$.updateLights(w.state.lightsArray),xe=this.localClippingEnabled,W=de.init(this.clippingPlanes,xe),W===!0&&de.setGlobalState(this.clippingPlanes,ne),$!==null&&Te.render(w.state.shadowsArray,fe,ne);let le=new Set;return T.traverse(function(ue){if(!(ue.isMesh||ue.isPoints||ue.isLine||ue.isSprite))return;let Ue=ue.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){let Fe=Ue[We];Rl(Fe,fe,ne,ue),le.add(Fe)}else Rl(Ue,fe,ne,ue),le.add(Ue)}),w=y.pop(),$!==null&&$.renderEnd(),le},this.compileAsync=function(T,ne,fe=null){let le=this.compile(T,ne,fe);return new Promise(ue=>{function Ue(){if(le.forEach(function(We){let ke=Ge.get(We).currentProgram;(ke===void 0||ke.isReady())&&le.delete(We)}),le.size===0){ue(T);return}setTimeout(Ue,10)}be.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Zo=null;function uf(T){Zo&&Zo(T)}function Cl(){Pi.stop()}function Il(){Pi.start()}let Pi=new Ah;Pi.setAnimationLoop(uf),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(T){Zo=T,Se.setAnimationLoop(T),T===null?Pi.stop():Pi.start()},Se.addEventListener("sessionstart",Cl),Se.addEventListener("sessionend",Il),this.render=function(T,ne){if(ne!==void 0&&ne.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;$!==null&&$.renderStart(T,ne);let fe=Se.enabled===!0&&Se.isPresenting===!0,le=P!==null&&(E===null||fe)&&P.begin(A,E);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),ne.parent===null&&ne.matrixWorldAutoUpdate===!0&&ne.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(ne),ne=Se.getCamera()),T.isScene===!0&&T.onBeforeRender(A,T,ne,E),w=he.get(T,y.length),w.init(ne),w.state.textureUnits=K.getTextureUnits(),y.push(w),Me.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),ne.isArrayCamera?re.setFromArrayCamera(ne):oe.setFromProjectionMatrix(Me,Mn,ne.reversedDepth),xe=this.localClippingEnabled,W=de.init(this.clippingPlanes,xe),C=ve.get(T,f.length),C.init(),f.push(C),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let We=A.xr.getDepthSensingMesh();We!==null&&Ko(We,ne,-1/0,A.sortObjects)}Ko(T,ne,0,A.sortObjects),C.finish(),$!==null&&$.updateLights(w.state.lightsArray),A.sortObjects===!0&&C.sort(Z,X),Ce=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Ce&&Pe.addToRenderList(C,T),this.info.autoReset===!0&&this.info.reset(),W===!0&&de.beginShadows();let ue=w.state.shadowsArray;if(Te.render(ue,T,ne),W===!0&&de.endShadows(),(le&&P.hasRenderPass())===!1){let We=C.opaque,Fe=C.transmissive;if(w.setupLights(),ne.isArrayCamera){let ke=ne.cameras;if(Fe.length>0)for(let Je=0,nt=ke.length;Je<nt;Je++){let ut=ke[Je];Ll(We,Fe,T,ut)}Ce&&Pe.render(T);for(let Je=0,nt=ke.length;Je<nt;Je++){let ut=ke[Je];Pl(C,T,ut,ut.viewport)}}else Fe.length>0&&Ll(We,Fe,T,ne),Ce&&Pe.render(T),Pl(C,T,ne)}E!==null&&O===0&&(K.updateMultisampleRenderTarget(E),K.updateRenderTargetMipmap(E)),le&&P.end(A),T.isScene===!0&&T.onAfterRender(A,T,ne),De.resetDefaultState(),N=-1,U=null,y.pop(),y.length>0?(w=y[y.length-1],K.setTextureUnits(w.state.textureUnits),W===!0&&de.setGlobalState(A.clippingPlanes,w.state.camera)):w=null,f.pop(),f.length>0?C=f[f.length-1]:C=null,$!==null&&$.renderEnd()};function Ko(T,ne,fe,le){if(T.visible===!1)return;if(T.layers.test(ne.layers)){if(T.isGroup)fe=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(ne);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let We=ne.isArrayCamera?re:oe;if(!T.frustumCulled||T.intersectsFrustum(We)){le&&He.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Me);let Fe=ae.update(T),ke=T.material;ke.visible&&C.push(T,Fe,ke,fe,He.z,null,ne)}}else if(T.isMesh||T.isLine||T.isPoints){let We=ne.isArrayCamera?re:oe;if(!T.frustumCulled||T.intersectsFrustum(We)){let Fe=ae.update(T),ke=T.material;if(le&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),He.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),He.copy(Fe.boundingSphere.center)),He.applyMatrix4(T.matrixWorld).applyMatrix4(Me)),Array.isArray(ke)){let Je=Fe.groups;for(let nt=0,ut=Je.length;nt<ut;nt++){let Ze=Je[nt],ct=ke[Ze.materialIndex];ct&&ct.visible&&C.push(T,Fe,ct,fe,He.z,Ze,ne)}}else ke.visible&&C.push(T,Fe,ke,fe,He.z,null,ne)}}}let Ue=T.children;for(let We=0,Fe=Ue.length;We<Fe;We++)Ko(Ue[We],ne,fe,le)}function Pl(T,ne,fe,le){let{opaque:ue,transmissive:Ue,transparent:We}=T;w.setupLightsView(fe),W===!0&&de.setGlobalState(A.clippingPlanes,fe),le&&_e.viewport(J.copy(le)),ue.length>0&&Ir(ue,ne,fe),Ue.length>0&&Ir(Ue,ne,fe),We.length>0&&Ir(We,ne,fe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Ll(T,ne,fe,le){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[le.id]===void 0){let Ze=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[le.id]=new un(1,1,{generateMipmaps:!0,type:Ze?gn:Kt,minFilter:ui,samples:Math.max(4,Le.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let Ue=w.state.transmissionRenderTarget[le.id],We=le.viewport||J;Ue.setSize(We.z*A.transmissionResolutionScale,We.w*A.transmissionResolutionScale);let Fe=A.getRenderTarget(),ke=A.getActiveCubeFace(),Je=A.getActiveMipmapLevel();A.setRenderTarget(Ue),A.getClearColor(L),D=A.getClearAlpha(),D<1&&A.setClearColor(16777215,.5),A.clear(),Ce&&Pe.render(fe);let nt=A.toneMapping;A.toneMapping=Xn;let ut=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),w.setupLightsView(le),W===!0&&de.setGlobalState(A.clippingPlanes,le),Ir(T,fe,le),K.updateMultisampleRenderTarget(Ue),K.updateRenderTargetMipmap(Ue),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let ct=0,Ut=ne.length;ct<Ut;ct++){let At=ne[ct],{object:bt,geometry:Qt,material:Xe,group:cn}=At;if(Xe.side===Ht&&bt.layers.test(le.layers)){let gt=Xe.side;Xe.side=kt,Xe.needsUpdate=!0,Dl(bt,fe,le,Qt,Xe,cn),Xe.side=gt,Xe.needsUpdate=!0,Ze=!0}}Ze===!0&&(K.updateMultisampleRenderTarget(Ue),K.updateRenderTargetMipmap(Ue))}A.setRenderTarget(Fe,ke,Je),A.setClearColor(L,D),ut!==void 0&&(le.viewport=ut),A.toneMapping=nt}function Ir(T,ne,fe){let le=ne.isScene===!0?ne.overrideMaterial:null;for(let ue=0,Ue=T.length;ue<Ue;ue++){let We=T[ue],{object:Fe,geometry:ke,group:Je}=We,nt=We.material;nt.allowOverride===!0&&le!==null&&(nt=le),Fe.layers.test(fe.layers)&&Dl(Fe,ne,fe,ke,nt,Je)}}function Dl(T,ne,fe,le,ue,Ue){$!==null&&ue.isNodeMaterial&&$.setObject(T,ue),T.onBeforeRender(A,ne,fe,le,ue,Ue),T.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ue.onBeforeRender(A,ne,fe,le,T,Ue),ue.transparent===!0&&ue.side===Ht&&ue.forceSinglePass===!1?(ue.side=kt,ue.needsUpdate=!0,A.renderBufferDirect(fe,ne,le,ue,T,Ue),ue.side=Ei,ue.needsUpdate=!0,A.renderBufferDirect(fe,ne,le,ue,T,Ue),ue.side=Ht):A.renderBufferDirect(fe,ne,le,ue,T,Ue),T.onAfterRender(A,ne,fe,le,ue,Ue)}function Nl(T){let ne=0;for(let fe of T)fe.texture!==null&&ne++;return ne}function Os(T,ne,fe){ne.isScene!==!0&&(ne=Ae);let le=Ge.get(T),ue=w.state.lights,Ue=w.state.shadowsArray,We=ue.state.version,Fe=ce.getParameters(T,ue.state,Ue,ne,fe,w.state.lightProbeGridArray),ke=ce.getProgramCacheKey(Fe),Je=le.programs;le.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?ne.environment:null,le.fog=ne.fog;let nt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;le.envMap=_.get(T.envMap||le.environment,nt),le.envMapRotation=le.environment!==null&&T.envMap===null?ne.environmentRotation:T.envMapRotation,Je===void 0&&(T.addEventListener("dispose",st),Je=new Map,le.programs=Je,le.programVariants=new Map);let ut=Je.get(ke);if(ut!==void 0){if(le.currentProgram===ut&&le.lightsStateVersion===We)return Fl(T,Fe),ut}else Fe.uniforms=ce.getUniforms(T),$!==null&&T.isNodeMaterial&&$.build(T,fe,Fe),T.onBeforeCompile(Fe,A),ut=ce.acquireProgram(Fe,ke),Je.set(ke,ut),le.uniforms=Fe.uniforms;let Ze=le.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ze.clippingPlanes=de.uniform),Fl(T,Fe),le.needsLights=pf(T),le.lightsStateVersion=We,le.needsLights&&(Ze.ambientLightColor.value=ue.state.ambient,Ze.sunLights.value=ue.state.sun,Ze.sunLightShadows.value=ue.state.sunShadow,Ze.directionalLights.value=ue.state.directional,Ze.directionalLightShadows.value=ue.state.directionalShadow,Ze.spotLights.value=ue.state.spot,Ze.spotLightShadows.value=ue.state.spotShadow,Ze.rectAreaLights.value=ue.state.rectArea,Ze.ltc_1.value=ue.state.rectAreaLTC1,Ze.ltc_2.value=ue.state.rectAreaLTC2,Ze.pointLights.value=ue.state.point,Ze.pointLightShadows.value=ue.state.pointShadow,Ze.hemisphereLights.value=ue.state.hemi,Ze.sunShadowMatrix.value=ue.state.sunShadowMatrix,Ze.sunShadowCascade.value=ue.state.sunShadowCascade,Ze.directionalShadowMatrix.value=ue.state.directionalShadowMatrix,Ze.spotLightMatrix.value=ue.state.spotLightMatrix,Ze.spotLightMap.value=ue.state.spotLightMap,Ze.pointShadowMatrix.value=ue.state.pointShadowMatrix),le.numLightProbeGrids=Nl(w.state.lightProbeGridArray),le.currentProgram=ut,le.uniformsList=null,ut}function hf(T,ne,fe,le,ue){let Ue=Ge.get(T),We=Ue.currentProgram.id+","+le+","+ue,Fe=Ue.programVariants.get(We);return Fe===void 0?(Fe=Os(T,ne,fe),Ue.programVariants.set(We,Fe)):(Ue.currentProgram=Fe,Ue.uniformsList=null,Ue.outputColorSpace=le,Ue.toneMapping=ue),Fe}function Ul(T){if(T.uniformsList===null){let ne=T.currentProgram.getUniforms();T.uniformsList=Rs.seqWithValue(ne.seq,T.uniforms)}return T.uniformsList}function Fl(T,ne){let fe=Ge.get(T);fe.outputColorSpace=ne.outputColorSpace,fe.batching=ne.batching,fe.batchingColor=ne.batchingColor,fe.instancing=ne.instancing,fe.instancingColor=ne.instancingColor,fe.instancingMorph=ne.instancingMorph,fe.skinning=ne.skinning,fe.morphTargets=ne.morphTargets,fe.morphNormals=ne.morphNormals,fe.morphColors=ne.morphColors,fe.morphTargetsCount=ne.morphTargetsCount,fe.numClippingPlanes=ne.numClippingPlanes,fe.numIntersection=ne.numClipIntersection,fe.vertexAlphas=ne.vertexAlphas,fe.vertexTangents=ne.vertexTangents,fe.toneMapping=ne.toneMapping}function ff(T,ne,fe,le,ue){ne.isScene!==!0&&(ne=Ae),K.resetTextureUnits();let Ue=ne.fog,We=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?ne.environment:null,Fe=E===null?A.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ht.workingColorSpace,ke=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,Je=_.get(le.envMap||We,ke),nt=le.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,ut=!!fe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ze=!!fe.morphAttributes.position,ct=!!fe.morphAttributes.normal,Ut=!!fe.morphAttributes.color,At=Xn;le.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(At=A.toneMapping);let bt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Qt=bt!==void 0?bt.length:0,Xe=Ge.get(le),cn=w.state.lights;if(W===!0&&(xe===!0||T!==U)){let Tt=T===U&&le.id===N;de.setState(le,T,Tt)}let gt=!1,Li=!1;le.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==cn.state.version||ue.isBatchedMesh&&Xe.batching===!1||!ue.isBatchedMesh&&Xe.batching===!0||ue.isBatchedMesh&&Xe.batchingColor===!0&&ue._colorsTexture===null||ue.isBatchedMesh&&Xe.batchingColor===!1&&ue._colorsTexture!==null||ue.isInstancedMesh&&Xe.instancing===!1||!ue.isInstancedMesh&&Xe.instancing===!0||ue.isSkinnedMesh&&Xe.skinning===!1||!ue.isSkinnedMesh&&Xe.skinning===!0||ue.isInstancedMesh&&Xe.instancingColor===!0&&ue.instanceColor===null||ue.isInstancedMesh&&Xe.instancingColor===!1&&ue.instanceColor!==null||ue.isInstancedMesh&&Xe.instancingMorph===!0&&ue.morphTexture===null||ue.isInstancedMesh&&Xe.instancingMorph===!1&&ue.morphTexture!==null||Xe.envMap!==Je||le.fog===!0&&Xe.fog!==Ue||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==de.numPlanes||Xe.numIntersection!==de.numIntersection)||Xe.vertexAlphas!==nt||Xe.vertexTangents!==ut||Xe.morphTargets!==Ze||Xe.morphNormals!==ct||Xe.morphColors!==Ut||Xe.morphTargetsCount!==Qt||Xe.numLightProbeGrids!==Nl(w.state.lightProbeGridArray)?gt=!0:(Xe.outputColorSpace!==Fe||Xe.toneMapping!==At)&&(Li=!0):(gt=!0,Xe.__version=le.version);let jt=Xe.currentProgram;(gt===!0||Li===!0)&&(jt=Li===!0?hf(le,ne,ue,Fe,At):Os(le,ne,ue),$&&le.isNodeMaterial&&$.onUpdateProgram(le,jt,Xe));let Pr=!1,pi=!1,Di=!1,mt=jt.getUniforms(),qt=Xe.uniforms;if(_e.useProgram(jt.program)&&(Pr=!0,pi=!0,Di=!0),le.id!==N&&(N=le.id,pi=!0),Pr||U!==T){_e.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),mt.setValue(te,"projectionMatrix",T.projectionMatrix),mt.setValue(te,"viewMatrix",T.matrixWorldInverse);let Vt=mt.map.cameraPosition;Vt!==void 0&&Vt.setValue(te,we.setFromMatrixPosition(T.matrixWorld)),Le.logarithmicDepthBuffer&&mt.setValue(te,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&mt.setValue(te,"isOrthographic",T.isOrthographicCamera===!0),U!==T&&(U=T,pi=!0,Di=!0)}if(Xe.needsLights&&(cn.state.sunShadowMap.length>0&&mt.setValue(te,"sunShadowMap",cn.state.sunShadowMap,K),cn.state.directionalShadowMap.length>0&&mt.setValue(te,"directionalShadowMap",cn.state.directionalShadowMap,K),cn.state.spotShadowMap.length>0&&mt.setValue(te,"spotShadowMap",cn.state.spotShadowMap,K),cn.state.pointShadowMap.length>0&&mt.setValue(te,"pointShadowMap",cn.state.pointShadowMap,K)),ue.isSkinnedMesh){mt.setOptional(te,ue,"bindMatrix"),mt.setOptional(te,ue,"bindMatrixInverse");let Tt=ue.skeleton;Tt&&(Tt.boneTexture===null&&Tt.computeBoneTexture(),mt.setValue(te,"boneTexture",Tt.boneTexture,K))}ue.isBatchedMesh&&(mt.setOptional(te,ue,"batchingTexture"),mt.setValue(te,"batchingTexture",ue._matricesTexture,K),mt.setOptional(te,ue,"batchingIdTexture"),mt.setValue(te,"batchingIdTexture",ue._indirectTexture,K),mt.setOptional(te,ue,"batchingColorTexture"),ue._colorsTexture!==null&&mt.setValue(te,"batchingColorTexture",ue._colorsTexture,K));let En=fe.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&V.update(ue,fe,jt),(pi||Xe.receiveShadow!==ue.receiveShadow)&&(Xe.receiveShadow=ue.receiveShadow,mt.setValue(te,"receiveShadow",ue.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&ne.environment!==null&&(qt.envMapIntensity.value=ne.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=ax()),pi){if(mt.setValue(te,"toneMappingExposure",A.toneMappingExposure),Xe.needsLights&&df(qt,Di),Ue&&le.fog===!0&&ge.refreshFogUniforms(qt,Ue),ge.refreshMaterialUniforms(qt,le,G,I,w.state.transmissionRenderTarget[T.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Tt=S,Vt=0;for(let Un of w.state.lightProbeGridArray)Un.texture!==null&&(Tt.textures[Vt]=Un.texture,Tt.min[Vt]=Un.boundingBox.min,Tt.max[Vt]=Un.boundingBox.max,Tt.resolution[Vt]=Un.resolution,Tt.intensity[Vt]=Un.intensity,Vt++);for(let Un in Tt)Tt[Un].length=Vt;qt.probesSH.value=Tt.textures,qt.probesMin.value=Tt.min,qt.probesMax.value=Tt.max,qt.probesResolution.value=Tt.resolution,qt.probesIntensity.value=Tt.intensity}Rs.upload(te,Ul(Xe),qt,K)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Rs.upload(te,Ul(Xe),qt,K),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&mt.setValue(te,"center",ue.center),mt.setValue(te,"modelViewMatrix",ue.modelViewMatrix),mt.setValue(te,"normalMatrix",ue.normalMatrix),mt.setValue(te,"modelMatrix",ue.matrixWorld),le.uniformsGroups!==void 0){let Tt=le.uniformsGroups;for(let Vt=0,Un=Tt.length;Vt<Un;Vt++){let Ol=Tt[Vt];Ne.update(Ol,jt),Ne.bind(Ol,jt)}}return jt}function df(T,ne){T.ambientLightColor.needsUpdate=ne,T.sunLights.needsUpdate=ne,T.sunLightShadows.needsUpdate=ne,T.directionalLights.needsUpdate=ne,T.directionalLightShadows.needsUpdate=ne,T.pointLights.needsUpdate=ne,T.pointLightShadows.needsUpdate=ne,T.spotLights.needsUpdate=ne,T.spotLightShadows.needsUpdate=ne,T.rectAreaLights.needsUpdate=ne,T.hemisphereLights.needsUpdate=ne}function pf(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(T,ne,fe){let le=Ge.get(T);le.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),Ge.get(T.texture).__webglTexture=ne,Ge.get(T.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:fe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,ne){let fe=Ge.get(T);fe.__webglFramebuffer=ne,fe.__useDefaultFramebuffer=ne===void 0},this.setRenderTarget=function(T,ne=0,fe=0){E=T,F=ne,O=fe;let le=null,ue=!1,Ue=!1;if(T){let Fe=Ge.get(T);if(Fe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(te.FRAMEBUFFER,Fe.__webglFramebuffer),J.copy(T.viewport),k.copy(T.scissor),ie=T.scissorTest,_e.viewport(J),_e.scissor(k),_e.setScissorTest(ie),N=-1;return}else if(Fe.__webglFramebuffer===void 0)K.setupRenderTarget(T);else if(Fe.__hasExternalTextures)K.rebindTextures(T,Ge.get(T.texture).__webglTexture,Ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let nt=T.depthTexture;if(Fe.__boundDepthTexture!==nt){if(nt!==null&&Ge.has(nt)&&(T.width!==nt.image.width||T.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");K.setupDepthRenderbuffer(T)}}let ke=T.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Ue=!0);let Je=Ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Je[ne])?le=Je[ne][fe]:le=Je[ne],ue=!0):T.samples>0&&K.useMultisampledRTT(T)===!1?le=Ge.get(T).__webglMultisampledFramebuffer:Array.isArray(Je)?le=Je[fe]:le=Je,J.copy(T.viewport),k.copy(T.scissor),ie=T.scissorTest}else J.copy(ee).multiplyScalar(G).round(),k.copy(se).multiplyScalar(G).round(),ie=me;if(fe!==0&&(le=H),_e.bindFramebuffer(te.FRAMEBUFFER,le)&&_e.drawBuffers(T,le),_e.viewport(J),_e.scissor(k),_e.setScissorTest(ie),ue){let Fe=Ge.get(T.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Fe.__webglTexture,fe)}else if(Ue){let Fe=ne;for(let ke=0;ke<T.textures.length;ke++){let Je=Ge.get(T.textures[ke]);te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0+ke,Je.__webglTexture,fe,Fe)}}else if(T!==null&&fe!==0){let Fe=Ge.get(T.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,Fe.__webglTexture,fe)}N=-1};function Bl(T){let ne=Ge.get(T);return(ne.__readFormat!==T.format||ne.__readType!==T.type)&&(ne.__readFormat=T.format,ne.__readType=T.type,ne.__formatReadable=Le.textureFormatReadable(T.format),ne.__typeReadable=Le.textureTypeReadable(T.type)),ne}this.readRenderTargetPixels=function(T,ne,fe,le,ue,Ue,We,Fe=0){if(!(T&&T.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke){let Je=_e.getBoundFramebuffer(te.READ_FRAMEBUFFER);_e.bindFramebuffer(te.READ_FRAMEBUFFER,ke);try{let nt=T.textures[Fe],ut=nt.format,Ze=nt.type;T.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Fe);let ct=Bl(nt);if(ct.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ct.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ne>=0&&ne<=T.width-le&&fe>=0&&fe<=T.height-ue&&te.readPixels(ne,fe,le,ue,Re.convert(ut),Re.convert(Ze),Ue)}finally{_e.bindFramebuffer(te.READ_FRAMEBUFFER,Je)}}},this.readRenderTargetPixelsAsync=async function(T,ne,fe,le,ue,Ue,We,Fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&We!==void 0&&(ke=ke[We]),Array.isArray(ke)&&(ke=ke[0]),ke)if(ne>=0&&ne<=T.width-le&&fe>=0&&fe<=T.height-ue){let Je=_e.getBoundFramebuffer(te.READ_FRAMEBUFFER);_e.bindFramebuffer(te.READ_FRAMEBUFFER,ke);let nt=T.textures[Fe],ut=nt.format,Ze=nt.type;T.textures.length>1&&te.readBuffer(te.COLOR_ATTACHMENT0+Fe);let ct=Bl(nt);if(ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,Ut),te.bufferData(te.PIXEL_PACK_BUFFER,Ue.byteLength,te.STREAM_READ),te.readPixels(ne,fe,le,ue,Re.convert(ut),Re.convert(Ze),0),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(te.READ_FRAMEBUFFER,Je);let At=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await Qu(te,At,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,Ut),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,Ue),te.bindBuffer(te.PIXEL_PACK_BUFFER,null),te.deleteBuffer(Ut),te.deleteSync(At),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,ne=null,fe=0){let le=Math.pow(2,-fe),ue=Math.floor(T.image.width*le),Ue=Math.floor(T.image.height*le),We=ne!==null?ne.x:0,Fe=ne!==null?ne.y:0;K.setTexture2D(T,0),_e.activeTexture(te.TEXTURE0),te.copyTexSubImage2D(te.TEXTURE_2D,fe,0,0,We,Fe,ue,Ue),_e.unbindTexture()},this.copyTextureToTexture=function(T,ne,fe=null,le=null,ue=0,Ue=0){let We,Fe,ke,Je,nt,ut,Ze,ct,Ut,At=T.isCompressedTexture?T.mipmaps[Ue]:T.image;if(fe!==null)We=fe.max.x-fe.min.x,Fe=fe.max.y-fe.min.y,ke=fe.isBox3?fe.max.z-fe.min.z:1,Je=fe.min.x,nt=fe.min.y,ut=fe.isBox3?fe.min.z:0;else{let mt=Math.pow(2,-ue);We=Math.floor(T.width*mt),Fe=Math.floor(T.height*mt),T.isDataArrayTexture?ke=At.depth:T.isData3DTexture?ke=Math.floor(At.depth*mt):ke=1,Je=0,nt=0,ut=0}le!==null?(Ze=le.x,ct=le.y,Ut=le.z):(Ze=0,ct=0,Ut=0);let bt=Re.convert(ne.format),Qt=Re.convert(ne.type),Xe;ne.isData3DTexture?(K.setTexture3D(ne,0),Xe=te.TEXTURE_3D):ne.isDataArrayTexture||ne.isCompressedArrayTexture?(K.setTexture2DArray(ne,0),Xe=te.TEXTURE_2D_ARRAY):(K.setTexture2D(ne,0),Xe=te.TEXTURE_2D),_e.activeTexture(te.TEXTURE0),_e.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,ne.flipY),_e.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ne.premultiplyAlpha),_e.pixelStorei(te.UNPACK_ALIGNMENT,ne.unpackAlignment);let cn=_e.getParameter(te.UNPACK_ROW_LENGTH),gt=_e.getParameter(te.UNPACK_IMAGE_HEIGHT),Li=_e.getParameter(te.UNPACK_SKIP_PIXELS),jt=_e.getParameter(te.UNPACK_SKIP_ROWS),Pr=_e.getParameter(te.UNPACK_SKIP_IMAGES);_e.pixelStorei(te.UNPACK_ROW_LENGTH,At.width),_e.pixelStorei(te.UNPACK_IMAGE_HEIGHT,At.height),_e.pixelStorei(te.UNPACK_SKIP_PIXELS,Je),_e.pixelStorei(te.UNPACK_SKIP_ROWS,nt),_e.pixelStorei(te.UNPACK_SKIP_IMAGES,ut);let pi=T.isDataArrayTexture||T.isData3DTexture,Di=ne.isDataArrayTexture||ne.isData3DTexture;if(T.isDepthTexture){let mt=Ge.get(T),qt=Ge.get(ne),En=Ge.get(mt.__renderTarget),Tt=Ge.get(qt.__renderTarget);_e.bindFramebuffer(te.READ_FRAMEBUFFER,En.__webglFramebuffer),_e.bindFramebuffer(te.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Vt=0;Vt<ke;Vt++)pi&&(te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Ge.get(T).__webglTexture,ue,ut+Vt),te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,Ge.get(ne).__webglTexture,Ue,Ut+Vt)),te.blitFramebuffer(Je,nt,Je+We,nt+Fe,Ze,ct,Ze+We,ct+Fe,te.DEPTH_BUFFER_BIT,te.NEAREST);_e.bindFramebuffer(te.READ_FRAMEBUFFER,null),_e.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else if(ue!==0||T.isRenderTargetTexture||Ge.has(T)){let mt=Ge.get(T),qt=Ge.get(ne);_e.bindFramebuffer(te.READ_FRAMEBUFFER,Q),_e.bindFramebuffer(te.DRAW_FRAMEBUFFER,B);for(let En=0;En<ke;En++)pi?te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,mt.__webglTexture,ue,ut+En):te.framebufferTexture2D(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,mt.__webglTexture,ue),Di?te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,qt.__webglTexture,Ue,Ut+En):te.framebufferTexture2D(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_2D,qt.__webglTexture,Ue),ue!==0?te.blitFramebuffer(Je,nt,Je+We,nt+Fe,Ze,ct,Ze+We,ct+Fe,te.COLOR_BUFFER_BIT,te.NEAREST):Di?te.copyTexSubImage3D(Xe,Ue,Ze,ct,Ut+En,Je,nt,We,Fe):te.copyTexSubImage2D(Xe,Ue,Ze,ct,Je,nt,We,Fe);_e.bindFramebuffer(te.READ_FRAMEBUFFER,null),_e.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else Di?T.isDataTexture||T.isData3DTexture?te.texSubImage3D(Xe,Ue,Ze,ct,Ut,We,Fe,ke,bt,Qt,At.data):ne.isCompressedArrayTexture?te.compressedTexSubImage3D(Xe,Ue,Ze,ct,Ut,At.width,At.height,ke,bt,At.data):te.texSubImage3D(Xe,Ue,Ze,ct,Ut,We,Fe,ke,bt,Qt,At):T.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,Ue,Ze,ct,We,Fe,bt,Qt,At.data):T.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,Ue,Ze,ct,At.width,At.height,bt,At.data):te.texSubImage2D(te.TEXTURE_2D,Ue,Ze,ct,We,Fe,bt,Qt,At);_e.pixelStorei(te.UNPACK_ROW_LENGTH,cn),_e.pixelStorei(te.UNPACK_IMAGE_HEIGHT,gt),_e.pixelStorei(te.UNPACK_SKIP_PIXELS,Li),_e.pixelStorei(te.UNPACK_SKIP_ROWS,jt),_e.pixelStorei(te.UNPACK_SKIP_IMAGES,Pr),Ue===0&&ne.generateMipmaps===!0&&ne.mipmapsAutoUpdate===!0&&te.generateMipmap(Xe),_e.unbindTexture()},this.initRenderTarget=function(T){Ge.get(T).__webglFramebuffer===void 0&&K.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?K.setTextureCube(T,0):T.isData3DTexture?K.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?K.setTexture2DArray(T,0):K.setTexture2D(T,0),_e.unbindTexture()},this.resetState=function(){F=0,O=0,E=null,_e.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var xl=2560,vl=896,Ps=32,Bo=8,ox=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
vec2 sph(vec3 o,vec3 d,float r){float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c;if(h<0.)return vec2(1e9,-1e9);h=sqrt(h);return vec2(-b-h,-b+h);}
// epaisseur d'air traversee vers une direction (formule de Chapman approchee)
vec2 ep(vec3 p,vec3 d){float h=length(p)-RT,c=dot(normalize(p),d);vec2 K=vec2(8.,1.2);vec2 x=vec2(RT+h)/K;vec2 q=sqrt(1.5708*x);vec2 k=q/((q-1.)*max(c,0.)+1.);if(c<0.)k=q*(1.+ -c*6.);return K*exp(-max(h,0.)/K)*k;}
vec3 tr(vec2 o){return exp(-(BR*o.x*1.+vec3(.00065,.00188,.00008)*o.x*.9+BM*1.11*o.y*uBr));}
vec3 air(vec3 d,vec3 s,float mx,out vec3 T){vec3 p=vec3(0.,RT+.03,0.);float t=min(sph(p,d,RA).y,mx),c=dot(d,s);vec3 R=vec3(0.),M=vec3(0.);vec2 o=vec2(0.);float a=0.;const int N=18;
for(int i=0;i<N;i++){float b=t*pow(float(i+1)/float(N),2.),dt=b-a;vec3 x=p+d*(a+b)*.5;a=b;float h=length(x)-RT;vec2 e=exp(-max(h,0.)/vec2(8.,1.2))*dt;vec3 w=tr(o+e*.5+ep(x,s));R+=w*e.x;M+=w*e.y;o+=e;}T=tr(o);
float pr=.0597*(1.+c*c),g=.76,pm=.1194*((1.-g*g)*(1.+c*c))/((2.+g*g)*pow(1.+g*g-2.*g*c,1.5));vec3 ms=(R*BR*.055+M*BM*.05)*vec3(1.,1.,1.1);return 20.*(R*BR*pr+M*BM*pm*uBr+ms);}`,cx=`precision highp float;precision highp sampler3D;varying vec2 v;uniform sampler3D N;uniform sampler2D av;uniform vec3 s;uniform float t,gr,mel,uBr,couv;uniform vec2 dec;
${ox}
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function Fh(i,e,t){let n=await new Promise((A,z)=>{let $=new Image;$.onload=()=>A($),$.onerror=z,$.src=t}),s=96,r=document.createElement("canvas");r.width=n.width,r.height=n.height;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(n,0,0);let c=a.getImageData(0,0,r.width,r.height).data,o=new Uint8Array(s*s*s);for(let A=0;A<s;A++){let z=A%12*s,$=(A/12|0)*s;for(let H=0;H<s;H++)for(let Q=0;Q<s;Q++)o[A*s*s+H*s+Q]=c[(($+H)*r.width+z+Q)*4]}let l=new vs(o,s,s,s);l.format=Es,l.type=Kt,l.minFilter=l.magFilter=Ft,l.wrapS=l.wrapT=l.wrapR=Yt,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let A=new un(xl,vl,{type:gn,minFilter:Ft,magFilter:Ft,depthBuffer:!1,generateMipmaps:!1});return A.texture.wrapS=Yt,A.texture.wrapT=yn,A},d=u(),h=u(),p=u(),x=0,b=0,g=0,m=0,M=new Zt({depthTest:!1,depthWrite:!1,blending:ci,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:cx}),R=new ii,S=new Vi(-1,1,1,-1,0,1),C=new Ke(new It(2,2),M);C.frustumCulled=!1,R.add(C);let w=new Zt({side:kt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:p.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),f=new Ke(new Gt(500,64,32),w);f.frustumCulled=!1,f.renderOrder=10;function y(){let A=x%Ps,z=x/Ps|0,$=xl/Ps,H=vl/Bo,Q=i.getRenderTarget(),B=i.autoClear;if(i.autoClear=!1,p.scissorTest=!0,p.scissor.set(A*$,z*H,$,H),p.viewport.set(0,0,xl,vl),M.uniforms.av.value=h.texture,M.uniforms.t.value=m,M.uniforms.gr.value=b%8,M.uniforms.mel.value=b?.34:1,i.setRenderTarget(p),i.render(R,S),i.setRenderTarget(Q),i.autoClear=B,++x===Ps*Bo){x=0,b++;let F=d;return d=b>1?h:p,h=p,p=F,b===1&&(d=u()),m=g,w.uniforms.b.value=h.texture,w.uniforms.a.value=b>1?d.texture:h.texture,w.uniforms.f.value=0,!0}return w.uniforms.f.value=x/(Ps*Bo),!1}let P=null;return{voute:f,dome:w,m:M,carreau:y,get carte(){return h.texture},get cible(){return h},get cycles(){return b},avance(A){g+=A},temps(A){g=m=A},total:Ps*Bo}}var _l=4.627578119180662,lx=-1.25,yl={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},Bh=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${_l.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function Oh(i,e,t,n="clapot"){let s=await new Promise((M,R)=>{let S=new Image;S.onload=()=>M(S),S.onerror=R,S.src=i}),r=256,a=document.createElement("canvas");a.width=s.width,a.height=s.height;let c=a.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0);let o=new Uint8Array(r*r*4*24);for(let M=0;M<24;M++)o.set(c.getImageData(M%6*r,(M/6|0)*r,r,r).data,M*r*r*4);let l=new zi(o,r,r,24);l.format=xn,l.type=Kt,l.magFilter=Ft,l.minFilter=ui,l.generateMipmaps=!0,l.wrapS=l.wrapT=Yt,l.anisotropy=2,l.needsUpdate=!0;let u=150,d=130,h=[],p=[];for(let M=0;M<=d;M++)for(let R=0;R<=u;R++){let S=R/u*2-1,C=M/d;h.push(Math.sign(S)*(Math.abs(S)*34+Math.pow(Math.abs(S),5)*2400),0,-.02-C*42-Math.pow(C,5)*2600)}for(let M=0;M<d;M++)for(let R=0;R<u;R++){let S=M*(u+1)+R,C=S+u+1;p.push(S,S+1,C,C,S+1,C+1)}let x=new ft;x.setAttribute("position",new je(new Float32Array(h),3)),x.setIndex(p);let b=new Zt({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new Y},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Ve},clair:{value:new Ve},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0}},vertexShader:`${Bh}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${lx.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${Bh}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat;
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
 vec2 S=a.xy*wi.x+b.xy*wi.y+c.xy*wi.z;if(bat>.5&&w.z>-9.&&w.x>-12.&&D<45.){float ge=smoothstep(-12.,2.,w.x)*smoothstep(-9.,-1.2,w.z);vec3 e=va(p*vec2(1.,1.35),2.3,.0021,.35,.937,.13);S+=(e.xy*1.25+c.xy*2.6*wi.z)*ge*exp(-fw*9.);}vec3 vv=${(_l*_l).toFixed(4)}*vec3(am.x*am.x,am.y*am.y*.0527,am.z*am.z*12.9);float al=sqrt(.0030+2.*dot(vv,1.-wi*wi)),per=1.-wi.x;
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),g=M=>{let R=yl[M],S=b.uniforms;S.am.value.set(...R.a),S.prof.value.setRGB(...R.prof),S.clair.value.setRGB(...R.clair);for(let C of["ecume","voir","bord","vit"])S[C].value=R[C]};g(n);let m=new Ke(x,b);return m.frustumCulled=!1,m.renderOrder=1,{mer:m,m:b,choix:g}}function Pt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},c=i[0].morphTargetsRelative,o=new ft;o.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let d=i[u],h=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(l,x,u),l+=x}}if(t){let u=0,d=[];for(let h=0;h<i.length;++h){let p=i[h].index;for(let x=0;x<p.count;++x)d.push(p.getX(x)+u);u+=i[h].attributes.position.count}o.setIndex(d)}for(let u in r){let d=zh(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let h=0;h<d;++h){let p=[];for(let b=0;b<a[u].length;++b)p.push(a[u][b][h]);let x=zh(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(x)}}}return o}function zh(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?hn:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),c=new je(a,t,n),o=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let d=o/t;for(let h=0,p=u.count;h<p;h++)for(let x=0;x<t;x++){let b=u.getComponent(h,x);c.setComponent(h+d,x,b)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(c.gpuType=s),c}var ux=new Float64Array(1),O1=new Int32Array(ux.buffer);var Gh={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},Ls=-1.15,Ml=8.1,Ee=Ls-Ml,kh=-1.25,bn=5.2,Sl=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),hx=i=>bn+2.9*(1-Sl(-2.2,1.2,i))+.5*(1-Sl(-12,-3,i)),br=i=>{let e=Math.max(0,(i-kh)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function Zi(i,e){let t=Math.min(1,Math.max(0,(e-kh)/9)),n=21-9*t,s=Math.min(1,Math.max(0,(i-br(e))/n)),r=1.55+1.25*t,a=Ml*(1-Math.pow(1-s,r));a=Math.sqrt(a*a+.02);let c=Sl(60,74,i);return Math.min(Ml,a)*(1-c*(.34-.26*t))}var Vh=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(rt.lights_fragment_begin),hi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Vh).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},Oo=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",Vh).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function Hh(i,e,t={}){let n=new Jt,s=K=>new Promise((_,v)=>n.load("quai/"+K+".webp?v=1",q=>{q.colorSpace=Bt,q.anisotropy=Math.min(K.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),_(q)},0,v)),[r,a,c,o]=await Promise.all(["coque","coque_r","boite","boite_r"].map(s)),l=new Lt,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",d=t.cube,h={c1:{value:new Ve},c2:{value:new Ve},c3:{value:new Ve}},p=K=>{let _=Gh[K]||Gh.rouge;h.c1.value.set(_[0]),h.c2.value.set(_[1]),h.c3.value.set(_[2])};p(t.coque||"rouge");let x=96,b=16,g=[],m=[],M=[],R=K=>{let _=g.length/3;for(let v=0;v<=x;v++){let q=v/x,ae=q<.55?.24*q/.55:.24+.76*(q-.55)/.45;for(let ce=0;ce<=b;ce++){let ge=ce/b,ve=-2.4+(bn+2.4)*ge,he;he=br(ve)+(74-br(ve))*ae,ve=-2.4+(hx(he)+2.4)*ge,he=br(ve)+(74+.07*(ve-2)-br(ve))*ae,g.push(he,ve,Ee+K*Zi(he,ve)),m.push((he+12)/86,(ve+2.5)/11.5)}}for(let v=0;v<x;v++)for(let q=0;q<b;q++){let ae=_+v*(b+1)+q,ce=ae+b+1;K>0?M.push(ae,ce,ae+1,ae+1,ce,ce+1):M.push(ae,ae+1,ce,ae+1,ce+1,ce)}};R(1),R(-1);{let K=g.length/3;for(let _=0;_<=b;_++){let v=-2.4+(bn+2.4)*_/b,q=74+.07*(v-2),ae=Zi(74,v);for(let ce of[1,-1])g.push(q,v,Ee+ce*ae),m.push((60+ce*ae)/86,(v+2.5)/11.5)}for(let _=0;_<b;_++){let v=K+_*2;M.push(v,v+1,v+2,v+2,v+1,v+3)}}let S=new ft;S.setAttribute("position",new je(new Float32Array(g),3)),S.setAttribute("uv",new je(new Float32Array(m),2)),S.setIndex(M),S.computeVertexNormals();let C=new xt({map:r,normalMap:a,normalScale:new Oe(.3,.3),roughness:.5,side:Ht});C.onBeforeCompile=K=>{Object.assign(K.uniforms,h),K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),hi(K,d)};let w=new Ke(S,C);l.add(w);let f=[],y=[],P=new Ve,A=(K,_)=>{let v=K.attributes.position.count,q=new Float32Array(v*3);P.set(_);for(let ae=0;ae<v;ae++)q.set([P.r,P.g,P.b],ae*3);return K.setAttribute("color",new je(q,3)),K.deleteAttribute("uv"),K.index?K.toNonIndexed():K},z=(K,_,v,q,ae,ce,ge,ve=f)=>{let he=new Nt(_-K,q-v,ce-ae);he.translate((K+_)/2,(v+q)/2,(ae+ce)/2),ve.push(A(he,ge))},$=new zt,H=new Y(0,1,0),Q=(K,_,v,q,ae=6)=>{let ce=new Y(...K),ge=new Y(..._).sub(ce),ve=ge.length(),he=new pt(v,v,ve,ae,1);he.applyQuaternion($.setFromUnitVectors(H,ge.normalize())),he.translate((K[0]+_[0])/2,(K[1]+_[1])/2,(K[2]+_[2])/2),f.push(A(he,q))},B="#d9d4c6",F="#5c6266",O="#5a2c22",E="#17191b",N="#c08a1e",U=(K,_,v=B,q=1.5,ae=1.05)=>{for(let ce=0;ce<K.length-1;ce++){let[ge,ve]=K[ce],[he,de]=K[ce+1],Te=Math.hypot(he-ge,de-ve),Pe=Math.max(1,Math.round(Te/q));for(let V=0;V<=Pe;V++){let pe=ge+(he-ge)*V/Pe,ye=ve+(de-ve)*V/Pe;Q([pe,_,ye],[pe,_+ae,ye],.022,v,4)}for(let V of[.38,.72,1.05])Q([ge,_+V*ae,ve],[he,_+V*ae,de],V>1?.026:.016,v,4)}};{let K=[],_=[],v=(ae,ce,ge,ve,he)=>{let de=K.length/3;for(let Te=0;Te<=ve;Te++){let Pe=ae+(ce-ae)*Te/ve,V=Zi(Pe,ge)-.05;K.push(Pe,ge,Ee+V,Pe,ge,Ee-V)}for(let Te=0;Te<ve;Te++){let Pe=de+Te*2;_.push(Pe,Pe+2,Pe+1,Pe+1,Pe+2,Pe+3)}};v(-11.1,-2.3,7,26),v(-2.6,74,bn,44);let q=new ft;q.setAttribute("position",new je(new Float32Array(K),3)),q.setIndex(_),q.computeVertexNormals(),f.push(A(q.toNonIndexed(),O))}z(-2.4,-2.25,bn,7.02,Ee-Zi(-2.45,5.2)+.12,Ee+Zi(-2.45,5.2)-.12,B),z(2.4,55.2,bn,6.5,Ee-6.4,Ee+6.4,"#3c4246");let J=[2.9,16,29.1,42.2],k=12.19,ie=2.59;for(let K of J){for(let _ of[K+.15,K+k-.15])for(let v of[1,-1])z(_-.16,_+.16,bn,6.6,Ee+v*7.35-.16,Ee+v*7.35+.16,F),Q([_,bn,Ee+v*6.5],[_,6.5,Ee+v*7.3],.05,F,4);z(K,K+k,6.48,6.6,Ee-7.5,Ee+7.5,F)}for(let K of[15.1,28.2,41.3]){for(let _=0;_<=6;_++)z(K+.38,K+.52,bn,11.6,Ee-7.5+_*2.5-.07,Ee-7.5+_*2.5+.07,F);for(let _ of[6.6,9.1,11.6])z(K+.12,K+.78,_-.08,_,Ee-7.6,Ee+7.6,F);U([[K+.45,Ee+7.6],[K+.45,Ee-7.6]],11.6,N,2.5)}U([[1.3,Ls-.12],[43.4,Ls-.12]],bn,B,1.55),U([[47.2,Ls-.12],[62,Ls-.14],[73.6,Ee+7.2],[73.9,Ee-7.2]],bn,B,1.55);for(let K of[1,-1]){let _=new pt(.55,.55,1.2,18);_.rotateX(Math.PI/2),_.translate(-4.4,7.75,Ee+K*1.5),f.push(A(_,"#3c5a4a")),z(-5.1,-3.7,7,7.35,Ee+K*1.5-.75,Ee+K*1.5+.75,F);for(let v of[0,.55])Q([-7.6+v,7,Ee+K*2.2],[-7.6+v,7.55,Ee+K*2.2],.14,E,10)}Q([-6.3,7,Ee],[-6.3,15.5,Ee],.16,B,10),Q([-6.3,14.2,Ee-1],[-6.3,14.2,Ee+1],.05,B),z(-6.5,-6.1,15.4,15.75,Ee-.18,Ee+.18,E),Q([-6.3,13.5,Ee],[-2.5,7,Ee],.05,B);{let v=Ee+Zi(-5.6,5.55),q=new pt(.55,.6,.3,18);q.rotateX(Math.PI/2),q.rotateX(.42),q.rotateY(-.52),q.translate(-5.6,5.55,v-.02),f.push(A(q,"#2a2d30")),Q([-5.6,5.55+.25,v+.16],[-5.6-.05,5.55-.9,v-.16],.13,E,8),Q([-5.6-.75,5.55-.72,v-.24],[-5.6+.62,5.55-.85,v+.18],.17,E,8),Q([-5.6-.75,5.55-.72,v-.24],[-5.6-.85,5.55-.05,v-.08],.1,E,6),Q([-5.6+.62,5.55-.85,v+.18],[-5.6+.72,5.55-.15,v+.3],.1,E,6)}let L=56.2,D=65.4,j=7.1;[[5.2,j],[7.9,j],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([K,_],v)=>{z(L+(v>1?.5:0),D-v*.25,K,K+2.7,Ee-_,Ee+_,B),z(L-.35+(v>1?.5:0),D+.7-v*.25,K+2.6,K+2.74,Ee-_-.75,Ee+_+.75,"#b9b5a8"),v<4&&U([[D+.6-v*.25,Ee+_+.7],[L-.3+(v>1?.5:0),Ee+_+.7]],K+2.74,B,1.6);for(let q=0;q<4;q++){let ae=L+1.35+(v>1?.4:0)+q*1.95;z(ae,ae+.62,K+1.15,K+1.95,Ee+_-.02,Ee+_+.035,"#0d1216",y),z(ae-.07,ae+.69,K+1.08,K+2.02,Ee+_-.02,Ee+_+.022,"#9f9b8f")}for(let q=0;q<6;q++){let ae=Ee-_+1+q*2.25;z(L+(v>1?.5:0)-.035,L+(v>1?.5:0)+.02,K+1.15,K+1.95,ae,ae+.7,"#0d1216",y)}}),z(L+.2,D-2.6,18.7,21.5,Ee-5.6,Ee+5.6,B),z(L+.1,D-2.5,19.75,20.75,Ee-5.65,Ee+5.65,"#0a0f13",y);for(let K=0;K<=10;K++)z(L+.05,L+.14,19.7,20.8,Ee-5.66+K*1.13-.05,Ee-5.66+K*1.13+.05,B);for(let K=0;K<=5;K++)z(L+.15+K*1.32,L+.25+K*1.32,19.7,20.8,Ee+5.6,Ee+5.69,B);z(L-.1,D-2.2,21.5,21.66,Ee-5.9,Ee+5.9,"#b9b5a8"),z(L+.3,L+2.6,18.56,18.7,Ee-8.7,Ee+8.7,"#b9b5a8");for(let K of[1,-1])z(L+.35,L+.42,18.7,19.8,Ee+K*5.6+(K>0?0:-3.1),Ee+K*5.6+(K>0?3.1:0),B),z(L+.35,L+2.55,18.7,19.8,Ee+K*8.66-.03,Ee+K*8.66+.03,B),Q([L+1.4,16,Ee+K*6.6],[L+1.4,18.56,Ee+K*8.3],.09,B);U([[D-2.3,Ee+5.8],[L,Ee+5.8],[L,Ee-5.8]],21.66),Q([L+3.2,21.6,Ee],[L+3.2,28.5,Ee],.2,B,10);for(let[K,_]of[[24.2,1.7],[26.4,1.2]])Q([L+3.2,K,Ee-_],[L+3.2,K,Ee+_],.06,B),z(L+2.3,L+2.55,K+.25,K+.47,Ee-_,Ee+_,"#e9e4d8"),Q([L+2.42,K,Ee],[L+2.42,K+.25,Ee],.1,F);for(let K of[1,-1])Q([L+3.2,27,Ee],[L+5.2,21.6,Ee+K*1.6],.05,B);for(let[K,_,v]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])Q([L+K,21.6,Ee+_],[L+K,21.6+v,Ee+_],.025,B,4);z(66.6,70.2,bn,14.2,Ee-2.4,Ee+2.4,B),z(66.9,70,14.2,19,Ee-1.7,Ee+1.7,"#16263b"),z(66.88,70.02,15.9,17.2,Ee-1.72,Ee+1.72,"#c9782b");for(let K of[-.8,0,.8])Q([68.3,19,Ee+K],[68.5,20,Ee+K],.22,E,10);{let K=new pt(.95,.95,4.4,16);K.scale(1,1,1),K.rotateZ(Math.PI/2),K.translate(61,9.4,Ee+8.55);let _=A(K,"#c4561c");z(59.4,60.1,10.2,10.7,Ee+8.2,Ee+8.9,"#c4561c"),f.push(_);for(let v of[59.3,62.7])Q([v,7.9,Ee+7.1],[v,11.6,Ee+8.5],.11,B),Q([v,11.6,Ee+8.5],[v,10.2,Ee+8.55],.03,E,4);for(let v of[-1,1]){let q=new pt(.25,.95,1,16);q.rotateZ(-v*Math.PI/2),q.translate(61+v*2.7,9.4,Ee+8.55),f.push(A(q,"#c4561c"))}}{let K=[45.6,5.1,-.55],_=[35.4,.28,.55];for(let v of[0,.8]){Q([K[0],K[1],K[2]+v],[_[0],_[1],_[2]+v],.07,"#a9adb0"),Q([K[0],K[1]+1,K[2]+v],[_[0],_[1]+1,_[2]+v],.03,"#a9adb0");for(let q=0;q<=8;q++){let ae=q/8,ce=K[0]+(_[0]-K[0])*ae,ge=K[1]+(_[1]-K[1])*ae,ve=K[2]+(_[2]-K[2])*ae+v;Q([ce,ge,ve],[ce,ge+1,ve],.022,"#a9adb0",4)}}for(let v=0;v<30;v++){let q=(v+.5)/30,ae=K[0]+(_[0]-K[0])*q,ce=K[1]+(_[1]-K[1])*q,ge=K[2]+(_[2]-K[2])*q;z(ae-.13,ae+.13,ce-.02,ce+.02,ge,ge+.8,"#777c80")}z(45.3,47.2,5.1,5.2,Ls-.3,.3,F)}for(let K=-15;K<70;K+=8.5)if(K>-4){let _=new pt(.5,.5,2.1,16);_.rotateZ(Math.PI/2),_.translate(K,-.55,-.58),f.push(A(_,"#131313"))}let G=[-16.5,-5.5,12.5,27.5];for(let K of G){let _=new Si([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(v=>new Oe(...v)),40);_.translate(K,0,.78),f.push(A(_,"#4a4f52"));{let v=new pt(.308,.3,.05,40);v.translate(K,.7,.78),f.push(A(v,"#c9921f"))}z(K-.42,K+.42,0,.035,.36,1.2,"#33302c")}let Z=new xt({vertexColors:!0,roughness:.62,side:Ht});Z.onBeforeCompile=K=>{K.uniforms.cq={value:r},K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),hi(K,d)};let X=new Ke(Pt(f),Z);l.add(X);let ee=new xt({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});ee.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let se=new Ke(Pt(y),ee);l.add(se);let me=.036,oe=[],re=(K,_,v,q,ae=1)=>{let ge=.2+me,ve=K[0]-_,he=K[2]-.78,de=Math.hypot(ve,he),Te=Math.atan2(he,ve)+ae*Math.acos(ge/de),Pe=[_+Math.cos(Te)*ge,v,.78+Math.sin(Te)*ge],V=[];for(let qe=0;qe<=18;qe++){let Be=1-Math.pow(1-qe/18,1.6);V.push(new Y(K[0]+(Pe[0]-K[0])*Be,K[1]+(Pe[1]-K[1])*Be-q*4*Be*(1-Be),K[2]+(Pe[2]-K[2])*Be))}let pe=46,ye=2.85;for(let qe=1;qe<=pe;qe++){let Be=qe/pe,Ie=Te+ae*Be*ye*6.2832,st=v-Be*ye*me*2.02;V.push(new Y(_+Math.cos(Ie)*ge,st,.78+Math.sin(Ie)*ge))}let Re=Te+ae*ye*6.2832,De=v-ye*me*2.02;for(let[qe,Be,Ie]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])V.push(new Y(_+Math.cos(Re+ae*qe)*(ge+Ie),Math.max(me+.02,De+Be),.78+Math.sin(Re+ae*qe)*(ge+Ie)));let Ne=new ki(new Hn(V,!1,"centripetal"),230,me,8),Qe=Ne.attributes.uv,Se=new Float32Array(Qe.count*3);for(let qe=0;qe<Qe.count;qe++){let Be=.72+.28*Math.abs(Math.sin(Qe.getY(qe)*12.566));Se.set([.5*Be,.4*Be,.25*Be],qe*3)}Ne.setAttribute("color",new je(Se,3)),Ne.userData.l=1,oe.push(Ne.toNonIndexed());{let qe=V[V.length-1],Be=new Gt(me*1.12,10,8);Be.translate(qe.x,qe.y,qe.z);let Ie=Be.attributes.uv;for(let Mt=0;Mt<Ie.count;Mt++)Ie.setXY(Mt,0,0);let st=new Float32Array(Ie.count*3);for(let Mt=0;Mt<Ie.count;Mt++)st.set([.1,.085,.06],Mt*3);Be.setAttribute("color",new je(st,3)),oe.push(Be.toNonIndexed())}},W=K=>Ee+Zi(K,7.3)+.05;re([-9.2,7.25,W(-9.2)],-16.5,.55,.55),re([-8.6,7.25,W(-8.6)],-16.5,.325,.8),re([-3.4,7.25,W(-3.4)],-5.5,.5,.12),re([-2.2,7.2,W(-2.2)],12.5,.5,.6,-1);let xe=new Ke(Pt(oe),(()=>{let K=new xt({vertexColors:!0,roughness:.95});return K.onBeforeCompile=_=>{_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),hi(_,d)},K})());l.add(xe);let Me=new Nt(k,ie,2.44),we=Me.attributes.uv,He={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},Ae=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((K,_)=>{let[v,q,ae,ce]=He[K];for(let ge=0;ge<4;ge++){let ve=_*4+ge,he=we.getX(ve),de=we.getY(ve);we.setXY(ve,(v+1+he*(ae-2))/2048,1-(q+1+(1-de)*(ce-2))/1024),_<2?Ae[ve*2]=256/2048:_>3&&(Ae[ve*2+1]=-256/1024)}}),Me.setAttribute("saut",new je(Ae,2));let Ce=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],Ye=7,te=()=>(Ye=Ye*16807%2147483647)/2147483647,dt=[],be=[3,4,5,5];J.forEach((K,_)=>{for(let v=0;v<6;v++){let q=be[_]-(te()<.3?1:0);v===0&&(q=[2,4,3,5][_]);for(let ae=0;ae<q;ae++)dt.push([K,6.6+ae*(ie+.012),Ee+7.5-1.25-v*2.5])}});let Le=new xt({map:c,normalMap:o,normalScale:new Oe(1,1),roughness:.6});Le.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),hi(K,d)};let _e=new Gi(Me,Le,dt.length),$e=new Float32Array(dt.length*4),Ge=new lt;return dt.forEach(([K,_,v],q)=>{let ae=te()*4|0,ce=ae===0?[1,8,0][te()*3|0]:ae===1?[2,6,7][te()*3|0]:te()*Ce.length|0;P.set(Ce[ce]).multiplyScalar(.8+.4*te()),$e.set([P.r,P.g,P.b,ae],q*4),Ge.makeTranslation(K+k/2+(te()-.5)*.03,_+ie/2,v+(te()-.5)*.03),_e.setMatrixAt(q,Ge)}),Me.setAttribute("teinte",new yi($e,4)),_e.frustumCulled=!1,l.add(_e),l.traverse(K=>{K.isMesh&&(K.castShadow=K.receiveShadow=!0,K.renderOrder=-1)}),se.castShadow=!1,{G:l,BO:G,vitres:se,pieces:X,cq:r,couleur:p,n:dt.length,tri:()=>l.children.reduce((K,_)=>K+(_.geometry.index?_.geometry.index.count:_.geometry.attributes.position.count)/3*(_.count||1),0)}}async function Wh(i,{leger:e,cube:t,pieces:n,brume:s,grain:r,sansCloture:a,sansRoute:c,sansPins:o,sansVille:l}){let u=new Lt,d=[],h=[],p=new Ve,x=11,b=()=>(x=x*16807%2147483647)/2147483647,g=(D,j)=>{let I=D.attributes.position.count,G=new Float32Array(I*3);p.set(j);for(let Z=0;Z<I;Z++)G.set([p.r,p.g,p.b],Z*3);return D.setAttribute("color",new je(G,3)),D.deleteAttribute("uv"),D.index?D.toNonIndexed():D},m=(D,j,I,G,Z,X,ee,se=d)=>{let me=new Nt(j-D,G-I,X-Z);me.translate((D+j)/2,(I+G)/2,(Z+X)/2),se.push(g(me,ee))},M=new zt,R=new Y(0,1,0),S=(D,j,I,G,Z=6,X=I)=>{let ee=new Y(...D),se=new Y(...j).sub(ee),me=se.length(),oe=new pt(X,I,me,Z,1);oe.applyQuaternion(M.setFromUnitVectors(R,se.normalize())),oe.translate((D[0]+j[0])/2,(D[1]+j[1])/2,(D[2]+j[2])/2),d.push(g(oe,G))},C=(D,j,I,G,Z,X,ee=Math.PI)=>{let se=document.createElement("canvas");se.width=512,se.height=Math.round(512*j/D);let me=se.getContext("2d");I(me,se.width,se.height);let oe=new ri(se);oe.colorSpace=Ct,oe.anisotropy=4;let re=new xt({map:oe,roughness:.6});re.onBeforeCompile=xe=>e(xe,t);let W=new Ke(new It(D,j),re);W.rotation.y=ee,W.position.set(G,Z,X),u.add(W)},w=(D,j,I,G,Z,X)=>{D.fillStyle=X,D.font=`700 ${Z}px Oswald`,D.textAlign="center",D.textBaseline="middle",D.fillText(j,I,G)};try{await document.fonts.load("700 40px Oswald")}catch{}let f=[],y=(D,j,I)=>f.push([D,j,I]),P="#6f777b",A=33.6,z=[],$=[],H=[],Q=[],B=[],F=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],O=(D,j,I,G,Z,X,ee,se)=>{let me=new Y(...D),oe=new Y(...j).sub(me).cross(new Y(...I).sub(me)).normalize();for(let[re,W]of[[D,G],[j,Z],[I,X]])z.push(...re),$.push(...W),H.push(ee.r,ee.g,ee.b),Q.push(se),B.push(oe.x,oe.y,oe.z)},E=(D,j,I,G,Z,X,ee,se)=>{O(D,j,I,[0,0],[Z,0],[Z,X],ee,se),O(D,I,G,[0,0],[Z,X],[0,X],ee,se)},N=(D,j,I,G,Z,X=0)=>{let ee=new Ve(F[b()*F.length|0]).lerp(new Ve("#a39c92"),.35).multiplyScalar(.4+.2*b()),se=1+Math.floor(b()*90),me=new Ve("#a65a3c").lerp(new Ve("#8a7566"),.35).multiplyScalar(.42+.25*b()),oe=D+I,re=j+G,W=X+Z;E([oe,X,j],[D,X,j],[D,W,j],[oe,W,j],I,Z,ee,se),E([D,X,j],[D,X,re],[D,W,re],[D,W,j],G,Z,ee,se),E([oe,X,re],[oe,X,j],[oe,W,j],[oe,W,re],G,Z,ee,se);let xe=.5,Me=1.1+G*.1,we=j+G/2;if(E([oe+xe,W-.1,j-xe],[D-xe,W-.1,j-xe],[D-xe,W+Me,we],[oe+xe,W+Me,we],I,1,me,-se),E([D-xe,W-.1,re+xe],[oe+xe,W-.1,re+xe],[oe+xe,W+Me,we],[D-xe,W+Me,we],I,1,me,-se),O([D,W,j],[D,W,re],[D,W+Me,we],[0,0],[0,0],[0,0],ee,-.5),O([oe,W,re],[oe,W,j],[oe,W+Me,we],[0,0],[0,0],[0,0],ee,-.5),b()<.7){let He=new Ve("#b98d6e"),Ae=D+I*(.2+.6*b());E([Ae+1.1,W,we-.3],[Ae,W,we-.3],[Ae,W+Me+1.1,we-.3],[Ae+1.1,W+Me+1.1,we-.3],1,1,He,-.5)}};for(let[D,j,I,G]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let Z=-D*1.55;for(;Z<D*1.55;){let X=(8+b()*9)*G;b()>.06&&N(Z,D+b()*3,X-.05,12,I*(.72+.5*b()),j),Z+=X}}let U=new ft;for(let[D,j,I]of[["position",z,3],["uv",$,2],["color",H,3],["graine",Q,1],["normal",B,3]])U.setAttribute(D,new je(new Float32Array(j),I));let J=new xt({vertexColors:!0,roughness:.9});J.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(D,t),s(D,46e3)};let k=new Ke(U,J);l||u.add(k);{let D=[],j=[],G=xe=>62*Math.exp(-Math.pow((xe+70)/85,2))+36*Math.exp(-Math.pow((xe-190)/120,2))+30*Math.exp(-Math.pow((xe+330)/130,2))+5*Math.sin(xe*.045)+2.6*Math.sin(xe*.13+1)+14;for(let xe=0;xe<=120;xe++){let Me=-520+1040*xe/120;D.push(Me,-2,232,Me,G(Me)*.55,262,Me,G(Me),310)}for(let xe=0;xe<120;xe++)for(let Me=0;Me<2;Me++){let we=xe*3+Me;j.push(we,we+1,we+3,we+3,we+1,we+4)}let Z=new ft;Z.setAttribute("position",new je(new Float32Array(D),3)),Z.setIndex(j),Z.computeVertexNormals();let X=[];X.push(g(Z,"#5d6147"));let ee=(xe,Me,we,He,Ae,Ce,Ye)=>m(xe,Me,we,He,Ae,Ce,Ye,X),se=-70,me=78;ee(se-16,se+16,me-8,me+1,300,318,"#7d7263"),ee(se-5,se+12,me,me+11,303,313,"#8f8474"),ee(se-11,se-5,me,me+27,304,312,"#948977");let oe=new pt(.6,3.1,5,10);oe.translate(se-8,me+29.5,308),X.push(g(oe,"#c9b48c")),ee(se-8.7,se-7.3,me+32,me+38,307.3,308.7,"#d9a441");let re=new oi(5.2,2);re.scale(1,1.1,1),re.translate(se+7,me+11,308),X.push(g(re,"#a9a79c"));let W=new xt({vertexColors:!0,roughness:1,side:Ht});W.onBeforeCompile=xe=>{e(xe,t),s(xe,12e4)},u.add(new Ke(Pt(X),W))}if(i==="a"){if(!c){let j=new It(420,32);j.rotateX(-Math.PI/2),j.translate(0,.012,50.2);let I=new xt({map:r,roughness:.9});I.onBeforeCompile=ee=>{ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(ee,t),s(ee,6e4)};let G=new Ke(j,I);if(u.add(G),m(-210,210,0,.14,38.8,39.05,"#8d8479"),m(-210,210,0,.14,55.95,56.2,"#8d8479"),!a){let ee=[-11.2,-3.6];for(let[oe,re]of[[-80,ee[0]-.3],[ee[1]+.3,80]]){m(oe,re,0,.42,A-.14,A+.14,"#67625a");let W=Math.round((re-oe)/2.6);for(let Ce=0;Ce<=W;Ce++){let Ye=oe+(re-oe)*Ce/W;S([Ye,.3,A],[Ye,2.9,A],.036,P,8),S([Ye,2.9,A],[Ye,3.25,A+.3],.024,P,5)}for(let Ce of[.5,1.7,2.86])S([oe,Ce,A],[re,Ce,A],.018,P,5);for(let Ce of[.25,.6,.95])S([oe,2.9+.35*Ce,A+.3*Ce],[re,2.9+.35*Ce,A+.3*Ce],.008,"#8d9397",4);let xe=re-oe,Me=new It(xe,2.4),we=Me.attributes.uv;for(let Ce=0;Ce<we.count;Ce++)we.setXY(Ce,we.getX(Ce)*xe,we.getY(Ce)*2.4);Me.translate(0,1.68,0),Me.translate((oe+re)/2,0,A);let He=new xt({color:"#8f989c",roughness:.5,transparent:!0,side:Ht,depthWrite:!1});He.onBeforeCompile=Ce=>{Ce.vertexShader=Ce.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),Ce.fragmentShader=Ce.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(Ce,t)};let Ae=new Ke(Me,He);Ae.renderOrder=20,u.add(Ae)}for(let oe of ee)m(oe-.3,oe+.3,0,3.1,A-.3,A+.3,"#6f675c"),m(oe-.37,oe+.37,3.1,3.24,A-.37,A+.37,"#7d7467");let se=ee[0]+.35,me=ee[1]-.35;for(let oe of[.18,1.2,2.55])m(se,me,oe-.05,oe+.05,A-.04,A+.04,"#2f4d5e");for(let oe of[se,(se+me)/2,me])m(oe-.05,oe+.05,.13,2.6,A-.04,A+.04,"#2f4d5e");for(let oe=se+.16;oe<me;oe+=.16)S([oe,.2,A],[oe,2.55,A],.014,"#37596c",5);C(1.5,.9,(oe,re,W)=>{oe.fillStyle="#e7e2d4",oe.fillRect(0,0,re,W),oe.fillStyle="#8a2a1e",oe.fillRect(0,0,re,W*.34),w(oe,"QUAI 3",re/2,W*.18,80,"#f2ecdd"),w(oe,"ACC\xC8S R\xC9SERV\xC9",re/2,W*.55,64,"#23282c"),w(oe,"AUX DOCKERS",re/2,W*.82,64,"#23282c")},(se+me)/2+1.9,1.75,A-.06)}let Z=-1.6,X=36.2;m(Z,Z+2.8,0,.16,X,X+2.6,"#67625a"),m(Z+.08,Z+2.72,.16,1.05,X+.08,X+2.52,"#9c9686"),m(Z+.08,Z+2.72,2.25,2.55,X+.08,X+2.52,"#9c9686"),m(Z-.2,Z+3,2.55,2.68,X-.25,X+2.85,"#8a2a1e");for(let ee of[Z+.08,Z+1.36,Z+2.62])m(ee,ee+.1,1.05,2.25,X+.08,X+.18,"#9c9686");m(Z+.14,Z+2.66,1.05,2.25,X+.12,X+2.48,"#1a1d1f",h),S([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let ee=0;ee<9;ee++)S([-3.2-ee*.75,1,37],[-3.95-ee*.75,1,37],.045,ee%2?"#a52a1c":"#e9e4d8",8);S([-9.9,0,37],[-9.9,.95,37],.05,P);for(let[ee,se]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let me=se<45?1:-1;S([ee,0,se],[ee,7.2,se],.085,"#3c4448",8,.05),S([ee,7.1,se],[ee,7.5,se+me*1.5],.04,"#3c4448",6),m(ee-.14,ee+.14,7.42,7.54,se+me*1.35,se+me*2,"#3c4448"),y(ee,7.38,se+me*1.7)}}let D=(j,I,G)=>{S([j,0,I],[j+.5,G*.72,I],.2,"#4b3a2c",7,.13);for(let Z=0;Z<4;Z++){let X=Z*1.57+b();S([j+.5,G*.68,I],[j+.5+Math.cos(X)*1.7,G*.9,I+Math.sin(X)*1.5],.07,"#4b3a2c",5,.04)}for(let Z=0;Z<34;Z++){let X=.45+b()*.65,ee=new oi(X,1),se=ee.attributes.position,me=ee.attributes.normal;for(let W=0;W<se.count;W++){let xe=Math.round(se.getX(W)/X*9),Me=Math.round(se.getY(W)/X*9),we=Math.round(se.getZ(W)/X*9),He=.72+.5*Math.abs(Math.sin(xe*1.7+Me*3.1+we*2.3+Z)),Ae=Math.hypot(xe,Me,we)||1;se.setXYZ(W,se.getX(W)*He,se.getY(W)*He*.55,se.getZ(W)*He),me.setXYZ(W,xe/Ae,Me/Ae+.25,we/Ae)}let oe=b()*6.28,re=Math.sqrt(b())*2.9;ee.translate(j+.5+Math.cos(oe)*re,G*.95+b()*.75-re*.13,I+Math.sin(oe)*re),d.push(g(ee,["#2b361f","#38442a","#434c2c","#323c22"][b()*4|0]))}};o||(D(-29,58.6,9),D(-17.5,59,10.5),D(8.5,58.7,9.6),D(13.5,60,8.4),D(29,58.8,10.2),D(-44,59,9),D(44,59,9.6))}else{let D=W=>new Promise((xe,Me)=>new Jt().load("quai/"+W+".webp?v=1",we=>{we.colorSpace=Bt,we.wrapS=nn,we.anisotropy=4,xe(we)},0,Me)),[j,I]=await Promise.all([D("mur"),D("mur_r")]),G=160,Z=4.6,X=[-11.4,-4.2],ee=[];for(let[W,xe,Me]of[[-80,X[0],0],[X[1],80,0],[X[0],X[1],3.55]]){let we=new It(xe-W,Z-Me);we.rotateY(Math.PI);let He=we.attributes.uv;we.translate((W+xe)/2,(Z+Me)/2,A);for(let Ae=0;Ae<He.count;Ae++)He.setXY(Ae,(-we.attributes.position.getX(Ae)+80)/18,we.attributes.position.getY(Ae)/Z);ee.push(we)}let se=(W,xe,Me,we)=>{let He=new Nt(xe-W,Me,.3+A-we);He.translate((W+xe)/2,Me/2,(we+A+.3)/2);let Ae=He.attributes.uv,Ce=He.attributes.position;for(let Ye=0;Ye<Ae.count;Ye++)Ae.setXY(Ye,(Ce.getX(Ye)+Ce.getZ(Ye)*.6+W*2.7)/18,Math.min(.935,Ce.getY(Ye)/Z));ee.push(He)};for(let W=-77;W<80;W+=7.6){let xe=W+.6;xe>X[0]-.9&&xe<X[1]+.9||se(xe-.32,xe+.32,4.6,A-.22)}for(let W of X)se(W-.32,W+.32,4.95,A-.26);let me=new xt({map:j,normalMap:I,normalScale:new Oe(1,1),roughness:.92});me.onBeforeCompile=W=>{W.uniforms.gra={value:r},W.vertexShader=W.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),W.fragmentShader=W.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(W,t)};let oe=new Ke(Pt(ee),me);u.add(oe),m(-80,80,4.6,4.74,A-.12,A+.5,"#6e6658");for(let W=0;W<18;W++){let xe=X[0]+.32+W*(X[1]-X[0]-.64)/18,Me=xe+(X[1]-X[0]-.64)/18;m(xe+.012,Me-.012,.08,3.5,A+(W%2?.1:.13),A+.2,"#2c5a63")}for(let W of[.35,1.8,3.3])m(X[0]+.32,X[1]-.32,W-.07,W+.07,A+.03,A+.14,"#264d55");m((X[0]+X[1])/2-.04,(X[0]+X[1])/2+.04,.08,3.5,A,A+.14,"#1e3d44"),S([(X[0]+X[1])/2-.5,1.3,A-.02],[(X[0]+X[1])/2+.5,1.3,A-.02],.03,"#1b1d1f"),C(2.5,.8,(W,xe,Me)=>{W.fillStyle="#8a2a1e",W.fillRect(0,0,xe,Me),w(W,"QUAI 3",xe/2,Me*.53,120,"#f0e8d6")},(X[0]+X[1])/2,4.08,A-.03);for(let W of[-16.5,-1.2,6.4,14,21.6]){S([W,3.75,A],[W,3.95,A-.55],.025,"#24282a");let xe=new pt(.06,.24,.2,14);xe.translate(W,3.86,A-.6),d.push(g(xe,"#24404a")),y(W,3.76,A-.6)}S([10.9,0,A-.09],[10.9,4.5,A-.09],.06,"#5d4a3a",8),S([-19,0,A-.09],[-19,4.5,A-.09],.06,"#5d4a3a",8);let re=(W,xe,Me)=>{for(let we=0;we<Me;we++){let He=we*.15,Ae=(b()-.5)*.08;for(let Ce=0;Ce<6;Ce++)m(W+Ae+Ce*.205,W+Ae+Ce*.205+.15,He+.12,He+.145,xe,xe+.8,"#8a6a45");for(let Ce of[0,.36,.7])m(W+Ae,W+Ae+1.18,He+.02,He+.12,xe+Ce,xe+Ce+.09,"#6f5435")}};re(2.2,32.55,7),re(3.6,32.5,4)}let ie=n.clone();ie.onBeforeCompile=n.onBeforeCompile;let L=new Ke(Pt(d.length?d:[g(new Nt(.01,.01,.01),"#000")]),ie);if(L.castShadow=L.receiveShadow=!0,u.add(L),h.length){let D=new xt({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});D.onBeforeCompile=j=>e(j,t),u.add(new Ke(Pt(h),D))}if(f.length){let D=f.map(([j,I,G])=>{let Z=new oi(i==="a"?.16:.1,1);return Z.scale(1,.45,1),Z.translate(j,I,G),g((Z.index,Z),"#ffffff")});u.add(new Ke(Pt(D),new rn({color:new Ve(6,3.6,1.5)})))}return u.children.forEach(D=>{D.material.isMeshStandardMaterial&&D!==k&&(D.receiveShadow=!0)}),k.renderOrder=2,u}var at=33.6,wn=[-11.2,-3.6];async function Xh({leger:i,cube:e,usure:t,grain:n}){let s=new Lt,r=[],a=[],c=new Ve,o=5,l=()=>(o=o*16807%2147483647)/2147483647,u=(E,N,U=0)=>{let J=E.attributes.position.count,k=new Float32Array(J*4);c.set(N);for(let ie=0;ie<J;ie++)k.set([c.r,c.g,c.b,U],ie*4);return E.setAttribute("peint",new je(k,4)),E.deleteAttribute("uv"),E.index?E.toNonIndexed():E},d=(E,N,U,J,k,ie,L,D=0)=>{let j=new Nt(N-E,J-U,ie-k);j.translate((E+N)/2,(U+J)/2,(k+ie)/2),r.push(u(j,L,D))},h=new zt,p=new Y(0,1,0),x=(E,N,U,J,k=6,ie=0)=>{let L=new Y(...E),D=new Y(...N).sub(L),j=D.length(),I=new pt(U,U,j,k,1);I.applyQuaternion(h.setFromUnitVectors(p,D.normalize())),I.translate((E[0]+N[0])/2,(E[1]+N[1])/2,(E[2]+N[2])/2),r.push(u(I,J,ie))},b=E=>new Promise((N,U)=>new Jt().load("quai/"+E+".webp?v=1",J=>{J.colorSpace=Bt,J.wrapS=nn,J.anisotropy=4,N(J)},0,U)),[g,m]=await Promise.all([b("mur"),b("mur_r")]),M=(E,N,U,J,k,ie,L,D=0,j=.018)=>{let I=N-E,G=J-U,Z=ie-k,X=[],ee=[],se=[],me=(Me,we,He,Ae,Ce,Ye,te)=>{let dt=X.length/3;for(let[be,Le]of[[0,0],[1,0],[1,1],[0,1]])X.push(Me[0]+we[0]*Ae*be+He[0]*Ce*Le,Me[1]+we[1]*Ae*be+He[1]*Ce*Le,Me[2]+we[2]*Ae*be+He[2]*Ce*Le),ee.push(Ye+Ae*be/18,te+Ce*Le/4.6);se.push(dt,dt+1,dt+2,dt,dt+2,dt+3)},oe=D*.42/4.6+5e-4,re=j;me([N-re,U,k],[-1,0,0],[0,1,0],I-2*re,G-re,L,oe),me([E+re,U,ie],[1,0,0],[0,1,0],I-2*re,G-re,L+.21,oe),me([E,U,k+re],[0,0,1],[0,1,0],Z-2*re,G-re,L+.37,oe),me([N,U,ie-re],[0,0,-1],[0,1,0],Z-2*re,G-re,L+.55,oe),me([N-re,J,k+re],[-1,0,0],[0,0,1],I-2*re,Z-2*re,L+.1,oe+.006);let W=(Me,we,He,Ae)=>{let Ce=X.length/3;for(let Ye of[Me,we,He,Ae])X.push(...Ye),ee.push(L+(Ye[0]+Ye[2])/18,oe+Math.min(.08,(Ye[1]-U)/4.6));se.push(Ce,Ce+1,Ce+2,Ce,Ce+2,Ce+3)};W([N-re,J-re,k],[E+re,J-re,k],[E+re,J,k+re],[N-re,J,k+re]),W([E+re,U,k],[E,U,k+re],[E,J-re,k+re],[E+re,J-re,k]),W([N,U,k+re],[N-re,U,k],[N-re,J-re,k],[N,J-re,k+re]),W([E,J-re,ie-re],[E,J-re,k+re],[E+re,J,k+re],[E+re,J,ie-re]),W([N,J-re,k+re],[N,J-re,ie-re],[N-re,J,ie-re],[N-re,J,k+re]);let xe=new ft;xe.setAttribute("position",new je(new Float32Array(X),3)),xe.setAttribute("uv",new je(new Float32Array(ee),2)),xe.setIndex(se),xe.computeVertexNormals(),a.push(xe)},R=new xt({map:g,normalMap:m,normalScale:new Oe(1.2,1.2),side:Ht,roughness:.94});R.onBeforeCompile=E=>{E.uniforms.gra={value:n},E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(E,e)};let S=[[wn[0]-.62,wn[0]],[wn[1],wn[1]+.62]];S.forEach(([E,N],U)=>{d(E+.02,N-.02,.3,3.2,at-.292,at+.292,"#2e2a24"),M(E-.06,N+.06,0,.34,at-.38,at+.38,.11+U*.3,0,.03);{let J=U?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],k=.34;J.forEach((ie,L)=>{let D=()=>l()*.018;M(E+D(),N-D(),k,k+ie-.004-l()*.006,at-.31+D(),at+.31-D(),.07+L*.173+U*.41,L%3,.012+l()*.022),k+=ie})}M(E-.09,N+.09,3.14,3.27,at-.41,at+.41,.5+U*.2,1,.03),M(E+.03,N-.03,3.27,3.36,at-.28,at+.28,.8+U*.1,2,.04)});let C=[[-46,S[0][0]],[S[1][1],46]];for(let[E,N]of C){d(E,N,.02,.45,at-.13,at+.13,"#2e2a24");let U=Math.round((N-E)/1.5);for(let k=0;k<U;k++){let ie=E+(N-E)*k/U;M(ie+.003,ie+(N-E)/U-.003,0,.36,at-.15+(l()-.5)*.008,at+.15,l()*4,l()*3|0,.014)}let J=Math.round((N-E)/1.1);for(let k=0;k<J;k++){let ie=E+(N-E)*k/J;M(ie+.003,ie+(N-E)/J-.003,.36,.47,at-.2+(l()-.5)*.008,at+.2,l()*4,l()*3|0,.022)}}let w=new Ke(Pt(a),R);s.add(w);let f="#59626a",y="#043650",P="#14181a",A=(E,N)=>{let U=new It(N-E,2.42,Math.ceil((N-E)/.65),4),J=U.attributes.position,k=U.attributes.uv,ie=N-E;for(let L=0;L<J.count;L++){let D=J.getX(L)+(E+N)/2,j=J.getY(L)+1.7,I=D*1.31%1,G=Math.sin(Math.PI*(j-.49)/2.42)*(.035+.03*Math.sin(D*.83)+.02*Math.sin(D*2.1));k.setXY(L,D,j+.012*Math.sin(D*1.3)),J.setXYZ(L,D,j,at+G)}return U.computeVertexNormals(),U},z=[];for(let[E,N]of C){let U=Math.round((N-E)/2.6),J=(N-E-.1)/U;for(let k=0;k<=U;k++){let ie=E+.05+J*k,L=(l()-.5)*.02;x([ie,.44,at-.02],[ie+L,2.93,at-.02],.032,f,10),x([ie+L,2.92,at-.02],[ie+L,3.28,at-.3],.02,f,8);let D=new Gt(.034,10,6);D.translate(ie+L,2.935,at-.02),r.push(u(D,f)),d(ie-.07,ie+.07,.47,.485,at-.1,at+.08,f);for(let j of[.62,1.15,1.7,2.25,2.8])d(ie-.037,ie+.037,j-.012,j+.012,at-.057,at+.02,"#747d84");k%4===2&&x([ie,2.5,at],[ie+1.05,.5,at+.02],.02,f,8)}for(let k of[.56,1.7,2.86])x([E,k,at+.012],[N,k,at+.012],.0065,"#7c858b",5);for(let k of[.18,.58,.98]){let ie=2.92+.36*k,L=at-.02-.28*k;for(let D=0;D<U;D++){let j=E+.05+J*D;for(let I=0;I<4;I++){let G=Z=>-.2*Z*(1-Z);x([j+J*I/4,ie+G(I/4),L],[j+J*(I+1)/4,ie+G((I+1)/4),L],.0045,"#6a7076",4)}if(Math.abs(j)<24)for(let I=0;I<12;I++){let G=(I+.5)/12,Z=j+J*G,X=ie-.05*4*G*(1-G);x([Z-.018,X-.022,L],[Z+.018,X+.022,L],.0028,"#6a7076",3),x([Z+.016,X-.018,L-.014],[Z-.016,X+.018,L+.014],.0028,"#6a7076",3)}}}z.push(A(E+.02,N-.02))}let $=new xt({color:"#656e75",roughness:.5,transparent:!0,side:Ht,depthWrite:!1});$.onBeforeCompile=E=>{E.uniforms.usu={value:t},E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(E,e)};let H=new Ke(Pt(z),$);H.renderOrder=20,s.add(H);{let E=wn[0]+.06,N=wn[1]-.06,U=at-.02,J=.16,k=2.72;d(E-7,N,0,.022,U-.03,U+.03,"#3a3330"),d(E,N,J,J+.14,U-.05,U+.05,y,1),d(E,N,k-.08,k,U-.04,U+.04,y,1),d(E,N,1.18,1.24,U-.03,U+.03,y,1);for(let L of[E,E+(N-E)/3,E+(N-E)*2/3,N-.08])d(L,L+.08,J+.14,k-.08,U-.04,U+.04,y,1);let ie=Math.round((N-E)/.125);for(let L=1;L<ie;L++){let D=E+.04+(N-E-.08)*L/ie;d(D-.011,D+.011,J+.14,k+.17,U-.011,U+.011,y,1);let j=new pt(.001,.0165,.08,4);j.rotateY(Math.PI/4),j.translate(D,k+.21,U),r.push(u(j,y,1))}for(let L=0;L<3;L++){let D=E+(N-E)*L/3+.08,j=E+(N-E)*(L+1)/3;x([D,J+.14,U+.035],[j,1.18,U+.035],.014,y,6,1)}for(let L of[E+.9,N-.9]){let D=new pt(.085,.085,.05,20);D.rotateX(Math.PI/2),D.translate(L,.105,U),r.push(u(D,P)),d(L-.13,L+.13,.13,.2,U-.045,U+.045,y,1)}d(N-.3,N-.06,1.02,1.4,U-.07,U+.07,"#20282c",1),x([N-.2,1.28,U-.07],[N-.2,1.28,U-.13],.011,"#8a8f92",8),x([N-.2,1.28,U-.125],[N-.33,1.28,U-.125],.011,"#8a8f92",8);for(let L of[2.45])d(wn[1]-.02,wn[1]+0,L-.2,L+.2,U-.1,U+.1,f);for(let[L,D]of S){let j=(L+D)/2;x([j,2.62,at-.31],[j,2.62,at-.47],.016,P,8),d(j-.03,j+.03,2.54,2.7,at-.325,at-.305,P);let I=new pt(.03,.15,.11,18);I.translate(j,2.66,at-.5),r.push(u(I,P))}}let Q=new xt({roughness:.5});Q.onBeforeCompile=E=>{E.uniforms.usu={value:t},E.uniforms.gra={value:n},E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(E,e)};let B=new Ke(Pt(r),Q);s.add(B);try{await document.fonts.load("700 40px Oswald")}catch{}let F=(E,N,U,J,k,ie)=>{let L=document.createElement("canvas");L.width=640,L.height=Math.round(640*N/E);let D=L.getContext("2d"),j=L.width,I=L.height;ie(D,j,I);let G=3,Z=()=>(G=G*16807%2147483647)/2147483647;for(let me=0;me<46;me++){let oe=Z()*j,re=20+Z()*I*.5,W=D.createLinearGradient(0,0,0,re);W.addColorStop(0,`rgba(60,38,22,${.05+.14*Z()})`),W.addColorStop(1,"rgba(60,38,22,0)"),D.save(),D.translate(oe,Z()<.6?0:Z()*I*.6),D.fillStyle=W,D.fillRect(0,0,1+Z()*5,re),D.restore()}for(let[me,oe]of[[22,22],[j-22,22],[22,I-22],[j-22,I-22]]){let re=D.createRadialGradient(me,oe+4,3,me,oe+6,26);re.addColorStop(0,"rgba(74,30,12,.95)"),re.addColorStop(1,"rgba(74,30,12,0)"),D.fillStyle=re,D.fillRect(me-28,oe-22,56,60),D.fillStyle="#4a4f52",D.beginPath(),D.arc(me,oe,8,0,7),D.fill()}for(let me=0;me<9;me++){let oe=Z()<.5?Z()*14:j-Z()*14,re=Z()*I;D.fillStyle="#3b2115",D.beginPath(),D.ellipse(oe,re,3+Z()*9,2+Z()*7,Z()*3,0,7),D.fill()}let X=new ri(L);X.colorSpace=Ct,X.anisotropy=8;let ee=new xt({map:X,color:"#8c8c8c",roughness:.8});ee.onBeforeCompile=me=>i(me,e);let se=new Ke(new It(E,N),ee);se.rotation.y=Math.PI,se.position.set(U,J,k),se.receiveShadow=!0,s.add(se)},O=(E,N,U,J,k,ie,L=2)=>{E.fillStyle=ie,E.font=`700 ${k}px Oswald`,E.letterSpacing=L+"px",E.textAlign="center",E.textBaseline="middle",E.fillText(N,U+L/2,J)};F(1.35,.9,(wn[0]+wn[1])/2,1.82,at-.075,(E,N,U)=>{E.fillStyle="#d9d3c2",E.fillRect(0,0,N,U),E.fillStyle="#7c2018",E.fillRect(0,0,N,U*.4),E.strokeStyle="#22282c",E.lineWidth=7,E.strokeRect(9,9,N-18,U-18),O(E,"QUAI 3",N/2,U*.22,128,"#ece5d3",6),O(E,"ACC\xC8S R\xC9SERV\xC9",N/2,U*.56,70,"#22282c",3),O(E,"AUX DOCKERS",N/2,U*.79,70,"#22282c",3)}),F(.46,.46,S[1][0]+.31,1.72,at-.322,(E,N,U)=>{E.fillStyle="#b7862a",E.fillRect(0,0,N,U),E.strokeStyle="#1c1e1f",E.lineWidth=18,E.strokeRect(20,20,N-40,U-40),O(E,"DANGER",N/2,U*.27,128,"#1c1e1f",4),O(E,"ENGINS EN",N/2,U*.55,92,"#1c1e1f",3),O(E,"MAN\u0152UVRE",N/2,U*.76,92,"#1c1e1f",3)});{let E=S.map(([N,U])=>{let J=new Gt(.052,12,8);return J.translate((N+U)/2,2.575,at-.5),J});s.add(new Ke(Pt(E),new rn({color:new Ve(7,4.2,1.8)})))}{let E=new It(92,.9);E.rotateX(-Math.PI/2),E.translate(0,.012,at-.42);let N=new rn({color:"#0c0906",transparent:!0,depthWrite:!1});N.onBeforeCompile=J=>{J.vertexShader=J.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(at-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${wn[0].toFixed(2)},wP.x)*step(wP.x,${wn[1].toFixed(2)}));`)};let U=new Ke(E,N);U.renderOrder=12,s.add(U)}return w.castShadow=w.receiveShadow=B.castShadow=B.receiveShadow=H.receiveShadow=!0,s}var zo=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],Go=33.75,fx=38.9,Kn=39.2,Ds=55.4,ko=6.9,qh=i=>i>0?38.35:56.15,Yh=1.75;async function Zh({leger:i,cube:e,brume:t,usure:n,grain:s}){let r=new Lt,a=[],c=[],o=new Ve,l=17,u=()=>(l=l*16807%2147483647)/2147483647,d=(B,F,O=0)=>{let E=B.attributes.position.count,N=new Float32Array(E*4);o.set(F);for(let U=0;U<E;U++)N.set([o.r,o.g,o.b,O],U*4);return B.setAttribute("peint",new je(N,4)),B.deleteAttribute("uv"),B.index?B.toNonIndexed():B},h=(B,F,O,E,N,U,J,k=0,ie=a)=>{let L=new Nt(F-B,E-O,U-N);L.translate((B+F)/2,(O+E)/2,(N+U)/2),ie.push(d(L,J,k))},p=new zt,x=new Y(0,1,0),b=(B,F,O,E,N=8,U=0,J=O)=>{let k=new Y(...B),ie=new Y(...F).sub(k),L=ie.length(),D=new pt(J,O,L,N,1);D.applyQuaternion(p.setFromUnitVectors(x,ie.normalize())),D.translate((B[0]+F[0])/2,(B[1]+F[1])/2,(B[2]+F[2])/2),a.push(d(D,E,U))},g=await new Promise((B,F)=>new Jt().load("quai/route.webp?v=1",O=>{O.colorSpace=Bt,O.wrapS=O.wrapT=nn,O.anisotropy=4,B(O)},0,F)),m=new It(900,110);m.rotateX(-Math.PI/2),m.translate(0,0,Go+55);let M=new xt({map:s,roughness:.9});M.onBeforeCompile=B=>{B.uniforms.rou={value:g},B.uniforms.lam={value:zo.map(([F,O])=>new Oe(F,qh(O)+O*Yh))},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D rou;uniform vec2 lam[${zo.length}];float rgS;vec3 nS;float hr(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`float x=wP.x,z=wP.z,D=length(vViewPosition),pr=1.-smoothstep(16.,34.,D);vec2 w=fwidth(wP.xz)+.002;
vec3 A=texture2D(map,wP.xz*.9).rgb,B=texture2D(map,wP.xz*.083+.3).rgb,R=texture2D(rou,wP.xz/14.).rgb,R2=texture2D(rou,wP.xz/53.+.37).rgb;A=mix(vec3(.5),A,pr);
float ro=smoothstep(${Kn.toFixed(2)},${Kn.toFixed(2)}+w.y,z)*smoothstep(${Ds.toFixed(2)}+w.y,${Ds.toFixed(2)},z),en=smoothstep(.06,-.06,abs(x+7.4)-4.2)*step(z,${Kn.toFixed(2)});
// chaussee : enrobe use, plus clair dans les traces de roues, fissures et joints de goudron
float zc=z-${((Kn+Ds)/2).toFixed(2)},vo=abs(abs(zc)-3.9),pn=exp(-pow((vo-.85)/.34,2.));vec3 c=vec3(.040,.039,.040)*(.45+1.1*R.r)*(.62+.76*A.r)*(.75+.5*R2.r);c=mix(c,c*1.45+.006,pn*.55);c*=1.-.30*exp(-vo*vo*6.)*R2.r;
float gou=R.g,fis=R.b*pr;c=mix(c,vec3(.010),gou*.85);c*=1.-.72*fis;float rg=mix(.90,.52,gou);
// caniveau sale et marquages uses
float cnv=exp(-max(0.,z-${Kn.toFixed(2)})*3.2)+exp(-max(0.,${Ds.toFixed(2)}-z)*3.2);c=mix(c,vec3(.048,.040,.030)*(.5+A.r),clamp(cnv,0.,1.)*.7);
#define TR(a,l,e) (smoothstep((l)+(e),(l)-(e),abs(a)))
float ma=TR(zc,.06,w.y*.6)*TR(abs(fract(x/9.)-.5)*9.,1.5,w.x)+TR(abs(zc)-7.35,.055,w.y*.6);float pas=step(3.3,x)*step(x,7.9);ma=mix(ma,TR(abs(fract((zc+.05)/1.)-.5)*1.,.25,w.y*.6)*step(abs(zc),7.),pas);
float us=smoothstep(.30,.62,A.r*.45+B.r*.35+R.r*.25-.22*pn+.06);c=mix(c,vec3(.34,.325,.29)*(.65+.6*A.r),clamp(ma,0.,1.)*us*(1.-.6*gou)*(1.-.5*fis));
// trottoir : dalles de beton 1,2 m x 0,9 m, joints, entree d'engins en enrobe
vec2 d=vec2(x/1.2+.5*mod(floor(z/.9),2.),z/.9),f=(abs(fract(d)-.5)-.5)*vec2(1.2,.9);vec2 jw=w*.7;float jo=max(smoothstep(-.011-jw.x,-.006,f.x)*min(1.,.02/w.x),smoothstep(-.011-jw.y,-.006,f.y)*min(1.,.02/w.y));float hd=hr(floor(d)+3.);
vec3 t=vec3(.135,.125,.110)*(.72+.42*hd)*(.55+.9*A.r)*(.70+.6*B.r);t=mix(t,t*.5,smoothstep(.56,.72,B.r*.6+R2.r*.4)*.6);t=mix(t,vec3(.022,.021,.014)*(.6+A.r),jo*.9);t*=1.-.45*R.b*pr*step(.7,hd);t=mix(t,vec3(.040,.046,.020)*(.5+A.r),smoothstep(.55,.0,z-${Go.toFixed(2)}+.5*(B.r-.5))*.8);
vec3 e=vec3(.046,.044,.043)*(.6+.8*A.r)*(.6+.8*R.r);e=mix(e,vec3(.30,.20,.05)*(.5+A.r),step(.5,fract((x+z)*.55))*smoothstep(1.,.9,(z-${(Go+.35).toFixed(2)})*1.9)*step(${(Go+.35).toFixed(2)},z)*us*.8);t=mix(t,e,en);
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${zo.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(ko*ko).toFixed(1)}/(r2+${(ko*ko).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(B,e),t(B,6e4)};let R=new Ke(m,M);r.add(R);let S="#4f4a42",C=(B,F)=>{for(let O=-90;O<90;O+=1){let E=B<45&&O>-12&&O<-3,N=E?.035:.15;if(Math.abs(O)>46&&O%2)continue;let U=Math.abs(O)>46?2:1;h(O+.004,O+U-.004,-.02,N+(u()-.5)*.008,B+(u()-.5)*.012,F,o.set(S).multiplyScalar(.8+.4*u()).getStyle())}};C(fx,Kn),C(Ds,Ds+.3);let w=(B,F,O)=>{let E=new pt(O,O,.012,28);E.translate(B,.004,F),a.push(d(E,"#1b1c1d"));let N=new pt(O*.82,O*.82,.004,28);N.translate(B,.012,F),a.push(d(N,"#2c2e2f"));for(let U=-3;U<4;U++)h(B-O*.72,B+O*.72,.012,.018,F+U*O*.2-.012,F+U*O*.2+.012,"#1a1b1c")};w(-1.4,43.2,.36),w(12.2,50.8,.36),w(-17,45,.36);for(let B of[-2.2,15.5,-20.5]){h(B,B+.75,0,.01,Kn+.02,Kn+.4,"#151617");for(let F=0;F<9;F++)h(B+.04+F*.08,B+.065+F*.08,.008,.02,Kn+.05,Kn+.37,"#2e3031")}let f="#1d3a36",y=[],P=[];zo.forEach(([B,F])=>{let O=qh(F),E=0;b([B,E,O],[B,E+.14,O],.17,f,14,1,.15),b([B,.14,O],[B,1.1,O],.105,f,14,1,.098),b([B,1.1,O],[B,1.16,O],.115,f,14,1,.1),b([B,1.16,O],[B,6.2,O],.078,f,12,1,.05);for(let D of[2.9,6.1])b([B,D,O],[B,D+.05,O],.082,f,12,1);h(B-.055,B+.055,.42,.78,O-.108*F-.012,O-.108*F+.012,"#16302c",1);let N=new Hn([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([D,j])=>new Y(B,j,O+F*D))),U=new ki(N,18,.036,8);a.push(d(U,f,1)),b([B,6.45,O+F*.03],[B,7.24,O+F*.62],.014,f,6,1);let J=O+F*Yh,k=new pt(.07,.23,.2,18);k.scale(.9,1,1.35),k.translate(B,7.24,J),a.push(d(k,f,1));let ie=new pt(.24,.24,.03,18);ie.scale(.9,1,1.35),ie.translate(B,7.13,J),a.push(d(ie,"#12211f",1));let L=new Gt(.17,16,8);L.scale(.9,.42,1.35),L.translate(B,7.11,J),P.push(L),y.push([B,7.08,J])});{let N="#625c4d",U="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,N,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,U,1);for(let k of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let ie of[35,37.3-.07])h(k,k+.07,1.06,2.3,ie,ie+.07,N,1);for(let k of[-1.9,.9-.07])h(k,k+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,N,1);h(-1.9,.9,2.22,2.42,35,37.3,N,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,U,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let k=0;k<14;k++)h(-1.9-.25+k*.245,-1.9-.2+k*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");b([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[k,ie,L,D]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h(k,ie,1.06,2.22,L,D,"#ffffff",0,c);for(let k of[-1.9+.03,.9-.036])h(k,k+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let J=new Gt(.07,10,6);J.scale(1.6,.5,1),J.translate((-1.9+.9)/2,2.18,(35+37.3)/2),P.push(J)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let E=0;E<16;E++)h(-2.75-.1-(E+1)*.5,-2.75-.1-E*.5,.87,.97,37.9-.2,37.9-.16,E%2?"#a39f92":"#7d160d",1);let O=-2.75-8.2;b([O,0,37.9-.18],[O,.84,37.9-.18],.03,"#2b2e30");for(let E of[1,-1])b([O,.84,37.9-.18],[O,1,37.9-.18+E*.07],.014,"#2b2e30")}for(let B=-26;B<27;B+=1.9){if(B>-13&&B<-2.2||Math.abs(B-2.5)<.8||Math.abs(B+13.5)<.8||Math.abs(B-18.5)<.8)continue;b([B,0,38.62],[B,.86,38.62],.04,"#14191b",10,1),b([B,.86,38.62],[B,.9,38.62],.052,"#14191b",10,1);let F=new Gt(.05,10,6);F.translate(B,.92,38.62),a.push(d(F,"#14191b",1)),b([B,.7,38.62],[B,.745,38.62],.042,"#8f8b80",10)}let A=new xt({roughness:.5});A.onBeforeCompile=B=>{B.uniforms.usu={value:n},B.uniforms.gra={value:s},B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),B.fragmentShader=B.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(B,e),t(B,6e4)};let z=new Ke(Pt(a),A);r.add(z);let $=new xt({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});$.onBeforeCompile=B=>i(B,e);let H=new Ke(Pt(c),$);H.renderOrder=15,r.add(H);let Q=B=>Pt(B.map(F=>(F=F.index?F.toNonIndexed():F,F.deleteAttribute("uv"),F)));r.add(new Ke(Q(P),new rn({color:new Ve(7,4.1,1.7)})));{let B=y.map(([E,N,U])=>{let J=new It(2.6,2.6);return J.rotateY(Math.PI),J.translate(E,N,U-.25),J}),F=new rn({color:new Ve(1,.5,.18),transparent:!0,depthWrite:!1,blending:cr,toneMapped:!1});F.onBeforeCompile=E=>{E.vertexShader=E.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),E.fragmentShader=E.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let O=new Ke(Pt(B),F);O.renderOrder=16,r.add(O)}return R.receiveShadow=z.receiveShadow=z.castShadow=!0,r}var Ns=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Kh({mat:i,leger:e,cube:t,brume:n,grain:s,temps:r}){let a=new Lt,c=(S,C)=>new Promise((w,f)=>new Jt().load("quai/"+S+".webp?v=2",y=>{y.colorSpace=Ct,C&&(y.wrapS=y.wrapT=Yt),y.anisotropy=C?2:1,w(y)},0,f)),[o,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new Wn({map:l});u.onBeforeCompile=S=>{i(S,t),S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(S,6e4)};let d=new Wn({map:o,alphaTest:.36,side:2});d.alphaToCoverage=!0,d.onBeforeCompile=S=>{i(S,t),S.uniforms.tps=r,S.vertexShader=S.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),S.fragmentShader=S.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(S,6e4)};let h=29,p=()=>(h=h*16807%2147483647)/2147483647,x=()=>p()*2-1,b=(S,C,w,f,y=1,P=.7)=>{let A=new Hn(S.map(J=>new Y(...J))),z=Math.max(4,S.length*3),$=C>.12?11:6,H=[],Q=[],B=[],F=[],O=[],E=A.computeFrenetFrames(z,!1),N=A.getLength();for(let J=0;J<=z;J++){let k=J/z,ie=A.getPointAt(k),L=(C+(w-C)*Math.pow(k,.8))*(1+(C>.2?.75*Math.exp(-k*16):0));for(let D=0;D<=$;D++){let j=D/$*6.2832,I=E.normals[J].clone().multiplyScalar(Math.cos(j)).addScaledVector(E.binormals[J],Math.sin(j)),G=C>.15?1+.05*Math.sin(j*3+k*9)+.04*Math.sin(j*5-k*13):1;H.push(ie.x+I.x*L*G,ie.y+I.y*L*G,ie.z+I.z*L*G),B.push(I.x,I.y,I.z),Q.push(D/$*Math.max(1,Math.round(C*6)),k*N*.42),F.push(y+(P-y)*k)}}for(let J=0;J<z;J++)for(let k=0;k<$;k++){let ie=J*($+1)+k,L=ie+$+1;O.push(ie,ie+1,L,L,ie+1,L+1)}let U=new ft;U.setAttribute("position",new je(new Float32Array(H),3)),U.setAttribute("normal",new je(new Float32Array(B),3)),U.setAttribute("uv",new je(new Float32Array(Q),2)),U.setAttribute("om",new je(new Float32Array(F),1)),U.setIndex(O),f.push(U)},g=S=>{let C=[],w=[],f=[],y=[],P=[],A=[],z=[11.2,10,12.1][S],$=[.9,-1.3,.5][S],H=z*.64,Q=[5.2,4.7,5.7][S],F=[$*1.15*.86,H,$*.18];b([[0,-.1,0],[$*.1,H*.25,.05],[$*.46,H*.55,-.08],[$*.8,H*.82,.1],F],.3,.19,C,.75,.95);let O=[],E=[5,4,6][S];for(let D=0;D<E;D++){let j=D/E*6.283+p()*.6,I=Q*(.38+.14*p()),G=[F[0]+Math.cos(j)*I,z*.865+p()*.3,F[2]+Math.sin(j)*I];b([[F[0]+x()*.03,H-.35,F[2]],[F[0]+Math.cos(j)*I*.3,H+(G[1]-H)*.42,F[2]+Math.sin(j)*I*.3],[F[0]+Math.cos(j)*I*.68,H+(G[1]-H)*.8,F[2]+Math.sin(j)*I*.68],G],.125,.055,C,.85,.5);for(let Z=0;Z<4;Z++){let X=j+(Z-1.5)*.42+x()*.15,ee=Q*(.66+.24*p()),se=[F[0]+Math.cos(X)*ee,z*.895+x()*.16-ee/Q*.25,F[2]+Math.sin(X)*ee];b([[F[0]+Math.cos(j)*I*.62,H+(G[1]-H)*.74,F[2]+Math.sin(j)*I*.62],[(G[0]+se[0])/2,(G[1]+se[1])/2-.12,(G[2]+se[2])/2],se],.05,.018,C,.55,.35),O.push(se)}O.push(G)}let N=[];for(let D of O)N.push([D[0],D[1]+.28,D[2],.85+p()*.35]);for(let D=0;D<30;D++){let j=D*2.39996,I=Math.sqrt((D+.5)/30)*Q*.86;N.push([F[0]+Math.cos(j)*I+x()*.25,z-.25-I/Q*(I/Q)*.55+p()*.22,F[2]+Math.sin(j)*I+x()*.25,.8+p()*.42])}let U=new Y,J=new Y,k=new Y,ie=new Y;for(let[D,j,I,G]of N){let Z=Math.round(17*G);for(let X=0;X<Z;X++){let ee=1-1.62*(X+.5)/Z,se=Math.sqrt(Math.max(0,1-ee*ee)),me=X*2.39996+D*3;ie.set(Math.cos(me)*se,ee,Math.sin(me)*se);let oe=D+ie.x*G*.72,re=j+ie.y*G*.4,W=I+ie.z*G*.72;k.copy(ie),k.x+=x()*.5,k.y+=.25+x()*.4,k.z+=x()*.5,k.normalize(),U.set(x(),x()*.5,x()).cross(k).normalize(),J.copy(k).cross(U);let xe=G*(.46+.2*p()),Me=p()*4|0,we=Me%2*.5+.004,He=(Me>>1)*.5+.004,Ae=w.length/3,Ce=(oe-F[0])/Q,Ye=(W-F[2])/Q,te=Math.min(1,Math.hypot(Ce,Ye)),dt=Math.min(1,Math.max(.05,.3+.52*ie.y+.25*te+(re-z*.93)*.22));for(let[be,Le]of[[-1,-1],[1,-1],[1,1],[-1,1]]){w.push(oe+(U.x*be+J.x*Le)*xe,re+(U.y*be+J.y*Le)*xe,W+(U.z*be+J.z*Le)*xe);let _e=new Y(ie.x*.8+Ce*.5+(U.x*be+J.x*Le)*.35,ie.y*.75+.35+(U.y*be+J.y*Le)*.35,ie.z*.8+Ye*.5+(U.z*be+J.z*Le)*.35).normalize();f.push(_e.x,_e.y,_e.z),y.push(we+(be+1)/2*.492,He+(Le+1)/2*.492),P.push(Math.min(1,Math.max(.03,dt+Le*.04)))}A.push(Ae,Ae+1,Ae+2,Ae,Ae+2,Ae+3)}}let L=new ft;return L.setAttribute("position",new je(new Float32Array(w),3)),L.setAttribute("normal",new je(new Float32Array(f),3)),L.setAttribute("uv",new je(new Float32Array(y),2)),L.setAttribute("om",new je(new Float32Array(P),1)),L.setIndex(A),[Pt(C),L]},m=new lt,M=new zt,R=new Y(0,1,0);for(let S=0;S<3;S++){let C=Ns.filter(y=>y[2]===S),[w,f]=g(S);for(let[y,P]of[[w,u],[f,d]]){let A=new Gi(y,P,C.length);C.forEach(([z,$,,H,Q],B)=>{m.compose(new Y(z,0,$),M.setFromAxisAngle(R,Q),new Y(H,H,H)),A.setMatrixAt(B,m)}),A.frustumCulled=!1,A.renderOrder=P===d?3:2,a.add(A)}}{let S=[];for(let[P,A]of Ns){let z=($,H,Q,B,F)=>{let O=new Nt(H-$,F,B-Q);O.translate(($+H)/2,F/2,(Q+B)/2),S.push(O)};for(let $ of[-1,1]){z(P-.85,P+.85,A+$*.85-.05,A+$*.85+.05,.03),z(P+$*.85-.05,P+$*.85+.05,A-.85,A+.85,.03);for(let H=0;H<5;H++)z(P+$*(.38+H*.1)-.018,P+$*(.38+H*.1)+.018,A-.8,A+.8,.022)}}let C=new xt({color:"#1c2022",roughness:.7});C.onBeforeCompile=P=>{e(P,t),n(P,6e4)},a.add(new Ke(Pt(S),C));let w=Ns.map(([P,A,,z])=>{let $=new It(11*z,7);return $.rotateX(-Math.PI/2),$.translate(P+.8,.016,A+1.1),$}),f=new rn({color:"#0a0805",transparent:!0,depthWrite:!1});f.onBeforeCompile=P=>{P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let y=new Ke(Pt(w),f);y.renderOrder=11,a.add(y)}return a}var dx=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function Vo(i,e,t,n){let s=[];for(let o=0;o<e.length;o+=3){let l=e[o],u=e[o+1],d=e[o+2],h=i[u*3]-i[l*3],p=i[u*3+1]-i[l*3+1],x=i[u*3+2]-i[l*3+2],b=i[d*3]-i[l*3],g=i[d*3+1]-i[l*3+1],m=i[d*3+2]-i[l*3+2],M=p*m-x*g,R=x*b-h*m,S=h*g-p*b,C=(i[l*3]+i[u*3]+i[d*3])/3,w=(i[l*3+1]+i[u*3+1]+i[d*3+1])/3,f=(i[l*3+2]+i[u*3+2]+i[d*3+2])/3;if(!dx.some(([A,z])=>M*(A-C)+R*(1.7-w)+S*(z-f)>0))continue;let y=Math.max(i[l*3+2],i[u*3+2],i[d*3+2]),P=Math.max(i[l*3+1],i[u*3+1],i[d*3+1]);y>n&&(P-1.7)/y<=.14||s.push([l,u,d,f])}s.sort((o,l)=>o[3]-l[3]),e.length=0;for(let[o,l,u]of s)e.push(o,l,u);let r=new Int32Array(i.length/3).fill(-1),a=t.map(()=>[]),c=0;for(let o=0;o<e.length;o++){let l=e[o];r[l]<0&&(r[l]=c++,t.forEach(([u,d],h)=>{for(let p=0;p<d;p++)a[h].push(u[l*d+p])})),e[o]=r[l]}t.forEach(([o],l)=>{o.length=0;for(let u of a[l])o.push(u)})}var Jh=66;async function $h({mat:i,cube:e,brume:t,grain:n}){let s=new Lt,r=97,a=()=>(r=r*16807%2147483647)/2147483647,c=()=>a()*2-1,o=I=>I[a()*I.length|0],l=new Ve,u=(I,G=Yt,Z)=>new Promise((X,ee)=>new Jt().load(I,se=>{se.colorSpace=Z?Ct:Bt,se.wrapS=se.wrapT=G,se.anisotropy=2,X(se)},0,ee)),[d,h]=await Promise.all([u("tex/tuiles.jpg",Yt,1),u("quai/mur.webp?v=1",nn)]),p=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let x=document.createElement("canvas");x.width=1024,x.height=512;{let I=x.getContext("2d");I.fillStyle="#777",I.fillRect(0,0,1024,512),p.forEach(([G,Z,X],ee)=>{let se=ee%2*512,me=(ee>>1)*128;I.fillStyle=Z,I.fillRect(se,me,512,128),I.strokeStyle=X,I.globalAlpha=.5,I.lineWidth=4,I.strokeRect(se+12,me+12,488,104),I.globalAlpha=1,I.fillStyle=X,I.font="700 74px Oswald",I.letterSpacing="5px",I.textAlign="center",I.textBaseline="middle",I.fillText(G,se+258,me+69,452);for(let oe=0;oe<26;oe++)I.fillStyle=`rgba(40,26,14,${.05+a()*.12})`,I.fillRect(se+a()*512,me+a()*60,1+a()*4,30+a()*70)})}let b=new ri(x);b.colorSpace=Ct,b.anisotropy=4;let g=[],m=[],M=[],R=[],S=[],C=[],w=(I,G,Z,X,ee,se,me,oe,re=0)=>{let W=g.length/3;l.set(me),[I,G,Z,X].forEach((xe,Me)=>{g.push(...xe),m.push(...ee),M.push(...se[Me]),R.push(l.r,l.g,l.b),S.push(oe,re)}),C.push(W,W+1,W+2,W,W+2,W+3)},f=(I,G,Z=0,X=0)=>[[Z,X],[Z+I,X],[Z+I,X+G],[Z,X+G]],y=(I,G,Z,X,ee,se,me,oe,re)=>w([G,Z,ee],[I,Z,ee],[I,X,ee],[G,X,ee],[0,0,-1],re||f(G-I,X-Z,-G,Z),se,me,oe),P=(I,G,Z,X,ee,se,me,oe,re=0,W)=>{y(I,G,Z,X,ee,me,oe,re,W);let xe=se-ee,Me=X-Z;w([I,Z,ee],[I,Z,se],[I,X,se],[I,X,ee],[-1,0,0],f(xe,Me),me,oe,re),w([G,Z,se],[G,Z,ee],[G,X,ee],[G,X,se],[1,0,0],f(xe,Me),me,oe,re),w([G,X,ee],[I,X,ee],[I,X,se],[G,X,se],[0,1,0],f(G-I,xe),me,oe,re),w([I,Z,ee],[G,Z,ee],[G,Z,se],[I,Z,se],[0,-1,0],f(G-I,xe),me,oe,re)},A=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],z=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],$="#756b5a",H="#14171a",Q="#4a5054",B=(I,G,Z,X,ee,se,me,oe)=>{let re=1+(a()*997|0),W=a();y(I-Z/2,I+Z/2,G,G+X,ee-.012,"#ffffff",2,re,f(1,1));let xe=.13,Me=ee-.055;P(I-Z/2-xe,I-Z/2,G-.02,G+X+xe,Me,ee,me,1),P(I+Z/2,I+Z/2+xe,G-.02,G+X+xe,Me,ee,me,1),P(I-Z/2,I+Z/2,G+X,G+X+xe,Me,ee,me,1),P(I-Z/2-xe-.06,I+Z/2+xe+.06,G-.11,G-.02,ee-.16,ee,me,1),oe>1&&W>.5&&P(I-.14,I+.14,G+X+.01,G+X+xe+.07,ee-.1,ee,me,1);let we=a(),He=Z/2;if(we<.52)for(let Ae of[-1,1]){let Ce=I+Ae*(Z/2+.05),Ye=I+Ae*(Z/2+.05+He),te=a()<.25?.16:.03;w([Math.max(Ce,Ye),G,ee-.07-(Ye>Ce?te:0)],[Math.min(Ce,Ye),G,ee-.07-(Ye>Ce?0:te)],[Math.min(Ce,Ye),G+X,ee-.07-(Ye>Ce?0:te)],[Math.max(Ce,Ye),G+X,ee-.07-(Ye>Ce?te:0)],[Ae*.1*(te>.1?2:0),0,-1],f(He,X),se,3,re),w([Math.max(Ce,Ye),G,ee-.06],[Math.max(Ce,Ye),G,ee-.06],[Math.max(Ce,Ye),G+X,ee-.06],[Math.max(Ce,Ye),G+X,ee-.06],[1,0,0],f(.04,X),se,3,re)}else if(we<.8)for(let Ae of[0,1])y(I-Z/2+Ae*He+.012,I-Z/2+(Ae+1)*He-.012,G+.01,G+X-.01,ee-.045,se,3,re,f(He,X));else for(let Ae of[-1,1]){let Ce=I+Ae*Z/2,Ye=He*.55,te=He*.84,dt=[[Ce,ee-.03],[Ce-Ae*Ye*.35,ee-.03-te]],be=dt[0][0]>dt[1][0]?dt:[dt[1],dt[0]];w([be[0][0],G,be[0][1]],[be[1][0],G,be[1][1]],[be[1][0],G+X,be[1][1]],[be[0][0],G+X,be[0][1]],[-Ae*.9,0,-.43],f(He,X),se,3,re)}},F=(I,G,Z,X,ee)=>{for(let oe of[0,.1,.95])P(I,G,Z+oe,Z+oe+(oe===.95?.045:.025),X-ee-.025,X-ee,H,4);let me=Math.round((G-I)/.125);for(let oe=0;oe<=me;oe++){let re=I+(G-I)*oe/me;y(re-.009,re+.009,Z,Z+.95,X-ee-.012,H,4)}for(let oe of[I,G])for(let re of[.1,.95])P(oe-.012,oe+.012,Z+re,Z+re+.03,X-ee,X,H,4)},O=(I,G,Z,X,ee,se)=>{let oe=Z-.62;w([G,oe,X-1.25],[I,oe,X-1.25],[I,Z,X-.03],[G,Z,X-.03],[0,.9,-.45],f(G-I,1.3),ee,10,se),y(I,G,oe-.24,oe,X-1.25,ee,10,se,f(G-I,.24,0,1.3));for(let re of[I,G])w([re,oe,X-1.25],[re,Z,X],[re,Z,X],[re,oe,X-.02],[re===I?-1:1,0,0],f(.1,.1),ee,10,se)},E=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],N=0,U=[],J=(I,G,Z)=>{let X=I+G,ee=Math.max(2,Math.round(G/2.38)),se=G/ee,me=A[(Z*4+2)%9],oe=z[(Z*3+1)%7],re=a()<.35?"#8a7f6c":$,W=Jh+(a()<.3?.12:0),xe=[4.05,3.45,3.15,2.75],Me=a()<.28?2:a()<.75?3:4,we=1+(a()*97|0),He=xe[0],Ae=xe.slice(1,1+Math.min(3,Me)).reduce((be,Le)=>be+Le,xe[0])+(Me>3?2.5:0)+.35;if(y(I,X,0,Ae,W,me,0,we),w([I,0,W],[I,0,W+12],[I,Ae,W+12],[I,Ae,W],[-1,0,0],f(12,Ae),me,0,we),w([X,0,W+12],[X,0,W],[X,Ae,W],[X,Ae,W+12],[1,0,0],f(12,Ae),me,0,we),U.push([I,X,Ae]),P(I,X,0,.55,W-.05,W,"#4c463b",1),P(I,X,xe[0]-.16,xe[0],W-.1,W,re,1),a()<.45)for(let be of[I+.02,X-.34])for(let Le=0;Le<(Ae-.7)/.42;Le++)P(be+(Le%2?.06:0),be+.32-(Le%2?0:.06),.56+Le*.42,.94+Le*.42,W-.035,W,re,1);for(let be=1;be<=Me;be++){let Le=be>3?2.5:xe[be],_e=be===1?2.28:be===2?1.95:be===3?1.55:1.05,$e=be>3?.82:1.04,Ge=He+(be===1?.42:be===2?.72:be===3?.66:.78),K=be===1&&ee>=3&&a()<.42;for(let _=0;_<ee;_++){let v=I+se*(_+.5);if(B(v,Ge,$e,_e,W,oe,re,be),(be===1&&!K&&a()<.6||be===2&&a()<.35)&&F(v-.62,v+.62,Ge-.02,W,.2),be>1&&a()<.1){let q=o(["#8d8b84","#9a968c"]);P(v+.72,v+1.42,Ge-.15,Ge+.32,W-.32,W,q,4)}if(be>1&&be<4&&a()<.11){let q=Ge-.28;P(v-.95,v+.95,q,q+.012,W-.52,W-.505,"#55595c",4);for(let ae=-.85;ae<.7;){let ce=.28+a()*.4,ge=.4+a()*.5;y(v+ae,v+ae+ce,q-ge,q,W-.51,o(E),11,a()*50,f(ce,ge)),ae+=ce+.05+a()*.12}}}if(K){P(I+se*.28,X-se*.28,Ge-.2,Ge-.06,W-.78,W,re,1);for(let _=0;_<ee;_++){let v=I+se*(_+.5);for(let q of[-.42,.42])P(v+q-.07,v+q+.07,Ge-.52,Ge-.2,W-.52,W,re,1)}if(F(I+se*.3,X-se*.3,Ge-.06,W,.74),a()<.8)for(let _=I+se*.5;_<X-se*.5;_+=.5+a()*1.4)P(_,_+.34,Ge-.06,Ge+.16,W-.66,W-.44,"#6a3722",1),P(_-.05,_+.39,Ge+.16,Ge+.42+a()*.22,W-.7,W-.4,"#2b3a1d",12)}He+=Le,be<Me&&a()<.6&&P(I,X,He-.06,He+.05,W-.06,W,re,1)}P(I,X,Ae-.38,Ae-.2,W-.2,W,"#8a5a42",6),P(I,X,Ae-.2,Ae,W-.4,W,"#8a5a42",6);let Ce=2.5,Ye=W-.55;w([X+.04,Ae+.02,Ye],[I-.04,Ae+.02,Ye],[I-.04,Ae+Ce,W+6],[X+.04,Ae+Ce,W+6],[0,.93,-.36],f(G,6.9),"#ffffff",5,we),y(I-.04,X+.04,Ae-.02,Ae+.09,Ye,"#7a4330",6);for(let be of[I,X])w([be,Ae,W],[be,Ae,W+12],[be,Ae+Ce,W+6],[be,Ae+Ce,W+6],[be===I?-1:1,0,0],f(3,1),me,0,we);if(P(I,X,Ae+.03,Ae+.12,Ye-.1,Ye-.01,Q,4),P(I+.1,I+.2,.5,Ae-.1,W-.17,W-.07,Q,4),a()<.85){let be=I+G*(.2+.6*a()),Le=Ae+Ce*.62,_e=1.3+a()*.7;P(be,be+.95,Le,Le+_e,W+4,W+4.6,"#7b5a48",0,we),P(be-.06,be+1.01,Le+_e,Le+_e+.1,W+3.94,W+4.66,$,1);for(let $e=0;$e<3;$e++)P(be+.1+$e*.28,be+.28+$e*.28,Le+_e+.1,Le+_e+.42,W+4.2,W+4.38,"#8a4a33",1)}if(a()<.7){let be=I+G*(.15+.7*a()),Le=Ae+Ce*.75,_e=2.1+a();y(be-.02,be+.02,Le,Le+_e,W+5,H,4),y(be-.62,be+.62,Le+_e-.1,Le+_e-.07,W+5,H,4);for(let $e=0;$e<6;$e++)y(be-.56+$e*.22,be-.545+$e*.22,Le+_e-.3+$e*.012,Le+_e+.12-$e*.012,W+5,H,4)}let te=a()<.55&&N<p.length,dt=xe[0]-.16;if(te){let be=N++,Le=p[be][1],_e=a()<.5?0:1,$e=I+.28,Ge=X-.28;P($e,Ge,.12,dt-.1,W-.14,W,Le,13,we);let K=_e?$e+.16:Ge-1.16;y(K,K+1,.16,2.72,W-.155,"#ffffff",9,we,f(1,1));let _=_e?K+1.14:$e+.16,v=_e?Ge-.16:K-.14,q=Math.max(1,Math.round((v-_)/1.9));for(let ge=0;ge<q;ge++){let ve=_+(v-_)*ge/q+.04,he=_+(v-_)*(ge+1)/q-.04;y(ve,he,.72,2.72,W-.155,"#ffffff",7,we+ge,f(he-ve,2))}let ae=Math.min(4.2,Ge-$e-.5),ce=($e+Ge)/2;y(ce-ae/2,ce+ae/2,2.86,2.86+ae*.18,W-.16,"#ffffff",8,0,(()=>{let ge=be%2*.5,ve=1-((be>>1)+1)*.25;return[[ge,ve],[ge+.5,ve],[ge+.5,ve+.25],[ge,ve+.25]]})()),a()<.72&&O(_-.1,v+.1,2.86,W-.16,o(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),we)}else for(let be=0;be<ee;be++){let Le=I+se*(be+.5),_e=a();if(be===0||_e<.18)P(Le-.66,Le+.66,.1,2.95,W-.06,W,re,1),y(Le-.52,Le+.52,.12,2.25,W-.07,o(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,we),y(Le-.52,Le+.52,2.3,2.82,W-.07,"#ffffff",2,1+(a()*997|0),f(1,.5));else if(_e<.72){let $e=Math.min(1,se/2-.14);P(Le-$e-.1,Le+$e+.1,.1,3.1,W-.05,W,re,1),y(Le-$e,Le+$e,.1,2.98,W-.06,o(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(a()*97|0),f($e*2,2.9))}else{B(Le,1.25,.95,1.5,W,oe,re,1);for(let $e=0;$e<7;$e++)y(Le-.42+$e*.14-.01,Le-.42+$e*.14+.01,1.27,2.73,W-.09,H,4)}}};{let I=-63,G=0;for(;I<63;){let Z=a()<.68?6.9+a()*.9:a()<.6?9.3+a()*1.2:4.9+a()*.5;J(I,Z,G++),I+=Z+.02}}let k=(I,G,Z,X,ee,se)=>{let me=l.set(o(A)).multiplyScalar(.9+.25*a()).getStyle(),oe=1+(a()*97|0),re=I+Z,W=se+ee;y(I,re,se,W,G,me,20,oe,f(Z,ee)),w([I,se,G],[I,se,G+X],[I,W,G+X],[I,W,G],[-1,0,0],f(X,ee),me,20,oe+7),w([re,se,G+X],[re,se,G],[re,W,G],[re,W,G+X],[1,0,0],f(X,ee),me,20,oe+3);let xe=1.2+X*.11,Me=G+X/2;if(a()<.8){w([re+.2,W-.1,G-.5],[I-.2,W-.1,G-.5],[I-.2,W+xe,Me],[re+.2,W+xe,Me],[0,.95,-.31],f(Z,X*.55),"#ffffff",5,oe),y(I-.2,re+.2,W-.3,W-.08,G-.45,"#7a4330",6);for(let we of[I,re])w([we,W,G],[we,W,G+X],[we,W+xe,Me],[we,W+xe,Me],[we===I?-1:1,0,0],f(1,1),me,0,oe)}else P(I,re,W,W+.9,G,G+.25,me,0,oe),a()<.6&&P(I+Z*.3,I+Z*.55,W,W+2.5,G+3,G+6,me,0,oe);if(a()<.8){let we=I+Z*(.15+.6*a()),He=1.2+a();P(we,we+1,W+xe*.5,W+xe+He*.6,Me-.8,Me-.2,"#7b5a48",0,oe)}if(a()<.5){let we=I+Z*a();y(we-.03,we+.03,W+xe*.7,W+xe+2,Me,H,4),y(we-.6,we+.6,W+xe+1.8,W+xe+1.86,Me,H,4)}};for(let[I,G,Z,X,ee]of[[66,0,13,-175,-63],[66,0,13,63,175]]){let se=X;for(;se<ee;){let me=7+a()*5;k(se,I,Math.min(me,ee-se)-.03,12,Z*(.8+.35*a()),G),se+=me}}for(let[I,G,Z,X]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let ee=-I*1.5;for(;ee<I*1.5;){let se=(7+a()*8)*X;a()>.05&&k(ee,I+a()*4,se-.05,11,Z*(.72+.5*a()),G),ee+=se}}Vo(g,C,[[g,3],[m,3],[M,2],[R,3],[S,2]],80);let ie=new ft;for(let[I,G,Z]of[["position",g,3],["normal",m,3],["uv",M,2],["teinte",R,3],["genre",S,2]])ie.setAttribute(I,new je(new Float32Array(G),Z));ie.setIndex(C);let L=Ns.map(([I,G,Z,X])=>{let ee=[11.2,10,12.1][Z]*X,se=(Jh-G)/.9;return new yt(I+se*.4+[.9,-1.3,.5][Z]*.9*X,ee*.915-se*.15,[5.2,4.7,5.7][Z]*X*.93,I+se*.4)}),D=new Wn({map:d});D.onBeforeCompile=I=>{Object.assign(I.uniforms,{mur:{value:h},gra:{value:n},ens:{value:b},omb:{value:L}}),I.vertexShader=I.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),I.fragmentShader=I.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP;flat varying vec2 vG;uniform sampler2D mur,gra,ens;uniform vec4 omb[${Ns.length}];float rgF;vec3 feu;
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(I,e),I.fragmentShader=I.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(I,34e3,50)};let j=new Ke(ie,D);return j.renderOrder=5,s.add(j),s.userData={tri:C.length/3},s}async function Qh({mat:i,cube:e,brume:t,grain:n}){let s=new Lt,r=61,a=()=>(r=r*16807%2147483647)/2147483647,c=()=>a()*2-1,o=new Ve,l=-62,u=312,d=(F,O)=>Math.sin(F*.041+O*.02)*3.1+Math.sin(F*.093-O*.07+1.3)*1.9+Math.sin(F*.21+O*.16)*.9+Math.sin(F*.47-O*.39)*.45,h=(F,O)=>{let E=(F-l)/74,N=(O-u)/66,U=(F-165)/120,J=(F+300)/130,k=(O-330)/80,ie=Math.max(0,(O-195)/60);return(84*Math.exp(-(E*E+N*N)*.95)+46*Math.exp(-(U*U+k*k))+52*Math.exp(-(J*J+k*k))+d(F,O)*Math.min(1,ie)+12)*Math.min(1,.25+ie)},p=[],x=[],b=[],g=[],m=[],M=[],R=(F,O,E,N,U)=>{N&&F.applyMatrix4(N);let J=p.length/3,k=F.attributes.position,ie=F.attributes.normal,L=F.attributes.uv;o.set(E);for(let D=0;D<k.count;D++){p.push(k.getX(D),k.getY(D),k.getZ(D)),x.push(ie.getX(D),ie.getY(D),ie.getZ(D));let j=L?L.getX(D):0,I=L?L.getY(D):0;b.push(...U?U(j,I,D):[j,I]),g.push(o.r,o.g,o.b),m.push(O)}if(F.index)for(let D of F.index.array)M.push(J+D);else for(let D=0;D<k.count;D++)M.push(J+D)};{let E=[],N=[];for(let J=0;J<=24;J++)for(let k=0;k<=110;k++){let ie=k/110*2-1,L=l+40+Math.sign(ie)*(Math.abs(ie)*150+Math.pow(Math.abs(ie),3)*330),D=196+Math.pow(J/24,1.1)*150;E.push(L,h(L,D),D)}for(let J=0;J<24;J++)for(let k=0;k<110;k++){let ie=J*111+k,L=ie+110+1;N.push(ie,L,ie+1,ie+1,L,L+1)}let U=new ft;U.setAttribute("position",new je(new Float32Array(E),3)),U.setIndex(N),U.computeVertexNormals(),R(U,0,"#8d8674")}{let O=[],E=[],N=J=>{let k=Math.abs(J);return 142+56*Math.exp(-Math.pow((J-210)/150,2))+66*Math.exp(-Math.pow((J+330)/170,2))-62*Math.exp(-Math.pow((J+70)/130,2))+15*Math.abs(Math.sin(J*.021+.4))+9*Math.abs(Math.sin(J*.057))+3*Math.sin(J*.16)+1.6*Math.sin(J*.41)-k*.02};for(let J=0;J<=170;J++){let k=-880+1760*J/170,ie=N(k);for(let L=0;L<=5;L++){let D=L/5;O.push(k+(D<1?Math.sin(k*.09+L*2.1)*9:0),ie*Math.pow(D,.8)+(D>0&&D<1?Math.sin(k*.13+L*1.7)*5:0),520+D*85+Math.sin(k*.07+L)*9+Math.abs(Math.sin(k*.045+L*.5))*34*(1-D*.6))}}for(let J=0;J<170;J++)for(let k=0;k<5;k++){let ie=J*6+k;E.push(ie,ie+1,ie+6,ie+6,ie+1,ie+7)}let U=new ft;U.setAttribute("position",new je(new Float32Array(O),3)),U.setIndex(E),U.computeVertexNormals(),R(U.toNonIndexed(),1,"#a39c8c")}let S=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],C=new lt;for(let F=0;F<620;F++){let O=205+Math.pow(a(),.8)*92,E=l+40+c()*(O*.95),N=h(E,O),U=Math.hypot((E-l)/46,(O-u)/58);if(N<16||U<.72||a()<Math.max(0,(N-38)/46))continue;let J=6+a()*6,k=5.5+a()*6,ie=7+a()*3;if((N+k+2-1.7)/O<.165)continue;let L=c()*.35,D=S[a()*7|0];C.makeRotationY(L).setPosition(E,N-1.5,O);let j=new Nt(J,k+1.5,ie);j.translate(0,(k+1.5)/2,0);let I=[ie,ie,J,J,J,J];R(j,2,D,C.clone(),(Z,X,ee)=>[Z*I[ee>>2]/2.6,X*(k+1.5)/3+(ee>>2===2||ee>>2===3?-9:0)]);let G=new pt(.01,1,1,4,1,!0);G.rotateY(Math.PI/4),G.scale(J*.76,1.8,ie*.76),G.translate(0,k+2.3,0),R(G.toNonIndexed(),3,"#7a4634",C.clone())}for(let F=0;F<520;F++){let O=a()*6.283,E=Math.sqrt(a()),N=l+Math.cos(O)*E*96,U=u-18+Math.sin(O)*E*72,J=h(N,U);if(U<206||Math.hypot((N-l)/30,(U-u)/20)<1||U>u+22)continue;let k=(a()<.35?2.6:1.3)*(.7+.6*a());if((J+k*2-1.7)/U<.165)continue;let ie=new oi(k,k>2?1:0),L=ie.attributes.position,D=ie.attributes.normal;for(let j=0;j<L.count;j++){let I=L.getX(j),G=L.getY(j),Z=L.getZ(j),X=Math.hypot(I,G,Z),ee=.78+.4*Math.abs(Math.sin(Math.round(I*7/k)*1.7+Math.round(G*7/k)*3.1+Math.round(Z*7/k)*2.3+F));L.setXYZ(j,I*ee,G*ee*.72,Z*ee),D.setXYZ(j,I/X,G/X+.2,Z/X)}ie.translate(N,J+k*.45,U),R(ie,4,a()<.5?"#2c3a20":"#3a4526")}let w=.86,f=h(l,u)-3,y=new lt().makeRotationY(.42).scale(new Y(w,w,w)).setPosition(l,f,u),P=new lt,A=(F,O,E,N,U=0)=>(P.makeRotationY(U).setPosition(O,E,N),F.applyMatrix4(P),F),z=(F,O,E,N,U,J,k,ie="#ffffff",L=0,D=0)=>{let j=new Nt(O-F,N-E,J-U);j.translate((F+O)/2,(E+N)/2,(U+J)/2),R(j,k,ie,y,(I,G,Z)=>{let X=Z>>2;return X<2?[I*(D||L),G]:X<4?[0,-9]:[I*L,G]})},$=(F,O,E,N,U,J,k)=>{let ie=new Nt(1,1,1),L=ie.attributes.position;for(let j=0;j<L.count;j++){let I=L.getX(j)>0,G=L.getY(j)>0,Z=L.getZ(j)>0,X=G?0:k;L.setXYZ(j,I?O+X:F-X,G?J:U,Z?N+X:E-X)}let D=ie.toNonIndexed();D.computeVertexNormals(),R(D,7,"#ffffff",y)};$(-31,27,-19,17,-10,7.5,3.2),$(-38,-20,-13,12,-10,4.5,3),$(16,35,-14,13,-10,5,3),$(-12,10,-25,-15,-10,3.5,2.6),z(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),z(-31.5,27.5,7.5,8.6,16.9,17.5,10),z(-38.4,-31,4.5,5.5,-13.4,-12.9,10),z(27,35.4,5,6,-14.4,-13.9,10);for(let F=0;F<7;F++)$(-27+F*8.4,-25.4+F*8.4,-20.6,-18,-10,5.6,1.4);z(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),z(-20.6,20.6,14.5,15.3,-11.1,11.1,10),z(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),z(-16.5,9,25,25.9,-9.1,9.1,10),z(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),z(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let F=new pt(6,6,25.4,4,1,!1,Math.PI/4);F.scale(.42,1,1),F.rotateZ(Math.PI/2),A(F,-3.5,30.1,0),R(F,8,"#ffffff",y)}z(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),z(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let F=new pt(6.2,6.2,10.5,20,1,!0);R(A(F,18.4,20.2,0),6,"#ffffff",y,(E,N)=>[E*9,N]);let O=new Gt(6.2,18,8,0,6.2832,0,1.5708);O.scale(1,.62,1),R(A(O,18.4,25.5,0),8,"#ffffff",y)}{let F=new pt(6.1,6.1,2.2,8);R(A(F,13,29.4,0,.39),5,"#ffffff",y,()=>[0,0]);let O=new pt(5.5,5.5,6.2,24,1,!0);R(A(O,13,33.4,0),6,"#ffffff",y,(ie,L)=>[ie*12,L]);let E=new pt(6,5.9,.7,24);R(A(E,13,36.8,0),10,"#ffffff",y);let N=new Gt(5.5,32,14,0,6.2832,0,1.5708);N.scale(1,1.12,1);let U=N.attributes.position;for(let ie=0;ie<U.count;ie++){let L=Math.atan2(U.getZ(ie),U.getX(ie)),D=1+.035*Math.pow(Math.abs(Math.cos(L*6)),10);U.setX(ie,U.getX(ie)*D),U.setZ(ie,U.getZ(ie)*D)}N.computeVertexNormals(),R(A(N,13,37,0),8,"#ffffff",y,(ie,L)=>[ie*12,L]);let J=new pt(.75,.95,2,10);R(A(J,13,43.9,0),10,"#ffffff",y);let k=new Gt(.55,10,8);R(A(k,13,45.3,0),9,"#ffffff",y),z(12.9,13.1,45.6,47.9,-.1,.1,9),z(12.9,13.1,46.9,47.1,-.7,.7,9)}{z(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),z(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),z(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),z(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),z(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),z(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),z(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),z(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let k of[-1,1])for(let ie of[-1,1]){let L=new Si([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(D=>new Oe(...D)),8);R(A(L,-20.5+k*(5.2-.3),43.1,ie*(5.2-.3)),10,"#ffffff",y)}for(let[k,ie,L,D,j,I]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let G=new pt(D,L,ie-k,16,1);R(A(G,-20.5,(k+ie)/2,0),j,"#ffffff",y,(Z,X,ee)=>I&&ee<34?[Z*I,X]:[0,-9])}let E=new Si([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map(k=>new Oe(...k)),18),N=E.attributes.position;for(let k=0;k<N.count;k++){let ie=Math.atan2(N.getZ(k),N.getX(k)),L=N.getY(k),D=L<5.8?1+.07*Math.sin(ie*9+L*.8):1;N.setX(k,N.getX(k)*D*(L>5&&L<7.5?1.15:1)),N.setZ(k,N.getZ(k)*D*.86)}E.computeVertexNormals(),R(A(E,-20.5,54.4,0),9,"#ffffff",y);let U=new Gt(.62,10,8);U.scale(.8,1.5,.8),R(A(U,-20.5+1.15,61.1,-.75),9,"#ffffff",y);let J=new Gt(.36,10,8);R(A(J,-20.5+1.15,62.2,-.8),9,"#ffffff",y)}for(let F=0;F<9;F++)z(-9+F*.5,-3-F*.1,-9+F*1.4,-8+F*1.4,-31+F*1.5,-24,10);Vo(p,M,[[p,3],[x,3],[b,2],[g,3],[m,1]],0);let H=new ft;for(let[F,O,E]of[["position",p,3],["normal",x,3],["uv",b,2],["teinte",g,3],["genre",m,1]])H.setAttribute(F,new je(new Float32Array(O),E));H.setIndex(M);let Q=new Wn({map:n});Q.onBeforeCompile=F=>{F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${f.toFixed(2)})/${w.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(F,e),t(F,3e5,60)};let B=new Ke(H,Q);return B.renderOrder=6,s.add(B),s}var Cr=new URLSearchParams(location.search),fi=i=>document.getElementById(i),Fs=fi("vue"),wt=new No({canvas:Fs,antialias:!0,powerPreference:"high-performance"});wt.toneMapping=lr;wt.toneMappingExposure=1.42;var $t=new ii,Nn=new ln(62,1,.05,900),Ji=new Y(-.4,.15,-.9).normalize(),on=new or("#ffb878",4.4);on.position.copy(Ji).multiplyScalar(50);$t.add(on,on.target);$t.environmentIntensity=.8;$t.fog=new $s("#caa081",.0052);$t.fog.color.setRGB(.66,.55,.435);var px=new Jt,Us=(i,e,t)=>new Promise((n,s)=>px.load("quai/"+i+".webp?v=3",r=>{r.colorSpace=e?Ct:Bt,r.wrapS=r.wrapT=t,r.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,wt.capabilities.getMaxAnisotropy()),n(r)},0,s)),sf={value:new Y(.5,.5,.5)},Rt=null,di=null;async function mx(){Rt=await Fh(wt,Ji,"quai/nuages.webp?v=1"),$t.add(Rt.voute);let i=performance.now(),e=0;for(;!Rt.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());af(),di=await Oh("quai/vagues.webp?v=1",Ji,Rt,yl[Cr.get("mer")]?Cr.get("mer"):"clapot"),$t.add(di.mer),await gx()}var An=null,rf={value:0};async function gx(){let i=[0,1,2,3,4,5].map(()=>new Y),e=new Uint16Array(2560*4),t=16;for(let m=0;m<t;m++){let M=(m+.5)/t,R=M*M*Math.PI/2,S=Math.cos(R)*M*Math.PI/t*2*Math.PI/160;wt.readRenderTargetPixels(Rt.cible,0,Math.floor(M*896),2560,1,e);for(let C=0;C<2560;C+=16){let w=(C/2560-.5)*2*Math.PI,f=[Math.sin(w)*Math.cos(R),0,Math.sin(R),0,-Math.cos(w)*Math.cos(R),0],y=[0,1,2].map(P=>Ti.fromHalfFloat(e[C*4+P])*S);f[1]=-f[0],f[5]=-f[4];for(let P=0;P<6;P++)f[P]>0&&(i[P].x+=y[0]*f[P],i[P].y+=y[1]*f[P],i[P].z+=y[2]*f[P])}}let n=new Y(.17,.135,.105);for(let m of[0,1,4,5])i[m].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let m of i)m.multiplyScalar(1.02);An=await Hh(wt,Ji,{coque:Cr.get("coque"),cube:i}),wt.shadowMap.enabled=!0,wt.shadowMap.type=Hi,wt.shadowMap.autoUpdate=!1,wt.shadowMap.needsUpdate=!0;let s=new Y(24,3,0);on.target.position.copy(s),on.position.copy(s).addScaledVector(Ji,140),on.updateMatrixWorld(),on.target.updateMatrixWorld();let r=new lt().lookAt(on.position,s,new Y(0,1,0)).setPosition(on.position).invert(),a=new Y(1e9,1e9,1e9),c=a.clone().negate(),o=new Y;for(let m of[[-13,75,-1.5,22,-18,1],[-24,46,0,5,0,35]])for(let M=0;M<8;M++)o.set(m[M&1],m[2+(M>>1&1)],m[4+(M>>2)]).applyMatrix4(r),a.min(o),c.max(o);let l=on.shadow.camera;l.left=a.x,l.right=c.x,l.bottom=a.y,l.top=c.y,l.near=-c.z-5,l.far=-a.z+5,l.updateProjectionMatrix(),on.shadow.mapSize.set(2048,1024),on.shadow.bias=-6e-4,on.shadow.normalBias=.05,on.shadow.radius=2.2,on.castShadow=!0,$t.traverse(m=>{m.isMesh&&m.material.isMeshStandardMaterial&&(m.receiveShadow=!0)});let u=new ii,d=new Zt({side:kt,depthWrite:!1,vertexShader:Rt.dome.vertexShader,fragmentShader:Rt.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Rt.carte},b:{value:Rt.carte},f:{value:1},s:{value:Ji}}}),h=new Ke(Rt.voute.geometry,d);u.add(h);let p=new Ke(new It(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new rn({color:new Ve().setRGB(.17,.135,.105)}));u.add(p);let x=wt.toneMapping;wt.toneMapping=0;let b=new Yi(wt),g=b.fromScene(u,0,.1,900,{size:128}).texture;An.vitres.material.envMap=g,An.vitres.material.envMapIntensity=1.25,$t.add(An.G),rf.value=1,di&&(di.m.uniforms.bat.value=1),wt.toneMapping=x,b.dispose();{let m=await Us("grain_b",0,Yt),M=Cr.get("fond")||"g";M>"f"?Ii.add(await Qh({mat:Oo,cube:i,brume:Ki,grain:m})):Ii.add(await Wh(M==="b"?"b":"a",{leger:hi,cube:i,pieces:An.pieces.material,brume:Ki,grain:m,sansCloture:M>"b",sansRoute:M>"c",sansPins:M>"d",sansVille:M>"e"})),M>"e"&&Ii.add(await $h({mat:Oo,cube:i,brume:Ki,grain:m})),M>"d"&&Ii.add(await Kh({mat:Oo,leger:hi,cube:i,brume:Ki,grain:m,temps:qo})),M>"c"&&Ii.add(await Zh({leger:hi,cube:i,brume:Ki,usure:An.cq,grain:m})),M>"b"&&Ii.add(await Xh({leger:hi,cube:i,usure:An.cq,grain:m})),$t.add(Ii),wt.shadowMap.needsUpdate=!0}}function af(){let i=new ii,e=new Zt({side:kt,depthWrite:!1,vertexShader:Rt.dome.vertexShader,fragmentShader:Rt.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:Ji}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Rt.carte;let t=new Ke(Rt.voute.geometry,e);i.add(t);let n=wt.toneMapping;wt.toneMapping=0;let s=new Yi(wt),r=s.fromScene(i,0,.1,900,{size:512});wt.toneMapping=n,$t.environment=r.texture,s.dispose();let a=new Y,c=new Uint16Array(2560*4),o=10;for(let l=0;l<o;l++){let u=(l+.5)/o,d=u*u*Math.PI/2,h=Math.sin(d)*Math.cos(d)*u*Math.PI/o*2*Math.PI/160;wt.readRenderTargetPixels(Rt.cible,0,Math.floor(u*896),2560,1,c);for(let p=0;p<2560;p+=16)a.x+=Ti.fromHalfFloat(c[p*4])*h,a.y+=Ti.fromHalfFloat(c[p*4+1])*h,a.z+=Ti.fromHalfFloat(c[p*4+2])*h}sf.value.copy(a).multiplyScalar($t.environmentIntensity),window.__irr=a}var xx={get value(){return Rt?Rt.dome.uniforms.a.value:null}},vx={get value(){return Rt?Rt.dome.uniforms.b.value:null}},_x={get value(){return Rt?Rt.dome.uniforms.f.value:0}},Ki=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:xx,cb:vx,cf:_x}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},jh=(Cr.get("fond")||"g")>"c"?33.76:1500;async function yx(){let[i,e,t,n,s]=await Promise.all([Us("sol",1,nn),Us("relief",0,nn),Us("masque",0,nn),Us("grain_b",0,Yt),Us("grain_c",0,Yt)]),r=new It(3e3,jh);r.rotateX(-Math.PI/2),r.translate(0,0,jh/2);let a=r.attributes.uv,c=r.attributes.position;for(let g=0;g<c.count;g++)a.setXY(g,(c.getX(g)+20)/40,1-c.getZ(g)/33);let o=new xt({map:i,roughness:.9,metalness:0});o.onBeforeCompile=g=>{Object.assign(g.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:s},tps:qo,uIrr:sf,uBat:rf}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Ki(g)},$t.add(new Ke(r,o));let l=[],u=[],d=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let g=0;g<=1;g++)for(let[m,M]of h)l.push(g?1500:-1500,M,m),d.push(((g?1500:-1500)+20)/40,1-Math.min(1.1,.02-M*.5)/33);let p=h.length;for(let g=0;g<p-1;g++)u.push(g,g+1,p+g,p+g,g+1,p+g+1);let x=new ft;x.setAttribute("position",new je(new Float32Array(l),3)),x.setAttribute("uv",new je(new Float32Array(d),2)),x.setIndex(u),x.computeVertexNormals();let b=new xt({map:i,roughness:.85,side:2});b.onBeforeCompile=g=>Ki(g),$t.add(new Ke(x,b))}var qo={value:0},_t={x:0,z:28,a:0,b:-.16,vx:0,vz:0},Bs={},ef=0,Ho=fi("manche"),of=fi("bout");function Mx(i,e){Bs[i.pointerId]=e}Fs.addEventListener("pointerdown",i=>{Fs.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(Bs).some(t=>t.g);Mx(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(Ho.style.left=i.clientX-58+"px",Ho.style.top=i.clientY-58+"px",Ho.classList.add("on")),fi("mot").classList.remove("on")});Fs.addEventListener("pointermove",i=>{let e=Bs[i.pointerId];if(e&&(e.g||(_t.a-=(i.clientX-e.x)*.0052,_t.b=Math.max(-1.35,Math.min(.55,_t.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,s=Math.hypot(t,n),r=Math.min(1,46/(s||1));of.style.transform=`translate(${t*r}px,${n*r}px)`}});var cf=i=>{let e=Bs[i.pointerId];e&&e.g&&(Ho.classList.remove("on"),of.style.transform=""),delete Bs[i.pointerId]};Fs.addEventListener("pointerup",cf);Fs.addEventListener("pointercancel",cf);var vn=Math.min(2,devicePixelRatio||1);function Rr(){wt.setPixelRatio(vn),wt.setSize(innerWidth,innerHeight,!1),Nn.aspect=innerWidth/innerHeight,Nn.fov=innerHeight>innerWidth?66:52,Nn.updateProjectionMatrix()}addEventListener("resize",Rr);Rr();var Ii=new Lt;function Sx(){let i=Nn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*Nn.aspect),t=Math.abs(_t.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,s=1,r=-1;if(n>3)s=-1,r=1;else for(let o=0;o<=12;o++){let l=Math.cos(_t.a-n+n*o/6);l<s&&(s=l),l>r&&(r=l)}let a=s<.01,c=r>-.01;Ii.visible=a,An&&(An.G.visible=c||_t.z<4),di&&(di.mer.visible=c)}function Tl(i){let e=0,t=0;for(let u of Object.values(Bs))if(u.g){let d=u.x-u.x0,h=u.y-u.y0,p=Math.hypot(d,h);if(p>6){let x=Math.min(1,(p-6)/40)/p;e=d*x,t=h*x}}let n=Math.cos(_t.a),s=Math.sin(_t.a),r=3.1,a=(e*n+t*s)*r,c=(-e*s+t*n)*r,o=1-Math.exp(-i*9);if(_t.vx+=(a-_t.vx)*o,_t.vz+=(c-_t.vz)*o,_t.x=Math.max(-19.5,Math.min(19.5,_t.x+_t.vx*i)),_t.z=Math.max(.45,Math.min(32.5,_t.z+_t.vz*i)),An)for(let u of An.BO){let d=_t.x-u,h=_t.z-.78,p=Math.hypot(d,h)||.001;p<.72&&(_t.x=u+d/p*.72,_t.z=Math.max(.45,.78+h/p*.72))}let l=Math.hypot(_t.vx,_t.vz);ef+=l*i*4.3,Nn.position.set(_t.x,1.66+Math.sin(ef*2)*.012*Math.min(1,l),_t.z),Nn.rotation.set(_t.b,_t.a,0,"YXZ"),window.__pret&&Sx()}var tf=0,Ar=0,Tr=0,Wo=0,Er=0,Yo=!1,Xo=5,wr=0,wl=3,nf=vn,bl=Math.min(1.15,vn);function lf(i){if(wl>0){wl--;return}wr>0&&wr--,i<53?(Er=0,++Wo>1&&(Wo=0,wr>0?(Xo=Math.min(600,Xo*4),wr=0,vn=Math.max(bl,vn-.1),Rr()):Yo?vn>bl&&(vn=Math.max(bl,vn-.2),Rr()):Yo=!0)):(Wo=0,i>=57&&vn<nf-.01?++Er>=Xo&&(Er=0,wr=5,vn=Math.min(nf,vn+.1),Rr()):Er=0)}document.addEventListener("visibilitychange",()=>{wl=2,Wo=Er=Ar=Tr=0});function El(i){let e=(i-tf)/1e3||0,t=Math.min(.05,e);if(tf=i,qo.value+=t,Tl(t),di&&(di.m.uniforms.t.value=qo.value),Rt&&(Rt.avance(t),(!Yo||Ar&1)&&Rt.carreau()),wt.render($t,Nn),e<1&&(Ar++,Tr+=e),Tr>1){let n=Ar/Tr;fi("ips").textContent=Math.round(n)+" images/s \xB7 "+vn.toFixed(1),lf(n),Ar=Tr=0}Al||requestAnimationFrame(El)}var Al=0;Promise.all([yx(),mx()]).then(()=>{Tl(0),wt.render($t,Nn),fi("mot").classList.add("on"),setTimeout(()=>fi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(El)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();fi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",fi("mot").classList.add("on")});window.__q={bat:()=>An,regle(i){return lf(i),[+vn.toFixed(2),Yo,Xo]},mer:()=>di,J:_t,cam:Nn,ciel:()=>Rt,sc:$t,so:on,gl:wt,ambiance:af,voir(i,e,t,n){Al=1,Object.assign(_t,{x:i,z:e,a:t,b:n,vx:0,vz:0}),Tl(0),wt.render($t,Nn)},info:wt.info,reprend(){Al=0,requestAnimationFrame(El)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
