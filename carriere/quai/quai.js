var kh=0,Bl=1,Vh=2;var sr=1,Hh=2,Kr=3,Vi=0,Kt=1,Xt=2,_i=0,Jr=1,yi=2,Ol=3,zl=4,Wh=5;var or=100,qh=101,Xh=102,Yh=103,Zh=104,$h=200,Kh=201,Jh=202,Qh=203,Gl=204,kl=205,jh=206,ef=207,tf=208,nf=209,rf=210,sf=211,of=212,af=213,cf=214,sa=0,oa=1,aa=2,Lr=3,ca=4,la=5,ua=6,ha=7,za=0,lf=1,uf=2,ti=0,Vl=1,Hl=2,Wl=3,ql=4,Xl=5,Js=6,Yl=7,Al="attached",hf="detached",Zl=300,Mi=301,Hi=302,Qs=303,js=304,nn=1e3,Cn=1001,$t=1002,kt=1003,Ga=1004;var $l=1005;var Wt=1006,ff=1007;var bi=1008;var sn=1009,Kl=1010,Jl=1011,Qr=1012,ka=1013,Xn=1014,fn=1015,Tn=1016,Va=1017,Ha=1018,ar=1020,Ql=35902,jl=35899,eu=1021,tu=1022,yn=1023,Qn=1026,ni=1027,jr=1028,Wa=1029,Wi=1030,qa=1031;var Xa=1033,eo=33776,to=33777,no=33778,io=33779,Ya=35840,Za=35841,$a=35842,Ka=35843,Ja=36196,Qa=37492,ja=37496,ec=37488,tc=37489,ro=37490,nc=37491,ic=37808,rc=37809,sc=37810,oc=37811,ac=37812,cc=37813,lc=37814,uc=37815,hc=37816,fc=37817,dc=37818,pc=37819,mc=37820,gc=37821,xc=36492,vc=36494,_c=36495,yc=36283,Mc=36284,so=36285,bc=36286;var Ts=2300,fa=2301,na=2302,Tl=2303,El=2400,Rl=2401,Cl=2402;var df=3200;var oo=0,pf=1,Ft="",_t="srgb",Es="srgb-linear",Rs="linear",Rt="srgb";var ia=7680;var mf=519,gf=512,xf=513,vf=514,nu=515,_f=516,yf=517,iu=518,ru=519,Mf=35044;var su="300 es",Pn=2e3,Dr=2001;function np(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ip={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ip.Float16Array=Float16Array);function rp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=Nr("canvas");return i.style.display="block",i}var ju={},Ur=null;function ou(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function Sf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Sf(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=Sf(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Jn(...i){let e=i.join(" ");e in ju||(ju[e]=!0,nt(...i))}function wf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Af={[sa]:sa,[aa]:ua,[ca]:ca,[Lr]:la,[oa]:oa,[ua]:aa,[ha]:ha,[la]:Lr},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Kc=Math.PI/180,da=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[e&255]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[t&63|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function sp(i,e){return(i%e+e)%e}function Jc(i,e,t){return(1-t)*i+t*e}function Sc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function au(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function op(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ap(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=au(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,c){let a=n[r+0],l=n[r+1],u=n[r+2],f=n[r+3],h=s[o+0],m=s[o+1],x=s[o+2],E=s[o+3];if(f!==E||a!==h||l!==m||u!==x){let v=a*h+l*m+u*x+f*E;v<0&&(h=-h,m=-m,x=-x,E=-E,v=-v);let d=1-c;if(v<.9995){let b=Math.acos(v),P=Math.sin(b);d=Math.sin(d*b)/P,c=Math.sin(c*b)/P,a=a*d+h*c,l=l*d+m*c,u=u*d+x*c,f=f*d+E*c}else{a=a*d+h*c,l=l*d+m*c,u=u*d+x*c,f=f*d+E*c;let b=1/Math.sqrt(a*a+l*l+u*u+f*f);a*=b,l*=b,u*=b,f*=b}}e[t]=a,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let c=n[r],a=n[r+1],l=n[r+2],u=n[r+3],f=s[o],h=s[o+1],m=s[o+2],x=s[o+3];return e[t]=c*x+u*f+a*m-l*h,e[t+1]=a*x+u*h+l*f-c*m,e[t+2]=l*x+u*m+c*h-a*f,e[t+3]=u*x-c*f-a*h-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,c=Math.cos,a=Math.sin,l=c(n/2),u=c(r/2),f=c(s/2),h=a(n/2),m=a(r/2),x=a(s/2);switch(o){case"XYZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"YXZ":this._x=h*u*f+l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"ZXY":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f-h*m*x;break;case"ZYX":this._x=h*u*f-l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f+h*m*x;break;case"YZX":this._x=h*u*f+l*m*x,this._y=l*m*f+h*u*x,this._z=l*u*x-h*m*f,this._w=l*u*f-h*m*x;break;case"XZY":this._x=h*u*f-l*m*x,this._y=l*m*f-h*u*x,this._z=l*u*x+h*m*f,this._w=l*u*f+h*m*x;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],c=t[5],a=t[9],l=t[2],u=t[6],f=t[10],h=n+c+f;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-a)*m,this._y=(s-l)*m,this._z=(o-r)*m}else if(n>c&&n>f){let m=2*Math.sqrt(1+n-c-f);this._w=(u-a)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+l)/m}else if(c>f){let m=2*Math.sqrt(1+c-n-f);this._w=(s-l)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(a+u)/m}else{let m=2*Math.sqrt(1+f-n-c);this._w=(o-r)/m,this._x=(s+l)/m,this._y=(a+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=t._x,a=t._y,l=t._z,u=t._w;return this._x=n*u+o*c+r*l-s*a,this._y=r*u+o*a+s*c-n*l,this._z=s*u+o*l+n*a-r*c,this._w=o*u-n*c-r*a-s*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,c=this.dot(e);c<0&&(n=-n,r=-r,s=-s,o=-o,c=-c);let a=1-t;if(c<.9995){let l=Math.acos(c),u=Math.sin(l);a=Math.sin(a*l)/u,t=Math.sin(t*l)/u,this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this._onChangeCallback()}else this._x=this._x*a+n*t,this._y=this._y*a+r*t,this._z=this._z*a+s*t,this._w=this._w*a+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},oe=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,c=e.z,a=e.w,l=2*(o*r-c*n),u=2*(c*t-s*r),f=2*(s*n-o*t);return this.x=t+a*l+o*f-c*u,this.y=n+a*u+c*l-s*f,this.z=r+a*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,c=t.y,a=t.z;return this.x=r*a-s*c,this.y=s*o-n*a,this.z=n*c-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qc.copy(this).projectOnVector(e),this.sub(Qc)}reflect(e){return this.sub(Qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qc=new oe,eh=new wt,at=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,s,o,c,a,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l)}set(e,t,n,r,s,o,c,a,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=c,u[3]=t,u[4]=s,u[5]=a,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[3],a=n[6],l=n[1],u=n[4],f=n[7],h=n[2],m=n[5],x=n[8],E=r[0],v=r[3],d=r[6],b=r[1],P=r[4],g=r[7],U=r[2],I=r[5],p=r[8];return s[0]=o*E+c*b+a*U,s[3]=o*v+c*P+a*I,s[6]=o*d+c*g+a*p,s[1]=l*E+u*b+f*U,s[4]=l*v+u*P+f*I,s[7]=l*d+u*g+f*p,s[2]=h*E+m*b+x*U,s[5]=h*v+m*P+x*I,s[8]=h*d+m*g+x*p,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8];return t*o*u-t*c*l-n*s*u+n*c*a+r*s*l-r*o*a}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=u*o-c*l,h=c*a-u*s,m=l*s-o*a,x=t*f+n*h+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/x;return e[0]=f*E,e[1]=(r*l-u*n)*E,e[2]=(c*n-r*o)*E,e[3]=h*E,e[4]=(u*t-r*a)*E,e[5]=(r*s-c*t)*E,e[6]=m*E,e[7]=(n*a-l*t)*E,e[8]=(o*t-n*s)*E,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,c){let a=Math.cos(s),l=Math.sin(s);return this.set(n*a,n*l,-n*(a*o+l*c)+o+e,-r*l,r*a,-r*(-l*o+a*c)+c+t,0,0,1),this}scale(e,t){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(e,t)),this}rotate(e){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-e)),this}translate(e,t){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jc=new at,th=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nh=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cp(){let i={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Rt&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Rt&&(r.r=Ir(r.r),r.g=Ir(r.g),r.b=Ir(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ft?Rs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Es]:{primaries:e,whitePoint:n,transfer:Rs,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:e,whitePoint:n,transfer:Rt,toXYZ:th,fromXYZ:nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),i}var xt=cp();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gr,pa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{gr===void 0&&(gr=Nr("canvas")),gr.width=e.width,gr.height=e.height;let r=gr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lp=0,Fr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,c=r.length;o<c;o++)r[o].isDataTexture?s.push(el(r[o].image)):s.push(el(r[o]))}else s=el(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function el(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var up=0,tl=new oe,hn=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Cn,r=Cn,s=Wt,o=bi,c=yn,a=sn,l=i.DEFAULT_ANISOTROPY,u=Ft){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=cr(),this.name="",this.source=new Fr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=c,this.internalFormat=null,this.type=a,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nn:e.x=e.x-Math.floor(e.x);break;case Cn:e.x=e.x<0?0:1;break;case $t:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nn:e.y=e.y-Math.floor(e.y);break;case Cn:e.y=e.y<0?0:1;break;case $t:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=Zl;hn.DEFAULT_ANISOTROPY=1;var yt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ht(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,a=e.elements,l=a[0],u=a[4],f=a[8],h=a[1],m=a[5],x=a[9],E=a[2],v=a[6],d=a[10];if(Math.abs(u-h)<.01&&Math.abs(f-E)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+E)<.1&&Math.abs(x+v)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,g=(m+1)/2,U=(d+1)/2,I=(u+h)/4,p=(f+E)/4,y=(x+v)/4;return P>g&&P>U?P<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(P),r=I/n,s=p/n):g>U?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=I/r,s=y/r):U<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(U),n=p/s,r=y/s),this.set(n,r,s,t),this}let b=Math.sqrt((v-x)*(v-x)+(f-E)*(f-E)+(h-u)*(h-u));return Math.abs(b)<.001&&(b=1),this.x=(v-x)/b,this.y=(f-E)/b,this.z=(h-u)/b,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ma=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yt(0,0,e,t),this.scissorTest=!1,this.viewport=new yt(0,0,e,t),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new hn({width:e,height:t,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++){let c=this.textures[s],a=c.images?c.images[0]:c.image;a.width=e,a.height=t,a.depth=n,c.isData3DTexture!==!0&&(c.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Fr(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends ma{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},nr=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Br=class extends hn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kt,this.minFilter=kt,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,s,o,c,a,l,u,f,h,m,x,E,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,c,a,l,u,f,h,m,x,E,v)}set(e,t,n,r,s,o,c,a,l,u,f,h,m,x,E,v){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=r,d[1]=s,d[5]=o,d[9]=c,d[13]=a,d[2]=l,d[6]=u,d[10]=f,d[14]=h,d[3]=m,d[7]=x,d[11]=E,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xr.setFromMatrixColumn(e,0).length(),s=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),c=Math.sin(n),a=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,m=o*f,x=c*u,E=c*f;t[0]=a*u,t[4]=-a*f,t[8]=l,t[1]=m+x*l,t[5]=h-E*l,t[9]=-c*a,t[2]=E-h*l,t[6]=x+m*l,t[10]=o*a}else if(e.order==="YXZ"){let h=a*u,m=a*f,x=l*u,E=l*f;t[0]=h+E*c,t[4]=x*c-m,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-c,t[2]=m*c-x,t[6]=E+h*c,t[10]=o*a}else if(e.order==="ZXY"){let h=a*u,m=a*f,x=l*u,E=l*f;t[0]=h-E*c,t[4]=-o*f,t[8]=x+m*c,t[1]=m+x*c,t[5]=o*u,t[9]=E-h*c,t[2]=-o*l,t[6]=c,t[10]=o*a}else if(e.order==="ZYX"){let h=o*u,m=o*f,x=c*u,E=c*f;t[0]=a*u,t[4]=x*l-m,t[8]=h*l+E,t[1]=a*f,t[5]=E*l+h,t[9]=m*l-x,t[2]=-l,t[6]=c*a,t[10]=o*a}else if(e.order==="YZX"){let h=o*a,m=o*l,x=c*a,E=c*l;t[0]=a*u,t[4]=E-h*f,t[8]=x*f+m,t[1]=f,t[5]=o*u,t[9]=-c*u,t[2]=-l*u,t[6]=m*f+x,t[10]=h-E*f}else if(e.order==="XZY"){let h=o*a,m=o*l,x=c*a,E=c*l;t[0]=a*u,t[4]=-f,t[8]=l*u,t[1]=h*f+E,t[5]=o*u,t[9]=m*f-x,t[2]=x*f-m,t[6]=c*u,t[10]=E*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hp,e,fp)}lookAt(e,t,n){let r=this.elements;return bn.subVectors(e,t),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Li.crossVectors(n,bn),Li.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Li.crossVectors(n,bn)),Li.normalize(),Ao.crossVectors(bn,Li),r[0]=Li.x,r[4]=Ao.x,r[8]=bn.x,r[1]=Li.y,r[5]=Ao.y,r[9]=bn.y,r[2]=Li.z,r[6]=Ao.z,r[10]=bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],c=n[4],a=n[8],l=n[12],u=n[1],f=n[5],h=n[9],m=n[13],x=n[2],E=n[6],v=n[10],d=n[14],b=n[3],P=n[7],g=n[11],U=n[15],I=r[0],p=r[4],y=r[8],M=r[12],S=r[1],L=r[5],G=r[9],O=r[13],re=r[2],C=r[6],q=r[10],J=r[14],k=r[3],K=r[7],Q=r[11],X=r[15];return s[0]=o*I+c*S+a*re+l*k,s[4]=o*p+c*L+a*C+l*K,s[8]=o*y+c*G+a*q+l*Q,s[12]=o*M+c*O+a*J+l*X,s[1]=u*I+f*S+h*re+m*k,s[5]=u*p+f*L+h*C+m*K,s[9]=u*y+f*G+h*q+m*Q,s[13]=u*M+f*O+h*J+m*X,s[2]=x*I+E*S+v*re+d*k,s[6]=x*p+E*L+v*C+d*K,s[10]=x*y+E*G+v*q+d*Q,s[14]=x*M+E*O+v*J+d*X,s[3]=b*I+P*S+g*re+U*k,s[7]=b*p+P*L+g*C+U*K,s[11]=b*y+P*G+g*q+U*Q,s[15]=b*M+P*O+g*J+U*X,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],c=e[5],a=e[9],l=e[13],u=e[2],f=e[6],h=e[10],m=e[14],x=e[3],E=e[7],v=e[11],d=e[15],b=a*m-l*h,P=c*m-l*f,g=c*h-a*f,U=o*m-l*u,I=o*h-a*u,p=o*f-c*u;return t*(E*b-v*P+d*g)-n*(x*b-v*U+d*I)+r*(x*P-E*U+d*p)-s*(x*g-E*I+v*p)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[1],o=e[5],c=e[9],a=e[2],l=e[6],u=e[10];return t*(o*u-c*l)-n*(s*u-c*a)+r*(s*l-o*a)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],c=e[5],a=e[6],l=e[7],u=e[8],f=e[9],h=e[10],m=e[11],x=e[12],E=e[13],v=e[14],d=e[15],b=t*c-n*o,P=t*a-r*o,g=t*l-s*o,U=n*a-r*c,I=n*l-s*c,p=r*l-s*a,y=u*E-f*x,M=u*v-h*x,S=u*d-m*x,L=f*v-h*E,G=f*d-m*E,O=h*d-m*v,re=b*O-P*G+g*L+U*S-I*M+p*y;if(re===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/re;return e[0]=(c*O-a*G+l*L)*C,e[1]=(r*G-n*O-s*L)*C,e[2]=(E*p-v*I+d*U)*C,e[3]=(h*I-f*p-m*U)*C,e[4]=(a*S-o*O-l*M)*C,e[5]=(t*O-r*S+s*M)*C,e[6]=(v*g-x*p-d*P)*C,e[7]=(u*p-h*g+m*P)*C,e[8]=(o*G-c*S+l*y)*C,e[9]=(n*S-t*G-s*y)*C,e[10]=(x*I-E*g+d*b)*C,e[11]=(f*g-u*I-m*b)*C,e[12]=(c*M-o*L-a*y)*C,e[13]=(t*L-n*M+r*y)*C,e[14]=(E*P-x*U-v*b)*C,e[15]=(u*U-f*P+h*b)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,c=e.y,a=e.z,l=s*o,u=s*c;return this.set(l*o+n,l*c-r*a,l*a+r*c,0,l*c+r*a,u*c+n,u*a-r*o,0,l*a-r*c,u*a+r*o,s*a*a+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,c=t._z,a=t._w,l=s+s,u=o+o,f=c+c,h=s*l,m=s*u,x=s*f,E=o*u,v=o*f,d=c*f,b=a*l,P=a*u,g=a*f,U=n.x,I=n.y,p=n.z;return r[0]=(1-(E+d))*U,r[1]=(m+g)*U,r[2]=(x-P)*U,r[3]=0,r[4]=(m-g)*I,r[5]=(1-(h+d))*I,r[6]=(v+b)*I,r[7]=0,r[8]=(x+P)*p,r[9]=(v-b)*p,r[10]=(1-(h+E))*p,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(r[0],r[1],r[2]).length(),c=xr.set(r[4],r[5],r[6]).length(),a=xr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Bn.copy(this);let l=1/o,u=1/c,f=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=f,Bn.elements[9]*=f,Bn.elements[10]*=f,t.setFromRotationMatrix(Bn),n.x=o,n.y=c,n.z=a,this}makePerspective(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(n-r),h=(t+e)/(t-e),m=(n+r)/(n-r),x,E;if(a)x=s/(o-s),E=o*s/(o-s);else if(c===Pn)x=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(c===Dr)x=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,c=Pn,a=!1){let l=this.elements,u=2/(t-e),f=2/(n-r),h=-(t+e)/(t-e),m=-(n+r)/(n-r),x,E;if(a)x=1/(o-s),E=o/(o-s);else if(c===Pn)x=-2/(o-s),E=-(o+s)/(o-s);else if(c===Dr)x=-1/(o-s),E=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=x,l[14]=E,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new oe,Bn=new je,hp=new oe(0,0,0),fp=new oe(1,1,1),Li=new oe,Ao=new oe,bn=new oe,ih=new je,rh=new wt,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],c=r[8],a=r[1],l=r[5],u=r[9],f=r[2],h=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ht(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(c,m),this._z=Math.atan2(a,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-ht(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(c,m));break;case"XZY":this._z=Math.asin(-ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(c,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ih.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ih,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dp=0,sh=new oe,vr=new wt,ci=new je,To=new oe,ms=new oe,pp=new oe,mp=new wt,oh=new oe(1,0,0),ah=new oe(0,1,0),ch=new oe(0,0,1),lh={type:"added"},gp={type:"removed"},_r={type:"childadded",child:null},nl={type:"childremoved",child:null},il=!0,rl=!0,vn=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new oe,t=new In,n=new wt,r=new oe(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new je},normalMatrix:{value:new at}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=il,this.matrixWorldAutoUpdate=rl,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.multiply(vr),this}rotateOnWorldAxis(e,t){return vr.setFromAxisAngle(e,t),this.quaternion.premultiply(vr),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(ah,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(ah,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?To.copy(e):To.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(ms,To,this.up):ci.lookAt(To,ms,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),vr.setFromRotationMatrix(ci),this.quaternion.premultiply(vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lh),_r.child=e,this.dispatchEvent(_r),_r.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gp),nl.child=e,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lh),_r.child=e,this.dispatchEvent(_r),_r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,e,pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*n-s[8]*r,s[13]+=n-s[1]*t-s[5]*n-s[9]*r,s[14]+=r-s[2]*t-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(c=>({...c})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(c,a){return c[a.uuid]===void 0&&(c[a.uuid]=a.toJSON(e)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let a=c.shapes;if(Array.isArray(a))for(let l=0,u=a.length;l<u;l++){let f=a[l];s(e.shapes,f)}else s(e.shapes,a)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let a=0,l=this.material.length;a<l;a++)c.push(s(e.materials,this.material[a]));r.material=c}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let c=0;c<this.children.length;c++)r.children.push(this.children[c].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let c=0;c<this.animations.length;c++){let a=this.animations[c];r.animations.push(s(e.animations,a))}}if(t){let c=o(e.geometries),a=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),m=o(e.animations),x=o(e.nodes);c.length>0&&(n.geometries=c),a.length>0&&(n.materials=a),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(c){let a=[];for(let l in c){let u=c[l];delete u.metadata,a.push(u)}return a}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),il=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),rl=e}};vn.DEFAULT_UP=new oe(0,1,0);var ft=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xp={type:"move"},Or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,c=this._targetRay,a=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let E of e.hand.values()){let v=t.getJointPose(E,n),d=this._getHandJoint(l,E);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=u.position.distanceTo(f.position),m=.02,x=.005;l.inputState.pinching&&h>m+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=m-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else a!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:e,target:this})));c!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return c!==null&&(c.visible=r!==null),a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Ki={h:0,s:0,l:0};function sl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xt.workingColorSpace){if(e=sp(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=sl(o,s,e+1/3),this.g=sl(o,s,e),this.b=sl(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],c=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=Tf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=Ir(e.r),this.g=Ir(e.g),this.b=Ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return xt.workingToColorSpace(un.copy(this),e),Math.round(ht(un.r*255,0,255))*65536+Math.round(ht(un.g*255,0,255))*256+Math.round(ht(un.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(un.copy(this),t);let n=un.r,r=un.g,s=un.b,o=Math.max(n,r,s),c=Math.min(n,r,s),a,l,u=(c+o)/2;if(c===o)a=0,l=0;else{let f=o-c;switch(l=u<=.5?f/(o+c):f/(2-o-c),o){case n:a=(r-s)/f+(r<s?6:0);break;case r:a=(s-n)/f+2;break;case s:a=(n-r)/f+4;break}a/=6}return e.h=a,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(un.copy(this),t),e.r=un.r,e.g=un.g,e.b=un.b,e}getStyle(e=_t){xt.workingToColorSpace(un.copy(this),e);let t=un.r,n=un.g,r=un.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(On),this.setHSL(On.h+e,On.s+t,On.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(On),e.getHSL(Ki),On.s===0&&(On.h=Ki.h),Ki.s===0&&(Ki.h=On.h);let n=Jc(On.h,Ki.h,t),r=Jc(On.s,Ki.s,t),s=Jc(On.l,Ki.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},un=new Xe;Xe.NAMES=Tf;var Ps=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var mi=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zn=new oe,li=new oe,ol=new oe,ui=new oe,yr=new oe,Mr=new oe,uh=new oe,al=new oe,cl=new oe,ll=new oe,ul=new yt,hl=new yt,fl=new yt,Is=class i{constructor(e=new oe,t=new oe,n=new oe){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),zn.subVectors(e,t),r.cross(zn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){zn.subVectors(r,t),li.subVectors(n,t),ol.subVectors(e,t);let o=zn.dot(zn),c=zn.dot(li),a=zn.dot(ol),l=li.dot(li),u=li.dot(ol),f=o*l-c*c;if(f===0)return s.set(0,0,0),null;let h=1/f,m=(l*a-c*u)*h,x=(o*u-c*a)*h;return s.set(1-m-x,x,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(e,t,n,r,s,o,c,a){return this.getBarycoord(e,t,n,r,ui)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,ui.x),a.addScaledVector(o,ui.y),a.addScaledVector(c,ui.z),a)}static getInterpolatedAttribute(e,t,n,r,s,o){return ul.setScalar(0),hl.setScalar(0),fl.setScalar(0),ul.fromBufferAttribute(e,t),hl.fromBufferAttribute(e,n),fl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ul,s.x),o.addScaledVector(hl,s.y),o.addScaledVector(fl,s.z),o}static isFrontFacing(e,t,n,r){return zn.subVectors(n,t),li.subVectors(e,t),zn.cross(li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),zn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,c;yr.subVectors(r,n),Mr.subVectors(s,n),al.subVectors(e,n);let a=yr.dot(al),l=Mr.dot(al);if(a<=0&&l<=0)return t.copy(n);cl.subVectors(e,r);let u=yr.dot(cl),f=Mr.dot(cl);if(u>=0&&f<=u)return t.copy(r);let h=a*f-u*l;if(h<=0&&a>=0&&u<=0&&a-u>0)return o=a/(a-u),t.copy(n).addScaledVector(yr,o);ll.subVectors(e,s);let m=yr.dot(ll),x=Mr.dot(ll);if(x>=0&&m<=x)return t.copy(s);let E=m*l-a*x;if(E<=0&&l>=0&&x<=0)return c=l/(l-x),t.copy(n).addScaledVector(Mr,c);let v=u*x-m*f;if(v<=0&&f-u>=0&&m-x>=0)return uh.subVectors(s,r),c=(f-u)/(f-u+(m-x)),t.copy(r).addScaledVector(uh,c);let d=1/(v+E+h);return o=E*d,c=h*d,t.copy(n).addScaledVector(yr,o).addScaledVector(Mr,c)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vn=class{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,c=s.count;o<c;o++)e.isMesh===!0?e.getVertexPosition(o,Gn):Gn.fromBufferAttribute(s,o),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(gs),Ro.subVectors(this.max,gs),br.subVectors(e.a,gs),Sr.subVectors(e.b,gs),wr.subVectors(e.c,gs),!dl(vp,br,Sr,wr,Ro)))return!1;Di.subVectors(Sr,br),Ni.subVectors(wr,Sr),Ji.subVectors(br,wr);let t=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-Ji.z,Ji.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,Ji.z,0,-Ji.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-Ji.y,Ji.x,0];return dl(t,br,Sr,wr,Ro)?(Co.crossVectors(Di,Ni),t=[Co.x,Co.y,Co.z],dl(t,br,Sr,wr,Ro)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Gn=new oe,Eo=new Vn,br=new oe,Sr=new oe,wr=new oe,Di=new oe,Ni=new oe,Ji=new oe,gs=new oe,Ro=new oe,Co=new oe,Qi=new oe,vp=[1,0,0,0,1,0,0,0,1];function dl(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Qi.fromArray(i,s);let c=r.x*Math.abs(Qi.x)+r.y*Math.abs(Qi.y)+r.z*Math.abs(Qi.z),a=e.dot(Qi),l=t.dot(Qi),u=n.dot(Qi);if(Math.max(-Math.max(a,l,u),Math.min(a,l,u))>c)return!1}return!0}var Zt=new oe,Po=new Pe,_p=0,$e=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_p++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mf,this.updateRanges=[],this.gpuType=fn,this.version=0,this._normalizationScale=e!==void 0?au(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):op(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ap(e,this.array)}};var zr=class extends $e{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends $e{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var St=class extends $e{constructor(e,t,n){super(new Float32Array(e),t,n)}},yp=new Vn,xs=new oe,pl=new oe,Hn=class{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):yp.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);let t=xs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(xs,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(pl)),this.expandByPoint(xs.copy(e.center).sub(pl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Mp=0,Rn=new je,ml=new vn,Ar=new oe,Sn=new Vn,vs=new Vn,$n=new oe,Io=new oe,Lo=new oe,st=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(np(e)?Gr:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return ml.lookAt(e),ml.updateMatrix(),this.applyMatrix4(ml.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new St(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Sn.setFromBufferAttribute(s),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Sn.min),Lo.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){let n=this.boundingSphere.center;if(Sn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let c=t[s];vs.setFromBufferAttribute(c),this.morphTargetsRelative?(Io.addVectors(Sn.min,vs.min),Lo.addVectors(Sn.max,vs.max),Sn.expandByPoint(Io),Sn.expandByPoint(Lo)):(Sn.expandByPoint(vs.min),Sn.expandByPoint(vs.max))}Sn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)$n.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared($n));if(t)for(let s=0,o=t.length;s<o;s++){let c=t[s],a=this.morphTargetsRelative;for(let l=0,u=c.count;l<u;l++)$n.fromBufferAttribute(c,l),a&&(Ar.fromBufferAttribute(e,l),$n.add(Ar)),r=Math.max(r,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new $e(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],a=[],l=new Uint8Array(n.count);for(let M=0;M<n.count;M++)c[M]=new oe,a[M]=new oe;let u=new oe,f=new oe,h=new oe,m=new Pe,x=new Pe,E=new Pe,v=new oe,d=new oe;function b(M,S,L){l[M]=l[S]=l[L]=1,u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,S),h.fromBufferAttribute(n,L),m.fromBufferAttribute(s,M),x.fromBufferAttribute(s,S),E.fromBufferAttribute(s,L),f.sub(u),h.sub(u),x.sub(m),E.sub(m);let G=1/(x.x*E.y-E.x*x.y);isFinite(G)&&(v.copy(f).multiplyScalar(E.y).addScaledVector(h,-x.y).multiplyScalar(G),d.copy(h).multiplyScalar(x.x).addScaledVector(f,-E.x).multiplyScalar(G),c[M].add(v),c[S].add(v),c[L].add(v),a[M].add(d),a[S].add(d),a[L].add(d))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let M=0,S=P.length;M<S;++M){let L=P[M],G=L.start,O=L.count;for(let re=G,C=Math.min(e.count,G+O);re<C;re+=3)b(e.getX(re+0),e.getX(re+1),e.getX(re+2))}let g=new oe,U=new oe,I=new oe,p=new oe;function y(M){I.fromBufferAttribute(r,M),p.copy(I);let S=c[M];g.copy(S),g.sub(I.multiplyScalar(I.dot(S))).normalize(),g.lengthSq()===0&&(Math.abs(p.x)<.9?g.set(1,0,0):g.set(0,1,0),g.crossVectors(p,g).normalize()),U.crossVectors(p,S);let G=U.dot(a[M])<0?-1:1;o.setXYZW(M,g.x,g.y,g.z,G)}for(let M=0,S=n.count;M<S;++M)l[M]&&y(M);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let r=new oe,s=new oe,o=new oe,c=new oe,a=new oe,l=new oe,u=new oe,f=new oe;if(e)for(let h=0,m=e.count;h<m;h+=3){let x=e.getX(h+0),E=e.getX(h+1),v=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,E),o.fromBufferAttribute(t,v),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),c.fromBufferAttribute(n,x),a.fromBufferAttribute(n,E),l.fromBufferAttribute(n,v),c.add(u),a.add(u),l.add(u),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z)}else for(let h=0,m=t.count;h<m;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(c,a){let l=c.array,u=c.itemSize,f=c.normalized,h=new l.constructor(a.length*u),m=0,x=0;for(let E=0,v=a.length;E<v;E++){c.isInterleavedBufferAttribute?m=a[E]*c.data.stride+c.offset:m=a[E]*u;for(let d=0;d<u;d++)h[x++]=l[m++]}return new $e(h,u,f)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let c in r){let a=r[c],l=e(a,n);t.setAttribute(c,l)}let s=this.morphAttributes;for(let c in s){let a=[],l=s[c];for(let u=0,f=l.length;u<f;u++){let h=l[u],m=e(h,n);a.push(m)}t.morphAttributes[c]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,a=o.length;c<a;c++){let l=o[c];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let l in a)a[l]!==void 0&&(e[l]=a[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let a in n){let l=n[a];e.data.attributes[a]=l.toJSON(e.data)}let r={},s=!1;for(let a in this.morphAttributes){let l=this.morphAttributes[a],u=[];for(let f=0,h=l.length;f<h;f++){let m=l[f];u.push(m.toJSON(e.data))}u.length>0&&(r[a]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(e.data.boundingSphere=c.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let h=0,m=f.length;h<m;h++)u.push(f[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let c=e.boundingBox;c!==null&&(this.boundingBox=c.clone());let a=e.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var gl=new oe,bp=new oe,Sp=new at,kn=class{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=gl.subVectors(n,t).cross(bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(gl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sp.getNormalMatrix(e),r=this.coplanarPoint(gl).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wp=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Jr,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=kl,this.blendEquation=or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let c in s){let a=s[c];delete a.metadata,o.push(a)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new kn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Pe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fi=new oe,xl=new oe,Do=new oe,No=new oe,kr=class{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xl.copy(e).add(t).multiplyScalar(.5),Do.copy(t).sub(e).normalize(),No.copy(this.origin).sub(xl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Do),c=No.dot(this.direction),a=-No.dot(Do),l=No.lengthSq(),u=Math.abs(1-o*o),f,h,m,x;if(u>0)if(f=o*a-c,h=o*c-a,x=s*u,f>=0)if(h>=-x)if(h<=x){let E=1/u;f*=E,h*=E,m=f*(f+o*h+2*c)+h*(o*f+h+2*a)+l}else h=s,f=Math.max(0,-(o*h+c)),m=-f*f+h*(h+2*a)+l;else h=-s,f=Math.max(0,-(o*h+c)),m=-f*f+h*(h+2*a)+l;else h<=-x?(f=Math.max(0,-(-o*s+c)),h=f>0?-s:Math.min(Math.max(-s,-a),s),m=-f*f+h*(h+2*a)+l):h<=x?(f=0,h=Math.min(Math.max(-s,-a),s),m=h*(h+2*a)+l):(f=Math.max(0,-(o*s+c)),h=f>0?s:Math.min(Math.max(-s,-a),s),m=-f*f+h*(h+2*a)+l);else h=o>0?-s:s,f=Math.max(0,-(o*h+c)),m=-f*f+h*(h+2*a)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(xl).addScaledVector(Do,h),m}intersectSphere(e,t){if(e.radius<0)return null;fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),r=fi.dot(fi)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),c=n-o,a=n+o;return a<0?null:c<0?this.at(a,t):this.at(c,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,c,a,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(c=(e.min.z-h.z)*f,a=(e.max.z-h.z)*f):(c=(e.max.z-h.z)*f,a=(e.min.z-h.z)*f),n>a||c>r)||((c>n||n!==n)&&(n=c),(a<r||r!==r)&&(r=a),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,r,s){let o=this.origin,c=this.direction,a=c.x,l=c.y,u=c.z,f=e.x-o.x,h=e.y-o.y,m=e.z-o.z,x=t.x-o.x,E=t.y-o.y,v=t.z-o.z,d=n.x-o.x,b=n.y-o.y,P=n.z-o.z,g=Math.abs(a),U=Math.abs(l),I=Math.abs(u),p,y,M,S,L,G,O,re,C,q,J,k;if(g>=U&&g>=I?(M=a,G=f,C=x,k=d,a>=0?(p=l,y=u,S=h,L=m,O=E,re=v,q=b,J=P):(p=u,y=l,S=m,L=h,O=v,re=E,q=P,J=b)):U>=I?(M=l,G=h,C=E,k=b,l>=0?(p=u,y=a,S=m,L=f,O=v,re=x,q=P,J=d):(p=a,y=u,S=f,L=m,O=x,re=v,q=d,J=P)):(M=u,G=m,C=v,k=P,u>=0?(p=a,y=l,S=f,L=h,O=x,re=E,q=d,J=b):(p=l,y=a,S=h,L=f,O=E,re=x,q=b,J=d)),M===0)return null;let K=p/M,Q=y/M,X=1/M,$=S-K*G,se=L-Q*G,B=O-K*C,Z=re-Q*C,te=q-K*k,he=J-Q*k,z=te*Z-he*B,T=$*he-se*te,V=B*se-Z*$;if(r){if(z<0||T<0||V<0)return null}else if((z<0||T<0||V<0)&&(z>0||T>0||V>0))return null;let N=z+T+V;if(N===0)return null;let H=X*(z*G+T*C+V*k);return(N>0?H<0:H>0)?null:this.at(H/N,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ot=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hh=new je,ji=new kr,Uo=new Hn,fh=new oe,Fo=new oe,Bo=new oe,Oo=new oe,dh=new oe,ph=new oe,mh=new oe,zo=new Pe,Go=new Pe,ko=new Pe,vl=new yt,Vo=new yt,gh=new oe,Ho=new oe,Oe=class extends vn{constructor(e=new st,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],c=r.morphTargetsRelative;n.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(o&&a){Vo.setScalar(0);for(let l=0,u=o.length;l<u;l++){let f=a[l];f!==0&&(vl.fromBufferAttribute(o[l],t),c?Vo.addScaledVector(vl,f):Vo.addScaledVector(vl.sub(n),f))}n.add(Vo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(Uo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Uo,fh)===null||ji.origin.distanceToSquared(fh)>(e.far-e.near)**2))&&(hh.copy(s).invert(),ji.copy(e.ray).applyMatrix4(hh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,c=s.index,a=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,m=s.drawRange;if(c!==null)if(Array.isArray(o))for(let x=0,E=h.length;x<E;x++){let v=h[x],d=o[v.materialIndex],b=Math.max(v.start,m.start),P=Math.min(c.count,Math.min(v.start+v.count,m.start+m.count));for(let g=b,U=P;g<U;g+=3){let I=c.getX(g),p=c.getX(g+1),y=c.getX(g+2);r=Wo(this,d,e,n,l,u,f,I,p,y),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),E=Math.min(c.count,m.start+m.count);for(let v=x,d=E;v<d;v+=3){let b=c.getX(v),P=c.getX(v+1),g=c.getX(v+2);r=Wo(this,o,e,n,l,u,f,b,P,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(a!==void 0)if(Array.isArray(o))for(let x=0,E=h.length;x<E;x++){let v=h[x],d=o[v.materialIndex],b=Math.max(v.start,m.start),P=Math.min(a.count,Math.min(v.start+v.count,m.start+m.count));for(let g=b,U=P;g<U;g+=3){let I=g,p=g+1,y=g+2;r=Wo(this,d,e,n,l,u,f,I,p,y),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{let x=Math.max(0,m.start),E=Math.min(a.count,m.start+m.count);for(let v=x,d=E;v<d;v+=3){let b=v,P=v+1,g=v+2;r=Wo(this,o,e,n,l,u,f,b,P,g),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}};function Ap(i,e,t,n,r,s,o,c){let a;if(e.side===Kt?a=n.intersectTriangle(o,s,r,!0,c):a=n.intersectTriangle(r,s,o,e.side===Vi,c),a===null)return null;Ho.copy(c),Ho.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ho);return l<t.near||l>t.far?null:{distance:l,point:Ho.clone(),object:i}}function Wo(i,e,t,n,r,s,o,c,a,l){i.getVertexAttribute("position",c,Fo),i.getVertexAttribute("position",a,Bo),i.getVertexAttribute("position",l,Oo);let u=Ap(i,e,t,n,Fo,Bo,Oo,gh);if(u){let f=new oe;Is.getBarycoord(gh,Fo,Bo,Oo,f),r&&(i.getVertexAttribute("uv",c,zo),i.getVertexAttribute("uv",a,Go),i.getVertexAttribute("uv",l,ko),u.uv=new Pe().addScaledVector(zo,f.x).addScaledVector(Go,f.y).addScaledVector(ko,f.z)),s&&(i.getVertexAttribute("uv1",c,zo),i.getVertexAttribute("uv1",a,Go),i.getVertexAttribute("uv1",l,ko),u.uv1=new Pe().addScaledVector(zo,f.x).addScaledVector(Go,f.y).addScaledVector(ko,f.z)),o&&(i.getVertexAttribute("normal",c,dh),i.getVertexAttribute("normal",a,ph),i.getVertexAttribute("normal",l,mh),u.normal=new oe().addScaledVector(dh,f.x).addScaledVector(ph,f.y).addScaledVector(mh,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:c,b:a,c:l,normal:new oe,materialIndex:0};Is.getNormal(Fo,Bo,Oo,h.normal),u.face=h,u.barycoord=f}return u}var _s=new yt,xh=new yt,vh=new yt,_h=new yt,ys=new yt,qo=new oe,_l=new Hn,yh=new je,yl=new kr,Ls=class extends Oe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Al,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingBox.expandByPoint(qo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,qo),this.boundingSphere.expandByPoint(qo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(r),e.ray.intersectsSphere(_l)!==!1&&(yh.copy(r).invert(),yl.copy(e.ray).applyMatrix4(yh),!(this.boundingBox!==null&&yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yl)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ys.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ys),n.x=ys.x,n.y=ys.y,n.z=ys.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Al?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():nt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;xh.fromBufferAttribute(r.attributes.skinIndex,e),vh.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(_s.copy(t),t.set(0,0,0,0)):(_s.set(t.x,t.y,t.z,1),t.set(0,0,0)),_s.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=vh.getComponent(s);if(o!==0){let c=xh.getComponent(s);_h.copy(_s).applyMatrix4(n.boneInverses[c]).applyMatrix4(n.bones[c].matrixWorld),t.addScaledVector(_h,o)}}return t.isVector4&&(t.w=_s.w),t.applyMatrix4(this.bindMatrixInverse)}},Vr=class extends vn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Hr=class extends hn{constructor(e=null,t=1,n=1,r,s,o,c,a,l=kt,u=kt,f,h){super(null,o,c,a,l,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mh=new je,Tp=new je,Ds=class i{constructor(e=[],t=[]){this.uuid=cr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){nt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let c=e[s]?e[s].matrixWorld:Tp;Mh.multiplyMatrices(c,t[s]),Mh.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Hr(t,e,e,yn,fn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(nt("Skeleton: No bone found with UUID:",s),o=new Vr),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let c=n[r];e.boneInverses.push(c.toArray())}return e}},gi=class extends $e{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new je,bh=new je,Xo=[],Sh=new Vn,Ep=new je,Ms=new Oe,bs=new Hn,on=class extends Oe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Ep)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Sh.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Sh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),bs.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let c=0;c<n.length;c++)n[c]=r[o+c]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ms.geometry=this.geometry,Ms.material=this.material,Ms.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),e.ray.intersectsSphere(bs)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Tr),bh.multiplyMatrices(n,Tr),Ms.matrixWorld=bh,Ms.raycast(e,Xo);for(let o=0,c=Xo.length;o<c;o++){let a=Xo[o];a.instanceId=s,a.object=this,t.push(a)}Xo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Hr(new Float32Array(r*this.count),r,this.count,jr,fn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let c=this.geometry.morphTargetsRelative?1:1-o,a=r*e;return s[a]=c,s.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},er=new Hn,Rp=new Pe(.5,.5),Yo=new oe,Fi=class{constructor(e=new kn,t=new kn,n=new kn,r=new kn,s=new kn,o=new kn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let c=this.planes;return c[0].copy(e),c[1].copy(t),c[2].copy(n),c[3].copy(r),c[4].copy(s),c[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Pn,n=!1){let r=this.planes,s=e.elements,o=s[0],c=s[1],a=s[2],l=s[3],u=s[4],f=s[5],h=s[6],m=s[7],x=s[8],E=s[9],v=s[10],d=s[11],b=s[12],P=s[13],g=s[14],U=s[15];if(r[0].setComponents(l-o,m-u,d-x,U-b).normalize(),r[1].setComponents(l+o,m+u,d+x,U+b).normalize(),r[2].setComponents(l+c,m+f,d+E,U+P).normalize(),r[3].setComponents(l-c,m-f,d-E,U-P).normalize(),n)r[4].setComponents(a,h,v,g).normalize(),r[5].setComponents(l-a,m-h,d-v,U-g).normalize();else if(r[4].setComponents(l-a,m-h,d-v,U-g).normalize(),t===Pn)r[5].setComponents(l+a,m+h,d+v,U+g).normalize();else if(t===Dr)r[5].setComponents(a,h,v,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=Rp.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Yo.x=r.normal.x>0?e.max.x:e.min.x,Yo.y=r.normal.y>0?e.max.y:e.min.y,Yo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wh=new je,ga=class i{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];wh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Fi),n[r].setFromProjectionMatrix(wh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Fi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Wr=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ah=new je,Pl=new kr,Zo=new Hn,$o=new oe,Ns=class extends vn{constructor(e=new st,t=new Wr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zo.copy(n.boundingSphere),Zo.applyMatrix4(r),Zo.radius+=s,e.ray.intersectsSphere(Zo)===!1)return;Ah.copy(r).invert(),Pl.copy(e.ray).applyMatrix4(Ah);let c=s/r.getMaxScaleOnAxis(),a=c*c,l=n.index,f=n.attributes.position;if(l!==null){let h=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let x=h,E=m;x<E;x++){let v=l.getX(x);$o.fromBufferAttribute(f,v),Th($o,v,a,r,e,t,this)}}else{let h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=h,E=m;x<E;x++)$o.fromBufferAttribute(f,x),Th($o,x,a,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let c=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=s}}}}};function Th(i,e,t,n,r,s,o){let c=Pl.distanceSqToPoint(i);if(c<t){let a=new oe;Pl.closestPointToPoint(i,a),a.applyMatrix4(n);let l=r.ray.origin.distanceTo(a);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(c),point:a,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Us=class extends hn{constructor(e=[],t=Mi,n,r,s,o,c,a,l,u){super(e,t,n,r,s,o,c,a,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qt=class extends hn{constructor(e,t,n,r,s,o,c,a,l){super(e,t,n,r,s,o,c,a,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xi=class extends hn{constructor(e,t,n=Xn,r,s,o,c=kt,a=kt,l,u=Qn,f=1){if(u!==Qn&&u!==ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,c,a,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Fr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fs=class extends xi{constructor(e,t=Xn,n=Mi,r,s,o=kt,c=kt,a,l=Qn){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,n,r,s,o,c,a,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Bs=class extends hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mt=class i extends st{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let c=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let a=[],l=[],u=[],f=[],h=0,m=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2));function x(E,v,d,b,P,g,U,I,p,y,M){let S=g/p,L=U/y,G=g/2,O=U/2,re=I/2,C=p+1,q=y+1,J=0,k=0,K=new oe;for(let Q=0;Q<q;Q++){let X=Q*L-O;for(let $=0;$<C;$++){let se=$*S-G;K[E]=se*b,K[v]=X*P,K[d]=re,l.push(K.x,K.y,K.z),K[E]=0,K[v]=0,K[d]=I>0?1:-1,u.push(K.x,K.y,K.z),f.push($/p),f.push(1-Q/y),J+=1}}for(let Q=0;Q<y;Q++)for(let X=0;X<p;X++){let $=h+X+C*Q,se=h+X+C*(Q+1),B=h+(X+1)+C*(Q+1),Z=h+(X+1)+C*Q;a.push($,se,Z),a.push(se,B,Z),k+=6}c.addGroup(m,k,M),m+=k,h+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ze=class i extends st{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,c=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:a};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],m=[],x=0,E=[],v=n/2,d=0;b(),o===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(m,2));function b(){let g=new oe,U=new oe,I=0,p=(t-e)/n;for(let y=0;y<=s;y++){let M=[],S=y/s,L=S*(t-e)+e;for(let G=0;G<=r;G++){let O=G/r,re=O*a+c,C=Math.sin(re),q=Math.cos(re);U.x=L*C,U.y=-S*n+v,U.z=L*q,f.push(U.x,U.y,U.z),g.set(C,p,q).normalize(),h.push(g.x,g.y,g.z),m.push(O,1-S),M.push(x++)}E.push(M)}for(let y=0;y<r;y++)for(let M=0;M<s;M++){let S=E[M][y],L=E[M+1][y],G=E[M+1][y+1],O=E[M][y+1];(e>0||M!==0)&&(u.push(S,L,O),I+=3),(t>0||M!==s-1)&&(u.push(L,G,O),I+=3)}l.addGroup(d,I,0),d+=I}function P(g){let U=x,I=new Pe,p=new oe,y=0,M=g===!0?e:t,S=g===!0?1:-1;for(let G=1;G<=r;G++)f.push(0,v*S,0),h.push(0,S,0),m.push(.5,.5),x++;let L=x;for(let G=0;G<=r;G++){let re=G/r*a+c,C=Math.cos(re),q=Math.sin(re);p.x=M*q,p.y=v*S,p.z=M*C,f.push(p.x,p.y,p.z),h.push(0,S,0),I.x=C*.5+.5,I.y=q*.5*S+.5,m.push(I.x,I.y),x++}for(let G=0;G<r;G++){let O=U+G,re=L+G;g===!0?u.push(re,re+1,O):u.push(re+1,re,O),y+=3}l.addGroup(d,y,g===!0?1:2),d+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var xa=class i extends st{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];c(r),l(n),u(),this.setAttribute("position",new St(s,3)),this.setAttribute("normal",new St(s.slice(),3)),this.setAttribute("uv",new St(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function c(b){let P=new oe,g=new oe,U=new oe;for(let I=0;I<t.length;I+=3)m(t[I+0],P),m(t[I+1],g),m(t[I+2],U),a(P,g,U,b)}function a(b,P,g,U){let I=U+1,p=[];for(let y=0;y<=I;y++){p[y]=[];let M=b.clone().lerp(g,y/I),S=P.clone().lerp(g,y/I),L=I-y;for(let G=0;G<=L;G++)G===0&&y===I?p[y][G]=M:p[y][G]=M.clone().lerp(S,G/L)}for(let y=0;y<I;y++)for(let M=0;M<2*(I-y)-1;M++){let S=Math.floor(M/2);M%2===0?(h(p[y][S+1]),h(p[y+1][S]),h(p[y][S])):(h(p[y][S+1]),h(p[y+1][S+1]),h(p[y+1][S]))}}function l(b){let P=new oe;for(let g=0;g<s.length;g+=3)P.x=s[g+0],P.y=s[g+1],P.z=s[g+2],P.normalize().multiplyScalar(b),s[g+0]=P.x,s[g+1]=P.y,s[g+2]=P.z}function u(){let b=new oe;for(let P=0;P<s.length;P+=3){b.x=s[P+0],b.y=s[P+1],b.z=s[P+2];let g=v(b)/2/Math.PI+.5,U=d(b)/Math.PI+.5;o.push(g,1-U)}x(),f()}function f(){for(let b=0;b<o.length;b+=6){let P=o[b+0],g=o[b+2],U=o[b+4],I=Math.max(P,g,U),p=Math.min(P,g,U);I>.9&&p<.1&&(P<.2&&(o[b+0]+=1),g<.2&&(o[b+2]+=1),U<.2&&(o[b+4]+=1))}}function h(b){s.push(b.x,b.y,b.z)}function m(b,P){let g=b*3;P.x=e[g+0],P.y=e[g+1],P.z=e[g+2]}function x(){let b=new oe,P=new oe,g=new oe,U=new oe,I=new Pe,p=new Pe,y=new Pe;for(let M=0,S=0;M<s.length;M+=9,S+=6){b.set(s[M+0],s[M+1],s[M+2]),P.set(s[M+3],s[M+4],s[M+5]),g.set(s[M+6],s[M+7],s[M+8]),I.set(o[S+0],o[S+1]),p.set(o[S+2],o[S+3]),y.set(o[S+4],o[S+5]),U.copy(b).add(P).add(g).divideScalar(3);let L=v(U);E(I,S+0,b,L),E(p,S+2,P,L),E(y,S+4,g,L)}}function E(b,P,g,U){U<0&&b.x===1&&(o[P]=b.x-1),g.x===0&&g.z===0&&(o[P]=U/2/Math.PI+.5)}function v(b){return Math.atan2(b.z,-b.x)}function d(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let c=0,a=s-1,l;for(;c<=a;)if(r=Math.floor(c+(a-c)/2),l=n[r]-o,l<0)c=r+1;else if(l>0)a=r-1;else{a=r;break}if(r=a,n[r]===o)return r/(s-1);let u=n[r],h=n[r+1]-u,m=(o-u)/h;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),c=this.getPoint(s),a=t||(o.isVector2?new Pe:new oe);return a.copy(c).sub(o).normalize(),a}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new oe,r=[],s=[],o=[],c=new oe,a=new je;for(let m=0;m<=e;m++){let x=m/e;r[m]=this.getTangentAt(x,new oe)}s[0]=new oe,o[0]=new oe;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),h<=l&&n.set(0,0,1),c.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],c),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),c.crossVectors(r[m-1],r[m]),c.length()>Number.EPSILON){c.normalize();let x=Math.acos(ht(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(a.makeRotationAxis(c,x))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ht(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(c.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(a.makeRotationAxis(r[x],m*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends wn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,c=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=c,this.aRotation=a}getPoint(e,t=new Pe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let c=this.aStartAngle+e*s,a=this.aX+this.xRadius*Math.cos(c),l=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=a-this.aX,m=l-this.aY;a=h*u-m*f+this.aX,l=h*f+m*u+this.aY}return n.set(a,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},va=class extends qr{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function cu(){let i=0,e=0,t=0,n=0;function r(s,o,c,a){i=s,e=c,t=-3*s+3*o-2*c-a,n=2*s-2*o+c+a}return{initCatmullRom:function(s,o,c,a,l){r(o,c,l*(c-s),l*(a-o))},initNonuniformCatmullRom:function(s,o,c,a,l,u,f){let h=(o-s)/l-(c-s)/(l+u)+(c-o)/u,m=(c-o)/u-(a-o)/(u+f)+(a-c)/f;h*=u,m*=u,r(o,c,h,m)},calc:function(s){let o=s*s,c=o*s;return i+e*s+t*o+n*c}}}var Eh=new oe,Rh=new oe,Ml=new cu,bl=new cu,Sl=new cu,Ln=class extends wn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new oe){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,c=Math.floor(o),a=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/s)+1)*s:a===0&&c===s-1&&(c=s-2,a=1);let l,u;this.closed||c>0?l=r[(c-1)%s]:(Rh.subVectors(r[0],r[1]).add(r[0]),l=Rh);let f=r[c%s],h=r[(c+1)%s];if(this.closed||c+2<s?u=r[(c+2)%s]:(Eh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Eh),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(f),m),E=Math.pow(f.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(u),m);E<1e-4&&(E=1),x<1e-4&&(x=E),v<1e-4&&(v=E),Ml.initNonuniformCatmullRom(l.x,f.x,h.x,u.x,x,E,v),bl.initNonuniformCatmullRom(l.y,f.y,h.y,u.y,x,E,v),Sl.initNonuniformCatmullRom(l.z,f.z,h.z,u.z,x,E,v)}else this.curveType==="catmullrom"&&(Ml.initCatmullRom(l.x,f.x,h.x,u.x,this.tension),bl.initCatmullRom(l.y,f.y,h.y,u.y,this.tension),Sl.initCatmullRom(l.z,f.z,h.z,u.z,this.tension));return n.set(Ml.calc(a),bl.calc(a),Sl.calc(a)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new oe().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ch(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,c=i*i,a=i*c;return(2*t-2*n+s+o)*a+(-3*t+3*n-2*s-o)*c+s*i+t}function Cp(i,e){let t=1-i;return t*t*e}function Pp(i,e){return 2*(1-i)*i*e}function Ip(i,e){return i*i*e}function ws(i,e,t,n){return Cp(i,e)+Pp(i,t)+Ip(i,n)}function Lp(i,e){let t=1-i;return t*t*t*e}function Dp(i,e){let t=1-i;return 3*t*t*i*e}function Np(i,e){return 3*(1-i)*i*i*e}function Up(i,e){return i*i*i*e}function As(i,e,t,n,r){return Lp(i,e)+Dp(i,t)+Np(i,n)+Up(i,r)}var Os=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe,r=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(As(e,r.x,s.x,o.x,c.x),As(e,r.y,s.y,o.y,c.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends wn{constructor(e=new oe,t=new oe,n=new oe,r=new oe){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2,c=this.v3;return n.set(As(e,r.x,s.x,o.x,c.x),As(e,r.y,s.y,o.y,c.y),As(e,r.z,s.z,o.z,c.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zs=class extends wn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends wn{constructor(e=new oe,t=new oe){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new oe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new oe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gs=class extends wn{constructor(e=new Pe,t=new Pe,n=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Pe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ws(e,r.x,s.x,o.x),ws(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ks=class extends wn{constructor(e=new oe,t=new oe,n=new oe){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new oe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ws(e,r.x,s.x,o.x),ws(e,r.y,s.y,o.y),ws(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vs=class extends wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),c=s-o,a=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Ch(c,a.x,l.x,u.x,f.x),Ch(c,a.y,l.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Pe().fromArray(r))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:Ln,CubicBezierCurve:Os,CubicBezierCurve3:_a,EllipseCurve:qr,LineCurve:zs,LineCurve3:ya,QuadraticBezierCurve:Gs,QuadraticBezierCurve3:ks,SplineCurve:Vs}),ba=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,c=this.curves[s],a=c.getLength(),l=a===0?0:1-o/a;return c.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],c=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,a=o.getPoints(c);for(let l=0;l<a.length;l++){let u=a[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Ma[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Hs=class extends ba{constructor(e){super(),this.type="Path",this.currentPoint=new Pe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new zs(this.currentPoint.clone(),new Pe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Gs(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let c=new Os(this.currentPoint.clone(),new Pe(e,t),new Pe(n,r),new Pe(s,o));return this.curves.push(c),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Vs(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let c=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(e+c,t+a,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,c,a){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,r,s,o,c,a),this}absellipse(e,t,n,r,s,o,c,a){let l=new qr(e,t,n,r,s,o,c,a);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class extends Hs{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Hs().fromJSON(r))}return this}};function Fp(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=Ef(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let c,a,l;if(n&&(s=kp(i,e,s,t)),i.length>80*t){c=i[0],a=i[1];let u=c,f=a;for(let h=t;h<r;h+=t){let m=i[h],x=i[h+1];m<c&&(c=m),x<a&&(a=x),m>u&&(u=m),x>f&&(f=x)}l=Math.max(u-c,f-a),l=l!==0?32767/l:0}return Ws(s,o,t,c,a,l,0),o}function Ef(i,e,t,n,r){let s;if(r===Qp(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=Ph(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=Ph(o/n|0,i[o],i[o+1],s);return s&&Yr(s,s.next)&&(Xs(s),s=s.next),s}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Xs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ws(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Xp(i,n,r,s);let c=i;for(;i.prev!==i.next;){let a=i.prev,l=i.next;if(s?Op(i,n,r,s):Bp(i)){e.push(a.i,i.i,l.i),Xs(i),i=l.next,c=l.next;continue}if(i=l,i===c){o?o===1?(i=zp(ir(i),e),Ws(i,e,t,n,r,s,2)):o===2&&Gp(i,e,t,n,r,s):Ws(ir(i),e,t,n,r,s,1);break}}}function Bp(i){let e=i.prev,t=i,n=i.next;if(Gt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,c=e.y,a=t.y,l=n.y,u=Math.min(r,s,o),f=Math.min(c,a,l),h=Math.max(r,s,o),m=Math.max(c,a,l),x=n.next;for(;x!==e;){if(x.x>=u&&x.x<=h&&x.y>=f&&x.y<=m&&Ss(r,c,s,a,o,l,x.x,x.y)&&Gt(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Op(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Gt(r,s,o)>=0)return!1;let c=r.x,a=s.x,l=o.x,u=r.y,f=s.y,h=o.y,m=Math.min(c,a,l),x=Math.min(u,f,h),E=Math.max(c,a,l),v=Math.max(u,f,h),d=Il(m,x,e,t,n),b=Il(E,v,e,t,n),P=i.prevZ,g=i.nextZ;for(;P&&P.z>=d&&g&&g.z<=b;){if(P.x>=m&&P.x<=E&&P.y>=x&&P.y<=v&&P!==r&&P!==o&&Ss(c,u,a,f,l,h,P.x,P.y)&&Gt(P.prev,P,P.next)>=0||(P=P.prevZ,g.x>=m&&g.x<=E&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&Ss(c,u,a,f,l,h,g.x,g.y)&&Gt(g.prev,g,g.next)>=0))return!1;g=g.nextZ}for(;P&&P.z>=d;){if(P.x>=m&&P.x<=E&&P.y>=x&&P.y<=v&&P!==r&&P!==o&&Ss(c,u,a,f,l,h,P.x,P.y)&&Gt(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;g&&g.z<=b;){if(g.x>=m&&g.x<=E&&g.y>=x&&g.y<=v&&g!==r&&g!==o&&Ss(c,u,a,f,l,h,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.nextZ}return!0}function zp(i,e){let t=i;do{let n=t.prev,r=t.next.next;!Yr(n,r)&&Cf(n,t,t.next,r)&&qs(n,r)&&qs(r,n)&&(e.push(n.i,t.i,r.i),Xs(t),Xs(t.next),t=i=r),t=t.next}while(t!==i);return ir(t)}function Gp(i,e,t,n,r,s){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&$p(o,c)){let a=Pf(o,c);o=ir(o,o.next),a=ir(a,a.next),Ws(o,e,t,n,r,s,0),Ws(a,e,t,n,r,s,0);return}c=c.next}o=o.next}while(o!==i)}function kp(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let c=e[s]*n,a=s<o-1?e[s+1]*n:i.length,l=Ef(i,c,a,n,!1);l===l.next&&(l.steiner=!0),r.push(Zp(l))}r.sort(Vp);for(let s=0;s<r.length;s++)t=Hp(r[s],t);return t}function Vp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function Hp(i,e){let t=Wp(i,e);if(!t)return e;let n=Pf(t,i);return ir(n,n.next),ir(t,t.next)}function Wp(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(Yr(i,t))return t;do{if(Yr(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let c=o,a=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=a&&n!==t.x&&Rf(r<l?n:s,r,a,l,r<l?s:n,r,t.x,t.y)){let f=Math.abs(r-t.y)/(n-t.x);qs(t,i)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&qp(o,t)))&&(o=t,u=f)}t=t.next}while(t!==c);return o}function qp(i,e){return Gt(i.prev,i,e.prev)<0&&Gt(e.next,i,i.next)<0}function Xp(i,e,t,n){let r=i;do r.z===0&&(r.z=Il(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Yp(r)}function Yp(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,c=0;for(let l=0;l<t&&(c++,o=o.nextZ,!!o);l++);let a=t;for(;c>0||a>0&&o;)c!==0&&(a===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,c--):(r=o,o=o.nextZ,a--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Il(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rf(i,e,t,n,r,s,o,c){return(r-o)*(e-c)>=(i-o)*(s-c)&&(i-o)*(n-c)>=(t-o)*(e-c)&&(t-o)*(s-c)>=(r-o)*(n-c)}function Ss(i,e,t,n,r,s,o,c){return!(i===o&&e===c)&&Rf(i,e,t,n,r,s,o,c)}function $p(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Kp(i,e)&&(qs(i,e)&&qs(e,i)&&Jp(i,e)&&(Gt(i.prev,i,e.prev)||Gt(i,e.prev,e))||Yr(i,e)&&Gt(i.prev,i,i.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yr(i,e){return i.x===e.x&&i.y===e.y}function Cf(i,e,t,n){let r=Jo(Gt(i,e,t)),s=Jo(Gt(i,e,n)),o=Jo(Gt(t,n,i)),c=Jo(Gt(t,n,e));return!!(r!==s&&o!==c||r===0&&Ko(i,t,e)||s===0&&Ko(i,n,e)||o===0&&Ko(t,i,n)||c===0&&Ko(t,e,n))}function Ko(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Jo(i){return i>0?1:i<0?-1:0}function Kp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function qs(i,e){return Gt(i.prev,i,i.next)<0?Gt(i,e,i.next)>=0&&Gt(i,i.prev,e)>=0:Gt(i,e,i.prev)<0||Gt(i,i.next,e)<0}function Jp(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Pf(i,e){let t=Ll(i.i,i.x,i.y),n=Ll(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Ph(i,e,t,n){let r=Ll(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Xs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ll(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Dl=class{static triangulate(e,t,n=2){return Fp(e,t,n)}},tr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Ih(e),Lh(n,e);let o=e.length;t.forEach(Ih);for(let a=0;a<t.length;a++)r.push(o),o+=t[a].length,Lh(n,t[a]);let c=Dl.triangulate(n,r);for(let a=0;a<c.length;a+=3)s.push(c.slice(a,a+3));return s}};function Ih(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Lh(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ys=class i extends st{constructor(e=new Xr([new Pe(.5,.5),new Pe(-.5,.5),new Pe(-.5,-.5),new Pe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let c=0,a=e.length;c<a;c++){let l=e[c];o(l)}this.setAttribute("position",new St(r,3)),this.setAttribute("uv",new St(s,2)),this.computeVertexNormals();function o(c){let a=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,h=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:jp,P,g=!1,U,I,p,y;if(d){P=d.getSpacedPoints(u),g=!0,h=!1;let Y=d.isCatmullRomCurve3?d.closed:!1;U=d.computeFrenetFrames(u,Y),I=new oe,p=new oe,y=new oe}h||(v=0,m=0,x=0,E=0);let M=c.extractPoints(l),S=M.shape,L=M.holes;!tr.isClockWise(S)&&(S=S.reverse());for(let Y=0,ie=L.length;Y<ie;Y++){let ee=L[Y];tr.isClockWise(ee)&&(L[Y]=ee.reverse())}function O(Y){let ee=10000000000000001e-36,j=Y[0];for(let le=1;le<=Y.length;le++){let de=le%Y.length,_=Y[de],F=_.x-j.x,D=_.y-j.y,ue=F*F+D*D,R=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(j.x),Math.abs(j.y)),fe=ee*R*R;if(ue<=fe){Y.splice(de,1),le--;continue}j=_}}O(S),L.forEach(O);let re=L.length,C=S;for(let Y=0;Y<re;Y++){let ie=L[Y];S=S.concat(ie)}function q(Y,ie,ee){return ie||rt("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ie,ee)}let J=S.length;function k(Y,ie,ee){let j,le,de,_=Y.x-ie.x,F=Y.y-ie.y,D=ee.x-Y.x,ue=ee.y-Y.y,R=_*_+F*F,fe=_*ue-F*D;if(Math.abs(fe)>Number.EPSILON){let ye=Math.sqrt(R),Me=Math.sqrt(D*D+ue*ue),xe=ie.x-F/ye,De=ie.y+_/ye,ge=ee.x-ue/Me,Ce=ee.y+D/Me,A=((ge-xe)*ue-(Ce-De)*D)/(_*ue-F*D);j=xe+_*A-Y.x,le=De+F*A-Y.y;let w=j*j+le*le;if(w<=2)return new Pe(j,le);de=Math.sqrt(w/2)}else{let ye=!1;_>Number.EPSILON?D>Number.EPSILON&&(ye=!0):_<-Number.EPSILON?D<-Number.EPSILON&&(ye=!0):Math.sign(F)===Math.sign(ue)&&(ye=!0),ye?(j=-F,le=_,de=Math.sqrt(R)):(j=_,le=F,de=Math.sqrt(R/2))}return new Pe(j/de,le/de)}let K=[];for(let Y=0,ie=C.length,ee=ie-1,j=Y+1;Y<ie;Y++,ee++,j++)ee===ie&&(ee=0),j===ie&&(j=0),K[Y]=k(C[Y],C[ee],C[j]);let Q=[],X,$=K.concat();for(let Y=0,ie=re;Y<ie;Y++){let ee=L[Y];X=[];for(let j=0,le=ee.length,de=le-1,_=j+1;j<le;j++,de++,_++)de===le&&(de=0),_===le&&(_=0),X[j]=k(ee[j],ee[de],ee[_]);Q.push(X),$=$.concat(X)}let se;if(v===0)se=tr.triangulateShape(C,L);else{let Y=[],ie=[];for(let ee=0;ee<v;ee++){let j=ee/v,le=m*Math.cos(j*Math.PI/2),de=x*Math.sin(j*Math.PI/2)+E;for(let _=0,F=C.length;_<F;_++){let D=q(C[_],K[_],de);T(D.x,D.y,-le),j===0&&Y.push(D)}for(let _=0,F=re;_<F;_++){let D=L[_];X=Q[_];let ue=[];for(let R=0,fe=D.length;R<fe;R++){let ye=q(D[R],X[R],de);T(ye.x,ye.y,-le),j===0&&ue.push(ye)}j===0&&ie.push(ue)}}se=tr.triangulateShape(Y,ie)}let B=se.length,Z=x+E;for(let Y=0;Y<J;Y++){let ie=h?q(S[Y],$[Y],Z):S[Y];g?(p.copy(U.normals[0]).multiplyScalar(ie.x),I.copy(U.binormals[0]).multiplyScalar(ie.y),y.copy(P[0]).add(p).add(I),T(y.x,y.y,y.z)):T(ie.x,ie.y,0)}for(let Y=1;Y<=u;Y++)for(let ie=0;ie<J;ie++){let ee=h?q(S[ie],$[ie],Z):S[ie];g?(p.copy(U.normals[Y]).multiplyScalar(ee.x),I.copy(U.binormals[Y]).multiplyScalar(ee.y),y.copy(P[Y]).add(p).add(I),T(y.x,y.y,y.z)):T(ee.x,ee.y,f/u*Y)}for(let Y=v-1;Y>=0;Y--){let ie=Y/v,ee=m*Math.cos(ie*Math.PI/2),j=x*Math.sin(ie*Math.PI/2)+E;for(let le=0,de=C.length;le<de;le++){let _=q(C[le],K[le],j);T(_.x,_.y,f+ee)}for(let le=0,de=L.length;le<de;le++){let _=L[le];X=Q[le];for(let F=0,D=_.length;F<D;F++){let ue=q(_[F],X[F],j);g?T(ue.x,ue.y+P[u-1].y,P[u-1].x+ee):T(ue.x,ue.y,f+ee)}}}te(),he();function te(){let Y=r.length/3;if(h){let ie=0,ee=J*ie;for(let j=0;j<B;j++){let le=se[j];V(le[2]+ee,le[1]+ee,le[0]+ee)}ie=u+v*2,ee=J*ie;for(let j=0;j<B;j++){let le=se[j];V(le[0]+ee,le[1]+ee,le[2]+ee)}}else{for(let ie=0;ie<B;ie++){let ee=se[ie];V(ee[2],ee[1],ee[0])}for(let ie=0;ie<B;ie++){let ee=se[ie];V(ee[0]+J*u,ee[1]+J*u,ee[2]+J*u)}}n.addGroup(Y,r.length/3-Y,0)}function he(){let Y=r.length/3,ie=0;z(C,ie),ie+=C.length;for(let ee=0,j=L.length;ee<j;ee++){let le=L[ee];z(le,ie),ie+=le.length}n.addGroup(Y,r.length/3-Y,1)}function z(Y,ie){let ee=Y.length;for(;--ee>=0;){let j=ee,le=ee-1;le<0&&(le=Y.length-1);for(let de=0,_=u+v*2;de<_;de++){let F=J*de,D=J*(de+1),ue=ie+j+F,R=ie+le+F,fe=ie+le+D,ye=ie+j+D;N(ue,R,fe,ye)}}}function T(Y,ie,ee){a.push(Y),a.push(ie),a.push(ee)}function V(Y,ie,ee){H(Y),H(ie),H(ee);let j=r.length/3,le=b.generateTopUV(n,r,j-3,j-2,j-1);ce(le[0]),ce(le[1]),ce(le[2])}function N(Y,ie,ee,j){H(Y),H(ie),H(j),H(ie),H(ee),H(j);let le=r.length/3,de=b.generateSideWallUV(n,r,le-6,le-3,le-2,le-1);ce(de[0]),ce(de[1]),ce(de[3]),ce(de[1]),ce(de[2]),ce(de[3])}function H(Y){r.push(a[Y*3+0]),r.push(a[Y*3+1]),r.push(a[Y*3+2])}function ce(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return em(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let c=t[e.shapes[s]];n.push(c)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ma[r.type]().fromJSON(r)),new i(n,e.options)}},jp={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],c=e[n*3],a=e[n*3+1],l=e[r*3],u=e[r*3+1];return[new Pe(s,o),new Pe(c,a),new Pe(l,u)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],c=e[t*3+1],a=e[t*3+2],l=e[n*3],u=e[n*3+1],f=e[n*3+2],h=e[r*3],m=e[r*3+1],x=e[r*3+2],E=e[s*3],v=e[s*3+1],d=e[s*3+2];return Math.abs(c-u)<Math.abs(o-l)?[new Pe(o,1-a),new Pe(l,1-f),new Pe(h,1-x),new Pe(E,1-d)]:[new Pe(c,1-a),new Pe(u,1-f),new Pe(m,1-x),new Pe(v,1-d)]}};function em(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Wn=class i extends xa{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},qn=class i extends st{constructor(e=[new Pe(0,-.5),new Pe(.5,0),new Pe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ht(r,0,Math.PI*2);let s=[],o=[],c=[],a=[],l=[],u=1/t,f=new oe,h=new Pe,m=new oe,x=new oe,E=new oe,v=0,d=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:v=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,m.x=d*1,m.y=-v,m.z=d*0,E.copy(m),m.normalize(),a.push(m.x,m.y,m.z);break;case e.length-1:E.normalize(),a.push(E.x,E.y,E.z);break;default:v=e[b+1].x-e[b].x,d=e[b+1].y-e[b].y,m.x=d*1,m.y=-v,m.z=d*0,x.copy(m),m.x+=E.x,m.y+=E.y,m.z+=E.z,m.normalize(),a.push(m.x,m.y,m.z),E.copy(x)}for(let b=0;b<=t;b++){let P=n+b*u*r,g=Math.sin(P),U=Math.cos(P);for(let I=0;I<=e.length-1;I++){f.x=e[I].x*g,f.y=e[I].y,f.z=e[I].x*U,o.push(f.x,f.y,f.z),h.x=b/t,h.y=I/(e.length-1),c.push(h.x,h.y);let p=a[3*I+0]*g,y=a[3*I+1],M=a[3*I+0]*U;l.push(p,y,M)}}for(let b=0;b<t;b++)for(let P=0;P<e.length-1;P++){let g=P+b*e.length,U=g,I=g+e.length,p=g+e.length+1,y=g+1;s.push(U,I,y),s.push(p,y,I)}this.setIndex(s),this.setAttribute("position",new St(o,3)),this.setAttribute("uv",new St(c,2)),this.setAttribute("normal",new St(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vt=class i extends st{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,c=Math.floor(n),a=Math.floor(r),l=c+1,u=a+1,f=e/c,h=t/a,m=[],x=[],E=[],v=[];for(let d=0;d<u;d++){let b=d*h-o;for(let P=0;P<l;P++){let g=P*f-s;x.push(g,-b,0),E.push(0,0,1),v.push(P/c),v.push(1-d/a)}}for(let d=0;d<a;d++)for(let b=0;b<c;b++){let P=b+l*d,g=b+l*(d+1),U=b+1+l*(d+1),I=b+1+l*d;m.push(P,g,I),m.push(g,U,I)}this.setIndex(m),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(E,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var zt=class i extends st{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:c},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let a=Math.min(o+c,Math.PI),l=0,u=[],f=new oe,h=new oe,m=[],x=[],E=[],v=[];for(let d=0;d<=n;d++){let b=[],P=d/n,g=o+P*c,U=e*Math.cos(g),I=Math.sqrt(e*e-U*U),p=0;d===0&&o===0?p=.5/t:d===n&&a===Math.PI&&(p=-.5/t);for(let y=0;y<=t;y++){let M=y/t,S=r+M*s;f.x=-I*Math.cos(S),f.y=U,f.z=I*Math.sin(S),x.push(f.x,f.y,f.z),h.copy(f).normalize(),E.push(h.x,h.y,h.z),v.push(M+p,1-P),b.push(l++)}u.push(b)}for(let d=0;d<n;d++)for(let b=0;b<t;b++){let P=u[d][b+1],g=u[d][b],U=u[d+1][b],I=u[d+1][b+1];(d!==0||o>0)&&m.push(P,g,I),(d!==n-1||a<Math.PI)&&m.push(g,U,I)}this.setIndex(m),this.setAttribute("position",new St(x,3)),this.setAttribute("normal",new St(E,3)),this.setAttribute("uv",new St(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Bi=class i extends st{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s,thetaStart:o,thetaLength:c},n=Math.floor(n),r=Math.floor(r);let a=[],l=[],u=[],f=[],h=new oe,m=new oe,x=new oe;for(let E=0;E<=n;E++){let v=o+E/n*c;for(let d=0;d<=r;d++){let b=d/r*s;m.x=(e+t*Math.cos(v))*Math.cos(b),m.y=(e+t*Math.cos(v))*Math.sin(b),m.z=t*Math.sin(v),l.push(m.x,m.y,m.z),h.x=e*Math.cos(b),h.y=e*Math.sin(b),x.subVectors(m,h).normalize(),u.push(x.x,x.y,x.z),f.push(d/r),f.push(E/n)}}for(let E=1;E<=n;E++)for(let v=1;v<=r;v++){let d=(r+1)*E+v-1,b=(r+1)*(E-1)+v-1,P=(r+1)*(E-1)+v,g=(r+1)*E+v;a.push(d,b,g),a.push(b,P,g)}this.setIndex(a),this.setAttribute("position",new St(l,3)),this.setAttribute("normal",new St(u,3)),this.setAttribute("uv",new St(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var vi=class i extends st{constructor(e=new ks(new oe(-1,-1,0),new oe(-1,1,0),new oe(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let c=new oe,a=new oe,l=new Pe,u=new oe,f=[],h=[],m=[],x=[];E(),this.setIndex(x),this.setAttribute("position",new St(f,3)),this.setAttribute("normal",new St(h,3)),this.setAttribute("uv",new St(m,2));function E(){for(let P=0;P<t;P++)v(P);v(s===!1?t:0),b(),d()}function v(P){u=e.getPointAt(P/t,u);let g=o.normals[P],U=o.binormals[P];for(let I=0;I<=r;I++){let p=I/r*Math.PI*2,y=Math.sin(p),M=-Math.cos(p);a.x=M*g.x+y*U.x,a.y=M*g.y+y*U.y,a.z=M*g.z+y*U.z,a.normalize(),h.push(a.x,a.y,a.z),c.x=u.x+n*a.x,c.y=u.y+n*a.y,c.z=u.z+n*a.z,f.push(c.x,c.y,c.z)}}function d(){for(let P=1;P<=t;P++)for(let g=1;g<=r;g++){let U=(r+1)*(P-1)+(g-1),I=(r+1)*P+(g-1),p=(r+1)*P+g,y=(r+1)*(P-1)+g;x.push(U,I,y),x.push(I,p,y)}}function b(){for(let P=0;P<=t;P++)for(let g=0;g<=r;g++)l.x=P/t,l.y=g/r,m.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ma[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];if(Dh(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone();else if(Array.isArray(r))if(Dh(r[0])){let s=[];for(let o=0,c=r.length;o<c;o++)s[o]=r[o].clone();e[t][n]=s}else e[t][n]=r.slice();else e[t][n]=r}}return e}function dn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let r in n)e[r]=n[r]}return e}function Dh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var If={clone:lr,merge:dn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=t[r.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(r.value);break;case"v2":this.uniforms[n].value=new Pe().fromArray(r.value);break;case"v3":this.uniforms[n].value=new oe().fromArray(r.value);break;case"v4":this.uniforms[n].value=new yt().fromArray(r.value);break;case"m3":this.uniforms[n].value=new at().fromArray(r.value);break;case"m4":this.uniforms[n].value=new je().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sa=class extends rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Et=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Lt=class extends ei{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=oo,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=za,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wa=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Aa=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Er(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Qo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let c=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let c=t[1];e<c&&(n=2,s=c);for(let a=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let c=n+o>>>1;e<t[c]?o=c:n=c+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ta=class extends Oi{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:El,endingEnd:El}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,c=r[s],a=r[o];if(c===void 0)switch(this.getSettings_().endingStart){case Rl:s=e,c=2*t-n;break;case Cl:s=r.length-2,c=t+r[s]-r[s+1];break;default:s=e,c=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Rl:o=e,a=2*n-t;break;case Cl:o=1,a=n+r[1]-r[0];break;default:o=e-1,a=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-c),this._weightNext=l/(a-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,x=(n-t)/(r-t),E=x*x,v=E*x,d=-h*v+2*h*E-h*x,b=(1+h)*v+(-1.5-2*h)*E+(-.5+h)*x+1,P=(-1-m)*v+(1.5+m)*E+.5*x,g=m*v-m*E;for(let U=0;U!==c;++U)s[U]=d*o[u+U]+b*o[l+U]+P*o[a+U]+g*o[f+U];return s}},Ea=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=(n-t)/(r-t),f=1-u;for(let h=0;h!==c;++h)s[h]=o[l+h]*f+o[a+h]*u;return s}},Ra=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ca=class extends Oi{interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=e*c,l=a-c,u=this.inTangents,f=this.outTangents;if(!u||!f){let x=(n-t)/(r-t),E=1-x;for(let v=0;v!==c;++v)s[v]=o[l+v]*E+o[a+v]*x;return s}let h=c*2,m=e-1;for(let x=0;x!==c;++x){let E=o[l+x],v=o[a+x],d=m*h+x*2,b=f[d],P=f[d+1],g=e*h+x*2,U=u[g],I=u[g+1],p=sm(n,t,b,U,r);s[x]=Lf(p,E,P,I,v)}return s}};function Lf(i,e,t,n,r){let s=1-i;return s*s*s*e+3*s*s*i*t+3*s*i*i*n+i*i*i*r}function rm(i,e,t,n,r){let s=1-i;return 3*s*s*(t-e)+6*s*i*(n-t)+3*i*i*(r-n)}function sm(i,e,t,n,r){let s=(i-e)/(r-e);for(let o=0;o<8;o++){let c=Lf(s,e,t,n,r)-i;if(Math.abs(c)<1e-10)break;let a=rm(s,e,t,n,r);if(Math.abs(a)<1e-10)break;s=Math.max(0,Math.min(1,s-c/a))}return s}var An=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Er(t,this.TimeBufferType),this.values=Er(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Er(e.times,Array),values:Er(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r),Qo(e.settings)&&(n.settings={inTangents:Er(e.settings.inTangents,Array),outTangents:Er(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ea(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ta(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ca(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ts:t=this.InterpolantFactoryMethodDiscrete;break;case fa:t=this.InterpolantFactoryMethodLinear;break;case na:t=this.InterpolantFactoryMethodSmooth;break;case Tl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ts;case this.InterpolantFactoryMethodLinear:return fa;case this.InterpolantFactoryMethodSmooth:return na;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Qo(this.settings)&&(Nh(this.settings.inTangents,e),Nh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Qo(this.settings)&&(Uh(this.settings.inTangents,e),Uh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let c=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*c,o*c)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let c=0;c!==s;c++){let a=n[c];if(typeof a=="number"&&isNaN(a)){rt("KeyframeTrack: Time is not a valid number.",this,c,a),e=!1;break}if(o!==null&&o>a){rt("KeyframeTrack: Out of order keys.",this,c,a,o),e=!1;break}o=a}if(r!==void 0&&rp(r))for(let c=0,a=r.length;c!==a;++c){let l=r[c];if(isNaN(l)){rt("KeyframeTrack: Value is not a valid number.",this,c,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===na,s=e.length-1,o=1;for(let c=1;c<s;++c){let a=!1,l=e[c],u=e[c+1];if(l!==u&&(c!==1||l!==e[0]))if(r)a=!0;else{let f=c*n,h=f-n,m=f+n;for(let x=0;x!==n;++x){let E=t[f+x];if(E!==t[h+x]||E!==t[m+x]){a=!0;break}}}if(a){if(c!==o){e[o]=e[c];let f=c*n,h=o*n;for(let m=0;m!==n;++m)t[h+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let c=s*n,a=o*n,l=0;l!==n;++l)t[a+l]=t[c+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,Qo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Nh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Uh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=fa;var zi=class extends An{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ts;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Pa.prototype.ValueTypeName="color";var Ia=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Ia.prototype.ValueTypeName="number";var La=class extends Oi{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,c=this.valueSize,a=(n-t)/(r-t),l=e*c;for(let u=l+c;l!==u;l+=4)wt.slerpFlat(s,0,o,l-c,o,l,a);return s}},Zs=class extends An{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new La(this.times,this.values,this.getValueSize(),e)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends An{constructor(e,t,n){super(e,t,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Ts;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends An{constructor(e,t,n,r){super(e,t,n,r)}};Da.prototype.ValueTypeName="vector";var ra={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Fh(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Fh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Fh(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Na=class{constructor(e,t,n){let r=this,s=!1,o=0,c=0,a,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){c++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,c),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,c),o===c&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),a?a(u):u},this.setURLModifier=function(u){return a=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=l.length;f<h;f+=2){let m=l[f],x=l[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Df=new Na,Zr=class{constructor(e){this.manager=e!==void 0?e:Df,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rr=new WeakMap,Ua=class extends Zr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ra.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Rr.get(o);f===void 0&&(f=[],Rr.set(o,f)),f.push({onLoad:t,onError:r})}return o}let c=Nr("img");function a(){u(),t&&t(this);let f=Rr.get(this)||[];for(let h=0;h<f.length;h++){let m=f[h];m.onLoad&&m.onLoad(this)}Rr.delete(this),s.manager.itemEnd(e)}function l(f){u(),r&&r(f),ra.remove(`image:${e}`);let h=Rr.get(this)||[];for(let m=0;m<h.length;m++){let x=h[m];x.onError&&x.onError(f)}Rr.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){c.removeEventListener("load",a,!1),c.removeEventListener("error",l,!1)}return c.addEventListener("load",a,!1),c.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(c.crossOrigin=this.crossOrigin),ra.add(`image:${e}`,c),s.manager.itemStart(e),c.fetchPriority=this.priority,c.src=e,c}};var Vt=class extends Zr{constructor(e){super(e)}load(e,t,n,r){let s=new hn,o=new Ua(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(c){s.image=c,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Fa=class extends vn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var wl=new je,Bh=new oe,Oh=new oe,Ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=sn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new yt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Bh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bh),Oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Oh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){wl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(wl,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,c=r?r.w/s.y:1,a=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Dr||e.reversedDepth?t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+a,0,.5*c,0,.5*c+l,0,0,.5,.5,0,0,0,1),t.multiply(wl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},jo=new oe,ea=new wt,Kn=new oe,$s=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jo,ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(jo,ea,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,ea,Kn.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Ui=new oe,zh=new Pe,Gh=new Pe,gn=class extends $s{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=da*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Kc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return da*2*Math.atan(Math.tan(Kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,zh,Gh),t.subVectors(Gh,zh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Kc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/a,t-=o.offsetY*n/l,r*=o.width/a,n*=o.height/l}let c=this.filmOffset;c!==0&&(s+=e*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rr=class extends $s{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,c=r+t,a=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,c-=u*this.view.offsetY,a=c-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,c,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Nl=class extends Ba{constructor(){super(new rr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Nl}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Cr=-90,Pr=1,$r=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new gn(Cr,Pr,e,t);r.layers=this.layers,this.add(r);let s=new gn(Cr,Pr,e,t);s.layers=this.layers,this.add(s);let o=new gn(Cr,Pr,e,t);o.layers=this.layers,this.add(o);let c=new gn(Cr,Pr,e,t);c.layers=this.layers,this.add(c);let a=new gn(Cr,Pr,e,t);a.layers=this.layers,this.add(a);let l=new gn(Cr,Pr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,c,a]=t;for(let l of t)this.remove(l);if(e===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(e===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,c,a,l,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(n,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=E,e.setRenderTarget(n,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,h,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Oa=class extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var uu="\\[\\]\\.:\\/",om=new RegExp("["+uu+"]","g"),hu="[^"+uu+"]",am="[^"+uu.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",hu),lm=/(WCOD+)?/.source.replace("WCOD",am),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),fm=new RegExp("^"+cm+lm+um+hm+"$"),dm=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Ul=class{constructor(e,t,n){let r=n||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(om,"")}static parseTrackName(e){let t=fm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);dm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let c=s[o];if(c.name===t||c.uuid===t)return c;let a=n(c.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(t.objectIndex)||ta.includes(r)||ta.includes(s)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let c=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?c=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Ul;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var Fl=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=n,s[3]=r,this}};var di=pm();function pm(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let a=0;a<256;++a){let l=a-127;l<-27?(n[a]=0,n[a|256]=32768,r[a]=24,r[a|256]=24):l<-14?(n[a]=1024>>-l-14,n[a|256]=1024>>-l-14|32768,r[a]=-l-1,r[a|256]=-l-1):l<=15?(n[a]=l+15<<10,n[a|256]=l+15<<10|32768,r[a]=13,r[a|256]=13):l<128?(n[a]=31744,n[a|256]=64512,r[a]=24,r[a|256]=24):(n[a]=31744,n[a|256]=64512,r[a]=13,r[a|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),c=new Uint32Array(64);for(let a=1;a<1024;++a){let l=a<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,s[a]=l|u}for(let a=1024;a<2048;++a)s[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(c[a]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:c}}function mm(i){Math.abs(i)>65504&&nt("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),di.floatView[0]=i;let e=di.uint32View[0],t=e>>23&511;return di.baseTable[t]+((e&8388607)>>di.shiftTable[t])}function gm(i){let e=i>>10;return di.uint32View[0]=di.mantissaTable[di.offsetTable[e]+(i&1023)]+di.exponentTable[e],di.floatView[0]}var ki=class{static toHalfFloat(e){return mm(e)}static fromHalfFloat(e){return gm(e)}};function fu(i,e,t,n){let r=xm(n);switch(t){case eu:return i*e;case jr:return i*e/r.components*r.byteLength;case Wa:return i*e/r.components*r.byteLength;case Wi:return i*e*2/r.components*r.byteLength;case qa:return i*e*2/r.components*r.byteLength;case tu:return i*e*3/r.components*r.byteLength;case yn:return i*e*4/r.components*r.byteLength;case Xa:return i*e*4/r.components*r.byteLength;case eo:case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Za:case Ka:return Math.max(i,16)*Math.max(e,8)/4;case Ya:case $a:return Math.max(i,8)*Math.max(e,8)/2;case Ja:case Qa:case ec:case tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ja:case ro:case nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case sc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xc:case vc:case _c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case yc:case Mc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case bc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xm(i){switch(i){case sn:case Kl:return{byteLength:1,components:1};case Qr:case Jl:case Tn:return{byteLength:2,components:1};case Va:case Ha:return{byteLength:2,components:4};case Xn:case ka:case fn:return{byteLength:4,components:1};case Ql:case jl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function td(){let i=null,e=!1,t=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Am(i){let e=new WeakMap;function t(a,l){let u=a.array,f=a.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,u,f),a.onUploadCallback();let x;if(u instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=i.HALF_FLOAT;else if(u instanceof Uint16Array)x=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=i.SHORT;else if(u instanceof Uint32Array)x=i.UNSIGNED_INT;else if(u instanceof Int32Array)x=i.INT;else if(u instanceof Int8Array)x=i.BYTE;else if(u instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,u){let f=l.array,h=l.updateRanges;if(i.bindBuffer(u,a),h.length===0)i.bufferSubData(u,0,f);else{h.sort(r);let m=0;for(let x=1;x<h.length;x++){let E=h[m],v=h[x];v.start<=E.start+E.count+1?E.count=Math.max(E.count,v.start+v.count-E.start):(++m,h[m]=v)}h.length=m+1;for(let x=0,E=h.length;x<E;x++){let v=h[x];i.bufferSubData(u,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a,l){return a.start-l.start}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function c(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let u=e.get(a);if(u===void 0)e.set(a,t(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,a,l),u.version=a.version}}return{get:s,remove:o,update:c}}var Tm=`#ifdef USE_ALPHAHASH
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
}`,lt={alphahash_fragment:Tm,alphahash_pars_fragment:Em,alphamap_fragment:Rm,alphamap_pars_fragment:Cm,alphatest_fragment:Pm,alphatest_pars_fragment:Im,aomap_fragment:Lm,aomap_pars_fragment:Dm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Fm,beginnormal_vertex:Bm,bsdfs:Om,iridescence_fragment:zm,bumpmap_pars_fragment:Gm,clipping_planes_fragment:km,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:Wm,color_fragment:qm,color_pars_fragment:Xm,color_pars_vertex:Ym,color_vertex:Zm,common:$m,defaultnormal_vertex:Km,displacementmap_pars_vertex:Jm,displacementmap_vertex:Qm,emissivemap_fragment:jm,emissivemap_pars_fragment:e0,colorspace_fragment:t0,colorspace_pars_fragment:n0,envmap_fragment:i0,envmap_common_pars_fragment:r0,envmap_pars_fragment:s0,envmap_pars_vertex:o0,envmap_physical_pars_fragment:x0,envmap_vertex:a0,fog_vertex:c0,fog_pars_vertex:l0,fog_fragment:u0,fog_pars_fragment:h0,gradientmap_pars_fragment:f0,lightmap_pars_fragment:d0,lights_lambert_fragment:p0,lights_lambert_pars_fragment:m0,lights_pars_begin:g0,lights_toon_fragment:v0,lights_toon_pars_fragment:_0,lights_phong_fragment:y0,lights_phong_pars_fragment:M0,lights_physical_fragment:b0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:A0,lights_fragment_end:T0,lightprobes_pars_fragment:E0,logdepthbuf_fragment:R0,logdepthbuf_pars_fragment:C0,logdepthbuf_pars_vertex:P0,logdepthbuf_vertex:I0,map_fragment:L0,map_pars_fragment:D0,map_particle_fragment:N0,map_particle_pars_fragment:U0,metalnessmap_fragment:F0,metalnessmap_pars_fragment:B0,morphinstance_vertex:O0,morphcolor_vertex:z0,morphnormal_vertex:G0,morphtarget_pars_vertex:k0,morphtarget_vertex:V0,normal_fragment_begin:H0,normal_fragment_maps:W0,normal_pars_fragment:q0,normal_pars_vertex:X0,normal_vertex:Y0,normalmap_pars_fragment:Z0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:K0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:Q0,opaque_fragment:j0,packing:eg,premultiplied_alpha_fragment:tg,project_vertex:ng,dithering_fragment:ig,dithering_pars_fragment:rg,roughnessmap_fragment:sg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:ag,shadowmap_pars_vertex:cg,shadowmap_vertex:lg,shadowmask_pars_fragment:ug,skinbase_vertex:hg,skinning_pars_vertex:fg,skinning_vertex:dg,skinnormal_vertex:pg,specularmap_fragment:mg,specularmap_pars_fragment:gg,tonemapping_fragment:xg,tonemapping_pars_fragment:vg,transmission_fragment:_g,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:bg,uv_vertex:Sg,worldpos_vertex:wg,background_vert:Ag,background_frag:Tg,backgroundCube_vert:Eg,backgroundCube_frag:Rg,cube_vert:Cg,cube_frag:Pg,depth_vert:Ig,depth_frag:Lg,distance_vert:Dg,distance_frag:Ng,equirect_vert:Ug,equirect_frag:Fg,linedashed_vert:Bg,linedashed_frag:Og,meshbasic_vert:zg,meshbasic_frag:Gg,meshlambert_vert:kg,meshlambert_frag:Vg,meshmatcap_vert:Hg,meshmatcap_frag:Wg,meshnormal_vert:qg,meshnormal_frag:Xg,meshphong_vert:Yg,meshphong_frag:Zg,meshphysical_vert:$g,meshphysical_frag:Kg,meshtoon_vert:Jg,meshtoon_frag:Qg,points_vert:jg,points_frag:e1,shadow_vert:t1,shadow_frag:n1,sprite_vert:i1,sprite_frag:r1},lo=class extends xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Us(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mt(5,5,5),s=new rn({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:_i});s.uniforms.tEquirect.value=t;let o=new Oe(r,s),c=t.minFilter;return t.minFilter===bi&&(t.minFilter=Wt),new $r(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Tc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Oe(new Mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Mi||e.mapping===Hi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ec(i,e,t){return new lo(i,{minFilter:bi,generateMipmaps:e,type:Tn,colorSpace:Es,depthBuffer:t})}function ts(i,e,t){return new rn({name:i,uniforms:e,vertexShader:lt.cube_vert,fragmentShader:t,side:Kt,blending:_i,depthTest:!1,depthWrite:!1})}function Nf(i){return ts(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var s1=256,Ff=256,o1=512,mu=class{constructor(e){this._cubeMapGenerator=new Tc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Sc(6/s),16),s1),c=Math.min(2*o,Ff),a=2/c,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-a*a/6,0)),.25*l);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ec(o,!1,!1),n.texture.minFilter=Wt);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=a1());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/c),h.sourceSize.value=c,h.radius.value=o>16?Math.ceil(4*u/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Mi||e.mapping===Hi?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Sc(r),Ff),o1);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ec(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function a1(){return ts("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qe={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ri={basic:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:dn([qe.common,qe.specularmap,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:dn([qe.common,qe.envmap,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.roughnessmap,qe.metalnessmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:dn([qe.common,qe.aomap,qe.lightmap,qe.emissivemap,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.gradientmap,qe.fog,qe.lights,{emissive:{value:new Xe(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,qe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:dn([qe.points,qe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:dn([qe.common,qe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:dn([qe.common,qe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:dn([qe.common,qe.bumpmap,qe.normalmap,qe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:dn([qe.sprite,qe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distance:{uniforms:dn([qe.common,qe.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distance_vert,fragmentShader:lt.distance_frag},shadow:{uniforms:dn([qe.lights,qe.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};ri.physical={uniforms:dn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new at},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var wc={r:0,b:0,g:0},c1=new je,nd=new at;nd.set(-1,0,0,0,1,0,0,0,1);function l1(i,e,t,n,r,s){let o=new Xe(0),c=r===!0?0:1,a,l,u=null,f=0,h=null,m=new WeakMap,x=null;function E(U){let I=U.isScene===!0?U.background:null;if(I&&I.isTexture){let p=I.mapping;(p===Mi||p===Hi||p===Qs||p===js)&&U.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=v(U):I=e.get(I)}return I}function v(U){let I=U.background,p=m.get(U);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(U,p));let y=U.backgroundBlurriness;if(p.texture!==I||p.version!==I.pmremVersion||p.blurriness!==y){let M=I.image;if(!(M&&(I.isCubeTexture===!0?M.length===6&&M.includes(void 0)===!1:M.height>0)))return null;x===null&&(x=new mu(i)),p.renderTarget=x.fromTexture(I,y,p.renderTarget),p.texture!==I&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),I.addEventListener("dispose",p.onTextureDispose),p.texture=I),p.version=I.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function d(U){let I=!1,p=E(U);p===null?P(o,c):p&&p.isColor&&(P(p,1),I=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,s):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(U,I){let p=E(I);p&&p.isCubeTexture?(l===void 0&&(l=new Oe(new Mt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:lr(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,M,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=p,l.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(c1.makeRotationFromEuler(I.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(nd),l.material.toneMapped=xt.getTransfer(p.colorSpace)!==Rt,(u!==p||f!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null)):p&&p.isTexture&&(a===void 0&&(a=new Oe(new vt(2,2),new rn({name:"BackgroundMaterial",uniforms:lr(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=p,a.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,a.material.toneMapped=xt.getTransfer(p.colorSpace)!==Rt,p.matrixAutoUpdate===!0&&p.updateMatrix(),a.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||f!==p.version||h!==i.toneMapping)&&(a.material.needsUpdate=!0,u=p,f=p.version,h=i.toneMapping),a.layers.enableAll(),U.unshift(a,a.geometry,a.material,0,0,null))}function P(U,I){U.getRGB(wc,lu(i)),t.buffers.color.setClear(wc.r,wc.g,wc.b,I,s)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),m=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return o},setClearColor:function(U,I=1){o.set(U),c=I,P(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,P(o,c)},render:d,addToRenderList:b,dispose:g}}function u1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=h(null),s=r,o=!1;function c(L,G,O,re,C){let q=!1,J=f(L,re,O,G);s!==J&&(s=J,l(s.object)),q=m(L,re,O,C),q&&x(L,re,O,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,g(L,G,O,re),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function a(){return i.createVertexArray()}function l(L){return i.bindVertexArray(L)}function u(L){return i.deleteVertexArray(L)}function f(L,G,O,re){let C=re.wireframe===!0,q=n[G.id];q===void 0&&(q={},n[G.id]=q);let J=L.isInstancedMesh===!0?L.id:0,k=q[J];k===void 0&&(k={},q[J]=k);let K=k[O.id];K===void 0&&(K={},k[O.id]=K);let Q=K[C];return Q===void 0&&(Q=h(a()),K[C]=Q),Q}function h(L){let G=[],O=[],re=[];for(let C=0;C<t;C++)G[C]=0,O[C]=0,re[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:O,attributeDivisors:re,object:L,attributes:{},index:null}}function m(L,G,O,re){let C=s.attributes,q=G.attributes,J=0,k=O.getAttributes();for(let K in k)if(k[K].location>=0){let X=C[K],$=q[K];if($===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),X===void 0||X.attribute!==$||$&&X.data!==$.data)return!0;J++}return s.attributesNum!==J||s.index!==re}function x(L,G,O,re){let C={},q=G.attributes,J=0,k=O.getAttributes();for(let K in k)if(k[K].location>=0){let X=q[K];X===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));let $={};$.attribute=X,X&&X.data&&($.data=X.data),C[K]=$,J++}s.attributes=C,s.attributesNum=J,s.index=re}function E(){let L=s.newAttributes;for(let G=0,O=L.length;G<O;G++)L[G]=0}function v(L){d(L,0)}function d(L,G){let O=s.newAttributes,re=s.enabledAttributes,C=s.attributeDivisors;O[L]=1,re[L]===0&&(i.enableVertexAttribArray(L),re[L]=1),C[L]!==G&&(i.vertexAttribDivisor(L,G),C[L]=G)}function b(){let L=s.newAttributes,G=s.enabledAttributes;for(let O=0,re=G.length;O<re;O++)G[O]!==L[O]&&(i.disableVertexAttribArray(O),G[O]=0)}function P(L,G,O,re,C,q,J){J===!0?i.vertexAttribIPointer(L,G,O,C,q):i.vertexAttribPointer(L,G,O,re,C,q)}function g(L,G,O,re){E();let C=re.attributes,q=O.getAttributes(),J=G.defaultAttributeValues;for(let k in q){let K=q[k];if(K.location>=0){let Q=C[k];if(Q===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(Q=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(Q=L.instanceColor)),Q!==void 0){let X=Q.normalized,$=Q.itemSize,se=e.get(Q);if(se===void 0)continue;let B=se.buffer,Z=se.type,te=se.bytesPerElement,he=Z===i.INT||Z===i.UNSIGNED_INT||Q.gpuType===ka;if(Q.isInterleavedBufferAttribute){let z=Q.data,T=z.isInterleavedBuffer===!0?z.stride:z.itemSize,V=Q.offset;if(z.isInstancedInterleavedBuffer||z.isInstancedBufferAttribute){for(let N=0;N<K.locationSize;N++)d(K.location+N,z.meshPerAttribute);L.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let N=0;N<K.locationSize;N++)v(K.location+N);i.bindBuffer(i.ARRAY_BUFFER,B);for(let N=0;N<K.locationSize;N++)P(K.location+N,$/K.locationSize,Z,X,T*te,(V+$/K.locationSize*N)*te,he)}else{if(Q.isInstancedBufferAttribute){for(let z=0;z<K.locationSize;z++)d(K.location+z,Q.meshPerAttribute);L.isInstancedMesh!==!0&&re._maxInstanceCount===void 0&&(re._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let z=0;z<K.locationSize;z++)v(K.location+z);i.bindBuffer(i.ARRAY_BUFFER,B);for(let z=0;z<K.locationSize;z++)P(K.location+z,$/K.locationSize,Z,X,$*te,$/K.locationSize*z*te,he)}}else if(J!==void 0){let X=J[k];if(X!==void 0)switch(X.length){case 2:i.vertexAttrib2fv(K.location,X);break;case 3:i.vertexAttrib3fv(K.location,X);break;case 4:i.vertexAttrib4fv(K.location,X);break;default:i.vertexAttrib1fv(K.location,X)}}}}b()}function U(){M();for(let L in n){let G=n[L];for(let O in G){let re=G[O];for(let C in re){let q=re[C];for(let J in q)u(q[J].object),delete q[J];delete re[C]}}delete n[L]}}function I(L){if(n[L.id]===void 0)return;let G=n[L.id];for(let O in G){let re=G[O];for(let C in re){let q=re[C];for(let J in q)u(q[J].object),delete q[J];delete re[C]}}delete n[L.id]}function p(L){for(let G in n){let O=n[G];for(let re in O){let C=O[re];if(C[L.id]===void 0)continue;let q=C[L.id];for(let J in q)u(q[J].object),delete q[J];delete C[L.id]}}}function y(L){for(let G in n){let O=n[G],re=L.isInstancedMesh===!0?L.id:0,C=O[re];if(C!==void 0){for(let q in C){let J=C[q];for(let k in J)u(J[k].object),delete J[k];delete C[q]}delete O[re],Object.keys(O).length===0&&delete n[G]}}}function M(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:c,reset:M,resetDefaultState:S,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:E,enableAttribute:v,disableUnusedAttributes:b}}function h1(i,e,t){let n;function r(a){n=a}function s(a,l){i.drawArrays(n,a,l),t.update(l,n,1)}function o(a,l,u){u!==0&&(i.drawArraysInstanced(n,a,l,u),t.update(l,n,u))}function c(a,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=c}function f1(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let p=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(p){return!(p!==yn&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(p){let y=p===Tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(p!==sn&&p!==fn&&!y&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=a(l);u!==l&&(nt("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:c,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:E,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:g,maxSamples:U,samples:I}}function d1(i){let e=this,t=null,n=0,r=!1,s=!1,o=new kn,c=new at,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let m=f.length!==0||h||n!==0||r;return r=h,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,m){let x=f.clippingPlanes,E=f.clipIntersection,v=f.clipShadows,d=i.get(f);if(!r||x===null||x.length===0||s&&!v)s?u(null):l();else{let b=s?0:n,P=b*4,g=d.clippingState||null;a.value=g,g=u(x,h,P,m);for(let U=0;U!==P;++U)g[U]=t[U];d.clippingState=g,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=b}};function l(){a.value!==t&&(a.value=t,a.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,h,m,x){let E=f!==null?f.length:0,v=null;if(E!==0){if(v=a.value,x!==!0||v===null){let d=m+E*4,b=h.matrixWorldInverse;c.getNormalMatrix(b),(v===null||v.length<d)&&(v=new Float32Array(d));for(let P=0,g=m;P!==E;++P,g+=4)o.copy(f[P]).applyMatrix4(b,c),o.normal.toArray(v,g),v[g+3]=o.constant}a.value=v,a.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,v}}var Bf=256,p1=3,m1=20,id=256,rd=16,g1=3,x1=new oe,v1=new Xe,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:c=x1}=s,a=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=a.autoClear,h=a.autoClearColor,m=a.autoClearDepth,x=a.autoClearStencil,E=e.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,E===null&&(e.background=a.getClearColor(v1));let v=new $r(n,r,u);return v.position.copy(c),v.update(a,e),a.autoClear=f,a.autoClearColor=h,a.autoClearDepth=m,a.autoClearStencil=x,e.background=E,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bf,Sc(e))}_fromTexture(e,t){e.mapping===Mi||e.mapping===Hi?this._setSize(e.image.length===0?Bf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ec(e,!1,!1),n=Math.log2(e)-p1;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ec(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=_1(),this._integrationMaterial=y1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/rd);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-g1)s.roughness.value=c,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let a=c>0?Math.log2(t)+.5*Math.log2(6/(id*Math.pow(c,4)))+.5:0;r.roughness.value=c,r.lodBias.value=a,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=M1());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,n)}};function _1(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function y1(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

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
	`)}function b1(i){let e=new WeakMap,t=new WeakMap,n=null;function r(h,m=!1){return h==null?null:m?o(h):s(h)}function s(h){if(h&&h.isTexture){let m=h.mapping;if(m===Qs||m===js)if(e.has(h)){let x=e.get(h).texture;return c(x,h.mapping)}else{let x=h.image;if(x&&x.height>0){let E=new lo(x.height);return E.fromEquirectangularTexture(i,h),e.set(h,E),h.addEventListener("dispose",l),c(E.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,x=m===Qs||m===js,E=m===Mi||m===Hi;if(x||E){let v=t.get(h),d=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new ur(i)),v=x?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{let b=h.image;return x&&b&&b.height>0||E&&b&&a(b)?(n===null&&(n=new ur(i)),v=x?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function c(h,m){return m===Qs?h.mapping=Mi:m===js&&(h.mapping=Hi),h}function a(h){let m=0,x=6;for(let E=0;E<x;E++)h[E]!==void 0&&m++;return m===x}function l(h){let m=h.target;m.removeEventListener("dispose",l);let x=e.get(m);x!==void 0&&(e.delete(m),x.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let x=t.get(m);x!==void 0&&(t.delete(m),x.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:f}}function S1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r=i.getExtension(n);return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Jn("WebGLRenderer: "+n+" extension not supported."),r}}}function w1(i,e,t,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function c(x){a(x.target)}function a(x){x.index!==null&&e.remove(x.index);for(let v in x.attributes)e.remove(x.attributes[v]);x.removeEventListener("dispose",c),delete r[x.id],o.unregister(x);let E=s.get(x);E&&(e.remove(E),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function l(x,E){return r[E.id]!==void 0||(E.addEventListener("dispose",c),r[E.id]=new WeakRef(E),o.register(E,E.id,E),t.memory.geometries++),E}function u(x){let E=x.attributes;for(let v in E)e.update(E[v],i.ARRAY_BUFFER)}function f(x){let E=x.index,v=x.attributes.position,d=0;if(v===void 0)return;let b=E!==null?E.count:v.count-1,P=v.count>=65535?Gr:zr,g=new P(Math.ceil(b/3)*6,1),U=g.array;if(E!==null){let p=E.array;d=E.version;for(let y=0,M=0;y<b;y+=3){let S=p[y+0],L=p[y+1],G=p[y+2];U[M++]=S,U[M++]=L,U[M++]=L,U[M++]=G,U[M++]=G,U[M++]=S}}else{d=v.version;for(let p=0,y=0;p<b;p+=3){let M=p+0,S=p+1,L=p+2;U[y++]=M,U[y++]=S,U[y++]=S,U[y++]=L,U[y++]=L,U[y++]=M}}g.version=d;let I=s.get(x);I&&e.remove(I),s.set(x,g)}function h(x){let E=s.get(x);if(E){let v=x.index;v!==null&&E.version<v.version&&f(x)}else f(x);return s.get(x)}function m(){for(let x in r){let E=r[x].deref();E!==void 0&&a(E)}}return{get:l,update:u,getWireframeAttribute:h,dispose:m}}function A1(i,e,t){let n;function r(f){n=f}let s,o;function c(f){s=f.type,o=f.bytesPerElement}function a(f,h){i.drawElements(n,h,s,f*o),t.update(h,n,1)}function l(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,s,f*o,m),t.update(h,n,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,f,0,m);let E=0;for(let v=0;v<m;v++)E+=h[v];t.update(E,n,1)}this.setMode=r,this.setIndex=c,this.render=a,this.renderInstances=l,this.renderMultiDraw=u}function T1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,c){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=c*(s/3);break;case i.LINES:t.lines+=c*(s/2);break;case i.LINE_STRIP:t.lines+=c*(s-1);break;case i.LINE_LOOP:t.lines+=c*s;break;case i.POINTS:t.points+=c*s;break;default:rt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function E1(i,e,t){let n=new WeakMap,r=new yt;function s(o,c,a){let l=o.morphTargetInfluences,u=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(c);if(h===void 0||h.count!==f){let M=function(){p.dispose(),n.delete(c),c.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let m=c.morphAttributes.position!==void 0,x=c.morphAttributes.normal!==void 0,E=c.morphAttributes.color!==void 0,v=c.morphAttributes.position||[],d=c.morphAttributes.normal||[],b=c.morphAttributes.color||[],P=0;m===!0&&(P=1),x===!0&&(P=2),E===!0&&(P=3);let g=c.attributes.position.count*P,U=1;g>e.maxTextureSize&&(U=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let I=new Float32Array(g*U*4*f),p=new nr(I,g,U,f);p.type=fn,p.needsUpdate=!0;let y=P*4;for(let S=0;S<f;S++){let L=v[S],G=d[S],O=b[S],re=g*U*4*S;for(let C=0;C<L.count;C++){let q=C*y;m===!0&&(r.fromBufferAttribute(L,C),I[re+q+0]=r.x,I[re+q+1]=r.y,I[re+q+2]=r.z,I[re+q+3]=0),x===!0&&(r.fromBufferAttribute(G,C),I[re+q+4]=r.x,I[re+q+5]=r.y,I[re+q+6]=r.z,I[re+q+7]=0),E===!0&&(r.fromBufferAttribute(O,C),I[re+q+8]=r.x,I[re+q+9]=r.y,I[re+q+10]=r.z,I[re+q+11]=O.itemSize===4?r.w:1)}}h={count:f,texture:p,size:new Pe(g,U)},n.set(c,h),c.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let E=0;E<l.length;E++)m+=l[E];let x=c.morphTargetsRelative?1:1-m;a.getUniforms().setValue(i,"morphTargetBaseInfluence",x),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function R1(i,e,t,n,r){let s=new WeakMap;function o(l){let u=r.render.frame,f=l.geometry,h=e.get(l,f);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let m=l.skeleton;s.get(m)!==u&&(m.update(),s.set(m,u))}return h}function c(){s=new WeakMap}function a(l){let u=l.target;u.removeEventListener("dispose",a),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:c}}var C1={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[ql]:"ACES_FILMIC_TONE_MAPPING",[Js]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Xl]:"CUSTOM_TONE_MAPPING"};function P1(i,e,t,n,r,s){let o=new xn(e,t,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,a=null,l=null,u=new st;u.setAttribute("position",new St([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new St([0,2,0,0,2,0],2));let f=new Sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Oe(u,f),m=new rr(-1,1,1,-1,0,1),x=null,E=null,v=!1,d,b=null,P=[],g=!1,U=performance.now();this.setSize=function(I,p){o.setSize(I,p),c!==null&&c.setSize(I,p),a!==null&&a.setSize(I,p);for(let y=0;y<P.length;y++){let M=P[y];M.setSize&&M.setSize(I,p)}},this.setEffects=function(I){P=I,g=P.length>0&&P[0].isRenderPass===!0;let p=o.width,y=o.height;P.length>0&&c===null&&(c=new xn(p,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),a=new xn(p,y,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let M=r===!0&&P.some(S=>S.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&l===null&&(l=new xi(p,y),s===!0&&(l.format=ni,l.type=ar)),o.dispose(),o.depthTexture=M?l:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let S=0;S<P.length;S++){let L=P[S];L.setSize&&L.setSize(p,y),M&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(l)}},this.begin=function(I,p){if(v||I.toneMapping===ti&&P.length===0)return!1;if(b=p,p!==null){let y=p.width,M=p.height;(o.width!==y||o.height!==M)&&this.setSize(y,M)}return g===!1&&I.setRenderTarget(o),d=I.toneMapping,I.toneMapping=ti,!0},this.hasRenderPass=function(){return g},this.end=function(I){I.toneMapping=d,v=!0;let p=performance.now(),y=(p-U)/1e3;U=p;let M=o,S=c;for(let L=0;L<P.length;L++){let G=P[L];G.enabled!==!1&&(G.render(I,S,M,y),G.needsSwap!==!1&&(M=S,S=S===c?a:c))}if(x!==I.outputColorSpace||E!==I.toneMapping){x=I.outputColorSpace,E=I.toneMapping,f.defines={},xt.getTransfer(x)===Rt&&(f.defines.SRGB_TRANSFER="");let L=C1[E];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=M.texture,I.setRenderTarget(b),I.render(h,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),f.dispose()}}var sd=new hn,od=new xi(1,1),ad=new Fs(1),cd=new nr,ld=new Br,ud=new Us,Of=[],zf=[],Gf=new Float32Array(16),kf=new Float32Array(9),Vf=new Float32Array(4);function ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Of[r];if(s===void 0&&(s=new Float32Array(r),Of[r]=s),e!==0){n.toArray(s,0);for(let o=1,c=0;o!==e;++o)c+=t,i[o].toArray(s,c)}return s}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Cc(i,e){let t=zf[e];t===void 0&&(t=new Int32Array(e),zf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function D1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function N1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function U1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Vf.set(n),i.uniformMatrix2fv(this.addr,!1,Vf),en(t,n)}}function F1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;kf.set(n),i.uniformMatrix3fv(this.addr,!1,kf),en(t,n)}}function B1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(jt(t,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),en(t,n)}}function O1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function V1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function H1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function W1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function q1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Pc(i){return i.version===0&&(i.compareFunction=ru,i.needsUpdate=!0),i}function X1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=Pc(od):s=sd,t.setTexture2D(e||s,r)}function Y1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ld,r)}function Z1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=Pc(ad):s=ud,t.setTextureCube(e||s,r)}function $1(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||cd,r)}function K1(i){switch(i){case 5126:return I1;case 35664:return L1;case 35665:return D1;case 35666:return N1;case 35674:return U1;case 35675:return F1;case 35676:return B1;case 5124:case 35670:return O1;case 35667:case 35671:return z1;case 35668:case 35672:return G1;case 35669:case 35673:return k1;case 5125:return V1;case 36294:return H1;case 36295:return W1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return X1;case 35679:case 36299:case 36307:return Y1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return $1}}function J1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){let t=ns(e,this.size,2);i.uniform2fv(this.addr,t)}function j1(i,e){let t=ns(e,this.size,3);i.uniform3fv(this.addr,t)}function ex(i,e){let t=ns(e,this.size,4);i.uniform4fv(this.addr,t)}function tx(i,e){let t=ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function nx(i,e){let t=ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ix(i,e){let t=ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function rx(i,e){i.uniform1iv(this.addr,e)}function sx(i,e){i.uniform2iv(this.addr,e)}function ox(i,e){i.uniform3iv(this.addr,e)}function ax(i,e){i.uniform4iv(this.addr,e)}function cx(i,e){i.uniform1uiv(this.addr,e)}function lx(i,e){i.uniform2uiv(this.addr,e)}function ux(i,e){i.uniform3uiv(this.addr,e)}function hx(i,e){i.uniform4uiv(this.addr,e)}function fx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=Pc(od):o=sd;for(let c=0;c!==r;++c)t.setTexture2D(e[c]||o,s[c])}function dx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ld,s[o])}function px(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Pc(ad):o=ud;for(let c=0;c!==r;++c)t.setTextureCube(e[c]||o,s[c])}function mx(i,e,t){let n=this.cache,r=e.length,s=Cc(t,r);jt(n,s)||(i.uniform1iv(this.addr,s),en(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||cd,s[o])}function gx(i){switch(i){case 5126:return J1;case 35664:return Q1;case 35665:return j1;case 35666:return ex;case 35674:return tx;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return rx;case 35667:case 35671:return sx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return cx;case 36294:return lx;case 36295:return ux;case 36296:return hx;case 35678:case 36198:case 36298:case 36306:case 35682:return fx;case 35679:case 36299:case 36307:return dx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var gu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K1(t.type)}},xu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gx(t.type)}},vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let c=r[s];c.setValue(e,t[c.id],n)}}},du=/(\w+)(\])?(\[|\.)?/g;function Hf(i,e){i.seq.push(e),i.map[e.id]=e}function xx(i,e,t){let n=i.name,r=n.length;for(du.lastIndex=0;;){let s=du.exec(n),o=du.lastIndex,c=s[1],a=s[2]==="]",l=s[3];if(a&&(c=c|0),l===void 0||l==="["&&o+2===r){Hf(t,l===void 0?new gu(c,i,e):new xu(c,i,e));break}else{let f=t.map[c];f===void 0&&(f=new vu(c),Hf(t,f)),t=f}}}var es=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=e.getActiveUniform(t,o),a=e.getUniformLocation(t,c.name);xx(c,a,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let c=t[s],a=n[c.id];a.needsUpdate!==!1&&c.setValue(e,a.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Wf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var vx=37297,_x=0;function yx(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let c=o+1;n.push(`${c===e?">":" "} ${c}: ${t[o]}`)}return n.join(`
`)}var qf=new at;function Mx(i){xt._getMatrix(qf,xt.workingColorSpace,i);let e=`mat3( ${qf.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case Rs:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let c=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+yx(i.getShaderSource(e),c)}else return s}function bx(i,e){let t=Mx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Sx={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[ql]:"ACESFilmic",[Js]:"AgX",[Yl]:"Neutral",[Xl]:"Custom"};function wx(i,e){let t=Sx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ac=new oe;function Ax(){xt.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),e=Ac.y.toFixed(4),t=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function Ex(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,c=1;s.type===i.FLOAT_MAT2&&(c=2),s.type===i.FLOAT_MAT3&&(c=3),s.type===i.FLOAT_MAT4&&(c=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:c}}return t}function co(i){return i!==""}function Yf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Zf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function _u(i){return i.replace(Cx,Px)}function Px(i,e){let t=lt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _u(t)}var Ix=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Ix,Lx)}function Lx(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Kf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Dx={[sr]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function Nx(i){return Dx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ux={[Hi]:"ENVMAP_MODE_REFRACTION"};function Fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ux[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bx={[za]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[uf]:"ENVMAP_BLENDING_ADD"};function Ox(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Bx[i.combine]||"ENVMAP_BLENDING_NONE"}function zx(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,c=t.fragmentShader,a=Nx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Fx(t),f=Ox(t),h=Tx(t),m=Ex(s),x=r.createProgram(),E,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(E=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),E.length>0&&(E+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),v.length>0&&(v+=`
`)):(E=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),v=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?lt.tonemapping_pars_fragment:"",t.toneMapping!==ti?wx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,bx("linearToOutputTexel",t.outputColorSpace),Ax(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),o=_u(o),o=Yf(o,t),o=Zf(o,t),c=_u(c),c=Yf(c,t),c=Zf(c,t),o=$f(o),c=$f(c),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,E=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,v=["#define varying in",t.glslVersion===su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let b=d+E+o,P=d+v+c,g=Wf(r,r.VERTEX_SHADER,b),U=Wf(r,r.FRAGMENT_SHADER,P);r.attachShader(x,g),r.attachShader(x,U),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(S){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(x)||"",G=r.getShaderInfoLog(g)||"",O=r.getShaderInfoLog(U)||"",re=L.trim(),C=G.trim(),q=O.trim(),J=!0,k=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,g,U);else{let K=Xf(r,g,"vertex"),Q=Xf(r,U,"fragment");rt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+re+`
`+K+`
`+Q)}else re!==""?nt("WebGLProgram: Program Info Log:",re):(C===""||q==="")&&(k=!1);k&&(S.diagnostics={runnable:J,programLog:re,vertexShader:{log:C,prefix:E},fragmentShader:{log:q,prefix:v}})}r.deleteShader(g),r.deleteShader(U),p=new es(r,x),y=Rx(r,x)}let p;this.getUniforms=function(){return p===void 0&&I(this),p};let y;this.getAttributes=function(){return y===void 0&&I(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,vx)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_x++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=g,this.fragmentShader=U,this}var Gx=0,yu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mu(e),t.set(e,n)),n}},Mu=class{constructor(e){this.id=Gx++,this.code=e,this.usedTimes=0}};function kx(i){return i===Wi||i===ro||i===so}function Vx(i,e,t,n,r,s){let o=new Cs,c=new yu,a=new Set,l=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return a.add(p),p===0?"uv":`uv${p}`}function x(p,y,M,S,L,G){let O=S.fog,re=L.geometry,C=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?S.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,J=e.get(p.envMap||C,q),k=h[p.type],K=n.precision;p.precision!==null&&(K=n.getMaxPrecision(p.precision),K!==p.precision&&nt("WebGLProgram.getParameters:",p.precision,"not supported, using",K,"instead."));let Q=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,X=Q!==void 0?Q.length:0,$=0;re.morphAttributes.position!==void 0&&($=1),re.morphAttributes.normal!==void 0&&($=2),re.morphAttributes.color!==void 0&&($=3);let se,B,Z,te;if(k){let Be=ri[k];se=Be.vertexShader,B=Be.fragmentShader}else{se=p.vertexShader,B=p.fragmentShader;let Be=c.getVertexShaderStage(p),it=c.getFragmentShaderStage(p);c.update(p,Be,it),Z=Be.id,te=it.id}let he=i.getRenderTarget(),z=i.state.buffers.depth.getReversed(),T=L.isInstancedMesh===!0,V=L.isBatchedMesh===!0,N=!!p.map,H=!!p.matcap,ce=!!J,Y=ce&&J.isPMREMTexture===!0,ie=!!p.aoMap,ee=!!p.lightMap,j=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,de=!!p.displacementMap,_=!!p.emissiveMap,F=!!p.metalnessMap,D=!!p.roughnessMap,ue=p.anisotropy>0,R=p.clearcoat>0,fe=p.diffuseRoughness>0,ye=p.dispersion>0,Me=p.retroreflectivity>0,xe=p.iridescence>0,De=p.sheen>0,ge=p.transmission>0,Ce=ue&&!!p.anisotropyMap,A=R&&!!p.clearcoatMap,w=R&&!!p.clearcoatNormalMap,ne=R&&!!p.clearcoatRoughnessMap,_e=fe&&!!p.diffuseRoughnessMap,pe=xe&&!!p.iridescenceMap,Re=xe&&!!p.iridescenceThicknessMap,we=De&&!!p.sheenColorMap,ve=De&&!!p.sheenRoughnessMap,be=!!p.specularMap,Ne=!!p.specularColorMap,ze=!!p.specularIntensityMap,ae=ge&&!!p.transmissionMap,Te=ge&&!!p.thicknessMap,Ie=!!p.gradientMap,Fe=!!p.alphaMap,Ge=p.alphaTest>0,We=!!p.alphaHash,et=!!p.extensions,Le=ti;p.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Le=i.toneMapping);let ct=Y?J.isCompressedCubeTexture?J.image[0].mipmaps:J.mipmaps:null,He={shaderID:k,shaderType:p.type,shaderName:p.name,vertexShader:se,fragmentShader:B,defines:p.defines,customVertexShaderID:Z,customFragmentShaderID:te,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:K,batching:V,batchingColor:V&&L._colorsTexture!==null,instancing:T,instancingColor:T&&L.instanceColor!==null,instancingMorph:T&&L.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:N,matcap:H,envMap:ce,envMapMode:ce&&J.mapping,envMapPMREM:Y,envMapMaxLod:Y?ct.length-1:null,envMapSize:Y?ct[0].width:null,aoMap:ie,lightMap:ee,bumpMap:j,normalMap:le,displacementMap:de,emissiveMap:_,normalMapObjectSpace:le&&p.normalMapType===pf,normalMapTangentSpace:le&&p.normalMapType===oo,packedNormalMap:le&&p.normalMapType===oo&&kx(p.normalMap.format),metalnessMap:F,roughnessMap:D,anisotropy:ue,anisotropyMap:Ce,clearcoat:R,clearcoatMap:A,clearcoatNormalMap:w,clearcoatRoughnessMap:ne,diffuseRoughness:fe,diffuseRoughnessMap:_e,dispersion:ye,retroreflection:Me,iridescence:xe,iridescenceMap:pe,iridescenceThicknessMap:Re,sheen:De,sheenColorMap:we,sheenRoughnessMap:ve,specularMap:be,specularColorMap:Ne,specularIntensityMap:ze,transmission:ge,transmissionMap:ae,thicknessMap:Te,gradientMap:Ie,opaque:p.transparent===!1&&p.blending===Jr&&p.alphaToCoverage===!1,alphaMap:Fe,alphaTest:Ge,alphaHash:We,combine:p.combine,mapUv:N&&m(p.map.channel),aoMapUv:ie&&m(p.aoMap.channel),lightMapUv:ee&&m(p.lightMap.channel),bumpMapUv:j&&m(p.bumpMap.channel),normalMapUv:le&&m(p.normalMap.channel),displacementMapUv:de&&m(p.displacementMap.channel),emissiveMapUv:_&&m(p.emissiveMap.channel),metalnessMapUv:F&&m(p.metalnessMap.channel),roughnessMapUv:D&&m(p.roughnessMap.channel),anisotropyMapUv:Ce&&m(p.anisotropyMap.channel),clearcoatMapUv:A&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_e&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:ve&&m(p.sheenRoughnessMap.channel),specularMapUv:be&&m(p.specularMap.channel),specularColorMapUv:Ne&&m(p.specularColorMap.channel),specularIntensityMapUv:ze&&m(p.specularIntensityMap.channel),transmissionMapUv:ae&&m(p.transmissionMap.channel),thicknessMapUv:Te&&m(p.thicknessMap.channel),alphaMapUv:Fe&&m(p.alphaMap.channel),vertexTangents:!!re.attributes.tangent&&(le||ue),vertexNormals:!!re.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!re.attributes.uv&&(N||Fe),fog:!!O,useFog:p.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||re.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:z,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:re.attributes.position!==void 0,morphTargets:re.morphAttributes.position!==void 0,morphNormals:re.morphAttributes.normal!==void 0,morphColors:re.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:$,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Be=>Be.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&M.length>0,shadowMapType:i.shadowMap.type,toneMapping:Le,decodeVideoTexture:N&&p.map.isVideoTexture===!0&&xt.getTransfer(p.map.colorSpace)===Rt,decodeVideoTextureEmissive:_&&p.emissiveMap.isVideoTexture===!0&&xt.getTransfer(p.emissiveMap.colorSpace)===Rt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Xt,flipSided:p.side===Kt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:et&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&p.extensions.multiDraw===!0||V)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return He.vertexUv1s=a.has(1),He.vertexUv2s=a.has(2),He.vertexUv3s=a.has(3),a.clear(),He}function E(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let M in p.defines)y.push(M),y.push(p.defines[M]);return p.isRawShaderMaterial===!1&&(v(y,p),d(y,p)),y.push(p.customProgramCacheKey),y.join()}function v(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function d(p,y){o.disableAll(),y.instancing&&o.enable(0),y.instancingColor&&o.enable(1),y.instancingMorph&&o.enable(2),y.matcap&&o.enable(3),y.envMap&&o.enable(4),y.normalMapObjectSpace&&o.enable(5),y.normalMapTangentSpace&&o.enable(6),y.clearcoat&&o.enable(7),y.iridescence&&o.enable(8),y.alphaTest&&o.enable(9),y.vertexColors&&o.enable(10),y.vertexAlphas&&o.enable(11),y.vertexUv1s&&o.enable(12),y.vertexUv2s&&o.enable(13),y.vertexUv3s&&o.enable(14),y.vertexTangents&&o.enable(15),y.anisotropy&&o.enable(16),y.alphaHash&&o.enable(17),y.batching&&o.enable(18),y.dispersion&&o.enable(19),y.retroreflection&&o.enable(24),y.diffuseRoughness&&o.enable(25),y.batchingColor&&o.enable(20),y.gradientMap&&o.enable(21),y.packedNormalMap&&o.enable(22),y.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reversedDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),y.numLightProbeGrids>0&&o.enable(22),y.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function b(p){let y=h[p.type],M;if(y){let S=ri[y];M=If.clone(S.uniforms)}else M=p.uniforms;return M}function P(p,y){let M=u.get(y);return M!==void 0?++M.usedTimes:(M=new zx(i,y,p,r),l.push(M),u.set(y,M)),M}function g(p){if(--p.usedTimes===0){let y=l.indexOf(p);l[y]=l[l.length-1],l.pop(),u.delete(p.cacheKey),p.destroy()}}function U(p){c.remove(p)}function I(){c.dispose()}return{getParameters:x,getProgramCacheKey:E,getUniforms:b,acquireProgram:P,releaseProgram:g,releaseShaderCache:U,programs:l,dispose:I}}function Hx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function r(o,c,a){i.get(o)[c]=a}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Wx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Qf(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function c(h,m,x,E,v,d){let b=i[e];return b===void 0?(b={id:h.id,object:h,geometry:m,material:x,materialVariant:o(h),groupOrder:E,renderOrder:h.renderOrder,z:v,group:d},i[e]=b):(b.id=h.id,b.object=h,b.geometry=m,b.material=x,b.materialVariant=o(h),b.groupOrder=E,b.renderOrder=h.renderOrder,b.z=v,b.group=d),e++,b}function a(h,m,x,E,v,d,b){b.reversedDepth===!0&&(v=-v);let P=c(h,m,x,E,v,d);x.transmission>0?n.push(P):x.transparent===!0?r.push(P):t.push(P)}function l(h,m,x,E,v,d){let b=c(h,m,x,E,v,d);x.transmission>0?n.unshift(b):x.transparent===!0?r.unshift(b):t.unshift(b)}function u(h,m){t.length>1&&t.sort(h||Wx),n.length>1&&n.sort(m||Jf),r.length>1&&r.sort(m||Jf)}function f(){for(let h=e,m=i.length;h<m;h++){let x=i[h];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:f,sort:u}}function qx(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Qf,i.set(n,[o])):r>=s.length?(o=new Qf,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Xx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new oe,color:new Xe};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return i[e.id]=t,t}}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zx=0;function $x(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kx(i){let e=new Xx,t=Yx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new oe,s=new je,o=new je;function c(l){let u=0,f=0,h=0,m=0,x=0,E=0,v=0,d=0,b=0,P=0,g=0,U=0,I=0,p=0,y=0,M=0;l.sort($x);for(let L=0,G=l.length;L<G;L++){let O=l[L],re=O.color,C=O.intensity,q=O.distance,J=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Wi?J=O.shadow.map.texture:J=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)u+=re.r*C,f+=re.g*C,h+=re.b*C;else if(O.isSunLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,Q=t.get(O);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[x]=Q,n.sunShadowMap[x]=J;let X=K.getViewportCount();for(let $=0;$<X;$++)n.sunShadowMatrix[E+$]=K.getMatrix($),n.sunShadowCascade[E+$]=K._cascadeData[$];E+=X,x++}n.sun[m]=k,m++}else if(O.isDirectionalLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let K=O.shadow,Q=t.get(O);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.directionalShadow[v]=Q,n.directionalShadowMap[v]=J,n.directionalShadowMatrix[v]=O.shadow.matrix,U++}n.directional[v]=k,v++}else if(O.isSpotLight){let k=e.get(O);k.position.setFromMatrixPosition(O.matrixWorld),k.color.copy(re).multiplyScalar(C),k.distance=q,k.coneCos=Math.cos(O.angle),k.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),k.decay=O.decay,n.spot[b]=k;let K=O.shadow;if(O.map&&(n.spotLightMap[y]=O.map,y++,K.updateMatrices(O),O.castShadow&&M++),n.spotLightMatrix[b]=K.matrix,O.castShadow){let Q=t.get(O);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,n.spotShadow[b]=Q,n.spotShadowMap[b]=J,p++}b++}else if(O.isRectAreaLight){let k=e.get(O);k.color.copy(re).multiplyScalar(C),k.halfWidth.set(O.width*.5,0,0),k.halfHeight.set(0,O.height*.5,0),n.rectArea[P]=k,P++}else if(O.isPointLight){let k=e.get(O);if(k.color.copy(O.color).multiplyScalar(O.intensity),k.distance=O.distance,k.decay=O.decay,O.castShadow){let K=O.shadow,Q=t.get(O);Q.shadowIntensity=K.intensity,Q.shadowBias=K.bias,Q.shadowNormalBias=K.normalBias,Q.shadowRadius=K.radius,Q.shadowMapSize=K.mapSize,Q.shadowCameraNear=K.camera.near,Q.shadowCameraFar=K.camera.far,n.pointShadow[d]=Q,n.pointShadowMap[d]=J,n.pointShadowMatrix[d]=O.shadow.matrix,I++}n.point[d]=k,d++}else if(O.isHemisphereLight){let k=e.get(O);k.skyColor.copy(O.color).multiplyScalar(C),k.groundColor.copy(O.groundColor).multiplyScalar(C),n.hemi[g]=k,g++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qe.LTC_FLOAT_1,n.rectAreaLTC2=qe.LTC_FLOAT_2):(n.rectAreaLTC1=qe.LTC_HALF_1,n.rectAreaLTC2=qe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let S=n.hash;(S.sunLength!==m||S.directionalLength!==v||S.pointLength!==d||S.spotLength!==b||S.rectAreaLength!==P||S.hemiLength!==g||S.numSunShadows!==x||S.numDirectionalShadows!==U||S.numPointShadows!==I||S.numSpotShadows!==p||S.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=v,n.spot.length=b,n.rectArea.length=P,n.point.length=d,n.hemi.length=g,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,S.sunLength=m,S.directionalLength=v,S.pointLength=d,S.spotLength=b,S.rectAreaLength=P,S.hemiLength=g,S.numSunShadows=x,S.numDirectionalShadows=U,S.numPointShadows=I,S.numSpotShadows=p,S.numSpotMaps=y,n.version=Zx++)}function a(l,u){let f=0,h=0,m=0,x=0,E=0,v=0,d=u.matrixWorldInverse;for(let b=0,P=l.length;b<P;b++){let g=l[b];if(g.isSunLight){let U=n.sun[f];U.direction.setFromMatrixPosition(g.matrixWorld),U.direction.transformDirection(d),f++}else if(g.isDirectionalLight){let U=n.directional[h];U.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),h++}else if(g.isSpotLight){let U=n.spot[x];U.position.setFromMatrixPosition(g.matrixWorld),U.position.applyMatrix4(d),U.direction.setFromMatrixPosition(g.matrixWorld),r.setFromMatrixPosition(g.target.matrixWorld),U.direction.sub(r),U.direction.transformDirection(d),x++}else if(g.isRectAreaLight){let U=n.rectArea[E];U.position.setFromMatrixPosition(g.matrixWorld),U.position.applyMatrix4(d),o.identity(),s.copy(g.matrixWorld),s.premultiply(d),o.extractRotation(s),U.halfWidth.set(g.width*.5,0,0),U.halfHeight.set(0,g.height*.5,0),U.halfWidth.applyMatrix4(o),U.halfHeight.applyMatrix4(o),E++}else if(g.isPointLight){let U=n.point[m];U.position.setFromMatrixPosition(g.matrixWorld),U.position.applyMatrix4(d),m++}else if(g.isHemisphereLight){let U=n.hemi[v];U.direction.setFromMatrixPosition(g.matrixWorld),U.direction.transformDirection(d),v++}}}return{setup:c,setupView:a,state:n}}function jf(i){let e=new Kx(i),t=[],n=[],r=[];function s(f){u.camera=f,t.length=0,n.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function c(f){n.push(f)}function a(){e.setup(t),r.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function l(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:c}}function Jx(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),c;return o===void 0?(c=new jf(i),e.set(r,[c])):s>=o.length?(c=new jf(i),o.push(c)):c=o[s],c}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qx=`void main() {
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
}`,ev=[new oe(1,0,0),new oe(-1,0,0),new oe(0,1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1)],tv=[new oe(0,-1,0),new oe(0,-1,0),new oe(0,0,1),new oe(0,0,-1),new oe(0,-1,0),new oe(0,-1,0)],ed=new je,ao=new oe,pu=new oe;function nv(i,e,t){let n=new Fi,r=new Pe,s=new Pe,o=new yt,c=new wa,a=new Aa,l={},u=t.maxTextureSize,f={[Vi]:Kt,[Kt]:Vi,[Xt]:Xt},h=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:Qx,fragmentShader:jx}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let x=new st;x.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Oe(x,h),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let d=this.type;this.render=function(I,p,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;this.type===Hh&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let M=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(_i),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let O=d!==this.type;O&&p.traverse(function(re){re.material&&(Array.isArray(re.material)?re.material.forEach(C=>C.needsUpdate=!0):re.material.needsUpdate=!0)});for(let re=0,C=I.length;re<C;re++){let q=I[re],J=q.shadow;if(J===void 0){nt("WebGLShadowMap:",q,"has no shadow.");continue}if(J.autoUpdate===!1&&J.needsUpdate===!1)continue;r.copy(J.mapSize);let k=J.getFrameExtents();r.multiply(k),s.copy(J.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,J.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,J.mapSize.y=s.y));let K=i.state.buffers.depth.getReversed();if(J.camera._reversedDepth=K,J.map===null||O===!0){if(J.map!==null&&(J.map.depthTexture!==null&&(J.map.depthTexture.dispose(),J.map.depthTexture=null),J.map.dispose()),this.type===Kr){if(q.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}J.map=new xn(r.x,r.y,{format:Wi,type:Tn,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),J.map.texture.name=q.name+".shadowMap",J.map.depthTexture=new xi(r.x,r.y,fn),J.map.depthTexture.name=q.name+".shadowMapDepth",J.map.depthTexture.format=Qn,J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=kt,J.map.depthTexture.magFilter=kt}else q.isPointLight?(J.map=new lo(r.x),J.map.depthTexture=new Fs(r.x,Xn)):(J.map=new xn(r.x,r.y),J.map.depthTexture=new xi(r.x,r.y,Xn)),J.map.depthTexture.name=q.name+".shadowMap",J.map.depthTexture.format=Qn,this.type===sr?(J.map.depthTexture.compareFunction=K?iu:nu,J.map.depthTexture.minFilter=Wt,J.map.depthTexture.magFilter=Wt):(J.map.depthTexture.compareFunction=null,J.map.depthTexture.minFilter=kt,J.map.depthTexture.magFilter=kt);J.camera.updateProjectionMatrix()}J.map.isWebGLCubeRenderTarget!==!0&&(J.map.width!==r.x||J.map.height!==r.y)&&J.map.setSize(r.x,r.y);let Q=J.map.isWebGLCubeRenderTarget?6:J.getViewportCount();q.isPointLight!==!0&&J.updateMatrices(q,y);let X=(J.camera.layers.mask&4294967294)!==0?J.camera.layers:y.layers;for(let $=0;$<Q;$++){let se=J.getCamera($);if(q.isPointLight){let B=J.camera,Z=J.matrix,te=q.distance||B.far;te!==B.far&&(B.far=te,B.updateProjectionMatrix()),ao.setFromMatrixPosition(q.matrixWorld),B.position.copy(ao),pu.copy(B.position),pu.add(ev[$]),B.up.copy(tv[$]),B.lookAt(pu),B.updateMatrixWorld(),Z.makeTranslation(-ao.x,-ao.y,-ao.z),ed.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J._frustum.setFromProjectionMatrix(ed,B.coordinateSystem,B.reversedDepth)}if(J.map.isWebGLCubeRenderTarget)i.setRenderTarget(J.map,$),i.clear();else{$===0&&(i.setRenderTarget(J.map),i.clear());let B=J.getViewport($);o.set(s.x*B.x,s.y*B.y,s.x*B.z,s.y*B.w),G.viewport(o)}n=J.getFrustum($),g(p,y,se,q,X,this.type)}J.isPointLightShadow!==!0&&this.type===Kr&&b(J,y),J.needsUpdate=!1}d=this.type,v.needsUpdate=!1,i.setRenderTarget(M,S,L)};function b(I,p){let y=e.update(E);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,m.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),I.mapPass===null?I.mapPass=new xn(r.x,r.y,{format:Wi,type:Tn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),h.uniforms.shadow_pass.value=I.map.depthTexture,h.uniforms.resolution.value.set(I.map.width,I.map.height),h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(p,null,y,h,E,null),m.uniforms.shadow_pass.value=I.mapPass.texture,m.uniforms.resolution.value.set(I.map.width,I.map.height),m.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(p,null,y,m,E,null)}function P(I,p,y,M){let S=null,L=y.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(L!==void 0)S=L;else if(S=y.isPointLight===!0?a:c,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=S.uuid,O=p.uuid,re=l[G];re===void 0&&(re={},l[G]=re);let C=re[O];C===void 0&&(C=S.clone(),re[O]=C,p.addEventListener("dispose",U)),S=C}if(S.visible=p.visible,S.wireframe=p.wireframe,M===Kr?S.side=p.shadowSide!==null?p.shadowSide:p.side:S.side=p.shadowSide!==null?p.shadowSide:f[p.side],S.alphaMap=p.alphaMap,S.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,S.map=p.map,S.clipShadows=p.clipShadows,S.clippingPlanes=p.clippingPlanes,S.clipIntersection=p.clipIntersection,S.displacementMap=p.displacementMap,S.displacementScale=p.displacementScale,S.displacementBias=p.displacementBias,S.wireframeLinewidth=p.wireframeLinewidth,S.linewidth=p.linewidth,y.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let G=i.properties.get(S);G.light=y}return S}function g(I,p,y,M,S,L){if(I.visible===!1)return;if(I.layers.test(S)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&L===Kr)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,I.matrixWorld);let re=e.update(I),C=I.material;if(Array.isArray(C)){let q=re.groups;for(let J=0,k=q.length;J<k;J++){let K=q[J],Q=C[K.materialIndex];if(Q&&Q.visible){let X=P(I,Q,M,L);I.onBeforeShadow(i,I,p,y,re,X,K),i.renderBufferDirect(y,null,re,X,I,K),I.onAfterShadow(i,I,p,y,re,X,K)}}}else if(C.visible){let q=P(I,C,M,L);I.onBeforeShadow(i,I,p,y,re,q,null),i.renderBufferDirect(y,null,re,q,I,null),I.onAfterShadow(i,I,p,y,re,q,null)}}let O=I.children;for(let re=0,C=O.length;re<C;re++)g(O[re],p,y,M,S,L)}function U(I){I.target.removeEventListener("dispose",U);for(let y in l){let M=l[y],S=I.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}function iv(i,e){function t(){let ae=!1,Te=new yt,Ie=null,Fe=new yt(0,0,0,0);return{setMask:function(Ge){Ie!==Ge&&!ae&&(i.colorMask(Ge,Ge,Ge,Ge),Ie=Ge)},setLocked:function(Ge){ae=Ge},setClear:function(Ge,We,et,Le,ct){ct===!0&&(Ge*=Le,We*=Le,et*=Le),Te.set(Ge,We,et,Le),Fe.equals(Te)===!1&&(i.clearColor(Ge,We,et,Le),Fe.copy(Te))},reset:function(){ae=!1,Ie=null,Fe.set(-1,0,0,0)}}}function n(){let ae=!1,Te=!1,Ie=null,Fe=null,Ge=null;return{setReversed:function(We){if(Te!==We){let et=e.get("EXT_clip_control");We?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Te=We;let Le=Ge;Ge=null,this.setClear(Le)}},getReversed:function(){return Te},setTest:function(We){We?z(i.DEPTH_TEST):T(i.DEPTH_TEST)},setMask:function(We){Ie!==We&&!ae&&(i.depthMask(We),Ie=We)},setFunc:function(We){if(Te&&(We=Af[We]),Fe!==We){switch(We){case sa:i.depthFunc(i.NEVER);break;case oa:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Fe=We}},setLocked:function(We){ae=We},setClear:function(We){Ge!==We&&(Ge=We,Te&&(We=1-We),i.clearDepth(We))},reset:function(){ae=!1,Ie=null,Fe=null,Ge=null,Te=!1}}}function r(){let ae=!1,Te=null,Ie=null,Fe=null,Ge=null,We=null,et=null,Le=null,ct=null;return{setTest:function(He){ae||(He?z(i.STENCIL_TEST):T(i.STENCIL_TEST))},setMask:function(He){Te!==He&&!ae&&(i.stencilMask(He),Te=He)},setFunc:function(He,Be,it){(Ie!==He||Fe!==Be||Ge!==it)&&(i.stencilFunc(He,Be,it),Ie=He,Fe=Be,Ge=it)},setOp:function(He,Be,it){(We!==He||et!==Be||Le!==it)&&(i.stencilOp(He,Be,it),We=He,et=Be,Le=it)},setLocked:function(He){ae=He},setClear:function(He){ct!==He&&(i.clearStencil(He),ct=He)},reset:function(){ae=!1,Te=null,Ie=null,Fe=null,Ge=null,We=null,et=null,Le=null,ct=null}}}let s=new t,o=new n,c=new r,a={},l=new WeakMap,u={},f={},h={},m=new WeakMap,x=[],E=null,v=!1,d=null,b=null,P=null,g=null,U=null,I=null,p=null,y=new Xe(0,0,0),M=0,S=!1,L=null,G=null,O=null,re=null,C=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),J=!1,k=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(K)[1]),J=k>=1):K.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),J=k>=2);let Q=null,X={},$=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),B=new yt().fromArray($),Z=new yt().fromArray(se);function te(ae,Te,Ie,Fe){let Ge=new Uint8Array(4),We=i.createTexture();i.bindTexture(ae,We),i.texParameteri(ae,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ae,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<Ie;et++)ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,Fe,0,i.RGBA,i.UNSIGNED_BYTE,Ge):i.texImage2D(Te+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ge);return We}let he={};he[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),c.setClear(0),z(i.DEPTH_TEST),o.setFunc(Lr),le(!1),de(Bl),z(i.CULL_FACE),ee(_i);function z(ae){u[ae]!==!0&&(i.enable(ae),u[ae]=!0)}function T(ae){u[ae]!==!1&&(i.disable(ae),u[ae]=!1)}function V(ae,Te){return ae===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===Te&&h[i.READ_FRAMEBUFFER]===Te?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Te),h[i.DRAW_FRAMEBUFFER]=Te,h[i.READ_FRAMEBUFFER]=Te,!0):h[ae]===Te?!1:(i.bindFramebuffer(ae,Te),h[ae]=Te,!0)}function N(ae){return ae===i.FRAMEBUFFER&&(ae=i.DRAW_FRAMEBUFFER),h[ae]||null}function H(ae,Te){let Ie=x,Fe=!1;if(ae){Ie=m.get(Te),Ie===void 0&&(Ie=[],m.set(Te,Ie));let Ge=ae.textures;if(Ie.length!==Ge.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let We=0,et=Ge.length;We<et;We++)Ie[We]=i.COLOR_ATTACHMENT0+We;Ie.length=Ge.length,Fe=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Fe=!0);Fe&&i.drawBuffers(Ie)}function ce(ae){return E!==ae?(i.useProgram(ae),E=ae,!0):!1}let Y={[or]:i.FUNC_ADD,[qh]:i.FUNC_SUBTRACT,[Xh]:i.FUNC_REVERSE_SUBTRACT};Y[Yh]=i.MIN,Y[Zh]=i.MAX;let ie={[$h]:i.ZERO,[Kh]:i.ONE,[Jh]:i.SRC_COLOR,[Gl]:i.SRC_ALPHA,[rf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[jh]:i.DST_ALPHA,[Qh]:i.ONE_MINUS_SRC_COLOR,[kl]:i.ONE_MINUS_SRC_ALPHA,[nf]:i.ONE_MINUS_DST_COLOR,[ef]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[of]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[cf]:i.ONE_MINUS_CONSTANT_ALPHA};function ee(ae,Te,Ie,Fe,Ge,We,et,Le,ct,He){if(ae===_i){v===!0&&(T(i.BLEND),v=!1);return}if(v===!1&&(z(i.BLEND),v=!0),ae!==Wh){if(ae!==d||He!==S){if((b!==or||U!==or)&&(i.blendEquation(i.FUNC_ADD),b=or,U=or),He)switch(ae){case Jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",ae);break}else switch(ae){case Jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case yi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zl:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",ae);break}P=null,g=null,I=null,p=null,y.set(0,0,0),M=0,d=ae,S=He}return}Ge=Ge||Te,We=We||Ie,et=et||Fe,(Te!==b||Ge!==U)&&(i.blendEquationSeparate(Y[Te],Y[Ge]),b=Te,U=Ge),(Ie!==P||Fe!==g||We!==I||et!==p)&&(i.blendFuncSeparate(ie[Ie],ie[Fe],ie[We],ie[et]),P=Ie,g=Fe,I=We,p=et),(Le.equals(y)===!1||ct!==M)&&(i.blendColor(Le.r,Le.g,Le.b,ct),y.copy(Le),M=ct),d=ae,S=!1}function j(ae,Te){ae.side===Xt?T(i.CULL_FACE):z(i.CULL_FACE);let Ie=ae.side===Kt;Te&&(Ie=!Ie),le(Ie),ae.blending===Jr&&ae.transparent===!1?ee(_i):ee(ae.blending,ae.blendEquation,ae.blendSrc,ae.blendDst,ae.blendEquationAlpha,ae.blendSrcAlpha,ae.blendDstAlpha,ae.blendColor,ae.blendAlpha,ae.premultipliedAlpha),o.setFunc(ae.depthFunc),o.setTest(ae.depthTest),o.setMask(ae.depthWrite),s.setMask(ae.colorWrite);let Fe=ae.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(ae.stencilWriteMask),c.setFunc(ae.stencilFunc,ae.stencilRef,ae.stencilFuncMask),c.setOp(ae.stencilFail,ae.stencilZFail,ae.stencilZPass)),F(ae.polygonOffset,ae.polygonOffsetFactor,ae.polygonOffsetUnits),ae.alphaToCoverage===!0?z(i.SAMPLE_ALPHA_TO_COVERAGE):T(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(ae){L!==ae&&(ae?i.frontFace(i.CW):i.frontFace(i.CCW),L=ae)}function de(ae){ae!==kh?(z(i.CULL_FACE),ae!==G&&(ae===Bl?i.cullFace(i.BACK):ae===Vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):T(i.CULL_FACE),G=ae}function _(ae){ae!==O&&(J&&i.lineWidth(ae),O=ae)}function F(ae,Te,Ie){ae?(z(i.POLYGON_OFFSET_FILL),(re!==Te||C!==Ie)&&(re=Te,C=Ie,o.getReversed()&&(Te=-Te,Ie=-Ie),i.polygonOffset(Te,Ie))):T(i.POLYGON_OFFSET_FILL)}function D(ae){ae?z(i.SCISSOR_TEST):T(i.SCISSOR_TEST)}function ue(ae){ae===void 0&&(ae=i.TEXTURE0+q-1),Q!==ae&&(i.activeTexture(ae),Q=ae)}function R(ae,Te,Ie){Ie===void 0&&(Q===null?Ie=i.TEXTURE0+q-1:Ie=Q);let Fe=X[Ie];Fe===void 0&&(Fe={type:void 0,texture:void 0},X[Ie]=Fe),(Fe.type!==ae||Fe.texture!==Te)&&(Q!==Ie&&(i.activeTexture(Ie),Q=Ie),i.bindTexture(ae,Te||he[ae]),Fe.type=ae,Fe.texture=Te)}function fe(){let ae=X[Q];ae!==void 0&&ae.type!==void 0&&(i.bindTexture(ae.type,null),ae.type=void 0,ae.texture=void 0)}function ye(){try{i.compressedTexImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Me(){try{i.compressedTexImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function xe(){try{i.texSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function De(){try{i.texSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function ge(){try{i.compressedTexSubImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function A(){try{i.texStorage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function w(){try{i.texStorage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function ne(){try{i.texImage2D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function _e(){try{i.texImage3D(...arguments)}catch(ae){rt("WebGLState:",ae)}}function pe(ae){return f[ae]!==void 0?f[ae]:i.getParameter(ae)}function Re(ae,Te){f[ae]!==Te&&(i.pixelStorei(ae,Te),f[ae]=Te)}function we(ae){B.equals(ae)===!1&&(i.scissor(ae.x,ae.y,ae.z,ae.w),B.copy(ae))}function ve(ae){Z.equals(ae)===!1&&(i.viewport(ae.x,ae.y,ae.z,ae.w),Z.copy(ae))}function be(ae,Te){let Ie=l.get(Te);Ie===void 0&&(Ie=new WeakMap,l.set(Te,Ie));let Fe=Ie.get(ae);Fe===void 0&&(Fe=i.getUniformBlockIndex(Te,ae.name),i.uniformBlockBinding(Te,Fe,Fe),Ie.set(ae,Fe))}function Ne(ae,Te,Ie){let Ge=l.get(Te).get(ae);a[Ge]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ge,Ie),a[Ge]=Ie)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Q=null,X={},h={},a={},m=new WeakMap,x=[],E=null,v=!1,d=null,b=null,P=null,g=null,U=null,I=null,p=null,y=new Xe(0,0,0),M=0,S=!1,L=null,G=null,O=null,re=null,C=null,B.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),c.reset()}return{buffers:{color:s,depth:o,stencil:c},enable:z,disable:T,bindFramebuffer:V,getBoundFramebuffer:N,drawBuffers:H,useProgram:ce,setBlending:ee,setMaterial:j,setFlipSided:le,setCullFace:de,setLineWidth:_,setPolygonOffset:F,setScissorTest:D,activeTexture:ue,bindTexture:R,unbindTexture:fe,compressedTexImage2D:ye,compressedTexImage3D:Me,texImage2D:ne,texImage3D:_e,pixelStorei:Re,getParameter:pe,updateUBOMapping:be,uniformBlockBinding:Ne,texStorage2D:A,texStorage3D:w,texSubImage2D:xe,texSubImage3D:De,compressedTexSubImage2D:ge,compressedTexSubImage3D:Ce,scissor:we,viewport:ve,reset:ze}}function rv(i,e,t,n,r,s,o){let c=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Pe,u=new WeakMap,f=new Set,h,m=new WeakMap,x=new Set,E=new FinalizationRegistry(A=>x.delete(A)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(A,w){return v?new OffscreenCanvas(A,w):Nr("canvas")}function b(A,w,ne){let _e=1,pe=Ce(A);if((pe.width>ne||pe.height>ne)&&(_e=ne/Math.max(pe.width,pe.height)),_e<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Re=Math.floor(_e*pe.width),we=Math.floor(_e*pe.height);h===void 0&&(h=d(Re,we));let ve=w?d(Re,we):h;return ve.width=Re,ve.height=we,ve.getContext("2d").drawImage(A,0,0,Re,we),nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Re+"x"+we+")."),ve}else return"data"in A&&nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),A;return A}function P(A){return A.type===fn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function g(A){i.generateMipmap(A)}function U(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(A,w,ne,_e,pe,Re=!1){if(A!==null){if(i[A]!==void 0)return i[A];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let we;_e&&(we=e.get("EXT_texture_norm16"),we||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ve=w;if(w===i.RED&&(ne===i.FLOAT&&(ve=i.R32F),ne===i.HALF_FLOAT&&(ve=i.R16F),ne===i.UNSIGNED_BYTE&&(ve=i.R8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.R16_EXT),ne===i.SHORT&&we&&(ve=we.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.R8UI),ne===i.UNSIGNED_SHORT&&(ve=i.R16UI),ne===i.UNSIGNED_INT&&(ve=i.R32UI),ne===i.BYTE&&(ve=i.R8I),ne===i.SHORT&&(ve=i.R16I),ne===i.INT&&(ve=i.R32I)),w===i.RG&&(ne===i.FLOAT&&(ve=i.RG32F),ne===i.HALF_FLOAT&&(ve=i.RG16F),ne===i.UNSIGNED_BYTE&&(ve=i.RG8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.RG16_EXT),ne===i.SHORT&&we&&(ve=we.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RG16UI),ne===i.UNSIGNED_INT&&(ve=i.RG32UI),ne===i.BYTE&&(ve=i.RG8I),ne===i.SHORT&&(ve=i.RG16I),ne===i.INT&&(ve=i.RG32I)),w===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RGB16UI),ne===i.UNSIGNED_INT&&(ve=i.RGB32UI),ne===i.BYTE&&(ve=i.RGB8I),ne===i.SHORT&&(ve=i.RGB16I),ne===i.INT&&(ve=i.RGB32I)),w===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ve=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ve=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ve=i.RGBA32UI),ne===i.BYTE&&(ve=i.RGBA8I),ne===i.SHORT&&(ve=i.RGBA16I),ne===i.INT&&(ve=i.RGBA32I)),w===i.RGB&&(ne===i.UNSIGNED_SHORT&&we&&(ve=we.RGB16_EXT),ne===i.SHORT&&we&&(ve=we.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ve=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ve=i.R11F_G11F_B10F)),w===i.RGBA){let be=Re?Rs:xt.getTransfer(pe);ne===i.FLOAT&&(ve=i.RGBA32F),ne===i.HALF_FLOAT&&(ve=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ve=be===Rt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&we&&(ve=we.RGBA16_EXT),ne===i.SHORT&&we&&(ve=we.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ve=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ve=i.RGB5_A1)}return(ve===i.R16F||ve===i.R32F||ve===i.RG16F||ve===i.RG32F||ve===i.RGBA16F||ve===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ve}function p(A,w){let ne;return A?w===null||w===Xn||w===ar?ne=i.DEPTH24_STENCIL8:w===fn?ne=i.DEPTH32F_STENCIL8:w===Qr&&(ne=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Xn||w===ar?ne=i.DEPTH_COMPONENT24:w===fn?ne=i.DEPTH_COMPONENT32F:w===Qr&&(ne=i.DEPTH_COMPONENT16),ne}function y(A,w){return P(A)===!0||A.isFramebufferTexture&&A.minFilter!==kt&&A.minFilter!==Wt?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function M(A){let w=new WeakRef(A);n.get(A).__ref=w,x.add(w),E.register(A,w,w)}function S(A){let w=n.get(A).__ref;w!==void 0&&(x.delete(w),E.unregister(w))}function L(A){O(A.target)}function G(A){re(A.target)}function O(A){A.removeEventListener("dispose",L),S(A),q(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&f.delete(A)}function re(A){A.removeEventListener("dispose",G),S(A),k(A)}function C(){for(let A of x){let w=A.deref();w!==void 0&&(w.isRenderTarget===!0?re(w):O(w))}x.clear(),f.clear()}function q(A){let w=n.get(A);if(w.__webglInit===void 0)return;let ne=A.source,_e=m.get(ne);if(_e){let pe=_e[w.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&J(A),Object.keys(_e).length===0&&m.delete(ne)}n.remove(A)}function J(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let ne=A.source,_e=m.get(ne);delete _e[w.__cacheKey],o.memory.textures--}function k(A){let w=n.get(A);w.__depthDisposeCallback&&w.__depthDisposeCallback();let ne=A.depthTexture;if(ne&&ne.renderTarget===A&&O(ne),A.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(w.__webglFramebuffer[pe]))for(let Re=0;Re<w.__webglFramebuffer[pe].length;Re++)i.deleteFramebuffer(w.__webglFramebuffer[pe][Re]);else i.deleteFramebuffer(w.__webglFramebuffer[pe]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[pe])}else{if(Array.isArray(w.__webglFramebuffer))for(let pe=0;pe<w.__webglFramebuffer.length;pe++)i.deleteFramebuffer(w.__webglFramebuffer[pe]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let pe=0;pe<w.__webglColorRenderbuffer.length;pe++)w.__webglColorRenderbuffer[pe]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[pe]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let _e=A.textures;for(let pe=0,Re=_e.length;pe<Re;pe++){let we=n.get(_e[pe]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(_e[pe])}n.remove(A)}let K=0;function Q(){K=0}function X(){return K}function $(A){K=A}function se(){let A=K;return A>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,A}function B(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.mipmapsAutoUpdate),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function Z(A,w){let ne=n.get(A);if(A.isVideoTexture&&De(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&ne.__version!==A.version){let _e=A.image;if(_e===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(_e.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ee(ne,A,w);return}}else A.isExternalTexture&&(ne.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+w)}function te(A,w){let ne=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&ne.__version!==A.version){ee(ne,A,w);return}else A.isExternalTexture&&(ne.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+w)}function he(A,w){let ne=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&ne.__version!==A.version){ee(ne,A,w);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+w)}function z(A,w){let ne=n.get(A);if(A.version>0&&ne.__version!==A.version){j(ne,A,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+w)}let T={[nn]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[$t]:i.MIRRORED_REPEAT},V={[kt]:i.NEAREST,[Ga]:i.NEAREST_MIPMAP_NEAREST,[$l]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[ff]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},N={[gf]:i.NEVER,[ru]:i.ALWAYS,[xf]:i.LESS,[nu]:i.LEQUAL,[vf]:i.EQUAL,[iu]:i.GEQUAL,[_f]:i.GREATER,[yf]:i.NOTEQUAL};function H(A,w){let ne=w.magFilter,_e=w.minFilter;if(w.type===fn&&w.format!==Qn&&w.format!==ni&&e.has("OES_texture_float_linear")===!1&&((ne!==kt||_e!==kt&&_e!==Ga)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=kt,_e=_e!==kt&&_e!==Wt&&w.mipmaps.length>0?Ga:kt),i.texParameteri(A,i.TEXTURE_WRAP_S,T[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,T[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,T[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,V[ne]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,V[_e]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,N[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kt||w.minFilter!==$l&&w.minFilter!==bi||w.type===fn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let pe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,pe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ce(A,w){let ne=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",L),M(w));let _e=w.source,pe=m.get(_e);pe===void 0&&(pe={},m.set(_e,pe));let Re=B(w);if(Re!==A.__cacheKey){pe[Re]===void 0&&(pe[Re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),pe[Re].usedTimes++;let we=pe[A.__cacheKey];we!==void 0&&(pe[A.__cacheKey].usedTimes--,we.usedTimes===0&&J(w)),A.__cacheKey=Re,A.__webglTexture=pe[Re].texture}return ne}function Y(A,w,ne){return Math.floor(Math.floor(A/ne)/w)}function ie(A,w,ne,_e){let Re=A.updateRanges;if(Re.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ne,_e,w.data);else{Re.sort((ze,ae)=>ze.start-ae.start);let we=0;for(let ze=1;ze<Re.length;ze++){let ae=Re[we],Te=Re[ze],Ie=ae.start+ae.count,Fe=Y(Te.start,w.width,4),Ge=Y(ae.start,w.width,4);Te.start<=Ie+1&&Fe===Ge&&Y(Te.start+Te.count-1,w.width,4)===Fe?ae.count=Math.max(ae.count,Te.start+Te.count-ae.start):(++we,Re[we]=Te)}Re.length=we+1;let ve=t.getParameter(i.UNPACK_ROW_LENGTH),be=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let ze=0,ae=Re.length;ze<ae;ze++){let Te=Re[ze],Ie=Math.floor(Te.start/4),Fe=Math.ceil(Te.count/4),Ge=Ie%w.width,We=Math.floor(Ie/w.width),et=Fe,Le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ge),t.pixelStorei(i.UNPACK_SKIP_ROWS,We),t.texSubImage2D(i.TEXTURE_2D,0,Ge,We,et,Le,ne,_e,w.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ve),t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function ee(A,w,ne){let _e=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(_e=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(_e=i.TEXTURE_3D);let pe=ce(A,w),Re=w.source;t.bindTexture(_e,A.__webglTexture,i.TEXTURE0+ne);let we=n.get(Re);if(Re.version!==we.__version||pe===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Le=xt.getPrimaries(xt.workingColorSpace),ct=w.colorSpace===Ft?null:xt.getPrimaries(w.colorSpace),He=w.colorSpace===Ft||Le===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let be=b(w.image,!1,r.maxTextureSize);be=ge(w,be);let Ne=s.convert(w.format,w.colorSpace),ze=s.convert(w.type),ae=I(w.internalFormat,Ne,ze,w.normalized,w.colorSpace,w.isVideoTexture);H(_e,w);let Te,Ie=w.mipmaps,Fe=w.isVideoTexture!==!0,Ge=we.__version===void 0||pe===!0,We=Re.dataReady,et=y(w,be);if(w.isDepthTexture)ae=p(w.format===ni,w.type),Ge&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,ae,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,ze,null));else if(w.isDataTexture)if(Ie.length>0){Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,ze,Te.data);w.generateMipmaps=!1}else Fe?(Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height),We&&ie(w,be,Ne,ze)):t.texImage2D(i.TEXTURE_2D,0,ae,be.width,be.height,0,Ne,ze,be.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Fe&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,Ie[0].width,Ie[0].height,be.depth);for(let Le=0,ct=Ie.length;Le<ct;Le++)if(Te=Ie[Le],w.format!==yn)if(Ne!==null)if(Fe){if(We)if(w.layerUpdates.size>0){let He=fu(Te.width,Te.height,w.format,w.type);for(let Be of w.layerUpdates){let it=Te.data.subarray(Be*He/Te.data.BYTES_PER_ELEMENT,(Be+1)*He/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,Be,Te.width,Te.height,1,Ne,it)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Te.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?We&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Le,0,0,0,Te.width,Te.height,be.depth,Ne,ze,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Le,ae,Te.width,Te.height,be.depth,0,Ne,ze,Te.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Fe&&Ge&&t.texStorage2D(i.TEXTURE_2D,et,ae,Ie[0].width,Ie[0].height);for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],w.format!==yn?Ne!==null?Fe?We&&t.compressedTexSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Te.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Te.width,Te.height,Ne,ze,Te.data):t.texImage2D(i.TEXTURE_2D,Le,ae,Te.width,Te.height,0,Ne,ze,Te.data)}else if(w.isDataArrayTexture)if(Fe){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,ae,be.width,be.height,be.depth),We)if(w.layerUpdates.size>0){let Le=fu(be.width,be.height,w.format,w.type);for(let ct of w.layerUpdates){let He=be.data.subarray(ct*Le/be.data.BYTES_PER_ELEMENT,(ct+1)*Le/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,be.width,be.height,1,Ne,ze,He)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ne,ze,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,be.width,be.height,be.depth,0,Ne,ze,be.data);else if(w.isData3DTexture)Fe?(Ge&&t.texStorage3D(i.TEXTURE_3D,et,ae,be.width,be.height,be.depth),We&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ne,ze,be.data)):t.texImage3D(i.TEXTURE_3D,0,ae,be.width,be.height,be.depth,0,Ne,ze,be.data);else if(w.isFramebufferTexture){if(Ge)if(Fe)t.texStorage2D(i.TEXTURE_2D,et,ae,be.width,be.height);else{let Le=be.width,ct=be.height;for(let He=0;He<et;He++)t.texImage2D(i.TEXTURE_2D,He,ae,Le,ct,0,Ne,ze,null),Le>>=1,ct>>=1}}else if(w.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Le=i.canvas;if(Le.getAttribute("content")!=="drawable"&&Le.setAttribute("content","drawable"),be.hasAttribute("drawable")||be.setAttribute("drawable",""),be.parentNode!==Le){Le.appendChild(be),f.add(w),Le.onpaint=it=>{let Dt=it.changedElements;for(let Jt of f)Dt.includes(Jt.image)&&(Jt.needsUpdate=!0)},Le.requestPaint();return}let ct;try{ct=Le.getElementImageDefaultSize(be)}catch(it){if(it.name!=="InvalidStateError")throw it;Le.requestPaint();return}let He=Math.ceil(ct.width),Be=Math.ceil(ct.height);if(He===0||Be===0)return;(Ge||A.__width!==He||A.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,He,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=He,A.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,be,{width:He,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Fe&&Ge){let Le=Ce(Ie[0]);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}for(let Le=0,ct=Ie.length;Le<ct;Le++)Te=Ie[Le],Fe?We&&t.texSubImage2D(i.TEXTURE_2D,Le,0,0,Ne,ze,Te):t.texImage2D(i.TEXTURE_2D,Le,ae,Ne,ze,Te);w.generateMipmaps=!1}else if(Fe){if(Ge){let Le=Ce(be);t.texStorage2D(i.TEXTURE_2D,et,ae,Le.width,Le.height)}We&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,ze,be)}else t.texImage2D(i.TEXTURE_2D,0,ae,Ne,ze,be);P(w)&&w.mipmapsAutoUpdate===!0&&g(_e),we.__version=Re.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function j(A,w,ne){if(w.image.length!==6)return;let _e=ce(A,w),pe=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+ne);let Re=n.get(pe);if(pe.version!==Re.__version||_e===!0){t.activeTexture(i.TEXTURE0+ne);let we=xt.getPrimaries(xt.workingColorSpace),ve=w.colorSpace===Ft?null:xt.getPrimaries(w.colorSpace),be=w.colorSpace===Ft||we===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let Ne=w.isCompressedTexture||w.image[0].isCompressedTexture,ze=w.image[0]&&w.image[0].isDataTexture,ae=[];for(let Be=0;Be<6;Be++)!Ne&&!ze?ae[Be]=b(w.image[Be],!0,r.maxCubemapSize):ae[Be]=ze?w.image[Be].image:w.image[Be],ae[Be]=ge(w,ae[Be]);let Te=ae[0],Ie=s.convert(w.format,w.colorSpace),Fe=s.convert(w.type),Ge=I(w.internalFormat,Ie,Fe,w.normalized,w.colorSpace),We=w.isVideoTexture!==!0,et=Re.__version===void 0||_e===!0,Le=pe.dataReady,ct=y(w,Te);H(i.TEXTURE_CUBE_MAP,w);let He;if(w.isDepthTexture){if(Ge=p(w.format===ni,w.type),et)if(We)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ge,Te.width,Te.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,Te.width,Te.height,0,Ie,Fe,null)}else if(Ne){We&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,Te.width,Te.height);for(let Be=0;Be<6;Be++){He=ae[Be].mipmaps;for(let it=0;it<He.length;it++){let Dt=He[it];w.format!==yn?Ie!==null?We?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Dt.width,Dt.height,Ie,Dt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,Ge,Dt.width,Dt.height,0,Dt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,0,0,Dt.width,Dt.height,Ie,Fe,Dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it,Ge,Dt.width,Dt.height,0,Ie,Fe,Dt.data)}}}else{if(He=w.mipmaps,We&&et){He.length>0&&ct++;let Be=Ce(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Ge,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(ze){We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ae[Be].width,ae[Be].height,Ie,Fe,ae[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,ae[Be].width,ae[Be].height,0,Ie,Fe,ae[Be].data);for(let it=0;it<He.length;it++){let Jt=He[it].image[Be].image;We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Jt.width,Jt.height,Ie,Fe,Jt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,Ge,Jt.width,Jt.height,0,Ie,Fe,Jt.data)}}else{We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,Ie,Fe,ae[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ge,Ie,Fe,ae[Be]);for(let it=0;it<He.length;it++){let Dt=He[it];We?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,0,0,Ie,Fe,Dt.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,it+1,Ge,Ie,Fe,Dt.image[Be])}}}P(w)&&w.mipmapsAutoUpdate===!0&&g(i.TEXTURE_CUBE_MAP),Re.__version=pe.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function le(A,w,ne,_e,pe,Re){let we=s.convert(ne.format,ne.colorSpace),ve=s.convert(ne.type),be=I(ne.internalFormat,we,ve,ne.normalized,ne.colorSpace),Ne=n.get(w),ze=n.get(ne);if(ze.__renderTarget=w,!Ne.__hasExternalTextures){let ae=Math.max(1,w.width>>Re),Te=Math.max(1,w.height>>Re);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,Re,be,ae,Te,w.depth,0,we,ve,null):t.texImage2D(pe,Re,be,ae,Te,0,we,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),xe(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_e,pe,ze.__webglTexture,0,Me(w)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,_e,pe,ze.__webglTexture,Re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function de(A,w,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let _e=w.depthTexture,pe=_e&&_e.isDepthTexture?_e.type:null,Re=p(w.stencilBuffer,pe),we=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),Re,w.width,w.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),Re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,A)}else{let _e=w.textures;for(let pe=0;pe<_e.length;pe++){let Re=_e[pe],we=s.convert(Re.format,Re.colorSpace),ve=s.convert(Re.type),be=I(Re.internalFormat,we,ve,Re.normalized,Re.colorSpace);xe(w)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me(w),be,w.width,w.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me(w),be,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,be,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _(A,w,ne){let _e=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let pe=n.get(w.depthTexture);pe.__renderTarget=w;let Re=_e?w.depthTexture.image[0]:w.depthTexture.image;(!pe.__webglTexture||Re.width!==w.width||Re.height!==w.height)&&(Re.width=w.width,Re.height=w.height,w.depthTexture.needsUpdate=!0),_e?z(w.depthTexture,0):Z(w.depthTexture,0);let we=pe.__webglTexture,ve=Me(w),be=_e?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ne=w.depthTexture.format===ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Qn)xe(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else if(w.depthTexture.format===ni)xe(w)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,be,we,0,ve):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,be,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function F(A){let w=n.get(A),ne=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let _e=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),_e){let pe=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,_e.removeEventListener("dispose",pe)};_e.addEventListener("dispose",pe),w.__depthDisposeCallback=pe}w.__boundDepthTexture=_e}if(A.depthTexture&&!w.__autoAllocateDepthBuffer)if(ne)for(let _e=0;_e<6;_e++)_(w.__webglFramebuffer[_e],A,_e);else A.texture.mipmaps.length>0?_(w.__webglFramebuffer[0],A,0):_(w.__webglFramebuffer,A,0);else if(ne){w.__webglDepthbuffer=[];for(let _e=0;_e<6;_e++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[_e]),w.__webglDepthbuffer[_e]===void 0)w.__webglDepthbuffer[_e]=i.createRenderbuffer(),de(w.__webglDepthbuffer[_e],A,!1);else{let pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer[_e];i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),de(w.__webglDepthbuffer,A,!1);else{let pe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Re),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,Re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function D(A,w,ne){let _e=n.get(A);w!==void 0&&le(_e.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&F(A)}function ue(A){let w=A.texture,ne=n.get(A),_e=n.get(w);A.addEventListener("dispose",G),M(A);let pe=A.textures,Re=A.isWebGLCubeRenderTarget===!0,we=pe.length>1;if(we||(_e.__webglTexture===void 0&&(_e.__webglTexture=i.createTexture()),_e.__version=w.version,o.memory.textures++),Re){ne.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps.length>0){ne.__webglFramebuffer[ve]=[];for(let be=0;be<w.mipmaps.length;be++)ne.__webglFramebuffer[ve][be]=i.createFramebuffer()}else ne.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(w.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)ne.__webglFramebuffer[ve]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(we)for(let ve=0,be=pe.length;ve<be;ve++){let Ne=n.get(pe[ve]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&xe(A)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ve=0;ve<pe.length;ve++){let be=pe[ve];ne.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ve]);let Ne=s.convert(be.format,be.colorSpace),ze=s.convert(be.type),ae=I(be.internalFormat,Ne,ze,be.normalized,be.colorSpace,A.isXRRenderTarget===!0),Te=Me(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,ae,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),de(ne.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Re){t.bindTexture(i.TEXTURE_CUBE_MAP,_e.__webglTexture),H(i.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)le(ne.__webglFramebuffer[ve][be],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,be);else le(ne.__webglFramebuffer[ve],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);P(w)?g(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ve=0,be=pe.length;ve<be;ve++){let Ne=pe[ve],ze=n.get(Ne),ae=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ae=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,ze.__webglTexture),H(ae,Ne),le(ne.__webglFramebuffer,A,Ne,i.COLOR_ATTACHMENT0+ve,ae,0),P(Ne)&&g(ae)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,_e.__webglTexture),H(ve,w),w.mipmaps.length>0)for(let be=0;be<w.mipmaps.length;be++)le(ne.__webglFramebuffer[be],A,w,i.COLOR_ATTACHMENT0,ve,be);else le(ne.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,ve,0);P(w)?g(ve):w.mipmaps.length>0&&i.texParameteri(ve,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&F(A)}function R(A){let w=A.textures;for(let ne=0,_e=w.length;ne<_e;ne++){let pe=w[ne];if(P(pe)&&pe.mipmapsAutoUpdate===!0){let Re=U(A),we=n.get(pe).__webglTexture;t.bindTexture(Re,we),g(Re),t.unbindTexture()}}}let fe=[];function ye(A){if(A.samples>0){if(xe(A)===!1){let w=A.textures,ne=A.width,_e=A.height,pe=i.COLOR_BUFFER_BIT,Re=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(A),ve=w.length>1;if(ve)for(let Ne=0;Ne<w.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let Ne=0;Ne<w.length;Ne++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let ze=n.get(w[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,ne,_e,0,0,ne,_e,pe,i.NEAREST),a===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Ne),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&fe.push(Re),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let Ne=0;Ne<w.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,we.__webglColorRenderbuffer[Ne]);let ze=n.get(w[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&a){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function Me(A){return Math.min(r.maxSamples,A.samples)}function xe(A){let w=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(A){let w=o.render.frame;u.get(A)!==w&&(u.set(A,w),A.update())}function ge(A,w){let ne=A.colorSpace,_e=A.format,pe=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||ne!==Es&&ne!==Ft&&(xt.getTransfer(ne)===Rt?(_e!==yn||pe!==sn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ne)),w}function Ce(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=se,this.resetTextureUnits=Q,this.getTextureUnits=X,this.setTextureUnits=$,this.setTexture2D=Z,this.setTexture2DArray=te,this.setTexture3D=he,this.setTextureCube=z,this.rebindTextures=D,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=F,this.setupFrameBufferTexture=le,this.useMultisampledRTT=xe,this.dispose=C}function sv(i,e){function t(n,r=Ft){let s,o=xt.getTransfer(r);if(n===sn)return i.UNSIGNED_BYTE;if(n===Va)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Kl)return i.BYTE;if(n===Jl)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===ka)return i.INT;if(n===Xn)return i.UNSIGNED_INT;if(n===fn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===eu)return i.ALPHA;if(n===tu)return i.RGB;if(n===yn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===ni)return i.DEPTH_STENCIL;if(n===jr)return i.RED;if(n===Wa)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===qa)return i.RG_INTEGER;if(n===Xa)return i.RGBA_INTEGER;if(n===eo||n===to||n===no||n===io)if(o===Rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===eo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===eo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ya||n===Za||n===$a||n===Ka)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ya)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Za)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$a)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ka)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ja||n===Qa||n===ja||n===ec||n===tc||n===ro||n===nc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Ja||n===Qa)return o===Rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ja)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===ec)return s.COMPRESSED_R11_EAC;if(n===tc)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ro)return s.COMPRESSED_RG11_EAC;if(n===nc)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===rc||n===sc||n===oc||n===ac||n===cc||n===lc||n===uc||n===hc||n===fc||n===dc||n===pc||n===mc||n===gc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ic)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ac)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return o===Rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===vc||n===_c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===xc)return o===Rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===so||n===bc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===yc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ov=`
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

}`,bu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Bs(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new rn({vertexShader:ov,fragmentShader:av,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Su=class extends jn{constructor(e,t){super();let n=this,r=null,s=1,o=null,c="local-floor",a=1,l=null,u=null,f=null,h=null,m=null,x=null,E=typeof XRWebGLBinding<"u",v=new bu,d={},b=t.getContextAttributes(),P=null,g=null,U=[],I=[],p=new Pe,y=null,M=null,S=new gn;S.viewport=new yt;let L=new gn;L.viewport=new yt;let G=[S,L],O=new Oa,re=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Z=U[B];return Z===void 0&&(Z=new Or,U[B]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(B){let Z=U[B];return Z===void 0&&(Z=new Or,U[B]=Z),Z.getGripSpace()},this.getHand=function(B){let Z=U[B];return Z===void 0&&(Z=new Or,U[B]=Z),Z.getHandSpace()};function q(B){let Z=I.indexOf(B.inputSource);if(Z===-1)return;let te=U[Z];te!==void 0&&(te.update(B.inputSource,B.frame,l||o),te.dispatchEvent({type:B.type,data:B.inputSource}))}function J(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",k);for(let B=0;B<U.length;B++){let Z=I[B];Z!==null&&(I[B]=null,U[B].disconnect(Z))}re=null,C=null,v.reset();for(let B in d)delete d[B];if(e.setRenderTarget(P),m=null,h=null,f=null,r=null,g=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(p.width,p.height,!1),M!==null){let B=M.camera;B.fov=M.fov,B.zoom=M.zoom,B.updateProjectionMatrix(),M=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){c=B,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f===null&&E&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(B){if(r=B,r!==null){if(P=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",J),r.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(p),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let te=null,he=null,z=null;b.depth&&(z=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=b.stencil?ni:Qn,he=b.stencil?ar:Xn);let T={colorFormat:t.RGBA8,depthFormat:z,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(T),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),g=new xn(h.textureWidth,h.textureHeight,{format:yn,type:sn,depthTexture:new xi(h.textureWidth,h.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let te={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,te),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),g=new xn(m.framebufferWidth,m.framebufferHeight,{format:yn,type:sn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(a),l=null,o=await r.requestReferenceSpace(c),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(B){for(let Z=0;Z<B.removed.length;Z++){let te=B.removed[Z],he=I.indexOf(te);he>=0&&(I[he]=null,U[he].disconnect(te))}for(let Z=0;Z<B.added.length;Z++){let te=B.added[Z],he=I.indexOf(te);if(he===-1){for(let T=0;T<U.length;T++)if(T>=I.length){I.push(te),he=T;break}else if(I[T]===null){I[T]=te,he=T;break}if(he===-1)break}let z=U[he];z&&z.connect(te)}}function K(B,Z){Z===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Z.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(r===null)return;let Z=B.near,te=B.far;v.texture!==null&&(v.depthNear>0&&(Z=v.depthNear),v.depthFar>0&&(te=v.depthFar)),O.near=L.near=S.near=Z,O.far=L.far=S.far=te,(re!==O.near||C!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),re=O.near,C=O.far),O.layers.mask=B.layers.mask|6,S.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let he=B.parent,z=O.cameras;K(O,he);for(let T=0;T<z.length;T++)K(z[T],he);O.projectionMatrix.copy(S.projectionMatrix),O.projectionMatrixInverse.copy(S.projectionMatrixInverse),M===null&&B.isPerspectiveCamera&&(M={camera:B,fov:B.fov,zoom:B.zoom}),Q(B,O,he)};function Q(B,Z,te){te===null?B.matrix.copy(Z.matrixWorld):(B.matrix.copy(te.matrixWorld),B.matrix.invert(),B.matrix.multiply(Z.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Z.projectionMatrix),B.projectionMatrixInverse.copy(Z.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=da*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(h===null&&m===null))return a},this.setFoveation=function(B){a=B,h!==null&&(h.fixedFoveation=B),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(O)},this.getCameraTexture=function(B){return d[B]};let X=null;function $(B,Z){if(u=Z.getViewerPose(l||o),x=Z,u!==null){let te=u.views;m!==null&&(e.setRenderTargetFramebuffer(g,m.framebuffer),e.setRenderTarget(g));let he=!1;te.length!==O.cameras.length&&(O.cameras.length=0,he=!0);for(let N=0;N<te.length;N++){let H=te[N],ce=null;if(m!==null)ce=m.getViewport(H);else{let ie=f.getViewSubImage(h,H);ce=ie.viewport,N===0&&(e.setRenderTargetTextures(g,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(g))}let Y=G[N];Y===void 0&&(Y=new gn,Y.layers.enable(N),Y.viewport=new yt,G[N]=Y),Y.matrix.fromArray(H.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(H.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(ce.x,ce.y,ce.width,ce.height),N===0&&(O.matrix.copy(Y.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),he===!0&&O.cameras.push(Y)}let z=r.enabledFeatures;if(z&&z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){f=n.getBinding();let N=f.getDepthInformation(te[0]);N&&N.isValid&&N.texture&&v.init(N,r.renderState)}if(z&&z.includes("camera-access")&&E){e.state.unbindTexture(),f=n.getBinding();for(let N=0;N<te.length;N++){let H=te[N].camera;if(H){let ce=d[H];ce||(ce=new Bs,d[H]=ce);let Y=f.getCameraImage(H);ce.sourceTexture=Y}}}}for(let te=0;te<U.length;te++){let he=I[te],z=U[te];he!==null&&z!==void 0&&z.update(he,Z,l||o)}X&&X(B,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),x=null}let se=new td;se.setAnimationLoop($),this.setAnimationLoop=function(B){X=B},this.dispose=function(){}}},cv=new je,hd=new at;hd.set(-1,0,0,0,1,0,0,0,1);function lv(i,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function n(v,d){d.color.getRGB(v.fogColor.value,lu(i)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,b,P,g){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),f(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),h(v,d),d.isMeshPhysicalMaterial&&m(v,d,g)):d.isMeshMatcapMaterial?(s(v,d),x(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),E(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(o(v,d),d.isLineDashedMaterial&&c(v,d)):d.isPointsMaterial?a(v,d,b,P):d.isSpriteMaterial?l(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Kt&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Kt&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);let b=e.get(d),P=b.envMap,g=b.envMapRotation;P&&(v.envMap.value=P,v.envMapRotation.value.setFromMatrix4(cv.makeRotationFromEuler(g)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(hd),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function o(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function c(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function a(v,d,b,P){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*b,v.scale.value=P*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function l(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function f(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function h(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function m(v,d,b){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Kt&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=b.texture,v.transmissionSamplerSize.value.set(b.width,b.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,d){d.matcap&&(v.matcap.value=d.matcap)}function E(v,d){let b=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(b.matrixWorld),v.nearDistance.value=b.shadow.camera.near,v.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function uv(i,e,t,n){let r={},s={};function o(b,P){let g=P.program;n.uniformBlockBinding(b,g,r[b.id])}function c(b,P){let g=r[b.id];g===void 0&&(x(b),g=a(b),r[b.id]=g,b.addEventListener("dispose",v));let U=P.program;n.updateUBOMapping(b,U);let I=e.render.frame;s[b.id]!==I&&(l(b),s[b.id]=I)}function a(b){let P=i.createBuffer(),g=b.__size,U=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,g,U),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function l(b){let P=r[b.id],g=b.uniforms,U=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let I=0,p=g.length;I<p;I++){let y=g[I];if(Array.isArray(y))for(let M=0,S=y.length;M<S;M++)u(y[M],I,M,U);else u(y,I,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(b,P,g,U){if(h(b,P,g,U)===!0){let I=b.__offset,p=b.value;if(Array.isArray(p)){let y=0;for(let M=0;M<p.length;M++){let S=p[M],L=E(S,!0);f(S,b.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,b.__data)}}function f(b,P,g){typeof b=="number"||typeof b=="boolean"?P[g]=b:b.isMatrix3?(P[g]=b.elements[0],P[g+1]=b.elements[1],P[g+2]=b.elements[2],P[g+3]=0,P[g+4]=b.elements[3],P[g+5]=b.elements[4],P[g+6]=b.elements[5],P[g+7]=0,P[g+8]=b.elements[6],P[g+9]=b.elements[7],P[g+10]=b.elements[8],P[g+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-g),g):b.toArray(P,g)}function h(b,P,g,U){let I=b.value,p=P+"_"+g;if(Array.isArray(I)){U[p]===void 0&&(U[p]=[]);let y=U[p],M=!1;for(let S=0;S<I.length;S++)m(I[S],y,S)===!0&&(M=!0);return M}return m(I,U,p)}function m(b,P,g){if(P[g]===void 0)return typeof b=="number"||typeof b=="boolean"?P[g]=b:ArrayBuffer.isView(b)?P[g]=b.slice():P[g]=b.clone(),!0;{let U=P[g];if(typeof b=="number"||typeof b=="boolean"){if(U!==b)return P[g]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(U.equals(b)===!1)return U.copy(b),!0}}return!1}function x(b){let P=b.uniforms,g=0,U=16;for(let p=0,y=P.length;p<y;p++){let M=Array.isArray(P[p])?P[p]:[P[p]];for(let S=0,L=M.length;S<L;S++){let G=M[S],O=Array.isArray(G.value)?G.value:[G.value],re=Array.isArray(P[p])||Array.isArray(G.value),C=g;for(let J=0,k=O.length;J<k;J++){let K=O[J],Q=E(K,re),X=g%U,$=X%Q.boundary,se=X+$;g+=$,se!==0&&U-se<Q.storage&&(g+=U-se),J===0&&(C=g),g+=Q.storage}let q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new q((g-C)/Float32Array.BYTES_PER_ELEMENT),G.__offset=C}}let I=g%U;return I>0&&(g+=U-I),b.__size=g,b.__cache={},this}function E(b,P){let g={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(g.boundary=4,g.storage=4):b.isVector2?(g.boundary=8,g.storage=8):b.isVector3||b.isColor?(g.boundary=16,g.storage=12):b.isVector4?(g.boundary=16,g.storage=16):b.isMatrix3?(g.boundary=16,g.storage=48):b.isMatrix4?(g.boundary=16,g.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(g.boundary=16,g.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(g.boundary=16,g.storage=Math.ceil(g.storage/16)*16),g}function v(b){let P=b.target;P.removeEventListener("dispose",v),i.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function d(){for(let b in r)i.deleteBuffer(r[b]);r={},s={}}return{bind:o,update:c,dispose:d}}var hv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function fv(){return ii===null&&(ii=new Hr(hv,16,16,Wi,Tn),ii.name="DFG_LUT",ii.minFilter=Wt,ii.magFilter=Wt,ii.wrapS=Cn,ii.wrapT=Cn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Rc=class{constructor(e={}){let{canvas:t=bf(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:m=sn}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let E=m,v=new Set([Xa,qa,Wa]),d=new Set([sn,Xn,Qr,ar,Va,Ha]),b=new Uint32Array(4),P=new Int32Array(4),g={textures:[],min:[],max:[],resolution:[],intensity:[]},U=null,I=null,p=[],y=[],M=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,L=!1,G=null,O=null,re=null,C=null;this._outputColorSpace=_t;let q=0,J=0,k=null,K=-1,Q=null,X=new yt,$=new yt,se=null,B=new Xe(0),Z=0,te=t.width,he=t.height,z=1,T=null,V=null,N=new yt(0,0,te,he),H=new yt(0,0,te,he),ce=!1,Y=new Fi,ie=new ga,ee=!1,j=!1,le=new je,de=new oe,_=new yt,F={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function ue(){return k===null?z:1}let R=n;function fe(W,me){return t.getContext(W,me)}let ye,Me,xe,De,ge,Ce,A,w,ne,_e,pe,Re,we,ve,be,Ne,ze,ae,Te,Ie,Fe,Ge,We;try{let W={alpha:!0,depth:r,stencil:s,antialias:c,premultipliedAlpha:a,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Be,!1),R===null){let me="webgl2";if(R=fe(me,W),R===null)throw fe(me)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(W){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),rt("WebGLRenderer: "+W.message),W}function et(){ye=new S1(R),ye.init(),Fe=new sv(R,ye),Me=new f1(R,ye,e,Fe),xe=new iv(R,ye),Me.reversedDepthBuffer&&h&&xe.buffers.depth.setReversed(!0),O=R.createFramebuffer(),re=R.createFramebuffer(),C=R.createFramebuffer(),De=new T1(R),ge=new Hx,Ce=new rv(R,ye,xe,ge,Me,Fe,De),A=new b1(S),w=new Am(R),Ge=new u1(R,w),ne=new w1(R,w,De,Ge),_e=new R1(R,ne,w,Ge,De),ae=new E1(R,Me,Ce),be=new d1(ge),pe=new Vx(S,A,ye,Me,Ge,be),Re=new lv(S,ge),we=new qx,ve=new Jx(ye),ze=new l1(S,A,xe,_e,x,a),Ne=new nv(S,_e,Me),We=new uv(R,De,Me,xe),Te=new h1(R,ye,De),Ie=new A1(R,ye,De),De.programs=pe.programs,S.capabilities=Me,S.extensions=ye,S.properties=ge,S.renderLists=we,S.shadowMap=Ne,S.state=xe,S.info=De}E!==sn&&(M=new P1(E,t.width,t.height,c,r,s));let Le=new Su(S,R);this.xr=Le,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let W=ye.get("WEBGL_lose_context");W&&W.loseContext()},this.forceContextRestore=function(){let W=ye.get("WEBGL_lose_context");W&&W.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(W){W===void 0||W===z||(z=W,this.setSize(te,he,!1))},this.getSize=function(W){return W.set(te,he)},this.setSize=function(W,me,Ee=!0){if(Le.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}te=W,he=me,t.width=Math.floor(W*z),t.height=Math.floor(me*z),Ee===!0&&(t.style.width=W+"px",t.style.height=me+"px"),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,W,me)},this.getDrawingBufferSize=function(W){return W.set(te*z,he*z).floor()},this.setDrawingBufferSize=function(W,me,Ee){te=W,he=me,z=Ee,t.width=Math.floor(W*Ee),t.height=Math.floor(me*Ee),M!==null&&M.setSize(t.width,t.height),this.setViewport(0,0,W,me)},this.setEffects=function(W){if(E===sn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(W){for(let me=0;me<W.length;me++)if(W[me].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(W||[])},this.getCurrentViewport=function(W){return W.copy(X)},this.getViewport=function(W){return W.copy(N)},this.setViewport=function(W,me,Ee,Se){W.isVector4?N.set(W.x,W.y,W.z,W.w):N.set(W,me,Ee,Se),xe.viewport(X.copy(N).multiplyScalar(ue()).round())},this.getScissor=function(W){return W.copy(H)},this.setScissor=function(W,me,Ee,Se){W.isVector4?H.set(W.x,W.y,W.z,W.w):H.set(W,me,Ee,Se),xe.scissor($.copy(H).multiplyScalar(ue()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(W){xe.setScissorTest(ce=W)},this.setOpaqueSort=function(W){T=W},this.setTransparentSort=function(W){V=W},this.getClearColor=function(W){return W.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(W=!0,me=!0,Ee=!0){let Se=0;if(W){let Ae=!1;if(k!==null){let ke=k.texture.format;Ae=v.has(ke)}if(Ae){let ke=k.texture.type,Ke=d.has(ke),Ve=ze.getClearColor(),Ye=ze.getClearAlpha(),tt=Ve.r,ot=Ve.g,gt=Ve.b;Ke?(b[0]=tt,b[1]=ot,b[2]=gt,b[3]=Ye,R.clearBufferuiv(R.COLOR,0,b)):(P[0]=tt,P[1]=ot,P[2]=gt,P[3]=Ye,R.clearBufferiv(R.COLOR,0,P))}else Se|=R.COLOR_BUFFER_BIT}me&&(Se|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Ee&&(Se|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Se!==0&&R.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(W){W.setRenderer(this),G=W},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),M!==null&&M.dispose(),ze.dispose(),we.dispose(),ve.dispose(),Ce.dispose(),ge.dispose(),A.dispose(),_e.dispose(),ne.dispose(),Ge.dispose(),We.dispose(),pe.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Hu),Le.removeEventListener("sessionend",Wu),Yi.stop()};function ct(W){W.preventDefault(),ou("WebGLRenderer: Context Lost."),L=!0}function He(){ou("WebGLRenderer: Context Restored."),L=!1;let W=De.autoReset,me=Ne.enabled,Ee=Ne.autoUpdate,Se=Ne.needsUpdate,Ae=Ne.type;et(),De.autoReset=W,Ne.enabled=me,Ne.autoUpdate=Ee,Ne.needsUpdate=Se,Ne.type=Ae}function Be(W){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",W.statusMessage)}function it(W){let me=W.target;me.removeEventListener("dispose",it),Dt(me)}function Dt(W){Jt(W),ge.remove(W)}function Jt(W){let me=ge.get(W).programs;me!==void 0&&(me.forEach(function(Ee){pe.releaseProgram(Ee)}),(W.isShaderMaterial||W.isNodeMaterial)&&pe.releaseShaderCache(W))}this.renderBufferDirect=function(W,me,Ee,Se,Ae,ke){me===null&&(me=F);let Ke=Ae.isMesh&&Ae.matrixWorld.determinantAffine()<0,Ve=jd(W,me,Ee,Se,Ae);xe.setMaterial(Se,Ke);let Ye=Ee.index,tt=1;if(Se.wireframe===!0){if(Ye=ne.getWireframeAttribute(Ee),Ye===void 0)return;tt=2}let ot=Ee.drawRange,gt=Ee.attributes.position,Qe=ot.start*tt,dt=(ot.start+ot.count)*tt;ke!==null&&(Qe=Math.max(Qe,ke.start*tt),dt=Math.min(dt,(ke.start+ke.count)*tt)),Ye!==null?(Qe=Math.max(Qe,0),dt=Math.min(dt,Ye.count)):gt!=null&&(Qe=Math.max(Qe,0),dt=Math.min(dt,gt.count));let Ht=dt-Qe;if(Ht<0||Ht===1/0)return;Ge.setup(Ae,Se,Ve,Ee,Ye);let It,Ct=Te;if(Ye!==null&&(It=w.get(Ye),Ct=Ie,Ct.setIndex(It)),Ae.isMesh)Se.wireframe===!0?(xe.setLineWidth(Se.wireframeLinewidth*ue()),Ct.setMode(R.LINES)):Ct.setMode(R.TRIANGLES);else if(Ae.isLine){let an=Se.linewidth;an===void 0&&(an=1),xe.setLineWidth(an*ue()),Ae.isLineSegments?Ct.setMode(R.LINES):Ae.isLineLoop?Ct.setMode(R.LINE_LOOP):Ct.setMode(R.LINE_STRIP)}else Ae.isPoints?Ct.setMode(R.POINTS):Ae.isSprite&&Ct.setMode(R.TRIANGLES);if(Ae.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ct.renderMultiDraw(Ae._multiDrawStarts,Ae._multiDrawCounts,Ae._multiDrawCount);else{let an=Ae._multiDrawStarts,Je=Ae._multiDrawCounts,mn=Ae._multiDrawCount,Tt=Ye?w.get(Ye).bytesPerElement:1,Zi=ge.get(Se).currentProgram.getUniforms();for(let cn=0;cn<mn;cn++)Zi.setValue(R,"_gl_DrawID",cn),Ct.render(an[cn]/Tt,Je[cn])}else if(Ae.isInstancedMesh)Ct.renderInstances(Qe,Ht,Ae.count);else if(Ee.isInstancedBufferGeometry){let an=Ee._maxInstanceCount!==void 0?Ee._maxInstanceCount:1/0,Je=Math.min(Ee.instanceCount,an);Ct.renderInstances(Qe,Ht,Je)}else Ct.render(Qe,Ht)};function Vu(W,me,Ee,Se){G!==null&&W.isNodeMaterial&&G.setObject(Se,W),ee===!0&&be.setState(W,Ee,!1),W.transparent===!0&&W.side===Xt&&W.forceSinglePass===!1?(W.side=Kt,W.needsUpdate=!0,ps(W,me,Se),W.side=Vi,W.needsUpdate=!0,ps(W,me,Se),W.side=Xt):ps(W,me,Se)}this.compile=function(W,me,Ee=null){Ee===null&&(Ee=W),G!==null&&G.renderStart(W,me,Ee),I=ve.get(Ee),I.init(me),y.push(I),Ee.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(I.pushLight(Ae),Ae.castShadow&&I.pushShadow(Ae))}),W!==Ee&&W.traverseVisible(function(Ae){Ae.isLight&&Ae.layers.test(me.layers)&&(I.pushLight(Ae),Ae.castShadow&&I.pushShadow(Ae))}),I.setupLights(),G!==null&&G.updateLights(I.state.lightsArray),j=this.localClippingEnabled,ee=be.init(this.clippingPlanes,j),ee===!0&&be.setGlobalState(this.clippingPlanes,me),G!==null&&Ne.render(I.state.shadowsArray,Ee,me);let Se=new Set;return W.traverse(function(Ae){if(!(Ae.isMesh||Ae.isPoints||Ae.isLine||Ae.isSprite))return;let ke=Ae.material;if(ke)if(Array.isArray(ke))for(let Ke=0;Ke<ke.length;Ke++){let Ve=ke[Ke];Vu(Ve,Ee,me,Ae),Se.add(Ve)}else Vu(ke,Ee,me,Ae),Se.add(ke)}),I=y.pop(),G!==null&&G.renderEnd(),Se},this.compileAsync=function(W,me,Ee=null){let Se=this.compile(W,me,Ee);return new Promise(Ae=>{function ke(){if(Se.forEach(function(Ke){let Ye=ge.get(Ke).currentProgram;(Ye===void 0||Ye.isReady())&&Se.delete(Ke)}),Se.size===0){Ae(W);return}setTimeout(ke,10)}ye.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let Zc=null;function Jd(W){Zc&&Zc(W)}function Hu(){Yi.stop()}function Wu(){Yi.start()}let Yi=new td;Yi.setAnimationLoop(Jd),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(W){Zc=W,Le.setAnimationLoop(W),W===null?Yi.stop():Yi.start()},Le.addEventListener("sessionstart",Hu),Le.addEventListener("sessionend",Wu),this.render=function(W,me){if(me!==void 0&&me.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart(W,me);let Ee=Le.enabled===!0&&Le.isPresenting===!0,Se=M!==null&&(k===null||Ee)&&M.begin(S,k);if(W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),me.parent===null&&me.matrixWorldAutoUpdate===!0&&me.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(M===null||M.isCompositing()===!1)&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(me),me=Le.getCamera()),W.isScene===!0&&W.onBeforeRender(S,W,me,k),I=ve.get(W,y.length),I.init(me),I.state.textureUnits=Ce.getTextureUnits(),y.push(I),le.multiplyMatrices(me.projectionMatrix,me.matrixWorldInverse),me.isArrayCamera?ie.setFromArrayCamera(me):Y.setFromProjectionMatrix(le,Pn,me.reversedDepth),j=this.localClippingEnabled,ee=be.init(this.clippingPlanes,j),U=we.get(W,p.length),U.init(),p.push(U),this.info.render.frame++,Le.enabled===!0&&Le.isPresenting===!0){let Ke=S.xr.getDepthSensingMesh();Ke!==null&&$c(Ke,me,-1/0,S.sortObjects)}$c(W,me,0,S.sortObjects),U.finish(),G!==null&&G.updateLights(I.state.lightsArray),S.sortObjects===!0&&U.sort(T,V),D=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,D&&ze.addToRenderList(U,W),this.info.autoReset===!0&&this.info.reset(),ee===!0&&be.beginShadows();let Ae=I.state.shadowsArray;if(Ne.render(Ae,W,me),ee===!0&&be.endShadows(),(Se&&M.hasRenderPass())===!1){let Ke=U.opaque,Ve=U.transmissive;if(I.setupLights(),me.isArrayCamera){let Ye=me.cameras;if(Ve.length>0)for(let tt=0,ot=Ye.length;tt<ot;tt++){let gt=Ye[tt];Xu(Ke,Ve,W,gt)}D&&ze.render(W);for(let tt=0,ot=Ye.length;tt<ot;tt++){let gt=Ye[tt];qu(U,W,gt,gt.viewport)}}else Ve.length>0&&Xu(Ke,Ve,W,me),D&&ze.render(W),qu(U,W,me)}k!==null&&J===0&&(Ce.updateMultisampleRenderTarget(k),Ce.updateRenderTargetMipmap(k)),Se&&M.end(S),W.isScene===!0&&W.onAfterRender(S,W,me),Ge.resetDefaultState(),K=-1,Q=null,y.pop(),y.length>0?(I=y[y.length-1],Ce.setTextureUnits(I.state.textureUnits),ee===!0&&be.setGlobalState(S.clippingPlanes,I.state.camera)):I=null,p.pop(),p.length>0?U=p[p.length-1]:U=null,G!==null&&G.renderEnd()};function $c(W,me,Ee,Se){if(W.visible===!1)return;if(W.layers.test(me.layers)){if(W.isGroup)Ee=W.renderOrder;else if(W.isLOD)W.autoUpdate===!0&&W.update(me);else if(W.isLight)I.pushLight(W),W.castShadow&&I.pushShadow(W);else if(W.isSprite){let Ke=me.isArrayCamera?ie:Y;if(!W.frustumCulled||W.intersectsFrustum(Ke)){Se&&_.setFromMatrixPosition(W.matrixWorld).applyMatrix4(le);let Ve=_e.update(W),Ye=W.material;Ye.visible&&U.push(W,Ve,Ye,Ee,_.z,null,me)}}else if(W.isMesh||W.isLine||W.isPoints){let Ke=me.isArrayCamera?ie:Y;if(!W.frustumCulled||W.intersectsFrustum(Ke)){let Ve=_e.update(W),Ye=W.material;if(Se&&(W.boundingSphere!==void 0?(W.boundingSphere===null&&W.computeBoundingSphere(),_.copy(W.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),_.copy(Ve.boundingSphere.center)),_.applyMatrix4(W.matrixWorld).applyMatrix4(le)),Array.isArray(Ye)){let tt=Ve.groups;for(let ot=0,gt=tt.length;ot<gt;ot++){let Qe=tt[ot],dt=Ye[Qe.materialIndex];dt&&dt.visible&&U.push(W,Ve,dt,Ee,_.z,Qe,me)}}else Ye.visible&&U.push(W,Ve,Ye,Ee,_.z,null,me)}}}let ke=W.children;for(let Ke=0,Ve=ke.length;Ke<Ve;Ke++)$c(ke[Ke],me,Ee,Se)}function qu(W,me,Ee,Se){let{opaque:Ae,transmissive:ke,transparent:Ke}=W;I.setupLightsView(Ee),ee===!0&&be.setGlobalState(S.clippingPlanes,Ee),Se&&xe.viewport(X.copy(Se)),Ae.length>0&&So(Ae,me,Ee),ke.length>0&&So(ke,me,Ee),Ke.length>0&&So(Ke,me,Ee),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Xu(W,me,Ee,Se){if((Ee.isScene===!0?Ee.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[Se.id]===void 0){let Qe=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[Se.id]=new xn(1,1,{generateMipmaps:!0,type:Qe?Tn:sn,minFilter:bi,samples:Math.max(4,Me.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}let ke=I.state.transmissionRenderTarget[Se.id],Ke=Se.viewport||X;ke.setSize(Ke.z*S.transmissionResolutionScale,Ke.w*S.transmissionResolutionScale);let Ve=S.getRenderTarget(),Ye=S.getActiveCubeFace(),tt=S.getActiveMipmapLevel();S.setRenderTarget(ke),S.getClearColor(B),Z=S.getClearAlpha(),Z<1&&S.setClearColor(16777215,.5),S.clear(),D&&ze.render(Ee);let ot=S.toneMapping;S.toneMapping=ti;let gt=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),I.setupLightsView(Se),ee===!0&&be.setGlobalState(S.clippingPlanes,Se),So(W,Ee,Se),Ce.updateMultisampleRenderTarget(ke),Ce.updateRenderTargetMipmap(ke),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let dt=0,Ht=me.length;dt<Ht;dt++){let It=me[dt],{object:Ct,geometry:an,material:Je,group:mn}=It;if(Je.side===Xt&&Ct.layers.test(Se.layers)){let Tt=Je.side;Je.side=Kt,Je.needsUpdate=!0,Yu(Ct,Ee,Se,an,Je,mn),Je.side=Tt,Je.needsUpdate=!0,Qe=!0}}Qe===!0&&(Ce.updateMultisampleRenderTarget(ke),Ce.updateRenderTargetMipmap(ke))}S.setRenderTarget(Ve,Ye,tt),S.setClearColor(B,Z),gt!==void 0&&(Se.viewport=gt),S.toneMapping=ot}function So(W,me,Ee){let Se=me.isScene===!0?me.overrideMaterial:null;for(let Ae=0,ke=W.length;Ae<ke;Ae++){let Ke=W[Ae],{object:Ve,geometry:Ye,group:tt}=Ke,ot=Ke.material;ot.allowOverride===!0&&Se!==null&&(ot=Se),Ve.layers.test(Ee.layers)&&Yu(Ve,me,Ee,Ye,ot,tt)}}function Yu(W,me,Ee,Se,Ae,ke){G!==null&&Ae.isNodeMaterial&&G.setObject(W,Ae),W.onBeforeRender(S,me,Ee,Se,Ae,ke),W.modelViewMatrix.multiplyMatrices(Ee.matrixWorldInverse,W.matrixWorld),W.normalMatrix.getNormalMatrix(W.modelViewMatrix),Ae.onBeforeRender(S,me,Ee,Se,W,ke),Ae.transparent===!0&&Ae.side===Xt&&Ae.forceSinglePass===!1?(Ae.side=Kt,Ae.needsUpdate=!0,S.renderBufferDirect(Ee,me,Se,Ae,W,ke),Ae.side=Vi,Ae.needsUpdate=!0,S.renderBufferDirect(Ee,me,Se,Ae,W,ke),Ae.side=Xt):S.renderBufferDirect(Ee,me,Se,Ae,W,ke),W.onAfterRender(S,me,Ee,Se,Ae,ke)}function Zu(W){let me=0;for(let Ee of W)Ee.texture!==null&&me++;return me}function ps(W,me,Ee){me.isScene!==!0&&(me=F);let Se=ge.get(W),Ae=I.state.lights,ke=I.state.shadowsArray,Ke=Ae.state.version,Ve=pe.getParameters(W,Ae.state,ke,me,Ee,I.state.lightProbeGridArray),Ye=pe.getProgramCacheKey(Ve),tt=Se.programs;Se.environment=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?me.environment:null,Se.fog=me.fog;let ot=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap;Se.envMap=A.get(W.envMap||Se.environment,ot),Se.envMapRotation=Se.environment!==null&&W.envMap===null?me.environmentRotation:W.envMapRotation,tt===void 0&&(W.addEventListener("dispose",it),tt=new Map,Se.programs=tt,Se.programVariants=new Map);let gt=tt.get(Ye);if(gt!==void 0){if(Se.currentProgram===gt&&Se.lightsStateVersion===Ke)return Ku(W,Ve),gt}else Ve.uniforms=pe.getUniforms(W),G!==null&&W.isNodeMaterial&&G.build(W,Ee,Ve),W.onBeforeCompile(Ve,S),gt=pe.acquireProgram(Ve,Ye),tt.set(Ye,gt),Se.uniforms=Ve.uniforms;let Qe=Se.uniforms;return(!W.isShaderMaterial&&!W.isRawShaderMaterial||W.clipping===!0)&&(Qe.clippingPlanes=be.uniform),Ku(W,Ve),Se.needsLights=tp(W),Se.lightsStateVersion=Ke,Se.needsLights&&(Qe.ambientLightColor.value=Ae.state.ambient,Qe.sunLights.value=Ae.state.sun,Qe.sunLightShadows.value=Ae.state.sunShadow,Qe.directionalLights.value=Ae.state.directional,Qe.directionalLightShadows.value=Ae.state.directionalShadow,Qe.spotLights.value=Ae.state.spot,Qe.spotLightShadows.value=Ae.state.spotShadow,Qe.rectAreaLights.value=Ae.state.rectArea,Qe.ltc_1.value=Ae.state.rectAreaLTC1,Qe.ltc_2.value=Ae.state.rectAreaLTC2,Qe.pointLights.value=Ae.state.point,Qe.pointLightShadows.value=Ae.state.pointShadow,Qe.hemisphereLights.value=Ae.state.hemi,Qe.sunShadowMatrix.value=Ae.state.sunShadowMatrix,Qe.sunShadowCascade.value=Ae.state.sunShadowCascade,Qe.directionalShadowMatrix.value=Ae.state.directionalShadowMatrix,Qe.spotLightMatrix.value=Ae.state.spotLightMatrix,Qe.spotLightMap.value=Ae.state.spotLightMap,Qe.pointShadowMatrix.value=Ae.state.pointShadowMatrix),Se.numLightProbeGrids=Zu(I.state.lightProbeGridArray),Se.currentProgram=gt,Se.uniformsList=null,gt}function Qd(W,me,Ee,Se,Ae){let ke=ge.get(W),Ke=ke.currentProgram.id+","+Se+","+Ae,Ve=ke.programVariants.get(Ke);return Ve===void 0?(Ve=ps(W,me,Ee),ke.programVariants.set(Ke,Ve)):(ke.currentProgram=Ve,ke.uniformsList=null,ke.outputColorSpace=Se,ke.toneMapping=Ae),Ve}function $u(W){if(W.uniformsList===null){let me=W.currentProgram.getUniforms();W.uniformsList=es.seqWithValue(me.seq,W.uniforms)}return W.uniformsList}function Ku(W,me){let Ee=ge.get(W);Ee.outputColorSpace=me.outputColorSpace,Ee.batching=me.batching,Ee.batchingColor=me.batchingColor,Ee.instancing=me.instancing,Ee.instancingColor=me.instancingColor,Ee.instancingMorph=me.instancingMorph,Ee.skinning=me.skinning,Ee.morphTargets=me.morphTargets,Ee.morphNormals=me.morphNormals,Ee.morphColors=me.morphColors,Ee.morphTargetsCount=me.morphTargetsCount,Ee.numClippingPlanes=me.numClippingPlanes,Ee.numIntersection=me.numClipIntersection,Ee.vertexAlphas=me.vertexAlphas,Ee.vertexTangents=me.vertexTangents,Ee.toneMapping=me.toneMapping}function jd(W,me,Ee,Se,Ae){me.isScene!==!0&&(me=F),Ce.resetTextureUnits();let ke=me.fog,Ke=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial?me.environment:null,Ve=k===null?S.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:xt.workingColorSpace,Ye=Se.isMeshStandardMaterial||Se.isMeshLambertMaterial&&!Se.envMap||Se.isMeshPhongMaterial&&!Se.envMap,tt=A.get(Se.envMap||Ke,Ye),ot=Se.vertexColors===!0&&!!Ee.attributes.color&&Ee.attributes.color.itemSize===4,gt=!!Ee.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),Qe=!!Ee.morphAttributes.position,dt=!!Ee.morphAttributes.normal,Ht=!!Ee.morphAttributes.color,It=ti;Se.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(It=S.toneMapping);let Ct=Ee.morphAttributes.position||Ee.morphAttributes.normal||Ee.morphAttributes.color,an=Ct!==void 0?Ct.length:0,Je=ge.get(Se),mn=I.state.lights;if(ee===!0&&(j===!0||W!==Q)){let Nt=W===Q&&Se.id===K;be.setState(Se,W,Nt)}let Tt=!1,Zi=!1;Se.version===Je.__version?Je.needsLights&&Je.lightsStateVersion!==mn.state.version||Ae.isBatchedMesh&&Je.batching===!1||!Ae.isBatchedMesh&&Je.batching===!0||Ae.isBatchedMesh&&Je.batchingColor===!0&&Ae._colorsTexture===null||Ae.isBatchedMesh&&Je.batchingColor===!1&&Ae._colorsTexture!==null||Ae.isInstancedMesh&&Je.instancing===!1||!Ae.isInstancedMesh&&Je.instancing===!0||Ae.isSkinnedMesh&&Je.skinning===!1||!Ae.isSkinnedMesh&&Je.skinning===!0||Ae.isInstancedMesh&&Je.instancingColor===!0&&Ae.instanceColor===null||Ae.isInstancedMesh&&Je.instancingColor===!1&&Ae.instanceColor!==null||Ae.isInstancedMesh&&Je.instancingMorph===!0&&Ae.morphTexture===null||Ae.isInstancedMesh&&Je.instancingMorph===!1&&Ae.morphTexture!==null||Je.envMap!==tt||Se.fog===!0&&Je.fog!==ke||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==be.numPlanes||Je.numIntersection!==be.numIntersection)||Je.vertexAlphas!==ot||Je.vertexTangents!==gt||Je.morphTargets!==Qe||Je.morphNormals!==dt||Je.morphColors!==Ht||Je.morphTargetsCount!==an||Je.numLightProbeGrids!==Zu(I.state.lightProbeGridArray)?Tt=!0:(Je.outputColorSpace!==Ve||Je.toneMapping!==It)&&(Zi=!0):(Tt=!0,Je.__version=Se.version);let cn=Je.currentProgram;(Tt===!0||Zi===!0)&&(cn=Zi===!0?Qd(Se,me,Ae,Ve,It):ps(Se,me,Ae),G&&Se.isNodeMaterial&&G.onUpdateProgram(Se,cn,Je));let wo=!1,Ii=!1,$i=!1,bt=cn.getUniforms(),tn=Je.uniforms;if(xe.useProgram(cn.program)&&(wo=!0,Ii=!0,$i=!0),Se.id!==K&&(K=Se.id,Ii=!0),wo||Q!==W){xe.buffers.depth.getReversed()&&W.reversedDepth!==!0&&(W._reversedDepth=!0,W.updateProjectionMatrix()),bt.setValue(R,"projectionMatrix",W.projectionMatrix),bt.setValue(R,"viewMatrix",W.matrixWorldInverse);let Qt=bt.map.cameraPosition;Qt!==void 0&&Qt.setValue(R,de.setFromMatrixPosition(W.matrixWorld)),Me.logarithmicDepthBuffer&&bt.setValue(R,"logDepthBufFC",2/(Math.log(W.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&bt.setValue(R,"isOrthographic",W.isOrthographicCamera===!0),Q!==W&&(Q=W,Ii=!0,$i=!0)}if(Je.needsLights&&(mn.state.sunShadowMap.length>0&&bt.setValue(R,"sunShadowMap",mn.state.sunShadowMap,Ce),mn.state.directionalShadowMap.length>0&&bt.setValue(R,"directionalShadowMap",mn.state.directionalShadowMap,Ce),mn.state.spotShadowMap.length>0&&bt.setValue(R,"spotShadowMap",mn.state.spotShadowMap,Ce),mn.state.pointShadowMap.length>0&&bt.setValue(R,"pointShadowMap",mn.state.pointShadowMap,Ce)),Ae.isSkinnedMesh){bt.setOptional(R,Ae,"bindMatrix"),bt.setOptional(R,Ae,"bindMatrixInverse");let Nt=Ae.skeleton;Nt&&(Nt.boneTexture===null&&Nt.computeBoneTexture(),bt.setValue(R,"boneTexture",Nt.boneTexture,Ce))}Ae.isBatchedMesh&&(bt.setOptional(R,Ae,"batchingTexture"),bt.setValue(R,"batchingTexture",Ae._matricesTexture,Ce),bt.setOptional(R,Ae,"batchingIdTexture"),bt.setValue(R,"batchingIdTexture",Ae._indirectTexture,Ce),bt.setOptional(R,Ae,"batchingColorTexture"),Ae._colorsTexture!==null&&bt.setValue(R,"batchingColorTexture",Ae._colorsTexture,Ce));let Fn=Ee.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&ae.update(Ae,Ee,cn),(Ii||Je.receiveShadow!==Ae.receiveShadow)&&(Je.receiveShadow=Ae.receiveShadow,bt.setValue(R,"receiveShadow",Ae.receiveShadow)),(Se.isMeshStandardMaterial||Se.isMeshLambertMaterial||Se.isMeshPhongMaterial)&&Se.envMap===null&&me.environment!==null&&(tn.envMapIntensity.value=me.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=fv()),Ii){if(bt.setValue(R,"toneMappingExposure",S.toneMappingExposure),Je.needsLights&&ep(tn,$i),ke&&Se.fog===!0&&Re.refreshFogUniforms(tn,ke),Re.refreshMaterialUniforms(tn,Se,z,he,I.state.transmissionRenderTarget[W.id]),Je.needsLights&&Je.numLightProbeGrids>0){let Nt=g,Qt=0;for(let Zn of I.state.lightProbeGridArray)Zn.texture!==null&&(Nt.textures[Qt]=Zn.texture,Nt.min[Qt]=Zn.boundingBox.min,Nt.max[Qt]=Zn.boundingBox.max,Nt.resolution[Qt]=Zn.resolution,Nt.intensity[Qt]=Zn.intensity,Qt++);for(let Zn in Nt)Nt[Zn].length=Qt;tn.probesSH.value=Nt.textures,tn.probesMin.value=Nt.min,tn.probesMax.value=Nt.max,tn.probesResolution.value=Nt.resolution,tn.probesIntensity.value=Nt.intensity}es.upload(R,$u(Je),tn,Ce)}if(Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(es.upload(R,$u(Je),tn,Ce),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&bt.setValue(R,"center",Ae.center),bt.setValue(R,"modelViewMatrix",Ae.modelViewMatrix),bt.setValue(R,"normalMatrix",Ae.normalMatrix),bt.setValue(R,"modelMatrix",Ae.matrixWorld),Se.uniformsGroups!==void 0){let Nt=Se.uniformsGroups;for(let Qt=0,Zn=Nt.length;Qt<Zn;Qt++){let Qu=Nt[Qt];We.update(Qu,cn),We.bind(Qu,cn)}}return cn}function ep(W,me){W.ambientLightColor.needsUpdate=me,W.sunLights.needsUpdate=me,W.sunLightShadows.needsUpdate=me,W.directionalLights.needsUpdate=me,W.directionalLightShadows.needsUpdate=me,W.pointLights.needsUpdate=me,W.pointLightShadows.needsUpdate=me,W.spotLights.needsUpdate=me,W.spotLightShadows.needsUpdate=me,W.rectAreaLights.needsUpdate=me,W.hemisphereLights.needsUpdate=me}function tp(W){return W.isMeshLambertMaterial||W.isMeshToonMaterial||W.isMeshPhongMaterial||W.isMeshStandardMaterial||W.isShadowMaterial||W.isShaderMaterial&&W.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(W,me,Ee){let Se=ge.get(W);Se.__autoAllocateDepthBuffer=W.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),ge.get(W.texture).__webglTexture=me,ge.get(W.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:Ee,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(W,me){let Ee=ge.get(W);Ee.__webglFramebuffer=me,Ee.__useDefaultFramebuffer=me===void 0},this.setRenderTarget=function(W,me=0,Ee=0){k=W,q=me,J=Ee;let Se=null,Ae=!1,ke=!1;if(W){let Ve=ge.get(W);if(Ve.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(R.FRAMEBUFFER,Ve.__webglFramebuffer),X.copy(W.viewport),$.copy(W.scissor),se=W.scissorTest,xe.viewport(X),xe.scissor($),xe.setScissorTest(se),K=-1;return}else if(Ve.__webglFramebuffer===void 0)Ce.setupRenderTarget(W);else if(Ve.__hasExternalTextures)Ce.rebindTextures(W,ge.get(W.texture).__webglTexture,ge.get(W.depthTexture).__webglTexture);else if(W.depthBuffer){let ot=W.depthTexture;if(Ve.__boundDepthTexture!==ot){if(ot!==null&&ge.has(ot)&&(W.width!==ot.image.width||W.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(W)}}let Ye=W.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(ke=!0);let tt=ge.get(W).__webglFramebuffer;W.isWebGLCubeRenderTarget?(Array.isArray(tt[me])?Se=tt[me][Ee]:Se=tt[me],Ae=!0):W.samples>0&&Ce.useMultisampledRTT(W)===!1?Se=ge.get(W).__webglMultisampledFramebuffer:Array.isArray(tt)?Se=tt[Ee]:Se=tt,X.copy(W.viewport),$.copy(W.scissor),se=W.scissorTest}else X.copy(N).multiplyScalar(z).round(),$.copy(H).multiplyScalar(z).round(),se=ce;if(Ee!==0&&(Se=O),xe.bindFramebuffer(R.FRAMEBUFFER,Se)&&xe.drawBuffers(W,Se),xe.viewport(X),xe.scissor($),xe.setScissorTest(se),Ae){let Ve=ge.get(W.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+me,Ve.__webglTexture,Ee)}else if(ke){let Ve=me;for(let Ye=0;Ye<W.textures.length;Ye++){let tt=ge.get(W.textures[Ye]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Ye,tt.__webglTexture,Ee,Ve)}}else if(W!==null&&Ee!==0){let Ve=ge.get(W.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ve.__webglTexture,Ee)}K=-1};function Ju(W){let me=ge.get(W);return(me.__readFormat!==W.format||me.__readType!==W.type)&&(me.__readFormat=W.format,me.__readType=W.type,me.__formatReadable=Me.textureFormatReadable(W.format),me.__typeReadable=Me.textureTypeReadable(W.type)),me}this.readRenderTargetPixels=function(W,me,Ee,Se,Ae,ke,Ke,Ve=0){if(!(W&&W.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=ge.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let tt=xe.getBoundFramebuffer(R.READ_FRAMEBUFFER);xe.bindFramebuffer(R.READ_FRAMEBUFFER,Ye);try{let ot=W.textures[Ve],gt=ot.format,Qe=ot.type;W.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve);let dt=Ju(ot);if(dt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(dt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}me>=0&&me<=W.width-Se&&Ee>=0&&Ee<=W.height-Ae&&R.readPixels(me,Ee,Se,Ae,Fe.convert(gt),Fe.convert(Qe),ke)}finally{xe.bindFramebuffer(R.READ_FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(W,me,Ee,Se,Ae,ke,Ke,Ve=0){if(!(W&&W.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=ge.get(W).__webglFramebuffer;if(W.isWebGLCubeRenderTarget&&Ke!==void 0&&(Ye=Ye[Ke]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(me>=0&&me<=W.width-Se&&Ee>=0&&Ee<=W.height-Ae){let tt=xe.getBoundFramebuffer(R.READ_FRAMEBUFFER);xe.bindFramebuffer(R.READ_FRAMEBUFFER,Ye);let ot=W.textures[Ve],gt=ot.format,Qe=ot.type;W.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Ve);let dt=Ju(ot);if(dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ht=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.bufferData(R.PIXEL_PACK_BUFFER,ke.byteLength,R.STREAM_READ),R.readPixels(me,Ee,Se,Ae,Fe.convert(gt),Fe.convert(Qe),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(R.READ_FRAMEBUFFER,tt);let It=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await wf(R,It,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Ht),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ke),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(Ht),R.deleteSync(It),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(W,me=null,Ee=0){let Se=Math.pow(2,-Ee),Ae=Math.floor(W.image.width*Se),ke=Math.floor(W.image.height*Se),Ke=me!==null?me.x:0,Ve=me!==null?me.y:0;Ce.setTexture2D(W,0),xe.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,Ee,0,0,Ke,Ve,Ae,ke),xe.unbindTexture()},this.copyTextureToTexture=function(W,me,Ee=null,Se=null,Ae=0,ke=0){let Ke,Ve,Ye,tt,ot,gt,Qe,dt,Ht,It=W.isCompressedTexture?W.mipmaps[ke]:W.image;if(Ee!==null)Ke=Ee.max.x-Ee.min.x,Ve=Ee.max.y-Ee.min.y,Ye=Ee.isBox3?Ee.max.z-Ee.min.z:1,tt=Ee.min.x,ot=Ee.min.y,gt=Ee.isBox3?Ee.min.z:0;else{let bt=Math.pow(2,-Ae);Ke=Math.floor(W.width*bt),Ve=Math.floor(W.height*bt),W.isDataArrayTexture?Ye=It.depth:W.isData3DTexture?Ye=Math.floor(It.depth*bt):Ye=1,tt=0,ot=0,gt=0}Se!==null?(Qe=Se.x,dt=Se.y,Ht=Se.z):(Qe=0,dt=0,Ht=0);let Ct=Fe.convert(me.format),an=Fe.convert(me.type),Je;me.isData3DTexture?(Ce.setTexture3D(me,0),Je=R.TEXTURE_3D):me.isDataArrayTexture||me.isCompressedArrayTexture?(Ce.setTexture2DArray(me,0),Je=R.TEXTURE_2D_ARRAY):(Ce.setTexture2D(me,0),Je=R.TEXTURE_2D),xe.activeTexture(R.TEXTURE0),xe.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,me.flipY),xe.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,me.premultiplyAlpha),xe.pixelStorei(R.UNPACK_ALIGNMENT,me.unpackAlignment);let mn=xe.getParameter(R.UNPACK_ROW_LENGTH),Tt=xe.getParameter(R.UNPACK_IMAGE_HEIGHT),Zi=xe.getParameter(R.UNPACK_SKIP_PIXELS),cn=xe.getParameter(R.UNPACK_SKIP_ROWS),wo=xe.getParameter(R.UNPACK_SKIP_IMAGES);xe.pixelStorei(R.UNPACK_ROW_LENGTH,It.width),xe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,It.height),xe.pixelStorei(R.UNPACK_SKIP_PIXELS,tt),xe.pixelStorei(R.UNPACK_SKIP_ROWS,ot),xe.pixelStorei(R.UNPACK_SKIP_IMAGES,gt);let Ii=W.isDataArrayTexture||W.isData3DTexture,$i=me.isDataArrayTexture||me.isData3DTexture;if(W.isDepthTexture){let bt=ge.get(W),tn=ge.get(me),Fn=ge.get(bt.__renderTarget),Nt=ge.get(tn.__renderTarget);xe.bindFramebuffer(R.READ_FRAMEBUFFER,Fn.__webglFramebuffer),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Qt=0;Qt<Ye;Qt++)Ii&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(W).__webglTexture,Ae,gt+Qt),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ge.get(me).__webglTexture,ke,Ht+Qt)),R.blitFramebuffer(tt,ot,tt+Ke,ot+Ve,Qe,dt,Qe+Ke,dt+Ve,R.DEPTH_BUFFER_BIT,R.NEAREST);xe.bindFramebuffer(R.READ_FRAMEBUFFER,null),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(Ae!==0||W.isRenderTargetTexture||ge.has(W)){let bt=ge.get(W),tn=ge.get(me);xe.bindFramebuffer(R.READ_FRAMEBUFFER,re),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,C);for(let Fn=0;Fn<Ye;Fn++)Ii?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,bt.__webglTexture,Ae,gt+Fn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,bt.__webglTexture,Ae),$i?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,tn.__webglTexture,ke,Ht+Fn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,tn.__webglTexture,ke),Ae!==0?R.blitFramebuffer(tt,ot,tt+Ke,ot+Ve,Qe,dt,Qe+Ke,dt+Ve,R.COLOR_BUFFER_BIT,R.NEAREST):$i?R.copyTexSubImage3D(Je,ke,Qe,dt,Ht+Fn,tt,ot,Ke,Ve):R.copyTexSubImage2D(Je,ke,Qe,dt,tt,ot,Ke,Ve);xe.bindFramebuffer(R.READ_FRAMEBUFFER,null),xe.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else $i?W.isDataTexture||W.isData3DTexture?R.texSubImage3D(Je,ke,Qe,dt,Ht,Ke,Ve,Ye,Ct,an,It.data):me.isCompressedArrayTexture?R.compressedTexSubImage3D(Je,ke,Qe,dt,Ht,It.width,It.height,Ye,Ct,It.data):R.texSubImage3D(Je,ke,Qe,dt,Ht,Ke,Ve,Ye,Ct,an,It):W.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ke,Qe,dt,Ke,Ve,Ct,an,It.data):W.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ke,Qe,dt,It.width,It.height,Ct,It.data):R.texSubImage2D(R.TEXTURE_2D,ke,Qe,dt,Ke,Ve,Ct,an,It);xe.pixelStorei(R.UNPACK_ROW_LENGTH,mn),xe.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Tt),xe.pixelStorei(R.UNPACK_SKIP_PIXELS,Zi),xe.pixelStorei(R.UNPACK_SKIP_ROWS,cn),xe.pixelStorei(R.UNPACK_SKIP_IMAGES,wo),ke===0&&me.generateMipmaps===!0&&me.mipmapsAutoUpdate===!0&&R.generateMipmap(Je),xe.unbindTexture()},this.initRenderTarget=function(W){ge.get(W).__webglFramebuffer===void 0&&Ce.setupRenderTarget(W)},this.initTexture=function(W){W.isCubeTexture?Ce.setTextureCube(W,0):W.isData3DTexture?Ce.setTexture3D(W,0):W.isDataArrayTexture||W.isCompressedArrayTexture?Ce.setTexture2DArray(W,0):Ce.setTexture2D(W,0),xe.unbindTexture()},this.resetState=function(){q=0,J=0,k=null,xe.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var wu=2560,Au=896,is=32,Ic=8,dv=`const float RT=6371.,RA=6471.;const vec3 BR=vec3(5.8e-3,13.6e-3,33.1e-3);const float BM=5.5e-3;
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
 vec3 fi=(ciel*tv+C)*.40;fi=max(mix(vec3(dot(fi,vec3(.25,.6,.15))),fi,1.10),0.);vec4 r=vec4(fi,tv*(1.-ci*.8));vec4 b=texture2D(av,v);gl_FragColor=mix(b,r,mel);}`;async function fd(i,e,t){let n=await new Promise((S,L)=>{let G=new Image;G.onload=()=>S(G),G.onerror=L,G.src=t}),r=96,s=document.createElement("canvas");s.width=n.width,s.height=n.height;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(n,0,0);let c=o.getImageData(0,0,s.width,s.height).data,a=new Uint8Array(r*r*r);for(let S=0;S<r;S++){let L=S%12*r,G=(S/12|0)*r;for(let O=0;O<r;O++)for(let re=0;re<r;re++)a[S*r*r+O*r+re]=c[((G+O)*s.width+L+re)*4]}let l=new Br(a,r,r,r);l.format=jr,l.type=sn,l.minFilter=l.magFilter=Wt,l.wrapS=l.wrapT=l.wrapR=nn,l.unpackAlignment=1,l.needsUpdate=!0;let u=()=>{let S=new xn(wu,Au,{type:Tn,minFilter:Wt,magFilter:Wt,depthBuffer:!1,generateMipmaps:!1});return S.texture.wrapS=nn,S.texture.wrapT=Cn,S},f=u(),h=u(),m=u(),x=0,E=0,v=0,d=0,b=new rn({depthTest:!1,depthWrite:!1,blending:_i,uniforms:{N:{value:l},av:{value:h.texture},s:{value:e},t:{value:0},gr:{value:0},mel:{value:1},uBr:{value:1.5},couv:{value:.385},dec:{value:{x:3.1,y:7.4}}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:pv}),P=new mi,g=new rr(-1,1,1,-1,0,1),U=new Oe(new vt(2,2),b);U.frustumCulled=!1,P.add(U);let I=new rn({side:Kt,depthWrite:!1,uniforms:{a:{value:h.texture},b:{value:m.texture},f:{value:1},s:{value:e},bas:{value:null}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform sampler2D a,b;uniform vec3 s;uniform float f;float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec3 v=normalize(d);float e=asin(clamp(v.y,0.,1.));vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,sqrt(e/1.5707963));u.y=max(u.y,.006);vec4 c=mix(texture2D(a,u),texture2D(b,u),f);vec3 k=c.rgb;float m=dot(v,s),an=acos(clamp(m,-1.,1.));
 #ifndef SANS_SOLEIL
 k+=c.a*c.a*vec3(1.,.58,.27)*(60.*smoothstep(.0062,.0050,an)+1.1*exp(-an*26.)+.22*exp(-an*7.));
 #endif
 gl_FragColor=vec4(k,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),p=new Oe(new zt(500,64,32),I);p.frustumCulled=!1,p.renderOrder=10;function y(){let S=x%is,L=x/is|0,G=wu/is,O=Au/Ic,re=i.getRenderTarget(),C=i.autoClear;if(i.autoClear=!1,m.scissorTest=!0,m.scissor.set(S*G,L*O,G,O),m.viewport.set(0,0,wu,Au),b.uniforms.av.value=h.texture,b.uniforms.t.value=d,b.uniforms.gr.value=E%8,b.uniforms.mel.value=E?.34:1,i.setRenderTarget(m),i.render(P,g),i.setRenderTarget(re),i.autoClear=C,++x===is*Ic){x=0,E++;let q=f;return f=E>1?h:m,h=m,m=q,E===1&&(f=u()),d=v,I.uniforms.b.value=h.texture,I.uniforms.a.value=E>1?f.texture:h.texture,I.uniforms.f.value=0,!0}return I.uniforms.f.value=x/(is*Ic),!1}let M=null;return{voute:p,dome:I,m:b,carreau:y,get carte(){return h.texture},get cible(){return h},get cycles(){return E},avance(S){v+=S},temps(S){v=d=S},total:is*Ic}}var Tu=4.627578119180662,mv=-1.25,Eu={calme:{a:[.01,.022,.0016],prof:[.01,.04,.046],clair:[.05,.17,.15],ecume:0,voir:0,bord:.45,vit:.8},clapot:{a:[.009,.013,.0012],prof:[.006,.034,.034],clair:[.05,.2,.15],ecume:0,voir:0,bord:.3,vit:.28},mistral:{a:[.07,.2,.007],prof:[.005,.026,.05],clair:[.05,.21,.23],ecume:1,voir:0,bord:1.5,vit:1.25},calanque:{a:[.018,.03,.0022],prof:[.006,.08,.1],clair:[.06,.34,.32],ecume:0,voir:1,bord:.35,vit:.85}},dd=`uniform sampler2DArray W;uniform float t,vit;uniform vec3 am;
// une echelle de vagues : pente (xy) et hauteur (z), lissee entre deux instants
vec3 va(vec2 p,float L,float a,float c,float s,float dec){vec2 q=mat2(c,s,-s,c)*p/L;float f=fract(t*vit*sqrt(14./L)/4.8+dec)*24.,i=floor(f);vec3 v=mix(texture(W,vec3(q,i)).xyz,texture(W,vec3(q,mod(i+1.,24.))).xyz,f-i);v=vec3((v.xy-.5)*7.5*${Tu.toFixed(4)}*14./L,(v.z-.5)*8.)*a;v.xy=mat2(c,-s,s,c)*v.xy;return v;}`;async function pd(i,e,t,n="clapot"){let r=await new Promise((b,P)=>{let g=new Image;g.onload=()=>b(g),g.onerror=P,g.src=i}),s=256,o=document.createElement("canvas");o.width=r.width,o.height=r.height;let c=o.getContext("2d",{willReadFrequently:!0});c.drawImage(r,0,0);let a=new Uint8Array(s*s*4*24);for(let b=0;b<24;b++)a.set(c.getImageData(b%6*s,(b/6|0)*s,s,s).data,b*s*s*4);let l=new nr(a,s,s,24);l.format=yn,l.type=sn,l.magFilter=Wt,l.minFilter=bi,l.generateMipmaps=!0,l.wrapS=l.wrapT=nn,l.anisotropy=2,l.needsUpdate=!0;let u=150,f=130,h=[],m=[];for(let b=0;b<=f;b++)for(let P=0;P<=u;P++){let g=P/u*2-1,U=b/f;h.push(Math.sign(g)*(Math.abs(g)*34+Math.pow(Math.abs(g),5)*2400),0,-.02-U*42-Math.pow(U,5)*2600)}for(let b=0;b<f;b++)for(let P=0;P<u;P++){let g=b*(u+1)+P,U=g+u+1;m.push(g,g+1,U,U,g+1,U+1)}let x=new st;x.setAttribute("position",new $e(new Float32Array(h),3)),x.setIndex(m);let E=new rn({uniforms:{W:{value:l},t:{value:0},vit:{value:1},am:{value:new oe},ca:t.dome.uniforms.a,cb:t.dome.uniforms.b,cf:t.dome.uniforms.f,sol:{value:e},prof:{value:new Xe},clair:{value:new Xe},ecume:{value:0},voir:{value:0},bord:{value:1},bat:{value:0},gau:{value:0},dig:{value:[new Pe,new Pe,new Pe]}},vertexShader:`${dd}varying vec3 w;void main(){vec3 p=position;float d=length(p-cameraPosition),k=exp(-d*.03);if(k>.02)p.y+=(va(p.xz,14.,am.x,1.,0.,0.).z+va(p.xz,61.,am.y,.83,.557,.37).z)*k;p.y+=${mv.toFixed(2)};w=p;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:`precision highp sampler2DArray;${dd}varying vec3 w;uniform sampler2D ca,cb;uniform float cf,ecume,voir,bord;uniform vec3 sol,prof,clair;uniform float bat,gau;uniform vec2 dig[3];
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
 gl_FragColor.rgb+=(hs(gl_FragCoord.xy)-.5)/255.;}`}),v=b=>{let P=Eu[b],g=E.uniforms;g.am.value.set(...P.a),g.prof.value.setRGB(...P.prof),g.clair.value.setRGB(...P.clair);for(let U of["ecume","voir","bord","vit"])g[U].value=P[U]};v(n);let d=new Oe(x,E);return d.frustumCulled=!1,d.renderOrder=1,{mer:d,m:E,choix:v}}function pt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},c=i[0].morphTargetsRelative,a=new st;a.morphTargetsRelative=c;let l=0;for(let u=0;u<i.length;++u){let f=i[u],h=0,m=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in f.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(f.attributes[x]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(c!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in f.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(f.morphAttributes[x]),m++}if(m!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=f.index.count;else if(f.attributes.position!==void 0)x=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;a.addGroup(l,x,u),l+=x}}if(t){let u=0,f=[];for(let h=0;h<i.length;++h){let m=i[h].index;for(let x=0;x<m.count;++x)f.push(m.getX(x)+u);u+=i[h].attributes.position.count}a.setIndex(f)}for(let u in s){let f=md(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;a.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[u]=[];for(let h=0;h<f;++h){let m=[];for(let E=0;E<o[u].length;++E)m.push(o[u][E][h]);let x=md(m);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;a.morphAttributes[u].push(x)}}}return a}function md(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?fn:u.gpuType;if(r===-1&&(r=f),r!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),c=new $e(o,t,n),a=0;for(let l=0;l<i.length;++l){let u=i[l];if(u.isInterleavedBufferAttribute){let f=a/t;for(let h=0,m=u.count;h<m;h++)for(let x=0;x<t;x++){let E=u.getComponent(h,x);c.setComponent(h+f,x,E)}}else o.set(u.array,a);a+=u.count*t}return r!==void 0&&(c.gpuType=r),c}var gv=new Float64Array(1),qy=new Int32Array(gv.buffer);var gd={nuit:["#21405f","#7a2a20","#e9e4d8"],rouge:["#8a2a1e","#3a3f45","#efe9dc"],vert:["#17473f","#7c2d22","#efe9dc"],noir:["#2a2d31","#8c2f22","#e9e4d8"]},rs=-1.15,Ru=8.1,Ue=rs-Ru,xd=-1.25,Dn=5.2,Cu=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),xv=i=>Dn+2.9*(1-Cu(-2.2,1.2,i))+.5*(1-Cu(-12,-3,i)),uo=i=>{let e=Math.max(0,(i-xd)/9.9);return-7.2-4.6*Math.pow(e,1.15)};function hr(i,e){let t=Math.min(1,Math.max(0,(e-xd)/9)),n=21-9*t,r=Math.min(1,Math.max(0,(i-uo(e))/n)),s=1.55+1.25*t,o=Ru*(1-Math.pow(1-r,s));o=Math.sqrt(o*o+.02);let c=Cu(60,74,i);return Math.min(Ru,o)*(1-c*(.34-.26*t))}var vd=(i=>{let e=i.indexOf("getDirectionalLightInfo(");return i.slice(0,e)+i.slice(e).replace("( directLight.visible && receiveShadow ) ? getShadow(","( directLight.visible && receiveShadow && dot(geometryNormal,directLight.direction)>0. ) ? getShadow(").replace("RE_Direct( directLight,","if(dot(geometryNormal,directLight.direction)>0.)RE_Direct( directLight,")})(lt.lights_fragment_begin),Si=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",vd).replace("#include <lights_fragment_maps>","{vec3 nm=inverseTransformDirection(geometryNormal,viewMatrix),rm=inverseTransformDirection(reflect(-geometryViewDir,geometryNormal),viewMatrix);irradiance+=cube_(nm);radiance+=cube_(rm)*.3183;}")},wi=(i,e)=>{i.uniforms.cub={value:e},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 cub[6];vec3 cube_(vec3 n){vec3 q=n*n;return q.x*(n.x>0.?cub[0]:cub[1])+q.y*(n.y>0.?cub[2]:cub[3])+q.z*(n.z>0.?cub[4]:cub[5]);}`).replace("#include <lights_fragment_begin>",vd).replace("#include <lights_fragment_maps>","irradiance+=cube_(inverseTransformDirection(geometryNormal,viewMatrix));")};async function _d(i,e,t={}){let n=new Vt,r=A=>new Promise((w,ne)=>n.load("quai/"+A+".webp?v=1",_e=>{_e.colorSpace=Ft,_e.anisotropy=Math.min(A.endsWith("_r")?1:4,i.capabilities.getMaxAnisotropy()),w(_e)},0,ne)),[s,o,c,a]=await Promise.all(["coque","coque_r","boite","boite_r"].map(r)),l=new ft,u="vec3 rou(float r,float g){return mix(vec3(.16,.052,.019),vec3(.055,.021,.012),g)*(.7+.6*r);}",f=t.cube,h={c1:{value:new Xe},c2:{value:new Xe},c3:{value:new Xe}},m=A=>{let w=gd[A]||gd.rouge;h.c1.value.set(w[0]),h.c2.value.set(w[1]),h.c3.value.set(w[2])};m(t.coque||"rouge");let x=96,E=16,v=[],d=[],b=[],P=A=>{let w=v.length/3;for(let ne=0;ne<=x;ne++){let _e=ne/x,pe=_e<.55?.24*_e/.55:.24+.76*(_e-.55)/.45;for(let Re=0;Re<=E;Re++){let we=Re/E,ve=-2.4+(Dn+2.4)*we,be;be=uo(ve)+(74-uo(ve))*pe,ve=-2.4+(xv(be)+2.4)*we,be=uo(ve)+(74+.07*(ve-2)-uo(ve))*pe,v.push(be,ve,Ue+A*hr(be,ve)),d.push((be+12)/86,(ve+2.5)/11.5)}}for(let ne=0;ne<x;ne++)for(let _e=0;_e<E;_e++){let pe=w+ne*(E+1)+_e,Re=pe+E+1;A>0?b.push(pe,Re,pe+1,pe+1,Re,Re+1):b.push(pe,pe+1,Re,pe+1,Re+1,Re)}};P(1),P(-1);{let A=v.length/3;for(let w=0;w<=E;w++){let ne=-2.4+(Dn+2.4)*w/E,_e=74+.07*(ne-2),pe=hr(74,ne);for(let Re of[1,-1])v.push(_e,ne,Ue+Re*pe),d.push((60+Re*pe)/86,(ne+2.5)/11.5)}for(let w=0;w<E;w++){let ne=A+w*2;b.push(ne,ne+1,ne+2,ne+2,ne+1,ne+3)}}let g=new st;g.setAttribute("position",new $e(new Float32Array(v),3)),g.setAttribute("uv",new $e(new Float32Array(d),2)),g.setIndex(b),g.computeVertexNormals();let U=new Et({map:s,normalMap:o,normalScale:new Pe(.3,.3),roughness:.5,side:Xt});U.onBeforeCompile=A=>{Object.assign(A.uniforms,h),A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;uniform vec3 c1,c2,c3;float rgB;${u}`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(map,vMapUv*vec2(9.3,4.1)+.37).rgb;float d2=exp(-length(vViewPosition)*.07);float lg=smoothstep(-.14,-.10,pB.y+.05*(K.g-.5));
vec3 c=mix(c2,c1,lg);c*=.62+.76*K.g;c=mix(c,c*1.6+.012,smoothstep(.55,.95,K.g)*.35);c*=1.+(K2.g-.5)*.5*d2;
c=mix(c,c3*(.72+.5*K.g),K.b*.92);float r=clamp(K.r+(K2.r-.1)*.35*d2*smoothstep(.08,.4,K.r),0.,1.);c=mix(c,rou(r,K2.g),smoothstep(.16,.75,r));
float al=smoothstep(.15,-.15,pB.y+1.0+.35*(K.g-.5));c=mix(c,vec3(.018,.026,.012),al*.85);c*=mix(1.,.55,smoothstep(-.55,-1.0,pB.y));
if(!gl_FrontFacing)c=vec3(.05,.10,.075);rgB=mix(mix(.44,.62,1.-K.g),.92,smoothstep(.15,.6,r));rgB=mix(rgB,.22,smoothstep(-.6,-1.,pB.y));diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(A,f)};let I=new Oe(g,U);l.add(I);let p=[],y=[],M=new Xe,S=(A,w)=>{let ne=A.attributes.position.count,_e=new Float32Array(ne*3);M.set(w);for(let pe=0;pe<ne;pe++)_e.set([M.r,M.g,M.b],pe*3);return A.setAttribute("color",new $e(_e,3)),A.deleteAttribute("uv"),A.index?A.toNonIndexed():A},L=(A,w,ne,_e,pe,Re,we,ve=p)=>{let be=new Mt(w-A,_e-ne,Re-pe);be.translate((A+w)/2,(ne+_e)/2,(pe+Re)/2),ve.push(S(be,we))},G=new wt,O=new oe(0,1,0),re=(A,w,ne,_e,pe=6)=>{let Re=new oe(...A),we=new oe(...w).sub(Re),ve=we.length(),be=new Ze(ne,ne,ve,pe,1);be.applyQuaternion(G.setFromUnitVectors(O,we.normalize())),be.translate((A[0]+w[0])/2,(A[1]+w[1])/2,(A[2]+w[2])/2),p.push(S(be,_e))},C="#d9d4c6",q="#5c6266",J="#5a2c22",k="#17191b",K="#c08a1e",Q=(A,w,ne=C,_e=1.5,pe=1.05)=>{for(let Re=0;Re<A.length-1;Re++){let[we,ve]=A[Re],[be,Ne]=A[Re+1],ze=Math.hypot(be-we,Ne-ve),ae=Math.max(1,Math.round(ze/_e));for(let Te=0;Te<=ae;Te++){let Ie=we+(be-we)*Te/ae,Fe=ve+(Ne-ve)*Te/ae;re([Ie,w,Fe],[Ie,w+pe,Fe],.022,ne,4)}for(let Te of[.38,.72,1.05])re([we,w+Te*pe,ve],[be,w+Te*pe,Ne],Te>1?.026:.016,ne,4)}};{let A=[],w=[],ne=(pe,Re,we,ve,be)=>{let Ne=A.length/3;for(let ze=0;ze<=ve;ze++){let ae=pe+(Re-pe)*ze/ve,Te=hr(ae,we)-.05;A.push(ae,we,Ue+Te,ae,we,Ue-Te)}for(let ze=0;ze<ve;ze++){let ae=Ne+ze*2;w.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3)}};ne(-11.1,-2.3,7,26),ne(-2.6,74,Dn,44);let _e=new st;_e.setAttribute("position",new $e(new Float32Array(A),3)),_e.setIndex(w),_e.computeVertexNormals(),p.push(S(_e.toNonIndexed(),J))}L(-2.4,-2.25,Dn,7.02,Ue-hr(-2.45,5.2)+.12,Ue+hr(-2.45,5.2)-.12,C),L(2.4,55.2,Dn,6.5,Ue-6.4,Ue+6.4,"#3c4246");let X=[2.9,16,29.1,42.2],$=12.19,se=2.59;for(let A of X){for(let w of[A+.15,A+$-.15])for(let ne of[1,-1])L(w-.16,w+.16,Dn,6.6,Ue+ne*7.35-.16,Ue+ne*7.35+.16,q),re([w,Dn,Ue+ne*6.5],[w,6.5,Ue+ne*7.3],.05,q,4);L(A,A+$,6.48,6.6,Ue-7.5,Ue+7.5,q)}for(let A of[15.1,28.2,41.3]){for(let w=0;w<=6;w++)L(A+.38,A+.52,Dn,11.6,Ue-7.5+w*2.5-.07,Ue-7.5+w*2.5+.07,q);for(let w of[6.6,9.1,11.6])L(A+.12,A+.78,w-.08,w,Ue-7.6,Ue+7.6,q);Q([[A+.45,Ue+7.6],[A+.45,Ue-7.6]],11.6,K,2.5)}Q([[1.3,rs-.12],[43.4,rs-.12]],Dn,C,1.55),Q([[47.2,rs-.12],[62,rs-.14],[73.6,Ue+7.2],[73.9,Ue-7.2]],Dn,C,1.55);for(let A of[1,-1]){let w=new Ze(.55,.55,1.2,18);w.rotateX(Math.PI/2),w.translate(-4.4,7.75,Ue+A*1.5),p.push(S(w,"#3c5a4a")),L(-5.1,-3.7,7,7.35,Ue+A*1.5-.75,Ue+A*1.5+.75,q);for(let ne of[0,.55])re([-7.6+ne,7,Ue+A*2.2],[-7.6+ne,7.55,Ue+A*2.2],.14,k,10)}re([-6.3,7,Ue],[-6.3,15.5,Ue],.16,C,10),re([-6.3,14.2,Ue-1],[-6.3,14.2,Ue+1],.05,C),L(-6.5,-6.1,15.4,15.75,Ue-.18,Ue+.18,k),re([-6.3,13.5,Ue],[-2.5,7,Ue],.05,C);{let ne=Ue+hr(-5.6,5.55),_e=new Ze(.55,.6,.3,18);_e.rotateX(Math.PI/2),_e.rotateX(.42),_e.rotateY(-.52),_e.translate(-5.6,5.55,ne-.02),p.push(S(_e,"#2a2d30")),re([-5.6,5.55+.25,ne+.16],[-5.6-.05,5.55-.9,ne-.16],.13,k,8),re([-5.6-.75,5.55-.72,ne-.24],[-5.6+.62,5.55-.85,ne+.18],.17,k,8),re([-5.6-.75,5.55-.72,ne-.24],[-5.6-.85,5.55-.05,ne-.08],.1,k,6),re([-5.6+.62,5.55-.85,ne+.18],[-5.6+.72,5.55-.15,ne+.3],.1,k,6)}let B=56.2,Z=65.4,te=7.1;[[5.2,te],[7.9,te],[10.6,6.6],[13.3,6.6],[16,6.6]].forEach(([A,w],ne)=>{L(B+(ne>1?.5:0),Z-ne*.25,A,A+2.7,Ue-w,Ue+w,C),L(B-.35+(ne>1?.5:0),Z+.7-ne*.25,A+2.6,A+2.74,Ue-w-.75,Ue+w+.75,"#b9b5a8"),ne<4&&Q([[Z+.6-ne*.25,Ue+w+.7],[B-.3+(ne>1?.5:0),Ue+w+.7]],A+2.74,C,1.6);for(let _e=0;_e<4;_e++){let pe=B+1.35+(ne>1?.4:0)+_e*1.95;L(pe,pe+.62,A+1.15,A+1.95,Ue+w-.02,Ue+w+.035,"#0d1216",y),L(pe-.07,pe+.69,A+1.08,A+2.02,Ue+w-.02,Ue+w+.022,"#9f9b8f")}for(let _e=0;_e<6;_e++){let pe=Ue-w+1+_e*2.25;L(B+(ne>1?.5:0)-.035,B+(ne>1?.5:0)+.02,A+1.15,A+1.95,pe,pe+.7,"#0d1216",y)}}),L(B+.2,Z-2.6,18.7,21.5,Ue-5.6,Ue+5.6,C),L(B+.1,Z-2.5,19.75,20.75,Ue-5.65,Ue+5.65,"#0a0f13",y);for(let A=0;A<=10;A++)L(B+.05,B+.14,19.7,20.8,Ue-5.66+A*1.13-.05,Ue-5.66+A*1.13+.05,C);for(let A=0;A<=5;A++)L(B+.15+A*1.32,B+.25+A*1.32,19.7,20.8,Ue+5.6,Ue+5.69,C);L(B-.1,Z-2.2,21.5,21.66,Ue-5.9,Ue+5.9,"#b9b5a8"),L(B+.3,B+2.6,18.56,18.7,Ue-8.7,Ue+8.7,"#b9b5a8");for(let A of[1,-1])L(B+.35,B+.42,18.7,19.8,Ue+A*5.6+(A>0?0:-3.1),Ue+A*5.6+(A>0?3.1:0),C),L(B+.35,B+2.55,18.7,19.8,Ue+A*8.66-.03,Ue+A*8.66+.03,C),re([B+1.4,16,Ue+A*6.6],[B+1.4,18.56,Ue+A*8.3],.09,C);Q([[Z-2.3,Ue+5.8],[B,Ue+5.8],[B,Ue-5.8]],21.66),re([B+3.2,21.6,Ue],[B+3.2,28.5,Ue],.2,C,10);for(let[A,w]of[[24.2,1.7],[26.4,1.2]])re([B+3.2,A,Ue-w],[B+3.2,A,Ue+w],.06,C),L(B+2.3,B+2.55,A+.25,A+.47,Ue-w,Ue+w,"#e9e4d8"),re([B+2.42,A,Ue],[B+2.42,A+.25,Ue],.1,q);for(let A of[1,-1])re([B+3.2,27,Ue],[B+5.2,21.6,Ue+A*1.6],.05,C);for(let[A,w,ne]of[[2,3.5,3.2],[2.4,-3.8,4.1],[5.1,4.4,2.2]])re([B+A,21.6,Ue+w],[B+A,21.6+ne,Ue+w],.025,C,4);L(66.6,70.2,Dn,14.2,Ue-2.4,Ue+2.4,C),L(66.9,70,14.2,19,Ue-1.7,Ue+1.7,"#16263b"),L(66.88,70.02,15.9,17.2,Ue-1.72,Ue+1.72,"#c9782b");for(let A of[-.8,0,.8])re([68.3,19,Ue+A],[68.5,20,Ue+A],.22,k,10);{let A=new Ze(.95,.95,4.4,16);A.scale(1,1,1),A.rotateZ(Math.PI/2),A.translate(61,9.4,Ue+8.55);let w=S(A,"#c4561c");L(59.4,60.1,10.2,10.7,Ue+8.2,Ue+8.9,"#c4561c"),p.push(w);for(let ne of[59.3,62.7])re([ne,7.9,Ue+7.1],[ne,11.6,Ue+8.5],.11,C),re([ne,11.6,Ue+8.5],[ne,10.2,Ue+8.55],.03,k,4);for(let ne of[-1,1]){let _e=new Ze(.25,.95,1,16);_e.rotateZ(-ne*Math.PI/2),_e.translate(61+ne*2.7,9.4,Ue+8.55),p.push(S(_e,"#c4561c"))}}{let A=[45.6,5.1,-.55],w=[35.4,.28,.55];for(let ne of[0,.8]){re([A[0],A[1],A[2]+ne],[w[0],w[1],w[2]+ne],.07,"#a9adb0"),re([A[0],A[1]+1,A[2]+ne],[w[0],w[1]+1,w[2]+ne],.03,"#a9adb0");for(let _e=0;_e<=8;_e++){let pe=_e/8,Re=A[0]+(w[0]-A[0])*pe,we=A[1]+(w[1]-A[1])*pe,ve=A[2]+(w[2]-A[2])*pe+ne;re([Re,we,ve],[Re,we+1,ve],.022,"#a9adb0",4)}}for(let ne=0;ne<30;ne++){let _e=(ne+.5)/30,pe=A[0]+(w[0]-A[0])*_e,Re=A[1]+(w[1]-A[1])*_e,we=A[2]+(w[2]-A[2])*_e;L(pe-.13,pe+.13,Re-.02,Re+.02,we,we+.8,"#777c80")}L(45.3,47.2,5.1,5.2,rs-.3,.3,q)}for(let A=-15;A<70;A+=8.5)if(A>-4){let w=new Ze(.5,.5,2.1,16);w.rotateZ(Math.PI/2),w.translate(A,-.55,-.58),p.push(S(w,"#131313"))}let z=[-16.5,-5.5,12.5,27.5];for(let A of z){let w=new qn([[0,0],[.34,0],[.34,.05],[.24,.08],[.2,.13],[.19,.35],[.2,.58],[.28,.64],[.3,.7],[.28,.77],[.2,.82],[0,.84]].map(ne=>new Pe(...ne)),40);w.translate(A,0,.78),p.push(S(w,"#4a4f52"));{let ne=new Ze(.308,.3,.05,40);ne.translate(A,.7,.78),p.push(S(ne,"#c9921f"))}L(A-.42,A+.42,0,.035,.36,1.2,"#33302c")}let T=new Et({vertexColors:!0,roughness:.62,side:Xt});T.onBeforeCompile=A=>{A.uniforms.cq={value:s},A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;nB=normal;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB,nB;uniform sampler2D cq;float rgB;${u}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec2 u=vec2((pB.x+pB.z*1.3)*.031,pB.y*.083);if(abs(nB.y)>.7)u=pB.xz*.07;vec3 K=texture2D(cq,u).rgb;vec3 c=diffuseColor.rgb*(.72+.5*K.g);float r=smoothstep(.25,.9,K.r)*smoothstep(.02,.10,dot(diffuseColor.rgb,vec3(.333)));diffuseColor.rgb=mix(c,rou(K.r,K.g),r*.75);rgB=mix(mix(.97,.55,smoothstep(.01,.06,dot(c,vec3(.333)))),.9,r);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(A,f)};let V=new Oe(pt(p),T);l.add(V);let N=new Et({vertexColors:!0,roughness:.07,metalness:0,emissive:"#ffb45e",emissiveIntensity:1});N.onBeforeCompile=A=>{A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
pB=position;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 pB;`).replace("#include <emissivemap_fragment>","{vec3 i=floor(vec3(pB.x/1.95-.3,(pB.y-5.2)/2.7,pB.z/2.25));float h=fract(sin(dot(i,vec3(12.9,78.2,37.7)))*43758.5);totalEmissiveRadiance*=pB.y<18.?step(.72,h)*1.3:.10;}")};let H=new Oe(pt(y),N);l.add(H);let ce=.036,Y=[],ie=(A,w,ne,_e,pe=1)=>{let we=.2+ce,ve=A[0]-w,be=A[2]-.78,Ne=Math.hypot(ve,be),ze=Math.atan2(be,ve)+pe*Math.acos(we/Ne),ae=[w+Math.cos(ze)*we,ne,.78+Math.sin(ze)*we],Te=[];for(let He=0;He<=18;He++){let Be=1-Math.pow(1-He/18,1.6);Te.push(new oe(A[0]+(ae[0]-A[0])*Be,A[1]+(ae[1]-A[1])*Be-_e*4*Be*(1-Be),A[2]+(ae[2]-A[2])*Be))}let Ie=46,Fe=2.85;for(let He=1;He<=Ie;He++){let Be=He/Ie,it=ze+pe*Be*Fe*6.2832,Dt=ne-Be*Fe*ce*2.02;Te.push(new oe(w+Math.cos(it)*we,Dt,.78+Math.sin(it)*we))}let Ge=ze+pe*Fe*6.2832,We=ne-Fe*ce*2.02;for(let[He,Be,it]of[[.25,-.02,.03],[.5,-.06,.1],[.75,-.12,.2],[1,-.2,.32]])Te.push(new oe(w+Math.cos(Ge+pe*He)*(we+it),Math.max(ce+.02,We+Be),.78+Math.sin(Ge+pe*He)*(we+it)));let et=new vi(new Ln(Te,!1,"centripetal"),230,ce,8),Le=et.attributes.uv,ct=new Float32Array(Le.count*3);for(let He=0;He<Le.count;He++){let Be=.72+.28*Math.abs(Math.sin(Le.getY(He)*12.566));ct.set([.5*Be,.4*Be,.25*Be],He*3)}et.setAttribute("color",new $e(ct,3)),et.userData.l=1,Y.push(et.toNonIndexed());{let He=Te[Te.length-1],Be=new zt(ce*1.12,10,8);Be.translate(He.x,He.y,He.z);let it=Be.attributes.uv;for(let Jt=0;Jt<it.count;Jt++)it.setXY(Jt,0,0);let Dt=new Float32Array(it.count*3);for(let Jt=0;Jt<it.count;Jt++)Dt.set([.1,.085,.06],Jt*3);Be.setAttribute("color",new $e(Dt,3)),Y.push(Be.toNonIndexed())}},ee=A=>Ue+hr(A,7.3)+.05;ie([-9.2,7.25,ee(-9.2)],-16.5,.55,.55),ie([-8.6,7.25,ee(-8.6)],-16.5,.325,.8),ie([-3.4,7.25,ee(-3.4)],-5.5,.5,.12),ie([-2.2,7.2,ee(-2.2)],12.5,.5,.6,-1);let j=new Oe(pt(Y),(()=>{let A=new Et({vertexColors:!0,roughness:.95});return A.onBeforeCompile=w=>{w.vertexShader=w.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uT=uv;`),w.fragmentShader=w.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uT;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=LONG;float a=uT.x*230.*1.;float w=fwidth(uT.y*3.+uT.x*260.);float h=abs(fract(uT.y*3.+uT.x*260.)-.5)*2.;diffuseColor.rgb*=mix(1.,.45+.75*sqrt(h),clamp(1.2-w*2.,0.,1.));}`.replace("float L=LONG;float a=uT.x*230.*1.;","")),Si(w,f)},A})());l.add(j);let le=new Mt($,se,2.44),de=le.attributes.uv,_={px:[1024,0,205,218],nx:[1024,256,205,218],py:[1024,512,1024,205],ny:[1024,512,1024,205],pz:[0,0,1024,218],nz:[0,0,1024,218]},F=new Float32Array(48);["px","nx","py","ny","pz","nz"].forEach((A,w)=>{let[ne,_e,pe,Re]=_[A];for(let we=0;we<4;we++){let ve=w*4+we,be=de.getX(ve),Ne=de.getY(ve);de.setXY(ve,(ne+1+be*(pe-2))/2048,1-(_e+1+(1-Ne)*(Re-2))/1024),w<2?F[ve*2]=256/2048:w>3&&(F[ve*2+1]=-256/1024)}}),le.setAttribute("saut",new $e(F,2));let D=["#8a3a28","#27476b","#2f6a63","#b57d2c","#bdb6a4","#6d767c","#a84d22","#3d6244","#1f3350","#7b2a2a"],ue=7,R=()=>(ue=ue*16807%2147483647)/2147483647,fe=[],ye=[3,4,5,5];X.forEach((A,w)=>{for(let ne=0;ne<6;ne++){let _e=ye[w]-(R()<.3?1:0);ne===0&&(_e=[2,4,3,5][w]);for(let pe=0;pe<_e;pe++)fe.push([A,6.6+pe*(se+.012),Ue+7.5-1.25-ne*2.5])}});let Me=new Et({map:c,normalMap:a,normalScale:new Pe(1,1),roughness:.6});Me.onBeforeCompile=A=>{A.vertexShader=A.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 teinte;attribute vec2 saut;varying vec4 vT;`).replace("#include <uv_vertex>",`#include <uv_vertex>
vT=teinte;vMapUv+=saut*teinte.w;vNormalMapUv+=saut*teinte.w;`),A.fragmentShader=A.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vT;float rgB;${u}`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb;vec3 c=vT.rgb*(.45+1.1*K.g);c=mix(c,vec3(.62,.60,.55)*(.5+K.g),K.b*.9);c=mix(c,rou(K.r,K.g),smoothstep(.18,.8,K.r));rgB=mix(.56,.92,smoothstep(.15,.6,K.r));diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgB;"),Si(A,f)};let xe=new on(le,Me,fe.length),De=new Float32Array(fe.length*4),ge=new je;return fe.forEach(([A,w,ne],_e)=>{let pe=R()*4|0,Re=pe===0?[1,8,0][R()*3|0]:pe===1?[2,6,7][R()*3|0]:R()*D.length|0;M.set(D[Re]).multiplyScalar(.8+.4*R()),De.set([M.r,M.g,M.b,pe],_e*4),ge.makeTranslation(A+$/2+(R()-.5)*.03,w+se/2,ne+(R()-.5)*.03),xe.setMatrixAt(_e,ge)}),le.setAttribute("teinte",new gi(De,4)),xe.frustumCulled=!1,l.add(xe),l.traverse(A=>{A.isMesh&&(A.castShadow=A.receiveShadow=!0,A.renderOrder=-1)}),H.castShadow=!1,{pile:A=>{let w=le.clone(),ne=new on(w,Me,A.length),_e=new Float32Array(A.length*4);return A.forEach(([pe,Re,we,ve],be)=>{let Ne=R()*4|0;M.set(D[R()*D.length|0]).multiplyScalar(.8+.4*R()),_e.set([M.r,M.g,M.b,Ne],be*4),ge.makeRotationY(ve||0).setPosition(pe,Re+se/2,we),ne.setMatrixAt(be,ge)}),w.setAttribute("teinte",new gi(_e,4)),ne.computeBoundingSphere(),ne.castShadow=ne.receiveShadow=!0,ne},G:l,BO:z,vitres:H,pieces:V,cq:s,couleur:m,n:fe.length,tri:()=>l.children.reduce((A,w)=>A+(w.geometry.index?w.geometry.index.count:w.geometry.attributes.position.count)/3*(w.count||1),0)}}async function yd(i,{leger:e,cube:t,pieces:n,brume:r,grain:s,sansCloture:o,sansRoute:c,sansPins:a,sansVille:l}){let u=new ft,f=[],h=[],m=new Xe,x=11,E=()=>(x=x*16807%2147483647)/2147483647,v=(Z,te)=>{let he=Z.attributes.position.count,z=new Float32Array(he*3);m.set(te);for(let T=0;T<he;T++)z.set([m.r,m.g,m.b],T*3);return Z.setAttribute("color",new $e(z,3)),Z.deleteAttribute("uv"),Z.index?Z.toNonIndexed():Z},d=(Z,te,he,z,T,V,N,H=f)=>{let ce=new Mt(te-Z,z-he,V-T);ce.translate((Z+te)/2,(he+z)/2,(T+V)/2),H.push(v(ce,N))},b=new wt,P=new oe(0,1,0),g=(Z,te,he,z,T=6,V=he)=>{let N=new oe(...Z),H=new oe(...te).sub(N),ce=H.length(),Y=new Ze(V,he,ce,T,1);Y.applyQuaternion(b.setFromUnitVectors(P,H.normalize())),Y.translate((Z[0]+te[0])/2,(Z[1]+te[1])/2,(Z[2]+te[2])/2),f.push(v(Y,z))},U=(Z,te,he,z,T,V,N=Math.PI)=>{let H=document.createElement("canvas");H.width=512,H.height=Math.round(512*te/Z);let ce=H.getContext("2d");he(ce,H.width,H.height);let Y=new qt(H);Y.colorSpace=_t,Y.anisotropy=4;let ie=new Et({map:Y,roughness:.6});ie.onBeforeCompile=j=>e(j,t);let ee=new Oe(new vt(Z,te),ie);ee.rotation.y=N,ee.position.set(z,T,V),u.add(ee)},I=(Z,te,he,z,T,V)=>{Z.fillStyle=V,Z.font=`700 ${T}px Oswald`,Z.textAlign="center",Z.textBaseline="middle",Z.fillText(te,he,z)};try{await document.fonts.load("700 40px Oswald")}catch{}let p=[],y=(Z,te,he)=>p.push([Z,te,he]),M="#6f777b",S=33.6,L=[],G=[],O=[],re=[],C=[],q=["#d9b98a","#cfa27a","#e0cba4","#c98f6c","#d8c3b0","#c7b08e","#dcae80"],J=(Z,te,he,z,T,V,N,H)=>{let ce=new oe(...Z),Y=new oe(...te).sub(ce).cross(new oe(...he).sub(ce)).normalize();for(let[ie,ee]of[[Z,z],[te,T],[he,V]])L.push(...ie),G.push(...ee),O.push(N.r,N.g,N.b),re.push(H),C.push(Y.x,Y.y,Y.z)},k=(Z,te,he,z,T,V,N,H)=>{J(Z,te,he,[0,0],[T,0],[T,V],N,H),J(Z,he,z,[0,0],[T,V],[0,V],N,H)},K=(Z,te,he,z,T,V=0)=>{let N=new Xe(q[E()*q.length|0]).lerp(new Xe("#a39c92"),.35).multiplyScalar(.4+.2*E()),H=1+Math.floor(E()*90),ce=new Xe("#a65a3c").lerp(new Xe("#8a7566"),.35).multiplyScalar(.42+.25*E()),Y=Z+he,ie=te+z,ee=V+T;k([Y,V,te],[Z,V,te],[Z,ee,te],[Y,ee,te],he,T,N,H),k([Z,V,te],[Z,V,ie],[Z,ee,ie],[Z,ee,te],z,T,N,H),k([Y,V,ie],[Y,V,te],[Y,ee,te],[Y,ee,ie],z,T,N,H);let j=.5,le=1.1+z*.1,de=te+z/2;if(k([Y+j,ee-.1,te-j],[Z-j,ee-.1,te-j],[Z-j,ee+le,de],[Y+j,ee+le,de],he,1,ce,-H),k([Z-j,ee-.1,ie+j],[Y+j,ee-.1,ie+j],[Y+j,ee+le,de],[Z-j,ee+le,de],he,1,ce,-H),J([Z,ee,te],[Z,ee,ie],[Z,ee+le,de],[0,0],[0,0],[0,0],N,-.5),J([Y,ee,ie],[Y,ee,te],[Y,ee+le,de],[0,0],[0,0],[0,0],N,-.5),E()<.7){let _=new Xe("#b98d6e"),F=Z+he*(.2+.6*E());k([F+1.1,ee,de-.3],[F,ee,de-.3],[F,ee+le+1.1,de-.3],[F+1.1,ee+le+1.1,de-.3],1,1,_,-.5)}};for(let[Z,te,he,z]of[[66,0,11.5,1],[86,2,16,1],[112,6,17,1],[146,13,16,1.15],[186,22,15,1.3]]){let T=-Z*1.55;for(;T<Z*1.55;){let V=(8+E()*9)*z;E()>.06&&K(T,Z+E()*3,V-.05,12,he*(.72+.5*E()),te),T+=V}}let Q=new st;for(let[Z,te,he]of[["position",L,3],["uv",G,2],["color",O,3],["graine",re,1],["normal",C,3]])Q.setAttribute(Z,new $e(new Float32Array(te),he));let X=new Et({vertexColors:!0,roughness:.9});X.onBeforeCompile=Z=>{Z.vertexShader=Z.vertexShader.replace("#include <common>",`#include <common>
attribute float graine;varying float gS;varying vec2 uF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
gS=graine;uF=uv;`),Z.fragmentShader=Z.fragmentShader.replace("#include <common>",`#include <common>
varying float gS;varying vec2 uF;vec3 feu=vec3(0.);float hf(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float bo_(vec2 p,vec2 a,vec2 b,vec2 w){vec2 q=smoothstep(a-w,a+w,p)*smoothstep(b+w,b-w,p);return q.x*q.y;}`).replace("#include <color_fragment>",`#include <color_fragment>
if(gS>0.){float gS=floor(gS+.5);vec2 u=uF/vec2(2.55,3.05),c=floor(u),f=u-c,w=max(fwidth(u)*.6,vec2(.004));float h=hf(c+gS),rz=step(c.y,.5);vec3 b=diffuseColor.rgb;b*=.86+.14*hf(c*.0+gS)+.10*sin(uF.x*.7+gS)*sin(uF.y*.5);
vec3 vo=hf(vec2(gS,3.))<.5?vec3(.25,.31,.30):(hf(vec2(gS,5.))<.5?vec3(.16,.22,.17):vec3(.42,.38,.33));
float fe=bo_(f,vec2(.31,.14),vec2(.69,.80),w),vg=bo_(f,vec2(.13,.13),vec2(.30,.81),w)+bo_(f,vec2(.70,.13),vec2(.87,.81),w),ca=bo_(f,vec2(.27,.09),vec2(.73,.85),w),cl=step(.72,h);
vec3 e=mix(b,b*1.18,ca);e=mix(e,mix(vec3(.035,.045,.055),vo,cl),fe);e=mix(e,vo*.9,vg);float li=step(.60,h)*step(h,.72)*fe;feu=vec3(1.,.58,.24)*li*.55;
float bd=smoothstep(.06,.0,abs(f.y-.985))*.5;e*=1.-bd*.45;vec3 rc=mix(b*.72,vec3(.05,.05,.05),bo_(fract(uF/vec2(3.8,3.05)),vec2(.14,.02),vec2(.86,.78),w));diffuseColor.rgb=mix(e,rc,rz);}
else if(gS<-.6){diffuseColor.rgb*=.80+.20*sin(uF.x*9.)*smoothstep(1.,.2,fwidth(uF.x)*6.);}`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),e(Z,t),r(Z,46e3)};let $=new Oe(Q,X);l||u.add($);{let Z=[],te=[],z=j=>62*Math.exp(-Math.pow((j+70)/85,2))+36*Math.exp(-Math.pow((j-190)/120,2))+30*Math.exp(-Math.pow((j+330)/130,2))+5*Math.sin(j*.045)+2.6*Math.sin(j*.13+1)+14;for(let j=0;j<=120;j++){let le=-520+1040*j/120;Z.push(le,-2,232,le,z(le)*.55,262,le,z(le),310)}for(let j=0;j<120;j++)for(let le=0;le<2;le++){let de=j*3+le;te.push(de,de+1,de+3,de+3,de+1,de+4)}let T=new st;T.setAttribute("position",new $e(new Float32Array(Z),3)),T.setIndex(te),T.computeVertexNormals();let V=[];V.push(v(T,"#5d6147"));let N=(j,le,de,_,F,D,ue)=>d(j,le,de,_,F,D,ue,V),H=-70,ce=78;N(H-16,H+16,ce-8,ce+1,300,318,"#7d7263"),N(H-5,H+12,ce,ce+11,303,313,"#8f8474"),N(H-11,H-5,ce,ce+27,304,312,"#948977");let Y=new Ze(.6,3.1,5,10);Y.translate(H-8,ce+29.5,308),V.push(v(Y,"#c9b48c")),N(H-8.7,H-7.3,ce+32,ce+38,307.3,308.7,"#d9a441");let ie=new Wn(5.2,2);ie.scale(1,1.1,1),ie.translate(H+7,ce+11,308),V.push(v(ie,"#a9a79c"));let ee=new Et({vertexColors:!0,roughness:1,side:Xt});ee.onBeforeCompile=j=>{e(j,t),r(j,12e4)},u.add(new Oe(pt(V),ee))}if(i==="a"){if(!c){let te=new vt(420,32);te.rotateX(-Math.PI/2),te.translate(0,.012,50.2);let he=new Et({map:s,roughness:.9});he.onBeforeCompile=N=>{N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),N.fragmentShader=N.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,wP.xz*.55).rgb,K2=texture2D(map,wP.xz*.037+.3).rgb;float z=wP.z,x=wP.x,w=fwidth(z)+.01;vec3 c=vec3(.060,.058,.057)*(.55+.9*K.r)*(.6+.8*K2.r);float tro=smoothstep(39.,39.+w,z)*1.;
c=mix(vec3(.19,.165,.14)*(.5+K.r)*(.6+.8*K2.r),c,tro);c=mix(c,vec3(.20,.175,.15)*(.5+K.r),smoothstep(56.,56.+w,z));float li=smoothstep(.07+w,.07,abs(z-47.5))*step(.45,fract(x/6.))+smoothstep(.06+w,.06,abs(z-39.6))+smoothstep(.06+w,.06,abs(z-55.4));c=mix(c,vec3(.5,.47,.42),clamp(li,0.,1.)*(.35+.7*K2.r)*step(39.2,z));diffuseColor.rgb=c;`),e(N,t),r(N,6e4)};let z=new Oe(te,he);if(u.add(z),d(-210,210,0,.14,38.8,39.05,"#8d8479"),d(-210,210,0,.14,55.95,56.2,"#8d8479"),!o){let N=[-11.2,-3.6];for(let[Y,ie]of[[-80,N[0]-.3],[N[1]+.3,80]]){d(Y,ie,0,.42,S-.14,S+.14,"#67625a");let ee=Math.round((ie-Y)/2.6);for(let D=0;D<=ee;D++){let ue=Y+(ie-Y)*D/ee;g([ue,.3,S],[ue,2.9,S],.036,M,8),g([ue,2.9,S],[ue,3.25,S+.3],.024,M,5)}for(let D of[.5,1.7,2.86])g([Y,D,S],[ie,D,S],.018,M,5);for(let D of[.25,.6,.95])g([Y,2.9+.35*D,S+.3*D],[ie,2.9+.35*D,S+.3*D],.008,"#8d9397",4);let j=ie-Y,le=new vt(j,2.4),de=le.attributes.uv;for(let D=0;D<de.count;D++)de.setXY(D,de.getX(D)*j,de.getY(D)*2.4);le.translate(0,1.68,0),le.translate((Y+ie)/2,0,S);let _=new Et({color:"#8f989c",roughness:.5,transparent:!0,side:Xt,depthWrite:!1});_.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),D.fragmentShader=D.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <color_fragment>","vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.085,w=fwidth(k);vec2 d=abs(fract(k)-.5);vec2 l=smoothstep(.5-.05-w,vec2(.5-.05)+w*.4,d)*min(vec2(1.),.10/max(w,vec2(.10))*1.15);diffuseColor.a=clamp(max(l.x,l.y)+.0*l.x,0.,1.)*.95;"),e(D,t)};let F=new Oe(le,_);F.renderOrder=20,u.add(F)}for(let Y of N)d(Y-.3,Y+.3,0,3.1,S-.3,S+.3,"#6f675c"),d(Y-.37,Y+.37,3.1,3.24,S-.37,S+.37,"#7d7467");let H=N[0]+.35,ce=N[1]-.35;for(let Y of[.18,1.2,2.55])d(H,ce,Y-.05,Y+.05,S-.04,S+.04,"#2f4d5e");for(let Y of[H,(H+ce)/2,ce])d(Y-.05,Y+.05,.13,2.6,S-.04,S+.04,"#2f4d5e");for(let Y=H+.16;Y<ce;Y+=.16)g([Y,.2,S],[Y,2.55,S],.014,"#37596c",5);U(1.5,.9,(Y,ie,ee)=>{Y.fillStyle="#e7e2d4",Y.fillRect(0,0,ie,ee),Y.fillStyle="#8a2a1e",Y.fillRect(0,0,ie,ee*.34),I(Y,"QUAI 3",ie/2,ee*.18,80,"#f2ecdd"),I(Y,"ACC\xC8S R\xC9SERV\xC9",ie/2,ee*.55,64,"#23282c"),I(Y,"AUX DOCKERS",ie/2,ee*.82,64,"#23282c")},(H+ce)/2+1.9,1.75,S-.06)}let T=-1.6,V=36.2;d(T,T+2.8,0,.16,V,V+2.6,"#67625a"),d(T+.08,T+2.72,.16,1.05,V+.08,V+2.52,"#9c9686"),d(T+.08,T+2.72,2.25,2.55,V+.08,V+2.52,"#9c9686"),d(T-.2,T+3,2.55,2.68,V-.25,V+2.85,"#8a2a1e");for(let N of[T+.08,T+1.36,T+2.62])d(N,N+.1,1.05,2.25,V+.08,V+.18,"#9c9686");d(T+.14,T+2.66,1.05,2.25,V+.12,V+2.48,"#1a1d1f",h),g([-3.2,0,37],[-3.2,1.05,37],.11,"#c9921f",10);for(let N=0;N<9;N++)g([-3.2-N*.75,1,37],[-3.95-N*.75,1,37],.045,N%2?"#a52a1c":"#e9e4d8",8);g([-9.9,0,37],[-9.9,.95,37],.05,M);for(let[N,H]of[[-24,39.6],[-13,39.6],[4,39.6],[17,39.6],[30,39.6],[-34,55.2],[-6,55.2],[22,55.2]]){let ce=H<45?1:-1;g([N,0,H],[N,7.2,H],.085,"#3c4448",8,.05),g([N,7.1,H],[N,7.5,H+ce*1.5],.04,"#3c4448",6),d(N-.14,N+.14,7.42,7.54,H+ce*1.35,H+ce*2,"#3c4448"),y(N,7.38,H+ce*1.7)}}let Z=(te,he,z)=>{g([te,0,he],[te+.5,z*.72,he],.2,"#4b3a2c",7,.13);for(let T=0;T<4;T++){let V=T*1.57+E();g([te+.5,z*.68,he],[te+.5+Math.cos(V)*1.7,z*.9,he+Math.sin(V)*1.5],.07,"#4b3a2c",5,.04)}for(let T=0;T<34;T++){let V=.45+E()*.65,N=new Wn(V,1),H=N.attributes.position,ce=N.attributes.normal;for(let ee=0;ee<H.count;ee++){let j=Math.round(H.getX(ee)/V*9),le=Math.round(H.getY(ee)/V*9),de=Math.round(H.getZ(ee)/V*9),_=.72+.5*Math.abs(Math.sin(j*1.7+le*3.1+de*2.3+T)),F=Math.hypot(j,le,de)||1;H.setXYZ(ee,H.getX(ee)*_,H.getY(ee)*_*.55,H.getZ(ee)*_),ce.setXYZ(ee,j/F,le/F+.25,de/F)}let Y=E()*6.28,ie=Math.sqrt(E())*2.9;N.translate(te+.5+Math.cos(Y)*ie,z*.95+E()*.75-ie*.13,he+Math.sin(Y)*ie),f.push(v(N,["#2b361f","#38442a","#434c2c","#323c22"][E()*4|0]))}};a||(Z(-29,58.6,9),Z(-17.5,59,10.5),Z(8.5,58.7,9.6),Z(13.5,60,8.4),Z(29,58.8,10.2),Z(-44,59,9),Z(44,59,9.6))}else{let Z=ee=>new Promise((j,le)=>new Vt().load("quai/"+ee+".webp?v=1",de=>{de.colorSpace=Ft,de.wrapS=$t,de.anisotropy=4,j(de)},0,le)),[te,he]=await Promise.all([Z("mur"),Z("mur_r")]),z=160,T=4.6,V=[-11.4,-4.2],N=[];for(let[ee,j,le]of[[-80,V[0],0],[V[1],80,0],[V[0],V[1],3.55]]){let de=new vt(j-ee,T-le);de.rotateY(Math.PI);let _=de.attributes.uv;de.translate((ee+j)/2,(T+le)/2,S);for(let F=0;F<_.count;F++)_.setXY(F,(-de.attributes.position.getX(F)+80)/18,de.attributes.position.getY(F)/T);N.push(de)}let H=(ee,j,le,de)=>{let _=new Mt(j-ee,le,.3+S-de);_.translate((ee+j)/2,le/2,(de+S+.3)/2);let F=_.attributes.uv,D=_.attributes.position;for(let ue=0;ue<F.count;ue++)F.setXY(ue,(D.getX(ue)+D.getZ(ue)*.6+ee*2.7)/18,Math.min(.935,D.getY(ue)/T));N.push(_)};for(let ee=-77;ee<80;ee+=7.6){let j=ee+.6;j>V[0]-.9&&j<V[1]+.9||H(j-.32,j+.32,4.6,S-.22)}for(let ee of V)H(ee-.32,ee+.32,4.95,S-.26);let ce=new Et({map:te,normalMap:he,normalScale:new Pe(1,1),roughness:.92});ce.onBeforeCompile=ee=>{ee.uniforms.gra={value:s},ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),ee.fragmentShader=ee.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>","vec3 K=texture2D(map,vMapUv).rgb,K2=texture2D(gra,wP.xy*.9).rgb;float ba=smoothstep(1.27,1.25,wP.y);vec3 c=mix(vec3(.30,.245,.18),vec3(.165,.072,.045),K.b);c=mix(c,vec3(.215,.19,.155),ba);if(wP.y>4.36)c=vec3(.21,.195,.17);c*=(.38+1.24*K.g)*(.78+.44*K2.r);c=mix(c,vec3(.055,.048,.038),K.r*.85);c*=.72+.28*smoothstep(0.,.5,wP.y);diffuseColor.rgb=c;"),e(ee,t)};let Y=new Oe(pt(N),ce);u.add(Y),d(-80,80,4.6,4.74,S-.12,S+.5,"#6e6658");for(let ee=0;ee<18;ee++){let j=V[0]+.32+ee*(V[1]-V[0]-.64)/18,le=j+(V[1]-V[0]-.64)/18;d(j+.012,le-.012,.08,3.5,S+(ee%2?.1:.13),S+.2,"#2c5a63")}for(let ee of[.35,1.8,3.3])d(V[0]+.32,V[1]-.32,ee-.07,ee+.07,S+.03,S+.14,"#264d55");d((V[0]+V[1])/2-.04,(V[0]+V[1])/2+.04,.08,3.5,S,S+.14,"#1e3d44"),g([(V[0]+V[1])/2-.5,1.3,S-.02],[(V[0]+V[1])/2+.5,1.3,S-.02],.03,"#1b1d1f"),U(2.5,.8,(ee,j,le)=>{ee.fillStyle="#8a2a1e",ee.fillRect(0,0,j,le),I(ee,"QUAI 3",j/2,le*.53,120,"#f0e8d6")},(V[0]+V[1])/2,4.08,S-.03);for(let ee of[-16.5,-1.2,6.4,14,21.6]){g([ee,3.75,S],[ee,3.95,S-.55],.025,"#24282a");let j=new Ze(.06,.24,.2,14);j.translate(ee,3.86,S-.6),f.push(v(j,"#24404a")),y(ee,3.76,S-.6)}g([10.9,0,S-.09],[10.9,4.5,S-.09],.06,"#5d4a3a",8),g([-19,0,S-.09],[-19,4.5,S-.09],.06,"#5d4a3a",8);let ie=(ee,j,le)=>{for(let de=0;de<le;de++){let _=de*.15,F=(E()-.5)*.08;for(let D=0;D<6;D++)d(ee+F+D*.205,ee+F+D*.205+.15,_+.12,_+.145,j,j+.8,"#8a6a45");for(let D of[0,.36,.7])d(ee+F,ee+F+1.18,_+.02,_+.12,j+D,j+D+.09,"#6f5435")}};ie(2.2,32.55,7),ie(3.6,32.5,4)}let se=n.clone();se.onBeforeCompile=n.onBeforeCompile;let B=new Oe(pt(f.length?f:[v(new Mt(.01,.01,.01),"#000")]),se);if(B.castShadow=B.receiveShadow=!0,u.add(B),h.length){let Z=new Et({color:"#0c1114",roughness:.12,emissive:"#ffb060",emissiveIntensity:.05});Z.onBeforeCompile=te=>e(te,t),u.add(new Oe(pt(h),Z))}if(p.length){let Z=p.map(([te,he,z])=>{let T=new Wn(i==="a"?.16:.1,1);return T.scale(1,.45,1),T.translate(te,he,z),v((T.index,T),"#ffffff")});u.add(new Oe(pt(Z),new Ot({color:new Xe(6,3.6,1.5)})))}return u.children.forEach(Z=>{Z.material.isMeshStandardMaterial&&Z!==$&&(Z.receiveShadow=!0)}),$.renderOrder=2,u}var ut=33.6,Nn=[-11.2,-3.6];async function Md({leger:i,cube:e,usure:t,grain:n}){let r=new ft,s=[],o=[],c=new Xe,a=5,l=()=>(a=a*16807%2147483647)/2147483647,u=(k,K,Q=0)=>{let X=k.attributes.position.count,$=new Float32Array(X*4);c.set(K);for(let se=0;se<X;se++)$.set([c.r,c.g,c.b,Q],se*4);return k.setAttribute("peint",new $e($,4)),k.deleteAttribute("uv"),k.index?k.toNonIndexed():k},f=(k,K,Q,X,$,se,B,Z=0)=>{let te=new Mt(K-k,X-Q,se-$);te.translate((k+K)/2,(Q+X)/2,($+se)/2),s.push(u(te,B,Z))},h=new wt,m=new oe(0,1,0),x=(k,K,Q,X,$=6,se=0)=>{let B=new oe(...k),Z=new oe(...K).sub(B),te=Z.length(),he=new Ze(Q,Q,te,$,1);he.applyQuaternion(h.setFromUnitVectors(m,Z.normalize())),he.translate((k[0]+K[0])/2,(k[1]+K[1])/2,(k[2]+K[2])/2),s.push(u(he,X,se))},E=k=>new Promise((K,Q)=>new Vt().load("quai/"+k+".webp?v=1",X=>{X.colorSpace=Ft,X.wrapS=$t,X.anisotropy=4,K(X)},0,Q)),[v,d]=await Promise.all([E("mur"),E("mur_r")]),b=(k,K,Q,X,$,se,B,Z=0,te=.018)=>{let he=K-k,z=X-Q,T=se-$,V=[],N=[],H=[],ce=(le,de,_,F,D,ue,R)=>{let fe=V.length/3;for(let[ye,Me]of[[0,0],[1,0],[1,1],[0,1]])V.push(le[0]+de[0]*F*ye+_[0]*D*Me,le[1]+de[1]*F*ye+_[1]*D*Me,le[2]+de[2]*F*ye+_[2]*D*Me),N.push(ue+F*ye/18,R+D*Me/4.6);H.push(fe,fe+1,fe+2,fe,fe+2,fe+3)},Y=Z*.42/4.6+5e-4,ie=te;ce([K-ie,Q,$],[-1,0,0],[0,1,0],he-2*ie,z-ie,B,Y),ce([k+ie,Q,se],[1,0,0],[0,1,0],he-2*ie,z-ie,B+.21,Y),ce([k,Q,$+ie],[0,0,1],[0,1,0],T-2*ie,z-ie,B+.37,Y),ce([K,Q,se-ie],[0,0,-1],[0,1,0],T-2*ie,z-ie,B+.55,Y),ce([K-ie,X,$+ie],[-1,0,0],[0,0,1],he-2*ie,T-2*ie,B+.1,Y+.006);let ee=(le,de,_,F)=>{let D=V.length/3;for(let ue of[le,de,_,F])V.push(...ue),N.push(B+(ue[0]+ue[2])/18,Y+Math.min(.08,(ue[1]-Q)/4.6));H.push(D,D+1,D+2,D,D+2,D+3)};ee([K-ie,X-ie,$],[k+ie,X-ie,$],[k+ie,X,$+ie],[K-ie,X,$+ie]),ee([k+ie,Q,$],[k,Q,$+ie],[k,X-ie,$+ie],[k+ie,X-ie,$]),ee([K,Q,$+ie],[K-ie,Q,$],[K-ie,X-ie,$],[K,X-ie,$+ie]),ee([k,X-ie,se-ie],[k,X-ie,$+ie],[k+ie,X,$+ie],[k+ie,X,se-ie]),ee([K,X-ie,$+ie],[K,X-ie,se-ie],[K-ie,X,se-ie],[K-ie,X,$+ie]);let j=new st;j.setAttribute("position",new $e(new Float32Array(V),3)),j.setAttribute("uv",new $e(new Float32Array(N),2)),j.setIndex(H),j.computeVertexNormals(),o.push(j)},P=new Et({map:v,normalMap:d,normalScale:new Pe(1.2,1.2),side:Xt,roughness:.94});P.onBeforeCompile=k=>{k.uniforms.gra={value:n},k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;uniform sampler2D gra;`).replace("#include <map_fragment>",`vec3 K=texture2D(map,vMapUv).rgb;vec2 g=vec2(wP.x+wP.z*.7,wP.y+wP.z*.3);vec3 A=texture2D(gra,g*1.4).rgb,B=texture2D(gra,g*.21+.3).rgb;vec3 c=mix(vec3(.165,.150,.128),vec3(.125,.118,.108),B.r);c*=(.30+1.4*K.g)*(.55+.9*A.r);
float bas=smoothstep(.55,.0,wP.y+.25*(B.r-.5)),hau=smoothstep(.15,.75,B.g*.5+A.r*.5);c=mix(c,c*vec3(.34,.33,.27),bas*.85);c=mix(c,vec3(.050,.056,.026)*(.5+A.r),bas*smoothstep(.45,.7,B.r)*.7);c=mix(c,c*.55,K.r*.5);diffuseColor.rgb=c;`),i(k,e)};let g=[[Nn[0]-.62,Nn[0]],[Nn[1],Nn[1]+.62]];g.forEach(([k,K],Q)=>{f(k+.02,K-.02,.3,3.2,ut-.292,ut+.292,"#2e2a24"),b(k-.06,K+.06,0,.34,ut-.38,ut+.38,.11+Q*.3,0,.03);{let X=Q?[.44,.36,.41,.35,.45,.38,.41]:[.38,.45,.36,.43,.37,.44,.37],$=.34;X.forEach((se,B)=>{let Z=()=>l()*.018;b(k+Z(),K-Z(),$,$+se-.004-l()*.006,ut-.31+Z(),ut+.31-Z(),.07+B*.173+Q*.41,B%3,.012+l()*.022),$+=se})}b(k-.09,K+.09,3.14,3.27,ut-.41,ut+.41,.5+Q*.2,1,.03),b(k+.03,K-.03,3.27,3.36,ut-.28,ut+.28,.8+Q*.1,2,.04)});let U=[[-46,g[0][0]],[g[1][1],46]];for(let[k,K]of U){f(k,K,.02,.45,ut-.13,ut+.13,"#2e2a24");let Q=Math.round((K-k)/1.5);for(let $=0;$<Q;$++){let se=k+(K-k)*$/Q;b(se+.003,se+(K-k)/Q-.003,0,.36,ut-.15+(l()-.5)*.008,ut+.15,l()*4,l()*3|0,.014)}let X=Math.round((K-k)/1.1);for(let $=0;$<X;$++){let se=k+(K-k)*$/X;b(se+.003,se+(K-k)/X-.003,.36,.47,ut-.2+(l()-.5)*.008,ut+.2,l()*4,l()*3|0,.022)}}let I=new Oe(pt(o),P);r.add(I);let p="#59626a",y="#043650",M="#14181a",S=(k,K)=>{let Q=new vt(K-k,2.42,Math.ceil((K-k)/.65),4),X=Q.attributes.position,$=Q.attributes.uv,se=K-k;for(let B=0;B<X.count;B++){let Z=X.getX(B)+(k+K)/2,te=X.getY(B)+1.7,he=Z*1.31%1,z=Math.sin(Math.PI*(te-.49)/2.42)*(.035+.03*Math.sin(Z*.83)+.02*Math.sin(Z*2.1));$.setXY(B,Z,te+.012*Math.sin(Z*1.3)),X.setXYZ(B,Z,te,ut+z)}return Q.computeVertexNormals(),Q},L=[];for(let[k,K]of U){let Q=Math.round((K-k)/2.6),X=(K-k-.1)/Q;for(let $=0;$<=Q;$++){let se=k+.05+X*$,B=(l()-.5)*.02;x([se,.44,ut-.02],[se+B,2.93,ut-.02],.032,p,10),x([se+B,2.92,ut-.02],[se+B,3.28,ut-.3],.02,p,8);let Z=new zt(.034,10,6);Z.translate(se+B,2.935,ut-.02),s.push(u(Z,p)),f(se-.07,se+.07,.47,.485,ut-.1,ut+.08,p);for(let te of[.62,1.15,1.7,2.25,2.8])f(se-.037,se+.037,te-.012,te+.012,ut-.057,ut+.02,"#747d84");$%4===2&&x([se,2.5,ut],[se+1.05,.5,ut+.02],.02,p,8)}for(let $ of[.56,1.7,2.86])x([k,$,ut+.012],[K,$,ut+.012],.0065,"#7c858b",5);for(let $ of[.18,.58,.98]){let se=2.92+.36*$,B=ut-.02-.28*$;for(let Z=0;Z<Q;Z++){let te=k+.05+X*Z;for(let he=0;he<4;he++){let z=T=>-.2*T*(1-T);x([te+X*he/4,se+z(he/4),B],[te+X*(he+1)/4,se+z((he+1)/4),B],.0045,"#6a7076",4)}if(Math.abs(te)<24)for(let he=0;he<12;he++){let z=(he+.5)/12,T=te+X*z,V=se-.05*4*z*(1-z);x([T-.018,V-.022,B],[T+.018,V+.022,B],.0028,"#6a7076",3),x([T+.016,V-.018,B-.014],[T-.016,V+.018,B+.014],.0028,"#6a7076",3)}}}L.push(S(k+.02,K-.02))}let G=new Et({color:"#656e75",roughness:.5,transparent:!0,side:Xt,depthWrite:!1});G.onBeforeCompile=k=>{k.uniforms.usu={value:t},k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uG=uv;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uG;uniform sampler2D usu;`).replace("#include <color_fragment>",`// fil losange de 5 cm : deux brins qui passent l'un sur l'autre ; au loin il devient un simple voile
vec2 k=vec2(uG.x+uG.y,uG.x-uG.y)/.0735,w=max(fwidth(k),vec2(1e-4));vec2 c=abs(fract(k)-.5);float e=.040;vec2 l=clamp((e-(.5-c))/w+.5,0.,1.)*min(vec2(1.),1.);vec2 loin=vec2(2.*e);l=mix(l,loin,smoothstep(.30,.75,w));float a=1.-(1.-l.x)*(1.-l.y);if(a<.01)discard;
vec3 R=texture2D(usu,uG*vec2(.05,.16)).rgb;vec2 s=(fract(k)-.5);float cr=clamp(1.-(.5-max(c.x,c.y))/e,0.,1.);diffuseColor.rgb*=mix(1.,.45+.9*cr,1.-smoothstep(.2,.5,w.x));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.105,.045,.020),clamp(R.r*1.1+smoothstep(.95,.55,uG.y)*.5*R.g,0.,1.));diffuseColor.a=a;`),i(k,e)};let O=new Oe(pt(L),G);O.renderOrder=20,r.add(O);{let k=Nn[0]+.06,K=Nn[1]-.06,Q=ut-.02,X=.16,$=2.72;f(k-7,K,0,.022,Q-.03,Q+.03,"#3a3330"),f(k,K,X,X+.14,Q-.05,Q+.05,y,1),f(k,K,$-.08,$,Q-.04,Q+.04,y,1),f(k,K,1.18,1.24,Q-.03,Q+.03,y,1);for(let B of[k,k+(K-k)/3,k+(K-k)*2/3,K-.08])f(B,B+.08,X+.14,$-.08,Q-.04,Q+.04,y,1);let se=Math.round((K-k)/.125);for(let B=1;B<se;B++){let Z=k+.04+(K-k-.08)*B/se;f(Z-.011,Z+.011,X+.14,$+.17,Q-.011,Q+.011,y,1);let te=new Ze(.001,.0165,.08,4);te.rotateY(Math.PI/4),te.translate(Z,$+.21,Q),s.push(u(te,y,1))}for(let B=0;B<3;B++){let Z=k+(K-k)*B/3+.08,te=k+(K-k)*(B+1)/3;x([Z,X+.14,Q+.035],[te,1.18,Q+.035],.014,y,6,1)}for(let B of[k+.9,K-.9]){let Z=new Ze(.085,.085,.05,20);Z.rotateX(Math.PI/2),Z.translate(B,.105,Q),s.push(u(Z,M)),f(B-.13,B+.13,.13,.2,Q-.045,Q+.045,y,1)}f(K-.3,K-.06,1.02,1.4,Q-.07,Q+.07,"#20282c",1),x([K-.2,1.28,Q-.07],[K-.2,1.28,Q-.13],.011,"#8a8f92",8),x([K-.2,1.28,Q-.125],[K-.33,1.28,Q-.125],.011,"#8a8f92",8);for(let B of[2.45])f(Nn[1]-.02,Nn[1]+0,B-.2,B+.2,Q-.1,Q+.1,p);for(let[B,Z]of g){let te=(B+Z)/2;x([te,2.62,ut-.31],[te,2.62,ut-.47],.016,M,8),f(te-.03,te+.03,2.54,2.7,ut-.325,ut-.305,M);let he=new Ze(.03,.15,.11,18);he.translate(te,2.66,ut-.5),s.push(u(he,M))}}let re=new Et({roughness:.5});re.onBeforeCompile=k=>{k.uniforms.usu={value:t},k.uniforms.gra={value:n},k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>",`vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,B=texture2D(gra,u*.43+.2).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.8+.4*A.r);
float ec=smoothstep(.60,.66,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y)),ha=smoothstep(.53,.60,C.r*.62+B.r*.28+A.r*.10+R.r*.35+.10*smoothstep(.7,.1,wP.y));vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r)*(.7+.6*B.g);c=mix(c,c*1.5+.03,(ha-ec)*vC.a*.8);float r=mix(smoothstep(.35,.9,R.r+.35*smoothstep(.8,.1,wP.y)*A.r)*.75,ec,vC.a);c=mix(c,ro,r);rgM=mix(mix(.48,.85,vC.a)+.2*(A.r-.5),.93,r);diffuseColor.rgb=c;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(k,e)};let C=new Oe(pt(s),re);r.add(C);try{await document.fonts.load("700 40px Oswald")}catch{}let q=(k,K,Q,X,$,se)=>{let B=document.createElement("canvas");B.width=640,B.height=Math.round(640*K/k);let Z=B.getContext("2d"),te=B.width,he=B.height;se(Z,te,he);let z=3,T=()=>(z=z*16807%2147483647)/2147483647;for(let ce=0;ce<46;ce++){let Y=T()*te,ie=20+T()*he*.5,ee=Z.createLinearGradient(0,0,0,ie);ee.addColorStop(0,`rgba(60,38,22,${.05+.14*T()})`),ee.addColorStop(1,"rgba(60,38,22,0)"),Z.save(),Z.translate(Y,T()<.6?0:T()*he*.6),Z.fillStyle=ee,Z.fillRect(0,0,1+T()*5,ie),Z.restore()}for(let[ce,Y]of[[22,22],[te-22,22],[22,he-22],[te-22,he-22]]){let ie=Z.createRadialGradient(ce,Y+4,3,ce,Y+6,26);ie.addColorStop(0,"rgba(74,30,12,.95)"),ie.addColorStop(1,"rgba(74,30,12,0)"),Z.fillStyle=ie,Z.fillRect(ce-28,Y-22,56,60),Z.fillStyle="#4a4f52",Z.beginPath(),Z.arc(ce,Y,8,0,7),Z.fill()}for(let ce=0;ce<9;ce++){let Y=T()<.5?T()*14:te-T()*14,ie=T()*he;Z.fillStyle="#3b2115",Z.beginPath(),Z.ellipse(Y,ie,3+T()*9,2+T()*7,T()*3,0,7),Z.fill()}let V=new qt(B);V.colorSpace=_t,V.anisotropy=8;let N=new Et({map:V,color:"#8c8c8c",roughness:.8});N.onBeforeCompile=ce=>i(ce,e);let H=new Oe(new vt(k,K),N);H.rotation.y=Math.PI,H.position.set(Q,X,$),H.receiveShadow=!0,r.add(H)},J=(k,K,Q,X,$,se,B=2)=>{k.fillStyle=se,k.font=`700 ${$}px Oswald`,k.letterSpacing=B+"px",k.textAlign="center",k.textBaseline="middle",k.fillText(K,Q+B/2,X)};q(1.35,.9,(Nn[0]+Nn[1])/2,1.82,ut-.075,(k,K,Q)=>{k.fillStyle="#d9d3c2",k.fillRect(0,0,K,Q),k.fillStyle="#7c2018",k.fillRect(0,0,K,Q*.4),k.strokeStyle="#22282c",k.lineWidth=7,k.strokeRect(9,9,K-18,Q-18),J(k,"QUAI 3",K/2,Q*.22,128,"#ece5d3",6),J(k,"ACC\xC8S R\xC9SERV\xC9",K/2,Q*.56,70,"#22282c",3),J(k,"AUX DOCKERS",K/2,Q*.79,70,"#22282c",3)}),q(.46,.46,g[1][0]+.31,1.72,ut-.322,(k,K,Q)=>{k.fillStyle="#b7862a",k.fillRect(0,0,K,Q),k.strokeStyle="#1c1e1f",k.lineWidth=18,k.strokeRect(20,20,K-40,Q-40),J(k,"DANGER",K/2,Q*.27,128,"#1c1e1f",4),J(k,"ENGINS EN",K/2,Q*.55,92,"#1c1e1f",3),J(k,"MAN\u0152UVRE",K/2,Q*.76,92,"#1c1e1f",3)});{let k=g.map(([K,Q])=>{let X=new zt(.052,12,8);return X.translate((K+Q)/2,2.575,ut-.5),X});r.add(new Oe(pt(k),new Ot({color:new Xe(7,4.2,1.8)})))}{let k=new vt(92,.9);k.rotateX(-Math.PI/2),k.translate(0,.012,ut-.42);let K=new Ot({color:"#0c0906",transparent:!0,depthWrite:!1});K.onBeforeCompile=X=>{X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),X.fragmentShader=X.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <color_fragment>",`float d=${(ut-.15).toFixed(2)}-wP.z;diffuseColor.a=.62*exp(-max(d,0.)*7.)*mix(1.,.25,step(${Nn[0].toFixed(2)},wP.x)*step(wP.x,${Nn[1].toFixed(2)}));`)};let Q=new Oe(k,K);Q.renderOrder=12,r.add(Q)}return I.castShadow=I.receiveShadow=C.castShadow=C.receiveShadow=O.receiveShadow=!0,r}var Lc=[[-45.5,1],[-29.5,1],[-13.5,1],[2.5,1],[18.5,1],[34.5,1],[-37.5,-1],[-21.5,-1],[-5.5,-1],[10.5,-1],[26.5,-1],[42.5,-1]],Dc=33.75,vv=38.9,si=39.2,ss=55.4,Nc=6.9,bd=i=>i>0?38.35:56.15,Sd=1.75;async function wd({leger:i,cube:e,brume:t,usure:n,grain:r}){let s=new ft,o=[],c=[],a=new Xe,l=17,u=()=>(l=l*16807%2147483647)/2147483647,f=(C,q,J=0)=>{let k=C.attributes.position.count,K=new Float32Array(k*4);a.set(q);for(let Q=0;Q<k;Q++)K.set([a.r,a.g,a.b,J],Q*4);return C.setAttribute("peint",new $e(K,4)),C.deleteAttribute("uv"),C.index?C.toNonIndexed():C},h=(C,q,J,k,K,Q,X,$=0,se=o)=>{let B=new Mt(q-C,k-J,Q-K);B.translate((C+q)/2,(J+k)/2,(K+Q)/2),se.push(f(B,X,$))},m=new wt,x=new oe(0,1,0),E=(C,q,J,k,K=8,Q=0,X=J)=>{let $=new oe(...C),se=new oe(...q).sub($),B=se.length(),Z=new Ze(X,J,B,K,1);Z.applyQuaternion(m.setFromUnitVectors(x,se.normalize())),Z.translate((C[0]+q[0])/2,(C[1]+q[1])/2,(C[2]+q[2])/2),o.push(f(Z,k,Q))},v=await new Promise((C,q)=>new Vt().load("quai/route.webp?v=1",J=>{J.colorSpace=Ft,J.wrapS=J.wrapT=$t,J.anisotropy=4,C(J)},0,q)),d=new vt(900,110);d.rotateX(-Math.PI/2),d.translate(0,0,Dc+55);let b=new Et({map:r,roughness:.9});b.onBeforeCompile=C=>{C.uniforms.rou={value:v},C.uniforms.lam={value:Lc.map(([q,J])=>new Pe(q,bd(J)+J*Sd))},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
wP=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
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
c=mix(t,c,ro);rgS=mix(.93,rg,ro);vec2 n=(A.gb-.5)*mix(.9,1.5,ro)*pr;n.y+=0.;nS=normalize(vec3(n.y,1.,n.x));diffuseColor.rgb=c;vec3 lu=vec3(0.);for(int i=0;i<${Lc.length};i++){vec2 k=wP.xz-lam[i];float r2=dot(k,k);if(r2<90.)lu+=vec3(1.,.55,.22)*pow(${(Nc*Nc).toFixed(1)}/(r2+${(Nc*Nc).toFixed(1)}),2.)*(1.-r2/90.);}`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rgS;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nS,0.)).xyz);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=diffuseColor.rgb*lu*1.1;"),i(C,e),t(C,6e4)};let P=new Oe(d,b);s.add(P);let g="#4f4a42",U=(C,q)=>{for(let J=-90;J<90;J+=1){let k=C<45&&J>-12&&J<-3,K=k?.035:.15;if(Math.abs(J)>46&&J%2)continue;let Q=Math.abs(J)>46?2:1;h(J+.004,J+Q-.004,-.02,K+(u()-.5)*.008,C+(u()-.5)*.012,q,a.set(g).multiplyScalar(.8+.4*u()).getStyle())}};U(vv,si),U(ss,ss+.3);let I=(C,q,J)=>{let k=new Ze(J,J,.012,28);k.translate(C,.004,q),o.push(f(k,"#1b1c1d"));let K=new Ze(J*.82,J*.82,.004,28);K.translate(C,.012,q),o.push(f(K,"#2c2e2f"));for(let Q=-3;Q<4;Q++)h(C-J*.72,C+J*.72,.012,.018,q+Q*J*.2-.012,q+Q*J*.2+.012,"#1a1b1c")};I(-1.4,43.2,.36),I(12.2,50.8,.36),I(-17,45,.36);for(let C of[-2.2,15.5,-20.5]){h(C,C+.75,0,.01,si+.02,si+.4,"#151617");for(let q=0;q<9;q++)h(C+.04+q*.08,C+.065+q*.08,.008,.02,si+.05,si+.37,"#2e3031")}let p="#1d3a36",y=[],M=[];Lc.forEach(([C,q])=>{let J=bd(q),k=0;E([C,k,J],[C,k+.14,J],.17,p,14,1,.15),E([C,.14,J],[C,1.1,J],.105,p,14,1,.098),E([C,1.1,J],[C,1.16,J],.115,p,14,1,.1),E([C,1.16,J],[C,6.2,J],.078,p,12,1,.05);for(let Z of[2.9,6.1])E([C,Z,J],[C,Z+.05,J],.082,p,12,1);h(C-.055,C+.055,.42,.78,J-.108*q-.012,J-.108*q+.012,"#16302c",1);let K=new Ln([[0,6.15],[.02,6.75],[.28,7.22],[.85,7.38],[1.45,7.28]].map(([Z,te])=>new oe(C,te,J+q*Z))),Q=new vi(K,18,.036,8);o.push(f(Q,p,1)),E([C,6.45,J+q*.03],[C,7.24,J+q*.62],.014,p,6,1);let X=J+q*Sd,$=new Ze(.07,.23,.2,18);$.scale(.9,1,1.35),$.translate(C,7.24,X),o.push(f($,p,1));let se=new Ze(.24,.24,.03,18);se.scale(.9,1,1.35),se.translate(C,7.13,X),o.push(f(se,"#12211f",1));let B=new zt(.17,16,8);B.scale(.9,.42,1.35),B.translate(C,7.11,X),M.push(B),y.push([C,7.08,X])});{let K="#625c4d",Q="#0a3a52";h(-1.9-.12,.9+.12,0,.13,35-.12,37.3+.12,"#57524a"),h(-1.9,.9,.13,1.02,35,37.3,K,1),h(-1.9-.02,.9+.02,1,1.06,35-.03,37.3+.03,"#6e6858",1),h(-1.9-.015,.9+.015,.13,.36,35-.015,37.3+.015,Q,1);for(let $ of[-1.9,(-1.9+.9)/2-.035,.9-.07])for(let se of[35,37.3-.07])h($,$+.07,1.06,2.3,se,se+.07,K,1);for(let $ of[-1.9,.9-.07])h($,$+.07,1.06,2.3,(35+37.3)/2-.035,(35+37.3)/2+.035,K,1);h(-1.9,.9,2.22,2.42,35,37.3,K,1),h(-1.9-.32,.9+.32,2.42,2.5,35-.34,37.3+.3,Q,1),h(-1.9-.26,.9+.26,2.5,2.56,35-.28,37.3+.24,"#4b4a45");for(let $=0;$<14;$++)h(-1.9-.25+$*.245,-1.9-.2+$*.245,2.56,2.585,35-.28,37.3+.24,"#55534d");E([.9+.03,2.42,35-.04],[.9+.03,.15,35-.04],.028,"#4d5558"),h(-1.9+.35,-1.9+1,2.58,2.9,37.3-.9,37.3-.35,"#77776f"),h(-1.9+.02,.9-.02,1.03,2.24,37.3-.06,37.3-.04,"#6b6350"),h(-1.9+.08,.9-.08,1,1.05,35+.1,35+.62,"#4a3524"),h(-1.9+.5,-1.9+.92,1.05,1.36,35+.3,35+.34,"#15181a"),h(-1.9+.68,-1.9+.74,1.05,1.1,35+.28,35+.4,"#15181a"),h(.9-1,.9-.45,1.35,1.95,37.3-.075,37.3-.06,"#a8a08a"),h(-1.9+1.4,-1.9+1.85,1.02,1.62,35+1.3,35+1.36,"#3a2018");for(let[$,se,B,Z]of[[-1.9+.07,.9-.07,35+.03,35+.036],[-1.9+.07,.9-.07,37.3-.036,37.3-.03]])h($,se,1.06,2.22,B,Z,"#ffffff",0,c);for(let $ of[-1.9+.03,.9-.036])h($,$+.006,1.06,2.22,35+.07,37.3-.07,"#ffffff",0,c);let X=new zt(.07,10,6);X.scale(1.6,.5,1),X.translate((-1.9+.9)/2,2.18,(35+37.3)/2),M.push(X)}{h(-2.75-.19,-2.75+.19,0,.05,37.9-.19,37.9+.19,"#2b2e30"),h(-2.75-.15,-2.75+.15,.05,1.02,37.9-.13,37.9+.13,"#a3640e",1),h(-2.75-.17,-2.75+.17,1.02,1.06,37.9-.15,37.9+.15,"#1f2223"),h(-2.75-.11,-2.75+.11,.62,.8,37.9-.136,37.9-.13,"#1f2223"),h(-2.75-.06,-2.75+.62,.84,1,37.9-.21,37.9-.15,"#1f2223",1),h(-2.75+.42,-2.75+.78,.78,1.06,37.9-.24,37.9-.12,"#33383b",1);for(let k=0;k<16;k++)h(-2.75-.1-(k+1)*.5,-2.75-.1-k*.5,.87,.97,37.9-.2,37.9-.16,k%2?"#a39f92":"#7d160d",1);let J=-2.75-8.2;E([J,0,37.9-.18],[J,.84,37.9-.18],.03,"#2b2e30");for(let k of[1,-1])E([J,.84,37.9-.18],[J,1,37.9-.18+k*.07],.014,"#2b2e30")}for(let C=-26;C<27;C+=1.9){if(C>-13&&C<-2.2||Math.abs(C-2.5)<.8||Math.abs(C+13.5)<.8||Math.abs(C-18.5)<.8)continue;E([C,0,38.62],[C,.86,38.62],.04,"#14191b",10,1),E([C,.86,38.62],[C,.9,38.62],.052,"#14191b",10,1);let q=new zt(.05,10,6);q.translate(C,.92,38.62),o.push(f(q,"#14191b",1)),E([C,.7,38.62],[C,.745,38.62],.042,"#8f8b80",10)}let S=new Et({roughness:.5});S.onBeforeCompile=C=>{C.uniforms.usu={value:n},C.uniforms.gra={value:r},C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;wP=position;`),C.fragmentShader=C.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP;uniform sampler2D usu,gra;float rgM;`).replace("#include <color_fragment>","vec2 u=vec2(wP.x+wP.z,wP.y);vec3 R=texture2D(usu,u*vec2(.061,.19)+.13).rgb,A=texture2D(gra,u*1.9).rgb,C=texture2D(gra,u*.085+.6).rgb;vec3 c=vC.rgb*(.62+.76*R.g)*(.72+.56*A.r);float e=C.r*.66+A.r*.16+R.r*.3+.12*smoothstep(.9,.05,wP.y),ec=smoothstep(.70,.75,e)*vC.a;vec3 ro=mix(vec3(.115,.042,.016),vec3(.045,.019,.011),A.r);c=mix(c,ro,ec);c*=mix(.62,1.,smoothstep(0.,.35,wP.y));rgM=mix(mix(.85,.62,vC.a),.93,ec);diffuseColor.rgb=c;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgM;"),i(C,e),t(C,6e4)};let L=new Oe(pt(o),S);s.add(L);let G=new Et({color:"#05090b",roughness:.06,transparent:!0,opacity:.34,depthWrite:!1});G.onBeforeCompile=C=>i(C,e);let O=new Oe(pt(c),G);O.renderOrder=15,s.add(O);let re=C=>pt(C.map(q=>(q=q.index?q.toNonIndexed():q,q.deleteAttribute("uv"),q)));s.add(new Oe(re(M),new Ot({color:new Xe(7,4.1,1.7)})));{let C=y.map(([k,K,Q])=>{let X=new vt(2.6,2.6);return X.rotateY(Math.PI),X.translate(k,K,Q-.25),X}),q=new Ot({color:new Xe(1,.5,.18),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1});q.onBeforeCompile=k=>{k.vertexShader=k.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),k.fragmentShader=k.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=.34*pow(1.-r,2.6)+.25*exp(-r*r*90.);")};let J=new Oe(pt(C),q);J.renderOrder=16,s.add(J)}return P.receiveShadow=L.receiveShadow=L.castShadow=!0,s}var os=[[-45,59.4,0,1.02,.4],[-30.4,59.2,1,.94,2.1],[-15.6,59.5,2,1.06,.2],[1.6,59.2,0,.9,3.5],[16.8,59.5,1,1.04,5.2],[32.6,59.3,2,.96,2.6],[46,59.4,0,1,1.3]];async function Ad({mat:i,leger:e,cube:t,brume:n,grain:r,temps:s}){let o=new ft,c=(g,U)=>new Promise((I,p)=>new Vt().load("quai/"+g+".webp?v=2",y=>{y.colorSpace=_t,U&&(y.wrapS=y.wrapT=nn),y.anisotropy=U?2:1,I(y)},0,p)),[a,l]=await Promise.all([c("aiguilles"),c("ecorce",1)]),u=new Lt({map:l});u.onBeforeCompile=g=>{i(g,t),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;varying float oM;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb*=vec3(.40,.42,.43)*oM;`),n(g,6e4)};let f=new Lt({map:a,alphaTest:.36,side:2});f.alphaToCoverage=!0,f.onBeforeCompile=g=>{i(g,t),g.uniforms.tps=s,g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
attribute float om;uniform float tps;varying float oM;varying vec3 nF;`).replace("#include <begin_vertex>",`#include <begin_vertex>
oM=om;vec3 imo=(instanceMatrix*vec4(position,1.)).xyz;float ph=imo.x*.35+imo.z*.5;transformed.x+=(sin(tps*.8+ph)*.05+sin(tps*2.1+ph*3.1)*.016)*smoothstep(4.,10.,position.y);transformed.y+=sin(tps*1.5+ph*2.3)*.018;`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
varying float oM;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <map_fragment>","vec4 K=texture2D(map,vMapUv);vec2 tz=vMapUv*512.;float ni=max(0.,.5*log2(max(dot(dFdx(tz),dFdx(tz)),dot(dFdy(tz),dFdy(tz)))));diffuseColor.a=K.a*(1.+ni*.10);diffuseColor.rgb=K.rgb*vec3(.36,.56,.44)*mix(.22,1.05,oM*oM);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=K.rgb*vec3(.14,.17,.05)*oM*oM*.20;"),n(g,6e4)};let h=29,m=()=>(h=h*16807%2147483647)/2147483647,x=()=>m()*2-1,E=(g,U,I,p,y=1,M=.7)=>{let S=new Ln(g.map(X=>new oe(...X))),L=Math.max(4,g.length*3),G=U>.12?11:6,O=[],re=[],C=[],q=[],J=[],k=S.computeFrenetFrames(L,!1),K=S.getLength();for(let X=0;X<=L;X++){let $=X/L,se=S.getPointAt($),B=(U+(I-U)*Math.pow($,.8))*(1+(U>.2?.75*Math.exp(-$*16):0));for(let Z=0;Z<=G;Z++){let te=Z/G*6.2832,he=k.normals[X].clone().multiplyScalar(Math.cos(te)).addScaledVector(k.binormals[X],Math.sin(te)),z=U>.15?1+.05*Math.sin(te*3+$*9)+.04*Math.sin(te*5-$*13):1;O.push(se.x+he.x*B*z,se.y+he.y*B*z,se.z+he.z*B*z),C.push(he.x,he.y,he.z),re.push(Z/G*Math.max(1,Math.round(U*6)),$*K*.42),q.push(y+(M-y)*$)}}for(let X=0;X<L;X++)for(let $=0;$<G;$++){let se=X*(G+1)+$,B=se+G+1;J.push(se,se+1,B,B,se+1,B+1)}let Q=new st;Q.setAttribute("position",new $e(new Float32Array(O),3)),Q.setAttribute("normal",new $e(new Float32Array(C),3)),Q.setAttribute("uv",new $e(new Float32Array(re),2)),Q.setAttribute("om",new $e(new Float32Array(q),1)),Q.setIndex(J),p.push(Q)},v=g=>{let U=[],I=[],p=[],y=[],M=[],S=[],L=[11.2,10,12.1][g],G=[.9,-1.3,.5][g],O=L*.64,re=[5.2,4.7,5.7][g],q=[G*1.15*.86,O,G*.18];E([[0,-.1,0],[G*.1,O*.25,.05],[G*.46,O*.55,-.08],[G*.8,O*.82,.1],q],.3,.19,U,.75,.95);let J=[],k=[5,4,6][g];for(let Z=0;Z<k;Z++){let te=Z/k*6.283+m()*.6,he=re*(.38+.14*m()),z=[q[0]+Math.cos(te)*he,L*.865+m()*.3,q[2]+Math.sin(te)*he];E([[q[0]+x()*.03,O-.35,q[2]],[q[0]+Math.cos(te)*he*.3,O+(z[1]-O)*.42,q[2]+Math.sin(te)*he*.3],[q[0]+Math.cos(te)*he*.68,O+(z[1]-O)*.8,q[2]+Math.sin(te)*he*.68],z],.125,.055,U,.85,.5);for(let T=0;T<4;T++){let V=te+(T-1.5)*.42+x()*.15,N=re*(.66+.24*m()),H=[q[0]+Math.cos(V)*N,L*.895+x()*.16-N/re*.25,q[2]+Math.sin(V)*N];E([[q[0]+Math.cos(te)*he*.62,O+(z[1]-O)*.74,q[2]+Math.sin(te)*he*.62],[(z[0]+H[0])/2,(z[1]+H[1])/2-.12,(z[2]+H[2])/2],H],.05,.018,U,.55,.35),J.push(H)}J.push(z)}let K=[];for(let Z of J)K.push([Z[0],Z[1]+.28,Z[2],.85+m()*.35]);for(let Z=0;Z<30;Z++){let te=Z*2.39996,he=Math.sqrt((Z+.5)/30)*re*.86;K.push([q[0]+Math.cos(te)*he+x()*.25,L-.25-he/re*(he/re)*.55+m()*.22,q[2]+Math.sin(te)*he+x()*.25,.8+m()*.42])}let Q=new oe,X=new oe,$=new oe,se=new oe;for(let[Z,te,he,z]of K){let T=Math.round(17*z);for(let V=0;V<T;V++){let N=1-1.62*(V+.5)/T,H=Math.sqrt(Math.max(0,1-N*N)),ce=V*2.39996+Z*3;se.set(Math.cos(ce)*H,N,Math.sin(ce)*H);let Y=Z+se.x*z*.72,ie=te+se.y*z*.4,ee=he+se.z*z*.72;$.copy(se),$.x+=x()*.5,$.y+=.25+x()*.4,$.z+=x()*.5,$.normalize(),Q.set(x(),x()*.5,x()).cross($).normalize(),X.copy($).cross(Q);let j=z*(.46+.2*m()),le=m()*4|0,de=le%2*.5+.004,_=(le>>1)*.5+.004,F=I.length/3,D=(Y-q[0])/re,ue=(ee-q[2])/re,R=Math.min(1,Math.hypot(D,ue)),fe=Math.min(1,Math.max(.05,.3+.52*se.y+.25*R+(ie-L*.93)*.22));for(let[ye,Me]of[[-1,-1],[1,-1],[1,1],[-1,1]]){I.push(Y+(Q.x*ye+X.x*Me)*j,ie+(Q.y*ye+X.y*Me)*j,ee+(Q.z*ye+X.z*Me)*j);let xe=new oe(se.x*.8+D*.5+(Q.x*ye+X.x*Me)*.35,se.y*.75+.35+(Q.y*ye+X.y*Me)*.35,se.z*.8+ue*.5+(Q.z*ye+X.z*Me)*.35).normalize();p.push(xe.x,xe.y,xe.z),y.push(de+(ye+1)/2*.492,_+(Me+1)/2*.492),M.push(Math.min(1,Math.max(.03,fe+Me*.04)))}S.push(F,F+1,F+2,F,F+2,F+3)}}let B=new st;return B.setAttribute("position",new $e(new Float32Array(I),3)),B.setAttribute("normal",new $e(new Float32Array(p),3)),B.setAttribute("uv",new $e(new Float32Array(y),2)),B.setAttribute("om",new $e(new Float32Array(M),1)),B.setIndex(S),[pt(U),B]},d=new je,b=new wt,P=new oe(0,1,0);for(let g=0;g<3;g++){let U=os.filter(y=>y[2]===g),[I,p]=v(g);for(let[y,M]of[[I,u],[p,f]]){let S=new on(y,M,U.length);U.forEach(([L,G,,O,re],C)=>{d.compose(new oe(L,0,G),b.setFromAxisAngle(P,re),new oe(O,O,O)),S.setMatrixAt(C,d)}),S.frustumCulled=!1,S.renderOrder=M===f?3:2,o.add(S)}}{let g=[];for(let[M,S]of os){let L=(G,O,re,C,q)=>{let J=new Mt(O-G,q,C-re);J.translate((G+O)/2,q/2,(re+C)/2),g.push(J)};for(let G of[-1,1]){L(M-.85,M+.85,S+G*.85-.05,S+G*.85+.05,.03),L(M+G*.85-.05,M+G*.85+.05,S-.85,S+.85,.03);for(let O=0;O<5;O++)L(M+G*(.38+O*.1)-.018,M+G*(.38+O*.1)+.018,S-.8,S+.8,.022)}}let U=new Et({color:"#1c2022",roughness:.7});U.onBeforeCompile=M=>{e(M,t),n(M,6e4)},o.add(new Oe(pt(g),U));let I=os.map(([M,S,,L])=>{let G=new vt(11*L,7);return G.rotateX(-Math.PI/2),G.translate(M+.8,.016,S+1.1),G}),p=new Ot({color:"#0a0805",transparent:!0,depthWrite:!1});p.onBeforeCompile=M=>{M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uO=uv*2.-1.;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uO;`).replace("#include <color_fragment>","float r=length(uO);if(r>1.)discard;diffuseColor.a=.42*smoothstep(1.,.1,r);")};let y=new Oe(pt(I),p);y.renderOrder=11,o.add(y)}return o}var _v=[[-20,0],[20,0],[-20,33],[20,33],[0,16]];function Uc(i,e,t,n){let r=[];for(let a=0;a<e.length;a+=3){let l=e[a],u=e[a+1],f=e[a+2],h=i[u*3]-i[l*3],m=i[u*3+1]-i[l*3+1],x=i[u*3+2]-i[l*3+2],E=i[f*3]-i[l*3],v=i[f*3+1]-i[l*3+1],d=i[f*3+2]-i[l*3+2],b=m*d-x*v,P=x*E-h*d,g=h*v-m*E,U=(i[l*3]+i[u*3]+i[f*3])/3,I=(i[l*3+1]+i[u*3+1]+i[f*3+1])/3,p=(i[l*3+2]+i[u*3+2]+i[f*3+2])/3;if(!_v.some(([S,L])=>b*(S-U)+P*(1.7-I)+g*(L-p)>0))continue;let y=Math.max(i[l*3+2],i[u*3+2],i[f*3+2]),M=Math.max(i[l*3+1],i[u*3+1],i[f*3+1]);y>n&&(M-1.7)/y<=.14||r.push([l,u,f,p])}r.sort((a,l)=>a[3]-l[3]),e.length=0;for(let[a,l,u]of r)e.push(a,l,u);let s=new Int32Array(i.length/3).fill(-1),o=t.map(()=>[]),c=0;for(let a=0;a<e.length;a++){let l=e[a];s[l]<0&&(s[l]=c++,t.forEach(([u,f],h)=>{for(let m=0;m<f;m++)o[h].push(u[l*f+m])})),e[a]=s[l]}t.forEach(([a],l)=>{a.length=0;for(let u of o[l])a.push(u)})}function as(i){let e=i.geometry.index?i.geometry.toNonIndexed():i.geometry,t=e.attributes.position.array,n=t.length/9,r=[],s=[[-20,.3],[19.6,.3],[-20,32.6],[19.6,32.6]];for(let a=0;a<n;a++){let l=a*9,u=t[l+3]-t[l],f=t[l+4]-t[l+1],h=t[l+5]-t[l+2],m=t[l+6]-t[l],x=t[l+7]-t[l+1],E=t[l+8]-t[l+2],v=f*E-h*x,d=h*m-u*E,b=u*x-f*m,P=!1;for(let[g,U]of s)for(let I of[.3,1.72])if(v*(g-t[l])+d*(I-t[l+1])+b*(U-t[l+2])>0){P=!0;break}if(P){let g=(t[l]+t[l+3]+t[l+6])/3,U=(t[l+2]+t[l+5]+t[l+8])/3;r.push([a,Math.hypot(Math.max(0,-20-g,g-19.6),Math.max(0,-U,U-32.6))])}}r.sort((a,l)=>a[1]-l[1]);let o=e.clone();for(let a in e.attributes){let l=e.attributes[a],u=l.itemSize*3,f=new l.array.constructor(r.length*u);r.forEach(([h],m)=>f.set(l.array.subarray(h*u,h*u+u),m*u)),o.setAttribute(a,new l.constructor(f,l.itemSize))}let c=i.geometry;return i.geometry=o,o.boundingSphere=null,c.dispose(),[n,r.length]}var Td=66;async function Ed({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=97,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=z=>z[o()*z.length|0],l=new Xe,u=(z,T=nn,V)=>new Promise((N,H)=>new Vt().load(z,ce=>{ce.colorSpace=V?_t:Ft,ce.wrapS=ce.wrapT=T,ce.anisotropy=2,N(ce)},0,H)),[f,h]=await Promise.all([u("tex/tuiles.jpg",nn,1),u("quai/mur.webp?v=1",$t)]),m=[["BAR DES DOCKS","#6d1f17","#f0e2c0"],["\xC9PICERIE","#1f4a3a","#f0e2c0"],["H\xD4TEL DU BASSIN","#1d3350","#ead9b4"],["BOULANGERIE","#7a4a1c","#f6e8c8"],["CORDONNIER","#2d2a28","#e2c68a"],["COIFFEUR","#8a8272","#1d2a38"],["QUINCAILLERIE","#274a63","#f1e5c9"],["CHEZ LUCETTE","#5d2440","#f2e0c8"]];try{await document.fonts.load("700 40px Oswald")}catch{}let x=document.createElement("canvas");x.width=1024,x.height=512;{let z=x.getContext("2d");z.fillStyle="#777",z.fillRect(0,0,1024,512),m.forEach(([T,V,N],H)=>{let ce=H%2*512,Y=(H>>1)*128;z.fillStyle=V,z.fillRect(ce,Y,512,128),z.strokeStyle=N,z.globalAlpha=.5,z.lineWidth=4,z.strokeRect(ce+12,Y+12,488,104),z.globalAlpha=1,z.fillStyle=N,z.font="700 74px Oswald",z.letterSpacing="5px",z.textAlign="center",z.textBaseline="middle",z.fillText(T,ce+258,Y+69,452);for(let ie=0;ie<26;ie++)z.fillStyle=`rgba(40,26,14,${.05+o()*.12})`,z.fillRect(ce+o()*512,Y+o()*60,1+o()*4,30+o()*70)})}let E=new qt(x);E.colorSpace=_t,E.anisotropy=4;let v=[],d=[],b=[],P=[],g=[],U=[],I=(z,T,V,N,H,ce,Y,ie,ee=0)=>{let j=v.length/3;l.set(Y),[z,T,V,N].forEach((le,de)=>{v.push(...le),d.push(...H),b.push(...ce[de]),P.push(l.r,l.g,l.b),g.push(ie,ee)}),U.push(j,j+1,j+2,j,j+2,j+3)},p=(z,T,V=0,N=0)=>[[V,N],[V+z,N],[V+z,N+T],[V,N+T]],y=(z,T,V,N,H,ce,Y,ie,ee)=>I([T,V,H],[z,V,H],[z,N,H],[T,N,H],[0,0,-1],ee||p(T-z,N-V,-T,V),ce,Y,ie),M=(z,T,V,N,H,ce,Y,ie,ee=0,j)=>{y(z,T,V,N,H,Y,ie,ee,j);let le=ce-H,de=N-V;I([z,V,H],[z,V,ce],[z,N,ce],[z,N,H],[-1,0,0],p(le,de),Y,ie,ee),I([T,V,ce],[T,V,H],[T,N,H],[T,N,ce],[1,0,0],p(le,de),Y,ie,ee),I([T,N,H],[z,N,H],[z,N,ce],[T,N,ce],[0,1,0],p(T-z,le),Y,ie,ee),I([z,V,H],[T,V,H],[T,V,ce],[z,V,ce],[0,-1,0],p(T-z,le),Y,ie,ee)},S=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#786b58","#8f7740","#6b4a44"],L=["#3c4a48","#26382c","#4b4239","#2f4656","#5a5347","#3a2c22","#45564a"],G="#756b5a",O="#14171a",re="#4a5054",C=(z,T,V,N,H,ce,Y,ie)=>{let ee=1+(o()*997|0),j=o();y(z-V/2,z+V/2,T,T+N,H-.012,"#ffffff",2,ee,p(1,1));let le=.13,de=H-.055;M(z-V/2-le,z-V/2,T-.02,T+N+le,de,H,Y,1),M(z+V/2,z+V/2+le,T-.02,T+N+le,de,H,Y,1),M(z-V/2,z+V/2,T+N,T+N+le,de,H,Y,1),M(z-V/2-le-.06,z+V/2+le+.06,T-.11,T-.02,H-.16,H,Y,1),ie>1&&j>.5&&M(z-.14,z+.14,T+N+.01,T+N+le+.07,H-.1,H,Y,1);let _=o(),F=V/2;if(_<.52)for(let D of[-1,1]){let ue=z+D*(V/2+.05),R=z+D*(V/2+.05+F),fe=o()<.25?.16:.03;I([Math.max(ue,R),T,H-.07-(R>ue?fe:0)],[Math.min(ue,R),T,H-.07-(R>ue?0:fe)],[Math.min(ue,R),T+N,H-.07-(R>ue?0:fe)],[Math.max(ue,R),T+N,H-.07-(R>ue?fe:0)],[D*.1*(fe>.1?2:0),0,-1],p(F,N),ce,3,ee),I([Math.max(ue,R),T,H-.06],[Math.max(ue,R),T,H-.06],[Math.max(ue,R),T+N,H-.06],[Math.max(ue,R),T+N,H-.06],[1,0,0],p(.04,N),ce,3,ee)}else if(_<.8)for(let D of[0,1])y(z-V/2+D*F+.012,z-V/2+(D+1)*F-.012,T+.01,T+N-.01,H-.045,ce,3,ee,p(F,N));else for(let D of[-1,1]){let ue=z+D*V/2,R=F*.55,fe=F*.84,ye=[[ue,H-.03],[ue-D*R*.35,H-.03-fe]],Me=ye[0][0]>ye[1][0]?ye:[ye[1],ye[0]];I([Me[0][0],T,Me[0][1]],[Me[1][0],T,Me[1][1]],[Me[1][0],T+N,Me[1][1]],[Me[0][0],T+N,Me[0][1]],[-D*.9,0,-.43],p(F,N),ce,3,ee)}},q=(z,T,V,N,H)=>{for(let ie of[0,.1,.95])M(z,T,V+ie,V+ie+(ie===.95?.045:.025),N-H-.025,N-H,O,4);let Y=Math.round((T-z)/.125);for(let ie=0;ie<=Y;ie++){let ee=z+(T-z)*ie/Y;y(ee-.009,ee+.009,V,V+.95,N-H-.012,O,4)}for(let ie of[z,T])for(let ee of[.1,.95])M(ie-.012,ie+.012,V+ee,V+ee+.03,N-H,N,O,4)},J=(z,T,V,N,H,ce)=>{let ie=V-.62;I([T,ie,N-1.25],[z,ie,N-1.25],[z,V,N-.03],[T,V,N-.03],[0,.9,-.45],p(T-z,1.3),H,10,ce),y(z,T,ie-.24,ie,N-1.25,H,10,ce,p(T-z,.24,0,1.3));for(let ee of[z,T])I([ee,ie,N-1.25],[ee,V,N],[ee,V,N],[ee,ie,N-.02],[ee===z?-1:1,0,0],p(.1,.1),H,10,ce)},k=["#8c8a82","#7a3a30","#3a5a78","#a08b56","#8f9a9c","#48604c"],K=0,Q=[],X=(z,T,V)=>{let N=z+T,H=Math.max(2,Math.round(T/2.38)),ce=T/H,Y=S[(V*4+2)%9],ie=L[(V*3+1)%7],ee=o()<.35?"#8a7f6c":G,j=Td+(o()<.3?.12:0),le=[4.05,3.45,3.15,2.75],de=o()<.28?2:o()<.75?3:4,_=1+(o()*97|0),F=le[0],D=le.slice(1,1+Math.min(3,de)).reduce((Me,xe)=>Me+xe,le[0])+(de>3?2.5:0)+.35;if(y(z,N,0,D,j,Y,0,_),I([z,0,j],[z,0,j+12],[z,D,j+12],[z,D,j],[-1,0,0],p(12,D),Y,0,_),I([N,0,j+12],[N,0,j],[N,D,j],[N,D,j+12],[1,0,0],p(12,D),Y,0,_),Q.push([z,N,D]),M(z,N,0,.55,j-.05,j,"#4c463b",1),M(z,N,le[0]-.16,le[0],j-.1,j,ee,1),o()<.45)for(let Me of[z+.02,N-.34])for(let xe=0;xe<(D-.7)/.42;xe++)M(Me+(xe%2?.06:0),Me+.32-(xe%2?0:.06),.56+xe*.42,.94+xe*.42,j-.035,j,ee,1);for(let Me=1;Me<=de;Me++){let xe=Me>3?2.5:le[Me],De=Me===1?2.28:Me===2?1.95:Me===3?1.55:1.05,ge=Me>3?.82:1.04,Ce=F+(Me===1?.42:Me===2?.72:Me===3?.66:.78),A=Me===1&&H>=3&&o()<.42;for(let w=0;w<H;w++){let ne=z+ce*(w+.5);if(C(ne,Ce,ge,De,j,ie,ee,Me),(Me===1&&!A&&o()<.6||Me===2&&o()<.35)&&q(ne-.62,ne+.62,Ce-.02,j,.2),Me>1&&o()<.1){let _e=a(["#8d8b84","#9a968c"]);M(ne+.72,ne+1.42,Ce-.15,Ce+.32,j-.32,j,_e,4)}if(Me>1&&Me<4&&o()<.11){let _e=Ce-.28;M(ne-.95,ne+.95,_e,_e+.012,j-.52,j-.505,"#55595c",4);for(let pe=-.85;pe<.7;){let Re=.28+o()*.4,we=.4+o()*.5;y(ne+pe,ne+pe+Re,_e-we,_e,j-.51,a(k),11,o()*50,p(Re,we)),pe+=Re+.05+o()*.12}}}if(A){M(z+ce*.28,N-ce*.28,Ce-.2,Ce-.06,j-.78,j,ee,1);for(let w=0;w<H;w++){let ne=z+ce*(w+.5);for(let _e of[-.42,.42])M(ne+_e-.07,ne+_e+.07,Ce-.52,Ce-.2,j-.52,j,ee,1)}if(q(z+ce*.3,N-ce*.3,Ce-.06,j,.74),o()<.8)for(let w=z+ce*.5;w<N-ce*.5;w+=.5+o()*1.4)M(w,w+.34,Ce-.06,Ce+.16,j-.66,j-.44,"#6a3722",1),M(w-.05,w+.39,Ce+.16,Ce+.42+o()*.22,j-.7,j-.4,"#2b3a1d",12)}F+=xe,Me<de&&o()<.6&&M(z,N,F-.06,F+.05,j-.06,j,ee,1)}M(z,N,D-.38,D-.2,j-.2,j,"#8a5a42",6),M(z,N,D-.2,D,j-.4,j,"#8a5a42",6);let ue=2.5,R=j-.55;I([N+.04,D+.02,R],[z-.04,D+.02,R],[z-.04,D+ue,j+6],[N+.04,D+ue,j+6],[0,.93,-.36],p(T,6.9),"#ffffff",5,_),y(z-.04,N+.04,D-.02,D+.09,R,"#7a4330",6);for(let Me of[z,N])I(Me===z?[Me,D,j]:[Me,D,j+12],Me===z?[Me,D,j+12]:[Me,D,j],[Me,D+ue,j+6],[Me,D+ue,j+6],[Me===z?-1:1,0,0],p(3,1),Y,0,_);if(M(z,N,D+.03,D+.12,R-.1,R-.01,re,4),M(z+.1,z+.2,.5,D-.1,j-.17,j-.07,re,4),o()<.85){let Me=z+T*(.2+.6*o()),xe=D+ue*.62,De=1.3+o()*.7;M(Me,Me+.95,xe,xe+De,j+4,j+4.6,"#7b5a48",0,_),M(Me-.06,Me+1.01,xe+De,xe+De+.1,j+3.94,j+4.66,G,1);for(let ge=0;ge<3;ge++)M(Me+.1+ge*.28,Me+.28+ge*.28,xe+De+.1,xe+De+.42,j+4.2,j+4.38,"#8a4a33",1)}if(o()<.7){let Me=z+T*(.15+.7*o()),xe=D+ue*.75,De=2.1+o();y(Me-.02,Me+.02,xe,xe+De,j+5,O,4),y(Me-.62,Me+.62,xe+De-.1,xe+De-.07,j+5,O,4);for(let ge=0;ge<6;ge++)y(Me-.56+ge*.22,Me-.545+ge*.22,xe+De-.3+ge*.012,xe+De+.12-ge*.012,j+5,O,4)}let fe=o()<.55&&K<m.length,ye=le[0]-.16;if(fe){let Me=K++,xe=m[Me][1],De=o()<.5?0:1,ge=z+.28,Ce=N-.28;M(ge,Ce,.12,ye-.1,j-.14,j,xe,13,_);let A=De?ge+.16:Ce-1.16;y(A,A+1,.16,2.72,j-.155,"#ffffff",9,_,p(1,1));let w=De?A+1.14:ge+.16,ne=De?Ce-.16:A-.14,_e=Math.max(1,Math.round((ne-w)/1.9));for(let we=0;we<_e;we++){let ve=w+(ne-w)*we/_e+.04,be=w+(ne-w)*(we+1)/_e-.04;y(ve,be,.72,2.72,j-.155,"#ffffff",7,_+we,p(be-ve,2))}let pe=Math.min(4.2,Ce-ge-.5),Re=(ge+Ce)/2;y(Re-pe/2,Re+pe/2,2.86,2.86+pe*.18,j-.16,"#ffffff",8,0,(()=>{let we=Me%2*.5,ve=1-((Me>>1)+1)*.25;return[[we,ve],[we+.5,ve],[we+.5,ve+.25],[we,ve+.25]]})()),o()<.72&&J(w-.1,ne+.1,2.86,j-.16,a(["#7a2018","#234a3c","#2a4460","#8a6a2a"]),_)}else for(let Me=0;Me<H;Me++){let xe=z+ce*(Me+.5),De=o();if(Me===0||De<.18)M(xe-.66,xe+.66,.1,2.95,j-.06,j,ee,1),y(xe-.52,xe+.52,.12,2.25,j-.07,a(["#323c36","#3f2e24","#2e3946","#4c2e28"]),13,_),y(xe-.52,xe+.52,2.3,2.82,j-.07,"#ffffff",2,1+(o()*997|0),p(1,.5));else if(De<.72){let ge=Math.min(1,ce/2-.14);M(xe-ge-.1,xe+ge+.1,.1,3.1,j-.05,j,ee,1),y(xe-ge,xe+ge,.1,2.98,j-.06,a(["#5d605e","#4a5458","#6a6254","#3f4c44"]),14,1+(o()*97|0),p(ge*2,2.9))}else{C(xe,1.25,.95,1.5,j,ie,ee,1);for(let ge=0;ge<7;ge++)y(xe-.42+ge*.14-.01,xe-.42+ge*.14+.01,1.27,2.73,j-.09,O,4)}}};{let z=-63,T=0;for(;z<63;){let V=o()<.68?6.9+o()*.9:o()<.6?9.3+o()*1.2:4.9+o()*.5;X(z,V,T++),z+=V+.02}}let $=0,se=(z,T,V,N,H,ce)=>{let Y=l.set(S[($++*4+1)%9]).multiplyScalar(.9+.25*o()).getStyle(),ie=1+(o()*97|0),ee=z+V,j=ce+H;y(z,ee,ce,j,T,Y,20,ie,p(V,H)),I([z,ce,T],[z,ce,T+N],[z,j,T+N],[z,j,T],[-1,0,0],p(N,H),Y,20,ie+7),I([ee,ce,T+N],[ee,ce,T],[ee,j,T],[ee,j,T+N],[1,0,0],p(N,H),Y,20,ie+3);let le=1.2+N*.11,de=T+N/2;if(o()<.8){I([ee+.2,j-.1,T-.5],[z-.2,j-.1,T-.5],[z-.2,j+le,de],[ee+.2,j+le,de],[0,.95,-.31],p(V,N*.55),"#ffffff",5,ie),y(z-.2,ee+.2,j-.3,j-.08,T-.45,"#7a4330",6);for(let _ of[z,ee])I(_===z?[_,j,T]:[_,j,T+N],_===z?[_,j,T+N]:[_,j,T],[_,j+le,de],[_,j+le,de],[_===z?-1:1,0,0],p(1,1),Y,0,ie)}else M(z,ee,j,j+.9,T,T+.25,Y,0,ie),o()<.6&&M(z+V*.3,z+V*.55,j,j+2.5,T+3,T+6,Y,0,ie);if(o()<.8){let _=z+V*(.15+.6*o()),F=1.2+o();M(_,_+1,j+le*.5,j+le+F*.6,de-.8,de-.2,"#7b5a48",0,ie)}if(o()<.5){let _=z+V*o();y(_-.03,_+.03,j+le*.7,j+le+2,de,O,4),y(_-.6,_+.6,j+le+1.8,j+le+1.86,de,O,4)}};for(let[z,T,V,N,H]of[[66,0,13,-92,-63],[66,0,13,63,92]]){let ce=N;for(;ce<H;){let Y=7+o()*5;se(ce,z,Math.min(Y,H-ce)-.03,12,V*(.8+.35*o()),T),ce+=Y}}for(let[z,T,V,N]of[[88,3,16.5,1],[112,8,16,1.05],[144,15,15,1.15],[184,24,14,1.3]]){let H=-118;for(;H<118;){let ce=(7+o()*8)*N;o()>.05&&se(H,z+o()*4,ce-.05,11,V*(.72+.5*o()),T),H+=ce}}Uc(v,U,[[v,3],[d,3],[b,2],[P,3],[g,2]],80);let B=new st;for(let[z,T,V]of[["position",v,3],["normal",d,3],["uv",b,2],["teinte",P,3],["genre",g,2]])B.setAttribute(z,new $e(new Float32Array(T),V));B.setIndex(U);let Z=os.map(([z,T,V,N])=>{let H=[11.2,10,12.1][V]*N,ce=(Td-T)/.9;return new yt(z+ce*.4+[.9,-1.3,.5][V]*.9*N,H*.915-ce*.15,[5.2,4.7,5.7][V]*N*.93,z+ce*.4)}),te=new Lt({map:f});te.onBeforeCompile=z=>{Object.assign(z.uniforms,{mur:{value:h},gra:{value:n},ens:{value:E},omb:{value:Z}}),z.vertexShader=z.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute vec2 genre;varying vec3 vT,wP;flat varying vec2 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;`),z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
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
diffuseColor.rgb=c;`).replace("float rgF;vec3 feu;","float rgF;vec3 feu;float ombre_=0.;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rgF;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=feu;"),i(z,e),z.fragmentShader=z.fragmentShader.replace("getDirectionalLightInfo( directionalLight, directLight );","getDirectionalLightInfo( directionalLight, directLight );directLight.color*=1.-.86*ombre_;"),t(z,34e3,50)};let he=new Oe(B,te);return he.renderOrder=5,r.add(he),r.userData={tri:U.length/3},r}async function Rd({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=61,o=()=>(s=s*16807%2147483647)/2147483647,c=()=>o()*2-1,a=new Xe,l=-62,u=312,f=(q,J)=>Math.sin(q*.041+J*.02)*3.1+Math.sin(q*.093-J*.07+1.3)*1.9+Math.sin(q*.21+J*.16)*.9+Math.sin(q*.47-J*.39)*.45,h=(q,J)=>{let k=(q-l)/74,K=(J-u)/66,Q=(q-165)/120,X=(q+300)/130,$=(J-330)/80,se=Math.max(0,(J-195)/60);return(84*Math.exp(-(k*k+K*K)*.95)+46*Math.exp(-(Q*Q+$*$))+52*Math.exp(-(X*X+$*$))+f(q,J)*Math.min(1,se)+12)*Math.min(1,.25+se)},m=[],x=[],E=[],v=[],d=[],b=[],P=(q,J,k,K,Q)=>{K&&q.applyMatrix4(K);let X=m.length/3,$=q.attributes.position,se=q.attributes.normal,B=q.attributes.uv;a.set(k);for(let Z=0;Z<$.count;Z++){m.push($.getX(Z),$.getY(Z),$.getZ(Z)),x.push(se.getX(Z),se.getY(Z),se.getZ(Z));let te=B?B.getX(Z):0,he=B?B.getY(Z):0;E.push(...Q?Q(te,he,Z):[te,he]),v.push(a.r,a.g,a.b),d.push(J)}if(q.index)for(let Z of q.index.array)b.push(X+Z);else for(let Z=0;Z<$.count;Z++)b.push(X+Z)};{let k=[],K=[];for(let X=0;X<=24;X++)for(let $=0;$<=110;$++){let se=$/110*2-1,B=l+40+Math.sign(se)*(Math.abs(se)*150+Math.pow(Math.abs(se),3)*330),Z=196+Math.pow(X/24,1.1)*150;k.push(B,h(B,Z),Z)}for(let X=0;X<24;X++)for(let $=0;$<110;$++){let se=X*111+$,B=se+110+1;K.push(se,B,se+1,se+1,B,B+1)}let Q=new st;Q.setAttribute("position",new $e(new Float32Array(k),3)),Q.setIndex(K),Q.computeVertexNormals(),P(Q,0,"#8d8674")}{let J=[],k=[],K=X=>{let $=Math.abs(X);return 142+56*Math.exp(-Math.pow((X-210)/150,2))+66*Math.exp(-Math.pow((X+330)/170,2))-62*Math.exp(-Math.pow((X+70)/130,2))+15*Math.abs(Math.sin(X*.021+.4))+9*Math.abs(Math.sin(X*.057))+3*Math.sin(X*.16)+1.6*Math.sin(X*.41)-$*.02};for(let X=0;X<=170;X++){let $=-880+1760*X/170,se=K($);for(let B=0;B<=5;B++){let Z=B/5;J.push($+(Z<1?Math.sin($*.09+B*2.1)*9:0),se*Math.pow(Z,.8)+(Z>0&&Z<1?Math.sin($*.13+B*1.7)*5:0),520+Z*85+Math.sin($*.07+B)*9+Math.abs(Math.sin($*.045+B*.5))*34*(1-Z*.6))}}for(let X=0;X<170;X++)for(let $=0;$<5;$++){let se=X*6+$;k.push(se,se+1,se+6,se+6,se+1,se+7)}let Q=new st;Q.setAttribute("position",new $e(new Float32Array(J),3)),Q.setIndex(k),Q.computeVertexNormals(),P(Q.toNonIndexed(),1,"#a39c8c")}let g=["#84602a","#7c4534","#85765a","#8a6b3a","#6f7268","#8c5a3e","#8a8066"],U=new je;for(let q=0;q<620;q++){let J=205+Math.pow(o(),.8)*92,k=l+40+c()*(J*.95),K=h(k,J),Q=Math.hypot((k-l)/46,(J-u)/58);if(K<16||Q<.72||o()<Math.max(0,(K-38)/46))continue;let X=6+o()*6,$=5.5+o()*6,se=7+o()*3;if((K+$+2-1.7)/J<.165)continue;let B=c()*.35,Z=g[o()*7|0];U.makeRotationY(B).setPosition(k,K-1.5,J);let te=new Mt(X,$+1.5,se);te.translate(0,($+1.5)/2,0);let he=[se,se,X,X,X,X];P(te,2,Z,U.clone(),(T,V,N)=>[T*he[N>>2]/2.6,V*($+1.5)/3+(N>>2===2||N>>2===3?-9:0)]);let z=new Ze(.01,1,1,4,1,!0);z.rotateY(Math.PI/4),z.scale(X*.76,1.8,se*.76),z.translate(0,$+2.3,0),P(z.toNonIndexed(),3,"#7a4634",U.clone())}for(let q=0;q<520;q++){let J=o()*6.283,k=Math.sqrt(o()),K=l+Math.cos(J)*k*96,Q=u-18+Math.sin(J)*k*72,X=h(K,Q);if(Q<206||Math.hypot((K-l)/30,(Q-u)/20)<1||Q>u+22)continue;let $=(o()<.35?2.6:1.3)*(.7+.6*o());if((X+$*2-1.7)/Q<.165)continue;let se=new Wn($,$>2?1:0),B=se.attributes.position,Z=se.attributes.normal;for(let te=0;te<B.count;te++){let he=B.getX(te),z=B.getY(te),T=B.getZ(te),V=Math.hypot(he,z,T),N=.78+.4*Math.abs(Math.sin(Math.round(he*7/$)*1.7+Math.round(z*7/$)*3.1+Math.round(T*7/$)*2.3+q));B.setXYZ(te,he*N,z*N*.72,T*N),Z.setXYZ(te,he/V,z/V+.2,T/V)}se.translate(K,X+$*.45,Q),P(se,4,o()<.5?"#2c3a20":"#3a4526")}let I=.86,p=h(l,u)-3,y=new je().makeRotationY(.42).scale(new oe(I,I,I)).setPosition(l,p,u),M=new je,S=(q,J,k,K,Q=0)=>(M.makeRotationY(Q).setPosition(J,k,K),q.applyMatrix4(M),q),L=(q,J,k,K,Q,X,$,se="#ffffff",B=0,Z=0)=>{let te=new Mt(J-q,K-k,X-Q);te.translate((q+J)/2,(k+K)/2,(Q+X)/2),P(te,$,se,y,(he,z,T)=>{let V=T>>2;return V<2?[he*(Z||B),z]:V<4?[0,-9]:[he*B,z]})},G=(q,J,k,K,Q,X,$)=>{let se=new Mt(1,1,1),B=se.attributes.position;for(let te=0;te<B.count;te++){let he=B.getX(te)>0,z=B.getY(te)>0,T=B.getZ(te)>0,V=z?0:$;B.setXYZ(te,he?J+V:q-V,z?X:Q,T?K+V:k-V)}let Z=se.toNonIndexed();Z.computeVertexNormals(),P(Z,7,"#ffffff",y)};G(-31,27,-19,17,-10,7.5,3.2),G(-38,-20,-13,12,-10,4.5,3),G(16,35,-14,13,-10,5,3),G(-12,10,-25,-15,-10,3.5,2.6),L(-31.5,27.5,7.5,8.6,-19.5,-18.9,10),L(-31.5,27.5,7.5,8.6,16.9,17.5,10),L(-38.4,-31,4.5,5.5,-13.4,-12.9,10),L(27,35.4,5,6,-14.4,-13.9,10);for(let q=0;q<7;q++)G(-27+q*8.4,-25.4+q*8.4,-20.6,-18,-10,5.6,1.4);L(-20,20,7,14.5,-10.5,10.5,6,"#ffffff",9,5),L(-20.6,20.6,14.5,15.3,-11.1,11.1,10),L(-16,9,15.3,25,-8.6,8.6,6,"#ffffff",3,2),L(-16.5,9,25,25.9,-9.1,9.1,10),L(-16,9,25.9,29.6,-5.4,5.4,6,"#ffffff",6,2),L(-16.4,9.2,29.6,30.3,-5.9,5.9,10);{let q=new Ze(6,6,25.4,4,1,!1,Math.PI/4);q.scale(.42,1,1),q.rotateZ(Math.PI/2),S(q,-3.5,30.1,0),P(q,8,"#ffffff",y)}L(8,18,15.3,27.5,-11.5,11.5,6,"#ffffff",1,1),L(7.6,18.4,27.5,28.4,-11.9,11.9,10);{let q=new Ze(6.2,6.2,10.5,20,1,!0);P(S(q,18.4,20.2,0),6,"#ffffff",y,(k,K)=>[k*9,K]);let J=new zt(6.2,18,8,0,6.2832,0,1.5708);J.scale(1,.62,1),P(S(J,18.4,25.5,0),8,"#ffffff",y)}{let q=new Ze(6.1,6.1,2.2,8);P(S(q,13,29.4,0,.39),5,"#ffffff",y,()=>[0,0]);let J=new Ze(5.5,5.5,6.2,24,1,!0);P(S(J,13,33.4,0),6,"#ffffff",y,(se,B)=>[se*12,B]);let k=new Ze(6,5.9,.7,24);P(S(k,13,36.8,0),10,"#ffffff",y);let K=new zt(5.5,32,14,0,6.2832,0,1.5708);K.scale(1,1.12,1);let Q=K.attributes.position;for(let se=0;se<Q.count;se++){let B=Math.atan2(Q.getZ(se),Q.getX(se)),Z=1+.035*Math.pow(Math.abs(Math.cos(B*6)),10);Q.setX(se,Q.getX(se)*Z),Q.setZ(se,Q.getZ(se)*Z)}K.computeVertexNormals(),P(S(K,13,37,0),8,"#ffffff",y,(se,B)=>[se*12,B]);let X=new Ze(.75,.95,2,10);P(S(X,13,43.9,0),10,"#ffffff",y);let $=new zt(.55,10,8);P(S($,13,45.3,0),9,"#ffffff",y),L(12.9,13.1,45.6,47.9,-.1,.1,9),L(12.9,13.1,46.9,47.1,-.7,.7,9)}{L(-20.5-5.2-.9,-20.5+5.2+.9,7,15.6,-5.2-.9,5.2+.9,6,"#ffffff",2,2),L(-20.5-5.2-1.2,-20.5+5.2+1.2,15.6,16.4,-5.2-1.2,5.2+1.2,10),L(-20.5-5.2,-20.5+5.2,16.4,29,-5.2,5.2,6,"#ffffff",2,2),L(-20.5-5.2-.6,-20.5+5.2+.6,29,30,-5.2-.6,5.2+.6,10),L(-20.5-5.2+.3,-20.5+5.2-.3,30,33.4,-5.2+.3,5.2-.3,6,"#ffffff",5,5),L(-20.5-5.2-.7,-20.5+5.2+.7,33.4,34.3,-5.2-.7,5.2+.7,10),L(-20.5-5.2+.5,-20.5+5.2-.5,34.3,42,-5.2+.5,5.2-.5,11,"#ffffff",3,3),L(-20.5-5.2-.5,-20.5+5.2+.5,42,43.1,-5.2-.5,5.2+.5,10);for(let $ of[-1,1])for(let se of[-1,1]){let B=new qn([[0,0],[.75,0],[.62,1.1],[.42,2.6],[.55,3],[.3,3.5],[.34,3.9],[0,4.3]].map(Z=>new Pe(...Z)),8);P(S(B,-20.5+$*(5.2-.3),43.1,se*(5.2-.3)),10,"#ffffff",y)}for(let[$,se,B,Z,te,he]of[[43.1,45.2,3.9,3.7,5,0],[45.2,51.4,3.1,2.9,6,8],[51.4,52.2,3.5,3.4,10,0],[52.2,54.4,2.5,2.1,5,0]]){let z=new Ze(Z,B,se-$,16,1);P(S(z,-20.5,($+se)/2,0),te,"#ffffff",y,(T,V,N)=>he&&N<34?[T*he,V]:[0,-9])}let k=new qn([[0,0],[1.75,0],[1.7,.5],[1.35,2.2],[1.12,4.2],[1.2,5.6],[1.35,6.6],[1.05,7.5],[.48,7.95],[.62,8.5],[.66,9],[.42,9.5],[.55,9.75],[.55,10.2],[0,10.25]].map($=>new Pe(...$)),18),K=k.attributes.position;for(let $=0;$<K.count;$++){let se=Math.atan2(K.getZ($),K.getX($)),B=K.getY($),Z=B<5.8?1+.07*Math.sin(se*9+B*.8):1;K.setX($,K.getX($)*Z*(B>5&&B<7.5?1.15:1)),K.setZ($,K.getZ($)*Z*.86)}k.computeVertexNormals(),P(S(k,-20.5,54.4,0),9,"#ffffff",y);let Q=new zt(.62,10,8);Q.scale(.8,1.5,.8),P(S(Q,-20.5+1.15,61.1,-.75),9,"#ffffff",y);let X=new zt(.36,10,8);P(S(X,-20.5+1.15,62.2,-.8),9,"#ffffff",y)}for(let q=0;q<9;q++)L(-9+q*.5,-3-q*.1,-9+q*1.4,-8+q*1.4,-31+q*1.5,-24,10);Uc(m,b,[[m,3],[x,3],[E,2],[v,3],[d,1]],0);let O=new st;for(let[q,J,k]of[["position",m,3],["normal",x,3],["uv",E,2],["teinte",v,3],["genre",d,1]])O.setAttribute(q,new $e(new Float32Array(J),k));O.setIndex(b);let re=new Lt({map:n});re.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;uB=uv;`),q.fragmentShader=q.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;varying vec2 uB;vec3 fe=vec3(0.);float hc(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
// une baie en plein cintre : x en cellules, y de 0 a 1
float arc(vec2 f,float l,float b,float h,float r,vec2 w){float x=abs(f.x-.5),y=f.y-h;float c=f.y<h?l-x:l-length(vec2(x,max(0.,y)*l/r));return smoothstep(-w.x,w.x,c)*smoothstep(b-w.y,b+w.y,f.y);}`).replace("#include <map_fragment>",`float ty=vG;vec3 c=vT;float A=texture2D(map,wP.xz*.021+wP.y*.03).r,A2=texture2D(map,vec2(wP.x+wP.z,wP.y)*.11).r,hy=(wP.y-${p.toFixed(2)})/${I.toFixed(2)};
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
diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(q,e),t(q,3e5,60)};let C=new Oe(O,re);return C.renderOrder=6,r.add(C),r}async function Cd({mat:i,cube:e,brume:t,grain:n}){let r=new ft,s=[],o=[],c=[],a=[],l=[],u=new Xe,f=await new Promise((d,b)=>new Vt().load("quai/mur.webp?v=1",P=>{P.colorSpace=Ft,P.wrapS=P.wrapT=$t,d(P)},0,b)),h=(d,b,P)=>{let g=s.length/3,U=d.attributes.position,I=d.attributes.normal;u.set(b);for(let p=0;p<U.count;p++)s.push(U.getX(p),U.getY(p),U.getZ(p)),o.push(I.getX(p),I.getY(p),I.getZ(p)),c.push(u.r,u.g,u.b),a.push(P);for(let p of d.index.array)l.push(g+p)},m=(d,b,P,g,U,I,p,y)=>{let M=new Mt(Math.abs(b-d),g-P,I-U);M.translate((d+b)/2,(P+g)/2,(U+I)/2),h(M,p,y)};for(let d of[-1,1]){let b=g=>d*g;m(b(112),b(140),0,21,30,118,"#7f6a4c",1),m(b(111.5),b(112),20.4,21.4,29.6,118,"#8a7c64",0),m(b(111.6),b(112),4.9,5.3,30,118,"#8a7c64",0);for(let g=30;g<=118;g+=11)m(b(111.5),b(112),0,21,g-.5,g+.5,"#8a7c64",0);m(b(111.8),b(116),21.4,24.6,58,80,"#7f6a4c",1),m(b(111.4),b(116.4),24.6,25.3,57.5,80.5,"#8a7c64",0),m(b(93.5),b(110),0,8.2,57.5,84,"#6d6a5f",2),m(b(93.1),b(110.4),8.2,8.7,57.1,84.4,"#4a4d4c",0);let P=86;for(let g=36.5;g<130;g+=18.5){for(let U of[-3.1,3.1]){let I=new Ze(.75,.85,8.4,14);I.translate(b(P+U),4.2,g),h(I,"#77705f",0)}m(b(P-5),b(P+5),8.3,9.5,g-.9,g+.9,"#77705f",0)}m(b(P-6),b(P+6),9.5,11,27,135,"#7d7665",0),m(b(P-6.3),b(P-5.9),11,11.9,27,135,"#8a8372",0),m(b(P+5.9),b(P+6.3),11,11.9,27,135,"#8a8372",0);for(let g=30;g<135;g+=21){let U=new Ze(.07,.12,8,6);U.translate(b(P-6.1),15.5,g),h(U,"#3e4648",0),m(b(P-6.1),b(P-3.9),19.3,19.45,g-.06,g+.06,"#3e4648",0),m(b(P-4.4),b(P-3.7),19.2,19.32,g-.14,g+.14,"#ffffff",3)}}let x=new st;for(let[d,b,P]of[["position",s,3],["normal",o,3],["teinte",c,3],["genre",a,1]])x.setAttribute(d,new $e(new Float32Array(b),P));x.setIndex(l);let E=new Lt({map:n});E.onBeforeCompile=d=>{d.uniforms.mur={value:f},d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 teinte;attribute float genre;varying vec3 vT,wP,wN;flat varying float vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vT=teinte;vG=genre;wP=position;wN=normal;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vT,wP,wN;flat varying float vG;uniform sampler2D mur;vec3 fe=vec3(0.);float hb(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`).replace("#include <map_fragment>",`vec3 c=vT;vec2 q=abs(wN.x)>.5?wP.zy:abs(wN.y)>.5?wP.xz:wP.xy;float A=texture2D(map,q*.5).r;vec3 M=texture2D(mur,vec2(q.x/21.,.35+q.y/26.)).rgb;c*=(.5+.75*M.g)*(.75+.5*A);c=mix(c,c*.5,M.r*.5);
if(vG>.5&&vG<1.5&&abs(wN.y)<.5){vec2 v=vec2(q.x/2.75,wP.y<5.?wP.y/5.:(wP.y-5.3)/3.0),f=vec2(fract(v.x),fract(v.y)),w=fwidth(v)*.7;bool b=wP.y<5.;float l=b?.34:.21,h0=b?.0:.18,h1=b?.62:.60,r=b?.22:.14;float x=abs(f.x-.5),d=f.y<h1?l-x:l-length(vec2(x,(f.y-h1)*l/r));float o=smoothstep(-w.x,w.x,d)*(b?1.:smoothstep(h0-w.y,h0+w.y,f.y)),d2=f.y<h1?l+.07-x:l+.07-length(vec2(x,(f.y-h1)*(l+.07)/(r+.05)));float e=smoothstep(-w.x,w.x,d2)*(b?1.:smoothstep(h0-.07-w.y,h0-.07+w.y,f.y));c=mix(c,vec3(.19,.085,.055)*(.6+.7*A),step(5.3,wP.y)*.45*(1.-e));c=mix(c,vec3(.27,.24,.19)*(.6+.6*A),e);float h=hb(floor(v)+(b?7.:0.));c=mix(c,vec3(.035,.042,.05)+.03*h,o);fe=vec3(1.,.5,.16)*o*step(.86,h)*.32;}
else if(vG>1.5&&vG<2.5&&abs(wN.y)<.5){float k=.5+.5*sin(q.x*20.);c*=mix(.75+.4*k,.95,smoothstep(.1,.4,fwidth(q.x)*3.));vec2 v=vec2(q.x/6.5,wP.y/8.2),f=fract(v);float p=step(abs(f.x-.5),.28)*step(f.y,.60);c=mix(c,vec3(.075,.12,.14)*(.7+.5*A),p);}
else if(vG>2.5)fe=vec3(1.,.6,.25)*2.;
c*=mix(.6,1.,smoothstep(0.,2.5,wP.y));diffuseColor.rgb=c;`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),i(d,e),t(d,46e3,45)};let v=new Oe(x,E);return v.renderOrder=4,r.add(v),r}var qi=Math.random,At=(i,e)=>i+qi()*(e-i),Pd=(i,e,t)=>{let n=i.sampleRate,r=e*n|0,s=n*1.5|0,o=i.createBuffer(2,r,n);for(let c=0;c<2;c++){let a=new Float32Array(r+s),l=0,u=0,f=0,h=0;for(let x=0;x<r+s;x++){let E=qi()*2-1;t?(l=(l+.02*E)/1.02,a[x]=l*3.5):(u=.99765*u+E*.099,f=.963*f+E*.2965,h=.57*h+E*1.0527,a[x]=(u+f+h+E*.1848)*.16)}let m=o.getChannelData(c);for(let x=0;x<r;x++)if(x<s){let E=x/s;m[x]=a[x]*Math.sqrt(E)+a[r+x]*Math.sqrt(1-E)}else m[x]=a[x]}return o};function yv(i,e){let t=(y,M)=>{let S=i.createGain();return S.gain.value=y,S.connect(M),S},n=(y,M,S,L)=>{let G=i.createBiquadFilter();return G.type=y,G.frequency.value=M,G.Q.value=S,G.connect(L),G},r=(y,M)=>{if(!i.createStereoPanner)return M;let S=i.createStereoPanner();return S.pan.value=y,S.connect(M),S},s=i.createDynamicsCompressor();s.threshold.value=-20,s.ratio.value=3,s.attack.value=.02,s.release.value=.4,s.connect(e);let o=n("highpass",115,.3,n("lowpass",5e3,.3,t(1.5,s))),c=i.createConvolver();{let y=i.sampleRate,M=y*2.8|0,S=i.createBuffer(2,M,y);for(let L=0;L<2;L++){let G=S.getChannelData(L),O=0;for(let re=0;re<M;re++){let C=re/M,q=.1+.5*Math.pow(1-C,2);O+=q*(qi()*2-1-O),G[re]=O*Math.pow(1-C,2.6)*Math.min(1,re/(y*.02))}}c.buffer=S}c.connect(t(.9,o));let a=(y,M,S=1)=>{let L=i.createBufferSource();return L.buffer=y,L.loop=!0,L.playbackRate.value=S,L.connect(M),L.start(0,qi()*y.duration),L},l=Pd(i,11,!0),u=Pd(i,13,!1),f=t(.16,o);a(l,n("lowpass",520,.2,f));let h=t(.018,o),m=n("bandpass",420,.5,h);a(u,m,.8);let x=r(0,o),E=t(.8,x),v=t(.035,E);a(u,n("bandpass",620,.45,n("lowpass",1500,.3,v)),.9);let d=[0,1].map(y=>{let M=r(y?.35:-.35,E),S=t(0,M),L=n("bandpass",560,.5,n("lowpass",2200,.3,S));return a(u,L,y?1:.86),{g:S,f:L,t:At(0,2)}}),b=(y,M,S)=>{let L=i.createOscillator(),G=t(0,r(M,E)),O=At(260,620),re=At(.05,.11);L.frequency.setValueAtTime(O,y),L.frequency.exponentialRampToValueAtTime(O*At(1.25,1.7),y+re),G.gain.setValueAtTime(0,y),G.gain.linearRampToValueAtTime(S,y+.012),G.gain.exponentialRampToValueAtTime(1e-4,y+re+.05),L.connect(G),G.connect(c),L.start(y),L.stop(y+re+.08)},P=(y,M,S,L)=>{let G=At(.34,.55),O=i.createOscillator(),re=i.createOscillator(),C=r(M,o),q=i.createGain(),J=n("lowpass",2100,.4,q),k=n("bandpass",1250,.7,J);O.type="triangle",re.type="sawtooth";let K=t(1,k),Q=t(.16,k);O.connect(K),re.connect(Q);for(let X of[O,re])X.frequency.setValueAtTime(L*.8,y),X.frequency.linearRampToValueAtTime(L*1.16,y+G*.28),X.frequency.linearRampToValueAtTime(L*1.04,y+G*.6),X.frequency.exponentialRampToValueAtTime(L*.68,y+G),X.start(y),X.stop(y+G+.1);q.gain.setValueAtTime(0,y),q.gain.linearRampToValueAtTime(S,y+G*.25),q.gain.linearRampToValueAtTime(S*.7,y+G*.6),q.gain.linearRampToValueAtTime(0,y+G+.05),q.connect(t(.22,C)),q.connect(t(.8,c))},g=y=>{let M=At(2.4,3.4),S=t(0,n("lowpass",520,.3,t(.35,c)));S.gain.setValueAtTime(0,y),S.gain.linearRampToValueAtTime(.21,y+.9),S.gain.setValueAtTime(.21,y+M-.6),S.gain.linearRampToValueAtTime(0,y+M+1.2);for(let[L,G]of[[116.5,1],[174.6,.7],[233,.45],[349,.16]]){let O=i.createOscillator();O.type="triangle",O.frequency.setValueAtTime(L*.985,y),O.frequency.linearRampToValueAtTime(L,y+.8),O.connect(t(G,S)),O.start(y),O.stop(y+M+1.4)}},U=(y,M)=>{let S=At(.9,1.12),L=r(M,c);for(let[G,O,re]of[[523,1,2.2],[1046*1.003,.35,1.4],[1410,.18,.8]]){let C=i.createOscillator(),q=t(0,L);C.frequency.value=G*S,q.gain.setValueAtTime(0,y),q.gain.linearRampToValueAtTime(.075*O,y+.012),q.gain.exponentialRampToValueAtTime(5e-5,y+re),C.connect(q),C.start(y),C.stop(y+re+.1)}},I=i.currentTime,p={v:I,c:I+At(5,9),h:I+At(28,45),m:I+At(11,18),l:I};return{avance(y=1.2){let M=i.currentTime+y;for(let S of d)for(;S.t+I<M;){let L=Math.max(i.currentTime,S.t+I),G=At(.7,1.9),O=At(1.4,3.6),re=At(.07,.34);S.g.gain.cancelScheduledValues(L),S.g.gain.setTargetAtTime(re,L,G*.4),S.g.gain.setTargetAtTime(.008,L+G,O*.38),S.f.frequency.setTargetAtTime(At(620,900),L,G*.5),S.f.frequency.setTargetAtTime(At(330,460),L+G,O*.4);let C=qi()*5|0;for(let q=0;q<C;q++)b(L+G+At(0,O*.7),At(-.5,.5),At(.014,.045));S.t+=G+O+At(0,3.2)*qi()}for(;p.l<M;)f.gain.setTargetAtTime(At(.09,.21),p.l,3),h.gain.setTargetAtTime(At(.006,.034),p.l,2.6),m.frequency.setTargetAtTime(At(330,560),p.l,3),p.l+=At(5,9);for(;p.c<M;){let S=2+(qi()*3|0),L=At(-.8,.8),G=At(.11,.21),O=At(820,1020),re=p.c;for(let C=0;C<S;C++)P(re,L+C*.06*(L>0?-1:1),G*(1-C*.15),O*(1-C*.025)),re+=At(.5,.8);p.c+=At(16,38)}for(;p.m<M;){let S=At(-.6,.6);U(p.m,S),qi()<.6&&U(p.m+At(.6,1.3),S),p.m+=At(14,32)}for(;p.h<M;)g(p.h),p.h+=At(95,170)},place(y,M,S){let L=i.currentTime;E.gain.setTargetAtTime(.3+.75*Math.exp(-Math.max(0,M)/9),L,.35),x.pan&&x.pan.setTargetAtTime(Math.sin(S)*.55,L,.25)}}}function Id(i){let e=null,t=null,n=null,r=!0;try{r=localStorage.getItem("bd_son")!=="0"}catch{}let s=document.createElement("button");s.id="son",s.type="button",s.style.cssText="width:44px;justify-content:center;margin-left:auto;background:none;border:0;padding:0;pointer-events:auto;cursor:pointer;touch-action:manipulation";let o=()=>{s.setAttribute("aria-label",r?"Couper le son":"Mettre le son"),s.setAttribute("aria-pressed",r),s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/>'+(r?'<path d="M15.5 9a4.2 4.2 0 010 6M18 6.5a7.8 7.8 0 010 11"/>':'<path d="M16 9.5l5 5M21 9.5l-5 5"/>')+"</svg>"};o();let c=document.querySelector(".haut");c.insertBefore(s,c.children[1]||null);let a=()=>{if(!(!r||document.hidden))try{if(!e){let f=window.AudioContext||window.webkitAudioContext;if(!f)return;e=new f,n=e.createGain(),n.gain.value=0,n.connect(e.destination),t=yv(e,n),t.place(i.x,i.z,i.a),t.avance()}e.state!=="running"&&e.resume().catch(()=>{}),n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(.9,e.currentTime,1.1)}catch(f){console.warn("son",f)}},l=()=>{e&&(n.gain.cancelScheduledValues(e.currentTime),n.gain.setTargetAtTime(0,e.currentTime,.12),setTimeout(()=>{(!r||document.hidden)&&e.state==="running"&&e.suspend().catch(()=>{})},600))};for(let f of["pointerdown","pointerup","pointercancel","touchstart","touchend"])s.addEventListener(f,h=>h.stopPropagation());s.addEventListener("click",f=>{f.stopPropagation(),r=!r;try{localStorage.setItem("bd_son",r?"1":"0")}catch{}o(),r?a():l()});let u=f=>{s.contains(f.target)||(!e||e.state!=="running")&&a()};for(let f of["touchend","pointerup","click"])addEventListener(f,u,{capture:!0,passive:!0});return document.addEventListener("visibilitychange",()=>document.hidden?l():e&&a()),addEventListener("pagehide",()=>{e&&e.suspend().catch(()=>{})}),setInterval(()=>{e&&e.state==="running"&&r&&!document.hidden&&(t.place(i.x,i.z,i.a),t.avance())},400),{etat:()=>e?e.state+" "+n.gain.value.toFixed(2):"attente"}}var Ai={os:[["racine",null,[0,89.518,-0],[-.5,-.5,-.5,.5]],["Pelvis","racine",[0,0,0],[-.5,-.5,-.5,.5]],["Spine","Pelvis",[12.026,-.163,0],[-0,-0,-.0223,.9998]],["L_Thigh","Spine",[-12.021,-.372,8.837],[.0019,.9901,.138,-.0265]],["L_Calf","L_Thigh",[39.904,0,0],[-0,-0,-.0617,.9981]],["L_Foot","L_Calf",[39.669,0,-0],[.0149,-.0197,.0439,.9987]],["L_Toe0","L_Foot",[10.162,13.63,-0],[-0,0,.7071,.7071]],["R_Thigh","Spine",[-12.021,-.372,-8.837],[.0019,.9901,-.138,.0265]],["R_Calf","R_Thigh",[39.904,0,0],[-0,0,-.0617,.9981]],["R_Foot","R_Calf",[39.669,0,-0],[-.0149,.0197,.0439,.9987]],["R_Toe0","R_Foot",[10.162,13.63,0],[-0,0,.7071,.7071]],["Spine1","Spine",[15.317,-.012,-0],[0,0,-.0137,.9999]],["Spine2","Spine1",[15.318,-.012,-0],[-0,-0,.0156,.9999]],["Neck","Spine2",[19.914,1.563,0],[0,-0,.1685,.9857]],["Head","Neck",[6.927,0,-0],[-0,0,-.0729,.9973]],["R_Clavicle","Neck",[-6.207,.709,-7.282],[-.6135,.114,.7713,.1251]],["R_UpperArm","R_Clavicle",[14.108,-0,0],[-.09,-.267,-.0297,.959]],["R_Forearm","R_UpperArm",[28.58,0,0],[0,0,-.1794,.9838]],["R_Hand","R_Forearm",[27.092,0,-0],[.7148,-.0124,.036,.6983]],["L_Clavicle","Neck",[-6.207,.709,7.282],[.6135,-.114,.7713,.1251]],["L_UpperArm","L_Clavicle",[14.108,-0,-0],[.09,.267,-.0297,.959]],["L_Forearm","L_UpperArm",[28.58,-0,-0],[0,-0,-.1794,.9838]],["L_Hand","L_Forearm",[27.092,-0,0],[-.7148,.0124,.036,.6983]]],C:{repos:[2.7333333492279053,41,0],marche:[1.2000000476837158,18,3936],travail:[11.633333206176758,174,5664]},m:[[3418,14316,0,103828],[3146,14124,103828,97460]],g:201288};var oi=new wt,cs=new wt,Pu=new wt,Iu=new oe,bv=new oe,Bc=Ai.os.length,Fc=Bc*4+4,ho=Object.fromEntries(Ai.os.map((i,e)=>[i[0],e])),Oc=async()=>{let[i,e,t]=await Promise.all([fetch("quai/dockers.bin?v=1").then(n=>{if(!n.ok)throw Error("dockers");return n.arrayBuffer()}),...[1,2].map(n=>new Vt().loadAsync("quai/docker"+n+".webp?v=1"))]);for(let n of[e,t])n.colorSpace=_t,n.anisotropy=2;return{b:i,t:[e,t],g:new Int16Array(i.slice(Ai.g))}},Lu=null,Du=(i,e,t)=>{if(!Lu){let r=document.createElement("canvas");r.width=r.height=64;let s=r.getContext("2d"),o=s.createRadialGradient(32,32,2,32,32,32);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.45,"rgba(0,0,0,.62)"),o.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=o,s.fillRect(0,0,64,64),Lu=new qt(r)}let n=new Oe(new vt(i,e).rotateX(-Math.PI/2),new Ot({map:Lu,color:0,transparent:!0,opacity:t,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}));return n.renderOrder=12,n};function ls(i,e,{mat:t,cube:n}){let[r,s,o]=Ai.m[e],c=new Int16Array(i.b.slice(o,o+r*6)),a=new Uint16Array(i.b.slice(o+r*6,o+r*10)),l=new Uint16Array(i.b.slice(o+r*10,o+r*10+s*2)),u=o+r*10+s*2,f=new st,h=new Float32Array(r*3);for(let g=0;g<r*3;g++)h[g]=c[g]/150;f.setAttribute("position",new $e(h,3)),f.setAttribute("uv",new $e(a,2,!0)),f.setAttribute("normal",new $e(new Int8Array(i.b.slice(u,u+r*4)),4,!0)),f.setAttribute("skinIndex",new $e(new Uint8Array(i.b.slice(u+r*4,u+r*8)),4)),f.setAttribute("skinWeight",new $e(new Uint8Array(i.b.slice(u+r*8,u+r*12)),4,!0)),f.setIndex(new $e(l,1));let m=Ai.os.map(([g,,U,I])=>{let p=new Vr;return p.name=g,p.position.fromArray(U),p.quaternion.fromArray(I),p});Ai.os.forEach(([,g],U)=>{g&&m[ho[g]].add(m[U])});let x=new Lt({map:i.t[e]});x.onBeforeCompile=g=>t(g,n);let E=new Ls(f,x);E.add(m[0]),E.updateMatrixWorld(!0),E.bind(new Ds(m)),E.frustumCulled=!1,E.receiveShadow=!0;let v=new ft;E.scale.setScalar(.01),v.add(E);let d=Du(1.15,1.15,.55);d.position.y=.022,v.add(d);let b=(g,U,I,p)=>{let[y,M,S]=Ai.C[g],L=(U/y%1+1)%1*M,G=L|0,O=S+G*Fc,re=S+(G+1)%M*Fc,C=I*4,q=i.g;return p.set(q[O+C],q[O+C+1],q[O+C+2],q[O+C+3]).normalize(),Pu.set(q[re+C],q[re+C+1],q[re+C+2],q[re+C+3]).normalize(),p.slerp(Pu,L-G)},P=(g,U,I)=>{let[p,y,M]=Ai.C[g],S=(U/p%1+1)%1*y,L=S|0,G=i.g;return(G[M+L*Fc+Bc*4+I]*(1-S+L)+G[M+(L+1)%y*Fc+Bc*4+I]*(S-L))/100};return{G:v,os:ho,mesh:E,bone:g=>m[ho[g]],pose(g,U,I,p,y){for(let M=0;M<Bc;M++)b(I,p,M,oi),y<1&&(b(g,U,M,cs),oi.copy(cs.slerp(oi,y))),m[M].quaternion.copy(oi);for(let M=0;M<3;M++){let S=P(I,p,M),L=y<1?P(g,U,M)*(1-y)+S*y:S;m[0].position.setComponent(M,L)}},plie(g,U){m[ho[g]].quaternion.multiply(oi.setFromAxisAngle(Iu.set(0,0,1),U))},vise(g,U,I,p,y=1){if(y<=0)return;let M=m[ho[g]];v.updateMatrixWorld(!0),M.getWorldQuaternion(oi),Iu.set(1,0,0).applyQuaternion(oi),cs.setFromUnitVectors(Iu,bv.set(U,I,p).normalize()),cs.slerp(Pu.identity(),1-y),cs.multiply(oi),M.parent.getWorldQuaternion(oi),M.quaternion.copy(oi.invert().multiply(cs))}}}async function Ld(i,{mat:e,cube:t,outils:n}){let{L:r,met:s,bo:o,tige:c,M:a,tracteur:l,ROUES:u,formeRoue:f,remorque:h,marque:m,fab:x,RA:E}=n,v=new ft,d="#cfc8b6",b="#1d4f6e",P="#3d4447",g="#15181a",U=[[.62,.54,.42],[.62,.54,.42],[1.5,1.28,.96],[.46,.39,.29],[.95,.98,1],[.5,.43,.33]].map(X=>new oe(...X)),I=x(0,U,1),p=[],y=[],M=(...X)=>o(...X,p),S=(...X)=>o(...X,y),L=(X,$,se,B,Z=13,te=8)=>c(X,$,se,B,Z,te,p),G=-27.6,O=.95,re=-92,C=E;M(C-11.5,C-5.9,-1.6,8.2,G-.5,G,b,13),M(C+5.9,C+11.5,-1.6,8.2,G-.5,G,b,13),M(C-5.9,C+5.9,-1.6,O-.02,G-.5,G,b,13),M(C-5.9,C+5.9,7,8.2,G-.5,G,b,13);for(let X of[-1,1])M(C+X*11.5-.2,C+X*11.5+.2,-1.6,8.2,-140,G,b,13);M(C-11.7,C+11.7,8.2,8.5,-140,G+.3,"#8a1c10",13),M(C-11.3,C+11.3,8.5,11.2,-138,G-.3,d,13),M(C-11.6,C+11.6,11.2,11.4,-138,G+.2,"#9b978c",13),M(C-10.6,C+10.6,11.4,14.1,-134,G-4.5,d,13),M(C-11,C+11,14.1,14.3,-134,G-3.6,"#9b978c",13),M(C-9.4,C+9.4,14.3,17,-128,G-11,d,13),M(C-9.8,C+9.8,17,17.2,-128,G-10.2,"#9b978c",13);for(let[X,$,se]of[[9.3,G-.28,9.8],[12.1,G-4.48,9],[15,G-10.98,8]])for(let B=-se;B<=se-1;B+=1.95)(X>10||Math.abs(B+.6)>4.4)&&M(C+B,C+B+1.15,X,X+1.05,$,$+.02,"#c98a3a",15);let q=(X,$,se)=>{for(let B of[.5,1])L([C-se,X+B,$],[C+se,X+B,$],.025,"#d8d2c0",13,4);for(let B=-se;B<=se;B+=1.6)L([C+B,X,$],[C+B,X+1,$],.025,"#d8d2c0",13,4)};q(11.4,G+.1,11.4),q(14.3,G-3.7,10.8),q(17.2,G-10.3,9.6),M(C-2.6,C+2.6,17.2,23.5,-62,-54,b,13),M(C-2.7,C+2.7,20,21.6,-62.1,-53.9,"#e0a52c",13),M(C-2.75,C+2.75,23.5,24,-62.2,-53.8,g,13),L([C,17.2,-44],[C,25,-44],.16,"#d8d2c0"),L([C-2,23,-44],[C+2,23,-44],.06,"#d8d2c0"),M(C-6.15,C-5.75,O,7.1,G-.6,G+.12,"#000000",16),M(C+5.75,C+6.15,O,7.1,G-.6,G+.12,"#000000",16),M(C-6.15,C+6.15,6.95,7.35,G-.6,G+.12,"#a8690f",13),M(C-5.4,C+5.4,O-.18,O+.03,G-.3,-24.2,"#565b5c",5);for(let X of[-1,1])L([C+X*5.5,O,-25],[C+X*5.95,6.8,G],.05,g,5),M(C+X*6.9-.25,C+X*6.9+.25,5.6,6,G,G+.25,g,13),M(C+X*6.9-.2,C+X*6.9+.2,5.64,5.96,G+.25,G+.27,"#f0dcae",15),L([C+X*9.3,1.2,G],[C+X*15,.5,-1.2],.045,"#9a8a68",9,6);M(C-3.7,C+3.7,8.72,11,G-.3,G-.18,b,13);for(let X=re;X<G-.5;X+=3.2)S(C-10.9,C+10.9,O-.2,O,X,X+3.2,"#4d5250",5);for(let X of[-1,1]){S(C+X*11-.1,C+X*11+.1,O,7,re,G-.5,d,13);for(let $=re+1;$<G-1;$+=3.2)S(C+X*10.7-.2,C+X*10.7+.2,O,6.9,$-.1,$+.1,"#b0aa9a",13);for(let $ of[2,2.25])S(C+X*10.5-.05,C+X*10.5+.05,$,$+.08,re,G-.6,"#8a1c10",13)}S(C-11,C+11,6.9,7.1,re,G-.5,"#b0aa9a",13);for(let X=re+1;X<G-1;X+=3.2)S(C-11,C+11,6.45,6.9,X-.1,X+.1,"#9a9486",13);for(let X of[-7,-2.2,2.2,7])for(let $=re+2.4;$<G-1.5;$+=6.4)S(C+X-.12,C+X+.12,6.32,6.42,$-.9,$+.9,g,13),S(C+X-.09,C+X+.09,6.28,6.33,$-.85,$+.85,"#fff0cf",15);S(C-11,C+11,O,7,re-.2,re,d,13);for(let X of[-8.9,-5.3,-1.8,1.8,5.3,8.9])S(C+X-.06,C+X+.06,O,O+.006,re+2,G-1.5,"#b8922c",5);for(let X of[-10.6,-7.1,-3.55,0,3.55,7.1,10.6])for(let $=re+4;$<G-2;$+=4.8)S(C+X-.12,C+X+.12,O,O+.012,$-.12,$+.12,g,5);let J=(X,$,se,B=a)=>{let Z=r.length,te=u.length;X();let he=pt(r.splice(Z)),z=u.splice(te),T=new ft;T.add(new Oe(he,B));let V=new on(f(),B,z.length),N=new je;return z.forEach(([H,ce,Y,ie,ee],j)=>V.setMatrixAt(j,N.compose(new oe(H,ce,Y),new wt,new oe(ee,ie,ie)))),V.frustumCulled=!1,T.add(V),se!=null&&T.add(m(se)),T.applyMatrix4($),T.traverse(H=>{H.receiveShadow=!0}),v.add(T),T},k=(X,$,se,B=0,Z=0)=>new je().makeTranslation(X,$,se).multiply(new je().makeRotationY(B)).multiply(new je().makeRotationX(Z)),K=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f"];[[-8.9,-79,1,0],[-8.9,-56.5,3,4],[8.9,-78,2,3],[8.9,-57.5,0,7],[-5.3,-74,4,2]].forEach(([X,$,se,B])=>J(()=>h(0,0,K[se],1,B),k(C+X*.98,O,$),B,I));let Q=Math.atan(O/24.9);if(i==="a")J(()=>{h(0,0,K[0],0,0),l(0,1.2,"#a8690f",1)},k(C,.36,-14.6,0,Q),0);else{J(()=>{h(0,0,K[1],0,1),l(0,1.2,"#a8690f",1)},k(C+.25,O,-40.6,Math.PI+.045),1,I);for(let se of[-69.5,-55.2])S(C-1.7,C+1.7,O+.007,O+.014,se-.08,se+.08,"#e0c04a",5);let X=await Oc(),$=ls(X,1,{mat:e,cube:U});$.mesh.material.onBeforeCompile=se=>{e(se,U),se.fragmentShader=se.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")},$.pose("repos",.4,"repos",.4,1),$.G.position.set(C+1.25,O,-60.4),$.G.rotation.y=-.12,v.add($.G),$.vise("L_UpperArm",1,.1,.12),$.vise("L_Forearm",1,.1,.1),$.vise("L_Hand",1,.1,.1),$.vise("R_UpperArm",-.5,-.8,.25),$.vise("R_Forearm",-.1,.35,.9)}for(let[X,$]of[[p,a],[y,I]]){let se=new Oe(pt(X),$);se.receiveShadow=!0,v.add(se)}{let X=document.createElement("canvas");X.width=1024,X.height=300;let $=X.getContext("2d");$.textAlign="center",$.textBaseline="middle",$.fillStyle="#efe8d6",$.font="700 150px Oswald",$.letterSpacing="18px",$.fillText("LA SARDINE",520,100),$.font="700 74px Oswald",$.letterSpacing="14px",$.fillText("MARSEILLE",520,232);let se=new qt(X);se.colorSpace=_t,se.anisotropy=4;let B=(Z,te,he,z)=>{let T=new Lt({map:se,transparent:!0,depthWrite:!1});T.onBeforeCompile=N=>e(N,t);let V=new Oe(new vt(Z,Z*.293),T);V.position.set(te,he,z),V.renderOrder=3,v.add(V)};B(4.9,C+8.75,3.4,G+.02),B(6.4,C,9.86,G-.16)}return v}var Sv=[{cle:"sifflet",nom:"Sifflet \xE0 bille",pour:"Placeur ro-ro",r:0,prix:160,v:[.3,.5,.7],dit:i=>`Le chauffeur r\xE9agit ${Math.round(i*100)} % plus vite`,txt:"M\xEAme les sourds se retournent."},{cle:"batons",nom:"B\xE2tons lumineux",pour:"Placeur ro-ro",r:0,prix:220,v:[.25,.4,.55],dit:i=>`Une rayure te co\xFBte ${Math.round(i*100)} % de moins`,txt:"Vol\xE9s \xE0 l\u2019a\xE9roport de Marignane, para\xEEt-il."},{cle:"visseuse",nom:"Visseuse neuve",pour:"Saisissage",r:1,prix:480,v:[.1,.2,.3],dit:i=>`Batterie jamais \xE0 plat, serre ${Math.round(i*100)} % plus vite`,txt:"Charg\xE9e. Oui, vraiment charg\xE9e."},{cle:"barre",nom:"Barre rallong\xE9e",pour:"Saisissage",r:0,prix:190,v:[.12,.22,.32],dit:i=>`Les cha\xEEnes demandent ${Math.round(i*100)} % de force en moins`,txt:"Un bout de tuyau, mais bien choisi."},{cle:"gants",nom:"Gants qui collent",pour:"Les twists",r:0,prix:200,v:[.08,.16,.24],dit:i=>`Le bac \xE0 twists pardonne ${Math.round(i*100)} cm de plus`,txt:"On les enl\xE8ve le soir, avec de la patience."},{cle:"talkie",nom:"Talkie-walkie",pour:"Les twists",r:1,prix:420,v:[.6,1.2,1.8],dit:i=>`${String(i).replace(".",",")} s de plus pour crier au portiqueur`,txt:"Canal 7. Le 8, c\u2019est la pizzeria."},{cle:"spanner",nom:"Spanner long",pour:"Les barres",r:0,prix:240,v:[.12,.22,.32],dit:i=>`Les ridoirs se serrent ${Math.round(i*100)} % plus vite`,txt:"Il ne rentre pas dans le vestiaire."},{cle:"siege",nom:"Si\xE8ge suspendu",pour:"Portiqueur",r:1,prix:650,v:[.14,.26,.38],dit:i=>`Le conteneur balance ${Math.round(i*100)} % de moins`,txt:"Ton dos te dit merci. Le conteneur aussi."},{cle:"camera",nom:"Cam\xE9ra de spreader",pour:"Portiqueur",r:1,prix:560,v:[4,8,12],dit:i=>`${i} s de plus avant de perdre des points`,txt:"On voit enfin ce qu\u2019on fait."},{cle:"thermos",nom:"Thermos de M\xE9m\xE9",pour:"Tous les postes",r:2,prix:1400,v:[.05,.08,.12],dit:i=>`Toutes tes paies, + ${Math.round(i*100)} %`,txt:"Personne ne sait ce qu\u2019il y a dedans."}],wv=[{cle:"pan",nom:"Pan bagnat",pour:"Une fois, au prochain poste",r:0,dit:()=>"Ta prochaine paie, + 30 %",txt:"L\u2019huile coule jusqu\u2019au coude."},{cle:"cafe",nom:"Caf\xE9 du foyer",pour:"Une fois, au prochain poste",r:0,dit:()=>"Tes \xE9toiles comptent double",txt:"La cuill\xE8re tient debout toute seule."}],Av=[{cle:"petrole",nom:"Gilet p\xE9trole",r:0,prix:180,c:["#12586b","#f2e3b8","#e9eef0"]},{cle:"rascasse",nom:"Gilet rascasse",r:0,prix:180,c:["#a32a1c","#ffb04a","#ece4d6"]},{cle:"minuit",nom:"Gilet minuit",r:1,prix:520,c:["#1a2140","#5fd0e6","#dff6ff"]},{cle:"calanque",nom:"Gilet calanque",r:1,prix:520,c:["#1f9d8a","#fff2d2","#f4f7f4"]},{cle:"rose",nom:"Gilet flamant",r:1,prix:620,c:["#e0558a","#ffe27a","#fff4f4"]},{cle:"or",nom:"Gilet noir et or",r:2,prix:3200,c:["#15151a","#d9a93e","#ffe39a"]}],Tv=[{cle:"chauffe",nom:"Bleu de chauffe",r:0,prix:300,txt:"Il se lave tout seul au bout de dix ans."},{cle:"virage",nom:"Virage nord",r:0,prix:450,txt:"Pour les soirs de match, et les lendemains."},{cle:"boule",nom:"Dimanche au boulodrome",r:0,prix:600,txt:"Mauvaise foi incluse."},{cle:"mistral",nom:"Coupe-vent Mistral",r:1,prix:900,txt:"Il claque au vent, mais ne l\xE2che rien."},{cle:"cuir",nom:"Blouson de Karim",r:1,prix:1500,et:20,txt:"Il jure que c\u2019est du cuir."},{cle:"capitaine",nom:"Capitaine au long cours",r:2,prix:2800,et:34,txt:"Le navire est rest\xE9 \xE0 quai. L\u2019uniforme, non."},{cle:"costume",nom:"Costume de l\u2019Estaque",r:2,prix:5e3,et:52,txt:"Pour signer des papiers sans les lire.",hors:1},{cle:"legende",nom:"La L\xE9gende",r:2,prix:15e3,et:108,txt:"On t\u2019entend arriver sans que tu parles.",hors:1},{cle:"pyjama",nom:"Pyjama de garde",r:1,prix:0,seul:1,txt:"Embauche \xE0 six heures, r\xE9veil \xE0 moins cinq."},{cle:"touriste",nom:"Touriste perdu",r:1,prix:0,seul:1,txt:"Il cherche la plage depuis mardi."},{cle:"pasteque",nom:"Past\xE8que de juillet",r:1,prix:0,seul:1,txt:"Ne reste pas trop longtemps au soleil."},{cle:"sardine",nom:"Sardine fra\xEEche",r:1,prix:0,seul:1,txt:"Celle qui a bouch\xE9 le port, c\u2019est toi."},{cle:"homard",nom:"Homard de la rade",r:2,prix:0,seul:1,txt:"On \xE9vite de te parler de cuisson."},{cle:"disco",nom:"Fi\xE8vre du samedi",r:2,prix:0,seul:1,txt:"On te voit depuis le Frioul."},{cle:"scaphandre",nom:"Scaphandrier",r:2,prix:0,seul:1,txt:"Pour chercher le t\xE9l\xE9phone tomb\xE9 \xE0 l\u2019eau."},{cle:"roi",nom:"Roi du port",r:2,prix:0,seul:1,txt:"\xC9lu par lui-m\xEAme, \xE0 l\u2019unanimit\xE9."}],Ev=[{cle:"glaciere",nom:"Glaci\xE8re",r:0,prix:150,txt:"Trois gla\xE7ons, et beaucoup d\u2019optimisme."},{cle:"chaise",nom:"Chaise de camping",r:0,prix:220,txt:"Interdite sur le quai. Donc confortable."},{cle:"poste",nom:"Poste radio",r:1,prix:700,txt:"Il ne capte que les matchs perdus."},{cle:"gabian",nom:"Gaston le gabian",r:2,prix:2600,txt:"Il ne t\u2019aime pas. Il aime ton sandwich."}],fo=(i,e)=>i.map(t=>({...t,genre:e})),OM=[...fo(Sv,"matos"),...fo(wv,"coups"),...fo(Av,"gilets"),...fo(Tv,"tenues"),...fo(Ev,"decos")];var Dd=[[0,"Docker occasionnel",1],[4,"Nouveau docker",1.1],[10,"Docker",1.2],[20,"Chauffeur",1.3],[34,"Pointeur",1.4],[52,"Docker mensuel",1.55],[76,"Contrema\xEEtre",1.7],[108,"Chef de service",1.9],[150,"Directeur du port",2.2],[210,"L\xE9gende du port",2.6]],Rv=12,Nd=[{cle:"placeur",nom:"Placeur ro-ro",le:"Le placeur",et:0,x:2,paie:64,page:"placeur.html?v=7",mot:"Cinq remorques \xE0 ranger dans la cale"},{cle:"saisie",nom:"Saisissage",le:"Le saisissage des remorques",et:4,x:2,paie:87,page:"saisie.html?v=4",mot:"Quatre remorques \xE0 encha\xEEner dans la cale"},{cle:"twists",nom:"Les twists",le:"Le poste des twists",et:10,x:3,paie:104,page:"twist.html?v=4",mot:"Six bo\xEEtes sous le portique"},{cle:"barres",nom:"Les barres",le:"Le saisissage des conteneurs",et:10,x:3,paie:101,page:"barres.html?v=3",mot:"Quatre croix \xE0 serrer au spanner, \xE0 bord"},{cle:"grue",nom:"Portiqueur",le:"Le portique",et:20,x:4,paie:118,page:"grue.html?v=4",mot:"Cinq conteneurs, trente m\xE8tres plus bas"}],zc=i=>((i||{}).etoiles||0)+((i||{}).xp||0)/Rv,po=i=>Dd.filter(e=>i>=e[0]).pop(),Cv=i=>Dd.find(e=>i<e[0]),Ud=(i,e)=>zc(i)>=e.et||!!((i||{}).records||{})[e.cle],Fd=i=>{let e=Cv(i);if(!e)return 1;let t=po(i);return(i-t[0])/(e[0]-t[0])};var Pv={placeur:{x:-16.8,z:9.5,nom:"Farid",v:"#f0641c",b:"#3a3f47",c:"#f2f0ea",p:[.86,.74,.64],ba:"#17110d",k:0,t:1,dit:"J\u2019ai cinq remorques et pas de place. Tu me les ranges ?"},saisie:{x:-15.2,z:23,nom:"Ange",v:"#e9df2c",b:"#7c2f22",c:"#2f6fc0",p:[1.02,.95,.9],k:1,t:.96,dit:"Si \xE7a roule en mer, c\u2019est pour toi. Alors serre."},twists:{x:15.6,z:22.5,nom:"Marius",v:"#8fd03a",b:"#22344f",c:"#c8321f",p:[.98,.88,.82],ba:"#a7a29b",k:0,t:1.02,dit:"Six bo\xEEtes, vingt-quatre twists. Et tes doigts, garde-les."},barres:{x:-1.2,z:5.2,nom:"Mamadou",v:"#f08a1a",b:"#6a6a45",c:"#f0c224",p:[.56,.42,.35],k:0,t:1.07,dit:"En croix, et au spanner. La mer, elle pardonne pas."},grue:{x:11.8,z:9.8,nom:"Loulou",v:"#2b62b8",b:"#b7ab92",c:"#f2f0ea",p:[1,.92,.88],ba:"#5a3a22",k:1,t:.98,dit:"Trente m\xE8tres l\xE0-haut. T\u2019as pas le vertige, au moins ?"}},Nu=i=>[1,3,5].map(e=>parseInt(i.slice(e,e+2),16));function Iv(i,e){let t=i.image,n=1152,r=768,s=document.createElement("canvas");s.width=n,s.height=r;let o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(t,0,0,n,r);let c=o.getImageData(0,0,n,r),a=c.data,l=Nu(e.v),u=Nu(e.b),f=Nu(e.c),h=(x,E,v)=>{for(let d=0;d<3;d++)a[x+d]=Math.min(255,E[d]*v)};for(let x=0,E=0;x<r;x++)for(let v=0;v<n;v++,E+=4){let d=a[E],b=a[E+1],P=a[E+2],g=v/n;g>.667?x/r<.4?(a[E]=Math.min(255,d*e.p[0]),a[E+1]=Math.min(255,b*e.p[1]),a[E+2]=Math.min(255,P*e.p[2])):x/r>.49&&g<.84&&!(g>.785&&x/r<.64)&&h(E,f,Math.min(1.1,Math.max(d,b,P)/(e.k?190:232))):d>110&&b>90&&P<b*.55&&d>=b*.95?h(E,l,Math.min(1.15,d/246)):P>d*1.35&&P>34?h(E,u,Math.min(1.5,P/(e.k?130:140))):e.k&&x/r>.82&&d>P*1.15&&d>90&&(a[E]=d*e.p[0],a[E+1]=b*e.p[1],a[E+2]=P*e.p[2])}if(o.putImageData(c,0,0),e.ba){let x=e.k?.9135:.8315,E=.192,v=document.createElement("canvas");v.width=n,v.height=r;let d=v.getContext("2d");d.fillStyle=e.ba;for(let b=0;b<5200;b++){let P=Math.random()*Math.PI,g=.55+Math.random()*.55,U=x+Math.cos(P)*.04*g*1.15,I=E+Math.sin(P)*.06*g-.006;d.globalAlpha=.3+Math.random()*.3,d.fillRect(U*n,I*r,1.5,3.2)}for(let b=0;b<900;b++)d.globalAlpha=.4,d.fillRect((x+(Math.random()-.5)*.036)*n,(E-.0045+(Math.random()-.5)*.008)*r,1.5,2.4);o.drawImage(v,0,0)}let m=new qt(s);return m.colorSpace=_t,m.anisotropy=2,m.flipY=i.flipY,m}function Bd({D:i,mat:e,cube:t,J:n,cam:r}){let s=new ft,o=document.createElement("style");o.textContent=`@font-face{font-family:Marcellus;src:url(/assets/fonts/marcellus-latin-400-normal.woff2) format('woff2');font-display:swap}@font-face{font-family:Jost;src:url(/assets/fonts/jost-latin-400-normal.woff2) format('woff2');font-display:swap}
.haut{z-index:3}.haut>*{font-family:Jost,sans-serif;font-weight:400;letter-spacing:0}.haut #sous{font:400 21px Marcellus,serif;color:#f3d48e}#mot{font-family:Jost,sans-serif!important}
#prendre{position:fixed;left:0;right:0;bottom:0;z-index:2;padding:70px 26px calc(env(safe-area-inset-bottom) + 22px);background:linear-gradient(transparent,rgba(15,14,17,.82) 64px,rgba(15,14,17,.92));font:400 17px/1.35 Jost,sans-serif;color:#fff;text-align:center;opacity:0;visibility:hidden;transform:translateY(14px);transition:opacity .25s,transform .25s;pointer-events:none}#prendre.on{opacity:1;visibility:visible;transform:none}#prendre.on~#mot{opacity:0!important}#prendre h2{font:400 27px/1.15 Marcellus,serif;color:#f3d48e}#prendre p{max-width:420px;margin:6px auto 14px}#prendre a{pointer-events:auto;display:block;max-width:340px;margin:0 auto;min-height:52px;font:400 20px/50px Marcellus,serif;color:#fff;text-decoration:none;border:1px solid #f3d48e;border-radius:27px;touch-action:manipulation}#prendre a:active{background:rgba(243,212,142,.18)}#prendre a.non{border-color:rgba(255,255,255,.28);color:rgba(255,255,255,.78);font:400 17px/50px Jost,sans-serif}
@media (orientation:landscape) and (max-height:500px){#prendre{left:auto;width:360px;top:0;padding:0 calc(env(safe-area-inset-right) + 24px) 0 50px;display:flex;flex-direction:column;justify-content:center;background:linear-gradient(90deg,transparent,rgba(15,14,17,.82) 50px,rgba(15,14,17,.9))}#prendre a{width:100%}}`,document.head.append(o);let c=document.getElementById("mot"),a=document.getElementById("vue"),l=document.createElement("section");l.id="prendre",l.innerHTML="<h2></h2><p></p><a></a>",document.body.insertBefore(l,c);let[u,f,h]=l.children,m=()=>((window.COMPTE||{}).jeu||{}).docker||{},x=(M,S={})=>{let L=new Lt({color:M,...S});return L.onBeforeCompile=G=>e(G,t),L},E={placeur:M=>{let S=new Oe(new Ze(2.1,2.1,34,12),new Ot({color:"#ff7a2c",toneMapped:!1}));S.position.y=22;let L=new Oe(new Ze(2.4,2.4,16,12),x("#1b1c1f"));L.position.y=-2,M.add(S,L)},saisie:M=>{let S=new Oe(new Ze(4.4,4.4,17,14),x("#1f6f7c"));S.position.y=9;let L=new Oe(new Ze(1.4,2.6,11,10),x("#9aa0a5"));L.position.y=23;let G=new Oe(new Mt(4.6,5.4,17),x("#1b1c1f"));G.position.set(0,5,-9);let O=new Oe(new Mt(8,10,6),x("#1f6f7c"));O.position.set(0,5,-19),M.add(S,L,G,O),M.rotation.x=.3},twists:M=>{for(let L of[-3,7]){let G=new Oe(new Mt(8,7,12),x("#8b9298"));G.position.y=L,M.add(G)}let S=new Oe(new Ze(1.2,1.2,17,8),x("#d9a02c"));S.rotation.z=1.57,S.position.set(6,2,0),M.add(S)},barres:M=>{let S=new Oe(new Ze(1.9,1.9,150,10),x("#9aa0a5"));S.position.y=-4;let L=new Oe(new Bi(5,1.7,8,18,4.4),x("#9aa0a5"));L.position.y=74;let G=new Oe(new Ze(2.5,2.5,26,10),x("#d9a02c"));G.position.y=-62,M.add(S,L,G)},grue:M=>{let S=new Oe(new Mt(6,15,4),x("#1b1c1f"));S.position.y=5;let L=new Oe(new Ze(.6,.8,15,8),x("#1b1c1f"));L.position.set(-1.8,20,0);let G=new Oe(new Mt(6.4,5,4.4),x("#e0662a"));G.position.y=-1,M.add(S,L,G)}},v=Nd.map((M,S)=>{let L=Pv[M.cle],G=ls(i,L.k,{mat:e,cube:t});G.mesh.material.map=Iv(i.t[L.k],L),G.G.position.set(L.x,0,L.z),G.G.scale.setScalar(L.t),s.add(G.G);let O=new ft;return E[M.cle](O),O.position.set(8,0,3),O.traverse(re=>{re.frustumCulled=!1}),G.bone("R_Hand").add(O),{...M,...L,metier:M.nom,prenom:L.nom,d:G,h:O,w:0,ph:S*1.7}}),d=new oe,b=null,P=M=>{let S=n.x-M.x,L=n.z-M.z,G=Math.hypot(S,L)||1,O=3.1;return{x:Math.max(-19.8,Math.min(19.4,M.x+S/G*O)),z:Math.max(.6,Math.min(32.4,M.z+L/G*O)),a:Math.atan2(M.x-n.x<0?n.x-M.x:-(M.x-n.x),n.z-M.z)}};function g(M){n.va={p:M,...P(M)},c.classList.remove("on")}let U=null;a.addEventListener("pointerdown",M=>{n.va=null,U={id:M.pointerId,x:M.clientX,y:M.clientY,t:M.timeStamp}}),a.addEventListener("pointerup",M=>{if(!U||M.pointerId!==U.id)return;let S=U;if(U=null,M.timeStamp-S.t>420||Math.hypot(M.clientX-S.x,M.clientY-S.y)>12)return;let L=null,G=1e9;for(let O of v){let re=I(O);re&&M.clientX>re[0]&&M.clientX<re[2]&&M.clientY>re[1]&&M.clientY<re[3]&&re[4]<G&&(L=O,G=re[4])}L&&g(L)});let I=M=>{if(d.set(M.x,1.95,M.z).project(r),d.z>1)return null;let S=(d.x+1)/2*innerWidth,L=(1-d.y)/2*innerHeight;d.set(M.x,0,M.z).project(r);let G=(1-d.y)/2*innerHeight,O=Math.max(28,(G-L)*.26);return[S-O,Math.min(L,G-56),S+O,G,Math.hypot(n.x-M.x,n.z-M.z)]};function p(M){let S=m(),L=Ud(S,M),G=po(zc(S));u.textContent=M.prenom+", "+(M.cle==="grue"?"portiqueur":M.cle==="placeur"?"placeur ro-ro":M.cle==="saisie"?"saisisseur":M.cle==="twists"?"aux twists":"aux barres"),f.textContent=M.dit,h.textContent=L?"Prendre le poste, "+Math.round(M.paie*G[2])+" \u20AC":"Il faut \xEAtre "+po(M.et)[1].toLowerCase(),h.className=L?"":"non",L?h.href=M.page:h.removeAttribute("href")}window.COMPTE&&COMPTE.pret.then(()=>{b&&p(b)}),addEventListener("pageshow",M=>{M.persisted&&b&&p(b)});{let M=new URLSearchParams(location.search).get("retour"),S=v.find(L=>L.cle===(M==="twist"?"twists":M));if(S){let L=S.x>0?-1:1;n.x=Math.max(-19,Math.min(19,S.x+L*3.6)),n.z=Math.min(32,S.z+4.6),n.a=Math.atan2(n.x-S.x,n.z-S.z),n.b=-.06}}function y(M,S=.016){if(!window.__pret)return;if(n.va){let O=n.va,re=O.x-n.x,C=O.z-n.z,q=Math.hypot(re,C),J=Math.atan2(n.x-O.p.x,n.z-O.p.z),k=Math.atan2(Math.sin(J-n.a),Math.cos(J-n.a));n.a+=k*(1-Math.exp(-S*3.4)),n.b+=(-.05-n.b)*(1-Math.exp(-S*2.5)),(q<.25&&Math.abs(k)<.06||(O.n=(O.n||0)+S)>12)&&(n.va=null)}let L=null,G=4.6;for(let O of v){let re=n.x-O.x,C=n.z-O.z,q=Math.hypot(re,C);if(q<G&&(L=O,G=q),q>40)continue;O.w+=((q<9?1:0)-O.w)*Math.min(1,S*4),O.d.pose("repos",M+O.ph,"repos",M+O.ph,1);let J=O.d.G.rotation.y=Math.atan2(re,C),k=Math.cos(J),K=Math.sin(J),Q=(X,$,se)=>[X*k+se*K,$,-X*K+se*k];if(O.d.vise("R_UpperArm",...Q(-.34,-.9,.18),.9),O.d.vise("R_Forearm",...Q(-.1,-.18,1),.9),O.d.vise("R_Hand",...Q(0,-.05,1),.9),O.w>.01&&q>4.9){let X=.28*Math.sin(M*6);O.d.vise("L_UpperArm",...Q(.85,.25,.35),O.w),O.d.vise("L_Forearm",...Q(.15+X,1,.25),O.w),O.d.vise("L_Hand",...Q(X*1.4,1,.2),O.w)}}L!==b&&(b=L,L&&p(L),l.classList.toggle("on",!!L))}return window.__tab=M=>{let S=v[M];n.va=null,n.vx=n.vz=0,n.x=Math.max(-19,Math.min(19,S.x+(S.x>0?-1:1)*1.6)),n.z=Math.min(32,S.z+2.8),n.a=Math.atan2(n.x-S.x,n.z-S.z),n.b=-.05,b=null,y(0,.016);let L=h.getBoundingClientRect();return[L.left+L.width/2,L.top+L.height/2]},window.__tab.etat=()=>{let M=zc(m());return[po(M)[1],Math.floor(Fd(M)*100)]},window.__tab.P=v,window.__tab.boite=I,{G:s,vit:y}}var Gc=160,go=-3,us=14.406,dr=13.4,fr=17.6,kc=1.45,Uu=2.59,xo=i=>i<=0?0:i>=1?1:i*i*i*(i*(i*6-15)+10),mo=(i,e)=>{for(let t=1;t<i.length;t++)if(e<i[t][0]){let[n,r]=i[t-1],[s,o]=i[t];return r+(o-r)*xo((e-n)/(s-n))}return i[i.length-1][1]},Lv=[[0,fr],[4,fr],[9,us],[11,us],[17,fr],[25,fr],[40,kc],[65,kc],[69,0],[71,0],[79,8],[87,8],[94,0],[96,0],[100,kc],[125,kc],[139,fr],[148,fr],[154,us],[156,us],[160,fr]],Vc=[[0,go],[17,go],[29,dr],[135,dr],[147,go],[160,go]],Dv=i=>i>10&&i<70||i>95&&i<155;async function Od({X:i,YH:e,mat:t,cube:n,pile:r,met:s,bo:o,tige:c,M:a,chariot:l}){let u=new ft,f="#4a5054",h="#22272a",m=new Oe(pt(l),a);m.receiveShadow=!0,u.add(m);let x=[],E=(...te)=>o(...te,x);E(-5.9,5.9,.1,.42,-.35,.35,"#b0591a",13);for(let te of[-1,1]){E(te*5.95-.16,te*5.95+.16,.02,.4,-1.22,1.22,"#b0591a",13);for(let he of[-1.16,1.16])E(te*6.02-.12,te*6.02+.12,-.2,.25,he-.1,he+.1,h,13)}E(-1.9,1.9,.42,.95,-1,1,"#a8690f",13),E(-1.5,1.5,.95,1.25,-.8,.8,f,13);for(let te of[-1.36,1.36])for(let he of[-.85,.85]){let z=new Ze(.34,.34,.14,16);z.rotateX(Math.PI/2),z.translate(te,1.35,he),s(z,h,5,x)}let v=new Oe(pt(x),a);v.receiveShadow=!0;let d=r([[0,0,0,0]]);d.castShadow=!1,d.frustumCulled=!1,u.add(v,d);let b=new on(new Ze(.022,.022,1,4,1,!0),new Lt({color:"#15181a"}),8);b.frustumCulled=!1,u.add(b);let P=new je,g=new wt,U=new oe(0,1,0),I=new oe,p=new oe,y=new oe,M=new oe(1,1,1),S=[];(te=>{o(-.055,.055,-.045,.045,-.075,.075,"#8a8f8c",5,te);for(let he of[-1,1]){let z=new Ze(he>0?.022:.05,he>0?.05:.022,.07,8);z.translate(0,he*.08,0),s(z,"#b0761f",13,te)}c([.05,0,0],[.2,-.02,.03],.011,"#b0761f",13,5,te)})(S);let G=pt(S),O=[[-1,1],[-1,-1],[1,1],[1,-1]].map(([te,he])=>{let z=new Oe(G,a);return z.userData.c=[te*6.02,he*1.13],u.add(z),z}),re=Du(14.5,4.6,.5);re.position.set(i,.02,dr),u.add(re);let C=await Oc(),q=[-1,1].map((te,he)=>({s:te,d:ls(C,he,{mat:t,cube:n}),main:[0,1].map(()=>{let z=new Oe(G,a);return u.add(z),z})}));for(let te of q)u.add(te.d.G);let J=1.18,k=1.42,K=(te,he)=>{let z=[],T=[i+te*7.1,17],V=[i+te*8,16.72],N=[i+te*6.72,dr+1.13],H=[i+te*6.72,dr-1.13],ce=Math.atan2(-te,0),Y=0,ie=T,ee=Math.atan2(-te*.8,-1),j=D=>{D>Y&&z.push([Y,D,"repos",...ie,...ie,ee]),Y=Math.max(Y,D)},le=(D,ue)=>{let R=Math.hypot(D[0]-ie[0],D[1]-ie[1]),fe=Math.atan2(D[0]-ie[0],D[1]-ie[1]);z.push([Y,Y+R/J+.25,"marche",...ie,...D,fe]),Y+=R/J+.25,ie=D,ee=ue},de=(D,ue)=>(z.push([Y,Y+ue,D,...ie,...ie,ee]),Y+=ue,Y),_={};j(41.8+he),le(N,ce),_.r1=de("travail",4.4)-.5,le(H,ce),_.r2=de("travail",4.4)-.5;let F=[i+te*7.7,dr+1.9];return le(F,0),le(V,0),_.b=de("bac",1.9)-.7,le(T,Math.atan2(-te*.8,-1)),te<0&&(j(62.6),de("signe",2.3)),j(101.6+he),le(V,0),_.p=de("bac",1.9)-.8,le(F,0),le(H,ce),_.m2=de("travail",4.4)-.9,le(N,ce),_.m1=de("travail",4.4)-.9,le(T,Math.atan2(-te*.8,-1)),te<0&&(j(122.4),de("signe",2.3)),_.fin=Y,j(Gc),{S:z,e:_}};for(let te of q)Object.assign(te,K(te.s,te.s<0?0:.7));let Q=(te,he,z)=>{let T=z-he[0];return he[2]==="marche"?["marche",X(he,z)/k*1.2+te.s*.2]:he[2]==="travail"?["travail",1.9+T]:he[2]==="bac"?["travail",7.5+T*.5]:["repos",z+te.s]},X=(te,he)=>Math.hypot(te[5]-te[3],te[6]-te[4])*$(te,he),$=(te,he)=>{let z=Math.min(1,Math.max(0,(he-te[0])/(te[1]-te[0])));return z+.35*Math.sin(z*2*Math.PI)/(2*Math.PI)*-1},se=(te,he,z)=>{let T=(he-te)%(2*Math.PI);return T>Math.PI&&(T-=2*Math.PI),T<-Math.PI&&(T+=2*Math.PI),te+T*z},B=(te,he,z)=>{let T=te.S,V=T.findIndex(Me=>he<Me[1]);V<0&&(V=T.length-1);let N=T[V],H=T[V?V-1:0],ce=he-N[0],Y=xo(ce/.38),[ie,ee]=Q(te,H,Math.min(he,H[1])),[j,le]=Q(te,N,he),de=te.d;de.pose(ie,ee,j,le,V?Y:1);let _=$(N,he);de.G.position.set(N[3]+(N[5]-N[3])*_,0,N[4]+(N[6]-N[4])*_),de.G.rotation.y=se(H[7],N[7],xo(ce/.55));let F=Me=>(N[2]===Me?Y:0)+(H[2]===Me&&V?1-Y:0),D=F("bac");D>0&&(de.plie("Spine",.34*D),de.plie("Spine1",.2*D));let ue=N[2]==="signe"?xo(ce/.5)*(1-xo((ce-1.8)/.5)):0;ue>0&&(de.vise("R_UpperArm",-.25*Math.cos(de.G.rotation.y),1,.25*Math.sin(de.G.rotation.y),ue),de.vise("R_Forearm",.05,1,0,ue));let R=F("repos");R>0&&z>3&&de.plie("Neck",-.34*R*Math.min(1,(z-3)/8)),de.G.updateMatrixWorld(!0);let fe=te.e,ye=[he>fe.r1&&he<fe.b||he>fe.p&&he<fe.m2,he>fe.r2&&he<fe.b||he>fe.p&&he<fe.m1];te.main.forEach((Me,xe)=>{Me.visible=ye[xe],ye[xe]&&(de.bone(xe?"L_Hand":"R_Hand").matrixWorld.decompose(Me.position,Me.quaternion,I),Me.position.add(I.set(8,-2,0).multiplyScalar(.01).applyQuaternion(Me.quaternion)))})},Z=te=>(mo(Vc,te+.35)-2*mo(Vc,te)+mo(Vc,te-.35))/.1225;return u.userData.vit=te=>{let he=(te%Gc+Gc)%Gc,z=mo(Lv,he),T=mo(Vc,he),V=Math.max(4,e-z-Uu-1.6),N=-Z(he)*V/9.81*.62;for(let le of[29,147])he>le&&(N+=.16*Math.exp(-(he-le)/2.6)*Math.sin(1.05*(he-le))*Math.min(1,he-le));(z<.3||z<us+.5&&T<0)&&(N*=.1);let H=T+N,ce=i+.02*Math.sin(he*.5)*Math.min(1,z);m.position.z=T,v.position.set(ce,z+Uu,H);let Y=Dv(he),ie=he<=10||he>=155;d.position.set(Y?ce:i,Y?z:ie?us:0,Y?H:ie?go:dr);let ee=d.position.y,j=0;for(let le of[-1.36,1.36])for(let de of[-.85,.85])for(let _ of[-.3,.3]){I.set(i+le*1.9+_,e-.4,T+de*2.1),p.set(ce+le+_,z+Uu+1.35,H+de),y.copy(I).sub(p);let F=y.length();g.setFromUnitVectors(U,y.multiplyScalar(1/F)),M.set(1,F,1),P.compose(I.add(p).multiplyScalar(.5),g,M),b.setMatrixAt(j++,P)}b.instanceMatrix.needsUpdate=!0,re.material.opacity=ee<12?.72*Math.exp(-ee/2.1):0,re.visible=ee<12;for(let le of q)B(le,he,ee);O.forEach((le,de)=>{let _=q[de>>1].e,F=de&1;le.visible=he<(F?_.r2:_.r1)||he>(F?_.m2:_.m1),le.position.set(d.position.x+le.userData.c[0],ee-.05,d.position.z+le.userData.c[1])})},u.userData.hommes=q,u.userData.D=C,u.userData.vit(0),u}async function zd({mat:i,cube:e,temps:t,pile:n,outils:r}){let{L:s,met:o,bo:c,tige:a,M:l,MP:u,tracteur:f,ROUES:h,formeRoue:m,profil:x}=r,E=new ft,v=[],d=3,b=21.3,P="#a8721a",g="#8f6118",U="#4a5054",I="#22272a",p="#b9b3a4",y="#6d675c",M=(...T)=>c(...T,v),S=(T,V,N,H,ce=13,Y=8,ie)=>a(T,V,N,H,ce,Y,v,ie),L=(T,V,N="#a8790f")=>{let H=Math.hypot(V[0]-T[0],V[1]-T[1],V[2]-T[2]),ce=Math.max(1,Math.round(H/2));for(let Y of[.55,1.05])S([T[0],T[1]+Y,T[2]],[V[0],V[1]+Y,V[2]],.022,N,13,4);for(let Y=0;Y<=ce;Y++){let ie=Y/ce,ee=T[0]+(V[0]-T[0])*ie,j=T[1]+(V[1]-T[1])*ie,le=T[2]+(V[2]-T[2])*ie;S([ee,j,le],[ee,j+1.05,le],.022,N,13,4)}},G=29,O=46,re=(T,V,N,H=P,ce=g)=>{let ie=[T-8.4,T+8.4];for(let de of ie)for(let _ of[d,b]){M(de-.65,de+.65,2.3,G+1.6,_-.75,_+.75,H,13.4),M(de-.95,de+.95,2.1,3.1,_-.9,_+.9,ce,13.4);for(let F of[9,15.5,22.5])M(de-.7,de+.7,F,F+.18,_-.8,_+.8,ce,13.4)}for(let de of[d,b]){M(T-8.4,T+8.4,2.5,3.9,de-.55,de+.55,H,13.4),M(T-8.4,T+8.4,G-.2,G+1.5,de-.6,de+.6,H,13.4);for(let _ of ie){M(_-2.9,_+2.9,1.45,2.15,de-.42,de+.42,ce,13.4);for(let F of[-1,1]){M(_+F*1.5-1.15,_+F*1.5+1.15,.62,1.5,de-.36,de+.36,"#000000",16);for(let D of N?[-.62,.62]:[0]){let ue=new Ze(.4,.4,.2,N?18:8);if(ue.rotateX(Math.PI/2),ue.translate(_+F*1.5+D,.41,de),o(ue,"#6a6c6a",5,v),N){let R=new Ze(.47,.47,.05,18);R.rotateX(Math.PI/2),R.translate(_+F*1.5+D,.41,de+.11),o(R,U,5,v);let fe=new Ze(.15,.15,.52,10);fe.rotateX(Math.PI/2),fe.translate(_+F*1.5+D,.41,de),o(fe,I,5,v)}}}}if(N)for(let _ of[-1,1])S([T+_*(8.4+2.9),.95,de],[T+_*(8.4+3.5),.95,de],.13,I,9,12),M(T+_*(8.4+2.75)-.1,T+_*(8.4+2.75)+.1,.5,1.45,de-.4,de+.4,"#8a1c10",13)}for(let de of ie)M(de-.55,de+.55,12.6,14.1,d,b,H,13.4),M(de-.5,de+.5,G-.2,G+1.3,d,b,H,13.4),S([de,14,d+.5],[de,G-.2,(d+b)/2],.34,H,13.4,12),S([de,14,b-.5],[de,G-.2,(d+b)/2],.34,H,13.4,12);let ee=G+1.5,j=ee+1.9;for(let de of[-1,1]){let _=T+de*2.9;M(_-.45,_+.45,ee,j,0,34,H,13.4),V?S([_,j-.9,0],[_,j+24.6,-5.2],.62,H,13.4,8):M(_-.45,_+.45,ee,j-.1,-25,-.25,H,13.4)}if(!V)for(let de of[-25,-17,-8,-1.5])M(T-2.9,T+2.9,ee+.3,j-.3,de,de+.6,ce,13.4);for(let de of[9,26,33.3])M(T-2.9,T+2.9,ee+.3,j-.3,de,de+.6,ce,13.4);let le=5.2;for(let de of[-1,1]){let _=T+de*2.7;S([T+de*8.4,G+1.4,d],[_,O,le],.42,H,13.4,12,.34),S([_,O,le],[T+de*8.4,G+1.4,b],.24,H,13.4,10),S([_,O,le],[T+de*2.9,j,32],.1,ce,13.4,6),V?S([_,O,le],[T+de*2.9,j+20,-4.3],.1,ce,13.4,6):(S([_,O,le],[T+de*2.9,j,-11],.1,ce,13.4,6),S([_,O,le],[T+de*2.9,j,-23],.1,ce,13.4,6))}M(T-3.2,T+3.2,O-.35,O+.45,le-.5,le+.5,H,13.4),M(T-4.9,T+4.9,38.6,39.2,d+.9,d+1.5,ce,13.4),M(T-3.5,T+3.5,j,j+.25,15,29,U,13),M(T-3.2,T+3.2,j+.25,j+4.4,16,28,p,13),M(T-3.4,T+3.4,j+4.4,j+4.65,15.8,28.2,"#1c4a5c",13)},C=35.2,q=8.4,J=G+1.5,k=J+1.9;re(C,!1,!0);{for(let T of[-1,1])L([C+T*3.75,k,-24.5],[C+T*3.75,k,14.6]),M(C+T*3.35,C+T*3.35+.9*(T>0?1:0)+(T<0?-0:0)+.02,k-.08,k,-24.6,15,U,13);L([C-3.9,k+.25,15],[C-3.9,k+.25,29]);for(let T=17.5;T<27;T+=2.2)M(C-3.23,C-3.19,k+2,k+3.1,T,T+1.3,"#000000",14);for(let T=0;T<7;T++)M(C-3.24,C-3.19,k+.7+T*.13,k+.77+T*.13,20,24,I,13);L([C-q-.55,14.1,d+.9],[C-q-.55,14.1,b-.9]),L([C+q+.55,14.1,d+.9],[C+q+.55,14.1,b-.9]);{let T=C-q-1.55,V=b-5.6,N=b-1.1,H=3.1,ce=1,Y=6,ie=(G-3.1+.6)/Y;M(T-.5,T+.9,H-.08,H,N-.1,N+1.1,U,13);for(let ee=0;ee<Y;ee++){let j=ce>0?N:V,le=ce>0?V:N,de=T+(ee%2?.42:-.42);for(let F of[-.34,.34])S([de+F,H,j],[de+F,H+ie,le],.07,g,13,5);for(let F=1;F<15;F++){let D=F/15,ue=j+(le-j)*D;M(de-.34,de+.34,H+ie*D-.02,H+ie*D+.02,ue-.13,ue+.13,U,13)}L([de+(ee%2?.36:-.36),H,j],[de+(ee%2?.36:-.36),H+ie,le]),H+=ie;let _=ce>0?V-1.1:N;M(T-.85,T+.85,H-.08,H,_,_+1.1,U,13),L([T-.85,H,_],[T-.85,H,_+1.1]),S([T+.85,H-.06,_+.5],[C-q,H-.06,_+.5],.06,g,13,5),ce=-ce}}{let T=[C-q+4.4,5.9,d+.95];for(let N of[-.22,.22]){let H=new Bi(1.75,.06,6,36);H.translate(T[0],T[1],T[2]+N),o(H,g,13,v);for(let ce=0;ce<5;ce++){let Y=ce*.6283;S([T[0]-Math.cos(Y)*1.72,T[1]-Math.sin(Y)*1.72,T[2]+N],[T[0]+Math.cos(Y)*1.72,T[1]+Math.sin(Y)*1.72,T[2]+N],.035,g,13,4)}}let V=new Ze(1.25,1.25,.34,28);V.rotateX(Math.PI/2),V.translate(...T),o(V,"#17191b",9,v),M(T[0]-.3,T[0]+.3,3.9,5.8,d+.5,d+.75,g,13),S([T[0]-1.25,T[1],T[2]],[T[0]-1.25,.05,T[2]+.1],.04,"#17191b",9,6)}M(C-q+.66,C-q+1.3,3.9,5.7,b-.5,b+.4,"#8f8a7c",13);for(let T of[-1,1])for(let V of[6.5,17.5])M(C+T*(q-.7)-.25,C+T*(q-.7)+.25,12.15,12.6,V-.4,V+.4,I,13),M(C+T*(q-.7)-.2,C+T*(q-.7)+.2,12.1,12.16,V-.34,V+.34,"#f0dcae",15);for(let T of[-20,-5,26])for(let V of[-1,1])M(C+V*2.9-.3,C+V*2.9+.3,J-.45,J,T-.4,T+.4,I,13),M(C+V*2.9-.25,C+V*2.9+.25,J-.5,J-.44,T-.34,T+.34,"#f0dcae",15);for(let T of[-2.7,2.7]){let V=new zt(.22,12,8);V.translate(C+T,O+.75,5.2),o(V,"#d0200f",15,v)}for(let T of[C-q,C+q])for(let V of[d,b])M(T-.67,T+.67,3.9,5.3,V-.77,V+.77,"#000000",16)}function K(T){return T}let Q=13.4,X=[];{let T=(...ie)=>c(...ie,X);T(C-3.3,C+3.3,J-.55,J-.1,0-2.6,0+2.6,U,13);for(let ie of[-1,1])for(let ee of[-2,2])T(C+ie*2.9-.5,C+ie*2.9+.5,J-.1,J+0,0+ee-.3,0+ee+.3,I,5);let N=C-3.6,H=C-1.2,ce=0-5.4,Y=0-2.9;T(N,H,J-3.4,J-.55,ce,Y,p,13),T(N-.04,H+.04,J-3,J-1.35,ce-.03,Y+.03,"#000000",14);for(let ie of[N,H])for(let ee of[ce,Y])T(ie-.06,ie+.06,J-3.4,J-.55,ee-.06,ee+.06,p,13);T(N-.15,H+.15,J-.6,J-.45,ce-.15,Y+.15,"#1c4a5c",13),T(C-3.3,C-1,J-.5,J-.2,ce,-2,U,13)}let $=await Od({X:C,YH:J,mat:i,cube:e,pile:n,met:o,bo:c,tige:a,M:l,chariot:X});E.add($),E.userData.man=$,M(22.2,170,-.02,.012,b-.16,b+.16,"#1d1b19",9),M(22.2,170,0,.045,b-.035,b+.035,"#8b8a86",5);for(let T of[d,b])M(22.3,22.75,0,1.25,T-.45,T+.45,"#000000",16),S([22.75,1,T],[23,1,T],.16,I,9,12),M(21.5,22.4,0,.5,T-.35,T+.35,y,17);let se=21;for(let T=1;T<33;T+=2.06){if(T>10.1&&T<16.2)continue;let V=s.length;x(T,T+1.98,se),v.push(...s.splice(V))}{M(se-.22,se+.22,0,1.05,10-.22,10+.18,"#a8690f",13),M(se-.25,se+.25,1.05,1.12,10-.25,10+.21,I,13);for(let V=0;V<13;V++)M(se-.04,se+.04,.9,1.02,10+.25+V*.48,10+.25+(V+1)*.48,V%2?"#9d978a":"#8a1c10",13);S([se,0,10+6.5],[se,.9,10+6.5],.035,"#2b3134",5)}for(let T of[3.3,5.3,26.6,28.9])S([se+.02,0,T],[se+.02,3.3,T],.045,"#7b8080",5,8);{let T=[];for(let V=0;V<2;V++)for(let N=0;N<2;N++)for(let H=0;H<[[4,3],[3,4]][V][N];H++)T.push([88+V*2.62,H*2.602,12+N*12.8,-Math.PI/2]);E.add(n(T))}re(118,!0,!1,"#5f6c72","#525e63");{let T=(V,N,H,ce,Y="#9a8433")=>M(V,N,.004,.011,H,ce,Y,5);for(let V of[11.55,15.25])for(let N=22;N<84;N+=4.2)T(N,N+2.6,V-.07,V+.07);for(let V of[26.5,64]){T(V,V+2.2,Q-.09,Q+.09,"#a8a294");for(let N of[-1,1])for(let H=0;H<7;H++)T(V-.62+H*.12,V-.48+H*.12,Q+N*(.06+H*.07)-.05,Q+N*(.06+H*.07)+.05,"#a8a294")}for(let V of[b-2.3,b+1.9])T(C-q-3.6,C+q+3.6,V-.06,V+.06);for(let V=C-q-3.4;V<C+q+3;V+=1.5)for(let N of[b-2.1,b+1.05])for(let H=0;H<5;H++)T(V+H*.16,V+.3+H*.16,N+H*.16,N+.17+H*.16)}{let T=(N,H,ce)=>{M(N-.62,N+.62,.14,.2,H-.42,H+.42,ce,13);for(let Y of[-1,1])M(N+Y*.6-.03,N+Y*.6+.03,.14,.86,H-.42,H+.42,ce,13),M(N-.62,N+.62,.14,.86,H+Y*.4-.03,H+Y*.4+.03,ce,13),M(N+Y*.45-.08,N+Y*.45+.08,0,.14,H-.42,H+.42,I,13);for(let Y=0;Y<16;Y++){let ie=Y*37%16/16-.5,ee=Y*53%16/16-.5;M(N+ie*1-.07,N+ie*1+.07,.68+Y%3*.05,.8+Y%3*.05,H+ee*.62-.05,H+ee*.62+.05,Y%4?"#8a6a2a":"#5c5f5e",5)}};T(23.1,26.2,"#2c5a78"),T(24.6,26.25,"#8a1c10"),T(C-8,17.6,"#2c5a78"),T(C+8,17.6,"#2c5a78");let V=(N,H,ce=0)=>{for(let Y of[-.5,0,.5])M(N-.6,N+.6,ce+.02,ce+.1,H+Y-.05,H+Y+.05,"#6a4c2c",9);for(let Y=0;Y<6;Y++)M(N-.6+Y*.21,N-.45+Y*.21,ce+.1,ce+.13,H-.5,H+.5,"#8a6a42",9)};V(23.2,29.2),V(23.2,29.2,.13),V(23.25,29.15,.26),V(25.1,29.3);for(let[N,H,ce,Y]of[[-.55,0,-.45,.45],[.04,.56,-.45,.02],[.04,.56,.06,.46]])M(25.1+N,25.1+H,.13,.13+(N<0?.78:ce<0?.55:.62),29.3+ce,29.3+Y,N<0?"#7d6038":"#8f7045",9);for(let N of[.35,.72])M(24.54,25.11,0+N,N+.05,28.84,29.76,"#4a3a22",9);for(let N=0;N<4;N++){let H=new Bi(.38,.15,8,20);H.rotateX(Math.PI/2),H.translate(27+N%2*.05,.15+N*.28,29.1+N%3*.04),o(H,"#17191b",9,v)}M(28.6,31,.16,.24,27.9,29.5,U,13),M(28.8,29,0,.16,27.9,29.5,I,13),M(30.6,30.8,0,.16,27.9,29.5,I,13);for(let[N,H,ce,Y]of[[28.6,27.9,31,27.9],[28.6,29.5,31,29.5],[28.6,27.9,28.6,29.5],[31,27.9,31,29.5]])L([N,.24,H],[ce,.24,Y],"#b8860f");for(let[N,H]of[[28.6,27.9],[31,27.9],[28.6,29.5],[31,29.5]])S([N,.2,H],[29.8,2.5,28.7],.03,I,5,6);for(let N=0;N<6;N++)S([28.9+N*.12,.27,28.9],[30.9,.27+N*.02,28.3+N*.1],.02,"#7d8282",5,5);for(let[N,H]of[[23.4,16.3],[26.2,16.5],[30.9,16.5],[24.6,10.5],[28.2,10.4]])M(N-.19,N+.19,0,.04,H-.19,H+.19,I,9),S([N,.04,H],[N,.66,H],.14,"#b5401a",9,12,.03),S([N,.3,H],[N,.43,H],.098,"#c9c2b0",9,12,.073);{let H=24.099999999999998;M(25.2-1.15,25.2+1.15,0,.15,H-1.05,H+1.05,y,17),M(25.2-1.05,25.2+1.05,.15,2.55,H-.95,H+.95,"#8f8a7c",13),M(25.2-1.07,25.2+.4,1.15,2.1,H-.97,H+.97,"#000000",14);for(let[ce,Y]of[[-.8,-.29],[-.25,.26],[.3,.8]])M(25.2-1.076,25.2-1.068,1.25,2,H+ce,H+Y,"#8a5a24",15);for(let ce=0;ce<5;ce++)M(25.2-1.084,25.2-1.077,1.8+ce*.04,1.825+ce*.04,H-.8,H-.29,"#8a8272",13);M(25.2-1.084,25.2-1.077,1.25,1.34,H-.8,H+.8,"#1a1511",9),M(25.2-1.084,25.2-1.077,1.34,1.44,H+.42,H+.5,"#1a1511",9),M(25.2-1.084,25.2-1.077,1.34,1.6,H-.16,H+.1,"#1a1511",9),M(25.2-1.084,25.2-1.077,1.34,1.52,H+.6,H+.72,"#8a1c10",13),M(25.2-1.12,25.2-1.05,1.1,1.15,H-.97,H+.97,"#6d7274",13),M(25.2-1.25,25.2+1.25,2.55,2.67,H-1.15,H+1.15,"#1c4a5c",13),M(25.2+.55,25.2+1,.2,2.2,H-.975,H-.955,"#1c4a5c",13),S([25.2+.2,2.67,H+.5],[25.2+.2,4,H+.5],.009,I,5,5),M(25.2-.9,25.2-.4,2.67,3,H-.3,H+.2,"#8a8f90",13)}}{let T=[];for(let N of[-1,1])for(let H of[6.5,17.5])T.push([C+N*(q-.7),12,H,1,.72,.38]);for(let N of[-20,-5,26])for(let H of[-1,1])T.push([C+H*2.9,J-.6,N,1,.72,.38]);for(let[N,H]of[[-36.7,33],[-59.5,14.5]])for(let ce of[-1.1,-.4,.4,1.1])T.push([N+ce,14.9,H-.2,1,.72,.38]);let V=(N,H,ce)=>{let Y=new st;Y.setAttribute("position",new $e(new Float32Array(N.flatMap(_=>_.slice(0,3))),3)),Y.setAttribute("color",new $e(new Float32Array(N.flatMap(_=>_.slice(3))),3));let ie=document.createElement("canvas");ie.width=ie.height=64;let ee=ie.getContext("2d"),j=ee.createRadialGradient(32,32,0,32,32,32);j.addColorStop(0,"rgba(255,255,255,1)"),j.addColorStop(.12,"rgba(255,255,255,.55)"),j.addColorStop(.4,"rgba(255,255,255,.13)"),j.addColorStop(1,"rgba(255,255,255,0)"),ee.fillStyle=j,ee.fillRect(0,0,64,64);let le=new Wr({size:H,vertexColors:!0,map:new qt(ie),transparent:!0,depthWrite:!1,blending:yi,opacity:ce,fog:!1}),de=new Ns(Y,le);return de.renderOrder=18,E.add(de),de};V(T,2.6,.55),E.userData.rouge=V([[C-2.7,O+.8,5.2,1,.1,.05],[C+2.7,O+.8,5.2,1,.1,.05],[118-2.7,O+.8,5.2,1,.1,.05],[118+2.7,O+.8,5.2,1,.1,.05]],4.2,1)}{let T=[],V=[],N=(le,de,_,F)=>{for(let D of[le,de,_])T.push(...D),V.push(F,F,F*.97)};N([-.07,0,-.02],[.07,0,-.02],[0,.05,.34],.62),N([-.07,0,-.02],[0,-.06,.05],[.07,0,-.02],.42),N([-.07,0,-.02],[.07,0,-.02],[0,.02,-.34],.6),N([-.1,0,-.32],[.1,0,-.32],[0,.02,-.12],.62);for(let le of[-1,1])N([le*.05,.02,.14],[le*.05,.02,-.08],[le*.36,.07,.12],.55),N([le*.05,.02,-.08],[le*.36,.07,-.05],[le*.36,.07,.12],.55),N([le*.36,.07,.12],[le*.36,.07,-.05],[le*.66,.03,-.06],.36),N([le*.66,.03,-.06],[le*.6,.04,.02],[le*.36,.07,.12],.2);let H=new st;H.setAttribute("position",new $e(new Float32Array(T),3)),H.setAttribute("color",new $e(new Float32Array(V),3));let ce=9,Y=new Ot({vertexColors:!0,side:Xt}),ie=new on(H,Y,ce),ee=new je;[[30,17,-14,13,.21],[34,20,-10,17,-.17],[24,14,-22,10,.26],[6,24,-26,20,.14],[-34,13,-12,12,-.22],[-44,19,2,18,.15],[46,38,2,15,.19],[14,11.5,-30,9,.28],[60,27,12,22,-.13]].forEach(([le,de,_,F,D],ue)=>{ee.set(le,F,D,0,de,ue*1.7,0,0,_,0,0,0,0,0,0,1),ie.setMatrixAt(ue,ee)}),Y.onBeforeCompile=le=>{le.uniforms.tps=t,le.vertexShader=le.vertexShader.replace("#include <common>",`#include <common>
uniform float tps;`).replace("#include <begin_vertex>",`vec3 C=instanceMatrix[0].xyz;float R=instanceMatrix[1].x,W=instanceMatrix[2].x,F=instanceMatrix[1].y,a=F+tps*W,sg=sign(W);
vec3 transformed=position*1.35;float ba=smoothstep(.1,.5,sin(tps*.55+F*2.3))*sin(tps*9.+F)*.45+.10;transformed.y+=abs(position.x)*ba*1.35;transformed.x*=1.-.12*abs(ba);
float ro=-.35*sg;transformed.xy=mat2(cos(ro),sin(ro),-sin(ro),cos(ro))*transformed.xy;vec2 av=vec2(-sin(a),cos(a))*sg,co=vec2(av.y,-av.x);transformed=vec3(C.x,C.y+sin(tps*.3+F)*1.2,C.z)+vec3(cos(a)*R+co.x*transformed.x+av.x*transformed.z,transformed.y,sin(a)*R+co.y*transformed.x+av.y*transformed.z);`).replace("#include <project_vertex>","vec4 mvPosition=viewMatrix*vec4(transformed,1.);gl_Position=projectionMatrix*mvPosition;")},ie.frustumCulled=!1,E.add(ie)}let B=[0,1].map(T=>{let V=new Oe(pt(v.filter(N=>{let H=N.attributes.peint.array[3];return(H<4.5||H>16.5)==!!T})),T?u:l);return V.castShadow=V.receiveShadow=!0,E.add(V),V}),Z=(T,V,N,H,ce,Y,ie)=>{let ee=document.createElement("canvas");ee.width=1024,ee.height=Math.round(1024*V/T);let j=ee.getContext("2d");ie(j,ee.width,ee.height,(F,D,ue,R,fe)=>{j.fillStyle=fe,j.font=`700 ${R}px Oswald`,j.letterSpacing="4px",j.textAlign="center",j.textBaseline="middle",j.fillText(F,D,ue)});let le=new qt(ee);le.colorSpace=_t,le.anisotropy=4;let de=new Lt({map:le,color:"#c4c4c4",alphaTest:.5});de.onBeforeCompile=F=>i(F,e);let _=new Oe(new vt(T,V),de);_.position.set(N,H,ce),_.rotation.y=Y,_.receiveShadow=!0,E.add(_)},te="#b7962e",he="#1b1d1f",z="#e6dfcc";return Z(2.5,1.02,se-.05,2.2,4.3,-Math.PI/2,(T,V,N,H)=>{T.fillStyle=te,T.fillRect(0,0,V,N),T.strokeStyle=he,T.lineWidth=14,T.strokeRect(18,18,V-36,N-36),H("ZONE DE LEVAGE",V/2,N*.36,122,he),H("ON NE PASSE PAS SOUS LA CHARGE",V/2,N*.72,56,he)}),Z(9,1.1,C-q-.56,13.35,(d+b)/2,-Math.PI/2,(T,V,N,H)=>{T.fillStyle=P,T.clearRect(0,0,V,N),H("PORTIQUE 3",V*.36,N*.53,96,"#1b1d1f"),H("45 T",V*.8,N*.53,96,"#1b1d1f")}),Z(2.7,1.9,se-.05,2.25,27.75,-Math.PI/2,(T,V,N,H)=>{T.fillStyle="#d8d2c0",T.fillRect(0,0,V,N),T.fillStyle="#1f5a45",T.fillRect(0,0,V,N*.24),T.strokeStyle="#1f5a45",T.lineWidth=14,T.strokeRect(7,7,V-14,N-14),H("S\xC9CURIT\xC9",V/2,N*.13,118,z),H("JOURS SANS ACCIDENT",V*.36,N*.39,62,he),H("RECORD \xC0 BATTRE",V*.36,N*.62,62,he),H("JOURS SANS PASTIS",V*.36,N*.84,62,he),[["3",.39],["4",.62],["0",.84]].forEach(([ce,Y])=>{T.fillStyle="#1b1d1f",T.fillRect(V*.74,N*(Y-.095),V*.17,N*.19),H(ce,V*.825,N*Y,110,"#e8c23a")})}),E.userData.allege=()=>B.forEach(T=>as(T)),E.userData.vit=T=>{E.userData.rouge.material.opacity=.25+.75*Math.pow(.5+.5*Math.sin(T*2.1),3),$.userData.vit(E.userData.fige??T)},E}var Xi=[[-96,-1],[-97,-44],[-62,-70]],Gd={value:1};async function kd({mat:i,cube:e,brume:t,grain:n,temps:r,pile:s}){let o=new ft,c=83,a=()=>(c=c*16807%2147483647)/2147483647,l=()=>a()*2-1,u=new Xe,f=_=>new Promise((F,D)=>new Vt().load("quai/"+_+".webp?v=1",ue=>{ue.colorSpace=Ft,ue.wrapS=ue.wrapT=$t,ue.anisotropy=4,F(ue)},0,D)),h=await f("mur"),m=(_,F,D)=>{let ue=new Lt({map:n});return ue.onBeforeCompile=R=>{R.uniforms.mur={value:h},R.vertexShader=R.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 peint;varying vec4 vC;varying vec3 wP,wN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=peint;vec4 wq=vec4(transformed,1.);vec3 nq=normal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq;nq=mat3(instanceMatrix)*nq;
#endif
wq=modelMatrix*wq;wP=wq.xyz;wN=mat3(modelMatrix)*nq;`),R.fragmentShader=R.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vC;varying vec3 wP,wN;uniform sampler2D mur;vec3 fe=vec3(0.);`).replace("#include <map_fragment>","float ty=vC.a;vec3 c=vC.rgb,an=abs(wN);vec2 q=an.y>.6*length(wN)?wP.xz:an.x>an.z?wP.zy:wP.xy;"+(_?x:E)+"diffuseColor.rgb=c;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=fe;"),_&&(R.fragmentShader=R.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
{vec3 a=abs(normalize(wN));vec2 q=a.y>.6?wP.xz:a.x>a.z?wP.zy:wP.xy;float k=(vC.a<.5?1.5:vC.a<2.5?1.:.9)*exp(-length(vViewPosition)*.03);if(k>.1){vec3 g=texture2D(map,q*(vC.a<.5?.55:1.1)).rgb-.5;normal=normalize(normal+(viewMatrix*vec4(g.y*k,(g.y+g.z)*.3*k,g.z*k,0.)).xyz);}}`)),i(R,F||e),D&&(R.fragmentShader=R.fragmentShader.replaceAll("RE_Direct( directLight,","if(false)RE_Direct( directLight,")),t(R,9e4,40)},ue.customProgramCacheKey=()=>"terminal"+_+(D||0),ue},x=`float D=length(vViewPosition),A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r,hE=wP.y+1.25+(B-.5)*.5;
if(ty<.5){c*=(.45+1.1*B)*(.62+.76*A);c=mix(c,c*vec3(.34,.36,.30),smoothstep(.75,.15,hE));c=mix(c,vec3(.030,.042,.014)*(.5+A),smoothstep(.45,.05,hE)*.85);c=mix(c,c*1.25,smoothstep(.55,.95,normalize(wN).y)*.5);} else if(ty<1.5){c*=(.55+.9*A)*(.6+.8*B);float j=min(abs(fract(wP.z/3.1)-.5)*3.1,9.);c*=1.-.5*smoothstep(.03,.0,.0+abs(j-1.55)*1.)*step(.6,an.y);} else if(ty<2.5){vec3 M=texture2D(mur,vec2(q.x/18.,(wP.y+3.3)/4.6*.27)).rgb;c*=(.35+1.25*M.g)*(.6+.8*A);c=mix(c,c*vec3(.45,.47,.42),smoothstep(1.1,.35,hE));c=mix(c,vec3(.030,.045,.014)*(.5+A),smoothstep(.55,.12,hE)*.9);} else {vec3 M2=texture2D(mur,vec2(q.x/15.,.34+wP.y/22.)).rgb;c*=(.50+.8*M2.g)*(.65+.7*A);c=mix(c,c*.5,M2.r*.5);float pr=1.-smoothstep(5.,16.,D);if(pr>0.){float F=texture2D(map,q*4.7).r,E=texture2D(map,q*2.9+.4).g;c*=1.+pr*(F-.5)*.75;c*=1.-pr*.55*smoothstep(.66,.74,E);c=mix(c,vec3(.30,.285,.25)*(.6+.8*F),pr*.5*smoothstep(.74,.83,wP.y+(A-.5)*.14)*step(wP.y,.9));}c=mix(c,vec3(.03,.045,.014)*(.5+A),smoothstep(.45,.1,hE)*.85);}`,E=`if(ty<13.5){float A=texture2D(map,q*1.3).r;if(ty<11.)c*=.7+(ty<7.?.5:.6)*A;else{float B=texture2D(map,q*.19+.3).r;
if(ty<12.5){float a=an.x>an.z?wP.z:wP.x,f=.5+.5*sin(a*11.5+sin(wP.y*2.3+a)*.7),sg=smoothstep(.47,.49,abs(fract(a/.62)-.5));c*=(.62+.34*f)*(.78+.4*B);c=mix(c,c*.45,sg*.6);c=mix(c,vec3(.11,.095,.075)*(.6+.7*A),smoothstep(2.3,1.1,wP.y+(B-.5)*1.2)*.45);float bo=sg*smoothstep(1.52,1.50,wP.y)*smoothstep(1.30,1.32,wP.y);c=mix(c,vec3(.30,.29,.27),bo);c*=mix(.72,1.,smoothstep(3.95,3.70,wP.y));} else {float r=texture2D(map,vec2(q.x*.5,q.y*.07)).r;c*=.66+.5*B+.25*(A-.5);c=mix(c,c*vec3(.55,.48,.42),smoothstep(.48,.75,r)*.6);if(ty>13.2){vec3 h=texture2D(mur,vec2(q.x/17.+.21,wP.y/13.+.1)).rgb;float e=texture2D(map,q*.37).r;c*=.80+.4*e;c=mix(c,vec3(.13,.05,.02)*(.6+.8*A),clamp(smoothstep(.22,.80,h.r)*.8+smoothstep(.475,.53,B*.55+e*.45)*.75,0.,.85));c=mix(c,c*vec3(.5,.45,.42),smoothstep(6.,1.5,wP.y+(B-.5)*3.)*.6);}c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.635,.69,B*.62+A*.38));} c=mix(vec3(dot(c,vec3(.3,.55,.15))),c,.74)+.006;}if(ty<7.){float B=texture2D(map,q*.19+.3).r;c=mix(c,vec3(.10,.038,.016)*(.6+.8*A),smoothstep(.50,.62,B*.6+A*.4));}}
else if(ty<14.5)c=vec3(.03,.038,.045);
else if(ty<15.5){fe=c*mix(.10,.55,smoothstep(.25,.5,max(c.g,c.b)));c*=.8;}
else{float A=texture2D(map,q*1.3).r,B=texture2D(map,q*.19+.3).r;float b=step(.5,fract((q.x+q.y)*1.15));c=mix(vec3(.022),vec3(.44,.255,.022),b)*(.6+.6*A);c=mix(c,vec3(.12,.11,.10),smoothstep(.60,.68,B*.6+A*.4)*.7);}`,v=m(0),d=m(1),b=[],P=(_,F,D,ue=b)=>{_.index&&(_=_.toNonIndexed()),_.deleteAttribute("uv");let R=_.attributes.position.count,fe=new Float32Array(R*4);u.set(F);for(let ye=0;ye<R;ye++)fe.set([u.r,u.g,u.b,D],ye*4);return _.setAttribute("peint",new $e(fe,4)),ue.push(_),_},g=(_,F,D,ue,R,fe,ye,Me,xe)=>{let De=new Mt(F-_,ue-D,fe-R);De.translate((_+F)/2,(D+ue)/2,(R+fe)/2),P(De,ye,Me,xe)},U=(_,F,D,ue,R,fe,ye=.03,Me)=>{let xe=new Ys(new Xr(_.map(De=>new Pe(...De))),{depth:D-F-2*ye,bevelEnabled:ye>0,bevelSize:ye,bevelThickness:ye,bevelOffset:-ye,bevelSegments:1,curveSegments:1});xe.rotateY(-Math.PI/2),xe.translate(D-ye,0,ue),P(xe,R,fe,Me)},I=new wt,p=new oe(0,1,0),y=(_,F,D,ue,R,fe=8,ye,Me=D)=>{let xe=new oe(..._),De=new oe(...F).sub(xe),ge=De.length(),Ce=new Ze(Me,D,ge,fe,1);Ce.applyQuaternion(I.setFromUnitVectors(p,De.normalize())),Ce.translate((_[0]+F[0])/2,(_[1]+F[1])/2,(_[2]+F[2])/2),P(Ce,ue,R,ye)},M=(_,F,D,ue,R=24)=>P(new vi(new Ln(_.map(fe=>new oe(...fe))),R,F,6),D,4,ue);for(let _ of[13,15.6])y([-20.95,0,_],[-20.95,3.2,_],.05,"#6f7678",5);let S="#6d675c",L=-20.9,G=(_,F,D)=>{let ue=[[-.3,0],[-.3,.1],[-.15,.3],[-.09,.82],[.09,.82],[.15,.3],[.3,.1],[.3,0]],R=[];for(let ye=0;ye<7;ye++){let[Me,xe]=ue[ye],[De,ge]=ue[ye+1];R.push(Me,xe,_,Me,xe,F,De,ge,F,Me,xe,_,De,ge,F,De,ge,_)}for(let[ye,Me]of[[_,1],[F,-1]])for(let xe=1;xe<7;xe++){let De=[...ue[0],ye],ge=[...ue[xe],ye],Ce=[...ue[xe+1],ye];Me>0?R.push(...De,...ge,...Ce):R.push(...De,...Ce,...ge)}let fe=new st;fe.setAttribute("position",new $e(new Float32Array(R),3)),fe.computeVertexNormals(),fe.translate(D,0,0),P(fe,S,17)};for(let _=1;_<33;_+=2.06)if(!(_>6.4&&_<12.4)&&(G(_,_+1.98,L+l()*.05),a()<.45)){let F=_+1;g(L-.055,L+.055,.82,.845,F-.1,F+.1,"#3a3f42",5),g(L-.045,L+.045,.845,.915,F-.075,F+.075,"#a8890f",13),y([L,.915,F],[L,.935,F],.048,"#1d2023",5,14);let D=new zt(.046,14,7,0,6.2832,0,1.5708);D.scale(1,1.25,1),D.translate(L,.935,F),P(D,"#b8640f",15)}{g(L-.22,L+.22,0,1.05,6.1-.22,6.1+.18,"#a8690f",13),g(L-.25,L+.25,1.05,1.12,6.1-.25,6.1+.21,"#1f2426",13);for(let F=0;F<13;F++)g(L-.04,L+.04,.9,1.02,6.1+.25+F*.48,6.1+.25+(F+1)*.48,F%2?"#9d978a":"#8a1c10",13);y([L,0,6.1+6.5],[L,.9,6.1+6.5],.035,"#2b3134",5)}let O=[],re=(_,F,D,ue,R)=>O.push([_,F,D,ue,R,_]),C=()=>{let _=[],F=(D,ue,R,fe)=>{let ye=new qn(D.map(Me=>new Pe(...Me)),fe);ye.rotateZ(-Math.PI/2),P(ye,ue,R,_)};F([[.6,-.5],[.9,-.5],[.97,-.42],[1,-.3],[1,-.08],[.965,-.06],[.965,.06],[1,.08],[1,.3],[.97,.42],[.9,.5],[.6,.5]],"#17181b",9,20),F([[0,.2],[.16,.2],[.2,.3],[.34,.3],[.4,.14],[.52,.2],[.6,.44],[.63,.5]].reverse(),"#85877f",5,18);for(let D of[1])for(let ue=0;ue<8;ue++){let R=ue/8*6.283,fe=new Ze(.035,.035,.06,6);fe.rotateZ(Math.PI/2),fe.translate(D*.32,Math.cos(R)*.27,Math.sin(R)*.27),P(fe,"#43474a",5,_)}return pt(_)},q=["#234c6d","#7c2a1d","#a39c8b","#2e5646","#9a6a1f","#3d4348","#5d2c3f"],J=null,k=[],K=(_,F,D,ue=1,R=0)=>{k.push([_,F,R]);let fe=13.6,ye=F+fe,Me=1.26,xe=1.18,De=3.96;g(_-Me,_+Me,xe+.02,De-.06,F+.05,ye-.05,D,12),g(_-Me-.02,_+Me+.02,De-.1,De,F,ye,"#8c8a82",13),g(_-Me-.02,_+Me+.02,xe-.1,xe+.06,F,ye,"#4a4f52",13),g(_-Me,_+Me,xe,De-.05,F-.03,F+.06,"#9b978c",13);for(let ge of[-1,1])g(_+ge*Me-.05,_+ge*Me+.05,xe,De,F-.02,F+.08,"#8c8a82",13);g(_-Me,_+Me,xe,De-.05,ye-.06,ye+.03,"#99958a",13),g(_-.012,_+.012,xe+.05,De-.1,ye+.03,ye+.035,"#17191b",5);for(let ge of[-.85,-.35,.35,.85])y([_+ge,xe+.05,ye+.05],[_+ge,De-.1,ye+.05],.018,"#6d7274",5,6);for(let ge of[-.45,.45])g(_+ge-.06,_+ge+.06,.78,1.08,F+.3,ye-.2,"#2b3033",13);for(let ge of[0,1,2])for(let Ce of[-1,1])re(_+Ce*.98,.5,ye-1.7-ge*1.32,.5,.4);if(ue)for(let ge of[-.8,.8])g(_+ge-.06,_+ge+.06,.05,1.08,F+3.3,F+3.42,"#6b7073",5),g(_+ge-.16,_+ge+.16,0,.06,F+3.2,F+3.52,"#4a4f52",5);for(let ge of[-1,1])g(_+ge*1.2-.02,_+ge*1.2+.02,.48,.6,F+4.4,ye-5.2,"#8d918f",5),g(_+ge*1.2-.02,_+ge*1.2+.02,.76,.88,F+4.4,ye-5.2,"#8d918f",5);g(_-1.2,_+1.2,.45,.6,ye-.12,ye-.02,"#3a3f42",13);for(let ge of[-1,1]){g(_+ge*1-.2,_+ge*1+.2,.64,.82,ye-.03,ye+.015,"#22262a",13),g(_+ge*1.08-.09,_+ge*1.08+.09,.67,.79,ye+.01,ye+.03,"#9c1a12",15),g(_+ge*.9-.06,_+ge*.9+.06,.67,.79,ye+.01,ye+.03,"#a8590f",15),g(_+ge*.95-.3,_+ge*.95+.3,.12,.62,ye-.52,ye-.5,"#15171a",9);for(let Ce of[0,1,2]){let A=ye-1.7-Ce*1.32;g(_+ge*.98-.24,_+ge*.98+.24,1.03,1.06,A-.56,A+.56,"#1d2023",9),g(_+ge*.98-.24,_+ge*.98+.24,.86,1.06,A+.55,A+.57,"#1d2023",9)}for(let Ce=0;Ce<7;Ce++)g(_+ge*1.285-.004,_+ge*1.285+.004,1.12,1.17,F+.5+Ce*1.9,F+1.5+Ce*1.9,"#9a8a3a",5);g(_+ge*1.285-.006,_+ge*1.285+.006,1,1.07,F+6,F+6.14,"#b8640f",15)}g(_-.27,_+.27,.68,.79,ye+.01,ye+.03,"#b3ac98",5);for(let ge of[-1,1])for(let Ce=0;Ce<3;Ce++)g(_+ge*(.72+Ce*.14)-.055,_+ge*(.72+Ce*.14)+.055,1.22,1.72,ye+.032,ye+.036,Ce%2?"#a39d8f":"#8a1c10",13);for(let ge of[-.85,-.35,.35,.85]){g(_+ge-.05,_+ge+.11,1.75,1.8,ye+.05,ye+.09,"#8a8f90",5);for(let Ce of[1.3,2.5,3.7])g(_+ge-.045,_+ge+.045,Ce-.04,Ce+.04,ye+.03,ye+.07,"#5d6264",5)}if(ue)for(let ge of[-1,1])U([[0,0],[.34,0],[.1,.24],[0,.24]],_+ge*.98-.12,_+ge*.98+.12,ye-1.14,"#a8690f",13,0)},Q=(_,F,D,ue)=>U(_,F,D,ue,"#000000",14,0),X=(_,F,D,ue)=>{{let R=new Ze(.48,.52,.1,20);R.translate(_,1.06,F),P(R,"#202427",5)}if(ue){let R=F-4;g(_-.5,_+.5,.52,.92,F-4.5,F+1.15,"#2b3033",13),U([[.1,.92],[0,1.05],[.02,1.62],[.16,2.86],[1.62,2.86],[1.7,1.62],[1.7,.92]],_-1.22,_+.12,R,D,13,.035),Q([[-.015,1.66],[.125,2.72],[.16,2.72],[.03,1.66]],_-1.12,_+.02,R),Q([[1.69,1.72],[1.64,2.66],[1.66,2.66],[1.71,1.72]],_-1.1,_+0,R);for(let fe of[_-1.228,_+.113])Q([[.22,1.68],[.32,2.66],[.86,2.66],[.86,1.68]],fe,fe+.015,R),Q([[.94,1.68],[.94,2.66],[1.52,2.66],[1.56,1.68]],fe,fe+.015,R);g(_-1.28,_+.18,2.86,2.93,R-.06,R+1.76,"#b9b3a4",13),U([[0,.92],[0,1.42],[.18,1.62],[2,1.62],[2,.92]],_+.2,_+1.2,R-.35,D,13,.04);for(let fe=0;fe<6;fe++)g(_+.34,_+1.06,1+fe*.085,1.04+fe*.085,R-.375,R-.34,"#191c1e",9);g(_-1.24,_+1.24,.5,.92,R-.62,R-.3,"#000000",16);for(let fe of[-.95,.95]){let ye=new Ze(.11,.11,.06,14);ye.rotateX(Math.PI/2),ye.translate(_+fe,1.06,R-.33),P(ye,"#e8d9b0",15)}{let fe=new Ze(.08,.09,.17,12);fe.translate(_-.5,3.02,R+.5),P(fe,"#d8761a",15)}y([_+1,1.55,R+1.85],[_+1,3.2,R+1.85],.065,"#777b7b",5,12),y([_+1,3.2,R+1.85],[_+1,3.32,R+2],.065,"#3a3d3e",5,12);for(let fe of[0,1,2])g(_-1.34,_-1.06,.4+fe*.26,.43+fe*.26,R+.95,R+1.5,"#3a4043",5);y([_-1.3,1.05,R+1.6],[_-1.3,2.5,R+1.55],.018,"#a8790f",13,6);for(let fe of[-1,1])g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,F-.62,F+.62,"#1d2023",9),re(_+fe*1,.52,F-3.35,.52,.34),re(_+fe*.93,.52,F,.52,.56)}else{let R=F-4.35;U([[.04,.6],[0,.95],[0,1.86],[.2,2.95],[.42,3.46],[2.15,3.52],[2.15,1.02],[1.52,1.02],[1.36,1.17],[.9,1.27],[.44,1.17],[.33,.95],[.33,.6]],_-1.24,_+1.24,R,D,13,.045),U([[.62,3.5],[1.8,3.99],[2.15,3.99],[2.15,3.5]],_-1.12,_+1.12,R,D,13,.04),Q([[-.02,1.94],[.17,2.9],[.21,2.9],[.03,1.94]],_-1.12,_+1.12,R),U([[.08,2.96],[-.1,2.9],[-.1,2.94],[.1,3.06]],_-1.16,_+1.16,R,"#1b1f22",13,0);for(let fe of[_-1.248,_+1.233])Q([[.34,1.98],[.48,2.8],[1.3,2.8],[1.3,1.98]],fe,fe+.015,R);for(let fe of[_-1.246,_+1.238]){for(let ye of[.3,1.4])g(fe,fe+.008,1.3,2.92,R+ye,R+ye+.018,"#120f0e",9);g(fe-.012,fe+.02,1.78,1.83,R+1.12,R+1.32,"#1b1f22",5)}g(_-.98,_+.98,1.02,1.72,R-.02,R+.02,"#15181a",9);for(let fe=0;fe<6;fe++)g(_-.94,_+.94,1.06+fe*.11,1.11+fe*.11,R-.05,R+0,"#7b7f7d",5);g(_-1.25,_+1.25,.36,.96,R-.1,R+.24,"#24292c",13),g(_-.3,_+.3,.5,.62,R-.12,R-.09,"#b3ac98",5);for(let fe of[-1,1]){g(_+fe*.93-.24,_+fe*.93+.24,.66,.88,R-.13,R-.09,"#ece0bd",15),g(_+fe*1.18-.05,_+fe*1.18+.05,.68,.86,R-.125,R-.085,"#b8641a",15),y([_+fe*1.24,2.85,R+.28],[_+fe*1.46,2.8,R+.1],.016,"#1b1f22",5,6),y([_+fe*1.24,2.1,R+.25],[_+fe*1.46,2.15,R+.1],.016,"#1b1f22",5,6),U([[0,2.08],[0,2.86],[.12,2.86],[.12,2.08]],_+fe*1.46-.12,_+fe*1.46+.12,R+.02,"#1b1f22",13,.03),g(_+fe*1.1-.16,_+fe*1.1+.16,.42,.46,R+1.45,R+1.95,"#555b5d",5),g(_+fe*1.1-.16,_+fe*1.1+.16,.72,.76,R+1.45,R+1.95,"#555b5d",5);{let ye=new Ze(.33,.33,1.15,18);ye.rotateX(Math.PI/2),ye.translate(_+fe*.86,.72,F-1.45),P(ye,"#90938f",5)}g(_+fe*.95-.32,_+fe*.95+.32,1.1,1.14,F-.62,F+.62,"#1d2023",9),re(_+fe*1.02,.52,F-3.45,.52,.34),re(_+fe*.94,.52,F,.52,.58)}g(_-.45,_+.45,.55,.98,F-4,F+1.2,"#2b3033",13),y([_-.9,1,F-2],[_-.9,3.7,F-2],.075,"#8b8e8b",5,12)}};[[-27.2,0],[-31,1],[-34.8,2],[-42.4,3],[-46.2,4],[-50,5],[-57.6,6],[-61.4,1]].forEach(([_,F],D)=>K(_+l()*.12,17.2+l()*.5,q[F],1,[0,2,3,5,6,7,1,4][D])),K(-38.6,15.4,q[2],0,4),X(-38.6,16.6,"#a8690f",1),K(-44.4,1.9+3.2,q[0],0,1),X(-44.4,6.3,"#8f2a1c",0),X(-54.2,11.5,"#a8690f",1);let $=(_,F,D,ue,R="#8d8778")=>{let fe=new vt(F-_,ue-D);fe.rotateX(-Math.PI/2),fe.translate((_+F)/2,.014,(D+ue)/2),P(fe,R,1)};for(let _=0;_<11;_++)$(-25.35-_*3.8,-25.23-_*3.8,16.6,31.4);for(let _ of[-49.1,-39.7])for(let F=1.4;F<15;F+=2.6)$(_,_+.14,F,F+1.5,"#93680f");$(-50,-38.8,1,1.28,"#93680f");let se=-44.4,B=5.2,Z=-.1,te=-25,he=.95,z=_=>he*(Z-_)/(Z-te),T=(_,F,D,ue,R,fe,ye,Me)=>{let xe=new Mt(1,1,1),De=xe.attributes.position;for(let Ce=0;Ce<De.count;Ce++){let A=De.getZ(Ce)>0?ue:D;De.setXYZ(Ce,De.getX(Ce)>0?F:_,z(A)+(De.getY(Ce)>0?fe:R),A)}let ge=xe.toNonIndexed();ge.computeVertexNormals(),P(ge,ye,Me)},V="#41606a";g(se-B-1.6,se+B+1.6,-3.2,.02,-2.4,0,S,17),T(se-B,se+B,te,Z-.3,-.16,.02,"#4a4d4c",13);for(let _=-1.2;_>te;_-=1.05)T(se-B+.25,se+B-.25,_-.05,_+.05,.02,.045,"#5d605e",5);for(let _ of[-1,1]){T(se+_*B-.28,se+_*B+.28,te,Z-.5,-1,.62,V,13),T(se+_*B-.4,se+_*B+.4,te,Z-.5,.58,.7,V,13),T(se+_*B-.4,se+_*B+.4,te,Z-.5,-1.08,-.96,V,13);for(let F=-2;F>te;F-=2.1)T(se+_*B-.38,se+_*B+.38,F-.03,F+.03,-.96,.58,V,13);for(let F of[1.15,1.65])T(se+_*B-.025,se+_*B+.025,te,Z-.5,F,F+.05,"#a8790f",13);for(let F=-.8;F>te;F-=2.1)T(se+_*B-.03,se+_*B+.03,F-.03,F+.03,.7,1.68,"#a8790f",13)}for(let _ of[-2.6,0,2.6])T(se+_-.15,se+_+.15,te,Z-.5,-.8,-.16,"#2e474f",13);for(let _=0;_<9;_++){let F=se-B+.5+_*(B*2-1)/9;T(F+.03,F+(B*2-1)/9-.03,te-3.1,te-.05,-.1,0,"#000000",16)}{for(let ue of[-1,1]){let R=se+ue*(B+1.5);g(R-1.25,R+1.25,-3.4,1,-21.5-1.9,-21.5+1.9,S,17);for(let fe of[-1.1,1.1])g(R-.32,R+.32,1,10.2,-21.5+fe-.28,-21.5+fe+.28,V,13),g(R-.5,R+.5,.98,1.12,-21.5+fe-.45,-21.5+fe+.45,"#33393c",13);for(let fe=0;fe<4;fe++){let ye=1.3+fe*2.2;y([R,ye,-21.5-1.1],[R,ye+2.1,-21.5+1.1],.07,V,13,8),g(R-.12,R+.12,ye+2.05,ye+2.22,-21.5-1.1,-21.5+1.1,V,13)}y([R-ue*.75,z(-21.5)+.6,-21.5],[R-ue*.75,5.6,-21.5],.11,"#9aa0a1",5,12),y([R-ue*.75,5.4,-21.5],[R-ue*.75,10.2-.2,-21.5],.19,"#a8790f",13,12);{let fe=new Ze(.13,.15,.26,12);fe.translate(R,10.2+1.03,-21.5),P(fe,"#c23015",15)}for(let fe of[-1.1,1.1]){g(R-.335,R+.335,1.12,2.5,-21.5+fe-.295,-21.5+fe+.295,"#000000",16);for(let ye of[3.2,5.4,7.6])for(let Me of[-.33,.325])g(R+Me,R+Me+.01,ye-.25,ye+.25,-21.5+fe-.2,-21.5+fe+.2,"#35535d",13);g(R-.55,R-.35,10.2-.5,10.2-.1,-21.5+fe-.3,-21.5+fe+.3,"#22272a",13),g(R-.54,R-.36,10.2-.53,10.2-.49,-21.5+fe-.26,-21.5+fe+.26,"#f0dcae",15)}for(let fe=0;fe<22;fe++)g(R+ue*.36,R+ue*.4,1.2+fe*.4,1.24+fe*.4,-21.5+.9,-21.5+1.3,"#a8790f",13)}g(se-B-2.1,se+B+2.1,10.2,10.2+.85,-21.5-1.35,-21.5-.85,V,13),g(se-B-2.1,se+B+2.1,10.2,10.2+.85,-21.5+.85,-21.5+1.35,V,13),g(se-B-2.1,se+B+2.1,10.2+.85,10.2+.9,-21.5-1.4,-21.5+1.4,"#33464d",13);for(let ue of[-1.35,1.35])for(let R of[.5,1])g(se-B-2.1,se+B+2.1,10.2+.9+R,10.2+.94+R,-21.5+ue-.02,-21.5+ue+.02,"#a8790f",13);for(let ue=0;ue<=9;ue++)for(let R of[-1.35,1.35])g(se-B-2.1+ue*1.6-.02,se-B-2.1+ue*1.6+.02,10.2+.9,10.2+1.92,-21.5+R-.02,-21.5+R+.02,"#a8790f",13);let D=se+B+.3;g(D,D+2.3,10.2+.9,10.2+3.3,-21.5-1.1,-21.5+1.1,"#9a9586",13),g(D-.03,D+2.33,10.2+1.8,10.2+2.85,-21.5-1.13,-21.5+1.13,"#000000",14);for(let ue of[D,D+1.1,D+2.24])for(let R of[-1.12,1.06])g(ue-.03,ue+.09,10.2+.9,10.2+3.3,-21.5+R,-21.5+R+.07,"#9a9586",13);g(D-.15,D+2.45,10.2+3.3,10.2+3.42,-21.5-1.25,-21.5+1.25,"#33464d",13)}for(let _ of[-9,-20,-31]){let F=se+B+9.5;for(let[ue,R]of[[-.9,-.9],[.9,-.9],[-.9,.9],[.9,.9]])y([F+ue,-3.4,_+R],[F+ue*.8,.4,_+R*.8],.34,"#33302c",5,14);g(F-1.6,F+1.6,.3,1.35,_-1.6,_+1.6,S,17);for(let ue of[-.8,.8]){let R=new Ze(.42,.6,.7,16);R.rotateZ(Math.PI/2),R.translate(F-1.95,.2,_+ue),P(R,"#15161a",9)}g(F-2.45,F-2.3,-1,1.5,_-1.4,_+1.4,"#1b1d20",9);let D=new qn([[0,0],[.34,0],[.34,.05],[.2,.1],[.18,.45],[.28,.52],[.28,.62],[0,.68]].map(ue=>new Pe(...ue)),16);D.translate(F,1.35,_),P(D,"#a8790f",13),y([F+1.3,1.35,_+1.3],[F+1.3,3.1,_+1.3],.05,"#8a8f90",5),g(F+1.2,F+1.4,3.05,3.25,_+1.2,_+1.4,"#2f7d52",15)}for(let[_,F]of[[-.3,-7.4],[-10.6,-18.4],[-21.6,-29.4]]){let D=se+B+9.9;g(D-.45,D+.45,1.22,1.34,F,_,"#4a4f52",5);for(let ue of[-.45,.45]){for(let fe of[.5,1])g(D+ue-.018,D+ue+.018,1.34+fe,1.37+fe,F,_,"#a8790f",13);let R=Math.ceil((_-F)/1.3);for(let fe=0;fe<=R;fe++){let ye=F+(_-F)*fe/R;g(D+ue-.022,D+ue+.022,1.3,2.37,ye-.022,ye+.022,"#a8790f",13)}g(D+ue-.012,D+ue+.012,1.34,1.46,F,_,"#a8790f",13)}for(let ue=F+.3;ue<_;ue+=.42)g(D-.44,D+.44,1.34,1.352,ue,ue+.05,"#6b7073",5);g(D-.36,D-.24,.98,1.22,F,_,"#3b4246",13),g(D+.24,D+.36,.98,1.22,F,_,"#3b4246",13)}g(se+B+9.4,se+B+10.4,0,1.3,-.6,.3,S,17);let N=(_,F)=>{g(_-.19,_+.19,0,.03,F-.19,F+.19,"#1b1d20",9);let D=new Ze(.035,.14,.62,14);D.translate(_,.34,F),P(D,"#b03d12",13);let ue=new Ze(.078,.103,.14,14);ue.translate(_,.4,F),P(ue,"#b8b2a4",13)};for(let[_,F]of[[-50.6,1.2],[-38.2,1.2],[-50.6,4.6],[-38.4,7.4],[-50.6,8.2],[-38.4,11.2],[-24.2,2.2],[-25.8,2.3],[-27.6,2.2]])N(_,F);let H=(_,F)=>{let D=new st;D.setAttribute("position",new $e(new Float32Array([-.09,0,0,.09,0,0,.09,0,-2.2,-.09,0,0,.09,0,-2.2,-.09,0,-2.2,-.42,0,-2.1,.42,0,-2.1,0,0,-3.3]),3)),D.computeVertexNormals(),D.translate(_,.016,F),P(D,"#9a9484",1)};H(-47.2,15.4),H(-41.6,15.4),$(-49,-39.8,15.9,16.15,"#9a9484"),g(-330,-92,-3.2,0,-.05,70,S,17),[[-150,"#2c4f66"],[-188,"#8a3524"],[-232,"#2c4f66"]].forEach(([_,F],D)=>{let ue=(R,fe,ye,Me,xe=1.1)=>y([_+R,ye,fe],[_+R,Me,fe],xe*.6,F,13,4);for(let R of[-9,9])ue(R,4,0,40),ue(R,26,0,36),y([_+R,36,4],[_+R,36,26],.55,F,13,4),y([_+R,14,4],[_+R,14,26],.6,F,13,4),y([_+R,14,26],[_+R,36,4],.35,F,13,4),y([_+R*.35,58,8],[_+R,40,4],.5,F,13,4),y([_+R*.35,58,8],[_+R,36,26],.45,F,13,4);for(let R of[14,40])y([_-9,R,4],[_+9,R,4],.6,F,13,4);y([_-9,36,26],[_+9,36,26],.55,F,13,4);for(let R of[-2.6,2.6]){y([_+R,38,2],[_+R,39,46],.75,F,13,4);let fe=D===1?.12:1.28,ye=42;y([_+R,38,2],[_+R,38+Math.sin(fe)*ye,2-Math.cos(fe)*ye],.7,F,13,4);for(let Me=1;Me<7;Me++){let xe=Me/7*ye;R>0&&y([_-2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],[_+2.6,38+Math.sin(fe)*xe,2-Math.cos(fe)*xe],.3,F,13,4)}y([_+R,58,8],[_+R,38+Math.sin(fe)*ye*.72,2-Math.cos(fe)*ye*.72],.16,F,13,4)}g(_-3.5,_+3.5,39.5,44,32,42,"#a39d8d",13);{let R=new Ze(.5,.5,.8,8);R.translate(_,58.8,8),P(R,"#d03018",15)}});for(let[_,F]of[[-36.7,33],[-59.5,14.5]]){y([_,0,F],[_,15.5,F],.2,"#6f7678",5,10,void 0,.09),g(_-1.3,_+1.3,15.3,15.45,F-.06,F+.06,"#4a4f52",5);for(let D of[-1.1,-.4,.4,1.1])g(_+D-.24,_+D+.24,15,15.3,F-.3,F-.06,"#2b3033",13),g(_+D-.2,_+D+.2,14.97,15.03,F-.28,F-.08,"#f0dcae",15)}{g(-36.5-1.2,-36.5+1.2,0,.2,4.2-1.2,4.2+1.2,S,17),g(-36.5-1.1,-36.5+1.1,.2,2.7,4.2-1.1,4.2+1.1,"#8f8a7c",13),g(-36.5-1.12,-36.5+1.12,1.25,2.25,4.2-1.12,4.2+1.12,"#000000",14);for(let D of[-1.1,1])for(let ue of[-1.1,1])g(-36.5+D-.03,-36.5+D+.13,.2,2.7,4.2+ue-.03,4.2+ue+.13,"#8f8a7c",13);g(-36.5-1.3,-36.5+1.3,2.7,2.84,4.2-1.3,4.2+1.3,"#1c4a5c",13)}{let _=[];for(let F=0;F<2;F++)for(let D=0;D<3;D++){let ue=6.9+D*12.7,R=[[3,2,3],[3,3,3]][F][D];for(let fe=0;fe<R;fe++)_.push([-68.5-F*2.62+l()*.04,fe*2.602,ue+l()*.05,Math.PI/2])}for(let F=0;F<2;F++)for(let D=0;D<2+F;D++)_.push([-71.2-F*.02,D*2.602,0+F*0,Math.PI/2]);o.add(s(_.filter(F=>F[2]>1)))}let ce=_=>{let[F,D,ue]=Xi,R=Math.hypot(D[0]-F[0],D[1]-F[1]),fe=Math.hypot(ue[0]-D[0],ue[1]-D[1]),ye=_*(R+fe);return ye<R?[F[0]+(D[0]-F[0])*ye/R,F[1]+(D[1]-F[1])*ye/R,Math.atan2(D[0]-F[0],D[1]-F[1])]:[D[0]+(ue[0]-D[0])*(ye-R)/fe,D[1]+(ue[1]-D[1])*(ye-R)/fe,Math.atan2(ue[0]-D[0],ue[1]-D[1])]},Y=43+43.6;for(let _=0;_<22;_++){let[F,D,ue]=ce((_+.5)/22),R=Y/22+.5,fe=(ye,Me,xe,De,ge,Ce)=>{let A=new Mt(Me-ye,De-xe,R);A.translate((ye+Me)/2,(xe+De)/2,0),A.rotateY(ue),A.translate(F,l()*.012,D),P(A,ge,Ce)};fe(-1.5,1.5,-3,.92,"#7d7362",1),fe(.95,1.55,.92,1.75,"#8b806d",2),fe(.88,1.62,1.75,1.9,"#968a74",1)}{let _=[0,1].map(D=>{let ue=new Wn(1,1),R=ue.attributes.position;for(let fe=0;fe<R.count;fe++){let ye=R.getX(fe),Me=R.getY(fe),xe=R.getZ(fe),De=Math.max(Math.abs(ye),Math.abs(Me),Math.abs(xe)),ge=.55,Ce=.86+.24*Math.abs(Math.sin(Math.round(ye*50)*.37+Math.round(Me*50)*.71+Math.round(xe*50)*.53+D*2));R.setXYZ(fe,ye*(1-ge+ge/De)*Ce,Me*(1-ge+ge/De)*Ce,xe*(1-ge+ge/De)*Ce)}return ue.computeVertexNormals(),ue}),F=[[],[]];for(let D=0;D<300;D++){let ue=a(),[R,fe,ye]=ce(ue),Me=a()<.5?1:-1,xe=a(),De=Me*(1.9+xe*3.1),ge=.85+a()*.8,Ce=.55-xe*2.1+l()*.18;F[D%2].push([R+Math.cos(ye)*De,Ce,fe-Math.sin(ye)*De,ge])}for(let D=0;D<46;D++){let ue=D/46*6.283*1,R=4.3+a()*2.2;F[D%2].push([Xi[2][0]+Math.cos(ue)*R,.35-(R-4.3)*.75,Xi[2][1]+Math.sin(ue)*R,.8+a()*.6])}_.forEach((D,ue)=>{let R=D;R.deleteAttribute("uv");let fe=R.attributes.position.count,ye=new Float32Array(fe*4);u.set("#9a8f7c");for(let De=0;De<fe;De++)ye.set([u.r,u.g,u.b,0],De*4);R.setAttribute("peint",new $e(ye,4));let Me=new on(R,d,F[ue].length),xe=new je;F[ue].forEach(([De,ge,Ce,A],w)=>{xe.compose(new oe(De,ge,Ce),new wt().setFromEuler(new In(a()*6,a()*6,a()*6)),new oe(A*(1+.3*l()),A*(.75+.25*a()),A*(1+.3*l()))),Me.setMatrixAt(w,xe)}),Me.computeBoundingSphere(),o.add(Me)})}{let[_,F]=Xi[2];{let D=new Ze(3.4,3.9,4.3,24);D.translate(_,-.95,F),P(D,S,17)}for(let D of[-.55,.55])for(let ue of[-.55,.55])y([_+D*1.35,1.2,F+ue*1.35],[_+D*.6,8.2,F+ue*.6],.055,"#2c6b4a",13,8);for(let D=0;D<6;D++){let ue=1.3+D*1.16,R=.72-D*.066,fe=R-.066;for(let[ye,Me,xe,De]of[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]])y([_+ye*R,ue,F+Me*R],[_+xe*fe,ue+1.16,F+De*fe],.028,"#2c6b4a",13,5),y([_+ye*R,ue,F+Me*R],[_+xe*R,ue,F+De*R],.028,"#2c6b4a",13,5)}g(_-.9,_+.9,8.15,8.25,F-.9,F+.9,"#2b3134",13);for(let D of[.5,1])for(let ue of[-.88,.88])g(_-.9,_+.9,8.25+D,8.29+D,F+ue-.02,F+ue+.02,"#2c6b4a",13),g(_+ue-.02,_+ue+.02,8.25+D,8.29+D,F-.9,F+.9,"#2c6b4a",13);{let D=new Ze(.24,.24,.55,14);D.translate(_,8.75,F),P(D,"#3fd084",15)}{let D=new Ze(.05,.32,.22,14);D.translate(_,9.15,F),P(D,"#2b3134",13)}}{let _=C(),F=new on(_,v,O.length),D=new je;O.forEach(([ue,R,fe,ye,Me],xe)=>{D.compose(new oe(ue,R,fe),new wt().setFromAxisAngle(new oe(1,0,0),a()*6),new oe(Me,ye,ye)),F.setMatrixAt(xe,D)}),F.computeBoundingSphere(),F.castShadow=F.receiveShadow=!0,o.add(F)}let ie=[0,1].map(_=>{let F=new Oe(pt(b.filter(D=>{let ue=D.attributes.peint.array[3];return(ue<4.5||ue>16.5)==!!_})),_?d:v);return F.castShadow=F.receiveShadow=!0,o.add(F),F});try{await document.fonts.load("700 40px Oswald")}catch{}{let _=[["GAL\xC8RE & CO","On rame pour vous","#e9dfc6","#d9912c","rame"],["FADA EXPRESS","Livr\xE9 un jour, c\u2019est promis","#f0e3c2","#d9912c","soleil"],["TRANS\u2019PIRE","Sans clim depuis 1974","#f1e4cc","#e2b23c","goutte"],["SIESTE & FILS","On livre apr\xE8s la sieste","#274a63","#a8351f","lune"],["PEUCH\xC8RE","Logistique. On fait ce qu\u2019on peut","#7c2a1d","#274a63","coeur"],["DEMAIN","SANS FAUTE. Depuis toujours","#ece2cc","#d9a63c","horloge"],["CARTON PLEIN","Fragile. Enfin, avant","#2b2118","#f0e3c2","carton"],["PAUM\xC9","Transports. On arrive, on cherche","#ece2cc","#d9912c","fleche"]],F=document.createElement("canvas");F.width=2048,F.height=1536;let D=F.getContext("2d");D.textBaseline="middle";let ue=(ge,Ce,A,w,ne,_e)=>{D.save(),D.translate(Ce,A),D.scale(w/50,w/50),D.fillStyle=D.strokeStyle=ne,D.lineWidth=9,D.lineCap=D.lineJoin="round";let pe=we=>{D.beginPath(),we.forEach((ve,be)=>be?D.lineTo(...ve):D.moveTo(...ve))},Re=(we,ve,be,Ne=0,ze=7)=>{D.beginPath(),D.arc(we,ve,be,Ne,ze)};if(ge==="rame")for(let we of[-1,1])pe([[we*40,-44],[-we*22,24]]),D.stroke(),D.save(),D.translate(-we*30,34),D.rotate(we*.74),D.beginPath(),D.ellipse(0,0,11,21,0,0,7),D.fill(),D.restore();else if(ge==="soleil"){Re(0,0,23),D.fill();for(let we=0;we<10;we++){let ve=we*.6283;pe([[Math.cos(ve)*33,Math.sin(ve)*33],[Math.cos(ve)*46,Math.sin(ve)*46]]),D.stroke()}}else if(ge==="goutte")for(let[we,ve,be]of[[-14,4,1],[26,-18,.55]])D.beginPath(),D.moveTo(we,ve-44*be),D.bezierCurveTo(we+10*be,ve-14*be,we+28*be,ve,we+28*be,ve+14*be),D.arc(we,ve+14*be,28*be,0,Math.PI),D.bezierCurveTo(we-28*be,ve,we-10*be,ve-14*be,we,ve-44*be),D.fill();else ge==="lune"?(D.beginPath(),D.arc(-6,4,40,.5,5.2),D.quadraticCurveTo(-22,8,29,23),D.fill(),D.font="700 34px Oswald",D.textAlign="center",D.fillText("z",20,-4),D.font="700 24px Oswald",D.fillText("z",40,-28)):ge==="coeur"?(D.beginPath(),D.moveTo(0,42),D.bezierCurveTo(-70,-4,-34,-58,0,-22),D.bezierCurveTo(34,-58,70,-4,0,42),D.fill()):ge==="horloge"?(Re(0,0,40),D.stroke(),pe([[0,-24],[0,0],[18,12]]),D.stroke()):ge==="carton"?(D.lineWidth=8,pe([[-38,-16],[0,-32],[38,-16],[38,26],[0,42],[-38,26],[-38,-16],[0,0],[38,-16]]),D.stroke(),pe([[0,0],[0,42]]),D.stroke()):(pe([[-40,26],[-40,-4],[14,-4],[14,-34],[-14,-34],[-14,34],[36,34]]),D.stroke(),pe([[22,18],[40,34],[22,48]]),D.stroke());D.restore()},R=(ge,Ce,A,w,ne,_e,pe="left")=>{D.fillStyle=_e,D.letterSpacing=w>60?"5px":"2px",D.font=`700 ${w}px Oswald`;let Re=D.measureText(ge).width;Re>ne&&(D.font=`700 ${Math.floor(w*ne/Re)}px Oswald`),D.textAlign=pe,D.fillText(ge,Ce,A)};_.forEach(([ge,Ce,A,w,ne],_e)=>{let pe=_e%2*1024,Re=(_e>>1)*256;ue(ne,pe+118,Re+122,84,w),R(ge,pe+236,Re+98,148,760,A),D.fillStyle=w,D.fillRect(pe+238,Re+181,70,8),R(Ce,pe+326,Re+187,46,670,A);let we=_e%4*512,ve=1024+(_e>>2)*256;ue(ne,we+256,ve+72,60,["#b0591a","#b86a10","#9c6a10","#a8351f","#a8351f","#9c6a10","#6d4a22","#b0591a"][_e]),R(ge,we+256,ve+184,96,470,"#1d2f3d","center")}),D.globalCompositeOperation="destination-out";for(let ge=0;ge<1500;ge++)D.globalAlpha=a()*.42,D.fillRect(a()*2048,a()*1536,1+a()*6,14+a()*70);D.globalAlpha=.22;for(let ge=0;ge<2048;ge+=69)D.fillRect(ge,0,5,1024);let fe=new qt(F);fe.colorSpace=_t,fe.anisotropy=4;let ye=[],Me=(ge,Ce,A,w,ne,_e,pe,Re)=>{let we=new vt(ne,_e),ve=we.attributes.uv,[be,Ne,ze,ae]=Re?[ge%4*.25,1-(1024+(ge>>2)*256+256)/1536,.25,1/6]:[ge%2*.5,1-((ge>>1)*256+256)/1536,.5,1/6];for(let Te=0;Te<4;Te++)ve.setXY(Te,be+ve.getX(Te)*ze,Ne+ve.getY(Te)*ae);we.rotateY(pe),we.translate(Ce,A,w),ye.push(we)};for(let[ge,Ce,A]of k)Me(A,ge+1.286,2.62,Ce+6.8,9.2,2.3,Math.PI/2),Me(A,ge,2.55,Ce-.045,2.3,1.15,Math.PI,1);let xe=new Lt({map:fe,transparent:!0,depthWrite:!1,color:"#b4b4b4",polygonOffset:!0,polygonOffsetFactor:-2});xe.onBeforeCompile=ge=>i(ge,e);let De=new Oe(pt(ye),xe);De.receiveShadow=!0,De.renderOrder=3,o.add(De),J=ge=>{let Ce=ye.length;Me(ge,1.286,2.62,6.8,9.2,2.3,Math.PI/2),Me(ge,-1.286,2.62,6.8,9.2,2.3,-Math.PI/2),Me(ge,0,2.55,-.045,2.3,1.15,Math.PI,1);let A=new Oe(pt(ye.splice(Ce)),xe);return A.renderOrder=3,A}}let ee=(_,F,D,ue,R,fe,ye)=>{let Me=document.createElement("canvas");Me.width=1024,Me.height=Math.round(1024*F/_);let xe=Me.getContext("2d");xe.scale(1.6,1.6),ye(xe,640,Me.height/1.6);let De=new qt(Me);De.colorSpace=_t,De.anisotropy=4;let ge=new Lt({map:De,color:"#c4c4c4",alphaTest:.5});ge.onBeforeCompile=A=>i(A,e);let Ce=new Oe(new vt(_,F),ge);Ce.position.set(D,ue,R),Ce.rotation.y=fe,Ce.receiveShadow=!0,o.add(Ce)},j=(_,F,D,ue,R,fe,ye="center")=>{_.fillStyle=fe,_.font=`700 ${R}px Oswald`,_.letterSpacing="3px",_.textAlign=ye,_.textBaseline="middle",_.fillText(F,D,ue)};ee(3.2,1.3,-20.86,2.55,14.3,Math.PI/2,(_,F,D)=>{_.fillStyle="#2b6285",_.fillRect(0,0,F,D),_.strokeStyle="#d8d2c0",_.lineWidth=7,_.strokeRect(12,12,F-24,D-24),j(_,"TERMINAL RO-RO",F/2,D*.37,78,"#e6dfcc"),j(_,"ACC\xC8S R\xC9SERV\xC9 AUX CHAUFFEURS",F/2,D*.72,33,"#e6dfcc")}),ee(3,.9,se,10.43,-20.1,0,(_,F,D)=>{_.fillStyle="#b7a13a",_.fillRect(0,0,F,D),_.strokeStyle="#1b1d1f",_.lineWidth=12,_.strokeRect(10,10,F-20,D-20),j(_,"RAMPE 2",F/2,D*.54,128,"#1b1d1f")}),ee(.62,.62,-20.84,1.28,9.4,Math.PI/2,(_,F,D)=>{_.fillStyle="#d8d2c0",_.beginPath(),_.arc(F/2,D/2,F*.49,0,7),_.fill(),_.fillStyle="#8a1c10",_.beginPath(),_.arc(F/2,D/2,F*.46,0,7),_.fill(),_.fillStyle="#d8d2c0",_.fillRect(F*.18,D*.42,F*.64,D*.16)});let le=new Ot({color:new Xe(.25,1,.55),transparent:!0,depthWrite:!1,blending:yi,toneMapped:!1,fog:!1});le.onBeforeCompile=_=>{_.uniforms.lu=Gd,_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
varying vec2 uH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
uH=uv*2.-1.;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 uH;uniform float lu;`).replace("#include <color_fragment>","float r=length(uH);if(r>1.)discard;diffuseColor.a=lu*(.55*pow(1.-r,3.)+.9*exp(-r*r*120.));")};let de=new Oe(new vt(6,6),le);return de.position.set(Xi[2][0],8.75,Xi[2][1]),de.renderOrder=17,o.add(de),o.userData.allege=()=>ie.forEach(_=>as(_)),o.userData.outils={L:b,met:P,bo:g,tige:y,M:v,MP:d,tracteur:X,ROUES:O,formeRoue:C,profil:G,remorque:K,marque:J,fab:m,RA:se},o.userData.vit=(_,F)=>{de.quaternion.copy(F.quaternion);let D=_%4/4;Gd.value=.22+1.1*Math.exp(-Math.pow((D-.5)*9,2))},o}var Ri=new URLSearchParams(location.search),Pi=i=>document.getElementById(i),fs=Pi("vue"),Pt=new Rc({canvas:fs,antialias:!0,powerPreference:"high-performance"});Pt.toneMapping=Js;Pt.toneMappingExposure=1.42;var Yt=new mi,Mn=new gn(62,1,.05,900),mr=new oe(-.4,.15,-.9).normalize(),pn=new Ks("#ffb878",4.4);pn.position.copy(mr).multiplyScalar(50);Yt.add(pn,pn.target);Yt.environmentIntensity=.8;Yt.fog=new Ps("#caa081",.0052);Yt.fog.color.setRGB(.66,.55,.435);var Nv=new Vt,hs=(i,e,t)=>new Promise((n,r)=>Nv.load("quai/"+i+".webp?v=3",s=>{s.colorSpace=e?_t:Ft,s.wrapS=s.wrapT=t,s.anisotropy=Math.min(i==="sol"?8:i[0]==="g"?2:4,Pt.capabilities.getMaxAnisotropy()),n(s)},0,r)),qd={value:new oe(.5,.5,.5)},Bt=null,Un=null;async function Uv(){Bt=await fd(Pt,mr,"quai/nuages.webp?v=1"),Yt.add(Bt.voute);let i=performance.now(),e=0;for(;!Bt.carreau();)(++e%6===0||performance.now()-i>24)&&(await new Promise(n=>requestAnimationFrame(n)),i=performance.now());Yd(),Un=await pd("quai/vagues.webp?v=1",mr,Bt,Eu[Ri.get("mer")]?Ri.get("mer"):"clapot"),Yt.add(Un.mer),await Fv()}var _n=null,Xd={value:0};async function Fv(){let i=[0,1,2,3,4,5].map(()=>new oe),e=new Uint16Array(2560*4),t=16;for(let d=0;d<t;d++){let b=(d+.5)/t,P=b*b*Math.PI/2,g=Math.cos(P)*b*Math.PI/t*2*Math.PI/160;Pt.readRenderTargetPixels(Bt.cible,0,Math.floor(b*896),2560,1,e);for(let U=0;U<2560;U+=16){let I=(U/2560-.5)*2*Math.PI,p=[Math.sin(I)*Math.cos(P),0,Math.sin(P),0,-Math.cos(I)*Math.cos(P),0],y=[0,1,2].map(M=>ki.fromHalfFloat(e[U*4+M])*g);p[1]=-p[0],p[5]=-p[4];for(let M=0;M<6;M++)p[M]>0&&(i[M].x+=y[0]*p[M],i[M].y+=y[1]*p[M],i[M].z+=y[2]*p[M])}}let n=new oe(.17,.135,.105);for(let d of[0,1,4,5])i[d].addScaledVector(n,Math.PI/2);i[3].addScaledVector(n,Math.PI);for(let d of i)d.multiplyScalar(1.02);_n=await _d(Pt,mr,{coque:Ri.get("coque"),cube:i}),Pt.shadowMap.enabled=!0,Pt.shadowMap.type=sr,Pt.shadowMap.autoUpdate=!1,Pt.shadowMap.needsUpdate=!0;let r=new oe(24,3,0);pn.target.position.copy(r),pn.position.copy(r).addScaledVector(mr,140),pn.updateMatrixWorld(),pn.target.updateMatrixWorld();let s=new je().lookAt(pn.position,r,new oe(0,1,0)).setPosition(pn.position).invert(),o=new oe(1e9,1e9,1e9),c=o.clone().negate(),a=new oe;for(let d of[[-13,75,-1.5,22,-18,1],[pr?-64:-24,46,0,5,0,35]])for(let b=0;b<8;b++)a.set(d[b&1],d[2+(b>>1&1)],d[4+(b>>2)]).applyMatrix4(s),o.min(a),c.max(a);let l=pn.shadow.camera;l.left=o.x,l.right=c.x,l.bottom=o.y,l.top=c.y,l.near=-c.z-5,l.far=-o.z+5,l.updateProjectionMatrix(),pn.shadow.mapSize.set(2048,1024),pn.shadow.bias=-6e-4,pn.shadow.normalBias=.05,pn.shadow.radius=2.2,pn.castShadow=!0,Yt.traverse(d=>{d.isMesh&&d.material.isMeshStandardMaterial&&(d.receiveShadow=!0)});let u=new mi,f=new rn({side:Kt,depthWrite:!1,vertexShader:Bt.dome.vertexShader,fragmentShader:Bt.dome.fragmentShader,defines:{SANS_SOLEIL:1},uniforms:{a:{value:Bt.carte},b:{value:Bt.carte},f:{value:1},s:{value:mr}}}),h=new Oe(Bt.voute.geometry,f);u.add(h);let m=new Oe(new vt(900,900).rotateX(-Math.PI/2).translate(0,-2,0),new Ot({color:new Xe().setRGB(.17,.135,.105)}));u.add(m);let x=Pt.toneMapping;Pt.toneMapping=0;let E=new ur(Pt),v=E.fromScene(u,0,.1,900,{size:128}).texture;_n.vitres.material.envMap=v,_n.vitres.material.envMapIntensity=1.25,Yt.add(_n.G),Xd.value=1,Un&&(Un.m.uniforms.bat.value=1),Pt.toneMapping=x,E.dispose();{let d=await hs("grain_b",0,nn),b=Ri.get("fond")||"g";b>"f"?Ti.add(await Rd({mat:wi,cube:i,brume:Ei,grain:d})):Ti.add(await yd(b==="b"?"b":"a",{leger:Si,cube:i,pieces:_n.pieces.material,brume:Ei,grain:d,sansCloture:b>"b",sansRoute:b>"c",sansPins:b>"d",sansVille:b>"e"})),b>"e"&&Ti.add(await Ed({mat:wi,cube:i,brume:Ei,grain:d})),b>"d"&&Ti.add(await Ad({mat:wi,leger:Si,cube:i,brume:Ei,grain:d,temps:Ci})),b>"c"&&Ti.add(await wd({leger:Si,cube:i,brume:Ei,usure:_n.cq,grain:d})),b>"b"&&Ti.add(await Md({leger:Si,cube:i,usure:_n.cq,grain:d})),Yt.add(Ti),Ti.add(await Cd({mat:wi,cube:i,brume:Ei,grain:d})),pr&&(ai=await kd({mat:wi,cube:i,brume:Ei,grain:d,temps:Ci,pile:_n.pile}),Yt.add(ai),Ri.has("sans")||(Yn=await zd({mat:wi,cube:i,temps:Ci,pile:_n.pile,outils:ai.userData.outils}),Yt.add(Yn),Xc=Bd({D:Yn.userData.man.userData.D,mat:wi,cube:i,J:mt,cam:Mn}),Yt.add(Xc.G)),Ri.has("roro")&&Yt.add(await Ld(Ri.get("roro"),{mat:wi,cube:i,outils:ai.userData.outils})),Un&&(Un.m.uniforms.gau.value=1,Un.m.uniforms.dig.value.forEach((P,g)=>P.set(...Xi[g])))),Pt.shadowMap.needsUpdate=!0}}function Yd(){let i=new mi,e=new rn({side:Kt,depthWrite:!1,vertexShader:Bt.dome.vertexShader,fragmentShader:Bt.dome.fragmentShader,uniforms:{a:{},b:{},f:{value:1},s:{value:mr}}});e.defines={SANS_SOLEIL:1},e.uniforms.a.value=e.uniforms.b.value=Bt.carte;let t=new Oe(Bt.voute.geometry,e);i.add(t);let n=Pt.toneMapping;Pt.toneMapping=0;let r=new ur(Pt),s=r.fromScene(i,0,.1,900,{size:512});Pt.toneMapping=n,Yt.environment=s.texture,r.dispose();let o=new oe,c=new Uint16Array(2560*4),a=10;for(let l=0;l<a;l++){let u=(l+.5)/a,f=u*u*Math.PI/2,h=Math.sin(f)*Math.cos(f)*u*Math.PI/a*2*Math.PI/160;Pt.readRenderTargetPixels(Bt.cible,0,Math.floor(u*896),2560,1,c);for(let m=0;m<2560;m+=16)o.x+=ki.fromHalfFloat(c[m*4])*h,o.y+=ki.fromHalfFloat(c[m*4+1])*h,o.z+=ki.fromHalfFloat(c[m*4+2])*h}qd.value.copy(o).multiplyScalar(Yt.environmentIntensity),window.__irr=o}var Bv={get value(){return Bt?Bt.dome.uniforms.a.value:null}},Ov={get value(){return Bt?Bt.dome.uniforms.b.value:null}},zv={get value(){return Bt?Bt.dome.uniforms.f.value:0}},Ei=(i,e=42e3,t=25)=>{Object.assign(i.uniforms,{ca:Bv,cb:Ov,cf:zv}),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D ca,cb;uniform float cf;`).replace("#include <tonemapping_fragment>",`{float D=length(vViewPosition)-${t.toFixed(1)};if(D>0.){vec3 v=normalize((vec4(-vViewPosition,0.)*viewMatrix).xyz);vec2 u=vec2(atan(v.x,-v.z)/6.2831853+.5,.05);gl_FragColor.rgb=mix(gl_FragColor.rgb,mix(texture2D(ca,u),texture2D(cb,u),cf).rgb,1.-exp(-D*D/${e.toFixed(1)}));}}
#include <tonemapping_fragment>`).replace("#include <fog_fragment>","")},pr=!Ri.has("sans"),ai=null,Yn=null,Xc=null,Fu=(Ri.get("fond")||"g")>"c"?33.76:1500;async function Gv(){let[i,e,t,n,r]=await Promise.all([hs("sol",1,$t),hs("relief",0,$t),hs("masque",0,$t),hs("grain_b",0,nn),hs("grain_c",0,nn)]),s=pr?new vt(1592,Fu):new vt(3e3,Fu);s.rotateX(-Math.PI/2),s.translate(pr?704:0,0,Fu/2);let o=s.attributes.uv,c=s.attributes.position;for(let v=0;v<c.count;v++)o.setXY(v,(c.getX(v)+20)/40,1-c.getZ(v)/33);let a=new Et({map:i,roughness:.9,metalness:0});a.onBeforeCompile=v=>{Object.assign(v.uniforms,{tR:{value:e},tM:{value:t},tB:{value:n},tC:{value:r},tps:Ci,uIrr:qd,uBat:Xd}),v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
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
float oc=mix(1.,smoothstep(.0,.55,G.r+.12),.55*pl*pres);diffuseColor.rgb=c*mix(.72,1.,oc);}`).replace("#include <lights_fragment_maps>","float cac=cache_(wP);irradiance+=uIrr*cac;if(roughnessFactor<.62)radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);else radiance+=uIrr*.36*cac;").replace("#include <roughnessmap_fragment>","float roughnessFactor=rg_;").replace("#include <normal_fragment_maps>","normal=normalize((viewMatrix*vec4(nW,0.)).xyz);"),Ei(v)};{let v=new Oe(s,a);v.renderOrder=7,Yt.add(v)}let l=[],u=[],f=[],h=[[0,0],[-.018,-.006],[-.034,-.022],[-.04,-.05],[-.04,-3]];for(let v=0;v<=1;v++)for(let[d,b]of h)l.push(v?1500:pr?-92:-1500,b,d),f.push(((v?1500:pr?-92:-1500)+20)/40,1-Math.min(1.1,.02-b*.5)/33);let m=h.length;for(let v=0;v<m-1;v++)u.push(v,v+1,m+v,m+v,v+1,m+v+1);let x=new st;x.setAttribute("position",new $e(new Float32Array(l),3)),x.setAttribute("uv",new $e(new Float32Array(f),2)),x.setIndex(u),x.computeVertexNormals();let E=new Et({map:i,roughness:.85,side:2});E.onBeforeCompile=v=>Ei(v),Yt.add(new Oe(x,E))}var Ci={value:0},mt={x:0,z:28,a:-.1,b:-.13,vx:0,vz:0},ds={},Vd=0,Hc=Pi("manche"),Zd=Pi("bout");function kv(i,e){ds[i.pointerId]=e}fs.addEventListener("pointerdown",i=>{fs.setPointerCapture(i.pointerId);let e=i.clientX<innerWidth*.5&&!Object.values(ds).some(t=>t.g);kv(i,{g:e,x0:i.clientX,y0:i.clientY,x:i.clientX,y:i.clientY}),e&&(Hc.style.left=i.clientX-58+"px",Hc.style.top=i.clientY-58+"px",Hc.classList.add("on")),Pi("mot").classList.remove("on")});fs.addEventListener("pointermove",i=>{let e=ds[i.pointerId];if(e&&(e.g||(mt.a-=(i.clientX-e.x)*.0052,mt.b=Math.max(-1.35,Math.min(.55,mt.b-(i.clientY-e.y)*.0045))),e.x=i.clientX,e.y=i.clientY,e.g)){let t=e.x-e.x0,n=e.y-e.y0,r=Math.hypot(t,n),s=Math.min(1,46/(r||1));Zd.style.transform=`translate(${t*s}px,${n*s}px)`}});var $d=i=>{let e=ds[i.pointerId];e&&e.g&&(Hc.classList.remove("on"),Zd.style.transform=""),delete ds[i.pointerId]};fs.addEventListener("pointerup",$d);fs.addEventListener("pointercancel",$d);var En=Math.min(2,devicePixelRatio||1);function bo(){Pt.setPixelRatio(En),Pt.setSize(innerWidth,innerHeight,!1),Mn.aspect=innerWidth/innerHeight,Mn.fov=innerHeight>innerWidth?66:52,Mn.updateProjectionMatrix()}addEventListener("resize",bo);bo();var Ti=new ft;function Vv(){let i=Mn.fov*Math.PI/360,e=Math.atan(Math.tan(i)*Mn.aspect),t=Math.abs(mt.b)+i,n=t>1.35?4:Math.atan(Math.tan(e)/Math.cos(t))+.06,r=1,s=-1;if(n>3)r=-1,s=1;else for(let a=0;a<=12;a++){let l=Math.cos(mt.a-n+n*a/6);l<r&&(r=l),l>s&&(s=l)}let o=r<.01,c=s>-.01;Ti.visible=o,_n&&(_n.G.visible=c||mt.z<4),Un&&(Un.mer.visible=c)}function Gu(i){let e=0,t=0;for(let u of Object.values(ds))if(u.g){let f=u.x-u.x0,h=u.y-u.y0,m=Math.hypot(f,h);if(m>6){let x=Math.min(1,(m-6)/40)/m;e=f*x,t=h*x}}let n=Math.cos(mt.a),r=Math.sin(mt.a),s=3.1,o=(e*n+t*r)*s,c=(-e*r+t*n)*s;if(mt.va){let u=mt.va.x-mt.x,f=mt.va.z-mt.z,h=Math.hypot(u,f)||1,m=Math.min(6.2,h*3);o=u/h*m,c=f/h*m}let a=1-Math.exp(-i*9);if(mt.vx+=(o-mt.vx)*a,mt.vz+=(c-mt.vz)*a,mt.x=Math.max(pr?-19.9:-19.5,Math.min(19.5,mt.x+mt.vx*i)),mt.z=Math.max(.45,Math.min(32.5,mt.z+mt.vz*i)),_n)for(let u of _n.BO){let f=mt.x-u,h=mt.z-.78,m=Math.hypot(f,h)||.001;m<.72&&(mt.x=u+f/m*.72,mt.z=Math.max(.45,.78+h/m*.72))}let l=Math.hypot(mt.vx,mt.vz);Vd+=l*i*4.3,Mn.position.set(mt.x,1.66+Math.sin(Vd*2)*.012*Math.min(1,l),mt.z),Mn.rotation.set(mt.b,mt.a,0,"YXZ"),window.__pret&&Vv()}var Hd=0,_o=0,yo=0,Wc=0,Mo=0,Yc=!1,qc=5,vo=0,Ou=3,Wd=En,Bu=Math.min(1.15,En);function Kd(i){if(Ou>0){Ou--;return}vo>0&&vo--,i<53?(Mo=0,++Wc>1&&(Wc=0,vo>0?(qc=Math.min(600,qc*4),vo=0,En=Math.max(Bu,En-.1),bo()):Yc?En>Bu&&(En=Math.max(Bu,En-.2),bo()):Yc=!0)):(Wc=0,i>=57&&En<Wd-.01?++Mo>=qc&&(Mo=0,vo=5,En=Math.min(Wd,En+.1),bo()):Mo=0)}document.addEventListener("visibilitychange",()=>{Ou=2,Wc=Mo=_o=yo=0});function ku(i){let e=(i-Hd)/1e3||0,t=Math.min(.05,e);if(Hd=i,Ci.value+=t,Gu(t),ai&&ai.userData.vit(Ci.value,Mn),Yn&&Yn.userData.vit(Ci.value),Xc&&Xc.vit(Ci.value,t),Un&&(Un.m.uniforms.t.value=Ci.value),Bt&&(Bt.avance(t),(!Yc||_o&1)&&Bt.carreau()),Pt.render(Yt,Mn),e<1&&(_o++,yo+=e),yo>1){let n=_o/yo;Pi("ips").textContent=Math.round(n)+" images/s \xB7 "+En.toFixed(1),Kd(n),_o=yo=0}zu||requestAnimationFrame(ku)}var zu=0;Promise.all([Gv(),Uv()]).then(()=>{Gu(0),Pt.render(Yt,Mn),ai&&(ai.userData.allege(),Yn&&Yn.userData.allege(),as(_n.pieces)),Pi("mot").classList.add("on"),setTimeout(()=>Pi("mot").classList.remove("on"),4200),document.body.classList.add("pret"),window.__pret=1,requestAnimationFrame(ku)}).catch(i=>{if(console.error(i),window.__panne)return window.__panne();Pi("mot").textContent="Le sol ne se charge pas. V\xE9rifie ta connexion et recharge la page.",Pi("mot").classList.add("on")});var Hv=Id(mt);window.__q={son:Hv,man:()=>Yn.userData.man,instant(i){Yn&&(Yn.userData.fige=i,Yn.userData.vit(2.5))},bat:()=>_n,regle(i){return Kd(i),[+En.toFixed(2),Yc,qc]},mer:()=>Un,J:mt,cam:Mn,ciel:()=>Bt,sc:Yt,so:pn,gl:Pt,ambiance:Yd,voir(i,e,t,n){zu=1,Object.assign(mt,{x:i,z:e,a:t,b:n,vx:0,vz:0}),Gu(0),ai&&ai.userData.vit(2.5,Mn),Pt.render(Yt,Mn)},info:Pt.info,reprend(){zu=0,requestAnimationFrame(ku)}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
